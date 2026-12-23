// Data hero Kingshot untuk halaman /hero/ (23 Des 2026). Sumber: wiki resminya (kingshotwiki.com/heroes/<nama>, 40 halaman
// dibaca 23 Des 2026, robots.txt membolehkan). Angkanya skill Expedition di Lv. 5 dan skill senjata eksklusif di level maksimal.
// Halaman generasi di wiki itu kosong, jadi generasinya dibaca dari stat senjata eksklusifnya (naik satu tingkat tiap generasi)
// dan dicocokkan dengan panduan pemain di Discord resminya. Thrud, Vivian, Liz & Luna tak punya cara mendapatkan di wiki.
// Bentuk datanya sama dengan wos-hero.mjs. Paket berbayar tak dicantumkan, kecuali kalau memang satu-satunya jalan (Helga).
import { buatTulis } from "../lib/tulis-skill.mjs";
const AT = "Attack", DF = "Defense", LT = "Lethality", HP = "Health", DD = "Damage Dealt", DT = "Damage Taken";
const x = (id, en) => ({ id, en });

export const KELAS = { I: "Infantry", C: "Cavalry", A: "Archer" };
const SIAPA = {
  I: ["Infantry", "Infantry"], C: ["Cavalry", "Cavalry"], A: ["Archer", "Archer"],
  IA: ["Infantry & Archer", "Infantry & Archer"], CA: ["Cavalry & Archer", "Cavalry & Archer"],
  e: ["musuh", "Enemy"], eI: ["Infantry musuh", "Enemy Infantry"], t: ["target", "Target"],
};
export const { tulisSkill, tulisSenjata } = buatTulis(KELAS, SIAPA);

const hero = ([nama, kelas, asal, skill, senjata, bakat]) => ({ nama, kelas, asal, skill, senjata, bakat });
const G = (gen, ...isi) => ({ gen, hari: null, hero: isi.map(hero) });
const RODA = "Hero Roulette", AULA = "Hall of Heroes";

