// Banner halaman utama: tiap halaman punya gambarnya sendiri, berkasnya ada, dan daftar gamenya terisi (dipakai alt).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { loadRobloxGenreHubs } from "../src/lib/roblox.mjs";

const baca = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const game = JSON.parse(baca("src/data/banner-halaman.json"));
const LAIN = { kalender: "src/components/KalenderPage.astro", "minggu-ini": "src/pages/[lang]/roblox/codes-this-week.astro", promo: "src/pages/[lang]/roblox/promo-codes.astro" };
const HALAMAN = {
  ...LAIN,
  beranda: "src/components/HomePage.astro", kode: "src/components/RedeemPage.astro", roblox: "src/pages/[lang]/roblox/index.astro",
  panduan: "src/components/PanduanPage.astro", update: "src/components/FeedPage.astro", jelajah: "src/components/CatalogPage.astro",
};

const GENRE = Object.keys(game).filter((k) => k.startsWith("genre-"));

test("tiap halaman utama dan halaman daftar memakai bannernya sendiri", () => {
  assert.deepEqual(Object.keys(game).filter((k) => !GENRE.includes(k)).sort(), Object.keys(HALAMAN).sort());
  for (const [k, f] of Object.entries(HALAMAN)) assert.match(baca(f), new RegExp(`<KepalaHalaman\\s[^>]*?banner="${k}"`), k);
  assert.match(baca("src/pages/[lang]/roblox/genre/[genre]/[...page].astro"), /banner=\{`genre-\$\{slug\}`\}/);
});

test("tiap genre yang punya halaman daftar punya banner", async () => {
  for (const h of await loadRobloxGenreHubs()) assert.ok(game[`genre-${h.slug}`], `belum ada banner untuk genre ${h.slug}: tambahkan di scripts/buat-banner-halaman.mjs`);
});

test("tiap banner punya dua ukuran gambar yang ringan dan daftar game untuk alt", () => {
  assert.equal(readdirSync(new URL("../public/assets/banner/", import.meta.url)).length, Object.keys(game).length * 2);
  for (const k of Object.keys(game)) {
    assert.ok(game[k].length >= 4, k);
    for (const [s, maks] of [["", 200], ["-800", 80]]) {
      const kb = statSync(new URL(`../public/assets/banner/${k}${s}.webp`, import.meta.url)).size / 1024;
      assert.ok(kb > 10 && kb < maks, `${k}${s}: ${kb} KB`);
    }
  }
});
