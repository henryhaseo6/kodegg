// Halaman topik Sword x Staff, bagian kedua: pemain baru, gear, Relic, Fantomon dan Companion, eksplorasi, dungeon, season dan Guild. Kelas dan build ada di sword-x-staff-topik.mjs.
// Bahan: sama dengan bagian pertama, ditambah infografik dan catatan update resmi (Adventurer's Handbook, Dev Log, #game-updates). Angka dari satu pemain diberi keterangan.
import { b, g, halaman, n } from "./sword-x-staff-alat.mjs";
import { duelist, kelas, knight, sage, sorcerer } from "./sword-x-staff-topik.mjs";

const pemula = {
  judul: n("Panduan pemain baru", "New player guide"),
  ket: n(
    "Tips resmi dari Adventurer's Handbook, ditambah saran pemain gratisan di Discord resminya sampai 30 Desember.",
    "Official tips from the Adventurer's Handbook, plus advice from free players on the official Discord up to 30 December.",
  ),
  baris: [
    b("Yang dikejar di hari pertama", "What to do in your first days", "Naikkan yang permanen dulu dan jangan habiskan tabungan di Season 1.", "Raise the permanent things first, and don't empty your savings in Season 1.", {
      langkah: [
        ["Pakai skill damage terkuatmu. Build baru penting di kelas tingkat 2 dan 3.", "Use your strongest damage skills. Builds start to matter at class tier 2 and 3."],
        ["Aktifkan tiap Goddess Statue yang bisa dijangkau, karena batas level Cart dan hasil Bed ikut naik.", "Activate every Goddess Statue you can reach, because your Cart level cap and Bed rewards rise with them."],
        ["Naikkan semua resource Cart ke Lv. 10, lalu Wood dan Stone.", "Raise every Cart resource to Lv. 10, then Wood and Stone."],
        ["Masuk Guild di Lv. 15 dan donasi tiap hari.", "Join a Guild at Lv. 15 and donate every day."],
        ["Naikkan empat Fantomon yang dipasang begitu terbuka di Lv. 50.", "Level the four Fantomons you deploy once they open at Lv. 50."],
      ],
    }),
    b("Dawnium dipakai untuk apa", "What to spend Dawnium on", "Utamakan kekuatan permanen: Relic, skill, Fantomon, dan Companion. Ore, sand, gold, dan essence cuma menaikkan level season.", "Put permanent power first: Relics, skills, Fantomons and Companions. Ore, sand, gold and essence only raise season levels.", {
      butir: [
        ["Tiap hari: 2 run dungeon tambahan, lalu donasi Guild dan 2-3 tiket Arena tambahan.", "Every day: 2 extra dungeon runs, then Guild donations and 2-3 extra Arena tickets."],
        ["Kalau masih ada sisa untuk besok: 2-4 Material Realm tambahan per jenis.", "If you still have some left for tomorrow: 2-4 extra Material Realms of each type."],
        ["Menarik skill dengan Dawnium disebut pemakaian paling boros.", "Pulling skills with Dawnium is called the least efficient use."],
        ["Jangan menguras Dawnium untuk Relic setelah koleksinya 50-60%. Setelah itu kebanyakan isinya duplikat, dan dua pemain menyesal menghabiskan 8.000-10.000.", "Don't pour Dawnium into Relics after 50-60% of a collection. Most pulls are duplicates by then, and two players regretted spending 8,000-10,000."],
      ],
    }),
    b("Dari mana Dawnium datang", "Where Dawnium comes from", "Jual yang tidak kamu butuhkan di Trading House. Ini penghasilan Dawnium paling stabil untuk pemain gratisan.", "Sell what you don't need in the Trading House. It is the steadiest Dawnium income for free players.", {
      butir: [
        ["Shard gear dungeon penghasilan utama, lalu bahan masak, dish Legendary, bahan Fantomon, dan gem kelas lain.", "Dungeon gear shards bring in the most, then ingredients, Legendary dishes, Fantomon materials and gems for other classes."],
        ["Pasang di harga terendah, karena NPC juga bisa membelinya.", "List at the lowest price, because an NPC may buy it too."],
      ],
      foto: [g("trading-house", "Trading House di Commercium. Setelah Server Nexus terbentuk, isinya dibagi dengan server lain.", "The Trading House in the Commercium. Once a Server Nexus forms, its listings are shared with other servers.")],
    }),
    b("Harga Dawnium yang sering dipakai", "Common Dawnium prices", "Daftar dari panduan pemain yang masih sering dikutip. Cek lagi di game sebelum membeli.", "From a player guide that is still quoted often. Check the price in the game before you buy.", {
      butir: [
        ["Run dungeon tambahan: 100, lalu 150.", "Extra dungeon runs: 100, then 150."],
        ["Tiket Arena: 10, 15, 20, 30, 40, 60, 80, 100.", "Arena tickets: 10, 15, 20, 30, 40, 60, 80, 100."],
        ["Material Realm: 60, 60, 100, 100, 150, 150, 200, 200, 250, 300.", "Material Realms: 60, 60, 100, 100, 150, 150, 200, 200, 250, 300."],
        ["Donasi Guild: gratis, lalu 20, 50, 100, 200.", "Guild donations: free, then 20, 50, 100, 200."],
        ["Stellatie 100, Rare Auroral Badge 8, Bond Trinket 160.", "Stellatie 100, Rare Auroral Badge 8, Bond Trinket 160."],
      ],
    }),
    b("Menarik skill: kapan berhenti", "Skill pulls: when to stop", "Berhenti begitu syarat naik kelas berikutnya terpenuhi, lalu simpan sisanya untuk kelas baru. Kebanyakan skill Season 1 akan diganti.", "Stop once you meet the requirement for the next class, then save the rest for the new class. Most Season 1 skills get replaced.", {
      butir: [
        ["Stellatie menarik dari semua kelas yang pernah kamu punya, jadi skill baru makin jarang keluar.", "Stellaties pull from every class you have had, so new skills get rarer over time."],
        ["Simpan Covenite dan Skill Voucher untuk kelas terbaru.", "Keep Covenites and Skill Vouchers for the newest class."],
        ["Shard skill di Immortal bintang 10 berubah 1:1 jadi shard Starfall Echo. Menukarnya kembali rugi, 10:1.", "Shards of a 10-star Immortal skill turn 1:1 into Starfall Echo shards. Trading them back is a bad deal at 10:1."],
      ],
    }),
    b("Level menempel di slot", "Levels belong to the slot", "Berlaku untuk gear, skill, Relic, dan Fantomon, jadi mengganti barang tidak membuang bahan. Naikkan merata per 5 level.", "This holds for gear, skills, Relics and Fantomons, so swapping an item wastes nothing. Level evenly in steps of 5.", {
      butir: [
        ["Urutan gear dari satu panduan: sepatu dan senjata, lalu baju dan helm, terakhir off-hand.", "One guide's gear order: boots and weapon, then armor and helmet, then the off-hand."],
        ["Untuk Relic dan Fantomon, slot teratas yang levelnya paling rendah menentukan level semua yang tidak dipasang.", "For Relics and Fantomons, the lowest of the top slots sets the level of everything you haven't equipped."],
      ],
    }),
    b("Bed, Temporal Crystal, dan Material Realm", "Bed, Temporal Crystals and Material Realms", "Bed punya satu speed-up 2 jam gratis tiap hari. Hadiah Material Realm naik bersama Rank.", "The Bed has one free 2-hour speed-up a day. Material Realm rewards grow with your Rank.", {
      butir: [
        ["Aktifkan semua patung yang bisa dijangkau sebelum memakai speed-up.", "Activate every statue you can reach before you use a speed-up."],
        ["Kalau bahannya tidak mendesak, simpan jatah Material Realm sampai Rank berikutnya.", "If you don't need the material now, keep your Material Realm attempts for the next Rank."],
        ["Simpan speed-up untuk season baru: pakai setelah patung di map baru aktif, untuk mengejar level genap berikutnya. Menurut pemain, stat melompat tiap 2 level.", "Save speed-ups for a new season: use them once the new map's statues are active, to reach the next even level. Players say stats jump every 2 levels."],
      ],
    }),
    b("Vendor Booth", "Vendor Booth", "Terbuka di Lv. 20. Beli Wood, Stone, dan Quest Scroll dulu. Penghitung di kiri atasnya menunjukkan sisa waktu ke reset server.", "Opens at Lv. 20. Buy Wood, Stone and Quest Scrolls first. The timer in its top left counts down to the server reset.", {
      butir: [
        ["Di Vault cari diskon Stellatie, Iron Hammer, Gold Pickaxe, dan Worn Knuckle.", "In the Vault look for discounts on Stellaties, Iron Hammers, Gold Pickaxes and Worn Knuckles."],
        ["Season 1 dan 2 menurut satu panduan: setelah Wood dan Stone, beli makanan Fantomon, sand diskon berapa pun, ore diskon 20%, essence diskon 40%.", "Seasons 1 and 2 according to one guide: after Wood and Stone buy Fantomon food, sand at any discount, ore from 20% off, essence from 40% off."],
      ],
    }),
    b("Telat mulai, perlu ulang?", "Started late: should you restart?", "Tidak perlu. Selisih level mengecil di akhir Season 1 waktu level season dikonversi. Kekuatan sekitar 120.000 setelah 4-5 hari juga dianggap wajar.", "No. The level gap shrinks at the end of Season 1, when season levels are converted. About 120,000 Power after 4-5 days is considered fine."),
    b("Simpan susunanmu di Battle Loadout", "Save your set-ups as Battle Loadouts", "Fitur dari update Desember 2026. Skill, Fantomon, dan Relic disimpan terpisah, bisa diberi nama, dan diganti dari layar formasi. Fantomon Materialization juga dinyalakan dan dimatikan di sana.", "A feature from the December 2026 update. Skills, Fantomons and Relics are saved separately, can be named and swapped from the formation screen. You also turn Fantomon Materialization on and off there."),
    b("Harga yang berubah di Season 4", "What costs more in Season 4", "Vendor Booth naik 40-100%, tapi gold dari map ikut naik, jadi stamina untuk gold masih paling berguna menurut satu pemain.", "Vendor Booth prices rose 40-100%, but gold from the map rose too, so one player still finds gold the best use of stamina.", {
      butir: [
        ["Satu gumpalan gold memberi 47.000-48.000, dulu 22.000-24.000.", "One gold clump gives 47,000-48,000, up from 22,000-24,000."],
        ["Membantu melawan Fierce Monster atau Mighty Boss memberi 20.000 gold, dulu 10.000.", "Helping with a Fierce Monster or Mighty Boss gives 20,000 gold, up from 10,000."],
      ],
    }),
    b("Starfrost Fete: Wonder Box", "Starfrost Fete: Wonder Boxes", "Wonder Box bisa dibuka sejak 25 Desember dan bisa berisi Covenite, Auroral Elemental Badge, atau Summon Crystal. Event ini sementara, jadi buka sebelum selesai.", "Wonder Boxes can be opened since 25 December and may hold Covenites, Auroral Elemental Badges or Summon Crystals. The event is temporary, so open them before it ends."),
  ],
};

