// Alarm "kode perlu dicek manual" (src/alarm-kode-discord.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { perluCek, isiIssue, rencanaCekKode, penanda } from "../src/alarm-kode-discord.mjs";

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
