// Build Stormslinger dan Mistwalker untuk halaman panduan Grimwilds. Bahan: utas #builds "phys dps stormslinger
// build" (ire7687), "the health stormslinger build", BootTheSnoot (Desember); "Aurafarming Mistwalker" dan Google
// Doc-nya (kzuda), "solo mistwalker" (SlumpedGod). Teks efek dari tooltip di screenshot pemain.
import { g, t } from "./grimwilds-gambar.mjs";

export const stormslinger = {
  judul: t("Build Stormslinger", "Stormslinger build"),
  ket: t(
    "Subclass Ranger dengan pistol, yang mengejar banyak giliran dalam satu ronde. Dari panduan ire7687 (physical) dan utas build health, ditambah panduan BootTheSnoot. Urutan skill dan boon di bawah sudah versi sesudah Christmas Update.",
    "The Ranger subclass with pistols, which aims for several turns each round. From ire7687's guide (physical) and the health build thread, plus BootTheSnoot's guide. The skill order and boons below are the versions from after the Christmas Update.",
  ),
  baris: [
    { nama: t("Cara kerjanya", "How it works"), id: "Tembakan memakai peluru, dan reload memperkuat skill sesudahnya. Kuncinya adalah Discharge: tiap stack membuat skill-mu lebih keras. Fan the Hammer adalah sumber damage utama, Arc Round yang kedua. Kuat untuk solo dan duo. Di party penuh terasa lebih lemah, karena musuh sering mati sebelum counter-mu keluar.", en: "Your shots use rounds, and reloading strengthens the next skill. The key is Discharge: each stack makes your skills hit harder. Fan the Hammer is your main damage, Arc Round the second. It is strong solo and in a duo. In a full party it feels weaker, because enemies often die before your counter goes off." },
    {
      nama: t("Cara menjaga Discharge", "How to keep your Discharge"),
      id: "Bagian yang paling sering ditanyakan di utasnya.",
      en: "The question that comes up most in the thread.",
      butir: {
        id: [
          "Bertambah kalau kamu memakai skill yang belum dipakai di isi peluru ini.",
          "Hilang kalau kamu mengulang skill yang sama sebelum reload, memakai Guard, Focus, atau potion.",
          "Hilang juga kalau Live Wire tidak sempat membalas serangan. Jadi jangan pakai Live Wire kalau giliran berikutnya masih punyamu.",
          "Teman bisa membuatmu kehilangan stack, kalau mereka membunuh musuh yang seharusnya menyerangmu.",
        ],
        en: [
          "You gain it by using a skill you haven't used yet with this load of rounds.",
          "You lose it by repeating the same skill before a reload, or by using Guard, Focus or a potion.",
          "You also lose it when Live Wire doesn't get to counter an attack. So don't use Live Wire when the next turn is still yours.",
          "Teammates can cost you stacks by killing the enemy that was about to attack you.",
        ],
      },
    },
    {
      nama: t("Skill penting", "Key skills"),
      id: "Arc Round jadi jauh lebih kuat di Christmas Update: 12 magic damage dengan 15 mana, melompat ke musuh lain sebesar 75%, dan +15% per Discharge. Thunderclap cuma dipakai kalau kamu perlu memundurkan giliran musuh, karena damage-nya kecil. Twin Shot hanya pengisi di level awal.",
      en: "Arc Round got much stronger in the Christmas Update: 12 magic damage for 15 mana, arcing to another enemy for 75%, and +15% per Discharge. Only use Thunderclap when you need to push enemies back in the turn order, because its damage is low. Twin Shot is just a filler for early levels.",
      foto: [
        g("stormslinger-arc-round", "Tooltip Arc Round sesudah Christmas Update", "Arc Round tooltip after the Christmas Update"),
        g("stormslinger-thunderclap", "Tooltip Thunderclap", "Thunderclap tooltip"),
      ],
    },
    {
      nama: t("Pilih build", "Pick a build"),
      id: "Tiga versi yang dipakai di utasnya:",
      en: "Three versions used in the threads:",
      butir: {
        id: [
          "Physical: batas damage-nya paling tinggi, tapi baru enak sesudah skill tree-nya penuh.",
          "Hybrid (Str dan Int, tanpa keystone): paling enak waktu naik level, karena Arc Round lebih terasa.",
          "Health: Str semua, HP dari gear dan boon, lalu bertahan lewat lifesteal. Dipakai penulisnya untuk run yang lebih aman.",
        ],
        en: [
          "Physical: the highest damage ceiling, but only comfortable once the skill tree is full.",
          "Hybrid (Str and Int, no keystone): the easiest while levelling, because Arc Round does more.",
          "Health: all Str, with health from gear and boons, staying alive through lifesteal. Its author uses it for safer runs.",
        ],
      },
    },
    {
      nama: t("Urutan skill tree", "Skill tree order"),
      id: "Nomor di gambar pertama adalah urutan node build health. Mulai dari cabang Hammer di kiri (1 sampai 7), lalu Grounded di kanan atas (8 sampai 13), lalu Cylinder di kiri atas. Keystone Cold Iron paling akhir: physical naik tapi magic turun, jadi Arc Round ikut melemah.",
      en: "The numbers in the first picture are the node order for the health build. Start with the Hammer branch on the left (1 to 7), then Grounded at the top right (8 to 13), then Cylinder at the top left. The Cold Iron keystone comes last: physical goes up but magic goes down, so Arc Round gets weaker too.",
      foto: [
        g("stormslinger-tree-order", "Urutan node 1 sampai 18, ditulis tangan oleh pemain", "Node order 1 to 18, written by hand by a player", true),
        g("stormslinger-tree", "Skill tree penuh dengan 9 oath terisi", "The full skill tree with all 9 oaths sworn", true),
      ],
    },
    { nama: t("Ras", "Race"), id: "Hellsworn untuk damage, Kitsune untuk solo dan build health. Saran lama Cinderscale Wyrmkin sudah tidak berlaku, karena Wyrmkin dirombak di Christmas Update.", en: "Hellsworn for damage, Kitsune for solo and the health build. The old advice to use Cinderscale Wyrmkin no longer holds, because Wyrmkin was reworked in the Christmas Update." },
    {
      nama: t("Stat", "Stats"),
      id: "Rasionya dua Str untuk setiap satu Con, bukan sebaliknya.",
      en: "The ratio is two Str for every one Con, not the other way round.",
      butir: {
        id: [
          "Physical: 10 Dex, lalu 2 Str untuk setiap 1 Con sampai 10-20 Con, sisanya Str. Untuk solo, kejar 20-25 Con.",
          "Health: sekitar 10 Con, sisanya Str. Kalau solo, 15 Con.",
          "HP yang dikejar: 150-170 sebelum Hollow, dan di atas 200 untuk Undercoil.",
        ],
        en: [
          "Physical: 10 Dex, then 2 Str for every 1 Con until 10 to 20 Con, the rest into Str. For solo, aim for 20 to 25 Con.",
          "Health: about 10 Con, the rest into Str. For solo, 15 Con.",
          "Health to aim for: 150 to 170 before the Hollow, and above 200 for Undercoil.",
        ],
      },
    },
    {
      nama: t("Urutan skill", "Skill order"),
      id: "Sebelum level 8, waktu Fan the Hammer belum terbuka: Live Wire lalu Arc Round. Sesudahnya:",
      en: "Before level 8, while Fan the Hammer is still locked: Live Wire, then Arc Round. After that:",
      langkah: {
        id: ["Fan the Hammer.", "Arc Round.", "Ulangi. Selipkan Live Wire kalau giliran berikutnya milik musuh.", "Stormbringer kalau kamu perlu maju giliran. Tidak wajib, dan jarang perlu dipakai ulang."],
        en: ["Fan the Hammer.", "Arc Round.", "Repeat. Slip in Live Wire when the next turn belongs to an enemy.", "Stormbringer when you need to move up in the turn order. It is optional, and you rarely need to recast it."],
      },
    },
    {
      nama: t("Boon", "Boons"),
      id: "Beli Twin Fates dan Taproot lebih dulu di toko Rune.",
      en: "Buy Twin Fates and Taproot first in the Rune shop.",
      butir: {
        id: [
          "Legendary: Twin Fates seawal mungkin, lalu Endless Volley. Encore kalau muncul.",
          "Relic: Bottomless Cylinder (+2 peluru). Butuh Stormslinger level 25 dan cuma muncul di Hollow.",
          "Rare: Sweeping Blow, Drain Touch, Bounty Hunter, Opportunist, Fracture. Piercing Strike untuk memecah ward boss.",
          "Common: Hot Barrels, Warmed Up, Thickened Skin, Catch Your Breath, Sawtooth.",
          "Yang dibakar: Scavenger dan boon Twin Shot.",
        ],
        en: [
          "Legendary: Twin Fates as early as possible, then Endless Volley. Encore if it shows up.",
          "Relic: Bottomless Cylinder (+2 rounds). It needs Stormslinger level 25 and only appears in the Hollow.",
          "Rare: Sweeping Blow, Drain Touch, Bounty Hunter, Opportunist, Fracture. Piercing Strike to break boss wards.",
          "Common: Hot Barrels, Warmed Up, Thickened Skin, Catch Your Breath, Sawtooth.",
          "Burn these: Scavenger and the Twin Shot boons.",
        ],
      },
      foto: [
        g("mark-your-cards", "Layar Deck of Fortune: contoh kartu yang ditandai di build health", "The Deck of Fortune screen: example cards marked for the health build", true),
        g("stormslinger-bottomless-cylinder", "Relic Bottomless Cylinder", "The Bottomless Cylinder relic"),
      ],
    },
    {
      nama: "Oath",
      id: "Oath III Grounding Wire. Oath V: Oath of the Tempest untuk physical, Oath of the Gun untuk hybrid, dan penulis build health bilang dua-duanya boleh. Oath IX (Dread 60): Oath of the Iron Sights, +10% crit chance di 3 Discharge atau lebih. Di Shrine of Oaths, build health memakai Oath of the Reaper di hutan dan Oath of the Hollow Crown di Hollow atau kalau ada Priest.",
      en: "Oath III Grounding Wire. Oath V: Oath of the Tempest for physical, Oath of the Gun for hybrid, and the health build's author says either works. Oath IX (Dread 60): Oath of the Iron Sights, +10% crit chance at 3 or more Discharge. At the Shrine of Oaths, the health build takes Oath of the Reaper in the forest and Oath of the Hollow Crown in the Hollow or with a Priest.",
      foto: [
        g("stormslinger-oath-5", "Pilihan Oath V: Gun atau Tempest", "Oath V choices: Gun or Tempest"),
        g("stormslinger-oath-9", "Pilihan Oath IX: Iron Sights atau Storm King", "Oath IX choices: Iron Sights or Storm King"),
      ],
    },
    {
      nama: "Heirloom",
      id: "Pemainnya terbelah. Tin Weathervane (level 18) membuat musuh yang kamu dorong atau beri Shock menerima 10% damage lebih banyak dari semua orang. Hair-Trigger Spring (level 25) memberi skill pertama sesudah reload biaya setengah mana, dan membuat awal permainan lebih lancar.",
      en: "Players are split. Tin Weathervane (level 18) makes enemies you push back or Shock take 10% more damage from everyone. Hair-Trigger Spring (level 25) makes the first skill after a reload cost half its mana, and smooths out the early game.",
      foto: [g("stormslinger-heirlooms", "Tin Weathervane dan Hair-Trigger Spring sesudah Christmas Update", "Tin Weathervane and Hair-Trigger Spring after the Christmas Update", true)],
    },
    {
      nama: "Gear",
      id: "Senjata: Usurper's Flintlocks atau Mirejaw. Deepstorm Flintlocks kalau kamu memakai Tin Weathervane, karena sama-sama memanfaatkan Shock. Armor: set Courier untuk build health, Stormglass untuk physical. Lengkapi dengan Emerald Ring, anting Nightshade atau Veinglass, Hollowheart Charm atau Deepvein Pendant untuk lifesteal, dan Orehide Girdle.",
      en: "Weapon: Usurper's Flintlocks or Mirejaw. Deepstorm Flintlocks if you use Tin Weathervane, because both work with Shock. Armour: the Courier set for the health build, Stormglass for physical. Add Emerald Rings, Nightshade or Veinglass earrings, Hollowheart Charm or Deepvein Pendant for lifesteal, and the Orehide Girdle.",
      foto: [g("stormslinger-flintlocks", "Usurper's Flintlocks dan Deepstorm Flintlocks berdampingan", "Usurper's Flintlocks and Deepstorm Flintlocks side by side", true)],
    },
    { nama: "Party", id: "Priest untuk ward, Mistwalker untuk crit damage, atau Ranger. Twinroot Ring tidak perlu dikejar lagi, karena sejak Christmas Update tidak membagi penyembuhan ke teman.", en: "A Priest for wards, a Mistwalker for crit damage, or a Ranger. Twinroot Ring is no longer worth chasing, because since the Christmas Update it does not share healing with allies." },
    { nama: t("Kelemahan yang perlu diingat", "Weak spots to remember"), id: "Tidak ada skill yang bisa menarget musuh Shrouded, cuma counter Live Wire yang mengenainya. Musuh dengan Tithing mengambil 6 mana tiap turn, dan lintah menghabiskan lifesteal-mu, jadi hindari di awal. Waktu melawan boss pembuka class ini, putuskan langkahmu sebelum giliranmu tiba: menunggu sekitar 3 detik saja bisa membuatmu langsung mati.", en: "No skill can target Shrouded enemies, only the Live Wire counter hits them. Tithing enemies take 6 mana every turn, and leeches eat your lifesteal, so avoid both early on. When you fight the boss that unlocks this class, decide your move before your turn comes: waiting about 3 seconds can get you killed outright." },
    { nama: t("Sejak Christmas Update", "Since the Christmas Update"), id: "Hair-Trigger Spring sekarang memberi biaya setengah mana, bukan gratis, dan bonus Hair Trigger-nya 15% dari 25%. Catatan update menulis Arc Round dan Thunderclap membuatmu Charged, tapi menurut pemain efek itu dicabut sekitar satu jam kemudian, dan tooltip terbaru memang tidak menyebutnya.", en: "Hair-Trigger Spring now gives half mana cost instead of a free cast, with its Hair Trigger bonus at 15%, down from 25%. The update notes say Arc Round and Thunderclap make you Charged, but players say that was removed about an hour later, and the latest tooltips indeed don't mention it." },
  ],
};

