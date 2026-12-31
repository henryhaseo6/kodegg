// Kode aktif dari pengumuman Discord resmi (src/sources/discord-resmi.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { kodeDiscord, fetchDiscordResmi, pengumumanPertama, batasSemuaMati, hadiahBerlevel, matiBersama, tungguRestart } from "../src/sources/discord-resmi.mjs";
import { giftCardRoblox, kodeDariPengumuman } from "../src/discord-kode.mjs";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pesanManual } from "../src/pengumuman-manual.mjs";

const NOW = Date.parse("2026-12-17T12:00:00Z");
const p = (id, game, waktu, kode, extra = {}) => ({ id, game, platform: "roblox", waktu, url: `https://discord.com/channels/1/2/${id}`, kode, ...extra });

test("kode aktif, masa berlaku lewat, pengumuman terlalu tua, dan Follow diabaikan", () => {
  const feed = { pesan: [
    p("1", "apl", "2026-12-16T00:01:00Z", [{ code: "CONTRACTQUEEN", reward: "50K gems, 500 crest tokens. LEVEL REQ: 25", endsAt: null }]),
    p("2", "apl", "2026-12-10T00:00:00Z", [{ code: "LEWATKODE", reward: null, endsAt: "2026-12-12T23:59:59Z" }]),
    p("3", "apl", "2026-10-01T00:00:00Z", [{ code: "TUAKODE", reward: null, endsAt: null }]),
    { id: "4", game: "apl", platform: "roblox", jenis: "follow", waktu: "2026-12-16T00:00:00Z", kode: [] },
  ] };
  const { aktif, mati } = kodeDiscord(feed, { platform: "roblox", now: NOW, manual: [] });
  assert.deepEqual(aktif.get("apl").map((k) => [k.code, k.reward, k.url]), [["CONTRACTQUEEN", "50K gems, 500 crest tokens. LEVEL REQ: 25", "https://discord.com/channels/1/2/1"]]);
  assert.deepEqual(mati.map((k) => k.code), ["LEWATKODE"]);
});

test("gift card Roblox di channel pengumuman bukan kode game (Fisch, 24 Des 2026)", () => {
  const kode = ["RBJPUGQ9UWEQ3RQC", "RBTS5UKUM4ZK7D26", "MerryChristmas"].map((code) => ({ code, reward: null, endsAt: null }));
  const feed = { pesan: [p("1", "fisch", "2026-12-16T00:01:00Z", kode)] };
  assert.deepEqual(kodeDiscord(feed, { platform: "roblox", now: NOW, manual: [] }).aktif.get("fisch").map((k) => k.code), ["MerryChristmas"]);
  // Kode game yang kebetulan mirip tetap lolos: tanpa angka, huruf kecil, atau panjangnya lain.
  for (const k of ["RBXCHRISTMASGIFT", "RB100KLIKES", "RbJPUGQ9UWEQ3RQC", "RBJPUGQ9UWEQ3RQCX"]) assert.equal(giftCardRoblox(k), false, k);
});

test("'CODE RELEASES IN ONE MINUTE' cuma janji kode (TRENCH: DECAY, 22 Des 2026)", () => {
  assert.deepEqual(kodeDariPengumuman("JOIN THE LIVESTREAM STAGE!\n\nCODE RELEASES IN ONE MINUTE", { asal: "TRENCH: DECAY #announcements" }).kode.map((k) => k.code), []);
});

test("'old codes expired' mematikan kode Discord game itu dari pengumuman sebelumnya", () => {
  const feed = { pesan: [
    p("1", "apl", "2026-12-02T00:00:00Z", [{ code: "JUSTICEFORCRYUX!", reward: "100,000 gems", endsAt: null }]),
    p("2", "apl", "2026-12-06T12:40:00Z", [], { semuaLamaMati: true }),
    p("3", "apl", "2026-12-16T00:01:00Z", [{ code: "CONTRACTQUEEN", reward: null, endsAt: null }]),
    p("4", "lain", "2026-12-02T00:00:00Z", [{ code: "TETAPHIDUP1", reward: null, endsAt: null }]),
  ] };
  const { aktif, mati } = kodeDiscord(feed, { platform: "roblox", now: NOW, manual: [] });
  assert.deepEqual(aktif.get("apl").map((k) => k.code), ["CONTRACTQUEEN"]);
  assert.deepEqual(aktif.get("lain").map((k) => k.code), ["TETAPHIDUP1"]);
  assert.deepEqual(mati.map((k) => k.code), ["JUSTICEFORCRYUX!"]);
});

