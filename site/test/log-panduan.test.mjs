import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { catatanAsli, catatanTulis } from "../src/lib/catatan.mjs";
import { gabungRiwayat, kelasGame, riwayatGame } from "../src/lib/halaman-game.mjs";
import { jejakBaru } from "../src/lib/jejak-panduan.mjs";
import { logBaru, logGame, logHalaman, logLengkap, namaBagian, perubahanHapus, susunAcara, tambahAcara, ubahBesar } from "../src/lib/log-panduan.mjs";

const T0 = "2026-12-20T00:00:00Z", T1 = "2026-12-21T10:00:00Z", T2 = "2026-12-22T11:30:00Z";
const b = (nama, en) => ({ nama, id: en, en });
const u = (waktu, nama, isi = "Isi.") => ({ waktu, kode: [], id: [nama, isi], en: [nama, isi] });
const buat = (diperbarui, baris, { angka = [], update = [u(T0, "Awal")], ...lain } = {}) => ({ diperbarui, halaman: {}, update, angka: [{ judul: { id: "Statistik", en: "Stats" }, ket: { id: "k", en: "k" }, baris }, ...angka], ...lain });
const jalan = (lama, c, otomatis = [], bot = [], kini = T2) => ({ jejak: jejakBaru(lama?.jejak ?? null, c), log: logBaru(lama?.log ?? null, { c, jejak: lama?.jejak ?? null, riwayat: gabungRiwayat(c, otomatis, Date.parse(kini)), bot, kini }) });

test("log: halaman baru tak punya riwayat, editan berikutnya mencatat bagian yang ditambah dan diubah", () => {
  const awal = jalan(null, buat(T0, [b("A", "Satu."), b("B", "Dua.")]));
  assert.deepEqual([awal.log.t, awal.log.a], ["2026-12-20T00:00Z", []]);
  const c1 = buat(T1, [b("A", "Satu lagi."), b("B", "Dua."), b("C", "Tiga.")], { update: [u(T1, "Patch"), u(T0, "Awal")], angka: [{ judul: { id: "Bos", en: "Bosses" }, ket: { id: "k", en: "k" }, baris: [b("X", "x")] }] });
  const h = [{ w: "2026-12-21T10:00Z", h: { panduan: [["~", "Statistik", "Stats", [["~", "A", "A"], ["+", "C", "C"]]], ["+", "Bos", "Bosses"]], update: [["+", "Patch", "Patch"]] } }];
  // Sudah tampil sebelum bot mencatatnya, dan sama sesudahnya.
  assert.deepEqual(logGame("x", c1, gabungRiwayat(c1, []), { log: awal.log, jejak: awal.jejak }).acara, h);
  const satu = jalan(awal, c1);
  assert.deepEqual(satu.log.a, h);
  assert.deepEqual(logGame("x", c1, gabungRiwayat(c1, []), { log: satu.log, jejak: satu.jejak }).acara, h);
  assert.deepEqual(jalan(satu, c1).log, satu.log); // dijalankan lagi tanpa editan: tak berubah
});

test("log: merapikan tanpa menaikkan `diperbarui` dan bagian halaman kode tak dicatat", () => {
  const awal = jalan(null, buat(T0, [b("A", "Satu.")]));
  assert.deepEqual(jalan(awal, buat(T0, [b("A", "Satu, ditulis ulang.")], { update: [u(T0, "Awal", "Lain.")] })).log.a, []);
  assert.deepEqual(susunAcara(T1, [{ j: "+", hal: "kode", bagian: ["a", "a"], baris: null }]).h, {});
});

test("log: ringkasan otomatis dan perubahan bot masuk sekali, dengan jam pencatatannya", () => {
  const c = buat(T0, [b("A", "Satu.")]), auto = [{ waktu: T1, jenis: "update", judul: { id: "Baru", en: "New" }, isi: { id: "i", en: "i" } }], bot = [{ id: "z", game: "x", status: "tayang", jenis: "berubah", kunci: ["baris", "Stats", "A"], baru: {} }];
  const satu = jalan(jalan(null, c), c, auto, bot);
  assert.deepEqual(satu.log.a, [{ w: "2026-12-22T11:30Z", h: { update: [["+", "Baru", "New"]], panduan: [["~", "Statistik", "Stats", [["~", "A", "A"]]]] } }]);
  assert.deepEqual(jalan(satu, c, auto, bot, "2026-12-23T00:00:00Z").log, satu.log);
});

