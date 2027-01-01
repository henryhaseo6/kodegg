// Build Soulwarden untuk halaman panduan Grimwilds. Bahan: utas #builds "Soulwarden 101" (sailzers, 6 Desember 2026)
// dan sekitar 11 ribu pesan di bawahnya sampai 26 Desember. Teks efek dari tooltip di screenshot pemain.
import { g, t } from "./grimwilds-gambar.mjs";

export const soulwarden = {
  judul: t("Build Soulwarden", "Soulwarden build"),
  ket: t(
    "Sejak New Beginnings, class ini diganti Grave Warden. Build di bawah adalah build Soulwarden lama. Subclass Wizard yang bertarung lewat dua summon, Soul Knight dan Heavy Bow Marksman. Dasarnya Soulwarden 101 karya sailzers (6 Desember), diperbarui dengan jawaban penulisnya dan pemain senior di utas yang sama sampai 27 Desember, termasuk urutan skill tree baru dari penulisnya, 19 Desember.",
    "Since New Beginnings, the Grave Warden has replaced this class. The build below is the old Soulwarden build. The Wizard subclass that fights through two summons, the Soul Knight and the Heavy Bow Marksman. Based on sailzers's Soulwarden 101 (6 December), brought up to date with answers from the author and veteran players in the same thread until 27 December, including the author's new skill tree order from 19 December.",
  ),
  baris: [
    {
      nama: t("Grave Warden, pengganti Soulwarden", "The Grave Warden, which replaced the Soulwarden"),
      id: "Developer menyebut class baru ini memakai knight dan general. Angkanya dari patch beberapa jam sesudah New Beginnings. Skill tree dan build-nya belum ada di sini.",
      en: "The developer describes a class with knights and generals. The numbers are from the patch a few hours after New Beginnings. We don't have its skill tree or a build yet.",
      butir: {
        id: [
          "General bertahan 5 turn, dulu 3. Ia punya tempat sendiri, jadi kamu bisa memanggil 2 knight lagi waktu general ada di lapangan.",
          "Order Burst: mengakhiri general lebih awal untuk satu pukulan besar. Damage-nya 5, dua kali lipat tiap turn ia di lapangan, sampai 40. Knight sampai 8.",
          "Black King: Lift sekarang gratis, dulu 5 mana, dan jatuhannya dari ketinggian penuh selalu crit.",
          "Prince: Skewer 6 → 18 dan Impale 8 → 26.",
          "Pale Queen: Soul Glaive 5 → 16, dan Pale Blessing menambah damage party 20% → 30%.",
          "Shield Pale Queen: Soul Glaive dari angka tetap 5 jadi 20% max HP, Pale Blessing dan kedatangannya 10% → 15%. Semuanya naik dengan Intelligence.",
          "Execution: bonus damage-nya jalan di HP 50% atau kurang, dulu di bawah 30%. Death Sentence dan Chop juga menghitung tepat 50%.",
          "Quest yang terkunci untuk Soulwarden sekarang dihitung untuk Grave Warden.",
        ],
        en: [
          "Generals stay 5 turns, up from 3. They have their own spot, so you can raise 2 more knights while one is out.",
          "Burst order: ends a general's stay early for one big hit. It deals 5 damage, doubled each turn he was out, up to 40. Knights go up to 8.",
          "Black King: Lift is now free, it used to cost 5 mana, and his drop from full height always crits.",
          "Prince: Skewer 6 → 18 and Impale 8 → 26.",
          "Pale Queen: Soul Glaive 5 → 16, and Pale Blessing adds party damage 20% → 30%.",
          "Pale Queen's shields: Soul Glaive goes from a flat 5 to 20% of max health, Pale Blessing and her arrival 10% → 15%. All of them grow with Intelligence.",
          "Execution: its bonus damage works at 50% health or less, it used to be under 30%. Death Sentence and Chop also count at exactly 50%.",
          "Quests locked to the Soulwarden now count for the Grave Warden.",
        ],
      },
    },
    {
      nama: t("Cara kerjanya", "How it works"),
      id: "Seranganmu menempelkan Soul Chain di musuh, dan summon-mu memanfaatkannya.",
      en: "Your attacks put Soul Chains on enemies, and your summons make use of them.",
      butir: {
        id: [
          "Soul Chain: paling banyak 3 per musuh. Tiap chain membuat summon memukul 5% lebih keras. Pada 3 chain, heirloom Coffin Nail membuat summon-mu selalu crit.",
          "Ult, Grave Union: menyatukan dua summon jadi Pale Reaper (damage) atau Grave Colossus (pertahanan).",
          "Class ini lemah di awal. Pemain tidak sepakat kapan mulai kuat: seorang pemain bilang di level 20-an, sailzers bilang sekitar level 35 sampai 40.",
        ],
        en: [
          "Soul Chains: at most 3 per enemy. Each chain makes your summons hit 5% harder. At 3 chains, the Coffin Nail heirloom makes your summons always crit.",
          "The ult, Grave Union: merges both summons into the Pale Reaper (damage) or the Grave Colossus (defence).",
          "The class is weak early. Players disagree on when it gets strong: one says in the level 20s, sailzers says around level 35 to 40.",
        ],
      },
    },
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
          "Soul Imbue (12 mana): mengulang perintah sesudahnya. Pakai ke dirimu sendiri. Invoke dan Empower tidak ikut diulang.",
          "Unburden (10 mana): meledakkan chain. Hampir tidak pernah sepadan, karena crit dan bonus damage-mu ikut hilang.",
          "Grave Union (40 mana): ult.",
        ],
        en: [
          "Ghastly Assault (free): the lantern's basic attack.",
          "Empower (15 mana): strengthens one summon. Heavy Bow adds chains and is the steadiest, Greatsword hits harder but uses up the chains, Tower Shield is for defence.",
          "Invoke (10 mana): orders a summon to attack. The Pale Reaper hits harder the lower the target's health is.",
          "Ghastly Armament (12 mana): your summons keep attacking that target for 2 turns without orders, 3 turns with the Legion node.",
          "Soul Imbue (12 mana): repeats the order that follows. Use it on yourself. It does not repeat Invoke or Empower.",
          "Unburden (10 mana): detonates the chains. Almost never worth it, because your crits and bonus damage go with them.",
          "Grave Union (40 mana): the ult.",
        ],
      },
    },
    {
      nama: t("Kenapa Soul Imbue dipakai ke diri sendiri", "Why Soul Imbue goes on yourself"),
      id: "Dua node di skill tree baru bekerja kalau targetnya kamu sendiri.",
      en: "Two skill tree nodes only work when you target yourself.",
      butir: {
        id: [
          "Commanding Echo (cabang Threads): perintahmu berikutnya memukul dua kali, dan summon pulih 10% Soul Force, yaitu HP mereka.",
          "Binding Echo (cabang Shackles): gerakanmu berikutnya menambah 1 Soul Chain ke setiap musuh yang kena. Unburden berikutnya juga tidak menghabiskan chain.",
          "Video dan komentar lama menyuruh Soul Imbue sebelum Ghastly Armament. Itu cara mengakali bug yang sudah diperbaiki pada 16 Desember. Sekarang Armament dulu, baru Imbue.",
        ],
        en: [
          "Commanding Echo (Threads branch): your next command strikes twice, and your summons recover 10% of their Soul Force, which is their health.",
          "Binding Echo (Shackles branch): your next move adds 1 Soul Chain to every enemy it hits. Your next Unburden also keeps its chains.",
          "Older videos and comments tell you to use Soul Imbue before Ghastly Armament. That worked around a bug fixed on 16 December. Now it is Armament first, then Imbue.",
        ],
      },
      foto: [
        g("soulwarden-commanding-echo", "Node Commanding Echo", "The Commanding Echo node"),
        g("soulwarden-binding-echo", "Node Binding Echo", "The Binding Echo node"),
      ],
    },
    {
      nama: t("Contoh di fight: Soul Imbue melawan Sable", "In a real fight: Soul Imbue on Sable"),
      id: "Dari klip sailzers, 22 Desember. Pale Reaper sudah keluar dan Sable masih penuh, 633 HP. Satu serangan gratis cukup untuk menghabiskannya.",
      en: "From a clip by sailzers, 22 December. The Pale Reaper is already out and Sable is still at full health, 633. One free attack is enough to empty it.",
      langkah: {
        id: [
          "Turn pertama: Soul Imbue ke diri sendiri, 12 mana.",
          "Turn berikutnya: Ghastly Assault ke Sable, tanpa mana.",
          "Serangan itu kena tiga kali: 185,5, lalu 220,6, lalu 235. HP Sable turun ke 448, ke 227, lalu habis, dan dia masuk Last Stand.",
        ],
        en: [
          "First turn: Soul Imbue on yourself, 12 mana.",
          "Next turn: Ghastly Assault on Sable, no mana.",
          "That attack lands three times: 185.5, then 220.6, then 235. Sable drops to 448, to 227, then to zero, and enters his Last Stand.",
        ],
      },
      butir: {
        id: [
          "Menurut tooltip-nya, serangan berikutnya diikuti bayangan sebesar 50% damage-nya, atau 25% per pukulan kalau kena lebih dari satu musuh.",
          "Tiap musuh yang kena mendapat 1 Soul Chain, dan summon-mu ikut memukul target dengan kekuatan penuh.",
          "Efeknya bertahan 2 turn, dan cooldown-nya 3 turn.",
        ],
        en: [
          "According to its tooltip, your next attack is followed by an afterimage for 50% of its damage, or 25% of each hit when it strikes more than one enemy.",
          "Each enemy hit gains 1 Soul Chain, and your summons strike the target at full power too.",
          "The effect lasts 2 turns, and the cooldown is 3 turns.",
        ],
      },
      foto: [
        g("soulwarden-soul-imbue", "Tooltip Soul Imbue", "The Soul Imbue tooltip"),
        g("soulwarden-imbue-1", "Pukulan pertama: Sable tinggal 448 HP", "First hit: Sable is down to 448 health"),
        g("soulwarden-imbue-2", "Pukulan kedua, 220,6: tinggal 227", "Second hit, 220.6: 227 left"),
        g("soulwarden-imbue-3", "Pukulan ketiga, 235, menghabiskan sisanya", "The third hit, 235, takes the rest"),
      ],
    },
    {
      nama: t("Urutan skill tree", "Skill tree order"),
      id: "Nomor di gambar adalah urutan cabang untuk solo. Untuk party, seorang pemain senior menyarankan 1, 2, 5, 6, 3, 4, karena Grave Lord dan cabang Vanguard terutama berguna untuk bertahan sendirian.",
      en: "The numbers in the picture are the branch order for solo. For a party, one veteran player suggests 1, 2, 5, 6, 3, 4, because Grave Lord and the Vanguard branch mostly help you survive alone.",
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
        g("soulwarden-tree", "Urutan cabang dari sailzers, 19 Desember, dengan daftar node di kanan", "sailzers's branch order from 19 December, with the node list on the right", true),
        g("soulwarden-keystones", "Dua keystone: Grave Lord (diambil) dan Death Knell (dilewati)", "The two keystones: Grave Lord (taken) and Death Knell (skipped)"),
        g("soulwarden-legion", "Node Legion", "The Legion node"),
        g("soulwarden-volley", "Node Volley of the Dead", "The Volley of the Dead node"),
      ],
    },
    {
      nama: t("Belum level maksimal? Ambil kiri dulu", "Not at max level yet? Go left first"),
      id: "Urutan di atas dibuat untuk karakter yang sudah penuh. Beberapa pemain yang masih naik level mendahulukan Shackles, dan pada 27 Desember penulisnya setuju urutan itu mungkin perlu diubah.",
      en: "The order above is written for a maxed character. Several players who are still levelling take Shackles first, and on 27 December the author agreed that the order probably needs a change.",
      butir: {
        id: [
          "Ambil Shackles sampai Volley of the Dead lebih awal. Dengan node itu, tiap panah dari Heavy Bow yang sedang Empowered menambah 1 Soul Chain, jadi sekali Invoke bisa langsung 3 chain.",
          "Sebelum level 8 kamu belum punya Grave Union, jadi cabang yang menguatkan ult belum terasa.",
        ],
        en: [
          "Take Shackles up to Volley of the Dead early. With that node, each bolt from an Empowered Heavy Bow adds 1 Soul Chain, so a single Invoke can put on all 3.",
          "You don't have Grave Union before level 8, so branches that strengthen the ult do nothing yet.",
        ],
      },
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
      id: "Pembuka seorang pemain untuk pertarungan besar, dengan ult di turn 2: 51 mana tidak cukup untuk Ghastly Armament dan Grave Union sekaligus. Kalau kamu mau ult di turn 1, lewati langkah 2 dan pakai Ghastly Armament tepat sesudah ult, seperti sailzers. Urutan sesudahnya ada di bagian berikutnya.",
      en: "One player's opener for big fights, with the ult on turn 2: 51 mana is not enough for both Ghastly Armament and Grave Union. If you want the ult on turn 1, skip step 2 and use Ghastly Armament right after the ult, as sailzers does. What to do after it is in the next section.",
      langkah: {
        id: ["Minum mana tonic (tidak memakan turn kalau punya Oath of Apothecary).", "Ghastly Armament ke musuh dengan HP paling banyak.", "Grave Union, pilih Pale Reaper.", "Empower. Dilewati kalau segel Dread 60 sudah terbuka, karena Reaper langsung Empowered.", "Soul Imbue ke dirimu.", "Invoke."],
        en: ["Drink a mana tonic (it costs no turn if you hold the Oath of Apothecary).", "Ghastly Armament on the enemy with the most health.", "Grave Union, pick the Pale Reaper.", "Empower. Skip this once the Dread 60 seal is broken, because the Reaper then arrives Empowered.", "Soul Imbue on yourself.", "Invoke."],
      },
    },
    {
      nama: t("Selama ult, per jenis pertarungan", "During the ult, by type of fight"),
      id: "Invoke Reaper makin keras kalau HP target makin sedikit, jadi pakai untuk menghabisi. Soul Imbue lebih baik saat musuhnya banyak. Pada 19 Desember sailzers memastikan tiga urutan pertama masih berlaku:",
      en: "The Reaper's Invoke hits harder the less health the target has left, so use it to finish enemies. Soul Imbue is better against many targets. sailzers confirmed on 19 December that the first three orders still hold:",
      butir: {
        id: [
          "Gerombolan biasa: Ghastly Armament, Soul Imbue, lalu Invoke ke musuh yang masih hidup.",
          "Boss sendirian: Ghastly Armament, lalu Invoke begitu target punya 3 chain.",
          "Boss dengan anak buah: Ghastly Armament, lalu Soul Imbue.",
          "Empower hampir habis: pakai lagi, lalu Invoke lagi.",
          "Ult habis dan kamu punya boon Whole Again: serang dulu dengan kedua summon, lalu panggil ult di turn berikutnya.",
          "Dread rendah: ult di turn pertama tidak wajib. Focus di turn 1 dan Pale Reaper di turn 2 sudah cukup. Simpan mana potion untuk Hollow.",
        ],
        en: [
          "Normal groups: Ghastly Armament, Soul Imbue, then Invoke on whatever is still alive.",
          "A boss alone: Ghastly Armament, then Invoke as soon as the target holds 3 chains.",
          "A boss with helpers: Ghastly Armament, then Soul Imbue.",
          "Empower is about to run out: cast it again, then Invoke again.",
          "The ult has ended and you hold the Whole Again boon: attack with both summons first, then call the ult next turn.",
          "Low Dread: the ult on the first turn is not required. Focus on turn 1 and the Pale Reaper on turn 2 is enough. Keep your mana potions for the Hollow.",
        ],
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
      id: "Kejar Catch Your Breath tier 3 dulu, baru yang lain. Boon yang menambah magic damage atau max HP ikut menguatkan summon.",
      en: "Get Catch Your Breath to tier 3 first, then the rest. Boons that add magic damage or max health strengthen your summons too.",
      butir: {
        id: [
          "Legendary: Two Graves paling penting, karena Colossus dan Reaper keluar bersamaan. Sesudahnya Soul Lord, Everbound, Encore. Kalau Deck of Fortune-mu sudah level 2 (baru bisa sesudah menamatkan Dread 60), tandai Soul Lord dulu untuk awal run, lalu Two Graves. Level 1 tidak bisa menandai Legendary.",
          "Two Graves baru ditawarkan sesudah kamu punya Grave Union, dan Soul Lord sesudah Empower. Jangan membakar kartu untuk mencarinya sebelum itu. Kartu lain terbuka bertahap, misalnya Everbound sekitar level 23.",
          "Relic: Tethered Start, Iron Vigil, lalu Drowned Bell. Drowned Bell: setiap pukulan ke-4 pada musuh yang sama 20% lebih keras dan membuatnya Dazed.",
          "Rare: Passing Chains, Restless Return (penting untuk solo di awal), Whole Again, lalu Wayfarer's Luck atau Echo of the Dead. Echo of the Dead menambah 1 chain dari Soul Imbue. Wayfarer's Luck terbuka sesudah 10 kemenangan.",
          "Common: Catch Your Breath, Haunting, Vivid Echo, Wicked Edge, Arcane Focus, Biting Links, Thickened Skin. Spellthread juga berguna: magic hit mengembalikan 1 mana, sekali per skill.",
          "Bargain: Gambler's Coin cocok sesudah punya Coffin Nail. Crit damage naik 25%, dan ruginya cuma pada pukulan yang tidak crit.",
        ],
        en: [
          "Legendary: Two Graves matters most, because the Colossus and the Reaper come out together. After that Soul Lord, Everbound, Encore. Once your Deck of Fortune is level 2 (possible after clearing Dread 60), mark Soul Lord first for the early part of a run, then Two Graves. Level 1 can't mark Legendaries.",
          "Two Graves is only offered once you have Grave Union, and Soul Lord once you have Empower. Don't burn cards looking for them before that. Other cards unlock over time, such as Everbound around level 23.",
          "Relic: Tethered Start, Iron Vigil, then Drowned Bell. Drowned Bell: every 4th hit on the same enemy is 20% harder and leaves it Dazed.",
          "Rare: Passing Chains, Restless Return (important for early solo runs), Whole Again, then Wayfarer's Luck or Echo of the Dead. Echo of the Dead adds 1 chain from Soul Imbue. Wayfarer's Luck unlocks after 10 wins.",
          "Common: Catch Your Breath, Haunting, Vivid Echo, Wicked Edge, Arcane Focus, Biting Links, Thickened Skin. Spellthread helps too: magic hits restore 1 mana, once per skill.",
          "Bargain: Gambler's Coin fits once you own Coffin Nail. Crit damage goes up 25%, and the cost only touches hits that don't crit.",
        ],
      },
      foto: [
        g("soulwarden-boons-legendary", "Soul Lord, Two Graves, dan Mana Mantle", "Soul Lord, Two Graves and Mana Mantle"),
        g("soulwarden-boons-relic", "Everbound, Tethered Start, Iron Vigil, Undercurrent", "Everbound, Tethered Start, Iron Vigil, Undercurrent"),
        g("soulwarden-boons-rare", "Passing Chains, Dead Weight, Restless Return, Unquiet Dead", "Passing Chains, Dead Weight, Restless Return, Unquiet Dead"),
        g("soulwarden-gamblers-coin", "Gambler's Coin: crit damage +25%, pukulan yang tidak crit 15% lebih lemah", "Gambler's Coin: crit damage +25%, hits that don't crit deal 15% less"),
      ],
    },
    {
      nama: t("Boon yang dibakar", "Boons to burn"),
      id: "Membakar boon biasanya cuma membuangnya. Dengan node Ash Reading, kartunya diganti dan kadang naik kelas, jadi membakar Rare bisa memberi Legendary.",
      en: "Burning a boon normally just removes it. With the Ash Reading node the card is replaced and sometimes upgraded, so burning a Rare can give you a Legendary.",
      butir: {
        id: [
          "Bakar: Mana Mantle, Chains Without End, dan semua boon Rend, karena build ini tidak memakai Rend.",
          "Relentless tidak buruk, cuma kurang mendesak. Bakar kalau kamu butuh kartu yang lebih baik.",
          "Watchful Dead dilaporkan tidak bekerja.",
          "Contoh di gambar, dari klip sailzers 18 Desember: tiga kali bakar di satu draft mengubah Rootlight Crown menjadi Two Graves. Penggantinya bisa juga Bargain, dan itu boleh dibakar lagi.",
        ],
        en: [
          "Burn: Mana Mantle, Chains Without End, and every Rend boon, because this build does not use Rend.",
          "Relentless is not bad, only less urgent. Burn it when you need a better card.",
          "Watchful Dead is reported as not working.",
          "The example in the pictures, from a clip by sailzers on 18 December: three burns in one draft turn Rootlight Crown into Two Graves. A replacement can also be a Bargain, and you can burn that too.",
        ],
      },
      foto: [
        g("ash-reading-1", "1. Rootlight Crown di kanan dibakar", "1. Rootlight Crown on the right gets burned"),
        g("ash-reading-2", "2. Gantinya Pact of Ash, sebuah Bargain. Dibakar lagi", "2. Its replacement is Pact of Ash, a Bargain. Burned again"),
        g("ash-reading-3", "3. Gantinya Everbound. Dibakar lagi", "3. The next one is Everbound. Burned again"),
        g("ash-reading-4", "4. Two Graves keluar, kartu yang paling dicari", "4. Two Graves shows up, the most wanted card"),
      ],
    },
    {
      nama: t("Oath dari Dread Seal", "Dread Seal Oaths"),
      id: "Setiap Dread Seal yang pecah membuka satu oath. Oath diambil berurutan, masing-masing dengan harga Rune dan 1 skill point. Pilihan sailzers:",
      en: "Each broken Dread Seal opens one oath. Oaths are sworn in order, and each costs Runes and 1 skill point. sailzers's picks:",
      butir: {
        id: [
          "I (Dread 5) Oath of Might: damage +3%. II (Dread 10) Oath of the Thread: Soul Force, HP summon-mu, 15% lebih besar.",
          "III (Dread 15) Heavy Chains, yang memperkuat Ghastly Assault. IV (Dread 20) Oath of Ruin: damage +6%.",
          "V (Dread 25) Oath of the Vigil: Empower bertahan 3 turn, dari 2, jadi summon masih Empowered untuk satu serangan besar sesudah ult habis. Pilihan lainnya, Oath of the Grave, menambah 1 turn untuk Grave Union dan lebih cocok untuk bertahan.",
          "VI (Dread 30) Soul Harvest: 5 mana per chain setiap musuh yang dirantai mati, jadi 15 mana dari target dengan 3 chain. Pilihan lainnya, Grave Ward, memberi ward saat summon-mu mati.",
          "VII (Dread 40) Oath of the Pall: summon pulih 5% Soul Force di awal setiap turn-mu. Harganya 1.000 Rune, jadi sailzers menyarankan upgrade camp lebih dulu.",
          "VIII (Dread 50) Oath of the Hush: damage yang kamu terima berkurang selama Grave Union aktif, sekitar 10% menurut hitungan pemain. IX (Dread 60) Oath of the Wake: kata para pemain, Reaper atau Colossus langsung muncul dalam keadaan Empowered.",
        ],
        en: [
          "I (Dread 5) Oath of Might: damage +3%. II (Dread 10) Oath of the Thread: Soul Force, your summons' health, is 15% larger.",
          "III (Dread 15) Heavy Chains, which strengthens Ghastly Assault. IV (Dread 20) Oath of Ruin: damage +6%.",
          "V (Dread 25) Oath of the Vigil: Empower lasts 3 turns, up from 2, so your summons are still Empowered for one big attack after the ult ends. The other option, Oath of the Grave, adds 1 turn to Grave Union and suits survival better.",
          "VI (Dread 30) Soul Harvest: 5 mana per chain whenever a chained enemy dies, so 15 mana from a target with 3 chains. The other option, Grave Ward, wards you when your summons die.",
          "VII (Dread 40) Oath of the Pall: your summons recover 5% Soul Force at the start of each of your turns. It costs 1,000 Runes, so sailzers suggests camp upgrades first.",
          "VIII (Dread 50) Oath of the Hush: you take less damage while Grave Union is up, about 10% by players' count. IX (Dread 60) Oath of the Wake: players say the Reaper or Colossus then arrives Empowered.",
        ],
      },
      foto: [
        g("soulwarden-oath-5", "Pilihan Oath V: Grave atau Vigil", "Oath V choices: Grave or Vigil"),
        g("soulwarden-oath-6", "Pilihan Oath VI: Soul Harvest atau Grave Ward", "Oath VI choices: Soul Harvest or Grave Ward"),
        g("soulwarden-oath-7", "Pilihan Oath VII: Pall atau Reaping. Reaping memperkuat Rend, yang tidak dipakai build ini", "Oath VII choices: Pall or Reaping. Reaping strengthens Rend, which this build does not use"),
      ],
    },
    {
      nama: "Oath of Apothecary",
      id: "Ini oath dari Shrine of Oaths di camp yang paling kamu butuhkan. Dengan oath ini, minum potion tidak memakan turn, dan itu syarat untuk ult di turn pertama.",
      en: "This is the oath you need most from the Shrine of Oaths in camp. With it, drinking a potion does not cost your turn, which is what makes the ult on turn one possible.",
      butir: {
        id: [
          "Potion juga menghapus satu efek buruk, tapi khasiatnya lebih lemah: 15% kata seorang pemain, sekitar 20% kata sailzers.",
          "Oath ini tidak dijual di halaman Shrine Oaths di toko Rune. Begitu shrine-nya dibangun, oath ini bisa muncul saat shrine membagikan pilihannya secara acak.",
          "Oath tambahan di toko (350 Rune per oath) tidak diperlukan untuk build ini, kata sailzers.",
        ],
        en: [
          "The potion also clears one harmful effect, but it is weaker: by 15% says one player, by about 20% says sailzers.",
          "It is not sold on the Shrine Oaths page of the Rune shop. Once the shrine is built, it can turn up when the shrine deals its random choices.",
          "This build does not need the extra oaths in the shop (350 Runes each), says sailzers.",
        ],
      },
    },
    {
      nama: "Heirloom",
      id: "Coffin Nail, heirloom ketiga, terbuka di level 25 dan seharga 900 Rune. Ini lompatan damage terbesar class ini, jadi menabunglah untuk ini lebih dulu. Sesudah membelinya, klik sekali lagi untuk memakainya. Ada pemain yang menjalani beberapa run tanpa sadar heirloom-nya belum terpasang.",
      en: "Coffin Nail, the third heirloom, unlocked at level 25 for 900 Runes. It is the biggest damage jump this class gets, so save for it first. After buying it, click it once more to equip it. One player went through several runs without noticing it was never equipped.",
      foto: [
        g("soulwarden-coffin-nail", "Coffin Nail: summon selalu crit pada musuh dengan 3 Soul Chain atau lebih, Soul Force 15% lebih kecil", "Coffin Nail: summons always crit an enemy holding 3 or more Soul Chains, Soul Force 15% smaller"),
        g("soulwarden-heirlooms", "Harga ketiga heirloom di toko Rune", "Prices of the three heirlooms in the Rune shop"),
      ],
    },
    {
      nama: t("Urutan belanja Rune", "What to buy with Runes"),
      id: "Urutan dari seorang pemain senior di utasnya, 26 Desember. sailzers setuju dengan nomor 1, tapi menaruh shrine tepat sesudahnya:",
      en: "The order from a veteran player in the thread, 26 December. sailzers agrees on number 1, but puts the shrine right after it:",
      langkah: {
        id: [
          "Coffin Nail.",
          "Deck of Fortune, supaya kamu bisa menandai Catch Your Breath dan Passing Chains. Level 2, yang terbuka sesudah menamatkan Dread 60, juga bisa menandai Legendary seperti Two Graves dan Soul Lord.",
          "Shrine of Oaths, untuk Oath of Apothecary.",
          "Sisanya. Lectern wajib menurutnya, dan Trophy Rack bagus. Whetstone dan Eclipse Forge juga bagus, tapi ia sendiri tidak memakainya.",
        ],
        en: [
          "Coffin Nail.",
          "Deck of Fortune, so you can mark Catch Your Breath and Passing Chains. Level 2, open after clearing Dread 60, also marks Legendaries such as Two Graves and Soul Lord.",
          "Shrine of Oaths, for the Oath of Apothecary.",
          "The rest. The author calls the Lectern a must and the Trophy Rack good. The Whetstone and Eclipse Forge are good too, but the author does not use them.",
        ],
      },
    },
    {
      nama: t("Gear di awal", "Early gear"),
      id: "Deepbound Cowl (mudah didapat kalau run-mu punya modifier rootbound), Threadbound Shroud, Wardstone Lantern atau Last Hunter's Lamp, dan sepatu Delver. Sebelum punya Hexstone dan Nightshade, pakai Emerald Ring dan Sapphire Earrings.",
      en: "Deepbound Cowl (easy to get when your run has the rootbound modifier), Threadbound Shroud, Wardstone Lantern or Last Hunter's Lamp, and Delver boots. Until you have Hexstone and Nightshade, wear Emerald Rings and Sapphire Earrings.",
    },
    {
      nama: t("Gear akhir", "Late gear"),
      id: "Daftar sailzers, dengan tempat mendapatkannya kalau diketahui:",
      en: "sailzers's list, with where to find each piece when known:",
      butir: {
        id: [
          "Senjata: Heartwood Lantern, supaya Reaper menyerang beberapa kali bersama Soul Imbue. Elowen's Vigil adalah pilihan bertahan: sekali per turn, seranganmu memulihkan summon 1% max HP-mu per chain di musuh.",
          "Badan: Mourner's Cerements untuk boss, karena menjaga Colossus tetap hidup. Bahannya dari encounter di Hollow. Untuk gerombolan, The Unworthy's Coat, yang cuma jatuh dari Sable (6%) dan tidak bisa dibuat lagi sejak 16 Desember.",
          "Kepala: Deepbound Cowl atau Mourner's Hood. Kalung: Deepvein Pendant, atau Silver Eye dari encounter Raven's Wager.",
          "Punggung: Velvet Mantle, Bone Ward, atau Crayback Shell Cloak.",
          "Sabuk: Gilded Hourglass memberi turn tambahan dan cuma dijual trader di camp. Pilihan lainnya War Horn, dari boss Goblin Fort.",
          "Cincin: Hexstone Ring, atau Sunken Signet yang jatuh acak dari pertarungan Rising Water. Anting: Nightshade. Bahan Hexstone dan Nightshade dikumpulkan di Hedgewood.",
        ],
        en: [
          "Weapon: Heartwood Lantern, so the Reaper attacks several times together with Soul Imbue. Elowen's Vigil is a defensive choice: once per turn, your move heals the summons for 1% of your max health per chain on the enemy.",
          "Chest: Mourner's Cerements for bosses, because it keeps the Colossus alive. Its materials come from encounters in the Hollow. For groups, The Unworthy's Coat, which only drops from Sable (6%) and can't be crafted since 16 December.",
          "Head: Deepbound Cowl or Mourner's Hood. Neck: Deepvein Pendant, or Silver Eye from the Raven's Wager encounter.",
          "Back: Velvet Mantle, Bone Ward or Crayback Shell Cloak.",
          "Belt: Gilded Hourglass gives extra turns and is only sold by the camp trader. The other choice is the War Horn, from the Goblin Fort boss.",
          "Rings: Hexstone Rings, or the Sunken Signet, a random drop from the Rising Water fight. Earrings: Nightshade. The materials for Hexstone and Nightshade are gathered at Hedgewood.",
        ],
      },
      foto: [g("soulwarden-elowens-vigil", "Elowen's Vigil, lentera Rare Tier III, tooltip dari 13 Desember. Angka hijau membandingkan dengan lentera yang sedang dipakai", "Elowen's Vigil, a Rare Tier III lantern, tooltip from 13 December. The green numbers compare it with the lantern being worn")],
    },
    { nama: "Dread Relic", id: "Shroudstone untuk solo: musuh tidak bisa menargetmu di ronde pertama. Harganya, kamu bergerak paling akhir di ronde itu, tapi mulai Dread 25 urutanmu normal lagi. Vow Ring efeknya tinggal setengah sejak Christmas Update, tapi masih dipakai di party.", en: "Shroudstone for solo: enemies can't target you in the first round. The price is that you act last in that round, but from Dread 25 you act in your normal order. Vow Ring has been halved since the Christmas Update, but it still sees use in parties." },
    { nama: "Party", id: "Paladin adalah pasangan terbaik, lalu Priest. Peranmu penyerang kedua yang sekaligus mengurangi damage ke tim: Colossus memotong damage ke teman 20%. Buff dari Bard harus diarahkan ke kamu, bukan ke summon.", en: "Paladin is the best partner, then Priest. Your role is second attacker who also cuts the team's damage taken: the Colossus reduces damage to allies by 20%. Bard buffs should go on you, not on your summons." },
    { nama: "Solo", id: "Di awal, keberhasilannya bergantung pada Restless Return dan Catch Your Breath. Simpan mana potion untuk boss. Mulai sekitar Dread 45-50 kamu butuh Two Graves dan Con yang banyak. Penulis panduannya nyaman sampai Dread 60, dan pernah menamatkan 70 dan 80.", en: "Early on, success depends on Restless Return and Catch Your Breath. Save mana potions for bosses. From about Dread 45 to 50 you need Two Graves and plenty of Con. The guide's author is comfortable up to Dread 60, and has cleared 70 and 80." },
    {
      nama: t("Summon yang kalah, kemunculannya, dan Colossus", "Fallen summons, how they return, and the Colossus"),
      id: "Summon yang kalah bisa kembali, tapi itu memakan mana. Dua boon Rare mengubah hitungannya.",
      en: "A fallen summon can come back, but that costs mana. Two Rare boons change the maths.",
      butir: {
        id: [
          "Mengembalikan satu summon butuh sekitar 20 mana, kata pemain.",
          "Restless Return: summon yang kembali langsung Empowered selama 2 turn-mu, dan biayanya berkurang 5 mana.",
          "Whole Again: waktu Grave Union habis, Knight dan Marksman kembali dengan Soul Force penuh dan Empowered selama 1 turn. Kartu ini baru muncul sesudah level 8.",
          "Grave Colossus menarik serangan: 300 threat untukmu. Seluruh tim menerima 20% damage lebih sedikit, dan kamu sendiri 30%.",
        ],
        en: [
          "Bringing one summon back costs about 20 mana, players say.",
          "Restless Return: a fallen summon comes back Empowered for 2 of your turns, and returning costs 5 less mana.",
          "Whole Again: when Grave Union ends, your Knight and Marksman return at full Soul Force and Empowered for 1 turn. The card only shows up after level 8.",
          "The Grave Colossus draws attacks: it gives you 300 threat. The whole team takes 20% less damage, and you take 30% less.",
        ],
      },
      foto: [
        g("soulwarden-returning-boons", "Boon Restless Return dan Whole Again", "The Restless Return and Whole Again boons"),
      ],
    },
    {
      nama: t("Yang percuma di class ini", "What does nothing on this class"),
      id: "Dari tanya jawab pemain senior, 26 dan 27 Desember.",
      en: "From veteran players' answers, 26 and 27 December.",
      butir: {
        id: [
          "Lifesteal: damage-mu datang dari summon, jadi lifesteal di gear dan boon tidak menyembuhkanmu.",
          "Drain Touch dan Deep Well cuma memenuhi slot boon. Foreseen tetap bekerja, yaitu menyelamatkanmu dari 1 pukulan mematikan per run, tapi seorang pemain senior menganggapnya Legendary pengisi.",
          "Grave Union sebelum tree-nya jadi: damage-nya kalah dari dua summon yang rutin diperintah.",
          "Memukul tong di Goblin Fort dengan summon: kata seorang pemain, tong itu cuma kena lewat skill Ghastly, kemungkinan Ghastly Assault.",
        ],
        en: [
          "Lifesteal: your damage comes from the summons, so lifesteal on gear and boons doesn't heal you.",
          "Drain Touch and Deep Well only take up boon slots. Foreseen does work, saving you from 1 lethal hit per run, but one veteran player calls it a filler Legendary.",
          "Grave Union before the tree is ready: it deals less than two summons you keep giving orders to.",
          "Hitting the kegs in Goblin Fort with summons: one player says only the Ghastly skill reaches them, most likely Ghastly Assault.",
        ],
      },
    },
    {
      nama: t("Bargain dan potion yang cocok", "Bargains and potions that fit"),
      id: "Dipakai pemain senior di utas yang sama.",
      en: "Used by veteran players in the same thread.",
      butir: {
        id: [
          "Bargain: Gambler's Coin, Drowned Oath, dan Lantern of Vael. Sesudah punya Lantern, boon penambah mana tidak berguna lagi.",
          "Oath of the Apothecary: Bearblood's Draught memberi 20% damage, Deepvein Tonic menambah crit damage, dan potion juga membersihkan efek buruk. Itu menolong waktu melawan Thornseer dan Rootbound Delver.",
        ],
        en: [
          "Bargains: Gambler's Coin, Drowned Oath and Lantern of Vael. Once you have the Lantern, mana boons are no longer useful.",
          "Oath of the Apothecary: Bearblood's Draught gives 20% damage, Deepvein Tonic adds crit damage, and potions also cleanse harmful effects. That helps against Thornseers and Rootbound Delvers.",
        ],
      },
    },
    {
      nama: t("Tips boss", "Boss tips"),
      id: "Yang khusus untuk Soulwarden. Tips umum tiap boss ada di panduan utama.",
      en: "Specific to the Soulwarden. General tips for each boss are in the main guide.",
      butir: {
        id: [
          "Di Dread tinggi, boss memasang Dread Ward di kisaran 66% dan 33% HP yang menghapus semua chain. Bangun lagi dengan Invoke Heavy Bow, Ghastly Armament, lalu Soul Imbue.",
          "Lawan Undercoil dan Vael, simpan Grave Union untuk bagian minigame-nya, karena HP tambahannya sangat membantu.",
          "The Knell mengacak skill-mu. Skill yang membuka pilihan (Empower, Invoke, Grave Union) tidak bisa dipakai, jadi andalkan Ghastly Armament dan Soul Imbue.",
          "Invoke Reaper tidak berarti banyak pada boss yang HP-nya masih penuh. Kurangi dulu, baru tembak.",
          "Boss opsional: sailzers mengambil hampir semuanya dan cuma melewati Hexmaw, karena terlalu lama. Lawan Vane the Red hanya kalau mana-mu cukup untuk Empower di turn pertama.",
          "Baru mencoba Dread 60 dengan level yang kurang? Sarannya: lewati boss di Hollow, dan hindari Ceiling Nest, Look Out, dan Mirethirst.",
        ],
        en: [
          "At high Dread, bosses raise a Dread Ward at around 66% and 33% health that wipes all chains. Rebuild with a Heavy Bow Invoke, Ghastly Armament, then Soul Imbue.",
          "Against Undercoil and Vael, save Grave Union for the minigame part, because the extra health helps a lot.",
          "The Knell scrambles your skills. Skills that open a choice (Empower, Invoke, Grave Union) can't be used, so rely on Ghastly Armament and Soul Imbue.",
          "Reaper's Invoke does little to a boss at full health. Wear it down first, then fire.",
          "Optional bosses: sailzers takes nearly all of them and only skips Hexmaw, because it takes too long. Fight Vane the Red only with enough mana to Empower on the first turn.",
          "Trying Dread 60 for the first time while under-levelled? The advice is to skip the bosses in the Hollow, and to avoid Ceiling Nest, Look Out and Mirethirst.",
        ],
      },
    },
    {
      nama: t("Yang masih diperdebatkan", "Still being debated"),
      id: "Pemain senior di utas yang sama tidak selalu sepakat:",
      en: "Veteran players in the same thread do not always agree:",
      butir: {
        id: [
          "Kapan class ini mulai kuat: seorang pemain merasa sudah kuat begitu punya Empower. sailzers menilai baru stabil sekitar level 35 sampai 40.",
          "Twin Fates (setiap draft berikutnya menampilkan 4 kartu): sailzers dan pemain lain menganggapnya kartu bagus. sailzers belum membelinya, karena menambah Legendary lain membuat Two Graves dan Soul Lord lebih jarang muncul.",
          "Con atau Int: panduan sailzers menulis 2:1, tapi pada 25 Desember penulisnya bilang lebih sering membuat keduanya seimbang. Pemain lain tetap 1:1, karena Paladin dan Priest di timnya sudah melindungi.",
          "Kitsune: panduannya melarang, tapi seorang pemain bilang selalu memakainya di class ini.",
        ],
        en: [
          "When the class gets strong: one player finds it strong as soon as you have Empower. sailzers says it only settles around level 35 to 40.",
          "Twin Fates (every later draft shows 4 cards): sailzers and other players call it a good card. sailzers has not bought it, because adding other Legendaries makes Two Graves and Soul Lord show up less often.",
          "Con or Int: sailzers's guide says 2:1, but on 25 December the author said they mostly keep the two even. Another player stays at 1:1, because the Paladin and Priest in the party already protect them.",
          "Kitsune: the guide advises against it, but one player says they have always used it on this class.",
        ],
      },
    },
    {
      nama: t("Cara membukanya", "How to unlock it"),
      id: "Ini cara lama, sebelum New Beginnings menghapus Barrow King. Cara membuka Grave Warden belum ditulis developer. Dulu kamu butuh Wizard level 25, quest The Barrow Summons seharga 1.000 Rune dari toko Rune, dan run di Dread 25. Tanpa quest itu, boss-nya tidak muncul.",
      en: "This is the old way, from before New Beginnings removed the Barrow King. The developer has not said how to unlock the Grave Warden. You used to need a level 25 Wizard, the quest The Barrow Summons from the Rune shop for 1,000 Runes, and a Dread 25 run. Without the quest the boss does not appear.",
      langkah: {
        id: [
          "Capai Hollow, lalu cari Sunken Barrow di peta. Titik itu tidak selalu muncul, jadi mungkin perlu beberapa run.",
          "Kalahkan Barrow King. Hancurkan benda-benda di arenanya, terutama lampunya.",
        ],
        en: [
          "Reach the Hollow, then look for the Sunken Barrow on the map. That stop does not always appear, so it may take a few runs.",
          "Beat the Barrow King. Destroy the objects in the arena, the lamp above all.",
        ],
      },
    },
    { nama: t("Sejak Christmas Update", "Since the Christmas Update"), id: "Oath of Blood tidak lagi menukar HP dengan mana, jadi saran lama untuk memakainya sampai dapat Apothecary sudah tidak berlaku. Sekarang oath itu mengembalikan 15% max mana saat membunuh musuh, tapi Focus memberi 25% lebih sedikit. Pertarungan juga baru mulai sesudah summon Soulwarden keluar.", en: "Oath of Blood no longer trades health for mana, so the old advice to hold it until you find Apothecary is out of date. It now restores 15% of your max mana on a kill, but Focus gives 25% less. Fights also wait for a Soulwarden's summon before they start." },
  ],
};
