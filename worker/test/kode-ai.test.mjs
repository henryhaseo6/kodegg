// AI sebagai pembaca kode utama: hadiahnya dipakai, yang beda ditinjau ulang, dan AI tak pernah bisa mengarang kode atau hadiah.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { catatPesan } from "../baca-discord.mjs";
import { perluCek } from "../src/alarm-kode-discord.mjs";
import { gabungKodeAi } from "../src/gabung-berkas.mjs";
import { bacaKodeAi, bandingkan, calonKodeAi, hadiahBernama, hadiahSah, kunci, sengketa, tertulis, tinjauKode, VERSI_KODE_AI } from "../src/kode-ai.mjs";
import { kunciKanal, sebelumnya } from "../src/riwayat-kanal.mjs";
import { sidik } from "../src/update-resmi.mjs";

const now = Date.now();
const id = (menitLalu) => String((BigInt(now - menitLalu * 6e4 - 1420070400000) << 22n) + 1n);
const waktu = (menitLalu) => new Date(now - menitLalu * 6e4).toISOString();
const P = (menitLalu, x = {}) => ({ id: id(menitLalu), waktu: waktu(menitLalu), game: "fish-it", platform: "roblox", server: "Fish It!", channelAsal: "Fish It! #codes", url: `https://discord.com/channels/1/77/${id(menitLalu)}`, kode: [], kandidat: [], cuplikan: "x", ...x });
const K = (...k) => k.map((code) => ({ code, reward: null, endsAt: null }));
const AI = (kode = [], mati = [], ragu = []) => ({ kode, mati, ragu });
const kode = (p) => p.kode.map((k) => k.code), ragu = (p) => (p.ragu ?? []).map((r) => r.code);

test("kode AI wajib tertulis persis dan berdiri sendiri di teksnya, bukan di tautan", () => {
  const t = "Use code __HELLSPAWN__ or `THANK YOU`! Also **frostbite**. https://x.com/?code=LINKONLY Update STARLIGHT";
  for (const k of ["HELLSPAWN", "THANK YOU", "frostbite"]) assert.ok(tertulis(t, k), k);
  for (const k of ["LINKONLY", "STAR", "Frostbite", "KARANGAN", "", "x".repeat(61)]) assert.ok(!tertulis(t, k), k);
  assert.equal(kunci("“WINTER26!”"), "winter26");
});

test("sama → tayang; beda → ditahan dengan alasannya; kode yang sudah kita punya tak ditahan", () => {
  const p = P(5, { kode: K("WINTER26", "THANK", "LAMA1", "PUNYA1") });
  const q = bandingkan(p, AI(["WINTER26", "THANK YOU"], ["LAMA1"]), new Map([["punya1", "aktif"]]), "WINTER26 THANK YOU LAMA1 PUNYA1");
  assert.deepEqual([kode(q), ragu(q)], [["WINTER26", "PUNYA1"], ["THANK", "LAMA1", "THANK YOU"]]);
  assert.match(q.ragu[0].alasan, /menurut AI bukan kode/);
  assert.match(q.ragu[1].alasan, /sudah mati/);
  assert.match(q.ragu[2].alasan, /AI membacanya sebagai kode, tapi aturan tidak/);
  assert.equal(perluCek([q], now).length, 1, "masuk email");
  assert.equal(bandingkan(q, AI([]), null, "x"), q, "tak dibandingkan dua kali");
  assert.equal(bandingkan(p, null), p, "AI belum membaca → hasil aturan apa adanya");
  const huruf = bandingkan(P(5, { kode: K("winter26") }), AI(["WINTER26!"]), null, "winter26 WINTER26!");
  assert.deepEqual([kode(huruf), ragu(huruf)], [["winter26"], []], "beda huruf besar & tanda seru = kode yang sama");
});

test("keraguan soal bentuk diputuskan AI; keraguan soal gamenya tidak", () => {
  const p = P(5, { ragu: [{ code: "FREE", alasan: "kata biasa", bentuk: true }, { code: "METEOR", alasan: "bentuknya kode", bentuk: true }, { code: "A7F3", alasan: "game (mode) kode tak jelas" }] });
  const q = bandingkan(p, AI(["METEOR", "A7F3"]), null, "FREE METEOR A7F3");
  assert.deepEqual([kode(q), ragu(q)], [["METEOR"], ["A7F3"]]);
  assert.deepEqual(ragu(bandingkan(P(5, { ragu: [{ code: "SPOILER", alasan: "x", bentuk: true }] }), AI([], [], ["SPOILER"]), null, "SPOILER")), ["SPOILER"], "AI juga ragu → tetap email");
});