export const mistwalker = {
  judul: t("Build Mistwalker", "Mistwalker build"),
  ket: t(
    "Subclass Rogue yang bertahan dengan dodge dan membalas dengan Riposte. Dari panduan kzuda dan jawabannya di utas sampai 26 Desember, ditambah catatan SlumpedGod yang farming Dread 80 solo. Bagian yang berubah sejak Oath of Blood dirombak sudah diperbarui.",
    "The Rogue subclass that survives by dodging and strikes back with Riposte. From kzuda's guide and answers in the thread until 26 December, plus notes from SlumpedGod, who farms Dread 80 solo. The parts that changed when Oath of Blood was reworked have been updated.",
  ),
  baris: [
    { nama: t("Cara kerjanya", "How it works"), id: "Dodge dan pukulan mengisi Mist, dan makin tebal Mist, makin kuat timmu: Haze di 25, Fog di 50, Thick Fog di 75, Whiteout di 100. Pukulan utamamu adalah Flicker ke musuh yang terkena Haunt, dengan boon Wisp Blade. Tanpa Wisp Blade class ini terasa lemah, jadi kejar boon itu dulu. Salah satu class solo terbaik.", en: "Dodges and hits build Mist, and thicker Mist strengthens your team: Haze at 25, Fog at 50, Thick Fog at 75, Whiteout at 100. Your main attack is Flicker on a Haunted enemy, with the Wisp Blade boon. Without Wisp Blade the class feels weak, so chase that boon first. It is one of the best solo classes." },
    {
      nama: t("Cara mendapat Wisp Blade", "How to get Wisp Blade"),
      id: "Wisp Blade membuat setiap tusukan Flicker ke musuh yang terkena Haunt ikut memicu tusukan wisp. Boon ini baru ditawarkan sesudah kamu punya dua boon lain:",
      en: "Wisp Blade makes every Flicker thrust on a Haunted enemy also set off the wisp's stab. It is only offered once you have two other boons:",
      langkah: {
        id: ["Cold Hands (Common), yang butuh skill Haunt (level 4).", "Thin Air (Rare), yang butuh skill Flicker.", "Rank 1 dari keduanya sudah cukup. Tandai di Deck of Fortune, lalu tandai Wisp Blade begitu keduanya kamu pegang."],
        en: ["Cold Hands (Common), which needs the Haunt skill (level 4).", "Thin Air (Rare), which needs the Flicker skill.", "Rank 1 of each is enough. Mark them at the Deck of Fortune, then mark Wisp Blade once you hold both."],
      },
    },
    {
      nama: t("Urutan skill tree", "Skill tree order"),
      id: "Sebelum level 16, ambil node Con dulu. Lalu kejar Fencer's Rhythm di tengah: Riposte tidak lagi mengakhiri giliranmu. Lingkaran merah di gambar kzuda wajib, yang ungu bagus kalau ada poin sisa. Cabang potion (Wayfarer) tidak perlu didahulukan, dan Flow sudah dilemahkan.",
      en: "Before level 16, take the Con nodes. Then go for Fencer's Rhythm in the middle: Riposte no longer ends your turn. The red circles in kzuda's picture are essential, the purple ones are nice if you have points left. The potion branch (Wayfarer) is not a priority, and Flow has been weakened.",
      foto: [
        g("mistwalker-tree-priority", "Skill tree dari panduan kzuda: merah wajib, ungu pelengkap", "Skill tree from kzuda's guide: red is essential, purple is extra", true),
        g("mistwalker-tree", "Skill tree lain di Dread 84, dengan daftar node di kanan", "Another skill tree at Dread 84, with the node list on the right", true),
      ],
    },
    { nama: t("Ras", "Race"), id: "Kitsune untuk bertahan, Hellsworn untuk damage. Kalau belum punya Mythic, Revenant bagus untuk solo karena bisa hidup lagi. kzuda dan SlumpedGod sama-sama bilang ras tidak terlalu berpengaruh di class ini, dan Human pun cukup.", en: "Kitsune to survive, Hellsworn for damage. If you have no Mythic race yet, Revenant is good for solo because it can revive. Both kzuda and SlumpedGod say race matters little on this class, and even Human is fine." },
    {
      nama: t("Stat", "Stats"),
      id: "Dua pembagian dari kzuda, tergantung rasmu:",
      en: "Two spreads from kzuda, depending on your race:",
      butir: {
        id: [
          "Kitsune (tank): 20 Con, 20 Str, sisanya Con.",
          "Hellsworn (DPS): 15 Con, 20 Str, lalu Con sampai 24, 29, atau 39, sisanya Str.",
          "Pemula: 20 Con, 15 Str, lalu Con lagi.",
          "Dex: 5-10 sudah cukup. Dodge dan crit chance mencapai batasnya dari Mist dan gear.",
        ],
        en: [
          "Kitsune (tank): 20 Con, 20 Str, the rest into Con.",
          "Hellsworn (DPS): 15 Con, 20 Str, then Con up to 24, 29 or 39, the rest into Str.",
          "Beginners: 20 Con, 15 Str, then Con again.",
          "Dex: 5 to 10 is enough. Dodge and crit chance reach their caps from Mist and gear.",
        ],
      },
    },
    {
      nama: t("Urutan skill", "Skill order"),
      id: "Di awal permainan cukup Riposte lalu Guard, supaya counter-mu selalu siap. Sesudah punya Wisp Blade:",
      en: "Early on, Riposte then Guard is enough, so your counter is always ready. Once you have Wisp Blade:",
      langkah: {
        id: ["Riposte, dan jaga supaya selalu aktif.", "Haunt ke target utama.", "Flicker ke musuh yang terkena Haunt.", "Enshroud untuk serangan besar boss, sekaligus menghapus semua debuff."],
        en: ["Riposte, and keep it up at all times.", "Haunt on the main target.", "Flicker on the Haunted enemy.", "Enshroud for the boss's big attacks, which also clears every debuff."],
      },
    },
    {
      nama: t("Boon", "Boons"),
      id: "Urutan kzuda sesudah Christmas Update.",
      en: "kzuda's order after the Christmas Update.",
      butir: {
        id: [
          "Common: Sharp Reply, Cold Hands, Thickened Skin. Di Hollow tambah Stillwater dan Stonehide.",
          "Rare: Wisp Blade, Thin Air, Drain Touch, Second Haunt, Sweeping Blow, Staggering Blow.",
          "Relic: Pale Watch, Wildgrowth, Echoing Thrust, Rootpulse, Drowned Bell.",
          "Legendary: Waltz of Blades begitu Wisp Blade sudah ada. Twin Fates kalau dapat di awal.",
          "Yang dibakar: Riposte Stance dan Dew Point.",
        ],
        en: [
          "Common: Sharp Reply, Cold Hands, Thickened Skin. In the Hollow, add Stillwater and Stonehide.",
          "Rare: Wisp Blade, Thin Air, Drain Touch, Second Haunt, Sweeping Blow, Staggering Blow.",
          "Relic: Pale Watch, Wildgrowth, Echoing Thrust, Rootpulse, Drowned Bell.",
          "Legendary: Waltz of Blades as soon as you have Wisp Blade. Twin Fates if you find it early.",
          "Burn these: Riposte Stance and Dew Point.",
        ],
      },
      foto: [
        g("mistwalker-boons-relic", "Relic Mistwalker, termasuk Wildgrowth, Echoing Thrust, dan Pale Watch", "Mistwalker relics, including Wildgrowth, Echoing Thrust and Pale Watch", true),
        g("mistwalker-boons-legendary", "Menandai Waltz of Blades di Deck of Fortune", "Marking Waltz of Blades at the Deck of Fortune", true),
      ],
    },
    {
      nama: t("Oath di skill tree", "Oaths in the skill tree"),
      id: "Pilihan kzuda di tiap segel:",
      en: "kzuda's pick at each seal:",
      butir: {
        id: [
          "Oath II: Oath of the Fog, mulai dengan 20 Mist. Duelist's Oath kalau butuh crit.",
          "Oath III: Lingering Haunt, Haunt bertahan 3 turn.",
          "Oath V: Oath of the Duel, 20% damage lebih ke musuh yang terkena Haunt.",
          "Oath VI: Fog of War, musuh memukul 10% lebih lemah di Thick Fog ke atas.",
          "Oath VIII: Oath of the Fogbound, cooldown Haunt 1 turn lebih singkat, atau Oath of the Rising Reply untuk Riposte.",
          "Oath IX: Oath of the Last Word cuma untuk pemakai Pale Requiem. Kalau bukan, Oath of the White Wall.",
        ],
        en: [
          "Oath II: Oath of the Fog, start with 20 Mist. Duelist's Oath if you need crit.",
          "Oath III: Lingering Haunt, Haunt lasts 3 turns.",
          "Oath V: Oath of the Duel, 20% more damage to Haunted enemies.",
          "Oath VI: Fog of War, enemies hit 10% weaker at Thick Fog or higher.",
          "Oath VIII: Oath of the Fogbound, Haunt's cooldown is 1 turn shorter, or Oath of the Rising Reply for Riposte.",
          "Oath IX: Oath of the Last Word is only for Pale Requiem users. Otherwise, Oath of the White Wall.",
        ],
      },
      foto: [
        g("mistwalker-oath-5", "Pilihan Oath V: Pall atau Duel", "Oath V choices: Pall or Duel"),
        g("mistwalker-oath-6", "Pilihan Oath VI: Fog of War atau Unseen Blade", "Oath VI choices: Fog of War or Unseen Blade"),
        g("mistwalker-oath-8", "Pilihan Oath VIII: Fogbound atau Rising Reply", "Oath VIII choices: Fogbound or Rising Reply"),
        g("mistwalker-oath-9", "Pilihan Oath IX: White Wall atau Last Word", "Oath IX choices: White Wall or Last Word"),
      ],
    },
    { nama: t("Oath di Shrine of Oaths", "Oaths at the Shrine of Oaths"), id: "Sejak Oath of Blood dirombak, urutan kzuda adalah Oath of the Torrent atau Hollow Crown, lalu Tithe, lalu Apothecary. Torrent paling pas untuk solo. Hollow Crown memberi damage paling besar tapi musuh terkuat ikut lebih ganas, jadi pakai kalau sudah yakin.", en: "Since Oath of Blood was reworked, kzuda's order is Oath of the Torrent or Hollow Crown, then Tithe, then Apothecary. Torrent suits solo best. Hollow Crown gives the most damage but also makes the strongest enemy hit harder, so take it once you feel confident." },
    {
      nama: "Heirloom",
      id: "Dua yang pertama tidak disarankan siapa pun. Cracked Fencing Mask (level 25) membuat counter Riposte selalu crit, tapi menghilangkan dodge dari Riposte. Bagus untuk awal permainan dan run cepat. Di late game banyak yang melepasnya lagi.",
      en: "Nobody recommends the first two. Cracked Fencing Mask (level 25) makes Riposte's counter always crit, but removes the dodge that Riposte gives. Good for the early game and fast runs. Many take it off again late in the game.",
      foto: [g("mistwalker-heirlooms", "Tiga heirloom Mistwalker", "The three Mistwalker heirlooms", true)],
    },
    {
      nama: "Gear",
      id: "Buat Iron Stud lebih dulu, lalu ganti bertahap:",
      en: "Craft an Iron Stud first, then upgrade step by step:",
      butir: {
        id: [
          "Senjata: scimitar Highwayman, Moonlit Rapier, lalu Thornseer (50% damage lebih ke musuh yang sedang bersiap menyerang).",
          "Kepala dan badan: set Duelist, lalu Silt-Duelist dan Mirewraith di Hollow. Alpha's Chest sekarang dianggap lebih baik dari banyak set.",
          "Punggung: Highwayman Cape, Packleader's Cloak, atau Velvet Mantle untuk dodge.",
          "Leher: Hollowheart Charm. Sabuk: Plunderer's Purse, Orehide Girdle, lalu Leechhide Girdle.",
          "Cincin: Emerald Ring, lalu Sunken Signet atau Chasmjaw. Anting: Alphafang atau Nightshade.",
        ],
        en: [
          "Weapon: Highwayman scimitar, Moonlit Rapier, then Thornseer (50% more damage to enemies winding up an attack).",
          "Head and chest: the Duelist set, then Silt-Duelist and Mirewraith in the Hollow. Alpha's Chest is now rated above many sets.",
          "Back: Highwayman Cape, Packleader's Cloak, or Velvet Mantle for dodge.",
          "Neck: Hollowheart Charm. Belt: Plunderer's Purse, Orehide Girdle, then Leechhide Girdle.",
          "Rings: Emerald Ring, then Sunken Signet or Chasmjaw. Earrings: Alphafang or Nightshade.",
        ],
      },
      foto: [g("alphas-chest", "Alpha's Chest dengan efek Shadow Pack", "Alpha's Chest with its Shadow Pack effect")],
    },
    { nama: "Dread Relic", id: "Vow Ring, lalu Domain Nail di party. Crown of Thorns sekarang dianggap lemah, karena butuh 3 elite untuk satu stack.", en: "Vow Ring, then Domain Nail in a party. Crown of Thorns is now considered weak, because it needs 3 elites for one stack." },
    { nama: "Party", id: "Peranmu bergeser jadi pendukung: Haunt musuh yang paling berbahaya dan jaga Mist tetap tebal. Jangan satu tim dengan pemain yang memakai taunt, karena musuh jadi jarang menyerangmu dan Riposte tidak keluar. Priest dan Paladin tanpa taunt cocok.", en: "Your role shifts to support: Haunt the most dangerous enemy and keep the Mist thick. Avoid teaming up with a taunting player, because enemies then rarely attack you and Riposte never goes off. A Priest and a Paladin without taunt fit well." },
    { nama: "Solo", id: "Con tinggi dan lifesteal dari Drain Touch adalah syaratnya. Satu run memakan sekitar 40-90 menit. Lewati Rootmaw sampai setengah gear-mu jadi, karena boss itu langsung memberi Daze yang memotong dodge dan block sebesar 75%. Hindari juga Murkwyrm dan Thorn Garden.", en: "High Con and lifesteal from Drain Touch are what make it work. One run takes about 40 to 90 minutes. Skip Rootmaw until half your gear is done, because that boss opens with a Daze that cuts dodge and block by 75%. Avoid Murkwyrm and Thorn Garden too." },
    {
      nama: t("Kesalahan umum", "Common mistakes"),
      id: "Yang paling sering dikoreksi di utasnya:",
      en: "What gets corrected most in the thread:",
      butir: {
        id: [
          "Menghabiskan Mist untuk Pale Requiem. Skill ini cuma sepadan dengan boon Pale Certainty.",
          "Mengisi Dex lalu Str tanpa Con.",
          "Memakai Riposte untuk rune storm Vael. Serangan itu tidak bisa dibalas, jadi pakai Enshroud.",
        ],
        en: [
          "Spending all your Mist on Pale Requiem. It is only worth it with the Pale Certainty boon.",
          "Putting points into Dex and then Str, with no Con.",
          "Using Riposte against Vael's rune storm. It can't be countered, so use Enshroud.",
        ],
      },
    },
    { nama: t("Sejak Christmas Update", "Since the Christmas Update"), id: "Oath of Blood tidak lagi menukar HP dengan mana, jadi Haunt, Riposte, dan Flicker sekaligus di turn pertama sekarang butuh boon mana seperti Catch Your Breath. Flow tidak lagi mengurangi cooldown. Vow Ring memberi block setengah dari sebelumnya, dan Twinroot Ring tidak lagi membagi penyembuhan ke teman.", en: "Oath of Blood no longer trades health for mana, so using Haunt, Riposte and Flicker all on turn one now takes mana boons such as Catch Your Breath. Flow no longer reduces cooldowns. Vow Ring gives half the block it used to, and Twinroot Ring no longer shares healing with allies." },
  ],
};
