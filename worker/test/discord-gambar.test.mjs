// Kode dari gambar pengumuman Discord, server multi-game (AFK Arena Classic /
// Companions), kode di pesan tersendiri (HI3 #glb-exchange-codes), dan format
// masa berlaku baru (Des 2026).
import { test } from "node:test";
import assert from "node:assert/strict";
import { tanggalBerlaku, kodeTunggal, kodeDariPengumuman, wilayahTeks, SEGERA_MATI, tingkatKuota } from "../src/discord-kode.mjs";
import { modeKanal, modeLabel, gameKodeTeks } from "../src/discord-mode.mjs";
import { VERSI_OCR, bentukKode, rapikanKata, kodeVarian, kodeDariGambar, cocokDikenal, saringSalahBaca, kodeBedaGambar, hadiahVarian, hadiahDariGambar, jumlahSaja } from "../src/discord-ocr.mjs";
import { keluargaGame } from "../src/discord-sumber.mjs";
import { gambarPesan } from "../src/sources/discord.mjs";
import { kodeDiscord, petaPindahGame, petaPindahLabel, lepasLabelMode, pindahkanGame, pindahkanKunci, lepasWilayahBilaUmum } from "../src/sources/discord-resmi.mjs";
import { pesanManual } from "../src/pengumuman-manual.mjs";
import { catatPesan, kanalAsal } from "../baca-discord.mjs";
import { menunggu, pilihKode, pasangHadiah } from "../baca-gambar-discord.mjs";

const MODE = [{ game: "afkac", kata: "companions?" }, { game: "afka", kata: "classic" }];
const AFK = "441477431501783060";
const HI3 = "418652140454674432";
// Kode AFK yang sudah tercatat: hampir semuanya 10 huruf+angka.
const KODE_AFK = ["7BH6PUM7YN", "4HWZCS2UMH", "6ab8kqbtz4", "7BZV7M9B38", "6ARTRU2UYM", "8HFGNQ824P", "lilith13th", "wilder"];
const BENTUK = bentukKode(KODE_AFK);

test("masa berlaku: stempel waktu Discord <t:…> (AFK Arena)", () => {
  assert.equal(tanggalBerlaku("Redeem now: x\n📅 Valid: <t:1795104000:f> - <t:1798732740:f>\n📌 One redemption per UID"), "2026-12-31T15:59:00.000Z");
  assert.equal(tanggalBerlaku("Valid Until\n<t:1796054340:f>\n\nTo help us"), "2026-11-30T15:59:00.000Z");
  assert.equal(tanggalBerlaku("Event starts <t:1795104000:R>"), null);
});

test("masa berlaku: jam dulu lalu tanggal (tweet HoYoverse)", () => {
  assert.equal(tanggalBerlaku("Valid until: 23:59, DEC 23 (UTC+8)", "2026-10-31T07:04:00Z"), "2026-12-23T15:59:59.000Z");
  assert.equal(tanggalBerlaku("Valid until: 00:00, JAN 7, 2027 (UTC+8)", "2026-12-08T04:04:00Z"), "2027-01-06T16:00:00.000Z");
  // format lama tetap
  assert.equal(tanggalBerlaku("⏰Valid Until: Dec. 20, 23:59 (UTC+0)", "2026-12-16T00:00:00Z"), "2026-12-20T23:59:59.000Z");
});

test("tweet HI3: 'Redemption Code:' terbaca bersama masa berlakunya", () => {
  const r = kodeDariPengumuman("Thank you for joining us, Captains!\nRedemption Code: SEEYOU2027\nValid until: 00:00, JAN 7, 2027 (UTC+8)\n#HonkaiImpact3rd", { asal: "Honkai Impact Official #hi3-twitter-feed", waktu: "2026-12-08T04:04:00Z" });
  assert.deepEqual(r.kode, [{ code: "SEEYOU2027", reward: null, endsAt: "2027-01-06T16:00:00.000Z" }]);
  assert.equal(r.konteks, true);
});

test("kode tersendiri: satu token berbentuk kode, bukan kata biasa", () => {
  assert.equal(kodeTunggal("CHIEFMEDIC"), "CHIEFMEDIC");
  assert.equal(kodeTunggal("TimeAlbum"), "TimeAlbum");
  assert.equal(kodeTunggal("<@&123456> GODENTROPY"), "GODENTROPY");
  assert.equal(kodeTunggal("HAPPY2026!"), "HAPPY2026!");
  for (const x of ["Enjoy!", "Thanks", "SOON", "GG!", "Have fun everyone", "https://x.com/a"]) assert.equal(kodeTunggal(x), null, x);
});

test("mode: channel asal, label gambar, label di teks", () => {
  assert.equal(modeKanal("AFK Arena #companions-updates", MODE), "afkac");
  assert.equal(modeKanal("AFK Arena #classic-updates", MODE), "afka");
  assert.equal(modeKanal("AFK Arena #gift-code", MODE), null);
  assert.equal(modeLabel("COMPANIONS:", MODE), "afkac");
  assert.equal(modeLabel("[CLASSIC]", MODE), "afka");
  assert.equal(modeLabel("[a7g7e7huj3]", MODE), null);
  assert.equal(gameKodeTeks("Classic: AAA111 | Companions: BBB222", "BBB222", { mode: MODE, bawaan: "afka" }), "afkac");
  assert.equal(gameKodeTeks("Classic: AAA111 | Companions: BBB222", "AAA111", { mode: MODE, bawaan: "afka" }), "afka");
  assert.equal(gameKodeTeks("Gift Code:\nwqwptk8mei", "wqwptk8mei", { mode: MODE, bawaan: "afka" }), "afka");
  // Menyebut kedua mode tanpa label pada baris kodenya → tak jelas
  assert.equal(gameKodeTeks("Works on its own server (Classic or Companions)\nX1Y2Z3W4", "X1Y2Z3W4", { mode: MODE, bawaan: "afka" }), null);
  assert.equal(gameKodeTeks("apa saja", "X1", { mode: MODE, kanalGame: "afkac", bawaan: "afka" }), "afkac");
  assert.deepEqual(keluargaGame("afkac"), ["afka", "afkac"]);
  assert.deepEqual(keluargaGame("hi3"), ["hi3"]);
});

test("OCR: kurung siku yang terbaca huruf dirapikan sesuai pola kode game", () => {
  assert.deepEqual([...BENTUK.panjang], [10]);
  assert.equal(rapikanKata("[a7g7e7huj31", BENTUK), "a7g7e7huj3");
  assert.equal(rapikanKata("la7gcuga2tnl", BENTUK), "a7gcuga2tn");
  assert.equal(rapikanKata("[a7g7e7huj3]", BENTUK), "a7g7e7huj3");
  assert.equal(rapikanKata("A7F3HZIR3Q", BENTUK), "A7F3HZIR3Q");
  for (const x of ["wqwptk&mer", "Wqwptkåmei", "CLASSIC:", "12/2/26,", "THANKSGIVING!"]) assert.equal(rapikanKata(x, BENTUK), null, x);
  assert.equal(cocokDikenal("7BH6PUM7YN".replace("B", "8"), KODE_AFK), "7BH6PUM7YN");
});

