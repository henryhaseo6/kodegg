// Epic Seven: hero baru 2026, riwayat banner, dan statistik World Arena.
// Nama, ★, kelas, dan elemen dari data hero resminya (static-pubcomm.onstove.com/gameRecord/epic7/epic7_hero.json); banner, tanggal, dan Artifact dari catatan update
// resmi di page.onstove.com/epicseven/global (nomor pengumuman di epic-seven.mjs), semuanya dibaca 23 Des 2026. Statistik dari "World Arena Fall 2026 Infographic" (14668730).
// Epic Seven tak punya versi Indonesia: nama hero, kelas, elemen, dan banner tetap bahasa Inggris.
// Hero baru: tambah baris di K (terbaru di atas), DROP atau MYSTIC (terbaru di atas), dan potretnya di public/assets/catatan/epic-seven-karakter/.

/** Potret kecil hero (karya Smilegate, dari data hero resminya, 23 Des 2026). */
export const potret = (nama) => `/assets/catatan/epic-seven-karakter/${nama.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.webp`;

/** [hero, kelas, elemen, pertama keluar, lewat, Artifact]. Semua hero 5★ baru sejak 1 Jan 2026, terbaru di atas. */
export const K = [
  ["Nil", "Soul Weaver", "Earth", "2026-12-17", "Drop Rate Up", "Dreamless Sleep"],
  ["Psyche", "Knight", "Aether", "2026-12-10", "Mystic Summon", ""],
  ["Bunny Girl Maid Cecilia", "Soul Weaver", "Earth", "2026-11-26", "Drop Rate Up", "Covert Service"],
  ["Bunny Girl Mafia Yufine", "Knight", "Ice", "2026-11-05", "Drop Rate Up", "A Boss's Dignity"],
  ["Bunny Girl Great Detective Moro", "Thief", "Light", "2026-10-29", "Mystic Summon", ""],
  ["Mei Lin", "Thief", "Fire", "2026-10-08", "Limited Drop Rate Up", "Flame Dragon's Jewel"],
  ["Haru", "Warrior", "Ice", "2026-09-17", "Limited Drop Rate Up", "Custom-Made Power Anchor"],
  ["Renoa", "Ranger", "Dark", "2026-09-17", "gratis", "Sorrow of the Rose"],
  ["Uncharted Pioneer Politis", "Ranger", "Ice", "2026-09-03", "Drop Rate Up", "Light and Darkness"],
  ["Lisette", "Soul Weaver", "Light", "2026-08-27", "Mystic Summon", ""],
  ["Aube", "Ranger", "Ice", "2026-07-23", "Limited Drop Rate Up", "Intoxicating Indulgence"],
  ["Tidal Rift Elvira", "Mage", "Dark", "2026-07-16", "Mystic Summon", ""],
  ["Eye of the Abyss Fumyr", "Mage", "Earth", "2026-06-25", "Limited Drop Rate Up", "Refracted Desire"],
  ["Aubade Ludwig", "Ranger", "Ice", "2026-06-11", "Drop Rate Up", "Aubade Orb"],
  ["Rhianna and Luciella", "Thief", "Dark", "2026-06-04", "Mystic Summon", ""],
  ["Ivana", "Soul Weaver", "Fire", "2026-05-21", "Drop Rate Up", "Excommunicant's Censer"],
  ["Estelle", "Knight", "Earth", "2026-04-30", "Drop Rate Up", "With a Little Friend"],
  ["Salome", "Warrior", "Dark", "2026-04-23", "Mystic Summon", ""],
  ["Perfumer Byblis", "Soul Weaver", "Fire", "2026-04-02", "Limited Drop Rate Up", "Veritas"],
  ["Notos", "Knight", "Light", "2026-03-19", "Mystic Summon", ""],
  ["Tactical Archetype Coli", "Thief", "Ice", "2026-03-12", "Drop Rate Up", "Shadow Winds 7"],
  ["Ruiza", "Ranger", "Fire", "2026-02-19", "Drop Rate Up", "Gifted Pen"],
  ["Monarch of the Sword Iseria", "Knight", "Light", "2026-02-05", "Mystic Summon", ""],
  ["Aki", "Warrior", "Fire", "2026-01-08", "Drop Rate Up", "Ritual of Sealing Flames"],
  ["Shepherd of the Dark Diene", "Mage", "Dark", "2026-01-01", "Mystic Summon", ""],
];
export const NAMA = K.map((k) => k[0]);
export const hero = (n) => K.find((k) => k[0] === n);

