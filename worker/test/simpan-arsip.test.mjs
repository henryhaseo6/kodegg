// Menyimpan arsip chat ke repo privat: dua penulis (bot & Mac pemilik situs) tak saling menimpa, dan isi
// chat tak pernah bocor ke log atau ke repo publik.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const AKAR = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const env = { PATH: process.env.PATH, HOME: process.env.HOME, GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t", GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_COUNT: "2", GIT_CONFIG_KEY_0: "gc.auto", GIT_CONFIG_VALUE_0: "0", GIT_CONFIG_KEY_1: "maintenance.auto", GIT_CONFIG_VALUE_1: "false" };
const git = (cwd, ...a) => execFileSync("git", a, { cwd, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const id = (menitLalu) => String((BigInt(Date.now() - menitLalu * 6e4 - 1420070400000) << 22n) + 1n);

test("chat baru tersimpan walau repo arsipnya keduluan, dan log tak memuat isinya", () => {
  const dir = mkdtempSync(join(tmpdir(), "kodegg-simpan-")), jauh = join(dir, "jauh.git"), mac = join(dir, "mac"), bot = join(dir, "bot"), data = join(dir, "data");
  git(dir, "init", "-q", "--bare", "-b", "main", jauh); git(dir, "clone", "-q", jauh, mac);
  mkdirSync(join(mac, ".data")); mkdirSync(data);
  const game = (...post) => JSON.stringify({ slug: "fish-it", id: "fish-it", nama: "Fish It!", platform: "roblox", channel: { updates: { nama: "updates", post } } }, null, 1);
  const lama = { w: "2026-12-01T00:00:00Z", teks: "CHAT-LAMA", dari: "tempel" };
  writeFileSync(join(mac, ".data", "fish-it.json"), game(lama)); git(mac, "checkout", "-q", "-B", "main"); git(mac, "add", "-A"); git(mac, "commit", "-qm", "awal"); git(mac, "push", "-q", "origin", "main");
  git(dir, "clone", "-q", jauh, bot);
  // Pemilik situs menambah tempelan sesudah bot meng-checkout.
  writeFileSync(join(mac, ".data", "fish-it.json"), game(lama, { w: "2026-12-02T00:00:00Z", teks: "CHAT-DARI-MAC", dari: "tempel" })); git(mac, "commit", "-qam", "tempelan"); git(mac, "push", "-q", "origin", "main");
  const p = { id: id(5), waktu: new Date(Date.now() - 3e5).toISOString(), game: "fish-it", platform: "roblox", channelAsal: "Fish It! #updates", url: `https://discord.com/channels/1/700000000000000009/${id(6)}` };
  writeFileSync(join(data, "discord-feed.json"), JSON.stringify({ pesan: [p] })); writeFileSync(join(data, "discord-teks.json"), JSON.stringify({ teks: { [p.id]: "CHAT-BARU" } })); writeFileSync(join(data, "roblox-codes.json"), JSON.stringify({ games: {} }));
  const jalan = () => spawnSync("bash", [join(AKAR, ".github/skrip/simpan-arsip.sh"), bot], { cwd: AKAR, env: { ...env, KODEGG_DATA: data }, encoding: "utf8" });
  const a = jalan();
  assert.equal(a.status, 0, a.stdout + a.stderr);
  assert.match(a.stdout, /arsip maju lagi[\s\S]*tersimpan \(percobaan 2\)/);
  const akhir = JSON.parse(git(jauh, "show", "main:.data/fish-it.json")).channel.updates.post.map((x) => x.teks);
  assert.deepEqual(akhir, ["CHAT-LAMA", "CHAT-DARI-MAC", "CHAT-BARU"]);
  assert.match(git(jauh, "show", "main:fish-it/updates.md"), /CHAT-BARU/);
  assert.ok(!/CHAT-/.test(a.stdout + a.stderr + readFileSync(join(data, "kanal-asal.json"), "utf8")));
  assert.match(jalan().stdout, /tak ada yang baru/);
});

test("dijalankan seperti di GitHub, dengan token Discord: selesai dan mencatat, bukan berhenti diam-diam", () => {
  const dir = mkdtempSync(join(tmpdir(), "kodegg-token-")), arsip = join(dir, "arsip"), data = join(dir, "data"); for (const d of [arsip, join(arsip, ".data"), data]) mkdirSync(d);
  writeFileSync(join(arsip, ".data", "x.json"), JSON.stringify({ slug: "x", id: "x", nama: "X", platform: "roblox", channel: {} })); writeFileSync(join(data, "discord-feed.json"), '{"pesan":[]}'); writeFileSync(join(data, "discord-teks.json"), '{"teks":{}}'); writeFileSync(join(data, "roblox-codes.json"), '{"games":{}}');
  const tiruan = join(dir, "tiruan.mjs"); writeFileSync(tiruan, "globalThis.fetch = async () => ({ ok: false, status: 401, json: async () => ({}), text: async () => '' });");
  const r = spawnSync(process.execPath, ["--import", tiruan, join(AKAR, "worker/arsip-discord.mjs"), arsip], { cwd: AKAR, env: { ...env, KODEGG_DATA: data, DISCORD_BOT_TOKEN: "t", DISCORD_FEED_CHANNEL: "1" }, encoding: "utf8", timeout: 60_000 });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /Arsip chat: \+0 postingan/);
});

test("tanpa folder arsip dilewati; foldernya tak bisa masuk repo publik", () => {
  const r = spawnSync("bash", [join(AKAR, ".github/skrip/simpan-arsip.sh"), "/tak/ada"], { cwd: AKAR, env, encoding: "utf8" });
  assert.deepEqual([r.status, /dilewati/.test(r.stdout)], [0, true]);
  assert.match(readFileSync(join(AKAR, ".gitignore"), "utf8"), /^\/arsip\/$/m);
  // Urutan jalur cepat: baca → catat ke arsip → AI membaca → deploy.
  const c = readFileSync(join(AKAR, ".github/workflows/discord-cepat.yml"), "utf8"), urut = ["- name: Cek pengumuman", "- name: Baca yang baru", "- name: Ambil arsip", "- name: Catat ke arsip", "- name: AI pembaca kode", "- name: Ada kode baru", "- name: Ringkas & simpan", "- name: Ringkasan baru", "- name: Kode baru / gambar"].map((s) => c.indexOf(s));
  assert.ok(urut.every((x, i) => x > 0 && (i === 0 || x > urut[i - 1])), JSON.stringify(urut));
  for (const f of ["update-codes.yml", "discord-cepat.yml"]) {
    const y = readFileSync(join(AKAR, ".github/workflows", f), "utf8");
    assert.match(y, /path: arsip\n/); assert.match(y, /ADA_ARSIP: \$\{\{ secrets\.ARSIP_KUNCI != '' \}\}/);
    assert.ok(!/git add (?:-A|\.)(?:\s|$)/m.test(y), `${f}: tak ada "git add" yang menyapu semua folder`);
  }
});
