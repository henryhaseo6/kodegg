// Catatan KodeGG untuk Anime Crusaders X. Bahan: pengumuman #announcements Discord resminya
// (worker/data/discord-feed.json & pengumuman-manual.mjs), deskripsi resmi & API Roblox, dan
// data kode kita. Nama event, item, dan angka verbatim. Tak ada yang diuji di dalam game.
const kanal = (pesan) => `https://discord.com/channels/1216386578856022066/1399381537983823992/${pesan}`;

export default {
  diperbarui: "2026-12-18T14:40:00Z",
  ringkas: {
    id: "Anime Crusaders X adalah game tower defense bertema anime buatan grup 32x: kumpulkan unit, naikkan levelnya, lalu tahan gelombang musuh. Kodenya hampir selalu muncul di sekitar update. Di bulan Desember ini ada kode sebelum update, kode saat jadwalnya mundur, kode saat update masuk, dan kode setelah bug diperbaiki.",
    en: "Anime Crusaders X is an anime tower defense game by the group 32x: collect units, level them up, and hold off waves of enemies. Its codes almost always arrive around an update. This December brought codes before the update, when it was delayed, when it went live, and after bugs were fixed.",
  },
  // Ejaan yang gampang keliru kalau diketik sendiri; hanya tampil selama kodenya masih aktif.
  ejaan: [
    { kode: "iCEQUEEN", id: "huruf pertamanya i kecil", en: "starts with a lowercase i" },
    { kode: "SlAYERUPDATESOON", id: "huruf keduanya L kecil, bukan i besar", en: "the second letter is a lowercase L, not a capital i" },
  ],
  ditolak: {
    id: "Kalau kode yang baru ikut ditolak, cek tiga hal ini dulu: ejaannya persis sama, levelmu cukup, dan kamu sudah bergabung dengan grup 32x di Roblox. Syarat grup itu dicatat Roblox Den.",
    en: "If a recent code is rejected too, check three things first: the spelling matches exactly, your level is high enough, and you have joined the 32x group on Roblox. Roblox Den lists that group requirement.",
  },
  update: [
    { waktu: "2026-12-18T13:27:08Z", url: kanal("1583475708087509195"), kode: ["MAJORBUGFIXESCHRISTMAS"],
      id: ["Perbaikan bug", "Trade API sempat mati dan bundle gagal ditukar, lalu pulih. Kata developer, pemindaian bundle di lobby butuh paling lama satu menit."],
      en: ["Bug fixes", "The Trade API went down and bundles could not be redeemed, then it came back. The developer says scanning bundles in the lobby takes a minute at most."] },
    { waktu: "2026-12-18T12:18:51Z", url: kanal("1583458521884925952"), kode: ["CHRISTMAS2026", "CYBERPUNK", "iCEQUEEN", "CHRISTMASPARTY"],
      id: ["CHRISTMAS P1", "Update Natal bagian pertama masuk setelah maintenance. Ada frozen token yang hanya tersedia bulan ini."],
      en: ["CHRISTMAS P1", "The first part of the Christmas update went live after maintenance. It adds a frozen token that is only available this month."] },
    { waktu: "2026-12-17T13:47:03Z", url: kanal("1583118334168404171"), kode: ["DELAYSADERSCHRISTMAS"],
      id: ["Update mundur", "Jadwal update digeser. Event 5x berhenti begitu update masuk."],
      en: ["Update delayed", "The update was pushed back. The 5x event stops once it goes live."] },
    { waktu: "2026-12-16T13:03:32Z", url: kanal("1582744994152980661"), kode: ["CHRISTMASUPDATESOON"],
      id: ["Yang hilang setelah update", "Flame tidak bisa didapat lagi, Sword Pass dan semua Ghoul Uprising Bundles dirotasi, dan Infinite Tournament direset dengan SPECIAL REWARDS."],
      en: ["What leaves with the update", "Flame becomes unobtainable, the Sword Pass and all Ghoul Uprising Bundles rotate, and the Infinite Tournament resets with SPECIAL REWARDS."] },
    { waktu: "2026-12-15T17:40:04Z", url: kanal("1582452199521517598"), kode: ["CHOPPAAAA"],
      id: ["Major Anniversary Event", "Setiap constellation berisi The Crown (2x Currency) atau Super Nova (5x Currency), ditambah Weekend boosts dan shiny boosts."],
      en: ["Major Anniversary Event", "Every constellation is either The Crown (2x Currency) or Super Nova (5x Currency), with Weekend boosts and shiny boosts on top."] },
  ],
  lain: [
    {
      id: ["Kode 450K likes dan 1.5M favorites", "Deskripsi game menjanjikan kode baru di 450K Likes dan 1.5M Favorites. Pada 18 Desember 2026 angkanya sudah 465 ribu likes dan 1,76 juta favorit, jadi dua target itu sudah lewat. Pengumuman yang kami pantau belum menyebut kode mana yang diberikan untuk target tersebut."],
      en: ["The 450K likes and 1.5M favorites codes", "The game description promises new codes at 450K Likes and 1.5M Favorites. On 18 December 2026 the game had 465 thousand likes and 1.76 million favorites, so both targets have passed. The announcements we follow have not said which codes were given for them."],
    },
  ],
  // Screenshot dari dalam game (cara menukar). Kosong = bagiannya tak tampil.
  gambar: [],
};
