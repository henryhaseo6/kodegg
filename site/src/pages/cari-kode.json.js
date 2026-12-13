// /cari-kode.json — kode aktif (mobile + Roblox) & arsip mobile untuk "tempel
// kode" di Cari Cepat. Baris: [kode, indeks game di /cari-game.json, 1|0 aktif].
// Lihat lib/cariIndeks.mjs.
import { dataCari } from "../lib/cariIndeks.mjs";

export async function GET() {
  const d = await dataCari();
  return new Response(JSON.stringify({ v: d.v, k: d.kode }), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}
