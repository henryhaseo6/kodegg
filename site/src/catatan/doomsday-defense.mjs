// Catatan KodeGG untuk Doomsday Defense (Roblox, grup Average Anime Tower Defense 639876171). Bahan: #annoucements, #codes, #updatelog,
// #tierlist, dan #questions Discord resminya (10 sampai 31 Des 2026, diekspor pemilik situs 25, 28, dan 31 Des 2026; kodenya di
// worker/src/pengumuman-manual.mjs), layar di dalam game, deskripsi dan event resminya di Roblox (API publik), serta wiki resminya
// (ditulis pemain atas izin developer) (30 Des 2026). Halaman topiknya di doomsday-topik.mjs dan doomsday-topik-2.mjs.
//
// Dua pesan #codes dari 17 dan 19 Des diedit menjadi "expired" pada 30 Des 17.11 UTC: UpdateOne, DoIwannaknow, NEWLOBBY, dan AllAges
// mati. Pesan kode lainnya tidak diedit, jadi tetap aktif.
// Isi lengkap Update Log 3.0 di dalam game belum kami lihat: daftar di entri Update 3 dari layar game, wiki, dan catatan patch.
// Tier list 31 Des (gambar Overall, Support/Buff, dan Beginner): versi unit dikenali dari warna bingkai (putih = Multiversal, toska = Secret) dan nama yang terpotong (= sudah evolusi).
// Formulir lowongan staf dan bundle berbayar dilewati. Tak ada yang diuji di dalam game.
import { topik, g } from "./doomsday-topik.mjs";
const t = (id, en) => ({ id, en });

