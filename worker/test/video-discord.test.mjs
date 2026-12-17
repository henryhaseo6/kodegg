// Kode resmi Discord → kandidat video (video/kode-discord.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { kodeDiscordUntukVideo } from "../video/kode-discord.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";

const now = Date.parse("2026-12-17T16:00:00Z");
const jamLalu = (h) => new Date(now - h * 3600e3).toISOString();
const pesan = (game, waktu, kode, extra = {}) => ({ game, platform: "roblox", waktu, server: "X #announcements", kode: kode.map((code) => ({ code, reward: "50 Gems" })), ...extra });

test("kode resmi Discord ≤48 jam masuk; lebih tua, komunitas, berkuota, OCR, dan yang divote mati tidak", () => {
  const feed = { pesan: [
    pesan("anime-crusaders", jamLalu(2), ["DELAYSADERSCHRISTMAS"]),
    pesan("anime-crusaders", jamLalu(60), ["LAMA60JAM"]),
    pesan("evade", jamLalu(3), ["KOMUNITAS1"], { komunitas: true }),
    pesan("evade", jamLalu(3), ["KUOTA1"], { kuota: 1 }),
    { ...pesan("fisch", jamLalu(1), []), kode: [{ code: "DARIGAMBAR1", reward: null, dariGambar: true }] },
    pesan("fisch", jamLalu(1), ["DIVOTEMATI"]),
  ] };
  const hasil = kodeDiscordUntukVideo(feed, { now, manual: [], divote: new Set(["fisch:divotemati"]) });
  assert.deepEqual([...hasil], [["anime-crusaders", [{ code: "DELAYSADERSCHRISTMAS", reward: "50 Gems" }]]]);
});

test("entri manual ikut (pengumuman yang terbit sebelum Follow), tetap dengan jendela 48 jam", () => {
  const manual = pesanManual([{ game: "attack-on-titan-revolution", platform: "roblox", waktu: jamLalu(5), server: "AoTR #announcements", url: null, teks: "New code\n\n`LIKES1M600K` for 300 Spins (Expires in 10D)" }]);
  const hasil = kodeDiscordUntukVideo({ pesan: [] }, { now, manual });
  assert.deepEqual(hasil.get("attack-on-titan-revolution"), [{ code: "LIKES1M600K", reward: "300 Spins" }]);
});
