// Pengumuman update game dari Discord resmi (src/update-resmi.mjs, baca-update.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { gabungUpdate, kodeNyasar, masaBerlaku, jamSelesai, pangkasDibaca, periksa, perluDibaca, pilihCalon, sampaiKapan, sidik, siapTeks, waktuId, waktuRelatif } from "../src/update-resmi.mjs";
import { channelFeed, idWaktu } from "../src/sources/discord.mjs";
import { ringkas } from "../baca-update.mjs";

const NOW = Date.parse("2026-12-18T18:00:00Z");
const PATCH = "# Version 4.0 server maintenance from <t:1797501600> to <t:1797519600:F>. <:tools:123> **Pa gur yv y porthaur** will be available afterwards. [Read more](https://x.com/a) @everyone Reward: Clear Drop x5,000";
const p = (id, game, extra = {}) => ({ id, game, platform: "mobile", waktu: "2026-12-18T10:00:00.000Z", url: `https://discord.com/channels/1/2/${id}`, kode: [], ...extra });
const h = (id, extra = {}) => ({ id, jenis: "jadwal", judul_id: "Maintenance Version 4.0", judul_en: "Version 4.0 maintenance", isi_id: "Server tutup untuk Version 4.0, Pa gur yv y porthaur.", isi_en: "Servers close for Version 4.0, Pa gur yv y porthaur.", istilah: ["Pa gur yv y porthaur"], ...extra });

test("teks siap baca: stempel waktu jadi tanggal UTC, sebutan, emoji server & tautan dibuang", () => {
  const t = siapTeks(PATCH);
  assert.match(t, /from 17 December 2026 10:00 UTC to 17 December 2026 15:00 UTC/);
  assert.match(t, /Pa gur yv y porthaur will be available afterwards\. Read more/);
  assert.doesNotMatch(t, /https?:|@everyone|<|\*\*/);
  assert.equal(siapTeks("𝗦𝘂𝗽𝗿𝗲𝗺𝗲"), "Supreme");
});

