// Halaman Update & Panduan per game (src/lib/halaman-game.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { bannerUpdate, gambarGaleri, gambarKode } from "../src/lib/banner-event.mjs";
import { gambarAtas, gambarEntri, pilihanAtas, updateBergambar } from "../src/lib/gambar-atas.mjs";
import { MIN_UPDATE, SUB, cukupUpdate, SUB_KEYS, gabungRiwayat, gameBerhalaman, isiKelas, isiPanduan, jangkar, JANGKAR_KELAS, kelasGame, kelasPaths, kelompokEvent, menurutSoal, punyaHalaman, riwayatGame, subDariSlug, subGame, subPaths } from "../src/lib/halaman-game.mjs";
import { catatanGame, semuaCatatan } from "../src/lib/catatan.mjs";

const NOW = Date.parse("2026-12-19T12:00:00Z");
const auto = (waktu, o = {}) => ({ id: waktu, waktu, jenis: "update", url: "https://discord.com/channels/1/2/3", judul: { id: "J", en: "T" }, isi: { id: "I", en: "B" }, ...o });

test("URL per bahasa dan balikannya", () => {
  assert.deepEqual(subPaths("roblox/x", "update"), { id: "/id/roblox/x/update/", en: "/en/roblox/x/updates/" });
  assert.deepEqual(subPaths("game/y", "panduan"), { id: "/id/game/y/panduan/", en: "/en/game/y/guide/" });
  for (const k of SUB_KEYS) for (const l of ["id", "en"]) assert.equal(subDariSlug(SUB[k][l], l), k);
  assert.equal(subDariSlug("updates", "id"), null);
});

test("riwayat: otomatis disambung sesudah tulisan terakhir, tanpa dobel dan tanpa jadwal basi", () => {
  const c = { update: [{ waktu: "2026-12-18T12:18:00Z", kode: ["A"], id: ["X", "x"], en: ["X", "x"] }, { waktu: "2026-12-01T00:00:00Z", kode: [], id: ["Y", "y"], en: ["Y", "y"] }] };
  const r = gabungRiwayat(c, [
    auto("2026-12-18T12:18:51Z"), // pengumuman yang sama dengan X, detiknya saja beda
    auto("2026-12-10T00:00:00Z"), // sudah tercakup tulisan tangan
    auto("2026-12-19T01:00:00Z"),
    auto("2026-12-18T20:00:00Z", { jenis: "jadwal", sampai: "2026-12-18" }),
    auto("2026-12-19T02:00:00Z", { jenis: "jadwal", sampai: "2026-12-20" }),
    auto("2026-12-19T03:00:00Z", { judul: { id: "cuma ID" } }),
  ], NOW);
  assert.deepEqual(r.map((u) => [u.waktu.slice(5, 13), u.otomatis]), [["12-19T02", true], ["12-19T01", true], ["12-18T12", false], ["12-01T00", false]]);
  assert.deepEqual(r[1].id, ["J", "I"]);
});

test("riwayat: entri lengkap dari API tampil utuh, dan penanda tautannya unik serta tetap", () => {
  const u = (waktu, en, x = {}) => ({ waktu, kode: [], id: [en, "i"], en: [en, "i"], ...x });
  const catatan = { update: [u("2026-12-18T00:00:00Z", "WINTER UPDATE", { besar: true }), u("2025-12-18T00:00:00Z", "WINTER UPDATE", { besar: true })] };
  const bot = { waktu: "2026-12-20T00:00:00Z", url: null, jenis: "update", judul: { id: "WINTER UPDATE", en: "WINTER UPDATE" }, isi: { id: "a", en: "b" }, besar: true, kode: ["K1"], rincian: { id: ["Map: X"], en: ["Map: X"] } };
  const r = gabungRiwayat(catatan, [bot], Date.parse("2026-12-21T00:00:00Z"));
  assert.deepEqual([r[0].besar, r[0].kode, r[0].rincian.id, r[0].otomatis], [true, ["K1"], ["Map: X"], true]);
  assert.deepEqual(r.map((x) => x.jangkar), ["winter-update-3", "winter-update-2", "winter-update"]);
  assert.equal(gabungRiwayat({ update: [u("2026-12-18T00:00:00Z", "冬")] }, [])[0].jangkar, "update-2026-12-18");
  // Tautan yang sudah beredar dari tulisan tangan tak berubah.
  for (const [id, c] of semuaCatatan()) if (c.halaman) for (const x of gabungRiwayat(c, [])) if (x.besar) assert.equal(x.jangkar, jangkar(x.en[0]), id);
});

