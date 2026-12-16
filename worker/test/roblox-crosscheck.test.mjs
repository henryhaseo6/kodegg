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
