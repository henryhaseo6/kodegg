// Build Wizard, Berserker, Bard, dan bagian umum (boss, belanja Rune, subclass) untuk halaman panduan Grimwilds.
// Bahan: utas #builds "Dps Mage Love" (Momo), "Berserker 102" (kapk77), "mongolian throat singer bard" (ire7687),
// "Noah's Berserker Guide" (M4NRR), dan semua utas lain untuk tips boss. Teks efek dari tooltip di screenshot pemain.
import { g, t } from "./grimwilds-gambar.mjs";

export const wizard = {
  judul: t("Build Wizard (mage)", "Wizard build (mage)"),
  ket: t(
    "Class sihir yang mengumpulkan mana untuk satu ledakan besar. Dari panduan Momo dan sekitar 3.500 pesan di utasnya sampai 27 Desember. Kuat di party, lemah sebelum oath-nya terbuka.",
    "The magic class that saves up mana for one big burst. From Momo's guide and about 3,500 messages in its thread until 27 December. Strong in a party, weak until its oaths are unlocked.",
  ),
  baris: [
    { nama: t("Cara kerjanya", "How it works"), id: "Overcharge mengubah mana berlebih jadi damage, jadi makin banyak mana waktu kamu menembak, makin besar hasilnya. Skill yang overcharged juga memberi Arcane Charge. Kumpulkan 3, lalu lepaskan semuanya lewat Arcane Annihilation. Selain itu kamu bisa membekukan musuh: 3 stack Chilled membuat musuh biasa Frozen (boss tidak bisa).", en: "Overcharge turns spare mana into damage, so the more mana you have when you cast, the bigger the hit. Overcharged skills also give Arcane Charges. Collect 3, then release them all with Arcane Annihilation. You can also freeze enemies: 3 stacks of Chilled leave a normal enemy Frozen (bosses are immune)." },
    { nama: t("Tim", "Team"), id: "Paladin adalah pasangan terbaik, dan berdua bisa menamatkan Dread 84. Priest atau mercenary Priest juga cocok. Sepakati dengan teman supaya tidak memukul musuh yang beku, karena pukulan berikutnya memecahkan es itu.", en: "Paladin is the best partner, and the two of you can clear Dread 84. A Priest or a Priest mercenary works too. Agree with your team not to hit frozen enemies, because the next hit breaks the ice." },
    { nama: t("Ras", "Race"), id: "Hampir semua ras bisa. Untuk damage: Hellsworn, Corvin, atau Runeborn. Untuk bertahan: Cerythian atau Kitsune. Rimescale Wyrmkin yang dulu disarankan kehilangan bonus damage-nya di Christmas Update, kata pemain.", en: "Almost any race works. For damage: Hellsworn, Corvin or Runeborn. For survival: Cerythian or Kitsune. Rimescale Wyrmkin, an earlier pick, lost its damage bonus in the Christmas Update, players say." },
    {
      nama: t("Stat", "Stats"),
      id: "Con di atas 20 menambah HP lebih sedikit sejak 16 Desember.",
      en: "Con above 20 has added less health since 16 December.",
      langkah: {
        id: ["Int sampai max mana sekitar 100. Kalau punya boon Archmage, kejar 130.", "Con sampai 15.", "Dex sampai 10, tidak lebih.", "Sesudahnya 2 Int untuk setiap 1 Con. Balik jadi 2 Con untuk 1 Int kalau kamu sering mati."],
        en: ["Int until your max mana is about 100. With the Archmage boon, aim for 130.", "Con to 15.", "Dex to 10, no more.", "After that, 2 Int for every 1 Con. Switch to 2 Con for 1 Int if you die often."],
      },
    },
    {
      nama: t("Urutan skill lawan boss", "Skill order against bosses"),
      id: "Tujuannya selalu sama: 3 Arcane Charge dan mana penuh sebelum Annihilation.",
      en: "The goal is always the same: 3 Arcane Charges and full mana before Annihilation.",
      langkah: {
        id: ["Arcane Overflow.", "Frost Lance yang overcharged, dua kali, sampai punya 3 Arcane Charge.", "Focus, untuk mengisi mana dan menaikkan pengalinya.", "Arcane Annihilation.", "Ulangi dari Overflow."],
        en: ["Arcane Overflow.", "Overcharged Frost Lance, twice, until you have 3 Arcane Charges.", "Focus, to refill mana and raise the multiplier.", "Arcane Annihilation.", "Repeat from Overflow."],
      },
    },
    {
      nama: t("Variasi", "Variations"),
      id: "Pakai sesuai situasi:",
      en: "Use them as the fight demands:",
      butir: {
        id: [
          "Damage lebih besar: pakai Blizzard biasa (tidak overcharged) tepat sebelum Annihilation.",
          "Lebih aman: mulai dengan Arcane Barrier yang overcharged sesudah Overflow, dan Guard di turn yang kosong.",
          "Kalau sudah punya upgrade Arcane Bolt dua pukulan, pakai itu untuk mengumpulkan charge, menggantikan Frost Lance.",
          "Chilled juga membuat musuh memukul lebih lemah, jadi Blizzard berguna untuk bertahan.",
        ],
        en: [
          "More damage: cast a plain Blizzard (not overcharged) right before Annihilation.",
          "Safer: open with an overcharged Arcane Barrier after Overflow, and Guard on empty turns.",
          "With the two-hit Arcane Bolt upgrade, use that to build charges in place of Frost Lance.",
          "Chilled also makes enemies hit softer, so Blizzard helps you survive too.",
        ],
      },
      foto: [g("wizard-blizzard", "Tooltip Blizzard. Pemain melihat pukulan pertamanya memberi 2 Chilled, walau di sini tertulis 1", "Blizzard tooltip. Players see its first strike apply 2 Chilled, although it says 1 here")],
    },
    {
      nama: t("Annihilation di turn 3 atau 4", "Annihilation on turn 3 or 4"),
      id: "Cara main satu pemain di Dread 30 sampai 45, dengan tree dan boon dari Momo.",
      en: "How one player runs it at Dread 30 to 45, with Momo's tree and boons.",
      langkah: {
        id: [
          "Arcane Overflow.",
          "Arcane Bolt atau Arcane Barrier yang overcharged, untuk mengisi Arcane Charge.",
          "Focus.",
          "Arcane Annihilation dengan sekitar 110 mana. Dia melaporkan 800 damage lebih dengan 2 sampai 3 charge.",
        ],
        en: [
          "Arcane Overflow.",
          "An overcharged Arcane Bolt or Arcane Barrier, to build Arcane Charges.",
          "Focus.",
          "Arcane Annihilation with about 110 mana. They report over 800 damage with 2 to 3 charges.",
        ],
      },
    },
    {
      nama: t("Overcharge memakan semua mana", "Overcharge takes all your mana"),
      id: "Itu bukan bug. Skill yang overcharged selalu menghabiskan seluruh mana-mu, walau angkanya menunjukkan lebih kecil, kata Momo. Jumlah Arcane Charge terlihat sebagai buff paling kiri, dan sebagai bola cahaya kecil di sekitar karaktermu.",
      en: "That is not a bug. An overcharged spell always uses all of your mana, even when the number shown is lower, says Momo. Your Arcane Charges show up as the buff furthest to the left, and as small lights circling your character.",
    },
    {
      nama: t("Urutan skill tree", "Skill tree order"),
      id: "Semua cabang bisa dipakai kecuali Flow, yang menurut penulisnya terlalu untung-untungan. Font of Power tidak wajib, karena memotong 15 max mana.",
      en: "Every branch works except Flow, which the author calls too random. Font of Power is optional, because it costs 15 max mana.",
      langkah: {
        id: ["Dua cabang wajib menurut Momo: Charge di kiri sampai Overload (Overcharge yang mencapai batas memberi 2 Arcane Charge, bukan 1), dan Cataclysm di kiri atas sampai Arcane Echo dan Singularity.", "Ley sampai Wellspring: Arcane Overflow bertahan 1 turn lebih lama.", "Frost Lance untuk Chilled.", "Wayfarer kalau ingin mencari boon, atau Blizzard kalau ingin membekukan."],
        en: ["The two branches Momo calls mandatory: Charge on the left up to Overload (an Overcharge that reaches its cap gives 2 Arcane Charges instead of 1), and Cataclysm at the upper left up to Arcane Echo and Singularity.", "Ley up to Wellspring: Arcane Overflow lasts 1 more turn.", "Frost Lance for Chilled.", "Wayfarer if you want to fish for boons, or Blizzard if you want to freeze."],
      },
      foto: [
        g("wizard-tree-core", "Node wajib menurut Momo, dengan 9 oath", "The nodes Momo calls mandatory, with all 9 oaths", true),
        g("wizard-tree", "Contoh skill tree 22 poin di cabang Ley, Charge, dan Cataclysm", "Example skill tree with 22 points in the Ley, Charge and Cataclysm branches", true),
        g("wizard-wellspring", "Node Wellspring", "The Wellspring node"),
      ],
    },
    {
      nama: "Oath",
      id: "Class ini hampir tidak bisa dimainkan tanpa Oath III, kata para pemainnya.",
      en: "Players say the class is close to unplayable without Oath III.",
      butir: {
        id: [
          "Oath III: selalu Resonance. Sesudah Overcharge, regenerasi mana jadi dua kali lipat di turn berikutnya.",
          "Oath V (Dread 25): Oath of Rime. Musuh membeku satu stack lebih cepat, jadi satu Blizzard sudah cukup. Jangan ambil Oath of the Arcane: kata Momo, oath itu tidak bekerja.",
          "Oath VI (Dread 30): Shatter untuk gerombolan, Ley Conduit untuk menyimpan 1 Arcane Charge.",
          "Sembilan oath di tree penulisnya: Might, Ward Oath, Resonance, Ruin, Rime, Ley Conduit, Lingering Ice, Long Freeze, Infinity.",
        ],
        en: [
          "Oath III: always Resonance. After an Overcharge, your mana regeneration doubles on the next turn.",
          "Oath V (Dread 25): Oath of Rime. Enemies freeze one stack sooner, so a single Blizzard is enough. Don't take the Arcane oath: Momo says it just does not work.",
          "Oath VI (Dread 30): Shatter for groups, Ley Conduit to keep 1 Arcane Charge.",
          "The nine oaths in the author's tree: Might, Ward Oath, Resonance, Ruin, Rime, Ley Conduit, Lingering Ice, Long Freeze, Infinity.",
        ],
      },
      foto: [
        g("wizard-oath-3", "Pilihan Oath III: Permafrost atau Resonance", "Oath III choices: Permafrost or Resonance"),
        g("wizard-oath-5", "Pilihan Oath V: Rime atau Arcane", "Oath V choices: Rime or Arcane"),
        g("wizard-oath-6", "Pilihan Oath VI: Shatter atau Ley Conduit", "Oath VI choices: Shatter or Ley Conduit"),
      ],
    },
    {
      nama: t("Boon", "Boons"),
      id: "Urutan Legendary dari Momo, 18 Desember: Encore, Archmage, Starfall.",
      en: "Momo's order for the Legendaries, 18 December: Encore, Archmage, Starfall.",
      butir: {
        id: [
          "Encore: untuk Wizard skill pertama tidak gratis, tapi biayanya jadi semurah Arcane Bolt. Sisa mananya tetap jadi Overcharge.",
          "Archmage menaikkan batas Overcharge, Starfall menambah satu tembakan Annihilation untuk tiap 3 Arcane Charge. Twin Fates kalau dapat di awal.",
          "Relic: Wildgrowth, Black Ice, Detonation.",
          "Rare: Arcane Surplus, lalu Killing Edge, Riptide, Blightcaller. Mounting Power cuma menghitung skill yang tidak overcharged, jadi kurang cocok dengan urutan skill di atas.",
          "Common: semua yang menambah crit chance dan crit damage.",
          "Untuk build beku: Ice Age dan Absolute Zero.",
        ],
        en: [
          "Encore: for Wizard the first skill isn't free, but costs only as much as Arcane Bolt. The rest of your mana still becomes Overcharge.",
          "Archmage raises the Overcharge cap, and Starfall adds one Annihilation volley for every 3 Arcane Charges. Twin Fates if you find it early.",
          "Relic: Wildgrowth, Black Ice, Detonation.",
          "Rare: Arcane Surplus, then Killing Edge, Riptide, Blightcaller. Mounting Power only counts spells that aren't overcharged, so it fits the skill order above poorly.",
          "Common: anything that adds crit chance and crit damage.",
          "For freeze builds: Ice Age and Absolute Zero.",
        ],
      },
      foto: [
        g("wizard-boons-core", "Detonation, Starfall, Absolute Zero, dan Archmage", "Detonation, Starfall, Absolute Zero and Archmage", true),
        g("wizard-boons-legendary", "Starfall, Archmage, dan Black Ice", "Starfall, Archmage and Black Ice"),
        g("wizard-boons-freeze", "Boon untuk build beku: Absolute Zero dan Ice Age", "Boons for freeze builds: Absolute Zero and Ice Age"),
      ],
    },
    {
      nama: "Gear",
      id: "Staff paling penting: tanpa staff yang bagus damage-mu turun sekitar setengah.",
      en: "The staff matters most: without a good one your damage drops by about half.",
      butir: {
        id: [
          "Staff: rare apa pun di awal, lalu Heartwood Staff untuk damage. The Warden's Tear (epic, dari bahan boss kembar) lebih cocok untuk support dan solo, kata penulisnya.",
          "Helm dan armor: Highwayman Hat untuk crit, Rimeward Robes untuk ward gratis.",
          "Anting: Alphafang atau dua Nightshade. Cincin: dua Emerald Ring. Kalau crit chance-mu sudah 35%, Momo lebih memilih Deepvein Ring.",
          "Kalung: Hunter's Tooth. Silvereye juga bagus, dengan sekitar 10% crit chance. Punggung: Packleader's Cloak.",
        ],
        en: [
          "Staff: any rare one early, then the Heartwood Staff for damage. The author calls The Warden's Tear (epic, from the twin bosses' materials) a better fit for support and solo.",
          "Helmet and armour: Highwayman Hat for crit, Rimeward Robes for a free ward.",
          "Earrings: Alphafang or two Nightshade. Rings: two Emerald Rings. Once you have 35% crit chance, Momo prefers a Deepvein Ring.",
          "Necklace: Hunter's Tooth. Silvereye is good too, with about 10% crit chance. Back: Packleader's Cloak.",
        ],
      },
    },
    {
      nama: "Heirloom",
      id: "Ley-Bound Codex (level 25, 900 Rune) paling gampang dan paling banyak dipilih, karena memberi 1 Arcane Charge tiap turn selama Overflow. Momo sendiri memakai Mirrorglass Focus (level 10, 350 Rune): damage terbesar, tapi kamu harus terus berganti skill. Hoarfrost Locket (600 Rune) untuk support yang membekukan musuh.",
      en: "Ley-Bound Codex (level 25, 900 Runes) is the easiest and most popular pick, because it gives 1 Arcane Charge every turn during Overflow. Momo uses Mirrorglass Focus (level 10, 350 Runes): the most damage, but you have to keep changing spells. Hoarfrost Locket (600 Runes) suits supports who freeze enemies.",
      foto: [g("wizard-heirlooms", "Tiga heirloom Wizard: Mirrorglass Focus, Hoarfrost Locket, Ley-Bound Codex", "The three Wizard heirlooms: Mirrorglass Focus, Hoarfrost Locket, Ley-Bound Codex", true)],
    },
    { nama: t("Main sebagai support", "Playing support"), id: "Isi Con jauh lebih banyak, pakai Arcane Barrier ke teman, dan bekukan musuh terus-menerus. Di sini Encore dan Hoarfrost Locket paling berguna.", en: "Put far more into Con, use Arcane Barrier on your allies, and keep enemies frozen. This is where Encore and Hoarfrost Locket help most." },
    { nama: "Solo", id: "Bisa, tapi sulit sampai oath-mu banyak. Di bawah Dread 30-40 lebih baik bawa teman. Kalau tetap solo, ulur waktu dengan freeze, ward, dan mana potion sampai ledakanmu siap, dan cari lifesteal sampai sekitar 12-15%. Untuk solo, Momo memakai 2 Con untuk setiap 1 Int.", en: "Possible, but hard until you have many oaths. Below Dread 30 to 40, bring a partner. If you still go solo, stall with freezes, wards and mana potions until your burst is ready, and look for lifesteal, about 12 to 15%. For solo, Momo uses 2 Con for every 1 Int." },
    { nama: t("Sejak Christmas Update", "Since the Christmas Update"), id: "Catatan resminya tidak mengubah angka skill Wizard. Yang melemah adalah Dread Relic yang biasa dipakai, Vow Ring dan Crown of Thorns.", en: "The official notes change no Wizard skill numbers. What got weaker are the usual Dread Relics, Vow Ring and Crown of Thorns." },
  ],
};

