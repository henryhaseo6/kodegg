// Langkah redeem Roblox yang dirangkai dari kalimat sumber (src/lib/robloxSteps.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LANGKAH_STANDAR, langkahRedeem } from "../src/lib/robloxSteps.mjs";

const isi = (nama, howTo) => langkahRedeem(nama, howTo, LANGKAH_STANDAR).id.slice(1, -1);

test("menjalankan gamenya bukan menu, dan ekor kalimat tak ikut jadi nama tombol", () => {
  assert.deepEqual(isi("A Dusty Trip", ["Open A Dusty Trip on Roblox.", "Find and tap the Codes button inside the game.", "Paste a working code into the box."]),
    ["Buka menu lewat Codes", "Tempel kodenya di kolom kode, lalu konfirmasi"]);
  assert.deepEqual(isi("Hot's RNG", ["Open Hot's RNG on Roblox.", "Find and tap the Codes button inside the game.", "Press Enter to claim the reward."]), ["Buka menu lewat Codes", "Tempel kodenya, lalu tekan Enter"]);
  assert.deepEqual(isi("Car Dealership Tycoon", ["Open Car Dealership Tycoon on Roblox.", "Tap the Settings button.", "Press the Plus button."]), ["Buka menu lewat Settings", "Tempel kodenya, lalu tekan Plus"]);
});

test("tombol yang disertai alasannya, dan tombol keyboard yang bukan pembuka menu", () => {
  assert.deepEqual(isi("Bike Engine", ["Launch Bike Engine on Roblox.", "Click the CODES button in the bottom-right corner.", "Click REDEEM to collect your Cash."]), ["Buka menu lewat CODES", "Tempel kodenya, lalu tekan REDEEM"]);
  assert.deepEqual(isi("Half Punch", ["Press V to activate your cursor.", "Click the Settings button at the top of the screen.", "Click the Redeem button to claim your rewards."]), ["Buka menu lewat Settings", "Tempel kodenya, lalu tekan Redeem"]);
});

test("sumber yang cuma menyebut tombol akhir memakai langkah baku untuk membuka kolom kode", () => {
  assert.deepEqual(isi("IT GIRL", ["Open IT GIRL on Roblox.", "Press Redeem to claim the reward."]), [LANGKAH_STANDAR.id[1], "Tempel kodenya, lalu tekan Redeem"]);
});

test("keterangan dalam kurung, tombol keyboard, dan tempat di dalam map", () => {
  assert.deepEqual(isi("Blox Fruits", ["Tap the Settings button (gear icon) on the left side of the screen.", "Copy a code into the box and press Redeem ."]), ["Buka menu lewat Settings", "Tempel kodenya, lalu tekan Redeem"]);
  assert.equal(isi("Fisch", ["Open Roblox Fisch on your device.", "Press M to open the in-game Menu.", "Press Enter to claim the reward associated with the code."])[0], "Tekan M untuk membuka menu");
  assert.equal(isi("Jailbreak", ["To use codes in Jailbreak, first head to one of the ATMs which are located all across the map", "Type your code, and then click REDEEM"])[0], "Pergi ke ATM di dalam game");
});

test("tak ada halaman yang menyuruh membuka menu bernama gamenya sendiri", () => {
  const games = JSON.parse(readFileSync(new URL("../../worker/data/roblox-codes.json", import.meta.url), "utf8")).games;
  const salah = Object.entries(games).filter(([id, g]) => g.howTo?.length && langkahRedeem(g.name, g.howTo, LANGKAH_STANDAR, id).en.some((x) => x.toLowerCase() === `open the menu via ${g.name}`.toLowerCase()));
  assert.deepEqual(salah.map(([id]) => id), []);
});

test("'Codes' di urutan terakhir itu tab yang dibuka, bukan tombol penutup", () => {
  assert.deepEqual(isi("Mechanic Legends", ["To claim codes in Mechanics Legends, first click the Settings icon in the top left corner of the screen", "Next, click on the Codes tab in settings menu, type a code into the Enter code... field and click Redeem to claim it"]),
    ["Buka menu lewat Settings", "Pilih Codes", "Tempel kodenya di kolom kode, lalu konfirmasi"]);
});
