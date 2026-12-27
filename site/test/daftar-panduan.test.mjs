import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { loadPanduan, panduanBeranda, panduanLain, urutPanduan, urutTerbaru } from "../src/lib/daftar-panduan.mjs";
import { semuaCatatan } from "../src/lib/catatan.mjs";
import { gameBerhalaman, punyaHalaman } from "../src/lib/halaman-game.mjs";
import { langPaths } from "../src/lib/routes.mjs";
import { isiSitemap } from "../src/lib/sitemap.mjs";

const g = (id, platform, ramai) => ({ id, platform, ramai });
const ids = (d) => d.map((x) => x.id);
const rbx = [1, 2, 3, 4, 5, 6, 7].map((n) => g(`r${n}`, "roblox", 100 - n)), mob = [1, 2, 3].map((n) => g(`m${n}`, "mobile", -n));

test("urutan: yang teramai di depan, tak ada yang dikunci", () => {
  assert.deepEqual(ids(urutPanduan([g("a", "roblox", 5), g("b", "roblox", 50), g("grimwilds", "roblox", 1)])), ["b", "a", "grimwilds"]);
});

test("halaman semua panduan: yang terakhir diperbarui di atas, Roblox dan mobile digabung", () => {
  const u = (id, ubah) => ({ id, ubah });
  const d = [u("lama", "2026-12-20T00:00:00Z"), u("baru", "2026-12-26T09:22:00Z"), u("tengah", "2026-12-26T01:00:00.000Z")];
  assert.deepEqual(ids(urutTerbaru(d)), ["baru", "tengah", "lama"]);
  assert.deepEqual(ids(d), ["lama", "baru", "tengah"], "daftar aslinya tak diubah");
});

test("beranda: delapan panduan, dua di antaranya game mobile", () => {
  assert.deepEqual(ids(panduanBeranda([...rbx, ...mob])), ["r1", "r2", "r3", "r4", "r5", "r6", "m1", "m2"]);
  assert.deepEqual(ids(panduanBeranda(rbx)), ["r1", "r2", "r3", "r4", "r5", "r6", "r7"]);
  assert.deepEqual(ids(panduanBeranda([...rbx.slice(0, 3), ...mob])), ["r1", "r2", "r3", "m1", "m2", "m3"]);
  assert.deepEqual(panduanBeranda([]), []);
});

test("beranda: dua teramai, empat panduan bertopik terbaru, mobile satu teramai dan satu terbaru", () => {
  const x = (id, platform, ramai, hari, topik = 0) => ({ ...g(id, platform, ramai), ubah: `2026-12-${hari}T00:00:00Z`, kelas: Array(topik).fill({}) });
  const d = [x("ramai1", "roblox", 900, 20), x("ramai2", "roblox", 800, 27, 3), x("ramai3", "roblox", 700, 28), x("topikLama", "roblox", 9, 21, 13), x("topikBaru", "roblox", 2, 27, 5), x("topikTengah", "roblox", 5, 25, 7),
    x("mob1", "mobile", 0, 20), x("mob2", "mobile", -1, 21), x("mob3", "mobile", -8, 27)];
  assert.deepEqual(ids(panduanBeranda(d)), ["ramai1", "ramai2", "topikBaru", "topikTengah", "topikLama", "ramai3", "mob1", "mob3"]);
  const banyak = [...d, x("topik4", "roblox", 1, 24, 2), x("topik5", "roblox", 1, 19, 2)];
  assert.deepEqual(ids(panduanBeranda(banyak)), ["ramai1", "ramai2", "topikBaru", "topikTengah", "topik4", "topikLama", "mob1", "mob3"]);
});

test("panduan lain: platform yang sama, memutar, tanpa game itu sendiri", () => {
  assert.deepEqual(ids(panduanLain([...rbx, ...mob], "r2", 3)), ["r3", "r4", "r5"]);
  assert.deepEqual(ids(panduanLain([...rbx, ...mob], "r6", 3)), ["r7", "r1", "r2"]);
  assert.deepEqual(ids(panduanLain([...rbx, ...mob], "m3", 5)), ["m1", "m2"]);
  assert.deepEqual(ids(panduanLain([...rbx, ...mob], "tak-ada", 2)), ["r1", "r2"], "game yang tak dipajang tetap dapat saran");
});

test("daftar asli: semua game berhalaman ikut, lengkap dua bahasa, tautannya ada", async () => {
  const semua = await loadPanduan(), ada = new Set(ids(semua));
  const seharusnya = (await gameBerhalaman()).map((x) => x.id ?? x);
  const kurang = seharusnya.filter((id) => !ada.has(id));
  assert.ok(semua.length >= 50 && semua.length <= [...semuaCatatan()].filter(([id]) => punyaHalaman(id)).length, `${semua.length} panduan`);
  assert.ok(kurang.length <= 10, `tak dipajang: ${kurang}`);
  assert.equal(ada.size, semua.length, "tak ada yang dobel");
  assert.ok(semua.find((x) => x.id === "grimwilds").kelas.length >= 13, "tautan build tiap class");
  const muka = panduanBeranda(semua);
  assert.equal(muka.length, 8);
  assert.equal(new Set(ids(muka)).size, 8, "beranda tanpa dobel");
  assert.ok(muka.slice(2, 6).every((x) => x.kelas.length), "kartu 3 sampai 6 panduan bertopik");
  for (const x of semua) {
    assert.match(x.tautan.id, /^\/id\/(roblox|game)\/[a-z0-9-]+\/panduan\/$/, x.id);
    assert.match(x.tautan.en, /^\/en\/(roblox|game)\/[a-z0-9-]+\/guide\/$/, x.id);
    assert.ok(x.isi.length >= 5 && x.isi.every((i) => i.id && i.en && i.j), `${x.id}: isi panduan`);
    assert.ok(x.topik.id && x.topik.en && Date.parse(x.ubah), x.id);
    assert.ok(existsSync(new URL(`../public${x.gambar.src}`, import.meta.url)), `${x.id}: ${x.gambar.src}`);
  }
});

test("halaman semua panduan: di sitemap, menu, footer, dan beranda", async () => {
  assert.deepEqual(langPaths("guides"), { id: "/id/panduan/", en: "/en/guides/" });
  const e = (await isiSitemap()).halaman.filter((x) => x.paths.en === "/en/guides/");
  assert.equal(e.length, 1);
  assert.ok(e[0].sidik && e[0].lastmod <= new Date().toISOString().slice(0, 10));
  const baca = (f) => readFileSync(new URL(`../src/components/${f}.astro`, import.meta.url), "utf8");
  assert.match(baca("Footer"), /route\("guides", lang\)/);
  assert.equal(baca("Header").match(/page: "guides"/g).length, 2, "menu atas dan nav bawah");
  assert.match(baca("HomePage"), /aria-labelledby="hp-panduan"/);
  assert.match(baca("HalamanGame"), /route\("guides", lang\)/);
  const tampil = (f) => +baca(f).match(/TAMPIL = (\d+)/)[1];
  assert.match(baca("PanduanPage"), /const PER = 12\b/);
  assert.match(baca("PanduanPage"), /hidden=\{i >= PER\}/, "sisanya disembunyikan, bukan dibuang dari HTML");
  assert.equal(tampil("KartuPanduan"), tampil("PanduanPage"), "jumlah topik yang terlihat sama sebelum dan sesudah menyaring");
});
