// Kode Roblox yang DICABUT developernya sendiri dari deskripsi resmi gamenya (25 Des 2026).
//
// Banyak developer menulis satu kode "likes" di deskripsi, lalu MENGGANTINYA dengan yang baru: Draw to Score menulis 2KLIKES,
// 22 Des diganti 2.5KLIKES, 23 Des diganti 3KLIKES, dan Roblox Den ikut mencabut yang lama. Bot kita tetap memajang ketiganya
// 7 hari dengan CEK DULU (tenggang "hilang", archive.mjs), jadi pemain melihat 4 kode meragukan di samping 2 kode yang jalan.
//
// Dua tanda yang tak saling bergantung (dicabut developer DAN hilang dari semua pelacak) memendekkan tenggangnya menjadi
// 12 jam. Salah satu saja tidak cukup: 25 Des ada 60 kode yang dicabut dari deskripsi tapi masih tercatat aktif di pelacak
// (developer cuma menonjolkan kode terbarunya). Diukur hari itu pada 18 kode yang punya kedua tanda: dari 11 yang juga
// dinilai pemain di bloxarchive.com, 10 mati atau diragukan di sana, 1 masih dicatat jalan. Kodenya diarsipkan, bukan dihapus,
// dan tampil lagi begitu pelacak atau deskripsinya mencatatnya lagi.
//
// Hilang MASSAL (Roblox Den menyajikan halaman lama ke bot; lihat site/src/lib/hilang.mjs) bukan tanda, jadi tetap 7 hari.
export const TENGGANG_DICABUT_MS = 12 * 36e5;
const MASSAL_KODE = 40, MASSAL_GAME = 10; // ambang yang sama dengan site/src/lib/hilang.mjs

// Dicabut sebelum riwayat deskripsi kita dimulai, tapi dicek manual dari sumber lain.
export const DICABUT_MANUAL = [
  // Kode likes sebelum 2KLIKES. Deskripsinya selalu hanya memuat kode likes terbaru; dua situs mencatatnya expired atau
  // kemungkinan expired (24 dan 25 Des), dan Den mencabutnya 21 Des.
  { game: "draw-to-score", kode: "1.5KLIKES" },
];

export const kunciDicabut = (game, kode) => `${game}:${String(kode ?? "").toLowerCase()}`;

/** @param {Record<string, {hapus?: {kode: string}[], kode?: {kode: string}[]}>} hasil  isi `hasil` di roblox-deskripsi/kode-ai.json */
export function kodeDicabut(hasil = {}, manual = DICABUT_MANUAL) {
  const out = new Set(manual.map((m) => kunciDicabut(m.game, m.kode)));
  for (const [g, h] of Object.entries(hasil ?? {})) for (const k of h?.hapus ?? []) if (k?.kode) out.add(kunciDicabut(g, k.kode));
  for (const [g, h] of Object.entries(hasil ?? {})) for (const k of h?.kode ?? []) out.delete(kunciDicabut(g, k.kode)); // ditulis lagi
  return out;
}

/** Waktu (persis, satu per jalan bot) saat puluhan game kehilangan kode sekaligus. `daftar` = entri dengan `hilangSejak`. */
export function waktuMassal(daftar) {
  const per = new Map();
  for (const c of daftar) {
    if (!c?.hilangSejak) continue;
    const x = per.get(c.hilangSejak) ?? { kode: 0, game: new Set() };
    x.kode++;
    x.game.add(c.game);
    per.set(c.hilangSejak, x);
  }
  return new Set([...per].filter(([, x]) => x.kode >= MASSAL_KODE && x.game.size >= MASSAL_GAME).map(([w]) => w));
}
