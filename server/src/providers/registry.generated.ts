// GENERATED — jangan edit manual. Sumber: mapping/*.json
// Dibuat oleh scripts/build-registry.mjs. Jalankan `npm run build:registry` setelah mengubah mapping.
import type { ProviderInfo } from "../../../shared/types.js";

export const PROVIDERS: ProviderInfo[] = [
  {
    "id": "abtech",
    "name": "AB Tech API",
    "category": "Tools",
    "baseUrl": "https://api-ab-tech.zone.id/",
    "docsUrl": "https://www.api-ab-tech.zone.id/",
    "description": "Dashboard API AB Tech: downloader, AI, dan pencarian.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "unmapped",
    "unmappedReason": "Dashboard statis tanpa path API di domainnya sendiri (/api-details/2 balas 404); daftar fiturnya hanya tautan ke banyak subdomain Cloudflare Workers (ab-ytdl, ab-tiktokdl, ab-chatgpt4o, dst.), dan worker yang diuji balas HTTP 500 ('Nonce not found'), sehingga tidak ada endpoint yang bisa dipetakan ke satu baseUrl.",
    "endpoints": []
  },
  {
    "id": "agatz",
    "name": "Agatz API",
    "category": "Downloader",
    "baseUrl": "https://api.agatz.xyz",
    "docsUrl": "https://api.agatz.xyz/",
    "description": "API multi-fitur untuk downloader dan tools.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "unmapped",
    "unmappedReason": "Root dan /docs membalas 401 Forbidden (curl dan browser); satu-satunya path terdokumentasi yang ditemukan (via repo bot) adalah konten dewasa /api/xnxx dan /api/xnxxdown, yang juga 401 dan tidak dimasukkan.",
    "endpoints": []
  },
  {
    "id": "ahmadminipair",
    "name": "AHMAD-MD Pairing",
    "category": "WhatsApp",
    "baseUrl": "https://ahmadminipair.vercel.app/",
    "docsUrl": "https://ahmadminipair.vercel.app/",
    "description": "Portal pairing gratis bot WhatsApp AHMAD-MD (844+ perintah): masukkan nomor, dapatkan pairing code, bot langsung aktif 24/7.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/code",
        "method": "GET",
        "summary": "Meminta pairing code WhatsApp untuk nomor yang diberikan.",
        "params": [
          {
            "name": "number",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Nomor WhatsApp lengkap dengan kode negara, digit saja (contoh: 6281234567890)."
          }
        ],
        "example": {
          "url": "/api/v1/ahmadminipair/code?number=6281234567890",
          "description": "Meminta pairing code untuk nomor contoh."
        },
        "responseNote": "Terverifikasi 200 dengan nomor dummy: {\"code\":\"R7KECBSC\",\"status\":\"new_pairing\"}. Kode berlaku sekitar 1 menit; hubungkan via WhatsApp > Perangkat Tertaut > Tautkan dengan nomor telepon.",
        "verifiedStatus": 200
      },
      {
        "path": "/status",
        "method": "GET",
        "summary": "Melihat status server pairing dan jumlah bot yang sedang terhubung.",
        "params": [],
        "example": {
          "url": "/api/v1/ahmadminipair/status",
          "description": "Cek kesehatan server pairing."
        },
        "responseNote": "Terverifikasi 200: {\"status\":\"active\",\"connected\":21,\"connecting\":1}.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "akuari",
    "name": "Akuari API",
    "category": "Tools",
    "baseUrl": "https://api.akuari.my.id",
    "docsUrl": "https://api.akuari.my.id/docs",
    "description": "Kumpulan API gratis untuk tools bot, cek IP, dan cek website.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "unmapped",
    "unmappedReason": "Host utama mengembalikan HTML SPA untuk semua path dan /docs diblokir Cloudflare 403; endpoint yang hidup ada di subdomain terpisah (myip.api.akuari.my.id/myip dan /whois, webdowncheck.api.akuari.my.id/api, visitor.api.akuari.my.id/umum/view) sehingga tidak bisa dipetakan ke satu baseUrl.",
    "endpoints": []
  },
  {
    "id": "alamat",
    "name": "Alamat Indonesia (SEME)",
    "category": "Data Indonesia",
    "baseUrl": "https://alamat.thecloudalert.com",
    "docsUrl": "https://alamat.thecloudalert.com/",
    "description": "Alamat Indonesia berjenjang provinsi hingga kelurahan plus kode pos.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 3600,
    "dailyBudget": null,
    "tosStatus": "checked-ok",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/provinsi/get/",
        "method": "GET",
        "summary": "Daftar seluruh provinsi Indonesia",
        "params": [],
        "example": {
          "description": "Daftar provinsi",
          "url": "/api/v1/alamat/api/provinsi/get/"
        },
        "responseNote": "Terverifikasi 200: {\"status\":200,\"message\":\"Berhasil\",\"result\":[{\"id\":\"1\",\"text\":\"Bali\"},...]}. Lisensi MIT.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/kabkota/get/",
        "method": "GET",
        "summary": "Daftar kabupaten/kota berdasarkan provinsi",
        "params": [
          {
            "description": "ID provinsi dari endpoint provinsi, contoh 32",
            "in": "query",
            "name": "d_provinsi_id",
            "required": true,
            "type": "integer"
          }
        ],
        "example": {
          "description": "Kabupaten/kota di provinsi id 32",
          "url": "/api/v1/alamat/api/kabkota/get/?d_provinsi_id=32"
        },
        "responseNote": "Terverifikasi 200: array {\"id\",\"text\"} kabupaten/kota.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/kecamatan/get/",
        "method": "GET",
        "summary": "Daftar kecamatan berdasarkan kabupaten/kota",
        "params": [
          {
            "description": "ID kabupaten/kota, contoh 1",
            "in": "query",
            "name": "d_kabkota_id",
            "required": true,
            "type": "integer"
          }
        ],
        "example": {
          "description": "Kecamatan di kabupaten/kota id 1",
          "url": "/api/v1/alamat/api/kecamatan/get/?d_kabkota_id=1"
        },
        "responseNote": "Terverifikasi 200: contoh hasil Abiansemal, Kuta.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/kelurahan/get/",
        "method": "GET",
        "summary": "Daftar kelurahan/desa berdasarkan kecamatan",
        "params": [
          {
            "description": "ID kecamatan, contoh 1",
            "in": "query",
            "name": "d_kecamatan_id",
            "required": true,
            "type": "integer"
          }
        ],
        "example": {
          "description": "Kelurahan di kecamatan id 1",
          "url": "/api/v1/alamat/api/kelurahan/get/?d_kecamatan_id=1"
        },
        "responseNote": "Terverifikasi 200: contoh hasil Abiansemal, Angantaka.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/kodepos/get/",
        "method": "GET",
        "summary": "Daftar kode pos berdasarkan kabupaten/kota dan kecamatan",
        "params": [
          {
            "description": "ID kabupaten/kota, contoh 1",
            "in": "query",
            "name": "d_kabkota_id",
            "required": true,
            "type": "integer"
          },
          {
            "description": "ID kecamatan, contoh 1",
            "in": "query",
            "name": "d_kecamatan_id",
            "required": true,
            "type": "integer"
          }
        ],
        "example": {
          "description": "Kode pos kecamatan id 1",
          "url": "/api/v1/alamat/api/kodepos/get/?d_kabkota_id=1&d_kecamatan_id=1"
        },
        "responseNote": "Terverifikasi 200: {\"result\":[{\"id\":\"2\",\"text\":\"80352\"}]}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/cari/index/",
        "method": "GET",
        "summary": "Cari alamat lengkap berdasarkan kata kunci",
        "params": [
          {
            "description": "Kata kunci alamat, contoh Soreang",
            "in": "query",
            "name": "keyword",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Cari alamat Soreang",
          "url": "/api/v1/alamat/api/cari/index/?keyword=Soreang"
        },
        "responseNote": "Terverifikasi 200: hasil berisi negara, provinsi, kabkota, kecamatan, desakel.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "bank",
    "name": "Bank Indonesia (SEME)",
    "category": "Data Indonesia",
    "baseUrl": "https://bank.thecloudalert.com",
    "docsUrl": "https://bank.thecloudalert.com/",
    "description": "Daftar bank Indonesia menurut OJK dalam format Select2 dan DataTable.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 3600,
    "dailyBudget": null,
    "tosStatus": "checked-ok",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/select2/",
        "method": "GET",
        "summary": "Daftar bank format Select2 (id dan nama)",
        "params": [
          {
            "description": "Filter nama bank, contoh bri",
            "in": "query",
            "name": "keyword",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Cari bank BRI format Select2",
          "url": "/api/v1/bank/api/select2/?keyword=bri"
        },
        "responseNote": "Endpoint terdokumentasi di halaman utama, TAPI diuji 2x 5 Des 2026: 500 (body kosong). Lisensi API dan framework MIT.",
        "verifiedStatus": 500
      },
      {
        "path": "/api/get/",
        "method": "GET",
        "summary": "Daftar bank format DataTable (lengkap dengan alamat dan telepon)",
        "params": [
          {
            "description": "Filter nama bank, contoh vict",
            "in": "query",
            "name": "keyword",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Cari bank Victoria format DataTable",
          "url": "/api/v1/bank/api/get/?keyword=vict"
        },
        "responseNote": "Terverifikasi 200: {\"data\":[[\"71\",\"BANK UMUM SWASTA NASIONAL\",\"566\",\"PT BANK VICTORIA INTERNATIONAL Tbk\",...]],\"recordsTotal\":\"2\"}.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "bmkg",
    "name": "BMKG Data Terbuka",
    "category": "Cuaca & Gempa",
    "baseUrl": "https://data.bmkg.go.id",
    "docsUrl": "https://data.bmkg.go.id/",
    "description": "Data terbuka resmi BMKG: prakiraan cuaca desa/kelurahan dan data gempabumi.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 60,
    "cacheTtlSec": 60,
    "dailyBudget": null,
    "tosStatus": "checked-ok",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/DataMKG/TEWS/autogempa.json",
        "method": "GET",
        "summary": "Gempabumi terbaru (M 5.0+ atau dirasakan)",
        "params": [],
        "example": {
          "description": "Gempa terbaru BMKG",
          "url": "/api/v1/bmkg/DataMKG/TEWS/autogempa.json"
        },
        "responseNote": "Terverifikasi 200: {\"Infogempa\":{\"gempa\":{\"Tanggal\":\"04 Des 2026\",\"Magnitude\":\"4.4\",...}}}. Wajib mencantumkan BMKG sebagai sumber data.",
        "verifiedStatus": 200
      },
      {
        "path": "/DataMKG/TEWS/gempaterkini.json",
        "method": "GET",
        "summary": "Daftar 15 gempabumi M 5.0+ terbaru",
        "params": [],
        "example": {
          "description": "15 gempa M 5.0+ terbaru",
          "url": "/api/v1/bmkg/DataMKG/TEWS/gempaterkini.json"
        },
        "responseNote": "Terverifikasi 200: array 15 gempa dengan Tanggal, Magnitude, Kedalaman, Coordinates, Wilayah.",
        "verifiedStatus": 200
      },
      {
        "path": "/DataMKG/TEWS/gempadirasakan.json",
        "method": "GET",
        "summary": "Daftar 15 gempabumi dirasakan terbaru",
        "params": [],
        "example": {
          "description": "15 gempa dirasakan terbaru",
          "url": "/api/v1/bmkg/DataMKG/TEWS/gempadirasakan.json"
        },
        "responseNote": "Terverifikasi 200: array 15 gempa dirasakan beserta skala MMI wilayah yang merasakan.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "bmkg-cuaca",
    "name": "BMKG Prakiraan Cuaca",
    "category": "Cuaca & Gempa",
    "baseUrl": "https://api.bmkg.go.id",
    "docsUrl": "https://api.bmkg.go.id/",
    "description": "Prakiraan cuaca 3 harian per kelurahan/desa (per 3 jam) dari BMKG. Wajib mencantumkan BMKG sebagai sumber.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 60,
    "cacheTtlSec": 60,
    "dailyBudget": null,
    "tosStatus": "checked-ok",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/publik/prakiraan-cuaca",
        "method": "GET",
        "summary": "Prakiraan cuaca 3 harian per kelurahan/desa (per 3 jam)",
        "params": [
          {
            "description": "Kode wilayah administrasi tingkat IV, contoh 31.71.03.1001 (Kelurahan Kemayoran)",
            "in": "query",
            "name": "adm4",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Prakiraan cuaca Kelurahan Kemayoran, Jakarta Pusat",
          "url": "/api/v1/bmkg-cuaca/publik/prakiraan-cuaca?adm4=31.71.03.1001"
        },
        "responseNote": "Terverifikasi 200: lokasi + array cuaca (t suhu, hu, weather_desc, ws). Wajib mencantumkan BMKG sebagai sumber.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "bukuacak",
    "name": "Bukuacak",
    "category": "Data Indonesia",
    "baseUrl": "https://srv.shabriafrizal.art/bukuacak/api/v1",
    "docsUrl": "https://bukuacak.vercel.app/api",
    "description": "Rekomendasi dan koleksi buku Indonesia; semua endpoint publik tanpa API key (API berjalan di host srv.shabriafrizal.art, dokumentasi di aplikasi Vercel).",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 3600,
    "dailyBudget": null,
    "tosStatus": "checked-ok",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/book",
        "method": "GET",
        "summary": "Daftar buku dengan filter dan pengurutan",
        "params": [
          {
            "description": "Urutan: newest, oldest, titleAZ, titleZA, priceLowHigh, priceHighLow",
            "in": "query",
            "name": "sort",
            "required": false,
            "type": "string"
          },
          {
            "description": "Nomor halaman, contoh 1",
            "in": "query",
            "name": "page",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Tahun terbit, contoh 2023",
            "in": "query",
            "name": "year",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Genre buku, contoh Romance",
            "in": "query",
            "name": "genre",
            "required": false,
            "type": "string"
          },
          {
            "description": "Kata kunci judul/penulis, contoh cinta",
            "in": "query",
            "name": "keyword",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Daftar buku genre Romance halaman 1",
          "url": "/api/v1/bukuacak/book?page=1&genre=Romance"
        },
        "responseNote": "Terverifikasi 200: {\"books\":[{\"_id\":\"...\",\"title\":\"Asmaraloka Plus Chapter\",\"author\":{\"name\":\"Arata Kim\"},...}]}.",
        "verifiedStatus": 200
      },
      {
        "path": "/book/:_id",
        "method": "GET",
        "summary": "Detail satu buku berdasarkan ID",
        "params": [
          {
            "description": "ID buku, contoh 6782324379bd51cee772b72d",
            "in": "path",
            "name": "_id",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Detail buku Harry Potter dan Si Anak Terkutuk",
          "url": "/api/v1/bukuacak/book/6782324379bd51cee772b72d"
        },
        "responseNote": "Terverifikasi 200: detail lengkap buku (judul, penulis, kategori, sinopsis). Alternatif: /book?_id=<id> juga didukung per docs.",
        "verifiedStatus": 200
      },
      {
        "path": "/random_book",
        "method": "GET",
        "summary": "Ambil satu buku acak dengan filter opsional",
        "params": [
          {
            "description": "Tahun terbit, contoh 2023",
            "in": "query",
            "name": "year",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Genre buku, contoh Romance",
            "in": "query",
            "name": "genre",
            "required": false,
            "type": "string"
          },
          {
            "description": "Kata kunci, contoh cinta",
            "in": "query",
            "name": "keyword",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Buku Romance acak",
          "url": "/api/v1/bukuacak/random_book?genre=Romance"
        },
        "responseNote": "Terverifikasi 200: satu objek buku acak {\"_id\":\"...\",\"title\":\"Cahaya Mentari Pagi\",...}.",
        "verifiedStatus": 200
      },
      {
        "path": "/stats/genre",
        "method": "GET",
        "summary": "Statistik jumlah buku per genre",
        "params": [],
        "example": {
          "description": "Statistik genre buku",
          "url": "/api/v1/bukuacak/stats/genre"
        },
        "responseNote": "Terverifikasi 200: {\"genre_statistics\":[{\"count\":306,\"genre\":\"Picture Books\"},{\"count\":260,\"genre\":\"Self-Improvement\"},...]}.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "caliph",
    "name": "Caliph Dev",
    "category": "Lainnya",
    "baseUrl": "https://caliph.dev/",
    "docsUrl": "https://caliph.dev/",
    "description": "Situs portofolio pribadi Caliph Atibrata, developer backend.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "unmapped",
    "unmappedReason": "Situs portofolio pribadi, bukan API: tidak ada endpoint maupun halaman docs (/docs, /api, /api/docs, /openapi.json semuanya 404).",
    "endpoints": []
  },
  {
    "id": "crafters",
    "name": "Crafters API",
    "category": "Tools",
    "baseUrl": "https://api.crafters.biz.id",
    "docsUrl": "https://api.crafters.biz.id",
    "description": "API Crafters (tidak aktif).",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "unmapped",
    "unmappedReason": "Domain tidak aktif: HTTPS tanpa respons (empty reply), HTTP dialihkan ke halaman 'domain dijual' di pulaudomain.",
    "endpoints": []
  },
  {
    "id": "davidcyriltech",
    "name": "David Cyril Apis",
    "category": "Lainnya",
    "baseUrl": "https://apis.davidcyriltech.my.id",
    "docsUrl": "https://apis.davidcyriltech.my.id/docs",
    "description": "Kumpulan REST API gratis untuk AI, downloader, dan tools dengan 614 endpoint.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/ai/deepseek-v3.2-thinking",
        "method": "GET",
        "summary": "Chat AI DeepSeek V3.2 Thinking.",
        "params": [
          {
            "name": "prompt",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Pertanyaan untuk AI"
          }
        ],
        "example": {
          "url": "/api/v1/davidcyriltech/ai/deepseek-v3.2-thinking?prompt=Hi",
          "description": "Tanya 'Hi' ke DeepSeek"
        },
        "responseNote": "Endpoint ada (tanpa prompt: 400 'Provide ?prompt='); saat uji dengan prompt: 500 'Chat request failed with status 404' (upstream AI gagal).",
        "verifiedStatus": 500
      },
      {
        "path": "/tools/qrcode",
        "method": "GET",
        "summary": "Buat kode QR dari teks atau URL.",
        "params": [
          {
            "name": "text",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Teks atau URL untuk kode QR"
          }
        ],
        "example": {
          "url": "/api/v1/davidcyriltech/tools/qrcode?text=Hello",
          "description": "Buat QR dari 'Hello'"
        },
        "responseNote": "Gambar PNG kode QR.",
        "verifiedStatus": 200
      },
      {
        "path": "/tools/translate",
        "method": "GET",
        "summary": "Terjemahkan teks ke bahasa lain.",
        "params": [
          {
            "name": "text",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Teks yang diterjemahkan"
          },
          {
            "name": "to",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Kode bahasa tujuan, contoh: id"
          }
        ],
        "example": {
          "url": "/api/v1/davidcyriltech/tools/translate?text=Hello&to=id",
          "description": "Terjemahkan 'Hello' ke Indonesia"
        },
        "responseNote": "JSON {creator, success, original_text, translated_text, language}.",
        "verifiedStatus": 200
      },
      {
        "path": "/search/google",
        "method": "GET",
        "summary": "Pencarian Google.",
        "params": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Kata kunci pencarian"
          }
        ],
        "example": {
          "url": "/api/v1/davidcyriltech/search/google?q=kucing",
          "description": "Cari 'kucing' di Google"
        },
        "responseNote": "JSON {creator, success, data:[{id, title, ...}]}.",
        "verifiedStatus": 200
      },
      {
        "path": "/download/tiktokv2",
        "method": "GET",
        "summary": "Unduh video TikTok.",
        "params": [
          {
            "name": "url",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "URL video TikTok"
          }
        ],
        "example": {
          "url": "/api/v1/davidcyriltech/download/tiktokv2?url=https%3A%2F%2Fwww.tiktok.com%2F%40tiktok%2Fvideo%2F7250000000000000000",
          "description": "Unduh video TikTok contoh"
        },
        "responseNote": "Tercantum di halaman docs (data-path); belum diuji live.",
        "verifiedStatus": null
      },
      {
        "path": "/ssweb",
        "method": "GET",
        "summary": "Tangkapan layar (screenshot) sebuah website.",
        "params": [
          {
            "name": "url",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "URL website yang diambil gambarnya"
          }
        ],
        "example": {
          "url": "/api/v1/davidcyriltech/ssweb?url=https%3A%2F%2Fexample.com",
          "description": "Screenshot example.com"
        },
        "responseNote": "Tercantum di halaman docs (data-path); belum diuji live.",
        "verifiedStatus": null
      }
    ]
  },
  {
    "id": "doa",
    "name": "API Doa Harian",
    "category": "Islami",
    "baseUrl": "https://doa-doa-api-ahmadramadhan.fly.dev",
    "docsUrl": "https://doa-doa-api-ahmadramadhan.fly.dev/",
    "description": "Kumpulan doa harian Islam beserta ayat, latin, dan artinya.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 3600,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api",
        "method": "GET",
        "summary": "Daftar semua doa harian",
        "params": [],
        "example": {
          "description": "Semua doa harian",
          "url": "/api/v1/doa/api"
        },
        "responseNote": "Terverifikasi 200: array doa {\"id\":\"1\",\"doa\":\"Doa sebelum tidur\",\"ayat\":\"...\",\"latin\":\"...\",\"artinya\":\"...\"}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/:id",
        "method": "GET",
        "summary": "Doa spesifik berdasarkan ID",
        "params": [
          {
            "description": "ID doa, contoh 1",
            "in": "path",
            "name": "id",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Doa sebelum tidur (id 1)",
          "url": "/api/v1/doa/api/1"
        },
        "responseNote": "Terverifikasi 200: satu objek doa id 1.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/doa/:doa",
        "method": "GET",
        "summary": "Cari doa berdasarkan nama doa",
        "params": [
          {
            "description": "Nama doa tanpa kata 'doa' di depan, contoh tidur",
            "in": "path",
            "name": "doa",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Doa sebelum tidur",
          "url": "/api/v1/doa/api/doa/tidur"
        },
        "responseNote": "Terverifikasi 200: {\"id\":\"1\",\"doa\":\"Doa sebelum tidur\",...}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/doa/v1/random",
        "method": "GET",
        "summary": "Ambil satu doa acak",
        "params": [],
        "example": {
          "description": "Doa acak",
          "url": "/api/v1/doa/api/doa/v1/random"
        },
        "responseNote": "Terverifikasi 200: array berisi satu doa acak, contoh id 11 Doa setelah wudhu.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "fgsi1",
    "name": "Fgsi1 REST API & Brat",
    "category": "Tools",
    "baseUrl": "https://fgsi1-restapi.hf.space",
    "docsUrl": "https://huggingface.co/spaces/fgsi1/restapi",
    "description": "REST API dan generator stiker/video BRAT di Hugging Face Spaces.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "unmapped",
    "unmappedReason": "Kedua Hugging Face Space berstatus PAUSED (semua path balas halaman HF 206); app.py restapi hanya server placeholder 'Hello World' dan source brat bersifat privat (clone via secret), sehingga tidak ada endpoint yang bisa diverifikasi hidup.",
    "endpoints": []
  },
  {
    "id": "flvto",
    "name": "Flvto (Tube Media Converter)",
    "category": "Downloader",
    "baseUrl": "https://api.flvto.online",
    "docsUrl": "https://api.flvto.online/docs/",
    "description": "Konverter YouTube ke MP3/MP4 (Tube Media Converter).",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "unmapped",
    "unmappedReason": "Domain terparkir: root dan /api balas 403; halaman /docs hanya manual instalasi software self-hosted (Tube Media Converter) yang API-nya nonaktif secara default, tanpa path endpoint publik yang bisa diverifikasi.",
    "endpoints": []
  },
  {
    "id": "gempa-ndav",
    "name": "Quakemon (Gempa NDAV)",
    "category": "Cuaca & Gempa",
    "baseUrl": "https://gempa.ndav.my.id",
    "docsUrl": "https://gempa.ndav.my.id/",
    "description": "API gempa BMKG dan prakiraan cuaca per jam berbasis Open-Meteo.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 60,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/earthquakes/latest",
        "method": "GET",
        "summary": "Gempabumi terbaru BMKG",
        "params": [],
        "example": {
          "description": "Gempa terbaru",
          "url": "/api/v1/gempa-ndav/api/earthquakes/latest"
        },
        "responseNote": "Terverifikasi 200: {\"ok\":true,\"source\":\"BMKG TEWS\",\"data\":{\"Tanggal\":\"04 Des 2026\",\"Magnitude\":\"4.4\",...}}. Spesifikasi lengkap di /api/openapi.json.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/earthquakes/recent",
        "method": "GET",
        "summary": "Daftar gempa M 5.0+ terbaru",
        "params": [
          {
            "description": "Filter level, contoh all",
            "in": "query",
            "name": "level",
            "required": false,
            "type": "string"
          },
          {
            "description": "Kata kunci pencarian wilayah",
            "in": "query",
            "name": "q",
            "required": false,
            "type": "string"
          },
          {
            "description": "Jumlah item, contoh 15",
            "in": "query",
            "name": "limit",
            "required": false,
            "type": "integer"
          }
        ],
        "example": {
          "description": "15 gempa terbaru",
          "url": "/api/v1/gempa-ndav/api/earthquakes/recent?limit=15"
        },
        "responseNote": "Terverifikasi 200: {\"ok\":true,\"data\":{\"total\":15,\"count\":15,\"items\":[...]}}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/earthquakes/felt",
        "method": "GET",
        "summary": "Daftar gempa dirasakan (MMI) terbaru",
        "params": [
          {
            "description": "Filter level",
            "in": "query",
            "name": "level",
            "required": false,
            "type": "string"
          },
          {
            "description": "Kata kunci pencarian wilayah",
            "in": "query",
            "name": "q",
            "required": false,
            "type": "string"
          },
          {
            "description": "Jumlah item, contoh 15",
            "in": "query",
            "name": "limit",
            "required": false,
            "type": "integer"
          }
        ],
        "example": {
          "description": "15 gempa dirasakan terbaru",
          "url": "/api/v1/gempa-ndav/api/earthquakes/felt?limit=15"
        },
        "responseNote": "Terverifikasi 200: {\"ok\":true,\"data\":{\"total\":15,\"items\":[...]}}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/earthquakes/summary",
        "method": "GET",
        "summary": "Ringkasan lengkap gempa BMKG",
        "params": [],
        "example": {
          "description": "Ringkasan gempa",
          "url": "/api/v1/gempa-ndav/api/earthquakes/summary"
        },
        "responseNote": "Terverifikasi 200: {\"ok\":true,\"data\":{\"counts\":{\"recent\":15,\"felt\":15},\"latest\":{...}}}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/weather/cities",
        "method": "GET",
        "summary": "Daftar dan pencarian kota untuk prakiraan cuaca",
        "params": [
          {
            "description": "Kata kunci nama kota",
            "in": "query",
            "name": "q",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Cari kota Jakarta",
          "url": "/api/v1/gempa-ndav/api/weather/cities?q=Jakarta"
        },
        "responseNote": "Terverifikasi 200: 7 kota preset dengan slug, nama, latitude, longitude.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/weather/forecast",
        "method": "GET",
        "summary": "Prakiraan cuaca real-time, 12 jam dan 5 hari",
        "params": [
          {
            "description": "Nama kota preset, contoh Jakarta",
            "in": "query",
            "name": "city",
            "required": false,
            "type": "string"
          },
          {
            "description": "Lintang (alternatif city)",
            "in": "query",
            "name": "lat",
            "required": false,
            "type": "number"
          },
          {
            "description": "Bujur (alternatif city)",
            "in": "query",
            "name": "lon",
            "required": false,
            "type": "number"
          },
          {
            "description": "Nama lokasi tampilan",
            "in": "query",
            "name": "name",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Prakiraan cuaca Jakarta",
          "url": "/api/v1/gempa-ndav/api/weather/forecast?city=Jakarta"
        },
        "responseNote": "Terverifikasi 200: {\"ok\":true,\"source\":\"Open-Meteo\",\"data\":{\"location\":{\"name\":\"Jakarta\",...}}}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/alerts",
        "method": "GET",
        "summary": "Evaluasi peringatan gempa dan cuaca aktif",
        "params": [
          {
            "description": "Nama kota, contoh Jakarta",
            "in": "query",
            "name": "city",
            "required": false,
            "type": "string"
          },
          {
            "description": "Lintang",
            "in": "query",
            "name": "lat",
            "required": false,
            "type": "number"
          },
          {
            "description": "Bujur",
            "in": "query",
            "name": "lon",
            "required": false,
            "type": "number"
          }
        ],
        "example": {
          "description": "Peringatan aktif untuk Jakarta",
          "url": "/api/v1/gempa-ndav/api/alerts?city=Jakarta"
        },
        "responseNote": "Terverifikasi 200: {\"ok\":true,\"source\":\"Quakemon Alert Engine\",\"data\":{\"weatherLocation\":{...}}}.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "ibnux",
    "name": "BMKG Importer (IbnuX)",
    "category": "Cuaca & Gempa",
    "baseUrl": "https://ibnux.github.io",
    "docsUrl": "https://ibnux.github.io/BMKG-importer/",
    "description": "File JSON statis prakiraan cuaca BMKG 3 harian per wilayah Indonesia.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 3600,
    "dailyBudget": null,
    "tosStatus": "checked-ok",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/BMKG-importer/cuaca/wilayah.json",
        "method": "GET",
        "summary": "Daftar seluruh wilayah beserta kode dan koordinat",
        "params": [],
        "example": {
          "description": "Daftar wilayah cuaca BMKG",
          "url": "/api/v1/ibnux/BMKG-importer/cuaca/wilayah.json"
        },
        "responseNote": "Terverifikasi 200: array wilayah {\"id\":\"501397\",\"propinsi\":\"Aceh\",\"kota\":\"Kota Banda Aceh\",\"lat\":\"5.544910\",\"lon\":\"95.343120\"}. Repo berlisensi MIT; data BMKG wajib disebut sumbernya.",
        "verifiedStatus": 200
      },
      {
        "path": "/BMKG-importer/cuaca/:idWilayah.json",
        "method": "GET",
        "summary": "Prakiraan cuaca 3 harian untuk satu kode wilayah",
        "params": [
          {
            "description": "Kode wilayah dari wilayah.json, contoh 501397",
            "in": "path",
            "name": "idWilayah",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Cuaca Kota Banda Aceh",
          "url": "/api/v1/ibnux/BMKG-importer/cuaca/501397.json"
        },
        "responseNote": "Terverifikasi 200, TAPI isi saat ini array kosong [] untuk kode yang diuji (501233 dan 501397) — data tampaknya sudah lama tidak diperbarui (repo terakhir commit ~3 tahun lalu).",
        "verifiedStatus": 200
      },
      {
        "path": "/BMKG-importer/icon/:kodeCuaca.png",
        "method": "GET",
        "summary": "Ikon PNG kondisi cuaca berdasarkan kode cuaca",
        "params": [
          {
            "description": "Kode cuaca BMKG, contoh 5",
            "in": "path",
            "name": "kodeCuaca",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Ikon cuaca kode 5",
          "url": "/api/v1/ibnux/BMKG-importer/icon/5.png"
        },
        "responseNote": "Terverifikasi 200: file PNG 19.172 byte. Bukan JSON.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "imrerezz",
    "name": "Im-Rerezz API",
    "category": "Tools",
    "baseUrl": "https://www.api.im-rerezz.xyz/",
    "docsUrl": "https://www.api.im-rerezz.xyz/",
    "description": "API Im-Rerezz (tidak aktif).",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "unmapped",
    "unmappedReason": "Domain terparkir: semua path dialihkan ke /lander (halaman GoDaddy for-sale), HTTPS tanpa respons; /docs, /api, /openapi.json, /redoc, /swagger semuanya hanya halaman lander.",
    "endpoints": []
  },
  {
    "id": "kbbi",
    "name": "KBBI",
    "category": "Data Indonesia",
    "baseUrl": "https://kbbi.raf555.dev",
    "docsUrl": "https://kbbi.raf555.dev/swagger/index.html",
    "description": "API KBBI tidak resmi dengan 211.500 entri edisi Oktober 2026.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 3600,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/v1/entry/:entry",
        "method": "GET",
        "summary": "Lihat definisi satu lema KBBI",
        "params": [
          {
            "description": "Kata/lema, contoh senja",
            "in": "path",
            "name": "entry",
            "required": true,
            "type": "string"
          },
          {
            "description": "Nomor entri bila ada homonim",
            "in": "query",
            "name": "entryNo",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Kembalikan data mentah",
            "in": "query",
            "name": "raw",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Definisi kata senja",
          "url": "/api/v1/kbbi/api/v1/entry/senja"
        },
        "responseNote": "Terverifikasi 200: {\"lemma\":\"senja\",\"entries\":[{\"entry\":\"sen.ja\",\"pronunciation\":\"sênja\",\"definitions\":[{\"definition\":\"waktu (hari) setengah gelap sesudah matahari terbenam\",...}]}]}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v1/entry/_search",
        "method": "GET",
        "summary": "Cari lema berdasarkan awalan kata",
        "params": [
          {
            "description": "Kata kunci pencarian, contoh senja",
            "in": "query",
            "name": "entry",
            "required": false,
            "type": "string"
          },
          {
            "description": "Jumlah hasil, contoh 5",
            "in": "query",
            "name": "limit",
            "required": true,
            "type": "integer"
          }
        ],
        "example": {
          "description": "Cari lema berawalan senja",
          "url": "/api/v1/kbbi/api/v1/entry/_search?entry=senja&limit=5"
        },
        "responseNote": "Terverifikasi 200: {\"lemmas\":[\"senja\",\"senja astronomis\",\"senja bahari\",\"senja buta\",\"senja kala\"]}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v1/entry/_random",
        "method": "GET",
        "summary": "Ambil satu lema acak",
        "params": [
          {
            "description": "Kembalikan data mentah",
            "in": "query",
            "name": "raw",
            "required": false,
            "type": "string"
          },
          {
            "description": "Jangan redirect, kembalikan JSON langsung",
            "in": "query",
            "name": "noredirect",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Lema acak KBBI",
          "url": "/api/v1/kbbi/api/v1/entry/_random"
        },
        "responseNote": "Terverifikasi 302: redirect ke /api/v1/entry/<lema acak> — ikuti redirect untuk mendapat definisi.",
        "verifiedStatus": 302
      },
      {
        "path": "/api/v1/entry/_wotd",
        "method": "GET",
        "summary": "Lema hari ini (word of the day)",
        "params": [
          {
            "description": "Kembalikan data mentah",
            "in": "query",
            "name": "raw",
            "required": false,
            "type": "string"
          },
          {
            "description": "Jangan redirect, kembalikan JSON langsung",
            "in": "query",
            "name": "noredirect",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Lema KBBI hari ini",
          "url": "/api/v1/kbbi/api/v1/entry/_wotd"
        },
        "responseNote": "Terverifikasi 302: redirect ke /api/v1/entry/<lema hari ini> — ikuti redirect untuk mendapat definisi.",
        "verifiedStatus": 302
      }
    ]
  },
  {
    "id": "kyio",
    "name": "KyioAPI",
    "category": "AI",
    "baseUrl": "https://api.kyio.web.id",
    "docsUrl": "https://api.kyio.web.id/docs",
    "description": "Gateway REST API gratis dengan 422+ endpoint AI, downloader, dan tools dalam satu kontrak JSON.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 10,
    "cacheTtlSec": 300,
    "dailyBudget": 1000,
    "tosStatus": "checked-blocked",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/v2/ai/hapgeta",
        "method": "GET",
        "summary": "Chat AI HAPGETA dengan berbagai mode (teks, coding, vision, dll).",
        "params": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Pertanyaan atau instruksi untuk AI"
          },
          {
            "name": "mode",
            "in": "query",
            "required": false,
            "type": "string",
            "description": "Mode chat: text, anything, coding, vision, dll"
          }
        ],
        "example": {
          "url": "/api/v1/kyio/api/v2/ai/hapgeta?q=Halo",
          "description": "Tanya 'Halo' ke HAPGETA AI"
        },
        "responseNote": "JSON {status, result:{mode, message}}; respons ~7 detik saat uji.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v2/bmkg",
        "method": "GET",
        "summary": "Info gempa bumi terbaru dari BMKG.",
        "params": [],
        "example": {
          "url": "/api/v1/kyio/api/v2/bmkg",
          "description": "Ambil info gempa terbaru"
        },
        "responseNote": "JSON {status, result:{waktu, magnitude, wilayah, dirasakan}}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v2/downloader/ytdl-clipto",
        "method": "GET",
        "summary": "Unduh video YouTube (info + tautan unduhan).",
        "params": [
          {
            "name": "url",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "URL video YouTube"
          }
        ],
        "example": {
          "url": "/api/v1/kyio/api/v2/downloader/ytdl-clipto?url=https%3A%2F%2Fyoutu.be%2FdQw4w9WgXcQ",
          "description": "Unduh video YouTube contoh"
        },
        "responseNote": "JSON {status, result:{title, ...}}; judul video asli terverifikasi.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v2/maker/brat",
        "method": "GET",
        "summary": "Gambar stiker gaya Brat dari teks.",
        "params": [
          {
            "name": "text",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Teks untuk stiker Brat"
          }
        ],
        "example": {
          "url": "/api/v1/kyio/api/v2/maker/brat?text=Halo",
          "description": "Buat stiker Brat bertuliskan 'Halo'"
        },
        "responseNote": "Gambar PNG stiker Brat.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v2/islamic/jadwal-sholat",
        "method": "GET",
        "summary": "Jadwal sholat berdasarkan kota.",
        "params": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Nama kota, contoh: Jakarta"
          }
        ],
        "example": {
          "url": "/api/v1/kyio/api/v2/islamic/jadwal-sholat?q=Jakarta",
          "description": "Jadwal sholat Jakarta"
        },
        "responseNote": "JSON {status, result:{lokasi, tanggal, data:{...}}}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v2/ai/edge-tts",
        "method": "GET",
        "summary": "Ubah teks menjadi suara (text-to-speech).",
        "params": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Teks yang dibacakan"
          },
          {
            "name": "voice",
            "in": "query",
            "required": false,
            "type": "string",
            "description": "Nama suara, contoh: id-ID-ArdiNeural"
          }
        ],
        "example": {
          "url": "/api/v1/kyio/api/v2/ai/edge-tts?q=Halo&voice=id-ID-ArdiNeural",
          "description": "Bacakan 'Halo' dengan suara Indonesia"
        },
        "responseNote": "JSON {status, result: URL audio Google TTS}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v2/search/bing",
        "method": "GET",
        "summary": "Pencarian web lewat Bing.",
        "params": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Kata kunci pencarian"
          }
        ],
        "example": {
          "url": "/api/v1/kyio/api/v2/search/bing?q=kucing",
          "description": "Cari 'kucing' di Bing"
        },
        "responseNote": "JSON {status, result:{query, total, result:[]}}; saat uji total 0.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v2/downloader/tiktok-v7",
        "method": "GET",
        "summary": "Unduh video TikTok tanpa watermark.",
        "params": [
          {
            "name": "url",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "URL video TikTok"
          }
        ],
        "example": {
          "url": "/api/v1/kyio/api/v2/downloader/tiktok-v7?url=https%3A%2F%2Fwww.tiktok.com%2F%40tiktok%2Fvideo%2F7250000000000000000",
          "description": "Unduh video TikTok contoh"
        },
        "responseNote": "Tercantum di katalog resmi; saat uji mengembalikan 504 (upstream timeout).",
        "verifiedStatus": 504
      }
    ]
  },
  {
    "id": "ligaindonesia",
    "name": "Liga Indonesia API",
    "category": "Data Indonesia",
    "baseUrl": "https://ligaindonesia-api.vercel.app",
    "docsUrl": "https://ligaindonesia-api.vercel.app/docs",
    "description": "API tidak resmi Liga 1 Indonesia hasil scraping: tim, klasemen, jadwal, dan statistik.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/v1/standings",
        "method": "GET",
        "summary": "Klasemen Liga 1 Indonesia",
        "params": [],
        "example": {
          "description": "Klasemen Liga 1",
          "url": "/api/v1/ligaindonesia/api/v1/standings"
        },
        "responseNote": "Path terdokumentasi di openapi.json, TAPI diuji 2x 5 Des 2026: 500 FUNCTION_INVOCATION_FAILED — backend scraping Vercel sedang gagal.",
        "verifiedStatus": 500
      },
      {
        "path": "/api/v1/matchday",
        "method": "GET",
        "summary": "Jadwal pertandingan per pekan",
        "params": [
          {
            "description": "Nomor pekan pertandingan, contoh 1",
            "in": "query",
            "name": "gameweek",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Jadwal pekan ke-1",
          "url": "/api/v1/ligaindonesia/api/v1/matchday?gameweek=1"
        },
        "responseNote": "Path terdokumentasi di openapi.json, TAPI diuji 5 Des 2026: 500 FUNCTION_INVOCATION_FAILED — backend scraping Vercel sedang gagal.",
        "verifiedStatus": 500
      },
      {
        "path": "/api/v1/teams",
        "method": "GET",
        "summary": "Daftar tim Liga 1 Indonesia",
        "params": [],
        "example": {
          "description": "Daftar tim Liga 1",
          "url": "/api/v1/ligaindonesia/api/v1/teams"
        },
        "responseNote": "Terverifikasi 200, TAPI data kosong: {\"success\":true,\"data\":[]} — kemungkinan scraper sumber juga sedang gagal.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v1/statistics/topscorer",
        "method": "GET",
        "summary": "Daftar pencetak gol terbanyak",
        "params": [],
        "example": {
          "description": "Top skor Liga 1",
          "url": "/api/v1/ligaindonesia/api/v1/statistics/topscorer"
        },
        "responseNote": "Path terdokumentasi di openapi.json, TAPI diuji 5 Des 2026: 500 FUNCTION_INVOCATION_FAILED — backend scraping Vercel sedang gagal.",
        "verifiedStatus": 500
      },
      {
        "path": "/api/v1/nextmatch",
        "method": "GET",
        "summary": "Pertandingan berikutnya",
        "params": [],
        "example": {
          "description": "Laga berikutnya",
          "url": "/api/v1/ligaindonesia/api/v1/nextmatch"
        },
        "responseNote": "Path terdokumentasi di openapi.json, TAPI diuji 5 Des 2026: 500 FUNCTION_INVOCATION_FAILED — backend scraping Vercel sedang gagal.",
        "verifiedStatus": 500
      }
    ]
  },
  {
    "id": "maganghub",
    "name": "Magang Hub API",
    "category": "Data Indonesia",
    "baseUrl": "https://maganghub.ndav.my.id",
    "docsUrl": "https://maganghub.ndav.my.id/docs",
    "description": "API lowongan magang Kemnaker: pencarian magang, perusahaan, provinsi, dan kota.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/scrape/internships",
        "method": "GET",
        "summary": "Cari daftar lowongan magang",
        "params": [
          {
            "description": "Kata kunci lowongan, contoh IT",
            "in": "query",
            "name": "keyword",
            "required": false,
            "type": "string"
          },
          {
            "description": "Filter nama perusahaan",
            "in": "query",
            "name": "company",
            "required": false,
            "type": "string"
          },
          {
            "description": "Jumlah item, contoh 3",
            "in": "query",
            "name": "limit",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Nomor halaman",
            "in": "query",
            "name": "page",
            "required": false,
            "type": "integer"
          }
        ],
        "example": {
          "description": "Lowongan magang bidang IT",
          "url": "/api/v1/maganghub/api/scrape/internships?keyword=IT&limit=3"
        },
        "responseNote": "Terverifikasi 200: {\"sourceUrl\":\"https://api.kemnaker.go.id/maganghub/vacancy/...\",\"total\":3,\"items\":[...]} — data dari API resmi Kemnaker.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/scrape/companies",
        "method": "GET",
        "summary": "Daftar perusahaan penyelenggara magang",
        "params": [
          {
            "description": "Kata kunci nama perusahaan",
            "in": "query",
            "name": "keyword",
            "required": false,
            "type": "string"
          },
          {
            "description": "Arah urutan, asc atau desc",
            "in": "query",
            "name": "order_direction",
            "required": false,
            "type": "string"
          },
          {
            "description": "Nomor halaman",
            "in": "query",
            "name": "page",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Jumlah item, contoh 3",
            "in": "query",
            "name": "limit",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Item per halaman",
            "in": "query",
            "name": "per_page",
            "required": false,
            "type": "integer"
          }
        ],
        "example": {
          "description": "3 perusahaan magang",
          "url": "/api/v1/maganghub/api/scrape/companies?limit=3"
        },
        "responseNote": "Terverifikasi 200: {\"total\":3,\"companies\":[{\"id_perusahaan\":\"...\",...}]}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/scrape/provinces",
        "method": "GET",
        "summary": "Daftar provinsi dari data Kemnaker",
        "params": [
          {
            "description": "Kata kunci nama provinsi",
            "in": "query",
            "name": "keyword",
            "required": false,
            "type": "string"
          },
          {
            "description": "Kolom pengurutan",
            "in": "query",
            "name": "order_by",
            "required": false,
            "type": "string"
          },
          {
            "description": "Arah urutan, asc atau desc",
            "in": "query",
            "name": "order_direction",
            "required": false,
            "type": "string"
          },
          {
            "description": "Nomor halaman",
            "in": "query",
            "name": "page",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Jumlah item, contoh 3",
            "in": "query",
            "name": "limit",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Item per halaman",
            "in": "query",
            "name": "per_page",
            "required": false,
            "type": "integer"
          }
        ],
        "example": {
          "description": "3 provinsi pertama",
          "url": "/api/v1/maganghub/api/scrape/provinces?limit=3"
        },
        "responseNote": "Terverifikasi 200: {\"total\":3,\"items\":[{\"id_propinsi\":\"...\",...}]}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/scrape/cities",
        "method": "GET",
        "summary": "Daftar kota/kabupaten dari data Kemnaker",
        "params": [
          {
            "description": "Kata kunci nama kota",
            "in": "query",
            "name": "keyword",
            "required": false,
            "type": "string"
          },
          {
            "description": "Kolom pengurutan",
            "in": "query",
            "name": "order_by",
            "required": false,
            "type": "string"
          },
          {
            "description": "Arah urutan, asc atau desc",
            "in": "query",
            "name": "order_direction",
            "required": false,
            "type": "string"
          },
          {
            "description": "Nomor halaman",
            "in": "query",
            "name": "page",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Jumlah item, contoh 3",
            "in": "query",
            "name": "limit",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Item per halaman",
            "in": "query",
            "name": "per_page",
            "required": false,
            "type": "integer"
          }
        ],
        "example": {
          "description": "3 kota pertama",
          "url": "/api/v1/maganghub/api/scrape/cities?limit=3"
        },
        "responseNote": "Terverifikasi 200: {\"total\":3,\"items\":[{\"id_kabupaten\":\"...\",...}]}.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "medanpedia",
    "name": "MedanPedia",
    "category": "Data Indonesia",
    "baseUrl": "https://medanpedia.co.id/",
    "docsUrl": "https://medanpedia.co.id/",
    "description": "Panel SMM Indonesia untuk layanan sosial media.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "unmapped",
    "unmappedReason": "Situs SMM panel; tidak ada tautan atau dokumentasi API di homepage, dan /api serta /api/v2 (GET maupun POST) balas 404.",
    "endpoints": []
  },
  {
    "id": "nbc",
    "name": "NBC Kode Pos Indonesia",
    "category": "Data Indonesia",
    "baseUrl": "https://nbc.vanmason.web.id",
    "docsUrl": "https://nbc.vanmason.web.id/",
    "description": "API kode pos Indonesia.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 3600,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "unmapped",
    "unmappedReason": "Root hanya mengembalikan {\"APP\":\"API Kodepos Indonesia\",\"VERSION\":\"1.0.0\"}; /docs, /openapi.json, dan /api semuanya 404; curl mendapat halaman tantangan Cloudflare sehingga tidak ada endpoint yang bisa diverifikasi.",
    "endpoints": []
  },
  {
    "id": "nexadev",
    "name": "Nexa API",
    "category": "Lainnya",
    "baseUrl": "https://api.nexadev.my.id",
    "docsUrl": "https://api.nexadev.my.id/",
    "description": "Platform REST API gratis berbahasa Indonesia untuk AI, downloader, converter, dan canvas.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/doa",
        "method": "GET",
        "summary": "Kumpulan doa harian Islam lengkap dengan Arab, latin, dan terjemahan.",
        "params": [],
        "example": {
          "url": "/api/v1/nexadev/api/doa",
          "description": "Ambil semua doa harian"
        },
        "responseNote": "JSON {status, total: 50, meta, ...} berisi 50 doa.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/canvas/brat",
        "method": "GET",
        "summary": "Gambar stiker gaya Brat dari teks.",
        "params": [
          {
            "name": "text",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Teks untuk stiker Brat"
          }
        ],
        "example": {
          "url": "/api/v1/nexadev/api/canvas/brat?text=halo%20nexa",
          "description": "Buat stiker Brat 'halo nexa'"
        },
        "responseNote": "Gambar PNG stiker Brat.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/canvas/bratvid",
        "method": "GET",
        "summary": "Video animasi gaya Brat dari teks.",
        "params": [
          {
            "name": "text",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Teks untuk video Brat"
          }
        ],
        "example": {
          "url": "/api/v1/nexadev/api/canvas/bratvid?text=halo",
          "description": "Buat video Brat 'halo'"
        },
        "responseNote": "Video MP4 animasi Brat.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/random/anime",
        "method": "GET",
        "summary": "Gambar anime acak.",
        "params": [],
        "example": {
          "url": "/api/v1/nexadev/api/random/anime",
          "description": "Ambil gambar anime acak"
        },
        "responseNote": "Gambar JPEG acak.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/aio",
        "method": "GET",
        "summary": "Downloader all-in-one untuk berbagai platform (TikTok, dll).",
        "params": [
          {
            "name": "url",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "URL media yang diunduh"
          }
        ],
        "example": {
          "url": "/api/v1/nexadev/api/aio?url=https%3A%2F%2Fvt.tiktok.com%2FZS2x9a9d",
          "description": "Unduh media dari URL contoh"
        },
        "responseNote": "Route ada; saat uji 404 'Media tidak ditemukan' karena URL contoh sudah mati.",
        "verifiedStatus": 404
      },
      {
        "path": "/api/cuaca",
        "method": "GET",
        "summary": "Info cuaca berdasarkan kota.",
        "params": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Nama kota, contoh: bandung"
          },
          {
            "name": "index",
            "in": "query",
            "required": false,
            "type": "string",
            "description": "Indeks hari (0 = hari ini)"
          }
        ],
        "example": {
          "url": "/api/v1/nexadev/api/cuaca?q=bandung",
          "description": "Cuaca Bandung"
        },
        "responseNote": "Tercantum di docs; saat uji mengembalikan 500 (kesalahan server).",
        "verifiedStatus": 500
      },
      {
        "path": "/api/canvas/iqc",
        "method": "GET",
        "summary": "Gambar kartu kutipan iPhone (IQC) dari teks.",
        "params": [
          {
            "name": "text",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Teks kutipan"
          }
        ],
        "example": {
          "url": "/api/v1/nexadev/api/canvas/iqc?text=hasbunallah%20wa%20nikmal%20wakil",
          "description": "Buat kartu IQC"
        },
        "responseNote": "Gambar PNG; tercantum di docs, belum diuji live.",
        "verifiedStatus": null
      }
    ]
  },
  {
    "id": "nikka",
    "name": "Nikka API",
    "category": "AI",
    "baseUrl": "https://nikka-api.vercel.app",
    "docsUrl": "https://nikka-api.vercel.app/",
    "description": "API multi-fitur (AI chat, downloader, pencarian, stalker, tools) dengan key publik; saat diuji 5 Des 2026 sebagian endpoint mengembalikan error upstream dan key publik ditolak endpoint yang memvalidasi key.",
    "keyRequired": true,
    "keyEnv": "NIKKA_API_KEY",
    "keyAttach": {
      "type": "query",
      "name": "apiKey"
    },
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/ai/llama",
        "method": "GET",
        "summary": "Chat dengan Llama AI.",
        "params": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Pertanyaan atau pesan untuk AI."
          }
        ],
        "example": {
          "url": "/api/v1/nikka/ai/llama?q=Halo",
          "description": "Tanya Llama AI."
        },
        "responseNote": "Terverifikasi 200, tetapi body selalu {\"error\":\"an error occured\"} saat diuji (upstream AI gagal), baik tanpa key maupun dengan apiKey=nikka.",
        "verifiedStatus": 200
      },
      {
        "path": "/ai/gpt",
        "method": "GET",
        "summary": "Chat dengan GPT.",
        "params": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Pertanyaan atau pesan untuk AI."
          }
        ],
        "example": {
          "url": "/api/v1/nikka/ai/gpt?q=Halo",
          "description": "Tanya GPT."
        },
        "responseNote": "Terverifikasi 200, tetapi body selalu {\"error\":\"an error occured\"} saat diuji (upstream AI gagal), baik dengan apiKey=nikka maupun placeholder docs.",
        "verifiedStatus": 200
      },
      {
        "path": "/ai/gemini",
        "method": "GET",
        "summary": "Chat dengan Google Gemini.",
        "params": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Pertanyaan atau pesan untuk AI."
          }
        ],
        "example": {
          "url": "/api/v1/nikka/ai/gemini?q=Halo",
          "description": "Tanya Gemini."
        },
        "responseNote": "Terverifikasi 200 dengan body 'api key not found or doesnt exist' saat memakai apiKey=nikka pada 2026-12-05 — key publik 'nikka' tampaknya sudah dicabut/diubah pemilik. Perlu key baru dari pemilik bila ingin dipakai.",
        "verifiedStatus": 200
      },
      {
        "path": "/tools/textpro",
        "method": "GET",
        "summary": "Membuat gambar teks bergaya fancy (textpro).",
        "params": [
          {
            "name": "text",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Teks yang akan dibuat gambarnya."
          }
        ],
        "example": {
          "url": "/api/v1/nikka/tools/textpro?text=haki",
          "description": "Buat gambar teks 'haki'."
        },
        "responseNote": "Terverifikasi 200 dengan body {\"error\":\"API key is incorrect or does not exist.\"} saat memakai apiKey=nikka. Param lowercase 'apikey' tidak dikenali: {\"error\":\"API key is required.\"}. Jadi nama param yang benar adalah camelCase 'apiKey'.",
        "verifiedStatus": 200
      },
      {
        "path": "/dl/fb",
        "method": "GET",
        "summary": "Mengunduh video Facebook dari URL.",
        "params": [
          {
            "name": "url",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "URL video Facebook."
          }
        ],
        "example": {
          "url": "/api/v1/nikka/dl/fb?url=https://www.facebook.com/watch/?v=322884916560598",
          "description": "Unduh video Facebook contoh dari docs."
        },
        "responseNote": "Terverifikasi 403 tanpa key: {\"error\":\"API Key is required.\"} — endpoint ini butuh key meski tautan TEST di docs tidak menyertakannya.",
        "verifiedStatus": 403
      },
      {
        "path": "/stalker/gitstalk",
        "method": "GET",
        "summary": "Melihat profil publik GitHub berdasarkan username.",
        "params": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Username GitHub."
          }
        ],
        "example": {
          "url": "/api/v1/nikka/stalker/gitstalk?q=hakisolos",
          "description": "Intip profil GitHub 'hakisolos'."
        },
        "responseNote": "Terverifikasi 403 saat diuji dengan apiKey=nikka pada 2026-12-05 (akses ditolak; konsisten dengan key publik yang ditolak endpoint lain).",
        "verifiedStatus": 403
      },
      {
        "path": "/dl/ytdl",
        "method": "GET",
        "summary": "Mengunduh audio/video YouTube (format mp3/mp4).",
        "params": [
          {
            "name": "url",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "URL video YouTube."
          },
          {
            "name": "format",
            "in": "query",
            "required": false,
            "type": "string",
            "description": "Format unduhan, contoh: mp3."
          }
        ],
        "example": {
          "url": "/api/v1/nikka/dl/ytdl?url=https://www.youtube.com/watch?v=1f5Rx2VR9lM&format=mp3",
          "description": "Unduh MP3 dari video YouTube contoh."
        },
        "responseNote": "Terverifikasi 400 saat diuji dengan apiKey=nikka pada 2026-12-05 (request ditolak; konsisten dengan key publik yang ditolak endpoint lain).",
        "verifiedStatus": 400
      }
    ]
  },
  {
    "id": "nomo",
    "name": "NOMO API",
    "category": "Downloader",
    "baseUrl": "https://api-nomo.zone.id",
    "docsUrl": "https://api-nomo.zone.id/docs",
    "description": "API untuk downloader YouTube, Spotify, dan TikTok plus AI dan tools.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/qr",
        "method": "GET",
        "summary": "Buat kode QR dari teks.",
        "params": [
          {
            "name": "text",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Teks untuk kode QR"
          }
        ],
        "example": {
          "url": "/api/v1/nomo/api/qr?text=Hello",
          "description": "Buat QR dari 'Hello'"
        },
        "responseNote": "Gambar PNG kode QR.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/tts",
        "method": "GET",
        "summary": "Ubah teks menjadi suara (text-to-speech).",
        "params": [
          {
            "name": "text",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Teks yang dibacakan"
          },
          {
            "name": "lang",
            "in": "query",
            "required": false,
            "type": "string",
            "description": "Kode bahasa, contoh: id, en, si, ta"
          }
        ],
        "example": {
          "url": "/api/v1/nomo/api/tts?text=Halo&lang=id",
          "description": "Bacakan 'Halo' bahasa Indonesia"
        },
        "responseNote": "Audio hasil TTS.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/translate",
        "method": "GET",
        "summary": "Terjemahkan teks ke bahasa lain.",
        "params": [
          {
            "name": "text",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Teks yang diterjemahkan"
          },
          {
            "name": "to",
            "in": "query",
            "required": false,
            "type": "string",
            "description": "Kode bahasa tujuan"
          }
        ],
        "example": {
          "url": "/api/v1/nomo/api/translate?text=Halo&to=en",
          "description": "Terjemahkan 'Halo' ke Inggris"
        },
        "responseNote": "JSON {success, result}; tanpa bahasa tujuan yang berbeda mengembalikan pesan 'PLEASE SELECT TWO DISTINCT LANGUAGES'.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/gemini",
        "method": "GET",
        "summary": "Chat AI Gemini.",
        "params": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Pertanyaan untuk AI"
          }
        ],
        "example": {
          "url": "/api/v1/nomo/api/gemini?q=Halo",
          "description": "Tanya 'Halo' ke Gemini"
        },
        "responseNote": "Tercantum di OpenAPI; saat uji 500 'Expecting value: line 1 column 1' (upstream gagal).",
        "verifiedStatus": 500
      },
      {
        "path": "/api/ytdl",
        "method": "GET",
        "summary": "Unduh video/audio YouTube.",
        "params": [
          {
            "name": "url",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "URL video YouTube"
          }
        ],
        "example": {
          "url": "/api/v1/nomo/api/ytdl?url=https%3A%2F%2Fyoutu.be%2F3ca64kJjhEU",
          "description": "Unduh video YouTube contoh"
        },
        "responseNote": "Tercantum di OpenAPI dan contoh resmi di docs; belum diuji live.",
        "verifiedStatus": null
      },
      {
        "path": "/api/spotifydl",
        "method": "GET",
        "summary": "Unduh lagu Spotify.",
        "params": [
          {
            "name": "url",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "URL lagu Spotify"
          }
        ],
        "example": {
          "url": "/api/v1/nomo/api/spotifydl?url=https%3A%2F%2Fopen.spotify.com%2Ftrack%2F4uLU6hMCjMI75M1A2tKUQC",
          "description": "Unduh lagu Spotify contoh"
        },
        "responseNote": "Tercantum di OpenAPI resmi; belum diuji live.",
        "verifiedStatus": null
      },
      {
        "path": "/api/ttdl",
        "method": "GET",
        "summary": "Unduh video TikTok.",
        "params": [
          {
            "name": "url",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "URL video TikTok"
          }
        ],
        "example": {
          "url": "/api/v1/nomo/api/ttdl?url=https%3A%2F%2Fwww.tiktok.com%2F%40tiktok%2Fvideo%2F7250000000000000000",
          "description": "Unduh video TikTok contoh"
        },
        "responseNote": "Tercantum di OpenAPI resmi; belum diuji live.",
        "verifiedStatus": null
      }
    ]
  },
  {
    "id": "nusantara",
    "name": "Nusantara API",
    "category": "Data Indonesia",
    "baseUrl": "https://nusantara.clowdlab.com",
    "docsUrl": "https://nusantara.clowdlab.com/docs",
    "description": "API wilayah administratif Indonesia lengkap hingga desa plus parsing NIK dan kode pos.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 1000,
    "cacheTtlSec": 3600,
    "dailyBudget": null,
    "tosStatus": "checked-ok",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/v1/regions/provinces",
        "method": "GET",
        "summary": "Daftar seluruh provinsi Indonesia",
        "params": [],
        "example": {
          "description": "Daftar 38 provinsi",
          "url": "/api/v1/nusantara/api/v1/regions/provinces"
        },
        "responseNote": "Terverifikasi 200: array provinsi dengan id, nama, ibu kota, koordinat, zona waktu. Rate limit wilayah 1.000/menit/IP per docs; lisensi MIT.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v1/regions/provinces/:province_id",
        "method": "GET",
        "summary": "Detail satu provinsi berdasarkan ID",
        "params": [
          {
            "description": "ID provinsi, contoh 32 (Jawa Barat)",
            "in": "path",
            "name": "province_id",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Detail Jawa Barat",
          "url": "/api/v1/nusantara/api/v1/regions/provinces/32"
        },
        "responseNote": "Terverifikasi 200: {\"id\":\"32\",\"name\":\"Jawa Barat\",\"capital\":\"Bandung\",...}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v1/regions/provinces/:province_id/regencies",
        "method": "GET",
        "summary": "Daftar kabupaten/kota dalam satu provinsi",
        "params": [
          {
            "description": "ID provinsi, contoh 32",
            "in": "path",
            "name": "province_id",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Kabupaten/kota Jawa Barat",
          "url": "/api/v1/nusantara/api/v1/regions/provinces/32/regencies"
        },
        "responseNote": "Terverifikasi 200: array kabupaten/kota, contoh Kabupaten Bandung (id 3204).",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v1/regions/search",
        "method": "GET",
        "summary": "Cari wilayah administratif berdasarkan nama",
        "params": [
          {
            "description": "Kata kunci nama wilayah, contoh Bandung",
            "in": "query",
            "name": "q",
            "required": true,
            "type": "string"
          },
          {
            "description": "Jumlah hasil",
            "in": "query",
            "name": "limit",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Aktifkan pencarian fuzzy",
            "in": "query",
            "name": "fuzzy",
            "required": false,
            "type": "boolean"
          }
        ],
        "example": {
          "description": "Cari wilayah bernama Bandung",
          "url": "/api/v1/nusantara/api/v1/regions/search?q=Bandung"
        },
        "responseNote": "Terverifikasi 200: hasil terkelompok provinces/regencies/districts/villages.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v1/postal-codes/:postal_code",
        "method": "GET",
        "summary": "Uraikan hierarki wilayah dari satu kode pos",
        "params": [
          {
            "description": "Kode pos 5 digit, contoh 40115",
            "in": "path",
            "name": "postal_code",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Wilayah kode pos 40115",
          "url": "/api/v1/nusantara/api/v1/postal-codes/40115"
        },
        "responseNote": "Terverifikasi 200: {\"postal_code\":\"40115\",\"is_valid\":true,\"province_id\":\"32\",\"regency_id\":\"3273\",\"villages\":[{\"name\":\"Citarum\"}]}. Rate limit kode pos 300/menit/IP.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v1/nik/parse",
        "method": "POST",
        "summary": "Uraikan info demografis dari NIK (via body, bukan URL)",
        "params": [
          {
            "description": "NIK 16 digit, dikirim dalam JSON body {\"nik\": \"...\"}",
            "in": "body",
            "name": "nik",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Parsing NIK via POST body {\"nik\": \"3273010101900001\"}",
          "url": "/api/v1/nusantara/api/v1/nik/parse"
        },
        "responseNote": "Terverifikasi 400 dengan NIK dummy 0000000000000000: {\"error\":{\"code\":\"INVALID_INPUT\",\"message\":\"Invalid NIK: Province code cannot be '00'.\"}} — endpoint hidup dan validasi berjalan. Rate limit NIK 20/menit/IP. JANGAN log NIK asli pengguna.",
        "verifiedStatus": 400
      },
      {
        "path": "/health",
        "method": "GET",
        "summary": "Status kesehatan layanan",
        "params": [],
        "example": {
          "description": "Cek kesehatan Nusantara API",
          "url": "/api/v1/nusantara/health"
        },
        "responseNote": "Terverifikasi 200: {\"status\":\"healthy\",\"database\":\"connected\",\"cache\":\"connected\"}.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "ochinpo",
    "name": "Ochinpo Helper",
    "category": "Tools",
    "baseUrl": "https://ochinpo-helper.hf.space",
    "docsUrl": "https://huggingface.co/spaces/ochinpo/helper",
    "description": "Helper API: stiker BRAT, gambar kode Carbon, download MediaFire dan YouTube, serta konversi file.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/",
        "method": "GET",
        "summary": "Status server, uptime, dan penggunaan memori/disk",
        "params": [],
        "example": {
          "description": "Cek status server helper",
          "url": "/api/v1/ochinpo/"
        },
        "responseNote": "JSON berisi message, uptime, dan status resource (teruji 200).",
        "verifiedStatus": 200
      },
      {
        "path": "/brat",
        "method": "GET",
        "summary": "Buat gambar stiker teks BRAT",
        "params": [
          {
            "description": "Teks stiker BRAT",
            "in": "query",
            "name": "text",
            "required": true,
            "type": "string"
          },
          {
            "description": "Bila true, balas JSON berisi URL file hasil",
            "in": "query",
            "name": "json",
            "required": false,
            "type": "boolean"
          }
        ],
        "example": {
          "description": "Buat stiker BRAT dengan teks halo",
          "url": "/api/v1/ochinpo/brat?text=halo&json=true"
        },
        "responseNote": "Teruji 200: balas {success:true, result:'https://ochinpo-helper.hf.space/file/....jpg'}. Tanpa text balas 400.",
        "verifiedStatus": 200
      },
      {
        "path": "/carbon",
        "method": "GET",
        "summary": "Buat gambar code snippet ala Carbon",
        "params": [
          {
            "description": "Kode sumber yang dijadikan gambar",
            "in": "query",
            "name": "code",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Buat gambar Carbon dari kode JavaScript",
          "url": "/api/v1/ochinpo/carbon?code=console.log(1)"
        },
        "responseNote": "Rute terverifikasi ada (source index.js); uji live balas 500 karena upstream Carbonara error.",
        "verifiedStatus": 500
      },
      {
        "path": "/mediafire",
        "method": "GET",
        "summary": "Info dan link download file MediaFire",
        "params": [
          {
            "description": "URL file MediaFire",
            "in": "query",
            "name": "url",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Ambil info dan link download file MediaFire",
          "url": "/api/v1/ochinpo/mediafire?url=https://www.mediafire.com/file/abc123/contoh.zip/file"
        },
        "responseNote": "Rute terverifikasi ada; uji dengan URL non-MediaFire balas 400 'Invalid url'.",
        "verifiedStatus": 400
      },
      {
        "path": "/yt/search",
        "method": "GET",
        "summary": "Cari video YouTube",
        "params": [
          {
            "description": "Kata kunci pencarian video",
            "in": "query",
            "name": "query",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Cari video YouTube coldplay",
          "url": "/api/v1/ochinpo/yt/search?query=coldplay"
        },
        "responseNote": "Rute terverifikasi ada; uji live balas 500 karena upstream YouTube 403.",
        "verifiedStatus": 500
      },
      {
        "path": "/yt/dl",
        "method": "GET",
        "summary": "Download audio atau video YouTube",
        "params": [
          {
            "description": "URL video YouTube",
            "in": "query",
            "name": "url",
            "required": true,
            "type": "string"
          },
          {
            "description": "audio atau video (default audio)",
            "in": "query",
            "name": "type",
            "required": false,
            "type": "string"
          },
          {
            "description": "Kualitas: 128 untuk audio, 720 untuk video",
            "in": "query",
            "name": "quality",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Download audio video YouTube",
          "url": "/api/v1/ochinpo/yt/dl?url=https://www.youtube.com/watch?v=dQw4w9WgXcQ&type=audio"
        },
        "responseNote": "Rute terverifikasi ada; uji tanpa url balas 400 'Required parameter url'.",
        "verifiedStatus": 400
      }
    ]
  },
  {
    "id": "open-meteo",
    "name": "Open-Meteo",
    "category": "Cuaca & Gempa",
    "baseUrl": "https://api.open-meteo.com",
    "docsUrl": "https://open-meteo.com/en/docs",
    "description": "API prakiraan cuaca global gratis tanpa kunci, hingga 16 hari ke depan.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 600,
    "cacheTtlSec": 60,
    "dailyBudget": 10000,
    "tosStatus": "checked-ok",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/v1/forecast",
        "method": "GET",
        "summary": "Cuaca saat ini berdasarkan koordinat",
        "params": [
          {
            "description": "Lintang WGS84, contoh -6.2 untuk Jakarta",
            "in": "query",
            "name": "latitude",
            "required": true,
            "type": "number"
          },
          {
            "description": "Bujur WGS84, contoh 106.8 untuk Jakarta",
            "in": "query",
            "name": "longitude",
            "required": true,
            "type": "number"
          },
          {
            "description": "Variabel kondisi saat ini, contoh temperature_2m,weather_code",
            "in": "query",
            "name": "current",
            "required": false,
            "type": "string"
          },
          {
            "description": "Zona waktu, contoh Asia/Jakarta atau auto",
            "in": "query",
            "name": "timezone",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Cuaca saat ini di Jakarta",
          "url": "/api/v1/open-meteo/v1/forecast?latitude=-6.2&longitude=106.8&current=temperature_2m,weather_code"
        },
        "responseNote": "Diuji 5 Des 2026: 429 Daily API request limit exceeded (limit harian IP bersama habis); endpoint dan parameter sesuai docs resmi. Gratis hanya untuk non-komersial, wajib atribusi CC BY 4.0.",
        "verifiedStatus": 429
      },
      {
        "path": "/v1/forecast",
        "method": "GET",
        "summary": "Prakiraan cuaca per jam hingga 16 hari",
        "params": [
          {
            "description": "Lintang WGS84",
            "in": "query",
            "name": "latitude",
            "required": true,
            "type": "number"
          },
          {
            "description": "Bujur WGS84",
            "in": "query",
            "name": "longitude",
            "required": true,
            "type": "number"
          },
          {
            "description": "Variabel per jam, contoh temperature_2m,precipitation",
            "in": "query",
            "name": "hourly",
            "required": false,
            "type": "string"
          },
          {
            "description": "Jumlah hari prakiraan, 1-16, default 7",
            "in": "query",
            "name": "forecast_days",
            "required": false,
            "type": "integer"
          }
        ],
        "example": {
          "description": "Prakiraan per jam Jakarta 7 hari",
          "url": "/api/v1/open-meteo/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m,precipitation&forecast_days=7"
        },
        "responseNote": "Path sama dengan endpoint current (hanya parameter berbeda); saat diuji 5 Des 2026 mengembalikan 429 karena limit harian IP bersama habis.",
        "verifiedStatus": 429
      },
      {
        "path": "/v1/forecast",
        "method": "GET",
        "summary": "Prakiraan cuaca harian (agregat per hari)",
        "params": [
          {
            "description": "Lintang WGS84",
            "in": "query",
            "name": "latitude",
            "required": true,
            "type": "number"
          },
          {
            "description": "Bujur WGS84",
            "in": "query",
            "name": "longitude",
            "required": true,
            "type": "number"
          },
          {
            "description": "Variabel harian, contoh temperature_2m_max,temperature_2m_min",
            "in": "query",
            "name": "daily",
            "required": false,
            "type": "string"
          },
          {
            "description": "Wajib bila memakai daily, contoh Asia/Jakarta",
            "in": "query",
            "name": "timezone",
            "required": false,
            "type": "string"
          },
          {
            "description": "Jumlah hari prakiraan, 1-16",
            "in": "query",
            "name": "forecast_days",
            "required": false,
            "type": "integer"
          }
        ],
        "example": {
          "description": "Suhu maks/min harian Jakarta 7 hari",
          "url": "/api/v1/open-meteo/v1/forecast?latitude=-6.2&longitude=106.8&daily=temperature_2m_max,temperature_2m_min&timezone=Asia/Jakarta&forecast_days=7"
        },
        "responseNote": "Path sama dengan endpoint current (hanya parameter berbeda); saat diuji 5 Des 2026 mengembalikan 429 karena limit harian IP bersama habis.",
        "verifiedStatus": 429
      }
    ]
  },
  {
    "id": "open-meteo-geocoding",
    "name": "Open-Meteo Geocoding",
    "category": "Cuaca & Gempa",
    "baseUrl": "https://geocoding-api.open-meteo.com",
    "docsUrl": "https://open-meteo.com/en/docs/geocoding-api",
    "description": "Pencarian kota/lokasi untuk mendapatkan koordinat (geocoding) Open-Meteo.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 600,
    "cacheTtlSec": 60,
    "dailyBudget": 10000,
    "tosStatus": "checked-ok",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/v1/search",
        "method": "GET",
        "summary": "Cari kota/lokasi untuk mendapatkan koordinat (geocoding)",
        "params": [
          {
            "description": "Nama lokasi, contoh Jakarta",
            "in": "query",
            "name": "name",
            "required": true,
            "type": "string"
          },
          {
            "description": "Jumlah hasil, contoh 1",
            "in": "query",
            "name": "count",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Bahasa hasil, contoh id",
            "in": "query",
            "name": "language",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Cari koordinat kota Jakarta",
          "url": "/api/v1/open-meteo-geocoding/v1/search?name=Jakarta&count=1"
        },
        "responseNote": "HOST BERBEDA: geocoding-api.open-meteo.com (bukan api.open-meteo.com), perlu baseUrl terpisah saat implementasi. Terverifikasi 200: Jakarta lat -6.21462 lon 106.84513.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "puasa",
    "name": "Puasa Sunnah API",
    "category": "Islami",
    "baseUrl": "https://api.puasa-sunnah.granitebps.com",
    "docsUrl": "https://api.puasa-sunnah.granitebps.com/swagger/index.html",
    "description": "Jadwal puasa sunnah (Senin Kamis, Ayyamul Bidh, dan lainnya) berdasarkan kalender Hijriah Kemenag.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 3600,
    "dailyBudget": null,
    "tosStatus": "checked-ok",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/v1/fastings",
        "method": "GET",
        "summary": "Daftar jadwal puasa sunnah (filter hari/bulan/tahun/tipe)",
        "params": [
          {
            "description": "ID tipe puasa, contoh 1 (Senin Kamis)",
            "in": "query",
            "name": "type_id",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Tanggal, contoh 3",
            "in": "query",
            "name": "day",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Bulan, contoh 12",
            "in": "query",
            "name": "month",
            "required": false,
            "type": "integer"
          },
          {
            "description": "Tahun (huruf Y kapital sesuai spesifikasi), contoh 2026",
            "in": "query",
            "name": "Year",
            "required": false,
            "type": "integer"
          }
        ],
        "example": {
          "description": "Jadwal puasa sunnah Desember 2026",
          "url": "/api/v1/puasa/api/v1/fastings?month=12&Year=2026"
        },
        "responseNote": "Terverifikasi 200: array jadwal {\"id\":778,\"date\":\"2026-12-03\",\"human_date\":\"Thursday, 03 December 2026\",\"type\":{\"name\":\"Puasa Senin Kamis\"}}. Spesifikasi di /swagger/doc.json, lisensi MIT. Endpoint admin (POST/PUT/DELETE) sengaja tidak dipetakan.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v1/categories",
        "method": "GET",
        "summary": "Daftar kategori puasa",
        "params": [],
        "example": {
          "description": "Kategori puasa",
          "url": "/api/v1/puasa/api/v1/categories"
        },
        "responseNote": "Terverifikasi 200: {\"data\":[{\"id\":1,\"name\":\"Puasa Sunnah\"}]}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v1/types",
        "method": "GET",
        "summary": "Daftar tipe puasa sunnah",
        "params": [],
        "example": {
          "description": "Tipe puasa sunnah",
          "url": "/api/v1/puasa/api/v1/types"
        },
        "responseNote": "Terverifikasi 200: {\"data\":[{\"id\":1,\"name\":\"Puasa Senin Kamis\"},{\"id\":2,\"name\":\"Puasa Ayyamul Bidh\"},...]}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v1/sources",
        "method": "GET",
        "summary": "Daftar sumber referensi jadwal",
        "params": [],
        "example": {
          "description": "Sumber jadwal puasa",
          "url": "/api/v1/puasa/api/v1/sources"
        },
        "responseNote": "Terverifikasi 200: array sumber berupa URL artikel (detik, kumparan, dan lainnya).",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "ryzendesu",
    "name": "Ryzendesu API",
    "category": "Downloader",
    "baseUrl": "https://api.ryzendesu.vip",
    "docsUrl": "https://api.ryzendesu.vip/",
    "description": "API multi-fitur untuk downloader dan tools.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "unmapped",
    "unmappedReason": "Root membalas 401 lalu redirect ke tantangan bot Jokeri (JS challenge); tidak ada dokumentasi yang bisa dibaca dan tidak ada endpoint yang terverifikasi.",
    "endpoints": []
  },
  {
    "id": "ryzumi",
    "name": "Ryzumi API",
    "category": "Lainnya",
    "baseUrl": "https://api.ryzumi.net",
    "docsUrl": "https://api.ryzumi.net/docs",
    "description": "REST API gratis untuk AI, downloader, dan tools.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "unmapped",
    "unmappedReason": "Docs OpenAPI resmi tersedia (/api/misc/api-route-list, 114 path) tetapi semua endpoint yang diuji mengembalikan 403 'Unauthorized IP Address - whitelist IP di akun dulu'; tidak bisa dipakai tanpa akun + whitelist IP.",
    "endpoints": []
  },
  {
    "id": "scnario",
    "name": "Scnario Gemini & Spotify",
    "category": "AI",
    "baseUrl": "https://scnario-gemini.hf.space",
    "docsUrl": "https://huggingface.co/spaces/scnario/gemini",
    "description": "Chat AI multi-model (Gemini, DeepSeek, Qwen, Mistral) berbasis sesi plus pencarian dan pemutaran lagu Spotify.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/",
        "method": "GET",
        "summary": "Daftar model AI yang tersedia dan uptime server",
        "params": [],
        "example": {
          "description": "Lihat daftar model AI dan status server",
          "url": "/api/v1/scnario/"
        },
        "responseNote": "Space berstatus PAUSED saat pengecekan (5 Des 2026); semua path balas halaman Hugging Face (206). Rute diverifikasi dari source code publik server.js.",
        "verifiedStatus": 206
      },
      {
        "path": "/google/gemini-1.5-pro",
        "method": "GET",
        "summary": "Chat dengan Gemini 1.5 Pro (riwayat per sessionId)",
        "params": [
          {
            "description": "Pertanyaan untuk Gemini",
            "in": "query",
            "name": "question",
            "required": true,
            "type": "string"
          },
          {
            "description": "ID sesi untuk menyimpan riwayat chat",
            "in": "query",
            "name": "sessionId",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Tanya halo ke Gemini 1.5 Pro",
          "url": "/api/v1/scnario/google/gemini-1.5-pro?question=halo&sessionId=test123"
        },
        "responseNote": "Space PAUSED (206, halaman HF); rute diverifikasi dari source code publik server.js. Catatan: path /gemini yang tercantum di tugas tidak ada di source — path benarnya /google/gemini-1.5-pro.",
        "verifiedStatus": 206
      },
      {
        "path": "/google/gemma-7b-it",
        "method": "GET",
        "summary": "Chat dengan Gemma 7B Instruct (riwayat per sessionId)",
        "params": [
          {
            "description": "Pertanyaan untuk Gemma",
            "in": "query",
            "name": "question",
            "required": true,
            "type": "string"
          },
          {
            "description": "ID sesi untuk menyimpan riwayat chat",
            "in": "query",
            "name": "sessionId",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Tanya halo ke Gemma 7B",
          "url": "/api/v1/scnario/google/gemma-7b-it?question=halo&sessionId=test123"
        },
        "responseNote": "Space PAUSED (206, halaman HF); rute diverifikasi dari source code publik server.js.",
        "verifiedStatus": 206
      },
      {
        "path": "/deepseek-ai/deepseek-r1-distill-qwen-32b",
        "method": "GET",
        "summary": "Chat dengan DeepSeek R1 Distill Qwen 32B (termasuk reasoning)",
        "params": [
          {
            "description": "Pertanyaan untuk DeepSeek",
            "in": "query",
            "name": "question",
            "required": true,
            "type": "string"
          },
          {
            "description": "ID sesi untuk menyimpan riwayat chat",
            "in": "query",
            "name": "sessionId",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Tanya halo ke DeepSeek R1",
          "url": "/api/v1/scnario/deepseek-ai/deepseek-r1-distill-qwen-32b?question=halo&sessionId=test123"
        },
        "responseNote": "Space PAUSED (206, halaman HF); rute diverifikasi dari source code publik server.js.",
        "verifiedStatus": 206
      },
      {
        "path": "/qwen/qwen1.5-7b-chat-awq",
        "method": "GET",
        "summary": "Chat dengan Qwen 1.5 7B Chat (riwayat per sessionId)",
        "params": [
          {
            "description": "Pertanyaan untuk Qwen",
            "in": "query",
            "name": "question",
            "required": true,
            "type": "string"
          },
          {
            "description": "ID sesi untuk menyimpan riwayat chat",
            "in": "query",
            "name": "sessionId",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Tanya halo ke Qwen 7B",
          "url": "/api/v1/scnario/qwen/qwen1.5-7b-chat-awq?question=halo&sessionId=test123"
        },
        "responseNote": "Space PAUSED (206, halaman HF); rute diverifikasi dari source code publik server.js.",
        "verifiedStatus": 206
      },
      {
        "path": "/mistral/mistral-7b-instruct-v0.2",
        "method": "GET",
        "summary": "Chat dengan Mistral 7B Instruct v0.2 (riwayat per sessionId)",
        "params": [
          {
            "description": "Pertanyaan untuk Mistral",
            "in": "query",
            "name": "question",
            "required": true,
            "type": "string"
          },
          {
            "description": "ID sesi untuk menyimpan riwayat chat",
            "in": "query",
            "name": "sessionId",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Tanya halo ke Mistral 7B",
          "url": "/api/v1/scnario/mistral/mistral-7b-instruct-v0.2?question=halo&sessionId=test123"
        },
        "responseNote": "Space PAUSED (206, halaman HF); rute diverifikasi dari source code publik server.js.",
        "verifiedStatus": 206
      }
    ]
  },
  {
    "id": "scnario-spotify",
    "name": "Scnario Spotify",
    "category": "Tools",
    "baseUrl": "https://scnario-spotify.hf.space",
    "docsUrl": "https://scnario-spotify.hf.space/",
    "description": "Pencarian dan pemutaran lagu Spotify (Space Hugging Face; berstatus PAUSED saat pengecekan 5 Des 2026).",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/search",
        "method": "GET",
        "summary": "Cari lagu di Spotify",
        "params": [
          {
            "description": "Kata kunci pencarian lagu",
            "in": "query",
            "name": "q",
            "required": true,
            "type": "string"
          },
          {
            "description": "Tipe hasil, default track",
            "in": "query",
            "name": "type",
            "required": false,
            "type": "string"
          },
          {
            "description": "Jumlah hasil, default 10",
            "in": "query",
            "name": "limit",
            "required": false,
            "type": "integer"
          }
        ],
        "example": {
          "description": "Cari lagu coldplay di Spotify",
          "url": "/api/v1/scnario-spotify/search?q=coldplay"
        },
        "responseNote": "Space PAUSED saat pengecekan (5 Des 2026, balas halaman HF 206); rute diverifikasi dari source code publik server.js.",
        "verifiedStatus": 206
      },
      {
        "path": "/play",
        "method": "GET",
        "summary": "Cari lagu Spotify dan dapatkan info track plus link download",
        "params": [
          {
            "description": "Judul atau kata kunci lagu",
            "in": "query",
            "name": "q",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Putar/cari lagu coldplay di Spotify",
          "url": "/api/v1/scnario-spotify/play?q=coldplay"
        },
        "responseNote": "Space PAUSED saat pengecekan (5 Des 2026, balas halaman HF 206); rute diverifikasi dari source code publik server.js.",
        "verifiedStatus": 206
      }
    ]
  },
  {
    "id": "session-site",
    "name": "VENOM MD Session Generator",
    "category": "WhatsApp",
    "baseUrl": "https://session-site-2odn.onrender.com/",
    "docsUrl": "https://session-site-2odn.onrender.com/",
    "description": "Generator sesi bot WhatsApp VENOM MD lewat scan QR atau pairing code, dengan ID sesi VENOM-XXXX-XXXX yang kedaluwarsa dalam 24 jam.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/session",
        "method": "POST",
        "summary": "Membuat sesi WhatsApp baru lewat QR atau pairing code.",
        "params": [
          {
            "name": "method",
            "in": "body",
            "required": true,
            "type": "string",
            "description": "Metode tautan: 'qr' (scan QR) atau 'pair' (pairing code)."
          },
          {
            "name": "number",
            "in": "body",
            "required": false,
            "type": "string",
            "description": "Nomor WhatsApp digit saja dengan kode negara (8-15 digit); wajib bila method='pair'."
          }
        ],
        "example": {
          "url": "/api/v1/session-site/api/session",
          "description": "Memulai sesi QR baru (body JSON {\"method\":\"qr\"}) dan menerima id sesi untuk polling."
        },
        "responseNote": "Terverifikasi 200: {\"id\":\"892c3b7a70878b62f508dd23\",\"method\":\"qr\"}. Sesi uji langsung dihapus lagi via DELETE.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/session/:id",
        "method": "GET",
        "summary": "Memeriksa status sesi: QR/pairing code, status koneksi, dan sisa waktu kedaluwarsa.",
        "params": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "type": "string",
            "description": "ID sesi dari POST /api/session."
          }
        ],
        "example": {
          "url": "/api/v1/session-site/api/session/892c3b7a70878b62f508dd23",
          "description": "Polling status sesi yang sedang dibuat."
        },
        "responseNote": "Terverifikasi 404 untuk id tak dikenal: {\"error\":\"Session not found or expired. Start again.\"}. Sesi valid mengembalikan status, QR/pairing code, dan expiresIn (polling tiap ~1,8 detik di halaman).",
        "verifiedStatus": 404
      },
      {
        "path": "/api/session/:id",
        "method": "DELETE",
        "summary": "Membatalkan dan menghapus sesi yang sedang dibuat.",
        "params": [
          {
            "name": "id",
            "in": "path",
            "required": true,
            "type": "string",
            "description": "ID sesi yang akan dibatalkan."
          }
        ],
        "example": {
          "url": "/api/v1/session-site/api/session/892c3b7a70878b62f508dd23",
          "description": "Membatalkan sesi uji setelah selesai."
        },
        "responseNote": "Terverifikasi 200: {\"ok\":true}.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "siputzx",
    "name": "SiputZX API",
    "category": "Lainnya",
    "baseUrl": "https://api.siputzx.my.id",
    "docsUrl": "https://app.siputzx.my.id/",
    "description": "REST API publik gratis tanpa kunci untuk AI, downloader, anime, dan tools.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/ai/deepseekr1",
        "method": "GET",
        "summary": "Chat AI DeepSeek R1.",
        "params": [
          {
            "name": "prompt",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Pertanyaan untuk AI"
          },
          {
            "name": "system",
            "in": "query",
            "required": false,
            "type": "string",
            "description": "Instruksi sistem (opsional)"
          }
        ],
        "example": {
          "url": "/api/v1/siputzx/api/ai/deepseekr1?prompt=Halo",
          "description": "Tanya 'Halo' ke DeepSeek R1"
        },
        "responseNote": "JSON {status, data:{response}}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/m/brat",
        "method": "GET",
        "summary": "Gambar atau video stiker gaya Brat dari teks.",
        "params": [
          {
            "name": "text",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Teks untuk stiker Brat"
          },
          {
            "name": "isAnimated",
            "in": "query",
            "required": false,
            "type": "string",
            "description": "true untuk video animasi (di docs tertulis isAnimated, bukan isVideo)"
          },
          {
            "name": "delay",
            "in": "query",
            "required": false,
            "type": "string",
            "description": "Jeda animasi dalam ms"
          }
        ],
        "example": {
          "url": "/api/v1/siputzx/api/m/brat?text=Halo",
          "description": "Buat stiker Brat 'Halo'"
        },
        "responseNote": "Gambar PNG stiker Brat; param video di OpenAPI bernama isAnimated.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/info/bmkg",
        "method": "GET",
        "summary": "Info gempa bumi terbaru dari BMKG.",
        "params": [],
        "example": {
          "url": "/api/v1/siputzx/api/info/bmkg",
          "description": "Ambil info gempa terbaru"
        },
        "responseNote": "JSON {status, data:{auto:{Infogempa:{gempa:{...}}}}}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/tools/translate",
        "method": "GET",
        "summary": "Terjemahkan teks ke bahasa lain.",
        "params": [
          {
            "name": "text",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Teks yang diterjemahkan"
          },
          {
            "name": "target",
            "in": "query",
            "required": false,
            "type": "string",
            "description": "Kode bahasa tujuan, contoh: en"
          }
        ],
        "example": {
          "url": "/api/v1/siputzx/api/tools/translate?text=Halo&target=en",
          "description": "Terjemahkan 'Halo' ke Inggris"
        },
        "responseNote": "JSON {status, data:{translatedText}}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/info/cuaca",
        "method": "GET",
        "summary": "Info cuaca berdasarkan kota.",
        "params": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Nama kota, contoh: Jakarta"
          }
        ],
        "example": {
          "url": "/api/v1/siputzx/api/info/cuaca?q=Jakarta",
          "description": "Cuaca Jakarta"
        },
        "responseNote": "Tercantum di OpenAPI; saat uji 503 'All nodes failed' (upstream mati).",
        "verifiedStatus": 503
      },
      {
        "path": "/api/d/tiktok",
        "method": "GET",
        "summary": "Unduh video TikTok.",
        "params": [
          {
            "name": "url",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "URL video TikTok"
          }
        ],
        "example": {
          "url": "/api/v1/siputzx/api/d/tiktok?url=https%3A%2F%2Fwww.tiktok.com%2F%40tiktok%2Fvideo%2F7250000000000000000",
          "description": "Unduh video TikTok contoh"
        },
        "responseNote": "Tercantum di OpenAPI resmi; belum diuji live.",
        "verifiedStatus": null
      },
      {
        "path": "/api/s/kbbi",
        "method": "GET",
        "summary": "Cari arti kata di KBBI.",
        "params": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Kata yang dicari, contoh: kucing"
          }
        ],
        "example": {
          "url": "/api/v1/siputzx/api/s/kbbi?q=kucing",
          "description": "Cari arti 'kucing' di KBBI"
        },
        "responseNote": "Tercantum di OpenAPI resmi; belum diuji live (koneksi sempat gagal).",
        "verifiedStatus": null
      }
    ]
  },
  {
    "id": "statically",
    "name": "Statically",
    "category": "Tools",
    "baseUrl": "https://cdn.statically.io",
    "docsUrl": "https://statically.io/",
    "description": "CDN gratis untuk menyajikan file dari repositori Git (GitHub, GitLab, Bitbucket, Gist) dan paket npm.",
    "keyRequired": false,
    "keyEnv": null,
    "keyAttach": null,
    "rateLimitPerMin": 30,
    "cacheTtlSec": 3600,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/gh/:user/:repo@:tag/:file",
        "method": "GET",
        "summary": "Sajikan file dari repositori GitHub via CDN",
        "params": [
          {
            "description": "Nama pengguna GitHub",
            "in": "path",
            "name": "user",
            "required": true,
            "type": "string"
          },
          {
            "description": "Nama repositori",
            "in": "path",
            "name": "repo",
            "required": true,
            "type": "string"
          },
          {
            "description": "Tag, branch, atau commit",
            "in": "path",
            "name": "tag",
            "required": true,
            "type": "string"
          },
          {
            "description": "Path file di dalam repositori",
            "in": "path",
            "name": "file",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Ambil jquery.min.js dari GitHub via CDN",
          "url": "/api/v1/statically/gh/jquery/jquery@3.7.1/dist/jquery.min.js"
        },
        "responseNote": "CDN balas 200 + Content-Type application/javascript; isi file tidak sempat terunduh penuh dari VM ini karena transfer body stall di egress proxy.",
        "verifiedStatus": 200
      },
      {
        "path": "/gl/:user/:repo@:tag/:file",
        "method": "GET",
        "summary": "Sajikan file dari repositori GitLab via CDN",
        "params": [
          {
            "description": "Nama pengguna GitLab",
            "in": "path",
            "name": "user",
            "required": true,
            "type": "string"
          },
          {
            "description": "Nama repositori",
            "in": "path",
            "name": "repo",
            "required": true,
            "type": "string"
          },
          {
            "description": "Tag, branch, atau commit",
            "in": "path",
            "name": "tag",
            "required": true,
            "type": "string"
          },
          {
            "description": "Path file di dalam repositori",
            "in": "path",
            "name": "file",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Ambil README.md dari GitLab via CDN",
          "url": "/api/v1/statically/gl/gitlab-org/gitlab@15.0.0/README.md"
        },
        "responseNote": "Pola path terdokumentasi di homepage; uji HEAD contoh di atas balas 404 karena repo/tag contoh tidak ada (rute CDN-nya nyata).",
        "verifiedStatus": 404
      },
      {
        "path": "/bb/:user/:repo@:tag/:file",
        "method": "GET",
        "summary": "Sajikan file dari repositori Bitbucket via CDN",
        "params": [
          {
            "description": "Nama pengguna Bitbucket",
            "in": "path",
            "name": "user",
            "required": true,
            "type": "string"
          },
          {
            "description": "Nama repositori",
            "in": "path",
            "name": "repo",
            "required": true,
            "type": "string"
          },
          {
            "description": "Tag, branch, atau commit",
            "in": "path",
            "name": "tag",
            "required": true,
            "type": "string"
          },
          {
            "description": "Path file di dalam repositori",
            "in": "path",
            "name": "file",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Ambil README.md dari Bitbucket via CDN",
          "url": "/api/v1/statically/bb/atlassian/aui@9.0.0/README.md"
        },
        "responseNote": "Pola path terdokumentasi di homepage; uji HEAD balas 200.",
        "verifiedStatus": 200
      },
      {
        "path": "/gist/:user/:gist_id/raw/:commit/:file",
        "method": "GET",
        "summary": "Sajikan file dari GitHub Gist via CDN",
        "params": [
          {
            "description": "Nama pengguna GitHub",
            "in": "path",
            "name": "user",
            "required": true,
            "type": "string"
          },
          {
            "description": "ID Gist",
            "in": "path",
            "name": "gist_id",
            "required": true,
            "type": "string"
          },
          {
            "description": "Hash commit Gist",
            "in": "path",
            "name": "commit",
            "required": true,
            "type": "string"
          },
          {
            "description": "Nama file di dalam Gist",
            "in": "path",
            "name": "file",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Ambil file dari GitHub Gist via CDN (ganti ID Gist dengan yang asli)",
          "url": "/api/v1/statically/gist/octocat/1234567890abcdef/raw/abcdef1234567890/README.md"
        },
        "responseNote": "Pola path terdokumentasi di homepage; uji HEAD contoh balas 404 karena ID Gist contoh tidak ada (rute CDN-nya nyata).",
        "verifiedStatus": 404
      },
      {
        "path": "/npm/:package@:version/:file",
        "method": "GET",
        "summary": "Sajikan file dari paket npm via CDN",
        "params": [
          {
            "description": "Nama paket npm",
            "in": "path",
            "name": "package",
            "required": true,
            "type": "string"
          },
          {
            "description": "Versi paket",
            "in": "path",
            "name": "version",
            "required": true,
            "type": "string"
          },
          {
            "description": "Path file di dalam paket",
            "in": "path",
            "name": "file",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Ambil jquery.min.js dari npm via CDN",
          "url": "/api/v1/statically/npm/jquery@3.7.1/dist/jquery.min.js"
        },
        "responseNote": "CDN balas 200 + Content-Type application/javascript; isi file tidak sempat terunduh penuh dari VM ini karena transfer body stall di egress proxy. Endpoint screenshot /img/ sengaja TIDAK dimasukkan: sudah dinonaktifkan menurut homepage dan uji live balas 403.",
        "verifiedStatus": 200
      }
    ]
  },
  {
    "id": "ytdlpyton",
    "name": "Nauval API (ytdlpyton)",
    "category": "Downloader",
    "baseUrl": "https://ytdlpyton.nvlgroup.my.id",
    "docsUrl": "https://ytdlpyton.nvlgroup.my.id/docs",
    "description": "Platform REST API Indonesia untuk download YouTube/Spotify/TikTok, chat AI, dan berbagai tools.",
    "keyRequired": true,
    "keyEnv": "YTDLPYTON_API_KEY",
    "keyAttach": {
      "type": "header",
      "name": "x-api-key"
    },
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": null,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/system/health",
        "method": "GET",
        "summary": "Status kesehatan server, uptime, dan penggunaan resource",
        "keyRequired": false,
        "params": [],
        "example": {
          "description": "Cek status server tanpa API key",
          "url": "/api/v1/ytdlpyton/system/health"
        },
        "responseNote": "JSON status server + uptime + CPU/memori; satu-satunya endpoint yang bisa diakses tanpa API key (teruji 200).",
        "verifiedStatus": 200
      },
      {
        "path": "/search/",
        "method": "GET",
        "summary": "Cari video YouTube beserta thumbnail",
        "params": [
          {
            "description": "Kata kunci pencarian YouTube",
            "in": "query",
            "name": "query",
            "required": true,
            "type": "string"
          }
        ],
        "example": {
          "description": "Cari video YouTube dengan kata kunci coldplay",
          "url": "/api/v1/ytdlpyton/search/?query=coldplay"
        },
        "responseNote": "Membutuhkan header X-API-Key; tanpa key balas 401 'Akses Ditolak'.",
        "verifiedStatus": 401
      },
      {
        "path": "/info/",
        "method": "GET",
        "summary": "Info lengkap video atau playlist YouTube",
        "params": [
          {
            "description": "URL video atau playlist YouTube",
            "in": "query",
            "name": "url",
            "required": true,
            "type": "string"
          },
          {
            "description": "Jumlah maksimal video yang diambil (maks 50)",
            "in": "query",
            "name": "limit",
            "required": false,
            "type": "integer"
          }
        ],
        "example": {
          "description": "Ambil info video YouTube",
          "url": "/api/v1/ytdlpyton/info/?url=https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        },
        "responseNote": "Membutuhkan header X-API-Key; tanpa key balas 401.",
        "verifiedStatus": 401
      },
      {
        "path": "/download/ytmp3",
        "method": "GET",
        "summary": "Download audio MP3 dari video YouTube",
        "params": [
          {
            "description": "URL video YouTube",
            "in": "query",
            "name": "url",
            "required": true,
            "type": "string"
          },
          {
            "description": "Bitrate audio, contoh 128",
            "in": "query",
            "name": "bitrate",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Download MP3 dari video YouTube",
          "url": "/api/v1/ytdlpyton/download/ytmp3?url=https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        },
        "responseNote": "Membutuhkan header X-API-Key; tanpa key balas 401.",
        "verifiedStatus": 401
      },
      {
        "path": "/spotify/search",
        "method": "GET",
        "summary": "Cari lagu di Spotify tanpa login",
        "params": [
          {
            "description": "Kata kunci pencarian lagu",
            "in": "query",
            "name": "query",
            "required": true,
            "type": "string"
          },
          {
            "description": "Jumlah hasil",
            "in": "query",
            "name": "limit",
            "required": false,
            "type": "integer"
          }
        ],
        "example": {
          "description": "Cari lagu coldplay di Spotify",
          "url": "/api/v1/ytdlpyton/spotify/search?query=coldplay"
        },
        "responseNote": "Membutuhkan header X-API-Key; tanpa key balas 401.",
        "verifiedStatus": 401
      },
      {
        "path": "/youtube/transcript",
        "method": "GET",
        "summary": "Transkrip (subtitle) video YouTube dengan timestamp",
        "params": [
          {
            "description": "URL video YouTube",
            "in": "query",
            "name": "url",
            "required": true,
            "type": "string"
          },
          {
            "description": "Kode bahasa subtitle, contoh id",
            "in": "query",
            "name": "lang",
            "required": false,
            "type": "string"
          }
        ],
        "example": {
          "description": "Ambil transkrip video YouTube",
          "url": "/api/v1/ytdlpyton/youtube/transcript?url=https://www.youtube.com/watch?v=dQw4w9WgXcQ&lang=id"
        },
        "responseNote": "Membutuhkan header X-API-Key; tanpa key balas 401.",
        "verifiedStatus": 401
      },
      {
        "path": "/tools/qr",
        "method": "GET",
        "summary": "Buat QR code dari teks atau URL",
        "params": [
          {
            "description": "Teks atau URL yang diubah menjadi QR code",
            "in": "query",
            "name": "text",
            "required": true,
            "type": "string"
          },
          {
            "description": "Ukuran gambar QR code",
            "in": "query",
            "name": "size",
            "required": false,
            "type": "integer"
          }
        ],
        "example": {
          "description": "Buat QR code dari teks hello",
          "url": "/api/v1/ytdlpyton/tools/qr?text=hello"
        },
        "responseNote": "Membutuhkan header X-API-Key; tanpa key balas 401.",
        "verifiedStatus": 401
      }
    ]
  },
  {
    "id": "zettai",
    "name": "Zettai JadiBot & Zettai APIs",
    "category": "WhatsApp",
    "baseUrl": "https://zettai.my.id",
    "docsUrl": "https://zettai.my.id/docs/",
    "description": "Gateway multi-tenant hosting jadibot WhatsApp plus REST API gateway 438 endpoint (AI, downloader, stalker, tools, WAHA) dengan key publik APIKEYPUBLIC (limit 5/hari; endpoint WAHA butuh key pribadi, tidak diproxy).",
    "keyRequired": true,
    "keyEnv": "ZETTAI_API_KEY",
    "keyAttach": {
      "type": "query",
      "name": "apikey"
    },
    "rateLimitPerMin": 30,
    "cacheTtlSec": 300,
    "dailyBudget": 5,
    "tosStatus": "unknown",
    "status": "mapped",
    "unmappedReason": null,
    "endpoints": [
      {
        "path": "/api/auth/config",
        "method": "GET",
        "summary": "Mengambil konfigurasi gateway: info API key publik, limit harian, dan status database.",
        "params": [],
        "example": {
          "url": "/api/v1/zettai/api/auth/config",
          "description": "Cek konfigurasi gateway dan limit key publik."
        },
        "responseNote": "Terverifikasi 200 tanpa key: publicKey 'APIKEYPUBLIC', publicDailyLimit 5, header 'x-api-key', queryParam 'apikey'. Catatan: deskripsi OpenAPI menyebut limit publik 15/hari, tetapi config live dan check-key menyebut 5/hari.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/auth/check-key",
        "method": "GET",
        "summary": "Memeriksa validitas API key dan sisa kuota harian.",
        "params": [],
        "example": {
          "url": "/api/v1/zettai/api/auth/check-key?apikey=APIKEYPUBLIC",
          "description": "Cek sisa kuota key publik."
        },
        "responseNote": "Terverifikasi 200: {\"success\":true,\"apiKey\":\"APIKEYPUBLIC\",\"tier\":\"public\",\"usedToday\":0,\"dailyLimit\":5,\"remaining\":5}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/jadibot/listbot",
        "method": "GET",
        "summary": "Melihat daftar bot WhatsApp publik yang terdaftar di gateway beserta status online-nya.",
        "params": [],
        "example": {
          "url": "/api/v1/zettai/api/jadibot/listbot",
          "description": "Daftar bot publik dan statistiknya."
        },
        "responseNote": "Terverifikasi 200 tanpa key: {\"success\":true,\"stats\":{\"totalBots\":2,\"onlineBots\":0,\"offlineBots\":2},\"bots\":[...]}.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/jadibot/chat",
        "method": "GET",
        "summary": "Membaca pesan chat komunitas global Zettai JadiBot.",
        "params": [],
        "example": {
          "url": "/api/v1/zettai/api/jadibot/chat",
          "description": "Ambil pesan chat komunitas."
        },
        "responseNote": "Terverifikasi 200 tanpa key: {\"success\":true,\"messages\":[...]} berisi pesan sambutan komunitas.",
        "verifiedStatus": 200
      },
      {
        "path": "/api/v1/ai/chat",
        "method": "GET",
        "summary": "Chat dengan asisten AI Zettai (mendukung pencarian web opsional).",
        "params": [
          {
            "name": "prompt",
            "in": "query",
            "required": true,
            "type": "string",
            "description": "Pertanyaan atau pesan untuk AI."
          },
          {
            "name": "system",
            "in": "query",
            "required": false,
            "type": "string",
            "description": "Instruksi sistem opsional."
          },
          {
            "name": "webSearch",
            "in": "query",
            "required": false,
            "type": "boolean",
            "description": "Aktifkan pencarian web (true/false)."
          }
        ],
        "example": {
          "url": "/api/v1/zettai/api/v1/ai/chat?prompt=Halo",
          "description": "Tanya AI dengan key publik yang ditempel server."
        },
        "responseNote": "Terverifikasi 200 dengan apikey=APIKEYPUBLIC: jawaban AI Bahasa Indonesia asli. Daftar endpoint lengkap (438 path) ada di spesifikasi OpenAPI pada /docs/ (swagger-ui-init.js).",
        "verifiedStatus": 200
      }
    ]
  }
];

export const PROVIDER_MAP: Map<string, ProviderInfo> = new Map(
  PROVIDERS.map((p) => [p.id, p]),
);
