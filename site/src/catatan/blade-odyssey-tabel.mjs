// Tabel Panduan Blade Odyssey. Level, toko, peluang drop, bonus, dan title dari sepuluh infografis resmi di #faq, 29 Des 2026.
// Ikon weapon, fruit, dan aksesori dari Update 6 dan v6.5 dipotong dari infografis itu. Sumbernya ditulis di blade-odyssey.mjs. Nama item, stat, dan ejaannya persis seperti di dalam
// game ("Eletric Essence", "Vulcanic Rune"). Kalimat ditulis dua kali, angkanya sekali: versi Indonesia dibuat oleh lokal().
const t = (id, en) => ({ id, en });
// 15,000 → 15.000 dan 0.5% → 0,5%
export const lokal = (s) => s.replace(/(\d),(?=\d{3})/g, "$1#").replace(/(\d)\.(?=\d{1,2}(?!\d))/g, "$1,").replaceAll("#", ".");
const dua = (data) => ({ id: data.map((r) => r.map((x) => lokal(x.id ?? x))), en: data.map((r) => r.map((x) => x.en ?? x)) });
const slug = (n) => n.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-");
const ikon = { url: (n) => `/assets/catatan/blade-odyssey/${slug(n)}.webp`, kolom: [0] };
// Boss ini belum punya potret di wiki resmi atau gambar dari Discord-nya (dan "Berserker Armor" juga nama aksesori).
const TANPA_POTRET = new Set(["Mimic", "Berserker Armor", "Abyss Dragon", "Leopard Lucci"]);
const potret = { url: (n) => (TANPA_POTRET.has(n) ? null : ikon.url(n)), kolom: [0] };

const beli = (toko) => t(`Beli di ${toko}`, `Sold by the ${toko}`);
const craft = t("Craft di Void Artisan, atau di Store", "Crafted at the Void Artisan, or in the Store");
const belum = t("Belum ditulis developer", "Not stated by the developer");
const kode = (k) => t(`Kode ${k}`, `Code ${k}`);
const pass = (jalur, tier) => t(`Pass The Honored One, jalur ${jalur.id}, tier ${tier}, sudah selesai`, `The Honored One pass, ${jalur.en} track, tier ${tier}, ended`);
const gratis = t("gratis", "free"), premium = t("premium", "premium");
const passLama = t("Dari pass yang sudah selesai, menurut pemain", "From an ended pass, players say");
const vip = t("Gamepass VIP", "VIP gamepass");

export const PULAU = {
  judul: t("Urutan pulau dan level minimalnya", "Every island in order, with its level"),
  ket: t("Dari daftar pulau resmi, 29 Desember. Alchemist di lima pulau menjual potion yang memulihkan 20%, 50%, atau semua darahmu.", "From the official island list, 29 December. The Alchemist on five of them sells potions that restore 20%, 50% or all of your health."),
  kolom: { id: ["Pulau", "Level", "Musuh", "Boss", "Toko dan NPC penting"], en: ["Island", "Level", "Mobs", "Boss", "Shops and key NPCs"] },
  data: dua([
    ["Mushroom Village", "1", "Bandit", "Bandit Chief", "Redeem Codes, Group Reward, Librarian, Merchant"],
    ["Floating Village", "85", "Pirate", "Pirate Captain", t("Fisherman, Chef, Pirate Merchant, Alchemist", "Fisherman, Chef, Pirate Merchant, Alchemist")],
    ["Skull Island", "230", "Caveman", "Magma Demon", t("Spellsmith, Fruit Merchant, Bizarre Merchant, Alchemist", "Spellsmith, Fruit Merchant, Bizarre Merchant, Alchemist")],
    ["Red Valley", "430", "Desert Statue", "Giant Statue", t("Blacksmith, Trait Altar, Bizarre Cowboy, Alchemist", "Blacksmith, Trait Altar, Bizarre Cowboy, Alchemist")],
    ["Snow Peaks", "620", "Ice Knight", "Ice General, Bero", t("Races (roll race), Snow Witch, Alchemist", "Races (race rolls), Snow Witch, Alchemist")],
    ["Shura Island", "620", t("Pemain lain (PvP)", "Other players (PvP)"), "–", "PvP Merchant"],
    ["Sky Island", "750", "Fallen Angel", "Thunder God", t("Arber (dulu Hunter), Charlotte, Alchemist", "Arber (formerly the Hunter), Charlotte, Alchemist")],
    ["Shiganshina District", "850", "Titan", "Colossal Titan", "Weird Girl"],
    ["Ancient Tree", "1,000", "Redmane", "Starscourge Demigod", "Goddess"],
    ["Rush Altar", "1,000", t("Gelombang di Dungeon Tower", "Dungeon Tower waves"), "Boss Rush, Mimic", "Rush Merchant, Dungeon Merchant"],
    ["Shadow Realm", "1,500", "Skull Knight, Abyssal Beast", "Berserker Armor, Abyss Dragon, King of Beasts", "Slot Keeper, Abyss Merchant"],
    ["Neon Oasis", "1,800", "Ghoul", "Rize", "Void Dealer, Void Artisan, Kaneki, The Gambler"],
    ["Elbaf", "2,000", "Gunko", "Leopard Lucci", "Elbaf Merchant"],
  ]),
};

