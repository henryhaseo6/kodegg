import assert from "node:assert/strict";
import { test } from "node:test";
import { perbaruiJejak, susunJejak } from "../jejak-panduan.mjs";

const c = (diperbarui, en) => ({ diperbarui, halaman: {}, angka: { judul: { en: "S" }, ket: { en: "k" }, baris: [{ nama: "A", id: en, en }] } });

test("jejak panduan: game baru cuma sidiknya, game lama tak hilang, berkasnya satu baris per game", () => {
  const j = perbaruiJejak({ lama: { d: "2026-01-01T00:00:00Z", b: {} } }, [["x", c("2026-12-20T00:00:00Z", "one")], ["tanpa", { diperbarui: "2026-12-20T00:00:00Z" }]]);
  assert.deepEqual(Object.keys(j).sort(), ["lama", "x"]);
  assert.ok(Object.values(j.x.b).every((v) => v.length === 1));
  const j2 = perbaruiJejak(j, [["x", c("2026-12-21T00:00:00Z", "two")]]);
  assert.deepEqual(Object.values(j2.x.b).filter((v) => v[1]).map((v) => v.slice(1)), [["2026-12-21T00:00:00Z", "ubah"]]);
  assert.deepEqual(JSON.parse(susunJejak(j2)).game, j2);
  assert.equal(susunJejak(j2).split("\n").length, 5); // pembuka, dua game, penutup, baris kosong
});
