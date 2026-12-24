// Kode mobile yang masih dipajang situs editorial padahal sudah mati (24 Des 2026).
import { test } from "node:test";
import assert from "node:assert/strict";
import { vonisPenyedia, terapkanVonisManual, VONIS_MANUAL } from "../src/vonis-mobile.mjs";
import { mergeWithPrevious } from "../src/archive.mjs";
import { GAMES } from "../src/games.mjs";

const edi = (game, code, sources = ["pocketgamer"]) => ({ game, code, reward: "Mora", status: "active", source: sources[0], sources });
const mati = (game, code) => ({ game, code, source: "ennead.cc", sourceUrl: "https://api.ennead.cc" });

test("daftar mati ennead.cc mematikan kode yang tinggal dipajang situs editorial", () => {
  const r = vonisPenyedia([mati("gi", "AZHGG7H2ZQZS"), mati("gi", "KODELAMA99")], [edi("gi", "azhgg7h2zqzs"), edi("gi", "HIDUP1")], []);
  assert.deepEqual(r.map((x) => [x.code, x.status, x.source, x.vonis]), [["azhgg7h2zqzs", "expired", "ennead.cc", ["ennead.cc"]]]);
});

test("kode yang masih dicatat sumber lain (wiki, curated) tak ikut mati", () => {
  const kode = edi("hsr", "FAREWELL", ["game8"]);
  assert.deepEqual(vonisPenyedia([mati("hsr", "FAREWELL")], [kode], [{ game: "hsr", code: "Farewell", source: "wiki" }]), []);
});

test("ennead.cc gagal ditarik → kode yang sudah divonisnya tak hidup lagi", () => {
  const now = "2026-12-24T13:00:00.000Z";
  const prev = { active: [], archive: [{ ...edi("gi", "AZHGG7H2ZQZS"), status: "expired", expiredAt: "2026-12-24T12:00:00.000Z", source: "ennead.cc", sources: undefined, vonis: ["ennead.cc"] }] };
  const jalan = (baca) => mergeWithPrevious([edi("gi", "AZHGG7H2ZQZS")], [], prev, new Set(["gi"]), now, { ci: true, tarikan: new Map([["gi:ennead.cc", baca], ["gi:pocketgamer", true]]) });
  assert.equal(jalan(false).active.length, 0);
  assert.equal(jalan(true).active.length, 1, "ennead.cc terbaca dan tak lagi memvonisnya → aktif lagi");
});

test("vonis manual: mati → arsip, ragu → CEK DULU, sumber baru menggugurkan", () => {
  const { aktif, mati: m } = terapkanVonisManual([
    edi("dtrav", "MAGE666"), edi("dtrav", "CODE888"), edi("dtrav", "Tohka"),
    edi("dtrav", "Glory321", ["pocketgamer", "Discord resmi"]), edi("mlbb", "se237hey1", ["pocketgamer", "dexerto"]),
  ]);
  assert.deepEqual(m.map((x) => [x.code, x.source, x.status]), [["MAGE666", "allthings.how", "expired"]]);
  assert.deepEqual(aktif.map((x) => [x.code, !!x.srcCheck]), [["CODE888", true], ["Tohka", false], ["Glory321", false], ["se237hey1", true]]);
});

test("daftar manual: game dikenal, yang mati punya pemvonis dan tautan", () => {
  for (const v of VONIS_MANUAL) {
    assert.ok(GAMES[v.game] && v.sumber.length);
    if (v.mati?.length) assert.ok(v.pemvonis && /^https:/.test(v.url));
  }
});
