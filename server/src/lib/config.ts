// Konfigurasi dari environment. Render mengisi env var di dashboard;
// lokal: export manual atau file .env yang dibaca shell. Tanpa dotenv.
export interface AppConfig {
  port: number;
  nodeEnv: string;
  disabledProviders: Set<string>;
  rateLimitPerMin: number;
  healthCheckIntervalMs: number;
}

function parseIntEnv(name: string, fallback: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export const config: AppConfig = {
  port: parseIntEnv("PORT", 3000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  disabledProviders: new Set(
    (process.env.DISABLED_PROVIDERS ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  ),
  rateLimitPerMin: parseIntEnv("RATE_LIMIT_PER_MIN", 30),
  healthCheckIntervalMs: parseIntEnv("HEALTH_CHECK_INTERVAL_MS", 600_000),
};

/** Nilai env mentah HANYA untuk key provider; jangan pernah log atau kirim ke client. */
export function envKey(name: string): string | undefined {
  const v = process.env[name];
  return v && v.trim() ? v.trim() : undefined;
}
