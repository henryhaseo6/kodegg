// Penyimpanan data Roblox di repo: baca & tulis roblox-codes.json + arsipnya.
//
// Kenapa ada (12 Des 2026). Dulu SEMUA data Roblox ada di satu berkas,
// roblox-codes.json, ditulis dengan indent 2: 28 MB dan tumbuh ±2,7 MB/bulan.
// GitHub memberi peringatan di atas 50 MB dan MENOLAK push di atas 100 MB —
// artinya commit data bot tiap jam akan gagal total. Arsip adalah bagian
// terbesar (13 MB tanpa spasi) dan bagian yang tumbuh: 1.272 game × 300 ×
// ±390 byte ≈ 150 MB kalau tiap game punya 300 kode arsip. Satu berkas arsip
// pun suatu hari akan menabrak batas yang sama. (16 Des 2026: batas 300 per
// game dilepas jadi jaring pengaman 5.000 — hanya 10 game di atas 300, ±650
// kode tambahan; pecahan terbesar tetap jauh dari 50 MB.)
//
// Bentuk sekarang:
//   data/roblox-codes.json          updatedAt, counts, archiveFiles, games,
//                                   active, promo — TANPA `archive`
//   data/roblox-archive/<x>.json    { count, archive: [...] }, satu berkas per
//                                   huruf/angka awal id game. Sengaja TANPA
//                                   stempel waktu: pecahan yang isinya tak
//                                   berubah tetap identik, jadi commit bot tiap
//                                   jam hanya menyentuh pecahan yang berubah.
//   Pecah per huruf awal: terbesar sekarang "a" (±2,3 MB), batas teoretisnya
//   ±25 MB — jauh di bawah 50 MB, tanpa ribuan berkas kecil.
//
// Ditulis TANPA indentasi, tapi SATU entri per baris (kode, game). Hematnya
// sama dengan JSON sebaris penuh (±27%), dan diff git tetap terbaca per kode —
// commit tiap jam bisa diperiksa, dan rebase bot (`-X theirs`) tetap bekerja per
// baris seperti dulu, bukan menimpa satu baris raksasa 6 MB.
//
// KOMPATIBEL DUA ARAH. Berkas utama yang menentukan formatnya: kalau ia masih
// membawa `archive` (format lama, atau ditulis kode lama yang masih berjalan
// saat transisi), itulah arsipnya dan berkas roblox-archive/ diabaikan. Kalau
// tidak, arsip dibaca dari berkas yang ia daftarkan di `archiveFiles`. Jadi
// berkas yang lebih segar selalu menang, apa pun urutan kode lama & baru jalan.
//
// Pembaca yang TAK butuh arsip (cuma games/active/promo) boleh tetap membaca
// roblox-codes.json langsung; isinya tak berubah selain hilangnya `archive`.
// Situs membaca lewat site/src/lib/roblox.mjs (async + jsonCache) dengan aturan
// yang sama, memakai berkasArsip() dari sini.

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

export const BERKAS_UTAMA = "roblox-codes.json";
export const DIR_ARSIP = "roblox-archive";

/** Kunci pecahan arsip untuk satu id game: huruf/angka awalnya, selain itu "_". */
export function kunciArsip(game) {
  const c = String(game ?? "").charAt(0).toLowerCase();
  return /^[a-z0-9]$/.test(c) ? c : "_";
}

/**
 * Daftar berkas arsip (relatif ke folder data) milik isi berkas utama.
 * `null` = format lama: arsip ada di dalam berkas utama (`utama.archive`).
 */
export function berkasArsip(utama) {
  if (!utama || Array.isArray(utama.archive)) return null;
  return Array.isArray(utama.archiveFiles) ? utama.archiveFiles : [];
}

/**
 * JSON tanpa indentasi, satu entri per baris untuk tiap array (elemennya) dan
 * tiap objek yang isinya objek (mis. `games`) di level teratas. Hasil
 * JSON.parse-nya identik dengan JSON.stringify(obj).
 */
export function jsonPerBaris(obj) {
  const nilai = (v) => JSON.stringify(v) ?? "null"; // undefined/fungsi di array → null, sama spt JSON.stringify
  const baris = [];
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || typeof v === "function") continue; // dilewati, sama spt JSON.stringify
    const kunci = JSON.stringify(k);
    if (Array.isArray(v) && v.length) {
      baris.push(`${kunci}:[\n${v.map(nilai).join(",\n")}\n]`);
    } else if (v && typeof v === "object" && !Array.isArray(v) && typeof v.toJSON !== "function"
      && Object.keys(v).length && Object.values(v).every((x) => x && typeof x === "object")) {
      baris.push(`${kunci}:{\n${Object.entries(v).map(([kk, x]) => `${JSON.stringify(kk)}:${nilai(x)}`).join(",\n")}\n}`);
    } else {
      baris.push(`${kunci}:${JSON.stringify(v)}`);
    }
  }
  return `{\n${baris.join(",\n")}\n}\n`;
}

