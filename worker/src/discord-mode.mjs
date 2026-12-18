// Server resmi yang menaungi LEBIH DARI SATU game KodeGG (Des 2026).
//
// Contoh nyata: server AFK Arena memuat AFK Arena (Classic) dan AFK Arena:
// Companions. Kodenya tak bisa dipakai silang ("Each code only works on its own
// server (Classic or Companions)"), dan di #gift-code keduanya diumumkan dalam
// SATU pesan: "CLASSIC: A7F3HZIR3Q · COMPANIONS: A7NP3SGEAV". Sumber lain
// sering mencampurnya — A7NP3SGEAV (Companions) sempat tampil di halaman
// AFK Arena Classic.
//
// `mode` di discord-sumber.mjs: [{ game, kata }] — `kata` = pola regex nama
// mode ("companions?", "classic"). Urutan menentukan prioritas saat kata yang
// satu memuat yang lain.

const rx = (kata, penuh = false) => new RegExp(penuh ? `^(?:${kata})$` : `\\b(?:${kata})\\b`, "i");

/** Game dari nama channel asal ("AFK Arena #companions-updates" → afkac). */
export function modeKanal(nama, mode) {
  const kanal = String(nama ?? "").split("#").at(-1);
  if (!mode?.length || !kanal) return null;
  return mode.find((m) => rx(m.kata).test(kanal))?.game ?? null;
}

/** Semua game yang disebut sebuah teks lewat kata mode-nya. */
export function modeDisebut(teks, mode) {
  return [...new Set((mode ?? []).filter((m) => rx(m.kata).test(String(teks ?? ""))).map((m) => m.game))];
}

/** Kata pada gambar yang PERSIS label mode ("CLASSIC:", "[COMPANIONS]") → game. */
export function modeLabel(kata, mode) {
  const huruf = String(kata ?? "").replace(/[^\p{L}]/gu, "");
  return (mode ?? []).find((m) => rx(m.kata, true).test(huruf))?.game ?? null;
}

/**
 * Game untuk satu kode dari teks pengumuman.
 *  1. channel asal ber-mode (#companions-updates) → game channel itu;
 *  2. label pada baris kodenya, atau baris tepat di atasnya ("Classic: X");
 *  3. teks hanya menyebut satu mode → mode itu; tak menyebut mode → game bawaan server;
 *  4. menyebut beberapa mode tanpa label jelas → null (RAGU: jangan ditampilkan).
 */
export function gameKodeTeks(teks, code, { mode, kanalGame = null, bawaan = null } = {}) {
  if (kanalGame) return kanalGame;
  if (!mode?.length) return bawaan;
  const baris = String(teks ?? "").split("\n");
  const kecil = String(code).toLowerCase();
  for (let i = 0; i < baris.length; i++) {
    const pos = baris[i].toLowerCase().indexOf(kecil);
    if (pos < 0) continue;
    // Label terdekat DI KIRI kode pada barisnya ("Classic: AAA | Companions: BBB").
    const kiri = baris[i].slice(0, pos);
    let dekat = null;
    for (const m of mode) {
      for (const x of kiri.matchAll(new RegExp(`\\b(?:${m.kata})\\b`, "gi"))) if (!dekat || x.index > dekat.i) dekat = { i: x.index, game: m.game };
    }
    if (dekat) return dekat.game;
    for (const b of [baris[i], baris[i - 1] ?? ""]) {
      const g = modeDisebut(b, mode);
      if (g.length === 1) return g[0];
    }
  }
  const semua = modeDisebut(teks, mode);
  if (semua.length === 1) return semua[0];
  return semua.length === 0 ? bawaan : null;
}

/** Label mode dalam kurung di teks hadiah sumber lain ("rewards (Companions)") → game. */
export function modeKurung(teks, mode) {
  const g = new Set();
  for (const [, isi] of String(teks ?? "").matchAll(/\(\s*([^()]+?)\s*\)/g)) {
    const m = (mode ?? []).find((x) => rx(x.kata, true).test(isi));
    if (m) g.add(m.game);
  }
  return g.size === 1 ? [...g][0] : null; // dua label berbeda = tak jelas
}

/** Hadiah tanpa label modenya; "rewards (Classic)" tak menyisakan hadiah apa pun → null. */
export function tanpaLabelMode(teks, mode) {
  if (!modeKurung(teks, mode)) return teks ?? null;
  const sisa = String(teks).replace(/\(\s*([^()]+?)\s*\)/g, (utuh, isi) => (mode.some((m) => rx(m.kata, true).test(isi)) ? "" : utuh)).replace(/\s+/g, " ").trim();
  return !sisa || /^(?:free\s+)?rewards?$/i.test(sisa) ? null : sisa;
}
