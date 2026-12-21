// Catatan KodeGG untuk +1 Power Fruit Evolution (Roblox, Power Fruits). Bahan: #announcements, #mini-announcements, #updates,
// dan #codes Discord resminya (26 Okt sampai 20 Des 2026, diekspor pemilik situs 21 Des 2026; kodenya di
// worker/src/pengumuman-manual.mjs), serta deskripsi dan 15 event resminya di Roblox (API publik, 21 Des 2026).
//
// Deskripsi resminya masih menyebut 5 world, padahal World 10 sudah terbit 17 Des: jumlah world diambil dari pengumuman.
// World 8 dan 9 tidak pernah diumumkan tersendiri di empat channel itu, jadi tanggalnya sengaja tidak ditebak.
// Nama 15 buah World 2 tidak ditulis: 7 Nov developer mengganti nama banyak buah, dan daftar nama barunya tak pernah terbit.
// Sengaja TIDAK ditulis: harga Robux, giveaway, isi Premium Track, nama pemain, dan urusan moderator. Tak ada yang diuji di
// dalam game.
const t = (id, en) => ({ id, en });

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("World, Trial & Raid Boss", "Worlds, Trials & Raid Bosses"),
    update: t(
      "Semua update +1 Power Fruit Evolution: World 2 sampai World 10, Sea Trials, Kaydo Hybrid, event musim dingin, dan kodenya.",
      "Every +1 Power Fruit Evolution update: World 2 to World 10, Sea Trials, Kaydo Hybrid, the winter event, and the codes.",
    ),
    panduan: t(
      "Cara menambah Power, mendapat buah dari Greenhouse, isi tiap world, raid boss, Sea Trials, dan Bounty.",
      "How to gain Power, grow fruits in the Greenhouse, what each world adds, raid bosses, Sea Trials and Bounties.",
    ),
  },
  diperbarui: "2026-12-21T15:30:00Z",
  ringkas: t(
    "+1 Power Fruit Evolution adalah game simulator di Roblox dari grup Power Fruits. Power-mu naik tiap detik, lalu dipakai melawan gelombang musuh dari satu world ke world berikutnya. Gamenya dibuat 23 September 2026, sudah dikunjungi lebih dari 16 juta kali, dan sekarang sampai World 10. Kodenya memberi Gold, Power, Seed, atau Summoning Scroll.",
    "+1 Power Fruit Evolution is a Roblox simulator by the Power Fruits group. Your Power rises every second, and you use it to fight waves of enemies from one world to the next. The game was created on 23 September 2026, has passed 16 million visits, and now goes up to World 10. Its codes give Gold, Power, Seeds or Summoning Scrolls.",
  ),
  mendatang: [
    {
      sampai: "2026-12-25T14:30:00Z",
      id: ["Admin Abuse 24 Desember pukul 21.30 WIB", "Developer menjanjikan boost gratis dan kejutan di dalam game. Jadwalnya dari event resmi di Roblox."],
      en: ["Admin Abuse on 24 December at 14:30 UTC", "The developer promises free boosts and surprises in game. The time comes from the official Roblox event."],
    },
    {
      sampai: "2026-12-27T14:30:00Z",
      id: ["Konten baru 26 Desember pukul 21.30 WIB", "Disertai Admin Abuse. Isi kontennya belum diumumkan."],
      en: ["New content on 26 December at 14:30 UTC", "It comes with another Admin Abuse. The developer has not said what the content is."],
    },
  ],
  ejaan: [
    { kode: "55KLIKES", id: "angka 55 di depan, tanpa spasi", en: "it starts with the number 55, no spaces" },
    { kode: "SEATRIALS", id: "TRIALS, bukan TRAILS", en: "TRIALS, not TRAILS" },
    { kode: "SETSAIL", id: "satu kata, tanpa spasi", en: "one word, no space" },
  ],
  ditolak: t(
    "WORLD4 dan WORLD6 beredar di situs lain, tapi tidak tercantum di channel kode resminya. Developer juga tidak menulis kapan sebuah kode habis, jadi coba kode yang terbaru dulu.",
    "WORLD4 and WORLD6 appear on other sites but are not listed in the official codes channel. The developer also does not say when a code runs out, so try the newest ones first.",
  ),
  angka: [
    {
      judul: t("Cara menjadi lebih kuat", "How to get stronger"),
      ket: t("Dari deskripsi resmi dan catatan update World 2.", "From the official description and the World 2 update notes."),
      baris: [
        { nama: "Power", id: "Naik 1 tiap detik dengan sendirinya. Latihan dan bertarung menambahnya lebih cepat.", en: "Goes up by 1 every second on its own. Training and fighting add it faster." },
        { nama: "Gold", id: "Didapat dari gelombang musuh. Sejak Desember bisa dipakai menaikkan kecepatan jalan untuk selamanya.", en: "Earned from waves of enemies. Since December it can also raise your walking speed for good." },
        { nama: "Greenhouse", id: "Tanam Seed di sini untuk mendapat buah baru, dari grade F sampai SSS.", en: "Plant Seeds here to roll new fruits, from grade F to SSS." },
        { nama: "Super Grow", id: "Peluang di Greenhouse menjadi 10x lebih baik.", en: "Makes your Greenhouse odds 10x better." },
        { nama: "Rebirth", id: "Ada versi Instant dan Auto, jadi tidak perlu kembali ke spawn.", en: "Comes in Instant and Auto versions, so you do not go back to spawn." },
        { nama: "Title", id: "Title yang dipakai menambah Power, Damage, dan Gold.", en: "The title you wear boosts Power, Damage and Gold." },
        { nama: t("Latihan 3x", "3x training"), id: "Boost 3x saat latihan dengan menonton iklan pendek.", en: "A 3x boost while training for watching a short ad." },
      ],
    },
    {
      judul: t("Buah dan jurusnya", "Fruits and their moves"),
      ket: t("Jumlah dan nama dari deskripsi resmi, 21 Desember 2026.", "Count and names from the official description, 21 December 2026."),
      baris: [
        { nama: t("Jumlah buah", "Number of fruits"), id: "115, antara lain Rubber, Blaze, Thunder, Void, Sun, dan Glitch.", en: "115, including Rubber, Blaze, Thunder, Void, Sun and Glitch." },
        { nama: t("Buah Divine", "Divine fruits"), id: "Phoenix, Sun Warrior, Kraken, Cosmos, Eclipse, dan Cerberus.", en: "Phoenix, Sun Warrior, Kraken, Cosmos, Eclipse and Cerberus." },
        { nama: "Special", id: "Isi dulu tenaganya, lalu lepaskan serangan buah yang besar.", en: "Charge it up, then release one huge fruit attack." },
        { nama: "Utility Move", id: "Tombol E. Tiap buah punya satu: stun, perisai, dash, atau wujud hewan.", en: "The E key. Every fruit has one: a stun, a shield, a dash or an animal form." },
        { nama: "Awakening", id: "Kemampuan buah yang dibuka lewat Trials. Ditambah lagi 28 November.", en: "Fruit abilities unlocked through the Trials. More were added on 28 November." },
        { nama: t("Buah buatan pemain", "Player-made fruits"), id: "Enam ide terpilih: Wind, Glitch, Sun, Star, Ink, dan Dream.", en: "Six ideas were picked: Wind, Glitch, Sun, Star, Ink and Dream." },
      ],
    },
    {
      judul: t("Summon dan Haki", "Summons and Haki"),
      ket: t("Dari catatan update World 2 sampai World 7.", "From the notes of World 2 to World 7."),
      baris: [
        { nama: "Character Summons", id: "Dimulai dengan 36 karakter dari grade F sampai SSS, ditambah 10 di World 3 dan beberapa lagi di World 7.", en: "Started with 36 characters from grade F to SSS, plus 10 in World 3 and a few more in World 7." },
        { nama: t("Gunanya", "What they do"), id: "Ikut bertarung dan menambah Power, Gold, Luck, dan Health.", en: "They fight beside you and boost Power, Gold, Luck and Health." },
        { nama: t("Duplikat", "Duplicates"), id: "Karakter yang sama dipakai untuk menaikkan bintangnya.", en: "Getting the same character again raises its stars." },
        { nama: "Banner", id: "Ada banner rate-up yang berganti tiap minggu.", en: "A rate-up banner changes every week." },
        { nama: "Summoning Scroll", id: "Jatuh 1,5x lebih sering di World 2. Juga ada di beberapa kode dan Bounty.", en: "Drops 1.5x more often in World 2. Some codes and Bounties give them too." },
        { nama: "Haki Armor", id: "Menambah Defense. Shadow Haki dari raid, misalnya, memberi Defense +68%.", en: "Adds Defense. Shadow Haki from raids, for example, gives Defense +68%." },
      ],
    },
    {
      judul: t("Boss dan mode yang bisa dimainkan", "Bosses and modes to play"),
      ket: t("Dari pengumuman, event, dan deskripsi resminya.", "From the announcements, events and official description."),
      baris: [
        { nama: "Raid Boss", id: "Dragon Beast, Shadow Lord, dan Grand Lady. Dilawan bersama pemain lain.", en: "Dragon Beast, Shadow Lord and Grand Lady. You take them on with other players." },
        { nama: "Kaydo Hybrid", id: "Boss terpisah yang datang 28 November.", en: "A separate boss fight added on 28 November." },
        { nama: "Sea Trials", id: "Mode per ronde sejak 21 November. Dari sini kemampuan buah dibuka.", en: "A mode played in rounds since 21 November. It is how you unlock fruit abilities." },
        { nama: "Inferno Down", id: "Trial kedua: bertarung dari ruang ke ruang, makin lama makin dalam.", en: "The second trial: fight room to room, deeper and deeper." },
        { nama: "Winter Trial", id: "Dungeon musim dingin, ditambahkan 5 Desember.", en: "A winter dungeon, added on 5 December." },
        { nama: "Bounty", id: "Cari dan kalahkan karakter buronan untuk mendapat Scroll dan Ticket.", en: "Find and beat wanted characters for Scrolls and Tickets." },
        { nama: "Deep Freeze", id: "Event musim dingin dengan mesin di lobby yang punya hitung mundur.", en: "A winter event with a machine in the lobby that runs on a countdown." },
      ],
    },
    {
      judul: t("Kapan tiap world dibuka", "When each world opened"),
      ket: t("World 8 dan 9 tidak diumumkan tersendiri, jadi tanggalnya tidak kami tulis.", "World 8 and 9 had no announcement of their own, so we leave their dates out."),
      baris: [
        { nama: "World 2", id: "31 Oktober. Berisi 10 pulau dan 24 stage.", en: "31 October. Has 10 islands and 24 stages." },
        { nama: "World 3", id: "7 November. Disusul 20 buah, 10 summon, dan 14 Haki baru.", en: "7 November. Came with 20 fruits, 10 summons and 14 Hakis." },
        { nama: "World 4", id: "12 November. Bertema pertempuran marine.", en: "12 November. Themed around the battle of the marines." },
        { nama: "World 5", id: "14 November. Bersama raid boss Grand Lady.", en: "14 November. Arrived with the Grand Lady raid boss." },
        { nama: "World 6", id: "18 November, sebagai update tengah minggu.", en: "18 November, as a midweek update." },
        { nama: "World 7", id: "26 November. Bersama sistem Bounty.", en: "26 November. Arrived with the Bounty system." },
        { nama: "World 10", id: "17 Desember. Bersama 3 kode baru.", en: "17 December. Arrived with 3 new codes." },
      ],
    },
  ],
  lain: [
    {
      id: ["Mentok di ujung world, harus bagaimana?", "Developer tahu banyak pemain mentok di akhir tiap world. Pada 17 Desember mereka bertanya soal mekanik Ascension lewat polling, dan 80% pemain setuju. Ascension belum ada di dalam game per 21 Desember. Sementara itu, Trials, Bounty, dan raid boss masih bisa dimainkan untuk hadiah tambahan."],
      en: ["Stuck at the end of a world?", "The developers know many players get stuck at the end of each world. On 17 December they asked about an Ascension mechanic in a poll, and 80% voted yes. As of 21 December it is not in the game yet. Until then, Trials, Bounties and raid bosses are the other ways to earn rewards."],
    },
    {
      id: ["Kenapa nama buahnya berubah?", "Sejak update World 3 developer mengganti nama sebagian buah, jurus, dan isi game lainnya untuk menghindari masalah hak cipta. Kalau panduan lama menyebut nama yang tidak kamu temukan, kemungkinan itu nama sebelum November."],
      en: ["Why did the fruit names change?", "Since the World 3 update the developers have renamed some fruits, abilities and other content to avoid copyright issues. If an older guide mentions a name you cannot find, it is probably the one used before November."],
    },
    {
      id: ["Kapan update biasanya keluar?", "Event resminya di Roblox belakangan jatuh tiap Kamis dan Sabtu pukul 21.30 WIB. Hari Sabtu yang membawa konten baru, sedangkan Kamis berisi Admin Abuse. Kode baru biasanya muncul di sekitar jam itu."],
      en: ["When do updates usually come out?", "The official Roblox events have lately been every Thursday and Saturday at 14:30 UTC. Saturday brings the new content, Thursday is an Admin Abuse. New codes tend to show up around that time."],
    },
    {
      id: ["Apakah satu kode bisa dipakai dua kali?", "Tidak. Menurut developer, tiap kode hanya berlaku sekali per pemain. Kolom kodenya ada di bagian paling bawah Shop."],
      en: ["Can I use a code twice?", "No. The developers say each code works once per player. The code box is at the very bottom of the Shop."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/NfSFApt3BY",
    id: ["Dirangkum dari pengumuman di", "Discord resmi +1 Power Fruit Evolution"],
    en: ["Summarised from the announcements on the", "official +1 Power Fruit Evolution Discord"],
  },
  update: [
    { waktu: "2026-12-19T14:30:00Z", kode: [],
      id: ["Konten baru dan Admin Abuse", "Event Sabtu yang rutin. Developer tidak merinci isi kontennya."],
      en: ["New content and Admin Abuse", "The regular Saturday event. The developer did not list what was new."] },
    { waktu: "2026-12-17T14:28:00Z", besar: true, kode: ["WORLD10", "55KLIKES", "HAKIPACK"],
      id: ["World 10", "World terbaru, dibuka bersama tiga kode. Di hari yang sama developer bertanya soal mekanik Ascension."],
      en: ["World 10", "The newest world, opened together with three codes. That same day the developers asked about an Ascension mechanic."] },
    { waktu: "2026-12-12T14:30:00Z", kode: [],
      id: ["Admin Abuse 10 dan 12 Desember", "Dua event dalam satu minggu, yang kedua disertai konten baru dan perbaikan bug."],
      en: ["Admin Abuse on 10 and 12 December", "Two events in one week, the second with new content and bug fixes."] },
    { waktu: "2026-12-05T14:30:00Z", besar: true, kode: [],
      id: ["Winter Trial dan Deep Freeze", "Dungeon musim dingin dan event baru di lobby."],
      en: ["Winter Trial and Deep Freeze", "A winter dungeon and a new event in the lobby."],
      rincian: {
        id: ["Winter Trial: dungeon trial baru", "Deep Freeze: event musim dingin", "Kecepatan jalan: bisa dinaikkan dengan Gold dan tidak hilang lagi", "Bug: kecepatan yang berlipat sendiri sudah diperbaiki"],
        en: ["Winter Trial: a new trial dungeon", "Deep Freeze: a winter event", "Walking speed: can be raised with Gold and stays for good", "Bug: speeds that multiplied at random are fixed"],
      } },
    { waktu: "2026-12-03T00:00:00Z", kode: [],
      id: ["Admin Abuse dan konten baru", "Update tengah minggu dengan perbaikan bug."],
      en: ["Admin Abuse and new content", "A midweek update with bug fixes."] },
    { waktu: "2026-11-28T14:30:00Z", besar: true, kode: ["SETSAIL", "UNCHARTED", "MECHA"],
      id: ["Kaydo Hybrid dan trial kedua", "Boss baru, trial baru, dan Season Pass berikutnya."],
      en: ["Kaydo Hybrid and a second trial", "A new boss, a new trial and the next Season Pass."],
      rincian: {
        id: ["Kaydo Hybrid: pertarungan boss baru", "Trials: event baru dan ronde yang lebih banyak", "Awakening: kemampuan baru di dalam Trials", "Season Pass: season baru"],
        en: ["Kaydo Hybrid: a brand new boss fight", "Trials: a new event and more rounds to climb", "Awakening: new abilities in the Trials", "Season Pass: a new season"],
      } },
    { waktu: "2026-11-26T00:00:00Z", besar: true, kode: [],
      id: ["World 7 dan Bounty", "Karakter buronan sekarang bisa dicari dan dikalahkan untuk hadiah."],
      en: ["World 7 and Bounties", "Wanted characters can now be found and beaten for rewards."],
      rincian: {
        id: ["World 7: world baru", "Bounty: hadiahnya Scroll dan Ticket", "Summon: karakter baru"],
        en: ["World 7: a new world", "Bounties: they pay Scrolls and Tickets", "Summons: new characters"],
      } },
    { waktu: "2026-11-21T14:30:00Z", besar: true, kode: ["SEATRIALS", "ENDLESS", "AWAKENING"],
      id: ["Sea Trials", "Mode ronde yang dipilih pemain lewat polling, dengan cara baru membuka kemampuan buah."],
      en: ["Sea Trials", "A round-based mode that players voted for, with a new way to unlock fruit abilities."] },
    { waktu: "2026-11-18T23:30:00Z", besar: true, kode: [],
      id: ["World 6", "Update kecil di tengah minggu, tiga hari sebelum Sea Trials."],
      en: ["World 6", "A small midweek update, three days before Sea Trials."] },
    { waktu: "2026-11-14T14:30:00Z", besar: true, kode: ["WORLD5", "GRANDLADY"],
      id: ["World 5 dan Grand Lady", "World baru bersama raid boss baru."],
      en: ["World 5 and Grand Lady", "A new world with a new raid boss."],
      rincian: {
        id: ["Grand Lady: raid boss baru dengan hadiahnya sendiri", "Buah dan Haki: ada yang baru", "Trainer: tempat latihan baru"],
        en: ["Grand Lady: a new raid boss with its own rewards", "Fruits and Hakis: new ones to collect", "Trainers: new ones to level up on"],
      } },
    { waktu: "2026-11-12T00:00:00Z", besar: true, kode: [],
      id: ["World 4: pertempuran marine", "Dirilis di tengah minggu karena banyak pemain meminta konten lebih cepat."],
      en: ["World 4: battle of the marines", "Released midweek because many players asked for content sooner."],
      rincian: {
        id: ["World 4: world baru", "Buah dan Haki: ada yang baru", "Trainer: tempat latihan baru"],
        en: ["World 4: a new world", "Fruits and Hakis: new ones to unlock", "Trainers: new ones to level up on"],
      } },
    { waktu: "2026-11-07T14:30:00Z", besar: true, kode: ["WORLD3", "SCROLLS", "SEEDS"],
      id: ["World 3 dan Boss Raids", "Raid boss pertama. Kodenya menyusul dua hari kemudian."],
      en: ["World 3 and Boss Raids", "The first raid bosses. The codes followed two days later."],
      rincian: {
        id: ["World 3: map, lobby, dan trainer baru", "Boss Raids: lawan boss besar", "Buah: 20 yang baru", "Summon: 10 yang baru", "Haki: 14 yang baru", "Nama: sebagian buah dan jurus diganti namanya"],
        en: ["World 3: a new map, lobby and trainers", "Boss Raids: take down massive bosses", "Fruits: 20 new ones", "Summons: 10 new ones", "Hakis: 14 new ones", "Names: some fruits and abilities were renamed"],
      } },
    { waktu: "2026-10-31T14:00:00Z", besar: true, kode: ["WORLD2", "SUMMON"],
      id: ["World 2 dan Character Summons", "Update besar pertama, dengan pulau baru, summon, dan 15 buah."],
      en: ["World 2 and Character Summons", "The first big update, with new islands, summons and 15 fruits."],
      rincian: {
        id: ["World 2: 10 pulau dan 24 stage", "Character Summons: 36 karakter dari F sampai SSS", "Buah: 15 yang baru, masing-masing dengan combo 3 pukulan dan Special", "Utility Move: jurus bantuan di tombol E", "Rebirth: versi Instant dan Auto", "Super Grow: peluang 10x di Greenhouse"],
        en: ["World 2: 10 islands and 24 stages", "Character Summons: 36 characters from F to SSS", "Fruits: 15 new ones, each with a 3-hit combo and a Special", "Utility Moves: a support move on the E key", "Rebirth: Instant and Auto versions", "Super Grow: 10x odds in the Greenhouse"],
      } },
    { waktu: "2026-10-26T05:15:00Z", besar: true, kode: ["SECRETCODE", "WELCOME5000", "POWER"],
      id: ["Season 1: Grand Line", "Season Pass pertama, bersama tiga kode pertama. Berakhir 30 November."],
      en: ["Season 1: Grand Line", "The first Season Pass, together with the first three codes. It ended on 30 November."],
      rincian: {
        id: ["Season Pass: 30 tier, semuanya ada hadiahnya", "Jalur gratis: Power, Gold, Seed, dan Haki Egg", "Daily Quest: 4 misi baru tiap hari untuk XP"],
        en: ["Season Pass: 30 tiers, every one with a reward", "Free track: Power, Gold, Seeds and Haki Eggs", "Daily quests: 4 new ones every day for XP"],
      } },
    { waktu: "2026-09-23T17:47:00Z", kode: [],
      id: ["Gamenya dibuat", "Tanggal ini dari halaman Roblox-nya."],
      en: ["The game was created", "This date comes from its Roblox page."] },
  ],
};
