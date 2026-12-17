// ARSIP KODE BERKUOTA LEWAT VOTE (aturan pemilik situs, 17 Des 2026).
//
// Kode berkuota ("First 5,000 only") biasanya habis jauh sebelum tahapan waktunya
// (TINGKAT_KUOTA, discord-kode.mjs) selesai. Kalau pemain yang mencobanya
// beramai-ramai menekan ✕ "nggak bisa" — dari ≥10 jaringan BERBEDA dan ≥10
// perangkat BERBEDA dalam 14 hari, dan ✕-nya lebih banyak dari ✓ — kodenya
// langsung diarsipkan. Satu orang yang berganti browser di Wi-Fi yang sama tetap
// satu jaringan, jadi tak bisa mengarsipkan kode sendirian. Murni.

export const AMBANG_PERANGKAT = 10;
export const AMBANG_JARINGAN = 10;

/** rinci = [perangkat ✕, jaringan ✕, perangkat ✓] dari /api/vote. */
export const lolosVote = (r) => Array.isArray(r) && r[0] >= AMBANG_PERANGKAT && r[1] >= AMBANG_JARINGAN && r[0] > (r[2] ?? 0);

/** Rincian satu kode (ejaan kartu di situs bisa beda kapital dengan ejaan Discord). */
export function cariRinci(rinci, code) {
  if (!rinci) return null;
  if (rinci[code]) return rinci[code];
  const k = Object.keys(rinci).find((x) => x.toLowerCase() === String(code).toLowerCase());
  return k ? rinci[k] : null;
}

/** Kunci halaman vote ("game/<slug>", "roblox/<slug>"). */
export const kunciHalaman = (platform, slug) => `${platform === "roblox" ? "roblox" : "game"}/${slug}`;
