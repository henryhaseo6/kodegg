// Halaman topik Epic Seven (/panduan/<slug>/): bagian PvE awal (pemain baru, Hunt, gear, Abyss). Bagian lainnya di epic-seven-topik-2.mjs, alat bantunya di epic-seven-alat.mjs.
// Bahan: tanya jawab #guidance-grounds di Discord resminya (Desember 2026, diekspor pemilik situs 30 Des 2026), "New Player Progression Guide" (20 Okt 2026) dan
// "Abyss Guide" buatan Moriyaism, serta pengumuman resmi di papan STOVE (14699470, 14699458, 14670029, 14606225, 12595027, 14524321, 11532282).
// Semuanya ditulis ulang. Angka dari satu pemain diberi keterangan. Tak ada yang diuji di dalam game. Hero kolaborasi tidak digambar.
import { b, g, n } from "./epic-seven-alat.mjs";

export const pemula = {
  judul: n("Panduan pemain baru", "New player guide"),
  ket: n(
    "Urutan yang disarankan panduan Moriyaism (Oktober 2026), dicocokkan dengan jawaban di Discord resminya sampai 30 Desember.",
    "The order suggested by Moriyaism's guide (October 2026), checked against answers on the official Discord up to 30 December.",
  ),
  baris: [
    b("Urutan untuk akun baru", "What to do first", "Tujuan besar pertamamu adalah Wyvern Hell, tempat mencari equipment set Speed. Hampir semua hero dan equipment untuk ke sana diberikan gratis.", "Your first big goal is Wyvern Hell, where you farm Speed set gear. The game gives you almost every hero and piece of gear you need to get there.", {
      langkah: [
        ["Kerjakan Episode sampai Episode 2 Chapter 4 selesai. Usahakan 3★ di percobaan pertama, karena hadiahnya bookmark, skystone, dan MolaGora.", "Play the Episodes until Episode 2 Chapter 4 is cleared. Go for 3★ on the first try, because it gives bookmarks, skystones and MolaGora."],
        ["Selesaikan 6th World Episode Chapter 2 supaya Milestone of Radiance dan Moonlight Blessing terbuka.", "Finish 6th World Episode Chapter 2 to open Milestone of Radiance and Moonlight Blessing."],
        ["Masuk guild begitu Rank 10. Kamu butuh mata uangnya untuk membuka Furious.", "Join a guild as soon as you reach Rank 10. You need its currency to unlock Furious."],
        ["Naikkan tiga hero ke level 60 supaya Grace of Growth kuat.", "Raise three heroes to level 60 so that Grace of Growth gets strong."],
        ["Kalahkan Wyvern Normal, naik bertahap ke Hell, lalu lanjut ke Abyss.", "Beat Wyvern Normal, work your way up to Hell, then move on to the Abyss."],
      ],
    }),
    b("Tim pertama untuk PvE", "First PvE team", "Brieg, Tamarinne, Fenne, dan Arbiter Vildred. Susunan ini paling sering disebut di Discord resminya, dan tiga di antaranya gratis. Fenne harus di-summon dengan Covenant Bookmark.", "Brieg, Tamarinne, Fenne and Arbiter Vildred. This is the line-up named most often on the official Discord, and three of them are free. Fenne has to be summoned with Covenant Bookmarks.", {
      butir: [
        ["Brieg: tank dengan barrier, buff Speed, dan Defense Break.", "Brieg: a tank with a barrier, a Speed buff and Defense Break."],
        ["Tamarinne: healer PvE terbaik menurut panduannya. Cukup Health, Defense, dan Speed.", "Tamarinne: the best PvE healer according to the guide. She only needs Health, Defense and Speed."],
        ["Fenne: ambil dari Story Summon. Bannernya hanya terbuka 7 hari dan jaminannya di summon ke-120, jadi kumpulkan bookmark dulu sebelum membukanya. Dia satu-satunya yang layak diambil lebih awal di sana.", "Fenne: get her from Story Summon. The banner stays open for only 7 days and the guarantee is at 120 summons, so save the bookmarks before you open it. She is the only one worth taking early there."],
        ["Arbiter Vildred: pilih di Moonlight Blessing pertama. Equipment crit yang diberikan untuk Landy juga cocok untuknya.", "Arbiter Vildred: pick him in the first Moonlight Blessing. The crit gear you get for Landy works for him too."],
      ],
      foto: [g("tim-awal", "Brieg, Tamarinne, Fenne, dan Arbiter Vildred. Warna latarnya adalah elemen hero.", "Brieg, Tamarinne, Fenne and Arbiter Vildred. The background colour is the hero's element.")],
    }),
    b("Moonlight Blessing pertama", "First Moonlight Blessing", "Kamu dapat satu hero Moonlight 5★ gratis dari enam pilihan. Ambil Arbiter Vildred kalau ingin cepat maju.", "You get one free Moonlight 5★ hero from six choices. Take Arbiter Vildred if you want fast progress.", {
      butir: [
        ["Dark Corvus dan Ruele of Light juga bagus. Ruele kuat di PvP, tapi kurang berguna di PvE.", "Dark Corvus and Ruele of Light are good too. Ruele is strong in PvP but does little in PvE."],
        ["Pilihannya cuma bisa ditukar sekali. Buka dulu chest Milestone of Radiance, siapa tahu hero yang sama keluar dari sana.", "You can swap your pick only once. Open your Milestone of Radiance chests first, in case one gives you the same hero."],
      ],
      foto: [g("blessing-1", "Tiga pilihan yang paling disarankan: Arbiter Vildred, Dark Corvus, dan Ruele of Light.", "The three most recommended picks: Arbiter Vildred, Dark Corvus and Ruele of Light.")],
    }),
    b("Milestone of Radiance", "Milestone of Radiance", "Jalur hadiah yang terisi waktu kamu memakai Energy atau Arena Flag. Akun baru memulai dari Dawning Trajectory, lalu pindah ke Glorious Trajectory sesudah chest ke-100.", "A reward path that fills up as you spend Energy or Arena Flags. New accounts start on Dawning Trajectory and move to Glorious Trajectory after chest 100.", {
      butir: [
        ["Chest pertama menawarkan Charles, Tenebria, atau Kise. Panduannya memilih Charles.", "The first chest offers Charles, Tenebria or Kise. The guide picks Charles."],
        ["Hadiah pastinya termasuk Landy, Afternoon Soak Flan, Rinak, Young Senya, Amid, dan Mort.", "The guaranteed rewards include Landy, Afternoon Soak Flan, Rinak, Young Senya, Amid and Mort."],
        ["Di toko Dawning, beli equipment +15 dulu. Koinnya cukup untuk menghabiskan isi toko.", "In the Dawning shop, buy the +15 gear first. You get enough coins to buy out the whole shop."],
        ["Naikkan Afternoon Soak Flan sampai penuh, karena bahannya hampir semua diberikan di sini.", "Build Afternoon Soak Flan fully, because this path gives you almost all of her materials."],
      ],
    }),
    b("Hero gratis yang layak dibuka", "Free heroes worth unlocking", "Mereka datang dari Connections, yang terbuka seiring cerita.", "They come from Connections, which open as you play the story.", {
      butir: [
        ["Furious (Episode 2 Chapter 3): pemberi debuff utama untuk Wyvern.", "Furious (Episode 2 Chapter 3): the main debuffer for Wyvern."],
        ["Lorina (Episode 1 Chapter 5): nanti berubah jadi Commander Lorina, penyerang satu target untuk Abyss dan Labyrinth.", "Lorina (Episode 1 Chapter 5): later becomes Commander Lorina, a single-target attacker for the Abyss and Labyrinth."],
        ["Tamarinne (Episode 2 Chapter 8) dan Camilla (Episode 3 Chapter 9).", "Tamarinne (Episode 2 Chapter 8) and Camilla (Episode 3 Chapter 9)."],
        ["Adin gratis dari Episode 4 Chapter 1. Menurut panduannya, dari semua elemennya cuma versi Earth yang bagus.", "Adin is free from Episode 4 Chapter 1. According to the guide, only the Earth version is good."],
      ],
    }),
    b("Mendapat Tamarinne lebih cepat", "Getting Tamarinne sooner", "Selesaikan Episode 2 Chapter 10, lalu pakai Milestone in Time gratis untuk side story Bittersweet Dessert Festival. Cerita itu melengkapi Connection-nya. Kamu juga perlu satu misi Guild Aid.", "Clear Episode 2 Chapter 10, then use the free Milestone in Time on the side story Bittersweet Dessert Festival. That story completes her Connection. You also need one Guild Aid mission."),
    b("Mulai Specialty Change dari awal", "Start Specialty Changes early", "Commander Lorina dan Adventurer Ras adalah hero inti sampai Abyss 120, tapi misinya panjang.", "Commander Lorina and Adventurer Ras are core heroes all the way to Abyss 120, but their missions are long.", {
      butir: [
        ["Sejak 30 Desember, background battling ikut menghitung misi Specialty Change, bos, chest, dan Golden Goblin.", "Since 30 December, background battling counts towards Specialty Change missions, bosses, chests and Golden Goblin."],
        ["Satu misi Adventurer Ras meminta 200 Greater Rune. Kerjakan waktu ada event 2x rune.", "One Adventurer Ras mission asks for 200 Greater Runes. Do it while a 2x rune event is running."],
        ["Jangan pakai skystone untuk melewati misinya.", "Do not spend skystones to skip the missions."],
      ],
    }),
    b("Grace of Growth", "Grace of Growth", "Fitur ini menaikkan dua hero untuk sementara: level, awakening, dan skill. Terbuka sesudah Episode 1 Chapter 6.", "This feature raises two heroes for a while: level, awakening and skills. It opens after Episode 1 Chapter 6.", {
      butir: [
        ["Boost penuh butuh 3 hero level 60 dan satu hero 5★ dengan skill maksimal.", "The full boost needs 3 heroes at level 60 and one 5★ hero with maxed skills."],
        ["Pakai untuk hero yang cuma dibutuhkan sekali, misalnya Kiris untuk Abyss lantai 92.", "Use it for heroes you need only once, such as Kiris for Abyss floor 92."],
        ["Fenne dan Brieg sebaiknya dinaikkan sungguhan, karena kamu akan terus memakai mereka.", "Fenne and Brieg are worth raising for real, because you will keep using them."],
        ["Mengganti hero perlu menunggu 24 jam. Mereka tidak bisa dipakai untuk defense Arena atau Guild War.", "Changing a hero has a 24-hour wait. They cannot be used on Arena or Guild War defense."],
      ],
    }),
    b("Genesis Ras gratis", "Free Genesis Ras", "Hero Moonlight 5★ gratis yang berguna di PvE dan PvP. Quest-nya panjang, jadi mulai cepat sesudah ceritanya terbuka.", "A free Moonlight 5★ hero who is useful in PvE and PvP. His quest line is long, so start as soon as the story opens it.", {
      langkah: [
        ["Selesaikan misi harian selama 7 hari.", "Complete dailies for 7 days."],
        ["Kumpulkan 50 Fragments of the Holy Slate dan 200 Sapling.", "Collect 50 Fragments of the Holy Slate and 200 Saplings."],
        ["Bongkar equipment +9. Simpan equipment +9 yang gagal untuk tahap ini.", "Dismantle +9 gear. Keep your badly rolled +9 pieces for this part."],
        ["Serahkan Stigma, Silver Transmit Stone, Lesser Spirit Bloom, dan Leif.", "Hand in Stigma, Silver Transmit Stones, Lesser Spirit Blooms and Leifs."],
      ],
    }),
    b("Yang terbuka di tiap Account Rank", "What opens at each Account Rank", "Rank tertinggi adalah 70. Sesudah itu kamu naik lewat Soul Rank.", "The highest rank is 70. After that you go on with Soul Rank.", {
      butir: [
        ["Rank 10: guild. Rank 20: pet. Rank 30: Newbie Mystic Summon.", "Rank 10: guilds. Rank 20: pets. Rank 30: Newbie Mystic Summon."],
        ["Rank 40: Draft Arena, Ancient Inheritance, dan God of Battle's Colosseum.", "Rank 40: Draft Arena, Ancient Inheritance and God of Battle's Colosseum."],
        ["Rank 50: Trial of the Constellations.", "Rank 50: Trial of the Constellations."],
        ["Rank 60: World Arena dan Royal Capital Azmakalis.", "Rank 60: World Arena and Royal Capital Azmakalis."],
        ["Rank 70: Soul Rank dan Imprint Circuit.", "Rank 70: Soul Rank and the Imprint Circuit."],
      ],
    }),
    b("Path of Heir", "Path of Heir", "Daftar tugas di Orbis Guide ini memberi equipment, charm, dan hero. Ikuti saja urutannya.", "This task list in the Orbis Guide gives gear, charms and heroes. Just follow its order.", {
      butir: [
        ["Tugas Friendship level 10: pakai kotak hadiah friendship gratis pada hero penyerang yang paling sering kamu pakai. Elemen yang cocok memberi poin lebih banyak.", "The Friendship level 10 task: use the free friendship gift boxes on the attacker you use most. A matching element gives more points."],
        ["Tugas reforge 2 equipment memberi dua Milestone in Time gratis. Pakai untuk Tamarinne dan Eulogy of a Saint.", "The task to reforge 2 pieces gives two free Milestones in Time. Use them for Tamarinne and Eulogy of a Saint."],
      ],
      foto: [g("path-of-heir", "Path of Heir tahap 31: selesaikan Hunt Hard, Convert Equipment, dan Extract Equipment.", "Path of Heir step 31: clear Hunt on Hard, Convert Equipment and Extract Equipment.")],
    }),
    b("Buntu di cerita?", "Stuck in the story?", "Pinjam supporter yang kuat. Kirim permintaan teman ke akun level 70, atau cari teman lewat channel khusus di Discord resminya.", "Borrow a strong supporter. Send friend requests to level 70 accounts, or find friends through the channel for it on the official Discord."),
    b("Bonus 30 hari pertama", "First 30 days", "Selama 30 hari pertama, semua elemen Spirit Altar terbuka tiap hari. Simpan farming rune besar untuk event 2x rune, yang muncul sekitar sebulan sekali.", "For the first 30 days, every Spirit Altar element is open each day. Save big rune farming for a 2x rune event, which comes about once a month.", {
      butir: [
        ["New Player Check-In berjalan 2 minggu pertama.", "New Player Check-In covers the first 2 weeks."],
        ["Conquest Point di Arena dilipatgandakan selama bulan pertama, jadi buka Arena lebih awal.", "Arena Conquest Points are doubled during your first month, so unlock the Arena early."],
      ],
    }),
    b("Perlu reroll?", "Should you reroll?", "Tidak perlu. Bantuan pemain baru sudah cukup, dan mengejar satu Psyche bisa makan beberapa jam. Kalau tetap mau, berhentilah begitu dapat satu hero Moonlight 5★ yang bagus.", "No need. The new player support is enough, and chasing one Psyche can take several hours. If you still want to, stop at any good Moonlight 5★ hero."),
    b("Server Global atau Foundry?", "Global or Foundry?", "Pilih sesuai selera. Bonus pembukaan Foundry selesai 31 Desember.", "Pick whichever you like. Foundry's launch bonuses end on 31 December.", {
      butir: [
        ["Foundry baru buka 29 Oktober, jadi koleksi hero pemainnya lebih kecil dan jarak ke pemain lama lebih dekat.", "Foundry only opened on 29 October, so players have smaller rosters and the gap to veterans is smaller."],
        ["Global punya lebih banyak guild untuk pemain baru. Beberapa pemain bilang banyak guild Foundry sudah sepi.", "Global has more guilds that welcome new players. Some players say many Foundry guilds have gone quiet."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Empat kesalahan yang sebaiknya dihindari, menurut panduan dan Discord resminya.", "Four mistakes worth avoiding, according to the guide and the official Discord.", {
      butir: [
        ["Mengikuti tim dan artifact yang disarankan di dalam game. Datanya lama, sebagian dari akun yang sudah tidak aktif.", "Following the teams and artifacts recommended in the game. That data is old, partly from inactive accounts."],
        ["Mengejar equipment sempurna terlalu cepat. Equipment gratis cukup untuk hampir semua PvE awal.", "Chasing perfect gear too soon. The free gear is enough for nearly all early PvE."],
        ["Memakai skystone untuk Energy.", "Spending skystones on Energy."],
        ["Membuang hero 3★ ke atas. Simpan minimal satu dari tiap hero, karena yang lemah bisa saja dikuatkan nanti.", "Throwing away heroes of 3★ or higher. Keep at least one of each, because weak heroes can be buffed later."],
      ],
    }),
  ],
};

export const hunt = {
  judul: n("Hunt: tim dan set tiap bos", "Hunts: teams and sets for each boss"),
  ket: n(
    "Tim gratis dari panduan Moriyaism, ditambah saran tim cepat dari Discord resminya, per 30 Desember 2026.",
    "Free teams from Moriyaism's guide, plus fast team tips from the official Discord, as of 30 December 2026.",
  ),
  baris: [
    b("Hunt mana untuk set apa?", "Which Hunt drops which set?", "Mulai dari Wyvern, karena set Speed terpakai oleh hampir semua hero.", "Start with Wyvern, because the Speed set is useful on almost every hero.", {
      butir: [
        ["Wyvern: Speed (+25% Speed), Critical (+12% crit chance), dan Hit (+20% Effectiveness).", "Wyvern: Speed (+25% Speed), Critical (+12% crit chance) and Hit (+20% Effectiveness)."],
        ["Golem: Attack (+45% Attack), Health (+20%), Defense (+20%), dan Protection (barrier untuk satu tim).", "Golem: Attack (+45% Attack), Health (+20%), Defense (+20%) and Protection (a barrier for the whole team)."],
        ["Banshee: Lifesteal, Counter (peluang 30%), Destruction (+60% crit damage), dan Resist (+20% Effect Resistance).", "Banshee: Lifesteal, Counter (30% chance), Destruction (+60% crit damage) and Resist (+20% Effect Resistance)."],
        ["Azimanak: Immunity, Rage (+30% damage ke musuh yang kena debuff), dan Unity (+6% dual attack).", "Azimanak: Immunity, Rage (+30% damage to debuffed enemies) and Unity (+6% dual attack chance)."],
        ["Caides: Penetration, Torrent (+10% damage, -10% Health), Injury, dan Revenge.", "Caides: Penetration, Torrent (+10% damage, -10% Health), Injury and Revenge."],
      ],
      foto: [g("menu-hunt", "Menu Hunt: Wyvern, Golem, dan Banshee, dari Normal sampai Otherworldly Hunt.", "The Hunt menu: Wyvern, Golem and Banshee, from Normal up to Otherworldly Hunt.")],
    }),
    b("Urutan yang disarankan", "Suggested order", "Urutan ini dari Hunt Challenge di panduan Moriyaism.", "This order follows the Hunt Challenges in Moriyaism's guide.", {
      langkah: [
        ["Wyvern sampai Hell.", "Wyvern up to Hell."],
        ["Banshee Normal, cukup sekali. Kamu dapat Vivian dan equipment Speed + Critical gratis, dan tim Wyvern-mu sudah cukup.", "Banshee Normal, just once. You get Vivian and free Speed + Critical gear, and your Wyvern team is enough."],
        ["Golem Normal, cukup sekali. Kamu dapat Cermia dan equipment Destruction + Penetration gratis.", "Golem Normal, just once. You get Cermia and free Destruction + Penetration gear."],
        ["Golem sampai Hell, lalu Banshee Hell paling akhir.", "Golem up to Hell, then Banshee Hell last."],
      ],
    }),
    b("Wyvern Normal: tim pertama", "Wyvern Normal: first team", "Ruele of Light atau Angelica, Furious, lalu dua dari Arbiter Vildred, Fenne, Free Spirit Tieria, dan Mercedes. Kemenangan pertama membuka Muwi.", "Ruele of Light or Angelica, Furious, then two of Arbiter Vildred, Fenne, Free Spirit Tieria and Mercedes. Your first clear unlocks Muwi.", {
      foto: [g("tim-wyvern-normal", "Contoh tim Wyvern Normal: Ruele of Light, Furious, Arbiter Vildred, dan Fenne.", "Example Wyvern Normal team: Ruele of Light, Furious, Arbiter Vildred and Fenne.")],
    }),
    b("Wyvern 13 (Hell): tim gratis", "Wyvern 13 (Hell): free team", "Brieg, Furious, Muwi, dan Fenne atau Sigret. Kalau equipment-nya makin bagus, tim ini bisa menang mendekati 99% dengan waktu sekitar 2-3 menit.", "Brieg, Furious, Muwi, and Fenne or Sigret. With better gear this team can get close to a 99% win rate, with runs of about 2-3 minutes.", {
      butir: [
        ["Furious: naikkan S2 dan S3 sampai cooldown-nya berkurang 1 giliran.", "Furious: raise S2 and S3 until their cooldown drops by 1 turn."],
        ["Muwi: S1 dan S3 ke +4 supaya debuff-nya lebih sering masuk.", "Muwi: S1 and S3 to +4 so that his debuffs land more often."],
        ["Brieg: S3 minimal +3, untuk cooldown yang berkurang 1 giliran.", "Brieg: S3 to at least +3, which takes 1 turn off its cooldown."],
        ["Furious dan Muwi cukup level 50.", "Furious and Muwi are fine at level 50."],
      ],
      foto: [g("tim-wyvern-13", "Tim Wyvern 13: Brieg di depan, lalu Furious, Muwi, dan Fenne.", "Wyvern 13 team: Brieg in front, then Furious, Muwi and Fenne.")],
    }),
    b("Siapa yang harus kuat di depan?", "Who has to be sturdy?", "Cuma hero paling depan. Mulai tingkat Hard, Wyvern selalu memukul hero depan selama debuff di tubuhnya cukup banyak.", "Only the hero in front. From Hard difficulty on, Wyvern always hits the front hero as long as it carries enough debuffs."),
    b("Equipment Furious", "Gear for Furious", "Dia cuma perlu Effectiveness dan Speed yang cukup untuk bergerak lebih dulu. Song of Stars adalah artifact yang dipakai di panduannya.", "He only needs enough Effectiveness and Speed to move first. Song of Stars is the artifact used in the guide.", {
      foto: [g("furious", "Contoh Furious level 50 milik pemain baru: 198 Speed dan 69% Effectiveness, set Speed + Hit.", "Example of a new player's level 50 Furious: 198 Speed and 69% Effectiveness, Speed + Hit sets.")],
    }),
    b("Wyvern Challenge: menang 10 kali beruntun", "Wyvern Challenge: 10 wins in a row", "Pakai Auto-Repeat atau Quick Battle. Pertarungan pertama, sebelum pengulangannya mulai, tidak dihitung. Kalau gagal, Energy-nya kembali.", "Use Auto-Repeat or Quick Battle. The first fight, before the repeat starts, does not count. Failed runs cost no Energy."),
    b("Tim Wyvern yang lebih cepat", "A faster Wyvern team", "Satu penyerang satu target ditambah hero yang memicu dual attack: Sigret, Camilla, lalu Adventurer Ras, Taranor Guard, atau Sinful Angelica.", "One single-target attacker plus heroes who trigger dual attacks: Sigret, Camilla, then Adventurer Ras, Taranor Guard or Sinful Angelica.", {
      foto: [g("tim-wyvern-cepat", "Contoh tim cepat Wyvern: Sigret, Camilla, Adventurer Ras, dan Taranor Guard.", "Example of a fast Wyvern team: Sigret, Camilla, Adventurer Ras and Taranor Guard.")],
    }),
    b("Golem 13: tim gratis", "Golem 13: free team", "Tamarinne, Adventurer Ras, Mercedes, dan Cermia di belakang. Pasang Daydream Joker di Cermia dan Mercedes. Panduannya menyarankan Golem terutama untuk equipment PvP.", "Tamarinne, Adventurer Ras, Mercedes, and Cermia at the back. Put Daydream Joker on Cermia and Mercedes. The guide suggests farming Golem mainly for PvP gear.", {
      foto: [g("tim-golem-13", "Tim Golem 13: Tamarinne, Adventurer Ras, Mercedes, dan Cermia.", "Golem 13 team: Tamarinne, Adventurer Ras, Mercedes and Cermia.")],
    }),
    b("Tim Golem yang lebih cepat", "A faster Golem team", "Cermia dan Camilla, ditambah pemicu dual attack seperti Adventurer Ras dan Taranor Guard. Cermia tanpa peningkatan skill atau dari Grace of Growth sudah cukup.", "Cermia and Camilla, plus dual attack helpers such as Adventurer Ras and Taranor Guard. A Cermia without skill upgrades, or one from Grace of Growth, is enough.", {
      foto: [g("tim-golem-cepat", "Contoh tim cepat Golem: Cermia, Camilla, Adventurer Ras, dan Taranor Guard.", "Example of a fast Golem team: Cermia, Camilla, Adventurer Ras and Taranor Guard.")],
    }),
    b("Azimanak dan Caides: perlu di-farm?", "Azimanak and Caides: farm them?", "Pemain baru tidak perlu. Set Immunity biasanya didapat dari Equipment Conversion dan kotak equipment, dan Torrent awal sudah ada di equipment gratis dari Milestone. Caides juga Hunt yang paling sulit di-farm.", "New players do not need to. Immunity sets usually come from Equipment Conversion and gear boxes, and your first Torrent pieces come with the free Milestone gear. Caides is also the hardest Hunt to farm."),
    b("Otherworldly Hunt", "Otherworldly Hunts", "Masuk tiga kali sehari, masing-masing 160 Energy. Entri tambahan memakai Leif. Beberapa pemain senior menyarankan ini daripada mengulang Hell tiap hari.", "Three entries a day at 160 Energy each. Extra entries cost Leifs. Several veteran players suggest this over repeating Hell every day.", {
      butir: [
        ["Drop-nya equipment jadi dan bahan reforge, bukan bahan craft.", "It drops finished gear and reforge materials, not crafting materials."],
        ["Untuk Otherworldly Wyvern, bawa Furious, bukan Angelica.", "For Otherworldly Wyvern, bring Furious instead of Angelica."],
        ["Tanpa tim Ice kamu tidak dapat heal dari kristal dan buff Attack di pertarungan itu.", "Without an Ice team you miss the healing from the crystal and the Attack buff in that fight."],
      ],
    }),
    b("Set dari Hunt ogre", "Sets from the ogre Hunt", "Set di sini untuk hero tertentu, jadi farm cuma kalau kamu memang butuh.", "These sets are for specific heroes, so farm here only when you need one of them.", {
      butir: [
        ["Warfare: Notos dan Dark Corvus.", "Warfare: Notos and Dark Corvus."],
        ["Reversal: Ruele of Light.", "Reversal: Ruele of Light."],
        ["Pursuit: banyak hero cepat.", "Pursuit: many fast heroes."],
        ["Weakening: menaikkan peluang debuff dari skill, misalnya dari 50% jadi 65%.", "Weakening: raises the skill's own debuff chance, for example from 50% to 65%."],
      ],
    }),
    b("Background battling", "Background battling", "Game memakai rekor auto tercepatmu lalu menjalankan hitung mundur, jadi timmu bebas dipakai di tempat lain. Hero level 1 pun bisa ikut untuk menaikkan friendship.", "The game takes your fastest auto clear and runs a timer, so your team is free to fight elsewhere. You can even add level 1 heroes to raise their friendship.", {
      butir: [
        ["Sejak 30 Desember kamu bisa mulai dengan Energy di bawah 80, asal cukup untuk satu pertarungan.", "Since 30 December you can start with less than 80 Energy, as long as it covers one battle."],
        ["Pembuat panduannya menjual otomatis equipment dengan skor di bawah 22, kecuali yang punya Speed 2 atau lebih.", "The guide's author auto-sells gear with a score below 22, unless it has 2 or more Speed."],
      ],
      foto: [g("set-background", "Setelan Auto-Arrange Equipment dari pembuat panduannya.", "Auto-Arrange Equipment settings from the guide's author.")],
    }),
  ],
};

export const gear = {
  judul: n("Equipment: pilih, naikkan, dan ubah", "Gear: what to keep, upgrade and modify"),
  ket: n(
    "Dirangkum dari jawaban pemain senior di Discord resminya dan panduan Moriyaism, per 30 Desember 2026.",
    "Summed up from answers by veteran players on the official Discord and Moriyaism's guide, as of 30 December 2026.",
  ),
  baris: [
    b("Aturan sederhana untuk awal", "A simple rule to start with", "Set Speed dan sepatu Speed untuk semua hero. Sisanya tergantung perannya.", "Speed set and Speed boots on every hero. The rest depends on the role.", {
      butir: [
        ["Tank: Health dan Defense, ditambah Effectiveness kalau dia memberi debuff.", "Tanks: Health and Defense, plus Effectiveness if they apply debuffs."],
        ["Penyerang: Attack, crit chance, dan crit damage, ditambah Effectiveness kalau debuff-nya penting.", "Attackers: Attack, crit chance and crit damage, plus Effectiveness if their debuffs matter."],
        ["Crit chance idealnya 100%, minimal 90%.", "Aim for 100% crit chance, at least 90%."],
      ],
    }),
    b("Set mana untuk apa?", "Which set for what?", "Kebanyakan hero cukup dengan Speed. Ini pengecualian yang paling sering ditanyakan.", "Speed is enough for most heroes. These are the exceptions people ask about most.", {
      butir: [
        ["Rage: set damage PvE terbaik kalau musuhnya selalu kena debuff.", "Rage: the best PvE damage set when the enemy is always debuffed."],
        ["Destruction: untuk penyerang di sekitar 200-230 Speed, seperti Arbiter Vildred.", "Destruction: for attackers at around 200-230 Speed, such as Arbiter Vildred."],
        ["Penetration: untuk musuh dengan Defense tinggi. Torrent lebih baik cuma kalau Defense musuh di bawah sekitar 900.", "Penetration: for enemies with high Defense. Torrent is better only when enemy Defense is below about 900."],
        ["Counter: kurang cocok untuk Brieg di PvE, karena giliran bos sebaiknya sesedikit mungkin.", "Counter: a poor fit for Brieg in PvE, because you want the boss to act as little as possible."],
        ["Immunity: skor equipment-nya biasanya sekitar 20 poin lebih rendah, tapi sebagian hero tidak berguna tanpanya.", "Immunity: it usually costs about 20 points of gear score, but some heroes are useless without it."],
      ],
    }),
    b("Craft sisi kiri dulu", "Craft the left side first", "Senjata, helm, dan armor punya main stat tetap, jadi tidak ada undian di sana. Craft cuma equipment level 85. Sisi kanan cukup dibuat waktu kamu butuh Equipment Core.", "Weapons, helmets and armor have fixed main stats, so there is no gamble there. Only craft level 85 gear. Craft the right side only when you need Equipment Cores."),
    b("Sisi kanan dari Equipment Conversion", "Right side from Equipment Conversion", "Di Alchemist's Steeple, Equipment Core dan conversion gem menjadi equipment Epic dengan main stat pilihanmu. Kebanyakan kalung, cincin, dan sepatu bagus datang dari sini.", "In the Alchemist's Steeple, Equipment Cores and conversion gems become an Epic piece with the main stat you choose. Most good necklaces, rings and boots come from here."),
    b("Kapan berhenti menaikkan?", "When to stop upgrading", "Untuk equipment merah yang kamu incar Speed-nya, naikkan ke +6. Kalau Speed belum naik di sana, berhenti.", "For a red piece you want for its Speed, upgrade it to +6. If Speed has not rolled by then, stop.", {
      butir: [
        ["Satu baris Speed paling tinggi 28, dengan empat kenaikan ditambah reforge.", "One Speed line tops out at 28, with four extra rolls plus a reforge."],
        ["Jangan reforge kalau belum ada hero yang akan memakainya.", "Do not reforge a piece until a hero is going to use it."],
        ["Nilai dari kecocokan substat dan hero pemakainya, bukan dari skornya saja.", "Judge it by how the substats fit the hero, not by the score alone."],
      ],
    }),
    b("Mengubah substat tanpa rugi", "Modifying substats without a loss", "Ubah cuma substat yang tidak naik sama sekali atau baru naik sekali. Kalau baris yang sudah naik beberapa kali diubah, sebagian besar nilainya hilang.", "Only modify a substat that never rolled or rolled once. If you change a line that rolled several times, most of its value is lost.", {
      butir: [
        ["Cuma satu baris per equipment yang bisa diubah, dan equipment-nya harus +15.", "Only one line per piece can be changed, and the piece must be +15."],
        ["Contoh rugi: baris 25% diubah jadi Speed cuma menghasilkan sekitar 14.", "An example of a loss: a 25% line turned into Speed gives only about 14."],
        ["Gem-nya terutama dari Expedition. Side story Advent juga memberinya.", "The gems come mainly from Expedition. Advent side stories give them too."],
      ],
    }),
    b("Level 88 selalu lebih baik?", "Is level 88 always better?", "Belum tentu. Skor awalnya lebih tinggi, tapi kenaikannya rata-rata lebih rendah. Skor +0 yang tinggi bukan jaminan hasil akhirnya bagus.", "Not always. Its starting score is higher, but its rolls are lower on average. A high +0 score does not promise a good result."),
    b("Reset stone, Cosmonium, dan mana control", "Reset stones, Cosmonium and mana control", "Ketiganya langka, jadi simpan sampai ada hero yang jelas.", "All three are rare, so keep them until you have a clear hero in mind.", {
      butir: [
        ["Reset stone: untuk equipment Otherworldly, atau level 88 dengan skor awal sekitar 42 ke atas.", "Reset stones: for Otherworldly pieces, or level 88 pieces with a starting score of about 42 or more."],
        ["Cosmonium: mengubah hasil craft menjadi equipment Otherworldly.", "Cosmonium: turns a crafted piece into an Otherworldly one."],
        ["Mana control: memilih substat yang naik waktu ditingkatkan. Cari dulu Speed awal 5.", "Mana control: lets you choose which substat rolls during upgrades. Look for a starting Speed of 5 first."],
      ],
    }),
    b("Artena's Idle Forge: batas waktunya", "Artena's Idle Forge: the time limit", "Event ini berjalan sampai 11 Februari 2027, 09.59 WIB. Tiap akun punya 6 minggu sejak login pertama, lalu 1 minggu khusus untuk toko dan pesanan.", "This event runs until 11 February 2027, 02:59 UTC. Each account gets 6 weeks from its first login, then 1 more week just for the shop and orders.", {
      butir: [
        ["Forge Level 120 bisa dicapai dalam sekitar 2 minggu.", "Forge Level 120 takes about 2 weeks."],
        ["Mulai 28 Desember pun masih sempat. Naikkan semua upgrade, lalu login 1-3 kali sehari.", "Starting on 28 December still works. Buy every upgrade, then log in 1-3 times a day."],
        ["Produksi berhenti kalau tasnya penuh, jadi sering-sering ambil.", "Production stops when the backpack is full, so collect often."],
        ["Pengiriman harian ada sampai 6 slot. Hadiah yang tidak diambil hangus waktu reset.", "Daily deliveries have up to 6 slots. Unclaimed rewards are lost at the reset."],
      ],
      foto: [g("idle-forge", "Toko penukaran Artena's Idle Forge.", "The exchange shop of Artena's Idle Forge.")],
    }),
    b("Idle Forge: buat equipment apa?", "Idle Forge: what should you make?", "Pilih sisi kanan yang bisa dipakai banyak hero. Ini jawaban yang paling sering diulang pemain senior.", "Make a right-side piece that many heroes can use. This is the answer veteran players repeat most.", {
      butir: [
        ["Pilihan aman: equipment tank, sebaiknya set Immunity. Kalung atau sepatu lebih diutamakan daripada cincin.", "The safe choice: a tank piece, preferably Immunity set. Necklace or boots come before the ring."],
        ["Pilihan lain: sepatu Speed dengan Health untuk penyerang.", "Another choice: Speed boots with Health for attackers."],
        ["Set Protection membuat equipment-nya lebih sulit dipindah ke hero lain.", "The Protection set makes the piece harder to move between heroes."],
        ["Kalau ragu, lihat slot mana yang paling lemah di akunmu.", "If you are unsure, look at which slot is weakest on your account."],
      ],
    }),
    b("Idle Forge: atur kenaikan substat", "Idle Forge: how to spend the rolls", "Kumpulkan empat kenaikan di satu stat dan sisanya di stat lain. Contohnya empat di Health dan satu di Defense.", "Put four rolls into one stat and the last into another, for example four in Health and one in Defense.", {
      butir: [
        ["Contoh yang dianggap bagus: sepatu Speed set Immunity dengan 41% Health dan 17% Defense.", "An example players rate highly: Immunity set Speed boots with 41% Health and 17% Defense."],
        ["Substat Speed cuma bisa sampai 20 di sini, jadi jangan buat equipment demi Speed.", "A Speed substat only reaches 20 here, so do not make a piece for its Speed."],
        ["Pesanan kedua terbuka sesudah pesanan pertama selesai. Equipment-nya langsung +15.", "The second order opens after the first one is done. The piece arrives at +15."],
      ],
    }),
    b("Kenapa debuff kadang tetap gagal?", "Why do debuffs still miss sometimes?", "Selalu ada 15% kemungkinan musuh menahan debuff, walau Effectiveness-mu sudah cukup. Skill yang mengabaikan Effect Resistance tidak kena aturan ini.", "There is always a 15% chance that the enemy resists, even with enough Effectiveness. Skills that ignore Effect Resistance are not affected."),
    b("Dari mana charm equipment?", "Where do gear charms come from?", "Dari stage Episode, side story Eulogy of a Saint, serta toko Arena, Shadow Company, dan Constellation. Equipment level 51 ke bawah juga bisa dijual untuk EXP equipment.", "From Episode stages, the side story Eulogy of a Saint, and the Arena, Shadow Company and Constellation shops. You can also sell gear of level 51 and below for gear EXP."),
  ],
};

const lantai = (nama, en, idT, enT, opsi) => b(nama, en, idT, enT, opsi);
export const abyss = {
  judul: n("Abyss lantai 1 sampai 120", "Abyss floors 1 to 120"),
  ket: n(
    "Tim dan cara lewat dari Abyss Guide buatan Moriyaism, ditambah jawaban Discord resminya. Panduan aslinya punya video untuk banyak lantai.",
    "Teams and tricks from Moriyaism's Abyss Guide, plus answers from the official Discord. The original guide has videos for many floors.",
  ),
  baris: [
    b("Cara masuk dan biayanya", "Entry and cost", "Satu percobaan memakai 10 Energy, dan mengulang lantai yang sudah selesai gratis. Tidak ada batas waktu, jadi kembali saja nanti kalau timmu belum kuat.", "One attempt costs 10 Energy, and replaying a cleared floor is free. There is no deadline, so just come back later if your team is too weak.", {
      foto: [g("menu-abyss", "Menu Abyss, dengan daftar lantai dan tombol Statistics.", "The Abyss menu, with the floor list and the Statistics button.")],
    }),
    b("Empat hero yang paling berguna", "The four most useful heroes", "Adventurer Ras, Tamarinne, Camilla, dan Commander Lorina. Mereka menyelesaikan hampir semua lantai di bawah 100 dan banyak lantai di atasnya. Bangun yang masih kurang lebih dulu.", "Adventurer Ras, Tamarinne, Camilla and Commander Lorina. They clear nearly every floor below 100 and many above it. Build whichever one you are missing first.", {
      foto: [g("abyss-inti-1", "Inti Abyss: Adventurer Ras, Tamarinne, Camilla, dan Commander Lorina.", "The Abyss core: Adventurer Ras, Tamarinne, Camilla and Commander Lorina.")],
    }),
    lantai("Lantai 1-61", "Floors 1-61", "Arbiter Vildred sendirian, lalu ditemani Mercedes, Brieg, dan Sigret begitu kamu punya. Semuanya bisa auto.", "Arbiter Vildred alone, then joined by Mercedes, Brieg and Sigret as you get them. All of it works on auto."),
    lantai("Lantai 62: Sez", "Floor 62: Sez", "Jangan beri dia debuff. Kalau gilirannya mulai dengan debuff, dia membersihkannya, memulihkan 15% Health, dan punya 50% peluang dapat giliran tambahan. Pakai Tamarinne, Commander Lorina, Arbiter Vildred dengan skill dimatikan, dan Mercedes.", "Do not debuff him. If he starts his turn with a debuff, he cleanses it, heals 15% Health and has a 50% chance of an extra turn. Use Tamarinne, Commander Lorina, Arbiter Vildred with his skills switched off, and Mercedes."),
    lantai("Lantai 63-66", "Floors 63-66", "Auto dengan Tamarinne, Brieg, Mercedes, dan Arbiter Vildred. Kalau buntu, atur Soul Burn sendiri, atau ganti Mercedes dengan Iseria.", "Auto with Tamarinne, Brieg, Mercedes and Arbiter Vildred. If you get stuck, handle the Soul Burns by hand, or swap Mercedes for Iseria."),
    lantai("Lantai 67: Taranor Royal Guard", "Floor 67: Taranor Royal Guard", "Dia memantulkan 30% damage kritikal, jadi Commander Lorina bisa mati karena serangannya sendiri. Kikis pelan-pelan dengan Arky, guardian yang dipanggil dengan soul. Timnya Tamarinne, Brieg, Mercedes, dan Commander Lorina.", "He reflects 30% of critical damage, so Commander Lorina can kill herself. Wear him down with Arky, the guardian you summon with souls. The team is Tamarinne, Brieg, Mercedes and Commander Lorina."),
    lantai("Lantai 68-90", "Floors 68-90", "Tamarinne, Brieg, Mercedes, dan Commander Lorina menyelesaikan hampir semuanya dengan auto. Kalau buntu, atur Soul Burn sendiri.", "Tamarinne, Brieg, Mercedes and Commander Lorina clear almost all of it on auto. If you get stuck, handle the Soul Burns by hand.", {
      butir: [
        ["Lantai 83 (Scorpetra): satu hero kena Stun sampai salah satu musuh kecil mati. Hancurkan kristalnya dulu, dan bunuh lagi musuh yang bangkit.", "Floor 83 (Scorpetra): one hero is stunned until a small enemy dies. Destroy the crystal first, and kill the revived enemy again."],
        ["Lantai 85 (Dark Corvus): sesudah 20 giliran Attack-nya naik 1.000%. Jangan pakai Poison, karena tiap Poison memberinya 50% Combat Readiness.", "Floor 85 (Dark Corvus): after 20 turns he gains 1,000% Attack. Do not use Poison, because each one gives him 50% Combat Readiness."],
        ["Lantai 90 (Tenebria): di 50% Health muncul tiga bayangan. Bunuh yang berkata Reveal the Truth.", "Floor 90 (Tenebria): at 50% Health three phantoms appear. Kill the one that says Reveal the Truth."],
      ],
      foto: [g("abyss-68", "Tim untuk lantai 68-90: Tamarinne, Brieg, Mercedes, dan Commander Lorina.", "Team for floors 68-90: Tamarinne, Brieg, Mercedes and Commander Lorina.")],
    }),
    lantai("Lantai 91: Charlotte", "Floor 91: Charlotte", "Dia tidak menerima damage kecuali kena debuff, dan cuma jamur di sekitarnya yang bisa memberinya debuff. Pakai serangan satu target. Daydream Joker tidak bekerja di sini.", "She takes no damage unless she is debuffed, and only the mushrooms around her can do that. Use single-target attacks. Daydream Joker does not work here.", {
      langkah: [
        ["Bunuh jamur kuning: Unbuffable.", "Kill the yellow mushroom: Unbuffable."],
        ["Biru: Speed turun.", "Blue: lower Speed."],
        ["Ungu: Defense Break, waktunya menyerang.", "Purple: Defense Break, time to attack."],
        ["Merah paling akhir: Attack turun.", "Red last: lower Attack."],
      ],
      foto: [g("abyss-91", "Tim lantai 91, 95, dan 100: Adventurer Ras, Tamarinne, Iseria, dan Commander Lorina.", "Team for floors 91, 95 and 100: Adventurer Ras, Tamarinne, Iseria and Commander Lorina.")],
    }),
    lantai("Lantai 92: Tywin", "Floor 92: Tywin", "Lantai yang paling sering membuat pemain buntu. Di 70% dan 40% Health dia memasang barrier 10 giliran, yang cuma hilang oleh damage berkala atau extra damage.", "The floor where players get stuck most. At 70% and 40% Health he puts up a 10-turn barrier that only damage over time or extra damage can remove.", {
      butir: [
        ["Dua Arky, atau satu Arky dan satu Poison, cukup untuk menghapus barrier-nya.", "Two Arkys, or one Arky and one Poison, are enough to remove the barrier."],
        ["Belum punya Kiris? Pinjam lewat Grace of Growth, atau siapkan 60 soul untuk dua Arky tiap barrier muncul.", "No Kiris? Use Grace of Growth for her, or have 60 souls ready for two Arkys each time the barrier appears."],
        ["Effect Resistance-nya 70, jadi 55 Effectiveness sudah cukup.", "He has 70 Effect Resistance, so 55 Effectiveness is enough."],
        ["Selama dia punya buff, timmu tidak bisa menerima buff. Hapus dengan S3 Iseria.", "While he has a buff, your team cannot receive buffs. Remove it with Iseria's S3."],
      ],
      foto: [g("abyss-92", "Tim lantai 92: Angelic Montmorancy, Tamarinne, Iseria, dan Kiris.", "Floor 92 team: Angelic Montmorancy, Tamarinne, Iseria and Kiris.")],
    }),
    lantai("Lantai 93: Dominiel", "Floor 93: Dominiel", "Bunuh Zerato dulu, baru Dominiel menerima damage penuh. Jangan beri dia debuff, karena peluang counter-nya naik dari 20% jadi 100%.", "Kill Zerato first, and only then does Dominiel take full damage. Do not debuff her, because her counter chance goes from 20% to 100%.", {
      foto: [g("abyss-93", "Tim lantai 93: Angelic Montmorancy, Tamarinne, Commander Lorina, dan Adventurer Ras.", "Floor 93 team: Angelic Montmorancy, Tamarinne, Commander Lorina and Adventurer Ras.")],
    }),
    lantai("Lantai 94: Assassin Cidd", "Floor 94: Assassin Cidd", "Bisa auto. Klonnya cuma terluka oleh serangan area dan membuat Cidd terus Stealth, jadi bawa Mercedes. Di bawah 50% Health muncul 4 klon.", "This works on auto. His clones only take area damage and keep Cidd in Stealth, so bring Mercedes. Below 50% Health there are 4 clones.", {
      foto: [g("abyss-94", "Tim lantai 94: Angelic Montmorancy, Tamarinne, Adventurer Ras, dan Mercedes.", "Floor 94 team: Angelic Montmorancy, Tamarinne, Adventurer Ras and Mercedes.")],
    }),
    lantai("Lantai 95: Charles", "Floor 95: Charles", "Habiskan semua serangan besarmu di awal, sebelum S3 pertamanya. Skill itu memberinya barrier 50% dari Health maksimal. Dia juga membersihkan debuff kalau punya lebih dari dua. Timnya sama dengan lantai 91.", "Use all your big attacks right at the start, before his first S3. That skill gives him a barrier worth 50% of his max Health. He also cleanses if he has more than two debuffs. Use the same team as floor 91."),
    lantai("Lantai 96: Bellona", "Floor 96: Bellona", "Bisa auto dengan Adventurer Ras, Tamarinne, Iseria, dan Mercedes. Tiap sapu yang mati membersihkan debuff timmu dan memberi buff Defense. Hindari hero Ice, karena tiap serangan mereka memotong cooldown S3 Bellona 2 giliran.", "Works on auto with Adventurer Ras, Tamarinne, Iseria and Mercedes. Each broom you kill cleanses your team and gives a Defense buff. Avoid Ice heroes, because every hit from one cuts Bellona's S3 cooldown by 2 turns.", {
      foto: [g("abyss-96", "Tim lantai 96: Adventurer Ras, Tamarinne, Iseria, dan Mercedes.", "Floor 96 team: Adventurer Ras, Tamarinne, Iseria and Mercedes.")],
    }),
    lantai("Lantai 97-100", "Floors 97-100", "Lantai 97, 98, dan 99: Adventurer Ras, Tamarinne, Angelic Montmorancy, dan Commander Lorina. Lantai 98 bisa auto. Untuk Apocalypse Ravi di lantai 100, ganti Angelic Montmorancy dengan Iseria.", "Floors 97, 98 and 99: Adventurer Ras, Tamarinne, Angelic Montmorancy and Commander Lorina. Floor 98 works on auto. For Apocalypse Ravi on floor 100, swap Angelic Montmorancy for Iseria."),
    lantai("Lantai 101-120: dua tim inti", "Floors 101-120: two core teams", "Mulai sini kamu butuh equipment yang sungguh bagus. Dua susunan ini menutup sebagian besar lantai.", "From here you need properly good gear. These two line-ups cover most floors.", {
      butir: [
        ["Adventurer Ras, Tamarinne, Camilla, dan Commander Lorina: lantai 105, 108, 109, 110, 112, dan 115. Daydream Joker tidak bekerja di 105.", "Adventurer Ras, Tamarinne, Camilla and Commander Lorina: floors 105, 108, 109, 110, 112 and 115. Daydream Joker does not work on 105."],
        ["Adventurer Ras, Tamarinne, Taranor Guard, dan Camilla atau Kitty Clarissa: lantai 104, 113, 116, 117, dan 120.", "Adventurer Ras, Tamarinne, Taranor Guard, and Camilla or Kitty Clarissa: floors 104, 113, 116, 117 and 120."],
      ],
      foto: [g("abyss-inti-2", "Tim inti kedua: Adventurer Ras, Tamarinne, Camilla, dan Taranor Guard.", "The second core team: Adventurer Ras, Tamarinne, Camilla and Taranor Guard.")],
    }),
    lantai("Lantai 101-119 dengan tim khusus", "Floors 101-119 that need another team", "Lantai yang tidak ditutup dua tim inti di atas.", "The floors that the two core teams above do not cover.", {
      butir: [
        ["101 (Furious): Adventurer Ras, Angelic Montmorancy, Iseria, dan Kiris.", "101 (Furious): Adventurer Ras, Angelic Montmorancy, Iseria and Kiris."],
        ["102 (Celine), 111 (Mui), dan 118 (Remnant Violet): Adventurer Ras, Tamarinne, Camilla, dan Cermia. Daydream Joker tidak bekerja di 102.", "102 (Celine), 111 (Mui) and 118 (Remnant Violet): Adventurer Ras, Tamarinne, Camilla and Cermia. Daydream Joker does not work on 102."],
        ["103 (Dingo): Brieg, Tamarinne, Mercedes, dan Genesis Ras.", "103 (Dingo): Brieg, Tamarinne, Mercedes and Genesis Ras."],
        ["106 (Luluca): Brieg, Tamarinne, Camilla, dan Commander Lorina.", "106 (Luluca): Brieg, Tamarinne, Camilla and Commander Lorina."],
        ["107 (Pavel): Adventurer Ras, Tamarinne, Death Dealer Ray, dan Commander Lorina.", "107 (Pavel): Adventurer Ras, Tamarinne, Death Dealer Ray and Commander Lorina."],
        ["114 (Sage Baal and Sezan): Destina, Roana, Iseria, dan Bellona.", "114 (Sage Baal and Sezan): Destina, Roana, Iseria and Bellona."],
        ["119 (Kawerik): Adventurer Ras, Tamarinne, Specter Tenebria, dan Diene.", "119 (Kawerik): Adventurer Ras, Tamarinne, Specter Tenebria and Diene."],
      ],
    }),
    b("Fenne lemah di bos Earth", "Fenne struggles against Earth bosses", "Ganti dia dengan Afternoon Soak Flan atau Fenris, saran seorang pemain senior.", "Swap her for Afternoon Soak Flan or Fenris, one veteran player suggests."),
    b("Challenge Abyss", "Challenge Abyss", "Terbuka sesudah lantai 80 dan memakai 30 Energy. Dua hero dengan kelas yang sama tidak boleh ada dalam satu tim.", "It opens after floor 80 and costs 30 Energy. Two heroes of the same class cannot be on one team.", {
      butir: [
        ["Tiga bintangnya boleh didapat di percobaan yang berbeda. Kerjakan Trial dengan satu tim dan Restriction dengan tim lain.", "The three stars can come from separate runs. Do the Trial with one team and the Restriction with another."],
        ["Tahap 1 (Purrgis): jangan pakai serangan area, dan bawa Immunity.", "Stage 1 (Purrgis): no area attacks, and bring Immunity."],
        ["Tahap 10 (Sez): jangan beri debuff. Di bawah 40% Health dia langsung memakai Encroach, jadi trial-nya gagal sesudah sekitar 3 gilirannya.", "Stage 10 (Sez): do not debuff him. Below 40% Health he uses Encroach at once, so the trial fails after about 3 of his turns."],
      ],
    }),
    b("Sesudah lantai 100", "After floor 100", "Automaton Tower level 4 langsung terbuka begitu kamu menyelesaikan Abyss 100. Jadi kerjakan Abyss dulu, baru serius di menara itu.", "Automaton Tower level 4 opens at once when you clear Abyss 100. So do the Abyss first and take the tower seriously afterwards."),
  ],
};
