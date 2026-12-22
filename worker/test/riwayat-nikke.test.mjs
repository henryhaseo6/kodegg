// Kode GODDESS OF VICTORY: NIKKE dari Discord resminya (src/riwayat-nikke.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_NIKKE } from "../src/riwayat-nikke.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";

const nama = (L) => (L ?? []).map((k) => k.code);

test("290 kode resmi, urut waktu, tanpa kembar, dan masa berlakunya sesudah pengumuman", () => {
  const kode = RIWAYAT_NIKKE.flatMap((p) => p.kode);
  assert.equal(kode.length, 290);
  assert.equal(new Set(nama(kode).map((c) => c.toLowerCase())).size, 290);
  assert.ok(kode.every((k) => k.reward === null || /( ×\d|Title|Tape$|\)$)/.test(k.reward)));
  const w = RIWAYAT_NIKKE.map((p) => Date.parse(p.waktu));
  assert.ok(w.every((t, i) => t && (!i || t >= w[i - 1])));
  for (const p of RIWAYAT_NIKKE) {
    assert.ok(!!p.berlaku !== !!p.mati, p.url);
    if (p.berlaku) assert.ok(Date.parse(p.berlaku) > Date.parse(p.waktu), p.url);
  }
});

test("kode 4th Anniversary hidup sampai 24 November, dan sesudah itu semuanya mati", () => {
  const di = (now) => kodeDiscord({ pesan: [] }, { platform: "mobile", now: Date.parse(now), manual: pesanManual(RIWAYAT_NIKKE) });
  assert.deepEqual(nama(di("2026-11-24T14:00:00Z").aktif.get("gov")).sort(), ["FORGETMENOT", "GODDESSMARCHON", "RECLAIMTHESURFACE", "TOTHEFRONTLINE"]);
  const kini = di("2026-12-23T00:00:00Z");
  assert.deepEqual(nama(kini.aktif.get("gov")), []);
  assert.equal(kini.mati.length, 290);
  assert.ok(kini.mati.every((k) => k.endsAt || k.matiTanpaTanggal));
});