const BULAN = { id: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] };
const tgl = (s, l, tahun = true) => { const [y, m, d] = s.split("-").map(Number); return `${d} ${BULAN[l][m - 1]}${tahun ? ` ${y}` : ""}`; };
const rentang = (a, b, l) => (a.slice(0, 7) === b.slice(0, 7) ? `${Number(a.slice(8))} – ${tgl(b, l)}` : `${tgl(a, l, a.slice(0, 4) !== b.slice(0, 4))} – ${tgl(b, l)}`);

const LEWAT = { gratis: { id: "Gratis dari event kolaborasi", en: "Free from the collaboration event" } };
export const karakter = (l) => K.map(([n, k, e, sejak, lewat]) => [n, k, e, tgl(sejak, l), LEWAT[lewat]?.[l] ?? lewat]);

/** Rerun hero Covenant, masing-masing satu minggu: [hero, Artifact, mulai, selesai]. */
const ULANG = [
  ["Setsuka", "Lethal Whispers", "2026-06-18", "2026-06-25"],
  ["Eligos", "An Offer You Can't Refuse", "2026-06-04", "2026-06-11"],
  ["Haste", "Rhianna & Luciella", "2026-05-28", "2026-06-04"],
  ["Schniel", "Homage to Tarman", "2026-05-14", "2026-05-21"],
  ["Abigail", "Golden Rose", "2026-05-07", "2026-05-14"],
  ["Senya", "Spear of a New Dawn", "2026-04-23", "2026-04-30"],
  ["Ran", "Sword of Winter Shadow", "2026-04-16", "2026-04-23"],
  ["Pavel", "Dux Noctis", "2026-04-09", "2026-04-16"],
  ["Aria", "Scroll of Shadows", "2026-03-26", "2026-04-02"],
  ["Jenua", "Dark Blood Keeper", "2026-03-19", "2026-03-26"],
  ["Fenris", "Renewed Will", "2026-02-26", "2026-03-05"],
  ["Yulha", "Sphere of Sadism", "2026-02-12", "2026-02-19"],
  ["Beehoo", "Sphere of Inferno", "2026-02-05", "2026-02-12"],
  ["Hwayoung", "Indestructible Gaiters", "2026-01-22", "2026-01-29"],
  ["Immortal Wukong", "Ruyi Jingu Bang", "2026-01-15", "2026-01-22"],
  ["Arunka", "Sword of Autumn Eclipse", "2026-01-08", "2026-01-15"],
  ["Violet", "Violet Talisman", "2026-01-01", "2026-01-08"],
];
/** Banner hero baru selalu tiga minggu. */
const HARI = 864e5, tambah = (s, n) => new Date(Date.parse(s) + n * HARI).toISOString().slice(0, 10);
/** [hero, Artifact, mulai, selesai (02:59 UTC), jenis], terbaru di atas. */
export const DROP = [
  ...K.filter((k) => k[4].endsWith("Drop Rate Up")).map((k) => [k[0], k[5], k[3], tambah(k[3], 21), k[4].startsWith("Limited") ? "limited" : "baru"]),
  ...ULANG.map((u) => [...u, "ulang"]),
].sort((a, b) => b[2].localeCompare(a[2]) || (a[4] === "ulang") - (b[4] === "ulang"));
const JENIS = { baru: { id: "Hero baru", en: "New hero" }, limited: { id: "Limited", en: "Limited" }, ulang: { id: "Rerun", en: "Rerun" } };
export const drop = (l) => DROP.map(([n, art, a, b, j]) => [n, art, rentang(a, b, l), JENIS[j][l]]);

