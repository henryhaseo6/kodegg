// Pembaca pengumuman Discord lintas bahasa, masa berlaku, huruf kembar, dan jalur
// gambar (audit 18 Des 2026). Contoh = bentuk kalimat pengumuman resmi.
import test from "node:test";
import assert from "node:assert/strict";
import { bahasaTeks, hurufBiasa } from "../src/discord-bahasa.mjs";
import { kodeDariPengumuman, infoKuota, bukanKode } from "../src/discord-kode.mjs";
import { pastikanKembar } from "../src/discord-kembar.mjs";
import { kodeDariGambar, bentukKode, infoGambar, hadiahDariGambar, konfirmasiTertahan } from "../src/discord-ocr.mjs";
import { gabungUlang, catatPesan } from "../baca-discord.mjs";
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";
import { perluCek } from "../src/alarm-kode-discord.mjs";

const W = "2026-12-08T12:00:00Z";
const baca = (t, o = {}) => kodeDariPengumuman(t, { asal: "Game #news", waktu: W, ...o });
const ringkas = (t, o) => baca(t, o).kode.map((k) => [k.code, k.endsAt]);

test("bahasa: aksara, kata khas, dan teks pendek", () => {
  const C = { ja: "シリアルコード：ABC", ko: "리딤 코드를 선물해 드립니다", th: "โค้ดใหม่มาแล้ว", zh: "各位老師，兌換碼來了", ru: "Подарочный код для игроков", de: "Der Gutscheincode ist da, gültig bis morgen", it: "Codice regalo: X\nRicompense: 500 gemme", id: "Kode redeem baru, berlaku sampai besok", en: "New code is out for everyone" };
  for (const [b, t] of Object.entries(C)) assert.equal(bahasaTeks(t), b, t);
  assert.equal(hurufBiasa("𝗚𝗶𝗳𝘁 𝗖𝗼𝗱𝗲: ＡＢＣ"), "Gift Code: ABC");
});

test("kode + masa berlaku dalam 14 bahasa", () => {
  const C = [
    ["交換コード：WINTERJP26\n有効期限：2026年12月31日(木) 23:59まで（JST）", "WINTERJP26", "2026-12-31T14:59:59.000Z"],
    ["GIFT CODE\n\nTEYVATFUYU777\n\n・12月22日 正午（日本時間）に受付終了", "TEYVATFUYU777", "2026-12-22T03:00:00.000Z"],
    ["■ 교환 코드 : GYEOULBAM26\n■ 유효 기간 : 2026. 12. 10.(목) 13:00 ~ 2026. 12. 18.(금) 12:00 (KST)", "GYEOULBAM26", "2026-12-18T03:00:00.000Z"],
    ["兌換碼：WINTERTW26\n使用期限至12/18(五) 22:59 (UTC+8)為止", "WINTERTW26", "2026-12-18T14:59:59.000Z"],
    ["โค้ดแลกรางวัล: WINTERTH26\nหมดเขต 31 ธันวาคม 2569 เวลา 23:59 น.", "WINTERTH26", "2026-12-31T16:59:59.000Z"],
    ["Gutscheincode: WEIHNACHTSHELD\nGültigkeitszeitraum: 17. Dezember 2026 bis 6. Januar 2027, 23:59 Uhr (UTC+1)", "WEIHNACHTSHELD", "2027-01-06T22:59:59.000Z"],
    ["Voici le code d’échange : MIRALANDNOEL\nÀ utiliser avant le dimanche 13 décembre à 17 h 00 (UTC+1)", "MIRALANDNOEL", "2026-12-13T16:00:00.000Z"],
    ["Código de canje: HOGUERAFUERTE\nVálido hasta el 17 de diciembre a las 11:59 p. m. (UTC-5)", "HOGUERAFUERTE", "2026-12-18T04:59:59.000Z"],
    ["Código de resgate: LACODEFITA26\nVálido até domingo, 13/12/2026, às 13h (UTC-3)", "LACODEFITA26", "2026-12-13T16:00:00.000Z"],
    ["Codice regalo: **GELOPOLARE**\nScadenza: 23/12/2026, ore 23:59 UTC", "GELOPOLARE", "2026-12-23T23:59:59.000Z"],
    ["Подарочный код: `MOROZKO2026`\nДействителен до 13 декабря 2026 г., 19:00 (МСК, UTC+3)", "MOROZKO2026", "2026-12-13T16:00:00.000Z"],
    ["Hediye kodu: `KISRUZGARI`\nGeçerlilik: 13 Aralık 2026 – 27 Aralık 2026, 23:59 (UTC+3)", "KISRUZGARI", "2026-12-27T20:59:59.000Z"],
    ["Mã quà tặng: TUYETROI26\nHạn sử dụng: đến 23:59 ngày 20/12/2026 (UTC+7)", "TUYETROI26", "2026-12-20T16:59:59.000Z"],
    ["Kode redeem: KOMANDANHEBAT\nBerlaku sampai 26 Desember 2026, 23:59 WIB", "KOMANDANHEBAT", "2026-12-26T16:59:59.000Z"],
  ];
  for (const [t, k, w] of C) assert.deepEqual(ringkas(t), [[k, w]], t);
});