test("log: semua perubahan disimpan, menit yang sama digabung, dan penjelasannya ikut di halaman yang disebut", () => {
  let a = [];
  for (let i = 0; i < 50; i++) a = tambahAcara(a, susunAcara(Date.parse(T0) + i * 36e5, [{ j: "~", hal: "panduan", bagian: [`S${i}`, `S${i}`], baris: null }]));
  assert.equal(a.length, 50);
  assert.equal(a[0].h.panduan[0][1], "S49");
  assert.equal(tambahAcara(a, susunAcara(a[0].w, [{ j: "+", hal: "boss", bagian: ["B", "B"], baris: null }])).length, 50);
  const revisi = [{ waktu: a[0].w, di: ["panduan"], id: "Dibetulkan.", en: "Corrected." }], log = { acara: a, revisi };
  assert.equal(logHalaman(log, "panduan", "en")[0].ket, "Corrected.");
  assert.deepEqual(logHalaman(log, "update", "en"), []);
});

test("log: yang dihapus tercatat, yang pindah atau ganti judul tidak", () => {
  const bos = { judul: { id: "Bos", en: "Bosses" }, ket: { id: "Semua bos.", en: "Every boss." }, baris: [b("X", "xx"), b("Y", "yy")] };
  const awal = jalan(null, buat(T0, [b("A", "Satu."), b("B", "Dua.")], { angka: [bos] }));
  const hapus = jalan(awal, buat(T1, [b("A", "Satu.")]));
  assert.deepEqual(hapus.log.a, [{ w: "2026-12-21T10:00Z", h: { panduan: [["~", "Statistik", "Stats", [["-", "B", "B"]]], ["-", "Bos", "Bosses"]] } }]);
  assert.deepEqual(jalan(hapus, buat(T1, [b("A", "Satu.")])).log, hapus.log); // sekali saja
  const ganti = jalan(awal, buat(T1, [b("A", "Satu."), b("B", "Dua.")], { angka: [{ ...bos, judul: { id: "Boss", en: "All bosses" } }] }));
  assert.ok(!JSON.stringify(ganti.log.a).includes('"-"'), JSON.stringify(ganti.log.a));
  // Masuk arsip event (`selesai`) bukan penghapusan, dan log lama tanpa nama tidak menebak.
  const arsip = jalan(awal, buat(T1, [b("A", "Satu."), b("B", "Dua.")], { angka: [{ ...bos, selesai: T0 }] }));
  assert.deepEqual(arsip.log.a, []);
  assert.deepEqual(perubahanHapus(undefined, awal.jejak, buat(T1, [])), []);
  assert.equal(ubahBesar({ acara: hapus.log.a, terbit: null }) ?? null, null);
  assert.equal(namaBagian(buat(T0, [b("A", "Satu.")])).length, 1);
  const semua = logLengkap({ acara: hapus.log.a, revisi: [{ waktu: T2, di: ["panduan"], id: "Ditulis ulang.", en: "Rewritten." }] }, "en");
  assert.deepEqual(semua.map((x) => [x.w, x.ket.length, x.isi.length]), [["2026-12-22T11:30Z", 1, 0], ["2026-12-21T10:00Z", 0, 1]]);
});

