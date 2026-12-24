// Kode Driving Empire dari Discord resmi Driving Empire Community (src/riwayat-driving-empire.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_DRIVING_EMPIRE } from "../src/riwayat-driving-empire.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord, batasSemuaMati } from "../src/sources/discord-resmi.mjs";

const NOW = Date.parse("2026-12-24T15:00:00Z");
const nama = (L) => (L ?? []).map((k) => k.code);
const hasil = () => kodeDiscord({ pesan: [] }, { platform: "roblox", now: NOW, manual: pesanManual(RIWAYAT_DRIVING_EMPIRE) });

test("46 kode resmi, urut waktu, tanpa kembar, waktunya cocok dengan ID pesannya", () => {
  const kode = RIWAYAT_DRIVING_EMPIRE.flatMap((p) => p.kode.map((k) => k.code.toLowerCase()));
  assert.equal(kode.length, 46);
  assert.equal(new Set(kode).size, kode.length);
  let lalu = 0;
  for (const p of RIWAYAT_DRIVING_EMPIRE) {
    const w = Date.parse(p.waktu), id = BigInt(p.url.split("/").pop());
    assert.ok(w >= lalu, p.waktu);
    assert.ok(Math.abs(Number((id >> 22n) + 1420070400000n) - w) < 1000, p.url);
    lalu = w;
  }
});

test("SPOILER aktif, RAMBO dan 200KMEMBERS cuma mengonfirmasi, sisanya arsip", () => {
  const { aktif, lama, mati } = hasil();
  assert.deepEqual(nama(aktif.get("driving-empire")), ["SPOILER"]);
  assert.deepEqual(nama(lama.get("driving-empire")).sort(), ["200KMEMBERS", "RAMBO"]);
  assert.equal(mati.length, 43);
  for (const k of ["UWU", "RECORD", "USA250", "HAPPY2026", "2MLIKES"]) assert.ok(nama(mati).includes(k), k);
  assert.equal(batasSemuaMati({ platform: "roblox", manual: pesanManual(RIWAYAT_DRIVING_EMPIRE) }).size, 0);
});

test("lelucon April Mop dan kode yang tak pernah ditulis developer tidak ikut", () => {
  const kode = RIWAYAT_DRIVING_EMPIRE.flatMap((p) => p.kode.map((k) => k.code));
  for (const k of ["SUS", "PLSGIVEMEMONEY69", "DEMA", "AIRDROP"]) assert.ok(!kode.includes(k), k);
});
