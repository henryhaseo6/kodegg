// Halaman topik Towers of Fortune (/panduan/<slug>/). Bahan: catatan update resmi, serta channel pertanyaan dan obrolan di Discord resminya
// (25 Nov sampai 29 Des 2026, diekspor pemilik situs), ditambah screenshot dan satu video dari dalam game di channel itu.
//
// Yang dihitung sendiri: batas SR tiap rank (7 rank x 3 tingkat x 100 SR). Cocok dengan: Grandmaster 2 di 1930 SR (70 lagi) dan 1958 SR (42 lagi),
// Grandmaster 3 di 2023, "gold" di 873 dan 763-850, "plat 3" di 1186, dan "gm2" di puncak 1940. Developer tidak menulis tabelnya.
// Pendapat pemain ditulis sebagai pendapat pemain. Sengaja TIDAK ditulis: harga Robux, beli revive, bug wind charge di udara, nama pemain.
// Tak ada yang diuji di dalam game.
const n = (id, en) => ({ id, en });
const r = (nama, id, en, lain = {}) => ({ nama, id, en, ...lain });
const G = "/assets/catatan/towers-of-fortune";
const UKURAN = {
  "spin-odds": [560, 507], "class-cards": [684, 600], "mace-trident": [980, 330], "generator": [652, 451],
  "wind-charge": [1000, 558], "fireball": [1000, 558], "arena": [960, 663],
  "rank-card": [559, 690], "ranked-lobby": [1000, 550], "sr-breakdown": [1000, 193],
};
export const g = (nama, id, en) => ({ src: `${G}/${nama}.webp`, lebar: UKURAN[nama][0], tinggi: UKURAN[nama][1], id, en, ...(UKURAN[nama][0] >= 640 ? { penuh: true } : {}) });
export const gambarTopik = Object.keys(UKURAN);
/** Awal SR tiap rank menurut hitungan kami: tiga tingkat per rank, 100 SR per tingkat. */
export const RANK = ["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Master", "Grandmaster"].map((nama, i) => ({ nama, dari: i * 300 }));
const angka = (x, l) => x.toLocaleString(l === "id" ? "id-ID" : "en-US", { useGrouping: "always" });
const barisRank = (l) => RANK.map(({ nama, dari }, i) => `${nama}: ${angka(dari, l)}${i < RANK.length - 1 ? (l === "id" ? ` sampai ${angka(dari + 299, l)} SR` : ` to ${angka(dari + 299, l)} SR`) : (l === "id" ? " SR ke atas" : " SR and up")}`);
const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian,
  soal: "kelas",
  kelas: { slug, nama, gambar: `${G}/kartu-${slug}.webp`, ...kelas, utama: { src: `${G}/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});

const kelas = {
  judul: n("Class terbaik dan kapan memakainya", "The best classes and when to use them"),
  ket: n("Isi class dari catatan update resmi, layar di dalam game, dan pemain. Urutannya pendapat pemain di Discord resminya, November dan Desember 2026.", "Class contents come from the official update notes, in-game screens and players. The rankings are opinions from players on the official Discord, November and December 2026."),
  baris: [
    r(n("Class terbaik yang mana?", "Which class is best?"), "Engineer dan Mace Wielder paling sering disebut. Pilih Engineer kalau kamu suka bertahan, dan Mace Wielder kalau kamu suka menyerang.", "Engineer and Mace Wielder come up the most. Pick Engineer if you like to defend and Mace Wielder if you like to attack.",
      { butir: n(["Seorang pemain, 8 dan 9 Desember: Engineer, Featherfall, Mace Wielder, lalu Bouncer dan Monarch.", "Pemain lain, 30 November: Mace, Engineer, Bouncer, Lucky, Pearler, lalu Monarch.", "Pemain yang mengaku top 20 menilai Mace setara dengan Engineer, tergantung item yang keluar.", "Semua daftar ini dibuat sebelum Spear dan Lumberjack rilis pada 19 Desember."], ["One player, 8 and 9 December: Engineer, Featherfall, Mace Wielder, then Bouncer and Monarch.", "Another player, 30 November: Mace, Engineer, Bouncer, Lucky, Pearler, then Monarch.", "A player who says they are top 20 puts Mace level with Engineer, depending on the items you get.", "All of these lists are older than Spear and Lumberjack, which came out on 19 December."]) }),
    r(n("Untuk Ranked", "For Ranked"), "Pilih menurut gaya mainmu. Ini saran seorang pemain Grandmaster di Duos, 23 Desember.", "Choose by how you play. This is advice from a Grandmaster player in Duos, 23 December.",
      { butir: n(["Bertahan di pilar sendiri: Engineer.", "Menyerbu lebih dulu: Spear, Mace Wielder, atau Trident.", "Ia tidak menyarankan Bouncer."], ["Holding your own pillar: Engineer.", "Rushing first: Spear, Mace Wielder or Trident.", "They advise against Bouncer."]), kelas: "ranked" }),
    r("Engineer", "Class SECRET. Generatornya terus memberi item, jadi kamu bisa membangun tempat berlindung dan menunggu.", "A SECRET class. Its generators keep handing you items, so you can build cover and wait.",
      { butir: n(["Isinya 1 generator biasa, 1 Super Item Generator, dan 6 cobblestone, menurut seorang pemain.", "Super Item Generator memberi item rare, legendary, atau mythic tiap 2 detik.", "Kedua generator hancur kalau kamu mati.", "Pasang dinding dulu. Generator membuat pemain lain mendatangimu, dan Mace Wielder bisa mengalahkanmu di awal ronde."], ["You get 1 normal generator, 1 Super Item Generator and 6 cobblestone, according to one player.", "The Super Item Generator gives a rare, legendary or mythic item every 2 seconds.", "Both generators break when you die.", "Put up walls first. Generators draw other players to you, and a Mace Wielder can beat you early in the round."]),
        foto: [g("generator", "Generator di atas pilar, dengan dinding wool dan cobblestone di sekelilingnya.", "A generator on a pillar with wool and cobblestone walls around it.")] }),
    r("Mace Wielder", "Class SECRET dengan Mace dan 7 wind charge. Kuat di awal ronde, tapi Mace pecah setelah 3 smash.", "A SECRET class with a Mace and 7 wind charges. Strong early on, but the Mace breaks after 3 smashes.",
      { butir: n(["Mace tidak lagi membunuh dalam 1 pukulan. Yang berbahaya adalah dorongannya dari pilar.", "Begitu Mace pecah, kamu butuh senjata lain dari item yang keluar."], ["The Mace no longer kills in 1 hit. The danger is being knocked off your pillar.", "Once it breaks, you need another weapon from your item drops."]),
        foto: [g("mace-trident", "Kartu Mace Wielder dan Trident menunjukkan isi awalnya.", "The Mace Wielder and Trident cards show their starting items.")], kelas: "weapons-combat" }),
    r("Trident", "Class SECRET dengan Trident dan Water Bucket. Airnya dipakai untuk melontarkan dirimu ke pilar lain.", "A SECRET class with a Trident and a Water Bucket. The water lets you launch yourself to another pillar.",
      { butir: n(["Tiap kill dengan Trident mengisi ulang Bucket, jadi kamu bisa meluncur lagi.", "Pendapat pemain terbagi. Ada yang menaruhnya paling bawah di antara class SECRET, ada yang menganggapnya kuat di awal ronde."], ["Every Trident kill refills your Bucket, so you can launch again.", "Players disagree on it. Some rank it last among SECRET classes, others find it strong early in the round."]), kelas: "weapons-combat" }),
    r("Bouncer", "Class SECRET sejak Update 2.1. Senjatanya knockback stick, yang mendorong lawan jatuh dari pilar.", "A SECRET class since Update 2.1. Its weapon is a knockback stick that pushes people off their pillar.",
      { butir: n(["Paling kuat kalau ada lawan yang muncul di dekatmu.", "Pemain yang menang lebih dari 300 kali dengannya menyarankan pergi ke tengah, lalu mengurung diri."], ["Strongest when someone spawns right next to you.", "A player with more than 300 wins on it suggests going to the middle and boxing yourself in."]) }),
    r("Immortal", "Class SECRET dengan 1 totem. Teks di dalam game: \"A totem. Cheat death once.\"", "A SECRET class with 1 totem. The in-game text reads \"A totem. Cheat death once.\"",
      { butir: n(["Dua pemain menilainya di bawah class yang punya senjata, karena totem membantumu tidak kalah, bukan menang.", "Berguna melawan Bouncer: korbankan totem-mu untuk menjatuhkannya."], ["Two players rate it below classes with a weapon, since a totem helps you not lose rather than win.", "It is useful against a Bouncer: trade your totem for the knockout."]) }),
    r("Monarch", "Pilarmu mendapat lapisan block tambahan. Seorang pemain menyebut isinya juga iron sword dan enchanted apple.", "Your pillar gets an extra layer of blocks. One player says you also start with an iron sword and an enchanted apple.",
      { butir: n(["Sangat kuat di awal ronde tapi lemah di akhir, menurut seorang pemain pada 20 Desember.", "Pemain lain menilainya kurang cocok untuk Ranked Solos."], ["Very strong early but weak late, one player said on 20 December.", "Another player finds it a poor fit for Ranked Solos."]) }),
    r("Pearler", "Class GODLY dengan ender pearl. Lempar ke pilar emas di tengah, lalu pasang 4 block di belakangmu.", "A GODLY class with an ender pearl. Throw it to the gold pillar in the middle, then put 4 blocks behind you.",
      { butir: n(["Di layar, nama itemnya Teleport Orb.", "Kelemahannya: Mace Wielder bisa menyerangmu begitu kamu sampai di tengah."], ["On screen the item is called Teleport Orb.", "The weak spot: a Mace Wielder can hit you as soon as you reach the middle."]) }),
    r("Lucky", "Class GODLY dengan lucky block. Hasilnya acak, tapi seorang pemain mengaku bisa mendapat 5 kill kalau block-nya banyak.", "A GODLY class with lucky blocks. The result is random, but one player says a good batch is worth 5 kills."),
    r("Featherfall", "Kamu jatuh pelan, jadi pukulan yang mendorongmu dari pilar tidak langsung berakibat fatal.", "You fall slowly, so being knocked off your pillar is not instantly fatal.",
      { butir: n(["Dua pemain menyarankannya untuk melawan Mace.", "Seorang pemain Mace membalasnya dengan memukul lawan ke sisi arena yang berlawanan."], ["Two players recommend it against the Mace.", "One Mace player answers by hitting you towards the opposite side of the arena."]) }),
    r(n("Ada class TNT?", "Is there a TNT class?"), "Ada, namanya Bomber, jawab seorang pemain di Discord resminya. Isinya belum kami temukan di sumber resmi.", "Yes, it is called Bomber, one player answered on the official Discord. We have not found its contents in an official source yet."),
    r(n("Spear dan Lumberjack", "Spear and Lumberjack"), "Dua class terbaru, rilis 19 Desember. Developer belum menulis isinya.", "The two newest classes, released on 19 December. The developer has not listed what they contain.",
      { butir: n(["Spear punya jangkauan panjang dan serangan lunge. Pada hari rilis ada yang mengeluh lunge-nya sering gagal.", "Lumberjack memakai axe, yang menurut pemain memberi damage terbesar dan memecah shield."], ["Spear has long reach and a lunge attack. On release day one player complained that the lunge often failed.", "Lumberjack uses an axe, which players say deals the most damage and breaks shields."]), kelas: "weapons-combat" }),
    r(n("Peluang tiap rarity", "Odds for each rarity"), "Class didapat dari spin. Screenshot 23 Desember, dengan 2X Luck menyala, menunjukkan peluang ini untuk spin biasa.", "Classes come from spins. A screenshot from 23 December, with 2X Luck switched on, shows these odds for normal spins.",
      { butir: n(["Common 43,18%, Rare 32,82%, Legendary 18%, Godly 5%, dan Secret 1%.", "Ada penghitung Pity di pojok kanan bawah layar spin."], ["Common 43.18%, Rare 32.82%, Legendary 18%, Godly 5% and Secret 1%.", "There is a Pity counter in the bottom right of the spin screen."]),
        foto: [g("spin-odds", "Peluang spin biasa pada 23 Desember 2026.", "Normal spin odds on 23 December 2026.")] }),
    r(n("Mengunci dan mengganti class", "Locking and switching classes"), "Class yang kamu punya ada di daftar sebelah kiri layar spin. Tekan EQUIP untuk memakainya.", "The classes you own are in the list on the left of the spin screen. Press EQUIP to use one.",
      { butir: n(["LOCK CLASS mengunci class-mu saat kamu spin.", "RANDOM CLASS ada di tombol paling atas."], ["LOCK CLASS keeps your class while you spin.", "RANDOM CLASS is the button at the top."]),
        foto: [g("class-cards", "Tiga class SECRET di kiri dan tiga class GODLY di kanan.", "Three SECRET classes on the left and three GODLY classes on the right.")] }),
  ],
};

const senjata = {
  judul: n("Cara memakai Mace, wind charge, Trident, dan Spear", "How to use the Mace, wind charges, Trident and Spear"),
  ket: n("Dari catatan update resmi, petunjuk tombol di layar, dan tips pemain di Discord resminya, November dan Desember 2026.", "From the official update notes, the on-screen button hints and player tips on the official Discord, November and December 2026."),
  baris: [
    r(n("Tombol dasar di PC", "Basic PC controls"), "Petunjuknya ada di kanan bawah layar, kecuali C, yang ditambahkan developer pada 17 Desember.", "The hints are in the bottom right of the screen, except for C, which the developer added on 17 December.",
      { butir: n(["Klik kanan: melempar atau memasang block.", "Klik kiri: menyerang atau menghancurkan.", "Shift: sneak. Q: membuang item. C: zoom."], ["Right click: throw, or place a block.", "Left click: attack, or break.", "Shift: sneak. Q: drop an item. C: zoom."]) }),
    r(n("Cara terbang dengan wind charge", "How to fly with wind charges"), "Lompat dan lempar pada saat yang sama. Seorang pemain bilang lemparan yang pas membawamu sekitar 7 block ke atas.", "Jump and throw at the same moment. One player says a good throw takes you about 7 blocks up.",
      { langkah: n(["Lihat ke bawah, sedikit ke depan.", "Lari, jangan sneak.", "Lompat dan klik kanan bersamaan.", "Kalau ping-mu di atas 200 ms, klik kanan sedikit sebelum melompat."], ["Look down, tilted slightly forward.", "Run, and don't sneak.", "Jump and right click together.", "If your ping is above 200 ms, right click slightly before you jump."]),
        foto: [g("wind-charge", "Lihat ke bawah, dan lempar wind charge ke block di bawah kakimu.", "Look down and throw the wind charge at the block under your feet.")] }),
    r(n("Kenapa wind charge-ku tidak melontarkan?", "Why doesn't my wind charge lift me?"), "Biasanya waktunya kurang pas, atau lemparannya mengenai tembok.", "Usually the timing is off, or the throw hit a wall.",
      { butir: n(["Arahkan ke lantai, bukan ke tembok di sampingmu.", "Ping tinggi membuat dorongannya terlambat.", "Seorang pemain tersangkut di block kalau melihat lurus ke bawah. Ia harus melihat sedikit di atasnya.", "Tunggu cooldown-nya, sekitar 5 detik menurut seorang pemain."], ["Aim at the floor, not at a wall next to you.", "High ping delays the push.", "One player gets stuck in the block when looking straight down, and has to look slightly above that.", "Wait for the cooldown, about 5 seconds according to one player."]) }),
    r(n("Cara smash dengan Mace", "How to smash with the Mace"), "Mace butuh ketinggian. Naik dulu dengan wind charge, lalu pukul saat kamu jatuh.", "The Mace needs height. Go up with a wind charge first, then hit while you are falling.",
      { butir: n(["Pastikan kamu 2-3 block di atas lawan, lalu pukul tepat sebelum mendarat.", "Mace pecah setelah 3 smash, jadi jangan disia-siakan.", "Incar lawan yang berdiri di tepi. Dorongannya lebih berbahaya daripada damage-nya."], ["Be 2-3 blocks above your target, then hit right before you land.", "The Mace breaks after 3 smashes, so don't waste it.", "Go for players standing near an edge. The knockback is more dangerous than the damage."]) }),
    r(n("Cara melawan Mace Wielder", "How to beat a Mace Wielder"), "Smash-nya tidak langsung membunuh. Usahakan supaya kamu tidak terdorong jatuh, lalu balas saat ia mendarat.", "The smash won't kill you outright. Make sure you can't be knocked off, then hit back when they land.",
      { butir: n(["Pasang cobweb dan 4 block di sekelilingmu, lalu pukul ia jatuh dari pilar.", "Shield juga menahan Mace, menurut seorang pemain pada 22 Desember.", "Bergeraklah tidak beraturan supaya sulit dibidik.", "Bertahanlah melewati 3 smash. Sesudah itu ia kehilangan senjatanya."], ["Place a cobweb and 4 blocks around you, then hit them off the pillar.", "A shield also blocks the Mace, one player said on 22 December.", "Move unpredictably so you are hard to aim at.", "Outlast the 3 smashes. After that they have lost their weapon."]) }),
    r(n("Melempar Trident", "Throwing the Trident"), "Tahan klik kanan untuk mengisi tenaga, lalu lepas. Lemparan yang kena menyambar lawan dengan petir dan membakarnya.", "Hold right click to charge, then let go. A hit strikes the target with lightning and sets them on fire.",
      { butir: n(["Hati-hati: developer menulis Trident hanya bisa dilempar 1 kali.", "Dinding setinggi 2 block cukup untuk menahan lemparannya, kata seorang pemain."], ["Careful: the developer wrote that the Trident is a one-time throw, so you only get 1.", "A wall 2 blocks tall is enough to stop the throw, says one player."]) }),
    r("Riptide", "Di dalam air, lemparan Trident melontarkan dirimu sendiri. Ini cara cepat untuk menyeberang ke pilar lain.", "In water, throwing the Trident launches you instead. It is a fast way across to another pillar.",
      { langkah: n(["Tuang Water Bucket di tempatmu berdiri.", "Tetap di dalam air dan arahkan pandangan ke tujuanmu.", "Tahan klik kanan, lalu lepas."], ["Pour the Water Bucket where you stand.", "Stay in the water and look at where you want to go.", "Hold right click, then let go."]),
        butir: n(["Trident-nya tetap kamu pegang sesudah Riptide. Di luar air, Trident-nya terlempar.", "Sebagian pemain membangun 4 block dulu supaya terbang lebih tinggi. Pemain lain menyebutnya buang-buang block."], ["You keep the Trident after a Riptide. Outside water you throw it away instead.", "Some players build up 4 blocks first to fly higher. Another calls that a waste of blocks."]) }),
    r(n("Combo Trident dan Mace", "Trident and Mace combo"), "Kalau kamu punya keduanya, Trident menggantikan wind charge.", "If you have both, the Trident replaces your wind charge.",
      { langkah: n(["Riptide ke atas lawan.", "Ganti ke Mace saat jatuh dan pukul.", "Ganti lagi ke Trident untuk pukulan terakhir."], ["Riptide above your target.", "Switch to the Mace as you fall and hit.", "Switch back to the Trident for the last hit."]) }),
    r(n("Memakai Spear", "Using the Spear"), "Tahan klik kanan untuk serangan yang lebih kuat, dan datang dari atas supaya damage-nya lebih besar.", "Hold right click for a stronger attack, and come from above for more damage.",
      { butir: n(["Lunge: klik kiri sambil berlari. Pemain lain melakukannya saat melompat, di udara.", "Cooldown lunge tidak terlihat di layar pada hari rilisnya.", "Hati-hati di tepi pilar: seorang pemain 2 kali ditarik balik ke posisi semula sesudah lunge, lalu jatuh.", "Seorang pemain menyarankan jatuh dengan Spear, lalu langsung memukul dengan Mace."], ["Lunge: left click while running. Another player does it in mid-air, after a jump.", "The lunge cooldown was not shown on screen on release day.", "Be careful near the edge: 2 times, one player was pulled back to where they started after a lunge and fell.", "One player suggests falling with the Spear and following up with the Mace right away."]) }),
    r(n("Axe atau sword?", "Axe or sword?"), "Pemain umumnya memilih axe untuk damage dan untuk memecah shield. Sword tetap berguna kalau kamu lebih terbiasa.", "Players mostly pick the axe for damage and for breaking shields. A sword still works if you are more used to it.",
      { butir: n(["Sejak Update 4, axe yang lebih bagus bisa otomatis menggantikan sword-mu. Beberapa pemain mengeluhkannya.", "Kamu bisa mengatur slot tiap jenis item di pengaturan hotbar, tapi belum tentu itu mencegahnya."], ["Since Update 4, a better axe can replace your sword automatically. Several players complained about it.", "You can set the slot for each item type in the hotbar settings, but that may not prevent it."]) }),
    r(n("Cara melawan Bouncer", "How to stop a Bouncer"), "Buat tembok di belakangmu supaya kamu tidak bisa didorong jatuh. Lakukan ini begitu ronde mulai.", "Build a wall behind you so you can't be pushed off. Do it as soon as the round starts.",
      { butir: n(["Buat sudut setinggi 2 block di belakangmu. Seorang pemain langsung mencobanya dan menang melawan Bouncer.", "4 block pertamamu cukup untuk mengurung diri.", "Jangan andalkan jembatan panjang di belakangmu, karena kamu tetap bisa dipukul dari samping.", "Pemain berbeda pendapat apakah shield menahan knockback stick."], ["Make a corner 2 blocks tall behind you. One player tried it right away and beat the Bouncer.", "Your first 4 blocks are enough to box yourself in.", "Don't rely on a long bridge behind you, because you can still be hit sideways.", "Players disagree on whether a shield stops the knockback stick."]) }),
    r("Fireball", "Pakai untuk menghancurkan bangunan lawan dari jauh. Seorang pemain menyarankannya untuk generator milik Engineer. Kalau ada yang terbang ke arahmu, pukul untuk membelokkannya, kata pemain lain.", "Use it to break other players' builds from afar. One player recommends it against an Engineer's generator. If one flies at you, punch it to send it away, says another.",
      { foto: [g("fireball", "Sesaat setelah fireball mengenai pilar emas di tengah arena.", "Just after a fireball hit the gold pillar in the middle of the arena.")] }),
    r(n("Pilar emas di tengah", "The gold pillar in the middle"), "Banyak pemain berusaha sampai di sini lebih dulu. Hitung mundur item berikutnya selalu ada di atas layar.", "Many players try to get here first. The countdown to your next item is always at the top of the screen.",
      { butir: n(["Paling cepat dengan Trident, Pearler, atau wind charge.", "Begitu sampai, pasang block di belakangmu.", "Satu lobby biasa berisi 12 pemain."], ["Trident, Pearler or wind charges are the quickest way.", "Put blocks behind you as soon as you arrive.", "A normal lobby holds 12 players."]),
        foto: [g("arena", "Arena dari atas: pilar pemain mengelilingi pilar emas.", "The arena from above: player pillars surround the gold one.")] }),
  ],
};

const ranked = {
  judul: n("Cara kerja Ranked dan SR", "How Ranked and SR work"),
  ket: n("Dari catatan update resmi, layar di dalam game, dan jawaban admin serta pemain di Discord resminya, Desember 2026.", "From the official update notes, in-game screens and answers from admins and players on the official Discord, December 2026."),
  baris: [
    r(n("Mode dan cara mulai", "Modes and how to start"), "Ranked punya Solos, Duos, dan Trios. Tiap mode punya rank sendiri, jadi kamu bisa Gold di Solos dan Master di Duos.", "Ranked has Solos, Duos and Trios. Each mode has its own rank, so you can be Gold in Solos and Master in Duos.",
      { butir: n(["Teman bisa diundang langsung dari lobby Ranked.", "Duos dan Trios baru mulai kalau timnya penuh. Tanpa teman, game mencarikannya.", "Tim berisi 4 orang belum ada, kata developer pada 12 Desember."], ["You can invite friends straight from the Ranked lobby.", "Duos and Trios only start with full teams. Without a friend, the game finds you a teammate.", "There are no teams of 4 yet, the developer said on 12 December."]),
        foto: [g("ranked-lobby", "Lobby Ranked saat mencari teman satu tim untuk Duos.", "The Ranked lobby while it looks for a Duos teammate.")] }),
    r(n("Berapa SR untuk tiap rank?", "How much SR does each rank need?"), "Tiap rank punya 3 tingkat, dan tiap tingkat butuh 100 SR. Tingkat 3 yang tertinggi.", "Each rank has 3 tiers, and each tier takes 100 SR. Tier 3 is the highest.",
      { butir: n([...barisRank("id"), "Ini hitungan kami dari beberapa layar dan laporan pemain. Developer belum membagikan tabelnya."], [...barisRank("en"), "This is our own calculation from several screens and player reports. The developer has not shared a table."]),
        foto: [g("rank-card", "Grandmaster 2 dengan 1.930 SR, butuh 70 lagi untuk naik.", "Grandmaster 2 with 1,930 SR, 70 short of ranking up.")] }),
    r(n("Dari mana SR datang?", "Where does SR come from?"), "Layar akhir ronde merincinya. Contoh ini dari kemenangan di 2.134 SR.", "The end screen breaks it down. This example is from a win at 2,134 SR.",
      { butir: n(["Victory: +9", "1 Elim: +2", "Survived: +3", "21 Win Streak: +12", "High Rank: -23", "Hasilnya cuma +3 SR."], ["Victory: +9", "1 Elim: +2", "Survived: +3", "21 Win Streak: +12", "High Rank: -23", "That leaves just +3 SR."]),
        foto: [g("sr-breakdown", "Rincian SR sesudah menang, 26 Desember 2026.", "The SR breakdown after a win, 26 December 2026.")] }),
    r(n("Kenapa ada potongan High Rank?", "What is the High Rank deduction?"), "Di rank tinggi, SR-mu dipotong tiap ronde. Pemain melaporkan antara 20 dan 28 SR, dan besarnya tidak selalu mengikuti rank.", "At high ranks, SR is taken off every round. Players report between 20 and 28 SR, and it doesn't always grow with rank.",
      { butir: n(["Karena itu juara 2 di rank tinggi bisa tetap kehilangan SR. Dua pemain melaporkan turun 29 dan 30.", "Menang pun bisa rugi. Dua pemain rank tinggi melaporkan turun 10 dan 1 SR sesudah juara 1.", "Bonus win streak membantu menutup potongan ini."], ["That is why 2nd place can still cost you SR at a high rank. Two players reported losing 29 and 30.", "Even a win can cost you. Two high-rank players reported losing 10 and 1 SR after coming 1st.", "The win streak bonus helps to cover the deduction."]) }),
    r(n("Bonus win streak", "Win streak bonus"), "Menang beruntun menambah SR. Di streak 21 bonusnya +12. Seorang pemain menyebut sekitar +9 di streak 9, dan pemain lain bilang bonusnya dibatasi.", "Winning in a row adds SR. At a streak of 21 the bonus was +12. One player reported about +9 at a streak of 9, and another says it is capped."),
    r(n("Bonus Domination", "Domination bonus"), "Didapat dari banyak kill dalam satu ronde. Admin menyebut 5 kill atau lebih.", "Earned with many kills in one round. An admin says 5 kills or more.",
      { butir: n(["Lobby penuh berisi 12 pemain: 5 kill.", "Lobby berisi 6 pemain: cukup 3 kill, kata seorang pemain."], ["Full lobby of 12 players: 5 kills.", "Lobby of 6 players: 3 kills should be enough, says one player."]) }),
    r("Top 100", "Kamu butuh minimal 1.500 SR untuk masuk daftarnya. Praktiknya jauh lebih tinggi: pada 24 Desember, peringkat 100 di satu mode punya 1.951 SR.", "You need at least 1,500 SR to qualify. In practice it takes far more: on 24 December, number 100 in one mode had 1,951 SR.",
      { butir: n(["Pemain Top 100 mendapat tanda di atas kepala dan di chat, serta cape sendiri."], ["Top 100 players get a tag over their head and in chat, plus their own cape."]) }),
    r(n("Main dengan teman yang rank-nya beda", "Playing with a friend of another rank"), "Selisihnya tidak boleh terlalu jauh. Seorang pemain tidak bisa satu tim dengan teman yang selisihnya lebih dari 800 SR.", "The gap can't be too wide. One player could not team up with a friend more than 800 SR away.",
      { butir: n(["Menaikkan rank temanmu di Solos tidak membantu, karena tiap mode dihitung sendiri.", "Mainkan mode yang sama sampai selisihnya cukup dekat."], ["Raising your friend's Solos rank doesn't help, because each mode counts separately.", "Have them play the same mode until the gap is small enough."]) }),
    r(n("Kenapa lawanku jauh lebih kuat?", "Why are my opponents so much stronger?"), "Game mencari lawan yang rank-nya dekat denganmu. Kalau yang antre sedikit, rank yang berbeda tetap bisa bertemu.", "The game looks for players close to your rank. When few people are queuing, different ranks can still meet.",
      { butir: n(["Angka searching di bawah tiap mode menunjukkan berapa orang yang sedang antre.", "Makin tinggi rank-mu, makin sedikit orang yang antre bersamamu, kata admin."], ["The searching number under each mode shows how many people are in the queue.", "The higher your rank, the fewer people you queue with, says an admin."]) }),
    r(n("Apakah teaming dilarang?", "Is teaming bannable?"), "Di Ranked, ya. Di mode biasa tidak, kata seorang moderator pada 21 Desember.", "In Ranked, yes. In the normal mode it isn't, a moderator said on 21 December.",
      { butir: n(["Rekam kejadiannya, lalu buat tiket di Discord resmi untuk melapor.", "Mau main bareng teman? Pakai Duos atau Trios."], ["Record it and open a ticket on the official Discord to report it.", "Want to play with friends? Use Duos or Trios."]) }),
    r(n("Memberi tanda ke tim", "Pinging for your team"), "Di Duos dan Trios kamu bisa menandai tempat untuk temanmu.", "In Duos and Trios you can mark a spot for your teammates.",
      { butir: n(["PC: Z atau klik tengah mouse.", "Controller: D-pad atas.", "HP: tombol PING."], ["PC: Z or middle mouse.", "Controller: D-pad up.", "Mobile: the PING button."]) }),
    r(n("Apa yang terjadi saat season berakhir?", "What happens when the season ends?"), "Season 1 berakhir 1 Januari 2027. Sesudah itu SR semua pemain kena soft reset. Developer tidak menyebut berapa yang hilang.", "Season 1 ends on 1 January 2027. Everyone's SR then gets a soft reset. The developer has not said how much you lose.",
      { butir: n(["Hadiahnya mengikuti rank tertinggi yang pernah kamu capai.", "Cape rank mengikuti rank-mu saat ini, dan versi Season 1-nya kamu simpan di akhir season. Jadi usahakan tidak turun sebelum itu.", "Daftar hadiah dan hitung mundurnya ada di tab Rewards."], ["Rewards follow the highest rank you reached.", "Rank capes follow your current rank, and you keep a Season 1 version when the season ends. So try not to drop before then.", "The Rewards tab lists the rewards and has a countdown."]) }),
  ],
};
// Satu butir saja tidak boleh berdiri sebagai daftar: gabungkan ke kalimatnya.
for (const b of [...kelas.baris, ...senjata.baris, ...ranked.baris]) if (b.butir?.id.length === 1) { b.id += ` ${b.butir.id[0]}`; b.en += ` ${b.butir.en[0]}`; delete b.butir; }

export const topik = [
  halaman("best-classes", "Best classes", kelas, {
    judul: n("Class terbaik di Towers of Fortune", "Best Classes in Towers of Fortune"),
    topik: n("Engineer, Mace & Peluang Spin", "Engineer, Mace & Spin Odds"),
    kartu: n("Isi tiap class, pilihan pemain, dan peluang spin.", "What each class does, player picks and spin odds."),
    ringkas: n("Class terbaik untuk menyerang dan bertahan, isi tiap class, dan peluang tiap rarity.", "The best classes for attack and defence, what each one starts with, and the odds of every rarity."),
    fakta: [[n("Untuk bertahan", "For defence"), n("Engineer", "Engineer")], [n("Untuk menyerang", "For attack"), n("Mace, Trident, Spear", "Mace, Trident, Spear")], [n("Peluang Secret", "Secret odds"), n("1%, dengan 2X Luck", "1%, with 2X Luck")]],
    utama: { posisi: 15, id: "Class Immortal di layar spin.", en: "The Immortal class on the spin screen." },
  }),
  halaman("weapons-combat", "Weapons & combat", senjata, {
    judul: n("Cara pakai Mace dan wind charge di Towers of Fortune", "How to Use the Mace & Wind Charge in Towers of Fortune"),
    topik: n("Trident & Spear", "Trident & Spear"),
    kartu: n("Terbang, smash, Riptide, dan cara melawan Bouncer.", "Flying, smashing, Riptide and how to stop a Bouncer."),
    ringkas: n("Cara terbang dengan wind charge, smash dengan Mace, Riptide dengan Trident, dan melawan Bouncer.", "How to fly with wind charges, smash with the Mace, Riptide with the Trident and stop a Bouncer."),
    fakta: [[n("Mace", "Mace"), n("Pecah setelah 3 smash", "Breaks after 3 smashes")], [n("Wind charge", "Wind charge"), n("Lompat dan lempar bersamaan", "Jump and throw together")], [n("Riptide", "Riptide"), n("Harus di dalam air", "Only works in water")]],
    utama: { posisi: 45, id: "Fireball terbang ke pilar emas di tengah.", en: "A fireball on its way to the gold pillar in the middle." },
  }),
  halaman("ranked", "Ranked", ranked, {
    judul: n("Panduan Ranked Towers of Fortune", "Towers of Fortune Ranked Guide"),
    topik: n("SR, Rank & Top 100", "SR, Ranks & Top 100"),
    kartu: n("SR tiap rank, bonus, potongan, dan akhir season.", "SR per rank, bonuses, deductions and the season end."),
    ringkas: n("Berapa SR untuk tiap rank, dari mana SR datang, dan apa yang terjadi saat season berakhir.", "How much SR each rank needs, where SR comes from and what happens when the season ends."),
    fakta: [[n("Per tingkat", "Per tier"), n("100 SR", "100 SR")], [n("Syarat Top 100", "Top 100 needs"), n("Minimal 1.500 SR", "At least 1,500 SR")], [n("Season 1 berakhir", "Season 1 ends"), n("1 Januari 2027", "1 January 2027")]],
    utama: { posisi: 45, id: "Lambang Top 100 di akhir ronde Ranked.", en: "The Top 100 emblem after a Ranked round." },
  }),
];
