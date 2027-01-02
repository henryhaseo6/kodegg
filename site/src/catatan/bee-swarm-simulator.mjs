// Catatan KodeGG untuk Bee Swarm Simulator (Roblox, Onett; place 1537690962). Bahan: #game-news di Discord resminya (sampai 2 Jan 2027 07.39 UTC) dan wiki yang ditunjuk
// Discord itu sebagai wiki resminya (bee-swarm-simulator.fandom.com, dibaca lewat api.php 1 Jan 2027, fakta ditulis ulang dengan kalimat sendiri).
// Halaman topiknya di bee-swarm-topik.mjs, gambar susunan combo dari site/scripts/gambar-combo.mjs.
//
// Kode: wiki (27 Des 2026) menulis FOURtunate berakhir 25 Des 2026, serta kode tidak peka huruf besar-kecil dan boleh memakai spasi.
// Tahun lalu: Beesmas 25 Des 2025 sampai 8 Jun 2026. Akhir Beesmas 2026 belum diumumkan di #game-news; hitung mundur di dalam game
// pada 1 Jan 2027 17:38:52 UTC menunjukkan 58:12:21:08 = 1 Mar 2027 06.00 UTC (Honeyday Blessing 2:12:21:07 = 4 Jan 06.00 UTC). Onett biasa memperpanjangnya.
// Lima kode dicoba pemilik situs di dalam game 1 Jan 2027: worker/data/uji-lapangan.json.
// Honeyday x2 (aura x2) aktif sejak 2 Jan 2027, sampai 4 Jan 06.00 UTC ("Midnight on Sunday, CST"): sesudah itu ubah bagian "Yang sedang berlangsung" baris Honeyday di halaman Beesmas, dan fakta ringkasnya di bee-swarm-topik.mjs.
import { g, n } from "./bee-swarm-alat.mjs";
import { topik } from "./bee-swarm-topik.mjs";
const t = n;
const WIKI = "https://bee-swarm-simulator.fandom.com/wiki";
const NEWS = "https://discord.com/channels/427553293862961153/427560506832715796";

