// PENGUMUMAN GRUP ROBLOX (28 Des 2026) — developer juga menulis catatan update dan kode di grup Roblox-nya
// (roblox.com/communities/<id>#!/announcements), dan daftarnya terbuka tanpa login. Untuk game yang Discord-nya
// tak kita baca, ini sering satu-satunya catatan update resmi (Pull a Seed). Diukur 28 Des 2026: dari 43 game
// teramai, 17 menulis pengumuman dalam 14 hari terakhir.
//
// Dibaca worker/baca-grup.mjs, disimpan di data/grup-roblox.json, lalu baca-update.mjs meringkasnya lewat jalur
// yang sama dengan event Roblox. Kode di teksnya yang belum kita punya jadi email cek-kode, tak dipasang otomatis.
//
// Sejak 1 Jan 2027 grup milik game yang Discord-nya terdaftar ikut dibaca, tapi cuma untuk KODE (`cumaKode`): server yang
// terdaftar belum tentu post-nya sampai ke kita (harus lewat Follow atau Forward), dan dulu mendaftarkan CAT HEIST berarti
// kehilangan grup yang membawa kodenya. Update-nya tetap dari Discord, jadi tak dobel dan tak memakai AI.
//
// Batas Roblox: 10 permintaan per menit (x-ratelimit-limit: 10;w=60), jadi satu grup tiap 6,5 detik, bergiliran.
import { kodeDariPengumuman } from "./discord-kode.mjs";
import { SERVER_RESMI } from "./discord-sumber.mjs";
import { idSitus } from "./situs-resmi.mjs";
import { UMUR_BACA_HARI } from "./update-resmi.mjs";

const JAM = 36e5, HARI = 24 * JAM;
const UA = { headers: { "user-agent": "KodeGGBot/1.0 (+https://kodegg.com)" } };
export const MIN_PUNCAK = 2000; // puncak pemain 7 hari
export const JEDA_MS = 6500;
export const WAKTU_MS = 230e3; // berjalan bersama "Tarik data" yang sekitar 5 menit, jadi tak menambah lama run
const ULANG_RAMAI = 6 * JAM; // grup yang menulis dalam 30 hari terakhir
const ULANG_SEPI = 3 * HARI; // grup yang (hampir) tak pernah menulis
const DAFTAR_GAME_HARI = 14;

/** Isi pengumuman: teks polos, atau dokumen "slate" (JSON) yang dijadikan baris-baris teks. Murni. */
export function teksGrup(isi) {
  if (isi?.plainText) return String(isi.plainText).trim();
  const baris = [], gabung = (n) => n?.text ?? (n?.children ?? []).map(gabung).join("");
  const jalan = (n) => { if (!n?.children) return; if (n.children.some((x) => typeof x?.text === "string")) baris.push(gabung(n)); else n.children.forEach(jalan); };
  try { jalan(JSON.parse(isi?.slate ?? "")); } catch { return ""; }
  return baris.join("\n").replace(/[\u200B\uFEFF]/g, "").replace(/\n{3,}/g, "\n\n").trim();
}

const gameDiscord = new Set(Object.values(SERVER_RESMI).flatMap((s) => [s.game, ...(s.games ?? [])]).filter(Boolean));

/** Game per grup yang dipantau: cukup ramai dan masih ada. Murni. */
export function kandidatGrup(games, { min = MIN_PUNCAK } = {}) {
  const per = new Map();
  for (const [id, g] of Object.entries(games ?? {})) {
    if (!g.grup || g.hilangSejak || (g.peak7 ?? g.players ?? 0) < min) continue;
    if (!per.has(g.grup)) per.set(g.grup, { grup: g.grup, puncak: 0, diperbarui: 0, games: [] });
    const x = per.get(g.grup);
    x.games.push({ id, nama: g.rawName ?? g.name, universeId: g.universeId, placeId: g.rootPlaceId ?? g.placeId ?? null });
    x.puncak = Math.max(x.puncak, g.peak7 ?? g.players ?? 0);
    x.diperbarui = Math.max(x.diperbarui, Date.parse(g.diperbarui ?? "") || 0);
  }
  return [...per.values()];
}

/**
 * Giliran run ini, yang paling mungkin membawa kabar lebih dulu: gamenya baru diperbarui sejak grupnya dibaca,
 * lalu yang belum pernah dibaca, lalu yang sudah waktunya. Sama gilirannya → yang teramai. Murni.
 */
export function giliranGrup(kandidat, keadaan, now = Date.now()) {
  const nilai = (k) => {
    const s = keadaan?.[k.grup], baca = Date.parse(s?.baca ?? "") || 0;
    if (!baca) return 1;
    const aktif = now - (Date.parse(s.akhir ?? "") || 0) < 30 * HARI;
    if (aktif && k.diperbarui > baca) return 0;
    return now - baca >= (aktif ? ULANG_RAMAI : ULANG_SEPI) ? 2 : null;
  };
  return kandidat.map((k) => [nilai(k), k]).filter(([n]) => n != null).sort(([a, x], [b, y]) => a - b || y.puncak - x.puncak).map(([, k]) => k);
}

