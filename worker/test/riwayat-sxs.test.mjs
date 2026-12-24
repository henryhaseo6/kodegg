// Kode resmi Sword x Staff dari Discord-nya (src/riwayat-sxs.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_SXS } from "../src/riwayat-sxs.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";

const nama = (L) => (L ?? []).map((k) => k.code);
const di = (now) => kodeDiscord({ pesan: [] }, { platform: "mobile", now: Date.parse(now), manual: pesanManual(RIWAYAT_SXS.filter((p) => p.waktu <= now)) });

test("45 kode resmi, urut waktu, tanpa kembar", () => {
  const kode = RIWAYAT_SXS.flatMap((p) => p.kode);
  assert.equal(kode.length, 45);
  assert.equal(new Set(nama(kode).map((c) => c.toLowerCase())).size, 45);
  RIWAYAT_SXS.forEach((p, i) => assert.ok(!i || Date.parse(p.waktu) >= Date.parse(RIWAYAT_SXS[i - 1].waktu), p.waktu));
});

test("kode mingguan berakhir pukul 05.00 UTC (00.00 UTC-5), paling lama 8 hari", () => {
  for (const p of RIWAYAT_SXS.filter((x) => x.waktu > "2026-06-29" && x.berlaku)) {
    assert.match(p.berlaku, /T05:00:00Z$/, p.kode[0].code);
    const hari = (Date.parse(p.berlaku) - Date.parse(p.waktu)) / 864e5;
    assert.ok(hari > 5 && hari < 8, `${p.kode[0].code}: ${hari}`);
  }
});

test("OPHELIA dan kode PC hidup 24 Des 2026, GERALD sudah mati, OPHELIA mati 29 Des 05.00 UTC", () => {
  const kini = di("2026-12-24T19:00:00Z");
  for (const k of ["OPHELIA", "SXSSEEYOUONPC", "SXSTENSURA"]) assert.ok(nama(kini.aktif.get("sxs")).includes(k), k);
  for (const k of ["GERALD", "FREYA", "Thanksgiving!", "Playwithjoy", "Chomusuke"]) assert.ok(nama(kini.mati).includes(k), k);
  assert.ok(nama(di("2026-12-29T04:59:00Z").aktif.get("sxs")).includes("OPHELIA"));
  assert.ok(nama(di("2026-12-29T05:00:00Z").mati).includes("OPHELIA"));
});
