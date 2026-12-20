// Catatan KodeGG untuk Ascendia Online (Roblox, Joycade Studios). Bahan: #updates, #announcements,
// #sub-announcements, dan #codes Discord resminya, PDF Update 1.3 dan gambar log Update 0.1 dari developer, serta empat panduan buatan pemain di forum Discord yang
// sama (27 Nov sampai 20 Des 2026, disalin pemilik situs 19 dan 20 Des 2026), dan deskripsi resminya di Roblox.
// Level monster, lokasi boss, dan beacon Floor 3 dibaca dari gambar peta developer di #announcements, 20 Des
// 2026 03.32 UTC. Nama dua NPC pemberi quest di peta itu buram, jadi tidak ditulis.
// Nama item, race, lineage, blessing, dan angkanya verbatim. Tier list & build = pendapat pemain, dan
// halamannya menyebut begitu. Tak ada yang diuji di dalam game.
export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Tier List, Boss & Build", en: "Tier List, Bosses & Builds" },
    update: {
      id: "Riwayat update Ascendia Online dari Discord resminya sejak dibuka untuk umum 27 November 2026: Gloomweaver, Floor 2, Sin of Wrath, Floor 3, beserta kodenya.",
      en: "The update history of Ascendia Online from its official Discord since it went public on 27 November 2026: Gloomweaver, Floor 2, Sin of Wrath, Floor 3, and the codes.",
    },
    panduan: {
      id: "Race, lineage, dan blessing terbaik menurut pemain, peta level Floor 3, dan lokasi dua boss rahasia.",
      en: "The best races, lineages and blessings according to players, Floor 3 monster levels, and where both secret bosses are.",
    },
  },
  diperbarui: "2026-12-20T03:40:00Z",
  ringkas: {
    id: "Ascendia Online adalah MMORPG di Roblox dari Joycade Studios, dengan dunia yang dibagi per floor dan terinspirasi dari Swordburst 2. Gamenya dibuka untuk umum 27 November 2026 dan sudah dikunjungi lebih dari 1,2 juta kali. Update besarnya keluar setiap Sabtu. Kodenya memberi race, lineage, dan blessing spins, atau drop rate 3x.",
    en: "Ascendia Online is an MMORPG on Roblox by Joycade Studios, with a world split into floors and inspired by Swordburst 2. It went public on 27 November 2026 and has passed 1.2 million visits. Big updates arrive every Saturday. Its codes give race, lineage and blessing spins, or a 3x drop rate.",
  },
  mendatang: [
    {
      sampai: "2026-12-20T13:27:00Z",
      id: ["GoatedCommunity berakhir 20 Desember, 20.27 WIB", "Kode ini memberi 25 Lineage Spins dan hanya berlaku 3 hari."],
      en: ["GoatedCommunity ends on 20 December, 13:27 UTC", "The code gives 25 Lineage Spins and only lasts 3 days."],
    },
    {
      sampai: "2026-12-23T03:37:00Z",
      id: ["LOVEYAGUYS dan AURAFIXMONDAY berakhir 23 Desember, 10.37 WIB", "LOVEYAGUYS memberi 15 Race Spins dan 15 Lineage Spins, AURAFIXMONDAY memberi 3x drops selama 25 menit. Jumlah pemakainya tidak dibatasi."],
      en: ["LOVEYAGUYS and AURAFIXMONDAY end on 23 December, 03:37 UTC", "LOVEYAGUYS gives 15 Race Spins and 15 Lineage Spins, and AURAFIXMONDAY gives 3x drops for 25 minutes. Neither has a limit on how many players can use it."],
    },
    {
      sampai: "2026-12-22T08:00:00Z",
      id: ["Isi Floor 3 masih ditambah", "Developer menulis konten baru untuk Floor 3 keluar tiap 2 hari, dan Hades extension kemungkinan besar hari Senin, 21 Desember."],
      en: ["Floor 3 is still growing", "The developer said more Floor 3 content arrives every 2 days, and that the Hades extension will most probably be on Monday, 21 December."],
    },
    {
      sampai: "2026-12-22T23:38:00Z",
      id: ["Lomba konten sampai 23 Desember, 06.38 WIB", "Buat video tentang gamenya dan kirim tautannya di Discord. 10 video dengan interaksi terbanyak mendapat Crowns, dan jumlah pengikutmu tidak berpengaruh."],
      en: ["Content contest until 22 December, 23:38 UTC", "Make a video about the game and submit the link on Discord. The 10 with the most engagement win Crowns, whatever your follower count."],
    },
  ],
  ejaan: [
    { kode: "LOVEYAGUYS", id: "LOVE, YA, dan GUYS disambung, huruf besar semua", en: "LOVE, YA and GUYS joined together, all capitals" },
    { kode: "AURAFIXMONDAY", id: "AURA, FIX, dan MONDAY disambung, huruf besar semua", en: "AURA, FIX and MONDAY joined together, all capitals" },
    { kode: "FLOOR3NEW", id: "FLOOR, angka 3, lalu NEW, tanpa spasi", en: "FLOOR, the number 3, then NEW, no spaces" },
    { kode: "WhoDecidedThat", id: "tiga kata disambung, tiap kata diawali huruf besar", en: "three words joined together, each with a capital letter" },
    { kode: "GoatedCommunity", id: "huruf G dan C besar, sisanya kecil", en: "a capital G and C, the rest in lower case" },
    { kode: "FADE", id: "semuanya huruf besar", en: "all capitals" },
  ],
  ditolak: {
    id: "Kodenya dimasukkan lewat Settings, lalu Codes. Beberapa kode cuma berlaku 1 sampai 3 hari, dan yang dibagikan di acara Discord dibatasi 500 pemakaian.",
    en: "Codes go in Settings, then Codes. Some only last 1 to 3 days, and the ones shared at Discord events are limited to 500 uses.",
  },
  tier: {
    judul: { id: "Race, Lineage, dan Blessing terbaik", en: "Best Races, Lineages and Blessings" },
    ket: {
      id: "Ini pendapat pemain, bukan tier list resmi. Daftarnya disusun pemain di forum panduan Discord resmi Ascendia dan terakhir diubah 15 Desember 2026, sebelum Floor 3 keluar.",
      en: "This is player opinion, not an official tier list. It was put together by players in the guide forum of Ascendia's official Discord and last changed on 15 December 2026, before Floor 3 came out.",
    },
    daftar: [
      { nama: { id: "Race", en: "Race" }, S: "Cyborg, Viltrumite", A: "Angel, Demon" },
      { nama: { id: "Lineage", en: "Lineage" }, S: "Otsutsuki, Hanma, Ackerman", A: "Gojo, Kamado" },
      { nama: { id: "Blessing", en: "Blessing" }, S: "Sin of Wrath, Godspeed", A: "Phoenix, Sunshine, Heavenly Restriction" },
    ],
    bawah: {
      id: "Sunshine naik ke S kalau dipasangkan dengan Divine Axe Rhitta. Yang ditaruh paling bawah: High Elf, Beastkin, Elf, dan Human untuk race; Tanaka, Ishi, dan Yamada untuk lineage; Thunder Breathing untuk blessing.",
      en: "Sunshine moves up to S when paired with the Divine Axe Rhitta. At the bottom of the list are High Elf, Beastkin, Elf and Human for races; Tanaka, Ishi and Yamada for lineages; and Thunder Breathing for blessings.",
    },
  },
  angka: [
    {
      judul: { id: "Build yang disarankan pemain", en: "Builds players recommend" },
      ket: { id: "Susunannya race, lineage, lalu blessing. Dari panduan pemain yang sama.", en: "Listed as race, lineage, then blessing. From the same player guide." },
      baris: [
        { nama: "Cyborg + Sin of Wrath", id: "Dengan lineage Ackerman atau Otsutsuki.", en: "With the Ackerman or Otsutsuki lineage." },
        { nama: "Viltrumite + Heavenly Restriction", id: "Dengan lineage Ackerman.", en: "With the Ackerman lineage." },
        { nama: "Viltrumite + Otsutsuki", id: "Dengan Sin of Wrath atau Godspeed.", en: "With Sin of Wrath or Godspeed." },
        { nama: { id: "Serangan jarak jauh", en: "Ranged" }, id: "Viltrumite, Ackerman atau Otsutsuki, dan Sin of Wrath. Tambahkan Divine Orb yang didapat dari Tusk.", en: "Viltrumite, Ackerman or Otsutsuki, and Sin of Wrath. Add the Divine Orb that drops from Tusk." },
      ],
    },
    {
      judul: { id: "Yang dilakukan tiap Blessing", en: "What each Blessing does" },
      ket: { id: "Angkanya ditulis pemain dari keterangan di dalam game, kecuali Star Platinum yang dari catatan developer. Bisa berubah di update berikutnya.", en: "The numbers were copied by players from the in-game descriptions, except Star Platinum, which is from the developer's notes. They may change in the next update." },
      baris: [
        { nama: "Sin of Wrath", id: "Skill aktifnya bertahan 30 detik dan memberi damage 2x senjatamu.", en: "Its active ability lasts 30 seconds and deals 2x your current weapon." },
        { nama: "Godspeed", id: "Bentuk khusus dengan 2x sprint speed dan 2x attack speed.", en: "A form with 2x sprint speed and 2x attack speed." },
        { nama: "Heavenly Restriction", id: "1.7x sprint speed, 1.6x damage, dan attack speed sampai 2x lewat skill tree. Skill aktif dari race dan lineage tidak bisa dipakai selama bentuk ini.", en: "1.7x sprint speed, 1.6x damage, and up to 2x attack speed through the skill tree. Active race and lineage skills are disabled in this form." },
        { nama: "Phoenix", id: "Saat mati, kamu bangkit lagi. Kalau sudah maksimal, health dan stamina kembali penuh. Ada juga mount Phoenix yang bisa terbang.", en: "You rise again when you die, with full health and stamina once maxed. It also comes with a flying Phoenix mount." },
        { nama: "Sunshine", id: "Sampai 20% damage resistance dan 1.8x damage boost.", en: "Up to 20% damage resistance and a 1.8x damage boost." },
        { nama: "Star Platinum", id: "Tidak memakai stamina. Stand bertahan 30 detik, dan butuh 10 detik tersimpan sebelum bisa dipanggil lagi.", en: "Uses no stamina. The stand lasts 30 seconds and needs 10 seconds stored before it can be summoned again." },
      ],
    },
    {
      judul: { id: "Kelebihan Race dan Lineage", en: "What the top Races and Lineages are good at" },
      ket: { id: "Menurut panduan pemain, 15 Desember 2026.", en: "According to the player guide, 15 December 2026." },
      baris: [
        { nama: "Cyborg", id: "Attack speed, damage, dan gerakan cepat. Tidak bisa dipakai bersama Heavenly Restriction.", en: "Attack speed, damage and mobility. It cannot be used with Heavenly Restriction." },
        { nama: "Viltrumite", id: "Damage.", en: "Damage." },
        { nama: "Angel", id: "Penyembuhan.", en: "Healing." },
        { nama: "Demon", id: "Damage, dengan skill yang mengambil kekuatan dari anggota party.", en: "Damage, with an ability that feeds on party members." },
        { nama: "Otsutsuki", id: "Damage dan life steal.", en: "Damage and life steal." },
        { nama: "Ackerman", id: "Damage terhadap boss.", en: "Damage against bosses." },
        { nama: "Gojo", id: "Pertahanan. Limitless membuatmu kebal 10 detik, dengan cooldown 70 detik kalau semua skill pengurang cooldown diambil.", en: "Defense. Limitless makes you invincible for 10 seconds, with a 70 second cooldown once every cooldown skill is taken." },
      ],
    },
    {
      judul: { id: "Semua boss Floor 3", en: "Every Floor 3 boss" },
      ket: { id: "Dari catatan update dan peta yang dibagikan developer, 20 Desember 2026.", en: "From the developer's update notes and map, 20 December 2026." },
      baris: [
        { nama: "Varkesh", id: "Level 120, di Sunken Observatory. Quest-nya diambil di kota, di sisi yang menghadap gurun.", en: "Level 120, at the Sunken Observatory. His quest starts in town, on the side facing the desert." },
        { nama: "Centaur", id: "Level 140, di Dragon Ruins.", en: "Level 140, at the Dragon Ruins." },
        { nama: "Sun Sphinx", id: "Level 146, di Dry Aqueduct. Quest-nya juga diambil di kota.", en: "Level 146, at the Dry Aqueduct. This quest starts in town too." },
        { nama: "Dune Worm", id: "Level 150, di Cliff Dunes. World boss ini bisa muncul tiap 30 menit atau dipanggil lewat Store. Ikut mengalahkannya memberi title Desert Hero.", en: "Level 150, at the Cliff Dunes. This world boss can rise every 30 minutes or be summoned from the Store. Helping to slay it gives the Desert Hero title." },
        { nama: "Anubis", id: "Level 160, boss terakhir floor ini di The Last Sun Dungeon. Mengalahkannya memberi title Desert Conqueror.", en: "Level 160, the floor's final boss in The Last Sun Dungeon. Defeating him gives the Desert Conqueror title." },
        { nama: "Minotaur Warlord", id: "Level 168, menunggu di Court of Apis di dalam dungeon yang sama.", en: "Level 168, waiting in the Court of Apis inside the same dungeon." },
        { nama: "Tusk", id: "Punya dungeon baru dengan drop rate 2 kali lipat dari Floor 2. Bicara dengan anggota Hunter Association di kota.", en: "Has a new dungeon with double his Floor 2 drop rates. Talk to the Hunter Association member in town." },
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
        { nama: "Beacon", id: "Oasis (tempat mulai), Dragon Ruins, Southern Dunes, dan Last Sun Gate, yang paling dekat dengan pintu The Last Sun Dungeon.", en: "Oasis (where you start), Dragon Ruins, Southern Dunes, and Last Sun Gate, the closest one to The Last Sun Dungeon door." },
        { nama: { id: "Monster dungeon", en: "Dungeon monsters" }, id: "Golden Beetle, Axe Minotaur, dan Hammer Minotaur.", en: "Golden Beetle, Axe Minotaur and Hammer Minotaur." },
        { nama: "Divine", id: "Staff of Anubis, Ra's Judgement, dan Riddle of the Sun.", en: "Staff of Anubis, Ra's Judgement and Riddle of the Sun." },
        { nama: { id: "Perlengkapan lain", en: "Other gear" }, id: "30 senjata dan 20 armor untuk level 102 sampai 174, 33 resep Forge, dan 13 material baru.", en: "30 weapons and 20 armors from level 102 to 174, 33 Forge recipes and 13 new materials." },
      ],
    },
    {
      judul: { id: "Level monster di gurun Floor 3", en: "Monster levels in the Floor 3 desert" },
      ket: { id: "Dari peta developer, 20 Desember 2026. Makin jauh dari kota, makin tinggi levelnya, jadi naiklah berurutan dari atas ke bawah.", en: "From the developer's map, 20 December 2026. The farther from town, the higher the level, so work your way down this list." },
      baris: [
        { nama: "Gilded Sandworm", id: "Level 102, yang paling dekat dengan kota.", en: "Level 102, the closest to town." },
        { nama: "Sandworm", id: "Level 106, banyak di sekitar Mirage Spring.", en: "Level 106, mostly around Mirage Spring." },
        { nama: "Scorpion", id: "Level 112.", en: "Level 112." },
        { nama: "Sand Viper", id: "Level 118.", en: "Level 118." },
        { nama: "Wasp", id: "Level 124.", en: "Level 124." },
        { nama: "Dunelance", id: "Level 130, di sekitar Dragon Ruins dan sesudahnya.", en: "Level 130, around the Dragon Ruins and beyond." },
        { nama: "Sand Golem", id: "Level 137, banyak di sekitar Dry Aqueduct.", en: "Level 137, mostly around the Dry Aqueduct." },
        { nama: "Rocknose", id: "Level 144.", en: "Level 144." },
        { nama: "Armored Armadillo", id: "Level 156, di ujung gurun dan di depan pintu The Last Sun Dungeon.", en: "Level 156, at the far end of the desert and in front of The Last Sun Dungeon door." },
        { nama: "Shadow", id: "Monarch bisa membangkitkan monster biasa di gurun ini sebagai shadow.", en: "Monarchs can raise the regular monsters of this desert as shadows." },
      ],
    },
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
    {
      judul: { id: "Boss rahasia Floor 2: The Crimson Knight", en: "Floor 2 secret boss: The Crimson Knight" },
      ket: { id: "Dulu bernama Igris, jadi panduan lama masih memakai nama itu. Syaratnya level 64 dan sudah mengalahkan Rimefang Alpha.", en: "It used to be called Igris, so older guides still use that name. You need level 64 and a win over Rimefang Alpha." },
      baris: [
        { nama: { id: "Langkah 1", en: "Step 1" }, id: "Dari Emberhold, pergi ke ujung danau di bawah jembatan.", en: "From Emberhold, go to the start of the lake under the bridge." },
        { nama: { id: "Langkah 2", en: "Step 2" }, id: "Ikuti bayangan menara yang terlihat di langit.", en: "Head for the tower, whose outline you can see in the sky." },
        { nama: { id: "Langkah 3", en: "Step 3" }, id: "Masuk dan aktifkan beacon kalau belum.", en: "Go inside and activate the beacon if you have not yet." },
        { nama: { id: "Langkah 4", en: "Step 4" }, id: "Naik tangga sampai ke kepala patung.", en: "Climb the stairs to the head of the statue." },
        { nama: { id: "Langkah 5", en: "Step 5" }, id: "Berdiri di depannya dan ketik \"Honor me\" di chat, atau diam beberapa detik.", en: "Stand in front of it and say \"Honor me\" in the chat, or stand still for a few seconds." },
        { nama: { id: "Hadiah", en: "Drops" }, id: "Crimson Broadsword dan Crimson Armor. Shadow Armor dengan 1180 health juga bisa keluar, tapi peluangnya cuma 0.01%.", en: "The Crimson Broadsword and Crimson Armor. Shadow Armor with 1180 health can drop too, but only at 0.01%." },
      ],
    },
    {
      judul: { id: "Dari level 1 sampai Floor 3", en: "From level 1 to Floor 3" },
      ket: { id: "Rute dari panduan pemain di Discord resminya, sedangkan syarat Floor 3 dari developer.", en: "The route from a player guide on the official Discord, with the Floor 3 requirement from the developer." },
      baris: [
        { nama: { id: "Awal", en: "Start" }, id: "Selesaikan tutorial, karena di situ kamu belajar cara naik level dan menempa senjata.", en: "Finish the tutorial. It teaches you how leveling and forging work." },
        { nama: { id: "Sesudah itu", en: "Next" }, id: "Kerjakan quest dari quest board sampai bertemu Lazy Dave, lalu ambil quest di area pantai.", en: "Do quests from the quest board until you meet Lazy Dave, then take the beach quests." },
        { nama: { id: "Level 15 sampai 20", en: "Level 15 to 20" }, id: "Pindah ke High Plateau. Ikuti jalan dari desa awal, belok kiri sesudah serigala, lalu panjat lewat parkour.", en: "Move to the High Plateau. Follow the trail from the starter village, go left past the wolves, then do the parkour up." },
        { nama: { id: "Level 30 sampai 40", en: "Level 30 to 40" }, id: "Masuk ke menara, kalahkan boss-nya kalau sanggup, lalu cari pintu menuju Floor 2.", en: "Enter the tower, fight the boss if you can, then look for the door to Floor 2." },
        { nama: { id: "Ke Floor 3", en: "To Floor 3" }, id: "Kalahkan Vaelrime, lalu attune World Gate di Floor 2. Musuh di sana mulai dari level 102.", en: "Beat Vaelrime, then attune Floor 2's World Gate. Enemies there start at level 102." },
        { nama: { id: "Batas level", en: "Level cap" }, id: "175 sejak Floor 3 keluar pada 20 Desember 2026. Sebelumnya 135.", en: "175 since Floor 3 came out on 20 December 2026. It was 135 before that." },
      ],
    },
    {
      judul: { id: "Pengaturan yang berguna untuk grinding", en: "Settings that help when grinding" },
      ket: { id: "Ditambahkan developer 17 Desember 2026.", en: "Added by the developer on 17 December 2026." },
      baris: [
        { nama: "Auto Skills", id: "Pilih skill mana yang dipakai otomatis, urutannya, dan berapa stamina yang dibutuhkan.", en: "Choose which skills to use, their order, and how much stamina they need." },
        { nama: "No Player Collision", id: "Pemain lain tidak bisa mendorongmu, termasuk saat kamu AFK.", en: "Other players can't push you around, even when you're AFK." },
        { nama: "Auto-Open Chests", id: "Peti terbuka sendiri.", en: "Chests open by themselves." },
      ],
    },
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
      id: ["Simpan kode drop rate untuk saat grinding", "FADE dan Rework memberi drop rate 3x selama 1 jam, AURAFIXMONDAY 25 menit, dan FLOOR3NEW 20 menit. Akhir pekan juga ada luck 2x untuk semua pemain, jadi waktu terbaik memakainya adalah Sabtu atau Minggu."],
      en: ["Save drop rate codes for a grind", "FADE and Rework give a 3x drop rate for 1 hour, AURAFIXMONDAY for 25 minutes and FLOOR3NEW for 20. Weekends also have 2x luck for everyone, so Saturday or Sunday is the best time to use them."],
    },
    {
      soal: "update",
      id: ["Server direstart saat update besar", "Developer menulis restart mendadak tidak akan terjadi lagi sesudah 17 Desember 2026. Update mingguan dijadwalkan hari Sabtu, tapi bisa molor: Floor 3 baru keluar Minggu pagi WIB."],
      en: ["Servers restart for big updates", "The developer wrote that sudden restarts are over after 17 December 2026. Weekly updates are planned for Saturday but can slip: Floor 3 arrived early on Sunday, UTC."],
    },
    {
      id: ["Divine Axe Rhitta punya stok", "Jumlahnya terbatas untuk semua pemain. Developer menulis akan menambah 10 setiap Sabtu kalau stoknya habis, bersama 5 tusk pet."],
      en: ["The Divine Axe Rhitta has limited stock", "Only so many exist across all players. The developer said 10 more are added every Saturday if none are left, along with 5 tusk pets."],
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
      id: ["Lihat sisa spin sebelum memakai kode", "Race dan Lineage spins menampilkan berapa spin lagi sampai Legendary terjamin, jadi kamu tahu seberapa dekat spin dari kode membawamu ke sana."],
      en: ["Check the spin counter before using a code", "Race and Lineage spins show how many are left until a guaranteed Legendary, so you can see how close the spins from a code will get you."],
    },
    {
      id: ["Kalau melihat orang curang", "Ketik /calladmin di dalam game untuk memanggil admin."],
      en: ["If you see someone cheating", "Type /calladmin in the game to call an admin."],
    },
  ],
  gambar: [],
};
