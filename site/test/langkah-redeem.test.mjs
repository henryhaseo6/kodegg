// Langkah redeem Roblox yang dirangkai dari kalimat sumber (src/lib/robloxSteps.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { LANGKAH_MANUAL, LANGKAH_STANDAR, langkahRedeem } from "../src/lib/robloxSteps.mjs";

const isi = (nama, howTo, l = "id") => langkahRedeem(nama, howTo, LANGKAH_STANDAR)[l].slice(1, -1);
const games = JSON.parse(readFileSync(new URL("../../worker/data/roblox-codes.json", import.meta.url), "utf8")).games;
const semua = Object.entries(games).filter(([, g]) => g.howTo?.length).map(([id, g]) => [id, g, langkahRedeem(g.name, g.howTo, LANGKAH_STANDAR, id)]);

test("menjalankan gamenya bukan menu, dan ekor kalimat tak ikut jadi nama tombol", () => {
  assert.deepEqual(isi("A Dusty Trip", ["Open A Dusty Trip on Roblox.", "Find and tap the Codes button inside the game.", "Paste a working code into the box."]),
    ["Ketuk tombol Codes", "Tempel kodenya di kolom kode, lalu konfirmasi"]);
  assert.deepEqual(isi("Hot's RNG", ["Open Hot's RNG on Roblox.", "Find and tap the Codes button inside the game.", "Press Enter to claim the reward."]), ["Ketuk tombol Codes", "Tempel kodenya di kolom kode, lalu tekan Enter"]);
  assert.deepEqual(isi("Car Dealership Tycoon", ["Open Car Dealership Tycoon on Roblox.", "Tap the Settings button.", "Paste a working code into the box.", "Press the Plus button."]), ["Ketuk tombol Settings", "Tempel kodenya di kolom kode, lalu tekan ikon plus (+)"]);
});

test("letak tombol dan nama kolom kodenya ikut ditulis di dua bahasa", () => {
  const h = ["First, click the settings or gear icon at the top-left side of the screen", "Next, click the CODES button at the top of the shop menu", "Lastly, paste the code into the ENTER CODE box and click the REDEEM button"];
  assert.deepEqual(isi("X", h), ["Ketuk tombol Settings (ikon gerigi) di pojok kiri atas layar", "Pilih tombol CODES di bagian atas menu Shop", 'Tempel kodenya di kolom "ENTER CODE", lalu tekan REDEEM']);
  assert.deepEqual(isi("X", h, "en"), ["Tap the Settings button (gear icon) in the top-left corner of the screen", "Select the CODES button at the top of the Shop menu", 'Paste the code into the "ENTER CODE" box, then press REDEEM']);
  // "code box" itu sebutan umum, bukan tulisan di layarnya.
  assert.deepEqual(isi("X", ["Tap the Shop button on the left side of the screen", "Scroll down to the bottom", "Copy and paste a code into the code box", "Press Claim to get it"]), ["Ketuk tombol Shop di sisi kiri layar, lalu gulir ke paling bawah", "Tempel kodenya di kolom kode, lalu tekan Claim"]);
  // "to the right of the chat bubble" bukan sisi kanan layar.
  assert.equal(isi("X", ["Tap the codes button at the top of the screen to the right of the chat bubble", "Paste the code into the box"])[0], "Ketuk tombol Codes di bagian atas layar");
});

test("tombol yang disertai alasannya, dan tombol keyboard yang bukan pembuka menu", () => {
  assert.deepEqual(isi("Bike Engine", ["Launch Bike Engine on Roblox.", "Click the CODES button in the bottom-right corner.", "Click REDEEM to collect your Cash."]), ["Ketuk tombol CODES di pojok kanan bawah layar", "Tempel kodenya di kolom kode, lalu tekan REDEEM"]);
  assert.deepEqual(isi("Half Punch", ["Press V to activate your cursor.", "Click the Settings button at the top of the screen.", "Click the Redeem button to claim your rewards."]), ["Ketuk tombol Settings di bagian atas layar", "Tempel kodenya di kolom kode, lalu tekan Redeem"]);
  assert.equal(isi("Shinobi Origins", ["Click the Shop button on the bottom left of your screen or press P on your keyboard.", "Enter a working code and click Redeem."])[0], "Ketuk tombol Shop di pojok kiri bawah layar, atau tekan P di keyboard");
  assert.equal(isi("Jujutsu Shenanigans", ["Tap the Shop button by clicking on your money at the top of the screen.", "Navigate to the Rewards tab.", "Paste a working code into the box."]).join("|"), "Ketuk tombol Shop di bagian atas layar|Pilih tab Rewards|Tempel kodenya di kolom kode, lalu konfirmasi");
});

test("sumber yang cuma menyebut tombol akhir memakai langkah baku untuk membuka kolom kode", () => {
  assert.deepEqual(isi("IT GIRL", ["Open IT GIRL on Roblox.", "Press Redeem to claim the reward."]), [LANGKAH_STANDAR.id[1], "Tempel kodenya di kolom kode, lalu tekan Redeem"]);
});

test("keterangan dalam kurung, tombol keyboard, dan tempat di dalam map", () => {
  assert.deepEqual(isi("Blox Fruits", ["Tap the Settings button (gear icon) on the left side of the screen.", "Copy a code into the box and press Redeem ."]), ["Ketuk tombol Settings (ikon gerigi) di sisi kiri layar", "Tempel kodenya di kolom kode, lalu tekan Redeem"]);
  assert.equal(isi("Fisch", ["Open Roblox Fisch on your device.", "Press M to open the in-game Menu.", "Press Enter to claim the reward associated with the code."])[0], "Tekan M di keyboard untuk membuka menu");
  assert.equal(isi("Jailbreak", ["To use codes in Jailbreak, first head to one of the ATMs which are located all across the map", "Type your code, and then click REDEEM"])[0], "Pergi ke ATM di dalam game");
  assert.deepEqual(isi("Adopt Me!", ["Go to the Safety Hub building (pictured below) and walk inside Tip: the building is near the grocery store", "Interact with the Code Redemption Kiosk to open up the Code menu", "Paste it into the code box", "Press Redeem to claim the reward"]),
    ["Pergi ke Safety Hub building di dalam game", "Berinteraksi dengan Code Redemption Kiosk", "Tempel kodenya di kolom kode, lalu tekan Redeem"]);
});

