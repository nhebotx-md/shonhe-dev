# PRODUCT.md — shonhe-dev

## Tujuan

Web bermerek **shonhe-dev**: identitas publik user sebagai penyedia endpoint API, plus hub API
yang bisa dipakai pengunjung **tanpa apikey** ("Di webku jadi tanpa apikey! Itu harus (jika bisa)").

## Pengguna

| Pengguna | Kebutuhan |
|---|---|
| Pengunjung publik (developer bot WA, pengguna API) | Memanggil endpoint tanpa daftar/tanpa key; membaca docs; try-it dari browser |
| Bot WhatsApp milik user (basebot dkk.) | Memanggil endpoint shonhe-dev sebagai sumber data |
| Owner (user) | Mengelola provider + key (Fase 1); panel terminal (Fase 2, ditunda) |

## Fitur Fase 1

- **A1 Katalog endpoint** — daftar provider per kategori + badge status hidup/mati.
- **A2 Proxy tanpa apikey** — `GET/POST /api/v1/<provider>/<path>`, key ditempel server dari env.
- **A3 Dokumentasi + try-it** — tiap endpoint: parameter, contoh, tombol coba langsung.
- **A4 Status & transparansi** — kesehatan tiap provider (terakhir dicek, latensi, hit hari ini).
- **A5 Branding** — landing shonhe-dev, bukan sekadar daftar link.
- **A6 Cold start jujur** — loading state + pesan "server sedang bangun ~30–60 detik".

## Bukan fitur Fase 1

Panel terminal (upload ZIP bot, terminal web, QR pairing) — Fase 2, Oracle Cloud Always Free.
Registrasi publik — tidak ada. Login admin — Fase 2.

## Janji yang bisa dan tidak bisa dipenuhi

- BISA: pengunjung tanpa key (42 provider gratis + Nikka key publik + 16 login+key bila user memasang key-nya).
- TIDAK BISA: endpoint berbayar menjadi gratis (kirim.ozolab.id dikeluarkan dari katalog).
- Kuota free-tier tetap berlaku dan menjadi tanggung jawab owner; guard + kill-switch adalah pengaman, bukan penghilang batas.
- API komunitas bisa mati kapan saja; katalog siap kehilangan provider tanpa merusak hub.
