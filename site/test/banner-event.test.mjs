// Banner event resmi di halaman Update (src/lib/banner-event.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { bannerUpdate, berkasBanner, berkasBaru, eventTerdekat, gabungBanner, pasanganBanner } from "../src/lib/banner-event.mjs";
import { catatanGame } from "../src/lib/catatan.mjs";

const peta = JSON.parse(readFileSync(new URL("../src/data/banner-event.json", import.meta.url), "utf8"));
const DIR = new URL("../public/assets/event/", import.meta.url);

test("tiap banner milik update besar yang masih ada, dan berkasnya ada; tak ada berkas yatim", () => {
  for (const [game, x] of Object.entries(peta)) {
    const besar = new Set(catatanGame(game).update.filter((u) => u.besar).map((u) => u.waktu));
    for (const [waktu, b] of Object.entries(x)) {
      assert.ok(besar.has(waktu), `${game} ${waktu}: update-nya tak ada atau bukan update besar → jalankan scripts/ambil-banner-event.mjs ${game}`);
      assert.ok(existsSync(new URL(`${game}/${berkasBanner(b)}.webp`, DIR)), `${game} ${berkasBanner(b)}`);
    }
    assert.equal(readdirSync(new URL(`${game}/`, DIR)).length, Object.keys(x).length, game);
  }
  assert.deepEqual(readdirSync(DIR).sort(), Object.keys(peta).sort());
});

test("event dicocokkan menurut waktu mulai, paling jauh 8 jam", () => {
  const e = (id, startUtc) => ({ id, eventTime: { startUtc } });
  const daftar = [e(1, "2026-12-18T20:00:00Z"), e(2, "2026-12-19T01:00:00Z"), e(3, "2026-12-25T20:00:00Z")];
  assert.equal(eventTerdekat(daftar, "2026-12-18T19:47:00Z").id, 1);
  assert.equal(eventTerdekat(daftar, "2026-12-19T02:00:00Z").id, 2);
  assert.equal(eventTerdekat(daftar, "2026-12-22T00:00:00Z"), null);
  assert.equal(eventTerdekat(undefined, "2026-12-22T00:00:00Z"), null);
});

test("event yang dipakai ulang developer: banner lama tetap ada, yang baru punya berkas sendiri", () => {
  const A = "2026-12-06T02:10:00Z", B = "2026-12-20T02:10:00Z", lama = { [A]: { event: "8", judul: "NEW ENDGAME ROD" } };
  assert.equal(berkasBaru(lama, "8", B), "8-2026-12-20");
  assert.equal(berkasBaru(lama, "8", A), null);
  assert.equal(berkasBaru(lama, "9", B), null);
  const baru = { [B]: { event: "8", berkas: "8-2026-12-20", judul: "CHRISTMAS - WEEK 2" } }, besar = new Set([A, B]);
  const g = gabungBanner(lama, baru, besar);
  assert.deepEqual(g, { [B]: baru[B], [A]: { ...lama[A], usang: true } });
  // Dijalankan lagi: hasilnya sama persis.
  assert.equal(berkasBaru(g, "8", B), "8-2026-12-20");
  assert.deepEqual(gabungBanner(g, baru, besar), g);
  assert.deepEqual(Object.keys(gabungBanner(lama, {}, new Set([B]))), [], "bukan update besar lagi → dibuang");
  assert.deepEqual(Object.keys(gabungBanner(lama, {}, besar, new Set(["8"]))), [], "ditandai lewati → dibuang");
});

test("Fish It!: update 6 dan 20 Desember masing-masing memakai bannernya sendiri", () => {
  const a = bannerUpdate("fish-it", "2026-12-06T02:10:00Z"), b = bannerUpdate("fish-it", "2026-12-20T02:10:00Z");
  assert.notEqual(a.src, b.src);
  assert.equal(a.url, null);
  assert.match(b.url, /^https:\/\/www\.roblox\.com\/events\/\d+$/);
});

test("satu event hanya dipakai update yang waktunya paling dekat", () => {
  const ev = (id, w) => ({ id, eventTime: { startUtc: w } });
  const u = (waktu) => ({ waktu });
  const pas = pasanganBanner([ev("deep", "2026-09-25T23:00:11Z"), ev("lain", "2026-08-01T15:00:05Z")], [u("2026-09-26T04:31:00Z"), u("2026-09-25T23:00:00Z"), u("2026-08-01T15:00:00Z"), u("2026-07-07T20:09:00Z")]);
  assert.deepEqual(pas.map(([x, e]) => [x.waktu, e.id]), [["2026-09-25T23:00:00Z", "deep"], ["2026-08-01T15:00:00Z", "lain"]]);
});