/** Berlaku untuk semua class. */
export const boss = {
  judul: t("Tips tiap boss dari pemain", "Boss tips from players"),
  ket: t("Dikumpulkan dari obrolan 12 utas build, 19 sampai 27 Desember. Ini pengalaman pemain, bukan catatan developer. New Beginnings membuat ulang banyak boss, jadi sebagian tips ini bisa sudah tidak cocok.", "Collected from the chat in 12 build threads, 19 to 27 December. These are players' experiences, not developer notes. New Beginnings remade many bosses, so some of these tips may no longer fit."),
  baris: [
    {
      nama: t("Heart Tree, sebelum Oriel", "The Heart Tree, before Oriel"),
      id: "Tempat singgah tiga lantai sebelum boss pertama. Yang paling berguna adalah ramuan yang menambah max HP:",
      en: "A three-floor stop before the first boss. The most useful thing here is a potion that raises your max health:",
      butir: {
        id: ["Ambil api dari bara di depan pintu kedai di lantai bawah, lalu nyalakan lilin di lantai atasnya.", "Menurut seorang pemain, kantong ungu di lantai atas memberi waktu tambahan, dan menyalakan lampu di ketiga lantai membuka ruang rahasia berisi kalung."],
        en: ["Take a flame from the embers outside the tavern door on the bottom floor, then light the candle one floor up.", "One player says the purple sacks on the top floor give you more time, and lighting the lamps on all three floors opens a secret room with a necklace."],
      },
    },
    {
      nama: "Oriel",
      id: "Boss pertama di akhir zona pertama. Sable, saudaranya, menyusul di fight yang sama. Serangan areanya sering menghabisi pemain dengan HP kecil. Paladin paling mudah mengalahkannya.",
      en: "The first boss at the end of the first zone. Sable, his brother, follows in the same fight. Oriel's area attacks often take out anyone with little health. A Paladin has the easiest time here.",
      butir: {
        id: [
          "Dia dibantu Grim Huntsman, yang memanggil seekor serigala.",
          "Di sekitar setengah HP dia berubah jadi Consumed.",
          "Sesudah itu datang Vael's Bloom. Pilihannya: Guard, atau cabut tunas di bawah kakimu dengan Pluck the Bloom, skill gratis yang muncul di bar skill-mu.",
          "Bisa juga habisi Oriel di turn itu, seperti di klip 80shinyonly (Paladin, 25 Desember). Gambar di sini dari klip itu.",
        ],
        en: [
          "He has help from a Grim Huntsman, who brings a wolf.",
          "At about half health he becomes Consumed.",
          "Then comes Vael's Bloom. You either Guard, or pull out the sprout under your feet with Pluck the Bloom, a free skill that appears in your skill bar.",
          "Finishing Oriel in that same turn works too, as in the clip by 80shinyonly (Paladin, 25 December). The pictures here come from that clip.",
        ],
      },
      foto: [g("oriel-bloom", "Peringatan Vael's Bloom di tengah layar", "The Vael's Bloom warning in the middle of the screen"), g("oriel-pluck", "Pluck the Bloom muncul di bar skill, tanpa mana", "Pluck the Bloom shows up in the skill bar and costs no mana")],
    },
    {
      nama: "Sable",
      id: "Boss burung gagak, masuk begitu Oriel kalah. Dia mengumumkan larangan di tengah layar. Kalau dilanggar, mahkotanya memukulmu.",
      en: "The raven boss, who enters as soon as Oriel falls. He announces rules in the middle of the screen. Break one and the crown strikes you.",
      butir: {
        id: [
          "No Guarding: jangan Guard di ronde itu.",
          "Kneel: jangan menyerang dia di giliranmu.",
          "No Healing: jangan pakai skill atau item penyembuh. Lifesteal dan pasif aman.",
          "He Reads You: ikon mata di skill-mu artinya dia sudah membaca skill itu. Kalau tetap kamu pakai, muncul jarum yang berputar. Tekan Space atau klik waktu jarumnya di bagian biru (frost), sampai muncul \"Outwitted\", dan skill-mu tetap jalan. Di klip 80shinyonly, skill tanpa ikon mata tidak memunculkan jarum.",
          "Ascendant: di sekitar sepertiga HP dia terbang dan tidak turun lagi.",
          "Last Stand: waktu hampir kalah dia minta kamu bertahan dua turn, dengan larangan baru tiap turn. Tidak perlu menyerang lagi. Guard saja kalau tidak sedang dilarang.",
        ],
        en: [
          "No Guarding: don't Guard this round.",
          "Kneel: don't attack him on your turn.",
          "No Healing: don't use a healing skill or item. Lifesteal and passives are safe.",
          "He Reads You: an eye icon on a skill means he has read it. If you use it anyway, a dial with a spinning needle appears. Press Space or click while the needle is in the blue part (the frost). \"Outwitted\" means you made it, and your skill goes through. In 80shinyonly's clip, skills without the eye never brought up the dial.",
          "Ascendant: at about a third of his health he takes to the air and stays there.",
          "Last Stand: when he is almost beaten, you have to survive two turns, with a new rule each turn. You don't need to attack any more. Just Guard, unless that is what he forbids.",
        ],
      },
      foto: [
        g("sable-no-guarding", "Larangan No Guarding", "The No Guarding rule"),
        g("sable-kneel", "Larangan Kneel", "The Kneel rule"),
        g("sable-no-healing", "Larangan No Healing, juga tertulis di kiri bawah layar", "The No Healing rule, also written at the bottom left of the screen"),
        g("sable-eyes", "Ikon mata: Sable sudah membaca Rebuke dan Consecrate", "Eye icons: Sable has read Rebuke and Consecrate"),
        g("sable-reads-1", "Tunggu jarumnya sampai ke bagian biru, lalu tekan Space atau klik", "Wait for the needle to reach the blue part, then press Space or click"),
        g("sable-reads-2", "Outwitted: berhasil, skill-mu jalan seperti biasa", "Outwitted: you made it, and the skill works as usual"),
      ],
    },
    { nama: t("Gua tambang (Ironsnout's Mine)", "The mine cave (Ironsnout's Mine)"), id: "Sejak 21 Desember gua ini punya peta dan boss baru, Ironsnout, menggantikan Rootmaw. Dari sini datang Orehide Girdle, sabuk dengan lifesteal, dan bahan Emerald Ring. Banyak run solo berakhir di sini karena pemain datang terlalu cepat, jadi tunggu sampai setengah gear-mu jadi. Taruh powder keg di dekat Ironsnout dan ledakkan waktu bertarung: serangan besarnya batal tanpa memakai giliranmu. Waktu lift mau berangkat, kamu punya 45 detik untuk kembali.", en: "Since 21 December this cave has a new map and a new boss, Ironsnout, in place of Rootmaw. It gives the Orehide Girdle, a belt with lifesteal, and the material for Emerald Rings. Many solo runs end here because players come too early, so wait until half your gear is done. Place a powder keg near Ironsnout and set it off during the fight: it cancels his big attack without using your turn. When the lift is about to leave, you have 45 seconds to get back." },
    { nama: t("Den Mother dan Bridge Troll", "Den Mother and the Bridge Troll"), id: "Sisakan satu anak serigala tetap hidup di pertarungan Den Mother supaya dia ikut denganmu, kata seorang pemain. Bridge Troll yang terus menyembuhkan diri bisa dihentikan dengan Bleed.", en: "Leave one pup alive in the Den Mother fight and it joins you, one player says. A Bridge Troll that keeps healing can be stopped with Bleed." },
    { nama: "Murkwyrm, Thorn Garden, Hexmaw", id: "Tiga yang paling sering disarankan untuk dilewati kalau kamu tidak butuh drop-nya. Pertarungan Hexmaw sangat lama tanpa serangan area.", en: "The three that players most often tell you to skip unless you need the drop. The Hexmaw fight drags on if you have no area attacks." },
    {
      nama: "The Rootwarren",
      id: "Ekspedisi di Hollow yang sering dilewati karena lama. Hadiahnya Foreman's Pickblade, dan mengalahkannya membuka vow Shift Change. Rutenya dari kzuda, 26 Desember:",
      en: "An expedition in the Hollow that many skip because it takes long. It rewards Foreman's Pickblade, and beating it opens the Shift Change vow. The route is from kzuda, 26 December:",
      langkah: {
        id: [
          "Lari ke lift.",
          "Sesudah fight di lift, belok kanan untuk knot pertama.",
          "Keluar lagi, ikuti tangga, lalu belok kiri ke ruang penambang. Lewat tengah sambil menghindari mereka. Ambil kuncinya dulu, baru beliungnya, lalu lari balik lewat tengah.",
          "Turun lagi ke pohon besar di tengah untuk knot berikutnya.",
          "Di jalan naik ada dinding yang bisa dihancurkan, dengan satu knot di belakangnya.",
          "Di ruang katup, putar 4 katup sesuai urutan di papan supaya airnya berhenti naik. Jumlahnya selalu 4, jadi cari lagi kalau kamu cuma melihat 3.",
        ],
        en: [
          "Run to the lift.",
          "After the lift fight, turn right for the first knot.",
          "Go back out, follow the stairs, and turn left into the miner room. Go through the middle while avoiding them. Take the key first, then the pick, and run back through the middle.",
          "Go back down to the big tree in the middle for the next knot.",
          "On the way up there are walls you can break, with a knot behind them.",
          "In the valve room, turn the 4 valves in the order on the sign to stop the rising water. There are always 4, so look again if you only see 3.",
        ],
      },
    },
    {
      nama: "Undercoil",
      id: "Boss ular di Hollow. Usahakan HP di atas 200 dan bawa antivenom potion. Tiap serangan besarnya diumumkan satu turn sebelumnya, dan Bestiary di dalam game menjelaskan semuanya.",
      en: "The snake boss in the Hollow. Try to have more than 200 HP and bring an antivenom potion. It announces every big attack one turn ahead, and the Bestiary in the game explains them all.",
      butir: {
        id: ["Baca petunjuk di kiri bawah layar setiap turn.", "Venom Bloom: rahangnya terbuka di depan satu hero, lalu menyapu hero itu dan yang di sebelahnya. Damage 5 dan Poison selama 3 turn. Hancurkan taringnya dulu untuk membatalkannya.", "Held Gaze: jangan menyerang sebelum turn dia berikutnya. Kalau menyerang, tatapannya memukul keras dan kamu jadi Vulnerable. Kalau menahan diri, cuma tergores.", "Draw the Coil: turn berikutnya tubuhnya menimpa semua hero. Guard mengurangi damage-nya jadi sepertiga, dan menghancurkan lilitannya membatalkan serangan.", "Quill Rattle: 2 hero ditandai, atau 3 di party berempat. Guard mengurangi damage-nya jadi kurang dari sepertiga dan mencegah Bleed.", "The Throat Swells: turn berikutnya seluruh party ditelan ke tempat Magister Vael.", "Simpan ult atau skill bertahan untuk bagian di dalam perutnya."],
        en: ["Read the hint at the bottom left of the screen every turn.", "Venom Bloom: it opens its jaws in front of one hero, then drags them through that hero and the neighbours. 5 damage and Poison for 3 turns. Break the fangs first to stop it.", "Held Gaze: don't attack before its next turn. If you do, the gaze lands hard and leaves you Vulnerable. If you hold back, it only grazes you.", "Draw the Coil: next turn the coil falls on every hero. Guard cuts it to a third, and breaking the coil stops it.", "Quill Rattle: 2 heroes are marked, or 3 in a party of four. Guard takes it under a third and prevents the Bleed.", "The Throat Swells: next turn the whole party is swallowed, to where Magister Vael waits.", "Save your ult or a defensive skill for the part inside its stomach."],
      },
      foto: [
        g("undercoil-1", "Bestiary Undercoil, bagian pertama", "The Undercoil's Bestiary page, first part"),
        g("undercoil-2", "Bestiary Undercoil, bagian kedua", "The Undercoil's Bestiary page, second part"),
        g("undercoil-3", "Tambahan mulai Dread 10, 20, 30, dan 45", "What Dread 10, 20, 30 and 45 add"),
      ],
    },
    {
      nama: "The Stormbreak",
      id: "Kalau satu sigil pecah, petirnya bisa langsung membunuh hero dengan HP sedikit. Itu terjadi di dua run yang berbeda di Dread 25-30, salah satunya pada pemain dengan sekitar 92 HP.",
      en: "If a sigil breaks, the lightning can kill a hero with little health outright. It happened in two separate runs at Dread 25 to 30, one of them to a player with about 92 health.",
    },
    {
      nama: "Magister Vael",
      id: "Bagian sulitnya adalah minigame menghindari peluru. Mulai Dread 45 ada gelombang kedua.",
      en: "The hard part is the bullet-dodging minigame. From Dread 45 there is a second set.",
      butir: {
        id: ["Jauhkan kamera dan lihat lurus ke bawah, supaya kamu tidak terkena dari belakang.", "Berdiri di titik yang bercahaya sampai pecah, lalu pindah ke titik berikutnya. Kalau semuanya pecah, Vael kena stun.", "Kalau terlalu lama, matahari hitamnya meledak dan membunuh semua orang.", "Lompati tongkat yang menyapu lantai.", "Fase Black Sun dari New Beginnings: satu hero membawa satu-satunya cahaya, jadi tetap di dekatnya.", "Catatan patch 1 Januari untuk Undercoil, si ular, di Dread 45: mataharinya tidak lagi muncul sesudah semua batu habis."],
        en: ["Zoom out and look straight down, so nothing hits you from behind.", "Stand in the lit spot until it breaks, then move to the next one. When all of them are broken, Vael is stunned.", "If you take too long, the black sun explodes and kills everyone.", "Jump over the rods that sweep the floor.", "The Black Sun phase from New Beginnings: one hero carries the only light, so stay close to them.", "The 1 January patch note for the Undercoil, the snake, at Dread 45: the sun no longer comes out once every stone is gone."],
      },
    },
    {
      nama: "The Yuletide Terror (Krampus)",
      id: "Fase 1 dan 2 bisa solo. Fase 3, fase loncengnya, sebaiknya beramai-ramai. sailzers pernah menamatkannya sendirian pada 24 Desember, tapi tidak menyarankannya. Sehari kemudian developer melemahkan boss ini, dan sejak itu lonceng menyembuhkanmu sedikit.",
      en: "Phases 1 and 2 can be done solo. Bring a group for phase 3, the bell phase. sailzers did finish it alone on 24 December but doesn't recommend it. A day later the developer weakened the boss, and since then the bells heal you slightly.",
      butir: {
        id: ["Ikuti tulisan di layar: Duck untuk menunduk, Jump untuk melompat (Space di PC).", "Di fase 3 serangannya mengambil persen HP, jadi menumpuk HP tidak banyak menolong.", "Pegang lonceng dari jarak sejauh mungkin, supaya serangan boss tidak memutus peganganmu. Party berempat bisa membagi diri ke dua lonceng.", "Di fase 2, hancurkan tangan kirinya dulu. Dari situ datang serangan yang menelanmu.", "Teman yang membeku bisa kamu cairkan. Menurut sailzers itu terjadi kalau tidak ada yang memegang lonceng.", "Mati di fase 3 dihitung kalah untuk seluruh run."],
        en: ["Follow the prompt on screen: Duck to crouch, Jump to jump (Space on PC).", "In phase 3 its attacks take a percentage of your health, so stacking health doesn't help much.", "Hold a bell from as far away as you can, so the boss's attacks don't break your hold. A party of four can split across two bells.", "In phase 2, break the left hand first. That is where the attack that eats you comes from.", "You can thaw a frozen ally. According to sailzers it happens when nobody is holding a bell.", "Dying in phase 3 counts as losing the whole run."],
      },
      langkah: {
        id: [
          "Di fase 3, cari lonceng yang dikelilingi garis kuning di lantai. Angka di dalam lingkaran rantai adalah sisa waktunya.",
          "Tahan E di dekat lonceng itu sampai berbunyi. Tulisan Keep holding muncul selama kamu menahannya.",
          "Tetap lompat dan menunduk sambil menahan E. Lantai hijau berarti lompat (Space), lantai biru berarti menunduk (C). Keduanya bisa datang berurutan, jadi jangan lepas fokus sesudah yang pertama.",
          "The bells shift! berarti loncengnya pindah. Lari ke garis kuning yang baru. Waktunya bertambah sedikit.",
          "The bells toll! berarti satu lonceng selesai. Kebanyakan pemain menghitung sekitar 12 lonceng, tapi ada yang butuh lebih. Ulangi sampai semua selesai dan muncul The bells toll as one!, tanda kamu menang.",
        ],
        en: [
          "In phase 3, look for the bell with yellow marks on the floor around it. The number in the ring of chains is the time left.",
          "Hold E near that bell until it rings. The words Keep holding stay up while you hold it.",
          "Keep jumping and ducking while you hold E. A green floor means jump (Space), a blue floor means duck (C). Both can come one right after the other, so stay alert after the first one.",
          "The bells shift! means the bell has moved. Run to the new yellow marks. You get a little extra time.",
          "The bells toll! means one bell is done. Most players count about 12 bells, but some needed more. Repeat until all are done and The bells toll as one! appears, which means you have won.",
        ],
      },
      foto: [
        g("krampus-duck", "Tanda Duck: menunduk", "The Duck prompt"),
        g("krampus-jump", "Tanda Jump: melompat", "The Jump prompt"),
        g("krampus-bell-1", "Garis kuning menandai lonceng yang harus dibunyikan", "Yellow marks show the bell you have to ring"),
        g("krampus-bell-4", "Lantai biru: menunduk", "Blue floor: duck"),
        g("krampus-bell-2", "Lantai hijau: lompat sambil tetap menahan E", "Green floor: jump while you keep holding E"),
        g("krampus-bell-3", "Loncengnya pindah: lari ke tempat yang baru", "The bell moves: run to the new spot"),
        g("krampus-bell-5", "Satu lonceng selesai", "One bell done"),
      ],
    },
    { nama: "Dread Ward", id: "Mulai sekitar Dread 50, boss memasang ward di kisaran 66% dan 33% HP. Dua pemain lain menyebut tiap 25%. Sejak New Beginnings dan patch sesudahnya, ward itu cuma memotong Mark, Witchburn, dan Bleed jadi separuh. Debuff lain seperti Haunt tidak disebut developer, dan dulu ikut terhapus. Habiskan stack-mu tepat sebelum batas itu, dan simpan Piercing Strikes, boon yang membuat pukulan fisikmu mengabaikan 25% ward dan block.", en: "From about Dread 50, bosses raise a ward at around 66% and 33% health. Two other players say every 25%. Since New Beginnings and the patch after it, it only halves Marks, Witchburn and Bleed. The developer does not mention other debuffs such as Haunt, which it used to wipe. Spend your stacks just before that point, and keep Piercing Strikes, a boon that makes your physical hits ignore 25% of wards and block." },
  ],
};