test("kode yang cuma terbaca AI di server dua game masuk ke game menurut labelnya (AFK Arena 22 Des 2026)", () => {
  const t = "Here's a gift code to celebrate together:\nClassic: goafkxdanmachi\nCompanions：afkxdanmachigo";
  const p = P(5, { game: "afka", platform: "mobile", server: "AFK Arena", channelAsal: "AFK Arena #gift-code" });
  const ai = { ...AI(["goafkxdanmachi", "afkxdanmachigo"]), tinjau: { goafkxdanmachi: "kode", afkxdanmachigo: "kode" } };
  assert.deepEqual(bandingkan(p, ai, null, t).kode.map((k) => [k.code, k.game ?? p.game]), [["goafkxdanmachi", "afka"], ["afkxdanmachigo", "afkac"]]);
  const kabur = bandingkan(p, { ...AI(["AAA111"]), tinjau: { aaa111: "kode" } }, null, "Classic and Companions players, enjoy!\n\nAAA111");
  assert.deepEqual([kode(kabur), ragu(kabur)], [[], ["AAA111"]], "dua game disebut tanpa label → ditahan");
});

test("kode dari gambar, kode di tautan resmi, dan yang dibenarkan pemilik situs tak ditahan", () => {
  const p = P(5, { kode: [...K("LINKGIFT"), { code: "GAMBAR1", dariGambar: true }] });
  assert.deepEqual(kode(bandingkan(p, AI([]), null, "Redeem: https://hsr.hoyoverse.com/gift?code=LINKGIFT")), ["LINKGIFT", "GAMBAR1"]);
  assert.deepEqual(kode(bandingkan(P(5, { kode: K("COMET"), yakin: true, masuk: "forward" }), AI([]), null, "COMET")), ["COMET"]);
});

test("kandidat longgar yang sudah dinilai AI tak lagi mengirim email", () => {
  const p = P(5, { kandidat: [{ kode: "SNOWPASS", status: "baru" }] });
  assert.equal(perluCek([p], now).length, 1);
  assert.equal(perluCek([bandingkan(p, AI([]), null, "SNOWPASS")], now).length, 0);
});

test("yang dibaca AI: pengumuman soal kode yang baru, sekali saja, dan lagi kalau teksnya diedit", () => {
  const a = P(5), b = P(6, { channelAsal: "Fish It! #news" }), c = P(7, { kode: K("X1234") }), d = P(5 * 1440, { kode: K("TUA123") }), e = P(8, { channelAsal: null, masuk: "forward" });
  const teks = { [a.id]: "FROST99", [b.id]: "New rod is here", [c.id]: "Code: X1234", [d.id]: "Code: TUA123", [e.id]: "Added a new race" };
  const L = [a, b, c, d, e, { ...P(9), jenis: "follow" }, { ...P(10), dihapus: true }];
  assert.deepEqual(calonKodeAi(L, teks).map((x) => x.id), [a.id, c.id, e.id]);
  const sudah = { [a.id]: { sidik: sidik("FROST99"), versi: VERSI_KODE_AI }, [c.id]: { sidik: sidik("Code: LAMA"), versi: VERSI_KODE_AI } };
  assert.deepEqual(calonKodeAi(L, teks, sudah).map((x) => x.id), [c.id, e.id]);
});

test("konteks: pesan sebelumnya di channel yang sama, urut waktu ASLI, tanpa channel lain dan tanpa kembar", () => {
  const asli = (p, menit) => ({ ...p, url: `https://discord.com/channels/1/77/${id(menit)}` });
  const a = asli(P(30), 300), a2 = asli(P(29), 300), b = asli(P(20), 600), lain = { ...P(40), url: `https://discord.com/channels/1/88/${id(400)}` }, game = { ...P(41), game: "lain" }, tua = asli(P(21), 40 * 1440), p = asli(P(2), 10);
  const teks = { [a.id]: "Trading is back", [a2.id]: "Trading is back", [b.id]: "Trading is down", [lain.id]: "lain", [game.id]: "game lain", [tua.id]: "tua", [p.id]: "fixed it again" };
  assert.deepEqual(sebelumnya([p, a, a2, b, lain, game, tua], teks, p).map((x) => x.teks), ["Trading is down", "Trading is back"]);
  assert.equal(sebelumnya([p, a, b], teks, p, { kecuali: new Set([a.id]) }).length, 1);
  assert.equal(sebelumnya([p, a], { ...teks, [a.id]: "y".repeat(900) }, p)[0].teks.length, 501);
  assert.equal(kunciKanal({ game: "x", channelAsal: null }), "x|");
  const c = calonKodeAi([a, { ...p, kode: K("Z9999") }], { ...teks, [p.id]: "Z9999" }).find((x) => x.id === p.id);
  assert.deepEqual(c.sebelumnya.map((x) => x.teks), ["Trading is back"]);
});

