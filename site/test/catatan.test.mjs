import test from "node:test";
import assert from "node:assert/strict";
import { catatanGame, semuaCatatan, urutanKode } from "../src/lib/catatan.mjs";

const now = Date.parse("2026-12-18T14:00:00Z");

test("urutan kode: resmi ≤30 hari dulu, yang diragukan terakhir", () => {
  const r = urutanKode([
    { code: "BARU", dariDiscord: true, discordSejak: "2026-12-18T12:00:00Z" },
    { code: "RESMI_LAMA", dariDiscord: true, discordSejak: "2026-05-03T10:00:00Z", check: true, reward: "Gems. You must be at least level 15 to claim this code" },
    { code: "RESMI_RAGU", dariDiscord: true, discordSejak: "2026-12-16T12:00:00Z", srcCheck: true },
    { code: "BIASA", reward: "50 Gems" },
    { code: "RAGU", srcCheck: true, reward: "50K gems. LEVEL REQ: 5" },
    { code: "KUOTA", dariDiscord: true, discordSejak: "2026-12-17T12:00:00Z", cekKuota: true },
  ], now);
  assert.deepEqual([r.baru, r.wajar, r.ragu].map((x) => x.map((c) => c.code)), [["BARU"], ["BIASA"], ["RESMI_LAMA", "RESMI_RAGU", "RAGU", "KUOTA"]]);
  assert.deepEqual(r.level, { jumlah: 2, min: 5, maks: 15 });
  assert.equal(urutanKode([]).level, null);
});

test("catatan game lengkap di dua bahasa, update terbaru di atas, tautan ke pengumuman resmi", () => {
  for (const [game, c] of semuaCatatan()) {
    for (const l of ["id", "en"]) {
      assert.ok(c.ringkas[l], `${game} ringkas ${l}`);
      for (const x of [...c.update, ...c.lain]) assert.ok(x[l]?.[0] && x[l]?.[1], `${game} ${l}`);
      for (const x of [...c.ejaan, ...c.gambar]) assert.ok(x[l], `${game} ${l}`);
    }
    const w = c.update.map((u) => Date.parse(u.waktu));
    assert.ok(w.every(Number.isFinite) && w.every((t, i) => !i || t <= w[i - 1]), `${game}: urutan update`);
    // Tiap update menaut pengumumannya, atau halamannya menyebut Discord/situs resmi/halaman Roblox-nya sekali.
    assert.ok(c.sumberUpdate ? /^https:\/\/(?:discord\.gg|voxelwars\.gg|genshin\.hoyoverse\.com|page\.onstove\.com|www\.biggames\.io|apps\.apple\.com|www\.roblox\.com\/(?:games|communities))\//.test(c.sumberUpdate.url) : c.update.every((u) => /^https:\/\/discord\.com\/channels\//.test(u.url)));
    // [kalimat pembuka, teks tautan]: string biasa tampil sebagai dua huruf pertamanya (Driving Empire, 24 Des 2026).
    if (c.sumberUpdate) for (const l of ["id", "en"]) assert.ok(Array.isArray(c.sumberUpdate[l]) && c.sumberUpdate[l].length === 2 && c.sumberUpdate[l].every((x) => x.length > 3), `${game} sumberUpdate.${l}`);
    for (const l of ["id", "en"]) {
      for (const t of c.tier?.daftar ?? []) assert.ok(t.nama[l] && t.S && t.A, `${game} tier ${l}`);
      if (c.tier?.bawah) assert.ok(c.tier.bawah[l], `${game} tier bawah ${l}`);
      if (c.cekStatus) assert.ok(c.cekStatus[l].length === 3 && /^https:/.test(c.cekStatus.url), `${game} cekStatus ${l}`);
      for (const t of [c.angka ?? []].flat()) assert.ok(t.judul[l] && t.ket[l] && t.baris.length, `${game} tabel ${l}`);
      for (const a of [c.angka ?? []].flat().flatMap((t) => t.baris)) assert.ok(a.nama && a[l], `${game} angka ${l}`);
      for (const m of [c.mendatang ?? []].flat()) assert.ok(m[l]?.[1] && Number.isFinite(Date.parse(m.sampai)), `${game} mendatang ${l}`);
    }
  }
});

test("Adopt Me!: jumlah Needs per umur cocok dengan totalnya, dan angkanya sama di dua bahasa", () => {
  const c = Object.fromEntries(semuaCatatan()).adoptme, needs = c.angka[0].baris;
  assert.deepEqual(needs.map((b) => [b.nama, Number(/^\d+/.exec(b.en)[0])]), [["Common", 25], ["Uncommon", 36], ["Rare", 54], ["Ultra-Rare", 107], ["Legendary", 183]]);
  for (const b of needs) for (const l of ["id", "en"]) assert.equal([...b[l].matchAll(/(?:born|Junior|Teen) (\d+)/g)].reduce((a, m) => a + Number(m[1]), 0), Number(/^\d+/.exec(b[l])[0]), `${b.nama} ${l}`);
  // Angka di tiap baris tabel sama di dua bahasa (pemisah ribuan & desimalnya saja yang beda).
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka.filter((t) => t.judul.en !== "The weekly schedule")) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Attack on Titan Revolution: 190 kode resmi ada di riwayat update, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "attack-on-titan-revolution", c = Object.fromEntries(semuaCatatan())[id];
  const resmi = pesanManual().filter((p) => p.game === id).flatMap((p) => p.kode.map((k) => k.code)), ditulis = c.update.flatMap((u) => u.kode);
  assert.equal(new Set(resmi).size, 190);
  assert.deepEqual(resmi.filter((k) => !ditulis.includes(k)), []);
  assert.deepEqual(ditulis.filter((k) => !resmi.includes(k)), []);
  assert.equal(new Set(ditulis).size, ditulis.length, "tiap kode sekali saja");
  for (const l of ["id", "en"]) assert.match(c.ringkas[l], /\b190\b/);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Anime Crusaders X: semua kode di riwayat pengumuman resmi ikut tertulis di riwayat update", async () => {
  const { RIWAYAT_ACX } = await import("../../worker/src/riwayat-acx.mjs");
  const c = Object.fromEntries(semuaCatatan())["anime-crusaders"];
  const ditulis = new Set(c.update.flatMap((u) => u.kode));
  const kode = RIWAYAT_ACX.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(kode.length, 139); // 100 + 39 dari #update-logs
  assert.deepEqual(kode.filter((k) => !ditulis.has(k)), []);
});

test("Anime Crusaders X: kode sumber dari sebelum game ditutup 7 Okt 2026 pindah ke arsip, tanggal resminya terisi", async () => {
  process.env.KODEGG_ROBLOX ??= new URL("../../worker/data/roblox-codes.json", import.meta.url).pathname;
  const { loadRobloxGame } = await import("../src/lib/roblox.mjs");
  const g = await loadRobloxGame("anime-crusaders");
  const batas = Date.parse("2026-10-07T10:55:00Z");
  assert.deepEqual(g.active.filter((x) => Date.parse(x.date ?? x.firstSeenAt) < batas).map((x) => x.code), []);
  assert.ok(g.active.length > 10, "kode sesudah game buka lagi tetap aktif");
  const arsip = new Map(g.archive.map((x) => [x.code, x]));
  assert.equal(arsip.size, g.archive.length, "arsip tanpa kode dobel");
  assert.equal(arsip.get("CIDISBACK").date, "2025-09-18T20:10:00.000Z");
  assert.equal(arsip.get("HUNTERMAYHEM").date, "2026-03-29T02:44:00.000Z", "tanggal dari update log resmi");
  assert.ok(!g.archive.some((x) => x.source === "Discord resmi" && x.sourceUrl?.includes("wiki.32x.dev")), "kode wiki tak dilabeli Discord");
  assert.equal(arsip.get("SubToDevLuckk").expiredAt, "2026-10-07T10:55:00.000Z");
  assert.deepEqual(arsip.get("SubToDevLuckk").sources, ["RoCodes.gg", "Roblox Den"]);
});

test("Steal an Anime Pack: semua kode Discord ada di riwayat update, yang mati punya tanggal dari \"N days ago\"", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const manual = pesanManual(), id = "steal-an-anime-pack";
  const kode = manual.filter((p) => p.game === id).flatMap((p) => p.kode.map((k) => k.code));
  const ditulis = new Set(Object.fromEntries(semuaCatatan())[id].update.flatMap((u) => u.kode));
  assert.equal(kode.length, 54);
  assert.deepEqual(kode.filter((k) => !ditulis.has(k)), []);
  const { mati, aktif } = kodeDiscord({ pesan: [] }, { platform: "roblox", manual, now: Date.parse("2026-12-18T19:00:00Z") });
  const tgl = Object.fromEntries(mati.filter((k) => k.game === id).map((k) => [k.code, k.endsAt?.slice(0, 10) ?? null]));
  assert.deepEqual([tgl.UPDATE4, tgl.GuildsWaves, tgl["3mMembers"], tgl.BuublesGift, tgl.Update3], ["2026-12-12", "2026-12-10", "2026-12-09", "2026-11-25", null]);
  assert.equal(aktif.get(id).filter((k) => k.date?.startsWith("2026-12-12")).length, 10, "kode 12 Desember tetap aktif");
  process.env.KODEGG_ROBLOX ??= new URL("../../worker/data/roblox-codes.json", import.meta.url).pathname;
  const { loadRobloxGame } = await import("../src/lib/roblox.mjs");
  const g = await loadRobloxGame(id);
  const arsip = new Map(g.archive.map((x) => [x.code, x.expiredAt?.slice(0, 10) ?? null]));
  // Kode yang datang lewat Forward tak ada di riwayat manual, tapi harus tercatat di data.
  const tercatat = new Set([...kode, ...g.resmi, ...g.lain, ...g.archive].map((c) => c.code ?? c));
  assert.deepEqual([...ditulis].filter((k) => !tercatat.has(k)), [], "tak ada kode karangan di catatan");
  assert.equal(arsip.get("BuublesGift"), "2026-11-25", "tanggal resmi menang atas tanggal sumber mengarsipkan");
});

test("Ragdoll Soccer: kode di channel resmi tampil tanpa CEK DULU; semua kode di catatan memang tercatat", async () => {
  process.env.KODEGG_ROBLOX ??= new URL("../../worker/data/roblox-codes.json", import.meta.url).pathname;
  const { loadRobloxGame } = await import("../src/lib/roblox.mjs");
  const g = await loadRobloxGame("ragdoll-soccer");
  const resmi = new Map(g.resmi.map((c) => [c.code, c]));
  for (const k of ["LEAGUESOON", "GOAT7", "WELCOMEBACK"]) assert.ok(resmi.has(k), k);
  if (Date.now() < Date.parse("2027-01-01T00:00:00Z")) for (const k of ["GOAT7", "WELCOMEBACK"]) assert.ok(!resmi.get(k).check && !resmi.get(k).srcCheck, `${k} masih CEK DULU`);
  const ada = new Set([...g.resmi, ...g.lain, ...g.archive].map((c) => c.code));
  const ditulis = Object.fromEntries(semuaCatatan())["ragdoll-soccer"].update.flatMap((u) => u.kode);
  assert.deepEqual(ditulis.filter((k) => !ada.has(k)), []);
});

test("The Legend of Neverland: kode dan angka di catatan cocok dengan riwayat pengumuman resmi", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const kode = pesanManual().filter((p) => p.game === "tlon").map((p) => ({ ...p.kode[0], hari: p.kode[0].endsAt ? (Date.parse(p.kode[0].endsAt) - Date.parse(p.waktu)) / 864e5 : null, waktu: p.waktu }));
  const c = Object.fromEntries(semuaCatatan()).tlon;
  const ada = new Set(kode.map((k) => k.code));
  for (const l of ["id", "en"]) {
    assert.match(c.ringkas[l], new RegExp(`\\b${kode.length}\\b`));
    for (const b of c.angka[0].baris) for (const k of b[l].split(": ")[1].replace(/\.$/, "").split(", ")) assert.ok(ada.has(k), `${k} tak tercatat`);
  }
  // "Berapa lama kodenya berlaku"
  const tgl = kode.filter((k) => k.hari != null);
  const akhirBulan = tgl.filter((k) => new Date(Date.parse(k.endsAt) + 1000).getUTCDate() === 1);
  assert.deepEqual([tgl.length, akhirBulan.length], [92, 79]);
  assert.ok(tgl.filter((k) => k.hari > 30).length >= tgl.length / 2, "separuh >30 hari");
  for (const k of ["OVERLORD", "OreRebe", "bclover"]) assert.equal(Math.round(tgl.find((x) => x.code === k).hari) <= 7, true, k);
  for (const p of c.panduan.daftar) assert.ok(/^https:\/\/docs\.google\.com\//.test(p.url) && p.id && p.en && p.oleh);
});

test("Whiteout Survival: kode dan angka di catatan cocok dengan riwayat pengumuman resmi", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const kode = pesanManual().filter((p) => p.game === "wos").map((p) => ({ ...p.kode[0], waktu: p.waktu })), ada = new Set(kode.map((k) => k.code));
  const c = Object.fromEntries(semuaCatatan()).wos, n = (s) => (s.match(/\d+/g) ?? []).sort().join();
  for (const l of ["id", "en"]) {
    assert.match(c.ringkas[l], new RegExp(`\\b${kode.length}\\b`));
    for (const b of c.angka[0].baris) for (const k of b[l].split(": ")[1].replace(/\.$/, "").split(", ")) assert.ok(ada.has(k), `${k} tak tercatat`);
  }
  // "biasanya hanya berlaku sekitar 4 hari"
  const hari = kode.filter((k) => k.endsAt && k.waktu > "2025-12-21").map((k) => (Date.parse(k.endsAt) - Date.parse(k.waktu)) / 864e5).sort((a, b) => a - b);
  assert.equal(Math.floor(hari[hari.length >> 1]), 4);
  // Angka sama di dua bahasa (kecuali jam WIB/UTC di teks lepas).
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Kingshot: kode, angka, dan gambar di catatan cocok dengan sumbernya", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs"), { existsSync } = await import("node:fs");
  const kode = pesanManual().filter((p) => p.game === "kingshot").map((p) => ({ ...p.kode[0], waktu: p.waktu })), ada = new Map(kode.map((k) => [k.code, k]));
  const c = Object.fromEntries(semuaCatatan()).kingshot, n = (s) => (s.match(/\d+/g) ?? []).sort().join();
  const pola = c.angka.find((a) => a.soal === "kode");
  for (const l of ["id", "en"]) {
    assert.match(c.ringkas[l], new RegExp(`\\b${kode.length}\\b`));
    // Tabel polanya bilang semua kode di sana sudah kedaluwarsa.
    for (const b of pola.baris) for (const k of b[l].split(": ")[1].replace(/\.$/, "").split(", ")) assert.ok(ada.has(k) && ada.get(k).endsAt < c.diperbarui, `${k} tak tercatat atau masih aktif`);
  }
  const hari = kode.map((k) => (Date.parse(k.endsAt) - Date.parse(k.waktu)) / 864e5).sort((a, b) => a - b);
  assert.equal(Math.floor(hari[hari.length >> 1]), 4);
  for (const t of c.angka) for (const b of t.baris) {
    assert.equal(n(b.id), n(b.en), `${t.judul.en}: ${b.nama.en ?? b.nama}`);
    if (b.gambar) assert.ok(existsSync(new URL(`../public${b.gambar}`, import.meta.url)), b.gambar);
  }
  for (const u of c.update) {
    if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
    if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  }
  assert.deepEqual(c.update.map((u) => u.waktu), c.update.map((u) => u.waktu).sort().reverse());
});

test("Shinobi Origins: 36 kode resmi ada di riwayat update, dan angkanya sama di dua bahasa", async () => {
  const { RIWAYAT_SHINOBI } = await import("../../worker/src/riwayat-shinobi.mjs");
  const c = Object.fromEntries(semuaCatatan())["shinobi-origins"], ditulis = c.update.flatMap((u) => u.kode), resmi = RIWAYAT_SHINOBI.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(new Set(ditulis).size, ditulis.length, "tiap kode sekali saja");
  // Kode 23 dan 24 Des dibaca bot langsung dari #codes (80KDC di pengumuman-manual.mjs), jadi tak ada di riwayat.
  assert.deepEqual([...ditulis].sort(), [...resmi, "10MVISITS", "80KDC", "500KVISITS", "60KLIKES", "MERRYCHRISTMAS", "SNOWNOW", "ICEKINGANDSANTA", "LOVEYALL"].sort());
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Grimwilds: angka di Panduan sama di dua bahasa, termasuk perubahan Christmas Update", () => {
  const c = Object.fromEntries(semuaCatatan()).grimwilds, n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  const baris = (judul, nama) => c.angka.find((t) => t.judul.en === judul).baris.find((b) => (b.nama.en ?? b.nama) === nama);
  assert.match(baris("Boons worth taking", "Font of Life").en, /30% of overhealing/);
  assert.match(baris("Boons worth taking", "Oath of Blood").en, /restore 15%/);
  // Christmas Update dan sesudahnya ditulis tangan sejak 28 Des 2026. Tulisan tangan menyembunyikan entri bot yang lebih tua,
  // jadi semua kode sejak GRIMSMAS harus ada di sini, dan pengumuman yang datang sesudahnya tetap muncul otomatis.
  const natal = c.update.findIndex((u) => u.en[0] === "The Christmas Update");
  assert.deepEqual(c.update.slice(0, natal + 1).flatMap((u) => u.kode), ["50KLIKES", "20kccubonus", "Christmas", "35KLIKES", "GRIMSMAS"]);
  for (const u of c.update.slice(0, natal + 1)) {
    if (!u.kode.some((k) => /KLIKES/.test(k))) assert.equal(n(u.id.join(" ")), n(u.en.join(" ")), u.en[0]);
    u.rincian?.id.forEach((x, i) => assert.equal(n(x), n(u.rincian.en[i]), x));
  }
  // Satu bagian build per class, dan tiap build bilang apa yang berubah sesudah ditulis.
  const build = c.angka.filter((t) => t.soal === "kelas" && !t.kelas.judul), samping = c.angka.filter((t) => t.kelas?.judul);
  assert.deepEqual(samping.map((t) => t.kelas.slug), ["races", "stats"]);
  for (const t of samping) assert.ok(t.baris.length >= 10, t.kelas.slug);
  assert.deepEqual(build.map((t) => t.judul.en.split(" build")[0]), ["Warrior", "Rogue", "Mistwalker", "Berserker", "Paladin", "Ranger", "Stormslinger", "Wizard", "Gravewarden", "Priest", "Bard", "Visionary", "Warlock", "Occultist", "Brawler", "Devourer"]);
  // Keempat class dari New Beginnings ditulis sesudah update itu, jadi tidak punya bagian "Since the Christmas Update".
  const baru = ["gravewarden", "visionary", "warlock", "occultist"];
  for (const t of build.filter((x) => !baru.includes(x.kelas.slug))) assert.deepEqual(t.baris.filter((b) => b.nama.en === "Since the Christmas Update" || b.nama.en === "Race").length, 2, t.judul.en);
  assert.match(baris("Stormslinger build", "Since the Christmas Update").en, /half mana/);
  const stat = c.angka.find((t) => t.judul.en === "Recommended stats for each class").baris;
  assert.deepEqual(stat.map((b) => b.nama), build.map((t) => t.kelas.nama), "ringkasan stat memuat class yang sama");
  assert.deepEqual(stat.map((b) => b.kelas), build.map((t) => t.kelas.slug));
  assert.deepEqual(build.map((t) => t.kelas.asal && `${t.kelas.nama} (${t.kelas.asal})`).filter(Boolean).sort(), c.angka.find((t) => t.judul.en === "How to unlock the subclasses").baris.map((b) => b.nama).sort(), "tiap subclass punya cara membukanya");
});

