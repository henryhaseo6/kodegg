// Kode Fisch dari Discord resminya (src/riwayat-fisch.mjs) dan hadiah dari artikel editorial (hadiahEditorial).
import test from "node:test";
import assert from "node:assert/strict";
import { RIWAYAT_FISCH, VONIS_WIKI_FISCH } from "../src/riwayat-fisch.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { kodeDiscord, batasSemuaMati } from "../src/sources/discord-resmi.mjs";
import { bacaKetat, hadiahEditorial } from "../src/kode-editorial.mjs";

const nama = (L) => (L ?? []).map((k) => k.code);

test("118 kode resmi, urut waktu, tanpa kembar, waktunya cocok dengan ID pesannya", () => {
  const kode = RIWAYAT_FISCH.flatMap((p) => p.kode.map((k) => k.code.toLowerCase()));
  assert.equal(kode.length, 118);
  assert.equal(new Set(kode).size, kode.length);
  let lalu = 0;
  for (const p of RIWAYAT_FISCH) {
    const w = Date.parse(p.waktu), id = BigInt(p.url.split("/").pop());
    assert.ok(w >= lalu, p.waktu);
    assert.ok(Math.abs(Number((id >> 22n) + 1420070400000n) - w) < 1100, p.url);
    lalu = w;
  }
});

test("menurut Discord saja tujuh kode terbaru belum mati, sisanya arsip", () => {
  const { aktif, lama, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-31T18:00:00Z"), manual: pesanManual(RIWAYAT_FISCH) });
  assert.deepEqual(nama([...aktif.get("fisch"), ...(lama.get("fisch") ?? [])]).sort(), ["AdventSoon", "Chess", "Happy2027", "ImFreezing", "MerryChristmas", "MerryFischmas3", "NorthstarCrashed"]);
  assert.equal(mati.length, 111);
  assert.equal(batasSemuaMati({ platform: "roblox", manual: pesanManual(RIWAYAT_FISCH) }).size, 0);
});

test("wiki resmi 2 Jan 2027: tujuh kode mati pada jam habisnya, juga kalau pengumumannya masuk feed lagi sesudah itu", () => {
  const ulang = (id, waktu, code) => ({ id, waktu, game: "fisch", platform: "roblox", server: "Fisch", kode: [{ code, reward: null, endsAt: null }] });
  const feed = { pesan: [ulang("1", "2026-12-28T08:12:25.202Z", "NorthstarCrashed"), ulang("2", "2026-12-28T08:12:25.797Z", "ImFreezing"), ulang("3", "2026-12-28T08:12:46.912Z", "MerryChristmas"),
    ulang("4", "2026-12-28T08:12:19.003Z", "MerryFischmas3"), ulang("5", "2026-12-31T17:00:32.706Z", "Happy2027")] };
  const manual = pesanManual([...RIWAYAT_FISCH, ...VONIS_WIKI_FISCH]);
  const { aktif, lama, mati } = kodeDiscord(feed, { platform: "roblox", now: Date.parse("2027-01-02T05:00:00Z"), manual });
  assert.deepEqual(nama(aktif.get("fisch")).sort(), ["Chess", "Happy2027", "MerryFischmas3"]);
  assert.equal(aktif.get("fisch").find((k) => k.code === "Chess").masihAktif, true);
  assert.deepEqual(nama(lama.get("fisch")), []);
  const habis = Object.fromEntries(mati.filter((k) => k.endsAt).map((k) => [k.code, k.endsAt]));
  assert.deepEqual(habis, {
    AdventSoon: "2026-12-01T17:00:00Z", NorthstarCrashed: "2026-12-07T17:00:00Z", ImFreezing: "2026-12-21T17:00:00Z", MerryChristmas: "2026-12-27T17:00:00Z",
    SuperSecretMikuCode249: "2026-12-25T17:00:00Z", ImSoGreen: "2026-12-31T17:00:00Z", ImSoRed: "2026-12-31T17:00:00Z",
  });
  assert.ok(mati.filter((k) => k.endsAt).every((k) => k.reward));
  // Happy2027 dan MerryFischmas3 habis 9 Jan 17.00 UTC, walau salinan pengumumannya di feed tak bertanggal.
  const pada = (now) => kodeDiscord(feed, { platform: "roblox", now: Date.parse(now), manual });
  assert.deepEqual(aktif.get("fisch").map((k) => [k.code, k.endsAt]).sort(), [["Chess", null], ["Happy2027", "2027-01-09T17:00:00Z"], ["MerryFischmas3", "2027-01-09T17:00:00Z"]]);
  assert.deepEqual(nama(pada("2027-01-09T16:59:00Z").aktif.get("fisch")).sort(), ["Chess", "Happy2027", "MerryFischmas3"]);
  assert.deepEqual(nama(pada("2027-01-09T17:00:00Z").aktif.get("fisch")), ["Chess"]);
  const habisJan = pada("2027-01-09T17:00:00Z").mati.filter((k) => ["Happy2027", "MerryFischmas3"].includes(k.code));
  assert.ok(habisJan.length === 2 && habisJan.every((k) => k.reward), "hadiahnya ikut ke arsip");
  // Developer mengumumkan kode yang sama lagi sesudah wikinya dibaca → hidup lagi.
  const lagi = kodeDiscord({ pesan: [...feed.pesan, ulang("6", "2027-01-03T17:00:00Z", "MerryChristmas")] }, { platform: "roblox", now: Date.parse("2027-01-03T18:00:00Z"), manual });
  assert.ok(nama(lagi.aktif.get("fisch")).includes("MerryChristmas"));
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
