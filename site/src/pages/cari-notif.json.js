// /cari-notif.json — daftar game untuk panel notifikasi (lib/notifGames.mjs).
// Awalan "cari-" sengaja: service worker (public/sw.js) tidak menyimpannya, dan
// NotifyBell memuatnya dengan ?v=<versi build> seperti indeks Cari Cepat.
import { daftarGameNotif } from "../lib/notifGames.mjs";

export async function GET() {
  return new Response(JSON.stringify({ g: await daftarGameNotif() }), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}
