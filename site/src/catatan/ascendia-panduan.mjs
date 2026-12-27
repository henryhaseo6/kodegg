// Bagian panduan umum Ascendia Online dari ekspor Discord resminya 27 Des 2026: naik level sampai 200, event Krampus, lokasi boss Floor 2 dan
// Underworld, AFK, serta Market. Bahan: #general 26 dan 27 Des 2026 (jawaban moderator dan pemain), panel di dalam game dari screenshot
// di channel yang sama, dan klip pemain ke Underworld (22 Des 2026). Gambar dipotong tanpa chat dan nama pemain. Peta Floor 2 yang
// beredar tak jelas pembuatnya, jadi cuma ditulis ulang sebagai teks. Pendapat pemain ditandai begitu.
export const UKURAN = {"boss-skills":[604,604],"dunelance":[560,218],"forge-merge":[520,292],"i-aurora-scythe":[160,160],"i-baruka-ice-dagger":[160,160],"i-candy-cane-carver":[160,160],"i-candy-cane-rapier":[160,160],"i-crimson-armor":[160,160],"i-froststar":[160,160],"i-krampus-chainwarden":[160,160],"i-krampus-hammer":[160,160],"i-krampus-spear":[160,160],"i-krampuss-cape":[160,160],"i-nutcracker-captain":[160,160],"i-rose-sword":[160,160],"i-santas-sack":[160,160],"i-scepter":[160,160],"i-yule-axe":[160,160],"krampus-boss":[720,317],"krampus-drops":[546,365],"monarch-army":[720,316],"nutcracker":[560,389],"storage-bag":[618,450],"sun-collar":[401,235],"underworld-gate":[640,506],"underworld-portal":[640,558]};
export const g = (nama, id, en, penuh = false) => {
  const u = UKURAN[nama];
  if (!u) throw new Error("gambar Ascendia Online tidak dikenal: " + nama);
  return { src: `/assets/catatan/ascendia-online/${nama}.webp`, lebar: u[0], tinggi: u[1], id, en, penuh };
};
export const n = (id, en) => ({ id, en });

export const buildSingkat = {
  judul: n("Build yang disarankan pemain", "Builds players recommend"),
  ket: n("Susunannya race, lineage, lalu blessing. Yang paling sering disebut di Discord resminya, 26 dan 27 Desember 2026.", "Listed as race, lineage, then blessing. The ones named most on the official Discord, 26 and 27 December 2026."),
  baris: [
    { kelas: "builds", nama: "Cyborg + Otsutsuki + Sin of Wrath", id: "Paling serbaguna, dengan life steal. Ganti Otsutsuki dengan Ackerman kalau mau lebih sakit ke boss.", en: "The most versatile, with life steal. Swap Otsutsuki for Ackerman if you want more boss damage." },
    { kelas: "builds", nama: "Monarch + Ackerman + Heavenly Restriction", id: "Serangan biasa terkuat ke boss, kalau kamu punya race Monarch.", en: "The strongest basic attacks on bosses, if you own the Monarch race." },
    { nama: "Viltrumite + Ackerman + Heavenly Restriction", id: "Gaya main yang sama dengan race yang bisa terbang.", en: "The same playstyle with a race that can fly." },
    { nama: n("Serangan jarak jauh", "Ranged"), id: "Viltrumite, Ackerman atau Otsutsuki, dan Sin of Wrath, ditambah Orb of Magic dari Tusk.", en: "Viltrumite, Ackerman or Otsutsuki, and Sin of Wrath, plus the Orb of Magic from Tusk." },
  ],
};

export const krampus = {
  judul: n("Event Natal dan Krampus", "The Christmas event and Krampus"),
  ket: n("Lantai Natal masih buka saat kami cek terakhir, 27 Desember 2026, walaupun jadwal di halaman event Roblox-nya sudah lewat. Developer belum menulis tanggal akhirnya.", "The Christmas floor was still open when we last checked on 27 December 2026, even though the time on its Roblox event page has passed. The developer has not given an end date."),
  baris: [
    { nama: n("Cara masuk", "How to get in"), id: "Mulai level 15, lewat Menu lalu Travel.", en: "From level 15, through Menu and then Travel." },
    { kelas: "gear", nama: "Krampus", id: "Boss level 150 yang muncul lagi sekitar 1 menit sesudah kalah. Kamu harus memberi 600.000 damage supaya kill-nya dihitung.", en: "A level 150 boss who returns about 1 minute after each defeat. You need to deal 600,000 damage for the kill to count." },
    { nama: "Candys", id: "Tiap kill memberi 1.000. Cape harganya 25.000 dan Santa's Sack 60.000, dan stat keduanya sekarang sama.", en: "Each kill gives 1,000. Capes cost 25,000 and Santa's Sack 60,000, and their stats are the same right now." },
    { kelas: "gear", nama: "Drop", id: "5 item Divine dengan peluang dasar 0,1%, dan 9 Legendary dengan 1%.", en: "5 Divine items at a base rate of 0.1%, and 9 Legendaries at 1%." },
    { nama: n("Terpental terus?", "Getting knocked back?"), id: "Skill Prideful tidak menahan Krampus, jadi jangan tinggalkan karaktermu AFK di sini.", en: "The Prideful skill does not stop Krampus, so don't leave your character AFK here." },
  ],
};

