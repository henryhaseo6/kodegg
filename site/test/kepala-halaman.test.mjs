// Banner halaman utama: tiap halaman punya gambarnya sendiri, berkasnya ada, dan daftar gamenya terisi (dipakai alt).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";

const baca = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const game = JSON.parse(baca("src/data/banner-halaman.json"));
const HALAMAN = {
  beranda: "src/components/HomePage.astro", kode: "src/components/RedeemPage.astro", roblox: "src/pages/[lang]/roblox/index.astro",
  panduan: "src/components/PanduanPage.astro", update: "src/components/FeedPage.astro", jelajah: "src/components/CatalogPage.astro",
};

test("enam halaman utama memakai banner yang berbeda, lengkap dengan dua ukuran gambar", () => {
  assert.deepEqual(Object.keys(game).sort(), Object.keys(HALAMAN).sort());
  assert.equal(readdirSync(new URL("../public/assets/banner/", import.meta.url)).length, 12);
  for (const [k, f] of Object.entries(HALAMAN)) {
    assert.match(baca(f), new RegExp(`<KepalaHalaman [^\\n]*banner="${k}"`), k);
    assert.ok(game[k].length >= 5, k);
    for (const [s, maks] of [["", 200], ["-800", 80]]) {
      const kb = statSync(new URL(`../public/assets/banner/${k}${s}.webp`, import.meta.url)).size / 1024;
      assert.ok(kb > 10 && kb < maks, `${k}${s}: ${kb} KB`);
    }
  }
});
