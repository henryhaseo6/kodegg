// Alarm sumber beku (src/alarm-beku.mjs) — logika murni, tanpa GitHub API.
import { test } from "node:test";
import assert from "node:assert/strict";
import { gameBeku, rencanaAlarm, gameDiIssue, isiIssue } from "../src/alarm-beku.mjs";

const NOW = Date.parse("2026-12-13T12:00:00Z");
const jamLalu = (j) => new Date(NOW - j * 36e5).toISOString();
const kode = (game, { stale = false, jam = 1 } = {}) => ({ game, code: `${game}-${Math.random()}`, stale, fetchedAt: jamLalu(jam) });

test("hanya game stale ≥48 jam yang dihitung; pensiun dilewati", () => {
  const codes = {
    active: [
      kode("gov", { stale: true, jam: 650 }),
      kode("gov", { stale: true, jam: 650 }),
      kode("wos", { stale: true, jam: 2088 }),
      kode("hsr", { stale: true, jam: 10 }), // gangguan sesaat — belum alarm
      kode("gi"),
      kode("gtales", { stale: true, jam: 900 }), // pensiun
    ],
  };
  const r = gameBeku(codes, { now: NOW, pensiun: new Set(["gtales"]), nama: { gov: "NIKKE" } });
  assert.deepEqual(r.map((g) => g.game), ["wos", "gov"]); // terlama dulu
  assert.equal(r[1].nama, "NIKKE");
  assert.equal(r[1].kode, 2);
  assert.equal(r[0].jam, 2088);
});

test("tak ada yang beku & tak ada issue → diam", () => {
  assert.equal(rencanaAlarm([], null).aksi, "diam");
});

test("beku & belum ada issue → buka, badan memuat penanda & mention", () => {
  const beku = [{ game: "gov", nama: "NIKKE", sejak: jamLalu(650), jam: 650, kode: 55 }];
  const r = rencanaAlarm(beku, null, { mention: "pemilik" });
  assert.equal(r.aksi, "buka");
  assert.match(r.body, /^@pemilik/);
  assert.deepEqual(gameDiIssue(r.body), ["gov"]);
});

test("issue sama persis → diam (tak edit tiap jam)", () => {
  const beku = [{ game: "gov", nama: "NIKKE", sejak: jamLalu(650), jam: 650, kode: 55 }];
  const body = isiIssue(beku, { mention: "pemilik" });
  // jam bertambah, tapi badan tak memuat angka jam → tetap diam
  const lagi = [{ ...beku[0], jam: 700 }];
  assert.equal(rencanaAlarm(lagi, { body }, { mention: "pemilik" }).aksi, "diam");
});

test("game baru ikut beku → perbarui + komentar (supaya ada email)", () => {
  const lama = isiIssue([{ game: "gov", nama: "NIKKE", sejak: jamLalu(650), jam: 650, kode: 55 }]);
  const kini = [
    { game: "gov", nama: "NIKKE", sejak: jamLalu(650), jam: 650, kode: 55 },
    { game: "wos", nama: "Whiteout Survival", sejak: jamLalu(60), jam: 60, kode: 4 },
  ];
  const r = rencanaAlarm(kini, { body: lama });
  assert.equal(r.aksi, "perbarui");
  assert.match(r.komentar, /Ikut beku: \*\*Whiteout Survival\*\*/);
});

test("sebagian pulih → perbarui + komentar pulih; semua pulih → tutup", () => {
  const lama = isiIssue([
    { game: "gov", nama: "NIKKE", sejak: jamLalu(650), jam: 650, kode: 55 },
    { game: "wos", nama: "Whiteout Survival", sejak: jamLalu(60), jam: 60, kode: 4 },
  ]);
  const sebagian = rencanaAlarm([{ game: "gov", nama: "NIKKE", sejak: jamLalu(650), jam: 650, kode: 55 }], { body: lama });
  assert.equal(sebagian.aksi, "perbarui");
  assert.match(sebagian.komentar, /Sudah pulih: `wos`/);
  assert.equal(rencanaAlarm([], { body: lama }).aksi, "tutup");
});

test("sumber yang masih terbaca tapi berhenti menambah kode (sumberBeku) ikut membunyikan alarm", () => {
  const now = Date.parse("2026-12-16T00:00:00Z");
  const codes = { active: [
    { game: "e7", code: "K7M2Q9", fetchedAt: "2026-12-16T00:00:00Z", sumberBeku: { sumber: "redeem-code-tracker", sejak: "2026-11-19T00:00:00.000Z" } },
    { game: "e7", code: "SEGAR", fetchedAt: "2026-12-16T00:00:00Z" },
    { game: "gi", code: "OK", fetchedAt: "2026-12-16T00:00:00Z" },
  ] };
  const r = gameBeku(codes, { now });
  assert.equal(r.length, 1);
  assert.equal(r[0].game, "e7");
  assert.equal(r[0].kode, 1);
  assert.equal(r[0].sejak, "2026-11-19T00:00:00.000Z");
});

test("issue membedakan sumber GAGAL ditarik dari sumber yang BERHENTI menambah kode", () => {
  const body = isiIssue([
    { game: "gov", nama: "NIKKE", sejak: "2026-11-16T00:00:00.000Z", jam: 650, kode: 55, jenis: "gagal" },
    { game: "e7", nama: "Epic Seven", sejak: "2026-11-19T07:52:46.000Z", jam: 650, kode: 9, jenis: "berhenti", sumber: "redeem-code-tracker" },
    { game: "loe", nama: "Legend of Elements", sejak: "2026-11-19T07:52:46.000Z", jam: 650, kode: 26, jenis: "berhenti", sumber: "redeem-code-tracker" },
  ]);
  assert.match(body, /### Gagal ditarik[\s\S]*NIKKE[\s\S]*HTTP 403/);
  assert.match(body, /### redeem-code-tracker berhenti menambah kode/);
  assert.match(body, /35 kode di atas tetap tampil aktif dengan badge \*\*CEK DULU\*\*/);
  const bagianBerhenti = body.slice(body.indexOf("### redeem-code-tracker"));
  assert.doesNotMatch(bagianBerhenti, /HTTP 403/, "tak menyuruh mencari error yang tak ada");
  assert.deepEqual(gameDiIssue(body), ["gov", "e7", "loe"]);
});

test("gameBeku menandai jenis & sumber beku", () => {
  const now = Date.parse("2026-12-16T00:00:00Z");
  const r = gameBeku({ active: [
    { game: "e7", code: "A", fetchedAt: "2026-12-16T00:00:00Z", sumberBeku: { sumber: "redeem-code-tracker", sejak: "2026-11-19T00:00:00.000Z" } },
    { game: "gov", code: "B", stale: true, fetchedAt: "2026-11-16T00:00:00Z" },
  ] }, { now });
  assert.deepEqual(r.map((g) => [g.game, g.jenis, g.sumber ?? null]), [["gov", "gagal", null], ["e7", "berhenti", "redeem-code-tracker"]]);
});
