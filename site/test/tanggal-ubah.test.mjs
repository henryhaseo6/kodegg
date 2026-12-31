// Label "diperbarui" ikut zona waktu pengunjung (kgTime di Base.astro). 31 Des 2026: pengunjung di barat Jakarta melihat
// "updated 1 Jan" padahal di tempatnya masih 31 Desember.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { hariUbah } from "../src/lib/time.mjs";

const baca = (p) => readFileSync(new URL(`../src/${p}`, import.meta.url), "utf8");
const W = "2026-12-31T17:36:00Z";

test("teks statis: UTC di halaman Inggris, WIB di halaman Indonesia", () => {
  assert.equal(hariUbah(W, "en"), "31 Dec");
  assert.equal(hariUbah(W, "en", true), "31 Dec 2026");
  assert.equal(hariUbah(W, "id"), "1 Jan");
  assert.equal(hariUbah(W, "id", true), "1 Jan 2027");
});

test("skrip halaman mengganti tanggalnya ke zona pengunjung", () => {
  const skrip = baca("layouts/Base.astro").match(/\(function \(\) \{\s+const en = document[\s\S]+?\}\)\(\);/)[0];
  const jalan = (tz, kind) => execFileSync(process.execPath, ["-e", `
    const el = { dataset: { kgT: ${JSON.stringify(kind)} }, getAttribute: () => ${JSON.stringify(W)}, textContent: "?" };
    globalThis.window = {};
    globalThis.document = { documentElement: { lang: "en" }, querySelectorAll: (s) => (s === "[data-kg-t]" ? [el] : []) };
    ${skrip}
    process.stdout.write(el.textContent);`], { env: { ...process.env, TZ: tz }, encoding: "utf8" });
  assert.equal(jalan("America/Los_Angeles", "datey"), "31 Dec 2026");
  assert.equal(jalan("Asia/Yerevan", "date"), "31 Dec");
  assert.equal(jalan("Asia/Jakarta", "datey"), "1 Jan 2027");
});

test("semua label diperbarui memakai kgTime", () => {
  for (const [f, kind, n] of [["KartuPanduan", "date", 2], ["CatatanGame", "datey", 1], ["UbinAngka", "datey", 1]])
    assert.equal(baca(`components/${f}.astro`).split(`data-kg-t="${kind}"`).length - 1, n, f);
});
