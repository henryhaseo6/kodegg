// Kode yang hanya ada di situs editorial (src/kode-editorial.mjs): aturan murninya, lalu bot sungguhan
// dijalankan di folder sementara dengan jaringan & jam tiruan.
import test from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { bacaKetat, calonEditorial, kodeEditorialAktif } from "../src/kode-editorial.mjs";
import { ROBLOX_EDITORIAL, robloxSlug } from "../src/roblox-games.mjs";
import { mergeWithPrevious } from "../src/archive.mjs";
import { bacaRoblox } from "../src/roblox-store.mjs";

const beebom = (aktif, mati = []) => `<h1>Game Codes (December 2026)</h1><ul><li><strong>JUDUL1</strong></li></ul>
  <h2 class="wp" id="h-all-new-codes">All New Game Codes</h2><ul>${aktif.map(([k, h]) => `<li><strong>${k}</strong>: ${h} (<mark class="x"><strong>NEW</strong></mark>) <button type="button" data-copy-text="${k}">Copy</button></li>`).join("")}</ul>
  <h3>Expired Game Codes</h3><ul>${mati.map((k) => `<li>${k}</li>`).join("")}</ul>
  <h2>How to Redeem Game Codes</h2><ol><li><strong>Launch</strong> the game</li></ol>`;
const igeeks = (aktif, mati = []) => `<a href="#a">Active Game codes</a><h2 class="wp">Active Game codes</h2><ul>${aktif.map(([k, h]) => `<li class="game-code-item"><span class="c"><strong>${k}:</strong> ${h}</span><button data-game-code="${k}"><svg></svg></button></li>`).join("")}</ul>
  <h2 class="wp">Expired Game codes</h2><ul>${mati.map((k) => `<li><strong>${k}:</strong> x</li>`).join("")}</ul>
  <h2>How to get more Game codes</h2><ul><li><strong>Check the developer’s Roblox page: </strong>news</li><li><strong>Launch</strong></li></ul>`;

test("baca ketat: hanya <li> bertebal di bawah judul daftar kode, hadiah bersih", () => {
  const b = bacaKetat(beebom([["UPDATE1", "100 Spins &amp; 2x Luck"], ["SHINOBI", "2x Luck"]], ["OLDCODE"]));
  assert.deepEqual(b.aktif, [{ code: "UPDATE1", reward: "100 Spins & 2x Luck" }, { code: "SHINOBI", reward: "2x Luck" }]);
  assert.deepEqual(b.mati, ["OLDCODE"]);
  const i = bacaKetat(igeeks([["RELEASE", "35 Spins"]], ["BASI1"]));
  assert.deepEqual(i, { aktif: [{ code: "RELEASE", reward: "35 Spins" }], mati: ["BASI1"] });
  assert.deepEqual(bacaKetat("<p>tanpa daftar</p>"), { aktif: [], mati: [] });
  assert.deepEqual(bacaKetat(null), { aktif: [], mati: [] });
});

test("baca ketat: daftar aktif halaman yang tak diperbarui >60 hari tak dipercaya, daftar expired-nya tetap", () => {
  const h = `<script>{"dateModified":"2026-09-01T00:00:00Z"}</script>${beebom([["UPDATE1", "x"]], ["OLDCODE"])}`;
  assert.deepEqual(bacaKetat(h, Date.parse("2026-12-21")), { aktif: [], mati: ["OLDCODE"] });
  assert.equal(bacaKetat(h, Date.parse("2026-10-01")).aktif.length, 1);
});

const situs = (name, aktif, mati = []) => ({ name, url: `https://${name}/`, aktif: aktif.map((code) => ({ code, reward: null })), mati });

test("calon: minimal 2 situs, dan tak ada situs yang menyatakannya expired", () => {
  const c = calonEditorial([situs("a", ["SAMA", "CUMAA", "BANTAH"]), situs("b", ["Sama", "BANTAH"]), situs("c", [], ["BANTAH"])]);
  assert.deepEqual(c, [{ code: "SAMA", reward: null, sources: ["a", "b"], sourceUrls: { a: "https://a/", b: "https://b/" } }]);
  assert.deepEqual(calonEditorial([situs("a", ["DOBEL", "dobel"])]), [], "satu situs dihitung sekali");
});