export default {
  halaman: {
    topik: t("Beesmas, Boss & Warna Hive", "Beesmas, Bosses & Hive Colours"),
    update: t(
      "Update Bee Swarm Simulator terbaru: Beesmas 2026, 204 Hive Combo, Anomaly, aura x2, dan riwayat update sebelumnya.",
      "The latest Bee Swarm Simulator updates: Beesmas 2026, 204 Hive Combos, Anomalies, the x2 aura and earlier updates.",
    ),
    panduan: t(
      "Panduan Bee Swarm Simulator: Beesmas 2026, Hive Combo, rute pemula, boss, Event Bee, planter, serta hive biru dan merah.",
      "Bee Swarm Simulator guide: Beesmas 2026, Hive Combos, beginner route, bosses, Event Bees, planters, blue and red hives.",
    ),
  },
  gambarMilik: "Onett",
  gambarAsal: t("dari halaman resminya di Roblox, serta screenshot pemain di Discord resminya", "comes from its official Roblox page and player screenshots on its official Discord"),
  diperbarui: "2027-01-02T10:22:00Z",
  revisi: [
    { waktu: "2027-01-02T10:22:00Z", di: ["panduan"], id: "Dibetulkan: Bee Bear sekarang punya quest 1 sampai 10 di server versi 631 ke atas, bukan 3 lagi.", en: "Corrected: Bee Bear now has quests 1 to 10 on servers version 631 and up, no longer just 3." },
    { waktu: "2027-01-02T10:22:00Z", di: ["beesmas"], id: "Dibetulkan: quest Bee Bear sudah sampai nomor 10. Ditambah: Honeyday x2 sedang aktif, dan NPC Onett memberi Present saat kamu klaim hive.", en: "Corrected: Bee Bear's quests now go up to number 10. Added: x2 Honeyday is active, and the Onett NPC gives you a Present when you claim your hive." },
    { waktu: "2027-01-01T17:56:00Z", di: ["panduan"], id: "Kode tersembunyi dicoba langsung di dalam game: Connoisseur dan Wax masih jalan, fourtunate sudah habis.", en: "Hidden codes tried in the game: Connoisseur and Wax still work, fourtunate has expired." },
    { waktu: "2027-01-01T17:56:00Z", di: ["beesmas"], id: "Akhir Beesmas menurut hitung mundur di dalam game: 1 Maret 2027.", en: "End of Beesmas according to the in-game timer: 1 March 2027." },
  ],
  ringkas: t(
    "Bee Swarm Simulator adalah game buatan Onett di Roblox. Kamu menetaskan bee, mengumpulkan pollen di field, mengubahnya jadi Honey, lalu membuka area dan quest baru. Sejak 25 Desember 2026 ada Beesmas 2026, 204 Hive Combo, dan tiga Anomaly.",
    "Bee Swarm Simulator is a Roblox game made by Onett. You hatch bees, collect pollen in fields, turn it into Honey, then unlock new areas and quests. Since 25 December 2026 it has Beesmas 2026, 204 Hive Combos and three Anomalies.",
  ),
  mendatang: [
    {
      sampai: "2027-01-04T06:00:00Z",
      id: ["Honeyday x2 sedang aktif", "Pollen dan Convert Rate x2 untuk semua pemain. Onett menulis event ini berlangsung sampai Minggu tengah malam waktu CST, yaitu 4 Januari pukul 13.00 WIB. Kerjakan quest pollen besar sebelum itu."],
      en: ["x2 Honeyday is active", "x2 Pollen and Convert Rate for all players. Onett wrote that it lasts until midnight on Sunday, CST, which is 4 January at 06:00 UTC. Work on your big pollen quests before then."],
    },
  ],
  ejaan: [],
  kreditGambar: t(
    "Gambar game dan ikonnya karya Onett. Ikonnya diambil dari wiki Bee Swarm Simulator, dan screenshot-nya dari pemain di Discord resminya atau dari KodeGG sendiri. Ketuk screenshot untuk ukuran penuh.",
    "The game art and icons are by Onett. The icons come from the Bee Swarm Simulator wiki, and the screenshots are from players on the official Discord or from KodeGG itself. Tap a screenshot to see it at full size.",
  ),
  ditolak: t(
    "Sebagian kode hanya untuk anggota grup Roblox Bee Swarm Simulator Club. Bergabung ke grup itu dulu, lalu coba lagi. Huruf besar-kecil tidak berpengaruh di game ini. Kode fourtunate sudah habis: kami mencobanya pada 1 Januari 2027.",
    "Some codes only work for members of the Bee Swarm Simulator Club group on Roblox. Join it, then try again. Capital letters make no difference in this game. fourtunate has expired: we tried it on 1 January 2027.",
  ),
  tabel: [
    {
      judul: t("Peluang telur dan jelly", "Egg and jelly odds"),
      ket: t(
        "Peluang rarity dari wiki game-nya. Semua telur biasa di sini juga punya peluang 0,4% menjadi Gifted, dan Star Jelly selalu Gifted.",
        "Rarity chances from the game's wiki. Every regular egg here also has a 0.4% chance to be Gifted, and a Star Jelly always is.",
      ),
      kolom: { id: ["Item", "Rare", "Epic", "Legendary", "Mythic"], en: ["Item", "Rare", "Epic", "Legendary", "Mythic"] },
      data: {
        id: [["Basic Egg (87% Basic Bee)", "10%", "2,5%", "0,5%", "0"], ["Silver Egg", "64,9%", "30%", "5%", "0,1%"], ["Gold Egg", "0", "79%", "20%", "1%"], ["Diamond Egg", "0", "0", "95%", "5%"], ["Royal Jelly", "70%", "27%", "3%", "0,004%"]],
        en: [["Basic Egg (87% Basic Bee)", "10%", "2.5%", "0.5%", "0"], ["Silver Egg", "64.9%", "30%", "5%", "0.1%"], ["Gold Egg", "0", "79%", "20%", "1%"], ["Diamond Egg", "0", "0", "95%", "5%"], ["Royal Jelly", "70%", "27%", "3%", "0.004%"]],
      },
    },
    {
      judul: t("Harga slot hive ke-26 sampai ke-50", "Hive slot prices, 26 to 50"),
      ket: t(
        "Dibeli di Mountain Top Shop. Kolom terakhir adalah total dari slot ke-26. Angkanya dibulatkan: jt = juta, M = miliar, T = triliun.",
        "Bought at the Mountain Top Shop. The last column is the running total from slot 26. Numbers are rounded.",
      ),
      kolom: { id: ["Slot", "Harga (Honey)", "Total"], en: ["Slot", "Price (Honey)", "Total"] },
      data: {
        id: [["26", "3 jt", "3 jt"], ["28", "14,6 jt", "25,3 jt"], ["30", "37,1 jt", "86,5 jt"], ["33", "110 jt", "330 jt"], ["35", "209 jt", "692 jt"], ["38", "509 jt", "1,87 M"], ["40", "895 jt", "3,44 M"], ["43", "4,55 M", "11,7 M"], ["45", "20,1 M", "41,1 M"], ["48", "285 M", "485 M"], ["50", "2,17 T", "3,42 T"]],
        en: [["26", "3M", "3M"], ["28", "14.6M", "25.3M"], ["30", "37.1M", "86.5M"], ["33", "110M", "330M"], ["35", "209M", "692M"], ["38", "509M", "1.87B"], ["40", "895M", "3.44B"], ["43", "4.55B", "11.7B"], ["45", "20.1B", "41.1B"], ["48", "285B", "485B"], ["50", "2.17T", "3.42T"]],
      },
    },
    {
      judul: t("Semua field: warna, syarat, dan Nectar", "Every field: colour, requirement and Nectar"),
      ket: t(
        "Nectar adalah jenis yang kamu dapat dari Planter di field itu. Ini berguna untuk quest yang meminta Nectar tertentu.",
        "Nectar is the type you get from a Planter in that field. Handy for quests that want a certain Nectar.",
      ),
      kolom: { id: ["Field", "Warna", "Bee", "Nectar"], en: ["Field", "Colour", "Bees", "Nectar"] },
      data: {
        id: [["Sunflower", "Putih", "0", "Satisfying"], ["Dandelion", "Putih", "0", "Comforting"], ["Mushroom", "Merah", "0", "Motivating"], ["Blue Flower", "Biru", "0", "Refreshing"], ["Clover", "Campuran", "0", "Invigorating"], ["Strawberry", "Merah", "5", "Refreshing"], ["Spider", "Putih", "5", "Motivating"], ["Bamboo", "Biru", "5", "Comforting"], ["Pineapple", "Putih", "10", "Satisfying"], ["Stump", "Biru", "10", "Motivating"], ["Cactus", "Campuran", "15", "Invigorating"], ["Pumpkin", "Putih", "15", "Satisfying"], ["Pine Tree", "Biru", "15", "Comforting"], ["Rose", "Merah", "15", "Motivating"], ["Mountain Top", "Merah dan biru", "25", "Invigorating"], ["Pepper", "Merah", "35", "Invigorating"], ["Coconut", "Putih", "35", "Refreshing"]],
        en: [["Sunflower", "White", "0", "Satisfying"], ["Dandelion", "White", "0", "Comforting"], ["Mushroom", "Red", "0", "Motivating"], ["Blue Flower", "Blue", "0", "Refreshing"], ["Clover", "Mixed", "0", "Invigorating"], ["Strawberry", "Red", "5", "Refreshing"], ["Spider", "White", "5", "Motivating"], ["Bamboo", "Blue", "5", "Comforting"], ["Pineapple", "White", "10", "Satisfying"], ["Stump", "Blue", "10", "Motivating"], ["Cactus", "Mixed", "15", "Invigorating"], ["Pumpkin", "White", "15", "Satisfying"], ["Pine Tree", "Blue", "15", "Comforting"], ["Rose", "Red", "15", "Motivating"], ["Mountain Top", "Red and blue", "25", "Invigorating"], ["Pepper", "Red", "35", "Invigorating"], ["Coconut", "White", "35", "Refreshing"]],
      },
    },
  ],
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman yang lebih rinci, dengan gambar dari dalam game dan susunan combo.", "More detailed pages, with pictures from the game and combo layouts."),
  },
  angka: [
    ...topik,
    {
      judul: t("Yang sedang berlangsung", "What's going on now"),
      ket: t("Keadaan per 2 Januari 2027, diurutkan dari yang paling mendesak.", "The state of things on 2 January 2027, most urgent first."),
      baris: [
        { nama: t("Honeyday x2 sedang aktif", "x2 Honeyday is active"), kelas: "beesmas", id: "Pollen dan Convert Rate x2 untuk semua orang, sampai 4 Januari. Aura-nya tidak bergantung pada kapan kamu klaim hive, jadi tidak bisa disimpan untuk nanti.", en: "x2 Pollen and Convert Rate for everyone, until 4 January. The aura doesn't depend on when you claim your hive, so you can't save it for later." },
        { nama: t("Present dari Onett", "A Present from Onett"), kelas: "beesmas", id: "Di server versi 632 ke atas, NPC Onett memberimu Present dan beberapa hal lain saat kamu klaim hive.", en: "On servers version 632 and up, the Onett NPC gives you a Present and some other things when you claim your hive." },
        { nama: t("Quest Bee Bear 1 sampai 10", "Bee Bear's quests 1 to 10"), kelas: "beesmas", id: "Sekarang tersedia di server versi 631 ke atas. Waktu Beesmas dimulai, Bee Bear baru punya 3 quest.", en: "Now available on servers version 631 and up. When Beesmas started, Bee Bear had only 3 quests." },
        { nama: "Beesmas 2026", kelas: "beesmas", id: "Bantu NPC menyelesaikan dekorasinya, lalu buka Gift Box. Kotak pertama terbuka di 3 quest, dan kotak untuk 12 quest berisi Mythic Egg.", en: "Help the NPCs finish their decorations, then open Gift Boxes. The first opens at 3 quests, and the one for 12 quests holds a Mythic Egg." },
        { nama: "Hive Combo", kelas: "hive-combos", id: "Susunan bee tertentu sekarang memberi bonus. Ada 204, dan beberapa quest Beesmas memintanya. Mulai dari combo yang bee-nya sudah kamu punya.", en: "Certain bee layouts now give bonuses. There are 204, and several Beesmas quests ask for them. Start with one whose bees you already own." },
        { nama: "Anomaly", kelas: "anomalies", id: "Tiga minigame di Bamboo, Sunflower, dan Rose Field. Hadiahnya Slot-Swapper, item yang kamu butuhkan untuk menyusun combo berikutnya.", en: "Three minigames in the Bamboo, Sunflower and Rose Fields. They pay Slot-Swappers, the item you need to arrange your next combo." },
      ],
    },
    {
      judul: t("Mulai dari mana", "Where to start"),
      ket: t("Pilih berdasarkan jumlah bee di hive-mu.", "Pick by the number of bees in your hive."),
      baris: [
        { nama: t("Di bawah 25 bee", "Under 25 bees"), kelas: "beginner", id: "Semua Honey untuk telur dan alat yang lebih murah dari telur berikutnya. Kerjakan quest Black Bear, Mother Bear, dan Panda Bear untuk telur gratis.", en: "Spend all your Honey on eggs, and on gear that costs less than the next egg. Do the quests of Black Bear, Mother Bear and Panda Bear for free eggs." },
        { nama: t("25 sampai 35 bee", "25 to 35 bees"), kelas: "beginner", id: "Beli slot hive di Mountain Top Shop sampai harganya melewati Porcelain Dipper (150 juta). Lalu kumpulkan jenis Gifted untuk Star Amulet.", en: "Buy hive slots at the Mountain Top Shop until one costs more than the Porcelain Dipper (150 million). Then collect Gifted types for your Star Amulet." },
        { nama: t("35 bee ke atas", "35 bees and up"), kelas: "beginner", id: "Mulai Spirit Bear, simpan 5 Diamond Egg untuk Diamond Mask, dan tetap campuran sampai Supreme Star Amulet.", en: "Start Spirit Bear, keep 5 Diamond Eggs for the Diamond Mask, and stay mixed until the Supreme Star Amulet." },
        { nama: t("Kembali sesudah lama berhenti?", "Back after a long break?"), id: "Coba kode aktif, ambil quest Beesmas, lalu lihat menu Hive Combo: bisa jadi hive lamamu sudah punya satu yang aktif.", en: "Try the active codes, take the Beesmas quests, then open the Hive Combos menu: your old hive may already have an active one." },
      ],
    },
    {
      judul: t("Kode yang tersembunyi di dalam game", "Codes hidden inside the game"),
      ket: t(
        "Onett menaruh beberapa kode di peta, bukan di Discord. Hadiahnya kecil, tapi kode ini sudah bertahan bertahun-tahun. Daftarnya dari wiki game-nya, per 27 Desember 2026. Connoisseur dan Wax masih jalan waktu kami coba pada 1 Januari 2027, walau sebagian situs lain menulisnya sudah mati.",
        "Onett placed some codes on the map instead of on Discord. The rewards are small, but these codes have lasted for years. The list comes from the game's wiki, as of 27 December 2026. Connoisseur and Wax still worked when we tried them on 1 January 2027, even though some other sites list them as expired.",
      ),
      baris: [
        { nama: t("Cara menukarnya", "How to redeem them"), id: "Tekan ikon gerigi di kiri atas. Kotak Promo Codes ada di bagian paling atas System Menu: ketik kodenya, lalu tekan Redeem.", en: "Press the gear icon in the top left. The Promo Codes box is at the very top of the System Menu: type the code, then press Redeem.",
          foto: [g("promo-codes", "Kotak Promo Codes. KodeGG di sini cuma contoh tulisan, bukan kode", "The Promo Codes box. KodeGG is only sample text here, not a code")] },
        { nama: "38217", id: "Angka di tas Onett, di balik gerbang 30 bee. Hadiahnya 5 tiket.", en: "The number on Onett's bag, behind the 30-bee gate. It gives 5 Tickets." },
        { nama: "Bopmaster", id: "Disebut Panda Bear di dialog penutupnya. Hadiahnya 5 tiket.", en: "Panda Bear says it in his closing dialogue. It gives 5 Tickets." },
        { nama: "Connoisseur", id: "Petunjuk \"Black Bear's Title\" di belakang Instant Converter. Hadiahnya 5 tiket.", en: "The clue \"Black Bear's Title\" behind the Instant Converter. It gives 5 Tickets." },
        { nama: "Crawlers", id: "Petunjuk \"Song Title\" di lantai sarang King Beetle. Hadiahnya 5 tiket.", en: "The clue \"Song Title\" on the floor of King Beetle's Lair. It gives 5 Tickets." },
        { nama: "Roof", id: "Tertulis di atap Red HQ, dekat sabit raksasa. Hadiahnya 5 tiket.", en: "Written on the roof of the Red HQ, near the giant scythe. It gives 5 Tickets." },
        { nama: "Wax", id: "Tertulis di salah satu gambar thumbnail game ini. Hadiahnya 5 tiket dan 5.000 Honey.", en: "Written in one of the game's thumbnail images. It gives 5 Tickets and 5,000 Honey." },
        { nama: "BeesBuzz123", id: "Diberi tahu Spirit Bear sesudah quest QR Quest. Hadiahnya 1 Cloud Vial, 5 Bitterberry, dan 10 Gumdrops.", en: "Spirit Bear tells you after her QR Quest. It gives 1 Cloud Vial, 5 Bitterberries and 10 Gumdrops." },
        { nama: "GumdropsForScience", id: "Disebut Science Bear saat quest Testing Teamwork. Hanya untuk anggota Bee Swarm Simulator Club, hadiahnya 15 Gumdrops.", en: "Science Bear mentions it during Testing Teamwork. For members of the Bee Swarm Simulator Club only, and it gives 15 Gumdrops.",
          foto: [g("kode-grup", "Pesan ini berarti kodenya masih aktif, tapi kamu belum bergabung dengan grupnya", "This message means the code is still active, but you haven't joined the group yet", true)] },
      ],
    },
    {
      judul: t("Jadwal boss dan mob", "Boss and mob timers"),
      ket: t("Gifted Vicious Bee memotong waktu tunggu mob sebesar 15%, kecuali Mondo Chick.", "A Gifted Vicious Bee cuts mob respawn times by 15%, except for Mondo Chick."),
      baris: [
        { nama: "King Beetle", kelas: "bosses", id: "Level 7, 2.500 darah, kembali tiap 24 jam. Peluang 1 banding 7 memberi King Beetle Amulet.", en: "Level 7, 2,500 health, back every 24 hours. It has a 1 in 7 chance to drop a King Beetle Amulet." },
        { nama: "Tunnel Bear", kelas: "bosses", id: "Level 9, 10.000 darah, kembali tiap 48 jam. Sentuhannya langsung mematikan, jadi terus bergerak maju.", en: "Level 9, 10,000 health, back every 48 hours. One touch kills you, so keep moving forward." },
        { nama: "Stump Snail", kelas: "bosses", id: "Level 6, 30.000.000 darah, kembali tiap 96 jam. Kerusakanmu tersimpan di antara sesi.", en: "Level 6, 30,000,000 health, back every 96 hours. Your damage is saved between sessions." },
        { nama: "Coconut Crab", kelas: "bosses", id: "Level 12, 250.000 darah, kembali tiap 36 jam. Dua pemain menyarankan bee level 11 atau 12 dulu.", en: "Level 12, 250,000 health, back every 36 hours. Two players suggest bees at level 11 or 12 first." },
        { nama: "Mondo Chick", kelas: "bosses", id: "Level 8, 300.000 darah, muncul tiap awal jam di Mountain Top Field. Semua orang di server menyerangnya bersama.", en: "Level 8, 300,000 health, spawns on the hour at the Mountain Top Field. Everyone on the server fights it together." },
        { nama: "Commando Chick", kelas: "bosses", id: "Levelnya naik mengikuti jumlah tangkapanmu, dan ia kembali tiap 30 menit. Tangkapan ke-50 memberi Mythic Egg.", en: "Its level rises with your captures, and it is back every 30 minutes. The 50th capture drops a Mythic Egg." },
      ],
    },
    {
      judul: t("Bonus Gifted dari Event Bee", "Gifted bonuses from Event Bees"),
      ket: t("Berlaku untuk seluruh hive. Pakai ini untuk memilih siapa yang mendapat Star Treat.", "These apply to your whole hive. Use them to decide who gets your Star Treat."),
      baris: [
        { nama: "Tabby Bee", kelas: "event-bees", id: "+50% Critical Power. Pilihan pertama menurut wiki dan kebanyakan pemain.", en: "+50% Critical Power. The first pick according to the wiki and most players." },
        { nama: "Vicious Bee", kelas: "event-bees", id: "Mob kembali 15% lebih cepat. Cocok kalau kamu sedang mengejar quest Polar Bear.", en: "Mobs respawn 15% faster. A good fit while you work on Polar Bear's quests." },
        { nama: "Photon Bee", kelas: "event-bees", id: "+5% Instant Conversion.", en: "+5% Instant Conversion." },
        { nama: "Festive Bee", kelas: "event-bees", id: "x1,25 Convert Rate di hive.", en: "x1.25 Convert Rate at the hive." },
        { nama: "Puppy Bee", kelas: "event-bees", id: "+20% Bond dari treat. Menguntungkan saat kamu mulai menaikkan semua bee ke level 15 dan lebih.", en: "+20% Bond from treats. It pays off once you start raising all your bees to level 15 and up." },
        { nama: t("Cobalt dan Crimson Bee", "Cobalt and Crimson Bee"), kelas: "event-bees", id: "Masing-masing +15% Instant Blue Conversion dan +15% Instant Red Conversion. Tunggu sampai hive-mu satu warna.", en: "+15% Instant Blue Conversion and +15% Instant Red Conversion. Wait until your hive is one colour." },
      ],
    },
    {
      judul: t("Pertanyaan yang sering muncul", "Common questions"),
      ket: t("Diambil dari pertanyaan yang berulang di Discord resminya.", "Taken from questions that keep coming back on the official Discord."),
      baris: [
        { nama: t("Kapan Beesmas berakhir?", "When does Beesmas end?"), kelas: "beesmas", id: "Hitung mundur di dalam game berakhir pada 1 Maret 2027. Onett bisa memperpanjangnya: Beesmas sebelumnya baru selesai 8 Juni 2026.", en: "The in-game timer runs out on 1 March 2027. Onett may extend it: the previous Beesmas only ended on 8 June 2026." },
        { nama: t("Kapan quest Bee Bear berikutnya?", "When do the next Bee Bear quests come?"), id: "Quest 1 sampai 10 sudah ada sejak 2 Januari 2027, di server versi 631 ke atas. Quest sesudah itu belum diumumkan. Di musim lalu quest-nya keluar dalam tiga gelombang: 27 Desember, 16 Januari, dan 23 April.", en: "Quests 1 to 10 have been out since 2 January 2027, on servers version 631 and up. Nothing is announced beyond those. Last season they came in three waves: 27 December, 16 January and 23 April." },
        { nama: t("Bisakah satu bee dipakai di dua combo?", "Can one bee be in two combos?"), kelas: "hive-combos", id: "Tidak. Tiap bee hanya dihitung untuk satu combo.", en: "No. Each bee counts for one combo only." },
        { nama: t("Kenapa goo tidak bisa critical?", "Why doesn't goo crit?"), id: "Memang begitu sejak Mei 2018, kata Onett pada 30 Desember, dan tidak ada yang diubah. Keterangannya akan ditambahkan di System stats.", en: "It has worked that way since May 2018, Onett said on 30 December, and nothing was changed. A note will be added to the System stats." },
        { nama: t("Apa yang hilang saat mati?", "What do I lose when I die?"), id: "Mati membuat pollen di tasmu hilang, tapi Honey, item, dan bee-mu aman.", en: "You lose the pollen in your bag, but your Honey, items and bees are safe." },
        { nama: t("Ada tautan game yang mencurigakan?", "Seen a suspicious game link?"), id: "Pada 29 Desember Onett memperingatkan bahwa masuk ke game Roblox yang salah mungkin bisa membahayakan PC. Roblox belum mengonfirmasinya. Periksa ID-nya sebelum mengklik: Bee Swarm Simulator memakai 1537690962.", en: "On 29 December Onett warned that joining the wrong Roblox experience might harm your PC. Roblox hadn't confirmed it. Check the ID before you click: Bee Swarm Simulator is 1537690962." },
      ],
    },
  ],
  panduan: {
    ket: t("Wiki ini disebut di Discord resminya dan ditulis oleh komunitas. Berbahasa Inggris, dan isi update baru masih dilengkapi.", "This wiki is named on the official Discord and written by the community. Its pages on the new update are still being filled in."),
    daftar: [
      { nama: "Bee Swarm Simulator Wiki", oleh: t("komunitas", "the community"), waktu: "2027-01", url: `${WIKI}/Bee_Swarm_Simulator_Wiki`, kelas: ["beesmas", "hive-combos", "anomalies", "beginner", "bosses", "event-bees", "planters-nectar", "blue-hive", "red-hive"], id: "angka, quest, item, dan ikon di halaman ini", en: "the numbers, quests, items and icons on this page" },
      { nama: "Hive Combo", oleh: t("komunitas", "the community"), waktu: "2027-01", url: `${WIKI}/Hive_Combo`, kelas: ["hive-combos", "anomalies"], id: "daftar lengkap 204 combo", en: "the full list of 204 combos" },
      { nama: "Anomaly", oleh: t("komunitas", "the community"), waktu: "2026-12", url: `${WIKI}/Anomaly`, kelas: ["anomalies"], id: "hadiah tiap rank", en: "the rewards of every rank" },
      { nama: "Beesmas", oleh: t("komunitas", "the community"), waktu: "2027-01", url: `${WIKI}/Beesmas`, kelas: ["beesmas"], id: "quest, Gift Box, dan katalognya", en: "its quests, Gift Boxes and catalog" },
      { nama: "Mobs", oleh: t("komunitas", "the community"), waktu: "2026-12", url: `${WIKI}/Mobs`, kelas: ["bosses"], id: "level, darah, dan waktu kembali tiap mob", en: "level, health and respawn time of every mob" },
      { nama: "Event Bees", oleh: t("komunitas", "the community"), waktu: "2026-12", url: `${WIKI}/Bees/Event`, kelas: ["event-bees"], id: "statistik dan kemampuan tiap Event Bee", en: "the stats and abilities of every Event Bee" },
      { nama: "Planter", oleh: t("komunitas", "the community"), waktu: "2026-12", url: `${WIKI}/Planter`, kelas: ["planters-nectar"], id: "hadiah tiap planter di tiap field", en: "what each planter drops in each field" },
      { nama: "Passive Abilities", oleh: t("komunitas", "the community"), waktu: "2026-12", url: `${WIKI}/Passive_Abilities`, kelas: ["blue-hive", "red-hive"], id: "Pop Star, Scorching Star, dan passive lainnya", en: "Pop Star, Scorching Star and the other passives" },
      { nama: "Nectar", oleh: t("komunitas", "the community"), waktu: "2026-12", url: `${WIKI}/Nectar`, kelas: ["planters-nectar"], id: "bonus tiap jenis Nectar", en: "the bonuses of every Nectar type" },
    ],
  },
  lain: [
    {
      id: ["Bergabung ke Bee Swarm Simulator Club", "Grup Roblox resminya gratis. Anggotanya bisa memakai Honey Dispenser dan kode khusus anggota, dan satu quest Science Bear memintanya."],
      en: ["Join the Bee Swarm Simulator Club", "The official Roblox group is free. Members can use the Honey Dispenser and the members-only codes, and one Science Bear quest needs it."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/bee",
    id: ["Dirangkum dari pengumuman Onett di", "Discord resmi Bee Swarm Simulator"],
    en: ["Summarised from Onett's announcements on the", "official Bee Swarm Simulator Discord"],
  },
  update: [
    { waktu: "2027-01-02T07:39:11Z", kode: [], url: `${NEWS}/1588823960571617281`,
      id: ["Honeyday x2 aktif", "Honeyday x2 yang dijanjikan Onett sudah berjalan untuk semua pemain, sampai Minggu tengah malam waktu CST. Di WIB itu sudah 4 Januari."],
      en: ["x2 Honeyday is live", "The x2 Honeyday that Onett promised is running for all players, until midnight on Sunday, CST. In UTC that is already 4 January."] },
    { waktu: "2027-01-02T06:42:48Z", kode: [], url: `${NEWS}/1588809774806466561`,
      id: ["Present dari Onett saat klaim hive", "Di server versi 632 ke atas, NPC Onett memberimu Present dan beberapa hal lain saat kamu klaim hive."],
      en: ["A Present from Onett when you claim your hive", "On servers version 632 and up, the Onett NPC gives you a Present and some other things when you claim your hive."] },
    { waktu: "2027-01-02T00:10:00Z", kode: [], url: `${NEWS}/1588710922564804629`,
      id: ["Quest Bee Bear 1 sampai 10", "Di server versi 631 ke atas, Bee Bear punya quest 1 sampai 10."],
      en: ["Bee Bear's quests 1 to 10", "On servers version 631 and up, Bee Bear has quests 1 to 10."],
      rincian: {
        id: ["Beequip Case Slot: naik menjadi 15 kalau kamu sudah menamatkan quest ke-16 Dapper Bear", "Quest Dapper Bear berikutnya: 2 slot itu nanti berasal dari quest barunya, dan kamu mendapat hadiah yang berbeda dari pemain baru"],
        en: ["Beequip Case Slots: brought up to 15 if you have completed Dapper Bear's 16th quest", "Future Dapper Bear quests: those 2 slots will come from the new quests instead, and you'll get a different reward from new players"],
      } },
    { waktu: "2026-12-30T22:36:00Z", kode: [], url: `${NEWS}/1587962542007787735`,
      id: ["Goo tidak terkena critical, dan itu tetap", "Onett menjawab laporan pemain: goo tidak bertambah dari critical hit, dan begitu sejak Mei 2018. Mengubahnya akan membuat hive goo mendadak terlalu kuat."],
      en: ["Goo doesn't crit, and that stays", "Onett answered player reports: goo isn't increased by critical hits, and hasn't been since May 2018. Changing that would make goo hives suddenly far too strong."],
      rincian: {
        id: ["System stats: akan diberi keterangan soal ini"],
        en: ["System stats: will get a note about it"],
      } },
    { waktu: "2026-12-26T21:49:00Z", kode: [], url: `${NEWS}/1586501248465768520`,
      id: ["Aura x1,25 seminggu, lalu x2", "Aura x1,25 Pollen dan Convert Rate aktif untuk seminggu, mulai dari server versi 629. Sabtu dan Minggu, 2 dan 3 Januari 2027, menjadi x2."],
      en: ["A week of x1.25 aura, then x2", "An aura of x1.25 Pollen and Convert Rate is on for a week, starting with servers on version 629. On Saturday and Sunday, 2 and 3 January 2027, it becomes x2."],
      rincian: {
        id: ["Berlaku untuk semua orang di waktu yang sama, tidak bergantung pada kapan kamu klaim hive"],
        en: ["It applies to everyone at the same time, no matter when you claim your hive"],
      } },
    { waktu: "2026-12-25T17:44:00Z", kode: [], url: `${NEWS}/1586077100136202331`,
      id: ["Perbaikan quest Galentine", "Quest Galentine milik Spirit Bear bisa diambil di server versi 628 ke atas."],
      en: ["Galentine quest fix", "Spirit Bear's Galentine quest can be claimed in servers on version 628 or newer."],
      rincian: {
        id: ["Questnya tetap aktif di server lama, hanya tidak terlihat", "Bug quest lama Sun Bear yang membuat NPC tidak memberi quest sudah dibetulkan"],
        en: ["The quest stays active in old servers, it just isn't visible", "Fixed the bug where old Sun Bear quests stopped NPCs from giving quests"],
      } },
    { waktu: "2026-12-25T16:09:00Z", besar: true, kode: [], url: `${NEWS}/1586053251315404861`,
      id: ["Beesmas 2026, Hive Combo, dan Anomaly", "Event musim dingin kembali bersama dua fitur baru terbesar tahun ini. Rinciannya dari wiki game-nya."],
      en: ["Beesmas 2026, Hive Combos and Anomalies", "The winter event is back with the two biggest new features of the year. Details come from the game's wiki."],
      rincian: {
        id: ["Beesmas 2026: quest dekorasi, Gift Box, Present, Ornament, dan katalog Bee Bear", "Quest Bee Bear: 3 dulu, sisanya menyusul", "Hive Combo: 204 susunan bee dengan bonus, sebagian memberi lob", "Badge Hive Combo: 5, 20, 50, 100, dan 200 combo", "Anomaly: Sunflower Beams, Bamboo Shoots, dan Rosebud Brambles", "Slot-Swapper: menukar posisi dua bee", "Rune Shard: memulai Anomaly tanpa rune", "Escaped Ants: mob baru yang menjatuhkan Neonberry", "Robo Bear Challenge: upgrade Autocomplete, DDoS, dan Monetize", "Vicious Bee: pasif Stinger Seeker, Stinger lebih murah 2 tiket, atau 3 kalau Gifted", "Auto-Jelly: bisa mengejar beberapa jenis bee dan Mutation tertentu, tanpa batas 1 juta", "Quest: bisa disematkan di layar", "Inventory: tampilan kotak-kotak dan View Hive", "Tutorial: kini interaktif, dengan telur bee dan Royal Jelly", "King Beetle: drop-nya bertambah, dan Amulet-nya punya stat baru. Tunnel Bear juga berubah, tanpa rincian di wiki"],
        en: ["Beesmas 2026: decoration quests, Gift Boxes, Presents, Ornaments and Bee Bear's Catalog", "Bee Bear's quests: 3 for now, more to follow", "Hive Combos: 204 bee layouts with bonuses, some of which give lobs", "Hive Combo badges: 5, 20, 50, 100 and 200 combos", "Anomalies: Sunflower Beams, Bamboo Shoots and Rosebud Brambles", "Slot-Swapper: swaps the position of two bees", "Rune Shards: start an Anomaly without a rune", "Escaped Ants: a new mob that drops Neonberries", "Robo Bear Challenge: the Autocomplete, DDoS and Monetize upgrades", "Vicious Bee: the Stinger Seeker passive, making Stingers 2 Tickets cheaper, or 3 if Gifted", "Auto-Jelly: can chase several bee types and chosen Mutations, without the 1 million limit", "Quests: can be pinned to your screen", "Inventory: a grid view, plus View Hive", "Tutorial: now interactive, with a bee egg and a Royal Jelly", "King Beetle: more possible drops, and new stats on its Amulet. Tunnel Bear changed too, without details on the wiki"],
      } },
    { waktu: "2026-11-21T12:00:00Z", kode: [], url: `${WIKI}/Updates`,
      id: ["Toko dan Auto-Jelly lebih nyaman", "Kamu bisa mengetik jumlah langsung di beberapa toko. Tanggal dan isinya dari wiki game-nya."],
      en: ["Easier shops and Auto-Jelly", "You can type an amount in several shops. The date and details come from the game's wiki."],
      rincian: {
        id: ["Ketik jumlah: di Treat Shop, Royal Jelly Shop, Blender, dan Wind Shrine", "Auto-Jelly: opsi Until Bee Type", "Star Egg: peluangnya ditampilkan sesuai isi hive-mu"],
        en: ["Type an amount: in the Treat Shop, Royal Jelly Shop, Blender and Wind Shrine", "Auto-Jelly: an Until Bee Type option", "Star Eggs: the odds shown now depend on your hive"],
      } },
    { waktu: "2026-06-08T12:00:00Z", kode: [], url: `${WIKI}/Updates`,
      id: ["Beesmas 2025 berakhir", "Event-nya dihapus sesudah Onett memperpanjangnya satu minggu. Yang menamatkan quest Bee Bear mendapat BBM's Apology."],
      en: ["Beesmas 2025 ends", "The event was removed after Onett extended it by one week. Players who finished Bee Bear's quests got BBM's Apology."] },
    { waktu: "2026-04-23T12:00:00Z", besar: true, kode: [], url: `${WIKI}/Updates`,
      id: ["5 quest terakhir Bee Bear", "Menamatkannya memberi Petal Cub, skin Cub Buddy baru."],
      en: ["Bee Bear's last 5 quests", "Finishing them gives the Petal Cub, a new Cub Buddy skin."],
      rincian: {
        id: ["Beesmas: diperpanjang sampai akhir Mei", "Quest Bee Bear ke-14: syaratnya diringankan"],
        en: ["Beesmas: extended to the end of May", "Bee Bear's 14th quest: easier requirements"],
      } },
    { waktu: "2026-01-29T12:00:00Z", kode: [], url: `${WIKI}/Updates`,
      id: ["Syarat baru Sticker Printer", "Akun Roblox harus berumur minimal 7 hari dan menjadi anggota Bee Swarm Simulator Club."],
      en: ["New Sticker Printer rules", "Your Roblox account must be at least 7 days old and a member of the Bee Swarm Simulator Club."],
      rincian: {
        id: ["30 Januari: syarat badge ditambahkan di Sticker Printer", "30 Januari: bug frog yang membeku dan pemain yang terlempar keluar dibetulkan"],
        en: ["30 January: badge requirements added to the Sticker Printer", "30 January: fixed frozen frogs and a bug that kicked players"],
      } },
    { waktu: "2026-01-16T12:00:00Z", besar: true, kode: [], url: `${WIKI}/Updates`,
      id: ["5 quest Bee Bear dan perubahan alat", "Gelombang kedua quest Bee Bear, ditambah perbaikan pollen dari alat."],
      en: ["5 Bee Bear quests and tool changes", "The second wave of Bee Bear's quests, plus a fix to pollen from tools."],
      rincian: {
        id: ["Dapper Bear: quest ke-16", "Carpenter Bee: bonus Gifted menjadi x1,25 pollen dari alat, dulu +25%", "Alat: bug yang kadang menghitung pengali pollen dua kali dibetulkan", "Katalog Bee Bear: sticker bintang untuk quest Onett, 10.000 Snowflake"],
        en: ["Dapper Bear: a 16th quest", "Carpenter Bee: the Gifted bonus becomes x1.25 pollen from tools, was +25%", "Tools: fixed a bug that sometimes applied the pollen multiplier twice", "Bee Bear's Catalog: the star stickers for Onett's quest, 10,000 Snowflakes"],
      } },
    { waktu: "2025-12-25T12:00:00Z", besar: true, kode: [], url: `${WIKI}/Updates`,
      id: ["Beesmas 2025 dan Bloom", "Mob pasif baru bernama Bloom memberi petal dan buff saat dipecahkan."],
      en: ["Beesmas 2025 and Blooms", "A new passive mob, the Bloom, gives petals and buffs when popped."],
      rincian: {
        id: ["Bloom Shaker: memunculkan Bloom di field-mu", "Offline Voucher: Planter dan Blender tetap berjalan sampai 24 jam saat kamu offline", "Ticket Voucher: 100 tiket tiap 24 jam", "27 Desember: quest Bee Bear dan Honeyday x2 selama 48 jam"],
        en: ["Bloom Shaker: spawns Blooms in your field", "Offline Voucher: Planters and the Blender keep running for up to 24 hours while you are offline", "Ticket Voucher: 100 Tickets every 24 hours", "27 December: Bee Bear's quests and 48 hours of x2 Honeyday"],
      } },
  ],
};
