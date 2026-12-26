// Build Wizard, Berserker, Bard, dan bagian umum (boss, belanja Rune, subclass) untuk halaman panduan Grimwilds.
// Bahan: utas #builds "Dps Mage Love" (Momo), "Berserker 102" (kapk77), "mongolian throat singer bard" (ire7687),
// "Noah's Berserker Guide" (M4NRR), dan semua utas lain untuk tips boss. Teks efek dari tooltip di screenshot pemain.
import { g, t } from "./grimwilds-gambar.mjs";

export const wizard = {
  judul: t("Build Wizard (mage)", "Wizard build (mage)"),
  ket: t(
    "Class sihir yang mengumpulkan mana untuk satu ledakan besar. Dari panduan Momo dan sekitar 3.500 pesan di utasnya sampai 26 Desember. Kuat di party, lemah sebelum oath-nya terbuka.",
    "The magic class that saves up mana for one big burst. From Momo's guide and about 3,500 messages in its thread until 26 December. Strong in a party, weak until its oaths are unlocked.",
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
          "Oath V (Dread 25): Oath of Rime. Musuh membeku satu stack lebih cepat, jadi satu Blizzard sudah cukup.",
          "Oath VI (Dread 30): Shatter untuk gerombolan, Ley Conduit untuk menyimpan 1 Arcane Charge.",
          "Sembilan oath di tree penulisnya: Might, Ward Oath, Resonance, Ruin, Rime, Ley Conduit, Lingering Ice, Long Freeze, Infinity.",
        ],
        en: [
          "Oath III: always Resonance. After an Overcharge, your mana regeneration doubles on the next turn.",
          "Oath V (Dread 25): Oath of Rime. Enemies freeze one stack sooner, so a single Blizzard is enough.",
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
          "Anting: Alphafang atau dua Nightshade. Cincin: dua Emerald Ring.",
          "Kalung: Hunter's Tooth. Silvereye juga bagus, dengan sekitar 10% crit chance. Punggung: Packleader's Cloak.",
        ],
        en: [
          "Staff: any rare one early, then the Heartwood Staff for damage. The author calls The Warden's Tear (epic, from the twin bosses' materials) a better fit for support and solo.",
          "Helmet and armour: Highwayman Hat for crit, Rimeward Robes for a free ward.",
          "Earrings: Alphafang or two Nightshade. Rings: two Emerald Rings.",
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

export const berserker = {
  judul: t("Build Berserker", "Berserker build"),
  ket: t(
    "Class yang mengumpulkan Rage dari luka dan memukul makin keras. Dari panduan kapk77 dan M4NRR (Desember), diperbarui dengan utas Berserker 102 sampai 26 Desember, karena Christmas Update mengubah cara memainkannya.",
    "The class that builds Rage from its wounds and hits harder and harder. From the guides by kapk77 and M4NRR (December), updated with the Berserker 102 thread until 26 December, because the Christmas Update changed how it is played.",
  ),
  baris: [
    { nama: t("Solo atau party", "Solo or party"), id: "Sejak Rage terkumpul lebih lambat, kebanyakan pemain memakainya untuk solo atau berdua dengan Priest. Dread 70 dan 80 sudah ditamatkan solo. Di party besar, pertarungan sering selesai sebelum Rage-mu penuh.", en: "Now that Rage builds more slowly, most people play it solo or as a duo with a Priest. Dread 70 and 80 have been cleared solo. In big parties, fights often end before your Rage is full." },
    { nama: t("Ras", "Race"), id: "Hellsworn. kapk77 menyebutnya wajib. Kitsune memukul lebih lemah tapi bisa menghapus debuff.", en: "Hellsworn. kapk77 calls it a requirement. Kitsune hits softer but can clear debuffs." },
    {
      nama: t("Stat", "Stats"),
      id: "Ini bagian yang paling banyak diperdebatkan di utasnya.",
      en: "This is the most debated part of the thread.",
      butir: {
        id: [
          "Solo: 2 atau 3 Con untuk setiap 1 Str, supaya lifesteal sempat bekerja. (kapk77)",
          "Party dengan Priest atau Paladin: hampir semuanya Str, sekitar 10 Str untuk 1 Con. Ini saran terbaru, 24-25 Desember.",
          "Party tanpa penyembuh: 2 Con untuk setiap 1 Str, target di atas 170 HP.",
        ],
        en: [
          "Solo: 2 or 3 Con for every 1 Str, so lifesteal has time to work. (kapk77)",
          "Party with a Priest or Paladin: almost everything into Str, about 10 Str to 1 Con. This is the newest advice, 24 to 25 December.",
          "Party without a healer: 2 Con for every 1 Str, aiming for more than 170 HP.",
        ],
      },
    },
    { nama: t("Urutan skill solo", "Solo skill order"), id: "Hew, lalu ulangi Reckless Slashes. Simpan Bloodthirst untuk keadaan darurat. Jangan mengejar Wrathfall waktu solo: utasnya menyebut itu kesalahan pertama pemain baru.", en: "Hew, then keep repeating Reckless Slashes. Save Bloodthirst for emergencies. Don't chase Wrathfall when solo: the thread calls that the first mistake new players make." },
    { nama: t("Urutan skill party", "Party skill order"), id: "Kumpulkan Rage dan tutup dengan Wrathfall. Biasanya butuh 5-6 ronde. Boon yang memberi 30 Rage di awal pertarungan mempercepatnya.", en: "Build Rage and finish with Wrathfall. It usually takes 5 to 6 rounds. A boon that gives 30 Rage at the start of a fight speeds that up." },
    {
      nama: "Skill tree",
      id: "Kejar node besarnya dulu: tambahan 50 Rage di tengah atas, batas Rage, lalu cabang Reckless. Upgrade Reckless Slashes adalah lompatan damage yang paling terasa. Penuhi upgrade Rupture, dan kurangi poin di Bloodthirst.",
      en: "Go for the big nodes first: the extra 50 Rage at the top middle, the Rage cap, then the Reckless branch. The Reckless Slashes upgrade is the damage jump you will notice most. Max the Rupture upgrades, and take points out of Bloodthirst.",
      foto: [g("berserker-faultline", "Node Faultline di cabang Quake", "The Faultline node on the Quake branch")],
    },
    { nama: t("Gear awal", "Early gear"), id: "Set Bloodsworn dan pedang apa pun dengan base damage 13 ke atas. Tambah satu anting Alphafang dan satu Nightshade, Hunter's Tooth, Packleader's Cloak, Orehide Girdle, sepatu Delver, dan Ruby atau Emerald Ring. (kapk77)", en: "Bloodsworn set and any sword with 13 or more base damage. Add one Alphafang and one Nightshade earring, Hunter's Tooth, Packleader's Cloak, Orehide Girdle, Delver boots, and Ruby or Emerald Rings. (kapk77)" },
    { nama: t("Gear akhir", "Late gear"), id: "Set Veinheart dengan Heartsplitter, atau Hoardcleaver kalau dapat (kapk77). Pilihan yang lebih baru di utasnya: Alpha's Chest yang menahan satu pukulan, jubah dan mahkota Goblin yang memberi Rage waktu kamu dipukul, Hollowheart Charm, dan sabuk Plunderer's Purse atau Orehide Girdle.", en: "Veinheart set with Heartsplitter, or Hoardcleaver if you find it (kapk77). Newer picks in the thread: Alpha's Chest, which absorbs a hit, the Goblin cape and crown, which give Rage when you are hit, Hollowheart Charm, and Plunderer's Purse or Orehide Girdle as the belt.",
      foto: [g("alphas-chest", "Alpha's Chest dengan efek Shadow Pack", "Alpha's Chest with its Shadow Pack effect")] },
    { nama: t("Boon", "Boons"), id: "Boundless Rage, Red Mist, dan Hardened ada di dua panduannya. kapk77 menambah World Breaker. M4NRR menambah Bloodstorm, Twin Fates, Death from Above, Wicked Edge, Warmed Up, dan relic Held Fast, Rootpulse, serta Wildgrowth.", en: "Boundless Rage, Red Mist and Hardened are in both guides. kapk77 adds World Breaker. M4NRR adds Bloodstorm, Twin Fates, Death from Above, Wicked Edge, Warmed Up, and the relics Held Fast, Rootpulse and Wildgrowth." },
    {
      nama: "Heirloom",
      id: "Hrolf's Torc (level 18, 600 Rune) paling disukai sekarang: di 50 Rage ke atas, Reckless Slashes dan Earthsplitter tidak memakai mana. Bearsark War-Horn dulu andalan party, tapi sudah dilemahkan.",
      en: "Hrolf's Torc (level 18, 600 Runes) is the current favourite: at 50 or more Rage, Reckless Slashes and Earthsplitter cost no mana. Bearsark War-Horn used to be the party pick, but it has been weakened.",
      foto: [g("berserker-heirlooms", "Tiga heirloom Berserker sesudah Christmas Update", "The three Berserker heirlooms after the Christmas Update", true)],
    },
    { nama: "Oath", id: "Di Shrine of Oaths, dahulukan Oath of Apothecary, lalu Tithe. Waktu memilih vow untuk menaikkan Dread, hindari yang menambah damage musuh, dan lepas Bloodscent.", en: "At the Shrine of Oaths, take the Oath of Apothecary first, then Tithe. When choosing vows to raise your Dread, avoid the ones that add enemy damage, and drop Bloodscent." },
    { nama: "Dread Relic", id: "Vow Ring atau Crown of Thorns (M4NRR). Dua-duanya dilemahkan di Christmas Update.", en: "Vow Ring or Crown of Thorns (M4NRR). Both were weakened in the Christmas Update." },
    { nama: t("Boss yang layak dilawan", "Bosses worth fighting"), id: "Peanut dan Ironsnout, karena drop-nya cocok untuk Berserker. Rootwarren juga disarankan. Boss Waystation punya HP kecil, jadi habisi waktu HP-mu masih penuh.", en: "Peanut and Ironsnout, because their drops suit the Berserker. Rootwarren is recommended too. The Waystation boss has little health, so take it on while you are at full health." },
    { nama: t("Sejak Christmas Update", "Since the Christmas Update"), id: "Rage terkumpul 25% lebih lambat. Bearsark War-Horn: damage teman +10% → +5%, dan cuma pukulan pertama tiap teman di setiap ronde yang memberi Rage. Sejak hotfix 22 Desember, tebasan sisa Reckless Slashes dihitung sebagai pukulan sungguhan.", en: "Rage builds 25% slower. Bearsark War-Horn: ally damage +10% → +5%, and only each ally's first hit each round gives Rage. Since the 22 December hotfix, Reckless Slashes' leftover slashes count as real hits." },
  ],
};

export const bard = {
  judul: t("Build Bard", "Bard build"),
  ket: t(
    "Class support yang masuk 16 Desember. Dari panduan ire7687 di hari yang sama, diperbarui dengan utasnya sampai 26 Desember, karena sejak Christmas Update sebagian besar lagunya bisa mengenai seluruh tim.",
    "The support class added on 16 December. From ire7687's guide of the same day, updated with its thread until 26 December, because since the Christmas Update most of its songs can reach the whole team.",
  ),
  baris: [
    { nama: t("Cara kerjanya", "How it works"), id: "Bard menguatkan teman, bukan menyerang sendiri. Kamu berpindah antara Lute, Drums, dan Flute, dan setiap alat punya skill sendiri. Nilainya tergantung teman yang memakai buff-mu tepat waktu.", en: "The Bard strengthens allies and does little damage itself. You switch between Lute, Drums and Flute, and each instrument has its own skills. Its value depends on teammates using your buffs in time." },
    { nama: t("Tim", "Team"), id: "Jangan jadi satu-satunya support. Paladin adalah pasangan terbaik. Rogue dan class dengan damage bertahap, seperti Devourer, paling merasakan Echoing Affliction.", en: "Don't be the only support. Paladin is the best partner. Rogues and damage-over-time classes, such as the Devourer, get the most out of Echoing Affliction." },
    { nama: t("Ras", "Race"), id: "Runemend, lalu Kitsune atau Cerythian. Runemend menghapus debuff, menyembuhkan teman 4% max HP, dan membuat buff-mu bertahan 1 turn lebih lama.", en: "Runemend, then Kitsune or Cerythian. Runemend clears debuffs, heals allies for 4% of max health, and makes your buffs last 1 turn longer." },
    { nama: t("Stat", "Stats"), id: "Con dan Int seimbang, 1:1 (ire7687). Ada juga yang memakai 1 Con untuk setiap 2 Int supaya buff-nya lebih kuat. Con lebih banyak berarti ward lebih besar.", en: "Con and Int evenly, 1:1 (ire7687). Some players use 1 Con for every 2 Int to get stronger buffs. More Con means bigger wards." },
    {
      nama: t("Siapa diberi apa", "Who gets what"),
      id: "Tidak ada urutan pasti, jadi pilih skill berdasarkan siapa yang butuh:",
      en: "There is no fixed order, so choose skills by who needs them:",
      butir: {
        id: [
          "Echoing Chord: penyerang dengan pukulan terbesar. Pukulan berikutnya terulang.",
          "Iron Sonata: tank.",
          "Protective Echo: teman yang sedang diincar.",
          "Fracturing Chorus: target utama musuh.",
          "Echoing Affliction: kalau ada teman yang memakai damage bertahap.",
          "Rising Anthem: seluruh tim, terutama saat ult.",
        ],
        en: [
          "Echoing Chord: the attacker with the biggest hit. Their next hit repeats.",
          "Iron Sonata: the tank.",
          "Protective Echo: whoever is being targeted.",
          "Fracturing Chorus: the main enemy target.",
          "Echoing Affliction: when a teammate uses damage over time.",
          "Rising Anthem: the whole team, especially during your ult.",
        ],
      },
      foto: [
        g("bard-echoing-chord", "Tooltip Echoing Chord", "Echoing Chord tooltip"),
        g("bard-long-echo", "Node Long Echo di skill tree", "The Long Echo node in the skill tree"),
      ],
    },
    {
      nama: t("Memilih beberapa teman sekaligus", "Targeting several allies at once"),
      id: "Banyak yang bingung dengan tombolnya:",
      en: "The controls confuse many players:",
      langkah: { id: ["Pilih skill-nya.", "Klik bar HP teman satu per satu, bukan karakternya.", "Klik dua kali bar teman terakhir untuk menjalankan skill."], en: ["Pick the skill.", "Click your allies' health bars one by one, not their characters.", "Double-click the last ally's bar to cast the skill."] },
    },
    { nama: t("Ult di awal", "Reaching your ult"), id: "Harmonic Convergence butuh 8 stack yang terkumpul dari memainkan skill, atau 6 dengan Legendary Magnum Opus. Contoh dari utasnya: 2 dari Lute, 4 dari Drums, 2 dari Flute. Node yang memberi 2 stack untuk skill pertama tiap alat mempercepatnya.", en: "Harmonic Convergence needs 8 stacks, which you build by playing skills, or 6 with the Magnum Opus Legendary. An example from the thread: 2 from the Lute, 4 from the Drums, 2 from the Flute. The node that gives 2 stacks for the first skill on each instrument speeds this up." },
    {
      nama: t("Boon", "Boons"),
      id: "Semua Legendary dan relic khusus Bard. Encore dan Legendary Iron Sonata paling berharga di awal, dan Spendthrift menjaga mana tetap penuh. Sisanya max HP, initiative, dan mana.",
      en: "Every Legendary and relic made for Bard. Encore and the Iron Sonata Legendary are worth the most early on, and Spendthrift keeps your mana full. For the rest, max HP, initiative and mana.",
      foto: [g("bard-chorus-line", "Legendary Chorus Line", "The Chorus Line Legendary")],
    },
    {
      nama: "Oath",
      id: "Oath V (Dread 25): Refrain memberimu ward 2% max HP setiap memainkan skill, Fanfare membuat buff bertahan 1 turn lebih lama. Oath VII (Dread 40): Bastion memperkuat ward 10%, Herald membuat Echoing Chord mengulang 2 pukulan.",
      en: "Oath V (Dread 25): Refrain wards you for 2% of max health whenever you play a skill, Fanfare makes buffs last 1 turn longer. Oath VII (Dread 40): Bastion makes wards 10% stronger, Herald lets Echoing Chord repeat 2 hits.",
      foto: [
        g("bard-oath-5", "Pilihan Oath V: Refrain atau Fanfare", "Oath V choices: Refrain or Fanfare"),
        g("bard-oath-7", "Pilihan Oath VII: Bastion atau Herald", "Oath VII choices: Bastion or Herald"),
      ],
    },
    { nama: "Gear", id: "Lute apa pun, lalu Heartwood Ensemble di Hollow. Set Hearthsong atau Deepsong, tapi utamakan Glowreed. Iron Studs atau Veinglass, Deepvein Pendant atau Mother's Fang, Toll Stone, dan Deepvein Ring dengan satu Twinroot Ring. Punggungnya Peanut's Pelt atau Bone Ward. (ire7687)", en: "Any lute, then the Heartwood Ensemble in the Hollow. Hearthsong or Deepsong set, but go for Glowreed first. Iron Studs or Veinglass, Deepvein Pendant or Mother's Fang, the Toll Stone, and Deepvein Rings with one Twinroot Ring. Peanut's Pelt or Bone Ward on the back. (ire7687)" },
    { nama: "Heirloom", id: "Tuning Fork, yang pertama. (ire7687)", en: "Tuning Fork, the first one. (ire7687)" },
    { nama: t("Batas yang perlu diketahui", "Limits to know about"), id: "Ward menahan paling banyak 35% max HP. Damage resist dari Iron Sonata makin sedikit nilainya di atas 33% dan tidak pernah mencapai 50%, jadi jangan menumpuk semuanya di satu orang.", en: "A ward holds at most 35% of max health. Damage resist from Iron Sonata counts for less past 33% and never reaches 50%, so don't pile everything onto one person." },
    { nama: "Solo", id: "Hampir tidak bisa, kecuali di Dread rendah. Class ini baru terasa enak sekitar segel kedua atau ketiga, waktu ward-mu melompat ke teman lain.", en: "Barely possible, except at low Dread. The class starts to feel good around the second or third seal, when your wards bounce to another ally." },
    { nama: t("Sejak Christmas Update", "Since the Christmas Update"), id: "Rising Anthem, Protective Echo, Iron Sonata, dan Echoing Affliction bisa mengenai beberapa target, masing-masing dengan biaya mana penuh. Echoing Chord tetap untuk satu teman.", en: "Rising Anthem, Protective Echo, Iron Sonata and Echoing Affliction can hit several targets, each at the full mana cost. Echoing Chord still targets one ally." },
  ],
};

/** Berlaku untuk semua class. */
export const boss = {
  judul: t("Tips tiap boss dari pemain", "Boss tips from players"),
  ket: t("Dikumpulkan dari obrolan 12 utas build, 19 sampai 26 Desember. Ini pengalaman pemain, bukan catatan developer.", "Collected from the chat in 12 build threads, 19 to 26 December. These are players' experiences, not developer notes."),
  baris: [
    { nama: "Sable", id: "Boss burung gagak di zone pertama. Tiap ronde dia mengumumkan satu larangan di tengah layar. No Guarding: jangan Guard di ronde itu. Kneel: jangan menyerang dia di giliranmu. No Healing: jangan pakai skill atau item penyembuh, sedangkan lifesteal dan pasif aman. Kalau dilanggar, mahkotanya memukulmu.", en: "The raven boss of the first zone. Each round he announces one rule in the middle of the screen. No Guarding: don't Guard this round. Kneel: don't attack him on your turn. No Healing: don't use a healing skill or item, while lifesteal and passives are safe. Break the rule and the crown strikes you." },
    { nama: "Oriel", id: "Serangan areanya sering menghabisi summon Soulwarden dan pemain dengan HP kecil. Paladin paling mudah mengalahkannya.", en: "Area attacks that often wipe out a Soulwarden's summons and anyone with little health. A Paladin has the easiest time in this fight." },
    { nama: t("Gua tambang (Rootmaw dan Ironsnout)", "The mine cave (Rootmaw and Ironsnout)"), id: "Sumber Orehide Girdle, sabuk dengan lifesteal. Rootmaw membuka pertarungan dengan Daze yang memotong dodge dan block, dan banyak run solo berakhir di sini. Datang sesudah setengah gear-mu jadi. Kalau dia menangkapmu di dalam gua, dia menyerang lebih dulu. Waktu lift mau berangkat, kamu punya 45 detik untuk kembali.", en: "The source of the Orehide Girdle, a belt with lifesteal. Rootmaw opens with a Daze that cuts dodge and block, and many solo runs end here. Come once half your gear is done. If it catches you inside the cave, it attacks first. When the lift is about to leave, you have 45 seconds to get back." },
    { nama: "Murkwyrm, Thorn Garden, Hexmaw", id: "Tiga yang paling sering disarankan untuk dilewati kalau kamu tidak butuh drop-nya. Pertarungan Hexmaw sangat lama tanpa serangan area.", en: "The three that players most often tell you to skip unless you need the drop. The Hexmaw fight drags on if you have no area attacks." },
    {
      nama: "Undercoil",
      id: "Boss ular di Hollow. Usahakan HP di atas 200 dan bawa antivenom potion.",
      en: "The snake boss in the Hollow. Try to have more than 200 HP and bring an antivenom potion.",
      butir: {
        id: ["Baca petunjuk di kiri bawah layar setiap turn.", "Jangan menyerang matanya, karena damage-nya kembali ke kamu.", "Waktu dia menatapmu, lakukan apa pun selain menyerang.", "Guard untuk serangan ekor.", "Simpan ult atau skill bertahan untuk bagian di dalam perutnya."],
        en: ["Read the hint at the bottom left of the screen every turn.", "Don't attack its eyes, because the damage comes back to you.", "While it holds its gaze on you, do anything except attack.", "Guard against the tail attack.", "Save your ult or a defensive skill for the part inside its stomach."],
      },
    },
    {
      nama: "Magister Vael",
      id: "Bagian sulitnya adalah minigame menghindari peluru. Mulai Dread 45 ada gelombang kedua.",
      en: "The hard part is the bullet-dodging minigame. From Dread 45 there is a second set.",
      butir: {
        id: ["Jauhkan kamera dan lihat lurus ke bawah, supaya kamu tidak terkena dari belakang.", "Berdiri di titik yang bercahaya sampai pecah, lalu pindah ke titik berikutnya. Kalau semuanya pecah, Vael kena stun.", "Kalau terlalu lama, matahari hitamnya meledak dan membunuh semua orang.", "Lompati tongkat yang menyapu lantai."],
        en: ["Zoom out and look straight down, so nothing hits you from behind.", "Stand in the lit spot until it breaks, then move to the next one. When all of them are broken, Vael is stunned.", "If you take too long, the black sun explodes and kills everyone.", "Jump over the rods that sweep the floor."],
      },
    },
    {
      nama: "The Yuletide Terror (Krampus)",
      id: "Fase 1 dan 2 bisa solo. Fase 3 sebaiknya beramai-ramai. Dilemahkan developer pada 25 Desember, dan sejak itu lonceng menyembuhkanmu sedikit.",
      en: "Phases 1 and 2 can be done solo. Bring a group for phase 3. The developer weakened it on 25 December, and since then the bells heal you slightly.",
      butir: {
        id: ["Ikuti tulisan di layar: Duck untuk menunduk, Jump untuk melompat (Space di PC).", "Di fase 3 serangannya mengambil persen HP, jadi menumpuk HP tidak banyak menolong.", "Pegang lonceng dari jarak sejauh mungkin. Party berempat bisa membagi diri ke dua lonceng.", "Mati di fase 3 dihitung kalah untuk seluruh run."],
        en: ["Follow the prompt on screen: Duck to crouch, Jump to jump (Space on PC).", "In phase 3 its attacks take a percentage of your health, so stacking health doesn't help much.", "Hold a bell from as far away as you can. A party of four can split across two bells.", "Dying in phase 3 counts as losing the whole run."],
      },
      foto: [g("krampus-duck", "Tanda Duck: menunduk", "The Duck prompt"), g("krampus-jump", "Tanda Jump: melompat", "The Jump prompt")],
    },
    { nama: "Dread Ward", id: "Mulai sekitar Dread 50, boss memasang ward di kisaran 66% dan 33% HP. Ward itu menghapus semua debuff, termasuk Witchburn, Soul Chain, dan Haunt. Habiskan stack-mu tepat sebelum batas itu, dan simpan boon penembus ward seperti Piercing Strike.", en: "From about Dread 50, bosses raise a ward at around 66% and 33% health. It wipes every debuff, including Witchburn, Soul Chains and Haunt. Spend your stacks just before that point, and keep a ward-breaking boon such as Piercing Strike." },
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
        id: ["Shrine of Oaths, tier 1 seharga 1.000 Rune. Terbuka sesudah mengalahkan semua boss opsional di Dread 8 ke atas. Ada juga yang membeli Deck of Fortune lebih dulu.", "Deck of Fortune (900 Rune), untuk menandai boon yang kamu incar.", "Kartu boon Twin Fates (800 Rune): pilihan boon berikutnya selalu 4 kartu. Taproot (900 Rune) menyusul, karena baru terasa di Hollow.", "Lectern tier 1, satu reroll gratis di tiap camp. Tier 2 tidak sepadan.", "Trophy Rack dan Cartographer."],
        en: ["Shrine of Oaths, tier 1 for 1,000 Runes. Unlocked by beating every optional boss at Dread 8 or higher. Some players buy the Deck of Fortune first.", "Deck of Fortune (900 Runes), to mark the boons you want.", "The Twin Fates boon card (800 Runes): every later draft shows 4 cards. Taproot (900 Runes) can wait, because it only pays off in the Hollow.", "Lectern tier 1, one free reroll at each camp. Tier 2 is not worth it.", "Trophy Rack and Cartographer."],
      },
    },
    { nama: "Heirloom", id: "Tiap class punya tiga, terbuka di level 10, 18, dan 25, dengan harga 350, 600, dan 900 Rune. Cuma satu yang bisa dipakai, dan harus diklik lagi sesudah dibeli supaya terpasang.", en: "Every class has three, unlocked at levels 10, 18 and 25, for 350, 600 and 900 Runes. You can only use one at a time, and you have to click it again after buying to equip it." },
    { nama: t("Membakar boon", "Burning boons"), id: "Cabang Wayfarer di skill tree punya Ash Reading: kamu bisa membakar satu boon supaya diganti yang lain, kadang dengan tingkat lebih tinggi. Berguna untuk membuang boon yang tidak cocok dengan class-mu.", en: "The Wayfarer branch of the skill tree has Ash Reading: burn a boon and another takes its place, sometimes of a higher rarity. It is a good way to get rid of boons that don't suit your class." },
    {
      nama: "Shrine of Oaths",
      id: "Oath di sini berlaku sampai run selesai, kata seorang pemain Stormslinger, dan selalu punya harga. Boleh juga tidak memilih apa pun.",
      en: "Oaths here last for the whole run, says one Stormslinger player, and always have a price. You can also choose none.",
      butir: {
        id: [
          "Paling serbaguna: Oath of Apothecary. Minum potion tidak memakan turn.",
          "Untuk damage: Oath of the Hollow Crown. Musuh terkuat menerima 30% damage lebih, tapi juga memukul lebih keras.",
          "Untuk class yang sering membunuh: Oath of the Reaper. Tiap kill menyembuhkan 12% HP, tapi boss menerima 12% damage lebih sedikit darimu.",
          "Untuk boss di Hollow: Giant-Slayer. Bonusnya sekarang +12%, turun dari +20%.",
        ],
        en: [
          "Most useful overall: Oath of Apothecary. Drinking a potion costs no turn.",
          "For damage: Oath of the Hollow Crown. The strongest enemy takes 30% more damage, but also hits harder.",
          "For classes that kill often: Oath of the Reaper. Each kill heals 12% of your health, but bosses take 12% less damage from you.",
          "For the Hollow's bosses: Giant-Slayer. Its bonus is now +12%, down from +20%.",
        ],
      },
      foto: [g("oath-hollow-crown", "Oath of the Hollow Crown", "Oath of the Hollow Crown"), g("oath-blood", "Oath of Blood sesudah Christmas Update", "Oath of Blood after the Christmas Update")],
    },
    { nama: t("Batas crit", "Crit caps"), id: "Di atas 100%, tambahan crit damage makin sedikit nilainya dan tidak pernah mencapai 175%. Crit chance juga punya batas, dan dari Emerald Ring serta boon saja biasanya sudah cukup, jadi 10 Dex sudah banyak untuk hampir semua class.", en: "Past 100%, extra crit damage counts for less and never reaches 175%. Crit chance has a cap too, and Emerald Rings and boons usually get you there, so 10 Dex is plenty for almost every class." },
    {
      nama: "Vow",
      id: "Vow menaikkan Dread. Pilihan ini dari seorang pemain Stormslinger, 22 Desember, dan dia menyebutnya pendapat pribadi.",
      en: "Vows raise your Dread. These choices are from one Stormslinger player, 22 December, who calls them a personal opinion.",
      butir: {
        id: [
          "Ambil: vow Eclipse paling dulu, lalu Thornhide, Cold Embers, Picked Clean, No Respite, Spoiled Supplies, dan semua vow The Grimwood dan The Hollow Below.",
          "Hindari: Sharpened Fangs karena menaikkan damage musuh, Deep Oath karena tidak menambah Dread, dan Waning Light.",
          "Pikir dulu: Swarming Wilds, Gilded Hunt, Bloodscent, Elder Wilds, Grimwood Fog, Stirred Depths.",
          "Deeper Woods diperdebatkan. Dia mengambilnya, tapi pemain lain menyebutnya kesalahan.",
        ],
        en: [
          "Take: the Eclipse vows first, then Thornhide, Cold Embers, Picked Clean, No Respite, Spoiled Supplies, and every The Grimwood and The Hollow Below vow.",
          "Avoid: Sharpened Fangs because it raises enemy damage, Deep Oath because it adds no Dread, and Waning Light.",
          "Think first: Swarming Wilds, Gilded Hunt, Bloodscent, Elder Wilds, Grimwood Fog, Stirred Depths.",
          "Deeper Woods is disputed. This player takes it, but another calls that a mistake.",
        ],
      },
    },
    { nama: "Dread Relic", id: "Sumber yang paling pasti adalah Dread Champion. Vow Champion's Road menambah kemunculannya.", en: "The most reliable source is a Dread Champion. The Champion's Road vow makes them appear more often." },
  ],
};

