#!/usr/bin/env node
// Satu gambar resmi per game Roblox untuk bagian atas halaman Panduan (21 Des 2026): node site/scripts/ambil-galeri-game.mjs [game…]
// Gambarnya = galeri yang dipasang developer di halaman gamenya, lewat API publik Roblox. Yang mana dari galerinya dipilih
// dengan mata: src/data/galeri-game.json = { game: ID aset }. Hindari yang penuh panah, angka clickbait, atau "???".
// Nilai "discord:…" = gambar resmi dari pengumuman developer, dipasang dengan tangan (galerinya cuma punya satu gambar, sudah dipakai halaman kode).
// Untuk melihat pilihan satu game: node site/scripts/ambil-galeri-game.mjs --daftar <game>
// Gambar halaman KODE (harus beda dari yang di atas): node site/scripts/ambil-galeri-game.mjs --kode <game> <ID aset> [posisi 0-100]
// → assets/kode/<game>.webp + data/gambar-kode.json. posisi = bagian mana yang tampil saat dipotong melebar (0 atas, 100 bawah).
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
} else if (arg[0] === "--kode") {
  const [, g, a, posisi] = arg, F = join(SITUS, "src/data/gambar-kode.json");
  if (!games[g] || !/^\d+$/.test(a ?? "")) throw new Error("pakai: --kode <game> <ID aset> [posisi]");
  if (String(pilih[g]) === a) throw new Error(`${a} sudah dipakai di halaman Panduan`);
  const t = (await (await ambil(`https://thumbnails.roblox.com/v1/assets?assetIds=${a}&size=768x432&format=Png`)).json()).data[0];
  if (t?.state !== "Completed") throw new Error(`gambar ${a} tak tersedia`);
  const r = await sharp(Buffer.from(await (await ambil(t.imageUrl)).arrayBuffer())).resize(768, 432, { fit: "cover" }).webp({ quality: 78 }).toFile(join(SITUS, "public/assets/kode", `${g}.webp`));
  const data = { ...JSON.parse(readFileSync(F, "utf8")), [g]: { asal: `roblox:${a}`, ...(posisi && { posisi: Number(posisi) }) } };
  writeFileSync(F, JSON.stringify(Object.fromEntries(Object.entries(data).sort(([x], [y]) => x.localeCompare(y))), null, 1) + "\n");
  console.log(`${g}: ${Math.round(r.size / 1024)} KB`);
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
