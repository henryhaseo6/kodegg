// Banner event resmi Roblox di halaman Update (scripts/ambil-banner-event.mjs → data/banner-event.json).
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const DEKAT_MS = 8 * 36e5; // pengumuman Discord & event-nya bisa selisih beberapa jam

/** Event yang mulainya paling dekat dengan sebuah update, atau null. Murni. */
export function eventTerdekat(event, waktu) {
  const t = Date.parse(waktu), jarak = (e) => Math.abs(Date.parse(e.eventTime.startUtc) - t);
  return (event ?? []).filter((e) => jarak(e) <= DEKAT_MS).sort((a, b) => jarak(a) - jarak(b))[0] ?? null;
}

/**
 * Pasangan [update, event]: tiap event cuma untuk update yang waktunya paling dekat. Tanpa ini dua update
 * besar yang berdekatan (Trench Decay: The Deep, lalu rombakan class 5 jam kemudian) memakai banner sama. Murni.
 */
export function pasanganBanner(event, update) {
  const pas = update.map((u) => [u, eventTerdekat(event, u.waktu)]).filter(([, e]) => e);
  const jarak = ([u, e]) => Math.abs(Date.parse(e.eventTime.startUtc) - Date.parse(u.waktu));
  return pas.filter((p) => !pas.some((q) => q !== p && q[1].id === p[1].id && jarak(q) < jarak(p)));
}

/** Nama berkas sebuah banner (tanpa .webp). */
export const berkasBanner = (b) => b.berkas ?? b.event;

/**
 * Developer bisa memakai ULANG satu event: Fish It! mengganti "NEW ENDGAME ROD" (6 Des 2026) jadi
 * "CHRISTMAS - WEEK 2" (20 Des) dengan ID yang sama. Banner barunya butuh nama berkas sendiri, supaya
 * yang lama tak tertimpa dan simpanan browser pengunjung tak menampilkan gambar lama. Murni.
 */
export function berkasBaru(lama, event, waktu) {
  if (lama?.[waktu]?.event === event) return lama[waktu].berkas ?? null;
  return Object.values(lama ?? {}).some((b) => b.event === event) ? `${event}-${waktu.slice(0, 10)}` : null;
}

/**
 * Banner lama yang tak lagi diberikan API tetap disimpan selama update-nya masih update besar.
 * `usang` = event-nya kini dipakai update lain, jadi tautannya tak dipasang lagi. Murni.
 */
export function gabungBanner(lama, baru, besar, buang = new Set()) {
  const dipakai = new Set(Object.values(baru).map((b) => b.event));
  const sisa = Object.entries(lama ?? {}).filter(([w, b]) => !baru[w] && besar.has(w) && !buang.has(b.event));
  const semua = [...Object.entries(baru), ...sisa.map(([w, b]) => [w, dipakai.has(b.event) ? { ...b, usang: true } : b])];
  return Object.fromEntries(semua.sort(([a], [b]) => b.localeCompare(a)));
}

let galeri;
/** Gambar resmi satu game Roblox dari galeri halamannya (scripts/ambil-galeri-game.mjs), atau null. */
export function gambarGaleri(game) {
  galeri ??= (() => { try { return JSON.parse(readFileSync(resolve(process.cwd(), "src/data/galeri-game.json"), "utf8")); } catch { return {}; } })();
  return galeri[game] ? { src: `/assets/galeri/${game}.webp`, lebar: 768, tinggi: 432 } : null;
}

let kode;
/**
 * Gambar resmi di bagian atas halaman KODE (user 26 Des 2026: "gambar halaman kode, update sama guide itu beda2").
 * Dipilih dengan mata, beda dari gambarGaleri/gambarAtas; asalnya tercatat di data/gambar-kode.json. Atau null.
 */
export function gambarKode(game) {
  kode ??= (() => { try { return JSON.parse(readFileSync(resolve(process.cwd(), "src/data/gambar-kode.json"), "utf8")); } catch { return {}; } })();
  const g = kode[game], src = `/assets/kode/${game}`;
  return g ? { src: `${src}.webp`, besar: g.besar ? `${src}-1200.webp` : null, lebar: 768, tinggi: 432, posisi: g.posisi ?? 30 } : null; // posisi = % dari atas saat dipotong melebar
}

let peta;
/** @returns {{src:string, url:string|null, judul:string}|null} */
export function bannerUpdate(game, waktu) {
  peta ??= (() => { try { return JSON.parse(readFileSync(resolve(process.cwd(), "src/data/banner-event.json"), "utf8")); } catch { return {}; } })();
  const b = peta[game]?.[waktu];
  return b ? { src: `/assets/event/${game}/${berkasBanner(b)}.webp`, url: b.usang ? null : `https://www.roblox.com/events/${b.event}`, judul: b.judul } : null;
}
