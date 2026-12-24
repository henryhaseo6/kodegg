// Data hero Guardian Tales untuk halaman /karakter/ (lihat guardian-tales.mjs). Dari catatan update resmi: Discord #news (Apr 2025 sampai Agu 2026)
// dan gdtsglobal.zendesk.com (2026). Party Effect disalin apa adanya dari baris [After] Awakened Myth Stats, cuma singkatannya diseragamkan.
// Potret 96x96 dari Fan Kit resmi (Google Drive, tautannya di guardiantales.com). Hero kolaborasi tidak masuk: hak ciptanya milik pihak lain.
//
// Hero baru: tambah baris paling atas, lalu potretnya di public/assets/catatan/guardian-tales-hero/<kunci>.webp.

/** [nama, kunci potret, tanggal update, Exclusive Equipment, Party Effect sesudah Myth penuh, hero baru?] */
const CRIT = "Crit Chance +40%, Crit Multiplier +20%", NORMAL = "Normal Atk Damage +60%, Skill Damage +35%", REGEN = "Weapon Skill Regen Speed +30%, Skill Damage +50%";
export const H = [
  ["Amelia Gray", "amelia", "2026-11-10", "Obscura", "Earth Type Atk +25%, Atk +40%", 1],
  ["Gluttonous Astoria", "astoria", "2026-10-13", "S-scription", "Ranged Damage +55%", 1],
  ["Golden Carp Geumrin", "geumrin", "2026-09-15", "Hwangwol-do", "Water Type Atk +25%, Atk +40%", 1],
  ["Mad Engineer V", "v", "2026-08-18", "Express Engine", NORMAL, 1],
  ["Seira", "seira", "2026-07-21", "Load Antenna", "Skill Damage +45%, Atk +25%", 1],
  ["1st Corps Commander", "1st-corps-commander", "2026-06-09", "Fail-not", CRIT, 0],
  ["Flame Harpy Scintilla", "scintilla", "2026-04-14", "Ifrit", "Melee Damage +55%", 0],
  ["Lacrima", "lacrima", "2026-03-17", "Volcanic Grimoire", NORMAL, 1],
  ["Legendary Hero Erina", "erina", "2026-02-03", "Balmung", "Def +50%", 0],
  ["Mad Scientist Gremory", "gremory", "2026-01-20", "Curiosity Solver", "Skill Damage +93%", 0],
  ["Ronin Cat Mikke", "mikke", "2026-01-06", "Chisui", "Melee Damage +55%", 0],
  ["Gnome Doctor Noel", "noel", "2025-12-22", "Gnome Medical Bag", REGEN, 1],
  ["Warlord Mercenary Orca", "orca", "2025-12-09", "Nemesis", "Ranged Damage +55%", 0],
  ["Novice Heavenly Maiden Dabin", "dabin", "2025-11-25", "Heavenly Cannon", CRIT, 0],
  ["Android Twin Nifty", "nifty", "2025-11-11", "Overdrive Cannon", "Ranged Damage +55%", 0],
  ["Mystic Violet Haruka", "haruka", "2025-10-28", "Star Power Tiara", "Melee Damage +55%", 1],
  ["Onmyoji Wakamo", "wakamo", "2025-10-14", "Entirety", "Water Type Atk +55%", 1],
  ["Movie Star Eugene", "eugene", "2025-09-30", "Brave Heart", "Melee Damage +55%", 0],
  ["Pure Flame Illuni", "illuni", "2025-09-16", "Talisman of Mana", REGEN, 1],
  ["The First Avatar Kahlor", "kahlor", "2025-09-02", "Volcanic Fury", CRIT, 1],
  ["Trickster Lucy", "lucy", "2025-08-19", "Fantasia", CRIT, 0],
  ["Noble Succubus Bianca", "bianca", "2025-08-05", "Astarte", CRIT, 0],
  ["Free-Spirited Squirrel Chriselle", "chriselle", "2025-07-22", "Acorn Rifle", "HP +45%", 1],
  ["Knight", "knight-f", "2025-07-22", "Libera / Libera Type.B", "HP +45%", 0],
  ["Southpaw Fireballer Randi", "randi", "2025-07-08", "Summer Dreamer", "Ranged Damage +55%", 1],
  ["Dark Magician Beth", "beth", "2025-07-08", "Predator", "Melee Damage +55%", 0],
  ["Beach Cleanup Hitter Rie", "rie", "2025-06-24", "Ultimate Victoria", "HP +45%", 1],
  ["Laid-back Muncher Xiaoman", "xiaoman", "2025-06-10", "Unstoppable Momentum", "Melee Damage +55%", 1],
  ["Idol Captain Eva", "idol-eva", "2025-06-10", "Angel Voice", "Basic Type Atk +55%", 0],
  ["Little Baroness Daisy", "daisy", "2025-05-27", "Icicle Baron", "Def +50%", 1],
  ["Archangel Gabriel", "gabriel", "2025-05-27", "Magnificat", CRIT, 0],
  ["The Bound Child Clara", "clara", "2025-05-27", "Paimon's Fragment Ⅲ", "Ranged Damage +55%", 0],
  ["Codename J", "j", "2025-05-13", "Delphines", NORMAL, 1],
  ["God of Harvest Kamael", "kamael", "2025-05-13", "Equinox", "Ranged Damage +55%", 0],
  ["Executive Red Hood Arabelle", "arabelle", "2025-05-13", "Genocide", "Dark Type Atk +55%", 0],
  ["Main Eventer Callie", "callie", "2025-04-29", "Bloody Fist", CRIT, 1],
  ["Baby Dokkaebi Eunha", "eunha", "2025-04-29", "Infinite Change", "Ranged Damage +55%", 0],
  ["Little Android AA72", "aa72", "2025-04-29", "Blue Spear", CRIT, 0],
];
const BULAN = { id: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] };
export const tgl = (s, l) => { const [y, b, h] = s.split("-").map(Number); return `${h} ${BULAN[l][b - 1]} ${y}`; };
const berkas = new Map(H.map((h) => [h[0], h[1]]));
export const potret = (nama) => `/assets/catatan/guardian-tales-hero/${berkas.get(nama)}.webp`;
export const baris = (baru, l) => H.filter((h) => !!h[5] === baru).map(([n, , s, alat, efek]) => [n, alat, efek, tgl(s, l)]);
/** Baris rincian hero untuk halaman Update, diambil dari tabel ini supaya tak pernah beda. */
export const rincianHero = (tanggal, l) => H.filter((h) => h[2] === tanggal).map(([n, , , alat, , baru]) =>
  baru ? (l === "id" ? `Hero baru: ${n}, dengan Exclusive Equipment ${alat}` : `New hero: ${n}, with the Exclusive Equipment ${alat}`)
    : (l === "id" ? `Myth baru: ${n}, plus Grade 6 untuk ${alat}` : `New Myth: ${n}, plus Grade 6 for ${alat}`));

/** Elemen hero yang punya Myth, dari daftar pemain di #guides (diperbarui 26 Jan 2026). Nama pendek seperti di daftarnya. */
export const ELEMEN = [
  ["Basic", "Eunha, Idol Eva, Knight, Mikke, Beach Rie"],
  ["Fire", "Clara, Lucy, Randi, Kahlor"],
  ["Water", "AA72, Bianca, Orca, J, Daisy, Wakamo"],
  ["Earth", "Kamael, Dabin, Xiaoman, Chriselle, Noel"],
  ["Light", "Gabriel, Eugene, Illuni, Haruka"],
  ["Dark", "Arabelle, Beth, Nifty, Gremory, Callie"],
];
