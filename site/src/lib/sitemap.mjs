// Isi sitemap, dikelompokkan per JENIS halaman. Dipakai /sitemap.xml (indeks)
// dan /sitemap-<jenis>.xml (anak). Dipecah Des 2026 supaya laporan Sitemaps di
// Google Search Console / Bing Webmaster menampilkan jumlah halaman terindeks
// PER JENIS (Roblox EN vs ID, game mobile, hub genre, halaman lain) tanpa
// membedah manual — 14 Des 2026 baru 418 dari 2.476 halaman Roblox terindeks.
//
// lastmod PER-HALAMAN dari data aslinya (bukan waktu build seragam) supaya
// sinyal kesegaran "update tiap jam" jujur:
//   - halaman GAME (mobile & Roblox): kapan kode terakhir masuk/rilis DI GAME
//     ITU SENDIRI, atau catatannya diperbarui, mana yang lebih baru — bukan
//     stempel global, lihat catatan di dalam isiSitemap();
//   - daftar kode pakai codes.updatedAt, berita feed.updatedAt, katalog
//     catalog.updatedAt, halaman statis tanggal build.
import { createHash } from "node:crypto";
import { LANGS } from "./i18n.mjs";
import { loadCatalog } from "./catalog.mjs";
import { loadCodes } from "./codes.mjs";
import { loadFeed } from "./feed.mjs";
import { kodeDeskripsiPerGame, loadRobloxCatalog, loadRobloxHome, loadRobloxGenreHubs } from "./roblox.mjs";
import { genreHubPath } from "./robloxGenres.mjs";
import { PAGE_KEYS, langPaths } from "./routes.mjs";
import { kelasGame, kelasPaths, menurutSoal, subGame, punyaHalaman, riwayatGame, subPaths } from "./halaman-game.mjs";
import { catatanGame } from "./catatan.mjs";
import { loadPanduan } from "./daftar-panduan.mjs";
import { semuaUpdateGame } from "./update-resmi.mjs";

export const SITE = "https://kodegg.com";
// URL kanonik = ber-trailing-slash (CF Pages menyajikan versi ber-slash sbg 200).
const ws = (p) => (p.endsWith("/") ? p : `${p}/`);
const day = (iso) => (iso ? new Date(iso) : new Date()).toISOString().slice(0, 10);

/** Jenis sitemap anak, urut tampil di indeks. `lang` = hanya <loc> bahasa itu. */
export const JENIS = [
  { key: "halaman", grup: "halaman" },
  { key: "game", grup: "game" },
  { key: "roblox-en", grup: "roblox", lang: "en" },
  { key: "roblox-id", grup: "roblox", lang: "id" },
  { key: "genre", grup: "genre" },
  { key: "panduan", grup: "panduan" },
];

/** Kapan catatan tangan game ini terakhir diperbarui, oleh kita atau oleh bot (ms; 0 = tak punya catatan). */
export function catatanUbahMs(c) {
  return c ? Math.max(Date.parse(c.diperbarui ?? "") || 0, Date.parse(c.diperbaruiBot ?? "") || 0) : 0;
}

/**
 * Sidik isi yang TIDAK dilaporkan jalur "kode baru" (worker/indexnow.mjs): catatan, ringkasan update, dan kode resmi
 * dari Discord/deskripsi. Dipakai deploy-situs.yml untuk tahu halaman mana yang berubah lalu mengabari Bing.
 * `undefined` = halaman ini tak punya isi semacam itu. Tanggal pembaruan tak ikut: yang dibandingkan isinya. Murni.
 */
export function sidikIsi(bagian) {
  const isi = bagian.filter((x) => x && (!Array.isArray(x) || x.length));
  if (!isi.length) return undefined;
  const tanpaTanggal = (k, v) => (k === "diperbarui" || k === "diperbaruiBot" ? undefined : v);
  return createHash("sha256").update(JSON.stringify(bagian, tanpaTanggal)).digest("hex").slice(0, 12);
}

