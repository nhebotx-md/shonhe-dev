// shonhe-dev app: pembuatan aplikasi Express TANPA listen.
// Dipakai dua tempat:
// - server/src/index.ts (long-lived: lokal / Render) -> app.listen() + health loop.
// - api/index.ts (Vercel Serverless Function) -> app diekspor sebagai handler.
// Jangan taruh listen / setInterval di sini: di serverless, background loop
// tidak dijamin jalan dan tiap invocation bisa hidup di instance baru.
import express, { type NextFunction, type Request, type Response } from "express";
import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { config, envKey } from "./lib/config.js";
import { log } from "./lib/logger.js";
import { LruCache } from "./lib/cache.js";
import { DailyCounter, RateLimiter } from "./lib/rateLimit.js";
import { errEnvelope, HTTP_STATUS, okEnvelope } from "./proxy/envelope.js";
import { getProvider, isEnvDisabled, isTosBlocked, listProviders, matchEndpoint } from "./proxy/registry.js";
import { UpstreamNetworkError, UpstreamTimeout, forward } from "./proxy/forwarder.js";
import {
  bindHitsToday,
  isAutoDisabled,
  refreshIfStale,
  statusSnapshot,
} from "./health/checker.js";
import type { ProviderInfo } from "../../shared/types.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
// dist/server/src/app.js -> root repo = ../../.. dari file ini
const repoRoot = join(__dirname, "..", "..", "..");
const clientDist = join(repoRoot, "client", "dist");

const app = express();
app.set("trust proxy", 1);
app.disable("x-powered-by");

const cache = new LruCache(200);
const globalLimiter = new RateLimiter(60_000, config.rateLimitPerMin);
const providerLimiter = new RateLimiter(60_000, 30);
const daily = new DailyCounter();
bindHitsToday((id) => daily.get(id));

// Body JSON maks 1 MB (rencana §3.2: PAYLOAD_TOO_LARGE).
app.use(
  "/api",
  express.json({
    limit: "1mb",
    type: ["application/json", "application/*+json"],
  }),
);
app.use("/api", (err: Error, _req: Request, res: Response, next: NextFunction) => {
  if (err instanceof SyntaxError || (err as { type?: string }).type === "entity.too.large") {
    const code = (err as { type?: string }).type === "entity.too.large" ? "PAYLOAD_TOO_LARGE" : "BAD_REQUEST";
    res.status(HTTP_STATUS[code]).json(errEnvelope("unknown", code, 0));
    return;
  }
  next(err);
});

function clientIp(req: Request): string {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd) return fwd.split(",")[0].trim();
  return req.ip ?? req.socket.remoteAddress ?? "unknown";
}

function publicProvider(p: ProviderInfo) {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    description: p.description,
    docsUrl: p.docsUrl,
    baseUrl: p.baseUrl,
    keyRequired: p.keyRequired,
    rateLimitPerMin: p.rateLimitPerMin,
    cacheTtlSec: p.cacheTtlSec,
    dailyBudget: p.dailyBudget,
    tosStatus: p.tosStatus,
    status: p.status,
    unmappedReason: p.unmappedReason,
    endpoints: p.endpoints,
  };
}

// ---- Health check Render (cepat, tanpa auth) ----
app.get("/healthz", (_req, res) => {
  res.status(200).json({ ok: true });
});

// ---- Katalog + status (publik) ----
app.get("/api/v1/providers", (_req, res) => {
  res.json({ success: true, data: listProviders().map(publicProvider), meta: { count: listProviders().length } });
});

app.get("/api/v1/providers/:id", (req, res) => {
  const p = getProvider(req.params.id);
  if (!p) {
    res.status(404).json(errEnvelope(req.params.id, "PROVIDER_NOT_FOUND", 0));
    return;
  }
  res.json({ success: true, data: publicProvider(p) });
});

app.get("/api/v1/status", (_req, res) => {
  refreshIfStale();
  res.json({
    success: true,
    data: {
      generatedAt: new Date().toISOString(),
      note: "Status dihitung dari health check terakhir. Di Vercel serverless, tiap invocation bisa memakai instance baru sehingga cache/status in-memory tidak persisten — lihat kolom lastChecked.",
      providers: statusSnapshot(),
    },
  });
});

