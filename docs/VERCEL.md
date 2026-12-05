# Deploy shonhe-dev di Vercel (Hobby, serverless)

## Arsitektur di Vercel

- **Frontend statis** (React + Vite) di-build ke `client/dist` dan disajikan
  Vercel sebagai file statis (`outputDirectory: client/dist` di `vercel.json`).
- **Backend** (Express) berjalan sebagai satu Serverless Function
  `api/index.ts`, yang mengekspor aplikasi Express dari
  `server/src/app.ts`. `server/src/index.ts` tetap menjadi entry point
  long-lived server (lokal / Render) — `app.listen()` + health loop hanya
  ada di sana, bukan di function.
- **Rewrites** (`vercel.json`, urutan penting):
  1. `/api/:path*` → `/api/index`
  2. `/healthz` → `/api/index`
  3. `/(.*)` → `/index.html` (SPA fallback; file statis yang ada selalu
     didahulukan Vercel sebelum rewrite, jadi aset `/assets/*` aman)
- **Output build tidak konflik**: Vite menulis `client/dist`, `tsc`
  menulis `dist/server/...` — sudah terpisah sejak awal, tidak ada yang
  diubah untuk ini. File `dist/server/*` tidak pernah tersaji publik.

## Degradasi yang diketahui (serverless, diterima)

Di Vercel, tiap invocation bisa jalan di instance baru dan instance bisa
mati kapan saja. Akibatnya state in-memory **tidak persisten**:

- **Cache LRU** (`server/src/lib/cache.js`): sering kosong di invocation
  baru → lebih banyak request diteruskan ke upstream.
- **Rate limit** (`server/src/lib/rateLimit.js`): dihitung per instance,
  bukan global — batas 30 req/menit/IP tidak dijamin seragam.
- **Status/health** (`server/src/health/checker.js`): `startHealthLoop()`
  tidak jalan di function; `/api/v1/status` hanya mengandalkan
  `refreshIfStale()` (cek latar saat halaman status dibuka, best-effort)
  sehingga kolom `lastChecked` bisa kosong/`unknown` di instance dingin.
  `hitsToday` juga reset tiap instance baru.
- Logika proxy/registry/rate-limit/cache **tidak diubah** — hanya
  perilaku state-nya yang melemah di serverless.

## Risiko kebijakan (dicatat, sudah diterima user)

Vercel dilaporkan mencantumkan layanan "proxies" sebagai never-fair-use,
dan paket Hobby hanya untuk non-komersial. shonhe-dev adalah layanan
proxy publik — ada risiko akun/proyek diturunkan atau dinonaktifkan
Vercel. Bila itu terjadi, kandidat pengganti adalah Railway Free
(lihat `~/workspace/web-design-engine/reports/hosting-tanpa-kartu.md`).

## Langkah deploy (dashboard Vercel, belum dilakukan)

1. Daftar/login di vercel.com via GitHub (`nhebotx-md`).
2. Add New → Project → Import `nhebotx-md/shonhe-dev` (branch `main`).
   Framework terdeteksi Vite; `vercel.json` sudah mengatur build command
   (`npm run build`) dan output directory (`client/dist`).
3. Environment Variables: `NODE_ENV=production`,
   `ZETTAI_API_KEY=APIKEYPUBLIC` (key publik yang diumumkan provider
   sendiri). Jangan isi `NIKKA_API_KEY` / `YTDLPYTON_API_KEY`
   (kosong = provider nonaktif, sesuai desain).
4. Deploy → tunggu build selesai.
5. Smoke test di domain `https://<nama>.vercel.app`:
   - `/healthz` → `{"ok":true}`
   - `/api/v1/kbbi/api/v1/entry/senja` → envelope sukses berisi data "senja"
   - `/api/v1/status` → daftar provider
   - `/` → landing page (HTML statis)
6. UptimeRobot (gratis): monitor `/healthz` tiap 10 menit — mengurangi
   cold start, meski function tetap cold bila lama tak dipakai.
