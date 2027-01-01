// Pembaca cache roblox-codes.json (vertikal Roblox) untuk build SSG.
// Sumber data = worker/data/roblox-codes.json (dari RoCodes.gg). Bentuk mirror
// codes.mjs supaya bisa pakai pola kartu/sort yang sama.
//
// ARSIP di berkas terpisah sejak 12 Des 2026 (worker/data/roblox-archive/*.json,
// lihat worker/src/roblox-store.mjs): read() TIDAK lagi membawa `archive`.
// Arsip diambil lewat readRobloxArchive() / arsipPerGame(), yang juga membaca
// format lama (arsip di dalam roblox-codes.json) selama masa transisi.

import { readJson, memoOnFiles } from "./jsonCache.mjs";
import { resolve, dirname } from "node:path";
import { berkasArsip, DIR_ARSIP } from "../../../worker/src/roblox-store.mjs";
import { munculUtuh, golongkanKode, kodeMirip, kunciKode } from "../../../worker/src/deskripsi-kode.mjs";
import { petaVote, matiOlehVote } from "../../../worker/src/vote-kuota.mjs";
import { KODE_LIKE, kodeLikeHabis } from "../../../worker/src/kode-like.mjs";
import { mungkinHabis } from "./mungkin-habis.mjs";
import { kodeDiscord, pengumumanPertama, batasSemuaMati, matiBersama, SUMBER as DISCORD_RESMI, SUMBER_KOMUNITAS as DISCORD_KOMUNITAS } from "../../../worker/src/sources/discord-resmi.mjs";
import { dariDeskripsiGame } from "../../../worker/src/pengumuman-manual.mjs";
import { hadiahSamar } from "../../../worker/src/discord-kode.mjs";
import { hadiahTanpaCatatan, pisahSyarat } from "../../../worker/src/hadiah-den.mjs";
import { hidupDariArsip } from "../../../worker/src/uji-vonis.mjs";
import { ROBLOX_REDEEM_NOTE } from "../../../worker/src/roblox-games.mjs";
import { RGENRES, HUB_MIN_GAMES } from "./robloxGenres.mjs";
import { hilangMassal, nasibHilang } from "./hilang.mjs";

const CACHE = process.env.KODEGG_ROBLOX ?? resolve(process.cwd(), "../worker/data/roblox-codes.json");
const DATA_DIR = dirname(CACHE);
// Folder ikut jadi kunci memo: berkas arsip ditulis lewat rename atomik, jadi
// mtime foldernya berubah tiap kali isinya ditulis ulang (`astro dev`).
const UJI = resolve(DATA_DIR, "uji-lapangan.json"); // kode yang dicoba langsung di dalam game
const ARSIP = [CACHE, resolve(DATA_DIR, DIR_ARSIP)];

const ICON_DIR = "/assets/roblox";
export const robloxIconUrl = (id) => `${ICON_DIR}/${id}.png`;

// Aturan badge sama dengan mobile (lihat codes.mjs): baru ditarik ATAU baru
// dirilis dalam 24 jam, asal bukan impor pertama sebuah game (`bulk`).
const NEW_MS = 24 * 3600 * 1000;
const NOW_MS = Date.now();

// Ambang "sumber basi" untuk kode Roblox yang ditahan `stale` (lihat shape).
const BASI_HARI = 14;

// VERIFIED (keputusan pemilik situs 16 Des 2026): kode yang dikonfirmasi situs
// editorial (cross-check worker, `item.verified`) ATAU yang ditulis pengembang
// di deskripsi resmi game sekaligus dicatat aktif oleh RoCodes/Den (`resmi`,
// lihat kodeResmiTerkonfirmasi). Pengembang sendiri adalah konfirmasi yang lebih
// kuat daripada situs editorial — dan game kecil (Brainrot Tower Defense, 245
// pemain: `bbtd`) tak pernah diliput situs editorial, jadi tanpa aturan ini
// kodenya tak akan pernah VERIFIED. Kode yang diragukan (check/srcCheck, atau
// sumber basi) tidak dinaikkan: badge-nya tetap CEK DULU.
/**
 * Situs editorial yang ikut mencatat kode VERIFIED (28 Des 2026): ditulis di kolom sumbernya, supaya kode yang
 * sumber utamanya cuma satu tak terlihat bercentang tanpa alasan. Alamatnya disimpan worker sejak hari yang sama,
 * hasil cek yang lebih lama belum punya. Murni.
 */
export function situsKonfirmasi(item, g) {
  if (item.verified !== true) return [];
  const kode = String(item.code ?? "").toLowerCase(), punya = item.sources ?? [item.source];
  return (g?.xHasil?.s ?? []).filter(([nama, daftar]) => !punya.includes(nama) && daftar.includes(kode)).map(([nama, , url]) => ({ nama, url: url ?? null }));
}

function shape(item, games, resmi = null) {
  const g = games[item.game] || {};
  const basi = !!item.stale && NOW_MS - (Date.parse(item.fetchedAt ?? "") || NOW_MS) >= BASI_HARI * 864e5;
  const dariResmi = item.verified !== true && !item.check && !item.srcCheck && !basi && !!resmi?.has(`${item.game}|${item.code}`);
  // Tanggal sumber; kode Den yang baru keluar memakai jam ditemukannya (denSejak).
  const date = item.date ?? item.denSejak ?? null;
  const dateMs = Date.parse(date ?? "") || 0;
  const firstSeenMs = Date.parse(item.firstSeenAt ?? "") || 0;
  // rankMs = kunci sort "Terbaru": tanggal rilis dulu; kalau tak ada & bukan
  // impor massal pertama, pakai firstSeen. (Lihat codes.mjs untuk alasan `bulk`.)
  const rankMs = dateMs || (item.bulk ? 0 : firstSeenMs);
  // newMs = dasar badge "BARU". Memakai TANGGAL RILIS sumber; firstSeen hanya
  // dipakai bila sumber tak memberi tanggal (umur tak diketahui — dan itu beda
  // dari diketahui-tua). Dulu max(dateMs, firstSeenMs): kode lama yang baru kita
  // TEMUKAN ikut dicap BARU — kejadian 2 Agu 2026, Shindo Life "5YearSL2!" rilis
  // 23 Des 2025 (222 hari) tampil BARU karena RoCodes baru memunculkannya hari
  // itu. Sejalan dengan saringan usia pemicu notif/video di fetch-roblox.
  // Kode TANPA tanggal rilis (praktis semua kode Roblox Den — halaman mereka tak
  // pernah memberi tanggal) hanya boleh BARU bila SUMBER menandainya "NEW CODE"
  // (item.srcNew). Tanpa syarat ini, tiap kali kita pertama membaca halaman Den
  // berisi ratusan kode lama, semuanya dicap BARU selama 24 jam — dan itu terjadi
  // bergelombang tiap jam selama backfill Den ke 267 game.
  // Catatan: jalur MOBILE sengaja TETAP memakai firstSeen tanpa syarat, karena di
  // sana kode tak bertanggal (mis. NIKKE/Whiteout dari editorial) memang genuine
  // baru saat ditemukan — tak ada sumber yang menumpahkan ratusan kode lama.
  // Umur penanda NEW dihitung dari kapan SUMBER memasangnya (srcNewAt = stempel
  // "Last checked" halaman Den), bukan dari kapan kita menemukannya. Badge NEW di
  // Den menempel sampai halamannya diperiksa lagi: 2 Agu 2026 Anime Astral
  // Simulator memajang 34 NEW CODE padahal terakhir dicek 31 Juli. Memakai
  // firstSeen di situ akan mencap 34 kode berumur ≥2 hari sebagai BARU.
  // Dipakai bukti PALING TUA di antara keduanya, karena masing-masing hanya batas
  // atas: Den mempertahankan badge NEW berhari-hari (2 Agu 2026: halaman Shindo
  // Life dicek hari itu juga, tapi 7 dari 9 kode ber-NEW rilis 17-26 Juli), jadi
  // srcNewAt saja bisa membuat kode 2 pekan tampak baru; sebaliknya firstSeen
  // saja mencap kode lama sebagai baru begitu halamannya pertama kali kita baca.
  const srcNewMs = Number(item.srcNewAt) || 0;
  const bukti = srcNewMs && firstSeenMs ? Math.min(srcNewMs, firstSeenMs) : srcNewMs || firstSeenMs;
  const newMs = dateMs || (item.bulk || !item.srcNew ? 0 : bukti);
  const { hadiah, syarat } = pisahSyarat(hadiahTanpaCatatan(item.reward)); // catatan status dan syarat Den bukan hadiah
  return {
    ...item, // termasuk source/sources/sourceUrls dari worker (RoCodes &/atau Roblox Den)
    reward: hadiah,
    syarat: item.syarat ?? syarat,
    date,
    name: g.name ?? item.gameName ?? "—",
    icon: robloxIconUrl(item.game),
    gameSlug: g.slug ?? item.game,
    rankMs,
    firstSeenMs,
    isNew: newMs > 0 && NOW_MS - newMs <= NEW_MS,
    verified: item.verified === true || dariResmi,
    konfirmasi: situsKonfirmasi(item, g),
    verifiedResmi: dariResmi, // VERIFIED karena deskripsi resmi, bukan situs editorial
    // Sumbernya gagal ditarik ≥ BASI_HARI hari (`stale`, fetchedAt = tarikan
    // sukses terakhir) → CEK DULU, sama seperti game mobile (audit masalah 14,
    // 16 Des 2026: alone & target-practice-simulator 52 hari, mmv 43 hari, dulu
    // tetap tampil AKTIF). Gangguan sesaat (< 14 hari) tak mengubah apa pun.
    ...(basi ? { srcCheck: true } : {}),
    ...(item.status !== "expired" && mungkinHabis(item.game, item.code, date) ? { cekKuota: true } : {}),
    search: `${g.name ?? ""} ${item.code ?? ""} ${hadiah ?? ""}`.toLowerCase(),
  };
}

