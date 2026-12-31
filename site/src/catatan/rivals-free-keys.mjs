// Halaman "Free Keys" di panduan RIVALS. Bahan: halaman Tasks, Contracts, Prize Wheel, Skin Tickets, Keys, Season Pass, dan
// Standard Weapon Crate di robloxrivals.fandom.com (dibaca 31 Des 2026), patch notes Season 4, dan screenshot pemain di Discord
// resminya (30 dan 31 Des 2026). Harga Robux sengaja tidak ditulis. Hitungan total Key adalah hitungan kami sendiri.
import { g, t } from "./rivals-gambar.mjs";

export const key = {
  judul: t("Key dan skin gratis, dan cara membelanjakannya", "Free Keys and skins, and how to spend them"),
  ket: t(
    "Angka task, contract, dan hadiah dari wiki komunitas per 31 Desember 2026. Tidak ada yang di sini butuh Robux.",
    "Task, contract and reward numbers from the community wiki as of 31 December 2026. Nothing here needs Robux.",
  ),
  baris: [
    {
      nama: t("Hari pertama: sampai 26 Key", "Day one: up to 26 Keys"),
      id: "Task pemula dan contract senjata gratismu sudah cukup untuk senjata pertamamu.",
      en: "The beginner tasks and your free weapons' contracts already pay for your first weapon.",
      langkah: {
        id: [
          "Selesaikan 9 task pemula: 18 Key.",
          "Main 5 menit dengan Assault Rifle, Handgun, Fists, dan Grenade di loadout-mu: 4 Key. Waktunya jalan untuk semuanya sekaligus.",
          "Selesaikan contract pertama tiap senjata itu: 4 Key. Assault Rifle dan Handgun butuh 5 eliminasi, Fists 3, dan Grenade 100 damage.",
          "Tukar kode yang masih aktif di halaman kode kami.",
        ],
        en: [
          "Finish the 9 beginner tasks: 18 Keys.",
          "Play for 5 minutes with the Assault Rifle, Handgun, Fists and Grenade in your loadout: 4 Keys. The time counts for all of them at once.",
          "Finish the first contract of each: 4 Keys. The Assault Rifle and Handgun need 5 eliminations, the Fists 3 and the Grenade 100 damage.",
          "Redeem the active codes on our codes page.",
        ],
      },
    },
    {
      nama: t("9 task pemula", "The 9 beginner tasks"),
      id: "Sebagian besar bisa selesai di Shooting Range, tanpa lawan sungguhan.",
      en: "Most can be done in the Shooting Range, without real opponents.",
      butir: {
        id: [
          "1 Key: masuk ke Shooting Range, pecahkan 5 target, dan slide 3 kali.",
          "2 Key: pegang Scythe, dash 3 kali dengannya, dan lempar Grenade.",
          "3 Key: main satu duel, eliminasi 5 pemain, dan menangkan satu duel.",
          "Dummy di Shooting Range ikut dihitung untuk 5 eliminasi itu.",
        ],
        en: [
          "1 Key each: enter the Shooting Range, break 5 targets, and slide 3 times.",
          "2 Keys each: equip the Scythe, dash 3 times with it, and throw a Grenade.",
          "3 Keys each: play one duel, eliminate 5 players, and win one duel.",
          "Dummies in the Shooting Range count towards those 5 eliminations.",
        ],
      },
    },
    {
      nama: t("Daily Tasks: 6 Key per hari", "Daily Tasks: 6 Keys per day"),
      id: "Tiga task yang biasanya selesai bersamaan dalam 5 duel.",
      en: "Three tasks that usually finish together within 5 duels.",
      butir: {
        id: ["Main 5 duel: 1 Key.", "Eliminasi 15 pemain: 2 Key.", "Menangkan 2 duel: 3 Key.", "Kerjakan tiap hari, karena task ini juga membuka Prize Wheel."],
        en: ["Play 5 duels: 1 Key.", "Eliminate 15 players: 2 Keys.", "Win 2 duels: 3 Keys.", "Do them every day, because they also unlock Prize Wheels."],
      },
      foto: [g("tasks-done", "Pemberitahuan setelah task selesai: 3 Key, lalu task baru muncul", "The notice after a finished task: 3 Keys, then new tasks appear", true)],
    },
    {
      nama: t("Bonus Tasks sesudahnya", "Bonus Tasks after that"),
      id: "Terbuka setelah Daily Tasks selesai, dan bisa diulang. Kemajuannya tersimpan sampai besok.",
      en: "They open once your Daily Tasks are done, and you can repeat them. Your progress carries over to the next day.",
      butir: {
        id: ["Main 12 duel: 1 Key.", "Eliminasi 40 pemain: 2 Key.", "Menangkan 12 duel: 3 Key.", "Sebagian Bonus Task dibatasi 3 kali per hari."],
        en: ["Play 12 duels: 1 Key.", "Eliminate 40 players: 2 Keys.", "Win 12 duels: 3 Keys.", "Some Bonus Tasks are limited to 3 times per day."],
      },
    },
    {
      nama: t("Contract senjata: Key cepat dari senjata murah", "Weapon contracts: quick Keys from cheap weapons"),
      id: "Tiap senjata baru memberi 2 Key dengan mudah: 1 setelah 5 menit ada di loadout-mu, dan 1 dari contract pertamanya.",
      en: "Every new weapon gives 2 easy Keys: 1 after 5 minutes in your loadout, and 1 from its first contract.",
      butir: {
        id: [
          "Jadi Spray (5 Key) sebenarnya cuma 3 Key.",
          "Eliminasi berikutnya memberi Charm Capsule di 20 dan 100, lalu Wrap Box di 250. Untuk melee jumlahnya setengah.",
          "Waktu pakai berikutnya: Charm Capsule di 20 menit, wrap khusus di 1 jam, Wrap Box di 12 jam, dan charm Chibi di 72 jam.",
          "Wrap Gold di 2.000 eliminasi, Diamond di 10.000, dan Dark Matter di 40.000.",
        ],
        en: [
          "So the Spray (5 Keys) really costs just 3.",
          "More eliminations give Charm Capsules at 20 and 100, then a Wrap Box at 250. Melee weapons need half as many.",
          "More playtime gives a Charm Capsule at 20 minutes, a special wrap at 1 hour, a Wrap Box at 12 hours and a Chibi charm at 72 hours.",
          "The Gold wrap comes at 2,000 eliminations, Diamond at 10,000 and Dark Matter at 40,000.",
        ],
      },
      foto: [g("contract", "Contract Playtime sebuah senjata: hadiah pertama 1 Key, yang keempat butuh 6 jam", "A weapon's Playtime contract: the first reward is 1 Key, the fourth needs 6 hours")],
    },
    {
      nama: "Map Contract",
      id: "Memenangkan 10 ronde di satu map memberi 1 Key.", en: "Winning 10 rounds on a map gives 1 Key.",
      butir: {
        id: ["Tahap itu cuma sekali per map, jadi bergantianlah.", "600 ronde di satu map memberi 4 Key lagi."],
        en: ["You get that step once per map, so rotate between maps.", "600 rounds on one map give another 4 Keys."],
      },
    },
    {
      nama: "Prize Wheel",
      id: "Gratis dari Daily Tasks di hari ke-2, 4, 6, dan 7. Tidak bisa dibeli.",
      en: "Free from your Daily Tasks on days 2, 4, 6 and 7. It cannot be bought.",
      butir: {
        id: ["Peluangnya: 4 Key 35%, 2 Goodie Bag 25%, 10 Key 20%, wrap Celestial 15%, 1 Skin Ticket 4%, dan skin Light Fifty 0,5%.", "Kemajuanmu tidak lagi hilang kalau kamu melewatkan satu hari, sejak Update 22."],
        en: ["The odds: 4 Keys 35%, 2 Goodie Bags 25%, 10 Keys 20%, a Celestial wrap 15%, 1 Skin Ticket 4%, and the Light Fifty skin 0.5%.", "Since Update 22 you no longer lose progress by missing a day."],
      },
    },
    {
      nama: "Login Rewards",
      id: "Buka Shop, lalu bagian Daily, dan klaim sekali sehari. Kamu tidak perlu bermain.",
      en: "Open the Shop, go to Daily, and claim once a day. You do not have to play.",
      butir: {
        id: ["Hadiah hari ke-7 bergantian tiap minggu: Prime Goodie Bag atau Skin Ticket.", "Kamu harus mengklaim semua hadiah sebelumnya dulu."],
        en: ["The day 7 reward changes every week: Prime Goodie Bags or Skin Tickets.", "You have to claim all the earlier rewards first."],
      },
    },
    {
      nama: t("Skin gratis dengan Skin Ticket", "Free skins with Skin Tickets"),
      id: "10 Skin Ticket ditukar dengan satu skin di Daily Shop, apa pun rarity-nya, atau satu Skin Case.",
      en: "10 Skin Tickets buy one skin in the Daily Shop, whatever its rarity, or one Skin Case.",
      butir: {
        id: [
          "Pilih skin di Daily Shop, bukan Skin Case, supaya kamu tahu persis apa yang kamu dapat.",
          "Jangan refresh Daily Shop dengan Key dulu. Skin yang muncul dari refresh itu tidak bisa dibeli dengan tiket.",
          "Jalur gratis Season Pass memberi 10 tiket. Sisanya dari Prize Wheel dan Login Rewards.",
          "Tiket tidak hangus antar-season, jadi tunggu skin yang kamu mau.",
        ],
        en: [
          "Choose a Daily Shop skin over a Skin Case, so you know exactly what you get.",
          "Do not refresh the Daily Shop with Keys first. Skins from that refresh cannot be bought with tickets.",
          "The free Season Pass track gives 10 tickets. The rest come from Prize Wheels and Login Rewards.",
          "Tickets carry over between seasons, so wait for the skin you want.",
        ],
      },
    },
    {
      nama: t("Senjata Standard gratis", "A free Standard weapon"),
      id: "Standard Weapon Crate memberi satu senjata Standard acak.",
      en: "A Standard Weapon Crate gives one random Standard weapon.",
      butir: {
        id: ["Pernah ada di Advent Calendar.", "Wiki mencatat pemain lama yang kembali setelah lama tidak bermain juga bisa mendapatkannya. Lamanya belum pasti, minimal 2 minggu.", "Jump Pad juga gratis, dengan mengumpulkan 9 Jump Shard."],
        en: ["It has been part of the Advent Calendar.", "The wiki notes that players who come back after a long break can get one too. How long is not certain, at least 2 weeks.", "The Jump Pad is free as well, by collecting 9 Jump Shards."],
      },
    },
    {
      nama: "Season Pass",
      id: "Jalur gratisnya punya 69 hadiah, termasuk Key, charm, wrap, dan Skin Ticket.",
      en: "The free track has 69 rewards, including Keys, charms, wraps and Skin Tickets.",
      butir: {
        id: [
          "Satu tingkat untuk 25 ronde yang dimenangkan atau 20 menit bermain.",
          "Mentok sebelum tingkat 70? Itu batas mingguan. Batasnya naik 7 tingkat tiap minggu.",
          "Mulai terlambat tidak apa-apa, karena batasnya sudah lebih tinggi saat kamu mulai.",
        ],
        en: [
          "One tier for every 25 rounds won or 20 minutes played.",
          "Stuck before tier 70? That is the weekly cap. It rises by 7 tiers each week.",
          "Starting late is fine, because the cap is already higher by then.",
        ],
      },
    },
    {
      nama: t("Urutan belanja Key", "What to spend Keys on"),
      id: "Urutan kami untuk loadout yang lengkap dengan 75 Key.",
      en: "Our order for a full loadout at 75 Keys.",
      langkah: {
        id: [
          "Scythe, 40 Key. Dash-nya membantu di semua map.",
          "Smoke Grenade, 10 Key. Menutup garis pandang Sniper.",
          "Revolver, 25 Key. Secondary yang kuat dari jarak menengah.",
          "Assault Rifle tetap gratis, jadi primary bisa menunggu.",
          "Baru setelah itu menabung untuk Prime, misalnya Medkit (300 Key) atau Exogun (350 Key).",
        ],
        en: [
          "Scythe, 40 Keys. Its dash helps on every map.",
          "Smoke Grenade, 10 Keys. It blocks a Sniper's view.",
          "Revolver, 25 Keys. A strong secondary at medium range.",
          "The Assault Rifle stays free, so your primary can wait.",
          "Only then save for a Prime weapon, such as the Medkit (300 Keys) or Exogun (350 Keys).",
        ],
      },
    },
    {
      nama: t("Yang sebaiknya tidak dibeli dulu", "What to skip for now"),
      id: "Key yang habis di sini memperlambat senjatamu berikutnya.",
      en: "Keys spent here delay your next weapon.",
      butir: {
        id: [
          "Wrap Box dan Charm Capsule. Kamu mendapatkannya gratis dari contract.",
          "Memulihkan win streak: 5 Key untuk yang pertama, lalu naik sampai 100.",
          "Refresh Daily Shop.",
        ],
        en: [
          "Wrap Boxes and Charm Capsules. Contracts give them for free.",
          "Recovering a win streak: 5 Keys at first, rising to 100.",
          "Refreshing the Daily Shop.",
        ],
      },
    },
    {
      nama: t("Wrap gratis dari Sensei", "A free wrap from Sensei"),
      id: "Bicara dengan Sensei di Market dan minta terus. Setelah sekitar 32 kali ia memberimu Beggar Wrap, menurut wiki.",
      en: "Talk to Sensei in the Market and keep asking. After about 32 times you get the Beggar Wrap, according to the wiki.",
    },
    {
      nama: t("Wrap Tahun Baru 2027", "The 2027 New Year wrap"),
      id: "Screenshot pemain dari 31 Desember menunjukkan wrap 2027 yang masih terkunci. Tulisannya: didapat dari task terbatas untuk Tahun Baru 2027.",
      en: "A player's screenshot from 31 December shows a locked 2027 wrap. It says: \"Earned from completing limited time tasks for the 2027 New Year\".",
      butir: {
        id: ["Developer belum mengumumkannya di Discord, dan kami belum melihat task-nya.", "Periksa menu Tasks di sekitar 1 Januari."],
        en: ["The developers have not announced it on Discord, and we have not seen the tasks yet.", "Check the Tasks menu around 1 January."],
      },
      foto: [g("wrap-2027", "Wrap 2027 di Assault Rifle, masih terkunci di menu wrap", "The 2027 wrap on an Assault Rifle, still locked in the wrap menu")],
    },
  ],
};
