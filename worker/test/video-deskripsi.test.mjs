// Kode resmi dari deskripsi game → kandidat video (video/kode-deskripsi.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { kodeDeskripsiUntukVideo, kodeSusulan } from "../video/kode-deskripsi.mjs";

const now = Date.parse("2026-12-17T18:00:00Z");
const jamLalu = (h) => new Date(now - h * 3600e3).toISOString();

test("kode deskripsi ≤48 jam yang masih tertulis & tak diarsip sumber masuk; yang lain tidak", () => {
  const ai = { hasil: {
    planet: { kode: [
      { kode: "UPDATE", sejak: jamLalu(26) },
      { kode: "BLACKHOLE", sejak: jamLalu(26), hadiah: "500 Gems" },
      { kode: "LAMA3HARI", sejak: jamLalu(72) },
      { kode: "SEBELUMPANTAU", sejak: jamLalu(2), sebelum: true },
      { kode: "SUDAHDIHAPUS", sejak: jamLalu(2) },
      { kode: "DIARSIP", sejak: jamLalu(2) },
      { kode: "Update60Part4", sejak: jamLalu(2) },
    ] },
    takadateks: { kode: [{ kode: "X1", sejak: jamLalu(1) }] },
  } };
  const terkini = { game: { planet: { teks: "Codes: UPDATE, BLACKHOLE, LAMA3HARI, SEBELUMPANTAU, DIARSIP, Update60Part4" } } };
  const hasil = kodeDeskripsiUntukVideo({ ai, terkini, aktifPer: { planet: ["Update60P4"] }, arsipPer: { planet: ["diarsip"] }, now });
  assert.deepEqual([...hasil], [["planet", [
    { code: "UPDATE", reward: "", firstSeenAt: jamLalu(26) },
    { code: "BLACKHOLE", reward: "500 Gems", firstSeenAt: jamLalu(26) },
    { code: "Update60Part4", reward: "", ejaan: "Update60P4", firstSeenAt: jamLalu(2) },
  ]]]);
});

test("susulan (semua: true): kode lama & `sebelum` ikut; yang dihapus, diarsip, atau di-✕ pemain tidak", () => {
  const ai = { hasil: { "bike-engine": { kode: [
    { kode: "PRESENT", sejak: jamLalu(80), sebelum: true },
    { kode: "LAMA3HARI", sejak: jamLalu(72), hadiah: "Cash" },
    { kode: "SUDAHDIHAPUS", sejak: jamLalu(2) },
    { kode: "DIARSIP", sejak: jamLalu(80), sebelum: true },
    { kode: "DIVOTE", sejak: jamLalu(80), sebelum: true },
  ] } } };
  const terkini = { game: { "bike-engine": { teks: 'Use code "PRESENT" LAMA3HARI DIARSIP DIVOTE' } } };
  const divote = new Map([["bike-engine:divote", jamLalu(1)]]);
  const o = { ai, terkini, arsipPer: { "bike-engine": ["DIARSIP"] }, divote, now };
  assert.deepEqual([...kodeDeskripsiUntukVideo({ ...o, semua: true })], [["bike-engine", [
    { code: "PRESENT", reward: "", firstSeenAt: jamLalu(80), bulk: true },
    { code: "LAMA3HARI", reward: "Cash", firstSeenAt: jamLalu(72), bulk: false },
  ]]]);
  assert.equal(kodeDeskripsiUntukVideo(o).size, 0); // jalur kode baru tak berubah
});

test("kodeSusulan: kode deskripsi memicu video hanya untuk game yang belum pernah punya video", () => {
  const resmi = [{ code: "PRESENT", reward: "" }];
  const belum = () => false;
  assert.deepEqual(kodeSusulan({ aktif: [], resmi, sudah: belum }).tandai, ["PRESENT"]);
  assert.equal(kodeSusulan({ aktif: [], resmi, sudah: belum, pernahVideo: true }), null); // playlist gagal dibuat ≠ belum ada video
  assert.equal(kodeSusulan({ aktif: [], resmi: [], sudah: belum }), null);
  assert.equal(kodeSusulan({ aktif: [], resmi, sudah: belum, ragu: (c) => c === "PRESENT" }), null); // CEK DULU
  assert.equal(kodeSusulan({ aktif: [{ code: "A" }], resmi, sudah: () => true }), null);
  // Kode sumber tetap memicu seperti dulu, dan kode resminya ikut tampil tanpa dobel.
  const g = kodeSusulan({ aktif: [{ code: "Update60P4" }, { code: "WORM" }], resmi: [{ code: "worm" }, { code: "Update60Part4", ejaan: "Update60P4" }, { code: "BARU", ejaan: "B-ARU" }], sudah: belum, pernahVideo: true });
  assert.deepEqual(g.kode.map((c) => c.code), ["Update60P4", "WORM", "BARU"]);
  assert.deepEqual(g.tandai, ["Update60P4", "WORM", "BARU", "B-ARU"]);
});
