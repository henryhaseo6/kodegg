// Kotak masuk: pesan yang di-forward / ditempel pemilik situs. Bentuk forward = pesan asli 20 Des 2026.
import test from "node:test";
import assert from "node:assert/strict";
import { catatPesan, gabungUlang, kodeResmiBaru, pemicuCepat } from "../baca-discord.mjs";
import { bacaTempelan, dariFollow, ditarik, gantikanForward, lengkapiBerkas, petaNama, rapikanKotak } from "../src/kotak-masuk.mjs";
import { perluCek, isiIssue } from "../src/alarm-kode-discord.mjs";
import { NAMA_FEED, channelFeed, pemilikServer } from "../src/sources/discord.mjs";
import { pilihCalon, sidik, siapTeks } from "../src/update-resmi.mjs";
import { bandingkan, calonKodeAi } from "../src/kode-ai.mjs";

const SAYA = "111111111111111111", NAMA = "nama_akun_pemilik";
const roblox = Object.fromEntries([["trench-decay", "Trench Decay"], ["fish-it", "Fish It!"], ["restaurant-tycoon-2", "Restaurant Tycoon 2"], ["restaurant-tycoon-3", "Restaurant Tycoon 3"], ["overkill", "OVERKILL"], ["illegal-soccer", "Illegal Soccer"], ["k1", "Kembar"], ["k2", "Kembar"]].map(([id, name]) => [id, { name }]));
const nama = petaNama(roblox), opsi = { nama, pemilik: SAYA };
const DASAR = Date.parse("2026-12-20T08:00:00Z");
const id = (menit) => String(BigInt(DASAR + menit * 60e3 - 1420070400000) << 22n);
const waktu = (menit) => new Date(DASAR + menit * 60e3).toISOString();
const TRENCH = "1435354354533273663", ULTRAW = "285276870159630338", REPOTTED = "1416561349387096237";
const kirim = (menit, x = {}) => ({ id: id(menit), type: 0, channel_id: "900", timestamp: waktu(menit), author: { id: SAYA, username: NAMA }, content: "", attachments: [], embeds: [], ...x });
const forward = (menit, guild, isi, { asli = menit - 600, lampiran = [], ...x } = {}) => kirim(menit, {
  flags: 16384, message_reference: { type: 1, guild_id: guild, channel_id: "700", message_id: id(asli) },
  message_snapshots: [{ message: { type: 0, content: isi, embeds: [], attachments: lampiran, timestamp: waktu(asli) } }], ...x,
});
const baca = (pesan, kita = new Map()) => rapikanKotak(pesan, opsi).pesan.map((m) => catatPesan(m, kita));

test("forward kode: game dari server asal, waktu asli, tautan asli, tanpa nama pengirim", () => {
  const [p] = baca([forward(0, TRENCH, "New code: `WINTERTRENCH` gives 500 cash!")]);
  assert.deepEqual([p.game, p.platform, p.masuk, p.kode[0].code], ["trench-decay", "roblox", "forward", "WINTERTRENCH"]);
  assert.equal(p.waktu, waktu(-600));
  assert.equal(p.url, `https://discord.com/channels/${TRENCH}/700/${id(-600)}`);
  assert.ok(!JSON.stringify(p).includes(NAMA) && !JSON.stringify(p).includes(SAYA));
  assert.deepEqual(kodeResmiBaru([p], new Map()), ["trench-decay:WINTERTRENCH"]);
});