export const naikLevel = {
  judul: n("Dari level 1 sampai 200", "From level 1 to 200"),
  ket: n("Rute dari panduan pemain dan jawaban moderator di Discord resminya. Batas levelnya sekarang 200: layar stat dan kartu item di dalam game sudah sampai di sana.", "The route from a player guide and moderators' answers on the official Discord. The level cap is now 200, as in-game stat screens and item cards show."),
  baris: [
    { nama: n("Level 1 sampai 15", "Level 1 to 15"),
      langkah: {
        id: ["Selesaikan tutorial, karena di situ kamu belajar naik level dan menempa senjata.", "Kerjakan quest board sampai bertemu Lazy Dave.", "Lanjut ke quest di area pantai."],
        en: ["Finish the tutorial, which teaches you leveling and forging.", "Work through the quest board until you meet Lazy Dave.", "Move on to the beach quests."],
      },
      id: "Ikuti ceritanya saja di bagian ini.", en: "Just follow the story here." },
    { nama: n("Level 15 sampai 40", "Level 15 to 40"),
      langkah: {
        id: ["Ikuti jalan dari desa awal, belok kiri sesudah serigala, lalu panjat lewat parkour ke High Plateau.", "Teruskan cerita dan quest di sana.", "Masuk ke menara dan lewati labirinnya. Miniboss di sana adalah Vorgath.", "Buka pintu berikutnya, turun tangga di ruang gelap, lalu kalahkan boss lantai untuk keluar ke Floor 2."],
        en: ["Follow the trail from the starter village, go left past the wolves, then do the parkour up to the High Plateau.", "Keep doing the story and quests there.", "Enter the tower and get through the maze. The miniboss there is Vorgath.", "Go through the next door, down the stairs in the dark room, then beat the floor boss to leave for Floor 2."],
      },
      id: "Kalau Floor 2 masih terkunci, selesaikan ceritanya dan kalahkan Lazy, the Golem, lalu keluar lewat portalnya.", en: "If Floor 2 stays locked, finish the story and beat Lazy, the Golem, then leave through the portal." },
    { nama: n("Level 40 sampai 70", "Level 40 to 70"), id: "Lawan Vespera di Floor 1 bersama pemain lain. Ia muncul lagi tiap 3 menit. Moderator menyarankan tetap di sini sampai level 60-70, sedangkan yang lain bertahan sampai 85.", en: "Fight Vespera on Floor 1 with other players. She respawns every 3 minutes. One moderator suggests staying until level 60-70, another until 85." },
    { nama: n("Level 70 sampai 190", "Level 70 to 190"), id: "Pindah ke Floor 2. Kerjakan quest board menara sambil melawan Vaelrime, tambahkan The Crimson Knight sekitar level 100, lalu Sin of Pride sekitar level 125.", en: "Move to Floor 2. Run the tower's quest board while fighting Vaelrime, add the Crimson Knight around level 100, then Sin of Pride around level 125." },
    { nama: n("Level 190 sampai 200", "Level 190 to 200"), id: "Overlord di Underworld, atau tetap di Floor 2 kalau damage-mu belum cukup.", en: "The Overlord in the Underworld, or stay on Floor 2 if your damage isn't there yet." },
    { nama: n("Apakah Floor 3 bagus untuk EXP?", "Is Floor 3 good for EXP?"), id: "Pendapatnya terbagi. Beberapa moderator menyuruh menghindarinya, sedangkan pemain dengan damage besar atau satu grup naik cepat di sana mulai level 135. Developer juga sudah menaikkan XP Floor 3 lewat balance update tak lama sesudah update Hades.", en: "Opinions are split. Some moderators say to avoid it, while players with strong damage or a group level fast there from level 135. The developer also raised Floor 3 XP in a balance update shortly after the Hades update." },
    { nama: n("Memakai boost EXP 3x", "Using the 3x EXP boost"), id: "Nyalakan saat kamu berpindah dari satu boss ke boss lain, bukan saat menunggu satu boss muncul lagi.", en: "Turn it on while you rotate between bosses, not while you wait for one to respawn." },
    { nama: n("Batas level", "Level cap"), id: "200. Sebelumnya 135, lalu 175 waktu Floor 3 keluar pada 20 Desember 2026. Tiap level menambah 5 health.", en: "200. It used to be 135, then 175 when Floor 3 came out on 20 December 2026. Every level adds 5 health." },
  ],
};