/** Pecah arsip per kunciArsip. Urutan entri dalam tiap game dipertahankan. */
export function pecahArsip(archive) {
  const per = new Map();
  for (const c of archive ?? []) {
    const k = kunciArsip(c?.game);
    const arr = per.get(k);
    if (arr) arr.push(c);
    else per.set(k, [c]);
  }
  return new Map([...per.entries()].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
}

const bacaJson = (p) => JSON.parse(fs.readFileSync(p, "utf8"));

/**
 * Arsip lengkap milik isi berkas utama. Format lama → `utama.archive` apa
 * adanya. Format baru → gabungan berkas di `archiveFiles`. Berkas yang
 * didaftarkan tapi HILANG = melempar: lebih baik berhenti daripada diam-diam
 * menganggap arsipnya kosong lalu menulis ulang data tanpa arsip (arsip tak
 * pernah boleh hilang — CLAUDE.md).
 */
export function bacaArsip(dataDir, utama) {
  const daftar = berkasArsip(utama);
  if (daftar === null) return utama?.archive ?? [];
  const archive = [];
  for (const rel of daftar) {
    const p = path.join(dataDir, rel);
    if (!fs.existsSync(p)) throw new Error(`berkas arsip Roblox hilang: ${rel} (didaftarkan ${BERKAS_UTAMA})`);
    for (const c of bacaJson(p).archive ?? []) archive.push(c);
  }
  const tertulis = utama?.counts?.archived;
  if (typeof tertulis === "number" && tertulis !== archive.length) {
    console.warn(`[roblox-store] arsip terbaca ${archive.length}, counts.archived ${tertulis} — berkas utama & arsip tak sejalan`);
  }
  return archive;
}

/**
 * Baca data Roblox (sinkron). `arsip: true` (bawaan) → `archive` selalu terisi,
 * dari format mana pun. Berkas utama tak ada / rusak → `kosong`.
 */
export function bacaRoblox(dataDir, { arsip = true, kosong = { games: {}, active: [], archive: [] } } = {}) {
  const p = path.join(dataDir, BERKAS_UTAMA);
  let utama;
  try { utama = bacaJson(p); } catch { return kosong; }
  if (arsip && !Array.isArray(utama.archive)) utama.archive = bacaArsip(dataDir, utama);
  return utama;
}

function tulisAtomik(p, isi) {
  const tmp = `${p}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, isi);
  fs.renameSync(tmp, p);
  return Buffer.byteLength(isi);
}

/**
 * Tulis data Roblox (sinkron): arsip ke roblox-archive/<x>.json, sisanya ke
 * roblox-codes.json. `data.archive` wajib array (arsip lengkap). Arsip ditulis
 * DULU, berkas utama terakhir, pecahan basi dihapus paling akhir — kalau proses
 * mati di tengah jalan, berkas utama yang ada tetap menunjuk berkas yang ada.
 * @returns {{ utama: number, arsip: number, berkas: {rel: string, bytes: number, count: number}[] }}
 */
export function tulisRoblox(dataDir, data) {
  if (!Array.isArray(data?.archive)) throw new Error("tulisRoblox: data.archive harus array");
  const dirArsip = path.join(dataDir, DIR_ARSIP);
  fs.mkdirSync(dirArsip, { recursive: true });

  const berkas = [];
  for (const [k, archive] of pecahArsip(data.archive)) {
    const rel = `${DIR_ARSIP}/${k}.json`;
    const bytes = tulisAtomik(path.join(dataDir, rel), jsonPerBaris({ count: archive.length, archive }));
    berkas.push({ rel, bytes, count: archive.length });
  }

  const utama = {};
  for (const [k, v] of Object.entries(data)) {
    if (k === "archive" || k === "archiveFiles") continue;
    utama[k] = v;
    if (k === "counts") utama.archiveFiles = berkas.map((b) => b.rel);
  }
  if (!("archiveFiles" in utama)) utama.archiveFiles = berkas.map((b) => b.rel);
  const bytesUtama = tulisAtomik(path.join(dataDir, BERKAS_UTAMA), jsonPerBaris(utama));

  const dipakai = new Set(berkas.map((b) => path.basename(b.rel)));
  for (const f of fs.readdirSync(dirArsip)) {
    if (f.endsWith(".json") && !dipakai.has(f)) fs.rmSync(path.join(dirArsip, f));
  }
  return { utama: bytesUtama, arsip: berkas.reduce((s, b) => s + b.bytes, 0), berkas };
}

/** Ringkasan ukuran untuk log: "roblox-codes.json 5,9 MB + arsip 12,1 MB (31 berkas, terbesar a.json 2,2 MB)". */
export function ringkasUkuran(hasil) {
  const mb = (b) => `${(b / 1e6).toFixed(1).replace(".", ",")} MB`;
  const besar = [...hasil.berkas].sort((a, b) => b.bytes - a.bytes)[0];
  return `${BERKAS_UTAMA} ${mb(hasil.utama)} + arsip ${mb(hasil.arsip)} (${hasil.berkas.length} berkas` +
    (besar ? `, terbesar ${path.basename(besar.rel)} ${mb(besar.bytes)})` : ")");
}

/**
 * Baca data Roblox lengkap (dengan arsip) dari satu commit git — untuk skrip
 * pemulihan yang membandingkan dengan keadaan lama. Format mana pun.
 * @param {string} ref       sha/ref commit
 * @param {string} repoRoot  akar repo (cwd git)
 * @param {string} [dataRel] folder data relatif akar repo
 */
export function bacaRobloxDariGit(ref, repoRoot, dataRel = "worker/data") {
  const show = (rel) => JSON.parse(execFileSync("git", ["show", `${ref}:${dataRel}/${rel}`], {
    cwd: repoRoot, maxBuffer: 1024 * 1024 * 512, encoding: "utf8",
  }));
  const utama = show(BERKAS_UTAMA);
  const daftar = berkasArsip(utama);
  if (daftar !== null) utama.archive = daftar.flatMap((rel) => show(rel).archive ?? []);
  return utama;
}
