// Gambar di bagian atas halaman Update, Panduan, Event, Hero, dan Karakter (halaman kode: gambarKode).
// User 26 Des 2026: modelnya sama dengan halaman kode, gambarnya beda-beda, dan Update memakai gambar update terbarunya.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { gambarGaleri, gambarKode } from "./banner-event.mjs";

let pilihan;
/** Pilihan tangan per game: { update?, panduan?, event?, hero?, karakter?: {src, besar?, lebar, tinggi, posisi?, ket?: {id,en} untuk gambar yang bukan artwork resmi}, lewati?: [src], posisi?: {src: % dari atas} }. */
export const pilihanAtas = (game) => (pilihan ??= JSON.parse(readFileSync(resolve(process.cwd(), "src/data/gambar-atas.json"), "utf8")))[game] ?? {};

/** Gambar sebuah entri update kalau cukup lebar untuk bagian atas, atau null. Banner event Roblox selalu 768×432. Murni. */
export function gambarEntri(u) {
  const g = u.banner ? { lebar: 768, tinggi: 432, ...u.banner } : u.gambar;
  return g && g.lebar >= 700 && g.lebar >= g.tinggi * 1.3 ? { src: g.src, besar: g.besar, lebar: g.lebar, tinggi: g.tinggi } : null;
}

/** Update terbaru yang gambarnya belum dipakai halaman lain (`dipakai` = Set src). Murni. */
export const updateBergambar = (riwayat, dipakai) => riwayat.find((u) => { const g = gambarEntri(u); return g && !dipakai.has(g.src); }) ?? null;

/** @returns {{src:string, besar?:string|null, lebar:number, tinggi:number, posisi?:number, update?:object}|null} `update` = entri asal gambarnya. */
export function gambarAtas(game, sub, catatan, riwayat) {
  const p = pilihanAtas(game), panduan = p.panduan ?? gambarGaleri(game) ?? catatan.gambarAtas ?? null;
  const pas = (g) => (g && p.posisi?.[g.src] != null ? { ...g, posisi: p.posisi[g.src] } : g);
  if (sub !== "update") return pas(p[sub] ?? panduan);
  const { lewati = [], posisi, update: cadangan, ...lain } = p;
  const u = updateBergambar(riwayat, new Set([gambarKode(game)?.src, panduan?.src, ...lewati, ...Object.values(lain).map((g) => g.src)]));
  return pas(u ? { ...gambarEntri(u), update: u } : cadangan ?? panduan);
}
