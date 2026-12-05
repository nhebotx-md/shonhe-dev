# shonhe-dev — hub API tanpa apikey

Agregator endpoint API gratis. Pengunjung memanggil endpoint lewat `https://shonhe-dev.onrender.com/api/v1/<provider>/<path>` **tanpa apikey** — key hulu (bila ada) ditempel server dari env.

## Fase 1 (sekarang): hub API di Render Free

- Satu service Express (TypeScript, ESM) melayani frontend React + proxy `/api/v1/*` + `/healthz`.
- Tanpa database. Registry provider = kode (`server/src/providers/`, digenerate dari `mapping/*.json`). State runtime (cache, rate limit, health) in-memory.
- Tema visual: Hallmark **Cobalt** (terang, utama) + **Console** (varian gelap).

## Perintah

```bash
npm install
npm run build        # registry + server + client
npm start            # node dist/server/src/index.js (PORT dari env, default 3000)
npm run dev          # jalankan hasil build dengan --watch
npm run dev:client   # Vite dev server (proxy /api ke localhost:3000)
```

## Deploy (butuh akun Render + repo GitHub — lihat docs)

1. Buat repo GitHub `shonhe-dev`, push kode ini.
2. Render dashboard → New Web Service → hubungkan repo. Atau pakai `render.yaml` (Blueprint).
3. Build: `npm install && npm run build`. Start: `node dist/server/src/index.js`. Health check: `/healthz`.
4. Isi env di dashboard Render (lihat `.env.example`). Key provider JANGAN di-commit.

## Dokumen

- `docs/PRODUCT.md` — tujuan, pengguna, fitur
- `docs/DESIGN.md` — sistem desain (Hallmark, tema Cobalt + Console)
- `docs/API_SPEC.md` — kontrak API proxy
- `docs/SECURITY_AND_OPERATIONS.md` — keamanan + operasional

## Batasan jujur

- Render Free tidur setelah 15 menit tanpa traffic (cold start ~30–60 detik). Opsional: keep-alive UptimeRobot (ping `/healthz` tiap 10 menit).
- API komunitas gratis bisa mati sewaktu-waktu — halaman status menampilkan terakhir dicek tiap provider.
- Panel terminal (upload ZIP bot, terminal web) adalah Fase 2 di Oracle — tidak ada di repo ini.
