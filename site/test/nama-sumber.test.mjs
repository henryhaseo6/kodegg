import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { dariGrup, dariSitus, namaPengumuman, namaSumber } from "../src/lib/nama-sumber.mjs";
import { SUMBER, SUMBER_KOMUNITAS } from "../../worker/src/sources/discord-resmi.mjs";
import { PENGUMUMAN_MANUAL, dariDeskripsiGame, pesanManual } from "../../worker/src/pengumuman-manual.mjs";

// Folder data tiruan; harus terpasang sebelum lib/roblox.mjs dimuat (tiap berkas tes = proses sendiri).
const dir = mkdtempSync(join(tmpdir(), "kodegg-sumber-"));
after(() => rmSync(dir, { recursive: true, force: true }));
const tulis = (nama, isi) => writeFileSync(join(dir, nama), JSON.stringify(isi));
const jam = (h) => new Date(Date.now() + h * 36e5).toISOString();
const G = "game-uji", DESKRIPSI = "Game Uji (deskripsi game di Roblox)";
mkdirSync(join(dir, "roblox-deskripsi"));
tulis("roblox-codes.json", { games: { [G]: { name: "Game Uji", slug: G, rootPlaceId: 1 } }, active: [{ game: G, code: "DICATATDEN", reward: null, source: "Roblox Den", sources: ["Roblox Den"], sourceUrls: {}, date: null, endsAt: null, firstSeenAt: jam(-5), fetchedAt: jam(0) }] });
tulis("roblox-deskripsi/kode-ai.json", { v: 1, hasil: { [G]: { kode: [{ kode: "TERBACABOT", hadiah: "5 spins", sejak: jam(-6) }] } } });
tulis("roblox-deskripsi/terkini.json", { game: { [G]: { teks: "Code: TERBACABOT", sejak: jam(-6) } } });
const pesan = (code, server, url) => ({ id: code, waktu: jam(-6), platform: "roblox", game: G, server, url, kode: [{ code, reward: "5 spins" }] });
tulis("discord-feed.json", { pesan: [
  pesan("SALINAN", DESKRIPSI, null), pesan("DICATATDEN", DESKRIPSI, null), pesan("TERBACABOT", DESKRIPSI, null),
  pesan("DISCORD", "Game Uji #codes", "https://discord.com/channels/1/2/3"), pesan("DISCORDTANPAURL", "Game Uji #codes", null),
] });
process.env.KODEGG_ROBLOX = join(dir, "roblox-codes.json");
const { loadRobloxGame, loadRobloxHome, loadRobloxThisWeek } = await import("../src/lib/roblox.mjs");

test("nama sumber Discord diterjemahkan di EN, apa adanya di ID; nama diri tak berubah", () => {
  // Kuncinya diambil dari worker: bila namanya diganti di sana, tes ini yang gagal,
  // bukan halaman EN yang diam-diam kembali berbahasa Indonesia.
  assert.equal(namaSumber(SUMBER, "en"), "official Discord");
  assert.equal(namaSumber(SUMBER_KOMUNITAS, "en"), "community Discord");
  assert.equal(namaSumber(SUMBER, "en", { awal: true }), "Official Discord");
  assert.equal(namaSumber(SUMBER, "id"), "Discord resmi");
  assert.equal(namaSumber(SUMBER_KOMUNITAS, "id", { awal: true }), "Discord komunitas");
  for (const l of ["id", "en"]) for (const n of ["Roblox Den", "pocketgamer", "tot.wiki", "game.guide"]) {
    assert.equal(namaSumber(n, l), n);
    assert.equal(namaSumber(n, l, { awal: true }), n);
  }
});

test("baris kode & halaman Sumber memakai namaSumber, bukan nama mentah", () => {
  const baca = (f) => readFileSync(new URL(`../src/components/${f}`, import.meta.url), "utf8");
  assert.match(baca("CodeRow.astro"), /namaSumber\(s, lang\)/);
  assert.match(baca("SumberPage.astro"), /namaSumber\(s\.name, lang/);
});

test("pengumuman di grup Roblox disebut grup Roblox resmi, bukan Discord", () => {
  const u = "https://www.roblox.com/communities/34744238/x#!/announcements/1d9bf49d-9931-4b9f-a625-f5ba01f27afd";
  assert.equal(namaPengumuman(u, "id"), "grup Roblox resmi");
  assert.equal(namaPengumuman(u, "en"), "official Roblox group");
  for (const x of [null, "https://www.roblox.com/games/1/x", "https://www.roblox.com.palsu.id/communities/1"]) assert.equal(dariGrup(x), false);
});

test("pengumuman di papan STOVE disebut situs resmi, bukan Discord", () => {
  const u = "https://page.onstove.com/epicseven/global/view/14660637";
  assert.equal(namaPengumuman(u, "id"), "situs resmi");
  assert.equal(namaPengumuman(u, "en"), "official site");
  assert.equal(namaPengumuman("https://discord.com/channels/1/2/3", "en"), "official Discord");
  for (const x of [null, "https://page.onstove.com.palsu.id/", "https://epic7.onstove.com/en/coupon"]) assert.equal(dariSitus(x), false);
});

test("kode yang disalin tangan dari deskripsi game bersumber deskripsi resmi, bukan Discord", async () => {
  const { resmi } = await loadRobloxGame(G);
  const asal = Object.fromEntries(resmi.map((c) => [c.code, [c.dariDeskripsi, c.dariDiscord, c.urlDiscord]]));
  assert.deepEqual(asal, {
    SALINAN: [true, false, null],
    DICATATDEN: [true, false, null],
    TERBACABOT: [true, false, null],
    DISCORD: [false, true, "https://discord.com/channels/1/2/3"],
    DISCORDTANPAURL: [false, true, null], // tanpa tautan saja belum berarti deskripsi
  });
  assert.equal(resmi.find((c) => c.code === "SALINAN").urlDeskripsi, "https://www.roblox.com/games/1/");
  // Daftar lintas game menyebut sumber yang sama.
  const { top } = await loadRobloxHome(0);
  for (const c of top) assert.deepEqual([c.dariDeskripsi, c.dariDiscord], asal[c.code].slice(0, 2), c.code);
  assert.ok(top.length > 0);
  const minggu = (await loadRobloxThisWeek()).games.flatMap((g) => g.codes).find((c) => c.code === "SALINAN");
  assert.deepEqual([minggu.dariDeskripsi, minggu.dariDiscord], [true, false]);
});

test("entri manual dari deskripsi game dikenali, dan tak mendapat tautan undangan Discord", () => {
  const n = PENGUMUMAN_MANUAL.filter((p) => dariDeskripsiGame(p.server));
  assert.ok(n.some((p) => p.game === "reel-for-soccer-cards"));
  for (const p of pesanManual(n)) assert.equal(p.url, null, p.game);
  // Game yang Discord resminya kita ketahui: undangannya hanya untuk entri dari Discord.
  const e = { game: "anime-pixel-legends", platform: "roblox", waktu: jam(-6), teks: "Code: UJI", kode: [{ code: "UJI" }] };
  const [desk, dc] = pesanManual([{ ...e, server: "Anime Pixel Legends (deskripsi game di Roblox)" }, { ...e, server: "Anime Pixel Legends #codes" }]);
  assert.equal(desk.url, null);
  assert.match(dc.url, /^https:\/\/discord\.gg\//);
  for (const x of [null, "Game (event Roblox)", "Game (grup Roblox)", "Game #codes"]) assert.equal(dariDeskripsiGame(x), false);
});