const gear = {
  judul: n("Gear, affix, dan gem", "Gear, affixes and gems"),
  ket: n(
    "Aturan Refinement dan Affix Transfer dari pengumuman resmi Season 2. Biaya dan urutan affix dari pemain Season 3.",
    "Refinement and Affix Transfer rules come from the official Season 2 posts. Costs and affix rankings come from Season 3 players.",
  ),
  baris: [
    b("Stat mana yang bisa diubah", "Which stats you can change", "Dua stat utama di bagian atas gear tidak bisa diacak atau dipindah. Yang pertama ikut jenis gear, yang kedua acak. Cuma affix di bawahnya yang bisa diubah.", "The two main stats at the top of a piece can't be rerolled or transferred. The first belongs to the gear type and the second is random. Only the affixes below can change.", {
      foto: [g("affix", "Dua stat utama di atas, affix di bawah Additional Stats, lalu bonus set.", "The two main stats at the top, affixes under Additional Stats, then the set bonus.")],
    }),
    b("Affix terbaik untuk kelas damage", "Best affixes for damage classes", "Urutan dari satu panduan Duelist di Season 3.", "The order from one Duelist guide in Season 3.", {
      butir: [
        ["Teratas: Reset CD, yang punya peluang kecil untuk mereset cooldown. Penulisnya menyebut sekitar 8%.", "At the top: Reset CD, which has a small chance to reset your cooldowns. The author puts it at about 8%."],
        ["Berikutnya: Crit Rate dengan Crit Damage, lalu Crit Rate dengan Accuracy.", "Next: Crit Rate with Crit Damage, then Crit Rate with Accuracy."],
        ["Lalu damage ke target yang kena debuff, konversi Speed, DEF, atau HP jadi ATK, dan Crit Damage.", "Then damage to debuffed targets, Speed, DEF or HP converted to ATK, and Crit Damage."],
        ["Lemah di Season 3: Mastery dan Attack berupa angka tetap. Di Season 4 penulis yang sama menyebut Physical Mastery berguna lagi, karena tiap 4.300 memberi 1% damage. Crit Rate saja cukup sampai 120%.", "Weak in Season 3: flat Mastery and flat Attack. In Season 4 the same author finds Physical Mastery useful again, because every 4,300 gives 1% damage. Crit Rate alone is fine up to 120%."],
      ],
    }),
    b("Affix terbaik untuk Knight dan healer", "Best affixes for Knights and healers", "Di awal season, satu Knight justru suka stat berupa angka tetap, karena bonus persennya belum besar.", "Early in a season one Knight likes flat stats, because the percentage bonuses are still small.", {
      butir: [
        ["Knight: Block Rate dengan Block Efficiency, Block Rate dengan Crit RES, damage lebih kecil saat memakai shield, dan Auto Protection.", "Knight: Block Rate with Block Efficiency, Block Rate with Crit RES, less damage taken while shielded, and Auto Protection."],
        ["Healer: DMG RES dengan Healing Boost.", "Healer: DMG RES with Healing Boost."],
        ["Jangan bayar Divinecraft Stone untuk memindah stat tunggal atau konversi HP dan DEF ke ATK.", "Don't pay Divinecraft Stones to move single stats or HP and DEF to ATK conversions."],
      ],
    }),
    b("Tiga tingkat nilai affix", "Affix rolls have three levels", "Tekan tanda info di gear untuk melihat peluang dan rentangnya. Contoh Crit Rate dengan Crit Damage di Season 3:", "Tap the info mark on the gear to see the odds and ranges. Example for Crit Rate with Crit Damage in Season 3:", {
      butir: [
        ["Dasar: 9,6% dan 14,4%.", "Base: 9.6% and 14.4%."],
        ["Tengah: 12,5% dan 18,7%.", "Middle: 12.5% and 18.7%."],
        ["Sempurna: 15,3% dan 23%.", "Perfect: 15.3% and 23%."],
      ],
    }),
    b("Mengacak affix dengan Refinement", "Rerolling affixes with Refinement", "Terbuka setelah kamu memasang gear Mythic ke atas pertama dari dungeon Loong Haven. Buka Gear, Enhance, Refine.", "Opens once you equip your first Mythic or better gear from the Loong Haven dungeons. Go to Gear, Enhance, Refine.", {
      butir: [
        ["Biaya dalam Divinecraft Stone menurut pemain: 100 untuk semua affix, 300 kalau mengunci 1, 1.200 untuk 2, 3.200 untuk 3.", "Cost in Divinecraft Stones according to players: 100 for all affixes, 300 when you lock 1, 1,200 for 2, 3,200 for 3."],
        ["Kamu boleh memilih affix lama, tapi stone yang terpakai tidak kembali.", "You may keep the old affixes, but the stones you spent don't come back."],
        ["Divinecraft Stone didapat dengan membongkar shard gear Mythic ke atas, mulai dari gear Season 2.", "You get Divinecraft Stones by dismantling shards of Mythic or better gear, starting with Season 2 gear."],
      ],
      foto: [g("refine", "Layar Refinement. Gembok di kanan mengunci affix yang mau dipertahankan.", "The Refinement screen. The lock on the right keeps an affix.")],
    }),
    b("Memindah affix ke gear baru", "Moving affixes to new gear", "Temui Micaela di Cinder Ridge. Jenis gear-nya harus sama, dan gear asalnya habis terpakai.", "Visit Micaela in Cinder Ridge. The gear type has to match, and the source gear is used up.", {
      butir: [
        ["Di season yang sama: gratis, semua affix ikut pindah.", "Within the same season: free, and every affix moves."],
        ["Ke season berikutnya: 300 Divinecraft Stone untuk 1 affix, 1.200 untuk 2, 3.200 untuk 3, 8.000 untuk 4. Angka ini dari pemain.", "To the next season: 300 Divinecraft Stones for 1 affix, 1,200 for 2, 3,200 for 3, 8,000 for 4. These numbers come from players."],
        ["Affix yang tidak kamu pilih akan diacak. Gear sebelum Season 2 tidak bisa dipakai.", "Affixes you don't choose are rerolled. Gear from before Season 2 can't be used."],
        ["Pindahkan di awal season, karena bonus season nanti ikut melipatgandakan nilainya.", "Do it early in the season, because the season bonus later multiplies the values."],
      ],
    }),
    b("Affix Masterful berubah", "The Masterful affix changed", "Memakai buff yang tidak memberi efek apa pun tidak lagi memicu affix Masterful. Contohnya Luminous Shield, Boiling Bloodlust, Light Sword Array, Sanctified Soul, dan Energy Burst.", "Casting buffs that do nothing no longer triggers the Masterful affix. Examples are Luminous Shield, Boiling Bloodlust, Light Sword Array, Sanctified Soul and Energy Burst."),
    b("Gem mana untuk apa", "Which gem does what", "Gem terbuka di Season 1 dan dipasang di gear season.", "Gems open in Season 1 and go into season gear.", {
      butir: [
        ["Ruby ATK, Obsidian ATK dan Damage Boost, Amethyst Crit Rate, Citrine Speed.", "Ruby ATK, Obsidian ATK and Damage Boost, Amethyst Crit Rate, Citrine Speed."],
        ["Beryl HP, Sapphire DEF, Moonstone DEF dan DMG RES.", "Beryl HP, Sapphire DEF, Moonstone DEF and DMG RES."],
        ["Duelist: Amethyst dulu, lalu Obsidian dan Citrine. Sorcerer: Ruby, Obsidian, Amethyst, Citrine.", "Duelist: Amethyst first, then Obsidian and Citrine. Sorcerer: Ruby, Obsidian, Amethyst, Citrine."],
        ["Satu Knight memakai Amethyst di pedang, Moonstone di shield dan armor, Sapphire di helm, Ruby di sepatu.", "One Knight uses Amethyst on the sword, Moonstone on the shield and armor, Sapphire on the helmet and Ruby on the boots."],
      ],
      foto: [g("gem", "Gem di Alchemy Pot. Ikon kecil di kirinya menunjukkan gear tempat gem itu dipakai.", "Gems in the Alchemy Pot. The small icon on the left shows which gear the gem goes into.")],
    }),
    b("Level gem dan menggabungkannya", "Gem levels and fusing", "Banyak gem menengah lebih baik daripada satu gem tinggi. Satu panduan berhenti di level 7, dan cuma gem sampai level 5 yang bisa dijual.", "Many middling gems beat one high gem. One guide stops at level 7, and only gems up to level 5 can be sold.", {
      butir: [
        ["Tiap gagal mengisi meteran dan menaikkan peluang percobaan berikutnya. Keberhasilan baru pasti saat meterannya mendekati 100%.", "Each failure fills a meter and raises the chance of the next try. Success is only certain once the meter is close to 100%."],
        ["Triknya: gagalkan dulu dengan gem yang tidak dibutuhkan, baru gabungkan yang bagus. Berguna mulai level 8.", "The trick: fail with gems you don't need, then fuse the good one. Worth it from level 8."],
      ],
    }),
    b("Slot gem bertambah", "Extra gem slots", "Tiap season menambah satu slot gem per gear. Slot ketiga terbuka di gear +170 di Season 3, yang berikutnya di +190 di Season 4.", "Each season adds one gem slot per piece. The third opens at gear +170 in Season 3, the next at +190 in Season 4."),
    b("Harga gem di Trading House", "Gem prices in the Trading House", "Di Season 3 harga terendah gem ungu 900 Dawnium. Amethyst, Obsidian, dan Ruby dijual lebih mahal karena dicari kelas damage.", "In Season 3 the lowest price for a purple gem was 900 Dawnium. Amethyst, Obsidian and Ruby sold for more because damage classes want them.", {
      foto: [g("harga-gem", "Contoh harga di satu server pada Season 3. Harga di servermu bisa berbeda.", "Example prices on one server in Season 3. Your server may differ.")],
    }),
    b("Gear dungeon yang berlebih", "Spare dungeon gear", "Pasang kalau kamu butuh Power untuk tingkat berikutnya, jual kalau harganya bagus, sisanya bongkar.", "Wear it if you need the Power for the next difficulty, sell it if the price is good, and dismantle the rest.", {
      butir: [
        ["Gear Season 2 memberi 50 shard per potong.", "Season 2 gear gives 50 shards per piece."],
        ["Harga tertinggi biasanya 3-5 hari pertama setelah dungeon dibuka.", "Prices are usually highest in the first 3-5 days after a dungeon opens."],
        ["Jual gear lama setelah rating SSS season itu kamu dapat.", "Sell old gear after you have earned that season's SSS rating."],
      ],
    }),
  ],
};