export const GENERASI = [
  G(9,
    ["Lotte", "I", AULA, [["Indefatigable", [["", DT, "-25%"]]], ["Way of the Blades", [x("Tiap serangan Infantry menambah Attack semua pasukan 15% dan Damage Taken musuh 15% selama 1 giliran", "Each Infantry attack raises all squads' Attack by 15% and Enemy Damage Taken by 15% for 1 turn")]], ["Martial Inspiration", [["", LT, "+25%"]]]], ["Obsidian Blades", "D", HP]],
    ["Bayar", "C", RODA, [["Verdict of Sin", [["e", LT, "-25%"]]], ["Rallying Cry", [["", DD, "+60%"]], { k: 2, d: 1 }], ["Breaker Flail", [["eI", DT, "+30%"]]]], ["Flail of Judgment", "R", AT]],
    ["Theia", "A", "Strongest Governor, Kingdom of Power", [["Forest Snare", [["e", DD, "-40%", 3]], { p: 20 }], ["Warding Wood", [["", AT, "+25%"]]], ["Green Rage", [["e", AT, "-60%"]], { p: 50 }]], ["Soulforest Scepter", "D", AT]]),
  G(8,
    ["Diego", "I", `${RODA}, Swordland Shop`, [["Defensive Guidance", [["", DF, "+15%"], ["", HP, "+10%"]]], ["Piercing Aura", [["", DD, "+50%"]], { p: 50 }], ["Cold Frost", [["", LT, "+25%"]]]], ["Meteor Blade", "D", DF]],
    ["Liz", "C", null, [["Alloyed Agent", [["", LT, "+50%"]], { p: 50 }], ["Vitalis Potion", [["", HP, "+25%"]]], ["Horsemaster", [x("Serangan Cavalry memberi 150% damage tambahan", "Cavalry attacks deal 150% extra damage")], { p: 50 }]], ["Power Mix", "D", LT]],
    ["Luna", "A", null, [["Driving Light", [["", AT, "+25%"]]], ["Woodland Vengeance", [["e", AT, "-50%"]], { k: 2, d: 1 }], ["Arrowflash", [x("Archer memberi 50% damage tambahan di tiap serangan", "Archers deal 50% extra damage with each attack")]]], ["Moonlit Splendor", "R", AT]]),
  G(7,
    ["Charles", "I", "Hall of Governors", [["Intimidation", [["e", LT, "-20%"]]], ["Iron Bodies", [["", DT, "-20%"]]], ["Great Justice", [["", HP, "+25%"]]]], ["Justice Fist", "D", HP]],
    ["Ava", "C", AULA, [["Dissolution", [["e", DF, "-25%"]]], ["Chiaroscuro", [["e", DT, "+50%"]], { k: 4, d: 2 }], ["Light and Cold", [["", LT, "+25%"]]]], ["Chameleos", "R", LT]],
    ["Wee & Woo", "A", RODA, [["Artillerymen", [["", AT, "+15%"], ["", LT, "+10%"]]], ["Chain Shelling", [x("Damage ke Archer +30% dan ke Infantry +25%", "Damage to Archers +30% and to Infantry +25%")]], ["Boom Boom", [["", DD, "+50%"]], { p: 50 }]], ["Mortar", "D", AT]]),
  G(6,
    ["Triton", "I", `${AULA}, Swordland Shop`, [["Command of Power", [["", DF, "+25%"]]], ["Warfare of Power", [x("Damage dari skill +30%", "Skill damage +30%")]], ["Oath of Power", [["I", HP, "+20%"], ["CA", HP, "+30%"]]]], ["Tidal Scepter", "D", DF]],
    ["Sophia", "C", RODA, [["Arcane Pact", [["", DT, "-50%"]], { p: 40 }], ["Terror - Deathblow", [x("Musuh terkena Terror, lalu menerima 200% lebih banyak damage dari Cavalry di giliran berikutnya", "Enemies suffer Terror and take 200% more Cavalry damage on the following turn")], { k: 2 }], ["Terror - Annihilation", [x("Damage ke musuh yang terkena Terror +75%", "Damage to enemies under Terror +75%")]]], ["Scarlet Rose", "D", LT]],
    ["Yang", "A", "Hall of Governors, Strongest Governor, Kingdom of Power, Swordland Shop", [["Avalanche", [x("Semua pasukan menyerang sekali lagi dengan 100% damage", "All squads strike once more for 100% damage")], { k: 4 }], ["Ice Zone", [x("Archer memberi 100% damage tambahan", "Archers deal 100% extra damage")], { p: 40 }], ["Ambush", [["", DD, "+50%"]], { p: 40 }]], ["Frostkin", "R", LT]]),
  G(5,
    ["Long Fei", "I", RODA, [["Mighty Paragon", [["", DT, "-50%"]], { p: 40 }], ["Celestial Sustenance", [["", DF, "+25%"]]], ["Art of War", [x("Serangan memberi 200% damage", "Attacks deal 200% damage")], { p: 25 }]], ["Immortal's Flask", "D", AT]],
    ["Thrud", "C", null, [["Battle Hunger", [["IA", DT, "-15%"], ["IA", DD, "+15%"]]], ["Reckless Charge", [x("Serangan Cavalry memberi 100% damage tambahan", "Cavalry attacks deal 100% extra damage")], { p: 20 }], ["Ancestral Guidance", [["", DD, "+25%", 2], ["", DT, "-25%", 2]], { h: 4, oleh: "C" }]], ["Bloodfang", "R", LT]],
    ["Vivian", "A", null, [["Crouching Tiger", [["e", DT, "+25%"]]], ["Focus Fire", [x("Memberi 100% damage tambahan, dan target menerima 15% lebih banyak damage dari serangan berikutnya", "Deals 100% extra damage, and the target takes 15% more damage from the next attack")], { h: 4 }], ["Trap of Greed", [x("Archer memberi 60% damage tambahan di serangan berikutnya", "Archers deal 60% extra damage on the next attack")], { h: 4 }]], ["Lucky Spinner", "D", DF]]),
  G(4,
    ["Alcar", "I", "Strongest Governor, Kingdom of Power, Hero Rally, Swordland Shop", [["Rescuing Hands", [["IA", DT, "-70%"]], { k: 5, d: 2 }], ["Praetorian Will", [["I", DD, "+100%"], ["CA", DD, "+10%"]]], ["Carpe Diem", [["I", DD, "+60%"], ["t", DT, "+25%", 1]]]], ["Praetorian Guard", "D", HP]],
    ["Margot", "C", `${AULA}, Swordland Shop`, [["Warbringer", [["", AT, "+25%"]]], ["Subterfuge", [x("Menghindari serangan biasa", "Dodges normal attacks")], { p: 20 }], ["Sleight Hand", [x("Cavalry menyerang sekali lagi dengan 200% damage", "Cavalry attack once more for 200% damage")], { p: 25 }]], ["Revel Fang", "D", LT]],
    ["Rosa", "A", `${RODA}, Swordland Shop`, [["Chaos Gambit", [["", DD, "+50%"]], { p: 40 }], ["Rose of War", [["e", DD, "-20%"]]], ["Golden Rhythm", [["A", AT, "+30%"]]]], ["Aeolian", "R", LT]]),
  G(3,
    ["Eric", "I", `${AULA}, Swordland Shop`, [["Holy Warrior", [["e", AT, "-20%"]]], ["Conviction", [["", DT, "-20%"]]], ["Exhortation", [["", HP, "+25%"]]]], ["Anvil of Truth", "D", DF]],
    ["Petra", "C", `${RODA}, Swordland Shop`, [["Evil Eye", [["t", DT, "+50%"]], { p: 50 }], ["The Favor", [["", AT, "+50%"]], { p: 50 }], ["The Shield", [["", DT, "-50%"]], { p: 40 }]], ["Fate's Writ", "R", AT]],
    ["Jaeger", "A", "Strongest Governor, Hero Rally, Swordland Shop", [["The Tempest", [["", DD, "+40%", 3]], { p: 20 }], ["The Resistance", [["e", LT, "-50%", 2]], { p: 20 }], ["The Celebration", [["", HP, "+25%"]]]], ["Wanderwail", "D", HP]]),
  G(2,
    ["Zoe", "I", `${RODA}, ${AULA}`, [["Sundering Wound", [x("Memberi Sunder: 40% damage per giliran selama 3 giliran", "Inflicts Sunder: 40% damage per turn for 3 turns")], { p: 20 }], ["Stoic", [["", AT, "+25%"]]], ["Infinite Arsenal", [["e", DT, "+50%"]], { p: 50 }]], ["The Unrighteous", "D", AT]],
    ["Hilde", "C", `Hall of Governors, Strongest Governor, ${AULA}, Hero Rally`, [["Noble Path", [["", AT, "+15%"], ["", DF, "+10%"]]], ["Elixir of Strength", [x("Serangan memberi 200% damage", "Attacks deal 200% damage")], { p: 25 }], ["Trial by Fire", [["", DT, "-50%"]], { p: 40 }]], ["Revelation", "D", HP]],
    ["Marlin", "A", AULA, [["Wild Card", [["", DD, "+50%"]], { p: 40 }], ["Rumhead", [["e", LT, "-50%", 2]], { p: 20 }], ["Dynamo", [["", DD, "+50%"]], { p: 50 }]], ["Mistweaver", "R", LT]]),
  G(1,
    ["Helga", "I", "1st Purchase, VIP Packs", [["Oath of Guardian", [["", DT, "-50%"]], { p: 40 }], ["Echoes of Valhalla", [["", AT, "+25%"]]], ["Nature's Balance", [["", LT, "+25%"]]]], ["Bands of Tyre", "R", LT], ["Power of the Deer", [x("Attack dan Defense semua pasukan +10%, walau Helga tidak ikut dikirim", "All troops' Attack and Defense +10%, even when Helga is not deployed")]]],
    ["Amadeus", "I", "Hall of Governors", [["Battle Ready", [["", LT, "+25%"]]], ["Way of the Blade", [["", AT, "+25%"]]], ["Unrighteous Strike", [["", DD, "+50%"]], { p: 40 }]], ["Aegis of Fate", "R", AT], ["Born Leader", [x("Lethality dan Health semua pasukan +15%, walau Amadeus tidak ikut dikirim", "All troops' Lethality and Health +15%, even when Amadeus is not deployed")]]],
    ["Jabel", "C", `7 Daily Sign-in Gift, Watchtower Intel, Hero Recruitment, ${AULA}, Swordland Shop`, [["Rally Flag", [["", DT, "-50%"]], { p: 40 }], ["Hero's Domain", [["", DD, "+50%"]], { p: 50 }], ["Youthful Rage", [["", LT, "+25%"]]]], ["Greaves of Faith", "D", LT]],
    ["Saul", "A", `${RODA}, ${AULA}, Swordland Shop`, [["Taskforce Training", [["", DF, "+10%"], ["", HP, "+15%"]]], ["Resourceful", [x("Construction Speed +15%, Construction Costs -15%", "Construction Speed +15%, Construction Costs -15%")]], ["Positional Batter", [["", LT, "+25%"]]]], ["Rabbitgear Cannon", "D", AT]]),
];

