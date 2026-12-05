# DESIGN.md — shonhe-dev (Hallmark v2.0.0)

## Sistem

- **Metodologi:** Hallmark v2.0.0 (skill di `~/workspace/web-design-engine/repos/hallmark`).
  Floor mengikat semua output; `sloplint` statis harus 0 FAIL sebelum rilis.
- **Genre:** modern-minimal. **Shape:** Index (katalog sebagai isi utama).
- **Job:** try — pengunjung datang untuk mencoba endpoint.
- **Tema utama:** **Cobalt** (deal 1/3, seed shonhe-dev) — terang, Familjen Grotesk + IBM Plex Sans +
  JetBrains Mono, aksen cobalt, paper oklch(98.6% 0.005 250).
- **Varian gelap:** **Console** — graphite oklch(17% 0.008 250), Host Grotesk + Atkinson Hyperlegible
  Mono, aksen amber (orang) + cool (instrumen). Dipakai lewat toggle tema (`data-theme="dark"`).
- **Signature:** try-it langsung — contoh panggilan nyata yang bisa dieksekusi dari halaman.

## Token

Token hidup di `client/src/styles/tokens.css` (hasil `theme.mjs scaffold cobalt`) dan
`client/src/styles/app.css` (varian gelap + gaya halaman). Semua warna dan font lewat token
di `:root` / `[data-theme="dark"]` — tidak ada warna literal di luar blok token.

## Komposisi

- **Landing:** Statement hero (headline, satu kalimat, dua aksi) → Showcase (contoh panggilan hidup)
  → Index (kategori) → langkah cara pakai → status ringkas → footer mast.
- **Katalog:** Index — filter kategori + pencarian + kartu provider.
- **Docs endpoint:** Table (parameter) + Showcase (contoh curl) + TryIt.
- **Status:** Table (provider, terakhir dicek, latensi, hit, gagal beruntun).

## Larangan (Floor Hallmark)

Tanpa eyebrow, tanpa label kapital ber-spasi, tanpa gradient ungu-biru, tanpa card-dalam-card,
tanpa emoji sebagai ikon, tanpa metrik/angka karangan, tanpa `transition: all`.

## Kontras & responsif

Kontras body ≥ 4,5:1 di kedua tema. Responsif 375 / 768 / 1280 / 1440. Konten terlihat
tanpa JavaScript (pesan noscript diisi server bila frontend belum di-build).
