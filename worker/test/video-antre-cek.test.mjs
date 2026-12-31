// Antrean cek editor: video kode baru tak boleh terbit sebelum SETIAP kode yang tampil diputuskan.
import assert from "node:assert/strict";
import { test } from "node:test";
import { barisBatas, kutip, pembuatBukti } from "../video/bukti-kode.mjs";
import { UMUR_MS, kodeDitahan, kodeTampil, kunciGame, pilahIzin, segarkanMobile, segarkanRoblox, sidik, susunAntrean, terapkanPutusan, titipan, titipanPromo, titipanSemua } from "../video/antre-cek.mjs";
import { kodeSusulan } from "../video/kode-deskripsi.mjs";

const T = Date.parse("2026-12-25T12:00:00Z");
const k = (code, reward = "", x = {}) => ({ code, reward, ...x });
const kandidat = (x = {}) => {
  const baru = x.newCodes ?? [k("XMAS", "3x Luck")], tampil = x.displayCodes ?? [...baru, k("LAMA", "100 Gems")];
  return { platform: "ROBLOX", id: "ascendia-online", name: "Ascendia", slug: "ascendia-online", players: 5000, newCodes: baru, displayCodes: tampil, descCodes: tampil.slice(0, 8), activeCount: 5, allCodes: ["XMAS", "LAMA", "TUA"], ...x };
};
const G = "roblox:ascendia-online";
const izinDari = (c, putusan) => terapkanPutusan(null, susunAntrean([c], null, null, T), [{ game: kunciGame(c), ...putusan }], T).izin;

test("belum diperiksa → menunggu, juga kalau baru sebagian yang diperiksa", () => {
  const c = kandidat();
  assert.deepEqual(pilahIzin([c], null).tunggu, [c]);
  assert.deepEqual(pilahIzin([c], { game: {} }).tunggu, [c]);
  const sebagian = izinDari(c, { ok: ["XMAS"] });
  assert.equal(pilahIzin([c], sebagian).lolos.length, 0);
  assert.equal(pilahIzin([c], sebagian).tunggu.length, 1);
});

test("semua kode yang tampil disetujui → terbit apa adanya", () => {
  const c = kandidat(), r = pilahIzin([c], izinDari(c, { ok: "semua" }));
  assert.deepEqual(r, { lolos: [c], tunggu: [], batal: [] });
});

test("isi berubah sesudah disetujui → diperiksa lagi", () => {
  const c = kandidat(), izin = izinDari(c, { ok: "semua" });
  for (const ubah of [{ reward: "1x Luck" }, { endsAt: "2026-12-26T00:00:00Z" }, { kuota: true, kuotaJumlah: 500 }, { code: "Xmas" }]) {
    const baru = { ...k("XMAS", "3x Luck"), ...ubah };
    assert.equal(pilahIzin([kandidat({ newCodes: [baru] })], izin).tunggu.length, 1, JSON.stringify(ubah));
  }
  // Spasi, detik, dan catatan restart bukan perubahan isi.
  const sama = k("XMAS", " 3x  Luck ", { tungguRestart: "restart" });
  assert.equal(pilahIzin([kandidat({ newCodes: [sama] })], izin).lolos.length, 1);
  assert.equal(sidik(k("A", "x", { endsAt: "2026-12-26T00:00:10Z" })), sidik(k("A", "x", { endsAt: "2026-12-26T00:00:59.000Z" })));
});

test("izin satu game atau platform tak berlaku untuk yang lain", () => {
  const izin = izinDari(kandidat(), { ok: "semua" });
  assert.equal(pilahIzin([kandidat({ id: "lain" })], izin).tunggu.length, 1);
  assert.equal(pilahIzin([kandidat({ platform: "MOBILE" })], izin).tunggu.length, 1);
});

test("kode yang ditahan keluar dari kartu, deskripsi, jumlah, dan catatan sudah-divideokan", () => {
  const c = kandidat({ newCodes: [k("XMAS", "3x Luck"), k("SALAH", "?")] }), izin = izinDari(c, { ok: "semua", tahan: ["SALAH"] });
  const [x] = pilahIzin([{ ...c, allCodes: [...c.allCodes, "SALAH"] }], izin).lolos;
  assert.deepEqual([x.newCodes, x.displayCodes, x.descCodes].map((L) => L.map((n) => n.code)), [["XMAS"], ["XMAS", "LAMA"], ["XMAS", "LAMA"]]);
  assert.equal(x.activeCount, 4);
  assert.ok(!x.allCodes.includes("SALAH"));
});

