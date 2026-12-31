// Database deskripsi Roblox (src/deskripsi-db.mjs) + antrean & pagar hasil AI
// (src/deskripsi-kode.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { catatVersi, sidik, susunTerkini, simpanDeskripsi, bacaTerkini } from "../src/deskripsi-db.mjs";
import { munculUtuh, antrean, bagian, terapkanHasil, susunKodeAi, kunciKode, golongkanKode, bedaBaris, kodeMirip, kodeSepola, kodeTarget, perbaikiRagu } from "../src/deskripsi-kode.mjs";

const T1 = "2026-12-15T10:00:00.000Z";
const T2 = "2026-12-15T11:00:00.000Z";

test("catatVersi: potret pertama mencatat semua game sebagai versi baru", () => {
  const r = catatVersi({ sekarang: new Map([["a", "halo"], ["b", ""]]), terkini: {}, now: T1 });
  assert.equal(r.versiBaru.length, 2);
  assert.deepEqual(r.terkini.a, { teks: "halo", sidik: sidik("halo"), sejak: T1, awal: true });
  assert.equal(r.versiBaru[0].sidikLama, null);
});

test("catatVersi: yang tak berubah tak dicatat ulang, yang berubah dapat versi baru", () => {
  const awal = catatVersi({ sekarang: new Map([["a", "halo"], ["b", "x"]]), terkini: {}, now: T1 }).terkini;
  const r = catatVersi({ sekarang: new Map([["a", "halo"], ["b", "CODES: XMAS2026"]]), terkini: awal, now: T2 });
  assert.equal(r.versiBaru.length, 1);
  assert.equal(r.versiBaru[0].game, "b");
  assert.equal(r.versiBaru[0].sidikLama, sidik("x"));
  assert.equal(r.terkini.a.sejak, T1, "versi lama tetap dengan waktunya sendiri");
  assert.equal(r.terkini.b.sejak, T2);
  assert.equal(r.terkini.b.awal, undefined, "versi berikutnya bukan potret pertama lagi");
});

test("catatVersi: game yang tak terambil run ini dibiarkan, bukan dianggap kosong", () => {
  const awal = catatVersi({ sekarang: new Map([["a", "halo"]]), terkini: {}, now: T1 }).terkini;
  const r = catatVersi({ sekarang: new Map(), terkini: awal, now: T2 });
  assert.equal(r.versiBaru.length, 0);
  assert.equal(r.terkini.a.teks, "halo");
});

test("simpanDeskripsi: tulis terkini.json + riwayat bulanan, diam kalau tak ada perubahan", async () => {
  const dir = mkdtempSync(join(tmpdir(), "kg-desk-"));
  const r1 = await simpanDeskripsi(dir, new Map([["a", "satu"], ["b", "dua"]]), T1);
  assert.deepEqual([r1.awal, r1.baru, r1.berubah], [true, 2, 0]);
  const r2 = await simpanDeskripsi(dir, new Map([["a", "satu"], ["b", "dua!"]]), T2);
  assert.deepEqual([r2.awal, r2.baru, r2.berubah], [false, 0, 1]);
  const r3 = await simpanDeskripsi(dir, new Map([["a", "satu"]]), "2026-12-15T12:00:00.000Z");
  assert.equal(r3.versiBaru.length, 0);
  const t = await bacaTerkini(dir);
  assert.equal(t.b.teks, "dua!");
  const riw = readFileSync(join(dir, "roblox-deskripsi", "riwayat-2026-12.jsonl"), "utf8").trim().split("\n").map((l) => JSON.parse(l));
  assert.equal(riw.length, 3);
  assert.deepEqual(readdirSync(join(dir, "roblox-deskripsi")).sort(), ["riwayat-2026-12.jsonl", "terkini.json"]);
  // satu game per baris
  assert.equal(susunTerkini(t).split("\n").length, 5);
});