async function read() {
  return bacaCache();
}

/** Kode Roblox aktif mentah (tanpa shape) — untuk indeks Cari Cepat. */
export const readRobloxActive = async () => (await read()).active ?? [];

/** Semua kode arsip Roblox, format lama maupun baru. Berkas arsip yang
 * didaftarkan tapi hilang = build gagal (sengaja: lebih baik situs lama tetap
 * tayang daripada ribuan halaman terbit tanpa arsip). */
const arsipMentah = memoOnFiles(ARSIP, async () => {
  const raw = await readJson(CACHE).catch(() => ({}));
  const daftar = berkasArsip(raw);
  if (daftar === null) return raw.archive ?? [];
  const bagian = await Promise.all(daftar.map((rel) => readJson(resolve(DATA_DIR, rel))));
  return bagian.flatMap((b) => b.archive ?? []);
});
// Kode arsip yang terbukti masih jalan di dalam game (uji-vonis.mjs): pindah ke daftar aktif.
const hidupTeruji = memoOnFiles([...ARSIP, UJI], async () => {
  const memo = await readJson(UJI).catch(() => null);
  if (!memo) return [];
  const raw = await readJson(CACHE).catch(() => ({}));
  const aktif = new Set((raw.active ?? []).map((c) => `${c.game}:${String(c.code).toLowerCase()}`));
  return hidupDariArsip(await arsipMentah(), memo, raw.games ?? {}).filter((c) => !aktif.has(`${c.game}:${String(c.code).toLowerCase()}`));
});
export const readRobloxArchive = memoOnFiles([...ARSIP, UJI], async () => {
  const keluar = new Set((await hidupTeruji()).map((c) => `${c.game}:${c.asalArsip}`));
  const semua = await arsipMentah();
  return keluar.size ? semua.filter((c) => !keluar.has(`${c.game}:${c.code}`)) : semua;
});

// Arsip dikelompokkan per game SEKALI per build — halaman game (2.500+) cukup
// mengambil miliknya, bukan menyaring puluhan ribu kode tiap halaman. Urutan
// entri dalam satu game sama dengan urutan di berkas.
const arsipPerGame = memoOnFiles([...ARSIP, UJI], async () => {
  const per = Object.create(null);
  for (const c of await readRobloxArchive()) (per[c.game] ??= []).push(c);
  return per;
});

// --- KODE DARI DESKRIPSI RESMI (Des 2026) ------------------------------------
//
// Kode yang ditulis pengembang di deskripsi resmi game di Roblox, dibaca AI
// (worker/AI-DESKRIPSI.md → data/roblox-deskripsi/kode-ai.json). Syaratnya:
//   1. masih tertulis UTUH di deskripsi TERKINI (terkini.json) — kalau
//      pengembang menghapusnya, kode ikut hilang walau AI belum membaca ulang;
//   2. digolongkan terhadap kode aktif & arsip game itu (golongkanKode): yang
//      juga dicatat sumber lain tampil SEKALI di kelompok resmi dengan badge
//      sumbernya (deskripsi jadi salah satu sumber cross-check), yang sudah
//      diarsip sumber (mati) tak hidup lagi lewat jalur ini.
const DESK_DIR = resolve(DATA_DIR, "roblox-deskripsi");
const FEED_DISCORD = resolve(DATA_DIR, "discord-feed.json");
// Kode berkuota yang diarsipkan vote ✕ massal (worker/baca-vote-kuota.mjs).
const VOTE_KUOTA = resolve(DATA_DIR, "vote-kuota.json");
// Kode like yang batas like-nya sudah lewat, dari jumlah like yang dibaca bot tiap jam (worker/src/kode-like.mjs).
const LIKE = process.env.KODEGG_LIKE ?? resolve(DATA_DIR, "like-roblox.json");
const likeHabis = async (aturan) => kodeLikeHabis(await readJson(LIKE).catch(() => null), aturan);
// Game yang kode like-nya keluar OTOMATIS (KODE_LIKE): developer tak pernah mengumumkannya satu per satu, jadi vonisnya
// harus mengenai kode dari sumber mana pun, bukan cuma yang tercatat di Discord. Blind But Dangerous, 31 Des 2026: Den
// masih mencatat 32klikes aktif di 33.119 like, padahal yang berlaku 33KLIKES. Survive Dr Doom tak ikut: papan resminya
// mengumumkan tiap kode, jadi tetap diputuskan lewat pengumuman itu.
const likeOtomatisHabis = () => likeHabis(KODE_LIKE);
const kodeDivote = async () => {
  const vote = await readJson(VOTE_KUOTA).then((j) => petaVote(j.mati), () => new Map());
  for (const k of await likeHabis()) vote.set(k, null);
  return vote;
};

// VONIS MATI DARI DISCORD RESMI MENANG (17 Des 2026). Kode yang dinyatakan mati
// oleh pengembang — "All codes expire <t:…>" yang sudah lewat, entri manual
// `mati`, "old codes are expired", vote ✕ massal — keluar dari daftar AKTIF
// walau sumber (RoCodes/Den) masih mencatatnya: Den menyajikan halaman basi
// untuk bot (Steal an Anime Pack: 22 kode boost 15 menit–3 jam yang sudah mati
// masih "aktif" di Den). Kode itu lalu tampil di arsip lewat arsipDiscordPerGame.
// Server komunitas (sumber biasa) tak ikut memvonis. Pengumuman ulang yang lebih
// baru menghidupkan lagi (kodeDiscord).
const matiResmi = memoOnFiles([FEED_DISCORD, VOTE_KUOTA, LIKE], async () => {
  let feed = null;
  try {
    feed = await readJson(FEED_DISCORD);
  } catch {
    /* belum ada feed → hanya pengumuman manual */
  }
  const { mati, aktif, lama } = kodeDiscord(feed, { platform: "roblox", divote: await kodeDivote() });
  const kunci = (k) => `${k.game}:${String(k.code).toLowerCase()}`;
  const kode = new Set(mati.filter((k) => !k.komunitas).map(kunci));
  // Developer mematikan SEMUA kode gamenya (Anime Crusaders X, 7 Okt 2026): kode sumber yang
  // lebih tua ikut mati, kecuali yang diumumkan lagi sesudahnya.
  const batas = batasSemuaMati({ platform: "roblox" });
  const hidup = new Set([...aktif, ...lama].flatMap(([g, d]) => (batas.has(g) ? d.map(kunci) : [])));
  const bersama = (c) => matiBersama(c, batas) && !hidup.has(kunci(c));
  const habisLike = await likeOtomatisHabis();
  const like = (c) => habisLike.has(kunci(c));
  // Kapan kode itu mati menurut Discord resminya (ms), 0 bila tidak dinyatakan mati. Vote dan batas like tak ikut.
  const pada = new Map(mati.filter((k) => !k.komunitas && !k.divote).map((k) => [kunci(k), Date.parse(k.matiSejak ?? k.endsAt ?? "") || 0]));
  const matiPada = (game, code) => pada.get(kunci({ game, code })) ?? (batas.has(game) && !hidup.has(kunci({ game, code })) ? batas.get(game) : 0);
  return { mati: (c) => kode.has(kunci(c)) || bersama(c) || like(c), bersama, like, matiPada, batas, pertama: pengumumanPertama(feed, { platform: "roblox" }) };
});
// Kode sumber yang mati bersama semua kode gamenya, atau yang batas like-nya lewat, sebagai entri arsip (sumber &
// hadiahnya tetap). Kapan tepatnya batas like itu lewat tak tercatat → tanggal matinya dibiarkan kosong.
const arsipBersama = memoOnFiles([CACHE, FEED_DISCORD, VOTE_KUOTA, LIKE], async () => {
  const { bersama, like, batas } = await matiResmi();
  const per = Object.create(null);
  for (const c of (await readJson(CACHE).catch(() => ({}))).active ?? []) {
    const massal = bersama(c);
    if (!massal && !like(c)) continue;
    const { check: _c, srcCheck: _s, checkAt: _a, tuaRagu: _t, ...isi } = c;
    (per[c.game] ??= []).push({ ...isi, status: "expired", expiredBy: "sumber", expiredAt: massal ? new Date(batas.get(c.game)).toISOString() : null });
  }
  return per;
});
/** Tanggal & hadiah dari pengumuman resmi pertama, untuk entri yang sumbernya kosong atau telat
 * mencatat. Beda lebih dari 30 hari = kemungkinan kode lama yang namanya dipakai lagi: dibiarkan. */
const lengkapiResmi = (c, pertama) => {
  const r = pertama.get(`${c.game}:${String(c.code).toLowerCase()}`);
  if (!r) return c;
  const telat = c.date ? Date.parse(c.date) - Date.parse(r.date) : 1;
  // Arsip: masa berlaku resmi yang lebih awal menang atas tanggal sumber mengarsipkannya.
  const akhir = Date.parse(r.endsAt ?? ""), dicatat = Date.parse(c.expiredAt ?? "");
  return { ...c, ...(c.status === "expired" && dicatat - akhir > 0 && dicatat - akhir <= 30 * 864e5 ? { expiredAt: r.endsAt } : {}), ...(telat > 0 && telat <= 30 * 864e5 ? { date: r.date } : {}), ...(c.reward || !r.reward ? {} : { reward: r.reward }) };
};
const bacaCache = memoOnFiles([...ARSIP, UJI, FEED_DISCORD, VOTE_KUOTA, LIKE], async () => {
  let raw;
  try {
    raw = await readJson(CACHE);
  } catch {
    return { updatedAt: null, active: [], archive: [], games: {} };
  }
  const { mati } = await matiResmi();
  const teruji = (await hidupTeruji()).filter((c) => !mati(c));
  const active = [...(raw.active ?? []).filter((c) => !mati(c)), ...teruji];
  if (!teruji.length && active.length === (raw.active ?? []).length) return raw;
  const keluar = (raw.active ?? []).length - active.length;
  return { ...raw, active, ...(raw.counts ? { counts: { ...raw.counts, active: Math.max(0, (raw.counts.active ?? active.length + keluar) - keluar) } } : {}) };
});
const DESK = [CACHE, resolve(DATA_DIR, DIR_ARSIP), resolve(DESK_DIR, "kode-ai.json"), resolve(DESK_DIR, "terkini.json"), FEED_DISCORD, VOTE_KUOTA, LIKE];

