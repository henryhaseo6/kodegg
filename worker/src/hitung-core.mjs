// Penghitung anonim pemakaian situs (Des 2026) — pelengkap Cloudflare Web
// Analytics, yang hanya melihat HALAMAN mana yang dibuka, bukan apa yang terjadi
// di dalamnya. Yang ingin diketahui pemilik situs:
//   cari-kosong  pencarian Cari Cepat yang TAK menemukan apa pun (teks yang
//                diketik, dirapikan, ≤40 huruf) → game/kode yang dicari orang
//                tapi belum ada di situs
//   cari-klik    hasil Cari Cepat yang diklik ("roblox/blox-fruits", atau
//                "kode:roblox/blox-fruits" bila yang diklik hasil kode)
//   beranda      tautan beranda yang diklik, per bagian: "trend>roblox/fisch",
//                "baru>game/genshin-impact", "hero>kode-redeem", "nav>berita"…
//   salin        tombol SALIN per game ("roblox/fisch"; "semua:…" = SALIN SEMUA;
//                "komunitas:…" = kode laporan komunitas)
//   buka         halaman game yang dibuka ("roblox/fisch"; halaman Update,
//                Panduan, Hero… dihitung ke gamenya). Dipakai menyusun baris
//                "Game populer" di beranda (urutanPopuler), sejak 26 Des 2026
//   panduan      halaman Panduan sebuah game yang dibuka (termasuk halaman per topik dan per
//                class), kuncinya path gamenya. Dipakai "Panduan terpopuler" di beranda
//                (urutanPanduan), sejak 28 Des 2026
//   masuk        kunjungan yang datang dari luar situs, per sumber dan negara:
//                "google>US", "bing>ID", "langsung>PH", "contoh.com>BR"
//                (nama sumber: sumber-kunjungan.mjs)
//   masuk-salin  kunjungan "masuk" yang menekan SALIN di halaman masuknya itu.
//                Dibagi "masuk" = sumber mana yang benar-benar memakai kodenya.
//                Yang pindah halaman dulu baru menyalin TIDAK terhitung: untuk
//                tahu itu asalnya harus disimpan di browser, dan itu sengaja
//                tidak dilakukan.
//   masuk-asli   kunjungan "masuk" yang ada gerakan orangnya (sentuh, mouse, roda,
//                tombol), sejak Jan 2027. Dibagi "masuk" = berapa persen sumber itu
//                manusia; sisanya kebanyakan bot yang menjalankan browser.
//   masuk-hal, pindah, klik dan tabel `halaman`: lihat hitung-halaman.mjs.
//
// SENGAJA anonim total, sama dengan app-hitung-core.mjs: hanya angka per hari
// per kunci. Tanpa ID perangkat, tanpa IP (bahkan hash), tanpa cookie — tak
// bisa dipakai menelusuri siapa pun. Lihat halaman Privasi.
//
// Karena tanpa identitas tak ada batas per orang; yang dijaga adalah UKURAN
// tabel, dengan dua cara:
//   - salin, cari-klik, buka & panduan: kuncinya path game, dicocokkan ke DAFTAR GAME ASLI
//     (indeks Cari Cepat, seperti suara/laporan). Kunci karangan dibuang, jadi
//     jumlah baris per hari terbatas sendiri oleh jumlah game (±1.300 × awalan)
//     — tak perlu jatah, dan tetap lengkap berapa pun trafiknya.
//   - cari-kosong & beranda (teks/tujuan bebas): kunci BARU per jenis per hari
//     dibatasi MAKS_KUNCI; kunci lama tetap bertambah. Bila indeks game gagal
//     dimuat, batas ini berlaku juga untuk ketiganya.
// Satu kiriman maksimal MAKS_EVENT kejadian. Spam paling banter memenuhi jatah
// kunci teks-bebas satu hari, tak bisa membengkakkan database.
//
// Murni: dipakai functions/api/hitung.js (D1) dan dites di Node
// (worker/test/hitung-core.test.mjs).
//
// Kueri (Cloudflare → D1 → kodegg-vote → Console):
//   SELECT kunci, SUM(n) n FROM hitung WHERE jenis = 'cari-kosong' AND hari >= date('now','-14 days') GROUP BY kunci ORDER BY n DESC LIMIT 50;
//   SELECT kunci, SUM(n) n FROM hitung WHERE jenis = 'beranda' AND hari >= date('now','-14 days') GROUP BY kunci ORDER BY n DESC LIMIT 50;
//   SELECT kunci, SUM(n) n FROM hitung WHERE jenis = 'salin' AND hari >= date('now','-14 days') GROUP BY kunci ORDER BY n DESC LIMIT 50;
//   sumber (14 hari), dengan persen yang menyalin:
//   SELECT substr(kunci, 1, instr(kunci, '>') - 1) sumber, SUM(CASE jenis WHEN 'masuk' THEN n ELSE 0 END) masuk, SUM(CASE jenis WHEN 'masuk-salin' THEN n ELSE 0 END) salin, ROUND(100.0 * SUM(CASE jenis WHEN 'masuk-salin' THEN n ELSE 0 END) / MAX(1, SUM(CASE jenis WHEN 'masuk' THEN n ELSE 0 END)), 1) persen FROM hitung WHERE jenis IN ('masuk', 'masuk-salin') AND hari >= date('now','-14 days') GROUP BY sumber ORDER BY masuk DESC LIMIT 50;
//   negara: sama, dengan substr(kunci, instr(kunci, '>') + 1) negara … GROUP BY negara
//   orang sungguhan per sumber: sama, dengan jenis 'masuk-asli' di tempat 'masuk-salin'
//   SELECT hari, jenis, SUM(n) n, COUNT(*) kunci FROM hitung GROUP BY hari, jenis ORDER BY hari DESC LIMIT 60;

