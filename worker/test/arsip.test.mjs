// Arsip chat per channel: pesan masuk ke channel yang tepat, tak pernah dobel, dan jadi konteks untuk AI.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { konteksArsip, petaKanal, sambung, saudara, slug } from "../src/arsip.mjs";
import { dokumen, indeks } from "../src/arsip-dokumen.mjs";
import { gabungKonteks } from "../src/riwayat-kanal.mjs";
import { petaNama, rapikanKotak } from "../src/kotak-masuk.mjs";

const T = Date.parse("2026-12-20T09:00:00Z"), id = (menit) => String((BigInt(T + menit * 6e4 - 1420070400000) << 22n) + 1n), w = (menit) => new Date(T + menit * 6e4).toISOString();
const KANAL = "700000000000000001", LAIN = "700000000000000002";
const server = [{ guildId: "1", game: "rt3", modeKotak: [{ game: "rt3", kata: "rt3" }, { game: "rt2", kata: "rt2" }] }, { guildId: "2", game: "delta", mode: [{ game: "frontier", kata: "frontier" }] }];
const tempel = (menit, teks) => ({ w: w(menit), teks, dari: "tempel" });
const arsip = (id, channel) => ({ [id]: { slug: id, id, nama: id.toUpperCase(), platform: "roblox", channel: Object.fromEntries(Object.entries(channel).map(([s, post]) => [s, { nama: s, post }])) } });
const pesan = (menit, x = {}) => ({ id: id(menit + 900), waktu: w(menit + 900), game: "rt3", platform: "roblox", channelAsal: null, masuk: "forward", url: `https://discord.com/channels/1/${KANAL}/${id(menit)}`, ...x });
const jalan = (semua, P, teks) => sambung(semua, P, Object.fromEntries(P.map((p, i) => [p.id, teks[i]])), { server });
const PANJANG = "Statues update is live with five new avatar statues and a custom gamepass";

test("forward pesan lama dicocokkan dengan tempelan → channelnya dikenal, tak dobel, dan diingat", () => {
  const A = arsip("rt3", { updates: [tempel(-500, `@RT3 ${PANJANG} for everyone`)], faq: [tempel(-500, "Q: where is the wiki?")] });
  const a = jalan(A, [pesan(-500)], [PANJANG]);
  assert.deepEqual([a.baru, a.cocok, A.rt3.channel.updates.kanal, A.rt3.channel.updates.post.length], [0, 1, [KANAL], 1]);
  assert.match(A.rt3.channel.updates.post[0].url, /channels\/1/);
  const b = jalan(A, [pesan(-500), pesan(-10)], [PANJANG, "Fixed it again"]);
  assert.deepEqual([b.baru, b.cocok, b.belumKenal.length], [1, 0, 0]);
  assert.deepEqual(A.rt3.channel.updates.post.map((p) => [p.dari, p.w]), [["tempel", w(-500)], ["forward", `${w(-10).slice(0, 19)}Z`]], "waktu asli, bukan waktu diteruskan");
  const c = jalan(A, [pesan(-500), pesan(-10)], [PANJANG, "Fixed it again"]);
  assert.deepEqual([c.baru, c.cocok, c.ubah.size], [0, 0, 0], "diulang tak mengubah apa pun");
});

test("channel belum dikenal → tempat sementara, lalu pindah begitu namanya diketahui", () => {
  const A = arsip("rt3", { updates: [tempel(-9000, "lama")] }), p = pesan(-10);
  const a = jalan(A, [p], ["It's back!"]);
  assert.deepEqual(a.belumKenal.map((b) => [b.game, b.kanal, b.post]), [["rt3", KANAL, 1]]);
  const b = jalan(A, [p, pesan(-5, { channelAsal: "Ultraw Games #updates" })], ["It's back!", "Another one"]);
  assert.deepEqual([b.belumKenal, Object.keys(A.rt3.channel), A.rt3.channel.updates.post.length], [[], ["updates"], 3]);
});

test("satu server beberapa game: dikenali dari arsip game saudaranya, dan tak tersimpan dua kali", () => {
  const A = arsip("rt3", { updates: [tempel(-500, `@RT2 ${PANJANG}`)] }), rt2 = (m) => pesan(m, { game: "rt2" });
  const a = jalan(A, [rt2(-500)], [PANJANG]);
  assert.deepEqual([a.baru, a.cocok, Object.keys(A)], [0, 1, ["rt3"]]);
  jalan(A, [rt2(-500), rt2(-10)], [PANJANG, "Snowflake bug fixed"]);
  assert.deepEqual([A.rt2.channel.updates.post.length, A.rt3.channel.updates.post.length], [1, 1]);
  assert.equal(jalan(A, [rt2(-500), rt2(-10)], [PANJANG, "Snowflake bug fixed"]).ubah.size, 0);
  assert.deepEqual(saudara(A, "rt2", server).map((g) => g.id), ["rt3"]);
  const k = konteksArsip(A, { ...rt2(-1), teks: "Fixed again" }, { server });
  assert.deepEqual(k.sebelumnya.length, 2, "percakapan channel bersama ikut terbaca dari dua game");
});

