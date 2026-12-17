// "Lapor kode baru" — fase 2 fitur komunitas (Des 2026). Logika murni, dipakai
// functions/api/laporan.js (D1) dan dites di Node (worker/test/laporan-core.test.mjs).
//
// Prinsipnya sama dengan suara (vote-core.mjs): TANPA teks bebas. Pengunjung
// hanya mengetik KODE (format ketat, tanpa garis miring & akhiran domain → tak
// bisa berisi tautan; lihat sahKodeLapor) untuk game halaman yang sedang dibuka. Kode laporan TIDAK
// langsung tampil; ia muncul di bagian "Dilaporkan komunitas · belum
// terverifikasi" hanya bila cukup banyak perangkat & jaringan berbeda
// melaporkannya, dan hilang sendiri bila yang bilang gagal dominan. Begitu
// sumber kita menemukannya, ia jadi kode aktif biasa dan keluar dari daftar ini.

export const JENDELA_MS = 14 * 864e5; // laporan yang dihitung: 14 hari terakhir
export const MIN_PERANGKAT = 3; // ambang tampil: ≥3 perangkat berbeda yang bilang berhasil…
export const MIN_JARINGAN = 2; // …dari ≥2 jaringan (IP-hash) berbeda
export const BATAS_PER_JAM = 10; // laporan per IP-hash per jam
export const MAKS_TAMPIL = 20;

export const SKEMA = [
  `CREATE TABLE IF NOT EXISTS laporan (
     g TEXT NOT NULL, c TEXT NOT NULL, dev TEXT NOT NULL, ip TEXT NOT NULL,
     v INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (g, c, dev))`,
  `CREATE INDEX IF NOT EXISTS laporan_g_at ON laporan (g, at)`,
  `CREATE INDEX IF NOT EXISTS laporan_ip_at ON laporan (ip, at)`,
];

/** Kunci game = path halaman tanpa bahasa ("game/genshin-impact", "roblox/blox-fruits"). */
export const sahGame = (g) => typeof g === "string" && /^(game|roblox)\/[a-z0-9-]{1,80}$/.test(g);
// Format kode laporan, dicocokkan dengan SEMUA kode yang pernah kita catat
// (aktif + arsip, Des 2026):
//  - mobile (2.885 kode unik): hanya huruf/angka/_, panjang 4–26 → aturan
//    4–30 karakter A-Z 0-9 _ ! - menampung 100%.
//  - Roblox (38.300 kode unik): ada spasi ("TAX REFUND"), titik ("patch1.0",
//    "UPDATE 2.3"), 2 huruf ("HI"), sampai 40 karakter → spasi tunggal & titik
//    diizinkan, 2–40 karakter (menampung 100%).
// Garis miring tak pernah muncul → ditolak (tak bisa jadi tautan). Titik
// diizinkan di Roblox, tapi akhiran domain (.com/.io/.ly/…) ditolak supaya tak
// bisa dipakai memajang alamat situs; dari 38.300 kode hanya "fidgetspinner.io"
// yang kena.
const POLA_MOBILE = /^[A-Za-z0-9_!-]{4,30}$/;
const POLA_ROBLOX = /^(?=.{2,60}$)[A-Za-z0-9_!.-]+(?: [A-Za-z0-9_!.-]+)*$/; // maks 60 = KODE_MAKS
const DOMAIN =
  /\.(com|net|org|io|gg|ly|xyz|id|me|co|link|site|top|vip|club|app|bet|info|biz|tk|ml|ga|cf|ru|cn|tv|cc|pw|live|online|store|shop|fun|win|asia|to|ws|my|sg|ph|th|vn|in|us|uk|de|su|lol|pro|one|click|page|dev|bio|icu|sbs|cfd|buzz|monster|casino|games?)(?![A-Za-z])/i;
/** Rapikan spasi (trim + spasi ganda jadi tunggal) sebelum divalidasi. */
export const rapikanKode = (c) => (typeof c === "string" ? c.trim().replace(/\s+/g, " ") : c);
/** Kode laporan sah untuk game ini? (aturan Roblox lebih longgar, lihat di atas) */
export const sahKodeLapor = (c, g = "game/") =>
  typeof c === "string" && (String(g).startsWith("roblox/") ? POLA_ROBLOX.test(c) && !DOMAIN.test(c) : POLA_MOBILE.test(c));
export const sahDev = (d) => typeof d === "string" && /^[0-9a-f-]{32,40}$/i.test(d);

// Pola yang tak boleh ada di kode laporan: judi (aturan CLAUDE.md — situs bersih
// dari judol) dan kata kasar. Tak peka huruf, dicocokkan di mana saja dalam kode.
// Diuji terhadap 41 ribu kode asli: "slot" polos dipakai kode Roblox sungguhan
// (FREESLOT, moreslots2 = slot inventori), begitu juga JUDICATOR, "a scattered
// code", CRUSADERSHIT, FreeSlot20kLikes — jadi polanya dibuat spesifik. Yang
// masih kena hanya 2 kode bertema kasino ("CASINO", "Casino_enjoyer"); harga
// yang pantas.
// Penyaring ini hanya untuk LAPORAN komunitas; kode dari sumber tak tersentuh.
const TERLARANG = [
  /judol|gacor|togel|maxwin|sbobet|bandarq|pragmatic|casino|kasino|taruhan/,
  /judi(?!cat)/, // judi, judionline — bukan JUDICATOR
  /slot ?(\d{2,}(?![\dk])|gacor|online|dana|pulsa|resmi|demo|zeus|thailand|server|vip)/, // slot88, slot gacor — bukan FREESLOT / FreeSlot20kLikes
  /scatter(?!ed)/,
  /anjing|bangsat|kontol|memek|ngentot|goblok|tolol|pepek|jembut|bajingan|fuck|bitch|porn|nigg/,
];
export const kodeTerlarang = (c) => {
  const x = String(c).toLowerCase();
  return TERLARANG.some((re) => re.test(x));
};

