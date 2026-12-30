// Data hero AFK Arena (Classic) untuk halaman /karakter/ (lihat afk-arena.mjs). Dari kartu resmi di Discord resmi: #hero-profile dan #classic-updates, Mar sampai Des 2026.
// Fungsi = baris "Design Focus" di kartu profilnya, disalin apa adanya (bahasa Inggris); terjemahannya buatan KodeGG. Hero tanpa kartu profil (Singnis, Greisman, Thalassa,
// Severin, Harvey) diringkas dari kartu skill-nya. Hero kolaborasi tidak diberi potret: hak ciptanya milik pihak lain.
// Hero baru: tambah baris paling atas di HERO (dan di BANGUN kalau kartu profilnya sudah keluar), lalu potretnya di public/assets/catatan/afk-arena-karakter/<kunci>.webp.

/** [nama, kunci potret, tanggal pengumuman resmi (cuma untuk urutan), faksi dan peran, fungsi ID, fungsi EN] */
export const HERO = [
  ["Singnis", "singnis", "2026-12-23", "Celestial, Support",
    "Sosok Proxy bertarung menggantikannya, dan dia sendiri tidak bisa diserang. Dia mengurangi damage yang diterima tim dan menarik musuh dengan Black Hole.",
    "A Proxy fights in his place while he cannot be targeted. He lowers the damage your team takes and pulls enemies in with a Black Hole."],
  ["Fidella", "fidella", "2026-12-01", "Celestial, Warrior", "Membuat sumpah dengan rekan satu tim untuk memberi berbagai buff.", "Makes oaths with allies to provide a range of buffs."],
  ["Brenna", "brenna", "2026-11-12", "Highborn Draconis, Warrior", "Membuat retakan di medan tempur dan masuk ke Blightform, menekan musuh sambil melindungi rekan.", "Creates fissures on the battlefield and enters Blightform, suppressing enemies while protecting allies."],
  ["Greisman", "greisman", "2026-11-10", "Graveborn, Mage",
    "Menandai hero musuh sampai Deciphered. Rekan yang berdiri tepat di seberang musuh itu memberi crit damage lebih besar.",
    "Marks enemy heroes until they are Deciphered. Your hero standing directly opposite that enemy deals more critical strike damage to it."],
  ["Awakened Theowyn", "theowyn", "2026-11-10", "Graveborn, Support", "Memanggil Soulwarden yang berpatroli di medan tempur, menekan DPS musuh dan memberi buff ke rekan.", "Summons Soulwardens to patrol the battlefield, suppressing enemy DPS and providing buffs to allies."],
  ["Oren", "oren", "2026-09-07", "Lightbearer, Ranger", "Memberi damage dari jarak jauh dan memakai Berserk untuk teleport dan membantai musuh.", "Deals damage at a long range and uses Berserk to teleport and butcher enemies."],
  ["Valeri", "valeri", "2026-08-27", "Mauler, Tank", "Memakai kemampuan mengemudinya untuk menyemangati rekan dan menyelamatkan mereka dari bahaya.", "Uses his outstanding kart-driving skills to inspire allies and rescue them from danger."],
  ["Thalassa", "thalassa", "2026-08-05", "Highborn Draconis, Support",
    "Menyembuhkan rekan yang HP-nya paling rendah dan berubah jadi naga. Selama Abyssal Realm aktif, hero musuh yang bukan Draconis tidak bisa memakai Ultimate.",
    "Heals the ally with the lowest health and turns into a dragon. While the Abyssal Realm is active, enemy non-Draconis heroes cannot use their Ultimates."],
  ["Kyno", "kyno", "2026-07-23", "Dracolite, Tank", "Membuat modul serang dan bertahan yang memberi buff ke rekan.", "Crafts offensive and defensive modules to grant buffs to allies."],
  ["Athena", "athena", "2026-07-23", "Dimensional, Tank", "Memakai perisainya untuk melindungi rekan dan menaikkan DPS mereka, dan tombaknya untuk menyegel sihir musuh.", "Uses her shield to protect allies and boost their DPS, and uses her lance to seal enemy magic."],
  ["Medusa", "medusa", "2026-07-23", "Dimensional, Ranger", "Menumpuk Stonecurse untuk mengubah musuh jadi Soulless Statue, yang membatasi damage mereka.", "Applies stacks of Stonecurse to transform enemies into Soulless Statues, limiting their damage output."],
  ["Trix", "trix", "2026-07-05", "Hypogean, Ranger", "Mengganggu musuh dengan ledakan Boom Box dan Mischievous Clone, dan bisa hidup lagi berkali-kali.", "Disrupts enemies with Boom Box explosions and Mischievous Clones. Trix can also stay in the fight through repeated revivals."],
  ["Awakened Eluard", "eluard", "2026-06-22", "Lightbearer, Mage", "Mengumpulkan Causal Drift untuk membuka Fractured Realm, dan memakai Astral Projection untuk melemahkan musuh.", "Gains Causal Drift via various means to create a Fractured Realm divergence while using Astral Projections to degrade enemies."],
  ["Misfortis", "misfortis", "2026-05-14", "Celestial, Tank", "Membagi damage ke seluruh rekan dan memanggil Calamity Toad untuk mengganggu musuh.", "Shares damage among allies and summons his Calamity Toad to disrupt enemies."],
  ["Severin", "severin", "2026-05-14", "Highborn Draconis, Ranger",
    "Menularkan Infection ke musuh, lalu merasuki musuh yang stack-nya paling banyak supaya bertarung untuk timmu selama beberapa detik.",
    "Spreads Infection, then possesses the enemy with the most stacks so that it fights for your team for several seconds."],
  ["Dracula", "dracula", "2026-03-27", "Dimensional, Mage", "Mengisi Vampiric Chalice lewat Life Leech untuk memberi damage dan control ke musuh sambil memulihkan HP rekan.", "Collects Blood in her Vampiric Chalice based on her Life Leech to inflict damage and controls on enemies while restoring health to allies."],
  ["Harvey", "harvey", "2026-03-04", "Hypogean, Tank",
    "Memilih rekan dengan Attack Rating tertinggi sebagai Beloved dan menanggung sebagian damage yang diterimanya.",
    "Picks the ally with the highest Attack Rating as his Beloved and takes a portion of the damage dealt to them."],
];