export const belanja = {
  judul: t("Belanja Rune dan upgrade camp", "Spending Runes and camp upgrades"),
  ket: t("Urutan yang paling sering disarankan pemain Dread tinggi, untuk semua class.", "The order high-Dread players recommend most, for every class."),
  baris: [
    {
      nama: t("Urutan beli", "Buying order"),
      id: "Simpan Rune untuk oath di skill tree juga, karena satu oath bisa mengubah cara bermain class-mu.",
      en: "Keep Runes for the skill tree oaths as well, because a single oath can change how your class plays.",
      langkah: {
        id: ["Shrine of Oaths, tier 1 seharga 1.000 Rune. Terbuka sesudah mengalahkan semua boss opsional di Dread 8 ke atas. Ada juga yang membeli Deck of Fortune lebih dulu.", "Deck of Fortune (900 Rune), untuk menandai boon yang kamu incar. Tier I cuma bisa menandai Common sampai Rare. Tier II, yang terbuka sesudah menamatkan Dread 60, juga bisa menandai Relic dan Legendary.", "Kartu boon Twin Fates (800 Rune): pilihan boon berikutnya selalu 4 kartu. Taproot (900 Rune) menyusul, karena baru terasa di Hollow.", "Lectern tier 1, satu reroll gratis di tiap camp. Tier 2 tidak sepadan.", "Trophy Rack dan Cartographer. Ingat: selain Whetstone, cuma 3 stasiun camp yang bisa kamu bawa per run."],
        en: ["Shrine of Oaths, tier 1 for 1,000 Runes. Unlocked by beating every optional boss at Dread 8 or higher. Some players buy the Deck of Fortune first.", "Deck of Fortune (900 Runes), to mark the boons you want. Tier I only marks Common to Rare. Tier II, open once you have cleared Dread 60, also marks Relic and Legendary.", "The Twin Fates boon card (800 Runes): every later draft shows 4 cards. Taproot (900 Runes) can wait, because it only pays off in the Hollow.", "Lectern tier 1, one free reroll at each camp. Tier 2 is not worth it.", "Trophy Rack and Cartographer. Note: apart from the Whetstone, you can only bring 3 camp stations into each run."],
      },
    },
    { nama: "Heirloom", id: "Tiap class punya tiga, terbuka di level 10, 18, dan 25, dengan harga 350, 600, dan 900 Rune. Cuma satu yang bisa dipakai, dan harus diklik lagi sesudah dibeli supaya terpasang.", en: "Every class has three, unlocked at levels 10, 18 and 25, for 350, 600 and 900 Runes. You can only use one at a time, and you have to click it again after buying to equip it." },
    { nama: t("Membakar boon", "Burning boons"), id: "Cabang Wayfarer di skill tree punya Ash Reading: kamu bisa membakar satu boon supaya diganti yang lain, kadang dengan tingkat lebih tinggi. Berguna untuk membuang boon yang tidak cocok dengan class-mu.", en: "The Wayfarer branch of the skill tree has Ash Reading: burn a boon and another takes its place, sometimes of a higher rarity. It is a good way to get rid of boons that don't suit your class." },
    {
      nama: "Shrine of Oaths",
      id: "Waktu camp dibongkar, party memilih satu dari tiga oath. Oath itu berlaku sampai camp berikutnya, lalu kamu memilih lagi. Semuanya punya harga, dan kamu boleh tidak memilih apa pun.",
      en: "When you break camp, your party votes on one of three oaths. It holds until the next camp, and then you choose again. Each one has a price, and you may choose none.",
      butir: {
        id: [
          "Paling serbaguna: Oath of Apothecary. Minum potion tidak memakan turn.",
          "Untuk damage: Oath of the Hollow Crown (350 Rune). Musuh dengan HP terbanyak menerima 30% damage lebih, tapi memukul 25% lebih keras (19% kalau Shrine-mu sudah tier 2, seperti di gambar).",
          "Untuk damage dan lifesteal: Oath of the Tithe. Bayar 6% HP sebelum langkahmu untuk satu Mark. Tiap Mark memberi 3% damage dan 1,5% lifesteal, paling banyak 3 Mark.",
          "Untuk class yang sering membunuh: Oath of the Reaper. Tiap kill menyembuhkan 12% HP, tapi boss menerima 12% damage lebih sedikit darimu.",
          "Untuk boss di Hollow: Giant-Slayer. Bonusnya sekarang +12%, turun dari +20%.",
        ],
        en: [
          "Most useful overall: Oath of Apothecary. Drinking a potion costs no turn.",
          "For damage: Oath of the Hollow Crown (350 Runes). The enemy with the most health takes 30% more damage, but hits 25% harder (19% once your Shrine is tier 2, as in the picture).",
          "For damage and lifesteal: Oath of the Tithe. Pay 6% of your health before your move for one Mark. Each Mark gives 3% damage and 1.5% lifesteal, up to 3 Marks.",
          "For classes that kill often: Oath of the Reaper. Each kill heals 12% of your health, but bosses take 12% less damage from you.",
          "For the Hollow's bosses: Giant-Slayer. Its bonus is now +12%, down from +20%.",
        ],
      },
      foto: [g("oath-hollow-crown", "Oath of the Hollow Crown", "Oath of the Hollow Crown"), g("oath-blood", "Oath of Blood sesudah Christmas Update", "Oath of Blood after the Christmas Update")],
    },
    { nama: t("Batas crit", "Crit caps"), id: "Di atas 100%, tambahan crit damage makin sedikit nilainya dan tidak pernah mencapai 175%. Crit chance di atas 30% juga dihitung lebih sedikit dan tidak pernah mencapai 55%, menurut kartu stat di dalam game. Sejak New Beginnings tiap poin Dex memberi 0,5% crit chance, dulu 0,3%, jadi kamu butuh lebih sedikit Dex.", en: "Past 100%, extra crit damage counts for less and never reaches 175%. Crit chance past 30% counts for less too and never reaches 55%, according to the in-game stat card. Since New Beginnings each point of Dex gives 0.5% crit chance, up from 0.3%, so you need less Dex.", foto: [g("crit-chance-cap", "Kartu Critical Chance di dalam game", "The in-game Critical Chance card", 300)] },
    {
      nama: "Vow",
      id: "Vow menaikkan Dread. Isi tiap vow ada di panduan umum. Pilihan ini dari seorang pemain Stormslinger, 22 Desember, dan dia menyebutnya pendapat pribadi.",
      en: "Vows raise your Dread. The general guide lists what each one does. These choices are from one Stormslinger player, 22 December, who calls them a personal opinion.",
      butir: {
        id: [
          "Ambil: vow Eclipse paling dulu, lalu Cold Embers, Picked Clean, No Respite, Spoiled Supplies, dan semua vow The Grimwood dan The Hollow Below. Dia juga mengambil Thornhide, tapi pemain Mistwalker solo menghindarinya karena menambah HP musuh.",
          "Hindari: Sharpened Fangs karena menaikkan damage musuh, Deep Oath karena tidak menambah Dread, dan Waning Light.",
          "Pikir dulu: Swarming Wilds, Gilded Hunt, Bloodscent, Elder Wilds, Grimwood Fog, Stirred Depths.",
          "Deeper Woods diperdebatkan. Dia mengambilnya, tapi pemain lain menyebutnya kesalahan.",
          "Pilihan ini berbeda per class. Berserker solo malah mengambil Waning Light dan melewati Thornhide II dan III, Picked Clean, serta Spoiled Supplies.",
          "Bloodscent juga diperdebatkan. Seorang Stormslinger yang main solo di Dread 84 menyebutnya Dread yang murah, sedangkan Berserker solo menghindarinya.",
        ],
        en: [
          "Take: the Eclipse vows first, then Cold Embers, Picked Clean, No Respite, Spoiled Supplies, and every The Grimwood and The Hollow Below vow. They also take Thornhide, but solo Mistwalkers avoid it because it raises enemy health.",
          "Avoid: Sharpened Fangs because it raises enemy damage, Deep Oath because it adds no Dread, and Waning Light.",
          "Think first: Swarming Wilds, Gilded Hunt, Bloodscent, Elder Wilds, Grimwood Fog, Stirred Depths.",
          "Deeper Woods is disputed. This player takes it, but another calls that a mistake.",
          "The best choice differs by class. Solo Berserkers take Waning Light and skip Thornhide II and III, Picked Clean and Spoiled Supplies.",
          "Bloodscent is disputed too. A Stormslinger who plays solo at Dread 84 calls it cheap Dread, while solo Berserkers avoid it.",
        ],
      },
    },
    { nama: "Dread Relic", id: "Sumber yang paling pasti adalah Dread Champion. Black Shrine juga menawarkannya, dan beberapa pemain menyebutnya sumber utama mereka. Vow Champion's Road menambah kemunculannya, tapi baru terbuka sesudah seal Dread 50.", en: "The most reliable source is a Dread Champion. The Black Shrine offers them too, and some players call it their main source. The Champion's Road vow makes them appear more often, but it only opens after the Dread 50 seal." },
  ],
};