test("semua kode baru ditahan → tak ada video; video semua-kode tetap terbit tanpa yang ditahan", () => {
  const c = kandidat(), izin = izinDari(c, { ok: ["LAMA"], tahan: ["XMAS"] });
  const r = pilahIzin([c], izin);
  assert.deepEqual([r.lolos.length, r.tunggu.length, r.batal.length], [0, 0, 1]);
  assert.equal(pilahIzin([kandidat({ allMode: true })], izin).lolos.length, 1);
  // Sisa kode barunya sudah pernah divideokan → sama saja tak ada video.
  const dua = kandidat({ newCodes: [k("XMAS", "3x Luck"), k("PERNAH")] });
  assert.equal(pilahIzin([dua], izinDari(dua, { ok: "semua", tahan: ["XMAS"] }), (_, nc) => nc.code !== "PERNAH").batal.length, 1);
});

test("kode yang ditahan bukan alasan membuat video semua-kode lagi", () => {
  // 30 Des 2026: UPDATE2 (Roll Knights to Fight) ditahan → tak pernah ditandai → gamenya terbit 14 kali dalam satu run.
  const posted = new Set(), sudah = (code) => posted.has(code), aktif = [k("KNIGHTS", "Wooden Chest"), k("UPDATE2", "1 Lucky Whee")];
  const susulan = (x = {}) => {
    const p = kodeSusulan({ aktif, sudah, pernahVideo: posted.size > 0, ...x });
    return p && kandidat({ newCodes: [], displayCodes: p.kode, allCodes: p.tandai, picu: p.picu, allMode: true, backlog: true });
  };
  const izin = izinDari(susulan(), { ok: "semua", tahan: ["UPDATE2"] });
  const [video] = pilahIzin([susulan()], izin).lolos;
  assert.deepEqual(video.displayCodes.map((n) => n.code), ["KNIGHTS"]);
  for (const code of video.allCodes) posted.add(code);
  assert.ok(susulan(), "UPDATE2 masih belum tertandai");
  assert.deepEqual([pilahIzin([susulan()], izin).lolos.length, pilahIzin([susulan()], izin).batal.length], [0, 1]);
  // Kode lain yang belum pernah divideokan, atau UPDATE2 yang datanya dibetulkan, tetap memicu.
  aktif[1] = k("UPDATE2", "1 Lucky Wheel");
  assert.equal(pilahIzin([susulan()], izin).tunggu.length, 1);
  // Impor game baru (tanpa `picu`): aturan yang sama, dibaca dari catatan sudah-divideokan.
  const impor = kandidat({ allMode: true }), izinImpor = izinDari(impor, { ok: ["LAMA"], tahan: ["XMAS"] });
  assert.equal(pilahIzin([impor], izinImpor, (_, nc) => nc.code === "XMAS").batal.length, 1);
});

test("kandidat tanpa kartu kode tak pernah dianggap sudah diperiksa", () => {
  assert.equal(pilahIzin([kandidat({ displayCodes: [], descCodes: [] })], null).lolos.length, 0);
});

test("antrean: memuat semua kode yang tampil, putusannya, dan jam masuk yang bertahan", () => {
  const c = kandidat({ descCodes: [k("XMAS", "3x Luck"), k("CUMADESKRIPSI")] });
  assert.deepEqual(kodeTampil(c).map((x) => x.code), ["XMAS", "LAMA", "CUMADESKRIPSI"]);
  const a = susunAntrean([c], null, null, T), izin = terapkanPutusan(null, a, [{ game: G, ok: ["XMAS"] }], T).izin;
  const b = susunAntrean([c], a, izin, T + 36e5);
  assert.equal(b.game[G].sejak, a.game[G].sejak);
  assert.deepEqual(b.game[G].kode.map((x) => [x.code, !!x.baru, x.putusan]), [["XMAS", true, "ok"], ["LAMA", false, undefined], ["CUMADESKRIPSI", false, undefined]]);
});

