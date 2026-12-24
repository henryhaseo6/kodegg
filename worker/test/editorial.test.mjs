// Adapter destructoid (sources/editorial.mjs) — pemisahan section aktif↔expired.
// Fixture HTML (bukan jaringan) → deterministik.
//
// Ada di sini karena batas section-nya rapuh dengan cara yang khas: halaman
// destructoid menyebut kata "Expired" DUA kali — sekali sebagai judul section,
// sekali di prosa penutup ("kirim ke Expired list"). Memotong pada teks (seperti
// adapter situs lain) akan memotong di tempat yang salah, dan efeknya bukan
// meleset sedikit: seluruh daftar aktif pindah ke sisi expired → semua kode
// hidup diarsipkan sekaligus. Karena itu potongannya memakai atribut id heading.

import { test } from "node:test";
import assert from "node:assert/strict";

import { SITES, hitungSuara, pisahTanggal } from "../src/sources/editorial.mjs";

const li = (code, reward) => `<li><strong>${code}</strong>—Redeem for ${reward}</li>`;

// Meniru struktur asli: heading ber-id, list <li><strong>, sisipan iklan/newsletter
// di tengah list, lalu prosa penutup yang menyebut "Expired list" sekali lagi.
function pageHTML({ aktif = "", expired = "" } = {}) {
  return `
    <h2 id="h-all-nikke-codes-list" class="wp-block-heading">All Nikke codes list</h2>
    <h3 id="h-active-nikke-codes" class="wp-block-heading">Active Nikke codes</h3>
    <ul class="wp-block-list">${aktif}</ul>
    <h3 id="h-expired-nikke-codes" class="wp-block-heading">Expired Nikke codes</h3>
    <ul class="wp-block-list">${expired}</ul>
    <h2 id="h-how-to-redeem" class="wp-block-heading">How to redeem</h2>
    <p>Tell us and we will move it to our Expired list, and we will quickly update our guide.</p>`;
}

test("kode dipisah menurut heading, bukan kemunculan kata 'Expired'", () => {
  const html = pageHTML({ aktif: li("PROTECTARKSTAR", "600 gems"), expired: li("NIKKE2023", "free rewards") });
  const { active, expired } = SITES.destructoid.parse(html);
  assert.deepEqual(
    active.map((c) => c.code),
    ["PROTECTARKSTAR"],
  );
  assert.deepEqual(expired, ["NIKKE2023"]);
});

test("prosa 'Expired list' di penutup tak menelan daftar aktif", () => {
  // Tanpa section expired sama sekali: satu-satunya kata "Expired" yang tersisa
  // ada di prosa penutup. Kalau adapter memotong di situ, kode aktif hilang.
  const html = `
    <h3 id="h-active-nikke-codes">Active Nikke codes</h3>
    <ul>${li("CHEERFORANIS", "300 gems")}</ul>
    <p>Send it to us and we will move it to our Expired list.</p>`;
  const { active, expired } = SITES.destructoid.parse(html);
  assert.deepEqual(
    active.map((c) => c.code),
    ["CHEERFORANIS"],
  );
  assert.deepEqual(expired, []);
});

test("section expired kosong → 0 expired, aktif tetap utuh", () => {
  // Kondisi NIKKE per 27 Agu 2026: judul Expired ADA tapi isinya kosong (situsnya
  // tak pernah memindahkan kode). Yang penting: jangan memulangkan sampah.
  const html = pageHTML({ aktif: li("COMMANDERLOVETRIAL", "20 ultra boost modules") });
  const { active, expired } = SITES.destructoid.parse(html);
  assert.equal(active.length, 1);
  assert.deepEqual(expired, []);
});

test("reward verbatim, penanda pembuka & (New) dirapikan", () => {
  const html = pageHTML({ aktif: `<li><strong>2026EATBETTER</strong>—Redeem for 2 Advanced Recruit Vouchers <strong>(New)</strong></li>` });
  const { active } = SITES.destructoid.parse(html);
  assert.equal(active[0].reward, "Redeem for 2 Advanced Recruit Vouchers");
});

test("sisipan iklan di tengah list tak memutus pembacaan kode", () => {
  const html = pageHTML({
    aktif: `${li("PUNYQUEEN", "free rewards")}</ul><div class="gamurs-ad-slot"></div><ul class="wp-block-list">${li("IAMNAYUTA", "free rewards")}`,
  });
  const { active } = SITES.destructoid.parse(html);
  assert.deepEqual(
    active.map((c) => c.code),
    ["PUNYQUEEN", "IAMNAYUTA"],
  );
});

test("judul 'Recently Expired' juga dikenali sebagai batas section", () => {
  // Judul section tak seragam antar-halaman destructoid: NIKKE memakai
  // "Expired … codes" (id h-expired-…), Honkai: Star Rail "Recently Expired …
  // Codes" (id h-recently-expired-…). Anchor ketat "h-expired" MELESET di
  // halaman kedua, dan melesetnya ke arah berbahaya: batas tak ketemu → semua
  // kode mati ikut terbaca aktif.
  const html = `
    <h3 id="h-all-working-codes-for-honkai-star-rail-active">All Working Codes (Active)</h3>
    <ul>${li("PROTECTARKSTAR", "600 gems")}</ul>
    <h3 id="h-recently-expired-honkai-star-rail-codes-expired">Recently Expired Codes (Expired)</h3>
    <ul>${li("STARRAIL2023", "free rewards")}</ul>`;
  const { active, expired } = SITES.destructoid.parse(html);
  assert.deepEqual(
    active.map((c) => c.code),
    ["PROTECTARKSTAR"],
  );
  assert.deepEqual(expired, ["STARRAIL2023"]);
});

