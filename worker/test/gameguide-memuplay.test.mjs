// Adapter game.guide & memuplay (sources/editorial.mjs) + pembaca tanggal
// "berlaku sampai". Fixture HTML ringkas meniru markup asli (Des 2026).
import { test } from "node:test";
import assert from "node:assert/strict";
import { SITES, tanggalBerakhir } from "../src/sources/editorial.mjs";

const NOW = Date.parse("2026-12-13T13:30:00Z");

const gg = ({ aktif = "", mati = "" }) =>
  `<h2 id="active-codes">Active Codes</h2><span>0</span><ul class="rcp-list">${aktif}</ul>` +
  `<h2 id="expired-codes">Expired Codes</h2><ul class="rcp-expired">${mati}</ul>`;
const ggRow = (c, rw) =>
  `<li class="rcp-row"><div class="rcp-row-code"><button type="button" class="rcp-code" title="Copy code">${c}</button></div>` +
  `<div class="rcp-row-reward">${rw}<time class="rcp-row-date" dateTime="2026-09-22T04:05:58.474Z">Added <!-- -->Sep 22, 2026</time></div></li>`;
const ggMati = (c, iso) => `<li class="rcp-expired-row"><span class="rcp-expired-code">${c}</span><time class="rcp-expired-date" dateTime="${iso}">x</time></li>`;

test("game.guide: aktif + reward, expired + tanggal mati", () => {
  const r = SITES.gameguide.parse(gg({ aktif: ggRow("AFKJ2YRS2026", "20 Epic Invite Letters, 100,000 Gold"), mati: ggMati("AFKJMTASHED", "2026-10-22T04:05:58.474Z") }));
  assert.deepEqual(r.active, [{ code: "AFKJ2YRS2026", reward: "20 Epic Invite Letters, 100,000 Gold" }]);
  assert.deepEqual(r.expired, ["AFKJMTASHED"]);
  assert.equal(r.expiredAt.AFKJMTASHED, "2026-10-22T04:05:58.474Z");
  assert.equal(r.kosongSah, true);
});

test("game.guide: 0 aktif tetap sah bila section-nya ada; tanpa section = layout berubah", () => {
  assert.equal(SITES.gameguide.parse(gg({ mati: ggMati("OLDCODE1", "2026-01-01T00:00:00Z") })).kosongSah, true);
  assert.equal(SITES.gameguide.parse("<html><body>halaman lain</body></html>").kosongSah, false);
});

test("game.guide: kode bergaris bawah (Epic Seven) terbaca", () => {
  const r = SITES.gameguide.parse(gg({ aktif: ggRow("OUR8TH_EPIC", "8 Epic Catalyst Chests") }));
  assert.equal(r.active[0].code, "OUR8TH_EPIC");
});

const memu = (rows, mati = "") =>
  `<h2 class="wp-block-heading" id="heading2">Active NIKKE Redeem Codes</h2><p>x</p><table class="wp-block-table"><tbody>` +
  `<tr><td><span class="memu-col-label">Codes</span></td><td>Rewards</td><td>Expire</td></tr>${rows}</tbody></table>` +
  `<section class="memu-expired-codes"><h2>Expired codes</h2><div>${mati}</div></section>`;
const memuRow = (c, rw, exp) => `<tr><td><a href="#copy" class="code-copy-link">${c}</a></td><td>${rw}</td><td>${exp}</td></tr>`;

test("memuplay: baris judul dilewati, <br> jadi koma, tanggal jadi endsAt", () => {
  const r = SITES.memuplay.parse(
    memu(memuRow("NIKKE4EVER", "4th Anniversary Cake x1<br>Recruit Voucher x1", "&nbsp;") + memuRow("FORGETMENOT", "RECRUIT VOUCHER x10", "November 24, 2026 23:59 (UTC+9)"), '<b class="code-item">THANKYOU26</b>'),
    NOW,
  );
  assert.deepEqual(r.active, [
    { code: "NIKKE4EVER", reward: "4th Anniversary Cake x1, Recruit Voucher x1", endsAt: null },
    { code: "FORGETMENOT", reward: "RECRUIT VOUCHER x10", endsAt: "2026-11-24T14:59:00.000Z" },
  ]);
  assert.deepEqual(r.expired, ["THANKYOU26"]);
});

test("tanggalBerakhir: format lengkap, tanpa tahun, hari-bulan, zona, dan teks kosong", () => {
  assert.equal(tanggalBerakhir("November 24, 2026 23:59 (UTC+9)", NOW), "2026-11-24T14:59:00.000Z");
  assert.equal(tanggalBerakhir("December 9, 23:59 (UTC+0)", NOW), "2026-12-09T23:59:00.000Z");
  assert.equal(tanggalBerakhir("Until 30 Nov, 23:59 (UTC+9)", NOW), "2026-11-30T14:59:00.000Z");
  assert.equal(tanggalBerakhir("Jan 5, 10:00 (UTC-5)", NOW), "2027-01-05T15:00:00.000Z"); // tahun terdekat
  assert.equal(tanggalBerakhir("&nbsp;", NOW), null);
  assert.equal(tanggalBerakhir("Permanent", NOW), null);
});

test("tanggalBerakhir: angka tahun/bulan/tanggal dan tanggal Thai (memuplay, 18 Des 2026)", () => {
  const now = Date.parse("2026-12-18T05:00:00Z");
  const t = (x) => tanggalBerakhir(x, now);
  // AFK Arena & Epic Seven
  assert.equal(t("2027/1/13 23:59:59"), "2027-01-13T23:59:00.000Z");
  assert.equal(t("2026/12/31 14:59 UTC"), "2026-12-31T14:59:00.000Z");
  assert.equal(t("2027-01-13 23:59 (UTC+8)"), "2027-01-13T15:59:00.000Z");
  assert.equal(t("2026/11/1 05:00 - 2026/11/30 23:59"), "2026-11-30T23:59:00.000Z"); // rentang → akhirnya
  assert.equal(t("2026/13/40"), null);
  // Star Sailors (jam Thailand = UTC+7)
  assert.equal(t("31 ธันวาคม 2026 เวลา 21:59 น. (เวลาไทย)"), "2026-12-31T14:59:00.000Z");
  assert.equal(t("ตั้งแต่วันที่ 11 – 30 พฤศจิกายน 2026 เวลา 21:59 น. (เวลาไทย)"), "2026-11-30T14:59:00.000Z");
  assert.equal(t("หมดอายุ 30 พฤศจิกายน 2026 เวลา 21:59 น."), "2026-11-30T14:59:00.000Z");
  assert.equal(t("31 ธันวาคม 2569 เวลา 21:59 น."), "2026-12-31T14:59:00.000Z"); // tahun Buddha
  // Format lama tak berubah
  assert.equal(t("Today until January 1, 2027 (Server Time)"), "2027-01-01T23:59:00.000Z");
  assert.equal(t("Until 30 Nov, 23:59 (UTC+9)"), "2026-11-30T14:59:00.000Z");
});
