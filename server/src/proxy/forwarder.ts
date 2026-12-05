// Forwarder proxy: hanya host di registry yang boleh dihubungi (anti-SSRF struktural:
// host TIDAK PERNAH diambil dari request pengunjung — selalu dari baseUrl registry).
// Timeout hulu 15 detik. Key server ditempel di sini, tidak pernah ke pengunjung.
import { envKey } from "../lib/config.js";
import type { ProviderInfo } from "../../../shared/types.js";

export const UPSTREAM_TIMEOUT_MS = 15_000;

export interface ForwardResult {
  status: number;
  contentType: string | null;
  isJson: boolean;
  json: unknown;
  raw: Buffer;
}

export class UpstreamTimeout extends Error {}
export class UpstreamNetworkError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

/** Bangun URL hulu dari baseUrl registry + path allowlist. Menolak path mencurigakan. */
export function buildUpstreamUrl(provider: ProviderInfo, upstreamPath: string, rawQuery: string): URL {
  if (
    upstreamPath.includes("..") ||
    upstreamPath.includes("\\") ||
    upstreamPath.includes("://") ||
    upstreamPath.includes("\0")
  ) {
    throw new Error("path tidak valid");
  }
  const base = new URL(provider.baseUrl);
  const path = upstreamPath.startsWith("/") ? upstreamPath : `/${upstreamPath}`;
  const url = new URL(base.origin + path);
  // Jaminan struktural: origin hasil SELALU sama dengan origin registry.
  if (url.origin !== base.origin) throw new Error("origin tidak cocok");
  if (rawQuery) url.search = rawQuery;
  return url;
}

export async function forward(
  provider: ProviderInfo,
  method: "GET" | "POST" | "DELETE",
  upstreamPath: string,
  rawQuery: string,
  body: unknown,
): Promise<ForwardResult> {
  const url = buildUpstreamUrl(provider, upstreamPath, rawQuery);

  const headers: Record<string, string> = {
    Accept: "application/json, */*",
    "User-Agent": "shonhe-dev/0.1 (+https://shonhe-dev.onrender.com)",
  };
  if (provider.keyRequired && provider.keyEnv) {
    const key = envKey(provider.keyEnv);
    if (key) {
      const attach = provider.keyAttach ?? { type: "query", name: "apikey" };
      if (attach.type === "query") url.searchParams.set(attach.name, key);
      else headers[attach.name] = key;
    }
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), UPSTREAM_TIMEOUT_MS);
  let res: Response;
  try {
    const init: RequestInit = { method, headers, signal: ctrl.signal, redirect: "follow" };
    if (method === "POST" && body !== undefined) {
      init.body = typeof body === "string" ? body : JSON.stringify(body);
      headers["Content-Type"] = "application/json";
    }
    res = await fetch(url, init);
  } catch (err) {
    clearTimeout(timer);
    if (err instanceof Error && err.name === "AbortError") {
      throw new UpstreamTimeout("timeout 15 detik");
    }
    throw new UpstreamNetworkError(0, err instanceof Error ? err.message : "network error");
  } finally {
    clearTimeout(timer);
  }

  const contentType = res.headers.get("content-type");
  const buf = Buffer.from(await res.arrayBuffer());
  const isJson = (contentType ?? "").includes("application/json");

  if (res.status === 429) {
    throw new UpstreamNetworkError(429, "kuota hulu habis");
  }
  if (res.status >= 400) {
    throw new UpstreamNetworkError(res.status, `hulu membalas HTTP ${res.status}`);
  }

  let json: unknown = null;
  if (isJson) {
    try {
      json = JSON.parse(buf.toString("utf-8"));
    } catch {
      json = buf.toString("utf-8");
    }
  }

  return { status: res.status, contentType, isJson, json, raw: buf };
}
