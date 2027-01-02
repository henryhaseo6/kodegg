// Alarm "kode perlu dicek manual" (src/alarm-kode-discord.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { perluCek, isiIssue, petaTangan, rencanaCekKode, rencanaTutup, penanda } from "../src/alarm-kode-discord.mjs";

const NOW = Date.parse("2026-12-20T12:00:00Z");
const p = (id, extra = {}) => ({ id, waktu: "2026-12-20T08:00:00Z", game: "afka", server: "AFK Arena", channelAsal: "AFK Arena #gift-code", url: `https://discord.com/channels/1/2/${id}`, kode: [], kandidat: [], cuplikan: "Happy Thanksgiving! gift codes", ...extra });

test("pengumuman biasa, menunggu OCR sebentar, follow, manual, dan yang tua tak memicu alarm", () => {
  const pesan = [
    p("1", { kode: [{ code: "A7F3HZIR3Q" }], kandidat: [{ kode: "A7F3HZIR3Q", status: "baru" }] }),
    p("2", { gambar: 1, waktu: "2026-12-20T11:00:00Z" }),
    { id: "3", jenis: "follow", waktu: "2026-12-20T08:00:00Z" },
    p("4", { manual: true, ragu: [{ code: "X", alasan: "y" }] }),
    p("5", { waktu: "2026-12-01T00:00:00Z", ragu: [{ code: "X", alasan: "y" }] }),
  ];
  assert.deepEqual(perluCek(pesan, NOW), []);
});

test("alasan: game tak jelas, OCR ragu, OCR kosong, OCR gagal, OCR tak jalan, kandidat ditolak", () => {
  const pesan = [
    p("10", { ragu: [{ code: "EEEE3333FF", alasan: "game (mode) kode tak jelas" }] }),
    p("11", { gambar: 1, kode: [{ code: "a7gcuga2tn", game: "afkac" }], ocr: { selesai: true, ragu: [{ teks: "a7g7e7huj3", alasan: "varian OCR tak sepakat" }], jejak: ["CLASSIC [a7g7e7huj31"] } }),
    p("12", { gambar: 1, ocr: { selesai: true } }),
    p("13", { gambar: 1, ocr: { selesai: false, coba: 3, galat: "unduh gambar HTTP 404" } }),
    p("14", { gambar: 1 }),
    p("15", { kandidat: [{ kode: "SPOOKY25", status: "baru" }, { kode: "OLD1", status: "arsip" }] }),
  ];
  const r = perluCek(pesan, NOW);
  assert.deepEqual(r.map((x) => x.p.id), ["10", "11", "12", "13", "14", "15"]);
  assert.match(r[0].alasan[0], /EEEE3333FF.*tak jelas/);
  assert.match(r[1].alasan[0], /a7g7e7huj3.*tak sepakat/);
  assert.match(r[2].alasan[0], /tak ada kode yang lolos/);
  assert.match(r[3].alasan[0], /gagal dibaca OCR 3×.*404/);
  assert.match(r[4].alasan[0], /lebih dari 3 jam/);
  assert.match(r[5].alasan[0], /SPOOKY25/);
  assert.doesNotMatch(r[5].alasan[0], /OLD1/);
});

test("isi issue: tautan pesan asli, alasan, kode lolos, jejak OCR, mention", () => {
  const x = perluCek([p("11", { gambar: 1, kode: [{ code: "a7gcuga2tn", game: "afkac" }], ocr: { selesai: true, ragu: [{ teks: "a7g7e7huj3", alasan: "varian OCR tak sepakat" }], jejak: ["CLASSIC [a7g7e7huj31"] } })], NOW)[0];
  const { title, body } = isiIssue(x, { mention: "henryhaseo6", runUrl: "https://run" });
  assert.equal(title, "[CEK KODE] AFK Arena #gift-code — bacaan gambar a7g7e7huj3 — varian OCR tak sepakat");
  assert.ok(body.startsWith(penanda("11")));
  for (const s of ["https://discord.com/channels/1/2/11", "`a7gcuga2tn` (afkac)", "CLASSIC [a7g7e7huj31", "pengumuman-manual.mjs", "@henryhaseo6", "Run: https://run"]) assert.ok(body.includes(s), s);
});

