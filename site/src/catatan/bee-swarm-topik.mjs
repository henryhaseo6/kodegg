// Bee Swarm Simulator: daftar halaman topik (/panduan/<slug>/). Isinya di bee-swarm-beesmas.mjs, bee-swarm-combo.mjs, bee-swarm-anomaly.mjs, bee-swarm-pemula.mjs, bee-swarm-boss.mjs,
// bee-swarm-event-bee.mjs, bee-swarm-planter.mjs, bee-swarm-biru.mjs, dan bee-swarm-merah.mjs.
// Gambar kepala: Beesmas = thumbnail resmi Roblox 133927554070413; Boss, Event Bee, dan Planter = ikon dalam game di sarang gambar KodeGG; sisanya tampilan di dalam game dari screenshot pemain di Discord resminya.
import { halaman, n } from "./bee-swarm-alat.mjs";
import { beesmas } from "./bee-swarm-beesmas.mjs";
import { combos } from "./bee-swarm-combo.mjs";
import { anomalies } from "./bee-swarm-anomaly.mjs";
import { pemula } from "./bee-swarm-pemula.mjs";
import { bosses } from "./bee-swarm-boss.mjs";
import { eventBees } from "./bee-swarm-event-bee.mjs";
import { planters } from "./bee-swarm-planter.mjs";
import { biru } from "./bee-swarm-biru.mjs";
import { merah } from "./bee-swarm-merah.mjs";

