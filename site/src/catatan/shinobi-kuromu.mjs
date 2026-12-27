// Halaman "Kuromu & Shikaku" di panduan Shinobi Origins. Bahan: catatan patch resmi 13 sampai 25 Des 2026, layar game dari screenshot pemain,
// dan jawaban pemain di #questions Discord resminya (25 sampai 27 Des 2026). Pendapat pemain ditandai begitu. Tak ada yang diuji di dalam game.
import { g, t } from "./shinobi-gambar.mjs";

export const kuromu = {
  judul: t("Kuromu Raid dan Shikaku Raid", "Kuromu Raid and Shikaku Raid"),
  ket: t(
    "Cara masuk, aturan drop, melawan bossnya, dan memakai mode-nya. Dari catatan patch resmi, layar game, dan jawaban pemain, 25 sampai 27 Desember 2026.",
    "How to get in, how drops work, how to fight the bosses and how to use the modes. From the official patch notes, game screens and player answers, 25 to 27 December 2026.",
  ),
  baris: [
    {
      nama: t("Kuromu atau Shikaku?", "Kuromu or Shikaku?"),
      id: "Untuk boss, kebanyakan pemain memilih Kuromu karena bonus damage-nya lebih besar. Shikaku lebih tahan pukul dan punya perisai pasir, jadi sebagian pemain memilihnya untuk PvP.",
      en: "For bosses, most players pick Kuromu because it adds more damage. Shikaku is tougher and has a sand shield, so some players choose it for PvP.",
      foto: [g("modes", "Tab MODES: Kuromu Mode, Shikaku Mode, dan Suzanu. Ikon kecil di bawahnya adalah pilihan tampilan", "The MODES tab: Kuromu Mode, Shikaku Mode and Suzanu. The small icons below are the looks you can pick", true)],
    },
    {
      nama: t("Masuk Kuromu Raid, langkah demi langkah", "Entering the Kuromu Raid, step by step"),
      id: "Kamu harus level 100.",
      en: "You have to be level 100.",
      langkah: {
        id: ["Kalahkan Zaruto sampai kamu mendapat Kuromu Chakra. Peluangnya 35% tiap kemenangan.", "Bawa ke NPC di gua Kuromu Grounds dan ambil quest-nya.", "Bicara lagi dengan NPC yang sama. Baru setelah itu pintunya terbuka.", "Lawan Kuromu. Pemain lain di server boleh ikut membantu."],
        en: ["Beat Zaruto until you get the Kuromu Chakra. The chance is 35% per win.", "Take it to the NPC at the cave in the Kuromu Grounds and accept the quest.", "Talk to the same NPC again. Only then does the door open.", "Fight Kuromu. Other players on the server can help."],
      },
    },
    {
      nama: t("Aturan 5% damage", "The 5% damage rule"),
      id: "Setiap pemain yang memberi minimal 5% damage mendapat undian drop sendiri. Drop orang lain tidak mengurangi peluangmu.",
      en: "Every player who deals at least 5% of the damage gets their own drop roll. Another player's drop does not lower your chance.",
      butir: {
        id: ["Berlaku untuk mode dari raid dan juga untuk Kuromu Chakra dari Zaruto.", "Dalam satu pertarungan, beberapa orang bisa dapat sekaligus, atau tidak ada sama sekali.", "Membantu raid orang lain tetap dihitung, jadi kamu tidak selalu butuh Kuromu Chakra sendiri."],
        en: ["It applies to the mode from the raids and also to the Kuromu Chakra from Zaruto.", "In one fight several people can get the drop, or nobody at all.", "Helping in somebody else's raid counts too, so you do not always need your own Kuromu Chakra."],
      },
    },
    {
      nama: t("Belum sampai 5%?", "Not reaching 5% yet?"),
      id: "Pemain level 100 sampai 160 sering kesulitan mencapai batas ini. Saran dari chat:",
      en: "Players at level 100 to 160 often struggle to reach this line. Advice from the chat:",
      butir: {
        id: ["Pakai Curse Connection begitu Kuromu muncul. Damage-nya 6% dari health boss saat itu, maksimal 2.750, jadi paling besar di awal. Damage itu baru keluar setelah 5 pukulan, atau 4 dengan Blood Bond.", "Pakai semua jurusmu sekali secepatnya, sebelum pemain kuat menghabiskan health-nya.", "Penuhi Ninjutsu dulu sebelum stat lain.", "Nyalakan mata Akuma kalau punya."],
        en: ["Use Curse Connection as soon as Kuromu appears. It takes 6% of the boss's current health, up to 2,750, so it is strongest at the start. That damage only comes after 5 hits, or 4 with Blood Bond.", "Use every jutsu once right away, before stronger players finish the boss.", "Max Ninjutsu before any other stat.", "Turn on your Akuma eye if you have one."],
      },
    },
    {
      nama: t("Berapa kali raid sampai dapat Kuromu Mode?", "How many raids until you get Kuromu Mode?"),
      id: "Peluang resminya 1,45% per raid, dan pemain bilang tidak ada pity. Rata-ratanya sekitar 69 raid menurut hitungan kami, atau sekitar 34 saat 2x Drops. Ada yang langsung dapat, ada juga yang melapor sudah lebih dari 200 raid.",
      en: "The official chance is 1.45% per raid, and players say there is no pity. By our math that is about 69 raids on average, or about 34 with 2x Drops. Some get it right away, others report more than 200 raids.",
    },
    {
      nama: t("Melawan Kuromu", "Fighting Kuromu"),
      id: "Sendirian, pemain menyebut health-nya sekitar 30.000 sampai 35.000.",
      en: "Alone, players put its health at about 30,000 to 35,000.",
      butir: {
        id: ["Pukulan biasa sering meleset. Pemain menduga hitbox-nya ada di dekat kepala.", "Bola hitamnya sulit ditahan dengan block. Hindari dengan Phase Shift milik Obuto.", "Glacier Kuromu menyerang tanpa jeda. Dua pemain lebih suka pukulan Kuromu Mode di sini karena lebih jarang terputus daripada Suzanu.", "Itochi atau Obuto sama-sama jalan. Yang penting jurus terbesarmu masuk semua di awal."],
        en: ["Normal attacks often miss. Players think its hitbox is near the head.", "Its black orb is hard to block. Dodge it with Obuto's Phase Shift.", "Glacier Kuromu attacks without pause. Two players prefer Kuromu Mode punches here, because they get interrupted less often than Suzanu.", "Itochi or Obuto both work. What matters is landing all your biggest jutsus early."],
      },
    },
    {
      nama: t("Yang kamu dapat selain mode", "What you get besides the mode"),
      id: "Kuromu memberi Ryo dan Spins. Pemain mencatat sekitar 5 sampai 7 Spins per kemenangan, jadi raid ini juga salah satu sumber Spins terbaik.",
      en: "Kuromu gives Ryo and Spins. Players count about 5 to 7 Spins per win, so this raid is also one of the best sources of Spins.",
      butir: {
        id: ["10 kemenangan: title Beast Hunter, +5% HP.", "50 kemenangan: title Great Shinobi War Hero, +5% damage dan +5% HP."],
        en: ["10 wins: the Beast Hunter title, +5% HP.", "50 wins: the Great Shinobi War Hero title, +5% damage and +5% HP."],
      },
    },
    {
      nama: t("Memanggil Shikaku, langkah demi langkah", "Waking Shikaku, step by step"),
      id: "Tempatnya di arena Sand Village. Kamu harus level 100.",
      en: "This happens at the arena in the Sand Village. You have to be level 100.",
      langkah: {
        id: ["Ambil misi Desert Warden di arena sebelum Saara muncul, lalu simpan. Menurut pemain, misinya kadang tidak bisa diambil saat Saara sudah ada.", "Kalahkan Saara.", "Ada peluang 40% Shikaku bangun. Pesan di server memberi tahu semua orang.", "Kalahkan Shikaku. Dia tetap di arena sampai kalah."],
        en: ["Take the Desert Warden mission at the arena before Saara appears, and keep it. Players say you sometimes cannot take it once Saara is there.", "Defeat Saara.", "There is a 40% chance that Shikaku wakes up. A server message tells everyone.", "Defeat Shikaku. He stays in the arena until he is beaten."],
      },
      foto: [g("desert-warden", "Kartu misi Desert Warden: capai level 100, kalahkan Saara, dan 40% peluang membangunkan beast", "The Desert Warden mission card: reach level 100, defeat Saara and a 40% chance to wake the beast", true)],
    },
    {
      nama: t("Mengulang Shikaku lebih cepat", "Repeating Shikaku faster"),
      id: "Pemberi misinya punya jeda 10 menit, jadi kebanyakan pemain tidak menunggu.",
      en: "The mission giver has a 10-minute timer, so most players do not wait.",
      butir: {
        id: ["Pindah server setelah tiap percobaan.", "Punya private server? Mulai ulang server itu.", "Cukup satu pemain yang memegang misinya, dan Shikaku bisa muncul untuk semua orang. Ada yang bilang dia sendiri yang harus mengalahkan Saara, jadi biarkan dia memberi pukulan terakhir.", "2x Luck tidak menaikkan peluang kemunculannya, karena boost itu hanya untuk Spins."],
        en: ["Change servers after each attempt.", "Own a private server? Restart it.", "One player with the mission is enough, and Shikaku can appear for everyone. Some say that player has to beat Saara, so let them land the last hit.", "2x Luck does not raise the chance to wake him, because that boost only works on Spins."],
      },
    },
    {
      nama: t("Berapa kali sampai dapat Shikaku Mode?", "How many wins until you get Shikaku Mode?"),
      id: "Peluang resminya 2,5% tiap Shikaku kalah. Rata-ratanya 40 kemenangan menurut hitungan kami, atau 20 saat 2x Drops. Karena Shikaku cuma bangun 40% dari waktu, siapkan sekitar 100 kali melawan Saara, atau 50 dengan 2x Drops.",
      en: "The official chance is 2.5% per Shikaku win. By our math that is 40 wins on average, or 20 with 2x Drops. Since Shikaku only wakes 40% of the time, expect about 100 Saara fights, or 50 with 2x Drops.",
    },
    {
      nama: t("Glacier Kuromu dan Snow Shikaku", "Glacier Kuromu and Snow Shikaku"),
      id: "Versi salju ini bukan boss terpisah. Kamu memulai raid seperti biasa, lalu game mengundi versinya saat boss muncul.",
      en: "The snow versions are not separate bosses. You start the raid as usual and the game rolls the version when the boss spawns.",
      butir: {
        id: ["Peluang munculnya tidak diumumkan. Tebakan pemain berbeda jauh, paling sering 40%.", "Peluang skin saljunya 5%, dan tetap jadi milikmu setelah Natal.", "Skin bisa didapat sebelum punya mode-nya, tapi baru bisa dipakai setelah kamu punya Kuromu Mode atau Shikaku Mode biasa."],
        en: ["The spawn chance has not been announced. Player guesses differ a lot, most often 40%.", "The snow skin has a 5% chance and stays yours after Christmas.", "You can get the skin before you own the mode, but you can only use it once you have the normal Kuromu Mode or Shikaku Mode."],
      },
    },
    {
      nama: t("Memasang skin salju", "Equipping the snow skin"),
      id: "Skin tidak terpasang sendiri.",
      en: "The skin does not equip itself.",
      langkah: {
        id: ["Buka Inventory dengan tombol ` di PC, atau tombol kubus di HP.", "Masuk ke tab MODES.", "Ketuk salah satu ikon kecil di bawah Kuromu Mode atau Shikaku Mode.", "Tekan EQUIP."],
        en: ["Open the Inventory with the ` key on PC, or the cube button on mobile.", "Go to the MODES tab.", "Tap one of the small icons under Kuromu Mode or Shikaku Mode.", "Press EQUIP."],
      },
    },
    {
      nama: t("Bonus Six Tails", "Six Tails bonuses"),
      id: "Tahap tertinggi Kuromu Mode, terbuka di Mastery 80. Damage cakarnya dari Ninjutsu, sama seperti jurusmu.",
      en: "The highest stage of Kuromu Mode, unlocked at Mastery 80. Its claws scale with Ninjutsu, just like your jutsus.",
      butir: {
        id: ["+165 Ninjutsu, +120 Taijutsu, dan +30 Defense.", "+100 HP, +210 chakra, dan +70 stamina.", "+25% speed dan pemulihan 0,5% HP per detik."],
        en: ["+165 Ninjutsu, +120 Taijutsu and +30 Defense.", "+100 HP, +210 chakra and +70 stamina.", "+25% speed and 0.5% HP recovered per second."],
      },
      foto: [g("six-tails-bonus", "Panel bonus Six Tails di dalam game", "The Six Tails bonus panel in the game")],
    },
    {
      nama: t("Membuka semua tahap", "Unlocking every stage"),
      id: "Tahap terbuka lewat Mastery, yang naik saat kamu mengalahkan NPC dengan mode menyala. 2x Mastery dari Elf Shop ikut dihitung.",
      en: "Stages open through Mastery, which rises when you beat NPCs with the mode on. 2x Mastery from the Elf Shop counts.",
      butir: {
        id: ["Kuromu: Two Tails di 15, Three Tails di 35, Four Tails di 60, dan Six Tails di 80.", "Shikaku: Chakra Form langsung terbuka, Blood Form di 35, dan Hybrid Form di 60.", "Tempat cepat menaikkannya: Mizaki, di dekat gerbang Grass Village."],
        en: ["Kuromu: Two Tails at 15, Three Tails at 35, Four Tails at 60 and Six Tails at 80.", "Shikaku: Chakra Form right away, Blood Form at 35 and Hybrid Form at 60.", "A fast place to level it: Mizaki, near the Grass Village gate."],
      },
    },
    {
      nama: t("Tombol mode beast", "Beast mode controls"),
      id: "Sama seperti mata Akuma, kamu bisa langsung melompat ke tahap tertentu.",
      en: "Just like with Akuma eyes, you can jump straight to a stage.",
      butir: {
        id: ["PC: tahan Z, lalu tekan angka tahapnya. Z + 6 untuk Six Tails, Z + 3 untuk tahap tertinggi Shikaku.", "HP: ketuk ikon mode, lalu pilih tahapnya.", "Controller: tahan B, pilih dengan D-pad, lalu tekan A."],
        en: ["PC: hold Z, then press the number of the stage. Z + 6 for Six Tails, Z + 3 for the highest Shikaku stage.", "Mobile: tap the mode icon, then pick the stage.", "Controller: hold B, choose with the D-pad, then press A."],
      },
    },
    {
      nama: t("Tailed Beast Bomb", "Tailed Beast Bomb"),
      id: "Butuh minimal Four Tails. Cooldown-nya sekitar 45 detik, dan pemain mencatat lebih dari 1.000 damage kalau diisi penuh.",
      en: "Needs at least Four Tails. The cooldown is about 45 seconds, and players count more than 1,000 damage when fully charged.",
      butir: {
        id: ["PC: Z menembak cepat tanpa diisi. Untuk mengisinya, taruh jurus ini di hotbar dari bagian paling bawah daftar jutsu, lalu tahan tombolnya.", "HP: tahan ikon Kuromu, lalu lepas untuk menembak.", "Bomnya menembus boss dan meledak di tanah, jadi bidik lantai di bawah target.", "Seorang pemain mulai mengisinya 6 sampai 7 detik sebelum boss muncul, supaya langsung kena."],
        en: ["PC: Z fires it quickly without a charge. To charge it, put it on your hotbar from the bottom of the jutsu list, then hold its key.", "Mobile: hold the Kuromu icon, then let go to fire.", "The bomb passes through the boss and explodes on the ground, so aim at the floor under the target.", "One player starts charging 6 to 7 seconds before the boss appears, so it hits right away."],
      },
    },
    {
      nama: t("Digabung dengan mata Akuma", "Together with an Akuma eye"),
      id: "Mata dan beast boleh menyala bersamaan. Ninjutsu dan Taijutsu memakai bonus terbesar ditambah setengah yang lebih kecil. Six Tails dengan Mangekyou Itochi memberi +225 Ninjutsu dan +150 Taijutsu.",
      en: "An eye and a beast can be on at the same time. Ninjutsu and Taijutsu use the bigger bonus plus half of the smaller one. Six Tails with Mangekyou Itochi gives +225 Ninjutsu and +150 Taijutsu.",
    },
    {
      nama: t("Mode berhenti sendiri", "The mode ends by itself"),
      id: "Di Four Tails dan Six Tails, mode tidak lagi menguras chakra, tapi memakai bar berwarna pink. Terus pukul musuh supaya barnya terisi lagi. Kalau habis, mode-nya berhenti.",
      en: "At Four Tails and Six Tails the mode no longer drains chakra but uses the pink bar. Keep hitting enemies to refill it. When it is empty, the mode ends.",
    },
  ],
};
