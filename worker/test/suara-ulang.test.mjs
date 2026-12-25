// Suara video dicoba ulang dengan jeda, dan menyerah sesudah jatahnya habis (Sailor Piece, 25 Des 2026).
import { test } from "node:test";
import assert from "node:assert/strict";
import { cobaUlang } from "../video/make-audio.mjs";

test("berhasil sesudah dua kali gagal, dengan jeda yang makin panjang", async () => {
  const tunggu = [];
  let n = 0;
  const hasil = await cobaUlang(async () => { if (++n < 3) throw new Error("close code 1006"); return "jadi"; }, { tidur: async (d) => tunggu.push(d), catat: () => {} });
  assert.equal(hasil, "jadi");
  assert.deepEqual(tunggu, [5, 20]);
});

test("gagal terus: empat percobaan, lalu galat aslinya diteruskan", async () => {
  let n = 0;
  await assert.rejects(cobaUlang(async () => { n++; throw new Error("close code 1006"); }, { tidur: async () => {}, catat: () => {} }), /1006/);
  assert.equal(n, 4);
});
