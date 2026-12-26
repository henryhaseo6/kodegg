// Pembaca event resmi Roblox (src/event-roblox.mjs) dan sambungannya ke ringkasan, jadwal & alarm kode.
import { test } from "node:test";
import assert from "node:assert/strict";
import { petaTangan, rencanaCekKode, rencanaTutup } from "../src/alarm-kode-discord.mjs";
import { bacaEvent, judulEvent, pilihGame, uraiEvent } from "../src/event-roblox.mjs";
import { kodeNyasar, pilihCalon, waktuId } from "../src/update-resmi.mjs";
import { kodeDariPengumuman } from "../src/discord-kode.mjs";
import { jadwalTampil, waktuJadwal } from "../../site/src/lib/event-roblox.mjs";

const NOW = Date.parse("2026-12-19T13:00:00Z"), JAM = 36e5;
const ev = (id, mulai, o = {}) => ({ id, title: "CHRISTMAS UPDATE", subtitle: "NEW ARENAS", description: "4 NEW ARENAS with 24 new pets and 31 new bars! Can you reach the last one?\nCODES: HOHOHO, 30KLIKES", eventTime: { startUtc: mulai, endUtc: "2026-12-26T13:00:00Z" }, eventStatus: "active", eventVisibility: "public", ...o });

test("judul event: emoji dibuang, '???' belum berjudul", () => {
  assert.equal(judulEvent("❄️ BLIZZARD PART 2❄️"), "BLIZZARD PART 2");
  assert.equal(judulEvent("🎄ELFECTION + 🧸SQUISHIES"), "ELFECTION + SQUISHIES");
  assert.equal(judulEvent("[🎄] Update 5 - "), "Update 5");
  assert.deepEqual(["???", "!!", "", null].map(judulEvent), [null, null, null, null]);
});

test("event: yang akan datang jadi jadwal, yang sudah mulai diringkas, yang tua & dibatalkan dilewati", () => {
  const x = uraiEvent("telur", [
    ev("1", "2026-12-12T16:00:11.088+00:00"),
    ev("2", "2026-12-26T14:00:00Z", { title: "???" }), ev("3", "2026-12-19T14:00:48Z", { title: "UPDATE + ADMIN ABUSE" }),
    ev("4", "2026-12-01T17:00:00Z"), ev("5", "2026-12-18T10:00:00Z", { eventStatus: "cancelled" }), ev("6", "2027-02-01T10:00:00Z"), { id: "7" },
  ], { now: NOW, nama: "Throw An Egg" });
  assert.deepEqual(x.jadwal.map((e) => [e.id, e.judul]), [["3", "UPDATE + ADMIN ABUSE"], ["2", null]]);
  assert.equal(x.pesan.length, 1);
  const { p, teks } = x.pesan[0];
  assert.deepEqual([p.game, p.server, p.platform, p.url, p.waktu], ["telur", "Throw An Egg (event Roblox)", "roblox", "https://www.roblox.com/events/1", "2026-12-12T16:00:11.088Z"]);
  assert.ok(Math.abs(waktuId(p.id) - Date.parse(p.waktu)) < 1000, "ID menyimpan waktunya, dipakai membuang catatan lama");
  assert.match(teks, /^CHRISTMAS UPDATE\nNEW ARENAS\n4 NEW ARENAS/);
  assert.equal(pilihCalon(x.pesan, {}, NOW).length, 1);
  assert.equal(pilihCalon(x.pesan, { [p.id]: pilihCalon(x.pesan, {}, NOW)[0].sidik }, NOW).length, 0, "yang sudah dibaca tak diringkas lagi");
});

test("kode di event: diemailkan bila belum dikenal, tak dipasang otomatis", () => {
  const [{ p }] = uraiEvent("telur", [ev("1", "2026-12-12T16:00:11Z")], { now: NOW }).pesan;
  assert.deepEqual(p.kode.map((k) => k.code), ["HOHOHO", "30KLIKES"]);
  const n = kodeNyasar([p], new Map([["telur", new Map([["30klikes", "arsip"]])]]), { now: NOW });
  assert.deepEqual([n[0].kode, n[0].ragu.map((r) => r.code), n[0].event], [[], ["HOHOHO"], true]);
  assert.match(n[0].ragu[0].alasan, /event resmi/);
  assert.deepEqual(kodeNyasar([p], new Map(), { now: NOW, feed: [{ game: "telur", kode: [{ code: "hohoho" }, { code: "30KLIKES" }] }] }), [], "sudah ada dari deskripsi atau Discord");
});

const GAMES = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`g${i}`, { universeId: 100 + i, peak7: 1000 - i }]));

