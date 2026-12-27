// Halaman "Builds & Weapons" di panduan Shinobi Origins. Bahan: catatan patch resmi 13 sampai 25 Des 2026, layar game dari screenshot pemain, dan
// jawaban pemain di #questions Discord resminya (25 sampai 27 Des 2026). Pendapat pemain ditandai begitu. Tak ada yang diuji di dalam game.
import { g, t } from "./shinobi-gambar.mjs";

export const senjata = {
  judul: t("Build, senjata, dan outfit", "Builds, weapons and outfits"),
  ket: t(
    "Build jurus, build senjata, dan build PvP, lalu semua senjata, outfit, dan aksesori. Dari catatan patch resmi, layar game, dan jawaban pemain, 25 sampai 27 Desember 2026.",
    "Jutsu, weapon and PvP builds, then every weapon, outfit and accessory. From the official patch notes, game screens and player answers, 25 to 27 December 2026.",
  ),
  baris: [
    {
      nama: t("Build mana yang cocok untukmu?", "Which build suits you?"),
      id: "Untuk boss dan raid, kebanyakan pemain memilih jurus dengan mode. Alasannya, semua mode menambah Ninjutsu dan Taijutsu, tapi tidak ada yang menambah Weapon.",
      en: "For bosses and raids, most players choose jutsus with modes. The reason: every mode adds Ninjutsu and Taijutsu, but none adds Weapon.",
      butir: {
        id: ["Jurus dan mode: damage tertinggi, dan stat-nya dipakai juga oleh pukulan Suzanu dan Kuromu.", "Senjata: enak kalau kamu belum punya mode, atau lebih suka memukul langsung.", "PvP: cepat dan susah dipukul. Suzanu biasanya malah dimatikan."],
        en: ["Jutsus and modes: the highest damage, and Suzanu and Kuromu punches use the same stats.", "Weapons: good if you have no mode yet, or simply prefer hitting things directly.", "PvP: fast and hard to hit. Suzanu usually stays off."],
      },
    },
    {
      nama: t("Build jurus untuk boss", "The jutsu build for bosses"),
      id: "Susunan yang paling sering disarankan pemain level tinggi:",
      en: "The setup high-level players suggest most:",
      butir: {
        id: ["Stat: Ninjutsu 225, Taijutsu 225, Chakra 225, dan sisanya Defense.", "Mata: Itochi. Mode: Kuromu Mode, ditambah Suzanu.", "Outfit: Obuto Outfit. Bonus 30%-nya hanya untuk mata Obuto. Aksesori: Hidano Necklace.", "Senjata: Blood Scythe atau Ice Scythe, dipasang saja untuk +10% Ninjutsu.", "Elemen: Lightning, lalu Fire."],
        en: ["Stats: Ninjutsu 225, Taijutsu 225, Chakra 225, and the rest in Defense.", "Eye: Itochi. Mode: Kuromu Mode, plus Suzanu.", "Outfit: the Obuto Outfit. Its 30% bonus only works for Obuto's eye. Accessory: the Hidano Necklace.", "Weapon: the Blood Scythe or Ice Scythe, just equipped for +10% Ninjutsu.", "Elements: Lightning, then Fire."],
      },
    },
    {
      nama: t("Isi slot Bloodline", "Filling your Bloodline slots"),
      id: "Tiap Bloodline punya 3 jurus dan kamu cuma bisa membawa 6, jadi pemain menyarankan 2 sampai 3 slot.",
      en: "Each Bloodline has 3 jutsus and you can only bring 6, so players suggest 2 to 3 slots.",
      butir: {
        id: ["2 slot: Itochi dan Obuto.", "3 slot: tambah Sazuke.", "Slot berikutnya: Immortal, untuk Curse Connection.", "Harus membuang satu? Menurut kebanyakan pemain, mulai dari Golden Sand."],
        en: ["2 slots: Itochi and Obuto.", "3 slots: add Sazuke.", "The next slot: Immortal, for Curse Connection.", "Have to drop one? Most players say to start with Golden Sand."],
      },
    },
    {
      nama: t("Belum punya Akuma", "No Akuma yet"),
      id: "Bloodline lain tetap berguna sambil mengumpulkan Spins. Efeknya dari catatan patch, kecuali yang ditandai.",
      en: "Other Bloodlines are still useful while you save up Spins. Effects are from the patch notes unless marked.",
      butir: {
        id: ["Snow: jurus keduanya membekukan musuh, jadi Kyrin lebih mudah kena. Menurut seorang pemain, musuh beku menerima 30% damage tambahan.", "Mokuto: musuh yang terikat Wood Bind menerima 10% damage tambahan, dan kamu memulihkan sedikit health.", "Lava: Lava Explosion mengurangi pemulihan health musuh selama terbakar.", "Byakugen: Gentle Palm menguras chakra musuh."],
        en: ["Snow: its second jutsu freezes enemies, so Kyrin lands more easily. One player says frozen enemies take 30% more damage.", "Mokuto: enemies held by Wood Bind take 10% extra damage, and you recover some health.", "Lava: Lava Explosion reduces the enemy's healing while it burns.", "Byakugen: Gentle Palm drains the enemy's chakra."],
      },
    },
    {
      nama: t("Damage tiap jurus", "Damage per jutsu"),
      id: "Angka kasar, kebanyakan dari satu pemain untuk tiap jurus. Hasilmu bisa berbeda karena stat, gear, dan ketahanan tiap boss tidak sama.",
      en: "Rough numbers, mostly from one player per jutsu. Yours can differ, because stats, gear and each boss's resistance are not the same.",
      butir: {
        id: ["Void Vortex: total 1.850 sampai 2.000, termasuk ledakan terakhirnya.", "Kamui Dimension: sekitar 1.250.", "Kyrin dan Chidoru: masing-masing sekitar 1.000.", "Satu putaran 5 jurus dengan mata Itochi dan Kuromu Mode: hampir 6.000."],
        en: ["Void Vortex: 1,850 to 2,000 in total, including its final burst.", "Kamui Dimension: about 1,250.", "Kyrin and Chidoru: about 1,000 each.", "One round of 5 jutsus with Itochi's eye and Kuromu Mode: almost 6,000."],
      },
    },
    {
      nama: t("Supaya Kyrin tidak meleset", "How to land Kyrin"),
      id: "Kyrin kuat tapi mudah meleset pada musuh kecil yang bergerak.",
      en: "Kyrin is strong but easy to miss on small moving enemies.",
      langkah: {
        id: ["Kunci musuh dulu dengan Void Vortex, jurus pertama Itochi, atau jurus es milik Snow.", "Arahkan pandangan ke bawah dulu, lalu bidik. Itu cara seorang pemain.", "Kalau masih sering meleset, pakai Fireflys. Seorang pemain bilang jurus ini membidik sendiri, asal kamu menghadap ke arah lawan."],
        en: ["Hold the enemy first with Void Vortex, Itochi's first jutsu or a Snow freeze.", "Look down first, then aim. That is how one player does it.", "If you still miss a lot, use Fireflys. One player says it aims by itself, as long as you face your opponent."],
      },
    },
    {
      nama: t("Build senjata", "The weapon build"),
      id: "Suzanu dan mode beast menutup senjatamu, jadi build ini memakai Mangekyou saja.",
      en: "Suzanu and the beast modes block your weapon, so this build only uses the Mangekyou.",
      butir: {
        id: ["Stat menurut seorang pemain berpengalaman: Weapon 225, Defense 225, Chakra 150, dan Taijutsu 0. Itu baru 600 poin. Di level 275 masih ada 227, dan pemain lain menyarankan Ninjutsu.", "Nyalakan Mangekyou, lalu matikan Suzanu saja dengan H di PC. Bonus matanya tetap jalan (Ninjutsu, Taijutsu, HP, dan chakra, bukan Weapon), tapi bonus dari Suzanu hilang.", "Aksesori: Flash Cloak, +4% damage senjata. Outfit: Zabuzo Outfit, +3% menurut pemain.", "Boost 2x Weapon dari Elf Shop paling terasa di build ini."],
        en: ["Stats from one experienced player: Weapon 225, Defense 225, Chakra 150 and Taijutsu 0. That is only 600 points. At level 275 you have 227 left, and another player suggests Ninjutsu.", "Turn on the Mangekyou, then switch off only Suzanu with H on PC. The eye bonus stays (Ninjutsu, Taijutsu, HP and chakra, not Weapon), but you lose the Suzanu bonus.", "Accessory: the Flash Cloak, +4% weapon damage. Outfit: the Zabuzo Outfit, +3% according to players.", "The 2x Weapon boost from the Elf Shop helps this build the most."],
      },
    },
    {
      nama: t("Pukulan senjata lawan pukulan mode", "Weapon hits against mode punches"),
      id: "Catatan pemain berbeda-beda, dan ayunan scythe juga lambat serta tidak bisa dipakai bersama mode. Karena itu kebanyakan tetap memilih mode.",
      en: "Players report different numbers, and the scythe also swings slowly and cannot be used with modes. That is why most still prefer the modes.",
      butir: {
        id: ["Ice Scythe: sekitar 150 sampai 226 per pukulan.", "Pukulan Suzanu dan Kuromu: sekitar 184 sampai 230.", "Ice Scythe dengan boost 2x Weapon: 360 per pukulan, dari satu pemain."],
        en: ["Ice Scythe: about 150 to 226 per hit.", "Suzanu and Kuromu punches: about 184 to 230.", "Ice Scythe with the 2x Weapon boost: 360 per hit, from one player."],
      },
    },
    {
      nama: t("Build PvP", "The PvP build"),
      id: "Sebagian besar dari seorang pemain yang sering PvP, dan beberapa poinnya didukung pemain lain:",
      en: "Mostly from one player who fights others a lot, with some points backed by others:",
      butir: {
        id: ["Matikan Suzanu. Badannya besar, lambat, dan menutup pandanganmu. Bonus Mangekyou tetap ada, bonus dari Suzanu hilang.", "Pasangkan mata Obuto dengan Shikaku Mode. Perisai pasirnya membatalkan satu pukulan tiap beberapa detik.", "Fireflys lebih mudah kena daripada Kyrin.", "Dua pemain memilih Kaijin, karena pukulannya cepat dan kamu bisa teleport ke kunai yang dilempar.", "Bonus senjata hanya dihitung setengah terhadap pemain lain sejak Christmas Patch."],
        en: ["Turn off Suzanu. It is large, slow and blocks your view. The Mangekyou bonus stays, the Suzanu bonus does not.", "Pair Obuto's eye with Shikaku Mode. Its sand shield cancels one hit every few seconds.", "Fireflys lands more easily than Kyrin.", "Two players pick the Kaijin, because it hits fast and you can teleport to the thrown kunai.", "Weapon bonuses only count half against other players since the Christmas Patch."],
      },
    },
    {
      nama: t("Simpan tiap build di Loadouts", "Save each build in Loadouts"),
      id: "Loadouts menyimpan 3 set lengkap secara gratis. Misalnya satu untuk boss, satu untuk senjata, dan satu untuk PvP. Buka lewat Inventory, di sebelah tab USABLES.",
      en: "Loadouts save 3 full sets for free. For example one for bosses, one for weapons and one for PvP. Open them from the Inventory, next to the USABLES tab.",
    },
    {
      nama: t("Semua senjata dan cara mendapatnya", "Every weapon and how to get it"),
      id: "Peluang drop dari catatan patch. Harga Candy Canes dan isi presents dari pemain.",
      en: "Drop chances are from the patch notes. Candy Cane prices and present contents are from players.",
      butir: {
        id: ["Ice Scythe (Unique Limited): Ice King, 1%, atau 550.000 Candy Canes.", "Candy Cane Sword dan Ice Katana (Limited): presents Natal atau Elf Shop.", "Gonpai (Mythic): Obuto.", "Kaijin (Mythic): Minado.", "Shark Sword (Legendary): Kisumo, menurut pemain.", "Blood Scythe (Legendary): Hidano, 3%.", "Cleaversword: Zabuzo, 5%.", "Kuzanagi: Orochimura, menurut pemain.", "Sakagiri: kemungkinan dibuat di Blacksmith. Ini belum pasti."],
        en: ["Ice Scythe (Unique Limited): the Ice King, 1%, or 550,000 Candy Canes.", "Candy Cane Sword and Ice Katana (Limited): Christmas presents or the Elf Shop.", "Gonpai (Mythic): Obuto.", "Kaijin (Mythic): Minado.", "Shark Sword (Legendary): Kisumo, according to players.", "Blood Scythe (Legendary): Hidano, 3%.", "Cleaversword: Zabuzo, 5%.", "Kuzanagi: Orochimura, according to players.", "Sakagiri: probably crafted at the Blacksmith. This is not confirmed."],
      },
      foto: [g("weapon-icons", "Tengah: Cleaversword, Shark Sword, Blood Scythe, Gonpai, Kaijin. Bawah: Ice Scythe, Ice Katana, Candy Cane Sword", "Middle: Cleaversword, Shark Sword, Blood Scythe, Gonpai, Kaijin. Bottom: Ice Scythe, Ice Katana, Candy Cane Sword", true)],
    },
    {
      nama: t("Senjata mana yang paling kuat?", "Which weapon is the strongest?"),
      id: "Untuk dipukulkan langsung, seorang pemain mengurutkannya begini. Pemain lain setuju soal Ice Scythe di puncak, tapi posisi kedua masih diperdebatkan.",
      en: "For hitting things directly, one player ranks them like this. Others agree on the Ice Scythe at the top, but second place is disputed.",
      langkah: {
        id: ["Ice Scythe dengan semua segel pecah.", "Candy Cane Sword. Paling mudah didapat selama event Natal.", "Gonpai.", "Ice Katana."],
        en: ["The Ice Scythe with every seal broken.", "The Candy Cane Sword. The easiest to get during the Christmas event.", "The Gonpai.", "The Ice Katana."],
      },
    },
    {
      nama: t("Senjata yang cukup dipasang saja", "Weapons you only need to equip"),
      id: "Blood Scythe dan Ice Scythe memberi +10% Ninjutsu walau tidak dipegang, juga saat Suzanu atau Kuromu Mode menyala. Jadi pemakai jurus pun tetap memasang salah satunya. Untuk Ice Scythe, bonusnya baru penuh setelah semua segel pecah.",
      en: "The Blood Scythe and Ice Scythe give +10% Ninjutsu even when you do not hold them, also with Suzanu or Kuromu Mode on. That is why jutsu users equip one of them too. On the Ice Scythe the bonus is only full once every seal is broken.",
    },
    {
      nama: t("Upgrade di Blacksmith", "Upgrades at the Blacksmith"),
      id: "Blacksmith ada di dalam gua di luar gerbang Grass Village, sebelah kanan. Tandai dengan TRACK di peta. Senjata bisa naik sampai +8.",
      en: "The Blacksmith is in a cave outside the Grass Village gate, on the right. Mark him with TRACK on the map. Weapons go up to +8.",
      butir: {
        id: ["Fragment jatuh dari boss. Seorang pemain menulis bahwa Fragment dari boss berbeda boleh dicampur, misalnya 3 dari Hidano dan 3 dari Orochimura untuk syarat 6.", "Dua pemain lain bilang Kisumo Fragments dipakai untuk +7 dan +8, jadi cek syaratnya di layar Blacksmith.", "Kepalan tanganmu juga bisa di-upgrade di sini. Berguna untuk pukulan Taijutsu.", "Ice Scythe: Blacksmith yang sama juga memecahkan segelnya."],
        en: ["Fragments drop from bosses. One player writes that Fragments from different bosses can be mixed, for example 3 from Hidano and 3 from Orochimura for a cost of 6.", "Two other players say Kisumo Fragments are for +7 and +8, so check the cost on the Blacksmith's screen.", "You can upgrade your fists here too. That helps Taijutsu hits.", "Ice Scythe: the same Blacksmith also breaks its seals."],
      },
    },
    {
      nama: t("Outfit dan bonusnya", "Outfits and their bonuses"),
      id: "Angka dari kartu di dalam game. Kebanyakan pemain memilih Obuto Outfit.",
      en: "Numbers from the cards in the game. Most players pick the Obuto Outfit.",
      butir: {
        id: ["Obuto Outfit (Mythic): +240 HP, +200 stamina, damage diterima -2%, dan mata Obuto 30% lebih lama.", "Ice King Outfit (Limited): +185 HP, +5% HP tiap 5 detik, dan +2% stamina per detik.", "Zaruto Outfit (Legendary): +75 HP, +120 chakra, +8 Ninjutsu, dan +5% damage Wind."],
        en: ["Obuto Outfit (Mythic): +240 HP, +200 stamina, -2% damage taken, and Obuto's eye lasts 30% longer.", "Ice King Outfit (Limited): +185 HP, +5% HP every 5 seconds and +2% stamina per second.", "Zaruto Outfit (Legendary): +75 HP, +120 chakra, +8 Ninjutsu and +5% Wind damage."],
      },
      foto: [g("obuto-outfit", "Kartu Obuto Outfit di dalam game", "The Obuto Outfit card in the game")],
    },
    {
      nama: t("+8 Ninjutsu itu kecil", "+8 Ninjutsu is small"),
      id: "Bonus Zaruto Outfit adalah +8 poin, bukan 8%. Seorang pemain yang mencoba semua set bilang bedanya hampir tidak terasa per pukulan. Outfit ini baru masuk akal kalau kamu memakai jurus Wind.",
      en: "The Zaruto Outfit gives +8 points, not 8%. A player who tried every set says you barely notice it per hit. This outfit only makes sense if you use Wind jutsus.",
    },
    {
      nama: t("Aksesori", "Accessories"),
      id: "Kamu cuma punya satu slot aksesori: kalung, topeng, atau jubah. Angkanya dari jawaban pemain.",
      en: "You only have one accessory slot: necklace, mask or cloak. The numbers come from player answers.",
      butir: {
        id: ["Hidano Necklace: +5% damage Ninjutsu dan +2 pemulihan chakra. Pilihan utama untuk boss.", "Topeng Obuto: ada 3 jenis. Pemain menyebut +3% Ninjutsu untuk yang paling langka, dan yang dari boss Obuto disebut paling bagus. Cek kartunya sebelum membeli.", "Flash Cloak dari Minado: +4% damage senjata."],
        en: ["Hidano Necklace: +5% Ninjutsu damage and +2 chakra recovery. The first choice for bosses.", "Obuto masks: there are 3 kinds. Players mention +3% Ninjutsu for the rarest one, and call the one from the boss Obuto the best. Check the card before you buy.", "Minado's Flash Cloak: +4% weapon damage."],
      },
      foto: [g("masks-outfits", "Tiga topeng Obuto di baris atas, Saara's Gourd di baris bawah", "The three Obuto masks in the top row, Saara's Gourd in the bottom row", true)],
    },
    {
      nama: t("Topeng dan outfit dari Giovanna", "Masks and outfits from Giovanna"),
      id: "Giovanna ada di Grass Village. Antarkan paketnya sekali, lalu toko miliknya terbuka. Di sana ada outfit seharga Ryo dan 3 topeng dengan buff.",
      en: "Giovanna is in the Grass Village. Deliver her package once and her shop opens. It sells outfits for Ryo and 3 masks with buffs.",
    },
    {
      nama: t("Pedang Orochimura menyala petir", "Lightning on Orochimura's sword"),
      id: "Pemain menyebutnya efek tampilan. Kamu harus punya elemen Lightning. Di lobby, buka customization, masuk ke elements, lalu taruh Lightning di slot pertama. Setelah itu keluarkan pedangnya di dalam game.",
      en: "Players describe it as a visual effect. You need the Lightning element. In the lobby, open customization, go to elements and put Lightning in your first slot. Then draw the sword in the game.",
    },
  ],
};