test("Butir, langkah, dan gambar di Panduan: lengkap di dua bahasa, dan filenya sesuai ukuran yang ditulis", async () => {
  const { existsSync } = await import("node:fs"), sharp = (await import("sharp")).default;
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  let gambar = 0;
  for (const [id, c] of semuaCatatan()) for (const bagian of c.angka ?? []) for (const b of bagian.baris) {
    const di = `${id}: ${b.nama.en ?? b.nama}`;
    for (const d of [b.butir, b.langkah].filter(Boolean)) {
      assert.ok(d.id.length > 1 && d.id.length === d.en.length, di);
      d.id.forEach((x, i) => { assert.ok(x.trim() && d.en[i].trim(), di); assert.equal(n(x), n(d.en[i]), `${di}: ${x}`); });
    }
    for (const g of b.foto ?? []) {
      assert.ok(g.id.trim() && g.en.trim(), `${di}: keterangan ${g.src}`);
      assert.equal(n(g.id), n(g.en), `${di}: ${g.id}`);
      const f = new URL("../public" + g.src, import.meta.url);
      assert.ok(existsSync(f), g.src);
      const m = await sharp(f.pathname).metadata();
      assert.deepEqual([g.lebar, g.tinggi], [m.width, m.height], g.src);
      gambar++;
    }
  }
  assert.ok(gambar > 220, String(gambar));
  // Tips tambahan ditulis sesudah langkahnya, jadi komponennya harus memakai urutan di catatan, bukan urutan tetap.
  const isi = (await import("node:fs")).readFileSync(new URL("../src/components/IsiBaris.astro", import.meta.url), "utf8");
  assert.match(isi, /Object\.keys\(b\)\.filter\(\(k\) => \(k === "butir" \|\| k === "langkah"\)/);
  assert.ok(Object.fromEntries(semuaCatatan()).grimwilds.kreditGambar.en.includes("Goated Industries"));
});

test("Chop a Tree and Grow an Egg: 7 kode resmi ada di riwayat update, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "chop-a-tree-and-grow-an-egg", c = Object.fromEntries(semuaCatatan())[id], ditulis = c.update.flatMap((u) => u.kode);
  const resmi = pesanManual().filter((p) => p.game === id).flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 7);
  assert.deepEqual([...ditulis].sort(), [...resmi].sort());
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Snipe For Animals: kode resmi ada di riwayat update, yang ditandai EXPIRED developer mati, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "snipe-for-animals", c = Object.fromEntries(semuaCatatan())[id], ditulis = c.update.flatMap((u) => u.kode), manual = pesanManual().filter((p) => p.game === id);
  assert.deepEqual([...ditulis].sort(), manual.flatMap((p) => p.kode.map((k) => k.code)).sort());
  // Keadaan 21-22 Des; kode yang diumumkan sesudahnya (NEWYEAR, 31 Des, 24 jam) dicek terpisah.
  const { aktif, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-21T07:30:00Z"), manual: manual.filter((p) => p.waktu < "2026-12-23") });
  const newyear = (now) => { const h = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(now), manual }); return [h.aktif.get(id), h.mati].map((d) => (d ?? []).some((k) => k.code === "NEWYEAR")); };
  assert.deepEqual([newyear("2027-01-01T16:15:00Z"), newyear("2027-01-01T16:16:00Z")], [[true, false], [false, true]]);
  assert.deepEqual(aktif.get(id).map((k) => k.code).sort(), ["GUNDRIP", "KING", "R4NG3"]);
  assert.deepEqual(mati.map((k) => k.code).sort(), ["100KCCU", "CRIMSON", "GOBLINS12", "NEWZONE", "WINTERISCOMING"]);
  // Pesan aslinya juga ada di feed, dan di sana hadiahnya terbaca "5 min": entri tangan yang menang.
  const feed = { pesan: [{ id: "1584769686459912323", waktu: "2026-12-22T00:23:37.604Z", game: id, platform: "roblox", server: "Snipe For Animals", kode: [{ code: "GUNDRIP", reward: "5 min", endsAt: null }] }] };
  assert.equal(kodeDiscord(feed, { platform: "roblox", now: Date.parse("2026-12-22T13:00:00Z"), manual }).aktif.get(id).find((k) => k.code === "GUNDRIP").reward, "2x Money for 5 minutes");
  for (const e of c.ejaan) assert.ok(ditulis.includes(e.kode), e.kode);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  // Jam reset ditulis WIB di versi Indonesia dan UTC di versi Inggris.
  for (const t of c.angka) for (const b of t.baris) if (b.nama.en !== "Reset time") assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Build an AI: 7 kode resmi ada di riwayat update, angkanya sama di dua bahasa, dan biaya roketnya dijumlah benar", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "build-an-ai", c = Object.fromEntries(semuaCatatan())[id], ditulis = c.update.flatMap((u) => u.kode);
  const resmi = pesanManual().filter((p) => p.game === id).flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 7);
  assert.deepEqual([...ditulis].sort(), [...resmi].sort());
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  // Jam midnight show ditulis WIB di versi Indonesia dan UTC di versi Inggris.
  for (const t of c.angka) for (const b of t.baris) if (!/WIB/.test(b.id)) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
  const biaya = c.angka.find((t) => t.judul.en.startsWith("What a rocket costs")).baris.map((b) => Number(/[\d.]+(?=B)/.exec(b.en)?.[0]));
  assert.equal(Math.round(biaya[0] + biaya[1] + biaya[2]), biaya[3]);
});

test("Half Punch: 2 kode resmi ada di riwayat update, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "half-punch", c = Object.fromEntries(semuaCatatan())[id], ditulis = c.update.flatMap((u) => u.kode);
  assert.deepEqual([...ditulis].sort(), pesanManual().filter((p) => p.game === id).flatMap((p) => p.kode.map((k) => k.code)).sort());
  for (const e of c.ejaan) assert.ok(ditulis.includes(e.kode), e.kode);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
});

test("Pull a Seed: angkanya sama di dua bahasa, dan LUCKY tak ditulis sebagai kode aktif", () => {
  const c = Object.fromEntries(semuaCatatan())["pull-a-seed"], n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const x of [...c.lain, ...c.update]) assert.equal(n(x.id[1]), n(x.en[1]), x.en[0]);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
  assert.deepEqual(c.update.flatMap((u) => u.kode), ["PULL"]);
});

test("Paper To Plane: 8 kode resmi ada di riwayat update dengan ejaan yang benar, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "paper-to-plane", c = Object.fromEntries(semuaCatatan())[id], ditulis = c.update.flatMap((u) => u.kode);
  assert.deepEqual([...ditulis].sort(), ["1M5VISIT", "20KCCU", "26KCCU", "BIDAITHAN", "DELAY", "P2W", "RELEASE", "UPDATE1"]);
  // Developer menulis REALEASE, tapi game hanya menerima RELEASE.
  assert.deepEqual(pesanManual().filter((p) => p.game === id).flatMap((p) => p.kode.map((k) => k.code)).sort(), [...ditulis].sort());
  for (const e of c.ejaan) assert.ok(ditulis.includes(e.kode), e.kode);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const x of [...c.lain, ...c.update]) assert.equal(n(x.id[1]), n(x.en[1]), x.en[0]);
});

test("My Avatar: dua kode resminya sudah habis, ada di riwayat update, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "my-avatar", c = Object.fromEntries(semuaCatatan())[id], resmi = pesanManual().filter((p) => p.game === id);
  assert.deepEqual(resmi.flatMap((p) => p.kode.map((k) => k.code)).sort(), ["100POINTS", "50Points"]);
  assert.ok(resmi.every((p) => p.mati));
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), ["100POINTS", "50Points"]);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) assert.equal(n(u.id.join(" ")), n(u.en.join(" ")), u.en[0]);
});

test("Roll for Cars: 15 kode resmi ada di riwayat update, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "roll-for-cars", c = Object.fromEntries(semuaCatatan())[id], ditulis = c.update.flatMap((u) => u.kode);
  const resmi = pesanManual().filter((p) => p.game === id).flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 15);
  assert.deepEqual([...ditulis].sort(), [...resmi].sort());
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Grow Wings!: 15 kode resmi ada di riwayat update, tabelnya utuh, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "grow-wings", c = Object.fromEntries(semuaCatatan())[id], ditulis = c.update.flatMap((u) => u.kode);
  const resmi = pesanManual().filter((p) => p.game === id).flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 14);
  // SKYHIGH59 (22 Des) masuk lewat feed Discord, jadi tak ada di daftar manual.
  assert.deepEqual([...ditulis].sort(), [...resmi, "SKYHIGH59"].sort());
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
  for (const t of c.tabel) for (const r of t.data) for (const l of ["id", "en"]) assert.equal(r.length, t.kolom[l].length, `${t.judul.en}: ${r[0]}`);
  const t = (en) => c.tabel.find((x) => x.judul.en.startsWith(en)).data;
  assert.deepEqual([t("All 20 zones").length, t("Ascension").length, t("Every wing").length, t("Permanent luck").length], [22, 14, 19, 11]);
  // Panduannya menulis totalnya 254.51M feathers.
  const angka = (s) => parseFloat(s) * ({ K: 1e3, M: 1e6 }[s.at(-1)] ?? 1) || 0;
  assert.equal(Math.round(t("Every wing").reduce((a, r) => a + angka(r[1]), 0) / 1e4), 25451);
});

test("Build an Army!: 5 kode resmi ada di catatannya, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "build-an-army", c = Object.fromEntries(semuaCatatan())[id];
  const resmi = pesanManual().filter((p) => p.game === id).flatMap((p) => p.kode.map((k) => k.code));
  assert.deepEqual([...resmi].sort(), ["10KLIKES", "1MVISITS", "DISCORD", "RELEASE", "XMASUPD"]);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi].sort());
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  assert.equal(c.halaman, undefined, "update-nya belum cukup untuk halaman sendiri");
});

test("Towers of Fortune: 8 kode resmi ada di riwayat update, tiga yang berbatas waktu mati, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "towers-of-fortune", c = Object.fromEntries(semuaCatatan())[id], manual = pesanManual().filter((p) => p.game === id);
  const resmi = manual.flatMap((p) => p.kode.map((k) => k.code));
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi].sort());
  const { aktif, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-21T15:00:00Z"), manual });
  assert.deepEqual(aktif.get(id).map((k) => k.code).sort(), ["BALANCE1", "RELEASE", "SPEAR", "UPDATE2", "UPDATE4"]);
  assert.deepEqual(mati.map((k) => k.code).sort(), ["FIXES1", "RANKED", "UPDATE3"]);
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("+1 Power Fruit Evolution: 19 kode resmi ada di riwayat update, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "1-power-fruit-evolution", c = Object.fromEntries(semuaCatatan())[id], manual = pesanManual().filter((p) => p.game === id);
  const resmi = manual.flatMap((p) => p.kode.map((k) => k.code));
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi].sort());
  const { aktif } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-22T00:00:00Z"), manual });
  assert.deepEqual(aktif.get(id).map((k) => k.code).sort(), ["55KLIKES", "HAKIPACK", "MECHA", "SETSAIL", "UNCHARTED", "WORLD10"]);
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Blind But Dangerous: 22 kode resmi ada di riwayat update, tiga masih aktif, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "blind-but-dangerous", c = Object.fromEntries(semuaCatatan())[id], manual = pesanManual().filter((p) => p.game === id);
  const resmi = manual.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 22);
  // XMASUPDATE (25 Des) dibaca bot langsung dari #codes, jadi tak ada di daftar manual.
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi, "XMASUPDATE"].sort());
  const { aktif } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-22T00:00:00Z"), manual });
  assert.deepEqual(aktif.get(id).map((k) => k.code).sort(), ["10MVISITS", "LONGTIMENOSEE", "UPDATEYIPEE"]);
  for (const e of c.ejaan) assert.ok([...resmi, "XMASUPDATE"].includes(e.kode), e.kode);
  for (const u of c.update) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("THE PHONE: kode resmi ada di riwayat update, cuma 10KLIKES dan kode 12 jam THEPHONE2027 yang aktif, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "the-phone", c = Object.fromEntries(semuaCatatan())[id], manual = pesanManual().filter((p) => p.game === id);
  const resmi = manual.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 11);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), resmi.filter((k) => k !== "4KLIKES").sort());
  const { aktif, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-22T00:00:00Z"), manual });
  assert.deepEqual(aktif.get(id).map((k) => k.code).sort(), ["10KLIKES", "THEPHONE2027"]);
  // THEPHONE2027: 31 Des 11 PM sampai 1 Jan 11 AM CST, jadi habis 17:00 UTC.
  const pada = (now) => kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(now), manual }).aktif.get(id).map((k) => k.code);
  assert.ok(pada("2027-01-01T16:59:00Z").includes("THEPHONE2027"));
  assert.ok(!pada("2027-01-01T17:01:00Z").includes("THEPHONE2027"));
  assert.equal(mati.length, 9);
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  for (const u of c.update) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Project Bikelife: 26 kode resmi, 25 di antaranya ada di riwayat update, cuma tiga yang masih di daftar aktif developer, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "project-bikelife", c = Object.fromEntries(semuaCatatan())[id], manual = pesanManual().filter((p) => p.game === id);
  const resmi = manual.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 26);
  assert.deepEqual([...c.update.flatMap((u) => u.kode), "Mr2MuchMotion"].sort(), [...resmi].sort());
  const { aktif, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-22T00:00:00Z"), manual });
  assert.deepEqual(aktif.get(id).map((k) => k.code).sort(), ["17MVISITS", "MERRYCHRISTMAS", "Mr2MuchMotion"]);
  assert.equal(aktif.get(id).find((k) => k.code === "Mr2MuchMotion").reward, "10 Free Levels");
  assert.equal(mati.length, 23);
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  for (const u of c.update) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Project Bikelife: tiga halaman topik, tiap gambar dipakai dan ukurannya benar, tautan barisnya ada, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("project-bikelife"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { gambarTopik } = await import("../src/catatan/project-bikelife-topik.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(slug, ["trading", "leveling", "controls"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  for (const b of baris) if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const b of baris) for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
  for (const u of c.update) assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]);
});

test("Mechanic Legends: 2 kode update Natal aktif, 7 kode lama mati menurut daftar developer, yang pernah diumumkan ada di riwayat update, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord, batasSemuaMati } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "mechanic-legends-wffi", c = Object.fromEntries(semuaCatatan())[id], manual = pesanManual().filter((p) => p.game === id);
  const resmi = [...new Set(manual.flatMap((p) => p.kode.map((k) => k.code)))]; // dua kode Natal diumumkan dua kali
  assert.equal(resmi.length, 9);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), resmi.filter((k) => !["delaylegends", "newupdatewhodis"].includes(k)).sort());
  const { aktif, mati } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-22T12:00:00Z"), manual });
  assert.deepEqual(aktif.get(id).map((k) => [k.code, k.reward]), [["CANDYCANE", "2,500 Candy Canes"], ["TheBestGift", "$40,000 CASH"]]);
  assert.equal(mati.length, 7);
  assert.equal(batasSemuaMati({ platform: "roblox", manual }).get(id), Date.parse("2026-12-21T10:51:35Z"), "kode Den yang lebih tua ikut mati, kode Winter Event tidak");
  for (const u of c.update) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Operation Z-Day: 8 kode resmi ada di riwayat update, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "operation-z-day", c = Object.fromEntries(semuaCatatan())[id];
  const resmi = pesanManual().filter((p) => p.game === id).flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 8);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi].sort());
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Pixel Zombie Arena: 7 kode resmi, enam di antaranya habis 1 Januari, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "pixel-zombie-arena", c = Object.fromEntries(semuaCatatan())[id], pesan = pesanManual().filter((p) => p.game === id);
  const resmi = pesan.flatMap((p) => p.kode);
  assert.equal(resmi.length, 7);
  assert.equal(resmi.filter((k) => k.endsAt === "2027-01-01T00:00:00Z" || k.endsAt === "2027-01-01T00:00:00.000Z").length, 6);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), resmi.map((k) => k.code).sort());
  for (const e of c.ejaan) assert.ok(resmi.some((k) => k.code === e.kode), e.kode);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
  for (const t of c.tabel) for (const r of t.data) assert.equal(r.length, t.kolom.id.length, r[0]);
});