/** { halaman, game, roblox, genre, panduan }: tiap entri = { paths:{id,en}, lastmod, sidik? }. */
export async function isiSitemap() {
  const [catalog, codes, feed, robloxGames, robloxHome] = await Promise.all([
    loadCatalog(),
    loadCodes(),
    loadFeed("id"),
    loadRobloxCatalog(),
    loadRobloxHome(0),
  ]);
  const gameEntries = catalog.games.filter((g) => g.hasCodes); // { id, slug, ... }

  const build = day();
  const codesMod = day(codes.updatedAt);
  // lastmod PER-GAME, bukan satu stempel global. Sebelumnya SEMUA halaman game
  // memakai `codes.updatedAt`/`roblox.updatedAt`, jadi ratusan halaman mengaku
  // "berubah hari ini" tiap hari padahal isinya tak berubah berminggu-minggu
  // (terukur 2 Agu 2026: 180 dari 350 game Roblox terakhir berubah 8-30 hari
  // lalu, tapi semuanya diklaim segar). Google memakai <lastmod> hanya SELAMA
  // ia terbukti jujur — begitu ia merayapi halaman "segar" yang ternyata sama
  // saja, sinyalnya diabaikan untuk seluruh situs.
  const NOW = Date.now();
  const hariDari = (ms, cadangan) => (ms > 0 ? day(new Date(Math.min(ms, NOW)).toISOString()) : cadangan);
  // Mobile: kapan kode terakhir MASUK/rilis per game (item sudah ter-shape).
  const mobileUbah = {};
  for (const c of codes.active ?? []) {
    const ms = Math.max(c.firstSeenMs ?? 0, c.rankMs ?? 0);
    if (ms > (mobileUbah[c.game] ?? 0)) mobileUbah[c.game] = ms;
  }
  // Kode resmi per game untuk sidik. Kode dari situs lain sudah dilaporkan jalur "kode baru".
  const resmiMobile = {};
  for (const c of codes.active ?? []) if (c.dariDiscord) (resmiMobile[c.game] ??= []).push(c.code);
  const resmiRoblox = await kodeDeskripsiPerGame();
  // `tutup` cuma ikut kalau ada, supaya sidik game lain tak berubah semua.
  const sidikGame = async (id, kode, tutup) => sidikIsi([catatanGame(id), await semuaUpdateGame(id), [...new Set(kode ?? [])].sort(), ...(tutup ? [`tutup ${tutup}`] : [])]);
  const catMod = day(catalog.updatedAt);
  const newsMod = day(feed.updatedAt);
  const lmFor = (key) => (key === "codes" ? codesMod : key === "discover" ? catMod : key === "news" || key === "calendar" ? newsMod : build);

  // Tiap entri = { paths:{id,en}, lastmod } agar loc + hreflang alternate benar.
  const halaman = [{ paths: langPaths("home"), lastmod: codesMod }];
  const game = [];
  const roblox = [];
  const genre = [];
  // "saved"/favorit di-noindex (isinya localStorage) → tak dimasukkan.
  for (const key of PAGE_KEYS) if (!["saved", "guides"].includes(key)) halaman.push({ paths: langPaths(key), lastmod: lmFor(key) });
  const daftar = await loadPanduan();
  halaman.push({ paths: langPaths("guides"), lastmod: hariDari(Math.max(...daftar.map((g) => Date.parse(g.ubah) || 0)), build), sidik: sidikIsi(daftar.map((g) => [g.dasar, g.topik]).sort()) });
  for (const g of gameEntries) game.push({ paths: { id: `/id/game/${g.slug}`, en: `/en/game/${g.slug}` }, lastmod: hariDari(Math.max(mobileUbah[g.id] ?? 0, catatanUbahMs(catatanGame(g.id))), codesMod), sidik: await sidikGame(g.id, resmiMobile[g.id]) });

  // Vertikal Roblox: hub + per-game (lastmod = kesegaran data Roblox).
  const robloxMod = day(robloxHome.updatedAt);
  halaman.push({ paths: { id: "/id/roblox", en: "/en/roblox" }, lastmod: robloxMod });
  halaman.push({ paths: { id: "/id/roblox/promo-codes", en: "/en/roblox/promo-codes" }, lastmod: robloxMod });
  // Halaman agregat "kode minggu ini". WAJIB ada di sitemap: seluruh alasan
  // halaman itu dibuat adalah menyasar kueri generik ("roblox game codes this
  // week", 135rb/bln), dan halaman SEO yang tak terdaftar praktis tak ada.
  halaman.push({ paths: { id: "/id/roblox/codes-this-week", en: "/en/roblox/codes-this-week" }, lastmod: robloxMod });
  // Halaman game ber-noindex (kode terakhir mati > 30 hari, lihat
  // robloxIndexable) tak dimasukkan: sitemap = daftar halaman yang MINTA diindeks.
  for (const g of robloxGames.filter((x) => x.indexable))
    roblox.push({ paths: { id: `/id/roblox/${g.slug}`, en: `/en/roblox/${g.slug}` }, lastmod: hariDari(Math.max(g.lastChangeMs ?? 0, catatanUbahMs(catatanGame(g.id)), Date.parse(g.hilangSejak ?? "") || 0), robloxMod), sidik: await sidikGame(g.id, (resmiRoblox[g.id] ?? []).map((k) => k.code), g.hilangSejak) });
  // Hub per genre: HALAMAN 1 saja. Halaman lanjutannya (/2/, /3/ …) noindex
  // sejak 17 Des 2026 (Bing: "Content quality"), jadi tak dimasukkan — sitemap =
  // daftar halaman yang MINTA diindeks. Crawler tetap sampai ke sana lewat
  // tautan "berikutnya", dan halaman game punya sitemap sendiri.
  for (const h of await loadRobloxGenreHubs()) {
    const lastmod = hariDari(Math.max(...h.games.map((x) => x.lastChangeMs ?? 0)), robloxMod);
    genre.push({ paths: { id: genreHubPath("id", h.slug, 1), en: genreHubPath("en", h.slug, 1) }, lastmod });
  }

  // Halaman Update & Panduan per game (lib/halaman-game.mjs).
  const panduan = [];
  const berhalaman = [...gameEntries.map((g) => [g.id, `game/${g.slug}`]), ...robloxGames.filter((g) => g.indexable).map((g) => [g.id, `roblox/${g.slug}`])].filter(([id]) => punyaHalaman(id));
  for (const [id, dasar] of berhalaman) {
    const c = catatanGame(id), tulis = catatanUbahMs(c), update = Date.parse((await riwayatGame(id))[0]?.waktu ?? "") || 0;
    const { update: riwayat, event, hero, karakter, ...isi } = c, kelas = kelasGame(c); // halaman per class punya sidiknya sendiri
    const sidik = { update: sidikIsi([riwayat, await semuaUpdateGame(id), c.mendatang]), panduan: sidikIsi([{ ...isi, ...(kelas.length ? { angka: c.angka.map((a) => (kelas.includes(a) ? a.kelas : a)) } : {}) }]), event: sidikIsi([event, menurutSoal(c.angka, "event")]), hero: sidikIsi([hero]), karakter: sidikIsi([karakter]) };
    for (const key of subGame(id)) panduan.push({ paths: subPaths(dasar, key), lastmod: hariDari(key === "update" ? Math.max(tulis, update) : tulis, build), sidik: sidik[key] });
    for (const a of kelas) panduan.push({ paths: kelasPaths(dasar, a.kelas.slug), lastmod: hariDari(tulis, build), sidik: sidikIsi([a]) });
  }

  return { halaman, game, roblox, genre, panduan };
}

