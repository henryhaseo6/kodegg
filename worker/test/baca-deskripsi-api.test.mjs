// Pembaca deskripsi lewat Claude API — klien API ditiru, tanpa jaringan.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { perluAlarm, petunjuk, bacaLewatApi, biaya, ubahSitus, bedaKode, MODEL, SKEMA } from "../baca-deskripsi-api.mjs";

const ATURAN = readFileSync(new URL("../AI-DESKRIPSI.md", import.meta.url), "utf8");
const D = (n) => Array.from({ length: n }, (_, i) => ({ game: `g${i}`, nama: `G ${i}`, sidik: `s${i}`, teks: `Use code KODE${i} for 10 gems` }));
const tiruan = (jawab) => { const dikirim = []; return { dikirim, messages: { create: async (p) => { dikirim.push(p); return jawab(JSON.parse(p.messages[0].content), p); } } }; };
const sukses = (x) => ({ stop_reason: "end_turn", usage: { input_tokens: 5000, output_tokens: 1000 }, content: [{ type: "thinking", thinking: "" }, { type: "text", text: JSON.stringify({ hasil: x.map((d) => ({ game: d.game, sidik: d.sidik, kode: [{ kode: `KODE${d.game.slice(1)}`, hadiah: "10 gems" }], ragu: [], catatan: "" })) }) }] });

test("alarm hanya bila perlu orang: kunci/kredit langsung, gangguan sesudah 2 jam, ditolak terus sesudah 24 jam", () => {
  const now = Date.parse("2026-12-18T09:05:00Z"), q = (jam) => [{ game: "a", sejak: new Date(now - jam * 36e5).toISOString() }];
  assert.equal(perluAlarm({ galat: { status: 401 }, antre: q(0), now }), true);
  assert.equal(perluAlarm({ galat: { status: 529 }, antre: q(0.1), now }), false);
  assert.equal(perluAlarm({ galat: { status: 529 }, antre: q(2.1), now }), true);
  assert.equal(perluAlarm({ antre: q(5), lewat: ["a"], now }), false);
  assert.equal(perluAlarm({ antre: q(25), lewat: ["a"], now }), true);
  assert.equal(perluAlarm({ antre: q(25), lewat: [], now }), false);
});

test("petunjuk memuat aturan & keamanan, tanpa alur alat dan catatan perubahan", () => {
  const s = petunjuk(ATURAN, "2026-12-18");
  for (const x of ["2026-12-18", "## Keamanan", "## Yang BUKAN kode", "## Hadiah", "## Format hasil"]) assert.ok(s.includes(x), x);
  for (const x of ["## Alur", "## Catatan perubahan aturan", "deskripsi-ai.mjs ambil"]) assert.ok(!s.includes(x), x);
});

test("dibaca per 10, model & skema benar, hasil game yang tak diminta dibuang", async () => {
  const c = tiruan((x) => { const r = sukses(x); const o = JSON.parse(r.content[1].text); o.hasil.push({ game: "asing", sidik: "x", kode: [], ragu: [], catatan: "" }, { ...o.hasil[0] }); r.content[1].text = JSON.stringify(o); return r; });
  const r = await bacaLewatApi(c, D(23), { aturan: ATURAN, log: () => {} });
  assert.equal(c.dikirim.length, 3);
  assert.equal(c.dikirim[0].model, MODEL);
  assert.deepEqual(c.dikirim[0].output_config.format, { type: "json_schema", schema: SKEMA });
  assert.equal(r.hasil.length, 23);
  assert.deepEqual(r.lewat, []);
  assert.equal(biaya(r).toFixed(4), "0.0030");
});

test("kelompok ditolak/terpotong diulang satu per satu; hanya yang bermasalah yang dilewati", async () => {
  const c = tiruan((x) => (x.some((d) => d.game === "g3") ? { stop_reason: "refusal", stop_details: { category: "general_harms" }, usage: {}, content: [] } : x.some((d) => d.game === "g15") && x.length > 1 ? { ...sukses(x), stop_reason: "max_tokens" } : sukses(x)));
  const r = await bacaLewatApi(c, D(23), { aturan: ATURAN, log: () => {} });
  assert.deepEqual(r.lewat, ["g3"]);
  assert.equal(r.hasil.length, 22);
  // Sidik tak cocok = hasil tertukar → dibuang, tetap di antrean.
  const t = tiruan((x) => { const y = sukses(x); y.content[1].text = y.content[1].text.replace('"s1"', '"salah"'); return y; });
  assert.deepEqual((await bacaLewatApi(t, D(3), { aturan: ATURAN, log: () => {} })).lewat, ["g1"]);
});

test("API putus di tengah: kelompok yang sudah terbaca tetap dikembalikan", async () => {
  const c = tiruan((x) => { if (x.some((d) => d.game === "g12")) throw Object.assign(new Error("529 sibuk"), { status: 529 }); return sukses(x); });
  const r = await bacaLewatApi(c, D(23), { aturan: ATURAN, log: () => {} });
  assert.equal(r.hasil.length, 10);
  assert.equal(r.galat.status, 529);
});

test("deploy hanya bila kode baru mengubah tampilan situs", () => {
  const L = (nasib) => `## x\nDibaca 3 deskripsi · 5 kode · 2 kode baru\n\n**Kode baru putaran ini:**\n- **A** · G — ${nasib}\n\n### G · 1 pemain\nCatatan AI: ejaan lain`;
  assert.equal(ubahSitus(L("TERKONFIRMASI — juga dicatat sumber lain")), false);
  assert.equal(ubahSitus(L("BELUM ADA di sumber lain")), true);
  assert.equal(ubahSitus("Dibaca 1 deskripsi · 0 kode baru"), false);
  assert.deepEqual(bedaKode([{ kode: "A" }, { kode: "B" }], [{ kode: "B" }, { kode: "C" }]), { hilang: ["A"], tambahan: ["C"] });
});
