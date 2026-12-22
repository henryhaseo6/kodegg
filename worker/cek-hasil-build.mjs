// Memeriksa hasil build sebelum diunggah langsung ke Cloudflare Pages (deploy-situs.yml).
// Build yang "berhasil" tapi tak lengkap — data gagal terbaca, sebagian halaman hilang — tak boleh
// menimpa situs yang sehat. Build Cloudflare dulu tak punya palang ini.
//
//   node worker/cek-hasil-build.mjs <folder dist> <sha commit>      exit 1 = jangan diunggah
import { appendFile, readFile, readdir, stat } from "node:fs/promises";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

export const MAKS_BERKAS = 20000; // batas Cloudflare Pages paket gratis
export const MAKS_UKURAN = 25 * 1024 * 1024;
export const BAGIAN_HALAMAN = 0.8; // halaman game boleh berkurang (noindex, digabung), tapi tak sebanyak ini

export async function daftarBerkas(dir, akar = dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await daftarBerkas(p, akar)));
    else out.push({ nama: relative(akar, p).split("\\").join("/"), ukuran: (await stat(p)).size });
  }
  return out;
}

/** → daftar masalah (kosong = layak diunggah). */
export function periksa({ berkas, buildId, sha, jumlahGameRoblox = 0, berandaId = "", adsTxt = "" }) {
  const masalah = [];
  const ada = new Set(berkas.map((b) => b.nama));
  for (const wajib of ["index.html", "404.html", "id/index.html", "en/index.html", "id/kode-redeem/index.html", "en/codes/index.html", "_redirects", "robots.txt", "sitemap.xml", "sw.js", "cari-kode.json"])
    if (!ada.has(wajib)) masalah.push(`berkas wajib hilang: ${wajib}`);
  if (String(buildId).trim() !== sha) masalah.push(`build-id ${String(buildId).trim() || "kosong"} bukan commit yang dibangun (${sha})`);
  for (const b of ["id", "en"]) {
    const n = berkas.filter((x) => new RegExp(`^${b}/roblox/[^/]+/index\\.html$`).test(x.nama)).length;
    if (n < jumlahGameRoblox * BAGIAN_HALAMAN) masalah.push(`halaman game Roblox /${b}/ cuma ${n} dari ${jumlahGameRoblox} game`);
  }
  if (berkas.length > MAKS_BERKAS) masalah.push(`${berkas.length} berkas, batas Cloudflare ${MAKS_BERKAS}`);
  for (const b of berkas) if (b.ukuran > MAKS_UKURAN) masalah.push(`${b.nama} ${(b.ukuran / 1048576).toFixed(1)} MB, batas Cloudflare 25 MB`);
  // Kunci publik notifikasi: tanpa PUBLIC_VAPID_KEY saat build, lonceng notifikasi hilang diam-diam.
  if (!/\bB[A-Za-z0-9_-]{86}\b/.test(berandaId)) masalah.push("kunci notifikasi tak ada di beranda (PUBLIC_VAPID_KEY kosong saat build)");
  // ID AdSense dari PUBLIC_ADSENSE_CLIENT. Build pertama di GitHub (20 Des 2026) kehilangan ini di
  // semua halaman tanpa galat apa pun. Iklan sengaja dimatikan? Hapus pemeriksaan ini juga.
  if (!/^google\.com, pub-\d+/m.test(adsTxt) || !/name="google-adsense-account"/.test(berandaId)) masalah.push("kode AdSense tak ada di ads.txt atau beranda (PUBLIC_ADSENSE_CLIENT kosong saat build)");
  return masalah;
}

async function main() {
  const [dir = "site/dist", sha = ""] = process.argv.slice(2);
  const teks = (p) => readFile(join(dir, p), "utf8").catch(() => "");
  const berkas = await daftarBerkas(dir);
  const rb = JSON.parse(await readFile(new URL("./data/roblox-codes.json", import.meta.url), "utf8"));
  const masalah = periksa({ berkas, buildId: await teks("build-id.txt"), sha, jumlahGameRoblox: Object.keys(rb.games ?? {}).length, berandaId: await teks("id/index.html"), adsTxt: await teks("ads.txt") });
  const mb = berkas.reduce((n, b) => n + b.ukuran, 0) / 1048576;
  console.log(`hasil build: ${berkas.length} berkas, ${mb.toFixed(0)} MB, ${berkas.filter((b) => b.nama.endsWith(".html")).length} halaman, ${Object.keys(rb.games ?? {}).length} game Roblox`);
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `berkas=${berkas.length}\n`); // untuk alarm-berkas.mjs
  if (!masalah.length) return console.log("✓ layak diunggah");
  for (const m of masalah) console.log(`::error title=Hasil build ditolak::${m}`);
  process.exit(1);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