test("platform dipisah; feed kosong aman", () => {
  const feed = { pesan: [{ ...p("1", "wos", "2026-12-16T03:45:00Z", [{ code: "4EmrNaz4a", reward: null, endsAt: "2026-12-20T23:59:59Z" }]), platform: "mobile" }] };
  assert.equal(kodeDiscord(feed, { platform: "roblox", now: NOW, manual: [] }).aktif.size, 0);
  assert.deepEqual(kodeDiscord(feed, { platform: "mobile", now: NOW, manual: [] }).aktif.get("wos").map((k) => [k.code, k.endsAt]), [["4EmrNaz4a", "2026-12-20T23:59:59Z"]]);
  assert.equal(kodeDiscord(null, { platform: "mobile", now: NOW, manual: [] }).aktif.size, 0);
});

test("pengumuman manual: dibaca pembaca yang sama, tautan jatuh ke undangan server resmi", () => {
  const m = pesanManual([
    { game: "anime-pixel-legends", platform: "roblox", waktu: "2026-12-06T08:40:00Z", server: "Anime Pixel Legends #codes", url: null, teks: "Old codes are expired @everyone" },
    { game: "anime-pixel-legends", platform: "roblox", waktu: "2026-12-16T00:01:00Z", server: "Anime Pixel Legends #codes", url: null, teks: "CONTRACTQUEEN - 50K gems, 500 crest tokens. LEVEL REQ: 25" },
  ]);
  assert.equal(m[0].semuaLamaMati, true);
  assert.equal(m[1].url, "https://discord.gg/animepixelegend");
  const { aktif } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: NOW, manual: m });
  assert.deepEqual(aktif.get("anime-pixel-legends").map((k) => [k.code, k.reward]), [["CONTRACTQUEEN", "50K gems, 500 crest tokens. LEVEL REQ: 25"]]);
});

test("daftar manual bawaan: CONTRACTQUEEN aktif; 4EmrNaz4a mati setelah 20 Des 23:59 UTC", () => {
  assert.ok(kodeDiscord({ pesan: [] }, { platform: "roblox", now: NOW }).aktif.get("anime-pixel-legends").some((k) => k.code === "CONTRACTQUEEN"));
  assert.ok(kodeDiscord({ pesan: [] }, { platform: "mobile", now: NOW }).aktif.get("wos").some((k) => k.code === "4EmrNaz4a"));
  const nanti = kodeDiscord({ pesan: [] }, { platform: "mobile", now: Date.parse("2026-12-21T01:00:00Z") });
  assert.ok(!(nanti.aktif.get("wos") ?? []).some((k) => k.code === "4EmrNaz4a"));
  assert.ok(nanti.mati.some((k) => k.code === "4EmrNaz4a"));
});

test("pengumuman >30 hari masuk `lama` (hanya konfirmasi), bukan `aktif`", async () => {
  const { perkayaLama } = await import("../src/sources/discord-resmi.mjs");
  const feed = { pesan: [{ ...p("1", "fish", "2026-09-06T00:58:44Z", [{ code: "ELEMENTAL26", reward: null, endsAt: null }]) }, { ...p("2", "wos", "2026-09-01T00:00:00Z", [{ code: "LAMAWOS1", reward: "100 gems", endsAt: null }]), platform: "mobile" }] };
  const r = kodeDiscord(feed, { platform: "roblox", now: NOW, manual: [] });
  assert.equal(r.aktif.size, 0);
  assert.deepEqual(r.lama.get("fish").map((k) => k.code), ["ELEMENTAL26"]);
  const lamaMobile = [...kodeDiscord(feed, { platform: "mobile", now: NOW, manual: [] }).lama.values()].flat();
  const items = [{ game: "wos", code: "lamawos1", sources: ["memuplay"], reward: null }, { game: "wos", code: "LAIN", sources: ["memuplay"] }];
  assert.equal(perkayaLama(items, lamaMobile), 1);
  assert.deepEqual(items[0], { game: "wos", code: "lamawos1", sources: ["memuplay", "Discord resmi"], sourceUrls: { "Discord resmi": "https://discord.com/channels/1/2/2" }, reward: "100 gems" });
  assert.deepEqual(items[1].sources, ["memuplay"]);
});