test("pembagian catatan: tiap bagian tepat di satu halaman", () => {
  const x = [{ a: 1 }, { a: 2, soal: "kode" }, { a: 3, soal: "update" }];
  assert.deepEqual(["panduan", "kode", "update"].map((s) => menurutSoal(x, s).map((y) => y.a)), [[1], [2], [3]]);
  assert.deepEqual(menurutSoal(undefined, "kode"), []);
  for (const [id, c] of semuaCatatan()) for (const b of [c.angka ?? [], c.lain].flat()) assert.ok(["panduan", "kode", "update", ...(c.hero ? ["hero"] : []), ...(c.event ? ["event"] : []), ...(c.kelas ? ["kelas"] : [])].includes(b.soal ?? "panduan"), id);
});

test("halaman hanya untuk game yang bahannya cukup, dan isinya lengkap dua bahasa", () => {
  assert.ok(gameBerhalaman().length > 0);
  for (const id of gameBerhalaman()) {
    const c = catatanGame(id);
    assert.ok(cukupUpdate(c), `${id}: baru ${c.update.length} update`);
    const bagian = [c.tier, ...menurutSoal(c.angka, "panduan"), ...menurutSoal(c.lain, "panduan")].filter(Boolean);
    assert.ok(bagian.length >= 5, `${id}: panduannya baru ${bagian.length} bagian`);
    for (const x of [c.halaman.topik, c.halaman.update, c.halaman.panduan]) assert.ok(x.id && x.en, id);
    // Jadi meta description bersama tanggal pembaruannya (±35 huruf), batasnya sekitar 160.
    for (const l of ["id", "en"]) assert.ok(c.halaman.panduan[l].length <= 125, `${id} ${l}: ${c.halaman.panduan[l].length} huruf`);
    const besar = c.update.filter((u) => u.besar);
    assert.ok(besar.length >= 3, id);
    const j = besar.map((u) => jangkar(u.en[0]));
    assert.equal(new Set(j).size, j.length, `${id}: tautan lompat kembar`);
    for (const u of c.update) {
      if (u.rincian) assert.equal(u.rincian.id.length, u.rincian.en.length, `${id} ${u.en[0]}`);
      if (u.video) assert.match(u.video.id, /^[\w-]{11}$/);
    }
  }
});

test("halaman Hero hanya untuk game yang punya datanya, dan penanda tautannya tak kembar", () => {
  assert.deepEqual(subGame("wos"), ["update", "panduan", "event", "hero"]);
  assert.deepEqual(subGame("kingshot"), ["update", "panduan", "event", "hero"]);
  assert.deepEqual(subGame("adopt-me"), ["update", "panduan"]);
  assert.deepEqual(subPaths("game/w", "hero"), { id: "/id/game/w/hero/", en: "/en/game/w/heroes/" });
  assert.deepEqual(subGame("r1999"), ["update", "panduan", "karakter"]);
  assert.deepEqual(subPaths("game/r", "karakter"), { id: "/id/game/r/karakter/", en: "/en/game/r/characters/" });
  for (const [id, c] of semuaCatatan()) if (c.karakter) for (const l of ["id", "en"]) assert.ok(c.karakter.ket[l].length <= 160 && c.karakter.sumber[l].length === 2, id);
  for (const id of gameBerhalaman()) {
    const c = catatanGame(id), j = isiPanduan(c, "id").map((x) => x.j);
    assert.equal(new Set(j).size, j.length, `${id}: penanda Panduan kembar`);
    if (!c.hero) continue;
    const h = [...c.hero.generasi.flatMap((g) => [`gen-${g.gen}`, ...g.hero.map((x) => jangkar(x.nama))]), ...[...c.hero.epic, ...c.hero.rare].map((x) => jangkar(x.nama)), "epic", "rare", "overview", ...menurutSoal(c.angka, "hero").map((a) => jangkar(a.judul.en))];
    assert.equal(new Set(h).size, h.length, `${id}: penanda Hero kembar`);
    for (const l of ["id", "en"]) assert.ok(c.hero.ket[l].length <= 160, `${id} ${l}: ${c.hero.ket[l].length} huruf`);
  }
});