import { hariWIB } from "./app-hitung-core.mjs";
import { namaSumber, kodeNegara, sumberRingkas } from "./sumber-kunjungan.mjs";
import { BAGIAN, SKEMA_HALAMAN, barisTulis } from "./hitung-halaman.mjs";
export { hariWIB };

const PATH = "(game|roblox)\\/[a-z0-9-]{1,80}";
/** Pola kunci per jenis. cari-kosong sudah dirapikan (rapikanCari) sebelum dicocokkan. */
export const POLA = {
  "cari-kosong": /^[\p{L}\p{N}][\p{L}\p{N} :'.!&+_-]{1,39}$/u,
  "cari-klik": new RegExp(`^(kode:)?${PATH}$`),
  beranda: /^[a-z0-9-]{1,20}>[a-z0-9:/._-]{1,100}$/,
  salin: new RegExp(`^((semua|komunitas):)?${PATH}$`),
  buka: new RegExp(`^${PATH}$`),
  panduan: new RegExp(`^${PATH}$`),
  // dibentuk server: nama sumber + negara dari Cloudflare
  masuk: /^[a-z0-9:._-]{1,70}>[A-Z][A-Z0-9]$/,
  "masuk-salin": /^[a-z0-9:._-]{1,70}>[A-Z][A-Z0-9]$/,
  "masuk-asli": /^[a-z0-9:._-]{1,70}>[A-Z][A-Z0-9]$/,
  // rincian (hitung-halaman.mjs): dibentuk server dari alamat yang sudah dicocokkan
  "masuk-hal": /^[a-z]{1,20}>(id|en)[a-z0-9/-]{0,160}$/,
  pindah: /^(id|en)[a-z0-9/-]{0,160}>(id|en)[a-z0-9/-]{0,160}$/,
  klik: new RegExp(`^${PATH}>(${BAGIAN.join("|")})$`),
};
export const JENIS = Object.keys(POLA);
export const MAKS_EVENT = 20; // kejadian per kiriman
export const MAKS_KUNCI = 1000; // kunci BARU per jenis per hari (jenis tanpa daftar sah)
/** Jenis yang kuncinya path game → divalidasi ke daftar game, tanpa jatah kunci. */
export const JENIS_GAME = ["salin", "cari-klik", "buka", "panduan"];
/** Jenis yang kuncinya "sumber>negara". Satu halaman hanya bisa dimasuki sekali → paling banyak satu per kiriman. */
export const JENIS_SUMBER = ["masuk", "masuk-salin", "masuk-asli"];
/** Jenis yang disimpan di tabel `rinci`: kuncinya banyak, direm lebih dulu (hitung-halaman.mjs). */
export const JENIS_RINCI = ["masuk-hal", "pindah", "klik"];
/** "semua:roblox/fisch" → "roblox/fisch" */
const pathGame = (k) => k.replace(/^(semua|komunitas|kode):/, "");

export const SKEMA = [
  `CREATE TABLE IF NOT EXISTS hitung (
     hari TEXT NOT NULL, jenis TEXT NOT NULL, kunci TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0,
     PRIMARY KEY (hari, jenis, kunci))`,
  ...SKEMA_HALAMAN,
];

/** Teks pencarian → huruf kecil, spasi rapi, ≤40 karakter. */
export const rapikanCari = (s) =>
  typeof s === "string" ? s.normalize("NFKC").toLowerCase().trim().replace(/\s+/g, " ").slice(0, 40).trim() : s;

/**
 * Saring kiriman [[jenis, kunci], …] → Map "jenis\u0000kunci" → jumlah.
 * Kejadian tak sah dibuang diam-diam (yang sah tetap dihitung); null bila
 * bentuk kirimannya sendiri salah. `gameSah` (Set "roblox/fisch", …): bila
 * diberikan, kunci salin & cari-klik harus menunjuk game yang benar-benar ada.
 * `negara`: kode negara dari Cloudflare, ditempelkan ke kunci jenis sumber.
 * `jalur`: pemeriksa alamat halaman (jalurSah). Tanpa itu atau tanpa `gameSah`, rincian dibuang.
 */
export function saring(e, { gameSah = null, negara = null, jalur = null } = {}) {
  if (!Array.isArray(e) || e.length === 0 || e.length > MAKS_EVENT) return null;
  const out = new Map();
  for (const x of e) {
    if (!Array.isArray(x) || x.length !== 2) continue;
    const [j, k0] = x;
    if (!JENIS.includes(j) || typeof k0 !== "string") continue;
    // Satu halaman dimasuki sekali, dari satu tempat.
    if (SEKALI.includes(j) && [...out.keys()].some((x) => x.startsWith(`${j}\u0000`))) continue;
    const k = bentukKunci(j, k0, { negara, jalur, gameSah });
    if (!k || !POLA[j].test(k)) continue;
    if (gameSah && JENIS_GAME.includes(j) && !gameSah.has(pathGame(k))) continue;
    const kunci = `${j}\u0000${k}`;
    out.set(kunci, (out.get(kunci) ?? 0) + 1);
  }
  return out;
}

const SEKALI = [...JENIS_SUMBER, "masuk-hal", "pindah"];
/** Kiriman browser → kunci yang disimpan; null bila tak sah. */
function bentukKunci(j, k, { negara, jalur, gameSah }) {
  if (JENIS_SUMBER.includes(j)) {
    const s = namaSumber(k);
    return s && `${s}>${kodeNegara(negara)}`;
  }
  if (j === "cari-kosong") return rapikanCari(k);
  if (!JENIS_RINCI.includes(j)) return k;
  const i = k.indexOf(">"), kiri = k.slice(0, i), kanan = k.slice(i + 1);
  if (i < 0 || !jalur) return null;
  if (j === "klik") return gameSah?.has(kiri) ? k : null;
  const dari = j === "pindah" ? jalur(kiri) : sumberRingkas(kiri), ke = jalur(kanan);
  return dari && ke && dari !== ke ? `${dari}>${ke}` : null;
}

const siap = new WeakMap();
export async function pastikanSkema(db) {
  if (!siap.has(db))
    siap.set(
      db,
      (async () => {
        for (const s of SKEMA) await db.prepare(s).run();
      })().catch((e) => {
        siap.delete(db);
        throw e;
      }),
    );
  return siap.get(db);
}

const berubah = (r) => Number(r?.meta?.changes ?? r?.changes ?? 0); // D1 vs node:sqlite

/**
 * Tambahkan hasil saring() ke hitungan hari ini (WIB).
 * `tanpaBatas`: jenis yang bebas dari MAKS_KUNCI — HANYA bila kuncinya sudah
 * divalidasi ke daftar game (saring dengan gameSah), kalau tidak spam bisa
 * membuat kunci tanpa batas.
 * `bobot`: pengali untuk JENIS_RINCI (bobotRinci); 0 = rinciannya tak dicatat.
 * `tulis`: bila diberikan, `tulis.n` ditambah baris database yang tertulis.
 * @returns jumlah kejadian tercatat
 */
export async function catat(db, peta, now = Date.now(), { tanpaBatas = [], bobot = 1, tulis = { n: 0 } } = {}) {
  const hari = hariWIB(now);
  let n = 0;
  for (const [kunci, tambah] of peta) {
    const [j, k] = kunci.split("\u0000");
    if (JENIS_RINCI.includes(j)) {
      if (!bobot) continue;
      const r = await db
        .prepare(`INSERT INTO rinci (hari, jenis, kunci, n) VALUES (?, ?, ?, ?) ON CONFLICT (hari, jenis, kunci) DO UPDATE SET n = n + excluded.n`)
        .bind(hari, j, k, tambah * bobot)
        .run();
      tulis.n += barisTulis(r);
      n += tambah;
      continue;
    }
    const u = await db.prepare(`UPDATE hitung SET n = n + ? WHERE hari = ? AND jenis = ? AND kunci = ?`).bind(tambah, hari, j, k).run();
    if (berubah(u)) {
      tulis.n += barisTulis(u);
      n += tambah;
      continue;
    }
    // Kunci baru: hanya bila jatah kunci jenis ini hari ini belum habis.
    // ON CONFLICT menampung balapan dua permintaan yang sama-sama membuatnya.
    const i = await db
      .prepare(
        `INSERT INTO hitung (hari, jenis, kunci, n)
           SELECT ?, ?, ?, ? WHERE (SELECT COUNT(*) FROM hitung WHERE hari = ? AND jenis = ?) < ?
           ON CONFLICT (hari, jenis, kunci) DO UPDATE SET n = n + excluded.n`,
      )
      .bind(hari, j, k, tambah, hari, j, tanpaBatas.includes(j) ? Number.MAX_SAFE_INTEGER : MAKS_KUNCI)
      .run();
    if (berubah(i)) {
      tulis.n += barisTulis(i, 2);
      n += tambah;
    }
  }
  return n;
}

/**
 * Game yang paling banyak dibuka dan dicari pengunjung, teramai dulu: "roblox/fisch", …
 * Hanya URUTANNYA yang keluar dari sini, tanpa angka: hasilnya disimpan di repo publik.
 * `buka` baru ada sejak 26 Des 2026, jadi hari-hari sebelumnya memakai jumlah SALIN.
 */
export async function urutanPopuler(db, now = Date.now(), { hari = 7, maks = 60 } = {}) {
  const sejak = hariWIB(now - (hari - 1) * 864e5);
  const awal = (await db.prepare(`SELECT MIN(hari) h FROM hitung WHERE jenis = 'buka'`).first())?.h ?? "9999-12-31";
  const { results } = await db
    .prepare(`SELECT kunci, SUM(n) n FROM hitung WHERE hari >= ? AND (jenis IN ('buka', 'cari-klik') OR (jenis = 'salin' AND hari <= ?)) GROUP BY kunci`)
    .bind(sejak, awal)
    .all();
  return urutkan(results, maks);
}

/**
 * Game yang PANDUANNYA paling banyak dibuka, teramai dulu. Sama: cuma urutannya, tanpa angka.
 * `panduan` baru dicatat sejak 28 Des 2026; hari-hari sebelumnya memakai semua halaman game itu (`buka`).
 */
export async function urutanPanduan(db, now = Date.now(), { hari = 7, maks = 60 } = {}) {
  const sejak = hariWIB(now - (hari - 1) * 864e5);
  const awal = (await db.prepare(`SELECT MIN(hari) h FROM hitung WHERE jenis = 'panduan'`).first())?.h ?? "9999-12-31";
  const { results } = await db
    .prepare(`SELECT kunci, SUM(n) n FROM hitung WHERE hari >= ? AND (jenis = 'panduan' OR (jenis = 'buka' AND hari <= ?)) GROUP BY kunci`)
    .bind(sejak, awal)
    .all();
  return urutkan(results, maks);
}

function urutkan(results, maks) {
  const per = new Map();
  for (const { kunci, n } of results ?? []) {
    const g = pathGame(kunci);
    if (POLA.buka.test(g)) per.set(g, (per.get(g) ?? 0) + Number(n));
  }
  return [...per].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, maks).map(([g]) => g);
}
