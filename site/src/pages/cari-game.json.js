// /cari-game.json — semua game (mobile + Roblox) untuk dropdown Cari Cepat.
// Lihat lib/cariIndeks.mjs. Dimuat dengan ?v=<versi build> (lihat sw.js).
import { dataCari } from "../lib/cariIndeks.mjs";

export async function GET() {
  const d = await dataCari();
  return new Response(JSON.stringify({ v: d.v, g: d.game }), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}
