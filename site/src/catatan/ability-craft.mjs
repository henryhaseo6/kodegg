// Catatan KodeGG untuk Ability Craft (Roblox, grup hella aura). Bahan: #codes, #updates, #game-announcements, #server-announcements,
// #info, dan #rules Discord resminya (6 sampai 22 Des 2026, diekspor pemilik situs 22 Des 2026), serta deskripsi, event, galeri, dan
// badge resminya di Roblox (API publik, 22 Des 2026). Season 1 Ranked: #game-announcements 25 Des 2026 19.01 UTC, "13 days left" dari gambarnya.
//
// Baru lima update yang tercatat, jadi catatannya tampil di halaman kode saja, tanpa halaman Update dan Panduan sendiri. Update 12 Des
// tak dirinci di Discord: isinya cuma dari pengumuman sehari sebelumnya dan badge yang dibuat hari itu. Jumlah ability per jumlah
// fundamental = hitungan sendiri (campuran 2 atau 3 yang berbeda), cocok dengan angka developer: 13 → 364, Mind → +91, 14 → 455.
// Sengaja TIDAK ditulis: harga Robux, giveaway, nama pengurus dan pemain, dan foto orang di dinding kode (gambarnya dipotong).
// Resep ability cuma ditautkan. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const gbr = (nama, id, en) => ({ src: `/assets/catatan/ability-craft/${nama}.webp`, w: 768, h: 432, id, en });