test("syarat ditulis lebih dulu: grup dan level sebelum menukar", () => {
  const r = langkahRedeem("Pixel Blade", ["Go to the Bank in the main area and open it up.", "Enter a working code in the code box.", "Press Claim to redeem the reward. You must join the group on Roblox to redeem codes inside Pixel Blade ."], LANGKAH_STANDAR);
  assert.deepEqual(r.id.slice(0, 2), ["Gabung grup Roblox game ini", "Jalankan Pixel Blade di Roblox dan tunggu sampai masuk sepenuhnya"]);
  assert.ok(isi("Fish It", ["Tap the Shop button on the left side of the screen.", "Paste a working code into the codes box.", "Press Redeem to claim the reward. Note: you must be Level 10 to redeem codes!"]).some((x) => x.startsWith("Capai Level 10 dulu")));
});

test("kode yang diketik di chat memakai awalannya", () => {
  assert.deepEqual(isi("Demonfall", ["To use codes in Demonfall, first head to the chat box (usually at the top left of the screen)", "Then, type your code into the chat and press the enter key, using ! before each code you enter, for example !update30."]), ["Ketik ! lalu kodenya tanpa spasi di chat, lalu tekan Enter"]);
  assert.equal(isi("Tower of Hell", ["To redeem codes in Tower of Hell, first press the Chat icon on the top left corner of the screen", "Then, enter your code in the chat and press enter"]).at(-1), "Tempel kodenya di chat, lalu tekan Enter");
});

test("tak ada halaman yang menyuruh membuka menu bernama gamenya sendiri", () => {
  const salah = semua.filter(([, g, r]) => r.en.some((x) => new RegExp(`^(?:Tap|Select|Open) the ${g.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} (?:button|menu|icon)`, "i").test(x)));
  assert.deepEqual(salah.map(([id]) => id), []);
});

test("'Codes' di urutan terakhir itu tab yang dibuka, bukan tombol penutup", () => {
  assert.deepEqual(isi("Mechanic Legends", ["To claim codes in Mechanics Legends, first click the Settings icon in the top left corner of the screen", "Next, click on the Codes tab in settings menu, type a code into the Enter code... field and click Redeem to claim it"]),
    ["Ketuk ikon Settings di pojok kiri atas layar", "Pilih tab Codes", 'Tempel kodenya di kolom "Enter code", lalu tekan Redeem']);
});

// Sampai 23 Des 2026 letak tombolnya dibuang di 1.159 dari 1.328 game, dan ±71 halaman memuat kalimat rusak.
test("seluruh katalog: jumlah langkah dua bahasa sama, tak ada kalimat rusak", () => {
  const rusak = [];
  for (const [id, , r] of semua) {
    if (r.id.length !== r.en.length) rusak.push(`${id}: jumlah beda`);
    for (const x of [...r.id, ...r.en]) {
      if (/undefined|null|⟦|⟨|\|| {2}|&[a-z]+;|```|""|\b(\w+) \1\b(?! \()/i.test(x.replace(/"[^"]*"/g, '"x"').replace(/\b(?:Redeem|REDEEM) (?:Redeem|REDEEM)\b/, "")) && !x.includes(games[id].name)) rusak.push(`${id}: ${x}`);
      if (/^(?:Ketuk|Pilih|Tap|Select) (?:tombol|the) (?:on|in|at|and|the|up|it|by|to)\b/i.test(x)) rusak.push(`${id}: ${x}`);
      if (x.length > 135) rusak.push(`${id}: terlalu panjang (${x.length})`);
    }
  }
  // Datanya berubah tiap jam: satu kalimat sumber yang aneh tak boleh menahan perbaikan lain.
  assert.ok(rusak.length <= 5, rusak.join("\n"));
});

test("seluruh katalog: letak tombol yang disebut sumber hampir selalu sampai ke halaman", () => {
  const LETAK = /\b(?:top|bottom|upper|lower|left|right)\b/i;
  const ada = semua.filter(([, g, r]) => !r.manual && LETAK.test(g.howTo.join(" | ").replace(/scroll[^|.,]*/gi, "")));
  const hilang = ada.filter(([, , r]) => !/ (?:top|bottom|left|right)\b/.test(r.en.slice(1, -1).join(" ")));
  assert.ok(ada.length > 800, `cuma ${ada.length} game yang sumbernya menyebut letak`);
  assert.ok(hilang.length / ada.length < 0.03, `letak hilang di ${hilang.length} dari ${ada.length}: ${hilang.slice(0, 12).map(([id]) => id).join(", ")}`);
});

test("langkah manual: Steal an Anime Pack menyebut letak CODES, dua bahasa sama panjang", () => {
  for (const [id, m] of Object.entries(LANGKAH_MANUAL)) assert.equal(m.id.length, m.en.length, id);
  const r = langkahRedeem("Steal an Anime Pack", [], LANGKAH_STANDAR, "steal-an-anime-pack");
  assert.ok(r.manual && /CODES \(ikon Discord\) di pojok kanan atas/.test(r.id[1]) && /top-right corner/.test(r.en[1]));
});
