// Halaman "Ranked" di panduan RIVALS. Bahan: patch notes Season 4 (14 Nov 2026) dan hotfix resminya di Discord (24 Nov 2026),
// halaman Ranked (14 Des 2026) dan Glory di robloxrivals.fandom.com, serta pengalaman pemain di #rivals-discussion Discord resminya
// (30 dan 31 Des 2026, tanpa nama). Harga Robux untuk melewati syarat sengaja tidak ditulis. Tak ada yang diuji di dalam game.
import { g, t } from "./rivals-gambar.mjs";

export const ranked = {
  judul: t("Ranked Season 4, dari syarat sampai Glory", "Season 4 Ranked, from requirements to Glory"),
  ket: t(
    "Aturan dari patch notes Season 4, hotfix resmi 24 November 2026, dan wiki komunitas. Bagian yang berasal dari pengalaman pemain disebut begitu.",
    "Rules from the Season 4 patch notes, the official 24 November 2026 hotfix and the community wiki. Parts based on players' experience say so.",
  ),
  baris: [
    {
      nama: t("Cara membuka Ranked tanpa membayar", "How to unlock Ranked without paying"),
      id: "Semua syaratnya bisa dipenuhi gratis. Yang paling lama adalah level 100, jadi mulai dari sana.",
      en: "Every requirement can be met for free. Level 100 takes the longest, so start there.",
      langkah: {
        id: [
          "Main duel biasa sampai level 100. Di bawah level itu, Free For All, Team Deathmatch, dan Gun Game tidak memberi EXP.",
          "Selesaikan task tiap hari. Kamu butuh 50 task, dan Key-nya sekalian terkumpul.",
          "Menangkan 10 duel biasa.",
          "Lakukan age check Roblox. Akunmu juga harus berumur minimal 30 hari.",
          "Perbarui perangkat, sistem operasi, dan aplikasi Roblox.",
          "Masih terkunci? Masuk ke Private Server baru, lalu coba lagi. Itu saran developer.",
        ],
        en: [
          "Play normal duels until level 100. Below that level, Free For All, Team Deathmatch and Gun Game give no EXP.",
          "Finish your tasks every day. You need 50 of them, and the Keys add up along the way.",
          "Win 10 normal duels.",
          "Do the Roblox age check. Your account also has to be at least 30 days old.",
          "Update your device, operating system and Roblox app.",
          "Still locked? Join a new Private Server and try again. That is the developers' advice.",
        ],
      },
    },
    {
      nama: t("Cara naik level lebih cepat", "How to level up faster"),
      id: "EXP datang dari duel yang selesai dan dari eliminasi. Tiap level butuh lebih banyak EXP daripada yang sebelumnya.",
      en: "EXP comes from finished duels and from eliminations. Every level needs more EXP than the one before.",
      butir: {
        id: ["Selesaikan duelnya, jangan keluar saat tertinggal.", "Pilih mode duel yang cepat mendapat lawan, supaya kamu lebih banyak bertarung daripada menunggu.", "Sesudah level 100, Arcade Server memberi EXP lagi."],
        en: ["Finish your duels and do not leave when you are behind.", "Choose a duel mode that finds opponents quickly, so you spend more time fighting than waiting.", "After level 100, Arcade Servers give EXP again."],
      },
    },
    {
      nama: "10 placement match",
      id: "Rank-mu baru terlihat setelah 10 match pertama. Hasil placement paling tinggi adalah Diamond I.",
      en: "Your rank shows only after your first 10 matches. The highest you can place is Diamond I.",
      butir: {
        id: ["Performamu di dalam match ikut dihitung, bukan cuma menang atau kalah.", "Rank season lalu dan levelmu juga berpengaruh, menurut wiki.", "Mulai saat kamu punya waktu dan koneksi yang stabil. Keluar di tengah match tetap dihitung kalah."],
        en: ["How you play counts, not only whether you win or lose.", "Your rank from last season and your level matter too, according to the wiki.", "Start when you have time and a stable connection. Leaving mid-match still counts as a loss."],
      },
    },
    {
      nama: t("Tahap ban", "The ban phase"),
      id: "Tiap tim memblokir 1 map dan 2 senjata. Jadi paling banyak 4 senjata hilang sebelum duel mulai.",
      en: "Each team bans 1 map and 2 weapons. So up to 4 weapons are gone before the duel starts.",
      butir: {
        id: [
          "Ban yang menghambat loadout-mu sendiri, bukan yang sekadar menyebalkan.",
          "Yang di-ban menurut cerita beberapa pemain: Sniper, Crossbow, Medkit, Wildcat, Katana, dan Riot Shield.",
          "Siapkan cadangan untuk tiap slot. Kamu cuma boleh mengganti loadout 2 kali per duel.",
          "Assault Rifle, Handgun, Fists, dan Grenade baru bisa di-ban kalau semua pemain di match punya lebih dari 4 senjata di kategorinya. Latihlah juga.",
        ],
        en: [
          "Ban what stops your own loadout, not what simply annoys you.",
          "Bans that a few players mention: the Sniper, Crossbow, Medkit, Wildcat, Katana and Riot Shield.",
          "Have a backup for every slot. You can change your loadout only 2 times per duel.",
          "The Assault Rifle, Handgun, Fists and Grenade can only be banned if everyone in the match owns more than 4 weapons of that category. Practise them too.",
        ],
      },
    },
    {
      nama: t("Kenapa menang sedikit tapi kalah banyak ELO?", "Why do you win little ELO and lose a lot?"),
      id: "ELO dihitung dari rank semua pemain di duel itu. Mengalahkan lawan yang jauh di bawahmu hampir tidak memberi apa-apa.",
      en: "ELO depends on the ranks of everyone in the duel. Beating someone far below you gives almost nothing.",
      butir: {
        id: [
          "Contoh dari wiki: Platinum III yang menang lawan Silver II mungkin cuma dapat 3 ELO, dan kalau kalah bisa kehilangan 38 sampai 40.",
          "Beberapa pemain bilang mereka kehilangan 28 sampai 47 ELO per kekalahan dan mendapat sekitar 10 per kemenangan.",
          "Kemenangan bisa memberi +0 ELO. Sebagai gantinya kamu mendapat charm Stomp untuk senjata acak.",
          "Party dengan teman yang rank-nya mirip membuat lawanmu lebih seimbang.",
        ],
        en: [
          "The wiki's example: a Platinum III who beats a Silver II may gain just 3 ELO, and could lose 38 to 40 in a defeat.",
          "Some players say they lose 28 to 47 ELO per defeat and gain about 10 per win.",
          "A win can give +0 ELO. You then get a Stomp charm for a random weapon instead.",
          "Playing with friends of a similar rank gets you fairer opponents.",
        ],
      },
    },
    {
      nama: t("Cara naik rank", "How to climb"),
      id: "Kebiasaan lebih berpengaruh daripada senjata mahal. Ini saran kami, disusun dari aturannya dan cerita pemain.",
      en: "Habits matter more than expensive weapons. This is our advice, based on the rules and players' stories.",
      langkah: {
        id: [
          "Pilih satu loadout dan pakai terus, supaya kamu hafal jarak dan reload-nya.",
          "Di bawah Platinum I, ELO Shield melindungi match pertamamu tiap hari. Pakai match itu untuk pemanasan.",
          "Berhenti setelah 2 kekalahan beruntun. ELO yang hilang lebih mahal daripada yang bisa kamu kejar saat kesal.",
          "Ban map yang paling sering membuatmu kalah.",
          "Di 2v2 dan 3v3, bergerak bersama. Lawan yang sendirian paling mudah dihabisi.",
        ],
        en: [
          "Choose one loadout and stay with it, so you know its range and reload by heart.",
          "Below Platinum I, the ELO Shield protects your first match of the day. Use that match to warm up.",
          "Stop after 2 losses in a row. The ELO you lose costs more than you will win back while you are annoyed.",
          "Ban the map you lose on most.",
          "In 2v2 and 3v3, move together. An enemy who is alone is the easiest to take down.",
        ],
      },
    },
    {
      nama: t("Loadout yang dipakai pemain", "Loadouts players use"),
      id: "Contoh yang disebut di Discord resminya, 30 dan 31 Desember 2026. Ini pendapat pemain, bukan daftar resmi.",
      en: "Examples mentioned on the official Discord on 30 and 31 December 2026. These are players' opinions, not an official list.",
      butir: {
        id: [
          "Permafrost atau Wildcat, Exogun atau Revolver, Scythe atau Katana, dan Medkit.",
          "Permafrost dengan Holodome, untuk maju di bawah perlindungan.",
          "Scythe dan Fists disebut sebagai melee yang cocok dengan hampir semua loadout.",
          "Versi murah dari kami: Assault Rifle, Revolver, Scythe, dan Smoke Grenade. Totalnya 75 Key.",
        ],
        en: [
          "Permafrost or Wildcat, Exogun or Revolver, Scythe or Katana, and a Medkit.",
          "Permafrost with a Holodome, to push under cover.",
          "The Scythe and Fists come up as melee weapons that fit almost any loadout.",
          "Our cheap version: Assault Rifle, Revolver, Scythe and Smoke Grenade. That is 75 Keys in total.",
        ],
      },
      foto: [g("ranked-profile", "Profil seorang pemain Onyx 2: senjata yang paling sering dipakai adalah Assault Rifle, Uzi, Scythe, dan War Horn", "The profile of an Onyx 2 player: the most played weapons are the Assault Rifle, Uzi, Scythe and War Horn")],
    },
    {
      nama: "ELO Shield",
      id: "Di bawah Platinum I kamu mendapat 1 per hari, setelah rank-mu terbuka.",
      en: "Below Platinum I you get 1 per day, once your rank is unlocked.",
      butir: {
        id: ["Kamu tidak kehilangan ELO kalau kalah di match berikutnya.", "Terpakai juga kalau kamu menang, dan tidak bisa ditumpuk."],
        en: ["You lose no ELO if you lose your next match.", "It is used up even if you win, and shields do not stack."],
      },
    },
    {
      nama: "ELO decay",
      id: "Baru berlaku dari Onyx I (3.000 ELO). Di bawah itu kamu boleh libur selama yang kamu mau.",
      en: "It only starts at Onyx I (3,000 ELO). Below that you can take a break for as long as you like.",
      butir: {
        id: ["Mainkan 10 duel Ranked tiap 3 hari.", "Kalau tidak, kamu kehilangan 100 ELO per hari sampai kembali ke 3.000."],
        en: ["Play 10 Ranked duels every 3 days.", "Otherwise you lose 100 ELO per day until you are back at 3,000."],
      },
    },
    {
      nama: t("Party dan antrean", "Parties and queues"),
      id: "Selisih ELO di dalam party maksimal 400. Dulu 800.",
      en: "Party members can be at most 400 ELO apart. It used to be 800.",
      butir: {
        id: ["Aturan itu juga berlaku untuk pemain yang belum punya rank.", "Dari Nemesis (3.600 ELO) kamu cuma bisa antre 3v3.", "Matchmaking kini menunggu sampai ada lawan yang seimbang, jadi antrean lama itu disengaja.", "Match dibatalkan kalau ada cheater yang di-ban di tengah duel. ELO-mu tidak berubah."],
        en: ["This also applies to players without a rank.", "From Nemesis (3,600 ELO) you can only queue for 3v3.", "Matchmaking now waits until it finds a fair opponent, so long queues are intended.", "A match is cancelled if a cheater is banned during the duel. Your ELO does not change."],
      },
    },
    {
      nama: t("Pengaturan yang berubah di Ranked", "Settings that change in Ranked"),
      id: "Latihan di duel biasa tidak terasa persis sama, terutama di HP dan controller.",
      en: "Practice in normal duels does not feel quite the same, mainly on phones and controllers.",
      butir: {
        id: ["Kekuatan Aim Assist dipotong 50%.", "Auto Shoot dikunci ke mode Dynamic, yang bereaksi lebih lambat dengan Sniper, Crossbow, dan Revolver.", "Kamera third person mati.", "Win streak-mu aman, juga kalau kalah."],
        en: ["Aim Assist strength is cut by 50%.", "Auto Shoot is locked to Dynamic, which reacts more slowly with the Sniper, Crossbow and Revolver.", "The third person camera is off.", "Your win streak is safe, even if you lose."],
      },
    },
    {
      nama: t("Keluar di tengah match", "Leaving mid-match"),
      id: "Langsung dihitung kalah, apa pun alasannya, dan kamu tidak bisa antre selama 15 menit.",
      en: "It counts as a loss for any reason, and you cannot queue for 15 minutes.",
      butir: {
        id: ["Koneksi putus juga termasuk, jadi pakai jaringan yang stabil.", "Pemain yang gagal di pemeriksaan perangkat saat duel berjalan langsung dikeluarkan. Perbarui Roblox sebelum bermain."],
        en: ["A dropped connection counts too, so use a stable network.", "Players who fail the device check during a duel are removed at once. Update Roblox before you play."],
      },
    },
    {
      nama: t("Map di Ranked", "Ranked maps"),
      id: "Daftar dari wiki per 14 Desember 2026. Map baru bisa masuk belakangan.",
      en: "The wiki's list as of 14 December 2026. New maps may be added later.",
      butir: {
        id: [
          "Di ketiga mode: Battleground, Bridge, Construction, Crossroads, Docks, Onyx, Playground, Splash, dan Station.",
          "1v1 dan 2v2 juga: Arena, Brawl, Dimension, Studio, Village, dan Westown.",
          "Cuma 2v2: Museum.",
          "Cuma 3v3: Big Arena dan Iceberg.",
        ],
        en: [
          "In all three modes: Battleground, Bridge, Construction, Crossroads, Docks, Onyx, Playground, Splash and Station.",
          "Also in 1v1 and 2v2: Arena, Brawl, Dimension, Studio, Village and Westown.",
          "Only 2v2: Museum.",
          "Only 3v3: Big Arena and Iceberg.",
        ],
      },
    },
    {
      nama: "Ranked Contract",
      id: "Hadiah gratis dari jumlah kemenangan Ranked selama season. Kekalahan tidak menguranginya.",
      en: "Free rewards for your number of Ranked wins in the season. Losses do not take anything away.",
      butir: {
        id: ["Season 4 berisi charm Arenabot, wrap, finisher, emote, dan Glory.", "Hadiah terakhir di 200 kemenangan adalah skin Arena Wall untuk Riot Shield."],
        en: ["Season 4 has the Arenabot charm, a wrap, a finisher, an emote and Glory.", "The last reward, at 200 wins, is the Arena Wall skin for the Riot Shield."],
      },
    },
    {
      nama: t("Berapa Glory yang kamu dapat?", "How much Glory will you get?"),
      id: "Glory dibagikan saat season berakhir. Separuhnya dari jumlah kemenangan, separuhnya dari ELO akhirmu.",
      en: "Glory is paid out when the season ends. Half comes from your wins, half from your final ELO.",
      butir: {
        id: [
          "Rumus di wiki: 1.250 x kemenangan / 250, ditambah 1.250 x ELO akhir / 3.600. Batasnya 2.500.",
          "Contoh: 100 kemenangan dan 1.800 ELO memberi 500 + 625 = 1.125 Glory.",
          "Ranked Contract bisa menambah 500 lagi.",
          "Jadi 25 kemenangan bernilai sama dengan 360 ELO. Bermain rutin tetap berguna walau rank-mu tidak naik.",
        ],
        en: [
          "The wiki's formula: 1,250 x wins / 250, plus 1,250 x final ELO / 3,600. The cap is 2,500.",
          "Example: 100 wins and 1,800 ELO give 500 + 625 = 1,125 Glory.",
          "The Ranked Contract can add another 500.",
          "So 25 wins are worth as much as 360 ELO. Playing regularly pays off even if your rank stays put.",
        ],
      },
    },
    {
      nama: t("Untuk apa Glory?", "What is Glory for?"),
      id: "Cuma untuk kosmetik di Ranked Shop. Tidak ada yang membuat senjatamu lebih kuat.",
      en: "Only for cosmetics in the Ranked Shop. Nothing there makes your weapons stronger.",
      butir: {
        id: [
          "Untuk semua senjata: charm Imp 250, finisher Impaled 500, emote Flex 1.000, wrap Black Glass 2.000.",
          "Per senjata, harus berurutan: charm 100, wrap 200, finisher 300, lalu skin Glorious 400. Totalnya 1.000 Glory.",
        ],
        en: [
          "For all weapons: Imp charm 250, Impaled finisher 500, Flex emote 1,000, Black Glass wrap 2,000.",
          "Per weapon, in this order: charm 100, wrap 200, finisher 300, then the Glorious skin 400. That is 1,000 Glory in total.",
        ],
      },
    },
    {
      nama: t("Hadiah akhir season", "End of season rewards"),
      id: "Selesaikan placement dulu, karena tanpa itu kamu tidak mendapat hadiah rank.",
      en: "Finish your placements first, because without them you get no rank rewards.",
      butir: {
        id: ["Charm season sesuai rank akhirmu.", "Glory sesuai kemenangan dan ELO.", "200 pemain teratas (Archnemesis) mendapat satu skin Arch.", "Rank semua pemain diulang saat season baru mulai."],
        en: ["A season charm that matches your final rank.", "Glory based on your wins and ELO.", "The top 200 players (Archnemesis) get an Arch skin.", "Everyone's rank is reset when a new season begins."],
      },
    },
  ],
};
