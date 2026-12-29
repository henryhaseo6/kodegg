// Kode dari pengumuman Discord RESMI developer (data/discord-feed.json, diisi
// baca-discord.mjs dari channel yang di-Follow ke server KodeGG). Dipakai dua
// jalur: game mobile (fetch-codes.mjs, sumber "Discord resmi") dan Roblox (situs:
// lib/roblox.mjs, kelompok kode resmi).
//
// Aturan aktif:
//  - pengumuman ≤ UMUR_MAKS_HARI hari → `aktif` (boleh tampil sendiri);
//  - pengumuman lebih tua → `lama`: HANYA mengonfirmasi kode yang sumber lain
//    masih catat aktif (badge, tautan, hadiah resmi), tak pernah tampil sendiri.
//    Contoh: Fish It ELEMENTAL26 (diumumkan 6 Sep 2026, masih aktif Des 2026);
//  - masa berlaku yang ditulis developer ("Valid Until") yang sudah lewat → mati;
//  - pengumuman "Old codes are expired / All older codes are gone" mematikan
//    kode Discord game itu dari pengumuman SEBELUMNYA.
//  - masa berlaku resmi yang MASIH berjalan menahan kode tetap aktif melewati
//    30 hari (The Legend of Neverland GOBBLE26: diumumkan 26 Nov, berlaku s.d. 31 Des).
// Sumber ini pelengkap: tak meng-cover game, jadi tak bisa mengarsipkan kode dari
// sumber lain — KECUALI game yang satu-satunya sumbernya Discord resmi
// (games.mjs codeSource "discord"), lihat fetchDiscordResmi.
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { tanpaBoostAcara } from "../boost-acara.mjs";
import { pesanManual } from "../pengumuman-manual.mjs";
import { keluargaGame, modeGame } from "../discord-sumber.mjs";
import { modeKurung, tanpaLabelMode } from "../discord-mode.mjs";
import { TINGKAT_KUOTA, infoKuota, bukanKode, giftCardRoblox } from "../discord-kode.mjs";
import { petaVote, matiOlehVote } from "../vote-kuota.mjs";
import { BAHASA_SITUS } from "../discord-bahasa.mjs";
import { jumlahSaja, konfirmasiTertahan } from "../discord-ocr.mjs";

