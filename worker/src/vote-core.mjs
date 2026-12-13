// "Kode ini jalan?" — logika suara pengunjung (Des 2026, fase 1).
//
// Murni & tanpa dependensi: dipakai Cloudflare Pages Function
// (functions/api/vote.js, database D1) dan dites di Node lewat node:sqlite
// (worker/test/vote-core.test.mjs). D1 & adaptornya sama-sama memakai
// prepare(sql).bind(...).run()/all()/first().
//
// Sengaja TANPA teks bebas: pengunjung hanya menekan ✓ (jalan) / ✕ (gagal)
// pada kode yang SUDAH tampil di situs — tak ada yang perlu dimoderasi. Suara
// hanya menjadi label ("dikonfirmasi N pemain", "banyak yang bilang gagal");
// tak ada kode yang diarsipkan/ditambahkan karenanya di fase ini.
//
// Privasi: perangkat = UUID acak dari localStorage pengunjung; IP TIDAK
// disimpan mentah — hanya hash SHA-256 bergaram, dipakai untuk batas per jam.

export const JENDELA_MS = 7 * 864e5; // hitungan yang ditampilkan: 7 hari terakhir
export const BATAS_PER_JAM = 40; // suara per IP-hash per jam (cukup untuk orang, tidak untuk bot)
// "Banyak yang bilang gagal": minimal 3 suara gagal DAN gagal > 2× jalan.
export const GAGAL_MIN = 3;

export const SKEMA = [
  `CREATE TABLE IF NOT EXISTS vote (
     g TEXT NOT NULL, c TEXT NOT NULL, dev TEXT NOT NULL, ip TEXT NOT NULL,
     v INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (g, c, dev))`,
  `CREATE INDEX IF NOT EXISTS vote_g_at ON vote (g, at)`,
  `CREATE INDEX IF NOT EXISTS vote_ip_at ON vote (ip, at)`,
];

/** Kunci game = path halaman tanpa bahasa: "game/genshin-impact", "roblox/blox-fruits". */
export const sahGame = (g) => typeof g === "string" && /^(game|roblox)\/[a-z0-9-]{1,80}$/.test(g);
/** Kode: karakter cetak tanpa spasi (kode Roblox memakai "!"), 2–40 karakter. */
export const sahKode = (c) => typeof c === "string" && /^[\x21-\x7e]{2,40}$/.test(c);
/** Perangkat: UUID dari crypto.randomUUID() di browser. */
export const sahDev = (d) => typeof d === "string" && /^[0-9a-f-]{32,40}$/i.test(d);

/** Gabungkan indeks Cari Cepat → Set "game/slug|KODE" untuk kode AKTIF. */
export function kodeAktif(indeksGame, indeksKode) {
  const path = (indeksGame?.g ?? []).map((x) => String(x.s ?? "").replace(/\/$/, ""));
  const set = new Set();
  for (const [c, gi, on] of indeksKode?.k ?? []) if (on && path[gi]) set.add(`${path[gi]}|${c}`);
  return set;
}

// Memo per objek database (binding D1 hidup selama isolate) — tabel dibuat
// sekali per isolate, bukan tiap permintaan. Idempoten (IF NOT EXISTS).
const skemaSiap = new WeakMap();
/** Buat tabel bila belum ada. */
export async function pastikanSkema(db) {
  if (!skemaSiap.has(db)) {
    skemaSiap.set(
      db,
      (async () => {
        for (const s of SKEMA) await db.prepare(s).run();
      })().catch((e) => {
        skemaSiap.delete(db);
        throw e;
      }),
    );
  }
  return skemaSiap.get(db);
}

/** Hitungan per kode untuk satu game: { KODE: [jalan, gagal] } (7 hari). */
export async function hitung(db, g, now = Date.now()) {
  const { results } = await db
    .prepare(
      `SELECT c, SUM(CASE WHEN v = 1 THEN 1 ELSE 0 END) AS up, SUM(CASE WHEN v = -1 THEN 1 ELSE 0 END) AS down
         FROM vote WHERE g = ? AND at > ? GROUP BY c`,
    )
    .bind(g, now - JENDELA_MS)
    .all();
  const out = {};
  for (const r of results ?? []) out[r.c] = [Number(r.up) || 0, Number(r.down) || 0];
  return out;
}

/**
 * Simpan / ubah / cabut suara. v: 1 jalan, -1 gagal, 0 cabut.
 * @returns {{status:number, pesan:string}}
 */
export async function simpan(db, { g, c, v, dev, ip }, { aktif = null, now = Date.now() } = {}) {
  if (!sahGame(g) || !sahKode(c) || !sahDev(dev) || ![1, -1, 0].includes(v)) return { status: 400, pesan: "input tidak sah" };
  if (aktif && !aktif.has(`${g}|${c}`)) return { status: 404, pesan: "kode tidak aktif" };
  const { n } = (await db.prepare(`SELECT COUNT(*) AS n FROM vote WHERE ip = ? AND at > ?`).bind(ip, now - 3600e3).first()) ?? { n: 0 };
  if (Number(n) >= BATAS_PER_JAM) return { status: 429, pesan: "terlalu banyak suara, coba lagi nanti" };
  if (v === 0) {
    await db.prepare(`DELETE FROM vote WHERE g = ? AND c = ? AND dev = ?`).bind(g, c, dev).run();
  } else {
    await db
      .prepare(
        `INSERT INTO vote (g, c, dev, ip, v, at) VALUES (?, ?, ?, ?, ?, ?)
           ON CONFLICT (g, c, dev) DO UPDATE SET v = excluded.v, at = excluded.at, ip = excluded.ip`,
      )
      .bind(g, c, dev, ip, v, now)
      .run();
  }
  return { status: 200, pesan: "ok" };
}

/** Label untuk sepasang hitungan: "gagal" bila banyak yang bilang gagal. */
export const labelSuara = ([up, down] = [0, 0]) => (down >= GAGAL_MIN && down > up * 2 ? "gagal" : up > 0 ? "jalan" : null);
