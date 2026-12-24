// Pembaca cache codes.json untuk build SSG.
//
// Situs TIDAK memanggil API pihak ketiga — worker yang menarik, situs membaca
// cache (lihat Cetak Biru Pipeline). Impor registry game langsung dari worker
// supaya daftar game hanya hidup di satu tempat.

import { readJson } from "./jsonCache.mjs";
import { kreditWajib } from "./kredit.mjs";
import { resolve } from "node:path";

import { GAMES, iconUrl, gameSlug } from "../../../worker/src/games.mjs";

// JANGAN memakai import.meta.url di sini: Vite mem-bundle modul ini saat
// `astro build`, sehingga import.meta.url menunjuk ke lokasi bundel — bukan
// file sumber — dan path relatifnya putus (gejalanya: build sukses tapi 0 kode).
// process.cwd() saat astro dev/build selalu = root proyek situs (site/), dan
// worker/ adalah sibling-nya. Override lewat env untuk fleksibilitas deploy.
const CACHE =
  process.env.KODEGG_CODES ?? resolve(process.cwd(), "../worker/data/codes.json");

/** Nama tampilan game: dari registry bila dikenal, kalau tidak pakai judul sumber. */
function displayName(item) {
  return GAMES[item.game]?.name ?? item.gameName ?? "—";
}

/** Teks yang dicari oleh kotak pencarian (mirror atribut data-search di mockup). */
function searchIndex(item) {
  return [displayName(item), item.reward ?? "", item.code ?? ""]
    .join(" ")
    .toLowerCase();
}

// Ambang "kode baru": BARU bila kodenya BARU DITARIK (firstSeen) ATAU baru
// dirilis menurut sumber, dalam 24 jam terakhir. Tak butuh tanggal rilis dari
// sumber — banyak sumber (WSCO, NIKKE) tak punya; yang penting gamenya sudah
// dipantau sebelumnya, artinya ini benar-benar tambahan baru. Kode `bulk`
// (impor pertama sebuah game, umur tak diketahui) tak ikut, biar menambah game
// baru tak membanjiri badge. Jendela sengaja pendek: badge jangan lengket lama.
const NEW_MS = 24 * 3600 * 1000;
const NOW_MS = Date.now();

// KODE BASI (Des 2026). Worker menahan kode aktif sebuah game sebagai `stale`
// selama sumbernya gagal ditarik — wajar untuk gangguan sesaat. Tapi sumber yang
// mati berminggu-minggu membuat kode lama terus dipajang sebagai AKTIF: NIKKE
// 55 kode beku sejak 16 Nov, Whiteout sejak 17 Sep. Lewat BASI_HARI hari, kode
// semacam itu dikeluarkan dari daftar aktif (tak dihitung, tak diklaim "Masih
// Aktif", tak muncul di stream/beranda/pencarian) dan ditampilkan terpisah di
// halaman gamenya sebagai "belum terverifikasi". Datanya TIDAK dihapus.
export const BASI_HARI = 14;
const SUMBER_RESMI = new Set(["YouTube", "Discord resmi"]);
const BASI_MS = BASI_HARI * 864e5;

/** Kode aktif yang sumbernya tak bisa ditarik ≥ BASI_HARI hari. */
export function kodeBasi(item, now = NOW_MS) {
  if (!item?.stale) return false;
  const t = Date.parse(item.fetchedAt ?? "");
  return Number.isFinite(t) && now - t >= BASI_MS;
}

