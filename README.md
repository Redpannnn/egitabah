# Undangan Egi & Tabah — The Wedding

Undangan pernikahan digital **Egi Fernady Ginting & Tabah Br Simamora —
Selasa, 5 Januari 2027**.
Tema: **Maroon Kraft** (aset dari repo `aset-memoraa/EGI-TABAH`).

Next.js 16 + TypeScript + Tailwind v4 · Database **Turso (libSQL)** ·
Deploy **Cloudflare Pages** (OpenNext) — pola sama dengan
`github.com/Redpannnn/celestialblue`.

---

## Alur Undangan (8 Slide)

| # | Isi | Interaksi |
|---|---|---|
| 1 | **Opening** — `OPENING.jpg` | Nama tamu di bawah "Kepada Yth. Bapak/Ibu/Saudara/i :" + tombol **BUKA UNDANGAN** di bawah nama. Begitu dibuka, slide opening **hilang & tidak muncul lagi** |
| 2 | **Wishing** — `WHISING.jpg` ("OUR WISH WEDDING") | **Musik otomatis play** (Shane Filan — Beautiful In White) sejak tombol Buka Undangan ditekan |
| 3 | `COUPLE.jpg` — mempelai | scroll |
| 4 | `PEMBERKATAN.jpg` | Tombol **Maps** kecil di kanan bawah "Gereja GBKP Runggun Jadimeriah" + **countdown Hari/Jam/Menit/Detik** dioverlay tepat di atas label gambar → Selasa, 5 Januari 2027 07.30 WIB |
| 5 | `RESEPSI.jpg` | Tombol **Maps** kecil di bawah alamat Jambur Tamsaka Medan |
| 6 | `GIFT.jpg` — BRI 537901011108534 a.n Tabah Simamora | Tombol **Salin Nomor Rekening** di bawah kartu rekening (klik = langsung tersalin) |
| 7 | **RSVP & Ucapan** — bg `BG.jpg` | Form konfirmasi kehadiran (nama, hadir/tidak/ragu, jumlah tamu) + tulis ucapan; **daftar ucapan tampil langsung di web** |
| 8 | `CLOSING.jpg` | Penutup |

Slide 2–8 cukup **di-scroll** ke bawah (scroll halus).

## Fitur

- **Semua aset sudah di-bundle** — 8 gambar ada di `public/images/`,
  musik di `public/assets/beautiful-in-white.mp3`. Deployment mandiri,
  tidak tergantung repo aset (fallback otomatis ke raw GitHub → jsDelivr).
- **Nama tamu otomatis** — bagikan link `https://<domain>/?to=<kode-tamu>`,
  nama tamu ter-resolve dari database dan tampil di slide opening.
- **RSVP & Ucapan** — tamu kirim konfirmasi + doa restu di slide 7;
  langsung tampil di daftar ucapan. Data tersimpan di Turso.
- **Guest Manager** — buka `https://<domain>/?manage`:
  tambah tamu (satu-satu / cepat satu-baris-satu-tamu), edit, hapus,
  salin link undangan, statistik, dan daftar RSVP & ucapan.
  **Desain tema Maroon Kraft** — sengaja dibedakan dari Celestial Blue.
- **Database self-healing** — tabel `Guest` & `Rsvp` dibuat otomatis
  saat request pertama. **Tidak perlu jalankan migrasi manual.**

## Jalankan Lokal

```bash
npm install
npm run dev        # → http://localhost:3000
```

Tanpa `DATABASE_URL` → otomatis pakai SQLite file di `./db/` (cocok untuk
development). Guest manager, RSVP & API langsung bisa dicoba.

## Setup Turso

```bash
# 1. Install CLI (sekali saja)
curl -sSfL https://get.turso.com | sh
turso auth login

# 2. Buat database (sin = Singapore, terdekat dari Indonesia)
turso db create undangan-egi-tabah --location sin

# 3. Ambil URL & token
turso db show undangan-egi-tabah --url
# → libsql://undangan-egi-tabah-<org>.turso.io
turso db tokens create undangan-egi-tabah
```

Masukkan dua nilai itu ke `.env` (lihat `.env.example`) untuk testing lokal
terhubung Turso, dan ke **Cloudflare Pages → Settings → Environment
variables** untuk production. RSVP di undangan **butuh** env ini
(tanpa Turso, API ucapan tidak bisa menyimpan data).

## Deploy ke Cloudflare Pages (lewat Dashboard)

Ada **2 cara** — pilih salah satu. Untuk deploy langsung dari dashboard
pakai **Cara A** (folder `deploy-ke-cloudflare/` sudah jadi, tinggal
drag & drop — pola yang sama dengan `pages-dist` di Celestial Blue).

### Cara A — Direct Upload / Drag & Drop (paling cepat, tanpa Node)

Folder **`deploy-ke-cloudflare/`** sudah berisi hasil build final:
website statis + `_worker.js` (API `/api/*` via Turso HTTP v2, TANPA
npm dependency) + `_routes.json`.

