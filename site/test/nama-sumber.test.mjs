import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dariGrup, dariSitus, namaPengumuman, namaSumber } from "../src/lib/nama-sumber.mjs";
import { SUMBER, SUMBER_KOMUNITAS } from "../../worker/src/sources/discord-resmi.mjs";

test("nama sumber Discord diterjemahkan di EN, apa adanya di ID; nama diri tak berubah", () => {
  // Kuncinya diambil dari worker: bila namanya diganti di sana, tes ini yang gagal,
  // bukan halaman EN yang diam-diam kembali berbahasa Indonesia.
  assert.equal(namaSumber(SUMBER, "en"), "official Discord");
  assert.equal(namaSumber(SUMBER_KOMUNITAS, "en"), "community Discord");
  assert.equal(namaSumber(SUMBER, "en", { awal: true }), "Official Discord");
  assert.equal(namaSumber(SUMBER, "id"), "Discord resmi");
  assert.equal(namaSumber(SUMBER_KOMUNITAS, "id", { awal: true }), "Discord komunitas");
  for (const l of ["id", "en"]) for (const n of ["Roblox Den", "pocketgamer", "tot.wiki", "game.guide"]) {
    assert.equal(namaSumber(n, l), n);
    assert.equal(namaSumber(n, l, { awal: true }), n);
  }
});

test("baris kode & halaman Sumber memakai namaSumber, bukan nama mentah", () => {
  const baca = (f) => readFileSync(new URL(`../src/components/${f}`, import.meta.url), "utf8");
  assert.match(baca("CodeRow.astro"), /namaSumber\(s, lang\)/);
  assert.match(baca("SumberPage.astro"), /namaSumber\(s\.name, lang/);
});

test("pengumuman di grup Roblox disebut grup Roblox resmi, bukan Discord", () => {
  const u = "https://www.roblox.com/communities/34744238/x#!/announcements/1d9bf49d-9931-4b9f-a625-f5ba01f27afd";
  assert.equal(namaPengumuman(u, "id"), "grup Roblox resmi");
  assert.equal(namaPengumuman(u, "en"), "official Roblox group");
  for (const x of [null, "https://www.roblox.com/games/1/x", "https://www.roblox.com.palsu.id/communities/1"]) assert.equal(dariGrup(x), false);
});

test("pengumuman di papan STOVE disebut situs resmi, bukan Discord", () => {
  const u = "https://page.onstove.com/epicseven/global/view/14660637";
  assert.equal(namaPengumuman(u, "id"), "situs resmi");
  assert.equal(namaPengumuman(u, "en"), "official site");
  assert.equal(namaPengumuman("https://discord.com/channels/1/2/3", "en"), "official Discord");
  for (const x of [null, "https://page.onstove.com.palsu.id/", "https://epic7.onstove.com/en/coupon"]) assert.equal(dariSitus(x), false);
});
