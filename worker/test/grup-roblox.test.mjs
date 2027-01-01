import test from "node:test";
import assert from "node:assert/strict";
import { bacaGrup, gameLain, gameUntuk, giliranGrup, kandidatGrup, teksGrup, tentangLain, uraiGrup } from "../src/grup-roblox.mjs";
import { gabungUpdateResmi } from "../src/gabung-update.mjs";
import { kodeNyasar, pilihCalon } from "../src/update-resmi.mjs";

const NOW = Date.parse("2026-12-28T08:00:00Z"), slate = (...b) => ({ plainText: null, slate: JSON.stringify({ type: "document", children: b.map((t) => ({ type: "block-text", children: [].concat(t).map((text) => ({ text })) })) }) });
const post = (id, createdAt, name, ...b) => ({ id, name, createdAt, updatedAt: createdAt, deletedAt: null, creatorInfo: { displayName: "Seseorang" }, message: { content: slate(...b) } });
const seed = { id: "pull-a-seed", nama: "Pull a Seed", universeId: 1 };

test("teks pengumuman: baris-baris dokumen slate, potongan sebaris disambung, isi rusak jadi kosong", () => {
  assert.equal(teksGrup(slate("Halo", "", ["Use code ", "PULL", " now"])), "Halo\n\nUse code PULL now");
  assert.equal(teksGrup({ plainText: " polos " }), "polos");
  assert.equal(teksGrup({ slate: "{rusak" }), "");
  assert.equal(teksGrup(null), "");
});

test("yang dipantau: game ramai, satu entri per grup", () => {
  const g = { a: { grup: 9, peak7: 5000, name: "A", universeId: 1 }, b: { grup: 9, peak7: 3000, name: "B", universeId: 2 }, sepi: { grup: 8, peak7: 100 }, dc: { grup: 7, peak7: 9000 }, tutup: { grup: 6, peak7: 9000, hilangSejak: "x" }, orang: { peak7: 9000 } };
  const k = kandidatGrup(g);
  assert.deepEqual(k.map((x) => [x.grup, x.puncak, x.games.map((y) => y.id)]), [[9, 5000, ["a", "b"]], [7, 9000, ["dc"]]]);
});

// 1 Jan 2027: mendaftarkan Discord CAT HEIST hampir menghentikan pembacaan grup yang membawa kode 10KCCU dan 1MVISITS.
test("game yang Discord-nya terdaftar: grupnya tetap dibaca, tapi cuma untuk kode", async () => {
  const games = { cat: { grup: 7, peak7: 9000, name: "CAT HEIST", universeId: 1 }, seed: { grup: 8, peak7: 5000, name: "Pull a Seed", universeId: 2 } };
  const tulis = (id) => post(id, "2026-12-28T05:00:00Z", "10K CCU!", "Use code 10KCCU for free cans"), dulu = { p: { id: "1", game: "cat", waktu: "2026-12-27T00:00:00.000Z", url: "https://www.roblox.com/communities/9/x#!/announcements/z", kode: [] }, teks: "x" };
  const ambil = async (u) => ({ ok: true, status: 200, json: async () => ({ data: u.includes("gamesV2") ? [] : [tulis(`p${/groups\/(\d+)/.exec(u)[1]}`)] }) }), jalan = (discord, lama = {}) => bacaGrup(games, lama, { now: NOW, discord, tidur: async () => {}, ambil });
  const r = await jalan(new Set(["cat"]));
  assert.deepEqual(r.pesan.map(({ p }) => [p.game, p.cumaKode ?? false, p.kode.map((k) => k.code)]), [["cat", true, ["10KCCU"]], ["seed", false, ["10KCCU"]]]);
  assert.deepEqual(kodeNyasar(r.pesan.map((x) => x.p), new Map(), { now: NOW }).map((x) => x.game), ["cat", "seed"]);
  // Simpanan ikut aturan yang berlaku sekarang, ke dua arah, walau grupnya tak dibaca run ini.
  const simpan = { grup: { 7: { baca: new Date(NOW).toISOString() }, 8: { baca: new Date(NOW).toISOString() } }, pesan: r.pesan };
  assert.deepEqual((await jalan(new Set(["seed"]), simpan)).pesan.map(({ p }) => [p.game, p.cumaKode ?? false]), [["cat", false], ["seed", true]]);
  assert.equal((await jalan(new Set(), { ...simpan, pesan: [dulu] })).pesan.length, 0);
});

