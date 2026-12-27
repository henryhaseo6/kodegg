import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { bawaAngka } from "../src/pemain-roblox.mjs";

const T = Date.parse("2026-12-27T15:18:00Z");
const lalu = { universeId: 10774764208, players: 1245434, peakHari: { "2026-12-27": 1245434 }, peak7: 1245434, rawName: "Anime Pixel Legends", rootPlaceId: 127888232241302, visits: 425468000, favorit: 219800, genres: ["rpg", "anime"], genreSrc: "roblox" };

test("batch gagal: jumlah pemain, puncak 7 hari, dan alamat game dibawa dari run sebelumnya", () => {
  const g = { universeId: "10774764208", genres: ["anime"] };
  bawaAngka(g, lalu, T);
  assert.deepEqual(g, { ...lalu, universeId: "10774764208", pemainLama: new Date(T).toISOString() });
});

test("gagal berturut-turut: tanggal angka lamanya tak maju", () => {
  const a = { universeId: 1 }, b = { universeId: 1 };
  bawaAngka(a, { universeId: 1, players: 0 }, T);
  bawaAngka(b, a, T + 36e5);
  assert.equal(b.players, 0);
  assert.equal(b.pemainLama, new Date(T).toISOString());
});

test("identitas berganti, game baru, atau belum pernah punya angka: tak ada yang dibawa", () => {
  for (const l of [undefined, { ...lalu, universeId: 7 }, { universeId: 1 }]) {
    const g = { universeId: 1, name: "G" };
    bawaAngka(g, l, T);
    assert.deepEqual(g, { universeId: 1, name: "G" });
  }
});

test("fetch-roblox: cuma untuk batch gagal, dan bekasnya dihapus begitu dijawab lagi", () => {
  const s = readFileSync(new URL("../fetch-roblox.mjs", import.meta.url), "utf8");
  assert.match(s, /if \(!pd && g\.universeId && !uidDiperiksa\.has\(String\(g\.universeId\)\)\) bawaAngka\(g, prev\.games\?\.\[gid\]\);/);
  assert.match(s, /if \(pd\) \{ delete g\.pemainLama;/);
});
