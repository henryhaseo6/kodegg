// Semua halaman daftar memakai satu bentuk filter (saring.css + GrupSaring + KotakCari).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = fileURLToPath(new URL("../src/", import.meta.url));
const baca = (f) => readFileSync(join(SRC, f), "utf8");
const berkas = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? berkas(p) : /\.(astro|css)$/.test(n) ? [p] : [];
});

const DAFTAR = [
  "components/FeedPage.astro", "components/KalenderPage.astro", "components/CatalogPage.astro",
  "components/PanduanPage.astro", "components/RedeemPage.astro", "pages/[lang]/roblox/index.astro",
];

test("halaman daftar memakai bilah filter bersama", () => {
  for (const f of DAFTAR) {
    const s = baca(f);
    assert.match(s, /class="saring[ "]/, `${f}: tidak ada bilah .saring`);
    assert.match(s, /<GrupSaring /, `${f}: tombol filter tidak lewat GrupSaring`);
    assert.match(s, /<KotakCari /, `${f}: kotak cari tidak lewat KotakCari`);
  }
});

test("gaya filter lama tidak dipakai lagi", () => {
  const lama = /(?<![\w-])(rb-ctl|jl-ctl|fp-ctl|kp-ctl|kp-search|kp-sel|gp-chips|cal-ctl|cal-cari|cal-chips|cal-view)(?![\w-])/;
  const sisa = berkas(SRC).filter((p) => lama.test(readFileSync(p, "utf8"))).map((p) => p.slice(SRC.length));
  assert.deepEqual(sisa, []);
});

test("kelompok filter yang panjang dan semua filter di HP jadi dropdown", () => {
  const g = baca("components/GrupSaring.astro"), c = baca("styles/saring.css");
  assert.match(g, /selalu: isi\.length > 8/);
  assert.match(g, /<PilihSaring /);
  assert.match(c, /\.sr-grup\.selalu \{ display: none; \}/);
  assert.match(c, /@media \(max-width: 1000px\) \{\s*\.sr-grup\.lipat \{ display: none; \}/);
});