export const lokasi = {
  judul: n("Lokasi boss Floor 2", "Where the Floor 2 bosses are"),
  ket: n("Dirangkum dari jawaban pemain dan panel boss di dalam game. Arahnya dihitung dari kota Emberhold.", "Pieced together from players' answers and the boss panels in the game. Directions are from the town of Emberhold."),
  baris: [
    { nama: "Rimefang Alpha", id: "Di barat daya. Kalahkan ini dulu, karena dinding kabut ke danau es dan menara baru terbuka sesudahnya.", en: "South-west. Beat this one first, because the fog wall to the ice lake and the tower only opens afterwards." },
    { nama: "Vaelrime", id: "Naga es di puncak menara timur laut. Menurut pemain, boss Floor 2 yang paling mudah untuk AFK. Mengalahkannya juga membuka jalan ke Floor 3.", en: "The ice dragon at the top of the north-east tower. Players call it the easiest Floor 2 boss to AFK. Beating it also opens the way to Floor 3." },
    { nama: "The Crimson Knight", id: "Di dalam menara yang sama. Caranya ada di bagian boss rahasia Floor 2.", en: "Inside the same tower. The steps are in the Floor 2 secret boss section." },
    { nama: "Sin of Pride", id: "Level 125, di The Sunlit Tavern di barat laut. Beacon terdekatnya Tavern Shore. Menjatuhkan skill Prideful dan Divine Axe Rhitta, masing-masing 0,1%. Rhitta punya stok: kalau panelnya menulis 0 RHITTA LEFT, kapaknya tidak bisa jatuh sampai stoknya ditambah.", en: "Level 125, at The Sunlit Tavern in the north-west. The nearest Beacon is Tavern Shore. Drops the Prideful skill and the Divine Axe Rhitta, at 0.1% each. Rhitta has limited stock: when the panel says 0 RHITTA LEFT, the axe can't drop until more is added." },
    { nama: "Tusk", id: "Level 100, di gua di balik gunung Rimefang. Pemain memanggilnya dengan berdiri di lingkaran dan mengetik \"arise\" sekali. Jangan diulang terus, karena ada pemain yang ditegur Roblox. Dungeon Tusk di Floor 3 tidak butuh ini, menurut seorang pemain. Menjatuhkan Orb of Magic dan tusk pet, yang stoknya terbatas.", en: "Level 100, in the cave behind Rimefang's mountain. Players summon him by standing on the circle and typing \"arise\" once. Don't repeat it, as some players got a Roblox warning. The Tusk dungeon on Floor 3 doesn't need this, according to one player. Drops the Orb of Magic and the tusk pet, which has limited stock." },
    { nama: "Skaldris", id: "Di danau tenggara. Ini world boss, jadi ia tidak selalu ada. Bahan darinya dipakai untuk menempa Hermes' Wings.", en: "At the south-east lake. This is a world boss, so it is not always there. Its materials are used to forge Hermes' Wings." },
  ],
};

export const underworld = {
  judul: n("Jalan ke The Underworld", "The way to The Underworld"),
  ket: n("Dari klip seorang pemain, 22 Desember 2026. Cerberus dan Overlord ada di sini.", "From a player's clip, 22 December 2026. Cerberus and the Overlord are down here."),
  baris: [
    { nama: n("Rute", "Route"),
      langkah: {
        id: ["Travel ke Beacon Southern Dunes di Floor 3.", "Naik mount ke arah barat, lalu barat laut, melewati gurun dan tulang-tulang raksasa.", "Cari batu merah tinggi yang berdiri berdekatan, lalu masuk lewat celahnya.", "Ikuti guanya sampai portal yang menyala merah."],
        en: ["Travel to the Southern Dunes Beacon on Floor 3.", "Ride west, then north-west, across the desert and past the giant bones.", "Look for tall red rocks standing close together and go in through the gap.", "Follow the cave to the glowing red portal."],
      },
      foto: [g("underworld-gate", "Batu merah tinggi di depan gua.", "The tall red rocks in front of the cave."), g("underworld-portal", "Portal di ujung gua.", "The portal at the end of the cave.")],
      id: "Kamu cuma perlu lewat sini sekali. Sesudah Beacon di bawah menyala, kamu bisa langsung Travel ke sana.", en: "You only need to do this once. After you attune the Beacon down there, you can Travel straight to it." },
    { nama: "Cerberus", id: "Kalahkan dulu. Menurut pemain, gerbang ke Overlord baru terbuka sesudahnya. Menjatuhkan S chest.", en: "Beat him first. Players say the gate to the Overlord only opens afterwards. Drops an S chest." },
    { nama: "Overlord", id: "Menjatuhkan Scepter of the Underworld, Caldera, dan S chest.", en: "Drops the Scepter of the Underworld, Caldera and an S chest." },
  ],
};

