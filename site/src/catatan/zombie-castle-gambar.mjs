// Gambar halaman Zombie Castle Defense: screenshot pemain di #questions Discord resminya (27 Nov sampai 29 Des 2026), dipotong dari berkas
// aslinya supaya nama pemain, chat, dan tombol Robux tidak ikut.
const G = "/assets/catatan/zombie-castle-defense";
const UKURAN = {
  "forge-hero": [945, 665], "forge-layar": [1100, 558], "forge-120": [1100, 495], "forge-ancient": [1100, 546], "jual-ak47": [712, 629], "semua-senjata": [913, 929],
  "loadout-deagle": [1100, 771], "test-range": [1100, 807], "attachment-hero": [1100, 612], "chaos-sight": [1100, 669], "buka-stat": [1100, 667], "power-split": [700, 445],
  "odds-w10": [1100, 456], "odds-hard-w9": [1036, 472], "core-index": [1100, 550], "core-t9": [1100, 544], "core-pasang": [1100, 545], "core-luck": [629, 575],
  "rune-bag": [1100, 528], "world-10": [1100, 372], "world-8": [1100, 385], "wave-w10": [1000, 805], "frost-warden": [1100, 550], "battering-ram": [1100, 563],
  "chain-thrall": [1100, 555], "anchor-giant": [1100, 725], relics: [1100, 713], "bone-clip": [1100, 534], "relic-odds": [889, 472], "chest-16": [1100, 555],
  "checkpoint-26": [1100, 484], "hasil-floor-12": [1065, 740], "raid-frostfang": [1100, 679], "raid-shardheart": [1100, 627], "raid-shop": [1012, 998], "raid-10": [1100, 465],
  lobby: [1100, 537], bounty: [1100, 554], "christmas-pass": [1100, 479], settings: [526, 737],
};
export const g = (nama, id, en) => ({ src: `${G}/${nama}.webp`, lebar: UKURAN[nama][0], tinggi: UKURAN[nama][1], id, en, ...(UKURAN[nama][0] > 740 ? { penuh: true } : {}) });
export const gambarPanduan = Object.keys(UKURAN);
export const n = (id, en) => ({ id, en });
export const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian,
  soal: "kelas",
  kelas: { slug, nama, gambar: `${G}/kartu-${slug}.webp`, ...kelas, utama: { src: `${G}/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});
