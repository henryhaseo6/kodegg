// Kode dari event resmi Roblox yang dimasukkan tangan (src/pengumuman-manual.mjs) dan labelnya di situs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { dariEvent, namaPengumuman } from "../../site/src/lib/nama-sumber.mjs";

test("kode event: tautannya event Roblox, kodenya tertulis di teksnya, hanya yang bertanggal punya batas", () => {
  const ev = pesanManual().filter((p) => /\(event Roblox\)$/.test(p.server));
  const kode = ev.flatMap((p) => p.kode.map((k) => [p.game, k.code, k.endsAt ?? null]));
  assert.ok(kode.length >= 12);
  for (const p of ev) assert.ok(dariEvent(p.url), p.game);
  assert.deepEqual(kode.filter(([, , t]) => t).map(([g, c, t]) => [g, c, t.slice(0, 10)]), [["my-prison", "CHRISTMAS26", "2027-01-01"], ["grand-blue", "LetItSnow", "2026-12-15"], ["build-a-muay-thai-gym", "NEWYEARMUAY2027", "2027-01-03"]]);
});

test("label sumber: event Roblox tak ditulis sebagai Discord", () => {
  assert.equal(namaPengumuman("https://www.roblox.com/events/6651658796169036561", "id"), "event resmi di Roblox");
  assert.equal(namaPengumuman("https://www.roblox.com/events/6651658796169036561", "en"), "official Roblox event");
  assert.equal(namaPengumuman("https://discord.gg/repotted", "id"), "Discord resmi");
  assert.equal(namaPengumuman(null, "en"), "official Discord");
  assert.ok(!dariEvent("https://www.roblox.com/games/1/x"));
});