test("event yang sudah selesai pindah ke arsip begitu waktunya lewat, dan tanggalnya sah", () => {
  const s = (en, selesai) => ({ judul: { id: en, en }, ket: { id: "k", en: "k" }, baris: [], ...(selesai && { selesai }) });
  const c = { angka: [s("Natal", "2026-12-27T00:00:00Z"), s("Dasar")], lain: [] }, lewat = Date.parse("2026-12-28T00:00:00Z"), belum = Date.parse("2026-12-26T00:00:00Z");
  assert.deepEqual(isiPanduan(c, "id", belum).map((x) => x.h), ["Natal", "Dasar"]);
  assert.deepEqual(isiPanduan(c, "id", lewat), [{ j: "dasar", h: "Dasar" }, { j: "natal", h: "Natal (sudah selesai)", selesai: true }]);
  assert.equal(isiPanduan(c, "en", lewat)[1].h, "Natal (ended)");
  let n = 0;
  for (const [id, x] of semuaCatatan()) for (const a of [x.angka, x.tabel, x.lain].flat()) if (a?.selesai) {
    n++;
    assert.match(a.selesai, /^20\d\d-\d\d-\d\dT\d\d:\d\d:\d\dZ$/, id);
    assert.ok(["panduan", "kelas"].includes(a.soal ?? "panduan"), `${id}: arsip event cuma ada di halaman Panduan`);
    assert.doesNotMatch(a.judul?.en ?? a.en[0], /\(ended\)/, `${id}: tanda selesainya otomatis`);
  }
  assert.ok(n >= 20);
});

test("tabel angka: lebarnya sama dengan judul kolomnya di dua bahasa", () => {
  for (const [id, c] of semuaCatatan()) for (const t of c.tabel ?? []) {
    assert.equal(t.kolom.id.length, t.kolom.en.length, `${id} ${t.judul.en}`);
    for (const r of Array.isArray(t.data) ? t.data : [...t.data.id, ...t.data.en]) assert.ok(r.length === t.kolom.id.length && r.every(Boolean), `${id} ${t.judul.en}: ${r[0]}`);
  }
});

test("syarat halaman Update: sepuluh entri, atau tujuh entri yang tebal", () => {
  const u = (n, butir) => ({ update: Array.from({ length: n }, () => ({ ...(butir ? { rincian: { id: Array(butir).fill("x"), en: [] } } : {}) })) });
  assert.deepEqual([u(MIN_UPDATE, 0), u(9, 0), u(7, 5), u(7, 4), u(6, 9)].map(cukupUpdate), [true, false, true, false, false]);
});

for (const id of ["wos", "kingshot"]) test(`halaman Event ${id}: semua bagian masuk kelompok, jangkar unik, tabel lurus, dan angkanya sama di dua bahasa`, async () => {
  const c = Object.fromEntries(semuaCatatan())[id], bagian = c.angka.filter((a) => a.soal === "event"), n = (s) => (s.match(/\d+/g) ?? []).sort().join();
  assert.equal(kelompokEvent(c).flatMap((k) => k.bagian).length, bagian.length);
  assert.ok(kelompokEvent(c).every((k) => k.bagian.length >= 3));
  const j = [c.event.jadwal, ...bagian].map((a) => jangkar(a.judul.en));
  assert.equal(new Set(j).size, j.length);
  for (const l of ["id", "en"]) assert.ok(c.event.ket[l].length <= 125, `${l}: ${c.event.ket[l].length}`);
  for (const x of [c.event.jadwal, ...bagian.flatMap((a) => a.tabel ?? [])]) {
    const [ind, en] = Array.isArray(x.data) ? [x.data, x.data] : [x.data.id, x.data.en];
    assert.equal(ind.length, en.length, x.judul.en);
    ind.forEach((r, i) => { assert.equal(n(r.join(" ")), n(en[i].join(" ")), r[0]); for (const y of [r, en[i]]) { assert.equal(y.length, x.kolom.id.length, r[0]); assert.ok(y.every(Boolean), r[0]); } });
  }
  // Potret hero di tabel rasio & Bear Hunt memang ada berkasnya.
  const { existsSync } = await import("node:fs");
  for (const x of [...c.tabel, ...bagian.flatMap((a) => a.tabel ?? [])].filter((y) => y.ikon)) for (const r of x.data) for (const i of x.ikon.kolom) for (const h of r[i].split(", ")) assert.ok(existsSync(new URL(`../public${x.ikon.url(h)}`, import.meta.url)), h);
});

