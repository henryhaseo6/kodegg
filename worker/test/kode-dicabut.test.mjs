// Kode yang dicabut developer dari deskripsi resminya dan hilang dari pelacak: tenggang 12 jam, bukan 7 hari.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mergeWithPrevious } from "../src/archive.mjs";
import { kodeDicabut, waktuMassal } from "../src/kode-dicabut.mjs";

const T7 = 7 * 864e5, G = "draw-to-score";
const HASIL = { [G]: { kode: [{ kode: "3KLIKES" }, { kode: "UPDATE2" }], hapus: [{ kode: "2KLIKES" }, { kode: "2.5KLIKES" }] } };
const hilang = (code, hilangSejak, game = G) => ({ game, code, hilangSejak, srcCheck: true, sources: ["Roblox Den"], firstSeenAt: "2026-12-10T00:00:00.000Z" });
const gabung = (prev, now, dicabut, fresh = []) => mergeWithPrevious(fresh, [], { active: [], archive: [], ...prev }, new Set(prev.active?.map((c) => c.game) ?? [G]), now, { tenggangHilangMs: T7, dicabut });

test("kodeDicabut: dari `hapus` deskripsi dan daftar manual; yang ditulis lagi tidak ikut", () => {
  const d = kodeDicabut(HASIL, [{ game: G, kode: "1.5KLIKES" }]);
  assert.deepEqual([...d].sort(), [`${G}:1.5klikes`, `${G}:2.5klikes`, `${G}:2klikes`]);
  const lagi = kodeDicabut({ [G]: { kode: [{ kode: "2KLIKES" }], hapus: [{ kode: "2KLIKES" }] } }, []);
  assert.equal(lagi.size, 0);
  assert.equal(kodeDicabut(undefined, []).size, 0);
});

test("dicabut + hilang lebih dari 12 jam → arsip; yang cuma hilang tetap CEK DULU", () => {
  const prev = { active: [hilang("2.5KLIKES", "2026-12-25T03:02:06.141Z"), hilang("APOLOGY", "2026-12-25T03:02:06.141Z")] };
  const d = kodeDicabut(HASIL, []);
  const awal = gabung(prev, "2026-12-25T14:00:00.000Z", d);
  assert.deepEqual(awal.active.map((c) => c.code).sort(), ["2.5KLIKES", "APOLOGY"], "belum 12 jam");
  const nanti = gabung(prev, "2026-12-25T15:10:00.000Z", d);
  assert.deepEqual(nanti.active.map((c) => c.code), ["APOLOGY"]);
  assert.equal(nanti.active[0].srcCheck, true);
  assert.deepEqual(nanti.archive.map((c) => [c.code, c.expiredBy, c.hilangSejak, c.srcCheck]), [["2.5KLIKES", "hilang", "2026-12-25T03:02:06.141Z", undefined]]);
  const r2 = gabung({ archive: nanti.archive }, "2026-12-25T16:00:00.000Z", d);
  assert.equal(r2.active.length, 0, "langkah pemulihan tenggang tidak menghidupkannya lagi");
});

test("dicabut tapi masih tercatat di pelacak → tetap aktif; muncul lagi sesudah diarsip → hidup lagi", () => {
  const d = kodeDicabut(HASIL, []), kini = { game: G, code: "2KLIKES", sources: ["Roblox Den"] };
  const r = gabung({ active: [kini] }, "2026-12-25T15:00:00.000Z", d, [kini]);
  assert.deepEqual(r.active.map((c) => [c.code, !!c.srcCheck]), [["2KLIKES", false]]);
  const mati = [{ ...hilang("2KLIKES", "2026-12-23T12:00:00.000Z"), status: "expired", expiredBy: "hilang", expiredAt: "2026-12-24T01:00:00.000Z" }];
  const r2 = mergeWithPrevious([kini], [], { active: [], archive: mati }, new Set([G]), "2026-12-25T15:00:00.000Z", { tenggangHilangMs: T7, dicabut: d });
  assert.deepEqual([r2.active.length, r2.archive.length], [1, 0]);
});

test("hilang massal (Den menyajikan halaman lama) → tenggang 7 hari tetap berlaku", () => {
  const w = "2026-12-14T17:03:00.000Z";
  const ramai = Array.from({ length: 45 }, (_, i) => hilang(`KODE${i}`, w, `game-${i % 12}`));
  assert.deepEqual([...waktuMassal(ramai)], [w]);
  assert.equal(waktuMassal(ramai.slice(0, 20)).size, 0);
  const r = gabung({ active: [hilang("2KLIKES", w), ...ramai] }, "2026-12-16T00:00:00.000Z", kodeDicabut(HASIL, []));
  assert.ok(r.active.some((c) => c.code === "2KLIKES" && c.srcCheck));
  assert.equal(r.archive.length, 0);
});
