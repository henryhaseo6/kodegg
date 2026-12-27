// Kode GODDESS OF VICTORY: NIKKE dari Discord resminya (src/riwayat-nikke.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_NIKKE } from "../src/riwayat-nikke.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";

const nama = (L) => (L ?? []).map((k) => k.code);

test("295 kode resmi, urut waktu, tanpa kembar, dan masa berlakunya sesudah pengumuman", () => {
  const kode = RIWAYAT_NIKKE.flatMap((p) => p.kode);
  assert.equal(kode.length, 295);
  assert.equal(new Set(nama(kode).map((c) => c.toLowerCase())).size, 295);
  assert.ok(kode.every((k) => k.reward === null || /( ×\d|Title|Tape$|\)$)/.test(k.reward)));
  const w = RIWAYAT_NIKKE.map((p) => Date.parse(p.waktu));
  assert.ok(w.every((t, i) => t && (!i || t >= w[i - 1])));
  for (const p of RIWAYAT_NIKKE) {
    assert.ok(!!p.berlaku !== !!p.mati, p.url);
    if (p.berlaku) assert.ok(Date.parse(p.berlaku) > Date.parse(p.waktu), p.url);
  }
});

test("kode 4th Anniversary hidup sampai 24 November, dan sesudah itu semuanya mati", () => {
  const di = (now) => kodeDiscord({ pesan: [] }, { platform: "mobile", now: Date.parse(now), manual: pesanManual(RIWAYAT_NIKKE.filter((p) => p.waktu <= now)) }); // hanya yang sudah terbit
  assert.deepEqual(nama(di("2026-11-24T14:00:00Z").aktif.get("gov")).sort(), ["FORGETMENOT", "GODDESSMARCHON", "RECLAIMTHESURFACE", "TOTHEFRONTLINE"]);
  const kini = di("2026-12-23T00:00:00Z");
  assert.deepEqual(nama(kini.aktif.get("gov")), []);
  assert.equal(kini.mati.length, 290);
  assert.ok(kini.mati.every((k) => k.endsAt || k.matiTanpaTanggal));
});

test("kode livestream tahun baru: hidup sampai 27 Januari, hadiah tulisan tangan menang atas bacaan gambar yang separuh", () => {
  const url = "https://discord.com/channels/946719263866101821/1037895627494916167/1586691847286165595";
  const feed = { pesan: [{ id: "1", waktu: "2026-12-27T10:26:55.702Z", game: "gov", platform: "mobile", server: "NIKKE", url, kode: [{ code: "MATIS2027GIFT", reward: "Skill Manual Box ×2", endsAt: "2027-01-27T14:59:59.000Z", hadiahDariGambar: true }] }] };
  const di = (now) => kodeDiscord(feed, { platform: "mobile", now: Date.parse(now), manual: pesanManual(RIWAYAT_NIKKE) });
  const aktif = di("2027-01-27T14:00:00Z").aktif.get("gov");
  assert.deepEqual(nama(aktif).sort(), ["COUNTERS2027GIFT", "DOROTHY2027GIFT", "EDEN2027GIFT", "GODDESS2027GIFT", "MATIS2027GIFT"]);
  assert.equal(aktif.find((k) => k.code === "MATIS2027GIFT").reward, "Advanced Recruit Voucher ×2 · Skill Manual Box ×2");
  assert.deepEqual(nama(di("2027-01-27T15:01:00Z").aktif.get("gov")), []);
});
