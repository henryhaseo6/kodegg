import test from "node:test";
import assert from "node:assert/strict";
import { batas24, catatTolak, MAKS_24JAM, sisaSlot, terunggah24 } from "../video/batas-upload.mjs";

const now = new Date("2027-01-02T12:00:00Z"), jam = (j) => new Date(+now - j * 3600e3).toISOString();
const log = (n, j) => Array.from({ length: n }, (_, i) => ({ at: jam(j), videoId: `v${j}-${i}` }));
const slot = (s, maksHari = 90) => sisaSlot(s, { maksHari, now });

test("yang dihitung jendela 24 jam, bukan tanggal", () => {
  assert.equal(terunggah24([...log(45, 1), ...log(59, 20), ...log(30, 24.5), { at: jam(1) }], now), 104);
  // 31 Des 2026: hitungan hari 45, dalam 24 jam 104. Batasnya tercatat 104, bukan 45.
  const p = catatTolak({ todayCount: 45, log: [...log(45, 1), ...log(59, 20)] }, now);
  assert.deepEqual([p.nilai, p.jam], [104, 24]);
});
test("catatan lama per tanggal (46) tak menahan lagi", () => {
  assert.equal(slot({ todayCount: 15, log: log(15, 3), plafon: { nilai: 46, pada: "2026-12-31", at: jam(45) } }).slot, 75);
});
test("batas harian dan batas 24 jam: yang terkecil menang", () => {
  assert.equal(slot({ todayCount: 90, log: [] }).slot, 0);
  assert.equal(slot({ todayCount: 5, log: log(90, 10) }).slot, MAKS_24JAM - 90);
  assert.equal(slot({ todayCount: 5, log: log(95, 10) }).slot, 0);
});
test("sesudah ditolak: berhenti, satu percobaan tiap 3 jam, lalu naik 25% per 24 jam", () => {
  const s = (j, l) => ({ todayCount: 5, log: l, plafon: { nilai: 20, jam: 24, at: jam(j) } });
  assert.equal(slot(s(1, log(20, 2))).slot, 0);
  assert.deepEqual([slot(s(4, log(20, 5))).slot, slot(s(4, log(20, 5))).percobaan], [1, true]);
  assert.equal(slot(s(4, log(12, 5))).slot, 8);
  assert.deepEqual([0, 24, 48, 240].map((j) => batas24(s(j, []), now)), [20, 25, 32, MAKS_24JAM]);
  assert.equal(batas24({ plafon: { nilai: 0, jam: 24, at: jam(0) } }, now), 5);
});