function shape(item) {
  // Dua kunci sort terpisah:
  //  - dateMs      = TANGGAL RILIS dari sumber (mis. createdAt tracker, tanggal
  //                  livestream). Ini "seberapa baru KODENYA".
  //  - firstSeenMs = kapan KodeGG pertama melihatnya ("ditemukan"/Terpantau).
  // Sort "Terbaru" mengutamakan dateMs; firstSeenMs HANYA tiebreak untuk kode
  // yang sumbernya tak memberi tanggal rilis (mis. NIKKE editorial, Whiteout).
  // Sengaja TIDAK menaikkan kode ke atas hanya karena baru ditemukan — kalau
  // tidak, tiap kali menambah game, seluruh kodenya (walau lama) membanjiri atas.
  const dateMs = Date.parse(item.date ?? "") || 0;
  const firstSeenMs = Date.parse(item.firstSeenAt ?? "") || 0;
  // rankMs = kunci sort "Terbaru" (kode paling baru di atas):
  //  - tanggal RILIS sumber bila ada (mis. createdAt tracker, tanggal livestream);
  //  - kalau tak ada, firstSeen — TAPI hanya untuk kode GENUINE baru (muncul di
  //    game yang sudah dipantau). Kode `bulk` (import pertama, umur tak diketahui)
  //    → 0, supaya menambah game baru tak membanjiri puncak. Kode NIKKE/Whiteout
  //    yang benar-benar baru dirilis nanti tetap nongol paling atas.
  const rankMs = dateMs || (item.bulk ? 0 : firstSeenMs);
  // newMs = "seberapa baru kode ini bagi pembaca": dirilis sumber ATAU baru
  // kami tarik — mana yang lebih baru. Kode bulk hanya boleh lewat tanggal rilis.
  // newMs = dasar badge "BARU". Memakai TANGGAL RILIS sumber; firstSeen hanya
  // dipakai bila sumber tak memberi tanggal (umur tak diketahui — dan itu beda
  // dari diketahui-tua). Dulu max(dateMs, firstSeenMs): kode lama yang baru kita
  // TEMUKAN ikut dicap BARU — kejadian 2 Agu 2026, Shindo Life "5YearSL2!" rilis
  // 23 Des 2025 (222 hari) tampil BARU karena RoCodes baru memunculkannya hari
  // itu. Sejalan dengan saringan usia pemicu notif/video di fetch-roblox.
  const newMs = dateMs || (item.bulk ? 0 : firstSeenMs);
  return {
    ...item,
    name: displayName(item),
    icon: iconUrl(item.game),
    gameSlug: item.game ? gameSlug(item.game) : null,
    search: searchIndex(item),
    // Sejak kapan sumbernya tak bisa ditarik (null = segar).
    staleSince: item.stale ? item.fetchedAt ?? null : null,
    rankMs,
    firstSeenMs,
    isNew: !item.perm && newMs > 0 && NOW_MS - newMs <= NEW_MS,
    // Baru dicatat SATU sumber (keputusan pemilik situs 16 Des 2026): tetap
    // aktif, tapi kartunya berbadge "1 SUMBER" dan pembaca diminta vote ✕ kalau
    // gagal. Kode permanen (perm) tak dihitung — itu kode tetap dari developer.
    // Sumber resmi developer (YouTube resmi, Discord resmi) tak diberi "1 SUMBER":
    // badge itu untuk kode yang baru dicatat satu pihak ketiga.
    satuSumber: !item.perm && (item.sources?.length || (item.source ? 1 : 0)) === 1 && !SUMBER_RESMI.has(item.sources?.[0] ?? item.source),
    // Satu-satunya sumbernya berhenti menambah kode ≥ BASI_HARI (worker:
    // `sumberBeku`) → CEK DULU. Tetap di daftar aktif: sumbernya masih terbaca,
    // cuma tak lagi diperbarui, jadi kodenya belum tentu mati.
    ...(Date.parse(item.sumberBeku?.sejak ?? "") <= NOW_MS - BASI_MS ? { srcCheck: true } : {}),
  };
}

const DISCORD_RESMI = "Discord resmi"; // = SUMBER di worker/src/sources/discord-resmi.mjs

/**
 * Kode aktif satu game MOBILE dipisah jadi dua kelompok, sama seperti halaman
 * Roblox (permintaan pemilik situs 18 Des 2026): `resmi` = diumumkan developer di
 * Discord resminya, tampil di kelompok sendiri paling atas (KodeDeskripsi.astro);
 * `lain` = sisanya. Kode yang juga dicatat situs lain tetap satu kartu di `resmi`,
 * situs-situs itu disebut sebagai penguat. Server "komunitas" bukan resmi.
 */
export function pisahResmi(kode) {
  const resmi = [], lain = [];
  for (const c of kode ?? []) {
    const semua = c.sources?.length ? c.sources : c.source ? [c.source] : [];
    if (!c.code || !semua.includes(DISCORD_RESMI)) { lain.push(c); continue; }
    const sisa = semua.filter((s) => s !== DISCORD_RESMI);
    const url = { ...(c.sourceUrls ?? {}) };
    const urlDiscord = url[DISCORD_RESMI] ?? (c.source === DISCORD_RESMI ? c.sourceUrl : null) ?? null;
    delete url[DISCORD_RESMI];
    resmi.push({
      ...c,
      dariDiscord: true,
      urlDiscord,
      discordSejak: c.date ?? c.firstSeenAt ?? null,
      terkonfirmasi: sisa.length > 0,
      source: sisa[0] ?? null,
      sources: sisa,
      sourceUrl: sisa[0] ? url[sisa[0]] ?? null : null,
      sourceUrls: url,
    });
  }
  return { resmi, lain };
}

