// AI sebagai pembaca kode kedua: yang sama tayang, yang beda ditahan, dan AI tak pernah bisa mengarang kode.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { catatPesan } from "../baca-discord.mjs";
import { perluCek } from "../src/alarm-kode-discord.mjs";
import { gabungKodeAi } from "../src/gabung-berkas.mjs";
import { bacaKodeAi, bandingkan, calonKodeAi, kunci, tertulis, VERSI_KODE_AI } from "../src/kode-ai.mjs";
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
  const calon = [{ id: "1", game: "g", channel: "codes", waktu: "w", teks: "FROST99", sidik: "a", sebelumnya: [{ waktu: "w", teks: "kode menyusul" }] }, { id: "2", game: "g", channel: null, waktu: "w", teks: "SNOW11 only", sidik: "b", sebelumnya: [] }];
  const minta = [], jawab = (h) => ({ stop_reason: "end_turn", usage: { input_tokens: 10, output_tokens: 2 }, content: [{ type: "text", text: JSON.stringify({ hasil: h }) }] });
  const client = { messages: { create: async (o) => { const m = JSON.parse(o.messages[0].content); minta.push(m); return m.length > 1 ? { stop_reason: "refusal", content: [], usage: {} } : jawab([{ id: m[0].id, kode: m[0].id === "1" ? ["FROST99", "FROST99!", "KARANGAN"] : ["SNOW11"], mati: [], ragu: [] }]); } } };
  const r = await bacaKodeAi(client, calon, { model: "m", now: "t" });
  assert.deepEqual([r.hasil["1"].kode, r.hasil["2"].kode, r.masuk, r.galat], [["FROST99"], ["SNOW11"], 20, null]);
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
  const client = { messages: { create: async () => { n++; return { stop_reason: "end_turn", usage: { input_tokens: 1000, output_tokens: 100 }, content: [{ type: "text", text: JSON.stringify({ hasil: [{ id: p.id, kode: ["UJICOBA77"], mati: [], ragu: [] }] }) }] }; } } };
  const r = await jalankan({ client, log: () => {} });
  assert.deepEqual([r.kode, kode(baca("discord-feed.json").pesan[0]), baca("discord-feed.json").pesan[0].ai], [1, ["UJICOBA77"], true]);
  assert.equal(Object.values(Object.values(baca("biaya-ai.json").hari)[0])[0], 0.003);
  await jalankan({ client, log: () => {} });
  assert.equal(n, 1);
});
