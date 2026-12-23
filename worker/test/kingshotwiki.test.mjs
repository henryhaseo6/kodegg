// Wiki resmi Kingshot sebagai sumber kode (sources/editorial.mjs). Potongan halamannya dari kingshotwiki.com/giftcodes, 23 Des 2026.
import { test } from "node:test";
import assert from "node:assert/strict";
import { SITES } from "../src/sources/editorial.mjs";
import { RIWAYAT_KINGSHOT } from "../src/riwayat-kingshot.mjs";

const li = (k) => `<li><span class="code">${k}</span><button class="copy-btn" style="position: relative;">Copy</button></li>`;
const halaman = (isi) => `<meta name="description" content="Active Codes: VIP777Copy How to Redeem Codes in Kingshot"/>
<p><strong>Active Codes:</strong></p><ul>${isi}</ul><p>A Little Gift from Wee &amp; Woo:</p><ul>${li("WEEWOO2GETHER")}</ul>
<p><strong>Concierge member codes:</strong></p><p><strong>How to Redeem Codes in Kingshot:</strong></p><p>Contoh: <span class="code">BUKANKODE</span></p>`;

test("kode dibaca dari daftar aktif sampai sebelum cara menukarnya", () => {
  const r = SITES.kingshotwiki.parse(halaman(li("VIP777") + li("KS27TGS")));
  assert.deepEqual(r.active.map((x) => x.code), ["VIP777", "KS27TGS", "WEEWOO2GETHER"]);
  assert.deepEqual(r.expired, []);
  assert.equal(SITES.kingshotwiki.url("giftcodes"), "https://kingshotwiki.com/giftcodes/");
});

test("tanpa judul daftarnya = 0 kode, jadi dianggap layout berubah (bukan 'tak ada kode')", () => {
  const r = SITES.kingshotwiki.parse("<p>Coming soon</p>");
  assert.equal(r.active.length, 0);
  assert.ok(!r.kosongSah);
});

test("kode yang masih dipajang wiki tapi sudah lewat tanggal resminya tetap tercatat berakhir", () => {
  const w = RIWAYAT_KINGSHOT.find((x) => x.kode[0].code === "WEEWOO2GETHER");
  assert.ok(Date.parse(w.berlaku) < Date.parse("2026-12-23T00:00:00Z"), JSON.stringify(w));
});
