// Penghitung anonim pemakaian situs (Des 2026) — pelengkap Cloudflare Web
// Analytics, yang hanya melihat HALAMAN mana yang dibuka, bukan apa yang terjadi
// di dalamnya. Empat hal yang ingin diketahui pemilik situs:
//   cari-kosong  pencarian Cari Cepat yang TAK menemukan apa pun (teks yang
//                diketik, dirapikan, ≤40 huruf) → game/kode yang dicari orang
//                tapi belum ada di situs
//   cari-klik    hasil Cari Cepat yang diklik ("roblox/blox-fruits", atau
//                "kode:roblox/blox-fruits" bila yang diklik hasil kode)
//   beranda      tautan beranda yang diklik, per bagian: "trend>roblox/fisch",
//                "baru>game/genshin-impact", "hero>kode-redeem", "nav>berita"…
//   salin        tombol SALIN per game ("roblox/fisch"; "semua:…" = SALIN SEMUA;
//                "komunitas:…" = kode laporan komunitas)
//
// SENGAJA anonim total, sama dengan app-hitung-core.mjs: hanya angka per hari
// per kunci. Tanpa ID perangkat, tanpa IP (bahkan hash), tanpa cookie — tak
// bisa dipakai menelusuri siapa pun. Lihat halaman Privasi.
//
// Karena tanpa identitas tak ada batas per orang; yang dijaga adalah UKURAN
// tabel: kunci baru per jenis per hari dibatasi (kunci lama tetap bertambah),
// dan satu kiriman maksimal MAKS_EVENT kejadian. Spam paling banter memenuhi
// jatah kunci satu hari, tak bisa membengkakkan database.
//
// Murni: dipakai functions/api/hitung.js (D1) dan dites di Node
// (worker/test/hitung-core.test.mjs).
//
// Kueri (Cloudflare → D1 → kodegg-vote → Console):
//   SELECT kunci, SUM(n) n FROM hitung WHERE jenis = 'cari-kosong' AND hari >= date('now','-14 days') GROUP BY kunci ORDER BY n DESC LIMIT 50;
//   SELECT kunci, SUM(n) n FROM hitung WHERE jenis = 'beranda' AND hari >= date('now','-14 days') GROUP BY kunci ORDER BY n DESC LIMIT 50;
//   SELECT kunci, SUM(n) n FROM hitung WHERE jenis = 'salin' AND hari >= date('now','-14 days') GROUP BY kunci ORDER BY n DESC LIMIT 50;
//   SELECT hari, jenis, SUM(n) n, COUNT(*) kunci FROM hitung GROUP BY hari, jenis ORDER BY hari DESC LIMIT 60;

import { hariWIB } from "./app-hitung-core.mjs";
export { hariWIB };

const PATH = "(game|roblox)\\/[a-z0-9-]{1,80}";
/** Pola kunci per jenis. cari-kosong sudah dirapikan (rapikanCari) sebelum dicocokkan. */
export const POLA = {
  "cari-kosong": /^[\p{L}\p{N}][\p{L}\p{N} :'.!&+_-]{1,39}$/u,
  "cari-klik": new RegExp(`^(kode:)?${PATH}$`),
  beranda: /^[a-z0-9-]{1,20}>[a-z0-9:/._-]{1,100}$/,
  salin: new RegExp(`^((semua|komunitas):)?${PATH}$`),
};
export const JENIS = Object.keys(POLA);
export const MAKS_EVENT = 20; // kejadian per kiriman
export const MAKS_KUNCI = 1000; // kunci BARU per jenis per hari

export const SKEMA = [
  `CREATE TABLE IF NOT EXISTS hitung (
     hari TEXT NOT NULL, jenis TEXT NOT NULL, kunci TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0,
     PRIMARY KEY (hari, jenis, kunci))`,
];

/** Teks pencarian → huruf kecil, spasi rapi, ≤40 karakter. */
export const rapikanCari = (s) =>
  typeof s === "string" ? s.normalize("NFKC").toLowerCase().trim().replace(/\s+/g, " ").slice(0, 40).trim() : s;

/**
 * Saring kiriman [[jenis, kunci], …] → Map "jenis\u0000kunci" → jumlah.
 * Kejadian tak sah dibuang diam-diam (yang sah tetap dihitung); null bila
 * bentuk kirimannya sendiri salah.
 */
export function saring(e) {
  if (!Array.isArray(e) || e.length === 0 || e.length > MAKS_EVENT) return null;
  const out = new Map();
  for (const x of e) {
    if (!Array.isArray(x) || x.length !== 2) continue;
    const [j, k0] = x;
    if (!JENIS.includes(j) || typeof k0 !== "string") continue;
    const k = j === "cari-kosong" ? rapikanCari(k0) : k0;
    if (!POLA[j].test(k)) continue;
    const kunci = `${j}\u0000${k}`;
    out.set(kunci, (out.get(kunci) ?? 0) + 1);
  }
  return out;
}

const siap = new WeakMap();
export async function pastikanSkema(db) {
  if (!siap.has(db))
    siap.set(
      db,
      (async () => {
        for (const s of SKEMA) await db.prepare(s).run();
      })().catch((e) => {
        siap.delete(db);
        throw e;
      }),
    );
  return siap.get(db);
}

const berubah = (r) => Number(r?.meta?.changes ?? r?.changes ?? 0); // D1 vs node:sqlite

/** Tambahkan hasil saring() ke hitungan hari ini (WIB). @returns jumlah kejadian tercatat */
export async function catat(db, peta, now = Date.now()) {
  const hari = hariWIB(now);
  let n = 0;
  for (const [kunci, tambah] of peta) {
    const [j, k] = kunci.split("\u0000");
    const u = await db.prepare(`UPDATE hitung SET n = n + ? WHERE hari = ? AND jenis = ? AND kunci = ?`).bind(tambah, hari, j, k).run();
    if (berubah(u)) {
      n += tambah;
      continue;
    }
    // Kunci baru: hanya bila jatah kunci jenis ini hari ini belum habis.
    // ON CONFLICT menampung balapan dua permintaan yang sama-sama membuatnya.
    const i = await db
      .prepare(
        `INSERT INTO hitung (hari, jenis, kunci, n)
           SELECT ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM hitung WHERE hari = ? AND jenis = ?) < ?
           ON CONFLICT (hari, jenis, kunci) DO UPDATE SET n = n + excluded.n`,
      )
      .bind(hari, j, k, tambah, hari, j, MAKS_KUNCI)
      .run();
    if (berubah(i)) n += tambah;
  }
  return n;
}