test("suara editorial dihitung per situs: satu situs yang menulis kode dua kali tetap satu suara", () => {
  const ok = [
    { site: "pocketgamer", active: [{ code: "CODE888" }, { code: "CODE888" }, { code: "BOTHSITES" }] },
    { site: "gameguide", active: [{ code: "bothsites" }] },
  ];
  const v = hitungSuara(ok);
  assert.equal(v.get("CODE888").count, 1, "dua baris dari satu situs = 1 suara");
  assert.equal(v.get("CODE888").cands.length, 2, "semua ejaan/hadiah tetap dikumpulkan");
  assert.equal(v.get("BOTHSITES").count, 2);
});

test("pocketgamer: daftar POLOS tanpa huruf tebal terbaca, tanggal mati di teks ikut dibaca", () => {
  const html = `<h3>ALL ACTIVE LEGEND OF ELEMENTS CODES</h3></p><ul>
    <li>FROST - rewards (expires December 07th) (new!)</li>
    <li>egghunt - rewards&nbsp;</li>
    <li>LOE500K &ndash; 100 Magite, 2 Adept Skill Manuals, 50 Crafting Gems</li>
    <li>Christmas &ndash; 200 Magite, 2 Summon Bells (valid until 31/01/2026)</li></ul>`;
  const p = SITES.pocketgamer.parse(html);
  const by = Object.fromEntries(p.active.map((c) => [c.code, c]));
  assert.deepEqual(Object.keys(by), ["FROST", "egghunt", "LOE500K", "Christmas"]);
  assert.equal(by.FROST.reward, "rewards", "teks generik dibuang belakangan oleh combineCodes");
  assert.match(by.FROST.endsAt, /-12-07T/);
  assert.equal(by.LOE500K.reward, "100 Magite, 2 Adept Skill Manuals, 50 Crafting Gems");
  assert.equal(by.Christmas.endsAt.slice(0, 10), "2026-01-31");
  assert.equal(by.Christmas.reward, "200 Magite, 2 Summon Bells");
});

test("pocketgamer: halaman ber-huruf tebal tetap memakai pola lama", () => {
  const p = SITES.pocketgamer.parse("<ul><li><strong>STARRAILGIFT</strong> - 50 Stellar Jade</li><li>junk - not a code list</li></ul>");
  assert.deepEqual(p.active.map((c) => c.code), ["STARRAILGIFT"]);
});

test("beebom: section aktif (hadiah & tanda NEW dirapikan) dan daftar expired polos", () => {
  const html = `<h2 id="h-all-new-blue-archive-codes" class="wp-block-heading">All New Blue Archive Codes</h2>
    <ul class="wp-block-list is-style-copy-code-list"> <li><strong>5YEARSWITHSENSEI</strong>: 600 Pyroxenes and 5 Beautiful Bouquets (<strong><mark>NEW</mark></strong>) <button data-copy-text="5YEARSWITHSENSEI">Copy</button></li> </ul>
    <h2 id="h-wuthering-waves-3-7-livestream-codes">Livestream</h2><ul><li><strong>LIVE37CODE</strong>: 100 Astrite</li></ul>
    <h3 id="h-expired-blue-archive-codes" class="wp-block-heading">Expired Blue Archive Codes</h3>
    <ul class="wp-block-list is-style-inline-divider-list"> <li>RUNEREADER</li> <li>HANAWOTADOTTE</li> </ul>
    <h2 id="h-how-to-redeem-blue-archive-codes">How to Redeem</h2><ul><li><strong>Settings</strong></li></ul>`;
  const p = SITES.beebom.parse(html);
  assert.deepEqual(p.active.map((c) => [c.code, c.reward]), [["5YEARSWITHSENSEI", "600 Pyroxenes and 5 Beautiful Bouquets"], ["LIVE37CODE", "100 Astrite"]]);
  assert.deepEqual(p.expired, ["RUNEREADER", "HANAWOTADOTTE"]);
  assert.equal(p.kosongSah, true);
});

test("teks hadiah: entity HTML dibuka, tanggal habis jadi endsAt, penanda (new!) dibuang", () => {
  const kini = Date.parse("2026-12-21T12:00:00Z");
  assert.deepEqual(pisahTanggal(" - Mora &times;10,000, Hero&#8217;s Wit &times;5 (new!)", kini), { reward: "Mora ×10,000, Hero's Wit ×5" });
  const r = pisahTanggal(" - 1,500 Crystals, 500 Rainbow Cubes (expires January 15th) (new!)", kini);
  assert.equal(r.reward, "1,500 Crystals, 500 Rainbow Cubes");
  assert.equal(r.endsAt.slice(0, 10), "2027-01-15");
  assert.equal(pisahTanggal("80 Dawnium [expires December 22", kini).reward, "80 Dawnium"); // kurung siku terpotong (Sword x Staff, Des 2026)
  assert.equal(pisahTanggal("10 Badge (expires December 7th)", kini).endsAt.slice(0, 10), "2026-12-07");
  // Tanpa tahun dan jauh ke depan: hampir pasti tanggal tahun ini yang lupa dihapus (TempleofSpace, mati 30 Maret 2026).
  assert.equal(pisahTanggal("Primogem &times;100 (expires March 30th)", kini).endsAt, undefined);
  assert.equal(pisahTanggal("Primogem (expires March 30, 2027)", kini).endsAt.slice(0, 10), "2027-03-30");
  const p = SITES.pocketgamer.parse("<ul><li><strong>TESKODE1</strong> - Primogem &times;60 (new!)</li></ul>");
  assert.equal(p.active[0].reward, "Primogem ×60");
});
