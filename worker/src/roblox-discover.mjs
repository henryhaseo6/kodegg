// Discovery game Roblox TERPOPULER (Fase 3 auto-expand).
//
// Ambil daftar "Top Playing Now" dari explore-api RESMI Roblox → game diurut
// pemain KONKUREN terbanyak, lengkap dengan universeId + playerCount + nama.
// Dipakai fetch-roblox untuk MENUMBUHKAN daftar game otomatis, dimulai dari yang
// paling ramai (yang punya halaman kode di RoCodes).

import { fetchRobloxDenSlugs } from "./sources/robloxden.mjs";

const UA = "KodeGGBot/1.0 (+https://kodegg.com)"; // jujur, bukan Chrome (audit masalah 7, 16 Des 2026)

// Slug game (mis. "Blue Lock Rivals" → "blue-lock-rivals") — pola sama dg slug
// RoCodes, jadi dipakai untuk menebak path /codes/<slug>.
export function slugify(s) {
  return (s ?? "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// Semua sort game explore-api Roblox. Gabungan → ~450 game populer unik per negara (jauh
// lebih banyak dari satu sort yg cuma ~95).
//
// DAFTARNYA BEDA PER NEGARA, dan tanpa `country` Roblox memakai negara IP peminta. Runner GitHub ada di Amerika, jadi
// sampai 21 Des 2026 bot hanya melihat ranking Amerika: Tukang Parkir Simulator, Build a Mosque, Knife For Animals,
// dan game lain yang ramai di Indonesia tak pernah terlihat. Diukur hari itu, game ≥2.000 pemain: us 287, id 289,
// all 304, us+id 365. Indonesia pengunjung utama kita, us & all menutup sisanya.
const NEGARA = ["id", "us", "all"];
const SORTS = ["top-playing-now", "top-trending", "up-and-coming", "fun-with-friends", "top-revisited", "top-earning", "top-rated"];

/**
 * Game Roblox terpopuler saat ini dari SEMUA sort (urut pemain terbanyak, unik).
 * @returns {Promise<{name:string, universeId:number, players:number}[]>}
 */
export async function discoverTopGames() {
  const games = new Map(); // universeId → {name, universeId, players} (pemain tertinggi menang)
  // Negara bergiliran, sort-nya serentak: 7 permintaan sekaligus, bukan 21. Sesinya baru per negara: Roblox
  // mengingat negara di sesi, jadi satu sesi untuk semua mengembalikan daftar negara pertama tiga kali.
  for (const negara of NEGARA) {
    const sid = globalThis.crypto?.randomUUID?.() ?? "00000000-0000-4000-8000-000000000000";
    await Promise.all(SORTS.map(async (s) => {
      try {
        const res = await fetch(`https://apis.roblox.com/explore-api/v1/get-sort-content?sessionId=${sid}&country=${negara}&sortId=${s}`, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) });
        if (!res.ok) return;
        for (const g of (await res.json()).games ?? []) {
          const uid = g.universeId;
          if (!uid || !g.name) continue;
          const players = g.playerCount ?? 0;
          const cur = games.get(uid);
          if (!cur || players > cur.players) games.set(uid, { name: g.name, universeId: uid, players });
        }
      } catch {
        /* satu sort gagal → lanjut */
      }
    }));
  }
  return [...games.values()].sort((a, b) => b.players - a.players);
}

// Slug game UNGGULAN dari HOMEPAGE RoCodes (widget "Top Games" + baru diupdate).
// Ini ranking RoCodes SENDIRI (game teramai yg punya kode) → slug-nya PERSIS,
// bukan tebakan dari nama. Menutup celah fuzzy-match: game spt "+1 Speed Keyboard
// Escape", "Escape Tsunami For Brainrots", "Roblox Knockout" yg nama Roblox-nya
// tak memetakan bersih ke slug RoCodes → dulu kelewat walau paling ramai.
export async function fetchRoCodesFeatured() {
  try {
    const res = await fetch("https://rocodes.gg/", { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) });
    if (!res.ok) return [];
    const html = await res.text();
    return [...new Set([...html.matchAll(/\/codes\/([a-z0-9-]+)/g)].map((m) => m[1]))];
  } catch {
    return [];
  }
}

