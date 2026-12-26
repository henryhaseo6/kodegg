// Catatan status Roblox Den bukan hadiah (src/hadiah-den.mjs). Contoh nyata 18 Des 2026.
import { test } from "node:test";
import assert from "node:assert/strict";
import { hadiahTanpaCatatan, pisahSyarat } from "../src/hadiah-den.mjs";
import { isiBaris } from "../src/sources/robloxden.mjs";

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

test("syarat yang nempel di hadiah dipisah, dan hadiah kosong tetap kosong", () => {
  for (const [a, hadiah, syarat] of [
    ["Rewards.To use this code, you must be at least level 12,500 in-game", null, "To use this code, you must be at least level 12,500 in-game"],
    ["Free Rewards.You must be level 7 or above to claim this code", null, "You must be level 7 or above to claim this code"],
    ["100 Clan Rerolls, and 8 Cosmetic Crates.For level 12,500+ only", "100 Clan Rerolls, and 8 Cosmetic Crates", "For level 12,500+ only"],
    ["10 Soul Blessings, and 3 Soul Vials.Show more", "10 Soul Blessings, and 3 Soul Vials", null],
    ["2 100,000x Instant Rolls.Show moreYou must have 500,000 Rolls to use this code", "2 100,000x Instant Rolls", "You must have 500,000 Rolls to use this code"],
    ["500 Coins.To use this code, you must at least have** 100 Rolls**", "500 Coins", "To use this code, you must at least have 100 Rolls"],
  ]) assert.deepEqual(pisahSyarat(a), { hadiah, syarat }, a);
  for (const r of ["500 Gems. Level 10+", "1.5x Coins", "Dr.Doom Card", "50K gems. LEVEL REQ: 5", "Rewards (requires Level 5)"]) assert.deepEqual(pisahSyarat(r), { hadiah: r, syarat: null });
  assert.deepEqual(pisahSyarat(null), { hadiah: null, syarat: null });
});

test("baris Roblox Den: hadiah dan kotak syaratnya dibaca terpisah", () => {
  const kotak = '<div class="notice notice--important"><span class="notice__icon"><svg></svg></span><p>You must have <strong>500,000 Rolls</strong> to use this code.</p></div>';
  const panjang = '<div class="code-description code-description--clampable"><div class="code-description__content">This code credits your account with <strong>5 Luck Potions</strong> and <strong>2 Rolls</strong>.</div></div><button class="code-description__toggle"><span>Show more</span></button>';
  assert.deepEqual(isiBaris(panjang + kotak), { reward: "5 Luck Potions and 2 Rolls", syarat: "You must have 500,000 Rolls to use this code" });
  assert.deepEqual(isiBaris(panjang), { reward: "5 Luck Potions and 2 Rolls", syarat: null });
  assert.deepEqual(isiBaris(`This code credits your account with <strong>50 Wins</strong>.${kotak}`), { reward: "50 Wins", syarat: "You must have 500,000 Rolls to use this code" });
  assert.deepEqual(isiBaris(undefined), { reward: null, syarat: null });
});

test("hadiah yang angkanya kehilangan nama barang dibuang, syaratnya tetap", () => {
  const kosong = { hadiah: null, syarat: null };
  assert.deepEqual(pisahSyarat("50, 40,000,400, and the Uru (MASTER)"), kosong);
  assert.deepEqual(pisahSyarat("40 and 3,000"), kosong);
  assert.deepEqual(pisahSyarat("50, 40,000,400, and the Uru (MASTER).You must be at least level 100 to use this code"), { hadiah: null, syarat: "You must be at least level 100 to use this code" });
  for (const r of ["50K, 10 Lucky Spins", "35,000, a Quantum Sprinkler and an Epic Egg", "1,000,000", "50 Stardust, 4000 Gems", "5,000 Cash, and 5,000 Style Currency", "10,000 Style Coins and 15,000 Cash"]) assert.deepEqual(pisahSyarat(r), { hadiah: r, syarat: null });
});
