// Tabel Panduan Pet Simulator 99. Sumbernya ditulis di pet-simulator-99.mjs. Nama pet, mode, dan tempatnya persis seperti di
// catatan update resmi. Kalimat ditulis dua kali, angkanya sekali: versi Indonesia dibuat oleh lokal().
import { lokal } from "./blade-odyssey-tabel.mjs";

const t = (id, en) => ({ id, en });
const dua = (data) => ({ id: data.map((r) => r.map((x) => lokal(x.id ?? x))), en: data.map((r) => r.map((x) => x.en ?? x)) });
const slug = (n) => n.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-");
// Di game, ikon versi Huge, Titanic, dan Gargantuan dari satu pet tidak sama, jadi nama berkasnya memakai nama lengkap.
export const urlPet = (n) => `/assets/catatan/pet-simulator-99-pet/${slug(n)}.webp`;
const ikon = { url: urlPet, kolom: [0] };

const telur = t("Roll di Christmas RNG Egg, atau dari Mega Chest", "Roll the Christmas RNG Egg, or the Mega Chest");

export const EVENT = {
  judul: t("Pet terbatas di event Natal dan cara mendapatnya", "Limited Christmas pets and how to get them"),
  ket: t(
    "Dari catatan Update 106 dan 107. Peluangnya adalah peluang dasar, sebelum bonus Luck. Pet hasil roll di tabel ini punya nomor seri.",
    "From the notes of Updates 106 and 107. Odds are base odds, before any Luck bonus. The rolled pets in this table come with a serial number.",
  ),
  kolom: { id: ["Pet", "Cara mendapat", "Peluang atau syarat"], en: ["Pet", "How to get it", "Odds or requirement"] },
  ikon,
  data: dua([
    ["Gargantuan Wonderland Mammoth", t("Christmas RNG Egg, RNG League, dan RNG Leaderboards", "Christmas RNG Egg, RNG League and RNG Leaderboards"), t("1 banding 200,000,000,000 setelah dibuka di Upgrade Tree", "1 in 200,000,000,000 once unlocked on the Upgrade Tree")],
    ["Titanic Arcane Miracle Cat", t("Roll di Christmas RNG Egg", "Roll the Christmas RNG Egg"), t("1 banding 60,000,000,000", "1 in 60,000,000,000")],
    ["Titanic Nice Cat", "RNG Leaderboards", t("Peringkat 4-1,003", "Ranks 4-1,003")],
    ["Titanic Candycane", "RNG League", t("Peringkat 2-100", "Ranks 2-100")],
    ["Huge Gumdrop Penguin", telur, t("1 banding 725,000,000", "1 in 725,000,000")],
    ["Huge Wishful Pegasus", telur, t("1 banding 1,250,000,000", "1 in 1,250,000,000")],
    ["Huge Enchanted Stag", telur, t("1 banding 2,250,000,000", "1 in 2,250,000,000")],
    ["Huge Baker Crocodile", "Santa's Sleigh", t("1 pemain di tiap server, tiap 2 jam", "1 player in every server, every 2 hours")],
    ["Huge Holly Hedgehog", t("Selesaikan Christmas Tree", "Finish a Christmas Tree"), t("Peluangnya naik tiap kali pohonnya di-rebirth", "Better odds each time you rebirth the tree")],
    ["Huge Jolly Husky", "Winter Pass", t("Tier terakhir minggu ke-2", "Last tier of week 2")],
    ["Huge Krampus Hound", "RNG Leaderboards", t("Peringkat 1,004-10,000", "Ranks 1,004-10,000")],
    ["Huge Candycane Kraken", "RNG League", t("Peringkat 101-5,000", "Ranks 101-5,000")],
    ["Huge Festive Agony", t("Egg of Many Gifts di PSX Classic", "Egg of Many Gifts in PSX Classic"), t("Peluangnya tidak ditulis", "Odds not stated")],
  ]),
};

