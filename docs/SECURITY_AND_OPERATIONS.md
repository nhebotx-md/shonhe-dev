# SECURITY_AND_OPERATIONS.md — shonhe-dev Fase 1

## Keamanan proxy

- **Bukan open proxy.** Host hulu hanya dari registry (`server/src/providers/registry.generated.ts`,
  sumber `mapping/*.json`). URL hulu dibangun dari `baseUrl` registry + path allowlist — host
  tidak pernah diambil dari request pengunjung. Path dengan `..`, backslash, atau `://` ditolak.
- **Key server-side saja.** Key dibaca dari env (`NIKKA_API_KEY`, dst.), ditempel saat forward,
  tidak pernah masuk respons, URL, header respons, atau log.
- **Tidak ada secret di repo.** `.env` di-gitignore; `.env.example` hanya berisi nama var + placeholder.
  Sebelum push, periksa `git status` dan `git diff --cached` — tidak ada nilai key.
- **Batas:** body maks 1 MB (413), timeout hulu 15 detik (504), rate limit 30 req/menit/IP + per-provider (429).
- **Header:** `x-powered-by` dimatikan; `trust proxy` 1 (Render) supaya rate limit per IP benar.
- **Log:** satu baris JSON per kejadian; tidak mencatat isi body/query (bisa berisi data pribadi).

## Operasional (Render Free)

- **Tidur:** service tidur setelah 15 menit idle; cold start ~30–60 detik. Frontend menampilkan
  pesan jujur + retry 1x (timeout fetch 90 detik).
- **Keep-alive:** UptimeRobot gratis, ping `GET /healthz` tiap 10 menit (keputusan user, Q11).
  Anggaran 750 jam/bulan cukup untuk 24/7 (~720 jam).
- **Kill-switch:** env `DISABLED_PROVIDERS` (dipisah koma) di dashboard Render → service restart → diterapkan.
  Auto-disable juga terjadi setelah 3 health check gagal beruntun.
- **Data:** tidak ada yang persisten (by design). Statistik, cache, dan health history hilang tiap
  tidur/restart. Pemulihan = redeploy dari GitHub.
- **Resource:** target RAM steady < 400 MB (batas 512 MB); bandwidth 5 GB/bulan — pantau di dashboard
  Render; nonaktifkan provider boros via `DISABLED_PROVIDERS` bila mendekati batas.
- **Health check:** interval 10 menit saat service bangun + refresh latar bila halaman status dibuka
  dan data lebih tua dari 5 menit. Status menampilkan `lastChecked` dengan jujur.

## ToS redistribusi

Sebagian provider mungkin melarang redistribusi/resale akses API mereka. Sebelum provider diaktifkan,
cek ToS-nya; bila melarang proxy publik, coret dari katalog (`tosStatus: checked-blocked`).
Tugas ini dicatat di registry per provider — jangan dilewati (Fase 1b).

## Deploy checklist

1. `npm run build` sukses lokal.
2. Repo GitHub `shonhe-dev` (publik) berisi kode ini, tanpa `.env` dan tanpa secret.
3. Render: New Web Service → hubungkan repo → build `npm install && npm run build` → start
   `node dist/index.js` → health check `/healthz` → env `NODE_ENV=production` + key provider.
4. Smoke test: `/` tampil, `/healthz` 200, `/api/v1/providers` 200,
   3 endpoint proxy mengembalikan envelope sukses, SSRF ditolak, 429 muncul setelah batas.
