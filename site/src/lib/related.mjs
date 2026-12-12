// Game MOBILE terkait untuk halaman game (tautan internal antar halaman game).
// Alasannya sama dengan loadRobloxRelated di roblox.mjs: halaman game yang tak
// saling menaut cuma "ditemukan" Google lewat sitemap dan tak diprioritaskan.
// Katalog mobile kecil (~30 game berkode), jadi cukup: genre yang sama dulu,
// lalu yang punya kode aktif, lalu nama.

import { iconUrl } from "../../../worker/src/games.mjs";

/**
 * @param {{games: object[]}} catalog  hasil loadCatalog()
 * @param {string} gid                 id game halaman ini
 * @param {number} [n]
 */
export function relatedMobile(catalog, gid, n = 12) {
  const self = catalog.games.find((g) => g.id === gid);
  const genre = new Set(self?.genres ?? []);
  return catalog.games
    .filter((g) => g.id !== gid && g.hasCodes && !g.pensiun)
    .map((g) => ({ g, sama: g.genres.filter((k) => genre.has(k)).length }))
    .sort((a, b) => b.sama - a.sama || Number(b.g.hasActiveCodes) - Number(a.g.hasActiveCodes) || a.g.name.localeCompare(b.g.name))
    .slice(0, n)
    .map(({ g }) => ({ id: g.id, name: g.name, slug: g.slug, icon: iconUrl(g.id), genre: g.genreLabels?.[0] ?? "" }));
}