/** Kartu profil resmi: [nama, posisi ID, posisi EN, dipakai di (EN apa adanya), urutan upgrade, koleksi (stat)] */
const DEPAN = ["Depan", "Frontline"], BELAKANG = ["Belakang", "Backline"], BEBAS = ["Bebas", "Any"];
const FEE = "Exclusive, Furniture, Engraving";
export const BANGUN = [
  ["Fidella", DEPAN, "Campaign, Treasure Scramble, Nightmare Corridor", FEE, "Wayfinder's Mirror (Attack)"],
  ["Brenna", DEPAN, "Campaign, Treasure Scramble, Cursed Realm", "Engraving, Exclusive, Furniture", "Wayfinder's Mirror (Attack, Insight)"],
  ["Awakened Theowyn", BELAKANG, "Cursed Realm, Treasure Scramble, Campaign", FEE, "Bounty Hunter's Decree (Attack)"],
  ["Oren", BELAKANG, "Campaign, Treasure Scramble", "Furniture, Exclusive, Engraving", "Shadowflow Blade (Attack, Crit Rating)"],
  ["Valeri", BEBAS, "Campaign, Treasure Scramble", "Engraving, Exclusive, Furniture", "Sinner's Rose (Defense, secondary: Insight)"],
  ["Kyno", DEPAN, "Some Treasure Scramble, some Cursed Realm", FEE, "Sinner's Rose (Defense)"],
  ["Athena", DEPAN, "Campaign, some Treasure Scramble, some Cursed Realm", FEE, "Horn of Dominion (Tenacity)"],
  ["Medusa", BELAKANG, "Campaign, PVP, Cursed Realm", FEE, "Shadowflow Blade (Attack)"],
  ["Trix", BEBAS, "Campaign, Treasure Scramble", "Engraving, Exclusive, Furniture", "Shadowflow Blade (Attack, Insight)"],
  ["Awakened Eluard", BELAKANG, "Campaign, some Treasure Scramble, some Cursed Realm", "Furniture, Exclusive, Engraving", "Stormwrath's Lull (Proficiency)"],
  ["Misfortis", DEPAN, "Campaign, Treasure Scramble", "Exclusive = Engraving, Furniture", "Horn of Dominion (Health, Tenacity)"],
  ["Dracula", BELAKANG, "Cursed Realm, Racing Dream", "Engraving = Furniture, Exclusive", "Stormwrath's Lull (Life Leech, Magic Pierce, Attack)"],
];

/** Tier list tiga pemain, 12-13 Des 2026: [nama, akun baru, kompetitif, pemain lama]. */
export const TIER = [
  ["Thalassa", "S", "S", "S"], ["Athena", "S", "S", "S"], ["Hybris", "S", "S", "S"],
  ["Dracula", "S", "A", "S"], ["Kyno", "A", "S", "S"],
  ["Awakened Theowyn", "A", "A", "S"], ["Awakened Eluard", "A", "S", "A"], ["Misfortis", "S", "A", "A"], ["Kafka Hibino", "S", "A", "A"],
  ["Brenna", "A", "A", "A"], ["Severin", "C", "S", "A"], ["Odysseus", "C", "S", "S"], ["Awakened Pippa", "C", "A", "A"],
  ["Medusa", "A", "A", "B"], ["Valeri", "S", "B", "B"], ["Harvey", "B", "A", "B"], ["Judy & Punch", "B", "A", "B"],
  ["Fidella", "B", "B", "B"], ["Icariel", "B", "B", "B"], ["Kikoru Shinomiya", "A", "B", "C"],
  ["Greisman", "C", "B", "C"], ["Oren", "B", "C", "C"], ["Trix", "C", "C", "C"], ["Serennia", "C", "C", "C"],
];

/** Nilai naga dari panduan pemain, 9 Des 2026: [nama, Treasure Scramble, Nightmare Corridor, Cursed Realm], 5 = terbaik. */
export const NAGA = [
  ["Elthara", "5", "5", "5"], ["Thalassa", "5", "5", "5"], ["Kyno", "5", "5", "5"], ["Odysseus", "5", "4", "5"], ["Velufira", "5", "4", "5"],
  ["Lan", "4", "5", "4"], ["Sion", "4", "5", "4"], ["Leviathan", "4", "4", "5"], ["Tavriel", "3", "5", "5"], ["Begris", "–", "5", "5"],
  ["Skylan", "5", "3", "3"], ["Kaelon", "3", "4", "4"], ["Melion", "3", "4", "4"], ["Severin", "3", "3", "5"], ["Brenna", "5", "?", "?"], ["Hildwin", "3", "–", "–"], ["Haelia", "3", "–", "–"],
];

const berkas = new Map(HERO.map((h) => [h[0], h[1]]));
export const potret = (nama) => (berkas.has(nama) ? `/assets/catatan/afk-arena-karakter/${berkas.get(nama)}.webp` : null);
export const barisHero = (l) => HERO.map(([n, , , peran, id, en]) => [n, peran, l === "id" ? id : en]);
export const barisBangun = (l) => BANGUN.map(([n, p, ...sisa]) => [n, p[l === "id" ? 0 : 1], ...sisa]);
