// Kode resmi Discord → kandidat video (video/kode-discord.mjs) + keterangan kuota &
// masa berlaku di kartu/deskripsi (video/catatan-kode.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { kodeDiscordUntukVideo, infoKodeDiscord, infoDariAktif, perkayaKeterangan } from "../video/kode-discord.mjs";
import { catatanKode, penjelasanTunggu } from "../video/catatan-kode.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { infoKuota } from "../src/discord-kode.mjs";
import { buildMetadata } from "../video/metadata.mjs";

const now = Date.parse("2026-12-17T16:00:00Z");
const jamLalu = (h) => new Date(now - h * 3600e3).toISOString();
const pesan = (game, waktu, kode, extra = {}) => ({ game, platform: "roblox", waktu, server: "X #announcements", kode: kode.map((code) => ({ code, reward: "50 Gems" })), ...extra });

test("kode Discord ≤48 jam masuk video — termasuk komunitas, berkuota (dengan angkanya), dan OCR; yang lebih tua & divote mati tidak", () => {
  const feed = { pesan: [
    pesan("anime-crusaders", jamLalu(2), ["DELAYSADERSCHRISTMAS"]),
    pesan("anime-crusaders", jamLalu(60), ["LAMA60JAM"]),
    pesan("evade", jamLalu(3), ["KOMUNITAS1"], { komunitas: true }),
    pesan("evade", jamLalu(3), ["KUOTA1"], { kuota: 1, kuotaJumlah: 5000 }),
    { ...pesan("fisch", jamLalu(1), []), kode: [{ code: "DARIGAMBAR1", reward: null, dariGambar: true }] },
    pesan("fisch", jamLalu(1), ["DIVOTEMATI"]),
  ] };
  const tanpaSejak = (d) => d.map(({ sejak, ...k }) => k);
  const hasil = Object.fromEntries([...kodeDiscordUntukVideo(feed, { now, manual: [], divote: new Set(["fisch:divotemati"]) })].map(([g, d]) => [g, tanpaSejak(d)]));
  assert.deepEqual(hasil, {
    "anime-crusaders": [{ code: "DELAYSADERSCHRISTMAS", reward: "50 Gems" }],
    evade: [{ code: "KOMUNITAS1", reward: "50 Gems" }, { code: "KUOTA1", reward: "50 Gems", kuota: 1, kuotaJumlah: 5000 }],
    fisch: [{ code: "DARIGAMBAR1", reward: "" }],
  });
});

test("entri manual ikut (pengumuman sebelum Follow) dengan masa berlakunya", () => {
  const manual = pesanManual([{ game: "attack-on-titan-revolution", platform: "roblox", waktu: jamLalu(5), server: "AoTR #announcements", url: null, teks: "New code\n\n`LIKES1M600K` for 300 Spins (Expires in 10D)" }]);
  const hasil = kodeDiscordUntukVideo({ pesan: [] }, { now, manual });
  assert.deepEqual(hasil.get("attack-on-titan-revolution"), [{ code: "LIKES1M600K", reward: "300 Spins", sejak: jamLalu(5), endsAt: "2026-12-27T11:00:00.000Z" }]);
});

test("kode dari RoCodes/Den diperkaya masa berlaku & kuota dari pengumuman Discord (berapa pun umurnya)", () => {
  const feed = { pesan: [pesan("aotr", jamLalu(24 * 6), ["LIKES1M500K"]), pesan("evade", jamLalu(1), ["CEPAT1"], { kuota: 1, kuotaJumlah: 5000 })] };
  feed.pesan[0].kode[0].endsAt = "2026-12-21T16:03:22.000Z";
  const info = infoKodeDiscord(feed, { now, manual: [] });
  const daftar = perkayaKeterangan([{ game: "aotr", code: "likes1m500k", reward: "300 Spins" }, { game: "evade", code: "CEPAT1" }, { game: "lain", code: "X" }], info);
  assert.deepEqual(daftar, [
    { game: "aotr", code: "likes1m500k", reward: "300 Spins", endsAt: "2026-12-21T16:03:22.000Z" },
    { game: "evade", code: "CEPAT1", kuota: 1, kuotaJumlah: 5000 },
    { game: "lain", code: "X" },
  ]);
});

test("infoKuota: angka kuota, first-come tanpa angka, expires soon", () => {
  assert.deepEqual(infoKuota("First 5,000 only! The special hidden coupon code is now revealed"), { jumlah: 5000 });
  assert.deepEqual(infoKuota("first-come, first-served"), { jumlah: null });
  assert.deepEqual(infoKuota("This code expires soon, use it quickly!"), { jumlah: null, segera: true });
  assert.equal(infoKuota("New code: ABC for 50 gems"), null);
});

test("catatan kode: kuota, tanggal expired (WIB), keduanya; tanggal yang sudah lewat tak ditulis", () => {
  assert.equal(catatanKode({ endsAt: "2026-12-21T16:03:22Z" }, now), "Exp. 21 Des 2026, 23:03 WIB");
  assert.equal(catatanKode({ kuota: 1, kuotaJumlah: 5000 }, now), "Kuota 5.000 · siapa cepat dia dapat");
  assert.equal(catatanKode({ kuota: 1 }, now), "Kuota terbatas · siapa cepat dia dapat");
  assert.equal(catatanKode({ kuota: 2, kuotaJumlah: 40000, endsAt: "2026-12-30T18:37:00Z" }, now), "Kuota 40.000 · Exp. 31 Des, 01:37 WIB");
  assert.equal(catatanKode({ endsAt: "2026-12-01T00:00:00Z" }, now), null);
  assert.equal(catatanKode({ code: "X" }, now), null);
});

