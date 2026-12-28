// Penyusun antrean video sungguhan (make-videos.mjs --antre) di folder sementara dengan data mini.
// Pemicunya 25 Des 2026: 7 kode Den tak pernah dapat video karena gerbangnya memakai pemain sesaat, dan
// video Genshin 24 Des hilang karena suaranya gagal dibuat waktu antreannya belum ada.
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { execFile } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const AKAR = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const jamLalu = (h) => new Date(Date.now() - h * 36e5).toISOString();

function siapkan(t) {
  const dir = mkdtempSync(join(tmpdir(), "antrean-")), data = join(dir, "worker/data");
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(data, "roblox-deskripsi"), { recursive: true });
  cpSync(join(AKAR, "worker/make-videos.mjs"), join(dir, "worker/make-videos.mjs"));
  for (const d of ["worker/video", "worker/src", "worker/node_modules", "site"]) symlinkSync(join(AKAR, d), join(dir, d));
  const tulis = (f, isi) => writeFileSync(join(data, f), JSON.stringify(isi));
  const den = (game, code, x = {}) => ({ game, gameName: game, code, source: "Roblox Den", sources: ["Roblox Den"], reward: "5 Gems", date: null, verified: false, firstSeenAt: jamLalu(6), fetchedAt: jamLalu(0), ...x });
  const game = (id, players, puncak) => ({ name: id, slug: id, universeId: null, players, peak7: puncak, peakHari: { "2026-12-23": puncak, "2026-12-24": players } });
  tulis("roblox-codes.json", {
    updatedAt: jamLalu(0), archive: [],
    games: { "uji-ramai-semalam": game("uji-ramai-semalam", 800, 4400), "uji-sepi": game("uji-sepi", 800, 1900), "uji-lama": game("uji-lama", 800, 4400) },
    active: [den("uji-ramai-semalam", "COCOA", { denSejak: jamLalu(7) }), den("uji-sepi", "SEPI1", { denSejak: jamLalu(7) }), den("uji-lama", "LAMA1", { denSejak: jamLalu(60) })],
  });
  const mobile = (code, x = {}) => ({ game: "gi", gameName: "Genshin Impact", code, reward: "Primogem ×60", status: "active", source: "hoyo-codes", sources: ["hoyo-codes"], firstSeenAt: jamLalu(30), fetchedAt: jamLalu(0), ...x });
  tulis("codes.json", { active: [mobile("GAGAL1")], archive: [] });
  tulis("games.json", { games: [{ id: "gi", name: "Genshin Impact" }] });
  for (const f of ["new-codes.json", "new-roblox-codes.json"]) tulis(f, { generatedAt: jamLalu(0), codes: [] });
  tulis("discord-feed.json", { pesan: [] });
  tulis("roblox-deskripsi/kode-ai.json", { hasil: {} });
  tulis("roblox-deskripsi/terkini.json", { game: {} });
  // Riwayat asli selalu penuh; yang kecil ditolak make-videos (bacaRiwayat).
  const penuh = Object.fromEntries(Array.from({ length: 1000 }, (_, i) => [`lama-${i}:KODE`, true]));
  const state = (posted) => tulis("video-state.json", { date: "2099-01-01", todayCount: 0, posted: { ...penuh, ...posted }, log: [], promoMonth: "2099-12" });
  state({});
  const antre = async () => {
    const r = await promisify(execFile)(process.execPath, ["make-videos.mjs", "--antre"], { cwd: join(dir, "worker"), env: { PATH: process.env.PATH, TZ: "UTC", VIDEO_TUNGGU_EDITOR: "1", KODEGG_ROBLOX: join(data, "roblox-codes.json") } });
    assert.doesNotMatch(r.stdout + r.stderr, /make-videos error/, r.stderr);
    const g = JSON.parse(readFileSync(join(data, "video-tunggu.json"), "utf8")).game;
    return Object.fromEntries(Object.entries(g).filter(([, x]) => x.jenis === "baru").map(([k, x]) => [k, x.kode.map((c) => c.code)]));
  };
  return { tulis, mobile, state, antre };
}

describe("antrean video", { concurrency: true }, () => {

test("kode Den ≤48 jam: gerbangnya puncak pemain, bukan pemain saat run berjalan", async (t) => {
  const { antre } = siapkan(t);
  assert.deepEqual(await antre(), { "roblox:uji-ramai-semalam": ["COCOA"] }, "puncak < 2.000 dan kode > 48 jam tetap tak ikut");
});

test("video yang gagal dirender tetap mengantre sampai tayang atau kodenya tak layak lagi", async (t) => {
  const { tulis, mobile, antre } = siapkan(t);
  tulis("new-codes.json", { generatedAt: jamLalu(0), codes: [{ code: "GAGAL1", game: "gi", gameName: "Genshin Impact", reward: "Primogem ×60" }] });
  assert.deepEqual((await antre())["mobile:gi"], ["GAGAL1"]);
  // Render gagal: tak ada yang ditandai tayang, dan run berikutnya tak lagi menyebutnya kode baru.
  tulis("new-codes.json", { generatedAt: jamLalu(0), codes: [] });
  assert.deepEqual((await antre())["mobile:gi"], ["GAGAL1"]);
  // Sumbernya mulai meragukan kodenya (DARKSANTA, 25 Des) → tak jadi divideokan.
  tulis("codes.json", { active: [mobile("GAGAL1", { srcCheck: true })], archive: [] });
  assert.equal((await antre())["mobile:gi"], undefined);
});

test("yang sudah tayang keluar dari antrean", async (t) => {
  const { tulis, state, antre } = siapkan(t);
  tulis("new-codes.json", { generatedAt: jamLalu(0), codes: [{ code: "GAGAL1", game: "gi", gameName: "Genshin Impact", reward: "Primogem ×60" }] });
  assert.ok((await antre())["mobile:gi"]);
  state({ "gi:gagal1": true });
  assert.equal((await antre())["mobile:gi"], undefined);
});

});
