// Halaman "Traits, Stats & Curses" di panduan Meme Defense. Teks trait, peluang, nilai grade, dan aturan curse dibaca dari screenshot
// pemain di Discord resminya (24 sampai 29 Desember 2026). Hitungan kami sendiri disebut di teksnya.
// Tidak ditulis: teks trait farm Midas (tidak pernah terlihat), rumor pity Meme God di 50 roll, dan trait Bullseye (screenshot-nya buram).
import { g, t } from "./meme-defense-gambar.mjs";

export const trait = {
  judul: t("Panduan trait, stat, dan curse", "Trait, stat and curse guide"),
  ket: t(
    "Teks trait yang paling dicari, kartu Meme God, nilai grade stat, dan peluang curse. Dibaca dari layar game di screenshot pemain, 24 sampai 29 Desember 2026.",
    "The text of the most wanted traits, the Meme God cards, what stat grades are worth and the curse odds. Read from game screens in player screenshots, 24 to 29 December 2026.",
  ),
  baris: [
    {
      nama: t("Cara kerja trait", "How traits work"),
      id: "Satu roll memakai 1 Trait Shard. Yang perlu kamu tahu sebelum mulai:",
      en: "One roll costs 1 Trait Shard. What to know before you start:",
      butir: {
        id: [
          "Setiap unit punya dua slot, tapi cuma slot bertanda ACTIVE yang bekerja. Dua trait tidak dijumlahkan.",
          "Punya trait bagus? Tekan tombol panah untuk pindah slot, lalu roll di sana. Trait lama tetap tersimpan.",
          "\"Placement limit\" di kartu trait adalah batas, bukan tambahan. Knight membatasi unit sampai 2, sedangkan Emperor dan Meme God sampai 1.",
          "Pasang filter dulu. Roll berhenti sendiri begitu trait yang kamu kunci keluar.",
          "Trait Index berisi 17 trait serang: 4 Mythical, 7 Legendary, 3 Epic, dan 3 Rare. Peluang keempat Mythical digabung 2%.",
          "Pity menjamin trait itu begitu barnya penuh: Ether 750, Emperor 1,500, Meme God 3,000.",
          "Trait History cuma menyimpan 50 roll terakhir, kata seorang pemain.",
        ],
        en: [
          "Every unit has two slots, but only the one marked ACTIVE works. Two traits do not add up.",
          "Got a good trait? Press the arrows to switch slots, then roll there. The old trait stays stored.",
          "\"Placement limit\" on a trait card is a cap, not a bonus. Knight caps a unit at 2, while Emperor and Meme God cap it at 1.",
          "Set the filter first. Rolling stops by itself as soon as a trait you locked comes up.",
          "The Trait Index lists 17 attack traits: 4 Mythical, 7 Legendary, 3 Epic and 3 Rare. All four Mythicals together have a 2% chance.",
          "Pity guarantees a trait when its bar fills: Ether at 750, Emperor at 1,500, Meme God at 3,000.",
          "One player says Trait History keeps only the last 50 rolls.",
        ],
      },
      foto: [g("two-slots", "Dua slot trait: Knight tersimpan, Emperor aktif", "Two trait slots: Knight stored, Emperor active"), g("trait-index", "Trait Index dengan peluang, efek, dan bar pity", "The Trait Index with odds, effects and pity bars", true)],
    },
    {
      nama: "Meme God",
      id: "Mythical, 0.1%, pity 3,000. +300% damage, -5% SPA, +5% range, ditambah satu kartu. Kartunya ditawarkan tiga, diambil acak dari lima yang sudah terlihat:",
      en: "Mythical, 0.1%, pity at 3,000. +300% damage, -5% SPA, +5% range, plus one card. You are offered three, picked at random from the five seen so far:",
      butir: {
        id: [
          "Power UP: +2% damage tiap wave, sampai +100%.",
          "Rage: sesudah 20 kill, -20% SPA selama 10 detik.",
          "Arch-Mage: +50% DoT.",
          "Overseer: +10% range.",
          "Midas: -15% damage, +35% uang dari musuh yang dibunuh.",
        ],
        en: [
          "Power UP: +2% damage each wave, up to +100%.",
          "Rage: after 20 eliminations, -20% SPA for 10 seconds.",
          "Arch-Mage: +50% DoT.",
          "Overseer: +10% range.",
          "Midas: -15% damage, +35% money gained from eliminations.",
        ],
      },
      foto: [g("meme-god-rage", "Pilihan kartu Meme God: Midas, Rage, dan Overseer", "A Meme God card choice: Midas, Rage and Overseer", true)],
    },
    {
      nama: t("Kartu Meme God mana yang dipilih", "Which Meme God card to pick"),
      id: "Pilihannya tidak bisa diganti, jadi tentukan sebelum membuka kartunya:",
      en: "The choice is final, so decide before you open the cards:",
      butir: {
        id: [
          "Unit damage biasa: Power UP. Bonus penuhnya baru tercapai di wave 50, jadi di stage 20 wave kamu baru mencapai sekitar +40% di wave terakhir.",
          "Unit bakar atau bleed, seperti Jogu atau Butcher: Arch-Mage. Kartu ini tidak memberi DoT ke unit yang belum punya.",
          "Rage adalah pilihan kedua untuk unit damage, tapi seorang pemain menyebutnya terbuang di 67 Kid yang sudah penuh.",
          "Midas jarang berguna, karena damage turun dan uangnya cuma dari kill. Jangan tertukar dengan trait farm yang juga bernama Midas.",
          "Pilih saat itu juga. Seorang pemain yang keluar sebelum memilih tidak menemukan kartu apa pun di unitnya.",
          "Kartu yang kamu pilih muncul di bagian bawah daftar Passives unit itu.",
        ],
        en: [
          "Normal damage units: Power UP. The full bonus only comes at wave 50, so in a 20 wave stage you only reach about +40% on the last wave.",
          "Burn or bleed units, such as Jogu or Butcher: Arch-Mage. It does not give DoT to a unit that has none.",
          "Rage is the second choice for damage units, but one player calls it wasted on a fully upgraded 67 Kid.",
          "Midas is rarely worth it, because damage drops and the money only comes from kills. Do not mix it up with the farm trait that is also called Midas.",
          "Choose right away. One player who left before choosing found no card on the unit at all.",
          "The card you chose appears at the bottom of that unit's Passives list.",
        ],
      },
      foto: [g("power-up", "Kartu Power UP di daftar passive", "The Power UP card in the passive list", true)],
    },
    {
      nama: "Emperor",
      id: "Mythical, 0.3%, pity 1,500, batas pemasangan 1. Teks lengkapnya: +150% damage, -10% SPA, -10% range. Passive: +75% damage dan -10% SPA selama kurang dari 4 unit lain ada di range-nya, dan -10% SPA lagi selama range-nya di bawah 35.",
      en: "Mythical, 0.3%, pity at 1,500, placement limit 1. The full text: +150% damage, -10% SPA, -10% range. Passive: +75% damage and -10% SPA while fewer than 4 other units are in range, and another -10% SPA while range is below 35.",
      butir: {
        id: [
          "Kalau bonusnya aktif, totalnya +225% damage, dibanding +300% dari Meme God.",
          "Paling banyak 3 unit lain boleh ada di range-nya. Taruh unit farm dan support agak jauh.",
          "Curse atau stat yang menaikkan range di atas 35 mematikan bonus SPA terakhir.",
        ],
        en: [
          "With the bonus active it adds up to +225% damage, against +300% from Meme God.",
          "At most 3 other units may stand in its range. Keep your farm and support units further away.",
          "A curse or stat that lifts range above 35 switches off the last SPA bonus.",
        ],
      },
    },
    {
      nama: "Knight",
      id: "Mythical, 0.85%, batas pemasangan 2. +135% damage, -10% SPA, dan +5% range untuk tiap unit ber-trait Knight di dekatnya, paling banyak 2.",
      en: "Mythical, 0.85%, placement limit 2. +135% damage, -10% SPA, and +5% range for each nearby unit with Knight, up to 2.",
      butir: {
        id: [
          "Terbaik untuk unit yang bisa dipasang dua kali: Zapper, Ultra Knight, Doom, dan Toju.",
          "Hitung kedua salinannya. Seorang pemain melihat 121K damage di satu Toju dengan Emperor, sedangkan pemain lain mendapat 87K dari masing-masing dua Toju dengan Knight.",
          "Cukup baik juga untuk unit dengan batas 1 sampai kamu mendapat Emperor atau Meme God.",
        ],
        en: [
          "Best for units you can place twice: Zapper, Ultra Knight, Doom and Toju.",
          "Count both copies. One player saw 121K damage on a single Toju with Emperor, while another got 87K from each of two Tojus with Knight.",
          "It is also fine on units with a limit of 1 until you roll Emperor or Meme God.",
        ],
      },
    },
    {
      nama: "Ether",
      id: "Mythical, 0.75%, pity 750, batas pemasangan 2. Teks lengkapnya: +125% damage, +85% DoT, -5% SPA, +10% range. Bonus DoT-nya cuma berguna kalau passive unitmu menyebut burn, bleed, atau slash.",
      en: "Mythical, 0.75%, pity at 750, placement limit 2. The full text: +125% damage, +85% DoT, -5% SPA, +10% range. The DoT bonus only helps if your unit's passives mention burn, bleed or slash.",
      butir: {
        id: [
          "Cocok: Jogu, Doom yang sudah evolusi, dan Toju dengan Playful Cloud.",
          "Butcher: kebanyakan pemain menyarankannya, tapi seorang pemilik mengukur bleed-nya dan tidak melihat perubahan.",
          "Untuk unit tanpa DoT, Knight lebih baik di batas pemasangan yang sama: +135% damage dan -10% SPA. Ether cuma unggul di range (+10%). Ini berlaku untuk Raga, 67 Kid, Lazybones, CaseOh, dan Zapper.",
        ],
        en: [
          "Good on: Jogu, evolved Doom, and Toju with Playful Cloud.",
          "Butcher: most players recommend it, but one owner measured his bleed and saw no change.",
          "On units without DoT, Knight is better at the same placement limit: +135% damage and -10% SPA. Ether only wins on range (+10%). That goes for Raga, 67 Kid, Lazybones, CaseOh and Zapper.",
        ],
      },
    },
    {
      nama: t("Trait untuk unit farm", "Traits for farm units"),
      id: "Unit farm punya kumpulan trait sendiri. Teksnya di dalam game:",
      en: "Farm units have their own set of traits. The in-game text:",
      butir: {
        id: [
          "Golden Touch, Epic: +25% yen, kata pemain.",
          "Business Man: +3% Yen Generation per wave yang selesai, maksimal 30%.",
          "Investor, Legendary 1.5%: kamu mendapat 5% dari yen-mu di awal tiap wave selama unitnya terpasang, maksimal 5K per wave. Tidak bertumpuk.",
          "Financier, Legendary 1.1%: 100% Yen Generation setiap wave ke-5.",
          "Stakeholder, Mythical 0.5%, pity 300: 20% Yen Generation dari wave itu masuk bank, lalu keluar tiap 3 wave dengan bonus 55%.",
          "Midas, Mythical 0.1%: teksnya belum kami lihat. Seorang pemilik Hakuro mendapat 12.2K yen per wave dengannya, dibanding sekitar 9K tanpa trait.",
        ],
        en: [
          "Golden Touch, Epic: +25% yen, according to players.",
          "Business Man: +3% Yen Generation per completed wave, max 30%.",
          "Investor, Legendary 1.5%: you earn 5% of your yen at the start of each wave while the unit is placed, capped at 5K per wave. It does not stack.",
          "Financier, Legendary 1.1%: 100% Yen Generation every 5th wave.",
          "Stakeholder, Mythical 0.5%, pity at 300: 20% of the current wave's Yen Generation goes into a bank, released every 3 waves with a 55% bonus.",
          "Midas, Mythical 0.1%: we have not seen its text. One Hakuro owner made 12.2K yen per wave with it, against about 9K without a trait.",
        ],
      },
      foto: [
        g("stakeholder", "Kartu Stakeholder", "The Stakeholder card"),
        g("investor", "Kartu Investor, dengan Financier di slot satunya", "The Investor card, with Financier in the other slot"),
        g("business-man", "Kartu Business Man", "The Business Man card", true),
      ],
    },
    {
      nama: t("Golden Touch atau Business Man", "Golden Touch or Business Man"),
      id: "Golden Touch bekerja sejak wave 1. Business Man baru melewati 25% sesudah 9 wave selesai, jadi di stage 15 wave Golden Touch lebih untung menurut hitungan kami. Kebanyakan pemain berhenti di Golden Touch dan menyimpan Trait Shards untuk unit damage.",
      en: "Golden Touch works from wave 1. Business Man only passes 25% after 9 completed waves, so by our count Golden Touch pays more in a 15 wave stage. Most players stop at Golden Touch and save their Trait Shards for damage units.",
      foto: [g("financier", "Teks Financier di daftar passive", "The Financier text in the passive list", true)],
    },
    {
      nama: t("Trait terbaik untuk tiap unit", "Best trait for each unit"),
      id: "Saran yang paling sering muncul di chat pemain:",
      en: "The advice that comes up most often among players:",
      butir: {
        id: [
          "Raga, Lazybones, dan CaseOh: Meme God dengan Power UP, lalu Emperor, lalu Knight.",
          "67 Kid: Meme God dengan Power UP, lalu Knight. Pemain bilang Emperor bertabrakan dengan passive-nya, yang butuh unit lain di dekatnya.",
          "Toju: Emperor atau Meme God kalau kamu memasang satu, Knight kalau memasang dua. Ether kalau kamu tetap memakai Playful Cloud.",
          "Zapper, Ultra Knight, dan Doom: Knight.",
          "Jogu dan Butcher: Ether.",
          "Itaduro: Knight. Batas pemasangannya turun dari 3 menjadi 2, sedangkan dengan Emperor tinggal 1.",
          "Hakuro dan Mr. B.E.S.T: Golden Touch sudah cukup.",
        ],
        en: [
          "Raga, Lazybones and CaseOh: Meme God with Power UP, then Emperor, then Knight.",
          "67 Kid: Meme God with Power UP, then Knight. Players say Emperor clashes with his passive, which wants other units nearby.",
          "Toju: Emperor or Meme God if you place one, Knight if you place two. Ether if you stay on Playful Cloud.",
          "Zapper, Ultra Knight and Doom: Knight.",
          "Jogu and Butcher: Ether.",
          "Itaduro: Knight. It lowers his placement limit from 3 to 2, while Emperor leaves only 1.",
          "Hakuro and Mr. B.E.S.T: Golden Touch is enough.",
        ],
      },
    },
    {
      nama: t("Mendapat Trait Shards", "Getting Trait Shards"),
      id: "Seorang pemain menghitung 400 sampai 500 Trait Shards dari quest, achievement, dan semacamnya di awal permainan. Sesudah itu sumbernya sedikit, jadi simpan untuk unit Secret.",
      en: "One player counts 400 to 500 Trait Shards from quests, achievements and similar early on. After that they become scarce, so save them for a Secret unit.",
      butir: {
        id: [
          "Raid shop: 50 shard, masing-masing 50 koin raid.",
          "Milestone event Jupiter: 50 shard, sekali saja.",
          "Meme Rift: 25 shard di lantai 50, lalu 33, 36, 39, dan 42 di lantai hadiah berikutnya.",
          "Crafting: 15 Possibility Fragment dan 3K gold untuk 1 shard, kata pemain.",
          "Milestone level pemain. Di level 70 seorang pemain mengambil 11 shard, 2,350 Gems, dan 2,450 gold.",
        ],
        en: [
          "Raid shop: 50 shards at 50 raid coins each.",
          "Jupiter event milestones: 50 shards, once only.",
          "Meme Rift: 25 shards on floor 50, then 33, 36, 39 and 42 on the next reward floors.",
          "Crafting: 15 Possibility Fragments and 3K gold for 1 shard, according to players.",
          "Player level milestones. At level 70 one player claimed 11 shards, 2,350 Gems and 2,450 gold.",
        ],
      },
    },
    {
      nama: t("Nilai grade stat", "What stat grades are worth"),
      id: "Satu roll memakai 1 Stat Cube. Grade yang sama bisa punya nilai sedikit berbeda. Dari beberapa layar pemain:",
      en: "One roll costs 1 Stat Cube. The same grade can come with slightly different values. From several players' screens:",
      butir: {
        id: [
          "67, peluang 0.15%: damage +20% sampai +22%, SPA -10%.",
          "SSS, 0.8%: SPA -9.8%, range +9.8%.",
          "SS, 1.05%: damage +18.5% sampai +19%, SPA sekitar -9.4%, range sekitar +9.4%.",
          "S+, 1.5%: damage +17.9%, SPA sekitar -9%. S, 2%: damage sekitar +17%, SPA -8.7%.",
          "S-, 3%: range sekitar +8%. A, 4%: damage +12.7%.",
          "B+, 10%: range +4.6%. B, 19%: damage +4.4% sampai +6.3%, range +3.1%. B-, 17%: damage +1.1%.",
          "C+, 12%: range -1.5%. C-, 7%: damage -7.3%, dan SPA +6.3% yang berarti lebih lambat.",
        ],
        en: [
          "67, 0.15% chance: damage +20% to +22%, SPA -10%.",
          "SSS, 0.8%: SPA -9.8%, range +9.8%.",
          "SS, 1.05%: damage +18.5% to +19%, SPA about -9.4%, range about +9.4%.",
          "S+, 1.5%: damage +17.9%, SPA about -9%. S, 2%: damage about +17%, SPA -8.7%.",
          "S-, 3%: range about +8%. A, 4%: damage +12.7%.",
          "B+, 10%: range +4.6%. B, 19%: damage +4.4% to +6.3%, range +3.1%. B-, 17%: damage +1.1%.",
          "C+, 12%: range -1.5%. C-, 7%: damage -7.3%, and SPA +6.3%, which means slower.",
        ],
      },
      foto: [g("stat-67", "Raga dengan dua grade 67: +22.0% damage dan -10.0% SPA", "A Raga with two 67 grades: +22.0% damage and -10.0% SPA")],
    },
    {
      nama: t("Kapan me-roll stat", "When to roll stats"),
      id: "Stat menambah paling banyak sekitar 20% damage, jauh di bawah trait Mythical. Urutannya: trait dulu, stat belakangan.",
      en: "Stats add about 20% damage at most, far less than a Mythical trait. So get the trait first and leave stats for later.",
      butir: {
        id: [
          "Tunggu Worthiness mencapai 3,000 kill untuk boost pertama. Bar penuhnya 10,000 kill.",
          "Kejar damage dulu, karena SPA dan range paling tinggi cuma sekitar 10%.",
          "Gembok kuning di samping grade cuma menghentikan auto reroll. Untuk menahan satu stat, kamu perlu Stat Lock.",
        ],
        en: [
          "Wait until Worthiness reaches 3,000 takedowns for the first boost. The full bar is 10,000 takedowns.",
          "Go for damage first, because SPA and range top out at about 10%.",
          "The yellow lock next to a grade only stops auto reroll. To keep a stat you need a Stat Lock.",
        ],
      },
    },
    {
      nama: "Stat Transfer",
      id: "Memindahkan grade ke unit lain. Kata pemain, rarity keduanya harus sama. Ketiga grade sekaligus memakai 30,000 gold.",
      en: "Moves grades to another unit. Players say both need the same rarity. All three grades together cost 30,000 gold.",
      butir: {
        id: [
          "Unit kiri adalah Sacrifice: grade yang dipindahkan di-roll ulang, dan ia kehilangan level serta trait-nya. Unit kanan adalah Keep.",
          "Klik cuma grade yang mau kamu pindahkan, lalu cek lagi sebelum menekan Transfer Stats.",
          "Trait yang aktif ikut hilang dari unit yang dikorbankan. Seorang pemain menguji bahwa trait di slot kedua selamat, jadi pindahkan slot aktifnya dulu kalau trait-nya berharga.",
        ],
        en: [
          "The left unit is the Sacrifice: the grades you move are rerolled on it, and it loses its level and traits. The right unit is the one you Keep.",
          "Click only the grades you want to move, then check again before you press Transfer Stats.",
          "The sacrificed unit loses its active trait. One player tested that the trait in the second slot survives, so switch the active slot first if the trait is valuable.",
        ],
      },
    },
    {
      nama: "Soul Transfer",
      id: "Memindahkan trait dan stat ke salinan lain dari unit yang sama, misalnya dari Raga biasa ke Raga shiny. Biayanya 30,000 gold. Unit asalnya dihapus, sedangkan tujuannya tetap memakai level sendiri. Shiny tidak punya stat lebih tinggi, cuma tampilannya berbeda.",
      en: "Moves traits and stats to another copy of the same unit, for example from a normal Raga to a shiny one. It costs 30,000 gold. The source is deleted and the target keeps its own level. Shiny units have no better stats, only a different look.",
    },
    {
      nama: t("Peluang curse", "Curse odds"),
      id: "Satu curse memakai 1 Cursed Finger. Untuk tiap stat, layarnya menulis:",
      en: "One curse uses 1 Cursed Finger. For each stat the screen shows:",
      butir: {
        id: [
          "Boost 33.33%: stat membaik 2% sampai 12%.",
          "Backlash 33.33%: stat memburuk 2% sampai 12%.",
          "Untouched 33.33%: tidak berubah.",
          "Setiap curse menaikkan satu stat dan menurunkan yang lain. Di SPA, boost berarti serangan lebih cepat.",
        ],
        en: [
          "Boost 33.33%: the stat gets better by 2% to 12%.",
          "Backlash 33.33%: the stat gets worse by 2% to 12%.",
          "Untouched 33.33%: no change.",
          "Every curse boosts one stat and weakens another. On SPA, a boost means faster attacks.",
        ],
      },
      foto: [g("curse", "67 Kid dengan curse: SPA 11.1% lebih cepat, damage turun 7.4%", "A cursed 67 Kid: SPA 11.1% faster, damage down 7.4%")],
    },
    {
      nama: t("Curse yang layak disimpan", "Curses worth keeping"),
      id: "Patokan dari seorang pemain berpengalaman: damage naik di atas 10% dengan range turun kurang dari 6%. Contoh yang disimpan pemain:",
      en: "The rule of one experienced player: more than 10% damage with less than 6% range lost. Examples players kept:",
      butir: {
        id: [
          "Raga: +10.6% damage dengan -3.6% range.",
          "CaseOh: SPA 9.3% lebih cepat dengan -7.1% range.",
          "67 Kid: pemain lebih suka SPA yang lebih cepat dengan mengorbankan range.",
          "Curse tidak bisa dihapus, cuma di-roll ulang. Kalau hasilnya sudah bagus, berhenti.",
        ],
        en: [
          "Raga: +10.6% damage with -3.6% range.",
          "CaseOh: SPA 9.3% faster with -7.1% range.",
          "67 Kid: players prefer faster SPA at the cost of range.",
          "A curse cannot be removed, only rerolled. Stop once you have a good one.",
        ],
      },
    },
    {
      nama: "Cursed Finger",
      id: "Dijual di raid shop seharga 150 koin raid, paling banyak 15 per restock mingguan. Wiki di dalam game menulis dua sumber lain: 1 dari quest VIP, dan 20 dari 8 tier battle pass Season 1. Raid Cursed Beach Act 3 di Hard memberi sekitar 245 koin, jadi 15 Finger butuh kira-kira 10 kemenangan.",
      en: "Sold in the raid shop for 150 raid coins, up to 15 per weekly restock. The in-game Wiki lists two other sources: 1 from a VIP quest, and 20 across 8 tiers of the Season 1 battle pass. Cursed Beach Act 3 on Hard pays about 245 coins, so 15 Fingers take roughly 10 wins.",
    },
    {
      nama: t("Menaikkan level unit", "Levelling your units"),
      id: "Level tertinggi 50, dan cuma makanan yang menambah EXP.",
      en: "The maximum is level 50, and only food gives EXP.",
      butir: {
        id: [
          "Satu Pizza memberi 25 EXP. Seorang pemain memakai 647 Pizza untuk menaikkan satu Mythical dari level 2 ke 44.",
          "Soul Essence, yang jatuh dengan peluang 50% di raid, disebut makanan terbaik oleh seorang pemain. Pemain lain menyebut Plush dari quest.",
          "Sisakan makanan untuk unit yang akan kamu evolusi, karena level bisa turun sesudahnya.",
        ],
        en: [
          "One Pizza gives 25 EXP. One player used 647 Pizzas to take a Mythical from level 2 to 44.",
          "Soul Essence, a 50% drop in raids, is the best food according to one player. Another names the Plush from quests.",
          "Keep some food for units you are about to evolve, because their level can drop afterwards.",
        ],
      },
    },
  ],
};
