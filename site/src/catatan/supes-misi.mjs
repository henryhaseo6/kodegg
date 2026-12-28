// Halaman "Misi & Heist" di panduan SUPES. Bahan: kartu Missions, Events, Servers and PvP di Trello resminya (file ekspor dari pemilik situs, diubah
// 24 dan 25 Des 2026), patch #updates sampai 27 Des 2026, #sub-announcements 28 Des, dan kartu misi di screenshot pemain dari #questions (25 sampai 27 Des). Angka cash dan XP
// = bayaran dasar di Trello. XP Raid Sub-Level 4 dari layar: 9,000 di kartu 2x dan 12,150 di kartu 2.7x = 4,500, sedangkan Trello menulis 2,250.
// Hadiah Vigil Express dari layar (cash dan XP-nya tepat 1.1x kartu Trello). Harga token dalam Robux tidak ditulis. Tak ada yang diuji di game.
import { g, t } from "./supes-gambar.mjs";

export const misi = {
  judul: t("Semua misi dan heist SUPES", "Every SUPES mission and heist"),
  ket: t(
    "Bayaran, drop, dan yang perlu dibawa. Angkanya bayaran dasar dari Trello resmi, 24 Desember 2026, ditambah patch dan layar game sampai 27 Desember.",
    "Pay, drops and what to bring. The numbers are the base pay from the official Trello, 24 December 2026, plus patches and game screens up to 27 December.",
  ),
  baris: [
    {
      nama: t("Cara mengambil misi", "How to take a mission"),
      id: "Semua misi ada di satu menu, lengkap dengan langkah dan drop-nya.",
      en: "All missions sit in one menu, with their steps and drops.",
      langkah: {
        id: ["Tekan N, lalu buka tab Missions.", "Klik satu misi untuk melihat langkah dan drop-nya.", "Tekan Take mission."],
        en: ["Press N and open the Missions tab.", "Click a mission to see its steps and what it can drop.", "Press Take mission."],
      },
      foto: [g("mission-cards", "Dua kartu misi dengan jedanya. Di layar ini bayarannya 2 kali lipat", "Two mission cards with their wait. This screen shows 2 times the base pay", true)],
    },
    {
      nama: t("Kenapa bayaranmu berbeda", "Why your pay is different"),
      id: "Angka di halaman ini adalah bayaran dasar. Di layar pemain, bayarannya terlihat 1.1, 2, sampai 2.7 kali lipat.",
      en: "The numbers on this page are the base pay. On players' screens we saw 1.1, 2 and up to 2.7 times as much.",
      butir: {
        id: ["Pro Server membayar misi dan bounty lebih besar.", "Main bareng teman atau anggota crew memberi tambahan 15% cash dan XP.", "Prestige menaikkan cash dan XP. Prestige I memberi 1.05x, dan heist membayar 10% lebih besar.", "Beberapa gamepass juga menaikkannya.", "Menurut pemain, private server hanya memberi sekitar setengah cash dan XP.", "XP misi ada batasnya. Sejak 27 Desember kartu misi menampilkan XP dan Gems yang masih bisa kamu dapat."],
        en: ["Pro Servers pay more for missions and bounties.", "Playing with a friend or crewmate adds 15% cash and XP.", "Prestige raises cash and XP. Prestige I gives 1.05x, and heists pay 10% more.", "Some gamepasses raise it too.", "Players say private servers give only about half the cash and XP.", "Mission XP has a limit. Since 27 December mission cards show the exact XP and Gems you can still earn."],
      },
    },
    {
      nama: t("Level dan PvP sebelum heist", "Levels and PvP before a heist"),
      id: "Semua heist terbuka di level 10, dan Fight a supe di level 15.",
      en: "All heists open at level 10, and Fight a supe at level 15.",
      butir: {
        id: ["Pemain yang levelnya belum cukup boleh ikut heist dan menyimpan loot yang diambilnya, tapi tidak mendapat hadiah misinya.", "Heist menyalakan PvP, juga di bawah level 8.", "Sejak 27 Desember mengambil loot misi juga menyalakan PvP, dan loot tidak bisa diambil selama spawn protection aktif.", "Jangan menahan mission case atau membawanya terbang menjauh. Drop timer akan berjalan, lalu anggota crew boleh mengambilnya."],
        en: ["Players below the level can join a heist and keep what they grab, but they do not get the mission reward.", "A heist turns PvP on, even below level 8.", "Since 27 December picking up mission loot also turns PvP on, and you cannot grab loot while spawn protection is active.", "Do not stall with a mission case or fly off with it. A drop timer starts, and crewmates may then take it."],
      },
    },
    {
      nama: t("Courier van", "Courier van"),
      id: "$1,750 dan 750 XP. Hentikan van-nya, ambil case, lalu antar.",
      en: "$1,750 and 750 XP. Stop the van, grab the case and drop it off.",
      butir: {
        id: ["Tembak 2 gembok di belakang van untuk membukanya.", "Peluang 1 banding 3 untuk mendapat rare blueprint."],
        en: ["Shoot the 2 locks off the back of the van to open it.", "You have a 1 in 3 chance of a rare blueprint."],
      },
    },
    {
      nama: t("Salary (Oil Rig)", "Salary (Oil Rig)"),
      id: "$7,500, 2,800 XP, dan 3 Gems. Heist ini juga membuka Tycoon.",
      en: "$7,500, 2,800 XP and 3 Gems. This heist also opens Tycoon.",
      langkah: {
        id: ["Bawa lockpick, lalu pergi ke Oil Rig.", "Matikan listriknya.", "Cari kode brankas.", "Bawa payroll case ke yacht."],
        en: ["Bring a lockpick and get to the Oil Rig.", "Cut the power.", "Find the safe code.", "Take the payroll case to the yacht."],
      },
      butir: {
        id: ["Drop: neural chip, titanium alloy, dan peluang 1 banding 4 untuk epic blueprint.", "Brankas asli di Oil Rig butuh Pro Lockpick atau yang lebih baik."],
        en: ["Drops: a neural chip, titanium alloy and a 1 in 4 chance of an epic blueprint.", "The real safes on the Oil Rig need a Pro Lockpick or better."],
      },
    },
    {
      nama: t("Tycoon", "Tycoon"),
      id: "$37,500, 6,000 XP, dan 5 Gems, bayaran heist terbesar. Baru terbuka setelah Salary.",
      en: "$37,500, 6,000 XP and 5 Gems, the highest heist pay. It only opens after Salary.",
      langkah: {
        id: ["Ledakkan vault dan ambil emasnya.", "Kalahkan the Broker.", "Jual emasnya di Backyard."],
        en: ["Blow the vault and take the gold.", "Kill the Broker.", "Sell the gold at the Backyard."],
      },
      butir: {
        id: ["Drop: 2 neural chip, titanium alloy, power cell yang sudah terisi, dan peluang 1 banding 5 untuk legendary blueprint.", "Menurut pemain, tas yang dijatuhkan bosnya bisa berisi minigun, hellfire round, atau V-1 Catalyst."],
        en: ["Drops: 2 neural chips, titanium alloy, a charged power cell and a 1 in 5 chance of a legendary blueprint.", "Players say the bag the boss drops can hold a minigun, hellfire rounds or a V-1 Catalyst."],
      },
    },
    {
      nama: t("Bank heist", "Bank heist"),
      id: "$25,000, 5,000 XP, dan 2 Gems. Misi pengintaiannya cukup sekali, lalu heist ini terbuka seterusnya.",
      en: "$25,000, 5,000 XP and 2 Gems. You do the scouting mission once, then the heist stays open.",
      butir: {
        id: ["Bawa mobil untuk kabur, C4, tas, dan lockpick.", "Tanpa C4, The Patriot bisa melelehkan engsel pintu vault dengan laser eyes. Bomb Site bisa merobek pintunya.", "Drop: neural chip, graft weave, peluang 8% untuk Neutraliser round kit, dan 1 banding 4 untuk epic blueprint."],
        en: ["Bring a getaway car, C4, a bag and a lockpick.", "Without C4, The Patriot can melt the hinges of the vault door with his laser eyes. Bomb Site can rip the door open.", "Drops: a neural chip, graft weave, an 8% chance of a Neutraliser round kit and a 1 in 4 chance of an epic blueprint."],
      },
    },
    {
      nama: t("Vigil Express", "Vigil Express"),
      id: "$11,000 dan 3,250 XP. Rampok kereta lapis baja yang dijaga helikopter, atau buat keretanya keluar rel.",
      en: "$11,000 and 3,250 XP. Rob an armoured train guarded by helicopters, or derail it.",
      butir: {
        id: ["Bisa diambil lagi tiap 30 menit sejak 27 Desember.", "Spider level maksimal bisa menghentikan keretanya kalau tim butuh waktu lebih.", "Hadiah di layar seorang pemain: 3 Gems, 1 sampai 2 Pure V sample, 2 sampai 3 titanium alloy, 1 sampai 2 neural chip, dan peluang 1 banding 4 untuk epic blueprint.", "Heist ini juga bisa memberi V-1 Catalyst. Peluangnya sekitar 3% dan naik dengan prestige."],
        en: ["You can take it again every 30 minutes since 27 December.", "A max level Spider can stop the train if the team needs more time.", "Rewards on one player's screen: 3 Gems, 1 to 2 Pure V samples, 2 to 3 titanium alloy, 1 to 2 neural chips and a 1 in 4 chance of an epic blueprint.", "It can also give a V-1 Catalyst. The chance is about 3% and rises with prestige."],
      },
    },
    {
      nama: t("Raid Sub-Level 4", "Raid Sub-Level 4"),
      id: "$7,000 dan 4,500 XP. Serbu markas rahasia di dalam sewers.",
      en: "$7,000 and 4,500 XP. Raid a secret site in the sewers.",
      butir: {
        id: ["Trello masih menulis 2,250 XP. Angka 4,500 kami hitung dari dua layar pemain, 25 dan 27 Desember.", "Peluang V-1 Catalyst sekitar 2.5%.", "Bomb Site bisa merobek pintu ledaknya."],
        en: ["The Trello still says 2,250 XP. We worked out 4,500 from two players' screens, 25 and 27 December.", "The chance of a V-1 Catalyst is about 2.5%.", "Bomb Site can rip open the blast door."],
      },
    },
    {
      nama: t("Misi serum", "Serum missions"),
      kelas: "serum-prestige",
      id: "Tiga misi ini adalah sumber utama bahan Serum V. Semuanya memberi 4 sampai 8 med supplies.",
      en: "These three missions are the main source of Serum V materials. All of them give 4 to 8 med supplies.",
      butir: {
        id: ["Rob a serum van: $1,250 dan 1,000 XP. 2 sampai 3 V vial, 27% Stabilizer, 13.5% Pure V sample.", "Fight a supe: $1,375 dan 1,225 XP. 2 sampai 3 V vial, 1 Stabilizer, 50% Pure V sample.", "Raid a serum lab: $1,500 dan 1,450 XP. 2 sampai 4 V vial, 1 Stabilizer, 1 Pure V sample, 2.5% V-1 Catalyst."],
        en: ["Rob a serum van: $1,250 and 1,000 XP. 2 to 3 V vials, 27% Stabilizer, 13.5% Pure V sample.", "Fight a supe: $1,375 and 1,225 XP. 2 to 3 V vials, 1 Stabilizer, 50% Pure V sample.", "Raid a serum lab: $1,500 and 1,450 XP. 2 to 4 V vials, 1 Stabilizer, 1 Pure V sample, 2.5% V-1 Catalyst."],
      },
    },
    {
      nama: t("Rival crews", "Rival crews"),
      id: "Misi melawan crew lawan. Beberapa di antaranya juga memberi bahan Cyberware.",
      en: "Missions against rival crews. Some of them also give Cyberware materials.",
      butir: {
        id: ["Kill a boss: $3,750 dan 1,300 XP, 1 banding 4 untuk epic blueprint.", "Compound raid: $2,750 dan 650 XP. Dead power cell, graft weave, 1 banding 3 untuk rare blueprint.", "Rob a safe house: $2,500 dan 650 XP. Graft weave, 50% neural chip, 1 banding 3 untuk rare blueprint.", "Wreck cars: $2,000 dan 650 XP.", "Kill a snitch: $1,500 dan 550 XP."],
        en: ["Kill a boss: $3,750 and 1,300 XP, 1 in 4 for an epic blueprint.", "Compound raid: $2,750 and 650 XP. Dead power cell, graft weave, 1 in 3 for a rare blueprint.", "Rob a safe house: $2,500 and 650 XP. Graft weave, 50% neural chip, 1 in 3 for a rare blueprint.", "Wreck cars: $2,000 and 650 XP.", "Kill a snitch: $1,500 and 550 XP."],
      },
    },
    {
      nama: t("Street jobs dan side missions", "Street jobs and side missions"),
      id: "Tugas kecil di jalanan.",
      en: "Small tasks around the streets.",
      butir: {
        id: ["Gun delivery: $2,000 dan 750 XP. Rare crate, 1 banding 3 untuk rare blueprint.", "Stocked site: $1,500 dan 400 XP. Kalahkan penjaga, lalu buka stash crate.", "Steal a car: $600 dan 275 XP. Butuh lockpick, memberi dead power cell dan servo motor.", "Package delivery: $600 dan 200 XP. Hanya boleh jalan kaki.", "Collect a debt: $475 dan 275 XP.", "Craft a lockpick: $225 dan 50 XP.", "Search this bin: $175 dan 50 XP."],
        en: ["Gun delivery: $2,000 and 750 XP. Rare crate, 1 in 3 for a rare blueprint.", "Stocked site: $1,500 and 400 XP. Kill the guards, then open the stash crates.", "Steal a car: $600 and 275 XP. Needs a lockpick, gives a dead power cell and servo motors.", "Package delivery: $600 and 200 XP. On foot only.", "Collect a debt: $475 and 275 XP.", "Craft a lockpick: $225 and 50 XP.", "Search this bin: $175 and 50 XP."],
      },
    },
    {
      nama: t("Balapan", "Racing"),
      id: "Power-mu mati selama balapan, jadi yang menentukan cuma mobil dan cara menyetirmu.",
      en: "Your powers are off during a race, so only your car and your driving count.",
      butir: {
        id: ["GET OUT: $2,750 dan 750 XP.", "O block: $2,250 dan 650 XP. Khusus mobil drift, misalnya Magpie.", "Running in the 90s: $1,000 dan 325 XP. Khusus mobil drift, misalnya Magpie.", "Street race: $750 dan 350 XP.", "Time trial: $500 dan 150 XP."],
        en: ["GET OUT: $2,750 and 750 XP.", "O block: $2,250 and 650 XP. Drift cars only, such as the Magpie.", "Running in the 90s: $1,000 and 325 XP. Drift cars only, such as the Magpie.", "Street race: $750 and 350 XP.", "Time trial: $500 and 150 XP."],
      },
    },
    {
      nama: t("Laut dan udara", "Sea and air"),
      id: "Tiga misi dengan kapal dan helikopter.",
      en: "Three missions with boats and helicopters.",
      butir: {
        id: ["Rob the smugglers: $3,900, 1,500 XP, dan 2 Gems. Neural chip, servo motor, 1 banding 4 untuk epic blueprint.", "Helicopter delivery: $2,500, 1,350 XP, dan Gems. Terbangkan 3 paket keliling pulau.", "Salvage a shipwreck: $750 dan 250 XP. Dead power cell dan coolant."],
        en: ["Rob the smugglers: $3,900, 1,500 XP and 2 Gems. Neural chip, servo motors, 1 in 4 for an epic blueprint.", "Helicopter delivery: $2,500, 1,350 XP and Gems. Fly 3 packages around the island.", "Salvage a shipwreck: $750 and 250 XP. Dead power cell and coolant."],
      },
    },
    {
      nama: t("World event", "World events"),
      kelas: "anti-supe",
      id: "Event kota mulai sendiri, dan bayarannya bisa lebih besar daripada heist. Pro Server mendapat event 25% lebih sering.",
      en: "City events start on their own, and they can pay more than a heist. Pro Servers get 25% more of them.",
      butir: {
        id: ["Supermax Breakout, mengawal: antar tahanan ke helipad Oil Rig. $62,500, 12,500 XP, 25 Gems, dan bahan serum.", "Supermax Breakout, memburu: $25,000, 6,000 XP, 10 Gems, dan bahan serum.", "Supe Raid: hentikan supe yang menyerang kota. $37,500, 9,000 XP, 15 Gems, dan bahan serum."],
        en: ["Supermax Breakout, escort: get the prisoner to the Oil Rig helipad. $62,500, 12,500 XP, 25 Gems and serum materials.", "Supermax Breakout, hunter: $25,000, 6,000 XP, 10 Gems and serum materials.", "Supe Raid: stop the supes raiding the city. $37,500, 9,000 XP, 15 Gems and serum materials."],
      },
    },
  ],
};
