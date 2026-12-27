// Halaman "Uang & Level" di panduan SUPES. Bahan: kartu Missions, Events, Upgrades, Dying and Banking, Insurance, Daily Rewards, Jobs and Collections,
// Scrapyard, dan FAQ di Trello resminya (diubah 24 dan 25 Des 2026), patch sampai 27 Des 2026, layar ATM (24 Des) dan Upgrades (26 Des) dari
// screenshot pemain, dan jawaban pemain di #questions. Tidak ditulis: harga Robux, paket Store, dan ajakan membeli gamepass. Tak ada yang diuji.
import { g, t } from "./supes-gambar.mjs";

export const uang = {
  judul: t("Mencari uang dan naik level", "Making money and leveling up"),
  ket: t(
    "Misi dengan bayaran terbesar, payday, tempat menjual, Gems gratis, upgrade, dan cara menjaga barangmu. Dari Trello resmi dan layar game, 24 sampai 27 Desember 2026.",
    "The best-paying missions, payday, where to sell, free Gems, upgrades and how to keep your gear. From the official Trello and game screens, 24 to 27 December 2026.",
  ),
  baris: [
    {
      nama: t("Misi dengan XP terbesar", "Missions with the most XP"),
      kelas: "missions",
      id: "Urutan ini memakai bayaran dasar. Pemain di Discord juga menyarankan misi heist untuk naik level.",
      en: "This order uses the base pay. Players on Discord also recommend heist missions for leveling.",
      butir: {
        id: ["Tycoon: 6,000 XP dan $37,500.", "Bank heist: 5,000 XP dan $25,000.", "Raid Sub-Level 4: 4,500 XP dan $7,000.", "Vigil Express: 3,250 XP dan $11,000.", "Salary: 2,800 XP dan $7,500.", "Rob the smugglers: 1,500 XP dan $3,900."],
        en: ["Tycoon: 6,000 XP and $37,500.", "Bank heist: 5,000 XP and $25,000.", "Raid Sub-Level 4: 4,500 XP and $7,000.", "Vigil Express: 3,250 XP and $11,000.", "Salary: 2,800 XP and $7,500.", "Rob the smugglers: 1,500 XP and $3,900."],
      },
    },
    {
      nama: t("Urutan yang bisa kamu putar", "A rotation you can repeat"),
      id: "Tiap misi punya jeda sebelum bisa diambil lagi, jadi bergantian lebih baik daripada menunggu satu misi. Ini saran kami dari bayaran di Trello.",
      en: "Every mission has a wait before you can take it again, so rotating beats waiting for one. This is our suggestion, based on the pay in the Trello.",
      langkah: {
        id: ["Selesaikan Salary, karena Tycoon baru terbuka setelahnya.", "Jalankan Tycoon, lalu Bank heist.", "Ambil Vigil Express dan Raid Sub-Level 4 begitu siap.", "Isi sela waktunya dengan misi serum, yang juga memberi bahan Serum V.", "Kalau Supe Raid atau Supermax Breakout mulai, dahulukan event itu."],
        en: ["Finish Salary, because Tycoon only opens after it.", "Run Tycoon, then the Bank heist.", "Take Vigil Express and Raid Sub-Level 4 as soon as they are ready.", "Fill the gaps with serum missions, which also give Serum V materials.", "If a Supe Raid or Supermax Breakout starts, do that event first."],
      },
    },
    {
      nama: t("Sebelum level 10", "Before level 10"),
      id: "Ikuti dulu recommended missions, jalur misi resmi yang memandumu sampai level 40. Kamu boleh ikut heist pemain lain dan menyimpan loot-nya, tapi tidak mendapat hadiah misinya.",
      en: "Follow the recommended missions first, the official line that guides you to level 40. You can join someone else's heist and keep the loot, but you do not get the mission reward.",
      butir: {
        id: ["Trello tidak menulis syarat level misi berikut, jadi ambil kalau sudah muncul di menu-mu.", "Helicopter delivery: 1,350 XP dan $2,500.", "Rob a serum van: 1,000 XP dan $1,250.", "Gun delivery: 750 XP dan $2,000.", "GET OUT, sebuah balapan: 750 XP dan $2,750."],
        en: ["The Trello does not list a level for the missions below, so take them once they show in your menu.", "Helicopter delivery: 1,350 XP and $2,500.", "Rob a serum van: 1,000 XP and $1,250.", "Gun delivery: 750 XP and $2,000.", "GET OUT, a race: 750 XP and $2,750."],
      },
    },
    {
      nama: t("Payday di ATM", "Payday at the ATM"),
      id: "Buka ATM lalu tab Payday untuk melihat gaji berikutnya dan isinya.",
      en: "Open an ATM and then the Payday tab to see your next payout and what makes it up.",
      butir: {
        id: ["Gajinya dihitung dari level, pangkat notoriety, bounty tertinggi, perampokan, bank job, dan kejahatan lain.", "Anggota grup Roblox developernya mendapat Group bonus.", "Contoh di gambar: gaji pemain level 100 dengan pangkat Legend sudah mencapai $3,043, termasuk bonus VIP."],
        en: ["The payout counts your level, notoriety rank, highest bounty, robberies, bank jobs and other crimes.", "Members of the developer's Roblox group get a Group bonus.", "Example in the picture: a level 100 player with the Legend rank had built up $3,043, including a VIP bonus."],
      },
      foto: [g("payday", "Tab Payday di ATM dengan rincian gajinya", "The Payday tab at an ATM with the breakdown", true)],
    },
    {
      nama: t("Tempat menjual barang", "Where to sell your loot"),
      id: "Tiap tempat menerima barang yang berbeda.",
      en: "Each place takes different things.",
      butir: {
        id: ["Backyard: emas dari Tycoon dan hasil Bank heist. Menurut pemain letaknya dekat gun store di The Hood.", "Pawn shop: ada 2 di map. Arahkan kursor ke loot untuk melihat siapa yang membelinya.", "Kantor di Scrapyard: jual loot, beli alat, atau ambil pekerjaan.", "Rare Dealer: senjata mythic. Seorang pemain menyebut ia membayar setengah harga, sedangkan Backyard seperempatnya.", "Upgrade Haggler menaikkan harga jualmu."],
        en: ["Backyard: the gold from Tycoon and Bank heist loot. Players say it is near the gun store in The Hood.", "Pawn shops: there are 2 on the map. Hover over your loot to see who buys it.", "The office at the Scrapyard: sell loot, buy tools or take a job.", "Rare Dealer: mythic weapons. One player says the dealer pays half price, while the Backyard pays a quarter.", "The Haggler upgrade raises your selling price."],
      },
    },
    {
      nama: t("Gems tanpa Robux", "Gems without Robux"),
      id: "Gems bisa didapat hanya dengan bermain.",
      en: "You can earn Gems just by playing.",
      butir: {
        id: ["Event: 25 Gems untuk mengawal di Supermax Breakout, 15 dari Supe Raid.", "Misi: 5 dari Tycoon, 3 dari Salary dan Vigil Express, 2 dari Bank heist dan Rob the smugglers.", "Satu set koleksi yang lengkap memberi 15 Gems.", "Naik level, hadiah harian, dan kode redeem juga memberi Gems.", "Gems dan cash tidak bisa di-trade."],
        en: ["Events: 25 Gems for the escort in Supermax Breakout, 15 from a Supe Raid.", "Missions: 5 from Tycoon, 3 each from Salary and Vigil Express, 2 each from the Bank heist and Rob the smugglers.", "A complete collection set gives 15 Gems.", "Leveling up, daily rewards and codes give Gems too.", "Gems and cash cannot be traded."],
      },
    },
    {
      nama: t("Hadiah harian", "Daily rewards"),
      id: "Buka tab Rewards tiap hari untuk mengambilnya.",
      en: "Open the Rewards tab every day to claim them.",
      butir: {
        id: ["Hari 1: cash.", "Hari 2: cash dan Gems.", "Hari 3: cash, Gems, dan Temp V.", "Hari 4 sampai 6: cash dan Gems.", "Hari 7: cash, Gems, dan Serum V case."],
        en: ["Day 1: cash.", "Day 2: cash and Gems.", "Day 3: cash, Gems and a Temp V.", "Days 4 to 6: cash and Gems.", "Day 7: cash, Gems and a Serum V case."],
      },
    },
    {
      nama: t("Jobs dan Daily Cache", "Jobs and the Daily Cache"),
      id: "Ada tiga tugas kecil tiap hari dan satu tugas besar tiap minggu, dengan bayaran cash dan rep.",
      en: "There are three small jobs every day and one bigger job every week, paying cash and rep.",
      butir: {
        id: ["Daily Cache adalah peti di kota yang hanya bisa dibuka olehmu.", "Tekan Show on map untuk menemukannya."],
        en: ["The Daily Cache is a crate in the city that only you can open.", "Press Show on map to find it."],
      },
    },
    {
      nama: t("Koleksi", "Collections"),
      id: "Temukan semua barang dalam satu set untuk mendapat 15 Gems dan satu skin senjata.",
      en: "Find every item in a set to get 15 Gems and a gun skin.",
      butir: {
        id: ["Pocket Change: skin Bankroll.", "Back Issues: skin Retro Wave.", "Street Silver: skin Chrome.", "Solid Gold: skin Gold Drip.", "Big Timer: skin Rose Gold.", "Iced Out: skin Iced Out."],
        en: ["Pocket Change: Bankroll skin.", "Back Issues: Retro Wave skin.", "Street Silver: Chrome skin.", "Solid Gold: Gold Drip skin.", "Big Timer: Rose Gold skin.", "Iced Out: Iced Out skin."],
      },
    },
    {
      nama: t("Cara menaikkan upgrade", "How to level up upgrades"),
      id: "Upgrade berlaku permanen. Tiap upgrade naik dengan melakukan hal yang sesuai dengannya.",
      en: "Upgrades are permanent. Each one levels up when you do what it is about.",
      langkah: {
        id: ["Buka tab Upgrades dan klik satu upgrade.", "Lakukan kegiatannya untuk mengumpulkan XP. Quick Hands naik dengan merampok register dan ATM, Toughness dengan menerima damage saat bertarung.", "Siapkan bahan yang diminta, lalu naikkan levelnya. Toughness level 3 misalnya butuh 4 kevlar sheet."],
        en: ["Open the Upgrades tab and click an upgrade.", "Do its activity to earn XP. Quick Hands grows by robbing registers and ATMs, Toughness by taking damage in fights.", "Bring the materials it asks for, then level it up. Toughness level 3, for example, needs 4 kevlar sheets."],
      },
      foto: [g("upgrades-body", "Upgrade Conditioning dan Strong Back dengan XP-nya", "The Conditioning and Strong Back upgrades with their XP")],
    },
    {
      nama: t("Upgrade yang membantu mencari uang", "Upgrades that help you earn"),
      id: "Kelompok Hustle berisi upgrade untuk merampok, mencari, dan menjual.",
      en: "The Hustle group covers robbing, searching and selling.",
      butir: {
        id: ["Quick Hands: merampok register dan ATM sampai 30% lebih cepat.", "Quick Fingers: mencari lebih cepat.", "Deep Pockets: membawa loot lebih banyak, sampai 70.", "Safe Hands: menyimpan sampai 45% loot saat kamu mati.", "Haggler: harga jual lebih tinggi.", "Keen Eye: wadah loot terlihat di minimap.", "Lucky: hasil pencarian lebih baik."],
        en: ["Quick Hands: rob registers and ATMs up to 30% faster.", "Quick Fingers: search faster.", "Deep Pockets: carry more loot, up to 70.", "Safe Hands: keep up to 45% of your loot when you die.", "Haggler: sell for more.", "Keen Eye: loot containers show on your minimap.", "Lucky: better luck on every search."],
      },
    },
    {
      nama: t("Upgrade lainnya", "The other upgrades"),
      id: "Dua kelompok lain adalah Rebuild dan Body.",
      en: "The other two groups are Rebuild and Body.",
      butir: {
        id: ["Starter Kit: mulai dengan pisau, lalu bandage, Beretta M9, dan light vest.", "Airdrop Discount: memanggil airdrop sampai 20% lebih murah.", "Carry Capacity: membawa lebih banyak C4 dan granat.", "Stash Space: Stash lebih besar.", "Conditioning: stamina lebih banyak.", "Toughness: sampai 15 health maksimal tambahan.", "Strong Back: sampai 15 carry weight tambahan."],
        en: ["Starter Kit: spawn with a knife, then a bandage, a Beretta M9 and a light vest.", "Airdrop Discount: airdrop calls cost up to 20% less.", "Carry Capacity: carry more C4 and throwables.", "Stash Space: a bigger Stash.", "Conditioning: more stamina.", "Toughness: up to 15 more max health.", "Strong Back: up to 15 more carry weight."],
      },
    },
    {
      nama: t("Yang hilang saat kamu mati", "What you lose when you die"),
      id: "Kamu kehilangan sebagian besar isi inventory, termasuk senjata yang dibawa. Kalau dibunuh pemain lain, sebagian kecil cash di tanganmu juga hilang.",
      en: "You lose most of your inventory, including the guns you carried. If another player kills you, a small part of the cash you carry goes too.",
      butir: {
        id: ["Resep dari blueprint dan beberapa alat tetap aman.", "Kalau NPC yang paling banyak melukaimu, barangmu tidak hilang.", "Setelah dibunuh pemain ada masa aman 3 menit: mati lagi di masa itu tidak menghilangkan gear-mu.", "Simpan cash di salah satu dari 24 ATM atau 2 bank. Uang di bank aman saat kamu mati.", "Menurut pemain, senjatamu juga hilang kalau kamu ditangkap polisi."],
        en: ["Recipes learned from blueprints and some tools stay safe.", "If NPCs did most of the damage, you keep your items.", "After a player kills you there is a 3-minute grace: dying again in that time does not cost your gear.", "Deposit your cash at one of the 24 ATMs or 2 banks. Banked money is safe when you die.", "Players say you also lose your guns when you get arrested."],
      },
    },
    {
      nama: t("Asuransi senjata", "Insuring your guns"),
      id: "Asuransi mengembalikan gear yang kamu lindungi setelah mati. Perlindungan pertama gratis.",
      en: "Insurance gives covered gear back after you die. Your first cover is free.",
      langkah: {
        id: ["Pergi ke bank dan bicara dengan Insurance Guy, yang bertanda Insurance di map.", "Pilih barang yang mau dilindungi, lalu bayar.", "Kalau mati, kembali ke dia untuk mengambil gear-mu."],
        en: ["Go to the bank and talk to the Insurance Guy, marked Insurance on your map.", "Pick the items to cover, then pay.", "If you die, go back to him to claim your gear."],
      },
      butir: {
        id: ["Gear mythic dan barang dari kit tidak bisa diasuransikan.", "Tingkat asuransi menentukan total nilai barang yang bisa dilindungi. Gold butuh level 18, Platinum level 32.", "Dengan Platinum kamu langsung respawn bersama gear yang dilindungi."],
        en: ["Mythic gear and kit items cannot be covered.", "Your tier sets the total value you can cover. Gold needs level 18, Platinum level 32.", "With Platinum you respawn with your covered gear right away."],
      },
    },
  ],
};
