// "Kode ini jalan?" — logika suara pengunjung (Des 2026, fase 1).
//
// Murni & tanpa dependensi: dipakai Cloudflare Pages Function
// (functions/api/vote.js, database D1) dan dites di Node lewat node:sqlite
// (worker/test/vote-core.test.mjs). D1 & adaptornya sama-sama memakai
// prepare(sql).bind(...).run()/all()/first().
//
// Sengaja TANPA teks bebas: pengunjung hanya menekan ✓ (jalan) / ✕ (gagal)
// pada kode yang SUDAH tampil di situs — tak ada yang perlu dimoderasi. Suara
// hanya menjadi label ("dikonfirmasi jalan oleh pemain 2 jam yang lalu", "3 dari 5
// pemain terakhir bilang gagal" — lihat statusSuara);
// tak ada kode yang diarsipkan/ditambahkan karenanya di fase ini.
//
// Privasi: perangkat = UUID acak dari localStorage pengunjung; IP TIDAK
// disimpan mentah — hanya hash SHA-256 bergaram, dipakai untuk batas per jam.

export const JENDELA_MS = 7 * 864e5; // hitungan yang ditampilkan: 7 hari terakhir
export const BATAS_PER_JAM = 40; // suara per IP-hash per jam (cukup untuk orang, tidak untuk bot)

// LABEL DARI SUARA TERBARU, BUKAN TOTAL (15 Des 2026). Aturan lama: "gagal"
// bila gagal ≥3 DAN gagal > 2× jalan, dihitung atas total 7 hari. Celahnya
// justru di kode paling ramai: kode yang dikonfirmasi 200 pemain lalu MATI
// baru berlabel gagal setelah >400 suara gagal — atau setelah suara jalannya
// menua keluar jendela 7 hari. Selama itu kode mati tampil paling meyakinkan.
// Sekarang yang dinilai hanya TERAKHIR_N suara terbaru: kode mati ketahuan
// setelah 3 pemain berturut-turut mencobanya, berapa pun sejarahnya, dan
// kalau ternyata masih jalan (mis. salah tekan), suara jalan berikutnya
// menggeser suara gagal keluar dari jendela — labelnya pulih sendiri.
export const TERAKHIR_N = 5; // jendela suara terbaru per kode
export const GAGAL_MIN = 3; // suara gagal minimal di antara TERAKHIR_N
// …dari minimal 2 jaringan (IP-hash) berbeda: satu orang dengan beberapa
// browser/perangkat di wifi yang sama tak bisa sendirian mencap kode mati.
export const JARINGAN_MIN = 2;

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
// Panjang maks = KODE_MAKS (discord-kode.mjs): 60. Tanpa < > (bukan kode, bentuk HTML).
export const sahKode = (c) => typeof c === "string" && /^[\x21-\x7e]{2,60}$/.test(c) && !/[<>]/.test(c);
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

/**
 * Ringkasan suara satu game (7 hari): hitungan per kode + label dari suara
 * TERBARU (lihat TERAKHIR_N). Satu kueri; satu baris per perangkat per kode
 * (suara yang diubah ikut maju ke posisi terbaru karena `at`-nya diperbarui).
 * @returns {{ counts: Record<string,[number,number]>, label: Record<string, object> }}
 */
// RINCIAN ✕ UNTUK KODE BERKUOTA (17 Des 2026). Bot (worker/baca-vote-kuota.mjs)
// mengarsipkan kode berkuota yang di-✕ dari ≥10 jaringan DAN ≥10 perangkat
// berbeda. Jendelanya lebih panjang dari label (umur kode berkuota s.d. 21 hari).
// Hanya ANGKA yang keluar — hash IP & UUID perangkat tetap di database.
export const JENDELA_RINCI_MS = 14 * 864e5;

