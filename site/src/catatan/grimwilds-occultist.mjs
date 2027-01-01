// Halaman Occultist untuk panduan Grimwilds (subclass baru Warlock, 31 Des 2026). Bahan: kartu resmi developer di Trello (1 Jan 2027 00:15 UTC),
// catatan patch New Beginnings dan 1 Jan 2027 02:35 UTC, halaman class di dalam game, serta pesan dan screenshot pemain di Discord resminya.
// Sampai 1 Jan 08:30 UTC belum ada build yang teruji: skill tree di sini milik satu pemain dengan 35 poin dan sembilan oath, dan heirloom-nya belum terlihat.
import { g, t } from "./grimwilds-gambar.mjs";
import { b } from "./grimwilds-ikon.mjs";

export const occultist = {
  judul: t("Build Occultist", "Occultist build"),
  ket: t(
    "Occultist adalah subclass baru dari Warlock: penyerang dengan nuke besar, tapi mudah mati dan bisa berubah jadi musuh kalau kekuatannya dipakai berlebihan. Di sini ada cara membukanya langkah demi langkah dari kartu resmi developer, aturan Humanity dari halaman class di dalam game, semua skill, pilihan pact, dan skill tree pertama yang terlihat.",
    "The Occultist is the Warlock's new subclass: an attacker with huge nukes who dies easily and can turn into an enemy if you overuse the power. Here you find how to unlock it step by step from the developer's official card, the Humanity rules from the in-game class page, every skill, the pact choices and the first skill tree anyone has shown.",
  ),
  baris: [
    b("Syarat membukanya", "What you need to unlock it",
      "Siapkan ini di lobby sebelum berangkat.", "Get this ready in the lobby before you leave.", {
      butir: [
        ["Warlock level 25.", "A level 25 Warlock."],
        ["The Sealed Summons dari toko Runekeeper. The Painted Summons di toko yang sama untuk Visionary, jadi jangan tertukar.", "The Sealed Summons from the Runekeeper's shop. The Painted Summons in the same shop is for the Visionary, so don't mix them up."],
        ["Run di Dread 25 atau lebih, dan kamu harus bermain sebagai Warlock.", "A run at Dread 25 or higher, and you must play as the Warlock."],
        ["Teman. Developer menulis dengan huruf besar bahwa quest ini tidak disarankan untuk solo.", "Friends. The developer writes in capital letters that this quest is not recommended solo."],
      ],
    }),
    b("Cara menemukan Sealed Level", "How to find the Sealed Level",
      "Ujiannya ada di Hollow Below, area kedua.", "The trial is in the Hollow Below, the second area.", {
      langkah: [
        ["Beli The Sealed Summons, lalu mulai run Dread 25+ sebagai Warlock.", "Buy The Sealed Summons, then start a Dread 25+ run as a Warlock."],
        ["Selesaikan Grimwood dan masuk ke Hollow Below.", "Clear Grimwood and enter the Hollow Below."],
        ["Cari Sealed Level di pilihan jalan. Ia muncul secara acak, jadi bisa saja tidak ada di satu run.", "Look for the Sealed Level among the roads. It appears at random, so a run can go by without it."],
        ["Di dalam, selesaikan tiga ruangan untuk membangunkan tiga demon, lalu kembali ke altar.", "Inside, complete three rooms to wake three demons, then return to the altar."],
      ],
      foto: g("occultist-sealed-level", "Sealed Level di pilihan jalan", "The Sealed Level among the roads", 560),
    }),
    b("Ruangan 1: Issith dan lilin", "Room 1: Issith and the candles",
      "Di depanmu ada tiga jalan masuk, masing-masing dengan lilin.", "You face three entrances, each with a candle.", {
      langkah: [
        ["Lihat api lilinnya. Jalan yang benar punya api yang berdiri tegak.", "Look at the flames. The correct entrance has a flame that stands upright."],
        ["Masuk lewat jalan itu. Kalau salah, kamu kehilangan HP dan ditarik kembali.", "Take that entrance. If you are wrong, you lose health and get pulled back."],
        ["Ulangi sampai ujung, lalu periksa loker-loker di sana untuk menemukan sebuah rahasia.", "Repeat until the end, then search the lockers there for a secret."],
        ["Bisikkan rahasia itu ke kolam.", "Whisper the secret to the pool."],
      ],
      foto: g("occultist-correct-candle", "Lilin yang benar: apinya tegak ke atas", "The correct candle: its flame points straight up", 200),
    }),
    b("Ruangan 2: Noum dan matanya", "Room 2: Noum and its eyes",
      "Ini permainan diam dan jalan.", "This one is about moving and freezing.", {
      langkah: [
        ["Jalan ke ujung ruangan, tempat sebuah lentera menyala.", "Walk to the end of the room, where a lantern is burning."],
        ["Berhenti total setiap kali mata Noum terbuka. Kalau kamu bergerak, kamu diseret kembali ke awal.", "Stand completely still whenever Noum's eyes open. If you move, you are dragged back to the start."],
        ["Tiup lenteranya sampai padam.", "Blow out the lantern."],
        ["Tetap waspada sesudahnya. Mata itu terus muncul sampai seluruh ujian selesai.", "Stay alert afterwards. The eyes keep appearing for the rest of the encounter."],
      ],
    }),
    b("Ruangan 3: Othrak dan tiga pilar", "Room 3: Othrak and the three pillars",
      "Lengan Othrak menyerang dari bawah waktu kamu bergerak. Manfaatkan itu.", "Othrak's arm attacks from below when you move. Use that against it.", {
      langkah: [
        ["Bergeraklah di dekat salah satu pilar. Lengannya cuma menyerang waktu kamu bergerak.", "Keep moving near one of the pillars. The arm only attacks while you move."],
        ["Menghindar supaya serangannya mengenai pilar.", "Move out of the way so the attack hits the pillar."],
        ["Ulangi sampai ketiga pilar kena.", "Repeat until all three pillars have been hit."],
        ["Lengannya masih muncul sesekali sesudah itu, sama seperti mata Noum.", "The arm still shows up now and then afterwards, just like Noum's eyes."],
      ],
    }),
    b("Fight terakhir di altar", "The final fight at the altar",
      "Kembali ke altar dan letakkan tanganmu di atasnya. Di sinilah tim dibutuhkan.", "Go back to the altar and put your hand on it. This is where you need the team.", {
      butir: [
        ["Ketiga demon, Issith, Noum, dan Othrak, melawanmu bersamaan.", "All three demons, Issith, Noum and Othrak, fight you at the same time."],
        ["Tahu kapan harus Guard. Kata pemain yang sudah lolos, serangan besarnya membunuh dalam satu pukulan, tapi tandanya jelas: salah satunya mengangkat tangan. Kalau ragu, baca status effect mereka.", "Know when to Guard. A player who cleared it says the big attacks kill in one hit, but the sign is clear: one of them raises its hands. If in doubt, read their status effects."],
        ["Sesudah ketiganya kalah, demon keempat muncul. Simpan mana dan cooldown besarmu untuk itu.", "Once all three are down, a fourth demon appears. Save mana and your big cooldowns for it."],
        ["Kalahkan semuanya, lalu buat perjanjian dengan tiap demon. Sesudah itu Occultist terbuka.", "Beat them, then make a pact with each demon. After that the Occultist is unlocked."],
      ],
      foto: g("occultist-trial", "Fight di altar melawan Issith, Noum, dan Othrak", "The altar fight against Issith, Noum and Othrak", true),
    }),
    b("Pilihan pact sesudah menang", "The pacts you choose after winning",
      "Tiap demon menawarkan dua kartu dan kamu mengambil satu. Keenam kartu ini menguatkan skill Warlock-mu dengan sebuah harga. Ini bukan skill demon milik Occultist yang memakai Humanity.", "Each demon offers two cards and you take one. All six strengthen your Warlock skills at a cost. They are not the Occultist's demon skills that spend Humanity.", {
      butir: [
        ["The Fist After: sesudah Turn Loose, sebuah tinju memukul sampai 3 musuh untuk 6 damage, ditambah 3 per bayangan. Harganya: block-mu menahan 25% lebih sedikit.", "The Fist After: after Turn Loose, a fist hits up to 3 enemies for 6, plus 3 per shadow. The cost: your blocks stop 25% less."],
        ["Thrown by His Hand: tiap Dark Bolt ketiga memberi damage dua kali dan memecahkan Ward dulu. Harganya: max HP turun 10%.", "Thrown by His Hand: every third Dark Bolt deals double and breaks Ward first. The cost: 10% less max health."],
        ["Swallowed Blow: pukulan ke bayangan False Self menyembuhkan hero-nya 30% dari damage itu. Harganya: camp menyembuhkanmu 25% lebih sedikit.", "Swallowed Blow: hits on a False Self shadow heal its hero for 30% of the damage. The cost: camps heal you 25% less."],
        ["First Bite: bayangan dari The Long Dark menerima pukulan pertama untuk hero-nya. Harganya: kamu bergerak terakhir di ronde pertama tiap fight.", "First Bite: shadows from The Long Dark take the first hit meant for their hero. The cost: you act last in every first round."],
        ["It Guesses Wrong: tiap Chant of Malice mengalihkan satu serangan ke bayangan. Harganya: satu kartu boon di tiap pilihan tertutup.", "It Guesses Wrong: each Chant of Malice turns one attack onto the shadow. The cost: one boon card in each draft is face down."],
        ["Say a Name: tiap turn, Chant of Ruin memukul dua kali satu musuh yang disebut namanya. Harganya: potion dan makanan menyembuhkanmu 30% lebih sedikit.", "Say a Name: each turn, Chant of Ruin hits one named enemy twice. The cost: potions and meals heal you 30% less."],
      ],
      foto: g("occultist-pacts", "Dua pact dari Othrak", "Othrak's two pacts", true),
    }),
    b("Peran dan gaya bermain", "Role and playstyle",
      "Occultist terutama DPS, tapi ritualnya juga bisa mendukung tim.", "The Occultist is mainly a damage dealer, but its rituals can support the team too.", {
      butir: [
        ["Kamu punya dua cara bermain: menumbuhkan anggota tubuh ketiga demon untuk bertarung dari dekat, atau memulai ritual lambat yang memanggil mereka langsung.", "You have two ways to fight: grow the three devils' limbs and fight up close, or start slow rituals that call them up in person."],
        ["Kata seorang pemain, anggota tubuh itu untuk damage, sedangkan ritual biasanya untuk mendukung tim.", "One player says the limbs are for damage, while the rituals are usually support."],
        ["Kesan pertama terbelah. Ada yang menyebutnya sangat seru dengan banyak pilihan jurus. Ada juga yang kesulitan dan bilang cuma The Reaver yang membuatnya layak dipakai.", "First impressions are split. Some call it great fun with lots of moves. Another player struggles and says only The Reaver makes it playable."],
        ["Seorang pemain yang baru membaca skill-nya menyebutnya glass cannon: damage tinggi, pertahanan tipis.", "One player who had only read its skills calls it a glass cannon: high damage, thin defense."],
        ["Jangan pilih class ini untuk menyembuhkan. Kata seorang pemain, ia kebalikan dari Priest.", "Don't pick it to heal. One player calls it the complete opposite of a Priest."],
      ],
    }),
    b("Cara kerja Humanity", "How Humanity works",
      "Aturan ini dari halaman class di dalam game.", "These rules are from the in-game class page.", {
      butir: [
        ["Kamu memulai run dengan 100 Humanity, dan pact-mu memakainya. Kalau mana kurang untuk satu pact, sisanya dibayar dengan Humanity.", "You start a run with 100 Humanity and your pacts spend it. If you're short on mana for a pact, you pay the rest with Humanity."],
        ["Yang mengembalikannya: 5 untuk tiap fight yang dimenangkan, 10 di camp, dan 5 kalau ritual selesai tanpa Forfeit. Harrow, Wring Dry, dan membunuh musuh yang Harrowed juga memberi sedikit.", "You get back 5 for a won fight, 10 at a camp and 5 when a ritual finishes without Forfeit. Harrow, Wring Dry and killing Harrowed enemies give some back too."],
        ["Makin sedikit Humanity-mu, makin besar unholy damage-mu, sampai +25%.", "The less you have, the more unholy damage you deal, up to +25%."],
        ["Di 0 kamu kehilangan kendali selama 3 turn. Sesudah itu kamu kehilangan 35% max HP, terkena Emptied selama 2 turn, dan mulai lagi dari 30 Humanity.", "At 0 you lose control for 3 turns. When it lets go, it takes 35% of your max health, leaves you Emptied for 2 turns, and you're back at 30 Humanity."],
        ["Kalau party mengalahkan makhluk itu lebih dulu, kamu cuma kehilangan 20% dan efeknya bertahan 1 turn.", "If your party beats it first, it only takes 20% and lasts 1 turn."],
      ],
      foto: g("occultist-humanity", "Passive Humanity di halaman class", "The Humanity passive on the class page", true),
    }),
    b("Semua skill", "Every skill",
      "Nama dan biaya mananya dari halaman class di dalam game. Kebanyakan skill punya lebih dari satu versi, terlihat dari titik di atas ikonnya.", "Names and mana costs are from the in-game class page. Most skills have more than one version, shown by the dots above the icon.", {
      butir: [
        ["Harrow (gratis): skill tanpa biaya mana, yang juga mengembalikan sedikit Humanity.", "Harrow (free): costs no mana and gives back some Humanity."],
        ["Othrak's Arm, Issith's Tail, dan Noum's Tendrils (10 mana): satu pact untuk tiap demon, masing-masing dengan tiga versi. Sebelum patch 1 Januari biayanya 15.", "Othrak's Arm, Issith's Tail and Noum's Tendrils (10 mana): one pact for each devil, with three versions each. They cost 15 before the 1 January patch."],
        ["Forfeit: Ritual (gratis): dua versi. Ritual yang selesai tanpa Forfeit mengembalikan 5 Humanity.", "Forfeit: Ritual (free): two versions. A ritual that finishes without Forfeit gives back 5 Humanity."],
        ["Threefold Rite (25 mana): final move, dengan tiga versi.", "Threefold Rite (25 mana): your final move, with three versions."],
        ["The Reaver: 30 mana, dulu 40. Seorang pemain menyebutnya bentuk yang membuat class ini layak dipakai.", "The Reaver: 30 mana, down from 40. One player calls it the form that makes this class playable."],
        ["Unfinished Rite (passive, terbuka di level 5): ritual yang masih berjalan waktu fight selesai berlanjut di fight berikutnya.", "Unfinished Rite (passive, unlocks at level 5): a ritual that's still running when a fight ends carries on in the next one."],
      ],
      foto: [g("occultist-skills", "Bar skill di halaman class Occultist", "The skill bar on the Occultist's class page", true), g("occultist-form", "Occultist dengan anggota tubuh demon", "An Occultist wearing a devil's limbs", 360), g("occultist-heavy-move", "Kartu sebuah skill 70 unholy damage yang menyembuhkanmu 25% dari damage-nya. Namanya tidak terlihat di screenshot", "The card of a 70 unholy damage skill that heals you for 25% of it. Its name is not visible in the screenshot", 344)],
    }),
    b("Tips bermain dari pemain pertama", "Tips from the first players",
      "Class ini baru beberapa jam di tangan pemain, jadi anggap ini petunjuk awal.", "Players have only had this class for a few hours, so treat these as early pointers.", {
      butir: [
        ["Ada ritual 2 turn yang membuat kamu tidak menerima damage selama 2 jurus, kata seorang pemain. Simpan untuk serangan besar boss.", "One ritual takes 2 turns and makes you invincible for 2 moves, a player says. Save it for a boss's big attack."],
        ["Mainkan Humanity di tengah: cukup rendah untuk bonus damage, tapi jangan sampai 0. Isi lagi di camp dan dengan Harrow.", "Keep your Humanity in the middle: low enough for the damage bonus, but never at 0. Refill it at camps and with Harrow."],
        ["Splintered adalah debuff yang menguatkan seluruh tim: musuhnya menerima 10% lebih banyak damage dari siapa pun, dan tiap serangan yang kena menambah 6%, sampai 40%, atau 25% di boss.", "Splintered is a debuff that helps the whole team: the enemy takes 10% more damage from everyone, and every attack that lands adds 6%, up to 40%, or 25% on bosses."],
      ],
      foto: g("occultist-splintered", "Kartu debuff Splintered", "The Splintered debuff card", 300),
    }),
    b("Skill tree yang sudah terlihat", "The skill tree so far",
      "Tree ini milik satu pemain dengan 35 poin dan kesembilan oath. Ini gambaran isi tree, bukan build yang sudah teruji.", "This tree belongs to one player with 35 points and all nine oaths. It shows what the tree holds, it is not a tested build.", {
      butir: [
        ["Sisi kiri, Devilskin, menguatkan anggota tubuh demon. Keystone-nya Two Skins, dan pemain ini mengambilnya.", "The left side, Devilskin, strengthens the devils' limbs. Its keystone is Two Skins, which this player took."],
        ["Sisi kanan, Devilcaller, menguatkan ritual. Keystone-nya Congregation, yang tidak diambil di gambar ini.", "The right side, Devilcaller, strengthens the rituals. Its keystone is Congregation, which is not taken in this picture."],
        ["Node penting di Othrak's Arm: Heavy Fist, Long Claws, dan Still Swinging.", "Notables for Othrak's Arm: Heavy Fist, Long Claws and Still Swinging."],
        ["Node penting di Othrak's Ritual: Deep Cracks, Face Down, dan Hurry Up.", "Notables for Othrak's Ritual: Deep Cracks, Face Down and Hurry Up."],
        ["Oath I sampai IX yang dipakai: Might (+3% damage), Claw, Deep Barbs, Ruin (+6% damage), New Flesh, Open Season, Fresh Skin, Thin Soul, dan Second Mouth.", "Oaths I to IX in use: Might (+3% damage), Claw, Deep Barbs, Ruin (+6% damage), New Flesh, Open Season, Fresh Skin, Thin Soul and Second Mouth."],
      ],
      foto: g("occultist-tree", "Skill tree Occultist: jalur yang menyala sudah diambil", "The Occultist skill tree: the glowing paths are taken", true),
    }),
    b("Stat dan gear", "Stats and gear",
      "Belum ada build yang teruji. Ini titik awal yang paling aman.", "There is no tested build yet. This is the safest starting point.", {
      butir: [
        ["Faith adalah stat utamanya, seperti tertulis di halaman class, dan senjatanya Sickle. Tambah Con supaya tidak cepat mati.", "Faith is the main stat, as the class page says, and the weapon is a Sickle. Add Con so you don't die fast."],
        ["Seorang pemain yang mengejar class ini memakai 2 Faith untuk setiap 1 Con, dengan mercenary Priest.", "One player working towards this class runs 2 Faith for every 1 Con, with a Priest mercenary."],
        ["New Beginnings menambah senjata, armor, dan gear craft untuk Occultist. Cari yang menambah unholy damage.", "New Beginnings added weapons, armor and craftable gear for the Occultist. Look for unholy damage."],
        ["Ras: pemain menyarankan Hellsworn untuk damage dan Kitsune untuk bertahan. Belum ada yang membuktikannya di class ini.", "Race: players suggest Hellsworn for damage and Kitsune for survival. Nobody has proven it on this class yet."],
      ],
    }),
    b("Solo atau party", "Solo or party",
      "Pendapat pemain terbelah, dan alasannya sama: Humanity.", "Players are split, and for the same reason: Humanity.", {
      butir: [
        ["Solo: kalau kamu berubah, tidak ada teman yang kena. Beberapa pemain menyebutnya class solo.", "Solo: if you turn, no ally gets hurt. Some players call it a solo class."],
        ["Party: bawa penyembuh, dan beri tahu tim kalau Humanity-mu hampir habis.", "Party: bring a healer, and tell your team when your Humanity is almost gone."],
        ["Partner: seorang tester bilang Visionary bekerja sangat baik dengan Occultist.", "Partner: one tester says the Visionary works really well with the Occultist."],
      ],
    }),
    b("Persiapan dari Warlock", "Getting ready as a Warlock",
      "Kamu tetap harus menaikkan Warlock sampai level 25 dulu.", "You still have to level a Warlock to 25 first.", {
      langkah: [
        ["Mulai dengan build chant Warlock. Seorang pemain menganggapnya paling cepat untuk mengejar Occultist.", "Start with the Warlock's chant build. One player thinks it is the fastest way to the Occultist."],
        ["Kumpulkan Rune untuk The Sealed Summons sambil naik level.", "Save Runes for The Sealed Summons while you level."],
        ["Buka Dread 25 sebelum mencari Sealed Level.", "Unlock Dread 25 before you look for the Sealed Level."],
        ["Cari tim dengan penyembuh dan satu penyerang kuat sebelum run ujiannya.", "Find a team with a healer and one strong attacker before the trial run."],
      ],
    }),
    b("Pertanyaan yang sering muncul", "Common questions",
      "Yang paling sering ditanyakan di Discord pada hari pertama.", "What players asked most on Discord on the first day.", {
      butir: [
        ["Kenapa Occultist tidak ada di daftar class? Karena ini subclass. Kamu harus membukanya lewat Warlock.", "Why is the Occultist not in the class list? Because it is a subclass. You unlock it through the Warlock."],
        ["Ujiannya di Grimwood atau Hollow? Di Hollow Below. Yang di Grimwood adalah ujian Visionary.", "Is the trial in Grimwood or the Hollow? In the Hollow Below. The one in Grimwood is the Visionary's trial."],
        ["Occultist DPS atau support? Terutama DPS. Ritualnya bisa mendukung tim.", "Is the Occultist DPS or support? Mainly DPS. Its rituals can support the team."],
        ["Apakah Warlock-nya boleh di bawah level 25? Tidak. Kartu resminya meminta level 25.", "Can the Warlock be below level 25? No. The official card asks for level 25."],
      ],
    }),
  ],
};
