// Halaman topik Skibidi Tower Defense: rute pemula & mode, serta statistik dan peran unit. Trait, Watchman of Doom, dan trading ada di skibidi-td-topik.mjs.
// Baris bertanda "UBAH:" memuat hal yang bisa berubah karena update Tahun Baru atau penyeimbangan ulang; cek lagi setiap ada update.
const n = (id, en) => ({ id, en });
const G = "/assets/catatan/skibidi-tower-defense";
const UKURAN = {
  match: [960, 711], "auto-upgrade": [440, 125], restart: [560, 266],
  "camera-man": [500, 715], "sinister-match": [840, 642], buffs: [560, 163], "sinister-stats": [420, 1127], "autsm-stats": [420, 947], "gtoilet-stats": [420, 1013],
  "trititan-stats": [420, 900], "firework-stats": [440, 571], "clockman-stats": [440, 597], "reaper-stats": [420, 786], meddyson: [440, 707],
  "trait-screen": [960, 597], "event-area": [800, 531], "doomsday-window": [900, 598], "wod-recipe": [960, 427], materials: [900, 400], "crate-material": [520, 496],
  "win-35": [390, 136], "win-53": [382, 136], "wod-team": [560, 183], "wod-stats": [420, 689], "wod-abilities": [420, 712],
  "duped-dot": [560, 293], "duped-tooltip": [440, 547], "inventory-dots": [937, 410],
  quest: [840, 111],
};
export const g = (nama, id, en) => ({ src: `${G}/${nama}.webp`, lebar: UKURAN[nama][0], tinggi: UKURAN[nama][1], id, en, ...(UKURAN[nama][0] > 700 ? { penuh: true } : {}) });
export const gambarTopik = Object.keys(UKURAN);

