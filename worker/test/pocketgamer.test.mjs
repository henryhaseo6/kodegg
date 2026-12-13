// Adapter pocketgamer (sources/editorial.mjs) — dua format daftar kode.
// Fixture HTML (bukan jaringan) → deterministik.
//
// Format umum: <li><strong>KODE</strong> - reward</li>. Halaman HSR (Des 2026)
// menaruh pemisah DI DALAM tag tebal: <li><strong>KODE -</strong> reward</li>,
// dan terbaca 0 kode. Pola longgar untuk format kedua hanya boleh dipakai bila
// pola ketat tak menemukan apa pun: di halaman format umum, entri lama yang
// kebetulan berformat kedua (kode nyangkut di daftar "aktif") tak boleh ikut
// tersedot — itu yang terjadi saat diuji ke semua halaman (WuWa 6→17).

import { test } from "node:test";
import assert from "node:assert/strict";

import { SITES } from "../src/sources/editorial.mjs";

const parse = (html) => SITES.pocketgamer.parse(html);
const page = (aktif, expired = "") =>
  `<h2>New and working codes</h2><ul>${aktif}</ul><h3>Expired codes</h3><ul>${expired}</ul>`;

test("pemisah di dalam <strong> tetap terbaca (format HSR)", () => {
  const r = parse(
    page(
      "<li><strong>NSJR3B97ZZ5X -</strong> 50 Stellar Jade, 10,000 Credits</li>" +
        "<li><strong>STARRAILGIFT -&nbsp;</strong>50 Stellar Jade, 10,000 Credits</li>",
    ),
  );
  assert.deepEqual(
    r.active.map((x) => x.code),
    ["NSJR3B97ZZ5X", "STARRAILGIFT"],
  );
  assert.equal(r.active[1].reward, "50 Stellar Jade, 10,000 Credits");
});

test("format umum: entri lama berformat lain TIDAK ikut tersedot", () => {
  const r = parse(
    page(
      "<li><strong>WUWA4PC</strong> - 50 Astrite</li>" +
        "<li><strong>SHOREKEEPER -</strong> 100 Astrite (expires June 23rd)</li>",
    ),
  );
  assert.deepEqual(
    r.active.map((x) => x.code),
    ["WUWA4PC"],
  );
});

test("section expired dipisah dari aktif", () => {
  const r = parse(page("<li><strong>AKTIF1 -</strong> x</li>", "<li><strong>LAMA22 -</strong> y</li>"));
  assert.deepEqual(r.active.map((x) => x.code), ["AKTIF1"]);
  assert.deepEqual(r.expired, ["LAMA22"]);
});
