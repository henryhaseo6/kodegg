// Pembaca situs resmi game (src/situs-resmi.mjs) dan sambungannya ke ringkasan & alarm.
import { test } from "node:test";
import assert from "node:assert/strict";
import { SITUS, bacaPatch, bacaSitus, bedaWiki, faktaHagame, faktaUtuh, faktaWiki, idSitus, isiElemen } from "../src/situs-resmi.mjs";
import { gabungTemuan, rencanaBasi } from "../src/catatan-basi.mjs";
import { kodeNyasar, pilihCalon, waktuId } from "../src/update-resmi.mjs";
import { rencanaAlarm, situsGagal } from "../src/alarm-beku.mjs";

const NOW = Date.parse("2026-12-20T09:00:00Z"), JAM = 36e5;
const patch = (v, tgl, li) => `<div class="update" id="v${v}"><header class="uhead"><h2 class="ver"><a href="/patch-notes/${v}">PERANG <span>${v}</span></a></h2><time datetime="${tgl}">X</time></header><section><h3>WEAPONS</h3><h4>GV&#39;12</h4><p class="modes"><span>CTF</span><span>TDM</span></p><ul>${li.map((x) => `<li>${x}</li>`).join("")}</ul></section></div>`;
const hal = (isi) => `<html><nav><a href="/wiki">Menu 999</a></nav><main class="x">${isi}</main></html>`;
const senjata = (daftar) => hal(`<table class="wt"><thead><tr><th>Gun</th><th>Damage</th><th>Time to kill</th><th>Level</th><th>Scrap</th></tr></thead><tbody>${daftar.map(([n, t, l, s]) => `<tr><th><a href="#"><img>${n}</a></th><td>50</td><td data-v="1">${t} s</td><td>${l}</td><td>${s}</td></tr>`).join("")}</tbody></table>`);
const peta = (mode) => hal(`<h1>Saltpan</h1><table><thead><tr><th>Mode</th><th>Goal</th></tr></thead><tbody>${mode.map(([a, b]) => `<tr><th><a>${a}</a></th><td>${b}</td></tr>`).join("")}</tbody></table>`);
const tank = (lv, v) => hal(`<h1>Tank</h1><dl><div><dt>Cost</dt><dd>20,000 Scrap or 1,999 Robux</dd></div><div><dt>Top speed</dt><dd>21</dd></div></dl><article class="opt"><header><b>AP Sabot</b><small>Tank level ${lv} · 4,000 Scrap</small></header><ul><li><span>Punch</span><i><b style="width:3%"></b></i></li><li><span>Vs Vehicles</span><b>${v}%</b></li></ul></article>`);
const wiki = (o = {}) => ({ "/wiki/weapons": senjata(o.senjata ?? [["BT-762", "0.27", 20, "1,400"], ["SO-2", "0.40", 16, "900"]]), "/wiki/maps/saltpan": peta(o.mode ?? [["Domination", "Hold A, B and C"]]), "/wiki/vehicles/tank": tank(o.lv ?? 11, o.v ?? 150) });
const POIN = [
  { no: "angka1.1", bagian: "Kill tercepat", teks: "Assault Rifle: BT-762, 0,27 detik (level 20, 1.400 Scrap)." },
  { no: "angka2.1", bagian: "Harga", teks: "Shotgun: SO-2 level 16 (900)." },
  { no: "angka3.1", bagian: "Kendaraan", teks: "Tank: 20.000 Scrap, kecepatan 21. AP Sabot di level 11 memberi 150%." },
];

test("patch: versi, tanggal, tautan, dan teks per baris; menu halaman tak ikut", () => {
  const r = bacaPatch(hal(`<p>ALL</p>${patch("0.6", "2026-12-20", ["Less recoil &amp; more range.", "20 rounds."])}${patch("0.5", "2026-12-13", ["A"])}`));
  assert.deepEqual(r.map((x) => [x.versi, x.tanggal, x.url]), [["0.6", "2026-12-20", "/patch-notes/0.6"], ["0.5", "2026-12-13", "/patch-notes/0.5"]]);
  assert.equal(r[0].teks, "PERANG 0.6 (2026-12-20)\nWEAPONS\nGV'12\nModes: CTF, TDM\n- Less recoil & more range.\n- 20 rounds.");
  assert.deepEqual(bacaPatch("<html>Coming soon</html>"), []);
});

