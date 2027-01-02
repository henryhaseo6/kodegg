#!/usr/bin/env node
// Ikon bee, item, NPC, dan field untuk panduan Bee Swarm Simulator: node site/scripts/ambil-ikon-bss.mjs [folder tujuan]
// Namanya di src/catatan/bee-swarm-ikon.mjs. Dijalankan tangan, bukan saat build; yang sudah ada tidak diunduh ulang.
import { existsSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { BEE, BERKAS, FIELD, ITEM, NPC, slug } from "../src/catatan/bee-swarm-ikon.mjs";
const D = process.argv[2] ?? fileURLToPath(new URL("../public/assets/catatan/bee-swarm-ikon", import.meta.url)), H = { "User-Agent": "KodeGGBot/1.0 (+https://kodegg.com)" };
const jeda = (ms) => new Promise((r) => setTimeout(r, ms));
const POLA = { bee: ["% Bee"], item: ["%", "% Icon"], npc: ["%", "% NPC"], field: ["% Icon"] };
mkdirSync(D, { recursive: true });
for (const [jenis, nama] of Object.entries({ bee: BEE, item: ITEM, npc: NPC, field: FIELD })) {
  const berkas = (n) => `${D}/${slug(jenis === "bee" ? `${n} Bee` : n)}.webp`;
  let sisa = nama.filter((n) => !existsSync(berkas(n)));
  for (const pola of POLA[jenis]) for (let i = 0, ini = sisa; i < ini.length; i += 25) {
    const bagian = ini.slice(i, i + 25), judul = (n) => `File:${pola.replace("%", BERKAS[n] ?? n)}.png`;
    const q = new URLSearchParams({ action: "query", format: "json", formatversion: 2, redirects: 1, prop: "imageinfo", iiprop: "url", titles: bagian.map(judul).join("|") });
    const r0 = await fetch(`https://bee-swarm-simulator.fandom.com/api.php?${q}`, { headers: H }); if (!r0.ok) throw new Error(`api ${r0.status}`);
    const d = (await r0.json()).query, alih = Object.fromEntries([...(d.normalized ?? []), ...(d.redirects ?? [])].map((x) => [x.from, x.to])), url = Object.fromEntries(d.pages.map((p) => [p.title, p.imageinfo?.[0]?.url]));
    await jeda(1500);
    for (const n of bagian) {
      let t = judul(n); for (let k = 0; alih[t] && k < 4; k++) t = alih[t];
      if (!url[t]) continue;
      const r = await fetch(url[t], { headers: H }); if (!r.ok) throw new Error(`${r.status} ${url[t]}`);
      await sharp(await sharp(Buffer.from(await r.arrayBuffer())).trim().toBuffer()).resize(96, 96, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 82, effort: 6 }).toFile(berkas(n));
      sisa = sisa.filter((x) => x !== n); await jeda(1000);
    }
  }
  console.log(`${jenis}: ${nama.length - sisa.length} dari ${nama.length}`, sisa.length ? `| tanpa gambar: ${sisa.join(", ")}` : "");
}