test("cuma jelas sebagai kode dari nama channelnya → ditahan; balasan \"kode\" memasangnya", () => {
  for (const [t, kode] of [["MERRYXMAS26", "MERRYXMAS26"], ["RAGHHHH!!!!", "RAGHHHH!!!!"], ["PIXELMAS - 50K gems, 15,000 ORE, 500 crest tokens. LEVEL REQ: 25", "PIXELMAS"]]) {
    const f = forward(0, TRENCH, t), [p] = baca([f]);
    assert.deepEqual([p.kode.length, p.ragu.map((r) => r.code)], [0, [kode]], t);
    assert.match(perluCek([p], DASAR)[0].alasan[0], /balas pesan itu .* "kode"/);
    for (const L of [[f, kirim(1, { content: "kode" })], [f, forward(2, TRENCH, "lain lagi"), kirim(200, { type: 19, content: "Kode!", message_reference: { message_id: f.id } })]]) {
      const [q] = baca(L);
      assert.deepEqual([q.kode.map((k) => k.code), q.ragu, q.channelAsal], [[kode], undefined, "TRENCH: DECAY #codes"], t);
    }
  }
  const [d] = baca([forward(0, TRENCH, "## OTHER ACTIVE CODES\n\n・METEOR \n・70KLIKES")]);
  assert.deepEqual([d.kode.map((k) => k.code), d.ragu.map((r) => r.code)], [["70KLIKES"], ["METEOR"]], "yang terlewat dari daftar dikabarkan");
  const [e] = baca([forward(0, TRENCH, "## OTHER ACTIVE CODES\n\n・METEOR \n・70KLIKES"), kirim(1, { content: "kode" })]);
  assert.deepEqual([e.kode.map((k) => k.code).sort(), e.ragu], [["70KLIKES", "METEOR"], undefined]);
  const f = forward(0, "999", "MERRYXMAS26");
  for (const L of [[f, kirim(1, { content: "Trench Decay" }), kirim(2, { content: "kode" })], [f, kirim(1, { content: "kode" }), kirim(2, { content: "Trench Decay" })]]) assert.deepEqual(baca(L).map((p) => [p.game, p.kode[0]?.code]), [["trench-decay", "MERRYXMAS26"]]);
  assert.equal(baca([forward(0, TRENCH, "MERRYXMAS26")], new Map([["trench-decay", new Map([["merryxmas26", "aktif"]])]]))[0].ragu, undefined, "kode yang sudah kita punya tak dialarmkan");
});

test("channel yang ID-nya dikenal: kode polos dari #codes langsung diterima, game dari servernya", () => {
  const f = forward(0, "1572328438461890660", "UPDATE1"); f.message_reference.channel_id = "1572445218983383040";
  const [p] = baca([f]);
  assert.deepEqual([p.game, p.platform, p.komunitas, p.channelAsal, p.kode.map((k) => k.code)], ["shinobi-origins", "roblox", undefined, "Shinobi Origins #codes", ["UPDATE1"]]);
});

test("nama pengirim tak pernah tersimpan, di channel dan cara kirim apa pun", () => {
  const semua = rapikanKotak([kirim(0, { content: "Trench Decay\nNew code: `ABC123`" }), forward(1, "999", "Code: `XYZ789`"), kirim(2, { content: "halo" }), forward(3, TRENCH, "x", { lampiran: [{ content_type: "image/png", url: "https://cdn/x.png" }] })], opsi).pesan;
  assert.equal(semua.length, 4);
  for (const m of semua) { assert.equal(m.author, undefined); assert.ok(!JSON.stringify(catatPesan(m, new Map())).includes(NAMA)); }
});

test("pesan Follow tak disentuh; pesan orang lain diabaikan; webhook sendiri boleh", () => {
  const follow = { id: id(0), type: 0, webhook_id: "5", flags: 2, author: { id: "5", username: "Fish It! #game-updates" }, content: "x", message_reference: { guild_id: "1298127149919637525", channel_id: "1", message_id: "2" } };
  const tanda = { id: id(1), type: 12, author: { id: SAYA, username: NAMA }, content: "Fish It! #codes" };
  assert.ok(dariFollow(follow) && dariFollow(tanda));
  const r = rapikanKotak([follow, tanda, kirim(2, { author: { id: "222", username: "orang" }, content: "Trench Decay\nCode: `PALSU1`" }), kirim(3, { webhook_id: "8", author: { id: "8", username: "HP" }, content: "Trench Decay\nCode: `BENAR1`" })], opsi);
  assert.equal(r.diabaikan, 1);
  assert.equal(r.pesan[0], follow); assert.equal(r.pesan[1], tanda);
  assert.deepEqual(r.pesan.slice(2).map((m) => catatPesan(m, new Map()).kode.map((k) => k.code)), [["BENAR1"]]);
  assert.equal(rapikanKotak([kirim(0, { content: "Trench Decay\nCode: `X12345`" })], { nama, pemilik: null }).pesan.length, 0, "pemilik tak diketahui → tak ada yang dibaca");
});

