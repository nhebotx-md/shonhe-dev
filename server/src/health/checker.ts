// Health checker per provider: interval 10 menit + saat startup + refresh latar
// saat halaman status dibuka dan data sudah basi. 3 gagal beruntun = auto-disable.
import { listProviders } from "../proxy/registry.js";
import { config } from "../lib/config.js";
import { envKey } from "../lib/config.js";
import { isEnvDisabled, isTosBlocked } from "../proxy/registry.js";
import { log } from "../lib/logger.js";
import type { ProviderHealth, ProviderStatus } from "../../../shared/types.js";

const FAIL_THRESHOLD = 3;
const CHECK_TIMEOUT_MS = 8000;

export interface HealthState {
  lastChecked: Date | null;
  lastOk: Date | null;
  latencyMs: number | null;
  consecutiveFailures: number;
  autoDisabled: boolean;
}

const states = new Map<string, HealthState>();
let hitsToday: (id: string) => number = () => 0;

export function bindHitsToday(fn: (id: string) => number): void {
  hitsToday = fn;
}

function initState(id: string): HealthState {
  let s = states.get(id);
  if (!s) {
    s = { lastChecked: null, lastOk: null, latencyMs: null, consecutiveFailures: 0, autoDisabled: false };
    states.set(id, s);
  }
  return s;
}

export async function checkOne(id: string, baseUrl: string): Promise<void> {
  const s = initState(id);
  const started = Date.now();
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), CHECK_TIMEOUT_MS);
    try {
      const res = await fetch(baseUrl, {
        method: "GET",
        redirect: "follow",
        signal: ctrl.signal,
        headers: { "User-Agent": "shonhe-dev-health/0.1" },
      });
      // Respons HTTP apa pun di bawah 500 = host hidup (401 pun berarti hidup).
      if (res.status < 500) {
        s.lastOk = new Date();
        s.latencyMs = Date.now() - started;
        s.consecutiveFailures = 0;
        s.autoDisabled = false;
      } else {
        throw new Error(`HTTP ${res.status}`);
      }
    } finally {
      clearTimeout(timer);
    }
  } catch (err) {
    s.consecutiveFailures += 1;
    s.latencyMs = Date.now() - started;
    if (s.consecutiveFailures >= FAIL_THRESHOLD) s.autoDisabled = true;
    log("warn", "health check gagal", { provider: id, failures: s.consecutiveFailures, err: String(err).slice(0, 120) });
  }
  s.lastChecked = new Date();
}

export async function checkAll(): Promise<void> {
  for (const p of listProviders()) {
    if (isEnvDisabled(p.id) || isTosBlocked(p.id)) continue;
    await checkOne(p.id, p.baseUrl);
    // Jeda kecil antar cek supaya tidak membanjiri jaringan sekaligus.
    await new Promise((r) => setTimeout(r, 300));
  }
}

export function startHealthLoop(): void {
  void checkAll().catch((e) => log("error", "health check awal gagal", { err: String(e) }));
  setInterval(() => {
    void checkAll().catch((e) => log("error", "health check berkala gagal", { err: String(e) }));
  }, config.healthCheckIntervalMs).unref();
}

/** Refresh di latar bila data terakhir lebih tua dari 5 menit (dipanggil dari /api/v1/status). */
export function refreshIfStale(): void {
  const stale = listProviders().some((p) => {
    const s = states.get(p.id);
    return !s?.lastChecked || Date.now() - s.lastChecked.getTime() > 5 * 60_000;
  });
  if (stale) void checkAll().catch(() => undefined);
}

export function providerStatus(id: string): ProviderStatus {
  const p = listProviders().find((x) => x.id === id);
  if (!p) return "unknown";
  if (isEnvDisabled(id) || isTosBlocked(id)) return "disabled";
  if (p.keyRequired && p.keyEnv && !envKey(p.keyEnv)) return "key-missing";
  const s = states.get(id);
  if (s?.autoDisabled) return "down";
  if (!s?.lastChecked) return "unknown";
  return s.consecutiveFailures === 0 ? "up" : "down";
}

export function isAutoDisabled(id: string): boolean {
  return states.get(id)?.autoDisabled === true;
}

export function statusSnapshot(): ProviderHealth[] {
  return listProviders().map((p) => {
    const s = states.get(p.id) ?? { lastChecked: null, lastOk: null, latencyMs: null, consecutiveFailures: 0, autoDisabled: false };
    return {
      provider: p.id,
      status: providerStatus(p.id),
      lastChecked: s.lastChecked?.toISOString() ?? null,
      lastOk: s.lastOk?.toISOString() ?? null,
      latencyMs: s.latencyMs,
      consecutiveFailures: s.consecutiveFailures,
      hitsToday: hitsToday(p.id),
    };
  });
}
