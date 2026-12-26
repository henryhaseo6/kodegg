// Hadiah & masa berlaku kode deskripsi yang juga dicatat Roblox Den / diumumkan di Discord (lib/roblox.mjs).
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Folder data tiruan; harus terpasang sebelum lib/roblox.mjs dimuat (tiap berkas tes = proses sendiri).
const dir = mkdtempSync(join(tmpdir(), "kodegg-hadiah-"));
after(() => rmSync(dir, { recursive: true, force: true }));
const tulis = (nama, isi) => writeFileSync(join(dir, nama), JSON.stringify(isi));
const jam = (h) => new Date(Date.now() + h * 36e5).toISOString();
const G = "game-uji", AKHIR = jam(24);
const den = (code, reward) => ({ game: G, code, reward, source: "Roblox Den", sources: ["Roblox Den"], sourceUrls: {}, date: null, endsAt: null, firstSeenAt: jam(-5), fetchedAt: jam(0) });
mkdirSync(join(dir, "roblox-deskripsi"));
tulis("roblox-codes.json", { games: { [G]: { name: "Game Uji", slug: G } }, active: [den("DUGAAN", "Likely rewards: 50,000 Cash"), den("SAMAR", "Likely rewards: 250 Gems"), den("BERBATAS", "500 Coins")] });
const kode = [["DUGAAN", "$150,000 in-game cash"], ["SAMAR", "free gems"], ["BERBATAS", "an exclusive skin and coins"], ["HANYARESMI", "10 spins"], ["TANPABATAS", "5 spins"]].map(([kode, hadiah]) => ({ kode, hadiah, sejak: jam(-6) }));
tulis("roblox-deskripsi/kode-ai.json", { v: 1, hasil: { [G]: { kode } } });
tulis("roblox-deskripsi/terkini.json", { game: { [G]: { teks: kode.map((k) => `Code: ${k.kode}`).join("\n"), sejak: jam(-6) } } });
const umumkan = (code, reward, endsAt) => ({ id: code, waktu: jam(-6), platform: "roblox", game: G, server: "Game Uji", url: `https://discord.com/${code}`, kode: [{ code, reward, endsAt }] });
tulis("discord-feed.json", { pesan: [umumkan("BERBATAS", "Gingerbread Skin and 500 Coins", AKHIR), umumkan("HANYARESMI", "10 spins", AKHIR), umumkan("TANPABATAS", "5 spins", null)] });
process.env.KODEGG_ROBLOX = join(dir, "roblox-codes.json");
const { hadiahKartu, loadRobloxGame } = await import("../src/lib/roblox.mjs");

test("hadiah deskripsi yang berangka menang atas dugaan Den, yang samar tidak", () => {
  const h = (resmi, sumber, lain = {}) => hadiahKartu({ reward: resmi, ...lain }, { reward: sumber });
  assert.equal(h("5 FREE SPINS + $5,000", "Likely rewards: 5 Ability Spins and 2,000 Cash"), "5 FREE SPINS + $5,000");
  assert.equal(h("$150,000 in-game cash", "Likely rewards: 50,000 Cash"), "$150,000 in-game cash");
  assert.equal(h("$1500 CASH", "Likely rewards: 1,000 Cash"), "$1500 CASH");
  for (const samar of ["free gems", "FREE LUCKY SPINS", "new skin", null]) assert.equal(h(samar, "Likely rewards: 250 Gems"), "Likely rewards: 250 Gems", String(samar));
});

test("hadiah sumber yang bukan dugaan tetap menang atas deskripsi, dan Discord menang atas semuanya", () => {
  assert.equal(hadiahKartu({ reward: "10 spins" }, { reward: "10 Lucky Spins, 500 Coins" }), "10 Lucky Spins, 500 Coins");
  assert.equal(hadiahKartu({ reward: "10 spins", rewardResmi: "12 Spins" }, { reward: "Likely rewards: 5 Spins" }), "12 Spins");
  assert.equal(hadiahKartu({ reward: "10 spins" }, { reward: null }), "10 spins");
  assert.equal(hadiahKartu({ reward: "10 spins" }), "10 spins");
  // Hadiah entri Discord tanpa rincian diambil dari catatan sumber lama, jadi bukan tulisan developer.
  assert.equal(hadiahKartu({ reward: "3 Spins", rewardResmi: null, dari: "discord" }, { reward: "Likely rewards: 5 Spins" }), "Likely rewards: 5 Spins");
});

test("halaman game: hadiah resmi tampil, dan batas waktu pengumuman ikut ke kode deskripsi", async () => {
  const g = await loadRobloxGame(G);
  const k = Object.fromEntries(g.resmi.map((c) => [c.code, c]));
  assert.equal(k.DUGAAN.reward, "$150,000 in-game cash");
  assert.match(k.DUGAAN.search, /150,000/);
  assert.equal(k.SAMAR.reward, "Likely rewards: 250 Gems");
  assert.equal(k.BERBATAS.reward, "Gingerbread Skin and 500 Coins");
  for (const c of [k.BERBATAS, k.HANYARESMI]) {
    assert.ok(c.dariDeskripsi && c.dariDiscord, c.code);
    assert.equal(c.endsAt, AKHIR, c.code);
  }
  assert.equal(k.TANPABATAS.endsAt, null);
});
