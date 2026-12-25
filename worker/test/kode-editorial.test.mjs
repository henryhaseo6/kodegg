// Kode yang hanya ada di situs editorial (src/kode-editorial.mjs) & game ramai tanpa RoCodes/Den
// (src/calon-ramai.mjs, src/sources/beebom.mjs): aturan murninya, lalu bot sungguhan dijalankan di folder sementara dengan jaringan & jam tiruan.
import test from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { bacaKetat, calonEditorial, kodeEditorialAktif, langkahEditorial } from "../src/kode-editorial.mjs";
import { calonRamai, kodeDeskripsi, menyebutKode } from "../src/calon-ramai.mjs";
import { cocokkanArtikel } from "../src/sources/beebom.mjs";
import { rapikanNama, slugNama } from "../src/nama-roblox.mjs";
import { mergeWithPrevious } from "../src/archive.mjs";
import { bacaRoblox } from "../src/roblox-store.mjs";

const beebom = (aktif, mati = []) => `<h1>Game Codes (December 2026)</h1><ul><li><strong>JUDUL1</strong></li></ul>
  <h2 class="wp" id="h-all-new-codes">All New Game Codes</h2><ul>${aktif.map(([k, h]) => `<li><strong>${k}</strong>: ${h} (<mark class="x"><strong>NEW</strong></mark>) <button type="button" data-copy-text="${k}">Copy</button></li>`).join("")}</ul>
  <h3>Expired Game Codes</h3><ul>${mati.map((k) => `<li>${k}</li>`).join("")}</ul>
  <h2>How to Redeem Game Codes</h2><ol><li><strong>Launch</strong> the game</li><li>Click the Shop button</li><li>Enter a code and click Redeem</li></ol><h2>Lain</h2><ul><li>bukan langkah</li></ul>`;
const igeeks = (aktif, mati = []) => `<a href="#a">Active Game codes</a><h2 class="wp">Active Game codes</h2><ul>${aktif.map(([k, h]) => `<li class="game-code-item"><span class="c"><strong>${k}:</strong> ${h}</span><button data-game-code="${k}"><svg></svg></button></li>`).join("")}</ul>
  <h2 class="wp">Expired Game codes</h2><ul>${mati.map((k) => `<li><strong>${k}:</strong> x</li>`).join("")}</ul>
  <h2>How to get more Game codes</h2><ul><li><strong>Check the developer’s Roblox page: </strong>news</li><li><strong>Launch</strong></li></ul>`;