test("AoTR manual: kode permanen (WZINS, TERRA70K) tak divonis mati; kode berbatas waktu di pengumuman yang sama mati", () => {
  const semua = pesanManual().filter((p) => p.game === "attack-on-titan-revolution" && !p.mati), aotr = semua.filter((p) => p.waktu < "2026-12-17T12:00:00Z");
  const { aktif, lama, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-17T12:00:00Z"), manual: aotr });
  const nama = (d) => d.map((k) => k.code).sort();
  assert.deepEqual(nama(mati), ["LIKES1M300K", "VISITS1B", "VISITS800M"]);
  assert.deepEqual(nama(lama.get("attack-on-titan-revolution") ?? []), ["TERRA70K", "WZINS"]);
  assert.ok((lama.get("attack-on-titan-revolution") ?? []).every((k) => k.permanen && k.endsAt === null));
  assert.deepEqual(nama(aktif.get("attack-on-titan-revolution") ?? []), ["LIKES1M500K"]);
  // Winter Event: hadiahnya terbaca utuh, "Expires in 10D" dihitung dari jam terbitnya.
  const natal = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-21T12:00:00Z"), manual: semua }).aktif.get("attack-on-titan-revolution").find((k) => k.code === "CHRISTMAS2026");
  assert.match(natal.reward, /^500 Spins \+ .*20 Emperor Keys \+ 3,000 Canes \+ 5x Winter Crate/);
  assert.equal(natal.endsAt, "2026-12-30T17:00:30.000Z");
});

test("masa berlaku resmi yang masih berjalan menahan kode aktif melewati 30 hari (maks. 1 tahun)", () => {
  const feed = { pesan: [
    p("1", "tlon", "2026-11-10T10:00:00Z", [{ code: "GOBBLE26", reward: null, endsAt: "2026-12-31T23:59:59Z" }]),
    p("2", "tlon", "2026-11-10T10:00:00Z", [{ code: "TANPATGL", reward: null, endsAt: null }]),
    // Tahun salah baca (>1 tahun sesudah pengumuman) tak menghidupkan kode lama.
    p("3", "tlon", "2025-01-10T10:00:00Z", [{ code: "TAHUNSALAH", reward: null, endsAt: "2027-01-10T23:59:59Z" }]),
  ] };
  const { aktif, lama } = kodeDiscord(feed, { platform: "roblox", now: NOW, manual: [] });
  assert.deepEqual(aktif.get("tlon").map((k) => k.code), ["GOBBLE26"]);
  assert.deepEqual(lama.get("tlon").map((k) => k.code).sort(), ["TAHUNSALAH", "TANPATGL"]);
});

test("game yang sumbernya hanya Discord resmi (codeSource discord) di-cover feed; feed kosong tidak", async () => {
  const dir = await mkdtemp(join(tmpdir(), "kodegg-dc-"));
  const games = { tlon: { name: "The Legend of Neverland", codeSource: "discord" }, afkj: { name: "AFK Journey", codeSource: "editorial" } };
  const isi = join(dir, "isi.json");
  await writeFile(isi, JSON.stringify({ pesan: [{ ...p("1", "tlon", "2026-12-16T00:00:00Z", [{ code: "GOBBLE26", reward: null, endsAt: "2026-12-31T23:59:59Z" }]), platform: "mobile" }] }));
  const r = await fetchDiscordResmi({ games, feedPath: isi, votePath: null, now: NOW });
  assert.deepEqual([...r.covered], ["tlon"]);
  assert.deepEqual(r.items.filter((i) => i.game === "tlon").map((i) => i.code).sort(), ["GOBBLE26", "NY2027", "XMAS2026"]); // XMAS2026 dari pengumuman-manual.mjs
  const kosong = await fetchDiscordResmi({ games, feedPath: join(dir, "tak-ada.json"), votePath: null, now: NOW });
  assert.deepEqual([...kosong.covered], []);
});

test("kode manual mati TANPA tanggal → expiredAt = saat diarsip (situs: tak diketahui), bukan tanggal pengumuman", async () => {
  const dir = await mkdtemp(join(tmpdir(), "kodegg-dc-"));
  const games = { tlon: { name: "The Legend of Neverland", codeSource: "discord" } };
  const r = await fetchDiscordResmi({ games, feedPath: join(dir, "tak-ada.json"), votePath: null, now: NOW });
  const ex = (c) => r.expiredItems.find((i) => i.game === "tlon" && i.code === c);
  assert.equal(ex("BLKWHT").expiredAt, new Date(NOW).toISOString()); // diumumkan 17 Sep, tanpa tanggal
  assert.equal(ex("Peak717").expiredAt, "2023-07-20T23:59:59.000Z"); // bertanggal → tanggal resmi
  assert.equal(r.items.find((i) => i.code === "GOBBLE26")?.status, "active");
});

test("kode yang mati massal ('All older codes are gone') bertanggal mati pengumuman itu, bukan tanggal rilisnya", () => {
  const pesan = [
    { waktu: "2026-11-15T02:00:00Z", game: "apl", platform: "roblox", manual: true, kode: [{ code: "RELEASE" }] },
    { waktu: "2026-12-02T03:00:00Z", game: "apl", platform: "roblox", manual: true, semuaLamaMati: true, kode: [{ code: "THANKYOUCCU!" }] },
    { waktu: "2026-12-06T08:40:00Z", game: "apl", platform: "roblox", manual: true, semuaLamaMati: true, kode: [] },
  ];
  const { mati } = kodeDiscord({ pesan }, { platform: "roblox", now: Date.parse("2026-12-18T00:00:00Z"), manual: [] });
  const m = Object.fromEntries(mati.filter((k) => k.game === "apl").map((k) => [k.code, k.matiSejak]));
  assert.deepEqual(m, { RELEASE: "2026-12-02T03:00:00.000Z", "THANKYOUCCU!": "2026-12-06T08:40:00.000Z" });
});

test("pengumuman manual `cek`: kode itu saja yang CEK DULU, kode lain di pengumuman yang sama tetap aktif", () => {
  const m = pesanManual([{ game: "ns", platform: "roblox", waktu: "2026-12-12T20:00:00Z", server: "NS #kode", teks: "Two codes", dariTeks: true, berlaku: "2026-12-20T13:35:00Z", kode: [{ code: "SANTA", reward: "a", cek: true }, { code: "THX20M", reward: "b" }] }]);
  const { aktif } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-18T16:00:00Z"), manual: m });
  assert.deepEqual(aktif.get("ns").map((k) => [k.code, !!k.cekKuota]), [["SANTA", true], ["THX20M", false]]);
});

test("badge kuota: jumlah dari pengumuman, per kode bila manual, dan 'expires soon' bukan kuota", () => {
  const batas = (pesan, manual = []) => {
    const { aktif } = kodeDiscord({ pesan }, { platform: "roblox", now: Date.parse("2026-12-18T16:00:00Z"), manual });
    return Object.fromEntries([...aktif.values()].flat().map((k) => [k.code, k.batas ?? null]));
  };
  const p = (x) => ({ id: "1", game: "g", platform: "roblox", waktu: "2026-12-18T10:00:00Z", ...x });
  assert.deepEqual(batas([p({ kuota: 2, kuotaJumlah: 50000, kode: [{ code: "A" }] })]), { A: 50000 });
  assert.deepEqual(batas([p({ kuota: 1, kode: [{ code: "B" }] })]), { B: true });
  assert.deepEqual(batas([p({ kuota: 1, kuotaSegera: true, kode: [{ code: "C" }] })]), { C: null });
  assert.deepEqual(batas([p({ kode: [{ code: "D" }] })]), { D: null });
  const m = pesanManual().filter((x) => x.game === "native-southerner");
  // THX20M ("no limit") sepengumuman dengan SANTA (100.000): tak ikut dianggap habis sesudah 7 hari.
  const besok = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-20T10:00:00Z"), manual: m }).aktif.get("native-southerner");
  assert.deepEqual(besok.filter((k) => ["SANTA", "THX20M"].includes(k.code)).map((k) => [k.code, !!k.cekKuota]), [["SANTA", true], ["THX20M", false]]);
  const ns = batas([], m);
  assert.deepEqual([ns.HIWCODE, ns.SANTA, ns.THX20M, ns.DURIAN, ns.THX60K, ns.THX30M], [50000, 100000, null, 50000, true, null]);
});

test("matikanSumber: semua kode lama gamenya mati, termasuk kode sumber; kode sesudahnya tetap hidup", () => {
  const m = pesanManual([
    { game: "acx", platform: "roblox", waktu: "2026-04-01T00:00:00Z", server: "ACX #a", teks: "New code: LAMA1", dariTeks: true, kode: [{ code: "LAMA1" }] },
    { game: "acx", platform: "roblox", waktu: "2026-10-07T10:55:00Z", server: "ACX #a", teks: "we close the game", dariTeks: true, matikanSumber: true, kode: [] },
    { game: "acx", platform: "roblox", waktu: "2026-12-15T00:00:00Z", server: "ACX #a", teks: "New code: BARU1", dariTeks: true, kode: [{ code: "BARU1" }] },
  ]);
  const { aktif, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: NOW, manual: m });
  assert.deepEqual(aktif.get("acx").map((k) => k.code), ["BARU1"]);
  assert.deepEqual(mati.map((k) => [k.code, k.matiSejak]), [["LAMA1", "2026-10-07T10:55:00.000Z"]]);
  const batas = batasSemuaMati({ platform: "roblox", manual: m });
  assert.equal(matiBersama({ game: "acx", date: "2026-08-20T00:00:00Z" }, batas), true);
  assert.equal(matiBersama({ game: "acx", date: null, firstSeenAt: "2026-08-20T00:00:00Z" }, batas), true);
  assert.equal(matiBersama({ game: "acx", date: "2026-11-18T00:00:00Z" }, batas), false);
  assert.equal(matiBersama({ game: "acx", date: null }, batas), false, "umur tak diketahui → jangan dimatikan");
  assert.equal(matiBersama({ game: "lain", date: "2020-01-01T00:00:00Z" }, batas), false);
  // "Old codes are expired" yang dibaca bot tidak ikut mematikan kode sumber lain.
  assert.equal(batasSemuaMati({ platform: "roblox", manual: pesanManual([{ game: "x", platform: "roblox", waktu: "2026-12-06T08:40:00Z", server: "X", teks: "Old codes are expired @everyone" }]) }).size, 0);
});