1. Buka [dash.cloudflare.com](https://dash.cloudflare.com) →
   **Workers & Pages → Create application → Pages → Upload assets**.
2. Drag & drop **folder `deploy-ke-cloudflare/`** (folder-nya saja).
3. **Settings → Variables & Secrets** (isi untuk Production & Preview):
   | Nama | Value |
   |---|---|
   | `DATABASE_URL` | `libsql://undangan-egi-tabah-<org>.turso.io` |
   | `DATABASE_AUTH_TOKEN` | token dari `turso db tokens create` |
4. Kalau env diisi setelah deploy pertama: deployment →
   **Create new deployment** → upload ulang folder yang sama.

> Update berikutnya: `npm run pages:dist` (butuh Node 22) → upload ulang
> folder `deploy-ke-cloudflare/` yang baru. Sumber worker:
> `deploy/worker.mjs`.

### Cara B — Connect to Git (auto-rebuild saat push)

1. **Push repo ini ke GitHub** (kalau belum).
2. Buka [dash.cloudflare.com](https://dash.cloudflare.com) →
   **Workers & Pages → Create application → Pages → Connect to Git**.
3. Pilih repo ini, lalu set konfigurasi build:
   | Setting | Value |
   |---|---|
   | Framework preset | `Next.js` |
   | Build command | `npm run pages:build` |
   | Build output directory | `.open-next/assets` |
4. **Environment variables** (production & preview):
   | Nama | Value |
   |---|---|
   | `DATABASE_URL` | `libsql://undangan-egi-tabah-<org>.turso.io` |
   | `DATABASE_AUTH_TOKEN` | token dari `turso db tokens create` |
   | `NODE_VERSION` | `22` |
5. **Save and Deploy.** Build pertama ±2-4 menit.
6. Setelah jadi, setiap `git push` otomatis rebuild.

## Setelah Deploy

| Halaman | URL |
|---|---|
| Undangan | `https://<project>.pages.dev/` |
| Guest Manager | `https://<project>.pages.dev/?manage` |
| Link tamu | `https://<project>.pages.dev/?to=<kode-tamu>` |

## Kustomisasi Cepat

| Yang mau diubah | File |
|---|---|
| Gambar slide / musik | timpa file di `public/images/` & `public/assets/` |
| **Link musik** (play otomatis saat Buka Undangan) | `src/lib/config.ts` → `ASSET.music` |
| Link Google Maps pemberkatan & resepsi | `src/lib/config.ts` → `WEDDING.pemberkatan.mapsUrl` & `WEDDING.resepsi.mapsUrl` |
| Rekening hadiah | `src/lib/config.ts` → `GIFTS` |
| Target countdown (5 Januari 2027) | `src/lib/config.ts` → `WEDDING.pemberkatan.dateISO` |
| Posisi nama tamu & tombol di opening | `src/lib/config.ts` → `COVER_LAYOUT` |
| Posisi angka countdown | `src/lib/config.ts` → `COUNTDOWN_BOX` |
| Posisi tombol maps | `src/lib/config.ts` → `PEMBERKATAN_MAPS`, `RESEPSI_MAPS` |
| Posisi tombol salin rekening | `src/lib/config.ts` → `GIFT_COPY_BUTTON` |

Ubah → commit → push → Cloudflare Pages otomatis rebuild (Cara B),
atau build + upload ulang (Cara A).

## Struktur Project

```
├── src/
│   ├── app/
│   │   ├── page.tsx                  # entry undangan & guest manager
│   │   ├── layout.tsx                # metadata + font
│   │   ├── globals.css               # tema warna Maroon Kraft
│   │   └── api/
│   │       ├── guests/route.ts       # CRUD tamu (GET/POST/PUT/DELETE)
│   │       ├── guests/lookup/route.ts# resolve nama dari kode ?to=
│   │       └── rsvp/route.ts         # GET/POST RSVP & ucapan
│   ├── lib/
│   │   ├── config.ts                 # ★ SEMUA pengaturan ada di sini
│   │   └── db.ts                     # @libsql/client + self-healing tables
│   └── components/wedding/           # 8 slide + guest manager
├── public/
│   ├── images/                       # 8 gambar slide (sudah di-bundle)
│   └── assets/beautiful-in-white.mp3 # musik latar (sudah di-bundle)
├── prisma/schema.prisma              # cermin struktur tabel (tooling saja)
├── scripts/make-pages-dist.sh        # bikin deploy-ke-cloudflare (npm run pages:dist)
├── deploy/worker.mjs                 # sumber _worker.js (API via Turso HTTP)
├── deploy-ke-cloudflare/             # ★ hasil build SIAP UPLOAD ke Pages
└── .env.example
```

## Database (Turso / libSQL)

Runtime **tidak** memakai Prisma client — langsung `@libsql/client`
(`src/lib/db.ts`) supaya kompatibel dengan Cloudflare Workers/Pages.
`prisma/schema.prisma` hanya cermin struktur kalau mau pakai Prisma Studio
untuk melihat data secara lokal.

| Tabel | Kolom |
|---|---|
| `Guest` | id, code (unique), name, createdAt |
| `Rsvp` | id, name, attendance (`hadir`/`tidak`/`ragu`), count, message, createdAt |