test("Reverse: 1999: kode resminya ada di riwayat, tabel versinya urut, dan angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "r1999", c = Object.fromEntries(semuaCatatan())[id];
  const resmi = pesanManual().filter((p) => p.game === id).flatMap((p) => p.kode);
  assert.equal(resmi.length, 19);
  // Tiga kode siaran The First Chiming (1 Jan 2027); 16 kode yang lebih lama sudah habis semua.
  const chiming = resmi.filter((k) => !(k.endsAt && Date.parse(k.endsAt) < Date.parse("2026-12-21")));
  assert.deepEqual(chiming.map((k) => [k.code, k.endsAt]), ["TheFirstChiming", "CheersToCreators", "HappyNewYear2027"].map((x) => [x, "2027-01-03T10:00:00Z"]));
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), resmi.map((k) => k.code).sort());
  // Gambar rilis: tiap versi kecuali 1.1, berkasnya ada dan ukurannya benar, dan tak ada berkas yatim.
  const { readdirSync, readFileSync } = await import("node:fs"), dir = new URL("../public/assets/catatan/r1999/", import.meta.url);
  const gb = c.update.filter((u) => u.gambar).map((u) => u.gambar);
  assert.equal(gb.length, 31);
  const nama = (s) => s.split("/").at(-1), lebar = (s) => readFileSync(new URL(nama(s), dir)).readUInt16LE(26) & 0x3fff;
  assert.deepEqual(gb.flatMap((g) => [g.src, g.besar].filter(Boolean)).map(nama).sort(), readdirSync(dir).sort());
  for (const g of gb) { assert.equal(lebar(g.src), g.lebar, g.src); if (g.besar) assert.equal(lebar(g.besar), 1200, g.besar); }
  // Potret karakter: tiap nama di keempat tabel punya berkasnya, dan tak ada berkas yatim.
  const potret = new Set(c.karakter.tabel.flatMap((x) => x.data.flatMap((r) => x.ikon.kolom.flatMap((i) => (r[i] === "–" ? [] : r[i].split(", "))).map((n) => nama(x.ikon.url(n))))));
  assert.deepEqual([...potret].sort(), readdirSync(new URL("../r1999-karakter/", dir)).sort());
  const [utama, lainnya, tim, b, v] = c.karakter.tabel.map((x) => x.data), plan = [...utama, ...lainnya];
  // Kode Resonance Plan: base64 yang sah, tiap karakter + Euphoria sekali saja, dan tiap karakter di tabel tim punya kodenya.
  assert.deepEqual([utama.length, lainnya.length], [108, 42]);
  assert.equal(new Set(plan.map((r) => r[0])).size, 150);
  assert.equal(new Set(plan.map((r) => r[0].replace(/ \(E\d\)$/, ""))).size, 133, "angka di deskripsi halaman");
  for (const r of plan) { assert.match(r[1], /^[A-Za-z0-9+/]{30,}=?$/, r[0]); assert.equal(Buffer.from(r[1], "base64").length % 2, 1, r[0]); assert.ok(r[2] && !/undefined|–/.test(r[0] + r[2]), r[0]); }
  const ada = new Set(plan.flatMap((r) => [r[0], r[0].replace(/ \(E\d\)$/, "")]));
  for (const r of tim) for (const x of r.slice(1).join(", ").split(", ")) assert.ok(x === "–" || ada.has(x), `${r[0]}: ${x}`);
  assert.equal(v.length, 32);
  // Riwayat banner: tiap karakter satu baris, terbaru di atas, dan tiap karakter 6★ di tabel versi ada barisnya.
  assert.equal(b.length, 72);
  assert.equal(new Set(b.map((r) => r[0])).size, 72);
  assert.deepEqual(b.map((r) => r[1]), b.map((r) => r[1]).toSorted().reverse());
  for (const r of b) { const [a, z] = r[1].split(" – "), hari = (Date.parse(z) - Date.parse(a)) / 864e5; assert.ok(hari >= 12 && hari <= 45, `${r[0]}: ${hari} hari`); }
  const punya = new Set(b.map((r) => r[0]));
  assert.deepEqual(v.flatMap((r) => r[3].split(", ")).filter((x) => x !== "–" && !punya.has(x)), ["Drake", "Coppélia"]);
  assert.deepEqual(v.map((r) => r[2]), v.map((r) => r[2]).toSorted().reverse(), "terbaru di atas");
  const no = v.map((r) => Number(r[0])).filter(Number.isFinite);
  assert.deepEqual(no, no.toSorted((a, b) => b - a));
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) if (!/WIB/.test(b.id)) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Neverness to Everness: kode cocok dengan channel resminya, tabel karakter utuh, dan versi yang belum rilis tak tampil", async () => {
  const { existsSync } = await import("node:fs"), { RIWAYAT_NTE } = await import("../../worker/src/riwayat-nte.mjs");
  const { BAHAN, BOARD, HADIAH, NAMA } = await import("../src/catatan/nte-karakter.mjs");
  const c = catatanGame("nte"), resmi = RIWAYAT_NTE.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 33);
  assert.equal(new Set(resmi).size, 33);
  const ditulis = c.update.flatMap((u) => u.kode), rilis16 = Date.now() >= Date.parse("2026-12-23T03:00:00Z"), k16 = ["CRAZYPUKALAND", "RVRomance", "FINALE1223"];
  assert.equal(new Set(ditulis).size, ditulis.length, "tiap kode sekali saja");
  assert.deepEqual(resmi.filter((k) => !ditulis.includes(k) && (rilis16 || !k16.includes(k))), []);
  assert.ok(c.update.every((u) => Date.parse(u.waktu) <= Date.now() && u.gambar), "versi yang belum rilis tak tampil, dan semua update bergambar");
  assert.equal(NAMA.length, 28);
  assert.deepEqual([...BAHAN.map((b) => b[0])].sort(), [...NAMA].sort());
  for (const [n] of [...BOARD, ...HADIAH]) assert.ok(NAMA.includes(n), n);
  // Satu board = tepat tiga minggu, tak ada celah, dan yang "2 kali" memang debutnya lebih awal.
  for (const [n, , r, pertama, kali] of BOARD) {
    const [a, b] = r.split(" – ").map((x) => Date.parse(x));
    assert.equal((b - a) / 864e5, 21, n);
    assert.equal(kali, Date.parse(pertama) < a ? "2" : "1", n);
  }
  for (const x of c.karakter.tabel) for (const l of ["id", "en"]) for (const r of Array.isArray(x.data) ? x.data : x.data[l]) {
    assert.equal(r.length, x.kolom[l].length, `${x.judul.en}: ${r[0]}`);
    assert.ok(r.every(Boolean), `${x.judul.en}: ${r[0]}`);
  }
  const berkas = [...NAMA.map((n) => c.karakter.tabel[0].ikon.url(n)), ...c.update.flatMap((u) => [u.gambar.src, u.gambar.besar]).filter(Boolean), c.gambarAtas.src, c.gambarAtas.besar];
  for (const b of berkas) assert.ok(existsSync(new URL(`../public${b}`, import.meta.url)), b);
  for (const x of c.angka) for (const b of x.baris) for (const l of ["id", "en"]) assert.ok(!/undefined|NaN/.test(b[l]), b[l]);
});

test("Wuthering Waves: kode cocok dengan Discord resminya, riwayat banner dan bahan konsisten, dan versi yang belum rilis tak tampil", async () => {
  const { existsSync, readdirSync } = await import("node:fs"), { RIWAYAT_WUWA } = await import("../../worker/src/riwayat-wuwa.mjs");
  const { BAHAN, BANNER, NAMA } = await import("../src/catatan/wuwa-karakter.mjs");
  const c = catatanGame("wuwa"), resmi = RIWAYAT_WUWA.flatMap((p) => p.kode.map((k) => k.code)), semua = [...c.terjadwal, ...c.update];
  assert.deepEqual(semua.flatMap((u) => u.kode).sort(), [...resmi].sort(), "tiap kode resmi tepat sekali");
  assert.ok(c.update.every((u) => Date.parse(u.waktu) <= Date.now()) && c.terjadwal.every((u) => Date.parse(u.waktu) > Date.now()));
  assert.ok(semua.every((u, i) => u.gambar && (!i || Date.parse(semua[i - 1].waktu) > Date.parse(u.waktu))), "bergambar, terbaru dulu");
  assert.equal(new Set(NAMA).size, NAMA.length);
  assert.equal(NAMA.length, 60);
  // Bahan semua Resonator kecuali Lucielle (belum diketahui) dan Rover (beda tiap elemen).
  assert.deepEqual(BAHAN.map((b) => b[0]).sort(), NAMA.filter((n) => !["Lucielle", "Rover"].includes(n)).sort());
  const senjata = BANNER.map((r) => r[5]);
  assert.equal(new Set(senjata).size, senjata.length, "senjata khas tak ada yang kembar");
  for (const [n, , r, pertama, kali] of BANNER) {
    const [a, b] = r.split(" – ").map((x) => Date.parse(x));
    assert.ok(NAMA.includes(n) && b > a && (b - a) / 864e5 <= 42, n);
    assert.equal(kali === "1", Date.parse(pertama) === a, n);
  }
  for (const x of [...c.tabel, ...c.karakter.tabel]) for (const l of ["id", "en"]) for (const r of Array.isArray(x.data) ? x.data : x.data[l]) {
    assert.equal(r.length, x.kolom[l].length, `${x.judul.en}: ${r[0]}`);
    assert.ok(r.every(Boolean), `${x.judul.en}: ${r[0]}`);
  }
  // Panduan: tiap area Sierra Buffalo punya fotonya, dan tak ada foto yatim.
  const area = c.tabel[0].data.id.map((r) => c.tabel[0].ikon.url(r[0]).split("/").at(-1)).sort();
  assert.deepEqual(readdirSync(new URL("../public/assets/catatan/wuwa-wilayah/", import.meta.url)).sort(), area);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const u of semua) for (let i = 0; i < Math.max(u.rincian.id.length, u.rincian.en.length); i++) assert.equal(n(u.rincian.id[i]), n(u.rincian.en[i]), u.rincian.id[i]);
  // Potret: semua ada kecuali dua karakter kolaborasi berlisensi pihak ketiga. Gambar update: tak ada berkas yang hilang atau yatim.
  // Build: tiap Resonator limited yang sudah rilis punya satu baris, senjata pertamanya senjata khasnya, dan versinya menautkan panduannya.
  const { build, PANDUAN } = await import("../src/catatan/wuwa-build.mjs"), b1 = build("id"), khas = Object.fromEntries(BANNER.map((r) => [r[0], r[5]]));
  assert.equal(new Set(b1.map((r) => r[0])).size, b1.length);
  assert.ok(b1.every((r) => NAMA.includes(r[0]) && /^\d\.\d$/.test(r[7]) && /^https:\/\/discord\.com\/channels\/963760374543450182\/\d{19}$/.test(PANDUAN[r[0]])));
  for (const x of Object.keys(khas)) if (x !== "Lucielle") assert.equal(b1.find((r) => r[0] === x)?.[1].split("\n")[0], khas[x], x);
  const url = c.karakter.tabel[0].ikon.url, ada = (b) => existsSync(new URL(`../public${b}`, import.meta.url));
  assert.deepEqual(NAMA.filter((x) => !url(x)), ["Lucy", "Rebecca"]);
  for (const x of NAMA) if (url(x)) assert.ok(ada(url(x)), x);
  const berkas = new Set(semua.flatMap((u) => [u.gambar.src, u.gambar.besar]));
  for (const b of [...berkas, c.gambarAtas.src, c.gambarAtas.besar]) assert.ok(ada(b), b);
  for (const f of readdirSync(new URL("../public/assets/catatan/wuwa/", import.meta.url))) assert.ok(berkas.has(`/assets/catatan/wuwa/${f}`), `yatim: ${f}`);
});

test("Honkai: Star Rail: kode tercatat, riwayat Event Warp dan bahan konsisten, dua bahasa berangka sama, dan gambar lengkap", async () => {
  const { existsSync, readdirSync, readFileSync } = await import("node:fs");
  const { BAHAN, BANNER, NAMA, TUKAR, UNDANGAN, bahan, banner } = await import("../src/catatan/hsr-karakter.mjs");
  const c = catatanGame("hsr"), arsip = JSON.parse(readFileSync(new URL("../../worker/data/codes.json", import.meta.url), "utf8"));
  const punya = new Set([...arsip.active, ...arsip.archive].filter((k) => k.game === "hsr").map((k) => k.code.toUpperCase())), kode = c.update.flatMap((u) => u.kode);
  assert.equal(new Set(kode).size, kode.length, "tak ada kode ganda");
  assert.deepEqual(kode.filter((k) => !punya.has(k.toUpperCase())), []);
  assert.equal(c.update.length, 32);
  assert.ok(c.update.every((u, i) => !i || Date.parse(c.update[i - 1].waktu) > Date.parse(u.waktu)), "terbaru dulu");
  assert.ok(c.update.every((u) => Date.parse(u.waktu) <= Date.now() && u.url.id.replace("id-id", "en-us") === u.url.en));
  assert.equal(new Set(NAMA).size, 91);
  assert.deepEqual(BAHAN.map((b) => b[0]).sort(), NAMA.filter((n) => !["Trailblazer", "March 7th"].includes(n)).sort());
  assert.equal(new Set(BANNER.map((r) => r[5])).size, BANNER.length, "Light Cone khas tak ada yang kembar");
  for (const n of [...UNDANGAN, ...TUKAR]) assert.ok(BANNER.some((r) => r[0] === n), n);
  let dulu = Infinity;
  for (const [n, , r, pertama, kali] of BANNER) {
    const [a, b] = r.split(" – ").map((x) => Date.parse(x));
    assert.ok(NAMA.includes(n) && b > a && a <= dulu && (b - a) / 864e5 <= 50, `${n} ${r}`);
    assert.equal(kali === "1", Date.parse(pertama) === a, n);
    dulu = a;
  }
  assert.ok(banner("id").every((r) => r.every(Boolean)) && bahan("id").every((r) => r.every(Boolean)));
  for (const x of c.karakter.tabel) for (const l of ["id", "en"]) for (const r of x.data[l]) {
    assert.equal(r.length, x.kolom[l].length, `${x.judul.en}: ${r[0]}`);
    assert.ok(r.every(Boolean), `${x.judul.en}: ${r[0]}`);
  }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const u of c.update) {
    assert.equal(u.rincian.id.length, u.rincian.en.length, u.en[0]);
    u.rincian.id.forEach((s, i) => { assert.ok(!/undefined/.test(s + u.rincian.en[i]), s); assert.equal(n(s), n(u.rincian.en[i]), s); });
  }
  const url = c.karakter.tabel[0].ikon.url, ada = (b) => existsSync(new URL(`../public${b}`, import.meta.url));
  assert.deepEqual(NAMA.filter((x) => !url(x)).sort(), ["Archer", "Gilgamesh", "Rin Tohsaka", "Saber"]);
  for (const x of NAMA) if (url(x)) assert.ok(ada(url(x)), x);
  const berkas = new Set(c.update.flatMap((u) => [u.gambar.src, u.gambar.besar]));
  for (const b of [...berkas, c.gambarAtas.src, c.gambarAtas.besar]) assert.ok(ada(b), b);
  const yatim = (d, set) => readdirSync(new URL(`../public/assets/catatan/${d}/`, import.meta.url)).filter((f) => !set.has(`/assets/catatan/${d}/${f}`));
  assert.deepEqual([...yatim("hsr", berkas), ...yatim("hsr-karakter", new Set(NAMA.map(url)))], []);
});

