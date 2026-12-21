// Kode resmi yang HILANG dari halaman sumber (arsip "hilang"): apakah hilangnya bukti bahwa kodenya mati?
//
// Biasanya ya: diumumkan 29 Nov, lalu lenyap dari halaman sumber sesudahnya. Dua hal membuatnya bukan bukti (21 Des 2026):
//  1. Kodenya TERLIHAT masih tercantum di daftar aktif resmi SESUDAH hilang (`masihAktif` di pengumuman-manual.mjs).
//  2. Hilangnya MASSAL: Roblox Den kadang menyajikan halaman yang lebih tua ke bot, sehingga ratusan kode dari puluhan game
//     lenyap dalam satu jalan (14 Des 17:03 UTC: 180 kode, 55 game). Tujuh hari kemudian masa tenggangnya habis bersamaan dan
//     11 kode resmi yang umurnya di bawah 30 hari ikut tersembunyi. Kode begini tampil dengan CEK DULU, bukan disembunyikan.
//
// Ambangnya diukur dari semua hilang yang pernah tercatat: yang massal 45 sampai 180 kode di 12 sampai 55 game sekali jalan,
// sesudah itu langsung turun ke 19 kode di 6 game.
export const MASSAL_KODE = 40;
export const MASSAL_GAME = 10;

const waktu = (c) => c.hilangSejak ?? c.expiredAt ?? null;

/** Waktu (persis, satu per jalan bot) saat hilangnya massal. `daftar` = arsip "hilang" + kode aktif yang masih dalam masa tenggang. */
export function hilangMassal(daftar) {
  const per = new Map();
  for (const c of daftar) {
    const w = waktu(c);
    if (!w) continue;
    const x = per.get(w) ?? { kode: 0, game: new Set() };
    x.kode++;
    x.game.add(c.game);
    per.set(w, x);
  }
  return new Set([...per].filter(([, x]) => x.kode >= MASSAL_KODE && x.game.size >= MASSAL_GAME).map(([w]) => w));
}

/**
 * Nasib kode Discord resmi yang tercatat hilang: "tampil", "ragu" (tampil dengan CEK DULU), atau "mati" (tetap di arsip).
 * @param {{date?: string, masihAktifPada?: string}} k  pengumuman resminya
 * @param {object|undefined} arsip  entri arsip "hilang" kode itu; undefined = tak pernah hilang
 * @param {Set<string>} massal  hasil hilangMassal()
 */
export function nasibHilang(k, arsip, massal) {
  if (!arsip) return "tampil";
  const w = waktu(arsip), hilang = Date.parse(w ?? "") || 0;
  const sesudah = (t) => (Date.parse(t ?? "") || 0) > hilang;
  if (sesudah(k.date) || sesudah(k.masihAktifPada)) return "tampil"; // diumumkan ulang, atau terlihat masih aktif sesudahnya
  return massal.has(w) ? "ragu" : "mati";
}