test("calon: halaman game LAIN bernama sama tak ikut memberi suara", () => {
  const a = situs("a", ["BARU1", "RELEASE"]), b = situs("b", ["BARU1", "RELEASE"]);
  assert.deepEqual(calonEditorial([a, b], ["KODEKITA", "KODEKITA2", "RELEASE"]), [], "satu kode umum yang sama belum cukup");
  assert.deepEqual(calonEditorial([a, b], ["RELEASE"]).map((c) => c.code), ["BARU1", "RELEASE"]);
});

test("yang sudah tampil tetap dibawa; yang dicatat RoCodes/Den atau sudah diarsip tidak", () => {
  const lama = [{ code: "TETAP", reward: "5 Spins", sources: ["a", "b"], sourceUrls: {} }, { code: "UPDATE1", sources: ["a", "b"] }];
  const calon = [{ code: "ARSIP1", reward: null, sources: ["a", "b"], sourceUrls: {} }, { code: "UPDATE60PART4", reward: null, sources: ["a", "b"], sourceUrls: {} }];
  const k = kodeEditorialAktif({ calon, lama, primer: ["Update1", "Update60P4"], arsip: ["arsip1"] });
  assert.deepEqual(k.map((c) => [c.code, c.reward, c.check, c.editorial]), [["TETAP", "5 Spins", true, true]]);
});

test("kode editorial yang akhirnya dicatat RoCodes/Den dinilai sebagai temuan baru, tanpa kartu kembar", () => {
  const lama = { game: "g", code: "UPDATE1", source: "Beebom", sources: ["Beebom"], firstSeenAt: "2026-12-20T00:00:00Z", editorial: true, bulk: true, check: true };
  const now = "2026-12-21T00:00:00.000Z";
  const { active, archive } = mergeWithPrevious([{ game: "g", code: "Update1", source: "RoCodes.gg", sources: ["RoCodes.gg"] }], [], { active: [lama], archive: [] }, new Set(["g"]), now, { tenggangHilangMs: 7 * 864e5 });
  assert.deepEqual(active.map((c) => [c.code, c.firstSeenAt, c.bulk]), [["Update1", now, undefined]]);
  assert.equal(archive.length, 0);
});

test("daftar tangan: kunci = slug halaman, ID lengkap", () => {
  for (const [id, m] of Object.entries(ROBLOX_EDITORIAL)) {
    assert.equal(robloxSlug(id), id);
    assert.ok(m.name && Number.isInteger(m.universeId) && Number.isInteger(m.placeId), id);
  }
});

// ── Bot sungguhan ────────────────────────────────────────────────────────────
const WORKER = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ID = "shinobi-origins", { universeId: UID, placeId: PLACE } = ROBLOX_EDITORIAL[ID];
const JAM = 36e5, HARI = 24 * JAM;
const TIRUAN = `
import { readFileSync } from "node:fs";
const geser = Number(process.env.UJI_GESER), Asli = Date, jaringan = JSON.parse(readFileSync(process.env.UJI_JARINGAN, "utf8"));
globalThis.Date = class extends Asli { constructor(...a) { if (a.length) super(...a); else super(Asli.now() + geser); } static now() { return Asli.now() + geser; } };
globalThis.fetch = async (u) => {
  u = String(u);
  if (u.startsWith("https://games.roblox.com/v1/games?")) return Response.json({ data: u.split("=")[1].split(",").map((id) => ({ id: +id, name: "Game " + id, playing: 9000, rootPlaceId: jaringan.place[id] ?? null, visits: 1, description: "" })) });
  return u in jaringan.halaman ? new Response(jaringan.halaman[u]) : new Response("", { status: 404 });
};`;
/** Halaman RoCodes (payload Nuxt: array datar, nilai objek = indeks). */
const rocodes = (nama, uid, place, kode) => {
  const data = [{ codes: 1, universeId: 2, placeId: 3 }, { active: 4, expired: 5 }, uid, place, [], []];
  for (const [k, tgl] of kode) { data.push(k, tgl, { key: data.length, published: data.length + 1 }); data[4].push(data.length - 1); }
  return `<title>${nama} Codes | RoCodes</title><script id="__NUXT_DATA__" type="application/json">${JSON.stringify(data)}</script>`;
};

