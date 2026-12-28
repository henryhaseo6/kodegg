// Mencatat kapan tiap bagian panduan ditambah atau diubah (site/src/lib/jejak-panduan.mjs) ke data/jejak-panduan.json,
// dan riwayat perubahannya (site/src/lib/log-panduan.mjs) ke data/log-panduan.json.
// Jalan di update-codes.yml sebelum datanya disimpan. Tanpa editan baru, berkasnya tak disentuh.
//   node worker/jejak-panduan.mjs
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { catatanTulis } from "../site/src/lib/catatan.mjs";
import { gabungRiwayat } from "../site/src/lib/halaman-game.mjs";
import { jejakBaru } from "../site/src/lib/jejak-panduan.mjs";
import { logBaru } from "../site/src/lib/log-panduan.mjs";

/** Satu baris per game, supaya perubahan satu game mudah dilihat di riwayat git. Murni. */
export const susunJejak = (game) => `{"v":1,"game":{\n${Object.entries(game).sort(([a], [b]) => (a < b ? -1 : 1)).map(([id, j]) => `${JSON.stringify(id)}:${JSON.stringify(j)}`).join(",\n")}\n}}\n`;

/** Game yang catatannya sudah tak ada tetap disimpan apa adanya. Murni. */
export function perbaruiJejak(lama, catatan) {
  const game = { ...lama };
  for (const [id, c] of catatan) if (c.halaman) game[id] = jejakBaru(lama[id] ?? null, c);
  return game;
}

/** Log semua game. `jejak` = jejak SEBELUM diperbarui run ini: dari situ ketahuan bagian mana yang berubah. Murni. */
export function perbaruiLog(lama, catatan, { jejak, update = {}, ubah = [], kini }) {
  const game = { ...lama };
  for (const [id, c] of catatan) if (c.halaman) game[id] = logBaru(lama[id] ?? null, { c, jejak: jejak[id] ?? null, riwayat: gabungRiwayat(c, update[id], Date.parse(kini)), bot: ubah.filter((u) => u.game === id && u.status === "tayang"), kini });
  return game;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const folder = process.env.KODEGG_DATA ?? resolve(dirname(fileURLToPath(import.meta.url)), "data"), berkas = resolve(folder, "jejak-panduan.json"), berkasLog = resolve(folder, "log-panduan.json");
  const baca = (f) => (existsSync(f) ? readFileSync(f, "utf8") : null);
  const teks = baca(berkas), catatan = catatanTulis();
  const lama = teks ? JSON.parse(teks).game : {}, baru = perbaruiJejak(lama, catatan); // berkas rusak = berhenti, jangan ditimpa
  const teksLog = baca(berkasLog), logLama = teksLog ? JSON.parse(teksLog).game : {};
  const log = perbaruiLog(logLama, catatan, { jejak: lama, update: JSON.parse(baca(resolve(folder, "update-resmi.json")) ?? "{}").update, ubah: JSON.parse(baca(resolve(folder, "panduan-ubah.json")) ?? "{}").ubah, kini: new Date().toISOString() });
  const isi = susunJejak(baru), isiLog = susunJejak(log), berubah = Object.keys(baru).filter((id) => JSON.stringify(baru[id]) !== JSON.stringify(lama[id]));
  if (isiLog !== teksLog) writeFileSync(berkasLog, isiLog);
  if (isi !== teks) writeFileSync(berkas, isi);
  console.log(berubah.length ? `jejak panduan: ${berubah.join(", ")}` : "jejak panduan: tak ada editan baru");
}