test("pengumuman pertama: tanggal paling awal, hadiah dari pengumuman mana pun, server komunitas diabaikan", () => {
  const feed = { pesan: [
    p("2", "acx", "2026-12-10T00:00:00Z", [{ code: "Abc1", reward: "50 gems" }]),
    p("1", "acx", "2026-12-08T00:00:00Z", [{ code: "ABC1", reward: null }]),
    p("3", "acx", "2026-12-01T00:00:00Z", [{ code: "ABC1", reward: null }], { komunitas: true }),
  ] };
  assert.deepEqual(pengumumanPertama(feed, { platform: "roblox", manual: [] }).get("acx:abc1"), { date: "2026-12-08T00:00:00.000Z", reward: "50 gems", endsAt: null });
  const dua = { pesan: [p("1", "acx", "2026-12-08T00:00:00Z", [{ code: "X1", endsAt: "2026-12-10T00:00:00Z" }]), p("2", "acx", "2026-12-09T00:00:00Z", [{ code: "X1", endsAt: "2026-12-15T00:00:00Z" }])] };
  assert.equal(pengumumanPertama(dua, { platform: "roblox", manual: [] }).get("acx:x1").endsAt, "2026-12-15T00:00:00Z", "diperpanjang → yang paling akhir");
});

test("masihAktif: kode yang masih tercantum di daftar aktif resmi ditandai selama 14 hari", () => {
  const m = pesanManual([{ game: "rds", platform: "roblox", waktu: "2026-11-27T18:18:02Z", server: "RDS #codes", url: null, teks: "**GOAT7** - 500 coins", masihAktif: "2026-12-18T19:05:00Z" }]);
  const ambil = (now) => kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(now), manual: m });
  assert.equal(ambil("2026-12-19T00:00:00Z").aktif.get("rds")[0].masihAktif, true);
  assert.equal(ambil("2026-12-19T00:00:00Z").aktif.get("rds")[0].masihAktifPada, "2026-12-18T19:05:00Z");
  assert.equal(ambil("2027-01-03T00:00:00Z").lama.get("rds")[0].masihAktif, undefined);
});

