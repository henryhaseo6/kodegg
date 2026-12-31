import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { halamanKode, kodeRobloxBaru } from "../push-notify.mjs";

const G = "blind-but-dangerous";
const folder = (berkas) => {
  const dir = mkdtempSync(join(tmpdir(), "push-"));
  for (const [f, isi] of Object.entries(berkas)) writeFileSync(join(dir, f), typeof isi === "string" ? isi : JSON.stringify(isi));
  return dir;
};
const baru = { codes: [{ game: G, code: "32klikes" }, { game: G, code: "33klikes" }, { game: G, code: "XMASUPDATE" }, { game: "lain", code: "32KLIKES" }] };
const games = { games: { [G]: { slug: "blind" } } };

test("kode like yang sudah tergantikan tak dinotifikasikan, yang berlaku dan kode game lain tetap", async () => {
  const L = await kodeRobloxBaru(folder({ "new-roblox-codes.json": baru, "roblox-codes.json": games, "like-roblox.json": { game: { [G]: { like: 33119 } } } }));
  assert.deepEqual(L.map((c) => `${c.game}:${c.code}`), [`${G}:33klikes`, `${G}:XMASUPDATE`, "lain:32KLIKES"]);
  assert.deepEqual(L.map((c) => new URL(halamanKode(c)).pathname), ["/id/roblox/blind/", "/id/roblox/blind/", "/id/roblox/lain/"]);
});

test("data like yang hilang atau rusak tak menahan notifikasi", async () => {
  for (const x of [{}, { "like-roblox.json": "{rusak" }]) assert.equal((await kodeRobloxBaru(folder({ "new-roblox-codes.json": baru, "roblox-codes.json": games, ...x }))).length, 4);
  assert.equal((await kodeRobloxBaru(folder({ "new-roblox-codes.json": baru })))[0].gameSlug, G);
  assert.deepEqual(await kodeRobloxBaru(folder({})), []);
});
