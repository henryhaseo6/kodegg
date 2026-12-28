import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { catatanTulis, semuaCatatan, tanggalGame } from "../src/lib/catatan.mjs";
import { bagianCatatan, jejakBaru, tanggalBagian } from "../src/lib/jejak-panduan.mjs";
import { perubahanCatatan } from "../src/lib/log-panduan.mjs";

const T0 = "2026-12-20T00:00:00Z", T1 = "2026-12-21T10:00:00Z", T2 = "2026-12-22T11:30:00Z";
const b = (nama, en, lain = {}) => ({ nama, id: en, en, ...lain });
const buat = (diperbarui, baris, ket = "Intro.", angkaLain = []) => ({ diperbarui, halaman: {}, angka: [{ judul: { id: "Stat", en: "Stats" }, ket: { id: ket, en: ket }, baris }, ...angkaLain] });
const lihat = (j, c) => { const t = tanggalBagian(j, c); return [c.angka].flat().map((a) => [t.bagian(a), ...a.baris.map((x) => t.baris(a, x))].map((x) => x && `${x.baru ? "+" : "~"}${x.waktu}`)); };

test("tulisan asli tak bertanggal; hanya baris yang diubah atau ditambah yang mendapat jam editannya", () => {
  const awal = buat(T0, [b("A", "Deals 5 damage."), b("B", "Two."), b("C", "Three.")]), j0 = jejakBaru(null, awal);
  assert.deepEqual(lihat(j0, awal), [[null, null, null, null]]);
  assert.equal(tanggalBagian(j0, awal).ada, false);
  const edit = buat(T1, [b("A", "Deals 6 damage."), b("B", "Two."), b("C", "Three."), b("D", "Four.")]);
  assert.deepEqual(lihat(j0, edit), [[null, `~${T1}`, null, null, `+${T1}`]]); // sudah benar sebelum bot mencatatnya
  const j1 = jejakBaru(j0, edit);
  assert.deepEqual(lihat(j1, edit), lihat(j0, edit));
  assert.deepEqual(jejakBaru(j1, edit), j1); // dijalankan lagi tanpa editan: tak berubah
  const lagi = buat(T2, [b("A", "Deals 6 damage."), b("B", "Two."), b("C", "Three."), b("D", "Four, changed.")]);
  assert.deepEqual(lihat(j1, lagi), [[null, `~${T1}`, null, null, `~${T2}`]]);
});

test("bukan editan: tanda baca, huruf besar, urutan, ganti judul baris, dan merapikan tanpa menaikkan `diperbarui`", () => {
  const j = jejakBaru(null, buat(T0, [b("A", "Costs 1.5K gold, once"), b("B", "Two.")]));
  const sama = (c) => assert.deepEqual(lihat(j, c).flat().filter(Boolean), []);
  sama(buat(T1, [b("B", "Two!"), b("A", "costs 1.5K gold (once).")]));
  sama(buat(T1, [b("Nama baru", "Costs 1.5K gold, once"), b("B", "Two.")]));
  sama(buat(T0, [b("A", "It costs 1.5K gold, only once"), b("B", "Two.")]));
  assert.deepEqual(lihat(j, buat(T1, [b("A", "Costs 15K gold, once"), b("B", "Two.")]))[0][1], `~${T1}`); // titik di dalam angka tetap dihitung
  assert.deepEqual(lihat(j, buat(T1, [b("A", "Costs 1.5K gold, once", { butir: { id: ["x"], en: ["x"] } }), b("B", "Two.")]))[0][1], `~${T1}`);
});

test("bagian baru: satu tanggal di judulnya, barisnya cuma bertanggal kalau berubah sesudahnya", () => {
  const dasar = [b("A", "One.")], baru = (en) => [{ judul: { id: "Boss", en: "Bosses" }, ket: { id: "k", en: "k" }, baris: [b("X", en), b("Y", "Why.")] }];
  const j0 = jejakBaru(null, buat(T0, dasar)), c1 = buat(T1, dasar, "Intro.", baru("Ex."));
  assert.deepEqual(lihat(j0, c1)[1], [`+${T1}`, null, null]);
  const c2 = buat(T2, dasar, "Intro.", baru("Changed text."));
  assert.deepEqual(lihat(jejakBaru(j0, c1), c2)[1], [`+${T1}`, `~${T2}`, null]);
});

test("daftar hero: hero baru dan yang diubah tercatat per generasi, dan jejak lama tak membuat semuanya jadi baru", () => {
  const h = (nama, nilai) => ({ nama, kelas: "I", skill: [["S", [["", "Attack", nilai]]]] }), gen = (n, ...hero) => ({ gen: n, hari: null, hero });
  const c = (diperbarui, ...generasi) => ({ diperbarui, halaman: {}, angka: [], hero: { generasi, epic: [h("E", "+5%")], rare: [] } });
  const lihatHero = (j, x) => perubahanCatatan(j, x).map((y) => `${y.j} ${y.hal} ${y.bagian[1]}: ${y.baris[1]}`);
  const j0 = jejakBaru(null, c(T0, gen(1, h("A", "+10%"), h("B", "+20%"))));
  assert.deepEqual(lihatHero(j0, c(T1, gen(2, h("C", "+30%")), gen(1, h("A", "+15%"), h("B", "+20%")))), ["+ hero Generation 2: C", "~ hero Generation 1: A"]);
  assert.deepEqual(lihatHero({ d: T0, b: {} }, c(T1, gen(1, h("A", "+10%")))), []);
});

test("perubahan bot memakai tanggal pengumumannya, kecuali tulisan tangannya lebih baru", () => {
  const c = buat(T1, [b("A", "New.")]), j = jejakBaru(null, buat(T0, [b("A", "Old text.")])), t = tanggalBagian(j, c), a = c.angka[0];
  assert.equal(t.baris(a, { ...a.baris[0], ubah: { waktu: T2, url: "https://x" } }).sumber.url, "https://x");
  assert.equal(t.baris(a, { ...a.baris[0], ubah: { waktu: T0 } }).waktu, T1);
});

test("data asli: tiap game berpanduan punya jejak, kuncinya unik, dan tak ada tanggal di masa depan", () => {
  const jejak = JSON.parse(readFileSync(new URL("../../worker/data/jejak-panduan.json", import.meta.url), "utf8")).game;
  let n = 0;
  for (const [id, c] of catatanTulis()) {
    const k = bagianCatatan(c).map((x) => x.kunci);
    assert.equal(new Set(k).size, k.length, id);
    for (const v of Object.values(jejak[id]?.b ?? {})) if (v[1]) { n++; assert.ok(Date.parse(v[1]) < Date.now() + 36e5 && ["baru", "ubah"].includes(v[2]), `${id} ${v}`); }
  }
  assert.ok(n > 1000, String(n));
  assert.ok(semuaCatatan().every(([id]) => typeof tanggalGame(id).ada === "boolean"));
});

test("halaman Panduan dan halaman per class menampilkan tanggalnya", () => {
  const baca = (f) => readFileSync(new URL(`../src/components/${f}.astro`, import.meta.url), "utf8");
  assert.ok((baca("HalamanGame").match(/<TanggalBagian /g) ?? []).length >= 9);
  assert.match(baca("HalamanKelas"), /cap=\{cap\.baris\(bagian, x\.b\)\}/);
  assert.match(readFileSync(new URL("../../.github/workflows/update-codes.yml", import.meta.url), "utf8"), /node worker\/jejak-panduan\.mjs[\s\S]*commit-data\.sh data/);
});