test("server berisi beberapa game: disebut → game itu; judul menentukan; tak disebut → ditahan", () => {
  const g = (guild, t) => { const [p] = baca([forward(0, guild, t)]); return [p.game, !!p.sebab]; };
  assert.deepEqual(g(ULTRAW, "Restaurant Tycoon 2 Update - Christmas Drop!\nUse code `xmas99` for a present"), ["restaurant-tycoon-2", false]);
  assert.deepEqual(g(ULTRAW, "Restaurant Tycoon 3 Update\nAlso out now in Restaurant Tycoon 2"), ["restaurant-tycoon-3", false]);
  assert.deepEqual(g(ULTRAW, "New update is live for all of our games, go and have a look!"), [null, true]);
  assert.deepEqual(g(REPOTTED, "OVERKILL update is out! Code: `KILL50`"), ["overkill", false]);
  assert.deepEqual(g(REPOTTED, "Update is out! Code: `KILL50`"), [null, true]);
  const [p] = baca([forward(0, REPOTTED, "Update is out! Code: `KILL50`")]);
  assert.deepEqual(kodeResmiBaru([p], new Map()), [], "tak pernah tayang di game tebakan");
});

test("tak jelas gamenya → email; nama game sesudahnya, balasan, atau sebelumnya membereskan", () => {
  const f = forward(0, "999", "Code: `ABC123`"), [p] = baca([f]);
  assert.equal(p.game, null);
  assert.equal(pemicuCepat([p], new Map()).length, 1, "emailnya tak menunggu run tiap jam");
  assert.equal(rapikanKotak([f, kirim(1, { content: "Trench Decay" }), kirim(2, { content: "kode" })], opsi).balasan, 2);
  const [c] = perluCek([p], DASAR + 3600e3);
  assert.match(c.alasan[0], /ID 999\) belum terdaftar.*Balas pesan itu/);
  assert.ok(!isiIssue(c).body.includes(NAMA));
  for (const [ket, L] of [
    ["pesan sesudahnya", [f, kirim(1, { content: "trench decay" })]],
    ["balasan belakangan", [f, forward(5, TRENCH, "lain"), kirim(300, { type: 19, content: "Trench Decay", message_reference: { type: 0, channel_id: "900", message_id: f.id } })]],
    ["pesan sebelumnya", [kirim(-2, { content: "Trench Decay" }), f]],
  ]) assert.deepEqual([baca(L)[0].game, baca(L)[0].kode[0].code], ["trench-decay", "ABC123"], ket);
  assert.equal(baca([f, kirim(30, { content: "Trench Decay" })])[0].game, null, "terlalu lama tanpa dibalas");
  assert.equal(baca([forward(0, TRENCH, "Code: `ABC123`"), kirim(1, { content: "Fish It!" }), kirim(2, { content: "Code: `FISH99`" })]).map((x) => x.game).join(), "trench-decay,fish-it", "yang sudah jelas tak ditimpa");
});

test("tempelan: nama game di baris pertama, tautan pesan, dan kepala pesan berisi nama orang dibuang", () => {
  assert.deepEqual(bacaTempelan("Trench Decay:\nSiDev — 12/19/26, 5:30 PM\nNew code: `A1B2C3`", nama), { teks: "New code: `A1B2C3`", label: { game: "trench-decay", platform: "roblox" }, ref: null });
  assert.equal(bacaTempelan("RT3\nSiDev — 5:30 PM\nisi\nWinter Event — 5:00 PM", nama).teks, "isi\nWinter Event — 5:00 PM", "jadwal di dalam teks tetap ada");
  const [p] = baca([kirim(0, { content: `https://discord.com/channels/${TRENCH}/700/${id(-900)}\nNew code: \`A1B2C3\`` })]);
  assert.deepEqual([p.game, p.waktu, p.masuk], ["trench-decay", waktu(-900), "tempel"]);
  assert.equal(baca([kirim(0, { content: "Kembar\nCode: `A1B2C3`" })])[0].game, null, "nama milik dua game tak ditebak");
  assert.equal(baca([kirim(0, { content: "Code: `A1B2C3`" })])[0].sebab, "tempelan tanpa nama game");
});

