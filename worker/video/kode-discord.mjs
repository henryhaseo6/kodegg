// Kode resmi DISCORD → kandidat video (17 Des 2026).
//
// Jalur video membaca kode baru dari roblox-codes.json (RoCodes/Den). Kode yang
// diumumkan developer di server Discord resmi sering belum dicatat sumber itu
// berjam-jam sampai berhari-hari — Anime Crusaders X DELAYSADERSCHRISTMAS (17 Des)
// tak pernah jadi video karena RoCodes terakhir mencatat kode ACX 8 Des. Situs
// sudah menampilkannya (feed Discord digabung langsung), videonya belum.
//
// Yang diambil: pengumuman ≤48 jam (sama dengan jendela "kode fresh"), server
// resmi (bukan "komunitas"), bukan kode berkuota (cepat habis), bukan bacaan OCR
// gambar, dan bukan yang sudah divonis mati (masa berlaku lewat / vote).
// Video dobel dicegah `posted` di make-videos.mjs seperti kode lain.
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";

export const DISCORD_FRESH_MS = 48 * 3600 * 1000;

/**
 * @returns {Map<string, {code: string, reward: string}[]>} game → kode resmi Discord yang layak divideokan
 */
export function kodeDiscordUntukVideo(feed, { now = Date.now(), divote = new Set(), manual, freshMs = DISCORD_FRESH_MS } = {}) {
  const { aktif } = kodeDiscord(feed ?? { pesan: [] }, { platform: "roblox", now, divote, manual });
  const out = new Map();
  for (const [game, daftar] of aktif) {
    const pilih = daftar.filter((k) => !k.komunitas && !k.kuota && !k.cekKuota && !k.dariGambar && now - (Date.parse(k.date) || 0) <= freshMs);
    if (pilih.length) out.set(game, pilih.map((k) => ({ code: k.code, reward: k.reward ?? "" })));
  }
  return out;
}