test("game yang baru ikut dipantau tak lagi dianggap game lain di grupnya", () => {
  const p = [post("aa", "2026-12-28T05:00:00Z", "Pull a Seed update", "isi")], tree = { id: "tree", nama: "Tree Life", universeId: 2 };
  assert.equal(uraiGrup({ grup: 1, games: [seed, tree] }, p, { lain: ["Pull a Seed"], nama: ["Pull a Seed"], now: NOW }).pesan[0]?.p.game, "pull-a-seed");
});

test("giliran: game yang baru diperbarui dulu, lalu yang belum pernah dibaca; grup sepi jarang dibaca", () => {
  const k = (grup, puncak, diperbarui = 0) => ({ grup, puncak, diperbarui, games: [] }), baca = "2026-12-28T06:00:00Z";
  const s = { 1: { baca, akhir: "2026-12-26T00:00:00Z" }, 2: { baca, akhir: "2026-12-26T00:00:00Z" }, 3: { baca: "2026-12-27T00:00:00Z" }, 4: { baca: "2026-12-24T00:00:00Z" } };
  const urut = giliranGrup([k(1, 10, Date.parse("2026-12-28T07:00:00Z")), k(2, 99), k(3, 99, NOW), k(4, 5), k(5, 50), k(6, 70)], s, NOW).map((x) => x.grup);
  assert.deepEqual(urut, [1, 6, 5, 4]);
});

test("grup dengan beberapa game: cuma yang disebut namanya, dan tak pernah menebak", () => {
  const b = { id: "b", nama: "[UPD] Tree Life", universeId: 2 };
  assert.equal(gameUntuk("apa saja", [seed]).id, "pull-a-seed");
  assert.equal(gameUntuk("apa saja", [seed], ["Game Lain"]), null);
  assert.equal(gameUntuk("Pull a Seed just got its second update!", [seed], ["Game Lain"]).id, "pull-a-seed");
  assert.equal(gameUntuk("Tree Life is live", [seed, b]).id, "b");
  assert.equal(gameUntuk("Pull a Seed and Tree Life", [seed, b]), null);
  assert.equal(gameUntuk("Pull a Seed x Game Lain", [seed], ["Game Lain"]), null);
  assert.deepEqual(gameLain([{ id: 1, name: "Pull a Seed", placeVisits: 2e6 }, { id: 5, name: "Uji coba", placeVisits: 900 }, { id: 6, name: "Game Lain", placeVisits: 9e5 }], [seed]), ["Game Lain"]);
});

test("kabar tentang game lain milik developer yang sama dilewati", () => {
  const drift = [{ id: "simple-drift", nama: "Simple Drift", universeId: 3, placeId: 111 }];
  assert.ok(tentangLain("Our new game is out: SIMPLE WHEELIE!🏍️\nYou kept asking for bikes", drift));
  assert.ok(tentangLain("Use code LAUNCH in Destroy Robots for Powers!", drift, ["Destroy Robots for Powers"]));
  assert.ok(tentangLain("Play here https://www.roblox.com/games/999/Lain", drift));
  assert.ok(!tentangLain("Play here https://www.roblox.com/games/111/Simple-Drift", drift));
  assert.ok(!tentangLain("New game mode and a new gamepass! Meet in the lobby", drift, ["Lobby", "Simple Drift"]));
  assert.ok(!tentangLain("NEW CODES\nAVENGERS\nDOOM", drift, ["Destroy Robots for Powers"]));
});

