// Catatan status Roblox Den bukan hadiah (src/hadiah-den.mjs). Contoh nyata 18 Des 2026.
import { test } from "node:test";
import assert from "node:assert/strict";
import { hadiahTanpaCatatan } from "../src/hadiah-den.mjs";

test("catatan status Den dibuang, hadiahnya verbatim", () => {
  for (const [a, b] of [
    ["Found 6 hours ago and not tested by Roblox Den's team yet", null],
    ["Found 1 day ago and not tested by Roblox Den's team yet.", null],
    ["Rewards not confirmed. Confirmed working by Roblox Den users", null],
    ["Likely rewards: 5 Race Rerolls and 10 Variant Rerolls. Confirmed working by Roblox Den users", "Likely rewards: 5 Race Rerolls and 10 Variant Rerolls"],
    ["Likely rewards: 1,500 RM. Confirmed working by Roblox Den users", "Likely rewards: 1,500 RM"],
  ]) assert.equal(hadiahTanpaCatatan(a), b, a);
});

test("hadiah biasa tak disentuh, termasuk yang memuat kata mirip", () => {
  for (const r of ["Found Family Title", "x2 Luck (30 mins).", "Lost and Found Box", "500 Gems. Level 10+", "1.5x Coins"]) assert.equal(hadiahTanpaCatatan(r), r);
  assert.equal(hadiahTanpaCatatan(null), null);
  assert.equal(hadiahTanpaCatatan(""), null);
});
