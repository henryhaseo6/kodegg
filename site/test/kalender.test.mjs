// Kalender event semua game (src/lib/kalender.mjs) dan urutan game populer (src/lib/populer.mjs).
import test from "node:test";
import assert from "node:assert/strict";
import { berakhirSegera, eventBerbatas, eventGame, loadKalender, selangSeling, urutEvent } from "../src/lib/kalender.mjs";
import { daftarPopuler, susunPopuler } from "../src/lib/populer.mjs";
import { loadCatalog } from "../src/lib/catalog.mjs";
import { loadRobloxCatalog } from "../src/lib/roblox.mjs";

const NOW = Date.parse("2026-12-26T12:00:00Z");
const ev = (id, mulai, akhir, judul = "X") => ({ id, judul, mulai, ...(akhir ? { akhir } : {}) });

test("event Roblox: yang selesai dibuang, yang kembar sekali saja, judul kosong diberi keterangan", () => {
  const a = eventGame({
    jalan: [ev("1", "2026-12-20T00:00:00Z", "2026-12-28T00:00:00Z", "Winter"), ev("2", "2026-12-20T00:00:00Z", "2026-12-25T00:00:00Z")],
    jadwal: [ev("1", "2026-12-20T00:00:00Z", "2026-12-28T00:00:00Z", "Winter"), ev("3", "2026-12-30T00:00:00Z", null, null)],
  }, "en", NOW);
  assert.deepEqual(a.map((e) => e.title), ["Winter", "An event with no details yet"]);
  assert.equal(a[1].endsAt, "2026-12-30T00:00:00Z", "tanpa jam selesai: hanya jam mulainya yang dipakai");
});

test("ringkasan pengumuman: cuma dipakai bila belum ada event resmi yang berjalan, dan hanya tanggalnya", () => {
  const update = [
    { jenis: "event", waktu: "2026-12-24T00:00:00Z", sampai: "2026-12-26", judul: { id: "Pesta", en: "Party" } },
    { jenis: "event", waktu: "2026-12-10T00:00:00Z", sampai: "2026-12-25", judul: { id: "Lewat", en: "Over" } },
    { jenis: "update", waktu: "2026-12-24T00:00:00Z", sampai: "2026-12-30", judul: { id: "Patch", en: "Patch" } },
  ];
  assert.deepEqual(eventGame({ update }, "id", NOW).map((e) => [e.title, e.hari]), [["Pesta", true]]);
  assert.deepEqual(eventGame({ update, adaResmi: true }, "id", NOW), []);
  assert.deepEqual(eventGame({ update, jalan: [ev("1", "2026-12-20T00:00:00Z", "2026-12-28T00:00:00Z")] }, "id", NOW).map((e) => e.title), ["X"]);
});

test("ringkasan event Roblox dengan jam selesai: hilang begitu selesai, tak menunggu akhir hari", () => {
  const u = (selesai) => ({ jenis: "event", waktu: new Date(NOW - 3600e3 * 5).toISOString(), sampai: selesai.slice(0, 10), selesai, judul: { id: "ADMIN ABUSE satu jam", en: "One-hour ADMIN ABUSE" } });
  const lewat = new Date(NOW - 60e3).toISOString(), nanti = new Date(NOW + 60e3).toISOString();
  assert.deepEqual(eventGame({ update: [u(lewat)] }, "en", NOW), []);
  assert.deepEqual(eventGame({ update: [u(nanti)] }, "en", NOW).map((e) => [e.endsAt, e.hari]), [[nanti, undefined]]);
  const game = { id: "a", slug: "a", name: "a", icon: "/a.png", indexable: true };
  assert.deepEqual(berakhirSegera({ roblox: [game], update: { a: [u(nanti), u(lewat)] } }, "en", NOW).map((e) => [e.akhir, e.hari]), [[nanti, undefined]]);
});

test("urutan: yang berjalan dulu (paling cepat selesai), lalu yang belum mulai; game selang-seling", () => {
  const d = [["nanti2", 30, 31], ["lama", 20, 29], ["nanti1", 27, 31], ["segera", 25, 27]].map(([title, a, b]) => ({ title, startsAt: `2026-12-${a}T00:00:00Z`, endsAt: `2026-12-${b}T00:00:00Z` }));
  assert.deepEqual(urutEvent(d, NOW).map((e) => e.title), ["segera", "lama", "nanti1", "nanti2"]);
  assert.deepEqual(selangSeling([1, 2, 3], ["a"]), [1, "a", 2, 3]);
});

test("data asli: tiap game punya isi, tautan sesuai bahasanya, dan tak ada event yang sudah lewat", async () => {
  const roblox = await loadRobloxCatalog(), { games } = await loadCatalog();
  const now = Date.now();
  const k = await loadKalender("en", { mobile: games.filter((g) => g.hasCodes && !g.pensiun), roblox }, now);
  assert.ok(k.groups.length > 0 && k.groups.length <= 500);
  assert.equal(new Set(k.groups.map((g) => `${g.platform}/${g.id}`)).size, k.groups.length);
  const tutup = new Set(roblox.filter((g) => g.hilang).map((g) => g.id));
  for (const g of k.groups) {
    assert.ok(g.items.length || g.penting.length, g.id);
    if (g.href) assert.match(g.href, /^\/en\/(game|roblox)\/[a-z0-9-]+\/$/);
    if (g.platform === "roblox") assert.ok(!tutup.has(g.id), `${g.id}: game yang sudah tutup tak masuk kalender`);
    for (const e of g.items) assert.ok(Date.parse(e.endsAt) >= Math.min(now, Date.parse(e.startsAt)) && e.title, `${g.id}: ${e.title}`);
    for (const p of g.penting) assert.ok(p.judul && p.isi, g.id);
  }
});

