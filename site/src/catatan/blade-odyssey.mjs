// Catatan KodeGG untuk Blade Odyssey (Roblox, TaleSun Studios). Bahan: #announcements, #updates, #codes, dan #faq Discord resminya
// (26 Sep sampai 16 Des 2026, diekspor pemilik situs 22 Des 2026; Update 6, 6.1, v6.5, dan hotfix 6.5 dari #updates, 23, 25, 29, dan 30 Des; kodenya di worker/src/pengumuman-manual.mjs), wiki resmi yang
// ditautkan developer 25 Okt, dan halaman Roblox gamenya. Sembilan gambar di #faq (13 Des) ditulis ulang jadi tabel di
// blade-odyssey-tabel.mjs, lalu diperbarui dari sepuluh gambar #faq tanggal 29 Des. Halaman topiknya di blade-odyssey-topik.mjs,
// dari tanya jawab pemain dan kartu build staf di #chat, 24 sampai 29 Des.
//
// Wikinya hampir semuanya berisi data hari rilis (24 Okt), jadi yang dipakai cuma yang tidak diubah update sesudahnya: resep,
// peluang race, misi Hero's Path, stat. Damage dan darah musuh TIDAK dipakai karena disetel ulang di v3.5. Bero menurut #faq ada
// di Snow Peaks, bukan Ancient Tree seperti di sebagian halaman wiki.
// Tanggal rilis persisnya tak pernah ditulis: beta berakhir 19 Okt, Update v2 terbit 31 Okt. BLADEODYSSEYTEST cuma untuk penguji.
// Sengaja TIDAK ditulis: harga Robux, nama staf dan moderator, lowongan. Tak ada yang diuji di dalam game.
import { AKSESORI, BAHAN, BOSS, EFEK, FRUIT, HERO, POWER, PULAU, RACE, RELIC, RESEP, TIER, TITLE, WEAPON } from "./blade-odyssey-tabel.mjs";
import { g, topik } from "./blade-odyssey-topik.mjs";

