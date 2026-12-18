// Nama sumber kode sesuai bahasa halaman. Worker menyimpan nama sumbernya dalam
// bahasa Indonesia ("Discord resmi") dan nama itu dipakai sebagai KUNCI di banyak
// tempat (sourceUrls, badge, penggabungan sumber) — jadi yang diterjemahkan hanya
// tampilannya, di sini. Sampai 18 Des 2026 halaman EN menulis "via Discord resmi".
//
// Nama sumber lain (Roblox Den, pocketgamer, …) adalah nama diri: sama di dua bahasa.
const EN = {
  "Discord resmi": "official Discord",
  "Discord komunitas": "community Discord",
};

/** Nama tampilan sumber. `awal` = huruf pertama kapital (daftar di halaman Sumber). */
export function namaSumber(nama, lang, { awal = false } = {}) {
  const n = lang === "id" ? nama : EN[nama] ?? nama;
  return awal && n !== nama ? n[0].toUpperCase() + n.slice(1) : n;
}
