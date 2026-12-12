// Tes waktu event announcement API HoYoverse — lihat src/event-time.mjs.
// Kasus nyata 12 Des 2026: ZZZ "Advanced Bounty: Area Patrol" — API menulis
// jam dalam zona yang berbeda tergantung asal permintaan (UTC+8/+1/−5 terlihat
// bergantian di riwayat commit), dan start_time = waktu tayang pengumuman.

import { test } from "node:test";
import assert from "node:assert/strict";

import { waktuServer, rapikanWaktuEvent, kalibrasiZona } from "../src/event-time.mjs";
import { parsePeriod } from "../src/sources/hoyolab.mjs";

const ZZZ_TEKS =
  '[Event Duration] 2026/12/14 04:00 (server time) - 2026/12/19 03:59 (server time) [Participation Requirements] Proxies can participate after reaching Inter-Knot Lv. 21';

test("waktuServer: jam yang sama dari zona berbeda → instan yang sama", () => {
  const benar = "2026-12-18T19:59:59.000Z"; // 19 Des 03:59:59 UTC+8
  assert.equal(waktuServer("2026-12-19 03:59:59", 8), benar);
  assert.equal(waktuServer("2026-12-18 20:59:59", 1), benar); // jawaban API versi Eropa
  assert.equal(waktuServer("2026-12-18 14:59:59", -5), benar); // jawaban API versi Amerika
  assert.equal(waktuServer("2026-12-19 03:59:59"), benar, "zona tak diketahui → default 8");
  assert.equal(waktuServer(""), null);
});

test("parsePeriod membaca format pengumuman ZZZ (server time menyela) & HSR (ada detik)", () => {
  assert.deepEqual(parsePeriod(ZZZ_TEKS), { start: "2026-12-13T20:00:00.000Z", end: "2026-12-18T19:59:00.000Z" });
  const hsr = parsePeriod("■ Event Period 2026/12/03 12:00:00 - 2026/12/22 15:00:00 (server time)");
  assert.equal(hsr.start, "2026-12-03T04:00:00.000Z");
  assert.equal(hsr.end, "2026-12-22T07:00:00.000Z");
  const gi = parsePeriod("〓Event Duration〓 2026/12/07 04:00 - 2026/12/14 03:59 〓Eligibility〓 Revitalize a Blossom");
  assert.equal(gi.start, "2026-12-06T20:00:00.000Z");
});

test("rapikan: mulai diambil dari teks bila akhirnya cocok dengan API", () => {
  const r = rapikanWaktuEvent({ startsAt: "2026-12-11T04:00:00.000Z", endsAt: "2026-12-18T19:59:59.000Z", teks: ZZZ_TEKS });
  assert.equal(r.startsAt, "2026-12-13T20:00:00.000Z", "14 Des 04:00 server, bukan waktu tayang 11 Des");
  assert.equal(r.endsAt, "2026-12-18T19:59:59.000Z", "akhir tetap dari API (presisi detik)");
  assert.equal(r.mulaiDariTeks, true);
});

test("rapikan: teks yang akhirnya TIDAK cocok diabaikan (tanggal lain di teks)", () => {
  // Pola "Musim Polifonik": tanggal pertama di teks bukan periode event.
  const r = rapikanWaktuEvent({
    startsAt: "2026-11-01T20:00:00.000Z",
    endsAt: "2026-12-15T15:00:00.000Z",
    teks: "Event Time 2026/11/05 09:59 - 2026/11/05 10:00 maintenance compensation ...",
  });
  assert.equal(r.startsAt, "2026-11-01T20:00:00.000Z");
  assert.equal(r.mulaiDariTeks, false);
});

test("rapikan: tanpa periode di teks (mis. 'After the Version 7.2 update — 2026/12/15') → API apa adanya", () => {
  const r = rapikanWaktuEvent({ startsAt: "2026-11-01T20:00:00.000Z", endsAt: "2026-12-15T06:59:00.000Z", teks: "〓Duration〓 After the Version 7.2 update — 2026/12/15 14:59" });
  assert.equal(r.startsAt, "2026-11-01T20:00:00.000Z");
  assert.equal(r.mulaiDariTeks, false);
});


// Satu respons API = satu zona. Teks (server time UTC+8) tak ikut berubah.
const TEKS_A = "[Event Duration] 2026/12/14 04:00 (server time) - 2026/12/19 03:59 (server time)";
const TEKS_B = "〓Event Duration〓 2026/12/07 04:00 - 2026/12/14 03:59 〓Eligibility〓";

test("kalibrasiZona: respons UTC+8, UTC+1 dan UTC−5 dikenali dari teks", () => {
  assert.equal(kalibrasiZona([{ end: "2026-12-19 03:59:59", teks: TEKS_A }, { end: "2026-12-14 03:59:59", teks: TEKS_B }]).zona, 8);
  assert.equal(kalibrasiZona([{ end: "2026-12-18 20:59:59", teks: TEKS_A }, { end: "2026-12-13 20:59:59", teks: TEKS_B }]).zona, 1);
  assert.equal(kalibrasiZona([{ end: "2026-12-18 14:59:59", teks: TEKS_A }, { end: "2026-12-13 14:59:59", teks: TEKS_B }]).zona, -5);
});

test("kalibrasiZona: pasangan yang selisihnya bukan zona server diabaikan; tanpa sampel → null", () => {
  const r = kalibrasiZona([
    { end: "2026-12-18 14:59:59", teks: TEKS_A }, // −5
    { end: "2026-12-10 09:00:00", teks: TEKS_B }, // selisih ~91 jam → bukan zona sah
    { end: "2026-12-20 00:00:00", teks: "tanpa periode di teks" },
  ]);
  assert.equal(r.zona, -5);
  assert.deepEqual(r.suara, { "-5": 1 });
  assert.equal(kalibrasiZona([{ end: "2026-12-20 00:00:00", teks: "" }]), null);
});