test("data asli: tiap game berpanduan punya log, jamnya tak di masa depan, dan penjelasannya cocok dengan halaman & editannya", async () => {
  const game = JSON.parse(readFileSync(new URL("../../worker/data/log-panduan.json", import.meta.url), "utf8")).game;
  assert.ok(Object.values(game).reduce((n, g) => n + g.a.length, 0) > 200);
  for (const [id, c] of catatanTulis()) {
    for (const x of game[id]?.a ?? []) assert.ok(Date.parse(x.w) < Date.now() + 36e5, `${id} ${x.w}`);
    if (!c.revisi) continue;
    const hal = ["panduan", "update", "event", "karakter", "hero", ...kelasGame(c).map((a) => a.kelas.slug)], log = logGame(id, catatanAsli(id), await riwayatGame(id));
    for (const r of c.revisi) {
      assert.ok(Date.parse(r.waktu) <= Date.parse(c.diperbarui) && r.id.length <= 260 && r.en.length <= 260, `${id} ${r.waktu}`);
      for (const h of r.di) assert.ok(hal.includes(h) && logHalaman(log, h, "id").some((x) => x.ket === r.id && x.isi.length), `${id} ${h}: penjelasan tanpa perubahan di halaman itu`);
    }
  }
});

test("log tampil di halaman Panduan, Update, dan per topik, tertutup, dan dicatat tiap jam", () => {
  const baca = (f) => readFileSync(new URL(`../src/components/${f}.astro`, import.meta.url), "utf8");
  assert.match(baca("HalamanGame"), /<RiwayatUbah [^>]*hal=\{sub\}/);
  assert.match(baca("HalamanKelas"), /<RiwayatUbah [^>]*hal=\{slug\}/);
  assert.match(baca("RiwayatUbah"), /<details class="ru">/);
  assert.match(readFileSync(new URL("../../worker/jejak-panduan.mjs", import.meta.url), "utf8"), /log-panduan\.json/);
  // Yang lama ada di halaman riwayat lengkap: ditautkan dari tiap halaman, tak diindeks, dan tak masuk sitemap.
  assert.match(baca("RiwayatUbah"), /href=\{logPaths\(dasar\)\[lang\]\}/);
  assert.match(baca("HalamanLog"), /<Base [^>]*noindex>/);
  assert.doesNotMatch(readFileSync(new URL("../src/lib/sitemap.mjs", import.meta.url), "utf8"), /logPaths|changelog/);
  for (const x of ["roblox", "game"]) assert.match(readFileSync(new URL(`../src/pages/[lang]/${x}/[game]/[sub].astro`, import.meta.url), "utf8"), /"log"\]\.map[\s\S]*<HalamanLog /);
});

test("perubahan besar: halaman topik baru atau sedikitnya 10 bagian ditambah; baris lama yang disesuaikan, tambahan kecil, dan entri Update tidak", () => {
  const baris = (n, t = "+") => Array.from({ length: n }, (_, i) => [t, `B${i}`, `B${i}`]);
  const a = (w, h) => ({ w, h }), kecil = a("2026-12-27T00:00Z", { panduan: [["~", "S", "S", baris(9)]], update: Array.from({ length: 12 }, (_, i) => ["+", `U${i}`, `U${i}`]) });
  const log = (...acara) => ({ terbit: "2026-12-20T00:00Z", acara });
  assert.equal(ubahBesar(log()), "2026-12-20T00:00Z");
  assert.equal(ubahBesar(log(kecil)), "2026-12-20T00:00Z");
  assert.equal(ubahBesar(log(kecil, a("2026-12-26T00:00Z", { panduan: [["~", "S", "S", baris(8)], ["+", "T", "T"]], raids: [["~", "R", "R", baris(1)]] }))), "2026-12-26T00:00Z");
  assert.equal(ubahBesar(log(a("2026-12-26T00:00Z", { panduan: [["~", "S", "S", [...baris(30, "~"), ...baris(8)]], ["~", "T", "T"], ["+", "U", "U"]] }))), "2026-12-20T00:00Z", "angka lama yang disesuaikan sesudah patch");
  assert.equal(ubahBesar(log(a("2026-12-25T00:00Z", { raids: [["+", "Raids", "Raids"]] }))), "2026-12-25T00:00Z", "halaman topik baru");
  assert.equal(ubahBesar(log(a("2026-12-25T00:00Z", { event: [["+", "E", "E"]], panduan: [["+", "P", "P"]] }))), "2026-12-20T00:00Z", "satu bagian baru saja belum besar");
});
