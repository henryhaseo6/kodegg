// Kode Fisch dari Discord resminya (src/riwayat-fisch.mjs) dan hadiah dari artikel editorial (hadiahEditorial).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_FISCH } from "../src/riwayat-fisch.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord, batasSemuaMati } from "../src/sources/discord-resmi.mjs";
import { bacaKetat, hadiahEditorial } from "../src/kode-editorial.mjs";

const NOW = Date.parse("2026-12-24T18:00:00Z");
const nama = (L) => (L ?? []).map((k) => k.code);

test("117 kode resmi, urut waktu, tanpa kembar, waktunya cocok dengan ID pesannya", () => {
  const kode = RIWAYAT_FISCH.flatMap((p) => p.kode.map((k) => k.code.toLowerCase()));
  assert.equal(kode.length, 117);
  assert.equal(new Set(kode).size, kode.length);
  let lalu = 0;
  for (const p of RIWAYAT_FISCH) {
    const w = Date.parse(p.waktu), id = BigInt(p.url.split("/").pop());
    assert.ok(w >= lalu, p.waktu);
    assert.ok(Math.abs(Number((id >> 22n) + 1420070400000n) - w) < 1100, p.url);
    lalu = w;
  }
});

test("tiga kode aktif, tiga diragukan, sisanya arsip", () => {
  const { aktif, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: NOW, manual: pesanManual(RIWAYAT_FISCH) });
  const a = aktif.get("fisch");
  assert.deepEqual(nama(a.filter((k) => !k.cekKuota)).sort(), ["Chess", "MerryChristmas", "MerryFischmas3"]);
  assert.deepEqual(nama(a.filter((k) => k.cekKuota)).sort(), ["AdventSoon", "ImFreezing", "NorthstarCrashed"]);
  assert.equal(mati.length, 111);
  assert.equal(batasSemuaMati({ platform: "roblox", manual: pesanManual(RIWAYAT_FISCH) }).size, 0);
});

test("kode yang tak pernah ditulis developer di channel ini tidak ikut", () => {
  const kode = nama(RIWAYAT_FISCH.flatMap((p) => p.kode));
  for (const k of ["CARBON", "scarlet", "SaintNick", "SuperSecretMikuCode249"]) assert.ok(!kode.includes(k), k);
});

test("hadiah editorial: cuma untuk kode yang hadiahnya belum jelas, dan hanya bila gamenya terbukti sama", () => {
  const halaman = bacaKetat(`<h2>All New Fisch Codes</h2><ul>
    <li><strong>MerryChristmas</strong>: 500 Peppermints, 15x Northstar Bait, and &#127877; Title <button>Copy</button></li>
    <li><strong>Chess</strong>: 1x Chess Furniture</li><li><strong>CARBON</strong>: Free rewards</li></ul>
    <h3>Expired Fisch Codes</h3><ul><li>TurkeyTime</li></ul>`);
  const situs = [{ name: "Beebom", url: "", ...halaman }];
  assert.deepEqual(hadiahEditorial(situs, ["Chess", "TurkeyTime"], []), { merrychristmas: "500 Peppermints, 15x Northstar Bait, and 🎅 Title", chess: "1x Chess Furniture" });
  assert.deepEqual(hadiahEditorial(situs, ["Chess", "TurkeyTime"], ["chess"]), { merrychristmas: "500 Peppermints, 15x Northstar Bait, and 🎅 Title" });
  assert.deepEqual(hadiahEditorial(situs, ["Chess", "LAIN"], []), {}); // cuma satu kode yang sama: bisa jadi game lain
  assert.deepEqual(hadiahEditorial(situs, [], []), {});
});
