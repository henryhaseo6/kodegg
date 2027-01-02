// Kartu pratinjau tautan yang dipakai ulang antar-build (scripts/lib-og.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { bacaSidik, berkasUsang, pilahKartu, serentak, sidik } from "../scripts/lib-og.mjs";

test("sidik berubah bila ikon, nama, atau alat gambarnya berubah", () => {
  const dasar = sidik("alat", "Fisch", Buffer.from("ikon"));
  assert.equal(sidik("alat", "Fisch", Buffer.from("ikon")), dasar);
  for (const lain of [sidik("alat2", "Fisch", Buffer.from("ikon")), sidik("alat", "Fisch!", Buffer.from("ikon")), sidik("alat", "Fisch", Buffer.from("ikon2")), sidik("alat", "Fisch", null), sidik("alat", "Fisch", ""), sidik("alatF", "isch", Buffer.from("ikon"))])
    assert.notEqual(lain, dasar);
  assert.notEqual(sidik("a", null), sidik("a", "")); // ikon belum ada ≠ ikon kosong
});

test("kartu dipakai ulang hanya bila sidik sama dan berkasnya ada", () => {
  const perlu = { a: "1", b: "2", c: "3", d: "4", toString: "5" };
  const r = pilahKartu(perlu, { a: "1", b: "LAMA", c: "3" }, ["a.png", "b.png", "d.png", "toString.png"]);
  assert.deepEqual(r, { gambar: ["b", "c", "d", "toString"], pakaiUlang: ["a"] });
  assert.deepEqual(pilahKartu(perlu, {}, ["a.png"]).pakaiUlang, []);
});

test("catatan sidik yang rusak = semua digambar ulang", () => {
  for (const x of [null, "", "{", "[]", "null", "3"]) assert.deepEqual(bacaSidik(x), {});
  assert.deepEqual(bacaSidik(Buffer.from('{"a":"1"}')), { a: "1" });
});

test("kartu game yang sudah tak terdaftar dibuang, berkas lain dibiarkan", () => {
  assert.deepEqual(berkasUsang({ a: "1" }, ["a.png", "lama.png", ".DS_Store"]), ["lama.png"]);
});

test("serentak: semua dikerjakan, tak lebih dari batas, kegagalan diteruskan", async () => {
  let jalan = 0, puncak = 0;
  const hasil = [];
  await serentak([1, 2, 3, 4, 5, 6, 7], async (n) => {
    puncak = Math.max(puncak, ++jalan);
    await new Promise((r) => setTimeout(r, 2));
    jalan--, hasil.push(n);
  }, 3);
  assert.deepEqual(hasil.sort(), [1, 2, 3, 4, 5, 6, 7]);
  assert.equal(puncak, 3);
  await assert.rejects(serentak([1], async () => { throw new Error("x"); }), /x/);
});

test("deploy-situs menyimpan dan mengambil berkas yang sama dengan yang ditulis gen-og", () => {
  const yml = readFileSync(new URL("../../.github/workflows/deploy-situs.yml", import.meta.url), "utf8");
  const gen = readFileSync(new URL("../scripts/gen-og.mjs", import.meta.url), "utf8");
  const [, dir, catatan] = gen.match(/DIR = "([^"]+)", CATATAN = "([^"]+)"/);
  for (const p of [dir, catatan]) assert.equal(yml.split(`            site/${p}\n`).length - 1, 2, p);
  assert.match(gen, /og_digambar=\$\{gambar\.length\}/);
  assert.match(yml, /id: bangun\n/);
});
