// Kode resmi DISCORD → kandidat video (17 Des 2026).
//
// Jalur video membaca kode baru dari roblox-codes.json (RoCodes/Den). Kode yang
// diumumkan developer di server Discord resmi sering belum dicatat sumber itu
// berjam-jam sampai berhari-hari — Anime Crusaders X DELAYSADERSCHRISTMAS (17 Des)
// tak pernah jadi video karena RoCodes terakhir mencatat kode ACX 8 Des. Situs
// sudah menampilkannya (feed Discord digabung langsung), videonya belum.
//
// Yang diambil: pengumuman ≤48 jam (sama dengan jendela "kode fresh") yang belum
// divonis mati (masa berlaku lewat / vote) — termasuk server komunitas, kode
// BERKUOTA, dan bacaan OCR gambar (arahan pemilik situs 17 Des 2026). Kuota dan
// masa berlakunya ikut ke video sebagai keterangan (video/catatan-kode.mjs), jadi
// penonton yang datang belakangan tahu kenapa kodenya sudah tak jalan.
// Kode "CEK DULU" (kuota yang lewat jendela aktifnya) tetap tak ikut.
// Video dobel dicegah `posted` di make-videos.mjs seperti kode lain.
import { kodeDiscord } from "../src/sources/discord-resmi.mjs";

export const DISCORD_FRESH_MS = 48 * 3600 * 1000;

/** Field keterangan yang dibawa ke kartu video & deskripsi. */
const keterangan = (k) => ({
  ...(k.endsAt ? { endsAt: k.endsAt } : {}),
  ...(k.kuota ? { kuota: k.kuota } : {}),
  ...(k.kuotaJumlah ? { kuotaJumlah: k.kuotaJumlah } : {}),
  ...(k.kuotaSegera ? { kuotaSegera: true } : {}),
  ...(k.tungguRestart ? { tungguRestart: k.tungguRestart } : {}),
});

/**
 * @returns {Map<string, {code: string, reward: string, endsAt?: string, kuota?: number, kuotaJumlah?: number, kuotaSegera?: boolean}[]>}
 *   game → kode resmi Discord yang layak divideokan
 */
export function kodeDiscordUntukVideo(feed, { now = Date.now(), divote = new Set(), manual, freshMs = DISCORD_FRESH_MS } = {}) {
  const { aktif } = kodeDiscord(feed ?? { pesan: [] }, { platform: "roblox", now, divote, manual });
  const out = new Map();
  for (const [game, daftar] of aktif) {
    const pilih = daftar.filter((k) => !k.cekKuota && now - (Date.parse(k.date) || 0) <= freshMs);
    // `sejak` = waktu pengumuman: pengaman video dobel di make-videos (sudahTercakup).
    if (pilih.length) out.set(game, pilih.map((k) => ({ code: k.code, reward: k.reward ?? "", sejak: k.date, ...keterangan(k) })));
  }
  return out;
}

/**
 * Keterangan Discord (masa berlaku, kuota) untuk SEMUA kode yang masih aktif menurut
 * pengumuman, berapa pun umurnya: "game:kode-kecil" → { endsAt?, kuota?, … }. Dipakai
 * memperkaya kode dari RoCodes/Den yang tak mencatat tanggal kedaluwarsa (AoTR
 * LIKES1M500K "(Expires in 10D)").
 */
export function infoKodeDiscord(feed, { now = Date.now(), divote = new Set(), manual, platform = "roblox" } = {}) {
  const { aktif, lama } = kodeDiscord(feed ?? { pesan: [] }, { platform, now, divote, manual });
  const out = new Map();
  for (const m of [aktif, lama]) for (const [game, daftar] of m) {
    for (const k of daftar) {
      const info = keterangan(k);
      if (Object.keys(info).length) out.set(`${game}:${String(k.code).toLowerCase()}`, info);
    }
  }
  return out;
}

/**
 * Keterangan dari kode AKTIF di data sendiri, bentuk peta yang sama. Untuk kode baru
 * MOBILE: new-codes.json hanya memuat kode + hadiah, jadi video Tears of Themis
 * TQR1LHVMAJ dan TLoN GOBBLE26 (18 Des 2026) tayang tanpa tanggal kedaluwarsanya,
 * padahal codes.json mencatatnya.
 */
export function infoDariAktif(active) {
  const out = new Map();
  for (const k of active ?? []) {
    const info = keterangan(k);
    if (Object.keys(info).length) out.set(`${k.game}:${String(k.code).toLowerCase()}`, info);
  }
  return out;
}

/** Tempelkan keterangan Discord ke kode yang belum punya (mutasi daftar). */
export function perkayaKeterangan(daftar, info, game = (c) => c.game) {
  for (const c of daftar ?? []) {
    const i = info.get(`${game(c)}:${String(c.code).toLowerCase()}`);
    if (!i) continue;
    if (!c.endsAt && i.endsAt) c.endsAt = i.endsAt;
    if (i.tungguRestart) c.tungguRestart = i.tungguRestart;
    if (!c.kuota && i.kuota) Object.assign(c, { kuota: i.kuota, ...(i.kuotaJumlah ? { kuotaJumlah: i.kuotaJumlah } : {}), ...(i.kuotaSegera ? { kuotaSegera: true } : {}) });
  }
  return daftar;
}
