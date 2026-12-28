// Catatan KodeGG untuk Doomsday Defense (Roblox, grup Average Anime Tower Defense 639876171). Bahan: #annoucements, #codes, #updatelog,
// #tierlist, dan #questions Discord resminya (10 sampai 28 Des 2026, diekspor pemilik situs 25 dan 28 Des 2026; kodenya di
// worker/src/pengumuman-manual.mjs), layar Update Log 2.0 di dalam game, serta deskripsi dan event resminya di Roblox (API publik).
// Halaman topiknya di doomsday-topik.mjs.
//
// Pesan teratas #codes ("These will expire next update!") terakhir diedit 23 Des 16.57 UTC, tiga menit sebelum kode Update 2 keluar, dan
// kode lama tetap jalan sesudahnya. Kode mana yang dimaksud tak disebut, jadi ditulis sebagai peringatan, bukan tanggal kedaluwarsa.
// Tier list 28 Des: versi unit dikenali dari warna bingkai (putih = Multiversal, toska = Secret) dan nama yang terpotong (= sudah evolusi).
// Formulir lowongan staf dan bundle berbayar dilewati. Tak ada yang diuji di dalam game.
import { topik, g } from "./doomsday-topik.mjs";
const t = (id, en) => ({ id, en });

export default {
  halaman: {
    topik: t("Evolusi, Trait & Raid", "Evolutions, Traits & Raids"),
    update: t(
      "Update Doomsday Defense terbaru: Update 2 dengan Christmas Event, patch trait storage, dan riwayat patch sejak rilis.",
      "The latest Doomsday Defense updates: Update 2 with the Christmas Event, the trait storage patch and past patches.",
    ),
    panduan: t(
      "Panduan Doomsday Defense: tier list, bahan evolusi dan trial, trait terbaik, bonus leader, dan farming gem.",
      "Doomsday Defense guide: tier list, evolution items and trials, best traits, leader bonuses and gem farming.",
    ),
  },
  gambarMilik: "Doomsday Defense",
  gambarAsal: t("dari halaman resminya di Roblox, serta screenshot pemain di Discord resminya", "comes from its official Roblox page and player screenshots on its official Discord"),
  diperbarui: "2026-12-28T13:01:00Z",
  ringkas: t(
    "Doomsday Defense adalah game tower defense di Roblox. Kamu summon unit, menaikkan level dan evolusinya, lalu menahan gelombang musuh di story, raid, dan mode Infinite. Gamenya dibuat 21 November 2026 dan terbuka untuk semua umur sejak 19 Desember. Kodenya memberi gem, Trait Reroll, Stat Cube, dan Winter Coin.",
    "Doomsday Defense is a tower defense game on Roblox. You summon units, level and evolve them, then hold back waves of enemies in story stages, raids and Infinite mode. It was created on 21 November 2026 and has been open to all ages since 19 December. Its codes give gems, Trait Rerolls, Stat Cubes and Winter Coins.",
  ),
  mendatang: [
    {
      sampai: "2026-12-30T17:00:00Z",
      id: ["Update 3 dijadwalkan 31 Desember, 00.00 WIB", "Developer menulis di Discord-nya bahwa kode akan kedaluwarsa di update berikutnya, tanpa menyebut kode yang mana. Tukar semuanya sebelum itu."],
      en: ["Update 3 is scheduled for 30 December, 17:00 UTC", "The developer wrote on Discord that codes will expire with the next update, without saying which ones. Redeem all of them before then."],
    },
    {
      sampai: "2026-12-30T17:00:00Z",
      id: ["Christmas Event, sampai sekitar 30 Desember", "Follow event-nya di Roblox untuk hadiah gratis. Developer menyebut tanggalnya masih perkiraan."],
      en: ["Christmas Event, until around 30 December", "Follow the event on Roblox for free rewards. The developer says the date is an estimate."],
    },
  ],
  ejaan: [
    { kode: "DoIwannaknow", id: "huruf besar cuma D dan I", en: "only the D and the I are capitals" },
    { kode: "Christmas!", id: "tanda serunya ikut diketik", en: "the exclamation mark is part of the code" },
    { kode: "2kCCU", id: "k kecil, CCU besar", en: "lowercase k, capital CCU" },
  ],
  ditolak: t(
    "Pindah ke server baru, lalu coba lagi. Developer beberapa kali menulis bahwa patch dan kodenya hanya berlaku di server baru.",
    "Move to a new server and try again. The developer has said more than once that a patch and its codes only work in new servers.",
  ),
  tier: {
    judul: t("Tier list unit, 28 Desember 2026", "Unit tier list, 28 December 2026"),
    ket: t(
      "Dari #tierlist di Discord resminya. Ini pendapat pembuatnya dan bisa berubah. Unit yang sama muncul lebih dari sekali karena bentuk biasa dan bentuk evolusinya dinilai terpisah.",
      "From #tierlist on the official Discord. It is its maker's opinion and may change. The same unit can appear more than once, because its basic and evolved forms are ranked separately.",
    ),
    daftar: [
      { nama: t("Semua unit", "All units"),
        S: "Mech Overlord (Omega Protocol), God Emperor, Golden Guardian (Do I Wanna Know)",
        A: "Spider vs Men, Magnetic Overlord, Mech Overlord, Metal Overlord, Laser Eye (Optic Overlord), Deceiver (Trickster King), Golden Guardian (Solar Ascendant)" },
    ],
    bawah: t(
      "Ketiga unit teratas adalah Multiversal, jadi itu tujuan akhirmu. Mech Overlord dan Metal Overlord sudah masuk A sebelum dievolusi. Tier B ke bawah ada di bagian berikutnya.",
      "The top three are all Multiversal units, so they are your long-term goal. Mech Overlord and Metal Overlord already reach A before evolving. Tier B and below are in the next section.",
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
        ],
        en: [
          ["Mech Overlord", "Ultron"], ["Metal Overlord", "Doom"], ["Golden Guardian", "Sentry, DIWK"], ["Deceiver", "Loki"],
          ["Laser Eye", "Cyclops"], ["Polarity", "Magneto"], ["Phantom Maiden", "Sue, Invisible Woman"], ["Crimson Merc", "Deadpool"],
          ["Feral Berserker", "Wolverine"], ["Web Slinger", "Spider-Man, Symbiote"], ["Spider vs Men", "Tobey"], ["Inferno", "Human Torch"],
          ["Storm Bringer", "Thor"], ["Stone Titan", "The Thing"], ["Billionaire", "Tony, Iron Man"], ["The Tycoon", "Kingpin, Fisk"],
          ["Card Gambler", "Gambit"], ["Crescent Vigilante", "Moon Knight"], ["Primal Genius", "Beast"], ["Glacial Guardian", "Iceman"],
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
      judul: t("Mulai dari mana", "Where to start"),
      ket: t(
        "Rangkuman saran pemain dan staf server di Discord resminya, 21 sampai 28 Desember 2026.",
        "A summary of advice from players and server staff on the official Discord, 21 to 28 December 2026.",
      ),
      baris: [
        { nama: t("Tukar kode dan ambil hadiah gratis", "Redeem codes and collect the free rewards"), id: "Mulai dari kode, daily login, quest Guidebook, dan NPC Event Host di lobby. Itu modal gem dan Trait Reroll pertamamu.", en: "Start with codes, the daily login, the Guidebook quests and the Event Host NPC in the lobby. That is your first stock of gems and Trait Rerolls." },
        { nama: t("Pilih Golden Guardian di Selection Banner", "Pick Golden Guardian on the Selection Banner"), kelas: "raids-farming", id: "Unit ini teratas di daftar pemula resmi dan bisa dievolusi dari world pertama. Guidebook hanya menampilkannya, tidak memberikannya.", en: "This unit tops the official beginner list, and its evolution item drops in the first world. The Guidebook only shows him, it does not give him to you." },
        { nama: t("Selesaikan story di Normal lalu Hard", "Clear the story on Normal, then Hard"), id: "Clear pertama tiap act memberi bonus gem, dan clear berikutnya tetap memberi 50 gem. Sesudah 6 act di satu map, Legend Stage-nya terbuka, tempat item evolusi jatuh.", en: "The first clear of each act pays bonus gems, and every later clear still pays 50. After the 6 acts of a map, its Legend Stages open, which is where evolution items drop." },
        { nama: t("Evolusikan Web Slinger", "Evolve Web Slinger"), kelas: "evolutions", id: "Secret pertama yang paling mudah. Trial-nya cukup tiga act story, dan ia memperlambat musuh.", en: "The easiest first Secret. Its trial is just three story acts, and it slows enemies." },
        { nama: t("Lanjut ke raid", "Move on to raids"), kelas: "raids-farming", id: "Raid memberi gem, bahan, dan Trait Reroll. Beli Raid Totem dulu sebelum item lain di tokonya.", en: "Raids pay gems, materials and Trait Rerolls. Buy the Raid Totems before anything else in the raid shop." },
        { nama: t("Tahan Trait Reroll", "Hold your Trait Rerolls"), kelas: "traits-teams", id: "Simpan untuk unit yang akan kamu pakai lama, terutama Mech Overlord dan Metal Overlord. Farm cukup dengan Fortune.", en: "Save them for units you will keep, mainly Mech Overlord and Metal Overlord. Fortune is enough for farms." },
        { nama: t("Unit kembar boleh dijual", "Duplicates can be sold"), id: "Salinan kedua tidak menguatkan unitmu. Jual untuk gold, kecuali kamu ingin memakai bentuk biasa dan bentuk evolusinya bersamaan.", en: "A second copy does not make your unit stronger. Sell it for gold, unless you want to use the basic and evolved forms together." },
      ],
    },
    {
      judul: t("Christmas Event: cara cepat dapat Winter Coins", "Christmas Event: earning Winter Coins fast"),
      ket: t(
        "Aturannya dari Update Log 2.0 di dalam game. Tanggal berakhirnya belum pasti, jadi habiskan koinmu sebelum Update 3.",
        "The rules come from the in-game Update Log 2.0. The end date is not certain, so spend your coins before Update 3.",
      ),
      baris: [
        { nama: t("Cara mainnya", "How it works"), id: "Tahan benteng es Rimewatch selama 40 wave. Elemen musuh berganti tiap 10 wave, dan Winter Coins baru keluar kalau semua musuh di wave itu mati.", en: "Hold the ice fortress Rimewatch for 40 waves. The enemy element changes every 10 waves, and a wave only pays Winter Coins if you kill every enemy in it." },
        { nama: t("Pasang empat unit musim dingin", "Equip four winter units"), id: "Tiap unit musim dingin yang berbeda menambah 25% Winter Coins, sampai 100%. Cukup dipasang di tim, tidak harus ditaruh.", en: "Each different winter unit adds 25% Winter Coins, up to 100%. They only need to be in your team, you don't have to place them.",
          butir: {
            id: ["Yang biasa dipakai: Card Gambler, Spider vs Men, Primal Genius, dan Crescent Vigilante.", "Winter Banner: tiga Mythic baru masing-masing 1 banding 300, dan Webbed Vigilante 1 banding 2.000."],
            en: ["Players usually bring Card Gambler, Spider vs Men, Primal Genius and Crescent Vigilante.", "Winter Banner: three new Mythics at 1 in 300 each, and Webbed Vigilante at 1 in 2,000."],
          } },
        { nama: t("Mulai di Normal, lalu Hard", "Start on Normal, then Hard"), id: "Kumpulkan koin di Normal untuk mendapat unit banner-nya, lalu pindah ke Hard yang memberi dua kali lipat. Di Hard, darah musuh mulai dari 2x sampai lebih dari 4x dan base-mu cuma punya 5 HP.", en: "Collect coins on Normal to get the banner units, then switch to Hard, which pays double. On Hard, enemies start at 2x health and end above 4x, and your base only has 5 HP.",
          foto: [g("winter-event", "Satu clear Hard: 26.000 Winter Coins dalam 5 menit 31 detik", "One Hard clear: 26,000 Winter Coins in 5 minutes 31 seconds")] },
        { nama: "Yuletide Charm", id: "Menambah 25% damage dan 25% Winter Coins di event ini. Peluangnya 4% per clear penuh, pasti di kemenangan ke-25.", en: "Adds 25% damage and 25% Winter Coins in this event. The chance is 4% per full clear, guaranteed on win 25." },
        { nama: t("Belanja di The Frost Keeper", "Spending at The Frost Keeper"), id: "Tokonya menjual Trait Reroll, Stat Cube, Curse Token, Luck Potion, dan Glacier Crystal untuk Glacial Guardian.", en: "The shop sells Trait Rerolls, Stat Cubes, Curse Tokens, Luck Potions and the Glacier Crystal for Glacial Guardian." },
        { nama: "Exclusive Trial", id: "Lima quest sulit yang hanya ada selama event. Hadiahnya 150 Trait Reroll dan title Winter Champion.", en: "Five hard quests that only exist during the event. They pay 150 Trait Rerolls and the Winter Champion title." },
        { nama: "New Year's Calendar", id: "Hadiah login 7 hari di luar daily login. Isinya termasuk 6.000 gem dan 5.000 Winter Coins, dan hari yang terlewat tidak mengulang hitungannya.", en: "A 7-day login reward on top of the daily login. It includes 6,000 gems and 5,000 Winter Coins, and missing a day does not reset it." },
      ],
    },
    {
      judul: t("Tier B ke bawah dan peran khusus", "Tier B and below, and special roles"),
      ket: t(
        "Lanjutan tier list 28 Desember 2026. \"Evolusi\" berarti bentuk sesudah evolusi pertamanya.",
        "The rest of the 28 December 2026 tier list. \"Evolved\" means the form after the first evolution.",
      ),
      baris: [
        { nama: "B", id: "Web Slinger (Secret), Phantom Maiden (evolusi), Polarity (evolusi), Deceiver, Card Gambler (Royal Flush), Golden Guardian, Inferno (Supernova), Stone Titan (evolusi), serta Crimson Merc and Feral Berserker.", en: "Web Slinger (Secret), Phantom Maiden (evolved), Polarity (evolved), Deceiver, Card Gambler (Royal Flush), Golden Guardian, Inferno (Supernova), Stone Titan (evolved), and Crimson Merc and Feral Berserker." },
        { nama: "C", id: "Versi evolusi Billionaire, Crescent Vigilante, Storm Bringer, Glacial Guardian, Primal Genius, dan Crimson Merc, ditambah Polarity, Webbed Vigilante, Inferno, dan Stone Titan.", en: "The evolved forms of Billionaire, Crescent Vigilante, Storm Bringer, Glacial Guardian, Primal Genius and Crimson Merc, plus Polarity, Webbed Vigilante, Inferno and Stone Titan." },
        { nama: t("D dan F", "D and F"), id: "Unit Rare, Epic, dan Legendary ada di F, kecuali unit farm The Tycoon dan Billionaire. Sentinel dan Feral Berserker yang belum dievolusi juga di F. Sebagian besar Mythic lain yang belum dievolusi ada di D, termasuk Phantom Maiden, Laser Eye, dan Storm Bringer.", en: "Rare, Epic and Legendary units sit in F, except the farm units The Tycoon and Billionaire. Sentinel and unevolved Feral Berserker are in F too. Most other unevolved Mythics are in D, including Phantom Maiden, Laser Eye and Storm Bringer." },
        { nama: "Sub leader", id: "Berurutan: Mech Overlord, Metal Overlord, Deceiver, Crimson Merc and Feral Berserker, Web Slinger, Webbed Vigilante, Inferno, Stone Titan, Card Gambler. Semuanya versi Secret.", en: "In this order: Mech Overlord, Metal Overlord, Deceiver, Crimson Merc and Feral Berserker, Web Slinger, Webbed Vigilante, Inferno, Stone Titan, Card Gambler. All of them in their Secret form." },
        { nama: t("Support dan buff", "Support and buffs"), id: "Phantom Maiden di urutan pertama, disusul Web Slinger, Glacial Guardian, dan Primal Genius.", en: "Phantom Maiden comes first, followed by Web Slinger, Glacial Guardian and Primal Genius." },
        { nama: t("Starter dan farm", "Starters and farms"), id: "Starter: Phantom Maiden, Billionaire (Iron Vanguard), dan Primal Genius. Farm: The Tycoon dan Billionaire.", en: "Starters: Phantom Maiden, Billionaire (Iron Vanguard) and Primal Genius. Farms: The Tycoon and Billionaire." },
      ],
    },
    {
      judul: t("Unit terbaik untuk pemula", "Best units for beginners"),
      ket: t(
        "Dari #tierlist di Discord resminya, 25 Desember 2026. Semuanya unit yang belum dievolusi, dipilih untuk membantumu mencapai evolusi pertama.",
        "From #tierlist on the official Discord, 25 December 2026. All of them are unevolved units, picked to help you reach your first evolution.",
      ),
      baris: [
        { nama: "S", id: "Golden Guardian, Polarity, Inferno, Storm Bringer.", en: "Golden Guardian, Polarity, Inferno, Storm Bringer." },
        { nama: "A", id: "Laser Eye, Phantom Maiden.", en: "Laser Eye, Phantom Maiden." },
        { nama: "B", id: "Stone Titan, Crimson Merc.", en: "Stone Titan, Crimson Merc." },
        { nama: "D", id: "Elastic Genius, Feral Berserker.", en: "Elastic Genius, Feral Berserker." },
      ],
    },
    {
      judul: t("Yang sering ditanyakan", "Questions players keep asking"),
      ket: t("Dari channel tanya jawab di Discord resminya dan catatan patch 20 sampai 23 Desember 2026.", "From the questions channel on the official Discord and the patch notes of 20 to 23 December 2026."),
      baris: [
        { nama: t("Apakah hadiah hilang kalau keluar?", "Do I lose rewards if I leave?"), id: "Tidak. Sejak 23 Desember, hadiah masuk sesudah tiap wave. Pengecualiannya Tournament, yang dibayar di akhir, serta Daily dan Weekly Challenge, yang harus diselesaikan.", en: "No. Since 23 December, rewards arrive after each wave. The exceptions are the Tournament, which pays at the end, and the Daily and Weekly Challenge, which you have to clear." },
        { nama: t("Apakah shiny lebih kuat?", "Are shiny units stronger?"), id: "Belum pasti. Dua pemain bilang hanya beda tampilan, tetapi pembuat tier list percaya ada tambahan 5% damage. Shiny juga dipakai untuk quest Lose the Shine.", en: "Not confirmed. Two players say only the look changes, but the tier list maker believes it adds 5% damage. Shiny units also matter for the Lose the Shine quest." },
        { nama: t("Bisa trade?", "Can I trade?"), id: "Belum. Tombol Trade masih terkunci di screenshot 27 Desember.", en: "Not yet. The Trade button is still locked in screenshots from 27 December." },
        { nama: t("Bisa ditinggal AFK?", "Can I leave it running?"), id: "Kebanyakan pemain bilang game-nya memasukkanmu lagi secara otomatis, kadang di tengah match, tetapi ada juga yang membantah. Cek lagi Auto Replay sesudah masuk kembali.", en: "Most players say the game rejoins you by itself, sometimes in the middle of a match, but others disagree. Check Auto Replay again once you are back." },
        { nama: t("Di mana peluang drop-nya?", "Where do I see drop odds?"), id: "Buka Stage Info. Item evolusi, relic, dan drop langka tampil bersama peluang dan pity-nya.", en: "Open Stage Info. Evolution items, relics and rare drops are listed with their chance and pity." },
        { nama: t("Kenapa quest-ku tidak terhitung?", "Why is my quest not counting?"), id: "Quest level maksimum paling sering dilaporkan macet, dan dua pemain juga menyebut quest act Metro City di Guidebook. Laporkan di #bug-reports, channel yang ditunjuk developer.", en: "The maximum level quest gets the most reports, and two players also mention the Metro City act quest in the Guidebook. Report it in #bug-reports, the channel the developer points to." },
      ],
    },
  ],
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
      id: ["Update 1", "Update besar pertama yang diumumkan di Discord-nya. Catatan lengkapnya hanya ada di dalam game."],
      en: ["Update 1", "The first big update announced on its Discord. The full log is only in the game."] },
    { waktu: "2026-11-21T23:30:00Z", kode: [],
      id: ["Gamenya dibuat", "Tanggal ini dari halaman Roblox-nya."],
      en: ["The game was created", "This date comes from its Roblox page."] },
  ],
};