test("wiki: tabel senjata, map, dan upgrade kendaraan terbaca; harga Robux & bar gambar dilewati", () => {
  const f = faktaWiki(wiki());
  assert.deepEqual(f.Senjata["BT-762"], { "Time to kill": "0.27 s", Level: "20", Scrap: "1,400" });
  assert.deepEqual(f.Map.Saltpan, { Domination: "Hold A, B and C" });
  assert.deepEqual(f.Kendaraan, { Tank: { Cost: "20,000 Scrap", "Top speed": "21" }, "Tank / AP Sabot": { syarat: "Tank level 11 · 4,000 Scrap", "Vs Vehicles": "150%" } });
  assert.equal(faktaUtuh(f, null), true);
  assert.equal(faktaUtuh({ ...f, Map: undefined }, f), false, "satu bagian hilang = halamannya berubah bentuk");
});

test("beda wiki: angka yang berubah, senjata & mode baru; yang tak menyangkut catatan diam", () => {
  const a = faktaWiki(wiki());
  assert.deepEqual(bedaWiki(a, a, POIN), []);
  const b = faktaWiki(wiki({ senjata: [["BT-762", "0.30", 20, "1,400"], ["SO-2", "0.40", 16, "900"], ["HR-30", "0.20", 32, "2,100"]], mode: [["Domination", "Hold A, B and C"], ["Gun Game", "A new gun every kill"]], v: 140 }));
  assert.deepEqual(bedaWiki(a, b, POIN), [
    { no: "wiki:Senjata", bagian: "Senjata", jenis: "berubah", rincian: ["BT-762, Time to kill: 0.27 s jadi 0.30 s", "HR-30: baru (Time to kill 0.20 s, Level 32, Scrap 2,100)"], catatan: ["Kill tercepat"] },
    { no: "wiki:Map", bagian: "Map", jenis: "berubah", rincian: ["Saltpan, Gun Game: baru (A new gun every kill)"], catatan: [] },
    { no: "wiki:Kendaraan", bagian: "Kendaraan", jenis: "berubah", rincian: ["Tank / AP Sabot, Vs Vehicles: 150% jadi 140%"], catatan: ["Kendaraan"] },
  ]);
  // Upgrade yang tak ditulis di catatan, dan angka yang sudah dibetulkan di catatan lebih dulu.
  assert.deepEqual(bedaWiki(a, faktaWiki(wiki({ v: 140 })), POIN.slice(0, 2)), []);
  assert.deepEqual(bedaWiki(a, faktaWiki(wiki({ senjata: [["BT-762", "0.31", 20, "1,400"], ["SO-2", "0.40", 16, "900"]] })), [{ ...POIN[0], teks: "BT-762, 0,31 detik (level 20, 1.400 Scrap)." }]), []);
  const hapus = bedaWiki(a, faktaWiki(wiki({ senjata: [["BT-762", "0.27", 20, "1,400"]] })), POIN);
  assert.deepEqual(hapus.map((x) => x.rincian), [["SO-2: dihapus dari wiki"]]);
});

