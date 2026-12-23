// whiteoutredeem.com dan kingshotredeem.com — direktori kode Whiteout Survival dan Kingshot dengan HASIL
// redeem sungguhan. Pemiliknya sama, dan bentuk halamannya sama.
//
// IZIN TERTULIS pemiliknya (email 21 Des 2026 untuk Whiteout, 23 Des 2026 untuk Kingshot "under the same
// terms"), dengan syarat yang dijaga di sini:
//   1. hanya satu halaman per situs (SITUS_REDEEM), dibaca KodeGGBot/1.0 PALING BANYAK SEKALI SEJAM;
//   2. tiap kode yang kita pakai diberi tautan "Whiteout Redeem" / "Kingshot Redeem" ke halaman itu, di
//      daftar aktif maupun arsip (site/src/lib/kredit.mjs).
// Situs ketiganya (lordrushredeem.com) belum diizinkan: jangan dibaca.
//
// Bot kode bisa jalan 2–4 kali dalam sejam (jadwal + dipicu tangan), dan build situs ikut
// menjalankan fetch-codes. Karena itu waktu baca terakhir disimpan di worker/data/<situs>.json
// (di-commit bersama data lain), dan yang boleh membuka halamannya HANYA langkah tarik data di
// update-codes.yml (env BACA_WHITEOUTREDEEM=1, untuk kedua situs). Yang lain memakai hasil baca terakhir.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { decodeEntities } from "../normalize.mjs";

/** Situs berizin → satu-satunya halaman yang boleh dibaca. */
export const SITUS_REDEEM = {
  whiteoutredeem: "https://whiteoutredeem.com/whiteout-survival-codes",
  kingshotredeem: "https://kingshotredeem.com/codes",
};
export const URL_WR = SITUS_REDEEM.whiteoutredeem;
export const URL_KS = SITUS_REDEEM.kingshotredeem;
const berkasSitus = (situs) => fileURLToPath(new URL(`../../data/${situs}.json`, import.meta.url));
const JEDA_MS = 60 * 60e3;
// Hasil baca yang lebih tua dari ini tak dipakai lagi: kodenya ditahan, bukan diarsipkan.
const BASI_MS = 6 * 3600e3;
// Situsnya memajang "active" sampai 72 jam sejak terakhir berhasil, jadi kode yang baru mati
// tetap tercantum: 4EmrNaz4a terakhir berhasil 20 Des 23:32 UTC, 27 menit sebelum batas
// resminya. Kita hanya memakai yang berhasil ≤ 24 jam terakhir.
const SEGAR_MS = 24 * 3600e3;

const rapikan = (s) => decodeEntities((s ?? "").replace(/<[^>]*>/g, "")).replace(/\s+/g, " ").trim();

/** Kartu kode di halaman → [{code, status, terakhir}]. Tanpa kartu = layout berubah → galat. */
export function bacaKartu(html, situs = "whiteoutredeem") {
  const kartu = [...html.matchAll(/<li class="group grid[\s\S]*?<\/li>/g)].map(([k]) => {
    const dd = Object.fromEntries([...k.matchAll(/<dt[^>]*>([^<]+)<\/dt>\s*<dd[^>]*>([^<]+)<\/dd>/g)].map((m) => [rapikan(m[1]).toLowerCase(), rapikan(m[2])]));
    const t = Date.parse(dd["last verified"] ?? "");
    return {
      code: rapikan(k.match(/data-code-value>([^<]+)</)?.[1]),
      status: rapikan(k.match(/capitalize[^"]*">([^<]+)</)?.[1]).toLowerCase(),
      terakhir: t > 0 ? new Date(t).toISOString() : null,
    };
  }).filter((x) => /^[A-Za-z0-9]{3,40}$/.test(x.code));
  if (!kartu.length) throw new Error(`0 kartu kode — layout ${situs} berubah`);
  return kartu;
}

/** Kartu → bentuk adapter editorial. `restricted` (syarat akun) & `unverified`/`unknown` tak dipakai. */
export function pilihKartu(kartu, now = Date.now()) {
  return {
    active: kartu.filter((x) => x.status === "active" && now - Date.parse(x.terakhir ?? "") <= SEGAR_MS).map((x) => ({ code: x.code, reward: null, endsAt: null })),
    expired: kartu.filter((x) => x.status === "expired" || x.status === "exhausted").map((x) => x.code),
    // Kartunya terbaca tapi tak satu pun baru terbukti jalan = data ("sedang tak ada kode").
    kosongSah: true,
  };
}

/**
 * Hasil baca terakhir, setelah membuka halamannya bila sudah boleh. Permintaannya polos:
 * tanpa proxy dan tanpa coba ulang, supaya hitungannya tetap satu.
 */
async function bacaSitus(situs, { now = Date.now(), berkas = berkasSitus(situs), boleh = process.env.BACA_WHITEOUTREDEEM === "1", ambil = fetch } = {}) {
  let s = {};
  try { s = JSON.parse(readFileSync(berkas, "utf8")); } catch { /* baca pertama */ }
  if (boleh && !(now - Date.parse(s.dicoba ?? "") < JEDA_MS)) {
    s = { ...s, dicoba: new Date(now).toISOString(), gagal: null };
    const simpan = () => writeFileSync(berkas, JSON.stringify(s, null, 1) + "\n");
    simpan(); // dicatat SEBELUM permintaan: run yang mati di tengah tetap terhitung
    try {
      const res = await ambil(SITUS_REDEEM[situs], { headers: { "User-Agent": "KodeGGBot/1.0 (+https://kodegg.com)", Accept: "text/html" }, signal: AbortSignal.timeout(30e3) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      s = { ...s, kartu: bacaKartu(await res.text(), situs), dibaca: s.dicoba };
    } catch (e) {
      s = { ...s, gagal: e.message };
    }
    simpan();
  }
  if (s.gagal) throw new Error(s.gagal);
  if (!(now - Date.parse(s.dibaca ?? "") <= BASI_MS)) throw new Error(`hasil baca terakhir terlalu lama (${s.dibaca ?? "belum pernah"})`);
  return pilihKartu(s.kartu, now);
}

export const bacaWhiteoutredeem = (opsi) => bacaSitus("whiteoutredeem", opsi);
export const bacaKingshotredeem = (opsi) => bacaSitus("kingshotredeem", opsi);