export async function ringkas(db, g, now = Date.now()) {
  const { results } = await db
    .prepare(`SELECT c, v, ip, at FROM vote WHERE g = ? AND at > ? ORDER BY at DESC`)
    .bind(g, now - Math.max(JENDELA_MS, JENDELA_RINCI_MS))
    .all();
  const per = new Map();
  for (const r of results ?? []) {
    if (!per.has(r.c)) per.set(r.c, []);
    per.get(r.c).push({ v: Number(r.v), ip: r.ip, at: Number(r.at) });
  }
  const counts = {};
  const label = {};
  const rinci = {};
  for (const [c, semua] of per) {
    // Hitungan & label tetap atas jendela 7 hari, seperti sebelumnya.
    const list = semua.filter((x) => x.at > now - JENDELA_MS);
    if (list.length) {
      counts[c] = [list.filter((x) => x.v === 1).length, list.filter((x) => x.v === -1).length];
      const st = statusSuara(list);
      if (st) label[c] = st;
    }
    const r14 = semua.filter((x) => x.at > now - JENDELA_RINCI_MS);
    const gagal = r14.filter((x) => x.v === -1);
    // Satu baris = satu perangkat (kunci tabel g, c, dev) → jumlah baris = perangkat.
    if (gagal.length) rinci[c] = [gagal.length, new Set(gagal.map((x) => x.ip)).size, r14.filter((x) => x.v === 1).length];
  }
  return { counts, label, rinci };
}

/**
 * Kode yang di-✕ banyak pemain di SELURUH situs (14 hari): [[g, kode, perangkat ✕,
 * jaringan ✕, perangkat ✓]]. Satu kueri untuk bot, pengganti ratusan permintaan per
 * halaman. Hanya angka; hash IP & UUID tetap di database.
 */
export async function gagalMassal(db, { perangkat = 10, jaringan = 10 } = {}, now = Date.now()) {
  const { results } = await db
    .prepare(
      `SELECT g, c, SUM(v = -1) AS x, COUNT(DISTINCT CASE WHEN v = -1 THEN ip END) AS j, SUM(v = 1) AS ok
         FROM vote WHERE at > ? GROUP BY g, c HAVING x >= ? AND j >= ? ORDER BY x DESC LIMIT 500`,
    )
    .bind(now - JENDELA_RINCI_MS, perangkat, jaringan)
    .all();
  return (results ?? []).map((r) => [r.g, r.c, Number(r.x), Number(r.j), Number(r.ok)]);
}

/** Hitungan per kode untuk satu game: { KODE: [jalan, gagal] } (7 hari). */
export const hitung = async (db, g, now = Date.now()) => (await ringkas(db, g, now)).counts;

/**
 * Label satu kode dari daftar suaranya, TERBARU DULU ({v, ip, at}).
 *   { s: "gagal", n, dari } — ≥GAGAL_MIN dari TERAKHIR_N suara terakhir gagal,
 *                             dari ≥JARINGAN_MIN jaringan berbeda
 *   { s: "jalan", t }       — kapan terakhir dikonfirmasi jalan (ms)
 *   null                    — belum ada yang bilang jalan & belum cukup gagal
 */
export function statusSuara(list) {
  const akhir = list.slice(0, TERAKHIR_N);
  const gagal = akhir.filter((x) => x.v === -1);
  if (gagal.length >= GAGAL_MIN && new Set(gagal.map((x) => x.ip)).size >= JARINGAN_MIN) {
    return { s: "gagal", n: gagal.length, dari: akhir.length };
  }
  // "Dikonfirmasi jalan" hanya kalau suara TERBARU memang ✓. Dulu cukup satu ✓
  // di mana pun dalam riwayat, jadi kartu menulis "dikonfirmasi jalan oleh
  // pemain …" walau dua suara terbaru ✕ (audit, 16 Des 2026). Kalau suara
  // terbaru ✕ tapi belum cukup untuk label "gagal", kartu tak mengklaim apa pun.
  if (list[0]?.v !== 1) return null;
  return { s: "jalan", t: list[0].at };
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
