// Kabari Bing dkk. lewat IndexNow — lihat src/indexnow.mjs.
//
//   node worker/indexnow.mjs           URL yang berubah karena kode baru (run terakhir)
//   node worker/indexnow.mjs --semua   semua URL di sitemap live (indeks diikuti ke anaknya)
//   node worker/indexnow.mjs --sidik=<lama.json>,<baru.json>
//                                      halaman yang catatan, update, atau kode resminya berubah di antara dua
//                                      /sidik.json. Dipanggil deploy-situs.yml sesudah hasilnya tayang.
//   tambah --uji                       cuma tampilkan, tidak mengirim
//
// Dipanggil push-notify.yml SETELAH deploy live (halaman sudah berisi kode
// barunya saat Bing datang). Tak pernah menggagalkan workflow.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { GAME_SLUG } from "./src/games.mjs";
import { urlBerubah, urlSidik, urlSitemapSemua, kirim, SITUS } from "./src/indexnow.mjs";

const DATA = resolve(dirname(fileURLToPath(import.meta.url)), "data");
const BASI_MS = 90 * 60e3; // push-notify jalan ±1–20 mnt setelah update-codes (menunggu deploy)
const arg = new Set(process.argv.slice(2));
const baca = async (f, def) => {
  try {
    return JSON.parse(await readFile(resolve(DATA, f), "utf8"));
  } catch {
    return def;
  }
};

async function main() {
  let urls;
  const sidik = [...arg].find((a) => a.startsWith("--sidik="));
  if (sidik) {
    const [lama, baru] = await Promise.all(sidik.slice(8).split(",").map((f) => readFile(resolve(f), "utf8").then(JSON.parse).catch(() => null)));
    const h = urlSidik(lama, baru);
    if (h.alasan) return console.log(`IndexNow (sidik): ${h.alasan}, lewati.`);
    if (!lama) console.log("IndexNow (sidik): belum ada pembanding, yang dikirim halaman yang berubah hari ini.");
    urls = h.urls;
  } else if (arg.has("--semua")) {
    // /sitemap.xml adalah indeks (sejak Des 2026) → diikuti ke sitemap anaknya.
    urls = await urlSitemapSemua(`${SITUS}/sitemap.xml`, async (u) => {
      const r = await fetch(u);
      if (!r.ok) throw new Error(`sitemap ${r.status} (${u})`);
      return r.text();
    });
  } else {
    const m = await baca("new-codes.json", {});
    const rb = await baca("new-roblox-codes.json", {});
    // Hanya hasil run TERAKHIR: bila update-codes gagal sebelum commit, berkas
    // di main masih milik run sebelumnya → jangan kirim ulang URL yang sama.
    const segar = (j) => Date.now() - Date.parse(j.generatedAt ?? 0) < BASI_MS;
    if (!segar(m)) m.codes = [];
    if (!segar(rb)) rb.codes = rb.bulkGames = [];
    const rbData = await baca("roblox-codes.json", {});
    const slugRoblox = Object.fromEntries(Object.entries(rbData.games ?? {}).map(([id, g]) => [id, g?.slug]).filter(([, s]) => s));
    urls = urlBerubah({ baru: m.codes ?? [], baruRoblox: rb.codes ?? [], bulkRoblox: rb.bulkGames ?? [], slugMobile: GAME_SLUG, slugRoblox });
  }
  if (!urls.length) return console.log("IndexNow: tak ada halaman berubah — lewati.");
  console.log(`IndexNow: ${urls.length} URL`);
  for (const u of urls.slice(0, 12)) console.log("  " + u);
  if (urls.length > 12) console.log(`  … +${urls.length - 12} lagi`);
  if (arg.has("--uji")) return console.log("(--uji: tidak dikirim)");
  for (const h of await kirim(urls)) {
    const ok = h.status === 200 || h.status === 202;
    console.log(`  ${ok ? "✓ diterima" : "⚠ ditolak"} HTTP ${h.status} (${h.jumlah} URL)`);
  }
}

main().catch((e) => console.log(`⚠ IndexNow gagal (diabaikan): ${e.message}`));