export const topik = [
  halaman("beesmas", "Beesmas 2026", beesmas, {
    judul: n("Beesmas 2026 di Bee Swarm Simulator", "Bee Swarm Simulator Beesmas 2026 guide"),
    topik: n("Quest, Gift Box & Katalog", "Quests, Gift Boxes & Catalog"),
    kartu: n("Urutan quest, letak Gift Box, dan belanja katalog", "Quest order, Gift Box locations and catalog picks"),
    ringkas: n("Panduan Beesmas 2026: syarat semua quest, letak Gift Box, Present, katalog Bee Bear, Snowbear, dan Samovar.", "Beesmas 2026 guide: every quest, Gift Box locations, Presents, Bee Bear's Catalog, Snowbear and the Samovar."),
    utama: { posisi: 50, id: "Gambar resmi Beesmas 2026", en: "The official Beesmas 2026 art" },
    fakta: [[n("Mulai", "Started"), n("25 Desember 2026", "25 December 2026")], [n("Honeyday x2", "x2 Honeyday"), n("Sampai 4 Januari 2027", "Until 4 January 2027")], [n("Mythic Egg gratis", "Free Mythic Egg"), n("Gift Box untuk 12 quest", "Gift Box for 12 quests")]],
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
  halaman("bosses", "Bosses", bosses, {
    judul: n("Boss di Bee Swarm Simulator", "Bee Swarm Simulator bosses guide"),
    topik: n("Waktu, Letak & Hadiah", "Timers, Locations & Drops"),
    kartu: n("Cara mengalahkan tiap boss dan hadiahnya", "How to beat every boss and what it drops"),
    ringkas: n("Semua boss Bee Swarm Simulator: letak, darah, waktu kembali, pola serangan, hadiah, dan level bee yang dibutuhkan.", "Every Bee Swarm Simulator boss: location, health, respawn time, attacks, rewards and the bee level you need."),
    utama: { posisi: 50, id: "Boss dan hadiahnya", en: "Bosses and their rewards" },
    fakta: [[n("Boss pertama", "First boss"), n("King Beetle, level 7", "King Beetle, level 7")], [n("Mondo Chick", "Mondo Chick"), n("Tiap awal jam", "Every hour, on the hour")], [n("Tunnel Bear pertama", "First Tunnel Bear"), n("Satu Gifted Egg pasti", "One sure Gifted egg")]],
  }),
  halaman("event-bees", "Event Bees", eventBees, {
    judul: n("Event Bee di Bee Swarm Simulator", "Bee Swarm Simulator Event Bees"),
    topik: n("Urutan Beli & Star Treat", "Which to Buy First"),
    kartu: n("Urutan beli, cara mendapat tiket, dan Star Treat", "Buying order, ticket sources and Star Treats"),
    ringkas: n("Semua Event Bee: urutan beli, harga, kemampuan, bonus Gifted, Star Treat, dan cara tercepat mengumpulkan tiket.", "Every Event Bee: what to buy first, prices, abilities, Gifted bonuses, Star Treats and the fastest ticket sources."),
    utama: { posisi: 50, id: "Event Bee dan tiket", en: "The Event Bees and a ticket" },
    fakta: [[n("Beli dulu", "Buy first"), n("Tabby Bee, 500 tiket", "Tabby Bee, 500 tickets")], [n("Vicious Bee", "Vicious Bee"), n("250 Stinger", "250 Stingers")], [n("Jadi Gifted", "Going Gifted"), n("Star Treat, 1.000 tiket", "Star Treat, 1,000 tickets")]],
  }),
  halaman("planters-nectar", "Planters & Nectar", planters, {
    judul: n("Planter dan Nectar di Bee Swarm Simulator", "Bee Swarm Simulator Planters and Nectar"),
    topik: n("Field Terbaik & Item Pasti", "Best Fields & Sure Drops"),
    kartu: n("Planter terbaik, Nectar tiap field, dan item pasti", "Best planters, Nectar per field and sure drops"),
    ringkas: n("Panduan planter dan Nectar: harga, waktu tumbuh, field tiap Nectar, pilihan per warna hive, dan item yang pasti.", "Planter and Nectar guide: prices, growth times, Nectar per field, picks per hive colour and guaranteed drops."),
    utama: { posisi: 50, id: "Planter dan vial Nectar", en: "Planters and Nectar vials" },
    fakta: [[n("Sekaligus", "At once"), n("3 planter", "3 planters")], [n("Permanen pertama", "First permanent one"), n("Plastic Planter", "Plastic Planter")], [n("Nectar penuh", "Full Nectar"), n("24 jam", "24 hours")]],
  }),
  halaman("blue-hive", "Blue Hive", biru, {
    judul: n("Hive biru di Bee Swarm Simulator", "Bee Swarm Simulator blue hive guide"),
    topik: n("Bee, Alat & Boost", "Best Bees, Gear & Boosts"),
    kartu: n("Buoyant dan Tadpole, overfill, alat, dan Nectar", "Buoyants and Tadpoles, overfilling, gear and Nectar"),
    ringkas: n("Panduan hive biru: kapan pindah, rasio Buoyant dan Tadpole, overfill, Diamond Bee, Star Amulet, alat, dan boost.", "Blue hive guide: when to switch, Buoyant to Tadpole ratio, overfilling, Diamond Bees, Star Amulet, gear and boosts."),
    utama: { posisi: 50, id: "Bagian hive biru level 16 dan 17", en: "Part of a blue hive at levels 16 and 17" },
    fakta: [[n("Waktu pindah", "When to switch"), n("Sesudah Supreme Star Amulet", "After the Supreme Star Amulet")], [n("Titik awal", "Starting point"), n("16 Buoyant, 8 Tadpole", "16 Buoyants, 8 Tadpoles")], [n("Alat pertama", "First gear"), n("Diamond Mask", "Diamond Mask")]],
  }),
  halaman("red-hive", "Red Hive", merah, {
    judul: n("Hive merah di Bee Swarm Simulator", "Bee Swarm Simulator red hive guide"),
    topik: n("Syarat, Bee & Alat", "Requirements, Bees & Gear"),
    kartu: n("Kapan pindah, Spicy, Precise, Vector, dan alat", "When to switch, Spicy, Precise, Vector and gear"),
    ringkas: n("Panduan hive merah: syarat sebelum pindah, susunan bee, Dark Scythe, Star Amulet, Digital Bee, dan hive putih.", "Red hive guide: what you need before switching, which bees, Dark Scythe, Star Amulet, Digital Bee and white hives."),
    utama: { posisi: 50, id: "Bagian hive merah level 19", en: "Part of a red hive at level 19" },
    fakta: [[n("Level bee", "Bee level"), n("Sekitar 19 atau 20", "About 19 or 20")], [n("Alat wajib", "Must-have"), n("Dark Scythe", "Dark Scythe")], [n("Inti hive", "Core bees"), n("Spicy, Precise, Vector", "Spicy, Precise, Vector")]],
  }),
];
