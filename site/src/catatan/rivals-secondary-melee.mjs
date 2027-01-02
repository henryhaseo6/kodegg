// Halaman "Secondary & Melee" di panduan RIVALS. Angka: infobox tiap senjata di robloxrivals.fandom.com (dibaca 31 Des 2026),
// dibetulkan dengan patch notes yang lebih baru (Shorty Update 24, Energy Pistols Update 19, Maul Update 22). Perubahan Knife dan
// Uzi (Update 26) cuma ada di halaman senjatanya. Pendapat pemain: #rivals-discussion Discord resminya, 30 dan 31 Des 2026.
import { g, t } from "./rivals-gambar.mjs";

export const kedua = {
  judul: t("Semua secondary dan melee, dan mana yang dibeli dulu", "Every secondary and melee weapon, and what to buy first"),
  ket: t(
    "Angkanya dari wiki komunitas per 31 Desember 2026, disesuaikan dengan patch notes terbaru. Di duel kamu punya 150 HP. Kami belum mengujinya di dalam game.",
    "Numbers come from the community wiki as of 31 December 2026, matched against the newest patch notes. In duels you have 150 HP. We have not tested them in the game.",
  ),
  baris: [
    {
      nama: t("Yang dibeli dulu", "What to buy first"),
      id: "Melee mengubah permainanmu lebih banyak daripada secondary, karena di situlah dash dan deflect. Ini urutan kami.",
      en: "A melee weapon changes your game more than a secondary, because that is where the dash and deflect are. This is our order.",
      langkah: {
        id: [
          "Fists sudah gratis dan memberi double jump. Pakai dulu, jangan buru-buru menggantinya.",
          "Beli Spray (5 Key) kalau lawanmu sering memakai Katana atau Riot Shield. Pelurunya menembus keduanya.",
          "Tabung 40 Key untuk Scythe. Dash-nya bisa ke segala arah tiap 4 detik, berguna dengan primary apa pun.",
          "Sesudah itu pilih secondary menurut jarak: Shorty (20 Key) untuk dekat, Revolver (25 Key) untuk menengah.",
          "Secondary Prime yang layak ditabung adalah Exogun (350 Key), karena aim-nya mudah dan tidak bisa ditangkis.",
        ],
        en: [
          "Fists are free and give you a double jump. Use them first and do not rush to replace them.",
          "Buy the Spray (5 Keys) if your enemies often use a Katana or Riot Shield. Its bullets go through both.",
          "Save 40 Keys for the Scythe. It dashes in any direction every 4 seconds and helps with every primary.",
          "After that, pick a secondary by range: the Shorty (20 Keys) for close up, the Revolver (25 Keys) for medium range.",
          "The Prime secondary worth saving for is the Exogun (350 Keys), because it is easy to aim and cannot be blocked.",
        ],
      },
    },
    {
      nama: t("Handgun (gratis)", "Handgun (free)"),
      id: "Secondary awal. Harus diklik tiap tembakan, tapi keluarnya cepat sekali, hanya 0,20 detik.",
      en: "The starting secondary. You click for every shot, but it comes out very fast, in just 0.20 seconds.",
      butir: {
        id: ["Damage 12 sampai 50 studs, lalu 6 di 100 studs. Headshot 15.", "13 peluru, reload 1,06 detik. Pas untuk menghabisi lawan saat primary-mu kosong, karena lebih cepat daripada reload."],
        en: ["12 damage up to 50 studs, then 6 at 100 studs. Headshots deal 15.", "13 rounds, 1.06 second reload. Ideal for finishing an enemy when your primary is empty, because it beats reloading."],
      },
    },
    {
      nama: t("Spray (5 Key)", "Spray (5 Keys)"),
      id: "Senjata termurah di game, dan jawaban termurah untuk Katana dan Riot Shield.",
      en: "The cheapest weapon in the game, and the cheapest answer to a Katana or Riot Shield.",
      butir: {
        id: ["5 peluru per burst, 8 damage per peluru dari dekat dan 4 di 100 studs.", "30 peluru, jeda burst 0,50 detik, kecepatan gerak +5%.", "Lawan dengan HP penuh butuh 4 burst ke badan."],
        en: ["5 rounds per burst, 8 damage each up close and 4 at 100 studs.", "30 rounds, 0.50 seconds between bursts, +5% move speed.", "A full-health enemy takes 4 bursts to the body."],
      },
      foto: [g("spray", "Spray menembak dua lawan, dari art official gamenya", "The Spray firing at two enemies, from the game's official art")],
    },
    {
      nama: t("Flare Gun (10 Key)", "Flare Gun (10 Keys)"),
      id: "Api kecil untuk menutup jalur. Flare lawan berwarna merah dan flare timmu hijau, jadi kamu tahu mana yang harus dihindari.",
      en: "A small fire to close off a path. Enemy flares are red and your team's are green, so you know which to avoid.",
      butir: {
        id: ["50 damage per detik dalam radius 8 studs, ditambah 25 dari api yang tersisa di lawan.", "Cuma 1 flare per reload dan 2 cadangan, jadi jangan dibuang untuk menebak."],
        en: ["50 damage per second in an 8 stud radius, plus 25 from the fire that keeps burning on the enemy.", "Only 1 flare per reload and 2 in reserve, so do not waste them on guesses."],
      },
    },
    {
      nama: t("Shorty (20 Key)", "Shorty (20 Keys)"),
      id: "Shotgun kecil dengan 2 peluru. Kalau keduanya kena dari dekat, lawan langsung habis.",
      en: "A small shotgun with 2 shells. If both land up close, the enemy is gone.",
      butir: {
        id: ["10 pellet dengan 8 damage, jadi sampai 80 per tembakan. Headshot 12 per pellet.", "Kekuatan penuhnya cuma sampai 10 studs, dan turun ke 4,5 per pellet di 20 studs.", "Reload 1,70 detik. Sesudah 2 tembakan, langsung ganti ke melee."],
        en: ["10 pellets of 8 damage, so up to 80 per shot. Headshots deal 12 per pellet.", "It has full power only up to 10 studs, and drops to 4.5 per pellet at 20 studs.", "1.70 second reload. After 2 shots, switch straight to your melee."],
      },
    },
    {
      nama: t("Uzi (20 Key)", "Uzi (20 Keys)"),
      id: "Otomatis dan ringan, cocok kalau primary-mu cuma punya sedikit peluru seperti Sniper atau Crossbow.",
      en: "Automatic and light, a good partner for primaries with few rounds such as the Sniper or Crossbow.",
      butir: {
        id: ["Damage 8 sampai 50 studs, lalu 4 di 125 studs. Batas itu 100 studs sebelum Update 26.", "27 peluru, satu tiap 0,07 detik, reload 1,50 detik.", "Pelurunya sedikit menyebar, jadi jangan dipakai dari jauh."],
        en: ["8 damage up to 50 studs, then 4 at 125 studs. That limit was 100 studs before Update 26.", "27 rounds, one every 0.07 seconds, 1.50 second reload.", "Its bullets spread a little, so do not rely on it from far away."],
      },
    },
    {
      nama: t("Revolver (25 Key)", "Revolver (25 Keys)"),
      id: "Secondary dengan damage per peluru yang besar, juga dari jarak menengah.",
      en: "A secondary that hits hard with every round, even at medium range.",
      butir: {
        id: ["Damage 30 sampai 75 studs, lalu 15 di 150 studs. Headshot 40, jadi 4 headshot cukup.", "Tombol aim menembakkan semua sisa peluru, satu tiap 0,15 detik. Pakai dari dekat saja.", "6 peluru, reload 1,80 detik. Reload di tengah fanning membatalkannya."],
        en: ["30 damage up to 75 studs, then 15 at 150 studs. Headshots deal 40, so 4 of them are enough.", "The aim button fires all remaining rounds, one every 0.15 seconds. Use it up close only.", "6 rounds, 1.80 second reload. Reloading in the middle of fanning cancels it."],
      },
      foto: [g("revolver", "Duel Revolver di mode Swift Standoff, dari art official", "A Revolver duel in the Swift Standoff mode, from the official art")],
    },
    {
      nama: t("Daggers (30 Key)", "Daggers (30 Keys)"),
      id: "Pisau lempar dengan double jump dan kecepatan gerak +10%. Pilihan utama kalau kamu suka bergerak.",
      en: "Throwing knives with a double jump and +10% move speed. The main pick if you love to move.",
      butir: {
        id: ["2 pisau per lemparan, 20 damage masing-masing, 40 kalau kena kepala.", "Tidak bisa dipantulkan Katana.", "Bersama Fists dan Bow, kamu bisa quadruple jump."],
        en: ["2 knives per throw, 20 damage each, 40 on a headshot.", "A Katana cannot deflect them.", "With Fists and a Bow you can do a quadruple jump."],
      },
    },
    {
      nama: t("Slingshot (300 Key)", "Slingshot (300 Keys)"),
      id: "Peluru karet yang memantul, untuk ruangan sempit. Lemah di tempat terbuka.",
      en: "Bouncing pellets for tight rooms. Weak out in the open.",
      butir: {
        id: ["8 damage per peluru, 12 kalau kena kepala, satu tiap 0,10 detik.", "99 peluru dan kecepatan gerak +10%.", "Tidak bisa dipantulkan Katana."],
        en: ["8 damage per pellet, 12 on a headshot, one every 0.10 seconds.", "99 rounds and +10% move speed.", "A Katana cannot deflect it."],
      },
    },
    {
      nama: t("Exogun (350 Key)", "Exogun (350 Keys)"),
      id: "Tembakan energi yang meledak kecil, jadi meleset sedikit pun masih kena. Wiki menyebutnya salah satu secondary terbaik.",
      en: "Energy shots with a small blast, so a near miss still counts. The wiki calls it one of the best secondaries.",
      butir: {
        id: ["Kena langsung 20 damage, ledakannya 10 dalam radius sekitar 6 studs. Dari 60 sampai 280 studs turun jadi 4 dan 2.", "6 tembakan, jeda 0,28 detik, reload cuma 0,65 detik.", "Tidak bisa dipantulkan Katana dan tidak ditahan Riot Shield.", "Seorang pemain di Discord resminya memasangkannya dengan Wildcat atau Permafrost."],
        en: ["20 damage on a direct hit, 10 from the blast in a radius of about 6 studs. From 60 to 280 studs these fall to 4 and 2.", "6 shots, 0.28 seconds apart, and a reload of just 0.65 seconds.", "A Katana cannot deflect it and a Riot Shield does not stop it.", "One player on the official Discord pairs it with the Wildcat or Permafrost."],
      },
    },
    {
      nama: t("Energy Pistols (400 Key)", "Energy Pistols (400 Keys)"),
      id: "Dua pistol dengan peluru tak terbatas. Bagus untuk mengejar lawan yang HP-nya tinggal sedikit.",
      en: "Two pistols with unlimited ammo. Good for chasing enemies who are low on health.",
      butir: {
        id: ["2,1 damage per tembakan, satu tiap 0,03 detik. Itu sekitar 70 damage per detik.", "Lawan dengan HP penuh butuh sekitar 2 detik tembakan yang terus kena."],
        en: ["2.1 damage per shot, one every 0.03 seconds. That is about 70 damage per second.", "A full-health enemy takes about 2 seconds of steady hits."],
      },
    },
    {
      nama: t("Cara memakai Warper (650 Key)", "How to use the Warper (650 Keys)"),
      id: "Warper tidak memberi damage. Gunanya membuat dua portal, untuk kabur atau muncul di belakang lawan.",
      en: "The Warper deals no damage. It makes two portals, to escape or to show up behind the enemy.",
      langkah: {
        id: [
          "Tembakkan portal pertama di tempat aman, misalnya di balik cover.",
          "Tembakkan portal kedua dengan tombol aim, dekat tempatmu akan bertarung.",
          "Masuk saat kamu tertekan. Kamu keluar di tempat aman dengan sedikit dorongan ke depan.",
          "Pasang lagi, karena kedua portal hilang setelah dipakai.",
        ],
        en: [
          "Fire the first portal somewhere safe, for example behind cover.",
          "Fire the second one with the aim button, close to where you will fight.",
          "Step in when you are under pressure. You come out in safety with a small push forward.",
          "Place them again, because both portals disappear after use.",
        ],
      },
    },
    {
      nama: t("Fists (gratis)", "Fists (free)"),
      id: "Melee gratis dengan double jump. Seorang pemain menyebutnya melee yang cocok dengan loadout apa pun.",
      en: "The free melee with a double jump. One player says it fits any loadout.",
      butir: {
        id: ["30 damage tiap 0,35 detik, jadi 5 pukulan untuk HP penuh.", "Kecepatan gerak +5%."],
        en: ["30 damage every 0.35 seconds, so 5 punches for a full-health enemy.", "+5% move speed."],
      },
    },
    {
      nama: t("Chainsaw (15 Key)", "Chainsaw (15 Keys)"),
      id: "Melee berbayar termurah, dan yang paling cepat menghabisi lawan kalau kamu berhasil menempel.",
      en: "The cheapest paid melee, and the fastest way to take someone down once you reach them.",
      butir: {
        id: ["60 damage per ayunan, 3 ayunan untuk HP penuh.", "Tahan tombol aim: kecepatan +85% dan 180 damage per detik selama baterainya ada.", "Tanpa kemampuan itu kamu 10% lebih lambat. Ingat, Shotgun kuat di jarak yang sama."],
        en: ["60 damage per swing, 3 swings for a full-health enemy.", "Hold the aim button: +85% speed and 180 damage per second while the battery lasts.", "Without it you move 10% slower. Remember that Shotguns are strong at the same range."],
      },
    },
    {
      nama: t("Knife (20 Key)", "Knife (20 Keys)"),
      id: "Tusukan dari belakang langsung mengeliminasi. Kecepatan gerak +10% membantumu sampai ke sana.",
      en: "A stab from behind eliminates at once. +10% move speed helps you get there.",
      butir: {
        id: ["Serangan biasa 40 damage. Backstab hanya lewat serangan berat, dengan tombol aim.", "Jangkauan serangan berat naik dari 7 jadi 8 studs di Update 26.", "Riot Shield melindungi punggung lawan, tapi dari sudut tertentu backstab masih bisa masuk."],
        en: ["A normal hit deals 40 damage. You only backstab with the heavy attack, on the aim button.", "The heavy attack's reach went from 7 to 8 studs in Update 26.", "A Riot Shield covers the enemy's back, though a backstab can still get through from some angles."],
      },
      foto: [g("knife", "Knife dengan salah satu skin-nya, dari art official", "The Knife wearing one of its skins, from the official art")],
    },
    {
      nama: t("Scythe (40 Key)", "Scythe (40 Keys)"),
      id: "Melee paling serbaguna karena dash-nya: untuk mendekat, kabur, atau kembali ke map saat kamu hampir jatuh.",
      en: "The most flexible melee because of its dash: to close in, to escape, or to get back when you are about to fall.",
      butir: {
        id: ["35 damage tiap 0,70 detik. Sebagai senjata ia biasa saja.", "Dash ke arah pandanganmu tiap 4 detik.", "Dua task pemula meminta Scythe di Shooting Range, jadi kamu bisa mencobanya sebelum membeli."],
        en: ["35 damage every 0.70 seconds. As a weapon it is average.", "Dash where you look every 4 seconds.", "Two beginner tasks ask for the Scythe in the Shooting Range, so you get to try it before you buy."],
      },
    },
    {
      nama: t("Katana (45 Key)", "Katana (45 Keys)"),
      id: "Memantulkan peluru kembali ke penembaknya dengan damage yang sama. Ada pemain yang mem-ban senjata ini di Ranked.",
      en: "Sends bullets back at the shooter with the same damage. Some players ban it in Ranked.",
      butir: {
        id: ["45 damage tiap 0,70 detik, 4 tebasan untuk HP penuh.", "Deflect aktif 1 detik, sekali tiap 4 detik. Bilahnya berkilau sebentar, jadi lawan bisa melihatnya.", "Pakai saat Sniper akan menembak, bukan terus-menerus."],
        en: ["45 damage every 0.70 seconds, 4 slashes for a full-health enemy.", "Deflect lasts 1 second, once every 4 seconds. The blade glints briefly, so enemies can see it.", "Use it when a Sniper is about to fire, not all the time."],
      },
    },
    {
      nama: t("Yang menembus Katana dan Riot Shield", "What gets past a Katana or Riot Shield"),
      id: "Kalau tembakanmu terus dipantulkan, ganti senjatanya, bukan aim-mu.",
      en: "If your shots keep coming back, change the weapon, not your aim.",
      butir: {
        id: [
          "Tidak bisa dipantulkan Katana: Spray, Exogun, Bow, Crossbow, Daggers, Slingshot, Paintball Gun, api, ledakan, dan serangan melee.",
          "Tidak ditahan Riot Shield: Spray, Exogun, Distortion, api seperti Flamethrower dan Molotov, dan ledakan seperti RPG dan Grenade.",
          "Efek freeze dan slow dari Permafrost menembus keduanya.",
          "Spray (5 Key) ada di kedua daftar, dan itu pilihan termurah.",
        ],
        en: [
          "A Katana cannot deflect: Spray, Exogun, Bow, Crossbow, Daggers, Slingshot, Paintball Gun, fire, explosions and melee attacks.",
          "A Riot Shield does not stop: Spray, Exogun, Distortion, fire such as the Flamethrower and Molotov, and explosions such as the RPG and Grenade.",
          "The Permafrost's freeze and slow get past both.",
          "The Spray (5 Keys) is on both lists, and it is the cheapest option.",
        ],
      },
    },
    {
      nama: t("Riot Shield (45 Key)", "Riot Shield (45 Keys)"),
      id: "Tameng 500 HP. Saat tidak dipegang, ia tetap melindungi punggungmu, termasuk dari sebagian besar backstab.",
      en: "A shield with 500 health. Even when you are not holding it, it covers your back, including against most backstabs.",
      butir: {
        id: ["Pukulannya 25 damage dan mendorong lawan.", "Kecepatan gerak -10% saat dipegang.", "Tidak bisa dipakai di Free For All dan Team Deathmatch."],
        en: ["Hitting with it deals 25 damage and knocks enemies back.", "-10% move speed while you hold it.", "You cannot use it in Free For All or Team Deathmatch."],
      },
      foto: [g("riot-shield", "Riot Shield menahan beberapa lawan, dari art official", "A Riot Shield holding off several enemies, from the official art")],
    },
    {
      nama: t("Battle Axe (50 Key)", "Battle Axe (50 Keys)"),
      id: "Melee Standard termahal. Tiga ayunan cukup, dan putarannya mengenai semua lawan di sekitarmu.",
      en: "The most expensive Standard melee. Three swings are enough, and its spin hits everyone around you.",
      butir: {
        id: ["55 damage tiap 0,70 detik.", "Putaran 30 damage dalam radius 10 studs tiap 4 detik, sambil maju dan mendorong lawan.", "Kecepatan gerak -10%."],
        en: ["55 damage every 0.70 seconds.", "A spin for 30 damage in a 10 stud radius every 4 seconds, moving you forward and pushing enemies away.", "-10% move speed."],
      },
      foto: [g("battle-axe", "Battle Axe, dari art official gamenya", "The Battle Axe, from the game's official art")],
    },
    {
      nama: t("Trowel (200 Key)", "Trowel (200 Keys)"),
      id: "Prime termurah. Damage 50, ditambah dinding bata yang bisa kamu pasang di mana saja.",
      en: "The cheapest Prime weapon. It deals 50 damage and builds a brick wall wherever you need one.",
      butir: {
        id: ["Dinding berisi 25 bata, bertahan 30 detik, dan bisa dipasang tiap 4 detik.", "Tutup pintu atau jalur Sniper sebelum menyeberang.", "Kecepatan gerak +10%, 3 tebasan untuk HP penuh."],
        en: ["The wall has 25 bricks, lasts 30 seconds and can be placed every 4 seconds.", "Block a doorway or a Sniper's lane before you cross.", "+10% move speed, 3 hits for a full-health enemy."],
      },
    },
    {
      nama: t("Spear (300 Key)", "Spear (300 Keys)"),
      id: "Jangkauannya 18 studs, tiga kali melee pada umumnya. Pemain masih berbeda pendapat soal kekuatannya.",
      en: "It reaches 18 studs, three times what most melee weapons do. Players still disagree about how strong it is.",
      butir: {
        id: [
          "Tiga tusukan per serangan, 15 damage masing-masing.",
          "Bisa dilempar: 30 damage, 60 ke kepala. Kamu punya 3 Spear, dan yang sudah dilempar bisa dipungut lagi.",
          "Spear yang menancap di dinding bisa dipijak untuk naik.",
          "Satu pemain di Discord resminya menyebutnya melee terkuat sekarang. Yang lain tetap memilih Scythe.",
        ],
        en: [
          "Three stabs per attack, 15 damage each.",
          "You can throw it: 30 damage, 60 to the head. You carry 3 Spears and can pick thrown ones up again.",
          "A Spear stuck in a wall works as a step to climb.",
          "One player on the official Discord calls it the strongest melee right now. Another still prefers the Scythe.",
        ],
      },
    },
    {
      nama: t("Maul (550 Key)", "Maul (550 Keys)"),
      id: "Palu berat: dua pukulan menghabiskan HP penuh, tapi kamu bergerak 20% lebih lambat.",
      en: "A heavy hammer: two hits take a full-health enemy, but you move 20% slower.",
      butir: {
        id: ["75 damage tiap 1,00 detik, jangkauan 8 studs.", "Tombol aim di tanah melontarkanmu ke depan. Di udara, minimal 8 studs dari tanah, kamu menghantam ke bawah.", "Hantaman itu 50 damage dalam radius 24 studs, tiap 6 detik.", "Pasangkan dengan senjata yang memberi double jump supaya lebih mudah diarahkan."],
        en: ["75 damage every 1.00 second, with an 8 stud reach.", "The aim button launches you forward from the ground. In the air, at least 8 studs up, you slam down.", "The slam deals 50 damage in a 24 stud radius, every 6 seconds.", "Pair it with a weapon that has a double jump to steer it more easily."],
      },
      foto: [g("maul", "Maul melontarkan beberapa lawan, dari art official", "The Maul sending enemies flying, from the official art")],
    },
  ],
};
