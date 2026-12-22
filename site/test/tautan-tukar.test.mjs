// Tautan ke halaman redeem resmi (src/lib/redeem.mjs), dipakai tombol TUKAR di tiap baris kode.
import { test } from "node:test";
import assert from "node:assert/strict";
import { REDEEM, redeemInfo, tautanTukar } from "../src/lib/redeem.mjs";
import { GAMES } from "../../worker/src/games.mjs";

test("kode terisi sendiri hanya di halaman yang memang menerimanya, dan hurufnya aman di URL", () => {
  assert.equal(tautanTukar("hsr", "AeonAha"), "https://hsr.hoyoverse.com/gift?code=AeonAha");
  assert.equal(tautanTukar("gi", "A B&C"), "https://genshin.hoyoverse.com/en/gift?code=A%20B%26C");
  assert.equal(tautanTukar("hsr"), "https://hsr.hoyoverse.com/gift");
  assert.equal(tautanTukar("mlbb", "KODE1"), "https://www.mobilelegends.com/redeem");
});

test("game tanpa halaman redeem resmi dan game Roblox tak mendapat tautan", () => {
  for (const id of ["wuwa", "r1999", "tlon", "supes", "game-baru", undefined]) assert.equal(tautanTukar(id, "KODE"), null, id);
});

test("alamat di worker/src/games.mjs sama dengan yang tampil di situs", () => {
  // Dulu berbeda: WuWa ke beranda Kuro Games, AFK Journey ke alamat mati, dan enam game web tak bertautan sama sekali.
  for (const [id, g] of Object.entries(GAMES)) assert.equal(g.redeemUrl ?? null, REDEEM[id]?.web ?? null, id);
});

test("tiap halaman redeem memakai https dan punya langkah di dua bahasa", () => {
  for (const [id, r] of Object.entries(REDEEM)) {
    if (!r.web) { assert.ok(!r.isi && !r.webSteps, id); continue; }
    assert.match(r.web, /^https:\/\//, id);
    const [a, b] = ["id", "en"].map((l) => redeemInfo(id, l).webSteps);
    assert.ok(a.length >= 3 && a.length === b.length, id);
    assert.ok(a.join().includes("tombolnya ada di halaman ini") && b.join().includes("the button is on this page"), id);
    // Tanpa nama akun, langkah bawaan akan menulis "Login akun  lalu ...".
    assert.ok(r.webSteps || r.account, id);
  }
});
