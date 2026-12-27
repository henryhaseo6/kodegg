// Dua halaman topik Ascendia Online: boss tiap floor, dan rute leveling 1 sampai 200. Bahan: catatan update dan peta Floor 3 dari developer,
// panel dan kartu di dalam game (screenshot pemain di Discord resminya, dipotong tanpa chat dan nama), panduan lokasi boss dan World 1 di forum
// Discord yang sama (13 sampai 15 Des 2026), klip pemain ke Underworld (22 Des 2026), serta jawaban moderator dan pemain di #general, 26 dan
// 27 Des 2026. Yang cuma kata pemain ditulis begitu. Tak ada yang diuji di dalam game.
import { g, n } from "./ascendia-panduan.mjs";

export const boss = {
  judul: n("Boss tiap floor", "The bosses of every floor"),
  ket: n(
    "Lokasi, cara memanggil, dan drop boss dari Floor 1 sampai The Underworld. Level dan drop dibaca dari catatan developer dan panel di dalam game, sedangkan tips bertarungnya dari pemain, 26 dan 27 Desember 2026.",
    "Where each boss is, how to summon it and what it drops, from Floor 1 to The Underworld. Levels and drops come from the developer's notes and in-game panels, and the fighting tips from players, 26 and 27 December 2026.",
  ),
  baris: [
    { nama: n("Urutan boss menurut level", "Bosses in level order"),
      butir: {
        id: ["Floor 1: Vorgath dan Bramwell di menara, lalu Vespera, boss rahasia untuk level 30 ke atas.", "Floor 2: Rimefang Alpha dulu, lalu Vaelrime dan The Crimson Knight di menara, Tusk (level 100), dan Sin of Pride (level 125).", "Floor 3: Varkesh (120), Centaur (140), Sun Sphinx (146), Dune Worm (150), Anubis (160), dan Minotaur Warlord (168).", "The Underworld: Cerberus, lalu Overlord."],
        en: ["Floor 1: Vorgath and Bramwell in the tower, then Vespera, a secret boss for level 30 and up.", "Floor 2: Rimefang Alpha first, then Vaelrime and the Crimson Knight in the tower, Tusk (level 100) and Sin of Pride (level 125).", "Floor 3: Varkesh (120), Centaur (140), Sun Sphinx (146), Dune Worm (150), Anubis (160) and Minotaur Warlord (168).", "The Underworld: Cerberus, then the Overlord."],
      },
      id: "Papan di depan tiap boss menunjukkan kapan ia muncul lagi dan apa saja yang bisa jatuh.", en: "The board in front of each boss shows when it respawns and what it can drop." },
    { nama: n("Membaca serangan boss", "Reading a boss's attacks"),
      butir: {
        id: ["Lingkaran merah: bisa di-parry. Tekan T di PC tepat sebelum lingkarannya menutup. Jendelanya 0,52 detik.", "Lingkaran kuning: tidak bisa di-parry. Hindari dengan dash, tombol F di PC.", "Jangan berhenti memukul terlalu lama, karena boss pulih pelan-pelan kalau tidak kena serangan selama 8 detik."],
        en: ["Red circle: you can parry it. Press T on PC just before the circle closes. The window is 0.52 seconds.", "Yellow circle: it can't be parried. Dodge it with a dash, the F key on PC.", "Don't stop hitting for long, because a boss slowly heals after 8 seconds without a hit."],
      },
      id: "Warna di lantai memberi tahu cara menahan serangannya. Tombol di bawah adalah bawaan PC, menurut seorang pemain.", en: "The colour on the floor tells you how to answer the attack. The keys below are the PC defaults, according to one player." },
    { nama: n("Supaya tidak terpental", "How to stop getting knocked back"), kelas: "builds",
      butir: {
        id: ["Prideful: skill pasif dari Sin of Pride. Monster yang levelnya sama atau di bawahmu tidak bisa menjatuhkan, menahan, atau membekukanmu.", "Limitless: skill lineage Gojo, kebal selama 10 detik.", "Ultra Instinct: beberapa pemain memasangnya sebagai Auto Skill pertama supaya terhindar dari serangan dorong. Ada juga yang mengeluh skill ini menggeser posisinya."],
        en: ["Prideful: a passive skill from Sin of Pride. Monsters at or below your level can't knock down, grab or freeze you.", "Limitless: a Gojo lineage skill that makes you invincible for 10 seconds.", "Ultra Instinct: some players set it as their first Auto Skill to avoid the push attacks. Others complain that it moves them out of place."],
      },
      id: "Banyak boss mendorongmu keluar arena, dan ini masalah terbesar saat AFK.", en: "Many bosses push you out of the arena, which is the biggest problem when you AFK." },
    { nama: n("Kenapa drop-nya tidak masuk?", "Why did I get no drop?"), id: "Menurut dua pemain, kamu perlu memberi sekitar 5% health boss sebagai damage supaya kill-nya dihitung. Kalau belum sampai, pilih boss yang lebih lemah atau server yang lebih sepi.", en: "Two players say you need to deal about 5% of a boss's health for the kill to count. If you can't reach that, pick a weaker boss or a quieter server." },
    { nama: n("Floor 1: Vorgath, Bramwell, dan Lazy", "Floor 1: Vorgath, Bramwell and Lazy"),
      butir: {
        id: ["Vorgath: miniboss di bagian pertama menara, sesudah labirin. Menjatuhkan Cinder of Ruin dengan peluang 2%, menurut pemain.", "Bramwell: boss lantai, di bawah tangga ruang gelap. Pemain memburu Divine Fairy Shooter darinya.", "Lazy, the Golem: menjatuhkan skill Golem Summon. Ini drop yang sangat langka: ada yang mendapatnya sebelum pindah ke Floor 2, ada yang belum dapat sesudah lebih dari 1.600 kill."],
        en: ["Vorgath: the miniboss in the first part of the tower, after the maze. Drops the Cinder of Ruin at 2%, according to players.", "Bramwell: the floor boss, at the bottom of the stairs in the dark room. Players hunt him for the Divine Fairy Shooter.", "Lazy, the Golem: drops the Golem Summon skill. It is a very rare drop: one player got it before moving to Floor 2, another still had nothing after more than 1,600 kills."],
      },
      id: "Menaranya ada di High Plateau. Bramwell adalah boss yang harus kamu kalahkan untuk membuka Floor 2.", en: "The tower stands on the High Plateau. Bramwell is the one you have to beat to open Floor 2." },
    { nama: n("Boss rahasia Floor 1: Vespera", "Floor 1 secret boss: Vespera"),
      langkah: {
        id: ["Capai level 30, lalu pergi ke High Plateau.", "Cari kuburan di sana.", "Ke belakang patung di tengah, lalu berdiri di atas makam yang nisannya patah.", "Di dalam gua, dekati jaringnya. Vespera turun begitu kamu mendekat, jadi jauhi lingkaran kuning tempat ia mendarat.", "Untuk keluar, pilih LEAVE CAVE di tab Travel, atau tahan CLIMB OUT di ujung atas."],
        en: ["Reach level 30, then go to the High Plateau.", "Find the graveyard there.", "Go behind the statue in the middle and stand on the grave with the broken tombstone.", "Inside the cave, walk up to her web. Vespera drops down when you come near, so stay out of the yellow ring where she lands.", "To get out, choose LEAVE CAVE in the Travel tab, or hold CLIMB OUT at the top of the climb."],
      },
      foto: [g("high-plateau", "High Plateau dari atas, dengan Beacon-nya dilingkari.", "The High Plateau from above, with its Beacon circled."), g("vespera-grave", "Kuburan dari atas. Makam yang benar ditandai ungu, di belakang patung.", "The graveyard from above. The right grave is marked in purple, behind the statue.")],
      id: "Nama lainnya The Gloomweaver. Ia muncul lagi tiap 3 menit dan menjatuhkan Gloomweaver Scythe dengan skill Silkbind, Gloomweaver Regalia dan Vespera's Cape (Divine), Gloom Silk, serta S chest.", en: "Also known as The Gloomweaver. She respawns every 3 minutes and drops the Gloomweaver Scythe with the Silkbind skill, the Gloomweaver Regalia and Vespera's Cape (both Divine), Gloom Silk and an S chest." },
    { nama: "Floor 2: Rimefang Alpha", id: "Di bukit barat daya Emberhold. Lawan ini lebih dulu, karena dinding kabut ke danau es dan menara baru terbuka sesudah ia kalah. Developer pernah menurunkan health dan damage-nya masing-masing 10%.", en: "On the hill south-west of Emberhold. Fight this one first, because the fog wall to the ice lake and the tower only opens once it is beaten. The developer has lowered its health and its damage by 10% each." },
    { nama: n("Miniboss di sekitar Emberhold", "Minibosses around Emberhold"),
      butir: {
        id: ["Cairn Warden: di jembatan sebelah utara kota.", "Raider Captain: di perkemahan sebelah barat, level 52 menurut seorang moderator.", "Ulgrim: jauh di tenggara, melewati danau Skaldris."],
        en: ["Cairn Warden: on the bridge north of town.", "Raider Captain: in the camp to the west, level 52 according to a moderator.", "Ulgrim: far to the south-east, past Skaldris' lake."],
      },
      id: "Cocok untuk quest board sebelum kamu cukup kuat melawan boss menara.", en: "Good quest board targets before you are strong enough for the tower bosses." },
    { nama: "Vaelrime", id: "Naga es di puncak menara timur laut. Boss ini sering disarankan untuk AFK, dan S chest-nya membuat EXP-nya stabil. Soal terpental, pendapat pemain terbagi: ada yang AFK berjam-jam tanpa bergeser, ada yang tetap terpental. Ia juga menjatuhkan pedang, armor, dan skill Frost Breath. Kalahkan sekali untuk membuka jalan ke Floor 3.", en: "The ice dragon at the top of the north-east tower. It is often suggested for AFK, and its S chests keep the EXP steady. Players disagree about knockback: some AFK for hours without being moved, others still get pushed. It also drops a sword, armor and the Frost Breath skill. Beat it once to open the way to Floor 3.",
      foto: [g("frost-breath", "Kartu skill Frost Breath: 7 ayunan damage selama 3 detik.", "The Frost Breath skill card: 7 swings of damage over 3 seconds.")] },
    { nama: n("Boss rahasia Floor 2: The Crimson Knight", "Floor 2 secret boss: The Crimson Knight"),
      langkah: {
        id: ["Capai level 64 dan kalahkan Rimefang Alpha.", "Dari Emberhold, lewat gerbang utara, lalu lewat bawah jembatan di belakangnya sampai ke danau es.", "Ikuti bayangan menara yang terlihat di langit.", "Aktifkan Beacon di depan pintunya, lalu masuk.", "Kalau jalan ke atas tertutup, kalahkan dulu miniboss di dalam menara.", "Naik tangga sampai ke patung kepala dengan mata biru menyala.", "Berdiri diam di depannya sekitar 5 sampai 20 detik, dan kamu dipindahkan ke arenanya."],
        en: ["Reach level 64 and beat Rimefang Alpha.", "From Emberhold, go through the north gate and under the bridge behind it to the ice lake.", "Head for the tower, whose outline you can see in the sky.", "Activate the Beacon in front of the door, then go in.", "If the way up is blocked, beat the miniboss inside the tower first.", "Climb the stairs to the statue of a head with glowing blue eyes.", "Stand still in front of it for about 5 to 20 seconds, and it takes you to the arena."],
      },
      foto: [g("emberhold-gate", "Gerbang utara Emberhold. Danau es ada di belakang jembatan.", "Emberhold's north gate. The ice lake is behind the bridge."), g("tower-gate", "Pintu menara dan Beacon Tower Gate di kirinya.", "The tower door, with the Tower Gate Beacon on the left.")],
      id: "Dulu bernama Igris, jadi pemain dan panduan lama masih memakai nama itu. Mengetik \"Honor me\" memindahkanmu lebih cepat, tapi menunggu lebih aman, karena ada pemain yang ditegur Roblox sesudah mengetiknya.", en: "It used to be called Igris, so players and older guides still use that name. Typing \"Honor me\" takes you in faster, but waiting is safer, since some players got a Roblox warning for typing it." },
    { nama: n("Drop The Crimson Knight", "The Crimson Knight's drops"),
      foto: [g("i-crimson-helm", "Crimson Helm, level 90. +20% defense dan +20% regen health.", "Crimson Helm, level 90. +20% defense and +20% health regen."), g("i-crimson-armor", "Crimson Armor dari The Crimson Knight.", "Crimson Armor from the Crimson Knight."), g("rulers-authority", "Kartu Ruler's Authority. Miniboss bisa diangkat, boss tidak.", "The Ruler's Authority card. Minibosses can be lifted, bosses can't.")],
      id: "Crimson Broadsword, Crimson Armor, dan Crimson Helm. Shadow Armor dengan 1.180 health juga ada, tapi peluangnya cuma 0,01%. Menurut pemain, skill Ruler's Authority dan Lightning Manipulation juga dari sini.", en: "The Crimson Broadsword, Crimson Armor and Crimson Helm. Shadow Armor with 1,180 health is in there too, but only at 0.01%. Players say the Ruler's Authority and Lightning Manipulation skills come from here as well." },
    { nama: "Sin of Pride",
      butir: {
        id: ["Lokasi: The Sunlit Tavern di barat laut, seberang danau es. Beacon terdekatnya Tavern Shore.", "Skill Prideful: 0,1%. Ini alasan utama orang melawannya.", "Divine Axe Rhitta: 0,1%, dan stoknya terbatas untuk semua pemain. Kalau panelnya menulis 0 RHITTA LEFT, kapaknya tidak bisa jatuh.", "Bertarung sendirian: menurut seorang pemain, serangan yang mendorongmu baru keluar sesudah 5 sampai 10 detik. Kalau ramai, serangan itu keluar begitu ia muncul."],
        en: ["Where: The Sunlit Tavern in the north-west, across the ice lake. The nearest Beacon is Tavern Shore.", "The Prideful skill: 0.1%. This is the main reason people fight him.", "Divine Axe Rhitta: 0.1%, with limited stock shared by all players. When the panel says 0 RHITTA LEFT, the axe can't drop.", "Fighting alone: one player says his push attack only comes after 5 to 10 seconds. In a crowd it comes as soon as he appears."],
      },
      foto: [g("i-rhitta", "Divine Axe Rhitta, level 100. Ayunan 0,52 detik, crit 14%.", "Divine Axe Rhitta, level 100. 0.52s swing, 14% crit.")],
      id: "Level 125, dan dulu bernama Escanor.", en: "Level 125, and once called Escanor." },
    { nama: "Tusk, the High Orc Shaman",
      butir: {
        id: ["Floor 2: guanya ada di bawah bukit Rimefang. Berdiri dulu di lingkaran panggil ungu dan tunggu. Kalau ia tidak muncul, ketik \"arise\" sekali saja, karena seorang pemain pernah ditegur Roblox.", "Floor 3: bicara dengan anggota Hunter Association di kota. Di sini ada tombol untuk memanggilnya, jadi tidak perlu mengetik. Drop rate di dungeon ini 2 kali lipat dari Floor 2.", "Orb of Magic: menggandakan damage staff, menurut pemain dan seorang moderator.", "Tusk pet: stoknya terbatas, seperti Rhitta."],
        en: ["Floor 2: his cave is under Rimefang's hill. Stand on the purple summoning circle and wait first. If he does not appear, type \"arise\" just once, as one player got a Roblox warning for it.", "Floor 3: talk to the Hunter Association member in town. There is a button to summon him, so no typing. This dungeon has 2 times the Floor 2 drop rates.", "Orb of Magic: doubles staff damage, according to players and a moderator.", "Tusk pet: limited stock, like Rhitta."],
      },
      id: "Level 100, dan ada di dua floor.", en: "Level 100, and found on two floors." },
    { nama: n("World boss di tiap floor", "World bosses on each floor"),
      butir: {
        id: ["Lord of Cinder: world boss Floor 1. Menurut seorang tester, ia juga menjatuhkan Cinder of Ruin.", "Skaldris: tidur di danau tenggara Floor 2. Heartshard darinya dipakai untuk menempa Hermes' Wings, dan dua pemain di Discord sedang mengumpulkan 85.", "Dune Worm: level 150, di Cliff Dunes, Floor 3. Ikut mengalahkannya memberi title Desert Hero.", "Peluang muncul: 50% tiap 30 menit menurut seorang tester, jadi jeda satu jam atau lebih itu wajar.", "Panggil sendiri: Dune Worm juga bisa dipanggil lewat Store."],
        en: ["Lord of Cinder: the Floor 1 world boss. A tester says it also drops the Cinder of Ruin.", "Skaldris: sleeps in the south-east lake on Floor 2. Its heartshards are used to forge Hermes' Wings, and two players on Discord were collecting 85.", "Dune Worm: level 150, at the Cliff Dunes on Floor 3. Helping to slay it gives the Desert Hero title.", "Spawn chance: 50% every 30 minutes according to a tester, so gaps of an hour or more are normal.", "Summoning: the Dune Worm can also be called from the Store."],
      },
      id: "World boss tidak selalu ada, dan Monarch tidak bisa menjadikannya shadow.", en: "World bosses are not always there, and a Monarch can't turn them into shadows." },
    { nama: n("Boss di gurun Floor 3", "Bosses in the Floor 3 desert"),
      butir: {
        id: ["Varkesh: level 120, di Sunken Observatory, sebelah timur laut Beacon Southern Dunes.", "Centaur: level 140, di Dragon Ruins, tepat di sebelah Beacon-nya.", "Sun Sphinx: level 146, di Dry Aqueduct, pojok barat daya gurun."],
        en: ["Varkesh: level 120, at the Sunken Observatory, north-east of the Southern Dunes Beacon.", "Centaur: level 140, at the Dragon Ruins, right next to that Beacon.", "Sun Sphinx: level 146, at the Dry Aqueduct, in the desert's south-west corner."],
      },
      id: "Quest untuk Varkesh dan Sun Sphinx diambil dari warga di kota, jadi ambil dulu sebelum berangkat. Posisinya dibaca dari peta developer.", en: "The quests for Varkesh and the Sun Sphinx come from townsfolk, so pick them up before you leave. Positions are read from the developer's map." },
    { nama: n("The Last Sun Dungeon: Anubis dan Minotaur Warlord", "The Last Sun Dungeon: Anubis and the Minotaur Warlord"),
      butir: {
        id: ["Pintunya di pojok barat laut gurun, dekat Beacon Last Sun Gate.", "Minotaur Warlord: level 168, di Court of Apis.", "Anubis: level 160, boss terakhir floor ini. Mengalahkannya memberi title Desert Conqueror. Ia sering berpindah tempat, jadi pemain menyebutnya sulit untuk AFK."],
        en: ["The door is in the desert's north-west corner, near the Last Sun Gate Beacon.", "Minotaur Warlord: level 168, in the Court of Apis.", "Anubis: level 160, the floor's final boss. Beating him gives the Desert Conqueror title. He moves around a lot, so players call him hard to AFK."],
      },
      id: "Labirin berisi Golden Beetle dan Minotaur, dengan dua boss di dalamnya.", en: "A maze of Golden Beetles and Minotaurs with two bosses inside." },
    { nama: n("Jalan ke The Underworld", "The way to The Underworld"),
      langkah: {
        id: ["Travel ke Beacon Southern Dunes di Floor 3.", "Naik mount ke arah barat, lalu barat laut, melewati gurun dan tulang-tulang raksasa.", "Cari batu merah tinggi yang berdiri berdekatan, lalu masuk lewat celahnya.", "Ikuti guanya sampai portal yang menyala merah."],
        en: ["Travel to the Southern Dunes Beacon on Floor 3.", "Ride west, then north-west, across the desert and past the giant bones.", "Look for tall red rocks standing close together and go in through the gap.", "Follow the cave to the glowing red portal."],
      },
      foto: [g("underworld-gate", "Batu merah tinggi di depan gua.", "The tall red rocks in front of the cave."), g("underworld-portal", "Portal di ujung gua.", "The portal at the end of the cave.")],
      id: "Dari klip seorang pemain, 22 Desember 2026. Kamu cuma perlu lewat sini sekali, karena Beacon di bawah bisa dipakai untuk Travel sesudah menyala.", en: "From a player's clip, 22 December 2026. You only need to do this once, because the Beacon down there works for Travel after you attune it." },
    { nama: n("Cerberus dan Overlord", "Cerberus and the Overlord"),
      butir: {
        id: ["Cerberus: lawan dulu, karena menurut pemain gerbang ke Overlord baru terbuka sesudah ia kalah. Pemain mendapat Rose Sword darinya.", "Overlord: menjatuhkan Scepter of the Underworld dan Caldera, keduanya untuk level 200.", "S chest: sekarang jatuh dari keduanya, sesudah balance update Floor 3."],
        en: ["Cerberus: fight him first, because players say the gate to the Overlord only opens once he is beaten. Players get the Rose Sword from him.", "Overlord: drops the Scepter of the Underworld and Caldera, both for level 200.", "S chest: now drops from both, since the Floor 3 balance update."],
      },
      foto: [g("i-rose-sword", "Rose Sword, level 200.", "Rose Sword, level 200."), g("i-scepter", "Scepter of the Underworld, level 200.", "Scepter of the Underworld, level 200.")],
      id: "Dua boss terakhir saat ini, dan pilihan utama untuk level 190 ke atas.", en: "The last two bosses for now, and the main choice from level 190." },
  ],
};