const rata = (s) => ` ${String(s ?? "").normalize("NFKC").toLowerCase().replace(/\[[^\]]*\]|\([^)]*\)/g, " ").replace(/['’]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim()} `;
// "Our new game is out", "released a new game called ..." — bukan "new game mode" atau "new gamepass".
const GAME_BARU = /\bnew game\b(?!\s*(?:mode|pass|play|feature|content|update|changing))/i;
/**
 * Kabar tentang game LAIN milik developer yang sama (28 Des 2026: "Our new game is out: SIMPLE WHEELIE!" di grup
 * Simple Drift, dan kode LAUNCH milik Destroy Robots di grup Defeat Ragdolls). Murni.
 * @param {string[]} nama  nama semua game lain di grup itu, sekecil apa pun
 */
export function tentangLain(teks, games, nama = []) {
  if (GAME_BARU.test(teks)) return true;
  const kita = games.map((g) => rata(g.nama)), isi = rata(teks);
  // Nama generik satu kata ("Lobby", "Testing") tak dihitung, juga yang merupakan bagian dari nama game kita.
  if (nama.some((n) => { const x = rata(n), t = x.trim(); return (t.includes(" ") || t.length >= 8) && isi.includes(x) && !kita.some((k) => k.includes(x)); })) return true;
  const tempat = [...String(teks).matchAll(/roblox\.com\/(?:[a-z-]+\/)?games\/(\d+)/gi)].map((m) => m[1]), sah = new Set(games.map((g) => String(g.placeId ?? "")));
  return tempat.length > 0 && games.every((g) => g.placeId) && !tempat.some((t) => sah.has(t));
}

/**
 * Pengumuman ini tentang game yang mana? Grup dengan satu game: game itu. Grup dengan beberapa game ramai:
 * cuma bila teksnya menyebut tepat satu di antaranya, dan game itu kita pantau. Murni.
 * @param {string[]} lain  nama game ramai lain milik grup yang sama
 */
export function gameUntuk(teks, games, lain = []) {
  if (games.length === 1 && !lain.length) return games[0];
  const isi = rata(teks), disebut = (n) => rata(n).trim().length > 2 && isi.includes(rata(n));
  const kena = games.filter((g) => disebut(g.nama));
  return kena.length === 1 && !lain.some(disebut) ? kena[0] : null;
}

/** Jawaban API satu grup → pesan siap diringkas (≤7 hari) dan waktu pengumuman terakhirnya. Murni. */
export function uraiGrup(k, data, { lain = [], nama = [], now = Date.now() } = {}) {
  const pesan = [], kita = new Set(k.games.map((g) => rata(g.nama)));
  lain = lain.filter((n) => !kita.has(rata(n))); // simpanan lama bisa memuat game yang sekarang ikut dipantau
  let akhir = null, asing = 0;
  for (const a of data ?? []) {
    const t = Date.parse(a.createdAt ?? "");
    if (!a.id || !t || a.deletedAt) continue;
    const waktu = new Date(t).toISOString();
    if (!akhir || waktu > akhir) akhir = waktu;
    if (now - t > UMUR_BACA_HARI * HARI) continue;
    const teks = [String(a.name ?? "").trim(), teksGrup(a.message?.content)].filter(Boolean).join("\n");
    const g = tentangLain(teks, k.games, nama) ? null : gameUntuk(teks, k.games, lain);
    if (!g) { asing++; continue; }
    // `polos` = kode berupa kata biasa ("Use code PULL"): semua kode di sini cuma jadi email cek-kode, jadi ikut dilaporkan.
    const { kode: pasti, polos = [] } = kodeDariPengumuman(teks, { asal: "Roblox #announcements", waktu }), kode = [...pasti, ...polos.map((code) => ({ code }))];
    pesan.push({ p: { id: idSitus(`grup:${a.id}`, waktu), waktu, game: g.id, platform: "roblox", server: `${g.nama} (grup Roblox)`, situs: true, grup: true, url: `https://www.roblox.com/communities/${k.grup}/x#!/announcements/${a.id}`, cuplikan: teks.replace(/\s+/g, " ").slice(0, 300), kode }, teks });
  }
  return { pesan, akhir, asing };
}

/**
 * Baca grup giliran run ini, pelan. Ditolak (429) dua kali beruntun atau waktunya habis → sisanya run berikutnya.
 * @param {{grup?:object, pesan?:object[]}} lama  isi data/grup-roblox.json
 */
