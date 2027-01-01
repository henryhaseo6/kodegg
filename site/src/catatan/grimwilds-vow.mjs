// Isi tiap vow, seal, dan tips party untuk halaman panduan umum Grimwilds. Bahan: layar "Swear Vows" di screenshot
// pemain (#builds, 26 dan 27 Desember 2026) dan layar Eclipse yang lebih lama dari channel yang sama.
import { g, t } from "./grimwilds-gambar.mjs";
import { mercenary } from "./grimwilds-umum.mjs";

export const vow = {
  judul: t("Isi tiap vow", "What each vow does"),
  ket: t(
    "Teksnya dari layar Swear Vows di dalam game. Angka pertama di dalam kurung adalah Dread yang ditambahkan vow itu, lalu seal yang harus sudah dipecahkan class-mu supaya vow-nya terbuka. Totalnya 32 vow, dan Dread paling tinggi 84.",
    "The text comes from the Swear Vows screen in the game. The first number in brackets is the Dread a vow adds, followed by the seal your class must have broken to open it. There are 32 vows in total, and the highest Dread is 84.",
  ),
  baris: [
    {
      nama: "The Wilds",
      id: "Tujuh vow yang membuat musuh lebih kuat. Hampir semuanya langsung terasa sejak hutan.",
      en: "Seven vows that make enemies stronger. You feel almost all of them from the forest on.",
      butir: {
        id: [
          "Thornhide I, II, III (+1 tiap tingkat, III butuh seal 10): HP musuh +10%, +20%, lalu +30%.",
          "Sharpened Fangs I, II, III (+1 tiap tingkat, III butuh seal 10): damage musuh +10%, +20%, lalu +30%.",
          "Swarming Wilds (+2, seal 5): satu musuh tambahan masuk sesudah yang pertama kalah. Musuh itu tidak memberi XP.",
          "Gilded Hunt (+2, seal 10): elite jadi dua kali lipat, HP-nya +50%, tanpa bonus gold. Tiap elite yang kalah memberi elite sisanya +10% damage, sampai 30%.",
          "Bloodscent (+3, seal 15): musuh memukul 6% lebih keras, dan 1,5% lagi tiap ronde, paling banyak 15%.",
          "Elder Wilds I (+2, seal 20): level musuh naik 1 mulai hari ke-3. Tingkat II (+3, seal 35): naik 1 mulai hari ke-2 dan 2 mulai hari ke-4. Tingkat III (+2, seal 40): musuh di Hollow naik 2 level lagi. Boss tidak kena.",
          "Stirred Depths (+2, seal 30): boss di Hollow punya HP +35% dan damage +15%.",
        ],
        en: [
          "Thornhide I, II, III (+1 per rank, III needs seal 10): enemy health +10%, +20%, then +30%.",
          "Sharpened Fangs I, II, III (+1 per rank, III needs seal 10): enemy damage +10%, +20%, then +30%.",
          "Swarming Wilds (+2, seal 5): one extra enemy joins after the first one falls. It gives no XP.",
          "Gilded Hunt (+2, seal 10): twice as many elites with +50% health and no bonus gold. Each fallen elite gives the rest +10% damage, up to 30%.",
          "Bloodscent (+3, seal 15): enemies hit 6% harder, plus 1.5% more each round, 15% at most.",
          "Elder Wilds I (+2, seal 20): enemies are 1 level higher from day 3. Rank II (+3, seal 35): 1 level from day 2 and 2 from day 4. Rank III (+2, seal 40): enemies in the Hollow gain 2 more. Bosses are not affected.",
          "Stirred Depths (+2, seal 30): bosses in the Hollow have +35% health and +15% damage.",
        ],
      },
      foto: [g("vow-tree", "Dua cabang atas: The Wilds di kiri, The Road di kanan. Yang merah sudah dipilih", "The two upper branches: The Wilds on the left, The Road on the right. Red ones are sworn", true)],
    },
    {
      nama: "The Road",
      id: "Sembilan vow yang mengubah perjalanan, camp, dan penyembuhan.",
      en: "Nine vows that change the road, camps and healing.",
      butir: {
        id: [
          "Cold Embers I (+1): di tiap camp kamu harus memilih, istirahat atau memakai stasiun. Tingkat II (+2, seal 20): camp juga menyembuhkan 30% lebih sedikit.",
          "Deeper Woods (+2): lebih banyak pertarungan, dan XP dari musuh yang kalah berkurang 20%.",
          "Picked Clean (+1, seal 5): musuh yang crit mencuri satu consumable. Kalahkan musuh itu sebelum pertarungan selesai supaya barangnya kembali.",
          "No Respite (+2, seal 10): penyembuhan sesudah pertarungan jadi separuh, kecuali kamu menang dalam 2 ronde atau kurang.",
          "Grimwood Fog (+1, seal 15): satu jalur disembunyikan, dan musuh malam naik 1 level mulai malam ke-3.",
          "Deep Oath (+0, seal 15): tidak ada yang dibawa waktu turun ke Hollow, tapi menamatkan Hollow memberi 25% Rune lebih banyak.",
          "Spoiled Supplies (+1, seal 20): potion baru bekerja di awal turn-mu berikutnya.",
          "Waning Light (+2, seal 25): semua hero kehilangan 3% max HP sesudah tiap pertarungan. HP itu kembali di camp.",
          "Endless Gloom (+4, seal 30): semua jalur di Hollow jadi Gloom.",
        ],
        en: [
          "Cold Embers I (+1): at each camp you must choose between resting and using a station. Rank II (+2, seal 20): camps also heal 30% less.",
          "Deeper Woods (+2): more fights, and 20% less XP from kills.",
          "Picked Clean (+1, seal 5): enemies that crit steal a consumable. Kill them before the fight ends to get it back.",
          "No Respite (+2, seal 10): healing after a fight is halved, unless you won it in 2 rounds or fewer.",
          "Grimwood Fog (+1, seal 15): one path is hidden, and night enemies are 1 level higher from night 3.",
          "Deep Oath (+0, seal 15): nothing is kept at the Descent, but clearing the Hollow pays 25% more Runes.",
          "Spoiled Supplies (+1, seal 20): potions only take effect at the start of your next turn.",
          "Waning Light (+2, seal 25): heroes lose 3% max health after each fight. You get it back at camp.",
          "Endless Gloom (+4, seal 30): every road in the Hollow is Gloom.",
        ],
      },
    },
    {
      nama: "The Grimwood, The Hollow Below",
      id: "Delapan vow ini tidak butuh seal. Kamu membukanya dengan mengalahkan boss yang namanya tertulis di kartunya.",
      en: "These eight need no seal. You open them by beating the boss named on the card.",
      butir: {
        id: [
          "Grizzled Wilds (+1, dari Peanut): beast di bawah separuh HP memberi 25% damage lebih banyak. Boss tidak kena.",
          "Price on Your Heads (+2, dari Raider Stockade): bandit ikut masuk di kira-kira 1 dari 3 pertarungan siang.",
          "Troll's Toll (+1, dari The Bridge Troll): harga di pedagang naik 50%.",
          "Crowned in Decay (+2): boss di Grimwood bertarung satu tingkat Dread lebih tinggi.",
          "Mire-Fed (+1, dari Murkwyrm): Soaked dan Mired di badanmu bertahan satu turn lebih lama.",
          "The Court Sits (+1, dari The Ossarch): elite memakai Guard waktu pertama kali dipukul.",
          "Shift Change (+1, dari Rootwarren): Rootbound Delver ikut masuk di kira-kira 1 dari 4 pertarungan.",
          "Crowned in Gloom (+3): boss di Hollow bertarung satu tingkat Dread lebih tinggi.",
        ],
        en: [
          "Grizzled Wilds (+1, from Peanut): beasts below half health deal 25% more damage. Bosses are not affected.",
          "Price on Your Heads (+2, from the Raider Stockade): bandits join about 1 in 3 day fights.",
          "Troll's Toll (+1, from The Bridge Troll): merchant prices rise by 50%.",
          "Crowned in Decay (+2): bosses in the Grimwood fight one Dread tier higher.",
          "Mire-Fed (+1, from Murkwyrm): Soaked and Mired on you last a turn longer.",
          "The Court Sits (+1, from The Ossarch): elites Guard the first time each one is hit.",
          "Shift Change (+1, from the Rootwarren): a Rootbound Delver joins about 1 in 4 fights.",
          "Crowned in Gloom (+3): bosses in the Hollow fight one Dread tier higher.",
        ],
      },
      foto: [
        g("vow-grimwood", "Empat vow The Grimwood", "The four The Grimwood vows"),
        g("vow-hollow", "Empat vow The Hollow Below", "The four The Hollow Below vows"),
      ],
    },
    {
      nama: "The Eclipse",
      id: "Delapan vow yang terbuka mulai seal 25. Hampir semuanya soal Dread affix, yaitu sifat tambahan yang membuat musuh lebih berbahaya.",
      en: "Eight vows that open from seal 25. Almost all of them are about Dread affixes, extra traits that make an enemy more dangerous.",
      butir: {
        id: [
          "Branded I (+2, seal 25): setiap elite punya satu Dread affix. Tingkat II (+2, seal 40): dua affix.",
          "The Hunt Grows I (+2, seal 25): Pursuer mulai 2 jalur di belakangmu, bukan 3. Tingkat II (+2, seal 45): ia datang dengan satu Dread affix.",
          "Old Grudges I (+2, seal 30): affix yang bisa keluar bertambah Padded (dulu Tithing), Defiant, Tolling, dan Adaptive. Tingkat II (+1, seal 45): ditambah Deathless.",
          "Marked Pack I (+3, seal 35): 1 dari 4 musuh biasa mendapat Dread affix.",
          "Shadow Heir (+3, seal 60): waktu elite kalah, musuh terkuat yang tersisa mengambil Dread affix-nya.",
          "Black Sun II (+1, seal 60): pertarungan siang juga membawa cuaca Eclipse, separuh dari waktunya.",
          "Seal 50 membuka Champion's Road I, Marked Pack II, dan Stolen Light. Seal 55 membuka Champion's Road II, Black Sun I, dan The Hunt Grows III. Isi keenam kartu ini belum kami lihat.",
        ],
        en: [
          "Branded I (+2, seal 25): every elite carries a Dread affix. Rank II (+2, seal 40): two affixes.",
          "The Hunt Grows I (+2, seal 25): the Pursuer starts 2 roads behind you, not 3. Rank II (+2, seal 45): it joins with a Dread affix.",
          "Old Grudges I (+2, seal 30): affixes can also roll Padded (formerly Tithing), Defiant, Tolling and Adaptive. Rank II (+1, seal 45): Deathless as well.",
          "Marked Pack I (+3, seal 35): 1 in 4 regular enemies rolls a Dread affix.",
          "Shadow Heir (+3, seal 60): when an elite falls, the strongest enemy left takes its Dread affixes.",
          "Black Sun II (+1, seal 60): day fights bring an Eclipse weather half the time too.",
          "Seal 50 opens Champion's Road I, Marked Pack II and Stolen Light. Seal 55 opens Champion's Road II, Black Sun I and The Hunt Grows III. We have not seen the text of these six cards.",
        ],
      },
      foto: [g("vow-eclipse", "Cabang The Eclipse. Angka di segelnya adalah seal yang harus sudah dipecahkan", "The Eclipse branch. The number on each seal is the one you must have broken")],
    },
    {
      nama: t("Tithing dan Shrouded sudah diganti", "Tithing and Shrouded were replaced"),
      id: "Di New Beginnings, Padded menggantikan Tithing, affix pencuri buff yang dulu paling sering dikeluhkan. Vengeful yang baru menggantikan Shrouded, dan Vengeful yang lama sekarang bernama Grudge. Developer belum menulis efek Padded dan Vengeful yang baru, jadi baca teksnya di dekat nama musuh.",
      en: "In New Beginnings, Padded replaced Tithing, the buff-stealing affix players used to complain about most. A new Vengeful replaced Shrouded, and the old Vengeful is now called Grudge. The developer has not described what Padded and the new Vengeful do, so read the text next to the enemy's name.",
      foto: [g("affix-tithing", "Tithing, affix lama yang sudah diganti Padded", "Tithing, the old affix that Padded replaced")],
    },
    {
      nama: t("Vow yang dilepas di Dread tinggi", "Vows to drop at high Dread"),
      id: "Pendapat tiga pemain dari class yang berbeda, 26 Desember. Pilihan awalnya ada di bagian belanja Rune.",
      en: "Views from three players of different classes, 26 December. The basic picks are in the section on spending Runes.",
      butir: {
        id: [
          "Stormslinger solo Dread 84: ganti Gilded Hunt dengan Thornhide II dan III, karena elite yang punya Dread affix terlalu berat. Yang pertama dilepas adalah Sharpened Fangs dan Bloodscent.",
          "Neqris (Ranger): lepas Bloodscent dan Grimwood Fog, isi dengan vow Eclipse.",
          "Dread 80, dari pemain Soulwarden sebelum class itu diganti: tanpa Spoiled Supplies dan Troll's Toll.",
        ],
        en: [
          "Stormslinger, solo Dread 84: swap Gilded Hunt for Thornhide II and III, because elites with Dread affixes are too much. The first ones to drop are Sharpened Fangs and Bloodscent.",
          "Neqris (Ranger): drop Bloodscent and Grimwood Fog, and fill up with Eclipse vows.",
          "Dread 80, from a Soulwarden player before that class was replaced: no Spoiled Supplies and no Troll's Toll.",
        ],
      },
    },
  ],
};

