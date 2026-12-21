/**
 * ─────────────────────────────────────────────────────────────────
 *  KONFIGURASI UTAMA — Undangan Egi & Tabah
 *  The Wedding of Egi Fernady Ginting & Tabah Br Simamora
 *  Selasa, 5 Januari 2027
 * ─────────────────────────────────────────────────────────────────
 *  Semua yang sering diganti (musik, link maps, rekening hadiah,
 *  posisi overlay) ada di file ini. Ubah → push → Cloudflare Pages
 *  otomatis rebuild.
 */

/**
 * ASET — semua gambar & musik SUDAH DI-BUNDLE di folder public/ supaya
 * deployment Cloudflare Pages mandiri (cepat, tidak tergantung repo aset).
 *
 * Urutan fallback SmartImage / audio:
 *   1. Lokal  → /images/... & /assets/...  (ikut di-bundle saat deploy)
 *   2. RAW    → raw.githubusercontent.com/Redpannnn/aset-memoraa EGI-TABAH
 *   3. CDN    → jsDelivr (cadangan)
 */
const RAW =
  "https://raw.githubusercontent.com/Redpannnn/aset-memoraa/main/EGI-TABAH";
const CDN =
  "https://cdn.jsdelivr.net/gh/Redpannnn/aset-memoraa@main/EGI-TABAH";

export const ASSET = {
  /** Slide 1 — Opening (nama tamu + tombol Buka Undangan dioverlay) */
  opening: ["/images/OPENINGP2.jpg", `${RAW}/OPENINGP2.jpg`, `${CDN}/OPENINGP2.jpg`],

  /** Slide 2 — Wishing "OUR WISH WEDDING" (musik otomatis play saat
   *  Buka Undangan ditekan). CATATAN: nama file di repo aset memang
   *  "WHISING.jpg" (ejaan repo), BUKAN "WISHING.jpg". */
  wishing: ["/images/WHISINGP2.jpg", `${RAW}/WHISINGP2.jpg`, `${CDN}/WHISINGP2.jpg`],

  /** Slide 3 — Couple */
  couple: ["/images/COUPLEP4.jpg", `${RAW}/COUPLEP4.jpg`, `${CDN}/COUPLEP3.jpg`],

  /** Slide 4 — Pemberkatan (tombol maps + countdown dioverlay) */
  pemberkatan: [
    "/images/PEMBERKATANP2.jpg",
    `${RAW}/PEMBERKATANP2.jpg`,
    `${CDN}/PEMBERKATANP2.jpg`,
  ],

  /** Slide 5 — Resepsi (tombol maps dioverlay) */
  resepsi: ["/images/RESEPSIP3.jpg", `${RAW}/RESEPSIP3.jpg`, `${CDN}/RESEPSIP3.jpg`],

  /**
   * Slide 6 — Our Gallery (foto-foto mempelai).
   * CATATAN: nama file di repo aset memang ".jpeg" (bukan ".jpg").
   * Mau ganti/tambah foto? Cukup ubah daftar di bawah ini
   * (urutannya = urutan tampil di slide gallery).
   */
  gallery: [
    [`${RAW}/G1.jpeg`, `${CDN}/G1.jpeg`],
    [`${RAW}/G2.jpeg`, `${CDN}/G2.jpeg`],
    [`${RAW}/G3.jpeg`, `${CDN}/G3.jpeg`],
    [`${RAW}/G4.jpeg`, `${CDN}/G4.jpeg`],
    [`${RAW}/G5.jpeg`, `${CDN}/G5.jpeg`],
  ],

  /**
   * Latar slide 6 — Our Gallery (kertas kraft).
   * Sekarang menunjuk BG.jpg (file yang sama dengan latar RSVP).
   * GANTI di sini kalau mau latar gallery beda sendiri.
   */
  galleryBg: ["/images/BG.jpg", `${RAW}/BG.jpg`, `${CDN}/BG.jpg`],

  /** Slide 7 — Gift (tombol salin nomor rekening dioverlay) */
  gift: ["/images/GIFTP5.jpg", `${RAW}/GIFTP5.jpg`, `${CDN}/GIFTP5.jpg`],

  /** Slide 8 — RSVP & Ucapan (bg kraft bersih, form + daftar ucapan dioverlay) */
  rsvpBg: ["/images/BG.jpg", `${RAW}/BG.jpg`, `${CDN}/BG.jpg`],

  /** Slide 9 — Closing / penutup */
  closing: ["/images/CLOSINGP2.jpg", `${RAW}/CLOSINGP2.jpg`, `${CDN}/CLOSINGP2.jpg`],

  /**
   * Musik latar: Shane Filan - Beautiful In White (sudah di-bundle di
   * public/assets/beautiful-in-white.mp3). Musik mulai OTOMATIS saat
   * tamu menekan tombol Buka Undangan.
   * GANTI: timpa file public/assets/beautiful-in-white.mp3, atau tambah
   * link ke depan daftar ini.
   */
  music: [
    "/assets/hari-bahagia.mp3",
    `${RAW}/hari-bahagia.mp3`,
    `${CDN}/hari-bahagia.mp3`,
  ],
} as const;