test("beberapa pesan pendek disalin sekaligus: nama pengirim dibuang di semua baris, jadwal tetap", () => {
  const teks = (isi) => bacaTempelan(isi, nama).teks;
  assert.equal(teks("OVERKILL\nSiDev — 02:45\nadded two powers\n[02:46]USE CODE `A1B2C3`\nSiDev — 02:54\nWinter Event — 19:00\nSiDev — Today at 03:10\nok"),
    "added two powers\nUSE CODE `A1B2C3`\nWinter Event — 19:00\nok");
  assert.equal(teks("RT3\nSiDev — 12/24/26, 2:45 AM\nsatu\nSiDev — 2:54 AM\ndua"), "satu\ndua", "nama dikenal dari kepala bertanggal");
  assert.equal(teks("RT3\nSiDev — Kemarin pukul 02.45\nsatu\nSiDev — 02.54\ndua"), "satu\ndua", "Discord berbahasa Indonesia");
  assert.equal(teks("RT3\nSiDev\nBOT\n — 2:45 AM\nsatu\nSiDev\nBOT\n — 2:54 AM\ndua"), "satu\ndua", "nama berlabel tersalin beberapa baris");
  assert.equal(teks("RT3\nJadwal:\n[19:00] Admin Abuse\nWinter Event — 5:00 PM"), "Jadwal:\n[19:00] Admin Abuse\nWinter Event — 5:00 PM", "tanpa kepala pesan, isinya tak disentuh");
  assert.equal(teks("RT3\nSiDev — 02:45\nCode `A1B2C3` — today only\nBig update — today at 5 PM"), "Code `A1B2C3` — today only\nBig update — today at 5 PM", "kalimat biasa bukan kepala pesan");
  assert.deepEqual(bacaTempelan("SiDev — 12/19/26, 5:30 PM\nTrench Decay\nisi", nama).label, { game: "trench-decay", platform: "roblox" }, "nama game sesudah kepala pesan");
  assert.equal(teks("RT3\nPesta Natal\nmap baru\n— 19:00"), "Pesta Natal\nmap baru\n— 19:00");
  assert.equal(teks("RT3\nUpdate besok:\nmap baru\nkode baru\nboss baru\n— 19:00"), "Update besok:\nmap baru\nkode baru\nboss baru\n— 19:00");
});

test("tempelan panjang (.txt) ikut terbaca; gagal diunduh tak menghentikan apa pun", async () => {
  const L = [kirim(0, { content: "Trench Decay", attachments: [{ filename: "message.txt", content_type: "text/plain; charset=utf-8", size: 90, url: "https://cdn/t" }] })];
  await lengkapiBerkas(L, { fetchImpl: async () => ({ ok: true, text: async () => "Big update!\nCode: `LONGONE1`" }) });
  assert.deepEqual(baca(L).map((p) => [p.game, p.kode[0].code]), [["trench-decay", "LONGONE1"]]);
  const log = [];
  await lengkapiBerkas([kirim(0, { attachments: [{ filename: "a.txt", url: "x" }] })], { fetchImpl: async () => ({ ok: false, status: 404 }), log: (x) => log.push(x) });
  assert.equal(log.length, 1);
});

