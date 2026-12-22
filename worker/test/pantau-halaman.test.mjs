// Halaman di luar Discord yang dipantau (src/pantau-halaman.mjs): wiki, Fandom, Google Docs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { bacaHalaman, barisBaru, bedaFandom, dokumenCatatan, masihTunda, pantauGagal, poinHalaman, sidikBaris } from "../src/pantau-halaman.mjs";
import { SITUS, bacaSitus } from "../src/situs-resmi.mjs";
import { pilihCalon } from "../src/update-resmi.mjs";
import { rencanaBasi } from "../src/catatan-basi.mjs";
import { rencanaAlarm, situsGagal } from "../src/alarm-beku.mjs";
import { usulkan } from "../src/panduan-usul.mjs";
import { isiIssue } from "../panduan.mjs";
import { poinPanduan, terapkanUbah } from "../../site/src/lib/panduan-ubah.mjs";

const NOW = Date.parse("2026-12-22T09:00:00Z"), JAM = 36e5;
const palsu = (halaman, catat = []) => async (u) => { catat.push(u); return u in halaman ? { ok: true, status: 200, text: async () => halaman[u] } : { ok: false, status: 404, text: async () => "" }; };
const A = "https://uji.wiki";
const WIKI = { uji: { game: "uji", platform: "mobile", bentuk: "peta", nama: "uji.wiki", asal: A, peta: "/peta.xml", halaman: /^\/(hero|event)\/([a-z0-9-]+)$/, jenis: { hero: "Hero", event: "Event" }, isi: (h) => /<main>([\s\S]*)<\/main>/.exec(h)?.[1] ?? "" } };
const situs = (hal) => ({ [`${A}/peta.xml`]: `<sitemapindex><sitemap><loc>${A}/1.xml</loc></sitemap><sitemap><loc>https://lain.com/2.xml</loc></sitemap></sitemapindex>`, [`${A}/1.xml`]: Object.entries(hal).map(([p, [m]]) => `<url><loc>${A}${p}</loc><lastmod>${m}</lastmod></url>`).join("") + `<url><loc>${A}/blog/x</loc></url>`, ...Object.fromEntries(Object.entries(hal).map(([p, [, isi]]) => [A + p, `<nav>Menu</nav><main>${isi.map((l) => `<p>${l}</p>`).join("")}</main>`])) });
const ISI = ["Bear Hunt", "Lasts 30 minutes", "Costs 25 Stamina", "Two Traps", "Rally time 5 minutes"];

test("baris baru: cuma yang berubah, dengan baris di atasnya sebagai konteks; spasi dan huruf besar diabaikan", () => {
  const b = sidikBaris(ISI.join("\n"));
  assert.deepEqual(barisBaru("BEAR  HUNT\nLasts 30 minutes\nCosts 30 Stamina\n---\nTwo Traps\nRally time 5 minutes", b), ["[Lasts 30 minutes]", "Costs 30 Stamina"]);
  assert.deepEqual(barisBaru(ISI.toReversed().join("\n"), b), [], "urutan yang berpindah bukan perubahan");
  assert.ok(!/[g-z ]/.test(b), "yang disimpan cuma sidik");
});

