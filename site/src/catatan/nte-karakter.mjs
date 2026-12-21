// Neverness to Everness: karakter, riwayat Limited Board, bahan upgrade, dan hadiah Bond.
// Board, tanggal, dan Arc: pengumuman resmi di nte.perfectworld.com/en/article/news (dibaca 21 Des 2026) dan rangkuman resmi
// pratinjau 1.6. Kelas, Esper Attribute, Arc, dan bahan: wiki Fandom gamenya, 21 Des 2026 (bahan Nitsa cocok dengan gambar panduan
// pemain di Discord resminya). Wiki menulis paruh pertama 1.6 selesai 11 Jan; yang resmi 13 Jan, dan itu yang dipakai.
// Versi baru: tambah baris di KARAKTER, BOARD (yang terbaru dulu), dan BAHAN, plus potretnya di public/assets/catatan/nte-karakter/.

/** Potret kecil karakter (karya Hotta Studio, dari wiki Fandom, 21 Des 2026). */
export const potret = (nama) => `/assets/catatan/nte-karakter/${nama.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.webp`;

/** [karakter, kelas, Esper Attribute, Arc yang cocok, cara dapat]. "tetap" = board Strange Encounters. Terbaru dulu. */
const K = [
  ["Ellie", "S", "Incantation", "Condensate", "The Paradox of Puppetry"],
  ["Nitsa", "S", "Psyche", "Solid", "Theory of Fluidity"],
  ["Exe", "S", "Chaos", "Plasma", "Offline Equations"],
  ["Elyms", "S", "Cosmos", "Solid", "Android Dreams"],
  ["Akane Rin", "S", "Lakshana", "Liquid", "Dazzling Star"],
  ["Blackbird", "S", "Psyche", "Gas", "Foretold Finale"],
  ["Linko", "S", "Anima", "Plasma", "Surfing All Channels!"],
  ["Zankou", "S", "Incantation", "Gas", "Alluring Shadows"],
  ["Iroi", "S", "Anima", "Liquid", "The Lifeline"],
  ["Shinku", "S", "Cosmos", "Condensate", "Before the Dawn"],
  ["Chaos", "S", "Lakshana", "Condensate", "Forsaken Path"],
  ["Lacrimosa", "S", "Chaos", "Liquid", "Fading Reverie"],
  ["Hotori", "S", "Cosmos", "Solid", "Misty Tipsy Style"],
  ["Nanally", "S", "Anima", "Plasma", "The Ichi-daime"],
  ["Baicang", "S", "Incantation", "Condensate", "tetap"],
  ["Daffodill", "S", "Chaos", "Liquid", "tetap"],
  ["Fadia", "S", "Psyche", "Condensate", "tetap"],
  ["Hathor", "S", "Lakshana", "Plasma", "tetap"],
  ["Jiuyuan", "S", "Anima", "Solid", "tetap"],
  ["Sakiri", "S", "Incantation", "Gas", "tetap"],
  ["Chiz", "S", "Cosmos", "Gas", "chiz"],
  ["Esper Zero", "S", "Cosmos", "Solid", "zero"],
  ["Adler", "A", "Incantation", "Condensate", "tetap"],
  ["Aurelia", "A", "Psyche", "Plasma", "tetap"],
  ["Edgar", "A", "Cosmos", "Liquid", "tetap"],
  ["Haniel", "A", "Psyche", "Solid", "tetap"],
  ["Mint", "A", "Anima", "Liquid", "tetap"],
  ["Skia", "A", "Lakshana", "Gas", "tetap"],
];
const CARA = {
  tetap: { id: "Strange Encounters", en: "Strange Encounters" },
  chiz: { id: "Gratis di City Tycoon Lv. 18", en: "Free at City Tycoon Lv. 18" },
  zero: { id: "Karakter utama, gratis", en: "Main character, free" },
};
/** Tabel karakter dalam satu bahasa. */
export const karakter = (l) => K.map(([n, k, e, a, c]) => [n, k, e, a, CARA[c]?.[l] ?? c]);
export const NAMA = K.map(([n]) => n);

