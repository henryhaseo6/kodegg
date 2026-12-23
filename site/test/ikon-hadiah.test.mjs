// Ikon item hadiah (src/lib/ikon-hadiah.mjs, data dari scripts/ambil-ikon-hadiah.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { hadiahBerikon, ikonDipakai, ikonGame, namaItem, pecahHadiah } from "../src/lib/ikon-hadiah.mjs";

const PETA = JSON.parse(readFileSync(new URL("../src/data/ikon-hadiah.json", import.meta.url), "utf8"));

test("nama item terbaca dari berbagai cara menulis jumlah", () => {
  assert.equal(namaItem("Clear Drop ×30"), "Clear Drop");
  assert.equal(namaItem("Sharpodonty x10,000"), "Sharpodonty");
  assert.equal(namaItem("Jar of Picrasma Candy (Limited Time) x1"), "Jar of Picrasma Candy");
  assert.equal(namaItem("Dust ×20.000"), "Dust");
  assert.equal(namaItem("Mora x50k"), "Mora");
});

test("teks hadiah tidak berubah setelah diberi ikon", () => {
  const isi = { g: { "Clear Drop": "clear-drop", Dust: "dust" } };
  for (const r of ["Clear Drop ×30 · Dust ×20.000", "Clear Drop x30, Scroll Container x2, Dust x20,000", "Dust ×1"]) {
    assert.equal(pecahHadiah(r).map((x) => x.teks).join(""), r);
    assert.equal(hadiahBerikon("g", r, isi).map((x) => x.teks).join(""), r);
  }
  assert.equal(hadiahBerikon("g", "Clear Drop ×30", isi)[0].ikon, "/assets/item/g/clear-drop.webp");
  // Tak satu pun item dikenal, game tanpa ikon, atau tanpa hadiah: tampil sebagai teks biasa.
  for (const [g, r] of [["g", "Free Coins"], ["lain", "Clear Drop ×30"], ["g", null]]) assert.equal(hadiahBerikon(g, r, isi), null);
});

test("hadiah yang ditulis sebagai kalimat juga dapat ikon, teksnya tetap utuh", () => {
  const isi = { g: { "Stellar Jade": "jade", "Traveler's Guide": "guide", Credit: "credit", Mora: "mora", "Jueyun Chili Chicken": "ayam", Polychrome: "poly", Astrite: "astrite", "Shell Credit": "shell" } };
  const ikon = (r) => hadiahBerikon("g", r, isi)?.filter((x) => !x.pemisah).map((x) => x.ikon && x.ikon.split("/").pop().replace(".webp", ""));
  for (const [r, mau] of [
    ["60 stellar jade", ["jade"]],
    ["30 stellar jade, three traveler\u2019s guides, five condensed aether, and 20k credits", ["jade", "guide", null, "credit"]],
    ["10,000 Mora, 5 Jueyun Chili Chicken \u00d75", ["mora", "ayam"]],
    ["x50 Polychromes", ["poly"]],
    ["20 Astrites and 20000 Shell Credit", ["astrite", "shell"]],
  ]) {
    assert.deepEqual(ikon(r), mau, r);
    assert.equal(hadiahBerikon("g", r, isi).map((x) => x.teks).join(""), r);
  }
  // Nama item yang memuat "and" atau koma tanpa angka tidak terpotong.
  assert.equal(pecahHadiah("Salt and Pepper \u00d72").length, 1);
});

test("halaman hanya membawa ikon yang dipakai kodenya", () => {
  const isi = { g: { "Clear Drop": "clear-drop", Dust: "dust", Mora: "mora" } };
  assert.deepEqual(ikonDipakai("g", ["Clear Drop ×30 · Dust ×2", null, "Free Coins"], isi), { "Clear Drop": "/assets/item/g/clear-drop.webp", Dust: "/assets/item/g/dust.webp" });
  assert.equal(ikonDipakai("g", ["Free Coins"], isi), null);
  assert.equal(ikonDipakai("lain", ["Dust ×2"], isi), null);
});

test("tiap ikon di peta ada berkasnya, dan tak ada berkas yatim", () => {
  for (const [game, p] of Object.entries(PETA)) {
    const dir = new URL(`../public/assets/item/${game}/`, import.meta.url);
    assert.ok(existsSync(dir), game);
    assert.deepEqual([...new Set(Object.values(p))].map((x) => `${x}.webp`).sort(), readdirSync(dir).sort(), game);
    assert.equal(Object.keys(ikonGame(game, PETA)).length, Object.keys(p).length);
  }
});