const REKRUT = "Watchtower Intel, Hero Recruitment", biasa = (...h) => hero(h);
export const EPIC = [
  biasa("Howard", "I", `Exploration, ${REKRUT}`, [["Defenders' Edge", [["", DT, "-20%"]]], ["Weaken", [["e", AT, "-20%"]]]]),
  biasa("Gordon", "C", `Exploration, ${REKRUT}`, [["Super Nutrients", [["", HP, "+25%"]]], ["Trash Talk", [["", AT, "+25%"]]]]),
  biasa("Chenko", "C", `Path of Growth, ${REKRUT}`, [["Stand of Arms", [["", LT, "+25%"]]], ["Shield Wall", [["", DT, "-20%"]]]]),
  biasa("Fahd", "C", "Hero Recruitment", [["Desert Eclipse", [["e", DD, "-20%"]]], ["Pathfinder", [x("March Speed saat berburu sendirian +100%", "Solo Hunting March Speed +100%")]]]),
  biasa("Quinn", "A", `Exploration, ${REKRUT}`, [["Precision Shot", [["", DT, "-20%"]]], ["Burst Fire", [["", DD, "+50%"]], { p: 50 }]]),
  biasa("Diana", "A", "Desert Trial", [["Iron Constitution", [x("Pemakaian Stamina Governor -20%", "Governor Stamina Cost -20%")]], ["Quick Paced", [x("March Speed dan Rally March Speed melawan Beast dan Terror +100%", "March Speed and Rally March Speed against Beasts and Terrors +100%")]]]),
  biasa("Amane", "A", "Hero Recruitment", [["Tri-Phalanx", [["", AT, "+25%"]]], ["Exorcism", [x("Infirmary Healing Speed +50%", "Infirmary Healing Speed +50%")]]]),
  biasa("Yeonwoo", "A", "Hero Recruitment", [["On Guard", [["", LT, "+25%"]]], ["Well-Traveled", [x("Research Speed +15%", "Research Speed +15%")]]]),
];
const produksi = (id, en) => [x(`Produksi ${id} di kota +25%`, `Town ${en} Output +25%`)], kumpul = (b) => [x(`${b} +25%`, `${b} +25%`)];
export const RARE = [
  biasa("Forrest", "I", REKRUT, [["Woodland Inheritor", produksi("Sawmill", "Sawmill")], ["Master Woodcutter", kumpul("Wood Gathering Speed")]]),
  biasa("Seth", "I", REKRUT, [["Burnished Iron", produksi("Iron", "Iron")], ["Craftsmanship", kumpul("Iron Mining Speed")]]),
  biasa("Edwin", "C", REKRUT, [["Demolitions Expert", produksi("Quarry", "Quarry")], ["Stone Mining", kumpul("Stone Mining Speed")]]),
  biasa("Olive", "A", REKRUT, [["Green Thumb", produksi("Mill", "Mill")], ["Forager's Luck", kumpul("Bread Gathering Speed")]]),
];