test("Genshin Impact: kode tercatat, riwayat Permohonan dan bahan konsisten, dua bahasa berangka sama, dan gambar lengkap", async () => {
  const { existsSync, readdirSync, readFileSync } = await import("node:fs");
  const { BAHAN, BANNER, BUKU, NAMA } = await import("../src/catatan/genshin-karakter.mjs");
  const c = catatanGame("gi"), arsip = JSON.parse(readFileSync(new URL("../../worker/data/codes.json", import.meta.url), "utf8"));
  const punya = new Set([...arsip.active, ...arsip.archive].filter((k) => k.game === "gi").map((k) => k.code.toUpperCase())), kode = c.update.flatMap((u) => u.kode);
  assert.equal(new Set(kode).size, kode.length, "tak ada kode ganda");
  assert.deepEqual(kode.filter((k) => !punya.has(k.toUpperCase())), []);
  assert.equal(c.update.length, 54);
  assert.ok(c.update.every((u, i) => !i || Date.parse(c.update[i - 1].waktu) > Date.parse(u.waktu)), "terbaru dulu");
  assert.ok(c.update.every((u) => Date.parse(u.waktu) <= Date.now() && u.url.id.replace("/id/", "/en/") === u.url.en));
  assert.equal(new Set(c.update.map((u) => u.url.en)).size, 54);
  assert.equal(new Set(NAMA).size, 125);
  assert.deepEqual(BAHAN.map((b) => b[0]).sort(), NAMA.filter((n) => n !== "Traveler").sort());
  const khas = BANNER.map((r) => r[5]).filter((x) => x !== "–");
  assert.equal(new Set(khas).size, khas.length, "senjata khas tak ada yang kembar");
  let dulu = Infinity;
  for (const [n, , r, pertama, kali] of BANNER) {
    const [a, b] = r.split(" – ").map((x) => Date.parse(x));
    assert.ok(NAMA.includes(n) && b > a && a <= dulu && (b - a) / 864e5 <= 50, `${n} ${r}`);
    assert.equal(String(kali) === "1", Date.parse(pertama) === a, n);
    dulu = a;
  }
  // Tiap karakter limited punya entri di versi Permohonan pertamanya, dan tiap domain buku ada di tabel harinya.
  const baru = c.update.flatMap((u) => u.rincian.en.map((s) => /^New [45]★ character: ([^(]+) \(/.exec(s)?.[1]).filter(Boolean));
  assert.equal(new Set(baru).size, baru.length, "karakter baru tak disebut dua kali");
  for (const [n] of BANNER) if (!["Venti", "Klee", "Keqing"].includes(n)) assert.ok(baru.includes(n), n);
  const hari = c.angka.find((a) => a.judul.en === "Talent book days").baris;
  for (const [seri] of BUKU) assert.equal(hari.filter((b) => b.en.includes(`${seri} on `)).length, 1, seri);
  for (const x of c.karakter.tabel) for (const l of ["id", "en"]) for (const r of x.data[l]) {
    assert.equal(r.length, x.kolom[l].length, `${x.judul.en}: ${r[0]}`);
    assert.ok(r.every(Boolean), `${x.judul.en}: ${r[0]}`);
  }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const u of c.update) {
    assert.equal(u.rincian.id.length, u.rincian.en.length, u.en[0]);
    u.rincian.id.forEach((s, i) => { assert.ok(!/undefined/.test(s + u.rincian.en[i]), s); assert.equal(n(s), n(u.rincian.en[i]), s); });
  }
  const url = c.karakter.tabel[0].ikon.url, ada = (b) => existsSync(new URL(`../public${b}`, import.meta.url));
  assert.deepEqual(NAMA.filter((x) => !url(x)), ["Aloy"]); // karakter Horizon, bukan milik HoYoverse
  for (const x of NAMA) if (url(x)) assert.ok(ada(url(x)), x);
  const berkas = new Set(c.update.flatMap((u) => [u.gambar.src, u.gambar.besar]).filter(Boolean));
  for (const b of [...berkas, c.gambarAtas.src, c.gambarAtas.besar]) assert.ok(ada(b), b);
  const yatim = (d, set) => readdirSync(new URL(`../public/assets/catatan/${d}/`, import.meta.url)).filter((f) => !set.has(`/assets/catatan/${d}/${f}`));
  assert.deepEqual([...yatim("genshin", berkas), ...yatim("genshin-karakter", new Set(NAMA.map(url)))], []);
});

test("Zenless Zone Zero: kode tercatat, riwayat Pencarian Sinyal dan bahan konsisten, dua bahasa berangka sama, dan gambar lengkap", async () => {
  const { existsSync, readdirSync, readFileSync } = await import("node:fs");
  const { BAHAN, BANNER, NAMA } = await import("../src/catatan/zzz-karakter.mjs");
  const c = catatanGame("zzz"), arsip = JSON.parse(readFileSync(new URL("../../worker/data/codes.json", import.meta.url), "utf8"));
  const punya = new Set([...arsip.active, ...arsip.archive].filter((k) => k.game === "zzz" && k.code).map((k) => k.code.toUpperCase())), kode = c.update.flatMap((u) => u.kode);
  assert.equal(new Set(kode).size, kode.length, "tak ada kode ganda");
  assert.deepEqual(kode.filter((k) => !punya.has(k.toUpperCase())), []);
  assert.equal(c.update.length, 22);
  assert.ok(c.update.every((u, i) => !i || Date.parse(c.update[i - 1].waktu) > Date.parse(u.waktu)), "terbaru dulu");
  assert.ok(c.update.every((u) => Date.parse(u.waktu) <= Date.now() && u.url.id.replace("/id-id/", "/en-us/") === u.url.en));
  assert.equal(new Set(c.update.map((u) => u.url.en)).size, 22);
  assert.equal(new Set(NAMA).size, 65);
  assert.deepEqual(BAHAN.map((b) => b[0]).sort(), NAMA.filter((n) => n !== "Kafka").sort());
  const khas = c.karakter.tabel[0].data.en.map((r) => r[4]);
  assert.equal(new Set(khas).size, khas.length, "W-Engine khas tak ada yang kembar");
  let dulu = Infinity;
  for (const [n, , r, pertama, kali] of BANNER) {
    const [a, b] = r.split(" – ").map((x) => Date.parse(x));
    assert.ok(NAMA.includes(n) && b > a && a <= dulu && (b - a) / 864e5 <= 50, `${n} ${r}`);
    assert.equal(String(kali) === "1", Date.parse(pertama) === a, n);
    dulu = a;
  }
  // Tiap agen limited punya entri di versi pertamanya.
  const baru = c.update.flatMap((u) => u.rincian.en.map((s) => /^New [SA]-Rank Agent: (.+?) \(/.exec(s)?.[1]).filter(Boolean));
  assert.equal(new Set(baru).size, baru.length, "agen baru tak disebut dua kali");
  for (const [n] of BANNER) assert.ok(baru.includes(n), n);
  for (const x of c.karakter.tabel) for (const l of ["id", "en"]) for (const r of x.data[l]) {
    assert.equal(r.length, x.kolom[l].length, `${x.judul.en}: ${r[0]}`);
    assert.ok(r.every(Boolean), `${x.judul.en}: ${r[0]}`);
  }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const u of c.update) {
    assert.equal(u.rincian.id.length, u.rincian.en.length, u.en[0]);
    u.rincian.id.forEach((s, i) => { assert.ok(!/undefined/.test(s + u.rincian.en[i]), s); assert.equal(n(s), n(u.rincian.en[i]), s); });
  }
  const url = c.karakter.tabel[0].ikon.url, ada = (b) => existsSync(new URL(`../public${b}`, import.meta.url));
  for (const x of NAMA) assert.ok(ada(url(x)), x);
  const berkas = new Set(c.update.flatMap((u) => [u.gambar.src, u.gambar.besar]).filter(Boolean));
  for (const b of [...berkas, c.gambarAtas.src, c.gambarAtas.besar]) assert.ok(ada(b), b);
  const yatim = (d, set) => readdirSync(new URL(`../public/assets/catatan/${d}/`, import.meta.url)).filter((f) => !set.has(`/assets/catatan/${d}/${f}`));
  assert.deepEqual([...yatim("zzz", berkas), ...yatim("zzz-karakter", new Set(NAMA.map(url)))], []);
});

test("Arknights: Endfield: kode tercatat, operator dan riwayat banner konsisten, dua bahasa berangka sama, dan gambar lengkap", async () => {
  const { existsSync, readdirSync, readFileSync } = await import("node:fs");
  const { BANNER, NAMA, operator } = await import("../src/catatan/endfield-karakter.mjs");
  const c = catatanGame("endfield"), arsip = JSON.parse(readFileSync(new URL("../../worker/data/codes.json", import.meta.url), "utf8"));
  const punya = new Set([...arsip.active, ...arsip.archive].filter((k) => k.game === "endfield" && k.code).map((k) => k.code.toUpperCase()));
  assert.deepEqual(c.update.flatMap((u) => u.kode).filter((k) => !punya.has(k)), []);
  assert.equal(c.update.length, 9);
  assert.ok(c.update.every((u, i) => !i || Date.parse(c.update[i - 1].waktu) > Date.parse(u.waktu)), "terbaru dulu");
  assert.ok(c.update.every((u) => Date.parse(u.waktu) <= Date.now() && u.url.id.replace("/id-id/", "/en-us/") === u.url.en));
  assert.equal(new Set(c.update.map((u) => u.url.en)).size, 9);
  assert.equal(new Set(NAMA).size, 36);
  for (const n of NAMA) {
    const [, b, k, e] = operator(n);
    assert.ok([4, 5, 6].includes(b) && ["Guard", "Caster", "Supporter", "Defender", "Vanguard", "Striker"].includes(k) && ["Heat", "Cryo", "Electric", "Nature", "Physical"].includes(e), n);
  }
  // Tiap operator limited punya tepat satu banner Headhunt Khusus; rerun-nya datang sesudah itu, dengan senjata yang sama.
  const limited = NAMA.filter((n) => operator(n)[4] === "limited"), khusus = BANNER.filter((b) => !b[7]);
  assert.deepEqual(khusus.map((b) => b[0]).sort(), [...limited].sort());
  assert.deepEqual(khusus.map((b) => b[0]), limited, "urutan tabel operator sama dengan urutan bannernya");
  let dulu = Infinity;
  for (const [n, , , a, b, senjata, , re] of BANNER) {
    assert.ok(Date.parse(a) <= dulu && (!b || (Date.parse(b) > Date.parse(a) && (Date.parse(b) - Date.parse(a)) / 864e5 <= 40)), `${n} ${a}`);
    dulu = Date.parse(a);
    if (re) assert.ok(khusus.some((k) => k[0] === n && k[5] === senjata && Date.parse(k[3]) < Date.parse(a)), n);
  }
  khusus.forEach((b, i) => { if (i) assert.ok(b[4] <= khusus[i - 1][3], `${b[0]} tak bertumpuk`); });
  const baru = c.update.flatMap((u) => u.rincian.en.map((s) => /^New \d★ operator: (.+?) \(/.exec(s)?.[1]).filter(Boolean));
  assert.deepEqual([...baru].sort(), [...limited, "Mimino", "Purrchena"].sort());
  for (const x of c.karakter.tabel) for (const l of ["id", "en"]) for (const r of x.data[l]) {
    assert.equal(r.length, x.kolom[l].length, `${x.judul.en}: ${r[0]}`);
    assert.ok(r.every((s) => s && !/undefined/.test(s)), `${x.judul.en}: ${r[0]}`);
  }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const u of c.update) {
    assert.equal(u.rincian.id.length, u.rincian.en.length, u.en[0]);
    u.rincian.id.forEach((s, i) => { assert.ok(!/undefined/.test(s + u.rincian.en[i]), s); assert.equal(n(s), n(u.rincian.en[i]), s); });
  }
  // Jumlah Oroberyl dari event sama dengan rinciannya.
  const jumlah = c.angka.flatMap((a) => a.baris).find((b) => b.nama.en === "Oroberyl ×5,000 from events").en.match(/×[\d,]+/g).map((x) => Number(x.replace(/[×,]/g, "")));
  assert.equal(jumlah.length, 7);
  assert.equal(jumlah.reduce((a, b) => a + b), 5000);
  const url = c.karakter.tabel[0].ikon.url, ada = (b) => existsSync(new URL(`../public${b}`, import.meta.url));
  for (const x of NAMA) assert.ok(ada(url(x)), x);
  const berkas = new Set(c.update.flatMap((u) => [u.gambar.src, u.gambar.besar]));
  for (const b of [...berkas, c.gambarAtas.src, c.gambarAtas.besar]) assert.ok(ada(b), b);
  const yatim = (d, set) => readdirSync(new URL(`../public/assets/catatan/${d}/`, import.meta.url)).filter((f) => !set.has(`/assets/catatan/${d}/${f}`));
  assert.deepEqual([...yatim("endfield", berkas), ...yatim("endfield-karakter", new Set(NAMA.map(url)))], []);
});

test("Epic Seven: kode ada di riwayat resminya, hero dan riwayat banner konsisten, dua bahasa berangka sama, dan gambar lengkap", async () => {
  const { existsSync, readdirSync } = await import("node:fs");
  const { ARENA, BERPOTRET, DROP, K, MYSTIC, NAMA } = await import("../src/catatan/epic-seven-karakter.mjs");
  const { RIWAYAT_E7 } = await import("../../worker/src/riwayat-e7.mjs");
  const c = catatanGame("e7"), punya = new Set(RIWAYAT_E7.flatMap((p) => p.kode.map((k) => k.code)));
  assert.deepEqual(c.update.flatMap((u) => u.kode).filter((k) => !punya.has(k)), []);
  assert.equal(c.update.length, 25);
  assert.ok(c.update.every((u, i) => !i || Date.parse(c.update[i - 1].waktu) > Date.parse(u.waktu)), "terbaru dulu");
  assert.ok(c.update.every((u) => Date.parse(u.waktu) <= Date.now() && /^https:\/\/page\.onstove\.com\/epicseven\/global\/view\/\d{8}$/.test(u.url)));
  assert.equal(new Set(NAMA).size, 25);
  for (const [n, k, e, a, lewat, art] of K) {
    assert.ok(["Knight", "Warrior", "Thief", "Ranger", "Mage", "Soul Weaver"].includes(k) && ["Fire", "Ice", "Earth", "Light", "Dark", "Aether"].includes(e), n);
    // Hero Moonlight dan Aether lewat Mystic Summon tanpa Artifact, hero Covenant lewat Drop Rate Up dengan Artifact-nya. Renoa dibagikan gratis.
    if (n !== "Renoa") assert.equal(lewat === "Mystic Summon", ["Light", "Dark", "Aether"].includes(e), n);
    assert.equal(!art, lewat === "Mystic Summon", n);
    if (lewat === "Mystic Summon") assert.ok(MYSTIC.some((m) => m[0] === a && m[2]?.length === 1 && m[2][0] === n), `${n} di Mystic Summon`);
    // Tiap hero baru disebut sekali di update tepat pada atau sebelum tanggal keluarnya.
    const u = c.update.filter((x) => x.rincian.en.some((s) => s.startsWith(`New 5★ hero: ${n} (`)));
    assert.ok(u.length === 1 && u[0].waktu.slice(0, 10) <= a && Date.parse(a) - Date.parse(u[0].waktu) < 9 * 864e5, n);
  }
  // Mystic Summon tak pernah bertumpuk dan selalu bersambung.
  MYSTIC.forEach((m, i) => { assert.ok(m[0] < m[1], m[0]); if (i) assert.equal(m[1], MYSTIC[i - 1][0], m[0]); });
  // Hero baru tiga minggu (Politis dan Haru memang bertumpuk seminggu), rerun selalu satu minggu.
  assert.ok(DROP.filter((d) => d[4] !== "ulang").every((d) => Date.parse(d[3]) - Date.parse(d[2]) === 21 * 864e5));
  assert.ok(DROP.filter((d) => d[4] === "ulang").every((d) => Date.parse(d[3]) - Date.parse(d[2]) === 7 * 864e5));
  assert.ok(ARENA.every((a, i) => a.length === 4 && (!i || a[1] <= ARENA[i - 1][1])));
  for (const x of c.karakter.tabel) for (const l of ["id", "en"]) for (const r of x.data[l]) {
    assert.equal(r.length, x.kolom[l].length, `${x.judul.en}: ${r[0]}`);
    assert.ok(r.every((s) => s && !/undefined|NaN/.test(s)), `${x.judul.en}: ${r[0]}`);
  }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const u of c.update) {
    assert.equal(u.rincian.id.length, u.rincian.en.length, u.en[0]);
    u.rincian.id.forEach((s, i) => { assert.ok(!/undefined/.test(s + u.rincian.en[i]), s); assert.equal(n(s), n(u.rincian.en[i]), s); });
  }
  const url = c.karakter.tabel[0].ikon.url, ada = (b) => existsSync(new URL(`../public${b}`, import.meta.url));
  for (const x of BERPOTRET) assert.ok(ada(url(x)), x);
  const berkas = new Set(c.update.flatMap((u) => (u.gambar ? [u.gambar.src, u.gambar.besar] : [])));
  for (const b of [...berkas, c.gambarAtas.src, c.gambarAtas.besar]) assert.ok(ada(b), b);
  const yatim = (d, set) => readdirSync(new URL(`../public/assets/catatan/${d}/`, import.meta.url)).filter((f) => !set.has(`/assets/catatan/${d}/${f}`));
  assert.deepEqual([...yatim("epic-seven", berkas), ...yatim("epic-seven-karakter", new Set(BERPOTRET.map(url)))], []);
});

test("Pet Simulator 99: tiap update tercatat, tabel pet dan hadiah lengkap, dua bahasa berangka sama, dan gambar lengkap", async () => {
  const { existsSync, readdirSync } = await import("node:fs");
  const { BERIKON, HADIAH, urlPet } = await import("../src/catatan/pet-simulator-99-tabel.mjs");
  const c = catatanGame("petsim99"), nomor = c.update.map((u) => Number(/^https:\/\/www\.biggames\.io\/post\/pet-simulator-99-update-(\d+)$/.exec(u.url)?.[1]));
  assert.ok(nomor.at(-1) === 72 && nomor.every((n, i) => !i || nomor[i - 1] === n + 1), "tak ada nomor yang terlewat");
  for (const [i, u] of c.update.entries()) {
    // Selalu terbit hari Sabtu, dan belum ada yang ditulis sebelum terbit.
    assert.ok(new Date(u.waktu).getUTCDay() === 6 && Date.parse(u.waktu) <= Date.now(), u.en[0]);
    for (const l of ["id", "en"]) assert.ok(u[l][0].endsWith(` (Update ${nomor[i]})`), u[l][0]);
  }
  // Ringkasan otomatis dari pengumuman update yang sama tak ikut tampil, update berikutnya tampil.
  const { gabungRiwayat } = await import("../src/lib/halaman-game.mjs"), auto = (waktu) => ({ id: waktu, waktu, jenis: "update", judul: { id: "a", en: "a" }, isi: { id: "b", en: "b" }, url: "https://discord.com/channels/1/2/3" });
  const tampil = gabungRiwayat(c, [auto("2026-12-19T17:33:43.591Z"), auto("2026-12-26T17:10:00Z")], Date.parse("2026-12-27T00:00:00Z"));
  assert.deepEqual(tampil.filter((u) => u.otomatis).map((u) => u.waktu), ["2026-12-26T17:10:00Z"]);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const u of c.update) {
    assert.equal(u.rincian.id.length, u.rincian.en.length, u.en[0]);
    u.rincian.id.forEach((s, i) => { assert.ok(s && !/undefined/.test(s + u.rincian.en[i]), s); assert.equal(n(s), n(u.rincian.en[i]), s); });
  }
  for (const x of c.angka) for (const b of x.baris) assert.equal(n(b.id), n(b.en), `${x.judul.en}: ${b.nama.en ?? b.nama}`);
  for (const x of c.tabel) for (const [i, r] of x.data.id.entries()) {
    assert.ok(r.length === x.kolom.id.length && r.every((s) => s && !/undefined|NaN/.test(s)), r[0]);
    assert.equal(n(r.join(" | ")), n(x.data.en[i].join(" | ")), r[0]);
  }
  // Peringkat hadiah bersambung dari 1 sampai batas terakhirnya.
  for (const [nama, batas] of [["Most Smashed / Most Rolls", 10000], ["PSX Classic", 6000]]) {
    let akhir = 0;
    for (const [, r] of HADIAH.data.en.filter((x) => x[0] === nama)) {
      const [a, b = a] = r.replaceAll(",", "").split("-").map(Number);
      assert.equal(a, akhir + 1, `${nama} ${r}`);
      akhir = b;
    }
    assert.equal(akhir, batas, nama);
  }
  const ada = (b) => existsSync(new URL(`../public${b}`, import.meta.url)), berkas = new Set(c.update.flatMap((u) => [u.gambar.src, u.gambar.besar]));
  for (const b of [...berkas, ...BERIKON.map(urlPet)]) assert.ok(ada(b), b);
  const yatim = (d, set) => readdirSync(new URL(`../public/assets/catatan/${d}/`, import.meta.url)).filter((f) => !set.has(`/assets/catatan/${d}/${f}`));
  assert.deepEqual([...yatim("pet-simulator-99", berkas), ...yatim("pet-simulator-99-pet", new Set(BERIKON.map(urlPet)))], []);
});

test("The Legend of Neverland: riwayat banner Flower Fairy konsisten, semua versi sejak v1.23 bergambar, dan tak ada berkas yatim", async () => {
  const { existsSync, readdirSync } = await import("node:fs"), { FAIRY, POOL, potret, SEASON } = await import("../src/catatan/tlon-fairy.mjs");
  const c = catatanGame("tlon"), nama = FAIRY.map((r) => r[0]), dir = (d) => new URL(`../public/assets/catatan/${d}/`, import.meta.url);
  assert.equal(nama.length, 52);
  assert.equal(new Set(nama).size, 52);
  const elemen = Object.fromEntries(FAIRY.map((r) => [r[0], r[1]]));
  let dulu = Infinity;
  for (const [n, e, r, kali, , sejak] of FAIRY) {
    const [a, b] = r.split(" – ").map((x) => Date.parse(x));
    assert.ok(["Holy", "Water", "Fire", "Wind", "Earth"].includes(e), n);
    assert.ok(a <= b && a <= dulu && Date.parse(sejak) <= a && Number(kali) >= 1, n);
    dulu = a;
  }
  for (const [e, isi] of POOL) for (const n of isi.split(", ")) assert.equal(elemen[n], e, n);
  for (const [, n, mulai] of SEASON) assert.equal(FAIRY.find((r) => r[0] === n)?.[5], mulai, n);
  // Potret: berkasnya ada untuk yang punya, dan folder-nya tak berisi yang lain.
  const p = nama.map(potret).filter(Boolean);
  assert.deepEqual(p.map((x) => x.split("/").pop()).sort(), readdirSync(dir("tlon-fairy")).sort());
  // Versi: urut dari yang terbaru, tak ada yang dobel, dan semua sejak v1.23 punya dua ukuran gambar.
  const v = c.update.map((u) => /^v(1\.\d\d)$/.exec(u.en[0])?.[1]).filter(Boolean);
  assert.equal(new Set(v).size, v.length);
  assert.deepEqual(v, [...v].sort((a, b) => b - a));
  for (let n = 119; n <= 160; n++) assert.ok(v.includes((n / 100).toFixed(2)), `v${n / 100}`);
  for (const u of c.update) if (u.gambar) for (const b of [u.gambar.src, u.gambar.besar]) assert.ok(existsSync(new URL(`../public${b}`, import.meta.url)), b);
  assert.equal(c.update.filter((u) => u.gambar).length, 38);
});

test("Blade Odyssey: tiga kode resmi, dua masih aktif, gambarnya ada, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "blade-odyssey", c = Object.fromEntries(semuaCatatan())[id], manual = pesanManual().filter((p) => p.game === id);
  const ada = (src) => assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), src);
  const resmi = manual.flatMap((p) => p.kode.map((k) => k.code));
  assert.deepEqual([...resmi].sort(), ["ANTIMAGIC", "BLADEODYSSEYTEST", "JOURNEY"]);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi].sort());
  const { aktif } = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-22T08:00:00Z"), manual });
  assert.ok(!(aktif.get(id) ?? []).some((k) => k.code === "BLADEODYSSEYTEST"));
  for (const u of [...c.update, ...c.mendatang]) if (u.gambar) ada(u.gambar.src);
  // Tiap gambar item ada berkasnya, dan bonus/peluang di tabel sama di dua bahasa.
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.tabel) {
    assert.equal(t.data.id.length, t.data.en.length);
    t.data.en.forEach((r, i) => {
      if (t.ikon?.url(r[0])) ada(t.ikon.url(r[0]));
      r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), `${r[0]}: ${x}`));
    });
  }
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Blade Odyssey: empat halaman topik, tiap gambar dipakai dan ukurannya benar, tautan barisnya ada, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("blade-odyssey"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { gambarTopik } = await import("../src/catatan/blade-odyssey-topik.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(slug, ["builds", "leveling", "boss-rush", "races-traits"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  for (const b of baris) if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const b of baris) for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
  for (const u of c.update) assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]);
});

test("Grow Wings!: lima halaman topik, tiap gambar dipakai dan ukurannya benar, tautan barisnya ada, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("grow-wings"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { gambarTopik } = await import("../src/catatan/grow-wings-topik.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(slug, ["luck-stacking", "christmas-wish", "best-pets", "ascension", "stamina-zones"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  for (const b of baris) if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const b of baris) for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
  for (const u of c.update) assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]);
});

test("Chop a Tree: lima halaman topik, tiap gambar dipakai dan ukurannya benar, tautan barisnya ada, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("chop-a-tree-and-grow-an-egg"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { gambarTopik } = await import("../src/catatan/chop-a-tree-topik.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(slug, ["mutations", "eggs-xp", "zones-strength", "primal-titans", "points-market"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  for (const b of baris) if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const b of baris) for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
});

