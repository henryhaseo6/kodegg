// CATATAN STATUS ROBLOX DEN YANG NYASAR JADI HADIAH (18 Des 2026). Murni.
//
// Den menaruh catatan status di kolom yang sama dengan hadiah, dan kita menampilkannya sebagai
// hadiah di 100 kode aktif: "Found 6 hours ago and not tested by Roblox Den's team yet",
// "Rewards not confirmed. Confirmed working by Roblox Den users". Umurnya pun beku sejak
// halaman itu ditarik. Catatannya dibuang; isi hadiahnya dibiarkan verbatim, termasuk
// "Likely rewards: …" (itu memang baru dugaan Den).
export function hadiahTanpaCatatan(r) {
  const x = String(r ?? "")
    .replace(/^\s*found\b[^.]*\bnot tested by roblox den[^.]*\.?/i, "")
    .replace(/\s*\brewards? not confirmed\b\.?/i, "")
    .replace(/\s*\bconfirmed working by roblox den users\b\.?/i, "")
    .trim();
  if (x === String(r ?? "").trim()) return r || null; // tak ada catatan → apa adanya
  return /^(?:likely rewards?:?)?$/i.test(x) ? null : x.replace(/[.\s]+$/, "");
}

// SYARAT YANG NEMPEL DI HADIAH (25 Des 2026). Den menaruh syarat tiap kode di kotak <div class="notice"> di bawah
// hadiahnya, dan parser lama menggabung keduanya: "Rewards.To use this code, you must be at least level 12,500 in-game"
// (Sailor Piece), plus tulisan tombolnya sendiri ("…3 Soul Vials.Show more"). 442 kode aktif di data.
const AWAL_SYARAT = /^(?:You|To|In order to|This|Requires?|Must|Only|For level|Reach|One of|Join|Make sure|If you|Can only|Community Server|Travel|Mastery|Forum|Don't|Do not) /;
const GENERIK = /^(?:(?:redeem|use) (?:this )?codes? (?:for|to get) )?(?:free\s+)?(?:in-?game\s+)?rewards?$/i;

// HADIAH RUSAK (26 Des 2026). Den kadang kehilangan nama barangnya: "50, 40,000,400, and the Uru (MASTER)" (All Star Tower
// Defense). Dua angka atau lebih tanpa nama barang tak bisa dibaca siapa pun, jadi hadiahnya dianggap tak diketahui. Satu
// angka saja ("50K, 10 Lucky Spins") masih kebaca sebagai uang gamenya, dibiarkan verbatim.
const TANPA_NAMA = /^\$?\d[\d.,]*[kmb]?$/i;
const rusak = (r) => r.split(/,\s+(?:and\s+)?|\s+(?:and|&)\s+/).filter((x) => TANPA_NAMA.test(x.trim())).length >= 2;
const terbaca = (r) => (r && !rusak(r) ? r : null);

/**
 * Teks hadiah tersimpan → hadiah dan syaratnya. Hanya dipisah di titik yang menempel ke kalimat syarat (tanpa spasi),
 * jejak penggabungan tadi; "500 Gems. Level 10+" yang memang ditulis sumbernya begitu tak disentuh. Murni.
 * @returns {{ hadiah: string|null, syarat: string|null }}
 */
export function pisahSyarat(r) {
  const x = String(r ?? "").replace(/\.?\s*Show more(?=\s*$)/, "").replace(/\.?\s*Show more(?=[A-Z])/, ".");
  const m = [...x.matchAll(/\.(?=[A-Z])/g)].find((t) => AWAL_SYARAT.test(x.slice(t.index + 1)));
  if (!m) return { hadiah: terbaca(x === String(r ?? "") ? r : x.trim()), syarat: null };
  const hadiah = x.slice(0, m.index).trim();
  return { hadiah: !hadiah || GENERIK.test(hadiah) ? null : terbaca(hadiah), syarat: rapiSyarat(x.slice(m.index + 1)) };
}

/** Kalimat syarat → rapi: tanda ** dan titik penutupnya dibuang, dan baris yang menempel diberi spasi. */
export const rapiSyarat = (t) => String(t ?? "").replace(/\*\*/g, "").replace(/([a-z0-9)])\.(?=[A-Z][a-z]+ )/g, "$1. ").replace(/\s+/g, " ").replace(/[.\s]+$/, "").trim() || null;
