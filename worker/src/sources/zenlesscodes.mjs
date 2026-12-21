// Sumber kode zenlesscodes.com — tracker khusus Zenless Zone Zero, API JSON
// resmi dari pengelolanya (ditawarkan langsung ke KodeGG lewat email, Des 2026).
//
// Lisensi: CC BY 4.0 — wajib kredit + link ke zenlesscodes.com (dipenuhi tag
// sumber per-kartu & daftar sumber di footer). Mereka minta API dicek paling
// sering beberapa menit sekali; cron kita ~1 jam, jauh di bawah batas itu.
// Syarat ini tertulis di https://zenlesscodes.com/about/ (bukan cuma di email).
//
// Yang dibawa sumber ini di atas hoyo-codes/crimsonwitch/wiki:
//  1. REGIONS: kode yang hanya berlaku di sebagian server (mis. ["America"]).
//     Pemain server lain mendapat error saat menukarnya — kartu kode
//     menampilkannya sebagai peringatan. Nama server VERBATIM dari sumber.
//  2. ARSIP: daftar `expired` lengkap dengan tanggal kedaluwarsa → arsip ZZZ
//     jauh lebih utuh, dan kode yang mereka nyatakan mati ikut keluar dari aktif.
//  3. CROSS-CHECK tambahan. Catatan: mereka juga menarik dari wiki & tracker
//     komunitas, jadi ini BUKAN konfirmasi yang sepenuhnya independen.
//
// Field `verified` (uji tukar di akun mereka sendiri) SENGAJA tidak dipetakan
// ke `verified` KodeGG: badge itu berarti "dilisting aktif oleh situs
// editorial", klaim yang berbeda. Mencampurnya mengaburkan arti badge.
//
// Bentuk API (diamati 12 Des 2026):
//   { codes:   [{ code, rewards, status, discovered_date, regions?, expires_at?, … }],
//     expired: [{ code, rewards, discovered_date, expired_date, … }], … }

const API_URL = "https://zenlesscodes.com/api/codes";
const SITE_URL = "https://zenlesscodes.com/";
const SOURCE = "zenlesscodes.com";
const GAME = "zzz";
const CODE_RE = /^[A-Za-z0-9]{4,30}$/;

// "Polychrome, ×60, Denny, ×6,666" (aktif) dan "Polychrome ×20, Denny ×2,222"
// (arsip) → "Polychrome ×60 · Denny ×6,666", gaya yang sama dg sumber lain.
// Hanya pemisah yang disentuh (aturan VERBATIM, lihat normalize.mjs). Jumlah
// "6,666" tetap utuh: koma ribuan hanya ditelan bila diikuti tepat 3 digit.
const PAIR = /([^,×]+?)\s*,?\s*×\s*(\d+(?:[.,]\d{3})*)/g;

export function rapikanReward(raw) {
  const text = String(raw ?? "").trim();
  if (!text) return null;
  const pairs = [...text.matchAll(PAIR)];
  // Ada sisa teks selain pemisah → format tak dikenal; tampilkan verbatim
  // daripada diam-diam membuang item tanpa jumlah.
  if (!pairs.length || text.replace(PAIR, "").replace(/[\s,]/g, "")) return text;
  return pairs.map(([, name, qty]) => `${name.trim()} ×${qty}`).join(" · ");
}

const iso = (s) => {
  const t = Date.parse(s ?? "");
  return Number.isNaN(t) ? null : new Date(t).toISOString();
};

const regionsOf = (r) => {
  if (!Array.isArray(r)) return null;
  const list = r.map((x) => String(x ?? "").trim()).filter(Boolean);
  return list.length ? list : null;
};

/**
 * Ubah payload API jadi item KodeGG. Murni (tanpa jaringan) supaya mudah dites.
 * @returns {{ items: object[], expiredItems: object[] }}
 */
