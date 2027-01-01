// Ikon skill, knight, dan node skill tree Grimwilds: potongan tampilan di dalam game dari screenshot pemain di Discord resminya.
// Dipakai di deretan bernama (`pajang`) dan di kiri tiap butir (`ikon`) halaman class. Namanya dicocokkan dengan teksnya, jadi tak ditulis dua kali.
import { t } from "./grimwilds-gambar.mjs";

export const IKON = [
  "Dark Bolt", "False Self", "Chant of Malice", "Turn Loose", "Chant of Ruin", "The Long Dark",
  "Passed On", "Same Breath", "Talk Back", "Worn Down", "Longer They Wait", "Same Hand",
  "Brush", "Mix", "Red Streak", "Sunburst", "Bruise", "Overcoat", "Fresh Coat", "Highlight",
  "Soul Pull", "Raise", "Borrowed Death", "Death Bargain", "Open Grave", "Wisps", "Grave Union",
  "Chained Beast", "Mourning Guard", "Headsman", "Blind Marksman", "Iron Reaper", "Soulbinder",
  "Back Already", "Fair Trade", "Fresh Souls", "Loose Change", "Loose Dirt", "Thick Dust",
];
/** Nama berkas di public/assets/catatan/grimwilds-ikon/. */
export const berkasIkon = (nama) => `${nama.toLowerCase().replaceAll(" ", "-")}.webp`;
const ikon = (nama) => {
  if (!IKON.includes(nama)) throw new Error(`grimwilds-ikon: tak ada ikon untuk ${nama}`);
  return { src: `/assets/catatan/grimwilds-ikon/${berkasIkon(nama)}`, nama };
};
// Nama terpanjang dulu, supaya "Mix" tidak menang dari nama yang lebih panjang.
const URUT = [...IKON].sort((a, b) => b.length - a.length);
const diAwal = (teks) => { const nama = URUT.find((x) => new RegExp(`^${x}(?![\\p{L}\\p{N}])`, "u").test(teks)); return nama ? [ikon(nama)] : []; };
const dua = (x) => ({ id: x.map((y) => y[0]), en: x.map((y) => y[1]) });

/**
 * Satu baris panduan. `butir` dan `langkah` = pasangan [Indonesia, Inggris]. `pajang` = nama yang dideretkan bergambar di atas isinya.
 * `ikon: true` = ikon di kiri tiap butir yang diawali nama skill, knight, atau node.
 */
export const b = (namaId, namaEn, id, en, { butir, langkah, pajang, ikon: pakai, foto } = {}) => ({
  nama: namaId === namaEn ? namaId : t(namaId, namaEn), id, en,
  ...(butir ? { butir: dua(butir) } : {}), ...(langkah ? { langkah: dua(langkah) } : {}),
  ...(pajang ? { pajang: pajang.map(ikon) } : {}), ...(pakai ? { ikonButir: butir.map((x) => diAwal(x[1])) } : {}), ...(foto ? { foto: [foto].flat() } : {}),
});