test("calon: pengumuman campur bahasa dibaca dari bagian Inggris/Indonesianya, tweet asing tetap dilewati", () => {
  const campur = `⛽ ใครทำเควสเติมน้ำมันแล้วไม่ขึ้น ต้องเติมที่ปั๊มให้ได้ 1 ลิตรขึ้นไปนะครับ ถ้าถังยังเกือบเต็มจะเติมได้ไม่ถึง เควสเลยไม่นับ
${"เรือหางยาวขับแป๊บเดียวก็พอ มอไซต้องขี่สัก 2-3 นาที ".repeat(90)}

🇬🇧 If the fuel quest isn't counting, you need to put at least 1 liter in at a pump. If your tank is almost full you can't fit 1 liter, so it won't count.

🇮🇩 Kalau quest isi bensin tidak terhitung, kamu harus isi minimal 1 liter di pom bensin.`;
  const korea = "명조:워더링 웨이브 2.8 버전 업데이트 안내입니다. 새로운 공명자를 만나보세요!\nWuthering Waves Version 2.8 Resonator Phrolova\n#WutheringWaves #WuwaCreators";
  const r = pilihCalon([{ p: p("1", "native-southerner", { bahasa: "th" }), teks: campur }, { p: p("2", "wuwa", { bahasa: "ko" }), teks: korea }], {}, NOW);
  assert.deepEqual(r.map((x) => x.game), ["native-southerner"]);
  assert.match(r[0].teks, /^🇬🇧 If the fuel quest isn't counting, you need to put at least 1 liter/);
  assert.match(r[0].teks, /kamu harus isi minimal 1 liter di pom bensin\.$/);
  assert.doesNotMatch(r[0].teks, /[\u0e01-\u0e5b]/);
});

test("calon: hanya server resmi, Inggris/Indonesia, ≤7 hari, belum dibaca, salinan kembar sekali", () => {
  const daftar = [
    { p: p("1", "r1999"), teks: PATCH },
    { p: p("2", "r1999", { url: "https://discord.com/channels/1/2/1" }), teks: PATCH },
    { p: p("3", "wuwa", { bahasa: "ko" }), teks: PATCH },
    { p: p("4", "x", { komunitas: true }), teks: PATCH },
    { p: p("5", "gi", { waktu: "2026-12-01T00:00:00Z" }), teks: PATCH },
    { p: p("6", "gi"), teks: "Hi!" },
    { p: p("7", "hsr"), teks: PATCH },
    { p: { id: "8", jenis: "follow", game: "hsr" }, teks: PATCH },
    { p: p("9", "hsr", { dihapus: true }), teks: PATCH },
    { p: p("10", null), teks: PATCH },
  ];
  assert.deepEqual(pilihCalon(daftar, {}, NOW).map((x) => x.id), ["7", "1"]);
  assert.deepEqual(pilihCalon(daftar, { 7: sidik(siapTeks(PATCH)) }, NOW).map((x) => x.id), ["1"]);
  assert.deepEqual(pilihCalon(daftar, { 7: "teks-lama" }, NOW).map((x) => x.id), ["7", "1"], "teks diedit → dibaca ulang");
  // Waktu terbit asli dari ID pesan di tautan, bukan waktu diteruskan.
  const terus = p("11", "acx", { waktu: "2026-12-18T13:40:11.000Z", url: "https://discord.com/channels/1216386578856022066/1399381537983823992/1583475708087509195" });
  assert.match(pilihCalon([{ p: terus, teks: PATCH }], {}, NOW)[0].waktu, /^2026-12-18T13:27:08/);
  // Nomor event Roblox bukan ID pesan Discord: waktunya tetap jam mulai event-nya.
  const event = p("12", "volleyballlegends", { waktu: "2026-12-18T13:40:11.000Z", url: "https://www.roblox.com/events/471535563126735406" });
  assert.equal(pilihCalon([{ p: event, teks: PATCH }], {}, NOW)[0].waktu, "2026-12-18T13:40:11.000Z");
});

test("pagar: angka & istilah harus ada di pengumuman; tautan, kode, kosong ditolak", () => {
  const t = siapTeks(PATCH);
  assert.equal(periksa(h("1"), t).ok, true);
  assert.equal(periksa(h("1", { isi_id: "Hadiahnya Clear Drop x5.000 pada 17 Desember 2026.", istilah: ["Clear Drop"] }), t).ok, true, "5.000 = 5,000");
  assert.match(periksa(h("1", { isi_en: "Servers close for 6 hours." }), t).alasan, /angka 6/);
  assert.match(periksa(h("1", { isi_id: "Server tutup untuk Version 40.", istilah: [] }), t).alasan, /angka 40/);
  assert.match(periksa(h("1", { isi_id: "Banner Vertin dibuka.", istilah: ["Vertin"] }), t).alasan, /istilah "Vertin"/);
  assert.match(periksa(h("1", { isi_id: "Baca di https://contoh.com sekarang." }), t).alasan, /tautan/);
  assert.match(periksa(h("1", { isi_id: "Pakai NATAL untuk hadiah." }), t, { kode: ["NATAL"] }).alasan, /kode NATAL/);
  const kutip = siapTeks('The new AstralOp "Vita" and the [On Fate\'s Cue] banner arrive in Version 4.0.');
  assert.equal(periksa(h("1", { isi_id: "Version 4.0 membawa AstralOp Vita dan On Fate's Cue.", isi_en: "Version 4.0 adds AstralOp Vita.", istilah: ["AstralOp Vita", "On Fate's Cue"] }), kutip).ok, true, "tanda kutip & kurung siku diabaikan");
  assert.match(periksa(h("1", { judul_en: "" }), t).alasan, /kosong/);
  assert.equal(periksa(h("1", { judul_id: "🎄 Maintenance Version 4.0" }), t).isi.judul.id, "Maintenance Version 4.0");
});

test("pagar: istilah game tak boleh diterjemahkan di versi Indonesia", () => {
  const t = siapTeks("Updated Holy Flower Fairy Selection Pool. Event Time: 18/12/2026 - 24/12/2026. Scarlet Bloom and Peony are here to help!");
  const x = { judul_en: "Holy Flower Fairy Selection Pool updated", isi_en: "Scarlet Bloom and Peony are in the pool.", isi_id: "Scarlet Bloom dan Peony tersedia.", istilah: ["Holy Flower Fairy Selection Pool", "Scarlet Bloom", "Peony"] };
  assert.match(periksa(h("1", { ...x, judul_id: "Pool Pemilihan Holy Flower Fairy diperbarui" }), t).alasan, /diterjemahkan/);
  assert.equal(periksa(h("1", { ...x, judul_id: "Holy Flower Fairy Selection Pool diperbarui" }), t).ok, true);
});

test("pagar: waktu relatif ditolak, lama waktu & nama resmi tidak", () => {
  for (const s of ["Chapter Embers of the Everbright dirilis dalam 5 hari", "arrives in 5 days", "Event berakhir 3 hari lagi", "Update besok", "Maintenance hari ini", "Banner minggu depan", "Ends tomorrow", "Live this weekend", "Update released today", "2 days left", "hadir dalam beberapa jam"])
    assert.ok(waktuRelatif(s), s);
  for (const s of ["Login 7 hari untuk hadiah", "Log in for 7 days", "Selesaikan dalam 3 hari", "Finish it within 3 days", "Maintenance 22 Desember 2026", "Sudah bisa dimainkan sekarang", "Christmas P1 sudah rilis", "Harinya Sabtu", "x2 drop setiap hari", "Minggu, 20 Desember", "berlaku 14 hari setelah login"])
    assert.equal(waktuRelatif(s), null, s);
  assert.equal(waktuRelatif("Event Today's Gift dibuka", ["Today's Gift"]), null);
  const t = siapTeks("Wuthering Waves: Embers of the Everbright, 5 days to go! The Chapter of the Year arrives on December 22 (UTC+8).");
  const x = { judul_id: "Embers of the Everbright rilis 22 Desember", judul_en: "Embers of the Everbright arrives December 22", isi_id: "Chapter of the Year hadir 22 Desember (UTC+8).", isi_en: "The Chapter of the Year arrives on December 22 (UTC+8).", istilah: ["Embers of the Everbright", "Chapter of the Year"] };
  assert.equal(periksa(h("1", x), t).ok, true);
  assert.match(periksa(h("1", { ...x, judul_en: "Embers of the Everbright arrives in 5 days" }), t).alasan, /waktu relatif "in 5 days"/);
});

test("versi aturan naik: versi 1 dibaca ulang semua, versi 2 hanya yang memuat waktu relatif", () => {
  const u = (id, judul) => ({ id, judul: { id: judul, en: judul }, isi: { id: "a", en: "a" } });
  const dibaca = { 1: "a", 2: "b", 3: "c" }, update = { wuwa: [u("1", "Rilis dalam 5 hari")], gi: [u("2", "Rilis 22 Desember")] };
  assert.deepEqual(perluDibaca({ dibaca, update }), {});
  assert.deepEqual(perluDibaca({ versi: 2, dibaca, update }), { 2: "b", 3: "c" });
  assert.deepEqual(perluDibaca({ versi: 3, dibaca, update }), dibaca);
});

test("pengumuman yang dibaca ulang tak dianggap kabar yang sudah tayang", async () => {
  const masuk = [];
  const client = { messages: { create: async (q) => { masuk.push(JSON.parse(q.messages[0].content)); return { stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify({ hasil: [h("1")] }) }] }; } } };
  const u = (id, judul) => ({ id, judul: { id: judul, en: judul } });
  await ringkas(client, [{ id: "1", game: "r1999", waktu: "2026-12-18T10:00:00.000Z", url: null, teks: siapTeks(PATCH), sidik: "baru" }], { tercatat: { r1999: [u("1", "Judul lamanya sendiri"), u("9", "Kabar lain")] }, log: () => {} });
  assert.deepEqual(masuk[0].tercatat, { r1999: ["Kabar lain"] });
});