test("kata 'kode' yang bukan kode hadiah tak pernah jadi kode", () => {
  for (const t of [
    "We fixed error code `LOGIN_4012` on Android.",
    "Creator codes such as `ROVERCAST` only support creators in the top-up store. They are not gift codes.",
    "Use code WINTER20 at checkout for 20% off all merch!",
    "Estamos investigando el código de error `LOGIN_4012` que aparece en Android.",
    "ディスコードのルールを守ってください。フレンドコード：ABCD1234",
    "Join our private server code: XK29DJ3",
    "New code at 15K Likes!\n🚀 BOOSTS\n+25% gems if you join the group",
    "Go to `Settings` > `Account` > `Redeem Code`",
    "Patch VERSION35 is live! Codes are coming soon.",
  ]) assert.deepEqual(baca(t).kode, [], t);
  for (const x of ["X30000", "2026-12-31", "UTC+8", "banner.png"]) assert.ok(bukanKode(x), x);
});

test("kode mati, ralat, dan pengganti: yang salah tak ikut tampil", () => {
  const C = [
    ["SANTA25 has expired, but the code SANTA26 is still active!", ["SANTA26"], ["SANTA25"]],
    ["The following gift codes have expired and can no longer be redeemed:\n• PUMPKINPIE\n• SPOOKYFARM\nNew codes will be shared in our livestream.", [], ["PUMPKINPIE", "SPOOKYFARM"]],
    ["⚠️ Correction : le bon code d’échange est VAGUEDIVOIRE, et non VAGUEDIVOIR comme indiqué plus tôt.", ["VAGUEDIVOIRE"], ["VAGUEDIVOIR"]],
    ["[정정 안내] 쿠폰 코드에 오타가 있어 바로잡습니다.\n\n7DSGYEOL30 (X)\n7DSGYEOUL30 (O)", ["7DSGYEOUL30"], ["7DSGYEOL30"]],
    ["El código HOGUERA2026 ha sido desactivado y sustituido por **HOGUERAFUERTE**.", ["HOGUERAFUERTE"], ["HOGUERA2026"]],
    ["Hinweis: Der Geschenkcode HERBSTFEUER ist am 10.12.2026 abgelaufen.", [], ["HERBSTFEUER"]],
  ];
  for (const [t, hidup, mati] of C) { const r = baca(t); assert.deepEqual(r.kode.map((k) => k.code), hidup, t); assert.deepEqual(r.mati ?? [], mati, t); }
});