export async function loadCodes() {
  let raw;
  try {
    raw = await readJson(CACHE);
  } catch {
    // Build tidak boleh gagal hanya karena worker belum pernah jalan.
    return { updatedAt: null, active: [], unverified: [], archive: [], games: [], counts: { active: 0, archived: 0 } };
  }

  // "Terbaru" = tanggal RILIS sumber dulu (kode paling baru), lalu kode tanpa
  // tanggal rilis di belakang diurut dari yang terakhir ditemukan. Tidak memakai
  // firstSeen sebagai kunci utama → menambah game tak lagi membanjiri atas.
  const semuaAktif = (raw.active ?? [])
    .map(shape)
    .sort((a, b) => b.rankMs - a.rankMs || b.firstSeenMs - a.firstSeenMs);
  // Kode basi (lihat BASI_HARI) dipisah: badge "CEK DULU" (srcCheck) di halaman game.
  const active = semuaAktif.filter((c) => !kodeBasi(c));
  const unverified = semuaAktif.filter((c) => kodeBasi(c)).map((c) => ({ ...c, srcCheck: true, isNew: false }));
  // Arsip: sama — rankMs dulu, lalu firstSeen sebagai tiebreak.
  const archive = (raw.archive ?? [])
    .map(shape)
    .sort((a, b) => b.rankMs - a.rankMs || b.firstSeenMs - a.firstSeenMs);

  // Dropdown game dibangun dari data yang BENAR-BENAR ada, bukan daftar hardcoded
  // — mockup menawarkan Wuthering Waves/MLBB/Free Fire yang belum punya sumber.
  const present = new Set(active.map((c) => c.game).filter(Boolean));
  const games = Object.entries(GAMES)
    .filter(([id]) => present.has(id))
    .map(([id, meta]) => ({ id, name: meta.name }))
    .sort((a, b) => a.name.localeCompare(b.name)); // dropdown filter urut A–Z

  return {
    updatedAt: raw.updatedAt ?? null,
    // Hitungan aktif dari daftar yang SUDAH dibersihkan kode basi — bukan
    // raw.counts worker, yang masih menghitungnya.
    counts: { active: active.length, archived: raw.counts?.archived ?? archive.length },
    active,
    unverified,
    archive,
    games,
  };
}

/** Waktu sinkron data kode terakhir (ISO) — untuk penanda "sinkron" di header.
 *  Murah: readJson di-cache per build, tanpa membentuk ulang daftar kode. */
export async function loadSyncStamp() {
  try {
    return (await readJson(CACHE)).updatedAt ?? null;
  } catch {
    return null;
  }
}

/** Tanggal mati kode arsip (ISO) — HANYA bila kita menyaksikannya. Kode yang
 *  sudah mati saat pertama kali tercatat (mis. impor riwayat dari sumber tanpa
 *  tanggal kedaluwarsa) punya expiredAt = waktu impor, bukan tanggal mati →
 *  null ("tak diketahui"), jangan dikarang. Kecuali batas waktunya memang
 *  tertulis di sumbernya (kode 1 jam: diumumkan 13.19, `endsAt` 14.19).
 *  `tglMatiTakTahu` (worker/src/vonis-mobile.mjs) = sumbernya cuma bilang mati. */
export function archiveDeathDate(c) {
  const x = Date.parse(c?.expiredAt ?? "");
  if (!Number.isFinite(x)) return null;
  if (Date.parse(c.endsAt ?? "") === x) return c.expiredAt;
  if (c.tglMatiTakTahu) return null;
  const seen = Date.parse(c?.firstSeenAt ?? "");
  if (Number.isFinite(seen) && Math.abs(x - seen) < 2 * 3600e3) return null;
  return c.expiredAt;
}

/** Arsip kode untuk halaman Kode Redeem, dimuat TERPISAH lewat
 *  /cari-arsip-<lang>.json — bukan diembed di HTML. Dulu diembed (±290 KB)
 *  dan halaman nyaris tembus batas lunak HTML Bing 1 MB (0,96 MB, Des 2026),
 *  padahal arsip terus bertambah. Bentuk baris sama seperti dulu: n nama game,
 *  g id game, k kode, x tanggal mati (teks sesuai bahasa, "" = tak diketahui),
 *  s teks pencarian, v kredit wajib [nama, url] (lib/kredit.mjs), hanya bila ada. */
export async function dataArsip(lang) {
  const { archive } = await loadCodes();
  const id = lang === "id";
  const fmt = (iso) =>
    new Date(iso).toLocaleDateString(id ? "id-ID" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Jakarta" });
  const icons = Object.fromEntries([...new Set(archive.map((c) => c.game).filter(Boolean))].map((g) => [g, iconUrl(g)]));
  const rows = archive.map((c) => {
    const d = archiveDeathDate(c);
    const v = kreditWajib(c);
    return { n: c.name, g: c.game ?? "", k: c.code ?? "", x: d ? fmt(d) : "", s: c.search, ...(v ? { v: [v.nama, v.url] } : {}) };
  });
  return { icons, rows };
}