test("baca lewat API: kode karangan dibuang, kelompok yang ditolak diulang satu per satu, galat tak melempar", async () => {
  const calon = [{ id: "1", game: "g", channel: "codes", waktu: "w", teks: "FROST99 = 5 Gems", sidik: "a", sebelumnya: [{ waktu: "w", teks: "kode menyusul" }] }, { id: "2", game: "g", channel: null, waktu: "w", teks: "SNOW11 only", sidik: "b", sebelumnya: [] }];
  const minta = [], jawab = (h) => ({ stop_reason: "end_turn", usage: { input_tokens: 10, output_tokens: 2 }, content: [{ type: "text", text: JSON.stringify({ hasil: h }) }] });
  const client = { messages: { create: async (o) => { const m = JSON.parse(o.messages[0].content); minta.push(m); return m.length > 1 ? { stop_reason: "refusal", content: [], usage: {} } : jawab([{ id: m[0].id, kode: (m[0].id === "1" ? ["FROST99", "FROST99!", "KARANGAN"] : ["SNOW11"]).map((k) => ({ kode: k, hadiah: "5 Gems" })), mati: [], ragu: [] }]); } } };
  const r = await bacaKodeAi(client, calon, { model: "m", now: "t" });
  assert.deepEqual([r.hasil["1"].kode, r.hasil["2"].kode, r.masuk, r.galat], [["FROST99"], ["SNOW11"], 20, null]);
  assert.deepEqual([r.hasil["1"].hadiah, r.hasil["2"].hadiah], [{ frost99: "5 Gems" }, {}], "hadiah karangan dibuang");
  assert.equal(minta[1][0].sebelumnya[0].teks, "kode menyusul");
  assert.ok(!("sebelumnya" in minta[2][0]) && !("sidik" in minta[2][0]));
  const g = await bacaKodeAi({ messages: { create: async () => { throw new Error("529"); } } }, calon, { model: "m" });
  assert.deepEqual([g.hasil, g.galat.message], [{}, "529"]);
});

test("gabungan dua proses: yang terbaru menang, yang sudah lama keluar dari feed dibuang", () => {
  const x = (w, k) => ({ waktu: w, kode: [k] }), tua = id(60 * 1440);
  const g = gabungKodeAi({ hasil: { [id(5)]: x("2", "A"), [id(9)]: x("1", "lama") } }, { hasil: { [id(5)]: x("1", "B"), [id(9)]: x("2", "baru"), [id(3)]: x("1", "C"), [tua]: x("1", "T") } });
  assert.deepEqual(Object.values(g.hasil).map((h) => h.kode[0]), ["baru", "A", "C"]);
});

test("penjalan: hasil AI masuk feed, biayanya tercatat, dan satu pengumuman dibayar sekali", async () => {
  const dir = mkdtempSync(join(tmpdir(), "kodegg-kodeai-")), tulis = (f, x) => writeFileSync(join(dir, f), JSON.stringify(x)), baca = (f) => JSON.parse(readFileSync(join(dir, f), "utf8"));
  process.env.KODEGG_DATA = dir;
  const p = catatPesan({ id: id(5), type: 0, webhook_id: "1", timestamp: waktu(5), author: { username: "Fish It! #codes" }, content: "New code: `UJICOBA77`\nCODES UPDATED: SOON!", message_reference: { guild_id: "1298127149919637525", channel_id: "7", message_id: id(6) } }, new Map());
  tulis("discord-feed.json", { v: 1, pesan: [p] }); tulis("discord-teks.json", { teks: { [p.id]: "New code: `UJICOBA77`\nCODES UPDATED: SOON!" } });
  const { jalankan } = await import("../baca-kode-ai.mjs");
  let n = 0;
  const client = { messages: { create: async () => { n++; return { stop_reason: "end_turn", usage: { input_tokens: 1000, output_tokens: 100 }, content: [{ type: "text", text: JSON.stringify({ hasil: [{ id: p.id, kode: [{ kode: "UJICOBA77", hadiah: null }], mati: [], ragu: [] }] }) }] }; } } };
  const r = await jalankan({ client, log: () => {} });
  assert.deepEqual([r.kode, kode(baca("discord-feed.json").pesan[0]), baca("discord-feed.json").pesan[0].ai], [1, ["UJICOBA77"], true]);
  assert.equal(Object.values(Object.values(baca("biaya-ai.json").hari)[0])[0], 0.006, 'satu bacaan + satu tinjauan: aturan membaca kata di "CODES UPDATED: SOON!" sebagai kode');
  await jalankan({ client, log: () => {} });
  assert.equal(n, 2);
});