test("game populer: urutan pengunjung dulu, sisanya cadangan, yang tak layak tampil dilewati", () => {
  const game = new Map(["roblox/a", "roblox/b", "game/c", "game/d"].map((p) => [p, { p }]));
  assert.deepEqual(susunPopuler(["game/c", "roblox/mati", "roblox/b"], game, ["roblox/a", "game/c", "game/d"]).map((g) => g.p), ["game/c", "roblox/b", "roblox/a", "game/d"]);
  assert.equal(susunPopuler([], game, [...game.keys()], 2).length, 2);
});

test("daftar game populer: game tanpa kode ikut, game tutup tidak, panduan ditautkan bila ada", () => {
  const d = daftarPopuler({
    urutan: ["roblox/tutup", "game/genshin-impact", "roblox/fisch", "roblox/sepi"], lang: "en",
    mobile: [{ id: "gi", slug: "genshin-impact", name: "Genshin Impact", cover: "", hasCodes: true }],
    roblox: [
      { id: "tutup", slug: "tutup", name: "Tutup", icon: "", hilang: true, indexable: true, activeCount: 0, players: 0 },
      { id: "sepi", slug: "sepi", name: "Sepi", icon: "", hilang: false, indexable: false, activeCount: 0, players: 1 },
      { id: "fisch", slug: "fisch", name: "Fisch", icon: "", hilang: false, indexable: true, activeCount: 0, players: 5 },
      { id: "ramai", slug: "ramai", name: "Ramai", icon: "", hilang: false, indexable: true, activeCount: 3, players: 9 },
    ],
    kodeMobile: [{ game: "gi" }, { game: "gi" }],
  });
  assert.deepEqual(d.map((g) => [g.id, g.kode]), [["gi", 2], ["fisch", 0], ["ramai", 3]]);
  assert.equal(d[1].panduan, "/en/roblox/fisch/guide/");
  assert.equal(d[2].panduan, null);
});

test("berakhir segera: judul yang cuma mengumumkan update dilewati", () => {
  for (const x of ["Free Fruit Every 2 Hours", "CHRISTMAS WEEK 2", "THE MUSEUM HEIST", "New Year's Event!", "2X BUX WEEKEND", "Winter Voyage", "RIFT EVENT: New Dragons"]) assert.ok(eventBerbatas(x), x);
  for (const x of ["GUILD REWORK!", "XMAS UPDATE!", "Meme Defense Release", "UPD + Space Data Center", "Update + Free Gifts", "NEW SANTA STYLE + MORE", "TRAIL 13 + AA", "", null]) assert.ok(!eventBerbatas(x), String(x));
});

test("berakhir segera: semua event yang selesai dalam 24 jam, tanpa batas jumlah, paling cepat selesai dulu", () => {
  const jam = (n) => new Date(NOW + n * 3600e3).toISOString(), lama = jam(-90);
  const feed = [["gi", 20], ["gi", 5], ["zzz", 25], ["hsr", -1]].map(([game, h]) => ({ kind: "event", game, gameName: game, title: `\uFFFD ${game}${h} \uD83C`, startsAt: lama, endsAt: jam(h) }));
  const g = (id, x = {}) => ({ id, slug: id, name: id, icon: `/${id}.png`, players: 1, indexable: true, ...x });
  const jalan = Object.fromEntries([["a", 3], ["b", 23], ["tutup", 4], ["sepi", 4], ["jauh", 30]].map(([id, h]) => [id, [ev(id, lama, jam(h), "2X Weekend")]]));
  jalan.a.push(ev("a2", lama, jam(6), "Winter Voyage"), ev("a3", lama, jam(6), "UPDATE 10"), ev("a4", jam(1), jam(6), "Gift Hunt"));
  for (let i = 0; i < 12; i++) jalan[`r${i}`] = [ev(`r${i}`, lama, jam(10), "Gift Hunt")];
  const besok = jam(0).slice(0, 10);
  const update = { tlon: [{ jenis: "event", waktu: lama, sampai: besok, judul: { id: "Pasar", en: "Market" } }], gi: [{ jenis: "event", waktu: lama, sampai: besok, judul: { id: "x", en: "x" } }] };
  const roblox = [...Object.keys(jalan).map((id) => g(id, id === "tutup" ? { hilang: true } : id === "sepi" ? { indexable: false } : {}))];
  const r = berakhirSegera({ feed, jalan, update, roblox, mobile: [g("tlon", { hasCodes: true }), g("gi", { hasCodes: true })] }, "en", NOW);
  assert.deepEqual(r.map((e) => e.judul).filter((x) => x !== "Gift Hunt" && x !== "Market"), ["2X Weekend", "gi5", "Winter Voyage", "gi20", "2X Weekend"]);
  assert.equal(r.filter((e) => e.judul === "Gift Hunt").length, 12);
  assert.ok(r.every((e, i) => !i || Date.parse(e.akhir) >= Date.parse(r[i - 1].akhir)));
  assert.equal(r[0].href, "/en/roblox/a/");
  const pasar = r.find((e) => e.id === "tlon");
  assert.ok(pasar.hari && pasar.href === "/en/game/tlon/");
});
