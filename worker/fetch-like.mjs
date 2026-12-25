// Jumlah like game yang kodenya mengikuti jumlah like (src/kode-like.mjs) → data/like-roblox.json.
// Satu permintaan per run ke API publik Roblox, tanpa login dan tanpa Claude API. Gagal = catatan
// lama dibiarkan; situs berhenti menampilkan kodenya begitu angkanya terlalu tua.
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { API_LIKE, KODE_LIKE, UMUR_LIKE, gabungLike, hitungKodeLike, kodeLikeHabis } from "./src/kode-like.mjs";

const BERKAS = resolve(dirname(fileURLToPath(import.meta.url)), "data/like-roblox.json");
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));

async function ambil(url, coba = 3) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { headers: { "user-agent": "KodeGGBot/1.0 (+https://kodegg.com)" }, signal: AbortSignal.timeout(15_000) });
      if (r.ok) return await r.json();
      throw new Error(`HTTP ${r.status}`);
    } catch (e) {
      if (i >= coba) throw e;
      await tidur(20_000 * i); // batas laju games.roblox.com dihitung per menit
    }
  }
}

const lama = await readFile(BERKAS, "utf8").then(JSON.parse).catch(() => null);
try {
  const baru = gabungLike(lama, await ambil(API_LIKE(Object.values({ ...KODE_LIKE, ...UMUR_LIKE }).map((a) => a.universeId))));
  await writeFile(BERKAS, JSON.stringify(baru, null, 1) + "\n");
  for (const [id, g] of Object.entries(baru.game)) console.log(`[like] ${id}: ${g.like} like (${g.waktu}) → ${UMUR_LIKE[id] ? `${[...kodeLikeHabis(baru)].filter((k) => k.startsWith(`${id}:`)).length} kode like sudah lewat batasnya` : hitungKodeLike(g.like, KODE_LIKE[id])?.kode ?? "belum ada kode"}`);
} catch (e) {
  console.log(`::warning title=Jumlah like Roblox::gagal dibaca (${e.message}), angka lama dipertahankan`);
}