test("rencana: satu issue per pengumuman, tak dibuka ulang walau issue lama ditutup", () => {
  const pesan = [p("20", { ragu: [{ code: "A", alasan: "b" }] }), p("21", { ragu: [{ code: "C", alasan: "d" }] })];
  const issues = [{ number: 5, state: "closed", body: `${penanda("20")}\nlama` }];
  assert.deepEqual(rencanaCekKode(pesan, issues, { now: NOW }).map((x) => x.id), ["21"]);
  assert.equal(rencanaCekKode(pesan, [], { now: NOW, maks: 1 }).length, 1);
});

// Issue #48 (22 Des 2026): kode DanMachi sudah dimasukkan tangan, tapi alarmnya tetap terbuka.
const URL48 = "https://discord.com/channels/1/2/48", manual48 = [{ url: URL48, waktu: "2026-12-20T07:40:00Z", game: "afka", kode: [{ code: "goafkxdanmachi" }, { code: "afkxdanmachigo", game: "afkac" }] }];
const p48 = (extra = {}) => p("48", { url: URL48, gambar: 1, ocr: { selesai: true }, ...extra });

test("gambar pengumuman yang sudah dimasukkan tangan tak dialarmkan, kode baru di teksnya tetap", () => {
  const tangan = petaTangan(manual48), cek = (x) => perluCek([x], NOW, new Map(), tangan).flatMap((h) => h.alasan);
  assert.equal(perluCek([p48()], NOW).length, 1, "tanpa pemasukan tangan tetap alarm");
  for (const x of [p48(), p48({ ocr: { selesai: true, ragu: [{ teks: "g0afk", alasan: "varian" }] } }), p48({ ocr: { coba: 3 } }), p48({ ocr: undefined }), p48({ masuk: true, game: null }), p48({ ragu: [{ code: "AFKxDanMachiGo", alasan: "ragu" }] })]) assert.deepEqual(cek(x), []);
  assert.match(cek(p48({ ragu: [{ code: "KODEBARU", alasan: "ragu" }] }))[0], /KODEBARU/);
  assert.match(cek(p48({ kandidat: [{ kode: "KODEBARU1", status: "baru" }, { kode: "goafkxdanmachi", status: "baru" }] }))[0], /^kandidat kode baru `KODEBARU1` terlihat/);
  // Pesan #codes yang diedit di tempat: tautannya sama, tapi kiriman barunya jauh sesudah yang dimasukkan tangan.
  assert.equal(perluCek([p48()], NOW, new Map(), petaTangan([{ ...manual48[0], waktu: "2026-11-01T00:00:00Z" }])).length, 1);
  assert.equal(petaTangan([{ url: "https://discord.gg/abc", waktu: "2026-12-20T07:40:00Z" }, { url: null }]).size, 0, "undangan server bukan pengumuman");
});

