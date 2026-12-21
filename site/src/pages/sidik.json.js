// /sidik.json — sidik isi tiap halaman yang punya catatan, ringkasan update, atau kode resmi (daftarSidik di
// lib/sitemap.mjs). deploy-situs.yml membandingkan yang sedang tayang dengan yang baru dibangun, lalu mengabari Bing
// halaman mana yang berubah (worker/indexnow.mjs --sidik). Cuma alamat publik dan hash, tanpa data lain.
import { daftarSidik, isiSitemap } from "../lib/sitemap.mjs";

export async function GET() {
  return new Response(JSON.stringify(daftarSidik(await isiSitemap())), { headers: { "Content-Type": "application/json; charset=utf-8" } });
}