/** [karakter, Limited Board, board terakhir, pertama kali, berapa kali, Arc limited-nya]. Terbaru dulu. */
export const BOARD = [
  ["Ellie", "The Paradox of Puppetry", "2027-01-13 – 2027-02-03", "2027-01-13", "1", "The Flower Theater"],
  ["Zankou", "Alluring Shadows", "2027-01-13 – 2027-02-03", "2026-08-19", "2", "Ravenous Blade"],
  ["Nitsa", "Theory of Fluidity", "2026-12-23 – 2027-01-13", "2026-12-23", "1", "e8=Q#"],
  ["Iroi", "The Lifeline", "2026-12-23 – 2027-01-13", "2026-07-29", "2", "The Wrong Gate"],
  ["Exe", "Offline Equations", "2026-12-02 – 2026-12-23", "2026-12-02", "1", "Dotted Horizon"],
  ["Chaos", "Forsaken Path", "2026-12-02 – 2026-12-23", "2026-06-24", "2", "What's Desired"],
  ["Elyms", "Android Dreams", "2026-11-11 – 2026-12-02", "2026-11-11", "1", "Echoes on Hold"],
  ["Shinku", "Before the Dawn", "2026-11-11 – 2026-12-02", "2026-07-08", "2", "Blushing Mirage"],
  ["Akane Rin", "Dazzling Star", "2026-10-21 – 2026-11-11", "2026-10-21", "1", "Far Side of the Moon"],
  ["Blackbird", "Foretold Finale", "2026-09-30 – 2026-10-21", "2026-09-30", "1", "Crime and Punishment"],
  ["Lacrimosa", "Fading Reverie", "2026-09-30 – 2026-10-21", "2026-06-03", "2", "The Last Rose"],
  ["Linko", "Surfing All Channels!", "2026-09-09 – 2026-09-30", "2026-09-09", "1", "Voice of the Voyager"],
  ["Hotori", "Misty Tipsy Style", "2026-09-09 – 2026-09-30", "2026-05-13", "2", "Marching Beyond Time"],
  ["Nanally", "The Ichi-daime", "2026-08-19 – 2026-09-09", "2026-04-29", "2", "Ready-Ready"],
];

/**
 * [karakter, bos Anomaly Hunt (bahan ascension), bahan musuh biasa, kartu skill kelas A, bos Anomaly Pilgrimage (bahan skill)].
 * Bahan musuh: tiga tingkat dari keluarga yang sama, mis. Suspended → Yearning → Transcendent Delusions.
 */
const HUNT = { WM: "Beat King (Water Moon Pick)", SP: "Headless Rider (Charging Knight Spark Plug)", NG: "Nestbound Bird (Nest Guard Fragment)", CT: "Swallowtail (Colorful Ticket Stub)", TS: "Sea Prisoner (Tear of the Sea)", CF: "Serenetti (Confessional Flower Seed)", PD: "Black Tome (A Page from Delusion's Shore)" };
const PILGRIM = { GB: "Morphix (Good Boy Stamp)", DH: "The Never-ending Arachne (Dress Hem of Vanity)", EM: "Debt Collector (Eternal Memory)", HS: "Amber Broodmother (Hollowflower Seeds)", SB: "Smoldering Branches" };
export const BAHAN = [
  ["Adler", "WM", "Numeral", "Black Hat", "DH"],
  ["Akane Rin", "SP", "Delusions", "Heart-Racing Night", "GB"],
  ["Aurelia", "NG", "Delusions", "White Rose", "GB"],
  ["Baicang", "NG", "Numeral", "Black Hat", "GB"],
  ["Blackbird", "CT", "Numeral", "The Second Self", "EM"],
  ["Chaos", "TS", "Delusions", "Heart-Racing Night", "EM"],
  ["Chiz", "TS", "Whispers", "The Olive Branch", "GB"],
  ["Daffodill", "SP", "Delusions", "The Second Self", "DH"],
  ["Edgar", "CT", "Whispers", "The Olive Branch", "GB"],
  ["Ellie", "CT", "Numeral", "Black Hat", "SB"],
  ["Elyms", "TS", "Whispers", "The Olive Branch", "HS"],
  ["Esper Zero", "SP", "Whispers", "The Olive Branch", "GB"],
  ["Exe", "CF", "Numeral", "The Second Self", "HS"],
  ["Fadia", "WM", "Silhouette", "Heart-Racing Night", "DH"],
  ["Haniel", "NG", "Numeral", "The Second Self", "DH"],
  ["Hathor", "CT", "Delusions", "Heart-Racing Night", "GB"],
  ["Hotori", "CF", "Whispers", "The Olive Branch", "DH"],
  ["Iroi", "PD", "Silhouette", "White Rose", "GB"],
  ["Jiuyuan", "TS", "Silhouette", "White Rose", "DH"],
  ["Lacrimosa", "CF", "Whispers", "The Second Self", "DH"],
  ["Linko", "WM", "Silhouette, Whispers", "White Rose", "DH"],
  ["Mint", "PD", "Silhouette", "White Rose", "GB"],
  ["Nanally", "PD", "Silhouette", "White Rose", "GB"],
  ["Nitsa", "NG", "Delusions", "Heart-Racing Night", "HS"],
  ["Sakiri", "SP", "Numeral", "Black Hat", "GB"],
  ["Shinku", "SP", "Whispers", "The Olive Branch", "DH"],
  ["Skia", "CF", "Delusions", "Heart-Racing Night", "DH"],
  ["Zankou", "NG", "Numeral", "Black Hat", "EM"],
].map(([n, h, m, k, p]) => [n, HUNT[h], m, k, PILGRIM[p]]);

