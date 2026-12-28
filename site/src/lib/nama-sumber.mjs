// Nama sumber kode sesuai bahasa halaman. Worker menyimpan nama sumbernya dalam
// bahasa Indonesia ("Discord resmi") dan nama itu dipakai sebagai KUNCI di banyak
// tempat (sourceUrls, badge, penggabungan sumber) — jadi yang diterjemahkan hanya
// tampilannya, di sini. Sampai 18 Des 2026 halaman EN menulis "via Discord resmi".
//
// Nama sumber lain (Roblox Den, pocketgamer, …) adalah nama diri: sama di dua bahasa.
const EN = {
  "Discord resmi": "official Discord",
  "Discord komunitas": "community Discord",
  kingshotwiki: "official Kingshot wiki",
};

// Nama diri yang kuncinya bukan ejaan aslinya.
const TAMPIL = { whiteoutredeem: "Whiteout Redeem", kingshotredeem: "Kingshot Redeem" };
const TAMPIL_ID = { kingshotwiki: "wiki resmi Kingshot" };

const EVENT = /^https:\/\/www\.roblox\.com\/events\/\d+/;
/** Pengumuman developer yang tautannya event Roblox (19 Des 2026): jalurnya sama dengan pengumuman
 * Discord, tapi sumbernya harus disebut apa adanya. */
export const dariEvent = (url) => EVENT.test(url ?? "");
// Papan pengumuman developer sendiri di luar Discord (Epic Seven di STOVE, 23 Des 2026): jalurnya sama juga.
const SITUS = /^https:\/\/page\.onstove\.com\//;
export const dariSitus = (url) => SITUS.test(url ?? "");
// Pengumuman di grup Roblox developernya (28 Des 2026, worker/src/grup-roblox.mjs).
const GRUP = /^https:\/\/www\.roblox\.com\/communities\/\d+/;
export const dariGrup = (url) => GRUP.test(url ?? "");
export const namaPengumuman = (url, lang) =>
  dariEvent(url) ? (lang === "id" ? "event resmi di Roblox" : "official Roblox event")
  : dariGrup(url) ? (lang === "id" ? "grup Roblox resmi" : "official Roblox group")
  : dariSitus(url) ? (lang === "id" ? "situs resmi" : "official site")
  : namaSumber("Discord resmi", lang);

/** Nama tampilan sumber. `awal` = huruf pertama kapital (daftar di halaman Sumber). */
export function namaSumber(nama, lang, { awal = false } = {}) {
  const n = TAMPIL[nama] ?? (lang === "id" ? TAMPIL_ID[nama] ?? nama : EN[nama] ?? nama);
  return awal && n !== nama ? n[0].toUpperCase() + n.slice(1) : n;
}
