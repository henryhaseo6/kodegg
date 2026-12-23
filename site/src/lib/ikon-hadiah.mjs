// Ikon item hadiah di halaman kode per game (21 Des 2026, permintaan pemilik situs). Petanya src/data/ikon-hadiah.json,
// diisi tangan lewat `node site/scripts/ambil-ikon-hadiah.mjs <game>`; gambarnya di public/assets/item/<game>/.
// Teks hadiahnya sendiri tak pernah diubah: ikonnya cuma hiasan di depan tiap item.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

let peta;
const muat = () => (peta ??= (() => { try { return JSON.parse(readFileSync(resolve(process.cwd(), "src/data/ikon-hadiah.json"), "utf8")); } catch { return {}; } })());

/** "Clear Drop ×30" → "Clear Drop"; "Jar of Picrasma Candy (Limited Time) x1" → "Jar of Picrasma Candy". Murni. */
export const namaItem = (s) => s.replace(/\s*(?:[×x*]\s?[\d.,]+[kKmM]?$|\(\s*(?:Limited Time|Time-limited|\d+\s?H)\s*\))/gi, "").replace(/\s*[×x*]\s?[\d.,]+$/i, "").trim();

// Sumber kadang menulis hadiahnya sebagai kalimat: "30 stellar jade, three traveler’s guides, and 20k credits" (hoyo-codes),
// "10,000 Mora, 5 Fine Enhancement Ore" (pocketgamer), "x50 Polychromes" (zenlesscodes).
const ANGKA = "one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|fifty";
const DEPAN = new RegExp(`^(?:and\\s+)?(?:[x×]?\\d[\\d.,]*[kKmM]?[x×]?|(?:${ANGKA})(?=\\s))\\s+`, "i");
const PISAH = new RegExp(`(\\s*·\\s*|,\\s+(?:and\\s+)?(?=[A-Z]|[x×]?\\d|(?:${ANGKA})\\s)|\\s+and\\s+(?=[x×]?\\d))`);

/** "60 stellar jade" → "stellar jade", "Primogem ×60" → "Primogem". Murni. */
export const itemPolos = (s) => namaItem(s.trim().replace(DEPAN, ""));
/** Bentuk untuk membandingkan: huruf kecil, apostrof lurus, tanpa akhiran jamak. Murni. */
export const kunciItem = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim().replace(/ies$/, "y").replace(/([^s'])s$/, "$1");
/** Nama di peta untuk satu potongan hadiah: yang persis dulu, baru yang beda cara menulisnya. Murni. */
export function namaDiPeta(p, teks) {
  for (const n of [namaItem(teks), itemPolos(teks)]) if (Object.hasOwn(p, n)) return n;
  const k = kunciItem(itemPolos(teks));
  return Object.keys(p).find((n) => kunciItem(n) === k) ?? null;
}

/** Pecah teks hadiah jadi potongan yang kalau disambung lagi sama persis dengan aslinya. Murni. */
export const pecahHadiah = (reward) => (reward ?? "").split(PISAH).map((teks, i) => ({ teks, pemisah: i % 2 === 1 }));

/** Peta nama item → alamat ikon untuk satu game, atau null kalau game itu belum punya ikon. */
export function ikonGame(game, isi = muat()) {
  const p = isi[game];
  return p ? Object.fromEntries(Object.entries(p).map(([nama, berkas]) => [nama, `/assets/item/${game}/${berkas}.webp`])) : null;
}

/** Bagian peta yang benar-benar dipakai sekumpulan hadiah (Genshin punya 81 ikon, kode aktifnya cuma memakai belasan), atau null. */
export function ikonDipakai(game, hadiah, isi = muat()) {
  const p = ikonGame(game, isi);
  if (!p) return null;
  // Kuncinya nama seperti di teksnya, karena halaman menjumlah hadiah menurut nama itu.
  const ada = {};
  for (const x of hadiah.flatMap(pecahHadiah)) { const n = !x.pemisah && namaDiPeta(p, x.teks); if (n) ada[namaItem(x.teks)] = p[n]; }
  return Object.keys(ada).length ? ada : null;
}

/** [{teks, pemisah, ikon}] untuk satu baris kode, atau null kalau tak satu pun itemnya punya ikon. */
export function hadiahBerikon(game, reward, isi = muat()) {
  const p = reward && ikonGame(game, isi);
  if (!p) return null;
  const b = pecahHadiah(reward).map((x) => ({ ...x, ikon: x.pemisah ? null : p[namaDiPeta(p, x.teks)] ?? null }));
  return b.some((x) => x.ikon) ? b : null;
}
