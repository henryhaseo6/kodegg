// Wuthering Waves: panduan dan sumber yang dipakai di tiap halaman topik. `khusus` = tampil di halaman topiknya saja, supaya daftar di halaman Panduan tetap pendek.
const D = "https://discord.com/channels/963760374543450182/";
const WIKI = "https://wutheringwaves.fandom.com/wiki/";
const d = (id, kelas, waktu, nama, oleh, ket, en) => ({ nama, oleh, waktu, url: `${D}${id}/${id}`, id: ket, en, kelas, khusus: true });
const w = (halaman, kelas, nama, ket, en) => ({ nama, oleh: { id: "komunitas wiki", en: "the wiki community" }, url: WIKI + halaman, id: ket, en, kelas, khusus: true });

export const sumberTopik = [
  // Anna
  d("1586616575476371486", ["anna", "aemeath"], "2026-12", "Anna All-Round Build Guide", "WW Echoes", "build, senjata, dan tim Anna di versi 4.0", "Anna's build, weapons and teams in version 4.0"),
  d("1585734966657155112", ["anna", "aemeath"], "2026-12", "Anna Guide 4.0", "Alex & Noela Gaming", "perbandingan DMG tim", "a DMG comparison of her teams"),
  d("1584817281458774129", ["anna"], "2026-12", "Anna Build Recommendation 4.0", "Haruyuki Noheka", "build dan rotasi", "build and rotations"),
  d("1586248648918966272", ["anna", "hiyuki"], "2026-12", "F2P AoE Team Guide", "RoseZayd", "tim tanpa karakter limited selain Anna", "a team with no other limited characters"),
  d("1588129329928343644", ["anna", "aemeath", "endstate-matrix"], "2026-12", "Endstate Matrix 4.0 Summary", "WiseSam", "musuh dan buff Endstate Matrix fase ini", "this phase's Endstate Matrix enemies and buffs"),
  // Mornye
  d("1463039790999146578", ["mornye"], "2026-01", "Mornye All-Round Build Guide", "WW Echoes", "build, senjata, dan rotasi versi 3.0", "build, weapons and rotation from version 3.0"),
  d("1501503912320958514", ["mornye"], "2026-05", "Mornye Build Recommendation 3.3", "Haruyuki Noheka", "build dan rotasi", "build and rotation"),
  d("1463097601778909245", ["mornye"], "2026-01", "Mornye Q&A and Full Maths", "Kanen", "hitungan senjata dan stat", "weapon and stat calculations"),
  d("1462853091463397611", ["mornye"], "2026-01", "Mornye Rotation Timings", "FThirenLover", "lama tiap gilirannya", "how long each of her turns takes"),
  d("1461240127614353438", ["mornye"], "2026-01", "Mornye Material & Farming Route", "WW Echoes", "bahan dan rute mengambilnya", "materials and a route to collect them"),
  w("Mornye/Combat", ["mornye"], "Mornye/Combat", "angka skill dan Resonance Chain", "skill and Resonance Chain numbers"),
  // Aemeath
  d("1470673489320087654", ["aemeath"], "2026-02", "Aemeath All-Round Build Guide", "WW Echoes", "build dan kedua modenya, versi 3.1", "her build and both modes, from version 3.1"),
  d("1471105978983514142", ["aemeath", "mornye"], "2026-07", "Aemeath Q&A and Full Maths", "Kanen", "tabel DPS tim, senjata, dan stat", "DPS tables for teams, weapons and stats"),
  d("1507697083417886730", ["aemeath", "denia"], "2026-05", "Denia Build Infographic Guide", "WW Echoes", "tim Fusion Burst dengan Denia dan Chisa", "the Fusion Burst team with Denia and Chisa"),
  d("1468805331688751391", ["aemeath"], "2026-02", "Aemeath Build Recommendation 3.1", "Haruyuki Noheka", "build dan cara mempercepat rotasi", "build and ways to speed up the rotation"),
  d("1468895717572608011", ["aemeath"], "2026-02", "Aemeath Build and Teams Guide", "Camellya's Flower", "tim, termasuk yang murah", "teams, budget ones included"),
  d("1468878284791218187", ["aemeath"], "2026-02", "Aemeath Material & Farming Route", "WW Echoes", "bahan dan rute mengambilnya", "materials and a route to collect them"),
  w("Aemeath/Combat", ["aemeath"], "Aemeath/Combat", "angka skill dan Resonance Chain", "skill and Resonance Chain numbers"),
  // Denia
  d("1508681315829158008", ["denia"], "2026-05", "Denia All-Round Build Guide", "WW Echoes", "build dan rotasi mudahnya, versi 3.3", "her build and easy rotation, from version 3.3"),
  d("1508445391253930044", ["denia"], "2026-05", "Denia Q&A and Full Maths", "Kanen", "tabel DPS tim, senjata, dan Resonance Chain", "DPS tables for teams, weapons and Resonance Chain"),
  d("1544057069236260956", ["denia", "qingxiao"], "2026-09", "Rotation Guides for Version 3.x", "rolang", "rotasi cepat tiap tim", "fast rotations for each team"),
  d("1542144055738105958", ["denia", "qingxiao"], "2026-09", "Qingxiao and some though", "Flareinvain", "perbandingan Denia dan Lynae untuk Qingxiao", "Denia compared with Lynae for Qingxiao"),
  d("1506854653470572544", ["denia"], "2026-05", "Denia Build Recommendation 3.3", "Haruyuki Noheka", "build, tim murah, dan bahan", "build, budget team and materials"),
  d("1506855175992905868", ["denia"], "2026-05", "Denia Material & Farming Route", "WW Echoes", "bahan dan rute mengambilnya", "materials and a route to collect them"),
  w("Denia/Combat", ["denia"], "Denia/Combat", "angka skill dan Resonance Chain", "skill and Resonance Chain numbers"),
  // Qingxiao
  d("1541638272994775090", ["qingxiao"], "2026-08", "Qingxiao All-Round Build Guide", "WW Echoes", "build, rotasi mudah, dan bahan", "build, easy rotation and materials"),
  d("1540405174810706021", ["qingxiao"], "2026-08", "Qingxiao Q&A and Full Maths", "Kanen", "hitungan senjata, skill, dan Resonance Chain", "weapon, skill and Resonance Chain figures"),
  d("1541752622925619251", ["qingxiao"], "2026-08", "Qingxiao and Jingran", "Alex & Noela Gaming", "build 4-4-1-1-1 dan hitungan Resonance Chain", "the 4-4-1-1-1 build and Resonance Chain figures"),
  d("1539999134734618715", ["denia", "qingxiao"], "2026-08", "3.6 Featured Convenes!", "A Silent Grantbeat For You.", "saran siapa yang perlu menarik mereka", "advice on who should pull them"),
  d("1539842681239375944", ["qingxiao"], "2026-08", "Qingxiao Build Recommendation 3.6", "Haruyuki Noheka", "build, tim murah, dan urutan skill", "build, budget teams and skill order"),
  d("1539833615527976960", ["qingxiao"], "2026-08", "Qingxiao Material & Farming Route", "WW Echoes", "bahan dan rute mengambilnya", "materials and a route to collect them"),
  w("Qingxiao/Combat", ["qingxiao"], "Qingxiao/Combat", "angka skill dan Resonance Chain", "skill and Resonance Chain numbers"),
  // Hiyuki
  d("1580208860386426950", ["hiyuki"], "2026-12", "Hiyuki Build Guide", "ŤΔ𝓷к𝔻𝓪𝒹є𝔫𝕜", "tim dan build di versi 3.8", "teams and build in version 3.8"),
  d("1501914532937728150", ["hiyuki"], "2026-05", "Hiyuki Q&A and Full Maths", "Kanen", "hitungan senjata, skill, dan Resonance Chain", "weapon, skill and Resonance Chain figures"),
  d("1501099596250873926", ["hiyuki"], "2026-05", "Hiyuki All-Round Build Guide", "WW Echoes", "build dan cara kerja skill-nya", "her build and how her skills work"),
  d("1499317673065054298", ["hiyuki"], "2026-04", "Hiyuki: Complete Guide 3.3", "Alex & Noela Gaming", "perbandingan senjata dan main stat", "weapon and main stat comparisons"),
  d("1499268455550156800", ["hiyuki"], "2026-04", "Hiyuki Build Recommendation 3.3", "Haruyuki Noheka", "target stat dan urutan skill", "stat targets and skill order"),
  d("1499310886488113252", ["hiyuki"], "2026-04", "Hiyuki Material & Farming Route", "WW Echoes", "bahan dan rute mengambilnya", "materials and a route to collect them"),
  w("Hiyuki/Combat", ["hiyuki"], "Hiyuki/Combat", "angka skill dan Resonance Chain", "skill and Resonance Chain numbers"),
  // Yangyang: Xuanling
  d("1526789208876781648", ["yangyang-xuanling"], "2026-07", "Yangyang: Xuanling All-Round Build Guide", "WW Echoes", "build, rotasi mudah, dan tim, versi 3.5", "build, easy rotation and teams, from version 3.5"),
  d("1526697877085229196", ["yangyang-xuanling"], "2026-07", "Yangyang: Xuanling Q&A and Full Maths", "Kanen", "hitungan senjata, skill, dan Resonance Chain", "weapon, skill and Resonance Chain figures"),
  d("1525108137596682281", ["yangyang-xuanling"], "2026-07", "Yangyang: Xuanling 3.5 Resonator Guide", "Alex & Noela Gaming", "rotasi dua Feather dan pilihan tim", "the two Feather rotation and team options"),
  d("1524975870987604139", ["yangyang-xuanling"], "2026-07", "Yangyang: Xuanling Build Recommendation 3.5", "Haruyuki Noheka", "target stat, tim murah, dan urutan skill", "stat targets, budget team and skill order"),
  d("1525005407670501459", ["yangyang-xuanling"], "2026-07", "Yangyang: Xuanling Material & Farming Route", "WW Echoes", "bahan dan rute mengambilnya", "materials and a route to collect them"),
  { nama: "Resonator Review: Yangyang: Xuanling", oleh: { id: "Kuro Games", en: "Kuro Games" }, url: "https://wutheringwaves.kurogames.com/en/main/news/detail/5810", id: "rekomendasi resmi Echo, senjata, dan tim", en: "the official Echo, weapon and team recommendations", kelas: ["yangyang-xuanling"], khusus: true },
  w("Yangyang:_Xuanling/Combat", ["yangyang-xuanling"], "Yangyang: Xuanling/Combat", "angka skill dan Resonance Chain", "skill and Resonance Chain numbers"),
  w("Chisa/Combat", ["yangyang-xuanling"], "Chisa/Combat", "Havoc Bane dan batas tumpukannya", "Havoc Bane and its stack limit"),
  w("Suisui/Combat", ["yangyang-xuanling"], "Suisui/Combat", "buff yang diberikannya ke tim", "the buffs she gives the team"),
  // Hsin
  d("1564499370257420338", ["hsin", "suoming"], "2026-10", "Suoming All-Round Build Guide", "WW Echoes", "rotasi Hsin, Suoming, dan Shorekeeper, dan build Suoming", "the Hsin, Suoming and Shorekeeper rotation, and Suoming's build"),
  d("1556550671694823474", ["hsin"], "2026-10", "Hsin All-Round Build Guide", "WW Echoes", "build, rotasi Jinhsi, dan rotasi Electro Flare, versi 3.7", "build, Jinhsi rotation and Electro Flare rotation, from version 3.7"),
  d("1555107901599653928", ["hsin"], "2026-10", "Hsin Build Infographic Guide", "WW Echoes", "senjata dan set Echo teman setimnya", "weapons and Echo sets for her teammates"),
  d("1572098395844116551", ["hsin"], "2026-11", "Lily All-Round Build Guide", "WW Echoes", "tim Hsin, Suoming, dan Lily, versi 3.8", "the Hsin, Suoming and Lily team, from version 3.8"),
  d("1558160626650714143", ["hsin"], "2026-10", "Hsin Q&A and Full Maths", "Kanen", "hitungan senjata, skill, dan Resonance Chain", "weapon, skill and Resonance Chain figures"),
  d("1554764796241518642", ["hsin"], "2026-09", "Hsin Guide", "Alex & Noela Gaming", "rotasi dua mode dan pilihan tim", "rotations for both modes and team options"),
  d("1554696590021763112", ["hsin"], "2026-09", "Hsin Build Recommendation", "Haruyuki Noheka", "target stat, tim, dan Resonance Chain", "stat targets, teams and Resonance Chain"),
  d("1567357557000114206", ["hsin", "suoming"], "2026-11", "Build cards for 3.7", "Sydney", "urutan tarik dan batas skill", "what to pull first and skill levels"),
  d("1554708757047546017", ["hsin"], "2026-09", "Hsin Material & Farming Route", "WW Echoes", "bahan dan rute mengambilnya", "materials and a route to collect them"),
  { nama: "Profile Reveal: Hsin", oleh: { id: "Kuro Games", en: "Kuro Games" }, url: "https://wutheringwaves.kurogames.com/en/main/news/detail/5492", id: "penjelasan resmi skill, Unison, dan Electro Flare", en: "the official explanation of her skills, Unison and Electro Flare", kelas: ["hsin"], khusus: true },
  w("Hsin/Combat", ["hsin"], "Hsin/Combat", "angka skill dan Resonance Chain", "skill and Resonance Chain numbers"),
  w("Suoming/Combat", ["hsin", "suoming"], "Suoming/Combat", "angka skill, Resonance Chain, dan buff yang diberikannya ke Hsin", "skill and Resonance Chain numbers, and the buffs she gives Hsin"),
  w("Rumbling_Thunders", ["hsin"], "Rumbling Thunders", "Outro Skill Electro Rover", "Electro Rover's Outro Skill"),
  // Suoming
  d("1562667753398214676", ["suoming"], "2026-10", "Suoming Pull and Build Recommendation", "WW Echoes", "siapa yang perlu menarik dia, dan build-nya", "who should pull her, and her build"),
  d("1562715241635123310", ["suoming"], "2026-10", "Suoming: 5★ Electro Sword Main/Sub-DPS", "Alex & Noela Gaming", "pilihan senjata, tim, dan hitungan Resonance Chain", "weapon options, teams and Resonance Chain figures"),
  d("1562670339018719362", ["suoming"], "2026-10", "Suoming Build Recommendation 3.7", "Haruyuki Noheka", "target stat, tim gratis, dan urutan skill", "stat targets, a free team and skill order"),
  d("1562666786992693290", ["suoming"], "2026-10", "Suoming Material & Farming Route", "WW Echoes", "bahan dan rute mengambilnya", "materials and a route to collect them"),
  { nama: "Profile Reveal: Suoming", oleh: { id: "Kuro Games", en: "Kuro Games" }, url: "https://wutheringwaves.kurogames.com/en/main/news/detail/5644", id: "penjelasan resmi skill, Unison, dan Seal Master", en: "the official explanation of her skills, Unison and Seal Master", kelas: ["suoming"], khusus: true },
  w("Unspoken_Rue", ["suoming"], "Unspoken Rue", "efek senjatanya", "what the weapon does"),
  w("Sanhua/Combat", ["suoming"], "Sanhua/Combat", "buff untuk tim murahnya", "the buff for her cheap team"),
  // Game of Fate
  d("1588238206334410883", ["game-of-fate"], "2026-12", "Quick Game of Fate Guide (Dice Event)", "xris", "cara memakai preset Ensemble, dengan video", "how to use the Ensemble preset, with videos"),
  d("1585542081634504815", ["game-of-fate"], "2026-12", "(4.0) Square Up: Game of Fate (Dice Event) Quick Guide", "WiseSam", "urutan lawan dan build Elixir", "who to fight first, and an Elixir build"),
  d("1585800480355913740", ["game-of-fate"], "2026-12", "Square Up: Game of Fate - Deep Combo Build Guide", "MurderManTX", "build combo panjang", "a long-combo build"),
  { nama: "Square Up: Game of Fate", oleh: { id: "Kuro Games", en: "Kuro Games" }, url: "https://wutheringwaves.kurogames.com/en/main/news/detail/6043", id: "pengumuman resmi eventnya", en: "the official event notice", kelas: ["game-of-fate"], khusus: true },
  // Endstate Matrix
  d("1535028190186180769", ["endstate-matrix"], "2026-08", "Matrix: Endstate, Version 3.5", "JesusXGR", "aturan Vigor, Echo, dan Demo Resonators", "the rules for Vigor, Echoes and Demo Resonators"),
  d("1557586188167028786", ["endstate-matrix"], "2026-10", "Endstate Matrix Slop Team Guide 3.7", "quan", "skor tim Demo dan karakter 4★", "scores from Demo teams and 4★ characters"),
  { nama: "Endstate Matrix: Nightmare's End", oleh: { id: "Kuro Games", en: "Kuro Games" }, url: "https://wutheringwaves.kurogames.com/en/main/news/detail/5956", id: "pengumuman resmi siklus ini", en: "the official notice for this cycle", kelas: ["endstate-matrix"], khusus: true },
  w("Endstate_Matrix", ["endstate-matrix"], "Endstate Matrix", "aturan dasar mode ini", "the basic rules of this mode"),
  // Pemula
  d("1588206942994829524", ["beginner"], "2026-12", "Wuthering Waves 4.0 | The Returning Rover Guide", "nek", "tujuh hari pertama setelah kembali", "your first seven days after coming back"),
  d("1587741323912286239", ["beginner"], "2026-12", "WuWa 4.0: Tips for Returning Players", "PeaceWalKer", "yang dikerjakan dulu setelah kembali", "what to do first after coming back"),
  d("1587326393468059809", ["beginner"], "2026-12", "Pulling Strategy and Resource Management 4.0", "WiseSam", "urutan memakai Waveplate dan bahan", "how to prioritise Waveplates and materials"),
  d("1585210382576779396", ["beginner"], "2026-12", "Check This Before Spending Your Astrites 4.0", "Setsuna", "cara membaca pity sebelum Convene", "how to read your pity before you Convene"),
  d("1541404038887899168", ["beginner"], "2026-08", "Echo and Resource Guide for Newer Players", "Judy Alvarez", "kapan Echo dilanjutkan atau dibuang", "when to keep leveling an Echo or drop it"),
  w("Data_Bank", ["beginner"], "Data Bank", "peluang Echo tiap level", "Echo rates at each level"),
  w("Waveplate", ["beginner"], "Waveplate", "pemulihan dan pemakaiannya", "how they refill and what they cost"),
  // Ikon di semua halaman topik (wuwa-ikon.mjs)
  w("Wuthering_Waves_Wiki", ["anna", "mornye", "aemeath", "denia", "qingxiao", "hiyuki", "yangyang-xuanling", "hsin", "suoming", "game-of-fate", "endstate-matrix", "beginner"], "Wuthering Waves Wiki", "ikon senjata, Echo, dan bahan, karya Kuro Games", "weapon, Echo and material icons, artwork by Kuro Games"),
  // Semua versi
  w("Version", ["versions"], "Version", "daftar versi dan tanggalnya", "a list of versions and dates"),
  { nama: "Wuthering Waves News", oleh: { id: "Kuro Games", en: "Kuro Games" }, url: "https://wutheringwaves.kurogames.com/en/main/news", id: "catatan update resmi tiap versi", en: "the official patch notes for each version", kelas: ["versions", "beginner"], khusus: true },
];