const UJI = { uji: { platform: "roblox", nama: "uji.gg", asal: "https://uji.gg", patch: "/patch-notes", peta: "/sitemap.xml", wiki: /^\/wiki\//, fakta: faktaWiki } };
const palsu = (halaman, catat = []) => async (u) => { const p = new URL(u).pathname; catat.push(p); return p in halaman ? { ok: true, status: 200, text: async () => halaman[p] } : { ok: false, status: 404, text: async () => "" }; };
const situsUji = (o = {}) => { const w = wiki(o); return { "/patch-notes": hal((o.patch ?? [["0.5", "2026-12-13"]]).map(([v, t]) => patch(v, t, ["A"])).join("")), "/sitemap.xml": Object.keys(w).map((p) => `<loc>https://uji.gg${p}</loc>`).join(""), ...w }; };
const catatan = { uji: { diperbarui: "2026-12-19T08:00:00Z", update: [{ url: "https://uji.gg/patch-notes/0.4" }] } };
const opsi = (halaman, o = {}) => ({ situs: UJI, catatan, poinCatatan: () => POIN, now: NOW, jeda: 0, ambil: palsu(halaman, o.catat), ...o });

test("situs berpatch: patch baru memakai waktu ditemukan, wiki dibaca lagi, perubahannya jadi temuan", async () => {
  const satu = await bacaSitus(null, opsi(situsUji({ patch: [["0.5", "2026-12-19"], ["0.4", "2026-12-06"]] })));
  assert.deepEqual(satu.pesan.map(({ p }) => [p.url, p.waktu]), [["https://uji.gg/patch-notes/0.5", "2026-12-19T12:00:00.000Z"]], "0.4 sudah ditulis tangan");
  assert.equal(satu.temuan.length, 0);
  // Sejam kemudian, tak ada yang baru: cukup satu halaman yang dibuka, ID pesannya tetap.
  const catat = [], dua = await bacaSitus(satu.keadaan, opsi(situsUji({ patch: [["0.5", "2026-12-19"], ["0.4", "2026-12-06"]], v: 140 }), { now: NOW + JAM, catat }));
  assert.deepEqual(catat, ["/patch-notes"]);
  assert.equal(dua.pesan[0].p.id, satu.pesan[0].p.id);
  const tiga = await bacaSitus(dua.keadaan, opsi(situsUji({ patch: [["0.6", "2026-12-20"], ["0.5", "2026-12-19"], ["0.4", "2026-12-06"]], v: 140 }), { now: NOW + 2 * JAM }));
  assert.equal(tiga.pesan[0].p.waktu, new Date(NOW + 2 * JAM).toISOString());
  assert.ok(Math.abs(waktuId(tiga.pesan[0].p.id) - (NOW + 2 * JAM)) < 2000, "ID menyimpan waktunya, dipakai untuk memangkas catatan sudah-dibaca");
  assert.deepEqual(tiga.temuan.map((t) => [t.game, t.situs, t.poin[0].rincian]), [["uji", "uji.gg", ["Tank / AP Sabot, Vs Vehicles: 150% jadi 140%"]]]);
  assert.deepEqual(pilihCalon(tiga.pesan.map(({ p, teks }) => ({ p, teks: teks.repeat(3) })), {}, NOW + 2 * JAM).map((x) => x.url), ["https://uji.gg/patch-notes/0.5", "https://uji.gg/patch-notes/0.6"]);
});

test("situs gagal atau berubah bentuk: keadaan lama utuh, dicoba lagi, lalu dilaporkan", async () => {
  const satu = await bacaSitus(null, opsi(situsUji()));
  const rusak = { ...situsUji(), "/wiki/weapons": hal("baru") };
  const dua = await bacaSitus(satu.keadaan, opsi(rusak, { now: NOW + 25 * JAM }));
  assert.deepEqual(dua.keadaan.uji.fakta, satu.keadaan.uji.fakta);
  assert.match(dua.keadaan.uji.galat, /tak lengkap/);
  const tiga = await bacaSitus(dua.keadaan, opsi({}, { now: NOW + 74 * JAM }));
  assert.equal(tiga.keadaan.uji.gagalSejak, dua.keadaan.uji.gagalSejak);
  assert.deepEqual(situsGagal(dua.keadaan, { now: NOW + 26 * JAM }), []);
  const g = situsGagal(tiga.keadaan, { now: NOW + 74 * JAM, nama: { uji: "Uji" } });
  assert.deepEqual(g.map((x) => [x.game, x.nama, x.jam]), [["situs-uji", "Uji", 49]]);
  const r = rencanaAlarm(g, null, { mention: "pemilik" });
  assert.equal(r.aksi, "buka");
  assert.match(r.body, /situs resmi game yang tak terbaca bot[\s\S]*\| Uji \|[\s\S]*HTTP 404/);
  assert.doesNotMatch(r.body, /Gagal ditarik|Kode tertahan/);
  assert.equal(rencanaAlarm(g, { body: r.body }, { mention: "pemilik" }).aksi, "diam");
  const pulih = await bacaSitus(tiga.keadaan, opsi(situsUji(), { now: NOW + 75 * JAM }));
  assert.equal(pulih.keadaan.uji.gagalSejak, undefined);
});

test("artikel bernomor: nomor yang terbit belakangan tetap ketemu, yang sudah diringkas tak dibuka lagi", async () => {
  const art = (t, jam, isi = "Maintenance dimulai sore ini untuk semua server.") => `<script id="__NEXT_DATA__" type="x">${JSON.stringify({ props: { pageProps: { pageData: t ? { id: 1, title: t, publish_time: NOW - jam * JAM, content_html: `<p>${isi}</p><ul><li>Satu</li></ul>` } : {} } } })}</script>`;
  const kosong = Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`/en/news/${670 + i}`, art(null)]));
  const o = (halaman, x = {}) => ({ situs: { nikki: SITUS.nikki }, now: NOW, jeda: 0, ambil: palsu({ ...kosong, ...halaman }, x.catat), ...x });
  const satu = await bacaSitus(null, o({ "/en/news/675": art("A", 5), "/en/news/677": art("C", 24 * 20) }));
  assert.deepEqual(satu.pesan.map((x) => x.teks), ["A\nMaintenance dimulai sore ini untuk semua server.\n- Satu"]);
  assert.deepEqual(satu.keadaan.nikki.nomor, { maks: 677, kosong: [676] });
  const belumWaktunya = await bacaSitus(satu.keadaan, o({}, { now: NOW + JAM, catat: [] }));
  assert.equal(belumWaktunya.pesan.length, 0);
  const catat = [], dua = await bacaSitus(satu.keadaan, o({ "/en/news/675": art("A", 5), "/en/news/676": art("B", 0) }, { now: NOW + 3 * JAM, catat, sudah: (id) => id === satu.pesan[0].p.id }));
  assert.deepEqual(dua.pesan.map((x) => x.p.url), ["https://infinitynikki.infoldgames.com/en/news/676"]);
  assert.ok(!catat.includes("/en/news/675"));
});