// Kode mobile tak peka huruf di hampir semua game (HoYoverse dkk.), jadi
// "gs73xanlrt" = GS73XANLRT yang sudah aktif. Roblox peka huruf → cocok persis.
const kecil = new WeakMap();
export function sudahAktif(aktif, g, c) {
  if (!aktif) return false;
  if (aktif.has(`${g}|${c}`)) return true;
  if (!String(g).startsWith("game/")) return false;
  if (!kecil.has(aktif)) kecil.set(aktif, new Set([...aktif].map((k) => k.toLowerCase())));
  return kecil.get(aktif).has(`${g}|${c}`.toLowerCase());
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

/**
 * Simpan laporan / konfirmasi. v: 1 berhasil (lapor/konfirmasi), -1 gagal, 0 cabut.
 * @param {{aktif?: Set<string>, game?: Set<string>, now?: number}} opsi
 *   aktif = "game/slug|KODE" kode aktif (ditolak 409: sudah ada di situs);
 *   game  = path game yang sah (ditolak 404 bila tak dikenal).
 */
export async function lapor(db, { g, c, v, dev, ip }, { aktif = null, game = null, now = Date.now() } = {}) {
  if (!sahGame(g) || !sahDev(dev) || ![1, -1, 0].includes(v)) return { status: 400, pesan: "input tidak sah" };
  c = rapikanKode(c);
  if (!sahKodeLapor(c, g)) return { status: 400, pesan: "format kode tidak sah" };
  if (kodeTerlarang(c)) return { status: 422, pesan: "kode ditolak" };
  if (game && !game.has(g)) return { status: 404, pesan: "game tidak dikenal" };
  if (sudahAktif(aktif, g, c)) return { status: 409, pesan: "kode ini sudah ada di daftar aktif" };
  const { n } = (await db.prepare(`SELECT COUNT(*) AS n FROM laporan WHERE ip = ? AND at > ?`).bind(ip, now - 3600e3).first()) ?? { n: 0 };
  if (Number(n) >= BATAS_PER_JAM) return { status: 429, pesan: "terlalu banyak laporan, coba lagi nanti" };
  if (v === 0) await db.prepare(`DELETE FROM laporan WHERE g = ? AND c = ? AND dev = ?`).bind(g, c, dev).run();
  else
    await db
      .prepare(
        `INSERT INTO laporan (g, c, dev, ip, v, at) VALUES (?, ?, ?, ?, ?, ?)
           ON CONFLICT (g, c, dev) DO UPDATE SET v = excluded.v, at = excluded.at, ip = excluded.ip`,
      )
      .bind(g, c, dev, ip, v, now)
      .run();
  return { status: 200, pesan: "ok" };
}

/**
 * Kode komunitas yang LAYAK tampil untuk satu game:
 * ≥MIN_PERANGKAT perangkat & ≥MIN_JARINGAN jaringan bilang berhasil (14 hari),
 * yang bilang gagal tak dominan, dan belum ada di daftar aktif situs.
 * @returns {{c:string, berhasil:number, gagal:number, terakhir:number}[]}
 */
export async function daftarKomunitas(db, g, { aktif = null, now = Date.now() } = {}) {
  const { results } = await db
    .prepare(
      `SELECT c,
              SUM(CASE WHEN v = 1 THEN 1 ELSE 0 END) AS berhasil,
              SUM(CASE WHEN v = -1 THEN 1 ELSE 0 END) AS gagal,
              COUNT(DISTINCT CASE WHEN v = 1 THEN ip END) AS jaringan,
              MAX(CASE WHEN v = 1 THEN at END) AS terakhir
         FROM laporan WHERE g = ? AND at > ? GROUP BY c`,
    )
    .bind(g, now - JENDELA_MS)
    .all();
  return (results ?? [])
    .map((r) => ({ c: r.c, berhasil: Number(r.berhasil) || 0, gagal: Number(r.gagal) || 0, jaringan: Number(r.jaringan) || 0, terakhir: Number(r.terakhir) || 0 }))
    .filter((r) => r.berhasil >= MIN_PERANGKAT && r.jaringan >= MIN_JARINGAN)
    .filter((r) => !(r.gagal >= MIN_PERANGKAT && r.gagal >= r.berhasil))
    .filter((r) => !sudahAktif(aktif, g, r.c))
    .sort((a, b) => b.berhasil - a.berhasil || b.terakhir - a.terakhir)
    .slice(0, MAKS_TAMPIL)
    .map(({ jaringan, ...r }) => r);
}

/** Set path game yang sah dari indeks Cari Cepat ("game/slug", "roblox/slug"). */
export const gameSah = (indeksGame) => new Set((indeksGame?.g ?? []).map((x) => String(x.s ?? "").replace(/\/$/, "")).filter(Boolean));