const relic = {
  judul: n("Relic", "Relics"),
  ket: n(
    "Jawaban yang paling sering diulang pemain berpengalaman, dari Mei sampai 30 Desember 2026.",
    "The answers experienced players repeat most, from May to 30 December 2026.",
  ),
  baris: [
    b("Kenapa Relic penting", "Why Relics matter", "Relic memberi kekuatan permanen terbanyak untuk Dawnium yang dipakai. Semua Relic yang kamu punya selalu bekerja, dipasang atau tidak.", "Relics give the most permanent power for the Dawnium you spend. Every Relic you own works all the time, equipped or not.", {
      butir: [
        ["Empat Relic yang dipajang per elemen dapat tambahan 20% dari bonusnya sendiri. Pajang yang memberi ATK dan Speed berupa angka tetap.", "The four Relics on display per element get 20% more of their own bonus. Show the ones with flat ATK and Speed."],
        ["Relic baru selalu menambah lebih banyak Power daripada duplikat.", "A new Relic always adds more Power than a duplicate."],
      ],
      foto: [g("relic-kartu", "Contoh kartu Relic: efeknya sendiri, lalu bonus set yang bertambah dengan bintang.", "A Relic card: its own effect, then set bonuses that grow with stars.")],
    }),
    b("Berhenti di berapa persen", "At what percentage to stop", "Bawa satu wilayah ke sekitar 50-70%, lalu simpan untuk wilayah berikutnya. Jaga wilayah lama di angka yang mirip.", "Take a region to about 50-70%, then save for the next one. Keep older regions at a similar level.", {
      butir: [
        ["Satu panduan menghitung Relic biru yang belum ada, bukan persennya: tarik sampai semua biru lengkap, sekitar 260 tarikan, lalu berhenti.", "One guide counts missing blue Relics instead: pull until every blue is there, about 260 pulls, then stop."],
        ["Tiap wilayah sejak Season 1 punya 80 Relic, 20 per rarity. Semua biru dan ungu baru 50%.", "Each region since Season 1 has 80 Relics, 20 per rarity. All blues and purples together are only 50%."],
      ],
      foto: [g("relic-gacha", "Layar Switch Gachas menunjukkan persen tiap wilayah. Akun ini sudah jauh di atas target pemain gratisan.", "The Switch Gachas screen shows each region's completion. This account is far past a free player's target.")],
    }),
    b("Urutan menaikkan Relic", "The order to raise Relics", "Lengkapi dulu semua Relic, baru awaken Relic biru satu wilayah demi satu.", "Own every Relic first, then awaken the blue Relics one region at a time.", {
      butir: [
        ["Bintang tambahan saja hasilnya kecil.", "Extra stars alone give little."],
        ["Relic yang sudah awaken memberi stat sekitar dua kali versi bintang 5. Relic khusus seperti Relic ore pengecualian.", "An awakened Relic gives about twice the stats of the 5-star version. Special ones such as the ore Relic are an exception."],
        ["Mengawaken semua biru di satu wilayah bisa menghabiskan 150.000 Dawnium atau lebih. Selesaikan semuanya, atau berhenti di salinan pertama.", "Awakening every blue in one region can cost 150,000 Dawnium or more. Finish it, or stop at the first copies."],
      ],
    }),
    b("Elemen mana yang dinaikkan", "Which element to level", "Naikkan kelimanya merata, karena Resonance mengikuti yang terendah. Fokus elemen cuma berlaku untuk Element Gacha.", "Level all five evenly, because Resonance follows the lowest. An element focus only matters for the Element Gacha.", {
      butir: [
        ["Sorcerer: Light dan Fire. Archmage di Season 1: Light, Fire, Wind, lalu Water.", "Sorcerer: Light and Fire. Archmage in Season 1: Light, Fire, Wind, then Water."],
        ["Duelist: Fire dan Dark. Knight: Light dan Water. Sage: Dark.", "Duelist: Fire and Dark. Knight: Light and Water. Sage: Dark."],
        ["Kalau dapat jaminan Legendary atau Mythic, pilih elemen dengan stat yang kamu cari atau yang paling belum lengkap.", "For a guaranteed Legendary or Mythic pick the element with the stats you want, or your least complete one."],
      ],
    }),
    b("Berhenti sebelum wilayah baru", "Stop before a new region", "Berhenti menarik sekitar dua minggu sebelum wilayah baru dibuka.", "Stop pulling about two weeks before a new region opens.", {
      butir: [
        ["Loong Haven I di awal season, II sekitar Cloudcrest Temple.", "Loong Haven I at the start of the season, II around Cloudcrest Temple."],
        ["Aethyris I di awal, II sekitar Riftwatch Fortress, III sekitar Temple of Order.", "Aethyris I at the start, II around Riftwatch Fortress, III around Temple of Order."],
      ],
    }),
    b("Urutan membuka peti di wilayah baru", "What to open first in a new region", "Shard acak dulu, lalu Auroral Badge, dan peti pilihan paling akhir. Dengan urutan ini duplikatnya lebih sedikit.", "Random shards first, then Auroral Badges, and selection chests last. This order gives you fewer duplicates."),
    b("Destiny Fruit untuk Relic terakhir", "Destiny Fruits for the last Relics", "Kalau tinggal 1-3 Relic biru yang kurang, cari dengan Destiny Fruit di wilayahnya. Goddess Statue terdekat atau galeri Relic menunjukkan apa yang bisa keluar di sana.", "When only 1-3 blue Relics are missing, use Destiny Fruits in their area. The nearest Goddess Statue or the Relic gallery shows what can appear.", {
      butir: [
        ["Hitungan satu pemain: satu biru tertentu 1,6%, ungu 0,5%, Legendary 0,15%.", "One player's count: a specific blue 1.6%, purple 0.5%, Legendary 0.15%."],
        ["Destiny Fruit juga bisa memanggil Molly.", "Destiny Fruits can also bring Molly."],
      ],
    }),
    b("Pasang Relic yang mana", "Which Relics to equip", "Simpan beberapa loadout. Yang berisi EXP dan resource jadi bawaan di Home, sisanya dipilih di layar pertarungan.", "Keep several loadouts. The one with EXP and resources is your default at Home, and you pick the others on the fight screen.", {
      butir: [
        ["Lima loadout dari satu panduan: Resource, PvP, dungeon harian, Mirage dan Bond, serta Crucible.", "Five loadouts from one guide: Resource, PvP, daily dungeon, Mirage and Bond, and Crucible."],
        ["Di dungeon harian pasang Lucky Statue, karena gear dan shard yang jatuh lebih banyak.", "In daily dungeons wear the Lucky Statue, because more gear and shards drop."],
        ["Di Crucible pasang Relic dengan 15% damage tambahan ke bos saat itu.", "In the Crucible wear the Relic with 15% bonus damage to the current boss."],
      ],
    }),
    b("Stat Relic per peran", "Relic stats by role", "Tekan panah di kanan atas lalu saring dengan Special Stats supaya cepat ketemu.", "Tap the arrow at the top right and filter by Special Stats to find them fast.", {
      butir: [
        ["Damage: Crit Rate sampai 100-120%, Damage Boost, Crit Damage, Accuracy, lalu Physical Mastery. Itu urutan AsuraBlade untuk Duelist.", "Damage: Crit Rate up to 100-120%, Damage Boost, Crit Damage, Accuracy, then Physical Mastery. That is AsuraBlade's order for Duelists."],
        ["Knight bertahan: Block Rate, DEF, DMG RES, HP.", "Defensive Knight: Block Rate, DEF, DMG RES, HP."],
        ["Knight menyerang: Crit, Accuracy, ATK, Speed.", "Attacking Knight: Crit, Accuracy, ATK, Speed."],
      ],
    }),
    b("Relic untuk dipajang Archmage", "Relics on display for an Archmage", "Dari satu panduan, sampai wilayah Aqualis.", "From one guide, up to the Aqualis region.", {
      butir: [
        ["Light: Luminous Edict, Crown of Unbinding, Thunder Wraith, Yata Luminary Mirror.", "Light: Luminous Edict, Crown of Unbinding, Thunder Wraith, Yata Luminary Mirror."],
        ["Fire: Everburn Throne, Hellbloom Delusion, Crimson Agate, Scarlet Cannon.", "Fire: Everburn Throne, Hellbloom Delusion, Crimson Agate, Scarlet Cannon."],
      ],
    }),
    b("Shard Relic universal", "Universal Relic shards", "Shard cuma bisa dibongkar kalau Relic-nya sudah bintang 5. Hitung dulu, karena kelebihannya bisa terbuang.", "You can only dismantle shards once that Relic has 5 stars. Count first, or you lose some.", {
      butir: [
        ["Hasilnya shard universal dengan rarity yang sama.", "You get universal shards of the same rarity."],
        ["Menukarnya ke rarity lebih tinggi disebut rugi.", "Turning them into a higher rarity is called a bad deal."],
      ],
    }),
  ],
};

