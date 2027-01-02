// Daftar alamat yang boleh dihitung penghitung anonim (src/lib/hitung-hal.mjs → /hitung-hal.json).
import { test } from "node:test";
import assert from "node:assert/strict";
import { daftarHalaman } from "../src/lib/hitung-hal.mjs";
import { rapikanJalur } from "../../worker/src/hitung-halaman.mjs";

test("daftar halaman: beranda, halaman utama, genre, dan panduan per topik di dua bahasa; bentuknya dikenali server", async () => {
  const h = await daftarHalaman();
  for (const p of ["id", "en", "en/codes", "id/kode-redeem", "en/saved", "en/privacy", "en/roblox", "en/roblox/codes-this-week", "en/roblox/genre/rpg", "en/roblox/grimwilds/guide", "id/roblox/grimwilds/panduan", "en/roblox/grimwilds/updates", "en/roblox/grimwilds/guide/wizard", "id/roblox/grimwilds/panduan/wizard"])
    assert.ok(h.includes(p), p);
  assert.equal(new Set(h).size, h.length);
  assert.deepEqual(h.filter((p) => rapikanJalur(`/${p}/`) !== p), []);
  // halaman kode per game tak ikut: dikenali server dari daftar game, jumlahnya ribuan
  assert.deepEqual(h.filter((p) => /^(id|en)\/(game|roblox)\/[a-z0-9-]+$/.test(p) && !/\/(codes-this-week|promo-codes)$/.test(p)), []);
  assert.ok(JSON.stringify(h).length < 150_000, "dimuat Function di tiap isolate baru: harus kecil");
});
