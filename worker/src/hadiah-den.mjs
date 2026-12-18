// CATATAN STATUS ROBLOX DEN YANG NYASAR JADI HADIAH (18 Des 2026). Murni.
//
// Den menaruh catatan status di kolom yang sama dengan hadiah, dan kita menampilkannya sebagai
// hadiah di 100 kode aktif: "Found 6 hours ago and not tested by Roblox Den's team yet",
// "Rewards not confirmed. Confirmed working by Roblox Den users". Umurnya pun beku sejak
// halaman itu ditarik. Catatannya dibuang; isi hadiahnya dibiarkan verbatim, termasuk
// "Likely rewards: …" (itu memang baru dugaan Den).
export function hadiahTanpaCatatan(r) {
  const x = String(r ?? "")
    .replace(/^\s*found\b[^.]*\bnot tested by roblox den[^.]*\.?/i, "")
    .replace(/\s*\brewards? not confirmed\b\.?/i, "")
    .replace(/\s*\bconfirmed working by roblox den users\b\.?/i, "")
    .trim();
  if (x === String(r ?? "").trim()) return r || null; // tak ada catatan → apa adanya
  return /^(?:likely rewards?:?)?$/i.test(x) ? null : x.replace(/[.\s]+$/, "");
}
