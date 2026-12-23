// Daftar game pengganti (lib/game-lanjutan.mjs): idnya harus game yang kita pantau, datanya lengkap.
import { test } from "node:test";
import assert from "node:assert/strict";
import { LANJUTAN, urlLanjutan } from "../src/lib/game-lanjutan.mjs";
import { loadRobloxCatalog } from "../src/lib/roblox.mjs";

test("tiap game pengganti menempel ke game yang ada di katalog dan punya tautan sah", async () => {
  const id = new Set((await loadRobloxCatalog()).map((g) => g.id));
  for (const [k, l] of Object.entries(LANJUTAN)) {
    assert.ok(id.has(k), `${k} tak ada di katalog`);
    assert.ok(l.nama && l.grup, k);
    assert.match(urlLanjutan(l), /^https:\/\/www\.roblox\.com\/games\/\d+\/$/);
  }
});
