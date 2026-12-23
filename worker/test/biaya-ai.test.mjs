import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { alarmBiaya, awalSiklus, bacaBiaya, batasAi, catatBiaya, gabungBiaya, HARGA, masukSetara, modelBoleh, MURAH, pakai, petunjukTersimpan, usd } from "../src/biaya-ai.mjs";

const T = Date.parse("2026-12-20T09:00:00Z"), S = "claude-sonnet-5-5";
const isi = (h) => ({ v: 1, hari: h });

test("siklus kredit: tanggal 26 ke 25, juga melewati tahun baru", () => {
  assert.equal(awalSiklus(T), "2026-11-26");
  assert.equal(awalSiklus(Date.parse("2026-12-26T00:00:00Z")), "2026-12-26");
  assert.equal(awalSiklus(Date.parse("2027-01-05T00:00:00Z")), "2026-12-26");
  assert.deepEqual(pakai(isi({ "2026-11-25": { a: 50 }, "2026-11-26": { a: 1 }, "2026-12-20": { a: 2, b: 0.5 } }), T), { sejak: "2026-11-26", siklus: 3.5, hari: 2.5 });
});

test("rem: Sonnet → Haiku di 85% atau lonjakan sehari, berhenti di 97%", () => {
  const b = (n, hari = "2026-12-01") => isi({ [hari]: { "x:entri": n } }), o = { now: T, batas: 100 };
  assert.equal(modelBoleh(S, b(84), o), S);
  assert.equal(modelBoleh(S, b(85), o), MURAH);
  assert.equal(modelBoleh(S, b(97), o), null);
  assert.equal(modelBoleh(MURAH, b(97), o), null);
  assert.equal(modelBoleh(S, b(10, "2026-12-20"), o), MURAH, "lonjakan sehari");
  assert.equal(modelBoleh(S, b(200, "2026-11-20"), o), S, "siklus lalu tak dihitung");
  assert.equal(modelBoleh(S, b(90), { now: T, batas: 200 }), S, "batas dinaikkan");
  assert.equal(modelBoleh(S, null, o), S);
});

test("batas dari Variable repo; kosong atau aneh → 100", () => {
  assert.deepEqual(["150", "", undefined, "abc", "-5"].map((x) => batasAi({ BATAS_AI_USD: x })), [150, 100, 100, 100, 100]);
});

test("catat & gabung: dua workflow bersamaan tak saling menimpa, yang tua tak disimpan", () => {
  const d = mkdtempSync(join(tmpdir(), "kodegg-biaya-"));
  catatBiaya(d, "kode", 0.01, { now: T, alur: "A" });
  catatBiaya(d, "kode", 0.02, { now: T, alur: "A" });
  catatBiaya(d, "kode", 0, { now: T, alur: "B" });
  assert.deepEqual(bacaBiaya(d).hari, { "2026-12-20": { "A:kode": 0.03 } });
  catatBiaya(d, "kode", 1, { now: T + 90 * 864e5, alur: "A" });
  assert.equal(Object.keys(bacaBiaya(d).hari).length, 1);
  const g = gabungBiaya(isi({ h1: { "A:kode": 0.03 } }), isi({ h1: { "A:kode": 0.01, "B:entri": 2 }, h0: { "B:entri": 1 } }));
  assert.deepEqual(g.hari, { h0: { "B:entri": 1 }, h1: { "A:kode": 0.03, "B:entri": 2 } });
  assert.deepEqual(gabungBiaya(null, g), g);
});

test("harga: tiap model yang dipakai bot tercatat; model asing menggagalkan, bukan dihitung nol", () => {
  assert.equal(usd(S, 1e6, 1e5), 3);
  assert.throws(() => usd("claude-x", 1, 1), /harga/);
  assert.ok(HARGA[MURAH]);
});

test("email sekali per siklus per tahap", () => {
  const b = isi({ "2026-12-01": { "x:entri": 80, "y:kode": 6 } }), o = { now: T, batas: 100 };
  const a = alarmBiaya(b, [], o);
  assert.match(a.title, /Sonnet diganti Haiku: \$86\.00 dari \$100/);
  assert.match(a.body, /entri: \$80\.00\n- kode: \$6\.00/);
  assert.equal(alarmBiaya(b, [{ body: a.body }], o), null);
  assert.match(alarmBiaya(isi({ "2026-12-01": { "x:entri": 98 } }), [{ body: a.body }], o).title, /dihentikan/);
  assert.equal(alarmBiaya(isi({}), [], o), null);
});

test("cache petunjuk: dibaca 5% harga, ditulis 1,25x (5 menit) atau 2x (1 jam)", () => {
  const S = "claude-sonnet-5-5";
  assert.equal(masukSetara(S, { input_tokens: 3000 }), 3000);
  assert.equal(masukSetara(S, { input_tokens: 3000, cache_creation_input_tokens: 4000, cache_creation: { ephemeral_1h_input_tokens: 4000 }, cache_read_input_tokens: 0 }), 11000);
  assert.equal(masukSetara(S, { input_tokens: 3000, cache_creation_input_tokens: 4000, cache_creation: { ephemeral_5m_input_tokens: 4000, ephemeral_1h_input_tokens: 0 } }), 8000);
  assert.ok(Math.abs(masukSetara(S, { input_tokens: 3000, cache_read_input_tokens: 4000 }) - 3200) < 1e-9);
  assert.ok(Math.abs(usd(S, masukSetara(S, { input_tokens: 0, cache_read_input_tokens: 1e6 }), 0) - 0.1) < 1e-9, "1 juta token dibaca = $0,10");
  assert.equal(masukSetara(S, undefined), 0);
  for (const [m, h] of Object.entries(HARGA)) assert.ok(h.baca > 0 && h.baca < h.masuk, m);
  assert.deepEqual(petunjukTersimpan("abc"), [{ type: "text", text: "abc", cache_control: { type: "ephemeral", ttl: "1h" } }]);
});
