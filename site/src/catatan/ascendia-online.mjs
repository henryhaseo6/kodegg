// Catatan KodeGG untuk Ascendia Online (Roblox, Joycade Studios). Bahan: #updates, #announcements,
// #sub-announcements, dan #codes Discord resminya, PDF Update 1.3 dan gambar log Update 0.1 dari developer, serta empat panduan buatan pemain di forum Discord yang
// sama (27 Nov sampai 20 Des 2026, disalin pemilik situs 19 dan 20 Des 2026), dan deskripsi resminya di Roblox.
// Level monster, lokasi boss, dan beacon Floor 3 dibaca dari gambar peta developer di #announcements, 20 Des
// 2026 03.32 UTC. Nama dua NPC pemberi quest di peta itu buram, jadi tidak ditulis.
// Race Monarch dan peluang tiap race dibaca dari gambar panel Destiny di #announcements, 20 Des 2026 05.21 UTC.
// Krampus dan kode XMAS yang tak jalan: tulisan developer di #announcements, 25 Des 2026 sesudah 19.35 UTC (tempelan pemilik situs 26 Des).
// Nama item, race, lineage, blessing, dan angkanya verbatim. Tier list & build = pendapat pemain, dan
// halamannya menyebut begitu. Tak ada yang diuji di dalam game. Bagian dari ekspor 27 Des 2026: ascendia-panduan.mjs dan ascendia-topik.mjs.
import { afk, buildSingkat, g, krampus, lokasi, naikLevel, pasar, underworld } from "./ascendia-panduan.mjs";
import { topik } from "./ascendia-topik.mjs";
export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Tier List, Boss & Build", en: "Tier List, Bosses & Builds" },
    update: {
      id: "Riwayat update Ascendia Online dari Discord resminya sejak dibuka untuk umum 27 November 2026: Gloomweaver, Floor 2, Sin of Wrath, Floor 3, dan race Monarch, beserta kodenya.",
      en: "The update history of Ascendia Online from its official Discord since it went public on 27 November 2026: Gloomweaver, Floor 2, Sin of Wrath, Floor 3, the Monarch race, and the codes.",
    },
    panduan: {
      id: "Build dan tier list Ascendia Online, rute level 1 sampai 200, event Krampus, lokasi boss tiap floor, AFK, dan Market.",
      en: "Ascendia Online builds and tier list, the route from level 1 to 200, the Krampus event, boss locations, AFK and the Market.",
    },
  },
  diperbarui: "2026-12-27T17:31:00Z",
  ringkas: {
    id: "Ascendia Online adalah MMORPG di Roblox dari Joycade Studios, dengan dunia yang dibagi per floor dan terinspirasi dari Swordburst 2. Gamenya dibuka untuk umum 27 November 2026 dan sudah dikunjungi lebih dari 4 juta kali. Update besarnya keluar setiap Sabtu. Kodenya memberi race, lineage, dan blessing spins, atau drop rate 3x.",
    en: "Ascendia Online is an MMORPG on Roblox by Joycade Studios, with a world split into floors and inspired by Swordburst 2. It went public on 27 November 2026 and has passed 4 million visits. Big updates arrive every Saturday. Its codes give race, lineage and blessing spins, or a 3x drop rate.",
  },
  mendatang: [
    {
      sampai: "2026-12-28T14:38:00Z",
      id: ["ANUBISFIX berakhir sekitar 28 Desember, 21.38 WIB", "Jamnya dihitung dari pengumuman developer."],
      en: ["ANUBISFIX ends around 28 December, 14:38 UTC", "The time is counted from the developer's announcement."],
    },
    {
      sampai: "2027-01-01T07:31:00Z",
      id: ["UPDATESOON berlaku seminggu, sampai sekitar 1 Januari, 14.31 WIB", "Hadiahnya 5 Race Spins dan 2 Blessing Spins. Jamnya dihitung dari pengumuman 25 Desember, karena developer cuma menulis kodenya berlaku 1 minggu."],
      en: ["UPDATESOON lasts a week, until around 1 January, 07:31 UTC", "It gives 5 Race Spins and 2 Blessing Spins. The time is counted from the 25 December announcement, because the developer only wrote that the code lasts 1 week."],
    },
    {
      // Plat di #general, 27 Des 2026 04.05 UTC: "gonna be added wit floor 4 on saturday".
      sampai: "2027-01-02T23:59:00Z",
      id: ["Floor 4 direncanakan Sabtu, 2 Januari", "Developer menyebutnya di chat Discord, belum lewat pengumuman resmi, jadi jadwalnya masih bisa mundur."],
      en: ["Floor 4 is planned for Saturday, 2 January", "The developer mentioned it in the Discord chat, not in an official announcement, so it can still slip."],
    },
  ],
  ejaan: [
    { kode: "XMAS4LIFE", id: "XMAS, angka 4, lalu LIFE, tanpa spasi", en: "XMAS, the number 4, then LIFE, no spaces" },
    { kode: "LASTXMASRESTART", id: "LAST, XMAS, dan RESTART disambung, huruf besar semua", en: "LAST, XMAS and RESTART joined together, all capitals" },
    { kode: "ZEUSXMAS", id: "ZEUS dan XMAS disambung, huruf besar semua", en: "ZEUS and XMAS joined together, all capitals" },
    { kode: "ZeusFix", id: "huruf Z dan F besar, sisanya kecil", en: "a capital Z and F, the rest in lower case" },
    { kode: "IBYISGOATED", id: "IBY, IS, dan GOATED disambung, huruf besar semua", en: "IBY, IS and GOATED joined together, all capitals" },
    { kode: "WhoDecidedThat", id: "tiga kata disambung, tiap kata diawali huruf besar", en: "three words joined together, each with a capital letter" },
    { kode: "FADE", id: "semuanya huruf besar", en: "all capitals" },
  ],
  ditolak: {
    id: "Kode XMAS memang tidak jalan. Developer sendiri yang menulisnya di Discord, jadi pakai kode Natal yang lain. Kodenya dimasukkan lewat Settings, lalu Codes. Beberapa kode cuma berlaku 1 hari sampai seminggu, dan yang dibagikan di acara Discord dibatasi 500 pemakaian.",
    en: "The code XMAS does not work. The developer said so on Discord, so use the other Christmas codes. Codes go in Settings, then Codes. Some only last from a day to a week, and the ones shared at Discord events are limited to 500 uses.",
  },
  tier: {
    judul: { id: "Race, Lineage, dan Blessing terbaik", en: "Best Races, Lineages and Blessings" },
    ket: {
      id: "Ini pendapat pemain, bukan tier list resmi. Daftarnya disusun pemain di forum panduan Discord resmi Ascendia. Race dan lineage-nya terakhir diubah 20 Desember 2026, sesudah race Monarch keluar. Bagian blessing-nya lebih tua, dari 17 Desember. Di chat seminggu kemudian, banyak pemain menaruh Hanma lebih rendah dan Heavenly Restriction lebih tinggi.",
      en: "This is player opinion, not an official tier list. It was put together by players in the guide forum of Ascendia's official Discord. The races and lineages were last changed on 20 December 2026, after the Monarch race came out. The blessings are older, from 17 December. In the chat a week later, many players ranked Hanma lower and Heavenly Restriction higher.",
    },
    daftar: [
      { nama: { id: "Race", en: "Race" }, S: "Monarch (SSS), Cyborg, Viltrumite", A: "Angel, Demon" },
      { nama: { id: "Lineage", en: "Lineage" }, S: "Otsutsuki, Hanma, Ackerman", A: "Gojo, Kamado" },
      { nama: { id: "Blessing", en: "Blessing" }, S: "Sin of Wrath, Godspeed", A: "Phoenix, Sunshine, Heavenly Restriction" },
    ],
    bawah: {
      id: "Sunshine naik ke S kalau dipasangkan dengan Divine Axe Rhitta. Yang ditaruh paling bawah: High Elf, Beastkin, Elf, dan Human untuk race; Tanaka, Ishi, dan Yamada untuk lineage; Thunder Breathing untuk blessing.",
      en: "Sunshine moves up to S when paired with the Divine Axe Rhitta. At the bottom of the list are High Elf, Beastkin, Elf and Human for races; Tanaka, Ishi and Yamada for lineages; and Thunder Breathing for blessings.",
    },
  },
  // Halaman topik di /panduan/<slug>/ (ascendia-topik.mjs).
  kelas: {
    topik: true,
    judul: { id: "Panduan per topik", en: "Guides by topic" },
    ket: { id: "Halaman bergambar yang lebih rinci: build dengan pasukan Monarch dan skill boss, lalu drop Krampus, senjata, dan Forge.", en: "Illustrated pages with more detail: builds with the Monarch army and boss skills, then Krampus drops, weapons and the Forge." },
  },
  kreditGambar: { id: "Gambar dari dalam game berasal dari screenshot pemain di Discord resminya, dipotong tanpa chat dan nama.", en: "In-game pictures come from players' screenshots on the official Discord, cropped to leave out chat and names." },
  angka: [
    ...topik,
    {
      judul: { id: "Peluang mendapat tiap Race", en: "The odds of every Race" },
      ket: { id: "Dari panel Race odds di dalam game, 20 Desember 2026. Angkanya dibulatkan oleh gamenya, jadi jumlahnya tidak persis 100%.", en: "From the in-game Race odds panel, 20 December 2026. The game rounds these numbers, so they do not add up to exactly 100%." },
      baris: [
        { nama: "Common, 65.2%", id: "Human 32.6%, Dwarf 16.3%, Skeletonkin 16.3%.", en: "Human 32.6%, Dwarf 16.3%, Skeletonkin 16.3%." },
        { nama: "Uncommon, 27.2%", id: "Elf 10.9%, Beastkin 8.2%, Peak Human 8.2%.", en: "Elf 10.9%, Beastkin 8.2%, Peak Human 8.2%." },
        { nama: "Rare, 5.4%", id: "High Elf 2.7%, Zombie 2.7%.", en: "High Elf 2.7%, Zombie 2.7%." },
        { nama: "Legendary, 1.6%", id: "Dragonkin, Cyborg, dan Kitsune, masing-masing 0.54%.", en: "Dragonkin, Cyborg and Kitsune, 0.54% each." },
        { nama: "Divine, 0.49%", id: "Demon, Viltrumite, dan Angel, masing-masing 0.16%.", en: "Demon, Viltrumite and Angel, 0.16% each." },
        { nama: "Secret, 0.05%", id: "Monarch. Kira-kira 1 dari 2.000 spin.", en: "Monarch. Roughly 1 in 2,000 spins." },
      ],
    },
    buildSingkat,
    krampus,
    naikLevel,
    {
      judul: { id: "Semua boss Floor 3", en: "Every Floor 3 boss" },
      ket: { id: "Dari catatan update dan peta yang dibagikan developer, 20 Desember 2026. XP, health, dan damage sebagian boss diubah pada 23 Desember WIB. Angkanya ada di bagian balance Floor 3.", en: "From the developer's update notes and map, 20 December 2026. XP, health and damage changed for some bosses on 22 December. See the Floor 3 balance section for the numbers." },
      baris: [
        { nama: "Varkesh", id: "Level 120, di Sunken Observatory. Quest-nya diambil di kota, di sisi yang menghadap gurun.", en: "Level 120, at the Sunken Observatory. His quest starts in town, on the side facing the desert." },
        { nama: "Centaur", id: "Level 140, di Dragon Ruins.", en: "Level 140, at the Dragon Ruins." },
        { nama: "Sun Sphinx", id: "Level 146, di Dry Aqueduct. Quest-nya juga diambil di kota.", en: "Level 146, at the Dry Aqueduct. This quest starts in town too." },
        { nama: "Dune Worm", id: "Level 150, di Cliff Dunes. World boss ini punya peluang muncul tiap 30 menit, 50% menurut seorang tester, atau bisa dipanggil lewat Store. Ikut mengalahkannya memberi title Desert Hero.", en: "Level 150, at the Cliff Dunes. This world boss has a chance to rise every 30 minutes, 50% according to a tester, or can be summoned from the Store. Helping to slay it gives the Desert Hero title." },
        { nama: "Anubis", id: "Level 160, boss terakhir floor ini di The Last Sun Dungeon. Mengalahkannya memberi title Desert Conqueror.", en: "Level 160, the floor's final boss in The Last Sun Dungeon. Defeating him gives the Desert Conqueror title." },
        { nama: "Minotaur Warlord", id: "Level 168, menunggu di Court of Apis di dalam dungeon yang sama.", en: "Level 168, waiting in the Court of Apis inside the same dungeon." },
        { nama: "Tusk", id: "Punya dungeon baru dengan drop rate 2 kali lipat dari Floor 2. Bicara dengan anggota Hunter Association di kota.", en: "Has a new dungeon with double his Floor 2 drop rates. Talk to the Hunter Association member in town." },
        { nama: "Cerberus, Overlord", id: "Di The Underworld. Jalannya ada di bagian The Underworld.", en: "In The Underworld. The route is in the Underworld section." },
      ],
    },
    {
      judul: { id: "Balance Floor 3: XP naik, boss lebih lemah", en: "Floor 3 balance: more XP, weaker bosses" },
      ket: { id: "Dari catatan developer, 23 Desember 2026, 04.33 WIB. Semua angka dibandingkan dengan sebelum update itu.", en: "From the developer's notes, 22 December 2026, 21:33 UTC. Every number is compared with before that update." },
      baris: [
        { nama: "Varkesh", id: "XP +86%.", en: "XP +86%." },
        { nama: "Sun Sphinx", id: "XP +122%, health -15%, damage -28%.", en: "XP +122%, health -15%, damage -28%." },
        { nama: "Minotaur Warlord", id: "XP +159%.", en: "XP +159%." },
        { nama: "Ashen Patriarch", id: "XP +163%, health -42%, damage -26%.", en: "XP +163%, health -42%, damage -26%." },
        { nama: "Infernal Jailer", id: "XP +193%, health -37%, damage -46%.", en: "XP +193%, health -37%, damage -46%." },
        { nama: "Anubis", id: "XP +43%, health -20%, damage -28%.", en: "XP +43%, health -20%, damage -28%." },
        { nama: "Cerberus", id: "XP +267%, health -33%, damage -34%. Sekarang menjatuhkan S chest.", en: "XP +267%, health -33%, damage -34%. Now drops an S chest." },
        { nama: "Overlord", id: "XP +85%, health -40%, damage -50%. Sekarang menjatuhkan S chest.", en: "XP +85%, health -40%, damage -50%. Now drops an S chest." },
        { nama: { id: "Monster gurun", en: "Desert monsters" }, id: "XP Gilded Sandworm +65%, Sandworm +70%, Scorpion +78%, Sand Viper +86%, Wasp +94%, Dunelance +103%, Sand Golem +112%, Rocknose +121%, dan Armored Armadillo +139%.", en: "XP for Gilded Sandworm +65%, Sandworm +70%, Scorpion +78%, Sand Viper +86%, Wasp +94%, Dunelance +103%, Sand Golem +112%, Rocknose +121% and Armored Armadillo +139%." },
        { nama: { id: "Monster dungeon", en: "Dungeon monsters" }, id: "Golden Beetle: XP +122%, health -30%. Axe Minotaur: XP +159%, health -20%. Hammer Minotaur: XP +159%, health -31%.", en: "Golden Beetle: XP +122%, health -30%. Axe Minotaur: XP +159%, health -20%. Hammer Minotaur: XP +159%, health -31%." },
        { nama: { id: "Monster lain", en: "Other monsters" }, id: "XP Underworld Tree +137%, Gargoyle +119%, dan Cell Jailer +105%. Pallbearer: XP +105%, health -57%, damage -50%.", en: "XP for Underworld Tree +137%, Gargoyle +119% and Cell Jailer +105%. Pallbearer: XP +105%, health -57%, damage -50%." },
        { nama: "Quest chest", id: "Quest chest untuk monster biasa di Floor 3 juga memberi lebih banyak XP.", en: "Quest chests for regular Floor 3 mobs give more XP too." },
        { nama: "Beacon", id: "Ada Beacon baru untuk zona Forest, Ice, dan Desert, yang menyala penuh warna sesudah kamu attune. Fast travel ke Tavern Shore sekarang mendarat di depan Beacon.", en: "The Forest, Ice and Desert zones have new Beacons, which light up in full colour once you attune to them. Fast travel to Tavern Shore now lands you in front of the Beacon." },
      ],
    },
    {
      judul: { id: "Yang ada di Floor 3: The Hollow Sands", en: "What is in Floor 3: The Hollow Sands" },
      ket: { id: "Cara masuknya: kalahkan Vaelrime, lalu attune World Gate di Floor 2.", en: "To get in, beat Vaelrime and attune Floor 2's World Gate." },
      baris: [
        { nama: "The Oasis", id: "Kota gurun dengan blacksmith, merchant, dan lebih dari 20 warga yang memberi quest.", en: "A desert town with a blacksmith, a merchant and 20+ townsfolk with quests." },
        { nama: "The Hollow Sands", id: "Gurunnya, dengan Dragon Ruins, Sunken Observatory, dan Dry Aqueduct.", en: "The desert itself, with the Dragon Ruins, the Sunken Observatory and the Dry Aqueduct." },
        { nama: "The Underworld", id: "Tanah gelap berisi lava di bawah gurun, dengan jalan menuju Cinderfall. Pintu turunnya di tepi gurun yang paling jauh dari kota.", en: "A dark land of lava beneath the desert, with the road to Cinderfall. The way down is at the edge of the desert farthest from town." },
        { nama: "The Last Sun Dungeon", id: "Labirin berisi Golden Beetle dan Minotaur, lalu Minotaur Warlord dan Anubis.", en: "A maze of Golden Beetles and Minotaurs, then the Minotaur Warlord and Anubis." },
        { nama: "Beacon", id: "Oasis (tempat mulai), Dragon Ruins, Southern Dunes, dan Last Sun Gate, yang paling dekat dengan pintu The Last Sun Dungeon. Pada 23 Desember WIB developer menulis ada Beacon baru untuk zona Desert, tanpa menyebut lokasinya.", en: "Oasis (where you start), Dragon Ruins, Southern Dunes, and Last Sun Gate, the closest one to The Last Sun Dungeon door. On 22 December the developer wrote that the Desert zone has new Beacons, without saying where." },
        { nama: { id: "Monster dungeon", en: "Dungeon monsters" }, id: "Golden Beetle, Axe Minotaur, dan Hammer Minotaur.", en: "Golden Beetle, Axe Minotaur and Hammer Minotaur." },
        { nama: "Divine", id: "Staff of Anubis, Ra's Judgement, dan Riddle of the Sun.", en: "Staff of Anubis, Ra's Judgement and Riddle of the Sun." },
        { nama: { id: "Perlengkapan lain", en: "Other gear" }, id: "30 senjata dan 20 armor untuk level 102 sampai 174, 33 resep Forge, dan 13 material baru.", en: "30 weapons and 20 armors from level 102 to 174, 33 Forge recipes and 13 new materials." },
      ],
    },
    {
      judul: { id: "Level monster di gurun Floor 3", en: "Monster levels in the Floor 3 desert" },
      ket: { id: "Dari peta developer, 20 Desember 2026. Makin jauh dari kota, makin tinggi levelnya, jadi naiklah berurutan dari atas ke bawah. Peta ini dibuat sebelum Floor 3 diseimbangkan ulang pada 22 Desember.", en: "From the developer's map, 20 December 2026. The farther from town, the higher the level, so work your way down this list. The map predates the Floor 3 rebalance of 22 December." },
      baris: [
        { nama: "Gilded Sandworm", id: "Level 102, yang paling dekat dengan kota.", en: "Level 102, the closest to town." },
        { nama: "Sandworm", id: "Level 106, banyak di sekitar Mirage Spring.", en: "Level 106, mostly around Mirage Spring." },
        { nama: "Scorpion", id: "Level 112.", en: "Level 112." },
        { nama: "Sand Viper", id: "Level 118.", en: "Level 118." },
        { nama: "Wasp", id: "Level 124.", en: "Level 124." },
        { nama: "Dunelance", id: "Level 130, di sekitar Dragon Ruins dan sesudahnya.", en: "Level 130, around the Dragon Ruins and beyond.", foto: [g("dunelance", "Dunelance di gurun Floor 3.", "Dunelances in the Floor 3 desert.")] },
        { nama: "Sand Golem", id: "Level 137, banyak di sekitar Dry Aqueduct.", en: "Level 137, mostly around the Dry Aqueduct." },
        { nama: "Rocknose", id: "Level 144.", en: "Level 144." },
        { nama: "Armored Armadillo", id: "Level 156, di ujung gurun dan di depan pintu The Last Sun Dungeon.", en: "Level 156, at the far end of the desert and in front of The Last Sun Dungeon door." },
        { nama: "Shadow", id: "Monarch bisa membangkitkan monster biasa di gurun ini sebagai shadow.", en: "Monarchs can raise the regular monsters of this desert as shadows." },
      ],
    },
    underworld,
    {
      judul: { id: "Boss rahasia Floor 1: Vespera", en: "Floor 1 secret boss: Vespera" },
      ket: { id: "Disebut juga The Gloomweaver. Kamu harus level 30 ke atas.", en: "Also known as The Gloomweaver. You need to be level 30 or higher." },
      baris: [
        { nama: { id: "Langkah 1", en: "Step 1" }, id: "Pergi ke High Plateau.", en: "Go to the High Plateau." },
        { nama: { id: "Langkah 2", en: "Step 2" }, id: "Cari kuburan di sana.", en: "Find the graveyard there." },
        { nama: { id: "Langkah 3", en: "Step 3" }, id: "Ke belakang patung di tengah, lalu berdiri di atas makam yang nisannya patah.", en: "Go behind the statue in the middle and stand on the grave with the broken tombstone." },
        { nama: { id: "Hadiah", en: "Drops" }, id: "Gloomweaver Scythe dengan skill Silkbind, Gloomweaver Regalia (Divine), Vespera's Cape (Divine), dan Gloom Silk.", en: "Gloomweaver Scythe with the Silkbind skill, Gloomweaver Regalia (Divine), Vespera's Cape (Divine) and Gloom Silk." },
        { nama: { id: "Saat bertarung", en: "During the fight" }, id: "Ia menunggu di jaringnya dan turun begitu kamu mendekat. Jauhi lingkaran kuning tempat ia mendarat.", en: "She waits on her web and drops down when you come near. Watch for the yellow ring where she lands." },
        { nama: { id: "Cara keluar", en: "Getting out" }, id: "Pilih LEAVE CAVE di tab Travel, atau tahan CLIMB OUT di ujung atas.", en: "Choose LEAVE CAVE in the Travel tab, or hold CLIMB OUT at the top of the climb." },
        { nama: { id: "Waktu muncul", en: "Respawn" }, id: "3 menit, sejak 5 Desember 2026.", en: "3 minutes, since 5 December 2026." },
      ],
    },
    lokasi,
    {
      judul: { id: "Boss rahasia Floor 2: The Crimson Knight", en: "Floor 2 secret boss: The Crimson Knight" },
      ket: { id: "Dulu bernama Igris, jadi panduan lama masih memakai nama itu. Syaratnya level 64 dan sudah mengalahkan Rimefang Alpha.", en: "It used to be called Igris, so older guides still use that name. You need level 64 and a win over Rimefang Alpha." },
      baris: [
        { nama: { id: "Langkah 1", en: "Step 1" }, id: "Dari Emberhold, pergi ke ujung danau di bawah jembatan.", en: "From Emberhold, go to the start of the lake under the bridge." },
        { nama: { id: "Langkah 2", en: "Step 2" }, id: "Ikuti bayangan menara yang terlihat di langit.", en: "Head for the tower, whose outline you can see in the sky." },
        { nama: { id: "Langkah 3", en: "Step 3" }, id: "Masuk dan aktifkan beacon kalau belum.", en: "Go inside and activate the beacon if you have not yet." },
        { nama: { id: "Langkah 4", en: "Step 4" }, id: "Naik tangga sampai ke kepala patung.", en: "Climb the stairs to the head of the statue." },
        { nama: { id: "Langkah 5", en: "Step 5" }, id: "Berdiri di depannya dan ketik \"Honor me\" di chat, atau diam sekitar 10 detik. Diam saja lebih aman, karena ada pemain yang ditegur Roblox sesudah mengetiknya.", en: "Stand in front of it and say \"Honor me\" in the chat, or stand still for about 10 seconds. Waiting is safer, since some players got a Roblox warning for typing it." },
        { nama: { id: "Hadiah", en: "Drops" }, id: "Crimson Broadsword dan Crimson Armor. Shadow Armor dengan 1180 health juga bisa keluar, tapi peluangnya cuma 0.01%.", en: "The Crimson Broadsword and Crimson Armor. Shadow Armor with 1180 health can drop too, but only at 0.01%." },
      ],
    },
    afk,
    pasar,
    {
      judul: { id: "Stamina, parry, dan berenang", en: "Stamina, parrying and swimming" },
      ket: { id: "Dari catatan Update 1.3 developer.", en: "From the developer's Update 1.3 notes." },
      baris: [
        { nama: "Stamina", id: "Pulih dua kali lebih cepat kalau kamu tidak memukul musuh selama 15 detik, jadi mundur sebentar lebih hemat daripada menunggu di tengah pertarungan.", en: "It regenerates twice as fast once you haven't hit a mob for 15 seconds, so stepping back beats waiting in the middle of a fight." },
        { nama: "Parry", id: "Jendelanya 0.52 detik.", en: "The window is 0.52 seconds." },
        { nama: { id: "Berenang", en: "Swimming" }, id: "Tahan lompat untuk naik. Di PC, Q untuk menyelam. Di HP, tombol Down muncul saat kamu di air.", en: "Hold jump to rise. On PC, Q dives. On phones, a Down button shows up in water." },
        { nama: { id: "Turun dari mount", en: "Getting off a mount" }, id: "Tekan lagi tombol Mount Conjuration.", en: "Press your Mount Conjuration key again." },
      ],
    },
  ],
  sumberUpdate: {
    url: "https://www.roblox.com/games/99739404483021/Ascendia-Online",
    id: ["Diringkas dari pengumuman developer di Discord resminya. Gamenya ada di", "Roblox"],
    en: ["Summarised from the developer's announcements on the official Discord. The game is on", "Roblox"],
  },
  update: [
    { waktu: "2026-12-20T05:21:00Z", kode: [],
      rincian: {
        id: ["Monarch: race Secret dengan peluang 0.05%, yang membangkitkan monster yang kamu kalahkan", "Floor 3: diseimbangkan ulang, tanpa rincian dari developer"],
        en: ["Monarch: a Secret race at 0.05% odds that raises the monsters you defeat", "Floor 3: rebalanced, with no details from the developer"],
      },
      id: ["Race Monarch", "Race Secret pertama di Ascendia, keluar tiga jam sesudah Floor 3."],
      en: ["The Monarch race", "Ascendia's first Secret race, three hours after Floor 3."] },
    { waktu: "2026-12-20T02:07:00Z", kode: ["LOVEYAGUYS", "AURAFIXMONDAY", "FLOOR3NEW", "TUSKDUNGEON", "ANUBIS"], besar: true,
      rincian: {
        id: ["Cara masuk: kalahkan Vaelrime, lalu attune World Gate di Floor 2", "Batas level: naik dari 135 ke 175", "The Last Sun Dungeon: labirin dengan Minotaur Warlord dan Anubis, boss terakhir floor ini", "Dune Worm: world boss level 150 yang bisa muncul tiap 30 menit", "Tusk: dungeon baru dengan drop rate 2 kali lipat dari Floor 2", "Divine baru: Staff of Anubis, Ra's Judgement, dan Riddle of the Sun", "Perlengkapan: 30 senjata, 20 armor, 33 resep Forge, dan 13 material", "Quest: lebih dari 50, termasuk buruan miniboss dan quest board dungeon"],
        en: ["How to get in: beat Vaelrime, then attune Floor 2's World Gate", "Level cap: raised from 135 to 175", "The Last Sun Dungeon: a maze with the Minotaur Warlord and Anubis, the floor's final boss", "Dune Worm: a level 150 world boss that can rise every 30 minutes", "Tusk: a new dungeon with double his Floor 2 drop rates", "New Divines: Staff of Anubis, Ra's Judgement and Riddle of the Sun", "Gear: 30 weapons, 20 armors, 33 Forge recipes and 13 materials", "Quests: 50+, including miniboss hunts and a dungeon quest board"],
      },
      id: ["Floor 3, The Hollow Sands", "Gurun luas dengan kota, dungeon, dan dunia bawah tanah berisi lava."],
      en: ["Floor 3, The Hollow Sands", "A vast desert with a town, a dungeon and a lava-filled underworld."] },
    { waktu: "2026-12-17T13:27:00Z", kode: ["GoatedCommunity"],
      id: ["Anti-cheat dan restart yang lebih halus", "Sesudah ini, restart server membawamu kembali ke tempat semula dengan senjata yang sama, jadi grinding bisa lanjut."],
      en: ["Anti-cheat and smoother restarts", "From here on, a server restart puts you back where you were with the same weapon out, so you can keep grinding."] },
    { waktu: "2026-12-17T03:20:00Z", kode: ["FLOOR3HYPE"], besar: true,
      rincian: {
        id: ["Auto Skills: skill otomatis yang bisa diatur urutannya", "No Player Collision: pemain lain tidak bisa mendorongmu", "Auto-Open Chests: peti terbuka sendiri", "Market: klik item untuk melihat semua detailnya", "Upgrade: biayanya sekarang mengikuti rarity item", "Perbaikan: pintu boss Floor 1 dan lubang di reruntuhan Floor 1"],
        en: ["Auto Skills: automatic skills in the order you choose", "No Player Collision: other players can't push you around", "Auto-Open Chests: chests open by themselves", "Market: click any item to see its full details", "Upgrades: fees now depend on the item's rarity", "Fixes: the Floor 1 boss door and gaps in the Floor 1 ruins"],
      },
      id: ["Auto Skills dan QoL", "Banyak pengaturan baru yang memudahkan grinding, ditambah perbaikan bug."],
      en: ["Auto Skills and QoL", "Plenty of new settings that make grinding easier, plus bug fixes."] },
    { waktu: "2026-12-16T06:36:00Z", kode: [],
      id: ["Perbaikan avatar", "Bug avatar kustom dibereskan. Market juga meminta konfirmasi saat kamu menjual barang dengan Marks, karena banyak yang salah pasang harga."],
      en: ["Avatar fix", "The custom avatar bug was fixed. The Market also asks you to confirm listings priced in Marks, since many were made by accident."] },
    { waktu: "2026-12-13T16:32:00Z", kode: [],
      id: ["Aura dan Viltrumite dirombak", "Semua aura diperbarui, begitu juga cara terbang Viltrumite dan blessing Sin of Wrath."],
      en: ["Aura and Viltrumite revamp", "Auras were revamped, along with Viltrumite flight and the Sin of Wrath blessing."] },
    { waktu: "2026-12-12T14:13:00Z", kode: [], besar: true,
      rincian: {
        id: ["Sin of Wrath: blessing baru", "Viltrumite: race baru", "Hanma: lineage baru", "Boss: boss level 80 baru di Floor 2", "Market: tidak ada lagi harga minimal, dan harga bisa ditawar"],
        en: ["Sin of Wrath: a new blessing", "Viltrumite: a new race", "Hanma: a new lineage", "Boss: a new level 80 boss on Floor 2", "Market: no more minimum price, and you can haggle"],
      },
      id: ["Sin of Wrath, Viltrumite, dan Hanma", "Tiga tambahan yang sekarang ada di puncak tier list pemain."],
      en: ["Sin of Wrath, Viltrumite and Hanma", "Three additions that now sit at the top of the player tier list."] },
    { waktu: "2026-12-11T11:03:00Z", kode: ["Rework"], besar: true,
      rincian: {
        id: ["Nama baru: Igris menjadi The Crimson Knight, dan Escanor menjadi Sin of Pride", "Stamina: pulih 10% lebih cepat, dan dua kali lebih cepat sesudah 15 detik tanpa memukul musuh", "Dash: sekitar 22% lebih jauh, dan jeda parry lebih longgar", "Spin: sisa spin sampai Legendary terjamin sekarang terlihat", "Weekly quest: target dan hadiahnya mengikuti levelmu", "Shadow Armor: hadiah baru dari The Crimson Knight, peluangnya 0.01%", "Hermes' Wings: flight speed naik dari 25% ke 35%"],
        en: ["New names: Igris is now The Crimson Knight, and Escanor is now Sin of Pride", "Stamina: regenerates 10% faster, and twice as fast after 15 seconds without hitting a mob", "Dash: about 22% further, with a longer parry window", "Spins: show how many are left until a guaranteed Legendary", "Weekly quests: goals and rewards now scale with your level", "Shadow Armor: a new 0.01% drop from The Crimson Knight", "Hermes' Wings: flight speed boost raised from 25% to 35%"],
      },
      id: ["Update 1.3", "Pertarungan dan gerakan dirombak, banyak boss mendapat model baru, dan dua boss berganti nama."],
      en: ["Update 1.3", "Combat and movement were reworked, many bosses got new models, and two of them were renamed."] },
    { waktu: "2026-12-09T12:01:00Z", kode: ["100CCU", "Sunshine", "WhoDecidedThat", "FADE"], besar: true,
      rincian: {
        id: ["Sunshine: blessing baru", "Rhitta: kapak Sacred Treasure", "Batas level: naik ke 125", "The One: bentuk Escanor bertahan dua kali lebih lama", "Icicle Barrage: damage tiga kali lipat dengan stamina 25%", "Rimebrand: tidak bisa ditempa lagi, hanya dari boss", "Hermes' Wings: +25% flight speed"],
        en: ["Sunshine: a new Blessing", "Rhitta: a Sacred Treasure axe", "Level cap: raised to 125", "The One: Escanor's form lasts twice as long", "Icicle Barrage: triple damage for 25% stamina", "Rimebrand: can't be forged anymore, only dropped by a boss", "Hermes' Wings: +25% flight speed"],
      },
      id: ["The Sunshine Update", "Blessing dan senjata baru, batas level lebih tinggi, dan empat kode sekaligus."],
      en: ["The Sunshine Update", "A new Blessing and weapon, a higher level cap, and four codes at once."] },
    { waktu: "2026-12-06T08:44:00Z", kode: [],
      id: ["Helm Igris", "Igris, yang sekarang bernama The Crimson Knight, bisa menjatuhkan helm."],
      en: ["Igris helmet", "Igris, now called The Crimson Knight, can drop a helmet."] },
    { waktu: "2026-12-06T03:40:00Z", kode: [],
      id: ["Market lebih lega", "Market menampung sekitar 180.000 barang, 6 untuk tiap pemain. Kamu juga langsung muncul di floor terakhirmu lewat slot."],
      en: ["A bigger Market", "The Market now holds around 180,000 listings, 6 per player. Loading a slot also takes you straight to your floor."] },
    { waktu: "2026-12-05T10:39:00Z", kode: [],
      id: ["Dungeon party diperbaiki", "Satu party kini masuk ke dungeon yang sama. Vespera muncul lagi tiap 3 menit, dan senjata Divine butuh Divine Crystal."],
      en: ["Party dungeon fix", "A party now shares the same dungeon. Vespera respawns every 3 minutes, and Divine weapons need Divine Crystals."] },
    { waktu: "2026-12-05T04:43:00Z", kode: [], besar: true,
      rincian: {
        id: ["Floor 2: The Tundra, dengan musuh dan boss baru", "Batas level: naik ke 100", "Store: Marks pack, 3x Boost, dan hadiah untuk teman", "Skill tree: direset, dan poinnya dikembalikan"],
        en: ["Floor 2: The Tundra, with new enemies and bosses", "Level cap: raised to 100", "Store: Marks packs, 3x Boosts and gifting", "Skill trees: reset, with points refunded"],
      },
      id: ["Floor 2, The Tundra", "Lantai beku pertama sesudah hutan di Floor 1."],
      en: ["Floor 2, The Tundra", "The frozen floor that follows the forest of Floor 1."] },
    { waktu: "2026-11-29T03:46:00Z", kode: [],
      id: ["Perbaikan controller", "Pemain controller bisa memilih jawaban di dialog."],
      en: ["Controller fix", "Controller players can use dialogue options."] },
    { waktu: "2026-11-28T23:59:00Z", kode: ["GLOOMWEAVER"], besar: true,
      rincian: {
        id: ["Vespera: boss laba-laba rahasia di Floor 1, mulai level 30", "Rapier: Duskwatch Rapier untuk level 8 dan Gallant Rapier untuk level 16", "Jual sekaligus: pedagang punya Sell all, dan barang yang dikunci, difavoritkan, atau dipakai tidak ikut terjual", "Armor: pertahanan dikurangi, health ditambah", "Boss: pulih perlahan kalau tidak dipukul selama 8 detik", "Trading: Resurrection Crystal bisa ditukar, dan permintaan trade bisa dimatikan", "Controller: semua skill bisa dipakai dari gamepad"],
        en: ["Vespera: a secret spider boss on Floor 1, from level 30", "Rapiers: the Duskwatch Rapier for level 8 and the Gallant Rapier for level 16", "Bulk selling: merchants can Sell all, and locked, favourited or equipped items are never sold", "Armor: less defense but more health", "Bosses: heal slowly if nobody hits them for 8 seconds", "Trading: Resurrection Crystals can be traded, and trade requests can be switched off", "Controller: every skill can be used from a gamepad"],
      },
      id: ["Update 0.1, The Gloomweaver", "Boss rahasia pertama, tersembunyi di bawah salah satu nisan, dan rapier yang bisa dipakai jauh lebih awal."],
      en: ["Update 0.1, The Gloomweaver", "The first secret boss, hidden beneath one of the tombstones, and rapiers you can use much earlier."] },
    { waktu: "2026-11-27T04:09:00Z", kode: [],
      id: ["Dibuka untuk umum", "Masa uji coba selesai dan semua orang bisa bermain."],
      en: ["Open to everyone", "Testing ended and the game went public."] },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Simpan kode drop rate untuk saat grinding", "FADE memberi drop rate 3x selama 1 jam dan tidak punya batas waktu. Akhir pekan ada luck 2x untuk semua pemain, jadi waktu terbaik memakainya adalah Sabtu atau Minggu."],
      en: ["Save drop rate codes for a grind", "FADE gives a 3x drop rate for 1 hour and has no end date. Weekends have 2x luck for everyone, so Saturday or Sunday is the best time to use it."],
    },
    {
      soal: "update",
      id: ["Server direstart saat update besar", "Developer menulis restart mendadak tidak akan terjadi lagi sesudah 17 Desember 2026. Update mingguan dijadwalkan hari Sabtu, tapi bisa molor: Floor 3 baru keluar Minggu pagi WIB."],
      en: ["Servers restart for big updates", "The developer wrote that sudden restarts are over after 17 December 2026. Weekly updates are planned for Saturday but can slip: Floor 3 arrived early on Sunday, UTC."],
    },
    {
      id: ["Divine Axe Rhitta punya stok", "Jumlahnya terbatas untuk semua pemain. Developer menulis akan menambah 10 setiap Sabtu kalau stoknya habis, bersama 5 tusk pet. Pada 22 Desember 2026 ada tambahan 5 lagi."],
      en: ["The Divine Axe Rhitta has limited stock", "Only so many exist across all players. The developer said 10 more are added every Saturday if none are left, along with 5 tusk pets. Another 5 were added on 22 December 2026."],
    },
    {
      id: ["Jangan grinding di satu tempat terus", "Hadiahnya pelan-pelan turun kalau kamu terlalu lama di tempat yang sama. Berpindah tempat membuatnya penuh lagi."],
      en: ["Don't farm in one spot for too long", "Rewards slowly drop if you stay in the same place. Moving around keeps them full."],
    },
    {
      id: ["Main pakai controller", "Tahan LT untuk 8 skill tambahan, D-pad Up untuk naik mount, D-pad Down untuk chat, dan tahan View untuk memunculkan kursor."],
      en: ["Playing with a controller", "Hold LT for 8 more skills, press D-pad Up to mount, D-pad Down for chat, and hold View for a cursor."],
    },
    {
      id: ["Weekly quest makin bagus di level tinggi", "Di level 100, tiap weekly quest memberi 2 peti S, dan menyelesaikan ketiganya memberi sebuah crystal. Resetnya hari Senin."],
      en: ["Weekly quests get better at high levels", "At level 100 each weekly gives 2 S chests, and finishing all three gives a crystal. They reset on Monday."],
    },
    {
      id: ["Lihat sisa spin sebelum memakai kode", "Race dan Lineage dijamin Legendary dalam 45 spin, dan layarnya menampilkan berapa spin lagi sampai Legendary terjamin, jadi kamu tahu seberapa dekat spin dari kode membawamu ke sana."],
      en: ["Check the spin counter before using a code", "Race and Lineage guarantee a Legendary within 45 spins, and the screen shows how many are left until a guaranteed Legendary, so you can see how close the spins from a code will get you."],
    },
    {
      id: ["Farming pakai banyak akun sekarang dilarang", "Pengumuman 27 Desember 2026: pemain yang ketahuan farming dengan banyak akun akan di-ban, dan aturan ini langsung berlaku. Yang saat itu masih farming diberi peringatan dulu. Ban karena cheating bersifat permanen."],
      en: ["Farming with multiple accounts is now banned", "Announced on 27 December 2026: players found farming with multiple accounts will be banned, effective immediately. Those already farming at that moment get a warning first. Bans for cheating are permanent."],
    },
    {
      id: ["Kalau melihat orang curang", "Ketik /calladmin di dalam game untuk memanggil admin."],
      en: ["If you see someone cheating", "Type /calladmin in the game to call an admin."],
    },
  ],
  gambar: [],
};
