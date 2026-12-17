// Kode resmi dari deskripsi game → kandidat video (video/kode-deskripsi.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { kodeDeskripsiUntukVideo } from "../video/kode-deskripsi.mjs";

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
    { code: "UPDATE", reward: "" },
    { code: "BLACKHOLE", reward: "500 Gems" },
    { code: "Update60Part4", reward: "", ejaan: "Update60P4" },
  ]]]);
});