test("wiki berpeta: bacaan pertama patokan, sesudahnya cuma halaman yang tanggalnya berubah yang dibuka", async () => {
  const hal = { "/event/bear-hunt": ["1", ISI], "/hero/molly": ["1", ["Molly", "Epic"]] };
  const satu = await bacaHalaman(null, { sumber: WIKI, now: NOW, jeda: 0, ambil: palsu(situs(hal)) });
  assert.deepEqual([satu.pesan, satu.temuan, satu.log], [[], [], []]);
  assert.doesNotMatch(JSON.stringify(satu.sumber), /Stamina/);
  const catat = [];
  await bacaHalaman(satu, { sumber: WIKI, now: NOW + JAM, jeda: 0, ambil: palsu(situs(hal), catat) });
  assert.deepEqual(catat, [], "sejam kemudian tak ada yang diminta");
  hal["/event/bear-hunt"] = ["2", ISI.with(2, "Costs 30 Stamina")];
  hal["/event/snow-ball"] = ["2", ["Snow Ball", "Baru"]];
  const dua = await bacaHalaman(satu, { sumber: WIKI, now: NOW + 24 * JAM, jeda: 0, ambil: palsu(situs(hal), catat) });
  assert.deepEqual(catat, [`${A}/peta.xml`, `${A}/1.xml`, `${A}/event/bear-hunt`, `${A}/event/snow-ball`]);
  assert.equal(dua.pesan.length, 1);
  assert.deepEqual([dua.pesan[0].p.url, dua.pesan[0].p.halaman], [`${A}/event/bear-hunt`, { sumber: "uji.wiki", judul: "Bear Hunt" }]);
  assert.match(dua.pesan[0].teks, /\n\[Lasts 30 minutes\]\nCosts 30 Stamina$/);
  assert.deepEqual(dua.temuan.map((t) => [t.url, t.poin[0].rincian]), [[`${A}/event/snow-ball`, ["Event Snow Ball"]]]);
  const tiga = await bacaHalaman(dua, { sumber: WIKI, now: NOW + 48 * JAM, jeda: 0, ambil: palsu(situs(hal)) });
  assert.deepEqual([tiga.pesan.length, tiga.temuan.length], [0, 0], "perubahan yang sama tak dilaporkan dua kali");
});

test("antrean dicicil, yang berubah didahulukan", async () => {
  const hal = Object.fromEntries(Array.from({ length: 5 }, (_, i) => [`/hero/h${i}`, ["1", [`Hero ${i}`, "Epic"]]]));
  const satu = await bacaHalaman(null, { sumber: WIKI, now: NOW, jeda: 0, perRun: 2, ambil: palsu(situs(hal)) });
  assert.match(satu.log[0], /3 halaman menunggu/);
  hal["/hero/h1"] = ["2", ["Hero 1", "Legendary"]];
  const dua = await bacaHalaman(satu, { sumber: WIKI, now: NOW + 24 * JAM, jeda: 0, perRun: 1, ambil: palsu(situs(hal)) });
  assert.equal(dua.pesan[0].p.halaman.judul, "H1");
});

test("halaman kosong, menyusut, atau peta terpotong bukan perubahan isi", async () => {
  const hal = { "/event/bear-hunt": ["1", ISI], "/hero/molly": ["1", ["Molly", "Epic"]] };
  const satu = await bacaHalaman(null, { sumber: WIKI, now: NOW, jeda: 0, ambil: palsu(situs(hal)) });
  const o = (h, jam, dulu = satu) => bacaHalaman(dulu, { sumber: WIKI, now: NOW + jam * JAM, jeda: 0, ambil: palsu(h) });
  const kosong = await o(situs({ ...hal, "/event/bear-hunt": ["2", []] }), 24);
  assert.match(kosong.sumber.uji.galat, /tak terbaca/);
  assert.equal(kosong.sumber.uji.hal["/event/bear-hunt"].b, satu.sumber.uji.hal["/event/bear-hunt"].b);
  const potong = await o(situs({ "/hero/molly": hal["/hero/molly"] }), 24);
  assert.match(potong.sumber.uji.galat, /1 dari 2 halaman/);
  assert.equal(Object.keys(potong.sumber.uji.hal).length, 2);
  // Menyusut: ditahan satu run, lalu dipercaya kalau masih sependek itu.
  const pendek = situs({ ...hal, "/event/bear-hunt": ["2", ["Bear Hunt", "Closed forever"]] });
  const a = await o(pendek, 24), b = await o(pendek, 25, a);
  assert.deepEqual([a.pesan.length, b.pesan.length], [0, 1]);
  const pulih = await o(situs(hal), 49, kosong);
  assert.equal(pulih.sumber.uji.gagalSejak, undefined);
});

