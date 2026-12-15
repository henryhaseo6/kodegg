// Catatan internal SEMUA kontribusi komunitas (15 Des 2026) — append-only.
//
// Kenapa terpisah dari tabel `vote` & `laporan`: keduanya menyimpan KEADAAN
// TERAKHIR per perangkat — suara yang diganti menimpa yang lama, yang dicabut
// DIHAPUS. Itu cukup untuk menampilkan hitungan, tapi tidak untuk dua rencana:
//   1. menilai mutu kontributor (leaderboard kelak): perlu tahu apa yang
//      seseorang tekan dan kapan, termasuk yang kemudian ia ubah/cabut;
//   2. fitur akun kelak: kontribusi dari browser sebelum punya akun harus bisa
//      dipindah ke akunnya. Kuncinya ID perangkat — UUID acak yang dibuat
//      browser (localStorage "kodegg:dev", lihat site/src/lib/komunitas.ts) dan
//      sudah ikut di setiap suara/laporan. Akun cukup "mengklaim" UUID itu, dan
//      seluruh riwayat di bawah ini ikut.
//
// Tak pernah ditampilkan ke publik dan tak pernah dihapus otomatis (lihat
// halaman Privasi). IP tetap hanya sidik ber-hash (cf-bersama.mjs).
//
// Murni & tanpa dependensi selain skema dua tabel sumbernya: dipakai Pages
// Functions (D1) dan dites di Node (worker/test/riwayat-core.test.mjs).
//
// Kueri internal (Cloudflare → D1 → kodegg-vote → Console), contoh:
//   -- kontributor teraktif
//   SELECT substr(dev,1,8) dev, COUNT(*) aksi, SUM(jenis='vote') vote, SUM(jenis='lapor') lapor,
//          COUNT(DISTINCT g) game, date(MIN(at)/1000,'unixepoch') awal, date(MAX(at)/1000,'unixepoch') akhir
//     FROM riwayat GROUP BY dev ORDER BY aksi DESC LIMIT 30;
//   -- kegiatan harian (WIB)
//   SELECT date(at/1000,'unixepoch','+7 hours') hari, jenis, COUNT(*) n, COUNT(DISTINCT dev) perangkat
//     FROM riwayat GROUP BY 1, 2 ORDER BY 1 DESC LIMIT 60;
//   -- semua jejak satu perangkat (mis. untuk dipindah ke akun)
//   SELECT * FROM riwayat WHERE dev = '<uuid>' ORDER BY at;

import { SKEMA as SKEMA_VOTE } from "./vote-core.mjs";
import { SKEMA as SKEMA_LAPOR } from "./laporan-core.mjs";

export const JENIS = ["vote", "lapor"];

export const SKEMA = [
  `CREATE TABLE IF NOT EXISTS riwayat (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     jenis TEXT NOT NULL, g TEXT NOT NULL, c TEXT NOT NULL,
     dev TEXT NOT NULL, ip TEXT NOT NULL, v INTEGER NOT NULL, at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS riwayat_dev ON riwayat (dev, at)`,
  `CREATE INDEX IF NOT EXISTS riwayat_gc ON riwayat (g, c, at)`,
];

// ISI AWAL: kontribusi sebelum catatan ini ada (13–15 Des 2026) hanya hidup di
// tabel keadaan-terakhir. Disalin SEKALI, dalam SATU pernyataan supaya atomik:
// hanya jalan selagi `riwayat` masih kosong, jadi aman dipanggil berulang dan
// dari banyak isolate sekaligus. Harus jalan SEBELUM tulisan pertama — kalau
// tidak, suara yang baru disimpan ikut tersalin lalu tercatat lagi (dobel).
const ISI_AWAL = `INSERT INTO riwayat (jenis, g, c, dev, ip, v, at)
  SELECT jenis, g, c, dev, ip, v, at FROM (
    SELECT 'vote' AS jenis, g, c, dev, ip, v, at FROM vote
    UNION ALL
    SELECT 'lapor' AS jenis, g, c, dev, ip, v, at FROM laporan
  ) WHERE NOT EXISTS (SELECT 1 FROM riwayat) ORDER BY at`;

const siap = new WeakMap();
/** Buat tabel riwayat (+ dua tabel sumbernya) dan isi awal bila masih kosong. */
export async function pastikanRiwayat(db) {
  if (!siap.has(db)) {
    siap.set(
      db,
      (async () => {
        for (const s of [...SKEMA_VOTE, ...SKEMA_LAPOR, ...SKEMA]) await db.prepare(s).run();
        await db.prepare(ISI_AWAL).run();
      })().catch((e) => {
        siap.delete(db);
        throw e;
      }),
    );
  }
  return siap.get(db);
}

/** Catat satu kontribusi yang DITERIMA server (v: 1 jalan/lapor, -1 gagal, 0 cabut). */
export async function catat(db, jenis, { g, c, v, dev, ip }, now = Date.now()) {
  if (!JENIS.includes(jenis)) throw new Error(`jenis riwayat tak dikenal: ${jenis}`);
  await db
    .prepare(`INSERT INTO riwayat (jenis, g, c, dev, ip, v, at) VALUES (?, ?, ?, ?, ?, ?, ?)`)
    .bind(jenis, g, c, dev, ip, v, now)
    .run();
}