export const beginner = {
  judul: n("Rute pemula dan semua mode", "Beginner route and every mode"),
  ket: n(
    "Dari jawaban pemain di Discord resminya (30 dan 31 Desember 2026), layar di dalam game, badge Roblox, dan catatan update resmi.",
    "From player answers on the official Discord (30 and 31 December 2026), in-game screens, the Roblox badges and official update notes.",
  ),
  baris: [
    { nama: n("1. Yang dikerjakan lebih dulu", "1. What to do first"),
      id: "Kumpulkan kemenangan di map mudah dulu. Kemenangan memberi coin dan gem, menaikkan level unit, dan membuka penukaran kode.",
      en: "Collect wins on the easy maps first. Wins pay coins and gems, level up your units and unlock code redeeming.",
      langkah: {
        id: ["Main di Toilet Town. Badge resminya menyebut ini map termudah.", "Lanjut ke Camera Base, yang menurut badge-nya map termudah kedua.", "Sebelum mulai, lihat hadiah gem dan coin tiap kesulitan. Pilih yang paling tinggi yang pasti kamu menangkan.", "Isi tim dengan satu unit damage murah dan satu unit farm. Lihat bagian 3 dan 4.", "Tukar kode setelah menang beberapa kali. Developer tidak menyebut jumlah pastinya."],
        en: ["Play Toilet Town. The official badge calls it the easiest map.", "Move on to Camera Base, the second easiest map according to its badge.", "Before you start, look at the gems and coins each difficulty pays. Pick the highest one you are sure to win.", "Fill your team with one cheap damage unit and one farm unit. See parts 3 and 4.", "Redeem codes after a few wins. The developer does not give an exact number."],
      } },
    // UBAH: tombol AUTO di kartu Upgrade; cek apakah sudah ada di game.
    { nama: n("2. Membaca layar pertandingan", "2. Reading the match screen"),
      id: "Kamu membawa 5 unit. Uangmu ada tepat di atas kelima slot itu, dan harga di bawah tiap unit adalah biaya memasangnya.",
      en: "You bring 5 units. Your money is shown right above those slots, and the price under each unit is what it costs to place.",
      butir: {
        id: ["Game Speed di kiri bawah: x1, x1.5, dan x2. Di screenshot ini x2 terkunci, karena butuh pass berbayar.", "Auto Skip langsung memanggil wave berikutnya. Matikan kalau pertahananmu belum siap.", "Auto upgrade menaikkan unit sendiri begitu uangnya cukup. Sampai sekarang letaknya di menu Units, kata pemain. Tombol AUTO di kartu Upgrade baru ditunjukkan developer pada 30 Desember, jadi mungkin belum ada di game-mu."],
        en: ["Game Speed at the bottom left: x1, x1.5 and x2. In this screenshot x2 is locked, because it needs a paid pass.", "Auto Skip calls the next wave right away. Turn it off while your defence is not ready.", "Auto upgrade improves a unit by itself once you can afford it. So far it sits in the Units menu, players say. The AUTO button on the Upgrade card was only shown by the developer on 30 December, so it may not be in your game yet."],
      },
      foto: [g("match", "Layar pertandingan: lima slot unit, uang, dan Game Speed", "The match screen: five unit slots, your money and Game Speed"), g("auto-upgrade", "Tombol Upgrade dengan sakelar AUTO", "The Upgrade button with its AUTO switch")] },
    // UBAH: pemain menduga Frozen Cameraman akan dilemahkan saat penyeimbangan ulang.
    { nama: n("3. Unit damage pertama", "3. Your first damage unit"), kelas: "units",
      id: "Icethrower dan Frozen Cameraman paling sering disarankan untuk awal. Pilih yang bisa kamu dapat lebih dulu.",
      en: "Icethrower and Frozen Cameraman are the most common suggestions for the start. Take whichever you can get first.",
      butir: {
        id: ["Frozen Cameraman: bisa dipasang tanpa batas jumlah dan damage-nya besar untuk unit Epic, kata pemain. Jangkauannya pendek.", "Kelemahannya harga: $1.500 sekali pasang, atau $3.000 dengan trait Prime III. Di map dengan uang awal kecil, buka dengan unit yang lebih murah.", "Icethrower lebih mahal kalau dicari lewat trade, kata seorang pemain.", "Pablo versi Mythic disebut sebagai pengganti Frozen Cameraman."],
        en: ["Frozen Cameraman: players say you can place as many as you like and that he hits hard for an Epic unit. His range is short.", "His weakness is the price: $1,500 each, or $3,000 with the Prime III trait. On maps with little starting money, open with something cheaper.", "Icethrower costs more to trade for, one player says.", "The Mythic Pablo is named as a replacement for Frozen Cameraman."],
      } },
    { nama: n("4. Satu unit farm sudah cukup", "4. One farm unit is enough"), kelas: "units",
      id: "Unit farm menghasilkan uang selama pertandingan. Pasang di awal, saat musuh masih lemah, lalu pakai uangnya untuk upgrade.",
      en: "Farm units earn money during the match. Place them early, while enemies are weak, then spend the income on upgrades.",
      butir: {
        id: ["Main sendirian: satu jenis farm cukup, misalnya Reindeer Speakerman.", "Main bersama: Chief Scientist Cameraman lebih berguna, karena ia menggandakan pendapatan farm lain.", "Trait Bargain III di unit farm memotong biayanya, jadi farm-mu terpasang lebih cepat."],
        en: ["Playing alone: one kind of farm is enough, for example Reindeer Speakerman.", "Playing with others: Chief Scientist Cameraman does more, because he doubles the income of other farms.", "The Bargain III trait on a farm unit cuts its cost, so your farm is up sooner."],
      } },
    { nama: n("5. Contoh pembukaan untuk mode sulit", "5. A sample opening for hard modes"),
      id: "Ini susunan dari pemain, bukan resep pasti. Pemain yang bertanya bilang cara serupa belum berhasil untuknya di Last Stand Brutal.",
      en: "These come from players and are no guarantee. The player who asked said a similar plan did not work out in Last Stand Brutal.",
      butir: {
        id: ["Pembukaan: tiga Frozen Cameraman dengan Prime III, lalu dua Reindeer Speakerman dengan Bargain III.", "Tanpa Godly dan Cosmic: \"mech cam\", Icethrower, dan Reindeer Speakerman, kata pemain lain.", "Uang awal bisa berbeda. Dua pemain menyebut $10 ribu dan $12 ribu, jadi lihat angkamu sendiri sebelum meniru."],
        en: ["Opening: three Frozen Cameramen with Prime III, then two Reindeer Speakermen with Bargain III.", "Without Godly or Cosmic units: \"mech cam\", Icethrower and Reindeer Speakerman, says another player.", "Starting money may differ. Two players name $10 thousand and $12 thousand, so check your own number before you copy this."],
      } },
    { nama: n("6. Menaikkan level unit", "6. Levelling up units"),
      id: "Level maksimum adalah 25. Dari angka di layar, tiap level butuh 850 XP lebih banyak daripada level sebelumnya: 850 di level 1, 3.400 di level 4, dan 21.250 di level 25.",
      en: "The maximum level is 25. Going by the in-game numbers, every level needs 850 XP more than the one before: 850 at level 1, 3,400 at level 4 and 21,250 at level 25.",
      butir: {
        id: ["Pakai unitnya di pertandingan. Endless paling sering disarankan, dan seorang pemain bilang levelnya penuh dalam 2 sampai 3 jam.", "Trait Prodigy memberi XP 2 kali lipat menurut wiki pemain. Ganti lagi sesudah levelnya penuh."],
        en: ["Use the unit in matches. Endless is the usual advice, and one player says it fills the level in 2 to 3 hours.", "The Prodigy trait gives 2 times the XP according to the player wiki. Replace it once the level is full."],
      } },
    { nama: n("7. Mencari gem dan coin", "7. Earning gems and coins"),
      id: "Gem dipakai untuk trait dan crate, jadi ini yang paling cepat habis.",
      en: "Gems pay for traits and crates, so they run out first.",
      butir: {
        id: ["Map yang lebih sulit membayar lebih banyak, sampai 50% di map tersulit, menurut catatan update Februari 2025.", "Kesulitan terendah sudah tidak dikenai potongan hadiah sejak update yang sama.", "Main bersama teman memberi tambahan coin, kata halaman resminya.", "Selama event-nya dibuka, Doomsday adalah jawaban paling umum untuk mencari gem."],
        en: ["Harder maps pay more, up to 50% on the hardest ones, according to the February 2025 update notes.", "The lowest difficulty no longer has a reward penalty since that same update.", "Playing with friends gives a coin boost, says the official game page.", "While the event is open, Doomsday is the usual answer for farming gems."],
      } },
    { nama: n("8. Unit gratis dari area AFK", "8. Free units from the AFK area"),
      id: "Beberapa Legendary lama bisa didapat dari area AFK di lobby, kata beberapa pemain. Cek dulu isinya sebelum menukar unit bagus untuk Legendary lama.",
      en: "Several players say some old Legendaries come from the AFK area in the lobby. Check what it offers before you trade a good unit for an old Legendary.",
      butir: {
        id: ["Seorang pemain baru sadar setelah melepas TriTitan versi Natal untuk beberapa Legendary lama.", "Seorang pemain menyebut Reindeer Speakerman juga ada di sana. Belum ada yang membenarkannya."],
        en: ["One player only found out after giving up the Christmas TriTitan for several old Legendaries.", "One player says Reindeer Speakerman is in there too. Nobody has confirmed it."],
      } },
    { nama: n("Nightmare dan Insane", "Nightmare and Insane"),
      id: "Coba Insane dulu. Nightmare berisi 60 wave dan ditutup boss Astro Duchess, dan seorang pemain bilang kamu butuh unit Godly untuk menang.",
      en: "Try Insane first. Nightmare has 60 waves and ends with the Astro Duchess boss, and one player says you need a Godly unit to win.",
      butir: {
        id: ["Sejak Oktober 2024, musuh Nightmare 2 kali lebih kuat dan hadiahnya 25% lebih besar.", "Di patch yang sama, musuh Insane menjadi 50% lebih kuat dengan hadiah 10% lebih besar.", "Di Insane, siapkan damage satu target untuk Necromancer Toilet di wave 50."],
        en: ["Since October 2024, Nightmare enemies are 2 times as tough and it pays 25% more.", "In the same patch, Insane enemies became 50% tougher with 10% better rewards.", "In Insane, have single-target damage ready for the Necromancer Toilet on wave 50."],
      } },
    { nama: "Endless",
      id: "Endless tidak punya wave terakhir dan bisa dimainkan di semua map. Mainkan untuk XP unit dan papan peringkat, karena beberapa pemain menilai hadiah lainnya kecil.",
      en: "Endless has no last wave and works on every map. Play it for unit XP and the leaderboard, because several players call its other rewards poor.",
      butir: {
        id: ["Santa Titan TV Man paling sering disebut untuk wave tinggi, karena ia terus menguat selama pertandingan.", "Samurai Cameraman dulu jatuh dari mode ini, tapi pemain bilang pada 30 Desember unit ini sudah tidak bisa didapat.", "Bawa healer. Musuh di Endless sering memberi stun, menurut wiki pemain (Maret 2025).", "Bawa juga booster dan unit yang memperlambat musuh."],
        en: ["Santa Titan TV Man is named most often for high waves, because he keeps growing during the match.", "Samurai Cameraman used to drop from this mode, but players said on 30 December that he can't be obtained any more.", "Bring a healer. Endless enemies stun a lot, according to the player wiki (March 2025).", "Also bring a booster and units that slow enemies."],
      } },
    { nama: n("Endurance dan Last Stand", "Endurance and Last Stand"), kelas: "watchman-of-doom",
      id: "Keduanya punya kesulitan Brutal. Menangkan Endurance di Hard lebih dulu, karena misi pertama Doomsday memintanya, kata seorang pemain.",
      en: "Both have a Brutal difficulty. Beat Endurance on Hard first, because the first Doomsday mission asks for it, says one player.",
      butir: {
        id: ["Last Stand Chapter 6 di Brutal dinilai sangat sulit. Musuh cepat sudah datang di wave 2 sampai 3, jadi pasang unit murah dulu, bukan farm.", "Ada tugas menang Brutal tanpa Godly dan Cosmic. Unit Exclusive boleh dipakai, kata seorang pemain, dan ia menyarankan Upgraded Large TV Man."],
        en: ["Last Stand Chapter 6 on Brutal is considered very hard. Fast enemies arrive on wave 2 to 3, so place cheap units before any farm.", "There is a task to win Brutal without Godly or Cosmic units. Exclusive units are allowed, says one player, who suggests Upgraded Large TV Man."],
      } },
    { nama: "Episode 78",
      id: "Event ini terakhir kembali selama 12 hari pada Desember 2025, jadi cek dulu apakah sedang dibuka. Mulai dari Normal. Menurut catatan update Juni 2025, Chapter 1 dan 2 di Normal meminjamkan unit penghasil uang.",
      en: "This event last returned for 12 days in December 2025, so check first whether it is open. Start on Normal. According to the June 2025 update notes, Chapters 1 and 2 lend you a money-making unit on Normal.",
      butir: {
        id: ["Chapter 2 punya dua jalur. Cari titik yang menjangkau keduanya, dan taruh unit cliff di atas reruntuhan.", "Musuh dengan Astro Shield hanya kehilangan 1 per pukulan. Bawa unit dengan serangan cepat."],
        en: ["Chapter 2 has two lanes. Look for spots that reach both, and put cliff units on top of the ruins.", "Enemies with an Astro Shield only lose 1 per hit. Bring units that attack fast."],
      } },
    // UBAH: tombol Restart ditunjukkan developer 30 Des; cek apakah sudah ada untuk semua.
    { nama: n("Mengulang pertandingan", "Restarting a match"),
      id: "Tombol Restart masih baru dan ditunjukkan developer pada 30 Desember. Tombol ini membawamu kembali ke wave 1, dan semua hadiah dari pertandingan itu hilang. Pakai hanya kalau pembukaanmu gagal, jangan di wave akhir.",
      en: "The Restart button is new, shown by the developer on 30 December. It sends you back to wave 1, and all rewards of that run are lost. Use it only when your opening fails, never in the last waves.",
      foto: [g("restart", "Peringatan sebelum pertandingan diulang", "The warning before a match restarts")] },
    { nama: n("Kesalahan yang mahal", "Expensive mistakes"), kelas: "trading",
      id: "Yang ini paling sering disesali pemain baru.",
      en: "These are the ones new players regret most.",
      butir: {
        id: ["Menjual atau melepas unit utama. Kunci dengan tombol Lock di menu Units.", "Menghabiskan gem untuk trait di unit yang sebentar lagi diganti.", "Mengira semua istilah di chat berasal dari game ini. Summon memakai shard dan \"act -2\" adalah milik game Skibidi lain.", "Mencari mode PvP. Pemain menulis mode itu sudah tidak ada."],
        en: ["Selling or giving away your main unit. Lock it with the Lock button in the Units menu.", "Spending gems on traits for a unit you will soon replace.", "Thinking every term in the chat is from this game. Summoning with shards and \"act -2\" belong to other Skibidi games.", "Looking for PvP. Players write that the mode is gone."],
      } },
  ],
};