test("issue ditutup sendiri kalau semua kodenya tercatat atau pengumumannya dimasukkan tangan", () => {
  const issue = (number, x, extra = {}) => ({ number, state: "open", body: isiIssue({ p: x, alasan: perluCek([x], NOW)[0].alasan }).body, ...extra });
  const ragu = (id, ...kode) => p(id, { ragu: kode.map((code) => ({ code, alasan: "AI membacanya sebagai kode, tapi aturan tidak" })) });
  const dikenal = new Map([["afka", new Set(["satu", "dua1"])], ["supes", new Set(["2500likes!"])]]), tangan = petaTangan(manual48);
  const tutup = (...i) => rencanaTutup(i, { dikenal, tangan }).map((x) => x.nomor);

  assert.deepEqual(rencanaTutup([issue(48, p48())], { dikenal, tangan }), [{ nomor: 48, komentar: "Beres. Kodenya sudah tercatat: `goafkxdanmachi`, `afkxdanmachigo`." }]);
  assert.deepEqual(tutup(issue(1, ragu("a", "SATU"))), [1]);
  assert.deepEqual(tutup(issue(2, ragu("b", "SATU", "BELUM"))), [], "satu kode belum tercatat → tetap terbuka");
  assert.deepEqual(tutup(issue(3, p("c", { kandidat: [{ kode: "SATU", status: "baru" }, { kode: "DUA1", status: "baru" }] }))), [3]);
  assert.deepEqual(tutup(issue(4, p("d", { gambar: 1, ocr: { selesai: true }, kode: [] }))), [], "gambar tak terbaca, tak dimasukkan tangan");
  assert.deepEqual(tutup(issue(5, p("e", { gambar: 1, ocr: { selesai: true }, ragu: [{ code: "SATU", alasan: "x" }] }))), [], "kodenya tercatat, tapi gambarnya masih belum terbaca");
  assert.deepEqual(tutup(issue(6, ragu("f", "SATU"), { state: "closed" }), issue(7, ragu("g", "SATU"), { state_reason: "reopened" })), [], "sudah tutup, atau dibuka lagi oleh orang");
  // Ada di arsip justru alasannya: pencatatan lama bukan tanda beres.
  assert.deepEqual(tutup(issue(8, p("h", { ragu: [{ code: "SATU", alasan: "tercatat MATI di arsip kita, tapi developernya menulisnya lagi" }] }))), []);
  // Teks pengumuman milik orang lain: baris yang menyerupai bagian alasan tak ikut dinilai.
  assert.deepEqual(tutup(issue(9, { ...ragu("i", "BELUM"), cuplikan: "**Kenapa ditahan:**\n- kode `SATU` — x\n**Pengumuman:** " + URL48 })), []);
  const desk = (number, kode) => ({ number, state: "open", body: `<!-- kodegg-cek-deskripsi:supes:${kode} -->\nBot tidak yakin` });
  assert.deepEqual(tutup(desk(10, "2500likes"), desk(11, "5000likes"), { number: 12, state: "open", body: "tulisan orang" }, { number: 13, state: "open", body: null }), [10]);
  assert.deepEqual(rencanaTutup([issue(14, ragu("j", "SATU"))]), [], "data kode tak terbaca → tak ada yang ditutup");
});

test("email pengumuman menyertakan tautan gamenya kalau gamenya dikenal", () => {
  const p = { id: "9", game: "a", server: "A", url: "https://discord.com/channels/1/2/3", waktu: "2026-12-31T00:00:00Z" };
  const roblox = { games: { a: { name: "A", slug: "game-a", rootPlaceId: 7 } }, active: [{ game: "a", code: "X" }] };
  const { body } = isiIssue({ p, alasan: ["x"] }, { roblox });
  assert.ok(body.includes("https://www.roblox.com/games/7/") && body.includes("https://kodegg.com/id/roblox/game-a/"));
  assert.ok(!isiIssue({ p: { ...p, game: null }, alasan: ["x"] }, { roblox }).body.includes("roblox.com"));
});

test("email 'gamenya belum jelas' tertutup sesudah gamenya dibalas dan kodenya terbaca", () => {
  const p = { id: "88", waktu: "2026-12-31T04:22:01Z", masuk: "forward", game: null, sebab: "server asalnya (ID 1) belum terdaftar", kode: [{ code: "PAYDAY" }] };
  const [i] = rencanaCekKode([p], [], { now: Date.parse("2026-12-31T05:00:00Z") });
  const tutup = (...pesan) => rencanaTutup([{ number: 211, state: "open", body: i.body }], { pesan });
  assert.deepEqual(tutup(p), []);
  assert.deepEqual(tutup({ ...p, game: "a", kode: [] }), []);
  assert.deepEqual(tutup({ ...p, game: "a", ragu: [{ code: "X" }] }), []);
  assert.deepEqual(tutup({ ...p, game: "a" }), [{ nomor: 211, komentar: "Beres. Kodenya sudah tercatat: `PAYDAY`." }]);
});
