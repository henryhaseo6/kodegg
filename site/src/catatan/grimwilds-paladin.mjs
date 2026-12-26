// Build Paladin untuk halaman panduan Grimwilds. Bahan: utas #builds "General Paladin Guide" (normalperson2_u, 15
// Desember), "Jane Paladin's", "Solo Paladin Build (Dps)", "Build By Sumire_l", dan obrolannya sampai 25 Desember.
// Teks efek dari tooltip di screenshot pemain, perubahan angka dari catatan patch resmi 3, 16, dan 21 Desember.
import { g, t } from "./grimwilds-gambar.mjs";

export const paladin = {
  judul: t("Build Paladin", "Paladin build"),
  ket: t(
    "Bisa jadi tank yang menyembuhkan satu tim, atau DPS yang membakar musuh dengan api suci. Salah satu class paling kuat untuk solo. Digabung dari empat utas Paladin di Discord resminya, termasuk obrolan sesudah Christmas Update.",
    "It can be a tank that heals the whole team, or a damage dealer that burns enemies with holy fire. One of the strongest solo classes. Combined from four Paladin threads on the official Discord, including the talk after the Christmas Update.",
  ),
  baris: [
    {
      nama: t("Tank atau DPS", "Tank or DPS"),
      id: "Sendirian atau berdua: DPS. Di party penuh tanpa tank: tank. Di party yang sudah punya Priest, DPS masih nyaman sampai sekitar Dread 30.",
      en: "Alone or as a duo: DPS. In a full party without a tank: tank. In a party that already has a Priest, DPS is still comfortable until about Dread 30.",
    },
    {
      nama: t("Membuka class ini", "Unlocking the class"),
      id: "Salah satu syaratnya 10 kill dengan Condemn. Kamu tidak harus memukul terakhir: kill tetap dihitung selama rantai Condemn masih ada di musuh waktu dia mati.",
      en: "One of the steps asks for 10 Condemn kills. You don't need the last hit: a kill counts as long as the Condemn chains are still on the enemy when it dies.",
    },
    {
      nama: t("Cara kerjanya: dua stance", "How it works: two stances"),
      id: "Paladin berpindah antara Zeal dan Aegis. Caranya, klik pedang kecil di antara bar HP dan mana, dan itu cuma bisa waktu pedangnya menyala. Ini pertanyaan paling sering dari pemain baru.",
      en: "Paladin moves between Zeal and Aegis. To switch, click the small sword between the health and mana bars, which only works while it is lit. This is the question new players ask most.",
      butir: {
        id: [
          "Zeal untuk menyerang: skill holy-mu memasang Holy Flame, dan skill penutup meledakkannya.",
          "Aegis untuk bertahan: musuh lebih sering mengincarmu, damage yang kamu terima turun, dan skill-mu menyembuhkan tim.",
          "Pindah ke Aegis langsung menyembuhkanmu 6% HP, ditambah 0,3% untuk setiap poin Faith.",
          "Teruslah berpindah, apa pun peranmu. Heal, ward, dan bonus damage keluar waktu kamu berpindah, bukan waktu diam di satu stance.",
        ],
        en: [
          "Zeal is for attacking: your holy skills put Holy Flame on enemies, and your finishers set it off.",
          "Aegis is for defending: enemies target you more often, you take less damage, and your skills heal the team.",
          "Switching to Aegis heals you at once for 6% of your health, plus 0.3% for each point of Faith.",
          "Keep switching, whatever your role. The heal, the ward and the damage bonus come from the switch, not from sitting in one stance.",
        ],
      },
      foto: [g("paladin-skill-bar", "Pedang di tengah atas adalah tombol pindah stance. Angka di bawah skill adalah biaya mananya", "The sword at the top centre switches your stance. The number under each skill is its mana cost", true)],
    },
    {
      nama: t("Guard untuk pindah stance", "Switching with Guard"),
      id: "Node di cabang Judgement membuat Guard ikut memindahkan stance, dan ini node pertama yang harus dikejar. Mulai dari Zeal lalu Guard, supaya kamu mendarat di Aegis, langsung sembuh, dan menahan serangan yang datang. Guard dan tombol pedang punya cooldown sendiri-sendiri, jadi kamu bisa berpindah dua kali berdekatan.",
      en: "A node in the Judgement branch makes Guard switch your stance too, and it is the first node to chase. Start in Zeal, then Guard, so you land in Aegis, heal at once and block what is coming. Guard and the sword button have separate cooldowns, so you can switch twice in a short time.",
    },
    {
      nama: "Consecrate",
      id: "Pemain baru sering menganggapnya lemah, padahal nanti sebagian besar heal-mu datang dari sini. Terbuka di level 6 dalam satu run.",
      en: "New players often call it weak, but later most of your healing comes from it. It opens at level 6 within a run.",
      butir: {
        id: [
          "Di Aegis tiap denyutnya menyembuhkan semua teman, di Zeal tiap denyutnya memasang Holy Flame ke semua musuh.",
          "Dengan node Blazing Sigil keduanya terjadi sekaligus, masing-masing 60%, di stance mana pun.",
          "Oath of the Sentinel menambah 2 turn, dan relic Sanctified Ground menambah 2 turn lagi.",
          "Pasang seawal mungkin di setiap fight. Heal-nya mengikuti HP maksimal dan Faith.",
        ],
        en: [
          "In Aegis each pulse heals every ally, in Zeal each pulse puts Holy Flame on every enemy.",
          "With the Blazing Sigil node both happen at once, at 60% each, in either stance.",
          "Oath of the Sentinel adds 2 turns, and the Sanctified Ground relic adds 2 more.",
          "Put it down as early as you can in every fight. Its healing follows max health and Faith.",
        ],
      },
      foto: [g("paladin-consecrate", "Tooltip Consecrate, 3 Desember", "Consecrate tooltip, 3 December"), g("paladin-sanctified-ground", "Relic Sanctified Ground", "The Sanctified Ground relic")],
    },
    {
      nama: t("Holy Flame dan cara meledakkannya", "Holy Flame and how to set it off"),
      id: "Sumber damage utama build DPS. Tumpuk dulu, lalu ledakkan.",
      en: "The main damage of the DPS build. Stack it, then set it off.",
      butir: {
        id: [
          "Pukulan pertama sesudah masuk Zeal memasang 2 Holy Flame tambahan. Boon menyebutnya charged hit.",
          "Satu Hallowed Cut yang charged bisa langsung memasang 6, kalau oath-mu sudah terbuka.",
          "Smiting Blow (15 mana) meledakkan semua stack: 3 holy damage per stack, dan 50% lebih kalau stack-nya penuh.",
          "Final Judgement di Zeal menambah 5 stack lalu langsung meledakkannya. Di Aegis, skill yang sama menyembuhkan tim.",
          "Ledakkan waktu stack-nya penuh atau hampir habis waktunya. Kebanyakan pemain bermain di sekitar 8 stack.",
        ],
        en: [
          "Your first hit after entering Zeal adds 2 extra Holy Flame. Boons call this the charged hit.",
          "One charged Hallowed Cut can place 6 at once, once your oaths are open.",
          "Smiting Blow (15 mana) sets off all stacks: 3 holy damage per stack, and 50% more at full stacks.",
          "Final Judgement in Zeal adds 5 stacks and sets them off at once. In Aegis the same skill heals the team.",
          "Set it off when the stacks are full or about to run out. Most players work with about 8 stacks.",
        ],
      },
      foto: [g("paladin-smiting-blow", "Smiting Blow, 22 Desember", "Smiting Blow, 22 December", true)],
    },
    {
      nama: t("Urutan skill tree", "Skill tree order"),
      id: "Tiga tujuan pertama sama untuk tank dan DPS, dan kelihatan semua di gambar pertama:",
      en: "The first three goals are the same for tank and DPS, and all of them show in the first picture:",
      langkah: {
        id: [
          "Atas (Judgement): node yang memindahkan stance waktu Guard.",
          "Kiri atas (Sigil): Blazing Sigil.",
          "Kanan atas (Vow): Shieldbearer. Kalau ada teman yang HP-nya di bawah 40%, dia disembuhkan dan kamu pindah ke Aegis.",
          "DPS: cabang Fervor di kiri, supaya Smiting Blow dan Rebuke gratis di turn kamu berpindah stance. Tank: Steelward di kanan dan Wayfarer di bawah.",
          "Keystone belakangan: Holy Wrath untuk DPS, Living Shield untuk tank. Seorang pemain menundanya sampai Dread 40.",
        ],
        en: [
          "Top (Judgement): the node that switches your stance when you Guard.",
          "Upper left (Sigil): Blazing Sigil.",
          "Upper right (Vow): Shieldbearer. When an ally drops below 40% health, it heals them and turns you to Aegis.",
          "DPS: the Fervor branch on the left, so Smiting Blow and Rebuke are free on the turn you switch stance. Tank: Steelward on the right and Wayfarer at the bottom.",
          "Keystone later: Holy Wrath for DPS, Living Shield for tanks. One player waits until Dread 40.",
        ],
      },
      foto: [
        g("paladin-tree-start", "Tree awal dengan tiga tujuan pertama sudah diambil", "An early tree with the first three goals taken", true),
        g("paladin-blazing-sigil", "Letak Blazing Sigil di cabang Sigil", "Where Blazing Sigil sits in the Sigil branch", true),
        g("paladin-second-verdict", "Second Verdict, node penting untuk DPS", "Second Verdict, a key DPS node"),
      ],
    },
    {
      nama: t("Skill tree jadi dan oath", "Finished trees and oaths"),
      id: "Oath tiap Dread Seal, dari I sampai IX. Yang DPS dari 22 Desember, sesudah update. Yang tank dari 9 Desember, karena belum ada pemain yang membagikan versi barunya.",
      en: "The oath for each Dread Seal, from I to IX. The DPS one is from 22 December, after the update. The tank one is from 9 December, because no player has shared a newer version yet.",
      butir: {
        id: [
          "DPS: Might, Hearth Oath, Righteous Arc, Ruin, Sentinel, Sunfall, Lance, Torch, Dawnblade.",
          "Tank: Vigor, Hearth Oath, Righteous Arc, Iron, Sentinel, Dawnguard, Keep, Refuge, Long Watch.",
          "Kalau mau lebih cepat membantu tim, ganti Righteous Arc dengan Hallowed Rebuke.",
          "Tree DPS yang sudah jadi ini tidak memakai node Guard dan Shieldbearer lagi. Pemainnya berpindah stance lewat tombol pedang saja.",
          "Untuk DPS, Dawnblade di Dread 60 yang paling terasa: setengah Holy Flame tetap tinggal sesudah diledakkan.",
        ],
        en: [
          "DPS: Might, Hearth Oath, Righteous Arc, Ruin, Sentinel, Sunfall, Lance, Torch, Dawnblade.",
          "Tank: Vigor, Hearth Oath, Righteous Arc, Iron, Sentinel, Dawnguard, Keep, Refuge, Long Watch.",
          "To help the team earlier, swap Righteous Arc for Hallowed Rebuke.",
          "This finished DPS tree no longer takes the Guard node or Shieldbearer. Its player switches stance with the sword button alone.",
          "For DPS, Dawnblade at Dread 60 matters most: half of the Holy Flame stays after you set it off.",
        ],
      },
      foto: [
        g("paladin-tree-dps", "Skill tree DPS solo dengan 9 oath, 22 Desember", "Solo DPS tree with all 9 oaths, 22 December", true),
        g("paladin-tree-tank", "Skill tree tank, 9 Desember. Angka Hearth Oath sekarang 30%", "Tank tree, 9 December. Hearth Oath is now 30%", true),
      ],
    },
    { nama: t("Ras", "Race"), id: "Semua ras bisa dipakai. Kitsune (Tenko) paling sering dipilih karena menyembuhkan dan membersihkan efek buruk. Sesudahnya Runemend, lalu Cerythian (Gemstag). Hellsworn untuk damage besar di party. Kalau tidak mau menghabiskan roll, Stoneborn menerima 10% damage lebih sedikit.", en: "Any race works. Kitsune (Tenko) is picked most, because it heals and clears harmful effects. After that Runemend, then Cerythian (Gemstag). Hellsworn for big damage in a party. If you don't want to spend rolls, Stoneborn takes 10% less damage." },
    {
      nama: t("Stat", "Stats"),
      id: "Heal Paladin berupa persentase HP yang naik bersama Faith, jadi DPS pun butuh 10 Faith.",
      en: "Paladin heals are a percentage of health that grows with Faith, so even DPS wants 10 Faith.",
      butir: {
        id: [
          "Tank paling sederhana: 10 Faith dulu, sisanya Con.",
          "Tank untuk menyembuhkan tim: 10 Faith, lalu 2 Con untuk setiap 1 Faith, sampai sekitar 30 Con.",
          "DPS solo yang tahan: 10 Str, 10 Faith, sisanya Con.",
          "DPS solo yang lebih keras: sekitar 18 Faith, 20 Con, 25 Str. Ini dipakai untuk menamatkan Dread 60 sendirian sesudah update.",
          "Dread rendah: 10-15 Con, 5-10 Faith, sisanya Str.",
          "Usahakan punya minimal 130 HP. Di bawah itu, satu turn musuh bisa langsung menghabisimu.",
        ],
        en: [
          "Simplest tank: 10 Faith first, the rest into Con.",
          "Tank who heals the team: 10 Faith, then 2 Con for every 1 Faith, to about 30 Con.",
          "Sturdy solo DPS: 10 Str, 10 Faith, the rest into Con.",
          "Harder-hitting solo DPS: about 18 Faith, 20 Con and 25 Str. This was used to clear Dread 60 alone after the update.",
          "Low Dread: 10 to 15 Con, 5 to 10 Faith, the rest into Str.",
          "Try to have at least 130 health. Below that, a single enemy turn can finish you.",
        ],
      },
    },
    {
      nama: t("Urutan skill tank", "Tank skill order"),
      id: "Kalau mana cukup atau kamu punya Encore, Consecrate boleh paling dulu.",
      en: "With enough mana, or with Encore, Consecrate can go first.",
      langkah: {
        id: ["Berada di Zeal, lalu Guard supaya pindah ke Aegis.", "Consecrate.", "Oath of Arms ke teman. Klik fotonya di kiri atas layar, bukan karakternya.", "Ulangi. Ganti Oath of Arms dengan Rebuke waktu boss mau memukul keras."],
        en: ["Be in Zeal, then Guard so you land in Aegis.", "Consecrate.", "Oath of Arms on allies. Click their portraits at the top left, not the characters.", "Repeat. Use Rebuke instead of Oath of Arms when a boss is about to hit hard."],
      },
    },
    {
      nama: t("Urutan skill DPS", "DPS skill order"),
      id: "Urutan ini untuk sebelum kamu punya Final Judgement. Dengan node Twin Edge, perpindahan stance kedua membuat Smiting Blow memukul dua kali.",
      en: "This order is for before you have Final Judgement. With the Twin Edge node, the second stance switch makes Smiting Blow strike twice.",
      langkah: {
        id: ["Masuk Zeal.", "Hallowed Cut.", "Rebuke.", "Guard, sehingga pindah ke Aegis.", "Kembali ke Zeal.", "Smiting Blow, lalu ulangi."],
        en: ["Enter Zeal.", "Hallowed Cut.", "Rebuke.", "Guard, which turns you to Aegis.", "Back to Zeal.", "Smiting Blow, then repeat."],
      },
      butir: {
        id: [
          "Versi pendek: Zeal, Smiting Blow, Guard, Zeal, Smiting Blow. Seorang pemain menamatkan Dread 60 solo begini tanpa potion.",
          "Boss: kumpulkan 8 stack, Final Judgement, lalu Smiting Blow. Node Second Verdict membuat Smiting Blow itu 50% lebih keras.",
          "Sesudah satu turn damage besar, pakai turn berikutnya untuk menyembuhkan diri.",
        ],
        en: [
          "Short version: Zeal, Smiting Blow, Guard, Zeal, Smiting Blow. One player cleared Dread 60 solo this way without a potion.",
          "Bosses: build 8 stacks, Final Judgement, then Smiting Blow. The Second Verdict node makes that Smiting Blow 50% stronger.",
          "After a turn of big damage, use the next one to heal.",
        ],
      },
    },
    {
      nama: t("Boon untuk semua Paladin", "Boons for every Paladin"),
      id: "Font of Life bukan lagi pilihan utama sejak Christmas Update, karena sekarang cuma mengalirkan 30% heal yang berlebih ke teman. Kalau main sendiri, efeknya tidak ada.",
      en: "Font of Life is no longer the top pick since the Christmas Update, because it now only passes 30% of overhealing to an ally. When you play alone, it does nothing.",
      butir: {
        id: [
          "Legendary: Encore untuk mana dan Consecrate di turn 1, Paragon untuk pindah ke Zeal tanpa cooldown, Avatar of Judgement supaya Final Judgement memberi damage dan heal sekaligus.",
          "Rare: Lingering Care, Radiant Ward, Brimming, dan Purifying Touch. Bersama Consecrate, semuanya aktif setiap turn.",
          "Common: Thickened Skin tiga kali, lalu Swift Mending.",
          "Purifying Touch lebih baik dari Cleansing Fire, yang peluangnya cuma 25%.",
        ],
        en: [
          "Legendary: Encore for mana and a turn 1 Consecrate, Paragon to enter Zeal without a cooldown, Avatar of Judgement so Final Judgement deals damage and heals at once.",
          "Rare: Lingering Care, Radiant Ward, Brimming and Purifying Touch. With Consecrate running, all of them work every turn.",
          "Common: Thickened Skin three times, then Swift Mending.",
          "Purifying Touch beats Cleansing Fire, which only has a 25% chance.",
        ],
      },
      foto: [
        g("paladin-boons-legendary", "Avatar of Judgement dan Paragon", "Avatar of Judgement and Paragon"),
        g("paladin-lingering-care", "Lingering Care", "Lingering Care"),
        g("paladin-brimming", "Brimming", "Brimming"),
        g("paladin-boon-choice", "Zealous Strikes, Radiant Ward, dan Swift Mending", "Zealous Strikes, Radiant Ward and Swift Mending", true),
      ],
    },
    {
      nama: t("Boon khusus tank dan DPS", "Boons for tanks and for DPS"),
      id: "Sesudah boon umum di atas, tambah sesuai peranmu:",
      en: "After the shared boons above, add these for your role:",
      butir: {
        id: [
          "Tank: Sanctified Ground, Iron Vow (Rebuke mengurangi damage musuh 30%, bukan 20%), Spreading Light, Rootlight Crown.",
          "DPS: Righteous Fury seawal mungkin, lalu Opportunist, Consecrated Steel, Drain Touch, Searing Light, Relentless.",
        ],
        en: [
          "Tank: Sanctified Ground, Iron Vow (Rebuke cuts enemy damage by 30% instead of 20%), Spreading Light, Rootlight Crown.",
          "DPS: Righteous Fury as early as possible, then Opportunist, Consecrated Steel, Drain Touch, Searing Light, Relentless.",
        ],
      },
      foto: [g("paladin-boons-rare", "Iron Vow dan Spreading Light", "Iron Vow and Spreading Light"), g("paladin-righteous-fury", "Righteous Fury, 22 Desember", "Righteous Fury, 22 December")],
    },
    {
      nama: "Gear",
      id: "Buat armor, helm, dan anting Iron Stud begitu bahannya ada, lalu reroll ke HP. Pemain yang merasa Paladin lemah biasanya melewatkan ini.",
      en: "Craft armor, a helmet and Iron Stud earrings as soon as you have the materials, then reroll for health. Players who find Paladin weak have usually skipped this.",
      butir: {
        id: [
          "Hutan: set Dawnwarden untuk tank, Zealot untuk DPS. Senjatanya dari Goblin Fort.",
          "Hollow: set Sunken untuk tank. Di Aegis, armor-nya memotong 8% damage. Untuk DPS, General Paladin Guide memilih set Lamplit, tapi sebagian pemain DPS juga memakai Sunken. Senjatanya Dawnheart.",
          "Kalung: Deepvein Pendant untuk HP, atau Hollowheart Charm kalau butuh lifesteal.",
          "Belt: Wardstone Talisman untuk tank, Plunderer's Purse atau Orehide Girdle untuk DPS.",
          "Cincin DPS: Emerald Ring. Sepatu: Delver's Treads. Punggung: Velvet Mantle kalau ketemu, kalau tidak jubah Thornhide.",
          "Dread Relic: dulu Vow Ring, tapi Christmas Update memotongnya jadi separuh. Belum ada penggantinya yang disepakati.",
        ],
        en: [
          "Forest: the Dawnwarden set for tanks, Zealot for DPS. The weapon comes from the Goblin Fort.",
          "Hollow: the Sunken set for tanks. In Aegis its armor cuts damage by 8%. For DPS, the General Paladin Guide picks the Lamplit set, though some DPS players wear Sunken too. The weapon is Dawnheart.",
          "Necklace: Deepvein Pendant for health, or Hollowheart Charm if you need lifesteal.",
          "Belt: Wardstone Talisman for tanks, Plunderer's Purse or Orehide Girdle for DPS.",
          "DPS rings: Emerald Ring. Boots: Delver's Treads. Back: Velvet Mantle if you find one, otherwise the Thornhide cape.",
          "Dread Relic: it used to be Vow Ring, but the Christmas Update cut it in half. Players have not agreed on a replacement.",
        ],
      },
      foto: [g("sunken-aegis-plate", "Sunken Aegis Plate yang sudah ditingkatkan penuh", "A fully upgraded Sunken Aegis Plate"), g("deepvein-pendant", "Deepvein Pendant yang sudah ditingkatkan penuh", "A fully upgraded Deepvein Pendant")],
    },
    {
      nama: "Heirloom",
      id: "Pilihan aman: Twin-Sun Medallion (350 Rune). Tidak wajib, jadi beli Shrine of Oaths dan Deck of Fortune dulu.",
      en: "The safe pick: Twin-Sun Medallion (350 Runes). It isn't required, so buy the Shrine of Oaths and Deck of Fortune first.",
      butir: {
        id: [
          "Twin-Sun Medallion: tombol pindah stance siap 1 turn lebih cepat, tapi tiap pindah memakai 5 mana. Node yang memberi mana waktu berpindah menutup biaya itu.",
          "Warden's Tabard (600 Rune): pindah ke Aegis membuat teman yang memegang Oath of Arms jadi Steeled.",
          "Sunforged Pommel (level 25): Final Judgement di Zeal ikut mengenai semua musuh yang terbakar setengah damage. Sejak update banyak pemain menganggapnya lemah.",
        ],
        en: [
          "Twin-Sun Medallion: the stance button is ready 1 turn sooner, but each switch costs 5 mana. The node that gives mana on a switch covers that.",
          "Warden's Tabard (600 Runes): turning to Aegis makes allies under your Oath of Arms Steeled.",
          "Sunforged Pommel (level 25): Final Judgement in Zeal also hits every burning enemy for half damage. Since the update many players call it weak.",
        ],
      },
      foto: [g("paladin-heirlooms", "Tiga heirloom Paladin", "The three Paladin heirlooms", true)],
    },
    {
      nama: "Solo",
      id: "Sesudah update, pemain membagikan bukti tamat solo di Dread 60 dan Dread 70. Dread 84 pernah ditamatkan sehari sebelum update.",
      en: "After the update, players posted solo clears at Dread 60 and Dread 70. Dread 84 was cleared the day before the update.",
      butir: {
        id: [
          "Sebelum level 6 main hati-hati dan sering Guard. Sesudah itu, Consecrate dengan Blazing Sigil jadi sumber heal utamamu.",
          "Dulu Font of Life membuat heal solo hampir selalu cukup. Sejak update boon itu tidak berguna waktu sendirian, jadi cari juga lifesteal.",
          "Deck of Fortune dulu, supaya boon yang kamu butuhkan lebih sering muncul.",
          "Mandek di Dread 20-25 itu wajar, dan biasanya karena camp belum ditingkatkan: Trophy Rack, Shrine of Oaths, Deck of Fortune, lalu Whetstone dan Lectern.",
          "Hindari vow yang membuat musuh mencuri buff atau potion. Deeper Woods dan No Respite juga buruk untuk Paladin.",
        ],
        en: [
          "Before level 6, play carefully and Guard often. After that, Consecrate with Blazing Sigil is your main source of healing.",
          "Font of Life used to make solo healing almost always enough. Since the update that boon does nothing when you are alone, so look for lifesteal too.",
          "Deck of Fortune first, so the boons you need show up more often.",
          "Getting stuck at Dread 20 to 25 is normal, and usually means your camp needs upgrades: Trophy Rack, Shrine of Oaths, Deck of Fortune, then Whetstone and Lectern.",
          "Avoid vows that let enemies steal buffs or potions. Deeper Woods and No Respite are bad for Paladin too.",
        ],
      },
    },
    {
      nama: "Party",
      id: "Tugas tank adalah menahan perhatian musuh.",
      en: "A tank's job is to hold the enemy's attention.",
      butir: {
        id: [
          "Taunt itu peluang, bukan jaminan. Teman tetap bisa kena, jadi mereka juga butuh HP.",
          "Sebelum update, satu Paladin cukup untuk menjaga party berempat sampai sekitar Dread 70-80. Sekarang bawa Priest lebih awal: tamat tanpa Priest yang dilaporkan sesudah update baru Dread 60, bertiga.",
          "Pasangan yang bagus: Priest, Wizard, atau Stormslinger.",
          "Shieldbearer cuma menolong teman yang masih hidup di bawah 40% HP, bukan yang mati dalam satu pukulan.",
        ],
        en: [
          "Taunt is a chance, not a promise. Allies can still get hit, so they need health too.",
          "Before the update, one Paladin could keep a party of four alive to about Dread 70 to 80. Now bring a Priest sooner: the only clear without one reported since the update is Dread 60, as a trio.",
          "Good partners: Priest, Wizard or Stormslinger.",
          "Shieldbearer only saves an ally who is still alive below 40% health, not one who dies in a single hit.",
        ],
      },
    },
    {
      nama: t("Musuh yang merepotkan", "Enemies that cause trouble"),
      id: "Yang paling sering dibahas:",
      en: "The ones that come up most:",
      butir: {
        id: [
          "Brute, goblin crossbow, dan goblin pot bisa membunuh DPS baru dalam satu pukulan. Bunuh satu di turn pertama.",
          "Goblin King: serang rajanya, bukan goblin kecilnya.",
          "Magister Vael mencuri ward. Tank yang mengandalkan ward bisa mandek, jadi bawa damage dealer. Holy Flame tetap menembus ward, tapi mulai sekitar Dread 50 ward musuh bisa menghapus stack-nya.",
          "Boss membuang efek buruk setiap seperempat HP, jadi ledakkan Holy Flame sebelum itu.",
          "Hindari musuh dengan Blighted, Taxing, dan Tithing sekaligus. Heal-mu malah menghidupi mereka.",
        ],
        en: [
          "Brutes, crossbow goblins and pot goblins can kill a new DPS Paladin in one hit. Kill one of them on the first turn.",
          "Goblin King: hit the king, not the small goblins.",
          "Magister Vael steals ward. A tank who relies on ward can get stuck, so bring a damage dealer. Holy Flame still goes through ward, but from about Dread 50 enemy wards can clear the stacks.",
          "Bosses clear harmful effects at every quarter of their health, so set off Holy Flame before that.",
          "Avoid enemies with Blighted, Taxing and Tithing together. Your heals end up feeding them.",
        ],
      },
    },
    {
      nama: t("Kesalahan umum", "Common mistakes"),
      id: "Kenapa Paladin baru sering mati:",
      en: "Why new Paladins keep dying:",
      butir: {
        id: ["Diam di satu stance.", "Belum mengambil node Guard di cabang Judgement.", "Con terlalu sedikit.", "Menilai class ini sebelum skill tree-nya terbuka. Banyak yang berubah pikiran sesudah beberapa jam.", "Mengikuti tree dari panduan November, yang belum punya Blazing Sigil."],
        en: ["Sitting in one stance.", "Not having the Guard node in the Judgement branch yet.", "Too little Con.", "Judging the class before its skill tree is open. Many change their mind after a few hours.", "Following the tree from the November guide, which lacks Blazing Sigil."],
      },
    },
    {
      nama: t("Yang masih diperdebatkan", "Still being debated"),
      id: "Belum ada jawaban pasti untuk ini:",
      en: "There is no settled answer to these yet:",
      butir: {
        id: [
          "Apakah pukulan kedua Smiting Blow ikut meledakkan Holy Flame. Sebagian besar pemain cuma melihat satu ledakan, dan obrolannya mendahului perbaikan 22 Desember.",
          "Sunfall atau Dawnguard untuk oath VI.",
          "10 Dex untuk crit dan dodge. Sebagian bilang lebih baik Faith atau Str.",
          "Legendary terbaik untuk tank sekarang, sesudah Font of Life diubah.",
        ],
        en: [
          "Whether the second hit of Smiting Blow also sets off Holy Flame. Most players only see one detonation, and the talk predates the fix of 22 December.",
          "Sunfall or Dawnguard for oath VI.",
          "10 Dex for crit and dodge. Some say Faith or Str is better.",
          "The best Legendary for a tank, now that Font of Life has changed.",
        ],
      },
    },
    {
      nama: t("Sejak Christmas Update", "Since the Christmas Update"),
      id: "DPS lebih kuat, tank lebih lemah:",
      en: "DPS got stronger, tanks got weaker:",
      butir: {
        id: [
          "Hearth Oath 50% → 30%.",
          "Oath of the Dawnblade: setengah stack Holy Flame tetap tinggal waktu diledakkan.",
          "Twin Edge: Smiting Blow memukul dua kali, masing-masing 75%, di turn kamu berpindah stance.",
          "Sunfall: setiap pukulan ketiga di Zeal memanggil sunbeam sebesar 40% dari pukulan itu.",
          "Twinroot Ring tidak lagi membagi heal, jadi saran memakai dua Twinroot Ring sudah usang.",
          "Oath of the Sun dan Rampart di Shrine of Oaths ikut dipotong.",
        ],
        en: [
          "Hearth Oath 50% → 30%.",
          "Oath of the Dawnblade: half of Holy Flame's stacks stay when you detonate it.",
          "Twin Edge: Smiting Blow strikes twice, for 75% each, on a turn you switch stance.",
          "Sunfall: every third hit in Zeal calls a sunbeam for 40% of the hit.",
          "Twinroot Ring no longer shares healing, so the advice to wear two of them is out of date.",
          "The Sun and Rampart oaths at the Shrine of Oaths were cut as well.",
        ],
      },
    },
  ],
};
