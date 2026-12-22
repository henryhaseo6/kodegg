// Kode Wuthering Waves dari Discord resminya (src/riwayat-wuwa.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_WUWA } from "../src/riwayat-wuwa.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord, batasSemuaMati } from "../src/sources/discord-resmi.mjs";

const nama = (L) => (L ?? []).map((k) => k.code);

test("66 kode resmi, urut waktu, tanpa kembar, masing-masing dengan Astrite dan masa berlaku yang masuk akal", () => {
  const kode = RIWAYAT_WUWA.flatMap((p) => p.kode);
  assert.equal(kode.length, 66);
  assert.equal(new Set(nama(kode)).size, 66);
  assert.ok(kode.every((k) => /^Astrite ×(80|90|100)( · |$)/.test(k.reward)));
  const w = RIWAYAT_WUWA.map((p) => Date.parse(p.waktu));
  assert.ok(w.every((t, i) => t && (!i || t > w[i - 1])));
  for (const p of RIWAYAT_WUWA) {
    const hari = (Date.parse(p.berlaku) - Date.parse(p.waktu)) / 864e5;
    assert.ok(hari > 1 && hari < 26, p.url);
  }
});

test("kode 4.0 aktif selama masa berlakunya lalu mati, dan kode lain di situs tidak ikut dimatikan massal", () => {
  const di = (now) => kodeDiscord({ pesan: [] }, { platform: "mobile", now: Date.parse(now), manual: pesanManual(RIWAYAT_WUWA) });
  assert.deepEqual(nama(di("2026-12-12T00:00:00Z").aktif.get("wuwa")).sort(), ["CHAPTEROFTHEYEAR", "MECHREADY", "NEWFEDERATION"]);
  const kini = di("2026-12-22T18:00:00Z");
  assert.deepEqual(nama(kini.aktif.get("wuwa")), []);
  assert.equal(kini.mati.length, 66);
  assert.equal(batasSemuaMati({ platform: "mobile", manual: pesanManual(RIWAYAT_WUWA) }).size, 0);
});
