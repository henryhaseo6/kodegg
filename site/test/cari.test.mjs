// Tes mesin Cari Cepat (site/src/lib/cari.mjs). Jalankan: node --test site/test
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  norm,
  rapat,
  inisial,
  jarak,
  kueri,
  siapkanGame,
  skorGame,
  cariGame,
  siapkanTeks,
  cocokTeks,
  miripKode,
  cariKode,
  aliasGame,
} from "../src/lib/cari.mjs";

const GAMES = [
  { n: "Honkai: Star Rail", a: aliasGame("hsr"), c: 3, p: 1e6 },
  { n: "Honkai Impact 3rd", a: aliasGame("hi3"), c: 2, p: 1e6 },
  { n: "Genshin Impact", a: aliasGame("gi"), c: 5, p: 1e6 },
  { n: "Mobile Legends: Bang Bang", a: aliasGame("mlbb"), c: 1, p: 1e6 },
  { n: "Wuthering Waves", a: aliasGame("wuwa"), c: 0, p: 1e6 },
  { n: "Blox Fruits", c: 12, p: 400000 },
  { n: "Bloxburg Tycoon", c: 1, p: 50 },
  { n: "Grow a Garden", c: 8, p: 900000 },
  { n: "Grow a Garden 2", c: 1, p: 2000 },
  { n: "Anime Vanguards", c: 6, p: 60000 },
  { n: "Heavyweight Fishing", c: 2, p: 300 },
  { n: "99 Nights in the Forest", c: 4, p: 500000 },
  { n: "Drill to Earth’s Core", c: 1, p: 100 },
].map(siapkanGame);

const top = (q) => cariGame(GAMES, q)[0]?.g.n;

test("norm & rapat membuang tanda baca, aksen, apostrof", () => {
  assert.equal(norm("Honkai: Star Rail"), "honkai star rail");
  assert.equal(norm("  Pokémon  Unite!! "), "pokemon unite");
  assert.equal(norm("Drill to Earth’s Core"), "drill to earths core");
  assert.equal(rapat("5YearSL2!"), "5yearsl2");
});

test("inisial nama", () => {
  assert.deepEqual(inisial("Grow a Garden"), ["gag", "gg"]);
  assert.deepEqual(inisial("Honkai: Star Rail"), ["hsr"]);
  assert.deepEqual(inisial("99 Nights in the Forest"), ["99nitf", "99nf"]);
  assert.deepEqual(inisial("Fisch"), []);
});

test("jarak Damerau termasuk transposisi", () => {
  assert.equal(jarak("frutis", "fruits"), 1);
  assert.equal(jarak("genshn", "genshin"), 1);
  assert.equal(jarak("abc", "abc"), 0);
  assert.ok(jarak("blox", "zzzzzzzz", 2) > 2);
});

test("nama dengan tanda baca tetap ketemu", () => {
  assert.equal(top("honkai star rail"), "Honkai: Star Rail");
  assert.equal(top("star rail"), "Honkai: Star Rail");
  assert.equal(top("mobile legends"), "Mobile Legends: Bang Bang");
  assert.equal(top("earths core"), "Drill to Earth’s Core");
});

test("singkatan & id game", () => {
  assert.equal(top("hsr"), "Honkai: Star Rail");
  assert.equal(top("mlbb"), "Mobile Legends: Bang Bang");
  assert.equal(top("ml"), "Mobile Legends: Bang Bang");
  assert.equal(top("wuwa"), "Wuthering Waves");
  assert.equal(top("gag"), "Grow a Garden");
  assert.equal(top("bf"), "Blox Fruits");
  assert.equal(top("av"), "Anime Vanguards"); // inisial menang dari "heAVyweight"
});

test("salah ketik & ditulis rapat", () => {
  assert.equal(top("genshn"), "Genshin Impact");
  assert.equal(top("blox frutis"), "Blox Fruits");
  assert.equal(top("bloxfruits"), "Blox Fruits");
  assert.equal(top("bloxfrutis"), "Blox Fruits");
  assert.equal(top("99 nights"), "99 Nights in the Forest");
});

test("popularitas & kode aktif memecah skor yang sama", () => {
  assert.equal(top("blox"), "Blox Fruits"); // Bloxburg Tycoon juga awalan "blox"
  assert.equal(top("grow"), "Grow a Garden");
  assert.equal(top("honkai"), "Honkai: Star Rail"); // seri → kode aktif lebih banyak (3 vs 2)
});

test("hasil salah ketik dibuang bila ada yang cocok langsung", () => {
  const hasil = cariGame(GAMES, "garden").map((h) => h.s);
  assert.ok(hasil.every((s) => s >= 50));
});

test("potongan pendek tidak dicocokkan lintas kata", () => {
  const list = [{ n: "Mutant Plants Base Defense", c: 1, p: 10 }].map(siapkanGame);
  assert.deepEqual(cariGame(list, "tsb"), []);
  assert.equal(cariGame(list, "plantsbase")[0]?.g.n, "Mutant Plants Base Defense");
});

