// Kode resmi Guardian Tales dari Discord-nya (src/riwayat-gtales.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_GTALES } from "../src/riwayat-gtales.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";

const nama = (L) => (L ?? []).map((k) => k.code);
const di = (now) => kodeDiscord({ pesan: [] }, { platform: "mobile", now: Date.parse(now), manual: pesanManual(RIWAYAT_GTALES.filter((p) => p.waktu <= now)) });

test("47 kode resmi, urut waktu, tanpa kembar", () => {
  const kode = RIWAYAT_GTALES.flatMap((p) => p.kode);
  assert.equal(kode.length, 47);
  assert.equal(new Set(nama(kode).map((c) => c.toLowerCase())).size, kode.length);
  RIWAYAT_GTALES.forEach((p, i) => assert.ok(!i || Date.parse(p.waktu) > Date.parse(RIWAYAT_GTALES[i - 1].waktu), p.waktu));
});

test("tak ada kode yang masih aktif per 24 Des 2026, semuanya masuk arsip", () => {
  const kini = di("2026-12-24T21:00:00Z");
  assert.deepEqual(nama(kini.aktif.get("gtales")), []);
  for (const k of ["nemesis", "GTBF2025", "GT5forever", "Yuze", "50summongift"]) assert.ok(nama(kini.mati).includes(k), k);
});

test("GTBF2025 mati tepat di tanggal resminya", () => {
  assert.ok(nama(di("2025-12-02T14:58:00Z").aktif.get("gtales")).includes("GTBF2025"));
  assert.ok(nama(di("2025-12-02T14:59:00Z").mati).includes("GTBF2025"));
});
