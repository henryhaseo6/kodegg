import test from "node:test";
import assert from "node:assert/strict";
import { buangSalahCatat } from "../src/salah-catat.mjs";
import { mergeWithPrevious } from "../src/archive.mjs";

test("kata langkah redeem & kode game lain dibuang hanya di gamenya sendiri", () => {
  const d = [
    { game: "tlon", code: "Launch" }, { game: "tlon", code: "HALLOWEEN2026" }, { game: "afkj", code: "HALLOWEEN2026", reward: "Diamonds ×500" },
    { game: "tlon", code: "SUNNCARN", reward: "celebrate with us" }, { game: "isekai", code: "Paste" },
  ];
  assert.deepEqual(buangSalahCatat(d), [
    { game: "afkj", code: "HALLOWEEN2026", reward: "Diamonds ×500" },
    { game: "tlon", code: "SUNNCARN", reward: null },
  ]);
});

test("arsip tanpa tanggal mati mendapat masa berlaku dari pengumuman developer; tanggal yang disaksikan tak ditimpa", () => {
  const now = "2026-12-18T20:00:00.000Z";
  const resmi = (code) => ({ game: "tlon", code, endsAt: "2022-12-31T23:59:59Z", expiredAt: "2022-12-31T23:59:59Z", expiredBy: "sumber", reward: "X ×1" });
  const prev = { active: [], archive: [
    { game: "tlon", code: "BlackCat", firstSeenAt: "2026-12-16T10:02:42Z", expiredAt: "2026-12-16T11:04:02Z", expiredBy: "hilang" },
    { game: "tlon", code: "Lama", firstSeenAt: "2026-08-01T00:00:00Z", expiredAt: "2026-09-01T00:00:00Z", expiredBy: "hilang" },
  ] };
  const { archive } = mergeWithPrevious([], [resmi("BlackCat"), resmi("Lama")], prev, new Set(), now, { ci: true });
  const t = Object.fromEntries(archive.map((x) => [x.code, x]));
  assert.equal(t.BlackCat.expiredAt, "2022-12-31T23:59:59Z");
  assert.equal(t.BlackCat.reward, "X ×1");
  assert.equal(t.Lama.expiredAt, "2026-09-01T00:00:00Z");
});
