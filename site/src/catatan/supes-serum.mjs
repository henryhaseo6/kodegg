// Halaman "Serum V & Prestige" di panduan SUPES. Bahan: Trello resminya (file ekspor dari pemilik situs, terakhir diubah 25 Des 2026
// 01.09 UTC), layar game di screenshot pemain, dan jawaban pemain di #questions, 24 sampai 27 Des 2026.
// Trello menulis 3 affinity roll sejak prestige II; beberapa pemain melapor cuma dapat 1, jadi keduanya ditulis.
// Skin prestige IV dan peluang V-1 di Vigil Express dan Sub-Level 4 tidak ada di Trello: dari layar game dan obrolan pemain, 26 dan 27 Des.
import { g, t } from "./supes-gambar.mjs";

export const serum = {
  judul: t("Panduan Serum V, prestige, dan affinity", "Serum V, prestige and affinity guide"),
  ket: t(
    "Peluang tiap power, resep serum, cara aman ke level 5, dan isi tiap prestige. Dari Trello resmi dan layar game, 24 sampai 27 Desember 2026.",
    "The odds of every power, serum recipes, the safe way to level 5 and what each prestige gives. From the official Trello and game screens, 24 to 27 December 2026.",
  ),
  baris: [
    {
      nama: t("Peluang power dari Serum V", "Serum V power odds"),
      id: "Berlaku kalau kamu belum punya power. Tiga legendary digabung cuma 4.8%.",
      en: "These apply when you have no power yet. The three legendaries together make up only 4.8%.",
      butir: {
        id: [
          "Legendary: Soldier Man 2%, Bomb Site 1.6%, The Patriot 1.2%.",
          "Telekinesis dan Storm masing-masing 5%, Spider 12%, The Train 25%.",
          "Jumper 27.5% dan Transparent 20.7%.",
        ],
        en: [
          "Legendary: Soldier Man 2%, Bomb Site 1.6%, The Patriot 1.2%.",
          "Telekinesis and Storm 5% each, Spider 12%, The Train 25%.",
          "Jumper 27.5% and Transparent 20.7%.",
        ],
      },
      foto: [g("odds-serum-v", "Layar peluang Serum V sesudah update 24 Desember", "The Serum V odds screen after the 24 December update")],
    },
    {
      nama: t("Peluang power dari Serum V-1", "Serum V-1 power odds"),
      id: "Kalau kamu belum punya power, V-1 selalu memberi legendary. Kalau sudah punya, V-1 cuma menaikkan power itu ke level 5. Pakai Rokakaka dulu kalau mau mengundi yang baru.",
      en: "Without a power, V-1 always gives a legendary. If you already have one, V-1 only boosts that power to level 5. Use a Rokakaka first if you want a new roll.",
      butir: {
        id: ["Soldier Man 40%.", "Bomb Site dan The Patriot masing-masing 30%."],
        en: ["Soldier Man 40%.", "Bomb Site and The Patriot 30% each."],
      },
      foto: [g("odds-v1", "Layar peluang Serum V-1: tiga legendary", "The Serum V-1 odds screen: three legendaries")],
    },
    {
      nama: t("Jaminan legendary di 50 roll", "Guaranteed legendary at 50 rolls"),
      id: "Setelah 50 roll power tanpa legendary, Serum V memberimu satu: Soldier Man 41.7%, Bomb Site 33.3%, atau The Patriot 25%. Hitunganmu terlihat di bagian bawah layar peluang Serum V.",
      en: "After 50 power rolls without a legendary, Serum V gives you one: Soldier Man 41.7%, Bomb Site 33.3% or The Patriot 25%. Your count shows at the bottom of the Serum V odds screen.",
    },
    {
      nama: t("Cara mendapat Serum V", "How to get Serum V"),
      id: "Tembak jatuh pesawatnya, kerjakan misi serum, atau buat sendiri.",
      en: "Shoot down the plane, run serum missions, or craft your own.",
      butir: {
        id: [
          "Pesawat Serum V lewat tiap 22 sampai 45 menit dan menjatuhkan crate kalau ditembak.",
          "Raid a serum lab memberi 1 Pure V sample, 1 Stabilizer, dan 2 sampai 4 V vial tiap kali selesai.",
          "Fight a supe memberi 1 Stabilizer, 2 sampai 3 V vial, dan peluang 50% untuk Pure V sample.",
          "Login hari ke-7 memberi Serum V case.",
        ],
        en: [
          "The Serum V plane passes every 22 to 45 minutes and drops a crate when shot down.",
          "Raid a serum lab gives 1 Pure V sample, 1 Stabilizer and 2 to 4 V vials each time.",
          "Fight a supe gives 1 Stabilizer, 2 to 3 V vials and a 50% chance of a Pure V sample.",
          "The day 7 login reward is a Serum V case.",
        ],
      },
    },
    {
      nama: t("Resep semua serum", "Every serum recipe"),
      id: "Bicara dengan dealer di gun store, lalu pilih Craft at the bench.",
      en: "Talk to the dealer in a gun store, then pick Craft at the bench.",
      butir: {
        id: [
          "Serum V: 2 Pure V sample, 2 Stabilizer, 4 V vial, dan $10,000.",
          "Serum V-1: 1 V-1 Catalyst, 3 Pure V sample, 4 Stabilizer, dan $150,000.",
          "Temp V: 3 V vial, 4 Med supplies, dan $3,000.",
        ],
        en: [
          "Serum V: 2 Pure V samples, 2 Stabilizers, 4 V vials and $10,000.",
          "Serum V-1: 1 V-1 Catalyst, 3 Pure V samples, 4 Stabilizers and $150,000.",
          "Temp V: 3 V vials, 4 Med supplies and $3,000.",
        ],
      },
    },
    {
      nama: t("Cara mendapat V-1 Catalyst", "How to get a V-1 Catalyst"),
      id: "Ini bahan paling langka untuk V-1. Peluangnya kecil, jadi pilih misi yang bisa diulang.",
      en: "This is the rarest V-1 ingredient. The odds are low, so pick missions you can repeat.",
      butir: {
        id: [
          "Raid a serum lab: 2.5% tiap kali.",
          "Vigil Express sekitar 3% dan Raid Sub-Level 4 sekitar 2.5%, dari layar misi dan laporan pemain pada 26 dan 27 Desember.",
          "Bisa juga keluar dari Oil Rig, guarded crate, safe, dan evidence locker.",
          "Selama event Natal, kado Santa memberi peluang 0.06%, atau 0.3% dari kado emas.",
          "Prestige menaikkan peluang V-1 dari misi. Catalyst juga bisa didapat lewat trade.",
        ],
        en: [
          "Raid a serum lab: 2.5% each time.",
          "Vigil Express about 3% and Raid Sub-Level 4 about 2.5%, from the mission screen and player reports on 26 and 27 December.",
          "It can also come from the Oil Rig, guarded crates, safes and evidence lockers.",
          "During the Christmas event Santa's presents have a 0.06% chance, or 0.3% from golden ones.",
          "Prestige raises your V-1 odds on missions. You can also trade for a Catalyst.",
        ],
      },
    },
    {
      nama: t("Naik ke level 5 tanpa mati", "Reaching level 5 without dying"),
      id: "Power pertamamu langsung mulai di level 5. Sesudah itu, Serum V memberi power level 2 dan V-1 memberi legendary level 4.",
      en: "Your first power starts right at level 5. After that, Serum V gives a level 2 power and V-1 a legendary at level 4.",
      butir: {
        id: [
          "Satu Serum V menambah 1 level.",
          "Di level 4, Serum V bertuliskan 50% Boost, 50% Death: naik ke level 5 atau mati. Kata pemain, kalau mati power-mu turun ke level 3.",
          "V-1 menaikkan power yang sudah kamu punya ke level 5 tanpa risiko.",
        ],
        en: [
          "One Serum V adds 1 level.",
          "At level 4 a Serum V says 50% Boost, 50% Death: you reach level 5 or you die. Players say dying this way drops the power to level 3.",
          "V-1 takes the power you already have to level 5 with no risk.",
        ],
      },
    },
    {
      nama: t("Berapa kali mati sampai power hilang", "How many deaths until you lose a power"),
      id: "Mati di tangan pemain lain menurunkan level power-mu. Di level 0, power-mu hilang.",
      en: "Dying to other players lowers your power level. At level 0 your power is gone.",
      butir: {
        id: [
          "Common: 3 kali mati untuk turun 1 level.",
          "Rare dan epic: 2 kali mati untuk turun 1 level.",
          "Legendary, atau power apa pun di level 5: 1 kali mati langsung turun 1 level.",
          "Dibunuh pemain yang sama berturut-turut tidak menurunkan level lagi. Mati karena NPC di server biasa juga tidak.",
          "Radiation blast Soldier Man yang terisi penuh juga mengambil 1 level.",
        ],
        en: [
          "Common: 3 deaths to drop 1 level.",
          "Rare and epic: 2 deaths to drop 1 level.",
          "Legendary, or any power at level 5: 1 death drops 1 level.",
          "Being killed by the same player several times in a row does not cost more levels. Neither do NPC deaths on standard servers.",
          "Soldier Man's fully charged Radiation blast also takes 1 level.",
        ],
      },
    },
    {
      nama: t("Mengembalikan power yang hilang", "Getting a lost power back"),
      id: "V Incubator mencoba mengembalikan power dari nyawa terakhirmu. Pakai sebelum menyuntik serum lain, karena tidak bisa dipakai saat kamu punya power.",
      en: "A V Incubator tries to bring back the power from your last life. Use it before any other serum, because it does not work while you have a power.",
      butir: {
        id: [
          "Purity-nya acak dari 30% sampai 100%, dan angka itu adalah peluang berhasilnya.",
          "Dibuat di menu Craft milik Rare Dealer: 2 V vial, 3 Med supplies, dan $20,000.",
          "Boleh di-trade, jadi purity tinggi bisa dicari dari pemain lain.",
        ],
        en: [
          "Its purity is random, from 30% to 100%, and that number is your chance of success.",
          "Made in the Rare Dealer's Craft tab: 2 V vials, 3 Med supplies and $20,000.",
          "It can be traded, so you can look for a high purity from other players.",
        ],
      },
      foto: [g("v-incubator", "Dua V Incubator dengan purity 86% dan 46%", "Two V Incubators with 86% and 46% purity")],
    },
    {
      nama: t("Mengganti power dengan Rokakaka", "Changing your power with a Rokakaka"),
      id: "Rokakaka menghapus power-mu supaya Serum V bisa mengundi yang baru. Power lamamu hilang, jadi pastikan dulu. Maksimal bawa 10.",
      en: "A Rokakaka clears your power so a Serum V can roll a new one. You lose the old power, so be sure first. You can carry up to 10.",
      butir: {
        id: ["Ada di safe, crate, dan Oil Rig, kadang juga di gun store.", "Beberapa kode memberinya gratis. Kalau tasmu sudah penuh Rokakaka, kode memberi uang sebagai gantinya."],
        en: ["Found in safes, crates and on the Oil Rig, and sometimes in gun stores.", "Several codes give it for free. If you have no room for more, the code pays cash instead."],
      },
    },
    {
      nama: t("Syarat dan tempat prestige", "Prestige requirements and place"),
      id: "Temui Dezer di Downtown, dekat bank. Ikon Prestige menandainya di map. Biayanya $200,000 setiap kali.",
      en: "Find Dezer Downtown, near the bank. The Prestige icon marks him on the map. It costs $200,000 every time.",
      butir: {
        id: ["Prestige I di level 70, II di level 75, dan III di level 80.", "Prestige IV dan V sama-sama di level 85."],
        en: ["Prestige I at level 70, II at level 75 and III at level 80.", "Prestige IV and V are both at level 85."],
      },
      foto: [g("dezer", "Dezer bersandar di tembok gedung dekat bank", "Dezer leaning against a wall near the bank")],
    },
    {
      nama: t("Yang tetap dan yang hilang saat prestige", "What you keep and lose when you prestige"),
      id: "Kamu kembali ke level 0. Uang, senjata, mobil, dan unlock-mu tetap ada.",
      en: "You go back to level 0. Your cash, guns, cars and unlocks stay.",
      butir: {
        id: [
          "Power-mu juga tetap ada, tapi terasa lebih lemah sampai levelmu naik lagi.",
          "Pemain yang sudah prestige bilang bar power dan mastery mereka tidak berkurang.",
        ],
        en: [
          "Your power stays too, but it feels weaker until you level up again.",
          "Players who prestiged say their power bar and mastery did not drop.",
        ],
      },
    },
    {
      nama: t("Hadiah tiap prestige", "Rewards for each prestige"),
      id: "Setiap prestige memberi 50 Gems, affinity roll, dan bonus permanen:",
      en: "Every prestige gives 50 Gems, affinity rolls and permanent bonuses:",
      butir: {
        id: [
          "I: 1.05x cash dan XP, heist +10%, peluang V-1 dari misi +10%, skin Greenback.",
          "II: 1.10x cash dan XP, heist +20%, peluang V-1 +20%, skin Sterling.",
          "III: 1.14x cash dan XP, heist +30%, peluang V-1 +30%, skin Six Figures.",
          "IV: 1.18x cash dan XP, heist +40%, peluang V-1 +40%, skin Rose Dial.",
          "V: 1.22x cash dan XP, heist +50%, peluang V-1 +50%, skin Platinum Cut.",
          "Bonus V-1 mengalikan peluang aslinya. Di prestige III, peluang 2.5% menjadi 3.25%.",
          "Sesudah V bonusnya masih naik sampai 1.35x di prestige X, yang juga memberi skin 24 Karat.",
        ],
        en: [
          "I: 1.05x cash and XP, heists +10%, V-1 odds on missions +10%, the Greenback skin.",
          "II: 1.10x cash and XP, heists +20%, V-1 odds +20%, the Sterling skin.",
          "III: 1.14x cash and XP, heists +30%, V-1 odds +30%, the Six Figures skin.",
          "IV: 1.18x cash and XP, heists +40%, V-1 odds +40%, the Rose Dial skin.",
          "V: 1.22x cash and XP, heists +50%, V-1 odds +50%, the Platinum Cut skin.",
          "The V-1 bonus multiplies the normal odds. At prestige III, a 2.5% chance becomes 3.25%.",
          "After V the bonus keeps growing, up to 1.35x at prestige X, which also gives the 24 Karat skin.",
        ],
      },
      foto: [g("prestige-skins", "Enam skin prestige. Rose Dial, Platinum Cut, dan 24 Karat di sini masih terkunci", "The six prestige skins. Rose Dial, Platinum Cut and 24 Karat are still locked here", true)],
    },
    {
      nama: t("Affinity: menaikkan peluang power tertentu", "Affinity: better odds for certain powers"),
      id: "Satu roll memilih satu legendary, satu epic, dan satu common, lalu menaikkan peluang ketiganya. Bonusnya mengalikan peluang asli, bukan menambahnya.",
      en: "One roll picks one legendary, one epic and one common, then raises the odds of all three. The bonus multiplies the normal odds instead of adding to them.",
      butir: {
        id: [
          "Contoh: The Patriot +22% naik dari 1.2% ke 1.5% di Serum V, dan dari 30% ke 37% di V-1.",
          "Di V-1 cuma bonus legendary yang berlaku, dan di situ kenaikannya paling besar.",
          "Prestige I memberi 2 roll. Trello menulis 3 roll untuk prestige sesudahnya, tapi beberapa pemain melapor cuma dapat 1 di prestige II.",
          "Kalau roll baru lebih jelek, kamu boleh menyimpan yang lama.",
        ],
        en: [
          "Example: The Patriot +22% goes from 1.2% to 1.5% in Serum V, and from 30% to 37% in V-1.",
          "In V-1 only the legendary bonus counts, and that is where it adds the most.",
          "Prestige I gives 2 rolls. The Trello says 3 rolls for each later prestige, but some players report getting only 1 at prestige II.",
          "If a new roll is worse, you can keep the old one.",
        ],
      },
      foto: [
        g("affinity", "Contoh roll: The Patriot +14%, The Train +6%, Jumper +6%", "An example roll: The Patriot +14%, The Train +6%, Jumper +6%"),
        g("affinity-42", "Roll yang bagus: Bomb Site +42%, menjadi 2.3% di Serum V dan 43% di V-1", "A great roll: Bomb Site +42%, making it 2.3% in Serum V and 43% in V-1", true),
      ],
    },
    {
      nama: t("Genetics lab dan jurus tambahan", "The genetics lab and extra moves"),
      id: "Lab-nya ada di selokan, di dalam Shrine's Palace. Masuk ke ruangan kiri dan pakai komputernya. Kamu boleh masuk dengan power, tapi jangan bertarung di dalam, karena penjaga akan menyerang.",
      en: "The lab is in the sewers, inside Shrine's Palace. Go into the room on the left and use the computer. You may enter with a power, but do not fight inside or the guards attack you.",
      butir: {
        id: [
          "Uproot untuk The Patriot, Super jump untuk Soldier Man, dan Upheaval untuk Telekinesis.",
          "Ketiganya butuh prestige 1 dan mastery rank 4. Tekan Unlock, lalu pasang di tab Abilities.",
        ],
        en: [
          "Uproot for The Patriot, Super jump for Soldier Man and Upheaval for Telekinesis.",
          "All three need prestige 1 and mastery rank 4. Press Unlock, then equip it in the Abilities tab.",
        ],
      },
    },
  ],
};
