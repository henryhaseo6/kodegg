// Halaman topik Volleyball Legends. Yang pertama: IKASAMA, style EVO 27 Des 2026 sampai 1 Jan 2027.
// Bahan: pengumuman resminya (#announcements 27 Des), statistik vbl.gg (29 Des 2026), jawaban tim penjawab dan pemain di #questions Discord
// resminya (28 sampai 29 Des), dan panduan Output Lag serta All Things How (tingkat kartu, isi bar, hadiah level). Developer belum menulis
// daftar kartunya, jadi isinya disebut sebagai penjelasan pemain. Tanggal berakhir memakai pengumuman resmi (1 Jan 16.30 UTC), bukan jam selesai
// event di Roblox (31 Des) yang dipakai situs lain. Harga Robux tidak ditulis. Tak ada yang diuji di dalam game.
const n = (id, en) => ({ id, en });
const G = "/assets/catatan/volleyball-legends";
export const UKURAN = { "poster-ikasama": [560, 661] };
const g = (nama, id, en) => ({ src: `${G}/${nama}.webp`, lebar: UKURAN[nama][0], tinggi: UKURAN[nama][1], id, en });

const ikasama = {
  judul: n("Cara mendapatkan IKASAMA dan isi kartunya", "How to get IKASAMA and what his cards do"),
  ket: n(
    "Tanggal dan statistiknya resmi. Isi kartunya dari penjelasan pemain dan tim penjawab di Discord resminya, sampai 29 Desember 2026, karena developer belum menulis daftarnya.",
    "The dates and statistics are official. The card details come from players and the question helpers on the official Discord, up to 29 December 2026, because the developer has not published a list.",
  ),
  baris: [
    { nama: n("Sampai kapan tersedia", "How long he is available"),
      id: "IKASAMA ada sampai 1 Januari 2027, 23.30 WIB. Ini rilis pertamanya, dan tanggal kembalinya belum diumumkan. Ia tidak ikut berganti tiap hari seperti style Natal lainnya.",
      en: "IKASAMA stays until 1 January 2027, 16:30 UTC. This is his first release, and no return date has been announced. He is not part of the daily Christmas change.",
      foto: [g("poster-ikasama", "Poster resmi IKASAMA", "The official IKASAMA poster")] },
    { nama: n("Peluang dan pity-nya", "Odds and pity"),
      id: "IKASAMA satu-satunya EVO yang tersedia sekarang, jadi setiap EVO yang kamu dapat pasti dia. Putar Lucky Style Spins, bukan spin biasa.",
      en: "IKASAMA is the only EVO available right now, so any EVO you roll is him. Use Lucky Style Spins, not regular spins.",
      butir: {
        id: ["Selama 2X Lucky: peluang 0,5% per lucky spin, dan pasti dapat di spin ke-200.", "Sesudah 2X Lucky selesai: 0,25%, dan pity-nya kembali ke 400.", "Dengan 50 lucky spin, peluangnya sekitar 22%. Dengan 100, sekitar 39%.", "2X Lucky berakhir 11,5 jam sebelum IKASAMA pergi, jadi habiskan spin-mu sebelum itu.", "Di bawah level 15, peluangnya tertulis 0%. Simpan spin-mu sampai level itu."],
        en: ["During 2X Lucky: a 0.5% chance per lucky spin, and a guarantee at spin 200.", "After 2X Lucky: 0.25%, and the pity goes back to 400.", "With 50 lucky spins you have about a 22% chance. With 100, about 39%.", "2X Lucky ends 11.5 hours before IKASAMA leaves, so use your spins before that.", "Below level 15, the game shows a 0% chance. Save your spins until then."],
      } },
    { nama: n("Pity ULTRA ikut kembali ke nol", "He resets your ULTRA pity too"),
      id: "Ini yang paling banyak dikeluhkan pemain. Tim penjawab di Discord resminya bilang ini memang disengaja, bukan bug.",
      en: "This is what players complain about most. The question helpers on the official Discord say it is intended and not a bug.",
      butir: {
        id: ["Dapat EVO: pity EVO dan pity ULTRA sama-sama kembali ke nol.", "Dapat ULTRA: hanya pity ULTRA yang kembali ke nol. Pity EVO tetap.", "Mau dua-duanya? Ambil ULTRA dulu, baru kejar IKASAMA.", "Kalau dua pity itu penuh bersamaan, EVO keluar lebih dulu, menurut beberapa penjawab."],
        en: ["Rolling an EVO: both your EVO pity and your ULTRA pity go back to zero.", "Rolling an ULTRA: only the ULTRA pity goes back to zero. Your EVO pity stays.", "Want both? Get the ULTRA first, then go for IKASAMA.", "If both are full at the same time, the EVO comes first, according to several helpers."],
      } },
    { nama: n("Cara kerja kartunya", "How the cards work"),
      id: "Kekuatan IKASAMA ada di kartunya. Trick mengubah spike-mu, dan Joker memperkuat Trick itu. Panah di layar menunjukkan arah bolanya.",
      en: "IKASAMA's strength is his deck. A Trick changes your spike, and a Joker improves that Trick. An arrow on your screen shows where the ball will go.",
      langkah: {
        id: ["Buka IKASAMA di menu Styles, lalu tekan View Cards.", "Pasang 1 Trick dan 1 Joker. Dua Trick atau dua Joker sekaligus tidak bisa.", "Lompat, lalu tekan tombol Special (R di PC) untuk memakai Trick-nya.", "Mau ganti kartu? Lakukan sebelum match, karena di tengah match tidak bisa."],
        en: ["Open IKASAMA in the Styles menu, then press View Cards.", "Equip 1 Trick and 1 Joker. You cannot use two Tricks or two Jokers together.", "Jump, then press your Special button (R on PC) to use the Trick.", "Want to change cards? Do it before the match, because you cannot swap during one."],
      } },
    { nama: n("Cara menambah kartu", "How to get more cards"),
      id: "Semua orang mulai dengan Switch dan Mirror. Kartu lain didapat dari roll, dan kamu tidak bisa memilih hasilnya.",
      en: "Everyone starts with Switch and Mirror. Other cards come from rolls, and you cannot choose what you get.",
      butir: {
        id: ["Kamu mendapat 2 roll gratis di awal.", "Sesudah itu, satu roll per quest menang Ranked: 10 kali, lalu 15, 20, 25, dan 30. Sesudah 30, jumlahnya tidak naik lagi, menurut seorang penjawab.", "Menurut pemain, kamu harus memakai IKASAMA supaya kemenangannya dihitung.", "Quest harian biasa tidak dihitung, dan Mastery Skip tidak bisa dipakai untuk quest ini.", "Roll bisa memberi kartu yang sudah kamu punya.", "Tempat kartunya cuma 5. Kalau penuh, pilih kartu lama yang diganti, atau lewati kartu barunya."],
        en: ["You get 2 free rolls at the start.", "After that, each Ranked win quest gives one roll: 10 wins, then 15, 20, 25 and 30. After 30 it stops rising, according to one helper.", "Players say you must use IKASAMA for the wins to count.", "Normal daily quests do not count, and Mastery Skips do not work on this quest.", "A roll can give you a card you already own.", "You can only hold 5 cards. When full, pick an old card to replace, or skip the new one."],
      } },
    { nama: "Switch (Trick, Common)",
      id: "Membelokkan spike ke satu sisi, lalu ke sisi lain di pemakaian berikutnya. Tidak perlu diisi, tapi beberapa pemain merasa sulit mengendalikannya.",
      en: "Swings your spike to one side, then to the other side the next time. It never needs charging, but several players find it hard to control." },
    { nama: "Hang Time (Trick, Common)",
      id: "Menahan bola sebentar selagi kamu melayang. Bagus untuk memancing blocker lompat terlalu cepat, dan paling enak dipadukan dengan Mirror.",
      en: "Holds the ball for a moment while you float. Good for baiting blockers into jumping early, and players like it best with Mirror." },
    { nama: "Over Your Head (Trick, Rare)",
      id: "Spike-nya melengkung seperti moonball melewati kepala blocker. Kamu harus menyentuh bola dulu sebelum bisa memakainya lagi. Banyak disarankan untuk 1v1.",
      en: "Your spike curves like a moonball over the blockers. You need another touch before you can use it again. Often recommended for 1v1." },
    { nama: "Revenge (Trick, Legendary)",
      id: "Terima spike lawan, lalu balas ke pemain itu dengan spike yang lebih cepat dan bisa membuatnya terpental. Ini Trick yang paling sering disebut terbaik, asal penerimaan bolamu bagus.",
      en: "Receive an enemy spike, then fire a faster one back at that player and knock them back. This is the Trick most players call the best, as long as your receives are good." },
    { nama: "Spike Robbery (Trick, Ultra)",
      id: "Meniru spike dari style yang baru kamu terima. Kuat melawan RONIN dan HIDARI, tapi biasa saja kalau lawannya memakai style lemah.",
      en: "Copies the spike of the style you just received from. Strong against RONIN and HIDARI, but nothing special against a weaker style." },
    { nama: "Mirror (Joker, Rare)",
      id: "Membalik arah Trick di tengah lompatan dengan menekan Special. Bersama Revenge, ia mengganti pemain yang dibidik. Soal Over Your Head, pemain berbeda pendapat: ada yang bilang tidak berpengaruh, ada yang bilang menambah tilt.",
      en: "Flips the direction of your Trick in midair when you tap Special. With Revenge, it changes which player you aim at. Players disagree about Over Your Head: some say Mirror does nothing there, others say it adds a tilt." },
    { nama: "Try Me (Joker, Rare)",
      id: "Pemain yang menerima Trick-mu akan memantulkan bola ke arah yang salah, sekali per rally. Tidak perlu diaktifkan, dan sering disarankan sebelum kamu punya Encore.",
      en: "Whoever receives your Trick sends the ball off course, once per rally. You do not have to activate it, and it is often recommended until you have Encore." },
    { nama: "Head Start (Joker, Common)",
      id: "Trick-mu langsung siap begitu kamu melompat, tanpa harus menerima bola dulu. Cocok untuk Over Your Head, Revenge, dan Spike Robbery, tapi beberapa pemain menilainya paling lemah.",
      en: "Your Trick is ready as soon as you jump, without a receive first. It suits Over Your Head, Revenge and Spike Robbery, but several players rank it as the weakest Joker." },
    { nama: "Encore (Joker, Secret)",
      id: "Kalau Trick-mu mencetak poin tanpa disentuh lawan, kamu bisa langsung memakainya lagi tanpa mengisi. Tidak ada gunanya dengan Switch, yang memang tidak perlu diisi.",
      en: "If your Trick scores without the other team touching the ball, you can use it again without charging. It is useless with Switch, which never needs charging." },
    { nama: n("Kombinasi yang disarankan pemain", "Combinations players recommend"),
      id: "Ini pendapat pemain di hari kedua sesudah rilis, jadi masih bisa berubah.",
      en: "These are player opinions from the second day after release, so they can still change.",
      butir: {
        id: ["Terbaik kalau punya: Revenge dan Encore.", "Belum punya Encore: Revenge dan Try Me.", "Untuk 1v1: Over Your Head dan Try Me, atau Over Your Head dan Encore.", "Mudah didapat di awal: Hang Time dan Mirror."],
        en: ["The best if you have them: Revenge and Encore.", "No Encore yet: Revenge and Try Me.", "For 1v1: Over Your Head and Try Me, or Over Your Head and Encore.", "Easy to get early: Hang Time and Mirror."],
      } },
    { nama: n("Kelemahannya", "His weak points"),
      id: "Bar spike, jump, dan serve-nya penuh, tapi kecepatannya rendah.",
      en: "His spike, jump and serve bars are full, but his speed is low.",
      butir: {
        id: ["Gerakannya lambat, jadi kamu harus berdiri di tempat yang benar sejak awal.", "Banyak pemain merasa servisnya lebih pelan daripada style lain yang bar serve-nya penuh.", "Kartunya tidak berlaku saat servis.", "Revenge dan Spike Robbery butuh bola yang berhasil diterima dulu, kecuali kamu memakai Head Start."],
        en: ["He moves slowly, so you have to stand in the right place from the start.", "Many players feel his serve is slower than other styles with a full serve bar.", "His cards do not work while serving.", "Revenge and Spike Robbery need a successful receive first, unless you use Head Start."],
      } },
    { nama: n("Apakah layak dikejar?", "Is he worth it?"),
      id: "Layak kalau pity EVO-mu sudah dekat 200 dan kamu suka bermain tipuan. Kalau masih jauh, beberapa penjawab dan pemain menyarankan menyimpan spin untuk RONIN. Kembalinya RONIN belum diumumkan.",
      en: "Yes, if your EVO pity is close to 200 and you enjoy tricking people. If you are far away, several helpers and players would save their spins for RONIN. His return has not been announced.",
      butir: {
        id: ["Statistik resmi 29 Desember: menang 52,13% dan MVP 40,19%.", "ENCHO, EVO satunya, lebih tinggi: menang 58,68% dan MVP 43,28%.", "IKASAMA baru dipakai 0,04% pemain, jadi angkanya masih gampang berubah."],
        en: ["Official statistics on 29 December: 52.13% wins and 40.19% MVP.", "ENCHO, the other EVO, is higher: 58.68% wins and 43.28% MVP.", "Only 0.04% of players use IKASAMA so far, so his numbers can still move easily."],
      } },
    { nama: n("Lucky spin yang masih bisa diambil", "Lucky spins you can still collect"),
      id: "Kumpulkan ini dulu sebelum 2X Lucky berakhir. Kode baru bisa dipakai mulai level 15.",
      en: "Collect these before 2X Lucky ends. Codes only work from level 15.",
      butir: {
        id: ["Kode DAILY_RETURNS dan ENCHO_IS_BACK, masing-masing 5 Lucky Style Spins.", "Hadiah harian Natal sampai 31 Desember: satu gratis, satu dari quest. Yang gratis kadang berisi Gems, bukan spin.", "Hadiah Santa dan Elves di akhir match Ranked atau Ice Fishing, menang atau kalah.", "Level Rewards: 1 Lucky Style Spin di level 5, 10, 20, 25, 35, dan 40.", "Kode kilat di Discord resminya saat acara malam. Biasanya cuma berlaku 10 menit sampai 1 jam."],
        en: ["The codes DAILY_RETURNS and ENCHO_IS_BACK, 5 Lucky Style Spins each.", "The daily Christmas gifts until 31 December: one free, one from a quest. The free one is sometimes Gems instead of spins.", "Gifts from Santa and the Elves after a Ranked or Ice Fishing match, win or lose.", "Level Rewards: 1 Lucky Style Spin at levels 5, 10, 20, 25, 35 and 40.", "Flash codes on the official Discord during its events. They usually last only 10 minutes to 1 hour."],
      } },
  ],
};