test("masa berlaku event/undian/skin bukan masa berlaku kode; tiap kode memakai tanggalnya", () => {
  assert.deepEqual(ringkas("New code: FROST26\nThe Santa skin is available until December 20!"), [["FROST26", null]]);
  assert.deepEqual(ringkas("◆イベント\n開催期間：2026年12月10日 13:00 ～ 12月31日 4:59\n\n◆交換コード\nSEIYANOSHOUKO\nコード有効期間：2026年12月5日 11:00 ～ 12月26日 12:59（JST）"), [["SEIYANOSHOUKO", "2026-12-26T03:59:59.000Z"]]);
  assert.deepEqual(ringkas("📦 STORMSYNDROME | Clear Drop ×60 | until Dec 24, 04:59 (UTC-5)\n📦 VERTINSUITCASE | Unilog ×1 | until Jan 14, 04:59 (UTC-5)"), [["STORMSYNDROME", "2026-12-24T09:59:59.000Z"], ["VERTINSUITCASE", "2027-01-14T09:59:59.000Z"]]);
  // Jam 12 & musim panas/dingin AS
  assert.deepEqual(ringkas("Code: MERRYE7XMAS\nAvailable until January 7th, 2027, 6:59 PM PST"), [["MERRYE7XMAS", "2027-01-08T02:59:59.000Z"]]);
});

test("hadiah verbatim: kata Voucher/Coupon dan teks Indonesia tak ikut diterjemahkan", () => {
  assert.equal(baca("Kode: FFXMAS26INDO\nHadiah: 2x Weapon Royale Voucher").kode[0].reward, "2x Weapon Royale Voucher");
  assert.equal(baca("CDK: **KOMANDANHEBAT**\nIsi: 300 Gem untuk semua\nAda kode gratis nih buat kamu!").kode[0].reward, "300 Gem untuk semua");
  assert.equal(baca("New code: FROST26\nRewards: 5x Summon Coupons, 300 Gems").kode[0].reward, "5x Summon Coupons, 300 Gems");
  assert.equal(baca("リディームコード：WINTERJP26\n報酬：原石×60").kode[0].reward, null);
});

test("kuota dalam banyak bahasa", () => {
  const C = { "Code: X1Y2Z3\nOnly the first 5,000 players!": 5000, "交換コード：X1Y2Z3\n先着3,000名様まで": 3000, "리딤코드: X1Y2Z3\n먼저 입력하신 7,000명까지만 받을 수 있습니다.": 7000, "兌換碼：X1Y2Z3\n限量3000名": 3000, "Gutscheincode: X1Y2Z3\nNur die ersten 20.000 Einlösungen zählen.": 20000, "Подарочный код: X1Y2Z3\nКод смогут использовать только первые 1 000 игроков!": 1000, "Codice regalo: X1Y2Z3\nRiservato ai primi 1.200 giocatori": 1200 };
  for (const [t, n] of Object.entries(C)) assert.equal(infoKuota(t)?.jumlah, n, t);
  assert.equal(infoKuota("Code: X1Y2Z3\nCan be used 1 time per account"), null);
  assert.equal(infoKuota("First 100 players to join win Robux! New update is live"), null);
});

test("huruf kembar O/0 & I/1: pasti dari polanya, atau ditahan", () => {
  assert.deepEqual(pastikanKembar("GOBBLE26"), { code: "GOBBLE26" });
  assert.deepEqual(pastikanKembar("WINTERJP26"), { code: "WINTERJP26" });
  assert.ok(pastikanKembar("2LD0OT22XZPA").ragu);
  assert.ok(pastikanKembar("NIKKEIST").ragu);
  assert.deepEqual(pastikanKembar("2LD0OT22XZPA", ["2LD0OT22XZPA"]), { code: "2LD0OT22XZPA" });
});