// Tata letak nyata (Apple Vision pada banner asli, kotak ternormalisasi, y dari atas).
const kata = (t, x, y, w, h) => ({ t, kotak: [x, y, w, h] });
const THANKSGIVING = [
  { teks: "CLASSIC:", kata: [kata("CLASSIC:", 0.38, 0.8, 0.06, 0.02)] },
  { teks: "COMPANIONS:", kata: [kata("COMPANIONS:", 0.55, 0.8, 0.09, 0.02)] },
  { teks: "A7F3HZIR3Q A7NP3SGEAV", kata: [kata("A7F3HZIR3Q", 0.33, 0.81, 0.17, 0.05), kata("A7NP3SGEAV", 0.51, 0.81, 0.17, 0.05)] },
];
const halloween = (classic) => [
  { teks: `CLASSIC ${classic}`, kata: [kata("CLASSIC", 0.15, 0.82, 0.07, 0.03), kata(classic, 0.22, 0.82, 0.1, 0.03)] },
  { teks: "COMPANIONS la7gcuga2tnl", kata: [kata("COMPANIONS", 0.15, 0.87, 0.1, 0.03), kata("la7gcuga2tnl", 0.25, 0.87, 0.09, 0.03)] },
];
const label = (k) => modeLabel(k, MODE);

test("OCR: label di atas (Thanksgiving) dan di kiri (Halloween) menentukan game", () => {
  assert.deepEqual(kodeVarian(THANKSGIVING, { bentuk: BENTUK, modeLabel: label }).map((k) => [k.code, k.game]), [["A7F3HZIR3Q", "afka"], ["A7NP3SGEAV", "afkac"]]);
  assert.deepEqual(kodeVarian(halloween("[a7g7e7huj31"), { bentuk: BENTUK, modeLabel: label }).map((k) => [k.code, k.game]), [["a7g7e7huj3", "afka"], ["a7gcuga2tn", "afkac"]]);
});

test("OCR: kode lolos hanya bila SEMUA varian sepakat", () => {
  const gambar = [{ varian: [
    { nama: "asli", baris: halloween("[a7g7e7huj31") },
    { nama: "2x", baris: halloween("[a7g7e7huj31") },
    { nama: "3x", baris: halloween("la7g7e7hyj31") },
  ] }];
  // a7g7e7hyj3 sudah dicatat situs editorial — tetap tak boleh lolos.
  const r = kodeDariGambar(gambar, { bentuk: BENTUK, modeLabel: label, gameLain: "afka", dikenal: [...KODE_AFK, "a7g7e7hyj3"] });
  assert.deepEqual(r.kode, [{ code: "a7gcuga2tn", game: "afkac" }]);
  assert.deepEqual(r.ragu.map((x) => x.teks).sort(), ["a7g7e7huj3", "a7g7e7hyj3"]);
  const ok = kodeDariGambar([{ varian: [{ nama: "asli", baris: THANKSGIVING }, { nama: "2x", baris: THANKSGIVING }] }], { bentuk: BENTUK, modeLabel: label, gameLain: null });
  assert.deepEqual(ok, { kode: [{ code: "A7F3HZIR3Q", game: "afka" }, { code: "A7NP3SGEAV", game: "afkac" }], ragu: [] });
});

test("OCR: tanpa label dan game tak jelas → ragu; tanpa pola game → ragu", () => {
  const polos = [{ teks: "A7F3HZIR3Q", kata: [kata("A7F3HZIR3Q", 0.3, 0.8, 0.2, 0.05)] }];
  assert.deepEqual(kodeDariGambar([{ varian: [{ baris: polos }] }], { bentuk: BENTUK, modeLabel: label, gameLain: null }).ragu, [{ teks: "A7F3HZIR3Q", alasan: "game (mode) kode tak jelas" }]);
  assert.deepEqual(kodeDariGambar([{ varian: [{ baris: polos }] }], { bentuk: BENTUK, gameLain: "afka" }).kode, [{ code: "A7F3HZIR3Q", game: "afka" }]);
  // Tanpa pola game: satu-satunya kata KAPITAL+angka di gambar tetap lolos (jalur kode tunggal)…
  assert.deepEqual(kodeDariGambar([{ varian: [{ baris: polos }] }], { bentuk: bentukKode(["UPDATE", "FREE"]), gameLain: "x" }).kode, [{ code: "A7F3HZIR3Q", game: "x" }]);
  // …tapi gambar tanpa calon kode apa pun dilaporkan ragu.
  const kosong = [{ teks: "HAPPY HOLIDAYS", kata: [kata("HAPPY", 0.3, 0.8, 0.1, 0.05), kata("HOLIDAYS", 0.41, 0.8, 0.1, 0.05)] }];
  const r = kodeDariGambar([{ varian: [{ baris: kosong }] }], { bentuk: bentukKode(["UPDATE", "FREE"]), gameLain: "x" });
  assert.equal(r.kode.length, 0);
  assert.match(r.ragu[0].alasan, /pola kode game/);
});

test("OCR: bacaan gambar yang beda huruf-mirip dengan sumber teks dibuang", () => {
  const dc = [{ game: "afka", code: "A7F3HZlR3Q", dariGambar: true }, { game: "afka", code: "A7F3HZIR3Q", dariGambar: true }, { game: "afka", code: "TEKS0001" }];
  const lain = [{ game: "afka", code: "A7F3HZIR3Q" }];
  assert.deepEqual(saringSalahBaca(dc, lain).map((x) => x.code), ["A7F3HZIR3Q", "TEKS0001"]);
});

test("pilih kode: teks menyebut Classic & Companions → gambar tanpa label ragu", () => {
  const polos = [{ teks: "A7F3HZIR3Q", kata: [kata("A7F3HZIR3Q", 0.3, 0.8, 0.2, 0.05)] }];
  const kodeGame = new Map([["afka", KODE_AFK]]);
  const r = pilihKode([{ varian: [{ baris: polos }] }], { game: "afka" }, { mode: MODE, teks: "Each code only works on its own server (Classic or Companions).", bawaan: "afka", kodeGame });
  assert.equal(r.kode.length, 0);
  const r2 = pilihKode([{ varian: [{ baris: polos }] }], { game: "afka" }, { mode: MODE, kanalGame: "afkac", teks: "", bawaan: "afka", kodeGame });
  assert.deepEqual(r2.kode, [{ code: "A7F3HZIR3Q", game: "afkac" }]);
});

test("gambar pesan: lampiran + gambar embed, tanpa thumbnail kecil", () => {
  const m = {
    attachments: [{ url: "https://cdn/a.png", content_type: "image/png" }, { url: "https://cdn/b.pdf", content_type: "application/pdf" }],
    embeds: [{ image: { url: "https://cdn/banner.jpg" }, thumbnail: { url: "https://cdn/ikon.png" } }, { type: "image", thumbnail: { url: "https://cdn/c.webp" } }],
  };
  assert.deepEqual(gambarPesan(m), ["https://cdn/a.png", "https://cdn/banner.jpg", "https://cdn/c.webp"]);
});

const afk = (id, kanal, embed, extra = {}) => ({
  id, channel_id: "999", timestamp: "2026-12-20T10:00:00Z", content: "", embeds: [embed],
  author: { username: `AFK Arena #${kanal}` }, message_reference: { guild_id: AFK, channel_id: "442959257466568715", message_id: "1" + id }, ...extra,
});

test("catat pesan AFK #gift-code: kode hanya di gambar → menunggu OCR", () => {
  const m = afk("50", "gift-code", { title: "Happy Thanksgiving from Esperia!", description: "exclusive gift codes for everyone~\nRedeem now: https://cdkey.lilith.com/afk-global\nValid: <t:1795104000:f> - <t:1798732740:f>", image: { url: "https://cdn/banner.png" } });
  const c = catatPesan(m, new Map());
  assert.equal(c.game, "afka");
  assert.deepEqual(c.kode, []);
  assert.equal(c.gambar, 1);
  assert.equal(c.kanal, "999");
  assert.deepEqual(menunggu([c], Date.parse("2026-12-20T11:00:00Z")).map((p) => p.id), ["50"]);
  assert.deepEqual(menunggu([{ ...c, ocr: { selesai: true, versi: VERSI_OCR } }, { ...c, ocr: { coba: 3 } }], Date.parse("2026-12-20T11:00:00Z")), []);
  // Sudah dibaca, tapi dengan cara baca yang LAMA → dibaca ulang sekali.
  assert.equal(menunggu([{ ...c, ocr: { selesai: true } }], Date.parse("2026-12-20T11:00:00Z")).length, 1);
  assert.deepEqual(menunggu([c], Date.parse("2026-12-30T11:00:00Z")), [], "lebih dari 7 hari → tak dicoba lagi");
});

