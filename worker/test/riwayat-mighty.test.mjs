// Kode Mighty Omega dari Discord resminya (src/riwayat-mighty.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_MIGHTY } from "../src/riwayat-mighty.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord, batasSemuaMati } from "../src/sources/discord-resmi.mjs";

const pada = (iso) => kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(iso), manual: pesanManual(RIWAYAT_MIGHTY) });
const nama = (L) => (L ?? []).map((k) => k.code).sort();

test("tanpa kode kembar, waktunya cocok dengan ID pesannya, batasnya sesudah pengumumannya", () => {
  const kode = RIWAYAT_MIGHTY.flatMap((p) => p.kode.map((k) => k.code.toLowerCase()));
  assert.equal(new Set(kode).size, kode.length);
  for (const p of RIWAYAT_MIGHTY) {
    const id = BigInt(p.url.split("/").pop());
    assert.ok(Math.abs(Number((id >> 22n) + 1420070400000n) - Date.parse(p.waktu)) < 1100, p.url);
    for (const k of p.kode) if (k.endsAt) assert.ok(k.endsAt > p.waktu && Date.parse(k.endsAt) - Date.parse(p.waktu) < 60 * 864e5, k.code);
  }
});

test("empat kode masih berlaku: kode Natal sampai 3 Januari, tiga kode TP tanpa batas", () => {
  const d = pada("2026-12-29T06:00:00Z");
  assert.deepEqual(nama(d.aktif.get("mighty-omega")), ["theghostofchristmaspast"]);
  assert.equal(d.aktif.get("mighty-omega")[0].endsAt, "2027-01-03T23:59:59.000Z");
  assert.deepEqual(nama(d.lama.get("mighty-omega")), ["100tp", "250tp", "500tp"]);
  assert.ok(d.lama.get("mighty-omega").every((k) => k.permanen && !k.endsAt && /^TP higher than \d+: /.test(k.reward)));
  assert.equal(d.mati.length, RIWAYAT_MIGHTY.length - 2);
  assert.equal(batasSemuaMati({ platform: "roblox", manual: pesanManual(RIWAYAT_MIGHTY) }).size, 0);
});

test("sesudah 3 Januari tinggal kode TP", () => {
  const d = pada("2027-01-04T01:00:00Z");
  assert.equal(d.aktif.get("mighty-omega")?.length ?? 0, 0);
  assert.equal(d.lama.get("mighty-omega").length, 3);
});
