import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { namaSumber } from "../src/lib/nama-sumber.mjs";
import { SUMBER, SUMBER_KOMUNITAS } from "../../worker/src/sources/discord-resmi.mjs";

test("nama sumber Discord diterjemahkan di EN, apa adanya di ID; nama diri tak berubah", () => {
  // Kuncinya diambil dari worker: bila namanya diganti di sana, tes ini yang gagal,
  // bukan halaman EN yang diam-diam kembali berbahasa Indonesia.
  assert.equal(namaSumber(SUMBER, "en"), "official Discord");
  assert.equal(namaSumber(SUMBER_KOMUNITAS, "en"), "community Discord");
  assert.equal(namaSumber(SUMBER, "en", { awal: true }), "Official Discord");
  assert.equal(namaSumber(SUMBER, "id"), "Discord resmi");
  assert.equal(namaSumber(SUMBER_KOMUNITAS, "id", { awal: true }), "Discord komunitas");
  for (const l of ["id", "en"]) for (const n of ["Roblox Den", "pocketgamer", "tot.wiki", "game.guide"]) {
    assert.equal(namaSumber(n, l), n);
    assert.equal(namaSumber(n, l, { awal: true }), n);
  }
});

test("baris kode & halaman Sumber memakai namaSumber, bukan nama mentah", () => {
  const baca = (f) => readFileSync(new URL(`../src/components/${f}`, import.meta.url), "utf8");
  assert.match(baca("CodeRow.astro"), /namaSumber\(s, lang\)/);
  assert.match(baca("SumberPage.astro"), /namaSumber\(s\.name, lang/);
});
