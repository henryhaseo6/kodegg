// Catatan KodeGG untuk Meme Defense (Roblox, Wunderkind Studio, komunitas 34931713). Bahan: #announcements, #sub-news, #dev-updates,
// #questions, #general, dan kanal strategi Discord resminya (discord.gg/memedefense, ekspor pemilik situs 27 Des 2026), serta 405
// screenshot di sana. Angka di kartu trait, evolusi, Stat Potential, hadiah, dan pity dibaca dari screenshot; sisanya kata pemain dan
// ditulis begitu. Hitungan per jam dan jumlah kemenangan di raid shop adalah hitungan kami.
// Sengaja TIDAK ditulis: harga Robux, nama staf dan pemain, trik memanfaatkan bug Baller di turnamen, dan rumor pity Meme God 50 roll.
// Diperbarui 30 Des dari #questions dan #raids sampai 29 Des 21.15 UTC (sekitar 30 ribu pesan sesudah versi pertama) dan 71 screenshot.
// Belum diketahui sampai 29 Des: akhir event Jupiter, akhir season Meme Rift dan battle pass, arti Mana Skin, tempat mengambil hadiah
// turnamen, harga disk Pop King. Tak ada yang diuji di dalam game.
import { g, t } from "./meme-defense-gambar.mjs";
import { raid } from "./meme-defense-raid.mjs";
import { trait } from "./meme-defense-trait.mjs";
import { unit } from "./meme-defense-unit.mjs";
import { update } from "./meme-defense-update.mjs";

