// Banner event resmi di halaman Update (src/lib/banner-event.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { eventTerdekat } from "../src/lib/banner-event.mjs";
import { catatanGame } from "../src/lib/catatan.mjs";

const peta = JSON.parse(readFileSync(new URL("../src/data/banner-event.json", import.meta.url), "utf8"));
const DIR = new URL("../public/assets/event/", import.meta.url);

test("tiap banner milik update besar yang masih ada, dan berkasnya ada; tak ada berkas yatim", () => {
  for (const [game, x] of Object.entries(peta)) {
    const besar = new Set(catatanGame(game).update.filter((u) => u.besar).map((u) => u.waktu));
    for (const [waktu, b] of Object.entries(x)) {
      assert.ok(besar.has(waktu), `${game} ${waktu}: update-nya tak ada atau bukan update besar → jalankan scripts/ambil-banner-event.mjs ${game}`);
      assert.ok(existsSync(new URL(`${game}/${b.event}.webp`, DIR)), `${game} ${b.event}`);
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