test("The Legend of Neverland: 108 kode dari riwayat Discord, hanya NY2027, XMAS2026, dan GOBBLE26 yang masih berlaku, tanggal mati & isi hadiah resminya ikut", async () => {
  const { pesanManual } = await import("../src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../src/sources/discord-resmi.mjs");
  const manual = pesanManual();
  const kode = manual.filter((p) => p.game === "tlon").flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(kode.length, 108);
  assert.equal(new Set(kode.map((k) => k.toLowerCase())).size, 108, "tak ada kode dobel");
  const { aktif, mati } = kodeDiscord({ pesan: [] }, { platform: "mobile", manual, now: Date.parse("2026-12-24T12:00:00Z") });
  assert.deepEqual(aktif.get("tlon").map((k) => [k.code, k.endsAt.slice(0, 10)]).sort(), [["GOBBLE26", "2026-12-31"], ["NY2027", "2027-01-15"], ["XMAS2026", "2026-12-31"]]);
  const m = new Map(mati.filter((k) => k.game === "tlon").map((k) => [k.code, k]));
  assert.equal(m.get("BlackCat").endsAt.slice(0, 10), "2022-12-31");
  assert.equal(m.get("BlackCat").reward, "Mount Trial Ticket ×3 · Halloween Street Lamp ×2");
  assert.equal(m.get("Bloom3rd").endsAt.slice(0, 10), "2025-09-30", "dulu tanpa tanggal");
  assert.equal(m.get("SUNNCARN").reward, null, "\"to celebrate with us\" bukan hadiah");
  assert.equal(m.get("RiderVel").endsAt, null);
});

