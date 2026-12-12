// Tes sumber zenlesscodes.com (API JSON). Fokus: reward dirapikan tanpa
// mengubah nama/jumlah, regions dibawa verbatim, daftar expired jadi arsip
// bertanggal, dan kegagalan API tak pernah meng-cover zzz.

import { test } from "node:test";
import assert from "node:assert/strict";

import { fetchZenlessCodes, parseZenlessCodes, rapikanReward } from "../src/sources/zenlesscodes.mjs";
import { combineCodes } from "../src/sources/curated.mjs";

const games = { zzz: { name: "Zenless Zone Zero" } };
const meta = games.zzz;

// Potongan nyata API (12 Des 2026), dipangkas.
const API = {
  codes: [
    { code: "SUNBRINGERCOMBAT34", rewards: "Polychrome, ×50", status: "active", discovered_date: "2026-12-05", regions: ["America"], polychromes: 50 },
    {
      code: "RETURN2ZZZ",
      rewards: "Polychrome, ×60, Denny, ×6,666",
      status: "active",
      discovered_date: "2026-12-04",
      verified: { at: "2026-12-12T07:42:49.783610+00:00", server: "Europe" },
    },
    { code: "LIVESTREAM CODE", rewards: "", status: "active" },
    { code: "UPCOMING1", rewards: "Polychrome, ×300", status: "upcoming" },
    { code: "LIVE300", rewards: "Polychrome, ×300", status: "active", expires_at: "2099-01-01T03:59:00+00:00" },
    { code: "LEWAT300", rewards: "Polychrome, ×300", status: "active", expires_at: "2020-01-01T03:59:00+00:00" },
  ],
  expired: [
    { code: "LEVELUP33", expired_date: "2026-12-02", discovered_date: "2026-10-24", rewards: "Polychrome ×20, Denny ×2,222" },
    { code: "return2zzz", expired_date: "2026-12-01", discovered_date: "2026-11-01", rewards: "Polychrome ×1" },
    // Baris warisan berantakan (nyata di API) — semuanya tanpa discovered_date.
    { code: "CODE", rewards: "reward" },
    { code: "ZENLESSZONEZERO", rewards: "Tips & StrategiesTeam Synergy Matters" },
    { code: "BJLHLMVGCN / 5OZ2HDP95I", rewards: "20k Dennies" },
  ],
};

test("rapikanReward: dua gaya pemisah → gaya KodeGG, jumlah ribuan utuh", () => {
  assert.equal(rapikanReward("Polychrome, ×60, Denny, ×6,666"), "Polychrome ×60 · Denny ×6,666");
  assert.equal(rapikanReward("Polychrome ×20, Denny ×2,222"), "Polychrome ×20 · Denny ×2,222");
  assert.equal(
    rapikanReward("Polychrome, ×50, Official Investigator Log, ×2, W-Engine Power Supply, ×3, Bangboo Algorithm Module, ×1"),
    "Polychrome ×50 · Official Investigator Log ×2 · W-Engine Power Supply ×3 · Bangboo Algorithm Module ×1",
  );
  assert.equal(rapikanReward(""), null, "kosong → null, jangan mengarang");
  assert.equal(rapikanReward("Polychrome ×20, Mystery Box"), "Polychrome ×20, Mystery Box", "item tanpa jumlah → verbatim, tak ada yang dibuang");
});

test("parse: aktif + regions + tanggal; placeholder, upcoming & yang lewat expires_at dilewati", () => {
  const now = Date.parse("2026-12-12T08:00:00Z");
  const { items } = parseZenlessCodes(API, meta, now);
  assert.deepEqual(items.map((i) => i.code), ["SUNBRINGERCOMBAT34", "RETURN2ZZZ", "LIVE300"]);

  const sun = items[0];
  assert.deepEqual(sun.regions, ["America"], "regions verbatim");
  assert.equal(sun.reward, "Polychrome ×50");
  assert.equal(sun.date, "2026-12-05T00:00:00.000Z");
  assert.equal(sun.source, "zenlesscodes.com");
  assert.equal(sun.sourceUrl, "https://zenlesscodes.com/", "link kredit (CC BY) ke homepage");

  assert.equal("regions" in items[1], false, "tanpa batas server → tak ada field regions");
  assert.equal("verified" in items[1], false, "`verified` mereka tak dipetakan ke badge Verified KodeGG");
  assert.equal(items[2].endsAt, "2099-01-01T03:59:00.000Z", "expires_at presisi → endsAt (countdown)");
});

