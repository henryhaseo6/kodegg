// Urutan game yang paling banyak dibuka & dicari pengunjung → data/populer.json, dipakai baris
// "Game populer" dan "Panduan terpopuler" di beranda (site/src/lib/populer.mjs). Jalan tiap jam di update-codes.yml. Yang dibaca
// cuma URUTANNYA dari /api/hitung?populer=1: angka kunjungan sengaja tak pernah masuk repo publik.
// Tak pernah menggagalkan run.
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { bacaUrutan } from "./src/populer.mjs";

const OUT = fileURLToPath(new URL("./data/populer.json", import.meta.url));

try {
  const res = await fetch("https://kodegg.com/api/hitung?populer=1", { headers: { "User-Agent": "KodeGGBot/1.0 (+https://kodegg.com)" }, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const jawaban = await res.json(), game = bacaUrutan(jawaban), panduan = bacaUrutan(jawaban, 5, "panduan");
  if (!game) throw new Error("jawaban tak dikenal atau terlalu sedikit, urutan lama dipakai");
  await writeFile(OUT, JSON.stringify({ updatedAt: new Date().toISOString(), game, ...(panduan ? { panduan } : {}) }) + "\n");
  console.log(`game populer: ${game.length} game, teratas ${game.slice(0, 5).join(", ")}`);
} catch (e) {
  console.log(`::warning title=Game populer::${String(e.message ?? e).slice(0, 200)}`);
}