test("Pull a Seed: catatan update dan kodenya terbaca, yang lama dan yang dihapus dilewati, nama orang tak ikut", () => {
  const { pesan, akhir } = uraiGrup({ grup: 528251375, games: [seed] }, [
    post("aa-1", "2026-12-26T16:22:44.254Z", "UPDATE 2 NOTES", "Pull a Seed just got its second update! 🌱", "", "🪱 16 WEATHER EVENTS", "Every mutation weather now brings its own event!", "🎟️ Use code PULL for a free Lucky Pull!"),
    { ...post("aa-2", "2026-12-26T10:00:00Z", "Salah", "x"), deletedAt: "2026-12-26T11:00:00Z" },
    post("aa-3", "2026-12-11T15:12:30Z", "Watering mini games", "lama"),
  ], { now: NOW });
  assert.equal(pesan.length, 1);
  assert.equal(akhir, "2026-12-26T16:22:44.254Z");
  const { p, teks } = pesan[0];
  assert.deepEqual([p.game, p.url, p.kode.map((k) => k.code)], ["pull-a-seed", "https://www.roblox.com/communities/528251375/x#!/announcements/aa-1", ["PULL"]]);
  assert.match(teks, /^UPDATE 2 NOTES\nPull a Seed just got/);
  assert.ok(!JSON.stringify(pesan).includes("Seseorang"));
  assert.equal(pilihCalon(pesan, {}, NOW).length, 1);
  assert.equal(kodeNyasar([p], new Map(), { now: NOW })[0].ragu[0].code, "PULL");
  assert.deepEqual(kodeNyasar([p], new Map(), { now: NOW, feed: [{ game: "pull-a-seed", kode: [{ code: "PULL" }] }] }), []);
});

test("bacaGrup: isi baru menggantikan simpanannya, 429 dua kali berhenti tanpa menghapus yang lama", async () => {
  const games = Object.fromEntries([1, 2, 3, 4].map((n) => [`g${n}`, { grup: n, peak7: 9000 - n, name: `G${n}`, universeId: n }])), jawab = (status, data) => ({ ok: status === 200, status, json: async () => ({ data }) });
  games.g1.diperbarui = "2026-12-28T07:00:00Z"; // jadi giliran pertama
  const lama = { grup: { 1: { baca: "2026-12-20T00:00:00Z", akhir: "2026-12-27T00:00:00Z", daftarPada: "2026-12-27T00:00:00Z", lain: [] }, 77: { baca: "x" } }, pesan: [{ p: { game: "g1", waktu: "2026-12-27T00:00:00.000Z", url: "https://www.roblox.com/communities/1/x#!/announcements/lama" }, teks: "" }, { p: { game: "g4", waktu: "2026-12-27T00:00:00.000Z", url: "https://www.roblox.com/communities/4/x#!/announcements/tetap" }, teks: "" }] };
  const url = [];
  const r = await bacaGrup(games, lama, { now: NOW, discord: new Set(), tidur: async () => {}, ambil: async (u) => { url.push(u); const n = Number(/groups\/(\d+)/.exec(u)[1]); return u.includes("gamesV2") ? jawab(200, []) : n === 1 ? jawab(200, [post("baru", "2026-12-28T01:00:00Z", "Update", "isi")]) : n === 2 ? jawab(403) : jawab(429); } });
  assert.deepEqual(r.pesan.map(({ p }) => p.url.split("/").at(-1)), ["baru", "tetap"]);
  assert.ok(r.grup[2].tertutup && !r.grup[77]);
  assert.match(r.log[0], /429/);
  assert.equal(url.filter((u) => u.includes("gamesV2")).length, 0);
});

test("waktunya habis → berhenti; catatan jatah harian dua workflow digabung", async () => {
  let t = 0;
  const games = Object.fromEntries([1, 2, 3].map((n) => [`g${n}`, { grup: n, peak7: 9000, name: `G${n}` }]));
  const r = await bacaGrup(games, {}, { now: NOW, discord: new Set(), waktu: 10, jam: () => (t += 6), tidur: async () => {}, ambil: async () => ({ ok: true, status: 200, json: async () => ({ data: [] }) }) });
  assert.equal(r.dibaca, 1);
  assert.deepEqual(gabungUpdateResmi({ update: {}, dibaca: {}, grupPada: ["a", "b"] }, { update: {}, dibaca: {}, grupPada: ["b", "c"] }).grupPada, ["a", "b", "c"]);
});