test("CAT HEIST: enam halaman topik, tautannya ada, gambarnya pas, rumus cans-nya cocok, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("cat-heist"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { gambarTopik, HARGA_EMOTE } = await import("../src/catatan/cat-heist-topik.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(slug, ["walkthrough", "cats", "griny", "weapons", "badges", "cans"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  const n = (s) => (s.match(/\d[\d.,:]*\d|\d/g) ?? []).map((x) => x.replace(/[.,:]/g, "")).sort().join(" ");
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  for (const b of baris) {
    if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
    assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
    for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
    if (b.ikonButir) assert.equal(b.ikonButir.length, b.butir.en.length, b.nama.en ?? b.nama);
  }
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  // Total di tabel contoh = (cans + 30) x bonus waktu x pass, dibulatkan: rumus yang ditulis di halaman cans.
  const run = c.tabel.find((x) => x.judul.en.startsWith("Sample runs")).data;
  for (const [, cans, bonus, pass, total] of run) assert.equal(Math.round((Number(cans) + 30) * Number(bonus.slice(1)) * (/2x/.test(pass) ? 2 : 1) * (/VIP/.test(pass) ? 1.2 : 1)), Number(total), total);
  // Harga toko di tabel sama dengan yang di halaman topik, dan jumlahnya cocok dengan baris "How many cans does everything cost?".
  const angka = (s) => Number(String(s).replace(/\D/g, "")), tabel = (x) => c.tabel.find((y) => y.judul.en.startsWith(x)).data.en, jumlah = (d) => d.reduce((a, x) => a + angka(x[1]), 0);
  for (const [nama, harga] of [...tabel("All cats"), ...tabel("All weapons")]) { const b = baris.find((x) => typeof x.nama === "string" && x.nama.replace(/ \(.*/, "") === nama && x.butir); assert.equal(angka(b.butir.en.at(-1)), angka(harga), nama); }
  const semua = baris.find((x) => x.nama.en === "How many cans does everything cost?"), bagian = [jumlah(tabel("All cats")), jumlah(tabel("All weapons")), Object.values(HARGA_EMOTE).reduce((a, x) => a + x, 0)];
  assert.deepEqual(semua.butir.en.map((x) => angka(x.split(": ")[1])), bagian);
  assert.equal(angka(semua.en.split(" cans")[0]), bagian.reduce((a, x) => a + x, 0));
  const { readdirSync } = await import("node:fs"), dir = new URL("../public/assets/catatan/cat-heist/", import.meta.url);
  const ikon = baris.flatMap((b) => [...(b.pajang ?? []), ...(b.ikonButir ?? []).flat()]).map((x) => x.src.split("/").at(-1));
  assert.deepEqual([...new Set([...foto.map((f) => f.src.split("/").at(-1)), ...ikon, ...slug.flatMap((x) => [`atas-${x}.webp`, `kartu-${x}.webp`])])].sort(), readdirSync(dir).sort(), "tak ada gambar yatim");
  assert.equal(new Set(foto.map((f) => f.src)).size, gambarTopik.length);
});

test("Driving Empire: tujuh halaman topik, tautannya ada, gambarnya pas, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("driving-empire"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { gambarTopik } = await import("../src/catatan/driving-empire-alat.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(slug, ["make-money", "cars-to-buy", "tuning", "best-tunes", "race-cars", "delivery", "planes"]);
  for (const a of topik) { assert.ok(a.baris.length >= 10, a.kelas.slug); assert.equal(typeof a.kelas.nama, "string", "nama di kartu topik = satu teks"); }
  const n = (s) => (s.match(/\d[\d.,:]*\d|\d/g) ?? []).map((x) => x.replace(/[.,:]/g, "")).sort().join(" ");
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  for (const b of baris) {
    if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
    assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
    for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
    if (b.ikonButir) assert.equal(b.ikonButir.length, b.butir.en.length, b.nama.en ?? b.nama);
  }
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const v of c.panduan.daftar) for (const k of v.kelas) assert.ok(slug.includes(k), k);
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  // Tiap foto dipakai sekali, dan tak ada berkas yatim di foldernya.
  assert.equal(new Set(foto.map((f) => f.src)).size, foto.length);
  assert.deepEqual(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)).sort(), [...gambarTopik].sort());
  const { readdirSync } = await import("node:fs"), dir = new URL("../public/assets/catatan/driving-empire/", import.meta.url);
  const semua = new Set(JSON.stringify(c).match(/\/assets\/catatan\/driving-empire\/[a-z0-9-]+\.webp/g).map((x) => x.split("/").at(-1)));
  assert.deepEqual(readdirSync(dir).filter((x) => !semua.has(x)), [], "tak ada gambar yatim");
  // Waktu mobil di tabel utama sama dengan yang disebut di halaman mobil balap.
  const teks = topik.find((a) => a.kelas.slug === "race-cars").baris.flatMap((b) => [b.en, ...(b.butir?.en ?? [])]).join(" ");
  for (const [judul, mobil] of [["Fastest Drag Race cars", ["2027 Driving Empire Firework Car", "Dodge Challenger SRT Demon 170", "Devel Sixteen DE Edition"]], ["Fastest Highway cars", ["Devel Sixteen DE Edition", "Koenigsegg Sadair's Spear", "2027 Driving Empire Firework Car", "Zenvo Aurora Agil"]]])
    for (const m of mobil) assert.ok(teks.includes(c.tabel.find((x) => x.judul.en === judul).data.en.find((x) => x[0] === m)[1]), m);
});

test("Reverse: 1999: dua halaman topik, tautannya ada, gambarnya pas, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("r1999"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { gambarTopik } = await import("../src/catatan/reverse-1999-topik.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(slug, ["limited-teams", "team-rotations"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  for (const b of c.angka.flatMap((a) => a.baris)) { const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" "); if (!/WIB/.test(b.id)) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama); }
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  for (const b of baris) if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const b of baris) for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
  // 17 tim, masing-masing dengan deretan karakter, Psychube, dan minimal tiga ronde. Karakter kolaborasi tidak digambar.
  const tim = topik[1].baris.filter((x) => x.langkah);
  assert.equal(tim.length, 17);
  for (const x of tim) { assert.ok(x.langkah.id.length >= 3 && x.foto.length === 1 && x.butir.en[0].startsWith("Psychube: "), x.nama.en ?? x.nama); }
  const { readdirSync } = await import("node:fs"), dir = new URL("../public/assets/catatan/r1999-tim/", import.meta.url);
  assert.deepEqual(readdirSync(dir).sort(), [...gambarTopik, ...slug.flatMap((x) => [`atas-${x}`, `kartu-${x}`])].map((x) => `${x}.webp`).sort(), "tak ada gambar yatim");
});

test("Sword x Staff: dua belas halaman topik, tautannya ada, gambarnya pas, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("sxs"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { gambarTopik } = await import("../src/catatan/sword-x-staff-alat.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(slug, ["beginner", "classes", "duelist", "sorcerer", "knight", "sage", "gear", "relics", "fantomons", "exploration", "dungeons", "seasons"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  for (const b of c.angka.flatMap((a) => a.baris)) { const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" "); if (!/WIB|\b\d\d\.\d\d\b/.test(b.id)) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama); }
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  for (const b of baris) if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const b of baris) for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
  // Karakter kolaborasi (KONOSUBA!, Tensura, Luo Tianyi, Vegetables Fairy) tidak disebut di halaman topik.
  assert.ok(!/Megumin|Kazuma|Aqua|Darkness(?! Descends)|Luo Tianyi|Yan He|Rimuru/.test(JSON.stringify(topik)));
  const { readdirSync } = await import("node:fs"), dir = new URL("../public/assets/catatan/sxs-topik/", import.meta.url);
  assert.deepEqual(readdirSync(dir).sort(), [...gambarTopik, ...slug.flatMap((x) => [`atas-${x}`, `kartu-${x}`])].map((x) => `${x}.webp`).sort(), "tak ada gambar yatim");
});

test("Wuthering Waves: halaman topik, gambar dan animasinya pas, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("wuwa"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { LAYAR, SENJATA_BESAR, animasi, senjata } = await import("../src/catatan/wuwa-topik-alat.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(slug, ["anna", "mornye", "aemeath", "denia", "qingxiao", "hiyuki", "yangyang-xuanling", "hsin", "suoming", "shorekeeper", "jingran", "iuno", "lynae", "luuk-herssen", "suisui", "chisa", "lily", "lucilla", "sigrika", "qiuyuan", "cartethyia", "phrolova", "game-of-fate", "endstate-matrix", "versions", "beginner"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  const baris = topik.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []), video = foto.filter((f) => f.video);
  for (const b of c.angka.flatMap((a) => a.baris)) if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
  const n = (s) => (s.match(/\d[\d.,:]*\d|\d/g) ?? []).map((x) => x.replace(/[.,:]/g, "")).sort().join(" ");
  for (const b of baris) { assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama); for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); } }
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  const berkas = (src) => new URL(`../public${src}`, import.meta.url), ukuran = async (src) => { const m = await sharp(berkas(src).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  // Animasi skill: MP4 kecil dengan indeks di depan (moov sebelum mdat), jadi mulai main sebelum seluruh berkasnya terunduh.
  const { readdirSync, readFileSync } = await import("node:fs");
  assert.deepEqual([...new Set(video.map((f) => f.video.split("/").at(-1).slice(0, -4)))].sort(), [...animasi].sort());
  for (const f of video) { const isi = readFileSync(berkas(f.video)); assert.equal(isi.toString("latin1", 4, 8), "ftyp", f.video); assert.ok(isi.length < 400 * 1024, f.video); assert.ok(isi.indexOf("moov") < isi.indexOf("mdat"), f.video); assert.equal(f.src, f.video.replace(".mp4", ".webp")); }
  // Resonator kolaborasi tidak digambar.
  assert.ok(!foto.some((f) => /Lucy|Rebecca/.test(f.en)));
  assert.deepEqual(readdirSync(berkas("/assets/catatan/wuwa-topik/")).sort(), [...animasi.flatMap((x) => [`${x}.mp4`, `${x}.webp`]), ...Object.keys(SENJATA_BESAR).map((x) => senjata(x, "", "").src.split("/").at(-1)), ...Object.keys(LAYAR).map((x) => `${x}.webp`), ...slug.flatMap((x) => [`atas-${x}.webp`, `kartu-${x}.webp`])].sort(), "tak ada gambar yatim");
  assert.equal(new Set(foto.filter((f) => f.src.includes("/senjata-")).map((f) => f.src)).size, Object.keys(SENJATA_BESAR).length);
  assert.equal(new Set(foto.filter((f) => !f.video && /\/(dadu|matriks)-|\/mornye-foto/.test(f.src)).map((f) => f.src)).size, Object.keys(LAYAR).length);
});

test("Wuthering Waves: ikon halaman topik ada berkasnya, dipakai semua, jumlahnya pas dengan butirnya, dan tidak memajang karakter kolaborasi", async () => {
  const { GAMBAR, TANPA, slug } = await import("../src/catatan/wuwa-ikon.mjs"), { ikonTeks } = await import("../src/catatan/wuwa-topik-alat.mjs"), sharp = (await import("sharp")).default, { readdirSync } = await import("node:fs");
  const topik = catatanGame("wuwa").angka.filter((a) => a.soal === "kelas"), baris = topik.flatMap((a) => a.baris), D = new URL("../public/assets/catatan/", import.meta.url);
  const semua = [...baris.flatMap((b) => [...(b.pajang ?? []), ...(b.ikonButir ?? []).flat(), ...(b.ikonTeks ?? []).flatMap(Object.values)]), ...topik.flatMap((a) => a.kelas.ikonFakta.flatMap(Object.values))];
  for (const b of baris) for (const l of [b.ikonButir, b.ikonTeks]) if (l) assert.equal(l.length, b.butir.en.length, b.nama.en ?? b.nama);
  // Ikon di dalam teks harus ketemu namanya di kedua bahasa.
  for (const b of baris) b.ikonTeks?.forEach((p, i) => { for (const k of Object.keys(p)) for (const l of ["id", "en"]) assert.ok(b.butir[l][i].includes(k), `${k}: ${b.butir[l][i]}`); });
  assert.ok(!semua.some((x) => /Lucy|Rebecca/.test(x.nama) || /lucy|rebecca/.test(x.src)));
  const berkas = readdirSync(new URL("wuwa-ikon/", D)).sort();
  assert.deepEqual(berkas, GAMBAR.map((x) => `${slug(x)}.webp`).sort(), "semua ikon ada berkasnya");
  assert.deepEqual([...new Set(semua.filter((x) => !x.potret).map((x) => x.src.split("/").at(-1)))].sort(), berkas, "tak ada ikon yatim");
  for (const x of TANPA) assert.ok(!GAMBAR.includes(x), x);
  for (const x of berkas) { const m = await sharp(new URL(`wuwa-ikon/${x}`, D).pathname).metadata(); assert.deepEqual([m.width, m.height], [96, 96], x); }
  const potret = new Set(readdirSync(new URL("wuwa-karakter/", D)));
  for (const x of semua.filter((y) => y.potret)) assert.ok(potret.has(x.src.split("/").at(-1)), x.nama);
  // "Tacet Discords" bukan senjata Discord, dan tingkat bahan mengikuti keluarga yang disebut.
  assert.deepEqual(Object.keys(ikonTeks("Mech Core: Tacet Discords, LF ×29 and FF ×61. About 3 Shell Credits.")), ["Shell Credit", "LF", "FF"]);
  assert.equal(ikonTeks("Exoswarm Core: LF ×29").LF.nama, "LF Exoswarm Core");
});

test("Grimwilds: ikon skill di halaman class ada berkasnya, semuanya dipakai, dan jumlahnya pas dengan butirnya", async () => {
  const { IKON, berkasIkon } = await import("../src/catatan/grimwilds-ikon.mjs"), sharp = (await import("sharp")).default, { readdirSync } = await import("node:fs");
  const D = new URL("../public/assets/catatan/grimwilds-ikon/", import.meta.url), baris = catatanGame("grimwilds").angka.filter((a) => a.soal === "kelas").flatMap((a) => a.baris);
  for (const b of baris) if (b.ikonButir) { assert.equal(b.ikonButir.length, b.butir.en.length, b.nama.en ?? b.nama); assert.ok(b.ikonButir.every((x) => x.length === 1), `${b.nama.en ?? b.nama}: tiap butir punya ikon`); }
  const berkas = readdirSync(D).sort();
  assert.deepEqual(berkas, IKON.map(berkasIkon).sort(), "semua ikon ada berkasnya");
  assert.deepEqual([...new Set(baris.flatMap((b) => [...(b.pajang ?? []), ...(b.ikonButir ?? []).flat()]).map((x) => x.src.split("/").at(-1)))].sort(), berkas, "tak ada ikon yatim");
  for (const x of berkas) { const m = await sharp(new URL(x, D).pathname).metadata(); assert.ok(m.width >= 38 && m.height >= 38, `${x}: ${m.width}x${m.height}`); }
});

test("Epic Seven: delapan halaman topik, tautannya ada, gambarnya pas, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("e7"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { gambarTopik } = await import("../src/catatan/epic-seven-alat.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(slug, ["beginner", "hero-picks", "hunts", "gear", "abyss", "endgame-pve", "pvp", "resources"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  for (const b of c.angka.flatMap((a) => a.baris)) { const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" "); if (!/WIB|\b\d\d\.\d\d\b/.test(b.id)) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama); }
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  for (const b of baris) if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const b of baris) for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
  // Hero kolaborasi tidak digambar.
  assert.ok(!foto.some((f) => /Haru|Renoa|Mei Lin|Emilia/.test(f.en)));
  const { readdirSync } = await import("node:fs"), dir = new URL("../public/assets/catatan/e7-topik/", import.meta.url);
  assert.deepEqual(readdirSync(dir).sort(), [...gambarTopik, ...slug.flatMap((x) => [`atas-${x}`, `kartu-${x}`])].map((x) => `${x}.webp`).sort(), "tak ada gambar yatim");
});

test("Anime Crusaders X: lima halaman topik, tautannya ada, gambarnya pas, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("anime-crusaders"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { gambarTopik } = await import("../src/catatan/anime-crusaders-topik.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(slug, ["snowfall-siege", "frozen-sigils", "skill-tree", "macro", "builds"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  for (const b of c.angka.flatMap((a) => a.baris)) { const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).sort().join(" "); assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama); }
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  for (const b of baris) if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const b of baris) for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
});

test("Towers of Fortune: tiga halaman topik, tautannya ada, gambarnya pas, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("towers-of-fortune"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { gambarTopik, RANK } = await import("../src/catatan/towers-fortune-topik.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(slug, ["best-classes", "weapons-combat", "ranked"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  for (const b of c.angka.flatMap((a) => a.baris)) { const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" "); assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama); }
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  for (const b of baris) if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  // 100 SR per tingkat: 873 dan 763 = Gold, 1186 = Platinum 3, 1930 dan 1958 = Grandmaster 2, 2023 = Grandmaster 3 (layar game dan laporan pemain).
  const rank = (sr) => { const x = RANK.findLast((q) => sr >= q.dari); return `${x.nama} ${Math.min(3, Math.floor((sr - x.dari) / 100) + 1)}`; };
  assert.deepEqual([763, 873, 1186, 1930, 1958, 2023].map(rank), ["Gold 2", "Gold 3", "Platinum 3", "Grandmaster 2", "Grandmaster 2", "Grandmaster 3"]);
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const b of baris) for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
});

test("Fish for Secret Animals: tiga halaman topik, tautannya ada, gambarnya pas, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("fish-for-secret-animals"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { gambarTopik } = await import("../src/catatan/fish-secret-topik.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(slug, ["leviathans", "world-2", "prestige"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  for (const b of c.angka.flatMap((a) => a.baris)) { const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" "); assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama); }
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  for (const b of baris) if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  // Boost Prestige = 1 + 0,18 x tingkat, dicocokkan dengan dua layar di dalam game (8: x2.44, 50: x10).
  for (const x of topik[2].baris.flatMap((b) => b.butir?.en ?? []).filter((x) => /^Prestige \d+: x/.test(x))) { const [, p, k] = x.match(/^Prestige (\d+): x([\d.]+)/); assert.ok(Math.abs(1 + 0.18 * p - k) < 1e-9, x); }
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const b of baris) for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
});

test("Zombie Castle Defense: sembilan kode resmi ada di riwayat update, enam halaman topik, gambar dan ukurannya benar, angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "zombie-castle-defense", c = catatanGame(id), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  const { gambarPanduan } = await import("../src/catatan/zombie-castle-gambar.mjs"), sharp = (await import("sharp")).default;
  const resmi = pesanManual().filter((p) => p.game === id), kode = resmi.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(kode.length, 9);
  assert.deepEqual(resmi.filter((p) => p.mati).map((p) => p.kode[0].code), ["RELEASE"]);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...kode].sort());
  for (const e of c.ejaan) assert.ok(kode.includes(e.kode), e.kode);
  assert.deepEqual(slug, ["guns", "attachments", "world-route", "cores-runes", "dungeon-relics", "genie-luck"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  for (const b of baris) if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarPanduan].sort());
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of foto) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const u of c.update) if (u.gambar) assert.deepEqual(await ukuran(u.gambar.src), [u.gambar.lebar, u.gambar.tinggi]);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const b of baris) {
    assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
    for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
  }
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); u.rincian?.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) for (const r of t.data) for (const l of ["id", "en"]) assert.equal(r.length, t.kolom[l].length, `${t.judul.en}: ${r[0]}`);
  // DPS dasar = damage x tembakan per menit / 60. "Pistol terbaik" (tabel editan pemain, 20 sampai 22 Des) harus tetap tidak lolos.
  const dps = c.tabel[0].data.map(([nama, d, m]) => [nama, (parseFloat(d) * 1000 * Number(m)) / 60]);
  assert.deepEqual(dps.sort((a, b) => b[1] - a[1]).slice(0, 2).map((x) => x[0]), ["SPAS-12", "Deagle"]);
});