export async function bacaGrup(games, lama, { now = Date.now(), ambil = fetch, jeda = JEDA_MS, waktu = WAKTU_MS, jam = Date.now, tidur = (ms) => new Promise((r) => setTimeout(r, ms)), discord = gameDiscord, min } = {}) {
  const kandidat = kandidatGrup(games, min != null ? { min } : {}), dipantau = new Map(kandidat.map((k) => [String(k.grup), k]));
  const antre = giliranGrup(kandidat, lama?.grup, now), grup = {}, mulai = jam(), log = [], dibacaKini = new Set();
  for (const [id, s] of Object.entries(lama?.grup ?? {})) if (dipantau.has(id)) grup[id] = s;
  const baru = [];
  let dibaca = 0, gagal = 0, tolak = 0, asing = 0;
  for (const k of antre) {
    if (jam() - mulai > waktu) break;
    if (dibaca + gagal) await tidur(jeda);
    try {
      const r = await ambil(`https://groups.roblox.com/v1/groups/${k.grup}/announcements`, { ...UA, signal: AbortSignal.timeout(15_000) });
      if (r.status === 429) { gagal++; if (++tolak >= 2) { log.push(`::warning title=Grup Roblox::dibatasi Roblox (429) sesudah ${dibaca} grup, sisanya run berikutnya`); break; } await tidur(jeda * 3); continue; }
      tolak = 0;
      const s = { ...grup[k.grup], baca: new Date(now).toISOString() };
      if (r.status === 403) { grup[k.grup] = { ...s, tertutup: true }; dibaca++; continue; } // grupnya menutup pengumuman untuk umum
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data = (await r.json()).data ?? [];
      delete s.tertutup;
      // Daftar game grupnya cuma perlu kalau ada kabar baru: menentukan pengumuman ini tentang game yang mana.
      if (data.some((a) => now - Date.parse(a.createdAt ?? 0) <= UMUR_BACA_HARI * HARI) && now - (Date.parse(s.daftarPada ?? "") || 0) > DAFTAR_GAME_HARI * HARI) {
        const d = await ambil(`https://games.roblox.com/v2/groups/${k.grup}/gamesV2?accessFilter=2&limit=50&sortOrder=Asc`, { ...UA, signal: AbortSignal.timeout(15_000) });
        if (!d.ok) throw new Error(`daftar game HTTP ${d.status}`);
        const daftar = (await d.json()).data ?? [], kita = new Set(k.games.map((g) => String(g.universeId)));
        s.lain = gameLain(daftar, k.games);
        s.nama = daftar.filter((x) => !kita.has(String(x.id))).map((x) => x.name);
        s.daftarPada = new Date(now).toISOString();
      }
      const x = uraiGrup(k, data, { lain: s.lain ?? [], nama: s.nama ?? [], now });
      if (x.akhir) s.akhir = x.akhir;
      grup[k.grup] = s;
      baru.push(...x.pesan); asing += x.asing; dibaca++; dibacaKini.add(String(k.grup));
    } catch { gagal++; }
  }
  // Grup yang dibaca run ini memakai isi barunya (editan & hapusan ikut); yang lain memakai simpanannya.
  const milik = (p) => /communities\/(\d+)/.exec(p.url ?? "")?.[1];
  const pesan = [...baru, ...(lama?.pesan ?? []).filter(({ p }) => !dibacaKini.has(milik(p)) && dipantau.has(milik(p)) && now - Date.parse(p.waktu) <= UMUR_BACA_HARI * HARI)]
    .map(({ p: { cumaKode: _, ...p }, teks }) => ({ p: { ...p, ...(discord.has(p.game) ? { cumaKode: true } : {}) }, teks }))
    .sort((a, b) => a.p.game.localeCompare(b.p.game) || b.p.waktu.localeCompare(a.p.waktu));
  log.push(`Grup Roblox: ${dibaca} dari ${antre.length} grup giliran dibaca (${kandidat.length} dipantau), ${gagal} gagal, ${pesan.length} pengumuman ≤${UMUR_BACA_HARI} hari${asing ? `, ${asing} tentang game lain dilewati` : ""}`);
  return { grup, pesan, dibaca, gagal, log };
}

/** Game ramai lain di grup yang sama: minimal 5% kunjungan game terbesar kita, bukan tempat uji coba. Murni. */
export function gameLain(daftar, games) {
  const kita = new Set(games.map((g) => String(g.universeId))), d = daftar ?? [];
  const besar = Math.max(0, ...d.filter((x) => kita.has(String(x.id))).map((x) => x.placeVisits ?? 0));
  return d.filter((x) => !kita.has(String(x.id)) && (x.placeVisits ?? 0) >= besar * 0.05 && (x.placeVisits ?? 0) > 1000).map((x) => x.name);
}