// Hasil OCR lengkap (varian + potong + kalimat) untuk satu gambar.
const brs = (t, y) => ({ teks: t, kotak: [0.2, y, 0.4, 0.05], kata: t.split(" ").map((k, i) => ({ t: k, kotak: [0.2 + i * 0.1, y, 0.09, 0.05] })) });
const gambar = (teks, potong, kalimat = teks) => { const b = (x) => x.map((t, i) => brs(t, 0.1 + i * 0.07)); return { varian: [{ baris: b(teks) }, { baris: b(teks) }], potong, kalimat: [{ baris: b(kalimat) }, { baris: b(kalimat) }] }; };
const opsi = { bentuk: bentukKode([]), gameLain: "x" };

test("gambar: kode lolos hanya bila potongannya sepakat dan gambarnya bicara soal kode", () => {
  const ok = gambar(["REDEEM CODE", "GOBBLE26"], [{ t: "GOBBLE26", baca: ["GOBBLE26", "GOBBLE26", "GOBBLE26", "GOBBLE26"] }]);
  assert.deepEqual(kodeDariGambar([ok], opsi).kode, [{ code: "GOBBLE26", game: "x" }]);
  // Gambar utuh konsisten salah, potongannya benar → ditahan (7DS8THANNIV berhuruf Georgia).
  const beda = gambar(["COUPON CODE", "7DSSTHANNIV"], [{ t: "7DSSTHANNIV", baca: ["7DS8THANNIV", "7DS8THANNIV", "7DS8THANNIV"] }]);
  assert.deepEqual(kodeDariGambar([beda], opsi).kode, []);
  // Banner event tanpa kata kode → bukan gambar kode, tanpa alarm.
  const event = gambar(["WINTER UPDATE VERSION35", "LOGIN REWARDS"], [{ t: "VERSION35", baca: ["VERSION35", "VERSION35", "VERSION35"] }]);
  assert.deepEqual(kodeDariGambar([event], opsi), { kode: [], ragu: [], tanpaKode: true });
  assert.deepEqual(perluCek([{ id: "1", waktu: W, gambar: 1, kode: [], ocr: { selesai: true, tanpaKode: true } }], Date.parse(W)), []);
});

test("gambar: label, masa berlaku & kuota berbahasa Jepang/Korea dari bacaan kalimat", () => {
  const ja = gambar(["УУРЛЯ", "WINTERJP26", "202612-31E"], [{ t: "WINTERJP26", baca: ["WINTERJP26", "WINTERJP26", "WINTERJP26"] }], ["シリアルコード", "WINTERJP26", "有効期限：2026年12月31日 23:59まで", "先着5,000名様"]);
  assert.deepEqual(kodeDariGambar([ja], opsi).kode.map((k) => k.code), ["WINTERJP26"]);
  assert.deepEqual(infoGambar([ja], { waktu: W, kode: ["WINTERJP26"] }), { endsAt: "2026-12-31T14:59:59.000Z", kuota: { tingkat: 1, jumlah: 5000 } });
  // Hadiah dari gambar berbahasa lain tak dipakai.
  const hadiahJa = gambar(["TAENIS ×80"], [], ["冬のプレゼント交換コード", "TAENIS ×80"]);
  assert.equal(hadiahDariGambar([hadiahJa]), null);
});

test("kode gambar yang ditahan dipastikan sumber teks yang beda huruf-mirip saja", () => {
  const p = { id: "1", game: "tot", platform: "mobile", waktu: W, kode: [], ocr: { selesai: true, endsAt: "2026-12-31T00:00:00.000Z", ragu: [{ teks: "0TP747VVER", alasan: "O/0", calon: "0TP747VVER" }] } };
  const [h] = konfirmasiTertahan([p], [{ game: "tot", code: "OTP747VVER" }]);
  assert.deepEqual(h.kode, [{ code: "OTP747VVER", reward: null, endsAt: "2026-12-31T00:00:00.000Z", dariGambar: true }]);
  assert.deepEqual(h.ocr.ragu, []);
  assert.deepEqual(konfirmasiTertahan([p], [{ game: "tot", code: "BEDA747VVER" }])[0], p);
  assert.equal(perluCek([p], Date.parse(W), new Map([["tot", new Set(["otp747vver"])]])).length, 0);
});