test("CHAOS TANKS: kodenya pernah ada di deskripsi resmi, gambarnya ada, dan angkanya sama di dua bahasa", async () => {
  const { existsSync, readFileSync } = await import("node:fs");
  const c = catatanGame("chaos-tanks"), teks = readFileSync(new URL("../../worker/data/roblox-deskripsi/riwayat-2026-12.jsonl", import.meta.url), "utf8")
    .split("\n").filter((l) => l.includes('"game":"chaos-tanks"')).map((l) => JSON.parse(l).teks).join("\n");
  for (const k of c.update.flatMap((u) => u.kode)) assert.ok(teks.includes(k), k);
  for (const g of c.gambar) assert.ok(existsSync(new URL(`../public${g.src}`, import.meta.url)), g.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,:]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id.replace(/(\d)\.(\d\d) (WIB|waktu)/g, "$1:$2 $3")), n(b.en), b.nama.en ?? b.nama);
  for (const x of [...c.lain, ...c.update]) assert.equal(n(x.id[1]), n(x.en[1]), x.en[0]);
});

test("Kizuna: 36 kode resmi, LATECHRISTMAS menggantikan dua kode lama, gambarnya ada, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const c = catatanGame("kizuna"), manual = pesanManual().filter((p) => p.game === "kizuna"), resmi = manual.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 39); // MERRYCHRISTMAS, RIPMYWIFI, dan LATECHRISTMAS diumumkan dua kali
  assert.equal(new Set(resmi).size, 36);
  assert.ok(!resmi.includes("CONTENTCREATOR")); // khusus content creator
  for (const k of c.update.flatMap((u) => u.kode)) assert.ok(resmi.includes(k), k);
  const aktif = (now) => (kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(now), manual: manual.filter((p) => Date.parse(p.waktu) <= Date.parse(now)) }).aktif.get("kizuna") ?? []).map((k) => k.code).sort();
  assert.deepEqual(aktif("2026-12-22T09:00:00Z"), ["MERRYCHRISTMAS", "RIPMYWIFI"]);
  assert.deepEqual(aktif("2026-12-26T22:59:00Z"), ["LATECHRISTMAS", "MERRYCHRISTMAS", "RIPMYWIFI"]);
  assert.deepEqual(aktif("2026-12-26T23:00:00Z"), ["LATECHRISTMAS"]);
  assert.deepEqual(aktif("2027-01-02T21:00:00Z"), ["HAPPYNEWYEARS", "LATECHRISTMAS"]);
  assert.deepEqual(aktif("2027-01-02T22:00:00Z"), ["HAPPYNEWYEARS"]);
  assert.deepEqual(aktif("2027-01-07T22:00:00Z"), []);
  for (const u of c.update) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  // Jam WIB dan UTC memang beda angka: dibuang dulu.
  const tanpaJam = (s) => s.replace(/jam \d\d\.\d\d WIB|at \d\d:\d\d UTC/g, "");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(tanpaJam(b.id)), n(tanpaJam(b.en)), b.nama.en ?? b.nama);
  for (const x of c.lain) assert.equal(n(x.id[1]), n(x.en[1]), x.en[0]);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
});

test("Deceive: lima kode resmi yang semuanya aktif, gambarnya ada, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const c = catatanGame("deceive"), manual = pesanManual().filter((p) => p.game === "deceive"), resmi = manual.flatMap((p) => p.kode.map((k) => k.code)).sort();
  assert.deepEqual(resmi, ["3MDECEIVE", "BETA", "COMMUNITY", "Christmas2026", "DECEIVE"]);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), resmi);
  assert.deepEqual(kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-22T10:00:00Z"), manual }).aktif.get("deceive").map((k) => k.code).sort(), resmi);
  for (const u of c.update) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
});

test("Get A Grip: 13 kode resmi, cuma CHRISTMAS yang aktif, gambarnya ada, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const c = catatanGame("get-a-grip"), manual = pesanManual().filter((p) => p.game === "get-a-grip"), resmi = manual.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(new Set(resmi).size, 13);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi].sort());
  const h = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-24T10:00:00Z"), manual });
  assert.deepEqual(h.aktif.get("get-a-grip").map((k) => [k.code, !!k.cekKuota]).sort(), [["CHRISTMAS", false]]);
  for (const u of c.update) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
});

test("Toilet Tower Defense: kode resminya benar, potret dan gambarnya ada, dan angkanya sama di dua bahasa", async () => {
  const { existsSync, readdirSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const { POTRET, potret } = await import("../src/catatan/toilet-tower-defense.mjs");
  const c = catatanGame("toilet-tower-defense"), manual = pesanManual().filter((p) => p.game === "toilet-tower-defense"), resmi = manual.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(new Set(resmi).size, 14);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), manual.filter((p) => p.waktu > "2026").flatMap((p) => p.kode.map((k) => k.code)).sort());
  const h = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-24T12:00:00Z"), manual });
  assert.deepEqual(h.aktif.get("toilet-tower-defense").map((k) => k.code).sort(), ["ChristmasEve", "ChristmasXP", "TVMenAura"]);
  assert.equal(h.mati.find((k) => k.code === "PlzMythic").reward, "300 Coins");
  assert.ok(!h.mati.some((k) => k.code === "REBALANCE"), "REBALANCE tak pernah dinyatakan mati oleh developer");
  // Tiap potret dipakai di tabel, dan tiap berkas punya pemilik.
  const nama = new Set(c.tabel.filter((t) => t.ikon).flatMap((t) => t.data.en.map((r) => r[0])));
  for (const n of POTRET) assert.ok(nama.has(n), n);
  assert.deepEqual([...POTRET].map((n) => potret(n).split("/").pop()).sort(), readdirSync(new URL("../public/assets/catatan/ttd-unit/", import.meta.url)).sort());
  for (const u of c.update) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  // Baris "2x tiap akhir pekan" berisi jam WIB di versi Indonesia dan UTC di versi Inggris.
  for (const t of c.angka) for (const b of t.baris) if (b.nama.en !== "2x every weekend") assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
});

test("Blox Fruits: kode resmi lama hanya mengonfirmasi, kode mati tetap mati, gambarnya ada, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const c = catatanGame("bloxfruits"), manual = pesanManual().filter((p) => p.game === "bloxfruits"), resmi = new Set(manual.flatMap((p) => p.kode.map((k) => k.code)));
  for (const k of c.update.flatMap((u) => u.kode)) assert.ok(resmi.has(k), k);
  const h = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-24T13:00:00Z"), manual });
  assert.equal(h.aktif.get("bloxfruits"), undefined);
  assert.deepEqual(h.lama.get("bloxfruits").map((k) => k.code).sort(), ["EASTEREXP", "fudd10"]);
  assert.equal(h.mati.filter((k) => k.game === "bloxfruits").length, 6);
  const topik = c.angka.filter((x) => x.kelas);
  assert.deepEqual(topik.map((x) => x.kelas.slug), ["lairs", "krampus", "relics", "skill-trees", "chef"]);
  const angka = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const b of c.angka.flatMap((x) => x.baris)) for (const d of [b.butir, b.langkah].filter(Boolean)) {
    assert.equal(d.id.length, d.en.length, b.nama.en ?? b.nama);
    d.id.forEach((r, i) => assert.equal(angka(r), angka(d.en[i]), r));
  }
  for (const g of [...c.gambar, ...c.update.map((u) => u.gambar).filter(Boolean)]) assert.ok(existsSync(new URL(`../public${g.src}`, import.meta.url)), g.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
});

test("Evade: satu kode resmi aktif, kode mati tetap mati, gambarnya ada, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const c = catatanGame("evade"), manual = pesanManual().filter((p) => p.game === "evade"), resmi = new Set(manual.flatMap((p) => p.kode.map((k) => k.code)));
  assert.equal(resmi.size, 23);
  const dibacaBot = ["HAPPYXMAS26"]; // #change-log 25 Des 2026: masuk lewat bot, jadi tak ada di daftar manual
  for (const k of c.update.flatMap((u) => u.kode)) assert.ok(resmi.has(k) || dibacaBot.includes(k), k);
  const h = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-24T13:00:00Z"), manual });
  assert.deepEqual(h.aktif.get("evade").map((k) => [k.code, k.reward, !!k.cekKuota]), [["WINTERISHERE2026", "300 Tokens & 15 Points", false]]);
  assert.equal(h.mati.filter((k) => k.game === "evade").length, 22);
  for (const x of ["901", "hdc_roblox", "therealdeal"]) assert.ok(!resmi.has(x), x);
  for (const u of c.update) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
});

test("Survive Dr Doom: sepuluh kode resmi, hanya kode like yang tersisa, gambarnya ada, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord, batasSemuaMati, matiBersama } = await import("../../worker/src/sources/discord-resmi.mjs");
  const c = catatanGame("survive-dr-doom"), manual = pesanManual().filter((p) => p.game === "survive-dr-doom"), resmi = [...new Set(manual.flatMap((p) => p.kode.map((k) => k.code)))];
  assert.equal(resmi.length, 10);
  const dibacaBot = ["13KLIKES", "ODINBROTHERS", "UPDATE6-15MIN", "YUKON100"]; // #codes 26 Des 2026: masuk lewat bot, jadi tak ada di daftar manual
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi, ...dibacaBot].sort());
  const aktif = (now) => (kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(now), manual }).aktif.get("survive-dr-doom") ?? []).map((k) => k.code).sort();
  assert.deepEqual(aktif("2026-12-26T02:31:00Z"), ["10KLIKES", "11KLIKES", "12KLIKES", "GOODLUCK"]);
  assert.deepEqual(aktif("2026-12-26T05:01:00Z"), ["10KLIKES", "11KLIKES", "12KLIKES"]);
  // Kartu Roblox lama di pengumuman Update 6 tak boleh menghidupkan lagi kode Holiday Update.
  const kartu = { game: "survive-dr-doom", platform: "roblox", waktu: "2026-12-26T19:00:43.472Z", kode: ["HAPPYHOLIDAYS", "KRAMPUS", "UPDATE5!", "UPDATE5-15MIN"].map((code) => ({ code })) };
  assert.deepEqual(kodeDiscord({ pesan: [kartu] }, { platform: "roblox", now: Date.parse("2026-12-26T20:00:00Z"), manual }).aktif.get("survive-dr-doom").map((k) => k.code).sort(), ["10KLIKES", "11KLIKES", "12KLIKES"]);
  const batas = batasSemuaMati({ platform: "roblox", manual });
  assert.equal(matiBersama({ game: "survive-dr-doom", firstSeenAt: "2026-12-23T21:01:53Z" }, batas), true); // 8KLIKES di Den
  for (const u of c.update) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
});

test("Huss Valley: 18 kode resmi semuanya tercatat, HUSSMASS aktif, gambarnya ada, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const c = catatanGame("escape-huss-valley"), manual = pesanManual().filter((p) => p.game === "escape-huss-valley"), kode = manual.flatMap((p) => p.kode);
  assert.equal(kode.length, 18);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), kode.map((k) => k.code).sort());
  assert.ok(kode.every((k) => !k.endsAt), "tak ada tanggal berakhir yang disebut developer");
  const hadiah = Object.fromEntries(kode.map((k) => [k.code, k.reward]));
  assert.equal(hadiah.HUSSMASS, null);
  assert.equal(hadiah.HUSSYORK, "100 Gems");
  const aktif = (kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-25T11:00:00Z"), manual }).aktif.get("escape-huss-valley") ?? []).map((k) => k.code);
  for (const k of ["HUSSMASS", "ITSCHRISTMAS", "ADVENT", "THANKSGIVING"]) assert.ok(aktif.includes(k), k);
  for (const u of c.update) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
});

test("Skibidi Tower Defense: 14 kode resmi tercatat, superbased dan CHRISTMAS2026 aktif, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "skibidi-tower-defense", c = catatanGame(id), manual = pesanManual().filter((p) => p.game === id), kode = manual.flatMap((p) => p.kode);
  assert.equal(kode.length, 14);
  const dariBot = ["SORRYFORDELAY", "HAPPY2027", "SORRYFORTHENERFS", "CLOCKWORK2"]; // HERBERT'S VISION 0.2, dibaca bot dari #sub-news
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...kode.map((k) => k.code), ...dariBot].sort());
  const aktif = Object.fromEntries((kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-25T12:00:00Z"), manual }).aktif.get(id) ?? []).map((k) => [k.code, k.reward]));
  assert.equal(aktif.superbased, "1000 Snowflakes");
  assert.equal(aktif.CHRISTMAS2026, "1,000 Snowflakes");
  for (const e of c.ejaan) assert.ok(e.kode in aktif, e.kode);
  const unit = c.tabel.find((t) => t.judul.en === "Units and where they came from"), potret = unit.data.en.map((r) => unit.ikon.url(r[0])).filter(Boolean);
  assert.equal(potret.length, 43);
  assert.equal(new Set(potret).size, 43);
  for (const b of potret) assert.ok(existsSync(new URL(`../public${b}`, import.meta.url)), b);
  for (const u of c.update) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
});

test("Skibidi Tower Defense: enam halaman topik, tiap gambar dan ikon dipakai dan ukurannya benar, angkanya sama di dua bahasa", async () => {
  const { gambarTopik } = await import("../src/catatan/skibidi-td-topik.mjs"), sharp = (await import("sharp")).default, c = catatanGame("skibidi-tower-defense");
  assert.deepEqual(c.angka.filter((a) => a.soal === "kelas").map((a) => a.kelas.slug), ["new-year", "beginner", "units", "traits", "watchman-of-doom", "trading"]);
  assert.equal(c.angka.find((a) => a.kelas?.slug === "new-year").selesai, "2027-01-08T18:00:28Z");
  const { existsSync, readdirSync } = await import("node:fs"), baris = c.angka.flatMap((a) => a.baris), patch = c.tabel[0];
  const ikon = [...baris.flatMap((b) => [...(b.pajang ?? []), ...(b.ikonButir ?? []).flat()]).map((x) => x.src), ...patch.data.en.map((r) => patch.ikon.url(r[0]))];
  for (const x of ikon) assert.ok(existsSync(new URL(`../public${x}`, import.meta.url)), x);
  assert.deepEqual([...new Set(ikon.filter((x) => x.includes("/ikon/")).map((x) => x.split("/").at(-1)))].sort(), readdirSync(new URL("../public/assets/catatan/skibidi-tower-defense/ikon/", import.meta.url)).filter((x) => x.endsWith(".webp")).sort());
  for (const b of baris) if (b.ikonButir) assert.equal(b.ikonButir.length, b.butir.en.length, b.nama.en ?? b.nama);
  for (const a of c.angka) if (a.kelas) assert.equal(typeof a.kelas.nama, "string", a.kelas.slug); // dipakai langsung di jejak halaman dan daftar panduan
  const foto = c.angka.flatMap((a) => a.baris).flatMap((b) => b.foto ?? []);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  for (const f of foto) {
    const m = await sharp(new URL(`../public${f.src}`, import.meta.url).pathname).metadata();
    assert.deepEqual([m.width, m.height], [f.lebar, f.tinggi], f.src);
  }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const t of c.angka) for (const b of t.baris) for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
});

test("Meme Defense: kode di riwayat update sama dengan kode resminya, tiap gambar ada, dan angkanya sama di dua bahasa", async () => {
  const { existsSync, readdirSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "meme-defense", c = catatanGame(id), resmi = new Set(pesanManual().filter((p) => p.game === id).flatMap((p) => p.kode.map((k) => k.code)));
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi].sort());
  for (const e of c.ejaan) assert.ok(resmi.has(e.kode), e.kode);
  const kelas = c.angka.flatMap((a) => (a.kelas ? [{ src: a.kelas.gambar }, a.kelas.utama] : []));
  const dipakai = new Set([...c.angka.flatMap((a) => a.baris.flatMap((b) => b.foto ?? [])), ...c.update.map((u) => u.gambar).filter(Boolean), ...kelas].map((f) => f.src));
  for (const s of dipakai) assert.ok(existsSync(new URL(`../public${s}`, import.meta.url)), s);
  assert.deepEqual(readdirSync(new URL("../public/assets/catatan/meme-defense/", import.meta.url)).filter((f) => !dipakai.has(`/assets/catatan/meme-defense/${f}`)), [], "gambar yatim");
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const a of c.angka) for (const b of a.baris) {
    assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
    for (const d of [b.butir, b.langkah].filter(Boolean)) d.id.forEach((x, i) => assert.equal(n(x), n(d.en[i]), x));
    for (const f of b.foto ?? []) assert.equal(n(f.id), n(f.en), f.src);
  }
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); u.rincian?.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const x of c.tabel) x.data.en.forEach((r, i) => r.forEach((s, k) => assert.equal(n(x.data.id[i][k]), n(s), s)));
});

test("Practical Basketball: 4 kode Desember aktif, 500KMEMBERS mungkin habis, sisanya mati, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "practical-basketball", c = catatanGame(id), manual = pesanManual().filter((p) => p.game === id);
  const d = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-25T15:00:00Z"), manual });
  assert.deepEqual(d.aktif.get(id).map((k) => k.code).sort(), ["CHRISTMAS2026", "QUICKUPDATE", "XMAS2026", "XMASUPDATE"]);
  assert.equal(d.aktif.get(id).find((k) => k.code === "XMAS2026").reward, "30,000 Coins, 100 Tickets, 2x Coins, Badges, Rep (5 Games Each)");
  const resmi = manual.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 16);
  assert.deepEqual(manual.filter((p) => p.kode.some((k) => k.cek)).flatMap((p) => p.kode.map((k) => k.code)), ["500KMEMBERS"]);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi].sort());
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  assert.equal(c.angka.find((a) => a.judul.en.startsWith("All 18 takeovers")).baris.length, 18);
  const syarat = c.angka.filter((a) => a.judul.en.startsWith("Badge requirements"));
  assert.equal(syarat.reduce((n, a) => n + a.baris.length, 0), 27, "jumlah badge di deskripsi panduannya");
  const ikon = c.tabel[0].data.en.map((r) => c.tabel[0].ikon.url(r[0])).filter(Boolean);
  assert.equal(ikon.length, 4);
  for (const b of [...ikon, ...c.update.flatMap((u) => (u.gambar ? [u.gambar.src] : []))]) assert.ok(existsSync(new URL(`../public${b}`, import.meta.url)), b);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
});

test("Fish for Secret Animals: 20 kode resmi aktif dengan ejaan aslinya, tabel lengkap, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "fish-for-secret-animals", c = catatanGame(id), manual = pesanManual().filter((p) => p.game === id);
  const d = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-30T10:00:00Z"), manual });
  const aktif = [...d.aktif.get(id), ...d.lama.get(id)]; // 7 kode pertama lewat 30 hari: pengumumannya tinggal mengonfirmasi catatan sumber lain
  assert.deepEqual([d.aktif.get(id).length, d.lama.get(id).length], [13, 7]);
  assert.equal(aktif.find((k) => k.code === "FISHFORANIMALS").reward, "3 Rainbow Worms and 1 Jackpot Bait");
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), aktif.map((k) => k.code).sort());
  for (const e of c.ejaan) assert.ok(aktif.some((k) => k.code === e.kode), e.kode);
  assert.deepEqual(c.tabel.map((x) => x.data.en.length), [36, 18, 5]);
  assert.deepEqual(c.tabel[0].data.id[2], ["Gold Rod", "$1.700, x1,61"]);
  assert.equal(c.angka.find((a) => a.judul.en.startsWith("Every mutation")).baris.length, 11, "jumlah mutation di deskripsi panduannya");
  const ikon = c.tabel[2].data.en.map((r) => c.tabel[2].ikon.url(r[0]));
  for (const b of [...ikon, ...c.update.flatMap((u) => (u.gambar ? [u.gambar.src] : []))]) assert.ok(existsSync(new URL(`../public${b}`, import.meta.url)), b);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
});