/** Baris tambahan untuk bagian "Dread, Rune, dan Oath". */
export const seal = [
  {
    nama: t("Seal dan batas level", "Seals and the level cap"),
    id: "Tiap seal yang kamu pecahkan menaikkan batas level class itu, membuka vow baru, atau dua-duanya.",
    en: "Each seal you break raises that class's level cap, opens new vows, or does both.",
    butir: {
      id: [
        "Sekali tamat memecahkan paling banyak 2 seal. Dari seal 5, tamat di Dread 30 cuma membawamu ke seal 15.",
        "Seal 15: batas level 28. Seal 20, 25, dan 30 masing-masing menambah 1 level.",
        "Seal 40, 50, dan 60 masing-masing menambah 3 level. Sesudah seal 60 pecah, batas levelnya hilang.",
        "XP yang didapat waktu level mentok tidak hangus. Layar class menulisnya sebagai XP BANKED, dan disimpan sampai seal berikutnya terbuka.",
        "Skill point tetap berhenti di 44, walaupun level-mu terus naik.",
      ],
      en: [
        "One clear breaks 2 seals at most. From seal 5, a Dread 30 clear only takes you to seal 15.",
        "Seal 15: level cap 28. Seals 20, 25 and 30 each add 1 level.",
        "Seals 40, 50 and 60 each add 3 levels. Once seal 60 is broken, there is no level cap.",
        "XP you earn at the cap is not lost. The class screen lists it as XP BANKED, and it is kept until the next seal opens.",
        "Skill points still stop at 44, even though your level keeps going up.",
      ],
    },
    foto: [g("dread-seal-levels", "Hadiah tiap seal: CAP menaikkan batas level, VOWS membuka vow baru", "What each seal gives: CAP raises the level cap, VOWS opens new vows", true), g("xp-banked", "Level 28 mentok: pecahkan seal Dread 20 untuk menaikkannya", "Stuck at level 28: break the Dread 20 seal to raise the cap")],
  },
];