export const SUMBER = "Discord resmi";
// Server Discord yang TAK terbukti resmi (discord-sumber.mjs `komunitas`): sumber
// biasa, setara situs kode lain — tanpa perlakuan "resmi" (badge, mutu hadiah).
export const SUMBER_KOMUNITAS = "Discord komunitas";
const namaSumber = (k) => (k?.komunitas ? SUMBER_KOMUNITAS : SUMBER);
export const UMUR_MAKS_HARI = 30;
// Kode di bawah judul "TEMPORARY CODES" tanpa jam selesai: cuma berlaku 10 menit sampai sekitar 1 jam selama acara bagi-bagi
// kode, lalu pesannya dihapus developer (Volleyball Legends, tiap malam; dijelaskan pemilik situs 29 Des 2026).
const SEMENTARA_MS = 3 * 36e5;
export function kodeSementara(teks, kode) {
  const t = teks ?? "", i = t.toLowerCase().indexOf(String(kode).toLowerCase());
  const judul = i < 0 ? null : t.slice(0, i).match(/#{1,3} [^#]*$/)?.[0];
  return /^#+ (?:new )?temporary codes?\b/i.test(judul ?? "");
}
const YAKIN_AKTIF_MS = 14 * 864e5; // `masihAktif` pengumuman manual: lihat pengumuman-manual.mjs
// Kode berkuota / "expires soon": umurnya menurut TINGKAT_KUOTA (discord-kode.mjs)
// — aktif, lalu CEK DULU, lalu arsip. Tingkat 1 = 2 hari aktif (dipertahankan
// untuk pemanggil lama).
export const UMUR_SEGERA_MATI_HARI = TINGKAT_KUOTA[1].aktif;

function kuotaBadge(k, p, berkuota) {
  const info = berkuota ? infoKuota(p.cuplikan) : null;
  const batas = k.batas !== undefined ? k.batas : berkuota && !(p.kuotaSegera ?? info?.segera) ? (p.kuotaJumlah ?? info?.jumlah ?? true) : null;
  return batas ? { batas } : {};
}

// "Available as soon as the servers restart for Update 6!" (Steal an Anime Pack, 23 Des 2026): kodenya
// diumumkan duluan dan baru bisa ditukar sesudah server game di-restart. Kodenya tetap tampil, dengan
// catatan di barisnya. Kapan restart-nya terjadi tak bisa kita lihat, jadi catatannya hilang sendiri
// sesudah dua hari.
export const TUNGGU_RESTART_MS = 2 * 864e5;
const RE_TUNGGU = /\b(?:available|works?|working|active|usable|redeemable)\b[^.!\n]{0,40}\b(?:after|as soon as|once|when)\b[^.!\n]{0,40}\b(?:(restart(?:s|ed)?|shut ?down)|(?:goes|is) live)\b/i;
/** "restart" | "update" ("as soon as Update 5 goes live") | null. */
export function tungguRestart(teks) {
  const m = RE_TUNGGU.exec(teks ?? "");
  return m ? (m[1] ? "restart" : "update") : null;
}

/**
 * Pembaca AI sengaja membuang syarat dari teks hadiah, jadi "LEVEL REQ: 25" ikut hilang dan pemain level
 * rendah mengira kodenya mati (PIXELMAS, Anime Pixel Legends, 23 Des 2026). Dipasang lagi hanya kalau
 * tertulis di baris kode itu sendiri, dengan kata-kata developernya.
 */
export function hadiahBerlevel(k, teks) {
  const reward = k.reward ?? null;
  if (!reward || /\b(?:level|lvl)\b/i.test(reward)) return reward;
  const baris = String(teks ?? "").split("\n").find((x) => x.includes(k.code)), i = baris?.indexOf(k.code) ?? -1;
  const m = i < 0 ? null : /\b(?:level|lvl) req(?:uirement|uired)?\s*:?\s*\d+/i.exec(baris.slice(i + k.code.length));
  return m ? `${reward}. ${m[0]}` : reward;
}

/**
 * Hadiah satu kode feed. Catatan yang sudah lewat masa baca ulang (3 hari) tak diperbaiki lagi di berkasnya,
 * jadi boost seluruh game yang terlanjur tercatat sebagai hadiah dibuang di sini. Entri manual sudah dibaca manusia.
 */
const hadiahKode = (k, p) => (p.manual ? k.reward ?? null : tanpaBoostAcara(p.cuplikan, k.reward ?? null, k.code));

/**
 * Postingan rangkuman menyebut isi SEMUA kodenya sekaligus tanpa jumlah ("Advanced Recruit Vouchers, Burst Manual Boxes, …",
 * livestream NIKKE 27 Des 2026), jadi tiap kode tercatat berhadiah sama. Itu ringkasan, bukan hadiah kode itu.
 */
const hadiahGabungan = (k, p) => !p.manual && !!k.reward && !/\d/.test(k.reward) && (p.kode ?? []).filter((x) => x.reward === k.reward).length > 1;

/** Kode Discord per game untuk satu platform: { aktif, lama: Map(game → kode[]), mati: kode[], habis: kode[] }. */
// `manual` = pengumuman resmi yang dimasukkan tangan (pengumuman-manual.mjs),
// digabung dengan feed lalu diurutkan menurut waktu terbit.
// `divote` = kunci "game:kode huruf kecil" yang diarsipkan karena vote ✕ dari
// banyak jaringan & perangkat (data/vote-kuota.json, baca-vote-kuota.mjs).
export function kodeDiscord(feed, { platform, now = Date.now(), umurMaksMs = UMUR_MAKS_HARI * 864e5, manual = pesanManual(), divote = new Set() } = {}) {
  const pesan = [...(feed?.pesan ?? []), ...manual]
    .filter((p) => p.platform === platform && p.game && p.jenis !== "follow")
    .sort((a, b) => (Date.parse(a.waktu ?? "") || 0) - (Date.parse(b.waktu ?? "") || 0));
  const batasMati = new Map(); // game → waktu pengumuman "kode lama mati" terakhir
  for (const p of pesan) if (p.semuaLamaMati) batasMati.set(p.game, Math.max(batasMati.get(p.game) ?? 0, Date.parse(p.waktu) || 0));
  // Pengumuman "kode lama mati" PERTAMA sesudah sebuah kode terbit = tanggal matinya.
  const matiMassal = (g, t) => Math.min(...pesan.filter((p) => p.semuaLamaMati && p.game === g).map((p) => Date.parse(p.waktu) || 0).filter((x) => x > t));
  // Wilayah tiap kode (7DS Global/JP/KR): diumumkan sekali saja di pengumuman
  // global (tanpa wilayah) → berlaku umum; selain itu gabungan wilayahnya.
  const wilayahKode = new Map();
  for (const p of pesan) {
    for (const k of p.kode ?? []) {
      const key = `${k.game ?? p.game}:${String(k.code).toLowerCase()}`;
      const w = wilayahKode.get(key) ?? { umum: false, set: new Set() };
      if (p.wilayah) w.set.add(p.wilayah); else w.umum = true;
      wilayahKode.set(key, w);
    }
  }
  const hadiahTangan = new Map((manual ?? []).filter((p) => p.url).flatMap((p) => (p.kode ?? []).filter((k) => k.reward).map((k) => [`${p.url}:${String(k.code).toLowerCase()}`, k.reward])));
  const aktif = new Map(), lama = new Map(), mati = [], habis = [];
  for (const p of pesan) {
    const t = Date.parse(p.waktu ?? "") || 0;
    if (!t) continue;
    // Tingkat kuota: aktif → CEK DULU → (lama + arsip "habis").
    const T = TINGKAT_KUOTA[p.kuota ?? (p.segeraMati ? 1 : 0)] ?? null;
    const usia = now - t;
    const umurAktif = T ? Math.min(umurMaksMs, T.aktif * 864e5) : umurMaksMs;
    const batasCek = T ? T.cek * 864e5 : 0;
    const tujuan = usia <= umurAktif || (T && usia <= batasCek) ? aktif : lama;
    // "WINTER25 has expired" / kode yang dicoret: mati sejak pengumuman ini. Hanya kode yang
    // memang pernah kita catat dari Discord; nama asing tak masuk arsip.
    for (const x of p.kodeMati ?? []) {
      for (const g of keluargaGame(p.game)) for (const m of [aktif, lama]) {
        const d = m.get(g), i = d ? d.findIndex((y) => y.code.toLowerCase() === String(x).toLowerCase()) : -1;
        if (i < 0) continue;
        const [y] = d.splice(i, 1);
        mati.push({ ...y, endsAt: y.endsAt && Date.parse(y.endsAt) < t ? y.endsAt : new Date(t).toISOString() });
      }
    }
    const cekKuota = !!T && usia > umurAktif && usia <= batasCek;
    for (const k of p.kode ?? []) {
      // Catatan feed lama yang terlanjur memuat jumlah hadiah sebagai kode gambar.
      // Pagar terakhir untuk semua jalur: tanggal, jumlah hadiah, nama berkas, zona waktu.
      if (k.dariGambar && (jumlahSaja(k.code) || bukanKode(k.code, { lepas: true }))) continue;
      if (platform === "roblox" && giftCardRoblox(k.code) && !p.manual) continue;
      if (bukanKode(k.code) && !p.manual) continue; // dicek manusia ("X20" memang kode) → lolos
      // Server ber-mode (AFK Arena): kode bisa milik game lain dari server yang
      // sama (k.game, dari label CLASSIC/COMPANIONS atau channel asal).
      const g = k.game ?? p.game;
      const keluarga = keluargaGame(g);
      // Bacaan gambar bisa separuh; yang ditulis tangan untuk pengumuman yang sama selalu menang.
      const tangan = k.hadiahDariGambar ? hadiahTangan.get(`${p.url}:${k.code.toLowerCase()}`) : null;
      const item = {
        game: g, code: k.code, reward: tangan ?? hadiahBerlevel({ ...k, reward: hadiahKode(k, p) }, p.cuplikan), endsAt: k.endsAt ?? null, date: new Date(t).toISOString(), url: p.url ?? null, server: p.server ?? null,
        ...(k.dariGambar ? { dariGambar: true } : {}),
        ...(k.permanen ? { permanen: true } : {}),
        ...(k.namaLama ? { namaLama: true } : {}),
        ...(keluarga.length > 1 ? { keluarga } : {}),
        ...(p.komunitas ? { komunitas: true } : {}),
        ...(usia <= TUNGGU_RESTART_MS && tungguRestart(p.cuplikan) ? { tungguRestart: tungguRestart(p.cuplikan) } : {}),
        ...(p.bahasa ? { bahasa: p.bahasa } : {}),
        ...(T ? { kuota: p.kuota ?? 1 } : {}),
        ...(T && (p.kuotaJumlah ?? infoKuota(p.cuplikan)?.jumlah) ? { kuotaJumlah: p.kuotaJumlah ?? infoKuota(p.cuplikan).jumlah } : {}),
        ...(T && (p.kuotaSegera ?? infoKuota(p.cuplikan)?.segera) ? { kuotaSegera: true } : {}),
        ...((cekKuota && k.batas !== null) || k.cek ? { cekKuota: true } : {}),
        ...(p.masihAktif && now - Date.parse(p.masihAktif) <= YAKIN_AKTIF_MS ? { masihAktif: true, masihAktifPada: p.masihAktif } : {}),
        // Kuota untuk badge kartu: jumlahnya, atau true bila developer cuma bilang terbatas.
        // "Expires soon" tanpa kuota (kuotaSegera) bukan kuota. `k.batas` (manual) menang: satu
        // pengumuman bisa memuat kode berkuota dan kode tanpa batas.
        ...kuotaBadge(k, p, !!T),
      };
      const w = wilayahKode.get(`${g}:${k.code.toLowerCase()}`);
      if (w && !w.umum && w.set.size) item.regions = [...w.set].sort();
      // Mati: masa berlakunya lewat, kalah oleh "old codes are expired", atau
      // pengumuman manual yang DIKETAHUI sudah mati walau tanpa tanggal
      // (`mati`: kupon "first 5,000 only" yang sudah berbulan-bulan lewat).
      const olehVote = matiOlehVote(divote, g, k.code, p.waktu); // diumumkan ulang sesudah itu → hidup lagi
      if (olehVote) item.divote = true;
      // Diumumkan lagi tanpa masa berlaku SELAGI yang lama masih berlaku → batas & hadiah yang lama tetap dipakai, juga
      // sesudah batasnya lewat. Tanpa ini kodenya mati lalu hidup lagi (Volleyball Legends, 25 Des 2026: kode 10 menit
      // yang diumumkan dua kali). Diumumkan sesudah batas itu lewat = memang dihidupkan lagi oleh developernya.
      const dulu = !k.endsAt && !k.permanen ? mati.find((x) => x.game === g && x.code.toLowerCase() === k.code.toLowerCase() && !x.divote && Date.parse(x.endsAt ?? "") > t) : null;
      if (dulu) { item.endsAt = dulu.endsAt; item.reward ??= dulu.reward; }
      const lewat = (item.endsAt && Date.parse(item.endsAt) <= now) || t < (batasMati.get(g) ?? 0) || !!p.mati || olehVote
        || (!item.endsAt && !k.permanen && usia > SEMENTARA_MS && kodeSementara(p.cuplikan, k.code));
      // Pengumuman yang lebih baru menang: buang entri lama kode yang sama —
      // tapi hadiah & masa berlaku resminya dipakai bila yang baru tak menyebutnya
      // (Infinity Nikki: tweet menyebut "Reward: Diamond 126", pesan Pear-Pal
      // sesudahnya hanya ikon permata).
      for (const m of [aktif, lama]) {
        const d = m.get(g);
        const i = d ? d.findIndex((x) => x.code.toLowerCase() === k.code.toLowerCase()) : -1;
        if (i < 0) continue;
        // Hadiah kode itu sendiri, lengkap dengan jumlahnya, tak ditimpa ringkasan bersama.
        if (hadiahGabungan(k, p) && /\d/.test(d[i].reward ?? "")) item.reward = d[i].reward;
        item.reward ??= d[i].reward;
        if (!k.permanen) item.endsAt ??= d[i].endsAt; // "permanent" di pengumuman baru menang
        // Kode yang sama diumumkan lagi dalam bahasa lain (Wuthering Waves 7 bahasa, menit
        // yang sama): tautan sumber tetap ke pengumuman Inggris/Indonesia.
        if (item.bahasa && !BAHASA_SITUS.has(item.bahasa) && !(d[i].bahasa && !BAHASA_SITUS.has(d[i].bahasa)) && t - Date.parse(d[i].date) <= 7 * 864e5) { item.url = d[i].url; delete item.bahasa; if (d[i].bahasa) item.bahasa = d[i].bahasa; }
        d.splice(i, 1);
      }
      for (const daftar of [mati, habis]) {
        for (let i = daftar.length - 1; i >= 0; i--) if (daftar[i].game === g && daftar[i].code.toLowerCase() === k.code.toLowerCase()) daftar.splice(i, 1);
      }
      // Batas waras: tanggal ≤ 1 tahun sesudah pengumuman — tahun yang salah baca
      // tak menghidupkan kode lama.
      const masihBerlaku = !T && item.endsAt && Date.parse(item.endsAt) > now && Date.parse(item.endsAt) - t <= 366 * 864e5;
      const ke = tujuan === lama && masihBerlaku ? aktif : tujuan;
      // Mati tanpa tanggal (entri manual `mati`, kode tanpa masa berlaku): tanggal
      // matinya TAK DIKETAHUI — jangan pakai tanggal pengumuman sebagai tanggal mati.
      const massal = matiMassal(g, t);
      if (lewat && Number.isFinite(massal) && !(item.endsAt && Date.parse(item.endsAt) < massal)) item.matiSejak = new Date(massal).toISOString();
      else if (lewat && p.mati && !item.endsAt) item.matiTanpaTanggal = true;
      if (lewat) mati.push(item);
      else {
        ke.set(g, [...(ke.get(g) ?? []), item]);
        // Kode cepat habis (kuota kecil / "expires soon") yang sudah lewat
        // jendelanya: kemungkinan besar habis. Tetap mengonfirmasi bila sumber
        // lain masih mencatatnya aktif (`lama`), dan juga dicatat di `habis`
        // supaya masuk ARSIP bila tak ada sumber lain yang mencatatnya.
        if (T && ke === lama) habis.push({ ...item, habisSejak: new Date(t + batasCek).toISOString() });
      }
    }
  }
  return { aktif, lama, mati, habis };
}

/**
 * Kapan tiap kode PERTAMA diumumkan developer: Map("game:kode huruf kecil" → { date, reward, endsAt }).
 * Mengisi tanggal/hadiah kode yang sumbernya tak mencatatnya; `endsAt` = masa berlaku resmi paling
 * akhir di antara pengumumannya. Server komunitas tak ikut.
 */
export function pengumumanPertama(feed, { platform, manual = pesanManual() } = {}) {
  const out = new Map();
  const pesan = [...(feed?.pesan ?? []), ...manual].filter((p) => p.platform === platform && p.game && p.jenis !== "follow" && !p.komunitas && Date.parse(p.waktu ?? ""));
  for (const p of pesan.sort((a, b) => Date.parse(a.waktu) - Date.parse(b.waktu))) {
    for (const k of p.kode ?? []) {
      const key = `${k.game ?? p.game}:${String(k.code).toLowerCase()}`, lama = out.get(key);
      if (!lama) out.set(key, { date: new Date(p.waktu).toISOString(), reward: hadiahKode(k, p), endsAt: k.endsAt ?? null });
      else {
        lama.reward ??= hadiahKode(k, p);
        if ((Date.parse(k.endsAt ?? "") || 0) > (Date.parse(lama.endsAt ?? "") || 0)) lama.endsAt = k.endsAt;
      }
    }
  }
  return out;
}

/**
 * Game yang SEMUA kodenya dimatikan developer pada satu waktu (`matikanSumber`, hanya pengumuman
 * manual yang dibaca manusia): Map(game → ms terakhir). Kode sumber yang lebih tua ikut mati.
 */
export function batasSemuaMati({ platform, manual = pesanManual() } = {}) {
  const out = new Map();
  for (const p of manual) if (p.matikanSumber && p.platform === platform) out.set(p.game, Math.max(out.get(p.game) ?? 0, Date.parse(p.waktu) || 0));
  return out;
}
/** Umur kode sumber: tanggal rilis, atau kapan pertama kali terlihat bila tak bertanggal. */
export const matiBersama = (c, batas) => batas.has(c.game) && (Date.parse(c.date ?? c.denSejak ?? c.firstSeenAt ?? "") || Infinity) < batas.get(c.game);

export async function bacaFeed(path) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch {
    return { pesan: [] };
  }
}

