// Alamat halaman yang boleh dihitung penghitung anonim (worker/src/hitung-halaman.mjs), supaya
// kiriman karangan dibuang. Halaman kode sebuah game dan halaman riwayatnya tak ikut ditulis:
// keduanya dikenali dari daftar game (cari-game.json), dan jumlahnya ribuan.
import { isiSitemap } from "./sitemap.mjs";
import { PAGE_KEYS, langPaths } from "./routes.mjs";

const rapi = (p) => p.replace(/^\/+|\/+$/g, "");

/** ["en", "en/codes", "en/roblox/fisch/guide", …], urut abjad. */
export async function daftarHalaman() {
  const { halaman, genre, panduan } = await isiSitemap();
  const semua = [...halaman, ...genre, ...panduan].map((x) => x.paths).concat(PAGE_KEYS.map(langPaths)); // favorit: noindex, tak ada di sitemap
  return [...new Set(semua.flatMap((p) => [rapi(p.id), rapi(p.en)]))].sort();
}
