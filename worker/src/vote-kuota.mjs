// ARSIP KODE RESMI LEWAT VOTE (aturan pemilik situs, 17–18 Des 2026).
//
// Berlaku untuk kode resmi yang tak punya tanggal berakhir sebagai pegangan:
//   - kode Discord BERKUOTA, dan kode Discord TANPA masa berlaku;
//   - kode di DESKRIPSI game Roblox yang tak dicatat aktif sumber lain.
// Kode semacam itu tetap dipasang (permintaan pemilik situs), lalu vote pemain yang
// memindahkannya ke arsip. Kode bertanggal diputuskan tanggalnya, kode dari situs lain
// diputuskan sumbernya.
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

/** data/vote-kuota.json `mati` → Map("game:kode huruf kecil" → waktu diarsipkan). */
export const petaVote = (mati) => new Map(Object.entries(mati ?? {}).map(([k, v]) => [k, v?.at ?? null]));
/** Diarsipkan vote? Kode yang diumumkan / ditulis lagi SESUDAH itu hidup kembali. */
export function matiOlehVote(peta, game, code, sejak = null) {
  const k = `${game}:${String(code).toLowerCase()}`;
  if (!peta?.has(k)) return false;
  const at = Date.parse(peta.get?.(k) ?? ""), t = Date.parse(sejak ?? "");
  return !(Number.isFinite(at) && Number.isFinite(t) && t > at);
}

const JENDELA_MS = 14 * 864e5;
/**
 * Kode yang kini lolos ambang vote. Murni.
 * @param {{game,code,kunci,dari,...}[]} calon
 * @param {(c) => number[]|null} rinci   [perangkat ✕, jaringan ✕, perangkat ✓]
 * @param {object} mati                  catatan lama (data/vote-kuota.json)
 * @returns {object} tambahan untuk `mati`
 */
export function pilihMati(calon, rinci, mati = {}, now = Date.now()) {
  const baru = {};
  for (const { kunci: _, ...c } of calon ?? []) {
    const k = `${c.game}:${c.code.toLowerCase()}`, r = rinci({ ...c, kunci: _ });
    if (!lolosVote(r) || baru[k]) continue;
    // Sudah pernah diarsipkan lalu diumumkan ulang: suara lama jangan mematikannya lagi.
    if (mati[k] && now - (Date.parse(mati[k].at ?? "") || 0) < JENDELA_MS) continue;
    baru[k] = { ...c, perangkat: r[0], jaringan: r[1], jalan: r[2] ?? 0, at: new Date(now).toISOString() };
  }
  return baru;
}

/** Kunci halaman vote ("game/<slug>", "roblox/<slug>"). */
export const kunciHalaman = (platform, slug) => `${platform === "roblox" ? "roblox" : "game"}/${slug}`;
