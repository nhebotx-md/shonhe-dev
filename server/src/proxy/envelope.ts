// Envelope respons konsisten (rencana §3.2). Tidak ada secret/stack trace di sini.
import type { EnvelopeError, EnvelopeSuccess, ErrorCode } from "../../../shared/types.js";

const MESSAGES: Record<ErrorCode, string> = {
  PROVIDER_NOT_FOUND: "Provider tidak ditemukan di katalog.",
  ROUTE_NOT_ALLOWED: "Path ini tidak ada di allowlist provider.",
  RATE_LIMITED: "Terlalu banyak permintaan. Coba lagi sebentar lagi.",
  PROVIDER_KEY_MISSING: "Provider ini butuh key server dan key belum dipasang.",
  UPSTREAM_QUOTA_EXHAUSTED: "Kuota harian provider hulu sudah habis.",
  PROVIDER_DISABLED: "Provider ini sedang nonaktif.",
  PROVIDER_TIMEOUT: "Provider tidak merespons dalam 15 detik.",
  UPSTREAM_ERROR: "Provider hulu membalas error.",
  BAD_REQUEST: "Parameter tidak valid.",
  PAYLOAD_TOO_LARGE: "Body melebihi batas 1 MB.",
};

export function okEnvelope<T>(provider: string, data: T, cached: boolean, tookMs: number, upstreamStatus: number): EnvelopeSuccess<T> {
  return {
    success: true,
    data,
    meta: { provider, cached, took_ms: tookMs, upstream_status: upstreamStatus },
  };
}

export function errEnvelope(provider: string, code: ErrorCode, tookMs: number, detail?: string): EnvelopeError {
  const base = MESSAGES[code];
  return {
    success: false,
    error: { code, message: detail ? `${base} ${detail}` : base },
    meta: { provider, took_ms: tookMs },
  };
}

export const HTTP_STATUS: Record<ErrorCode, number> = {
  PROVIDER_NOT_FOUND: 404,
  ROUTE_NOT_ALLOWED: 404,
  RATE_LIMITED: 429,
  PROVIDER_KEY_MISSING: 503,
  UPSTREAM_QUOTA_EXHAUSTED: 503,
  PROVIDER_DISABLED: 503,
  PROVIDER_TIMEOUT: 504,
  UPSTREAM_ERROR: 502,
  BAD_REQUEST: 400,
  PAYLOAD_TOO_LARGE: 413,
};