test("screenshot tanpa teks → dibaca OCR; gambar pengumuman bertanggal biasa tidak", () => {
  const png = [{ content_type: "image/png", url: "https://cdn/x.png" }];
  assert.equal(baca([kirim(0, { content: "Trench Decay", attachments: png })])[0]?.gambar, 1);
  const [p] = baca([forward(0, TRENCH, "The winter update is live with a new map, three weapons and a lot of fixes for everyone.", { lampiran: png })]);
  assert.equal(p.gambar, undefined);
  const [q] = baca([forward(0, TRENCH, "@everyone\n\nAdded Monarch Race; Rebalanced Floor 3", { lampiran: png })]);
  assert.deepEqual([q.gambar, pilihCalon([{ p: q, teks: q.cuplikan }], {}, DASAR).length, pilihCalon([{ p: { ...q, masuk: undefined }, teks: q.cuplikan }], {}, DASAR).length], [undefined, 1, 0], "update pendek tetap diringkas");
  assert.equal(pilihCalon([{ p, teks: p.cuplikan }], {}, DASAR).length, 1, "masuk antrean ringkasan");
});

test("di-forward ulang → yang lama digantikan; dihapus dari kotak masuk → ditarik", () => {
  const a = forward(0, TRENCH, "Code: `SALAH11`", { asli: -50 }), b = forward(9, TRENCH, "Code: `BENAR11`", { asli: -50 });
  const [x, y] = baca([a, b]);
  assert.deepEqual([x.dihapus, x.kode.length, y.kode[0].code], [true, 0, "BENAR11"]);
  assert.deepEqual(perluCek([x], DASAR), []);
  const lama = baca([a, forward(3, TRENCH, "Code: `TETAP11`")]), sisa = [forward(3, TRENCH, "Code: `TETAP11`")];
  const t = ditarik(lama, sisa, { kanal: "900", dari: id(-5) });
  assert.deepEqual(t.map((p) => p.id), [a.id]);
  const { pesan, berubah } = gabungUlang(lama, [...baca(sisa), ...t]);
  assert.deepEqual([berubah.length, pesan[0].kode.length, pesan[1].kode.length], [1, 0, 1]);
  assert.deepEqual(ditarik(pesan, sisa, { kanal: "900", dari: id(-5) }), [], "run berikutnya tak mengulang");
  assert.deepEqual(ditarik(lama, [], { kanal: "900", dari: id(60) }), [], "di luar jendela baca ulang");
  const tanpa = baca([forward(0, "999", "Code: `ABC123`")]), dengan = baca([forward(0, "999", "Code: `ABC123`"), kirim(1, { content: "Trench Decay" })]);
  assert.equal(gabungUlang(tanpa, dengan).berubah.length, 1, "nama game yang menyusul dianggap perubahan");
});

test("di-forward ulang sesudah lebih dari 3 hari: yang lama tetap digantikan, pesan lain tak disentuh", () => {
  const L = baca([forward(0, TRENCH, "Code: `SALAH11`", { asli: -50 })]), B = baca([forward(6000, TRENCH, "Code: `BENAR11`", { asli: -50 })]), lain = baca([forward(1, TRENCH, "Code: `LAIN11`", { asli: -40 }), kirim(2, { content: "Trench Decay\nCode: `TEMPEL1`" })]);
  const r = gantikanForward([...L, ...lain, ...B]);
  assert.deepEqual(r.map((p) => [p.dihapus ?? false, p.kode.map((k) => k.code).join()]), [[true, ""], [false, "LAIN11"], [false, "TEMPEL1"], [false, "BENAR11"]]);
  assert.equal(gantikanForward(r)[0], r[0], "diulang tak mengubah apa pun");
});

