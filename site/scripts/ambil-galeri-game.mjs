#!/usr/bin/env node
// Satu gambar resmi per game Roblox untuk bagian atas halaman Panduan (21 Des 2026): node site/scripts/ambil-galeri-game.mjs [game…]
// Gambarnya = galeri yang dipasang developer di halaman gamenya, lewat API publik Roblox. Yang mana dari galerinya dipilih
// dengan mata: src/data/galeri-game.json = { game: ID aset }. Hindari yang penuh panah, angka clickbait, atau "???".
// Untuk melihat pilihan satu game: node site/scripts/ambil-galeri-game.mjs --daftar <game>
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SITUS = resolve(dirname(fileURLToPath(import.meta.url)), ".."), D = join(SITUS, "public/assets/galeri");
const pilih = JSON.parse(readFileSync(join(SITUS, "src/data/galeri-game.json"), "utf8"));
const games = JSON.parse(readFileSync(join(SITUS, "../worker/data/roblox-codes.json"), "utf8")).games;
const ambil = async (u) => { for (let i = 1; ; i++) { const r = await fetch(u, { signal: AbortSignal.timeout(20_000) }).catch(() => null); if (r?.ok) return r; if (i > 3) throw new Error(`${r?.status ?? "jaringan"} ${u.slice(0, 90)}`); await new Promise((ok) => setTimeout(ok, i * 2000)); } };
const arg = process.argv.slice(2);

if (arg[0] === "--daftar") {
  const r = await (await ambil(`https://thumbnails.roblox.com/v1/games/multiget/thumbnails?universeIds=${games[arg[1]].universeId}&countPerUniverse=10&defaults=true&size=768x432&format=Png&isCircular=false`)).json();
  for (const t of r.data[0].thumbnails) console.log(t.targetId, t.imageUrl);
} else {
  mkdirSync(D, { recursive: true });
  const mau = Object.entries(pilih).filter(([g]) => (arg.length ? arg.includes(g) : !existsSync(join(D, `${g}.webp`))));
  const url = new Map();
  for (let i = 0; i < mau.length; i += 30) for (const x of (await (await ambil(`https://thumbnails.roblox.com/v1/assets?assetIds=${mau.slice(i, i + 30).map(([, a]) => a).join(",")}&size=768x432&format=Png`)).json()).data) if (x.state === "Completed") url.set(x.targetId, x.imageUrl);
  for (const [g, a] of mau) {
    if (!url.has(a)) { console.log(`${g}: gambar ${a} tak tersedia`); continue; }
    const r = await sharp(Buffer.from(await (await ambil(url.get(a))).arrayBuffer())).resize(768, 432, { fit: "cover" }).webp({ quality: 78 }).toFile(join(D, `${g}.webp`));
    console.log(`${g}: ${Math.round(r.size / 1024)} KB`);
  }
}
