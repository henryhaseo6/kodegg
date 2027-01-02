// Rincian pemakaian situs (Jan 2027), pelengkap hitung-core.mjs. Menjawab yang tak terlihat di
// hitungan per game: halaman mana persisnya, dibaca atau langsung ditutup, dari mana orang masuk
// ke halaman itu, dan ke mana mereka lanjut. Tetap anonim: hanya jumlah per hari.
//
// HANYA KUNJUNGAN ASLI yang masuk ke sini. "Asli" = ada gerakan sungguhan di halaman itu (sentuh,
// gerak mouse, roda, tombol; HitungAnonim.astro). Browser yang dijalankan program membuka halaman
// tanpa itu, jadi tak ikut. Orang yang menutup halaman sebelum menyentuh apa pun juga tak ikut.
//
// Tabel `halaman`: satu baris per hari (WIB) per halaman ("en/roblox/fisch/guide"; bahasa ikut).
//   asli    berapa kali dibuka orang sungguhan
//   baca    di antaranya: dilihat 30 detik atau lebih (sisanya = cepat ditutup)
//   g50/g90 di antaranya: isi utamanya digulir sampai separuh / hampir habis
//   detik   jumlah detik dilihat (diam lebih dari semenit tak dihitung) → detik/asli = rata-rata
//   hp      di antaranya: layar sentuh (HP & tablet)
// Tabel `rinci`: (hari, jenis, kunci, n), jenis JENIS_RINCI di hitung-core.mjs:
//   masuk-hal  "chatgpt>en/roblox/fisch/guide"                 halaman pertama per sumber
//   pindah     "en/roblox/fisch>en/roblox/fisch/guide"         dari halaman mana ke halaman mana
//   klik       "en/roblox/fisch/guide>discord"                 yang dipakai di halaman itu (BAGIAN), sekali
//              per bagian per kunjungan halaman. Sampai 2 Jan 2027 kuncinya per game: "roblox/fisch>discord"
//
// Ukurannya dijaga dengan dua cara:
//   - semua kunci dicocokkan ke daftar halaman dan game yang benar-benar ada (jalurSah), jadi
//     kiriman karangan dibuang;
//   - REM HARIAN. Paket gratis D1 cuma boleh menulis 100.000 baris per hari (reset 00.00 UTC), dan
//     jatah itu dipakai bersama suara & laporan kode. Baris yang tertulis ditaksir di `hitung`
//     (jenis "tulis"); mendekati jatah, rincian dicontoh 1 dari HEMAT lalu berhenti, dan terakhir
//     hitungan dasarnya juga berhenti. Suara & laporan tak pernah ikut direm.
//
// Murni: dipakai functions/api/hitung.js (D1) dan dites di Node (worker/test/hitung-halaman.test.mjs).
//
// Kueri (Cloudflare → D1 → kodegg-vote → Console), 7 hari terakhir:
//   SELECT h, SUM(asli) asli, ROUND(100.0*SUM(baca)/SUM(asli)) persen_baca, ROUND(100.0*SUM(g90)/SUM(asli)) persen_habis, SUM(detik)/SUM(asli) detik, ROUND(100.0*SUM(hp)/SUM(asli)) persen_hp FROM halaman WHERE hari >= date('now','-7 days') GROUP BY h ORDER BY asli DESC LIMIT 50;
//   SELECT kunci, SUM(n) n FROM rinci WHERE jenis = 'masuk-hal' AND hari >= date('now','-7 days') GROUP BY kunci ORDER BY n DESC LIMIT 50;
//   (ganti 'masuk-hal' dengan 'pindah' atau 'klik')

import { hariWIB } from "./app-hitung-core.mjs";

export const SKEMA_HALAMAN = [
  // WITHOUT ROWID: kunci baru dihitung satu baris tulis, bukan dua (tabel + indeksnya).
  `CREATE TABLE IF NOT EXISTS halaman (
     hari TEXT NOT NULL, h TEXT NOT NULL,
     asli INTEGER NOT NULL DEFAULT 0, baca INTEGER NOT NULL DEFAULT 0, g50 INTEGER NOT NULL DEFAULT 0,
     g90 INTEGER NOT NULL DEFAULT 0, detik INTEGER NOT NULL DEFAULT 0, hp INTEGER NOT NULL DEFAULT 0,
     PRIMARY KEY (hari, h)) WITHOUT ROWID`,
  `CREATE TABLE IF NOT EXISTS rinci (
     hari TEXT NOT NULL, jenis TEXT NOT NULL, kunci TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0,
     PRIMARY KEY (hari, jenis, kunci)) WITHOUT ROWID`,
];

/** Kolom `halaman` sesuai urutan kiriman browser: [alamat, asli, baca, g50, g90, detik, hp]. */
export const KOLOM = ["asli", "baca", "g50", "g90", "detik", "hp"];
export const MAKS_DETIK = 1800; // per kunjungan halaman

