#!/usr/bin/env node
// Ikon senjata, Echo, Sonata, dan bahan untuk halaman topik Wuthering Waves: node site/scripts/ambil-ikon-wuwa.mjs [folder tujuan]
// Namanya di src/catatan/wuwa-ikon.mjs. Dijalankan tangan, bukan saat build; yang sudah ada tidak diunduh ulang.
import { existsSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { BAHAN, ECHO, SENJATA, SONATA, slug } from "../src/catatan/wuwa-ikon.mjs";
const D = process.argv[2] ?? fileURLToPath(new URL("../public/assets/catatan/wuwa-ikon", import.meta.url)), H = { "User-Agent": "KodeGGBot/1.0 (+https://kodegg.com)" };
const jeda = (ms) => new Promise((r) => setTimeout(r, ms)), bersih = (n) => n.replace(/[:#]/g, "");
const POLA = { senjata: ["Weapon %", "%"], echo: ["% Icon", "%"], sonata: ["Icon %", "%"], bahan: ["Item %", "%"] };
mkdirSync(D, { recursive: true });
for (const [jenis, nama] of Object.entries({ senjata: SENJATA, echo: ECHO, sonata: SONATA, bahan: BAHAN })) {
  let sisa = nama.filter((n) => !existsSync(`${D}/${slug(n)}.webp`));
  for (const pola of POLA[jenis]) for (let i = 0, ini = sisa; i < ini.length; i += 40) {
    const bagian = ini.slice(i, i + 40), judul = (n) => `File:${pola.replace("%", bersih(n))}.png`;
    const q = new URLSearchParams({ action: "query", format: "json", formatversion: 2, redirects: 1, prop: "imageinfo", iiprop: "url", titles: bagian.map(judul).join("|") });
    const d = (await (await fetch(`https://wutheringwaves.fandom.com/api.php?${q}`, { headers: H })).json()).query;
    const alih = Object.fromEntries([...(d.normalized ?? []), ...(d.redirects ?? [])].map((x) => [x.from, x.to])), url = Object.fromEntries(d.pages.map((p) => [p.title, p.imageinfo?.[0]?.url]));
    await jeda(1000);
    for (const n of bagian) {
      let t = judul(n); for (let k = 0; alih[t] && k < 4; k++) t = alih[t];
      if (!url[t]) continue;
      const r = await fetch(url[t], { headers: H }); if (!r.ok) throw new Error(`${r.status} ${url[t]}`);
      await sharp(await sharp(Buffer.from(await r.arrayBuffer())).trim().toBuffer()).resize(96, 96, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 82, effort: 6 }).toFile(`${D}/${slug(n)}.webp`);
      sisa = sisa.filter((x) => x !== n); await jeda(150);
    }
  }
  console.log(`${jenis}: ${nama.length - sisa.length} dari ${nama.length}`, sisa.length ? `| tanpa gambar: ${sisa.join(", ")}` : "");
}