export const HADIAH = {
  judul: t("Hadiah RNG Leaderboards dan RNG League", "RNG Leaderboard and RNG League prizes"),
  ket: t(
    "RNG League dimainkan berempat dan skornya ditutup 25 Desember. Dua papan RNG Leaderboards (Most RNG Points dan Most Rolls) ditutup 26 Desember, dengan hadiah yang sama.",
    "The RNG League is for teams of 4 and stops scoring on 25 December. The two RNG Leaderboards (Most RNG Points and Most Rolls) end on 26 December, with the same prizes.",
  ),
  kolom: { id: ["Kontes", "Peringkat", "Hadiah"], en: ["Contest", "Rank", "Prize"] },
  data: dua([
    ["RNG Leaderboards", "1-3", "Gargantuan Wonderland Mammoth"],
    ["RNG Leaderboards", "4-6", "Rainbow Shiny Titanic Nice Cat"],
    ["RNG Leaderboards", "7-13", "Golden Shiny Titanic Nice Cat"],
    ["RNG Leaderboards", "14-103", "Rainbow Titanic Nice Cat"],
    ["RNG Leaderboards", "104-253", "Shiny Titanic Nice Cat"],
    ["RNG Leaderboards", "254-503", "Golden Titanic Nice Cat"],
    ["RNG Leaderboards", "504-1,003", "Titanic Nice Cat"],
    ["RNG Leaderboards", "1,004-10,000", "Huge Krampus Hound"],
    ["RNG League", "1", "Gargantuan Wonderland Mammoth"],
    ["RNG League", "2-3", "Rainbow Shiny Titanic Candycane"],
    ["RNG League", "4-10", "Rainbow Titanic Candycane"],
    ["RNG League", "11-25", "Golden Titanic Candycane"],
    ["RNG League", "26-100", "Titanic Candycane"],
    ["RNG League", "101-500", "Rainbow Huge Candycane Kraken"],
    ["RNG League", "501-2,000", "Golden Huge Candycane Kraken"],
    ["RNG League", "2,001-5,000", "Huge Candycane Kraken"],
  ]),
};

const clan = (n) => t(`Clan peringkat 1 di ${n}`, `The #1 clan in the ${n}`);

