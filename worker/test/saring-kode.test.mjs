// Saringan kode video (video/saring-kode.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { diragukan, diragukanMobile } from "../video/saring-kode.mjs";

const NOW = Date.parse("2026-12-16T12:00:00Z");

test("CEK DULU (check/srcCheck) dibuang di Roblox & mobile", () => {
  assert.equal(diragukan({ check: true }), true);
  assert.equal(diragukan({ srcCheck: true }), true);
  assert.equal(diragukan({}), false);
  assert.equal(diragukanMobile({ srcCheck: true, sources: ["hoyo-codes", "wiki"] }, NOW), true);
});

test("mobile: tracker beku, sumber basi ≥14 hari, dan kode satu situs editorial dibuang", () => {
  assert.equal(diragukanMobile({ sources: ["redeem-code-tracker"], sumberBeku: { sumber: "redeem-code-tracker", sejak: "2026-11-19" } }, NOW), true);
  assert.equal(diragukanMobile({ sources: ["wiki"], stale: true, fetchedAt: "2026-11-20T00:00:00Z" }, NOW), true);
  assert.equal(diragukanMobile({ sources: ["wiki"], stale: true, fetchedAt: "2026-12-15T00:00:00Z" }, NOW), false, "gangguan sesaat tak dibuang");
  assert.equal(diragukanMobile({ sources: ["pockettactics"] }, NOW), true, "NIKKE 16 Des: 5 kode mati dari satu situs");
  assert.equal(diragukanMobile({ sources: ["gameguide", "pocketgamer"] }, NOW), false, "dua situs = terkonfirmasi");
  assert.equal(diragukanMobile({ sources: ["hoyo-codes"] }, NOW), false, "satu sumber NON-editorial (API) tetap tampil");
  assert.equal(diragukanMobile({ sources: ["redeem-code-tracker"] }, NOW), false, "tracker yang tak beku tetap tampil");
});