export default {
  diperbarui: "2026-12-26T02:27:00Z",
  ringkas: t(
    "Ability Craft adalah game bertarung di Roblox dari grup hella aura. Kamu mencampur sampai 3 fundamental, seperti Heat, Wind, Time, dan Shadow, menjadi satu ability, lalu memakainya di arena. Pukulan yang kena memberi Hits, dan Hits dipakai untuk membuka fundamental baru. Gamenya dibuat awal Oktober 2026 dan sudah dikunjungi lebih dari 33 juta kali. Kodenya memberi Hype Pack.",
    "Ability Craft is a fighting game on Roblox by the group hella aura. You mix up to 3 fundamentals, such as Heat, Wind, Time and Shadow, into one ability and take it into the arena. Landing attacks earns Hits, and Hits unlock new fundamentals. The game was created in early October 2026 and has passed 33 million visits. Its codes give Hype Packs.",
  ),
  mendatang: [
    {
      sampai: "2026-12-26T19:12:00Z",
      id: ["HYPE26 berakhir sekitar 27 Desember, 02.12 WIB", "Dihitung dari panel kode yang ditunjukkan developer pada 20 Desember. Isinya 5 Hype Pack gratis."],
      en: ["HYPE26 ends around 26 December, 19:12 UTC", "Worked out from the code panel the developer showed on 20 December. It gives 5 free Hype Packs."],
    },
    {
      sampai: "2027-01-08T19:01:00Z",
      id: ["Season 1 Ranked berakhir sekitar 8 atau 9 Januari", "Dimulai 26 Desember, 02.01 WIB. Tanggal akhirnya dihitung dari tulisan \"13 days left\" di gambar developer saat season ini dibuka."],
      en: ["Ranked Season 1 ends around 7 or 8 January", "It began on 25 December, 19:01 UTC. The end date is worked out from the \"13 days left\" in the developer's image when the season opened."],
    },
    {
      sampai: "2026-12-27T06:00:00Z",
      id: ["Update besar hari Sabtu, 26 Desember", "Diumumkan developer pada 24 Desember. Isi dan jamnya belum disebut."],
      en: ["A big update on Saturday, 26 December", "The developer announced it on 24 December. What it brings and the time have not been shared."],
    },
  ],
  ejaan: [
    { kode: "HYPE26", id: "HYPE huruf besar semua, langsung disambung angka 26", en: "HYPE in capitals, followed directly by the number 26" },
    { kode: "Christmas", id: "C huruf besar, sisanya huruf kecil", en: "a capital C, the rest in lowercase" },
  ],
  ditolak: t(
    "Kotak kodenya ada di Shop, tombol di kiri bawah layar. Gulir sampai paling bawah untuk menemukannya.",
    "The code box is in the Shop, the button at the bottom left of the screen. Scroll all the way down to find it.",
  ),
  gambarJudul: t("Crafting, dinding kode, dan monster kado", "Crafting, the code wall and the present monster"),
  gambar: [
    gbr("crafting", "Dua atau tiga fundamental dicampur menjadi satu ability. Gambar promosi resmi hella aura.", "Two or three fundamentals make one ability. Official promo art by hella aura."),
    gbr("dinding-kode", "Petunjuk kode tersembunyi di dinding lobby. Dari screenshot developer, 20 Desember 2026.", "The hidden code clue on the lobby wall. From the developer's screenshot, 20 December 2026."),
    gbr("monster-kado", "Monster kado Natal yang dibagikan developer pada 20 Desember 2026. Katanya, monster ini muncul saat ia ada di servermu.", "The Christmas present monster the developer shared on 20 December 2026. They said you will see it when they are in your server."),
  ],
  angka: [
    {
      judul: t("Berapa ability yang bisa kamu buat", "How many abilities you can craft"),
      ket: t(
        "Tiap 2 atau 3 fundamental yang berbeda menghasilkan satu ability. Hitungannya cocok dengan angka developer: 364 ability dari 13 fundamental, lalu 91 lagi saat Mind datang. Makin banyak yang sudah kamu punya, makin besar tambahan dari satu fundamental baru. Resepnya ada di",
        "Every set of 2 or 3 different fundamentals makes one ability. The maths matches the developer's numbers: 364 abilities from 13 fundamentals, then 91 more when Mind arrived. The more you own, the more one new fundamental adds. Recipes are in the",
      ),
      tautan: { url: t("https://progameguides.com/roblox/roblox-ability-craft-recipe-list-hella-aura-all-abilities/", "https://progameguides.com/roblox/roblox-ability-craft-recipe-list-hella-aura-all-abilities/"), id: "daftar yang dibagikan di Discord resminya", en: "list shared on the official Discord" },
      baris: [
        { nama: t("3 fundamental", "3 fundamentals"), id: "4 ability", en: "4 abilities" },
        { nama: t("5 fundamental", "5 fundamentals"), id: "20 ability", en: "20 abilities" },
        { nama: t("8 fundamental", "8 fundamentals"), id: "84 ability", en: "84 abilities" },
        { nama: t("10 fundamental", "10 fundamentals"), id: "165 ability", en: "165 abilities" },
        { nama: t("12 fundamental", "12 fundamentals"), id: "286 ability", en: "286 abilities" },
        { nama: t("Semua 14", "All 14"), id: "455 ability. Di luar itu ada 15 ability khusus yang dibeli dengan Robux.", en: "455 abilities. On top of that, 15 special ones are sold for Robux." },
      ],
    },
    {
      judul: t("Fundamental yang paling sering dibuka", "The most unlocked fundamentals"),
      ket: t(
        "Jumlah pemain yang mendapat badge-nya, 22 Desember 2026. Makin ke bawah, makin sedikit yang sudah membukanya. Fundamental lain, termasuk Mind, belum punya badge.",
        "How many players have earned each badge, 22 December 2026. The further down, the fewer have unlocked it. The other fundamentals, Mind included, have no badge yet.",
      ),
      baris: [
        { nama: "Heat", id: "4,8 juta", en: "4.8 million" },
        { nama: "Pull", id: "4,2 juta", en: "4.2 million" },
        { nama: "Time", id: "3,7 juta", en: "3.7 million" },
        { nama: "Cold", id: "2,9 juta", en: "2.9 million" },
        { nama: "Charge", id: "2,0 juta", en: "2.0 million" },
        { nama: "Mass", id: "1,1 juta", en: "1.1 million" },
        { nama: "Self", id: "538 ribu", en: "538 thousand" },
        { nama: "Zone", id: "200 ribu", en: "200 thousand" },
        { nama: "Space", id: "63 ribu", en: "63 thousand" },
        { nama: "Shadow", id: "14 ribu", en: "14 thousand" },
        { nama: "Master of Elements", id: "Baru 11 ribu pemain yang membuka semua fundamental.", en: "Only 11 thousand players have unlocked every fundamental." },
      ],
    },
    {
      judul: t("Cara mendapat Hype Pack gratis", "How to get free Hype Packs"),
      ket: t("Dari update 19 Desember 2026. Isinya lebih dari 90 kill effect dan beberapa emote, dalam 4 rarity: Common, Rare, Legendary, dan Mythic.", "From the 19 December 2026 update. They hold more than 90 kill effects and some emotes, in 4 rarities: Common, Rare, Legendary and Mythic."),
      baris: [
        { nama: t("Semua pemain", "Everyone"), id: "1 pack gratis untuk semua pemain.", en: "1 free pack for every player." },
        { nama: "Hits", id: "Sampai 3 pack sehari, cukup dengan mengumpulkan Hits.", en: "Up to 3 packs a day, just by earning Hits." },
        { nama: t("Menang", "Winning"), id: "Kemenangan di Rivals dan Ranked punya peluang memberi pack tambahan.", en: "Rivals and Ranked wins have a chance to give more." },
        { nama: "Ranked", id: "Sampai 10 pack di akhir season, menurut rank terbaikmu.", en: "Up to 10 packs at the end of a season, based on your best rank." },
        { nama: t("Kode", "Codes"), id: "HYPE26 memberi 5 pack, dan Christmas memberi 4 pack MYTHIC.", en: "HYPE26 gives 5 packs, and Christmas gives 4 MYTHIC packs." },
      ],
    },
    {
      judul: t("Rivals Ranked", "Rivals Ranked"),
      ket: t("Pertarungan 1v1 dengan peringkat, mulai 19 Desember 2026.", "Ranked 1v1 matches, live since 19 December 2026."),
      baris: [
        { nama: t("Urutan rank", "Rank order"), id: "Bronze, Silver, Gold, Platinum, Diamond, lalu Champion.", en: "Bronze, Silver, Gold, Platinum, Diamond, then Champion." },
        { nama: "Unranked", id: "Mainkan 5 pertandingan untuk mendapat rank.", en: "Play 5 matches to get your rank." },
        { nama: "Trophies", id: "Menang menambah trophy. Terlalu sering kalah membuatmu turun rank.", en: "Winning adds trophies. Lose too many and you drop a rank." },
        { nama: "Map", id: "Sebelum tiap pertandingan, kamu bisa mem-ban satu map.", en: "You can ban one map before every match." },
        { nama: "Champion", id: "Champion teratas mendapat nomor peringkat di badge-nya.", en: "The top Champions get their number on their badge." },
      ],
    },
    {
      judul: t("Clan", "Clans"),
      ket: t("Clan dirombak pada 19 Desember 2026.", "Clans were overhauled on 19 December 2026."),
      baris: [
        { nama: "Clan Level", id: "Sampai level 16, dan bingkai clan-mu makin bagus.", en: "Up to level 16, with a better border along the way." },
        { nama: "Clan Bank", id: "Semua anggota bisa menyumbang Clan Points.", en: "Every member can donate Clan Points." },
        { nama: "Clan Upgrades", id: "Sampai 50 anggota, contract tambahan, warna tag, shop yang lebih besar, dan nama rank sendiri.", en: "Up to 50 members, extra contracts, tag colors, a bigger shop and custom rank names." },
        { nama: "Clan Shop", id: "Menjual Hype Pack, kill effect, emote, dan title.", en: "Sells Hype Packs, kill effects, emotes and titles." },
        { nama: t("Liga", "Leagues"), id: "10 clan teratas naik, dan 10 terbawah turun.", en: "The top 10 clans move up and the bottom 10 move down." },
        { nama: t("Main bareng", "Playing together"), id: "Kamu bisa melihat anggota yang online dan menyusul ke servernya. Kalau tidak mau disusul, klik player card-mu untuk mematikannya.", en: "You can see which members are online and join them. Click your player card to turn joins off." },
      ],
    },
  ],
  lain: [
    {
      id: ["Kode tersembunyi di lobby", "Sejak 20 Desember 2026 ada kode kedua yang tidak ditulis di Discord. Kamu harus mencarinya sendiri. Dari gambar di dinding lobby, caranya terlihat seperti ini: cari 5 batu bersimbol dan sentuh satu per satu untuk mendapat hurufnya, lalu susun menurut urutan simbol di dinding: mata berkaki, spiral, hewan berkaki empat, garis zigzag, dan segitiga mirip tenda. Developer mengingatkan jangan keluar lalu masuk lagi setelah membaca hurufnya, karena hurufnya bisa hilang. Perbaikannya dijanjikan hari itu juga."],
      en: ["The hidden code in the lobby", "Since 20 December 2026 there is a second code that was never written on Discord. You have to hunt for it. Going by the drawings on the lobby wall, it seems to work like this: find 5 stones with symbols and touch each one for its letter, then put the letters in the order of the symbols on the wall: an eye with legs, a spiral, a four-legged animal, a zigzag, and a triangle like a tent. The developer warned not to rejoin after reading the letters, because they may disappear. A fix was promised the same day."],
    },
    {
      id: ["Apa yang bisa membuatmu kena ban?", "Exploit dalam bentuk apa pun berakibat ban IP permanen tanpa banding, begitu juga menghindari ban dengan akun lain. Memanfaatkan bug dengan sengaja berakibat ban sampai 2 minggu."],
      en: ["What can get you banned?", "Any kind of exploiting means a permanent IP ban with no appeal, and so does dodging a ban on another account. Abusing bugs on purpose can mean a ban of up to 2 weeks."],
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/YmKMpDZZwQ",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Ability Craft"],
    en: ["Summarised from the announcements on the", "official Ability Craft Discord"],
  },
  update: [
    { waktu: "2026-12-20T19:47:34Z", kode: [],
      id: ["Kode tersembunyi", "Kode baru disembunyikan di lobby. Pemain harus mencari sendiri hurufnya, dan hadiahnya tidak disebut."],
      en: ["A hidden code", "A new code was hidden in the lobby. Players have to find its letters themselves, and the reward was not named."] },
    { waktu: "2026-12-20T16:37:38Z", kode: [],
      id: ["Patch kecil", "Kamu bisa melihat anggota clan yang online dan menyusul mereka. Tampilan Ranked banyak diubah, dan beberapa bug diperbaiki."],
      en: ["A small patch", "You can see which clan members are online and join them. The ranked UI changed a lot, and some bugs were fixed."] },
    { waktu: "2026-12-19T23:27:46Z", besar: true, kode: ["HYPE26"],
      id: ["Ranked Update", "Rivals Ranked dengan Season 0, Hype Pack berisi lebih dari 90 kill effect, dan fundamental Mind dengan 91 ability baru. Clan dirombak, dan ada 4 emote baru: Jungle Jig, Ultimate Life Form, Bizarre Groove, dan Chair-sama."],
      en: ["Ranked Update", "Rivals Ranked with Season 0, Hype Packs with more than 90 kill effects, and the Mind fundamental with 91 new abilities. Clans were overhauled, and there are 4 new emotes: Jungle Jig, Ultimate Life Form, Bizarre Groove and Chair-sama."] },
    { waktu: "2026-12-12T18:58:48Z", besar: true, kode: [],
      id: ["Hits 2x dan badge pertama", "Update 12 Desember, dijanjikan sebagai update besar dengan gameplay baru dan Hits 2x selama admin abuse. Sebanyak 16 badge pertamanya juga dibuat hari itu. Rincian lainnya tidak ditulis di Discord."],
      en: ["2x Hits and the first badges", "The 12 December update, announced as a big update with new gameplay and 2x Hits during admin abuse. The first 16 badges were created that day too. Nothing else was detailed on Discord."] },
    { waktu: "2026-12-07T09:45:52Z", besar: true, kode: [],
      id: ["Rivals", "Mode 1v1 pertama di game ini."],
      en: ["Rivals", "The first 1v1 mode in the game."] },
  ],
};