test("munculUtuh: persis & dengan batas kata", () => {
  const teks = 'Use code "ITGIRL" for 250 diamonds! NEW CODE: !50KLIKESFINALLY · WinterUpdate26';
  assert.equal(munculUtuh(teks, "ITGIRL"), true);
  assert.equal(munculUtuh(teks, "GIRL"), false, "potongan kata lain bukan kode");
  assert.equal(munculUtuh(teks, "itgirl"), false, "huruf besar/kecil harus sama");
  assert.equal(munculUtuh(teks, "!50KLIKESFINALLY"), true);
  assert.equal(munculUtuh(teks, "50KLIKESFINALLY"), true);
  assert.equal(munculUtuh(teks, "WinterUpdate2"), false);
});

test("antrean: hanya versi yang belum dibaca, terbaru dulu; bagian membagi rata", () => {
  const terkini = {
    a: { teks: "x", sidik: "s1", sejak: T1 },
    b: { teks: "y", sidik: "s2", sejak: T2 },
    c: { teks: "z", sidik: "s3", sejak: T1 },
  };
  const q = antrean(terkini, { hasil: { c: { sidik: "s3" }, a: { sidik: "lama" } } });
  assert.deepEqual(q.map((x) => x.game), ["b", "a"]);
  assert.deepEqual(bagian([1, 2, 3, 4, 5], 2, 2), [4, 5]);
  assert.deepEqual(bagian([1, 2, 3], 1, 1), [1, 2, 3]);
});

test("terapkanHasil: tolak kode karangan, lewati versi basi, catat yang kosong", () => {
  const terkini = {
    a: { teks: '🎟️ CODES: XMAS2026, HOHOHO ⏎ NEW CODE AT 10K LIKES', sidik: "s1", sejak: T2 },
    b: { teks: "Like the game!", sidik: "s2", sejak: T2 },
    c: { teks: "CODES: OLD", sidik: "baru", sejak: T2 },
  };
  const r = terapkanHasil({
    masukan: [
      // Pagar tak menilai MAKNA (itu tugas AI — "10K" di sini target like):
      // ia hanya memastikan tiap kode ada persis di teks.
      { game: "a", sidik: "s1", kode: ["XMAS2026", "HOHOHO", "Xmas2026", "NEWUPDT"], ragu: ["10K", "XMAS2026"] },
      { game: "b", sidik: "s2", kode: [] },
      { game: "c", sidik: "lama", kode: ["OLD"] },
      { game: "zz", sidik: "x", kode: ["A"] },
    ],
    terkini,
    now: T2,
    oleh: "uji",
  });
  assert.deepEqual(r.kodeAi.hasil.a.kode.map((x) => x.kode), ["XMAS2026", "HOHOHO"]);
  assert.ok(r.ditolak.some((t) => t.kode === "Xmas2026"), "beda huruf besar/kecil = tak muncul persis");
  assert.deepEqual(r.kodeAi.hasil.a.ragu, ["10K"]);
  assert.deepEqual(r.kodeAi.hasil.b.kode, [], "deskripsi tanpa kode tetap tercatat sudah dibaca");
  assert.equal(r.kodeAi.hasil.c, undefined, "versi basi tak disimpan");
  assert.equal(r.dilewati.length, 2);
  assert.equal(antrean(terkini, r.kodeAi).map((x) => x.game).join(), "c");
});

test("terapkanHasil: kode berbentuk tak biasa diterima asal persis ada di teks (kasus nyata 15 Des)", () => {
  const terkini = {
    "squid-game-x": { teks: '🌟NEW CODE🌟\n"$1.2M"\nNext big code at 1.4M likes! 👍', sidik: "a", sejak: T2 },
    "yba-nu": { teks: "⭐Active Codes:\ngiftfromtourr -> Expiration Date: Never\nYBA:NU -> Expiration Date: Never", sidik: "b", sejak: T2 },
    "cars-overboard": { teks: "CODES: \n10,000LIKES\n15,000LIKES", sidik: "c", sejak: T2 },
    "aura-x": { teks: 'This is AURA X.\nUse "X" to get X Chat Title', sidik: "d", sejak: T2 },
  };
  const r = terapkanHasil({
    masukan: [
      { game: "squid-game-x", sidik: "a", kode: ["$1.2M"] },
      { game: "yba-nu", sidik: "b", kode: ["giftfromtourr", "YBA:NU"] },
      { game: "cars-overboard", sidik: "c", kode: ["10,000LIKES", "15,000LIKES"] },
      { game: "aura-x", sidik: "d", kode: ["X", "Y"] },
    ],
    terkini,
    now: T2,
  });
  assert.deepEqual(r.ditolak.map((t) => t.kode), ["Y"], "hanya kode yang tak ada di teks yang ditolak");
  assert.equal(r.diterima, 6);
  assert.equal(r.temuan.length, 6, "semua kode baru masuk laporan temuan");
});

