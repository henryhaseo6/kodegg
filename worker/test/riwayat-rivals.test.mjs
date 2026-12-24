// Kode RIVALS dari #codes Discord resmi Nosniy Games (src/riwayat-rivals.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_RIVALS } from "../src/riwayat-rivals.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord, batasSemuaMati } from "../src/sources/discord-resmi.mjs";
import { buangSalahCatat } from "../src/salah-catat.mjs";

const NOW = Date.parse("2026-12-24T14:00:00Z");
const nama = (L) => (L ?? []).map((k) => k.code);

test("41 kode resmi, urut waktu, tanpa kembar, waktunya cocok dengan ID pesannya", () => {
  const kode = RIWAYAT_RIVALS.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(kode.length, 41);
  assert.equal(new Set(kode).size, kode.length);
  let lalu = 0;
  for (const p of RIWAYAT_RIVALS) {
    const w = Date.parse(p.waktu), id = BigInt(p.url.split("/").pop());
    assert.ok(w >= lalu, p.waktu);
    assert.ok(Math.abs(Number((id >> 22n) + 1420070400000n) - w) < 1000, p.url);
    lalu = w;
  }
});

test("hanya kode COMMUNITY terbaru yang aktif; yang lama tidak dihidupkan atau mematikan kode situs lain", () => {
  const { aktif, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: NOW, manual: pesanManual(RIWAYAT_RIVALS) });
  assert.deepEqual(nama(aktif.get("rivals")), ["COMMUNITY29"]);
  const m = nama(mati);
  for (const k of ["COMMUNITY27", "COMMUNITY28", "BACK2BACK", "TEN_BILLION_VISITS_OMG"]) assert.ok(m.includes(k), k);
  assert.ok(!m.includes("BONUS"));
  assert.equal(batasSemuaMati({ platform: "roblox", manual: pesanManual(RIWAYAT_RIVALS) }).size, 0);
});

test("kode Treasure Quest tidak tercatat sebagai kode RIVALS", () => {
  assert.deepEqual(nama(buangSalahCatat([{ game: "rivals", code: "SUMMERRR" }, { game: "rivals", code: "wrath" }, { game: "rivals", code: "BONUS" }])), ["BONUS"]);
});
