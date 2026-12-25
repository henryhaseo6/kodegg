// Catatan KodeGG untuk Snipe For Animals (Roblox, Marde Studios). Bahan: #announcements, #sub-announcements, #codes, dan
// #official-links Discord resminya (21 Nov sampai 19 Des 2026, diekspor pemilik situs 21 Des 2026; kodenya di
// worker/src/pengumuman-manual.mjs), serta deskripsi, event, dan badge resminya di Roblox (API publik, 21 Des 2026).
// Ditambah #sub-announcements 23 Des dan Candy Cane Drive dari #announcements 25 Des 2026.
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
    topik: t("Arena Portal, The Rift & Event Natal", "Arena Portal, The Rift & Christmas"),
    update: t(
      "Semua update Snipe For Animals sejak dibuat November 2026: Alien Planet, Blizzard, Christmas Update, XMAS P2, dan Candy Cane Drive, beserta kodenya.",
      "Every Snipe For Animals update since it was created in November 2026: Alien Planet, Blizzard, the Christmas Update, XMAS P2 and the Candy Cane Drive, with the codes.",
    ),
    panduan: t(
      "Jadwal Arena Portal dan The Rift, Candy Cane Drive, cara dapat Candy Cane, Christmas Pass, Daily Quest, dan semua stage.",
      "Arena Portal and Rift times, the Candy Cane Drive, how to get Candy Canes, the Christmas Pass, Daily Quests and every stage.",
    ),
  },
  diperbarui: "2026-12-25T14:30:00Z",
  ringkas: t(
    "Snipe For Animals adalah simulator di Roblox dari Marde Studios. Kamu menembak hewan dari sejauh mungkin, menaruhnya di pen untuk menghasilkan uang, lalu membeli senjata yang lebih bagus. Gamenya dibuat 14 November 2026 dan sudah dikunjungi 255 juta kali. Kodenya memberi boost singkat atau Lucky Snipe, dan kebanyakan cepat mati.",
    "Snipe For Animals is a Roblox simulator by Marde Studios. You snipe animals from as far away as you can, keep them in your pen to earn money, then buy better guns. The game was created on 14 November 2026 and has passed 255 million visits. Its codes give a short boost or a Lucky Snipe, and most of them expire quickly.",
  ),
  mendatang: [
    {
      sampai: "2026-12-27T13:00:00Z",
      id: ["Event Natal berakhir 27 Desember 20.00 WIB", "Kumpulkan minimal 1.000 Candy Cane sebelum itu supaya kebagian hadiah Candy Cane Drive kalau target bersamanya tercapai. Christmas Pass dan Christmas Dice juga berakhir tanggal 27. Event berikutnya, Golden Week + AA!, dijadwalkan mulai di jam yang sama."],
      en: ["The Christmas event ends on 27 December at 13:00 UTC", "Earn at least 1,000 Candy Canes before then to receive the Candy Cane Drive reward if the shared goal is reached. The Christmas Pass and Christmas Dice also end on the 27th. The next event, Golden Week + AA!, is scheduled to start at the same time."],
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
      judul: t("Jadwal yang berulang tiap 30 menit", "What repeats every 30 minutes"),
      ket: t("Dari catatan Update 2 sampai 4 dan pengumuman 25 Desember 2026.", "From the notes of Update 2 to 4 and the 25 December 2026 announcement."),
      baris: [
        { nama: "Arena Portal", id: "Terbuka di menit ke-15 dan ke-45 tiap jam, selama 5 menit.", en: "Opens at :15 and :45 every hour, for 5 minutes." },
        { nama: "The Rift", id: "Retakan di langit di atas stage Snow, tiap 30 menit. Tembak untuk masuk ke tambangnya. Pengumuman 25 Desember menyebut Candy Cane Mine, catatan Update 4 menyebut Goblin Mine.", en: "A tear in the sky above the Snow stage, every 30 minutes. Shoot it to enter the mine. The 25 December announcement says Candy Cane Mine, the Update 4 notes say Goblin Mine." },
        { nama: "Blizzard", id: "Tiap 30 menit selama 5 menit. 3 stage sesudah Snow membeku, dan chat menyebut stage mana yang kena.", en: "Every 30 minutes for 5 minutes. It freezes 3 stages past the Snow, and the chat says which ones got hit." },
        { nama: "Golden Sun", id: "Sudah digantikan Blizzard sejak Update 2.", en: "Replaced by the Blizzard since Update 2." },
      ],
    },
    {
      judul: t("Candy Cane Drive dan hadiahnya", "The Candy Cane Drive and its rewards"),
      ket: t("Dari pengumuman 25 Desember 2026. Semua server mengumpulkan bersama selama 48 jam.", "From the 25 December 2026 announcement. All servers collect together for 48 hours."),
      baris: [
        { nama: t("Targetnya", "The goal"), id: "10 miliar Candy Cane dari semua server.", en: "10 billion Candy Canes across all servers." },
        { nama: t("50% (5 miliar)", "50% (5 billion)"), id: "Santa datang dan menjatuhkan present ke hewan, yang mengubahnya jadi Peppermint Mutation (15x Money).", en: "Santa arrives and drops presents on animals, turning them into the Peppermint Mutation (15x Money)." },
        { nama: t("100% (10 miliar)", "100% (10 billion)"), id: "Membuka Peppermint Sabertooth yang eksklusif.", en: "Unlocks the exclusive Peppermint Sabertooth." },
        { nama: t("Syaratnya", "The requirement"), id: "Dapatkan minimal 1.000 Candy Cane selama event. Yang dihitung cuma yang didapat selama Drive, dan membelanjakannya tidak mengurangi progresmu.", en: "Earn at least 1,000 Candy Canes during the event. Only those earned during the Drive count, and spending them does not lower your progress." },
      ],
    },
    {
      judul: t("Cara mengumpulkan Candy Cane", "How to collect Candy Canes"),
      ket: t("Mata uang event Natal. Dari catatan Update 3, 4, dan pengumuman 25 Desember.", "The Christmas event currency. From the notes of Update 3 and 4 and the 25 December announcement."),
      baris: [
        { nama: "Arena Portal", id: "Tiap musuh yang kamu kalahkan memberi Candy Cane. Pengumuman 25 Desember menulis Gun Game: masuk lewat portal di spawn tiap 30 menit dan kalahkan musuh.", en: "Every enemy you defeat gives Candy Canes. The 25 December announcement lists a Gun Game: enter the portal at spawn every 30 minutes and defeat enemies." },
        { nama: "Nutcracker", id: "Boss yang muncul tiap 5 wave. Kalau kalah, semua yang ada di arena mendapat 500 Candy Cane.", en: "A boss that shows up every 5 waves. Beat him and everyone in the arena gets 500 Candy Canes." },
        { nama: "Candy Cane Mine", id: "Tembak rift di atas Snow, lelehkan shard, lalu pakai Candy Cane Press. Catatan Update 4 menulis rift ini menuju Goblin Mine, tempat kamu mengisi karung lalu meluncur turun.", en: "Shoot the rift above Snow, melt shards, then use the Candy Cane Press. The Update 4 notes said this rift led to the Goblin Mine, where you filled a sack and slid back down." },
        { nama: "Christmas Pass", id: "Naikkan tier-nya lewat quest per jam dan harian, lalu klaim hadiah Candy Cane-nya.", en: "Raise its tier through hourly and daily quests, then claim its Candy Cane rewards." },
        { nama: "Candy Cane Shop", id: "Tempat membelanjakannya, termasuk untuk Aurora Egg.", en: "Where you spend them, including on the Aurora Egg." },
      ],
    },
    {
      judul: t("Christmas Presents dan Skin Shop", "Christmas Presents and the Skin Shop"),
      ket: t("Dari pengumuman 25 Desember 2026.", "From the 25 December 2026 announcement."),
      baris: [
        { nama: "Christmas Presents", id: "Present berkedip yang muncul di berbagai stage. Tembak untuk hadiah gratis, antara lain Lucky Snipe, Mystery Egg, Aurora Egg, Rainbow Egg, dan Christmas Egg.", en: "Flashing presents that appear across the stages. Snipe them for free rewards, including Lucky Snipes, Mystery Eggs, Aurora Eggs, Rainbow Eggs and Christmas Eggs." },
        { nama: t("Boost dari present", "Boosts from presents"), id: "Bisa juga dapat 100x Luck, tangkapan Rainbow yang dijamin, dan boost lain.", en: "You can also get 100x Luck, guaranteed Rainbow catches and other boosts." },
        { nama: "Skin Shop", id: "Skin senjata yang berganti tiap hari.", en: "Gun skins that rotate every day." },
        { nama: "Candy Cane Sniper", id: "Skin terbatas. Naikkan levelnya dengan menembak hewan untuk membuka Gift Wrap Scope, Peppermint Aura, serta animasi, peluru, dan kill effect khusus.", en: "A limited skin. Level it up by sniping animals to unlock its Gift Wrap Scope, Peppermint Aura, and custom animations, bullets and kill effects." },
      ],
    },
    {
      judul: t("Isi Arena Portal", "Inside the Arena Portal"),
      ket: t("Dari catatan Update 3, 12 Desember 2026.", "From the Update 3 notes, 12 December 2026."),
      baris: [
        { nama: t("Musuhnya", "The enemies"), id: "Goblin, gingerbread man, present mimic, dan snowman jahat. Kamu melawannya bersama satu server.", en: "Goblins, gingerbread men, present mimics and evil snowmen. You fight them with your whole server." },
        { nama: t("Senjata Natal", "Christmas guns"), id: "Ada 10, dan terbuka seiring jumlah kill-mu.", en: "There are 10, and they unlock as you get kills." },
        { nama: "Santa Hat", id: "Drop langka dari musuh dan Nutcracker. Pasang di satu pet untuk +10% Money dari pet itu, selamanya.", en: "A rare drop from enemies and the Nutcracker. Put one on a pet for +10% Money from that pet, forever." },
        { nama: "Top Waves", id: "Papan peringkat untuk wave terjauh.", en: "A leaderboard for the furthest wave." },
      ],
    },
    {
      judul: t("Telur dan hewan Natal", "Christmas eggs and animals"),
      ket: t("Dari catatan Update 3 dan 4.", "From the notes of Update 3 and 4."),
      baris: [
        { nama: "Aurora Egg", id: "6 hewan, dari Aurora Hare sampai Aurora Dragon. Dari Candy Cane Shop atau Christmas Pass.", en: "6 animals, from the Aurora Hare to the Aurora Dragon. From the Candy Cane Shop or the Christmas Pass." },
        { nama: "Christmas Egg", id: "6 hewan, dari Winter Rose sampai Yule Dragon. Ada di Shop.", en: "6 animals, from the Winter Rose to the Yule Dragon. Found in the Shop." },
        { nama: "Christmas Pass", id: "50 tier, dengan Snow Lion, Krampus, dan Peppermint Cobra di antara hadiahnya.", en: "50 tiers, with the Snow Lion, Krampus and Peppermint Cobra among the rewards." },
        { nama: "Christmas Dice", id: "Selalu keluar angka 7, hanya sampai 27 Desember.", en: "Always rolls a 7, only until 27 December." },
        { nama: "Blizzard Yeti Egg", id: "Hadiah Frost Machine. Mesinnya sudah pergi pada 19 Desember.", en: "The Frost Machine reward. The machine left on 19 December." },
      ],
    },
    {
      judul: t("Ukuran, mutation, dan rarity tertinggi", "The top size, mutation and rarities"),
      ket: t("Hanya yang angkanya pernah diumumkan developer.", "Only the ones the developer has given numbers for."),
      baris: [
        { nama: "Titanic", id: "Ukuran terbesar, x40. Hanya 1 dari 15.000 tangkapan.", en: "The biggest size, x40. Only 1 in 15,000 catches." },
        { nama: "Frost", id: "Mutation dengan x15 cash. Dulu hanya didapat dari Frost Machine.", en: "A mutation worth x15 cash. It only came from the Frost Machine." },
        { nama: "Peppermint", id: "Mutation dengan 15x Money, dari present yang dijatuhkan Santa di Candy Cane Drive.", en: "A mutation worth 15x Money, from the presents Santa drops in the Candy Cane Drive." },
        { nama: "ASCENDED & INFINITE", id: "Dua rarity terbaru. Ada 4 hewan seperti ini di Subzero.", en: "The two newest rarities. There are 4 such animals in Subzero." },
      ],
    },
    {
      judul: t("Daily Quest dari Bounty Hunter", "Daily Quests from the Bounty Hunter"),
      ket: t("Dari catatan Update 1, 28 November 2026.", "From the Update 1 notes, 28 November 2026."),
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
        { nama: "Alien Planet", id: "Plasma Dragon, Acid Rex, dan Nebula Ray. Senjatanya Abductor, dan melengkapi Index-nya memberi Plasma Trail.", en: "Plasma Dragon, Acid Rex and Nebula Ray. Its gun is the Abductor, and completing its Index gives the Plasma Trail." },
        { nama: "Subzero", id: "Stage es terbaru, tempat rarity ASCENDED dan INFINITE.", en: "The newest ice stage, home to the ASCENDED and INFINITE rarities." },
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