export const BOSS = {
  judul: t("Drop langka dari tiap boss", "Rare drops from every boss"),
  ket: t("Peluang resmi per 29 Desember, dari yang paling langka. Semua boss juga memberi Boss Essence: 100% dari world boss dan biasanya 60% dari yang lain.", "Official odds as of 29 December, rarest first. Every boss also drops Boss Essence: 100% from world bosses and usually 60% from the rest."),
  kolom: { id: ["Boss", "Pulau", "Drop dan peluangnya"], en: ["Boss", "Island", "Drops and odds"] },
  ikon: potret,
  data: dua([
    ["Bandit Chief", "Mushroom Village", "Tornado of Terror 1%, Cursed Energy 10%, Leather Glove 30%, Adventurer Belt 45%"],
    ["Pirate Captain", "Floating Village", "Projection Sorcery 1%, Essence of Rebirth 2%, Elucidator and Dark Repulser 5%, Captain Cloak 10%, Soap Fruit 12%, Ocean Essence 12%, Pirate Coins 20%, Weapon Parts 20%, Pirate Belt 20%"],
    ["Magma Demon", "Skull Island", "Magma Essence 1%, Essence of Rebirth 4%, Magma Sword 7%, Bizarre Arrow 8%, Acey Hat 12%"],
    ["Giant Statue", "Red Valley", "Thermal Fusion 0.5%, Control Devil 1%, Trait Crystal 1%, Haki 8%, Essence of Rebirth 8%, Giant Statue Core 50%, Desert Statue Piece 70%"],
    ["Ice General", "Snow Peaks", "Samurai Triad 0.4%, Admiral Cape 0.5%, Compass 3%, Ice Essence 5%, Essence of Rebirth 8%, Ancient Ice 20%, Snow Tome 20%"],
    ["Bero", "Snow Peaks", "Shadow Monarch Cloak 0.1%, Shadow Monarch Greatsword 0.5%, High Quality Ore 10%, Essence of Rebirth 10%"],
    ["Thunder God", "Sky Island", "Ruination 5%, Thunder God Drums 5%, Eletric Essence 8%, Essence of Rebirth 10%"],
    ["Colossal Titan", "Shiganshina District", "Hardened Titan Shard 8%, Essence of Rebirth 11%, Gas Canister 30%, Maneuver Gear Part 30%"],
    ["Starscourge Demigod", "Ancient Tree", "Gravity Essence 3%, Essence of Rebirth 12%, Meteorite Ore 30%"],
    ["Mimic", "Rush Altar", t("Gilgamesh 5%, Essence of Rebirth ~15%, Demon Horn 60% (lantai 8+), Dungeon Shard ~64%, Mimic Fang ~65% (lantai 3+), Grimoire Page ~66%, Undead Dust ~85%", "Gilgamesh 5%, Essence of Rebirth ~15%, Demon Horn 60% (floor 8+), Dungeon Shard ~64%, Mimic Fang ~65% (floor 3+), Grimoire Page ~66%, Undead Dust ~85%")],
    ["Berserker Armor", "Shadow Realm", "Abyss Soul Fragment 3%, Berserker Armor Shoulder 8%, Essence of Rebirth 14%, Heavy Armor 15%, Hatred Bathed Cloth 25%, Berserker Chains 35%"],
    ["Abyss Dragon", "Shadow Realm", "Shadow Monarch 5%, Monarch Crown 10%, Abyss Soul Fragment 25%, Berserker Armor Shoulder 25%, Abyssal Knowledge 30%, Skull Knight Ring 30%, Trait Crystal 100%, Essence of Rebirth 100%"],
    ["King of Beasts", "Shadow Realm", "King of Beasts Eye 3%, Anti Matter Gem 5%, Nihil Relic 10%, High Quality Ore 40%, Trait Crystal 100%, Essence of Rebirth 100%"],
    ["Rize", "Neon Oasis", t("Dusk, Ash, Murk, Gloom, dan Shade Relic masing-masing 2%, Essence of Rebirth 14%", "Dusk, Ash, Murk, Gloom and Shade Relic 2% each, Essence of Rebirth 14%")],
    ["Leopard Lucci", "Elbaf", "Trait Crystal 1%, Entropy Relic 1%, Pride Mustache 3%, Elbaf History Book 4%, Essence of Rebirth 14%, Secret Service Sigil 20%"],
  ]),
};

export const BAHAN = {
  judul: t("Bahan dari musuh biasa", "Materials from regular mobs"),
  ket: t("Peluang tiap kill, dari daftar resmi 29 Desember. Kamu butuh bahan ini untuk toko di setiap pulau.", "Odds per kill, from the official list of 29 December. The shops on each island ask for these."),
  kolom: { id: ["Musuh", "Pulau", "Bahan dan peluangnya"], en: ["Mob", "Island", "Materials and odds"] },
  data: dua([
    ["Bandit", "Mushroom Village", "Mushroom 20%, Cheese 15%"],
    ["Pirate", "Floating Village", "Pirate Coins 15%, Weapon Parts 15%, Bread 15%, Silver Shell 5%, Blue Gem 1%"],
    ["Caveman", "Skull Island", "Vulcanic Rune 10%, Ancient Talisman 5%"],
    ["Desert Statue", "Red Valley", "Desert Statue Piece 8%"],
    ["Ice Knight", "Snow Peaks", "Ancient Ice 20%, Snow Tome 20%"],
    ["Fallen Angel", "Sky Island", "Angelic Feather 20%, Angelic Earring 15%, Sky Flower 5%"],
    ["Titan", "Shiganshina District", "Gas Canister 20%, Maneuver Gear Part 20%"],
    ["Redmane", "Ancient Tree", "Redmane Plate 40%, Meteorite Ore 16%"],
    ["Skull Knight", "Shadow Realm", "Haunted Skull 30%, Skull Knight Shield 15%, Skull Knight Ring 5%"],
    ["Abyssal Beast", "Shadow Realm", "Abyssal Beast Horn 30%, Abyssal Wings 15%, Abyssal Knowledge 5%"],
    ["Ghoul", "Neon Oasis", "Meteorite Ore 16%, Essence of Rebirth 1%"],
    ["Gunko", "Elbaf", "Elbaf Shard 30%, Divine Warrior Patch 15%, Deep Sea Gem 3%, Essence of Rebirth 1%"],
  ]),
};

const W = "Weapon", M = "Magic", P = "Physical";

