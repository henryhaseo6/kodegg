import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { gambarBaris, loadUpdateBeranda, loadUpdateBerita, pilihBeranda, updateBerita, wakilUpdate } from "../src/lib/update-beranda.mjs";
import { loadCatalog } from "../src/lib/catalog.mjs";
import { loadRobloxCatalog } from "../src/lib/roblox.mjs";

const now = Date.parse("2026-12-24T18:00:00Z");
const u = (jam, en, lain = {}) => ({ waktu: new Date(now - jam * 36e5).toISOString(), id: [en, ""], en: [en, ""], ...lain });

test("wakil update sebuah game: segar, bukan jadwal, perbaikan kecil, atau event yang sudah lewat", () => {
  const w = (...d) => wakilUpdate(d, now)?.en[0] ?? null;
  assert.equal(w(u(1, "Boss fixes"), u(2, "New map"), u(3, "New unit")), "New map");
  assert.equal(w(u(1, "New map"), u(60, "Update 5", { besar: true })), "Update 5", "update besar didahulukan");
  assert.equal(w(u(80, "Update 5", { besar: true })), null, "update besar > 72 jam");
  assert.equal(w(u(50, "New map")), null, "update biasa > 48 jam");
  assert.equal(w(u(-5, "Update 6", { besar: true })), null, "belum rilis");
  assert.equal(w(u(1, "Server restart", { jenis: "jadwal" })), null);
  assert.equal(w(u(40, "2x Weekend", { jenis: "event", sampai: "2026-12-23" })), null, "event sudah selesai");
  assert.equal(w(u(40, "2x Weekend", { jenis: "event", sampai: "2026-12-25" })), "2x Weekend");
  assert.equal(w(u(1, "Discord Sign-In Event", { jenis: "event" })), null);
  assert.equal(w(u(1, "Fixes and a new raid", { besar: true })), "Fixes and a new raid", "update besar tak disaring dari judulnya");
  assert.equal(wakilUpdate(undefined, now), null);
});

test("beranda: yang teramai dulu, dua tempat untuk game mobile, urut dari update terbaru", () => {
  const c = (platform, nama, ramai, jam) => ({ platform, nama, ramai, waktu: u(jam, "x").waktu });
  const rbx = [1, 2, 3, 4, 5, 6, 7].map((n) => c("roblox", `r${n}`, 100 - n, n)), mob = [1, 2, 3].map((n) => c("mobile", `m${n}`, -n, n + 0.5));
  const nama = (d) => pilihBeranda(d).map((x) => x.nama);
  assert.deepEqual(nama([...rbx, ...mob]), ["r1", "m1", "r2", "m2", "r3", "r4"]);
  assert.deepEqual(nama(rbx), ["r1", "r2", "r3", "r4", "r5", "r6"], "tanpa game mobile tempatnya diisi Roblox");
  assert.deepEqual(nama([rbx[0], ...mob]), ["r1", "m1", "m2", "m3"]);
});

test("gambar baris: milik update-nya dulu, lalu galeri, artwork panduan, dan gambar halaman kode; ikon cuma kalau tak ada semuanya", () => {
  const x = u(1, "New map");
  assert.equal(gambarBaris("gov", { ...x, gambar: { src: "/a.webp" } }), "/a.webp");
  assert.equal(gambarBaris("fish-it", x), "/assets/galeri/fish-it.webp");
  assert.equal(gambarBaris("gov", x), "/assets/catatan/nikke-atas.webp");
  assert.equal(gambarBaris("bee-swarm-simulator", x), "/assets/kode/bee-swarm-simulator.webp");
  for (const g of ["gov", "mlbb", "wuwa", "gi", "bee-swarm-simulator"]) assert.ok(existsSync(`public${gambarBaris(g, x)}`), g);
  assert.equal(gambarBaris("game-tanpa-gambar", x), null);
});

test("data asli: tiap game sekali, judul & tautan lengkap di kedua bahasa", async () => {
  const [katalog, roblox] = await Promise.all([loadCatalog(), loadRobloxCatalog()]);
  const d = await loadUpdateBeranda({ mobile: katalog.games.filter((g) => g.hasCodes), roblox });
  assert.ok(d.length <= 6);
  assert.equal(new Set(d.map((x) => x.id)).size, d.length);
  for (const x of d) for (const l of ["id", "en"]) {
    assert.ok(x.judul[l], `${x.id}: judul ${l}`);
    assert.match(x.tautan[l], new RegExp(`^/${l}/(game|roblox)/[a-z0-9-]+/(updates?/)?(#[a-z0-9-]+)?$`));
  }
});

test("halaman Berita: paling banyak dua update per game dari 14 hari, update besar didahulukan", () => {
  const w = (...d) => updateBerita(d, now).map((x) => x.en[0]);
  assert.deepEqual(w(u(1, "New map"), u(5, "New unit"), u(200, "Update 5", { besar: true })), ["Update 5", "New map"]);
  assert.deepEqual(w(u(1, "Bug fixes"), u(2, "Server restart", { jenis: "jadwal" }), u(15 * 24, "Update 4", { besar: true }), u(-1, "Update 6")), []);
  assert.deepEqual(w(u(40, "2x Weekend", { jenis: "event", sampai: "2026-12-23" }), u(50, "New pet")), ["New pet"], "event yang sudah selesai dilewati");
  assert.deepEqual(updateBerita(undefined, now), []);
});

test("halaman Berita, data asli: banyak game dari kedua platform, terbaru dulu, tak lebih dari batasnya", async () => {
  const [katalog, roblox] = await Promise.all([loadCatalog(), loadRobloxCatalog()]);
  const data = { mobile: katalog.games.filter((g) => g.hasCodes), roblox };
  const semua = await loadUpdateBerita(data, Date.now(), Infinity), d = await loadUpdateBerita(data, Date.now(), 25);
  assert.deepEqual(d, semua.slice(0, 25));
  assert.deepEqual(semua.map((x) => x.waktu), semua.map((x) => x.waktu).sort((a, b) => Date.parse(b) - Date.parse(a)));
  const per = {};
  for (const x of semua) {
    per[x.id] = (per[x.id] ?? 0) + 1;
    for (const l of ["id", "en"]) assert.ok(x.judul[l] && x.tautan[l].startsWith(`/${l}/`), `${x.id}: judul & tautan ${l}`);
  }
  assert.ok(Object.values(per).every((n) => n <= 2));
});