test("bot: game tanpa RoCodes/Den masuk, disaring, diambil alih RoCodes, dan sisanya diarsip sesudah 7 hari", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "kodegg-editorial-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const data = join(dir, "data");
  mkdirSync(data);
  cpSync(join(WORKER, "src"), join(dir, "src"), { recursive: true });
  cpSync(join(WORKER, "fetch-roblox.mjs"), join(dir, "fetch-roblox.mjs"));
  writeFileSync(join(dir, "package.json"), '{"type":"module"}');
  writeFileSync(join(dir, "tiruan.mjs"), TIRUAN);
  const now = new Date().toISOString();
  const biasa = (code) => ({ game: "contoh", gameName: "Contoh", source: "RoCodes.gg", sources: ["RoCodes.gg"], code, firstSeenAt: now, fetchedAt: now });
  writeFileSync(join(data, "roblox-codes.json"), JSON.stringify({ games: { contoh: { name: "Contoh", slug: "contoh", rocodesSlug: "contoh", universeId: 77, players: 9000, roAt: 1 } }, active: [biasa("LAMA1"), biasa("LAMA2")], archive: [] }));

  const E = { beebom: "https://beebom.com/shinobi-origins-codes/", igeeks: "https://www.igeeksblog.com/shinobi-origins-codes/", ro: `https://rocodes.gg/codes/${ID}` };
  const halaman = {
    [E.beebom]: beebom([["UPDATE1", "100 Spins"], ["SHINOBI", "2x Luck"], ["TUTUP", "5 Spins"], ["CUMABEEBOM", "x"]]),
    [E.igeeks]: igeeks([["SHINOBI", "2x Luck Boost"], ["UPDATE1", "100 Spins"], ["TUTUP", "5"], ["CHRISTMAS2026", "500 Spins"]]),
    "https://beebom.com/fisch-codes/": beebom([["IKAN1", "x"], ["IKAN2", "x"]]),
    "https://techwiser.com/roblox-fisch-codes/": beebom([["IKAN1", "x"], ["IKAN2", "x"]]),
    "https://rocodes.gg/sitemap-codes.xml": "<url><loc>https://rocodes.gg/codes/contoh</loc><lastmod>2026-12-01</lastmod></url>",
    "https://rocodes.gg/codes/contoh": rocodes("Contoh", 77, 7, [["LAMA1", null], ["LAMA2", null]]),
    "https://beebom.com/contoh-codes/": beebom([["LAMA1", "x"], ["LAMA2", "x"], ["DUASITUS", "Gems"], ["SATUSITUS", "x"], ["DIBANTAH", "x"]]),
    "https://techwiser.com/roblox-contoh-codes/": beebom([["LAMA1", "x"], ["LAMA2", "x"], ["DUASITUS", "Gems"]], ["DIBANTAH"]),
    "https://gamerant.com/contoh-codes/": beebom([["LAMA1", "x"], ["LAMA2", "x"], ["DIBANTAH", "x"]]),
  };
  const jalan = async (geser) => {
    writeFileSync(join(dir, "jaringan.json"), JSON.stringify({ halaman, place: { [UID]: PLACE, 77: 7 } }));
    const r = spawnSync(process.execPath, ["--import", "./tiruan.mjs", "fetch-roblox.mjs"], { cwd: dir, encoding: "utf8", env: { PATH: process.env.PATH, TZ: "UTC", ROBLOX_JEDA_MS: "0", UJI_GESER: String(geser), UJI_JARINGAN: join(dir, "jaringan.json"), CROSSCHECK_MIN: "1", CROSS_INTERVAL_H: "1" } });
    assert.equal(r.status, 0, r.stdout.slice(-3000) + r.stderr);
    const d = await bacaRoblox(data, {});
    const milik = (arr, g = ID) => Object.fromEntries(arr.filter((c) => c.game === g).map((c) => [c.code, c]));
    return { d, g: d.games[ID], aktif: milik(d.active), arsip: milik(d.archive), contoh: milik(d.active, "contoh"), baru: JSON.parse(readFileSync(join(data, "new-roblox-codes.json"), "utf8")), mati: () => JSON.parse(readFileSync(join(data, "slug-404.json"), "utf8")) };
  };

  // 1. Game masuk katalog; hanya kode yang disepakati dua situs, semuanya CEK DULU tanpa BARU & notifikasi.
  let r = await jalan(0);
  assert.deepEqual(Object.keys(r.aktif), ["UPDATE1", "SHINOBI", "TUTUP"]);
  for (const c of Object.values(r.aktif)) assert.deepEqual([c.check, c.verified, c.bulk, c.date ?? null, c.sources], [true, false, true, null, ["Beebom", "iGeeksBlog"]]);
  assert.equal(r.aktif.SHINOBI.reward, "2x Luck", "hadiah situs pertama, apa adanya");
  assert.equal(r.aktif.UPDATE1.sourceUrls.Beebom, E.beebom);
  assert.deepEqual([r.g.name, r.g.slug, r.g.universeId, r.g.placeId, r.g.players, r.g.howTo.length], ["Shinobi Origins", ID, UID, PLACE, 9000, 2]);
  // Tanpa notifikasi (`codes`). Halaman barunya tetap dikabarkan ke IndexNow lewat bulkGames; game lama tidak.
  assert.deepEqual([r.baru.codes, r.baru.bulkGames], [[], [{ game: ID, count: 3, fresh: [] }]]);
  assert.deepEqual(Object.keys(r.d.games).sort(), ["contoh", ID], "game yang tak didaftarkan tangan tak masuk dari situs editorial saja");
  assert.deepEqual(r.mati().filter((m) => m.game === ID), [], "belum terbit bukan slug mati");
  // Aturan yang sama untuk game biasa: dua situs yang mengenal gamenya, tanpa bantahan situs mana pun.
  assert.deepEqual(Object.keys(r.contoh), ["LAMA1", "LAMA2", "DUASITUS"]);
  assert.deepEqual([r.contoh.DUASITUS.check, r.contoh.DUASITUS.editorial, r.contoh.LAMA1.check], [true, true, undefined]);
  const awal = r.aktif.SHINOBI;

  // 2. Halaman RoCodes bernama sama tapi milik game lain diabaikan; TUTUP dinyatakan expired satu situs → arsip.
  halaman[E.ro] = rocodes("Shinobi Origins", 999, 9, [["PALSU", null]]);
  halaman[E.beebom] = beebom([["SHINOBI", "2x Luck"], ["UPDATE1", "100 Spins"]], ["TUTUP"]);
  r = await jalan(25 * JAM);
  assert.deepEqual(Object.keys(r.aktif).sort(), ["SHINOBI", "UPDATE1"]);
  assert.equal(r.arsip.TUTUP.expiredBy, "editorial");
  assert.equal(r.g.universeId, UID);
  assert.deepEqual([r.aktif.SHINOBI.checkAt, r.aktif.SHINOBI.firstSeenAt], [awal.checkAt, awal.firstSeenAt], "jam ragunya tak diulang");

  // 3. RoCodes menerbitkan halaman yang benar: kodenya diambil alih, sisanya tetap CEK DULU, tanpa notifikasi katalog.
  halaman[E.ro] = rocodes("Shinobi Origins", UID, PLACE, [["Update1", new Date().toISOString()], ["ROCODES1", new Date().toISOString()]]);
  r = await jalan(5 * HARI);
  assert.deepEqual(Object.keys(r.aktif).sort(), ["ROCODES1", "SHINOBI", "Update1"]);
  assert.deepEqual([r.aktif.Update1.editorial, r.aktif.Update1.check, r.aktif.SHINOBI.check], [undefined, undefined, true]);
  assert.deepEqual(r.baru.codes, []);

  // 4. Lewat 7 hari dan RoCodes tak pernah mencatatnya → arsip, dan tak hidup lagi walau dua situs masih memajangnya.
  r = await jalan(7 * HARI + 2 * JAM);
  assert.deepEqual([r.aktif.SHINOBI, r.arsip.SHINOBI.expiredBy], [undefined, "cek-mandek"]);
  r = await jalan(8 * HARI);
  assert.equal(r.aktif.SHINOBI, undefined);
});