const DOK = "https://docs.google.com/document/d/";
const CATATAN = { uji: { diperbarui: "2026-12-21T00:00:00Z", update: [{ url: `${DOK}UPDATEUPDATEUPDATEUPDATE/edit` }], angka: [{ judul: { id: "Biaya", en: "Costs" }, ket: { id: "a", en: "a" }, baris: [{ nama: "Stage 3", id: "Butuh 39B.", en: "Needs 39B." }] }], panduan: { daftar: [{ nama: "Rocket Guide", url: `${DOK}AAAAAAAAAAAAAAAAAAAAAAAA/edit`, oleh: "x" }] }, tautan: `${DOK}e/BBBBBBBBBBBBBBBBBBBBBBBB/pub` } };

test("dokumen diambil dari tautan di catatan, lalu dibandingkan per baris", async () => {
  const d = dokumenCatatan(CATATAN);
  assert.deepEqual(Object.values(d).map((x) => [x.judul, x.baca]).sort(), [["Dokumen developer", `${DOK}e/BBBBBBBBBBBBBBBBBBBBBBBB/pub`], ["Rocket Guide", `${DOK}AAAAAAAAAAAAAAAAAAAAAAAA/export?format=txt`]]);
  const h = (n) => ({ [`${DOK}AAAAAAAAAAAAAAAAAAAAAAAA/export?format=txt`]: `\uFEFFRocket\nStage 2 - 58B\nStage 3 - ${n}\nStage 4 - 77B`, [`${DOK}e/BBBBBBBBBBBBBBBBBBBBBBBB/pub`]: `<style>.x{}</style><div id="contents"><p>Rates</p><p>Easy = 5</p></div><footer>Report abuse</footer>` });
  const satu = await bacaHalaman(null, { sumber: d, now: NOW, jeda: 0, ambil: palsu(h("39B")) });
  assert.equal(satu.pesan.length, 0);
  const dua = await bacaHalaman(satu, { sumber: d, now: NOW + 24 * JAM, jeda: 0, ambil: palsu(h("45B")) });
  assert.equal(dua.pesan.length, 1);
  assert.match(dua.pesan[0].teks, /^Dokumen "Rocket Guide"[\s\S]*\[Stage 2 - 58B\]\nStage 3 - 45B$/);
  const [c] = pilihCalon(dua.pesan, {}, NOW + 24 * JAM);
  assert.equal(c.halaman.judul, "Rocket Guide", "tanda sumbernya ikut sampai ke usulan");
  // Dokumen yang ditutup: galatnya masuk alarm, dokumen lain tetap terbaca.
  const tiga = await bacaHalaman(dua, { sumber: d, now: NOW + 48 * JAM, jeda: 0, ambil: palsu({ [`${DOK}AAAAAAAAAAAAAAAAAAAAAAAA/export?format=txt`]: h("45B")[`${DOK}AAAAAAAAAAAAAAAAAAAAAAAA/export?format=txt`] }) });
  const gagal = pantauGagal(tiga.sumber, { uji: "Uji" }), g = situsGagal(gagal, { now: NOW + 121 * JAM, minJam: 72, nama: Object.fromEntries(Object.entries(gagal).map(([k, s]) => [k, s.nama])) });
  assert.deepEqual(g.map((x) => [x.nama, x.jam]), [["Uji (Google Docs)", 73]]);
  assert.match(rencanaAlarm(g, null, {}).body, /Uji \(Google Docs\)[\s\S]*HTTP 404/);
});

