// Catatan KodeGG untuk SUPES (Roblox, grup bird game okey 32497330). Bahan: #updates, #announcements, dan #sub-announcements Discord
// resminya (4 sampai 21 Des 2026, diekspor pemilik situs 22 Des 2026; kodenya di worker/src/pengumuman-manual.mjs), serta deskripsi,
// badge, dan event resminya di Roblox (API publik, 22 Des 2026). Ditambah catatan update 24 Des 2026 (#updates) serta jumlah kunjungan,
// badge Prestige, dan event Roblox yang dibaca 25 Des 2026, lalu patch susulan 24 Des 23.52 UTC (#updates) dan 25 Des (diteruskan pemilik
// situs sekitar 03.03 UTC), patch 25 Des 04.50, 15.51, serta susulannya 16.33 UTC, dan patch 26 Des 03.53 UTC (#updates).
// Patch 26 Des 06.48 dan 27 Des 06.49 UTC, serta jawaban pemain di #questions, dari ekspor pemilik situs 27 Des 2026. Bomb Site juga ditulis "bombsight", Storm juga "stormfront".
// Anti-team dan Howitzer: #updates, 27 Des 2026 16.45 dan 18.00 UTC. Bomb Site membawa pemain lain: #sub-announcements, 28 Des 2026 03.54 UTC. Membawa anggota crew, serta Spider yang berayun ke pemain terbang dan menghentikan kereta: #sub-announcements, 28 Des 08.29 sampai 09.17 UTC.
//
// Balance-nya berubah hampir tiap hari, jadi hanya angka TERAKHIR yang dipakai, dan yang sudah ditarik lagi ditinggalkan (resep Serum V
// 10 Des, syarat pity 15 serum yang dinaikkan beberapa jam kemudian, perlindungan level 15 dan 20 sebelum menjadi 8).
// Homelander = "the patriot" di catatan 12, 14, 24, dan 26 Des serta di badge; Soldier Boy = "soldier man" di catatan 15 Des. Disimpulkan dari
// kemampuan yang sama (laser, terbang; perisai). Patch 25 Des memakai kedua nama Homelander untuk satu bug yang sama.
// Sengaja TIDAK ditulis: harga Robux, nama staf, lowongan, urusan internal server. Tak ada yang diuji di dalam game.
// Trello resminya (file ekspor dari pemilik situs, 27 Des 2026; terakhir diubah 25 Des 01.09 UTC) dipakai untuk peluang, prestige, tombol, dan
// hadiah kode; halaman per topiknya di supes-power.mjs, supes-serum.mjs, supes-cyberware.mjs, supes-anti-supe.mjs, supes-misi.mjs, supes-uang.mjs, dan supes-peta.mjs.
import { antiSupe } from "./supes-anti-supe.mjs";
import { cyberware } from "./supes-cyberware.mjs";
import { ikon } from "./supes-gambar.mjs";
import { misi } from "./supes-misi.mjs";
import { peta } from "./supes-peta.mjs";
import { power } from "./supes-power.mjs";
import { serum } from "./supes-serum.mjs";
import { uang } from "./supes-uang.mjs";

const t = (id, en) => ({ id, en });
const gbr = (nama, id, en) => ({ src: `/assets/catatan/supes/${nama}.webp`, lebar: 768, tinggi: 432, id, en });

