// Halaman "Units & Evolutions" di panduan Meme Defense: satu bagian per unit. Teks passive, harga, dan angka di jendela unit dibaca dari
// screenshot pemain di Discord resminya (24 sampai 27 Desember 2026); saran trait dan peran adalah kata pemain dan disebut begitu.
// Tidak ditulis karena sumbernya bertentangan: harga pasang Butcher, arti persis bar tidur Lazybones ke boss (2x atau 4x).
import { g, t } from "./meme-defense-gambar.mjs";

export const unit = {
  judul: t("Panduan tiap unit", "Guide to every unit"),
  ket: t(
    "Isi passive yang sudah terlihat, angka di dalam pertandingan, bahan evolusi, dan trait yang cocok untuk tiap unit. Angkanya dari screenshot pemain, 24 sampai 27 Desember 2026, jadi stat dan trait-nya milik mereka.",
    "The passives seen so far, numbers from real matches, evolution materials and the traits that fit each unit. The numbers come from player screenshots, 24 to 27 December 2026, so the stats and traits are theirs.",
  ),
  baris: [
    {
      nama: t("Cara membaca kartu unit", "How to read a unit card"),
      id: "Buka unit di lobby, lalu baca dari atas ke bawah.",
      en: "Open a unit in the lobby and read it from top to bottom.",
      butir: {
        id: [
          "Tiga label di atas adalah elemen, tipe damage (Physical, Magical, atau True), dan batas pemasangan di sebelah ikon tengkorak.",
          "Kotak merah adalah damage, kotak biru SPA (jeda antarserangan, makin kecil makin cepat), dan kotak kuning range.",
          "Huruf di tiap kotak adalah nilai Stat Potential. Makin ke atas makin bagus: C, B, A, S, SS, SSS, lalu 67 yang paling tinggi. Unit farm bisa punya F di SPA.",
          "Angka di lobby belum memakai upgrade. Raga di gambar ini 24,685 di lobby, padahal di pertandingan ia bisa melewati 600K.",
          "Balok kecil di jendela unit adalah upgrade. Warna oranye dan ungu sepertinya menandai upgrade khusus.",
        ],
        en: [
          "The three labels at the top are the element, the damage type (Physical, Magical or True) and the placement limit next to the skull icon.",
          "The red box is damage, the blue box is SPA (the time between attacks, so lower is faster) and the yellow box is range.",
          "The letter in each box is the Stat Potential grade. They climb from C through B, A, S, SS and SSS, with 67 above them all. Farm units can show an F on SPA.",
          "Lobby numbers leave out upgrades. The Raga in this picture shows 24,685 in the lobby, yet he can pass 600K in a match.",
          "The small bars in the unit window are upgrades. Orange and purple bars seem to mark special upgrades.",
        ],
      },
      foto: [g("raga-card", "Kartu Raga (Adapted): Light, True, dan batas pemasangan 1", "The Raga (Adapted) card: Light, True and a placement limit of 1")],
    },
    {
      nama: t("Harga memasang unit", "What each unit costs to place"),
      id: "Harga pemasangan pertama dalam yen, dibaca dari bar unit pemain:",
      en: "The price of the first placement in yen, read from players' unit bars:",
      butir: {
        id: [
          "250 sampai 450: Round Haruto 250, Sam 300, Sanik 350, Baller dan Fozzy 450.",
          "550 sampai 1,000: Mr. B.E.S.T 550, Hakuro 750, CEO dan Superstar 800, Feddy, Pop King, dan Sorceress (Hex) 1,000.",
          "1,200 sampai 1,300: 67 Kid, Golden Feddy, dan Honeybun Bandit 1,200, Lazybones 1,250, Jogu 1,300.",
          "1,400 sampai 1,650: Toju dan Ultra Knight 1,400, Gowjo 1,450, Sorceress 1,500, Speed 1,550, Itaduro dan Raga 1,650.",
          "Paling mahal: Zapper, Doom, dan CaseOh 1,800, lalu CaseOh (Supermassive) 2,150.",
        ],
        en: [
          "250 to 450: Round Haruto 250, Sam 300, Sanik 350, Baller and Fozzy 450.",
          "550 to 1,000: Mr. B.E.S.T 550, Hakuro 750, CEO and Superstar 800, Feddy, Pop King and Sorceress (Hex) 1,000.",
          "1,200 to 1,300: 67 Kid, Golden Feddy and Honeybun Bandit 1,200, Lazybones 1,250, Jogu 1,300.",
          "1,400 to 1,650: Toju and Ultra Knight 1,400, Gowjo 1,450, Sorceress 1,500, Speed 1,550, Itaduro and Raga 1,650.",
          "The most expensive: Zapper, Doom and CaseOh 1,800, then CaseOh (Supermassive) 2,150.",
        ],
      },
    },
    {
      nama: "Raga (Adapted)",
      id: "Secret, Light, True, batas pemasangan 1. Drop dari raid Cursed Beach Act 3. Passive-nya membuat dia makin kuat selama pertandingan:",
      en: "Secret, Light, True, placement limit 1. He drops from Act 3 of the Cursed Beach raid. His passives make him stronger as the match goes on:",
      butir: {
        id: [
          "Divine Adaptation: sesudah terkena satu status negatif seperti stun, ia kebal terhadap status yang sama. Debuff stat hilang perlahan.",
          "Accelerated Spin: tiap kali Divine Adaptation menahan status yang berulang atau menghapus debuff, ia mendapat -2% SPA dan +3.75% damage secara permanen, paling banyak -16% SPA dan +30% damage.",
          "Sacred Blade: membunuh musuh yang punya modifier memotong cooldown serangannya 2.5% per musuh, paling banyak 25% per serangan.",
          "Karena itu, jangan lindungi dia dari stun. Bar Accelerated Spin justru terisi saat ia menahannya.",
        ],
        en: [
          "Divine Adaptation: after he suffers a negative status such as a stun once, he is immune to that same status. Stat debuffs clear slowly.",
          "Accelerated Spin: every time Divine Adaptation blocks a repeat status or clears a debuff, he permanently gains -2% SPA and +3.75% damage, up to -16% SPA and +30% damage.",
          "Sacred Blade: killing an enemy with modifiers cuts his attack cooldown by 2.5% per enemy, up to 25% per attack.",
          "So do not shield him from stuns. His Accelerated Spin bar fills when he blocks them.",
        ],
      },
      foto: [
        g("raga-spin", "Teks passive Accelerated Spin", "The Accelerated Spin passive text", true),
        g("raga-blade", "Teks passive Sacred Blade", "The Sacred Blade passive text", true),
      ],
    },
    {
      nama: t("Raga: angka, trait, dan evolusi", "Raga: numbers, traits and evolution"),
      id: "Yang terlihat di pertandingan pemain:",
      en: "What players' matches show:",
      butir: {
        id: [
          "Upgrade penuh 9/9 dengan level rendah dan stat biasa: 686K damage. Dengan Emperor 1.14M. Dengan Meme God dan kartu Power Up di akhir pertandingan panjang, 3.51M.",
          "Raga yang belum evolusi, 7/7: sekitar 450K sampai 490K damage, tapi SPA-nya 11.1 detik. Evolusi menambah dua upgrade dan memotong SPA hampir setengahnya.",
          "Kamu bisa memasang satu Raga yang sudah evolusi dan satu yang belum di tim yang sama.",
          "Trait: Meme God, lalu Emperor. Jangan Ether, karena ia tidak punya damage over time.",
          "Evolusi: 50,000 gold, 1 Adapted Wheel, 2 essence pelangi, dan 12 essence dari tiga warna. Damage naik 25%, sedangkan SPA dan range di lobby tetap.",
        ],
        en: [
          "Fully upgraded at 9/9 with a low level and average stats: 686K damage. With Emperor 1.14M. With Meme God and the Power Up card late in a long match, 3.51M.",
          "An unevolved Raga at 7/7: about 450K to 490K damage, but with 11.1 seconds SPA. Evolving adds two upgrades and cuts his SPA by almost half.",
          "You can place one evolved and one unevolved Raga in the same team.",
          "Traits: Meme God, then Emperor. Skip Ether, because he has no damage over time.",
          "Evolution: 50,000 gold, 1 Adapted Wheel, 2 rainbow essences and 12 essences in each of three colours. Damage goes up by 25%, while lobby SPA and range stay the same.",
        ],
      },
      foto: [g("raga-evolve", "Layar evolusi Raga: bahan, biaya, dan perbandingan stat", "The Raga evolution screen: materials, cost and stat comparison", true)],
    },
    {
      nama: "67 Kid (siiix seeven)",
      id: "Mythical, Void, Magical, batas pemasangan 1. Pilih dia di banner lewat Choose Mythical. Setelah upgrade terakhir, serangannya mengenai seluruh area.",
      en: "Mythical, Void, Magical, placement limit 1. Pick him on the banner with Choose Mythical. After his last upgrade his attack hits the full area.",
      butir: {
        id: [
          "Contoh di 7/7 dengan Meme God: 326K damage, SPA 8.4 detik, dan range 35.9.",
          "Passive 67 67 67: setiap unit di range-nya ikut memakai gerakan idle 67, dan untuk tiap unit yang melakukannya ia mendapat +6.7% damage dan -0.67% SPA. Jadi pasang ia di dekat timmu.",
          "Passive 67??!!: tiap stat bergrade 67 menaikkan stat-nya 6.7%, dikalikan jumlah grade 67 yang ia punya.",
          "Tombol 67 Shatter adalah nuke-nya. Kalau tertulis \"queued\" terus, jual lalu pasang ulang, biarkan ia menyerang sekali, upgrade sampai penuh, dan langsung tekan. Buff yang sudah ia kumpulkan hilang saat dijual.",
          "Trait: Meme God, lalu Knight. Emperor ingin sedikit unit di dekatnya, jadi bertabrakan dengan passive-nya, kata pemain. Mereka juga menyebut Ether pilihan Mythical terburuk untuknya, karena ia tidak punya damage over time.",
          "Kartu Rage terbuang di upgrade penuh, kata seorang pemain, karena animasi serangannya lebih lama dari SPA-nya. Power Up lebih aman.",
          "Item evolusi: White Earth dari Happy Home Mastery. Peluangnya 5% dengan pity 30, dan kata pemain satu putaran sekitar 5 menit.",
        ],
        en: [
          "An example at 7/7 with Meme God: 326K damage, 8.4 seconds SPA and 35.9 range.",
          "The 67 67 67 passive: every unit in his range switches to the 67 idle animation, and each unit doing it gives him +6.7% damage and -0.67% SPA. So place him near your team.",
          "The 67??!! passive: stats with a 67 grade raise his stats by 6.7%, multiplied by how many 67 grades he has.",
          "The 67 Shatter button is his nuke. If it keeps saying \"queued\", sell him, place him again, let him attack once, upgrade him fully and press it right away. Selling him loses the buffs he has built up.",
          "Traits: Meme God, then Knight. Players say Emperor wants few units nearby, so it clashes with his passive. They also call Ether the worst Mythical trait for him, because he has no damage over time.",
          "One player says the Rage card is wasted at full upgrades, because his attack animation is longer than his SPA. Power Up is the safer pick.",
          "Evolution item: White Earth from Happy Home Mastery. The chance is 5% with a pity of 30, and players need about 5 minutes per run.",
        ],
      },
      foto: [g("67-kid-window", "67 Kid di upgrade 7/7, dengan tombol 67 Shatter di kanan", "67 Kid at upgrade 7/7, with the 67 Shatter button on the right"),
        g("passive-67", "Teks passive 67 67 67", "The 67 67 67 passive text", true),
        g("passive-67-stat", "Teks passive 67??!!", "The 67??!! passive text", true),
      ],
    },
    {
      nama: "Lazybones (Megalovania)",
      id: "Mythical, Void, Magical, batas pemasangan 1. Drop dari Snowed In Act 6: 1% di Normal, 2% di Hard, pity 200, kata pemain.",
      en: "Mythical, Void, Magical, placement limit 1. He drops from Snowed In Act 6: 1% on Normal, 2% on Hard, pity 200, according to players.",
      butir: {
        id: [
          "Bar \"Snoring... Zzz...\" di atas jendelanya terisi saat ia tidak menyerang. Dengan bar penuh, pukulan berikutnya jauh lebih kuat.",
          "Ia melengkapi 67 Kid: 67 Kid membersihkan wave, Lazybones membunuh boss. Pasang agak ke belakang supaya boss lama berada di range-nya.",
          "Contoh di 7/7: 118K damage dengan SPA 6.6 detik, dan 186K damage dengan SPA 7.4 detik di akun lain.",
          "Trait: Meme God, Emperor, atau Knight. Jangan Ether atau kartu Arch-Mage, karena ia tidak punya damage over time.",
          "Item evolusi: blaster dari Snowed In Mastery, 5% dengan pity 50, kata pemain.",
        ],
        en: [
          "The \"Snoring... Zzz...\" bar above his window fills while he is not attacking. With a full bar his next hit is much stronger.",
          "He pairs with 67 Kid: 67 Kid clears waves, Lazybones kills the boss. Place him a little further back so the boss stays in his range for longer.",
          "Examples at 7/7: 118K damage with 6.6 seconds SPA, and 186K damage with 7.4 seconds SPA on another account.",
          "Traits: Meme God, Emperor or Knight. Skip Ether and the Arch-Mage card, because he has no damage over time.",
          "Evolution item: the blaster from Snowed In Mastery, 5% with a pity of 50, according to players.",
        ],
      },
      foto: [g("lazybones-window", "Lazybones di upgrade 7/7 dengan bar tidurnya terisi", "Lazybones at upgrade 7/7 with his snooze bar filled")],
    },
    {
      nama: "Gowjo (Limitless)",
      id: "Universal dari banner. Damage-nya besar, tapi kamu perlu memahami ability-nya:",
      en: "The Universal unit from the banner. He hits hard, but you need to know his abilities:",
      butir: {
        id: [
          "Cursed Energy terisi 2.5 per detik, ditambah 0.05 per detik untuk tiap kill sampai 150 kill.",
          "Black Flash: tekan saat energinya masuk ke zona Spark di bar, yang posisinya berpindah-pindah. Serangan itu x1.5 damage, me-refresh cooldown, dan memberi 1 charge, paling banyak 10.",
          "Domain Expansion: jeda 5.35 detik, lalu semua musuh membeku dan wave berikutnya tertahan selama 6.65 detik. Ia sendiri tidak menyerang selama itu. Cooldown 180 detik.",
          "Chant: Hollow Nuke: butuh 10 charge Black Flash, memberi x5 damage ke semua musuh. Cooldown 120 detik.",
          "Mode Blue menyerang lingkaran dengan range x1.1, mode Red menyerang garis dengan damage x1.1.",
          "Nyalakan \"auto ability\" di Settings kalau kamu tidak mau menekannya sendiri. Item evolusinya, Six Eyes, dijual di raid shop, kata pemain.",
        ],
        en: [
          "Cursed Energy refills at 2.5 per second, plus 0.05 per second for each kill, up to 150 kills.",
          "Black Flash: press it while his energy is inside the Spark zone on the bar, which keeps moving. That attack deals x1.5 damage, refreshes his cooldown and gives 1 charge, up to 10.",
          "Domain Expansion: after a 5.35 second windup every enemy is frozen and the wave spawn is held for 6.65 seconds. He cannot attack during it. The cooldown is 180 seconds.",
          "Chant: Hollow Nuke: needs 10 Black Flash charges and deals x5 damage to all enemies. The cooldown is 120 seconds.",
          "Blue mode attacks in a circle with x1.1 range, Red mode attacks in a line with x1.1 damage.",
          "Turn on \"auto ability\" in Settings if you do not want to press them yourself. Players say his evolution item, the Six Eyes, is sold in the raid shop.",
        ],
      },
      foto: [g("gowjo-passives", "Semua passive dan ability Gowjo (Limitless) di Wiki", "Every Gowjo (Limitless) passive and ability in the Wiki", true)],
    },
    {
      nama: "Toju (awakened)",
      id: "Secret dari banner, batas pemasangan 2. Senjatanya menentukan segalanya:",
      en: "A Secret from the banner, placement limit 2. His weapon decides everything:",
      butir: {
        id: [
          "Playful Cloud adalah senjata awalnya dan memberi bleed. Pemain menyukainya untuk boss.",
          "Inverted Spear of Heaven mengenai seluruh area dengan True damage. Pakai ini untuk wave besar dan event Jupiter.",
          "Senjata harus diganti dengan tangan. Auto play dan macro tetap memakai Playful Cloud, jadi jangan andalkan dia untuk farm semalaman di Jupiter.",
          "Contoh: 160K damage di upgrade 5/7, dan 198K sesudah upgrade 6 seharga 6,900 yen. Sebagai gantinya, SPA naik dari 4.9 ke 5.6 detik dan range turun dari 20.8 ke 17.8.",
          "Item evolusi: Inverted Spear of Heaven dari raid shop, sekitar 1,500 koin raid.",
        ],
        en: [
          "Playful Cloud is his starting weapon and adds bleed. Players like it for bosses.",
          "The Inverted Spear of Heaven hits the full area with True damage. Use it for big waves and the Jupiter event.",
          "You have to switch weapons by hand. Auto play and macros stay on Playful Cloud, so do not rely on him for overnight Jupiter farming.",
          "An example: 160K damage at upgrade 5/7, and 198K after upgrade 6, which costs 6,900 yen. In return, SPA goes from 4.9 to 5.6 seconds and range from 20.8 to 17.8.",
          "Evolution item: the Inverted Spear of Heaven from the raid shop, about 1,500 raid coins.",
        ],
      },
      foto: [g("toju-window", "Toju (awakened) di upgrade 5/7. Angka hijau dan merah adalah hasil upgrade berikutnya", "Toju (awakened) at upgrade 5/7. The green and red numbers show the next upgrade")],
    },
    {
      nama: "CaseOh (Supermassive)",
      id: "Secret, Flame, Magical, batas pemasangan 1. Drop dari event 2011 Jupiter Incident, 2% dengan pity 300.",
      en: "Secret, Flame, Magical, placement limit 1. He drops from the 2011 Jupiter Incident event, 2% with a pity of 300.",
      butir: {
        id: [
          "Setiap kill menambah satu stack, paling banyak 100. Tiap stack memberi +1% damage dan +0.1% range, jadi ia butuh wave yang panjang.",
          "Kata pemain, ia juga memperlambat musuh dan mengenai seluruh area sesudah salah satu upgrade-nya.",
          "Meski elemennya Flame, ia tidak membakar musuh. Pakai Meme God dengan Power Up, bukan Ether.",
          "Evolusi: 50,000 gold, 1 Burrito, 2 essence pelangi, dan 12 essence dari tiga warna. Damage naik 24%, ditambah 2 upgrade, 1 serangan, dan 3 passive baru.",
        ],
        en: [
          "Every kill adds one stack, up to 100. Each stack gives +1% damage and +0.1% range, so he needs long waves.",
          "Players say he also slows enemies and hits the full area after one of his upgrades.",
          "He is Flame but does not burn enemies. Use Meme God with Power Up, not Ether.",
          "Evolution: 50,000 gold, 1 Burrito, 2 rainbow essences and 12 essences in each of three colours. Damage goes up by 24%, plus 2 upgrades, 1 attack and 3 passives.",
        ],
      },
    },
    {
      nama: "Zapper (Overcharged)",
      id: "Legendary yang menjadi Mythical sesudah evolusi. Blitz, Magical, batas pemasangan 2. Ia unit stun sekaligus buff untuk tim Magical.",
      en: "A Legendary that becomes Mythical when evolved. Blitz, Magical, placement limit 2. He stuns enemies and buffs a Magical team.",
      butir: {
        id: [
          "Superconductor: damage rantai petirnya naik dari 5% menjadi 25%, dan musuh yang terkena Shocked menerima x1.2 damage Magical selama 4 detik.",
          "Artinya 67 Kid, Lazybones, dan Sorceress memukul lebih keras kalau Zapper ada di tim.",
          "Shocked bukan damage over time, jadi bonus DoT dari Ether tidak terpakai. Kebanyakan pemain memilih Knight.",
          "Di Meme Rift, cek panel Stage Elements dulu. Seorang pemain melihat Blitz -45% di lantai 41.",
          "Item evolusinya dari Royal Clash Mastery. Kata seorang pemain, pity-nya 50.",
        ],
        en: [
          "Superconductor: his chain lightning goes from 5% to 25% damage, and enemies hit by Shocked take x1.2 Magical damage for 4 seconds.",
          "That means 67 Kid, Lazybones and Sorceress hit harder with a Zapper in the team.",
          "Shocked is not damage over time, so the DoT bonus of Ether goes unused. Most players pick Knight.",
          "In the Meme Rift, check the Stage Elements panel first. One player saw Blitz -45% on floor 41.",
          "His evolution item comes from Royal Clash Mastery. One player puts the pity at 50.",
        ],
      },
      foto: [g("zapper-passive", "Teks passive Superconductor", "The Superconductor passive text", true)],
    },
    {
      nama: "Sorceress (Hex)",
      id: "Legendary yang menjadi Mythical sesudah evolusi. Murah untuk pemain baru, karena biaya pasangnya turun dari 1,500 menjadi 1,000 yen.",
      en: "A Legendary that becomes Mythical when evolved. She suits new players, because placing her drops from 1,500 to 1,000 yen.",
      butir: {
        id: [
          "Di 5/5 seorang pemain mendapat 132K damage, lalu 158K di pertandingan yang sama karena kartu Power Up terus bertambah.",
          "Reanimation: tiap 2 wave ia memunculkan skeleton di range-nya, paling banyak 5. Skeleton membawa 15% damage-nya dan mendapat -10% SPA. Musuh yang mati di range-nya juga punya peluang 25% memunculkan skeleton.",
          "Undead Synergy: +6% damage dan -2.5% SPA untuk tiap skeleton yang aktif di map. Dengan 5 skeleton itu berarti +30% damage dan -12.5% SPA.",
          "Dark Hex: tiap serangan ke-5 memasang Hex, yang memperlambat musuh 10% dan membuat mereka menerima 10% lebih banyak damage Physical selama 4 detik.",
          "Knight's Wall: +5% range untuk tiap unit ber-trait Knight di range-nya, paling banyak 2.",
          "Seorang pemain mengira skeleton-nya tetap bekerja saat ia terkena stun, tapi pemain berbeda pendapat apakah mereka dihitung sebagai unit untuk Emperor.",
          "Item evolusi: tongkat dari raid Royal Arena, 1% di Act 1, 2% di Act 2, dan 3% di Act 3. Peluangnya dua kali lipat di Hard, dengan pity 50, kata pemain.",
          "Kalau kamu sudah punya Raga, sisihkan 50,000 gold untuk evolusinya sebelum mengevolusi Sorceress.",
        ],
        en: [
          "At 5/5 one player reached 132K damage, then 158K in the same match as the Power Up card kept adding damage.",
          "Reanimation: every 2 waves she spawns skeletons in her range, up to 5. Skeletons carry 15% of her damage and get -10% SPA. Enemies that die in her range also have a 25% chance to spawn skeletons.",
          "Undead Synergy: +6% damage and -2.5% SPA for every active skeleton on the map. With 5 skeletons that means +30% damage and -12.5% SPA.",
          "Dark Hex: every 5th attack applies Hex, which slows enemies by 10% and makes them take 10% more Physical damage for 4 seconds.",
          "Knight's Wall: +5% range for each unit with the Knight trait in her range, up to 2.",
          "One player thinks the skeletons keep working while she is stunned, but players disagree on whether they count as units for Emperor.",
          "Evolution item: the staff from the Royal Arena raid, 1% in Act 1, 2% in Act 2 and 3% in Act 3. Players say the chance doubles on Hard and the pity is 50.",
          "If you already own Raga, set aside 50,000 gold for his evolution before you evolve Sorceress.",
        ],
      },
      foto: [g("sorceress-window", "Sorceress (Hex) di upgrade 5/5", "Sorceress (Hex) at upgrade 5/5"),
        g("sorceress-passive-1", "Teks passive Reanimation dan Undead Synergy", "The Reanimation and Undead Synergy passive texts", true),
        g("sorceress-passive-2", "Teks passive Dark Hex dan Knight's Wall", "The Dark Hex and Knight's Wall passive texts", true),
      ],
    },
    {
      nama: "Ultra Knight (Titan)",
      id: "Earth, Physical, batas pemasangan 2. Drop dari Royal Clash Mastery, 2% dengan pity 200, kata pemain. Pilihan utama untuk tim Physical dan stage dengan musuh berperisai.",
      en: "Earth, Physical, placement limit 2. He drops from Royal Clash Mastery, 2% with a pity of 200, according to players. He is the pick for Physical teams and stages with shielded enemies.",
      butir: {
        id: [
          "Heavy Hitter: tiap serangan memberi stun 0.5 detik.",
          "Shield Breaker: +2 damage tambahan ke perisai, dan musuh yang perisainya pecah menerima x1.1 damage darinya.",
          "Earth's Blessing: debuff Earth di stage berubah menjadi buff dua kali lipat untuk semua unit. Contoh dari teksnya, -10% Earth menjadi +20% Earth. Dua Ultra Knight tidak menggandakannya.",
          "Knight's Dignity: unit Physical lain di range-nya memberi x1.25 damage, dan unit Earth x1.5. Bonusnya tidak bertumpuk.",
          "Di Jupiter damage-nya tidak masuk, karena musuhnya kebal Physical.",
          "Level 50 tanpa trait di 7/7: 30.8K damage, SPA 7.6 detik, range 22. Total biayanya 32.8K yen.",
        ],
        en: [
          "Heavy Hitter: every attack stuns for 0.5 seconds.",
          "Shield Breaker: +2 extra shield damage, and enemies with broken shields take x1.1 damage from him.",
          "Earth's Blessing: Earth debuffs on the stage turn into buffs of twice the size for all units. In the game's own example, -10% Earth becomes +20% Earth. Two Ultra Knights do not double it.",
          "Knight's Dignity: other Physical units in his range deal x1.25 damage, and Earth units x1.5. The bonus does not stack.",
          "His damage does nothing in Jupiter, where enemies are immune to Physical.",
          "Level 50 without a trait at 7/7: 30.8K damage, 7.6 seconds SPA, 22 range. The total cost is 32.8K yen.",
        ],
      },
      foto: [g("ultra-knight-passives", "Empat passive Ultra Knight (Titan)", "The four Ultra Knight (Titan) passives", true)],
    },
    {
      nama: "Doom (Supreme)",
      id: "Blitz, Magical, batas pemasangan 2. Bawa dia untuk stage dengan musuh Explosive dan NUKE, terutama weekly challenge.",
      en: "Blitz, Magical, placement limit 2. Bring him to stages with Explosive and NUKE enemies, above all the weekly challenge.",
      butir: {
        id: [
          "Forcefield: ledakan musuh Explosive dan NUKE yang mati di range-nya ditahan. Pasang dia di tempat musuh mati, bukan di dekat unitmu.",
          "Sorcery Arts: Green Flames membakar 50% damage-nya tiap 1 detik selama 5 detik, total 250%, dan musuh yang terbakar cuma memberi x0.25 damage ke base.",
          "Magical Essence: musuh di range-nya yang menerima damage Magical punya peluang 15% terkena Mana Fissure. Unit bertumpuk seperti Gowjo, CaseOh, Raga, dan Itaduro yang membunuh musuh itu mendapat +1 stack.",
          "Ia tidak menahan stun di Cursed Beach. Sebagian pemain menyebutnya bug, sebagian bilang stun itu efek stage. Cuma Raga yang melewatinya.",
          "Trait: Knight untuk support, atau Ether kalau kamu mengejar damage bakarnya. Pemain menyarankan tidak menghabiskan banyak Trait Shards di sini.",
        ],
        en: [
          "Forcefield: Explosive and NUKE enemies that die in his range do not explode. Place him where enemies die, not next to your units.",
          "Sorcery Arts: Green Flames burn for 50% of his damage every 1 second for 5 seconds, 250% in total, and burning enemies deal only x0.25 damage to the base.",
          "Magical Essence: enemies in his range that take Magical damage have a 15% chance to get Mana Fissure. A stacking unit such as Gowjo, CaseOh, Raga or Itaduro that kills one gets +1 stack.",
          "He does not stop the Cursed Beach stun. Some players call that a bug, others say the stun is a stage effect. Only Raga gets past it.",
          "Traits: Knight as a support, or Ether if you want the burn damage. Players advise against spending many Trait Shards here.",
        ],
      },
    },
    {
      nama: "Jogu",
      id: "Mythical dari banner. Flame, Magical, batas pemasangan 2. Damage-nya membakar, jadi ia salah satu dari sedikit unit yang benar-benar cocok dengan Ether.",
      en: "A Mythical from the banner. Flame, Magical, placement limit 2. He deals burn damage, which makes him one of the few units that truly want Ether.",
      butir: {
        id: [
          "Kalau kamu mendapat Meme God di dia, pilih kartu Arch-Mage untuk +50% DoT.",
          "Pemain juga menyebutnya untuk musuh berperisai dan sebagai unit jalur keempat di Jupiter.",
          "Contoh kartu level 50 dengan Knight: 9.53K damage, SPA 5.7 detik, range 19.6.",
        ],
        en: [
          "If you roll Meme God on him, take the Arch-Mage card for +50% DoT.",
          "Players also name him against shielded enemies and as the fourth lane unit in Jupiter.",
          "An example card at level 50 with Knight: 9.53K damage, 5.7 seconds SPA, 19.6 range.",
        ],
      },
      foto: [g("jogu-card", "Kartu Jogu level 50 dengan trait Knight", "A level 50 Jogu card with the Knight trait")],
    },
    {
      nama: "Itaduro (Brother)",
      id: "Mythical dari banner, Physical. Dipakai untuk buff, bukan damage: unit bertema JJK di range-nya mendapat +15% damage dan -5% SPA, kata pemain.",
      en: "A Mythical from the banner, Physical. He is there for the buff, not the damage: players say JJK units in his range get +15% damage and -5% SPA.",
      butir: {
        id: [
          "Unit yang mendapat buff-nya antara lain Raga, Gowjo, Toju, Jogu, dan Hakuro.",
          "Bonusnya tidak bertumpuk, jadi satu sudah cukup.",
          "Trait: Knight. Batas pemasangannya turun dari 3 menjadi 2, sedangkan dengan Emperor tinggal 1.",
        ],
        en: [
          "Units that get the buff include Raga, Gowjo, Toju, Jogu and Hakuro.",
          "The bonus does not stack, so one of him is enough.",
          "Trait: Knight. It lowers his placement limit from 3 to 2, while Emperor leaves only 1.",
        ],
      },
    },
    {
      nama: "Butcher (Cold Killer)",
      id: "Physical dengan bleed, batas pemasangan 2. Unit gratis dari minipass-nya, yang terisi dengan membunuh musuh.",
      en: "Physical with bleed, placement limit 2. A free unit from his minipass, which fills as you take down enemies.",
      butir: {
        id: [
          "Butcher ada di 50,000 kill dan Shiny Butcher di 100,000. Tier sebelumnya memberi Gems, gold, dan Trait Shards.",
          "Sesudah evolusi, musuh kehilangan 35% damage-nya tiap detik selama 5 detik, kata pemain. Kebanyakan menyarankan Ether, tapi seorang pemilik tidak melihat perubahan pada bleed-nya.",
          "Seorang pemain mengira bleed juga menahan musuh yang memulihkan diri. Di Jupiter ia tidak berguna.",
          "Ia bagus di awal, tapi pemain menyarankan tidak menghabiskan banyak Trait Shards untuknya.",
          "Evolusi: 25,000 gold, 1 Human Heart dari Crafting, 1 essence pelangi, dan 10 essence dari tiga warna.",
        ],
        en: [
          "Butcher sits at 50,000 kills and Shiny Butcher at 100,000. The tiers before them give Gems, gold and Trait Shards.",
          "Players say that once he is evolved, enemies lose 35% of his damage every second for 5 seconds. Most recommend Ether, but one owner saw no change to the bleed.",
          "One player thinks bleed also counters enemies that regenerate. He is useless in Jupiter.",
          "He is good early on, but players advise against spending many Trait Shards on him.",
          "Evolution: 25,000 gold, 1 Human Heart from Crafting, 1 rainbow essence and 10 essences in each of three colours.",
        ],
      },
      foto: [g("butcher-pass", "Minipass Butcher: tier gratis sampai 100,000 kill", "The Butcher minipass: free tiers up to 100,000 kills", true)],
    },
    {
      nama: "Dancing Girl",
      id: "Support dari battle pass. Kata seorang pemain, versi biasa ada di baris gratis dan versi shiny di baris Premium.",
      en: "A support from the battle pass. One player says the normal version is on the free row and the shiny one on the Premium row.",
      butir: {
        id: [
          "Party Time: menurunkan biaya upgrade unitmu dan memberi Damage Boost ke semua unitmu di mana pun. Keduanya bertambah seiring upgrade-nya.",
          "Hype Squad: unit farm di range-nya menghasilkan 500 yen tambahan tiap pembayaran, naik 50 yen setiap 2 wave.",
          "Letakkan unit farm di range-nya. Unit damage tidak perlu dekat dengannya.",
        ],
        en: [
          "Party Time: lowers the upgrade cost of your units and gives a Damage Boost to all your units wherever they stand. Both grow with her upgrades.",
          "Hype Squad: farm units in her range make 500 extra yen per payout, growing by 50 yen every 2 waves.",
          "Keep your farm unit in her range. Your damage units do not need to be near her.",
        ],
      },
      foto: [g("party-time", "Passive Party Time dan Hype Squad", "The Party Time and Hype Squad passives", true)],
    },
    {
      nama: t("Hakuro dan Mr. B.E.S.T", "Hakuro and Mr. B.E.S.T"),
      id: "Dua unit farm utama. Pilih berdasarkan panjang stage-nya:",
      en: "The two main farm units. Choose by how long the stage is:",
      butir: {
        id: [
          "Mr. B.E.S.T: 550 yen dan bisa dipasang dua. Dua unit di upgrade penuh menghasilkan kira-kira 9K yen per wave, kata pemain. Cocok sampai sekitar 15 wave.",
          "Hakuro: 750 yen, sekitar 9K yen per wave sendirian di upgrade penuh. Lebih baik untuk 20 wave ke atas. Di gambar ini 12.2K karena trait Midas.",
          "Saat bar Fever Hakuro mencapai 100, kamu bisa memakai Arcade Den. Hasilnya acak, yaitu yen tambahan atau buff.",
          "Mr. B.E.S.T kadang memberi tugas. Salah satunya meminta kamu menjual unit terkuatmu, dan itu boleh diabaikan.",
          "Level tidak menaikkan pendapatan unit farm, kata pemain, jadi simpan makananmu untuk unit damage.",
        ],
        en: [
          "Mr. B.E.S.T: 550 yen, and you can place two. Players say two of them fully upgraded make roughly 9K yen per wave. Good up to about 15 waves.",
          "Hakuro: 750 yen, about 9K yen per wave on his own at full upgrades. Better from 20 waves up. He makes 12.2K in this picture because of the Midas trait.",
          "When Hakuro's Fever bar reaches 100 you can use Arcade Den. The result is random, either extra yen or a buff.",
          "Mr. B.E.S.T sometimes gives you a task. One of them asks you to sell your strongest unit, and you can ignore it.",
          "Players say levels do not raise the income of farm units, so keep your food for damage units.",
        ],
      },
      foto: [g("hakuro-window", "Hakuro di upgrade 6/6 dengan trait Midas: 12.2K yen", "Hakuro at upgrade 6/6 with the Midas trait: 12.2K yen")],
    },
    {
      nama: "Pop King (Thriller)",
      id: "Tester menaruhnya di tier S, tapi banyak pemain kecewa karena serangannya cuma keluar tiap 16-20 detik. Nilainya ada di buff dan yen:",
      en: "Testers put him in tier S, but many players are let down because he attacks only every 16-20 seconds. His value is in buffs and yen:",
      butir: {
        id: [
          "Pop King: unit yang menyerang musuh yang baru ia serang mendapat Tempo selama 10 detik, yaitu -10% SPA dan +30% damage.",
          "Bestseller: Album bisa dijual 5 wave sesudah muncul. Harganya (500 yen + kill) x kill / 5, dihitung dari kill sejak penjualan terakhir, sampai 500.",
          "Global Acknowledgment: tiap Album yang terjual menambah damage 10% x nomor Album, range 3% x nomor Album, dan 50 yen di pembayaran dasarnya.",
          "Absolute Wealth: unit farm di range-nya mendapat yen tambahan sebesar 5% harga Album saat itu.",
          "Item evolusi: 10 CD Disc, kata pemain. Disc dijual di toko gold (Bazaar), 2 atau 3 per restock, dan tidak selalu ada.",
        ],
        en: [
          "Pop King: units that attack enemies he attacked recently get Tempo for 10 seconds, which is -10% SPA and +30% damage.",
          "Bestseller: Albums can be sold 5 waves after they appear. The price is (500 yen + kills) x kills / 5, counting his kills since the last sale, up to 500.",
          "Global Acknowledgment: each sold Album adds 10% x Album number to his damage, 3% x Album number to his range, and 50 yen to his base payout.",
          "Absolute Wealth: farm units in his range earn extra yen equal to 5% of the current Album price.",
          "Evolution item: 10 CD Discs, according to players. The gold shop (Bazaar) sells 2 or 3 per restock, and not in every restock.",
        ],
      },
      foto: [g("pop-king-passives", "Empat passive Pop King (Thriller)", "The four Pop King (Thriller) passives", true)],
    },
    {
      nama: t("Golden Feddy dan Feddy", "Golden Feddy and Feddy"),
      id: "Dua unit kontrol yang murah untuk pemain baru:",
      en: "Two cheap control units for newer players:",
      butir: {
        id: [
          "Unstable Energy, passive Golden Feddy: tiap serangan punya peluang 25% memindahkan musuh mundur 15 stud di jalur dan memperlambatnya 10% selama 5 detik. Musuh yang sama baru bisa terkena lagi sesudah 6 detik.",
          "Itu juga berlaku untuk boss, kata pemain. Seorang pemain mengalahkan boss Snowed In Act 6 dengan cara ini.",
          "Golden Feddy di 5/5: 16.7K damage, SPA 5.3 detik, range 30.",
          "Dekat Golden Feddy yang sudah evolusi, Foxy, Feddy, dan Bonni menjadi lebih kuat, kata pemain. Semuanya harus berada di range-nya.",
          "Feddy biasa: berhenti di upgrade 1 sampai 3 kalau kamu memakainya untuk stun. Upgrade keempat memperlambat serangannya, kata seorang pemain.",
        ],
        en: [
          "Unstable Energy, the Golden Feddy passive: each attack has a 25% chance to teleport enemies back 15 studs on the path and slow them by 10% for 5 seconds. The same enemy can only be hit by it again after 6 seconds.",
          "Players say it works on bosses too. One player beat the Snowed In Act 6 boss this way.",
          "Golden Feddy at 5/5: 16.7K damage, 5.3 seconds SPA, 30 range.",
          "Players say Foxy, Feddy and Bonni get stronger near an evolved Golden Feddy. They all have to stand in his range.",
          "Normal Feddy: stop at upgrade 1 to 3 if you use him for stuns. One player says the fourth upgrade slows his attacks.",
        ],
      },
      foto: [g("feddy-window", "Golden Feddy di upgrade 5/5", "Golden Feddy at upgrade 5/5"), g("passive-feddy", "Teks passive Unstable Energy", "The Unstable Energy passive text", true)],
    },
    {
      nama: t("Unit pendukung lain", "Other support units"),
      id: "Peran singkatnya menurut pemain:",
      en: "Their roles in short, according to players:",
      butir: {
        id: [
          "Chad: memperlambat musuh dan mudah dievolusi. Item-nya dumbbell dari Royal Clash Mastery.",
          "Honeybun Bandit: menurunkan pertahanan musuh terhadap kedua tipe damage.",
          "CEO: passive CEO Voting memberi +5% untuk tiap unit lain di range-nya. Belum ada yang bisa memastikan stat mana yang naik.",
        ],
        en: [
          "Chad: slows enemies and is easy to evolve. His item is the dumbbell from Royal Clash Mastery.",
          "Honeybun Bandit: lowers enemy defence against both damage types.",
          "CEO: the CEO Voting passive gives +5% for each other unit in range. Nobody could say for sure which stat it raises.",
        ],
      },
    },
    {
      nama: t("Unit langka", "Rare units"),
      id: "Jangan menyusun rencana di sekitar unit ini:",
      en: "Do not build your plan around these:",
      butir: {
        id: [
          "c00lkid: Universal dari Meme Token, cuma 100 salinan. Di 9/9 milik seorang pemain: 368K damage, SPA 5.1 detik. Ia bilang unit ini tidak bisa dipakai di Meme Rift.",
          "Speed: Secret yang bergantian dengan Toju di banner. Tester menaruhnya di SS, sedangkan banyak pemain lebih memilih Toju, karena Toju punya True damage.",
          "Homelander: hadiah peringkat turnamen, kata pemain.",
          "Conqueror: hadiah leaderboard Meme Rift yang dibagikan di akhir season, kata pemain.",
        ],
        en: [
          "c00lkid: a Universal from the Meme Token, only 100 copies. One player's at 9/9: 368K damage, 5.1 seconds SPA. That player says he cannot be used in the Meme Rift.",
          "Speed: a Secret that takes turns with Toju on the banner. Testers put him in SS, while many players prefer Toju, who has True damage.",
          "Homelander: a reward for tournament rank, according to players.",
          "Conqueror: a Meme Rift leaderboard reward handed out at the end of the season, according to players.",
        ],
      },
      foto: [g("coolkid-window", "c00lkid di upgrade 9/9", "c00lkid at upgrade 9/9")],
    },
    {
      nama: t("Sebelum menekan Evolve", "Before you press Evolve"),
      id: "Empat hal yang sering ditanyakan:",
      en: "Four things players keep asking:",
      butir: {
        id: [
          "Trait dan nilai stat tetap sama, jadi kamu boleh me-roll sebelum atau sesudah evolusi.",
          "Level bisa turun. Beberapa pemain melihat Zapper atau Sorceress level 50 menjadi sekitar level 35, sedangkan satu pemain lain tidak kehilangan level. Siapkan makanan.",
          "Setiap unit cuma butuh satu item khusus, kecuali Pop King yang butuh 10 CD Disc.",
          "Simpan 50,000 gold untuk Raga atau CaseOh. Butcher butuh 25,000.",
        ],
        en: [
          "Traits and stat grades stay the same, so you can roll before or after evolving.",
          "The level can drop. Several players saw a level 50 Zapper or Sorceress come out at about level 35, while another lost nothing. Keep some food ready.",
          "Each unit needs just one special item, except Pop King, who needs 10 CD Discs.",
          "Save 50,000 gold for Raga or CaseOh. Butcher takes 25,000.",
        ],
      },
    },
  ],
};
