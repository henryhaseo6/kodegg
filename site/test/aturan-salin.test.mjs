import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const baca = (f) => readFileSync(new URL(`../src/components/${f}`, import.meta.url), "utf8");

test("aturan menyalin: ada di semua halaman panduan, dan tautannya sampai ke bagian yang benar di Ketentuan", () => {
  for (const f of ["HalamanGame.astro", "HalamanKelas.astro"]) assert.equal(baca(f).split("<BolehSalin lang={lang} />").length, 2, f);
  assert.match(baca("BolehSalin.astro"), /route\("terms", lang\)\}#copying/);
  const k = baca("KetentuanPage.astro");
  assert.equal(k.split('j: "copying"').length, 3); // satu per bahasa
  assert.match(k, /<section id=\{s\.j\}>/);
});