test("tanggal berakhir: harus tertulis di pengumuman dan masuk akal", () => {
  const t = siapTeks(PATCH), w = "2026-12-16T10:00:00Z";
  assert.equal(sampaiKapan("2026-12-17", t, w), "2026-12-17");
  assert.equal(sampaiKapan("2026-12-29", t, w), null, "29 tak tertulis");
  assert.equal(sampaiKapan("2026-11-17", t, w), null, "sebelum terbit");
  assert.equal(sampaiKapan("2027-12-17", t, w), null, "terlalu jauh");
  assert.equal(sampaiKapan("", t, w), null);
});

test("event Roblox: tanggal mulai yang tertulis bukan tanggal selesai", () => {
  const t = "The Christmas Incident\nArriving December 25! Gifts until December 30.", w = "2026-12-25T17:00:18.842Z", akhir = "2027-01-01T17:00:18.842Z";
  assert.deepEqual(masaBerlaku({ jenis: "event", sampai: "2026-12-25" }, t, w, { akhir }), { jenis: "event", sampai: "2027-01-01", selesai: akhir });
  assert.deepEqual(masaBerlaku({ jenis: "event", sampai: "2026-12-30" }, t, w, { akhir }), { jenis: "event", sampai: "2026-12-30" }, "tenggat yang lebih awal tetap dipakai");
  assert.deepEqual(masaBerlaku({ jenis: "event", sampai: "" }, t, w, { akhir }), { jenis: "event", sampai: "2027-01-01", selesai: akhir });
  assert.deepEqual(masaBerlaku({ jenis: "jadwal", sampai: "2026-12-25" }, t, w, { akhir }), { jenis: "event", sampai: "2027-01-01", selesai: akhir }, "sudah berjalan, bukan jadwal");
  assert.deepEqual(masaBerlaku({ jenis: "update", sampai: "2026-12-25" }, t, w, { akhir }), { jenis: "update", sampai: null });
  assert.deepEqual(masaBerlaku({ jenis: "event", sampai: "2026-12-25" }, t, w, { akhir: "2026-12-25T23:00:00Z" }), { jenis: "event", sampai: "2026-12-25", selesai: "2026-12-25T23:00:00Z" }, "event sehari");
  // Pengumuman Discord tak punya jam selesai: hasilnya sama seperti sebelumnya.
  assert.deepEqual(masaBerlaku({ jenis: "event", sampai: "2026-12-25" }, t, w), { jenis: "event", sampai: "2026-12-25" });
  assert.deepEqual(masaBerlaku({ jenis: "event", sampai: "" }, t, w, { akhir, tersimpan: "2026-12-31" }), { jenis: "event", sampai: "2026-12-31" });
});

