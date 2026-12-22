// Ikon item hadiah di halaman kode per game (21 Des 2026, permintaan pemilik situs). Petanya src/data/ikon-hadiah.json,
// diisi tangan lewat `node site/scripts/ambil-ikon-hadiah.mjs <game>`; gambarnya di public/assets/item/<game>/.
// Teks hadiahnya sendiri tak pernah diubah: ikonnya cuma hiasan di depan tiap item.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

let peta;
const muat = () => (peta ??= (() => { try { return JSON.parse(readFileSync(resolve(process.cwd(), "src/data/ikon-hadiah.json"), "utf8")); } catch { return {}; } })());

/** "Clear Drop ×30" → "Clear Drop"; "Jar of Picrasma Candy (Limited Time) x1" → "Jar of Picrasma Candy". Murni. */
export const namaItem = (s) => s.replace(/\s*(?:[×x*]\s?[\d.,]+[kKmM]?$|\(\s*(?:Limited Time|Time-limited|\d+\s?H)\s*\))/gi, "").replace(/\s*[×x*]\s?[\d.,]+$/i, "").trim();

/** Pecah teks hadiah jadi potongan yang kalau disambung lagi sama persis dengan aslinya. Murni. */
export const pecahHadiah = (reward) => (reward ?? "").split(/(\s*·\s*|,\s+(?=[A-Z]))/).map((teks, i) => ({ teks, pemisah: i % 2 === 1 }));

/** Peta nama item → alamat ikon untuk satu game, atau null kalau game itu belum punya ikon. */
export function ikonGame(game, isi = muat()) {
  const p = isi[game];
  return p ? Object.fromEntries(Object.entries(p).map(([nama, berkas]) => [nama, `/assets/item/${game}/${berkas}.webp`])) : null;
}

/** Bagian peta yang benar-benar dipakai sekumpulan hadiah (Genshin punya 81 ikon, kode aktifnya cuma memakai belasan), atau null. */
export function ikonDipakai(game, hadiah, isi = muat()) {
  const p = ikonGame(game, isi);
  if (!p) return null;
  const nama = new Set(hadiah.flatMap((r) => pecahHadiah(r).filter((x) => !x.pemisah).map((x) => namaItem(x.teks))));
  const ada = Object.entries(p).filter(([n]) => nama.has(n));
  return ada.length ? Object.fromEntries(ada) : null;
}

/** [{teks, pemisah, ikon}] untuk satu baris kode, atau null kalau tak satu pun itemnya punya ikon. */
export function hadiahBerikon(game, reward, isi = muat()) {
  const p = reward && ikonGame(game, isi);
  if (!p) return null;
  const b = pecahHadiah(reward).map((x) => ({ ...x, ikon: x.pemisah ? null : p[namaItem(x.teks)] ?? null }));
  return b.some((x) => x.ikon) ? b : null;
}
