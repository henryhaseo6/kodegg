#!/usr/bin/env node
// Ikon item hadiah kode untuk satu game (21 Des 2026): node site/scripts/ambil-ikon-hadiah.mjs r1999
// Sumbernya wiki game itu (host-nya dari worker/src/sources/wiki.mjs). Tiap wiki menamai gambarnya beda, jadi dicoba berurutan:
// "Item <Nama>.png" (Genshin, HSR, ZZZ, WuWa), "<Nama>.png" (Reverse: 1999, HI3), "<Nama> Icon.png" (Nikki), "Icon <Nama>.png". Gambarnya karya
// developer gamenya, dikecilkan ke 64 px dan disimpan di server sendiri. Dijalankan tangan, bukan saat build; ikon yang
// sudah ada tidak diunduh ulang. Item yang tak punya gambar disebutkan, dan baris kodenya tetap tampil sebagai teks.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { itemPolos, kunciItem, namaItem, pecahHadiah } from "../src/lib/ikon-hadiah.mjs";
import { buangSalahCatat } from "../../worker/src/salah-catat.mjs";
import { hostWiki } from "../../worker/src/sources/wiki.mjs";
import { pesanManual } from "../../worker/src/pengumuman-manual.mjs";

const SITUS = resolve(dirname(fileURLToPath(import.meta.url)), ".."), PETA = join(SITUS, "src/data/ikon-hadiah.json");
const H = { "User-Agent": "KodeGGBot/1.0 (+https://kodegg.com)" };
const peta = existsSync(PETA) ? JSON.parse(readFileSync(PETA, "utf8")) : {};
const kode = JSON.parse(readFileSync(join(SITUS, "../worker/data/codes.json"), "utf8"));
/** "lost gold fragments" → "Lost Gold Fragment": tulisan kalimat dari sumber, disamakan dengan nama halaman wikinya. */
const judul = (n) => n.replace(/[’‘]/g, "'").replace(/([^s'])s$/, "$1").replace(/(^|\s)([a-z])/g, (_, a, b) => a + b.toUpperCase());
const slug = (n) => n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

for (const game of process.argv.slice(2)) {
  const host = hostWiki(game);
  if (!host) { console.log(`${game}: tak ada wiki-nya`); continue; }
  const potong = buangSalahCatat([...kode.active, ...kode.archive, ...pesanManual().flatMap((p) => p.kode.map((k) => ({ ...k, game: p.game })))]).filter((c) => c.game === game && c.reward).flatMap((c) => pecahHadiah(c.reward).filter((x) => !x.pemisah).map((x) => x.teks));
  const layak = (n) => n && n.length < 60 && !/[|#<>[\]{}]|^\d/.test(n), baku = new Set(potong.filter((x) => namaItem(x) === itemPolos(x)).map(namaItem).filter(layak));
  // Dari kalimat: cuma item yang belum ada namanya di atas.
  const kunci = new Set([...baku].map(kunciItem));
  const item = [...new Set([...baku, ...potong.filter((x) => namaItem(x) !== itemPolos(x)).map(itemPolos).filter((n) => layak(n) && !kunci.has(kunciItem(n))).map(judul)])].sort();
  const D = join(SITUS, "public/assets/item", game), ada = {}, kurang = [];
  mkdirSync(D, { recursive: true });
  const POLA = [(n) => `File:Item ${n}.png`, (n) => `File:${n}.png`, (n) => `File:${n} Icon.png`, (n) => `File:Icon ${n}.png`,
    // "BeetleCoin", tulisan redeem-code-tracker untuk "Beetle Coin".
    (n) => `File:Item ${n.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/_/g, " ")}.png`];
  for (const pola of POLA) for (let sisa = item.filter((n) => !ada[n]), i = 0; i < sisa.length; i += 45) {
    const u = new URL(`https://${host}/api.php`);
    for (const [k, v] of Object.entries({ action: "query", format: "json", formatversion: 2, redirects: 1, prop: "imageinfo", iiprop: "url", titles: sisa.slice(i, i + 45).map(pola).join("|") })) u.searchParams.set(k, v);
    const q = (await (await fetch(u, { headers: H, signal: AbortSignal.timeout(20_000) })).json()).query;
    const alih = Object.fromEntries([...(q.normalized ?? []), ...(q.redirects ?? [])].map((x) => [x.from, x.to])), hal = Object.fromEntries(q.pages.map((p) => [p.title, p.imageinfo?.[0]?.url]));
    for (const n of sisa.slice(i, i + 45)) { let t = pola(n); for (let k = 0; alih[t] && k < 4; k++) t = alih[t]; if (hal[t]) ada[n] = { url: hal[t], dari: t }; }
  }
  kurang.push(...item.filter((n) => !ada[n]));
  for (const [n, { url, dari }] of Object.entries(ada)) {
    if (!dari.includes(n)) console.log(`  ${n} memakai ${dari}`);
    const berkas = join(D, `${slug(n)}.webp`);
    if (existsSync(berkas)) continue;
    const r = await fetch(url, { headers: H, signal: AbortSignal.timeout(20_000) });
    if (!r.ok) throw new Error(`${r.status} ${url}`);
    // trim: gambar aslinya punya pinggiran kosong, jadi ikonnya tampak kekecilan di samping teks.
    await sharp(await sharp(Buffer.from(await r.arrayBuffer())).trim().toBuffer()).resize(64, 64, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 82, effort: 6 }).toFile(berkas);
    await new Promise((ok) => setTimeout(ok, 120));
  }
  peta[game] = Object.fromEntries(Object.keys(ada).map((n) => [n, slug(n)]));
  console.log(`${game}: ${Object.keys(ada).length} ikon dari ${item.length} item`, kurang.length ? `| tanpa gambar: ${kurang.join(", ")}` : "");
}
writeFileSync(PETA, JSON.stringify(Object.fromEntries(Object.entries(peta).sort(([a], [b]) => a.localeCompare(b))), null, 1) + "\n");
