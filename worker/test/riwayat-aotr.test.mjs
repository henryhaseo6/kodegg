// Kode Attack on Titan Revolution dari #announcements Discord resminya (src/riwayat-aotr.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_AOTR } from "../src/riwayat-aotr.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";
import { buangSalahCatat } from "../src/salah-catat.mjs";

const ID = "attack-on-titan-revolution", NOW = Date.parse("2026-12-20T19:00:00Z");

test("AoTR: riwayat tanpa kembar, urut waktu, dan tak memuat kode yang masih berlaku", () => {
  const kode = RIWAYAT_AOTR.flatMap((p) => p.kode.map((k) => k.code.toLowerCase()));
  assert.equal(new Set(kode).size, kode.length);
  assert.equal(kode.length, 183);
  const w = RIWAYAT_AOTR.map((p) => Date.parse(p.waktu));
  assert.ok(w.every((t, i) => t && (!i || t >= w[i - 1])));
  for (const k of ["likes1m500k", "christmas2026", "terra70k", "wzins"]) assert.ok(!kode.includes(k), k);
});

test("AoTR: yang aktif cuma empat kode di #codes resminya; masa berlaku yang ditulis jadi tanggal matinya", () => {
  const { aktif, lama, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: NOW, manual: pesanManual().filter((p) => p.game === ID) });
  const nama = (L) => (L ?? []).map((k) => k.code).sort();
  assert.deepEqual([...nama(aktif.get(ID)), ...nama(lama.get(ID))].sort(), ["CHRISTMAS2026", "LIKES1M500K", "TERRA70K", "WZINS"]);
  const akhir = Object.fromEntries(mati.map((k) => [k.code, k.endsAt?.slice(0, 10) ?? null]));
  assert.deepEqual([akhir.UPDATE5, akhir.GROUP10M, akhir.LIKES1M400K, akhir.VISITS500M, akhir.PLAYERS100K, akhir.LIKES100], ["2026-11-10", "2026-11-03", "2026-09-18", "2025-07-22", "2026-04-30", null]);
});

test("AoTR: potongan kalimat dan salah ketik situs lain dibuang, kode aslinya tidak", () => {
  const d = ["Crates", "REVERT2 achievements", "LAYERS100K", "PLAYERS100K", "REVERT2"].map((code) => ({ game: ID, code }));
  assert.deepEqual(buangSalahCatat(d).map((c) => c.code), ["PLAYERS100K", "REVERT2"]);
});
