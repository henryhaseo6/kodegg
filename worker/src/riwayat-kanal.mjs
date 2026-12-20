// KONTEKS CHANNEL (20 Des 2026, ide pemilik situs): pesan satu baris ("Rebalanced it again", "it's
// back!") baru jelas kalau pesan sebelumnya di channel yang sama ikut dibaca. Bahannya feed 30 hari
// terakhir (discord-feed.json + discord-teks.json), termasuk yang di-forward ke kotak-masuk: pesan
// forward membawa ID channel asalnya, jadi urutannya bisa disusun lagi. Murni.
const MAKS = 6, HARI = 21, HURUF = 500;

const waktuId = (id) => Number(BigInt(id) >> 22n) + 1420070400000;
/** Waktu terbit aslinya (ada di ID pesan pada tautannya); `waktu` di feed bisa waktu diteruskan. */
export const waktuAsli = (p) => { const id = /\/(\d{17,20})$/.exec(p?.url ?? "")?.[1]; return id ? waktuId(id) : Date.parse(p?.waktu ?? "") || 0; };
/** Channel asal: ID-nya dari tautan; tanpa tautan → game + nama channelnya. */
export const kunciKanal = (p) => /channels\/\d+\/(\d+)\//.exec(p?.url ?? "")?.[1] ?? (p?.game ? `${p.game}|${p.channelAsal ?? ""}` : null);

/** Dua daftar konteks (arsip & feed) jadi satu, tanpa kembar, lama → baru. */
export function gabungKonteks(a = [], b = [], maks = 8) {
  const ada = new Map();
  for (const x of [...a, ...b]) { const k = x.teks.replace(/\s+/g, " ").slice(0, 120); if (!ada.has(k)) ada.set(k, x); }
  return [...ada.values()].sort((x, y) => x.waktu.localeCompare(y.waktu)).slice(-maks);
}

/** @returns {{ waktu: string, teks: string }[]} pesan sebelum `p` di channel yang sama, lama → baru */
export function sebelumnya(pesan, teks, p, { maks = MAKS, hari = HARI, huruf = HURUF, kecuali = new Set() } = {}) {
  const k = kunciKanal(p), t = waktuAsli(p);
  if (!k || !t) return [];
  const lihat = new Set();
  return (pesan ?? [])
    .filter((x) => x.id !== p.id && !kecuali.has(x.id) && x.jenis !== "follow" && !x.dihapus && x.game === p.game && kunciKanal(x) === k && (teks[x.id] ?? "").trim())
    .map((x) => ({ t: waktuAsli(x), teks: teks[x.id].trim() }))
    .filter((x) => x.t < t && t - x.t <= hari * 864e5)
    .sort((a, b) => b.t - a.t)
    .filter((x) => !lihat.has(x.teks) && lihat.add(x.teks)) // pesan yang sama di-Follow dan di-forward
    .slice(0, maks).reverse()
    .map((x) => ({ waktu: new Date(x.t).toISOString().slice(0, 16) + "Z", teks: x.teks.length > huruf ? `${x.teks.slice(0, huruf)}…` : x.teks }));
}
