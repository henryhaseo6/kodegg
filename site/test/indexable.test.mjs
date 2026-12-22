// Aturan noindex halaman game Roblox (robloxIndexable, src/lib/roblox.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { robloxIndexable } from "../src/lib/roblox.mjs";

const now = Date.parse("2026-12-16T00:00:00Z");
const lama = now - 60 * 864e5; // kode terakhir mati 60 hari lalu
const baru = now - 5 * 864e5;

test("game ramai tanpa kode tetap diindeks (Adopt Me)", () => {
  assert.equal(robloxIndexable({ activeCount: 0, hilang: false, lastDeathMs: lama, players: 343828 }, now), true);
});

test("game sepi yang kodenya lama mati di-noindex; yang baru kosong belum", () => {
  assert.equal(robloxIndexable({ activeCount: 0, hilang: false, lastDeathMs: lama, players: 400 }, now), false);
  assert.equal(robloxIndexable({ activeCount: 0, hilang: false, lastDeathMs: baru, players: 400 }, now), true);
  assert.equal(robloxIndexable({ activeCount: 0, hilang: false, lastDeathMs: lama }, now), false, "pemain tak diketahui = sepi");
});

test("game yang sudah tutup tetap diindeks selama kodenya ada di halaman (22 Des 2026)", () => {
  assert.equal(robloxIndexable({ activeCount: 9, hilang: true, lastDeathMs: 0, players: 0 }, now), true, "MMV");
  assert.equal(robloxIndexable({ activeCount: 0, hilang: true, lastDeathMs: lama, players: 0 }, now), true, "arsipnya saja sudah menjawab");
  assert.equal(robloxIndexable({ activeCount: 0, hilang: true, lastDeathMs: 0, players: 0 }, now), false, "halaman kosong");
});

test("game yang tutup: ada di sitemap, tak ditawarkan di game serupa dan hub genre", async () => {
  const { loadRobloxCatalog, loadRobloxGenreHubs, loadRobloxRelated } = await import("../src/lib/roblox.mjs");
  const katalog = await loadRobloxCatalog(), tutup = new Set(katalog.filter((g) => g.hilang).map((g) => g.id));
  if (!tutup.size) return;
  const { roblox } = await (await import("../src/lib/sitemap.mjs")).isiSitemap();
  for (const g of katalog.filter((x) => x.hilang && x.indexable)) assert.ok(roblox.some((r) => r.paths.en === `/en/roblox/${g.slug}`), g.id);
  for (const h of await loadRobloxGenreHubs()) assert.ok(!h.games.some((g) => tutup.has(g.id)), h.key);
  for (const g of katalog.slice(0, 200)) assert.ok(!(await loadRobloxRelated(g.id)).some((r) => tutup.has(r.id)), g.id);
});