test("titipan: kode baru tetap terbawa sesudah lewat 48 jam, dibuang kalau basi atau terlalu lama", () => {
  const mobile = kandidat({ platform: "MOBILE", id: "nikke", newCodes: [k("HIDUP", "", { endsAt: "2026-12-30T00:00:00Z" }), k("BASI", "", { endsAt: "2026-12-26T00:00:00Z" })] });
  const a = susunAntrean([kandidat(), mobile, kandidat({ id: "susulan", backlog: true, allMode: true }), kandidat({ id: "besar", allMode: true })], null, null, T);
  const nanti = T + 60 * 36e5; // 60 jam kemudian
  assert.deepEqual(titipan(a, "ROBLOX", nanti).map(([id, L]) => [id, L.map((x) => x.code)]), [["ascendia-online", ["XMAS"]]]);
  assert.deepEqual(titipan(a, "MOBILE", nanti).map(([id, L]) => [id, L.map((x) => x.code)]), [["nikke", ["HIDUP"]]]);
  assert.deepEqual(titipanSemua(a, nanti), ["besar"]);
  assert.deepEqual([...titipan(a, "ROBLOX", T + UMUR_MS + 1), ...titipanSemua(a, T + UMUR_MS + 1)], []);
  assert.deepEqual(titipan(null, "ROBLOX"), []);
  // Penanda `titipan` cuma untuk run itu, tak ikut tersimpan lagi.
  const lagi = susunAntrean([kandidat({ newCodes: titipan(a, "ROBLOX", nanti)[0][1] })], a, null, nanti);
  assert.equal(lagi.game[G].titip[0].titipan, undefined);
});

test("titipan disamakan dengan data terkini, bukan data waktu masuk antrean", () => {
  assert.deepEqual(segarkanMobile([k("xmas", "lama"), k("MATI")], [k("XMAS", "baru"), k("LAIN")]), [k("XMAS", "baru")]);
  const hal = { cari: (c) => (c === "ADA" ? { nasib: "tampil" } : null) };
  const [ada, tiada, biasa] = segarkanRoblox([{ ...k("ADA", "lama", { endsAt: "2026-12-26" }), titipan: true }, { ...k("TIADA", "lama", { endsAt: "2026-12-26" }), titipan: true }, k("BARU", "x")], hal);
  assert.deepEqual(ada, k("ADA", ""));
  assert.deepEqual(tiada, k("TIADA", "lama", { endsAt: "2026-12-26" }));
  assert.deepEqual(biasa, k("BARU", "x"));
});

test("promo: kode yang menunggu tetap dikenali", () => {
  const p = kandidat({ id: "roblox-promo", isPromo: true, newCodes: [k("Promo1")] });
  assert.ok(titipanPromo(susunAntrean([p], null, null, T)).has("promo1"));
  assert.equal(titipanPromo(null).size, 0);
});

test("putusan: menolak game atau kode yang tak ada di antrean, dan putusan ganda", () => {
  const a = susunAntrean([kandidat()], null, null, T), coba = (p) => () => terapkanPutusan(null, a, [p], T);
  assert.throws(coba({ game: "roblox:lain", ok: "semua" }), /tidak ada di antrean/);
  assert.throws(coba({ game: G, ok: ["xmas"] }), /tidak ada di antrean/);
  assert.throws(coba({ game: G, ok: ["XMAS"], tahan: ["XMAS"] }), /sekaligus/);
  assert.throws(coba({ game: G, ok: "semua", tahan: ["TYPO"] }), /tidak ada di antrean/);
});

test("putusan bisa diubah, dan kode yang ditahan terbaca video rangkuman harian", () => {
  const c = kandidat(), a = susunAntrean([c], null, null, T);
  let { izin, hasil } = terapkanPutusan(null, a, [{ game: G, ok: "semua", tahan: ["XMAS"] }], T);
  assert.deepEqual(hasil, { ok: 1, tahan: 1 });
  assert.ok(kodeDitahan(izin).get(G).has("xmas"));
  izin = terapkanPutusan(izin, a, [{ game: G, ok: ["XMAS"] }], T).izin;
  assert.equal(kodeDitahan(izin).size, 0);
  assert.equal(pilahIzin([c], izin).lolos.length, 1);
});

test("bukti: kutipan pengumuman resmi game itu saja, kode sebagai kata utuh", () => {
  const p = (id, game, waktu, x = {}) => ({ id, game, platform: "roblox", waktu, channelAsal: "A #codes", url: `https://discord.com/${id}`, ...x });
  const bukti = pembuatBukti({
    feed: { pesan: [p("1", "ascendia-online", "2026-12-24"), p("2", "ascendia-online", "2026-12-25"), p("3", "lain", "2026-12-25"), p("4", "ascendia-online", "2026-12-25", { dihapus: true })] },
    teks: { 1: "Use code xmas for 3x Luck", 2: "XMAS2026 is another code", 3: "XMAS here too", 4: "XMAS deleted" },
    deskripsi: { "ascendia-online": { teks: "Code: XMAS!" } },
    roblox: [{ game: "ascendia-online", code: "XMAS", sources: ["Roblox Den"], reward: "Likely rewards: Luck" }],
  });
  const b = bukti("ROBLOX", "ascendia-online", "XMAS");
  assert.deepEqual(b.resmi.map((r) => r.teks), ["Use code xmas for 3x Luck", "Code: XMAS!"]);
  assert.deepEqual([b.sumber, b.hadiahSumber], [["Roblox Den"], "Likely rewards: Luck"]);
  assert.deepEqual(bukti("MOBILE", "ascendia-online", "XMAS"), { sumber: [], resmi: [] });
  assert.equal(kutip("a".repeat(900) + " KODE " + "b".repeat(900), "KODE", 10), "…aaaaaaaaa KODE bbbbbbbbb…");
  // Kode yang sudah diputuskan tak membawa bukti lagi.
  const c = kandidat({ kodeResmi: ["XMAS"] }), a = susunAntrean([c], null, izinDari(c, { ok: ["LAMA"] }), T, bukti);
  assert.deepEqual(a.game[G].kode.map((x) => [x.code, !!x.resmi, !!x.bukti]), [["XMAS", true, true], ["LAMA", false, false]]);
});