test("pesan pendek dicocokkan hanya kalau persis semenit dan semua katanya ada", () => {
  const A = arsip("rt3", { codes: [tempel(-500, "CODE: TOSSCREW / +10% LUCK")] });
  assert.equal(jalan(A, [pesan(-500)], ["# CODE: TOSSCREW"]).cocok, 1);
  const B = arsip("rt3", { codes: [tempel(-500, "CODE: TOSSCREW")] });
  assert.equal(jalan(B, [pesan(-400)], ["# CODE: TOSSCREW"]).baru, 1);
});

test("diedit developer → teksnya ikut; dihapus, Follow baru, dan channel bahasa lain tak masuk", () => {
  const A = arsip("rt3", { updates: [] }), p = pesan(-10, { channelAsal: "Ultraw Games #updates", masuk: undefined });
  jalan(A, [p], ["Code: SALAH"]);
  assert.equal(jalan(A, [p], ["Code: BENAR"]).diedit, 1);
  assert.deepEqual([A.rt3.channel.updates.post[0].teks, A.rt3.channel.updates.post[0].dari], ["Code: BENAR", "feed"]);
  const r = jalan(A, [pesan(-9, { dihapus: true }), pesan(-8, { jenis: "follow" }), pesan(-7, { channelAsal: "HSR #de-twitter" }), pesan(-6, { game: null })], ["a", "b", "c", "d"]);
  assert.equal(r.baru, 0);
});

test("di-forward ulang sesudah diedit → teks terbaru menggantikan; salinan lama tak mengembalikannya", () => {
  const A = arsip("rt3", { updates: [] }), p1 = pesan(-60, { channelAsal: "Ultraw Games #updates" }), p2 = { ...p1, id: id(2000) };
  jalan(A, [p1], ["Boss has 500 health"]);
  assert.equal(jalan(A, [p1, p2], ["Boss has 500 health", "Boss has 700 health"]).diedit, 1);
  assert.equal(jalan(A, [p2, p1], ["Boss has 700 health", "Boss has 500 health"]).diedit, 0);
  assert.deepEqual(A.rt3.channel.updates.post.map((x) => x.teks), ["Boss has 700 health"]);
});

test("peta channel: ID → nama; game hanya kalau nama channelnya menyebutnya", () => {
  const A = { ...arsip("delta", { "delta-updates": [], announcements: [] }), ...arsip("lain", { codes: [] }) };
  A.delta.channel["delta-updates"].kanal = ["1"]; A.delta.channel.announcements.kanal = ["2"]; A.lain.channel.codes.kanal = ["3"]; A.lain.channel["id-4"] = { nama: "x", kanal: ["4"], post: [] };
  assert.deepEqual(petaKanal(A, server), { 1: { guildId: "2", nama: "delta-updates", game: "delta" }, 2: { guildId: "2", nama: "announcements" }, 3: { nama: "codes" } });
});

test("konteks: channel yang sama lebih dulu, lalu chat lama yang menyebut nama yang sama", () => {
  const A = arsip("rt3", { updates: [tempel(-900, "Added Monarch"), tempel(-100, "Floor three is open"), tempel(-200000, "terlalu lama")], guide: [tempel(-90000, "Monarch is a Secret race with a 0.05% chance"), ...Array.from({ length: 30 }, (_, i) => tempel(-80000 + i, `tips harian nomor ${i}`))] });
  const p = { game: "rt3", channelAsal: "Ultraw Games #updates", waktu: w(0), teks: "Rebalanced Monarch again" };
  const k = konteksArsip(A, p, { server });
  assert.deepEqual(k.sebelumnya.map((x) => x.teks), ["Added Monarch", "Floor three is open"]);
  assert.deepEqual(k.terkait.map((x) => x.teks), ["Monarch is a Secret race with a 0.05% chance"]);
  assert.deepEqual(konteksArsip(A, { ...p, teks: "Floor three is open" }, { server }).sebelumnya.map((x) => x.teks), ["Added Monarch"], "pesan itu sendiri tak jadi konteksnya");
  assert.deepEqual(konteksArsip({}, p), { sebelumnya: [], terkait: [] });
  const g = gabungKonteks([{ waktu: "2", teks: "B" }], [{ waktu: "1", teks: "A" }, { waktu: "2", teks: "B" }], 8);
  assert.deepEqual(g.map((x) => x.teks), ["A", "B"]);
});