export const subclass = {
  judul: t("Cara membuka subclass", "How to unlock the subclasses"),
  ket: t("Menurut pemain: naikkan class dasarnya ke level 25, beli quest-nya di toko Rune (1.000 Rune untuk tiap subclass), lalu kalahkan boss-nya dalam satu run Dread 25. Untuk Occultist dan Visionary syaratnya dari developer, sisanya dari pemain. New Beginnings merombak Red Cairn, Pale Hedge, dan Saintsmire, jadi pertarungan di sana bisa berbeda dari langkah di bawah.", "According to players: get the base class to level 25, buy the quest in the Rune shop (1,000 Runes for each subclass), then beat its boss on a Dread 25 run. For the Occultist and the Visionary the requirements come from the developer, the rest from players. New Beginnings remade the Red Cairn, the Pale Hedge and the Saintsmire, so the fights there may differ from the steps below."),
  baris: [
    {
      nama: "Devourer (Brawler)",
      kelas: "devourer",
      id: "Boss-nya Ember Eater, yang langsung membunuhmu kalau HP-mu di bawah 25%. Cara mengalahkannya sendirian ada di halaman Brawler.",
      en: "The boss is the Ember Eater, which kills you outright once you drop below 25% health. The Brawler page explains how to beat it alone.",
      langkah: {
        id: [
          "Kamu menemuinya di Hedgewood, sesudah menjebak thrall untuk iron key. Tempatnya gelap, jadi ambil obor di sebelah kanan titik masuk.",
          "Di bagian kedua ada dua pintu. Yang butuh Heavy Key menuju Hexmaw dan tidak perlu dibuka. Ember Eater ada di pintu satunya.",
          "Bawa Priest untuk menghapus Witchfire, simpan Slip Counter, dan pukul zombie yang muncul di fight itu.",
          "Kumpulkan stack dengan pukulan biasa, lalu pakai Haymaker untuk damage besar.",
          "Sesudah menang, tekan V dan pastikan Devourer sudah terbuka sebelum keluar.",
        ],
        en: [
          "You meet it at the Hedgewood, after trapping the thrall for the iron key. It is dark in there, so take the torch to the right of the entrance.",
          "The second part has two doors. The one that needs a Heavy Key leads to Hexmaw, and you don't have to open it. The Ember Eater is behind the other one.",
          "Bring a Priest to clear Witchfire, keep Slip Counter ready, and hit the zombies that show up in the fight.",
          "Build stacks with your basic attack, then use Haymaker for the big damage.",
          "After the win, press V and check that the Devourer is unlocked before you leave.",
        ],
      },
    },
    { nama: "Gravewarden (Wizard)", kelas: "gravewarden", id: "Butuh Wizard level 25, quest-nya dari toko Rune, dan run di Dread 25 atau lebih. Ujiannya di Sunken Yard, Hollow Below. Boss lamanya, Barrow King, sudah diganti boss baru yang menurut pemain sangat sulit, jadi bawa tim. Soulwarden milikmu otomatis menjadi Gravewarden.", en: "You need a level 25 Wizard, its quest from the Rune shop and a run on Dread 25 or higher. The trial is the Sunken Yard in the Hollow Below. Its old boss, the Barrow King, was replaced by a new one that players call very hard, so bring a team. If you owned the Soulwarden, it turned into the Gravewarden automatically." },
    { nama: "Occultist (Warlock)", kelas: "occultist", id: "Butuh Warlock level 25, The Sealed Summons, dan run di Dread 25 atau lebih. Di Sealed Level di Hollow Below kamu membangunkan tiga demon lewat tiga ruangan, lalu melawan semuanya di altar. Developer tidak menyarankan solo. Tiap ruangan dijelaskan di halaman Occultist.", en: "You need a level 25 Warlock, The Sealed Summons and a run on Dread 25 or higher. In the Sealed Level in the Hollow Below you wake three demons in three rooms, then fight them all at the altar. The developer does not recommend it solo. Each room is explained on the Occultist page." },
    { nama: "Visionary (Bard)", kelas: "visionary", id: "Butuh Bard level 25, The Painted Summons (1.000 Rune), dan run di Dread 25 atau lebih. Di Painted House di Grimwood, kumpulkan cat merah, kuning, dan biru, lalu kalahkan pelukisnya. Ia kabur dua kali. Langkah dan gambarnya ada di halaman Visionary.", en: "You need a level 25 Bard, The Painted Summons (1,000 Runes) and a run on Dread 25 or higher. In the Painted House in Grimwood, collect the red, yellow and blue paint, then beat the painter. He runs off twice. The steps and pictures are on the Visionary page." },
    {
      nama: "Stormslinger (Ranger)",
      kelas: "stormslinger",
      id: "Butuh Ranger level 25 dan run di Dread 25 atau lebih. Quest-nya juga 1.000 Rune, di lobi: Rune Wilds, lalu Subclasses.",
      en: "You need a level 25 Ranger and a run on Dread 25 or higher. The quest costs 1,000 Runes too, in the lobby: Rune Wilds, then Subclasses.",
      langkah: {
        id: [
          "Capai bagian kedua Hollow, sesudah camp 2 atau 3, lalu pilih event The Stormbreak kalau muncul di peta.",
          "Maju lalu belok kiri dan panjat rintangannya. Putar alat cuacanya sampai semua panah menghadap ke tengah, sebelum waktunya habis. Seorang pemain juga menyarankan membawa tongkat yang ada di rintangan ke panah-panah itu, karena sesudah itu petirnya tidak menyambar.",
          "Cuma Ranger yang harus memanjat, teman yang lain boleh menunggu. Perhatikan bar di atas layar: tiap orang yang tersambar membuatnya lebih cepat penuh, dan kalau penuh ujiannya gagal.",
          "Berdiri di pinggir arena, karena petir besar menyambar bagian tengah. Tekan E di NPC untuk mulai.",
          "Putuskan langkahmu sebelum giliranmu tiba. Di giliranmu dia mengisi pelurunya, dan kalau penuh sebelum kamu bergerak, semuanya ditembakkan ke kamu. Kata seorang pemain, waktunya cuma sekitar 3 detik. Di fight ini kamu juga tidak bisa mengantre skill.",
          "Di bawah dua pertiga HP dia memanggil badai dan bergerak dua kali per turn. Pulihkan HP-mu di dekat titik itu, simpan damage besar, lalu habiskan sisanya secepat mungkin. Dia tidak bisa dibekukan atau ditahan.",
        ],
        en: [
          "Reach the second part of the Hollow, after camp 2 or 3, and pick The Stormbreak event if it shows on the map.",
          "Go straight, then left, and climb the obstacles. Turn the weather devices until every arrow points to the middle, before the time runs out. One player also suggests carrying the rods from the climb to those arrows, because the lightning did not strike after that.",
          "Only the Ranger has to climb, the rest of the party can wait. Watch the bar at the top of the screen: anyone hit by lightning makes it fill faster, and when it is full the trial fails.",
          "Stand at the edge of the arena, because heavy lightning strikes the middle. Press E at the NPC to start.",
          "Decide your move before your turn comes. During your turn he loads his gun, and if it fills up before you act, he empties it into you. One player says you have only about 3 seconds. You can't queue skills in this fight either.",
          "Below two thirds of his health he calls the storm and takes two actions a turn. Heal up near that point, save your big damage, then finish the rest as fast as you can. He can't be frozen or held.",
        ],
      },
    },
    { nama: "Mistwalker (Rogue)", kelas: "mistwalker", id: "Butuh Rogue level 25. Dalam satu run Dread 25, kumpulkan 15 dodge dan critical hit dulu, baru labirin Pale Hedge bisa muncul. Tiga pemain bilang keduanya dihitung bersama, satu bilang masing-masing 15. Tips dari pemain dan video langkah demi langkahnya ada di akhir halaman Mistwalker.", en: "You need a level 25 Rogue. In a single Dread 25 run, land 15 dodges and critical hits first, and then the Pale Hedge maze can appear. Three players say they count together, one says 15 of each. Players' tips and a step-by-step video are at the end of the Mistwalker page." },
    { nama: "Paladin (Priest)", kelas: "paladin", id: "Butuh Priest level 25 dan Warrior level 15. Main sebagai Priest di Dread 25 atau lebih, beri total 500 heal, dan bunuh 10 musuh yang terkena Condemn. Sesudah itu jaga Ser Halvard tetap hidup melawan Knell di kapel tersegel di Hollow. Rinciannya ada di halaman Paladin.", foto: [g("paladin-summons", "Kartu quest The Paladin Summons dengan syaratnya", "The Paladin Summons quest card with its requirements")], en: "You need Priest level 25 and Warrior level 15. Play as a Priest on Dread 25 or higher, give 500 healing in total and kill 10 Condemned enemies. Then keep Ser Halvard alive against the Knell in the sealed chapel in the Hollow. The details are on the Paladin page." },
    { nama: "Berserker (Warrior)", kelas: "berserker", id: "Butuh Warrior level 25, quest The Red Summons seharga 1.000 Rune, dan run di Dread 25 atau lebih. Ujiannya di Red Cairn, yang muncul sesudah camp kedua. Langkah lengkapnya di akhir halaman Berserker.", en: "You need a level 25 Warrior, The Red Summons quest for 1,000 Runes, and a run on Dread 25 or higher. The trial is at the Red Cairn, which appears after the second camp. The full steps are at the end of the Berserker page." },
  ],
};
