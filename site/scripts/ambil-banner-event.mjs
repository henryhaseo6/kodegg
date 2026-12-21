#!/usr/bin/env node
// Banner event resmi untuk update besar di halaman /update/ (19 Des 2026).
//   node site/scripts/ambil-banner-event.mjs            → semua game Roblox yang punya halaman
//   node site/scripts/ambil-banner-event.mjs fish-it    → satu game
// Gambarnya = thumbnail event yang dipasang developer di Roblox, lewat API publik Roblox. Disimpan di
// server sendiri (CLAUDE.md: jangan bergantung pihak ketiga) dan menaut ke event aslinya. Infografik,
// peta, dan tier list dari Discord developer TIDAK diambil. Dijalankan tangan, bukan saat build.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { semuaCatatan } from "../src/lib/catatan.mjs";
import { berkasBanner, berkasBaru, pasanganBanner, gabungBanner } from "../src/lib/banner-event.mjs";

// Gambar teaser yang isinya cuma tanda tanya (Fish It! Natal, Throw An Egg Into Space): tak ada gunanya.
const LEWATI = new Set(["3702782537190081009", "2101087139736453729", "1816558911979914003", "4051775484665659973", "6336393941524546147", "1478826497006109228", "8612731981660291670", "2463927979181474366",
  // 21 Des 2026: Grow Wings! (dua siluet "???"), dan "ADMIN ABUSE III" Roll for Cars yang jatuh di jam Update 2.5.
  "5618896715250795087", "3639271688415347466", "8041330757414814296",
  // 21 Des 2026: +1 Power Fruit Evolution, enam event Admin Abuse bergambar "???".
  "8492673823284527764", "6843193076364739245", "5864557358899921505", "2566937269246231107", "8111220254260200079", "1187780252108194366"]);

const SITUS = resolve(dirname(fileURLToPath(import.meta.url)), ".."), PETA = join(SITUS, "src/data/banner-event.json");
// Dua event dibuka di jam yang sama, dan yang ini cuma iklan bundle-nya: pakai banner event utamanya
// (Murderers VS Sheriffs: Silkbloom di Thanksgiving, Dusekkar di Día de los Muertos).
const KALAH = new Set(["6186885916857074295", "1429349611675452077"]);
const games = JSON.parse(readFileSync(join(SITUS, "../worker/data/roblox-codes.json"), "utf8")).games;
const peta = existsSync(PETA) ? JSON.parse(readFileSync(PETA, "utf8")) : {};
const pilih = process.argv.slice(2);
async function ambil(url, jenis = "json") {
  for (let coba = 1; ; coba++) {
    const r = await fetch(url, { signal: AbortSignal.timeout(20_000) }).catch(() => null);
    if (r?.ok) return jenis === "json" ? r.json() : Buffer.from(await r.arrayBuffer());
    if (coba >= 4) throw new Error(`${r?.status ?? "jaringan"} ${url.slice(0, 90)}`);
    await new Promise((ok) => setTimeout(ok, coba * 2500));
  }
}
for (const [id, c] of semuaCatatan()) {
  if (!games[id]?.universeId || (pilih.length && !pilih.includes(id))) continue;
  const event = []; // urut dari yang terlama, jadi semua halamannya perlu dibaca
  for (let kursor = ""; ; ) {
    const hal = await ambil(`https://apis.roblox.com/virtual-events/v1/universes/${games[id].universeId}/virtual-events?limit=100${kursor && `&cursor=${encodeURIComponent(kursor)}`}`);
    event.push(...(hal.data ?? []));
    if (!(kursor = hal.nextPageCursor)) break;
  }
  const cocok = pasanganBanner(event.filter((e) => !KALAH.has(String(e.id))), c.update.filter((u) => u.besar)).filter(([, e]) => e.thumbnails?.length && !LEWATI.has(String(e.id)));
  const lama = peta[id] ?? {}, besar = new Set(c.update.filter((u) => u.besar).map((u) => u.waktu));
  if (!cocok.length && !Object.keys(lama).length) { console.log(`${id}: tak ada banner`); continue; }
  const media = cocok.map(([, e]) => [...e.thumbnails].sort((a, b) => a.rank - b.rank)[0].mediaId);
  const url = new Map(!media.length ? [] : (await ambil(`https://thumbnails.roblox.com/v1/assets?assetIds=${[...new Set(media)].join(",")}&size=768x432&format=Png`)).data.filter((x) => x.state === "Completed").map((x) => [x.targetId, x.imageUrl]));
  const dir = join(SITUS, "public/assets/event", id), hasil = {}, sudah = new Set(); let byte = 0;
  mkdirSync(dir, { recursive: true });
  for (const [i, [u, e]] of cocok.entries()) {
    const asal = url.get(media[i]);
    if (!asal) continue;
    const webp = await sharp(await ambil(asal, "biner")).resize(768, 432, { fit: "cover" }).webp({ quality: 74 }).toBuffer();
    const sidik = createHash("sha1").update(webp).digest("hex");
    if (sudah.has(sidik)) continue; // developer kadang memakai gambar yang sama untuk beberapa event
    sudah.add(sidik);
    const berkas = berkasBaru(lama, String(e.id), u.waktu);
    writeFileSync(join(dir, `${berkas ?? e.id}.webp`), webp); byte += webp.length;
    hasil[u.waktu] = { event: String(e.id), ...(berkas ? { berkas } : {}), judul: e.title.trim() };
  }
  const semua = gabungBanner(lama, hasil, besar, new Set([...LEWATI, ...KALAH]));
  const terpakai = new Set(Object.values(semua).map((b) => `${berkasBanner(b)}.webp`));
  for (const f of readdirSync(dir)) if (!terpakai.has(f)) rmSync(join(dir, f));
  if (terpakai.size) peta[id] = semua; else { delete peta[id]; rmSync(dir, { recursive: true, force: true }); }
  console.log(`${id}: ${terpakai.size} banner (${Object.keys(hasil).length} diambil, ${Math.round(byte / 1024)} KB)`);
}
writeFileSync(PETA, JSON.stringify(Object.fromEntries(Object.entries(peta).sort(([a], [b]) => a.localeCompare(b))), null, 1) + "\n");