/** <url> untuk satu entri; `langs` = bahasa yang dijadikan <loc>. */
function urlXml(e, langs) {
  return langs.map(
    (lang) =>
      `  <url>\n` +
      `    <loc>${SITE}${ws(e.paths[lang])}</loc>\n` +
      `    <lastmod>${e.lastmod}</lastmod>\n` +
      `    <xhtml:link rel="alternate" hreflang="id" href="${SITE}${ws(e.paths.id)}"/>\n` +
      `    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${ws(e.paths.en)}"/>\n` +
      // x-default = versi Inggris, sama dengan <link hreflang="x-default"> di Base.astro.
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${ws(e.paths.en)}"/>\n` +
      `  </url>`,
  );
}

/** XML sitemap anak untuk satu jenis (lihat JENIS). */
export function sitemapAnak(jenis, isi) {
  const entri = isi[jenis.grup] ?? [];
  const langs = jenis.lang ? [jenis.lang] : LANGS;
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    entri.flatMap((e) => urlXml(e, langs)).join("\n") +
    `\n</urlset>\n`
  );
}

/** XML indeks sitemap: satu <sitemap> per jenis, lastmod = terbaru di dalamnya. */
export function sitemapIndeks(isi) {
  const baris = JENIS.map((j) => {
    const lm = (isi[j.grup] ?? []).reduce((m, e) => (e.lastmod > m ? e.lastmod : m), "");
    return `  <sitemap>\n    <loc>${SITE}/sitemap-${j.key}.xml</loc>\n` + (lm ? `    <lastmod>${lm}</lastmod>\n` : "") + `  </sitemap>`;
  });
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    baris.join("\n") +
    `\n</sitemapindex>\n`
  );
}

/** Isi /sidik.json: { v, halaman: { "/id/…/": ["/en/…/", sidik, lastmod] } }. Naikkan `v` bila cara menghitung sidiknya diubah. */
export const V_SIDIK = 1;
export function daftarSidik(isi) {
  const halaman = {};
  for (const e of [...isi.halaman, ...isi.game, ...isi.roblox, ...isi.panduan]) if (e.sidik) halaman[ws(e.paths.id)] = [ws(e.paths.en), e.sidik, e.lastmod];
  return { v: V_SIDIK, halaman };
}