test("Fandom: beda antarversi jadi teks polos, halaman baru jadi temuan", async () => {
  const beda = '<tr><td class="diff-context diff-side-added"><div>|damage=3,205</div></td></tr><tr><td class="diff-deletedline"><div>|island=Desert</div></td><td class="diff-addedline diff-side-added"><div>|island=[[Snow Peaks|<ins>Snow</ins> Peaks]]</div></td></tr>';
  assert.deepEqual(bedaFandom(beda), ["[damage=3,205]", "island=Snow Peaks"]);
  const S = { bo: { game: "uji", platform: "roblox", bentuk: "fandom", nama: "uji.fandom.com", asal: "https://uji.fandom.com" } }, minta = [];
  const ambil = async (u) => { const q = new URL(u).searchParams; minta.push(q); return { ok: true, status: 200, text: async () => JSON.stringify(q.get("action") === "compare" ? { compare: { "*": beda } } : { query: { recentchanges: [{ type: "edit", title: "Bero", revid: 9, old_revid: 7 }, { type: "edit", title: "Bero", revid: 7, old_revid: 4 }, { type: "new", title: "Ice Cave", revid: 3, old_revid: 0 }] } }) }; };
  const satu = await bacaHalaman(null, { sumber: S, now: NOW, jeda: 0, ambil });
  assert.equal(minta.length, 0, "bacaan pertama cuma mencatat waktunya");
  const dua = await bacaHalaman(satu, { sumber: S, now: NOW + 24 * JAM, jeda: 0, ambil });
  assert.deepEqual([minta[0].get("rcend"), minta[1].get("fromrev"), minta[1].get("torev")], [new Date(NOW).toISOString(), "4", "9"]);
  assert.deepEqual([dua.pesan.map((x) => x.p.url), dua.temuan[0].poin[0].rincian], [["https://uji.fandom.com/wiki/Bero"], ["Ice Cave"]]);
});

test("yang belum sempat dibandingkan disimpan untuk run berikutnya", () => {
  const p = { id: "1", game: "uji", waktu: new Date(NOW).toISOString() }, x = [{ p, teks: "t" }], o = { catatan: CATATAN, now: NOW + JAM };
  assert.equal(masihTunda(x, o).length, 1);
  assert.equal(masihTunda(x, { ...o, basi: { 1: "s" } }).length, 1, "alarm sudah, usulan Panduan belum");
  assert.equal(masihTunda(x, { ...o, basi: { 1: "s" }, panduan: { 1: "s" } }).length, 0);
  assert.equal(masihTunda(x, { ...o, now: NOW + 8 * 24 * JAM }).length, 0);
  assert.equal(masihTunda(x, { ...o, catatan: { uji: { ...CATATAN.uji, diperbarui: "2026-12-23T00:00:00Z" } } }).length, 0);
});

test("usulan dari wiki atau dokumen selalu menunggu disetujui, dan tak mengaku kata developer", async () => {
  const teks = "Stage 3 now costs 45B instead of 39B.", dasar = { id: "1", waktu: new Date(NOW).toISOString(), url: `${DOK}A`, teks, sidik: "s" };
  const jawab = { hasil: [{ id: "1", usul: [{ no: poinPanduan(CATATAN.uji).find((p) => p.nama).no, jenis: "berubah", nama_baru: "", baru_id: "Butuh 45B.", baru_en: "Needs 45B.", kutipan: teks, alasan: "Biayanya naik." }] }] };
  const client = { messages: { create: async () => ({ stop_reason: "end_turn", usage: {}, content: [{ type: "text", text: JSON.stringify(jawab) }] }) } };
  const jalan = (pesan) => usulkan(client, { model: "m", game: "uji", nama: "Uji", catatan: CATATAN.uji, pesan: [pesan] });
  const dev = await jalan(dasar), dok = await jalan({ ...dasar, halaman: { sumber: "Google Docs", judul: "Rocket Guide" } });
  assert.deepEqual([dev.usul[0]?.status, dok.usul[0]?.status], ["tayang", "menunggu"], JSON.stringify([dev, dok.ditolak]));
  const { body } = isiIssue(dok.usul.map((u) => ({ ...u, id: "x" })), { nama: "Uji" });
  assert.match(body, /"Rocket Guide" di Google Docs berubah/);
  assert.doesNotMatch(body, /Kata developer|mengumumkan/);
  const [baris] = terapkanUbah(CATATAN.uji, [{ ...dok.usul[0], id: "x", status: "tayang" }]).angka[0].baris;
  assert.deepEqual([baris.en, baris.ubah.halaman], ["Needs 45B.", true]);
});