test("halaman per class: alamat, judul, ringkasan, kartu, dan tautan antarhalamannya lengkap", async () => {
  const { existsSync } = await import("node:fs"), { loadRobloxCatalog } = await import("../src/lib/roblox.mjs");
  assert.deepEqual(kelasPaths("roblox/x", "warrior"), { id: "/id/roblox/x/panduan/warrior/", en: "/en/roblox/x/guide/warrior/" });
  const berkelas = semuaCatatan().filter(([, c]) => kelasGame(c).length), { loadCatalog } = await import("../src/lib/catalog.mjs");
  const adaRute = new Set([...await loadRobloxCatalog(), ...(await loadCatalog()).games.filter((g) => g.hasCodes)].map((g) => g.id));
  // Dua rute: roblox/[game]/[sub]/[kelas].astro, dan sejak 30 Des 2026 game/[game]/[sub]/[kelas].astro untuk game mobile (Reverse: 1999).
  for (const x of ["roblox", "game"]) assert.ok(existsSync(new URL(`../src/pages/[lang]/${x}/[game]/[sub]/[kelas].astro`, import.meta.url)), x);
  assert.ok(berkelas.some(([id]) => id === "grimwilds"));
  for (const [id, c] of berkelas) {
    assert.ok(c.halaman && adaRute.has(id), `${id}: tak punya halaman kode atau halaman Panduan`);
    const semua = kelasGame(c), slug = new Set(semua.map((a) => a.kelas.slug)), nama = new Set(semua.map((a) => a.kelas.nama));
    assert.equal(slug.size, semua.length, `${id}: alamat kembar`);
    // Kartu di Panduan memakai penanda lama build-nya, jadi tautan #warrior-build yang sudah beredar tetap sampai.
    const j = [...isiPanduan(c, "id").map((x) => x.j), ...semua.map((a) => jangkar(a.judul.en))];
    assert.equal(new Set(j).size, j.length, `${id}: penanda kembar`);
    assert.equal(isiPanduan(c, "en")[0].j, c.kelas.topik ? "topic-guides" : JANGKAR_KELAS);
    for (const a of semua) {
      const k = a.kelas, di = `${id} ${k.slug}`;
      assert.match(k.slug, /^[a-z0-9-]+$/);
      assert.ok(a.baris.length >= 10, `${di}: cuma ${a.baris.length} bagian`);
      assert.ok(existsSync(new URL("../public" + k.gambar, import.meta.url)), k.gambar);
      if (k.utama) assert.ok(existsSync(new URL("../public" + k.utama.src, import.meta.url)) && k.utama.lebar && k.utama.tinggi && k.utama.id && k.utama.en, k.utama.src);
      assert.ok(!k.asal || nama.has(k.asal), di);
      for (const l of ["id", "en"]) {
        assert.ok(k.ringkas[l].length <= 125, `${di} ${l}: ${k.ringkas[l].length} huruf`); // meta description bersama tanggalnya
        assert.ok(k.kartu[l].length <= 65, `${di} ${l}: ${k.kartu[l].length} huruf`);
        for (const x of c.kelas.topik || k.judul ? [k.judul, k.topik, ...k.fakta.flat()] : [k.topik, k.solo, k.party, k.ras, k.heirloom]) assert.ok(x[l].trim(), di);
      }
      assert.deepEqual(isiKelas(a, "id").map((x) => x.j), isiKelas(a, "en").map((x) => x.j), di);
      assert.ok(isiKelas(a, "en").every((x) => !["isi-halaman", "player-guides", "main"].includes(x.j)), di);
    }
    const rujuk = [...c.angka.flatMap((a) => a.baris.map((b) => b.kelas)), ...(c.panduan?.daftar ?? []).flatMap((p) => p.kelas ?? [])].filter(Boolean);
    for (const x of rujuk) assert.ok(slug.has(x), `${id}: tautan ke class ${x}`);
  }
  // Nama baris yang sama tetap dapat penanda berbeda.
  assert.deepEqual(isiKelas({ baris: [{ nama: "Solo" }, { nama: { id: "Sendiri", en: "Solo" } }] }, "id").map((x) => [x.j, x.h]), [["solo", "Solo"], ["solo-2", "Sendiri"]]);
});

