// Gambar panduan RIVALS: art official dari #updates Discord resminya dan halaman Roblox-nya, plus potongan screenshot pemain
// (30 dan 31 Desember 2026, tanpa nama, chat, atau User ID). Lebar dan tinggi ditulis di sini supaya halaman tidak bergeser.
const BESAR = [640, 360];
const UKURAN = {
  "assault-rifle": BESAR, "sniper": BESAR, "wildcat-duel": BESAR, "energy-rifle": BESAR, "minigun": BESAR,
  "grenade-launcher": BESAR, "gunblade": BESAR, "permafrost": BESAR, "revolver": BESAR, "spray": BESAR,
  "battle-axe": BESAR, "riot-shield": BESAR, "maul": BESAR, "knife": BESAR, "freeze-ray": BESAR, "grappler": BESAR,
  "default-loadout": BESAR, "bunny-sniping": BESAR, "head-honcho": BESAR, "rivals-rng": BESAR, "mirror-matchup": BESAR,
  "limitless": BESAR, "double-trouble": BESAR, "holodome": [768, 432],
  "shooting-range": [600, 400], "ranked-profile": [600, 342], "contract": [600, 330], "tasks-done": [760, 206], "wrap-2027": [760, 529],
};
export const t = (id, en) => ({ id, en });
export const g = (nama, id, en, penuh = false) => {
  if (!UKURAN[nama]) throw new Error(`gambar RIVALS tidak dikenal: ${nama}`);
  const [lebar, tinggi] = UKURAN[nama];
  return { src: `/assets/catatan/rivals/${nama}.webp`, lebar, tinggi, id, en, penuh };
};
