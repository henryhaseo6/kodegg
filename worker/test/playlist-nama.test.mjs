// Ganti nama game (ROBLOX_NAME_OVERRIDE) tak boleh membuat playlist YouTube kembar.
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildMetadata } from "../video/metadata.mjs";
import { plKey } from "../video/upload.mjs";
import { ROBLOX_NAME_OVERRIDE } from "../src/roblox-games.mjs";

const meta = (name, slug) => buildMetadata({ name, platform: "ROBLOX", slug, codes: [{ code: "X1", reward: "1 Gem" }], activeCount: 1, now: new Date("2026-12-17T12:00:00Z") });

test("Anime Crusaders X: judul video pakai nama resmi, playlist tetap yang lama (kunci 'anime crusaders')", () => {
  assert.equal(ROBLOX_NAME_OVERRIDE["anime-crusaders"], "Anime Crusaders X");
  const m = meta("Anime Crusaders X", "anime-crusaders");
  assert.match(m.title, /^Anime Crusaders X Codes/);
  assert.equal(plKey(m.playlistTitle), "anime crusaders");
  assert.equal(plKey(meta("Blox Fruits", "blox-fruits").playlistTitle), "blox fruits");
});
