// Tautan ke halaman game mobile harus memakai slug. ID data (tlon, crk, ba, …) bukan alamat halaman: sampai 24 Des 2026
// notifikasi push dan email Panduan mengirim /id/game/tlon/, dan sembilan game di antaranya berakhir di 404.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { GAMES, gameSlug } from "../src/games.mjs";
import { halamanKode } from "../push-notify.mjs";

test("notifikasi kode membuka halaman ber-slug, mobile maupun Roblox", () => {
  for (const id of Object.keys(GAMES)) assert.equal(halamanKode({ game: id }), `https://kodegg.com/id/game/${gameSlug(id)}/`);
  assert.equal(halamanKode({ game: "tlon" }), "https://kodegg.com/id/game/the-legend-of-neverland/");
  assert.equal(halamanKode({ platform: "roblox", game: "x", gameSlug: "get-a-grip" }), "https://kodegg.com/id/roblox/get-a-grip/");
});

test("tak ada tautan game yang dirangkai dari ID data", () => {
  for (const f of ["panduan.mjs", "push-notify.mjs", "alarm-update.mjs", "alarm-catatan.mjs", "bahan-editor.mjs"]) {
    const s = readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
    assert.doesNotMatch(s, /\/game\/\$\{(?!gameSlug\()|mobile\?\.slug/, f);
  }
});

test("alamat lama ber-ID dialihkan ke halaman ber-slug", () => {
  const r = new Map(readFileSync(new URL("../../site/public/_redirects", import.meta.url), "utf8").split("\n").map((b) => b.trim().split(/\s+/)).filter((b) => b.length === 3).map(([a, b]) => [a, b]));
  for (const id of ["tlon", "crk", "ba", "lom", "bsr", "sdsgc", "afkac", "icre", "drr", "gi", "mlbb"])
    for (const l of ["id", "en"]) for (const g of ["", "/"]) assert.equal(r.get(`/${l}/game/${id}${g}`), `/${l}/game/${gameSlug(id)}/`, `/${l}/game/${id}${g}`);
});
