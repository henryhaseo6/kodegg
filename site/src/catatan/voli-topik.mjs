// Halaman topik Volleyball Legends: IKASAMA (di sini), spiker dan setter/blocker (voli-style), Mastery dan pity (voli-mastery).
// Bahan IKASAMA: pengumuman resminya (#announcements 27 Des), statistik vbl.gg (29 Des 2026), panduan kartu dari tim penjawab (27 Des 2026),
// jawaban mereka dan pemain di #questions Discord resminya (28 sampai 29 Des), dan panduan Output Lag serta All Things How. Developer belum
// menulis daftar kartunya. Tanggal berakhir memakai pengumuman resmi (1 Jan 16.30 UTC), bukan jam selesai event di Roblox (31 Des) yang dipakai
// situs lain. Harga Robux tidak ditulis. Tak ada yang diuji di dalam game.
import { n, g, utama, kartu, UKURAN } from "./voli-gambar.mjs";
import { style } from "./voli-style.mjs";
import { masterySpin } from "./voli-mastery.mjs";
export { UKURAN };

const ikasama = {
  judul: n("Cara mendapatkan IKASAMA dan isi kartunya", "How to get IKASAMA and what his cards do"),
  ket: n(
    "Tanggal dan statistiknya resmi. Isi kartunya dari panduan tim penjawab di Discord resminya, 27 Desember 2026, karena developer belum menulis daftarnya. Soal mana yang terbaik, itu pendapat pemain.",
    "The dates and statistics are official. The card details come from the question helpers' guide on the official Discord, 27 December 2026, because the developer has not published a list. Which card is best is player opinion.",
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
      id: "Kekuatan IKASAMA ada di kartunya. Trick mengubah spike-mu, dan Joker memperkuat Trick itu. Panah di tanah menunjukkan arah bolamu.",
      en: "IKASAMA's strength is his deck. A Trick changes your spike, and a Joker improves that Trick. An arrow on the ground shows where your ball will go.",
      langkah: {
        id: ["Buka IKASAMA di menu Styles, lalu tekan View Cards.", "Pasang 1 Trick dan 1 Joker. Dua Trick atau dua Joker sekaligus tidak bisa.", "Lompat, lalu tekan tombol Special (R di PC) untuk memakai Trick-nya.", "Mau ganti kartu? Lakukan sebelum match, karena di tengah match tidak bisa."],
        en: ["Open IKASAMA in the Styles menu, then press View Cards.", "Equip 1 Trick and 1 Joker. You cannot use two Tricks or two Jokers together.", "Jump, then press your Special button (R on PC) to use the Trick.", "Want to change cards? Do it before the match, because you cannot swap during one."],
      }, foto: [g("kartu-stat", "Bar statistik IKASAMA di menu Styles", "The IKASAMA stat bars in the Styles menu")] },
    { nama: n("Cara menambah kartu", "How to get more cards"),
      id: "Tiap roll menawarkan 3 kartu, dan kamu memilih mana yang disimpan. Kamu juga boleh melewati semuanya.",
      en: "Each roll offers 3 cards, and you choose which to keep. You can also skip them all.",
      butir: {
        id: ["Kamu mendapat 2 roll gratis di awal. Switch pasti muncul di roll pertama, dan Mirror di roll kedua.", "Sesudah itu, satu roll per quest menang Ranked: 10 kali, lalu 15, 20, 25, dan 30. Sesudah itu tetap 30.", "Menurut pemain, kamu harus memakai IKASAMA supaya kemenangannya dihitung.", "Quest harian biasa tidak dihitung, dan Mastery Skip tidak bisa dipakai untuk quest ini.", "Kamu bisa ditawari kartu yang sudah kamu punya.", "Tempat kartunya cuma 5. Kalau penuh, tekan swap untuk mengganti kartu lama."],
        en: ["You get 2 free rolls at the start. Switch always appears in the first roll and Mirror in the second.", "After that, each Ranked win quest gives one roll: 10 wins, then 15, 20, 25 and 30. From there it stays at 30.", "Players say you must use IKASAMA for the wins to count.", "Normal daily quests do not count, and Mastery Skips do not work on this quest.", "You can be offered a card you already own.", "You can only hold 5 cards. When full, press swap to replace an old one."],
      } },
    { nama: n("Peluang tiap kartu", "The odds of each card"),
      id: "Peluang yang ditulis tim penjawab untuk tiap roll. Encore dan Spike Robbery yang paling langka.",
      en: "The odds the question helpers list for each roll. Encore and Spike Robbery are the rarest.",
      butir: {
        id: ["Trick: Switch dan Hang Time 54,3%, Over Your Head 36,5%, Revenge 19,6%, Spike Robbery 3%.", "Joker: Head Start 54,6%, Try Me dan Mirror 36,5%, Encore 5%."],
        en: ["Tricks: Switch and Hang Time 54.3%, Over Your Head 36.5%, Revenge 19.6%, Spike Robbery 3%.", "Jokers: Head Start 54.6%, Try Me and Mirror 36.5%, Encore 5%."],
      } },
    { nama: "Switch (Trick, Common)",
      id: "Panahmu berayun 15 derajat ke satu sisi dalam 0,45 detik, dan bola pergi ke arah panah saat kamu spike. Pemakaian berikutnya ke sisi lain.",
      en: "Your arrow swings 15 degrees to one side over 0.45 seconds, and the ball goes where the arrow points when you spike. The next use swings to the other side.",
      butir: {
        id: ["Ayunan pertama selalu ke kanan.", "Spike lebih awal kalau mau belokan yang kecil.", "Selalu siap dan tidak pernah habis. Kalau kamu mendarat tanpa spike, sisinya tidak berganti."],
        en: ["The first swing always goes to the right.", "Spike earlier if you want a smaller turn.", "It is always ready and never runs out. If you land without spiking, the side does not change."],
      } },
    { nama: "Hang Time (Trick, Common)",
      id: "Hampir menghentikan bola selama 0,45 detik selagi kamu melayang. Bagus untuk memancing blocker lompat terlalu cepat.",
      en: "Almost stops the ball for 0.45 seconds while you float. Good for baiting blockers into jumping early.",
      butir: {
        id: ["Jangkauannya 1,4 kali jangkauan spike-mu, dan bola lawan juga bisa dihentikan.", "Selama itu kamu boleh spike, set, bump, atau membiarkannya. Begitu disentuh, bola kembali ke kecepatannya semula.", "Bisa sekali per lompatan. Kalau tidak ada bola di dekatmu, kamu boleh menekannya lagi.", "Bola dari spike-mu sendiri tidak ikut berhenti, kecuali kamu memakai Mirror."],
        en: ["It reaches 1.4 times as far as your spike, and it can stop enemy balls too.", "Meanwhile you can spike, set, bump or leave it. Once touched, the ball gets its old speed back.", "It works once per jump. If no ball is near you, you can press it again.", "It does not stop a ball you just spiked yourself, unless you use Mirror."],
      } },
    { nama: "Over Your Head (Trick, Rare)",
      id: "Spike-nya naik melewati blocker, lalu melengkung sampai 14 stud ke samping. Banyak disarankan untuk 1v1.",
      en: "Your spike rises over the blockers, then curves up to 14 studs to the side. Often recommended for 1v1.",
      butir: {
        id: ["Sebelum tiap pemakaian, sentuh bola dulu dengan bump, set, jumpset, dive, atau blok. Spike dan servismu tidak dihitung.", "Lompat sambil bergerak ke samping, tekan Special, lalu bergerak ke arah sebaliknya untuk memutar panah. Panah yang lurus tidak membuat bola melengkung.", "Bola jatuh sekitar 1,27 detik kemudian, kira-kira 11 stud di dalam garis belakang.", "Jangkauannya paling jauh 70 stud, jadi dari belakang lapangan bolanya jatuh lebih pendek.", "Kalau kamu memukul terlalu rendah di dekat net, pukulannya jadi lemah."],
        en: ["Before each use, touch the ball with a bump, set, jumpset, dive or block. Your own spikes and serves do not count.", "Jump while moving sideways, press Special, then move the other way to turn your arrow. A straight arrow gives no curve.", "The ball lands about 1.27 seconds later, roughly 11 studs inside the back line.", "It travels 70 studs at most, so from the back of the court it lands shorter.", "If you hit it too low near the net, you get a weak shot."],
      } },
    { nama: "Revenge (Trick, Legendary)",
      id: "Terima spike atau servis lawan, lalu balas ke pemain itu. Kalau ia menerimanya, ia terpental dan tidak bisa bergerak selama 2 detik. Ini Trick yang paling sering disebut terbaik.",
      en: "Receive an enemy spike or serve, then send one back at that player. If they receive it, they are knocked back and stunned for 2 seconds. This is the Trick most players call the best.",
      butir: {
        id: ["Terima dengan bump, set, dive, atau blok. Blok cuma dihitung kalau timmu yang menyentuh bola berikutnya.", "Lompat dan tekan Special. Panahmu mengikuti pemain itu, sampai 45 derajat dari arah hadapmu.", "Semua orang melihat panahnya dalam warna merah.", "Cuma pemain itu yang terpental. Yang lain menerimanya seperti spike biasa.", "Pukul dari titik tinggi. Dari bawah bolanya jauh lebih pelan, atau malah kena net."],
        en: ["Receive with a bump, set, dive or block. A block only counts if your team touches the ball next.", "Jump and press Special. Your arrow follows that player, up to 45 degrees from where you face.", "Everyone can see the arrow, in red.", "Only that player is knocked back. Anyone else receives it like a normal spike.", "Hit it from high up. From low down the ball is much slower, or it goes into the net."],
      } },
    { nama: "Spike Robbery (Trick, Ultra)",
      id: "Meniru spike dari style yang baru kamu terima, termasuk tenaganya, tilt-nya, dan efeknya pada penerima. Kuat melawan RONIN dan HIDARI.",
      en: "Copies the spike of the style you just received from, with its power, tilt and effect on the receiver. Strong against RONIN and HIDARI.",
      butir: {
        id: ["Kamu tetap membidik sendiri, karena panahnya tidak berayun.", "Ability yang mereka pakai tidak ikut ditiru. Dari servis, kamu mendapat spike style itu, bukan servisnya.", "Kalau spike mereka lebih lemah, kamu biasanya tetap memakai tenagamu sendiri.", "Spike tanpa menekan Special tidak menghabiskannya. Mengganti Trick menghapusnya."],
        en: ["You still aim yourself, because the arrow does not swing.", "Abilities they used are not copied. From a serve you get that style's spike, not the serve.", "If their spike was weaker, you usually keep your own power.", "Spiking without pressing Special does not use it up. Changing your Trick deletes it."],
      } },
    { nama: "Mirror (Joker, Rare)",
      id: "Tekan Special di tanah, sebelum lompat, untuk membalik Trick-mu. Tekan lagi untuk mengembalikannya. Lalu lompat dan pakai Trick seperti biasa.",
      en: "Press Special on the ground, before you jump, to flip your Trick. Press it again to flip it back. Then jump and use the Trick as usual.",
      butir: {
        id: ["Switch: berayun ke sisi yang lain.", "Revenge: membidik lawan yang paling jauh dari pemain yang memukul bola. Di 1v1 tidak ada gunanya.", "Hang Time: yang berhenti 0,45 detik adalah spike-mu sendiri, lalu bola melanjutkan dengan tenaga penuh.", "Over Your Head dan Spike Robbery: menambah ayunan 10 derajat, kiri dulu lalu kanan."],
        en: ["Switch: swings to the other side.", "Revenge: aims at the enemy furthest from the player who hit the ball. It does nothing in 1v1.", "Hang Time: your own spike stops for 0.45 seconds instead, then carries on at full speed.", "Over Your Head and Spike Robbery: adds a swing of 10 degrees, left first and then right."],
      } },
    { nama: "Try Me (Joker, Rare)",
      id: "Pemain yang menerima Trick-mu memantulkan bola ke arah yang salah, sekali per rally. Tidak perlu diaktifkan.",
      en: "Whoever receives your Trick sends the ball off course, once per rally. You do not have to activate it.",
      butir: {
        id: ["Spike tanpa Trick tidak menghabiskannya.", "Blok tidak terpengaruh.", "Semua orang melihat gelembung merah muda di sekitar bola.", "Dengan Revenge, lawan terpental dan bolanya tetap melenceng."],
        en: ["Spiking without your Trick does not use it up.", "Blocks are not affected.", "Everyone sees a pink bubble around the ball.", "With Revenge, the enemy is knocked back and the ball still goes off course."],
      } },
    { nama: "Head Start (Joker, Common)",
      id: "Trick-mu mulai sendiri begitu kamu melompat. Over Your Head langsung bisa dipakai tanpa menyentuh bola dulu.",
      en: "Your Trick starts by itself as soon as you jump. Over Your Head works right away, without touching the ball first.",
      butir: {
        id: ["Tekan Special di udara untuk membatalkannya. Trick-nya tidak hilang, jadi ini bagus untuk menipu.", "Revenge dan Spike Robbery tetap butuh bola yang kamu terima dulu.", "Beberapa pemain menilainya Joker paling lemah."],
        en: ["Press Special in the air to cancel it. You keep the Trick, so this is good for faking.", "Revenge and Spike Robbery still need a receive first.", "Several players rank it as the weakest Joker."],
      } },
    { nama: "Encore (Joker, Secret)",
      id: "Kalau Trick-mu mencetak poin tanpa disentuh lawan, kamu langsung bisa memakainya lagi. Selama kamu terus mencetak poin, ia tidak habis.",
      en: "If your Trick scores without the other team touching the ball, you can use it again right away. It keeps going for as long as you keep scoring.",
      butir: {
        id: ["Blok lawan juga dihitung sebagai sentuhan.", "Dengan Revenge, bidikannya tetap ke lawan yang sama.", "Tidak menambah pemakaian untuk Switch dan Hang Time, yang memang tidak pernah habis. Switch cuma berayun ke sisi yang sama lagi."],
        en: ["An enemy block counts as a touch too.", "With Revenge, it keeps aiming at the same enemy.", "It gives no extra use for Switch and Hang Time, which never run out anyway. Switch just swings to the same side again."],
      } },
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
        id: ["Gerakannya lambat, jadi kamu harus berdiri di tempat yang benar sejak awal.", "Banyak pemain merasa servisnya lebih pelan daripada style lain yang bar serve-nya penuh.", "Kartunya tidak berlaku saat servis.", "Revenge dan Spike Robbery butuh bola yang berhasil diterima dulu."],
        en: ["He moves slowly, so you have to stand in the right place from the start.", "Many players feel his serve is slower than other styles with a full serve bar.", "His cards do not work while serving.", "Revenge and Spike Robbery need a successful receive first."],
      } },
    { nama: n("Apakah layak dikejar?", "Is he worth it?"),
      id: "Layak kalau pity EVO-mu sudah dekat 200 dan kamu suka bermain tipuan. Kalau masih jauh, beberapa penjawab dan pemain menyarankan menyimpan spin untuk RONIN. RONIN terakhir tersedia selama 24 jam, dari 29 sampai 30 Desember, 23.30 WIB. Tanggal kembalinya belum diumumkan.",
      en: "Yes, if your EVO pity is close to 200 and you enjoy tricking people. If you are far away, several helpers and players would save their spins for RONIN. RONIN was last available for 24 hours, from 29 to 30 December, 16:30 UTC. His next return has not been announced.",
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
    slug: "ikasama", nama: "IKASAMA", gambar: kartu("ikasama"),
    judul: n("Panduan IKASAMA Volleyball Legends", "Volleyball Legends IKASAMA Guide"),
    topik: n("Kartu, Pity & Cara Dapat", "Cards, Pity & How to Get Him"),
    kartu: n("Isi 9 kartunya, pity EVO, dan apakah ia layak.", "All 9 cards, EVO pity and whether he is worth it."),
    ringkas: n("Cara dapat IKASAMA sebelum 1 Januari, isi 5 Trick dan 4 Joker, kombinasi terbaik, dan pity-nya.", "How to get IKASAMA before 1 January, all 5 Tricks and 4 Jokers, the best combinations and his pity."),
    utama: utama("ikasama", 62),
    fakta: [[n("Tingkat", "Rarity"), n("EVO", "EVO")], [n("Pity saat 2X Lucky", "Pity in 2X Lucky"), n("200 lucky spin", "200 lucky spins")], [n("Win rate", "Win rate"), n("52,13%", "52.13%")]],
  },
}, ...style, ...masterySpin];