test("artikel dari daftar: isi elemen bersarang utuh, tanggal tanpa jam, kode baru jadi bahan alarm", async () => {
  assert.equal(isiElemen('<div class="a"><div>1</div>2</div><div>3</div>', /<div class="a">/), "<div>1</div>2");
  const daftar = '<a href="/en/article/news/gamenews/20261219/9.html">x</a><a href="/en/article/news/gamenews/20261101/8.html">x</a>';
  const isi = '<h1 class="abs articleTitle">Version 1.7 &amp; codes</h1><div class="articleContent"><div><p>Redeem code: NTEXMAS26</p></div><p>Maintenance ends soon.</p></div><footer>Menu</footer>';
  const catat = [];
  const r = await bacaSitus(null, { situs: { nte: SITUS.nte }, now: NOW, jeda: 0, ambil: palsu({ "/en/article/news/gamenews/index.html": daftar, "/en/article/news/gamebroad/index.html": "", "/en/article/news/gameevent/index.html": "", "/en/article/news/gamenews/20261219/9.html": isi }, catat) });
  assert.equal(r.pesan.length, 1, JSON.stringify(r.log));
  assert.equal(r.pesan[0].teks, "Version 1.7 & codes\nRedeem code: NTEXMAS26\nMaintenance ends soon.");
  assert.ok(!catat.includes("/en/article/news/gamenews/20261101/8.html"), "artikel tua tak dibuka");
  // Fitur baru NTE ditulis di ujung catatan update-nya (1.6: 13.897 huruf), jadi tak boleh terpotong di 9.000.
  const [{ p }] = r.pesan, panjang = pilihCalon([{ p, teks: `${"Patch notes. ".repeat(1000)}Max number of team slots raised to 15.` }], {}, NOW);
  assert.match(panjang[0].teks, /team slots raised to 15\.$/);
  const n = kodeNyasar(r.pesan.map((x) => x.p), new Map(), { now: Date.parse(r.pesan[0].p.waktu) });
  assert.deepEqual(n.map((x) => [x.situs, x.server, x.ragu[0].code, x.ragu[0].alasan]), [[true, "nte.perfectworld.com", "NTEXMAS26", "tertulis di artikel situs resmi, belum ada di daftar kode kita"]]);
  assert.deepEqual(kodeNyasar(r.pesan.map((x) => x.p), new Map([["nte", new Map([["ntexmas26", "aktif"]])]]), { now: NOW }), []);
});

