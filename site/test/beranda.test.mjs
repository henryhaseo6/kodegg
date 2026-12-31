// Beranda: dua baris berjalan (BarisJalan.astro) dan hal lain yang bergantung padanya.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { lajuBaris } from "../src/lib/laju-baris.mjs";

const baca = (f) => readFileSync(new URL(`../src/components/${f}.astro`, import.meta.url), "utf8");
const beranda = baca("HomePage"), jalan = baca("BarisJalan");

test("game populer dan berakhir segera berjalan sendiri", () => {
  assert.match(beranda, /<div class="hp-chips" data-jalan>/);
  assert.match(beranda, /<ul class="hp-list" data-jalan>\s*\{ending\.map/);
  assert.match(beranda, /<div class="hp-stats" data-jalan>/);
  assert.match(beranda, /<BarisJalan \/>/);
});

test("susunan atas: cari, game populer, berakhir segera, kotak angka, semuanya sebelum kolom kode", () => {
  const letak = ['class="hp-search"', 'class="hp-quick"', 'class="hp-ending" aria-labelledby="hp-end"', 'class="hp-stats"', 'class="hp-grid"'].map((x) => beranda.indexOf(x));
  assert.ok(letak.every((n, i) => n > (letak[i - 1] ?? 0)), letak.join());
});

test("baris berjalan: hormati 'kurangi gerakan', salinannya tak dibaca pembaca layar", () => {
  assert.match(jalan, /matchMedia\("\(prefers-reduced-motion: reduce\)"\)/);
  assert.match(jalan, /setAttribute\("aria-hidden", "true"\)/);
  assert.match(jalan, /tabIndex = -1/);
});

test("panel event didengar di dokumen, jadi salinan kartu di baris berjalan ikut membukanya", () => {
  const modal = baca("FeedModal");
  assert.match(modal, /document\.addEventListener\("click", [^\n]*closest\?\.\("\[data-feed\]"\)/);
  assert.doesNotMatch(modal, /querySelectorAll\("\[data-feed\]"\)/);
});

test("Roblox teramai 12 game di komputer, 8 di HP; game populer menaut ke daftar lengkapnya", () => {
  assert.match(beranda, /\.hp-hot li:nth-child\(n \+ 9\) \{ display: none; \}/);
  assert.match(beranda, /#\$\{JANGKAR_POPULER\}/);
  assert.match(baca("CatalogPage"), /id=\{JANGKAR_POPULER\}/);
});

test("halaman Update & Event memakai baris \"Berakhir segera\" yang sama dengan beranda", () => {
  const feed = baca("FeedPage"), halaman = readFileSync(new URL("../src/pages/[lang]/[page].astro", import.meta.url), "utf8");
  assert.match(feed, /<div class="fp-jalan" data-jalan>\s*\{data\.ending\.map/);
  assert.match(feed, /<BarisJalan \/>/);
  assert.match(feed, /<Kartu class="fp-end" data-berakhir=/); // dibuang skrip barisnya begitu event-nya lewat
  assert.match(beranda, /<li data-berakhir=/);
  assert.match(halaman, /loadBerakhirSegera\(lang, \{ feed: feed\.items, mobile: cat\.games, roblox \}\)/);
});

test("baris berjalan: makin panjang makin cepat, tapi ada batasnya", () => {
  assert.match(jalan, /\* lajuBaris\(lebar, el\.clientWidth\)/);
  assert.equal(lajuBaris(900, 1200), 32); assert.equal(lajuBaris(2400, 1200), 32);
  assert.ok(lajuBaris(6000, 1200) > 45 && lajuBaris(12000, 1200) > lajuBaris(6000, 1200));
  assert.equal(lajuBaris(60000, 1200), 100); assert.equal(lajuBaris(60000, 375), 60);
});