export const units = {
  judul: n("Statistik, ability, dan peran unit", "Unit stats, abilities and roles"),
  ket: n(
    "Angka dibaca dari tooltip di dalam game, 30 dan 31 Desember 2026. Penyeimbangan ulang sesudah update Tahun Baru bisa mengubahnya.",
    "Numbers read from in-game tooltips, 30 and 31 December 2026. The rebalance after the New Year's update may change them.",
  ),
  baris: [
    { nama: n("Cara membaca tooltip", "How to read a tooltip"), kelas: "traits",
      id: "Angka kiri adalah stat saat unit baru dipasang, angka kanan saat upgrade-nya penuh. Bandingkan unit dari angka kanan, lalu lihat apakah kamu mampu membayar upgrade-nya.",
      en: "The left number is the stat when you place the unit, the right one is after every upgrade. Compare units by the right number, then ask yourself whether you can pay for those upgrades.",
      butir: {
        id: ["Speed adalah jeda antar serangan, jadi makin kecil makin baik.", "Angka di tooltip belum menghitung trait. Upgraded G-Toilet tertulis 200K DPS, baik dengan Master maupun Grandmaster.", "Exist adalah jumlah unit itu yang beredar di seluruh game."],
        en: ["Speed is the time between attacks, so lower is better.", "Tooltip numbers do not include the trait. Upgraded G-Toilet shows 200K DPS with both Master and Grandmaster.", "Exist is how many of that unit are around in the whole game."],
      },
      foto: [g("camera-man", "Tooltip Camera Man: DPS 50 saat dipasang, 750 saat penuh", "The Camera Man tooltip: 50 DPS when placed, 750 at full upgrade")] },
    // UBAH: kotak Active buffs terbit bersama update Tahun Baru.
    { nama: n("Angka sebenarnya di pertandingan", "The real numbers in a match"),
      id: "Klik unit yang sudah terpasang. Kartunya menghitung upgrade, trait, dan bantuan booster. Contohnya Sinister Clockman ini: tooltip-nya 400K DPS, tapi di samping Rave Speakerman menjadi 600.000.",
      en: "Click a unit you have placed. Its card includes upgrades, trait and booster effects. Take this Sinister Clockman: his tooltip says 400K DPS, but next to a Rave Speakerman he reaches 600,000.",
      butir: {
        id: ["Rave Speakerman yang penuh memberi range +35% dan cooldown -33%.", "Kotak Active buffs, yang menurut developer terbit bersama update Tahun Baru, menunjukkan siapa yang membantu dan siapa yang merugikan. Scrooge Clockman memotong 20% damage unit di dekatnya."],
        en: ["A fully upgraded Rave Speakerman gives +35% range and -33% cooldown.", "The Active buffs box, which the developer says arrives with the New Year's update, shows who helps and who hurts. Scrooge Clockman takes 20% off the damage of units near him."],
      },
      foto: [g("sinister-match", "Kartu Sinister Clockman di pertandingan, 600.000 DPS", "Sinister Clockman's card in a match, 600,000 DPS"), g("buffs", "Rave Speakerman membantu, Scrooge Clockman mengurangi 20% damage", "Rave Speakerman helps, Scrooge Clockman takes away 20% damage")] },
    { nama: "Sinister Clockman",
      id: "Cosmic dengan DPS tooltip tertinggi di halaman ini. Simpan Time Stop untuk boss atau saat pertahananmu hampir jebol.",
      en: "The Cosmic with the highest tooltip DPS on this page. Save Time Stop for a boss or for when your defence is about to break.",
      butir: {
        id: ["DPS 20.000 sampai 400K, range 40 sampai 70, dengan splash 9.", "Time Blade: terisi dari musuh yang ia kalahkan, lalu menebas satu garis dengan 2x damage.", "Time Stop: menghentikan seluruh map selama 10 detik, kecuali unitmu.", "Time of Decay: memperlambat musuh di dekatnya dan memotong 30% HP maksimum mereka, kalau tidak bershield."],
        en: ["20,000 to 400K DPS, range 40 to 70, with splash 9.", "Time Blade: charges from the enemies he defeats, then cuts through a line for 2x damage.", "Time Stop: freezes the whole map for 10 seconds, except your units.", "Time of Decay: slows nearby enemies and cuts their maximum health by 30%, if they have no shield."],
      },
      foto: [g("sinister-stats", "Tooltip Sinister Clockman", "Sinister Clockman's tooltip")] },
    { nama: "Watchman of Doom", kelas: "watchman-of-doom",
      id: "Cosmic dari crafting dengan 245K DPS dan range 80 saat penuh. Resep, bahan, dan cara memakai ability-nya ada di halamannya sendiri. Pemain masih berbeda pendapat soal siapa yang lebih kuat, ia atau Sinister Clockman.",
      en: "A crafted Cosmic with 245K DPS and range 80 at full upgrade. His recipe, materials and abilities have their own page. Players still disagree on whether he or Sinister Clockman is stronger." },
    { nama: "Astro Upgraded Titan Speakerman",
      id: "Cosmic yang tahan stun. Beberapa pemain menjadikannya damage utama di Doomsday, dan yang berhasil menyarankan trait Prime III.",
      en: "A Cosmic that shrugs off stuns. Several players use him as main damage in Doomsday, and the advice there is the Prime III trait.",
      butir: {
        id: ["DPS 7.500 sampai 150K, damage 21.000 sampai 345K, range 46 sampai 63.", "Stun pada unit ini 90% lebih singkat.", "Setiap tembakan keempat menjadi tombak yang memberi stun ke semua musuh.", "Seismic Counter: tunggu sampai 10 charge, lalu lepaskan untuk range 2 kali lipat dan 4x damage satu siklus."],
        en: ["7,500 to 150K DPS, 21,000 to 345K damage, range 46 to 63.", "Stuns on this unit last 90% less time.", "Every fourth volley becomes a spear that stuns all enemies.", "Seismic Counter: wait for 10 charges, then release it for 2 times the range and 4x cycle damage."],
      },
      foto: [g("autsm-stats", "Tooltip Astro Upgraded Titan Speakerman", "Astro Upgraded Titan Speakerman's tooltip")] },
    { nama: "Upgraded G-Toilet",
      id: "Nyalakan Focus Switch untuk boss, matikan untuk gerombolan. Tanpa Focus Switch, damage-nya terbagi ke beberapa musuh.",
      en: "Turn Focus Switch on for bosses and off for crowds. Without it, his damage is split over several enemies.",
      butir: {
        id: ["DPS 25.000 sampai 200K, range 50 sampai 80.", "50% damage tambahan ke toilet Astro.", "Laser Core: satu ledakan sebesar 10x damage dengan splash 30.", "Passive G-Squad belum berfungsi. Tooltip-nya sendiri menulis \"Coming soon\"."],
        en: ["25,000 to 200K DPS, range 50 to 80.", "50% more damage to Astro toilets.", "Laser Core: one explosion for 10x damage with splash 30.", "The G-Squad passive does nothing yet. The tooltip itself says \"Coming soon\"."],
      },
      foto: [g("gtoilet-stats", "Tooltip Upgraded G-Toilet", "Upgraded G-Toilet's tooltip")] },
    { nama: "Galactic TriTitan",
      id: "Punya serangan dekat dan serangan jauh, jadi pasang dekat jalur supaya keduanya kena. Seorang pemain bilang unit ini tidak cukup kuat sendirian di Endurance.",
      en: "He has a close and a long attack, so place him near the path to use both. One player says he can't hold Endurance on his own.",
      butir: {
        id: ["DPS 15.000 sampai 187,5K. Range dekat 20 sampai 40, range jauh 50 sampai 90.", "Singularity: menarik toilet di dekatnya, menahannya 5 detik, lalu meledak dengan 2x damage."],
        en: ["15,000 to 187.5K DPS. Close range 20 to 40, long range 50 to 90.", "Singularity: pulls in nearby toilets, holds them for 5 seconds, then explodes for 2x damage."],
      },
      foto: [g("trititan-stats", "Tooltip Galactic TriTitan", "Galactic TriTitan's tooltip")] },
    // UBAH: pemain menduga batas pasang Firework Master akan dibatasi.
    { nama: "2025 Firework Master Cameraman",
      id: "DPS-nya cuma 15.000, tapi jumlahnya tidak dibatasi, kata beberapa pemain. Kekuatannya datang dari memasang banyak sekaligus.",
      en: "Only 15,000 DPS, but several players say there is no limit on how many you place. His strength comes from numbers.",
      butir: {
        id: ["Range 35 sampai 70 dengan splash 10.", "Membakar musuh sampai 30 detik, dan punya peluang 50% untuk memberi stun sampai 1 detik.", "Hindari Grandmaster di unit ini. Biayanya naik 200%, jadi kamu memasang lebih sedikit. Seorang pemain menyarankan Master."],
        en: ["Range 35 to 70 with splash 10.", "Burns enemies for up to 30 seconds, with a 50% chance to stun for up to 1 second.", "Avoid Grandmaster on this unit. It raises his cost by 200%, so you place fewer. One player recommends Master."],
      },
      foto: [g("firework-stats", "Tooltip 2025 Firework Master Cameraman", "2025 Firework Master Cameraman's tooltip")] },
    { nama: "Upgraded Titan Clockman",
      id: "Godly pengendali. TimeStasis menghentikan semua musuh dalam jangkauannya selama 5 detik, jadi taruh di titik yang juga dijangkau unit damage-mu.",
      en: "A Godly for crowd control. TimeStasis stops every enemy in range for 5 seconds, so put him where your damage units can reach too.",
      butir: {
        id: ["DPS 2.000 sampai 40.000, range 30 sampai 50, dengan splash 5.", "BladeBoomerang: melempar pedang untuk 75k damage, dengan jeda 60 detik."],
        en: ["2,000 to 40,000 DPS, range 30 to 50, with splash 5.", "BladeBoomerang: throws his sword for 75k damage, with a 60-second cooldown."],
      },
      foto: [g("clockman-stats", "Tooltip Upgraded Titan Clockman", "Upgraded Titan Clockman's tooltip")] },
    { nama: "Upgraded Titan Reaper",
      id: "Godly yang makin kuat dari musuh yang ia kalahkan sendiri. Pasang di awal jalur supaya cepat mengumpulkan soul.",
      en: "A Godly that grows with every enemy he defeats himself. Place him early on the path so he collects souls quickly.",
      butir: {
        id: ["DPS 1.000 sampai 26.250, range pendek 25 sampai 35, menyerang dalam kerucut 60 derajat.", "Setiap 5 soul menjadi satu Soul Orb. Setiap 50 soul menambah damage orb 1x, sampai 10x.", "Lepaskan Soul Barrage saat boss lewat. Orb-nya ditembakkan tiap 0,25 detik."],
        en: ["1,000 to 26,250 DPS, a short range of 25 to 35, attacking in a 60 degree cone.", "Every 5 souls become one Soul Orb. Every 50 souls add 1x orb damage, up to 10x.", "Release Soul Barrage when a boss passes. The orbs fire every 0.25 seconds."],
      },
      foto: [g("reaper-stats", "Tooltip Upgraded Titan Reaper", "Upgraded Titan Reaper's tooltip")] },
    { nama: "Santa Meddyson",
      id: "Pendukung yang mempercepat seluruh pertandingan. Dengan pass 2x, kecepatannya menjadi 2,5x. Tanpa pass, kamu tetap mencapai 2x kalau unit ini sudah di-upgrade penuh dan Santa Speed dinyalakan.",
      en: "A support unit that speeds up the whole match. With the 2x pass you reach 2.5x. Without it, you still reach 2x once he is fully upgraded and Santa Speed is switched on.",
      butir: {
        id: ["Santa Speed: tambahan dari +0,1x sampai +0,5x. Memasang dua tidak menambah lagi.", "Pinned Comment: musuh terkuat dalam jangkauan menerima 15% damage tambahan.", "Notified: saat boss masuk, unit di dekatnya menyerang 25% lebih cepat dan kebal stun selama 10 detik.", "Seorang pemain memangkas satu clear Doomsday dari 8:45 menjadi sekitar 7 menit dengan unit ini."],
        en: ["Santa Speed: adds +0.1x to +0.5x. Placing two does not stack.", "Pinned Comment: the strongest enemy in range takes 15% more damage.", "Notified: when a boss enters, nearby units attack 25% faster and can't be stunned for 10 seconds.", "One player cut a Doomsday clear from 8:45 to about 7 minutes with him."],
      },
      foto: [g("meddyson", "Ability Santa Meddyson", "Santa Meddyson's abilities")] },
    { nama: "Santa Titan TV Man",
      id: "Pilihan utama untuk Endless. Boost yang ia berikan ke dirinya sendiri permanen selama pertandingan, jadi makin lama makin kuat.",
      en: "The first choice for Endless. The boosts he gives himself last for the whole match, so he gets stronger the longer it goes on.",
      butir: {
        id: ["Pasang seawal mungkin supaya boost-nya sempat menumpuk.", "Di Doomsday yang selesai dalam beberapa menit, kelebihan ini kurang terasa."],
        en: ["Place him as early as you can, so the boosts have time to build up.", "In Doomsday runs that end within minutes, this advantage matters less."],
      } },
    { nama: n("Farm: Reindeer, Chief Scientist, atau Scrooge", "Farm: Reindeer, Chief Scientist or Scrooge"),
      id: "Reindeer Speakerman dan Chief Scientist Cameraman paling sering disebut terbaik, dan keduanya cocok dipasang bersama.",
      en: "Reindeer Speakerman and Chief Scientist Cameraman are most often called the best, and they work well together.",
      butir: {
        id: ["Reindeer Speakerman: tiap 1 menit memberi kado berisi elf, uang, atau perbaikan base. Unit di dekatnya menghasilkan 10% uang lebih banyak, kata seorang pemain.", "Chief Scientist Cameraman: hanya 1 per pertandingan, dan menggandakan pendapatan farm lain. Tanpa farm lain, ia tidak banyak gunanya.", "Scrooge Clockman: paling murah, tapi farm lain menjadi tidak menghasilkan, kata seorang pemain. Damage di dekatnya juga turun 20%.", "King Scientist Clockman: maksimal 4 unit, sekaligus menaikkan damage 15%."],
        en: ["Reindeer Speakerman: every 1 minute he drops a present with elves, money or base healing. Units near him earn 10% more money, one player says.", "Chief Scientist Cameraman: only 1 per match, and he doubles the income of other farms. Without other farms he does little.", "Scrooge Clockman: the cheapest, but other farms then earn nothing, says one player. Damage near him also drops by 20%.", "King Scientist Clockman: up to 4 units, and he raises damage by 15% as well."],
      } },
    { nama: n("Unit dengan aturan pasang khusus", "Units with special placement rules"),
      id: "Kalau sebuah unit tidak mau terpasang, biasanya ini sebabnya. Game-nya tidak selalu memberi pesan.",
      en: "If a unit refuses to go down, this is usually why. The game does not always tell you.",
      butir: {
        id: ["Unit yang pemain sebut \"golden sniper\" biasanya butuh tempat tinggi, dan peti di map juga dihitung. Seorang pemain berhasil memasangnya di tempat yang tidak tinggi.", "Executioner termasuk sedikit Cosmic yang bisa dipasang 2 kali, kata seorang pemain.", "Watchman of Doom: tiga pemain melaporkan hanya 1 untuk seluruh tim, sementara satu pemain menyebut 1 per orang."],
        en: ["The unit players call the \"golden sniper\" usually needs high ground, and crates on the map count too. One player did place it on a spot that was not high.", "Executioner is one of the few Cosmics you can place 2 times, one player says.", "Watchman of Doom: three players report only 1 for the whole team, while one player says 1 per person."],
      } },
    { nama: n("Singkatan yang dipakai pemain", "The nicknames players use"),
      id: "Di chat dan trading, nama lengkap hampir tidak pernah dipakai.",
      en: "In chat and in trades, hardly anyone uses the full names.",
      butir: {
        id: ["wod: Watchman of Doom. juggy atau juttv: Juggernaut Ultimate Titan TV Man.", "auts atau autsm: Astro Upgraded Titan Speakerman. autc: Astro Upgraded Titan Cameraman.", "sin: Sinister Clockman. exe: Executioner. meddy: Santa Meddyson.", "ksc atau king sci: King Scientist Clockman. chief cam: Chief Scientist Cameraman. rein: Reindeer Speakerman.", "gm: Grandmaster. p3 atau prime 3: Prime III."],
        en: ["wod: Watchman of Doom. juggy or juttv: Juggernaut Ultimate Titan TV Man.", "auts or autsm: Astro Upgraded Titan Speakerman. autc: Astro Upgraded Titan Cameraman.", "sin: Sinister Clockman. exe: Executioner. meddy: Santa Meddyson.", "ksc or king sci: King Scientist Clockman. chief cam: Chief Scientist Cameraman. rein: Reindeer Speakerman.", "gm: Grandmaster. p3 or prime 3: Prime III."],
      } },
  ],
};