export const topik = [{
  ...ikasama, soal: "kelas",
  kelas: {
    slug: "ikasama", nama: "IKASAMA", gambar: `${G}/kartu-ikasama.webp`,
    judul: n("Panduan IKASAMA Volleyball Legends", "Volleyball Legends IKASAMA Guide"),
    topik: n("Kartu, Pity & Cara Dapat", "Cards, Pity & How to Get Him"),
    kartu: n("Isi 9 kartunya, pity EVO, dan apakah ia layak.", "All 9 cards, EVO pity and whether he is worth it."),
    ringkas: n("Cara dapat IKASAMA sebelum 1 Januari, isi 5 Trick dan 4 Joker, kombinasi terbaik, dan pity-nya.", "How to get IKASAMA before 1 January, all 5 Tricks and 4 Jokers, the best combinations and his pity."),
    utama: { src: `${G}/atas-ikasama.webp`, lebar: 768, tinggi: 432, posisi: 62, id: "Gambar resmi, milik Volleyball Game Group", en: "Official art by Volleyball Game Group" },
    fakta: [[n("Tingkat", "Rarity"), n("EVO", "EVO")], [n("Pity saat 2X Lucky", "Pity in 2X Lucky"), n("200 lucky spin", "200 lucky spins")], [n("Win rate", "Win rate"), n("52,13%", "52.13%")]],
  },
}];