/** Jalur mobile (fetch-codes): item & item expired berformat sumber lain. */
/** Kunci kode yang diarsipkan vote (data/vote-kuota.json) → { kunci: catatan }. */
export async function bacaVoteKuota(path) {
  try {
    return JSON.parse(await readFile(path, "utf8")).mati ?? {};
  } catch {
    return {};
  }
}

// `itemLain`: item sumber teks lain — memastikan kode gambar yang ditahan karena huruf
// kembar O/0, I/1 (konfirmasiTertahan).
export async function fetchDiscordResmi({ games, feedPath, itemLain = [], votePath = feedPath && resolve(dirname(feedPath), "vote-kuota.json"), now = Date.now(), log = () => {} }) {
  const hasil = { items: [], expiredItems: [], expired: new Set(), covered: new Set(), tarikan: new Map(), failed: 0, lama: [], habisItems: [] };
  const vote = votePath ? await bacaVoteKuota(votePath) : {};
  const feed = await bacaFeed(feedPath);
  if (itemLain.length && feed.pesan?.length) feed.pesan = konfirmasiTertahan(feed.pesan, itemLain);
  const { aktif, lama, mati, habis } = kodeDiscord(feed, { platform: "mobile", now, divote: petaVote(vote) });
  // Game yang SATU-SATUNYA sumbernya Discord resmi (games.mjs codeSource "discord",
  // mis. The Legend of Neverland sejak redeem-code-tracker dicabut 17 Des 2026):
  // feed meng-cover gamenya, supaya kode yang tak lagi diumumkan bisa diarsip.
  // Feed kosong / tak terbaca → tak meng-cover (kode dipertahankan, bukan diarsip).
  // `tarikan` (lihat mergeWithPrevious, archive.mjs) mengikuti aturan yang sama; di game
  // lain feed yang terbaca tak dicatat, karena pengumuman >30 hari memang tak ikut lagi.
  for (const [id, g] of Object.entries(games)) {
    if (!feed.pesan?.length) for (const s of [SUMBER, SUMBER_KOMUNITAS]) hasil.tarikan.set(`${id}:${s}`, false);
    else if (g.codeSource === "discord") {
      hasil.covered.add(id);
      hasil.tarikan.set(`${id}:${SUMBER}`, true);
    }
  }
  // Pengumuman >30 hari: cuma untuk diperkaya ke kode yang sumber lain masih
  // catat aktif (lihat perkayaLama), tak pernah jadi item sendiri.
  for (const [, daftar] of lama) hasil.lama.push(...daftar);
  const bentuk = (k, status) => ({
    game: k.game, gameName: games[k.game]?.name ?? k.game, code: k.code, reward: k.reward, source: namaSumber(k), sourceUrl: k.url,
    date: k.date, endsAt: k.endsAt, claimUrl: null, perm: false, status,
    ...(k.dariGambar ? { dariGambar: true } : {}),
    ...(k.keluarga ? { keluarga: k.keluarga } : {}),
    ...(k.regions ? { regions: k.regions } : {}),
    // Kuota lewat masa aktif → CEK DULU di situs (badge yang sama dengan
    // keraguan sumber), sampai masuk arsip.
    ...(k.cekKuota ? { check: true, cekKuota: true } : {}),
    ...(k.kuota ? { kuota: k.kuota } : {}),
    ...(k.batas ? { batas: k.batas } : {}),
  });
  for (const [game, daftar] of aktif) {
    if (!games[game]) continue;
    for (const k of daftar) hasil.items.push(bentuk(k, "active"));
  }
  for (const k of mati) {
    if (!games[k.game]) continue;
    const v = vote[`${k.game}:${String(k.code).toLowerCase()}`];
    hasil.expiredItems.push(k.divote && v
      ? { ...bentuk(k, "expired"), expiredAt: v.at ?? new Date(now).toISOString(), expiredBy: "vote" }
      // Tanpa tanggal mati: expiredAt = saat diarsip (= firstSeenAt kode baru) →
      // situs menulis "tak diketahui" (archiveDeathDate), bukan tanggal pengumuman.
      : { ...bentuk(k, "expired"), expiredAt: k.matiSejak ?? k.endsAt ?? (k.matiTanpaTanggal ? new Date(now).toISOString() : k.date), expiredBy: "sumber" });
    hasil.expired.add(`${k.game}:${k.code}`);
  }
  // Kode cepat habis yang sudah lewat jendelanya — fetch-codes mengarsipkannya
  // HANYA bila tak ada sumber lain yang mencatatnya (bukan vonis mati).
  for (const k of habis) {
    if (!games[k.game]) continue;
    hasil.habisItems.push({ ...bentuk(k, "expired"), expiredAt: k.endsAt && Date.parse(k.endsAt) < Date.parse(k.habisSejak) ? k.endsAt : k.habisSejak, expiredBy: "kuota" });
  }
  if (hasil.items.length || hasil.expiredItems.length) log(`[discord] ✓ ${hasil.items.length} kode aktif (resmi/komunitas) + ${hasil.expiredItems.length} lewat masa berlaku`);
  return hasil;
}

