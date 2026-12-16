// Kode bawaan (sumber dilewati run ini) dibaca ulang sesuai apa yang sumber itu
// sendiri bisa katakan — lihat bawaanSumber di src/seksi-sumber.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { catatSeksi, bawaanSumber } from "../src/seksi-sumber.mjs";

const tersimpan = [
  // Keraguan turunan kita (umur >180 hari) — bukan kata sumber mana pun.
  { code: "OLDCODE", check: true, srcCheck: true, reward: "x" },
  // Den memang menandainya CHECK saat terakhir ditarik.
  { code: "DenRagu", check: true, srcCheck: true },
  { code: "Biasa" },
];

test("catatSeksi merekam tanda CHECK Den apa adanya, sumber lain tidak", () => {
  const memo = { g: {} };
  catatSeksi(memo, "g1", "Roblox Den", { active: [{ code: "DenRagu", check: true }, { code: "Biasa" }], archive: [] }, 1);
  catatSeksi(memo, "g1", "RoCodes.gg", { active: [{ code: "OLDCODE" }], archive: [] }, 1);
  assert.deepEqual(memo.g.g1["Roblox Den"].c, ["DenRagu"]);
  assert.equal("c" in memo.g.g1["RoCodes.gg"], false);
});

test("RoCodes bawaan tak pernah membawa keraguan", () => {
  const out = bawaanSumber(tersimpan, "RoCodes.gg", { a: [], x: [] });
  assert.ok(out.every((c) => !c.check && !c.srcCheck));
  assert.equal(out[0].reward, "x", "detail lain tetap");
});

test("Den bawaan: keraguan hanya dari tanda CHECK yang tercatat di memo", () => {
  const out = bawaanSumber(tersimpan, "Roblox Den", { a: [], x: [], c: ["denragu"] });
  assert.deepEqual(out.map((c) => !!c.check), [false, true, false]);
  assert.ok(out.every((c) => !c.srcCheck));
});

test("Den bawaan dengan memo lama (tanpa `c`): srcCheck tersimpan jadi pengganti sementara", () => {
  const out = bawaanSumber(tersimpan, "Roblox Den", { a: [], x: [] });
  assert.deepEqual(out.map((c) => !!c.check), [true, true, false]);
});

test("objek tersimpan tidak diubah", () => {
  bawaanSumber(tersimpan, "RoCodes.gg", null);
  assert.equal(tersimpan[0].check, true);
});
