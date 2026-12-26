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

/**
 * Judul halaman kode satu game Roblox. Tanpa kode aktif judulnya tak boleh bilang "Terbaru & Aktif"
 * (26 Des 2026): pembaca yang mengeklik lalu menemukan nol kode langsung kembali ke hasil pencarian.
 */
export function judulKodeRoblox({ lang, nama, my, aktif }) {
  return lang === "id"
    ? judulPas([aktif ? `Kode Roblox ${nama} ${my} — Terbaru & Aktif | KodeGG` : `Kode Roblox ${nama} ${my} — Status & Arsip | KodeGG`, `Kode Roblox ${nama} ${my} | KodeGG`, `Kode Roblox ${nama} ${my}`, `Kode ${nama} ${my}`])
    : judulPas([aktif ? `${nama} Codes ${my} — Latest Roblox Codes | KodeGG` : `${nama} Codes ${my} — Status & Expired Codes | KodeGG`, `${nama} Roblox Codes ${my} | KodeGG`, `${nama} Codes ${my} | KodeGG`, `${nama} Codes ${my}`]);
}

/** Judul halaman kode satu game mobile. `sebutan` = nama lain kodenya di game itu (NIKKE: "CD Key"). */
export function judulKodeMobile({ lang, nama, my, aktif, sebutan = null }) {
  if (lang === "id") {
    const s = sebutan ? ` & ${sebutan}` : "";
    return judulPas([s && `Kode Redeem${s} ${nama} ${my} — KodeGG`, s && `Kode Redeem${s} ${nama} ${my}`, `Kode Redeem ${nama} ${my}${aktif ? " (Masih Aktif)" : ": Status & Arsip"} — KodeGG`, `Kode Redeem ${nama} ${my} — KodeGG`, `Kode Redeem ${nama} ${my}`, `Kode ${nama} ${my}`]);
  }
  const s = sebutan ? ` & ${sebutan}s` : "";
  return judulPas([s && `${nama} Redeem Codes${s} ${my} — KodeGG`, s && `${nama} Redeem Codes${s} ${my}`, `${nama} Redeem Codes ${my}${aktif ? " (Active)" : ": Status & Expired"} — KodeGG`, `${nama} Redeem Codes ${my} — KodeGG`, `${nama} Redeem Codes ${my}`, `${nama} Codes ${my}`]);
}