/**
 * Tempelkan pengumuman resmi LAMA (>30 hari) ke kode aktif hasil gabungan sumber
 * lain: sumber "Discord resmi" + tautannya, dan hadiah resminya bila sumber tak
 * memberi rincian. Kode yang tak dicatat sumber lain tak disentuh. Mengubah
 * `items` di tempat; mengembalikan jumlah kode yang diperkaya.
 */
export function perkayaLama(items, lama) {
  const per = new Map(lama.map((k) => [`${k.game}:${k.code.toLowerCase()}`, k]));
  let n = 0;
  for (const it of items) {
    const k = per.get(`${it.game}:${String(it.code).toLowerCase()}`);
    if (!k) continue;
    it.sources = [...new Set([...(it.sources?.length ? it.sources : it.source ? [it.source] : []), namaSumber(k)])];
    it.sourceUrls = { ...(it.sourceUrls ?? {}), ...(k.url ? { [namaSumber(k)]: k.url } : {}) };
    if (!it.reward && k.reward) it.reward = k.reward;
    n++;
  }
  return n;
}

/**
 * KODE DI GAME YANG SALAH (Des 2026). Situs pihak ketiga mencampur kode AFK
 * Arena Classic dan Companions — A7NP3SGEAV (Companions, menurut banner resmi
 * Thanksgiving) tampil di halaman AFK Arena Classic. Pengumuman resmi yang
 * menyebut game sebuah kode di server ber-mode menang: entri kode itu di game
 * SAUDARANYA (keluarga yang sama) dipindah ke game resmi.
 * @param {object[]} itemDiscord  item Discord resmi (aktif, lama, dan mati)
 * @returns {Map<string, string>}  "gameSalah:kode huruf kecil" → game resmi
 */
