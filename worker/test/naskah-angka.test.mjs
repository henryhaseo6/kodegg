// Naskah suara Indonesia: "25,000" harus dibaca dua puluh lima ribu, bukan "dua puluh lima koma nol nol nol".
import assert from "node:assert/strict";
import { test } from "node:test";
import { susunNaskah } from "../video/naskah.mjs";

const ucap = (reward, bahasa) => susunNaskah({ name: "Uji", activeCount: 1, codes: [{ code: "A", reward }], bahasa }).teks;

test("pemisah ribuan diucapkan dengan kata di suara Indonesia", () => {
  for (const [asal, hasil] of [
    ["1x Skill Tree Reset + 25,000 Candy Canes", "1x Skill Tree Reset + 25 ribu Candy Canes"],
    ["$1,000,000 Cash", "1 juta dolar Cash"], ["50,000x Luck, 300 Gems", "50 ribu kali Luck, 300 Gems"], ["12,500+ Coins", "12 ribu 500+ Coins"],
    ["1,000 Gems + 1,250 Coins", "seribu Gems + seribu 250 Coins"], ["40,000,400 Gems", "40 juta 400 Gems"], ["2,345,678 Yen", "2 juta 345 ribu 678 Yen"],
    ["35,000, 2 Keys", "35 ribu, 2 Keys"], ["Bling ×20,000", "Bling sebanyak 20 ribu"], ["5,000 XP", "5 ribu XP"],
  ]) assert.ok(ucap(asal).includes(`isinya ${hasil}.`), `${asal} → ${ucap(asal)}`);
});

test("yang bukan pemisah ribuan tak diubah", () => {
  for (const asal of ["1.25x Luck", "1.5K Gems", "1,5 jam Luck", "100, 200, 300 Gems", "14,9100 Coins", "2,000,00 Gold", "1,234.5 Cash"]) assert.ok(ucap(asal).includes(`isinya ${asal}.`), `${asal} → ${ucap(asal)}`);
});

test("suara Inggris tetap memakai koma", () => {
  assert.match(ucap("25,000 Candy Canes", "en"), /gives you 25,000 Candy Canes\./);
});