// Slug "escape-tsunami-for-brainrots" → "Escape Tsunami For Brainrots" (placeholder;
// nama asli di-override dari <title> halaman RoCodes saat fetch).
function titleFromSlug(slug) {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

// Semua slug game yang PUNYA halaman kode di RoCodes (dari sitemap) — dipakai
// untuk memvalidasi/mencocokkan nama game Roblox ke slug RoCodes yang benar.
export async function fetchRoCodesSlugs() {
  return new Set((await fetchRoCodesIndex()).keys());
}

/**
 * Peta slug → <lastmod> (ms) dari sitemap RoCodes. Sejajar dg fetchRobloxDenIndex.
 *
 * Dipakai untuk MENGUKUR keandalan `lastmod` (lihat catatan probe di
 * fetch-roblox.mjs): kalau stempelnya terbukti diperbarui segera setelah kode
 * ditambahkan, penarikan halaman bisa digerbangi seperti Den — memangkas 8.400
 * permintaan/hari jadi beberapa ratus TANPA kehilangan kecepatan. Kalau ternyata
 * telat, gerbang itu justru akan memperlambat deteksi kode baru, dan kecepatan
 * adalah jualan utama KodeGG. Jadi diukur dulu, jangan diasumsikan.
 */
export async function fetchRoCodesIndex() {
  const peta = new Map();
  try {
    const res = await fetch("https://rocodes.gg/sitemap-codes.xml", { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(15000) });
    if (!res.ok) return peta;
    const xml = await res.text();
    for (const blok of xml.match(/<url>[\s\S]*?<\/url>/g) ?? []) {
      const slug = /\/codes\/([a-z0-9-]+)\s*</.exec(blok)?.[1];
      if (!slug) continue;
      const lm = Date.parse(/<lastmod>([^<]+)<\/lastmod>/.exec(blok)?.[1] ?? "") || 0;
      if (lm > (peta.get(slug) ?? 0)) peta.set(slug, lm);
    }
  } catch { /* kosong = perlakukan seperti tak ada info */ }
  return peta;
}

// Nama Roblox penuh dekorasi ([UPD], (New), emoji, "RP", "Release"). Hasilkan
// beberapa kandidat slug bersih untuk dicocokkan ke set RoCodes.
const NOISE = new Set(["upd", "update", "new", "release", "released", "codes", "code", "register", "now", "out", "beta", "free", "the", "a", "2025", "2026"]);
/** Kata-kata nama game: semuanya, dan tanpa kata hiasan (NOISE). */
function kataNama(name) {
  const n = name
    .toLowerCase()
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^\x00-\x7f]/g, " ") // buang emoji/non-ASCII
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  const w = n.split(/\s+/).filter(Boolean);
  const core = w.filter((x) => !NOISE.has(x));
  return [w, core];
}
/** Slug dari nama UTUH, tanpa membuang kata yang bermakna. */
export const slugUtuh = (name) => kataNama(name).filter((a) => a.length).map((a) => a.join("-"));
export function candidateSlugs(name) {
  const [w, core] = kataNama(name);
  const c = new Set();
  for (const arr of [w, core]) {
    if (!arr.length) continue;
    c.add(arr.join("-"));
    if (arr.length > 1) {
      c.add(arr.slice(0, -1).join("-"));
      c.add(arr.slice(1).join("-"));
    }
  }
  return [...c].filter(Boolean);
}
export function matchSlug(name, roset) {
  for (const s of candidateSlugs(name)) if (roset.has(s)) return s;
  return null;
}