export function petaPindahGame(itemDiscord) {
  const peta = new Map();
  for (const k of itemDiscord ?? []) {
    if (!k.keluarga?.length || typeof k.code !== "string") continue;
    for (const g of k.keluarga) if (g !== k.game) peta.set(`${g}:${k.code.toLowerCase()}`, k.game);
  }
  return peta;
}

/**
 * Pelengkap petaPindahGame untuk kode yang TAK diumumkan di Discord: label mode yang
 * ditulis situsnya sendiri. MEmu Blog menaruh semua kode AFK Arena di satu halaman dan
 * menandainya "rewards (Classic)" / "rewards (Companions)" — afkxdanmachigo dan
 * AFKCREATOR26R8N5X2 (Companions) tampil di halaman AFK Arena Classic (18 Des 2026).
 * Pengumuman resmi menang: kode yang ada di `itemDiscord` tak disentuh, begitu juga
 * kode yang labelnya bertentangan antar situs.
 */
export function petaPindahLabel(items, itemDiscord = []) {
  const kunci = (game, code) => `${keluargaGame(game).join("+")}:${String(code).toLowerCase()}`;
  const resmi = new Set((itemDiscord ?? []).map((k) => kunci(k.game, k.code)));
  const label = new Map(); // kode keluarga → game menurut label (null = bertentangan)
  for (const it of items ?? []) {
    if (typeof it?.code !== "string") continue;
    const g = modeKurung(it.reward, modeGame(it.game));
    if (!g || resmi.has(kunci(it.game, it.code))) continue;
    const k = kunci(it.game, it.code);
    label.set(k, label.has(k) && label.get(k) !== g ? null : g);
  }
  const peta = new Map();
  for (const [k, g] of label) {
    if (!g) continue;
    const kode = k.slice(k.indexOf(":") + 1);
    for (const s of keluargaGame(g)) if (s !== g) peta.set(`${s}:${kode}`, g);
  }
  return peta;
}

