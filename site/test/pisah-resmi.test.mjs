import { test } from "node:test";
import assert from "node:assert/strict";
import { pisahResmi } from "../src/lib/codes.mjs";
import { SUMBER, SUMBER_KOMUNITAS } from "../../worker/src/sources/discord-resmi.mjs";

test("halaman mobile: kode Discord resmi dipisah ke kelompok atas, situs lain jadi penguat", () => {
  const kode = [
    { code: "A7F3HZIR3Q", source: SUMBER, sources: [SUMBER, "memuplay"], sourceUrls: { [SUMBER]: "https://discord.com/channels/1/2/3", memuplay: "https://m" }, date: "2026-12-01T22:45:19Z" },
    { code: "SENDIRI", source: SUMBER, sources: [SUMBER], sourceUrl: "https://discord.com/channels/1/2/4", date: "2026-12-10T00:00:00Z" },
    { code: "graveborn", source: "pocketgamer", sources: ["pocketgamer"] },
    { code: "KOMUNITAS", source: SUMBER_KOMUNITAS, sources: [SUMBER_KOMUNITAS] },
    { code: null, claimUrl: "https://x", source: SUMBER, sources: [SUMBER] },
  ];
  const { resmi, lain } = pisahResmi(kode);
  assert.deepEqual(resmi.map((c) => [c.code, c.dariDiscord, c.terkonfirmasi, c.urlDiscord, c.sources, c.source, c.sourceUrl]), [
    ["A7F3HZIR3Q", true, true, "https://discord.com/channels/1/2/3", ["memuplay"], "memuplay", "https://m"],
    ["SENDIRI", true, false, "https://discord.com/channels/1/2/4", [], null, null],
  ]);
  assert.deepEqual(lain.map((c) => c.code), ["graveborn", "KOMUNITAS", null]);
  assert.deepEqual(pisahResmi([]), { resmi: [], lain: [] });
  assert.equal(kode[0].sources.length, 2); // data asal tak berubah
});
