// Kupon Epic Seven dari papan resmi STOVE (src/riwayat-e7.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_E7 } from "../src/riwayat-e7.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";

const nama = (L) => (L ?? []).map((k) => k.code);
const di = (now) => kodeDiscord({ pesan: [] }, { platform: "mobile", now: Date.parse(now), manual: pesanManual(RIWAYAT_E7.filter((p) => p.waktu <= now)) });

test("25 kupon resmi, urut waktu, tanpa kembar, semuanya punya akhir masa berlaku", () => {
  const kode = RIWAYAT_E7.flatMap((p) => p.kode);
  assert.equal(new Set(nama(kode).map((c) => c.toLowerCase())).size, 25);
  assert.equal(kode.length, 25);
  RIWAYAT_E7.forEach((p, i) => {
    assert.ok(!i || Date.parse(p.waktu) >= Date.parse(RIWAYAT_E7[i - 1].waktu), p.waktu);
    const hari = (Date.parse(p.berlaku) - Date.parse(p.waktu)) / 864e5;
    assert.ok(hari > 3 && hari < 95, `${p.kode[0].code}: ${hari}`);
  });
});

test("23 Des 2026 hanya E7_12PSYKE10 yang hidup, juga sesudah 30 hari, sampai 11 Feb 2027 02:59 UTC", () => {
  for (const w of ["2026-12-23T12:00:00Z", "2027-01-20T00:00:00Z", "2027-02-11T02:58:00Z"]) assert.deepEqual(nama(di(w).aktif.get("e7")), ["E7_12PSYKE10"], w);
  const kini = di("2026-12-23T12:00:00Z");
  for (const k of ["OUR8TH_EPIC", "TOGETHER_8Y", "8TH_ANN", "E7SUMMERGIFT26", "SPR_19_RELAY_E7", "RELAY_E7_20_SPRING", "GIFT_SPR_21_RLY_E7", "22E7_GIFT_SPRING"]) assert.ok(nama(kini.mati).includes(k), k);
  assert.equal(di("2027-02-11T03:00:00Z").mati.length, 25);
});

test("kupon relay berlaku tiga hari sejak keluar", () => {
  assert.deepEqual(nama(di("2026-04-20T13:00:00Z").aktif.get("e7")).sort(), ["E7_RLY_18_SPR", "NEW_ERA_GIFT0402", "RELAY_E7_20_SPRING", "SPRING_17_E7_RLY", "SPR_19_RELAY_E7"].sort());
});