export const WEAPON = {
  judul: t("Semua weapon dan cara mendapatkannya", "Every weapon and how to get it"),
  ket: t("Stat adalah yang menaikkan damage-nya. Base damage tiap weapon bisa kamu lihat di Librarian's Index, Mushroom Village. Tanda – berarti stat-nya belum kami temukan.", "The stat is what raises its damage. You can look up the base damage of each weapon in the Librarian's Index in Mushroom Village. A – means we have not found the stat."),
  kolom: { id: ["Weapon", "Stat", "Cara mendapatkan"], en: ["Weapon", "Stat", "How to get it"] },
  ikon,
  data: dua([
    ["Dull Blade", W, t("Merchant, 600 Gold", "Merchant, 600 Gold")],
    ["Shadow Daggers", W, t("Merchant, 1,200 Gold", "Merchant, 1,200 Gold")],
    ["Wooden Bow", W, t("Merchant, 2,000 Gold", "Merchant, 2,000 Gold")],
    ["Katana", W, t("Merchant, 3,500 Gold", "Merchant, 3,500 Gold")],
    ["Elucidator and Dark Repulser", W, "Pirate Captain (5%)"],
    ["Magma Sword", W, "Magma Demon (7%)"],
    ["Moonlight Sword", M, beli("Snow Witch")],
    ["Steel Balls", W, beli("Bizarre Cowboy")],
    ["Maneuver Gear", W, beli("Weird Girl")],
    ["Rukia", W, "Golden Store"],
    ["Soul Scythe", W, "Golden Store"],
    ["Atomic", W, "Golden Store"],
    ["Shadow Monarch Greatsword", W, "Bero (0.5%)"],
    ["Starscourge Swords", W, beli("Goddess")],
    ["Divine Reaper", W, vip],
    ["Anti Magic", W, t("Boss Rush (0.25% sampai 2%)", "Boss Rush (0.25% to 2%)")],
    ["Elven Mage", "–", beli("Dungeon Merchant")],
    ["Heroic Warrior", "–", beli("Dungeon Merchant")],
    ["Gilgamesh", "–", t("Mimic di Dungeon Tower (5%)", "Mimic in the Dungeon Tower (5%)")],
    ["Dragonslayer", "–", beli("Abyss Merchant")],
    ["Lightsaber", W, t("Di atas batu di belakang Floating Village, 25 Boss Essence", "On a rock behind Floating Village, 25 Boss Essence")],
    ["Alter Saber", W, passLama],
    ["Great Sage", W, t("Aura Chest, sudah tidak tersedia", "Aura Chest, no longer available")],
    ["Void Hunter", W, craft],
    ["Severed Fate", "–", craft],
    ["Deep Sea Visitor", "–", craft],
    ["Eternal Verse", "–", craft],
    ["Rytha", W, beli("Elbaf Merchant")],
    ["Ragnir", W, beli("Elbaf Merchant")],
    ["Starsong Phantom", W, t("Netherwing Pass, jalur premium, level 50", "Netherwing Pass, premium track, level 50")],
    ["Goddess of Death", W, t("Netherwing Chest (1.5%), pasti dalam 300 key", "Netherwing Chest (1.5%), guaranteed within 300 keys")],
  ]),
};

export const POWER = {
  judul: t("Semua power dan cara mendapatkannya", "Every power and how to get it"),
  ket: t("Semua pemain mulai dengan Fists. Tanda – berarti developer belum menulis stat-nya.", "Everyone starts with Fists. A – means the developer has not listed the stat."),
  kolom: { id: ["Power", "Stat", "Cara mendapatkan"], en: ["Power", "Stat", "How to get it"] },
  ikon,
  data: dua([
    ["Cursed Energy", P, "Bandit Chief (10%)"],
    ["Tornado of Terror", "–", "Bandit Chief (1%)"],
    ["Projection Sorcery", "–", "Pirate Captain (1%)"],
    ["Za Warudo", P, beli("Bizarre Merchant")],
    ["Haki", P, "Giant Statue (8%)"],
    ["Control Devil", "–", "Giant Statue (1%)"],
    ["Thermal Fusion", M, "Giant Statue (0.5%)"],
    ["Compass", P, "Ice General (3%)"],
    ["Ruination", P, "Thunder God (5%)"],
    ["King of Curses", P, pass(gratis, 50)],
    ["The Honored One", M, pass(premium, 50)],
    ["Star Rage", M, "Infinity Chest (0.05%)"],
    ["Stellar Grace", M, t("Rush Merchant, 1,000 Rush Coin", "Rush Merchant, 1,000 Rush Coins")],
    ["Shadow Monarch", M, "Abyss Dragon (5%)"],
    ["Flame Alchemist", "–", beli("Abyss Merchant")],
    ["Bomb Devil", "–", belum],
    ["Moon Fox", P, t("Netherwing Pass, jalur gratis, level 50", "Netherwing Pass, free track, level 50")],
  ]),
};

export const FRUIT = {
  judul: t("Semua fruit dan cara mendapatkannya", "Every fruit and how to get it"),
  ket: t("Ada delapan fruit sejak v6.5, dan semuanya tidak bisa di-trade. Makan fruit lain akan mengganti fruit yang kamu pakai.", "There are eight fruits since v6.5, and none of them can be traded. Eating another fruit replaces the one you have."),
  kolom: { id: ["Fruit", "Stat", "Cara mendapatkan"], en: ["Fruit", "Stat", "How to get it"] },
  ikon,
  data: dua([
    ["Soap Fruit", M, "Pirate Captain (12%)"],
    ["Light Fruit", M, beli("Fruit Merchant")],
    ["Flame Fruit", P, beli("Fruit Merchant")],
    ["Ice Fruit", M, beli("Fruit Merchant")],
    ["Lightning Fruit", M, beli("Arber")],
    ["Titan Fruit", "Vitality", beli("Weird Girl")],
    ["Dragon Fruit", "–", t("Craft di Arber, Sky Island: King of Beasts Eye dan 2,000,000 Gold", "Crafted by Arber on Sky Island: King of Beasts Eye and 2,000,000 Gold")],
    ["Soul Fruit", belum, t("Selesaikan questline Charlotte's Tea Party. Sesudah itu juga dijual di Charlotte's Shop: 6,000,000 Gold", "Finish the Charlotte's Tea Party questline. After that it is also sold at Charlotte's Shop: 6,000,000 Gold")],
  ]),
};