// Token-match LONGGAR untuk game API yg tak exact-match: cocokkan token inti nama
// ke slug RoCodes/Den. WAJIB diverifikasi universeId di fetch-roblox (needsVerify)
// → aman dari false-positive (mis. "Mansion Tycoon" ke-match "sea-mansion-tycoon"
// yg BEDA game; verifikasi universeId membuangnya). "simulator"/"roblox" dst =
// noise agar "Bee Swarm Simulator" ↔ slug "bee-swarm-simulator" tetap ketemu.
const TNOISE = new Set(["upd", "update", "new", "release", "released", "codes", "code", "register", "now", "out", "beta", "free", "the", "a", "x", "simulator", "sim", "2024", "2025", "2026", "roblox"]);
function coreTokens(s) {
  return (s ?? "").toLowerCase().replace(/\[[^\]]*\]/g, " ").replace(/\([^)]*\)/g, " ").replace(/[^\x00-\x7f]/g, " ").replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter((w) => w && !TNOISE.has(w));
}
function buildSlugIndex(slugSet) {
  return [...slugSet].map((s) => ({ slug: s, t: new Set(s.split("-").filter((w) => !TNOISE.has(w))) }));
}
// Kandidat terbaik: SEMUA token nama ada di slug, dan slug menambah ≤1 token
// (lebih dari itu berisiko game lain). Butuh ≥2 token inti biar tak generik.
function bestTokenMatch(name, slugIndex) {
  const gt = coreTokens(name);
  if (gt.length < 2) return null;
  let best = null;
  let bestExtra = Infinity;
  for (const r of slugIndex) {
    if (!gt.every((w) => r.t.has(w))) continue;
    const extra = r.t.size - gt.length;
    if (extra >= 0 && extra < bestExtra) {
      best = r.slug;
      bestExtra = extra;
    }
  }
  return bestExtra <= 1 ? best : null;
}

// Tebak genre dari nama/slug (heuristik ringan) supaya game hasil discovery tetap
// punya genre untuk filter hub. Konservatif — hanya kategori yang jelas.
/**
 * Genre RESMI dari Roblox → kosakata genre situs kita.
 *
 * KENAPA. `inferGenres` di bawah menebak genre dari NAMA game, dan tebakan itu
 * buruk: diukur 6 Agu 2026 atas 100 game teratas, 54 tak menghasilkan genre sama
 * sekali, dan yang menghasilkan kerap meleset — Rivals ditebak "sports" padahal
 * Shooter › Deathmatch, Anime Expeditions ditebak "anime" padahal Strategy ›
 * Tower Defense.
 *
 * Sementara itu `games.roblox.com/v1/games` — yang SUDAH kita panggil tiap jam
 * untuk jumlah pemain — memulangkan `genre_l1`/`genre_l2`, taksonomi dua tingkat
 * bikinan Roblox sendiri. Kita membayar tarikannya lalu membuang jawabannya.
 *
 * Kosakatanya dikumpulkan dari data, bukan dikarang: 250 game teratas
 * menghasilkan 14 nilai genre_l1, semuanya tertutup di bawah.
 *
 * `anime` sengaja TIDAK ada di sini: Roblox tak punya genre itu, padahal bagi
 * pembaca kita ia penanda yang paling berarti. Tag itu tetap datang dari
 * inferGenres dan digabung, bukan digantikan.
 */
const RBX_L1 = {
  "Simulation": "simulator",
  "Action": "fighting",
  "Survival": "survival",
  "RPG": "rpg",
  "Roleplay & Avatar Sim": "roleplay",
  "Sports & Racing": "sports",
  "Strategy": "strategy",
  "Shooter": "shooter",
  "Adventure": "adventure",
  "Party & Casual": "casual",
  "Obby & Platformer": "obby",
  "Shopping": "casual",
  "Social": "casual",
  "Entertainment": "casual",
};
// Sub-genre yang memberi keterangan LEBIH TEPAT daripada induknya.
const RBX_L2 = {
  "Tower Defense": "td",
  "Open World Action": "adventure",
  "Tycoon": "simulator",
  "Pet Care": "roleplay",
};

/** @returns {string[]} kunci genre situs, dari genre resmi Roblox. */
export function genreDariRoblox(l1, l2) {
  const out = [];
  const a = RBX_L1[String(l1 ?? "").trim()];
  if (a) out.push(a);
  const b = RBX_L2[String(l2 ?? "").trim()];
  if (b) out.push(b);
  return [...new Set(out)];
}