// ARSIP DARI DISCORD (Des 2026): kode yang diumumkan developer di Discord tapi
// sudah mati — lewat masa berlakunya, ditandai mati di pengumuman manual (kupon
// kuota kecil berbulan-bulan lalu), atau kuota kecil yang lewat jendela 2 harinya
// ("habis"). Ikut tampil di arsip halaman game supaya arsip jadi database lengkap,
// walau sumber kode Roblox (RoCodes/Den) tak pernah mencatatnya (Native Southerner
// NOSLEEP). Kode "habis" yang masih dicatat aktif sumber lain tak ikut.
const arsipDiscordPerGame = memoOnFiles([FEED_DISCORD, VOTE_KUOTA, LIKE], async () => {
  let feed = null;
  try {
    feed = await readJson(FEED_DISCORD);
  } catch {
    /* belum ada feed → hanya pengumuman manual */
  }
  const { mati, habis } = kodeDiscord(feed, { platform: "roblox", divote: await kodeDivote() });
  const per = Object.create(null), like = await likeHabis();
  for (const [k, oleh] of [...mati.map((k) => [k, k.divote && !like.has(`${k.game}:${String(k.code).toLowerCase()}`) ? "vote" : "sumber"]), ...habis.map((k) => [k, "kuota"])]) {
    const sumber = k.komunitas ? DISCORD_KOMUNITAS : DISCORD_RESMI;
    (per[k.game] ??= []).push({
      game: k.game, code: k.code, reward: k.reward ?? null, status: "expired", expiredBy: oleh,
      expiredAt: oleh === "kuota" ? k.habisSejak : k.matiSejak ?? k.endsAt ?? k.date, endsAt: k.endsAt ?? null, date: k.date, firstSeenAt: k.date,
      source: sumber, sources: [sumber], sourceUrl: k.url ?? null, sourceUrls: k.url ? { [sumber]: k.url } : {},
      ...(oleh === "kuota" ? { kuota: true } : {}),
    });
  }
  // Kode DESKRIPSI yang diarsipkan vote pemain (tak tercatat di sumber mana pun).
  try {
    for (const v of Object.values((await readJson(VOTE_KUOTA)).mati ?? {})) {
      if (v.dari !== "deskripsi") continue;
      (per[v.game] ??= []).push({
        game: v.game, code: v.code, reward: v.hadiah ?? null, status: "expired", expiredBy: "vote",
        expiredAt: v.at, date: v.sejak ?? null, firstSeenAt: v.sejak ?? v.at, source: null, sources: [], sourceUrl: null, sourceUrls: {},
      });
    }
  } catch {
    /* belum ada vote yang mengarsipkan apa pun */
  }
  return per;
});
// Hasilnya per game: daftar kode yang SEKARANG tertulis di deskripsi resmi,
// urut seperti di deskripsi (susunan halaman 16 Des 2026: kelompok "Kode resmi
// dari deskripsi game" di paling atas). Tiap entri membawa `aktif` = kode aktif
// (persis, ejaan sumber) yang ia wakili bila sumber lain juga mencatatnya —
// sama persis, beda huruf besar/kecil/tanda baca, atau disingkat sumber
// (kodeMirip). Kode yang sudah diarsip sumber (golongan "arsip") tak masuk:
// arsip tetap diputuskan sumber, deskripsi pengembang sering basi.
// Arsip tanpa vonis sumber mana pun, jadi tak menyembunyikan kode yang developer tulis: "hilang" (lihat di
// bawah), dan kode yang cuma pernah ada di situs editorial (diarsip karena 7 hari tanpa sumber lain, atau karena
// situs lain menyatakannya expired). Pengumuman developer yang lebih baru menang atas keduanya.
const bukanVonis = (c) => c.expiredBy === "hilang" || (c.editorial === true && (c.expiredBy === "cek-mandek" || c.expiredBy === "editorial"));
const olahDeskripsi = memoOnFiles(DESK, async () => {
  const per = Object.create(null);
  const hapus = Object.create(null); // kode yang DIHAPUS pengembang dari deskripsinya → arsip
  let ai, terkini;
  try {
    [ai, terkini] = await Promise.all([readJson(resolve(DESK_DIR, "kode-ai.json")), readJson(resolve(DESK_DIR, "terkini.json"))]);
  } catch {
    return { per, hapus }; // belum ada data deskripsi → fitur diam
  }
  const raw = await read();
  const divote = await kodeDivote(), habisLike = await likeOtomatisHabis();
  const aktifPer = Object.create(null);
  const arsipPer = Object.create(null);
  for (const c of raw.active ?? []) (aktifPer[c.game] ??= []).push(c.code);
  // Arsip "hilang" TIDAK ikut menyembunyikan: itu bukan vonis sumber, cuma
  // kode yang lenyap dari halaman sumber (paling sering halaman Den) tanpa
  // dinyatakan expired. Aturan pemilik situs: kode resmi masuk arsip kalau
  // SUMBER yang mengarsipnya. Diukur 16 Des 2026: 83 dari 135 kode deskripsi
  // yang tersembunyi tertahan oleh arsip "hilang" (mis. 1-bow-forge COSMIC).
  // Kode yang HILANG dari halaman sumber (arsip "hilang"): kapan hilangnya.
  // Dipakai kode Discord di bawah, bukan kode deskripsi.
  const hilangPer = Object.create(null);
  const lenyap = (raw.active ?? []).filter((c) => c.hilangSejak); // masih dalam masa tenggang
  for (const c of await readRobloxArchive()) {
    if (!bukanVonis(c)) (arsipPer[c.game] ??= []).push(c.code);
    else if (c.expiredBy === "hilang") { (hilangPer[c.game] ??= new Map()).set(String(c.code).toLowerCase(), c); lenyap.push(c); }
  }
  const massal = hilangMassal(lenyap);
  // Deskripsi sering lupa diperbarui: kode yang sudah dinyatakan mati di Discord resminya SESUDAH kode itu ditulis
  // di deskripsi tidak tampil lagi (Survive Dr Doom, 24 Des 2026: "Older update and holiday codes have expired").
  const { matiPada } = await matiResmi();
  for (const [g, h] of Object.entries(ai?.hasil ?? {})) {
    const teks = terkini?.game?.[g]?.teks;
    if (!teks || !raw.games?.[g]) continue;
    // Hanya bila tak ada sumber lain yang mencatatnya (aktif maupun arsip): yang
    // dicatat sumber tetap diputuskan sumbernya.
    const arsipkan = (k, dihapus) => {
      if (golongkanKode(k.kode, aktifPer[g], arsipPer[g]).jenis !== "baru" || kodeMirip(k.kode, aktifPer[g] ?? [])) return;
      (hapus[g] ??= []).push({
        game: g, code: k.kode, reward: k.hadiah ?? null, status: "expired", expiredBy: "hilang",
        expiredAt: dihapus ?? null, date: k.sejak ?? null, firstSeenAt: k.sejak ?? dihapus ?? null,
        source: null, sources: [], sourceUrl: null, sourceUrls: {},
      });
    };
    for (const k of h.hapus ?? []) arsipkan(k, k.dihapus);
    for (const k of h.kode ?? []) {
      if (!munculUtuh(teks, k.kode)) { arsipkan(k, terkini.game[g].sejak); continue; } // sudah dihapus pengembang, AI belum membaca ulang
      const { jenis, cocok } = golongkanKode(k.kode, aktifPer[g], arsipPer[g]);
      if (jenis === "arsip") continue;
      if (matiPada(g, k.kode) > (Date.parse(k.sejak ?? "") || Infinity)) continue;
      const mirip = jenis === "baru" ? kodeMirip(k.kode, aktifPer[g]) : null;
      const aktif = jenis === "aktif" || jenis === "ejaan-aktif" ? cocok : mirip;
      // Di-✕ ramai-ramai oleh pemain dan tak ada sumber lain yang mencatatnya aktif →
      // arsip (arsipDiscordPerGame); ditulis lagi sesudahnya → tampil lagi.
      if (!aktif && matiOlehVote(divote, g, k.kode, k.sejak)) {
        if (habisLike.has(`${g}:${k.kode.toLowerCase()}`)) arsipkan(k, null); // tak ada catatan vote yang mengarsipkannya
        continue;
      }
      // `kembar` = kode aktif LAIN yang ejaannya cuma beda tanda baca atau
      // singkatan dari kode resmi ini — sumber yang berbeda mencatat kode yang
      // sama dengan ejaan masing-masing (Anime Eternal: RoCodes "Update60Part4",
      // Den "Update60P4"). Halaman menyatukannya ke kartu resmi sebagai ejaan
      // lain, supaya satu kode tak tampil dua kali.
      const kembar = aktif ? (aktifPer[g] ?? []).filter((x) => x !== aktif && (kunciKode(x) === kunciKode(k.kode) || kodeMirip(k.kode, [x]))) : [];
      (per[g] ??= []).push({ code: k.kode, reward: k.hadiah ?? null, sejak: k.sejak, sebelum: !!k.sebelum, aktif: aktif ?? null, kembar });
    }
  }
  // KODE DARI DISCORD RESMI (17 Des 2026): pengumuman developer yang di-Follow
  // ke server KodeGG (worker/src/sources/discord-resmi.mjs: ≤30 hari, masa
  // berlaku & "old codes expired" dihormati). Digolongkan sama seperti kode
  // deskripsi: yang sudah diarsip sumber tak masuk; yang juga ada di deskripsi
  // cuma menambah tautan pengumumannya + hadiah resminya ke entri itu.
  let feed = null;
  try {
    feed = await readJson(FEED_DISCORD);
  } catch {
    /* belum ada feed → bagian ini diam */
  }
  const dc = kodeDiscord(feed, { platform: "roblox", divote: await kodeDivote() });
  // Pengumuman TERBARU dulu (ACX 17 Des: DELAYSADERSCHRISTMAS sempat di urutan 3,
  // di belakang kode 15 & 16 Des). Urutan akhir kelompok resmi (deskripsi + Discord
  // dicampur) = tanggal keluar, terbaru dulu: urutResmi di loadRobloxGame.
  const terbaru = (a, b) => (Date.parse(b[1].date) || 0) - (Date.parse(a[1].date) || 0);
  const lamaDc = [...dc.lama].flatMap(([g, d]) => d.map((k) => [g, { ...k, lama: true }])).sort(terbaru);
  const baruDc = [...dc.aktif].flatMap(([g, d]) => d.map((k) => [g, k])).sort(terbaru);
  for (const [g, k] of [...baruDc, ...lamaDc]) {
    // Server "komunitas" (tak terbukti resmi) tak masuk kelompok kode resmi.
    if (!raw.games?.[g] || k.komunitas) continue;
    {
      // Disalin tangan dari deskripsi gamenya: jalurnya sama dengan pengumuman Discord, tapi sumbernya
      // deskripsi (Reel for Soccer Cards FROZEN, 29 Des 2026: sempat tertulis "via Discord resmi").
      const diDeskripsi = dariDeskripsiGame(k.server);
      const sama = (per[g] ?? []).find((x) => x.code.toLowerCase() === k.code.toLowerCase());
      if (sama) {
        Object.assign(sama, { urlDiscord: diDeskripsi ? null : k.url, rewardResmi: k.reward ?? null, endsAt: k.endsAt ?? sama.endsAt ?? null, sejakDiscord: sama.sejakDiscord ?? k.date, ...(k.tungguRestart ? { tungguRestart: k.tungguRestart } : {}) });
        continue;
      }
      // `namaLama`: kode baru yang memakai lagi nama kode mati (Car Dealership Tycoon HAPPYHOLIDAYS, 23 Des 2026; HappyHolidays
      // mati sejak 2022). Ditandai per kode, bukan dari tanggal: pesan lama yang di-Forward tercatat dengan tanggal hari ini.
      const { jenis, cocok } = golongkanKode(k.code, aktifPer[g], k.namaLama ? [] : arsipPer[g]);
      if (jenis === "arsip") continue;
      // Beda dengan deskripsi (yang menggambarkan keadaan SEKARANG), pengumuman
      // Discord cuma keadaan SAAT DIUMUMKAN. Kode yang kemudian hilang dari
      // sumber (arsip "hilang" yang lebih baru dari pengumumannya) dianggap mati
      // — kasus Fish It 2NDBIRTHDAY: diumumkan 29 Nov, hilang dari Den 14 Des.
      // Pengumuman ULANG sesudah kode itu hilang tetap menghidupkannya. Hilang massal dan kode yang
      // terlihat masih aktif sesudahnya: lib/hilang.mjs.
      const dicatatAktif = jenis === "aktif" || jenis === "ejaan-aktif";
      const lenyapnya = hilangPer[g]?.get(k.code.toLowerCase());
      const nasib = dicatatAktif ? "tampil" : nasibHilang(k, lenyapnya, massal);
      if (nasib === "mati") continue;
      // Pengumuman >30 hari hanya mengonfirmasi kode yang sumber masih catat aktif, atau yang belum
      // lama ini terlihat di daftar aktif resmi. Kecuali yang kata developernya tak pernah habis (Mighty Omega 100tp, 29 Des 2026).
      if (k.lama && !dicatatAktif && !k.masihAktif && !k.permanen) continue;
      const mirip = jenis === "baru" ? kodeMirip(k.code, aktifPer[g]) : null;
      const aktif = jenis === "aktif" || jenis === "ejaan-aktif" ? cocok : mirip;
      const kembar = aktif ? (aktifPer[g] ?? []).filter((x) => x !== aktif && (kunciKode(x) === kunciKode(k.code) || kodeMirip(k.code, [x]))) : [];
      // Pengumumannya tak menyebut hadiah → yang pernah dicatat sumbernya sebelum kodenya lenyap.
      (per[g] ??= []).push({ code: k.code, reward: k.reward ?? lenyapnya?.reward ?? null, rewardResmi: hadiahSamar(k.reward) ? null : k.reward ?? null, sejak: k.date, sebelum: false, aktif: aktif ?? null, kembar, dari: "discord", ...(diDeskripsi ? { diDeskripsi: true } : {}), ...(k.permanen ? { permanen: true } : {}), ...(k.masihAktif ? { masihAktif: true } : {}), ...(k.tungguRestart ? { tungguRestart: k.tungguRestart } : {}), urlDiscord: k.url, endsAt: k.endsAt ?? null, cekKuota: !!k.cekKuota, ...(nasib === "ragu" ? { ragu: true } : {}), batas: k.batas ?? null });
    }
  }
  return { per, hapus };
});
const bacaDeskripsi = async () => (await olahDeskripsi()).per;
/** Semua kode resmi dari deskripsi per game (dipakai indeks Cari Cepat & halaman game). */
export const kodeDeskripsiPerGame = bacaDeskripsi;

