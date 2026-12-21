// GAME RAMAI YANG BELUM DICATAT RoCodes MAUPUN Roblox Den (disetujui pemilik situs 21 Des 2026).
//
// Pencari lain (discovery, panen, scout) hanya memasukkan game yang punya halaman di RoCodes/Den. Diukur
// 21 Des 2026: 181 dari 296 game ber-≥2.000 pemain di daftar populer Roblox tak ada di katalog, dan 22 di
// antaranya punya kode (Chop a Tree and Grow an Egg 230 ribu pemain, Snipe For Animals 182 ribu).
// Kodenya dari dua tempat: deskripsi resmi gamenya (kode resmi) dan artikel Beebom (CEK DULU, aturannya
// di kode-editorial.mjs). Begitu RoCodes/Den menerbitkan halamannya, sumber itu tersambung sendiri.
import { slugNama, rapikanNama } from "./nama-roblox.mjs";
import { munculUtuh } from "./deskripsi-kode.mjs";

export const AMBANG_PEMAIN = Number(process.env.RAMAI_MIN_PLAYERS || 2000); // sama dengan pencari lain
export const RAMAI_PER_RUN = 25; // rem: game baru per run dari jalur ini

/**
 * Game di atas ambang yang belum ada di katalog, terurut pemain. Identitasnya universeId dari Roblox;
 * `id` (slug) hanya alamat halaman. Yang slug-nya bentrok dilewati: tak bisa dipastikan artikelnya milik siapa. Murni.
 * @param {{name:string, universeId:number, players:number}[]} top
 * @param {{uidAda:Set<number>, idAda:Set<string>}} katalog
 */
export function calonRamai(top, { uidAda, idAda }) {
  const semua = (top ?? []).filter((g) => (g.players ?? 0) >= AMBANG_PEMAIN && !uidAda.has(Number(g.universeId)))
    .map((g) => ({ id: slugNama(g.name), uid: Number(g.universeId), name: rapikanNama(g.name), players: g.players }));
  const jumlah = new Map();
  for (const c of semua) jumlah.set(c.id, (jumlah.get(c.id) ?? 0) + 1);
  const bentrok = (c) => idAda.has(c.id) || jumlah.get(c.id) > 1;
  return { calon: semua.filter((c) => c.id.length > 1 && !bentrok(c)).sort((a, b) => b.players - a.players), dilewati: semua.filter((c) => c.id.length <= 1 || bentrok(c)) };
}

/** Deskripsi yang layak dibaca AI. Sisanya (±93%) tak menyebut kode sama sekali, jadi tak perlu dibayar. */
export const menyebutKode = (teks) => /\bcodes?\b|\bkode\b/i.test(teks ?? "");

/** Kode yang AI baca dari deskripsi game dan sekarang masih tertulis di sana. Murni. */
export const kodeDeskripsi = (hasilAi, teks) => (hasilAi?.kode ?? []).map((k) => k.kode).filter((k) => munculUtuh(teks ?? "", k));
