// Indeks statis "Cari Cepat" — dibangun sekali per build, disajikan sebagai
// /cari-game.json (semua game: mobile + Roblox) dan /cari-kode.json (kode aktif
// mobile + Roblox, plus arsip mobile). Dimuat browser HANYA saat kolom cari
// dipakai; indeks kode baru dimuat bila yang diketik mirip kode.
//
// URL selalu diberi ?v=CARI_V: service worker (public/sw.js) menyimpan aset
// same-origin secara cache-first, jadi tanpa versi indeksnya akan basi selamanya.

import { loadCatalog } from "./catalog.mjs";
import { loadCodes } from "./codes.mjs";
import { loadRobloxCatalog, readRobloxActive, kodeDeskripsiPerGame } from "./roblox.mjs";
import { aliasGame } from "./cari.mjs";
import { judulIndonesia } from "./namaId.mjs";
import { iconUrl } from "../../../worker/src/games.mjs";

/** Versi indeks = waktu build (sama untuk semua halaman dalam satu build). */
export const CARI_V = Date.now().toString(36);

// Game mobile tak punya angka pemain; anggap setara game Roblox besar supaya
// judul andalan (Genshin, MLBB) tak kalah oleh game Roblox kecil yang namanya mirip.
const P_MOBILE = 1e6;

let memo = null;
export function dataCari() {
  return (memo ??= bangun());
}

async function bangun() {
  const [cat, codes, rbx, rbxActive, namaId] = await Promise.all([loadCatalog(), loadCodes(), loadRobloxCatalog(), readRobloxActive(), judulIndonesia()]);

  const aktif = {};
  for (const c of codes.active) if (c.game) aktif[c.game] = (aktif[c.game] ?? 0) + 1;

  // Entri: t = m(obile)/r(oblox), n = nama, s = path tanpa /{lang}/, i = ikon,
  // c = jumlah kode aktif, p = pemain (popularitas), a = alias tambahan,
  // d = judul Indonesia di Roblox (hanya bila beda dari nama aslinya).
  const game = [];
  const urutan = new Map(); // "m:gi" / "r:123" → indeks di `game`
  for (const g of cat.games.filter((x) => x.hasCodes)) {
    urutan.set(`m:${g.id}`, game.length);
    game.push({ t: "m", n: g.name, s: `game/${g.slug}/`, i: iconUrl(g.id) ?? "", c: aktif[g.id] ?? 0, p: P_MOBILE, a: aliasGame(g.id) });
  }
  // Game yang sudah HILANG dari Roblox tak ditawarkan (sama dengan hub Roblox).
  for (const g of rbx.filter((x) => !x.hilang)) {
    urutan.set(`r:${g.id}`, game.length);
    game.push({ t: "r", n: g.name, s: `roblox/${g.slug}/`, i: g.icon, c: g.activeCount, p: g.players, ...(namaId[g.id] ? { d: namaId[g.id] } : {}) });
  }

  // Kode: [kode, indeks game, 1 = aktif / 0 = arsip]. Arsip Roblox (puluhan
  // ribu baris) sengaja tidak ikut — terlalu berat untuk dimuat di HP.
  const kode = [];
  const tambah = (c, key, on) => {
    const gi = urutan.get(key);
    if (c && gi !== undefined) kode.push([c, gi, on]);
  };
  for (const c of codes.active) tambah(c.code, `m:${c.game}`, 1);
  for (const c of rbxActive) tambah(c.code, `r:${c.game}`, 1);
  // Kode dari deskripsi resmi ikut sebagai kode aktif: bisa dicari dengan
  // "tempel kode", dan suara ✓/✕-nya diterima /api/vote (yang hanya menerima
  // kode yang ada di indeks ini).
  for (const [g, arr] of Object.entries(await kodeDeskripsiPerGame())) for (const k of arr) tambah(k.code, `r:${g}`, 1);
  for (const c of codes.archive) tambah(c.code, `m:${c.game}`, 0);

  return { v: CARI_V, game, kode };
}