export const RESEP = {
  judul: t("Harga dan bahan di tiap toko", "Shop prices and materials"),
  ket: t("Dari wiki resmi saat gamenya rilis, 24 Oktober. Sejak itu developer hanya mengumumkan perubahan harga di Dungeon Merchant, tapi cek lagi di tokonya sebelum farming.", "From the official wiki at release, 24 October. Since then the developer has only announced price changes for the Dungeon Merchant, but check the shop before you farm."),
  kolom: { id: ["Item", "Toko", "Gold", "Bahan"], en: ["Item", "Shop", "Gold", "Materials"] },
  ikon,
  data: dua([
    ["Ship Remains", "Pirate Merchant", "3,500", "10 Pirate Coins, 10 Silver Shell, 25 Weapon Parts, 1 Blue Gem, 1 Ocean Essence"],
    ["Pirate Hat", "Pirate Merchant", "5,000", "15 Pirate Coins, 15 Silver Shell, 35 Weapon Parts, 2 Blue Gem, 2 Ocean Essence"],
    ["Straw Hat", "Pirate Merchant", "8,000", "20 Pirate Coins, 25 Silver Shell, 4 Blue Gem, 6 Ocean Essence"],
    ["Light Fruit", "Fruit Merchant", "15,000", "25 Boss Essence, 5 Ocean Essence, 3 Blue Gem"],
    ["Flame Fruit", "Fruit Merchant", "30,000", "30 Boss Essence, 1 Magma Essence, 20 Vulcanic Rune, 15 Ancient Talisman"],
    ["Ice Fruit", "Fruit Merchant", "56,000", "30 Boss Essence, 1 Ice Essence, 25 Ancient Ice, 25 Snow Tome"],
    ["Za Warudo", "Bizarre Merchant", "34,000", "25 Boss Essence, 2 Bizarre Arrow"],
    ["Cowboy Cape", "Bizarre Cowboy", "22,000", "10 Boss Essence, 35 Desert Statue Piece"],
    ["Cowboy Hat", "Bizarre Cowboy", "30,000", "15 Boss Essence, 45 Desert Statue Piece"],
    ["Steel Balls", "Bizarre Cowboy", "54,000", "25 Boss Essence, 1 Bizarre Arrow, 10 Giant Statue Core, 60 Desert Statue Piece"],
    ["Snow Witch Hat", "Snow Witch", "30,000", "10 Boss Essence, 1 Ice Essence, 20 Ancient Ice, 15 Snow Tome"],
    ["Mage Staff", "Snow Witch", "40,000", "20 Boss Essence, 30 Snow Tome, 1 Essence of Rebirth"],
    ["Moonlight Sword", "Snow Witch", "55,000", "30 Boss Essence, 1 Ice Essence, 30 Ancient Ice, 30 Snow Tome"],
    ["Lightning Fruit", "Arber", "180,000", "30 Boss Essence, 3 Eletric Essence, 15 Angelic Earring, 30 Angelic Feather"],
    ["Maneuver Gear", "Weird Girl", "70,000", t("15 Boss Essence, 20 Maneuver Gear Part, 12 Gas Canister, 1 High Quality Ore, 1 Maneuver Gear Blueprint (40,000 Gold di toko yang sama)", "15 Boss Essence, 20 Maneuver Gear Part, 12 Gas Canister, 1 High Quality Ore, 1 Maneuver Gear Blueprint (40,000 Gold at the same shop)")],
    ["Titan Fruit", "Weird Girl", "120,000", "30 Boss Essence, 1 Hardened Titan Shard, 10 Gas Canister"],
    ["Starscourge Swords", "Goddess", "450,000", "30 Boss Essence, 1 Gravity Essence, 20 Meteorite Ore, 40 Redmane Plate, 2 High Quality Ore"],
    ["Gold Crown", "Golden Store", "50,000", "6 Golden Bar"],
    ["Rukia", "Golden Store", "90,000", "12 Golden Bar"],
    ["Soul Scythe", "Golden Store", "150,000", "25 Golden Bar, 1 Golden Ticket"],
    ["Atomic", "Golden Store", "250,000", "50 Golden Bar, 2 Golden Ticket"],
  ]),
};