test("catat pesan AFK: channel #companions-updates → AFK Arena: Companions", () => {
  const c = catatPesan(afk("51", "companions-updates", { title: "Winter Surprise", description: "Gift Code:\nzx9k2m7q4w\n\nValid Until\n<t:1798732740:f>" }), new Map());
  assert.equal(c.game, "afkac");
  assert.deepEqual(c.kode, [{ code: "zx9k2m7q4w", reward: null, endsAt: "2026-12-31T15:59:00.000Z" }]);
  assert.equal(c.gambar, undefined);
});

test("catat pesan AFK #gift-code: label per baris di teks; tanpa label → ragu", () => {
  const c = catatPesan(afk("52", "gift-code", { description: "New gift codes!\nClassic: `AAAA1111BB`\nCompanions: `CCCC2222DD`" }), new Map());
  assert.deepEqual(c.kode.map((k) => [k.code, k.game ?? c.game]), [["AAAA1111BB", "afka"], ["CCCC2222DD", "afkac"]]);
  const r = catatPesan(afk("53", "gift-code", { description: "Gift code: EEEE3333FF\nEach code only works on its own server (Classic or Companions)." }), new Map());
  assert.deepEqual(r.kode, []);
  assert.deepEqual(r.ragu, [{ code: "EEEE3333FF", alasan: "game (mode) kode tak jelas" }]);
});

const hi3 = (id, kanal, content, waktu) => ({
  id, channel_id: "998", timestamp: waktu, content, embeds: [],
  author: { username: `Honkai Impact Official #${kanal}` }, message_reference: { guild_id: HI3, channel_id: "815803718427082772", message_id: "2" + id },
});

test("catat pesan HI3: kode di pesan tersendiri sesudah pengantar 'expires soon'", () => {
  const pengantar = catatPesan(hi3("60", "glb-exchange-codes", "<@&1> <@&2> Hello, Captains! Here is the code for <:crystal:3> 350 from Hyperion Lounge. Use it quickly, this code expires soon! Otherwise, Ai-chan will take it back.", "2026-10-16T23:55:00Z"), new Map());
  assert.deepEqual(pengantar.kode, []);
  assert.equal(pengantar.kuota, 1);
  assert.equal(kanalAsal(pengantar), "815803718427082772");
  const kode = catatPesan(hi3("61", "glb-exchange-codes", "GODENTROPY", "2026-10-16T23:55:30Z"), new Map(), { sebelumnya: pengantar });
  assert.equal(kode.game, "hi3");
  assert.deepEqual(kode.kode, [{ code: "GODENTROPY", reward: null, endsAt: null }]);
  assert.equal(kode.kuota, 1);
  // Kode kedua beruntun ikut "expires soon"
  const kedua = catatPesan(hi3("62", "glb-exchange-codes", "TimeAlbum", "2026-10-16T23:58:00Z"), new Map(), { sebelumnya: kode });
  assert.deepEqual(kedua.kode.map((k) => k.code), ["TimeAlbum"]);
  assert.equal(kedua.kuota, 1);
});

test("catat pesan: satu kata kapital di channel biasa tanpa pengantar bukan kode", () => {
  const c = catatPesan(hi3("63", "glb-current-events", "MAINTENANCE", "2026-10-17T00:00:00Z"), new Map());
  assert.deepEqual(c.kode, []);
});

test("kode Discord: game per kode, umur pendek 'expires soon', pengumuman ulang menghidupkan", () => {
  const now = Date.parse("2026-12-20T00:00:00Z");
  const feed = { pesan: [
    { id: "1", waktu: "2026-12-19T00:00:00Z", game: "afka", platform: "mobile", url: "u1", kode: [{ code: "A7F3HZIR3Q" }, { code: "A7NP3SGEAV", game: "afkac" }] },
    { id: "2", waktu: "2026-12-16T00:00:00Z", game: "hi3", platform: "mobile", url: "u2", segeraMati: true, kode: [{ code: "GODENTROPY" }] },
    { id: "3", waktu: "2026-12-18T00:00:00Z", game: "hi3", platform: "mobile", url: "u3", kode: [{ code: "LAMA1", endsAt: "2026-12-18T12:00:00Z" }] },
    { id: "4", waktu: "2026-12-19T00:00:00Z", game: "hi3", platform: "mobile", url: "u4", kode: [{ code: "LAMA1", endsAt: "2026-12-25T00:00:00Z" }] },
  ] };
  const r = kodeDiscord(feed, { platform: "mobile", now, manual: [] });
  assert.deepEqual(r.aktif.get("afka").map((k) => k.code), ["A7F3HZIR3Q"]);
  assert.deepEqual(r.aktif.get("afkac").map((k) => [k.code, k.keluarga]), [["A7NP3SGEAV", ["afka", "afkac"]]]);
  // "expires soon" = tingkat 1: 4 hari > 2 hari aktif → CEK DULU (s.d. hari 7)
  assert.deepEqual(r.aktif.get("hi3").map((k) => [k.code, !!k.cekKuota]), [["GODENTROPY", true], ["LAMA1", false]]);
  assert.equal(r.lama.get("hi3"), undefined);
  assert.deepEqual(r.mati, []);
});

test("pindah game: kode resmi Companions keluar dari AFK Arena Classic", () => {
  const peta = petaPindahGame([{ game: "afkac", code: "A7NP3SGEAV", keluarga: ["afka", "afkac"] }, { game: "hi3", code: "X" }]);
  assert.deepEqual([...peta], [["afka:a7np3sgeav", "afkac"]]);
  const items = [{ game: "afka", gameName: "AFK Arena", code: "A7NP3SGEAV" }, { game: "afka", code: "7BH6PUM7YN" }];
  assert.deepEqual(pindahkanGame(items, peta, { afkac: { name: "AFK Arena: Companions" } }), [{ game: "afkac", gameName: "AFK Arena: Companions", code: "A7NP3SGEAV" }, { game: "afka", code: "7BH6PUM7YN" }]);
  assert.deepEqual([...pindahkanKunci(new Set(["afka:A7NP3SGEAV", "afka:LAIN"]), peta)], ["afkac:A7NP3SGEAV", "afka:LAIN"]);
});

test("pengumuman manual AFK: kode gambar dengan game & masa berlaku resmi", () => {
  const p = pesanManual().find((x) => x.url?.endsWith("1577455586218606769"));
  assert.deepEqual(p.kode, [
    { code: "A7F3HZIR3Q", reward: null, endsAt: "2026-12-31T15:59:00.000Z", dariGambar: true },
    { code: "A7NP3SGEAV", reward: null, endsAt: "2026-12-31T15:59:00.000Z", dariGambar: true, game: "afkac" },
  ]);
});