test("Road to Area 51: 9 kode resmi aktif, 3 kode pertama mati, XMASSNOW bukan kode sendiri, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "road-to-area-51", c = catatanGame(id), manual = pesanManual().filter((p) => p.game === id), resmi = [...new Set(manual.flatMap((p) => p.kode.map((k) => k.code)))];
  assert.equal(resmi.length, 12);
  const aktif = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-25T14:00:00Z"), manual }).aktif.get(id).map((k) => k.code);
  assert.deepEqual([...aktif].sort(), ["100KLAUNCH", "100M", "HAPPYXMAS", "MERRYXMAS", "NORTHPOLE", "THANKYOU", "UPD51", "XMASFLAG", "XMASPT1"]);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi, "XMASSMOKE"].sort());
  assert.ok(c.ejaan[0].kode === "XMASSMOKE" && c.ejaan[0].id.includes("XMASSNOW") && c.ejaan[0].en.includes("XMASSNOW"));
  const ending = c.tabel[0], ikon = ending.data.en.map((r) => ending.ikon.url(r[0]));
  assert.equal(new Set(ikon).size, 5);
  for (const b of [...ikon, ...c.update.flatMap((u) => (u.gambar ? [u.gambar.src] : []))]) assert.ok(existsSync(new URL(`../public${b}`, import.meta.url)), b);
  assert.equal(c.angka.find((x) => x.judul.en.startsWith("All 22 classes")).baris.length, 22, "jumlah class di judulnya");
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
});

test("Fisch: enam halaman topik, tiap gambar dipakai dan ukurannya benar, angkanya sama di dua bahasa", async () => {
  const c = catatanGame("fisch"), { gambarTopik, ikonTopik } = await import("../src/catatan/fisch-topik.mjs"), sharp = (await import("sharp")).default;
  const topik = c.angka.filter((a) => a.soal === "kelas");
  assert.deepEqual(topik.map((a) => a.kelas.slug), ["new-year-nessie", "merrylight-meadow", "nevermoor", "quest-rods", "enchants-relics", "money-levels"]);
  const foto = topik.flatMap((a) => a.baris).flatMap((b) => b.foto ?? []);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  const ikon = topik.flatMap((a) => a.baris).flatMap((b) => b.pajang ?? []).map((x) => x.src.split("/").at(-1).slice(0, -5));
  assert.deepEqual([...new Set(ikon)].sort(), [...ikonTopik].sort());
  for (const x of ikonTopik) assert.ok((await sharp(new URL(`../public/assets/catatan/fisch/${x}.webp`, import.meta.url).pathname).metadata()).width >= 140, x);
  for (const f of [...foto, ...topik.map((a) => a.kelas.utama)]) {
    const m = await sharp(new URL(`../public${f.src}`, import.meta.url).pathname).metadata();
    assert.deepEqual([m.width, m.height], [f.lebar, f.tinggi], f.src);
  }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const t of c.angka) for (const b of t.baris) {
    assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
    for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
  }
});

test("The Woods: kode di update ada di daftar resmi, sepuluh halaman topik, tiap gambar dipakai sekali dan ukurannya benar, angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "the-woods", c = catatanGame(id), manual = pesanManual().filter((p) => p.game === id), resmi = manual.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 15);
  for (const k of c.update.flatMap((u) => u.kode)) assert.ok(resmi.includes(k), k);
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  const aktif = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-28T11:00:00Z"), manual: manual.filter((p) => p.waktu < "2026-12-28") }).aktif.get(id).map((k) => k.code);
  assert.deepEqual([...aktif].sort(), ["2K6K", "3k", "TELEKINESIS", "XMAS"]);
  const { gambarTopik } = await import("../src/catatan/woods-topik.mjs"), sharp = (await import("sharp")).default;
  const topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  assert.deepEqual(slug, ["powers", "abilities", "nuke", "serums", "roles", "training", "quests", "credits-escape", "gear", "map"]);
  for (const a of topik) { assert.ok(a.baris.length >= 10, a.kelas.slug); assert.equal(typeof a.kelas.nama, "string", "nama di kartu topik = satu teks"); }
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  assert.equal(new Set(foto.map((f) => f.src)).size, foto.length, "tiap foto dipakai sekali");
  assert.deepEqual(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)).sort(), gambarTopik.toSorted());
  const ukuran = async (src) => { const m = await sharp(new URL(`../public${src}`, import.meta.url).pathname).metadata(); return [m.width, m.height]; };
  for (const f of [...foto, ...c.update.flatMap((u) => u.gambar ?? [])]) assert.deepEqual(await ukuran(f.src), [f.lebar, f.tinggi], f.src);
  for (const a of topik) { assert.deepEqual(await ukuran(a.kelas.utama.src), [768, 432]); assert.deepEqual(await ukuran(a.kelas.gambar), [480, 270]); }
  const { readdirSync } = await import("node:fs"), semua = new Set(JSON.stringify(c).match(/\/assets\/catatan\/the-woods\/[a-z0-9-]+\.webp/g).map((x) => x.split("/").at(-1)));
  assert.deepEqual(readdirSync(new URL("../public/assets/catatan/the-woods/", import.meta.url)).filter((x) => !semua.has(x)), [], "tak ada gambar yatim");
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const b of baris) {
    if (b.kelas) assert.ok(slug.includes(b.kelas), b.nama.en ?? b.nama);
    assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
    for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
    if (b.ikonButir) assert.equal(b.ikonButir.length, b.butir.en.length, b.nama.en ?? b.nama);
  }
  for (const t of c.tabel) assert.deepEqual(t.data.id.map((r) => n(r.join(" "))), t.data.en.map((r) => n(r.join(" "))), t.judul.en);
  // Semua 26 power di tabel punya barisnya sendiri di halaman ability, dengan peringkat yang sama. Harga class di tabel disebut juga di halaman role.
  const nama = topik.find((a) => a.kelas.slug === "abilities").baris.map((b) => b.nama.en);
  assert.equal(c.tabel[0].data.en.length, 26);
  for (const [p, r] of c.tabel[0].data.en) assert.ok(nama.includes(r === "-" ? p : `${p} (rank ${r})`), p);
  const role = topik.find((a) => a.kelas.slug === "roles").baris;
  for (const [k, harga, darah] of c.tabel[1].data.en) assert.ok(role.some((b) => (b.nama.en ?? b.nama).startsWith(k) && [b.en, ...b.butir?.en ?? []].join(" ").includes(`${harga} credits`) && [b.en, ...b.butir?.en ?? []].join(" ").includes(`${darah} health`)), k);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) { assert.equal(u.rincian.id.length, u.rincian.en.length); u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); } }
});
test("Doomsday Defense: 14 kode resmi dan empat di antaranya mati sejak Update 3, lima halaman topik, tiap gambar dipakai dan ukurannya benar, angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const id = "doomsday-defense", c = catatanGame(id), manual = pesanManual().filter((p) => p.game === id), resmi = manual.flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 14);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi].sort());
  for (const e of c.ejaan) assert.ok(resmi.includes(e.kode), e.kode);
  const mati = ["AllAges", "DoIwannaknow", "NEWLOBBY", "UpdateOne"];
  const aktif = (jam) => kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(jam), manual }).aktif.get(id).map((k) => k.code).sort();
  assert.ok(mati.every((k) => aktif("2026-12-30T17:11:00Z").includes(k)));
  assert.deepEqual(aktif("2026-12-31T00:00:00Z"), resmi.filter((k) => !mati.includes(k)).sort());
  for (const e of c.ejaan) assert.ok(!mati.includes(e.kode), e.kode);
  const { gambarTopik } = await import("../src/catatan/doomsday-topik.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(c.angka.filter((a) => a.soal === "kelas").map((a) => a.kelas.slug), ["beginner", "superior", "evolutions", "traits-teams", "raids-farming"]);
  const foto = c.angka.flatMap((a) => a.baris).flatMap((b) => b.foto ?? []);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  for (const f of foto) {
    const m = await sharp(new URL(`../public${f.src}`, import.meta.url).pathname).metadata();
    assert.deepEqual([m.width, m.height], [f.lebar, f.tinggi], f.src);
  }
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const t of c.angka) for (const b of t.baris) {
    assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
    for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
  }
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
});

test("RIVALS: tujuh halaman topik, tiap gambar dipakai dan ukurannya benar, hitungan tembakannya cocok, angkanya sama di dua bahasa", async () => {
  const { readdirSync } = await import("node:fs"), sharp = (await import("sharp")).default;
  const c = catatanGame("rivals"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  assert.deepEqual(slug, ["primary-weapons", "secondary-melee", "utility", "movement", "ranked", "maps-modes", "free-keys"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  for (const b of c.angka.flatMap((a) => a.baris)) if (b.kelas) assert.ok(slug.includes(b.kelas), b.kelas);
  const foto = c.angka.flatMap((a) => a.baris).flatMap((b) => b.foto ?? []), pakai = new Set([...foto.map((f) => f.src), ...topik.flatMap((a) => [a.kelas.gambar, a.kelas.utama.src]), ...c.update.flatMap((u) => (u.gambar ? [u.gambar.src] : []))]);
  const ada = readdirSync(new URL("../public/assets/catatan/rivals/", import.meta.url)).map((f) => `/assets/catatan/rivals/${f}`);
  assert.deepEqual([...pakai].sort(), ada.sort());
  for (const f of [...foto, ...topik.map((a) => a.kelas.utama), ...topik.map((a) => ({ src: a.kelas.gambar, lebar: 480, tinggi: 270 }))]) {
    const m = await sharp(new URL(`../public${f.src}`, import.meta.url).pathname).metadata();
    assert.deepEqual([m.width, m.height], [f.lebar, f.tinggi], f.src);
  }
  // Kolom terakhir tabel stat = 150 HP dibagi damage badan dari dekat, untuk senjata yang damage-nya satu angka per tembakan.
  let cocok = 0;
  for (const tb of c.tabel.filter((x) => /stats$/.test(x.judul.en))) for (const [nama, damage, , kena] of tb.data.en) {
    const d = damage.match(/^(?:(\d+) x )?(\d+(?:\.\d+)?)(?= to |,|$)/), k = kena.match(/^\d+/);
    if (!d || !k) continue;
    assert.equal(+k[0], Math.ceil(150 / ((+d[1] || 1) * +d[2])), nama); cocok++;
  }
  assert.ok(cocok >= 28, String(cocok));
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const t of c.angka) for (const b of t.baris) {
    assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
    for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
  }
  for (const u of c.update) { if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
  for (const l of c.lain) assert.equal(n(l.id[1]), n(l.en[1]), l.en[0]);
});

test("STAY ALIVE: lima kode resmi, POOL diragukan, titik di kodenya utuh, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const c = catatanGame("stay-alive"), manual = pesanManual().filter((p) => p.game === "stay-alive"), resmi = manual.flatMap((p) => p.kode.map((k) => k.code));
  assert.deepEqual([...resmi].sort(), ["500K", "HUNTER", "MORT....TY", "P.RABBIT", "POOL"]);
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi].sort());
  const aktif = (now) => (kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(now), manual }).aktif.get("stay-alive") ?? []).map((k) => [k.code, !!k.cekKuota]).sort();
  assert.deepEqual(aktif("2026-12-22T09:00:00Z"), [["HUNTER", false], ["MORT....TY", false], ["P.RABBIT", false], ["POOL", true]]);
  assert.deepEqual(aktif("2027-01-01T01:00:00Z"), []);
  for (const u of c.update) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
});

test("SUPES: sebelas kode resmi, yang lewat seminggu diragukan, gambarnya ada, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const c = catatanGame("supes"), manual = pesanManual().filter((p) => p.game === "supes"), resmi = manual.filter((p) => !p.mati).flatMap((p) => p.kode.map((k) => k.code));
  assert.equal(resmi.length, 11);
  assert.deepEqual(manual.filter((p) => p.mati).flatMap((p) => p.kode.map((k) => k.code)), ["BOMBSITE"]);
  // BOMBSITE dibaca bot langsung dari #updates; di daftar manual cuma ada laporan pemain bahwa kode itu sudah mati.
  // 15KLIKES cuma ada di deskripsi Roblox, bukan bagian dari satu update.
  assert.deepEqual(c.update.flatMap((u) => u.kode).sort(), [...resmi.filter((k) => k !== "15KLIKES"), "BOMBSITE"].sort());
  const aktif = kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse("2026-12-25T09:00:00Z"), manual }).aktif.get("supes");
  assert.deepEqual(aktif.filter((k) => !k.cekKuota).map((k) => k.code).sort(), ["15KLIKES", "2500LIKES", "7000LIKES", "CHRISTMAS", "ROKA", "XMAS"]);
  for (const u of [...c.update, ...c.mendatang]) if (u.gambar) assert.ok(existsSync(new URL(`../public${u.gambar.src}`, import.meta.url)), u.gambar.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
  c.tabel[0].data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(c.tabel[0].data.id[i][k]), n(x), x)));
  // Halaman per topik: tiap gambar dipakai dan ada, ukurannya benar, dan angkanya sama sampai ke butir dan keterangan gambarnya.
  const { UKURAN, POWER } = await import("../src/catatan/supes-gambar.mjs"), sharp = (await import("sharp")).default;
  const topik = c.angka.filter((a) => a.soal === "kelas"), foto = topik.flatMap((a) => a.baris.flatMap((b) => b.foto ?? []));
  assert.deepEqual(topik.map((a) => a.kelas.slug), ["powers", "serum-prestige", "cyberware", "anti-supe", "missions", "money-leveling", "map"]);
  assert.deepEqual(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)).sort(), Object.keys(UKURAN).sort());
  for (const f of foto) {
    const m = await sharp(new URL(`../public${f.src}`, import.meta.url).pathname).metadata();
    assert.deepEqual([m.width, m.height], [f.lebar, f.tinggi], f.src);
    assert.equal(n(f.id), n(f.en), f.en);
  }
  for (const a of topik) for (const b of a.baris) for (const l of [b.butir, b.langkah]) (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x));
  for (const p of POWER) assert.ok(existsSync(new URL(`../public${c.tabel[0].ikon.url(p)}`, import.meta.url)), p);
});

test("Shinobi Origins: tiap gambar halaman topik dipakai dan ukurannya benar, dan angkanya sama sampai ke butirnya", async () => {
  const c = catatanGame("shinobi-origins"), { UKURAN } = await import("../src/catatan/shinobi-gambar.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(c.angka.filter((a) => a.soal === "kelas").map((a) => a.kelas.slug), ["levels-ranks", "builds-weapons", "akuma-suzanu", "kuromu-shikaku", "christmas-event"]);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), Object.keys(UKURAN).sort());
  for (const f of foto) {
    const m = await sharp(new URL(`../public${f.src}`, import.meta.url).pathname).metadata();
    assert.deepEqual([m.width, m.height], [f.lebar, f.tinggi], f.src);
    assert.equal(n(f.id), n(f.en), f.en);
  }
  for (const b of baris) {
    assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
    for (const l of [b.butir, b.langkah]) (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x));
  }
});

test("Anime Pixel Legends: tiga halaman topik, tiap gambar dipakai dan ukurannya benar, angkanya sama sampai ke butirnya", async () => {
  const c = catatanGame("anime-pixel-legends"), { UKURAN } = await import("../src/catatan/anime-pixel-panduan.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(c.angka.filter((a) => a.soal === "kelas").map((a) => a.kelas.slug), ["gear-stats", "secret-units", "raids-bosses"]);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), Object.keys(UKURAN).sort());
  for (const f of foto) {
    const m = await sharp(new URL(`../public${f.src}`, import.meta.url).pathname).metadata();
    assert.deepEqual([m.width, m.height], [f.lebar, f.tinggi], f.src);
    assert.equal(n(f.id), n(f.en), f.en);
  }
  for (const b of baris) for (const l of [b.butir, b.langkah]) (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x));
});

test("Steal an Anime Pack: empat halaman topik, tiap gambar dipakai dan ukurannya benar, angkanya sama sampai ke butirnya", async () => {
  const c = catatanGame("steal-an-anime-pack"), { gambarTopik } = await import("../src/catatan/saap-topik.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(c.angka.filter((a) => a.soal === "kelas").map((a) => a.kelas.slug), ["shenran", "dungeon-teams", "infinite-train", "traits-mutations"]);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  for (const f of foto) {
    const m = await sharp(new URL(`../public${f.src}`, import.meta.url).pathname).metadata();
    assert.deepEqual([m.width, m.height], [f.lebar, f.tinggi], f.src);
    assert.equal(n(f.id), n(f.en), f.en);
  }
  for (const b of baris) for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
});

test("Road to Area 51: empat halaman topik, tiap gambar dipakai dan ukurannya benar, angkanya sama sampai ke butirnya", async () => {
  const c = catatanGame("road-to-area-51"), { gambarTopik } = await import("../src/catatan/area51-topik.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(c.angka.filter((a) => a.soal === "kelas").map((a) => a.kelas.slug), ["endings", "bosses", "stamps", "badges"]);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), [...gambarTopik].sort());
  for (const f of foto) {
    const m = await sharp(new URL(`../public${f.src}`, import.meta.url).pathname).metadata();
    assert.deepEqual([m.width, m.height], [f.lebar, f.tinggi], f.src);
    assert.equal(n(f.id), n(f.en), f.en);
  }
  for (const b of baris) for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
});

test("Ascendia Online: empat halaman topik, tiap gambar dipakai dan ukurannya benar, angkanya sama sampai ke butirnya", async () => {
  const c = catatanGame("ascendia-online"), { UKURAN } = await import("../src/catatan/ascendia-panduan.mjs"), sharp = (await import("sharp")).default;
  assert.deepEqual(c.angka.filter((a) => a.soal === "kelas").map((a) => a.kelas.slug), ["builds", "gear", "bosses", "leveling"]);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []);
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), Object.keys(UKURAN).sort());
  for (const f of foto) {
    const m = await sharp(new URL(`../public${f.src}`, import.meta.url).pathname).metadata();
    assert.deepEqual([m.width, m.height], [f.lebar, f.tinggi], f.src);
    assert.equal(n(f.id), n(f.en), f.en);
  }
  for (const b of baris) for (const l of [b.butir, b.langkah]) (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x));
});

