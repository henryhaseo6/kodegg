// Genre Roblox: label, urutan, dan alamat halaman hub per genre.
//
// Kenapa ada hub per genre (Des 2026): Search Console mencatat cuma ~465 dari
// 2.626 halaman yang terindeks; 2.118 sisanya "Discovered – currently not
// indexed". Satu-satunya hub game Roblox adalah /roblox/ — satu halaman ±2 MB
// dengan 1.273 tautan. Hub per genre memberi Google halaman-halaman kecil
// (≤ HUB_PER_PAGE tautan) yang mudah di-crawl, sekaligus halaman yang bisa
// menjawab kueri generik ("roblox simulator codes").
//
// Label = istilah game, sama di ID/EN (lihat CLAUDE.md: jargon tak diterjemahkan).

export const RGENRES = [
  { key: "simulator", slug: "simulator", label: "Simulator" },
  { key: "fighting", slug: "fighting", label: "Fighting" },
  { key: "survival", slug: "survival", label: "Survival" },
  { key: "rpg", slug: "rpg", label: "RPG" },
  { key: "anime", slug: "anime", label: "Anime" },
  { key: "sports", slug: "sports", label: "Sports" },
  { key: "strategy", slug: "strategy", label: "Strategy" },
  { key: "td", slug: "tower-defense", label: "Tower Defense" },
  { key: "roleplay", slug: "roleplay", label: "Roleplay" },
  { key: "adventure", slug: "adventure", label: "Adventure" },
  { key: "casual", slug: "casual", label: "Casual" },
  { key: "shooter", slug: "shooter", label: "Shooter" },
  { key: "obby", slug: "obby", label: "Obby" },
  { key: "mmorpg", slug: "mmorpg", label: "MMORPG" },
];

export const RGENRE_LABEL = Object.fromEntries(RGENRES.map((g) => [g.key, g.label]));
export const RGENRE_ORDER = RGENRES.map((g) => g.key);

/** Jumlah game per halaman hub genre. */
export const HUB_PER_PAGE = 50;
/** Genre dengan game ber-kode lebih sedikit dari ini tak dibuatkan hub. */
export const HUB_MIN_GAMES = 5;

/** Alamat hub genre (halaman 1 tanpa nomor). */
export const genreHubPath = (lang, slug, page = 1) =>
  page > 1 ? `/${lang}/roblox/genre/${slug}/${page}/` : `/${lang}/roblox/genre/${slug}/`;