export function parseZenlessCodes(json, meta, now = Date.now()) {
  if (!json || !Array.isArray(json.codes)) throw new Error("format API berubah — `codes` bukan array");

  const base = { game: GAME, gameName: meta.name, source: SOURCE, sourceUrl: SITE_URL, endsAt: null, claimUrl: null, perm: false };
  const items = [];
  const activeCodes = new Set();

  for (const c of json.codes) {
    const code = String(c?.code ?? "").trim();
    if (!CODE_RE.test(code)) continue;
    if (c.status != null && c.status !== "active") continue;
    // Hanya expires_at (presisi, dg jam) yg jadi endsAt. expires_date (tanggal
    // saja) sengaja diabaikan: dibaca sbg 00.00 UTC, kode akan diarsipkan
    // seharian lebih awal dari matinya.
    const endsAt = iso(c.expires_at);
    if (endsAt && Date.parse(endsAt) <= now) continue; // sudah lewat → biar arsip yg urus
    const regions = regionsOf(c.regions);
    items.push({
      ...base,
      code,
      reward: rapikanReward(c.rewards),
      date: iso(c.discovered_date),
      endsAt,
      status: "active",
      ...(regions ? { regions } : {}),
    });
    activeCodes.add(code.toLowerCase());
  }

  const expiredItems = [];
  for (const c of Array.isArray(json.expired) ? json.expired : []) {
    const code = String(c?.code ?? "").trim();
    if (!CODE_RE.test(code)) continue;
    // Ekor arsip mereka berisi baris warisan hasil scrape yang berantakan —
    // diamati 12 Des 2026: "CODE"/"reward" (header tabel), "ZENLESSZONEZERO"
    // ber-reward teks tips, reward gaya "x10"/"10k Dennies". Ke-14 baris itu
    // semuanya TANPA discovered_date, sedangkan 132 baris yang bertanggal
    // rapi semua. Jadi: tanpa tanggal ditemukan → tak dipercaya, lewati.
    if (!iso(c.discovered_date)) continue;
    // Kode yang sekaligus terdaftar aktif oleh sumber yang sama = data
    // bertentangan; jangan biarkan sisi "expired" membunuh kode hidup.
    if (activeCodes.has(code.toLowerCase())) continue;
    expiredItems.push({
      ...base,
      code,
      reward: rapikanReward(c.rewards),
      date: iso(c.discovered_date),
      status: "expired",
      expiredAt: iso(c.expired_date) ?? undefined,
      expiredBy: "sumber",
    });
  }

  return { items, expiredItems };
}

export async function fetchZenlessCodes({ games, userAgent, log = () => {} }) {
  const empty = { items: [], expiredItems: [], expired: new Set(), covered: new Set(), failed: 0 };
  const meta = games[GAME];
  if (!meta) return empty;

  try {
    const res = await fetch(API_URL, { headers: { "User-Agent": userAgent, Accept: "application/json" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { items, expiredItems } = parseZenlessCodes(await res.json(), meta);
    // ZENLESSGIFT (welcome code) selalu ada → 0 aktif berarti ada yang rusak,
    // bukan "tak ada kode". Jangan sampai daftar kosong ikut meng-cover zzz.
    if (items.length === 0) throw new Error("0 kode aktif — format API berubah?");
    const expired = new Set(expiredItems.map((it) => `${GAME}:${it.code}`));
    log(`[${GAME}] ✓ ${items.length} aktif + ${expiredItems.length} expired dari zenlesscodes.com`);
    return { items, expiredItems, expired, covered: new Set([GAME]), tarikan: new Map([[`${GAME}:${SOURCE}`, true]]), failed: 0 };
  } catch (err) {
    log(`[${GAME}] · zenlesscodes.com gagal: ${err.message}`);
    return { ...empty, tarikan: new Map([[`${GAME}:${SOURCE}`, false]]), failed: 1 }; // tarikan: lihat archive.mjs
  }
}
