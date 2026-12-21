// Kode like yang berlaku sekarang, dihitung dari jumlah like gamenya (worker/src/kode-like.mjs,
// angkanya dari worker/data/like-roblox.json yang ditulis bot tiap jam).
import { resolve } from "node:path";
import { readJson } from "./jsonCache.mjs";
import { KODE_LIKE, hitungKodeLike } from "../../../worker/src/kode-like.mjs";

const CACHE = process.env.KODEGG_LIKE ?? resolve(process.cwd(), "../worker/data/like-roblox.json");
// Lebih tua dari ini = kodenya mungkin sudah berganti: tak ditampilkan, cukup aturannya di Catatan.
export const UMUR_MAKS = 6 * 36e5;

/**
 * Bahan tampilan, atau null bila gamenya tak punya aturan, angkanya tua, atau kodenya sudah
 * tercantum di daftar kode aktif. Murni.
 */
export function kodeLikeTampil(id, catatan, kodeAktif = [], now = Date.now()) {
  const umur = now - Date.parse(catatan?.waktu ?? "");
  if (!(umur <= UMUR_MAKS)) return null;
  const h = hitungKodeLike(catatan.like, KODE_LIKE[id]);
  if (!h || kodeAktif.some((c) => String(c.code).toUpperCase() === h.kode)) return null;
  return { ...h, like: catatan.like, waktu: catatan.waktu, langkah: KODE_LIKE[id].langkah };
}

export async function loadKodeLike(id, kodeAktif = [], now = Date.now()) {
  if (!KODE_LIKE[id]) return null;
  try { return kodeLikeTampil(id, (await readJson(CACHE)).game?.[id], kodeAktif, now); } catch { return null; } // belum ada data
}