/**
 * [karakter, hadiah 400 Bond termurah, harga (Fons), toko]. Daftar pemain di Discord resminya, 20 Sep 2026 dengan perubahan
 * versi 1.4 dari 24 Okt 2026. Singkatan tokonya dari daftar itu: BC Bridge Crossings, MD Miguel District, IT Illusion Town,
 * NH New Herland. "Oops!", "DSD", "Brown", "Exile", "Florist" = nama tokonya.
 */
export const HADIAH = [
  ["Fadia", "Glimmering Ice", "5400", "Florist (BC, MD)"],
  ["Adler", "Promise", "10000", "Oops! (BC)"],
  ["Aurelia", "Promise", "10000", "Oops! (BC)"],
  ["Daffodill", "Promise", "10000", "Oops! (BC)"],
  ["Edgar", "Bear-o-metry", "10000", "Oops! (IT)"],
  ["Iroi", "Solitude, Bear-o-metry", "10000", "Oops! (IT)"],
  ["Baicang", "Gigafluff", "12000", "DSD (BC, MD)"],
  ["Haniel", "Mini Flaky Flak", "12000", "Pukamart (Pukaland)"],
  ["Mint", "Mini Cookie Coo", "12000", "Pukamart (Pukaland)"],
  ["Shinku", "Gigafluff - The Strong", "12000", "DSD (BC)"],
  ["Chaos", "Kokoro Rider L1", "14400", "DSD (BC, MD, IT, NH)"],
  ["Nanally", "Kokoro Rider L1", "14400", "DSD (BC, MD, IT, NH)"],
  ["Akane Rin", "Unrecorded Sound", "15000", "Exile (BC)"],
  ["Blackbird", "Moonmelt Tea Set", "15000", "Oops! (MD)"],
  ["Hotori", "Golden Moon", "15000", "Brown (IT)"],
  ["Linko", "Golden Moon", "15000", "Brown (IT)"],
  ["Zankou", "Moonmelt Tea Set", "15000", "Oops! (MD)"],
  ["Chiz", "Bunny Box", "20000", "Brown (BC)"],
  ["Hathor", "On Track", "20000", "Brown (MD, NH)"],
  ["Jiuyuan", "On Track", "20000", "Brown (MD, NH)"],
  ["Lacrimosa", "Bunny Box", "20000", "Brown (BC)"],
  ["Sakiri", "Bunny Box", "20000", "Brown (BC)"],
  ["Skia", "White Jade Lamp", "20000", "Brown (MD)"],
];