test("hadiah bacaan AI wajib tertulis berurutan di pengumumannya dan tak memuat kode lain", () => {
  const t = "Use the Code **CANDYCANE** for 2,500 Candy Canes, and also **TheBestGift** for ***$40,000 CASH!***\n`BIGUPD` → 5x <:gem:123> Lucky Potions";
  assert.equal(hadiahSah(t, "2,500 Candy Canes", ["TheBestGift"]), "2,500 Candy Canes");
  assert.equal(hadiahSah(t, "**$40,000 CASH!**", ["CANDYCANE"]), "$40,000 CASH");
  assert.equal(hadiahSah(t, "5x Lucky Potions + 2,500 Candy Canes"), "5x Lucky Potions + 2,500 Candy Canes");
  assert.equal(hadiahSah(t, "2,500 Candy Canes, and also TheBestGift for $40,000 CASH", ["TheBestGift"]), null);
  assert.equal(hadiahSah("โค้ด THX80K: คูปอง 5 ใบ", "คูปอง 5 ใบ"), null, "bukan bahasa situs");
  for (const h of ["25,000 Candy Canes", "2,500 Candies", "5 Lucky Potions", "", null]) assert.equal(hadiahSah(t, h), null, String(h));
});

test("Mechanic Legends 22 Des 2026: hadiah AI menang, hadiah aturan yang memuat kode lain dibuang", () => {
  const t = "Use the Code CANDYCANE for 2,500 Candy Canes, and also TheBestGift for $40,000 CASH!", salah = "2,500 Candy Canes, and also TheBestGift for *$40,000 CASH";
  const p = P(5, { kode: [{ code: "CANDYCANE", reward: salah, endsAt: null }] }), ai = { ...AI(["CANDYCANE", "TheBestGift"]), hadiah: { candycane: "2,500 Candy Canes", thebestgift: "$40,000 CASH" } };
  assert.deepEqual(sengketa(p, ai, null, t), ["TheBestGift"]);
  const q = bandingkan(p, { ...ai, tinjau: { thebestgift: "kode" } }, null, t);
  assert.deepEqual([q.kode.map((k) => [k.code, k.reward]), q.ragu], [[["CANDYCANE", "2,500 Candy Canes"], ["TheBestGift", "$40,000 CASH"]], undefined]);
  assert.equal(bandingkan(p, { ...ai, hadiah: {} }, null, t).kode[0].reward, null, "AI bilang hadiahnya tak disebut → bacaan aturan tak dipakai");
  const lain = P(5, { kode: [{ code: "PUNYA1", reward: "5 Gems", endsAt: null }] });
  assert.equal(bandingkan(lain, { ...ai, hadiah: {} }, new Map([["punya1", "aktif"]]), t).kode[0].reward, "5 Gems", "kode yang tak dinilai AI memakai bacaan aturan");
  assert.equal(bandingkan(p, AI(["CANDYCANE", "TheBestGift"]), null, t).kode[0].reward, salah, "hasil versi lama tanpa hadiah tak mengubah apa pun");
});

test("putusan peninjau: kode → tayang, bukan & mati → dibuang tanpa email, ragu atau tak terjawab → email", () => {
  const p = P(5, { kode: K("WINTER26", "THANK", "LAMA1", "SAMAR1"), ragu: [{ code: "HOHOHO", alasan: "x", bentuk: true }] }), ai = AI(["WINTER26", "THANK YOU", "FREEBIE"], ["LAMA1"], ["HOHOHO"]);
  const t = "WINTER26 THANK YOU LAMA1 SAMAR1 HOHOHO FREEBIE";
  assert.deepEqual(sengketa(p, ai, null, t), ["THANK", "LAMA1", "SAMAR1", "HOHOHO", "THANK YOU", "FREEBIE"]);
  const q = bandingkan(p, { ...ai, tinjau: { thank: "bukan", lama1: "mati", hohoho: "kode", "thank you": "kode", freebie: "ragu" } }, null, t);
  assert.deepEqual([kode(q), ragu(q)], [["WINTER26", "HOHOHO", "THANK YOU"], ["SAMAR1", "FREEBIE"]]);
  assert.equal(perluCek([q], now)[0].alasan.length, 2);
  assert.deepEqual(sengketa(p, AI(["WINTER26", "THANK", "LAMA1", "SAMAR1"]), null, t), [], "sepakat → tak ada yang ditinjau");
  assert.deepEqual(sengketa(P(5, { ragu: [{ code: "A7F3", alasan: "game (mode) kode tak jelas" }] }), AI(["A7F3"]), null, "A7F3"), [], "soal game bukan urusan peninjau");
});

