// Halaman "Powers" di panduan SUPES. Bahan: kartu power di Trello resminya (file ekspor dari pemilik situs, terakhir diubah 25 Des 2026
// 01.09 UTC), patch #updates 25 sampai 27 Des 2026, #sub-announcements 28 Des 2026 yang lebih baru, dan jawaban pemain di #questions. Kalau berbeda, patch yang dipakai.
// The Train ditulis Rare di Trello, tapi Epic di layar affinity dalam game. Tak ada yang diuji di dalam game.
import { g, t } from "./supes-gambar.mjs";

export const power = {
  judul: t("Panduan semua power", "Guide to every power"),
  ket: t(
    "Tombol, cooldown, overboost, dan bonus mastery sembilan power. Dari Trello resmi, 25 Desember 2026, ditambah patch sampai 28 Desember.",
    "Buttons, cooldowns, overboosts and mastery bonuses of all nine powers. From the official Trello, 25 December 2026, plus the patches up to 28 December.",
  ),
  baris: [
    {
      nama: t("Power mana yang paling kuat", "Which power is strongest"),
      id: "Urutan di Trello resmi, sebelum Bomb Site dan Storm dinilai: The Patriot, Soldier Man, Telekinesis, Spider, The Train, Transparent, lalu Jumper.",
      en: "The order on the official Trello, before Bomb Site and Storm were ranked: The Patriot, Soldier Man, Telekinesis, Spider, The Train, Transparent, then Jumper.",
      butir: {
        id: [
          "Spider diperkuat besar-besaran pada 26 Desember, sesudah urutan itu dibuat.",
          "The Patriot juga berubah: diperkuat 26 Desember, lalu lebih mudah ditembak jatuh sejak 27 Desember.",
          "Pemain masih berdebat soal Bomb Site melawan The Patriot. Belum ada jawaban yang disepakati.",
        ],
        en: [
          "Spider was heavily buffed on 26 December, after that order was made.",
          "The Patriot changed too: buffed on 26 December, then easier to shoot down since 27 December.",
          "Players still argue about Bomb Site against The Patriot. There is no agreed answer yet.",
        ],
      },
    },
    {
      nama: t("Cara kerja level dan overboost", "How levels and overboost work"),
      id: "Power punya level 1 sampai 5. Bar-nya ada di kanan bawah layar, dan daftar tombolnya persis di bawah bar itu.",
      en: "A power has levels 1 to 5. The bar sits at the bottom right of the screen, with your buttons listed right below it.",
      butir: {
        id: [
          "Level 5 disebut overboost dan ditandai kotak kuning. Beberapa jurus berubah di level ini.",
          "Serum V menambah level. Mati di tangan pemain lain bisa menguranginya.",
          "Semua power yang bisa terbang boleh membawa pemain lain, asalkan kalian satu crew.",
          "Tombol tiap power bisa diganti di Settings. Tombol yang bentrok ditandai di sana.",
        ],
        en: [
          "Level 5 is called overboost and shows as a yellow box. Several moves change at this level.",
          "Serum V adds a level. Dying to other players can take levels away.",
          "Any power that can fly can pick up other players, as long as you are in the same crew.",
          "You can change the keys of each power in Settings, which also marks keys that clash.",
        ],
      },
      foto: [g("controls-soldier", "Soldier Man di level 5: empat kotak putih, satu kotak kuning, lalu tombolnya", "Soldier Man at level 5: four white boxes, one yellow box, then his buttons")],
    },
    {
      nama: t("Mastery: bonus yang tidak hilang", "Mastery: bonuses you never lose"),
      id: "Setiap power punya 4 rank mastery. XP-nya datang dari bertarung, bepergian memakai power, dan menyelesaikan misi. Mastery tetap tersimpan walau power-nya hilang.",
      en: "Every power has 4 mastery ranks. The XP comes from fighting, travelling with the power and finishing missions. You keep mastery even if you lose the power.",
      butir: {
        id: [
          "Rank 1 di 120 XP: HP pulih 5% lebih cepat, sama untuk semua power.",
          "Rank 2 di 420 XP: bonus 8% khas power-nya, seperti stamina terbang atau jarak jaring.",
          "Rank 3 di 1.200 XP: stun hilang 7% lebih cepat, dan sebagian power membuka jurus baru.",
          "Rank 4 di 3.000 XP: bonus khasnya menjadi 15%, ditambah 6% power damage.",
        ],
        en: [
          "Rank 1 at 120 XP: health recovers 5% faster, the same for every power.",
          "Rank 2 at 420 XP: an 8% bonus that fits the power, such as flight stamina or web range.",
          "Rank 3 at 1,200 XP: stuns wear off 7% faster, and some powers unlock a new move.",
          "Rank 4 at 3,000 XP: the fitting bonus becomes 15%, plus 6% power damage.",
        ],
      },
    },
    {
      nama: "The Patriot (Homelander)",
      id: "Legendary. Terbang, menembakkan laser dari mata, dan mencengkeram leher lawan.",
      en: "Legendary. He flies, fires lasers from his eyes and grabs people by the neck.",
      butir: {
        id: [
          "F terbang. Shift untuk cepat, Space naik, C turun. Menukik ke tanah memberi pendaratan keras.",
          "Klik kiri laser, V clap, R neck grab, T angkat atau robek, Y X-ray sampai 20 detik.",
          "Q Uproot: angkat bongkahan kota lalu lempar, cooldown sekitar 45 detik. Dibuka di genetics lab dengan prestige 1 dan mastery rank 4.",
          "Overboost: terbang jauh lebih cepat setelah ancang-ancang, dan laser menguat di akhir tapi menguras HP-mu.",
          "Sejak 27 Desember ia jatuh kalau kena 45 damage dalam 0,5 detik, jadi rifle pun bisa menjatuhkannya.",
        ],
        en: [
          "F to fly. Shift for speed, Space to go up, C to go down. Diving to the ground gives a heavy landing.",
          "Left click for the laser, V clap, R neck grab, T lift or rip, Y X-ray for up to 20 seconds.",
          "Q Uproot: lift a chunk of the city and throw it, about 45 seconds of cooldown. Unlocked in the genetics lab with prestige 1 and mastery rank 4.",
          "Overboost: much faster flight after a wind-up, and a laser that grows stronger near the end but drains your health.",
          "Since 27 December he falls after 45 damage within 0.5 seconds, so even rifles can bring him down.",
        ],
      },
    },
    {
      nama: "Soldier Man (Soldier Boy)",
      id: "Legendary. Petarung berperisai yang bisa menurunkan level power supe lain.",
      en: "Legendary. A shield fighter who can take power levels away from other supes.",
      butir: {
        id: [
          "F shield field, R shield slam, Shift shield charge, Y shield throw.",
          "V Radiation blast, bisa diarahkan ke atas. G stomp, T angkat atau robek, klik kiri pukul.",
          "Q Super jump: tahan lalu lepas. Dibuka di genetics lab dengan prestige 1 dan mastery rank 4.",
          "Overboost: tahan Radiation blast sampai penuh untuk meledakkan nuke. Supe yang kena kehilangan 1 level. HP dan perisainya juga jauh lebih besar.",
        ],
        en: [
          "F shield field, R shield slam, Shift shield charge, Y shield throw.",
          "V Radiation blast, which can be aimed upwards. G stomp, T lift or rip, left click to punch.",
          "Q Super jump: hold, then let go. Unlocked in the genetics lab with prestige 1 and mastery rank 4.",
          "Overboost: hold Radiation blast until full to set off a nuke. Supes it hits lose 1 level. His health and shield are also much bigger.",
        ],
      },
    },
    {
      nama: "Bomb Site",
      id: "Legendary sejak 24 Desember. Terbang seperti rudal dan meledakkan apa pun yang ditabrak.",
      en: "Legendary since 24 December. He flies like a missile and blows up whatever he hits.",
      butir: {
        id: [
          "F Human missile untuk terbang. Menukik sambil boost memberi ledakan besar, cooldown 20 detik.",
          "V Direct hit: menerjang dan menembus tembok, cooldown 10 detik, bisa dipakai saat terbang.",
          "T Payload: tahan untuk mengisi pukulan, cooldown 12 sampai 28 detik tergantung lama mengisi.",
          "Y Howitzer: tangkap lawan lalu ledakkan, cooldown 14 detik, atau 5 detik kalau meleset.",
          "Overboost: badannya terbakar saat boost, dan ledakan Payload jauh lebih besar.",
          "Tahan E di dekat pemain lain untuk membawanya.",
          "Terbangnya melambat saat HP rendah. Sejak 26 Desember menukik jauh lebih sedikit memotong HP-nya sendiri.",
        ],
        en: [
          "F Human missile to fly. Diving while boosting ends in a huge crash, 20 seconds of cooldown.",
          "V Direct hit: rush forward through walls, 10 seconds of cooldown, usable while flying.",
          "T Payload: hold to charge a punch, 12 to 28 seconds of cooldown depending on the charge.",
          "Y Howitzer: grab someone and explode, 14 seconds of cooldown, or 5 seconds if you miss.",
          "Overboost: he catches fire while boosting, and the Payload explosion is much bigger.",
          "Hold E near another player to carry them.",
          "He flies slower on low health. Since 26 December diving costs him far less of his own health.",
        ],
      },
    },
    {
      nama: "Telekinesis",
      id: "Epic. Mengangkat benda, bangunan, dan pemain, lalu melemparnya.",
      en: "Epic. Lifts objects, buildings and players, then throws them.",
      butir: {
        id: [
          "Tahan klik kiri untuk menangkap. Q dan E mengubah ukuran, V barrier, G stomp.",
          "Saat memegang benda: R lempar, tahan E untuk meremukkan, roda mouse mengatur jarak. Pemain bisa ditahan 4 detik.",
          "T Upheaval: robek tanah lalu lempar batunya. Dibuka di genetics lab dengan prestige 1 dan mastery rank 4.",
          "Overboost: barrier-nya menjadi Infinity, menahan serangan sendiri dan lebih hemat stamina.",
          "Tidak terkena fall damage.",
        ],
        en: [
          "Hold left click to grab. Q and E change the size, V is the barrier, G stomp.",
          "While holding something: R throws, hold E to crush, the mouse wheel sets the distance. A player can be held for 4 seconds.",
          "T Upheaval: rip up the ground and hurl the rocks. Unlocked in the genetics lab with prestige 1 and mastery rank 4.",
          "Overboost: the barrier becomes Infinity, which blocks on its own and uses less stamina.",
          "Takes no fall damage.",
        ],
      },
    },
    {
      nama: "Storm (Stormfront)",
      id: "Epic sejak 24 Desember. Terbang dengan listrik, dan terbangnya memakan charge.",
      en: "Epic since 24 December. She flies on lightning, and flying uses up her charge.",
      butir: {
        id: [
          "F terbang, klik kiri lightning beam, G stomp.",
          "Tahan R untuk mengisi lightning spear, lalu lepas untuk melempar.",
          "Stormquake baru terbuka di mastery rank 4.",
          "Beam-nya bisa mengangkat dan melempar helikopter serta boat kecil.",
          "Overboost memperkuat terbang, beam, dan spear. Sejak 25 Desember ia juga lebih kuat melawan cybernetics dan perisai.",
        ],
        en: [
          "F to fly, left click for the lightning beam, G stomp.",
          "Hold R to charge the lightning spear, then let go to throw it.",
          "Stormquake only unlocks at mastery rank 4.",
          "Her beam can pick up and throw helicopters and small boats.",
          "Overboost improves her flight, beam and spear. Since 25 December she is also stronger against cybernetics and shields.",
        ],
      },
    },
    {
      nama: "Spider",
      id: "Rare. Berayun di antara gedung dan menembakkan jaring.",
      en: "Rare. Swings between buildings and shoots webs.",
      butir: {
        id: [
          "Space memanjat tembok atau langit-langit, E web shot, V web bomb, F web pull, T angkat.",
          "Tahan R untuk membangun jaring.",
          "Bisa berayun ke pemain yang sedang terbang, tanpa harus satu crew, sambil tetap memakai senjata.",
          "Di level maksimal, Spider bisa menghentikan kereta.",
          "Diperkuat 26 Desember: lebih tahan, pukulan lebih keras, swing jauh lebih murah, dan web bomb lebih besar.",
        ],
        en: [
          "Space climbs walls or ceilings, E web shot, V web bomb, F web pull, T lift.",
          "Hold R to build a web.",
          "Can swing onto players who are flying, no crew needed, and still use guns while doing it.",
          "At max level, Spider can stop trains.",
          "Buffed on 26 December: tankier, harder punches, far cheaper swinging and a bigger web bomb.",
        ],
      },
    },
    {
      nama: "The Train (A-Train)",
      id: "Berlari super cepat dan memperlambat waktu. Trello menyebutnya Rare, sedangkan layar affinity menyebutnya Epic.",
      en: "Runs at super speed and slows time. The Trello calls it Rare, while the affinity screen calls it Epic.",
      butir: {
        id: [
          "V menyalakan speed, Shift super speed, Space lompat jauh, Q slow time, C meluncur.",
          "Ground drag terbuka di mastery rank 3.",
          "Awasi detak jantungnya. Kalau dipaksa terus, kamu kena serangan jantung dan jatuh.",
          "Overboost: lari jauh lebih cepat dan terus bertambah kencang.",
          "Speedster Heart dari Sarah membuat detak jantung naik 50% lebih lambat. Ini satu-satunya cyberware untuk pemilik power.",
        ],
        en: [
          "V turns speed on, Shift super speed, Space leap, Q slow time, C slide.",
          "Ground drag unlocks at mastery rank 3.",
          "Watch the heart rate. Push it too far and you have a heart attack and fall.",
          "Overboost: you run much faster and keep gaining speed.",
          "The Speedster Heart from Sarah makes the heart rate rise 50% slower. It is the only cyberware for people with a power.",
        ],
      },
    },
    {
      nama: "Transparent (Translucent)",
      id: "Common. Tekan V untuk menghilang, lalu serang dari belakang.",
      en: "Common. Press V to turn invisible, then strike from behind.",
      butir: {
        id: ["Serangan melee dari belakang memberi bonus 15%, lebih banyak limb damage, dan bleeding.", "Mastery-nya menghemat stamina saat menghilang."],
        en: ["Melee hits from behind get a 15% bonus, more limb damage and bleeding.", "Mastery lowers the stamina cost of staying invisible."],
      },
    },
    {
      nama: "Jumper",
      id: "Common, dan yang paling sering keluar dari Serum V. Tekan V untuk teleport.",
      en: "Common, and the one Serum V gives most often. Press V to teleport.",
      butir: {
        id: ["Panic teleport membawamu kabur saat kena stun atau dijatuhkan.", "Di mastery rank 3, klik kiri ikut memindahkanmu ke lawan."],
        en: ["Panic teleport gets you away when you are stunned or knocked down.", "At mastery rank 3 your left click attacks teleport you too."],
      },
    },
  ],
};
