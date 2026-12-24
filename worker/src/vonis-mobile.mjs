// Vonis untuk kode MOBILE yang situs editorial masih pajang sebagai aktif (24 Des 2026).
//
// Pemicunya 21 kode yang di-vote gagal pengunjung. Halaman editorial (Pocket Gamer) jarang memindahkan kode
// mati ke daftar Expired, jadi kode yang cuma dicatat di sana tinggal aktif berbulan-bulan. Dua jalur:
//   1. ennead.cc (penyedia kode HoYoverse) punya daftar mati sendiri, dibaca tiap run (vonisPenyedia).
//   2. VONIS_MANUAL: kode yang dicek manusia satu per satu, dengan bukti dan tanggalnya.
//
// Kedua jalur tahu kodenya mati, tapi tidak tahu sejak kapan: `tglMatiTakTahu` membuat situs menulis
// "tgl mati tak diketahui", bukan tanggal kita menyadarinya (archiveDeathDate, site/src/lib/codes.mjs).
import { codeKey } from "./normalize.mjs";

const sumberDari = (it) => (it.sources?.length ? it.sources : [it.source]).filter(Boolean);

/**
 * Kode di daftar mati penyedia → item arsip, HANYA yang kini tinggal dipajang situs editorial. Kode yang juga dicatat
 * sumber lain (wiki, hoyo-codes, HoYoLAB, …) tak disentuh: 24 Des 2026 ennead.cc memvonis mati FAREWELL dan
 * IFYOUAREREADINGTHIS (Honkai: Star Rail), padahal tiga sumber lain termasuk wiki masih mencatatnya aktif.
 * Kode sambutan (curated) juga tidak: ia kadang habis lalu hidup lagi. Murni.
 */
export function vonisPenyedia(mati, editorial, lain) {
  const kuat = new Set(lain.map((x) => codeKey(x, true)));
  const dipajang = new Map(editorial.map((x) => [codeKey(x, true), x]));
  return mati.flatMap((m) => {
    const k = codeKey(m, true), it = dipajang.get(k);
    return !it || kuat.has(k) ? [] : [{ ...it, status: "expired", source: m.source, sourceUrl: m.sourceUrl, sources: undefined, sourceUrls: undefined, expiredBy: "sumber", tglMatiTakTahu: true, vonis: [m.source] }];
  });
}

// `sumber` = situs yang memajangnya waktu dicek. Begitu ada sumber LAIN yang ikut mencatat (mis. diumumkan lagi di
// Discord resmi), vonisnya gugur sendiri.
//   mati = situs lain mencatatnya expired DAN pengunjung gagal menukarnya → arsip.
//   ragu = pengunjung gagal, tapi tak ada situs yang memvonisnya → tetap aktif dengan CEK DULU.
export const VONIS_MANUAL = [
  // Dragon Traveler, 24 Des 2026. Pocket Gamer masih memajangnya; game.guide tidak; allthings.how menaruhnya di
  // "Expired Dragon Traveler codes" (halaman 1 Agu 2026). Vote gagal 1–2 perangkat per kode, tak ada yang berhasil.
  { game: "dtrav", sumber: ["pocketgamer"], mati: ["Mage666", "Gabriele111", "Glory321", "UNIQUEGIFT", "SPECIAL", "SJGIFT66"], ragu: ["CODE888", "HeidrunDJCN", "HeidrunXDDC"], pemvonis: "allthings.how", url: "https://allthings.how/dragon-traveler-codes/" },
  // Mobile Legends, 24 Des 2026. Pocket Gamer (24 Des) dan Dexerto (21 Des) masih mencatatnya aktif, tapi hadiahnya item
  // Mobile Legends: Adventure (salah-catat.mjs) dan vote-nya 3–4 perangkat gagal, 1 berhasil per kode.
  { game: "mlbb", sumber: ["pocketgamer", "dexerto"], ragu: ["k0m3fvyza", "es721azy3", "se237hey1"] },
];

/** Terapkan VONIS_MANUAL. Murni. @returns {{aktif:object[], mati:object[]}} */
export function terapkanVonisManual(items, daftar = VONIS_MANUAL) {
  const peta = new Map(daftar.flatMap((v) => ["mati", "ragu"].flatMap((nasib) => (v[nasib] ?? []).map((code) => [codeKey({ game: v.game, code }, true), { ...v, nasib }]))));
  const aktif = [], mati = [];
  for (const it of items) {
    const v = peta.get(codeKey(it, true));
    if (!v || sumberDari(it).some((s) => !v.sumber.includes(s))) aktif.push(it);
    else if (v.nasib === "ragu") aktif.push({ ...it, srcCheck: true });
    else mati.push({ ...it, status: "expired", source: v.pemvonis, sourceUrl: v.url, sources: undefined, sourceUrls: undefined, expiredBy: "sumber", tglMatiTakTahu: true, vonis: [v.pemvonis] });
  }
  return { aktif, mati };
}