const dm = beli("Dungeon Merchant"), em = beli("Elbaf Merchant"), pvp = t("PvP Merchant, dengan Adventure Tag", "PvP Merchant, for Adventure Tags");
export const AKSESORI = {
  judul: t("Semua aksesori, bonus, dan cara mendapatkannya", "Every accessory, its bonus and how to get it"),
  ket: t("Bonus dari daftar resmi 29 Desember. Slot Keeper di Shadow Realm bisa membuka sampai 3 aksesori sekaligus.", "Bonuses from the official list of 29 December. The Slot Keeper in the Shadow Realm lets you wear up to 3 accessories at once."),
  kolom: { id: ["Aksesori", "Bonus", "Cara mendapatkan"], en: ["Accessory", "Bonus", "How to get it"] },
  ikon,
  data: dua([
    ["Adventurer Belt", "+5% Health", "Bandit Chief (45%)"],
    ["Leather Glove", "+2% Weapon Damage", "Bandit Chief (30%)"],
    ["Pirate Belt", "+5% Weapon Damage", "Pirate Captain (20%)"],
    ["Captain Cloak", "+5% XP", "Pirate Captain (10%)"],
    ["Ship Remains", "+20% Health", beli("Pirate Merchant")],
    ["Pirate Hat", "+5% Physical Damage", beli("Pirate Merchant")],
    ["Straw Hat", "+15% Fruit Damage", beli("Pirate Merchant")],
    ["Acey Hat", "+15% Fire Damage", "Magma Demon (12%)"],
    ["Cowboy Cape", "+7% XP", beli("Bizarre Cowboy")],
    ["Cowboy Hat", "+20% Weapon Damage, +10% Movement Speed, -10% Health", beli("Bizarre Cowboy")],
    ["Snow Witch Hat", "+15% Magic Damage, +10% Ice Damage", beli("Snow Witch")],
    ["Mage Staff", "+35% Magic Damage", beli("Snow Witch")],
    ["Admiral Cape", "+20% Health, +15% Fruit Damage", "Ice General (0.5%)"],
    ["Samurai Triad", "+18% Weapon Damage, +10% Health", "Ice General (0.4%)"],
    ["Shadow Monarch Cloak", "+25% Weapon Damage, -10% Health", "Bero (0.1%)"],
    ["Thunder God Drums", "+40% Movement Speed, +30% Eletric Damage, +10% Fruit Damage", "Thunder God (5%)"],
    ["Gold Crown", "+50% Movement Speed, +10% Gold", "Golden Store"],
    ["Divine Wheel", "+20% Physical Damage, +10% Health", pass(gratis, 10)],
    ["Honored Blindfold", "+20% Magic Damage, +10% Health", pass(gratis, 30)],
    ["Potara Fusion Earrings", "+5% Weapon Damage, +5% Gold", vip],
    ["Anti Magic Cloak", "+20% Movement Speed, +4% XP", kode("ANTIMAGIC")],
    ["Petal Crown", "+1% Health Regen/s", kode("JOURNEY")],
    ["Hero's Cape", "+40% Sword Damage, +20% Health", dm],
    ["Elvish Earrings", "+30% All Damage, -20% Cooldown Reduction", dm],
    ["Elvish Scarf", "+10% Cooldown Reduction", dm],
    ["Elvish Plushie", "+50% Elven Mage Damage", dm],
    ["Dwarf Helmet", "+50% Damage at Low Health", dm],
    ["High IQ Glasses", "+40% Damage at Full Health", dm],
    ["Sun God Helmet", "+15% Weapon Damage, +10% Health", em],
    ["Sun God Cape", "+20% Movement Speed, +15% Fruit Damage", em],
    ["Giant Cape", "+40% Ragnir Damage, +10% Health, -5% Movement Speed", em],
    ["Pride Mustache", "+40% Rytha Damage, +10% Fire Damage", "Leopard Lucci (3%)"],
    ["Elbaf Waist", "+10% Weapon Damage, +5% Health", pvp],
    ["Pirate Shirt", "+5% Physical Damage, +8% Gold", pvp],
    ["Yellow Stripe", "+20% Movement Speed", pvp],
    ["Netherwing Butterfly", "+40% Goddess of Death Damage, +15% Health", "Netherwing Chest (2%)"],
    ["Moonlit Fox Coat", "+40% Moon Fox Damage, +10% Physical Damage", t("Netherwing Pass, jalur premium, level 30", "Netherwing Pass, premium track, level 30")],
    ["Starsong Skirt", "+40% Starsong Phantom Damage, +8% Weapon Damage", "Netherwing Pass"],
    ["Christmas Hat", "+15% Ice Damage, +15% Movement Speed, +8% Gold", kode("Christmas 2026")],
    ["Kaneki Mask", t("+8% Physical Damage, +5% Health, dan Hunger: life steal yang menjadi tiga kali lipat saat darahmu sedikit", "+8% Physical Damage, +5% Health, plus Hunger: life steal that triples at low HP"), "Rift Relic, Wraith Relic"],
    ["Centipede Kagune", t("+8% Weapon Damage, +5% Movement Speed, dan Kagune Lash yang menyerang musuh di dekatmu", "+8% Weapon Damage, +5% Movement Speed, plus Kagune Lash, which strikes nearby enemies"), "Eclipse Relic, Abyss Relic"],
  ]),
};

export const EFEK = {
  judul: t("Aksesori dengan efek khusus", "Accessories with special effects"),
  ket: t("Tujuh aksesori dari Update 4 ini tidak menambah stat, tapi mengubah cara bertarung.", "These seven accessories from Update 4 add no stats, but they change how you fight."),
  kolom: { id: ["Aksesori", "Efek", "Cara mendapatkan"], en: ["Accessory", "Effect", "How to get it"] },
  ikon,
  data: dua([
    ["Berserker Armor", t("Makin sedikit darahmu, makin keras dan cepat seranganmu. Sekali per pertarungan, pukulan mematikan menyisakan 1 HP dan memberi Berserk selama 3 detik.", "The lower your health, the harder and faster you strike. Once per fight, a killing blow leaves you at 1 HP and sends you into a 3s Berserk."), beli("Abyss Merchant")],
    ["Demon Horns", t("Tiap pukulan memberi tanda Terror. Setelah 5 tanda, musuh ketakutan selama 1.5 detik dan menerima damage lebih besar.", "Each hit leaves a Terror mark. At 5 marks the enemy is struck with fear for 1.5s and takes more damage."), beli("Abyss Merchant")],
    ["Monarch Crown", t("Boss yang kamu kalahkan memunculkan prajurit bayangan selama 20 detik, paling banyak 3 sekaligus.", "Slaying a boss raises a shadow soldier that fights beside you for 20s, up to 3 at once."), "Abyss Dragon (10%)"],
    ["Rimuru's Sheath", t("Selama bertarung, bilah air menebas semua musuh dalam jarak 14 stud tiap 1.5 detik.", "While you fight, water blades cut every enemy within 14 studs of you every 1.5s."), belum],
    ["Rimuru Mask", t("Tiap kill menambah damage 1%, sampai 20 kali, dan hilang saat kamu mati. Boss dihitung 5 kill.", "Every kill gives +1% damage, stacking up to 20 times until you die. Bosses count as 5 kills."), belum],
    ["Saber Mask", t("Serangan biasa ke-5 mengeluarkan gelombang pedang, dan tiap kill memotong cooldown semua skill 1 detik.", "Every 5th basic attack sends out a free sword wave, and every kill takes 1s off all your skill cooldowns."), passLama],
    ["Bomb Head", t("Musuh yang mati bisa meledak, melukai musuh di dekatnya, lalu menular. Pukulan berat juga meledakkanmu.", "Slain enemies may explode and hurt the ones nearby, and those can explode too. A heavy hit sets you off as well."), belum],
  ]),
};