const t = (id, en) => ({ id, en });
const gbr = (nama, id, en, lebih) => ({ src: `/assets/catatan/blade-odyssey/${nama}.webp`, lebar: 768, tinggi: 432, id, en, ...lebih });

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Tier List, Build & Pulau", "Tier List, Builds & Islands"),
    update: t(
      "Semua update Blade Odyssey: King of Beasts, Elbaf, Neon Oasis, Shadow Realm, Dungeon Tower, Rush Altar, dan kodenya.",
      "Every Blade Odyssey update: King of Beasts, Elbaf, Neon Oasis, the Shadow Realm, the Dungeon Tower, Rush Altar, and the codes.",
    ),
    panduan: t(
      "Tier list, build, jalur leveling, Boss Rush, trait, dan cara mendapat semua weapon, power, fruit, serta aksesori.",
      "Tier list, builds, a leveling path, Boss Rush, traits, and how to get every weapon, power, fruit and accessory.",
    ),
  },
  gambarMilik: "TaleSun Studios",
  gambarAsal: t("dari Discord dan halaman Roblox resminya", "comes from its official Discord and Roblox page"),
  diperbarui: "2026-12-30T15:23:00Z",
  revisi: [
    { waktu: "2026-12-30T15:23:00Z", di: ["panduan", "builds", "races-traits"], id: "Ditambah: sejak hotfix 6.5, Soul Fruit bisa dibeli di Charlotte's Shop seharga 6.000.000 Gold sesudah questline Charlotte selesai. Fury bar Dragon Fruit juga bertahan 1,5x lebih lama di wujud naga.", en: "Added: since hotfix 6.5, the Soul Fruit can be bought at Charlotte's Shop for 6,000,000 Gold once her questline is finished. The Dragon Fruit fury bar also lasts 1.5x longer in dragon form." },
    { waktu: "2026-12-29T18:55:00Z", di: ["panduan"], id: "Ditambah: empat halaman topik (build, leveling, Boss Rush, race dan trait), tier list staf, 11 aksesori, 4 title, dan drop di Elbaf. Level pulau dan peluang drop mengikuti daftar resmi 29 Desember.", en: "Added: four topic pages (builds, leveling, Boss Rush, races and traits), the staff tier list, 11 accessories, 4 titles and the Elbaf drops. Island levels and drop odds follow the official list of 29 December." },
  ],
  ringkas: t(
    "Blade Odyssey adalah action RPG bertema anime di Roblox dari TaleSun Studios. Kamu berlayar dari pulau ke pulau, melawan musuh dan boss, lalu mengumpulkan weapon, power, fruit, dan aksesori. Sejak Update 6 ada 13 pulau dan level maksimalnya 2.500. Gamenya sudah dikunjungi lebih dari 2 juta kali. Kodenya memberi aksesori gratis, dan kode Natalnya juga memberi title.",
    "Blade Odyssey is an anime-inspired action RPG on Roblox by TaleSun Studios. You sail from island to island, fight mobs and bosses, and collect weapons, powers, fruits and accessories. Since Update 6 there are 13 islands and the level cap is 2,500. The game has passed 2 million visits. Its codes give free accessories, and the Christmas code adds a title.",
  ),
  mendatang: [],
  ejaan: [
    { kode: "Christmas 2026", id: "dua kata, dengan spasi sebelum 2026", en: "two words, with a space before 2026" },
    { kode: "ANTIMAGIC", id: "satu kata, tanpa spasi", en: "one word, no space" },
    { kode: "JOURNEY", id: "berakhir dengan EY", en: "it ends in EY" },
  ],
  ditolak: t(
    "Tiap kode berlaku sekali per akun, dan ditukar di NPC Redeem Codes dekat air mancur di Mushroom Village. Update 4 dan 5 tidak membawa kode baru. BLADEODYSSEYTEST hanya untuk penguji beta, dan SORRY yang beredar di situs lain tidak pernah ada di channel kode resminya.",
    "Each code works once per account, at the Redeem Codes NPC near the fountain in Mushroom Village. Updates 4 and 5 came without a new code. BLADEODYSSEYTEST was only for beta testers, and SORRY, which appears on another site, was never in the official codes channel.",
  ),
  // Halaman topik di /panduan/<slug>/ (blade-odyssey-topik.mjs).
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman yang lebih rinci, dengan gambar dari dalam game.", "More detailed pages, with pictures from the game."),
  },
  tabel: [TIER, PULAU, BOSS, BAHAN, WEAPON, POWER, FRUIT, RESEP, AKSESORI, EFEK, RACE, TITLE, RELIC, HERO],
  angka: [
    ...topik,
    {
      judul: t("Yang paling sering ditanyakan pemain", "What players ask most"),
      ket: t("Jawaban singkat per 29 Desember 2026. Halaman topiknya berisi penjelasan lengkap.", "Short answers as of 29 December 2026. The topic pages have the full explanation."),
      baris: [
        { nama: t("Weapon apa yang harus dikejar?", "Which weapon should I go for?"), kelas: "builds", id: "Titan Fruit sekitar level 1.000, lalu Stellar Grace. Di akhir game, Anti Magic untuk boss atau Rytha untuk farming.", en: "Titan Fruit at around level 1,000, then Stellar Grace. In the endgame, Anti Magic for bosses or Rytha for farming." },
        { nama: t("Apakah Goddess of Death masih yang terkuat?", "Is Goddess of Death still the strongest?"), kelas: "builds", id: "Ya, menurut admin. Skill V-nya dilemahkan pada 29 Desember, tetapi damage-nya masih di atas weapon lain di tier list.", en: "Yes, according to an admin. Its V skill was weakened on 29 December, but its damage is still above every other weapon on the tier list." },
        { nama: t("Bagaimana naik level dengan cepat?", "How do I level up fast?"), kelas: "leveling", id: "Kerjakan questline dan Bounty, lalu AFK di pulau tersulit yang masih aman untukmu.", en: "Do questlines and Bounties, then farm AFK on the hardest island that is still safe for you." },
        { nama: t("Di mana Librarian?", "Where is the Librarian?"), kelas: "leveling", id: "Di Mushroom Village, di samping rumah kayu. Membuka Index-nya butuh 50.000 Gold.", en: "In Mushroom Village, beside the timber-framed house. Opening the Index costs 50,000 Gold." },
        { nama: t("Kapan world boss muncul?", "When does the world boss spawn?"), kelas: "boss-rush", id: "Tiap 3 jam di Shadow Realm. Hitung mundurnya terlihat di atas arena.", en: "Every 3 hours in the Shadow Realm. The countdown shows above the arena." },
        { nama: t("Berapa peluang Anti Magic?", "What are the odds for Anti Magic?"), kelas: "boss-rush", id: "0,25% di Easy, 0,5% di Medium, 1% di Hard, dan 2% di Extreme. Tidak ada pity.", en: "0.25% on Easy, 0.5% on Medium, 1% on Hard and 2% on Extreme. There is no pity." },
        { nama: t("Trait apa yang terbaik?", "What is the best trait?"), kelas: "races-traits", id: "Monarch's Will untuk damage, dengan peluang 0,3%. Untuk farming dengan Rytha, pemain memilih Midas Touch.", en: "Monarch's Will for damage, at 0.3% odds. For farming with Rytha, players choose Midas Touch." },
      ],
    },
    {
      judul: t("Level, stat, dan mastery", "Levels, stats and mastery"),
      ket: t("Batas level dari Update 6, dan batas stat dari Update 4. Sisanya dari wiki resmi saat rilis.", "The level cap is from Update 6 and the stat cap from Update 4. The rest is from the official wiki at release."),
      baris: [
        { nama: t("Level maksimal", "Max level"), id: "2.500 sejak 23 Desember. Tiap level memberi 3 poin stat, dan satu stat menampung paling banyak 5.000.", en: "2,500 since 23 December. Each level gives 3 stat points, and one stat holds at most 5,000." },
        { nama: "Vitality", id: "Menambah darah. Damage Titan Fruit juga ikut stat ini.", en: "Raises your health. Titan Fruit damage scales with it too." },
        { nama: "Weapon", id: "Damage hampir semua weapon.", en: "Damage of nearly every weapon." },
        { nama: "Physical", id: "Damage power fisik dan Flame Fruit.", en: "Damage of physical powers and Flame Fruit." },
        { nama: "Magic", id: "Damage power magic, sebagian besar fruit, dan Moonlight Sword.", en: "Damage of magic powers, most fruits and Moonlight Sword." },
        { nama: "Mastery", id: "Naik lewat kill memakai item itu dan membuka skill-nya. Level 50 butuh 3.000 kill.", en: "Rises with kills made using that item and unlocks its skills. Level 50 takes 3,000 kills." },
        { nama: "Boss", id: "Memberi XP 10x sampai 12x musuh biasa di level yang sama.", en: "Give 10x to 12x the XP of a regular mob of the same level." },
      ],
    },
    {
      judul: t("Pity drop dari boss", "Boss drop pity"),
      ket: t("Dari wiki resmi. Batasnya diturunkan ke 50 kill sejak masa beta.", "From the official wiki. The limit has been 50 kills since the beta."),
      baris: [
        { nama: t("Kapan pasti dapat", "When it is guaranteed"), id: "Pada kill ke-51 kalau 50 kill sebelumnya tidak memberi drop pity.", en: "On the 51st kill, if the 50 before it gave no pity drop." },
        { nama: t("Yang didahulukan", "What comes first"), id: "Item yang belum kamu punya.", en: "Items you do not own yet." },
        { nama: t("Contohnya", "Examples"), id: "Magma Sword, Acey Hat, Magma Essence, Ruination, Shadow Monarch Greatsword, dan Shadow Monarch Cloak.", en: "Magma Sword, Acey Hat, Magma Essence, Ruination, Shadow Monarch Greatsword and Shadow Monarch Cloak." },
        { nama: t("Yang tidak termasuk", "Not included"), id: "Bahan seperti Boss Essence dan Essence of Rebirth.", en: "Materials such as Boss Essence and Essence of Rebirth." },
      ],
    },
    {
      judul: t("Star Upgrade dan Trait", "Star Upgrades and Traits"),
      ket: t("Dari catatan Update v2, Update 4, dan v6.5, serta layar Trait Altar.", "From the notes of Update v2, Update 4 and v6.5, and the Trait Altar screen."),
      baris: [
        { nama: "Star Upgrade", id: "Sampai 5 bintang, masing-masing +10% base damage. Tidak pernah gagal.", en: "Up to 5 stars, each worth +10% base damage. Upgrades never fail." },
        { nama: t("Tempatnya", "Where"), id: "Weapon di Blacksmith, Red Valley. Power dan fruit di Spellsmith, Skull Island.", en: "Weapons at the Blacksmith in Red Valley. Powers and fruits at the Spellsmith on Skull Island." },
        { nama: "Trait", kelas: "races-traits", id: "Ada 30 trait dalam 6 rarity, dari Common sampai Mythic. Roll di Trait Altar, Red Valley, dengan 1 Trait Crystal dan 2.500 Gold.", en: "30 traits in 6 rarities, from Common to Mythic. Roll them at the Trait Altar in Red Valley for 1 Trait Crystal and 2,500 Gold." },
        { nama: t("Pity trait", "Trait pity"), id: "Legendary atau lebih baik dalam 150 roll, Mythic dalam 500 roll.", en: "Legendary or better within 150 rolls, Mythic within 500." },
        { nama: "Trait Crystal", id: "Dipakai untuk roll ulang. Pasti jatuh dari Abyss Dragon dan King of Beasts, dan 1% dari Giant Statue dan Leopard Lucci.", en: "Used for rerolls. Always drops from the Abyss Dragon and the King of Beasts, and at 1% from Giant Statue and Leopard Lucci." },
        { nama: "Filter", id: "Simpan hanya trait yang kamu mau saat roll ulang.", en: "Keeps only the traits you want while rerolling." },
      ],
    },
    {
      judul: t("Boss Rush dan Rush Shard", "Boss Rush and Rush Shards"),
      ket: t("Ada di Rush Altar. Hadiahnya dari daftar resmi 29 Desember.", "Found on the Rush Altar. Rewards are from the official list of 29 December."),
      baris: [
        { nama: "Easy", id: "20 Rush Coin, 2 Boss Essence, dan 0,25% Anti Magic. Tiap wave 1.000 Gold.", en: "20 Rush Coins, 2 Boss Essence and 0.25% for Anti Magic. 1,000 Gold per wave." },
        { nama: "Medium", id: "40 Rush Coin, 3 Boss Essence, dan 0,5% Anti Magic. Tiap wave 1.500 Gold.", en: "40 Rush Coins, 3 Boss Essence and 0.5% for Anti Magic. 1,500 Gold per wave." },
        { nama: "Hard", id: "70 Rush Coin, 4 Boss Essence, dan 1% Anti Magic. Tiap wave 2.000 Gold.", en: "70 Rush Coins, 4 Boss Essence and 1% for Anti Magic. 2,000 Gold per wave." },
        { nama: "Extreme", id: "110 Rush Coin, 5 Boss Essence, 1 Essence of Rebirth, dan 2% Anti Magic. Tiap wave 3.000 Gold.", en: "110 Rush Coins, 5 Boss Essence, 1 Essence of Rebirth and 2% for Anti Magic. 3,000 Gold per wave." },
        { nama: t("Kunci masuk", "Entry key"), kelas: "boss-rush", id: "Butuh 4 Rush Shard dan 25.000 Gold. Rush Shard didapat dari Bounty di jendela Quests.", en: "Costs 4 Rush Shards and 25,000 Gold. Rush Shards come from Bounties in the Quests window." },
        { nama: t("Contoh Bounty", "Bounty examples"), id: "Kalahkan 40 Ice Knight untuk 2 Rush Shard, 40 Fallen Angel atau 40 Titan untuk 3, dan 40 Redmane untuk 4.", en: "Defeat 40 Ice Knights for 2 Rush Shards, 40 Fallen Angels or 40 Titans for 3, and 40 Redmanes for 4." },
        { nama: "Upgrade", id: "Damage, Health, Gold, dan XP masing-masing sampai +20%, khusus di dalam Boss Rush.", en: "Damage, Health, Gold and XP up to +20% each, only inside Boss Rush." },
        { nama: "Rush Merchant", id: "Menjual Experience Candy, Essence of Rebirth, Divine Beauty, dan Stellar Grace.", en: "Sells Experience Candy, Essence of Rebirth, Divine Beauty and Stellar Grace." },
      ],
    },
    {
      judul: t("Dungeon Tower", "The Dungeon Tower"),
      ket: t("Ada di Rush Altar dan bisa dimainkan bersama party. Angkanya dari v3.5 dan daftar drop 29 Desember.", "Found on the Rush Altar and playable with a party. Numbers are from v3.5 and the drop list of 29 December."),
      baris: [
        { nama: "Wave", id: "Tidak ada habisnya, dengan boss tiap 10 wave. Mastery naik 2x lebih cepat.", en: "Endless, with a boss every 10 waves. Mastery rises 2x as fast." },
        { nama: "Mimic", id: "Boss tiap lantai, yaitu bayangan dari salah satu anggota party-mu.", en: "The boss of every floor, a shadow copy of one of your party members." },
        { nama: t("Drop musuh", "Mob drops"), id: "Undead Dust 3%, Dungeon Shard 1,5%, dan Grimoire Page 1%. Mulai lantai 3 juga Mimic Fang 1,5%, dan mulai lantai 8 Demon Horn 1%.", en: "Undead Dust 3%, Dungeon Shard 1.5% and Grimoire Page 1%. From floor 3 also Mimic Fang at 1.5%, and from floor 8 Demon Horn at 1%." },
        { nama: t("Lantai tinggi", "High floors"), id: "Drop khusus Dungeon bertambah tiap lantai setelah lantai 10, sampai x1,8. Boss memberi lebih banyak mulai lantai 15.", en: "Dungeon-only drops increase with every floor past 10, up to x1.8. Bosses drop more from floor 15." },
        { nama: "Dungeon Merchant", id: "Menukar bahan Dungeon dengan 6 aksesori dan 2 weapon. Harganya turun 45% sejak 16 November.", en: "Trades Dungeon materials for 6 accessories and 2 weapons. Prices dropped by 45% on 16 November." },
      ],
    },
    {
      judul: t("Void Portal, Void Trace, dan relic", "Void Portals, Void Traces and relics"),
      ket: t("Sistem dari Update 5, 11 Desember.", "The system added in Update 5, 11 December."),
      baris: [
        { nama: "Void Portal", id: "Terbuka 6 menit di pulau acak dan selalu diumumkan di chat.", en: "Opens for 6 minutes on a random island and is always announced in chat." },
        { nama: t("Musuh Voided", "Voided mobs"), id: "50% lebih kuat, tapi XP dan Gold-nya lebih besar dan mereka menjatuhkan Void Trace.", en: "50% stronger, but they give more XP and Gold and drop Void Traces." },
        { nama: "Void Dealer", id: "Menjual 5 relic yang berganti tiap 8 menit. Item yang berlebih bisa kamu jual kepadanya untuk Void Trace.", en: "Sells 5 relics and restocks every 8 minutes. You can also sell him extra copies of items for Void Traces." },
        { nama: t("Membuka relic", "Opening a relic"), id: "Pasang relic, isi dengan kill, lalu tekan USE di inventory saat penuh.", en: "Equip a relic, charge it with kills, then press USE in your inventory once it is full." },
        { nama: t("Tier relic", "Relic tiers"), id: "Bisa dinaikkan sampai Tier III supaya peluang hadiah langkanya lebih besar.", en: "Relics go up to Tier III for much better odds at the rarest rewards." },
        { nama: "Void Artisan", id: "Membuat Void Hunter, Severed Fate, Deep Sea Visitor, dan Eternal Verse. Masing-masing butuh 1.000.000 Gold, 50 Boss Essence, dan 3 bahan dari Void Relic. Sejak Update 6 keempatnya juga ada di Store.", en: "Crafts Void Hunter, Severed Fate, Deep Sea Visitor and Eternal Verse. Each costs 1,000,000 Gold, 50 Boss Essence and 3 materials from Void Relics. Since Update 6 all four are in the Store too." },
      ],
    },
    {
      judul: t("World boss dan race dari quest", "World boss and quest races"),
      ket: t("Dari catatan Update 4, 5, 6, 6.1, v6.5, dan hotfix 6.5, serta daftar resmi 29 Desember.", "From the notes of Updates 4, 5, 6, 6.1, v6.5 and hotfix 6.5 and the official lists of 29 December."),
      baris: [
        { nama: "Abyss Dragon", id: "Sejak Update 6 muncul di Shadow Realm, di waktu yang sama di semua server. Sejak v6.5, tiap 3 jam yang muncul adalah Abyss Dragon atau King of Beasts. Semua yang membantu mendapat hadiah.", en: "Since Update 6 it spawns in the Shadow Realm, at the same time in every server. Since v6.5, either the Abyss Dragon or the King of Beasts appears every 3 hours. Everyone who helps gets rewards." },
        { nama: "King of Beasts", kelas: "boss-rush", id: "World boss baru dari v6.5. Saat darahnya tinggal 50%, ia masuk fase kedua: serangannya lebih cepat, ditambah cincin api dan hujan meteor. King of Beasts Eye darinya dipakai untuk membuat Dragon Fruit.", en: "The new world boss from v6.5. At 50% health he enters his second phase, with faster attacks, burning rings and a meteor storm. His King of Beasts Eye is used to craft the Dragon Fruit." },
        { nama: "Charlotte's Tea Party", kelas: "races-traits", id: "50 quest dari Charlotte, yang kamu temui dengan memanjat menara di Sky Island. Quest-nya tersebar di berbagai pulau, Dungeon Tower, Boss Rush, Shura Island, dan world boss. Hadiah akhirnya Soul Fruit. Sesudah itu Charlotte juga menjualnya seharga 6.000.000 Gold, dan kamu bisa membelinya berkali-kali.", en: "50 quests from Charlotte, whom you meet by climbing the tower on Sky Island. They take you across the islands, the Dungeon Tower, Boss Rush, Shura Island and the world bosses. Finishing it earns you the Soul Fruit. After that Charlotte also sells it for 6,000,000 Gold, as many times as you want." },
        { nama: "The Ghoul's Hunger", kelas: "races-traits", id: "100 quest dari Kaneki di Neon Oasis. Hadiah akhirnya race Ghoul.", en: "100 quests with Kaneki on Neon Oasis. Finishing it unlocks the Ghoul race." },
        { nama: "The Gambler's Odyssey", kelas: "races-traits", id: "77 quest dari Lucky Lou di Neon Oasis. Hadiah akhirnya race Gambler. Sejak Update 6 tidak ada lagi quest roll trait. Update 6.1 menurunkan target Gold-nya: The Big Pot jadi 1M (tadinya 5M), quest 32 jadi 500K, dan quest 5 jadi 150K. Gold yang sudah terkumpul tetap dihitung.", en: "77 quests with Lucky Lou on Neon Oasis. Finishing it unlocks the Gambler race. Since Update 6 it no longer asks for trait rolls. Update 6.1 lowered its Gold goals: The Big Pot needs 1M (was 5M), quest 32 needs 500K and quest 5 needs 150K. Gold you already earned still counts." },
        { nama: t("Hadiah lain", "Other rewards"), id: "The Ghoul's Hunger dan The Gambler's Odyssey masing-masing juga memberi 10 Trait Crystal, ditambah Gold dan Essence of Rebirth.", en: "The Ghoul's Hunger and The Gambler's Odyssey also give 10 Trait Crystals each, plus Gold and Essence of Rebirth." },
      ],
    },
    {
      judul: t("Weapon, power, dan pass dari Update 6", "Weapons, powers and the pass from Update 6"),
      ket: t("Dari catatan Update 6, 23 Desember, dan infografis resmi 29 Desember.", "From the Update 6 notes, 23 December, and the official infographics of 29 December."),
      baris: [
        { nama: "Ragnir & Rytha", kelas: "builds", id: "Dari Elbaf Merchant, ditukar dengan drop Gunko dan boss Leopard Lucci di Elbaf.", en: "From the Elbaf Merchant, traded for drops from Gunko and the boss Leopard Lucci on Elbaf." },
        { nama: "Lightsaber", kelas: "leveling", id: "Di atas batu melayang di belakang Floating Village, seharga 25 Boss Essence menurut pemain.", en: "On a floating rock behind Floating Village, for 25 Boss Essence according to players." },
        { nama: "Goddess of Death", kelas: "builds", id: "Dari Netherwing Chest di Netherwing Pass, dengan peluang 1,5%. Dijamin dalam 300 key.", en: "From the Netherwing Chest in the Netherwing Pass, at 1.5% odds. Guaranteed within 300 keys.", foto: [g("netherwing-pass", "Gambar resmi Netherwing Pass.", "Official Netherwing Pass artwork.")] },
        { nama: "Moon Fox", id: "Netherwing Pass, jalur gratis, level 50.", en: "Netherwing Pass, free track, level 50." },
        { nama: "Starsong Phantom", id: "Netherwing Pass, jalur premium, level 50.", en: "Netherwing Pass, premium track, level 50." },
        { nama: "Adventure Tags", id: "Didapat dengan mengalahkan pemain lain di Shura Island, lalu ditukar di PvP Merchant untuk Pirate Shirt, Elbaf Waist, atau Yellow Stripe.", en: "Earned by defeating other players on Shura Island, then traded at the PvP Merchant for the Pirate Shirt, Elbaf Waist or Yellow Stripe." },
        { nama: "Librarian", kelas: "leveling", id: "NPC di Mushroom Village dengan Index semua item di dalam game. Membukanya butuh 50.000 Gold.", en: "An NPC in Mushroom Village with an Index of every item in the game. Opening it costs 50,000 Gold." },
      ],
    },
    {
      judul: t("Guild Hall", "Guild Halls"),
      ket: t("Dari catatan Update 6, 23 Desember.", "From the Update 6 notes, 23 December."),
      baris: [
        { nama: t("Ruangnya", "The hall"), id: "Tiap guild bisa punya hall sendiri, dan menghiasnya dengan furnitur, karpet, patung, dan lainnya.", en: "Every guild can have its own hall and decorate it with furniture, rugs, statues and more." },
        { nama: "Guild bank", id: "Anggota menyumbang Gold ke bank bersama, lalu Gold itu dipakai untuk upgrade hall.", en: "Members donate Gold to a shared bank, and that Gold pays for hall upgrades." },
        { nama: "NPC", id: "Blacksmith, Spell Smith, Potion Shop, dan Librarian bisa dibawa ke dalam hall.", en: "The Blacksmith, Spell Smith, Potion Shop and Librarian can be brought into the hall." },
        { nama: t("Papan peringkat mingguan", "Weekly leaderboards"), id: "Satu untuk Gold yang disumbangkan, satu untuk Guild Points. Peringkat 3 teratas di tiap papan mendapat hadiah dan chest di hall-nya.", en: "One for Gold donated and one for Guild Points. The top 3 on each board win rewards and a chest in their hall." },
      ],
    },
    {
      judul: t("Memancing dan makanan", "Fishing and food"),
      ket: t("Dua-duanya di Floating Village. Efek makanan berlangsung 8 menit. Resepnya dari wiki resmi saat rilis.", "Both are in Floating Village. Food effects last 8 minutes. Recipes are from the official wiki at release."),
      baris: [
        { nama: t("Peluang ikan", "Fishing odds"), id: "Alien Fish 0,5%, Bird Fish 2,3%, Fish Bones 4,7%, Sir Swims-a-Lot 7%. Ada 20% peluang tidak dapat apa-apa.", en: "Alien Fish 0.5%, Bird Fish 2.3%, Fish Bones 4.7%, Sir Swims-a-Lot 7%. There is a 20% chance to catch nothing." },
        { nama: "Tasty Soup", id: "Weapon Damage +10%. 1.250 Gold, 3 Mushroom, 3 Apple.", en: "Weapon Damage +10%. 1,250 Gold, 3 Mushrooms, 3 Apples." },
        { nama: "Pizza", id: "Physical Damage +10%. 3.120 Gold, 3 Mushroom, 3 Spicy Fruit, 2 Desert Spices, 5 Cheese.", en: "Physical Damage +10%. 3,120 Gold, 3 Mushrooms, 3 Spicy Fruits, 2 Desert Spices, 5 Cheese." },
        { nama: "Sweet Breakfast", id: "Magic Damage +10%. 2.500 Gold, 2 Bread, 3 Frozen Flower.", en: "Magic Damage +10%. 2,500 Gold, 2 Bread, 3 Frozen Flowers." },
        { nama: "Spicy Food", id: "Health +10%. 1.820 Gold, 1 Spicy Fruit, 1 Bird Fish, 3 Desert Spices.", en: "Health +10%. 1,820 Gold, 1 Spicy Fruit, 1 Bird Fish, 3 Desert Spices." },
        { nama: "Strong Juice", id: "Movement Speed +10%. 4.250 Gold, 3 Apple, 3 Frozen Flower.", en: "Movement Speed +10%. 4,250 Gold, 3 Apples, 3 Frozen Flowers." },
        { nama: "Experience Candy", id: "XP +10%. 8.600 Gold, 6 Frozen Flower, 1 Alien Fish, 1 Sky Flower.", en: "XP +10%. 8,600 Gold, 6 Frozen Flowers, 1 Alien Fish, 1 Sky Flower." },
      ],
    },
  ],
  lain: [
    {
      id: ["Di mana menukar kode?", "Temui NPC Redeem Codes di Mushroom Village, pulau pertama. NPC-nya ada di dekat air mancur."],
      en: ["Where do I redeem codes?", "Talk to the Redeem Codes NPC in Mushroom Village, the first island. The NPC stands near the fountain."],
    },
    {
      id: ["Apa yang tidak bisa di-trade?", "Semua weapon, power, dan fruit, 48 aksesori, serta 8 item: Golden Ticket, Golden Bar, Honored Key, Aura Key, Rush Key, Dungeon Key, Trait Crystal, dan Netherwing Key. Bahan biasa bisa di-trade. Daftarnya dari developer, 29 Desember."],
      en: ["What can't be traded?", "All weapons, powers and fruits, 48 accessories, and 8 items: Golden Ticket, Golden Bar, Honored Key, Aura Key, Rush Key, Dungeon Key, Trait Crystal and Netherwing Key. Regular materials can be traded. The list is from the developer, 29 December."],
    },
    {
      id: ["Bagaimana mendapat Golden Bar dan Golden Ticket?", "Golden Bar datang dari Golden Quest harian, rata-rata sekitar 3,6 per hari. Golden Ticket hanya 1 per minggu dari quest mingguan. Keduanya dipakai di Golden Store, di menu Golden Quests."],
      en: ["How do I get Golden Bars and Golden Tickets?", "Golden Bars come from the daily Golden Quests, about 3.6 per day on average. Golden Tickets are limited to 1 per week from the weekly quests. Both are spent in the Golden Store, inside the Golden Quests menu."],
    },
    {
      id: ["Race mana yang bagus?", "Tergantung stat utamamu. Angel punya bonus Magic Damage terbesar (+30%), Draconic untuk Weapon Damage (+25%), Demon untuk Physical Damage (+20%), dan Giant untuk Health (+42%). Kalau tidak mau bergantung pada roll, Ghoul dan Gambler didapat dari quest."],
      en: ["Which race is good?", "It depends on your main stat. Angel has the biggest Magic Damage bonus (+30%), Draconic leads in Weapon Damage (+25%), Demon in Physical Damage (+20%), and Giant in Health (+42%). If you would rather not rely on rolls, Ghoul and Gambler come from quests."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/dsv5gpwMJY",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Blade Odyssey"],
    en: ["Summarised from the announcements on the", "official Blade Odyssey Discord"],
  },
  update: [
    { waktu: "2026-12-29T15:03:54Z", besar: true, kode: [], url: "https://discord.com/channels/1526292902312022036/1526292903364657220/1587486327153098753",
      id: ["Update v6.5: King of Beasts", "Update terakhir untuk 2026, dengan world boss baru, dua fruit, satu questline, dan satu title."],
      en: ["Update v6.5: King of Beasts", "The last update of 2026, with a new world boss, two fruits, a questline and a title."],
      rincian: {
        id: ["World boss: tiap 3 jam, yang muncul King of Beasts atau Abyss Dragon", "Fase kedua: mulai di 50% health, dengan serangan lebih cepat, cincin api, dan hujan meteor", "Drop pasti: Boss Essence, Essence of Rebirth, dan Trait Crystal", "Drop langka: King of Beasts Eye, dan Nihil Relic yang bisa berisi emote Brand of Sacrifice", "Dragon Fruit: bawa King of Beasts Eye ke Arber di Sky Island", "Soul Fruit: selesaikan questline Charlotte", "Charlotte's Tea Party: 50 quest, dimulai di menara Sky Island", "Title Lord of Creatures: +25% Boss Damage, +10% All Damage, dan +20% Vitality", "Tampilan: semua ikon fruit dibuat ulang dalam 3D, dan The Hunter di Sky Island kini bernama Arber"],
        en: ["World boss: every 3 hours, either the King of Beasts or the Abyss Dragon appears", "Second phase: starts at 50% health, with faster attacks, burning rings and a meteor storm", "Guaranteed drops: Boss Essence, Essence of Rebirth and a Trait Crystal", "Rare drops: the King of Beasts Eye, and a Nihil Relic that can hold the Brand of Sacrifice emote", "Dragon Fruit: bring the King of Beasts Eye to Arber on Sky Island", "Soul Fruit: finish Charlotte's questline", "Charlotte's Tea Party: 50 quests, starting at the Sky Island tower", "Title Lord of Creatures: +25% Boss Damage, +10% All Damage and +20% Vitality", "Looks: all fruit icons were remade in 3D, and The Hunter on Sky Island is now Arber"],
      } },
    { waktu: "2026-12-25T23:47:55Z", kode: [], url: "https://discord.com/channels/1526292902312022036/1526292903364657220/1586168649985687675",
      id: ["Update 6.1: hotfix", "Perbaikan untuk Starsong Phantom dan Goddess of Death, dan target Gold di questline Gambler diturunkan."],
      en: ["Update 6.1: hotfix", "Fixes for Starsong Phantom and Goddess of Death, and lower Gold goals in the Gambler questline."],
      rincian: {
        id: ["Starsong Phantom: disesuaikan, dan Exostrider (B) tidak lagi mengunci kamera atau bentrok dengan Shift Lock. Di console dan HP, tekan Aim untuk mematikan lock-nya", "Goddess of Death: cutscene V tidak lagi terpotong atau merusak kamera di controller, dan kill saat cutscene tidak lagi mengurangi cooldown", "Dungeon Tower: panel lantainya lebih kecil dan tidak menutupi tombol skill", "Gambler: The Big Pot butuh 1M Gold (tadinya 5M), quest 32 butuh 500K, dan quest 5 butuh 150K. Gold yang sudah terkumpul tetap dihitung", "Store: Mastery Share, VIP, dan Mastery Boost tampil sebagai sudah dimiliki kalau kamu menerimanya sebagai hadiah", "Console: menu bisa diklik lagi dengan X, bukan R2", "Masih diselidiki: musuh yang tidak terlihat di Dungeon Tower"],
        en: ["Starsong Phantom: adjusted, and Exostrider (B) no longer locks your camera or conflicts with Shift Lock. On console and mobile, press Aim to turn its lock off", "Goddess of Death: the V cutscene no longer gets cut off or breaks the camera on controllers, and kills during it no longer reduce its cooldown", "Dungeon Tower: the floor panel is smaller and no longer covers your skill buttons", "Gambler: The Big Pot needs 1M Gold (was 5M), quest 32 needs 500K and quest 5 needs 150K. Gold you already earned still counts", "Store: Mastery Share, VIP and Mastery Boost show as owned when you receive them as gifts", "Console: you can click menus with X again instead of R2", "Still being looked into: invisible mobs in the Dungeon Tower"],
      } },
    { waktu: "2026-12-23T14:59:28Z", besar: true, kode: [], url: "https://discord.com/channels/1526292902312022036/1526292903364657220/1585310884778221605",
      id: ["Update 6: Elbaf", "Dua pulau baru, Netherwing Pass, Guild Hall, dan level maksimal naik ke 2.500. Kode Christmas 2026 memberi Christmas Hat dan title eksklusif."],
      en: ["Update 6: Elbaf", "Two new islands, the Netherwing Pass, Guild Halls and a level cap of 2,500. The code Christmas 2026 gives a Christmas Hat and an exclusive title."],
      gambar: gbr("elbaf-ragnir-rytha", "Gambar resmi Elbaf: Ragnir di kiri dan Rytha di kanan", "Official Elbaf artwork: Ragnir on the left and Rytha on the right"),
      rincian: {
        id: ["Elbaf: rumah Gunko dan boss Leopard Lucci. Drop mereka ditukar di Elbaf Merchant", "Shura Island: pulau PvP. Kalahkan pemain lain untuk Adventure Tags, lalu tukar di PvP Merchant", "Weapon dan power: Ragnir, Rytha, Lightsaber, Goddess of Death, Moon Fox, dan Starsong Phantom", "Netherwing Pass: menggantikan Aura Pass 24 jam sesudah update, dengan 200 level hadiah. Goddess of Death dijamin dalam 300 key dari Netherwing Chest", "Guild Hall: ruang guild yang bisa dihias, bank bersama, NPC, dan papan peringkat mingguan", "World boss: Abyss Dragon muncul tiap 3 jam, di waktu yang sama di semua server", "Librarian: NPC baru dengan Index semua item", "Aksesori: lebih dari 10 yang baru", "Store: Void Hunter, Severed Fate, Eternal Verse, dan Deep Sea Visitor kini tersedia", "Gambler: quest roll trait dihapus", "Balance: Elven Mage diperkuat, dengan perubahan kecil di Void Hunter, Deep Sea Visitor, dan Eternal Verse"],
        en: ["Elbaf: home of Gunko and the boss Leopard Lucci. Their drops are traded at the Elbaf Merchant", "Shura Island: a PvP island. Defeat other players for Adventure Tags, then trade them at the PvP Merchant", "Weapons and powers: Ragnir, Rytha, Lightsaber, Goddess of Death, Moon Fox and Starsong Phantom", "Netherwing Pass: replaces the Aura Pass 24 hours after the update, with 200 levels of rewards. Goddess of Death is guaranteed within 300 keys from the Netherwing Chest", "Guild Halls: a hall your guild can decorate, a shared bank, NPCs and weekly leaderboards", "World boss: the Abyss Dragon spawns every 3 hours, at the same time in every server", "Librarian: a new NPC with an Index of every item", "Accessories: over 10 new ones", "Store: Void Hunter, Severed Fate, Eternal Verse and Deep Sea Visitor are now available", "Gambler: no more trait roll quests", "Balance: Elven Mage buffed, with small changes to Void Hunter, Deep Sea Visitor and Eternal Verse"],
      } },
    { waktu: "2026-12-16T14:49:00Z", kode: [],
      id: ["Cuplikan dua pulau baru", "Developer memamerkan dua pulau untuk update berikutnya saat gamenya melewati 1.700 pemain bersamaan. Battle Pass baru dan Guild Hall yang bisa dihias juga disiapkan."],
      en: ["Preview of two new islands", "The developer showed two islands for the next update as the game passed 1,700 players at once. A new Battle Pass and a customizable Guild Hall are also planned."],
      gambar: gbr("pulau-baru-2", "Cuplikan resmi pulau baru Blade Odyssey dengan gerbang torii dan jembatan", "Official preview of a new Blade Odyssey island with a torii gate and a bridge") },
    { waktu: "2026-12-11T15:30:00Z", besar: true, kode: [],
      id: ["Update 5: Neon Oasis", "Kota neon untuk level 1.800 ke atas, dengan Void Portal, relic, empat power baru, dan dua race dari quest."],
      en: ["Update 5: Neon Oasis", "A neon city for level 1,800 and up, with Void Portals, relics, four new powers and two races from quests."],
      rincian: {
        id: ["Neon Oasis: pulau para Ghoul dan boss Rize", "Void Portal: terbuka 6 menit di pulau acak, musuhnya 50% lebih kuat dan menjatuhkan Void Trace", "Void Relic: dibeli di Void Dealer, diisi dengan kill, dan bisa dinaikkan sampai Tier III", "Void Artisan: Void Hunter, Severed Fate, Deep Sea Visitor, dan Eternal Verse", "Aksesori: Kaneki Mask dan Centipede Kagune dari Uncommon relic", "Race baru: Ghoul dari 100 quest Kaneki, Gambler dari 77 quest Lucky Lou", "Auto attack: sekarang punya tombol sendiri", "Guild: terlihat kapan tiap anggota terakhir online"],
        en: ["Neon Oasis: home of the Ghouls and the boss Rize", "Void Portals: open for 6 minutes on a random island, with mobs that are 50% stronger and drop Void Traces", "Void Relics: bought from the Void Dealer, charged with kills, upgradable to Tier III", "Void Artisan: Void Hunter, Severed Fate, Deep Sea Visitor and Eternal Verse", "Accessories: Kaneki Mask and Centipede Kagune from Uncommon relics", "New races: Ghoul from Kaneki's 100 quests, Gambler from Lucky Lou's 77 quests", "Auto attack: now has its own button", "Guilds: you can see when each member was last online"],
      } },
    { waktu: "2026-11-24T17:20:00Z", besar: true, kode: [],
      id: ["Update 4: Shadow Realm", "Pulau untuk level 1.500 ke atas, world boss pertama, Trait, dan Aura Pass. Level maksimal naik ke 2.000."],
      en: ["Update 4: Shadow Realm", "An island for level 1,500 and up, the first world boss, Traits and the Aura Pass. The level cap rose to 2,000."],
      rincian: {
        id: ["Musuh: Skull Knight, Abyssal Beast, dan boss Berserker Armor", "Abyss Dragon: world boss yang dilawan satu server", "Weapon: Dragonslayer, Alter Saber, dan Great Sage", "Power: Shadow Monarch, Flame Alchemist, dan Bomb Devil", "Aksesori: 7 item dengan efek khusus", "Trait: 30 trait dalam 6 rarity untuk weapon, power, dan fruit", "Slot Keeper: buka sampai 3 slot aksesori", "Aura Pass: berjalan 30 hari dengan 3 title baru", "Level: batasnya naik dari 1.700 ke 2.000, dan tiap stat dari 4.000 ke 5.000"],
        en: ["Enemies: Skull Knight, Abyssal Beast and the boss Berserker Armor", "Abyss Dragon: a world boss the whole server fights together", "Weapons: Dragonslayer, Alter Saber and Great Sage", "Powers: Shadow Monarch, Flame Alchemist and Bomb Devil", "Accessories: 7 items with special effects", "Traits: 30 traits in 6 rarities for weapons, powers and fruits", "Slot Keeper: unlock up to 3 accessory slots", "Aura Pass: runs for 30 days with 3 new titles", "Levels: the cap went from 1,700 to 2,000, and each stat from 4,000 to 5,000"],
      } },
    { waktu: "2026-11-21T11:49:00Z", kode: [],
      id: ["Battle Pass pertama diperpanjang", "Pemain mendapat 2 hari tambahan untuk menyelesaikan pass The Honored One."],
      en: ["First Battle Pass extended", "Players got 2 more days to finish The Honored One pass."] },
    { waktu: "2026-11-16T14:40:00Z", besar: true, kode: [],
      id: ["v3.5: combat disetel ulang", "Semua weapon, power, dan fruit diseimbangkan lagi, dan level maksimal menjadi 1.700."],
      en: ["v3.5: combat rebalance", "Every weapon, power and fruit was rebalanced, and the level cap became 1,700."],
      rincian: {
        id: ["Serangan: M1 lebih cepat di seluruh game", "Cooldown: skill paling lama 30 detik", "Damage: weapon late game dan endgame jauh lebih kuat", "Dungeon Merchant: harga turun 45%", "Dungeon: drop khusus bertambah tiap lantai setelah lantai 10, sampai x1,8", "Hold to Attack: sekarang jalan di HP dan console", "Bug: skill meteor dan petir sudah mengenai musuh di dalam Dungeon"],
        en: ["Attacks: faster M1s across the whole game", "Cooldowns: skills are capped at 30 seconds", "Damage: late-game and endgame weapons hit much harder", "Dungeon Merchant: prices are 45% cheaper", "Dungeon: exclusive drops increase with every floor past 10, up to x1.8", "Hold to Attack: now works on mobile and console", "Bug: meteor and lightning skills now land inside the Dungeon"],
      } },
    { waktu: "2026-11-14T13:28:00Z", besar: true, kode: ["JOURNEY"],
      id: ["Update v3: Dungeons and Mages", "Dungeon Tower di Rush Altar, dengan bayangan anggota party-mu sebagai boss tiap lantai."],
      en: ["Update v3: Dungeons and Mages", "The Dungeon Tower on the Rush Altar, where a shadow copy of a party member guards every floor."],
      gambar: gbr("dungeon", "Gambar resmi Blade Odyssey: seorang penyihir melayang di aula, dihadang dua petarung", "Official Blade Odyssey artwork: a mage floating in a hall, faced by two fighters"),
      rincian: {
        id: ["Dungeon Tower: wave demi wave bersama party, plus leaderboard", "Dungeon Merchant: tukar bahan Dungeon dengan perlengkapan baru", "Weapon: Elven Mage, Heroic Warrior, dan Gilgamesh", "Aksesori: 7 yang baru, termasuk Petal Crown dari kode", "Training Dummy: tempat mencoba damage di Mushroom Village", "Hold to Attack: tahan M1 untuk combo terus", "Bounty: diambil langsung dari jendela Quests", "Guild: chat, info, logo, dan warna sendiri", "Balance: Star Rage +30%, semua sword +20%"],
        en: ["Dungeon Tower: wave after wave with your party, plus a leaderboard", "Dungeon Merchant: trade Dungeon materials for new gear", "Weapons: Elven Mage, Heroic Warrior and Gilgamesh", "Accessories: 7 new ones, including the Petal Crown from the code", "Training Dummy: test your damage in Mushroom Village", "Hold to Attack: hold M1 to chain combos", "Bounties: picked straight from the Quests window", "Guilds: chat, info, custom logos and colors", "Balance: Star Rage +30%, all swords +20%"],
      } },
    { waktu: "2026-10-31T20:32:00Z", besar: true, kode: ["ANTIMAGIC"],
      id: ["Update v2: Rush Altar", "Update besar pertama, dengan Boss Rush, Bounty, dan Star Upgrade."],
      en: ["Update v2: Rush Altar", "The first big update, with Boss Rush, Bounties and Star Upgrades."],
      rincian: {
        id: ["Boss Rush: lawan boss satu per satu tanpa jeda", "Bounty Board: buru musuh tertentu untuk hadiah", "Star Upgrade: sampai 5 bintang, total +50% base damage", "Weapon: Anti Magic", "Power: Stellar Grace", "Aksesori: Anti Magic Cloak", "Balance: semua sword +20% base damage dan +20% skill damage"],
        en: ["Boss Rush: take on bosses back to back", "Bounty Board: hunt specific targets for rewards", "Star Upgrades: up to 5 stars, +50% base damage in total", "Weapon: Anti Magic", "Power: Stellar Grace", "Accessory: Anti Magic Cloak", "Balance: all swords +20% base damage and +20% skill damage"],
      } },
    { waktu: "2026-10-25T04:37:00Z", kode: [],
      id: ["Wiki resmi dibuka", "Gamenya terbuka untuk umum di antara akhir beta, 19 Oktober, dan Update v2. Saat itu ada 8 pulau dan level maksimalnya 1.500."],
      en: ["The official wiki opened", "The game went public between the end of the beta on 19 October and Update v2. It had 8 islands and a level cap of 1,500 back then."] },
    { waktu: "2026-10-13T20:57:00Z", kode: [],
      id: ["Closed beta kedua", "Berjalan sampai 19 Oktober, dengan lebih dari 100 perubahan sejak beta pertama."],
      en: ["Second closed beta", "It ran until 19 October, with more than 100 changes since the first beta."],
      rincian: {
        id: ["Tampilan: seluruh UI dibuat ulang", "Konten: pulau, musuh, dan boss baru", "Data: progres semua penguji dihapus"],
        en: ["Interface: the whole UI was rebuilt", "Content: new islands, mobs and bosses", "Data: every tester's progress was reset"],
      } },
    { waktu: "2026-09-28T00:30:00Z", kode: [],
      id: ["Perubahan pertama dari hasil beta", "Naik level dibuat lebih lama setelah awal game, dan pity drop boss turun ke 50 kill."],
      en: ["First changes from the beta", "Leveling became slower after the early game, and boss drop pity went to 50 kills."],
      rincian: {
        id: ["Boss: darahnya naik 300%", "Musuh dan boss: +10% ketahanan tiap pemain di dekatnya, paling banyak 60%", "Gold: tidak hilang lagi saat mati", "Kontrol: shift-lock untuk console dan HP"],
        en: ["Bosses: health increased by 300%", "Mobs and bosses: +10% resistance for each nearby player, capped at 60%", "Gold: no longer lost on death", "Controls: shift-lock for console and mobile"],
      } },
    { waktu: "2026-09-27T00:58:00Z", kode: ["BLADEODYSSEYTEST"],
      id: ["Closed beta pertama", "Hanya untuk penguji terdaftar, sampai 2 Oktober. Kodenya memberi aksesori Capybara."],
      en: ["First closed beta", "Only for whitelisted testers, until 2 October. The code gave a Capybara accessory."],
      gambar: gbr("logo", "Logo resmi Blade Odyssey di atas Mushroom Village", "Official Blade Odyssey logo above Mushroom Village") },
    { waktu: "2026-04-05T20:22:00Z", kode: [],
      id: ["Gamenya dibuat", "Tanggal ini dari halaman Roblox-nya. Pengerjaannya sekitar setengah tahun sebelum beta."],
      en: ["The game was created", "This date comes from its Roblox page. It was about half a year in the making before the beta."] },
  ],
};