test("Vikings Community: pengumuman Frontier 2086 tak masuk Project Delta", async () => {
  const { catatPesan } = await import("../baca-discord.mjs");
  const pesan = (teks, kanal = "Vikings Community #📢╎announcements") => catatPesan({ id: "1583786790748291094", timestamp: "2026-12-19T12:00:00Z", content: teks, author: { username: kanal }, message_reference: { guild_id: "445330765891371040", channel_id: "1", message_id: "2" } }, new Map());
  const kode = (p) => (p.kode ?? []).map((k) => [k.game ?? p.game, k.code]);
  assert.deepEqual(kode(pesan("New Project Delta code: DELTAXMAS26")), [["project-delta", "DELTAXMAS26"]]);
  assert.deepEqual(kode(pesan("New code: WINTERLOOT26")), [["project-delta", "WINTERLOOT26"]], "tanpa nama game → game utama server");
  assert.deepEqual(kode(pesan("Frontier 2086 is live! Use code: FRONTIER26GO")).filter(([g]) => g === "project-delta"), []);
});

test("kata biasa yang dilabeli kode ditahan dan diemailkan, tak dipasang (Project Delta FREE & plsfix)", async () => {
  const { catatPesan } = await import("../baca-discord.mjs");
  const { perluCek } = await import("../src/alarm-kode-discord.mjs");
  const now = Date.parse("2026-12-19T13:00:00Z");
  const pesan = (teks, kenal = []) => catatPesan({ id: "1583786790748291094", timestamp: "2026-12-19T12:00:00Z", content: teks, author: { username: "Vikings Community #📢╎announcements" }, message_reference: { guild_id: "445330765891371040", channel_id: "1", message_id: "2" } }, new Map([["project-delta", new Map(kenal.map((k) => [k, "aktif"]))]]));
  const baca = (teks, kenal) => { const p = pesan(teks, kenal); return [p.kode.map((k) => k.code), (p.ragu ?? []).map((r) => r.code)]; };
  const daftar = "update in around 10 minutes\nwiping now\ncodes for free deltabux:\n\nFREE\nplsfix";
  assert.deepEqual(baca(daftar), [[], ["FREE", "plsfix"]]);
  assert.equal(perluCek([pesan(daftar)], now)[0].alasan.length, 2, "jadi email");
  assert.deepEqual(baca(daftar, ["free", "plsfix"]), [[], []], "yang sudah tercatat tak diemailkan lagi");
  assert.deepEqual(baca("codes for free gems:\nWINTER26\nplsfix"), [["WINTER26"], ["plsfix"]]);
  assert.deepEqual(baca("new codes: plsfix, freebie"), [[], ["plsfix", "freebie"]]);
  assert.deepEqual(baca("Use code FREE"), [[], ["FREE"]]);
  // Yang bukan kode tak boleh jadi email.
  for (const x of ["@everyone Try the code below:\n:point_down:", "Expired codes:\nFREE\nplsfix", "* Codes\n* Index\n* Tourney Of Power", "Error code: server", "New codes:\nsoon", "codes will be posted here", "Use code below to claim"]) assert.deepEqual(baca(x), [[], []], x);
});

