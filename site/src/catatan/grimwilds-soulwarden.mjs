// Build Soulwarden untuk halaman panduan Grimwilds. Bahan: utas #builds "Soulwarden 101" (sailzers, 6 Desember 2026)
// dan sekitar 11 ribu pesan di bawahnya sampai 26 Desember. Teks efek dari tooltip di screenshot pemain.
import { g, t } from "./grimwilds-gambar.mjs";

export const soulwarden = {
  judul: t("Build Soulwarden", "Soulwarden build"),
  ket: t(
    "Subclass Wizard yang bertarung lewat dua summon, Soul Knight dan Heavy Bow Marksman. Dasarnya Soulwarden 101 karya sailzers (6 Desember), diperbarui dengan jawaban penulisnya dan pemain senior di utas yang sama sampai 26 Desember, termasuk urutan skill tree baru dari 25 Desember.",
    "The Wizard subclass that fights through two summons, the Soul Knight and the Heavy Bow Marksman. Based on sailzers's Soulwarden 101 (6 December), brought up to date with answers from the author and veteran players in the same thread until 26 December, including the new skill tree order from 25 December.",
  ),
  baris: [
    { nama: t("Cara kerjanya", "How it works"), id: "Seranganmu menempelkan Soul Chain di musuh, paling banyak 3. Tiap chain membuat summon memukul 5% lebih keras. Pada 3 chain, heirloom Coffin Nail membuat summon-mu selalu crit. Ult-nya, Grave Union, menyatukan dua summon jadi Pale Reaper (damage) atau Grave Colossus (pertahanan). Class ini lemah di awal dan baru terasa kuat sekitar level 20 ke atas.", en: "Your attacks put Soul Chains on enemies, up to 3. Each chain makes your summons hit 5% harder. At 3 chains, the Coffin Nail heirloom makes your summons always crit. The ult, Grave Union, merges both summons into the Pale Reaper (damage) or the Grave Colossus (defence). The class is weak early and starts to feel strong around level 20 and up." },
    {
      nama: t("Fungsi tiap skill", "What each skill does"),
      id: "Biaya mana dari tooltip di dalam game.",
      en: "Mana costs are from the in-game tooltips.",
      butir: {
        id: [
          "Ghastly Assault (gratis): serangan dasar dari lentera.",
          "Empower (15 mana): memperkuat satu summon. Heavy Bow menambah chain dan paling stabil, Greatsword memukul lebih keras tapi menghabiskan chain, Tower Shield untuk bertahan.",
          "Invoke (10 mana): menyuruh summon menyerang. Pale Reaper memukul makin keras kalau HP target makin sedikit.",
          "Ghastly Armament (12 mana): summon terus menyerang target itu selama 2 turn tanpa disuruh, 3 turn dengan node Legion.",
          "Soul Imbue (12 mana): mengulang perintah sesudahnya. Pakai ke dirimu sendiri. Invoke tidak ikut diulang.",
          "Unburden (10 mana): meledakkan chain. Hampir tidak pernah sepadan, karena crit dan bonus damage-mu ikut hilang.",
          "Grave Union (40 mana): ult.",
        ],
        en: [
          "Ghastly Assault (free): the lantern's basic attack.",
          "Empower (15 mana): strengthens one summon. Heavy Bow adds chains and is the steadiest, Greatsword hits harder but uses up the chains, Tower Shield is for defence.",
          "Invoke (10 mana): orders a summon to attack. The Pale Reaper hits harder the lower the target's health is.",
          "Ghastly Armament (12 mana): your summons keep attacking that target for 2 turns without orders, 3 turns with the Legion node.",
          "Soul Imbue (12 mana): repeats the order that follows. Use it on yourself. It does not repeat Invoke.",
          "Unburden (10 mana): detonates the chains. Almost never worth it, because your crits and bonus damage go with them.",
          "Grave Union (40 mana): the ult.",
        ],
      },
    },
    {
      nama: t("Urutan skill tree", "Skill tree order"),
      id: "Nomor di gambar adalah urutan cabang untuk solo. Di party, urutannya 1, 2, 5, 6, 3, 4, karena Grave Lord dan cabang Vanguard terutama berguna untuk bertahan sendirian.",
      en: "The numbers in the picture are the branch order for solo. In a party the order is 1, 2, 5, 6, 3, 4, because Grave Lord and the Vanguard branch mostly help you survive alone.",
      langkah: {
        id: [
          "Wayfarer di bawah, sampai Ash Reading. Di sini kamu bisa membakar boon dan menggantinya, dan penggantinya kadang naik dari Rare ke Legendary.",
          "Threads di kanan bawah.",
          "Vanguard di kanan atas.",
          "Keystone Grave Lord: Grave Union bertahan 3 turn lebih lama, tapi biayanya naik 10 mana.",
          "Shackles di kiri, dengan Legion dan Volley of the Dead.",
          "Links di kiri atas. Batas 4 chain paling akhir.",
        ],
        en: [
          "Wayfarer at the bottom, up to Ash Reading. This lets you burn and replace boons, and the replacement is sometimes a Legendary instead of a Rare.",
          "Threads at the bottom right.",
          "Vanguard at the top right.",
          "The Grave Lord keystone: Grave Union lasts 3 more turns, but costs 10 more mana.",
          "Shackles on the left, with Legion and Volley of the Dead.",
          "Links at the top left. The 4-chain cap comes last.",
        ],
      },
      foto: [
        g("soulwarden-tree", "Urutan cabang yang diposting 25 Desember, dengan daftar node di kanan", "Branch order posted on 25 December, with the node list on the right", true),
        g("soulwarden-keystones", "Dua keystone: Grave Lord (diambil) dan Death Knell (dilewati)", "The two keystones: Grave Lord (taken) and Death Knell (skipped)"),
        g("soulwarden-legion", "Node Legion", "The Legion node"),
        g("soulwarden-volley", "Node Volley of the Dead", "The Volley of the Dead node"),
      ],
    },
    { nama: t("Ras", "Race"), id: "Cerythian atau Runemend untuk bertahan, Hellsworn untuk damage. Pengaruh ras kecil di class ini. Kitsune kurang cocok karena aksi tambahannya lambat. Trik Jadescale yang memberi giliran gratis lewat summon sudah diperbaiki sekitar 25 Desember.", en: "Cerythian or Runemend to survive, Hellsworn for damage. Race matters little on this class. Kitsune is a poor fit because its extra actions come slowly. The Jadescale trick that gave free turns through summons was fixed around 25 December." },
    { nama: t("Stat", "Stats"), id: "2 Con dan 1 Int di setiap level sampai sekitar 30 Con, lalu sisanya Int. HP summon dihitung dari max HP-mu, jadi Con juga berarti damage. Di party dengan Paladin, 1:1 sudah cukup. Untuk gear, utamakan max HP dan crit damage. Crit chance tidak perlu, karena Coffin Nail sudah membuat summon selalu crit.", en: "2 Con and 1 Int at every level until about 30 Con, then the rest into Int. Your summons' health comes from your own max health, so Con also means damage. In a party with a Paladin, 1:1 is enough. On gear, look for max health and crit damage. You don't need crit chance, because Coffin Nail already makes your summons always crit." },
    {
      nama: t("Urutan skill sebelum punya ult", "Skill order before you have the ult"),
      id: "Sematkan Heavy Bow dan Greatsword lewat panah di tombol Empower, lalu habisi musuh satu per satu.",
      en: "Pin Heavy Bow and Greatsword with the arrows on the Empower button, then take enemies down one at a time.",
      langkah: { id: ["Empower Heavy Bow.", "Invoke Marksman.", "Invoke Both.", "Ulangi. Panggil lagi summon yang jatuh kalau perlu."], en: ["Empower Heavy Bow.", "Invoke the Marksman.", "Invoke Both.", "Repeat. Bring back a fallen summon when needed."] },
    },
    {
      nama: t("Urutan skill dengan ult", "Skill order with the ult"),
      id: "Ini pembuka untuk pertarungan besar. Sesudahnya, untuk gerombolan ulangi Ghastly Armament, Soul Imbue, Invoke. Untuk satu boss, Ghastly Armament lalu langsung Invoke begitu target punya 3 chain.",
      en: "This is the opener for big fights. After it, repeat Ghastly Armament, Soul Imbue, Invoke against groups. Against a single boss, use Ghastly Armament and then Invoke as soon as the target holds 3 chains.",
      langkah: {
        id: ["Minum mana tonic (tidak memakan turn kalau punya Oath of Apothecary).", "Ghastly Armament ke musuh dengan HP paling banyak.", "Grave Union, pilih Pale Reaper.", "Empower. Dilewati kalau segel Dread 60 sudah terbuka, karena Reaper langsung Empowered.", "Soul Imbue ke dirimu.", "Invoke."],
        en: ["Drink a mana tonic (it costs no turn if you hold the Oath of Apothecary).", "Ghastly Armament on the enemy with the most health.", "Grave Union, pick the Pale Reaper.", "Empower. Skip this once the Dread 60 seal is broken, because the Reaper then arrives Empowered.", "Soul Imbue on yourself.", "Invoke."],
      },
    },
    {
      nama: t("Ult di turn pertama", "Ult on turn one"),
      id: "Dengan Grave Lord, Grave Union butuh 50 mana. Catch Your Breath tier 3 memberi 22, dan satu mana tonic 29 kalau kamu punya Oath of Apothecary dan node Field Rations, jadi totalnya 51. Tanpa Field Rations cuma 46, dan ult-nya tidak jadi. Jangan mengambil vow Spoiled Supplies, karena potion baru bekerja di turn berikutnya.",
      en: "With Grave Lord, Grave Union costs 50 mana. Catch Your Breath at tier 3 gives 22, and a mana tonic gives 29 if you have the Oath of Apothecary and the Field Rations node, for a total of 51. Without Field Rations you only reach 46 and can't cast it. Don't take the Spoiled Supplies vow, because potions then only work on your next turn.",
      foto: [
        g("field-rations", "Node Field Rations di cabang Wayfarer", "The Field Rations node on the Wayfarer branch"),
        g("spoiled-supplies", "Vow Spoiled Supplies yang merusak pembuka ini", "The Spoiled Supplies vow that ruins this opener"),
      ],
    },
    {
      nama: t("Boon", "Boons"),
      id: "Kejar Catch Your Breath tier 3 dulu, baru yang lain.",
      en: "Get Catch Your Breath to tier 3 first, then the rest.",
      butir: {
        id: [
          "Legendary: Two Graves paling penting, karena Colossus dan Reaper keluar bersamaan. Sesudahnya Soul Lord, Everbound, Encore. Twin Fates bagus kalau dapat di awal.",
          "Relic: Tethered Start dan Iron Vigil.",
          "Rare: Passing Chains, Restless Return (penting untuk solo di awal), Whole Again, Wayfarer's Luck.",
          "Common: Catch Your Breath, Haunting, Vivid Echo, Wicked Edge, Biting Links, Thickened Skin.",
          "Yang dibakar: Mana Mantle, Relentless, Chains Without End, dan semua boon Rend. Watchful Dead dilaporkan tidak bekerja.",
        ],
        en: [
          "Legendary: Two Graves matters most, because the Colossus and the Reaper come out together. After that Soul Lord, Everbound, Encore. Twin Fates is good if you find it early.",
          "Relic: Tethered Start and Iron Vigil.",
          "Rare: Passing Chains, Restless Return (important for early solo runs), Whole Again, Wayfarer's Luck.",
          "Common: Catch Your Breath, Haunting, Vivid Echo, Wicked Edge, Biting Links, Thickened Skin.",
          "Burn these: Mana Mantle, Relentless, Chains Without End, and every Rend boon. Watchful Dead is reported as not working.",
        ],
      },
      foto: [
        g("soulwarden-boons-legendary", "Soul Lord, Two Graves, dan Mana Mantle", "Soul Lord, Two Graves and Mana Mantle"),
        g("soulwarden-boons-relic", "Everbound, Tethered Start, Iron Vigil, Undercurrent", "Everbound, Tethered Start, Iron Vigil, Undercurrent"),
        g("soulwarden-boons-rare", "Passing Chains, Dead Weight, Restless Return, Unquiet Dead", "Passing Chains, Dead Weight, Restless Return, Unquiet Dead"),
      ],
    },
    {
      nama: "Oath",
      id: "Di Oath V kamu cuma bisa memilih satu. Oath of the Vigil membuat Empower bertahan 3 turn, dari 2, dan jadi pilihan penulisnya untuk awal permainan dan solo. Oath of the Grave menambah 1 turn untuk Grave Union. Di Oath VI (Dread 30) ambil Soul Harvest: 5 mana per chain setiap musuh yang dirantai mati. Dari Shrine of Oaths, kejar Oath of Apothecary.",
      en: "At Oath V you can only pick one. Oath of the Vigil makes Empower last 3 turns, up from 2, and is the author's pick for the early game and solo. Oath of the Grave adds 1 turn to Grave Union. At Oath VI (Dread 30) take Soul Harvest: 5 mana per chain whenever a chained enemy dies. From the Shrine of Oaths, go for the Oath of Apothecary.",
      foto: [
        g("soulwarden-oath-5", "Pilihan Oath V: Grave atau Vigil", "Oath V choices: Grave or Vigil"),
        g("soulwarden-oath-6", "Pilihan Oath VI: Soul Harvest atau Grave Ward", "Oath VI choices: Soul Harvest or Grave Ward"),
      ],
    },
    {
      nama: "Heirloom",
      id: "Coffin Nail, heirloom ketiga, terbuka di level 25. Ini lompatan damage terbesar class ini. Sesudah membelinya, klik sekali lagi untuk memakainya. Ada pemain yang menjalani beberapa run tanpa sadar heirloom-nya belum terpasang.",
      en: "Coffin Nail, the third heirloom, unlocked at level 25. It is the biggest damage jump this class gets. After buying it, click it once more to equip it. One player went through several runs without noticing it was never equipped.",
      foto: [g("soulwarden-coffin-nail", "Coffin Nail: summon selalu crit pada musuh dengan 3 Soul Chain atau lebih, Soul Force 15% lebih kecil", "Coffin Nail: summons always crit an enemy holding 3 or more Soul Chains, Soul Force 15% smaller")],
    },
    {
      nama: "Gear",
      id: "Awal: Deepbound Cowl, Threadbound Shroud, Wardstone Lantern atau Last Hunter's Lamp, sepatu Delver. Akhir:",
      en: "Early: Deepbound Cowl, Threadbound Shroud, Wardstone Lantern or Last Hunter's Lamp, Delver boots. Late:",
      butir: {
        id: [
          "Senjata: Heartwood Lantern, supaya Reaper menyerang beberapa kali bersama Soul Imbue.",
          "Badan: Mourner's Cerements untuk boss, Unworthy untuk gerombolan. Dua-duanya dari boss di zona pertama.",
          "Kepala: Deepbound Cowl atau Mourner's Hood. Kalung: Deepvein Pendant atau Silver Eye. Sabuk: Gilded Hourglass, dari trader di camp.",
          "Cincin: Sunken Signet, dari encounter bertema air dan mimic di Hollow, atau Hexstone Ring.",
          "Anting: Nightshade. Bahannya, juga untuk Hexstone, dikumpulkan di Hedgewood.",
        ],
        en: [
          "Weapon: Heartwood Lantern, so the Reaper attacks several times together with Soul Imbue.",
          "Chest: Mourner's Cerements for bosses, Unworthy for groups. Both come from bosses in the first zone.",
          "Head: Deepbound Cowl or Mourner's Hood. Neck: Deepvein Pendant or Silver Eye. Belt: Gilded Hourglass, from the camp trader.",
          "Rings: Sunken Signet, from water-themed encounters and the mimic in the Hollow, or Hexstone Rings.",
          "Earrings: Nightshade. The materials for these and for Hexstone are gathered at Hedgewood.",
        ],
      },
    },
    { nama: "Dread Relic", id: "Shroudstone untuk solo, karena musuh melewatkan turn pertamanya. Vow Ring efeknya tinggal setengah sejak Christmas Update, tapi masih dipakai di party.", en: "Shroudstone for solo, because enemies skip their first turn. Vow Ring has been halved since the Christmas Update, but it still sees use in parties." },
    { nama: "Party", id: "Paladin adalah pasangan terbaik, lalu Priest. Peranmu penyerang kedua yang sekaligus mengurangi damage ke tim: Colossus memotong damage ke teman 20%. Buff dari Bard harus diarahkan ke kamu, bukan ke summon.", en: "Paladin is the best partner, then Priest. Your role is second attacker who also cuts the team's damage taken: the Colossus reduces damage to allies by 20%. Bard buffs should go on you, not on your summons." },
    { nama: "Solo", id: "Di awal, keberhasilannya bergantung pada Restless Return dan Catch Your Breath. Simpan mana potion untuk boss. Mulai sekitar Dread 45-50 kamu butuh Two Graves dan Con yang banyak. Penulis panduannya nyaman sampai Dread 60, dan pernah menamatkan 70 dan 80.", en: "Early on, success depends on Restless Return and Catch Your Breath. Save mana potions for bosses. From about Dread 45 to 50 you need Two Graves and plenty of Con. The guide's author is comfortable up to Dread 60, and has cleared 70 and 80." },
    {
      nama: t("Tips boss", "Boss tips"),
      id: "Yang khusus untuk Soulwarden. Tips umum tiap boss ada di bagian lain halaman ini.",
      en: "Specific to the Soulwarden. General tips for each boss are elsewhere on this page.",
      butir: {
        id: [
          "Di Dread tinggi, boss memasang Dread Ward di kisaran 66% dan 33% HP yang menghapus semua chain. Bangun lagi dengan Invoke Heavy Bow, Ghastly Armament, lalu Soul Imbue.",
          "Lawan Undercoil dan Vael, simpan Grave Union untuk bagian minigame-nya, karena HP tambahannya sangat membantu.",
          "The Knell mengacak skill-mu. Skill yang membuka pilihan (Empower, Invoke, Grave Union) tidak bisa dipakai, jadi andalkan Ghastly Armament dan Soul Imbue.",
          "Invoke Reaper tidak berarti banyak pada boss yang HP-nya masih penuh. Kurangi dulu, baru tembak.",
        ],
        en: [
          "At high Dread, bosses raise a Dread Ward at around 66% and 33% health that wipes all chains. Rebuild with a Heavy Bow Invoke, Ghastly Armament, then Soul Imbue.",
          "Against Undercoil and Vael, save Grave Union for the minigame part, because the extra health helps a lot.",
          "The Knell scrambles your skills. Skills that open a choice (Empower, Invoke, Grave Union) can't be used, so rely on Ghastly Armament and Soul Imbue.",
          "Reaper's Invoke does little to a boss at full health. Wear it down first, then fire.",
        ],
      },
    },
    { nama: t("Cara membukanya", "How to unlock it"), id: "Kamu butuh Wizard level 25, quest seharga 1.000 Rune dari toko Rune, dan run di Dread 25. Capai Hollow, lalu kalahkan Barrow King di Sunken Barrow. Titik itu tidak selalu muncul di peta, jadi mungkin perlu beberapa run.", en: "You need a level 25 Wizard, the quest from the Rune shop for 1,000 Runes, and a Dread 25 run. Reach the Hollow, then beat the Barrow King at the Sunken Barrow. That stop does not always appear on the map, so it may take a few runs." },
    { nama: t("Sejak Christmas Update", "Since the Christmas Update"), id: "Oath of Blood tidak lagi menukar HP dengan mana, jadi saran lama untuk memakainya sampai dapat Apothecary sudah tidak berlaku. Sekarang oath itu cuma mengembalikan 15% max mana saat membunuh musuh. Pertarungan juga baru mulai sesudah summon Soulwarden keluar.", en: "Oath of Blood no longer trades health for mana, so the old advice to hold it until you find Apothecary is out of date. It now only restores 15% of your max mana on a kill. Fights also wait for a Soulwarden's summon before they start." },
  ],
};
