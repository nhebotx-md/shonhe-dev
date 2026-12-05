// Tipe bersama server + client (sumber kebenaran: mapping/*.json -> registry.generated.ts).

export type ProviderCategory =
  | "AI"
  | "Downloader"
  | "Tools"
  | "Data Indonesia"
  | "Islami"
  | "Cuaca & Gempa"
  | "WhatsApp"
  | "Lainnya";

export type TosStatus = "unknown" | "checked-ok" | "checked-blocked";

export interface EndpointParam {
  name: string;
  in: "query" | "path" | "header" | "body";
  required: boolean;
  type: string;
  description: string;
}

export interface EndpointExample {
  url: string;
  description: string;
}

export interface EndpointInfo {
  path: string;
  method: "GET" | "POST" | "DELETE";
  summary: string;
  /** Override per-endpoint atas keyRequired provider (mis. health check tanpa key). */
  keyRequired?: boolean;
  params: EndpointParam[];
  example: EndpointExample;
  responseNote: string;
  verifiedStatus: number | null;
}

export interface ProviderInfo {
  id: string;
  name: string;
  category: ProviderCategory;
  baseUrl: string;
  docsUrl: string;
  description: string;
  keyRequired: boolean;
  keyEnv: string | null;
  /** Cara key ditempel saat forward: query param atau header. */
  keyAttach: { type: "query"; name: string } | { type: "header"; name: string } | null;
  rateLimitPerMin: number;
  cacheTtlSec: number;
  dailyBudget: number | null;
  tosStatus: TosStatus;
  status: "mapped" | "unmapped";
  unmappedReason: string | null;
  endpoints: EndpointInfo[];
}

export type ProviderStatus = "up" | "down" | "unknown" | "disabled" | "key-missing";

export interface ProviderHealth {
  provider: string;
  status: ProviderStatus;
  lastChecked: string | null;
  lastOk: string | null;
  latencyMs: number | null;
  consecutiveFailures: number;
  hitsToday: number;
}

export interface EnvelopeSuccess<T = unknown> {
  success: true;
  data: T;
  meta: {
    provider: string;
    cached: boolean;
    took_ms: number;
    upstream_status: number;
  };
}

export interface EnvelopeError {
  success: false;
  error: {
    code: string;
    message: string;
  };
  meta: {
    provider: string;
    took_ms: number;
  };
}

export type Envelope<T = unknown> = EnvelopeSuccess<T> | EnvelopeError;

export type ErrorCode =
  | "PROVIDER_NOT_FOUND"
  | "ROUTE_NOT_ALLOWED"
  | "RATE_LIMITED"
  | "PROVIDER_KEY_MISSING"
  | "UPSTREAM_QUOTA_EXHAUSTED"
  | "PROVIDER_DISABLED"
  | "PROVIDER_TIMEOUT"
  | "UPSTREAM_ERROR"
  | "BAD_REQUEST"
  | "PAYLOAD_TOO_LARGE";