export const party = {
  judul: t("Party dan mercenary", "Party and mercenaries"),
  ket: t("Hal yang sering belum diketahui pemain baru, terutama soal mercenary.", "Things newer players often miss, mostly about mercenaries."),
  baris: [
    {
      nama: "Leader mode",
      id: "Tombol di layar party, di sebelah Leave. Kalau dinyalakan, cuma host yang memilih jalur dan keputusan lain, jadi tidak perlu menunggu semua orang memilih. Seorang host bilang run-nya jadi kira-kira empat kali lebih cepat. Sejak New Beginnings, pemimpin bisa menyerahkan perannya ke pemain lain di camp.",
      en: "A button on the party screen, next to Leave. With it on, only the host picks the road and other choices, so nobody has to wait for everyone to vote. One host says it makes runs about four times faster. Since New Beginnings, the leader can hand the lead to someone else at camp.",
      foto: [g("leader-mode", "Tombol Leader mode di layar party", "The Leader mode button on the party screen")],
    },
    {
      nama: t("Memberi perintah ke mercenary", "Giving a mercenary orders"),
      id: "Klik tengah pada musuh menandai targetnya. Klik tengah juga berlaku untuk pihakmu: klik tengah dirimu sendiri lalu pilih heal, dan mercenary akan mengutamakan menyembuhkanmu. Kamu juga bisa memintanya menjaga. Di HP, ketuk 2 kali potretnya di bar urutan giliran.",
      en: "A middle click on an enemy marks it as the target. It works on your own side too: middle click yourself and choose heal, and the mercenary will put healing you first. You can also ask it to guard. On a phone, tap a portrait in the turn order bar 2 times.",
    },
    ...mercenary,
  ],
};
