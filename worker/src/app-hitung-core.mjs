// Penghitung pemakaian APLIKASI KodeGG (PWA yang dipasang ke layar utama), Des
// 2026. Google Search Console tak pernah melihat pembukaan lewat aplikasi (bukan
// dari hasil pencarian) dan Cloudflare Web Analytics tak membedakannya dari
// browser — jadi dihitung sendiri. Logika murni: dipakai functions/api/app.js
// (D1) dan dites di Node (worker/test/app-hitung.test.mjs).
//
// SENGAJA anonim total: hanya angka per hari per jenis. Tanpa ID perangkat,
// tanpa IP (bahkan hash), tanpa halaman — lihat halaman Privasi.
//   sesi     = aplikasi dibuka (sekali per jendela aplikasi)
//   pengguna = perangkat berbeda yang membuka aplikasi hari itu (penanda harian
//              disimpan di perangkat itu sendiri, bukan di server)
//   pasang   = aplikasi baru dipasang (event appinstalled; browser Chromium)

export const JENIS = ["sesi", "pengguna", "pasang"];

export const SKEMA = [
  `CREATE TABLE IF NOT EXISTS app_hitung (
     hari TEXT NOT NULL, jenis TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0,
     PRIMARY KEY (hari, jenis))`,
];

/** Tanggal WIB (UTC+7) — pembaca utama di Indonesia. */
export const hariWIB = (now = Date.now()) => new Date(now + 7 * 3600e3).toISOString().slice(0, 10);

/** Saring isi kiriman: hanya jenis yang dikenal, tanpa duplikat. null bila tak sah. */
export function sahJenis(j) {
  if (!Array.isArray(j) || j.length === 0 || j.length > JENIS.length) return null;
  const set = [...new Set(j)];
  return set.every((x) => JENIS.includes(x)) ? set : null;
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

/** Tambah 1 untuk tiap jenis pada hari ini (WIB). */
export async function catat(db, jenis, now = Date.now()) {
  const hari = hariWIB(now);
  for (const j of jenis)
    await db
      .prepare(`INSERT INTO app_hitung (hari, jenis, n) VALUES (?, ?, 1) ON CONFLICT (hari, jenis) DO UPDATE SET n = n + 1`)
      .bind(hari, j)
      .run();
  return hari;
}

/** Rekap N hari terakhir: [{hari, sesi, pengguna, pasang}] terbaru dulu (untuk tes & konsol). */
export async function rekap(db, hari = 30, now = Date.now()) {
  const sejak = hariWIB(now - (hari - 1) * 864e5);
  const { results } = await db
    .prepare(
      `SELECT hari,
              SUM(CASE WHEN jenis = 'sesi' THEN n ELSE 0 END) AS sesi,
              SUM(CASE WHEN jenis = 'pengguna' THEN n ELSE 0 END) AS pengguna,
              SUM(CASE WHEN jenis = 'pasang' THEN n ELSE 0 END) AS pasang
         FROM app_hitung WHERE hari >= ? GROUP BY hari ORDER BY hari DESC`,
    )
    .bind(sejak)
    .all();
  return (results ?? []).map((r) => ({ hari: r.hari, sesi: Number(r.sesi), pengguna: Number(r.pengguna), pasang: Number(r.pasang) }));
}
