// Kode dari pengumuman Discord RESMI developer (data/discord-feed.json, diisi
// baca-discord.mjs dari channel yang di-Follow ke server KodeGG). Dipakai dua
// jalur: game mobile (fetch-codes.mjs, sumber "Discord resmi") dan Roblox (situs:
// lib/roblox.mjs, kelompok kode resmi).
//
// Aturan aktif:
//  - pengumuman ≤ UMUR_MAKS_HARI hari (Follow tak pernah membawa pengumuman lama);
//  - masa berlaku yang ditulis developer ("Valid Until") yang sudah lewat → mati;
//  - pengumuman "Old codes are expired / All older codes are gone" mematikan
//    kode Discord game itu dari pengumuman SEBELUMNYA.
// Sumber ini pelengkap: tak pernah meng-cover game, jadi tak bisa mengarsipkan
// kode dari sumber lain.
import { readFile } from "node:fs/promises";
import { pesanManual } from "../pengumuman-manual.mjs";

export const SUMBER = "Discord resmi";
export const UMUR_MAKS_HARI = 30;

/** Kode Discord per game untuk satu platform: { aktif: Map(game → kode[]), mati: kode[] }. */
// `manual` = pengumuman resmi yang dimasukkan tangan (pengumuman-manual.mjs),
// digabung dengan feed lalu diurutkan menurut waktu terbit.
export function kodeDiscord(feed, { platform, now = Date.now(), umurMaksMs = UMUR_MAKS_HARI * 864e5, manual = pesanManual() } = {}) {
  const pesan = [...(feed?.pesan ?? []), ...manual]
    .filter((p) => p.platform === platform && p.game && p.jenis !== "follow")
    .sort((a, b) => (Date.parse(a.waktu ?? "") || 0) - (Date.parse(b.waktu ?? "") || 0));
  const batasMati = new Map(); // game → waktu pengumuman "kode lama mati" terakhir
  for (const p of pesan) if (p.semuaLamaMati) batasMati.set(p.game, Math.max(batasMati.get(p.game) ?? 0, Date.parse(p.waktu) || 0));
  const aktif = new Map(), mati = [];
  for (const p of pesan) {
    const t = Date.parse(p.waktu ?? "") || 0;
    if (!t || now - t > umurMaksMs) continue;
    for (const k of p.kode ?? []) {
      const item = { game: p.game, code: k.code, reward: k.reward ?? null, endsAt: k.endsAt ?? null, date: new Date(t).toISOString(), url: p.url ?? null, server: p.server ?? null };
      const lewat = (k.endsAt && Date.parse(k.endsAt) <= now) || t < (batasMati.get(p.game) ?? 0);
      const daftar = aktif.get(p.game) ?? [];
      const i = daftar.findIndex((x) => x.code.toLowerCase() === k.code.toLowerCase());
      if (i >= 0) daftar.splice(i, 1); // pengumuman yang lebih baru menang
      if (lewat) mati.push(item);
      else daftar.push(item);
      aktif.set(p.game, daftar);
    }
  }
  return { aktif, mati };
}

export async function bacaFeed(path) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch {
    return { pesan: [] };
  }
}

/** Jalur mobile (fetch-codes): item & item expired berformat sumber lain. */
export async function fetchDiscordResmi({ games, feedPath, now = Date.now(), log = () => {} }) {
  const hasil = { items: [], expiredItems: [], expired: new Set(), covered: new Set(), failed: 0 };
  const { aktif, mati } = kodeDiscord(await bacaFeed(feedPath), { platform: "mobile", now });
  const bentuk = (k, status) => ({
    game: k.game, gameName: games[k.game]?.name ?? k.game, code: k.code, reward: k.reward, source: SUMBER, sourceUrl: k.url,
    date: k.date, endsAt: k.endsAt, claimUrl: null, perm: false, status,
  });
  for (const [game, daftar] of aktif) {
    if (!games[game]) continue;
    for (const k of daftar) hasil.items.push(bentuk(k, "active"));
  }
  for (const k of mati) {
    if (!games[k.game]) continue;
    hasil.expiredItems.push({ ...bentuk(k, "expired"), expiredAt: k.endsAt ?? k.date, expiredBy: "sumber" });
    hasil.expired.add(`${k.game}:${k.code}`);
  }
  if (hasil.items.length || hasil.expiredItems.length) log(`[discord] ✓ ${hasil.items.length} kode resmi aktif + ${hasil.expiredItems.length} lewat masa berlaku`);
  return hasil;
}
