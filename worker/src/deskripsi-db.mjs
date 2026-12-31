// DATABASE DESKRIPSI GAME ROBLOX (15 Des 2026) — arsip deskripsi resmi semua
// game yang kita pantau, plus riwayat setiap perubahannya, lengkap dengan
// waktu pengambilannya.
//
// KENAPA: sejak akhir Nov 2026 Roblox Den menyajikan halaman basi ke semua
// user-agent non-browser (lihat memori "den-stale-for-bots"), jadi kode baru
// game yang hanya bersumber Den telat berhari-hari. Pengembang sering
// menulis kode barunya di deskripsi game — sumber pertama, langsung dari
// Roblox. Database ini bahan bakunya: AI membaca HANYA versi yang berubah
// (lihat deskripsi-kode.mjs & worker/AI-DESKRIPSI.md), bukan 1.200+ deskripsi
// tiap jam.
//
// ONGKOS NOL: deskripsi sudah ikut terbawa di games.roblox.com/v1/games yang
// dipanggil tiap jam untuk jumlah pemain (fetchPlayers). Tak ada permintaan
// tambahan ke Roblox.
//
// BERKAS (worker/data/roblox-deskripsi/):
//   terkini.json          versi TERAKHIR tiap game: { teks, sidik, sejak }.
//                         Hanya ditulis ulang kalau ada yang berubah, satu game
//                         per baris supaya diff git kecil.
//   riwayat-YYYY-MM.jsonl SEMUA versi yang pernah terlihat (append-only), satu
//                         baris per versi: { game, at, sidik, sidikLama, teks }.
//                         Potret pertama tiap game ikut masuk (sidikLama null),
//                         jadi riwayatnya utuh sejak hari pertama.
//
// Hasil AI ada di berkas terpisah (kode-ai.json), ditulis baca-deskripsi-api.mjs di run bot
// yang sama (sebelum 18 Des 2026: jadwal Claude Code). Cukup SATU penulis: alur push bot
// memakai rebase -X theirs yang memenangkan versi bot.

import { createHash } from "node:crypto";
import { readFile, writeFile, appendFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

/** Sidik pendek sebuah teks deskripsi (pembanding versi). */
export const sidik = (teks) => createHash("sha256").update(String(teks ?? ""), "utf8").digest("hex").slice(0, 16);

/**
 * Bandingkan deskripsi run ini dengan versi terakhir yang tersimpan.
 *
 * Game yang TIDAK ada di `sekarang` (batch API gagal, game hilang) dibiarkan
 * apa adanya — tak terambil bukan berarti deskripsinya berubah jadi kosong.
 *
 * @param {object} o
 * @param {Map<string,string>} o.sekarang  game → teks deskripsi yang berhasil diambil run ini
 * @param {Record<string,{teks:string,sidik:string,sejak:string}>} [o.terkini]  isi terkini.json
 * @param {string} o.now  waktu run (ISO)
 * @returns {{ terkini: Record<string,object>, versiBaru: object[] }}
 */
export function catatVersi({ sekarang, terkini = {}, now }) {
  const baru = { ...terkini };
  const versiBaru = [];
  for (const [game, teks0] of sekarang) {
    if (!game) continue;
    const teks = String(teks0 ?? "");
    const s = sidik(teks);
    const lama = terkini[game];
    if (lama && lama.sidik === s) continue;
    // `awal` = pertama kali deskripsi game ini terlihat: kode yang sudah tertulis di situ tak diketahui umurnya.
    baru[game] = { teks, sidik: s, sejak: now, ...(lama ? {} : { awal: true }) };
    versiBaru.push({ game, at: now, sidik: s, sidikLama: lama?.sidik ?? null, teks });
  }
  return { terkini: baru, versiBaru };
}

/** terkini.json: urut per game, satu game per baris (diff git kecil & stabil). */
export function susunTerkini(terkini) {
  const baris = Object.keys(terkini)
    .sort()
    .map((g) => `${JSON.stringify(g)}:${JSON.stringify(terkini[g])}`);
  return `{"v":1,"game":{\n${baris.join(",\n")}\n}}\n`;
}

export const DIR_DESKRIPSI = (dataDir) => resolve(dataDir, "roblox-deskripsi");

export async function bacaTerkini(dataDir) {
  try {
    const j = JSON.parse(await readFile(resolve(DIR_DESKRIPSI(dataDir), "terkini.json"), "utf8"));
    return j?.game ?? {};
  } catch {
    return {};
  }
}

/**
 * Satu putaran pencatatan: bandingkan, lalu tulis terkini.json + tambahkan
 * versi baru ke riwayat bulanan. Tak menulis apa pun kalau tak ada perubahan.
 */
// `asal` = Map(game → { nama, placeId }) untuk game yang BELUM ada di roblox-codes.json: tanpa ini email
// "cek kode"-nya tak punya nama maupun tautan (issue #214, Fight Chickens, 31 Des 2026).
export async function simpanDeskripsi(dataDir, sekarang, now, diganti = [], asal = new Map()) {
  const dir = DIR_DESKRIPSI(dataDir);
  const terkini = await bacaTerkini(dataDir);
  for (const g of diganti) if (sekarang.has(g)) delete terkini[g]; // halamannya kini milik game lain: ini versi pertamanya
  const awal = Object.keys(terkini).length === 0;
  const hasil = catatVersi({ sekarang, terkini, now });
  let asalBaru = false;
  for (const [game, a] of asal) {
    const v = hasil.terkini[game];
    if (!v || !a?.placeId || (v.asal?.placeId === a.placeId && v.asal?.nama === a.nama)) continue;
    hasil.terkini[game] = { ...v, asal: { nama: a.nama, placeId: a.placeId } };
    asalBaru = true;
  }
  if (asalBaru && !hasil.versiBaru.length) await writeFile(resolve(dir, "terkini.json"), susunTerkini(hasil.terkini));
  if (hasil.versiBaru.length) {
    await mkdir(dir, { recursive: true });
    await writeFile(resolve(dir, "terkini.json"), susunTerkini(hasil.terkini));
    const bulan = now.slice(0, 7);
    await appendFile(resolve(dir, `riwayat-${bulan}.jsonl`), hasil.versiBaru.map((v) => JSON.stringify(v)).join("\n") + "\n");
  }
  return { awal, total: Object.keys(hasil.terkini).length, berubah: hasil.versiBaru.filter((v) => v.sidikLama).length, baru: hasil.versiBaru.filter((v) => !v.sidikLama).length, versiBaru: hasil.versiBaru };
}