test("jam selesai event Roblox dipasang dari jadwal resminya, dan ikut mundur", () => {
  const u = (id, sampai, x = {}) => ({ id, jenis: "event", waktu: "2026-12-28T23:00:16Z", sampai, url: `https://www.roblox.com/events/${id}`, ...x }), akhir = "2026-12-29T00:00:16.670Z", mundur = "2026-12-30T02:00:00.000Z";
  const jalan = { a: [{ id: "1", akhir }, { id: "2", akhir }, { id: "3", akhir: mundur }, { id: "5", akhir }] };
  const r = jamSelesai({ a: [u("1", "2026-12-29"), u("2", "2027-01-04"), u("3", "2026-12-29", { selesai: akhir }), u("4", "2026-12-29", { selesai: akhir }), u("5", "2026-12-29", { jenis: "update" })], b: [u("9", "2026-12-29", { url: null })] }, jalan);
  assert.deepEqual(r.a.map((x) => [x.sampai, x.selesai]), [
    ["2026-12-29", akhir],
    ["2027-01-04", undefined], // tanggalnya dari teks pengumuman, beda dengan jadwal Roblox
    ["2026-12-30", mundur],
    ["2026-12-29", akhir], // sudah tak berjalan: jamnya tetap diingat
    ["2026-12-29", undefined],
  ]);
  assert.equal(r.b[0].selesai, undefined);
  assert.deepEqual(jamSelesai({ a: [u("1", "2026-12-29")] }, undefined).a, [u("1", "2026-12-29")]);
});

test("gabung: terbaru dulu, yang dihapus & tua keluar, edit jadi 'lain' menarik ringkasannya", () => {
  const u = (id, waktu) => ({ id, waktu, jenis: "update", judul: { id: "a", en: "a" }, isi: { id: "a", en: "a" } });
  const lama = { gi: [u("1", "2026-12-10T00:00:00Z"), u("2", "2026-12-09T00:00:00Z"), u("3", "2026-09-01T00:00:00Z")] };
  const g = gabungUpdate(lama, [{ ...u("4", "2026-12-18T00:00:00Z"), game: "gi" }, { id: "2", game: "gi", waktu: "2026-12-09T00:00:00Z" }], { dihapus: new Set(["1"]), now: NOW });
  assert.deepEqual(g.gi.map((x) => x.id), ["4"]);
  assert.equal(g.gi[0].game, undefined);
  assert.deepEqual(gabungUpdate({ gi: [u("3", "2026-09-01T00:00:00Z")] }, [], { now: NOW }), {}, "game tanpa update tak disimpan");
});

test("catatan sudah-dibaca dipangkas; kode di channel update jadi bahan alarm", () => {
  const baru = idWaktu(NOW - 864e5), tua = idWaktu(NOW - 30 * 864e5);
  assert.ok(Math.abs(waktuId(baru) - (NOW - 864e5)) < 1000);
  assert.deepEqual(pangkasDibaca({ [baru]: "a", [tua]: "b" }, NOW), { [baru]: "a" });
  const kita = new Map([["gi", new Map([["lama1", "aktif"]])]]);
  const n = kodeNyasar([p("1", "gi", { kode: [{ code: "LAMA1" }, { code: "BARU1" }] }), p("2", "gi", { kode: [{ code: "LAMA1" }] })], kita, { now: NOW });
  assert.deepEqual(n.map((x) => [x.id, x.ragu.map((r) => r.code)]), [["1", ["BARU1"]]]);
});

