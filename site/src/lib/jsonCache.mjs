// Baca file data JSON SEKALI per build, bukan sekali per halaman.
//
// Kenapa ada (12 Des 2026): build Cloudflare Pages berulang kali kena batas
// waktu ("build exceeded the time limit") — beberapa kali sehari, ~35 menit
// lalu dibunuh. Penyebab utamanya di sini: tiap halaman memanggil loader yang
// membaca & mem-parse ulang file datanya. Halaman Roblox (2.544 dari 2.630)
// mem-parse roblox-codes.json (27 MB) TIGA kali per halaman — sekali untuk
// isinya, sekali lewat Footer (loadSources), sekali lewat NotifyBell di header.
//
// Cache dikunci mtime + ukuran file: `astro dev` tetap melihat data terbaru saat
// worker menulis ulang JSON, tanpa perlu restart.
//
// Hasilnya DIBEKUKAN (deep freeze) karena satu objek kini dipakai bersama oleh
// ribuan halaman. Loader yang tak sengaja mengubah data di tempat (mis.
// `arr.sort()` langsung pada array mentah) akan melempar TypeError dan
// menggagalkan build — jauh lebih baik daripada diam-diam membocorkan isi satu
// halaman ke halaman lain. Salin dulu (`[...arr]`, `{ ...obj }`) bila perlu
// mengubah.

import { readFile, stat } from "node:fs/promises";

const cache = new Map(); // path → { mtimeMs, size, promise }

function deepFreeze(v) {
  if (v && typeof v === "object" && !Object.isFrozen(v)) {
    Object.freeze(v);
    for (const k of Object.keys(v)) deepFreeze(v[k]);
  }
  return v;
}

const tandaFile = (p) => stat(p).then((s) => `${s.mtimeMs}:${s.size}`, () => "-");

/**
 * Bungkus loader TANPA argumen yang hasilnya sama untuk semua halaman (mis.
 * daftar sumber di footer, daftar game di lonceng notifikasi): dihitung sekali,
 * dihitung ulang hanya bila salah satu file datanya berubah. Hasil dibekukan
 * dengan alasan yang sama seperti readJson.
 */
export function memoOnFiles(paths, fn) {
  let memo = null; // { key, promise }
  return async () => {
    const key = (await Promise.all(paths.map(tandaFile))).join("|");
    if (memo?.key !== key) {
      const promise = Promise.resolve().then(fn).then(deepFreeze);
      memo = { key, promise };
      promise.catch(() => {
        if (memo?.promise === promise) memo = null;
      });
    }
    return memo.promise;
  };
}

/**
 * JSON.parse(isi file) dengan cache per-proses. Melempar bila file tak ada /
 * tak valid — sama seperti readFile + JSON.parse, jadi try/catch pemanggil
 * (fallback data kosong) tetap bekerja apa adanya.
 */
export async function readJson(path) {
  const st = await stat(path);
  const hit = cache.get(path);
  if (hit && hit.mtimeMs === st.mtimeMs && hit.size === st.size) return hit.promise;
  const promise = readFile(path, "utf8").then((s) => deepFreeze(JSON.parse(s)));
  cache.set(path, { mtimeMs: st.mtimeMs, size: st.size, promise });
  promise.catch(() => cache.delete(path)); // gagal jangan ikut di-cache
  return promise;
}
