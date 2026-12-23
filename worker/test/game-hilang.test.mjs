import { test } from "node:test";
import assert from "node:assert/strict";
import { catatHilang, SEJAK_RIWAYAT, RUN_MIN, JAM_MIN } from "../src/game-hilang.mjs";

const T0 = Date.parse("2026-12-23T00:00:00Z"), jam = (n) => T0 + n * 36e5;
// Bot menyusun data game dari nol saat sumbernya ditarik: `baru()` = tanpa jejak run sebelumnya.
const baru = (x = {}) => ({ name: "G", ...x });
const run = (lalu, now, o = {}) => { const g = baru(o.isi); catatHilang(g, lalu, { id: "g", ada: false, diperiksa: true, now, ...o }); return g; };

test("hitungan terbawa walau data game disusun ulang tiap run (23 Des 2026: 36 game macet di 1)", () => {
  let g = { name: "G", players: 900 };
  for (let i = 0; i < JAM_MIN; i++) { g = run(g, jam(i)); assert.equal(g.hilangSejak, undefined, `jam ${i}`); }
  assert.equal(g.hilangBerturut, JAM_MIN);
  g = run(g, jam(JAM_MIN));
  assert.equal(g.hilangSejak, new Date(T0).toISOString(), "tanggal tutup = pertama kali tak ditemukan");
  assert.equal(run(g, jam(JAM_MIN + 1)).hilangSejak, new Date(T0).toISOString());
});

test("muncul lagi → bersih; batch gagal → catatan lama dipertahankan tanpa bertambah", () => {
  const lalu = { hilangBerturut: 9, hilangPertama: "2026-10-01T00:00:00.000Z", hilangSejak: "2026-10-01T00:00:00.000Z" };
  assert.deepEqual(run(lalu, T0, { ada: true }), baru());
  assert.deepEqual(run(lalu, T0, { diperiksa: false }), { ...baru(), ...lalu });
  assert.deepEqual(run({ players: 5 }, T0, { diperiksa: false }), baru());
});

test("disembunyikan karena belum punya rating usia bukan tutup", () => {
  assert.deepEqual(run({ hilangBerturut: 1 }, T0, { tanpaRating: true }), baru());
});

test("yang sudah lama hilang memakai tanggal dari riwayat, dan tetap butuh tiga run", () => {
  let g = { hilangBerturut: 1 };
  for (let i = 2; i < RUN_MIN; i++) { g = run(g, jam(i), { id: "anime-high-school-rp" }); assert.equal(g.hilangSejak, undefined); }
  g = run(g, jam(RUN_MIN), { id: "anime-high-school-rp" });
  assert.equal(g.hilangSejak, SEJAK_RIWAYAT["anime-high-school-rp"]);
  // MMV sudah tercatat tutup, tapi tanggalnya = hari hitungannya mulai jalan.
  assert.equal(run({ hilangBerturut: 1285, hilangSejak: "2026-11-03T11:17:13.514Z" }, T0, { id: "mmv" }).hilangSejak, SEJAK_RIWAYAT.mmv);
});

test("dibuka lagi lalu hilang lagi: tanggal riwayat yang lama tak dipakai", () => {
  const g = run({ players: 1200 }, T0, { id: "anime-high-school-rp" });
  assert.equal(g.hilangPertama, new Date(T0).toISOString());
});

test("tanggal riwayat semuanya sah dan sudah lewat", () => {
  for (const [id, t] of Object.entries(SEJAK_RIWAYAT)) assert.ok(Date.parse(t) < T0 && new Date(t).toISOString() === t, id);
});
