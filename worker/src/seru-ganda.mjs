// Satu kode yang tertulis dua kali di teks yang sama, sekali tanpa dan sekali dengan tanda seru (30 Des 2026).
//
// Deskripsi resmi Build a Moto Garage menulis "Codes (phone › Shop): TALLERDEMOTOS · 1MVISITAS · NAVIDAD49." lalu
// "One million visits: redeem 1MVISITAS!". Tanda seru yang kedua cuma penutup kalimat, tapi pembaca aturan dan pembaca
// AI sama-sama mencatat "1MVISITAS!" sebagai kode kedua, jadi halamannya menampilkan dua kode.
//
// Tanda seru juga bisa memang bagian dari kode (UPDATE5! milik Survive Dr Doom, 20KLIKES! milik Build a Tower Defense),
// jadi "X!" hanya dibuang kalau X juga TERBACA sebagai kode DAN tertulis tanpa tanda seru di teks itu. Kata biasa di
// kalimat lain ("NEW MODE" di samping kode NEW!) tak cukup, begitu juga potongan kode lain (UPDATE5 di UPDATE5-15MIN).

const SERU = /[!！]+$/;

/** `kode` tertulis di `teks` sebagai kata utuh tanpa tanda seru di belakangnya. Murni. */
export function tertulisTanpaSeru(teks, kode) {
  const k = String(kode ?? "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return !!k && new RegExp(`(?<![\\p{L}\\p{N}_!！]|[\\p{L}\\p{N}][.-])${k}(?![\\p{L}\\p{N}_!！]|[.-][\\p{L}\\p{N}])`, "u").test(String(teks ?? ""));
}

/** Bentuk tanpa tanda seru dari `kode` ("X!" → X) kalau ada di `lain` dan tertulis begitu di `teks`; selain itu null. Murni. */
export function kembaranTanpaSeru(kode, lain, teks) {
  const k = String(kode ?? ""), x = k.replace(SERU, "").toLowerCase();
  if (!x || x === k.toLowerCase()) return null;
  return lain.find((l) => String(l).toLowerCase() === x && tertulisTanpaSeru(teks, l)) ?? null;
}
