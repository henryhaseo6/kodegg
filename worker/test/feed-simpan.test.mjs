// Pesan Discord berkode bertahan 30 hari di feed; batas jumlah hanya untuk pesan tanpa kode (29 Des 2026).
import test from "node:test";
import assert from "node:assert/strict";
import { berkode, pangkasFeed, pulihkanBerkode, MAKS_TANPA_KODE } from "../src/feed-simpan.mjs";
import { gabungTeks } from "../src/discord-teks.mjs";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";
import { kodeDiscordUntukVideo } from "../video/kode-discord.mjs";
import { perluCek } from "../src/alarm-kode-discord.mjs";

const NOW = Date.parse("2026-12-29T19:00:00Z"), HARI = 864e5;
const id = (t, n = 0) => String((BigInt(t - 1420070400000) << 22n) + BigInt(n));
const pesan = (hariLalu, o = {}, n = 0) => { const t = NOW - hariLalu * HARI; return { id: id(t, n), waktu: new Date(t).toISOString(), game: "roll-for-cars", platform: "roblox", server: "Roll for Cars", kode: [], kandidat: [], cuplikan: "", ...o }; };
const kode = (code, endsAt = null, reward = null) => ({ code, reward, endsAt });
const opsi = { platform: "roblox", now: NOW, manual: [] };

test("pesan berkode tak terdesak pesan biasa sebelum 30 hari", () => {
  const lama = pesan(7, { kode: [kode("ADVENT23", "2026-12-29T18:30:00Z")] }), mati = pesan(6.5, { kodeMati: ["LAMA1"] }), semua = pesan(6.4, { semuaLamaMati: true }), ragu = pesan(6.3, { ragu: [{ code: "MUNGKIN1", alasan: "x" }] });
  const biasa = Array.from({ length: MAKS_TANPA_KODE + 300 }, (_, i) => pesan(5 - i / 1000, {}, i));
  const h = pangkasFeed([lama, mati, semua, ragu, ...biasa], { now: NOW });
  assert.deepEqual(h.slice(0, 4), [lama, mati, semua, ragu]);
  assert.equal(h.length, 4 + MAKS_TANPA_KODE);
  assert.equal(h[4].id, biasa[300].id, "yang terbuang pesan biasa yang PALING TUA");
  assert.equal(h.at(-1).id, biasa.at(-1).id);
  // Pesan berkode tak memakan jatah pesan biasa.
  assert.equal(pangkasFeed([...biasa.slice(0, 5), lama], { now: NOW, maks: 5 }).length, 6);
});

test("lewat 30 hari tetap terbuang, berkode atau tidak; tanpa waktu dibiarkan", () => {
  const tua = pesan(31, { kode: [kode("TUA31")] }), muda = pesan(29, { kode: [kode("MUDA29")] }), tanpa = pesan(1, { waktu: null });
  assert.deepEqual(pangkasFeed([tua, muda, tanpa], { now: NOW }), [muda, tanpa]);
  assert.deepEqual(pangkasFeed(null), []);
  assert.ok(!berkode(pesan(1)) && !berkode({ jenis: "follow", kandidat: [] }) && berkode(pesan(1, { ocr: { ragu: [{ calon: "X1" }] } })));
});

test("teks lengkap pesan berkode ikut bertahan", () => {
  const lama = pesan(20, { kode: [kode("ADVENT23")] }), biasa = [pesan(3, {}, 1), pesan(2, {}, 2)];
  const sisa = pangkasFeed([lama, ...biasa], { now: NOW, maks: 1 });
  assert.deepEqual(gabungTeks({ [lama.id]: "ADVENT23", [biasa[0].id]: "halo", [biasa[1].id]: "hai" }, [], sisa), { [lama.id]: "ADVENT23", [biasa[1].id]: "hai" });
});

test("pulihkan: keadaan terakhir dipakai, urut ID, yang sudah ada tak disentuh, aman diulang", () => {
  const a = pesan(7, { kode: [kode("ADVENT23")] }), a2 = { ...a, kode: [kode("ADVENT23", "2026-12-29T18:30:00.000Z")] };
  const ditarik = pesan(6.9, { kode: [kode("SALAHTIK")] }), biasa = pesan(6.8), b = pesan(2, { kode: [kode("BARU1")] }), tua = pesan(40, { kode: [kode("TUA40")] });
  const versi = [[tua, a, ditarik, biasa], [a2, { ...ditarik, kode: [], dihapus: true }, biasa, { ...b, kode: [kode("EJAANLAMA")] }]];
  const { pesan: h, pulih } = pulihkanBerkode([b], versi, { now: NOW });
  assert.deepEqual(h, [a2, b]);
  assert.deepEqual(pulih, [a2], "yang ditarik developer, tanpa kode, dan lewat 30 hari tak kembali");
  assert.deepEqual(pulihkanBerkode(h, versi, { now: NOW }), { pesan: h, pulih: [] });
  // Memulihkan tak membuang satu pun pesan yang sekarang ada.
  const kini = Array.from({ length: MAKS_TANPA_KODE + 5 }, (_, i) => pesan(4 - i / 1000, {}, i));
  assert.equal(pulihkanBerkode(kini, versi, { now: NOW }).pesan.length, kini.length + 2);
});

test("forward lama yang sudah digantikan forward baru tak menghidupkan kodenya", () => {
  const url = "https://discord.com/channels/1/2/3", lama = pesan(7, { url, masuk: "forward", kode: [kode("DICABUT1")] }), baru = pesan(3, { url, masuk: "forward", kode: [kode("GANTI1")] });
  const { pesan: h } = pulihkanBerkode([baru], [[lama]], { now: NOW });
  assert.deepEqual([...kodeDiscord({ pesan: h }, opsi).aktif.values()].flat().map((k) => k.code), ["GANTI1"]);
});

test("kode pulih: yang mati tetap mati, dan tak ada video atau alarm baru", () => {
  const versi = [[
    pesan(7, { kode: [kode("ADVENT23", "2026-12-29T18:30:00Z")] }),
    pesan(6.9, { kode: [kode("DINYATAKANMATI")] }),
    pesan(6.8, { game: "lain", kode: [kode("MASSAL1")] }),
    pesan(8, { kode: [kode("UPDATE2POINT7")], ragu: [{ code: "MUNGKIN1", alasan: "x" }] }),
  ]];
  const kini = [pesan(3, { kodeMati: ["DINYATAKANMATI"] }), pesan(2, { game: "lain", semuaLamaMati: true })];
  const feed = { pesan: pulihkanBerkode(kini, versi, { now: NOW }).pesan }, r = kodeDiscord(feed, opsi);
  assert.deepEqual([...r.aktif.values()].flat().map((k) => k.code), ["UPDATE2POINT7"]);
  assert.deepEqual(r.mati.map((k) => k.code).sort(), ["ADVENT23", "DINYATAKANMATI", "MASSAL1"]);
  assert.equal(kodeDiscordUntukVideo(feed, { now: NOW, manual: [] }).size, 0);
  assert.deepEqual(perluCek(feed.pesan, NOW), []);
});
