import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { loadPanduan, panduanBeranda, panduanLain, urutPanduan, urutTerbaru } from "../src/lib/daftar-panduan.mjs";
import { semuaCatatan } from "../src/lib/catatan.mjs";
import { gameBerhalaman, punyaHalaman } from "../src/lib/halaman-game.mjs";
import { loadUrutanPanduan } from "../src/lib/populer.mjs";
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

test("beranda: enam panduan terpopuler menurut pengunjung, lalu enam terbaru di luar itu", () => {
  const x = (id, hari, platform = "roblox") => ({ id, platform, dasar: `${platform === "roblox" ? "roblox" : "game"}/${id}`, ubah: "2026-12-28T00:00:00Z", besar: `2026-12-${hari}T00:00:00Z` });
  const d = [x("a", 10), x("b", 11), x("c", 28), x("d", 13), x("e", 14), x("f", 27), x("g", 16), x("m", 26, "mobile"), x("h", 9)];
  const { terpopuler, terbaru } = panduanBeranda(d, ["roblox/tanpa-panduan", "roblox/g", "game/m", "roblox/c", "roblox/g"]);
  assert.deepEqual(ids(terpopuler), ["g", "m", "c", "a", "b", "d"], "urutan pengunjung dulu, kekurangannya yang teramai, tak ada dobel");
  assert.deepEqual(ids(terbaru), ["f", "e", "h"], "yang terakhir berubah besar, tanpa yang sudah tampil di atasnya");
  assert.deepEqual(panduanBeranda([]), { terpopuler: [], terbaru: [] });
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
  const { terpopuler, terbaru } = panduanBeranda(semua, await loadUrutanPanduan());
  assert.deepEqual([terpopuler.length, terbaru.length], [6, 6]);
  assert.equal(new Set(ids([...terpopuler, ...terbaru])).size, 12, "beranda tanpa dobel");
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
  assert.match(baca("HomePage"), /aria-labelledby="hp-panduan"[\s\S]*aria-labelledby="hp-panduan-baru"/, "terpopuler dulu, lalu terbaru");
  assert.match(baca("HalamanGame"), /route\("guides", lang\)/);
  const tampil = (f) => +baca(f).match(/TAMPIL = (\d+)/)[1];
  assert.match(baca("PanduanPage"), /const PER = 12\b/);
  assert.match(baca("PanduanPage"), /hidden=\{i >= PER\}/, "sisanya disembunyikan, bukan dibuang dari HTML");
  assert.equal(tampil("KartuPanduan"), tampil("PanduanPage"), "jumlah topik yang terlihat sama sebelum dan sesudah menyaring");
});