test("kode yang menunggu server di-restart ditandai, dan tandanya hilang sesudah dua hari", () => {
  const isi = "## 7 NEW CODES! -# Available as soon as the servers restart for Update 6! -# All codes expire in 1 week!";
  const feed = { pesan: [p("1", "saap", "2026-12-17T10:00:00Z", [{ code: "UPDATE6", reward: null, endsAt: null }], { cuplikan: isi })] };
  const tanda = (now) => kodeDiscord(feed, { platform: "roblox", now, manual: [] }).aktif.get("saap")[0].tungguRestart ?? null;
  assert.equal(tanda(NOW), "restart");
  assert.equal(tanda(NOW + 2 * 864e5), null);
  assert.equal(tungguRestart("These codes will be available after the shutdown!"), "restart");
  assert.equal(tungguRestart("These codes will be available as soon as Update 5 goes live!"), "update");
  assert.equal(tungguRestart("SHUTDOWNAGAIN - 30 Spins"), null);
  assert.equal(tungguRestart("NEW CODES! Redeem them in-game! The servers restart every day."), null);
});

test("syarat level di baris kodenya tetap ikut di teks hadiah", () => {
  const teks = "PIXELMAS - 50K gems, 15,000 ORE. LEVEL REQ: 25\nSNOWDAY - 500 gems";
  assert.equal(hadiahBerlevel({ code: "PIXELMAS", reward: "50K gems + 15,000 ORE" }, teks), "50K gems + 15,000 ORE. LEVEL REQ: 25");
  assert.equal(hadiahBerlevel({ code: "SNOWDAY", reward: "500 gems" }, teks), "500 gems");
  assert.equal(hadiahBerlevel({ code: "PIXELMAS", reward: "50K gems. LEVEL REQ: 25" }, teks), "50K gems. LEVEL REQ: 25");
  assert.equal(hadiahBerlevel({ code: "PIXELMAS", reward: null }, teks), null);
  // "Max level raised" di pengumuman yang sama bukan syarat kode.
  assert.equal(hadiahBerlevel({ code: "XMAS", reward: "Hat" }, "Redeem XMAS for a Hat! Max level raised to 2,500"), "Hat");
  const feed = { pesan: [{ id: "1", waktu: new Date(Date.now() - 864e5).toISOString(), game: "anime-pixel-legends", platform: "roblox", server: "X", cuplikan: teks, kode: [{ code: "PIXELMAS", reward: "50K gems", endsAt: null }] }] };
  assert.equal(kodeDiscord(feed, { platform: "roblox", manual: [] }).aktif.get("anime-pixel-legends")[0].reward, "50K gems. LEVEL REQ: 25");
});