test("deskripsi video menulis keterangan di baris kodenya", () => {
  const m = buildMetadata({ name: "Evade", platform: "ROBLOX", slug: "evade", codes: [{ code: "KUOTA1", reward: "50 Gems", isNew: true, kuota: 1, kuotaJumlah: 5000 }, { code: "EXP1", reward: "10 Points", isNew: true, endsAt: "2026-12-21T16:03:22Z" }], activeCount: 2, now: new Date(now) });
  assert.match(m.description, /KUOTA1 — 50 Gems \(Kuota 5\.000 · siapa cepat dia dapat\)/);
  assert.match(m.description, /EXP1 — 10 Points \(Exp\. 21 Des 2026, 23:03 WIB\)/);
});

test("kode baru MOBILE (new-codes.json tanpa endsAt) mewarisi masa berlaku & kuota dari kode aktif — ToT TQR1LHVMAJ, TLoN GOBBLE26", () => {
  const aktif = [
    { game: "tot", code: "TQR1LHVMAJ", endsAt: "2027-01-17T14:59:59.000Z" },
    { game: "tlon", code: "GOBBLE26", endsAt: "2026-12-31T23:59:59.000Z" },
    { game: "ba", code: "KUOTA26", kuota: 2 },
    { game: "gi", code: "POLOS" },
  ];
  // Pesan mobile memberi angka kuota yang tak disimpan codes.json.
  const feed = { pesan: [{ ...pesan("ba", jamLalu(5), ["KUOTA26"], { kuota: 2, kuotaJumlah: 20000 }), platform: "mobile" }] };
  perkayaKeterangan(aktif, infoKodeDiscord(feed, { now, manual: [], platform: "mobile" }));
  assert.equal(infoKodeDiscord(feed, { now, manual: [] }).size, 0); // bawaan tetap Roblox
  const baru = perkayaKeterangan([
    { game: "tot", code: "TQR1LHVMAJ", reward: "S-Chip ×80" }, { game: "tlon", code: "GOBBLE26", reward: "" }, { game: "gi", code: "POLOS", reward: "" },
  ], infoDariAktif(aktif));
  assert.deepEqual(baru.map((c) => catatanKode(c, now, { bahasa: "en" })), ["Exp. Jan 17, 2027, 14:59 UTC", "Exp. Dec 31, 2026, 23:59 UTC", null]);
  assert.equal(catatanKode(baru[0], now), "Exp. 17 Jan 2027, 21:59 WIB");
  assert.equal(infoDariAktif(aktif).get("ba:kuota26").kuota, 2);
});

test("kode yang diumumkan sebelum server di-restart membawa syaratnya ke kartu & deskripsi — Steal an Anime Pack Update 6, 23 Des 2026", () => {
  const t0 = Date.parse("2026-12-23T13:08:00Z");
  const feed = { pesan: [
    pesan("sap", "2026-12-23T12:55:58Z", ["UPDATE6"], { cuplikan: "UPDATE 6 CODES. Available as soon as the servers restart!" }),
    pesan("sap", "2026-12-20T13:32:00Z", ["SorrySaap"], { cuplikan: "Sorry for the bugs" }),
  ] };
  feed.pesan[0].kode[0].endsAt = "2026-12-30T12:55:58Z";
  const baru = kodeDiscordUntukVideo(feed, { now: t0, manual: [] }).get("sap");
  assert.deepEqual(baru.map((c) => [c.code, c.tungguRestart]), [["UPDATE6", "restart"]]);
  const info = infoKodeDiscord(feed, { now: t0, manual: [] });
  const [a, b] = perkayaKeterangan([{ game: "sap", code: "UPDATE6" }, { game: "sap", code: "SorrySaap" }], info);
  assert.equal(a.tungguRestart, "restart");
  assert.equal(b.tungguRestart, undefined);
  assert.equal(catatanKode(a, t0), "Berlaku sesudah server di-restart · Exp. 30 Des, 19:55 WIB");
  assert.equal(catatanKode(a, t0, { bahasa: "en" }), "Works after the server restart · Exp. Dec 30, 12:55 UTC");
  assert.equal(catatanKode(a, t0, { sempit: true }), "Sesudah restart · Exp. 30 Des");
  assert.equal(catatanKode({ tungguRestart: "update" }, t0), "Berlaku sesudah update masuk");
  assert.equal(penjelasanTunggu([b]), null);
  const meta = (codes, bahasa) => buildMetadata({ name: "Steal an Anime Pack", platform: "ROBLOX", slug: "steal-an-anime-pack", codes, activeCount: codes.length, now: new Date(t0), bahasa }).description;
  assert.match(meta([a, b]), /UPDATE6 \(Berlaku sesudah server di-restart · Exp\. 30 Des, 19:55 WIB\)[\s\S]*Kode bertanda "Berlaku sesudah server di-restart" diumumkan sebelum bisa ditukar/);
  assert.match(meta([a, b], "en"), /UPDATE6 \(Works after the server restart[\s\S]*Codes marked "Works after the server restart"/);
  assert.doesNotMatch(meta([b]), /diumumkan sebelum/);
});