test("tidak cocok → kosong; kueri kosong → kosong", () => {
  assert.deepEqual(cariGame(GAMES, "zzqxv"), []);
  assert.deepEqual(cariGame(GAMES, "  "), []);
  assert.equal(skorGame(GAMES[0], kueri("")), 0);
});

test("cocokTeks: awalan kata, jamak, potongan kode, kueri pendek tidak di tengah kata", () => {
  const t = siapkanTeks("Genshin Impact Primogem ×60, Mora ×5000 GENSHINGIFT");
  assert.ok(cocokTeks(t, kueri("genshin")));
  assert.ok(cocokTeks(t, kueri("primogems")));
  assert.ok(cocokTeks(t, kueri("genshin primogem")));
  assert.ok(cocokTeks(t, kueri("gift")));
  assert.ok(cocokTeks(t, kueri("GENSHINGIFT")));
  assert.ok(!cocokTeks(t, kueri("pa"))); // "imPAct" bukan awalan kata
  assert.ok(!cocokTeks(siapkanTeks("Stellar Jade ×60, Buff"), kueri("ff")));
  assert.ok(cocokTeks(siapkanTeks("Honkai: Star Rail Stellar Jade"), kueri("honkai star rail")));
  assert.ok(cocokTeks(t, kueri("")));
});

test("miripKode", () => {
  assert.ok(miripKode("GENSHINGIFT"));
  assert.ok(miripKode("5YearSL2!"));
  assert.ok(miripKode("update25"));
  assert.ok(!miripKode("blox fruits"));
  assert.ok(!miripKode("jailbird"));
  assert.ok(!miripKode("AB1"));
});

test("cariKode: persis dulu, aktif di atas arsip, awalan ≥5 huruf", () => {
  const list = [
    { c: "GENSHINGIFT", on: 0 },
    { c: "GENSHINGIFT", on: 1 },
    { c: "GENSHINGIFT2", on: 1 },
    { c: "OTHER", on: 1 },
  ].map((k) => ({ ...k, _r: rapat(k.c) }));
  const r = cariKode(list, "genshingift");
  assert.equal(r[0].k.on, 1);
  assert.equal(r[0].s, 100);
  assert.equal(r.length, 3);
  assert.deepEqual(cariKode(list, "gens").length, 0); // 4 huruf: hanya persis
  assert.deepEqual(cariKode(list, "abc"), []);
});

// Judul yang benar-benar diketik pengunjung dan dulu kosong (penghitung anonim, 16–22 Des 2026).
const RBX = [
  { n: "TR Legacy", d: "Warisan TR", c: 5, p: 3000 },
  { n: "Build A Plane", d: "Bangun Pesawat", c: 2, p: 2000 },
  { n: "Catch a Plane!", d: "Tangkap Pesawat!", c: 1, p: 500 },
  { n: "Drill to Earth’s Core", d: "Bor ke Inti Bumi", c: 1, p: 100 },
  { n: "Roblox Is Unbreakable", c: 3, p: 800 },
  { n: "Rivals", d: "Lawan", c: 1, p: 90000 },
  { n: "Grow a Garden", d: "Tumbuhkan Kebun", c: 8, p: 900000 },
].map(siapkanGame);

test("judul Indonesia dari Roblox ikut dicocokkan, termasuk salah ketik", () => {
  for (const [q, n] of [
    ["warisan tr", "TR Legacy"],
    ["bangun pesawat", "Build A Plane"],
    ["bagun pesawat", "Build A Plane"],
    ["bor ke", "Drill to Earth’s Core"],
    ["kebun", "Grow a Garden"],
  ]) assert.equal(cariGame(RBX, q)[0]?.g.n, n, q);
  assert.equal(cariGame(RBX, "warisan tr")[0].d, "Warisan TR"); // ditampilkan di bawah namanya
  assert.equal(cariGame(RBX, "warisan tr")[0].s, 100);
});

test("nama asli tetap diutamakan: judul Indonesia tak ditampilkan bila nama aslinya cocok", () => {
  const [h] = cariGame(RBX, "tr legacy");
  assert.equal(h.g.n, "TR Legacy");
  assert.equal(h.d, "");
  assert.equal(cariGame(RBX, "tr")[0].d, "");
  const war = [{ n: "King Legacy", d: "Warisan Raja", c: 9, p: 50000 }, { n: "War Tycoon", c: 9, p: 20000 }].map(siapkanGame);
  assert.deepEqual(cariGame(war, "war").map((x) => x.g.n), ["War Tycoon", "King Legacy"]);
  assert.equal(cariGame(war, "warisan raja")[0].g.n, "King Legacy");
});

test("kata pengantar dilepas hanya bila kueri utuhnya kosong", () => {
  assert.equal(cariGame(RBX, "roblox bangun pesawat")[0]?.g.n, "Build A Plane");
  assert.equal(cariGame(RBX, "kode tr legacy")[0]?.g.n, "TR Legacy");
  assert.deepEqual(cariGame(RBX, "roblox").map((h) => h.g.n), ["Roblox Is Unbreakable"]);
  assert.deepEqual(cariGame(GAMES, "kode redem roblox"), []);
});