test("kode Discord: pengumuman baru tanpa hadiah memakai hadiah resmi pengumuman lama", () => {
  const feed = { pesan: [
    { id: "1", waktu: "2026-12-06T07:05:00Z", game: "nikki", platform: "mobile", url: "tweet", kode: [{ code: "ABIRTHDAYSONGFORNIKKI", reward: "Diamond 126", endsAt: "2026-12-31T15:59:59.000Z" }] },
    { id: "2", waktu: "2026-12-07T07:05:00Z", game: "nikki", platform: "mobile", url: "pearpal", kode: [{ code: "ABIRTHDAYSONGFORNIKKI", reward: null, endsAt: "2026-12-31T15:59:00.000Z" }] },
  ] };
  const [k] = kodeDiscord(feed, { platform: "mobile", now: Date.parse("2026-12-10T00:00:00Z"), manual: [] }).aktif.get("nikki");
  assert.deepEqual([k.url, k.reward, k.endsAt], ["pearpal", "Diamond 126", "2026-12-31T15:59:00.000Z"]);
});

// Tata letak nyata banner hadiah NIKKE WAVETOYOU2026 (Apple Vision, varian asli).
const B = (teks, x, y, w, h) => ({ teks, kotak: [x, y, w, h] });
const NIKKE = [
  B("SPECIAL REWARDS REVEALED!", 0.131, 0.216, 0.399, 0.082),
  B("WAVETOYOU2026", 0.571, 0.259, 0.258, 0.049),
  B("Allday Ticker", 0.573, 0.476, 0.059, 0.086),
  B("ADVANCED RECRUIT", 0.134, 0.678, 0.144, 0.025),
  B("VOUCHER ×10", 0.155, 0.705, 0.102, 0.022),
  B("GROWTH SET: 24H x1", 0.323, 0.678, 0.157, 0.025),
  B("DARLING FOR A DAY ×3", 0.514, 0.678, 0.169, 0.025),
  B("ULTRA BOOST MODULE", 0.708, 0.678, 0.167, 0.025),
  B("×50", 0.775, 0.705, 0.029, 0.022),
  B("*PLEASE LOG INTO THE GAME AND REDEEM THESE REWARDS BEFORE JULY 22, 2026, 23:59:59 (UTC+9).", 0.222, 0.766, 0.554, 0.024),
];
const HADIAH_NIKKE = "ADVANCED RECRUIT VOUCHER ×10 · GROWTH SET: 24H ×1 · DARLING FOR A DAY ×3 · ULTRA BOOST MODULE ×50";

test("hadiah dari gambar: caption dua baris disambung, urut seperti di banner", () => {
  assert.deepEqual(hadiahVarian(NIKKE), ["ADVANCED RECRUIT VOUCHER ×10", "GROWTH SET: 24H ×1", "DARLING FOR A DAY ×3", "ULTRA BOOST MODULE ×50"]);
  assert.equal(hadiahDariGambar([{ varian: [{ baris: NIKKE }, { baris: NIKKE }] }]), HADIAH_NIKKE);
});

test("hadiah dari gambar: varian tak sepakat atau tak ada butir ×N → tak ada hadiah", () => {
  const lain = NIKKE.map((b) => (b.teks === "×50" ? { ...b, teks: "×5O" } : b));
  assert.equal(hadiahDariGambar([{ varian: [{ baris: NIKKE }, { baris: lain }] }]), null);
  assert.equal(hadiahDariGambar([{ varian: [{ baris: THANKSGIVING }] }]), null);
});

// Bacaan nyata banner NIKKE MATIS2027GIFT, 27 Des 2026: bingkai pita terbaca "-" dan "^".
const matis = (kiri = "- Advanced Recruit Voucher x2^", kode = "MATIS2027GIFT") => ({ baris: [
  B("NEW YEAR SPECIAL LIVESTREAM", 0.14, 0.13, 0.72, 0.07), B("EXCLUSIVE REWARD II", 0.25, 0.22, 0.5, 0.07), B(kode, 0.38, 0.34, 0.24, 0.04),
  B(kiri, 0.26, 0.82, 0.21, 0.02), B("Skill Manual Box x2", 0.58, 0.82, 0.12, 0.02),
  B("* This CD-Key is valid until Wednesday, January 27, 2027, at 23:59 (UTC+9).", 0.27, 0.88, 0.46, 0.02), B("Mwahaha!", 0.45, 0.92, 0.1, 0.03),
] });

test("hadiah dari gambar: hiasan di ujung label tak membuang hadiahnya", () => {
  const dua = "Advanced Recruit Voucher ×2 · Skill Manual Box ×2";
  assert.equal(hadiahDariGambar([{ varian: [matis(), matis("Advanced Recruit Voucher x2")] }]), dua);
  // Satu varian tak membaca butir pertama → jangan tampilkan separuh.
  assert.equal(hadiahDariGambar([{ varian: [matis(), matis("Advanced Recruit Voucher")] }]), null);
});

test("kode di gambar beda ejaan dari teksnya → dilaporkan", () => {
  const g = (...k) => [{ varian: k.map((x) => matis(undefined, x)) }];
  assert.equal(kodeBedaGambar(g("COUNTERS2027GIFT", "COUNTERS2027GIFT"), "COUNTER2027GIFT"), "COUNTERS2027GIFT");
  assert.equal(kodeBedaGambar(g("COUNTER2027GIFT", "COUNTERS2027GIFT"), "COUNTER2027GIFT"), null);
  assert.equal(kodeBedaGambar(g("C0UNTER2027GIFT", "C0UNTER2027GIFT"), "COUNTER2027GIFT"), null);
  assert.equal(kodeBedaGambar(g("MATIS2027GIFT", "MATIS2027GIFT"), "DOROTHY2027GIFT"), null);
});

test("forward yang isinya cuma kode: gambarnya selalu dibaca, sepanjang apa pun kodenya", () => {
  for (const kanal of ["NIKKE #cd-keys", "NIKKE"]) for (const code of ["EDEN2027GIFT", "DOROTHY2027GIFT", "COUNTERS2027GIFT"]) {
    const p = catatPesan({
      id: "1", channel_id: "15", timestamp: "2026-12-27T10:12:00Z", content: "", embeds: [], author: { username: kanal },
      message_reference: { type: 1, guild_id: "946719263866101821", channel_id: "1037895627494916167", message_id: "2" },
      message_snapshots: [{ message: { content: code, embeds: [], attachments: [{ filename: "a.png", content_type: "image/png", url: "https://cdn/a.png" }] } }],
      masuk: { cara: "forward", asal: { game: "gov", platform: "mobile", server: "NIKKE" } },
    }, new Map());
    assert.equal(p.gambar, 1, `${kanal} ${code}`);
    if (kanal.includes("#")) assert.deepEqual(p.kode.map((k) => k.code), [code]);
  }
});

test("pasang hadiah: hanya untuk SATU kode tanpa hadiah", () => {
  assert.deepEqual(pasangHadiah([{ code: "WAVETOYOU2026", reward: null }], HADIAH_NIKKE), [{ code: "WAVETOYOU2026", reward: HADIAH_NIKKE, hadiahDariGambar: true }]);
  assert.deepEqual(pasangHadiah([{ code: "A", reward: "50 gems" }], HADIAH_NIKKE), [{ code: "A", reward: "50 gems" }]);
  assert.equal(pasangHadiah([{ code: "A" }, { code: "B" }], HADIAH_NIKKE).every((k) => !k.reward), true);
  assert.deepEqual(pasangHadiah([{ code: "A", reward: null }], null), [{ code: "A", reward: null }]);
});

