import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { asalKunjungan } from "../src/lib/asal-kunjungan.mjs";

const dasar = { jenis: "navigate", program: false, referrer: "", host: "kodegg.com", aplikasi: false, pertama: true, utm: null };
const asal = (x) => asalKunjungan({ ...dasar, ...x });

test("asal kunjungan dari browser", () => {
  assert.equal(asal({}), "langsung");
  assert.equal(asal({ referrer: "https://www.google.com/" }), "www.google.com");
  assert.equal(asal({ referrer: "android-app://com.discord/" }), "app:com.discord");
  assert.equal(asal({ utm: "chatgpt.com" }), "utm:chatgpt.com");
  assert.equal(asal({ referrer: "bukan alamat" }), "langsung");
  assert.equal(asal({ referrer: "https://www.kodegg.com/en/" }), "", "pindah antarhalaman");
  for (const x of [{ jenis: "reload" }, { jenis: "back_forward" }, { program: true }]) assert.equal(asal(x), "");
});

test("asal kunjungan di aplikasi terpasang, termasuk yang beralih bahasa saat dibuka", () => {
  const app = { aplikasi: true };
  assert.equal(asal(app), "aplikasi");
  assert.equal(asal({ ...app, referrer: "https://kodegg.com/id/" }), "aplikasi", "dialihkan /id/ → /en/ saat dibuka");
  assert.equal(asal({ ...app, pertama: false, referrer: "https://kodegg.com/id/" }), "", "pindah halaman di dalam aplikasi");
  assert.equal(asal({ ...app, referrer: "https://www.google.com/" }), "www.google.com", "tautan Google yang terbuka di aplikasi");
  assert.equal(asal({ ...app, jenis: "reload" }), "");
});

test("halaman yang sedang dialihkan ke bahasa lain tak ikut dihitung", () => {
  const baca = (f) => readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8");
  assert.match(baca("lib/bahasa-app.mjs"), /w\.kgDialihkan = true/);
  assert.match(baca("components/HitungAnonim.astro"), /kgDialihkan/);
});