export function inferGenres(name, slug = "") {
  const s = `${name} ${slug}`.toLowerCase();
  const g = [];
  const has = (re) => re.test(s);
  if (has(/anime|vanguard|jujutsu|bleach|naruto|demon|slayer|dragon.?ball|shinobi|ninja|solo.?level|z.?battlegrounds|blox.?fruit|one.?piece|soul/)) g.push("anime");
  if (has(/simulator|tycoon|clicker|merge|idle|pet.?sim|incremental/)) g.push("simulator");
  if (has(/fruit|piece|legacy|rpg|adventure|rogue|dungeon|quest|saga|isekai/)) g.push("rpg");
  if (has(/soccer|basketball|volleyball|football|sport|rivals|blue.?lock|hoops|kick/)) g.push("sports");
  if (has(/tower.?defense|-td-|defense|vanguard|adventures/)) g.push("td");
  if (has(/dress|impress|fashion|makeover|design|life.?together|roleplay|-rp\b|salon/)) g.push("roleplay");
  if (has(/battlegrounds|fight|combat|strongest|blade|arena|brawl/)) g.push("fighting");
  if (has(/survival|forest|nights|sea|island|raft|hospital|escape/)) g.push("survival");
  return [...new Set(g)];
}

/**
 * Game populer yang punya halaman kode di RoCodes ATAU Roblox Den, urut pemain
 * terbanyak. Tiap game bawa slug untuk masing-masing sumber yang punya (bisa
 * salah satu / keduanya) → dua primary saling melengkapi coverage.
 * @returns {Promise<{rocodesSlug:string|null, denSlug:string|null, name:string, universeId:number, players:number}[]>}
 */
export async function discoverPopularWithCodes(top) {
  const [roset, denset, featured] = await Promise.all([fetchRoCodesSlugs(), fetchRobloxDenSlugs(), fetchRoCodesFeatured()]);
  const out = [];
  const seen = new Set();
  // 1) UNGGULAN RoCodes DULU (slug persis dari homepage) → jaminan game teramai
  //    ketarik walau nama Roblox-nya tak match fuzzy. players/universeId nyusul
  //    saat fetch; ditandai `featured` agar tetap ikut cross-check editorial.
  for (const slug of featured) {
    if (seen.has(slug)) continue;
    seen.add(slug);
    out.push({ rocodesSlug: slug, denSlug: denset.has(slug) ? slug : null, name: titleFromSlug(slug), universeId: null, players: 0, featured: true });
  }
  // 2) DISCOVERY explore-api Roblox. Untuk TIAP game unik: exact-match slug dulu;
  //    kalau gagal, token-match longgar (ditandai needsVerify → fetch-roblox
  //    memverifikasi universeId sebelum menerima). Cakup seluruh ~367 game unik.
  const roIndex = buildSlugIndex(roset);
  const denIndex = buildSlugIndex(denset);
  for (const g of top) {
    const cands = candidateSlugs(g.name);
    let rocodesSlug = cands.find((s) => roset.has(s)) ?? null;
    let denSlug = cands.find((s) => denset.has(s)) ?? null;
    let needsVerify = false;
    // Slug yang cocok hanya sesudah kata pertama/terakhirnya dibuang bisa milik game lain: "CAT HEIST" → "heist"
    // (30 Des 2026). Diverifikasi seperti token-match.
    if ((rocodesSlug ?? denSlug) && !slugUtuh(g.name).includes(rocodesSlug ?? denSlug)) needsVerify = true;
    if (!rocodesSlug && !denSlug) {
      // Belum exact → coba token-match (RoCodes dulu, katalognya jauh lebih besar).
      rocodesSlug = bestTokenMatch(g.name, roIndex);
      if (!rocodesSlug) denSlug = bestTokenMatch(g.name, denIndex);
      if (!rocodesSlug && !denSlug) continue;
      needsVerify = true; // identitas belum pasti → wajib cek universeId
    }
    const key = rocodesSlug ?? denSlug;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ rocodesSlug, denSlug, name: g.name, universeId: g.universeId, players: g.players, needsVerify });
  }
  return out;
}