test("giliran: game teramai & bercatatan tiap jam, sisanya semua kebagian dalam satu putaran", () => {
  const jam = (n, o) => pilihGame(GAMES, { now: NOW + n * JAM, utama: 5, putaran: 6, ...o }).map((g) => g.id);
  for (let n = 0; n < 6; n++) assert.deepEqual(jam(n).slice(0, 5), ["g0", "g1", "g2", "g3", "g4"]);
  assert.equal(new Set(Array.from({ length: 6 }, (_, n) => jam(n)).flat()).size, 40);
  const lain = "g39", luar = Array.from({ length: 6 }, (_, n) => n).find((n) => !jam(n).includes(lain));
  assert.ok(jam(luar, { catatan: { [lain]: {} } }).includes(lain), "punya catatan");
  assert.ok(jam(luar, { jadwal: { [lain]: [{ mulai: new Date(NOW + luar * JAM).toISOString() }] } }).includes(lain), "event-nya sedang mulai");
  assert.deepEqual(pilihGame({ a: { universeId: 1, hilangSejak: "x" }, b: {} }, { now: NOW }), []);
});

test("baca: gagal sebagian tak menghapus jadwal lama, 429 berhenti", async () => {
  const lama = { g1: [{ id: "9", judul: "LAMA", mulai: "2026-12-20T10:00:00.000Z" }], g2: [{ id: "8", judul: "LEWAT", mulai: "2026-12-19T10:00:00.000Z" }], hilang: [{ id: "7", mulai: "2026-12-20T10:00:00.000Z" }] };
  const ambil = async (u) => (u.includes("/101/") ? { ok: false, status: 500 } : { ok: true, status: 200, json: async () => ({ data: u.includes("/100/") ? [ev("3", "2026-12-19T14:00:00Z"), ev("1", "2026-12-12T16:00:00Z")] : [] }) });
  const r = await bacaEvent(GAMES, lama, { now: NOW, ambil, utama: 3, putaran: 1000 });
  assert.deepEqual(Object.keys(r.jadwal), ["g0", "g1"]);
  assert.equal(r.gagal, 1);
  assert.equal(r.pesan.length, 1);
  let n = 0;
  const b = await bacaEvent(GAMES, {}, { now: NOW, bersamaan: 1, utama: 40, ambil: async () => (++n > 2 ? { ok: false, status: 429 } : { ok: true, status: 200, json: async () => ({ data: [] }) }) });
  assert.equal(n, 3, "berhenti begitu dibatasi");
  assert.match(b.log[0], /429/);
});

test("jadwal di situs: yang lewat tak tampil, jam WIB & UTC", () => {
  assert.deepEqual(jadwalTampil([{ id: "b", mulai: "2026-12-26T14:00:00Z" }, { id: "a", mulai: "2026-12-19T14:00:00Z" }, { id: "x", mulai: "2026-12-19T12:00:00Z" }], NOW).map((e) => e.id), ["a", "b"]);
  assert.equal(waktuJadwal("2026-12-26T14:00:57Z", "id"), "Sabtu, 26 Desember 2026 pukul 21.00 WIB");
  assert.equal(waktuJadwal("2026-12-26T14:00:57Z", "en"), "Saturday, 26 December 2026 at 14:00 UTC");
});