test("kode yang sudah dibaca dari kode-resmi atau manual tak memicu alarm lewat update-resmi", () => {
  // Anime Crusaders X, 18 Des 2026: pengumuman yang sama diteruskan ke dua channel.
  const url = "https://discord.com/channels/1216386578856022066/1399381537983823992/1583580413538996387";
  const salinan = p("20", "anime-crusaders", { platform: "roblox", url, kode: [{ code: "MAJORSNOWFLAKEBOOST" }] });
  const feed = [p("19", "anime-crusaders", { platform: "roblox", url, kode: [{ code: "MAJORSNOWFLAKEBOOST" }] })];
  const codes = (daftar, o) => kodeNyasar(daftar, new Map(), { now: NOW, ...o }).flatMap((x) => x.ragu.map((r) => r.code));
  assert.deepEqual(codes([salinan], { feed }), []);
  assert.deepEqual(codes([salinan]), ["MAJORSNOWFLAKEBOOST"], "hanya ada di update-resmi → tetap dilaporkan");
  assert.deepEqual(codes([{ ...salinan, url: null }], { feed }), [], "kodenya sudah tercatat di pengumuman lain");
  assert.deepEqual(codes([{ ...salinan, waktu: "2026-12-18T17:30:00.000Z" }]), [], "belum sejam: salinan di kode-resmi mungkin menyusul");
});

test("channel update-resmi* terpisah dari kode-resmi*", async () => {
  const fake = async (u) => ({ ok: true, status: 200, json: async () => (u.endsWith("/channels/111") ? { guild_id: "9" } : [{ id: "111", type: 0, name: "kode-resmi" }, { id: "222", type: 0, name: "update-resmi" }, { id: "333", type: 0, name: "update-resmi-2" }]) });
  assert.deepEqual(await channelFeed({ token: "t", channel: "111", nama: /^update-resmi/, fetchImpl: fake }), ["222", "333"]);
  assert.deepEqual(await channelFeed({ token: "t", channel: "111", fetchImpl: fake }), ["111"]);
});

test("ringkas: 'lain' dicatat tanpa tampil, gagal pagar dicoba sekali lagi lalu ditahan, galat API menyisakan antrean", async () => {
  const calon = ["1", "2", "3"].map((id) => ({ id, game: "r1999", waktu: "2026-12-18T10:00:00.000Z", url: null, teks: siapTeks(PATCH), sidik: "s" + id }));
  const jawab = (hasil) => ({ stop_reason: "end_turn", usage: { input_tokens: 10, output_tokens: 5 }, content: [{ type: "text", text: JSON.stringify({ hasil }) }] });
  const isi = [];
  const client = { messages: { create: async (q) => {
    const masuk = JSON.parse(q.messages[0].content); isi.push(masuk);
    return jawab(masuk.pesan.map((x) => (x.id === "2" ? h("2", { jenis: "lain" }) : x.id === "3" ? h("3", { isi_id: "Diskon 99% dibuka." }) : h("1"))));
  } } };
  const r = await ringkas(client, calon, { log: () => {} });
  assert.deepEqual(r.update.filter((u) => u.judul).map((u) => [u.id, u.jenis]), [["1", "jadwal"]]);
  assert.deepEqual(r.dibaca, { 1: "s1", 2: "s2", 3: "s3" });
  assert.equal(r.ditahan.length, 1);
  assert.deepEqual(isi.map((x) => x.pesan.length), [3, 1], "yang gagal pagar ditanya ulang sekali");
  assert.equal(isi[0].pesan[0].perbaiki, undefined);
  assert.match(isi[1].pesan[0].perbaiki, /angka 99/, "percobaan kedua diberi tahu alasannya");
  const rusak = await ringkas({ messages: { create: async () => { throw new Error("529"); } } }, calon, { log: () => {} });
  assert.equal(rusak.galat.message, "529");
  assert.deepEqual(rusak.dibaca, {});
});

test("game yang punya halaman Update: riwayat disimpan permanen, jadwal lama tetap dibuang", () => {
  const u = (id, hari, jenis = "update") => ({ id, waktu: new Date(NOW - hari * 864e5).toISOString(), jenis, judul: { id: "a", en: "a" }, isi: { id: "b", en: "b" } });
  const daftar = [...Array(12)].map((_, i) => u(`${i}`, i * 30)).concat(u("jadwal", 60, "jadwal"));
  const r = gabungUpdate({ acx: daftar, lain: daftar }, [], { permanen: new Set(["acx"]), now: NOW });
  assert.equal(r.acx.length, 12);
  assert.ok(!r.acx.some((x) => x.id === "jadwal"));
  assert.deepEqual(r.lain.map((x) => x.id), ["0", "1"]);
});