test("peninjau: cuma menjawab yang ditanyakan, hadiahnya dicek, dan galat tak melempar", async () => {
  const kasus = [{ id: "1", game: "g", channel: "codes", waktu: "w", teks: "TheBestGift for $40,000 CASH", sebelumnya: [], dipertanyakan: ["TheBestGift"] }];
  const u = (teks, putusan, hadiah) => ({ teks, putusan, hadiah, alasan: "a" });
  const client = { messages: { create: async () => ({ stop_reason: "end_turn", usage: { input_tokens: 5, output_tokens: 1 }, content: [{ type: "text", text: JSON.stringify({ hasil: [{ id: "1", putusan: [u("TheBestGift", "kode", "$40,000 CASH"), u("LAIN", "kode", null)] }] }) }] }) } };
  const r = await tinjauKode(client, kasus, { model: "m" });
  assert.deepEqual([r.tinjau, r.hadiah, r.masuk], [{ 1: { thebestgift: "kode" } }, { 1: { thebestgift: "$40,000 CASH" } }, 5]);
  const g = await tinjauKode({ messages: { create: async () => { throw new Error("529"); } } }, kasus, { model: "m" });
  assert.deepEqual([g.tinjau, g.galat.message], [{}, "529"]);
});

test("penjalan: yang diperselisihkan ditinjau sekali, putusannya tersimpan, dan kodenya langsung tayang", async () => {
  const dir = mkdtempSync(join(tmpdir(), "kodegg-tinjau-")), tulis = (f, x) => writeFileSync(join(dir, f), JSON.stringify(x)), baca = (f) => JSON.parse(readFileSync(join(dir, f), "utf8"));
  process.env.KODEGG_DATA = dir;
  const t = "SNOWY77 is live, and kindness is a code too for 10 Gems", p = P(5, { kode: K("SNOWY77") });
  tulis("discord-feed.json", { v: 1, pesan: [p] }); tulis("discord-teks.json", { teks: { [p.id]: t } });
  const { jalankan } = await import(`../baca-kode-ai.mjs?tinjau`), model = [];
  const client = { messages: { create: async (o) => { model.push(o.model); const isi = JSON.parse(o.messages[0].content)[0]; return { stop_reason: "end_turn", usage: { input_tokens: 1000, output_tokens: 100 }, content: [{ type: "text", text: JSON.stringify({ hasil: [isi.dipertanyakan ? { id: p.id, putusan: [{ teks: "kindness", putusan: "kode", hadiah: "10 Gems", alasan: "disebut kode" }] } : { id: p.id, kode: [{ kode: "SNOWY77", hadiah: null }, { kode: "kindness", hadiah: "10 Gems" }], mati: [], ragu: [] }] }) }] }; } } };
  await jalankan({ client, log: () => {} });
  const f = baca("discord-feed.json").pesan[0];
  assert.deepEqual([f.kode.map((k) => [k.code, k.reward]), f.ragu], [[["SNOWY77", null], ["kindness", "10 Gems"]], undefined]);
  assert.deepEqual([baca("kode-ai-discord.json").hasil[p.id].tinjau, model.length], [{ kindness: "kode" }, 2]);
  await jalankan({ client, log: () => {} });
  assert.equal(model.length, 2);
});