test("gambar halaman kode: tiap game bercatatan punya, dan beda dari gambar di Panduan", () => {
  const galeri = JSON.parse(readFileSync("src/data/galeri-game.json", "utf8")), kode = JSON.parse(readFileSync("src/data/gambar-kode.json", "utf8"));
  const sidik = (src) => createHash("sha1").update(readFileSync(`public${src}`)).digest("hex");
  for (const [id, c] of semuaCatatan()) {
    const g = gambarKode(id);
    assert.ok(g, `${id}: belum ada di data/gambar-kode.json`);
    assert.ok(existsSync(`public${g.src}`) && (!g.besar || existsSync(`public${g.besar}`)), `${id}: berkas gambar tak ada`);
    assert.notEqual(kode[id].asal, `roblox:${galeri[id]}`, `${id}: sama dengan gambar Panduan`);
    const panduan = gambarGaleri(id) ?? c.gambarAtas;
    if (panduan) assert.notEqual(sidik(g.src), sidik(panduan.src), id);
  }
  assert.equal(gambarKode("tak-ada"), null);
});

test("gambar halaman kode: tiap entri punya berkas, dan tiap berkas punya entri", () => {
  const kode = JSON.parse(readFileSync("src/data/gambar-kode.json", "utf8"));
  const harap = Object.entries(kode).flatMap(([id, k]) => [`${id}.webp`, ...(k.besar ? [`${id}-1200.webp`] : [])]);
  assert.deepEqual(readdirSync("public/assets/kode").sort(), harap.sort());
});

test("gambar atas: Update memakai update terbaru yang gambarnya lebar dan belum dipakai halaman lain", () => {
  const u = (src, lebar = 768, tinggi = 432) => ({ gambar: { src, lebar, tinggi } });
  assert.equal(gambarEntri(u("kotak", 520, 520)), null);
  assert.equal(gambarEntri({ banner: { src: "b" }, gambar: { src: "g", lebar: 900, tinggi: 400 } }).src, "b");
  const r = [{}, u("kotak", 520, 520), u("panduan"), u("baru"), u("lama")];
  assert.equal(updateBergambar(r, new Set(["panduan"])), r[3]);
  assert.equal(updateBergambar(r.slice(0, 2), new Set()), null);
});

test("gambar atas: semua halaman satu game punya gambar, dan semuanya beda", async () => {
  for (const [id, c] of semuaCatatan()) {
    if (!punyaHalaman(id)) continue;
    const riwayat = (await riwayatGame(id)).map((u) => ({ ...u, banner: u.besar ? bannerUpdate(id, u.waktu) : null }));
    const semua = [["kode", gambarKode(id)], ...subGame(id).map((sub) => [sub, gambarAtas(id, sub, c, riwayat)])], isi = new Map();
    for (const [sub, g] of semua) {
      assert.ok(g?.src && g.lebar && g.tinggi, `${id} ${sub}: tak ada gambar`);
      for (const f of [g.src, g.besar].filter(Boolean)) assert.ok(existsSync(`public${f}`), `${id} ${sub}: ${f}`);
      const h = createHash("sha1").update(readFileSync(`public${g.src}`)).digest("hex");
      assert.ok(!isi.has(h), `${id}: gambar ${sub} sama dengan ${isi.get(h)}; pilih yang lain di data/gambar-atas.json`);
      isi.set(h, sub);
    }
    for (const f of pilihanAtas(id).lewati ?? []) assert.ok(existsSync(`public${f}`), `${id} lewati: ${f}`);
  }
});
