// Halaman "Primary Weapons" di panduan RIVALS. Angka: infobox tiap senjata di robloxrivals.fandom.com (dibaca 31 Des 2026),
// dibetulkan dengan patch notes yang lebih baru. Perubahan Sniper dan Wildcat (Update 26) cuma ada di halaman senjatanya.
// Lama eliminasi = hitungan sendiri: 150 HP dibagi damage dekat, dikali jeda tembakan. Tak ada yang diuji di dalam game.
import { g, t } from "./rivals-gambar.mjs";

export const primary = {
  judul: t("Semua primary weapon dan urutan belinya", "Every primary weapon and what to buy first"),
  ket: t(
    "Angkanya dari wiki komunitas per 31 Desember 2026, disesuaikan dengan patch notes terbaru. Di duel kamu punya 150 HP. Kami belum mengujinya di dalam game.",
    "Numbers come from the community wiki as of 31 December 2026, matched against the newest patch notes. In duels you have 150 HP. We have not tested them in the game.",
  ),
  baris: [
    {
      nama: t("Primary mana yang dibeli dulu?", "Which primary should you buy first?"),
      id: "Tidak ada jawaban resmi. Ini urutan kami, berdasarkan harga Key dan jarak tembaknya.",
      en: "There is no official answer. This is our order, based on Key cost and range.",
      langkah: {
        id: [
          "Pakai Assault Rifle gratis sampai aim-mu stabil. Senjata ini bekerja di semua jarak, jadi Key pertamamu lebih berguna untuk melee dan utility.",
          "Coba senjata lain di Shooting Range. Yang masih terkunci juga bisa dipakai di sana.",
          "Suka bertarung dekat? Shotgun, 20 Key. Dua tembakan dari dekat sudah cukup.",
          "Suka jarak menengah? Burst Rifle, 25 Key. Cocok untuk menembak sebentar lalu berlindung.",
          "Simpan 75 Key untuk Sniper hanya kalau headshot-mu sudah sering kena. Tembakan ke badan butuh 3 kali.",
          "Primary kelas Prime mulai 400 Key. Itu setengah dari harga semua senjata Standard digabung (800 Key), jadi tunda dulu.",
        ],
        en: [
          "Stay with the free Assault Rifle until your aim is steady. It works at every range, so your first Keys do more for a melee weapon and a utility.",
          "Try other weapons in the Shooting Range. You can use the locked ones there too.",
          "Like fighting up close? The Shotgun, 20 Keys. Two shots from close up are enough.",
          "Prefer medium range? The Burst Rifle, 25 Keys. It suits firing a burst and going back to cover.",
          "Save 75 Keys for the Sniper only once you land headshots often. Body shots take 3 hits.",
          "Prime primaries start at 400 Keys. That is half the price of every Standard weapon combined (800 Keys), so leave them for later.",
        ],
      },
      foto: [g("shooting-range", "Shooting Range, tempat mencoba senjata yang belum kamu punya", "The Shooting Range, where you can try weapons you do not own")],
    },
    {
      nama: t("Assault Rifle (gratis)", "Assault Rifle (free)"),
      id: "Senjata awal yang tetap layak dipakai. Sejak Season 4, damage jarak jauhnya dua kali lipat dari sebelumnya.",
      en: "The starting weapon, and still worth using. Since Season 4 it deals twice its old damage at long range.",
      butir: {
        id: [
          "Damage 12 sampai 50 studs, lalu turun sampai 6 di 150 studs. Headshot 15.",
          "20 peluru, reload 1,56 detik, kecepatan gerak -10%.",
          "Lawan dengan HP penuh butuh 13 tembakan badan, sekitar 1,2 detik.",
        ],
        en: [
          "12 damage up to 50 studs, falling to 6 at 150 studs. Headshots deal 15.",
          "20 rounds, 1.56 second reload, -10% move speed.",
          "A full-health enemy takes 13 body shots, about 1.2 seconds.",
        ],
      },
      foto: [g("assault-rifle", "Assault Rifle, dari art official gamenya", "The Assault Rifle, from the game's official art")],
    },
    {
      nama: t("Burst Rifle (25 Key)", "Burst Rifle (25 Keys)"),
      id: "Menembak 3 peluru sekaligus. Lebih kuat per peluru daripada Assault Rifle, tapi ada jeda di antara burst.",
      en: "Fires 3 rounds at a time. Each round hits harder than the Assault Rifle, but there is a pause between bursts.",
      butir: {
        id: [
          "Damage 20 sampai 60 studs, lalu turun sampai 10 di 150 studs. Headshot 25.",
          "12 peluru, reload 1,60 detik, jeda burst 0,60 detik.",
          "Dua burst penuh ke kepala menghabiskan 150 HP. Ke badan butuh 3 burst.",
        ],
        en: [
          "20 damage up to 60 studs, falling to 10 at 150 studs. Headshots deal 25.",
          "12 rounds, 1.60 second reload, 0.60 seconds between bursts.",
          "Two full bursts to the head take all 150 HP. To the body it takes 3 bursts.",
        ],
      },
    },
    {
      nama: t("Shotgun (20 Key)", "Shotgun (20 Keys)"),
      id: "Pilihan murah untuk map sempit seperti Bridge. Di luar 40 studs damage-nya tinggal sekitar setengah.",
      en: "A cheap pick for tight maps such as Bridge. Beyond 40 studs it keeps only about half its damage.",
      butir: {
        id: [
          "10 pellet, masing-masing 8 damage dari dekat dan 4,5 dari jauh. Headshot 12 per pellet.",
          "Dari dekat satu tembakan paling banyak 80 damage, jadi 2 tembakan cukup dalam 0,70 detik.",
          "7 peluru dan kecepatan gerak normal. Pasangkan dengan Scythe untuk memperpendek jarak.",
        ],
        en: [
          "10 pellets, each dealing 8 damage up close and 4.5 from far away. Headshots deal 12 per pellet.",
          "Up close one shot deals up to 80 damage, so 2 shots do it in 0.70 seconds.",
          "7 shells and normal move speed. Pair it with a Scythe to close the distance.",
        ],
      },
    },
    {
      nama: t("Bow (15 Key)", "Bow (15 Keys)"),
      id: "Primary berbayar termurah, dan satu-satunya yang memberi double jump. Banyak dipakai untuk bergerak, bukan cuma menembak.",
      en: "The cheapest primary you can buy, and the only one that gives a double jump. Many use it to move as much as to shoot.",
      butir: {
        id: [
          "Damage 30 tanpa charge, sampai 60 dengan charge penuh. Headshot 60 sampai 120.",
          "Charge penuh butuh 2,3 detik. Reload 0,19 detik, dan kecepatan gerak +5%.",
          "Bersama Fists, kamu bisa triple jump sejak hari pertama.",
        ],
        en: [
          "30 damage without charging, up to 60 fully charged. Headshots deal 60 to 120.",
          "A full charge takes 2.3 seconds. It reloads in 0.19 seconds and gives +5% move speed.",
          "Together with the Fists you can triple jump from day one.",
        ],
      },
    },
    {
      nama: t("Wildcat (35 Key)", "Wildcat (35 Keys)"),
      id: "SMG otomatis tercepat di antara senjata Standard. Recoil-nya naik ke atas, jadi tarik aim ke bawah sambil menembak.",
      en: "The fastest automatic among the Standard primaries. Its recoil climbs, so pull your aim down while you fire.",
      butir: {
        id: [
          "Damage 8 sampai 40 studs, lalu turun sampai 80 studs: jadi 4 menurut halaman senjatanya, atau 6 menurut patch notes Update 25. Headshot 12.",
          "30 peluru. Reload pertama 0,78 detik, yang berikutnya 1,56 detik, lalu bergantian.",
          "Melemah di Update 26: damage dari 9 jadi 8, dan kecepatan gerak dari +5% jadi -5%.",
        ],
        en: [
          "8 damage up to 40 studs, then it falls until 80 studs: to 4 according to the weapon's page, or 6 according to the Update 25 patch notes. Headshots deal 12.",
          "30 rounds. The first reload takes 0.78 seconds, the next 1.56, and they alternate.",
          "Weakened in Update 26: damage went from 9 to 8 and move speed from +5% to -5%.",
        ],
      },
      foto: [g("wildcat-duel", "Pemain dengan Wildcat menembak lawan yang berlindung, dari art official", "A player with the Wildcat firing at an enemy in cover, from the official art")],
    },
    {
      nama: t("Assault Rifle atau Wildcat untuk 1v1?", "Assault Rifle or Wildcat for 1v1?"),
      id: "Setelah Update 26, keduanya hampir sama cepat dari dekat. Pilih menurut map dan aim-mu.",
      en: "After Update 26 both are almost equally fast up close. Choose by map and by how steady your aim is.",
      butir: {
        id: [
          "Dari dekat ke badan: Assault Rifle 13 tembakan dalam sekitar 1,2 detik, Wildcat 19 tembakan dalam sekitar 1,1 detik.",
          "Di jarak menengah Assault Rifle unggul: sekitar 10 damage per tembakan di 80 studs. Wildcat sudah turun ke 4 atau 6 di sana.",
          "Wildcat boleh meleset 11 kali dalam satu magazine, Assault Rifle 7 kali.",
          "Simpulan kami: Assault Rifle di Docks dan Station, Wildcat di Bridge dan Arena. Seorang pemain juga menyebut jangkauan sebagai kelebihan Assault Rifle.",
        ],
        en: [
          "Up close to the body: the Assault Rifle takes 13 shots in about 1.2 seconds, the Wildcat 19 shots in about 1.1 seconds.",
          "At medium range the Assault Rifle is ahead: about 10 damage per shot at 80 studs. The Wildcat is already down to 4 or 6 there.",
          "The Wildcat can miss 11 times per magazine, the Assault Rifle 7 times.",
          "Our take: Assault Rifle on Docks and Station, Wildcat on Bridge and Arena. One player also named range as the Assault Rifle's strength.",
        ],
      },
    },
    {
      nama: t("Crossbow (35 Key)", "Crossbow (35 Keys)"),
      id: "Alternatif Sniper yang kurang dari setengah harganya, dan tetap akurat tanpa membidik.",
      en: "A Sniper alternative for less than half the price, and accurate without aiming down sights.",
      butir: {
        id: [
          "Damage 37,5 ke badan dan 75 ke kepala. Dua headshot mengeliminasi lawan.",
          "Satu anak panah per reload, 1,15 detik. Kecepatan gerak +5%, sedangkan Sniper -20%.",
          "Tidak bisa dipantulkan Katana.",
        ],
        en: [
          "37.5 damage to the body and 75 to the head. Two headshots eliminate an enemy.",
          "One bolt per reload, 1.15 seconds. It gives +5% move speed, while the Sniper has -20%.",
          "A Katana cannot deflect it.",
        ],
      },
    },
    {
      nama: t("Sniper (75 Key)", "Sniper (75 Keys)"),
      id: "Satu headshot langsung mengeliminasi dari HP penuh. Harganya paling mahal di antara senjata Standard.",
      en: "One headshot eliminates from full health. It is the most expensive Standard weapon.",
      butir: {
        id: [
          "Damage 50 ke badan dan 150 ke kepala.",
          "4 peluru, jeda 1,50 detik, kecepatan gerak -20%.",
          "Update 26 membuat membidiknya 25% lebih lambat. Alasannya, menurut catatan di wiki: senjata ini terlalu dominan.",
          "Senjata ini bisa di-ban di Ranked, jadi siapkan primary kedua.",
        ],
        en: [
          "50 damage to the body and 150 to the head.",
          "4 rounds, 1.50 seconds between shots, -20% move speed.",
          "Update 26 made aiming 25% slower. The reason, according to the note on the wiki: it was too dominant.",
          "It can be banned in Ranked, so have a second primary ready.",
        ],
      },
      foto: [g("sniper", "Sniper dengan lawan terlihat di scope, dari art official", "The Sniper with an enemy in its scope, from the official art")],
    },
    {
      nama: t("Cara melawan Sniper", "How to beat a Sniper"),
      id: "Sniper lemah saat harus bergerak dan saat tembakannya meleset. Manfaatkan jeda 1,50 detik itu.",
      en: "Snipers are weak when they have to move and right after a miss. Use that 1.50 second gap.",
      langkah: {
        id: [
          "Jangan mengintip dari tempat yang sama dua kali. Lawan sudah membidik ke sana.",
          "Pancing satu tembakan dengan slide jump, lalu maju sebelum tembakan berikutnya.",
          "Tutup garis pandangnya dengan Smoke Grenade (10 Key), atau seberangi area terbuka dengan Holodome (40 Key).",
          "Bertahan dengan Katana kalau kamu bisa membaca kapan ia menembak. Deflect aktif 1 detik.",
          "Di Ranked, pakai salah satu dari 2 ban senjata timmu, atau ban map dengan garis pandang panjang seperti Docks.",
        ],
        en: [
          "Never peek the same spot twice. They are already aiming there.",
          "Bait one shot with a slide jump, then push before the next one.",
          "Block the line of sight with a Smoke Grenade (10 Keys), or cross open ground with a Holodome (40 Keys).",
          "Defend with a Katana if you can read when they fire. Deflect lasts 1 second.",
          "In Ranked, spend one of your team's 2 weapon bans on it, or ban a map with long sightlines such as Docks.",
        ],
      },
    },
    {
      nama: t("Cara menahan Shotgun yang maju terus", "How to stop Shotgun rushers"),
      id: "Shotgun dan Shorty hanya berbahaya dari dekat. Tugasmu menjaga jarak, bukan menang adu dekat.",
      en: "The Shotgun and Shorty are only dangerous up close. Your job is to keep your distance, not to win the close fight.",
      butir: {
        id: [
          "Mulai 40 studs, satu tembakan Shotgun ke badan paling banyak 45 damage, dari 80. Shorty sudah melemah di 20 studs.",
          "Mundur sambil menembak lewat jalur yang kamu kenal, jangan masuk ke sudut buntu.",
          "Freeze Ray membekukan lawan sampai 4 detik. Damage pertama memecahkan esnya, jadi pakai waktunya untuk menjauh.",
          "Riot Shield menahan pellet, dan pukulannya mendorong lawan menjauh.",
        ],
        en: [
          "From 40 studs, one Shotgun shot to the body deals at most 45 damage instead of 80. The Shorty is already weak at 20 studs.",
          "Back away while firing along a route you know, and stay out of dead ends.",
          "A Freeze Ray locks an enemy for up to 4 seconds. The first damage breaks the ice, so use the time to get away.",
          "A Riot Shield blocks pellets, and hitting with it knocks enemies back.",
        ],
      },
    },
    {
      nama: t("Gunblade (45 Key)", "Gunblade (45 Keys)"),
      id: "Senapan dan pedang sekaligus. Berguna kalau kamu ingin dash tanpa memakai slot melee untuk Scythe.",
      en: "A rifle and a blade in one. Useful if you want a dash without spending your melee slot on a Scythe.",
      butir: {
        id: [
          "Tembakan 45 damage, headshot 55. Tiga headshot atau 4 tembakan badan mengeliminasi lawan.",
          "Tebasan 35 damage, ditambah 15 kalau masih ada peluru.",
          "Di Blade Mode, dash bisa dipakai tiap 1,50 detik. Kamu masuk ke mode itu setelah tembakanmu kena. 12 peluru, kecepatan gerak normal.",
        ],
        en: [
          "Shots deal 45 damage, headshots 55. Three headshots or 4 body shots eliminate an enemy.",
          "Slashes deal 35 damage, plus 15 if you still have ammo.",
          "In Blade Mode you can dash every 1.50 seconds. A shot that hits switches you to it. 12 rounds, normal move speed.",
        ],
      },
      foto: [g("gunblade", "Gunblade, dari art official gamenya", "The Gunblade, from the game's official art")],
    },
    {
      nama: t("RPG (25 Key)", "RPG (25 Keys)"),
      id: "Tidak perlu aim yang rapi: tembak lantai di dekat kaki lawan. Ledakannya juga melontarkanmu untuk rocket jump.",
      en: "It needs no precise aim: fire at the floor near an enemy's feet. The blast also launches you for rocket jumps.",
      butir: {
        id: [
          "Ledakan 50 damage dalam radius 16 studs, tidak berkurang karena jarak.",
          "Kena langsung minimal 100 damage. Patch notes Update 17 menaikkannya ke 120, tapi halaman senjatanya masih menulis 100.",
          "Satu roket per reload, 1,04 detik. Kecepatan gerak -15%.",
          "Katana dan Riot Shield tidak menahan ledakan.",
        ],
        en: [
          "The blast deals 50 damage in a 16 stud radius, with no loss over distance.",
          "A direct hit deals at least 100. The Update 17 patch notes raised it to 120, but the weapon's page still says 100.",
          "One rocket per reload, 1.04 seconds. -15% move speed.",
          "Neither a Katana nor a Riot Shield stops the blast.",
        ],
      },
    },
    {
      nama: t("Flamethrower (400 Key)", "Flamethrower (400 Keys)"),
      id: "Prime termurah di kelas primary. Sangat kuat dari dekat, dan tidak berguna di luar 26 studs.",
      en: "The cheapest Prime primary. Very strong up close, and useless beyond 26 studs.",
      butir: {
        id: [
          "85 damage per detik, ditambah 25 dari api yang tersisa di lawan.",
          "Bahan bakar 100, terisi sendiri, juga saat kamu memegang senjata lain.",
          "Airblast tiap 4 detik mendorong lawan. Di tepi Construction atau Splash itu bisa menjatuhkan mereka.",
          "Smoke Grenade memadamkan api.",
        ],
        en: [
          "85 damage per second, plus 25 from the fire that keeps burning on the enemy.",
          "100 fuel that refills on its own, even while you hold another weapon.",
          "Airblast pushes enemies every 4 seconds. At the edge of Construction or Splash it can knock them off.",
          "A Smoke Grenade puts out fire.",
        ],
      },
    },
    {
      nama: t("Energy Rifle (425 Key)", "Energy Rifle (425 Keys)"),
      id: "Peluru tak terbatas yang memantul di dinding. Sejak Season 4 critical-nya hanya datang dari pantulan.",
      en: "Unlimited ammo that bounces off walls. Since Season 4 it only crits off a bounce.",
      butir: {
        id: [
          "Tembakan yang memantul dulu memberi 60 damage, juga ke badan. Tiga kali kena menghabiskan 150 HP.",
          "Tembakan langsung jauh lebih lemah: 15 menurut halaman senjatanya, 20 menurut patch notes Update 12.",
          "Paling berguna di lorong dan ruangan, dengan 2 pantulan per tembakan.",
        ],
        en: [
          "A shot that bounces first deals 60 damage, even to the body. Three hits take all 150 HP.",
          "Direct shots are much weaker: 15 according to the weapon's page, 20 according to the Update 12 patch notes.",
          "It is at its best in corridors and rooms, with 2 bounces per shot.",
        ],
      },
      foto: [g("energy-rifle", "Tembakan Energy Rifle memantul ke beberapa lawan, dari art official", "An Energy Rifle shot bouncing between enemies, from the official art")],
    },
    {
      nama: t("Grenade Launcher (425 Key)", "Grenade Launcher (425 Keys)"),
      id: "Enam granat beruntun untuk mengusir lawan dari balik cover, dan bisa dipakai untuk rocket jump.",
      en: "Six grenades in a row to force enemies out of cover, and it works for rocket jumps too.",
      butir: {
        id: [
          "45 damage per ledakan dalam radius 14 studs, 90 kalau kena langsung.",
          "6 granat, jeda 0,60 detik, reload 2,5 detik, kecepatan gerak -10%.",
          "Tombol aim menembakkan granat yang memantul, bagus untuk sudut.",
        ],
        en: [
          "45 damage per blast in a 14 stud radius, 90 on a direct hit.",
          "6 grenades, 0.60 seconds apart, 2.5 second reload, -10% move speed.",
          "The aim button fires bouncing grenades, good around corners.",
        ],
      },
      foto: [g("grenade-launcher", "Ledakan Grenade Launcher di tengah beberapa lawan, dari art official", "A Grenade Launcher blast among several enemies, from the official art")],
    },
    {
      nama: t("Minigun (450 Key)", "Minigun (450 Keys)"),
      id: "300 peluru tanpa reload, tapi kamu jadi sasaran yang lambat. Cocok untuk menjaga satu jalur di tim besar.",
      en: "300 rounds without a reload, but it makes you a slow target. Good for holding one lane in bigger teams.",
      butir: {
        id: [
          "Damage 8 sampai 50 studs, lalu 5 di 150 studs, satu peluru tiap 0,05 detik.",
          "Laras berputar dulu 0,80 detik. Mulai putar sebelum lawan muncul.",
          "Kecepatan gerak -25%, dan -50% saat laras berputar.",
        ],
        en: [
          "8 damage up to 50 studs, then 5 at 150 studs, one round every 0.05 seconds.",
          "The barrel spins up for 0.80 seconds first. Start before the enemy appears.",
          "-25% move speed, and -50% while the barrel spins.",
        ],
      },
      foto: [g("minigun", "Pemain dengan Minigun, dari art official gamenya", "A player with a Minigun, from the game's official art")],
    },
    {
      nama: t("Paintball Gun (475 Key)", "Paintball Gun (475 Keys)"),
      id: "Tiap tembakan mengotori layar lawan. Kemampuan utamanya Paint Grenade, yang hampir membutakan selama 5 detik.",
      en: "Every hit splatters the enemy's screen. Its main draw is the Paint Grenade, which almost blinds for 5 seconds.",
      butir: {
        id: [
          "22 damage per tembakan, 7 tembakan badan untuk HP penuh.",
          "16 peluru, reload 2,40 detik. Itu yang terlama di antara primary otomatis, jadi reload di balik cover.",
          "Durasi catnya naik dari 2,5 jadi 5 detik di Season 4.",
        ],
        en: [
          "22 damage per shot, 7 body shots for a full-health enemy.",
          "16 rounds and a 2.40 second reload. That is the longest of any automatic primary, so reload behind cover.",
          "The paint now lasts 5 seconds, up from 2.5 before Season 4.",
        ],
      },
    },
    {
      nama: t("Permafrost (600 Key)", "Permafrost (600 Keys)"),
      id: "SMG yang memperlambat lawan tiap kali kena. Lawan yang terus kena jadi sulit kabur.",
      en: "An SMG that slows enemies with every hit. Anyone you keep hitting struggles to get away.",
      butir: {
        id: [
          "Damage 14 sampai 40 studs, lalu 7 di 80 studs. Headshot 17,5.",
          "Setelah 10 kali kena, lawan melambat sampai 50%.",
          "Tombol aim melempar sisa magazine untuk membekukan sampai 3 detik. Makin banyak peluru tersisa, makin lama.",
          "Seorang pemain bilang ia naik dari Platinum 2 ke Diamond 2 dengan Permafrost dan Holodome.",
        ],
        en: [
          "14 damage up to 40 studs, then 7 at 80 studs. Headshots deal 17.5.",
          "After 10 hits the enemy is slowed by up to 50%.",
          "The aim button throws the rest of the magazine to freeze for up to 3 seconds. More rounds left means a longer freeze.",
          "One player says they went from Platinum 2 to Diamond 2 with the Permafrost and Holodome.",
        ],
      },
      foto: [g("permafrost", "Permafrost, dari art official gamenya", "The Permafrost, from the game's official art")],
    },
    {
      nama: t("Distortion (700 Key)", "Distortion (700 Keys)"),
      id: "Senjata termahal di game. Mirip Shotgun, tapi damage-nya tidak turun karena jarak.",
      en: "The most expensive weapon in the game. Close to a Shotgun, but its damage does not drop with distance.",
      butir: {
        id: [
          "5 peluru yang masing-masing 7 damage, jadi 35 per tembakan. Butuh 5 tembakan untuk HP penuh.",
          "Peluru menyebar, jadi dari jauh tidak semuanya kena.",
          "Vortex tiap 30 detik menarik lawan dalam radius 12 studs selama 4 detik.",
        ],
        en: [
          "5 bullets of 7 damage each, so 35 per shot. A full-health enemy takes 5 shots.",
          "The bullets spread, so not all of them land from far away.",
          "Every 30 seconds, a Vortex pulls in enemies within 12 studs for 4 seconds.",
        ],
      },
    },
    {
      nama: t("Senjata Season Pass", "Season Pass weapons"),
      id: "Distortion dan Permafrost dulu hadiah Season Pass. Setelah season-nya selesai, senjata seperti ini dijual permanen dengan Key.",
      en: "The Distortion and Permafrost used to be Season Pass rewards. Once a season ends, weapons like these go on permanent sale for Keys.",
      butir: {
        id: [
          "Jadi kamu tidak kehilangan senjata kalau melewatkan satu season.",
          "Daftar harga semua senjata ada di halaman panduan utama.",
        ],
        en: [
          "So you do not lose a weapon by missing a season.",
          "The main guide lists the price of every weapon.",
        ],
      },
    },
  ],
};
