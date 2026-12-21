import test from "node:test";
import assert from "node:assert/strict";
import { susunSumber } from "../src/lib/sources.mjs";

const data = {
  codes: {
    active: [
      { game: "gi", source: "hoyo-codes", sourceUrl: "https://hoyo-codes.seria.moe/codes?game=genshin" },
      { game: "ww", sources: ["pocketgamer", "beebom"], sourceUrls: { pocketgamer: "https://www.pocketgamer.com/ww/codes/", beebom: "https://beebom.com/ww-codes/" } },
      { game: "ww", source: "curated" },
    ],
    archive: [{ game: "zzz", source: "pocketgamer" }, { game: "zzz", source: "editorial" }],
  },
  news: { articles: [{ game: "gi", source: "HoYoLAB", url: "https://www.hoyolab.com/article/1" }] },
  events: { events: [{ game: "gi", source: "HoYoLAB" }] },
  roblox: { active: [{ game: "a", sources: ["Roblox Den"], sourceUrls: { "Roblox Den": "https://robloxden.com/game-codes/a" } }], games: { a: { xHasil: { s: [["Beebom", []], ["Techwiser", []]] } }, b: { xHasil: { s: [["Beebom", []]] } }, c: {} } },
  arsipRoblox: [{ game: "b", sources: ["Roblox Den"] }],
};

test("sumber diturunkan dari data: jumlah game, tanpa label internal", () => {
  const s = Object.fromEntries(susunSumber(data).map((x) => [x.kunci, x]));
  assert.equal(s.curated, undefined);
  assert.equal(s.editorial, undefined);
  assert.equal(s.pocketgamer.mobile, 2); // aktif + arsip, game berbeda
  assert.equal(s["Roblox Den"].roblox, 2);
  assert.equal(s["Roblox Den"].url, "https://robloxden.com"); // beranda situs, bukan halaman satu game
  assert.ok(s.HoYoLAB.berita && s.HoYoLAB.event && s.HoYoLAB.kelompok === "resmi");
});

test("situs yang dipakai mobile & cek silang Roblox jadi satu baris", () => {
  const semua = susunSumber(data);
  const beebom = semua.filter((x) => x.name.toLowerCase() === "beebom");
  assert.equal(beebom.length, 1);
  assert.deepEqual([beebom[0].mobile, beebom[0].cek, beebom[0].kelompok], [1, 2, "media"]);
  assert.equal(semua.find((x) => x.kunci === "Techwiser").url, "https://techwiser.com");
});

test("sumber baru yang belum dikenal tetap terkredit; data kosong tak melempar", () => {
  const [x] = susunSumber({ codes: { active: [{ game: "g", source: "situs-baru", sourceUrl: "https://situs.example/x" }] } });
  assert.deepEqual([x.name, x.url, x.kelompok], ["situs-baru", "https://situs.example", "pencatat"]);
  assert.deepEqual(susunSumber(), []);
});
