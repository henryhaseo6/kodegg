// Halaman "Cyberware" di panduan SUPES. Bahan: kartu Cyberware, Power Cells and Battery, Missions, dan Scrapyard di Trello resminya (file ekspor
// dari pemilik situs; kartu Cyberware terakhir diubah 25 Des 2026 00.28 UTC), patch #updates 24 sampai 27 Des 2026, dan jawaban pemain di
// #questions dan #general. Kartunya lebih tua daripada patch 25 dan 26 Des, yang tidak menulis angka, jadi tiap implan yang berubah diberi
// keterangan. Asal circuit board tidak ditulis di mana pun. Tak ada yang diuji di dalam game.
import { g, t } from "./supes-gambar.mjs";

const implan = (nama, id, en, butirId, butirEn) => ({ nama, id, en, butir: { id: butirId, en: butirEn } });

export const cyberware = {
  judul: t("Panduan Cyberware", "Cyberware guide"),
  ket: t(
    "Semua implan, bahan, dan harganya. Angkanya dari Trello resmi, 25 Desember 2026. Patch sesudahnya tidak menulis angka baru, jadi perubahannya kami tulis per implan.",
    "Every implant with its materials and price. The numbers come from the official Trello, 25 December 2026. Later patches gave no new numbers, so we note the changes for each implant.",
  ),
  baris: [
    {
      nama: t("Siapa yang bisa memakai Cyberware", "Who can use Cyberware"),
      id: "Cyberware dibuat untuk pemain tanpa power. Satu-satunya pengecualian adalah Speedster Heart, yang khusus untuk The Train.",
      en: "Cyberware is made for players without a power. The only exception is the Speedster Heart, which is just for The Train.",
      butir: {
        id: [
          "Ada 6 slot: Head, Arms, Heart, Skin, Legs, dan Spine. Tiap slot muat satu implan.",
          "Jadi kamu harus memilih antara Arm Cannon dan Gorilla Arms, dan antara kedua heart.",
          "Implan punya tingkat Mk I sampai Mk V. Mk V yang terkuat.",
        ],
        en: [
          "There are 6 slots: Head, Arms, Heart, Skin, Legs and Spine. Each slot holds one implant.",
          "So you have to choose between the Arm Cannon and Gorilla Arms, and between the two hearts.",
          "Implants go from Mk I to Mk V. Mk V is the strongest.",
        ],
      },
    },
    {
      nama: t("Cara memasang implan pertama", "How to install your first implant"),
      id: "Lab-nya bernama Shrine's Palace, di selokan di bawah Downtown. Pasang penanda ke ikon Cyberware di map, lalu turun lewat terowongan.",
      en: "The lab is called Shrine's Palace, in the sewers below Downtown. Set a waypoint to the Cyberware icon on your map, then go down through the tunnels.",
      langkah: {
        id: [
          "Bicara dengan Sarah dan pilih implan.",
          "Tekan Make. Uang dan bahannya langsung terpakai.",
          "Duduk di kursi pemasangan, lalu tekan Install.",
          "Pakai tombolnya: Q untuk Sandevistan, Y untuk Supe Jammer, dan tahan V lalu lepas untuk Arm Cannon.",
        ],
        en: [
          "Talk to Sarah and choose an implant.",
          "Press Make. This uses up the cash and materials.",
          "Sit in the fitting chair, then press Install.",
          "Use its key: Q for the Sandevistan, Y for the Supe Jammer, and hold V then let go for the Arm Cannon.",
        ],
      },
      butir: {
        id: ["Pemain dengan power boleh masuk ke lab.", "Kalau kamu memulai perkelahian di dalam, penjaganya menyerangmu."],
        en: ["Players with a power may enter the lab.", "If you start a fight inside, security attacks you."],
      },
      foto: [g("cyberware-marker", "Ikon Cyberware di map", "The Cyberware icon on the map")],
    },
    {
      nama: t("Mengisi power cell", "Charging a power cell"),
      id: "Hampir semua implan butuh charged power cell. Hanya Leg Braces yang tidak.",
      en: "Almost every implant needs a charged power cell. Only the Leg Braces do not.",
      langkah: {
        id: [
          "Cari dead power cell di mobil rongsokan, bengkel, atau kargo. Tab Craft di kantor Scrapyard menjualnya, dan misi Steal a car, Compound raid, serta Salvage a shipwreck memberinya.",
          "Bawa ke Power Box, yang ditandai di map. Ada satu di dalam lab.",
          "Tekan saat garisnya berada di zona hijau. Kalau meleset, breaker-nya meledak.",
        ],
        en: [
          "Find a dead power cell in wrecks, workshops or cargo. The Craft tab at the Scrapyard office sells them, and the Steal a car, Compound raid and Salvage a shipwreck missions give them.",
          "Take it to a Power Box, marked on your map. There is one inside the lab.",
          "Press when the line is in the green zone. If you miss, the breaker blows.",
        ],
      },
    },
    {
      nama: t("Tempat mencari bahan lain", "Where to find the other parts"),
      id: "Yang paling sering ditanyakan pemain adalah neural chip, titanium alloy, dan servo motor.",
      en: "Players ask most about neural chips, titanium alloy and servo motors.",
      butir: {
        id: [
          "Neural chip: heist Salary, Bank heist, dan Tycoon, serta misi Rob the smugglers. Rob a safe house memberi peluang 50%.",
          "Titanium alloy: heist Salary dan Tycoon.",
          "Servo motor: misi Steal a car dan Rob the smugglers, atau geledah mobil rongsokan di Scrapyard.",
          "Copper wiring dan gun parts: mobil dan motor rongsokan di Scrapyard.",
          "Graft weave: Bank heist, Rob a safe house, dan Compound raid.",
          "Med supplies: semua misi serum selain Raid Sub-Level 4 memberi 4 sampai 8.",
          "Circuit board: Trello tidak menulis asalnya. Developer hanya bilang bagian cybernetics bisa muncul di loot, toko, dan misi.",
        ],
        en: [
          "Neural chip: the Salary, Bank heist and Tycoon heists, and the Rob the smugglers mission. Rob a safe house has a 50% chance.",
          "Titanium alloy: the Salary and Tycoon heists.",
          "Servo motor: the Steal a car and Rob the smugglers missions, or search the wrecks at the Scrapyard.",
          "Copper wiring and gun parts: wrecked cars and bikes at the Scrapyard.",
          "Graft weave: Bank heist, Rob a safe house and Compound raid.",
          "Med supplies: every serum mission except Raid Sub-Level 4 gives 4 to 8.",
          "Circuit board: the Trello does not say where it comes from. The developer only says cybernetics parts can show up in loot, shops and missions.",
        ],
      },
      foto: [g("heist-rewards", "Hadiah satu heist di prestige IV: 1 sampai 2 neural chip dan 2 sampai 3 titanium alloy", "One heist's rewards at prestige IV: 1 to 2 neural chips and 2 to 3 titanium alloy")],
    },
    implan(
      t("Sandevistan (Spine)", "Sandevistan (Spine)"),
      "Memperlambat waktu supaya kamu bisa menghindari peluru. Tekan Q untuk mulai dan Q lagi untuk berhenti.",
      "Slows time so you can outrun bullets. Press Q to start and Q again to stop.",
      [
        "Mk I: 3 detik, lari 50% lebih cepat, strain hilang dalam 40 detik.",
        "Mk V: 5 detik, lari 100% lebih cepat, strain hilang dalam 25 detik.",
        "Bahan: 2 charged power cell, 1 neural chip, 2 titanium alloy, 2 servo motor, dan $40,000.",
        "Kalau dipakai berlebihan, tubuhmu menyerah dan kamu ambruk.",
        "Sejak 25 Desember lebih awet. Dilemahkan 26 Desember: jeda antar pemakaian lebih lama, supe tidak terlalu melambat, dan lebih cepat panas, apalagi saat memukul pemain.",
        "Pedang Supe Slayer tidak bisa dipakai selama Sandevistan aktif. Ada juga jeda 4 detik setelah memakai Supe Jammer sebelum kamu bisa memperlambat waktu.",
      ],
      [
        "Mk I: 3 seconds, run 50% faster, strain wears off in 40 seconds.",
        "Mk V: 5 seconds, run 100% faster, strain wears off in 25 seconds.",
        "Materials: 2 charged power cells, 1 neural chip, 2 titanium alloy, 2 servo motors and $40,000.",
        "Use it too much and your body gives out, so you collapse.",
        "More durable since 25 December. Nerfed on 26 December: longer wait between bursts, supes slow down less, and it overheats faster, even more when you hit players.",
        "You cannot use the Supe Slayer sword while the Sandevistan is active. There is also a 4 second wait after using the Supe Jammer before you can slow time.",
      ],
    ),
    implan(
      t("Supe Jammer (Head)", "Supe Jammer (Head)"),
      "Mematikan power seorang supe untuk sementara. Tombolnya Y.",
      "Shuts down a supe's power for a while. The key is Y.",
      [
        "Di Trello: power mati 6 detik dan jammer terisi lagi dalam 30 detik. Di Mk V: 8 detik dan 20 detik.",
        "Bahan: 1 charged power cell, 3 circuit board, 1 servo motor, 6 copper wiring, dan $15,000.",
        "Diperkuat 25 Desember, lalu dilemahkan 26 Desember: lock-on dan cooldown lebih lama, power mati lebih singkat. Angka sekarang bisa berbeda dari Trello.",
        "Supe yang berada di tanah tidak bisa dikunci lagi. Jadi pakai saat mereka terbang.",
      ],
      [
        "On the Trello: powers are off for 6 seconds and the jammer recharges in 30 seconds. At Mk V: 8 seconds and 20 seconds.",
        "Materials: 1 charged power cell, 3 circuit boards, 1 servo motor, 6 copper wiring and $15,000.",
        "Buffed on 25 December, then nerfed on 26 December: longer lock-on and cooldown, and powers are off for less time. Today's numbers may differ from the Trello.",
        "It can no longer lock onto supes on the ground, so use it while they fly.",
      ],
    ),
    implan(
      t("Arm Cannon (Arms)", "Arm Cannon (Arms)"),
      "Meriam di lenganmu. Tahan V untuk mengisi, lalu lepas untuk menembak.",
      "A cannon on your arm. Hold V to charge, then let go to fire.",
      [
        "Di Trello: 75 damage dan reload 12 detik. Di Mk V: 95 damage dan 8 detik.",
        "Bahan: 1 charged power cell, 1 titanium alloy, 5 gun parts, 2 servo motor, dan $10,000.",
        "Mod Immunity Breaker membuat damage-nya penuh ke supe: 1 charged power cell, 1 neural chip, 4 precision parts, 2 titanium alloy, dan $25,000.",
        "Mod Seeker Pod menembakkan misil yang mengunci target, termasuk kendaraan: 1 charged power cell, 1 neural chip, 4 circuit board, 2 servo motor, dan $30,000.",
        "Diperkuat 25 Desember, sesudah angka ini ditulis.",
      ],
      [
        "On the Trello: 75 damage and a 12 second reload. At Mk V: 95 damage and 8 seconds.",
        "Materials: 1 charged power cell, 1 titanium alloy, 5 gun parts, 2 servo motors and $10,000.",
        "The Immunity Breaker mod deals full damage to supes: 1 charged power cell, 1 neural chip, 4 precision parts, 2 titanium alloy and $25,000.",
        "The Seeker Pod mod fires a missile that locks on, even to vehicles: 1 charged power cell, 1 neural chip, 4 circuit boards, 2 servo motors and $30,000.",
        "Buffed on 25 December, after these numbers were written.",
      ],
    ),
    implan(
      t("Gorilla Arms (Arms)", "Gorilla Arms (Arms)"),
      "Pukulanmu jauh lebih keras. Pukulan berat menjatuhkan supe, dan kamu bisa merobek gembok dengan tangan.",
      "Your fists hit much harder. A heavy punch puts supes on the ground, and you can rip locks open by hand.",
      [
        "Supe terjatuh selama 0,8 detik di Mk I dan 1,2 detik di Mk V.",
        "Bahan: 1 charged power cell, 2 titanium alloy, 3 servo motor, dan $15,000.",
        "Semua tingkat bisa membuka paksa pintu. Mulai Mk III kamu bisa mengangkat mobil.",
        "Membantumu lepas dari neck grab The Patriot dan grab Bomb Site.",
        "Diperkuat 25 Desember, sesudah angka ini ditulis.",
      ],
      [
        "Supes stay down for 0.8 seconds at Mk I and 1.2 seconds at Mk V.",
        "Materials: 1 charged power cell, 2 titanium alloy, 3 servo motors and $15,000.",
        "Every mark can rip doors open. From Mk III you can lift cars.",
        "They help you break out of The Patriot's neck grab and Bomb Site's grab.",
        "Buffed on 25 December, after these numbers were written.",
      ],
    ),
    {
      nama: t("Reinforced Heart atau Heart Pump", "Reinforced Heart or Heart Pump"),
      id: "Slot Heart cuma muat satu. Pendapat pemain terbagi. Sebagian memilih Reinforced Heart untuk bertahan hidup, dan Heart Pump kalau memakai Sandevistan atau pedang Supe Slayer karena butuh stamina.",
      en: "The Heart slot holds only one. Players are split. Some pick the Reinforced Heart to survive, and the Heart Pump with a Sandevistan or the Supe Slayer sword because those need stamina.",
      butir: {
        id: [
          "Reinforced Heart: 20 HP maksimal lebih banyak dan bangkit 20% lebih cepat. Mulai Mk III kamu bisa selamat dari pukulan mematikan.",
          "Bahannya: 1 charged power cell, 1 titanium alloy, 1 servo motor, 6 med supplies, dan $12,000.",
          "Heart Pump: pulih 70% lebih cepat dan stamina 15% lebih banyak. Sejak 25 Desember juga menambah HP maksimal.",
          "Bahannya: 1 charged power cell, 1 servo motor, 6 med supplies, 4 copper wiring, dan $25,000.",
          "Keduanya diperkuat 25 Desember, sesudah angka ini ditulis.",
        ],
        en: [
          "Reinforced Heart: 20 more max health, and you get back up 20% faster. From Mk III you can survive a killing hit.",
          "Its materials: 1 charged power cell, 1 titanium alloy, 1 servo motor, 6 med supplies and $12,000.",
          "Heart Pump: heal 70% faster with 15% more stamina. Since 25 December it also adds max health.",
          "Its materials: 1 charged power cell, 1 servo motor, 6 med supplies, 4 copper wiring and $25,000.",
          "Both were buffed on 25 December, after these numbers were written.",
        ],
      },
    },
    implan(
      t("Speedster Heart (khusus The Train)", "Speedster Heart (The Train only)"),
      "Detak jantung The Train naik 50% lebih lambat, jadi ia bisa berlari dan bertarung lebih lama.",
      "The Train's heart rate rises 50% slower, so he can run and fight longer.",
      ["Bahan: 2 charged power cell, 1 neural chip, 2 titanium alloy, 2 graft weave, 6 med supplies, dan $35,000.", "Ini satu-satunya implan yang bisa dipakai bersama power."],
      ["Materials: 2 charged power cells, 1 neural chip, 2 titanium alloy, 2 graft weave, 6 med supplies and $35,000.", "It is the only implant that works alongside a power."],
    ),
    implan(
      t("Shield Generator (Skin)", "Shield Generator (Skin)"),
      "Menahan serangan sampai pecah, lalu kembali setelah beberapa saat. Bekerja melawan power supe, dan menahan peluru dengan setengah kekuatan.",
      "Blocks attacks until it breaks, then comes back after a while. It works against supe powers, and blocks bullets at half strength.",
      [
        "Di Trello: menahan 170 damage dan kembali setelah 30 detik. Di Mk V: 300 damage, atau 150 dari peluru.",
        "Bahan: 1 charged power cell, 1 titanium alloy, 3 circuit board, 6 copper wiring, dan $12,500.",
        "Trello juga menulis coolant untuk Shield Generator di Sarah. Kamu mendapatnya dari misi Salvage a shipwreck.",
        "Diperkuat 25 Desember, lalu dilemahkan 26 Desember: lebih cepat pecah, pulih lebih lambat, dan lebih lama kembali. Angka sekarang bisa berbeda dari Trello.",
      ],
      [
        "On the Trello: blocks 170 damage and is back after 30 seconds. At Mk V: 300 damage, or 150 from bullets.",
        "Materials: 1 charged power cell, 1 titanium alloy, 3 circuit boards, 6 copper wiring and $12,500.",
        "The Trello also lists coolant for the Shield Generator at Sarah's. You get it from the Salvage a shipwreck mission.",
        "Buffed on 25 December, then nerfed on 26 December: it breaks faster, heals slower and takes longer to come back. Today's numbers may differ from the Trello.",
      ],
    ),
    implan(
      t("Leg Braces (Legs)", "Leg Braces (Legs)"),
      "Implan termudah untuk mulai, karena tidak butuh power cell.",
      "The easiest implant to start with, because it needs no power cell.",
      [
        "Mk I: lari 8% lebih cepat, lompat 30% lebih tinggi, dan 15% lebih sedikit fall damage.",
        "Mk V: lari 26% lebih cepat, lompat 60% lebih tinggi, dan tanpa fall damage.",
        "Bahan: 1 titanium alloy, 1 servo motor, 6 springs, dan $10,000.",
        "Jongkok lalu tahan lompat untuk charged super jump. Sejak 25 Desember ini sudah terbuka di Mk I.",
      ],
      [
        "Mk I: run 8% faster, jump 30% higher and take 15% less fall damage.",
        "Mk V: run 26% faster, jump 60% higher and take no fall damage.",
        "Materials: 1 titanium alloy, 1 servo motor, 6 springs and $10,000.",
        "Crouch and hold jump for a charged super jump. Since 25 December it unlocks at Mk I.",
      ],
    ),
    {
      nama: t("Battery dan perbaikan", "Battery and repairs"),
      id: "Memakai implan, terkena damage, dan mati semuanya mengurangi battery. Di 0% implan berhenti bekerja, tapi tidak hilang.",
      en: "Using your implants, taking damage and dying all drain the battery. At 0% an implant stops working, but you do not lose it.",
      butir: {
        id: ["Kembali ke Sarah dan buka tab Repair. Biayanya uang dan beberapa bahan.", "Sejak 24 Desember perbaikannya lebih murah, dan mati jauh lebih sedikit mengurangi battery."],
        en: ["Go back to Sarah and open the Repair tab. It costs cash and some parts.", "Since 24 December repairs are cheaper, and dying drains far less battery."],
      },
    },
    {
      nama: t("Cara mengalahkan pemain Cyberware", "How to beat a Cyberware player"),
      id: "Ini berguna kalau kamu supe, dan juga titik lemah yang harus kamu jaga kalau kamu memakai implan.",
      en: "Useful if you are a supe, and the weak spots to guard if you wear implants yourself.",
      butir: {
        id: [
          "Menurut banyak pemain, Hellfire rounds memecahkan perisai Shield Generator dengan cepat.",
          "EMP mematikan implan untuk sementara sejak 27 Desember.",
          "Berenang lebih dari 30 detik mulai memberi damage. Damage-nya sudah jauh dikurangi pada 25 Desember.",
          "Storm lebih kuat melawan cybernetics dan perisai sejak 25 Desember.",
          "Sejak 27 Desember fast flight grab The Patriot mengenai semua pemain yang PvP-nya menyala, dengan atau tanpa implan. Di atas air korbannya lebih cepat lepas.",
        ],
        en: [
          "Many players say Hellfire rounds break the Shield Generator's shield fast.",
          "EMPs have turned implants off for a while since 27 December.",
          "Swimming for more than 30 seconds starts to deal damage. That damage was cut a lot on 25 December.",
          "Storm has been stronger against cybernetics and shields since 25 December.",
          "Since 27 December The Patriot's fast flight grab works on any player with PvP on, with or without implants. Over water the victim breaks free sooner.",
        ],
      },
    },
  ],
};