test("baca ulang: pengumuman yang diedit memperbarui kodenya, yang dihapus menariknya, OCR dipertahankan", () => {
  const p = { id: "1", game: "tot", kode: [{ code: "SALAH26", reward: null, endsAt: null }], cuplikan: "a", kandidat: [] };
  const edit = gabungUlang([p], [{ ...p, kode: [{ code: "BENAR26", reward: null, endsAt: null }], cuplikan: "b" }]);
  assert.deepEqual(edit.pesan[0].kode.map((k) => k.code), ["BENAR26"]);
  assert.equal(edit.berubah.length, 1);
  assert.equal(gabungUlang([p], [{ ...p }]).berubah.length, 0);
  const g = { id: "2", game: "afka", gambar: 1, kanal: "9", kode: [{ code: "A7F3HZ", dariGambar: true }], ocr: { selesai: true }, cuplikan: "a", kandidat: [] };
  assert.deepEqual(gabungUlang([g], [{ id: "2", game: "afka", gambar: 1, kanal: "9", kode: [], cuplikan: "a", kandidat: [] }]).pesan[0].kode, g.kode);
  const m = { id: "3", channel_id: "1", timestamp: W, flags: 8, content: "[Original Message Deleted]", author: { username: "X #codes" } };
  const hapus = gabungUlang([{ ...p, id: "3" }], [catatPesan(m, new Map())]);
  assert.deepEqual(hapus.pesan[0].kode, []);
});

test("kode Discord: 'X has expired' mematikan kode yang pernah diumumkan; pengumuman Inggris jadi tautannya", () => {
  const now = Date.parse("2026-12-10T00:00:00Z");
  const p = (id, waktu, o) => ({ id, game: "ww", platform: "mobile", waktu, url: `u${id}`, ...o });
  const k = (code) => ({ code, reward: null, endsAt: null });
  const r = kodeDiscord({ pesan: [p("1", "2026-12-07T00:00:00Z", { kode: [k("LAMA2026")] }), p("2", "2026-12-09T00:00:00Z", { kode: [], kodeMati: ["LAMA2026", "ASING99"] })] }, { platform: "mobile", now, manual: [] });
  assert.deepEqual([...r.aktif.values()].flat(), []);
  assert.deepEqual(r.mati.map((x) => [x.code, x.endsAt]), [["LAMA2026", "2026-12-09T00:00:00.000Z"]]);
  const b = kodeDiscord({ pesan: [p("1", "2026-12-07T00:00:00Z", { kode: [k("SAMA2026")] }), p("2", "2026-12-07T00:01:00Z", { kode: [k("SAMA2026")], bahasa: "th" })] }, { platform: "mobile", now, manual: [] });
  assert.deepEqual(b.aktif.get("ww").map((x) => x.url), ["u1"]);
});

test("ragu → ditahan + email: tata letak kode + hadiah tanpa kata 'code'", () => {
  const catat = (content) => catatPesan({ id: "1", channel_id: "1", timestamp: W, content, author: { username: "Game #news" } }, new Map());
  for (const [t, k] of [
    ["🎁 PAIMONNAORAK\nPrimogem ×60 และ Adventurer's Experience ×5", "PAIMONNAORAK"],
    ["sorry for the delay\n\n`srry4delay` - 10 Race Rerolls", "srry4delay"],
    ["Petit rappel : LUNEDARGENT (200 diamants) et bonne soirée", "LUNEDARGENT"],
  ]) {
    const p = catat(t);
    assert.deepEqual(p.kode, [], t);
    assert.deepEqual(p.ragu.map((r) => r.code), [k], t);
    assert.equal(perluCek([p], Date.parse(W)).length, 1, t);
  }
  for (const t of ["🔥 MODERNIA\nATK buffs for everyone", "🏆 Winners\n🎁 DRAGONSLAYER\n500 Gems", "`Fireball` - 10s cooldown", "⚔️ CHRISTMAS UPDATE\n3 new maps"]) assert.equal(catat(t).ragu, undefined, t);
});

