// Bee Swarm Simulator: daftar halaman topik (/panduan/<slug>/). Isinya di bee-swarm-beesmas.mjs, bee-swarm-combo.mjs, bee-swarm-anomaly.mjs, dan bee-swarm-pemula.mjs.
// Gambar kepala: Beesmas = thumbnail resmi Roblox 133927554070413; sisanya tampilan di dalam game dari screenshot pemain di Discord resminya.
import { halaman, n } from "./bee-swarm-alat.mjs";
import { beesmas } from "./bee-swarm-beesmas.mjs";
import { combos } from "./bee-swarm-combo.mjs";
import { anomalies } from "./bee-swarm-anomaly.mjs";
import { pemula } from "./bee-swarm-pemula.mjs";

export const topik = [
  halaman("beesmas", "Beesmas 2026", beesmas, {
    judul: n("Beesmas 2026 di Bee Swarm Simulator", "Bee Swarm Simulator Beesmas 2026 guide"),
    topik: n("Quest, Gift Box & Katalog", "Quests, Gift Boxes & Catalog"),
    kartu: n("Urutan quest, letak Gift Box, dan belanja katalog", "Quest order, Gift Box locations and catalog picks"),
    ringkas: n("Panduan Beesmas 2026: syarat semua quest, letak Gift Box, Present, katalog Bee Bear, Snowbear, dan Samovar.", "Beesmas 2026 guide: every quest, Gift Box locations, Presents, Bee Bear's Catalog, Snowbear and the Samovar."),
    utama: { posisi: 50, id: "Gambar resmi Beesmas 2026", en: "The official Beesmas 2026 art" },
    fakta: [[n("Mulai", "Started"), n("25 Desember 2026", "25 December 2026")], [n("Aura x2", "x2 aura"), n("2 dan 3 Januari 2027", "2 and 3 January 2027")], [n("Mythic Egg gratis", "Free Mythic Egg"), n("Gift Box untuk 12 quest", "Gift Box for 12 quests")]],
  }),
  halaman("hive-combos", "Hive Combos", combos, {
    judul: n("Hive Combo di Bee Swarm Simulator", "Bee Swarm Simulator Hive Combos"),
    topik: n("Combo Termudah & Terbaik", "Easiest & Best Combos"),
    kartu: n("Cara kerjanya, combo mudah, dan pilihan tiap warna", "How they work, easy combos and picks per colour"),
    ringkas: n("Panduan Hive Combo: cara kerja, combo termudah, pilihan hive biru, merah, dan campuran, lob, serta Slot-Swapper.", "Hive Combo guide: how they work, the easiest ones, picks for blue, red and mixed hives, lobs and Slot-Swappers."),
    utama: { posisi: 50, id: "Hive dengan beberapa Hive Combo aktif", en: "A hive with several active Hive Combos" },
    fakta: [[n("Jumlah combo", "Combos"), n("204", "204")], [n("Satu bee", "One bee"), n("Hanya untuk 1 combo", "Counts for 1 combo only")], [n("Combo pertama", "First combo"), n("Blue Team Go!", "Blue Team Go!")]],
  }),
  halaman("anomalies", "Anomalies & Runes", anomalies, {
    judul: n("Anomaly dan Rune di Bee Swarm Simulator", "Bee Swarm Simulator Anomalies and Runes"),
    topik: n("Bamboo, Sunflower & Rosebud", "Bamboo, Sunflower & Rosebud"),
    kartu: n("Bentuk rune, cara main, dan hadiah tiap rank", "Rune shapes, how to play and rewards per rank"),
    ringkas: n("Cara memulai Anomaly: bentuk rune tiap field, combo yang cocok, Rune Shard, rank, dan hadiahnya.", "How to start Anomalies: rune shapes per field, combos that fit, Rune Shards, ranks and their rewards."),
    utama: { posisi: 50, id: "Rune di dinding Bamboo Field", en: "A rune on the wall of the Bamboo Field" },
    fakta: [[n("Rune acak", "Random runes"), n("Tiap jam, 15 menit", "Every hour, 15 minutes")], [n("Rank", "Ranks"), n("1 sampai 15 per field", "1 to 15 per field")], [n("Tanpa combo", "Without a combo"), n("Rune Shard", "Rune Shards")]],
  }),
  halaman("beginner", "Beginner Guide", pemula, {
    judul: n("Bee Swarm Simulator untuk pemula", "Bee Swarm Simulator beginner guide"),
    topik: n("Dari 1 ke 35 Bee", "From 1 to 35 Bees"),
    kartu: n("Urutan belanja, area, quest, dan Royal Jelly", "Shopping order, zones, quests and Royal Jelly"),
    ringkas: n("Panduan pemula Bee Swarm Simulator: urutan belanja, harga telur dan slot, quest bear, Royal Jelly, dan warna hive.", "Bee Swarm Simulator beginner guide: what to buy, egg and slot prices, bear quests, Royal Jelly and hive colours."),
    utama: { posisi: 50, id: "Hive baru: satu bee dan 24 sel kosong", en: "A new hive: one bee and 24 empty cells" },
    fakta: [[n("Target pertama", "First target"), n("25 bee, lalu 35", "25 bees, then 35")], [n("Event Bee pertama", "First Event Bee"), n("Tabby Bee", "Tabby Bee")], [n("Warna hive", "Hive colour"), n("Campuran dulu", "Mixed first")]],
  }),
];
