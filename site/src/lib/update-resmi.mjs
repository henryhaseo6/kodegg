// Update terbaru game dari Discord resmi developer (worker/baca-update.mjs →
// worker/data/update-resmi.json), untuk halaman game mobile & Roblox.
import { resolve } from "node:path";
import { readJson } from "./jsonCache.mjs";

const CACHE = process.env.KODEGG_UPDATE ?? resolve(process.cwd(), "../worker/data/update-resmi.json");
// Berapa hari tiap jenis masih berguna bila tanggal berakhirnya (`sampai`) tak tertulis: jadwal
// maintenance basi sesudah lewat, isi update tidak.
const UMUR_HARI = { jadwal: 3, event: 14, update: 45 };
const LONGGAR_MS = 12 * 36e5; // `sampai` = akhir hari UTC; server game bisa UTC-5 ke bawah
const MAKS = 4;

/** Yang masih layak tampil, terbaru dulu. `sejak` (ms): lewati yang sudah ditulis di catatan game. Murni. */
export function pilihUpdate(daftar, { now = Date.now(), sejak = 0 } = {}) {
  const rilis = Math.max(0, ...(daftar ?? []).filter((u) => u.jenis === "update").map((u) => Date.parse(u.waktu) || 0));
  return (daftar ?? [])
    .filter((u) => {
      const t = Date.parse(u.waktu ?? "") || 0;
      if (!(t > sejak) || !(u.jenis in UMUR_HARI) || !u.judul?.id || !u.judul?.en) return false;
      if (u.jenis === "jadwal" && t < rilis) return false; // updatenya sudah keluar sesudah jadwal ini
      const akhir = u.jenis !== "update" && u.sampai ? Date.parse(`${u.sampai}T23:59:59Z`) + LONGGAR_MS : t + UMUR_HARI[u.jenis] * 864e5;
      return now <= akhir;
    })
    .slice(0, MAKS);
}

/** @param {string} id  ID game · @param {object|null} catatan  catatan game (lib/catatan.mjs) bila ada */
export async function loadUpdateGame(id, catatan = null) {
  try {
    const { update = {} } = await readJson(CACHE);
    // +1 menit: pengumuman yang sama tercatat di catatan dengan detik yang dibulatkan.
    // `diumumkan` = jam pengumumannya, kalau `waktu` cuma tanggal dari situs resminya (Pet Simulator 99).
    const terakhir = Date.parse(catatan?.update?.[0]?.diumumkan ?? catatan?.update?.[0]?.waktu ?? "") || 0;
    return pilihUpdate(update[id], { sejak: terakhir ? terakhir + 60_000 : 0 });
  } catch {
    return []; // belum ada data
  }
}

/** Semua ringkasan yang tersimpan untuk satu game (halaman Update; lib/halaman-game.mjs). */
export async function semuaUpdateGame(id) {
  try { return (await readJson(CACHE)).update?.[id] ?? []; } catch { return []; }
}
