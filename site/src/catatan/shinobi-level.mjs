// Halaman "Levels & Ranks" di panduan Shinobi Origins. Bahan: catatan patch resmi 13 sampai 25 Des 2026, layar game dari screenshot pemain, dan
// jawaban pemain di #questions Discord resminya (25 sampai 27 Des 2026). Pendapat pemain ditandai begitu. Tak ada yang diuji di dalam game.
import { g, t } from "./shinobi-gambar.mjs";

export const level = {
  judul: t("Naik level, rank, title, Spins, dan clan", "Levels, ranks, titles, Spins and clans"),
  ket: t(
    "Rute dari level 1 sampai 275, ujian ninja rank, title terbaik, sumber Spins, dan cara kerja clan. Dari catatan patch resmi, layar game, dan jawaban pemain, 25 sampai 27 Desember 2026.",
    "The route from level 1 to 275, the ninja rank exams, the best titles, where Spins come from and how clans work. From the official patch notes, game screens and player answers, 25 to 27 December 2026.",
  ),
  baris: [
    {
      nama: t("Rute level 1 sampai 275", "The route from level 1 to 275"),
      id: "Batas levelnya 275 sejak Christmas Update. Urutan yang paling sering disarankan pemain:",
      en: "The level cap is 275 since the Christmas Update. The order players suggest most:",
      langkah: {
        id: ["Ikuti misi yang disarankan di tracker sampai misi rank A terbuka.", "Ulangi misi rank A di Grass Village sampai level 100.", "Di level 100, Kuromu Raid terbuka dan Sand Village mulai cocok untukmu. Selesaikan juga Mastery mata Akuma kalau kamu punya.", "Lanjutkan misi rank A di desa yang kamu suka sampai level 275."],
        en: ["Follow the recommended mission in the tracker until rank A missions open.", "Repeat rank A missions in the Grass Village until level 100.", "At level 100 the Kuromu Raid opens and the Sand Village becomes a good fit. Finish your Akuma eye's Mastery too if you have one.", "Keep doing rank A missions in the village you like until level 275."],
      },
    },
    {
      nama: t("Kenapa misi rank A", "Why rank A missions"),
      id: "XP misi rank A mengikuti levelmu, jadi tetap berguna sampai akhir. Boss kurang cocok untuk naik level karena kamu harus menunggu mereka muncul.",
      en: "The XP of rank A missions grows with your level, so they stay useful to the end. Bosses are worse for levelling because you have to wait for them to appear.",
      butir: {
        id: ["Satu misi memberi paling banyak 1,2 bar level, atau 2 untuk misi Special.", "Grass Village: lokasi misinya lebih berdekatan.", "Sand Village: disarankan mulai level 100, dan musuhnya lebih sakit.", "Lewati misi yang menyuruhmu ke lima tempat. Seorang pemain menghitung jarak sekitar 4.000 untuk satu misi seperti itu, termasuk jalan pulang."],
        en: ["One mission gives at most 1.2 level bars, or 2 for Special missions.", "Grass Village: the mission spots are closer together.", "Sand Village: recommended from level 100, and its enemies hit harder.", "Skip missions that send you to five places. One player counted a distance of about 4,000 for one such mission, including the way back."],
      },
    },
    {
      nama: t("Main dalam party", "Play in a party"),
      id: "Party berisi 6 orang memberi sekitar +20% XP. Tekan + di bagian atas layar untuk mengundang pemain di servermu. Mereka tidak harus temanmu.",
      en: "A party of 6 gives about +20% XP. Press the + at the top of the screen to invite players on your server. They do not have to be your friends.",
      butir: {
        id: ["Seorang pemain bilang kamu tetap mendapat XP dan Ryo kalau anggota party menyelesaikan misimu. Kalau tidak terhitung, ambil misi yang sama dari NPC yang sama.", "Misi boss cuma bisa diambil satu pemain, menurut pemain yang sama."],
        en: ["One player says you still get the XP and Ryo when a party member finishes your mission. If it does not count, take the same mission from the same NPC.", "Only one player can take a boss mission, according to the same player."],
      },
    },
    {
      nama: t("2x XP dan auto repeat", "2x XP and auto repeat"),
      id: "Dua cara ini paling menghemat waktu saat mengulang misi.",
      en: "These two save the most time when you repeat missions.",
      butir: {
        id: ["2x XP: dari kode, atau dari Elf Shop selama event Natal seharga 500 Candy Canes, sekali tiap jam.", "Waktu boost cuma berjalan selama kamu bermain, jadi sisanya aman kalau kamu keluar.", "Auto repeat: tombolnya di bawah misi yang sedang jalan. Menurut pemain, 5 kali pertama gratis, lalu berbayar. Misi Kuromu dan Shikaku tidak ikut."],
        en: ["2x XP: from codes, or from the Elf Shop during the Christmas event for 500 Candy Canes, once an hour.", "Boost time only runs while you play, so the rest is safe when you leave.", "Auto repeat: the button is under your active mission. Players say the first 5 uses are free, then it is a paid extra. Kuromu and Shikaku missions are not included."],
      },
    },
    {
      nama: t("Seberapa cepat setelah level 200", "How fast it goes after level 200"),
      id: "Di sekitar level 215 sampai 230, beberapa pemain mendapat 1 sampai 2 level per misi rank A, dan 1 pemain sekitar 3 dengan 2x XP. Christmas Update juga menambah 19 misi rank A untuk level 200 sampai 275.",
      en: "Around level 215 to 230, a few players got 1 to 2 levels per rank A mission, and 1 player got about 3 with 2x XP. The Christmas Update also added 19 rank A missions for levels 200 to 275.",
    },
    {
      nama: t("Isi stat sambil naik level", "Stat points while you level"),
      id: "Tiap stat berhenti di 225. Di level 275 kamu punya 827 poin, cukup untuk memenuhi 3 stat dan sisa 152. Ini urutan yang disarankan pemain:",
      en: "Each stat stops at 225. At level 275 you have 827 points, enough to max 3 stats with 152 left over. This is the order players suggest:",
      langkah: {
        id: ["Ninjutsu dulu sampai penuh.", "Chakra, supaya kamu bisa memakai jurus lebih sering.", "Taijutsu setelah kamu punya Suzanu.", "Defense paling akhir."],
        en: ["Ninjutsu first, until it is full.", "Chakra, so you can use jutsus more often.", "Taijutsu once you have Suzanu.", "Defense last."],
      },
      foto: [g("stat-points", "Contoh lain: pemain level 275 yang memenuhi Weapon, bukan Chakra", "A different spread: a level 275 player who filled Weapon instead of Chakra")],
    },
    {
      nama: t("Skill tree dan reset", "Skill tree and resets"),
      id: "Mulai dari cabang Ninjutsu, lalu Chakra. Urutannya cuma penting di awal: seorang pemain bilang semua cabang sudah penuh di sekitar level 107. Kuromu, Shikaku, dan Suzanu tidak lagi memakai poin skill tree sejak 22 Desember. Salah mengisi stat? Selama event Natal, Elf Shop menjual reset stat dan skill tree dengan Candy Canes, dan kode seperti SNOWY juga memberikannya.",
      en: "Start with the Ninjutsu branch, then Chakra. The order only matters early on: one player says every branch is full by about level 107. Kuromu, Shikaku and Suzanu no longer use skill tree points since 22 December. Wrong stats? During the Christmas event the Elf Shop sells stat and skill tree resets for Candy Canes, and codes like SNOWY give them too.",
    },
    {
      nama: t("Mastery cepat penuh", "Filling Mastery fast"),
      id: "Mastery cuma naik saat Bloodline atau mode-nya aktif. Banyak pemain menyarankan Mizaki, tepat di luar gerbang Grass Village. Boss ini muncul lagi tiap menit dan memberi sekitar 4 sampai 6 Mastery per kemenangan, lebih banyak dengan 2x Mastery dari Elf Shop.",
      en: "Mastery only rises while the Bloodline or mode is active. Many players suggest Mizaki, just outside the Grass Village gate. This boss returns every minute and gives about 4 to 6 Mastery per win, more with 2x Mastery from the Elf Shop.",
    },
    {
      nama: t("Kelima ninja rank", "The five ninja ranks"),
      id: "Urutannya Academy Student, Chunin, Jonin, ANBO, lalu Sanin. Sanin yang tertinggi untuk sekarang, dan belum ada cara menjadi Hokaje.",
      en: "The order is Academy Student, Chunin, Jonin, ANBO, then Sanin. Sanin is the highest for now, and there is no way to become Hokaje yet.",
      butir: {
        id: ["Ujiannya ada di gedung Hokaje di Grass Village. Belum ada NPC rank di Sand Village.", "Tahap Jonin dan ANBO meminta banyak misi rank B. Menurut seorang pemain, misi yang sudah kamu selesaikan ikut dihitung.", "ANBO dan Sanin tidak lagi meminta misi rank S.", "Macet di satu tahap? Academy Master bisa mengulangnya."],
        en: ["The exams are in the Hokaje building in the Grass Village. There is no rank NPC in the Sand Village yet.", "The Jonin and ANBO steps ask for many rank B missions. One player says missions you already finished count.", "ANBO and Sanin no longer need rank S missions.", "Stuck on a step? The Academy Master can restart it."],
      },
    },
    {
      nama: t("Menemukan misi rank B", "Finding rank B missions"),
      id: "Tracker selalu menunjuk rank tertinggi yang bisa kamu ambil. Untuk misi rank B, berjalanlah di desa dan cari sendiri NPC yang menawarkannya.",
      en: "The tracker always points to the highest rank you can take. For rank B missions, walk through the village and look for the NPCs that offer them.",
    },
    {
      nama: t("Title terbaik", "The best titles"),
      id: "Pasang sampai 3 title sekaligus lewat Menu, lalu Titles. Tiga yang pertama adalah pilihan damage yang paling sering disebut, dengan total sekitar +15% damage, +5% HP, dan +5% XP menurut hitungan seorang pemain.",
      en: "Equip up to 3 titles at once under Menu, then Titles. The first three are the damage picks players name most, for a total of about +15% damage, +5% HP and +5% XP by one player's count.",
      butir: {
        id: ["Great Shinobi War Hero: kalahkan Kuromu 50 kali. +5% damage dan +5% HP.", "Legend of the Shinobi World: selesaikan 50 misi rank S.", "World Threat: kalahkan 100 boss biasa. +5% damage.", "Sanin: selesaikan semua ujian rank. Pengganti yang bagus, +3% damage dan +5% HP menurut seorang pemain.", "Beast Hunter: kalahkan Kuromu 10 kali, +5% HP."],
        en: ["Great Shinobi War Hero: beat Kuromu 50 times. +5% damage and +5% HP.", "Legend of the Shinobi World: finish 50 rank S missions.", "World Threat: beat 100 normal bosses. +5% damage.", "Sanin: finish every rank exam. A good stand-in, +3% damage and +5% HP according to one player.", "Beast Hunter: beat Kuromu 10 times, +5% HP."],
      },
    },
    {
      nama: t("Mempercepat 50 misi rank S", "Speeding up the 50 rank S missions"),
      id: "Misi rank S adalah misi boss. Trik yang dipakai seorang pemain untuk naik level juga cocok di sini: ambil misinya saat orang lain sedang melawan boss itu, lalu beri minimal 5% damage.",
      en: "Rank S missions are boss missions. A trick one player uses for levelling fits here too: take the mission while someone else is fighting that boss, then deal at least 5% of the damage.",
    },
    {
      nama: t("Melawan boss di atas levelmu", "Fighting bosses above your level"),
      id: "Boss biasa boleh dilawan kapan saja, juga yang levelnya di atasmu. Hanya misinya yang punya syarat level. Kuromu dan Shikaku tetap butuh level 100.",
      en: "You can fight normal bosses at any time, even ones above your level. Only their missions have a level requirement. Kuromu and Shikaku still need level 100.",
    },
    {
      nama: t("Title waktu bermain", "Playtime titles"),
      id: "Ada juga title dari total waktu bermain. Seorang pemain punya title 50 jam dan masih kurang dua. Syarat title terakhir belum pasti. Tebakan 100 jam diragukan pemain lain.",
      en: "There are titles for total playtime too. One player has the 50-hour title and is still missing two. The last requirement is not confirmed. One guess is 100 hours, but another player doubts it.",
    },
    {
      nama: t("Dari mana Spins datang", "Where Spins come from"),
      id: "Tukarkan semua kode aktif dulu, karena itu yang paling cepat. Setelah itu:",
      en: "Redeem every active code first, because that is the fastest. After that:",
      butir: {
        id: ["Kuromu Raid: sekitar 5 sampai 7 Spins per kemenangan.", "Misi boss: 1 Spin tiap misi selesai, menurut dua pemain.", "Playtime Rewards: hadiahnya jalan sampai 5 jam per sesi. Seorang pemain mendapat 3 Spins setelah 15 menit di server baru.", "Hadiah harian."],
        en: ["The Kuromu Raid: about 5 to 7 Spins per win.", "Boss missions: 1 Spin per finished mission, according to two players.", "Playtime Rewards: gifts run up to 5 hours per session. One player got 3 Spins after 15 minutes on a new server.", "Daily rewards."],
      },
    },
    {
      nama: t("Kapan memutar Spins", "When to roll your Spins"),
      id: "Pity-nya Epic di 100, Legendary di 200, dan Mythic di 800. Jadi untuk satu Mythic yang pasti kamu butuh paling banyak 800 Spins. Cek dulu pity bar-mu. Mythic yang keluar tetap acak.",
      en: "Pity is Epic at 100, Legendary at 200 and Mythic at 800. So one guaranteed Mythic takes at most 800 Spins. Check your pity bar first. Which Mythic you get is still random.",
      langkah: {
        id: ["Tunggu sampai kamu punya 2x Luck, dari kode, Elf Shop, atau Playtime Rewards.", "Pilih slot yang mau kamu isi. Hasil putaran langsung masuk ke slot itu.", "Tandai Legendary dan Mythic yang tidak kamu incar dengan SKIP. Biarkan ASK di yang kamu mau dan yang sudah kamu punya, karena Bloodline bertanda SKIP tertimpa tanpa ditanya.", "Baru putar. Auto Spin berbayar, dan sejak 25 Desember banyak pemain melaporkan tombolnya tidak jalan."],
        en: ["Wait until you have 2x Luck, from codes, the Elf Shop or Playtime Rewards.", "Pick the slot you want to fill. Rolls go straight into that slot.", "Mark the Legendary and Mythic Bloodlines you do not want with SKIP. Leave ASK on the ones you want and the ones you already own, because a SKIP Bloodline is replaced without asking.", "Only then roll. Auto Spin is a paid extra, and since 25 December many players report that its button does nothing."],
      },
    },
    {
      nama: t("2x Luck bukan 2x Drops", "2x Luck is not 2x Drops"),
      id: "2x Luck cuma untuk Spins Bloodline dan elemen. 2x Drops untuk drop boss dan raid. 2x Drops akhir pekan tidak ditumpuk dengan milikmu: timer-mu berhenti dulu dan lanjut setelah akhir pekan.",
      en: "2x Luck is only for Bloodline and element Spins. 2x Drops is for boss and raid drops. The weekend 2x Drops does not stack with your own: your timer pauses and continues after the weekend.",
    },
    {
      nama: t("Untuk apa Ryo", "What Ryo is for"),
      id: "Ryo dipakai untuk upgrade senjata di Blacksmith, outfit dari Giovanna, dan menurut pemain juga node skill Bloodline. Ryo datang dari misi dan Kuromu Raid. Beberapa kode memberi Ryo atau 2x Ryo.",
      en: "Ryo pays for weapon upgrades at the Blacksmith, outfits from Giovanna and, players say, Bloodline skill nodes. It comes from missions and the Kuromu Raid. Some codes give Ryo or 2x Ryo.",
      kelas: "builds-weapons",
    },
    {
      nama: t("Cara kerja clan", "How clans work"),
      id: "Clan muat 30 anggota dan bersaing di peringkat mingguan. Skornya disebut prestige, dan tiap pemain bisa menyumbang sampai 500 per hari.",
      en: "A clan holds 30 members and competes in a weekly ranking. The score is called prestige, and each player can add up to 500 a day.",
      butir: {
        id: ["Prestige datang dari misi, boss, raid, dan kemenangan PvP.", "Clan Boosts: 2x XP, Drops, atau Luck untuk seluruh clan. Catatan patch bilang semua anggota bisa membelinya, tapi seorang pemain bilang hanya leader dan officer.", "Clan di 3 besar mingguan bisa mendapat title Clan Emperor atau Clan General, kata dua pemain."],
        en: ["Prestige comes from missions, bosses, raids and PvP wins.", "Clan Boosts: 2x XP, Drops or Luck for the whole clan. The patch notes say any member can buy them, but one player says only the leader and officers can.", "Clans in the weekly top 3 can earn the Clan Emperor or Clan General title, two players say."],
      },
      foto: [g("clan-prestige", "Halaman CLAN menampilkan skor clan dan jatah harianmu", "The CLAN page shows your clan's score and your daily limit", true)],
    },
  ],
};
