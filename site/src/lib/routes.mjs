// SLUG per bahasa — SATU sumber kebenaran untuk semua tautan internal.
// URL ID pakai kata Indonesia, EN pakai kata Inggris (mis. /id/jelajah vs
// /en/discover). Toggle bahasa memetakan slug↔slug lewat pageFromSlug.

export const SLUGS = {
  discover: { id: "jelajah", en: "discover" },
  codes: { id: "kode-redeem", en: "codes" },
  guides: { id: "panduan", en: "guides" },
  news: { id: "berita", en: "news" },
  saved: { id: "favorit", en: "saved" },
  about: { id: "tentang", en: "about" },
  sources: { id: "sumber", en: "sources" },
  contact: { id: "kontak", en: "contact" },
  privacy: { id: "privasi", en: "privacy" },
  terms: { id: "ketentuan", en: "terms" },
  calendar: { id: "kalender", en: "calendar" },
};

export const PAGE_KEYS = Object.keys(SLUGS);

// Semua path internal BER-trailing-slash — Cloudflare Pages menyajikan versi
// ber-slash sbg 200 (non-slash → 308). Konsisten agar klik internal tak kena
// redirect + canonical/hreflang benar. Lihat withSlash di Base.astro.
/** Path lengkap sebuah halaman logis dalam sebuah bahasa. "home" → /{lang}/. */
export const route = (page, lang) => (page === "home" ? `/${lang}/` : `/${lang}/${SLUGS[page][lang]}/`);

/** Pasangan {id,en} path untuk toggle bahasa (dipakai Header). */
export const langPaths = (page) => ({ id: route(page, "id"), en: route(page, "en") });

/** Halaman logis dari slug (untuk resolusi/route balik). */
export const pageFromSlug = (slug, lang) => PAGE_KEYS.find((k) => SLUGS[k][lang] === slug) ?? null;

// Vertikal Roblox: rute dedicated (bukan lewat SLUGS/catch-all). "roblox" nama
// brand → slug sama di ID/EN, jadi path alternate hreflang pakai slug yang sama.
export const robloxHome = (lang) => `/${lang}/roblox/`;
export const robloxHomePaths = () => ({ id: "/id/roblox/", en: "/en/roblox/" });
export const robloxGamePaths = (slug) => ({ id: `/id/roblox/${slug}/`, en: `/en/roblox/${slug}/` });