// Volleyball Legends, 25 Des 2026: kode 10 menit diumumkan dua kali, yang kedua tanpa batas yang terbaca.
test("diumumkan lagi tanpa masa berlaku: batas lama tetap dipakai, juga sesudah lewat", async () => {
  const { kodeDiscord } = await import("../src/sources/discord-resmi.mjs");
  const p = (waktu, k) => ({ platform: "roblox", game: "volleyballlegends", waktu, cuplikan: "", kode: [{ code: "KILAT10", reward: null, endsAt: null, ...k }] });
  const pertama = p("2026-12-25T16:42:52Z", { reward: "2 Lucky Style Spins", endsAt: "2026-12-25T16:52:52Z" });
  const kedua = p("2026-12-25T16:43:08Z", {});
  const baca = (pesan, now) => kodeDiscord({ pesan }, { platform: "roblox", manual: [], now: Date.parse(now) });
  const hidup = baca([pertama, kedua], "2026-12-25T16:45:00Z").aktif.get("volleyballlegends");
  assert.equal(hidup.length, 1);
  assert.equal(hidup[0].endsAt, "2026-12-25T16:52:52Z");
  const habis = baca([pertama, kedua], "2026-12-25T17:20:00Z");
  assert.equal(habis.aktif.get("volleyballlegends")?.length ?? 0, 0, "tak hidup lagi");
  assert.equal(habis.mati.length, 1);
  assert.equal(habis.mati[0].reward, "2 Lucky Style Spins", "hadiahnya ikut terbawa");
  // Diumumkan lagi SESUDAH batasnya lewat, atau dinyatakan permanen → memang hidup.
  assert.equal(baca([pertama, p("2026-12-25T18:00:00Z", {})], "2026-12-25T19:00:00Z").aktif.get("volleyballlegends")?.length, 1);
  assert.equal(baca([pertama, p("2026-12-25T16:43:08Z", { permanen: true })], "2026-12-25T19:00:00Z").aktif.get("volleyballlegends")?.length, 1);
});

// Volleyball Legends, 27 Des 2026: kode acara malam tanpa jam selesai, pesannya dihapus developer sesudah acaranya.
test("kode di bawah TEMPORARY CODES tanpa jam selesai habis malam itu juga", async () => {
  const { kodeDiscord, kodeSementara } = await import("../src/sources/discord-resmi.mjs");
  const p = { platform: "roblox", game: "volleyballlegends", waktu: "2026-12-27T17:15:09Z", cuplikan: "# TEMPORARY CODES AAA_70K = 5 Lucky Style Spins BBB_130K = 5 Lucky Style Spins", kode: [{ code: "AAA_70K", reward: null, endsAt: null }, { code: "BBB_130K", reward: null, endsAt: "2026-12-29T17:00:00Z" }] };
  const baca = (now) => kodeDiscord({ pesan: [p] }, { platform: "roblox", manual: [], now: Date.parse(now) });
  assert.deepEqual(baca("2026-12-27T18:00:00Z").aktif.get("volleyballlegends").map((k) => k.code), ["AAA_70K", "BBB_130K"]);
  assert.deepEqual(baca("2026-12-28T06:00:00Z").aktif.get("volleyballlegends").map((k) => k.code), ["BBB_130K"], "yang jam selesainya tertulis mengikuti jamnya");
  const campur = "# NEW CODES CCC_IS_BACK = 5 Spins # TEMPORARY CODE DDD_NOW = 5 Spins";
  assert.deepEqual([kodeSementara(campur, "CCC_IS_BACK"), kodeSementara(campur, "DDD_NOW"), kodeSementara("Get this temporary code: EEE", "EEE"), kodeSementara(null, "X")], [false, true, false, false]);
});