test("balasan \"#nama-channel\" di kotak-masuk menamai channel pesan itu", () => {
  const SAYA = "9", kirim = (m, x) => ({ id: id(m), type: 0, channel_id: "5", timestamp: w(m), author: { id: SAYA, username: "u" }, content: "", attachments: [], embeds: [], ...x });
  const f = kirim(0, { message_reference: { type: 1, guild_id: "1435354354533273663", channel_id: LAIN, message_id: id(-60) }, message_snapshots: [{ message: { content: "It's back!" } }] });
  const opsi = { nama: petaNama({}), pemilik: SAYA };
  const [m, ...sisa] = rapikanKotak([f, kirim(1, { content: "#update-log" })], opsi).pesan;
  assert.deepEqual([m.author.username, sisa.length], ["TRENCH: DECAY #update-log", 0]);
  assert.equal(rapikanKotak([f], opsi).pesan[0].author, undefined);
  assert.equal(rapikanKotak([f], { ...opsi, kanal: { [LAIN]: { nama: "update-log" } } }).pesan[0].author.username, "TRENCH: DECAY #update-log", "diingat lewat peta channel");
});

test("dokumen: terbaru di atas, jam WIB, kode Discord terbaca, dan channel yang belum dikenal paling atas di daftar isi", () => {
  const A = arsip("rt3", { updates: [{ ...tempel(0, "# Judul\nMulai <t:1797746700:R> <:api:123>"), url: "https://discord.com/x" }, tempel(-5000, "lama")] });
  const d = dokumen(A.rt3, A.rt3.channel.updates);
  assert.match(d, /^# RT3: #updates\n\n2 postingan/);
  assert.match(d, /### 20 Des 2026, 16\.00\n\n\\# Judul  \nMulai 20 Desember 2026 13\.05 :api:/);
  assert.ok(d.indexOf("20 Des 2026, 16.00") < d.indexOf("lama"));
  const i = indeks(A, [{ nama: "RT3", post: 2, contoh: "https://discord.com/x" }]);
  assert.ok(i.indexOf("belum dikenal") < i.indexOf("## RT3"));
  assert.match(i, /\[updates\]\(rt3\/updates\.md\) \| 2 \| 20 Des 2026/);
  assert.equal(slug("🪙・codes"), "codes");
});

test("penjalan: menulis yang berubah saja, dan peta channel tanpa isi chat", async () => {
  const dir = mkdtempSync(join(tmpdir(), "kodegg-arsip-")), data = join(dir, "data"), rumah = join(dir, "arsip");
  for (const d of [data, rumah, join(rumah, ".data")]) mkdirSync(d);
  const p = { ...pesan(-10), game: "fish-it", channelAsal: "Fish It! #game-updates", masuk: undefined };
  writeFileSync(join(rumah, ".data", "fish-it.json"), JSON.stringify(arsip("fish-it", { "game-updates": [tempel(-900, "rahasia percakapan")] })["fish-it"]));
  writeFileSync(join(data, "discord-feed.json"), JSON.stringify({ pesan: [p] })); writeFileSync(join(data, "discord-teks.json"), JSON.stringify({ teks: { [p.id]: "New rod is here" } })); writeFileSync(join(data, "roblox-codes.json"), JSON.stringify({ games: {} }));
  process.env.KODEGG_DATA = data;
  const { jalankan, bacaArsip } = await import("../arsip-discord.mjs"), log = [];
  assert.equal(jalankan(rumah, { log: (x) => log.push(x) }).baru, 1);
  assert.equal(bacaArsip(rumah)["fish-it"].channel["game-updates"].post.length, 2);
  assert.match(readFileSync(join(rumah, "fish-it", "game-updates.md"), "utf8"), /New rod is here/);
  const peta = readFileSync(join(data, "kanal-asal.json"), "utf8");
  assert.match(peta, new RegExp(KANAL));
  assert.ok(![...log, peta].join("\n").match(/rahasia|New rod/), "log & peta tak memuat isi chat");
  assert.equal(jalankan(rumah, { log: () => {} }).ubah.size, 0);
  // Channel update-resmi* tak tercatat di feed, tapi tetap masuk arsip.
  assert.equal(jalankan(rumah, { tambahan: [{ p: { ...p, id: id(-3), url: p.url.replace(/\d+$/, id(-4)) }, teks: "Only in the update channel" }], log: () => {} }).baru, 1);
  assert.equal(bacaArsip(rumah)["fish-it"].channel["game-updates"].post.length, 3);
});

test("petaKanal: server diambil dari tautan postingannya, bukan dari server pertama gamenya", () => {
  const post = [{ url: "https://discord.com/channels/77/500/1" }];
  const p = petaKanal({ rt3: { id: "rt3", nama: "RT3", channel: { news: { nama: "news", kanal: ["500"], post }, lain: { nama: "lain", kanal: ["501"], post: [] } } } }, server);
  assert.deepEqual([p["500"].guildId, p["501"].guildId], ["77", "1"]);
});