test("parse: expired → arsip bertanggal; yang juga aktif di daftar yang sama tak dibunuh", () => {
  const { expiredItems } = parseZenlessCodes(API, meta, Date.parse("2026-12-12T08:00:00Z"));
  assert.deepEqual(
    expiredItems.map((i) => i.code),
    ["LEVELUP33"],
    "return2zzz bertentangan dg daftar aktif; CODE/ZENLESSZONEZERO/BJLH… tanpa discovered_date → semua dilewati",
  );
  const lv = expiredItems[0];
  assert.equal(lv.status, "expired");
  assert.equal(lv.expiredAt, "2026-12-02T00:00:00.000Z");
  assert.equal(lv.expiredBy, "sumber", "dinyatakan mati oleh sumber, bukan 'hilang'");
  assert.equal(lv.reward, "Polychrome ×20 · Denny ×2,222");
});

test("parse: bentuk API berubah → melempar (biar fetch menandai gagal)", () => {
  assert.throws(() => parseZenlessCodes({ data: [] }, meta), /codes/);
});

test("combineCodes: regions dari zenlesscodes ikut ke kode yg sumber utamanya lain", () => {
  const out = combineCodes(
    [
      { game: "zzz", code: "SUNBRINGERCOMBAT34", reward: "Polychrome ×50", source: "hoyo-codes" },
      { game: "zzz", code: "SUNBRINGERCOMBAT34", reward: "Polychrome ×50", source: "zenlesscodes.com", sourceUrl: "https://zenlesscodes.com/", regions: ["America"] },
    ],
    [],
  );
  assert.equal(out.length, 1);
  assert.deepEqual(out[0].regions, ["America"]);
  assert.deepEqual(out[0].sources, ["hoyo-codes", "zenlesscodes.com"]);
  assert.equal(out[0].sourceUrls["zenlesscodes.com"], "https://zenlesscodes.com/");
});

function stub(body, status = 200) {
  return async () => ({ ok: status === 200, status, json: async () => body });
}

test("fetch: sukses → covered zzz + set expired", async () => {
  const real = globalThis.fetch;
  globalThis.fetch = stub(API);
  try {
    const r = await fetchZenlessCodes({ games, userAgent: "test" });
    assert.ok(r.covered.has("zzz"));
    assert.equal(r.failed, 0);
    assert.ok(r.expired.has("zzz:LEVELUP33"));
  } finally {
    globalThis.fetch = real;
  }
});

test("fetch: HTTP gagal / 0 kode aktif → failed, zzz TIDAK di-cover, tidak melempar", async () => {
  const real = globalThis.fetch;
  try {
    for (const f of [stub(null, 503), stub({ codes: [], expired: [] })]) {
      globalThis.fetch = f;
      const r = await fetchZenlessCodes({ games, userAgent: "test" });
      assert.equal(r.failed, 1);
      assert.equal(r.covered.size, 0);
      assert.equal(r.items.length, 0);
    }
  } finally {
    globalThis.fetch = real;
  }
});

test("fetch: zzz tak ada di registry → tak menembak jaringan sama sekali", async () => {
  const real = globalThis.fetch;
  globalThis.fetch = async () => {
    throw new Error("tak boleh dipanggil");
  };
  try {
    const r = await fetchZenlessCodes({ games: { gi: { name: "Genshin Impact" } }, userAgent: "test" });
    assert.equal(r.failed, 0);
    assert.equal(r.covered.size, 0);
  } finally {
    globalThis.fetch = real;
  }
});