const fantomon = {
  judul: n("Fantomon dan Companion", "Fantomons and Companions"),
  ket: n(
    "Skill Prismora dari poster resminya. Pilihan Fantomon dan Companion dari pemain Season 1 sampai 4.",
    "Prismora's skills come from the official poster. Fantomon and Companion picks come from players in Seasons 1 to 4.",
  ),
  baris: [
    b("Fantomon Mythic pertama", "Your first Mythic Fantomon", "Nyxarchon untuk damage, Aegiswing untuk Knight dan healer. Bentuk bayi butuh 60 kristal, dewasa 60 lagi di Season 2.", "Nyxarchon for damage, Aegiswing for Knights and healers. The baby form takes 60 crystals, the adult another 60 in Season 2.", {
      butir: [
        ["Kelas damage dengan modal ringan: Nyxarchon bayi dulu, lalu Pandarial dewasa.", "Damage classes on a light budget: baby Nyxarchon first, then adult Pandarial."],
        ["Pemain dengan modal besar: Nyxarchon dewasa, lalu Pandarial dewasa.", "Bigger budgets: adult Nyxarchon, then adult Pandarial."],
        ["Penulis panduan Duelist lebih suka Nyxarchon sebagai tujuan utama, dan memakai Pandarial cuma untuk skill-nya.", "The Duelist guide author prefers Nyxarchon as the main goal and uses Pandarial only for its skill."],
      ],
    }),
    b("Apa yang dilakukan Nyxarchon dan Pandarial", "What Nyxarchon and Pandarial do", "Nyxarchon memberi Crit Rate dan Accuracy dan menurunkan DEF musuh. Pandarial membuat skill keluar satu ronde lebih cepat.", "Nyxarchon gives Crit Rate and Accuracy and lowers enemy DEF. Pandarial makes your skills come one round earlier.", {
      butir: [
        ["PvP dan bos dengan Block Rate tinggi: Nyxarchon, karena Accuracy menentukan.", "PvP and bosses with high Block Rate: Nyxarchon, because Accuracy decides."],
        ["PvE biasa dan gelombang panjang: Pandarial.", "Normal PvE and long waves: Pandarial."],
        ["Melawan Chaos Tyrant di Season 2, satu panduan meminta cukup satu Nyxarchon di tim dan tanpa Pandarial.", "Against Chaos Tyrant in Season 2, one guide wants a single Nyxarchon in the team and no Pandarial."],
      ],
    }),
    b("Menunggu Pandarial", "Waiting for Pandarial", "Tarikan Fantomon boleh dipakai sekarang, karena makanan dan bahannya berguna untuk Aptitude. Yang disimpan kristal Mythic-nya.", "You can use Fantomon pulls now, because the food and materials help your Aptitude pages. What you save are the Mythic crystals.", {
      butir: [
        ["Pandarial datang sekitar Cloudcrest Temple dan Bladeshire di Season 2.", "Pandarial arrives around Cloudcrest Temple and Bladeshire in Season 2."],
        ["Prismora datang di hari ke-46 season Aethyris.", "Prismora arrives on day 46 of the Aethyris season."],
      ],
    }),
    b("Slot utama dan cadangan", "Main and sub slots", "Fantomon di slot utama memberi 100% stat, tiga slot cadangan 50%, dan sisanya 20%.", "The Fantomon in the main slot gives 100% of its stats, the three sub slots 50% and the rest 20%.", {
      butir: [
        ["Skill yang dipakai boleh dari Fantomon lain. Contoh: Nyxarchon di slot utama untuk Crit dan Accuracy, Pandarial yang turun ke pertarungan.", "The skill can come from another Fantomon. Example: Nyxarchon in the main slot for Crit and Accuracy, with Pandarial deployed."],
        ["Mulai dengan satu tiap jenis, damage, tank, dan support, plus satu lagi sesuai peranmu. Bahan Aptitude tiap jenis terpisah.", "Start with one of each type, damage, tank and support, plus one more for your own role. Aptitude materials are separate per type."],
      ],
      foto: [g("slot-fantomon", "Slot utama 100% dan tiga slot cadangan 50% di Fantomon List.", "The main slot at 100% and three sub slots at 50% in the Fantomon List.")],
    }),
    b("Prismora", "Prismora", "Fantomon support Mythic dari Season 3. Skill pasifnya, Clear Heart, menyelamatkan teman yang kena damage mematikan.", "A Mythic support Fantomon from Season 3. Its passive, Clear Heart, saves an ally from lethal damage.", {
      butir: [
        ["Kamu dapat Purity di awal pertarungan, yang menahan satu ailment atau debuff.", "You get Purity at battle start, which blocks one ailment or debuff."],
        ["Tiap Technique heal atau buff menambah 1 tumpukan Prismatic Gleam, sampai 4. Di tumpukan ke-4 Clear Heart aktif, sekali per pertarungan.", "Each healing or buff Technique adds 1 stack of Prismatic Gleam, up to 4. At 4 stacks Clear Heart starts, once per battle."],
        ["Teman pertama yang kena damage mematikan bertahan dengan 1 HP dan memulihkan 20% HP yang hilang, dan action bar-mu maju 30%.", "The first ally to take lethal damage survives with 1 HP and restores 20% of the lost HP, and your action moves up 30%."],
      ],
    }),
    b("Fantomon per peran", "Fantomons by role", "Bentuk dewasa muncul di pertarungan sebagai unit sendiri mulai Season 2.", "From Season 2 the adult form can appear in battle as its own unit.", {
      butir: [
        ["Knight: Aegiswing untuk menahan serangan, Pandarial kedua, Nyxarchon untuk damage, Prismora untuk PvP.", "Knight: Aegiswing for tanking, Pandarial second, Nyxarchon for damage, Prismora for PvP."],
        ["Kelas damage yang masih memakai Legendary: Zeioletus dan Kels, Terragon sebagai tank, Sylvaerie sebagai support.", "Damage classes still on Legendaries: Zeioletus and Kels, Terragon as tank, Sylvaerie as support."],
        ["Chomusuke berguna untuk support karena menurunkan DEF musuh 15%.", "Chomusuke is useful for support because it lowers enemy DEF by 15%."],
      ],
      foto: [g("mumpkin", "Mumpkin, Fantomon yang dikenalkan bersama event Halloween, dalam bentuk bayi dan dewasa.", "Mumpkin, a Fantomon introduced around Halloween, as a baby and an adult.")],
    }),
    b("Aptitude", "Aptitude", "Halaman 1 murah dan berakhir dengan stat khusus seperti Block, Crit, atau damage, jadi kerjakan di semua Fantomon. Mulai halaman 4 harganya naik tajam.", "Page 1 is cheap and ends with a special stat such as Block, Crit or damage, so do it on every Fantomon. From page 4 the cost rises steeply.", {
      butir: [
        ["Aptitude bisa direset gratis dan bahannya kembali.", "You can reset Aptitude for free and get the materials back."],
        ["Season 4 menambah halaman 8. Di Nyxarchon satu halaman memberi 1,68% Crit Rate dan Accuracy.", "Season 4 adds page 8. On Nyxarchon a page gives 1.68% Crit Rate and Accuracy."],
      ],
    }),
    b("Biaya skill Fantomon Mythic", "Cost of a Mythic Fantomon's skills", "Satu skill dari Legendary sampai Immortal butuh 480 shard, jadi 1.440 untuk ketiganya. 60 kristal memberi 120 shard.", "One skill from Legendary to Immortal takes 480 shards, so 1,440 for all three. 60 crystals give 120 shards.", {
      butir: [
        ["Ke Mythic 120, ke Divine 120, ke Immortal 240.", "To Mythic 120, to Divine 120, to Immortal 240."],
        ["Ini hitungan satu panduan. Pemain lain menghitung sekitar 1.300 untuk ketiganya.", "This is one guide's count. Another player came to about 1,300 for all three."],
      ],
    }),
    b("Fantomon Resonance di Season 4", "Fantomon Resonance in Season 4", "Terbuka saat karaktermu mencapai level 180 menurut panduan Duelist. Satu pemain menyebut level Fantomon juga harus 180, dan itu dibatasi Rank. Pemain dengan skill Immortal melaporkan tambahan sampai 20 juta Power, yang lain sekitar 2 juta.", "It opens when your character reaches level 180, according to the Duelist guide. One player says the Fantomon level must be 180 too, and that is capped by your Rank. Players with Immortal skills reported up to 20 million extra Power, others about 2 million."),
    b("Mendapatkan Companion", "Getting Companions", "Selain Akane, Companion tidak bergabung lewat story. Kamu butuh jurnalnya dari Commission.", "Apart from Akane, Companions don't join through the story. You need their journal from Commissions.", {
      butir: [
        ["Satu pemain mengingat peluangnya sekitar 4,5% untuk Companion biasa dan 1,5% untuk premium.", "One player remembers the chance as about 4.5% for normal and 1.5% for premium Companions."],
        ["Stat Companion permanen dan tidak pernah direset, jadi semuanya layak dikumpulkan.", "Companion stats are permanent and never reset, so all of them are worth collecting."],
      ],
      foto: [g("belric", "Belric, karakter Season 4 yang dikenalkan 29 Desember.", "Belric, a Season 4 character introduced on 29 December.")],
    }),
    b("Affection Companion", "Companion affection", "Bawa semua Companion ke level 20 dulu, baru fokus ke yang utama.", "Bring every Companion to level 20 first, then focus on your main ones.", {
      butir: [
        ["Damage Boost atau DMG RES terbuka di level 20 dan 70.", "Damage Boost or DMG RES comes at level 20 and 70."],
        ["Di level 100 dispatch bisa Major Success dengan hadiah dua kali lipat.", "At level 100 a dispatch can be a Major Success with double rewards."],
        ["Hadiah bertanda hati memberi affection 20-30% lebih banyak.", "A gift with a heart on it gives 20-30% more affection."],
      ],
    }),
    b("Companion untuk kelas damage", "Companions for damage classes", "Utamakan yang memberi Crit Rate dan Damage Boost, 2% masing-masing di level maksimum.", "Go first for those with Crit Rate and Damage Boost, 2% each at max level.", {
      butir: [
        ["Mateo, Naira, Mio, Reina, Ming, Sylvia, Eiichi, Qin, Karlos, dan Wuji.", "Mateo, Naira, Mio, Reina, Ming, Sylvia, Eiichi, Qin, Karlos and Wuji."],
        ["Setelah itu Accuracy dan Damage Boost: Akane, Hermes, Carol, dan Jiangwang.", "Then Accuracy and Damage Boost: Akane, Hermes, Carol and Jiangwang."],
      ],
    }),
    b("Tim Companion di Bond Odyssey", "Companion teams in Bond Odyssey", "Kalau nyaris lolos, bawa tank yang bisa taunt seperti Gerald atau Triumph Karlos, dan Astrid sebagai healer karena bisa menghidupkan lagi. Untuk stage 3-1 ke atas satu pemain memakai Triumph Karlos atau Hui dengan Suimo dan Ming.", "If you just miss a stage, bring a taunting tank such as Gerald or Triumph Karlos, and Astrid as healer because she can revive. From stage 3-1 one player uses Triumph Karlos or Hui with Suimo and Ming."),
  ],
};

