// Bagian panduan umum Ascendia Online dari ekspor Discord resminya 27 Des 2026: ringkasan level dan boss, event Krampus,
// AFK, serta Market. Bahan: #general 26 dan 27 Des 2026 (jawaban moderator dan pemain), panel di dalam game dari screenshot
// di channel yang sama. Rinciannya di ascendia-topik.mjs dan ascendia-rute.mjs. Gambar dipotong tanpa chat dan nama pemain. Peta Floor 2 yang
// beredar tak jelas pembuatnya, jadi cuma ditulis ulang sebagai teks. Pendapat pemain ditandai begitu.
export const UKURAN = {"boss-skills":[604,604],"dunelance":[560,218],"emberhold-gate":[480,422],"forge-merge":[520,292],"frost-breath":[400,404],"high-plateau":[620,299],"i-aurora-scythe":[160,160],"i-baruka-ice-dagger":[160,160],"i-candy-cane-carver":[160,160],"i-candy-cane-rapier":[160,160],"i-crimson-armor":[160,160],"i-crimson-helm":[160,160],"i-froststar":[160,160],"i-krampus-chainwarden":[160,160],"i-krampus-hammer":[160,160],"i-krampus-spear":[160,160],"i-krampuss-cape":[160,160],"i-nutcracker-captain":[160,160],"i-rhitta":[160,160],"i-rose-sword":[160,160],"i-santas-sack":[160,160],"i-scepter":[160,160],"i-yule-axe":[160,160],"krampus-boss":[720,317],"krampus-drops":[546,365],"monarch-army":[720,316],"nutcracker":[560,389],"quest-board":[420,346],"rulers-authority":[400,366],"stats-200":[560,256],"storage-bag":[618,450],"sun-collar":[401,235],"tower-gate":[640,383],"underworld-gate":[640,506],"underworld-portal":[640,558],"vespera-grave":[300,467],"wasp":[530,250]};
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
  ket: n("Rute dari panduan pemain dan jawaban moderator di Discord resminya. Langkah lengkapnya ada di halaman topiknya.", "The route from a player guide and moderators' answers on the official Discord. The full steps are on the topic page."),
  baris: [
    { kelas: "leveling", nama: n("Level 1 sampai 40", "Level 1 to 40"), id: "Ikuti cerita dan quest di Floor 1: desa awal, pantai, lalu High Plateau dan menaranya.", en: "Follow the story and quests on Floor 1: the starter village, the beach, then the High Plateau and its tower." },
    { nama: n("Level 40 sampai 70", "Level 40 to 70"), id: "Lawan Vespera di Floor 1 bersama pemain lain. Ia muncul lagi tiap 3 menit. Ada juga yang bertahan di sini sampai level 85.", en: "Fight Vespera on Floor 1 with other players. She respawns every 3 minutes. Some stay here until level 85." },
    { kelas: "leveling", nama: n("Level 70 sampai 190", "Level 70 to 190"), id: "Pindah ke Floor 2. Kerjakan quest board menara sambil melawan Vaelrime, tambahkan The Crimson Knight sekitar level 100, lalu Sin of Pride sekitar level 125.", en: "Move to Floor 2. Run the tower's quest board while fighting Vaelrime, add the Crimson Knight around level 100, then Sin of Pride around level 125." },
    { nama: n("Level 190 sampai 200", "Level 190 to 200"), id: "Overlord di Underworld, atau tetap di Floor 2 kalau damage-mu belum cukup.", en: "The Overlord in the Underworld, or stay on Floor 2 if your damage isn't there yet." },
    { nama: n("Batas level", "Level cap"), id: "200. Sebelumnya 135, lalu 175 waktu Floor 3 keluar pada 20 Desember 2026.", en: "200. It used to be 135, then 175 when Floor 3 came out on 20 December 2026." },
  ],
};

export const lokasi = {
  judul: n("Boss tiap floor", "Bosses on every floor"),
  ket: n("Ringkasan lokasinya. Cara memanggil boss rahasia, drop, dan jalan ke The Underworld ada di halaman topiknya.", "A summary of where they are. How to summon the secret bosses, their drops and the way to The Underworld are on the topic page."),
  baris: [
    { kelas: "bosses", nama: "Vespera", id: "Boss rahasia Floor 1, di bawah makam bernisan patah di High Plateau. Mulai level 30.", en: "The Floor 1 secret boss, under the grave with the broken tombstone on the High Plateau. From level 30." },
    { nama: "Rimefang Alpha", id: "Floor 2, di barat daya kota Emberhold. Kalahkan ini dulu supaya jalan ke danau es dan menara terbuka.", en: "Floor 2, south-west of the town of Emberhold. Beat this one first to open the way to the ice lake and the tower." },
    { nama: "Vaelrime", id: "Floor 2, di puncak menara timur laut. Mengalahkannya membuka jalan ke Floor 3.", en: "Floor 2, at the top of the north-east tower. Beating it opens the way to Floor 3." },
    { kelas: "bosses", nama: "The Crimson Knight", id: "Boss rahasia Floor 2, dulu bernama Igris, di dalam menara yang sama. Mulai level 64.", en: "The Floor 2 secret boss, once called Igris, inside the same tower. From level 64." },
    { nama: "Sin of Pride", id: "Level 125, di The Sunlit Tavern di barat laut Floor 2. Dulu bernama Escanor.", en: "Level 125, at The Sunlit Tavern in the north-west of Floor 2. Once called Escanor." },
    { nama: "Tusk", id: "Level 100, di gua di bawah bukit Rimefang, dan di dungeon sendiri di Floor 3.", en: "Level 100, in the cave under Rimefang's hill, and in his own dungeon on Floor 3." },
    { nama: n("Boss Floor 3", "Floor 3 bosses"), id: "Varkesh (120), Centaur (140), Sun Sphinx (146), world boss Dune Worm (150), Anubis (160), dan Minotaur Warlord (168).", en: "Varkesh (120), Centaur (140), Sun Sphinx (146), the world boss Dune Worm (150), Anubis (160) and Minotaur Warlord (168)." },
    { kelas: "bosses", nama: "Cerberus, Overlord", id: "Di The Underworld, di bawah gurun Floor 3. Pintunya di tepi barat gurun.", en: "In The Underworld, beneath the Floor 3 desert. The way down is on the desert's western edge." },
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
    { nama: n("Tempat AFK", "Where to AFK"), id: "Vespera di level rendah, lalu Vaelrime. Keduanya masih bisa mementalkanmu menurut sebagian pemain. Untuk The Crimson Knight dan Sin of Pride, pemain memakai skill Prideful supaya tidak terpental. Developer pernah menulis hadiah pelan-pelan turun kalau kamu terlalu lama di satu tempat, jadi pindahlah sesekali.", en: "Vespera at low levels, then Vaelrime. Some players say both can still knock you back. For the Crimson Knight and Sin of Pride, players use the Prideful skill so they don't get knocked away. The developer once wrote that rewards slowly drop if you stay in one place, so move around now and then." },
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