export const GARGANTUAN = {
  judul: t("Semua Gargantuan dari event, Desember 2025 sampai sekarang", "Every event Gargantuan since December 2025"),
  ket: t(
    "Dari catatan Update 72 sampai 107. Gargantuan yang hanya ada di paket berbayar atau dibagikan saat Admin Abuse tidak dimasukkan. Sebagian besar event-nya sudah selesai.",
    "From the notes of Updates 72 to 107. Gargantuans found only in paid packs or handed out during Admin Abuse are left out. Most of these events have ended.",
  ),
  kolom: { id: ["Gargantuan", "Update", "Cara mendapatnya waktu itu"], en: ["Gargantuan", "Update", "How it was obtained"] },
  ikon,
  data: dua([
    ["Gargantuan Wonderland Mammoth", "106, 107", t("Christmas RNG Egg, leaderboard, dan RNG League", "Christmas RNG Egg, leaderboards and the RNG League")],
    ["Gargantuan Comet Pony", "106", clan("Mystical Clan Battle")],
    ["Gargantuan Party Agony", "105", t("Anniversary Gift", "Anniversary Gift")],
    ["Gargantuan Crystal Dumpling Monkey", "104, 105", t("Trade dengan Celebrity, lalu dari Celestial Box lewat MVP Collector, League, dan leaderboard", "Trade with a Celebrity, later the Celestial Box through an MVP Collector, the League and the leaderboard")],
    ["Gargantuan Pumpkin Dragon", "102, 103", t("Memecah pumpkin paling langka, Rare Pet Spawn, League, dan leaderboard", "Breaking the rarest pumpkins, Rare Pet Spawns, the League and the leaderboard")],
    ["Gargantuan Butler Penguin", "100, 101", t("The Forge, Combine-o-Matic, League, dan leaderboard", "The Forge, the Combine-o-Matic, the League and the leaderboards")],
    ["Gargantuan Warrior Wolf", "100, 102, 104", t("Clan peringkat 1 di Ender, Nine Eyed, dan Zeus Bull Clan Battle", "The #1 clan in the Ender, Nine Eyed and Zeus Bull Clan Battles")],
    ["Gargantuan Angelus", "99", t("20 besar PSX Classic Leaderboard", "Top 20 of the PSX Classic Leaderboard")],
    ["Gargantuan Abominable Yeti", "98, 99", t("Melawan Yeti di Diamond Mountain, atau 5 besar Yeti Leaderboard", "Fighting the Yeti on Diamond Mountain, or the top 5 of the Yeti Leaderboard")],
    ["Gargantuan Mothman", "96, 97", t("Hatch Battle terakhir, Hatch Battle melawan Count, dan Blood Moon League", "The final Hatch Battle, the Count's Hatch Battle and the Blood Moon League")],
    ["Gargantuan Meebo in a Spaceship", "94, 96, 99", t("Clan peringkat 1 di Yee-haw, Soul Lantern, dan Fantasy Clan Battle", "The #1 clan in the Yee-haw, Soul Lantern and Fantasy Clan Battles")],
    ["Gargantuan Moonrock Golem", "94, 95", t("Combine-o-Matic, dibuat kurang dari 100", "Combine-o-Matic, with fewer than 100 ever crafted")],
    ["Gargantuan RGB Angelus", "92, 93", t("Boss Chest, dan peringkat 1 Arcade League", "Boss Chests, and #1 in the Arcade League")],
    ["Gargantuan Lucky Block Angelus", "90, 91", t("Lucky Block dan Gargantuan Chest", "Lucky Blocks and the Gargantuan Chest")],
    ["Gargantuan Stealth Dragon", "88, 90, 92", t("Clan peringkat 1 di Ninja, Royal, dan Cyberpunk Clan Battle", "The #1 clan in the Ninja, Royal and Cyberpunk Clan Battles")],
    ["Gargantuan Sombrero Cat", "88, 89", t("Balapan level, Fiesta Points, dan telur Titanic di Prize Room", "The level race, Fiesta Points and the Prize Room's Titanic egg")],
    ["Gargantuan Rose Wolf", "86, 87", t("Coin Boss setelah Rebirth 6", "Coin Bosses from Rebirth 6")],
    ["Gargantuan Samurai Kitsune", "84, 85", t("Chest Boss level 120, lalu level 180", "The Level 120 Chest Boss, later the one at Level 180")],
    ["Gargantuan Storm Wolf", "82, 84, 86", t("Clan peringkat 1 di clan battle Update 82, Lunar, dan Gummy", "The #1 clan in the Update 82, Lunar and Gummy clan battles")],
    ["Gargantuan Soccerball Trophy Angelus", "82", t("Poin terbanyak di Infinite Mode", "The most points in Infinite Mode")],
    ["Gargantuan 1x1x1x1", "81", "Danger Egg"],
    ["Gargantuan Guest 666", "80", "Keep Out Egg"],
    ["Gargantuan Wicked Kirin", "77", t("Peringkat teratas Time Trials", "Top places in the Time Trials")],
    ["Gargantuan Bloom Dominus", "76", t("Telur terakhir event Spring", "The final Spring Egg")],
    ["Gargantuan Dawn Phoenix", "75", t("Telur terakhir event Spring", "The final Spring Egg")],
    ["Gargantuan Leprechaun Fox", "74", t("Yang pertama mencapai level 50,000 di Lucky Raid", "First to Level 50,000 in Lucky Raids")],
    ["Gargantuan Lucki Angelus", "73", t("Yang pertama mencapai level 25,000 di Lucky Raid", "First to Level 25,000 in Lucky Raids")],
    ["Gargantuan Elf Golem", "72", "Gargantuan Present"],
  ]),
};