const jelajah = {
  judul: n("Cart, patung, dan bahan langka", "Cart, statues and rare materials"),
  ket: n(
    "Dari tips resmi dan panduan Cart, bahan masak, serta Grand Treasure Hunt buatan pemain.",
    "From official tips and player guides on the Cart, ingredients and the Grand Treasure Hunt.",
  ),
  baris: [
    b("Urutan menaikkan Cart", "Cart upgrade order", "Tips resminya: semua resource ke Lv. 10, lalu Wood dan Stone. Setelah itu pemain terbagi dua.", "The official tip is every resource to Lv. 10, then Wood and Stone. After that players split into two camps.", {
      butir: [
        ["Wood dan Stone sampai batas, lalu gold, sand, ore, dan terakhir essence serta makanan Fantomon.", "Wood and Stone to the cap, then gold, sand, ore, and last essence and Fantomon food."],
        ["Gold dulu, supaya bisa lebih sering refresh Vendor Booth.", "Gold first, so you can refresh the Vendor Booth more often."],
      ],
      foto: [g("cart", "Hasil per jam tiap resource di Cart satu pemain, semua di Lv. 180.", "Hourly output of one player's Cart, with every resource at Lv. 180.")],
    }),
    b("Batas level Cart", "Cart level cap", "Batasnya mengikuti Blessing Level dari Goddess Statue di story utama. Hasil idle penuh setelah 36 jam.", "The cap follows your Blessing Level from the main story's Goddess Statues. Idle rewards fill up after 36 hours.", {
      butir: [
        ["Season 4: batas akhirnya 254 menurut satu pemain, dan patung yang terbuka di level 170 menaikkannya dari 204 ke 212.", "Season 4: the final cap is 254 according to one player, and the statue that opens at level 170 lifts it from 204 to 212."],
        ["Rencana pemain yang sama untuk Season 4: gold, Stone, lalu Wood.", "The same player's Season 4 plan: gold, Stone, then Wood."],
      ],
    }),
    b("Statue of Witch", "Statue of Witch", "Sentuh sekali sehari. Hasilnya bisa bagus atau buruk.", "Touch it once a day. The result can be good or bad.", {
      butir: [
        ["Bagus: 1 atau 10 Stellatie.", "Good: 1 or 10 Stellaties."],
        ["Buruk: satu stat turun 50%, atau kutukan berat untuk satu pertarungan. Jadi sentuh sebelum pertarungan mudah, bukan sebelum bos.", "Bad: one stat drops 50%, or a heavy curse for one battle. So touch it before an easy fight, not before a boss."],
      ],
    }),
    b("Patung lain di map", "Other statues on the map", "Tiap patung menaikkan satu stat untuk satu pertarungan saja: serangan, HP, DEF, Speed, atau crit. Pakai tepat sebelum bos atau pertarungan sulit.", "Each one raises a single stat for one battle only: attack, HP, DEF, Speed or crit. Use them right before a boss or a hard fight."),
    b("Destiny Fruit: simpan atau pakai", "Destiny Fruits: save or use", "Simpan sampai Relic terbuka di sekitar level 30, lalu pakai di wilayah yang Relic birunya masih kurang.", "Save them until Relics open around level 30, then use them where a blue Relic is missing.", {
      butir: [
        ["Banyak pemain menyimpan sekitar 300 untuk event. Lucky Bingo pernah meminta 200.", "Many players keep about 300 for events. Lucky Bingo once asked for 200."],
        ["Di Harpadia buah ini juga memanggil monster Monster Conquest, yang bisa memberi Weapon Visage.", "In Harpadia they also summon Monster Conquest monsters, which can drop Weapon Visages."],
      ],
    }),
    b("Molly dan Mysterious Merchant", "Molly and the Mysterious Merchant", "Mereka datang ke Home-mu lewat Destiny Exploration. Cari barang dengan diskon besar, tapi hati-hati: tips resminya bilang ada tawaran yang tidak seperti kelihatannya.", "They come to your Home through Destiny Exploration. Look for big discounts, but take care: the official tip says some deals are not what they seem.", {
      butir: [
        ["Buka tokonya dan pakai tombol di sampingnya untuk menyuruhnya pergi, supaya yang berikutnya bisa datang.", "Open the shop and use the side button to send the merchant away, so the next one can come."],
        ["Teman dengan ikon toko punya pedagang juga. Tawaran hariannya bisa dibeli sampai 10 kali seminggu.", "Friends with a shop icon have a merchant too. You can buy their daily deal up to 10 times a week."],
      ],
    }),
    b("Grand Treasure Hunt: biaya", "Grand Treasure Hunt: cost", "Lima level hadiahnya butuh 240, 400, 600, 800, dan 1.200 Energy, total 3.240. Energy tidak hangus, dan ronde baru mulai tiap minggu.", "Its five reward levels cost 240, 400, 600, 800 and 1,200 Energy, 3,240 in total. Energy never expires, and a new round starts every week.", {
      butir: [
        ["Pemain gratisan dapat sekitar 2.240 Energy seminggu, jadi lewati satu ronde dan ambil level 5 di ronde berikutnya.", "A free player earns about 2,240 Energy a week, so skip one round and take level 5 in the next."],
        ["Jangan beli level 1-4 kalau tidak sampai level 5.", "Don't buy levels 1-4 if you won't reach level 5."],
      ],
    }),
    b("Grand Treasure Hunt: ambil yang mana", "Grand Treasure Hunt: what to take", "Utamakan tiap ronde Lucky Statue, lalu Primal Gem yang menggandakan gem, lalu Relic EXP.", "Put every Lucky Statue round first, then the Primal Gem, which doubles gems, then the EXP Relic.", {
      butir: [
        ["Empat ronde berulang: Relic pilihan, Relic resource, skill kelas pilihan, Relic produksi.", "Four rounds repeat: a Relic of choice, a resource Relic, a class skill of choice, a production Relic."],
        ["Lucky Statue di Season 1 dan 2: fase 2, 6, 10, dan 14. Primal Gem: fase 4, 8, dan 12.", "Lucky Statue in Seasons 1 and 2: phases 2, 6, 10 and 14. Primal Gem: phases 4, 8 and 12."],
        ["Di Season 3 Lucky Statue ada di fase 18, 22, 26, dan 30, Primal Gem di 16, 20, 24, dan 28.", "In Season 3 the Lucky Statue is in phases 18, 22, 26 and 30, the Primal Gem in 16, 20, 24 and 28."],
      ],
    }),
    b("Batas ambil bahan per hari", "Daily gathering limits", "Dihitung pemain, dan direset tiap hari.", "Counted by players, and reset every day.", {
      butir: [
        ["20 bahan biasa dan 10 bahan langka.", "20 common and 10 rare ingredients."],
        ["4 atau 5 Refined Ore dan 4 atau 5 bahan Epic. Pemain mencatat angka yang berbeda.", "4 or 5 Refined Ores and 4 or 5 Epic ingredients. Players report different numbers."],
        ["Loong Haven dan Aethyris punya gumpalan gem di map, 5 per hari. Pasang Relic yang menggandakan gem sebelum mengambilnya.", "Loong Haven and Aethyris have gem clusters on the map, 5 a day. Wear the Relic that doubles gems before you collect them."],
      ],
    }),
    b("Lokasi Cobalt Bird Egg di Verdantglade", "Cobalt Bird Egg locations in Verdantglade", "Bahan Epic, dengan koordinat map dari satu panduan pemain. Angka Romawi adalah nomor areanya.", "An Epic ingredient, with map coordinates from one player guide. The Roman numeral is the area number.", {
      butir: [
        ["I (185,125), II (195,98), III (145,84), IV (159,94), VI (117,135).", "I (185,125), II (195,98), III (145,84), IV (159,94), VI (117,135)."],
        ["VII (87,115), VIII (124,90), IX (136,68), XI (80,56), XIII (52,76).", "VII (87,115), VIII (124,90), IX (136,68), XI (80,56), XIII (52,76)."],
        ["XV (44,115), XVI (19,138), XVII (67,145).", "XV (44,115), XVI (19,138), XVII (67,145)."],
      ],
    }),
    b("Masak atau jual bahannya", "Cook or sell ingredients", "Satu panduan gratisan menjual semua bahan dan memakai Dawnium-nya. Pemain lain menyimpan yang ungu ke atas untuk dish yang memberi bonus permanen.", "One free player guide sells every ingredient and uses the Dawnium. Others keep purple and better ones for dishes with a permanent bonus."),
    b("Membeli Material Realm tambahan", "Buying extra Material Realms", "Pemain menulisnya sebagai empat angka, satu untuk tiap realm.", "Players write it as four numbers, one for each realm.", {
      butir: [
        ["Gratisan dan ringan: 2222 atau 4224. Menengah: 4444 atau 6446.", "Free and light: 2222 or 4224. Medium: 4444 or 6446."],
        ["Di atas itu, menarik Relic lebih menguntungkan.", "Above that, pulling Relics is the better buy."],
        ["Sejak Aethyris ada Quick Purchase, untuk membeli sampai 4 jenis sekaligus. Cek dulu jumlah yang tersimpan.", "From Aethyris on there is Quick Purchase, which buys up to 4 types at once. Check the saved amounts first."],
      ],
    }),
  ],
};

