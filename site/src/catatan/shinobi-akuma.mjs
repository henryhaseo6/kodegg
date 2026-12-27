// Halaman "Akuma & Suzanu" di panduan Shinobi Origins. Bahan: catatan patch resmi 13 sampai 25 Des 2026, layar game dari screenshot pemain,
// dan jawaban pemain di #questions Discord resminya (25 sampai 27 Des 2026). Pendapat pemain ditandai begitu. Tak ada yang diuji di dalam game.
import { g, t } from "./shinobi-gambar.mjs";

export const akuma = {
  judul: t("Mata Akuma, Mangekyou, dan Suzanu", "Akuma eyes, Mangekyou and Suzanu"),
  ket: t(
    "Memilih mata, menaikkan Mastery, membuka Suzanu, dan memakai Kamui. Dari catatan patch resmi, layar game, dan jawaban pemain, 25 sampai 27 Desember 2026.",
    "Choosing an eye, leveling its Mastery, unlocking Suzanu and using Kamui. From the official patch notes, game screens and player answers, 25 to 27 December 2026.",
  ),
  baris: [
    {
      nama: t("Itochi, Obuto, atau Sazuke?", "Itochi, Obuto or Sazuke?"),
      id: "Kebanyakan pemain di Discord mengurutkannya Itochi, Obuto, lalu Sazuke. Suzanu-nya sama untuk ketiganya, jadi bedanya ada di bonus Mangekyou dan jurusnya.",
      en: "Most players on Discord rank them Itochi, Obuto, then Sazuke. Suzanu is the same for all three, so the difference is in the Mangekyou bonus and the jutsus.",
      butir: {
        id: ["Itochi: bonus damage tertinggi, +120 Ninjutsu dan +60 Taijutsu. Pilihan untuk boss dan raid.", "Obuto: +50 Ninjutsu dan +28 Taijutsu, tapi bisa berpindah tempat lewat Kamui dan berlari tanpa bisa dipukul. Enak untuk main harian.", "Sazuke: +40 Ninjutsu dan +25 Taijutsu, bonus terkecil. Jurusnya tetap kuat, jadi banyak yang memasangnya di slot lain."],
        en: ["Itochi: the highest damage bonus, +120 Ninjutsu and +60 Taijutsu. The pick for bosses and raids.", "Obuto: +50 Ninjutsu and +28 Taijutsu, but it can travel through Kamui and run without being hit. Comfortable for daily play.", "Sazuke: +40 Ninjutsu and +25 Taijutsu, the smallest bonus. Its jutsus are still strong, so many players keep it in another slot."],
      },
      foto: [g("bloodline-icons", "Ikon Akuma Itochi, Immortal, Akuma Obuto, dan Akuma Sazuke di menu jutsu", "The icons of Akuma Itochi, Immortal, Akuma Obuto and Akuma Sazuke in the jutsu menu")],
    },
    {
      nama: t("Cara mendapat Akuma", "How to get an Akuma"),
      id: "Ketiganya Mythic, dengan peluang gabungan 0,5% per Spin. Pity Mythic ada di Spin ke-800, jadi simpan Spins sebanyak mungkin dan putar saat 2x Luck aktif.",
      en: "All three are Mythic, with a combined 0.5% chance per Spin. Mythic pity is at 800 Spins, so save as many as you can and roll while 2x Luck is on.",
      butir: {
        id: ["Tandai Akuma yang kamu mau di daftar rarity. Peluangnya naik 1,5x di dalam rarity Mythic.", "2x Luck cuma berlaku untuk Spins. Drop boss dan raid memakai 2x Drops.", "Slot berikutnya bisa memberi Bloodline yang sudah kamu punya. Salinan kedua tidak menambah apa pun."],
        en: ["Mark the Akuma you want in the rarity list. Its chance goes up 1.5x within the Mythic rarity.", "2x Luck only works on Spins. Boss and raid drops use 2x Drops.", "Your next slot can roll a Bloodline you already own. A second copy adds nothing."],
      },
    },
    {
      nama: t("Pilih mata yang aktif", "Choose the active eye"),
      id: "Kalau kamu punya dua atau tiga Akuma, buka skill tree, klik Bloodline yang kamu mau, lalu tekan Equip.",
      en: "If you own two or three Akumas, open the skill tree, click the Bloodline you want and press Equip.",
      butir: {
        id: ["Jurus dari Bloodline di slot lain tetap bisa dipakai.", "Mode mata dan pasifnya cuma jalan untuk Bloodline yang sedang di-equip.", "Kamu hanya bisa membawa 6 jurus sekaligus, jadi slot tambahan berguna untuk memilih yang terbaik dari tiap Bloodline."],
        en: ["You can still use the jutsus of the Bloodlines in your other slots.", "The eye mode and the passives only work for the Bloodline you have equipped.", "You can only bring 6 jutsus at once, so extra slots are for picking the best ones from each Bloodline."],
      },
    },
    {
      nama: t("Tombol mata dan Suzanu", "Eye and Suzanu controls"),
      id: "Kamu bisa langsung melompat ke tahap yang kamu mau, tidak perlu naik satu per satu.",
      en: "You can jump straight to the stage you want instead of going up one by one.",
      butir: {
        id: ["PC: tahan C, lalu tekan angka tahapnya. C + 4 menyalakan Mangekyou beserta Suzanu.", "PC: H menyalakan atau mematikan Suzanu saja, sedangkan Mangekyou tetap aktif.", "PC: ketuk X untuk turun satu tahap, tahan X untuk mematikan semuanya.", "HP: ketuk ikon mata, lalu pilih tahapnya atau Off.", "Controller: tahan B, pilih dengan D-pad, lalu tekan A."],
        en: ["PC: hold C, then press the number of the stage. C + 4 turns on the Mangekyou together with Suzanu.", "PC: H turns only Suzanu on or off while the Mangekyou stays on.", "PC: tap X to go down one stage, hold X to turn everything off.", "Mobile: tap the eye icon, then pick the stage or Off.", "Controller: hold B, choose with the D-pad, then press A."],
      },
    },
    {
      nama: t("Menaikkan Mastery mata", "Leveling eye Mastery"),
      id: "Mastery hanya naik untuk Bloodline yang sedang di-equip, dan hanya saat matanya menyala. Kalau angkanya diam di 0, biasanya karena matamu belum menyala.",
      en: "Mastery only rises for the Bloodline you have equipped, and only while the eye is on. If it is stuck at 0, the eye is usually off.",
      langkah: {
        id: ["Cari server yang sepi, lalu datangi Mizaki di dekat gerbang Grass Village. Tandai dia dengan TRACK di peta.", "Nyalakan mata, lalu kalahkan dia. Health-nya cuma sekitar 600 sampai 900 dan dia muncul lagi tiap menit.", "Ulangi. Pemain mencatat sekitar 4 sampai 6 level Mastery per kill, atau 8 sampai 10 dengan 2x Mastery dari Elf Shop.", "Main di HP? Satu tomoe saja sudah cukup dan menghemat chakra, kata seorang pemain berpengalaman."],
        en: ["Find a quiet server, then go to Mizaki near the Grass Village gate. Mark him with TRACK on the map.", "Turn the eye on and beat him. He has only about 600 to 900 health and returns every minute.", "Repeat. Players count about 4 to 6 Mastery levels per kill, or 8 to 10 with 2x Mastery from the Elf Shop.", "On mobile? One tomoe is enough and saves chakra, says one experienced player."],
      },
    },
    {
      nama: t("Mangekyou tidak mau terbuka?", "Mangekyou will not unlock?"),
      id: "Mastery 100 saja bisa belum cukup. Seorang pemain baru bisa membangunkan tahap terakhir setelah membeli node Crimson Bloom di skill tree, jadi periksa node itu dulu.",
      en: "Mastery 100 alone may not be enough. One player could only awaken the last stage after buying the Crimson Bloom node in the skill tree, so check that node first.",
    },
    {
      nama: t("Quest Suzanu, langkah demi langkah", "The Suzanu quest, step by step"),
      id: "Kamu butuh Mastery 100 di mata yang kamu pakai. Tony Uch ada di Uch House di Grass Village, menurut pemain di sebelah gedung Hokage, dekat tempat Minado muncul.",
      en: "You need Mastery 100 with the eye you use. Tony Uch is at the Uch House in the Grass Village, which players describe as next to the Hokage building, near where Minado appears.",
      langkah: {
        id: ["Bicara dengan Tony, lalu menangkan 3 latihan chakra, tanpa jeda tunggu. Setelah itu kamu sudah punya tahap Ribs.", "Bicara lagi untuk mendapat misi Rogue Eyes dan kumpulkan 12 mark.", "Kalahkan Tony untuk membuka tahap terakhir Suzanu."],
        en: ["Talk to Tony and win 3 chakra trainings, with no waiting in between. After that you already have the Ribs stage.", "Talk to him again to get the Rogue Eyes mission and collect 12 marks.", "Beat Tony to unlock the final Suzanu stage."],
      },
    },
    {
      nama: t("Lolos latihan Tony", "Passing Tony's training"),
      id: "Tiap latihan dibuka dengan GET READY selama 3 detik. Jaga bar chakra tetap di dalam zonanya sampai selesai.",
      en: "Each training opens with a 3-second GET READY. Keep the chakra bar inside the zone until the end.",
      butir: {
        id: ["PC: tahan dan lepas C, tombol untuk mengisi chakra.", "Controller: tahan LB. Sejak patch 20 Desember, tahanan LB selalu terhitung.", "HP: jawaban pemain berbeda. Ada yang memakai tombol isi chakra, ada yang menahan atau mengetuk layar. Coba keduanya."],
        en: ["PC: hold and release C, the key that charges chakra.", "Controller: hold LB. Since the 20 December patch, holding LB always counts.", "Mobile: players give different answers. Some use the chakra charge button, others hold or tap the screen. Try both."],
      },
    },
    {
      nama: t("Cara tercepat mengumpulkan 12 mark", "The fastest way to 12 marks"),
      id: "Mark dari pemain hanya masuk saat Mangekyou-mu menyala. Nyalakan juga saat melawan Rogue Uch supaya aman.",
      en: "Marks from players only count while your Mangekyou is on. Keep it on for Rogue Uch too, to be safe.",
      butir: {
        id: ["Rogue Uch dari misi Rogue Eyes: 1 mark per NPC. Menurut seorang pemain, satu misi mengirimmu ke empat NPC, jadi ulangi misinya sampai cukup.", "Pemain level 100 ke atas: 3 mark per kemenangan. Kalau temanmu satu party atau clan, kalian berdua harus menyalakan Friendly fire di SETTINGS. Bertarunglah di luar Grass Village, karena di sana pemain tidak bisa saling pukul."],
        en: ["Rogue Uch from the Rogue Eyes mission: 1 mark per NPC. According to one player, a mission sends you to four NPCs, so repeat it until you have enough.", "Players at level 100 or higher: 3 marks per win. If a friend helps and is in your party or clan, both of you must turn on Friendly fire in SETTINGS. Fight outside the Grass Village, because players cannot hit each other there."],
      },
    },
    {
      nama: t("Target quest menghilang", "The quest target disappeared"),
      id: "Jangan tarik target quest ke Kamui Dimension. Seorang pemain kehilangan targetnya dengan cara itu, dan masuk ulang tidak membantu. Sarannya: batalkan quest, lalu ambil lagi.",
      en: "Do not pull the quest target into the Kamui Dimension. One player lost the target that way and rejoining did not help. The advice was to abandon the quest and take it again.",
    },
    {
      nama: t("Punya mata kedua?", "Got a second eye?"),
      id: "Mastery Suzanu dan tahapnya dipakai bersama oleh ketiga Akuma, jadi tidak perlu dinaikkan dua kali. Mastery mata yang baru tetap harus sampai 100. Soal mengulang quest Tony, jawaban pemain masih terbelah.",
      en: "Suzanu's Mastery and stages are shared by all three Akumas, so you do not level them twice. The Mastery of the new eye still has to reach 100. Whether you repeat Tony's quest is something players still disagree on.",
    },
    {
      nama: t("Total bonus dengan Suzanu penuh", "Total bonus with a full Suzanu"),
      id: "Hitungan kami dari catatan patch, dan cocok dengan layar seorang pemain serta daftar bonus pemain lain. Mata dan beast memakai bonus terbesar ditambah setengah yang lebih kecil, lalu Suzanu penuh menambah +80 Ninjutsu dan +50 Taijutsu.",
      en: "Our own sums from the patch notes, and they match one player's screens and another player's list. An eye and a beast use the bigger bonus plus half of the smaller one, then a full Suzanu adds +80 Ninjutsu and +50 Taijutsu.",
      butir: {
        id: ["Itochi tanpa beast: +200 Ninjutsu dan +110 Taijutsu.", "Itochi dan Six Tails: +305 Ninjutsu dan +200 Taijutsu.", "Obuto dan Six Tails: +270 Ninjutsu dan +184 Taijutsu.", "Pukulan Suzanu mendapat tambahan +90 Taijutsu di luar angka itu."],
        en: ["Itochi without a beast: +200 Ninjutsu and +110 Taijutsu.", "Itochi and Six Tails: +305 Ninjutsu and +200 Taijutsu.", "Obuto and Six Tails: +270 Ninjutsu and +184 Taijutsu.", "Suzanu punches get another +90 Taijutsu on top of those numbers."],
      },
    },
    {
      nama: t("Pukulan Suzanu atau Kuromu?", "Suzanu or Kuromu punches?"),
      id: "Kalau dua mode menyala, tekan Y di PC untuk mengganti pukulan yang dipakai.",
      en: "With both modes on, press Y on PC to switch which punches you use.",
      butir: {
        id: ["Suzanu: lebih sakit dan lebih jauh, tapi lambat. Damage-nya dari Taijutsu.", "Kuromu: lebih cepat dan lebih jarang terputus. Damage-nya dari Ninjutsu, dan dua pemain memilihnya melawan Glacier Kuromu."],
        en: ["Suzanu: hits harder and reaches farther, but slow. Its damage comes from Taijutsu.", "Kuromu: faster and interrupted less often. Its damage comes from Ninjutsu, and two players prefer it against Glacier Kuromu."],
      },
    },
    {
      nama: t("Mangekyou padam di tengah pertarungan", "Mangekyou turns off mid-fight"),
      id: "Di tahap Mangekyou, mode ini tidak lagi menguras chakra, tapi memakai bar berwarna pink. Saat bar itu habis, mode-nya berhenti. Barnya terisi lagi selama kamu memukul.",
      en: "At the Mangekyou stage the mode no longer drains chakra but uses the pink bar. When that bar is empty, the mode ends. It refills while you keep hitting.",
    },
    {
      nama: t("Pindah tempat dengan Kamui", "Travel with Kamui"),
      id: "Cara tercepat berkeliling, dan party-mu ikut terbawa. Hanya bisa dengan Mangekyou milik Obuto, di luar pertarungan.",
      en: "The fastest way to get around, and it takes your party along. It only works with Obuto's own Mangekyou, outside combat.",
      langkah: {
        id: ["Equip Akuma Obuto dan nyalakan Mangekyou-nya.", "Pakai Kamui Dimension untuk masuk. Di layar game tertulis Kamuy Dimension.", "Di dalamnya, pakai jurus itu sekali lagi. Sebuah peta terbuka.", "Pilih tempat, lalu tekan APPEAR HERE. Dengan mata lain, kamu cuma kembali ke titik semula."],
        en: ["Equip Akuma Obuto and turn on his Mangekyou.", "Use Kamui Dimension to go in. The game screen spells it Kamuy Dimension.", "Inside, use the jutsu once more. A map opens.", "Pick a place and press APPEAR HERE. With another eye you only return to where you were."],
      },
      foto: [g("village-map", "Peta Kamui di Grass Village: Blacksmith, Village Center, Forest, Falls of the End, dan Kuromu Grounds", "The Kamui map in the Grass Village: Blacksmith, Village Center, Forest, Falls of the End and Kuromu Grounds", true)],
    },
    {
      nama: t("Berlari tanpa bisa dipukul", "Run without being hit"),
      id: "Obuto bisa berubah transparan dan berlari sangat cepat. Musuh tidak bisa memukulmu, tapi kamu juga tidak bisa memakai jurus, dan chakra terus terkuras. Pakai untuk bepergian saja.",
      en: "Obuto can turn transparent and run very fast. Enemies cannot hit you, but you cannot use jutsus either and it keeps draining chakra. Use it only to travel.",
      butir: {
        id: ["PC: tahan klik kanan, lalu ketuk C.", "HP: tahan block, lalu tekan tombol isi chakra.", "PS5: R1, lalu segera L1, dengan mata menyala penuh."],
        en: ["PC: hold right click, then tap C.", "Mobile: hold block, then press the chakra charge button.", "PS5: R1, then L1 right after it, with the eye fully on."],
      },
    },
    {
      nama: t("Jurus Obuto yang perlu dipahami", "Obuto's jutsus explained"),
      id: "Ketiga jurusnya kuat kalau dipakai pada saat yang tepat.",
      en: "All three are strong when you time them well.",
      butir: {
        id: ["Phase Shift: menghindari pukulan berikutnya. Musuh pertama yang memukulmu tertelan 1,5 detik, lalu pukulanmu berikutnya memberi +30 damage.", "Void Vortex: mengunci musuh di tempat. Damage per tick kecil, tapi dengan ledakan terakhirnya pemain menghitung total sekitar 1.850 sampai 2.000 di stat maksimal.", "Kamui Dimension: menarik musuh masuk dalam keadaan stun. Di dalamnya, Phase Shift tidak punya cooldown.", "Kalau ada boss di dalam, dimensinya menutup setelah 5 detik. Kuromu dan Shikaku tidak ikut tertarik dan menerima damage lebih kecil."],
        en: ["Phase Shift: avoids the next hit. The first enemy that hits you is swallowed for 1.5 seconds, then your next hit deals +30 damage.", "Void Vortex: holds enemies in place. Each tick is small, but with the final burst players count about 1,850 to 2,000 in total at max stats.", "Kamui Dimension: pulls enemies in stunned. Inside it, Phase Shift has no cooldown.", "With a boss inside it closes after 5 seconds. Kuromu and Shikaku are not pulled in and take less damage."],
      },
    },
    {
      nama: t("Susunan 6 jurus untuk boss", "A 6-jutsu set for bosses"),
      id: "Susunan ini paling sering muncul dari pemain yang punya ketiga Akuma.",
      en: "This set comes up most often among players who own all three Akumas.",
      butir: {
        id: ["Itochi: Black Fire Bird dan Crow Teleport.", "Obuto: Void Vortex dan Kamui Dimension.", "Sazuke: Onix Thunder dan Amaterasu Explosion.", "Belum punya Sazuke? Pakai Kyrin dan Fireflys.", "Untuk boss raid besar, ganti satu jurus dengan Curse Connection dari Immortal."],
        en: ["Itochi: Black Fire Bird and Crow Teleport.", "Obuto: Void Vortex and Kamui Dimension.", "Sazuke: Onix Thunder and Amaterasu Explosion.", "No Sazuke yet? Use Kyrin and Fireflys.", "For big raid bosses, swap one jutsu for Curse Connection from Immortal."],
      },
    },
    {
      nama: t("Urutan jurus supaya lebih sakit", "Jutsu order for more damage"),
      id: "Crow Teleport menguatkan serangan berikutnya, menurut pemain sebesar 30%.",
      en: "Crow Teleport strengthens your next attack, by 30% according to players.",
      langkah: {
        id: ["Kunci boss dengan Void Vortex.", "Lempar Kyrin selagi dia tidak bisa bergerak.", "Pakai Crow Teleport, lalu langsung Onix Thunder atau Kamui Dimension.", "Jangan memukul di antaranya, karena bonusnya akan habis di pukulan itu."],
        en: ["Hold the boss with Void Vortex.", "Cast Kyrin while he cannot move.", "Use Crow Teleport, then go straight into Onix Thunder or Kamui Dimension.", "Do not punch in between, because that punch uses up the bonus."],
      },
    },
    {
      nama: t("Outfit yang cocok untuk Obuto", "The outfit that suits Obuto"),
      id: "Obuto Outfit membuat Akuma Obuto bertahan 30% lebih lama. HP dan stamina-nya juga besar, jadi pemilik mata lain pun banyak memakainya.",
      en: "The Obuto Outfit makes Akuma Obuto last 30% longer. Its HP and stamina are high too, so many players with another eye wear it as well.",
      foto: [g("obuto-outfit", "Kartu Obuto Outfit: +240 HP, +200 stamina, damage diterima -2%, dan Akuma Obuto 30% lebih lama", "The Obuto Outfit card: +240 HP, +200 stamina, -2% damage taken and Akuma Obuto lasts 30% longer")],
    },
  ],
};