test("Mobile Legends: season urut, peringkat hero berurutan dan berpotret, dan angkanya sama di dua bahasa", async () => {
  const { existsSync, readdirSync } = await import("node:fs"), { BAN, MENANG, potret, SEASON } = await import("../src/catatan/mlbb.mjs");
  const c = catatanGame("mlbb"), ada = (b) => existsSync(new URL(`../public${b}`, import.meta.url));
  for (const [d, k] of [[MENANG, 2], [BAN, 3]]) {
    assert.equal(d.length, 10);
    assert.deepEqual(d.map((r) => Number(r[k])), d.map((r) => Number(r[k])).toSorted((a, b) => b - a));
  }
  // Hero yang ada di kedua tabel angkanya harus sama.
  for (const r of MENANG) for (const s of BAN) if (r[0] === s[0]) assert.deepEqual(r, s);
  assert.deepEqual(SEASON.map((s) => s[0]), ["S43", "S42", "S41", "S40", "S39", "S38", "S37"]);
  for (const [n, , mulai] of SEASON) assert.ok(c.update.some((u) => u.waktu.startsWith(mulai) && u.en[0].startsWith(`Season ${n.slice(1)}:`)), n);
  assert.deepEqual(c.update.map((u) => u.waktu), c.update.map((u) => u.waktu).toSorted().reverse());
  const hero = new Set([...MENANG, ...BAN].map((r) => r[0]).concat(SEASON.map((s) => s[3]).filter((x) => x !== "–")));
  for (const n of hero) assert.ok(ada(potret(n)), n);
  assert.equal(readdirSync(new URL("../public/assets/catatan/mlbb/hero/", import.meta.url)).length, hero.size, "potret tanpa pemakai");
  for (const u of c.update) if (u.gambar) for (const b of [u.gambar.src, u.gambar.besar]) assert.ok(ada(b), b);
  // Bulan dan pemisah ribuan boleh beda, angkanya tidak.
  const n = (s) => (s.match(/\d[\d.,:]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const x of c.angka) for (const b of x.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const x of [...c.lain, ...c.mendatang, ...c.update]) assert.equal(n(x.id.join(" ")), n(x.en.join(" ")), x.en[0]);
  for (const u of c.update) (u.rincian?.id ?? []).forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
});

test("Ability Craft: HYPE26 dari Discord resmi, jumlah ability cocok dengan hitungannya, dan angkanya sama di dua bahasa", async () => {
  const { existsSync } = await import("node:fs");
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const { kodeDiscord } = await import("../../worker/src/sources/discord-resmi.mjs");
  const c = catatanGame("ability-craft"), manual = pesanManual().filter((p) => p.game === "ability-craft");
  const hidup = (now) => (kodeDiscord({ pesan: [] }, { platform: "roblox", now: Date.parse(now), manual }).aktif.get("ability-craft") ?? []).map((k) => [k.code, k.reward, k.endsAt]);
  assert.deepEqual(hidup("2026-12-22T16:00:00Z"), [["HYPE26", "5 Hype Packs", "2026-12-26T19:12:00Z"]]);
  assert.deepEqual(hidup("2026-12-26T20:00:00Z"), []);
  for (const b of c.angka[0].baris) { const n = Number(/\d+/.exec(b.nama.en)[0]); assert.equal(Number(/^\d+/.exec(b.en)[0]), (n * (n - 1)) / 2 + (n * (n - 1) * (n - 2)) / 6, b.nama.en); }
  for (const g of c.gambar) assert.ok(existsSync(new URL(`../public${g.src}`, import.meta.url)), g.src);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const t of c.angka) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
  for (const u of c.update) assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]);
});

test("NIKKE: kode livestream sejak 3rd Anniversary cocok dengan Discord resminya, karakter dan banner konsisten, gambar lengkap", async () => {
  const { existsSync, readdirSync } = await import("node:fs"), { RIWAYAT_NIKKE } = await import("../../worker/src/riwayat-nikke.mjs");
  const { BANNER, K, NAMA, potret } = await import("../src/catatan/nikke-karakter.mjs");
  const c = catatanGame("gov"), semua = [...c.terjadwal, ...c.update];
  const resmi = RIWAYAT_NIKKE.filter((p) => p.waktu >= "2025-10-25").flatMap((p) => p.kode.map((k) => k.code));
  assert.deepEqual(semua.flatMap((u) => u.kode).sort(), resmi.sort(), "tiap kode resmi tepat sekali");
  assert.equal(NAMA.length, 210);
  assert.equal(new Set(NAMA).size, 210);
  for (const l of ["id", "en"]) assert.match(c.karakter.ket[l], /\b210\b/);
  for (const r of K) assert.ok(["SSR", "SR", "R"].includes(r[1]) && ["Fire", "Water", "Wind", "Electric", "Iron"].includes(r[2]) && /^(1|2|3|All)$/.test(r[4]) && /^20\d\d-\d\d-\d\d$/.test(r[8]), r[0]);
  // Banner: Nikkenya dikenal, terbaru dulu per versi, dan banner pertama mulai di hari rilisnya.
  for (const [n, , a, b, j] of BANNER) {
    const hari = (Date.parse(b) - Date.parse(a)) / 864e5;
    assert.ok(NAMA.includes(n) && hari >= 12 && hari <= 29, n);
    if (j === "baru") assert.equal(K.find((r) => r[0] === n)[8], a, n);
  }
  for (const x of c.karakter.tabel) for (const l of ["id", "en"]) for (const r of x.data[l]) assert.ok(r.length === x.kolom[l].length && r.every((v) => v && !/undefined|NaN/.test(v)), `${x.judul.en}: ${r[0]}`);
  // Potret semua kecuali karakter kolaborasi, dan tak ada berkas yatim.
  const p = NAMA.map(potret).filter(Boolean), ada = (d) => readdirSync(new URL(`../public/assets/catatan/${d}/`, import.meta.url)).sort();
  assert.deepEqual(p.map((x) => x.split("/").pop()).sort(), ada("nikke-karakter"));
  assert.equal(p.length, 210 - K.filter((r) => r[6] === "Abnormal").length);
  assert.deepEqual(semua.flatMap((u) => (u.gambar ? [u.gambar.src, u.gambar.besar] : [])).map((x) => x.split("/").pop()).sort(), ada("nikke"));
  for (const b of [c.gambarAtas.src, c.gambarAtas.besar]) assert.ok(existsSync(new URL(`../public${b}`, import.meta.url)), b);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const u of semua) {
    assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]);
    assert.equal(u.rincian.id.length, u.rincian.en.length, u.id[0]);
    u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r));
  }
  for (const t of c.angka.filter((t) => t.judul.en !== "Current version schedule")) for (const b of t.baris) assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
});

test("Guardian Tales: kode ada di riwayat resminya, tiap hero disebut di update yang benar, dua bahasa berangka sama, dan gambar lengkap", async () => {
  const { existsSync, readdirSync } = await import("node:fs");
  const { ELEMEN, H, potret } = await import("../src/catatan/guardian-tales-hero.mjs");
  const { RIWAYAT_GTALES } = await import("../../worker/src/riwayat-gtales.mjs");
  const c = catatanGame("gtales"), punya = RIWAYAT_GTALES.flatMap((p) => p.kode.map((k) => k.code));
  assert.deepEqual(c.update.flatMap((u) => u.kode).filter((k) => !punya.includes(k)), []);
  for (const l of ["id", "en"]) assert.match(c.ringkas[l], new RegExp(`\\b${punya.length}\\b`));
  assert.ok(c.update.every((u) => Date.parse(u.waktu) <= Date.now() && /\/685130472224849932\/\d{19}$/.test(u.url)));
  assert.equal(new Set(c.update.map((u) => u.url)).size, c.update.length, "tiap update punya pengumumannya sendiri");
  // Update selalu jatuh di hari Selasa; kecuali 22 Des 2025 (Senin) dan pengumuman pindah penerbit 13 Agu 2026 (Kamis).
  assert.deepEqual(c.update.filter((u) => new Date(u.waktu).getUTCDay() !== 2).map((u) => u.waktu.slice(0, 10)), ["2026-08-13", "2025-12-22"]);
  assert.ok(H.every((h, i) => !i || h[2] <= H[i - 1][2]), "terbaru dulu");
  for (const [n, , hari] of H) {
    const u = c.update.filter((x) => x.rincian?.en.some((s) => s.startsWith(`New hero: ${n}, `) || s.startsWith(`New Myth: ${n}, `)));
    assert.deepEqual(u.map((x) => x.waktu.slice(0, 10)), [hari], n);
  }
  // Daftar elemen dari pemain (Jan 2026) memuat persis hero ber-Myth sampai saat itu.
  const pendek = ELEMEN.flatMap((e) => e[1].split(", ")), sampaiJan = H.filter((h) => h[2] <= "2026-01-26").map((h) => h[0]);
  assert.equal(pendek.length, sampaiJan.length);
  for (const x of pendek) assert.ok(sampaiJan.some((n) => n.endsWith(x === "Idol Eva" ? "Eva" : x === "Beach Rie" ? "Rie" : x)), x);
  for (const x of [...c.tabel, ...c.karakter.tabel]) for (const l of ["id", "en"]) for (const r of x.data[l]) assert.ok(r.length === x.kolom[l].length && r.every((s) => s && !/undefined|NaN/.test(s)), `${x.judul.en}: ${r[0]}`);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const u of c.update) if (u.rincian) u.rincian.id.forEach((s, i) => { assert.ok(!/undefined/.test(s + u.rincian.en[i]), s); assert.equal(n(s), n(u.rincian.en[i]), s); });
  // Total harga stamina = jumlah harga resmi per pembelian (catatan update 8 Jul 2025).
  const resmi = [100, 100, 200, 200, 300, 300, 300, 400, ...Array(12).fill(500)];
  for (const [k, , total] of c.tabel[1].data.en) assert.equal(Number(total.replace(/,/g, "")), resmi.slice(0, Number(k.split("–").at(-1))).reduce((a, x) => a + x, 0), k);
  const ada = (b) => existsSync(new URL(`../public${b}`, import.meta.url));
  const berkas = new Set(c.update.flatMap((u) => (u.gambar ? [u.gambar.src, u.gambar.besar] : [])));
  for (const b of [...berkas, c.gambarAtas.src, c.gambarAtas.besar, ...H.map((h) => potret(h[0]))]) assert.ok(ada(b), b);
  const yatim = (d, set) => readdirSync(new URL(`../public/assets/catatan/${d}/`, import.meta.url)).filter((f) => !set.has(`/assets/catatan/${d}/${f}`));
  assert.deepEqual([...yatim("guardian-tales", berkas), ...yatim("guardian-tales-hero", new Set(H.map((h) => potret(h[0]))))], []);
});
test("Mighty Omega: kodenya resmi, tiap gambar dipakai dan ukurannya benar, angkanya sama di dua bahasa", async () => {
  const { pesanManual } = await import("../../worker/src/pengumuman-manual.mjs");
  const id = "mighty-omega", c = catatanGame(id), resmi = pesanManual().filter((p) => p.game === id).flatMap((p) => p.kode.map((k) => k.code));
  for (const k of [...c.update.flatMap((u) => u.kode ?? []), ...c.ejaan.map((e) => e.kode)]) assert.ok(resmi.includes(k), k);
  const { readdirSync } = await import("node:fs"), { UKURAN } = await import("../src/catatan/mighty-omega.mjs"), sharp = (await import("sharp")).default;
  const foto = c.angka.flatMap((a) => a.baris).flatMap((b) => b.foto ?? []), semua = [...foto, ...c.update.flatMap((u) => u.gambar ?? [])];
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), Object.keys(UKURAN).sort());
  for (const f of semua) {
    const m = await sharp(new URL(`../public${f.src}`, import.meta.url).pathname).metadata();
    assert.deepEqual([m.width, m.height], [f.lebar, f.tinggi], f.src);
  }
  assert.deepEqual(readdirSync(new URL("../public/assets/catatan/mighty-omega/", import.meta.url)).filter((f) => !/^(atas|kartu)-/.test(f) && !semua.some((g) => g.src.endsWith(`/${f}`))), []);
  const topik = c.angka.filter((x) => x.kelas);
  assert.deepEqual(topik.map((x) => x.kelas.slug), ["training-stats", "clans", "fighting-styles"]);
  for (const x of topik) assert.ok(x.baris.length >= 10, x.kelas.slug);
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);

  for (const t of c.angka) for (const b of t.baris) {
    assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
    for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
  }
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
});
test("tiap entri update tulisan sendiri punya daftar kode, walau kosong (halaman Update membacanya)", async () => {
  const { catatanTulis } = await import("../src/lib/catatan.mjs");
  for (const [id, c] of catatanTulis()) for (const u of c.update ?? []) assert.ok(Array.isArray(u.kode), `${id}: ${u.waktu}`);
});
test("Volleyball Legends: 5 halaman topik lengkap, gambarnya benar, dan angkanya sama di dua bahasa", async () => {
  const { UKURAN } = await import("../src/catatan/voli-topik.mjs"), sharp = (await import("sharp")).default, c = catatanGame("volleyballlegends");
  const topik = c.angka.filter((x) => x.kelas), foto = c.angka.flatMap((a) => a.baris).flatMap((b) => b.foto ?? []);
  assert.deepEqual(topik.map((x) => x.kelas.slug), ["ikasama", "spikers", "setters-blockers", "masteries", "spins-pity"]);
  assert.deepEqual(topik.map((x) => x.baris.length >= 10), [true, true, true, true, true]);
  // Tiap style di "Kemampuan khas" punya baris di halaman cara mainnya.
  const khas = c.angka.find((a) => a.judul.en === "What each style can do").baris.filter((b) => b.kelas && b.kelas !== "ikasama");
  for (const b of khas) assert.ok(topik.find((t) => t.kelas.slug === b.kelas).baris.some((x) => x.nama.startsWith?.(b.nama)), b.nama);
  // Mastery: 13 style, masing-masing 5 level dengan 5 tantangan.
  const mastery = topik[3].baris.filter((b) => b.langkah);
  assert.equal(mastery.length, 13);
  for (const b of mastery) for (const l of ["id", "en"]) { assert.equal(b.langkah[l].length, 5, b.nama); for (const x of b.langkah[l]) assert.equal(x.split(/(?:Tantangan|Challenges): /)[1].split(", ").length, 5, x); }
  assert.deepEqual([...new Set(foto.map((f) => f.src.split("/").at(-1).slice(0, -5)))].sort(), Object.keys(UKURAN).sort());
  for (const f of foto) { const m = await sharp(new URL(`../public${f.src}`, import.meta.url).pathname).metadata(); assert.deepEqual([m.width, m.height], [f.lebar, f.tinggi], f.src); }
  const jenis = (j) => topik[0].baris.filter((b) => typeof b.nama === "string" && b.nama.includes(`(${j},`)).length;
  assert.deepEqual([jenis("Trick"), jenis("Joker")], [5, 4]);
  const n = (s) => (s.replace(/\d\d[.:]\d\d (?:WIB|UTC)/g, "").match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const b of topik.flatMap((t) => t.baris)) for (const [id, en] of [[b.id, b.en], ...["butir", "langkah"].flatMap((k) => (b[k]?.id ?? []).map((x, i) => [x, b[k].en[i]]))]) assert.equal(n(id), n(en), id);
});

test("Bee Swarm Simulator: sembilan halaman topik, tiap gambar dipakai dan ukurannya benar, susunan combo cocok dengan SUSUNAN, angkanya sama di dua bahasa", async () => {
  const { readdirSync } = await import("node:fs"), sharp = (await import("sharp")).default;
  const { SUSUNAN } = await import("../src/catatan/bee-swarm-susunan.mjs"), { TAK_PEKA_HURUF } = await import("../src/lib/robloxSteps.mjs");
  const c = catatanGame("bee-swarm-simulator"), topik = c.angka.filter((a) => a.soal === "kelas"), slug = topik.map((a) => a.kelas.slug);
  assert.deepEqual(slug, ["beesmas", "hive-combos", "anomalies", "beginner", "bosses", "event-bees", "planters-nectar", "blue-hive", "red-hive"]);
  for (const a of topik) assert.ok(a.baris.length >= 10, a.kelas.slug);
  for (const b of c.angka.flatMap((a) => a.baris)) if (b.kelas) assert.ok(slug.includes(b.kelas), b.kelas);
  const baris = c.angka.flatMap((a) => a.baris), foto = baris.flatMap((b) => b.foto ?? []), pajang = baris.flatMap((b) => b.pajang ?? []);
  const pakai = new Set([...foto.map((f) => f.src), ...pajang.map((p) => p.src).filter((x) => !x.includes("/bee-swarm-ikon/")), ...topik.flatMap((a) => [a.kelas.gambar, a.kelas.utama.src])]);
  const ada = readdirSync(new URL("../public/assets/catatan/bee-swarm-simulator/", import.meta.url)).map((f) => `/assets/catatan/bee-swarm-simulator/${f}`);
  assert.deepEqual([...pakai].sort(), ada.sort());
  for (const f of [...foto, ...topik.map((a) => a.kelas.utama), ...topik.map((a) => ({ src: a.kelas.gambar, lebar: 480, tinggi: 270 }))]) {
    const m = await sharp(new URL(`../public${f.src}`, import.meta.url).pathname).metadata();
    assert.deepEqual([m.width, m.height], [f.lebar, f.tinggi], f.src);
  }
  for (const f of foto.filter((x) => /combo-(?!daftar)/.test(x.src))) assert.ok(SUSUNAN[f.src.match(/combo-(.+)\.webp/)[1]], f.src);
  // Ikon dari wiki: tiap berkas 96 px dan dipakai (halaman atau gambar susunan), tiap nama punya berkas, dan kuncinya ada di kedua bahasa. Yang pendek tidak menempel di nama yang lebih panjang.
  const { BEE, FIELD, ITEM, NPC, slug: sl } = await import("../src/catatan/bee-swarm-ikon.mjs"), { ikonTeks } = await import("../src/catatan/bee-swarm-alat.mjs"), I = new URL("../public/assets/catatan/bee-swarm-ikon/", import.meta.url), berkas = readdirSync(I).sort();
  const pakaiIkon = new Set([...Object.values(SUSUNAN).flat().map((x) => `${sl(x[2].replace(/^G /, ""))}-bee.webp`), ...baris.flatMap((b) => [...(b.pajang ?? []), ...(b.ikonTeks ?? []).flatMap(Object.values)]).filter((x) => x.src.includes("/bee-swarm-ikon/")).map((x) => x.src.split("/").at(-1))]);
  assert.deepEqual([...pakaiIkon].sort(), berkas);
  assert.deepEqual([...BEE.map((x) => `${x} Bee`), ...ITEM, ...NPC, ...FIELD].map((x) => `${sl(x)}.webp`).sort(), berkas);
  for (const x of berkas) { const m = await sharp(new URL(x, I).pathname).metadata(); assert.deepEqual([m.width, m.height], [96, 96], x); }
  for (const b of baris) if (b.ikonTeks) assert.equal(b.ikonTeks.length, b.butir.en.length);
  assert.deepEqual(Object.keys(ikonTeks("Blue Team Go! (Bucko, Cool): 3 Star Treat, 1 Blueberry.", "Blue Team Go! (Bucko, Cool): 3 Star Treats, 2 Blueberries.")), ["Star Treat", "Blueberry", "Blueberries", "Bucko", "Cool"]);
  assert.deepEqual(ikonTeks("Basic Squad (5 Basic).", "Basic Squad (5 Basic)."), {});
  assert.ok(TAK_PEKA_HURUF.has("bee-swarm-simulator")); // "tidak berpengaruh" di kotak kode ditolak harus cocok dengan halaman kodenya
  const n = (s) => (s.match(/\d[\d.,]*\d|\d/g) ?? []).map((x) => x.replace(/[.,]/g, "")).sort().join(" ");
  for (const f of foto) assert.equal(n(f.id), n(f.en), f.en);
  for (const t of c.angka) for (const b of t.baris) {
    assert.equal(n(b.id), n(b.en), b.nama.en ?? b.nama);
    for (const l of [b.butir, b.langkah]) { assert.equal(l?.id.length, l?.en.length); (l?.id ?? []).forEach((x, i) => assert.equal(n(x), n(l.en[i]), x)); }
  }
  for (const u of c.update) { assert.equal(n(u.id[1]), n(u.en[1]), u.id[0]); if (u.rincian) u.rincian.id.forEach((r, i) => assert.equal(n(r), n(u.rincian.en[i]), r)); }
  for (const t of c.tabel) t.data.en.forEach((r, i) => r.forEach((x, k) => assert.equal(n(t.data.id[i][k]), n(x), x)));
});
