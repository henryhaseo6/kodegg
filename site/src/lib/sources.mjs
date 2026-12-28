// Daftar sumber data untuk halaman Sumber (/id/sumber/, /en/sources/) — DITURUNKAN
// OTOMATIS dari data yang beneran dipakai (codes.json + news.json + events.json +
// roblox-codes.json). Menambah sumber baru di worker → otomatis muncul di sana. Sampai
// 18 Des 2026 daftarnya dipajang di footer semua halaman; dipindah ke halaman sendiri
// supaya footer bersih (permintaan pemilik situs).
//
// Nama teknis sumber (mis. "wiki", "pocketgamer") dipercantik lewat DISPLAY;
// sumber yang belum dikenal tetap tampil apa adanya (jadi tetap ter-kredit).
// URL = origin (homepage) dari URL sumber di data, kecuali ada URL_OVERRIDE.

import { readJson, memoOnFiles } from "./jsonCache.mjs";
import { readRobloxArchive } from "./roblox.mjs";
import { resolve, dirname } from "node:path";
import { DIR_ARSIP } from "../../../worker/src/roblox-store.mjs";

const P = (env, file) => process.env[env] ?? resolve(process.cwd(), `../worker/data/${file}`);
const ROBLOX = P("KODEGG_ROBLOX", "roblox-codes.json");
const FILES = [P("KODEGG_CODES", "codes.json"), P("KODEGG_NEWS", "news.json"), P("KODEGG_EVENTS", "events.json"), ROBLOX];
// Arsip Roblox di berkas terpisah (lihat lib/roblox.mjs) — foldernya ikut kunci memo.
const MEMO_KEYS = [...FILES, resolve(dirname(ROBLOX), DIR_ARSIP)];

// Bukan sumber eksternal: "curated" = kode permanen yang kita rawat sendiri,
// "editorial" = label meta cross-check (situs spesifiknya sudah terdaftar).
const EXCLUDE = new Set(["curated", "editorial"]);

// Satu situs dengan dua nama di data: penulisan cross-check Roblox → kunci data mobile.
const SAMA = { Beebom: "beebom", "Pocket Tactics": "pockettactics" };

// Kelompok di halaman Sumber. Yang tak terdaftar = "pencatat" (tetap ter-kredit).
const RESMI = new Set(["Discord resmi", "kingshotwiki", "YouTube", "HoYoLAB", "HoYoverse", "Wuthering Waves"]);
const MEDIA = new Set(["beebom", "destructoid", "dexerto", "game8", "gameguide", "memuplay", "pocketgamer", "pockettactics", "progameguides", "Techwiser"]);
const kelompok = (k) => (RESMI.has(k) ? "resmi" : MEDIA.has(k) ? "media" : "pencatat");

// Nama tampilan yang lebih rapi untuk sumber yang dikenal (opsional).
const DISPLAY = {
  wiki: "Fandom",
  beebom: "Beebom",
  destructoid: "Destructoid",
  game8: "Game8",
  pocketgamer: "PocketGamer",
  pockettactics: "Pocket Tactics",
  progameguides: "Pro Game Guides",
  dexerto: "Dexerto",
  gameguide: "game.guide",
  memuplay: "MEmu Blog",
  "redeem-code-tracker": "redeem-code-tracker",
  "whiteoutsurvival-community": "Whiteout Community",
  whiteoutredeem: "Whiteout Redeem",
  kingshotredeem: "Kingshot Redeem",
  kingshotwiki: "Kingshot Wiki",
  crimsonwitch: "crimsonwitch",
  // CC BY 4.0 — kredit + link wajib; nama domain ditampilkan apa adanya.
  "zenlesscodes.com": "zenlesscodes.com",
};

// Untuk sumber yang di data URL-nya menunjuk halaman spesifik satu game (mis.
// satu wiki Fandom), pakai homepage generik supaya link footer tak nyasar.
const URL_OVERRIDE = {
  wiki: "https://www.fandom.com",
  "ennead.cc": "https://ennead.cc",
  Techwiser: "https://techwiser.com",
  // Halaman daftar kodenya, bukan beranda yang menjual langganan (21 Des 2026).
  whiteoutredeem: "https://whiteoutredeem.com/whiteout-survival-codes",
  kingshotredeem: "https://kingshotredeem.com/codes",
};

function homepage(url) {
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

/**
 * Susun daftar sumber dari isi data. Murni.
 * @param {{codes?:object, news?:object, events?:object, roblox?:object, arsipRoblox?:object[]}} d
 * @returns {{kunci:string, name:string, url:string|null, kelompok:"resmi"|"pencatat"|"media",
 *   mobile:number, roblox:number, cek:number, berita:boolean, event:boolean}[]}
 *   mobile/roblox = jumlah game yang kodenya (aktif maupun arsip) dicatat sumber itu;
 *   cek = jumlah game Roblox yang kodenya sedang dicek silang di situs itu.
 */
export function susunSumber({ codes, news, events, roblox, arsipRoblox } = {}) {
  const peta = new Map();
  const ambil = (nama, url) => {
    if (!nama || EXCLUDE.has(nama)) return null;
    const k = SAMA[nama] ?? nama;
    let e = peta.get(k);
    if (!e) peta.set(k, (e = { url: null, mobile: new Set(), roblox: new Set(), cek: 0, berita: false, event: false }));
    if (!e.url && url) e.url = url;
    return e;
  };
  const isi = (daftar, catat) => {
    for (const x of Array.isArray(daftar) ? daftar : [])
      for (const n of x.sources?.length ? x.sources : [x.source]) {
        const e = ambil(n, x.sourceUrls?.[n] ?? x.sourceUrl ?? x.url ?? null);
        if (e) catat(e, x);
      }
  };
  for (const d of [codes?.active, codes?.archive]) isi(d, (e, x) => e.mobile.add(x.game));
  for (const d of [news?.articles, news?.archive]) isi(d, (e) => { e.berita = true; });
  for (const d of [events?.events, events?.archive]) isi(d, (e) => { e.event = true; });
  for (const d of [roblox?.active, roblox?.archive ?? arsipRoblox]) isi(d, (e, x) => e.roblox.add(x.game));
  // Cek silang editorial: hasil terakhirnya disimpan worker per game (xHasil.s = [[situs, kode[], alamat], …]).
  for (const g of Object.values(roblox?.games ?? {}))
    for (const [situs] of g.xHasil?.s ?? []) { const e = ambil(situs, null); if (e) e.cek += 1; }

  return [...peta]
    .map(([k, e]) => ({
      kunci: k,
      name: DISPLAY[k] ?? k,
      url: URL_OVERRIDE[k] ?? homepage(e.url),
      kelompok: kelompok(k),
      mobile: e.mobile.size,
      roblox: e.roblox.size,
      cek: e.cek,
      berita: e.berita,
      event: e.event,
    }))
    .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
}

/** Daftar sumber dari semua cache data, dihitung sekali per build. Lihat jsonCache.mjs. */
export const loadSources = memoOnFiles(MEMO_KEYS, async () => {
  const baca = (f) => readJson(f).catch(() => ({})); // belum ada saat build pertama → sumber lain tetap terkumpul
  const [codes, news, events, roblox] = await Promise.all(FILES.map(baca));
  const arsipRoblox = Array.isArray(roblox.archive) ? roblox.archive : await readRobloxArchive().catch(() => []);
  return susunSumber({ codes, news, events, roblox, arsipRoblox });
});