const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian, soal: "kelas",
  kelas: { slug, nama, gambar: `/assets/catatan/meme-defense/kartu-${slug}.webp`, ...kelas, utama: { src: `/assets/catatan/meme-defense/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});

export default {
  halaman: {
    topik: t("Tier List, Trait & Evolusi", "Tier List, Traits & Evolutions"),
    update: t(
      "Update Meme Defense terbaru: kode baru, rilis Desember 2026, Time Chamber, dan riwayat pembuatannya sejak 2025.",
      "The latest Meme Defense updates: new codes, the December 2026 release, the Time Chamber and its history since 2025.",
    ),
    panduan: t(
      "Panduan Meme Defense: tier list, passive dan evolusi tiap unit, teks trait, farm Gems, raid, Jupiter, dan Meme Rift.",
      "Meme Defense guide: unit tier list, evolutions, traits, Gems farming, Cursed Beach raid, Jupiter event and Meme Rift.",
    ),
  },
  gambarMilik: "Wunderkind Studio",
  gambarAsal: t("dari halaman game dan Discord resminya", "comes from its official page and Discord"),
  diperbarui: "2026-12-29T21:25:00Z",
  revisi: [
    { waktu: "2026-12-29T21:25:00Z", di: ["panduan"], id: "Tier list tester terbaru, tanggal UPDATE 0.5, hadiah turnamen, dan skill check di raid Cursed Beach. Ditambah juga bug pass Butcher. Dibetulkan: raid shop diisi ulang tiap minggu.", en: "The newest tester tier list, the date of UPDATE 0.5, tournament rewards and the skill check in the Cursed Beach raid. The Butcher pass bug is covered too. Corrected: the raid shop restocks every week." },
    { waktu: "2026-12-29T21:25:00Z", di: ["raids"], id: "Baru: skill check di Cursed Beach, daftar tugas event Jupiter, hadiah turnamen, dan aturan turnamen Solo yang sekarang. Dibetulkan: raid shop diisi ulang tiap minggu.", en: "New: the Cursed Beach skill check, the Jupiter task list, tournament rewards and the current Solo tournament. Corrected: the raid shop restocks every week." },
    { waktu: "2026-12-29T21:25:00Z", di: ["units"], id: "Ditambah: passive Houselander, cara mendapatkan Houselander dan Conqueror, serta batas waktu dan bug pass Butcher.", en: "Added: the Houselander passive, how to get Houselander and Conqueror, and the time limit and bug of the Butcher pass." },
    { waktu: "2026-12-29T21:25:00Z", di: ["traits-stats"], id: "Ditambah: tiga sumber Cursed Finger menurut Wiki di dalam game.", en: "Added: the three sources of Cursed Fingers listed in the in-game Wiki." },
    { waktu: "2026-12-29T21:25:00Z", di: ["update"], id: "Ditambah: jadwal UPDATE 0.5 dan skill check baru di raid Cursed Beach.", en: "Added: the date of UPDATE 0.5 and the new skill check in the Cursed Beach raid." },
  ],
  ringkas: t(
    "Meme Defense adalah game tower defense di Roblox dengan unit dari karakter meme. Kamu summon unit, mengembangkannya lewat evolusi dan trait, lalu membawanya ke story, raid, event 2011 Jupiter Incident, dan menara Meme Rift. Gamenya dirilis 25 Desember 2026 pagi WIB.",
    "Meme Defense is a Roblox tower defense game whose units are meme characters. You summon units, improve them with evolutions and traits, and take them into the story, raids, the 2011 Jupiter Incident event and the Meme Rift tower. It was released on 24 December 2026.",
  ),
  mendatang: [
    {
      sampai: "2026-12-31T23:59:00Z",
      id: ["Turnamen global terbuka untuk semua, 31 Desember", "Sampai tanggal itu, pemain Early Access belum bisa ikut turnamen global."],
      en: ["Global tournaments open to everyone, 31 December", "Until then, Early Access players cannot join the global tournaments."],
    },
    {
      sampai: "2027-01-07T22:30:00Z",
      id: ["UPDATE 0.5 pada 8 Januari, 05.30 WIB", "Developer memasang jadwalnya di event Roblox, dengan satu petunjuk: \"Perfectly Balanced...\""],
      en: ["UPDATE 0.5 on 7 January, 22:30 UTC", "The developers set the date in a Roblox event, with one hint: \"Perfectly Balanced...\""],
    },
  ],
  ejaan: [
    { kode: "100KFAVOURITES", id: "ejaan Inggris dengan huruf U: FAVOURITES", en: "British spelling with a U: FAVOURITES" },
    { kode: "3MVISITS", id: "angka 3 lalu huruf M, artinya 3 juta kunjungan", en: "the number 3 and the letter M, for 3 million visits" },
  ],
  ditolak: t(
    "Kode di game ini cepat mati. Kode rilisnya cuma bertahan 24 jam, dan tiga kode sesudahnya habis pada 28 Desember setelah 2 hari. Kode baru muncul di menu Wiki, halaman Codes. Baca juga syaratnya: 100KFAVOURITES dan 10KLIKES dulu butuh level 15.",
    "Codes in this game die quickly. The release codes lasted only 24 hours, and the three after them ended on 28 December after 2 days. New codes show up in the Wiki menu, on the Codes page. Read the requirement too: 100KFAVOURITES and 10KLIKES needed level 15.",
  ),
  tabel: [
    {
      judul: t("Tier list unit", "Unit tier list"),
      ket: t(
        "Dari tier list tester di Wiki dalam game. SS sampai C kami baca ulang pada 29 Desember 2026: Jogu, Doom, dan Itaduro naik ke S, sedangkan Pop King dan Ultra Knight turun ke A. D sampai F dari beberapa hari sebelumnya. Nama dalam kurung adalah bentuk evolusinya. Tier C khusus peran support, jadi beberapa unit muncul dua kali.",
        "From the tester tier list in the in-game Wiki. We read SS to C again on 29 December 2026: Jogu, Doom and Itaduro moved up to S, while Pop King and Ultra Knight dropped to A. D to F are from a few days earlier. Names in brackets are evolved forms. Tier C ranks support roles, so some units appear twice.",
      ),
      kolom: { id: ["Tier", "Unit"], en: ["Tier", "Units"] },
      data: {
        id: [
          ["SS, Meta", "Gowjo (Limitless), Raga (Adapted), c00lkid, Toju (awakened), CaseOh (Supermassive), Speed (SUIIIIIIII)"],
          ["S, sangat bagus", "67 Kid (siiix seeven), Lazybones (Megalovania), Zapper (Overcharged), Sorceress (Hex), Jogu (Awakened), Doom (Supreme), Itaduro (Brother)"],
          ["A, bagus", "Houselander (Evo), Butcher (Cold Killer), Conqueror (Evo), Pop King (Thriller), Ultra Knight (Titan)"],
          ["B, lumayan", "Chad, Golden Feddy (EXE)"],
          ["C, support", "Dancing Girl, Doom (Supreme), Chad, Golden Feddy (EXE), Ultra Knight (Titan), Zapper (Overcharged), Pop King (Thriller), Hakuro, Itaduro (Brother), Mr. B.E.S.T"],
          ["D, lemah", "Feddy, Honeybun Bandit, Superstar, CEO, serta Sorceress dan Zapper yang belum evolusi"],
          ["E, buruk", "Fozzy, Bunny, Bonni, Baller, Neighbor (sedang kena bug)"],
          ["F, lewati", "Baldy, Peace Keeper, Variety, Spooderman, Round Haruto, Sam, Sanik"],
        ],
        en: [
          ["SS, meta", "Gowjo (Limitless), Raga (Adapted), c00lkid, Toju (awakened), CaseOh (Supermassive), Speed (SUIIIIIIII)"],
          ["S, great", "67 Kid (siiix seeven), Lazybones (Megalovania), Zapper (Overcharged), Sorceress (Hex), Jogu (Awakened), Doom (Supreme), Itaduro (Brother)"],
          ["A, good", "Houselander (Evo), Butcher (Cold Killer), Conqueror (Evo), Pop King (Thriller), Ultra Knight (Titan)"],
          ["B, decent", "Chad, Golden Feddy (EXE)"],
          ["C, support", "Dancing Girl, Doom (Supreme), Chad, Golden Feddy (EXE), Ultra Knight (Titan), Zapper (Overcharged), Pop King (Thriller), Hakuro, Itaduro (Brother), Mr. B.E.S.T"],
          ["D, weak", "Feddy, Honeybun Bandit, Superstar, CEO, plus Sorceress and Zapper before evolving"],
          ["E, bad", "Fozzy, Bunny, Bonni, Baller, Neighbor (currently bugged)"],
          ["F, skip", "Baldy, Peace Keeper, Variety, Spooderman, Round Haruto, Sam, Sanik"],
        ],
      },
    },
    {
      judul: t("Unit yang tidak ada di banner", "Units you cannot summon"),
      ket: t(
        "Tempat dan peluangnya menurut pemain. Pity CaseOh bisa dilihat dengan menyorot gambarnya di menu Events.",
        "Places and odds according to players. You can see the CaseOh pity by hovering over the unit in the Events menu.",
      ),
      kolom: { id: ["Unit", "Cara mendapatkannya"], en: ["Unit", "How to get it"] },
      data: {
        id: [
          ["Lazybones", "Snowed In Act 6. Normal 1%, Hard 2%, pity 200 kemenangan"],
          ["Raga", "Raid Cursed Beach Act 3. Normal 1%, Hard 2%, pity 300 kemenangan"],
          ["Ultra Knight", "Royal Clash Mastery. 2%, pity 200 kemenangan"],
          ["CaseOh", "Event 2011 Jupiter Incident. 2%, pity 300 kemenangan"],
          ["Dancing Girl", "Battle pass tier 25"],
          ["Chad", "Akhir battle pass"],
          ["Butcher", "Minipass di menu Events, diisi dengan membunuh musuh. Menurut layar Events, minipass ini berakhir sekitar 12 Januari"],
          ["Houselander", "Lima besar bracket di turnamen Solo. Juara bracket dan sepuluh besar Global mendapat versi Shiny"],
          ["Conqueror", "Top 500 di Meme Rift, atau Top 50 untuk versi Shiny. Dibagikan saat season berakhir, kata pemain"],
          ["c00lkid", "Pilihan hadiah Meme Token. Sebelum rilis juga ada di Time Chamber"],
        ],
        en: [
          ["Lazybones", "Snowed In Act 6. Normal 1%, Hard 2%, pity at 200 wins"],
          ["Raga", "Cursed Beach raid, Act 3. Normal 1%, Hard 2%, pity at 300 wins"],
          ["Ultra Knight", "Royal Clash Mastery. 2%, pity at 200 wins"],
          ["CaseOh", "2011 Jupiter Incident event. 2%, pity at 300 wins"],
          ["Dancing Girl", "Battle pass tier 25"],
          ["Chad", "End of the battle pass"],
          ["Butcher", "The minipass in the Events menu, filled by killing enemies. The Events screen puts its end at about 12 January"],
          ["Houselander", "Top five of your bracket in the Solo tournament. Bracket winners and the Global top ten get the Shiny version"],
          ["Conqueror", "Top 500 in the Meme Rift, or Top 50 for the Shiny version. Handed out when the season ends, according to players"],
          ["c00lkid", "One of the Meme Token rewards. Before release it was also in the Time Chamber"],
        ],
      },
    },
    {
      judul: t("Item evolusi yang sudah diketahui", "Known evolution items"),
      ket: t(
        "Menurut pemain. Selain item ini kamu juga butuh Meme Essence dan gold.",
        "According to players. On top of this item you also need Meme Essence and gold.",
      ),
      kolom: { id: ["Unit", "Item dan tempatnya"], en: ["Unit", "Item and where it drops"] },
      data: {
        id: [
          ["67 Kid", "White Earth, Happy Home Mastery. Peluang 5%, pity 30"],
          ["Doom", "Boombox, Happy Home Mastery. Peluang 5%, pity 40"],
          ["Lazybones", "Blaster, Snowed In Mastery. Pity sekitar 50-55"],
          ["Zapper", "Item dari Royal Clash Mastery, disebut kumis oleh seorang pemain"],
          ["Sorceress", "Tongkat, raid Royal Arena. Pity sekitar 50-55"],
          ["Ultra Knight", "Gada, raid Royal Arena"],
          ["Raga", "1 Adapted Wheel, raid Cursed Beach Act 1 sampai 3. Di Act 3 peluangnya 3%, atau 6% di Hard. Pity 55"],
          ["CaseOh", "1 Burrito, event 2011 Jupiter Incident"],
          ["Butcher", "1 Human Heart, dibuat di Crafting"],
          ["Toju", "Inverted Spear of Heaven, raid shop, sekitar 1,500 koin raid"],
          ["Chad", "Dumbbell, Royal Clash Mastery"],
          ["Gowjo", "Six Eyes, raid shop"],
          ["Pop King", "10 CD Disc, toko gold (Bazaar)"],
        ],
        en: [
          ["67 Kid", "White Earth, Happy Home Mastery. 5% chance, pity at 30"],
          ["Doom", "Boombox, Happy Home Mastery. 5% chance, pity at 40"],
          ["Lazybones", "Blaster, Snowed In Mastery. Pity around 50-55"],
          ["Zapper", "An item from Royal Clash Mastery that one player calls a mustache"],
          ["Sorceress", "Staff, Royal Arena raid. Pity around 50-55"],
          ["Ultra Knight", "Mace, Royal Arena raid"],
          ["Raga", "1 Adapted Wheel, Cursed Beach raid, Acts 1 to 3. In Act 3 the chance is 3%, or 6% on Hard. Pity at 55"],
          ["CaseOh", "1 Burrito, 2011 Jupiter Incident event"],
          ["Butcher", "1 Human Heart, made at Crafting"],
          ["Toju", "Inverted Spear of Heaven, raid shop, about 1,500 raid coins"],
          ["Chad", "Dumbbell, Royal Clash Mastery"],
          ["Gowjo", "Six Eyes, raid shop"],
          ["Pop King", "10 CD Discs, gold shop (Bazaar)"],
        ],
      },
    },
    {
      judul: t("Peluang dan efek trait", "Trait odds and effects"),
      ket: t(
        "Dibaca dari layar trait di dalam game, kecuali yang ditulis sebagai kata pemain. Belum semua trait ada di sini. SPA adalah jeda antarserangan, jadi minus berarti lebih cepat.",
        "Read from the in-game trait screens, except where players are named as the source. Not every trait is listed. SPA is the time between attacks, so a minus means faster.",
      ),
      kolom: { id: ["Trait", "Peluang dan efek"], en: ["Trait", "Odds and effect"] },
      data: {
        id: [
          ["Meme God", "Mythical, 0.1%. +300% damage, -5% SPA, +5% range, dan satu kartu pilihan. Pity 3,000"],
          ["Emperor", "Mythical, 0.3%. +150% damage, -10% SPA, -10% range. Kurang dari 4 unit lain di range: +75% damage lagi. Pity 1,500"],
          ["Ether", "Mythical, 0.75%. +125% damage, +85% DoT, -5% SPA, +10% range. Pity 750"],
          ["Knight", "Mythical, 0.85%. +135% damage, -10% SPA, dan +5% range untuk tiap unit ber-trait Knight di dekatnya, paling banyak 2"],
          ["Haste III, Force III, Scout III", "Legendary, 7%"],
          ["Haste II, Force II, Scout II", "Epic, 10%"],
          ["Haste I, Force I, Scout I", "Rare, 12%"],
        ],
        en: [
          ["Meme God", "Mythical, 0.1%. +300% damage, -5% SPA, +5% range and one card of your choice. Pity at 3,000"],
          ["Emperor", "Mythical, 0.3%. +150% damage, -10% SPA, -10% range. Fewer than 4 other units in range: another +75% damage. Pity at 1,500"],
          ["Ether", "Mythical, 0.75%. +125% damage, +85% DoT, -5% SPA, +10% range. Pity at 750"],
          ["Knight", "Mythical, 0.85%. +135% damage, -10% SPA, and +5% range for each nearby unit with Knight, up to 2"],
          ["Haste III, Force III, Scout III", "Legendary, 7%"],
          ["Haste II, Force II, Scout II", "Epic, 10%"],
          ["Haste I, Force I, Scout I", "Rare, 12%"],
        ],
      },
    },
    {
      judul: t("Tempat farm Gems", "Where to farm Gems"),
      ket: t(
        "Gems dan waktu dari tabel seorang pemain dengan tim kuat. Angka per jam belum menghitung waktu loading.",
        "Gems and times from the table of a player with a strong team. The hourly numbers leave out loading time.",
      ),
      kolom: { id: ["Waktu per kemenangan", "Gems"], en: ["Time per win", "Gems"] },
      data: {
        id: [
          ["2:30, Pizza Place Act 1 Hard", "70, sekitar 1,680 per jam"],
          ["3:41, stage 90 Gems", "90, sekitar 1,466 per jam"],
          ["5:02, stage 110 Gems", "110, sekitar 1,311 per jam"],
        ],
        en: [
          ["2:30, Pizza Place Act 1 on Hard", "70, about 1,680 per hour"],
          ["3:41, a 90 Gems stage", "90, about 1,466 per hour"],
          ["5:02, a 110 Gems stage", "110, about 1,311 per hour"],
        ],
      },
    },
    {
      judul: t("Hadiah lantai Meme Rift", "Meme Rift floor rewards"),
      ket: t(
        "Dari layar hadiah di dalam game. Tiap lantai juga memberi 20 sampai 37 kristal biru yang namanya tidak terlihat di layar itu. Kata seorang pemain, hadiahnya cuma bisa diambil sekali per season.",
        "From the in-game reward screen. Each floor also gives 20 to 37 blue crystals whose name the screen does not show. One player says you can claim each reward once per season.",
      ),
      kolom: { id: ["Lantai", "Hadiah"], en: ["Floor", "Reward"] },
      data: {
        id: [
          ["50", "1.2K gold, 400 Gems, 25 Trait Shards"],
          ["80", "4.1K gold, 625 Gems, 33 Trait Shards"],
          ["110", "4.7K gold, 850 Gems, 36 Trait Shards"],
          ["140", "5.3K gold, 1.07K Gems, 39 Trait Shards"],
          ["170", "5.9K gold, 1.3K Gems, 42 Trait Shards"],
        ],
        en: [
          ["50", "1.2K gold, 400 Gems, 25 Trait Shards"],
          ["80", "4.1K gold, 625 Gems, 33 Trait Shards"],
          ["110", "4.7K gold, 850 Gems, 36 Trait Shards"],
          ["140", "5.3K gold, 1.07K Gems, 39 Trait Shards"],
          ["170", "5.9K gold, 1.3K Gems, 42 Trait Shards"],
        ],
      },
    },
  ],
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman bergambar yang lebih rinci: setiap unit satu per satu, teks trait dan nilai grade, lalu raid, Jupiter, dan Meme Rift.", "Illustrated pages with more detail: every unit one by one, trait texts and grade values, then raids, Jupiter and the Meme Rift."),
  },
  angka: [
    halaman("units", "Units & Evolutions", unit, {
      judul: t("Panduan Unit & Evolusi Meme Defense", "Meme Defense Units & Evolutions Guide"),
      topik: t("Passive, Harga & Trait", "Passives, Costs & Traits"),
      kartu: t("Passive, angka, evolusi, dan trait tiap unit.", "Passives, numbers, evolutions and traits per unit."),
      ringkas: t("Raga, 67 Kid, Gowjo, dan unit lain: passive, harga pasang, bahan evolusi, dan trait terbaiknya.", "Raga, 67 Kid, Gowjo and more: passives, placement costs, evolution items and the best traits."),
      utama: { posisi: 40, ...t("Raga dan bentuk evolusinya, Raga (Adapted)", "Raga and his evolution, Raga (Adapted)") },
      fakta: [
        [t("Unit pertama", "First unit"), t("67 Kid dari banner", "67 Kid from the banner")],
        [t("Unit farm", "Farm units"), t("Mr. B.E.S.T 550 yen, Hakuro 750 yen", "Mr. B.E.S.T 550 yen, Hakuro 750 yen")],
        [t("Biaya evolusi", "Evolution cost"), t("25,000 sampai 50,000 gold", "25,000 to 50,000 gold")],
      ],
    }),
    halaman("traits-stats", "Traits, Stats & Curses", trait, {
      judul: t("Panduan Trait, Stat & Curse Meme Defense", "Meme Defense Traits, Stats & Curses Guide"),
      topik: t("Meme God, Emperor & Grade 67", "Meme God, Emperor & Grade 67"),
      kartu: t("Teks trait, kartu Meme God, dan nilai grade.", "Trait texts, Meme God cards and grade values."),
      ringkas: t("Teks lengkap Meme God, Emperor, dan trait farm, nilai grade dari C- sampai 67, Stat Transfer, dan peluang curse.", "Full texts of Meme God, Emperor and farm traits, grade values from C- to 67, Stat Transfer and curse odds."),
      utama: { posisi: 15, ...t("67 Kid (siiix seeven) di layar curse", "67 Kid (siiix seeven) on the curse screen") },
      fakta: [
        ["Meme God", t("0.1%, pity 3,000", "0.1%, pity at 3,000")],
        ["Emperor", t("0.3%, pity 1,500", "0.3%, pity at 1,500")],
        [t("Grade tertinggi", "Highest grade"), t("67, peluang 0.15%", "67, 0.15% chance")],
      ].map(([a, b]) => [typeof a === "string" ? t(a, a) : a, b]),
    }),
    halaman("raids", "Raids, Jupiter & Meme Rift", raid, {
      judul: t("Panduan Raid, Jupiter & Meme Rift Meme Defense", "Meme Defense Raids, Jupiter & Meme Rift Guide"),
      topik: t("Tim Solo & HP Boss", "Solo Teams & Boss HP"),
      kartu: t("Tim solo, HP boss, empat jalur, dan lantai sulit.", "Solo teams, boss HP, four lanes and hard floors."),
      ringkas: t("Tim solo untuk Cursed Beach, HP boss, empat jalur Jupiter, lantai sulit Meme Rift, dan turnamen Duo.", "Solo teams for Cursed Beach, boss HP, the four Jupiter lanes, hard Meme Rift floors and the Duo tournament."),
      utama: { posisi: 45, ...t("Map pantai, gambar developer dari September 2025", "The beach map, a developer picture from September 2025") },
      fakta: [
        ["Cursed Beach", t("Raga, 1% atau 2% di Hard", "Raga, 1% or 2% on Hard")],
        ["Jupiter", t("CaseOh 2%, 20 wave", "CaseOh 2%, 20 waves")],
        ["Meme Rift", t("Hadiah yang sudah terlihat sampai lantai 170", "Rewards seen up to floor 170")],
      ].map(([a, b]) => [t(a, a), b]),
    }),
    {
      judul: t("Mulai dari mana", "Where to start"),
      ket: t(
        "Urutan yang paling sering disarankan pemain berpengalaman di Discord resminya.",
        "The order that experienced players on the official Discord recommend most often.",
      ),
      baris: [
        {
          nama: t("Urutan main", "Order of progress"),
          id: "Setiap langkah menyiapkan tim untuk langkah berikutnya, jadi kerjakan berurutan.",
          en: "Each step builds the team you need for the next one, so follow them in order.",
          langkah: {
            id: [
              "Cek dulu apakah ada kode aktif, lalu pakai Gems-nya untuk summon. Sebagian kode baru bisa ditukar di level 15.",
              "Selesaikan story. Kemenangan pertama di sebuah stage memberi 400 Gems, kata seorang pemain.",
              "Dapatkan dan evolusikan 67 Kid. Kalau mythical-nya belum keluar, evolusikan Zapper atau Sorceress dulu.",
              "Naik ke lantai 50 Meme Rift. Kata pemain, totalnya sekitar 10,000-12,000 Gems dan lantainya mudah.",
              "Farm Lazybones, lalu Raga, lalu CaseOh.",
              "Sesudah itu simpan Gems untuk Toju, Speed, atau Gowjo.",
            ],
            en: [
              "Check first whether any code is active, then spend the Gems on summons. Some codes only work from level 15.",
              "Finish the story. One player says the first win on a stage pays 400 Gems.",
              "Get and evolve 67 Kid. If the mythical does not show up, evolve Zapper or Sorceress first.",
              "Climb to floor 50 of the Meme Rift. Players put it at about 10,000-12,000 Gems in total, and the floors are easy.",
              "Farm Lazybones, then Raga, then CaseOh.",
              "After that, save your Gems for Toju, Speed or Gowjo.",
            ],
          },
          foto: [g("67-kid", "Kartu 67 Kid (siiix seeven): Void, Magical, batas pemasangan 1. Trait Ether di gambar ini pilihan pemiliknya, bukan saran", "The 67 Kid (siiix seeven) card: Void, Magical, placement limit 1. The Ether trait here is the owner's choice, not a recommendation")],
        },
        {
          nama: t("Slot tim", "Team slots"),
          id: "Kamu mulai dengan tiga slot unit. Slot berikutnya terbuka di level pemain 5, 10, dan 25.",
          en: "You start with three unit slots. The others open at player levels 5, 10 and 25.",
        },
        {
          nama: t("Belum punya mythical", "No mythical yet"),
          id: "Pemain bilang story bisa selesai dengan Zapper, Sorceress, Butcher, dan Mr. B.E.S.T sebagai penghasil yen. Kalau tetap mentok, pakai matchmaking, atau ulangi Pizza Place Act 1 untuk mengumpulkan Gems.",
          en: "Players say you can finish the story with Zapper, Sorceress and Butcher, plus Mr. B.E.S.T for yen. If you are still stuck, use matchmaking, or repeat Pizza Place Act 1 to collect Gems.",
        },
        {
          nama: t("Act tersulit di story", "The hardest story act"),
          id: "Boss di Snowed In Act 6 punya dua fase. Ada pemain yang akhirnya menang hanya setelah punya mythical yang sudah evolusi. Sebelum itu mereka farm di Act 5.",
          en: "The boss of Snowed In Act 6 has two phases. Some players only beat it once they had evolved mythicals, and farmed Act 5 until then.",
        },
      ],
    },
    {
      judul: t("Summon dan pity", "Summoning and pity"),
      ket: t("Angka Secret dan Universal dibaca dari layar banner. Sisanya kata pemain.", "The Secret and Universal numbers come from the banner screen. The rest is what players say."),
      baris: [
        {
          nama: t("Pity banner", "Banner pity"),
          id: "Satu summon memakai 50 Gems, kata pemain. Jadi pity penuh berarti:",
          en: "Players say one summon costs 50 Gems, so a full pity means:",
          butir: {
            id: ["Secret: 10,000 summon, atau 500,000 Gems", "Universal: 30,000 summon, atau 1,500,000 Gems", "Mythical: sekitar 500 summon menurut dua pemain, atau 25,000 Gems"],
            en: ["Secret: 10,000 summons, or 500,000 Gems", "Universal: 30,000 summons, or 1,500,000 Gems", "Mythical: about 500 summons according to two players, or 25,000 Gems"],
          },
          foto: [g("pity-bars", "Dua hitungan pity di banner: Secret sampai 10,000 dan Universal sampai 30,000", "The two pity counters on the banner: Secret up to 10,000 and Universal up to 30,000")],
        },
        {
          nama: t("Mythical pilihanmu", "Your chosen mythical"),
          id: "Banner punya dua slot mythical. Satu bisa kamu pilih sendiri, dan pilihannya tetap sampai kamu menggantinya. Slot satunya berganti-ganti. Pity mythical bisa memberi unit dari slot yang berganti itu, dan hitungannya tetap kembali ke nol.",
          en: "The banner has two mythical slots. You choose one, and it stays until you change it. The other one rotates. The mythical pity can give you the unit from the rotating slot, and the counter still goes back to zero.",
        },
        {
          nama: t("Siapa yang dicari", "Who to summon for"),
          id: "67 Kid dulu, lalu Hakuro. Zapper dan Sorceress berlevel Legendary, tapi keduanya menjadi Mythical sesudah evolusi. Setelah itu banyak pemain meninggalkan banner dan farm Lazybones serta Raga.",
          en: "67 Kid first, then Hakuro. Zapper and Sorceress are Legendary but turn Mythical when evolved. After that, many players leave the banner alone and farm Lazybones and Raga.",
        },
        {
          nama: t("Unit Secret dan Universal", "Secret and Universal units"),
          id: "Toju dan Speed bergantian mengisi slot Secret. Kebanyakan pemain lebih memilih Toju karena senjatanya bisa diganti. Gowjo adalah unit Universal dengan peluang sekitar 1 dari 50,000.",
          en: "Toju and Speed take turns in the Secret slot. Most players prefer Toju because he can switch weapons. Gowjo is the Universal unit, at about 1 in 50,000.",
        },
        {
          nama: "Shiny",
          id: "Versi shiny cuma beda tampilan. Statnya sama, kata beberapa pemain lama.",
          en: "Shiny versions only look different. Several regulars say the stats are the same.",
        },
      ],
    },
    {
      judul: t("Unit terbaik dan perannya", "Best units and what they do"),
      ket: t(
        "Angka passive dibaca dari kartu unit. Pilihan mana yang lebih bagus adalah pendapat pemain.",
        "Passive numbers come from the unit cards. Which unit is better is the opinion of players.",
      ),
      baris: [
        { nama: "67 Kid", kelas: "units", id: "Mythical pertama yang disarankan hampir semua pemain. Damage-nya Magical, areanya penuh sesudah upgrade terakhir, dan ia punya ability nuke. Karena Magical, ia juga berguna di event Jupiter.", en: "The first mythical almost everyone recommends. He deals Magical damage, hits the full area after his last upgrade, and has a nuke ability. Being Magical, he also works in the Jupiter event." },
        { nama: "Lazybones", id: "Pembunuh boss. Kata pemain, damage-nya dua kali lipat ke boss, jadi ia melengkapi 67 Kid yang membersihkan wave.", en: "A boss killer. Players say he deals double damage to bosses, which pairs well with 67 Kid clearing the waves." },
        { nama: "Raga", kelas: "units", id: "Sering disebut unit terbaik yang bisa di-farm. Elemennya Light dan damage-nya True, jadi ia tidak terhalang resistance Physical. Serangannya berbentuk garis, jadi arah pemasangannya penting.", en: "Often called the best unit you can farm. He is Light and deals True damage, so Physical resistance does not stop him. He attacks in a line, so his position matters." },
        {
          nama: "CaseOh",
          id: "Passive Supermassive Black Hole menambah satu stack tiap kali ia membunuh musuh, paling banyak 100. Tiap stack memberi +1% damage dan +0.1% range.",
          en: "His Supermassive Black Hole passive adds one stack per kill, up to 100. Each stack gives +1% damage and +0.1% range.",
          foto: [g("black-hole", "Passive CaseOh: sampai 100 stack, +1% damage dan +0.1% range per stack", "The CaseOh passive: up to 100 stacks, +1% damage and +0.1% range per stack", true)],
        },
        { nama: "Toju", id: "Bisa berganti senjata, dan tipe damage-nya ikut berubah antara Physical, Magical, dan True. Playful Cloud paling sering disebut terbaik karena menambah bleed. Di event Jupiter, jangan pakai senjata Physical-nya.", en: "He can switch weapons, which changes his damage between Physical, Magical and True. Playful Cloud is named best most often because it adds bleed. In the Jupiter event, do not use his Physical weapon." },
        { nama: "Gowjo", id: "Damage-nya besar, tapi serangannya lambat. Nuke-nya butuh 10 charge Black Flash. Cari \"auto ability\" di Settings supaya ability-nya aktif sendiri.", en: "He hits hard but slowly. His nuke needs 10 Black Flash charges. Search for \"auto ability\" in Settings to have his abilities fire by themselves." },
        {
          nama: "Zapper",
          id: "Unit control utama. Sesudah evolusi ia memberi stun ke seluruh area dan bisa dipasang dua kali. Kalau bingung memilih Legendary pertama untuk dievolusikan, kebanyakan pemain memilih dia.",
          en: "The main control unit. Once evolved he stuns the full area and can be placed twice. If you are not sure which Legendary to evolve first, most players pick him.",
          foto: [g("zapper-card", "Zapper (Overcharged) milik seorang pemain dengan stat SS dan SSS: 76.2K damage, SPA 3.4 detik, range 27.0", "One player's Zapper (Overcharged) with SS and SSS grades: 76.2K damage, 3.4 seconds SPA, 27.0 range")],
        },
        { nama: "Ultra Knight", id: "Damage ditambah stun singkat, dan bisa dipasang dua kali. Tipe damage-nya Physical, jadi jangan andalkan dia di event Jupiter.", en: "Damage plus a short stun, and he can be placed twice. He is Physical, so do not count on him in the Jupiter event." },
        {
          nama: "Doom",
          id: "Forcefield menahan ledakan musuh Explosive dan NUKE yang mati di dalam range-nya. Sorcery Arts membakar musuh sebesar 50% damage-nya tiap 1 detik selama 5 detik, dan musuh yang terbakar cuma memberi x0.25 damage ke base. Tester bilang passive-nya masih kena bug sampai 27 Desember.",
          en: "Forcefield suppresses the explosion of Explosive and NUKE enemies that die inside his range. Sorcery Arts burns enemies for 50% of his damage every 1 second for 5 seconds, and burning enemies deal only x0.25 damage to the base. Testers still called his passive bugged on 27 December.",
          foto: [g("doom-passives", "Tiga passive Doom di Wiki: Forcefield, Sorcery Arts, dan Magical Essence", "The three Doom passives in the Wiki: Forcefield, Sorcery Arts and Magical Essence", true)],
        },
        {
          nama: "Dancing Girl",
          id: "Support terbaik menurut banyak pemain. Unit farm di range-nya menghasilkan 500 yen tambahan tiap pembayaran, dan bonus itu naik 50 yen setiap 2 wave.",
          en: "The best support according to many players. Farm units in her range make an extra 500 yen per payout, and the bonus grows by 50 yen every 2 waves.",
          foto: [g("hype-squad", "Passive Hype Squad: +500 yen tiap pembayaran, naik 50 yen setiap 2 wave", "The Hype Squad passive: +500 yen per payout, growing by 50 yen every 2 waves", true)],
        },
        { nama: t("Unit farm", "Farm units"), id: "Mr. B.E.S.T (550 yen) cocok untuk stage pendek sekitar 15 wave. Hakuro (750 yen) lebih bagus untuk 20 wave ke atas. Kebanyakan pemain cukup membawa satu unit farm.", en: "Mr. B.E.S.T (550 yen) suits short stages of about 15 waves. Hakuro (750 yen) is better from 20 waves up. Most players bring only one farm unit." },
        { nama: "Itaduro", id: "Damage-nya sendiri lemah, tapi unit bertema JJK di range-nya mendapat +15% damage dan -5% SPA. Bonusnya tidak bertumpuk, jadi satu Itaduro cukup. Pasang dia bersama Gowjo, Raga, Toju, dan Hakuro.", en: "His own damage is weak, but JJK units in his range get +15% damage and -5% SPA. The bonus does not stack, so one Itaduro is enough. Place him with Gowjo, Raga, Toju and Hakuro." },
        { nama: "Pop King", id: "Tester menurunkannya dari tier S ke A. Banyak pemain aktif juga kurang puas. Mereka bilang ia cuma menyerang tiap 16-20 detik. Jangan habiskan Trait Shards untuknya dulu.", en: "Testers moved him down from tier S to A. Many active players are not impressed either. They say he attacks only every 16-20 seconds. Do not spend your Trait Shards on him yet." },
        { nama: t("Dua salinan unit yang sama", "Two copies of the same unit"), id: "Kamu tidak bisa membawa dua salinan yang sudah evolusi. Satu yang sudah dan satu yang belum evolusi bisa dibawa bersama.", en: "You cannot equip two evolved copies. One evolved and one unevolved copy can go in the same team." },
      ],
    },
    {
      judul: t("Cara evolusi", "How evolving works"),
      ket: t("Syaratnya dibaca dari layar evolusi. Item khususnya ada di tabel item evolusi.", "Requirements come from the evolution screen. The special item for each unit is in the evolution item table."),
      baris: [
        {
          nama: t("Yang kamu butuhkan", "What you need"),
          id: "Setiap evolusi memakai satu item khusus, beberapa warna Meme Essence, dan gold. Dua contoh dari layar evolusinya:",
          en: "Every evolution uses one special item, several colours of Meme Essence and gold. Two examples from the evolution screen:",
          butir: {
            id: [
              "Butcher menjadi Cold Killer: 25,000 gold, 1 Human Heart, 1 essence pelangi, dan 10 essence dari tiga warna. Damage naik 25%.",
              "CaseOh menjadi Supermassive: 50,000 gold, 1 Burrito, 2 essence pelangi, dan 12 essence dari tiga warna. Damage naik 24%.",
            ],
            en: [
              "Butcher into Cold Killer: 25,000 gold, 1 Human Heart, 1 rainbow essence and 10 essences in each of three colours. Damage goes up by 25%.",
              "CaseOh into Supermassive: 50,000 gold, 1 Burrito, 2 rainbow essences and 12 essences in each of three colours. Damage goes up by 24%.",
            ],
          },
          foto: [
            g("evolve-butcher", "Bahan evolusi Butcher: Human Heart, essence pelangi, dan tiga warna essence", "Materials for Butcher: Human Heart, rainbow essence and three colours of essence"),
            g("evolve-caseoh", "Bahan evolusi CaseOh: Burrito, essence pelangi, dan tiga warna essence", "Materials for CaseOh: Burrito, rainbow essence and three colours of essence"),
          ],
        },
        {
          nama: t("Mencari Meme Essence", "Finding Meme Essence"),
          id: "Hourly challenge adalah sumber utamanya. Cara lain:",
          en: "Hourly challenges are the main source. Other ways:",
          butir: {
            id: ["Mainkan stage Mastery sambil menunggu challenge berikutnya.", "Cek toko gold, yang isinya berganti tiap jam.", "Buat essence yang kurang di Crafting dari essence Epic, yang bingkainya ungu.", "Kata seorang pemain, satu essence pelangi bisa menjadi 20 essence biasa. Jangan ubah semuanya: Butcher butuh 1 dan CaseOh butuh 2."],
            en: ["Play Mastery stages while you wait for the next challenge.", "Check the gold shop, which restocks every hour.", "Make the essences you are missing at Crafting from Epic ones, which have a purple frame.", "One player says one rainbow essence can become 20 normal ones. Do not convert them all: Butcher needs 1 and CaseOh needs 2."],
          },
        },
        {
          nama: "Adapted Wheel",
          id: "Raga cuma butuh satu. Act 3 menjatuhkan wheel dan Raga sekaligus, jadi tidak perlu farm Act 1 dan 2 lebih dulu. Banyak pemain sudah punya puluhan wheel sebelum Raga-nya keluar.",
          en: "Raga needs only one. Act 3 drops both the wheel and Raga, so there is no need to farm Acts 1 and 2 first. Many players own dozens of wheels before Raga finally drops.",
          foto: [g("adapted-wheel", "Adapted Wheel di inventory", "The Adapted Wheel in the inventory")],
        },
        { nama: t("Yang tidak berubah", "What stays the same"), id: "Nilai Stat Potential tidak naik karena evolusi. Kata pemain, trait dan stat ikut terbawa, tapi level unit bisa turun.", en: "Evolving does not raise your Stat Potential grades. Players say traits and stats carry over, but the unit's level can drop." },
      ],
    },
    {
      judul: t("Trait mana yang dipakai", "Which trait to use"),
      ket: t("Peluang tiap trait ada di tabel trait. Trait di-roll dengan Trait Shards.", "The odds are in the trait table. You roll traits with Trait Shards."),
      baris: [
        {
          nama: "Meme God",
          kelas: "traits-stats",
          id: "Trait terbaik untuk unit damage. Pemasangan unitnya dibatasi menjadi 1, jadi unit yang biasanya bisa dipasang dua kali kehilangan satu salinan.",
          en: "The best trait for damage units. It limits the unit to 1 placement, so a unit you could normally place twice loses one copy.",
          foto: [g("trait-meme-god", "Kartu Meme God: peluang 0.1%, +300% damage, dan pity 3,000", "The Meme God card: 0.1% chance, +300% damage and pity at 3,000")],
        },
        {
          nama: t("Kartu Meme God", "Meme God cards"),
          id: "Kamu memilih satu dari tiga kartu, dan pilihannya tidak bisa diganti. Kartu yang sudah terlihat:",
          en: "You pick one of three cards, and the choice is final. Cards seen so far:",
          butir: {
            id: [
              "Power Up: damage naik 2% tiap wave, sampai 100%. Favorit pemain untuk unit damage.",
              "Rage: serangan 20% lebih cepat selama 10 detik sesudah 20 kill.",
              "Arch-Mage: +50% DoT. Cuma berguna untuk unit yang memang punya damage over time.",
              "Overseer: +10% range.",
              "Midas: -15% damage, tapi uang dari musuh yang ia bunuh naik 35%. Jarang dipilih, dan berbeda dari trait farm yang juga bernama Midas.",
            ],
            en: [
              "Power Up: damage rises by 2% every wave, up to 100%. The favourite for damage units.",
              "Rage: attacks 20% faster for 10 seconds after 20 kills.",
              "Arch-Mage: +50% DoT. Only useful on units that already deal damage over time.",
              "Overseer: +10% range.",
              "Midas: -15% damage, but 35% more money from eliminations. Rarely picked, and not the same as the farm trait that is also called Midas.",
            ],
          },
          foto: [g("meme-god-cards", "Tiga kartu Meme God: Midas, Overseer, dan Arch-Mage", "Three Meme God cards: Midas, Overseer and Arch-Mage", true)],
        },
        {
          nama: "Emperor",
          id: "Pilihan kedua untuk unit damage. Pasang unitnya agak jauh dari yang lain supaya bonusnya tetap aktif. Emperor juga membatasi pemasangan menjadi 1.",
          en: "The second choice for damage units. Place the unit away from the others to keep the bonus active. Emperor also limits you to 1 placement.",
          foto: [g("trait-emperor", "Kartu Emperor: peluang 0.3%, pity 1,500, dan batas pemasangan 1", "The Emperor card: 0.3% chance, pity at 1,500 and a placement limit of 1")],
        },
        {
          nama: "Knight",
          id: "Pemain menyarankannya untuk Zapper, Ultra Knight, dan Doom, yang bisa dipasang dua kali. Unit ber-trait Knight juga saling menambah range.",
          en: "Players recommend it for Zapper, Ultra Knight and Doom, which can be placed twice. Units with Knight also extend each other's range.",
          foto: [g("trait-knight", "Kartu Knight: peluang 0.85%, +135% damage, dan -10% SPA", "The Knight card: 0.85% chance, +135% damage and -10% SPA")],
        },
        { nama: "Ether", id: "Paling cocok untuk unit damage over time, misalnya Jogu, Butcher, atau Toju dengan Playful Cloud. Untuk Raga, Lazybones, dan 67 Kid, Knight lebih baik karena bonus DoT-nya tidak terpakai.", en: "Best on damage over time units, such as Jogu, Butcher, or Toju with Playful Cloud. For Raga, Lazybones and 67 Kid, Knight is better because the DoT bonus goes unused." },
        { nama: t("Trait untuk unit farm", "Traits for farm units"), id: "Golden Touch, trait Epic dengan 25% yen tambahan, sudah cukup untuk Mr. B.E.S.T dan Hakuro.", en: "Golden Touch, an Epic trait with 25% extra yen, is enough for Mr. B.E.S.T and Hakuro." },
        { nama: t("Slot kedua", "The second slot"), id: "Setiap unit punya dua slot trait, dan cuma slot yang aktif yang bekerja. Kalau trait-mu sudah bagus, pindah ke slot kedua dan roll di sana. Filter trait menghentikan roll begitu trait yang kamu kunci keluar.", en: "Every unit has two trait slots, and only the active one works. If you already have a good trait, switch to the second slot and roll there. The trait filter stops rolling as soon as a trait you locked comes up." },
        { nama: t("Berapa banyak di awal", "How much to spend early"), id: "Saran pemain: pakai 50-100 Trait Shards untuk 67 Kid atau Lazybones, berhenti di trait Mythical pertama, dan simpan sisanya untuk Raga.", en: "Players suggest spending 50-100 Trait Shards on 67 Kid or Lazybones, stopping at the first Mythical trait, and saving the rest for Raga." },
      ],
    },
    {
      judul: t("Stat, transfer, dan curse", "Stats, transfers and curses"),
      ket: t("Biaya dan aturannya dibaca dari jendela di dalam game, kecuali yang ditulis sebagai kata pemain.", "Costs and rules come from the in-game windows, except where players are named."),
      baris: [
        {
          nama: "Stat Potential",
          kelas: "traits-stats",
          id: "Stat Cube me-roll ulang nilai Damage, SPA, dan Range. Stat Lock menahan satu stat supaya tidak ikut berubah. Contoh dari layarnya: nilai SS punya peluang 1.05% dan memberi +18.5% damage.",
          en: "Stat Cubes reroll your Damage, SPA and Range grades. A Stat Lock keeps one stat from changing. An example from the screen: grade SS has a 1.05% chance and gives +18.5% damage.",
          foto: [g("stat-potential", "Layar Stat Potential dengan tiga stat dan bar Worthiness 1,957 dari 10,000", "The Stat Potential screen with three stats and a Worthiness bar at 1,957 of 10,000", true)],
        },
        { nama: "Worthiness", id: "Bar ini terisi saat unitnya membunuh musuh. Makin penuh, makin tinggi nilai terendah yang bisa keluar di roll berikutnya. Boost pertama ada di 3,000 kill, jadi tunggu itu dulu sebelum memakai Stat Cube.", en: "This bar fills as the unit takes down enemies. The fuller it is, the higher the lowest grade your next roll can land. The first boost comes at 3,000 takedowns, so wait for it before you use Stat Cubes." },
        { nama: "Soul Transfer", id: "Memindahkan trait dan stat ke salinan lain dari unit yang sama. Biayanya 30,000 gold. Unit tujuan tetap memakai level dan status shiny-nya sendiri, dan unit asalnya dihapus.", en: "Moves traits and stats to another copy of the same unit for 30,000 gold. The target keeps its own level and shiny look, and the source unit is deleted." },
        { nama: "Stat Transfer", id: "Memindahkan nilai Stat Potential yang kamu pilih ke unit lain. Kata pemain, biayanya 10,000 gold per stat dan rarity kedua unit harus sama. Unit yang dikorbankan tidak hilang, tapi level dan trait-nya hilang, dan nilai yang dipindahkan di-roll ulang.", en: "Moves the Stat Potential grades you choose to another unit. Players say it costs 10,000 gold per stat and both units need the same rarity. The sacrificed unit stays, but it loses its level and traits, and the grades you moved are rerolled on it." },
        { nama: "Curse", kelas: "traits-stats", id: "NPC c00lkid di area Play, dekat toko koin, memakai 1 Cursed Finger tiap roll. Satu stat naik dan satu stat turun. Curse tidak bisa dihapus, cuma bisa di-roll ulang. Cursed Finger dijual di raid shop.", en: "The c00lkid NPC in the Play area, near the coin shop, uses 1 Cursed Finger per roll. One stat goes up and another goes down. A curse cannot be removed, only rerolled. The raid shop sells Cursed Fingers." },
        { nama: t("Curse yang dicari", "Curses to aim for"), id: "Kebanyakan pemain mencari damage lebih besar atau serangan lebih cepat dengan mengorbankan range. Perhatikan tandanya: SPA plus berarti serangan lebih lambat.", en: "Most players look for more damage or faster attacks at the cost of range. Watch the sign: a plus on SPA means slower attacks." },
        { nama: t("Level unit", "Unit levels"), id: "Unit cuma naik level dari makanan, bukan dari bermain. Level tertingginya 50. Sumber makanan terbaik menurut pemain adalah Snowed In Mastery.", en: "Units level up from food, not from playing. The maximum is level 50. Players name Snowed In Mastery as the best source of food." },
      ],
    },
    {
      judul: t("Gems, gold, dan Trait Shards", "Gems, gold and Trait Shards"),
      ket: t("Perbandingan stage-nya ada di tabel farm Gems.", "Stages are compared in the Gems farming table."),
      baris: [
        { nama: t("Farm Gems paling cepat", "The fastest Gems farm"), id: "Pizza Place Act 1 di Hard: 70 Gems dan 160 gold tiap menang. Seorang pemain menyelesaikannya dalam sekitar 2:30 dengan dua unit level 50, yaitu 67 Kid yang sudah evolusi dan Baller.", en: "Pizza Place Act 1 on Hard: 70 Gems and 160 gold per win. One player clears it in about 2:30 with two level 50 units, an evolved 67 Kid and Baller." },
        { nama: t("Kalau timmu sudah kuat", "Once your team is strong"), id: "Pilih stage Mastery atau raid yang memberi 110-125 Gems, karena kamu sekaligus mendapat makanan, essence, dan item evolusi. Hasilnya cuma lebih baik dari Pizza Place kalau satu putaran selesai dalam sekitar 4 menit.", en: "Pick a Mastery stage or raid that pays 110-125 Gems, because you also collect food, essence and evolution items. It only beats Pizza Place if a run takes about 4 minutes." },
        { nama: "Gold", id: "Jual unit Rare dan Epic hasil summon. Kata seorang pemain, satu Legendary laku 1,000 gold. Event Jupiter memberi 300 gold tiap menang.", en: "Sell the Rare and Epic units from your summons. One player says a Legendary sells for 1,000 gold. The Jupiter event pays 300 gold per win." },
        {
          nama: "Trait Shards",
          id: "Tidak ada tempat farm tanpa batas. Sumber yang disebut pemain:",
          en: "There is no unlimited farm. Sources named by players:",
          butir: {
            id: ["Achievement, quest, dan milestone level", "Meme Rift dan milestone event Jupiter", "Hourly, daily, dan weekly challenge", "Raid shop: 50 koin raid per shard, paling banyak 50 tiap restock", "Crafting dengan Possibility Fragments, yang juga memakai gold"],
            en: ["Achievements, quests and level milestones", "The Meme Rift and the Jupiter event milestones", "Hourly, daily and weekly challenges", "Raid shop: 50 raid coins per shard, up to 50 per restock", "Crafting with Possibility Fragments, which also costs gold"],
          },
        },
        { nama: "Time Chamber", id: "Memberi 9 Gems tiap 3 menit, atau sekitar 180 per jam. Itu jauh di bawah stage biasa, jadi pakai cuma saat kamu tidak bermain.", en: "Pays 9 Gems every 3 minutes, or about 180 per hour. That is far below normal stages, so use it only when you are not playing." },
        {
          nama: t("Hadiah Unit Index", "Unit Index rewards"),
          id: "Unit yang pernah kamu punya tetap dihitung, meski sudah dijual. Hadiahnya harus diambil sendiri lewat halaman Index atau mesin Wiki di dekat banner.",
          en: "Every unit you have owned counts, even if you sell it later. You must claim the rewards by hand, on the Index page or at the Wiki machine near the banner.",
          butir: {
            id: [
              "Isinya 32 unit: 7 Rare, 5 Epic, 7 Legendary, 9 Mythical, dan 4 Secret.",
              "Secret pertama memberi 15 Trait Shards dan 600 Gems. Yang kedua 30 dan 900, yang ketiga 45 dan 1,200.",
              "Semua 4 Secret lengkap: 90 Trait Shards dan 2,400 Gems, ditambah item lain.",
              "Game menulis bahwa hadiah index bisa di-reset saat update besar.",
            ],
            en: [
              "It holds 32 units: 7 Rare, 5 Epic, 7 Legendary, 9 Mythical and 4 Secret.",
              "Your first Secret pays 15 Trait Shards and 600 Gems. The second pays 30 and 900, the third 45 and 1,200.",
              "All 4 Secrets: 90 Trait Shards and 2,400 Gems, plus other items.",
              "The game notes that index rewards can reset with big updates.",
            ],
          },
          foto: [g("index-secret", "Hadiah Secret Milestones di Unit Index", "The Secret Milestones rewards in the Unit Index", true)],
        },
      ],
    },
    {
      judul: t("Raid Cursed Beach", "Cursed Beach raid"),
      ket: t("Tempat farm Raga. Act 3 punya 25 wave.", "Where you farm Raga. Act 3 has 25 waves."),
      baris: [
        {
          nama: t("Hadiah Act 3", "Act 3 rewards"),
          kelas: "raids",
          id: "Setiap menang memberi 125 Gems. Koin raid-nya 100-125 di Normal dan 200-250 di Hard. Peluang Raga juga dua kali lipat di Hard, dari 1% menjadi 2%, sedangkan pity-nya sama.",
          en: "Each win pays 125 Gems. You get 100-125 raid coins on Normal and 200-250 on Hard. The Raga chance also doubles on Hard, from 1% to 2%, while the pity stays the same.",
          foto: [g("map-cursed-beach", "Map pantai dari developer, September 2025. Tampilannya sekarang bisa berbeda", "The beach map, shown by the developers in September 2025. It may look different now", true)],
        },
        { nama: t("Stun ke seluruh map", "The map-wide stun"), kelas: "raids", id: "Sejak 27 Desember muncul skill check: tekan Space saat penandanya melewati bagian hijau. Kata beberapa pemain, semua unit baru terkena stun setelah 4 kali gagal. Stun-nya juga lebih pendek dari sebelumnya, jadi raid ini tetap bisa dijalankan dengan macro. Doom tidak menahan stun ini.", en: "Since 27 December a skill check pops up: press Space when the marker crosses the green part. Several players say all units are only stunned after 4 misses. The stun is also shorter than before, so you can still run this raid with a macro. Doom does not stop this stun.", foto: [g("cursed-beach-wide", "Map pantai dari atas, gambar developer dari September 2025", "The beach map from above, a developer picture from September 2025", true)] },
        {
          nama: t("Tim yang berhasil", "Teams that worked"),
          id: "Minimal dua unit damage yang sudah evolusi. Yang paling sering dipakai adalah 67 Kid dan Lazybones, ditambah Zapper atau Sorceress dan satu unit farm. Satu putaran Hard biasanya 5-8 menit.",
          en: "At least two evolved damage units. The most common pair is 67 Kid and Lazybones, plus Zapper or Sorceress and one farm unit. A Hard run usually takes 5-8 minutes.",
          foto: [g("raid-cursed-beach", "Unit dipasang di dekat belokan jalur Cursed Beach", "Units placed near a corner of the Cursed Beach path")],
        },
        { nama: "Raid shop", id: "Satu Trait Shard seharga 50 koin raid. Membeli 50 shard butuh 2,500 koin, atau sekitar 11 kemenangan Hard. Item evolusi Toju sekitar 1,500 koin, atau sekitar 7 kemenangan Hard. Tokonya diisi ulang tiap minggu, kata pemain.", en: "One Trait Shard costs 50 raid coins. Buying 50 shards takes 2,500 coins, or about 11 wins on Hard. The Toju evolution item is about 1,500 coins, or about 7 wins on Hard. Players say the shop restocks every week." },
        { nama: t("Belum membuka Act 3", "Act 3 still locked"), id: "Pemain bilang teman yang kamu undang tetap bisa mendapat drop meski belum membuka act itu. Yang memulai stage-nya harus sudah membukanya.", en: "Players say a friend you invite can still get drops without having unlocked the act. The person who starts the stage must have it unlocked." },
      ],
    },
    {
      judul: t("Event 2011 Jupiter Incident", "2011 Jupiter Incident event"),
      ket: t("Tempat farm CaseOh dan Burrito. Stage-nya punya 20 wave.", "Where you farm CaseOh and the Burrito. The stage has 20 waves."),
      baris: [
        { nama: t("Tipe damage", "Damage type"), id: "Musuhnya kebal 100% terhadap damage Physical. Bawa unit Magical atau True. Itaduro, Butcher, Ultra Knight, dan Speed hampir tidak berguna di sini.", en: "Enemies resist 100% of Physical damage. Bring Magical or True damage units. Itaduro, Butcher, Ultra Knight and Speed are close to useless here." },
        { nama: t("Empat jalur", "Four paths"), kelas: "raids", id: "Pasang satu unit kuat di tiap jalur. 67 Kid, Raga, Lazybones, Sorceress, dan CaseOh yang sudah evolusi disebut mampu menjaga satu jalur sendirian. Tidak semua jalur langsung aktif, jadi kamu punya waktu mengumpulkan yen. Boss datang dari jalur pertama, kata dua pemain.", en: "Put one strong unit on each path. Evolved 67 Kid, Raga, Lazybones, Sorceress and CaseOh are named as able to hold a path alone. The paths do not all open at once, so you have time to build up yen. Two players say the boss comes down the first path." },
        {
          nama: "The Ringing",
          id: "Sebagian musuh membawa lingkaran ungu. Unit yang terlalu lama di dalamnya dihapus dan tidak bisa dipasang lagi di pertandingan itu. Pasang unit agak jauh dari jalur, sebar, dan bunuh musuh itu secepatnya. Doom tidak menahannya.",
          en: "Some enemies carry a purple circle. A unit that stays inside it too long is deleted and cannot be placed again in that match. Place units further from the path, spread them out, and kill those enemies fast. Doom does not stop it.",
          foto: [g("ringing", "Pesan saat unit dihapus oleh Ringing", "The message you see when the Ringing deletes a unit", true)],
        },
        {
          nama: t("Hadiah", "Rewards"),
          id: "50 Gems dan 300 gold tiap menang, ditambah peluang Burrito dan CaseOh. Setiap pemain di grup mendapat drop-nya sendiri, kata seorang pemain.",
          en: "50 Gems and 300 gold per win, plus a chance at the Burrito and CaseOh. One player says everyone in a group gets their own drops.",
          foto: [g("jupiter-rewards", "Kemenangan yang beruntung: 50 Gems, 300 gold, dan 1 Burrito", "A lucky win: 50 Gems, 300 gold and 1 Burrito")],
        },
        { nama: t("Tugas sekali selesai", "One-time tasks"), kelas: "raids", id: "Layar event punya daftar tugas dengan hadiah besar, termasuk 10,000 Gems kalau semuanya selesai. Daftar lengkapnya ada di halaman raid.", en: "The event screen has a task list with big rewards, including 10,000 Gems for finishing all of them. The raid page has the full list." },
      ],
    },
    {
      judul: t("Meme Rift", "Meme Rift"),
      ket: t("Menara dengan map yang berganti tiap 10 lantai. Kalau kamu keluar, lantaimu tetap tersimpan.", "A tower whose map changes every 10 floors. If you leave, you keep your floor."),
      baris: [
        {
          nama: t("Lantai 1 sampai 50", "Floors 1 to 50"),
          kelas: "raids",
          id: "Bagian ini mudah dan hadiahnya paling padat, jadi selesaikan sejak awal. Sesudah lantai 50, hadiah cuma datang tiap 30 lantai.",
          en: "This part is easy and pays the most, so clear it early. After floor 50 a reward comes only every 30 floors.",
          foto: [g("rift-floors", "Hadiah lantai 50, 80, 110, 140, dan 170 di layar Meme Rift", "Rewards for floors 50, 80, 110, 140 and 170 on the Meme Rift screen")],
        },
        {
          nama: t("Musuh NUKE", "NUKE enemies"),
          id: "Muncul sekitar lantai 130. Ledakannya saat mati menghapus unit di dekatnya, kata pemain, dan memberi stun ke unit yang lebih jauh. Bawa unit farm supaya kamu punya yen untuk memasang ulang.",
          en: "They appear around floor 130. Players say the explosion on death removes units close by, and it stuns units further away. Bring a farm unit so you have the yen to rebuild.",
          foto: [g("nuke", "Keterangan atribut NUKE di dalam game", "The in-game description of the NUKE attribute")],
        },
        {
          nama: "Yellow Siphon",
          id: "Musuh dengan atribut ini pelan-pelan mengurangi range unit dalam area 20. Pemain memperlihatkan unit yang range-nya tinggal 2.5. Pasang unit jarak jauh di luar area itu.",
          en: "Enemies with this attribute slowly drain the range of units in an area of 20. Players showed units left with 2.5 range. Place long range units outside that area.",
          foto: [g("yellow-siphon", "Atribut Yellow Siphon: mengurangi range unit dalam area 20", "The Yellow Siphon attribute: it drains range from units in an area of 20")],
        },
        { nama: t("Lantai 160", "Floor 160"), id: "Banyak tim kuat berhenti di sini. Pada 27 Desember, peringkat 19 sampai 35 semuanya ada di lantai 160, kata seorang pemain.", en: "Many strong teams stop here. On 27 December, ranks 19 to 35 were all on floor 160, according to one player." },
        { nama: t("Auto play", "Auto play"), id: "Berhenti tiap 10 lantai karena map-nya berganti, jadi kamu tidak bisa membiarkannya semalaman.", en: "It stops every 10 floors because the map changes, so you cannot leave it running overnight." },
      ],
    },
    {
      judul: t("Turnamen", "Tournaments"),
      ket: t("Hadiahnya mengikuti peringkat akhir. Turnamen Solo diulang setiap Senin. Duo dan turnamen global punya hitungan waktunya sendiri di kartunya.", "Rewards depend on your final rank. The Solo tournament resets every Monday. Duo and the global tournaments have their own timers on their cards."),
      baris: [
        {
          nama: t("Turnamen Solo sejak 28 Desember", "The Solo tournament since 28 December"),
          kelas: "raids",
          id: "Map-nya sekarang Pizza Place Act 3, 20 menit, dan skornya total damage. Banyak pemain dengan tim kuat mentok di sekitar 300 juta, karena musuhnya langsung mati dan yang baru datang terlambat. Aturannya berganti tiap minggu, jadi baca kartunya sebelum menyusun tim. Kamu bisa mencoba berkali-kali.",
          en: "The map is now Pizza Place Act 3, with 20 minutes and total damage as the score. Many players with strong teams get stuck around 300 million, because enemies die at once and new ones arrive too slowly. The rules change every week, so read the card before you build a team. You can try as often as you like.",
          foto: [g("tourney-stats", "Satu percobaan: 296,486,401 damage dalam 20 menit", "One attempt: 296,486,401 damage in 20 minutes", true)],
        },
        {
          nama: t("Hadiah turnamen Solo", "Solo tournament rewards"),
          kelas: "raids",
          id: "Lima besar di bracket-mu mendapat unit Houselander, dan juaranya mendapat versi Shiny. Bracket adalah kelompok pemain yang bersaing denganmu, jadi kamu tidak harus mengalahkan semua orang.",
          en: "The top five of your bracket get the Houselander unit, and the winner gets the Shiny version. A bracket is the group of players you compete with, so you do not have to beat everyone.",
          foto: [g("tourney-rewards", "Hadiah turnamen Solo: Gems, Trait Shards, dan unit Houselander", "Solo tournament rewards: Gems, Trait Shards and the Houselander unit", true)],
        },
        { nama: t("Pesan \"You're too strong\"", "The \"You're too strong\" message"), id: "Pesan ini dibuat untuk pemain Early Access, yang baru boleh ikut turnamen global mulai 31 Desember. Kalau akunmu biasa, itu bug. Staf bilang perbaikannya ada di patch berikutnya.", en: "This message is meant for Early Access players, who can join the global tournaments from 31 December. On a normal account it is a bug. Staff said the fix comes in the next patch." },
      ],
    },
    {
      judul: t("Meme Token", "Meme Token"),
      ket: t("Token legendaris yang bisa jatuh di akhir pertandingan mana pun.", "A legendary token that can drop at the end of any match."),
      baris: [
        { nama: t("Peluang", "Odds"), id: "Kata pemain, peluangnya 1 dari 500,000 tiap menang, dan tidak ada pity. Token langsung masuk inventory, jadi tidak perlu dicari di map.", en: "Players put it at 1 in 500,000 per win, with no pity. The token goes straight to your inventory, so there is nothing to look for on the map." },
        { nama: t("Pilihan hadiah", "The reward choice"), id: "Kamu memilih 50,000 Gems dengan 5,000 Trait Shards, atau unit c00lkid. Pada 27 Desember masih tersisa 89 dari 100 c00lkid. Baca layarnya dulu: seorang pemain salah tekan dan tidak bisa menukarnya.", en: "You choose 50,000 Gems with 5,000 Trait Shards, or the c00lkid unit. On 27 December, 89 of the 100 c00lkid copies were left. Read the screen first: one player pressed the wrong option and could not swap it." },
      ],
    },
    {
      judul: t("Auto play dan Macro bawaan", "Built-in auto play and Macro"),
      ket: t("Fitur resmi di dalam game, bukan program luar.", "An official feature inside the game, not an outside program."),
      baris: [
        {
          nama: t("Merekam satu stage", "Recording a stage"),
          id: "Kata seorang pemain, rekaman memasang unit berdasarkan wave, bukan detik. Pemain lain lebih menyarankan rekaman daripada mode area.",
          en: "One player says a recording places units by wave, not by the second. Another recommends it over the area mode.",
          langkah: {
            id: ["Buka pengaturan di sebelah kiri tombol auto play.", "Gulir ke bawah dan pilih rekam macro.", "Menangkan pertandingannya. Nyalakan auto upgrade saat merekam, jangan upgrade manual.", "Tekan Replay, lalu tekan auto play sekali lagi."],
            en: ["Open the settings to the left of the auto play button.", "Scroll down and choose to record a macro.", "Win the match. Turn on auto upgrade while recording instead of upgrading by hand.", "Press Replay, then press auto play once more."],
          },
        },
        {
          nama: t("Routine: farm sambil ikut challenge", "Routine: farm and still do challenges"),
          id: "Di lobby, buka tab Routine di jendela Macro:",
          en: "In the lobby, open the Routine tab in the Macro window:",
          langkah: {
            id: ["Tambahkan tugas: mode, stage, act, kesulitan, dan jumlah putaran. Paling banyak 8 tugas.", "Atur \"When the queue ends\" ke Repeat.", "Atur \"Play new challenges first\" ke Hourly.", "Pastikan setiap map sudah punya rekaman atau area, lalu tekan Start."],
            en: ["Add a task: mode, stage, act, difficulty and number of runs. You can have up to 8 tasks.", "Set \"When the queue ends\" to Repeat.", "Set \"Play new challenges first\" to Hourly.", "Make sure every map has a recording or an area, then press Start."],
          },
          foto: [
            g("macro-routine", "Menambahkan Pizza Place Mastery ke antrean Routine. Nightmare di sini sama dengan Hard", "Adding Pizza Place Mastery to the Routine queue. Nightmare here is the same as Hard", true),
            g("macro-queue", "Antrean Routine dengan Repeat dan Hourly menyala", "The Routine queue with Repeat and Hourly switched on", true),
          ],
        },
        { nama: t("Macro berhenti di layar hadiah", "Macro stuck on the reward screen"), id: "Cek pengaturan \"When a match ends\". Kalau isinya Wait, ganti ke Retry.", en: "Check the \"When a match ends\" setting. If it says Wait, change it to Retry." },
        { nama: t("Terlempar ke AFK Chamber", "Sent to the AFK Chamber"), id: "Nyalakan opsi untuk menghindari kick 20 menit di pengaturan auto play. Beberapa pemain tetap terlempar ke AFK Chamber meski opsinya menyala, dan belum ada solusi pasti. Seorang pemain menyarankan memastikan Retry juga menyala.", en: "Switch on the option that avoids the 20 minute kick in the auto play settings. Some players still end up in the AFK Chamber with it on, and there is no sure fix yet. One player suggests checking that Retry is on as well." },
        { nama: t("Unit tidak di-upgrade", "Units do not get upgraded"), id: "Bug yang sering dilaporkan. Rekam ulang dengan auto upgrade menyala, lalu cek tombol auto upgrade tiap unit di tab Units.", en: "A bug many players report. Record the run again with auto upgrade on, then check the auto upgrade switch of each unit in the Units tab." },
      ],
    },
    {
      judul: t("Bug dan pertanyaan yang sering muncul", "Known bugs and common questions"),
      ket: t("Keadaan sampai 29 Desember.", "As of 29 December."),
      baris: [
        { nama: t("Kill Butcher tidak bertambah", "Butcher kills stopped counting"), kelas: "units", id: "Pada 29 Desember puluhan pemain melaporkan hitungan di minipass The Bay Butcher macet. Beberapa di antaranya melihat kill di profil mereka tetap naik. Tidak semua pemain terkena. Kami belum melihat pengumuman perbaikannya. Cek angkanya dulu sebelum kamu farm semalaman untuk unit ini.", en: "On 29 December dozens of players reported that the count on The Bay Butcher minipass was stuck. Some of them saw the kills on their profile still going up. Not everyone is affected. We have not seen a fix announced yet. Check the number before you farm overnight for this unit." },
        { nama: t("Gelar The King tidak masuk", "The King title does not arrive"), id: "Gelar ini untuk 100 wave di mode Infinite map Clash. Beberapa pemain sudah melewatinya, tapi gelarnya tidak didapat. Belum ada solusi yang mereka temukan.", en: "This title is for 100 waves in Infinite mode on the Clash map. Several players passed that but never got the title. They have not found a solution yet.", foto: [g("infinite-clash", "Mode Infinite di map Clash, dengan rekor 104 wave", "Infinite mode on the Clash map, with a best run of 104 waves", true)] },
        { nama: t("Quest VIP hilang sesudah diambil", "VIP quests disappear after claiming"), id: "Quest VIP hilang sesudah semua hadiahnya diambil. Beberapa pemain bilang quest itu kembali tiap minggu. Pada 29 Desember, layar Quests menunjukkan reset sekitar 31 Desember pukul 00:00 UTC, jadi cek lagi sesudah itu. Kami belum melihat bukti bahwa quest-nya benar-benar kembali.", en: "The VIP quests disappear once you have claimed all their rewards. Several players say they come back every week. On 29 December the Quests screen showed a reset at about 31 December, 00:00 UTC, so check again after that. We have not seen proof yet that they do come back." },
        { nama: t("Nuke 67 Kid tertulis \"queued\"", "67 Kid's nuke says \"queued\""), id: "Banyak pemain melaporkan nuke-nya tidak keluar. Ada yang menyebutnya bug, ada yang bilang ia cuma menunggu serangannya selesai. Kalau tetap macet, jual lalu pasang ulang unitnya.", en: "Many players report that the nuke never fires. Some call it a bug, others say it only waits for the current attack to end. If it stays stuck, sell the unit and place it again." },
        { nama: t("Hard dan Nightmare", "Hard and Nightmare"), id: "Keduanya sama. Layar Story menulis Normal dan Hard, sedangkan Macro dan beberapa quest menulis Easy dan Nightmare.", en: "They are the same. The Story screen says Normal and Hard, while the Macro window and some quests say Easy and Nightmare." },
        {
          nama: t("Nama unit di chat", "Unit names in chat"),
          id: "Pemain sering memakai nama aslinya:",
          en: "Players often use the original names:",
          butir: {
            id: ["Sans adalah Lazybones, dan mahoraga atau maho adalah Raga.", "Toji adalah Toju, gojo adalah Gowjo, dan hakari adalah Hakuro.", "E-wiz adalah Zapper, witch adalah Sorceress, dan mega knight adalah Ultra Knight.", "Dexter adalah Butcher, dan MJ adalah Pop King.", "Homelander adalah Houselander, dan omniman adalah Conqueror."],
            en: ["Sans is Lazybones, and mahoraga or maho is Raga.", "Toji is Toju, gojo is Gowjo and hakari is Hakuro.", "E-wiz is Zapper, witch is Sorceress and mega knight is Ultra Knight.", "Dexter is Butcher, and MJ is Pop King.", "Homelander is Houselander, and omniman is Conqueror."],
          },
        },
        { nama: t("Trading", "Trading"), id: "Belum ada. Unit dobel juga tidak bisa digabung, jadi jual saja.", en: "Not in the game. Duplicate units cannot be merged either, so just sell them." },
        { nama: t("Kecepatan 2x", "2x speed"), id: "Developer menulis bahwa fitur ini tidak akan ditambahkan, karena menurutnya permainannya sudah cukup cepat.", en: "A developer wrote that it will not be added, because the game is already fast enough in their view." },
        { nama: t("Update berikutnya", "Next update"), id: "UPDATE 0.5 dijadwalkan di event Roblox gamenya pada 7 Januari pukul 22:30 UTC, atau Jumat pagi WIB. Isinya belum diumumkan, cuma ada kalimat \"Perfectly Balanced...\". Tanggalnya masih bisa bergeser.", en: "UPDATE 0.5 is scheduled in the game's Roblox event for 7 January at 22:30 UTC. Its contents are not announced yet, there is only the line \"Perfectly Balanced...\". The date can still move." },
      ],
    },
  ],
  lain: [
    {
      id: ["Kenapa unitku cuma bisa dipasang satu?", "Angka di sebelah ikon tengkorak pada kartu unit adalah batas pemasangannya. Raga, CaseOh, 67 Kid, dan Lazybones cuma bisa dipasang satu. Trait Meme God dan Emperor juga menurunkan batas unit lain menjadi satu."],
      en: ["Why can I only place one of my unit?", "The number next to the skull icon on a unit card is its placement limit. Raga, CaseOh, 67 Kid and Lazybones can only be placed once. The Meme God and Emperor traits also lower the limit of other units to one."],
    },
    {
      id: ["Bagaimana cara naik level battle pass?", "Kata pemain, battle pass cuma naik lewat quest harian dan mingguan, meski layarnya menulis bahwa mengalahkan musuh juga memberi EXP. Jadi ambil quest dulu sebelum mulai farm."],
      en: ["How do I level up the battle pass?", "Players say the battle pass only levels through daily and weekly quests, although its screen says that defeating enemies gives EXP too. So pick up your quests before you start farming."],
    },
    {
      soal: "kode",
      id: ["Di mana memasukkan kode Meme Defense?", "Buka menu Wiki di bagian atas layar saat kamu di lobby. Pemain juga menyebut ikon tiket hijau di kiri atas."],
      en: ["Where do I enter Meme Defense codes?", "Open the Wiki menu at the top of the screen while you are in the lobby. Players also mention a green ticket icon at the top left."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/memedefense",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Meme Defense"],
    en: ["Summarised from the announcements on the", "official Meme Defense Discord"],
  },
  update,
};