const terbang = t("bisa terbang", "can fly");
const bonus = (s, x) => t(`${s}, ${x.id}`, `${s}, ${x.en}`);
export const RACE = {
  judul: t("Semua race, peluang roll, dan bonusnya", "Every race, its roll chance and bonuses"),
  ket: t("Roll memakai 1 Essence of Rebirth di Snow Peaks. Bonus dari daftar resmi 29 Desember, peluang dari wiki resmi saat rilis.", "A roll costs 1 Essence of Rebirth on Snow Peaks. Bonuses come from the official list of 29 December, odds from the official wiki at release."),
  kolom: { id: ["Race", "Peluang", "Bonus"], en: ["Race", "Chance", "Bonuses"] },
  data: dua([
    ["Ghoul", t("Lewat quest", "From a quest"), t("+15% Physical Damage, +10% Life Steal, -10% Health, bangkit dengan 10% HP sekali tiap 10 menit", "+15% Physical Damage, +10% Life Steal, -10% Health, revive at 10% HP once every 10 minutes")],
    ["Gambler", t("Lewat quest", "From a quest"), t("+15% Health, +15% Crit Chance, 10% peluang skill keluar dua kali", "+15% Health, +15% Crit Chance, 10% chance to cast a skill twice")],
    ["Angel", "0.49%", bonus("+30% Magic Damage, +20% Fruit Damage, +28% Health", terbang)],
    ["Demon", "0.79%", bonus("+20% Physical Damage, +20% Fire Damage, +30% Health", terbang)],
    ["Draconic", "1.57%", bonus("+25% Weapon Damage, +25% Fire Damage, +25% Health", terbang)],
    ["Fairy", "1.96%", bonus("+25% Magic Damage", terbang)],
    ["Giant", "3.14%", "+42% Health, +50% Size"],
    ["Cyborg", "4.91%", bonus("+10% Weapon Damage", terbang)],
    ["Dwarf", "5.89%", "+8% Gold, -25% Size"],
    ["Emberkin", "6.87%", "+8% Fire Damage"],
    ["Iceborn", "6.87%", "+8% Ice Damage"],
    ["Vampire", "7.85%", bonus("+6% Life Steal", terbang)],
    ["Mink", "9.42%", "+8% Health, +5% Movement Speed"],
    ["Tiefling", "10.6%", "+20% Movement Speed"],
    ["Undead", "12.17%", "+500 Health, +2% Life Steal"],
    ["Elf", "13.35%", "+20% Magic Damage"],
    ["Fisherman", "14.13%", t("+10% Fruit Damage, bisa berenang", "+10% Fruit Damage, can swim")],
    ["Human", t("Race awal", "Starter race"), "+2% Movement Speed"],
  ]),
};

export const TITLE = {
  judul: t("Semua title dan syaratnya", "Every title and how to unlock it"),
  ket: t("Dari daftar resmi 29 Desember. The Mountain memberi bonus Health terbesar dan tidak butuh pass.", "From the official list of 29 December. The Mountain has the biggest Health bonus and needs no pass."),
  kolom: { id: ["Title", "Bonus", "Syarat"], en: ["Title", "Bonus", "How to unlock"] },
  data: dua([
    ["The Mountain", "+50% Health", t("Terima total 180,000 damage", "Take 180,000 damage in total")],
    ["Lord of Creatures", "+25% Boss Damage, +10% All Damage, +20% Health", t("Kalahkan King of Beasts untuk pertama kali", "Defeat the King of Beasts for the first time")],
    ["The Strongest", "+5% Health, Magic, Physical, Weapon Damage", t("Hasilkan 1.2 juta damage", "Deal 1.2 million damage")],
    ["Rich", "+10% Gold", t("Kumpulkan 1,000,000 Gold", "Accumulate 1,000,000 Gold")],
    ["Winged", "+100% Fly Ability", t("Terbang sangat tinggi", "Fly really high in the sky")],
    ["Dungeon Crawler", "+20% Dungeon Weapon Damage, +10% Dungeon Weapon Cooldown", t("Selesaikan wave 50 (lantai 5) di Dungeon", "Clear wave 50 (floor 5) of the Dungeon")],
    ["Shadow", "+30% Movement Speed, +20% Health", t("Kalahkan Bero 50 kali", "Defeat Bero 50 times")],
    ["Devil", "+40% Fire Damage, +30% Health", t("Kalahkan 500 Fallen Angel", "Defeat 500 Fallen Angels")],
    ["Sorcerer", "+15% Magic Damage", t("Dapatkan Mage Staff", "Get the Mage Staff")],
    ["Pirate", "+15% Weapon Damage, +15% Fruit Damage", t("Dapatkan Straw Hat", "Get the Straw Hat")],
    ["Cute", "+40% Movement Speed, +25% Health", t("Terima Rose dari pemain lain lewat trade", "Receive a Rose from another player in a trade")],
    ["Group Member", "+5% Health", t("Masuk grup TaleSun Studios, lalu ambil hadiahnya", "Join the TaleSun Studios group and claim the reward")],
    ["The Reaper", "+10% Damage vs Players, +15% Heal on Player Defeat", t("Kalahkan 100 pemain di Shura Island. Hanya kemenangan yang memberi Adventure Tag yang dihitung", "Defeat 100 players on Shura Island. Only defeats that earn an Adventure Tag count")],
    ["Final Encore", "+35% Starsong Phantom Damage, +5% Crit Chance", t("Netherwing Pass, jalur gratis, level 40", "Netherwing Pass, free track, level 40")],
    ["Thousand Lanterns", "+35% Moon Fox Damage, +3% Damage Reduction", t("Netherwing Pass, jalur premium, level 20", "Netherwing Pass, premium track, level 20")],
    ["Last Butterfly", "+40% Goddess of Death Damage, +4% Life Steal", "Netherwing Chest (2.5%)"],
    ["VIP", "+10% Gold, +8% XP", vip],
    ["Tester", "+10% Health", t("Untuk penguji beta", "For beta testers")],
    ["King of Knights", "+35% Alter Saber Damage", t("Aura Pass, jalur gratis (berakhir 24 Desember)", "Aura Pass, free track (ended 24 December)")],
    ["Aura Farmer", "+8% Damage Reduction", t("Aura Pass, jalur premium (berakhir 24 Desember)", "Aura Pass, premium track (ended 24 December)")],
    ["Demon Lord", "+40% Great Sage Damage, +5% Life Steal", t("Aura Chest, langka", "Aura Chest, rare drop")],
    ["The Honored One", "+10% Magic Damage, +10% Health", "Pass The Honored One"],
    ["King of Curses", "+10% Physical Damage, +10% Health", "Pass The Honored One"],
    ["Void", "+15% Magic Damage, +12% Health", "Infinity Chest (2.5%)"],
    ["The Eternal One", "+10% Health, +5% Magic, Physical, Weapon Damage", t("Peringkat 1 Time Played", "Rank 1 in Time Played")],
    ["The Calamity", "+10% Magic, Physical, Weapon Damage, +5% Health", t("Peringkat 1 Mobs Defeated", "Rank 1 in Mobs Defeated")],
    ["Richest Alive", "+15% Gold, +15% Health", t("Peringkat 1 Gold", "Rank 1 in Gold")],
  ]),
};