test("pesan yang sama lewat Follow dan Forward: ID aslinya sama, jadi cukup dibaca sekali", () => {
  const isi = "Update 12 is live with a new island and five bosses for everyone! Use code `PULAU12` for a reward", ref = { guild_id: "1298127149919637525", channel_id: "7", message_id: id(-60) };
  const follow = catatPesan({ id: id(-59), type: 0, webhook_id: "1", flags: 2, timestamp: waktu(-59), author: { username: "Fish It! #game-updates" }, content: isi, message_reference: ref }, new Map());
  const [fwd] = baca([kirim(-5, { message_reference: { ...ref, type: 1 }, message_snapshots: [{ message: { content: isi } }] })]);
  assert.equal(follow.url, fwd.url); assert.notEqual(follow.id, fwd.id);
  for (const L of [[follow, fwd], [fwd, follow]]) {
    const r = gantikanForward(L), per = Object.fromEntries(r.map((p) => [p.masuk ?? "follow", p]));
    assert.deepEqual([per.follow.kode.length, per.follow.dihapus, per.forward.kode.length, per.forward.dihapus], [1, undefined, 0, true], "salinan Follow yang dipakai, urutan mana pun");
    assert.equal(calonKodeAi(r, { [follow.id]: isi, [fwd.id]: isi }, {}, DASAR).length, 1);
  }
  // Juga yang Follow-nya di channel update-resmi (tak ada di feed), atau di-Follow di dua channel.
  const D = [follow, fwd].map((p) => ({ p, teks: isi })), s = sidik(siapTeks(isi));
  assert.deepEqual([pilihCalon(D, {}, DASAR).length, pilihCalon(D, { [follow.id]: s }, DASAR).length, pilihCalon(D, { [fwd.id]: s }, DASAR).length], [1, 0, 0]);
  assert.equal(pilihCalon([D[0], { p: fwd, teks: `${isi} and a new boss rush mode` }], { [follow.id]: s }, DASAR).length, 1, "isinya berubah → tetap dibaca");
});

test("channel kotak-masuk ikut dibaca bersama kode-resmi, dan pemilik server diambil dari API", async () => {
  assert.ok(NAMA_FEED.test("kotak-masuk") && NAMA_FEED.test("kode-resmi-10") && !NAMA_FEED.test("obrolan-kotak-masuk"));
  const fetchImpl = async (u) => ({ ok: true, status: 200, json: async () => (/channels$/.test(u) ? [{ id: "1", type: 0, name: "kode-resmi" }, { id: "2", type: 0, name: "kotak-masuk", position: 5 }, { id: "3", type: 0, name: "umum" }] : /guilds/.test(u) ? { owner_id: SAYA } : { guild_id: "9" }) });
  assert.deepEqual(await channelFeed({ token: "t", channel: "1", fetchImpl }), ["1", "2"]);
  assert.equal(await pemilikServer({ token: "t", channel: "1", fetchImpl }), SAYA);
});

test("gift card Roblox: tak dicatat sebagai kode dan tak dikirimi email, kode game di pesan yang sama tetap terbaca", () => {
  const ai = { kode: ["RBJPUGQ9UWEQ3RQC", "RBTS5UKUM4ZK7D26"], hadiah: {}, mati: [], ragu: [] }, teks = "RBJPUGQ9UWEQ3RQC\n\nRBTS5UKUM4ZK7D26\n\nTWO MORE ONES THAT I DIDNT REALIZE I HAD OK BYE UNTIL TMRW";
  const [a, b] = baca([forward(0, TRENCH, teks), forward(1, TRENCH, "RBJPUGQ9UWEQ3RQC\nUse code `WINTERTRENCH` for 500 cash!")]);
  const p = bandingkan(a, ai, null, teks);
  assert.deepEqual([p.kode, p.ragu ?? [], p.bukanKode], [[], [], ["RBJPUGQ9UWEQ3RQC", "RBTS5UKUM4ZK7D26"]]);
  assert.deepEqual(perluCek([p], DASAR), []);
  assert.deepEqual(b.kode.map((k) => k.code), ["WINTERTRENCH"]);
});

test("Build an Army! pindah server: server baru = gamenya, server lama cuma kalau menyebut namanya", () => {
  const isi = "DISCORD for 20 min x2Cash\nPAYDAY for 5 min x2Cash\nLUCKYBOOTS for 5 min 2× Luck";
  const game = (guild, t) => baca([forward(0, guild, t)])[0].game;
  assert.equal(game("1584761099834757211", isi), "build-an-army");
  assert.equal(game("1569721273779753062", isi), null);
  assert.equal(game("1569721273779753062", `Build an Army! update\n${isi}`), "build-an-army");
});
