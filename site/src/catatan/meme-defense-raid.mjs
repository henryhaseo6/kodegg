// Halaman "Raids, Jupiter & Meme Rift" di panduan Meme Defense. Bahan: layar Stage Info, raid, turnamen, dan Meme Rift di screenshot
// pemain, serta obrolan #questions dan #general Discord resminya, 24 sampai 27 Desember 2026. Yang cuma dari obrolan ditulis sebagai
// kata pemain. Belum pasti: apakah HP musuh naik kalau pemainnya lebih banyak. Diperbarui 30 Des dari chat dan screenshot 27 sampai 29 Des.
import { g, t } from "./meme-defense-gambar.mjs";

export const raid = {
  judul: t("Panduan raid, Jupiter, dan Meme Rift", "Raid, Jupiter and Meme Rift guide"),
  ket: t(
    "HP boss dan musuh, tim yang berhasil sendirian, tempat memasang unit, dan hadiah tiap mode. Dari layar game dan obrolan pemain, 24 sampai 29 Desember 2026.",
    "Boss and enemy health, teams that cleared it alone, where to place units and what each mode pays. From game screens and player chat, 24 to 29 December 2026.",
  ),
  baris: [
    {
      nama: t("Mode mana untuk apa", "Which mode for what"),
      id: "Mulai dari yang kamu butuhkan:",
      en: "Start from what you need:",
      butir: {
        id: [
          "Raga dan Adapted Wheel: raid Cursed Beach.",
          "Item evolusi Sorceress dan Ultra Knight: raid Royal Arena.",
          "CaseOh dan Burrito: event 2011 Jupiter Incident.",
          "Gems dan Trait Shards sekali ambil: Meme Rift.",
          "Essence: hourly challenge, lalu stage Mastery.",
        ],
        en: [
          "Raga and the Adapted Wheel: the Cursed Beach raid.",
          "Evolution items for Sorceress and Ultra Knight: the Royal Arena raid.",
          "CaseOh and the Burrito: the 2011 Jupiter Incident event.",
          "One-time Gems and Trait Shards: the Meme Rift.",
          "Essence: hourly challenges, then Mastery stages.",
        ],
      },
    },
    {
      nama: t("Cursed Beach: tiga act", "Cursed Beach: the three acts"),
      id: "Act 1 bernama Cursed Tide, Act 2 Dead in the Water, dan Act 3 Pulling the Strings. Act 1 dan 3 punya 25 wave.",
      en: "Act 1 is Cursed Tide, Act 2 Dead in the Water and Act 3 Pulling the Strings. Acts 1 and 3 have 25 waves.",
      butir: {
        id: [
          "Boss Act 1 di Nightmare punya 1,001,898 HP.",
          "Boss Act 3 kira-kira 400K HP di Normal dan 1.2M sampai 1.5M di Hard, kata pemain.",
          "Hadiah Act 3 di Normal: 125 Gems, 100-125 koin raid, 1 Soul Essence (50%), Adapted Wheel (3%), dan Raga (1%).",
          "Hadiah Act 3 di Hard: 125 Gems, 200-250 koin raid, 2 Soul Essence (50%), Adapted Wheel (6%), dan Raga (2%).",
          "Layar raid menunjukkan pity 300 untuk Raga dan 55 untuk Adapted Wheel.",
          "Sebagian musuh bangkit lagi dan menjadi tidak terlihat, kata pemain. Sisakan satu unit di ujung jalur.",
        ],
        en: [
          "The Act 1 boss on Nightmare has 1,001,898 HP.",
          "Players put the Act 3 boss at roughly 400K HP on Normal and 1.2M to 1.5M on Hard.",
          "Act 3 rewards on Normal: 125 Gems, 100-125 raid coins, 1 Soul Essence (50%), Adapted Wheel (3%) and Raga (1%).",
          "Act 3 rewards on Hard: 125 Gems, 200-250 raid coins, 2 Soul Essence (50%), Adapted Wheel (6%) and Raga (2%).",
          "The raid screen shows a pity of 300 for Raga and 55 for the Adapted Wheel.",
          "Players say some enemies stand up again and turn invisible. Keep one unit at the end of the path.",
        ],
      },
      foto: [g("raid-rewards", "Hadiah di Normal: 125 Gems, Soul Essence 50%, Adapted Wheel 3%", "Rewards on Normal: 125 Gems, Soul Essence 50%, Adapted Wheel 3%"), g("raid-rewards-hard", "Hadiah Act 3 di Hard: Raga 2% dan Adapted Wheel 6%", "Act 3 rewards on Hard: Raga 2% and Adapted Wheel 6%", true)],
    },
    {
      nama: t("Skill check dan stun di Cursed Beach", "Cursed Beach skill check and stun"),
      id: "Stun-nya datang berkala dan mengenai unit di seluruh map, meski Doom terpasang. Sejak 27 Desember, sebuah lingkaran muncul sebelum stun datang. Cara pemain menghadapinya:",
      en: "The stun comes on a timer and hits units all over the map, even with Doom placed. Since 27 December a circle appears before the stun arrives. How players deal with it:",
      butir: {
        id: [
          "Tekan Space saat penandanya melewati bagian hijau. Kata beberapa pemain, stun baru datang setelah 4 kali gagal. Beberapa pemain lain tetap terkena stun meski menekan tepat waktu.",
          "Kamu boleh mengabaikannya saat memakai macro. Stun-nya dibuat lebih pendek bersamaan dengan skill check ini. Pada minggu rilis lamanya masih sekitar 5 sampai 8 detik.",
          "Bawa Raga kalau sudah punya. Ia cuma terkena satu kali, lalu kebal.",
          "Sebar unit damage, dan taruh satu atau dua di ujung jalur untuk musuh yang lolos selama stun.",
          "Unit yang terkena stun bisa dijual lalu dipasang lagi. Jangan lakukan ini saat merekam macro, karena rekamannya jadi kacau.",
          "Dua unit stun, misalnya dua Zapper, menahan musuh selama unitmu berhenti.",
        ],
        en: [
          "Press Space when the marker crosses the green part. Several players say the stun only comes after 4 misses. A few others were still stunned even though they hit it in time.",
          "You can ignore it while using a macro. The stun became shorter when the skill check was added. In release week it still lasted about 5 to 8 seconds.",
          "Bring Raga if you have him. He is stunned once and then immune.",
          "Spread out your damage units, and keep one or two at the end of the path for enemies that slip through during a stun.",
          "You can sell a stunned unit and place it again. Do not do this while recording a macro, because it breaks the recording.",
          "Two stun units, for example two Zappers, hold enemies while your units are stopped.",
        ],
      },
    },
    {
      nama: t("Tempat memasang unit di Act 3", "Where to place units in Act 3"),
      id: "Dua susunan yang berhasil di Nightmare:",
      en: "Two setups that worked on Nightmare:",
      butir: {
        id: [
          "Di bagian lurus sebelum belokan, ditambah dua unit jauh di belakang. Tim ini mencapai wave 25 dalam 5:42.",
          "Semua unit di dalam belokan di tengah map. Pemainnya butuh sekitar 8:30.",
          "Di Normal kamu juga bisa memasang di depan, dekat tempat musuh muncul.",
        ],
        en: [
          "On the straight part before the corner, plus two units far back. This team reached wave 25 in 5:42.",
          "All units inside the bend in the middle of the map. That player needed about 8:30.",
          "On Normal you can also set up at the front, close to where enemies appear.",
        ],
      },
      foto: [g("beach-placement", "Unit berbaris di bagian lurus sebelum belokan, Act 3 Nightmare", "Units lined up on the straight part before the corner, Act 3 on Nightmare", true)],
    },
    {
      nama: t("Tim solo untuk Act 3", "Solo teams for Act 3"),
      id: "Tim yang dipakai pemain untuk menang sendirian:",
      en: "Teams players used to win on their own:",
      butir: {
        id: [
          "Sorceress, Itaduro, Mr. B.E.S.T, 67 Kid, Butcher, dan Zapper.",
          "67 Kid, Lazybones, Sorceress, dan Zapper yang sudah evolusi, ditambah satu unit farm.",
          "67 Kid, Toju, Jogu, dan Itaduro.",
          "67 Kid, Golden Feddy, dan Zapper yang sudah evolusi dengan trait setingkat Knight. Satu Zapper di depan, satu di belakang.",
          "Lazybones, Hakuro, Doom, Honeybun Bandit, Zapper, dan 67 Kid.",
        ],
        en: [
          "Sorceress, Itaduro, Mr. B.E.S.T, 67 Kid, Butcher and Zapper.",
          "Evolved 67 Kid, Lazybones, Sorceress and Zapper, plus one farm unit.",
          "67 Kid, Toju, Jogu and Itaduro.",
          "Evolved 67 Kid, Golden Feddy and Zapper with traits on the level of Knight. One Zapper at the front, one at the back.",
          "Lazybones, Hakuro, Doom, Honeybun Bandit, Zapper and 67 Kid.",
        ],
      },
    },
    {
      nama: t("Berapa lama sampai Raga keluar", "How long until Raga drops"),
      id: "Peluangnya 1% di Normal dan 2% di Hard, dengan pity 300 kemenangan. Keberuntungannya sangat beragam: ada yang mendapatkannya di kemenangan ke-4, ke-31, dan ke-36, dan ada yang belum mendapatkannya sesudah 156. Dengan 6 menit per putaran, 300 kemenangan memakan sekitar 30 jam. Pilih Hard selama waktunya tidak lebih dari dua kali Normal.",
      en: "The chance is 1% on Normal and 2% on Hard, with a pity of 300 wins. Luck varies a lot: players got him on win 4, 31 and 36, and one still had nothing after 156. At 6 minutes per run, 300 wins take about 30 hours. Pick Hard as long as it does not take more than twice as long as Normal.",
    },
    {
      nama: t("Raid Royal Arena", "Royal Arena raid"),
      id: "Tempat tongkat Sorceress dan gada Ultra Knight. Peluangnya naik di tiap act, kata pemain:",
      en: "Home of the Sorceress staff and the Ultra Knight mace. Players say the chance rises with each act:",
      butir: {
        id: [
          "Normal: 1% di Act 1, 2% di Act 2, 3% di Act 3.",
          "Hard: dua kali lipat, jadi 6% di Act 3.",
          "Pity-nya sekitar 50, dan kedua item bisa jatuh di act yang sama.",
        ],
        en: [
          "Normal: 1% in Act 1, 2% in Act 2, 3% in Act 3.",
          "Hard: twice that, so 6% in Act 3.",
          "The pity is around 50, and both items can drop in the same act.",
        ],
      },
    },
    {
      nama: t("Belanja di raid shop", "What to buy in the raid shop"),
      id: "Koin raid didapat dari raid. Urutan belanja yang masuk akal:",
      en: "You earn raid coins in raids. A sensible order:",
      butir: {
        id: [
          "Item evolusi dulu kalau kamu punya unitnya: Inverted Spear of Heaven untuk Toju (sekitar 1,500 koin) dan Six Eyes untuk Gowjo.",
          "Trait Shard: 50 koin, paling banyak 50 per restock.",
          "Cursed Finger: 150 koin, paling banyak 15 per restock.",
          "Restock-nya tiap minggu, kata banyak pemain. Sisa waktu yang disebut dua pemain mengarah ke Selasa pukul 00:00 UTC. Cek hitungan mundurnya di toko sebelum kamu menyimpan koin.",
        ],
        en: [
          "Evolution items first if you own the unit: the Inverted Spear of Heaven for Toju (about 1,500 coins) and the Six Eyes for Gowjo.",
          "Trait Shards: 50 coins, up to 50 per restock.",
          "Cursed Fingers: 150 coins, up to 15 per restock.",
          "It restocks every week, according to many players. The time left that two players reported points to Tuesday at 00:00 UTC. Check the timer in the shop before you save up coins.",
        ],
      },
    },
    {
      nama: t("Jupiter: musuh dan hadiahnya", "Jupiter: enemies and rewards"),
      id: "Musuhnya berupa kunci, dan semuanya kebal Physical. HP di Nightmare:",
      en: "The enemies are keys, and all of them are immune to Physical damage. Their HP on Nightmare:",
      butir: {
        id: [
          "Wave 2: Rusted Key 1.61K, Bronze Key 3.22K, Silver Key 7.08K, Gold Key 12.9K.",
          "Wave 17: Rusted Key 6.27K, Bronze Key 12.5K, Silver Key 27.6K, Gold Key 310.6K.",
          "Boss di wave 20 adalah Ultra Key.",
          "Drop: CaseOh 2% dan Burrito 5%. Stage Info menulis 2 Burrito, tapi layar kemenangan seorang pemain memperlihatkan 1.",
          "Satu kemenangan memakan waktu sekitar 7 sampai 9 menit. Gems-nya cuma 50, jadi mainkan ini untuk CaseOh, bukan untuk Gems.",
        ],
        en: [
          "Wave 2: Rusted Key 1.61K, Bronze Key 3.22K, Silver Key 7.08K, Gold Key 12.9K.",
          "Wave 17: Rusted Key 6.27K, Bronze Key 12.5K, Silver Key 27.6K, Gold Key 310.6K.",
          "The boss on wave 20 is the Ultra Key.",
          "Drops: CaseOh 2% and the Burrito at 5%. Stage Info lists 2 Burritos, but one player's win screen shows 1.",
          "One win takes about 7 to 9 minutes. It pays only 50 Gems, so play it for CaseOh, not for Gems.",
        ],
      },
      foto: [g("jupiter-enemies", "Musuh Jupiter di wave 2 beserta HP-nya", "The Jupiter enemies on wave 2 with their HP", true)],
    },
    {
      nama: t("Jupiter: tugas dan hadiahnya", "Jupiter: tasks and their rewards"),
      id: "Daftar \"Your orders\" di layar event memberi hadiah satu kali. Kerjakan sambil mengejar CaseOh:",
      en: "The \"Your orders\" list on the event screen pays out once. Work on it while you farm CaseOh:",
      butir: {
        id: [
          "Bunuh 5,000 Key: 50 Trait Reroll dan gelar Key Slayer.",
          "Menang 50 kali: 3,000 Gems.",
          "Menang dalam 10 menit: 50 Stat Cube.",
          "Menang tanpa base terkena damage: 10 Stat Lock.",
          "Selesaikan semua tugas: 10,000 Gems.",
        ],
        en: [
          "Kill 5,000 Keys: 50 Trait Rerolls and the Key Slayer title.",
          "Clear the stage 50 times: 3,000 Gems.",
          "Clear it in 10 minutes: 50 Stat Cubes.",
          "Clear it without the base taking damage: 10 Stat Locks.",
          "Complete all tasks: 10,000 Gems.",
        ],
      },
      foto: [g("jupiter-orders", "Daftar tugas event Jupiter di layar seorang pemain", "The Jupiter task list on one player's screen", true)],
    },
    {
      nama: t("Jupiter: menjaga empat jalur", "Jupiter: holding four lanes"),
      id: "Kata seorang pemain, jalur baru terbuka tiap 5 wave sampai ada empat. Boss datang dari jalur pertama. Pemain baru paling sering kalah di wave 10, saat portal berikutnya terbuka.",
      en: "One player says a new lane opens every 5 waves until there are four. The boss comes down the first one. New players lose most often on wave 10, when another portal opens.",
      langkah: {
        id: [
          "Bangun jalur pertama dengan unit terkuatmu, dan pasang unit farm.",
          "Sebelum wave 5, 10, dan 15, siapkan yen untuk memasang satu unit di jalur yang baru.",
          "Pasang semua unit di luar lingkaran ungu musuh, supaya The Ringing tidak menghapusnya.",
          "Simpan upgrade terakhir untuk jalur pertama sebelum boss datang di wave 20.",
        ],
        en: [
          "Build the first lane with your strongest unit, and place your farm unit.",
          "Before waves 5, 10 and 15, keep enough yen to place one unit on the new lane.",
          "Place every unit outside the purple circles of the enemies, so The Ringing does not delete it.",
          "Save the last upgrades for the first lane before the boss arrives on wave 20.",
        ],
      },
      foto: [g("jupiter-team", "Tim Jupiter: 67 Kid, Zapper, Lazybones, Toju, Raga, dan Hakuro", "A Jupiter team: 67 Kid, Zapper, Lazybones, Toju, Raga and Hakuro")],
    },
    {
      nama: t("Jupiter sendirian dengan macro", "Jupiter alone with the Macro"),
      id: "Seorang pemain memenangkannya sendirian dengan Raga yang sudah evolusi, Raga yang belum evolusi, Lazybones, 67 Kid, dan Jogu di empat jalur. Yang lain menyebut Raga, 67 Kid, dan Lazybones ditambah satu Mythical bagus sebagai syarat minimal. Jangan pakai Toju di sini, karena macro tidak mengganti senjatanya.",
      en: "One player won it alone with an evolved Raga, an unevolved Raga, Lazybones, 67 Kid and Jogu on the four lanes. Another calls Raga, 67 Kid and Lazybones plus one more good Mythical the minimum. Leave Toju out here, because the Macro does not switch his weapon.",
    },
    {
      nama: t("Meme Rift: baca Stage Elements dulu", "Meme Rift: read Stage Elements first"),
      id: "Panel di kanan atas menulis elemen yang diperkuat dan dilemahkan di lantai itu. Di lantai 41 seorang pemain melihat Earth +25% dan Blitz -45%, jadi Zapper kehilangan hampir setengah damage-nya di sana. Kalau kamu kalah di satu lantai, cek panel ini sebelum me-roll trait.",
      en: "A panel at the top right shows which elements are boosted and weakened on that floor. On floor 41 one player saw Earth +25% and Blitz -45%, so Zapper loses almost half his damage there. If you lose on a floor, check this panel before you roll traits.",
      foto: [g("stage-elements", "Stage Elements di lantai 41: Earth +25%, Blitz -45%", "Stage Elements on floor 41: Earth +25%, Blitz -45%")],
    },
    {
      nama: t("Meme Rift: di mana pemain berhenti", "Meme Rift: where players get stuck"),
      id: "Patokan dari pemain yang sudah naik tinggi:",
      en: "Landmarks from players who climbed high:",
      butir: {
        id: [
          "Lantai 1 sampai 50: hadiah sering datang. Selesaikan ini lebih dulu.",
          "Sekitar lantai 130: musuh NUKE mulai menghapus unit di dekatnya saat mati.",
          "Lantai 150: musuh punya 800K sampai 1.5M HP dan menurunkan damage unitmu, kata seorang pemain.",
          "Lantai 160: banyak tim kuat berhenti di sini.",
          "Lantai 161: musuh Yellow Siphon menyedot range unitmu. Kill mereka secepatnya, atau pasang unit range panjang agak jauh dari jalur.",
          "Sekitar lantai 190 pemain mentok lagi. Peringkat pertama ada di sekitar lantai 210 sampai 220 pada 29 Desember, kata dua pemain.",
          "Map tiap blok diambil dari story, misalnya Pizza Place, Happy Home, dan Royal Clash.",
        ],
        en: [
          "Floors 1 to 50: rewards come often. Clear this part first.",
          "Around floor 130: NUKE enemies start removing nearby units when they die.",
          "Floor 150: enemies have 800K to 1.5M HP and lower your damage, according to one player.",
          "Floor 160: many strong teams stop here.",
          "Floor 161: Yellow Siphon enemies drain the range of your units. Kill them fast, or place long range units a little away from the path.",
          "Around floor 190 players get stuck again. First place was at about floor 210 to 220 on 29 December, according to two players.",
          "Each block reuses a story map, for example Pizza Place, Happy Home and Royal Clash.",
        ],
      },
    },
    {
      nama: t("Meme Rift: hadiah peringkat", "Meme Rift: ranking rewards"),
      id: "Top 500 mendapat unit Conqueror, dan Top 50 mendapat versi Shiny. Kata pemain, hadiahnya baru dibagikan saat season berakhir, dan kamu harus masih ada di peringkat itu. Tanggal akhirnya belum diketahui, jadi cek posisimu sesekali.",
      en: "The Top 500 get the Conqueror unit, and the Top 50 get the Shiny version. Players say the rewards only arrive when the season ends, and you must still hold that rank. The end date is not known, so check your position now and then.",
    },
    {
      nama: t("Weekly challenge", "Weekly challenge"),
      id: "Hadiahnya sekali per minggu, jadi mengulangnya tidak memberi apa-apa.",
      en: "It pays once per week, so repeating it gives nothing.",
      butir: {
        id: [
          "Di minggu rilis, musuh NUKE dengan lingkaran merah menghapus atau memberi stun ke unit saat mati.",
          "Doom menahan ledakannya di sini. Tanpa Doom, pasang unit di luar lingkaran merah.",
          "Stage ini tidak bisa dibuka sebagai room untuk teman, kata pemain. Pakai matchmaking.",
        ],
        en: [
          "In release week, NUKE enemies with a red circle deleted or stunned units when they died.",
          "Doom does suppress the explosion here. Without him, place your units outside the red circle.",
          "Players say you cannot host it as a room for friends. Use matchmaking.",
        ],
      },
    },
    {
      nama: t("Turnamen Solo", "Solo tournament"),
      id: "Sejak 28 Desember map-nya Pizza Place Act 3, 20 menit, dan skornya total damage. Reset setiap Senin.",
      en: "Since 28 December the map is Pizza Place Act 3, with 20 minutes and total damage as the score. It resets every Monday.",
      butir: {
        id: [
          "Banyak tim dengan Raga dan CaseOh mentok di sekitar 300 juta, sedangkan peringkat atas mencapai 340 sampai 365 juta.",
          "Musuhnya mati begitu muncul, jadi yang membatasi skor adalah kecepatan musuh datang, bukan cuma damage unitmu.",
          "Seorang pemain menyarankan membunuh musuh di tempat munculnya dan memasang unit secepatnya di wave awal, supaya wave berikutnya datang lebih cepat. Ia sendiri baru mencapai sekitar 306 juta.",
          "Seorang pemain mengira Magic x2 di map ini, tapi kami belum melihat kartunya. Cek Modifiers & Resistances sebelum memilih tim.",
          "Skor di atas 1 miliar berasal dari turnamen Solo sebelumnya di map Royal Clash, atau dari turnamen Duo.",
        ],
        en: [
          "Many teams with Raga and CaseOh get stuck around 300 million, while the top ranks reach 340 to 365 million.",
          "Enemies die as soon as they appear, so the score is limited by how fast they arrive, not only by your damage.",
          "One player suggests killing enemies where they spawn and placing units as early as possible in the first waves, so the next waves come sooner. That player has only reached about 306 million so far.",
          "One player thinks Magic deals x2 on this map, but we have not seen the card. Check Modifiers & Resistances before you pick a team.",
          "Scores above 1 billion come from the previous Solo tournament on the Royal Clash map, or from the Duo tournament.",
        ],
      },
      foto: [g("tourney-stats", "Satu percobaan: 296,486,401 damage dalam 20 menit", "One attempt: 296,486,401 damage in 20 minutes", true)],
    },
    {
      nama: t("Hadiah turnamen Solo", "Solo tournament rewards"),
      id: "Dari layar Leaderboard Rewards pada 29 Desember:",
      en: "From the Leaderboard Rewards screen on 29 December:",
      butir: {
        id: [
          "Global Top 1: Shiny Houselander, 35K Gems, dan 500 Trait Shards.",
          "Global Top 10 dan juara bracket: Shiny Houselander, 10K Gems, dan 175 Trait Shards.",
          "Peringkat 2 sampai 5 di bracket: Houselander, 5K Gems, 75 Trait Shards, dan 50K gold.",
          "Top 5% juga mendapat Gems, Trait Shards, dan gold, tapi tanpa unitnya.",
          "Tiga hadiah teratas juga berisi satu mahkota, yang belum kami ketahui fungsinya.",
        ],
        en: [
          "Global Top 1: Shiny Houselander, 35K Gems and 500 Trait Shards.",
          "Global Top 10 and bracket winners: Shiny Houselander, 10K Gems and 175 Trait Shards.",
          "Places 2 to 5 in a bracket: Houselander, 5K Gems, 75 Trait Shards and 50K gold.",
          "The Top 5% also get Gems, Trait Shards and gold, but not the unit.",
          "The three highest rewards also include one crown, and we do not know yet what it does.",
        ],
      },
      foto: [g("tourney-rewards", "Hadiah turnamen Solo, dari Global Top 1 sampai Top 5", "Solo tournament rewards, from Global Top 1 to Top 5", true)],
    },
    {
      nama: t("Turnamen global", "Global tournaments"),
      id: "Solo Global dan Duo Global berjalan lebih lama. Dari hitungan mundur di layar, Solo Global berakhir sekitar 3 Januari dan Duo Global sekitar 31 Januari.",
      en: "Solo Global and Duo Global run longer. Going by the timers on screen, Solo Global ends around 3 January and Duo Global around 31 January.",
      butir: {
        id: ["Kata pemain yang dihitung di sini adalah wave, bukan damage. Seorang pemain bertahan 102 wave selama lebih dari 74 menit.", "Pemain Early Access baru boleh ikut mulai 31 Desember.", "Beberapa akun biasa juga terkunci dengan pesan \"You're too strong\", kadang sesudah satu percobaan yang panjang. Itu bug yang dilaporkan pemain."],
        en: ["Players say waves count here, not damage. One player survived 102 waves over more than 74 minutes.", "Early Access players can join from 31 December.", "Some normal accounts were locked out too with the \"You're too strong\" message, sometimes after one long run. Players reported it as a bug."],
      },
      foto: [g("tourney-global", "Hasil turnamen global: 102 wave dalam 74 menit", "A global tournament result: 102 waves in 74 minutes", true)],
    },
    {
      nama: t("Turnamen Duo", "Duo tournament"),
      id: "Dua pemain, 20 menit, dan skornya total damage. Reset setiap Kamis. Di minggu rilis map-nya Happy Home, dengan Physical x2, Bloom x2, dan Magic x0.65. Ada juga modifier Explosive yang terpotong di gambar ini.",
      en: "Two players, 20 minutes, scored by total damage. It resets every Thursday. In release week the map was Happy Home, with Physical x2, Bloom x2 and Magic x0.65. There is also an Explosive modifier, cut off in this picture.",
      butir: {
        id: [
          "Dengan aturan itu, pilih unit Physical seperti Itaduro, Butcher, dan Ultra Knight. Ultra Knight juga menambah damage unit Physical lain di range-nya sebesar x1.25.",
          "Baca Modifiers & Resistances di kartunya tiap minggu, karena tim Solo dan Duo yang ideal bisa berbeda.",
          "Bracket membandingkanmu dengan sekelompok pemain, sedangkan Global dengan semua pemain.",
        ],
        en: [
          "Under those rules, pick Physical units such as Itaduro, Butcher and Ultra Knight. Ultra Knight also gives other Physical units in his range x1.25 damage.",
          "Read Modifiers & Resistances on the card every week, because the ideal Solo and Duo teams can differ.",
          "Bracket compares you with a group of players, while Global covers everyone.",
        ],
      },
      foto: [g("duo-tournament", "Kartu turnamen Duo di minggu rilis", "The Duo tournament card in release week")],
    },
    {
      nama: "Snowed In Mastery",
      id: "Stage farm yang memberi banyak hal sekaligus. Layar Stage Info-nya memperlihatkan:",
      en: "A farming stage that pays many things at once. Its Stage Info screen shows:",
      butir: {
        id: [
          "Hadiah tiap menang: 125 Gems, 320 gold, dan 4 sampai 8 Pizza.",
          "Peluang 25% untuk 2 kaleng dan 25% untuk 3 sampai 5 essence. Item evolusi Lazybones juga jatuh di sini.",
          "Musuh: Brisk 5.65K sampai 16.9K HP, Plane sekitar 3.1K, dan RoboCat sekitar 24.8K.",
          "Kemenangan pertama di tiap Mastery memberi 400 Gems, kata pemain.",
        ],
        en: [
          "Rewards per win: 125 Gems, 320 gold and 4 to 8 Pizzas.",
          "A 25% chance at 2 cans and 25% at 3 to 5 essences. The Lazybones evolution item drops here too.",
          "Enemies: Brisk 5.65K to 16.9K HP, Plane about 3.1K and RoboCat about 24.8K.",
          "Players say the first win on each Mastery pays 400 Gems.",
        ],
      },
      foto: [g("snowed-mastery", "Musuh dan hadiah Snowed In Mastery di Stage Info", "Enemies and rewards of Snowed In Mastery in Stage Info", true)],
    },
    {
      nama: "Happy Home Mastery",
      id: "Tempat mencari item evolusi 67 Kid dan Doom. Boss-nya 1x1x1. Layar stage-nya di Hard memperlihatkan:",
      en: "The place to farm the evolution items for 67 Kid and Doom. The boss is 1x1x1. Its stage screen on Hard shows:",
      butir: {
        id: [
          "White Earth untuk 67 Kid: peluang 5%, pity 30.",
          "Boombox untuk Doom: peluang 5%, pity 40.",
          "Gems tiap menang dinaikkan pada 25 Desember, menjadi sekitar 100-110 kata pemain. Gambar ini lebih lama, jadi masih menulis 35 Gems.",
        ],
        en: [
          "White Earth for 67 Kid: 5% chance, pity at 30.",
          "Boombox for Doom: 5% chance, pity at 40.",
          "Gems per win went up on 25 December, to about 100-110 according to players. This picture is older, so it still shows 35 Gems.",
        ],
      },
      foto: [g("happy-home-mastery", "Layar Happy Home Mastery pada 24 Desember, dengan bar pity Boombox dan White Earth", "The Happy Home Mastery screen on 24 December, with the Boombox and White Earth pity bars")],
    },
  ],
};