export const RELIC = {
  judul: t("Isi tiap Void Relic dan penaltinya", "What each Void Relic holds, and its penalty"),
  ket: t("Peluang untuk relic Tier I, dari daftar resmi 29 Desember. Harganya 8 Void Trace untuk Common, 20 untuk Uncommon, dan 45 untuk Rare.", "Odds are for Tier I relics, from the official list of 29 December. They cost 8 Void Traces for Common, 20 for Uncommon and 45 for Rare."),
  kolom: { id: ["Relic", "Rarity", "Penalti", "Paling langka (2%)", "Isi lain yang layak dikejar"], en: ["Relic", "Rarity", "Penalty", "Rarest item (2%)", "Other drops worth having"] },
  data: dua([
    ["Dusk", "Common", "-5% Health", "Luck Token", "Blue Gem, Boss Essence 11%"],
    ["Ash", "Common", "-5% Physical Damage", "Void Metal", "Magma Essence, Meteorite Ore 11%"],
    ["Murk", "Common", "-5% Movement Speed", "Alien Cube", "Ocean Essence, Bizarre Arrow 11%"],
    ["Gloom", "Common", "-5% Magic Damage", "Trait Crystal", "Ice Essence, Gravity Essence 11%"],
    ["Shade", "Common", "-5% Weapon Damage", "Void Potion", "Eletric Essence, High Quality Ore 11%"],
    ["Rift", "Uncommon", "-10% Health", "Purple Leather", "Kaneki Mask, Trait Crystal, Gravity Essence 7.3%"],
    ["Eclipse", "Uncommon", "-10% Physical Damage", "Weapon Instructions", "Centipede Kagune, Mimic Fang, Dungeon Shard 7.3%"],
    ["Abyss", "Uncommon", "-10% Magic Damage", "Sharp Metal", "Centipede Kagune, Abyssal Wings, Abyssal Knowledge 7.3%"],
    ["Wraith", "Uncommon", "-10% Weapon Damage", "Spell Instructions", "Kaneki Mask, Berserker Chains, Skull Knight Ring 7.3%"],
    ["Oblivion", "Rare", "-15% Health, -10% Physical Damage", "Mending Rune", t("Emote Chains of Control 5%, Trait Crystal, Abyss Soul Fragment 11%", "Chains of Control emote 5%, Trait Crystal, Abyss Soul Fragment 11%")],
    ["Nihil", "Rare", "-15% Magic Damage, -10% Health", "Void Scroll", t("Emote Brand of Sacrifice 5%, Demon Horn, Berserker Armor Shoulder 11%", "Brand of Sacrifice emote 5%, Demon Horn, Berserker Armor Shoulder 11%")],
    ["Singularity", "Rare", "-15% Weapon Damage, -10% Movement Speed", "Void Staff", t("Emote Silent Frost 5%, Demon Horn, Abyss Soul Fragment 11%, Trait Crystal 24%", "Silent Frost emote 5%, Demon Horn, Abyss Soul Fragment 11%, Trait Crystal 24%")],
    ["Entropy", "Rare", "-15% Movement Speed, -10% Physical Damage", "Anti Matter Gem", t("Emote Terrible Tornado 5%, Trait Crystal, Heavy Armor 11%", "Terrible Tornado emote 5%, Trait Crystal, Heavy Armor 11%")],
  ]),
};