/** Mystic Summon: [mulai, selesai (02:59 UTC), hero 5★ (null = Special★Mystic Summon), hero 4★], terbaru di atas. */
export const MYSTIC = [
  ["2026-12-10", "2027-01-07", ["Psyche"], "Moon Bunny Dominiel"],
  ["2026-11-19", "2026-12-10", ["Notos", "Boss Arunka", "New Moon Luna", "Mediator Kawerik"], "Westwind Executioner Schuri"],
  ["2026-10-29", "2026-11-19", ["Bunny Girl Great Detective Moro"], "Shadow Rose"],
  ["2026-10-08", "2026-10-29", ["Successor Taeyou", "Sylvan Sage Vivian", "Urban Shadow Choux", "Straze"], "Crescent Moon Rin"],
  ["2026-09-17", "2026-10-08", null, "Crimson Armin"],
  ["2026-08-27", "2026-09-17", ["Lisette"], "Last Piece Karin"],
  ["2026-08-06", "2026-08-27", ["Lone Wolf Peira", "Dark Corvus", "Sage Baal & Sezan", "Blood Moon Haste"], "New Kid Adin"],
  ["2026-07-16", "2026-08-06", ["Tidal Rift Elvira"], "Wanderer Silk"],
  ["2026-07-02", "2026-07-16", ["Bystander Hwayoung", "Eternal Wanderer Ludwig", "Ambitious Tywin", "Little Queen Charlotte"], "Assassin Coli"],
  ["2026-06-04", "2026-07-02", ["Rhianna and Luciella"], "Sinful Angelica"],
  ["2026-05-14", "2026-06-04", ["Hellion Lua", "Top Model Luluca", "Pirate Captain Flan", "Martial Artist Ken"], "Great Chief Khawana"],
  ["2026-04-23", "2026-05-14", ["Salome"], "Wandering Prince Cidd"],
  ["2026-04-09", "2026-04-23", null, "Blaze Dingo"],
  ["2026-03-19", "2026-04-09", ["Notos"], "Blood Blade Karin"],
  ["2026-02-26", "2026-03-19", ["Harsetti", "Dragon Bride Senya", "Fallen Cecilia", "Last Rider Krau"], "Fighter Maya"],
  ["2026-02-05", "2026-02-26", ["Monarch of the Sword Iseria"], "Celestial Mercedes"],
  ["2026-01-22", "2026-02-05", ["Empyrean Ilynav", "Requiem Roana", "Death Dealer Ray", "Remnant Violet"], "Moon Bunny Dominiel"],
  ["2026-01-01", "2026-01-22", ["Shepherd of the Dark Diene"], "Assassin Cartuja"],
];
const PILIH = { id: "Special★Mystic Summon: pilih satu hero Moonlight lama", en: "Special★Mystic Summon: choose one older Moonlight hero" };
export const mystic = (l) => MYSTIC.map(([a, b, lima, empat]) => [rentang(a, b, l), lima ? lima.join(", ") : PILIH[l], empat]);

/** World Arena Fall 2026, liga Champion ke atas: [hero, pick %, ban %, win rate %], 15 yang paling sering dipilih. */
export const ARENA = [
  ["Estelle", 54.9, 8.5, 50.7],
  ["School Nurse Yulha", 49.9, 13.3, 48.5],
  ["Rhianna and Luciella", 42.8, 14.7, 50.0],
  ["Arbiter Vildred", 42.1, 16.1, 50.3],
  ["Boss Arunka", 41.2, 11.3, 47.6],
  ["Perfumer Byblis", 40.4, 10.7, 53.7],
  ["Lady of the Scales", 39.7, 17.7, 52.9],
  ["Shepherd of the Dark Diene", 34.3, 38.8, 56.2],
  ["Zio", 26.3, 7.6, 43.2],
  ["Eye of the Abyss Fumyr", 24.3, 10.8, 50.9],
  ["Haru", 24.2, 9.8, 49.7],
  ["Tidal Rift Elvira", 22.7, 18.2, 53.0],
  ["Notos", 21.8, 26.2, 53.5],
  ["Belian", 20.9, 28.1, 51.7],
  ["Kawerik", 20.7, 17.7, 50.1],
];
const persen = (x, l) => `${l === "id" ? x.toFixed(1).replace(".", ",") : x.toFixed(1)}%`;
export const arena = (l) => ARENA.map(([n, ...x]) => [n, ...x.map((y) => persen(y, l))]);

/** Semua hero yang berpotret (kolom pertama ketiga tabel). */
export const BERPOTRET = [...new Set([...NAMA, ...DROP.map((d) => d[0]), ...ARENA.map((a) => a[0])])];