// Jumlah kode aktif per game, sama dengan yang tertulis di halamannya: kode dari sumber ditambah kode yang
// hanya ditulis developer. Tanpa yang kedua, game yang kodenya cuma ada di deskripsi resmi (Build an Army)
// tampil "0 kode" di daftar game dan hilang dari hub genre.
const aktifPerGame = memoOnFiles(DESK, async () => {
  const n = Object.create(null);
  for (const c of (await read()).active ?? []) n[c.game] = (n[c.game] ?? 0) + 1;
  for (const [g, d] of Object.entries(await bacaDeskripsi())) {
    const hanyaDeveloper = d.filter((k) => !k.aktif).length;
    if (hanyaDeveloper) n[g] = (n[g] ?? 0) + hanyaDeveloper;
  }
  return n;
});

// Kode yang diumumkan di DISCORD RESMI tapi belum dicatat sumber mana pun, dalam
// bentuk rekaman kode biasa — supaya ikut "Baru masuk" beranda & "kode minggu ini",
// berurut menurut tanggal pengumumannya (17 Des 2026: ACX DELAYSADERSCHRISTMAS
// sudah tayang di halaman gamenya tapi tak muncul di beranda, karena beranda hanya
// membaca kode dari sumber). Begitu sumber mencatatnya, kartu sumber yang dipakai.
// Game Roblox yang pengumuman Discord resminya masuk ke feed kita (≤30 hari): kode barunya
// dibaca jalur cepat tiap 10 menit dan langsung dideploy, jadi halamannya boleh menulis
// "biasanya tampil dalam 15 menit" (lib/deskripsi-meta.mjs). Pesan yang dihapus, pesan Follow,
// dan server komunitas (belum terbukti resmi) tak dihitung.
export const gameDiscordCepat = memoOnFiles([FEED_DISCORD], async () => {
  let feed = null;
  try {
    feed = await readJson(FEED_DISCORD);
  } catch {
    return new Set();
  }
  const batas = Date.now() - 30 * 864e5;
  return new Set((feed?.pesan ?? []).filter((p) => p.platform === "roblox" && p.game && !p.dihapus && !p.komunitas && p.jenis !== "follow" && Date.parse(p.waktu) >= batas).map((p) => p.game));
});

const kodeDiscordSaja = memoOnFiles(DESK, async () => {
  const out = [];
  for (const [g, arr] of Object.entries(await bacaDeskripsi())) {
    for (const k of arr) {
      if (k.dari !== "discord" || k.aktif) continue;
      out.push({
        game: g, code: k.code, reward: k.rewardResmi || k.reward || null,
        date: k.sejak, firstSeenAt: k.sejak, endsAt: k.endsAt ?? null,
        // Sumbernya ditandai lewat dariDiscord/urlDiscord saja (CodeRow menulis
        // "via Discord resmi" sekali) — sama dengan kartu kelompok resmi di halaman game.
        dariDeskripsi: !!k.diDeskripsi, dariDiscord: !k.diDeskripsi, urlDiscord: k.urlDiscord ?? null,
        ...(k.cekKuota ? { cekKuota: true } : {}),
        ...(k.tungguRestart ? { tungguRestart: k.tungguRestart } : {}),
        ...(k.ragu ? { srcCheck: true } : {}),
        ...(k.batas ? { batas: k.batas } : {}),
      });
    }
  }
  return out;
});

/** "game|KODE" kode aktif (ejaan sumber) yang juga tertulis di deskripsi resmi
 * game — termasuk ejaan kembarnya. Dasar VERIFIED dari deskripsi (lihat shape). */
export const kodeResmiTerkonfirmasi = memoOnFiles(DESK, async () => {
  const set = new Set();
  for (const [g, arr] of Object.entries(await bacaDeskripsi())) {
    for (const k of arr) {
      if (k.aktif) set.add(`${g}|${k.aktif}`);
      for (const x of k.kembar ?? []) set.add(`${g}|${x}`);
    }
  }
  return set;
});