test("catat pesan: satu kode tanpa hadiah + banner → gambar dibaca untuk hadiahnya", () => {
  const nikke = (id, deskripsi) => ({
    id, channel_id: "997", timestamp: "2026-06-27T10:52:00Z", content: "", embeds: [{ description: deskripsi, image: { url: "https://cdn/banner.jpg" } }],
    author: { username: "GODDESS OF VICTORY: NIKKE #game-news" }, message_reference: { guild_id: "946719263866101821", channel_id: "946719766758973460", message_id: "3" + id },
  });
  const c = catatPesan(nikke("70", "Use the CDK to claim your reward in-game!\n\nRedemption Code:\n「WAVETOYOU2026」\n\nRedemption Period\n📅 ~ 7/22 23:59 (UTC+9)"), new Map());
  assert.deepEqual(c.kode.map((k) => k.code), ["WAVETOYOU2026"]);
  assert.equal(c.gambar, 1);
  // Hadiah sudah di teks → gambar tak perlu dibaca
  const d = catatPesan(nikke("71", "Redemption Code: GEMS2026 - 300 Gems\nValid until 2026/7/22 23:59 (UTC+9)"), new Map());
  assert.equal(d.kode[0].reward, "300 Gems");
  assert.equal(d.gambar, undefined);
  // Hadiahnya ada tapi masa berlakunya tidak → mungkin tertulis di banner.
  assert.equal(catatPesan(nikke("72", "Redemption Code: GEMS2026 - 300 Gems"), new Map()).gambar, 1);
});

// Tata letak nyata banner kupon Blue Archive (Apple Vision): kode berupa KATA
// tanpa angka, tepat di bawah label "COUPON CODE".
const BL = (teks, kotak, kata = [[teks, kotak]]) => ({ teks, kotak, kata: kata.map(([t, k]) => ({ t, kotak: k })) });
const BA = (kode) => [
  BL("Blue Archive", [0.7179, 0.738, 0.0454, 0.0194], [["Blue", [0.7179, 0.738, 0.0159, 0.0188]], ["Archive", [0.7349, 0.7383, 0.0283, 0.019]]]),
  BL("Special", [0.7267, 0.8047, 0.0597, 0.0399]),
  BL("COUPON CODE", [0.8997, 0.879, 0.0538, 0.0123], [["COUPON", [0.8997, 0.879, 0.0322, 0.0123]], ["CODE", [0.9327, 0.879, 0.0207, 0.0123]]]),
  BL(kode, [0.8387, 0.8988, 0.1163, 0.0247]),
  BL("Can be used once per account", [0.8881, 0.9358, 0.0654, 0.0123]),
];
const tanpaLabel = (b) => b.filter((x) => x.teks !== "COUPON CODE");

test("OCR: kode KATA di bawah label COUPON CODE (Blue Archive) lolos bila semua varian sepakat", () => {
  const bentuk = bentukKode(["NEXON2022COMEBACK", "ILUVU2021SENSEI", "2021ARONACHAN", "MIRACLESBEGIN"]);
  const r = kodeDariGambar([{ varian: [{ baris: BA("KIRAKIRAERIKA") }, { baris: BA("KIRAKIRAERIKA") }, { baris: tanpaLabel(BA("KIRAKIRAERIKA")) }] }], { bentuk, gameLain: "ba" });
  assert.deepEqual(r, { kode: [{ code: "KIRAKIRAERIKA", game: "ba" }], ragu: [] });
  // Satu varian membaca beda → ragu
  const beda = kodeDariGambar([{ varian: [{ baris: BA("KIRAKIRAERIKA") }, { baris: BA("KIRAKlRAERIKA") }] }], { bentuk, gameLain: "ba" });
  assert.equal(beda.kode.length, 0);
  // Kata kapital TANPA label (judul banner) bukan kode
  const judul = [BL("CELEBRATION", [0.7, 0.8, 0.1, 0.03])];
  assert.deepEqual(kodeDariGambar([{ varian: [{ baris: judul }, { baris: judul }] }], { bentuk, gameLain: "ba" }).kode, []);
  // Label sebaris "COUPON CODE: X"
  const sebaris = [BL("COUPON CODE: HAPPYSENSEI", [0.5, 0.8, 0.2, 0.03], [["COUPON", [0.5, 0.8, 0.05, 0.03]], ["CODE:", [0.56, 0.8, 0.04, 0.03]], ["HAPPYSENSEI", [0.61, 0.8, 0.09, 0.03]]])];
  assert.deepEqual(kodeDariGambar([{ varian: [{ baris: sebaris }, { baris: sebaris }] }], { bentuk: bentukKode([]), gameLain: "ba" }).kode, [{ code: "HAPPYSENSEI", game: "ba" }]);
});

// ── Server multi-wilayah (7DS Grand Cross: Global / JP / KR) ───────────────
test("wilayah dari bahasa pengumuman; 'First 5,000 only' / 先着 / 선착순 = cepat habis", () => {
  assert.equal(wilayahTeks("先着5,000名様！隠されたクーポンイベントを公開します～！\nクーポンコードを入力すると、ダイヤを獲得できる！\n[『グラクロ』公式クーポンページ](https://coupon.netmarble.com/nanatsunotaizai)"), "JP");
  assert.equal(wilayahTeks("선착순 1,000명! 스페셜 히든 쿠폰 코드를 공개합니다~! 일찍 쿠폰 코드를 등록하는 모험가님이 다이아를 획득한다!"), "KR");
  assert.equal(wilayahTeks("First 5,000 only! The special hidden coupon code is now revealed~!"), null);
  assert.equal(wilayahTeks("Genshin Impact 「原神」 Version 6.2 codes: ABC123"), null);
  for (const t of ["First 5,000 only! The special hidden coupon code", "First-come, first-served Diamond", "先着5,000名様！", "선착순 1,000명!"]) assert.ok(SEGERA_MATI.test(t), t);
});

test("tweet 7DS: \"enter the coupon code '777INFINITE' to get …\"", () => {
  const r = kodeDariPengumuman("Simply log in to 7DS right now to receive 100 Diamonds!\nPlus, enter the coupon code '777INFINITE' to get 100 Super Awakening Coins", { asal: "x #social_feed" });
  assert.deepEqual(r.kode, [{ code: "777INFINITE", reward: "100 Super Awakening Coins", endsAt: null }]);
});

test("OCR kode tunggal: satu kata KAPITAL+angka di banner tanpa label (7DS Hidden Coupon)", () => {
  const banner = (kode) => [B("COUPON", [0.74, 0.7, 0.02, 0.15]), B("Official Discord", [0.79, 0.68, 0.1, 0.02]), B("Hidden Coupon", [0.8, 0.7, 0.08, 0.02]), B(kode, [0.79, 0.76, 0.07, 0.02]), B("10", [0.88, 0.76, 0.01, 0.02])];
  const bentuk = bentukKode(["777ENDAND", "777PERFECT", "777FLAME"]);
  assert.deepEqual(kodeDariGambar([{ varian: [{ baris: banner("7DS7THANNIV") }, { baris: banner("7DS7THANNIV") }] }], { bentuk, gameLain: "sdsgc" }), { kode: [{ code: "7DS7THANNIV", game: "sdsgc" }], ragu: [] });
  // Varian tak sepakat → ragu
  const r = kodeDariGambar([{ varian: [{ baris: banner("7DS7THANNIV") }, { baris: banner("7DS7THANNlV") }] }], { bentuk, gameLain: "sdsgc" });
  assert.equal(r.kode.length, 0);
  // Dua calon berbeda di satu gambar → bukan kode tunggal
  const dua = [...banner("7DS7THANNIV"), B("LV100BOX", [0.5, 0.5, 0.05, 0.02])];
  assert.equal(kodeDariGambar([{ varian: [{ baris: dua }, { baris: dua }] }], { bentuk, gameLain: "sdsgc" }).kode.length, 0);
});