/** Yang bisa dipakai di sebuah halaman: tautan, lalu tombol. Daftar tertutup: yang lain dibuang. */
export const BAGIAN = [
  "discord", "mainkan", "youtube", "tukar", "isi", "game-lain", "luar",
  "salin", "vote", "lapor", "cari", "saring", "buka", "event", "bagikan", "favorit", "notif", "pasang",
];

/** "/en/roblox/genre/rpg/2/" → "en/roblox/genre/rpg"; null bila bukan bentuk alamat halaman kita. */
export function rapikanJalur(p) {
  if (typeof p !== "string" || p.length > 160) return null;
  const s = p.replace(/^\/+|\/+$/g, "").replace(/^((?:id|en)\/roblox\/genre\/[a-z0-9-]+)\/\d+$/, "$1");
  return /^(id|en)(\/[a-z0-9-]+){0,4}$/.test(s) ? s : null;
}

// Halaman kode sebuah game dan halaman riwayatnya; sisanya ada di daftar (site: hitung-hal.json).
const HAL_GAME = /^(?:id|en)\/((?:game|roblox)\/[a-z0-9-]+)(?:\/(?:riwayat|changelog))?$/;
/** Pemeriksa alamat: (alamat dari browser) → alamat rapi yang benar-benar ada, atau null. */
export const jalurSah = ({ game, hal }) => (p) => {
  const s = rapikanJalur(p);
  return s && (hal.has(s) || game.has(HAL_GAME.exec(s)?.[1])) ? s : null;
};

const utuh = (v, maks) => (Number.isInteger(v) && v >= 0 && v <= maks ? v : null);
/**
 * Kiriman [alamat, asli, baca, g50, g90, detik, hp] → { h, nilai } atau null bila tak sah.
 * Isinya TAMBAHAN sejak kiriman sebelumnya: orang yang pindah tab lalu kembali mengirim lagi.
 */
export function saringHalaman(x, sah) {
  if (!Array.isArray(x) || x.length !== KOLOM.length + 1) return null;
  const h = sah?.(x[0]);
  const nilai = x.slice(1).map((v, i) => utuh(v, KOLOM[i] === "detik" ? MAKS_DETIK : 1));
  return h && !nilai.includes(null) && nilai.some(Boolean) ? { h, nilai } : null;
}

/** Baris yang benar-benar tertulis menurut D1; di tes (node:sqlite) tak ada, pakai dugaan. */
export const barisTulis = (r, dugaan = 1) => Number(r?.meta?.rows_written ?? dugaan);

/** Tambahkan satu kunjungan halaman. @returns baris yang tertulis */
export async function catatHalaman(db, { h, nilai }, now = Date.now(), bobot = 1) {
  const r = await db
    .prepare(
      `INSERT INTO halaman (hari, h, ${KOLOM.join(", ")}) VALUES (?, ?, ${KOLOM.map(() => "?").join(", ")})
         ON CONFLICT (hari, h) DO UPDATE SET ${KOLOM.map((k) => `${k} = ${k} + excluded.${k}`).join(", ")}`,
    )
    .bind(hariWIB(now), h, ...nilai.map((v) => v * bobot))
    .run();
  return barisTulis(r);
}

// ---------- Rem harian ----------
export const BATAS = { hemat: 40_000, rinci: 65_000, semua: 85_000 }; // baris tertulis hari ini (UTC)
export const HEMAT = 5;
const CUPLIK = 10; // penghitungnya sendiri cuma ditulis 1 dari 10 kiriman

/** Berapa kali lipat rincian kiriman ini dihitung; 0 = tak dicatat. */
export const bobotRinci = (tulis, acak = Math.random) => (tulis >= BATAS.rinci ? 0 : tulis < BATAS.hemat ? 1 : acak() < 1 / HEMAT ? HEMAT : 0);

const hariUTC = (now) => new Date(now).toISOString().slice(0, 10);
const ingat = new WeakMap(); // per isolate: { hari, at, n }
/** Taksiran baris yang sudah ditulis hari ini (UTC, mengikuti reset jatah D1). Diingat semenit. */
export async function bacaTulis(db, now = Date.now()) {
  const m = ingat.get(db), hari = hariUTC(now);
  if (m?.hari === hari && now - m.at < 60e3) return m.n;
  const n = Number((await db.prepare(`SELECT n FROM hitung WHERE hari = ? AND jenis = 'tulis' AND kunci = 'd1'`).bind(hari).first())?.n ?? 0);
  ingat.set(db, { hari, at: now, n });
  return n;
}
export async function tambahTulis(db, baris, now = Date.now(), acak = Math.random) {
  if (!baris || acak() >= 1 / CUPLIK) return;
  await db
    .prepare(`INSERT INTO hitung (hari, jenis, kunci, n) VALUES (?, 'tulis', 'd1', ?) ON CONFLICT (hari, jenis, kunci) DO UPDATE SET n = n + excluded.n`)
    .bind(hariUTC(now), baris * CUPLIK + 1)
    .run();
}
