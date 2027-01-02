// Halaman "Utility" di panduan RIVALS. Angka: infobox tiap utility di robloxrivals.fandom.com (dibaca 31 Des 2026), dibetulkan
// dengan patch notes (Freeze Ray Update 22, Medkit Update 14, Holodome Season 4). Dua sumber berbeda soal sumbu Grenade dan
// radius Freeze Ray; bagian itu ditulis tanpa memilih angka yang belum pasti. Tak ada yang diuji di dalam game.
import { g, t } from "./rivals-gambar.mjs";

export const utility = {
  judul: t("Semua utility, dan kapan memakainya", "Every utility and when to use it"),
  ket: t(
    "Angkanya dari wiki komunitas per 31 Desember 2026, disesuaikan dengan patch notes terbaru. Kami belum mengujinya di dalam game.",
    "Numbers come from the community wiki as of 31 December 2026, matched against the newest patch notes. We have not tested them in the game.",
  ),
  baris: [
    {
      nama: t("Utility mana yang dibeli dulu?", "Which utility should you buy first?"),
      id: "Grenade gratis sudah cukup untuk minggu pertama. Tambah satu utility murah yang menjawab masalahmu.",
      en: "The free Grenade is enough for your first week. Add one cheap utility that solves your problem.",
      langkah: {
        id: [
          "Sering mati oleh Sniper? Smoke Grenade, 10 Key.",
          "Sering kalah saat masuk ruangan? Flashbang, 15 Key.",
          "Main berdua atau bertiga? War Horn, 30 Key. Seluruh tim ikut lebih cepat.",
          "Main 1v1? Freeze Ray (45 Key), untuk menghentikan lawan yang maju terus.",
          "Tabung untuk Medkit (300 Key) kalau kamu serius main Ranked.",
          "Jump Pad tidak perlu Key. Kumpulkan 9 Jump Shard sambil bermain.",
        ],
        en: [
          "Snipers keep killing you? The Smoke Grenade, 10 Keys.",
          "Losing fights when you enter a room? The Flashbang, 15 Keys.",
          "Playing in twos or threes? The War Horn, 30 Keys. It speeds up the whole team.",
          "Playing 1v1? The Freeze Ray (45 Keys), to stop enemies who keep rushing.",
          "Save for the Medkit (300 Keys) if you are serious about Ranked.",
          "The Jump Pad costs no Keys. Collect 9 Jump Shards while you play.",
        ],
      },
    },
    {
      nama: t("Grenade (gratis)", "Grenade (free)"),
      id: "Utility awal, dan tetap berguna sampai rank tinggi karena bisa dipakai untuk boost.",
      en: "The starting utility, and still useful at high ranks because you can boost with it.",
      butir: {
        id: ["75 damage dalam radius 16 studs. Itu setengah HP lawan.", "Cooldown 30 detik.", "Tahan dulu di tangan, lalu lempar terlambat, supaya lawan tidak sempat lari."],
        en: ["75 damage in a 16 stud radius. That is half an enemy's health.", "30 second cooldown.", "Hold it in your hand first and throw late, so enemies have no time to run."],
      },
    },
    {
      nama: t("Smoke Grenade (10 Key)", "Smoke Grenade (10 Keys)"),
      id: "Menutup garis pandang dan memadamkan api. Jawaban termurah untuk Sniper dan Flamethrower.",
      en: "Blocks sightlines and puts out fire. The cheapest answer to Snipers and Flamethrowers.",
      butir: {
        id: ["3 smoke, masing-masing beradius 24 studs selama 15 detik.", "Semua orang di dalamnya tidak bisa melihat sama sekali, termasuk kamu dan timmu.", "Smoke kedua di tempat yang sama memperbesar awannya.", "Tidak bisa dipakai di Free For All dan Team Deathmatch."],
        en: ["3 smokes, each with a 24 stud radius for 15 seconds.", "Everyone inside is completely blinded, including you and your team.", "A second smoke in the same spot makes the cloud bigger.", "You cannot use it in Free For All or Team Deathmatch."],
      },
    },
    {
      nama: t("Flashbang (15 Key)", "Flashbang (15 Keys)"),
      id: "Membutakan lawan 3 detik. Kesalahan paling umum adalah ikut buta sendiri.",
      en: "Blinds enemies for 3 seconds. The most common mistake is blinding yourself too.",
      butir: {
        id: ["2 Flashbang, meledak 1,5 detik setelah dilempar.", "Lempar lurus ke atas, lalu tetap lihat ke depan. Lawan yang menghadapmu buta, kamu dan timmu tidak.", "Menghilangkan efeknya dengan cheat berujung ban permanen.", "Tidak bisa dipakai di Free For All atau Team Deathmatch."],
        en: ["2 Flashbangs that go off 1.5 seconds after you throw them.", "Throw it straight up and keep looking ahead. Enemies facing you go blind, you and your team do not.", "Removing the effect with cheats leads to a permanent ban.", "You cannot use it in Free For All or Team Deathmatch."],
      },
    },
    {
      nama: t("Molotov (25 Key)", "Molotov (25 Keys)"),
      id: "Membakar area untuk menutup jalur atau mengusir lawan dari sudut.",
      en: "Burns an area to close off a path or force an enemy out of a corner.",
      butir: {
        id: ["25 damage per detik dalam radius 16 studs selama 7 detik.", "Cooldown 30 detik.", "Api memecahkan es Freeze Ray, jadi jangan dipakai bersamaan."],
        en: ["25 damage per second in a 16 stud radius for 7 seconds.", "30 second cooldown.", "Fire breaks a Freeze Ray's ice, so do not use both at once."],
      },
    },
    {
      nama: t("War Horn (30 Key)", "War Horn (30 Keys)"),
      id: "Seluruh tim bergerak 25% lebih cepat selama 6 detik. Paling berguna di awal ronde.",
      en: "Your whole team moves 25% faster for 6 seconds. It helps most at the start of a round.",
      butir: {
        id: ["Cooldown 45 detik, jadi biasanya sekali per ronde.", "Tiup sebelum slide jump atau rocket jump, karena boost-nya ikut bertambah jauh.", "Tidak bisa dipakai di Free For All dan Team Deathmatch."],
        en: ["45 second cooldown, so usually once per round.", "Blow it before a slide jump or rocket jump, because your boost carries further.", "You cannot use it in Free For All or Team Deathmatch."],
      },
    },
    {
      nama: t("Satchel (35 Key)", "Satchel (35 Keys)"),
      id: "Tiga peledak yang kamu nyalakan sendiri. Bisa jadi jebakan, atau pendorong untuk melompat jauh.",
      en: "Three charges that you set off yourself. They work as a trap or as a push for long jumps.",
      butir: {
        id: ["50 damage kalau menempel di permukaan, 25 kalau meledak di udara. Radius 12 studs.", "Tempelkan di pintu yang pasti dilewati lawan, lalu tekan tombol aim.", "Satchel yang tidak dinyalakan bertahan 1 menit 30 detik.", "Bisa menempel di Riot Shield teman."],
        en: ["50 damage when stuck to a surface, 25 when it goes off in the air. 12 stud radius.", "Stick them on a doorway the enemy has to use, then press the aim button.", "Charges you do not set off last 1 minute 30 seconds.", "They also stick to a teammate's Riot Shield."],
      },
    },
    {
      nama: t("Holodome (40 Key)", "Holodome (40 Keys)"),
      id: "Kubah yang menahan tembakan selama 15 detik. Ia mendarat di tempat yang kamu bidik, dan pratinjaunya menunjukkan titiknya.",
      en: "A dome that stops shots for 15 seconds. It lands where you aim, and a preview shows the spot.",
      butir: {
        id: ["Lawan bisa berjalan masuk, jadi siapkan Shotgun atau melee.", "Proyektor di tengahnya cuma punya 25 HP. Kalau pecah, kubahnya hilang.", "RPG dan Flamethrower tetap bisa menembusnya.", "Pakai untuk menyeberangi area terbuka atau memulihkan HP dengan Medkit teman."],
        en: ["Enemies can walk in, so keep a Shotgun or melee ready.", "The projector in the middle has only 25 health. Break it and the dome is gone.", "The RPG and Flamethrower still get through.", "Use it to cross open ground or to give a teammate time to heal."],
      },
      foto: [g("holodome", "Holodome melindungi satu pemain, dari art official Season 4", "A Holodome protecting one player, from the official Season 4 art")],
    },
    {
      nama: t("Freeze Ray (45 Key)", "Freeze Ray (45 Keys)"),
      id: "Membekukan lawan sampai 4 detik. Ini alat untuk mengatur posisi, bukan untuk eliminasi instan.",
      en: "Freezes enemies for up to 4 seconds. It is a tool to win position, not an instant elimination.",
      butir: {
        id: ["Damage apa pun langsung memecahkan esnya.", "Damage dipotong setengah selama lawan beku dan 1 detik sesudahnya.", "Setelah esnya hilang, lawan masih 50% lebih lambat selama 2,5 detik.", "Kamu juga bisa membekukan diri sendiri, jadi jangan tembak terlalu dekat."],
        en: ["Any damage breaks the ice at once.", "Damage is halved while the enemy is frozen and for 1 second after.", "Once the ice is gone, the enemy is still 50% slower for 2.5 seconds.", "You can freeze yourself too, so do not fire it too close."],
      },
      foto: [g("freeze-ray", "Freeze Ray, dari art official gamenya", "The Freeze Ray, from the game's official art")],
    },
    {
      nama: t("Jump Pad (9 Jump Shard)", "Jump Pad (9 Jump Shards)"),
      id: "Gratis, tapi harus dicari. Lokasi semua Jump Shard ada di tabel panduan utama.",
      en: "Free, but you have to find it. The main guide has a table with every Jump Shard location.",
      butir: {
        id: ["3 Jump Pad per ronde, masing-masing bertahan 90 detik.", "Semua orang bisa memakainya, juga lawan.", "Shard tidak muncul di Private Server."],
        en: ["3 Jump Pads, each lasting 90 seconds.", "Anyone can use them, enemies too.", "The shards do not appear in Private Servers."],
      },
    },
    {
      nama: t("Subspace Tripmine (250 Key)", "Subspace Tripmine (250 Keys)"),
      id: "Ranjau yang tidak terlihat lawan. Menginjaknya langsung mengeliminasi pemain dengan HP penuh.",
      en: "A mine enemies cannot see. Stepping on it eliminates a full-health player.",
      butir: {
        id: ["150 damage untuk yang menginjak, dalam radius 12 studs.", "Kamu membawa 2 dan bisa memasang paling banyak 3.", "Ranjaumu sendiri tidak melukaimu, malah melontarkanmu tinggi. Bagus dengan Sniper.", "Tidak bisa dipakai di Arcade Server."],
        en: ["150 damage to whoever steps on it, with a 12 stud radius.", "You carry 2 and can have at most 3 placed.", "Your own mine does not hurt you. It throws you high into the air, which is great with a Sniper.", "You cannot use it in Arcade Servers."],
      },
    },
    {
      nama: t("Medkit (300 Key)", "Medkit (300 Keys)"),
      id: "Satu-satunya utility yang memulihkan HP. Ada dua jenis: lama dan cepat.",
      en: "The one utility that heals you. It has two modes: long and quick.",
      butir: {
        id: ["Lama: 70 HP dalam 6 detik. Cepat: 25 HP dalam 0,45 detik.", "Terkena tembakan atau mengganti senjata membatalkannya. Damage bertahap seperti api tidak.", "Cooldown 90 detik, kecepatan gerak -10% saat dipegang."],
        en: ["Long: 70 HP in 6 seconds. Quick: 25 HP in 0.45 seconds.", "Getting shot or switching weapons cancels it. Damage over time, such as fire, does not.", "90 second cooldown, -10% move speed while you hold it."],
      },
    },
    {
      nama: t("Apakah Medkit wajib untuk Ranked?", "Is the Medkit a must for Ranked?"),
      id: "Tidak wajib. Tapi beberapa pemain memasukkannya ke loadout Ranked, dan ada juga yang mem-ban-nya.",
      en: "No. But some players put it in their Ranked loadout, and others ban it.",
      butir: {
        id: ["Nilainya paling besar di 1v1: 70 HP hampir setengah dari HP penuh.", "Di 2v2 dan 3v3, War Horn dan Holodome membantu seluruh tim dengan harga jauh lebih murah.", "Siapkan utility kedua, karena Medkit-mu bisa hilang di tahap ban."],
        en: ["It is worth most in 1v1: 70 HP is almost half of full health.", "In 2v2 and 3v3 the War Horn and Holodome help the whole team for far fewer Keys.", "Have a second utility ready, because you can lose the Medkit in the ban phase."],
      },
    },
    {
      nama: t("Warpstone (400 Key)", "Warpstone (400 Keys)"),
      id: "Lempar batunya, lalu kamu berpindah ke tempat ia mendarat.",
      en: "Throw the stone and you teleport to where it lands.",
      butir: {
        id: ["Sejak Season 4 kamu bisa berpindah saat batunya masih di udara.", "Cooldown 30 detik.", "Simpan untuk kabur, atau untuk naik ke atap di Docks dan Station."],
        en: ["Since Season 4 you can teleport while the stone is still in the air.", "30 second cooldown.", "Save it to escape, or to get onto the roofs of Docks and Station."],
      },
    },
    {
      nama: t("Grappler (575 Key)", "Grappler (575 Keys)"),
      id: "Kait untuk naik ke dinding dalam sekejap, atau menarik lawan ke arahmu.",
      en: "A hook that zips you up walls, or drags an enemy to you.",
      butir: {
        id: ["Jangkauan 100 studs, cooldown 8 detik, dan cuma 1 detik kalau meleset.", "Lawan yang kena tertahan sekitar 0,8 detik. Langsung sambung dengan Shotgun. Ia akan menghadapmu, jadi backstab Knife tidak bisa.", "Sejak Season 4 ia memberi 1 double jump.", "Kecepatan gerak -10% saat dipegang."],
        en: ["100 stud range, 8 second cooldown, and just 1 second if you miss.", "A hooked enemy is stunned for about 0.8 seconds. Follow up at once with a Shotgun. They turn to face you, so a Knife backstab will not work.", "Since Season 4 it gives 1 double jump.", "-10% move speed while you hold it."],
      },
      foto: [g("grappler", "Kait Grappler ditembakkan ke lawan, dari art official", "The Grappler's hook fired at an enemy, from the official art")],
    },
  ],
};
