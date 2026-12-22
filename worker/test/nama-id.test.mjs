import { test } from "node:test";
import assert from "node:assert/strict";
import { PER, gabungJudul, judulBersih, judulIndonesia, pilihGiliran } from "../src/nama-id.mjs";

test("judulBersih: tag, emoji, dan embel-embel dibuang", () => {
  assert.equal(judulBersih("🎄[NATAL] Warisan TR"), "Warisan TR");
  assert.equal(judulBersih("[❄️]✈️ Bangun Pesawat"), "Bangun Pesawat");
  assert.equal(judulBersih("[W4] +1 Kecepatan Tombol Keluar | Permen & Cokelat"), "+1 Kecepatan Tombol Keluar");
  assert.equal(judulBersih("[UPD] | Tangkap Ikan! 🐟"), "Tangkap Ikan!");
  assert.equal(judulBersih("คนใต้เนทีฟ"), "");
  assert.equal(judulBersih(null), "");
});

test("judulIndonesia: hanya bila beda dari nama aslinya", () => {
  assert.equal(judulIndonesia("🎄[NATAL] Warisan TR", { name: "TR Legacy", rawName: "🎄[CHRISTMAS] TR Legacy" }), "Warisan TR");
  // Tag-nya saja yang diterjemahkan
  assert.equal(judulIndonesia("[❄️ Natal] Grimwilds", { name: "Grimwilds", rawName: "[❄️ XMAS] Grimwilds" }), "");
  assert.equal(judulIndonesia("DOORS 👁️ [ID]", { name: "DOORS", rawName: "DOORS 👁️" }), "");
  // Nama di situs berbeda dari judul Roblox, tapi judulnya tidak diterjemahkan
  assert.equal(judulIndonesia("Anime Thing [UPD]", { name: "Anime Thing Codes", rawName: "Anime Thing [UPD]" }), "");
  assert.equal(judulIndonesia("x".repeat(80), { name: "A" }), "");
});

test("judulIndonesia: judul berbagian mengambil bagian yang memuat nama game", () => {
  const g = { name: "Realistic Car Driving", rawName: "🎄 CHRISTMAS | Realistic Car Driving" };
  assert.equal(judulIndonesia("🎄 Natal | Mengemudi Mobil Realistis", g), "Mengemudi Mobil Realistis");
  assert.equal(judulIndonesia("Mengemudi Mobil Realistis", g), "Mengemudi Mobil Realistis");
});

test("pilihGiliran: game baru dulu, semua kebagian giliran, yang hilang dilewati", () => {
  const games = Object.fromEntries(Array.from({ length: 230 }, (_, i) => [`g${String(i).padStart(3, "0")}`, { universeId: i + 1 }]));
  games.zz = { universeId: 999 };
  games.hilang = { universeId: 5, hilangSejak: "2026-12-01" };
  games.tanpa = {};
  const catatan = Object.fromEntries(Object.keys(games).filter((k) => k !== "zz").map((k) => [k, ""]));
  assert.ok(pilihGiliran(games, catatan, 0).includes("zz"));
  const kena = new Set();
  for (let jam = 100; jam < 103; jam++) for (const id of pilihGiliran(games, { ...catatan, zz: "" }, jam)) kena.add(id);
  assert.equal(kena.size, 231);
  assert.ok(!kena.has("hilang") && !kena.has("tanpa"));
  assert.ok(pilihGiliran(games, {}, 7).length <= 4 * PER);
});

test("gabungJudul: tak dijawab = judul lama, keluar katalog = dibuang, urutan tetap", () => {
  const games = { b: { universeId: 2, name: "Bee" }, a: { universeId: 1, name: "TR Legacy" }, c: { universeId: 3, name: "Cee" } };
  const r = gabungJudul({ c: "Judul Lama", lenyap: "X", b: "Lebah" }, ["a", "b", "c"], { 1: "Warisan TR", 2: "Bee" }, games);
  assert.deepEqual(r, { a: "Warisan TR", b: "", c: "Judul Lama" });
  assert.deepEqual(Object.keys(r), ["a", "b", "c"]);
});