export const TITANIC = {
  judul: t("Titanic dari event sejak Oktober 2026", "Event Titanics since October 2026"),
  ket: t("Dari catatan Update 96 sampai 107, yang terbaru di atas. Titanic dari paket berbayar tidak dimasukkan.", "From the notes of Updates 96 to 107, newest first. Titanics from paid packs are left out."),
  kolom: { id: ["Titanic", "Update", "Cara mendapatnya"], en: ["Titanic", "Update", "How to get it"] },
  ikon,
  data: dua([
    ["Titanic Arcane Miracle Cat", "107", "Christmas RNG Egg"],
    ["Titanic Nice Cat", "107", "RNG Leaderboards"],
    ["Titanic Candycane", "107", "RNG League"],
    ["Titanic Arcane Aurora Cat", "106", "Christmas RNG Egg"],
    ["Titanic Nightcap Sloth", "106", "Christmas RNG Leaderboard"],
    ["Titanic Mystical Kitsune", "106", "Mystical Clan Battle"],
    ["Titanic Smoosher Puppy", "105", t("Trade dengan Big Spender atau lebih tinggi", "Trade with a Big Spender or better")],
    ["Titanic Swirl Red Panda", "105", "Gumball Egg"],
    ["Titanic Swirl Frog", "105", t("Leaderboard dan Squishy Trading League", "Leaderboard and Squishy Trading League")],
    ["Titanic Party Crocodile", "105", "3 Year Anniversary Gift"],
    ["Titanic 404 Demon", "105", "PSX Classic Leaderboard"],
    ["Titanic Bead Jelly Agony", "104", t("Trade dengan Big Spender atau Celebrity", "Trade with a Big Spender or Celebrity")],
    ["Titanic Bead Jelly Shark", "104", "Top Sellers Leaderboard"],
    ["Titanic Zeus Bull", "104", "Zeus Bull Clan Battle"],
    ["Titanic Maple Turkey", "103", "Rare Pet Spawn"],
    ["Titanic Maple Angelus", "103", t("Catches Leaderboard dan Caramel Apple League", "Catches Leaderboard and Caramel Apple League")],
    ["Titanic Orchard Pony", "102", t("Memecah pumpkin", "Break a pumpkin")],
    ["Titanic Maple Kitsune", "102, 103", t("Telur di zone terakhir", "The last zone egg")],
    ["Titanic Orchard Moose", "102", "Rarest Leaderboard"],
    ["Titanic Nine Eyed Lion", "102", "Nine Eyed Clan Battle"],
    ["Titanic Masquerade Agony", "101", t("Puncak Combine-o-Matic", "Top of the Combine-o-Matic")],
    ["Titanic Phantom Tiger", "101", t("Leaderboard dan Masquerade League", "Leaderboard and Masquerade League")],
    ["Titanic Neon Skeleton Cat", "100", t("The Forge, dibatasi 3,000", "The Forge, limited to 3,000")],
    ["Titanic Trick Or Treat Hippo", "100", "Halloween Leaderboard"],
    ["Titanic Ender Goat", "100", "Ender Clan Battle"],
    ["Titanic Glitched Phoenix", "99", "PSX Classic Leaderboard"],
    ["Titanic Empyrean Dragon", "99", "Fantasy Clan Battle"],
    ["Titanic Crackling Agony", "99", t("Melawan Yeti", "Fight the Yeti")],
    ["Titanic Amber Markhor", "98", t("Melawan Yeti", "Fight the Yeti")],
    ["Titanic Equinox Deer", "98", "Yeti Leaderboard"],
    ["Titanic Expedition Leopard", "98", t("Jalur terakhir Mountain Trails", "The last of the Mountain Trails")],
    ["Titanic Headless Dominus", "97", t("Hatch Battle melawan Count", "The Count's Hatch Battle")],
    ["Titanic Snoligoster", "97", t("Trick or treat di rumah terakhir", "Trick or treat at the last house")],
    ["Titanic Count Wolf", "97", t("Giant Pumpkin saat Blood Moon", "A Giant Pumpkin under the Blood Moon")],
    ["Titanic Grinning Goat", "97", t("Blood Moon League dan Leaderboard", "Blood Moon League and Leaderboard")],
    ["Titanic Stitched Dragon", "96", t("Hatch Battle terakhir", "The final Hatch Battle")],
    ["Titanic Pumpkin Glow Cat", "96", t("Giant Pumpkin yang penuh", "A full Giant Pumpkin")],
    ["Titanic Scaredy Cat", "96", "Hatch Battle Leaderboard"],
    ["Titanic Soul Lantern Deer", "96", "Soul Lantern Clan Battle"],
  ]),
};

export const BERIKON = [...new Set([EVENT, GARGANTUAN, TITANIC].flatMap((x) => x.data.en.map((r) => r[0])))];