const kumpul = (n, x) => [`kumpulkan ${n} ${x}`, `collect ${n} ${x}`];
const kalah = (a, boss, b) => [`kalahkan ${a}, ${boss}, lalu ${b}`, `defeat ${a}, the ${boss}, then ${b}`];
const sampai = (n) => [`capai level ${n}`, `reach level ${n}`];
const jalur = (...x) => { const s = x.map((a) => a[0]).join("; "), e = x.map((a) => a[1]).join("; "), k = (y) => y[0].toUpperCase() + y.slice(1); return t(k(s), k(e)); };
export const HERO = {
  judul: t("Hero's Path: urutan misi utama", "The Hero's Path: main quests in order"),
  ket: t("Ada 39 misi dari level 1 sampai 1.500, dengan total hadiah 1.788.390 Gold. Datanya dari wiki resmi saat gamenya rilis.", "39 quests take you from level 1 to 1,500 and pay 1,788,390 Gold in total. The data is from the official wiki at release."),
  kolom: { id: ["Pulau", "Misi"], en: ["Island", "Quests"] },
  data: dua([
    ["Mushroom Village", jalur(kumpul(10, "Mushroom"), kalah("10 Bandit", "Bandit Chief", "200 Bandit"), sampai("85"))],
    ["Floating Village", jalur(["tangkap 5 ikan", "catch 5 fish"], kalah("20 Pirate", "Pirate Captain", "200 Pirate"), sampai("230"))],
    ["Skull Island", jalur(kumpul(5, "Spicy Fruit"), kalah("20 Caveman", "Magma Demon", "200 Caveman"), sampai("430"))],
    ["Red Valley", jalur(kumpul(10, "Desert Spices"), kalah("20 Desert Statue", "Giant Statue", "200 Desert Statue"), sampai("620"))],
    ["Snow Peaks", jalur(kumpul(10, "Frozen Flower"), kumpul(5, "Ancient Ice"), kalah("20 Ice Knight", "Ice General", "200 Ice Knight"), sampai("750"))],
    ["Sky Island", jalur(kalah("15 Fallen Angel", "Thunder God", "200 Fallen Angel"), sampai("850"))],
    ["Shiganshina District", jalur(kalah("15 Titan", "Colossal Titan", "200 Titan"), sampai("1,000"))],
    ["Ancient Tree", jalur(["kalahkan 10 Bero, Starscourge Demigod, lalu 200 Redmane", "defeat 10 Bero, the Starscourge Demigod, then 200 Redmane"], sampai("1,300"), sampai("1,500"))],
  ]),
};

// Tier list staf (26 Des, sebelum v6.5). Kolom terakhir diambil dari tabel WEAPON, POWER, dan FRUIT di atas.
const TIER_ISI = [
  ["S", [["Goddess of Death", "16.6M+"], ["Great Sage", "16.56M"], ["Anti Magic", "13.97M"], ["Starsong Phantom", "11.95M"], ["Rytha", "10.27M"], ["Stellar Grace", "10.25M"], ["Eternal Verse", "10.14M"]]],
  ["A", [["Moon Fox", "9.88M"], ["Ragnir", "9.22M"], ["Elven Mage", "9.08M"], ["King of Curses", "9.04M"], ["Void Hunter", "8.50M"], ["Severed Fate", "8.25M"], ["Deep Sea Visitor", "8.18M"], ["The Honored One", "8.15M"]]],
  ["B", [["Alter Saber", "7.16M"], ["Star Rage", "6.90M"], ["Soul Scythe", "6.61M"], ["Bomb Devil", "6.58M"], ["Flame Alchemist", "6.44M"], ["Shadow Monarch", "5.89M"], ["Gilgamesh", "5.75M"], ["Lightning Fruit", "5.69M"], ["Atomic", "5.52M"], ["Magma Sword", "5.38M"]]],
  ["C", [["Divine Reaper", "4.89M"], ["Dragonslayer", "4.83M"], ["Lightsaber", "4.65M"], ["Shadow Monarch Greatsword", "4.37M"], ["Starscourge Swords", "4.27M"], ["Moonlight Sword", "3.83M"], ["Rukia", "3.82M"], ["Flame Fruit", "3.80M"], ["Ruination", "3.78M"], ["Heroic Warrior", "3.67M"], ["Steel Balls", "3.46M"], ["Titan Fruit", "3.40M"], ["Haki", "3.10M"], ["Ice Fruit", "3.05M"]]],
  ["D", [["Za Warudo", "2.80M"], ["Tornado of Terror", "2.66M"], ["Maneuver Gear", "2.61M"], ["Light Fruit", "2.41M"], ["Control Devil", "2.14M"], ["Elucidator and Dark Repulser", "2.02M"], ["Projection Sorcery", "2.01M"], ["Compass", "1.96M"], ["Soap Fruit", "1.91M"], ["Cursed Energy", "1.54M"]]],
  ["F", [["Wooden Bow", "1.46M"], ["Dull Blade", "1.43M"], ["Thermal Fusion", "1.42M"], ["Katana", "1.03M"], ["Shadow Daggers", "0.85M"]]],
];
const caraDapat = (nama, l) => [WEAPON, POWER, FRUIT].flatMap((x) => x.data[l]).find((r) => r[0] === nama)?.[2] ?? "–";
const barisTier = (l) => TIER_ISI.flatMap(([huruf, isi]) => isi.map(([nama, damage]) => [nama, huruf, l === "id" ? lokal(damage) : damage, caraDapat(nama, l)]));
export const TIER = {
  judul: t("Tier list weapon, power, dan fruit dari staf", "The staff tier list of weapons, powers and fruits"),
  ket: t("Total damage ke dummy dalam 30 detik, dibulatkan. Diukur staf pada 26 Desember, sebelum v6.5, dengan build maksimal, 5 bintang, dan tanpa trait. Sesudah v6.5, Goddess of Death mencapai 19,34M menurut seorang admin.", "Total damage to the dummy in 30 seconds, rounded. Measured by the staff on 26 December, before v6.5, with max builds, 5 stars and no traits. After v6.5, Goddess of Death reached 19.34M according to an admin."),
  kolom: { id: ["Nama", "Tier", "Damage", "Cara mendapat"], en: ["Name", "Tier", "Damage", "How to get it"] },
  ikon,
  data: { id: barisTier("id"), en: barisTier("en") },
};