const sds = (id, kanal, teks, waktu = "2026-05-21T05:00:00Z") => ({
  id, channel_id: "996", timestamp: waktu, content: "", embeds: [{ description: teks }],
  author: { username: `<The Seven Deadly Sins:Grand Cross> Official #${kanal}` }, message_reference: { guild_id: "1318390752849432607", channel_id: "13231187" + id, message_id: "4" + id },
});

test("catat pesan 7DS: pengumuman Jepang/Korea → wilayah JP/KR", () => {
  const jp = catatPesan(sds("80", "イベント", "先着5,000名様！隠されたクーポンイベントを公開します～！\nクーポンコード: SPRINGJP2026\nクーポンコードを見つけたらすぐ入力しよう！"), new Map());
  assert.equal(jp.wilayah, "JP");
  assert.equal(jp.kuota, 1);
  const gl = catatPesan(sds("81", "event_now", "First 5,000 only! The special hidden coupon code is now revealed~!\nCoupon Code: SPRINGJP2026"), new Map());
  assert.equal(gl.wilayah, undefined);
});

test("kode Discord: label wilayah hanya bila TAK pernah diumumkan untuk global", () => {
  const now = Date.parse("2026-05-22T00:00:00Z");
  const p = (id, wilayah, code) => ({ id, waktu: "2026-05-21T05:00:00Z", game: "sdsgc", platform: "mobile", url: id, ...(wilayah ? { wilayah } : {}), kode: [{ code }] });
  const r = kodeDiscord({ pesan: [p("1", "JP", "7THJOURNEY"), p("2", "KR", "7THJOURNEY"), p("3", null, "7THJOURNEY"), p("4", "JP", "JPONLY2026"), p("5", "KR", "JPONLY2026")] }, { platform: "mobile", now, manual: [] });
  const per = Object.fromEntries(r.aktif.get("sdsgc").map((k) => [k.code, k.regions ?? null]));
  assert.deepEqual(per, { "7THJOURNEY": null, JPONLY2026: ["JP", "KR"] });
  // Juga dicatat situs global → label dilepas
  assert.deepEqual(lepasWilayahBilaUmum([{ game: "sdsgc", code: "JPONLY2026", regions: ["JP"] }], [{ game: "sdsgc", code: "jponly2026" }]), [{ game: "sdsgc", code: "JPONLY2026" }]);
  assert.deepEqual(lepasWilayahBilaUmum([{ game: "sdsgc", code: "JPONLY2026", regions: ["JP"] }], []), [{ game: "sdsgc", code: "JPONLY2026", regions: ["JP"] }]);
});

// ── Server Discord komunitas (tak terbukti resmi: Diablo Immortal) ──────────
test("server komunitas: kodenya bersumber 'Discord komunitas', bukan 'Discord resmi'", async () => {
  const { fetchDiscordResmi, perkayaLama, SUMBER_KOMUNITAS } = await import("../src/sources/discord-resmi.mjs");
  const { writeFile, mkdtemp } = await import("node:fs/promises");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const m = {
    id: "90", channel_id: "995", timestamp: new Date(Date.now() - 864e5).toISOString(), content: "Use code __HELLSPAWN__ to recieve:\n• 1x Legendary Crest\n• 6x Ruby",
    author: { username: "Diablo Immortal #announcements" }, message_reference: { guild_id: "1306678804848185344", channel_id: "1316441201821483008", message_id: "590" },
  };
  const c = catatPesan(m, new Map());
  assert.equal(c.game, "diablo");
  assert.equal(c.komunitas, true);
  const dir = await mkdtemp(join(tmpdir(), "kodegg-uji-"));
  const feedPath = join(dir, "feed.json");
  await writeFile(feedPath, JSON.stringify({ pesan: [c] }));
  const r = await fetchDiscordResmi({ games: { diablo: { name: "Diablo Immortal" } }, feedPath });
  const it = r.items.find((x) => x.game === "diablo");
  assert.equal(it.source, SUMBER_KOMUNITAS);
  assert.equal(it.reward, "1x Legendary Crest, 6x Ruby");
  // Pengumuman lama komunitas hanya menambah sumber "Discord komunitas"
  const items = [{ game: "diablo", code: "OLDCODE", sources: ["pocketgamer"] }];
  perkayaLama(items, [{ game: "diablo", code: "OLDCODE", url: "u", komunitas: true }]);
  assert.deepEqual(items[0].sources, ["pocketgamer", "Discord komunitas"]);
});

test("arsip: pengumuman 'mati' langsung ke mati; kuota kecil lewat 2 hari → habis (tetap mengonfirmasi)", () => {
  const now = Date.parse("2026-12-17T00:00:00Z");
  const p = (id, waktu, code, extra = {}) => ({ id, waktu, game: "sdsgc", platform: "mobile", url: id, kode: [{ code }], ...extra });
  const r = kodeDiscord({ pesan: [
    p("1", "2025-12-26T08:00:00Z", "7DS7THANNIV", { mati: true }),
    p("2", "2026-12-06T15:00:00Z", "THX40K", { segeraMati: true }),
    p("3", "2026-12-16T15:00:00Z", "FRESH5K", { segeraMati: true }),
  ] }, { platform: "mobile", now, manual: [] });
  assert.deepEqual(r.mati.map((k) => k.code), ["7DS7THANNIV"]);
  // tingkat 1: CEK DULU s.d. hari 7 → habis sejak 13 Des
  assert.deepEqual(r.habis.map((k) => [k.code, k.habisSejak]), [["THX40K", "2026-12-13T15:00:00.000Z"]]);
  assert.deepEqual(r.lama.get("sdsgc").map((k) => k.code), ["THX40K"], "masih bisa mengonfirmasi sumber lain");
  assert.deepEqual(r.aktif.get("sdsgc").map((k) => k.code), ["FRESH5K"]);
  // Diumumkan ulang tanpa kuota → tak lagi habis
  const r2 = kodeDiscord({ pesan: [p("2", "2026-12-06T15:00:00Z", "THX40K", { segeraMati: true }), p("4", "2026-12-15T00:00:00Z", "THX40K")] }, { platform: "mobile", now, manual: [] });
  assert.deepEqual(r2.habis, []);
});

// ── Kuota bertingkat + arsip lewat vote (aturan pemilik situs 17 Des 2026) ──
test("tingkat kuota: ≤10k=1, ≤50k=2, ≤200k=3, >200k biasa; first-come / expires soon = 1", () => {
  assert.equal(tingkatKuota("First 5,000 only!"), 1);
  assert.equal(tingkatKuota("มี 40,000 สิทธิ์"), 2);
  assert.equal(tingkatKuota("SANTA (first 100,000 players)"), 3);
  assert.equal(tingkatKuota("limited to the first 500,000 redemptions"), null);
  assert.equal(tingkatKuota("this code expires soon!"), 1);
  assert.equal(tingkatKuota("มีแค่ 5,000 สิทธิ์ ใครมาก่อนได้ก่อน"), 1);
  assert.equal(tingkatKuota("Gift Code: ABC123"), null);
});

test("kuota tingkat 2: aktif 4 hari → CEK DULU s.d. hari 14 → arsip; vote ✕ massal → langsung mati", () => {
  const p = (id, waktu, code) => ({ id, waktu, game: "native-southerner", platform: "roblox", url: id, kuota: 2, kode: [{ code }] });
  const pesan = [p("1", "2026-12-14T00:00:00Z", "BARU"), p("2", "2026-12-08T00:00:00Z", "CEK"), p("3", "2026-12-01T00:00:00Z", "TUA"), p("4", "2026-12-15T00:00:00Z", "DIVOTE")];
  const r = kodeDiscord({ pesan }, { platform: "roblox", now: Date.parse("2026-12-17T00:00:00Z"), manual: [], divote: new Set(["native-southerner:divote"]) });
  const aktif = Object.fromEntries(r.aktif.get("native-southerner").map((k) => [k.code, !!k.cekKuota]));
  assert.deepEqual(aktif, { BARU: false, CEK: true });
  assert.deepEqual(r.habis.map((k) => [k.code, k.habisSejak]), [["TUA", "2026-12-15T00:00:00.000Z"]]);
  assert.deepEqual(r.mati.map((k) => [k.code, !!k.divote]), [["DIVOTE", true]]);
});

