// Halaman Visionary untuk panduan Grimwilds (subclass baru Bard, 31 Des 2026). Bahan: kartu resmi developer di Trello (31 Des 22:16 UTC), teks
// The Painted Summons di toko Rune, utas #builds "The vision for visionary." karya Humphrey (pernah mencobanya sebelum rilis), jawaban pemain
// sampai 1 Jan 2027 05:36 UTC, dan catatan patch 02:35 UTC. Efek boon, node, dan heirloom dikutip dari kartunya; arti tiap campuran dari pemain.
import { g, t } from "./grimwilds-gambar.mjs";
import { b } from "./grimwilds-ikon.mjs";

export const visionary = {
  judul: t("Build Visionary", "Visionary build"),
  ket: t(
    "Visionary adalah subclass baru dari Bard: pelukis yang mencampur tiga warna untuk memukul musuh, memberi ward, atau menyembuhkan teman. Di sini ada cara membuka Painted House, arti tiap campuran warna, dan build hybrid dari Humphrey, pemain yang sudah mencobanya sebelum rilis.",
    "The Visionary is the Bard's new subclass: a painter who mixes three colors to hit enemies, ward allies or heal them. Here you find how to unlock it in the Painted House, what each color mix does and the hybrid build by Humphrey, a player who tried the class before release.",
  ),
  baris: [
    b("Syarat membukanya", "What you need to unlock it",
      "Semuanya disiapkan di lobby.", "You prepare all of this in the lobby.", {
      butir: [
        ["Bard level 25.", "A level 25 Bard."],
        ["The Painted Summons di Runekeeper, 1.000 Rune.", "The Painted Summons at the Runekeeper, 1,000 Runes."],
        ["Run di Dread 25 atau lebih, sambil bermain sebagai Bard.", "A run at Dread 25 or higher, played as the Bard."],
        ["Kesabaran. Painted House muncul acak di Grimwood. Seorang pemain menjalani 6 run tanpa menemukannya.", "Patience. The Painted House appears at random in Grimwood. One player went through 6 runs without seeing it."],
      ],
      foto: g("visionary-painted-summons", "The Painted Summons di toko Rune", "The Painted Summons in the Rune shop", 300),
    }),
    b("Painted House: mencari tiga warna cat", "The Painted House: finding the three paints",
      "Tujuan pertamamu adalah menyelesaikan lukisan besar di aula.", "Your first goal is to finish the big portrait in the great hall.", {
      langkah: [
        ["Jelajahi rumahnya dan cari cat merah, kuning, dan biru. Tempatnya berbeda di tiap run.", "Search the house for red, yellow and blue paint. Their places change every run."],
        ["Bawa ketiganya ke lukisan besar di aula utama, lalu interact dengan lukisan itu.", "Bring all three to the large painting in the great hall, then interact with it."],
        ["Pelukisnya keluar dari lukisan dan fight dimulai. Pemain menyebut namanya Ambrosio.", "The painter climbs out of the painting and the fight starts. Players call him Ambrosio."],
      ],
      foto: [g("visionary-paint-red", "Cat merah", "Red paint", 150), g("visionary-paint-yellow", "Cat kuning", "Yellow paint", 190), g("visionary-paint-blue", "Cat biru", "Blue paint", 170), g("visionary-portrait", "Lukisan besar di aula yang harus kamu selesaikan", "The large portrait in the great hall that you have to finish", 560)],
    }),
    b("Mengalahkan pelukisnya", "Beating the painter",
      "Ia kabur dua kali di tengah fight. Kejar cepat, karena ia menyembuhkan diri di dalam lukisan.", "He runs away twice during the fight. Chase him quickly, because he heals inside a painting.", {
      langkah: [
        ["Lawan sampai ia kabur.", "Fight him until he runs."],
        ["Ikuti jejak kaki cat di lantai untuk tahu arahnya.", "Follow the painted footsteps on the floor to see where he went."],
        ["Cari lukisan tempat ia bersembunyi, lalu interact untuk menghentikan penyembuhannya sebelum waktunya habis.", "Find the painting he is hiding in, then interact with it to stop the healing before time runs out."],
        ["Ulangi sekali lagi, lalu kalahkan dia. Visionary langsung terbuka.", "Do it once more, then beat him. The Visionary is unlocked."],
        ["Siap-siap menekan tombol tepat waktu. Kata Humphrey, ada QTE di dalamnya.", "Be ready to press buttons in time. Humphrey says the fight has quick-time events."],
      ],
      foto: [g("visionary-healing", "Pelukisnya menyembuhkan diri di dalam lukisan. Interact sekarang", "The painter healing inside a painting. Interact now", 480), g("visionary-footsteps", "Jejak kaki cat menunjukkan arah kaburnya", "Painted footsteps show where he ran", 240)],
    }),
    b("Peran dan untuk siapa class ini", "Role and who it suits",
      "Support hybrid: kamu memberi ward, heal, dan mana, sambil tetap memukul.", "A hybrid support: you give wards, healing and mana while still dealing damage.", {
      butir: [
        ["Lebih konsisten damage-nya daripada Bard, tapi jauh di bawah Berserker.", "Its damage is steadier than the Bard's, but far below a Berserker's."],
        ["Ward dan heal-nya bekerja saat itu juga. Kamu tidak perlu menunggu satu turn seperti Bard.", "Its wards and heals work right away. You don't have to wait a turn like a Bard."],
        ["Kurang cocok kalau kamu mau jadi penyerang utama. Humphrey sendiri menyebutnya support.", "Not a good fit if you want to be the main attacker. Humphrey himself calls it a support."],
      ],
    }),
    b("Cara kerja cat dan kanvas", "How paint and the canvas work",
      "Kamu memakai Ink dan dua warna sekaligus. Ini siklusnya.", "You spend Ink and two colors at a time. This is the cycle.", {
      pajang: ["Brush", "Mix"],
      langkah: [
        ["Pakai Brush (gratis). Kamu mendapat 2 Ink.", "Use Brush (free). You gain 2 Ink."],
        ["Pakai Mix (10 mana dan 1 Ink), lalu pilih salah satu dari enam campuran.", "Use Mix (10 mana and 1 Ink), then pick one of six mixes."],
        ["Tiap campuran menambah dua dab warna ke kanvasmu, palet di sebelah kiri deretan skill.", "Each mix adds two dabs of color to your canvas, the palette left of your skills."],
        ["Kanvas penuh? Pakai Masterpiece. Efeknya tergantung warna yang paling banyak.", "Canvas full? Use Masterpiece. Its effect depends on the color you used most."],
      ],
      foto: g("visionary-skill-bar", "Kanvas di kiri, lalu keenam skill Visionary", "The canvas on the left, then the six Visionary skills", true),
    }),
    b("Keenam campuran warna", "The six color mixes",
      "Merah menyerang, biru melindungi, kuning membantu. Efeknya menurut pemain yang mencobanya.", "Red attacks, blue protects, yellow helps. Effects as described by players who tried them.", {
      ikon: true,
      butir: [
        ["Red Streak (merah + merah): damage ke satu musuh.", "Red Streak (red + red): damage to one enemy."],
        ["Sunburst (merah + kuning): damage dengan area kecil.", "Sunburst (red + yellow): damage with a small splash."],
        ["Bruise (merah + biru): damage plus Vulnerable dan Weak. Musuh menerima lebih banyak damage dan memukul lebih lemah.", "Bruise (red + blue): damage plus Vulnerable and Weak. The enemy takes more damage and hits softer."],
        ["Overcoat (biru + biru): ward untuk kamu atau teman.", "Overcoat (blue + blue): a ward for you or an ally."],
        ["Fresh Coat (biru + kuning): heal sekarang, lalu lagi di awal 2 turn berikutnya.", "Fresh Coat (blue + yellow): a heal now, then again at the start of their next 2 turns."],
        ["Highlight (kuning + kuning): memberi mana ke teman dan mengurangi cooldown terpanjangnya 1 turn. Ke dirimu sendiri: 3 Ink.", "Highlight (yellow + yellow): gives an ally mana and takes 1 turn off their longest cooldown. On yourself: 3 Ink."],
      ],
      foto: g("visionary-hud", "Menu Mix: enam campuran di atas, kanvas di kiri bawah", "The Mix menu: six mixes at the top, the canvas at the lower left", 545),
    }),
    b("Sketch, Frame, Splatter, dan Masterpiece", "Sketch, Frame, Splatter and Masterpiece",
      "Empat skill ini terbuka di dalam run, di level yang tertulis.", "These four skills unlock during a run, at the levels shown.", {
      butir: [
        ["Sketch (level 3): gambar kamu atau teman yang menahan pukulan berikutnya, lalu meledak dengan campuran terakhirmu. Kata seorang tester, ia menahan damage senilai sekitar 20% max HP-mu.", "Sketch (level 3): a drawing of you or an ally that takes the next hit, then bursts with your last mix. One tester says it absorbs damage worth about 20% of your max health."],
        ["Frame (level 4): membekukan efek yang sedang aktif. Pakai ke teman untuk menahan buff, atau ke musuh untuk menahan debuff.", "Frame (level 4): freezes active effects. Use it on an ally to hold buffs, or on an enemy to hold debuffs."],
        ["Splatter (level 6): melempar campuranmu ke area.", "Splatter (level 6): throws your mix over an area."],
        ["Masterpiece (level 8): merah memberi damage area, biru memberi ward, kuning memberi 20 mana dan mengurangi semua cooldown 1 turn. Kalau dua warna seri, keduanya keluar dengan kekuatan 60%.", "Masterpiece (level 8): red deals area damage, blue gives wards, yellow gives 20 mana and takes 1 turn off every cooldown. If two colors tie, you get both at 60% strength."],
      ],
    }),
    b("Urutan skill per turn", "Skill order each turn",
      "Urutan dasar yang masuk akal dari cara kerja skill-nya. Belum ada rotasi resmi dari pemain.", "A basic order that follows from how the skills work. No player has shared a fixed rotation yet.", {
      langkah: [
        ["Pasang Bruise di musuh utama supaya seluruh tim memukul lebih keras.", "Put Bruise on the main enemy so the whole team hits harder."],
        ["Pakai Sketch ke teman yang akan diserang.", "Use Sketch on the ally who is about to be attacked."],
        ["Pakai Frame ke musuh yang sudah kena Bruise, atau ke teman yang buff-nya penuh.", "Use Frame on the enemy with Bruise, or on an ally full of buffs."],
        ["Isi Ink dengan Brush begitu habis. Jangan menunggu sampai kamu butuh heal.", "Refill Ink with Brush as soon as it runs out. Don't wait until you need a heal."],
        ["Pilih campuran terakhir sesuai Masterpiece yang kamu mau: merah untuk membunuh, biru untuk bertahan.", "Choose your last mixes by the Masterpiece you want: red to kill, blue to survive."],
      ],
    }),
    b("Stat", "Stats",
      "Belum ada angka pasti dari pemain yang memainkannya sejak aturan stat baru.", "There are no firm numbers yet from players under the new stat rules.", {
      butir: [
        ["Naikkan Con lebih banyak daripada class lain. Boon Finishing menghitung Ward dari max HP, dan Humphrey juga menyebut HP besar berguna untuk ward.", "Take more Con than on other classes. The Finishing boon bases its Ward on max health, and Humphrey also says high health helps your wards."],
        ["Int menguatkan ward, heal, dan damage, kata seorang tester yang memainkannya. Tanpa Int, ward untuk teman dengan 200 HP cuma 20. Isi sisa poinnya ke Int.", "Int strengthens your wards, heals and damage, says a tester who played it. With no Int, a ward on an ally with 200 health is only 20. Put the rest of your points into Int."],
        ["15 dan 35 poin di satu stat membuka passive. Poin dari skill tree juga dihitung.", "15 and 35 points in one stat unlock a passive. Points from the skill tree count too."],
      ],
    }),
    b("Skill tree hybrid", "The hybrid skill tree",
      "Tree milik Humphrey untuk Dread 60. Ia tidak mengambil kedua keystone, tapi membagi poin ke beberapa warna.", "Humphrey's tree for Dread 60. It skips both keystones and spreads points over several colors.", {
      langkah: [
        ["Kejar node contrast, yang ikonnya setengah terang setengah gelap. Ada di ujung cabang Red dan Purple, dan menurut Humphrey juga di Green.", "Go for the contrast nodes, the ones with a half-light, half-dark icon. They sit at the ends of the Red and Purple branches, and Humphrey marks one in Green as well."],
        ["Node ini memberi hadiah kalau kamu bergantian menyerang dan membantu, jadi cocok dengan gaya hybrid.", "They reward you for switching between attacking and helping, which fits a hybrid style."],
        ["Ambil juga sebagian cabang Blue supaya ward-mu kuat.", "Take part of the Blue branch too, for stronger wards."],
        ["Ambil Bright Spot di cabang Yellow: Highlight tidak lagi memakai turn-mu. Seorang tester menyebutnya node terpenting.", "Take Bright Spot in the Yellow branch: Highlight no longer uses your turn. One tester calls it the most important node."],
      ],
      foto: [g("visionary-tree", "Skill tree hybrid milik Humphrey", "Humphrey's hybrid skill tree", true), g("visionary-bright-spot", "Node Bright Spot", "The Bright Spot node")],
    }),
    b("Dua keystone", "The two keystones",
      "Loaded Brush ada di sisi Vermilion (Red, Orange, Yellow) dan Watercolor di sisi Cobalt (Green, Blue, Purple). Teks efeknya belum kami lihat, jadi baca kartunya dulu sebelum memakai poin.",
      "Loaded Brush is on the Vermilion side (Red, Orange, Yellow) and Watercolor on the Cobalt side (Green, Blue, Purple). We have not seen their effect text yet, so read the card before you spend points."),
    b("Oath dari Dread Seal", "Dread Seal Oaths",
      "Pilihan Humphrey untuk tree di atas, dari cincin I sampai IX.", "Humphrey's picks for the tree above, from ring I to IX.", {
      butir: [
        ["I sampai III: Oath of Might (+3% damage), Oath of the Full Jar, dan Double Sketch.", "I to III: Oath of Might (+3% damage), Oath of the Full Jar and Double Sketch."],
        ["IV sampai VI: Oath of Ruin (+6% damage), Oath of the Masterstroke, dan Full Wheel.", "IV to VI: Oath of Ruin (+6% damage), Oath of the Masterstroke and Full Wheel."],
        ["VII sampai IX: Oath of the Soft Palette, Oath of the First Draft, dan Oath of the Blue Hour.", "VII to IX: Oath of the Soft Palette, Oath of the First Draft and Oath of the Blue Hour."],
      ],
    }),
    b("Boon", "Boons",
      "Dua yang Legendary saling melengkapi dengan boon lain, jadi perhatikan pasangannya.", "The two Legendary ones pair with other boons, so look out for the partner.", {
      butir: [
        ["Fine Copies (Legendary): sesudah Masterpiece, 2 Brush berikutnya melukisnya lagi dengan kekuatan 30%. Pasangannya Brushwork.", "Fine Copies (Legendary): after a Masterpiece, your next 2 Brushes each paint it again at 30% strength. It pairs with Brushwork."],
        ["Empty the Jar (Legendary): Splatter memakai semua Ink. Tiap Ink di atas biayanya menambah 20% kekuatan, sampai setara campuran penuh. Pasangannya Back Light.", "Empty the Jar (Legendary): Splatter uses all your Ink. Each Ink past its cost adds 20% to its strength, up to a full-strength mix. It pairs with Back Light."],
        ["Brushwork (Rare): Brush juga menambah 1 dab warna yang paling sering kamu pakai.", "Brushwork (Rare): Brush also adds 1 dab of your most used color."],
        ["Detailed Study (Rare): Sketch meledak dengan campuran musuh dan campuran teman terakhirmu sekaligus.", "Detailed Study (Rare): Sketch bursts with both your last enemy mix and your last ally mix."],
        ["Finishing (Common): waktu kanvasmu penuh, kamu mendapat Ward senilai 9% max HP di level 3, level tertingginya.", "Finishing (Common): when your canvas fills, you're Warded for 9% of your max health at level 3, its highest level."],
      ],
      foto: [g("visionary-fine-copies", "Boon Fine Copies", "The Fine Copies boon", 240), g("visionary-empty-the-jar", "Boon Empty the Jar", "The Empty the Jar boon", 240), g("visionary-rares", "Boon Brushwork dan Detailed Study", "The Brushwork and Detailed Study boons", 340), g("visionary-finishing", "Boon Finishing", "The Finishing boon", 240)],
    }),
    b("Cara tetap hidup", "How to stay alive",
      "Humphrey mengandalkan ward, bukan heal. Dua sumber ini bisa terus berulang.", "Humphrey relies on wards, not heals. These two sources keep coming back.", {
      butir: [
        ["Finishing memberi Ward tiap kali kanvasmu penuh. Brushwork mengisi kanvas lebih cepat.", "Finishing Wards you every time your canvas fills. Brushwork fills the canvas faster."],
        ["Pakai Sketch ke dirimu sendiri sebelum serangan besar. Gambarnya yang kena pukul.", "Use Sketch on yourself before a big attack. The drawing takes the hit."],
        ["Fresh Coat dihitung sebagai efek status, jadi Frame bisa menahannya lebih lama di teman.", "Fresh Coat counts as a status effect, so Frame can hold it on an ally for longer."],
      ],
    }),
    b("Armor dan brush", "Armor and brushes",
      "Sebelum patch 1 Januari 2027, Visionary cuma bisa membuat gear Bard. Sekarang ada empat set sendiri, masing-masing dengan passive-nya.", "Before the 1 January 2027 patch, the Visionary could only craft Bard gear. Now it has four sets of its own, each with its own passives.", {
      butir: [
        ["Woad, Ochre, Azurite, dan Cinnabar adalah nama keempat set-nya.", "The four sets are called Woad, Ochre, Azurite and Cinnabar."],
        ["Brush baru sebagai senjata sudah ada sejak New Beginnings.", "New brushes as weapons have been in since New Beginnings."],
      ],
    }),
    b("Heirloom", "Heirloom",
      "Yang sudah terlihat adalah Palette Knife (level 25). Brush di kanvas penuh mengikis 2 dab warna yang paling jarang dipakai dan memberi 2 Ink lagi. Gantinya, Masterpiece butuh 5 mana lebih banyak.",
      "The one we have seen is the Palette Knife (level 25). Brush on a full canvas scrapes off 2 dabs of your least used color and gives 2 more Ink. The cost is that Masterpiece needs 5 more mana.", {
      foto: g("visionary-palette-knife", "Heirloom Palette Knife", "The Palette Knife heirloom", 300),
    }),
    b("Ras", "Race",
      "Runemend adalah pilihan terbaik dari yang sudah dicoba Humphrey.", "Runemend is the best race Humphrey has tested.", {
      butir: [
        ["Runemend: memperpanjang efek status. Heal dari Fresh Coat dan efek dari Frame sama-sama termasuk.", "Runemend: makes status effects last longer. The heal from Fresh Coat and the effect of Frame both count."],
        ["Kitsune: alternatif yang sering disebut untuk menolong tim.", "Kitsune: an alternative players often name for helping the team."],
        ["Hellsworn kurang berguna di sini, karena damage bukan tugas utamamu.", "Hellsworn is less useful here, because damage is not your main job."],
      ],
    }),
    b("Solo atau party", "Solo or party",
      "Party adalah tempatnya. Kamu mengisi slot ketiga di belakang penyerang dan tank.", "Parties are where it belongs. You fill the third slot behind an attacker and a tank.", {
      butir: [
        ["Occultist: seorang tester bilang keduanya bekerja sangat baik bersama.", "Occultist: one tester says the two work really well together."],
        ["Bard: menggandakan buff. Seorang pemain menduga keduanya kuat bersama karena Visionary bisa membekukan buff.", "Bard: doubles up on buffs. One player expects them to be strong together because the Visionary can freeze buffs."],
        ["Solo: belum ada bukti run Dread tinggi sendirian.", "Solo: nobody has shown a high Dread solo run yet."],
      ],
    }),
    b("Pertanyaan yang sering muncul", "Common questions",
      "Dari channel questions dan builds.", "From the questions and builds channels.", {
      butir: [
        ["Painted House tidak muncul, apakah bug? Cek dulu: kamu sudah membeli The Painted Summons, bermain sebagai Bard, dan ada di Dread 25+. Kalau ya, coba run lain.", "The Painted House never shows up, is it a bug? First check that you bought The Painted Summons, play as a Bard and are on Dread 25+. If so, try another run."],
        ["Apakah ujiannya ada di Hollow Below? Tidak, cuma di Grimwood.", "Is the trial in the Hollow Below? No, only in Grimwood."],
        ["Tim terjebak di ruangan kanvas putih? Itu bug yang sudah diperbaiki di patch 1 Januari 2027.", "Is your party stuck in the white canvas room? That was a bug, fixed in the 1 January 2027 patch."],
        ["Lebih baik dari Bard? Damage-nya lebih tinggi dan bantuannya lebih cepat. Sebagian pemain masih menganggap buff Bard lebih kuat.", "Is it better than the Bard? It deals more damage and helps faster. Some players still think the Bard's buffs are stronger."],
      ],
    }),
  ],
};
