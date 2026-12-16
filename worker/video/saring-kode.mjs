// Saringan kode untuk VIDEO: kode yang tak boleh tampil sebagai kode aktif di
// video mana pun (kartu, daftar, maupun "kode baru").
//
// Video lebih "tegas" daripada situs: di situs kode meragukan masih tampil
// dengan badge (CEK DULU / 1 SUMBER) yang menjelaskan keraguannya, sedangkan di
// video kode tampil polos — penonton membacanya sebagai kode yang pasti jalan.
// Jadi semua kode yang di situs berbadge keraguan dibuang dari video.
import { SITES as SITUS_EDITORIAL } from "../src/sources/editorial.mjs";

const situsEditorial = new Set(Object.keys(SITUS_EDITORIAL));
const BASI_MS = 14 * 864e5; // = BASI_HARI situs (site/src/lib/codes.mjs)

/** Badge CEK DULU (Roblox & mobile): sumber/aturan kita meragukan kodenya. */
export const diragukan = (c) => c.check === true || c.srcCheck === true;

/**
 * Kode MOBILE yang tak boleh masuk video (16 Des 2026). Selain `diragukan`:
 *  - sumberBeku: satu-satunya sumbernya (redeem-code-tracker) berhenti menambah
 *    kode sejak 19 Nov 2026 — di situs ber-CEK DULU;
 *  - `stale` ≥14 hari: sumbernya gagal ditarik selama itu — di situs dipindah ke
 *    "belum terverifikasi";
 *  - hanya SATU situs editorial: belum terkonfirmasi (situs editorial sering
 *    membiarkan kode lama di daftar aktifnya). Pemicunya: putaran 16 Des 08:00
 *    mengunggah 9 video mobile berisi kode lama satu-situs dengan judul "Kode
 *    Terbaru" — NIKKE 5 dan Blue Archive 2 di antaranya sudah mati.
 */
export function diragukanMobile(c, now = Date.now()) {
  if (diragukan(c) || c.sumberBeku) return true;
  if (c.stale && now - (Date.parse(c.fetchedAt ?? "") || now) >= BASI_MS) return true;
  const src = c.sources?.length ? c.sources : c.source ? [c.source] : [];
  return src.length === 1 && situsEditorial.has(src[0]);
}