test("API event: dimulai dari UMUR_BACA_HARI hari lalu, bukan dari event terlama", async () => {
  const { API } = await import("../src/event-roblox.mjs");
  const { UMUR_BACA_HARI } = await import("../src/update-resmi.mjs");
  const now = Date.parse("2026-12-19T17:00:00Z"), u = new URL(API(6931042565, now));
  assert.equal(u.searchParams.get("fromUtc"), new Date(now - UMUR_BACA_HARI * 864e5).toISOString());
  assert.match(u.pathname, /\/6931042565\//);
});

test("daftar 'Active Codes (level 10+)' terbaca utuh, dan kode arsip yang ditulis aktif lagi ikut dilaporkan", () => {
  const teks = "7 New Cases\n\nActive Codes (level 10+)\n- FirstPerson: 5 spins\n- NewAura: 10 trait rerolls\n- Holiday2026: 10 trait rerolls\n- 130kLikes: 15 trait rerolls + 20 min 25% luck boost\n- 120kLikes: 15 trait rerolls + 20 min 25% luck boost";
  const { kode } = kodeDariPengumuman(teks, { asal: "Roblox #event", waktu: "2026-12-19T18:00:21Z" });
  assert.deepEqual(kode.map((k) => k.code), ["FirstPerson", "NewAura", "Holiday2026", "130kLikes", "120kLikes"]);
  assert.equal(kode[1].reward, "10 trait rerolls");
  const p = { id: "1", waktu: "2026-12-19T18:00:21Z", game: "csr", event: true, situs: true, kode };
  const kita = new Map([["csr", new Map([["120klikes", "aktif"], ["130klikes", "arsip"], ["holiday2026", "arsip"]])]]);
  kita.arsipPada = new Map([["csr:130klikes", Date.parse("2026-12-16T14:02:59Z")], ["csr:holiday2026", Date.parse("2026-12-20T09:00:00Z")]]);
  const [n] = kodeNyasar([p], kita, { now: NOW });
  assert.deepEqual(n.ragu.map((r) => r.code), ["FirstPerson", "NewAura", "130kLikes"], "yang diarsip SESUDAH event-nya mulai memang sudah mati");
  assert.match(n.ragu[2].alasan, /MATI di arsip/);
});

// 22 Des 2026: alarmnya tak pernah terkirim, karena kode di arsip dianggap "sudah tercatat" oleh alarm-kode-discord.
test("kode arsip yang ditulis lagi sampai ke email, dan diam begitu ada jawabannya", () => {
  const p = { id: "1", waktu: "2026-12-19T18:00:21Z", game: "csr", server: "CSR (event Roblox)", url: "https://www.roblox.com/events/1", event: true, situs: true, kode: [{ code: "130kLikes" }] };
  const kita = new Map([["csr", new Map([["130klikes", "arsip"]])]]);
  kita.arsipPada = new Map([["csr:130klikes", Date.parse("2026-12-16T14:02:59Z")]]);
  const nyasar = (...feed) => kodeNyasar([p], kita, { now: NOW, feed }), sebut = (waktu, extra = {}) => ({ game: "csr", waktu, kode: [{ code: "130KLIKES", ...extra }] });
  const dikenal = new Map([["csr", new Set(["130klikes"])]]), email = (n, o = {}) => rencanaCekKode(n, [], { now: NOW, dikenal, ...o });

  const [x] = email(nyasar());
  assert.match(x.body, /- kode `130kLikes` — tercatat MATI di arsip kita/);
  // Pengumuman lama dan pernyataan mati yang lebih tua dari event-nya bukan jawaban.
  assert.equal(email(nyasar(sebut("2026-11-20T00:00:00Z"), sebut("2026-12-18T00:00:00Z", { mati: true }), { ...sebut("2026-12-17T00:00:00Z"), mati: true })).length, 1);
  assert.deepEqual(nyasar(sebut("2026-12-17T00:00:00Z")), [], "diumumkan lagi sesudah diarsipkan: sudah tayang");
  assert.deepEqual(nyasar(sebut("2026-12-19T20:00:00Z", { mati: true })), [], "dinyatakan mati sesudah event-nya mulai");
  assert.deepEqual(nyasar({ game: "csr", kode: [{ code: "130kLikes" }] }), [], "sekarang tertulis di deskripsi gamenya");

  const aktif = new Map([["csr", new Set(["130klikes"])]]), tangan = petaTangan([{ url: p.url, waktu: p.waktu, game: "csr", kode: [{ code: "130kLikes" }] }]);
  assert.deepEqual([email(nyasar(), { aktif }), email(nyasar(), { tangan })], [[], []], "aktif lagi, atau event-nya sudah dimasukkan tangan");
  const issue = [{ number: 7, state: "open", body: x.body }];
  assert.deepEqual([{}, { aktif }, { tangan }].map((o) => rencanaTutup(issue, { dikenal, ...o }).length), [0, 1, 1], "issue-nya tertutup dengan syarat yang sama");
});

test("kata biasa di daftar kode: hanya sesudah kode yang jelas dan dengan jumlah hadiah", () => {
  const baca = (t) => kodeDariPengumuman(t, { asal: "Roblox #event", waktu: "2026-12-19T18:00:21Z" }).kode.map((k) => k.code);
  assert.deepEqual(baca("Active Codes\n- Autumn26: 5 spins\n- Crownwood: 5 spins"), ["Autumn26", "Crownwood"]);
  assert.deepEqual(baca("New Codes\n- Bosses: more coins from every fight\n- Autumn26: 5 spins"), ["Autumn26"]);
});

test("event yang sedang berjalan disimpan di `jalan`, termasuk jadwal lama yang baru saja mulai", async () => {
  const e = (id, title, startUtc, endUtc) => ({ id, title, eventTime: { startUtc, endUtc }, eventStatus: "active", eventVisibility: "public" });
  const jam = (n) => new Date(NOW + n * 36e5).toISOString();
  const x = uraiEvent("telur", [e("1", "Winter", jam(-30), jam(20)), e("2", "Lewat", jam(-30), jam(-2)), e("3", "???", jam(-30), jam(20)), e("4", "Papan", jam(-24 * 80), jam(24)), e("5", "Cepat", jam(-1), jam(2))], { now: NOW });
  assert.deepEqual(x.jalan.map((v) => v.judul), ["Cepat", "Winter"], "yang lewat, tanpa judul, dan yang berbulan-bulan tak masuk");
  const mulai = { id: "9", judul: "Baru mulai", mulai: jam(-1), akhir: jam(5) };
  const usai = { id: "8", judul: "Usai", mulai: jam(-9), akhir: jam(-1) };
  const r = await bacaEvent({ a: { universeId: 1, name: "A", players: 1 }, b: { universeId: 2, name: "B", players: 2 } }, { a: [mulai], hilang: [mulai] }, { now: NOW, jalanLama: { b: [usai] }, ambil: async () => ({ ok: false, status: 500 }) });
  assert.deepEqual(r.jalan, { a: [mulai] });
  assert.deepEqual(r.jadwal, {});
});