test("alarm OCR: kode sudah ada di teks, atau OCR baru saja diminta → tanpa email (issue #6)", async () => {
  const now = Date.parse("2026-12-18T07:03:00Z"), p = (o) => ({ id: "1", game: "tot", waktu: "2026-12-18T02:03:11Z", gambar: 1, kode: [], ...o });
  assert.equal(perluCek([p({ kode: [{ code: "TQR1LHVMAJ" }] })], now).length, 0);
  assert.equal(perluCek([p({ gambarSejak: "2026-12-18T07:02:00Z" })], now).length, 0);
  assert.equal(perluCek([p({ gambarSejak: "2026-12-18T03:00:00Z" })], now).length, 1, "OCR sungguh menunggak 4 jam");
  // Pengumuman Korea yang lengkap tak perlu dibaca gambarnya: hadiahnya tak dipakai.
  const ko = catatPesan({ id: "9", channel_id: "1", timestamp: "2026-12-18T02:03:11Z", content: "따스한 겨울 선물을 준비했어요. 어서 받아 가세요~\n리딤코드: TQR1LHVMAJ\n유효기간: 2027/1/17 23:59(한국시간)", embeds: [{ image: { url: "https://cdn/a.png" } }], author: { username: "Tears of Themis Official Server #twitter" }, message_reference: { guild_id: "836849831413547019", channel_id: "1", message_id: "2" } }, new Map());
  assert.deepEqual(ko.kode.map((k) => k.code), ["TQR1LHVMAJ"]);
  assert.equal(ko.gambar, undefined);
});

test("job gambar: run bot diulang hanya untuk kode yang datang dari gambar dan belum aktif", async () => {
  const { adaKodeBaru } = await import("../baca-gambar-discord.mjs");
  const kita = new Map([["acx", new Map([["lama26", "aktif"], ["mati26", "arsip"]])]]);
  assert.equal(adaKodeBaru([{ code: "DARITEKS" }], "acx", kita), false);
  assert.equal(adaKodeBaru([{ code: "LAMA26", dariGambar: true }], "acx", kita), false);
  assert.equal(adaKodeBaru([{ code: "BARU26", dariGambar: true }], "acx", kita), true);
  assert.equal(adaKodeBaru([{ code: "MATI26", dariGambar: true }], "acx", kita), true);
});

test("kode berbentuk jumlah/alamat: ditulis sebagai kode → ditahan + email, di daftar hadiah → diabaikan", () => {
  for (const [t, k] of [["🐎 New code: X20\nRewards: 1x Double Power Potion", "X20"], ["Use code `X54042` for 500 Cash!", "X54042"], ["New code: x100", "x100"], ["Code: fidgetspinner.io", "fidgetspinner.io"]]) {
    const c = catatPesan({ id: "1", channel_id: "1", timestamp: W, content: t, author: { username: "Game #news" } }, new Map());
    assert.deepEqual(c.kode, [], t);
    assert.deepEqual(c.ragu.map((x) => x.code), [k], t);
    assert.equal(perluCek([c], Date.parse(W)).length, 1, t);
  }
  // Jumlah hadiah tetap bukan kode, tanpa email.
  for (const t of ["Gift Code: FROST26\nRewards: x80 Gems, X1 Pack, X30000 Gold", "Codes: x3 Spins, x80 Gems for everyone", "Redeem your code at https://kodegg.com today", "New code soon! x2 Weekend"]) {
    const x = baca(t);
    assert.deepEqual(x.kode.map((k) => k.code).filter((k) => /^x/i.test(k)), [], t);
    assert.equal(x.jumlahBerlabel, undefined, t);
  }
});