test("bukti: pengumuman yang dimasukkan manual ikut dikutip, tanpa menggandakan pesan feed", () => {
  const url = "https://discord.com/1";
  const bukti = pembuatBukti({
    feed: { pesan: [{ id: "1", game: "shinobi-origins", platform: "roblox", waktu: "2026-12-24", channelAsal: "S #codes", url, kode: [{ code: "XMAS" }] }] },
    teks: { 1: "Code XMAS: 5 Spins. Teks utuhnya." },
    manual: [
      { game: "shinobi-origins", platform: "roblox", waktu: "2026-12-24", server: "S #codes", url, teks: "XMAS ringkas", kode: [{ code: "XMAS" }] },
      { game: "shinobi-origins", platform: "roblox", waktu: "2026-12-20", server: "S #codes", url: "https://discord.com/2", teks: "SUZANOAWAITED\n+75 Spins", kode: [{ code: "SUZANOAWAITED" }] },
      { game: "shinobi-origins", platform: "roblox", waktu: "2026-12-21", server: "S #codes", url: "https://discord.com/3", teks: "", kode: [{ code: "GAMBAR", reward: "3 Spins" }] },
      { game: "shinobi-origins", platform: "roblox", waktu: "2026-12-22", server: "S #codes", url: "https://discord.com/4", teks: "OLD is expired", mati: true, kode: [{ code: "OLD" }] },
    ],
  });
  const r = (c) => bukti("ROBLOX", "shinobi-origins", c).resmi;
  assert.deepEqual(r("XMAS").map((x) => x.teks), ["Code XMAS: 5 Spins. Teks utuhnya."]);
  assert.deepEqual(r("SUZANOAWAITED").map((x) => [x.asal, x.teks, x.url]), [["S #codes (dimasukkan manual)", "SUZANOAWAITED\n+75 Spins", "https://discord.com/2"]]);
  assert.equal(r("GAMBAR")[0].teks, "GAMBAR — 3 Spins (dari gambar atau tempelan)");
  assert.match(r("OLD")[0].asal, /ditandai mati/);
});

test("bukti: batas waktu atau kuota di ujung pesan ikut dikutip, milik kode lain tidak", () => {
  const isi = `CODES\n\`XMAS\` - 25 Race Spins\n${"Selamat Natal. ".repeat(40)}\n\`LAIN\` expires in 2 hours\n(More codes on Update; these codes last 1 week)\nFirst 5,000 players only!`;
  const bukti = pembuatBukti({
    feed: { pesan: [{ id: "1", game: "ascendia-online", platform: "roblox", waktu: "2026-12-25", kode: [{ code: "XMAS" }, { code: "LAIN" }] }] }, teks: { 1: isi },
  });
  const t = bukti("ROBLOX", "ascendia-online", "XMAS").resmi[0].teks;
  assert.match(t, /\n\[batas waktu\/kuota di pesan yang sama\] \(More codes on Update; these codes last 1 week\) · First 5,000 players only!$/);
  assert.doesNotMatch(t, /2 hours/);
  // Yang sudah ada di kutipan tak diulang, dan kalimat biasa bukan batas.
  assert.deepEqual(barisBatas("XMAS valid until Friday", "XMAS valid until Friday"), []);
  assert.deepEqual(barisBatas("Don't miss your last chance!\nOur last 3 updates were big\nThanks for 100 likes", ""), []);
  for (const b of ["Expires in 3 days", "Valid until 2027/01/17", "1 Day only.", "lasts 3 days", "Codes work until Sunday", "100,000 uses per code", "Berlaku sampai 3 Januari"]) assert.deepEqual(barisBatas(b, ""), [b]);
});
