// Gambar resmi di atas halaman Panduan (src/data/galeri-game.json, scripts/ambil-galeri-game.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { gambarGaleri } from "../src/lib/banner-event.mjs";
import { semuaCatatan } from "../src/lib/catatan.mjs";

const pilih = JSON.parse(readFileSync(new URL("../src/data/galeri-game.json", import.meta.url), "utf8"));
const roblox = JSON.parse(readFileSync(new URL("../../worker/data/roblox-codes.json", import.meta.url), "utf8")).games;

test("tiap game Roblox yang punya halaman Panduan punya satu gambar resmi, dan tak ada berkas yatim", () => {
  const butuh = semuaCatatan().filter(([id, c]) => c.halaman && roblox[id]).map(([id]) => id).sort();
  assert.deepEqual(butuh.filter((id) => !pilih[id]), [], "pilih gambarnya: node site/scripts/ambil-galeri-game.mjs --daftar <game>");
  assert.deepEqual(readdirSync(new URL("../public/assets/galeri/", import.meta.url)).sort(), Object.keys(pilih).map((g) => `${g}.webp`).sort());
  assert.deepEqual(gambarGaleri("fish-it"), { src: "/assets/galeri/fish-it.webp", lebar: 768, tinggi: 432 });
  assert.equal(gambarGaleri("tak-ada"), null);
});

test("tiap game mobile yang punya halaman Panduan punya gambar atas atau gambar rilis, dengan nama pemiliknya", () => {
  for (const [id, c] of semuaCatatan().filter(([id, c]) => c.halaman && !roblox[id])) {
    const g = c.gambarAtas ?? c.update.find((u) => u.gambar)?.gambar;
    assert.ok(g && c.gambarMilik, `${id}: isi gambarAtas dan gambarMilik`);
    for (const s of [g.src, g.besar].filter(Boolean)) assert.ok(existsSync(new URL(`../public${s}`, import.meta.url)), s);
  }
});

test("Infinity Nikki: tiap versi punya gambar dan tautan artikel resminya, dan tak ada berkas yatim", () => {
  const u = Object.fromEntries(semuaCatatan()).nikki.update.filter((x) => /^Version \d+\.\d+$/.test(x.en[0]));
  assert.ok(u.length >= 24 && u.every((x) => x.gambar && x.url));
  assert.deepEqual(u.flatMap((x) => [x.gambar.src, x.gambar.besar].filter(Boolean)).map((x) => x.split("/").at(-1)).sort(), readdirSync(new URL("../public/assets/catatan/nikki/", import.meta.url)).sort());
});
