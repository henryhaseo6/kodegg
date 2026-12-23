// Pemilihan sumber langkah redeem: RoCodes atau Roblox Den (src/langkah-sumber.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { denLebihJelas, pilihHowTo } from "../src/langkah-sumber.mjs";
import { ROBLOX_HOWTO_PIN } from "../src/roblox-games.mjs";

const UMUM = ["Open X on Roblox.", "Find and tap the Codes button inside the game.", "Paste a working code into the box."];
const DEN = ["First, click the Codes button on the left side of the screen", "Lastly, paste the code into the Enter code box and click Redeem"];
const RO = ["Tap the Settings button at the top left.", "Paste a working code into the box."];

test("RoCodes yang tak menyebut letak kalah dari Den yang menyebutnya", () => {
  assert.equal(denLebihJelas(UMUM, DEN), true);
  assert.equal(pilihHowTo("x", UMUM, DEN, null, null).howToSrc, "den");
  assert.equal(pilihHowTo("x", RO, DEN, null, null).howToSrc, "rocodes");
  // "scroll to the bottom" bukan letak tombol.
  assert.equal(denLebihJelas(["Tap the Shop button", "Scroll down to the bottom of the shop"], DEN), true);
});

test("syarat yang cuma ada di RoCodes tak boleh hilang", () => {
  assert.equal(pilihHowTo("x", ["Join the Group and like the game on Roblox.", ...UMUM], DEN, null, null).howToSrc, "rocodes");
});

test("sumber tak berpindah hanya karena salah satunya tak ditarik run ini", () => {
  assert.deepEqual(pilihHowTo("x", UMUM, null, DEN, "den"), { howTo: DEN, howToSrc: "den" });
  assert.deepEqual(pilihHowTo("x", null, DEN, RO, "rocodes"), { howTo: RO, howToSrc: "rocodes" });
  assert.equal(pilihHowTo("x", null, DEN, UMUM, "rocodes").howToSrc, "den");
  assert.deepEqual(pilihHowTo("x", null, null, RO, "rocodes"), { howTo: RO, howToSrc: "rocodes" });
});

test("pin menang atas aturan otomatis, dan bertahan saat sumbernya tak ditarik", () => {
  assert.equal(pilihHowTo("nights99", RO, DEN, null, null).howToSrc, "den");
  assert.deepEqual(pilihHowTo("nights99", RO, null, DEN, "den"), { howTo: DEN, howToSrc: "den" });
  assert.equal(pilihHowTo("ryujin", UMUM, DEN, null, null).howToSrc, "rocodes");
  for (const v of Object.values(ROBLOX_HOWTO_PIN)) assert.ok(v === "den" || v === "rocodes");
});
