# API_SPEC.md — shonhe-dev Fase 1

Base URL produksi: `https://shonhe-dev.onrender.com` (subdomain Render, HTTPS otomatis).
Lokal: `http://localhost:3000`.

## Health check

```http
GET /healthz
→ 200 { "ok": true }
```

## Katalog

```http
GET /api/v1/providers
→ { "success": true, "data": [ { "id", "name", "category", "description", "docsUrl",
    "baseUrl", "keyRequired", "rateLimitPerMin", "cacheTtlSec", "dailyBudget",
    "tosStatus", "status", "unmappedReason", "endpoints": [...] } ], "meta": { "count": N } }

GET /api/v1/providers/:id
→ { "success": true, "data": { ...provider } }  | 404 PROVIDER_NOT_FOUND
```

## Status

```http
GET /api/v1/status
→ { "success": true, "data": { "generatedAt", "note",
    "providers": [ { "provider", "status", "lastChecked", "lastOk",
    "latencyMs", "consecutiveFailures", "hitsToday" } ] } }
```

Status: `up` | `down` | `unknown` | `disabled` | `key-missing`.

## Proxy

```http
GET  /api/v1/:provider/<path>?<param>=...
POST /api/v1/:provider/<path>          (body JSON, maks 1 MB)
```

Sukses (hulu JSON):

```json
{
  "success": true,
  "data": { "...": "balasan asli provider" },
  "meta": { "provider": "kyio", "cached": false, "took_ms": 312, "upstream_status": 200 }
}
```

Hulu non-JSON (gambar/file) diteruskan apa adanya dengan content-type asli, tanpa envelope.

Gagal:

```json
{ "success": false, "error": { "code": "PROVIDER_TIMEOUT", "message": "..." }, "meta": { "provider": "kyio", "took_ms": 15002 } }
```

| Kode | HTTP | Arti |
|---|---|---|
| `PROVIDER_NOT_FOUND` | 404 | Provider tidak ada di registry |
| `ROUTE_NOT_ALLOWED` | 404 | Path tidak ada di allowlist provider |
| `RATE_LIMITED` | 429 | Melewati batas (header `Retry-After`) |
| `PROVIDER_KEY_MISSING` | 503 | Provider butuh key dan key belum ada di env |
| `UPSTREAM_QUOTA_EXHAUSTED` | 503 | Kuota harian hulu habis |
| `PROVIDER_DISABLED` | 503 | Provider dimatikan owner / auto-disable karena gagal beruntun |
| `PROVIDER_TIMEOUT` | 504 | Hulu tidak merespons dalam 15 detik |
| `UPSTREAM_ERROR` | 502 | Hulu membalas error (pesan dinormalisasi) |
| `BAD_REQUEST` | 400 | Parameter tidak valid |
| `PAYLOAD_TOO_LARGE` | 413 | Body melebihi 1 MB |

## Aturan proxy

- Hanya host di registry yang dihubungi; tidak ada parameter `url=` dari pengunjung (anti-SSRF).
- Rate limit: 30 req/menit/IP global + per-provider (default 30, bisa lebih ketat).
- Cache GET: LRU in-memory maks 200 entri, TTL per provider (60 dtk–1 jam). Hit ke-2: `meta.cached=true`.
- Key hulu ditempel server dari env; tidak pernah muncul di respons, URL, atau log.
- Contoh: `GET /api/v1/kbbi/api/kbbi?kata=senja`, `GET /api/v1/open-meteo/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m`.