test("terapkanHasil: hadiah verbatim disimpan, hadiah karangan dibuang (kodenya tetap)", () => {
  const terkini = {
    a: { teks: 'Use "X" to get X Chat Title\nWINTERCUP - 3 Rewinds +\n1 Extra Chance\nUse code "RELEASE" for 100 free trophies!', sidik: "s", sejak: T2 },
  };
  const r = terapkanHasil({
    masukan: [{ game: "a", sidik: "s", kode: [
      { kode: "X", hadiah: "X Chat Title" },
      { kode: "WINTERCUP", hadiah: "3 Rewinds + 1 Extra Chance" },
      { kode: "RELEASE", hadiah: "100 trofi gratis" },
    ] }],
    terkini,
    now: T2,
  });
  const k = Object.fromEntries(r.kodeAi.hasil.a.kode.map((x) => [x.kode, x]));
  assert.equal(k.X.hadiah, "X Chat Title");
  assert.equal(k.WINTERCUP.hadiah, "3 Rewinds + 1 Extra Chance", "baris baru di teks disamakan dengan spasi");
  assert.equal(k.RELEASE.hadiah, undefined, "terjemahan bukan verbatim → dibuang");
  assert.equal(r.diterima, 3);
  assert.equal(r.ditolak.filter((t) => t.jenis === "hadiah").length, 1);
});

test("terapkanHasil: temuan hanya kode yang belum ada di baca sebelumnya", () => {
  const terkini = { a: { teks: "CODES: LAMA, BARU", sidik: "s2", sejak: T2 } };
  const kodeAi = { hasil: { a: { sidik: "s1", kode: [{ kode: "LAMA", sejak: T1 }] } } };
  const r = terapkanHasil({ masukan: [{ game: "a", sidik: "s2", kode: ["LAMA", "BARU"] }], terkini, kodeAi, now: T2 });
  assert.deepEqual(r.temuan, [{ game: "a", kode: "BARU" }]);
});

test("terapkanHasil: kode di potret pertama deskripsi sebuah game tak diketahui umurnya (tanpa BARU & video)", () => {
  const jalan = (awal) => terapkanHasil({ masukan: [{ game: "g", sidik: "s1", kode: [{ kode: "PRESENT", hadiah: "" }], ragu: [], catatan: "" }], terkini: { g: { teks: "Use code PRESENT", sidik: "s1", sejak: T1, ...(awal ? { awal: true } : {}) } }, now: T2 }).kodeAi.hasil.g.kode[0];
  assert.deepEqual([jalan(true).sejak, jalan(true).sebelum, jalan(false).sebelum], [T1, true, undefined]);
});

