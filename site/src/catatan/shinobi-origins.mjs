// Catatan KodeGG untuk Shinobi Origins (Roblox, Anime Core Studio). Bahan: #change-logs, #updates, #announcements, dan
// #codes Discord resminya (7 sampai 22 Des 2026 18.47 UTC, diekspor dan diteruskan pemilik situs; kodenya di
// worker/src/riwayat-shinobi.mjs), serta event dan deskripsi resminya di Roblox (API publik, 21 Des 2026).
//
// Nama jurus, boss, bloodline, dan item verbatim. Developer menulis satu nama dengan beberapa ejaan (Suzanu/Susanoo/
// Susanoo quest, Shukako/Shikaku); yang dipakai ejaan catatan patch terakhir. Yang sudah diubah sesudahnya ditulis versi
// terakhirnya: latihan Suzanu (hotfix 19 Des menulis 5 kemenangan berjeda 20 menit, patch 20 Des menggantinya jadi 3
// latihan tanpa jeda), jalur Kuromu/Shikaku/Suzanu (skill tree, pindah ke Mastery 22 Des), Phase Shift (tak lagi memantulkan serangan boss), dan drop Kuromu Mode (1% jadi 1,45%).
// Sengaja TIDAK ditulis: harga Robux, bundle, dan urusan staff. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Bloodline, Boss, Raid & Suzanu", "Bloodlines, Bosses, Raids & Suzanu"),
    update: t(
      "Semua update Shinobi Origins sejak rilis Desember 2026, dari Update 1 dengan Sand Village sampai patch terbarunya, beserta kodenya.",
      "Every Shinobi Origins update since its December 2026 release, from Update 1 with the Sand Village to the latest patch, with the codes.",
    ),
    panduan: t(
      "Rarity Bloodline dan pity Spins, drop tiap boss, cara masuk Kuromu Raid, membuka Suzanu, dan aturan PvP.",
      "Bloodline rarities and Spin pity, boss drops, how to enter the Kuromu Raid, unlocking Suzanu, and PvP rules.",
    ),
  },
  diperbarui: "2026-12-24T18:17:00Z",
  ringkas: t(
    "Shinobi Origins adalah action RPG bertema ninja di Roblox dari Anime Core Studio. Kamu memutar Spins untuk mendapat elemen dan Bloodline, lalu naik level lewat misi, boss, dan raid. Gamenya dibuka ulang 13 Desember 2026, dan Update 1 menyusul enam hari kemudian. Kodenya kebanyakan memberi Spins dan 2x Luck.",
    "Shinobi Origins is a ninja action RPG on Roblox by Anime Core Studio. You use Spins to get elements and a Bloodline, then level up through missions, bosses and raids. The game reopened on 13 December 2026, and Update 1 followed six days later. Most codes give Spins and 2x Luck.",
  ),
  mendatang: [
    {
      sampai: "2026-12-25T02:00:00Z",
      id: ["Christmas Update, 25 Desember 06.00 WIB", "Jamnya dari pengumuman developer pada 24 Desember, satu jam sesudah event-nya mulai di Roblox. Halaman event resminya menyebut event Natal, boss baru, dan item eksklusif."],
      en: ["Christmas Update, 24 December 23:00 UTC", "The time comes from the developer's 24 December announcement, one hour after the event starts on Roblox. The official event page lists a Christmas event, a new boss and exclusive items."],
    },
    {
      sampai: "2026-12-28T23:00:00Z",
      id: ["Event Tahun Baru, 28 Desember 18.00 WIB", "Sudah dijadwalkan di halaman event resminya sampai 29 Desember pukul 06.00 WIB. Isinya belum diumumkan."],
      en: ["New Year event, 28 December 11:00 UTC", "It is scheduled on the official event page until 23:00 UTC the same day. What it brings has not been announced."],
    },
  ],
  ejaan: [
    { kode: "SRRYFORSHUTDOWN", id: "SRRY tanpa huruf O. Ini kode lain, bukan SORRYFORSHUTDOWN", en: "SRRY without the O. It is a different code from SORRYFORSHUTDOWN" },
    { kode: "SUZANOAWAITED", id: "SUZANO memakai huruf Z, bukan SUSANOO", en: "SUZANO is spelled with a Z, not SUSANOO" },
    { kode: "THELASTSHUTDOWN", id: "dengan THE di depan. LASTSHUTDOWN tanpa THE adalah kode lain", en: "with THE in front. LASTSHUTDOWN without THE is a different code" },
    { kode: "BUGFIX", id: "BUGFIX, BUGFIXES, dan ALLBUGFIXES adalah tiga kode berbeda", en: "BUGFIX, BUGFIXES and ALLBUGFIXES are three different codes" },
    { kode: "400KFAV", id: "FAV saja, bukan FAVORITES seperti kode 100KFAVORITES", en: "just FAV, not FAVORITES as in the code 100KFAVORITES" },
    { kode: "550VISITS", id: "angkanya 550 saja, tanpa huruf K", en: "just the number 550, without a K" },
    { kode: "SWALLOWLOVEU", id: "berakhir dengan satu huruf U, bukan YOU", en: "it ends in a single U, not YOU" },
  ],
  ditolak: t(
    "Kemungkinan besar kamu belum masuk grup Roblox gamenya, Anime Core Studio. Sejak Update 1 pada 19 Desember 2026, kode hanya jalan untuk anggota grup itu. Beberapa kode juga cuma berlaku 1 sampai 7 hari.",
    "You have most likely not joined the game's Roblox group, Anime Core Studio. Since Update 1 on 19 December 2026, codes only work for members of that group. Some codes also last only 1 to 7 days.",
  ),
  angka: [
    {
      judul: t("Semua Bloodline dan rarity-nya", "Every Bloodline and its rarity"),
      ket: t("Dari log rilis dan catatan Update 1 developer. Peluang pastinya bisa dilihat di Bloodline Rarity List di dalam game.", "From the developer's release log and Update 1 notes. The exact odds are in the Bloodline Rarity List inside the game."),
      baris: [
        { nama: "Mythic", id: "Akuma Itochi, Akuma Sazuke, dan Akuma Obuto. Peluang ketiganya digabung 0,5% sejak hotfix 19 Desember.", en: "Akuma Itochi, Akuma Sazuke and Akuma Obuto. Together they have a 0.5% chance since the 19 December hotfix." },
        { nama: "Legendary", id: "Golden Sand.", en: "Golden Sand." },
        { nama: "Epic", id: "Byakugen. Gentle Palm menguras Chakra musuh.", en: "Byakugen. Gentle Palm drains the enemy's Chakra." },
        { nama: "Rare", id: "Lava dan Mokuto. Wood Bind dari Mokuto membuat musuh menerima 10% damage tambahan.", en: "Lava and Mokuto. Mokuto's Wood Bind makes enemies take 10% extra damage." },
        { nama: "Uncommon", id: "Hoyoto.", en: "Hoyoto." },
        { nama: "Common", id: "Saara.", en: "Saara." },
        { nama: "Immortal", id: "Datang di Update 1, tapi catatannya tidak menyebut rarity-nya. Curse Connection menandai target setelah 5 pukulan, atau 4 dengan Blood Bond di skill tree. Ritual memantulkan 60% damage yang kamu terima.", en: "Arrived in Update 1, but the notes do not name its rarity. Curse Connection marks a target after 5 hits, or 4 with Blood Bond from the skill tree. Ritual reflects 60% of the damage you take." },
      ],
    },
    {
      judul: t("Spins: pity dan cara menghematnya", "Spins: pity and how to waste fewer"),
      ket: t("Dari log rilis, Update 1, dan hotfix 19 Desember 2026.", "From the release log, Update 1 and the 19 December 2026 hotfix."),
      baris: [
        { nama: "Pity", id: "Epic di putaran ke-100, Legendary di ke-200, dan Mythic di ke-800.", en: "Epic at 100 spins, Legendary at 200 and Mythic at 800." },
        { nama: "Preferred Bloodline", id: "Klik satu Bloodline di daftar rarity, dan peluangnya naik 1,5x di dalam rarity-nya.", en: "Click a Bloodline in the rarity list to raise its chance 1.5x within its rarity." },
        { nama: "SKIP", id: "Tandai Legendary atau Mythic yang tidak kamu incar. Auto Spin tidak akan berhenti di situ.", en: "Mark a Legendary or Mythic you do not want. Auto Spin will not stop on it." },
        { nama: "Auto Spin", id: "Satu klik memutar terus sampai dapat Bloodline Legendary.", en: "One click keeps rolling until you get a Legendary Bloodline." },
        { nama: t("Kode 2x Luck", "2x Luck codes"), id: "Cuma jalan 5 sampai 60 menit, jadi tukarkan saat kamu siap memutar Spins.", en: "They only last 5 to 60 minutes, so redeem them when you are ready to roll." },
      ],
    },
    {
      judul: t("Lima elemen dan jurusnya", "The five elements and their jutsus"),
      ket: t("Tiap elemen punya 3 jutsu, dan sejak Update 1 damage-nya mengikuti rarity. Angkanya dari patch 15 dan 19 Desember 2026.", "Each element has 3 jutsus, and since Update 1 its damage scales with rarity. Numbers come from the 15 and 19 December 2026 patches."),
      baris: [
        { nama: "Lightning (Legendary)", id: "Serangannya punya 25% peluang memperlambat musuh. Cooldown Kyrin 24 detik.", en: "Its attacks have a 25% chance to slow enemies. Kyrin has a 24-second cooldown." },
        { nama: "Wind (Rare)", id: "Wind Blade mendorong musuh lebih jauh.", en: "Wind Blade pushes enemies farther." },
        { nama: "Fire (Uncommon)", id: "Fire Breath punya cooldown 17 detik, dan bola yang di-charge maksimal 3,5x ukurannya.", en: "Fire Breath has a 17-second cooldown, and its charged ball grows to 3.5x at most." },
        { nama: "Water (Common)", id: "Water Pump menjangkau 88 studs.", en: "Water Pump reaches 88 studs." },
        { nama: "Earth (Common)", id: "Catatan patch-nya belum menyebut perubahan apa pun.", en: "No patch notes have changed it so far." },
      ],
    },
    {
      judul: t("Semua boss dan drop-nya", "Every boss and its drops"),
      ket: t("Level dari log rilis 13 Desember, drop dari catatan sampai 20 Desember 2026. Drop diundi terpisah untuk tiap pemain, dan 2x Drops ikut berlaku.", "Levels come from the 13 December release log, drops from notes up to 20 December 2026. Drops are rolled separately for each player, and 2x Drops counts."),
      baris: [
        { nama: "Kisumo", id: "Level 11.", en: "Level 11." },
        { nama: "Zaruto", id: "Level 30. Peluang 35% memberi Kuromu Chakra, kunci ke Kuromu Raid. Berubah ke wujud One-Tail saat health-nya 50%.", en: "Level 30. Has a 35% chance to give the Kuromu Chakra, the key to the Kuromu Raid. Turns into his One-Tail form at 50% health." },
        { nama: "Zabuzo", id: "Level 36 di log rilis, lalu masuk Rank A di Update 1, yang mulai dari level 40. Cleaversword 5%, ditambah outfit-nya.", en: "Level 36 in the release log, then moved to Rank A in Update 1, which starts at level 40. Cleaversword 5%, plus his outfit." },
        { nama: "Mizaki", id: "Boss Rank A, mulai level 40.", en: "A Rank A boss, from level 40." },
        { nama: "Hidano", id: "Level 42. Scythe-nya 3%, ditambah Hidano Necklace. Menerima 10% lebih sedikit damage sejak health-nya 50%.", en: "Level 42. His Scythe is 3%, plus the Hidano Necklace. Takes 10% less damage once he reaches 50% health." },
        { nama: "Harashi", id: "Level 58. Harashi Outfit 25%.", en: "Level 58. Harashi Outfit 25%." },
        { nama: "Orochimura", id: "Level 73. Orochimura Outfit.", en: "Level 73. Orochimura Outfit." },
        { nama: "Obuto", id: "Rank S, level 125 sampai 150. Gonpai, outfit, mask, dan Purple Cloak. Dia bisa menarikmu ke Kamui Dimension miliknya.", en: "Rank S, level 125 to 150. Gonpai, his outfit, mask and Purple Cloak. He can pull you into his own Kamui Dimension." },
        { nama: "Minado", id: "Ada di Grass Village. Kaijin dan Flash Cloak.", en: "Found in the Grass Village. Kaijin and Flash Cloak." },
        { nama: "Saara", id: "Dilawan lewat misi Desert Warden. Outfit dan gourd-nya.", en: "Fought through the Desert Warden's mission. His outfit and gourd." },
      ],
    },
    {
      judul: t("Cara masuk Kuromu Raid dan Shikaku Raid", "How to enter the Kuromu and Shikaku raids"),
      ket: t("Dari catatan Update 1 dan patch sesudahnya. Developer menulis Shikaku dan Shukako untuk beast yang sama.", "From the Update 1 notes and later patches. The developer writes both Shikaku and Shukako for the same beast."),
      baris: [
        { nama: t("Masuk Kuromu Raid", "Entering the Kuromu Raid"), id: "Capai level 100, kalahkan Zaruto sampai dapat Kuromu Chakra, lalu bawa ke NPC di gua. Gerbangnya terbuka lewat quest itu.", en: "Reach level 100, beat Zaruto until you get the Kuromu Chakra, then bring it to the NPC at the cave. That quest opens the gate." },
        { nama: t("Hadiah Kuromu Raid", "Kuromu Raid rewards"), id: "Ryo, Spins, dan peluang 1,45% untuk Kuromu Mode. Health Kuromu dibatasi 200.000.", en: "Ryo, Spins and a 1.45% chance at the Kuromu Mode. Kuromu's health is capped at 200,000." },
        { nama: t("Masuk Shikaku Raid", "Entering the Shikaku Raid"), id: "Kalahkan Saara dari misi Desert Warden. Ada 40% peluang beast-nya bangun di Sand Arena.", en: "Defeat Saara from the Desert Warden's mission. There is a 40% chance the beast awakens in the Sand Arena." },
        { nama: t("Hadiah Shikaku Raid", "Shikaku Raid rewards"), id: "Peluang 2,5% untuk Shikaku Mode. Mode ini langsung memberi Chakra Form, sedangkan Blood Form terbuka di Mastery 35 dan Hybrid Form di Mastery 60.", en: "A 2.5% chance at the Shikaku Mode. It comes with the Chakra Form, while the Blood Form unlocks at Mastery 35 and the Hybrid Form at Mastery 60." },
        { nama: "PvP", id: "Mati di dalam arena raid yang sedang berjalan.", en: "Turned off inside an active raid arena." },
      ],
    },
    {
      judul: t("Cara membuka Suzanu", "How to unlock Suzanu"),
      ket: t("Khusus pemilik Bloodline Akuma, menurut questline baru di patch 20 Desember 2026, dengan bonus M1 dari patch 22 Desember. Developer juga menulisnya Susanoo.", "Only for players with an Akuma Bloodline, following the new questline from the 20 December 2026 patch, with the M1 bonus from the 22 December patch. The developer also spells it Susanoo."),
      baris: [
        { nama: t("1. Latihan", "1. Training"), id: "Temui Tony Uch di Uch House dan selesaikan 3 latihan. Tidak ada jeda tunggu lagi di antaranya.", en: "Meet Tony Uch at the Uch House and finish 3 trainings. There is no waiting between them anymore." },
        { nama: t("2. Kumpulkan 12 mark", "2. Collect 12 marks"), id: "Kalahkan pemain level 100 ke atas saat Mangekyou-mu aktif untuk 3 mark, atau Rogue Uch dari misi Rogue Eyes untuk 1 mark.", en: "Defeat a level 100+ player with your Mangekyou on for 3 marks, or a Rogue Uch from the Rogue Eyes mission for 1 mark." },
        { nama: t("3. Lawan Tony", "3. Fight Tony"), id: "Ini langkah terakhir questline-nya.", en: "This is the last step of the questline." },
        { nama: "Ribs", id: "+15 Taijutsu, +25 Ninjutsu, +100 HP, dan damage yang diterima -5%.", en: "+15 Taijutsu, +25 Ninjutsu, +100 HP and -5% damage taken." },
        { nama: "Arms", id: "+35 Taijutsu, +50 Ninjutsu, +200 HP, damage yang diterima -10%, dan Suzanu M1 memberi +35 Taijutsu.", en: "+35 Taijutsu, +50 Ninjutsu, +200 HP, -10% damage taken, and Suzanu M1 gives +35 Taijutsu." },
        { nama: "Full", id: "+50 Taijutsu, +80 Ninjutsu, +350 HP, damage yang diterima -15%, dan Suzanu M1 memberi +90 Taijutsu.", en: "+50 Taijutsu, +80 Ninjutsu, +350 HP, -15% damage taken, and Suzanu M1 gives +90 Taijutsu." },
      ],
    },
    {
      judul: t("Membuka wujud Kuromu, Shikaku, dan Suzanu lewat Mastery", "Unlocking Kuromu, Shikaku and Suzanu forms with Mastery"),
      ket: t("Sejak patch 22 Desember 2026, jalur ketiganya tidak ada lagi di skill tree. Poin yang sudah kamu pakai di sana kembali saat kamu masuk. Level di bawah sudah mengikuti Update 1 Patch 2, yang membuat beberapa wujud terbuka lebih cepat.", "Since the 22 December 2026 patch, these three paths are no longer in the skill tree. The points you spent there come back when you join. The levels below follow Update 1 Patch 2, which made some forms unlock sooner."),
      baris: [
        { nama: t("Cara menaikkannya", "How to level it"), id: "Kalahkan NPC selama mode-nya aktif. Mastery naik dari 0 sampai 100, dan boost 2x MASTERY ikut berlaku. Klik bar mastery di layar untuk melihat level yang membuka tiap wujud.", en: "Defeat NPCs while the mode is on. Mastery goes from 0 to 100, and 2x MASTERY boosts count. Click the mastery bar on your screen to see the level that unlocks each form." },
        { nama: "Kuromu", id: "Two Tails di 15, Three Tails di 35, Four Tails di 60, dan Six Tails di 80.", en: "Two Tails at 15, Three Tails at 35, Four Tails at 60 and Six Tails at 80." },
        { nama: "Shikaku", id: "Blood Form di 35 dan Hybrid Form di 60.", en: "Blood Form at 35 and Hybrid Form at 60." },
        { nama: t("Health dari wujud Shikaku", "Health from Shikaku forms"), id: "Chakra Form +140, Blood Form +355, dan Hybrid Form +410. Sebelumnya 60, 100, dan 140.", en: "Chakra Form +140, Blood Form +355 and Hybrid Form +410. It was 60, 100 and 140 before." },
        { nama: "Suzanu", id: "Satu Mastery dipakai bersama oleh ketiga Akuma. Tahapnya tetap dibuka lewat Tony.", en: "All three Akumas share one Mastery. Its stages still come from Tony." },
        { nama: t("Pasif dari skill tree lama", "Old skill tree passives"), id: "Sekarang gratis di level Mastery tertentu dengan efek yang sama, selama mode-nya aktif.", en: "Now free at certain Mastery levels with the same effects, as long as the mode is on." },
        { nama: t("Sudah punya wujudnya?", "Already had a form?"), id: "Kamu langsung mendapat Mastery yang dibutuhkan, beserta semua pasif sampai level itu. Kalau Mastery-mu sudah melewati syarat yang baru, wujudnya kamu dapat saat masuk.", en: "You get the Mastery it needs right away, plus every passive up to that level. If your Mastery is already past the new requirement, you get the form when you join." },
      ],
    },
    {
      judul: t("Bonus tiap tahap mata Akuma", "Akuma eye bonuses at each stage"),
      ket: t("Dari patch 22 Desember 2026, dengan angka Itochi dan Sazuke dari Update 1 Patch 2 sesudahnya. Developer menulis dua angka chakra untuk tiap tomoe tanpa menjelaskan bedanya. Mata Akuma tidak lagi menambah Weapon damage.", "From the 22 December 2026 patch, with the Itochi and Sazuke numbers from Update 1 Patch 2 after it. The developer lists two chakra numbers for each tomoe without explaining the difference. Akuma eyes no longer add Weapon damage."),
      baris: [
        { nama: "1 tomoe", id: "+10 Ninjutsu, +5 Taijutsu, dan +75 / +50 chakra.", en: "+10 Ninjutsu, +5 Taijutsu and +75 / +50 chakra." },
        { nama: "2 tomoe", id: "+15 Ninjutsu, +10 Taijutsu, +125 / +100 chakra, dan cooldown jutsu -0,5 detik.", en: "+15 Ninjutsu, +10 Taijutsu, +125 / +100 chakra and -0.5 s jutsu cooldown." },
        { nama: "3 tomoe", id: "+25 Ninjutsu, +15 Taijutsu, +175 / +150 chakra, dan cooldown jutsu -1 detik.", en: "+25 Ninjutsu, +15 Taijutsu, +175 / +150 chakra and -1 s jutsu cooldown." },
        { nama: "Mangekyou Itochi", id: "Yang terkuat sejak Patch 2: +120 Ninjutsu, +60 Taijutsu, +300 chakra, +125 HP, dan cooldown jutsu -1,5 detik.", en: "The strongest since Patch 2: +120 Ninjutsu, +60 Taijutsu, +300 chakra, +125 HP and -1.5 s jutsu cooldown." },
        { nama: "Mangekyou Sazuke", id: "+40 Ninjutsu, +25 Taijutsu, +250 chakra, +100 HP, dan cooldown jutsu -1,5 detik.", en: "+40 Ninjutsu, +25 Taijutsu, +250 chakra, +100 HP and -1.5 s jutsu cooldown." },
        { nama: "Mangekyou Obuto", id: "+50 Ninjutsu, +28 Taijutsu, +275 chakra, +110 HP, dan cooldown jutsu -1,5 detik.", en: "+50 Ninjutsu, +28 Taijutsu, +275 chakra, +110 HP and -1.5 s jutsu cooldown." },
        { nama: t("Digabung dengan wujud beast", "Together with a beast form"), id: "Ninjutsu dan Taijutsu dihitung dari yang lebih besar ditambah setengah yang lebih kecil. Contoh: Six Tails (+165) dan Mangekyou Sazuke (+40) jadi +185 Ninjutsu. Health dan chakra tetap dijumlahkan penuh.", en: "Ninjutsu and Taijutsu use the bigger bonus plus half of the smaller one. Example: Six Tails (+165) and Mangekyou Sazuke (+40) make +185 Ninjutsu. Health and chakra still add up in full." },
        { nama: t("Batas potongan cooldown", "Cooldown cap"), id: "Semua mode digabung paling banyak memotong cooldown jutsu 1,5 detik.", en: "All modes together cut jutsu cooldowns by 1.5 s at most." },
      ],
    },
    {
      judul: t("Naik level, misi, dan ninja rank", "Levelling, missions and ninja ranks"),
      ket: t("Dari catatan 13 sampai 19 Desember 2026.", "From the notes between 13 and 19 December 2026."),
      baris: [
        { nama: t("Level maksimal", "Level cap"), id: "200 sejak Update 1. Sebelumnya 75 saat rilis, lalu 100.", en: "200 since Update 1. It was 75 at release, then 100." },
        { nama: "HP", id: "Mulai dari 100, lalu bertambah 7 tiap level.", en: "Starts at 100 and grows by 7 every level." },
        { nama: t("Misi", "Missions"), id: "Rank F sampai S, dan bisa dibagikan ke party. XP satu misi dibatasi 1,2 bar level, atau 2 untuk misi Special.", en: "Rank F to S, and you can share them with your party. One mission gives at most 1.2 level bars of XP, or 2 for Special missions." },
        { nama: "Ninja rank", id: "Academy Student, Chunin, Jonin, ANBO, lalu Sanin, masing-masing dengan ujian. ANBO dan Sanin tidak lagi meminta misi S.", en: "Academy Student, Chunin, Jonin, ANBO, then Sanin, each with an exam. ANBO and Sanin no longer need S missions." },
        { nama: "Sand Village", id: "Terbuka untuk semua pemain, tapi disarankan mulai level 100.", en: "Open to every player, but level 100 is recommended." },
        { nama: "Titles", id: "Didapat dari rank, misi, boss, waktu bermain, dan PvP. Pasang sampai 3 sekaligus untuk buff-nya.", en: "Earned from ranks, missions, bosses, playtime and PvP. Equip up to 3 at once for their buffs." },
        { nama: "Clan", id: "Muat sampai 30 anggota. Misi, boss, raid, dan kemenangan PvP menaikkan peringkat mingguannya.", en: "Holds up to 30 members. Missions, bosses, raids and PvP wins raise its weekly ranking." },
      ],
    },
    {
      judul: t("Senjata Mythic dan Forge", "Mythic weapons and the Forge"),
      ket: t("Dari log rilis dan Update 1.", "From the release log and Update 1."),
      baris: [
        { nama: "Gonpai", id: "War fan Mythic dari Obuto. Combo M1 5 pukulan yang ditutup hembusan angin, ditambah skill Great Tornado.", en: "A Mythic war fan from Obuto. A 5-hit M1 combo that ends in a gust of wind, plus the Great Tornado skill." },
        { nama: "Kaijin", id: "Kunai Mythic dari Minado. Pukulan ke-5 disertai dash, dan Flash Mark membuatmu teleport ke kunai yang dilempar.", en: "A Mythic kunai from Minado. The 5th hit comes with a dash, and Flash Mark teleports you to the thrown kunai." },
        { nama: t("Penembus guard", "Guard breakers"), id: "Cleaversword, Shark Sword, dan Blood Scythe lebih cepat mematahkan guard musuh.", en: "Cleaversword, Shark Sword and Blood Scythe break an enemy's guard faster." },
        { nama: "Forge", id: "Naikkan senjata sampai +8 di Blacksmith.", en: "Upgrade a weapon up to +8 at the Blacksmith." },
      ],
    },
    {
      judul: t("Tombol mode dan Substitution", "Mode and Substitution controls"),
      ket: t("Dari catatan 15, 19, dan 22 Desember 2026.", "From the 15, 19 and 22 December 2026 notes."),
      baris: [
        { nama: t("Pilih mode di PC", "Pick a mode on PC"), id: "Tahan C, lalu tekan angka level mode-nya.", en: "Hold C, then press the number of the mode level." },
        { nama: t("Pilih mode di HP", "Pick a mode on mobile"), id: "Ketuk cepat tombol Akuma atau Kuromu untuk membuka daftarnya.", en: "Quickly tap the Akuma or Kuromu button to open the list." },
        { nama: t("Pilih mode di controller", "Pick a mode on controller"), id: "Tahan B, pilih dengan D-pad, lalu tekan A.", en: "Hold B, choose with the D-pad, then press A." },
        { nama: t("Matikan transformasi", "Turn transformations off"), id: "Tekan X, dan semuanya mati sekaligus.", en: "Press X and all of them end at once." },
        { nama: t("Isi chakra", "Charge chakra"), id: "Tahan C. Dari kosong sampai penuh sekitar 2,5 detik untuk semua pemain, berapa pun chakra maksimalnya.", en: "Hold C. It takes about 2.5 seconds from empty for every player, whatever their max chakra." },
        { nama: "Substitution", id: "Lolos dari combo saat kamu stun atau ragdoll. Ctrl di PC, Dash di controller, dan tombol sendiri di HP. Cooldown-nya 35 detik.", en: "Escapes a combo while you are stunned or ragdolled. Ctrl on PC, Dash on controller, and its own button on mobile. It has a 35-second cooldown." },
      ],
    },
    {
      judul: t("Aturan PvP", "PvP rules"),
      ket: t("Dari Update 1, 19 Desember 2026, ditambah safe zone dari patch 22 Desember dan aturan Kamui dari Update 1 Patch 2.", "From Update 1 on 19 December 2026, plus the safe zone from the 22 December patch and the Kamui rules from Update 1 Patch 2."),
      baris: [
        { nama: t("Saat baru masuk", "When you join"), id: "PvP langsung aktif.", en: "PvP is on by default." },
        { nama: t("Sesudah dikalahkan pemain", "After another player beats you"), id: "Kamu terlindungi dari PvP selama 30 menit.", en: "You get 30 minutes of PvP protection." },
        { nama: t("Selama bertarung", "While fighting"), id: "Health tidak pulih sendiri, dan kamu tidak bisa pindah server.", en: "Health does not regenerate, and you cannot hop servers." },
        { nama: "Grass Village", id: "Seluruh desa dari gerbang ke dalam adalah safe zone. Pemain tidak bisa saling memukul, tapi NPC tetap menyerang.", en: "The whole village, from the gate in, is a safe zone. Players cannot hit each other, but NPCs still attack." },
        { nama: "Kamui Dimension", id: "Bisa membawa party-mu, bahkan dari dalam safe zone, tapi pemain di luar party tetap tertinggal. Boss dan NPC di dalam safe zone juga bisa ikut ditarik, karena safe zone hanya melindungi pemain.", en: "Takes your party with you, even inside a safe zone, but players outside your party stay behind. Bosses and NPCs inside a safe zone can be taken too, because the safe zone only protects players." },
        { nama: t("Portal Kamui", "Kamui portal"), id: "Hanya party-mu atau pemain dengan PvP aktif yang bisa ikut masuk.", en: "Only your party or players with PvP on can follow you through it." },
      ],
    },
  ],
  lain: [
    {
      id: ["Efek Suzanu terlalu ramai di layar?", "Buka tab Graphics di pengaturan. Di sana ada pilihan untuk mengurangi efek dan opacity Suzanu, termasuk milik pemain lain yang mengganggumu. Dua pengaturan lain bisa meringankan perangkat yang lemah: jarak pohon yang digambar dan sembunyikan jutsu pemain lain."],
      en: ["Suzanu effects too much on your screen?", "Open the Graphics tab in the settings. It has options to lower Suzanu effects and opacity if they bother you. Two more settings help weaker devices: tree rendering distance and hiding other players' jutsus."],
    },
    {
      id: ["Awas server Discord palsu", "Developer memperingatkan pada 19 Desember 2026 bahwa ada server tiruan yang mengaku komunitas resmi Shinobi Origins, lalu mengumumkan tautan resmi baru pada 23 Desember: discord.gg/shinobioriginsofc. Percayai hanya tautan dari server resminya, dan jangan membagikan data akun atau mengunduh apa pun dari tautan yang mencurigakan."],
      en: ["Watch out for fake Discord servers", "On 19 December 2026 the developer warned about copycat servers posing as the official Shinobi Origins community, and on 22 December it announced a new official link: discord.gg/shinobioriginsofc. Only trust links from the official server, and never share account details or download anything from suspicious links."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/shinobioriginsofc",
    id: ["Dirangkum dari pengumuman dan change log di", "Discord resmi Shinobi Origins"],
    en: ["Summarised from the announcements and change logs on the", "official Shinobi Origins Discord"],
  },
  update: [
    { waktu: "2026-12-22T15:42:00Z", besar: true, kode: ["9MVISITS", "400KFAV", "50KLIKES", "60KDC"],
      id: ["Mastery untuk Kuromu, Shikaku, dan Suzanu", "Ketiga jalurnya pindah dari skill tree ke Mastery, Grass Village jadi safe zone, dan memakai dua mode sekaligus di-nerf."],
      en: ["Mastery for Kuromu, Shikaku and Suzanu", "All three paths moved from the skill tree to Mastery, the Grass Village became a safe zone, and using two modes at once was nerfed."],
      rincian: {
        id: ["Mastery: naik dari 0 sampai 100 dengan mengalahkan NPC saat mode aktif, dan poin skill tree lamamu dikembalikan", "Grass Village: pemain tidak bisa saling memukul di dalamnya, tapi NPC tetap menyerang", "Dua mode sekaligus: bonus yang lebih kecil cuma dihitung setengah, dan potongan cooldown jutsu maksimal 1,5 detik", "Mata Akuma: tidak lagi menambah Weapon damage, dan hanya Mangekyou yang memberi health", "Kuromu: wujudnya tidak lagi memberi % damage, kekuatannya dari poin Ninjutsu", "Suzanu M1: +35 Taijutsu dengan Arms dan +90 dengan Full", "Kamui Dimension: bisa membawa boss lagi, tapi menutup setelah 5 detik. Raid boss Kuromu dan Shikaku tidak ikut tertarik", "Chakra: mengisi dari kosong sekitar 2,5 detik untuk semua pemain", "Black Fire: hanya membakar pemain yang bisa kamu lihat, dan Amaterasu Explosion tidak lagi menembus dinding", "Combo: burn dan bleed sekarang dihitung sebagai pukulan"],
        en: ["Mastery: goes from 0 to 100 by defeating NPCs while the mode is on, and your old skill tree points come back", "Grass Village: players cannot hit each other inside, but NPCs still attack", "Two modes at once: the smaller bonus only counts for half, and jutsu cooldown cuts stop at 1.5 seconds", "Akuma eyes: no longer add Weapon damage, and only the Mangekyou gives health", "Kuromu: its forms no longer give % damage, their power comes from Ninjutsu points", "Suzanu M1: +35 Taijutsu with the Arms and +90 with the Full Suzanu", "Kamui Dimension: takes bosses again but closes after 5 seconds. Raid bosses Kuromu and Shikaku are not pulled in", "Chakra: charging from empty takes about 2.5 seconds for everyone", "Black Fire: only burns players you can see, and Amaterasu Explosion no longer hits through walls", "Combos: burn and bleed now count as hits"],
      } },
    { waktu: "2026-12-20T15:07:00Z", kode: ["300KFAVORITES", "5MVISITS", "20KLIKES"],
      id: ["Tiga target komunitas tercapai", "Tiga kode dibagikan sekaligus, dan cuma berlaku satu hari."],
      en: ["Three community goals reached", "Three codes were released at once, and they last only one day."] },
    { waktu: "2026-12-20T07:59:00Z", kode: ["BUGFIX"],
      id: ["Perbaikan chakra dan raid", "Patch kecil yang membereskan chakra dan membuat raid lebih adil."],
      en: ["Chakra and raid fixes", "A small patch that fixes chakra problems and makes raids fairer."],
      rincian: {
        id: ["Chakra: bar-nya penuh saat kamu masuk, dan tidak lagi berkurang saat berdiri di air", "Mangekyou: tidak lagi memotong chakra jadi setengah", "Raid: PvP mati di arena yang sedang berjalan", "Phase Shift: serangan boss dan raid tidak lagi dipantulkan", "2x Drops: panel boss sekarang menampilkan peluangmu yang sebenarnya"],
        en: ["Chakra: the bar is full when you join, and standing on water no longer drains it", "Mangekyou: no longer cuts your chakra in half", "Raids: PvP is off inside an active arena", "Phase Shift: no longer sends boss and raid attacks back", "2x Drops: the boss panel now shows your real chance"],
      } },
    { waktu: "2026-12-20T02:06:00Z", besar: true, kode: ["SUZANOAWAITED", "THELASTSHUTDOWN"],
      id: ["Suzanu lebih kuat dan kit baru Akuma Obuto", "Suzanu mendapat skill tree dan questline sendiri, dan Akuma Obuto dirombak."],
      en: ["Stronger Suzanu and a new Akuma Obuto kit", "Suzanu got its own skill tree and questline, and Akuma Obuto was reworked."],
      rincian: {
        id: ["Suzanu: ketiga tahapnya lebih kuat dan sekarang mengurangi damage yang kamu terima", "Questline: latihan bersama Tony, berburu 12 mark Mangekyou, lalu melawannya", "Akuma Obuto: Phase Shift, Void Vortex, dan Kamui Dimension dibuat ulang", "Shikaku: Blood Form dan Hybrid Form kini dibuka lewat skill tree", "Immortal: Blood Bond, Endless Ritual, Cursed Wound, dan Pain Mirror", "Spins: tanda ASK dan SKIP di tiap Legendary dan Mythic"],
        en: ["Suzanu: all three stages are stronger and now reduce the damage you take", "Questline: train with Tony, hunt 12 Mangekyou marks, then fight him", "Akuma Obuto: Phase Shift, Void Vortex and Kamui Dimension were remade", "Shikaku: the Blood and Hybrid Forms now unlock in the skill tree", "Immortal: Blood Bond, Endless Ritual, Cursed Wound and Pain Mirror", "Spins: ASK and SKIP tags on every Legendary and Mythic"],
      } },
    { waktu: "2026-12-19T23:22:00Z", kode: ["UPDATE1", "SANDVILLAGE", "SRRYFORSHUTDOWN", "SWALLOWLOVEU", "1MGROUPMEMBERS"],
      id: ["Hotfix Update 1", "Sand Village dibuka untuk semua pemain, dan Bloodline Mythic jadi lebih mudah didapat."],
      en: ["Update 1 hotfix", "The Sand Village opened to every player, and Mythic Bloodlines became easier to get."],
      rincian: {
        id: ["Mythic: peluang gabungannya jadi 0,5%", "Preferred Bloodline: peluang Bloodline pilihanmu naik 1,5x di dalam rarity-nya", "Kaijin: tidak lagi membuat seluruh server macet", "Kamui Dimension: pemain tidak lagi terjebak di dalamnya"],
        en: ["Mythic: the combined chance is now 0.5%", "Preferred Bloodline: raises the Bloodline you pick 1.5x within its rarity", "Kaijin: no longer freezes the whole server", "Kamui Dimension: players no longer get stuck inside"],
      } },
    { waktu: "2026-12-19T22:00:00Z", besar: true, kode: [],
      id: ["Update 1: Sand Village", "Update besar pertama, dengan desa baru, 3 Bloodline, Shikaku, dan level 200."],
      en: ["Update 1: Sand Village", "The first major update, with a new village, 3 Bloodlines, Shikaku and level 200."],
      rincian: {
        id: ["Sand Village: desa gurun dengan misi badai pasir, penyelamatan, dan penjagaan", "Bloodline: Immortal dan Akuma Obuto, ditambah Suzanu untuk Bloodline Akuma", "Shikaku Raid: beast baru di Sand Arena", "Boss: Obuto, Minado, dan Mizaki", "Senjata Mythic: Gonpai dan Kaijin", "Titles: pasang sampai 3 untuk buff-nya", "PvP: sekarang aktif sejak kamu masuk server", "Kode: hanya untuk anggota grup Roblox gamenya"],
        en: ["Sand Village: a desert village with sandstorm, rescue and guard missions", "Bloodlines: Immortal and Akuma Obuto, plus Suzanu for the Akuma Bloodlines", "Shikaku Raid: a new beast in the Sand Arena", "Bosses: Obuto, Minado and Mizaki", "Mythic weapons: Gonpai and Kaijin", "Titles: equip up to 3 for their buffs", "PvP: now on as soon as you join a server", "Codes: only for members of the game's Roblox group"],
      } },
    { waktu: "2026-12-18T19:34:00Z", kode: ["100KFAVORITES", "10KLIKES", "2MVISITS"],
      id: ["Semua target terlewati dalam sehari", "Developer meminta maaf karena kodenya terlambat: mereka tidak menyangka semua target tercapai secepat itu."],
      en: ["Every goal broken in one day", "The developer apologised for the late codes, because they did not expect every goal to fall that fast."] },
    { waktu: "2026-12-17T16:18:00Z", kode: ["1MVISITS", "50KFAVORITES"],
      id: ["1 juta kunjungan", "Kodenya sekaligus nama targetnya. Kode 50KFAVORITES dibagikan sehari sebelumnya."],
      en: ["1 million visits", "The code is the name of the goal itself. The 50KFAVORITES code came out a day earlier."] },
    { waktu: "2026-12-16T02:14:00Z", kode: ["550VISITS", "LASTSHUTDOWN"],
      id: ["Kode setelah shutdown", "Salah satunya langsung memberi Kuromu Chakra, kunci ke Kuromu Raid."],
      en: ["Codes after a shutdown", "One of them hands you the Kuromu Chakra, the key to the Kuromu Raid."] },
    { waktu: "2026-12-15T16:25:00Z", besar: true, kode: ["400KVISITS", "ALLBUGFIXES", "SORRYFORKUROMURAID", "SHUTDOWNAGAIN", "10KDC"],
      id: ["Level 100, Substitution, dan perombakan combat", "Batas level naik, banyak jurus diseimbangkan, dan kamu bisa lolos dari combo."],
      en: ["Level 100, Substitution and a combat overhaul", "The level cap went up, many jutsus were rebalanced, and you can now escape combos."],
      rincian: {
        id: ["Level: batasnya naik dari 75 ke 100", "Substitution: lolos dari combo dengan cooldown 35 detik", "Mode: pilih level transformasi langsung dari daftar", "HP: bertambah 7 tiap level, sebelumnya 4", "Boss: tidak lagi memulihkan diri selama dilawan, dan drop Scythe dari Hidano naik dari 1% ke 3%", "Playtime Rewards: hadiah sampai 5 jam per sesi"],
        en: ["Level: the cap went from 75 to 100", "Substitution: escape a combo, with a 35-second cooldown", "Modes: pick a transformation level straight from a list", "HP: grows by 7 per level, up from 4", "Bosses: no longer heal during a fight, and Hidano's Scythe drop went from 1% to 3%", "Playtime Rewards: gifts for up to 5 hours per session"],
      } },
    { waktu: "2026-12-13T17:42:00Z", kode: ["BUGFIXES", "SHUTDOWNSORRY", "100KVISITS"],
      id: ["Kuromu Raid lebih mudah dibuka", "Zaruto jauh lebih sering memberi Kuromu Chakra, dan ujian Academy diperbaiki."],
      en: ["The Kuromu Raid is easier to open", "Zaruto gives the Kuromu Chakra far more often, and the Academy Exam was fixed."],
      rincian: {
        id: ["Kuromu Chakra: peluang dari Zaruto naik dari 5% ke 35%", "Kuromu Mode: peluangnya naik dari 1% ke 1,45%", "Spins: ada konfirmasi sebelum Legendary atau Mythic tertimpa"],
        en: ["Kuromu Chakra: the chance from Zaruto went from 5% to 35%", "Kuromu Mode: the chance went from 1% to 1.45%", "Spins: you now confirm before rolling over a Legendary or Mythic"],
      } },
    { waktu: "2026-12-13T08:07:00Z", besar: true, kode: ["RELEASE", "SHINOBI", "SORRYFORSHUTDOWN", "SORRYFORDELAY", "STATSRESET", "RESETTREE"],
      id: ["Rilis Shinobi Origins", "Gamenya dibuka lagi setelah peluncuran pertama bermasalah, lengkap dengan enam kode."],
      en: ["Shinobi Origins release", "The game reopened after a troubled first launch, along with six codes."],
      rincian: {
        id: ["Elemen: 5, masing-masing dengan 3 jutsu", "Bloodline: 8, dari Saara sampai Akuma Itochi", "Boss: 6 boss rank S", "Kuromu Raid: raid pertama", "Level: maksimal 75", "Desa: Grass Village, dengan Sand Village menyusul di Update 1"],
        en: ["Elements: 5, each with 3 jutsus", "Bloodlines: 8, from Saara to Akuma Itochi", "Bosses: 6 rank S bosses", "Kuromu Raid: the first raid", "Level: capped at 75", "Villages: the Grass Village, with the Sand Village following in Update 1"],
      } },
    { waktu: "2026-12-12T18:00:00Z", kode: [],
      id: ["Peluncuran pertama", "Hari pertamanya tidak berjalan sesuai rencana. Developer membenahi gamenya hari itu juga dan membukanya lagi esok harinya."],
      en: ["First launch", "Launch day did not go to plan. The developer reworked the game that same day and reopened it the next day."] },
    { waktu: "2026-12-07T23:15:00Z", kode: [],
      id: ["Tanggal rilis diumumkan", "Developer menjadwalkan rilisnya pada 12 Desember, sesudah beberapa hari membuka pendaftaran tester."],
      en: ["Release date announced", "The developer set the release for 12 December, after several days of tester applications."] },
  ],
};