const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian, soal: "kelas",
  kelas: { slug, nama, gambar: `/assets/catatan/supes/kartu-${slug}.webp`, ...kelas, utama: { src: `/assets/catatan/supes/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Power, Serum V & Cybernetics", "Powers, Serum V & Cybernetics"),
    update: t(
      "Semua update SUPES: Bomb Site dan Storm, prestige, event Natal, Pro Server, cybernetics, Spider, Telekinesis, dan kode yang dirilis bersamanya.",
      "Every SUPES update: Bomb Site and Storm, prestige, the Christmas event, Pro Servers, cybernetics, Spider, Telekinesis, and the codes released with them.",
    ),
    panduan: t(
      "Semua power di SUPES, cara mendapat Serum V dan V-1, cybernetics untuk non-supe, serta cara melindungi barangmu.",
      "Every power in SUPES, how to get Serum V and V-1, cybernetics for non-supes, and how to protect your loot.",
    ),
  },
  gambarMilik: "bird game okey",
  gambarAsal: t("dari halaman resminya di Roblox", "comes from its official Roblox page"),
  diperbarui: "2027-01-01T04:20:00Z",
  revisi: [
    { waktu: "2026-12-28T16:39:00Z", di: ["powers"], id: "Ditambah: semua power terbang bisa membawa anggota crew, dan Spider bisa berayun ke pemain yang terbang atau menghentikan kereta di level maksimal.", en: "Added: every flying power can carry crewmates, and Spider can swing onto flying players or stop trains at max level." },
    { waktu: "2026-12-28T16:39:00Z", di: ["missions"], id: "Ditambah: Spider level maksimal bisa menghentikan kereta Vigil Express.", en: "Added: a max level Spider can stop the Vigil Express train." },
  ],
  ringkas: t(
    "SUPES adalah game pertarungan open world di Roblox dari grup bird game okey. Kamu mulai sebagai penjahat biasa, membeli senjata dan mobil, merampok bank bersama crew, lalu melawan para supe atau menjadi salah satunya lewat Serum V. Mati berarti kehilangan sebagian besar barang yang tidak diasuransikan. Rilis 4 Desember 2026, gamenya sudah dikunjungi lebih dari 3 juta kali.",
    "SUPES is an open world fighting game on Roblox by the group bird game okey. You start as an ordinary criminal, buy guns and cars, rob banks with your crew, and then fight the supes or become one with Serum V. Dying costs you most of the loot you have not insured. Released on 4 December 2026, it has already passed 3 million visits.",
  ),
  mendatang: [
    {
      sampai: "2027-01-04T08:00:00Z",
      id: ["Update berikutnya kemungkinan 2 atau 3 Januari", "Halaman event resminya di Roblox memasang 2 Januari pukul 23.05 WIB, tapi developer menulis update-nya seharusnya keluar Sabtu atau Minggu dan akan memberi kabar lagi. Isinya bukan cuma satu power baru. Ada juga sesuatu yang pada dasarnya mirip power."],
      en: ["The next update is expected on 2 or 3 January", "The official Roblox event page lists 2 January at 16:05 UTC, but the developer wrote that it should be out on Saturday or Sunday and will confirm later. It is more than one new power. It also brings something that is basically like a power."],
    },
    {
      sampai: "2027-01-10T00:00:00Z",
      id: ["Event Natal dan map musim dingin segera berakhir", "Keduanya selesai beberapa hari sesudah update berikutnya. Ambil dulu barang Natal yang kamu perlukan. Tanggal pastinya belum disebut."],
      en: ["The Christmas event and winter map end soon", "Both end a few days after the next update. Get the Christmas items you need before then. There is no exact date yet."],
    },
    {
      sampai: "2027-02-01T00:00:00Z",
      id: ["Supe Pass berjalan sampai akhir Januari", "Jalur gratisnya memberi Serum V case, salah satunya di tier 5."],
      en: ["The Supe Pass runs until the end of January", "Its free track includes a Serum V case at tier 5."],
    },
  ],
  ejaan: [
    { kode: "1KINTHEHOOD", id: "angka 1, huruf K, lalu INTHEHOOD, tanpa spasi", en: "the number 1, the letter K, then INTHEHOOD, no spaces" },
    { kode: "THXFOR1KLIKES", id: "THXFOR, angka 1, lalu KLIKES", en: "THXFOR, the number 1, then KLIKES" },
  ],
  ditolak: t(
    "Developer pernah menulis bahwa kode 400LIKES berlaku seminggu, jadi lima kode sampai 15 Desember kami tandai mungkin habis. BOMBSITE sudah kami arsipkan, karena sejak 25 Desember beberapa pemain di Discord resminya melapor kode itu expired. SPIDER beredar di situs lain, tapi tidak pernah ditulis di Discord resminya.",
    "The developer once wrote that the 400LIKES code lasts a week, so we mark the five codes up to 15 December as possibly expired. We archived BOMBSITE because several players on the official Discord have reported it as expired since 25 December. SPIDER is listed on another site but was never posted on the official Discord.",
  ),
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman bergambar yang lebih rinci: tombol tiap power, peluang serum dan prestige, semua implan, cara melawan supe tanpa power, bayaran semua misi, cara naik level, dan peta kotanya.", "Illustrated pages with more detail: the buttons of every power, serum odds and prestige, every implant, how to fight supes without a power, the pay of every mission, how to level up, and the city map."),
  },
  tabel: [
    {
      judul: t("Semua power dan peluangnya", "Every power and its odds"),
      ket: t("Peluang dari Serum V saat kamu belum punya power, sejak update 24 Desember.", "Serum V odds when you have no power yet, since the 24 December update."),
      ikon,
      kolom: { id: ["Power", "Peluang dan ciri khas"], en: ["Power", "Odds and what it is known for"] },
      data: {
        id: [
          ["The Patriot", "1.2%, legendary. Homelander: terbang dan laser mata"],
          ["Bomb Site", "1.6%, legendary. Terbang seperti rudal lalu meledak"],
          ["Soldier Man", "2%, legendary. Soldier Boy: perisai dan radiasi"],
          ["Telekinesis", "5%, epic. Mengangkat mobil, gedung, dan pemain"],
          ["Storm", "5%, epic. Terbang dan menembakkan petir"],
          ["Spider", "12%, rare. Berayun dan menembakkan jaring"],
          ["The Train", "25%. A-Train: lari super cepat"],
          ["Transparent", "20.7%, common. Menghilang lalu menyerang dari belakang"],
          ["Jumper", "27.5%, common. Teleport, juga untuk kabur saat kena stun"],
        ],
        en: [
          ["The Patriot", "1.2%, legendary. Homelander: flight and laser eyes"],
          ["Bomb Site", "1.6%, legendary. Flies like a missile, then explodes"],
          ["Soldier Man", "2%, legendary. Soldier Boy: a shield and radiation"],
          ["Telekinesis", "5%, epic. Lifts cars, buildings and players"],
          ["Storm", "5%, epic. Flies and fires lightning"],
          ["Spider", "12%, rare. Swings and shoots webs"],
          ["The Train", "25%. A-Train: super-fast running"],
          ["Transparent", "20.7%, common. Turns invisible and strikes from behind"],
          ["Jumper", "27.5%, common. Teleports, also to escape stuns"],
        ],
      },
    },
  ],
  angka: [
    halaman("powers", "Powers", power, {
      judul: t("Panduan Semua Power SUPES", "SUPES Powers Guide"),
      topik: t("Tombol, Overboost & Mastery", "Controls, Overboost & Mastery"),
      kartu: t("Tombol, overboost, dan mastery sembilan power", "Buttons, overboost and mastery of all nine powers"),
      ringkas: t("Tombol dan cooldown tiap power SUPES, yang berubah di level 5, dan cara melawan The Patriot.", "Buttons and cooldowns of every SUPES power, what changes at level 5, and how to bring down The Patriot."),
      utama: { id: "Gambar resmi SUPES: pemain menembakkan laser ke arah mobil polisi", en: "Official SUPES artwork: a player firing lasers at police cars" },
      fakta: [[t("Power", "Powers"), t("9", "9")], [t("Legendary", "Legendary"), t("3", "3")], [t("Overboost", "Overboost"), t("Level 5", "Level 5")]],
    }),
    halaman("serum-prestige", "Serum V & Prestige", serum, {
      judul: t("Panduan Serum V & Prestige SUPES", "SUPES Serum V & Prestige Guide"),
      topik: t("Peluang, Resep & Affinity", "Odds, Recipes & Affinity"),
      kartu: t("Peluang, resep, level 5, dan affinity", "Odds, recipes, level 5 and affinity"),
      ringkas: t("Peluang Serum V dan V-1, resepnya, cara aman ke level 5, syarat prestige, dan cara kerja affinity.", "Serum V and V-1 odds, recipes, the safe way to level 5, prestige requirements and how affinity works."),
      utama: { id: "Gambar resmi SUPES: supe berlari dengan jejak listrik biru", en: "Official SUPES artwork: a supe running with a blue electric trail" },
      fakta: [[t("Legendary", "Legendary"), t("4.8%", "4.8%")], [t("Pity", "Pity"), t("50 roll", "50 rolls")], [t("Prestige I", "Prestige I"), t("Level 70", "Level 70")]],
    }),
    halaman("cyberware", "Cyberware", cyberware, {
      judul: t("Panduan Cyberware SUPES", "SUPES Cyberware Guide"),
      topik: t("Semua Implan, Bahan & Harga", "Every Implant, Material & Price"),
      kartu: t("Sembilan implan, bahannya, dan cara memperbaikinya", "Nine implants, their materials and how to repair them"),
      ringkas: t("Efek, bahan, dan harga sembilan implan SUPES, cara mengisi power cell, dan titik lemahnya.", "What all nine SUPES implants do, their materials and prices, how to charge power cells, and their weak spots."),
      utama: { id: "Gambar resmi SUPES: perampok bertopeng membawa tabung V-1 dari kereta lapis baja, dikejar helikopter polisi", en: "Official SUPES artwork: a masked robber carrying a V-1 canister off an armoured train, chased by a police helicopter" },
      fakta: [[t("Implan", "Implants"), t("9", "9")], [t("Slot", "Slots"), t("6", "6")], [t("Tingkat", "Marks"), t("Mk I sampai V", "Mk I to V")]],
    }),
    halaman("anti-supe", "Supe Slayer", antiSupe, {
      judul: t("Panduan Supe Slayer & Rare Dealer SUPES", "SUPES Supe Slayer & Rare Dealer Guide"),
      topik: t("Pedang & Peluru", "Sword & Rounds"),
      kartu: t("Pedang, peluru anti-supe, dan harga Rare Dealer", "The sword, anti-supe rounds and Rare Dealer prices"),
      ringkas: t("Cara mendapat pedang Supe Slayer, beda tiap peluru khusus, lokasi Rare Dealer, dan harga barangnya.", "How to get the Supe Slayer sword, how the special rounds differ, where the Rare Dealer is, and his prices."),
      utama: { id: "Gambar resmi SUPES: tiga perampok bersenjata di ruang brankas, dengan supe bermata merah di belakang mereka", en: "Official SUPES artwork: three armed robbers in a bank vault with a red-eyed supe behind them" },
      fakta: [[t("Rare Dealer", "Rare Dealer"), t("Tiap 30 menit", "Every 30 minutes")], [t("Lokasi", "Places"), t("4", "4")], [t("Peluru khusus", "Special rounds"), t("5 jenis", "5 kinds")]],
    }),
    halaman("missions", "Missions", misi, {
      judul: t("Panduan Misi & Heist SUPES", "SUPES Missions & Heists Guide"),
      topik: t("Bayaran, XP & Drop", "Pay, XP & Drops"),
      kartu: t("Bayaran dan drop semua misi dan heist", "Pay and drops of every mission and heist"),
      ringkas: t("Cash, XP, Gems, dan drop semua misi SUPES, alat untuk tiap heist, dan bayaran world event.", "Cash, XP, Gems and drops of every SUPES mission, what to bring to each heist, and world event pay."),
      utama: { id: "Gambar resmi SUPES: perampok melayang di atas jalan penuh mobil polisi", en: "Official SUPES artwork: a robber high above a street full of police cars" },
      fakta: [[t("Heist terbuka", "Heists open"), t("Level 10", "Level 10")], [t("Heist terbesar", "Top heist"), t("$37,500", "$37,500")], [t("Pro Server", "Pro Server"), t("Level 15", "Level 15")]],
    }),
    halaman("money-leveling", "Money & Level", uang, {
      judul: t("Panduan Uang & Level SUPES", "SUPES Money & Leveling Guide"),
      topik: t("XP, Gems & Upgrade", "XP, Gems & Upgrades"),
      kartu: t("XP terbesar, payday, Gems gratis, dan upgrade", "Most XP, payday, free Gems and upgrades"),
      ringkas: t("Misi dengan XP terbesar, payday, tempat menjual loot, Gems tanpa Robux, dan cara menjaga barangmu.", "The missions with the most XP, payday, where to sell loot, Gems without Robux, and how to keep your gear."),
      utama: { id: "Gambar resmi SUPES: supe berperisai mengangkat mobil merah di atas kepalanya", en: "Official SUPES artwork: a supe with a shield lifting a red car above his head" },
      fakta: [[t("XP misi terbesar", "Most mission XP"), t("6,000", "6,000")], [t("Upgrade", "Upgrades"), t("14", "14")], [t("ATM", "ATMs"), t("24", "24")]],
    }),
    halaman("map", "Map & City", peta, {
      judul: t("Peta & Kota SUPES", "SUPES Map & City Guide"),
      topik: t("Tempat, Rumah & Polisi", "Places, Homes & Police"),
      kartu: t("Letak toko, harga rumah, dan pangkat polisi", "Shop locations, home prices and police ranks"),
      ringkas: t("Letak bank, Garage, Scrapyard, dan Ironworks di map SUPES, harga rumah, gudang crew, dan pangkat polisi.", "Where the bank, Garage, Scrapyard and Ironworks are on the SUPES map, plus home prices, warehouses and police ranks."),
      utama: { id: "Map SUPES: Downtown, Harbor, dan East End dengan ikon tokonya", en: "The SUPES map: Downtown, Harbor and East End with their shop icons" },
      fakta: [[t("Gun store", "Gun stores"), t("5", "5")], [t("Rumah termurah", "Cheapest home"), t("$15,000", "$15,000")], [t("Jadi polisi", "Join the police"), t("Level 5", "Level 5")]],
    }),
    {
      judul: t("Serum V, V-1, dan Rokakaka", "Serum V, V-1 and Rokakaka"),
      ket: t("Dari catatan update resmi. Peluang yang tidak ditulis developer tidak kami tebak.", "From the official update notes. We do not guess odds the developer never published."),
      baris: [
        { nama: "Serum V", kelas: "serum-prestige", id: "Memberi power acak. Dosis berikutnya menaikkan level power-mu, sampai level 5.", en: "Gives a random power. Further doses raise your power level, up to level 5." },
        { nama: "V-1", id: "Langsung menaikkan power ke level maksimal dan jauh lebih langka. Sejak 24 Desember peluang power-nya 30% Homelander (the Patriot), 40% Soldier Boy, dan 30% Bomb Site.", en: "Takes any power straight to max level and is far rarer. Since 24 December its odds are 30% Homelander (the Patriot), 40% Soldier Boy and 30% Bomb Site." },
        { nama: "Temp V", id: "Power sementara. Didapat dari hadiah login hari ke-3 dan beberapa dealer.", en: "A temporary power. It comes from the day 3 login reward and some dealers." },
        { nama: "Pity", kelas: "serum-prestige", id: "Setelah 50 roll power tanpa legendary, Serum V menjamin satu. Hitunganmu terlihat di layar peluang Serum V.", en: "After 50 power rolls without a legendary, Serum V guarantees one. Your count shows on the Serum V odds screen." },
        { nama: t("Rokakaka", "Rokakaka"), id: "Buah untuk mereset power supaya bisa diundi lagi. Ada di peti langka, oil rig, airdrop, dan kadang di dealer. Maksimal bawa 10.", en: "A fruit that resets your power so you can roll again. Found in rare chests, on the oil rig, in airdrops and sometimes at dealers. You can carry up to 10." },
        { nama: t("Batas bawa", "Carry limit"), id: "3 Serum V di inventory dan 3 lagi di vault. Gamepass menambah masing-masing 1.", en: "3 Serum V in your inventory and 3 more in your vault. A gamepass adds 1 to each." },
        { nama: "Overdose", id: "Di level 4, Serum V punya peluang 50% untuk membunuhmu. V-1 aman. Kalau power sudah level maksimal, gamenya tidak mengizinkanmu memakai Serum V.", en: "At level 4 a Serum V has a 50% chance to kill you. V-1 is safe. Once your power is at max level, the game no longer lets you use Serum V." },
      ],
    },
    {
      judul: t("Cara mendapat Serum V", "Ways to get Serum V"),
      ket: t("Dari catatan update resmi, 6 sampai 14 Desember.", "From the official update notes, 6 to 14 December."),
      baris: [
        { nama: t("Pesawat Serum V", "Serum V plane"), id: "Tembak jatuh pesawatnya. Satu case berisi 3 dosis.", en: "Shoot the plane down. One case holds 3 doses." },
        { nama: "Fight a Supe", kelas: "missions", id: "Misi mulai level 15 untuk mengumpulkan bahan Serum V.", en: "A mission from level 15 that pays Serum V materials." },
        { nama: "Lab Raid", kelas: "missions", id: "Tidak lagi gagal kalau kamu mati. Sampelnya jatuh di tempat kamu mati.", en: "It no longer fails when you die. The samples drop where you fell." },
        { nama: "Crafting", kelas: "map", id: "Bahannya dari misi, loot, dan pesawat.", en: "Materials come from missions, loot and planes." },
        { nama: t("Login harian", "Daily login"), kelas: "money-leveling", id: "Hari ke-3 memberi Temp V, hari ke-7 memberi Serum V case.", en: "Day 3 gives Temp V and day 7 gives a Serum V case." },
        { nama: "Supe Pass", id: "Tier 5 jalur gratis berisi Serum V case.", en: "Tier 5 of the free track is a Serum V case." },
        { nama: "V incubator", id: "Dibuat di rare dealer untuk mencoba mengembalikan power yang hilang. Makin murni, makin besar peluangnya.", en: "Crafted at the rare dealer to try to win back a lost power. The purer it is, the better the chance." },
      ],
    },
    {
      judul: t("Prestige dan genetics lab", "Prestige and the genetics lab"),
      ket: t("Hadir 24 Desember. Syaratnya dari Trello resmi.", "Added on 24 December. The requirements come from the official Trello."),
      baris: [
        { nama: "Prestige", kelas: "serum-prestige", id: "Temui Dezer di Downtown, dekat bank, dengan $200,000. Prestige I butuh level 70. Kamu kembali ke level 0, tapi uang, senjata, mobil, dan unlock-mu tetap ada.", en: "Find Dezer Downtown, near the bank, with $200,000. Prestige I needs level 70. You go back to level 0, but keep your cash, guns, cars and unlocks." },
        { nama: "Affinity", kelas: "serum-prestige", id: "Prestige memberi affinity roll, yang menaikkan peluang satu legendary, satu epic, dan satu common.", en: "Prestige gives affinity rolls, which raise the odds of one legendary, one epic and one common." },
        { nama: "Genetics lab", kelas: "serum-prestige", id: "Ada di selokan, di dalam Shrine's Palace. Di sini kamu memakai affinity roll dan membuka lab ability.", en: "It is in the sewers, inside Shrine's Palace. This is where you use affinity rolls and unlock lab abilities." },
        { nama: "Lab ability", kelas: "powers", id: "Sudah ada tiga: Upheaval untuk Telekinesis, Uproot untuk The Patriot, dan Super jump untuk Soldier Man. Semuanya butuh prestige 1 dan mastery rank 4.", en: "Three so far: Upheaval for Telekinesis, Uproot for The Patriot and Super jump for Soldier Man. All need prestige 1 and mastery rank 4." },
      ],
    },
    {
      judul: t("Power level dan kematian", "Power levels and dying"),
      ket: t("Aturan sejak 15 Desember, dengan perubahan 19 dan 24 Desember.", "Rules since 15 December, with the changes of 19 and 24 December."),
      baris: [
        { nama: "Common", id: "Turun 1 level setelah 3 kali mati.", en: "Loses 1 level after 3 deaths." },
        { nama: t("Rare dan epic", "Rare and epic"), id: "Turun 1 level setelah 2 kali mati.", en: "Loses 1 level after 2 deaths." },
        { nama: t("Level 5 boosted", "Boosted level 5"), id: "Turun 1 level setiap kali mati.", en: "Loses 1 level on every death." },
        { nama: "NPC", id: "Mati karena NPC di server biasa tidak menurunkan level power.", en: "Dying to NPCs on standard servers does not cost power levels." },
        { nama: t("Mati berturut-turut", "Dying twice in a row"), id: "Setelah dibunuh pemain, ada jeda aman 3 menit. Terbunuh lagi di waktu itu tidak menghilangkan gear atau power recovery-mu.", en: "After a player kills you there is a 3-minute grace. Getting killed again in that time does not cost your gear or power recovery." },
        { nama: "Power mastery", id: "Tetap tersimpan walau power-mu hilang, dan memberi buff kecil tiap naik.", en: "Stays with you even if you lose the power, and gives small buffs as it grows." },
      ],
    },
    {
      judul: t("Cybernetics", "Cybernetics"),
      ket: t("Hadir 19 Desember untuk pemain tanpa power, lalu ditambah dan diperkuat 24 dan 25 Desember. Tiga di antaranya dilemahkan 26 Desember.", "Added on 19 December for players without a power, then expanded and buffed on 24 and 25 December. Three of them were nerfed on 26 December."),
      baris: [
        { nama: t("Tempatnya", "Where"), kelas: "cyberware", id: "Lab di dalam sewers. Kamu bisa memasang penanda arah ke sana dari map. Penjaganya membiarkan supe masuk selama tidak memulai perkelahian.", en: "The lab inside the sewers. You can set a waypoint to it from the map. Its security lets supes in unless they start fighting." },
        { nama: t("Bahan", "Materials"), kelas: "cyberware", id: "Isi ulang dead power cell di power box, yang sekarang juga ada di dalam lab. Bagiannya dari loot, toko, dan misi.", en: "Charge dead power cells at power boxes, and the lab now has one inside. Parts come from loot, shops and missions." },
        { nama: t("Pilihan", "Options"), kelas: "cyberware", id: "Arm cannon, supe jammer, shield generator, reinforced heart, heart pump, leg braces, sandevistan, dan gorilla arms. Ada juga speedster heart, yang ditulis developer \"for the train\".", en: "Arm cannon, supe jammer, shield generator, reinforced heart, heart pump, leg braces, sandevistan and gorilla arms. There is also a speedster heart, which the developer lists as \"for the train\"." },
        { nama: "Sandevistan", id: "Punya slow-mo bullets dan replay, tapi pemakaiannya dibatasi strain. Replay-nya bisa dimatikan di Settings. Sejak 26 Desember jeda antar burst lebih lama, supe tidak terlalu diperlambat, dan lebih cepat overheat.", en: "Has slow-mo bullets and a replay, but strain limits its use. You can turn the replays off in Settings. Since 26 December the wait between bursts is longer, supes are slowed less, and it overheats faster." },
        { nama: "Gorilla arms", id: "Bisa membuka paksa pintu di semua mark dan mengangkat mobil di mk 3. Juga membantumu lepas dari neck grab Homelander dan, sejak 26 Desember, grab Bomb Site.", en: "Can rip open doors at every mark and lift cars at mk 3. They also help you break out of Homelander's neck grab and, since 26 December, Bomb Site's grab." },
        { nama: "Leg braces", id: "Charged super jump terbuka sejak mk 1.", en: "The charged super jump unlocks at mk 1." },
        { nama: "Heart pump", id: "Menambah HP maksimal dan mempercepat regen. Sejak 25 Desember jantung dan implan lain juga memberi lebih banyak HP dan ketahanan damage.", en: "Adds max HP and speeds up regen. Since 25 December your heart and other implants also give more HP and damage resistance." },
        { nama: "Shield generator", id: "Menahan peluru dengan setengah kekuatan menurut catatan awalnya. Diperkuat 25 Desember, lalu dilemahkan 26 Desember: lebih cepat pecah, pulih lebih lambat, dan regen butuh waktu lebih lama.", en: "Blocks bullets at half strength according to the earlier notes. Buffed on 25 December, then nerfed on 26 December: it breaks faster, heals slower and takes longer to regen." },
        { nama: "Supe jammer", id: "Mematikan power supe untuk sementara. Sejak 26 Desember lock-on dan cooldown-nya lebih lama, power mati lebih singkat, dan orang yang berada di tanah tidak bisa dikunci.", en: "Turns a supe's powers off for a while. Since 26 December its lock-on and cooldown are longer, powers are off for less time, and it cannot lock onto people on the ground." },
        { nama: t("Kelemahan", "Weakness"), id: "Sejak 25 Desember cybernetics lemah saat kamu berenang di air. Damage-nya baru masuk setelah lebih dari 30 detik di air, dan jumlahnya sudah jauh dikurangi di hari yang sama. Sejak 27 Desember EMP juga mematikan implan untuk sementara.", en: "Since 25 December, cybernetics are weak to swimming in water. The damage only starts after more than 30 seconds in the water, and it was cut a lot the same day. Since 27 December, EMPs also turn your implants off for a while." },
        { nama: t("Mod arm cannon", "Arm cannon mods"), kelas: "cyberware", id: "Immunity breaker memberi damage penuh ke supe, dan seeker pod menembakkan misil yang mengunci target.", en: "Immunity breaker deals full damage to supes, and seeker pod fires a missile that locks on." },
        { nama: t("Kalau rusak", "When it breaks"), id: "Implan yang mencapai 0% tidak hancur saat kamu mati. Ia mati sampai diperbaiki di Sarah. Sejak 24 Desember perbaikannya lebih murah dan implan jauh lebih awet saat kamu mati.", en: "An implant at 0% is not destroyed when you die. It stays offline until you repair it at Sarah's. Since 24 December repairs are cheaper and dying wears implants down much less." },
      ],
    },
    {
      judul: t("Melindungi barangmu", "Protecting your loot"),
      ket: t("Mati membuat barang yang tidak diasuransikan hilang.", "Dying costs you the loot you have not insured."),
      baris: [
        { nama: t("Asuransi", "Insurance"), kelas: "money-leveling", id: "Yang pertama gratis di bank.", en: "Your first one is free at the bank." },
        { nama: "Vault", id: "Membobol vault orang butuh minimal 40 detik.", en: "Breaking into someone's vault takes at least 40 seconds." },
        { nama: "Fortify", id: "Bayar gems untuk mengunci sampai setengah isi vault dan uangmu. Barangnya bisa kamu pilih sendiri.", en: "Pay gems to lock up to half of your vault items and cash. You choose which items." },
        { nama: "Carry weight", id: "Mulai dari 15 dan bisa naik ke 30 lewat mastery Strong Back.", en: "Starts at 15 and goes up to 30 with the Strong Back mastery." },
        { nama: "NPC", id: "Kalau kamu mati terutama karena NPC, barangmu tidak hilang.", en: "If NPCs did most of the damage, you keep your items." },
        { nama: "Restart server", id: "Tidak dihitung sebagai combat log.", en: "Does not count as a combat log." },
        { nama: t("Slot karakter", "Character slots"), kelas: "map", id: "Sampai 10 slot sejak 24 Desember, dan slot 3 bisa dibeli dengan gems. Mobil, rumah, dan livery dipakai bersama, tapi barang simpanan terpisah untuk tiap karakter.", en: "Up to 10 slots since 24 December, and slot 3 can be bought with gems. Cars, homes and liveries are shared, but stashed items stay separate for each character." },
        { nama: t("Barang dari kode", "Items from codes"), id: "Bertanda \"code\", tidak bisa dijatuhkan atau di-trade.", en: "Marked \"code\", and cannot be dropped or traded." },
      ],
    },
    {
      judul: t("Level, PvP, dan server", "Levels, PvP and servers"),
      ket: t("Dari catatan 10 sampai 28 Desember.", "From the notes of 10 to 27 December."),
      baris: [
        { nama: t("Di bawah level 8", "Below level 8"), id: "Pemula dilindungi dari PvP. Tapi crate dan heist otomatis menyalakan PvP-mu.", en: "Rookies are protected from PvP. Crates and heists switch your PvP on automatically, though." },
        { nama: t("Loot misi", "Mission loot"), id: "Sejak 27 Desember mengambil loot misi menyalakan PvP-mu, dan loot tidak bisa diambil saat spawn protection masih aktif. Kalau mission case ditahan atau dibawa terbang menjauh, drop timer berjalan dan anggota crew boleh mengambilnya.", en: "Since 27 December, picking up mission loot turns your PvP on, and you cannot take loot while you have spawn protection. Stalling with a mission case or flying off with it starts a drop timer and lets crewmates take it." },
        { nama: "Level 10", kelas: "missions", id: "Semua heist terbuka, dan peluru anti-supe bisa dibuat.", en: "All heists open up, and anti-supe rounds can be crafted." },
        { nama: "Level 15", id: "Misi Fight a Supe dan Pro Server terbuka.", en: "The Fight a Supe mission and Pro Servers open up." },
        { nama: "Pro Server", kelas: "missions", id: "PvP selalu menyala. Bayaran misi dan bounty lebih besar, dan world event 25% lebih sering.", en: "PvP is always on. Missions and bounties pay more, and there are 25% more world events." },
        { nama: "Bank heist", kelas: "missions", id: "Misi pengintaian cukup diselesaikan sekali, lalu bank heist terbuka seterusnya.", en: "Do the scouting mission once and the bank heist stays unlocked." },
        { nama: t("Main bareng teman", "Playing with friends"), kelas: "money-leveling", id: "Bonus 15% cash dan XP bersama teman atau anggota crew.", en: "15% more cash and XP with friends or crewmates." },
        { nama: t("Saat dikeroyok", "When you get jumped"), id: "Perlindungan anti-team jauh lebih kuat sejak patch akhir Desember. Damage reduction-nya lebih besar, jendelanya 10 detik, dan damage dari luar jauh berkurang saat kamu kena grab. Stun dan ragdoll juga lebih singkat. Mengalahkan salah satu penyerang memberi health pack dan memulihkan stamina.", en: "Anti-team protection is far stronger since the late December patch. Its damage reduction is bigger, its window is 10 seconds, and you take much less outside damage while you are grabbed. Stuns and ragdolls are shorter too. Killing one of the attackers gives you a health pack and restores your stamina." },
        { nama: t("Isi server", "Server size"), id: "Paling banyak 30 pemain.", en: "Up to 30 players." },
      ],
    },
    {
      judul: t("Event, heist, dan boss di map", "Events, heists and bosses on the map"),
      ket: t("Dari catatan update resmi, 14 sampai 27 Desember, dan Trello resminya.", "From the official update notes, 14 to 27 December, and the official Trello."),
      baris: [
        { nama: "Santa", id: "Terbang tiap setengah jam dan menjatuhkan kado. Dia bisa ditembak jatuh. Supe yang bisa terbang boleh membawa kadonya sambil terbang ke pohon.", en: "Flies over every half hour and drops presents. You can shoot him down. Supes who can fly may carry the presents to the tree in the air." },
        { nama: "Supe Slayer", kelas: "anti-supe", id: "Boss yang menjatuhkan Supe Slayer sword. Armor dan mask-nya punya peluang 1%. Sejak 26 Desember, mengambil Supe Slayer sword kedua memberi pilihan: isi ulang nyawa milikmu atau tukar.", en: "A boss who drops the Supe Slayer sword. His armor and mask have a 1% drop chance. Since 26 December, picking up a second Supe Slayer sword asks whether to replenish the lives on yours or swap them." },
        { nama: "Rare Dealer", kelas: "anti-supe", id: "Muncul tiap 30 menit selama 8 menit di salah satu dari 4 tempat. Ia menjual senjata berat, pedang Supe Slayer, dan blowtorch.", en: "Appears every 30 minutes for 8 minutes in one of 4 places. He sells heavy weapons, the Supe Slayer sword and the blowtorch." },
        { nama: "Supe Raid", kelas: "missions", id: "World event sejak 14 Desember.", en: "A world event since 14 December." },
        { nama: "Supermax Breakout", kelas: "missions", id: "World event sejak 14 Desember, dulu bernama Supe Jailbreak. Kawal tahanannya ke helipad Oil Rig, atau buru dia.", en: "A world event since 14 December, first called Supe Jailbreak. Escort the prisoner to the Oil Rig helipad, or hunt him down." },
        { nama: "Vigil Express", kelas: "missions", id: "Heist kereta lapis baja sejak 24 Desember, dengan helikopter dan pilihan untuk membuat keretanya keluar rel. Cooldown-nya kembali 30 menit sejak 27 Desember.", en: "An armoured train heist since 24 December, with helicopters and the option to derail the train. Its cooldown is back to 30 minutes since 27 December." },
        { nama: "Raid Sub-Level 4", kelas: "missions", id: "Heist baru lainnya: menyerbu black site di dalam sewers.", en: "The other new heist: a raid on a black site in the sewers." },
        { nama: "Wanted", id: "Sampai 6 bintang sejak 24 Desember. SWAT bisa mendobrak rumahmu, jalan bisa diblokade, dan supe officer datang di bintang 5. Polisi juga bisa disuap.", en: "Up to 6 stars since 24 December. SWAT can breach your home, roads get blocked, and supe officers show up at 5 stars. You can also pay the cops off." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Di mana memasukkan kode SUPES?", "Tekan tombol kode di bar atas. Di console, menunya ada di Settings, dan kotak teksnya yang sempat bermasalah diperbaiki 24 Desember. Kalau ada hadiah yang tidak muat, gamenya memberi tahu dan sisanya tetap bisa ditukar."],
      en: ["Where do I enter SUPES codes?", "Press the codes button on the top bar. On console it is in Settings, and its broken text box was fixed on 24 December. If something does not fit, the game tells you and still lets you redeem the rest."],
    },
    {
      soal: "kode",
      id: ["Kapan kode berikutnya keluar?", "Saat gamenya mencapai 25.000 like, menurut deskripsi resminya di Roblox. Kode juga sering datang bersama update besar, seperti CHRISTMAS dan BOMBSITE."],
      en: ["When is the next code?", "When the game reaches 25,000 likes, according to its official Roblox description. Codes also tend to arrive with big updates, like CHRISTMAS and BOMBSITE."],
    },
    {
      id: ["Apa saja yang bisa di-trade?", "Hampir semuanya sejak 19 Desember: outfit, mask, snowmobile, barang event, serum, token, dan crate. Yang tetap tidak bisa adalah barang dari kode. Gamepass juga bisa. Menurut pemain, kirim dulu gamepass itu sebagai gift ke dirimu sendiri, lalu masukkan ke trade."],
      en: ["What can be traded?", "Almost everything since 19 December: outfits, masks, snowmobiles, event gear, serums, tokens and crates. Items from codes stay untradable. Gamepasses can be traded too. Players say you gift the pass to yourself first, then add it to the trade."],
    },
    {
      id: ["Apa saja barang Natal di SUPES?", "Candy cane (tetap ada walau kamu mati), freeze gun, snowball launcher, present launcher, ice brass knuckles, ornament grenade, lump of coal, hot chocolate, dan snowmobile. Ada juga outfit, mask, skin senjata, corak mobil, dan dekorasi rumah. Kado bisa berisi bahan V dan V-1 catalyst yang langka. Sejak 24 Desember Christmas skin case menggantikan Halloween case, dengan skin senjata dan corak mobil Natal yang baru."],
      en: ["What are the Christmas items in SUPES?", "Candy cane (kept on death), freeze gun, snowball launcher, present launcher, ice brass knuckles, ornament grenade, lump of coal, hot chocolate and a snowmobile. There are also outfits, masks, gun skins, car liveries and home decor. Presents can hold V materials and rare V-1 catalysts. Since 24 December the Christmas skin case replaces the Halloween case, with new Christmas gun skins and car liveries."],
    },
    {
      id: ["Bisakah tombol power diatur sendiri?", "Bisa, untuk tiap power di Settings. Kalau dua kemampuan memakai tombol yang sama, Settings menandainya dan menyebut kemampuan mana yang bentrok."],
      en: ["Can I change the keys for my power?", "Yes, for each power in Settings. If two moves share a key, Settings highlights it and tells you which move it clashes with."],
    },
    {
      id: ["Bisakah menang tanpa power?", "Bisa, dan developer sengaja memperkuat jalur ini. Cybernetics dibuat untuk non-supe, dan neutraliser rounds hanya untuk mereka. Peluru anti-supe bisa dipakai semua orang."],
      en: ["Can you win without a power?", "Yes, and the developer is building up that path on purpose. Cybernetics were made for non-supes, and neutraliser rounds are for them only. Anti-supe rounds work for everyone."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/UXXyxUuzwg",
    id: ["Dirangkum dari pengumuman di", "Discord resmi SUPES"],
    en: ["Summarised from the announcements on the", "official SUPES Discord"],
  },
  update: [
    { waktu: "2026-12-27T18:01:03Z", kode: [],
      id: ["Perlindungan saat dikeroyok diperkuat", "Damage saat kamu dikeroyok jauh berkurang, dan tim lawan tidak bisa lagi stunlock. Waktu diumumkan, sebagian perubahannya baru ada di server baru."],
      en: ["Stronger protection when you get jumped", "You take far less damage when a team jumps you, and they can no longer stunlock you. When it was announced, some of the changes were only on new servers."],
      rincian: {
        id: ["Anti-team protection: damage reduction jauh lebih kuat, jendelanya lebih panjang (10 detik), dan damage dari luar jauh berkurang saat kamu kena grab", "Mengalahkan penyerang saat dikeroyok: memberi health pack dan memulihkan stamina", "Stun dan ragdoll: lebih singkat saat dikeroyok, dan get-up protection lebih lama", "Storm: lightning beam-nya sekarang dihitung untuk team beam protection", "Cybernetics dan Supe Slayer: pemakainya sekarang dihitung dengan benar untuk anti-team protection melawan supe", "Legendary supe: kelompok besar non-supe tidak bisa lagi menembus perlindungannya", "Bomb Site: Howitzer yang kadang tidak berfungsi sudah diperbaiki"],
        en: ["Anti-team protection: much stronger damage reduction, a longer window (10 seconds), and much less outside damage while you are grabbed", "Killing an attacker while teamed on: gives you a health pack and restores stamina", "Stuns and ragdolls: shorter when you get jumped, with longer get-up protection", "Storm: her lightning beams now count for team beam protection", "Cybernetics and Supe Slayer: their users now count properly toward anti-team protection against supes", "Legendary supes: big groups of non-supes can no longer bypass their protection", "Bomb Site: Howitzer sometimes not working was fixed"],
      } },
    { waktu: "2026-12-27T06:49:55Z", kode: [],
      id: ["Homelander lebih mudah ditembak jatuh", "EMP sekarang mematikan implan untuk sementara, dan mission case tidak bisa lagi ditahan atau dibawa kabur terbang. Banyak tombol yang bentrok juga dibereskan."],
      en: ["Homelander is easier to shoot down", "EMPs now turn implants off for a while, and mission cases can no longer be stalled or flown away with. Many clashing keys were sorted out too."],
      rincian: {
        id: ["Homelander: jatuh dari udara setelah kena 45 damage dalam 0,5 detik, tidak harus dari satu tembakan. Rifle seperti AK bisa menjatuhkannya lewat tembakan ke badan", "Homelander: grab saat fast flight mengenai pemain mana pun yang PvP-nya menyala", "Cybernetics: EMP mematikan implan untuk sementara", "Misi: menahan mission case atau membawanya terbang menjauh memulai drop timer, dan anggota crew boleh mengambilnya", "Misi: mengambil loot menyalakan PvP, dan tidak bisa dilakukan saat spawn protection aktif. Kartu misi menampilkan sisa XP dan gems yang masih bisa didapat", "Vigil Express: cooldown kembali ke 30 menit", "Stash: gold bar, chain, dan courier case bisa diambil lagi", "Mobile: pilihan shift lock di Settings, bagian Controls", "Klakson musik: cooldown 5 detik", "Tutorial: senjata awal tetap ada kalau kamu keluar sebelum selesai", "Breakout supe: ditarik lagi dari air ke pengawalnya atau ke tempat kering", "Perbaikan: tombol yang bentrok di console dan PC, kotak music ID di radio mobil dan rumah pada console, serum yang dibeli tertukar menjadi cash, gamepass hasil trade yang hilang setelah ganti karakter, dan rumah yang dirampok saat pemiliknya masih di loading screen"],
        en: ["Homelander: falls out of the sky after 45 damage within 0.5 seconds, no longer only from a single shot. Rifles like the AK can do it with body shots", "Homelander: his fast-flight grab works on any player with PvP on", "Cybernetics: EMPs turn implants off for a while", "Missions: stalling with a mission case or flying off with it starts a drop timer and lets crewmates take it", "Missions: picking up loot turns PvP on and is not possible with spawn protection. Mission cards show the exact XP and gems you can still earn", "Vigil Express: cooldown back down to 30 minutes", "Stash: gold bars, chains and the courier case can be taken out again", "Mobile: a shift lock option under Settings, Controls", "Musical car horns: a 5-second cooldown", "Tutorial: you keep the starter guns if you leave before finishing", "Breakout supe: pulled back out of water to their escort or dry ground", "Fixes: clashing keys on console and PC, the music ID box on car and home radios on console, bought serums being swapped for cash, traded gamepasses going missing after a character swap, and homes being raided while the owner was still loading in"],
      } },
    { waktu: "2026-12-26T06:48:20Z", kode: [],
      id: ["Lebih mudah lepas dari grab Bomb Site", "Patch kecil. Radio mobil di console dan mask Halloween yang hilang juga diperbaiki."],
      en: ["Easier to escape Bomb Site's grab", "A small patch. The car radio on console and missing Halloween masks were fixed too."],
      rincian: {
        id: ["Gorilla arms: membantu lepas dari grab Bomb Site", "Bomb Site: korban grab lepas setelah 1,5 detik di atas air, sama seperti Homelander", "Console: radio mobil bisa dibuka lagi lewat D-pad kanan", "Mask Halloween yang sudah dimiliki tidak lagi hilang dari gun shop"],
        en: ["Gorilla arms: help you break out of Bomb Site's grab", "Bomb Site: grabbed players break free after 1.5 seconds over water, the same as with Homelander", "Console: the car radio opens again with D-pad right", "Halloween masks you own no longer disappear from the gun shop"],
      } },
    { waktu: "2026-12-26T03:53:22Z", kode: [],
      id: ["Spider diperkuat, tiga cybernetics dilemahkan", "Spider mendapat buff besar. Shield generator, supe jammer, dan sandevistan dilemahkan, dan menembak menembus dinding sudah diperbaiki."],
      en: ["Spider buffed, three cybernetics nerfed", "Spider got a heavy buff. The shield generator, supe jammer and sandevistan were nerfed, and shooting through walls was fixed."],
      rincian: {
        id: ["Spider: lebih tahan, pukulan lebih keras dengan short dash, swing jauh lebih murah, web shot lebih cepat dan besar, dan web bomb lebih besar dengan cooldown lebih singkat", "Shield generator: lebih cepat pecah, pulih lebih lambat, dan regen butuh waktu lebih lama", "Supe jammer: lock-on dan cooldown lebih lama, power mati lebih singkat, dan orang di tanah tidak bisa dikunci", "Sandevistan: jeda antar burst lebih lama, supe tidak terlalu diperlambat, lebih cepat overheat, dan memukul pemain membuatnya makin panas", "Supe Slayer: tidak bisa lagi dipakai saat sandevistan aktif, dan ada jeda 4 detik antara supe jamming dan memperlambat waktu. Mengambil yang kedua memberi pilihan isi ulang nyawa atau tukar", "Homelander (the Patriot): lebih sulit dijatuhkan, pukulannya sedikit lebih keras, dan efek laser-nya ke pemain menumpuk lebih cepat, tapi fast flight memakai lebih banyak stamina", "Grab Homelander saat fast flight: kini mengenai siapa pun yang punya cybernetics atau Supe Slayer", "Grab Homelander: orang lepas lebih cepat di atas air", "Bomb Site: menukik memotong HP-nya jauh lebih sedikit", "Soldier Boy: animasi dan suara super jump dibuat ulang", "Kaca antipeluru: sekarang menahan peluru dari kedua sisi", "Settings: ada pilihan tetap membawa bandage walau starter kit dilewati", "Stash crate: otomatis digeledah, kecuali kamu memegang lockpick", "Perbaikan: pintu home vault macet setelah ganti slot karakter, stomp di console, tembakan minigun yang keluar dari kepala, korblox di classic avatar, dan slow time A-Train yang ikut aktif di tombol stomp"],
        en: ["Spider: tankier, harder punches with a short dash, far cheaper swinging, faster and bigger web shots, and a bigger web bomb with a shorter cooldown", "Shield generator: breaks faster, heals slower and takes longer to regen", "Supe jammer: longer lock-on and cooldown, powers are off for less time, and people on the ground cannot be locked onto", "Sandevistan: a longer wait between bursts, supes are slowed less, it overheats faster, and hitting players heats it up more", "Supe Slayer: can no longer be used in sandevistan, and there is a 4-second wait between supe jamming someone and slowing time. Picking up a second one lets you replenish lives or swap", "Homelander (the Patriot): harder to shoot down, hits a bit harder, and his laser builds up faster on players, but fast flight uses more stamina", "Homelander's fast flight grab: now works on anyone with cybernetics or a Supe Slayer", "Homelander's grab: people break out faster over water", "Bomb Site: diving costs him far less HP", "Soldier Boy: super jump animations and sounds were reworked", "Bulletproof windows: now stop bullets from both sides", "Settings: an option to keep the bandage even if you skip the starter kit", "Stash crates: searched by default, unless you have a lockpick in your hand", "Fixes: home vault doors stuck after switching character slots, stomping on console, minigun shots coming out of your head, korblox with classic avatars, and A-Train's slow time also being on the stomp key"],
      } },
    { waktu: "2026-12-25T15:51:55Z", kode: [],
      id: ["Storm diperkuat, cybernetics lemah di air", "Storm mendapat m1 dash, senjata kosong terisi ulang sendiri, dan banyak bug diperbaiki."],
      en: ["Storm buffed, cybernetics weak in water", "Storm gets an m1 dash, empty guns reload by themselves, and many bugs were fixed."],
      rincian: {
        id: ["Storm: m1 dash baru, beam, spear, dan stormquake diperkuat, dan lebih kuat melawan cybernetics dan perisai. Damage-nya ke V plane juga diperbaiki", "Cybernetics: lemah saat berenang di air, tapi sandevistan lebih awet", "Susulan 40 menit kemudian: damage air baru masuk setelah lebih dari 30 detik dan jauh lebih kecil, dan shield cybernetic tidak lagi dilemahkan", "Homelander: laser matanya lebih merusak helikopter, dan gorilla arms bisa lepas dari neck grab-nya", "Lompat biasa: memakai lebih sedikit stamina", "Settings: replay sandevistan bisa dimatikan, dan starter kit saat spawn bisa dilewati", "Senjata: yang kosong otomatis diisi ulang saat dikeluarkan", "Tampilan: cooldown pukulan berat dan terbang kini terlihat, dan mobile serta console mendapat titik bidik di tengah layar", "Santa: dia dan keretanya terlihat menembus dinding di X-ray dan thermal", "Supe Slayer: outfit-nya dipakai bersama di semua slot karakter", "Crew: friendly fire baru aktif kalau kedua pemain menyalakannya", "Combo: berganti senjata melee tidak lagi mengulang rantai M1"],
        en: ["Storm: a new m1 dash, a stronger beam, spear and stormquake, and better results against cybernetics and shields. Her damage to V planes was fixed too", "Cybernetics: weak to swimming in water, but the sandevistan is more durable", "Follow-up 40 minutes later: water damage only starts after more than 30 seconds and is much lower, and the shield cybernetic is no longer nerfed", "Homelander: his laser eyes do more damage to helicopters, and gorilla arms can break out of his neck grab", "Normal jumps: cost less stamina", "Settings: sandevistan replays can be turned off, and the starter kit on spawn can be skipped", "Guns: empty ones reload automatically when you pull them out", "Display: heavy attack and flight cooldowns are now visible, and mobile and console get a center aim dot", "Santa: he and his sleigh show through walls in X-ray and thermal", "Supe Slayer: the outfit is shared across all character slots", "Crew: friendly fire only works when both players have it on", "Combos: switching melee weapons no longer resets the M1 chain"],
      } },
    { waktu: "2026-12-25T04:51:08Z", kode: [],
      id: ["Bomb Site dan Storm diseimbangkan", "Bomb Site lebih jarang menjatuhkan pemain ber-HP rendah dalam sekali serang, dan combo penuh Storm sedikit dilemahkan. Waktu diumumkan, patch ini baru ada di server baru."],
      en: ["Bomb Site and Storm rebalanced", "Bomb Site one-shots low-HP players less often, and Storm's full combo was toned down a bit. When it was announced, the patch was only on new servers."],
      rincian: {
        id: ["Bomb Site: damage grab dan dive slam tidak lagi terlalu bergantung pada max HP scaling, tapi tetap terasa untuk supe yang tanky", "Bomb Site: damage lebih besar saat menabrak pesawat, helikopter, dan sejenisnya", "Bomb Site: dive tidak lagi 0 damage saat terhalang benda kecil, mobil, atau dinding yang bisa hancur, dan terbang menembus seseorang sekarang mengenainya", "Storm: beam extras, slam, dan hold time dikurangi, dan stormquake tidak lagi sepenuhnya mengabaikan supe resistance", "Storm: satu masalah pada damage-nya ke supe diperbaiki", "Tutorial: sedikit diperbaiki"],
        en: ["Bomb Site: grab and dive slam damage relies less on max HP scaling, but still hurts tanky supes", "Bomb Site: more damage when ramming into planes, helicopters and the like", "Bomb Site: the dive no longer does 0 damage when small props, cars or breakable walls are in the way, and flying straight through someone now hits them", "Storm: beam extras, slams and hold time were cut back, and stormquake no longer completely ignores supe resistance", "Storm: a problem with her damage against supes was fixed", "Tutorial: improved a bit"],
      } },
    { waktu: "2026-12-25T03:03:34Z", kode: [],
      id: ["Storm dan cybernetics diperkuat", "Pemain tanpa power jadi jauh lebih tahan, dan Storm bisa melempar helikopter. Tombol yang bentrok sekarang ditandai di Settings."],
      en: ["Storm and cybernetics buffed", "Players without a power are much tankier, and Storm can throw helicopters. Settings now highlights keys that clash."],
      rincian: {
        id: ["Cybernetics: lebih banyak HP dan ketahanan damage dari jantung dan implan, dan heart pump memberi HP maksimal serta regen lebih cepat", "Juga diperkuat: shield generator, arm cannon, supe jammer, gorilla arms, dan leg braces", "Gorilla arms: membuka paksa pintu di semua mark, dan mengangkat mobil di mk 3", "Leg braces: charged super jump terbuka di mk 1", "Storm: lightning bolt dan beam kini mengenai helikopter, boat, dan kereta Santa dengan benar, dan beam-nya bisa melempar helikopter dan boat kecil", "Homelander: neck grab dan strong punch tidak lagi aktif bersamaan", "Bomb Site: dua kostum baru, dari serialnya dan dari spinoff-nya", "Console: pilihan shift lock lama kembali di settings"],
        en: ["Cybernetics: more HP and damage resistance from your heart and implants, and the heart pump gives max HP and faster regen", "Also buffed: shield generator, arm cannon, supe jammer, gorilla arms and leg braces", "Gorilla arms: rip open doors at every mark, and lift cars at mk 3", "Leg braces: the charged super jump unlocks at mk 1", "Storm: lightning bolts and the beam now hit helicopters, boats and Santa's sleigh properly, and the beam can throw helicopters and small boats", "Homelander: neck grab and strong punch no longer trigger together", "Bomb Site: two new costumes, from the show and from the spinoff", "Console: the classic shift lock is back as an option in settings"],
      } },
    { waktu: "2026-12-24T23:52:00Z", kode: [],
      id: ["Bomb Site bertarung di udara, slot karakter sampai 10", "Patch pertama setelah update besar. Bomb Site mendapat kemampuan baru, tapi damage terbesarnya ke supe lain dikurangi."],
      en: ["Bomb Site fights in the air, up to 10 character slots", "The first patch after the big update. Bomb Site gained new moves, but his biggest hits do less damage to other supes."],
      rincian: {
        id: ["Bomb Site: pukulan dan payload di udara, mengangkat mobil, dan membuka paksa pintu berat. Cooldown ledakannya turun ke 20 detik", "Bomb Site: human missile dan direct hit sedikit dilemahkan, supaya tidak menjatuhkan Soldier Boy atau Homelander dari HP penuh dalam sekali serang", "Homelander: terbang lebih cepat di luar pertarungan, pendaratan lebih merusak, dan X-ray sampai 20 detik", "Uproot: syaratnya turun ke prestige 1", "Slot karakter: sampai 10, dengan mobil, rumah, dan livery yang dipakai bersama. Duplikatnya diganti cash", "Tombol: bisa diatur untuk tiap power di Settings", "Panduan: halaman baru soal prestige dan genetics lab", "Perbaikan: PvP paksa di bawah level 8 dan batas XP misi setelah prestige, kemampuan Soldier Boy di kereta yang berjalan, dan beberapa masalah console"],
        en: ["Bomb Site: punches and payload in mid-air, lifting cars and ripping open heavy doors. His explosion cooldown dropped to 20 seconds", "Bomb Site: human missile and direct hit were toned down a bit, so he no longer takes out Soldier Boy or Homelander from full HP in one hit", "Homelander: faster flight out of combat, more destructive landings, and X-ray for up to 20 seconds", "Uproot: now needs only prestige 1", "Character slots: up to 10, with shared cars, homes and liveries. Duplicates are refunded in cash", "Keys: can be changed for each power in Settings", "Guides: new pages on prestige and the genetics lab", "Fixes: forced PvP below level 8 and mission XP caps after a prestige, Soldier Boy's moves on the moving train, and several console problems"],
      } },
    { waktu: "2026-12-24T19:45:14Z", besar: true, kode: ["BOMBSITE", "XMAS"],
      id: ["Bomb Site, Storm, dan Prestige", "Dua power baru, sistem prestige, genetics lab, dua heist baru, dan wanted sampai 6 bintang."],
      en: ["Bomb Site, Storm and Prestige", "Two new powers, a prestige system, a genetics lab, two new heists and wanted levels up to 6 stars."],
      gambar: gbr("dua-power", "Gambar resmi SUPES: supe berperisai mengangkat mobil merah dengan satu tangan", "Official SUPES artwork: a supe with a shield lifting a red car with one hand"),
      rincian: {
        id: ["Power: Bomb Site (legendary, dari Serum V dan V-1) dan Storm (epic setingkat Telekinesis)", "V-1: 30% Homelander (the Patriot), 40% Soldier Boy, 30% Bomb Site", "Serum V: pity legendary di 50 roll", "Prestige: rank, skin, badge I sampai V, dan affinity roll", "Genetics lab: Upheaval untuk Telekinesis dan Uproot untuk Homelander", "Cybernetics: sandevistan, gorilla arms, dan speedster heart, dengan biaya perbaikan lebih murah", "Heist: Vigil Express dan Raid Sub-Level 4", "Wanted: sampai 6 bintang, dengan SWAT, blokade jalan, dan pilihan menyuap polisi", "Kemampuan: ground drag A-Train dan M1 teleport Jumper, keduanya di mastery 3", "Mati: jeda aman 3 menit setelah dibunuh pemain", "Performa: FPS, memori, dan loading dioptimalkan, dan banyak masalah console dibereskan"],
        en: ["Powers: Bomb Site (legendary, from Serum V and V-1) and Storm (an epic on Telekinesis' tier)", "V-1: 30% Homelander (the Patriot), 40% Soldier Boy, 30% Bomb Site", "Serum V: a legendary pity at 50 rolls", "Prestige: ranks, skins, badges I to V, and affinity rolls", "Genetics lab: Upheaval for Telekinesis and Uproot for Homelander", "Cybernetics: sandevistan, gorilla arms and a speedster heart, with cheaper repairs", "Heists: Vigil Express and Raid Sub-Level 4", "Wanted: up to 6 stars, with SWAT, roadblocks and the option to pay cops off", "Abilities: A-Train's ground drag and Jumper's teleporting M1s, both at mastery 3", "Dying: a 3-minute grace after a player kills you", "Performance: FPS, memory and loading were optimized, and many console problems were fixed"],
      } },
    { waktu: "2026-12-21T22:55:00Z", kode: ["7000LIKES"],
      id: ["Kode 7.000 like", "Target sesudahnya dipasang di 15.000 like."],
      en: ["Code for 7,000 likes", "The goal after it was set at 15,000 likes."] },
    { waktu: "2026-12-20T18:08:00Z", kode: ["ROKA"],
      id: ["Homelander diperkuat", "Developer tidak ingin dia kalah dari Soldier Boy, yang diperkuat beberapa jam sebelumnya."],
      en: ["Homelander buffed", "The developer did not want him below Soldier Boy, who was buffed a few hours earlier."],
      rincian: {
        id: ["Pukulan: ringan 8,4 ke 10,5, berat 19,8 ke 24", "Neck grab: damage maksimal 45 ke 65", "Pertahanan: damage resistance 45% ke 50%", "Laser: 75% damage ke supe boosted, sebelumnya 50%", "Terbang: cooldown boost 1,5 ke 0,35 detik", "Rokakaka: batas bawa 5 ke 10"],
        en: ["Punches: light 8.4 to 10.5, heavy 19.8 to 24", "Neck grab: damage cap 45 to 65", "Defense: damage resistance 45% to 50%", "Laser: 75% damage against boosted supes, up from 50%", "Flight: boost cooldown 1.5 to 0.35 seconds", "Rokakaka: carry cap 5 to 10"],
      } },
    { waktu: "2026-12-19T21:11:00Z", kode: [],
      id: ["Cybernetics lebih mudah didapat", "Bahannya lebih murah, bagiannya lebih sering jatuh, dan implan yang rusak tidak lagi hancur saat kamu mati. Syarat pity Serum V dinaikkan."],
      en: ["Cybernetics easier to get", "They cost fewer materials, parts drop more often, and a broken implant is no longer destroyed when you die. The Serum V pity requirement went up."] },
    { waktu: "2026-12-19T17:39:00Z", besar: true, kode: ["CHRISTMAS"],
      id: ["Christmas Update", "Map musim dingin, Santa yang bisa ditembak jatuh, Pro Server, cybernetics, dan boss Supe Slayer."],
      en: ["Christmas Update", "A winter map, a Santa you can shoot down, Pro Servers, cybernetics and the Supe Slayer boss."],
      gambar: gbr("brankas", "Gambar resmi SUPES: tiga perampok bersenjata di ruang brankas, dengan supe bermata merah di belakang mereka", "Official SUPES artwork: three armed robbers in a bank vault with a red-eyed supe behind them"),
      rincian: {
        id: ["Santa: lewat tiap setengah jam dan menjatuhkan kado", "Barang Natal: candy cane, freeze gun, snowball launcher, present launcher, snowmobile, dan lainnya", "Pro Server: level 15 ke atas, PvP selalu menyala, bayaran lebih besar", "Main menu: server browser dan sampai 4 slot karakter", "Cybernetics: enam implan untuk non-supe di lab sewers", "Senjata: Supe Slayer sword, grenade launcher, dan FPV drone", "Trading: hampir semua barang sekarang bisa di-trade", "Wanted: bintang 5 mendatangkan supe dan militer", "V-1: 40% Homelander, 40% Soldier Boy, 20% Telekinesis", "Kemampuan baru: lempar perisai Soldier Boy, Upheaval Telekinesis, dan panic teleport Jumper"],
        en: ["Santa: flies over every half hour and drops presents", "Christmas items: candy cane, freeze gun, snowball launcher, present launcher, snowmobile and more", "Pro Servers: level 15 and up, PvP always on, higher payouts", "Main menu: a server browser and up to 4 character slots", "Cybernetics: six implants for non-supes at the sewers lab", "Weapons: Supe Slayer sword, grenade launcher and FPV drone", "Trading: almost everything can be traded now", "Wanted: 5 stars bring supes and the military", "V-1: 40% Homelander, 40% Soldier Boy, 20% Telekinesis", "New abilities: Soldier Boy's shield throw, Telekinesis Upheaval and Jumper's panic teleport"],
      } },
    { waktu: "2026-12-18T01:43:00Z", kode: ["2500LIKES"],
      id: ["Kode 2.500 like", "Target sesudahnya dipasang di 7.000 like."],
      en: ["Code for 2,500 likes", "The goal after it was set at 7,000 likes."] },
    { waktu: "2026-12-16T01:18:00Z", kode: [],
      id: ["Bank heist terbuka permanen", "Misi pengintaiannya sekarang cukup sekali. Uang bank dan stash yang kadang macet juga diperbaiki."],
      en: ["Bank heist unlocks for good", "The scouting mission is now needed only once. Bank cash and stashes that sometimes got stuck were fixed too."] },
    { waktu: "2026-12-15T21:59:00Z", besar: true, kode: ["1KINTHEHOOD", "THXFOR1KLIKES"],
      id: ["Sewers dan aturan mati yang baru", "Area bawah tanah baru, power yang tidak secepat dulu hilang, dan perlindungan PvP untuk pemula."],
      en: ["Sewers and new death rules", "A new underground area, powers that are harder to lose, and PvP protection for new players."],
      rincian: {
        id: ["Power: common turun level setelah 3 kali mati, epic setelah 2", "Telekinesis: bisa mengangkat bangunan, dan Infinity terbuka di level 5", "Neck grab: ada dash, tapi total damage-nya turun", "Pemula: bisa meminjam gear sekali setelah kehilangannya di PvP", "Kode: hadiah yang muat tetap bisa ditukar", "Bank heist: lebih mudah dimainkan sendirian"],
        en: ["Powers: commons drop a level after 3 deaths, epics after 2", "Telekinesis: can lift buildings, and Infinity unlocks at level 5", "Neck grab: got a dash, but lower total damage", "New players: can borrow gear once after losing it in PvP", "Codes: rewards that fit can still be redeemed", "Bank heist: easier to do solo"],
      } },
    { waktu: "2026-12-14T07:08:00Z", kode: [],
      id: ["Vanity slot", "Pakai item terkuat tanpa mengubah penampilanmu. Barang dari kode mulai ditandai dan tidak bisa di-trade."],
      en: ["Vanity slots", "Wear your strongest item without changing how you look. Items from codes are now marked and cannot be traded."] },
    { waktu: "2026-12-14T01:48:00Z", besar: true, kode: ["200LIKES", "400LIKES"],
      id: ["World Events, Spider, dan Telekinesis", "Dua power baru dari Serum V, ditambah event Supe Raid dan Supe Jailbreak."],
      en: ["World Events, Spider and Telekinesis", "Two new Serum V powers, plus the Supe Raid and Supe Jailbreak events."],
      gambar: gbr("spider", "Gambar resmi SUPES: supe bertopeng berayun dengan jaring di atas iringan mobil polisi", "Official SUPES artwork: a masked supe swinging on a web above a line of police cars"),
      rincian: {
        id: ["Power: Spider dan Telekinesis", "Event: Supe Raid dan Supe Jailbreak", "Power mastery: tetap tersimpan walau power hilang", "Seals Fits: toko outfit untuk kostum dan mask supe", "Crew sparring: latihan melawan crew tanpa kehilangan gear", "Tutorial: dari 7 misi menjadi 3", "Homelander: neck grab"],
        en: ["Powers: Spider and Telekinesis", "Events: Supe Raid and Supe Jailbreak", "Power mastery: stays even if you lose the power", "Seals Fits: an outfit shop for supe suits and masks", "Crew sparring: fight crewmates without losing gear", "Tutorial: cut from 7 missions to 3", "Homelander: neck grab"],
      } },
    { waktu: "2026-12-12T19:15:00Z", kode: [],
      id: ["Buku panduan di dalam game", "Tombol guide di bar atas menjelaskan Compound V, reset power, dan bank dengan gambar. Loading saat masuk juga jauh lebih singkat."],
      en: ["In-game guide", "A guide button on the top bar explains Compound V, power resets and banking with pictures. Joining the game is much faster too."] },
    { waktu: "2026-12-11T20:10:00Z", kode: ["WRELEASE"],
      id: ["Kode redeem hadir", "Kode pertamanya memberi gems dan uang. Peluru anti-supe terbuka otomatis di level 10, dan asuransi pertama gratis."],
      en: ["Redeemable codes arrive", "The first code gives gems and money. Anti-supe rounds unlock on their own at level 10, and the first insurance is free."] },
    { waktu: "2026-12-10T22:18:00Z", kode: [],
      id: ["Perbaikan besar untuk HP", "Crash dan loading yang gagal di HP dibereskan. Hadiah login harian diperbesar, dan main bersama teman memberi bonus 15% cash dan XP."],
      en: ["Big mobile fixes", "Mobile crashes and failed loading were fixed. Daily login rewards got bigger, and playing with friends gives 15% more cash and XP."] },
    { waktu: "2026-12-09T23:17:00Z", kode: [],
      id: ["Barang aman dari NPC", "Mati terutama karena NPC tidak lagi menghilangkan barangmu. Minimap menandai tembakan dan perampokan di dekatmu."],
      en: ["NPCs no longer cost you items", "Dying mostly to NPCs no longer makes you lose your items. The minimap now marks nearby gunshots and robberies."] },
    { waktu: "2026-12-09T14:49:00Z", besar: true, kode: [],
      id: ["Serum V dirombak", "Power tidak lagi hilang sekali mati. Sekarang ada 5 level yang naik lewat Serum V dan turun saat kamu mati."],
      en: ["Serum V rework", "Powers no longer vanish on death. They now have 5 levels that rise with Serum V and fall when you die."],
      gambar: gbr("laser", "Gambar resmi SUPES: pemain menembakkan laser ke arah mobil polisi di malam hari", "Official SUPES artwork: a player firing lasers at police cars at night"),
      rincian: {
        id: ["Power: 5 level, makin rendah makin lemah", "Rokakaka: buah untuk mereset power dan mengundi ulang", "V-1: langsung ke level maksimal, tapi jauh lebih langka", "Serum V: lebih sering muncul, dan case dari pesawat berisi 3 dosis", "Soldier Boy: radiasinya mengambil 1 level, bukan seluruh power"],
        en: ["Powers: 5 levels, weaker the lower you are", "Rokakaka: a fruit that resets your power for a new roll", "V-1: straight to max level, but far rarer", "Serum V: more common, and plane cases hold 3 doses", "Soldier Boy: his radiation takes 1 level instead of the whole power"],
      } },
    { waktu: "2026-12-07T11:38:00Z", kode: [],
      id: ["Perbaikan kontrol HP", "Tombol keluar mobil ditambahkan dan tombol power yang salah diperbaiki. Hari itu isi server juga dinaikkan menjadi 30 pemain."],
      en: ["Mobile control fixes", "A button to leave cars was added and wrong power buttons were fixed. Servers also grew to 30 players that day."] },
    { waktu: "2026-12-06T23:15:00Z", besar: true, kode: [],
      id: ["Jalur misi sampai level 40", "Lebih dari 20 misi baru yang menuntunmu setelah tutorial, plus V incubator untuk merebut lagi power yang hilang."],
      en: ["Mission path to level 40", "More than 20 new missions that guide you after the tutorial, plus V incubators to win back a lost power."],
      gambar: gbr("lari", "Gambar resmi SUPES: supe berlari dengan jejak listrik biru di tengah kota", "Official SUPES artwork: a supe running through the city with a blue electric trail"),
      rincian: {
        id: ["Misi: 20 lebih, boleh diikuti atau dilewati", "V incubator: dibuat di rare dealer", "HP: tombol sprint, tombol tembak kiri, dan auto fire", "Courier van: tembak 2 gembok di belakangnya", "Crew: ketua bisa mengganti nama seminggu sekali"],
        en: ["Missions: more than 20, optional to follow", "V incubator: crafted at the rare dealer", "Mobile: a sprint button, a left fire button and auto fire", "Courier vans: shoot the 2 locks off the back", "Crews: leaders can rename theirs once a week"],
      } },
    { waktu: "2026-12-06T15:38:00Z", kode: [],
      id: ["Vault bisa diperkuat", "Lindungi sampai setengah barang dan uangmu dengan gems. HP dan controller mendapat aim assist dan tombol yang bisa diatur."],
      en: ["Vault fortifying", "Protect up to half of your items and cash with gems. Mobile and controller got aim assist and adjustable buttons."] },
    { waktu: "2026-12-05T21:41:00Z", besar: true, kode: [],
      id: ["Toko senjata dan carry weight", "Tiap dealer punya meja gunsmith, dan semua barang sekarang punya berat."],
      en: ["Gun shops and carry weight", "Every dealer now has a gunsmith bench, and everything you carry has weight."],
      gambar: gbr("mobil", "Gambar resmi SUPES: mobil sport ungu bergambar matahari terbenam", "Official SUPES artwork: a purple sports car with a sunset livery"),
      rincian: {
        id: ["Carry weight: 15, bisa naik ke 30", "Senjata: caliber menggantikan upgrade damage dan fire rate", "Armor: bisa dibawa, rusak, dan diperbaiki", "Heist: pemain di bawah level tetap boleh ikut dan menyimpan hasilnya", "NPC: darahnya dipotong setengah", "Kendaraan: hitbox lebih akurat dan ada kapal polisi"],
        en: ["Carry weight: 15, can grow to 30", "Guns: calibers replaced the damage and fire rate upgrades", "Armor: can be carried, broken and repaired", "Heists: players below the level can still join and keep what they grab", "NPCs: health cut in half", "Vehicles: more accurate hitboxes, plus police boats"],
      } },
    { waktu: "2026-12-04T18:28:00Z", kode: [],
      id: ["SUPES dirilis", "Patch hari pertama mengurangi uang yang hilang saat mati, menambah copet, dan memberi Beretta di permainan pertamamu."],
      en: ["SUPES is out", "The first-day patch cut the cash you lose on death, added pickpocketing and gave every new player a Beretta."],
      gambar: gbr("rilis", "Gambar resmi SUPES: pria bertopeng memegang senapan biru, dengan supe bermata laser terbang di belakangnya", "Official SUPES artwork: a masked man with a blue rifle and a laser-eyed supe flying behind him") },
  ],
};
