// Judul Indonesia game Roblox → data/nama-id-roblox.json, dipakai pencarian situs (src/nama-id.mjs).
// 2–4 permintaan per run ke API publik Roblox, tanpa login dan tanpa Claude API. Gagal = catatan lama
// dibiarkan, dicoba lagi pada gilirannya.
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PER, gabungJudul, pilihGiliran } from "./src/nama-id.mjs";

const DATA = resolve(dirname(fileURLToPath(import.meta.url)), "data");
const BERKAS = resolve(DATA, "nama-id-roblox.json");
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
const baca = (p) => readFile(p, "utf8").then(JSON.parse);

async function ambil(uids, coba = 2) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(`https://games.roblox.com/v1/games?universeIds=${uids.join(",")}`, {
        headers: { "user-agent": "KodeGGBot/1.0 (+https://kodegg.com)", "accept-language": "id-ID,id" },
        signal: AbortSignal.timeout(15_000),
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return (await r.json()).data ?? [];
    } catch (e) {
      if (i >= coba) throw e;
      await tidur(30_000 * i); // batas laju games.roblox.com dihitung per menit
    }
  }
}

const { games = {} } = await baca(resolve(DATA, "roblox-codes.json"));
const lama = await baca(BERKAS).then((x) => x.game ?? {}).catch(() => ({}));
const antre = pilihGiliran(games, lama, Math.floor(Date.now() / 36e5));
const jawaban = {};
const ditanya = [];
for (let i = 0; i < antre.length; i += PER) {
  const potong = antre.slice(i, i + PER);
  await tidur(5000); // jeda yang sama dengan pemain-roblox.mjs
  try {
    for (const g of await ambil(potong.map((id) => games[id].universeId))) jawaban[g.id] = g.name;
    ditanya.push(...potong);
  } catch (e) {
    console.log(`::warning title=Judul Indonesia Roblox::${potong.length} game tak terbaca (${e.message}), catatan lama dipakai`);
  }
}
const baru = gabungJudul(lama, ditanya, jawaban, games);
const teks = (g) => JSON.stringify({ v: 1, game: g }, null, 1) + "\n";
if (teks(baru) !== teks(lama)) await writeFile(BERKAS, teks(baru));
const ganti = Object.keys(baru).filter((id) => baru[id] !== lama[id]);
console.log(`[judul-id] ${ditanya.length} game ditanyakan, ${ganti.length} berubah, ${Object.values(baru).filter(Boolean).length} dari ${Object.keys(baru).length} punya judul Indonesia`);