export const afk = {
  judul: n("AFK dan pengaturan grinding", "AFK and grinding settings"),
  ket: n("AFK diizinkan dengan fitur bawaan gamenya, di satu akun. Buka Settings, lalu Gameplay, dan cari bagian Farming.", "AFK is allowed with the game's own features, on one account. Open Settings, then Gameplay, and look for Farming."),
  baris: [
    { nama: "Auto M1", id: "Mengeluarkan senjata, menghadap musuh yang terjangkau, dan terus menyerang.", en: "Draws your weapon, faces enemies in reach and keeps swinging." },
    { nama: "Auto Skills", id: "Pilih skill mana yang dipakai otomatis, urutannya, dan berapa stamina yang dibutuhkan. Taruh penyembuhan paling atas, dan jangan masukkan skill yang membuatmu berpindah tempat.", en: "Choose which skills to use, their order, and how much stamina they need. Put your heal on top and leave out skills that move you." },
    { nama: "Auto-Rejoin", id: "Masuk lagi sebelum kamu dikeluarkan karena diam. Seharusnya kembali ke tempat yang sama, tapi banyak pemain melapor malah muncul di Beacon. Jadi jangan mengandalkannya untuk AFK semalaman.", en: "Rejoins before you are kicked for idling. It should put you back on the same spot, but many players report ending up at a Beacon. Don't rely on it for AFK overnight." },
    { nama: "No Player Collision", id: "Pemain lain tidak bisa mendorongmu, termasuk saat kamu AFK.", en: "Other players can't push you around, even when you're AFK." },
    { nama: "Auto-Open Chests", id: "Peti terbuka sendiri.", en: "Chests open by themselves." },
    { nama: n("Tempat AFK", "Where to AFK"), id: "Vespera di level rendah, lalu Vaelrime. Untuk The Crimson Knight dan Sin of Pride, pemain memakai skill Prideful supaya tidak terpental. Developer pernah menulis hadiah pelan-pelan turun kalau kamu terlalu lama di satu tempat, jadi pindahlah sesekali.", en: "Vespera at low levels, then Vaelrime. For the Crimson Knight and Sin of Pride, players use the Prideful skill so they don't get knocked away. The developer once wrote that rewards slowly drop if you stay in one place, so move around now and then." },
    { nama: n("Yang dilarang", "What is not allowed"), id: "Farming dengan banyak akun sekaligus. Soal auto clicker dari luar gamenya, jawaban di Discord berbeda-beda, jadi lebih aman memakai Auto M1.", en: "Farming with several accounts at once. Answers on Discord differ about outside auto clickers, so Auto M1 is the safer choice." },
  ],
};

export const pasar = {
  judul: n("Market, Crowns, dan Marks", "Market, Crowns and Marks"),
  ket: n("Dibaca dari layar Market di dalam game dan jawaban pemain, 26 dan 27 Desember 2026.", "Read from the Market screens in the game and players' answers, 26 and 27 December 2026."),
  baris: [
    { nama: n("Pajak jual", "Selling tax"), id: "5%. Item yang terjual 1.900 Crowns memberimu 1.805.", en: "5%. An item sold for 1,900 Crowns pays you 1,805." },
    { nama: n("Jumlah barang", "Listings"), id: "6 barang sekaligus, masing-masing selama 12 jam.", en: "6 at a time, for 12 hours each." },
    { nama: n("Mengambil hasilnya", "Collecting the money"), id: "Hasil penjualan masuk ke Mailbox, di Menu lalu Players.", en: "Sales land in your Mailbox, under Menu and then Players." },
    { nama: n("Membatalkan tawaran", "Cancelling an offer"), id: "Buka Market, Negotiations, lalu Outgoing.", en: "Open Market, Negotiations, then Outgoing." },
    { nama: "Crowns", id: "Sumber yang paling sering disebut pemain adalah menjual drop boss dan Divine Crystal. Harga drop Krampus turun terus karena semua orang memburunya, jadi cek Market dulu.", en: "Players mostly earn them by selling boss drops and Divine Crystals. Prices for Krampus drops keep falling because everyone farms him, so check the Market first." },
    { nama: "Marks", id: "Datang sendiri selama kamu mengalahkan boss. Marks dipakai untuk upgrade senjata.", en: "They come in as you beat bosses, and you spend them on weapon upgrades." },
  ],
};