const JUMLAH = GENERASI.reduce((n, g) => n + g.hero.length, 0) + EPIC.length + RARE.length;
export default {
  alat: { KELAS, tulisSkill, tulisSenjata, folder: "kingshot", sr: ["", ""] },
  ket: {
    id: `Semua ${JUMLAH} hero Kingshot menurut generasinya, lengkap dengan cara mendapatkannya dan skill Expedition di Lv. 5.`,
    en: `All ${JUMLAH} Kingshot heroes by generation, with how to get them and their Expedition skills at Lv. 5.`,
  },
  topik: { id: "Semua Generasi, Skill & Cara Dapat", en: "All Generations, Skills & Sources" },
  sumber: {
    url: "https://kingshotwiki.com/heroes/",
    id: ["Skill dan cara mendapatkannya dari", "wiki resmi Kingshot", "pada 23 Desember 2026. Untuk Liz, Luna, Thrud, dan Vivian, wiki itu belum menulis cara mendapatkannya. Nama senjata Liz dan Luna juga belum ada di sana, jadi yang ditulis nama skill senjatanya."],
    en: ["Skills and sources come from the", "official Kingshot wiki", "on 23 December 2026. For Liz, Luna, Thrud and Vivian, that wiki does not list how to get them yet. The weapon names of Liz and Luna are missing there too, so we show the name of the weapon skill."],
  },
  baca: {
    id: "Kalau tidak disebut tipenya, efeknya berlaku untuk semua pasukanmu. Skill Expedition dipakai saat kamu membawa 3 hero, misalnya untuk rally, berburu, dan menyerang kota.",
    en: "If no troop type is named, the effect applies to all your troops. Expedition skills are used when you bring 3 heroes, for example in rallies, hunts and town attacks.",
  },
  hari: {
    id: "Menurut panduan pemain di Discord resminya, Gen 2 terbuka sekitar hari ke-40 sejak kingdom dibuka, Gen 3 sekitar hari ke-105 sampai 120, dan Gen 4 sekitar hari ke-190 sampai 200. Setelah itu kira-kira tiap 80 hari.",
    en: "According to player guides on the official Discord, Gen 2 opens around day 40 of a kingdom, Gen 3 around day 105 to 120, and Gen 4 around day 190 to 200. After that it is roughly every 80 days.",
  },
  generasi: GENERASI, epic: EPIC, rare: RARE,
};