test("gambar: X20 tepat di bawah label kode → ditahan + email, jumlah hadiah lain diabaikan", () => {
  const g = gambar(["REDEEM CODE", "X20"], [{ t: "X20", baca: ["X20", "X20", "X20"] }]);
  const r = kodeDariGambar([g], opsi);
  assert.deepEqual(r.kode, []);
  assert.deepEqual(r.ragu.map((x) => x.teks), ["X20"]);
  const h = gambar(["SNUGGY GIFTS", "X80", "X1", "X30000", "TEARS OF THEMIS"], []);
  assert.deepEqual(kodeDariGambar([h], opsi), { kode: [], ragu: [], tanpaKode: true });
});

test("teks lengkap pengumuman disimpan, ikut terbuang bersama catatannya, dan dipakai di email", async () => {
  const { gabungTeks, susunTeks } = await import("../src/discord-teks.mjs");
  const { isiIssue } = await import("../src/alarm-kode-discord.mjs");
  const panjang = `@here Halo\n${"x".repeat(400)}\nCode di paling bawah`;
  const t = gabungTeks({ 5: "lama", 1: "terbuang" }, [["10", panjang], ["5", ""]], [{ id: "5" }, { id: "10" }]);
  assert.deepEqual(Object.keys(t), ["5", "10"]);
  assert.equal(t[5], "lama", "teks kosong tak menghapus jejak lama");
  assert.deepEqual(JSON.parse(susunTeks(t)).teks, t);
  const { body } = isiIssue({ p: { id: "10", cuplikan: panjang.slice(0, 280) }, alasan: ["x"] }, { teks: t });
  assert.ok(body.includes("Code di paling bawah") && body.includes("~~~~text\n@here Halo"));
});

test("kode berbentuk jumlah yang sudah dicek manual tampil; yang dari bot tetap tertahan", () => {
  const p = (o) => ({ id: "1", game: "horse-race", platform: "roblox", waktu: W, kode: [{ code: "X20", reward: null, endsAt: null }], ...o });
  const aktif = (o) => [...kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(W) + 1000, manual: [p(o)] }).aktif.values()].flat().map((k) => k.code);
  assert.deepEqual(aktif({ manual: true }), ["X20"]);
  assert.deepEqual(aktif({}), []);
});

test("hadiah 'x80 Gems': berlabel maupun polos di bawah kode; baris lain tak ikut", () => {
  const h = (t) => baca(t).kode.map((k) => [k.code, k.reward]);
  assert.deepEqual(h("Gift Code: FROST26\nRewards: x80 Gems, X30000 Gold"), [["FROST26", "x80 Gems, X30000 Gold"]]);
  assert.deepEqual(h("Code: FROST26\nx80 Gems\nx3 Keys\n\nHave fun!"), [["FROST26", "x80 Gems, x3 Keys"]]);
  assert.deepEqual(h("Code: FROST26\n💎 500 Gems\n🔑 Golden Key ×3"), [["FROST26", "500 Gems, Golden Key ×3"]]);
  // Baris berlabel: labelnya tak ikut jadi hadiah.
  assert.deepEqual(h("Redemption Code: FROST26\nContents: Polychrome ×60, Denny ×6,666"), [["FROST26", "Polychrome ×60, Denny ×6,666"]]);
  assert.deepEqual(h("Coupon 1: FROST26\n┗ Rare Hammer Box x5"), [["FROST26", "Rare Hammer Box x5"]]);
  for (const t of ["Code: FROST26\nx2 Weekend is live", "Code: FROST26\n10k likes for the next code", "Code: FROST26\n2x Luck event until Sunday", "Code: FROST26\n3 new maps"]) assert.deepEqual(h(t), [["FROST26", null]], t);
});