test("hadiah yang nama barangnya cuma emoji tak ditampilkan sebagai angka telanjang", () => {
  const t = "Code: SONGNIKKI\nRewards: <:diamond:1337>126, <:bling:1338>12k";
  assert.equal(hadiahSah(t, "126"), null);
  assert.equal(hadiahSah(t, "126 + 12k"), null);
  for (const h of ["126", "500 + 12k + 2", "x2", "5 Gems + 100", "3x", "1.5M"]) assert.ok(!hadiahBernama(h), h);
  for (const h of ["$20,000", "฿60", "$40,000 CASH", "50 RR", "2,500 Candy Canes", "3x drops 25 mins", "Capybara", "50K gems + 15,000 ORE", "Diamond ×500", "10 Lucky Spins + $500", "3h auto-fishing ticket"]) assert.ok(hadiahBernama(h), h);
  const p = P(5, { kode: K("SONGNIKKI") }), ai = { ...AI(["SONGNIKKI"]), hadiah: { songnikki: "126" } };
  assert.equal(bandingkan(p, ai, null, t).kode[0].reward, null, "hasil lama yang tersimpan juga disaring");
});

test("kode yang sudah kita catat tapi dibaca AI sebagai mati: ditinjau dulu, tak langsung tayang lagi (MEGABOOST, 22 Des 2026)", () => {
  const p = P(5, { kode: K("SMALLDELAY", "MEGABOOST") }), ai = AI(["SMALLDELAY"], ["MEGABOOST"]), kenal = new Map([["megaboost", "arsip"]]), t = "SMALLDELAY MEGABOOST";
  assert.deepEqual(sengketa(p, ai, kenal, t), ["MEGABOOST"]);
  const q = bandingkan(p, { ...ai, tinjau: { megaboost: "mati" } }, kenal, t);
  assert.deepEqual([kode(q), ragu(q), q.kodeMati], [["SMALLDELAY"], [], ["MEGABOOST"]]);
  assert.deepEqual(kode(bandingkan(p, { ...ai, tinjau: { megaboost: "kode" } }, kenal, t)), ["SMALLDELAY", "MEGABOOST"]);
  assert.deepEqual(kode(bandingkan({ ...p, yakin: true }, ai, kenal, t)), ["SMALLDELAY", "MEGABOOST"], "dibenarkan pemilik situs → tetap");
});

test("kode yang cuma terbaca AI tetap dicatat dari pengumumannya walau situs lain sudah mencatatnya (80KDC, 24 Des 2026)", () => {
  const p = P(6, { kode: K("500KVISITS") }), ai = AI(["80KDC", "500KVISITS"]), t = "80KDC\n500KVISITS", kenal = (s) => new Map([["80kdc", s]]);
  assert.deepEqual(kode(bandingkan(p, { ...ai, tinjau: { "80kdc": "kode" } }, null, t)), ["500KVISITS", "80KDC"], "sebelum situs lain mencatatnya");
  assert.deepEqual(kode(bandingkan(p, { ...ai, tinjau: { "80kdc": "kode" } }, kenal("aktif"), t)), ["500KVISITS", "80KDC"]);
  assert.deepEqual(kode(bandingkan(p, ai, kenal("aktif"), t)), ["500KVISITS", "80KDC"], "situs lain mencatatnya aktif = pendapat kedua");
  // Di arsip tanpa tinjauan tak dihidupkan; yang diputus bukan kode atau sudah dimasukkan tangan tak dicatat dobel.
  for (const [s, tinjau] of [["arsip", {}], ["aktif", { "80kdc": "bukan" }], ["aktif", { "80kdc": "mati" }], ["manual", { "80kdc": "kode" }]]) {
    const q = bandingkan(p, { ...ai, tinjau }, kenal(s), t);
    assert.deepEqual([kode(q), ragu(q)], [["500KVISITS"], []], s);
  }
  assert.deepEqual(sengketa(p, ai, kenal("aktif"), t), [], "tak menambah pembacaan ulang");
});

test("kode entri tangan yang sudah lama tampil lagi kalau developer mengumumkannya ulang", async () => {
  const { kenalSemua } = await import("../baca-discord.mjs");
  const now = Date.parse("2026-12-31T09:00:00Z"), manual = (waktu, x = {}) => [{ game: "a", waktu, kode: [{ code: "DISCORD", ...x }] }];
  const status = (m) => kenalSemua(new Map(), m, now).get("a")?.get("discord") ?? null;
  assert.equal(status(manual("2026-11-28T23:43:00Z")), null);
  assert.equal(status(manual("2026-12-20T00:00:00Z")), "manual");
  assert.equal(status(manual("2026-11-28T23:43:00Z", { endsAt: "2027-01-05T00:00:00Z" })), "manual");
  assert.equal(status([{ ...manual("2026-11-28T23:43:00Z")[0], mati: true }]), "manual", "yang sudah dinyatakan mati tetap dari tangan");
});