// --- HALAMAN YANG LAYAK DIINDEKS ---------------------------------------------
//
// Halaman game tanpa kode aktif yang kodenya sudah lama mati diberi noindex
// (halamannya tetap ada untuk pembaca & tautan) dan dikeluarkan dari sitemap,
// supaya jatah crawl Google terpakai untuk halaman yang berisi kode.
//
// Ambang 30 hari, bukan "begitu kosong": terukur 13 Des 2026, 22 dari 63 game
// tanpa kode aktif baru kehabisan kode < 14 hari lalu — banyak yang segera
// dapat kode baru. Kalau langsung noindex, halamannya keluar-masuk indeks, dan
// halaman yang pernah di-noindex butuh berminggu-minggu untuk kembali.
const NOINDEX_SETELAH_HARI = 30;
// ...TAPI game yang masih ramai tak pernah di-noindex (keputusan pemilik situs
// 16 Des 2026). Orang tetap mencari "kode <game>" walau sedang tak ada kode,
// halamannya tetap menjawab ("belum ada kode aktif, ini arsipnya, dicek tiap
// jam"), dan begitu kode baru keluar halaman yang sudah terindeks langsung
// siap — halaman yang pernah di-noindex butuh berminggu-minggu untuk kembali.
// Saat diukur, aturan lama me-noindex Adopt Me (343 rb pemain) dan Murder
// Mystery 2 (105 rb). Jatah crawl tetap dihemat dari game kecil yang mati.
// Pemain 0/tak diketahui dihitung sepi.
const PEMAIN_TETAP_INDEKS = 1000;

// Kapan kode TERAKHIR sebuah game mati (expiredAt terbaru di arsipnya), ms.
const kematianTerakhir = memoOnFiles(ARSIP, async () => {
  const mati = Object.create(null);
  for (const c of await readRobloxArchive()) {
    const t = Date.parse(c.expiredAt ?? "") || 0;
    if (t > (mati[c.game] ?? 0)) mati[c.game] = t;
  }
  return mati;
});

/** Layak diindeks: punya kode aktif ATAU masih ramai — ≥PEMAIN_TETAP_INDEKS pemain —
 * ATAU kode terakhirnya mati < NOINDEX_SETELAH_HARI hari lalu.
 * Game yang sudah TUTUP (hilang dari Roblox) tetap diindeks selama kita punya kodenya, aktif atau arsip: halamannya
 * bilang terus terang bahwa gamenya tutup (GameTutup.astro), dan itu jawaban yang dicari orang (keputusan pemilik
 * situs, 22 Des 2026). Ia tetap tak ditawarkan di daftar, hub genre, pencarian, dan "game serupa". */
export function robloxIndexable({ activeCount, hilang, lastDeathMs, players }, now = Date.now()) {
  if (hilang) return activeCount > 0 || lastDeathMs > 0;
  if (activeCount > 0) return true;
  if ((players ?? 0) >= PEMAIN_TETAP_INDEKS) return true;
  return now - (lastDeathMs || 0) < NOINDEX_SETELAH_HARI * 864e5;
}

// Pemecah seri srcNew disisipkan SEBELUM firstSeen, menyamai terbaruDulu di
// worker/make-videos.mjs — kalau tidak, urutan kartu di situs berbeda dari urutan
// kartu di video, dan pembaca yang menonton lalu membuka halaman game melihat dua
// daftar "terbaru" yang bertentangan. Alasan sinyalnya dipercaya ada di sana.
/**
 * Tanggal KELUAR kode resmi (ms) = kemunculan paling awal yang diketahui: pengumuman
 * Discord resmi, pertama tertulis di deskripsi game, atau tanggal sumber (RoCodes/Den)
 * bila kode itu juga mereka catat. 0 = tak diketahui.
 */
export function tanggalResmiMs(c) {
  const t = [c.dariDeskripsi ? Date.parse(c.deskripsiSejak ?? "") : NaN, Date.parse(c.discordSejak ?? ""), c.terkonfirmasi ? c.rankMs : NaN];
  const ada = t.filter((x) => Number.isFinite(x) && x > 0);
  return ada.length ? Math.min(...ada) : 0;
}
/**
 * Kelompok "Kode resmi" diurut murni tanggal keluar, TERBARU di atas — kode
 * deskripsi dan kode Discord dicampur (permintaan pemilik situs 17 Des 2026: kode
 * deskripsi baru sejam sesudah kode Discord tampil di atasnya). Kode yang sama di
 * deskripsi DAN Discord = satu kartu berlabel keduanya, tanggalnya yang paling awal.
 */
// Kode yang kuotanya mungkin sudah habis turun ke bawah yang masih jalan (18 Des 2026).
export const urutResmi = (daftar) => daftar.sort((a, b) => (a.cekKuota ? 1 : 0) - (b.cekKuota ? 1 : 0) || tanggalResmiMs(b) - tanggalResmiMs(a));

const bySort = (a, b) =>
  b.rankMs - a.rankMs || (b.srcNew === true ? 1 : 0) - (a.srcNew === true ? 1 : 0) || b.firstSeenMs - a.firstSeenMs;

/**
 * Hadiah satu kartu resmi. Tulisan developer di pengumuman Discord menang (verbatim, dan sumber sering cuma
 * "Rewards not confirmed"), lalu hadiah sumber, lalu hadiah di deskripsi game. Kecuali hadiah sumbernya cuma dugaan
 * Roblox Den ("Likely rewards: …"): deskripsi yang menyebut angka menang (26 Des 2026: Southwest Florida CHRISTMAS26
 * resminya $150,000, dugaan Den 50,000 Cash). Yang samar ("free gems", "FREE LUCKY SPINS") tetap kalah dari dugaan. Murni.
 * @param {{reward?: string|null, rewardResmi?: string|null, dari?: string}} k  entri kodeDeskripsiPerGame
 * @param {{reward?: string|null}|null} [a]  kartu sumber untuk kode yang sama
 */
export function hadiahKartu(k, a = null) {
  const spesifik = k.dari !== "discord" && /\d/.test(k.reward ?? "") && !hadiahSamar(k.reward);
  if (!k.rewardResmi && spesifik && /^\s*likely rewards?\b/i.test(a?.reward ?? "")) return k.reward;
  return k.rewardResmi || a?.reward || k.reward;
}

/**
 * Kartu kelompok resmi satu game: kode yang ditulis developer (deskripsi game / Discord resmi),
 * dilebur dengan kartu sumber lain yang mencatat kode yang sama. Dipakai halaman game DAN
 * daftar lintas game (kartuLintasGame), supaya satu kode bersumber & berlabel sama di mana pun
 * (18 Des 2026: Exoria GUILDUPDATE di beranda cuma "via Roblox Den").
 * @param {object[]} active  kartu aktif game itu (sudah lewat shape)
 * @param {object[]} [daftar] kodeDeskripsiPerGame()[id]
 * @returns {{resmi: object[], terpakai: Set<string>, urlDeskripsi: string|null}} terpakai = kode sumber yang sudah dilebur
 */
function kartuResmi(id, g, active, daftar) {
  const urlDeskripsi = g.rootPlaceId ? `https://www.roblox.com/games/${g.rootPlaceId}/` : g.placeId ? `https://www.roblox.com/games/${g.placeId}/` : null;
  const perKode = new Map(active.map((c) => [c.code, c]));
  const terpakai = new Set();
  const resmi = [];
  for (const k of daftar ?? []) {
    const a = k.aktif ? perKode.get(k.aktif) : null;
    if (a && terpakai.has(a.code)) continue;
    const reward = hadiahKartu(k, a);
    const dasar = {
      dariDeskripsi: k.dari !== "discord" || !!k.diDeskripsi,
      dariDiscord: (k.dari === "discord" && !k.diDeskripsi) || !!k.urlDiscord,
      urlDiscord: k.urlDiscord ?? null,
      // Kode berkuota lewat masa aktifnya (TINGKAT_KUOTA) → CEK DULU.
      cekKuota: !!k.cekKuota || mungkinHabis(id, k.code, k.sejak),
      tungguRestart: k.tungguRestart ?? null,
      batas: k.batas ?? null, // kuota kodenya (angka) / true = terbatas tanpa angka
      deskripsiSejak: k.sejak,
      deskripsiSebelum: k.sebelum,
      // Tanggal pengumuman Discord resmi (juga untuk kode deskripsi yang diumumkan di Discord).
      discordSejak: k.dari === "discord" ? k.sejak : k.sejakDiscord ?? null,
      urlDeskripsi,
      search: `${g.name ?? ""} ${k.code} ${reward ?? ""}`.toLowerCase(),
    };
    if (a) {
      terpakai.add(a.code);
      const beda = k.code !== a.code;
      const kartu = { ...a, ...dasar, code: k.code, altCode: beda ? a.code : (a.altCode ?? null), altDariSumber: beda, reward, endsAt: k.endsAt ?? a.endsAt ?? null, terkonfirmasi: true, ...(k.masihAktif || a.editorial ? { check: false, srcCheck: false } : {}) }; // editorial: CEK DULU-nya cuma karena belum ada yang mengonfirmasi
      // Kartu kembar (ejaan lain dari sumber lain) dilebur ke sini: sumbernya
      // digabung, ejaannya jadi "ejaan lain" bila slot itu masih kosong.
      // Status: VERIFIED bila salah satu terverifikasi; CEK DULU dari sumber
      // (srcCheck) tetap tampil bila salah satu sumber meragukannya, tapi
      // keraguan umur (`check`) hanya bertahan bila keduanya ragu — sumber
      // kedua yang masih mendaftarkannya adalah pembelaan.
      for (const kode of k.kembar ?? []) {
        const b = perKode.get(kode);
        if (!b || terpakai.has(b.code)) continue;
        terpakai.add(b.code);
        kartu.sources = [...new Set([...(kartu.sources ?? [kartu.source]), ...(b.sources ?? [b.source])])];
        kartu.sourceUrls = { ...(b.sourceUrls ?? {}), ...(kartu.sourceUrls ?? {}) };
        if (!kartu.altCode) Object.assign(kartu, { altCode: b.code, altDariSumber: true });
        kartu.verified = kartu.verified || b.verified;
        kartu.konfirmasi = [...new Map([...(b.konfirmasi ?? []), ...(kartu.konfirmasi ?? [])].map((x) => [x.nama, x])).values()];
        kartu.check = !!(kartu.check && b.check);
        kartu.srcCheck = !!(kartu.srcCheck || b.srcCheck);
        kartu.reward ||= b.reward;
        kartu.search += ` ${b.code.toLowerCase()}`;
      }
      resmi.push(kartu);
    } else {
      resmi.push({ ...dasar, game: id, code: k.code, reward, endsAt: k.endsAt ?? null, terkonfirmasi: false, ...(k.ragu ? { srcCheck: true } : {}), name: g.name, icon: robloxIconUrl(id), gameSlug: g.slug ?? id });
    }
  }
  return { resmi, terpakai, urlDeskripsi };
}

