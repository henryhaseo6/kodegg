// /cari-panduan.json — semua topik tiap panduan: { "<id game>": [[jangkar, judul ID, judul EN], …] }. Dipakai pencarian di
// halaman semua panduan (PanduanPage) dan baru diambil saat orang mulai mencari, supaya HTML-nya tetap ringan.
// Awalan "cari-" sengaja: service worker (public/sw.js) tidak menyimpannya.
import { loadPanduan } from "../lib/daftar-panduan.mjs";

export async function GET() {
  const isi = Object.fromEntries((await loadPanduan()).map((g) => [g.id, g.isi.map((x) => [x.j, x.id, x.en])]));
  return new Response(JSON.stringify(isi), { headers: { "Content-Type": "application/json; charset=utf-8" } });
}
