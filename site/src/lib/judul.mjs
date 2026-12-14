// Judul halaman (<title>) maksimal 70 karakter — batas Bing Webmaster Tools
// ("Title too long", Site Scan 14 Des 2026: 691 dari 2.627 halaman lewat 70,
// hampir semuanya halaman game Roblox bernama panjang). Mesin pencari
// memotong atau mengabaikan judul yang terlalu panjang.
//
// judulPas([lengkap, lebihPendek, …]) → kandidat PERTAMA yang ≤ maks. Urutkan
// dari yang paling lengkap; buang pelengkap dulu ("— Terbaru & Aktif", nama
// situs), pertahankan kata kunci (nama game, "Kode"/"Codes", bulan-tahun).
// Bila semua kandidat masih terlalu panjang, yang terakhir dipotong di batas
// kata dengan "…".
export const MAKS_JUDUL = 70;

export function judulPas(kandidat, maks = MAKS_JUDUL) {
  const list = kandidat.filter(Boolean);
  for (const t of list) if ([...t].length <= maks) return t;
  const akhir = [...list[list.length - 1]];
  const potong = akhir.slice(0, maks - 1).join("");
  const spasi = potong.lastIndexOf(" ");
  return (spasi > maks * 0.6 ? potong.slice(0, spasi) : potong).trimEnd() + "…";
}
