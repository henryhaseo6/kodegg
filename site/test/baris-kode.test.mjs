// Baris kode: kode, hadiah, dan sumber satu baris, yang kepanjangan bergeser (components/CodeRow.astro).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const s = readFileSync(new URL("../src/components/CodeRow.astro", import.meta.url), "utf8");

test("kode, ejaan lain, hadiah, dan sumber masing-masing satu baris berjalan dengan tepat satu isi", () => {
  for (const x of ['<code class="kr-jl"><span>{card.code}</span></code>', 'class="kr-alt kr-jl"', '<span class="kr-jl"><span class="kr-item">', '<span class="kr-jl"><span>{card.reward}</span></span>', '<span class="kr-src kr-jl"><span>'])
    assert.equal(s.split(x).length, 2, x);
});

test("tetap terbaca utuh tanpa gerakan, dan berhenti saat disorot atau difokus", () => {
  assert.match(s, /@media \(prefers-reduced-motion: reduce\), \(scripting: none\) \{\s*\.kr-jl, \.kr-jl > span \{ white-space: normal;/);
  assert.match(s, /\.kr:hover \.kr-jl,\s*\.kr:focus-within \.kr-jl,[\s\S]{0,90}animation-play-state: paused/);
  assert.doesNotMatch(s, /cloneNode/); // salinan teks akan ikut tersalin saat orang memblok kodenya
});