test("baca ketat: hanya <li> bertebal di bawah judul daftar kode, hadiah bersih", () => {
  const b = bacaKetat(beebom([["UPDATE1", "100 Spins &amp; 2x Luck"], ["SHINOBI", "2x Luck"]], ["OLDCODE"]));
  assert.deepEqual(b.aktif, [{ code: "UPDATE1", reward: "100 Spins & 2x Luck" }, { code: "SHINOBI", reward: "2x Luck" }]);
  assert.deepEqual(b.mati, ["OLDCODE"]);
  const i = bacaKetat(igeeks([["RELEASE", "35 Spins"]], ["BASI1"]));
  assert.deepEqual(i, { aktif: [{ code: "RELEASE", reward: "35 Spins" }], mati: ["BASI1"] });
  for (const nama of ["Find The Anomaly", "What a Game", "Old School More"]) {
    const h = beebom([["CHRISTMAS", "750 coins"]], ["UPDATE1"]).replaceAll("Game Codes", `${nama} Codes`);
    assert.deepEqual([bacaKetat(h).aktif.length, bacaKetat(h).mati], [1, ["UPDATE1"]], `nama game "${nama}" bukan judul FAQ`);
  }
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

test("game tanpa RoCodes/Den: Beebom saja cukup, tapi yang tak dicatatnya atau dibantah situs lain tidak", () => {
  const c = calonEditorial([situs("Beebom", ["A111", "B222"], ["C333"]), situs("lain", ["A111", "D444"], ["B222"])], [], { utama: "Beebom" });
  assert.deepEqual(c.map((x) => [x.code, x.sources]), [["A111", ["Beebom", "lain"]]]);
  assert.deepEqual(calonEditorial([situs("lain", ["A111"]), situs("lain2", ["A111"])], [], { utama: "Beebom" }), [], "tanpa artikel Beebom tak ada bukti gamenya sama");
});

test("tanda NEW: hanya dipercaya di artikel yang diperbarui ≤7 hari", () => {
  const h = (tgl) => `<script>{"dateModified":"${tgl}"}</script>${beebom([["XMAS2026", "5 Gems"]]).replace("</ul>\n  <h3>", "<li><strong>LAMA1</strong>: 3 Gems</li></ul>\n  <h3>")}`;
  const now = Date.parse("2026-12-25T12:00:00Z"), tanda = (x) => bacaKetat(x, now).aktif.map((c) => [c.code, c.baru]);
  assert.deepEqual(tanda(h("2026-12-24T03:00:00+05:30")), [["XMAS2026", true], ["LAMA1", undefined]]);
  assert.deepEqual(tanda(h("2026-12-17T00:00:00Z")), [["XMAS2026", undefined], ["LAMA1", undefined]], "artikelnya sudah lama tak disentuh");
  assert.deepEqual(tanda(beebom([["XMAS2026", "5 Gems"]])), [["XMAS2026", undefined]], "tanggalnya tak terbaca");
  assert.deepEqual(bacaKetat(h("2026-12-24T00:00:00Z"), now).aktif[0].reward, "5 Gems", "tandanya tak ikut jadi hadiah");
});

test("satu situs saja: cukup untuk kode bertanda NEW di Beebom pada game yang terbukti sama", () => {
  const satu = (name, aktif, mati = []) => ({ ...situs(name, ["KENAL1", "KENAL2"], mati), aktif: [...situs(name, ["KENAL1", "KENAL2"]).aktif, ...aktif] });
  const baru = (code) => ({ code, reward: null, baru: true }), kenal = ["KENAL1", "KENAL2"];
  const ambil = (s, k = kenal) => calonEditorial(s, k).map((c) => c.code);
  assert.deepEqual(ambil([satu("Beebom", [baru("XMAS2026"), { code: "TANPATANDA", reward: null }])]), ["XMAS2026"]);
  assert.deepEqual(calonEditorial([satu("Beebom", [baru("XMAS2026")])], kenal)[0].sources, ["Beebom"]);
  assert.deepEqual(ambil([satu("Techwiser", [baru("XMAS2026")])]), [], "tanda NEW situs lain belum pernah diukur");
  assert.deepEqual(ambil([satu("Beebom", [baru("XMAS2026")]), situs("Techwiser", [], ["xmas2026"])]), [], "dibantah satu situs");
  assert.deepEqual(ambil([satu("Beebom", ["new", "Codes", "SHOP", "redeem"].map(baru))]), [], "kata halaman bukan kode");
  assert.deepEqual(ambil([satu("Beebom", [baru("XMAS2026")])], ["LAIN1", "LAIN2"]), [], "game lain bernama sama");
  assert.deepEqual(ambil([satu("Beebom", [baru("XMAS2026")])], ["KENAL1"]), [], "satu kode yang sama belum membuktikan gamenya");
  assert.deepEqual(ambil([satu("Beebom", [baru("XMAS2026")])], []), [], "game tanpa kode yang kita kenal");
});

test("kode yang juga ditulis developer: tanpa CEK DULU", () => {
  const [a, b] = kodeEditorialAktif({ calon: [{ code: "PRESENT", sources: ["Beebom"] }, { code: "WINTER1", sources: ["Beebom"] }], resmi: ["present"] });
  assert.deepEqual([a.check, a.resmi, b.check, b.resmi], [undefined, true, true, undefined]);
});

test("kode situs editorial belum dianggap dikenal: pengumuman resminya tetap memicu deploy cepat", async (t) => {
  const { kodeKita, kodeResmiBaru } = await import("../baca-discord.mjs");
  const dir = mkdtempSync(join(tmpdir(), "kodegg-kenal-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(join(dir, "roblox-codes.json"), JSON.stringify({ games: { g: { name: "G" } }, active: [{ game: "g", code: "XMAS2026", editorial: true, check: true, sources: ["Beebom"] }, { game: "g", code: "LAMA1", sources: ["RoCodes.gg"] }], archive: [] }));
  const kita = await kodeKita(dir);
  assert.deepEqual([...kita.get("g").keys()], ["lama1"]);
  assert.deepEqual(kodeResmiBaru([{ game: "g", kode: [{ code: "XMAS2026" }, { code: "LAMA1" }] }], kita), ["g:XMAS2026"]);
});

test("langkah redeem diambil dari bagiannya saja", () => {
  assert.deepEqual(langkahEditorial(beebom([["A111", "x"]])), ["Launch the game", "Click the Shop button", "Enter a code and click Redeem"]);
  assert.deepEqual(langkahEditorial("<h2>How to Redeem X Codes</h2><ol><li>Click the &lsquo;I've got a code' button.</li></ol>"), ["Click the “I’ve got a code” button."]);
  assert.deepEqual(langkahEditorial("<p>x</p>"), []);
});

test("nama game: hiasan developer dibuang, huruf beraksen & apostrof tak merusak slug", () => {
  assert.equal(rapikanNama(" Chop a Tree and Grow an Egg [🎄]"), "Chop a Tree and Grow an Egg");
  assert.equal(rapikanNama("[⚡NEW!] Operation Z-Day"), "Operation Z-Day");
  assert.deepEqual(["🎴RENPŌ [Alpha]", "Grow Wings!", "For Glory (Ragdoll Gladiators)", "Dandy's World", "คนใต้"].map(slugNama), ["renpo", "grow-wings", "for-glory", "dandys-world", ""]);
});

test("calon ramai: di atas ambang, belum di katalog, slug tak bentrok", () => {
  const top = [["Besar [UPD]", 1, 9000], ["Kecil", 2, 1999], ["Sudah Ada", 3, 5000], ["Kembar", 4, 3000], ["KEMBAR!", 5, 2500], ["Slug Kita", 6, 4000], ["Lebih Besar", 7, 10000]].map(([name, universeId, players]) => ({ name, universeId, players }));
  const r = calonRamai(top, { uidAda: new Set([3]), idAda: new Set(["slug-kita"]) });
  assert.deepEqual(r.calon.map((c) => [c.id, c.uid, c.name]), [["lebih-besar", 7, "Lebih Besar"], ["besar", 1, "Besar"]]);
  assert.deepEqual(r.dilewati.map((c) => c.uid), [4, 5, 6]);
});

test("artikel Beebom hanya dipakai bila terbukti milik game itu", () => {
  const now = Date.parse("2026-12-21T00:00:00Z");
  const a = (slug, judul, terbit = "2026-12-10T00:00:00", ubah = "2026-12-20T00:00:00") => ({ slug, link: `https://beebom.com/${slug}/`, title: { rendered: judul }, date_gmt: terbit, modified_gmt: ubah });
  const cocok = (id, dibuat, ...art) => [...cocokkanArtikel([{ id, dibuat }], art, now).values()].map((x) => [x.url, x.nama]);
  assert.deepEqual(cocok("renpo", "2026-08-15", a("renpo-codes", "Roblox Renpo Codes (December 2026)")), [["https://beebom.com/renpo-codes/", "Renpo"]]);
  assert.equal(cocok("forsaken", "2024-07-28", a("roblox-forsaken-codes", "Roblox Forsaken Codes")).length, 1, "alamat berawalan roblox-");
  assert.deepEqual(cocok("brainrot", "2026-01-01", a("brainrot-codes", "Brainrot Royale Codes (December 2026)")), [], "judulnya game lain");
  assert.deepEqual(cocok("link-start", "2026-12-15", a("link-start-codes", "Link Start Codes")), [], "artikelnya lebih tua dari gamenya");
  assert.deepEqual(cocok("link-start", null, a("link-start-codes", "Link Start Codes")), [], "tanggal buat tak diketahui");
  assert.deepEqual(cocok("link-start", "2026-01-01", a("link-start-codes", "Link Start Codes", "2026-02-01T00:00:00", "2026-10-01T00:00:00")), [], "tak diperbarui > 60 hari");
});

test("deskripsi: yang menyebut kode saja yang dibaca AI, dan kodenya harus masih tertulis", () => {
  assert.deepEqual(["Use Code: \"Launch\"", "NEW CODES!", "kode: AAA", "decode the vault", "", null].map(menyebutKode), [true, true, true, false, false, false]);
  assert.deepEqual(kodeDeskripsi({ kode: [{ kode: "PRESENT" }, { kode: "LAMA" }] }, 'Use code "PRESENT" now'), ["PRESENT"]);
  assert.deepEqual(kodeDeskripsi(undefined, "x"), []);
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

// ── Bot sungguhan ────────────────────────────────────────────────────────────
const WORKER = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ID = "ninja-tiruan", UID = 101, PLACE = 1010; // game fiktif: Shinobi Origins sendiri sudah punya kode resmi (riwayat-shinobi.mjs)
const JAM = 36e5, HARI = 24 * JAM;
const TIRUAN = `
import { readFileSync } from "node:fs";
const geser = Number(process.env.UJI_GESER), Asli = Date, j = JSON.parse(readFileSync("jaringan.json", "utf8"));
globalThis.Date = class extends Asli { constructor(...a) { if (a.length) super(...a); else super(Asli.now() + geser); } static now() { return Asli.now() + geser; } };
globalThis.fetch = async (u) => {
  u = String(u);
  if (u.startsWith("https://games.roblox.com/v1/games?")) return Response.json({ data: u.split("=")[1].split(",").filter((id) => j.game[id]).map((id) => ({ id: +id, name: j.game[id].name, playing: j.game[id].playing, rootPlaceId: +id * 10, visits: 1, created: "2026-11-01T00:00:00Z", description: j.game[id].desk ?? "" })) });
  if (u.includes("get-sort-content") && u.endsWith("top-playing-now")) return Response.json({ games: Object.entries(j.game).map(([id, g]) => ({ universeId: +id, name: g.name, playerCount: g.playing })) });
  if (u.startsWith("https://beebom.com/wp-json/")) { const s = new Set(u.split("&slug=")[1].split(",")); return Response.json(j.artikel.filter((a) => s.has(a.slug))); }
  console.log("[ambil] " + u);
  return u in j.halaman ? new Response(j.halaman[u]) : new Response("", { status: 404 });
};`;
/** Halaman RoCodes (payload Nuxt: array datar, nilai objek = indeks). */
const rocodes = (nama, uid, place, kode) => {
  const data = [{ codes: 1, universeId: 2, placeId: 3 }, { active: 4, expired: 5 }, uid, place, [], []];
  for (const [k, tgl] of kode) { data.push(k, tgl, { key: data.length, published: data.length + 1 }); data[4].push(data.length - 1); }
  return `<title>${nama} Codes | RoCodes</title><script id="__NUXT_DATA__" type="application/json">${JSON.stringify(data)}</script>`;
};

test("bot: game ramai tanpa RoCodes/Den masuk sendiri, disaring, diambil alih RoCodes, sisanya diarsip sesudah 7 hari", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "kodegg-editorial-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const data = join(dir, "data"), T0 = Date.now();
  mkdirSync(join(data, "roblox-deskripsi"), { recursive: true });
  cpSync(join(WORKER, "src"), join(dir, "src"), { recursive: true });
  cpSync(join(WORKER, "fetch-roblox.mjs"), join(dir, "fetch-roblox.mjs"));
  writeFileSync(join(dir, "package.json"), '{"type":"module"}');
  writeFileSync(join(dir, "tiruan.mjs"), TIRUAN);
  const now = new Date(T0).toISOString();
  const biasa = (code) => ({ game: "contoh", gameName: "Contoh", source: "RoCodes.gg", sources: ["RoCodes.gg"], code, firstSeenAt: now, fetchedAt: now });
  writeFileSync(join(data, "roblox-codes.json"), JSON.stringify({ games: { contoh: { name: "Contoh", slug: "contoh", rocodesSlug: "contoh", universeId: 77, players: 9000, roAt: 1 } }, active: [biasa("LAMA1"), biasa("LAMA2"), biasa("BaruHilang"), biasa("SamaPersis")], archive: [] }));

  const B = "https://beebom.com/ninja-tiruan-codes/", RO = `https://rocodes.gg/codes/${ID}`;
  const game = {
    77: { name: "Contoh", playing: 9000 },
    [UID]: { name: "Ninja Tiruan [UPDATE 1]", playing: 27000 },
    102: { name: "Build an Army", playing: 11000, desk: "Use code RELEASE for x2 luck! NEW CODE: PRESENT" }, // kodenya di deskripsi & Beebom
    103: { name: "Kosong Melulu", playing: 8000 }, // artikelnya ada, kodenya tidak
    104: { name: "Salah Orang", playing: 7000 }, // artikelnya membahas game lain
    105: { name: "Sepi", playing: 1500, desk: "code: SEPI1" },
  };
  const tulis = (ms) => new Date(ms).toISOString().slice(0, 19);
  const art = (slug, judul, ubah = T0 - HARI) => ({ slug, link: `https://beebom.com/${slug}/`, title: { rendered: judul }, date_gmt: "2026-12-01T00:00:00", modified_gmt: tulis(ubah) });
  let artikel = [art("ninja-tiruan-codes", "Ninja Tiruan Codes (December 2026)"), art("build-an-army-codes", "Build an Army Codes"), art("kosong-melulu-codes", "Kosong Melulu Codes"), art("salah-orang-codes", "Salah Orang 2 Codes")];
  const halaman = {
    [B]: beebom([["UPDATE1", "100 Spins"], ["SHINOBI", "2x Luck"], ["TUTUP", "5 Spins"], ["DIBANTAH", "x"], ["10KDC", "40 Spins"]]),
    "https://techwiser.com/roblox-ninja-tiruan-codes/": beebom([["SHINOBI", "x"], ["CUMATECHWISER", "x"]], ["DIBANTAH"]),
    "https://beebom.com/build-an-army-codes/": beebom([["PRESENT", "1 Gift"], ["ARMY1", "x"]]),
    "https://beebom.com/kosong-melulu-codes/": beebom([]),
    "https://beebom.com/salah-orang-codes/": beebom([["SALAH1", "x"]]),
    "https://rocodes.gg/sitemap-codes.xml": "<url><loc>https://rocodes.gg/codes/contoh</loc><lastmod>2026-12-01</lastmod></url>",
    "https://rocodes.gg/codes/contoh": rocodes("Contoh", 77, 7, [["LAMA1", null], ["LAMA2", null]]),
    "https://beebom.com/contoh-codes/": `<script>{"dateModified":"${new Date(T0 - HARI).toISOString()}"}</script>${beebom([["LAMA1", "3 Gems, 5x Luck"], ["LAMA2", "x"], ["DUASITUS", "Gems"], ["SATUSITUS", "x"], ["RAGU1", "x"], ["Shop", "x"], ["BARUHILANG", "x"], ["SamaPersis", "x"]])}`,
    "https://techwiser.com/roblox-contoh-codes/": beebom([["LAMA1", "x"], ["LAMA2", "x"], ["DUASITUS", "Gems"], ["CUMATECHWISER", "x"]], ["RAGU1"]),
    "https://www.pockettactics.com/contoh/codes": beebom([["LAMA1", "x"], ["LAMA2", "x"], ["RAGU1", "x"]]),
  };
  // Discord resmi: masa berlaku yang sudah lewat menang atas Beebom; yang masih berlaku menguatkannya.
  const dc = (code, jamLalu, endsAt = null) => ({ id: code, waktu: new Date(T0 - jamLalu * JAM).toISOString(), game: ID, platform: "roblox", server: "Ninja Tiruan #codes", cuplikan: code, kode: [{ code, reward: null, ...(endsAt ? { endsAt } : {}) }] });
  let pesan = [dc("10KDC", 72, new Date(T0 - 24 * JAM).toISOString())];
  const jalan = async (geser) => {
    writeFileSync(join(data, "discord-feed.json"), JSON.stringify({ pesan }));
    writeFileSync(join(dir, "jaringan.json"), JSON.stringify({ halaman, game, artikel }));
    const r = spawnSync(process.execPath, ["--import", "./tiruan.mjs", "fetch-roblox.mjs"], { cwd: dir, encoding: "utf8", env: { PATH: process.env.PATH, TZ: "UTC", ROBLOX_JEDA_MS: "0", UJI_GESER: String(geser), CROSSCHECK_MIN: "999999" } });
    assert.equal(r.status, 0, r.stdout.slice(-3000) + r.stderr);
    const d = await bacaRoblox(data, {}), baca = (f) => JSON.parse(readFileSync(join(data, f), "utf8"));
    const milik = (arr, g) => Object.fromEntries(arr.filter((c) => c.game === g).map((c) => [c.code, c]));
    return { d, g: d.games[ID], aktif: milik(d.active, ID), arsip: milik(d.archive, ID), army: milik(d.active, "build-an-army"), contoh: milik(d.active, "contoh"), baru: baca("new-roblox-codes.json"), mati: baca("slug-404.json"), desk: baca("roblox-deskripsi/terkini.json").game, ambil: (u) => r.stdout.includes(`[ambil] ${u}`) };
  };

  // 1. Yang punya kode masuk; kode Beebom CEK DULU, tanpa BARU & notifikasi.
  let r = await jalan(0);
  assert.deepEqual(Object.keys(r.d.games).sort(), ["build-an-army", "contoh", ID], "kosong, artikel game lain, dan yang di bawah ambang tak masuk");
  assert.deepEqual(Object.keys(r.aktif), ["UPDATE1", "SHINOBI", "TUTUP"], "yang dibantah Techwiser, tak ada di Beebom, atau sudah mati menurut Discord resmi tak tampil");
  for (const c of Object.values(r.aktif)) assert.deepEqual([c.check, c.verified, c.bulk, c.date ?? null, c.source], [true, false, true, null, "Beebom"]);
  assert.deepEqual([r.aktif.SHINOBI.sources, r.aktif.SHINOBI.reward, r.aktif.UPDATE1.sourceUrls.Beebom], [["Beebom", "Techwiser"], "2x Luck", B]);
  assert.deepEqual([r.g.name, r.g.slug, r.g.universeId, r.g.placeId, r.g.players, r.g.tanpaPrimer, r.g.howTo.length], ["Ninja Tiruan", ID, UID, PLACE, 27000, true, 3]);
  assert.deepEqual(r.baru.codes, [], "tanpa notifikasi");
  assert.deepEqual(r.baru.bulkGames.map((x) => x.game).sort(), ["build-an-army", ID], "halaman barunya tetap dikabarkan ke IndexNow");
  assert.deepEqual(r.mati.filter((m) => m.game === ID), [], "belum terbit bukan slug mati");
  // Deskripsi calon yang menyebut kode antre dibaca AI; yang tidak, tidak.
  assert.deepEqual([!!r.desk["build-an-army"], !!r.desk["salah-orang"], !!r.desk.sepi], [true, false, false]);
  // Game biasa: 2 situs, atau bertanda NEW di Beebom; tanpa bantahan situs mana pun.
  assert.deepEqual(Object.keys(r.contoh), ["LAMA1", "LAMA2", "DUASITUS", "SATUSITUS", "BaruHilang", "SamaPersis"]);
  // Yang baru hilang dari RoCodes tetap satu kartu milik RoCodes dalam masa tenggangnya, walau Beebom masih memajangnya.
  for (const k of ["BaruHilang", "SamaPersis"]) assert.deepEqual([r.contoh[k].source, r.contoh[k].editorial, !!r.contoh[k].hilangSejak, r.contoh[k].srcCheck], ["RoCodes.gg", undefined, true, true], k);
  assert.deepEqual([r.contoh.SATUSITUS.check, r.contoh.SATUSITUS.bulk, r.contoh.SATUSITUS.verified, r.contoh.SATUSITUS.sources], [true, true, false, ["Beebom"]]);
  assert.deepEqual([r.contoh.DUASITUS.check, r.contoh.DUASITUS.editorial, r.contoh.LAMA1.check], [true, true, undefined]);
  // Hadiah yang tak dirinci RoCodes diisi dari artikel yang sudah dibaca; yang artikelnya pun tak merinci tetap kosong.
  assert.deepEqual([r.contoh.LAMA1.reward, r.contoh.LAMA2.reward ?? null], ["3 Gems, 5x Luck", null]);
  const awal = r.aktif.SHINOBI;

  // 2. AI sudah membaca deskripsinya: kode yang developer tulis bebas CEK DULU. Halaman Beebom yang tak berubah tak ditarik lagi.
  writeFileSync(join(data, "roblox-deskripsi/kode-ai.json"), JSON.stringify({ v: 1, hasil: { "build-an-army": { sidik: "x", kode: [{ kode: "RELEASE" }, { kode: "PRESENT" }] }, "salah-orang": { sidik: "x", kode: [{ kode: "BUKAN" }] } } }));
  r = await jalan(JAM);
  assert.deepEqual([r.army.PRESENT.check, r.army.ARMY1.check], [undefined, true]);
  assert.equal(r.d.games["salah-orang"], undefined, "kode yang tak lagi tertulis di deskripsi tak memasukkan game");
  assert.deepEqual([r.ambil(B), r.ambil("https://beebom.com/kosong-melulu-codes/")], [false, false]);

  // 3. Halaman RoCodes bernama sama tapi milik game lain diabaikan; TUTUP dinyatakan expired → arsip.
  halaman[RO] = rocodes("Ninja Tiruan", 999, 9, [["PALSU", null]]);
  halaman[B] = beebom([["SHINOBI", "2x Luck"], ["UPDATE1", "100 Spins"]], ["TUTUP"]);
  artikel = artikel.map((a) => (a.link === B ? { ...a, modified_gmt: tulis(T0 + 20 * JAM) } : a));
  pesan = [...pesan, dc("SHINOBI", 1), dc("UPDATE1", 30, new Date(T0 + 24 * JAM).toISOString())];
  game[104].desk = "NEW CODE: BUKAN"; // developernya baru menulis kode → masuk dari deskripsi saja
  r = await jalan(25 * JAM);
  assert.deepEqual(Object.keys(r.aktif), ["SHINOBI"]);
  assert.deepEqual([r.arsip.TUTUP.expiredBy, r.arsip.UPDATE1.expiredBy, r.g.universeId], ["editorial", "editorial", UID], "masa berlaku resmi UPDATE1 lewat walau Beebom masih memajangnya");
  assert.deepEqual([r.aktif.SHINOBI.check, r.aktif.SHINOBI.firstSeenAt], [undefined, awal.firstSeenAt], "diumumkan di Discord resmi → tanpa CEK DULU");
  pesan = pesan.filter((p) => p.id === "10KDC"); // pengumumannya ditarik → ragu lagi
  assert.deepEqual([r.d.games["salah-orang"]?.universeId, r.d.active.filter((c) => c.game === "salah-orang").length], [104, 0], "artikel game lain tetap tak dipakai");
  assert.deepEqual(r.baru.bulkGames, [{ game: "salah-orang", count: 0, fresh: [] }]);

  // 4. RoCodes menerbitkan halaman yang benar: kodenya diambil alih, sisanya CEK DULU, tanpa notifikasi katalog.
  const baruRilis = new Date(T0 + 4 * HARI).toISOString();
  halaman[RO] = rocodes("Ninja Tiruan", UID, PLACE, [["Tutup", baruRilis], ["ROCODES1", baruRilis]]);
  r = await jalan(5 * HARI);
  assert.deepEqual(Object.keys(r.aktif).sort(), ["ROCODES1", "SHINOBI", "Tutup"]);
  assert.deepEqual([r.aktif.Tutup.editorial, r.aktif.Tutup.check, r.aktif.SHINOBI.check, r.g.tanpaPrimer], [undefined, undefined, true, undefined]);
  assert.deepEqual(r.baru.codes, []);

  // 5. Lewat 7 hari tanpa sumber lain → arsip, dan tak hidup lagi. Yang masih ditulis developer tetap aktif.
  r = await jalan(12 * HARI + 2 * JAM);
  assert.deepEqual([r.aktif.SHINOBI, r.arsip.SHINOBI.expiredBy], [undefined, "cek-mandek"]);
  r = await jalan(13 * HARI);
  assert.equal(r.aktif.SHINOBI, undefined);
  assert.deepEqual(Object.keys(r.army), ["PRESENT"]);
  assert.deepEqual(Object.keys(r.contoh), ["LAMA1", "LAMA2"], "kode satu situs di game biasa ikut diarsipkan, walau halamannya masih memajangnya");
});
