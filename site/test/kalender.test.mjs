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
  for (const x of ["Free Fruit Every 2 Hours", "CHRISTMAS WEEK 2", "Free Crates + 2X Stamps", "2X BUX WEEKEND", "Christmas Gift Hunt", "New Year Outfit Contest".replace("New Year ", "")]) assert.ok(eventBerbatas(x), x);
  for (const x of ["GUILD REWORK!", "XMAS UPDATE!", "Meme Defense Release", "UPD + Space Data Center", "SECRET LAB", "Update + Free Gifts", "RIFT EVENT: New Dragons", "Christmas Event?", "", null]) assert.ok(!eventBerbatas(x), String(x));
});

test("berakhir segera: selang-seling Roblox dan mobile, satu per game, yang jauh dan game tutup tidak ikut", () => {
  const feed = [["gi", 28], ["gi", 27], ["zzz", 27.5]].map(([game, h]) => ({ kind: "event", game, gameName: game, title: `\uFFFD ${game}${h} \uD83C`, startsAt: "2026-12-20T00:00:00Z", endsAt: new Date(Date.parse("2026-12-01T00:00:00Z") + (h - 1) * 86400e3).toISOString() }));
  const g = (id, players, x = {}) => ({ id, slug: id, name: id, icon: `/${id}.png`, players, indexable: true, ...x });
  const jalan = Object.fromEntries(["ramai", "sepi", "tutup", "jauh"].map((id) => [id, [ev(id, "2026-12-20T00:00:00Z", id === "jauh" ? "2027-01-20T00:00:00Z" : "2026-12-28T00:00:00Z", "2X Weekend")]]));
  const r = berakhirSegera({ feed, jalan, roblox: [g("sepi", 1), g("ramai", 9), g("tutup", 99, { hilang: true }), g("jauh", 50)] }, "en", NOW);
  assert.deepEqual(r.map((e) => e.id), ["ramai", "gi", "sepi", "zzz"]);
  assert.equal(r[1].judul, "gi27");
  assert.equal(r[0].href, "/en/roblox/ramai/");
});
