import test from "node:test";
import assert from "node:assert/strict";
import { pilihUpdate } from "../src/lib/update-resmi.mjs";

test("update di halaman game: jadwal basi & yang sudah ada di catatan game tak tampil, paling banyak 4", () => {
  const now = Date.parse("2026-12-18T18:00:00Z");
  const u = (jenis, hari) => ({ jenis, waktu: new Date(now - hari * 864e5).toISOString(), judul: { id: jenis + hari, en: "x" }, isi: { id: "x", en: "x" } });
  const d = [u("jadwal", 1), u("update", 2), u("jadwal", 2.5), u("event", 10), u("event", 30), u("update", 40), u("lain", 1)];
  assert.deepEqual(pilihUpdate(d, { now }).map((x) => x.judul.id), ["jadwal1", "update2", "event10", "update40"]);
  assert.deepEqual(pilihUpdate(d, { now, sejak: now - 3 * 864e5 }).map((x) => x.judul.id), ["jadwal1", "update2"]);
  assert.equal(pilihUpdate(Array.from({ length: 9 }, () => u("update", 1)), { now }).length, 4);
  assert.deepEqual(pilihUpdate(undefined), []);
  // Tanggal berakhir yang tertulis menang atas umur bawaan.
  const banner = { ...u("event", 30), sampai: "2027-01-28" }, habis = { ...u("event", 2), sampai: "2026-12-17" }, rilis = { ...u("jadwal", 5), sampai: "2026-12-23" };
  assert.deepEqual(pilihUpdate([habis, rilis, banner], { now }).map((x) => x.judul.id), ["jadwal5", "event30"]);
});