// Deskripsi semua game pertama kali dipotret saat ini; kode yang sudah tertulis umurnya tak diketahui.
const POTRET_DESKRIPSI = Date.parse("2026-12-15T16:10:00Z");
// Semua kartu aktif lintas game, terbaru dulu, tanpa yang diragukan (CEK DULU) dan tanpa game
// yang sudah hilang dari Roblox. Di-memo: dipakai beranda, halaman Roblox, dan tiap hub genre.
const kartuLintasGame = memoOnFiles(DESK, async () => {
  const raw = await read();
  const games = raw.games ?? {};
  const terkonfirmasi = await kodeResmiTerkonfirmasi();
  const resmiPer = await kodeDeskripsiPerGame();
  const per = Object.create(null);
  for (const c of raw.active ?? []) (per[c.game] ??= []).push(shape(c, games, terkonfirmasi));
  const out = [];
  for (const id of new Set([...Object.keys(per), ...Object.keys(resmiPer)])) {
    const g = games[id] ?? {};
    if (g.hilangSejak) continue;
    const { resmi, terpakai } = kartuResmi(id, g, per[id] ?? [], resmiPer[id]);
    const awalGame = Math.min(...(per[id] ?? []).map((c) => c.firstSeenMs || Infinity));
    for (const k of resmi) {
      if (k.terkonfirmasi) { out.push(k); continue; }
      // Hanya dari developer: tanggalnya = kapan diumumkan. Umur kode deskripsi tak diketahui
      // bila ia sudah ada saat deskripsinya PERTAMA kali kita lihat (`deskripsiSebelum`, potret
      // pertama 15 Des 2026, atau gamenya baru masuk katalog) → di ujung daftar, tak BARU.
      const sejakMs = Date.parse(k.deskripsiSejak ?? "") || 0;
      const umurGelap = !k.discordSejak && (k.deskripsiSebelum || sejakMs <= POTRET_DESKRIPSI || (Number.isFinite(awalGame) && awalGame >= sejakMs - 2 * 36e5));
      const { rankMs, firstSeenMs, isNew } = shape({ game: id, date: umurGelap ? null : k.discordSejak ?? k.deskripsiSejak, bulk: umurGelap }, games);
      out.push({ ...k, rankMs, firstSeenMs, isNew });
    }
    for (const c of per[id] ?? []) if (!terpakai.has(c.code)) out.push(c);
  }
  return out.filter((c) => !c.check && !c.srcCheck && !c.cekKuota).sort(bySort);
});

/** Kode terbaru tiap game (bertanggal, tak diragukan): Map id → kartu. Dipakai deskripsi halaman. */
export const kodeTerbaruPerGame = memoOnFiles(DESK, async () => {
  const m = new Map();
  for (const c of await kartuLintasGame()) if (c.rankMs > 0 && !m.has(c.game)) m.set(c.game, c); // sudah terurut
  return m;
});

const tautanGame = memoOnFiles(DESK, async () => {
  const { games = {} } = await read();
  const terbaru = await kodeTerbaruPerGame();
  const katalog = new Map((await loadRobloxCatalog()).filter((g) => g.indexable && !g.hilang && g.activeCount > 0).map((g) => [g.id, g]));
  const ringkas = (id) => ({ id, nama: games[id].name, slug: games[id].slug ?? id, aktif: katalog.get(id).activeCount, ms: terbaru.get(id)?.rankMs ?? 0 });
  return {
    baru: [...terbaru.keys()].filter((id) => katalog.has(id)).slice(0, 40).map(ringkas),
    populer: [...katalog.values()].sort((a, b) => b.players - a.players).slice(0, 40).map((g) => ringkas(g.id)),
  };
});
/** Tautan bawah halaman game: baru dapat kode & teramai, tanpa game itu sendiri, yang sudah
 * ditaut di halaman (`kecuali`), maupun yang dobel di antara keduanya. */
export async function loadRobloxTautan(id, kecuali = [], n = 12) {
  const { baru, populer } = await tautanGame();
  const sudah = new Set([id, ...kecuali]);
  const ambil = (list) => list.filter((g) => !sudah.has(g.id)).slice(0, n).map((g) => (sudah.add(g.id), g));
  return { baru: ambil(baru), populer: ambil(populer) };
}

/** Homepage: N kode Roblox terbaru lintas game + hitungan. Diversifikasi: maks
 * 2 kode per game supaya satu game yang baru drop banyak kode tak memborong
 * section (showcase lebih banyak game). */
export async function loadRobloxHome(limit = 8) {
  const raw = await read();
  const games = raw.games ?? {};
  // Kode yang sumbernya ragukan TIDAK masuk etalase. Section ini penempatan
  // paling menonjol di seluruh situs, dan Roblox Den menerangkan status CHECK
  // sebagai "This code has likely expired" — memajangnya sebagai "kode terbaru"
  // berarti menawarkan kode yang sumber kita sendiri duga sudah mati.
  // Halaman "kode minggu ini" sudah menyaring keduanya sejak awal; beranda
  // tertinggal, dan justru beranda yang paling banyak dilihat.
  // Kodenya tak hilang — tetap tampil di halaman gamenya, lengkap dg badge
  // CEK DULU supaya pembaca tahu harus mencoba dulu.
  //
  // Game yang sudah HILANG dari Roblox ikut disaring dari etalase, dengan alasan
  // yang sama seperti kode CHECK: kode untuk experience yang menjawab "Content not
  // accessible" tak bisa dipakai siapa pun. Halaman gamenya tetap ada, dengan
  // peringatan. (Kedua saringan ada di kartuLintasGame.)
  const active = await kartuLintasGame();
  const perGame = {};
  const top = [];
  for (const c of active) {
    if (limit && top.length >= limit) break;
    const n = (perGame[c.game] = (perGame[c.game] ?? 0) + 1);
    if (n <= 2) top.push(c);
  }
  // TRENDING Roblox: game teramai (pemain konkuren realtime, di-refresh tiap jam
  // di worker). Dinamis — urutan otomatis berubah saat popularitas bergeser.
  const activeByGame = await aktifPerGame();
  const trending = Object.entries(games)
    .filter(([, g]) => !g.hilangSejak)
    .map(([gid, g]) => ({
      id: gid,
      name: g.name,
      slug: g.slug ?? gid,
      icon: robloxIconUrl(gid),
      players: g.players ?? 0,
      genre: rbxGenreLabel(g.genres?.[0]),
      verified: g.verified === true,
      codeCount: activeByGame[gid] ?? 0,
    }))
    .sort((a, b) => b.players - a.players)
    .slice(0, 12); // beranda: 12 di komputer, 8 di HP

  return {
    updatedAt: raw.updatedAt ?? null,
    counts: raw.counts ?? { active: active.length, archived: (await readRobloxArchive()).length, games: Object.keys(games).length },
    top,
    trending,
    // Game yang sudah hilang dari Roblox tak dihitung, sama dengan daftar di halaman /roblox/.
    gamesCount: Object.values(games).filter((g) => !g.hilangSejak).length,
  };
}

