// Mencatat kapan tiap bagian panduan ditambah atau diubah (site/src/lib/jejak-panduan.mjs) ke data/jejak-panduan.json.
// Jalan di update-codes.yml sebelum datanya disimpan. Tanpa editan baru, berkasnya tak disentuh.
//   node worker/jejak-panduan.mjs
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { catatanTulis } from "../site/src/lib/catatan.mjs";
import { jejakBaru } from "../site/src/lib/jejak-panduan.mjs";

/** Satu baris per game, supaya perubahan satu game mudah dilihat di riwayat git. Murni. */
export const susunJejak = (game) => `{"v":1,"game":{\n${Object.entries(game).sort(([a], [b]) => (a < b ? -1 : 1)).map(([id, j]) => `${JSON.stringify(id)}:${JSON.stringify(j)}`).join(",\n")}\n}}\n`;

/** Game yang catatannya sudah tak ada tetap disimpan apa adanya. Murni. */
export function perbaruiJejak(lama, catatan) {
  const game = { ...lama };
  for (const [id, c] of catatan) if (c.halaman) game[id] = jejakBaru(lama[id] ?? null, c);
  return game;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const berkas = resolve(process.env.KODEGG_DATA ?? resolve(dirname(fileURLToPath(import.meta.url)), "data"), "jejak-panduan.json");
  const teks = existsSync(berkas) ? readFileSync(berkas, "utf8") : null;
  const lama = teks ? JSON.parse(teks).game : {}, baru = perbaruiJejak(lama, catatanTulis()); // berkas rusak = berhenti, jangan ditimpa
  const isi = susunJejak(baru), berubah = Object.keys(baru).filter((id) => JSON.stringify(baru[id]) !== JSON.stringify(lama[id]));
  if (isi !== teks) writeFileSync(berkas, isi);
  console.log(berubah.length ? `jejak panduan: ${berubah.join(", ")}` : "jejak panduan: tak ada editan baru");
}