test("terapkanHasil: tanggal 'sejak' dibawa dari baca sebelumnya & dari arsip probe", () => {
  const terkini = { a: { teks: "CODES: LAMA, BARU, AWAL", sidik: "s2", sejak: T2 } };
  const kodeAi = { hasil: { a: { sidik: "s1", kode: [{ kode: "LAMA", sejak: "2026-12-01T00:00:00.000Z" }] } } };
  const probe = { _mulai: Date.parse("2026-08-06T06:27:27.571Z"), a: { awal: { pertama: 1, awal: true }, baru: { pertama: Date.parse("2026-12-10T00:00:00.000Z") } } };
  const r = terapkanHasil({ masukan: [{ game: "a", sidik: "s2", kode: ["LAMA", "BARU", "AWAL"] }], terkini, kodeAi, probe, now: T2 });
  const k = Object.fromEntries(r.kodeAi.hasil.a.kode.map((x) => [x.kode, x]));
  assert.equal(k.LAMA.sejak, "2026-12-01T00:00:00.000Z");
  assert.equal(k.BARU.sejak, "2026-12-10T00:00:00.000Z");
  assert.equal(k.AWAL.sejak, "2026-08-06T06:27:27.571Z");
  assert.equal(k.AWAL.sebelum, true);
  assert.match(susunKodeAi(r.kodeAi), /^\{"v":1,"hasil":\{\n"a":/);
});

test("kunciKode: varian tanda baca/huruf besar dianggap kode yang sama (kasus nyata 15 Des)", () => {
  assert.equal(kunciKode("GRAILWAR!"), kunciKode("GRAILWAR"));
  assert.equal(kunciKode("10,000LIKES"), kunciKode("10000LIKES"));
  assert.equal(kunciKode("YBA:NU"), kunciKode("ybanu"));
  assert.notEqual(kunciKode("UPDATE4.5"), kunciKode("UPDATE4"));
  assert.notEqual(kunciKode("CCU 777"), kunciKode("CCU"));
  assert.equal(kunciKode("$1.2M"), "12m");
  assert.equal(kunciKode("!!!"), "!!!", "kode tanpa huruf/angka tetap punya kunci");
});

test("golongkanKode: lima kasus nyata 15 Des + beda huruf besar/kecil", () => {
  const j = (k, a, r) => golongkanKode(k, a, r).jenis;
  assert.equal(j("WINTERCUP", ["WINTERCUP"], []), "aktif");
  assert.deepEqual(golongkanKode("GRAILWAR!", ["GRAILWAR"], []), { jenis: "ejaan-aktif", cocok: "GRAILWAR" });
  assert.equal(j("10,000LIKES", ["10000LIKES"], []), "ejaan-aktif");
  assert.equal(j("Farm", ["FARM"], []), "ejaan-aktif", "beda huruf besar/kecil = ejaan lain, bukan dibuang");
  assert.equal(j("Farm", [], ["FARM"]), "arsip", "kode yang sama sudah mati");
  assert.equal(j("YBA:NU", [], ["ybanu"]), "ejaan-arsip");
  assert.equal(j("$1.2M", ["UPDATE1"], ["1.2M?"]), "ejaan-arsip");
  assert.equal(j("UPDATE4.5", ["UPDATE4"], []), "baru");
  assert.equal(j("Farm", ["FARM"], ["Farm"]), "ejaan-aktif", "kode aktif menang atas arsip");
});

test("bedaBaris: baris tambah & hapus antar versi (untuk laporan rinci)", () => {
  const r = bedaBaris("Welcome!\nCODES: OLD1\n\nLike the game", "Welcome!\nCODES: XMAS2026\nLike the game\nNew map!");
  assert.deepEqual(r.tambah, ["CODES: XMAS2026", "New map!"]);
  assert.deepEqual(r.hapus, ["CODES: OLD1"]);
});

test("terapkanHasil: rinci membawa kode, hadiah, ragu & catatan AI", () => {
  const terkini = { a: { teks: 'Use "X" to get X Chat Title\nALPHA TESTING', sidik: "s", sejak: T2 } };
  const r = terapkanHasil({ masukan: [{ game: "a", sidik: "s", kode: [{ kode: "X", hadiah: "X Chat Title" }], ragu: ["ALPHA"], catatan: "ALPHA cuma nama mode." }], terkini, now: T2 });
  assert.deepEqual(r.rinci, [{ game: "a", sidik: "s", kode: [{ kode: "X", hadiah: "X Chat Title" }], ragu: ["ALPHA"], catatan: "ALPHA cuma nama mode." }]);
});

test("kodeMirip: singkatan ejaan (Anime Eternal 16 Des) tapi ketat soal angka", () => {
  const aktif = ["Update60Part2", "Update60", "Update59", "Update60P4", "Update60P3", "UPDATE5", "RELEASE"];
  assert.equal(kodeMirip("Update60Part4", aktif), "Update60P4");
  assert.equal(kodeMirip("Update60Part3", aktif), "Update60P3");
  assert.equal(kodeMirip("UPDATE4", aktif), null, "angka beda = kode beda");
  assert.equal(kodeMirip("Update60Part5", aktif), null);
  assert.equal(kodeMirip("REL", aktif), null, "tanpa angka tak pernah dicocokkan");
  assert.equal(kodeMirip("Update60", ["Update60Part2"]), null, "jumlah potongan beda");
  assert.equal(kodeMirip("LIKES10K", ["LIKE10K"]), "LIKE10K");
  assert.equal(kodeMirip("Update60P4", ["update60p4"]), null, "sama persis (beda huruf besar) bukan urusan fungsi ini");
  // Aturan arsip sepi-den (fetch-roblox) bergantung pada dua sifat ini:
  // beda tanda baca saja tak dianggap singkatan, ejaan Den yang mati tak ikut.
  assert.equal(kodeMirip("!MiniLuck", ["MiniLuck"]), null, "beda tanda baca saja bukan singkatan");
  assert.equal(kodeMirip("Update60Part4", ["Update61P4", "Update60"]), null);
});

test("terapkanHasil: kode yang dihapus pengembang disimpan di `hapus`, yang ditulis lagi keluar dari situ", () => {
  const T3 = "2026-12-20T00:00:00.000Z";
  const baca = (kodeAi, teks, kode, sejak) => terapkanHasil({ masukan: [{ game: "a", sidik: sejak, kode }], terkini: { a: { teks, sidik: sejak, sejak } }, kodeAi, now: sejak }).kodeAi;
  const a1 = baca({}, "CODES: COOKIES, UPDATE, TYPO1", ["COOKIES", "UPDATE", "TYPO1"], T1);
  assert.equal(a1.hasil.a.hapus, undefined);
  // COOKIES dihapus; TYPO1 masih tertulis tapi AI menganggapnya bukan kode = koreksi.
  const a2 = baca(a1, "CODES: UPDATE (not TYPO1)", ["UPDATE"], T2);
  assert.deepEqual(a2.hasil.a.hapus, [{ kode: "COOKIES", sejak: T1, dihapus: T2 }]);
  // Versi berikutnya tanpa perubahan → tetap tersimpan, tanggalnya tak bergeser.
  assert.deepEqual(baca(a2, "CODES: UPDATE", ["UPDATE"], T3).hasil.a.hapus, [{ kode: "COOKIES", sejak: T1, dihapus: T2 }]);
  // Ditulis lagi → hidup.
  assert.equal(baca(a2, "CODES: UPDATE, COOKIES", ["UPDATE", "COOKIES"], T3).hasil.a.hapus, undefined);
});

test("kode ragu yang sepola dengan ≥3 kode di deret yang sama diterima (AURA X, 19 Des 2026)", () => {
  const teks = 'This is AURA X.\nUnlock your Aura.\n\nUse "DRAGONSCAN" to get 3 single-use Dragon Radars\nUse "MERRYXMAS" to get 3 Wrapped Gifts!\nUse "X" to get X Chat Title\nUse "TRAININGDAY" to get 2 Training Wraps';
  const tiga = ["DRAGONSCAN", "MERRYXMAS", "TRAININGDAY"];
  assert.deepEqual(kodeSepola(teks, tiga, ["X"]), [{ kode: "X", hadiah: "X Chat Title" }]);
  const terkini = { "aura-x": { teks, sidik: "s", sejak: T2 } };
  const r = terapkanHasil({ masukan: [{ game: "aura-x", sidik: "s", kode: tiga, ragu: ["X"], catatan: "placeholder" }], terkini, now: T2 }).kodeAi.hasil["aura-x"];
  assert.deepEqual([r.kode.map((k) => k.kode), r.kode.at(-1).hadiah, r.ragu, r.catatan], [[...tiga, "X"], "X Chat Title", undefined, undefined]);
  // Yang sudah tersimpan ikut dibetulkan, dengan tanggal pertama kali tertulis.
  const simpan = { hasil: { "aura-x": { sidik: "s", versi: T2, kode: tiga.map((kode) => ({ kode, sejak: T2 })), ragu: ["X"], catatan: "placeholder" } } };
  const p = perbaikiRagu(simpan, terkini, () => "2026-12-15T16:02:52.273Z");
  assert.deepEqual(p.naik, [{ game: "aura-x", kode: "X" }]);
  assert.deepEqual(p.kodeAi.hasil["aura-x"].kode.at(-1), { kode: "X", sejak: "2026-12-15T16:02:52.273Z", hadiah: "X Chat Title" });
  assert.equal(p.kodeAi.hasil["aura-x"].ragu, undefined);
  assert.deepEqual(perbaikiRagu(p.kodeAi, terkini).naik, [], "aman diulang");
});

test("kodeSepola tak menerima kode lama, contoh, atau yang di luar deret", () => {
  const t = 'Use "A1" to get 1 Gem\nUse "B2" to get 2 Gems\nUse "C3" to get 3 Gems';
  const k = ["A1", "B2", "C3"];
  assert.deepEqual(kodeSepola(`${t}\nExpired codes:\nUse "OLD9" to get 9 Gems`, k, ["OLD9"]), [], "judul memutus deret");
  assert.deepEqual(kodeSepola(`${t}\nUse "OLD9" (expired)`, k, ["OLD9"]), []);
  assert.deepEqual(kodeSepola(`${t}\nUse "CODE" to get rewards`, k, ["CODE"]), []);
  assert.deepEqual(kodeSepola(`${t}\nJoin "VIP" to get perks`, k, ["VIP"]), [], "polanya beda");
  assert.deepEqual(kodeSepola('Use "A1" to get 1 Gem\nUse "X" to get X', ["A1"], ["X"]), [], "kurang dari tiga kode");
});

test("SUPES: kode target terakhir yang diragukan AI diterima, kode lama tidak", () => {
  const teks = "New Code @ 7000 LIKES\nLast like goal code: 2500LIKES";
  assert.deepEqual(kodeTarget(teks, ["2500LIKES"]), [{ kode: "2500LIKES", hadiah: "" }]);
  assert.deepEqual(kodeTarget(teks, []), [], "hanya yang memang diragukan AI");
  const terkini = { supes: { teks, sidik: "s", sejak: T2 } };
  const p = perbaikiRagu({ hasil: { supes: { sidik: "s", versi: T2, kode: [], ragu: ["2500LIKES"], catatan: "kode lama" } } }, terkini);
  assert.deepEqual([p.naik, p.kodeAi.hasil.supes.kode, p.kodeAi.hasil.supes.ragu], [[{ game: "supes", kode: "2500LIKES" }], [{ kode: "2500LIKES", sejak: T2 }], undefined]);
  assert.deepEqual(terapkanHasil({ masukan: [{ game: "supes", sidik: "s", kode: [], ragu: ["2500LIKES"] }], terkini, now: T2 }).kodeAi.hasil.supes.kode.map((k) => k.kode), ["2500LIKES"]);
  for (const t of ["Previous like goal code: 2500LIKES", "Last like goal code: 2500LIKES (expired)", "Next like goal: 2500LIKES", "Previous Codes: 2500LIKES"]) assert.deepEqual(kodeTarget(t, ["2500LIKES"]), [], t);
});

test("simpanDeskripsi: nama & placeId calon game ikut tersimpan, juga saat deskripsinya tak berubah", async () => {
  const { mkdtemp } = await import("node:fs/promises"), { tmpdir } = await import("node:os"), { join } = await import("node:path");
  const dir = await mkdtemp(join(tmpdir(), "kgg-asal-")), isi = new Map([["ayam", "CODES: ABC"]]);
  await simpanDeskripsi(dir, isi, T1);
  assert.ok(!("asal" in (await bacaTerkini(dir)).ayam));
  const r = await simpanDeskripsi(dir, isi, T1, [], new Map([["ayam", { nama: "Ayam", placeId: 5 }], ["hilang", { nama: "H", placeId: 6 }]]));
  assert.equal(r.versiBaru.length, 0);
  const t = await bacaTerkini(dir);
  assert.deepEqual(t.ayam.asal, { nama: "Ayam", placeId: 5 });
  assert.deepEqual(Object.keys(t), ["ayam"]);
});