const dungeon = {
  judul: n("Dungeon, bos, dan Split Mirage", "Dungeons, bosses and Split Mirage"),
  ket: n(
    "Urutan dungeon dari pengumuman resmi, angka Power dan formasi dari pemain.",
    "The dungeon order comes from official posts, Power numbers and formations from players.",
  ),
  baris: [
    b("Urutan dungeon", "Dungeon order", "Tanggal bukanya mengikuti umur servermu.", "Opening dates depend on your server's age.", {
      butir: [
        ["Cinder Ridge: Mecha Summit.", "Cinder Ridge: Mecha Summit."],
        ["Aqualis: Ocean Palace Ruins, Aquorigin Shrine, Hellhold.", "Aqualis: Ocean Palace Ruins, Aquorigin Shrine, Hellhold."],
        ["Loong Haven: Demonseal Gorge, Warlord's Rest, Cloudcrest Temple, Bladeshire, Celestship.", "Loong Haven: Demonseal Gorge, Warlord's Rest, Cloudcrest Temple, Bladeshire, Celestship."],
        ["Aethyris: Crystal Spiral Tree, Eternal Garden, Riftwatch Fortress, Court of Purification, Temple of Order, Sunspire, Regal Lair.", "Aethyris: Crystal Spiral Tree, Eternal Garden, Riftwatch Fortress, Court of Purification, Temple of Order, Sunspire, Regal Lair."],
        ["Harpadia: Clockwork Spire, sejauh ini.", "Harpadia: Clockwork Spire so far."],
      ],
    }),
    b("Power yang benar-benar dibutuhkan", "The Power you really need", "Angka di layar terlalu rendah kalau semua anggota tim baru pas mencapainya. Siapkan lebih, atau bawa satu pemain kuat.", "The number on screen is too low if everybody only just reaches it. Bring more, or one strong player.", {
      butir: [
        ["Dungeon terakhir Season 3 menurut pemain: sekitar 180 juta di Hard dan 350 juta di Abyss. Angka 250 juta disebut untuk Nightmare oleh satu pemain dan untuk Purgatory oleh yang lain.", "Last dungeon of Season 3 according to players: about 180 million on Hard and 350 million on Abyss. One player gives 250 million for Nightmare, another for Purgatory."],
        ["Tim yang menyelesaikan Abyss itu melaporkan 370-480 juta per pemain.", "Teams that cleared that Abyss reported 370-480 million per player."],
        ["Dungeon terakhir Season 4 menurut dua pemain, masing-masing satu angka: sekitar 630 juta di Nightmare, 860 juta di Abyss.", "Last dungeon of Season 4 according to two players, one number each: about 630 million on Nightmare, 860 million on Abyss."],
      ],
    }),
    b("Enam run di hari dungeon baru", "Six runs on a new dungeon's first day", "Trik yang banyak dipakai sehari sebelum dungeon baru dibuka.", "A trick many players use the day before a new dungeon opens.", {
      langkah: [
        ["Beli dua run tambahan hari ini, tapi jangan dimainkan.", "Buy the two extra runs today, but don't play them."],
        ["Besok jatahmu tampil 4/2.", "Tomorrow your counter shows 4/2."],
        ["Beli dua lagi, jadi ada 6 run untuk dungeon baru.", "Buy two more, so you have 6 runs for the new dungeon."],
      ],
    }),
    b("Butuh Knight dan Sage atau tidak", "Do you need a Knight and a Sage?", "Di Normal cukup damage dan main cepat. Mulai Nightmare kebanyakan tim mencari satu Knight dan satu Sage.", "On Normal damage and speed are enough. From Nightmare on most teams want one Knight and one Sage."),
    b("Regal Lair di Abyss", "Regal Lair on Abyss", "Sampai 6 bos elite per lantai, lalu dua Chaos Tyrant di lantai terakhir. Tim yang mengejar shard lebih untung di Purgatory.", "Up to 6 elite bosses per floor, then two Chaos Tyrants on the last one. Teams after shards do better in Purgatory.", {
      butir: [
        ["Formasi satu tim: Knight di tengah baris depan, Duelist di kiri baris kedua, Sage di kolom kedua baris ketiga, Sorcerer di pojok kiri belakang.", "One team's formation: Knight in the middle of the front row, Duelist left in the second row, Sage in the second column of the third row, Sorcerer in the back left corner."],
        ["Lewat jalur tengah dan kalahkan musuh kiri dulu.", "Take the middle path and kill the enemies on the left first."],
        ["Chaos Tyrant kiri menyerang seluruh map, jadi habisi dia dulu dan tetap di tengah atau kiri.", "The left Chaos Tyrant hits the whole map, so kill it first and stay in the middle or on the left."],
      ],
    }),
    b("Accuracy di akhir season", "Accuracy late in a season", "Bos dan elite mencapai sekitar 50% Block Rate di akhir Season 3. Kalau damage-mu tiba-tiba turun, tambahkan Accuracy.", "Bosses and elites reach about 50% Block Rate late in Season 3. If your damage suddenly drops, add Accuracy."),
    b("Istilah hadiah dungeon", "Dungeon reward terms", "Dua bonus Astral Pact yang sering salah dimengerti.", "Two Astral Pact bonuses people often misread.", {
      butir: [
        ["Ascension rate: gear yang jatuh bisa naik satu rarity. Isi petinya tidak berubah.", "Ascension rate: a dropped piece can come out one rarity higher. It doesn't change the chest."],
        ["2x Rating Reward Rate: peti bisa memberi hadiahnya dua kali. Shard dobel sering, gear dobel jarang.", "2x Rating Reward Rate: a chest can give its reward twice. Double shards are common, double gear is rare."],
        ["Di Season 1 gear merah jatuh di bawah 1% di Hard, dan shard-nya baru ada mulai Nightmare.", "In Season 1 red gear drops under 1% of the time on Hard, and its shards start on Nightmare."],
      ],
    }),
    b("Jangan cuma numpang", "Don't just tag along", "Pemain yang masuk tanpa skill, atau membiarkan HP rendah tanpa heal, bisa dilaporkan dari layar hasil dan ditahan sementara dari matchmaking. Anggota tim jadi tidak bisa saling melaporkan.", "Players who enter without skills or stay at low HP without healing can be reported on the results screen and get a temporary matchmaking suspension. Premade teammates can't report each other."),
    b("Chaos Invasion", "Chaos Invasion", "Damage dihitung per kelas. Cara terbaik: 4 pemain, 4 run, satu penyerang utama dan tiga pendukung, lalu bergantian.", "Damage is ranked per class. The best way: 4 players and 4 runs, one main damage dealer and three supporters, then take turns.", {
      butir: [
        ["Campur kelasnya, dan semua memakai buff damage tim dan debuff.", "Mix the classes, and let everyone use team damage buffs and debuffs."],
        ["Companion tidak bisa ikut. Main sendiri cuma untuk uji coba.", "Companions can't join. Solo runs are only for testing."],
        ["Di tokonya utamakan Relic Primal Forge, yang menambah ore dari Cart. Kalau mata uangnya belum cukup, simpan untuk event berikutnya.", "In the shop go for the Primal Forge Relic, which adds ore from the Cart. If you can't afford it, keep the currency for the next event."],
      ],
    }),
    b("Melawan Chaos Tyrant", "Fighting Chaos Tyrant", "Decoy Clone milik Sage di dekat bos membuat serangan area kena dua target.", "A Sage's Decoy Clone near the boss lets area attacks hit two targets.", {
      butir: [
        ["Conqueror: Hunter's Judgment menarik clone ke arahmu, lalu Sunset Sword, Flickering Blade, dan Eclipse Slash.", "Conqueror: Hunter's Judgment pulls the clone to you, then Sunset Sword, Flickering Blade and Eclipse Slash."],
        ["Sebelum masuk, ambil buff serangan dari patung dan makan dish serangan.", "Before you enter, take a statue's attack buff and eat an attack dish."],
        ["Pemakai Desperate Valor menurunkan HP ke bawah 20% dulu di pertarungan kecil untuk membawa 5 tumpukan.", "Desperate Valor users first drop below 20% HP in small fights to bring 5 stacks."],
      ],
    }),
    b("Split Mirage", "Split Mirage", "Dimainkan berdua dengan jalur kelas yang berbeda, lewat Matchmaking atau Team Up. Gem harian tergantung gelombang tertinggi yang kamu lewati, dan monsternya berganti berkala.", "Played in pairs from different class branches, through Matchmaking or Team Up. Your daily Gems depend on the highest wave you cleared, and the monsters rotate.", {
      foto: [g("mirage", "Split Mirage di gambar resmi Season 2.", "Split Mirage in the official Season 2 art.")],
    }),
    b("Conquest: ikut di tengah pertarungan", "Conquest: joining mid-fight", "Semua pemain mendapat United We Stand, yang memotong damage 99% selama 3 giliran pertama. Jadi bergabung belakangan tidak lagi langsung mati.", "Everyone gets United We Stand, which cuts damage taken by 99% for the first 3 turns. So joining late no longer kills you at once."),
  ],
};

