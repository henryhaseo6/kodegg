import assert from "node:assert/strict";
import { test } from "node:test";
import { pesanManual } from "../src/pengumuman-manual.mjs";

test("Meme Defense: tiga kode 26 Des berlaku 2 hari, ketujuh kode rilis dimatikan developer", () => {
  const p = pesanManual().filter((x) => x.game === "meme-defense");
  const [baru, mati] = p;
  assert.deepEqual(baru.kode.map((k) => [k.code, k.endsAt]), ["100KFAVOURITES", "10KLIKES", "3MVISITS"].map((k) => [k, "2026-12-28T20:18:51Z"]));
  assert.equal(mati.mati, true);
  assert.deepEqual(mati.kode.map((k) => k.code).sort(), ["1YEAREDELAY", "DELAYDEFENDERS", "MORETRAITS", "ONEMOREDELAY", "RELEASE", "ROBLOXISSUE", "SORRYFOREA"]);
  assert.ok(mati.kode.every((k) => Date.parse(k.endsAt) < Date.parse(mati.waktu)));
  assert.ok(p.every((x) => x.url.startsWith("https://discord.com/channels/1290114207462854737/")));
});
