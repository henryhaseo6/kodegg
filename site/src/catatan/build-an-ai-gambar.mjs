// Gambar panduan Build an AI: potongan screenshot dan klip pemain dari Discord resminya, 24 sampai 26 Desember 2026
// (tanpa chat, nama, atau User ID). Lebar dan tinggi ditulis di sini supaya halaman tidak bergeser waktu gambarnya dimuat.
const UKURAN = {
  "atas-launch": [768, 432],
  "atas-rocket": [768, 432],
  "atas-santas-workshop": [768, 432],
  "atas-space-station": [768, 432],
  "board": [835, 600],
  "booster-landed": [523, 600],
  "booster-missed": [900, 348],
  "booster-refurbish": [555, 240],
  "bring-back-in": [1000, 402],
  "broke-up": [900, 316],
  "cargo-bay": [424, 254],
  "core-kit": [398, 240],
  "crew-capsule": [500, 420],
  "design-avionics-ring": [600, 350],
  "design-booster-tanks": [595, 352],
  "design-engine-bay": [900, 603],
  "design-landing-legs": [900, 603],
  "design-payload-bay": [595, 355],
  "design-upper-stage": [655, 385],
  "empty-flight": [800, 480],
  "flight-stages": [303, 250],
  "landing-pad": [1000, 358],
  "landing-practice": [401, 263],
  "launch-letters": [420, 228],
  "launch-loading": [772, 466],
  "launch-panel": [1000, 600],
  "lift-off": [600, 860],
  "pace": [540, 165],
  "payload-bay": [410, 610],
  "readiness": [1000, 502],
  "santa-bell-post": [560, 811],
  "santa-candy-cane": [600, 652],
  "santa-door": [330, 335],
  "santa-elves": [1000, 498],
  "santa-evergreen": [440, 430],
  "santa-gift-matcher": [700, 676],
  "santa-letter-reader": [680, 680],
  "santa-letter-right": [900, 432],
  "santa-letter-wrong": [900, 437],
  "santa-list-checker": [600, 766],
  "santa-list-room": [1000, 443],
  "santa-prizes": [1000, 467],
  "santa-roundabout": [560, 633],
  "santa-sack": [560, 770],
  "santa-sorting-floor": [1000, 600],
  "santa-stockings": [600, 596],
  "santa-upgrades": [1000, 475],
  "santa-wall-bell": [768, 700],
  "solar-and-radiators": [1000, 524],
  "station-corridor": [800, 607],
  "station-map": [1000, 402],
  "station-parts": [430, 400],
  "station-walkway": [800, 655],
  "supplier-file": [370, 198],
  "suppliers": [1000, 410],
  "z8-pallet": [460, 753],
};

export const t = (id, en) => ({ id, en });

/** `penuh` = selebar kolom, untuk panel yang teksnya perlu terbaca. */
export const g = (nama, id, en, penuh = false) => {
  const u = UKURAN[nama];
  if (!u) throw new Error("gambar Build an AI tidak dikenal: " + nama);
  return { src: `/assets/catatan/build-an-ai/${nama}.webp`, lebar: u[0], tinggi: u[1], id, en, penuh };
};