const season = {
  judul: n("Season, Primostar, dan Guild", "Seasons, Primostars and Guilds"),
  ket: n(
    "Aturan season dan Server Rally dari pengumuman resmi, target dan jadwal menyimpan dari pemain.",
    "Season and Server Rally rules come from official posts, targets and saving plans from players.",
  ),
  baris: [
    b("Kapan season berganti", "When the season changes", "Tanggalnya mengikuti umur server. Buka Telescope di Home: milestone pertama menunjukkan tanggal server dibuka. Tanggal season berikutnya baru muncul sekitar 7 hari sebelumnya.", "The date depends on your server's age. Open the Telescope at Home: the first milestone shows when the server opened. The next season's date only appears about 7 days before.", {
      butir: [
        ["Season 1: hari ke-12 sampai 47.", "Season 1: day 12 to 47."],
        ["Season 2: sekitar dua bulan.", "Season 2: about two months."],
        ["Season 3: sekitar tiga setengah bulan di server pertama, dari 7 September sampai 19 Desember.", "Season 3: about three and a half months on the first servers, from 7 September to 19 December."],
      ],
    }),
    b("Yang hilang dan yang tetap", "What you lose and what stays", "Level dasar tetap. Level season, yang berwarna hijau, diubah jadi nilai rating lalu Primostar.", "Base levels stay. Season levels, shown in green, are turned into rating points and then Primostars.", {
      butir: [
        ["Gold, sand, ore, dan essence yang belum dipakai tetap ada.", "Unspent gold, sand, ore and essence stay."],
        ["Bonus season di gear lama mati, tapi gear-nya tetap kamu punya. Season Gear Showcase terkunci.", "Season bonuses on old gear stop, but you keep the gear itself. The Season Gear Showcase locks."],
      ],
    }),
    b("Target Primostar", "Primostar targets", "Primostar membuka bonus permanen di Astral Pact. Pemain biasanya mengejar angka tertentu, lalu berhenti.", "Primostars unlock permanent bonuses in the Astral Pact. Players usually aim for a certain number and then stop.", {
      butir: [
        ["Season 1: 72, 88, 104, lalu 128 sebagai target umum pemain gratisan. Yang sangat aktif bisa 140-152.", "Season 1: 72, 88, 104, then 128 as the usual free player target. Very active players can reach 140-152."],
        ["Season 3: 2.880, karena memberi +2% EXP. Langkah EXP berikutnya di 3.440 jauh lebih berat.", "Season 3: 2,880, because it gives +2% EXP. The next EXP step at 3,440 is much harder."],
        ["Target Season 4 belum kami temukan.", "We haven't found a Season 4 target yet."],
      ],
    }),
    b("Rating SSS di Season 1", "SSS rating in Season 1", "Nilai season dihitung dari lima bagian: karakter, skill, Relic, Fantomon, dan gear.", "The season score has five parts: character, skills, Relics, Fantomons and gear.", {
      butir: [
        ["SSS untuk gear butuh sekitar 15.000 poin, misalnya 2 gear Divine dan 3 Mythic dari Hellhold.", "SSS for gear takes about 15,000 points, for example 2 Divine and 3 Mythic pieces from Hellhold."],
        ["SSS keseluruhan bisa didapat tanpa SSS di gear.", "You can get SSS overall without SSS in gear."],
        ["128 Primostar kira-kira: karakter 124, skill 12, Fantomon 120, gear 125, Relic 12.", "128 Primostars take roughly: character 124, skills 12, Fantomons 120, gear 125, Relics 12."],
      ],
    }),
    b("Yang disimpan di akhir season", "What to save at the end of a season", "Setelah targetmu tercapai, berhenti belanja level season dan mulai menabung.", "Once you reach your target, stop buying season levels and start saving.", {
      butir: [
        ["Tarikan skill, setelah syarat kelas berikutnya terpenuhi.", "Skill pulls, once the next class requirement is met."],
        ["Tarikan Relic, setelah wilayahmu sekitar 70%.", "Relic pulls, once your regions stand at about 70%."],
        ["Jatah Material Realm, stamina, bahan rank up, dan satu gem cadangan untuk tiap slot gear.", "Material Realm attempts, stamina, rank-up materials and one spare gem per gear slot."],
        ["Tarikan Fantomon boleh dipakai kapan saja.", "Fantomon pulls can be used at any time."],
      ],
    }),
    b("Menyimpan EXP", "Saving EXP", "Terus kumpulkan EXP melewati Lv. 100 sepanjang season, karena level hijau dihitung untuk hadiah. Berhenti mengambil hasil Bed cuma sekitar 36 jam sebelum season baru.", "Keep collecting EXP past Lv. 100 all season, because green levels count for rewards. Only stop claiming the Bed about 36 hours before the new season."),
    b("Menyimpan stamina dengan Akane", "Saving stamina with Akane", "Menurut satu pemain, 13 hari menabung lewat Akane menghasilkan 1.200 stamina, cukup untuk 240 gumpalan gold. Di season baru pakai stamina biasa dulu, baru ambil sisanya dari Akane.", "According to one player, 13 days of saving through Akane give 1,200 stamina, enough for 240 gold clumps. In the new season use your normal stamina first, then collect the rest from Akane."),
    b("Awal Season 4 terasa lemah", "Season 4 starts weak", "Itu normal. Bonus season baru kembali di level 190, jadi sebelum itu skill-mu memukul lebih pelan daripada di akhir Season 3.", "That is normal. The season bonuses return at level 190, so until then your skills hit for less than at the end of Season 3."),
    b("Server Nexus", "Server Nexus", "Bukan penggabungan server. Server, Guild, dan Arena tetap terpisah. Yang dibagi map, Trading House, tim, dan chat.", "It is not a server merge. Servers, Guilds and the Arena stay separate. You share the map, the Trading House, teams and chat.", {
      butir: [
        ["Season 1: 2 server per Nexus. Season 2: 4 server.", "Season 1: 2 servers per Nexus. Season 2: 4 servers."],
        ["Tournament Nexus dimulai di Season 2: empat tim teratas dari tournament hari Sabtu di tiap server bertanding hari Minggu.", "The Nexus tournament starts in Season 2: the top four teams of each server's Saturday tournament play on Sunday."],
        ["Di Season 3 tournament biasa dan babak Nexus bergantian tiap minggu, dan mode 2v2 atau 4v4 berganti tiap dua minggu.", "In Season 3 the normal tournament and the Nexus round alternate every week, and the mode switches between 2v2 and 4v4 every two weeks."],
      ],
      foto: [g("nexus", "Pemain dari server lain bertemu di map setelah Server Nexus terbentuk.", "Players from other servers meet on the map once a Server Nexus forms.")],
    }),
    b("Server Rally di Season 4", "Server Rally in Season 4", "Dua server dipasangkan dari ujung yang berlawanan: 1 dengan 16, 2 dengan 15, dan seterusnya. Pemainnya bisa masuk Guild server pasangan dan berbagi satu ranking Arena.", "Two servers are paired from opposite ends: 1 with 16, 2 with 15 and so on. Players can join the partner server's Guilds and share one Arena ranking.", {
      butir: [
        ["Contoh resminya: 7000101 dengan 7000116.", "The official example: 7000101 with 7000116."],
        ["Hadiah Arena untuk peringkat yang sama lebih besar daripada di satu server.", "Arena rewards for the same rank are higher than on a single server."],
      ],
    }),
    b("Resource Heist", "Resource Heist", "Kamu dikirim ke Guild acak dan mengumpulkan resource dari Garden, Sheepfold, atau Roost. Makin lama, makin tinggi tingkat hadiahnya.", "You are sent to a random Guild and gather from its Garden, Sheepfold or Roost. The longer you stay, the higher the reward tier.", {
      butir: [
        ["Satu sesi butuh 1 permit, dan cuma satu tempat sekaligus.", "One session costs 1 permit, and you can only use one spot at a time."],
        ["Guild-mu butuh Embassy Hall: server sudah di season Loong Haven, Guild Lobby level 4, lalu dibangun leader atau deputy.", "Your Guild needs an Embassy Hall: the server has reached the Loong Haven season, the Guild Lobby is level 4, and the leader or a deputy builds it."],
        ["Kalau Guild-mu didatangi, tantang pencurinya. Tiap tantangan memotong ATK, DEF, HP, dan SPD-nya 10%, sampai 9 kali.", "If a thief visits you, challenge them. Each challenge cuts their ATK, DEF, HP and SPD by 10%, up to 9 times."],
      ],
    }),
    b("Guild Clash dan Arena", "Guild Clash and Arena", "Damage di Guild Clash menempel di lawan walau kamu kalah, jadi pakai ketiga seranganmu.", "Damage in Guild Clash stays on the enemy even if you lose, so use all three attacks.", {
      butir: [
        ["Lawan teratas bernilai 100 poin, kelompok berikutnya 50, sisanya 10. Tiap lawan cuma sekali per pemain.", "The top enemies are worth 100 points, the next group 50 and the rest 10. Each enemy only once per player."],
        ["Arena: simpan 20 tiket sebelum reset mingguan lalu naik di awal ronde. Yang menentukan belanjaanmu poin, bukan peringkat.", "Arena: hold 20 tickets before the weekly reset and climb early in the round. Points decide what you can buy, not your rank."],
      ],
    }),
    b("Hari pertama season baru", "First day of a new season", "Urutan dari panduan pemain. Persiapan malam sebelumnya ada di panduan utama.", "The order from a player guide. The night before is covered in the main guide.", {
      langkah: [
        ["Buka Telescope dan aktifkan Astral Pact.", "Open the Telescope and activate the Astral Pact."],
        ["Naikkan Rank.", "Rank up."],
        ["Ambil loot dari Akane dan habiskan stamina biasamu. Setelah itu baru ambil stamina yang kamu simpan di Akane.", "Collect the loot from Akane and use up your normal stamina. Only then collect the stamina you stored with Akane."],
        ["Jangan habiskan semua jatah Material Realm, karena hadiahnya masih naik bersama Rank.", "Don't burn all your Material Realm attempts, because the rewards still grow with your Rank."],
      ],
    }),
  ],
};