// ---- Proxy publik ----
async function proxyHandler(req: Request, res: Response): Promise<void> {
  const started = Date.now();
  const providerId = req.params.provider as string;
  const upstreamPath = `/${(req.params as { "0"?: string })["0"] ?? ""}`;
  const method: "GET" | "POST" | "DELETE" =
    req.method === "POST" || req.method === "DELETE" ? req.method : "GET";
  const took = () => Date.now() - started;

  const provider = getProvider(providerId);
  if (!provider || provider.status === "unmapped") {
    res.status(404).json(errEnvelope(providerId, "PROVIDER_NOT_FOUND", took()));
    return;
  }
  if (isEnvDisabled(providerId) || isAutoDisabled(providerId)) {
    res.status(503).json(errEnvelope(providerId, "PROVIDER_DISABLED", took()));
    return;
  }
  if (isTosBlocked(providerId)) {
    res
      .status(503)
      .json(
        errEnvelope(providerId, "PROVIDER_DISABLED", took(), "Ketentuan layanan (ToS) provider melarang redistribusi publik."),
      );
    return;
  }

  const endpoint = matchEndpoint(provider, method, upstreamPath);
  if (!endpoint) {
    res.status(404).json(errEnvelope(providerId, "ROUTE_NOT_ALLOWED", took()));
    return;
  }

  const needsKey = endpoint.keyRequired ?? provider.keyRequired;
  if (needsKey && provider.keyEnv && !envKey(provider.keyEnv)) {
    res.status(503).json(errEnvelope(providerId, "PROVIDER_KEY_MISSING", took()));
    return;
  }

  const ip = clientIp(req);
  const global = globalLimiter.check(`g:${ip}`);
  if (!global.allowed) {
    res.setHeader("Retry-After", String(global.retryAfterSec));
    res.status(429).json(errEnvelope(providerId, "RATE_LIMITED", took()));
    return;
  }
  const perProvider = providerLimiter.check(`p:${providerId}:${ip}`, provider.rateLimitPerMin);
  if (!perProvider.allowed) {
    res.setHeader("Retry-After", String(perProvider.retryAfterSec));
    res.status(429).json(errEnvelope(providerId, "RATE_LIMITED", took()));
    return;
  }

  if (provider.dailyBudget !== null && daily.get(providerId) >= provider.dailyBudget) {
    res.status(503).json(errEnvelope(providerId, "UPSTREAM_QUOTA_EXHAUSTED", took()));
    return;
  }

  const rawQuery = req.originalUrl.includes("?") ? req.originalUrl.split("?").slice(1).join("?") : "";
  const cacheKey = `${providerId}:${method}:${upstreamPath}?${rawQuery}`;
  if (method === "GET") {
    const hit = cache.get(cacheKey);
    if (hit !== undefined) {
      const cached = hit as { data: unknown; upstreamStatus: number };
      res.json(okEnvelope(providerId, cached.data, true, took(), cached.upstreamStatus));
      return;
    }
  }

  daily.hit(providerId);
  try {
    const result = await forward(provider, method, upstreamPath, rawQuery, method === "POST" ? req.body : undefined);
    if (result.isJson) {
      if (method === "GET" && result.status === 200) {
        cache.set(cacheKey, { data: result.json, upstreamStatus: result.status }, provider.cacheTtlSec);
      }
      res.json(okEnvelope(providerId, result.json, false, took(), result.status));
    } else {
      // Non-JSON (gambar, file, dsb.) diteruskan apa adanya dengan content-type asli.
      if (result.contentType) res.setHeader("Content-Type", result.contentType);
      res.status(result.status).send(result.raw);
    }
  } catch (err) {
    if (err instanceof UpstreamTimeout) {
      res.status(504).json(errEnvelope(providerId, "PROVIDER_TIMEOUT", took()));
    } else if (err instanceof UpstreamNetworkError && err.status === 429) {
      res.status(503).json(errEnvelope(providerId, "UPSTREAM_QUOTA_EXHAUSTED", took()));
    } else if (err instanceof UpstreamNetworkError) {
      log("warn", "upstream error", { provider: providerId, status: err.status });
      res.status(502).json(errEnvelope(providerId, "UPSTREAM_ERROR", took()));
    } else {
      log("error", "proxy gagal", { provider: providerId, err: String(err).slice(0, 200) });
      res.status(502).json(errEnvelope(providerId, "UPSTREAM_ERROR", took()));
    }
  }
}

app.all("/api/v1/:provider/*", proxyHandler);
app.all("/api/v1/:provider", (req, res) => {
  res.status(404).json(errEnvelope(req.params.provider, "ROUTE_NOT_ALLOWED", 0));
});

// ---- Frontend statis (SPA) ----
// Di long-lived server (lokal/Render), client/dist ada -> sajikan SPA.
// Di Vercel Function, client/dist TIDAK ada di dalam bundle function (file statis
// disajikan Vercel dari outputDirectory) -> fallback JSON di bawah; request
// non-API tidak pernah sampai ke function karena rewrites di vercel.json.
if (existsSync(clientDist)) {
  app.use(express.static(clientDist, { maxAge: "1h" }));
  app.get("*", (_req, res) => {
    res.sendFile(join(clientDist, "index.html"));
  });
} else {
  app.get("/", (_req, res) => {
    res.json({ ok: true, service: "shonhe-dev", note: "frontend belum di-build; jalankan npm run build:client" });
  });
}

export default app;