export const subclass = {
  judul: t("Cara membuka subclass", "How to unlock the subclasses"),
  ket: t("Menurut pemain: naikkan class dasarnya ke level 25, beli quest-nya di toko Rune (1.000 Rune untuk Devourer dan Soulwarden), lalu kalahkan boss-nya dalam satu run Dread 25. Syarat ini dari pemain, bukan dari developer.", "According to players: get the base class to level 25, buy the quest in the Rune shop (1,000 Runes for the Devourer and Soulwarden), then beat its boss on a Dread 25 run. These requirements come from players, not from the developer."),
  baris: [
    { nama: "Devourer (Brawler)", id: "Boss-nya Ember Eater, yang langsung membunuhmu kalau HP-mu di bawah 25%. Bawa Priest untuk menghapus Witchfire, simpan Slip Counter, dan pukul para thrall. Kumpulkan stack dengan pukulan biasa, lalu pakai Haymaker untuk damage besar.", en: "The boss is the Ember Eater, which kills you outright once you drop below 25% health. Bring a Priest to clear Witchfire, keep Slip Counter ready, and hit the thralls. Build stacks with your basic attack, then use Haymaker for the big damage." },
    { nama: "Soulwarden (Wizard)", id: "Capai Hollow, lalu kalahkan Barrow King di Sunken Barrow. Titik itu tidak selalu muncul di peta. Pertarungannya termasuk mudah.", en: "Reach the Hollow, then beat the Barrow King at the Sunken Barrow. That stop does not always appear on the map. The fight itself is fairly easy." },
    {
      nama: "Stormslinger (Ranger)",
      id: "Butuh Ranger level 25 dan run di Dread 25 atau lebih. Quest-nya juga 1.000 Rune, di lobi: Rune Wilds, lalu Subclasses.",
      en: "You need a level 25 Ranger and a run on Dread 25 or higher. The quest costs 1,000 Runes too, in the lobby: Rune Wilds, then Subclasses.",
      langkah: {
        id: [
          "Capai bagian kedua Hollow, sesudah camp 2 atau 3, lalu pilih event The Stormbreak kalau muncul di peta.",
          "Maju lalu belok kiri dan panjat rintangannya. Putar alat cuacanya sampai semua panah menghadap ke tengah, sebelum waktunya habis.",
          "Berdiri di pinggir arena, karena petir besar menyambar bagian tengah. Tekan E di NPC untuk mulai.",
          "Putuskan langkahmu sebelum giliranmu tiba. Kalau kamu diam sekitar 3 detik, boss-nya menembakmu sampai mati.",
          "Di bawah setengah HP dia jauh lebih kuat. Tahan damage di dekat titik itu, lalu habiskan sisanya sekaligus.",
        ],
        en: [
          "Reach the second part of the Hollow, after camp 2 or 3, and pick The Stormbreak event if it shows on the map.",
          "Go straight, then left, and climb the obstacles. Turn the weather devices until every arrow points to the middle, before the time runs out.",
          "Stand at the edge of the arena, because heavy lightning strikes the middle. Press E at the NPC to start.",
          "Decide your move before your turn comes. If you wait about 3 seconds, the boss shoots you dead.",
          "Below half health he gets much stronger. Hold your damage near that point, then finish the rest in one go.",
        ],
      },
    },
    { nama: "Mistwalker (Rogue)", id: "Langkahnya tidak ditulis lengkap di utas mana pun. Ada video langkah demi langkahnya di daftar panduan di bawah.", en: "No thread writes the steps out in full. There is a step-by-step video in the guide list below." },
  ],
};