test("vote kuota: ≥10 perangkat DAN ≥10 jaringan ✕, ✕ > ✓; cari rincian tak peka huruf", async () => {
  const { lolosVote, cariRinci, kunciHalaman } = await import("../src/vote-kuota.mjs");
  assert.equal(lolosVote([12, 10, 3]), true);
  assert.equal(lolosVote([12, 9, 0]), false, "satu Wi-Fi banyak perangkat tak cukup");
  assert.equal(lolosVote([9, 9, 0]), false);
  assert.equal(lolosVote([10, 10, 15]), false, "lebih banyak yang bilang jalan");
  assert.equal(lolosVote(null), false);
  assert.deepEqual(cariRinci({ "7thJourney": [1, 1, 0] }, "7THJOURNEY"), [1, 1, 0]);
  assert.equal(kunciHalaman("roblox", "native-southerner"), "roblox/native-southerner");
  assert.equal(kunciHalaman("mobile", "seven-deadly-sins-grand-cross"), "game/seven-deadly-sins-grand-cross");
});

test("kode > 60 huruf di pengumuman resmi → ragu → alarm cek-kode (email)", async () => {
  const { perluCek } = await import("../src/alarm-kode-discord.mjs");
  const panjang = "ThisIsAnAbsurdlyLongJokeCodeThatGoesOnAndOnForMoreThanSixtyLetters";
  const m = { id: "77", channel_id: "999", timestamp: "2026-12-20T10:00:00Z", content: `use the code \`${panjang}\` for 5 points`, embeds: [],
    author: { username: "Evade #announcements" }, message_reference: { guild_id: "796246474589470761", channel_id: "1352059967896555631", message_id: "177" } };
  const c = catatPesan(m, new Map());
  assert.equal(c.game, "evade");
  assert.deepEqual(c.kode, []);
  assert.deepEqual(c.ragu.map((r) => r.code), [panjang]);
  const cek = perluCek([c], Date.parse("2026-12-20T11:00:00Z"));
  assert.equal(cek.length, 1);
  assert.match(cek[0].alasan[0], /lebih dari batas 60/);
});

test("pesan FORWARD dibaca dari message_snapshots; promosi game Roblox lain → kodenya ditahan (alarm)", async () => {
  const { teksPesan } = await import("../src/sources/discord.mjs");
  assert.match(teksPesan({ content: "", message_snapshots: [{ message: { content: "<@&5> New Code:\nTHANKSFORTHESUPPORT" } }] }), /THANKSFORTHESUPPORT/);
  const ACX = "1216386578856022066";
  const kita = new Map();
  kita.tempat = new Map([["anime-crusaders", new Set(["107573139811370"])]]);
  const pesan = (id, content) => ({ id, channel_id: "999", timestamp: "2026-12-20T10:00:00Z", content, embeds: [],
    author: { username: "Anime Crusaders X #「📯」sub-anncs" }, message_reference: { guild_id: ACX, channel_id: "1399381660977598575", message_id: "1" + id } });
  const promo = catatPesan(pesan("81", "Its a Black Clover game, use these codes for lots of rewards:\n\n\"UPDATE1!\" | \"10KLIKES!\"\n\nGame Link: https://www.roblox.com/games/134963296781989/Clover-Origins"), kita);
  assert.deepEqual(promo.kode, []);
  assert.deepEqual(promo.ragu.map((r) => r.code), ["UPDATE1!", "10KLIKES!"]);
  assert.match(promo.ragu[0].alasan, /game Roblox lain/);
  const sendiri = catatPesan(pesan("82", "Use Code: **CHOPPAAAA** for 150 Rerolls\n\nGame Link: https://www.roblox.com/games/107573139811370/Anime-Crusaders"), kita);
  assert.deepEqual(sendiri.kode.map((k) => k.code), ["CHOPPAAAA"]);
  assert.equal(sendiri.ragu, undefined);
});

test("jalur cepat: picu run bot lengkap hanya bila ada kode resmi belum aktif, gambar OCR, atau kode ragu", async () => {
  const { pemicuCepat } = await import("../baca-discord.mjs");
  const kita = new Map([["anime-crusaders", new Map([["choppaaaa", "aktif"], ["lama1", "arsip"]])]]);
  assert.deepEqual(pemicuCepat([], kita), []);
  assert.deepEqual(pemicuCepat([{ jenis: "follow", game: "anime-crusaders", kode: [{ code: "X" }] }], kita), [], "Follow baru bukan alasan");
  assert.deepEqual(pemicuCepat([{ game: "anime-crusaders", kode: [{ code: "CHOPPAAAA" }] }], kita), [], "sudah aktif di data");
  assert.deepEqual(pemicuCepat([{ game: "anime-crusaders", kode: [{ code: "DELAYSADERSCHRISTMAS" }] }], kita), ["kode baru anime-crusaders:DELAYSADERSCHRISTMAS"]);
  assert.deepEqual(pemicuCepat([{ game: "anime-crusaders", kode: [{ code: "LAMA1" }] }], kita), ["kode baru anime-crusaders:LAMA1"], "diumumkan ulang sesudah diarsipkan");
  assert.deepEqual(pemicuCepat([{ game: "afka", kode: [], gambar: 1 }], kita), ["gambar untuk OCR (afka)"]);
  assert.deepEqual(pemicuCepat([{ game: "evade", kode: [], ragu: [{ code: "PANJANG" }] }], kita), ["kode ragu evade:PANJANG"]);
  assert.deepEqual(pemicuCepat([{ game: null, server: "?", kode: [] }], kita), [], "pesan tanpa kode");
});

test("kode resmi baru dari Discord (penentu deploy): hanya kode yang belum aktif, bukan gambar/ragu/Follow", async () => {
  const { kodeResmiBaru } = await import("../baca-discord.mjs");
  const kita = new Map([["anime-crusaders", new Map([["choppaaaa", "aktif"]])]]);
  assert.deepEqual(kodeResmiBaru([
    { jenis: "follow", game: "anime-crusaders", kode: [{ code: "X1" }] },
    { game: "anime-crusaders", kode: [{ code: "CHOPPAAAA" }, { code: "DELAYSADERSCHRISTMAS" }] },
    { game: "afka", kode: [], gambar: 1 },
    { game: "evade", kode: [], ragu: [{ code: "PANJANG" }] },
    { game: "afka", kode: [{ code: "a7np3sgeav", game: "afkac" }] },
  ], kita), ["anime-crusaders:DELAYSADERSCHRISTMAS", "afkac:a7np3sgeav"]);
});