test("email catatan: perubahan wiki ditulis per bagian, sekali saja, dan hilang sesudah catatan diperbarui", () => {
  const t = { id: idSitus("uji:wiki:1", "2026-12-20T09:00:00Z"), game: "uji", waktu: "2026-12-20T09:00:00Z", url: "https://uji.gg/wiki", situs: "uji.gg", poin: [{ no: "wiki:Senjata", bagian: "Senjata", jenis: "berubah", rincian: Array.from({ length: 30 }, (_, i) => `G-${i}, Level: 1 jadi 2`), catatan: ["Harga"] }] };
  const game = { uji: { nama: "Uji", diperbarui: "2026-12-19T08:00:00Z" } };
  const [r] = rencanaBasi(gabungTemuan([], [t], catatan, NOW), [], game);
  assert.equal(r.aksi, "buka");
  assert.match(r.body, /### Senjata\n- \*\*Yang berubah di situs resmi\*\* \(\[uji\.gg\]\(https:\/\/uji\.gg\/wiki\), 2026-12-20 09:00 UTC\):\n {2}- G-0, Level: 1 jadi 2/);
  assert.match(r.body, /dan 5 lagi\n- \*\*Bagian catatan yang kena:\*\* Harga/);
  assert.deepEqual(rencanaBasi([t], [{ state: "open", number: 1, created_at: "2026-12-20T09:01:00Z", body: r.body }], game), []);
  assert.deepEqual(gabungTemuan([t], [], { uji: { diperbarui: "2026-12-20T10:00:00Z" } }, NOW + 2 * JAM), []);
});

test("Native Southerner: harga rakit & data benih; benih di luar catatan diam, artikel baru memicu baca wiki", async () => {
  const T = (kolom, baris) => hal(`<table><thead><tr>${kolom.map((k) => `<th class="r"><button type="button">${k}</button></th>`).join("")}</tr></thead><tbody data-ln-rows>${baris.map((b) => `<tr>${b.map((x, i) => (i ? `<td class="r num">${x}</td>` : `<th scope="row"><a href="#"><img src="x">${x}</a></th>`)).join("")}</tr>`).join("")}</tbody></table>`);
  const rakit = (h) => T(["Rafts", "Price <small>฿</small>", "Rebirth", "Veg plots"], [["Lv1", "Free", "—", "2"], ["Lv2", h, "—", "4"]]);
  const benih = (a, b) => T(["Plants &amp; seeds", "Seed price", "First harvest"], [["Pennywort", "฿1,000", a], ["Galangal", b, "25 min"]]);
  const poin = [{ no: "a", bagian: "Rakit", teks: "Lv2: ฿25,000. 2 keramba dan 4 petak kebun." }, { no: "b", bagian: "Benih", teks: "Pennywort: Benih ฿1,000, hasil ฿720 per jam." }];
  const f = faktaHagame({ a: rakit("25,000"), b: benih("12 min", "฿180") });
  assert.deepEqual(f.Rakit, { Lv1: { "Price ฿": "Free", Rebirth: "—", "Veg plots": "2" }, Lv2: { "Price ฿": "25,000", Rebirth: "—", "Veg plots": "4" } });
  assert.deepEqual(bedaWiki(f, faktaHagame({ a: rakit("30,000"), b: benih("10 min", "฿200") }), poin).map((x) => [x.bagian, x.rincian]), [["Rakit", ["Lv2, Price ฿: 25,000 jadi 30,000"]], ["Benih", ["Pennywort, First harvest: 12 min jadi 10 min"]]]);
  const s = { situs: { "native-southerner": SITUS["native-southerner"] }, catatan: { "native-southerner": { diperbarui: "2026-12-18T00:00:00Z", update: [] } }, poinCatatan: () => poin, jeda: 0 };
  const H = (daftar, h) => ({ "/id/updates/": daftar.map((d) => `<a href="/id/updates/${d}/">x</a>`).join(""), "/id/updates/2026-12-20-baru/": '<h1>Update 20 Des</h1><div class="prose"><h2>Rakit</h2><ul><li>Harga Lv2 naik</li></ul></div>', "/en/wiki/rafts/": rakit(h), "/en/wiki/plants/": benih("12 min", "฿180") });
  const satu = await bacaSitus(null, { ...s, now: NOW, ambil: palsu(H(["2026-11-26-update"], "25,000")) });
  assert.deepEqual([satu.pesan.length, satu.temuan.length], [0, 0]);
  const dua = await bacaSitus(satu.keadaan, { ...s, now: NOW + 3 * JAM, ambil: palsu(H(["2026-12-20-baru", "2026-11-26-update"], "30,000")) });
  assert.equal(dua.pesan[0].teks, "Update 20 Des\nRakit\n- Harga Lv2 naik");
  assert.deepEqual(dua.temuan.map((t) => [t.url, t.poin[0].rincian]), [["https://ns.hagame.gg/en/wiki/rafts/", ["Lv2, Price ฿: 25,000 jadi 30,000"]]]);
  // Bacaan dari bentuk halaman yang lama diganti tanpa dilaporkan sebagai perubahan.
  const lama = structuredClone(satu.keadaan); delete lama["native-southerner"].bentuk; lama["native-southerner"].faktaPada = "2026-12-01T00:00:00Z";
  const tiga = await bacaSitus(lama, { ...s, now: NOW + 3 * JAM, ambil: palsu(H(["2026-11-26-update"], "30,000")) });
  assert.deepEqual([tiga.temuan.length, tiga.keadaan["native-southerner"].bentuk, tiga.keadaan["native-southerner"].fakta.Rakit.Lv2["Price ฿"]], [0, 2, "30,000"]);
});

test("Wuthering Waves: waktu UTC+8, lomba & cerita dilewati, artikel sebelum catatan ditulis tak dibuka, tautannya ke halaman resmi", async () => {
  const J = "/akiwebsite/website2.0/json/G152/en", now = Date.parse("2027-01-14T03:00:00Z");
  const art = (articleId, startTime, articleTitle) => ({ articleId, startTime, articleTitle, articleContent: "<div>" });
  const menu = JSON.stringify([art(758, "2024-05-23 10:00:00", "Convene Details"), art(6037, "2026-12-22 10:00:00", "Patch Notes for Version 4.0"), art(6201, "2027-01-13 11:00:00", "[Version 4.0 Featured Resonator/Weapon Convene: Phase II]"), art(6202, "2027-01-13 12:00:00", "Resonator Review | Lucielle"), art(6203, "2027-01-13 20:00:00", "Wuthering Waves Fan Creation Event Winners Reveal"), art(6204, "2027-01-13 21:00:00", 'Wuthering Waves Version Preview | Version 4.1 "X" Scheduled for Release on February 2nd (UTC+8)')]);
  const isi = (articleTitle, articleContent) => JSON.stringify({ articleTitle, articleContent }), catat = [], panjang = "Lucielle ".repeat(1400);
  const jawab = { [`${J}/ArticleMenu.json`]: menu, [`${J}/article/6201.json`]: isi("Phase II", `<div><p>5-Star Resonator: Lucielle &amp; Mornye</p><p>${panjang}</p></div>`), [`${J}/article/6204.json`]: isi('Version Preview | Version 4.1 "X" Scheduled for Release on February 2nd (UTC+8)', '<p><img src="a.jpg"></p>') };
  const r = await bacaSitus({ wuwa: { terbit: {}, dibaca: "2027-01-13T00:00:00Z" } }, { situs: { wuwa: SITUS.wuwa }, now, jeda: 0, ambil: palsu(jawab, catat) });
  assert.equal(r.keadaan.wuwa.galat, undefined);
  assert.deepEqual(catat.filter((x) => x.includes("/article/")).map((x) => x.split("/").at(-1)).sort(), ["6201.json", "6204.json"]);
  assert.deepEqual(r.pesan.map(({ p }) => [p.waktu, p.url]).sort(), [["2027-01-13T03:00:00.000Z", "https://wutheringwaves.kurogames.com/en/main/news/detail/6201"], ["2027-01-13T13:00:00.000Z", "https://wutheringwaves.kurogames.com/en/main/news/detail/6204"]]);
  const calon = pilihCalon(r.pesan, {}, now);
  assert.equal(calon[0].teks.slice(0, 48), "Phase II\n5-Star Resonator: Lucielle & Mornye\nLuc");
  assert.ok(calon[0].teks.length > 12_000, "patch notes panjang tak dipotong di 9.000 huruf");
  assert.match(calon[1].teks, /Version 4\.1 "X" Scheduled for Release on February 2nd/, "artikel yang cuma gambar memakai judulnya");
  // Artikel yang lebih tua dari `mulai` diingat, tapi tak dibuka walau baru sehari.
  const buka = [];
  const awal = await bacaSitus(null, { situs: { wuwa: SITUS.wuwa }, now: Date.parse("2026-12-22T18:00:00Z"), jeda: 0, ambil: palsu({ [`${J}/ArticleMenu.json`]: JSON.stringify([art(6037, "2026-12-22 10:00:00", "Patch Notes for Version 4.0")]) }, buka) });
  assert.deepEqual([awal.pesan.length, buka.length, awal.keadaan.wuwa.terbit], [0, 1, { 6037: "2026-12-22T02:00:00.000Z" }]);
});