test("email catatan menyebut wikinya, bukan developernya", () => {
  const t = (x) => ({ id: "9", game: "uji", waktu: "2026-12-22T09:00:00Z", url: `${A}/event/bear-hunt`, ...x });
  const game = { uji: { nama: "Uji", diperbarui: "2026-12-21T00:00:00Z" } };
  const [r] = rencanaBasi([t({ halaman: { sumber: "uji.wiki", judul: "Bear Hunt" }, poin: [{ no: "angka1.1", bagian: "Bear Hunt", jenis: "berubah", teks: "25 Stamina", kutipan: "Costs 30 Stamina", alasan: "Biayanya naik." }] })], [], game);
  assert.match(r.body, /Ada halaman di luar Discord yang berubah[\s\S]*Tertulis di "Bear Hunt" \(uji\.wiki, bukan pengumuman developer\)/);
  assert.doesNotMatch(r.body, /Kata developer/);
  const [b] = rencanaBasi([t({ situs: "uji.wiki", poin: [{ no: "halaman:baru", bagian: "Halaman baru", jenis: "tambahan", rincian: ["Event Snow Ball"], catatan: [] }] })], [], game);
  assert.match(b.body, /Yang baru di wikinya[\s\S]*Event Snow Ball/);
});

test("skill hero ikut dibandingkan waktu halaman heronya berubah", () => {
  const c = { hero: { generasi: [{ gen: 1, hero: [{ nama: "Wu Ming", skill: [["Shadow", [["", "Attack", "+15%"]]]] }] }] } };
  assert.match(poinHalaman(c, "Wu Ming")[0].teks, /^Wu Ming: Shadow: .*15%/);
  assert.deepEqual([poinHalaman(c, "Molly"), poinHalaman({}, "Molly")], [[], []]);
});

test("Adopt Me: artikel baru memakai waktu ditemukan; artikel lama dan yang kosong dilewati", async () => {
  const art = (judul, tgl) => `<main><article><h1>${judul}</h1><div>Post by <b>Tim</b> Published:<!-- --> ${tgl}</div><noscript><img alt="gambar"></noscript><p>The Bakery opens this week with a new pet and more rewards.</p></article></main>`;
  const hal = (d) => ({ "https://www.playadopt.me/news": d.map((x) => `<a href="/news/${x}">x</a>`).join(""), "https://www.playadopt.me/news/baru": art("Frosting", "Tue, Dec 22, 2026"), "https://www.playadopt.me/news/tua": art("Tua", "Fri, Oct 02, 2026"), "https://www.playadopt.me/news/kosong": "<html></html>" });
  const o = { situs: { adoptme: SITUS.adoptme }, catatan: {}, jeda: 0 };
  const satu = await bacaSitus(null, { ...o, now: NOW, ambil: palsu(hal(["awal"])) });
  assert.equal(satu.pesan.length, 0, "yang sudah ada waktu mulai memantau dianggap lama");
  const dua = await bacaSitus(satu.keadaan, { ...o, now: NOW + 6 * JAM, ambil: palsu(hal(["baru", "tua", "kosong", "awal"])) });
  assert.equal(dua.keadaan.adoptme.gagalSejak, undefined, JSON.stringify(dua.log));
  assert.deepEqual(dua.pesan.map((x) => [x.p.url, x.p.waktu]), [["https://www.playadopt.me/news/baru", new Date(NOW + 6 * JAM).toISOString()]]);
  assert.match(dua.pesan[0].teks, /^Frosting\n[\s\S]*The Bakery opens/);
  assert.doesNotMatch(dua.pesan[0].teks, /gambar/);
});
