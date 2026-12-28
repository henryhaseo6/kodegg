// "Game populer" di beranda: urutan game yang paling banyak dibuka & dicari pengunjung 7 hari terakhir
// (worker/baca-populer.mjs → worker/data/populer.json, tanpa angka). Selama datanya belum ada atau game
// yang punya kode aktif belum cukup, sisanya diisi daftar cadangan.
import { resolve } from "node:path";
import { readJson } from "./jsonCache.mjs";
import { punyaHalaman, subPaths } from "./halaman-game.mjs";

const CACHE = process.env.KODEGG_POPULER ?? resolve(process.cwd(), "../worker/data/populer.json");

export async function loadUrutanPopuler() {
  try { return (await readJson(CACHE)).game ?? []; } catch { return []; }
}

/** Urutan game yang panduannya paling banyak dibuka. Selama hitungannya belum ada: urutan game populer. */
export async function loadUrutanPanduan() {
  try { const d = await readJson(CACHE); return d.panduan ?? d.game ?? []; } catch { return []; }
}

/**
 * @param {string[]} urutan  ["roblox/fisch", "game/genshin-impact", …] dari pengunjung
 * @param {Map<string, object>} game  path → kartu game yang layak tampil (punya kode aktif)
 * @param {string[]} cadangan  path pengisi, sesuai urutan yang diinginkan
 */
export const susunPopuler = (urutan, game, cadangan, maks = 15) =>
  [...new Set([...urutan, ...cadangan])].filter((p) => game.has(p)).slice(0, maks).map((p) => game.get(p));

/** Jangkar daftar lengkapnya di halaman Jelajah (/id/jelajah/, /en/discover/). */
export const JANGKAR_POPULER = "populer";

/**
 * Daftar game populer mobile + Roblox untuk halaman Jelajah. Beda dari baris di beranda: game tanpa kode
 * aktif ikut tampil (arsip dan panduannya tetap dicari orang); game yang sudah tutup tidak.
 * Pengisi bila urutan pengunjung belum cukup: Roblox teramai.
 */
export function daftarPopuler({ urutan, lang, mobile, roblox, kodeMobile = [], maks = 48 }) {
  const n = {};
  for (const c of kodeMobile) n[c.game] = (n[c.game] ?? 0) + 1;
  const kartu = (id, nama, ikon, dasar, kode, rbx) => ({ id, nama, ikon, kode, rbx, href: `/${lang}/${dasar}/`, panduan: punyaHalaman(id) ? subPaths(dasar, "panduan")[lang] : null });
  const peta = new Map([
    ...mobile.filter((g) => g.hasCodes && !g.pensiun).map((g) => [`game/${g.slug}`, kartu(g.id, g.name, g.cover, `game/${g.slug}`, n[g.id] ?? 0, false)]),
    ...roblox.filter((g) => !g.hilang && g.indexable).map((g) => [`roblox/${g.slug}`, kartu(g.id, g.name, g.icon, `roblox/${g.slug}`, g.activeCount, true)]),
  ]);
  return susunPopuler(urutan, peta, [...roblox].sort((a, b) => b.players - a.players).map((g) => `roblox/${g.slug}`), maks);
}