/** Lepas label mode dari hadiah: di halaman game yang benar label itu tak berguna. */
export function lepasLabelMode(items) {
  return (items ?? []).map((it) => {
    const mode = modeGame(it?.game);
    return mode && modeKurung(it.reward, mode) ? { ...it, reward: tanpaLabelMode(it.reward, mode) } : it;
  });
}

/** Terapkan petaPindahGame ke daftar item ({ game, code, gameName }). Salinan baru. */
export function pindahkanGame(items, peta, games = {}) {
  if (!peta?.size || !Array.isArray(items)) return items;
  return items.map((it) => {
    const ke = typeof it?.code === "string" ? peta.get(`${it.game}:${it.code.toLowerCase()}`) : null;
    return ke ? { ...it, game: ke, gameName: games[ke]?.name ?? ke } : it;
  });
}

/** Terapkan petaPindahGame ke himpunan kunci "game:kode". */
export function pindahkanKunci(kunci, peta) {
  if (!peta?.size) return kunci;
  return new Set([...kunci].map((x) => {
    const i = x.indexOf(":");
    const ke = peta.get(`${x.slice(0, i)}:${x.slice(i + 1).toLowerCase()}`);
    return ke ? `${ke}:${x.slice(i + 1)}` : x;
  }));
}

/**
 * Kode Discord berlabel wilayah (pengumuman JP/KR) yang JUGA dicatat sumber lain
 * (situs-situs global) → anggap berlaku umum, label "Hanya server …" dilepas.
 * Lebih baik tanpa label daripada menyuruh pemain global melewatkan kode yang bisa dipakai.
 */
export function lepasWilayahBilaUmum(itemDiscord, itemLain) {
  const lain = new Set((itemLain ?? []).filter((x) => typeof x.code === "string").map((x) => `${x.game}:${x.code.toLowerCase()}`));
  return (itemDiscord ?? []).map((it) => {
    if (!it.regions || !lain.has(`${it.game}:${String(it.code).toLowerCase()}`)) return it;
    const { regions: _, ...sisa } = it;
    return sisa;
  });
}

