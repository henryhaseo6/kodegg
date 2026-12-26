// "Game populer" di beranda: urutan game yang paling banyak dibuka & dicari pengunjung 7 hari terakhir
// (worker/baca-populer.mjs → worker/data/populer.json, tanpa angka). Selama datanya belum ada atau game
// yang punya kode aktif belum cukup, sisanya diisi daftar cadangan.
import { resolve } from "node:path";
import { readJson } from "./jsonCache.mjs";

const CACHE = process.env.KODEGG_POPULER ?? resolve(process.cwd(), "../worker/data/populer.json");

export async function loadUrutanPopuler() {
  try { return (await readJson(CACHE)).game ?? []; } catch { return []; }
}

/**
 * @param {string[]} urutan  ["roblox/fisch", "game/genshin-impact", …] dari pengunjung
 * @param {Map<string, object>} game  path → kartu game yang layak tampil (punya kode aktif)
 * @param {string[]} cadangan  path pengisi, sesuai urutan yang diinginkan
 */
export const susunPopuler = (urutan, game, cadangan, maks = 15) =>
  [...new Set([...urutan, ...cadangan])].filter((p) => game.has(p)).slice(0, maks).map((p) => game.get(p));
