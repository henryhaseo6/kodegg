// /cari-roblox.json — data tabel hub Roblox (/<lang>/roblox/). Dulu ke-1.271
// baris tabel diembed di HTML (±650 byte/baris) dan hub sudah 0,87 MB, makin
// mendekati batas lunak HTML Bing 1 MB seiring game bertambah. Kini HTML hanya
// memuat halaman pertama + indeks tautan A–Z; pencarian, urutan, filter genre,
// dan paginasi memakai data ini.
// Baris: [slug, id ikon ("" = sama dg slug), nama, genre (dipisah spasi),
//         jumlah kode aktif, newestMs, pemain, terverifikasi 1|0, judul Indonesia ("" = tak ada)].
// Urutan = urutan katalog (default "kode terbaru"), sama dengan halaman pertama.
// Awalan "cari-": service worker tak menyimpannya; URL diberi ?v=<build>.
import { loadRobloxCatalog } from "../lib/roblox.mjs";
import { judulIndonesia } from "../lib/namaId.mjs";

export async function GET() {
  const d = await judulIndonesia();
  const g = (await loadRobloxCatalog())
    .filter((x) => !x.hilang)
    .map((x) => [x.slug, x.id === x.slug ? "" : x.id, x.name, x.genres.join(" "), x.activeCount, x.newestMs, x.players || 0, x.verified ? 1 : 0, d[x.id] ?? ""]);
  return new Response(JSON.stringify({ g }), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}