export default {
  halaman: {
    topik: t("Pemula, Evolusi, Trait & Raid", "Beginner, Evolutions & Traits"),
    update: t(
      "Update Doomsday Defense terbaru: Update 3 dengan New Year event, Ring Temple, dan Superior, plus riwayat patch-nya.",
      "The latest Doomsday Defense updates: Update 3 with the New Year event, Ring Temple and Superior, plus past patches.",
    ),
    panduan: t(
      "Panduan Doomsday Defense: rute pemula, tier list, evolusi dan trial, trait terbaik, unit Update 3, dan farming gem.",
      "Doomsday Defense guide: beginner route, tier list, evolutions and trials, best traits, Update 3 units and gem farming.",
    ),
  },
  gambarMilik: "Doomsday Defense",
  gambarAsal: t("dari halaman resminya di Roblox, serta screenshot pemain di Discord resminya", "comes from its official Roblox page and player screenshots on its official Discord"),
  diperbarui: "2027-01-01T03:23:00Z",
  revisi: [
    { waktu: "2027-01-01T03:23:00Z", di: ["panduan", "superior", "beginner", "raids-farming", "update"],
      id: "Dibetulkan: Martial Prodigy sekarang pasti di clear ke-30, bukan ke-50. HP di Billionaire's Trial dan Cosmic Trial turun, unit lama tidak lagi dilemahkan di Billionaire's Trial, dan leveling lebih cepat.",
      en: "Corrected: Martial Prodigy is now guaranteed on clear 30, not 50. Enemies in the Billionaire's Trial and Cosmic Trial have less HP, older units are no longer weakened in the Billionaire's Trial, and leveling is faster." },
    { waktu: "2026-12-31T20:16:00Z", di: ["panduan", "superior"],
      id: "Diperbarui: unit terbaik untuk pemula memakai daftar 31 Desember. Red Comrade masuk A, Smoke Acrobat dan Phase Thief masuk B, sedangkan Stone Titan dan Crimson Merc turun dari B ke C.",
      en: "Updated: the best units for beginners now follow the 31 December list. Red Comrade enters in A, Smoke Acrobat and Phase Thief in B, while Stone Titan and Crimson Merc drop from B to C." },
    { waktu: "2026-12-31T17:36:00Z", di: ["panduan", "superior"],
      id: "Ditambah: tier list 31 Desember dengan unit Update 3. Billionaire (Superior) masuk Top 3, Golden Guardian (Solar Ascendant) turun dari A ke C, dan peringkat support ikut diperbarui.",
      en: "Added: the 31 December tier list with the Update 3 units. Billionaire (Superior) is in the Top 3, Golden Guardian (Solar Ascendant) drops from A to C, and the support ranking is updated too." },
    { waktu: "2026-12-31T04:37:00Z", di: ["panduan", "update"],
      id: "Diperbarui untuk Update 3: dua halaman baru (pemula, serta Superior dan Ring Temple), efek Voidborn yang baru, pity trait per unit, batas reroll dari raid, aturan tim, dan elemen raid Retro City yang tadinya keliru.",
      en: "Updated for Update 3: two new pages (beginner, and Superior with the Ring Temple), the new Voidborn effect, trait pity per unit, the raid reroll limit, the team rule, and the Retro City raid element, which was wrong before." },
  ],
  ringkas: t(
    "Doomsday Defense adalah game tower defense di Roblox. Kamu summon unit, menaikkan level dan evolusinya, lalu menahan gelombang musuh di story, raid, dan mode Infinite. Gamenya dibuat 21 November 2026 dan terbuka untuk semua umur sejak 19 Desember. Kodenya memberi gem, Trait Reroll, Stat Cube, dan koin event.",
    "Doomsday Defense is a tower defense game on Roblox. You summon units, level and evolve them, then hold back waves of enemies in story stages, raids and Infinite mode. It was created on 21 November 2026 and has been open to all ages since 19 December. Its codes give gems, Trait Rerolls, Stat Cubes and event coins.",
  ),
  mendatang: [
    {
      sampai: "2027-01-08T22:00:00Z",
      id: ["Update 4 dijadwalkan 9 Januari, 05.00 WIB", "Tanggalnya dari event resmi di halaman Roblox-nya. Pakai New Year Coins dan New Year Stamp sebelum itu, karena tanggal akhir New Year event belum diumumkan."],
      en: ["Update 4 is scheduled for 8 January, 22:00 UTC", "The date comes from the official event on its Roblox page. Use your New Year Coins and New Year Stamps before then, because the end of the New Year event has not been announced."],
    },
  ],
  ejaan: [
    { kode: "Christmas!", id: "tanda serunya ikut diketik", en: "the exclamation mark is part of the code" },
    { kode: "2kCCU", id: "k kecil, CCU besar", en: "lowercase k, capital CCU" },
    { kode: "4KCCU", id: "di kode ini K-nya besar", en: "this one has a capital K" },
  ],
  ditolak: t(
    "Pindah ke server baru, lalu coba lagi. Developer beberapa kali menulis bahwa patch dan kodenya hanya berlaku di server baru. Kode dari 17 dan 19 Desember sudah ditandai expired oleh developer pada 30 Desember.",
    "Move to a new server and try again. The developer has said more than once that a patch and its codes only work in new servers. The developer marked the codes from 17 and 19 December as expired on 30 December.",
  ),
  tier: {
    judul: t("Tier list unit, 31 Desember 2026", "Unit tier list, 31 December 2026"),
    ket: t(
      "Dari #tierlist di Discord resminya, sudah termasuk unit Update 3. Ini pendapat pembuatnya, dan peringkatnya masih bisa berubah. Unit yang sama muncul lebih dari sekali karena bentuk biasa dan bentuk evolusinya dinilai terpisah.",
      "From #tierlist on the official Discord, with the Update 3 units included. It is its maker's opinion, and ranks can still change. The same unit can appear more than once, because its basic and evolved forms are ranked separately.",
    ),
    daftar: [
      { nama: t("Semua unit", "All units"),
        S: "Billionaire (Superior), Mech Overlord (Omega Protocol), God Emperor, Golden Guardian (Do I Wanna Know), Spider vs Men, Martial Prodigy (Ringbound Master), Crimson Vigilante (Blind Justice)",
        A: "Laser Eye (Optic Overlord), Magnetic Overlord, Mech Overlord, Metal Overlord, Smoke Acrobat (Riftwalker)" },
    ],
    bawah: t(
      "Tiga unit pertama, dari Billionaire (Superior) sampai God Emperor, punya baris sendiri bernama Top 3 di atas S. Ketiganya Multiversal, jadi itu tujuan akhirmu. Laser Eye (Optic Overlord) dinilai dengan relic-nya terpasang. Mech Overlord dan Metal Overlord sudah masuk A sebelum dievolusi. Tier B ke bawah ada di bagian berikutnya.",
      "The first three units, from Billionaire (Superior) to God Emperor, have their own row above S, called Top 3. All of them are Multiversal, so they are your long-term goal. Laser Eye (Optic Overlord) was ranked with his relic on. Mech Overlord and Metal Overlord already reach A before evolving. Tier B and below are in the next section.",
    ),
  },
  tabel: [
    {
      judul: t("Nama unit dan julukan pemain", "Unit names and player nicknames"),
      ket: t(
        "Di Discord dan chat, pemain hampir tidak pernah memakai nama aslinya. Awas dua nama yang mirip: Metal Overlord adalah Doom, Mech Overlord adalah Ultron.",
        "On Discord and in chat, players hardly ever use the real names. Watch out for two that look alike: Metal Overlord is Doom, Mech Overlord is Ultron.",
      ),
      kolom: { id: ["Nama di game", "Disebut pemain"], en: ["Name in the game", "Players say"] },
      data: {
        id: [
          ["Mech Overlord", "Ultron"], ["Metal Overlord", "Doom"], ["Golden Guardian", "Sentry, DIWK"], ["Deceiver", "Loki"],
          ["Laser Eye", "Cyclops"], ["Polarity", "Magneto"], ["Phantom Maiden", "Sue, Invisible Woman"], ["Crimson Merc", "Deadpool"],
          ["Feral Berserker", "Wolverine"], ["Web Slinger", "Spider-Man, Symbiote"], ["Spider vs Men", "Tobey"], ["Inferno", "Human Torch"],
          ["Storm Bringer", "Thor"], ["Stone Titan", "The Thing"], ["Billionaire", "Tony, Iron Man"], ["The Tycoon", "Kingpin, Fisk"],
          ["Card Gambler", "Gambit"], ["Crescent Vigilante", "Moon Knight"], ["Primal Genius", "Beast"], ["Glacial Guardian", "Iceman"],
          ["Martial Prodigy", "Shang-Chi"], ["Crimson Vigilante", "Daredevil"], ["Smoke Acrobat", "Nightcrawler"], ["Phase Thief", "Ghost"],
          ["Red Comrade", "Red Guardian"],
        ],
        en: [
          ["Mech Overlord", "Ultron"], ["Metal Overlord", "Doom"], ["Golden Guardian", "Sentry, DIWK"], ["Deceiver", "Loki"],
          ["Laser Eye", "Cyclops"], ["Polarity", "Magneto"], ["Phantom Maiden", "Sue, Invisible Woman"], ["Crimson Merc", "Deadpool"],
          ["Feral Berserker", "Wolverine"], ["Web Slinger", "Spider-Man, Symbiote"], ["Spider vs Men", "Tobey"], ["Inferno", "Human Torch"],
          ["Storm Bringer", "Thor"], ["Stone Titan", "The Thing"], ["Billionaire", "Tony, Iron Man"], ["The Tycoon", "Kingpin, Fisk"],
          ["Card Gambler", "Gambit"], ["Crescent Vigilante", "Moon Knight"], ["Primal Genius", "Beast"], ["Glacial Guardian", "Iceman"],
          ["Martial Prodigy", "Shang-Chi"], ["Crimson Vigilante", "Daredevil"], ["Smoke Acrobat", "Nightcrawler"], ["Phase Thief", "Ghost"],
          ["Red Comrade", "Red Guardian"],
        ],
      },
    },
  ],
  // Halaman topik di /panduan/<slug>/ (doomsday-topik.mjs).
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman yang lebih rinci, dengan gambar dari dalam game.", "More detailed pages, with pictures from the game."),
  },
  angka: [
    ...topik,
    {
      judul: t("Update 3 secara singkat", "Update 3 in short"),
      ket: t(
        "Yang berubah sejak 30 Desember 2026, dan bagian mana yang harus kamu baca.",
        "What changed on 30 December 2026, and which part to read next.",
      ),
      baris: [
        { nama: t("10 unit baru", "10 new units"), kelas: "superior", id: "Tujuan akhirnya Billionaire (Superior), unit Multiversal yang bisa menguatkan seluruh tim. Untuk mencapainya kamu butuh hampir semua unit baru lainnya.", en: "The end goal is Billionaire (Superior), a Multiversal that can boost your whole team. To get him you need almost all of the other new units." },
        { nama: "Ring Temple", kelas: "superior", id: "Map kedua Boss Rush, dengan peluang 2% untuk Martial Prodigy, unit Secret baru. Pasti di clear ke-30.", en: "The second Boss Rush map, with a 2% chance at Martial Prodigy, a new Secret. Guaranteed on clear 30." },
        { nama: "Cosmic Essence", kelas: "superior", id: "Setiap evolusi menjadi Multiversal kini memakai satu. Sumbernya Cosmic Trial, bukan lagi trial di menu Quests.", en: "Every evolution into a Multiversal now takes one. It comes from the Cosmic Trial, no longer from the trials in the Quests menu." },
        { nama: t("Tim lamamu mungkin ditolak", "Your old team may be refused"), kelas: "traits-teams", id: "Bentuk biasa dan bentuk evolusi dari unit yang sama tidak bisa lagi ada di satu tim. Ini mengenai semua orang yang memakai Omega Protocol bersama Mech Overlord.", en: "The basic and evolved form of the same unit can't be in one team anymore. This hits everyone who used Omega Protocol together with Mech Overlord." },
        { nama: t("Pity trait dihitung per unit", "Trait pity is counted per unit"), kelas: "traits-teams", id: "Pity lamamu tersimpan dan bisa diberikan ke satu unit, kata satu pemain. Tunggu sampai kamu yakin unit yang mana.", en: "Your old pity is saved and can go to one unit, says one player. Wait until you are sure which one." },
        { nama: t("Reroll dari raid dibatasi", "Raid rerolls are limited"), kelas: "raids-farming", id: "Hanya 3 clear Stage 6 pertama tiap hari yang pasti memberi Trait Reroll. Sesudah itu 30%.", en: "Only your first 3 Stage 6 clears a day are sure to pay a Trait Reroll. After that it is 30%." },
        { nama: "Hero HQ", id: "Map story ke-6, dengan 6 act dan 3 Legend Stage. Lost Ring dan item evolusi tiga Mythic baru ada di sini.", en: "The 6th story map, with 6 acts and 3 Legend Stages. This is where the Lost Rings and the evolution items of the three new Mythics are." },
        { nama: "New Year event", kelas: "superior", id: "Papan Bingo dan New Year's Crate berisi skin. Tidak ada yang membuat unitmu lebih kuat di crate itu, jadi jangan merasa ketinggalan.", en: "A Bingo board and the New Year's Crate with skins. Nothing in that crate makes your units stronger, so you are not missing out." },
      ],
    },
    {
      judul: t("Mulai dari mana", "Where to start"),
      ket: t(
        "Versi singkatnya. Rute lengkapnya ada di halaman pemula.",
        "The short version. The full route is on the beginner page.",
      ),
      baris: [
        { nama: t("Tukar kode dan ambil hadiah gratis", "Redeem codes and collect the free rewards"), kelas: "beginner", id: "Mulai dari kode, daily login, quest Guidebook, dan NPC Event Host di lobby. Itu modal gem dan Trait Reroll pertamamu.", en: "Start with codes, the daily login, the Guidebook quests and the Event Host NPC in the lobby. That is your first stock of gems and Trait Rerolls." },
        { nama: t("Pilih Golden Guardian di Selection Banner", "Pick Golden Guardian on the Selection Banner"), kelas: "beginner", id: "Unit ini teratas di daftar pemula resmi dan bisa dievolusi dari world pertama. Guidebook hanya menampilkannya, tidak memberikannya.", en: "This unit tops the official beginner list, and its evolution item drops in the first world. The Guidebook only shows him, it does not give him to you." },
        { nama: t("Selesaikan story di Normal lalu Hard", "Clear the story on Normal, then Hard"), id: "Clear pertama tiap act memberi bonus gem, dan clear berikutnya memberi 50 gem waktu Update 3 rilis. Sesudah itu gem dari stage dinaikkan, tanpa angka resmi. Sesudah 6 act di satu map, Legend Stage-nya terbuka, tempat item evolusi jatuh.", en: "The first clear of each act pays bonus gems, and every later clear paid 50 when Update 3 launched. Gems from stages have been raised since, with no official number. After the 6 acts of a map, its Legend Stages open, which is where evolution items drop." },
        { nama: t("Evolusikan Web Slinger", "Evolve Web Slinger"), kelas: "evolutions", id: "Secret pertama yang paling mudah. Trial-nya cukup tiga act story, dan ia memperlambat musuh.", en: "The easiest first Secret. Its trial is just three story acts, and it slows enemies." },
        { nama: t("Lanjut ke raid", "Move on to raids"), kelas: "raids-farming", id: "Raid memberi gem, bahan, dan Trait Reroll. Beli Raid Totem dulu sebelum item lain di tokonya.", en: "Raids pay gems, materials and Trait Rerolls. Buy the Raid Totems before anything else in the raid shop." },
        { nama: t("Tahan Trait Reroll", "Hold your Trait Rerolls"), kelas: "traits-teams", id: "Simpan untuk unit yang akan kamu pakai lama, terutama Mech Overlord dan Metal Overlord. Farm cukup dengan Fortune.", en: "Save them for units you will keep, mainly Mech Overlord and Metal Overlord. Fortune is enough for farms." },
        { nama: t("Unit kembar boleh dijual atau di-fuse", "Duplicates can be sold or fused"), id: "Salinan kedua tidak menguatkan unitmu. Jual untuk gold, atau pakai Fuse untuk memberi XP ke unit lain. Simpan yang diminta trial.", en: "A second copy does not make your unit stronger. Sell it for gold, or use Fuse to give XP to another unit. Keep the ones a trial asks for." },
      ],
    },
    {
      judul: t("Christmas Event: masih buka sesudah Update 3", "Christmas Event: still open after Update 3"),
      ket: t(
        "Dicek 31 Desember 2026. Tanggal akhirnya belum diumumkan, jadi selesaikan yang eksklusif lebih dulu. Aturannya dari Update Log 2.0.",
        "Checked on 31 December 2026. No end date has been announced, so do the exclusive parts first. The rules come from Update Log 2.0.",
      ),
      baris: [
        { nama: "Exclusive Trial", id: "Lima quest ini hilang bersama event-nya. Hadiahnya 150 Trait Reroll dan title Winter Champion. Isinya dari wiki resminya.", en: "These five quests go away with the event. They pay 150 Trait Rerolls and the Winter Champion title. The steps are from the official wiki.",
          langkah: {
            id: ["Tamatkan Christmas Event 20 kali, di Normal atau Hard.", "Dapatkan Spider vs Men.", "Kumpulkan total 30.000 Winter Coins. Koin yang sudah dipakai tetap dihitung.", "Dapatkan Yuletide Charm.", "Dapatkan Glacial Guardian (Absolute Zero)."],
            en: ["Beat the Christmas Event 20 times, on Normal or Hard.", "Obtain Spider vs Men.", "Earn 30,000 Winter Coins in total. Coins you have spent still count.", "Obtain the Yuletide Charm.", "Obtain Glacial Guardian (Absolute Zero)."],
          } },
        { nama: "Glacial Guardian", kelas: "evolutions", id: "Unit Exclusive yang hanya jatuh di event ini: pasti di clear ke-100 di Normal atau ke-50 di Hard. Jangan tunda kalau kamu menginginkannya.", en: "An Exclusive unit that only drops in this event: guaranteed on clear 100 on Normal or 50 on Hard. Don't wait if you want it." },
        { nama: t("Cara mainnya", "How it works"), id: "Tahan benteng es Rimewatch selama 40 wave. Elemen musuh berganti tiap 10 wave, dan Winter Coins baru keluar kalau semua musuh di wave itu mati.", en: "Hold the ice fortress Rimewatch for 40 waves. The enemy element changes every 10 waves, and a wave only pays Winter Coins if you kill every enemy in it." },
        { nama: t("Pasang empat unit musim dingin", "Equip four winter units"), id: "Tiap unit musim dingin yang berbeda menambah 25% Winter Coins, sampai 100%. Cukup dipasang di tim, tidak harus ditaruh.", en: "Each different winter unit adds 25% Winter Coins, up to 100%. They only need to be in your team, you don't have to place them.",
          butir: {
            id: ["Yang biasa dipakai: Card Gambler, Spider vs Men, Primal Genius, dan Crescent Vigilante.", "Winter Banner: tiga Mythic masing-masing 1 banding 300, dan Webbed Vigilante 1 banding 2.000."],
            en: ["Players usually bring Card Gambler, Spider vs Men, Primal Genius and Crescent Vigilante.", "Winter Banner: three Mythics at 1 in 300 each, and Webbed Vigilante at 1 in 2,000."],
          } },
        { nama: t("Mulai di Normal, lalu Hard", "Start on Normal, then Hard"), id: "Kumpulkan koin di Normal untuk mendapat unit banner-nya, lalu pindah ke Hard yang memberi dua kali lipat. Di Hard, darah musuh mulai dari 2x sampai lebih dari 4x dan base-mu cuma punya 5 HP. Dua pemain merasa mode ini lebih sulit sejak Update 3.", en: "Collect coins on Normal to get the banner units, then switch to Hard, which pays double. On Hard, enemies start at 2x health and end above 4x, and your base only has 5 HP. Two players find the mode harder since Update 3.",
          foto: [g("winter-event", "Satu clear Hard sebelum Update 3: 26.000 Winter Coins dalam 5 menit 31 detik", "One Hard clear before Update 3: 26,000 Winter Coins in 5 minutes 31 seconds")] },
        { nama: "Yuletide Charm", id: "Menambah 25% damage dan 25% Winter Coins di event ini. Peluangnya 4% per clear penuh, pasti di kemenangan ke-25.", en: "Adds 25% damage and 25% Winter Coins in this event. The chance is 4% per full clear, guaranteed on win 25." },
        { nama: t("Belanja di The Frost Keeper", "Spending at The Frost Keeper"), id: "Tokonya menjual Trait Reroll, Stat Cube, Curse Token, Luck Potion, dan Glacier Crystal untuk Glacial Guardian.", en: "The shop sells Trait Rerolls, Stat Cubes, Curse Tokens, Luck Potions and the Glacier Crystal for Glacial Guardian." },
        { nama: "New Year's Calendar", id: "Hadiah login 7 hari di luar daily login. Isinya termasuk 6.000 gem dan 5.000 Winter Coins, dan hari yang terlewat tidak mengulang hitungannya.", en: "A 7-day login reward on top of the daily login. It includes 6,000 gems and 5,000 Winter Coins, and missing a day does not reset it." },
      ],
    },
    {
      judul: t("Tier B ke bawah dan peran khusus", "Tier B and below, and special roles"),
      ket: t(
        "Lanjutan tier list 31 Desember 2026. Peringkat support dari daftar Support/Buff di hari yang sama. \"Evolusi\" berarti bentuk sesudah evolusi pertamanya.",
        "The rest of the 31 December 2026 tier list. The support ranks come from the Support/Buff list of the same day. \"Evolved\" means the form after the first evolution.",
      ),
      baris: [
        { nama: "B", id: "Deceiver (Trickster King), Phantom Maiden (evolusi), Red Comrade (Scarlet Bulwark), Web Slinger (Secret), Phase Thief (Untouchable), Martial Prodigy, Card Gambler (Royal Flush), Deceiver, serta Crimson Merc and Feral Berserker.", en: "Deceiver (Trickster King), Phantom Maiden (evolved), Red Comrade (Scarlet Bulwark), Web Slinger (Secret), Phase Thief (Untouchable), Martial Prodigy, Card Gambler (Royal Flush), Deceiver, and Crimson Merc and Feral Berserker." },
        { nama: "C", id: "Versi evolusi Polarity, Golden Guardian (Solar Ascendant), Stone Titan, Inferno (Supernova), Billionaire (Iron Vanguard), Crescent Vigilante, Storm Bringer, Glacial Guardian, Primal Genius, dan Crimson Merc, ditambah Polarity yang belum dievolusi dan Webbed Vigilante.", en: "The evolved forms of Polarity, Golden Guardian (Solar Ascendant), Stone Titan, Inferno (Supernova), Billionaire (Iron Vanguard), Crescent Vigilante, Storm Bringer, Glacial Guardian, Primal Genius and Crimson Merc, plus unevolved Polarity and Webbed Vigilante." },
        { nama: t("D dan F", "D and F"), id: "Hampir semua Mythic yang belum dievolusi ada di D, termasuk Golden Guardian, Inferno, Laser Eye, Phantom Maiden, Smoke Acrobat, dan Phase Thief. Elastic Genius tetap di D sesudah dievolusi, sama seperti bentuk evolusi Feral Berserker dan Tiny Titan. Di F ada unit Rare, Epic, dan Legendary, Sentinel, serta Feral Berserker yang belum dievolusi. The Tycoon dan Billionaire dinilai terpisah sebagai unit farm.", en: "Almost every unevolved Mythic is in D, including Golden Guardian, Inferno, Laser Eye, Phantom Maiden, Smoke Acrobat and Phase Thief. Elastic Genius stays in D after evolving, and so do the evolved forms of Feral Berserker and Tiny Titan. F holds the Rare, Epic and Legendary units, Sentinel and unevolved Feral Berserker. The Tycoon and Billionaire are listed separately as farm units." },
        { nama: "Sub leader", id: "Berurutan: Mech Overlord, Martial Prodigy (Ringbound Master), Crimson Vigilante (Blind Justice), Metal Overlord, Deceiver (Trickster King), Crimson Merc and Feral Berserker, Web Slinger, Webbed Vigilante, Magnetic Overlord, Inferno, Stone Titan, Card Gambler. Semuanya versi Secret.", en: "In this order: Mech Overlord, Martial Prodigy (Ringbound Master), Crimson Vigilante (Blind Justice), Metal Overlord, Deceiver (Trickster King), Crimson Merc and Feral Berserker, Web Slinger, Webbed Vigilante, Magnetic Overlord, Inferno, Stone Titan, Card Gambler. All of them in their Secret form." },
        { nama: t("Support dan buff", "Support and buffs"), id: "S: Phantom Maiden (evolusi), Billionaire (Superior), dan Smoke Acrobat (Riftwalker). A: Web Slinger (Secret), Glacial Guardian (evolusi), dan Inferno (Supernova). B: Stone Titan dan Primal Genius versi evolusi, Spider vs Men, dan Webbed Vigilante. Daftarnya masih berlanjut sampai F. Sentinel hanya menguatkan Metal Overlord dan God Emperor.", en: "S: Phantom Maiden (evolved), Billionaire (Superior) and Smoke Acrobat (Riftwalker). A: Web Slinger (Secret), Glacial Guardian (evolved) and Inferno (Supernova). B: the evolved Stone Titan and Primal Genius, Spider vs Men and Webbed Vigilante. The list goes on down to F. Sentinel only buffs Metal Overlord and God Emperor." },
        { nama: t("Starter, farm, dan Tournament", "Starters, farms and Tournament"), id: "Starter: Phantom Maiden (evolusi), Billionaire (Iron Vanguard), dan Primal Genius (evolusi). Farm: Billionaire dan The Tycoon. Untuk Tournament cuma satu yang disebut, Mech Overlord (Omega Protocol).", en: "Starters: Phantom Maiden (evolved), Billionaire (Iron Vanguard) and Primal Genius (evolved). Farms: Billionaire and The Tycoon. For the Tournament it names just one, Mech Overlord (Omega Protocol)." },
      ],
    },
    {
      judul: t("Unit terbaik untuk pemula", "Best units for beginners"),
      ket: t(
        "Dari #tierlist di Discord resminya, 31 Desember 2026. Semuanya unit yang belum dievolusi, dipilih untuk membantumu mencapai evolusi pertama.",
        "From #tierlist on the official Discord, 31 December 2026. All of them are unevolved units, picked to help you reach your first evolution.",
      ),
      baris: [
        { nama: "S", id: "Golden Guardian, Polarity, Inferno, Storm Bringer.", en: "Golden Guardian, Polarity, Inferno, Storm Bringer." },
        { nama: "A", id: "Laser Eye, Phantom Maiden, Red Comrade.", en: "Laser Eye, Phantom Maiden, Red Comrade." },
        { nama: "B", id: "Smoke Acrobat, Phase Thief.", en: "Smoke Acrobat, Phase Thief." },
        { nama: "C", id: "Stone Titan, Crimson Merc.", en: "Stone Titan, Crimson Merc." },
        { nama: "D", id: "Elastic Genius, Feral Berserker.", en: "Elastic Genius, Feral Berserker." },
      ],
    },
    {
      judul: t("Yang sering ditanyakan", "Questions players keep asking"),
      ket: t("Dari channel tanya jawab di Discord resminya dan catatan patch, sampai 31 Desember 2026.", "From the questions channel on the official Discord and the patch notes, up to 31 December 2026."),
      baris: [
        { nama: t("Di mana memasukkan kode?", "Where do I enter codes?"), kelas: "beginner", id: "Datangi karakter di bawah papan Codes di tengah lobby. Wiki resminya juga menyebut jalan lewat menu: tombol update log di kanan atas, lalu Codes.", en: "Walk up to the character under the Codes sign in the middle of the lobby. The official wiki also gives a way through the menu: the update log button at the top right, then Codes." },
        { nama: t("Kode mana yang sudah mati?", "Which codes are dead?"), id: "UpdateOne, DoIwannaknow, NEWLOBBY, dan AllAges. Developer mengganti kedua pesannya menjadi \"expired\" beberapa menit sesudah Update 3. Kode yang lebih baru tidak diubah.", en: "UpdateOne, DoIwannaknow, NEWLOBBY and AllAges. The developer changed both of those messages to \"expired\" a few minutes after Update 3. The newer codes were left as they are." },
        { nama: t("Kapan Christmas dan New Year event berakhir?", "When do the Christmas and New Year events end?"), id: "Belum diumumkan. Jawaban pemain di Discord hanya tebakan. Update 4 pada 8 Januari 2027 waktu UTC adalah batas yang paling masuk akal, jadi pakai koinmu sebelum itu.", en: "Not announced. The answers players give on Discord are guesses. Update 4 on 8 January 2027, UTC time, is the most sensible limit, so spend your coins before then." },
        { nama: t("Skin yang kudapat ada di mana?", "Where did my new skin go?"), id: "Buka Items, lalu tab Skins. Skin tidak masuk ke daftar unit.", en: "Open Items, then the Skins tab. Skins don't show up in your unit list." },
        { nama: t("Apakah hadiah hilang kalau keluar?", "Do I lose rewards if I leave?"), id: "Tidak. Sejak 23 Desember, hadiah masuk sesudah tiap wave. Pengecualiannya Tournament, yang dibayar di akhir, serta Daily dan Weekly Challenge, yang harus diselesaikan.", en: "No. Since 23 December, rewards arrive after each wave. The exceptions are the Tournament, which pays at the end, and the Daily and Weekly Challenge, which you have to clear." },
        { nama: t("Apakah shiny lebih kuat?", "Are shiny units stronger?"), id: "Belum pasti. Dua pemain bilang hanya beda tampilan, tetapi pembuat tier list percaya ada tambahan 5% damage. Shiny juga dipakai untuk quest Lose the Shine.", en: "Not confirmed. Two players say only the look changes, but the tier list maker believes it adds 5% damage. Shiny units also matter for the Lose the Shine quest." },
        { nama: t("Bisa trade?", "Can I trade?"), id: "Belum. Tombol Trade masih terkunci di screenshot dari sesudah Update 3.", en: "Not yet. The Trade button is still locked in screenshots taken after Update 3." },
        { nama: t("Bisa ditinggal AFK?", "Can I leave it running?"), id: "Kebanyakan pemain bilang game-nya memasukkanmu lagi secara otomatis, kadang di tengah match, tetapi ada juga yang membantah. Cek lagi Auto Replay sesudah masuk kembali.", en: "Most players say the game rejoins you by itself, sometimes in the middle of a match, but others disagree. Check Auto Replay again once you are back." },
        { nama: t("Di mana peluang drop-nya?", "Where do I see drop odds?"), id: "Buka Stage Info. Item evolusi, relic, dan drop langka tampil bersama peluang dan pity-nya.", en: "Open Stage Info. Evolution items, relics and rare drops are listed with their chance and pity." },
        { nama: t("Kenapa quest-ku tidak terhitung?", "Why is my quest not counting?"), id: "Quest level maksimum paling sering dilaporkan macet, dan dua pemain juga menyebut quest act Metro City di Guidebook. Laporkan di #bug-reports, channel yang ditunjuk developer.", en: "The maximum level quest gets the most reports, and two players also mention the Metro City act quest in the Guidebook. Report it in #bug-reports, the channel the developer points to." },
      ],
    },
  ],
  panduan: {
    ket: t("Ditulis pemain atas izin developernya dan dibagikan di Discord resminya. Berbahasa Inggris.", "Written by players with the developer's permission and shared on the official Discord."),
    daftar: [
      // Wiki disalin ke tautan BARU sesudah tiap update: cek lagi tautan ini.
      { nama: "Doomsday Defense Wiki", oleh: t("pemain, diakui resmi", "players, officially endorsed"), waktu: "2026-12", url: "https://docs.google.com/document/d/1iDReFcnzFlx-IfCvaqayCdZtzYaUPNT9e13T9c21NAo/edit", id: "daftar unit, trait, stat, dan isi setiap trial", en: "lists of units, traits, stats and every trial's quests" },
    ],
  },
  lain: [
    {
      id: ["Game buatan penggemar", "Developer menulis di halaman Roblox-nya bahwa Doomsday Defense tidak resmi dan tidak berafiliasi dengan pemilik karakter mana pun di dalamnya."],
      en: ["A fan-made game", "The developer states on its Roblox page that Doomsday Defense is unofficial and not affiliated with the owners of any characters in it."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/rKG6DBgQ8b",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Doomsday Defense"],
    en: ["Summarised from the announcements on the", "official Doomsday Defense Discord"],
  },
  update: [
    { waktu: "2026-12-31T22:13:43Z", kode: [], url: "https://discord.com/channels/1580292175906869372/1580407051983786115/1588319266883633316",
      id: ["Update 3 dibuat lebih ringan", "Developer meminta maaf karena Update 3 terlalu banyak grind. Yang sudah mengejar Martial Prodigy atau Superior mendapat gem dan reroll gratis saat masuk. Kodenya APOLOGIES."],
      en: ["Update 3 made less grindy", "The developer apologised because Update 3 was too grindy. Players who already grinded for Martial Prodigy or Superior get free gems and rerolls when they join. The code is APOLOGIES."],
      rincian: {
        id: ["Billionaire's Trial: HP boss turun sekitar 20% dan HP musuh 25%, unit baru memberi damage lebih besar, dan unit lain tidak dilemahkan lagi", "Cosmic Trial: semua HP turun 25%", "Leveling: jauh lebih cepat, karena fuse, makanan, dan XP Scroll memberi lebih banyak XP", "Gem: lebih banyak dari stage, Ring Temple, dan kedua trial", "Martial Prodigy: pasti di kemenangan ke-30, dulu ke-50", "Quest Ring Temple: dipotong jadi setengah"],
        en: ["Billionaire's Trial: about 20% less boss HP and 25% less enemy HP, new units deal more damage, and your other units are no longer nerfed", "Cosmic Trial: 25% less HP on everything", "Leveling: a lot faster, because fusing, food and XP Scrolls give more XP", "Gems: more from stages, the Ring Temple and the trials", "Martial Prodigy: guaranteed at 30 wins, down from 50", "Ring Temple quests: cut in half"],
      } },
    { waktu: "2026-12-30T17:28:00Z", kode: ["6KCCU"],
      id: ["Patch cincin dan hadiah event", "Patch kecil 26 menit sesudah Update 3."],
      en: ["Ring and event reward patch", "A small patch 26 minutes after Update 3."],
      rincian: {
        id: ["Lost Ring: lebih mudah terlihat di map", "Hadiah event: diperbaiki"],
        en: ["Lost Rings: easier to see on the map", "Event rewards: fixed"],
      } },
    { waktu: "2026-12-30T17:02:00Z", besar: true, kode: ["4KCCU", "5KCCU", "SUPERIOR"],
      id: ["Update 3: New Year dan Superior", "New Year event, 10 unit baru, Ring Temple, dua trial baru, dan map story Hero HQ. Daftarnya kami susun dari layar di dalam game dan wiki resminya."],
      en: ["Update 3: New Year and Superior", "The New Year event, 10 new units, the Ring Temple, two new trials and the Hero HQ story map. We put this list together from in-game screens and the official wiki."],
      rincian: {
        id: ["New Year event: papan Bingo dan New Year's Crate berisi skin", "Billionaire (Superior): unit Multiversal baru, dengan trial 6 quest", "Martial Prodigy: Secret baru dari Ring Temple, 2%", "Crimson Vigilante: bisa menjadi Blind Justice, unit Secret", "Smoke Acrobat, Phase Thief, dan Red Comrade: tiga Mythic baru", "Ring Temple: map kedua Boss Rush, 50 wave", "Billionaire's Trial dan Cosmic Trial: mode Very Hard dengan 30 wave", "Cosmic Essence: kini hanya dari Cosmic Trial, 1 tiap 3 kemenangan", "Hero HQ: map story baru dengan 6 act dan 3 Legend Stage", "Evolusi: menaikkan setiap stat satu tingkat", "Pity trait: dihitung per unit, dan pity lama tersimpan", "Voidborn: kini +20% damage, +120% damage dari efek seperti bleed, dan +25% durasinya", "Trait Reroll dari raid: 3 pasti per hari, lalu 30%", "Tim: bentuk biasa dan evolusi dari satu unit tidak bisa bersama, menurut lima pemain", "Fuse: korbankan unit untuk memberi XP ke unit lain", "Filter Category di menu Units, macro goals, dan auto buy", "Musuh lebih kuat, tanpa angka resmi"],
        en: ["New Year event: a Bingo board and the New Year's Crate with skins", "Billionaire (Superior): a new Multiversal unit with a trial of 6 quests", "Martial Prodigy: a new Secret from the Ring Temple, 2%", "Crimson Vigilante: can evolve into Blind Justice, a Secret unit", "Smoke Acrobat, Phase Thief and Red Comrade: three new Mythics", "Ring Temple: the second Boss Rush map, 50 waves", "Billionaire's Trial and Cosmic Trial: Very Hard modes with 30 waves", "Cosmic Essence: now only from the Cosmic Trial, 1 for every 3 wins", "Hero HQ: a new story map with 6 acts and 3 Legend Stages", "Evolving: raises every stat by one tier", "Trait pity: counted per unit, with your old pity saved", "Voidborn: now +20% damage, +120% damage over time such as bleeds, and +25% to how long that lasts", "Trait Rerolls from raids: 3 sure ones a day, then 30%", "Teams: the basic and evolved form of one unit can't be used together, according to five players", "Fuse: use up units to give XP to another one", "A Category filter in the Units menu, macro goals and auto buy", "Tougher enemies, with no official numbers"],
      } },
    { waktu: "2026-12-23T23:39:00Z", kode: ["2kCCU"],
      id: ["Patch trait storage", "Unit bisa menyimpan trait cadangan, hadiah masuk setelah tiap wave, Stage Info menampilkan drop langka, dan macro diperbaiki."],
      en: ["Trait storage patch", "Units can store an extra trait, rewards arrive after each wave, Stage Info shows rare drops, and macros were fixed."],
      rincian: {
        id: ["Trait storage: tiap unit menyimpan satu trait cadangan, dan hanya trait yang sedang dipakai yang bekerja", "Hadiah langsung: masuk ke inventory setelah tiap wave, dan rekor wave ikut tersimpan", "Growth Canister: pasti paling lambat di wave Infinite ke-300 tanpa drop di Frostpeak Pass", "Lobby Music in Matches: pengaturan Audio baru, mati secara default", "Map Natal: lantai tak terlihat menggantikan dinding tak terlihat", "SPA unit baru: batasnya turun dari 4 menjadi 2, jadi unitnya lebih kuat", "Stage Info: menampilkan item evolusi, relic, dan drop langka dengan peluang dan pity-nya", "Menjual unit: ada peringatan kalau unit itu punya trait tersimpan", "Macro: unit yang ditaruh sebelum uangnya cukup kini diputar di waktu yang benar", "Macro lama dengan penempatan terlalu awal harus direkam ulang"],
        en: ["Trait storage: each unit stores one extra trait, and only the current trait works", "Instant rewards: they reach your inventory after each wave, and best waves are saved too", "Growth Canister: guaranteed by the 300th Infinite wave without one on Frostpeak Pass", "Lobby Music in Matches: a new Audio setting, off by default", "Christmas map: an invisible floor replaces the invisible walls", "New units' SPA: the limit drops from 4 to 2, which makes them stronger", "Stage Info: shows evolution items, relics and rare drops with their chance and pity", "Selling: you get a warning when a unit has a stored trait", "Macros: units placed before you had the money now replay at the right time", "Old macros with placements that were too early have to be recorded again"],
      } },
    { waktu: "2026-12-23T17:51:00Z", kode: [],
      id: ["Perbaikan jalur mode Natal", "Patch kecil 50 menit setelah Update 2, hanya untuk server baru."],
      en: ["Christmas mode path fix", "A small patch 50 minutes after Update 2, for new servers only."],
      rincian: {
        id: ["Jalur musuh di mode musim dingin diperbaiki", "Kecepatan 2x tersedia di toko lobby"],
        en: ["Fixed the enemy path in the winter game mode", "2x speed added to the lobby store"],
      } },
    { waktu: "2026-12-23T17:01:00Z", besar: true, kode: ["Christmas!", "2x!", "1kCCU"],
      id: ["Update 2: Winter Doomsday", "Christmas Event, 12 unit baru, raid Dustfall District, lobby baru, dan tampilan yang dirombak."],
      en: ["Update 2: Winter Doomsday", "The Christmas Event, 12 new units, the Dustfall District raid, a new lobby and a reworked interface."],
      rincian: {
        id: ["Christmas Event: tahan benteng es Rimewatch selama 40 wave untuk Winter Coins", "Christmas Hard Mode: darah musuh 2x sampai lebih dari 4x, base 5 HP, dan Winter Coins dua kali lipat", "Dustfall District: raid ke-4 dan yang tersulit, dengan 6 stage", "Winter Banner: 3 Mythic baru dan Webbed Vigilante, dengan pity 300 dan 3.000", "Unit musim dingin: masing-masing +25% Winter Coins dan +25% damage di event, sampai +100%", "Christmas Shop: tukar Winter Coins di The Frost Keeper", "Yuletide Charm: +25% damage dan +25% Winter Coins di event", "Exclusive Trial: 5 quest sulit dengan hadiah 150 Trait Reroll dan title Winter Champion", "New Year's Calendar: hadiah gratis selama 7 hari", "Spider vs Men: unit Multiversal dengan ability Freefall, 5.000.000 damage ke semua musuh", "Glacial Guardian: unit Exclusive dari clear penuh Christmas Event", "Polarity: bisa dievolusi lagi menjadi Magnetic Overlord", "Tiny Titan: bentuk baru Colossal Form"],
        en: ["Christmas Event: hold the ice fortress Rimewatch for 40 waves to earn Winter Coins", "Christmas Hard Mode: enemies from 2x to over 4x health, 5 base HP and twice the Winter Coins", "Dustfall District: the 4th raid and the hardest, with 6 stages", "Winter Banner: 3 new Mythics and Webbed Vigilante, with pity at 300 and 3,000", "Winter units: each gives +25% Winter Coins and +25% damage in the event, up to +100%", "Christmas Shop: trade Winter Coins with The Frost Keeper", "Yuletide Charm: +25% damage and +25% Winter Coins in the event", "Exclusive Trial: 5 hard quests that pay 150 Trait Rerolls and the Winter Champion title", "New Year's Calendar: free rewards for 7 days", "Spider vs Men: a Multiversal unit with the Freefall ability, 5,000,000 damage to every enemy", "Glacial Guardian: an Exclusive unit from full Christmas Event clears", "Polarity: can evolve again into Magnetic Overlord", "Tiny Titan: the new Colossal Form"],
      } },
    { waktu: "2026-12-20T17:37:00Z", besar: true, kode: ["ChristmasSoon!", "PATCH"],
      id: ["Patch raid dan Infinite", "Raid Totem, NPC Event Host, raid 1,5x lebih cepat, dan hadiah Infinite yang naik mengikuti wave."],
      en: ["Raid and Infinite patch", "Raid Totems, the Event Host NPC, raids that are 1.5x faster, and Infinite rewards that grow with the wave."],
      rincian: {
        id: ["Event Host: follow event-nya untuk 5 Trait Reroll dan 1.000 Gems, sekali per akun", "Raid Totem: 6 per raid, masing-masing +25% damage di raid itu", "Dua title baru: \"Do I Wanna Know\" dan \"The Final Creation\"", "Farm: menghasilkan cash 30% lebih banyak, dan Fortune menambah 20% cash farm", "Infinite: gem dua kali lipat dan gold lebih sedikit, dengan hadiah yang naik mengikuti wave", "Raid: 1,5x lebih cepat, dan darah musuhnya setengah", "Claws: 6%, pasti dalam 20 kemenangan, dan kini benar-benar jatuh dari Subway Depths Stage 6", "Crystal Hollow: darah musuh 2x di wave 1 sampai 30", "AFK chamber: memberi lebih banyak gem", "Story: stage yang masih terkunci bisa ditekan untuk melihat hadiahnya", "Skor Tournament yang macet sudah diperbaiki", "Kembali ke lobby mematikan Auto Replay dan Auto Next kalau macro sedang aktif"],
        en: ["Event Host: follow the event for 5 Trait Rerolls and 1,000 Gems, once per account", "Raid Totems: 6 per raid, +25% damage each in that raid", "Two new titles: \"Do I Wanna Know\" and \"The Final Creation\"", "Farms: make 30% more cash, and Fortune adds 20% farm cash", "Infinite: double the gems and less gold, with rewards that grow with the wave", "Raids: 1.5x faster, and enemies have half the health", "Claws: 6%, guaranteed within 20 wins, and now really drop from Subway Depths Stage 6", "Crystal Hollow: 2x enemy health on waves 1 to 30", "AFK chamber: gives more gems", "Story: you can press locked stages to see their rewards", "Tournament scores that got stuck are fixed", "Going back to the lobby turns off Auto Replay and Auto Next if a macro is enabled"],
      } },
    { waktu: "2026-12-19T22:25:00Z", kode: ["AllAges", "NEWLOBBY"],
      id: ["Lobby baru dan semua umur", "Lobby dirombak, private server gratis dibuka, dan gamenya tersedia untuk semua umur."],
      en: ["New lobby and all ages", "A reworked lobby, free private servers, and the game opened to all ages."],
      rincian: {
        id: ["Macro bawaan game diperbaiki", "Batas papan peringkat Infinite diperbaiki", "Sebagian tampilan menu dirombak", "Private server: gratis"],
        en: ["Fixed the in-game macro", "Fixed the Infinite leaderboard cutoff", "Reworked parts of the interface", "Private servers: free"],
      } },
    { waktu: "2026-12-17T04:50:00Z", besar: true, kode: ["UpdateOne", "DoIwannaknow"],
      id: ["Update 1", "19 unit baru, sistem elemen yang dirombak, Boss Rush, dan Retro City. Isinya dirangkum dari wiki resminya."],
      en: ["Update 1", "19 new units, a reworked element system, Boss Rush and Retro City. Summarised from the official wiki."],
      rincian: {
        id: ["Unit Multiversal: Do I Wanna Know dan Omega Protocol", "Rarity Exclusive, dimulai dengan Sentinel di Battlepass", "Boss Rush: 50 wave dengan kartu, dan boss tiap 5 wave", "Retro City: map story ke-5 dan raid ke-3", "Elemen: 2x untuk yang tepat dan 0,33x untuk yang salah", "Selection Banner: pilih satu Mythic dengan peluang 0,4%", "Level maksimum: 50 sampai Legendary, 60 untuk Mythic, 75 untuk Secret, 90 untuk Multiversal"],
        en: ["Multiversal units: Do I Wanna Know and Omega Protocol", "The Exclusive rarity, starting with Sentinel on the Battlepass", "Boss Rush: 50 waves with cards, and a boss every 5 waves", "Retro City: the 5th story map and the 3rd raid", "Elements: 2x for the right one and 0.33x for the wrong one", "Selection Banner: choose one Mythic at 0.4%", "Maximum levels: 50 up to Legendary, 60 for Mythic, 75 for Secret, 90 for Multiversal"],
      } },
    { waktu: "2026-11-21T23:30:00Z", kode: [],
      id: ["Gamenya dibuat", "Tanggal ini dari halaman Roblox-nya."],
      en: ["The game was created", "This date comes from its Roblox page."] },
  ],
};