export const topik = [
  halaman("beginner", "Beginner", pemula, {
    judul: n("Pemain baru Sword x Staff", "Sword x Staff beginner guide"), topik: n("Dawnium dan yang perlu disimpan", "Dawnium and what to save"),
    kartu: n("Pakai Dawnium untuk apa dan apa yang disimpan", "What to spend Dawnium on and what to save"),
    ringkas: n("Langkah pertama, pemakaian Dawnium, kapan berhenti menarik skill, dan Vendor Booth.", "First steps, how to spend Dawnium, when to stop pulling skills, and the Vendor Booth."),
    utama: { posisi: 50, id: "Gambar resmi dari Dev Log Sword x Staff", en: "Official art from a Sword x Staff Dev Log" },
    fakta: [[n("Kekuatan permanen", "Permanent power"), n("Relic, skill, Fantomon", "Relics, skills, Fantomons")], [n("Tiap hari", "Every day"), n("2 run dungeon tambahan", "2 extra dungeon runs")], [n("Guild", "Guild"), n("Lv. 15", "Lv. 15")], [n("Fantomon", "Fantomons"), n("Lv. 50", "Lv. 50")]],
  }),
  halaman("classes", "Classes", kelas, {
    judul: n("Kelas Sword x Staff", "Sword x Staff classes"), topik: n("pilih kelas dan cara menggantinya", "Which to pick and how to change"),
    kartu: n("Kelas untuk pemain gratisan dan aturan ganti kelas", "Free player picks and the class change rules"),
    ringkas: n("Ciri empat kelas, nama tiap tingkat, dan yang tertinggal kalau kamu ganti kelas.", "What the four classes do, every tier name, and what stays behind when you change."),
    utama: { posisi: 40, id: "Duelist, Sorcerer, Knight, dan Sage", en: "Duelist, Sorcerer, Knight and Sage" },
    fakta: [[n("Paling mudah", "Easiest"), n("Sorcerer", "Sorcerer")], [n("Ganti kelas", "Class change"), n("Mulai Lv. 100 di Aqualis", "From Lv. 100 in Aqualis")], [n("Slate gratis", "Free Slate"), n("1 per minggu", "1 per week")], [n("Bisa dibatalkan", "Can be undone"), n("Dalam 8 jam", "Within 8 hours")]],
  }),
  halaman("duelist", "Duelist", duelist, {
    judul: n("Build Duelist Sword x Staff", "Sword x Staff Duelist builds"), topik: n("Conqueror, Ravager, Marauder", "Conqueror, Ravager, Marauder"),
    kartu: n("Skill dan Charm dari Warrior sampai Marauder", "Skills and Charms from Warrior to Marauder"),
    ringkas: n("Susunan skill untuk dungeon, bos, dan PvP di tiap tingkat, termasuk Marauder.", "Skill sets for dungeons, bosses and PvP at every tier, Marauder included."),
    utama: { posisi: 40, id: "Duelist dari poster resminya", en: "The Duelist from her official poster" },
    fakta: [[n("Bonus kelas", "Class bonus"), n("Crit Rate", "Crit Rate")], [n("Charm inti", "Core Charm"), n("Piercing Assault", "Piercing Assault")], [n("Target Crit Rate", "Crit Rate goal"), n("Sekitar 120%", "About 120%")], [n("Tingkat 6", "Tier 6"), n("Marauder", "Marauder")]],
  }),
  halaman("sorcerer", "Sorcerer", sorcerer, {
    judul: n("Build Sorcerer Sword x Staff", "Sword x Staff Sorcerer builds"), topik: n("Archmage, Destroyer, Magister", "Archmage, Destroyer, Magister"),
    kartu: n("Set bos, gerombolan, dan PvP, plus Formation Breaker", "Boss, group and PvP sets, plus Formation Breaker"),
    ringkas: n("Susunan Wind, Light, dan Fire untuk bos, gerombolan, dan PvP dari tingkat 2 sampai 5.", "Wind, Light and Fire sets for bosses, groups and PvP from tier 2 to 5."),
    utama: { posisi: 40, id: "Sorcerer dari poster resminya", en: "The Sorcerer from her official poster" },
    fakta: [[n("Bonus kelas", "Class bonus"), n("Accuracy", "Accuracy")], [n("Skill inti", "Core skill"), n("Formation Breaker", "Formation Breaker")], [n("Elemen PvP", "PvP element"), n("Wind", "Wind")], [n("Gem", "Gems"), n("Ruby, Obsidian", "Ruby, Obsidian")]],
  }),
  halaman("knight", "Knight", knight, {
    judul: n("Build Knight Sword x Staff", "Sword x Staff Knight builds"), topik: n("Guardian, Templar, Justicar", "Guardian, Templar, Justicar"),
    kartu: n("Tank, damage, dan PvP, plus cara kerja block", "Tank, damage and PvP sets, plus how block works"),
    ringkas: n("Susunan tank, damage, dan PvP dari Guardian sampai uji coba Justicar, plus rumus block.", "Tank, damage and PvP sets from Guardian to the first Justicar tests, plus how block works."),
    utama: { posisi: 35, id: "Knight dari poster resminya", en: "The Knight from his official poster" },
    fakta: [[n("Bonus kelas", "Class bonus"), n("Block Rate", "Block Rate")], [n("Block pasti", "Sure block"), n("170% lawan 70% Accuracy", "170% against 70% Accuracy")], [n("Fantomon", "Fantomon"), n("Aegiswing", "Aegiswing")], [n("Taunt", "Taunt"), n("Heart of Challenge", "Heart of Challenge")]],
  }),
  halaman("sage", "Sage", sage, {
    judul: n("Build Sage Sword x Staff", "Sword x Staff Sage builds"), topik: n("Arcanist, Dominator, Prophet", "Arcanist, Dominator, Prophet"),
    kartu: n("Heal, summon, dan debuff di tiap tingkat", "Healing, summons and debuffs at every tier"),
    ringkas: n("Stat, gear healer, summon, dan peran Sage di Crucible, Arena, dan Split Mirage.", "Stats, healer gear, summons and the Sage's role in the Crucible, Arena and Split Mirage."),
    utama: { posisi: 40, id: "Sage dari poster resminya", en: "The Sage from his official poster" },
    fakta: [[n("Bonus kelas", "Class bonus"), n("Healing Boost", "Healing Boost")], [n("Relic", "Relics"), n("Dark", "Dark")], [n("Skill Voucher", "Skill Vouchers"), n("Soul Pact Resonance", "Soul Pact Resonance")], [n("Affix healer", "Healer affix"), n("DMG RES + Healing Boost", "DMG RES + Healing Boost")]],
  }),
  halaman("gear", "Gear", gear, {
    judul: n("Gear Sword x Staff", "Sword x Staff gear"), topik: n("affix, Refinement, dan gem", "Affixes, Refinement and gems"),
    kartu: n("Affix terbaik, biaya Refinement, dan gem per kelas", "Best affixes, Refinement costs and gems by class"),
    ringkas: n("Affix yang dicari, biaya mengacak dan memindahkannya, serta gem untuk tiap kelas.", "Which affixes to look for, what rerolls and transfers cost, and gems for each class."),
    utama: { posisi: 50, id: "Clockwork Spire, dungeon Everflow Set", en: "Clockwork Spire, the Everflow Set dungeon" },
    fakta: [[n("Affix teratas", "Top affix"), n("Reset CD", "Reset CD")], [n("Acak semua", "Full reroll"), n("100 Divinecraft Stone", "100 Divinecraft Stones")], [n("Pindah affix", "Affix transfer"), n("Micaela, Cinder Ridge", "Micaela, Cinder Ridge")], [n("Jual gem", "Sell gems"), n("Sampai level 5", "Up to level 5")]],
  }),
  halaman("relics", "Relics", relic, {
    judul: n("Relic Sword x Staff", "Sword x Staff Relics"), topik: n("kapan menarik dan kapan berhenti", "When to pull and when to stop"),
    kartu: n("Berhenti di berapa persen dan elemen mana dulu", "At what percentage to stop and which element first"),
    ringkas: n("Target persen tiap wilayah, urutan awaken, loadout Relic, dan Destiny Fruit.", "Completion targets by region, the awakening order, Relic loadouts and Destiny Fruits."),
    utama: { posisi: 45, id: "Eternal Garden di Aethyris", en: "Eternal Garden in Aethyris" },
    fakta: [[n("Berhenti di", "Stop at"), n("50-70% per wilayah", "50-70% per region")], [n("Elemen", "Elements"), n("Naikkan merata", "Level evenly")], [n("Relic dungeon", "Dungeon Relic"), n("Lucky Statue", "Lucky Statue")], [n("Isi wilayah", "Per region"), n("80 Relic", "80 Relics")]],
  }),
  halaman("fantomons", "Fantomons", fantomon, {
    judul: n("Fantomon Sword x Staff", "Sword x Staff Fantomons"), topik: n("Nyxarchon, Pandarial, dan Companion", "Nyxarchon, Pandarial and Companions"),
    kartu: n("Fantomon Mythic pertama dan Companion per kelas", "Your first Mythic Fantomon and Companions by class"),
    ringkas: n("Pilih Nyxarchon, Pandarial, atau Aegiswing, cara kerja slotnya, dan Companion terbaik.", "Nyxarchon, Pandarial or Aegiswing, how the slots work, and the best Companions."),
    utama: { posisi: 45, id: "Prismora dalam bentuk dewasa", en: "Prismora in its adult form" },
    fakta: [[n("Untuk damage", "For damage"), n("Nyxarchon", "Nyxarchon")], [n("Untuk Knight", "For Knights"), n("Aegiswing", "Aegiswing")], [n("Slot utama", "Main slot"), n("100% stat", "100% of stats")], [n("Bentuk bayi", "Baby form"), n("60 kristal", "60 crystals")]],
  }),
  halaman("exploration", "Exploration", jelajah, {
    judul: n("Cart Sword x Staff", "Sword x Staff Cart guide"), topik: n("patung, Molly, dan Treasure Hunt", "Statues, Molly and Treasure Hunt"),
    kartu: n("Urutan Cart, Destiny Fruit, dan Grand Treasure Hunt", "Cart order, Destiny Fruits and Grand Treasure Hunt"),
    ringkas: n("Urutan menaikkan Cart, efek patung, Destiny Fruit, dan hadiah Grand Treasure Hunt.", "Cart upgrade order, what the statues do, Destiny Fruits and Grand Treasure Hunt rewards."),
    utama: { posisi: 45, id: "Naga Loong Haven dari gambar resmi Season 2", en: "The Loong Haven dragon from the official Season 2 art" },
    fakta: [[n("Cart dulu", "Cart first"), n("Wood dan Stone", "Wood and Stone")], [n("Idle penuh", "Idle full after"), n("36 jam", "36 hours")], [n("Treasure Hunt", "Treasure Hunt"), n("3.240 Energy", "3,240 Energy")], [n("Ambil dulu", "Take first"), n("Lucky Statue", "Lucky Statue")]],
  }),
  halaman("dungeons", "Dungeons", dungeon, {
    judul: n("Dungeon Sword x Staff", "Sword x Staff dungeons"), topik: n("Power, Regal Lair, dan Chaos Invasion", "Power, Regal Lair and Chaos Invasion"),
    kartu: n("Power yang dibutuhkan, formasi, dan Chaos Tyrant", "Power you need, formations and Chaos Tyrant"),
    ringkas: n("Urutan dungeon, Power yang nyata, formasi Regal Lair, dan tim untuk Chaos Invasion.", "Dungeon order, realistic Power, a Regal Lair formation and Chaos Invasion teams."),
    utama: { posisi: 55, id: "Yamata no Orochi, bos Crucible of Hieromon di Season 1", en: "Yamata no Orochi, the Season 1 boss of the Crucible of Hieromon" },
    fakta: [[n("Dungeon terbaru", "Newest dungeon"), n("Clockwork Spire", "Clockwork Spire")], [n("Run tambahan", "Extra runs"), n("2 per hari", "2 per day")], [n("Mulai Nightmare", "From Nightmare"), n("Bawa Knight dan Sage", "Bring a Knight and a Sage")], [n("Akhir season", "Late season"), n("Tambah Accuracy", "Add Accuracy")]],
  }),
  halaman("seasons", "Seasons", season, {
    judul: n("Season Sword x Staff", "Sword x Staff seasons"), topik: n("Primostar dan yang harus disimpan", "Primostars and what to save"),
    kartu: n("Kapan season berganti, target Primostar, dan Guild", "When seasons change, Primostar targets and Guilds"),
    ringkas: n("Panjang tiap season, target Primostar, yang disimpan, Server Nexus, dan Resource Heist.", "How long seasons last, Primostar targets, what to save, Server Nexus and Resource Heist."),
    utama: { posisi: 50, id: "Harpadia, kerajaan Season 4", en: "Harpadia, the Season 4 kingdom" },
    fakta: [[n("Season 1", "Season 1"), n("Hari ke-12 sampai 47", "Day 12 to 47")], [n("Cek tanggal", "Check the date"), n("Telescope di Home", "Telescope at Home")], [n("Target Season 1", "Season 1 target"), n("128 Primostar", "128 Primostars")], [n("Stop ambil Bed", "Stop claiming Bed"), n("36 jam sebelumnya", "36 hours before")]],
  }),
];
