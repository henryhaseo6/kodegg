// Judul Indonesia game Roblox {id: judul}, "" = tak ada terjemahan. Ditulis bot tiap jam
// (worker/fetch-nama-id.mjs). Hanya untuk mencocokkan pencarian, bukan nama tampilan.
import { resolve } from "node:path";
import { readJson } from "./jsonCache.mjs";

const CACHE = process.env.KODEGG_NAMA_ID ?? resolve(process.cwd(), "../worker/data/nama-id-roblox.json");

export async function judulIndonesia() {
  // Berkasnya hilang atau rusak = pencarian kembali ke nama asli saja, build tetap jalan.
  return (await readJson(CACHE).catch(() => null))?.game ?? {};
}
