// Catatan KodeGG untuk CHAOS TANKS (Roblox, dibuat Jagoh41). Gamenya tak punya Discord yang kami temukan, jadi bahannya cuma halaman
// resminya di Roblox, dibaca 22 dan 29 Des 2026: deskripsi (juga versi 19 Des di worker/data/roblox-deskripsi), event CHAOS HOUR, badge dan
// jumlah peraihnya, serta galeri gambarnya.
//
// Developernya tak menulis riwayat update, jadi catatan ini tampil di halaman kode saja, tanpa halaman Update dan Panduan.
// Tanggal kode = kapan pertama terlihat di deskripsinya, bukan tanggal rilis. Nama upgrade dibaca dari galerinya, dan cuma Thunderlord yang di sana berlabel MYTHIC; resep evolusinya tidak
// tertulis di mana pun, jadi TIDAK ditebak. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const gbr = (nama, id, en) => ({ src: `/assets/catatan/chaos-tanks/${nama}.webp`, w: 768, h: 432, id, en });

export default {
  diperbarui: "2026-12-29T10:43:20Z",
  ringkas: t(
    "CHAOS TANKS adalah game arena shooter di Roblox untuk 12 pemain, dibuat Jagoh41. Kamu mulai sebagai tank kecil, menembak untuk naik level, lalu memilih 1 dari 3 upgrade tiap kali. Gabungkan upgrade yang tepat untuk mendapat Mythic, dan rebut mahkota dari pemain terdepan. Gamenya dibuat 24 November 2026 dan sudah dikunjungi lebih dari 3,1 juta kali.",
    "CHAOS TANKS is an arena shooter on Roblox for 12 players, made by Jagoh41. You start as a tiny tank, shoot to level up, and pick 1 of 3 upgrades each time. Combine the right upgrades to get a Mythic, and take the crown from the leader. The game was created on 24 November 2026 and has passed 3.1 million visits.",
  ),
  ejaan: [
    { kode: "2500LIKES", id: "angka 2500 tanpa titik, langsung disambung LIKES", en: "the number 2500 without a comma, followed directly by LIKES" },
    { kode: "1000LIKES", id: "angka 1000 tanpa titik, langsung disambung LIKES", en: "the number 1000 without a comma, followed directly by LIKES" },
  ],
  ditolak: t(
    "Mulai dari tujuh kode yang masih ditulis developer di deskripsi gamenya: KOI, SAMURAI, SAKURA, 2500LIKES, PULSAR, CHAOS, dan XMAS. 1000LIKES dihapus dari sana saat 2500LIKES datang, jadi mungkin sudah tidak berlaku. Coba paling akhir.",
    "Start with the seven codes the developer still lists in the game description: KOI, SAMURAI, SAKURA, 2500LIKES, PULSAR, CHAOS and XMAS. 1000LIKES was removed from there when 2500LIKES arrived, so it may have expired. Try it last.",
  ),
  gambarJudul: t("Upgrade, Mythic, dan SAMURAI UPDATE", "Upgrades, Mythics and the SAMURAI UPDATE"),
  gambar: [
    gbr("pilih-upgrade", "Tiap naik level kamu memilih 1 dari 3 upgrade. Gambar resmi Jagoh41.", "Each level lets you pick 1 of 3 upgrades. Official artwork by Jagoh41."),
    gbr("thunderlord", "Dua upgrade yang sudah maksimal berevolusi jadi satu Mythic, misalnya Thunderlord. Gambar resmi Jagoh41.", "Two maxed upgrades evolve into one Mythic, such as Thunderlord. Official artwork by Jagoh41."),
    gbr("admin-abuse", "ADMIN ABUSE, acara satu jam sebelum SAMURAI UPDATE pada 29 Desember 2026. Gambar resmi Jagoh41.", "ADMIN ABUSE, the one-hour event before the SAMURAI UPDATE on 29 December 2026. Official artwork by Jagoh41."),
  ],
  angka: [
    {
      judul: t("Cara jadi kuat", "How to get strong"),
      ket: t("Dari deskripsi dan gambar resmi gamenya, 29 Desember 2026.", "From the official game description and artwork, 29 December 2026."),
      baris: [
        { nama: "Mythic", id: "Maksimalkan 2 upgrade yang cocok, lalu keduanya berevolusi jadi Mythic. Ada lebih dari 50 yang bisa ditemukan.", en: "Max 2 matching upgrades and they evolve into a Mythic. There are more than 50 to find." },
        { nama: t("Yang terlihat di gambar resmi", "Shown in the official artwork"), id: "Kraken, Dragon King, Black Hole, Hydro Cannon, dan Shockwave sebagai pilihan upgrade, serta Thunderlord sebagai Mythic.", en: "Kraken, Dragon King, Black Hole, Hydro Cannon and Shockwave as upgrade choices, and Thunderlord as a Mythic." },
        { nama: "Crown", id: "Kalahkan pemain terdepan untuk mengambil bounty-nya.", en: "Pop the leader to take the bounty." },
        { nama: "Boss", id: "Boss raksasa dan chaos event muncul tiap beberapa menit.", en: "Giant bosses and chaos events arrive every few minutes." },
        { nama: t("Main bareng teman", "Play with friends"), id: "Tiap teman menambah 10% XP. Private server-nya gratis.", en: "Each friend adds 10% XP. Private servers are free." },
      ],
    },
    {
      judul: t("CHAOS HOUR", "CHAOS HOUR"),
      ket: t("Satu jam setiap hari, menurut event resminya. Saat Inggris masuk waktu musim panas, mulainya jadi satu jam lebih awal di WIB.", "One hour every day, according to the official event. The Jakarta time moves an hour earlier when the UK switches to summer time."),
      baris: [
        { nama: t("Mulai", "Starts"), id: "Jam 01.00 WIB, yaitu 18.00 waktu Inggris hari sebelumnya.", en: "18:00 UK time, which is 01:00 the next day in Jakarta." },
        { nama: "Lucky Spin", id: "Datang 2x lebih sering.", en: "Comes 2x as often." },
        { nama: "Boss", id: "Muncul tiap 10 menit.", en: "Lands every 10 minutes." },
        { nama: "Chaos Card", id: "Lebih sering jatuh.", en: "Drops more often." },
      ],
    },
    {
      judul: t("Hadiah koleksi Mythic", "Mythic collection rewards"),
      ket: t("Dari badge resminya, dengan jumlah peraih per 29 Desember 2026.", "From the official badges, with the number of owners on 29 December 2026."),
      baris: [
        { nama: "First Mythic", id: "Temukan 1 Mythic. Diraih 797 ribu pemain.", en: "Find 1 Mythic. Earned by 797 thousand players." },
        { nama: "Mythic Hunter", id: "Temukan 3 Mythic berbeda untuk title MYTHIC HUNTER. Diraih 431 ribu pemain.", en: "Find 3 different Mythics for the MYTHIC HUNTER title. Earned by 431 thousand players." },
        { nama: "Mythic Trail", id: "Temukan 8 Mythic berbeda untuk Mythic trail. Diraih 159 ribu pemain.", en: "Find 8 different Mythics for the Mythic trail. Earned by 159 thousand players." },
        { nama: "Mythic Collector", id: "Temukan 15 Mythic berbeda untuk nama berwarna pink. Diraih 47 ribu pemain.", en: "Find 15 different Mythics for the pink name. Earned by 47 thousand players." },
        { nama: "Mythic Crown", id: "Temukan 22 Mythic berbeda untuk Mythic crown. Baru diraih 14 ribu pemain.", en: "Find 22 different Mythics for the Mythic crown. Only 14 thousand players have it." },
      ],
    },
  ],
  lain: [
    {
      id: ["Kapan kode CHAOS TANKS berikutnya keluar?", "Saat gamenya mencapai 5.000 likes, menurut deskripsi resminya. Pada 29 Desember 2026 jumlahnya sekitar 2.600. Update barunya sendiri dijadwalkan tiap Sabtu."],
      en: ["When is the next CHAOS TANKS code?", "When the game reaches 5,000 likes, according to its official description. It had about 2,600 on 29 December 2026. New updates are scheduled for every Saturday."],
    },
    {
      id: ["Di mana kode barunya diumumkan?", "Di deskripsi gamenya di Roblox. Kami membacanya otomatis, jadi kode baru di sana ikut muncul di halaman ini."],
      en: ["Where are new codes posted?", "In the game description on Roblox. We read it automatically, so new codes there show up on this page."],
    },
  ],
  sumberUpdate: {
    url: "https://www.roblox.com/games/103402983218206/CHAOS-TANKS",
    id: ["Developernya tidak menerbitkan riwayat update. Yang di bawah ini kami catat dari perubahan di", "halaman resmi CHAOS TANKS di Roblox"],
    en: ["The developer does not publish a changelog. The entries below come from changes on the", "official CHAOS TANKS page on Roblox"],
  },
  update: [
    { waktu: "2026-12-29T08:01:52Z", kode: ["KOI", "SAMURAI", "SAKURA", "2500LIKES"],
      id: ["Kode KOI, SAMURAI, SAKURA, dan 2500LIKES", "Masuk ke deskripsi resmi. KOI memberi skin baru, SAMURAI satu Mythic gratis, dan SAKURA satu nyawa VIP gratis. 1000LIKES dihapus di saat yang sama."],
      en: ["Codes KOI, SAMURAI, SAKURA and 2500LIKES", "Added to the official description. KOI gives a new skin, SAMURAI a free Mythic and SAKURA a free VIP life. 1000LIKES was removed at the same time."] },
    { waktu: "2026-12-29T00:00:16Z", besar: true, kode: [],
      gambar: { src: "/assets/catatan/chaos-tanks/admin-abuse.webp", lebar: 768, tinggi: 432, id: "Gambar resmi event ADMIN ABUSE, milik Jagoh41.", en: "Official ADMIN ABUSE event artwork by Jagoh41." },
      id: ["SAMURAI UPDATE", "Dijadwalkan rilis tepat sesudah ADMIN ABUSE, acara satu jam berisi badai, boss, gold rush, dan GOD TANK. Pemain yang ikut acaranya dijanjikan trail dan pop effect gratis. Skin FIRST LIGHT cuma untuk yang hadir saat update ini rilis, dan tidak bisa didapat lagi."],
      en: ["SAMURAI UPDATE", "Scheduled to go live right after ADMIN ABUSE, a one-hour event with storms, bosses, gold rushes and GOD TANK. Players who joined the event were promised a free trail and pop effect. The FIRST LIGHT skin was only for those present when the update dropped, and it can't be obtained again."] },
    { waktu: "2026-12-22T05:01:41Z", kode: ["PULSAR", "1000LIKES"],
      id: ["Kode PULSAR dan 1000LIKES", "Masuk ke deskripsi resmi, dan PULSAR memberi skin baru. 100LIKES dihapus di saat yang sama."],
      en: ["Codes PULSAR and 1000LIKES", "Added to the official description, with a new skin from PULSAR. 100LIKES was removed at the same time."] },
    { waktu: "2026-12-19T14:04:18Z", kode: ["100LIKES", "CHAOS", "XMAS"],
      id: ["Tiga kode pertama yang kami catat", "Ketiganya sudah ada di deskripsi resmi saat kami mulai memantau gamenya."],
      en: ["The first three codes on record", "All three were already in the official description when we started tracking the game."] },
    { waktu: "2026-12-08T18:00:32Z", besar: true, kode: [],
      id: ["CHAOS HOUR, Chaos Cards, dan bounty", "Event harian ini dimulai, bersama Chaos Cards dan bounty untuk pemegang mahkota. Badge koleksi Mythic dibuat sehari sebelumnya."],
      en: ["CHAOS HOUR, Chaos Cards and the bounty", "The daily event started, along with Chaos Cards and a bounty on the crown. The Mythic collection badges were created a day earlier."] },
  ],
};