// Label genre Roblox (istilah game, sama ID/EN) untuk kartu.
// `shooter`, `strategy`, dan `obby` masuk sejak genre diambil dari taksonomi
// resmi Roblox (genre_l1/genre_l2) alih-alih ditebak dari nama game — tiga kunci
// itu memang ada di sana dan sebelumnya tak punya padanan di sini.
const RBX_GENRE = { anime: "Anime", rpg: "RPG", sports: "Sports", fighting: "Fighting", td: "Tower Defense", simulator: "Simulator", adventure: "Adventure", survival: "Survival", casual: "Casual", roleplay: "Roleplay", moba: "MOBA", horror: "Horror", shooter: "Shooter", strategy: "Strategy", obby: "Obby" };
function rbxGenreLabel(key) {
  if (!key) return "";
  return RBX_GENRE[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
}

/** Kartu game Roblox untuk halaman Favorit (bentuk selaras loadCatalog): dipakai
 * agar game Roblox yang difavoritkan ikut tampil di /saved. platform:"roblox"
 * menandai URL /roblox/<slug>. */
export async function loadRobloxSavedCards() {
  const raw = await read();
  return Object.entries(raw.games ?? {}).map(([gid, g]) => ({
    id: gid,
    name: g.name,
    slug: g.slug ?? gid,
    cover: robloxIconUrl(gid),
    genreLabels: (g.genres ?? []).map(rbxGenreLabel).filter(Boolean),
    hasCodes: true,
    platform: "roblox",
  }));
}

/** Katalog game Roblox (getStaticPaths per-game + hub). Default urut KODE TERBARU
 * (tanggal kode terbaru tiap game) → game yang jarang update kode turun ke bawah. */
export async function loadRobloxCatalog() {
  const raw = await read();
  const games = raw.games ?? {};
  const mati = await kematianTerakhir();
  const activeByGame = await aktifPerGame();
  const newestByGame = {};
  // lastChangeByGame = kapan ISI HALAMAN game ini terakhir berubah = saat kode
  // terakhir MASUK (firstSeenAt) atau dirilis (date), mana yg lebih baru.
  // Beda tujuan dari `newestMs`: itu utk sort "kode terbaru" (sengaja mengabaikan
  // firstSeen pd impor massal). Yang ini untuk <lastmod> sitemap, jadi impor
  // massal justru DIHITUNG — halamannya memang baru berubah saat itu.
  const lastChangeByGame = {};
  for (const c of raw.active ?? []) {
    const rilis = Date.parse(c.date ?? c.denSejak ?? "") || 0; // sama dengan shape()
    const ubah = Math.max(Date.parse(c.firstSeenAt ?? "") || 0, rilis);
    if (ubah > (lastChangeByGame[c.game] ?? 0)) lastChangeByGame[c.game] = ubah;
    // SAMA dg rankMs homepage: tanggal rilis dulu; kalau tak ada & BUKAN impor
    // massal pertama, baru firstSeen. Tanpa ini, game yg baru di-discover (kode
    // lama tapi `bulk`) salah naik ke puncak "kode terbaru" krn firstSeen=hari ini.
    const ms = rilis || (c.bulk ? 0 : Date.parse(c.firstSeenAt ?? "")) || 0;
    if (ms > (newestByGame[c.game] ?? 0)) newestByGame[c.game] = ms;
  }
  // Kode yang HANYA ditulis developer (Discord, deskripsi game) juga mengubah halamannya. Yang sudah dicatat sumber tak
  // dihitung lagi: halamannya cuma dapat badge "resmi", dan tanggal masuk kodenya sudah dihitung di atas.
  for (const [g, d] of Object.entries(await bacaDeskripsi()))
    for (const k of d) if (!k.aktif) lastChangeByGame[g] = Math.max(lastChangeByGame[g] ?? 0, Date.parse(k.sejak ?? "") || 0);
  return Object.entries(games)
    .map(([id, g]) => ({
      id,
      name: g.name,
      slug: g.slug ?? id,
      icon: robloxIconUrl(id),
      genres: g.genres ?? [],
      verified: g.verified === true,
      activeCount: activeByGame[id] ?? 0,
      newestMs: newestByGame[id] ?? 0, // tanggal kode terbaru → sort "terbaru"
      lastChangeMs: lastChangeByGame[id] ?? 0, // perubahan isi halaman → <lastmod> sitemap
      players: g.players ?? 0, // pemain konkuren realtime → sort "terpopuler"
      // GAME HILANG DARI ROBLOX (dihapus/di-private). DITANDAI, BUKAN DISARING:
      // getStaticPaths halaman game memakai fungsi ini, jadi menyaring di sini
      // berarti MENGHAPUS halamannya — kebalikan dari yang diinginkan. Halaman
      // tetap ada (URL-nya sudah terindeks) dengan peringatan; yang menyaring
      // adalah daftar & pencarian, di pemanggilnya.
      hilang: !!g.hilangSejak,
      hilangSejak: g.hilangSejak ?? null,
      lastDeathMs: mati[id] ?? 0, // kode terakhir mati → aturan noindex
    }))
    .map((g) => ({ ...g, indexable: robloxIndexable(g) }))
    .sort((a, b) => b.newestMs - a.newestMs || b.activeCount - a.activeCount || a.name.localeCompare(b.name));
}

/** Daftar ringkas game Roblox (id + nama) untuk picker notifikasi. `id` = kunci
 * filter push-notify (cocok dg field `game` pada kode), bukan slug. */
// Dipanggil lonceng notifikasi di header SETIAP halaman (bila VAPID di-set) →
// diurutkan sekali per build, bukan 2.630 kali. Lihat jsonCache.mjs.
export const loadRobloxGameList = memoOnFiles([CACHE], async () => {
  const raw = await read();
  return Object.entries(raw.games ?? {})
    .filter(([, g]) => !g.hilangSejak) // jangan tawarkan langganan game yang sudah hilang
    .map(([id, g]) => ({ id, name: g.name }))
    .sort((a, b) => a.name.localeCompare(b.name));
});

// --- GAME TERKAIT (tautan internal antar halaman game) ---------------------
//
// Kenapa ada (Des 2026): Search Console mencatat 2.118 halaman "Discovered –
// currently not indexed" dan cuma ~465 terindeks. Halaman game Roblox tak
// saling menaut — satu-satunya tautan masuknya dari hub /roblox/ (1.273 tautan
// di satu halaman 2 MB), sisanya cuma sitemap. Bagi Google itu sinyal "halaman
// tak penting": ditemukan, tapi tak diprioritaskan untuk di-crawl.
//
// Pilihan per halaman = TETANGGA (game segenre dg jumlah pemain terdekat) +
// game TERPOPULER segenre. Tetangga yang membuat semua ini bekerja: tiap game
// pasti ditaut oleh beberapa tetangganya, termasuk game kecil yang tak akan
// pernah masuk daftar populer. Bagi pembaca: "game serupa", urutan stabil.

const relatedIndex = memoOnFiles(ARSIP, async () => {
  const raw = await read();
  const aktif = await aktifPerGame();
  const mati = await kematianTerakhir();
  const byGenre = {};
  const semua = [];
  for (const [id, g] of Object.entries(raw.games ?? {})) {
    if (g.hilangSejak) continue;
    // Game hilang & halaman ber-noindex tak ditawarkan: pembaca tak dapat kode
    // di sana, dan tautan internal lebih berguna ke halaman yang diindeks.
    if (!robloxIndexable({ activeCount: aktif[id] ?? 0, hilang: !!g.hilangSejak, lastDeathMs: mati[id] ?? 0, players: g.players ?? 0 })) continue;
    const it = { id, name: g.name, slug: g.slug ?? id, icon: robloxIconUrl(id), players: g.players ?? 0, activeCount: aktif[id] ?? 0, genre: g.genres?.[0] ?? "_" };
    (byGenre[it.genre] ??= []).push(it);
    semua.push(it);
  }
  // Genre beranggota sedikit (mis. "anime" cuma 1 game) digabung ke "_": game
  // satu-satunya di genrenya tak punya tetangga, jadi tak ada yang menautnya
  // (terukur Des 2026: anime-warriors satu-satunya halaman yatim).
  const MIN_GENRE = 7;
  for (const [k, list] of Object.entries(byGenre)) {
    if (k === "_" || list.length >= MIN_GENRE) continue;
    for (const it of list) (byGenre._ ??= []).push(Object.assign(it, { genre: "_" }));
    delete byGenre[k];
  }
  const urut = (a, b) => b.players - a.players || a.name.localeCompare(b.name);
  for (const list of Object.values(byGenre)) list.sort(urut);
  semua.sort(urut);
  const genreOf = Object.fromEntries(semua.map((it) => [it.id, it.genre]));
  return { byGenre, semua, genreOf };
});

/** Game Roblox terkait untuk halaman game `id` (maks `n`, tanpa dirinya). */
export async function loadRobloxRelated(id, n = 12) {
  const { byGenre, semua, genreOf } = await relatedIndex();
  const list = byGenre[genreOf[id] ?? "_"] ?? [];
  const i = list.findIndex((x) => x.id === id);
  const pilih = [];
  const ambil = (x) => {
    if (x && x.id !== id && !pilih.includes(x) && pilih.length < n) pilih.push(x);
  };
  // Tetangga ±3 dulu (pasti tersebar ke seluruh katalog), lalu populer segenre,
  // lalu populer lintas genre untuk genre yang anggotanya sedikit.
  if (i >= 0) for (let d = 1; d <= 3; d++) ambil(list[i - d]), ambil(list[i + d]);
  for (const x of list) ambil(x);
  for (const x of semua) ambil(x);
  return pilih;
}

/** Hub per genre: game ber-kode aktif di tiap genre (game multi-genre masuk ke
 * semua genrenya), urut pemain terbanyak. Genre < HUB_MIN_GAMES dilewati.
 * Hasil: [{ key, slug, label, games:[...] }] dalam urutan RGENRES. */
export const loadRobloxGenreHubs = memoOnFiles(ARSIP, async () => {
  const katalog = (await loadRobloxCatalog()).filter((g) => g.indexable && !g.hilang && g.activeCount > 0);
  const urut = (a, b) => b.players - a.players || b.activeCount - a.activeCount || a.name.localeCompare(b.name);
  return RGENRES.map((gen) => ({ ...gen, games: katalog.filter((g) => g.genres.includes(gen.key)).sort(urut) })).filter(
    (h) => h.games.length >= HUB_MIN_GAMES,
  );
});

/** Kode PROMO Roblox platform (halaman /roblox/promo-codes). */
export async function loadRobloxPromo() {
  const raw = await read();
  const p = raw.promo ?? { active: [], archive: [] };
  const shape = (c) => ({ ...c, verified: c.verified === true });
  return {
    updatedAt: p.updatedAt ?? raw.updatedAt ?? null,
    active: (p.active ?? []).map(shape),
    archive: (p.archive ?? []).map(shape),
  };
}

/** Per-game (halaman /roblox/<slug>): meta + kode aktif + arsip. */
export async function loadRobloxGame(slug) {
  const raw = await read();
  const games = raw.games ?? {};
  const entry = Object.entries(games).find(([, g]) => (g.slug ?? "") === slug);
  if (!entry) return null;
  const [id, g] = entry;
  const resmiSet = await kodeResmiTerkonfirmasi();
  const { pertama } = await matiResmi();
  const active = (raw.active ?? []).filter((c) => c.game === id).map((c) => shape(lengkapiResmi(c, pertama), games, resmiSet)).sort(bySort);
  // KELOMPOK RESMI (paling atas di halaman): kode yang sekarang tertulis di
  // deskripsi resmi. Yang juga dicatat sumber lain memakai kartu kode aktifnya
  // (badge AKTIF/VERIFIED/CEK DULU, hadiah & sumber tetap) tapi dengan EJAAN
  // RESMI pengembang sebagai tulisan utama; ejaan sumber jadi "ejaan lain".
  // Kode aktif yang tak (lagi) tertulis di deskripsi tinggal di kelompok
  // "Dari sumber kode lain" (`lain`). `active` tetap daftar lengkap untuk
  // hitungan, indeks & pemakai lain.
  const tulisanResmi = (await kodeDeskripsiPerGame())[id];
  const { resmi, terpakai, urlDeskripsi } = kartuResmi(id, g, active, tulisanResmi);
  urutResmi(resmi);
  const lain = active.filter((c) => !terpakai.has(c.code));
  // Kode yang tampil di kelompok resmi tak ikut tampil sebagai "kedaluwarsa"
  // di arsip yang sama. Hanya arsip "hilang" yang bisa bertabrakan begini
  // (lihat bacaDeskripsi); arsip vonis sumber sudah menyaring kode resmi, selain kode yang kata developernya
  // tak pernah habis (Mighty Omega 100tp: dicatat kedaluwarsa di situs lain, padahal cuma butuh TP lebih tinggi).
  const tetap = new Set((tulisanResmi ?? []).filter((k) => k.permanen).map((k) => String(k.code).toLowerCase()));
  const diResmi = new Set(resmi.flatMap((c) => [c.code, c.altCode]).filter(Boolean).map((k) => String(k).toLowerCase()));
  const arsipSumber = ((await arsipPerGame())[id] ?? []).filter((c) => { const k = String(c.code).toLowerCase(); return !(diResmi.has(k) && (bukanVonis(c) || tetap.has(k))); });
  // Kode Discord yang sudah mati, yang belum ada di arsip / daftar aktif / kelompok resmi.
  const sudahAda = new Set([...arsipSumber, ...active].map((c) => String(c.code).toLowerCase()));
  for (const c of diResmi) sudahAda.add(c);
  // …dan kode yang dihapus pengembang dari deskripsinya (18 Des 2026: dulu lenyap begitu
  // saja — Dream Car Collection COOKIES, SECRETGLOW, SLEIGHBELLS).
  const arsipDc = [...((await arsipBersama())[id] ?? []), ...((await arsipDiscordPerGame())[id] ?? []), ...((await olahDeskripsi()).hapus[id] ?? [])].filter((c) => {
    const k = String(c.code).toLowerCase();
    return !sudahAda.has(k) && sudahAda.add(k);
  });
  const archive = [...arsipSumber, ...arsipDc].map((c) => shape(lengkapiResmi(c, pertama), games)).sort(bySort);
  return {
    id,
    slug,
    name: g.name,
    icon: robloxIconUrl(id),
    genres: g.genres ?? [],
    universeId: g.universeId ?? null,
    placeId: g.placeId ?? null,
    // rootPlaceId = alamat game di roblox.com. Dipakai tombol "Buka di Roblox",
    // dan cakupannya lebih luas daripada placeId (478 vs 424 game).
    rootPlaceId: g.rootPlaceId ?? null,
    players: g.players ?? 0, // pemain konkuren (realtime, refresh hourly)
    // Diisi worker setelah 3 run berturut API Roblox tak menjawab universeId-nya
    // = experience dihapus/di-private. Halaman tetap terbit dengan peringatan.
    hilangSejak: g.hilangSejak ?? null,
    crossCheck: Array.isArray(g.crossCheck) ? g.crossCheck : [], // situs editorial pengonfirmasi
    // Kodenya belum dicatat RoCodes/Den: dari deskripsi resmi game dan/atau Beebom (worker/src/calon-ramai.mjs).
    tanpaPrimer: g.tanpaPrimer === true,
    // Kode yang sumbernya menandai CHECK tak dihitung, walau ia lolos
    // cross-check: chip ini berdiri di kepala halaman sebagai janji, dan
    // menghitung kode yang salah satu sumbernya ragukan membuat janji itu
    // lebih besar dari buktinya. Kartunya sendiri sudah menampilkan CEK DULU.
    verifiedCount: active.filter((c) => c.verified && !c.srcCheck && !c.cekKuota).length,
    howTo: Array.isArray(g.howTo) ? g.howTo : [],
    // Syarat redeem (mis. RIVALS wajib follow developer-nya dulu). Bilingual
    // {en,id} dari registry manual worker/src/roblox-games.mjs.
    // `links` (opsional) = akun/halaman yang harus dibuka pembaca utk memenuhi
    // syaratnya — bikin syarat itu bisa DIKERJAKAN, bukan cuma dibaca.
    // Registry-nya dibaca langsung, jadi catatan baru tampil di deploy pertama tanpa menunggu run bot.
    redeemNote: ROBLOX_REDEEM_NOTE[id] ?? (g.redeemNote && g.redeemNote.en ? g.redeemNote : null),
    updatedAt: raw.updatedAt ?? null,
    // "Terakhir dicek" = kapan halaman RoCodes/Den game ini TERAKHIR BENAR-BENAR
    // DITARIK (roAt/denAt, dicatat bot hanya saat penarikan sukses). Dulu
    // fetchedAt kode — yang dicap ulang tiap run, termasuk run yang melewati
    // sumbernya (carry-forward) — sehingga 520 game tampil "baru saja dicek"
    // padahal sumbernya ditarik rata-rata 2,9 jam sebelumnya (audit, 16 Des 2026).
    // fetchedAt tetap cadangan untuk game yang belum pernah punya stempel tarik.
    checkedAt:
      Math.max(Number(g.roAt) || 0, Number(g.denAt) || 0, Number(g.cekAt) || 0) || // cekAt: game tanpa RoCodes/Den
      [...active, ...archive].reduce((mx, c) => Math.max(mx, Date.parse(c.fetchedAt ?? "") || 0), 0) ||
      (raw.updatedAt ? Date.parse(raw.updatedAt) : 0),
    active,
    archive,
    resmi,
    lain,
    urlDeskripsi,
    indexable: robloxIndexable({
      activeCount: resmi.length + lain.length,
      hilang: !!g.hilangSejak,
      lastDeathMs: ((await kematianTerakhir())[id] ?? 0),
      players: g.players ?? 0,
    }),
  };
}

/**
 * Kode Roblox yang RILIS dalam N hari terakhir, dikelompokkan per game.
 *
 * Dasarnya `c.date` — tanggal rilis dari sumber — BUKAN firstSeenAt. Bedanya
 * menentukan: firstSeenAt cuma mencatat kapan kita pertama membaca halamannya,
 * jadi game yang baru masuk katalog akan menyeret puluhan kode lama seolah baru
 * (terlihat 2 Agu 2026: 108 game terbaca "dapat kode baru" padahal itu gelombang
 * backfill). Kode tanpa tanggal sengaja dibuang — lebih baik daftar ini pendek
 * dan jujur daripada panjang tapi tak bisa dipertanggungjawabkan.
 *
 * Kode ber-badge CEK DULU juga dibuang: halaman ini menjawab "kode apa yang baru
 * dan bisa dipakai", dan menyertakan kode yang kita sendiri ragukan merusak
 * justru janji itu.
 */
export async function loadRobloxThisWeek(hari = 7) {
  const raw = await read();
  const games = raw.games ?? {};
  const resmiMinggu = await kodeResmiTerkonfirmasi();
  const batas = NOW_MS - hari * 24 * 3600 * 1000;
  const per = new Map();
  for (const c of [...(raw.active ?? []), ...(await kodeDiscordSaja())]) {
    // srcCheck ikut disaring: halaman ini memajang kode sebagai temuan terbaik
    // minggu ini, dan kode yang salah satu sumbernya ragukan tak layak berdiri
    // di sana — walau ia lolos cross-check.
    if (c.check || c.srcCheck || c.cekKuota) continue;
    const ms = Date.parse(c.date ?? c.denSejak ?? "") || 0;
    if (!ms || ms < batas) continue;
    const g = games[c.game];
    if (!g) continue;
    if (g.hilangSejak) continue; // game sudah hilang dari Roblox — kodenya tak bisa dipakai siapa pun
    if (!per.has(c.game)) per.set(c.game, { id: c.game, name: g.name, slug: g.slug ?? c.game, icon: robloxIconUrl(c.game), players: g.players ?? 0, codes: [] });
    per.get(c.game).codes.push({ ...c, verified: c.verified === true || resmiMinggu.has(`${c.game}|${c.code}`), tanggalMs: ms });
  }
  const daftar = [...per.values()];
  for (const g of daftar) g.codes.sort((a, b) => b.tanggalMs - a.tanggalMs);
  // Diurutkan menurut PEMAIN, bukan tanggal: pembaca datang untuk menemukan kode
  // game yang mereka mainkan, dan game teramai paling mungkin itu. Tanggal sudah
  // tercetak di tiap kode, jadi tak ada informasi yang hilang.
  daftar.sort((a, b) => b.players - a.players || b.codes.length - a.codes.length);
  return {
    updatedAt: raw.updatedAt ?? null,
    games: daftar,
    totalKode: daftar.reduce((n, g) => n + g.codes.length, 0),
    totalGame: daftar.length,
    katalogGame: Object.keys(games).length,
  };
}
