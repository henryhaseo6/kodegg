// Cross-check editorial Roblox — pemisahan aktif/expired (tanpa jaringan).
import { test } from "node:test";
import assert from "node:assert/strict";
import { activeCodes, expiredCodes } from "../src/sources/roblox-crosscheck.mjs";

test("Techwiser: kode aktif sebelum judul Expired, kode expired sesudahnya (tanda tak terlihat diabaikan)", () => {
  const html = `<h2 class="wp-block-heading">Working Garden Tower Defense Codes</h2>
    <ul class="wp-block-list"><li><strong>REINDEER</strong> - 250 Candy Canes <strong>(<mark>new</mark>)</strong></li>
    <li><strong>SNOWBALL</strong> - 500 Candy Canes</li></ul>
    <h3 class="wp-block-heading">Expired Codes</h3>
    <ul class="wp-block-list"><li>⁨⁨<strong>LILY</strong> - 750 Seeds</li><li><strong>TURKEY</strong> - 500 Seeds</li></ul>`;
  const a = activeCodes(html), x = expiredCodes(html);
  assert.ok(a.has("reindeer") && a.has("snowball"));
  assert.ok(!a.has("lily") && !a.has("turkey"));
  assert.ok(x.has("lily") && x.has("turkey"));
});

test("pemisah expired memakai JUDUL, bukan tulisan 'expired codes' di <head>", () => {
  const html = `<html><head><meta name="description" content="All working codes plus expired codes list"></head><body>
    <h2 id="h-active-blox-fruits-codes">Active Blox Fruits Codes</h2><ul><li><strong>KITT_RESET</strong>: stat reset</li></ul>
    <p>Check the expired codes below.</p>
    <h3 id="h-expired-blox-fruits-codes">Expired Blox Fruits Codes</h3><ul><li><strong>OLDCODE</strong></li></ul></body></html>`;
  assert.ok(activeCodes(html).has("kitt_reset"), "kode aktif tak ikut terbaca expired");
  assert.ok(!activeCodes(html).has("oldcode"));
  assert.ok(expiredCodes(html).has("oldcode"));
  assert.ok(!expiredCodes(html).has("kitt_reset"));
});