export const leveling = {
  judul: n("Leveling dari 1 sampai 200", "Leveling from 1 to 200"),
  ket: n(
    "Rute dari panduan pemain di forum Discord resminya dan jawaban moderator, 26 dan 27 Desember 2026. Kecepatan yang disebut adalah laporan pemain, jadi hasilmu bisa berbeda.",
    "A route from a player guide on the official Discord forum and moderators' answers, 26 and 27 December 2026. The speeds quoted are players' reports, so yours can differ.",
  ),
  baris: [
    { nama: n("Rute singkat", "The short version"),
      butir: {
        id: ["Level 1 sampai 40: cerita dan quest di Floor 1.", "Level 40 sampai 70 atau 85: Vespera, boss rahasia Floor 1.", "Level 70 sampai 190: boss dan quest board menara Floor 2, lalu Sin of Pride mulai sekitar level 125.", "Level 190 sampai 200: Overlord di The Underworld."],
        en: ["Level 1 to 40: the story and quests on Floor 1.", "Level 40 to 70 or 85: Vespera, the Floor 1 secret boss.", "Level 70 to 190: the bosses and quest board of the Floor 2 tower, plus Sin of Pride from around level 125.", "Level 190 to 200: the Overlord in The Underworld."],
      },
      id: "Batas levelnya sekarang 200. Moderator dan pemain di Discord umumnya menyarankan urutan ini.", en: "The level cap is now 200. This is the order moderators and players on Discord generally suggest." },
    { nama: n("Level 1 sampai 15: desa awal dan pantai", "Level 1 to 15: the starter village and the beach"),
      langkah: {
        id: ["Selesaikan tutorial, karena di situ kamu belajar naik level dan menempa senjata.", "Kerjakan quest board sampai bertemu Lazy Dave.", "Lanjut ke quest di area pantai."],
        en: ["Finish the tutorial, which teaches you leveling and forging.", "Work through the quest board until you meet Lazy Dave.", "Move on to the beach quests."],
      },
      id: "Ikuti ceritanya saja. Pilih dulu race apa pun yang keluar dari spin, dan simpan kode FADE untuk nanti, karena kode drop rate ini tidak punya batas waktu.", en: "Just follow the story. Play whatever race your spins give you, and save the FADE code for later, because this drop rate code has no end date." },
    { nama: n("Level 15 sampai 40: High Plateau", "Level 15 to 40: the High Plateau"),
      langkah: {
        id: ["Ikuti jalan dari desa awal, lalu belok kiri sesudah melewati serigala.", "Panjat lewat parkour ke High Plateau.", "Kerjakan semua quest di sana sampai level 30-40."],
        en: ["Follow the trail from the starter village, then go left past the wolves.", "Do the parkour up to the High Plateau.", "Do all the quests there until level 30-40."],
      },
      id: "Mulai level 30 kamu juga sudah bisa masuk ke gua Vespera. Bergabunglah dengan pemain lain di sana.", en: "From level 30 you can also enter Vespera's cave. Join other players there." },
    { nama: n("Dari Floor 1 ke Floor 2", "From Floor 1 to Floor 2"),
      langkah: {
        id: ["Masuk ke menara di High Plateau dan cari jalan lewat labirinnya. Seorang pemain menulis susunannya acak.", "Kalahkan Vorgath, lalu buka pintu besar berikutnya.", "Turun tangga di ruang gelap dan kalahkan Bramwell.", "Attune World Gate di sana, lalu pindah ke Floor 2."],
        en: ["Enter the tower on the High Plateau and find your way through the maze. One player writes that its layout is random.", "Beat Vorgath, then open the next big door.", "Go down the stairs in the dark room and beat Bramwell.", "Attune the World Gate there and travel to Floor 2."],
      },
      id: "Kalau gerbangnya menolakmu, selesaikan ceritanya dan kalahkan Lazy, the Golem, lalu keluar lewat portalnya. Itu saran seorang tester.", en: "If the gate turns you away, finish the story and beat Lazy, the Golem, then leave through his portal. That is a tester's advice." },
    { nama: n("Level 40 sampai 85: Vespera", "Level 40 to 85: Vespera"), kelas: "bosses",
      butir: {
        id: ["EXP: S chest-nya memberi sekitar 7.500 tanpa boost, ditambah EXP dari kill-nya.", "Kecepatan: seorang pemain sampai level 70 dalam waktu kurang dari 4 jam.", "Kapan pindah: saran moderator terbagi antara level 60-70 dan 85.", "Senjata: seorang pemain menyarankan busur dengan Auto Skills, supaya kamu jauh dari serangannya."],
        en: ["EXP: her S chest gives about 7,500 without a boost, on top of the kill itself.", "Speed: one player reached level 70 in under 4 hours.", "When to leave: moderators are split between level 60-70 and 85.", "Weapon: one player suggests a bow with Auto Skills, which keeps you away from her attacks."],
      },
      id: "Boss rahasia Floor 1 ini muncul lagi tiap 3 menit, dan biasanya ada pemain lain yang ikut memukul.", en: "This Floor 1 secret boss respawns every 3 minutes, and there are usually other players hitting her too." },
    { nama: n("Awal di Floor 2", "Starting out on Floor 2"),
      langkah: {
        id: ["Aktifkan Beacon di Emberhold.", "Ambil quest di papan kota, lalu lawan Raider Captain, Cairn Warden, dan miniboss lain.", "Kalahkan Rimefang Alpha supaya dinding kabut di utara terbuka.", "Lewat bawah jembatan Cairn Warden ke danau es, lalu aktifkan Beacon Tower Gate."],
        en: ["Activate the Beacon in Emberhold.", "Take the quests from the town board, then fight the Raider Captain, the Cairn Warden and the other minibosses.", "Beat Rimefang Alpha so the fog wall in the north opens.", "Go under the Cairn Warden's bridge to the ice lake and activate the Tower Gate Beacon."],
      },
      id: "Pemain yang mengeluh areanya terlalu kecil biasanya belum mengalahkan Rimefang Alpha.", en: "Players who find the area too small usually have not beaten Rimefang Alpha yet." },
    { nama: n("Quest board mana yang paling bagus", "Which quest board is best"),
      foto: [g("quest-board", "Quest board di dermaga, tepat sesudah jembatan Cairn Warden.", "The quest board on the dock, just past the Cairn Warden's bridge.")],
      butir: {
        id: ["Floor 2: ada papan di dermaga danau es dan di dalam menara. Pilih quest rank A dan S, lalu kerjakan sambil memutari boss-nya.", "Floor 3: di kota tidak ada papan. Quest-nya dari warga, dan ada quest board di dungeon.", "The Underworld: di sini juga ada quest board, menurut pemain."],
        en: ["Floor 2: there is a board on the ice lake dock and another inside the tower. Pick the A and S rank quests, and do them while you rotate the bosses.", "Floor 3: there is no board in town. Quests come from townsfolk, and there is a quest board in the dungeon.", "The Underworld: players say it has a quest board too."],
      },
      id: "Papan menara Floor 2 adalah yang paling sering disarankan pemain untuk EXP.", en: "The Floor 2 tower board is the one players recommend most for EXP." },
    { nama: n("Level 70 sampai 190: putaran boss Floor 2", "Level 70 to 190: the Floor 2 boss rotation"), kelas: "bosses",
      butir: {
        id: ["Mulai level 70: Vaelrime, sekitar 10.000 EXP per kill menurut seorang pemain, ditambah S chest.", "Mulai sekitar level 100: tambahkan The Crimson Knight di menara yang sama.", "Mulai sekitar level 125: tambahkan Sin of Pride, sekaligus memburu skill Prideful.", "Laporan pemain: dari level 80 ke 160 cuma dengan Vaelrime, tanpa boost."],
        en: ["From level 70: Vaelrime, around 10,000 EXP per kill according to one player, plus an S chest.", "From around level 100: add the Crimson Knight in the same tower.", "From around level 125: add Sin of Pride, hunting the Prideful skill along the way.", "One player's report: level 80 to 160 on Vaelrime alone, with no boost."],
      },
      id: "Tetap ambil quest menara selama berputar. Seorang pemain menekankan jangan cuma melawan naganya.", en: "Keep taking tower quests while you rotate. One player stresses not to farm only the dragon." },
    { nama: n("Putaran 4 boss dengan boost EXP 3x", "The 4 boss loop with a 3x EXP boost"),
      langkah: {
        id: ["Pasang titik muncul di Beacon Tavern Shore dan kalahkan Sin of Pride.", "Pindah ke menara untuk The Crimson Knight dan Vaelrime. Kalau tidak bisa terbang, pakai Travel antar-Beacon.", "Lanjut ke Tusk, dan lawan Rimefang Alpha di jalan kalau sempat.", "Respawn supaya kembali ke Tavern Shore. Sin of Pride sudah muncul lagi."],
        en: ["Set your spawn at the Tavern Shore Beacon and beat Sin of Pride.", "Move to the tower for the Crimson Knight and Vaelrime. If you can't fly, Travel between Beacons.", "Go on to Tusk, and fight Rimefang Alpha on the way if you can.", "Respawn to return to Tavern Shore. Sin of Pride is back by then."],
      },
      id: "Cara seorang pemain kuat yang bisa terbang: sekitar 150.000-160.000 EXP per putaran, kira-kira 3 menit. Anggap itu batas atas. Nyalakan boost saat berputar seperti ini, bukan saat menunggu satu boss.", en: "This is how one strong player who can fly does it: about 150,000-160,000 EXP per loop, in roughly 3 minutes. Treat that as the upper limit. Use boosts while rotating like this, not while waiting for one boss." },
    { nama: n("Dari Floor 2 ke Floor 3", "From Floor 2 to Floor 3"),
      langkah: {
        id: ["Kalahkan Vaelrime di puncak menara.", "Naik lagi dan attune World Gate.", "Pindah ke Floor 3. Kamu mulai di The Oasis, dekat blacksmith."],
        en: ["Beat Vaelrime at the top of the tower.", "Keep going up and attune the World Gate.", "Travel to Floor 3. You start in The Oasis, near the blacksmith."],
      },
      id: "Kami tidak menemukan syarat level untuk masuk, tapi untuk farming di sana kebanyakan pemain menyarankan sekitar level 155-160.", en: "We found no level requirement to enter, but for farming there most players suggest around level 155-160." },
    { nama: n("Apakah Floor 3 bagus untuk EXP?", "Is Floor 3 good for EXP?"),
      foto: [g("wasp", "Kawanan Wasp level 124 di gurun Floor 3.", "A swarm of level 124 Wasps in the Floor 3 desert.")],
      butir: {
        id: ["Yang menolak: seorang moderator dan beberapa pemain menyarankan tetap di Floor 2 sampai sekitar level 190.", "Yang setuju: seorang tester merasa nyaman di sana pada level 135, dan pemain lain naik dari 160 ke 200 dalam 1 jam dengan Anubis, quest, dan boost 3x."],
        en: ["Against: a moderator and several players suggest staying on Floor 2 until around level 190.", "For: a tester was comfortable there at level 135, and another player went from 160 to 200 in 1 hour with Anubis, quests and a 3x boost."],
      },
      id: "Pendapatnya terbagi. Floor 2 lebih aman, dan Floor 3 baru terasa kalau damage-mu besar atau kamu bermain satu grup. Developer juga sudah menaikkan XP monster dan boss di sana.", en: "Opinions are split. Floor 2 is the safe choice, and Floor 3 pays off once your damage is high or you play in a group. The developer has also raised the XP of its monsters and bosses." },
    { nama: n("Level 190 sampai 200: Overlord", "Level 190 to 200: the Overlord"), kelas: "bosses", id: "Boss terakhir di The Underworld. Seorang pemain menghitung sekitar 100.000 EXP per kill dengan boost 3x. Kalau damage-mu belum cukup supaya kill-nya dihitung, putaran Floor 2 tetap jalan.", en: "The last boss in The Underworld. One player counted about 100,000 EXP per kill with a 3x boost. If your damage is too low for the kill to count, the Floor 2 rotation still works." },
    { nama: n("S chest dan weekly quest", "S chests and weekly quests"),
      butir: {
        id: ["S chest: jatuh dari boss seperti Vespera, Vaelrime, Cerberus, dan Overlord. Isinya sekitar 7.500 EXP tanpa boost, dan menurut seorang pemain sama di semua floor.", "Weekly quest: di level 100, tiap quest memberi 2 S chest, dan menyelesaikan ketiganya memberi sebuah crystal.", "Title Lord of Greed: didapat sesudah membuka 1.000 S chest, dan menambah luck."],
        en: ["S chest: drops from bosses such as Vespera, Vaelrime, Cerberus and the Overlord. It holds about 7,500 EXP without a boost, and one player says that is the same on every floor.", "Weekly quests: at level 100 each quest gives 2 S chests, and finishing all three gives a crystal.", "Lord of Greed title: earned by opening 1,000 S chests, and it adds luck."],
      },
      id: "Peti rank S memberi EXP tambahan, jadi boss yang menjatuhkannya lebih berharga daripada yang terlihat.", en: "S rank chests give extra EXP, so bosses that drop them are worth more than they look." },
    { nama: n("Apa yang bertambah tiap level", "What each level gives you"),
      foto: [g("stats-200", "Layar stat di level 200: health dasar 1.095.", "The stat screen at level 200: 1,095 base health.")],
      id: "Health dasarnya 100, dan tiap level sesudah yang pertama menambah 5. Seorang moderator menyarankan skill point pertama ke penyembuhan ki, lalu Endless Stride supaya lari tidak memakan stamina.", en: "Base health is 100, and every level after the first adds 5. A moderator suggests putting your first skill points into the ki heal, then Endless Stride so sprinting costs no stamina." },
    { nama: n("Yang kurang cocok untuk EXP", "What is poor for EXP"), kelas: "gear", id: "Krampus cuma memberi 1.000 EXP per kill. Lawan dia untuk item dan Candys, bukan untuk naik level.", en: "Krampus only gives 1,000 EXP per kill. Fight him for items and Candys, not for levels." },
  ],
};
