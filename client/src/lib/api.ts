// Client fetch: timeout 90 detik + retry 1x + sinyal cold start (>3 detik).
export interface FetchOutcome {
  ok: boolean;
  status: number;
  text: string;
  json: unknown;
  isJson: boolean;
}

export async function apiFetch(
  path: string,
  options?: { timeoutMs?: number; onSlow?: () => void; method?: string; body?: unknown },
): Promise<FetchOutcome> {
  const timeoutMs = options?.timeoutMs ?? 90_000;
  let lastError: unknown = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    const slowTimer = options?.onSlow ? setTimeout(() => options.onSlow?.(), 3000) : undefined;
    try {
      const init: RequestInit = { signal: ctrl.signal };
      if (options?.method && options.method !== "GET") {
        init.method = options.method;
        if (options.body !== undefined) {
          init.headers = { "Content-Type": "application/json" };
          init.body = JSON.stringify(options.body);
        }
      }
      const res = await fetch(path, init);
      const text = await res.text();
      let json: unknown = null;
      let isJson = false;
      try {
        json = JSON.parse(text);
        isJson = true;
      } catch {
        isJson = false;
      }
      return { ok: res.ok, status: res.status, text, json, isJson };
    } catch (err) {
      lastError = err;
      // Retry sekali untuk timeout / network error (cold start Render).
      if (attempt === 0) continue;
      throw lastError;
    } finally {
      clearTimeout(timer);
      if (slowTimer) clearTimeout(slowTimer);
    }
  }
  throw lastError;
}

export function prettyJson(value: unknown): string {
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}
