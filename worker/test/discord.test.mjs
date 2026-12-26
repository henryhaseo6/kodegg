// Pembaca feed Discord resmi (src/sources/discord.mjs, baca-discord.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { teksPesan, gambarPesan, kartuRoblox, kandidatKode, asalPesan, ambilPesan, channelFeed } from "../src/sources/discord.mjs";
import { PETA_SERVER, SERVER_RESMI } from "../src/discord-sumber.mjs";
import { catatPesan } from "../baca-discord.mjs";

test("daftar server resmi: ID unik dan tiap game punya platform", () => {
  assert.equal(PETA_SERVER.size, SERVER_RESMI.length);
  for (const s of SERVER_RESMI) assert.ok(/^\d{15,22}$/.test(s.guildId) && ["roblox", "mobile"].includes(s.platform), s.game);
});

test("teks pesan menggabungkan isi dan embed", () => {
  const t = teksPesan({ content: "Halo", embeds: [{ title: "Update", description: "Code: ABC123", fields: [{ name: "Hadiah", value: "50 gems" }] }] });
  assert.equal(t, "Halo\nUpdate\nCode: ABC123\nHadiah\n50 gems");
});

test("kartu tautan game Roblox tak ikut dibaca: isinya bisa deskripsi lama", () => {
  // Pengumuman Update 6 Survive Dr Doom, 26 Des 2026: kartunya masih memuat deskripsi Update 5 dan kode yang sudah mati.
  const angka = (...n) => n.map(([name, value]) => ({ name, value, inline: true }));
  const kartu = {
    title: "[❄️] Survive Dr Doom", url: "https://www.roblox.com/games/96834120797459/Survive-Dr-Doom", image: { url: "https://cdn/thumbnail.png" },
    description: "🚨UPDATE 5 Added SOLSTICE CODES: HAPPYHOLIDAYS, KRAMPUS, UPDATE5!, UPDATE5-15MIN, 2.5KLIKES ❗ NEW HEROES",
    fields: angka(["Playing", "2,425"], ["Visits", "2,731,721"], ["Max Players", "12"]),
  };
  const content = "@everyone ODINBROTHERS UPDATE OUT NOW! https://www.roblox.com/games/96834120797459/Survive-Dr-Doom";
  const asal = { guild_id: "1579728667465224235", channel_id: "1579749106127998977", message_id: "1586458760459722955" };
  const biasa = { id: "1", timestamp: "2026-12-26T19:00:43Z", content, embeds: [kartu], message_reference: asal, author: { username: "Survive Dr. Doom #announcements" } };
  const forward = { ...biasa, content: "", embeds: [], message_snapshots: [{ message: { content, embeds: [kartu] } }] };
  for (const m of [biasa, forward]) {
    assert.equal(teksPesan(m), content);
    assert.deepEqual(gambarPesan(m), []);
    const c = catatPesan(m, new Map());
    assert.equal(c.game, "survive-dr-doom");
    assert.deepEqual([c.kode, c.ragu, c.gambar], [[], undefined, undefined]);
  }
  // Kode yang ditulis developer di pesannya sendiri tetap terbaca, begitu juga embed pengumuman biasa.
  assert.deepEqual(catatPesan({ ...biasa, content: `New code: \`ODINBROTHERS\`\n${content}` }, new Map()).kode.map((k) => k.code), ["ODINBROTHERS"]);
  // Game yang sedang sepi: kartunya tanpa Playing (Ability Craft Testing, 25 Des 2026).
  assert.equal(kartuRoblox({ title: "Ability Craft Testing", fields: angka(["Visits", "893"], ["Max Players", "50"]) }), true);
  for (const e of [null, {}, { title: "Update", description: "Code: ABC123" }, { fields: angka(["Hadiah", "50 gems"]) }, { fields: angka(["Max Players", "12"]) }]) assert.equal(kartuRoblox(e), false);
});

test("kandidat kode: backtick, 'Code:', daftar berkoma, teks tebal di baris kode", () => {
  assert.deepEqual(kandidatKode("🎁 NEW CODE: `FROSTY2026` for 50 gems!"), ["FROSTY2026"]);
  assert.deepEqual(kandidatKode("Use code **XMAS25** in game! Join the **GIVEAWAY EVENT**"), ["XMAS25"]);
  assert.deepEqual(kandidatKode("Codes: ABC123, 5YearSL2!"), ["ABC123", "5YearSL2!"]);
  assert.deepEqual(kandidatKode("Redeem code: FREEGEMS for 100 gems"), ["FREEGEMS"]);
  assert.deepEqual(kandidatKode("Gift code: `bbtd`"), ["bbtd"]);
});