export const WEDDING = {
  couple: "Egi & Tabah",
  groomFull: "Egi Fernady Ginting",
  brideFull: "Tabah Br Simamora",

  /** Target countdown (Slide Pemberkatan) — Selasa, 5 Januari 2027, 07.30 WIB */
  pemberkatan: {
    dateISO: "2027-01-05T07:30:00+07:00",
    dateLabel: "Selasa, 5 Januari 2027",
    timeLabel: "Pukul 07.30 - Selesai",
    venue: "Gereja GBKP Runggun Jadimeriah",
    /** Link Google Maps pemberkatan (titik koordinat gereja) */
    mapsUrl: "https://maps.google.com/?q=3.507461,98.633401",
  },
  resepsi: {
    dateLabel: "Selasa, 5 Januari 2027",
    timeLabel: "Pukul 10.00 - Selesai",
    venue: "Jambur Tamsaka Medan",
    address:
      "Jambur Tamsaka Jl. Jamin Ginting No.KM 11, RW.5, Kemenangan Tani, Kec. Medan Tuntungan, Kota Medan, Sumatera Utara",
    /** Link Google Maps resepsi */
    mapsUrl: "https://maps.app.goo.gl/AHcaWkqL9JMaFkzU7",
  },
};

/** Alias tanggal countdown */
export const WEDDING_DATE = WEDDING.pemberkatan.dateISO;

/**
 * Posisi overlay di Slide 1 (OPENING.jpg 1080x1920).
 * Semua dalam persen dari TINGGI media yang tampil.
 * Di gambar: teks "Bapak/Ibu/Saudara/i :" berakhir ±80.5%,
 * area kertas krem bersih ±82.5%..96.5%.
 *   nameTopPct   → posisi atas nama tamu (di bawah "Bapak/Ibu/Saudara/i :")
 *   buttonTopPct → posisi atas tombol Buka Undangan
 */
export const COVER_LAYOUT = {
  natW: 1080,
  natH: 1920,
  nameTopPct: 0.858,
  buttonTopPct: 0.913,
};

/**
 * Countdown di Slide PEMBERKATAN — angka Hari/Jam/Menit/Detik
 * dioverlay TEPAT DI ATAS label "Hari Jam menit Detik" yang sudah
 * ada di gambar (label di ±90.5%..93.3% tinggi).
 *   bottomPct      → jarak blok angka dari BAWAH gambar (%)
 *   labelCenters   → posisi horizontal tengah tiap kolom angka (%)
 *                     (diukur dari gambar: 33.3 / 44.0 / 54.7 / 66.9)
 *   fontSizeCqw    → ukuran font angka (cqw = % lebar gambar)
 */
export const COUNTDOWN_BOX = {
  bottomPct: 12.2,
  fontSizeCqw: 6.2,
  labelCenters: [33.3, 44.0, 54.7, 66.9],
};

/**
 * Tombol Google Maps kecil di Slide PEMBERKATAN.
 * Di bawah teks "Gereja GBKP Runggun Jadimeriah" (berakhir ±64.8%),
 * sisi KANAN gambar (kolom teks gereja ±63.7%..97.5%, tengah ±80.6%).
 *   topPct → posisi ATAS tombol dari atas gambar (%)
 */
export const PEMBERKATAN_MAPS = {
  label: "Maps",
  topPct: 65.5,
  leftPct: 80.6,
};

/**
 * Tombol Google Maps kecil di Slide RESEPSI.
 * Alamat (3 baris) berakhir ±95.8% → tombol tepat di bawahnya,
 * di tengah gambar, ukuran kecil biar muat sampai bawah kertas.
 */
export const RESEPSI_MAPS = {
  label: "Maps",
  topPct: 96.0,
  leftPct: 50,
};

/**
 * Slide GIFT — nomor rekening & tombol salin.
 * Kartu rekening BRI di gambar berakhir ±51.4%, area bersih sampai ±60%.
 * Tombol "Salin Nomor Rekening" dioverlay di bawah kartu (±53.5%).
 * Kalau GIFTS dikosongkan [], tombol salin otomatis disembunyikan.
 */
export const GIFT_COPY_BUTTONS = [
  { topPct: 43.0, leftPct: 35 }, // Tombol salin ke-1 (geser topPct & leftPct)
  { topPct: 64.0, leftPct: 35 }, // Tombol salin ke-2 (sesuaikan posisinya)
];

/**
 * Slide RSVP & UCAPAN (setelah GIFT) — memakai BG.jpg sebagai latar
 * (kertas kraft bersih). Form konfirmasi kehadiran + daftar ucapan
 * tampil di atasnya. API: GET/POST /api/rsvp (tabel Rsvp di Turso).
 */
export const RSVP_SLIDE = {
  /** Jumlah ucapan maksimum yang diambil per refresh (terbaru dulu) */
  maxShown: 200,
};

export const GIFTS: { bank: string; account: string; holder: string }[] = [
  { bank: "BRI", account: "537901011108534", holder: "Tabah Simamora" },
  { bank: "Seabank", account: "901743407531", holder: "Tabah Simamora" },
];