test("jumlah hadiah di banner (x30000) bukan kode — Tears of Themis Snuggy Gifts 18 Des 2026", () => {
  for (const x of ["X30000", "x80", "×1", "x30,000", "X3OOOO"]) assert.equal(jumlahSaja(x), true, x);
  for (const x of ["X1Y2Z3", "XMAS26", "7DS7THANNIV", "TQR1LHVMAJ", "X30000A"]) assert.equal(jumlahSaja(x), false, x);
  const b = (t, y) => ({ teks: t, kotak: [0.1, y, 0.3, 0.05], kata: [{ t, kotak: [0.1, y, 0.3, 0.05] }] });
  const banner = [b("X80", 0.2), b("X1", 0.4), b("X30000", 0.6), b("TEARS OF THEMIS", 0.8)];
  // Persis kejadiannya: satu-satunya kata KAPITAL+angka ≥6 huruf, sama di semua varian.
  assert.deepEqual(kodeDariGambar([{ varian: [{ baris: banner }, { baris: banner }] }], { bentuk: bentukKode([]), gameLain: "tot" }).kode, []);
  // Panjangnya kebetulan lazim untuk game itu → tetap bukan kode.
  assert.equal(rapikanKata("X30000", { panjang: new Set([6]), n: 5 }), null);
  // Catatan feed yang terlanjur memuatnya tak dipakai lagi; kode TEKS tak tersentuh.
  const p = (kode) => ({ id: "1", game: "tot", platform: "mobile", waktu: "2026-12-18T02:02:49Z", kode });
  const now = Date.parse("2026-12-18T05:00:00Z");
  const baca = (kode) => [...kodeDiscord({ pesan: [p(kode)] }, { platform: "mobile", now, manual: [] }).aktif.values()].flat().map((k) => k.code);
  assert.deepEqual(baca([{ code: "X30000", reward: null, endsAt: null, dariGambar: true }]), []);
  assert.deepEqual(baca([{ code: "TQR1LHVMAJ", reward: null, endsAt: null }]), ["TQR1LHVMAJ"]);
});

test("label mode dari situs editorial memindahkan kode ke game yang benar (memuplay '(Companions)', 18 Des 2026)", () => {
  const it = (code, reward, game = "afka") => ({ game, code, reward, gameName: "AFK Arena" });
  const items = [it("goafkxdanmachi", "rewards (Classic)"), it("afkxdanmachigo", "rewards (Companions)"), it("AFKCREATOR26R8N5X2", "rewards (Companions)"),
    it("graveborn", "Gallant Souls"), it("A7F3HZIR3Q", "rewards (Companions)"), it("DUALABEL", "rewards (Classic)"), it("DUALABEL", "rewards (Companions)"),
    it("LAIN", "Skin (Classic)", "wos")];
  // A7F3HZIR3Q diumumkan resmi sebagai Classic → label situs kalah.
  const resmi = [{ game: "afka", code: "A7F3HZIR3Q", keluarga: ["afka", "afkac"] }];
  const peta = petaPindahLabel(items, resmi);
  assert.equal(peta.get("afka:afkxdanmachigo"), "afkac");
  assert.equal(peta.get("afka:afkcreator26r8n5x2"), "afkac");
  for (const k of ["goafkxdanmachi", "graveborn", "a7f3hzir3q", "dualabel"]) assert.equal(peta.has(`afka:${k}`), false, k);
  assert.equal([...peta.keys()].some((k) => k.startsWith("wos:")), false);

  const hasil = lepasLabelMode(pindahkanGame(items, peta, { afkac: { name: "AFK Arena: Companions" } }));
  assert.deepEqual(hasil.slice(0, 4).map((x) => [x.game, x.code, x.reward]), [
    ["afka", "goafkxdanmachi", null], ["afkac", "afkxdanmachigo", null], ["afkac", "AFKCREATOR26R8N5X2", null], ["afka", "graveborn", "Gallant Souls"]]);
  assert.equal(hasil[1].gameName, "AFK Arena: Companions");
  assert.equal(hasil.at(-1).reward, "Skin (Classic)"); // game tanpa mode tak disentuh
  // Hadiah sungguhan tetap utuh, hanya labelnya yang lepas.
  assert.equal(lepasLabelMode([it("X1", "Diamonds ×500 (Companions)", "afkac")])[0].reward, "Diamonds ×500");
});

test("vote: kode resmi tanpa tanggal diarsipkan, diumumkan ulang → hidup lagi", async () => {
  const { pilihMati, petaVote, matiOlehVote } = await import("../src/vote-kuota.mjs");
  const now = Date.parse("2026-12-18T00:00:00Z");
  const calon = [{ game: "sxs", code: "SXSTENSURA", kunci: "game/sword-x-staff", dari: "discord" }, { game: "x", code: "Desk1", kunci: "roblox/x", dari: "deskripsi", sejak: "2026-12-01T00:00:00Z" }, { game: "x", code: "AMAN", kunci: "roblox/x", dari: "deskripsi" }];
  const suara = { SXSTENSURA: [12, 11, 2], Desk1: [10, 10, 0], AMAN: [12, 11, 40] };
  const baru = pilihMati(calon, (c) => suara[c.code], {}, now);
  assert.deepEqual(Object.keys(baru), ["sxs:sxstensura", "x:desk1"]);
  assert.equal(baru["x:desk1"].dari, "deskripsi");
  const peta = petaVote(baru);
  assert.equal(matiOlehVote(peta, "x", "DESK1", "2026-12-01T00:00:00Z"), true);
  assert.equal(matiOlehVote(peta, "x", "Desk1", "2026-12-20T00:00:00Z"), false, "ditulis lagi sesudah vote");
  const p = (id, waktu) => ({ id, game: "sxs", platform: "mobile", waktu, kode: [{ code: "SXSTENSURA", reward: null, endsAt: null }] });
  const aktif = (pesan) => [...kodeDiscord({ pesan }, { platform: "mobile", now: Date.parse("2026-12-21T00:00:00Z"), manual: [], divote: peta }).aktif.values()].flat().map((k) => k.code);
  assert.deepEqual(aktif([p("1", "2026-12-01T10:00:00Z")]), []);
  assert.deepEqual(aktif([p("1", "2026-12-01T10:00:00Z"), p("2", "2026-12-20T10:00:00Z")]), ["SXSTENSURA"]);
  // Suara lama tak langsung mematikannya lagi.
  assert.deepEqual(pilihMati(calon, (c) => suara[c.code], baru, now + 864e5), {});
});

test("hadiah: rangkuman tanpa jumlah tak menimpa hadiah tiap kode (NIKKE, 27 Des 2026)", () => {
  const p = (id, waktu, kode) => ({ id, waktu, game: "gov", platform: "mobile", url: `https://discord.com/channels/1/2/${id}`, cuplikan: "", kode });
  const semua = "Advanced Recruit Vouchers + Burst Manual Boxes", now = Date.parse("2026-12-27T12:00:00Z");
  const baca = (...pesan) => Object.fromEntries((kodeDiscord({ pesan }, { platform: "mobile", manual: [], now }).aktif.get("gov") ?? []).map((k) => [k.code, k.reward]));
  const awal = p("1", "2026-12-27T10:00:00Z", [{ code: "EDEN2027GIFT", reward: "Ultra Boost Module ×50" }]);
  assert.deepEqual(baca(awal, p("2", "2026-12-27T11:00:00Z", [{ code: "EDEN2027GIFT", reward: semua }, { code: "GODDESS2027GIFT", reward: semua }])), { EDEN2027GIFT: "Ultra Boost Module ×50", GODDESS2027GIFT: semua });
  // Hadiah berjumlah, atau yang cuma disebut untuk satu kode, tetap memperbarui yang lama.
  assert.equal(baca(awal, p("2", "2026-12-27T11:00:00Z", [{ code: "EDEN2027GIFT", reward: "Gems ×100" }, { code: "B2027GIFT", reward: "Gems ×100" }])).EDEN2027GIFT, "Gems ×100");
  assert.equal(baca(awal, p("2", "2026-12-27T11:00:00Z", [{ code: "EDEN2027GIFT", reward: "Recruit Voucher" }])).EDEN2027GIFT, "Recruit Voucher");
});
