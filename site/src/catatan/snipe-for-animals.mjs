// Catatan KodeGG untuk Snipe For Animals (Roblox, Marde Studios). Bahan: #announcements, #sub-announcements, #codes, dan
// #official-links Discord resminya (21 Nov sampai 19 Des 2026, diekspor pemilik situs 21 Des 2026; kodenya di
// worker/src/pengumuman-manual.mjs), serta deskripsi, event, dan badge resminya di Roblox (API publik, 21 Des 2026).
// Ditambah #sub-announcements 23 Des, Candy Cane Drive dari #announcements 25 Des, serta Golden Week dari #announcements 27 Des
// dan event resminya di Roblox (27 Des 2026), dan kode di #codes 26 dan 31 Des.
// Ditambah The Timeless Update dari #announcements, PARADOX dari #codes, serta jadwal event resminya di Roblox (2 Jan 2027). Bagian Natal dibiarkan sebagai arsip, ditandai sudah selesai.
//
// Yang sudah selesai ditulis sebagai sudah selesai: Golden Sun digantikan Blizzard (Update 2), dan Frost Machine pergi 19 Des.
// Nama hewan, senjata, telur, stage, dan rarity verbatim. "8 AM New York time" = 13.00 UTC di musim dingin = 20.00 WIB.
// Sengaja TIDAK ditulis: harga Robux dan pendaftaran tester. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
/** [badge, syarat ID, syarat EN, pemain]. API badge resmi Roblox, 21 Des 2026. */
const BADGE = [
  ["Rookie Hunter", "Tangkap hewan pertamamu.", "Catch your first animal.", 43904738], ["Chasing Rainbows", "Tangkap hewan Rainbow.", "Catch a Rainbow animal.", 22809764],
  ["Lucky Shot", "Dapat tangkapan yang lebih langka dari 1 banding 25.000.", "Make a catch rarer than 1 in 25,000.", 17045585], ["Mystery Solved", "Tangkap hewan Mystery.", "Catch a Mystery animal.", 12849487],
  ["Collector", "Selesaikan satu stage di Animal Index.", "Complete a stage of the Animal Index.", 8342480], ["Big Game Hunter", "Tangkap hewan Colossal atau lebih besar.", "Catch a Colossal or larger animal.", 7077448],
  ["One in a Million", "Dapat tangkapan yang lebih langka dari 1 banding 1.000.000.", "Make a catch rarer than 1 in 1,000,000.", 4092912], ["Master Hunter", "Selesaikan semua stage di Animal Index.", "Complete every stage of the Animal Index.", 144274],
];
/** 43904738 → "43,9 juta" / "43.9 million"; 144274 → "144 ribu" / "144 thousand". */
const jumlah = (n, l) => (n >= 1e6 ? `${(Math.floor(n / 1e5) / 10).toLocaleString(l === "id" ? "id-ID" : "en-US")} ${l === "id" ? "juta" : "million"}` : `${Math.floor(n / 1e3)} ${l === "id" ? "ribu" : "thousand"}`);

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Timeless Dungeon, Goblin Gold Mine & Daily Quest", "Timeless Dungeon, Goblin Gold Mine & Daily Quests"),
    update: t(
      "Semua update Snipe For Animals sejak dibuat November 2026: Alien Planet, Blizzard, Christmas Update, Golden Week, dan The Timeless Update, beserta kodenya.",
      "Every Snipe For Animals update since it was created in November 2026: Alien Planet, Blizzard, the Christmas Update, Golden Week and The Timeless Update, with the codes.",
    ),
    panduan: t(
      "Cara masuk Timeless Dungeon, Clock Eggs, New Year Egg, jadwal Goblin Gold Mine, Daily Quest, mutation, stage, dan arsip event Natal.",
      "How to enter the Timeless Dungeon, Clock Eggs, the New Year Egg, Goblin Gold Mine times, Daily Quests, mutations, stages and the Christmas archive.",
    ),
  },
  diperbarui: "2027-01-02T15:24:00Z",
  revisi: [
    { waktu: "2027-01-02T15:24:00Z", di: ["panduan"], id: "Ditambah: Timeless Dungeon, Clock Eggs, mutation TIMELESS, New Year Egg, dan stage Dusk & Dawn. Golden Chest sudah tidak ada di game.", en: "Added: the Timeless Dungeon, Clock Eggs, the TIMELESS mutation, the New Year Egg and the Dusk & Dawn stage. The Golden Chest is no longer in the game." },
  ],
  ringkas: t(
    "Snipe For Animals adalah simulator di Roblox dari Marde Studios. Kamu menembak hewan dari sejauh mungkin, menaruhnya di pen untuk menghasilkan uang, lalu membeli senjata yang lebih bagus. Gamenya dibuat 14 November 2026 dan sudah dikunjungi 384 juta kali. Kodenya memberi boost singkat, Lucky Snipe, atau Mystery Egg, dan kebanyakan cepat mati.",
    "Snipe For Animals is a Roblox simulator by Marde Studios. You snipe animals from as far away as you can, keep them in your pen to earn money, then buy better guns. The game was created on 14 November 2026 and has passed 384 million visits. Its codes give a short boost, a Lucky Snipe or a Mystery Egg, and most of them expire quickly.",
  ),
  mendatang: [
    {
      sampai: "2027-01-09T14:00:00Z",
      id: ["New Mode + AA!, 9 Januari pukul 20.00 WIB", "Itu nama event berikutnya di halaman Roblox resminya, dan jadwalnya satu jam. Isi mode barunya belum diumumkan."],
      en: ["New Mode + AA!, 9 January at 13:00 UTC", "That is the name of the next event on its official Roblox page, and it is scheduled for one hour. What the new mode is has not been announced."],
    },
    {
      sampai: "2027-01-16T13:00:00Z",
      id: ["New Year Egg pergi 16 Januari, 20.00 WIB", "Isinya 6 hewan eksklusif dengan efek kembang api masing-masing, termasuk Firework Kirin."],
      en: ["The New Year Egg leaves on 16 January, 13:00 UTC", "It holds 6 exclusive animals, each with its own firework effect, including the Firework Kirin."],
    },
  ],
  ejaan: [
    { kode: "R4NG3", id: "huruf A dan E diganti angka 4 dan 3", en: "the letters A and E are replaced by the numbers 4 and 3" },
  ],
  ditolak: t(
    "Tiap kode hanya bisa dipakai sekali per pemain, dan kebanyakan cepat mati: ada yang cuma berlaku 1 jam. Huruf besar, huruf kecil, dan spasi tidak berpengaruh. Kotaknya ada di kartu Codes, paling bawah di menu Shop.",
    "Each code works once per player, and most expire fast: one lasted just 1 hour. Capitals and spaces do not matter. The box is on the Codes card at the very bottom of the Shop.",
  ),
  angka: [
    {
      judul: t("Timeless Dungeon dan Clock Eggs", "The Timeless Dungeon and Clock Eggs"),
      ket: t("Dari pengumuman The Timeless Update, 2 Januari 2027.", "From The Timeless Update announcement, 2 January 2027."),
      baris: [
        { nama: t("Cari kuncinya", "Get the key"), id: "Tembak Gilded Fang di Ocean untuk mendapat kunci. Hewan ini muncul sekitar tiap 30 menit.", en: "Snipe the Gilded Fang in Ocean to get a key. It appears about every 30 minutes." },
        { nama: t("Cara masuk", "How to enter"), id: "Tembak salah satu clock gate untuk masuk.", en: "Shoot a clock gate to enter." },
        { nama: "OLD YEAR", id: "Boss dungeon ini. Lewati para sniper dulu, lalu kalahkan dia.", en: "The boss of the dungeon. Get past the snipers first, then defeat him." },
        { nama: "Clock Eggs", id: "Menang memberi 3 Clock Eggs, atau 4 kalau kamu tidak pernah mati di pertarungan boss. Ada 6 hewan baru, termasuk Paradox.", en: "A win gives 3 Clock Eggs, or 4 if you never die in the boss fight. There are 6 new animals, including Paradox." },
        { nama: "TIMELESS", id: "Tiap kemenangan memberi peluang 50% untuk mengubah satu hewan jadi TIMELESS, dengan 9x Money.", en: "Every win gives a 50% chance to turn an animal TIMELESS, worth 9x Money." },
      ],
    },
    {
      judul: t("New Year Egg, Midnight Monarch, dan VIP", "The New Year Egg, Midnight Monarch and VIP"),
      ket: t("Dari pengumuman The Timeless Update, 2 Januari 2027. Cara mendapatkannya tidak dijelaskan di sana.", "From The Timeless Update announcement, 2 January 2027. It does not explain how to get them."),
      baris: [
        { nama: "New Year Egg", id: "6 hewan eksklusif dengan efek kembang api masing-masing, termasuk Firework Kirin. Pergi 16 Januari, 20.00 WIB.", en: "6 exclusive animals, each with its own firework effect, including the Firework Kirin. It leaves on 16 January, 13:00 UTC." },
        { nama: "Midnight Monarch", id: "Hewan terbatas. Hanya ada 2.500.", en: "A limited animal. Only 2,500 are available." },
        { nama: "Timebreaker", id: "Skin senjata Legendary yang baru.", en: "A new Legendary gun skin." },
        { nama: "VIP", id: "Token harian, VIP shop, 2x offline earnings, dan Velvet Lion.", en: "Daily tokens, a VIP shop, 2x offline earnings and the Velvet Lion." },
      ],
    },
    {
      judul: t("Jadwal yang berulang tiap 30 menit", "What repeats every 30 minutes"),
      ket: t("Dari catatan Update 2 sampai 4, pengumuman Golden Week 27 Desember 2026, dan The Timeless Update 2 Januari 2027.", "From the notes of Update 2 to 4, the Golden Week announcement of 27 December 2026 and The Timeless Update of 2 January 2027."),
      baris: [
        { nama: "Gilded Fang", id: "Muncul di Ocean sekitar tiap 30 menit. Menit pastinya tidak disebut.", en: "Appears in Ocean about every 30 minutes. The exact minutes were not given." },
        { nama: "Golden Chest", id: "Sudah tidak ada sejak The Timeless Update. Dulu terbuka di menit ke-15 dan ke-45 tiap jam.", en: "Gone since The Timeless Update. It used to open at :15 and :45 every hour." },
        { nama: "Goblin Gold Mine", id: "Terbuka di menit ke-00 dan ke-30 tiap jam. Di event Natal, jalan masuk ke tambang goblin adalah The Rift, retakan di langit di atas stage Snow yang harus ditembak. Pengumuman Golden Week tidak menyebut jalan masuknya.", en: "Opens at :00 and :30 every hour. During the Christmas event, the way into the goblins' mine was The Rift, a tear in the sky above the Snow stage that you had to shoot. The Golden Week announcement does not mention the entrance." },
        { nama: "Arena Portal", id: "Di event Natal terbuka di menit ke-15 dan ke-45, selama 5 menit. Pengumuman Golden Week tidak menyebutnya lagi.", en: "During the Christmas event it opened at :15 and :45, for 5 minutes. The Golden Week announcement no longer mentions it." },
        { nama: "Blizzard", id: "Tiap 30 menit selama 5 menit. 3 stage sesudah Snow membeku, dan chat menyebut stage mana yang kena.", en: "Every 30 minutes for 5 minutes. It freezes 3 stages past the Snow, and the chat says which ones got hit." },
        { nama: "Golden Sun", id: "Sudah digantikan Blizzard sejak Update 2.", en: "Replaced by the Blizzard since Update 2." },
      ],
    },
    {
      judul: t("Golden Week: Golden Chest, Goblin Shop, dan Gold Eggs", "Golden Week: the Golden Chest, Goblin Shop and Gold Eggs"),
      ket: t("Dari pengumuman Golden Week, 27 Desember 2026. The Timeless Update menghapus Golden Chest, sedangkan Goblin Gold Mine tetap ada.", "From the Golden Week announcement, 27 December 2026. The Timeless Update removed the Golden Chest, while the Goblin Gold Mine stays."),
      baris: [
        { nama: "Golden Chest", id: "Sudah tidak ada sejak The Timeless Update. Dulu kamu masuk untuk mencuri harta karun naga, lalu menghancurkan tumpukan emas untuk menemukan Gold Eggs.", en: "Gone since The Timeless Update. You used to enter it to steal the dragon's treasure and smash the gold piles to discover Gold Eggs." },
        { nama: "Gold Eggs", id: "6 hewan dengan berbagai ukuran dan mutation, termasuk TITANICS. Salah satunya Golden Treasure Dragon. Telur ini ditemukan di Golden Chest, dan The Timeless Update tidak menyebut cara lain untuk mendapatkannya.", en: "6 animals in different sizes and mutations, including TITANICS. One of them is the Golden Treasure Dragon. The eggs were found in the Golden Chest, and The Timeless Update does not mention another way to get them." },
        { nama: "Goblin Gold Mine", id: "Candy Cane di sini sudah diganti GOLD. Tambang ini memberimu Goblin Coins.", en: "Candy Canes here have been replaced with GOLD. The mine earns you Goblin Coins." },
        { nama: "Goblin Shop", id: "Toko baru untuk Goblin Coins yang kamu dapat dari tambang.", en: "A new shop for the Goblin Coins you earn from the mine." },
        { nama: "Goblin Dice", id: "Menyalin roll terbaikmu.", en: "Copies your best roll." },
        { nama: "Goblin Potion", id: "Membuka 7x Goblin Mutation dan aura eksklusifnya.", en: "Unlocks the 7x Goblin Mutation and its exclusive aura." },
      ],
    },
    {
      judul: t("Candy Cane Drive dan hadiahnya", "The Candy Cane Drive and its rewards"),
      selesai: "2026-12-27T14:29:00Z",
      ket: t("Dari pengumuman 25 Desember 2026. Semua server mengumpulkan bersama selama 48 jam, dan event Natalnya sudah berakhir. Pengumuman Golden Week tidak menyebut hasil akhirnya.", "From the 25 December 2026 announcement. All servers collected together for 48 hours, and the Christmas event is over. The Golden Week announcement does not mention the final result."),
      baris: [
        { nama: t("Targetnya", "The goal"), id: "10 miliar Candy Cane dari semua server.", en: "10 billion Candy Canes across all servers." },
        { nama: t("50% (5 miliar)", "50% (5 billion)"), id: "Santa datang dan menjatuhkan present ke hewan, yang mengubahnya jadi Peppermint Mutation (15x Money).", en: "Santa arrives and drops presents on animals, turning them into the Peppermint Mutation (15x Money)." },
        { nama: t("100% (10 miliar)", "100% (10 billion)"), id: "Membuka Peppermint Sabertooth yang eksklusif.", en: "Unlocks the exclusive Peppermint Sabertooth." },
        { nama: t("Syaratnya", "The requirement"), id: "Minimal 1.000 Candy Cane selama event. Yang dihitung cuma yang didapat selama Drive, dan membelanjakannya tidak mengurangi progres.", en: "At least 1,000 Candy Canes during the event. Only those earned during the Drive counted, and spending them did not lower your progress." },
      ],
    },
    {
      judul: t("Cara mengumpulkan Candy Cane di event Natal", "How Candy Canes were collected at Christmas"),
      selesai: "2026-12-27T14:29:00Z",
      ket: t("Mata uang event Natal. Sejak Golden Week, Candy Cane di tambang goblin diganti GOLD. Dari catatan Update 3, 4, dan pengumuman 25 Desember.", "The Christmas event currency. Since Golden Week, the Candy Canes in the goblins' mine are replaced with GOLD. From the notes of Update 3 and 4 and the 25 December announcement."),
      baris: [
        { nama: "Arena Portal", id: "Tiap musuh yang dikalahkan memberi Candy Cane. Pengumuman 25 Desember menulis Gun Game: masuk lewat portal di spawn tiap 30 menit.", en: "Every enemy defeated gave Candy Canes. The 25 December announcement listed a Gun Game: enter the portal at spawn every 30 minutes." },
        { nama: "Nutcracker", id: "Boss yang muncul tiap 5 wave. Kalau kalah, semua yang ada di arena mendapat 500 Candy Cane.", en: "A boss that showed up every 5 waves. Beating him gave everyone in the arena 500 Candy Canes." },
        { nama: "Candy Cane Mine", id: "Caranya dulu: tembak rift di atas Snow, lelehkan shard, lalu pakai Candy Cane Press. Catatan Update 4 menulis rift ini menuju Goblin Mine, tempat kamu mengisi karung lalu meluncur turun. Di Golden Week namanya Goblin Gold Mine, dengan GOLD sebagai pengganti Candy Cane.", en: "Players shot the rift above Snow, melted shards, then used the Candy Cane Press. The Update 4 notes said this rift led to the Goblin Mine, where you filled a sack and slid back down. In Golden Week it is called the Goblin Gold Mine, with GOLD in place of Candy Canes." },
        { nama: "Christmas Pass", id: "Tier-nya naik lewat quest per jam dan harian, dengan Candy Cane di antara hadiahnya. Berakhir 27 Desember.", en: "Its tier went up through hourly and daily quests, with Candy Canes among the rewards. It ended on 27 December." },
        { nama: "Candy Cane Shop", id: "Tempat membelanjakannya, termasuk untuk Aurora Egg. Pengumuman Golden Week tidak menyebut apakah sisa Candy Cane masih bisa dipakai.", en: "Where you spent them, including on the Aurora Egg. The Golden Week announcement does not say whether leftover Candy Canes can still be used." },
      ],
    },
    {
      judul: t("Christmas Presents dan Skin Shop di event Natal", "Christmas Presents and the Skin Shop at Christmas"),
      selesai: "2026-12-27T14:29:00Z",
      ket: t("Dari pengumuman 25 Desember 2026. Event Natalnya sudah berakhir, dan pengumuman Golden Week tidak menyebut keduanya.", "From the 25 December 2026 announcement. The Christmas event is over, and the Golden Week announcement mentions neither."),
      baris: [
        { nama: "Christmas Presents", id: "Present berkedip yang muncul di berbagai stage. Yang menembaknya mendapat hadiah gratis, antara lain Lucky Snipe, Mystery Egg, Aurora Egg, Rainbow Egg, dan Christmas Egg.", en: "Flashing presents that appeared across the stages. Sniping them gave free rewards, including Lucky Snipes, Mystery Eggs, Aurora Eggs, Rainbow Eggs and Christmas Eggs." },
        { nama: t("Boost dari present", "Boosts from presents"), id: "Isinya bisa juga 100x Luck, tangkapan Rainbow yang dijamin, dan boost lain.", en: "They could also give 100x Luck, guaranteed Rainbow catches and other boosts." },
        { nama: "Skin Shop", id: "Skin senjata yang berganti tiap hari.", en: "Gun skins that rotate every day." },
        { nama: "Candy Cane Sniper", id: "Skin terbatas. Naikkan levelnya dengan menembak hewan untuk membuka Gift Wrap Scope, Peppermint Aura, serta animasi, peluru, dan kill effect khusus.", en: "A limited skin. Level it up by sniping animals to unlock its Gift Wrap Scope, Peppermint Aura, and custom animations, bullets and kill effects." },
      ],
    },
    {
      judul: t("Isi Arena Portal di event Natal", "Inside the Arena Portal at Christmas"),
      selesai: "2026-12-27T14:29:00Z",
      ket: t("Dari catatan Update 3, 12 Desember 2026. Pengumuman Golden Week tidak menyebut portal ini lagi.", "From the Update 3 notes, 12 December 2026. The Golden Week announcement no longer mentions this portal."),
      baris: [
        { nama: t("Musuhnya", "The enemies"), id: "Goblin, gingerbread man, present mimic, dan snowman jahat. Dilawan bersama satu server.", en: "Goblins, gingerbread men, present mimics and evil snowmen. You fought them with your whole server." },
        { nama: t("Senjata Natal", "Christmas guns"), id: "Ada 10, yang terbuka seiring jumlah kill.", en: "There were 10, unlocked as you got kills." },
        { nama: "Santa Hat", id: "Drop langka dari musuh dan Nutcracker. Pasang di satu pet untuk +10% Money dari pet itu, selamanya.", en: "A rare drop from enemies and the Nutcracker. Put one on a pet for +10% Money from that pet, forever." },
        { nama: "Top Waves", id: "Papan peringkat untuk wave terjauh.", en: "A leaderboard for the furthest wave." },
      ],
    },
    {
      judul: t("Telur dan hewan Natal", "Christmas eggs and animals"),
      selesai: "2026-12-27T14:29:00Z",
      ket: t("Dari catatan Update 3 dan 4. Event Natalnya sudah berakhir.", "From the notes of Update 3 and 4. The Christmas event is over."),
      baris: [
        { nama: "Aurora Egg", id: "6 hewan, dari Aurora Hare sampai Aurora Dragon. Selama event didapat dari Candy Cane Shop atau Christmas Pass.", en: "6 animals, from the Aurora Hare to the Aurora Dragon. During the event it came from the Candy Cane Shop or the Christmas Pass." },
        { nama: "Christmas Egg", id: "6 hewan, dari Winter Rose sampai Yule Dragon. Selama event dijual di Shop.", en: "6 animals, from the Winter Rose to the Yule Dragon. It was in the Shop during the event." },
        { nama: "Christmas Pass", id: "50 tier, dengan Snow Lion, Krampus, dan Peppermint Cobra di antara hadiahnya. Berakhir 27 Desember.", en: "50 tiers, with the Snow Lion, Krampus and Peppermint Cobra among the rewards. It ended on 27 December." },
        { nama: "Christmas Dice", id: "Selalu keluar angka 7. Hanya ada sampai 27 Desember.", en: "Always rolls a 7. It was only around until 27 December." },
        { nama: "Blizzard Yeti Egg", id: "Hadiah Frost Machine. Mesinnya sudah pergi pada 19 Desember.", en: "The Frost Machine reward. The machine left on 19 December." },
      ],
    },
    {
      judul: t("Ukuran, mutation, dan rarity tertinggi", "The top size, mutation and rarities"),
      ket: t("Hanya yang angkanya pernah diumumkan developer.", "Only the ones the developer has given numbers for."),
      baris: [
        { nama: "Titanic", id: "Ukuran terbesar, x40. Hanya 1 dari 15.000 tangkapan.", en: "The biggest size, x40. Only 1 in 15,000 catches." },
        { nama: "Frost", id: "Mutation dengan x15 cash. Dulu hanya didapat dari Frost Machine.", en: "A mutation worth x15 cash. It only came from the Frost Machine." },
        { nama: "Peppermint", id: "Mutation dengan 15x Money, dari present yang dijatuhkan Santa di Candy Cane Drive. Event-nya sudah selesai.", en: "A mutation worth 15x Money, from the presents Santa dropped in the Candy Cane Drive. That event is over." },
        { nama: "TIMELESS", id: "Mutation dengan 9x Money, dari kemenangan di Timeless Dungeon.", en: "A mutation worth 9x Money, from wins in the Timeless Dungeon." },
        { nama: "Goblin", id: "Mutation 7x yang dibuka dengan Goblin Potion.", en: "A 7x mutation, unlocked with the Goblin Potion." },
        { nama: "ASCENDED & INFINITE", id: "Dua rarity dari Update 4. Ada 4 hewan seperti ini di Subzero.", en: "Two rarities from Update 4. There are 4 such animals in Subzero." },
      ],
    },
    {
      judul: t("Daily Quest dari Bounty Hunter", "Daily Quests from the Bounty Hunter"),
      ket: t("Dari catatan Update 1, 28 November 2026. Pengumuman Golden Week menulis Bounty Hunter kembali dengan quest dan hadiah harian, tanpa menyebut apakah rinciannya berubah.", "From the Update 1 notes, 28 November 2026. The Golden Week announcement says the Bounty Hunter is back with daily quests and rewards, without saying whether the details changed."),
      baris: [
        { nama: t("Cara membukanya", "How to unlock it"), id: "Naikkan Range sampai mencapai stage Desert. Bounty Hunter ada di spawn.", en: "Raise your Range until it reaches the Desert stage. The Bounty Hunter is at spawn." },
        { nama: t("Jam berganti", "Reset time"), id: "Setiap hari jam 20.00 WIB, atau jam 8 pagi waktu New York.", en: "Every day at 13:00 UTC, which is 8 AM in New York." },
        { nama: t("Isinya", "What you get"), id: "3 bounty baru tiap hari, dengan satu kali ganti gratis.", en: "3 new bounties a day, with one free reroll." },
        { nama: t("Hadiah", "Reward"), id: "Selesaikan 3 bounty itu untuk mendapat Mystery Egg.", en: "Finish all 3 for a Mystery Egg." },
      ],
    },
    {
      judul: t("Stage yang datang lewat update", "Stages added by updates"),
      ket: t("Stage terbuka begitu Range-mu mencapainya. Naikkan Range di dummy stand.", "A stage opens once your Range reaches it. Raise your Range at the dummy stands."),
      baris: [
        { nama: "Dusk & Dawn", id: "Stage terbaru dari The Timeless Update: 12 hewan baru, satu hewan Mystery baru, senjata Dawnbreaker, dan 2 training dummy baru.", en: "The newest stage, from The Timeless Update: 12 new animals, a new Mystery animal, the Dawnbreaker gun and 2 new training dummies." },
        { nama: "Alien Planet", id: "Plasma Dragon, Acid Rex, dan Nebula Ray. Senjatanya Abductor, dan melengkapi Index-nya memberi Plasma Trail.", en: "Plasma Dragon, Acid Rex and Nebula Ray. Its gun is the Abductor, and completing its Index gives the Plasma Trail." },
        { nama: "Subzero", id: "Stage es dari Update 4, tempat rarity ASCENDED dan INFINITE.", en: "The ice stage from Update 4, home to the ASCENDED and INFINITE rarities." },
      ],
    },
    {
      judul: t("Badge dan berapa pemain yang punya", "Badges and how many players have them"),
      ket: t("Dari halaman badge resminya di Roblox, 21 Desember 2026.", "From the official Roblox badge page, 21 December 2026."),
      baris: BADGE.map(([nama, id, en, n]) => ({ nama, id: `${id} Dimiliki ${jumlah(n, "id")} pemain.`, en: `${en} Owned by ${jumlah(n, "en")} players.` })),
    },
  ],
  lain: [
    {
      id: ["Script kena ban, macro dan auto clicker tidak", "Developer memblokir pemain yang memakai script atau cheat: 24 jam untuk pelanggaran pertama, 3 hari untuk yang kedua, dan 1 minggu untuk seterusnya. Macro dan auto clicker disebut tidak akan membuatmu diblokir. Aturan ini diumumkan 15 Desember 2026."],
      en: ["Scripts get you banned, macros and auto clickers do not", "The developer bans players who use scripts or cheats: 24 hours for the first offence, 3 days for the second and 1 week after that. Macros and auto clickers will not get you banned, they say. The rule was announced on 15 December 2026."],
    },
    {
      id: ["Kenapa gamenya sempat hilang pada 10 Desember?", "Gamenya turun beberapa jam karena moderasi Roblox, bukan karena update atau hak cipta. Developer memastikan semua progres aman, dan malam itu juga gamenya kembali dengan Admin Abuse selama satu jam."],
      en: ["Why did the game vanish on 10 December?", "It was down for several hours because of Roblox moderation, not an update or a copyright claim. The developer confirmed that all progress was safe, and the game returned that same day with an hour of Admin Abuse."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/sS3RrxhbMz",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Snipe For Animals"],
    en: ["Summarised from the announcements on the", "official Snipe For Animals Discord"],
  },
  update: [
    { waktu: "2027-01-02T14:11:06Z", besar: true, kode: [], url: "https://discord.com/channels/1573670144268574863/1573674628704894986/1588922588577406986",
      id: ["The Timeless Update", "Timeless Dungeon dengan boss OLD YEAR, Clock Eggs, stage Dusk & Dawn, dan New Year Egg. Golden Chest dihapus."],
      en: ["The Timeless Update", "The Timeless Dungeon with the OLD YEAR boss, Clock Eggs, the Dusk & Dawn stage and the New Year Egg. The Golden Chest is gone."],
      rincian: {
        id: ["Timeless Dungeon: tembak Gilded Fang di Ocean untuk mendapat kunci, lalu tembak clock gate untuk masuk", "Clock Eggs: 3 tiap menang, atau 4 kalau tidak pernah mati di pertarungan boss, dengan 6 hewan baru termasuk Paradox", "TIMELESS: peluang 50% tiap menang untuk mengubah satu hewan, dengan 9x Money", "Dusk & Dawn: stage baru dengan 12 hewan, satu hewan Mystery, senjata Dawnbreaker, dan 2 training dummy", "New Year Egg: 6 hewan eksklusif, termasuk Firework Kirin, sampai 16 Januari", "Midnight Monarch: hewan terbatas, hanya ada 2.500", "Timebreaker: skin senjata Legendary baru", "VIP: token harian, VIP shop, 2x offline earnings, dan Velvet Lion", "Golden Chest: dihapus, sedangkan Goblin Gold Mine tetap ada"],
        en: ["Timeless Dungeon: snipe the Gilded Fang in Ocean to get a key, then shoot a clock gate to enter", "Clock Eggs: 3 per win, or 4 if you never die in the boss fight, with 6 new animals including Paradox", "TIMELESS: a 50% chance per win to turn an animal, worth 9x Money", "Dusk & Dawn: a new stage with 12 animals, a Mystery animal, the Dawnbreaker gun and 2 training dummies", "New Year Egg: 6 exclusive animals, including the Firework Kirin, until 16 January", "Midnight Monarch: a limited animal, only 2,500 available", "Timebreaker: a new Legendary gun skin", "VIP: daily tokens, a VIP shop, 2x offline earnings and the Velvet Lion", "Golden Chest: removed, while the Goblin Gold Mine stays"],
      } },
    { waktu: "2027-01-02T14:04:00Z", kode: [], url: "https://discord.com/channels/1573670144268574863/1576250868943290388/1588920984973352961",
      id: ["Kode PARADOX", "Memberi 2x Training selama 5 menit. Developer tidak menulis batas waktunya."],
      en: ["The PARADOX code", "It gives 2x Training for 5 minutes. The developer did not give an end date."] },
    { waktu: "2026-12-31T16:15:00Z", kode: ["NEWYEAR"], url: "https://discord.com/channels/1573670144268574863/1576250868943290388/1588229166988398633",
      id: ["Kode NEWYEAR dan TIMELESS", "NEWYEAR memberi Mystery Egg dan berlaku 24 jam, sampai 1 Januari pukul 23.15 WIB. TIMELESS memberi 2x Money selama 5 menit, dan developer tidak menulis batas waktunya."],
      en: ["The NEWYEAR and TIMELESS codes", "NEWYEAR gives a Mystery Egg and lasts 24 hours, until 1 January at 16:15 UTC. TIMELESS gives 2x Money for 5 minutes, and the developer did not give an end date."] },
    { waktu: "2026-12-27T14:29:00Z", besar: true, kode: [], url: "https://discord.com/channels/1573670144268574863/1573674628704894986/1586752920219815937",
      id: ["The Golden Week Update", "Natal selesai dan para Goblin mengambil alih, dengan Golden Chest, Goblin Gold Mine, dan Gold Eggs."],
      en: ["The Golden Week Update", "Christmas is over and the Goblins have taken over, with the Golden Chest, the Goblin Gold Mine and Gold Eggs."],
      rincian: {
        id: ["Golden Chest: terbuka di menit ke-15 dan ke-45, pergi 2 Januari", "Goblin Gold Mine: Candy Cane diganti GOLD, terbuka di menit ke-00 dan ke-30", "Goblin Shop: toko baru untuk Goblin Coins", "Goblin Dice: menyalin roll terbaikmu", "Goblin Potion: membuka 7x Goblin Mutation dan aura eksklusifnya", "Gold Eggs: 6 hewan baru, termasuk Golden Treasure Dragon", "Bounty Hunter: kembali dengan quest dan hadiah harian"],
        en: ["Golden Chest: opens at :15 and :45, leaves on 2 January", "Goblin Gold Mine: Candy Canes are replaced with GOLD, opens at :00 and :30", "Goblin Shop: a new shop for Goblin Coins", "Goblin Dice: copies your best roll", "Goblin Potion: unlocks the 7x Goblin Mutation and its exclusive aura", "Gold Eggs: 6 new animals, including the Golden Treasure Dragon", "Bounty Hunter: back with daily quests and rewards"],
      } },
    { waktu: "2026-12-26T17:18:00Z", kode: [], url: "https://discord.com/channels/1573670144268574863/1576250868943290388/1586432991612371136",
      id: ["Kode CANDYCANES dan GOLDENWEEK", "CANDYCANES memberi 2x Training dan GOLDENWEEK memberi 2x Money, masing-masing selama 5 menit. Developer tidak menulis batas waktunya."],
      en: ["The CANDYCANES and GOLDENWEEK codes", "CANDYCANES gives 2x Training and GOLDENWEEK gives 2x Money, each for 5 minutes. The developer did not give an end date."] },
    { waktu: "2026-12-25T13:44:00Z", besar: true, kode: [], url: "https://discord.com/channels/1573670144268574863/1573674628704894986/1586016855242579989",
      id: ["Christmas Update: Candy Cane Drive", "Semua server punya 48 jam untuk mengumpulkan 10 miliar Candy Cane bersama."],
      en: ["Christmas Update: Candy Cane Drive", "All servers have 48 hours to collect 10 billion Candy Canes together."],
      rincian: {
        id: ["Hadiah 50%: Peppermint Mutation (15x Money) dari present Santa", "Hadiah 100%: Peppermint Sabertooth", "Syarat: minimal 1.000 Candy Cane selama event", "Christmas Presents: tembak present berkedip di berbagai stage untuk hadiah gratis", "Skin Shop: skin senjata berganti tiap hari, termasuk Candy Cane Sniper yang terbatas", "Natal berakhir: 27 Desember, bersama event live dan Admin Abuse berikutnya"],
        en: ["50% reward: the Peppermint Mutation (15x Money) from Santa's presents", "100% reward: the Peppermint Sabertooth", "Requirement: at least 1,000 Candy Canes during the event", "Christmas Presents: snipe flashing presents across the stages for free rewards", "Skin Shop: gun skins rotate every day, including the limited Candy Cane Sniper", "Christmas ends: 27 December, with the next live event and Admin Abuse"],
      } },
    { waktu: "2026-12-23T14:48:00Z", kode: [], url: "https://discord.com/channels/1573670144268574863/1573674630286151742/1585308120299737203",
      id: ["Frost Giant King Mystery lebih langka", "Hewan di Subzero ini jadi sekitar 3x lebih langka dan penghasilannya melebihi Frost Hydra. Yang sudah ditangkap sebelumnya menjadi Legacy Frost King eksklusif dengan penghasilan aslinya."],
      en: ["Frost Giant King Mystery is rarer", "This Subzero animal is now around 3x as rare and earns more than a Frost Hydra. Ones caught before become exclusive Legacy Frost Kings with their original earnings."] },
    { waktu: "2026-12-22T00:23:00Z", kode: ["GUNDRIP"], url: "https://discord.com/channels/1573670144268574863/1576250868943290388/1584728082130935869",
      id: ["Kode GUNDRIP", "Memberi 2x Money selama 5 menit. Developer tidak menulis batas waktunya."],
      en: ["The GUNDRIP code", "It gives 2x Money for 5 minutes. The developer did not give an end date."] },
    { waktu: "2026-12-19T13:48:00Z", besar: true, kode: ["KING"],
      id: ["Update 4: XMAS P2", "Bagian kedua event Natal, dengan stage Subzero dan jalan masuk ke Goblin Mine."],
      en: ["Update 4: XMAS P2", "Part two of the Christmas event, with the Subzero stage and a way into the Goblin Mine."],
      rincian: {
        id: ["The Rift: terbuka tiap 30 menit di atas stage Snow", "Subzero: stage baru dengan hewan es", "Rarity: ASCENDED dan INFINITE", "Christmas Egg: 6 hewan Natal baru", "Christmas Dice: selalu keluar 7, sampai 27 Desember"],
        en: ["The Rift: opens every 30 minutes above the Snow stage", "Subzero: a new stage with ice animals", "Rarities: ASCENDED and INFINITE", "Christmas Egg: 6 new Christmas animals", "Christmas Dice: always rolls a 7, until 27 December"],
      } },
    { waktu: "2026-12-15T19:03:00Z", kode: ["NEWZONE"],
      id: ["Aturan ban untuk script", "Pemakai script mulai diblokir, dari 24 jam sampai 1 minggu. Macro dan auto clicker tetap boleh."],
      en: ["Ban rules for scripts", "Players using scripts are now banned, from 24 hours up to 1 week. Macros and auto clickers stay allowed."] },
    { waktu: "2026-12-12T13:45:00Z", besar: true, kode: [],
      id: ["Update 3: Christmas Update", "Arena melawan gelombang musuh, Christmas Pass, dan mata uang Candy Cane."],
      en: ["Update 3: Christmas Update", "An arena with waves of enemies, the Christmas Pass and the Candy Cane currency."],
      rincian: {
        id: ["Christmas Pass: 50 tier, berakhir 27 Desember", "Aurora Egg: 6 hewan Natal", "Arena Portal: terbuka di menit ke-15 dan ke-45", "Nutcracker: boss tiap 5 wave, dengan 500 Candy Cane untuk semua", "Santa Hat: +10% Money untuk satu pet, selamanya"],
        en: ["Christmas Pass: 50 tiers, ends 27 December", "Aurora Egg: 6 Christmas animals", "Arena Portal: opens at :15 and :45", "Nutcracker: a boss every 5 waves, with 500 Candy Canes for everyone", "Santa Hats: +10% Money for one pet, forever"],
      } },
    { waktu: "2026-12-10T19:24:00Z", kode: [],
      id: ["Gamenya kembali online", "Sempat turun beberapa jam karena moderasi Roblox. Progres semua pemain aman, dan Admin Abuse digelar selama satu jam."],
      en: ["The game is back online", "It was down for several hours because of Roblox moderation. All progress was safe, and an hour of Admin Abuse followed."] },
    { waktu: "2026-12-05T13:00:00Z", besar: true, kode: ["GOBLINS12"],
      id: ["Update 2: Blizzard", "Badai salju menggantikan Golden Sun, bersama ukuran Titanic dan mutation Frost."],
      en: ["Update 2: Blizzard", "Blizzards replaced the Golden Sun, together with the Titanic size and the Frost mutation."],
      rincian: {
        id: ["Titanic: ukuran x40, 1 dari 15.000 tangkapan", "Frost: mutation dengan x15 cash", "Blizzard: tiap 30 menit selama 5 menit", "Frost Machine: ubah hewanmu jadi Frost, sampai 19 Desember"],
        en: ["Titanic: a x40 size, 1 in 15,000 catches", "Frost: a mutation worth x15 cash", "Blizzard: every 30 minutes for 5 minutes", "Frost Machine: turn your animals Frost, until 19 December"],
      } },
    { waktu: "2026-12-02T13:10:00Z", kode: ["100KCCU"],
      id: ["100 ribu pemain sekaligus", "Tercapai kurang dari tiga minggu sesudah gamenya dibuat. Kodenya hanya berlaku satu jam."],
      en: ["100 thousand players at once", "Reached less than three weeks after the game was created. Its code lasted just one hour."] },
    { waktu: "2026-12-01T00:00:00Z", kode: [],
      id: ["Delapan badge resmi", "Dari menangkap hewan pertama sampai melengkapi seluruh Animal Index."],
      en: ["Eight official badges", "From catching your first animal to completing the whole Animal Index."] },
    { waktu: "2026-11-29T10:43:00Z", kode: ["R4NG3", "WINTERISCOMING"],
      id: ["Admin Abuse pertama selesai", "Developer menjanjikan acara serupa di pekan berikutnya, dan membagikan dua kode hari itu."],
      en: ["First Admin Abuse wraps up", "The developer promised another one the following week and shared two codes that day."] },
    { waktu: "2026-11-28T14:46:00Z", besar: true, kode: ["CRIMSON"],
      id: ["Update 1: Alien Planet", "Zona luar angkasa pertama, bersama Daily Quest dan cuaca Golden Sun."],
      en: ["Update 1: Alien Planet", "The first space zone, together with Daily Quests and the Golden Sun weather."],
      rincian: {
        id: ["Alien Planet: Plasma Dragon, Acid Rex, dan Nebula Ray", "Abductor: senjata barunya", "Daily Quest: 3 bounty tiap hari dari Bounty Hunter", "Golden Sun: tiap 30 menit selama 5 menit, separuh tangkapan minimal Gold"],
        en: ["Alien Planet: Plasma Dragon, Acid Rex and Nebula Ray", "Abductor: its new gun", "Daily Quests: 3 bounties a day from the Bounty Hunter", "Golden Sun: every 30 minutes for 5 minutes, with half of all catches at least Gold"],
      } },
    { waktu: "2026-11-26T08:18:00Z", kode: [],
      id: ["3.000 pemain aktif", "Tercapai kurang dari 24 jam sesudah menembus 500 pemain."],
      en: ["3,000 active players", "Reached less than 24 hours after passing 500 players."] },
    { waktu: "2026-11-14T19:03:00Z", kode: [],
      id: ["Gamenya dibuat", "Tanggal ini dari halaman Roblox-nya."],
      en: ["The game was created", "This date comes from its Roblox page."] },
  ],
};