test("kandidat kode: pengumuman tanpa kata 'code' dan kata umum tak dianggap kode", () => {
  assert.deepEqual(kandidatKode("New update is live! Open the `Settings` menu"), []);
  assert.deepEqual(kandidatKode("**NEW CODES** are here! Check `discord.gg/game` and `https://x.com`"), []);
  assert.deepEqual(kandidatKode("Code: 2026"), []);
});

test("asal pesan: server resmi dari message_reference + tautan pesan aslinya", () => {
  const m = { id: "9", message_reference: { guild_id: "586704051148816385", channel_id: "11", message_id: "22" }, author: { username: "Blox Fruits #announcements" } };
  assert.deepEqual(asalPesan(m, PETA_SERVER), { guildId: "586704051148816385", game: "bloxfruits", platform: "roblox", server: "Blox Fruits", url: "https://discord.com/channels/586704051148816385/11/22" });
  assert.equal(asalPesan({ id: "1", content: "pesan biasa" }, PETA_SERVER), null);
});

test("catat pesan: kandidat ditandai aktif/arsip/baru terhadap data kita", () => {
  const kita = new Map([["bloxfruits", new Map([["kitt_reset", "aktif"], ["oldcode1", "arsip"]])]]);
  const m = { id: "100", timestamp: "2026-12-16T15:00:00Z", content: "New codes: `KITT_RESET`, `OLDCODE1`, `FRESH2026`", message_reference: { guild_id: "586704051148816385", channel_id: "1", message_id: "2" } };
  const c = catatPesan(m, kita);
  assert.equal(c.game, "bloxfruits");
  assert.deepEqual(c.kandidat, [{ kode: "KITT_RESET", status: "aktif" }, { kode: "OLDCODE1", status: "arsip" }, { kode: "FRESH2026", status: "baru" }]);
});

test("ambil pesan: halaman diurutkan lama→baru, 429 ditunggu, error membawa status", async () => {
  const batch = (a, n) => Array.from({ length: n }, (_, i) => ({ id: String(a + n - 1 - i) })); // terbaru dulu, seperti Discord
  const panggilan = [];
  const balasan = [
    { status: 429, body: { retry_after: 0 } },
    { status: 200, body: batch(1000, 100) },
    { status: 200, body: batch(2000, 3) },
  ];
  const fake = async (url) => {
    panggilan.push(url);
    const r = balasan.shift();
    return { ok: r.status === 200, status: r.status, json: async () => r.body };
  };
  const p = await ambilPesan({ token: "t", channel: "c", after: "5", fetchImpl: fake });
  assert.equal(p.length, 103);
  assert.equal(p[0].id, "1000");
  assert.equal(p.at(-1).id, "2002");
  assert.ok(panggilan[2].includes("after=1099"));
  const gagal = async () => ({ ok: false, status: 403, json: async () => ({}) });
  await assert.rejects(ambilPesan({ token: "t", channel: "c", fetchImpl: gagal }), (e) => e.status === 403);
});

test("channel feed: semua channel kode-resmi* di server, urut posisi, channel utama selalu ikut", async () => {
  const jawab = {
    "/channels/111": { id: "111", guild_id: "9" },
    "/guilds/9/channels": [
      { id: "333", type: 0, name: "kode-resmi-2", position: 3 },
      { id: "111", type: 0, name: "kode-resmi", position: 1 },
      { id: "222", type: 0, name: "general", position: 0 },
      { id: "444", type: 2, name: "kode-resmi-suara", position: 5 },
      { id: "555", type: 4, name: "kode-resmi-kategori", position: 6 },
    ],
  };
  const fake = async (url) => ({ ok: true, status: 200, json: async () => jawab[url.replace(/^https:\/\/discord\.com\/api\/v10/, "")] });
  assert.deepEqual(await channelFeed({ token: "t", channel: "111", fetchImpl: fake }), ["111", "333"]);
});

test("pesan sistem Follow (type 12) dicatat sebagai follow, bukan pengumuman", () => {
  const c = catatPesan({ id: "7", type: 12, timestamp: "2026-12-16T18:30:00Z", content: "Nosniy Games #updates", message_reference: { guild_id: "170261767480410112", channel_id: "5" } }, new Map());
  assert.deepEqual(c, { id: "7", waktu: "2026-12-16T18:30:00Z", jenis: "follow", game: "rivals", platform: "roblox", server: "Nosniy Games #updates", kandidat: [] });
});
