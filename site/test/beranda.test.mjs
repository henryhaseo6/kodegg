// Beranda: dua baris berjalan (BarisJalan.astro) dan hal lain yang bergantung padanya.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const baca = (f) => readFileSync(new URL(`../src/components/${f}.astro`, import.meta.url), "utf8");
const beranda = baca("HomePage"), jalan = baca("BarisJalan");

test("game populer dan berakhir segera berjalan sendiri", () => {
  assert.match(beranda, /<div class="hp-chips" data-quick data-jalan>/);
  assert.match(beranda, /<ul class="hp-list" data-jalan>\s*\{ending\.map/);
  assert.match(beranda, /<BarisJalan \/>/);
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
