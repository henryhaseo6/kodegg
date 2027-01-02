// Halaman "Santa's Workshop" di panduan Build an AI: event Natal 24 Desember 2026 sampai 7 Januari 2027.
// Bahan: #announcements resmi 24 dan 26 Desember, serta layar game di screenshot pemain dari #community-help Discord
// resminya (24 sampai 31 Desember 2026). Jam UTC dihitung dari timer di layar. Hitungan kami sendiri disebut di teksnya.
import { g, t } from "./build-an-ai-gambar.mjs";

export const santa = {
  judul: t("Panduan Santa's Workshop", "Santa's Workshop guide"),
  selesai: "2027-01-08T00:00:00Z",
  ket: t(
    "Data center kedua di North Pole untuk event Natal: urutan upgrade, jawaban lost letters, syarat tiap bell, dan isi Santa's shop. Angkanya dari layar game di screenshot pemain, 24 sampai 31 Desember 2026.",
    "A second data center at the North Pole for the Christmas event: upgrade order, lost letter answers, what each bell needs, and what Santa's shop sells. The numbers come from game screens in player screenshots, 24 to 31 December 2026.",
  ),
  baris: [
    {
      nama: t("Tanggal penting", "Dates to know"),
      id: "Workshop-nya tutup 8 Januari 2027 pukul 00:00 UTC (jam tujuh pagi WIB). Jam di daftar ini kami hitung dari timer di layar game.",
      en: "The workshop closes on 8 January 2027 at 00:00 UTC. We worked out the times in this list from timers on game screens.",
      butir: {
        id: [
          "2 Januari, 00:00 UTC: server Corbel E8 Midnight Gold dan Santa's Sack hilang dari Santa's shop.",
          "5 Januari, 00:00 UTC: LAST PUSH mulai. Isinya belum diketahui. Di layar seorang pemain, baris ini menggantikan EXTRA ELVES, yang tadinya tertulis untuk 29 Desember dan akan mempercepat hall 1 sampai 3.",
          "8 Januari, 00:00 UTC: workshop tutup.",
          "Bell masih bisa dibunyikan selama 7 hari sesudahnya, jadi sampai 15 Januari.",
        ],
        en: [
          "2 January, 00:00 UTC: the Corbel E8 Midnight Gold server and Santa's Sack leave Santa's shop.",
          "5 January, 00:00 UTC: LAST PUSH starts. What it does is not known yet. On one player's screen this line has replaced EXTRA ELVES, which was listed for 29 December and would have sped up halls 1 to 3.",
          "8 January, 00:00 UTC: the workshop closes.",
          "Bells can still be rung for 7 days after that, so until 15 January.",
        ],
      },
      foto: [g("last-push", "Papan acara pada 27 Desember: LAST PUSH mulai 8 hari 2 jam lagi", "The event board on 27 December: LAST PUSH starts in 8 days 2 hours")],
    },
    {
      nama: t("Cara masuk dan keluar", "Getting in and out"),
      id: "Selesaikan AI model pertamamu, lalu masuk lewat pintu merah di jalan dekat bundaran, atau tekan H.",
      en: "Finish your first AI model, then go through the red door on the street near the roundabout, or press H.",
      butir: {
        id: [
          "Keluar dengan tombol BACK TO YOUR BASE (H). Di HP bentuknya ikon BASE.",
          "Base utamamu tetap menghasilkan selama kamu di dalam. Semua di workshop dibayar dengan Cheer, jadi Cash-mu tidak berkurang.",
          "Kalau pintunya menulis \"Finish your trip first.\", perjalananmu antar-site belum selesai. Tunggu sebentar, lalu coba lagi.",
        ],
        en: [
          "Leave with the BACK TO YOUR BASE button (H). On phones it is an icon that says BASE.",
          "Your main base keeps earning while you are inside. Everything in the workshop is paid for with Cheer, so your Cash is not touched.",
          "If the door says \"Finish your trip first.\", a trip between your sites is still running. Wait a moment, then try again.",
        ],
      },
      foto: [g("santa-door", "Pintu Santa's Workshop di jalan", "The Santa's Workshop door on the street")],
    },
    {
      nama: t("Urutan yang disarankan", "The order to follow"),
      id: "Urutan mesinnya disarankan beberapa pemain, dan cocok dengan bonus di layar: hasil tiap mesin berlipat dua di level 25 dan sekali lagi di level 50. Posisi elf di urutan ini hitungan kami: di Sorting Floor, Bow (30M Cheer) menambah lebih banyak gift daripada menaikkan satu mesin ke level 50 (28.1M).",
      en: "Several players suggest this machine order, and it fits the bonuses on screen: each machine's output doubles at level 25 and again at level 50. Where the elf goes is our own calculation: on the Sorting Floor, Bow (30M Cheer) adds more gifts than taking one machine to level 50 (28.1M).",
      langkah: {
        id: [
          "Isi semua bay di hall yang sedang terbuka.",
          "Naikkan semua mesinnya ke level 25.",
          "Rekrut elf hall itu, karena hasil seluruh hall jadi dua kali lipat.",
          "Baru naikkan mesinnya ke level 50 satu per satu.",
          "Bunyikan bell di dinding untuk mengambil hadiahnya, lalu lanjut ke hall berikutnya.",
          "Buka lost letters tiap kali ada. Bayarannya mengikuti hasil workshop-mu, jadi suratnya makin berharga seiring waktu.",
          "Sebelum keluar, ingat berapa jam workshop-mu tetap bangun, dan kembali sebelum jam itu habis.",
        ],
        en: [
          "Fill every bay in the hall that is open.",
          "Take all its machines to level 25.",
          "Hire that hall's elf, because it doubles the whole hall.",
          "Then take the machines to level 50 one at a time.",
          "Ring the wall bell to collect the prize, then move on to the next hall.",
          "Open lost letters whenever you have one. They pay by your workshop's output, so they are worth more as you grow.",
          "Before you leave, note how many hours your workshop stays awake, and come back before they run out.",
        ],
      },
    },
    {
      nama: t("Empat hall", "The four halls"),
      id: "Hall berikutnya terbuka saat jumlah gift-mu mencapai target bell. Yang dihitung adalah semua gift yang pernah dibuat, jadi belanja Cheer tidak menguranginya.",
      en: "The next hall opens when your gifts reach the bell's target. Every gift you have ever made counts, so spending Cheer does not lower the total.",
      butir: {
        id: [
          "Mailroom: terbuka sejak awal. Mesinnya Letter Reader. Bell di 32K gift.",
          "List Room: terbuka di 32K gift. Mesinnya List Checker, dengan 4 bay. Bell di 8M gift.",
          "Sorting Floor: terbuka di 8M gift. Mesinnya Gift Matcher, dengan 6 bay. Bell di 290M gift.",
          "Sleigh Hall: terbuka di 290M gift. Bell di 2.2B gift.",
          "Per 31 Desember beberapa pemain sudah menyelesaikan keempat bell. Papan hadiahnya menulis DONE di semua bell, dan kami tidak melihat hall kelima.",
        ],
        en: [
          "Mailroom: open from the start. Its machine is the Letter Reader. Bell at 32K gifts.",
          "List Room: opens at 32K gifts. Its machine is the List Checker, with 4 bays. Bell at 8M gifts.",
          "Sorting Floor: opens at 8M gifts. Its machine is the Gift Matcher, with 6 bays. Bell at 290M gifts.",
          "Sleigh Hall: opens at 290M gifts. Bell at 2.2B gifts.",
          "As of 31 December several players have finished all four bells. Their prize board says DONE on every bell, and we have not seen a fifth hall.",
        ],
      },
      foto: [
        g("santa-list-room", "List Room dengan 4 mesin, dan pintu ke Sorting Floor", "The List Room with 4 machines and the door to the Sorting Floor", true),
        g("santa-sorting-floor", "Sorting Floor, hall ketiga", "The Sorting Floor, the third hall", true),
      ],
    },
    {
      nama: t("Di dalam Sleigh Hall", "Inside the Sleigh Hall"),
      id: "Hall terakhir ini berisi kereta Santa, bell emas, dan mesin dengan bola kaca di atasnya. Targetnya 2.2B gift, dan di situ juga Santa's AI mulai jalan.",
      en: "This last hall holds Santa's sleigh, a golden bell and machines with a glass globe on top. The target is 2.2B gifts, which is also when Santa's AI goes live.",
      butir: {
        id: [
          "Mesinnya berlipat dua di level 50, seperti di hall lain. Tulisannya: \"Machines double at level 50.\"",
          "Rekrut elf Skid (220M Cheer) untuk membuat seluruh hall dua kali lebih cepat.",
          "Siapkan banyak Cheer: seorang pemain bilang satu mesin butuh hampir 400M untuk sampai level 50. Kemungkinan besar maksudnya hall ini.",
          "Dua contoh dari layar pemain: 1.29B gift dengan +218K per menit, dan 1.41B gift dengan +310K per menit.",
          "Dari 1.29B dengan 218K per menit, sisanya butuh kira-kira 70 jam menurut hitungan kami. Jadi jangan tunda upgrade-nya.",
        ],
        en: [
          "Its machines double at level 50, as in the other halls. The sign says \"Machines double at level 50.\"",
          "Hire the elf Skid (220M Cheer) to make the whole hall twice as fast.",
          "Save up Cheer: one player says a machine needs almost 400M to reach level 50. They most likely mean this hall.",
          "Two examples from players' screens: 1.29B gifts at +218K a minute, and 1.41B gifts at +310K a minute.",
          "From 1.29B at 218K a minute, the rest takes about 70 hours by our count. So do not put off the upgrades.",
        ],
      },
      foto: [g("sleigh-machines", "Mesin di Sleigh Hall, di level 35", "Machines in the Sleigh Hall, at level 35")],
    },
    {
      nama: t("Memesan dan memasang mesin", "Ordering and placing a machine"),
      id: "Mesin baru dipesan di tiang bell di tengah hall, di sebelah kereta kayu.",
      en: "You order a new machine at the bell post in the middle of the hall, next to the wooden sleigh.",
      langkah: {
        id: [
          "Dekati tiangnya. Angka di papannya adalah harga mesin berikutnya dalam Cheer.",
          "Pesan mesinnya. Petinya datang di atas kereta.",
          "Ambil petinya, lalu bawa ke kotak lantai yang menyala.",
        ],
        en: [
          "Go up to the post. The number on its sign is the price of the next machine in Cheer.",
          "Order the machine. Its crate arrives on the sleigh.",
          "Pick up the crate and carry it to the lit square on the floor.",
        ],
      },
      foto: [g("santa-bell-post", "Tiang pemesanan di Sorting Floor, Gift Matcher seharga 2.3M Cheer", "The order post on the Sorting Floor, a Gift Matcher for 2.3M Cheer")],
    },
    {
      nama: t("Cheer dan gift", "Cheer and gifts"),
      id: "Tiap gift yang dibuat juga memberi 1 Cheer. Gift membuka hall dan bell, sedangkan Cheer adalah uang untuk mesin, level, elf, dan upgrade. Lost letters menambah Cheer.",
      en: "Every gift you make also gives 1 Cheer. Gifts open halls and bells, while Cheer is the money for machines, levels, elves and upgrades. Lost letters add extra Cheer.",
    },
    {
      nama: t("Hasil dan harga tiap mesin", "Machine output and prices"),
      id: "Semua mesin berhenti di level 50. Hasilnya dihitung dalam gift per menit.",
      en: "Every machine stops at level 50. Output is in gifts a minute.",
      butir: {
        id: [
          "Letter Reader: 78 di level 13. Naik ke level 25 butuh 440 Cheer dari sana.",
          "List Checker: 3.200 di level 40 dan 8.000 di level 50, keduanya dengan elf Tally. Tanpa Tally hasilnya setengahnya.",
          "Gift Matcher: 1.800 di level 25 dan 7.200 di level 50, keduanya tanpa elf Bow.",
          "Harga Gift Matcher naik tiap kali kamu membelinya: yang pertama 2.3M Cheer, yang kelima 6.57M.",
          "Menaikkan satu Gift Matcher dari level 25 ke 50 butuh 28.1M Cheer.",
        ],
        en: [
          "Letter Reader: 78 at level 13. Going from there to level 25 costs 440 Cheer.",
          "List Checker: 3,200 at level 40 and 8,000 at level 50, both with the elf Tally. Without Tally it makes half of that.",
          "Gift Matcher: 1,800 at level 25 and 7,200 at level 50, both without the elf Bow.",
          "The Gift Matcher gets pricier each time you buy one: the first is 2.3M Cheer, the fifth 6.57M.",
          "Taking one Gift Matcher from level 25 to 50 costs 28.1M Cheer.",
        ],
      },
      foto: [
        g("santa-letter-reader", "Letter Reader di level 13", "A Letter Reader at level 13"),
        g("santa-list-checker", "List Checker di level maksimal, dengan elf Tally", "A List Checker at max level, with the elf Tally"),
        g("santa-gift-matcher", "Gift Matcher di level 25", "A Gift Matcher at level 25"),
      ],
    },
    {
      nama: t("Tujuh elf", "The seven elves"),
      id: "Papannya ada di kanan pintu berbungkus kado, di hall pertama. Elf cukup direkrut sekali dan tetap bersamamu.",
      en: "The board hangs to the right of the gift-wrapped door in the first hall. You hire an elf once and they stay for good.",
      butir: {
        id: [
          "Pip: Mailroom dua kali lebih cepat.",
          "Tally (400K Cheer): List Room dua kali lebih cepat.",
          "Bow (30M Cheer): Sorting Floor dua kali lebih cepat. Terbuka bersama Sorting Floor.",
          "Skid (220M Cheer): Sleigh Hall dua kali lebih cepat. Terbuka bersama Sleigh Hall.",
          "Mallow (100K Cheer): workshop bangun 4 jam sesudah kamu keluar, dari 3 jam.",
          "Stamp (150K Cheer): satu lost letter tiap 45 menit, dari 60 menit.",
          "Gaffer: menambah tombol \"Level the hall\". Sekali tekan, semua mesin di hall itu naik level, selama Cheer-mu cukup.",
        ],
        en: [
          "Pip: the Mailroom works twice as fast.",
          "Tally (400K Cheer): the List Room works twice as fast.",
          "Bow (30M Cheer): the Sorting Floor works twice as fast. Opens with the Sorting Floor.",
          "Skid (220M Cheer): the Sleigh Hall works twice as fast. Opens with the Sleigh Hall.",
          "Mallow (100K Cheer): the workshop stays awake 4 hours after you leave, up from 3.",
          "Stamp (150K Cheer): a lost letter every 45 minutes, down from 60.",
          "Gaffer: adds a \"Level the hall\" button. One press levels every machine in that hall, as long as you have the Cheer.",
        ],
      },
      foto: [g("santa-elves", "Tab ELVES di papan", "The ELVES tab on the board", true)],
    },
    {
      nama: t("Lima upgrade", "The five upgrades"),
      id: "Ada di papan yang sama, di tab UPGRADES.",
      en: "They are on the same board, under the UPGRADES tab.",
      butir: {
        id: [
          "Gold Stamps: lost letter dibayar senilai 35 menit gift, dari 15 menit.",
          "Wax Seals (25M Cheer): lost letter dibayar senilai 50 menit gift.",
          "Express Post: satu lost letter tiap 30 menit.",
          "Bigger Pot: workshop bangun 6 jam sesudah kamu keluar.",
          "Marshmallows (50M Cheer): workshop bangun 8 jam. Terbuka bersama Sleigh Hall.",
        ],
        en: [
          "Gold Stamps: a lost letter pays 35 minutes of gifts, up from 15.",
          "Wax Seals (25M Cheer): a lost letter pays 50 minutes of gifts.",
          "Express Post: a lost letter every 30 minutes.",
          "Bigger Pot: the workshop stays awake 6 hours after you leave.",
          "Marshmallows (50M Cheer): it stays awake 8 hours. Opens with the Sleigh Hall.",
        ],
      },
      foto: [g("santa-upgrades", "Tab UPGRADES di papan", "The UPGRADES tab on the board", true)],
    },
    {
      nama: t("Cara kerja lost letters", "How lost letters work"),
      id: "Tiap surat berisi permintaan seorang anak dan tiga pilihan hadiah. Pilih benda yang benar-benar diminta dan aman untuk anak. Dua pilihan lainnya biasanya candaan.",
      en: "Each letter holds a child's wish and three gifts to choose from. Pick the thing they really ask for that is safe for a child. The other two are usually jokes.",
      butir: {
        id: [
          "Satu surat datang tiap 60 menit, juga saat kamu di luar. Mejanya menampung 3 surat dan ada di sudut hall pertama, di kananmu saat masuk.",
          "Hadiah yang benar dibayar penuh. Yang salah tetap dibayar seperempatnya.",
          "Suratnya sama untuk semua pemain: beberapa anak muncul di layar pemain yang berbeda.",
        ],
        en: [
          "A letter comes every 60 minutes, also while you are away. The desk holds 3 and stands in the corner of the first hall, to your right as you come in.",
          "The right gift pays in full. A wrong one still pays a quarter.",
          "Letters are shared between players: some children turned up on more than one player's screen.",
        ],
      },
      foto: [
        g("santa-letter-right", "Jawaban benar: RIGHT GIFT", "A right answer: RIGHT GIFT", true),
        g("santa-letter-wrong", "Jawaban salah: game mencoret pilihanmu dan menunjukkan yang benar", "A wrong answer: the game crosses out your pick and shows the right one", true),
      ],
    },
    {
      nama: t("Jawaban lost letters: Amara sampai Emeka", "Lost letter answers: Amara to Emeka"),
      id: "Nama dan umur anaknya tertulis di bawah surat. Jawabannya dari pemain yang membahas suratnya di Discord. Untuk Chloe, jawabannya bacaan kami. Setelah surat Diego dibahas, seorang pemain menulis jawabannya salah, tapi tidak jelas surat mana yang dia maksud.",
      en: "The child's name and age are at the bottom of the letter. The answers come from players discussing the letters on Discord. For Chloe the answer is our own reading. After Diego's letter was discussed, one player wrote that their answer was wrong, but it is unclear which letter they meant.",
      butir: {
        id: [
          "Amara, 6: A small keyboard (main lagu dengan tuts)",
          "Bea, 8: A watercolour set (cat air)",
          "Ben, 7: A toy drum (membuat musik dengan memukul)",
          "Chloe, 10: A diary with a lock (menyimpan petunjuk detektif)",
          "Dev, 10: A typewriter (menulis cerita dengan tombol)",
          "Diego, 7: A volcano science kit (gunung api kecil yang aman)",
          "Elsie, 5: A toy train set (jadi masinis)",
          "Emeka, 8: A toy stethoscope (mendengar detak jantung)",
        ],
        en: [
          "Amara, 6: A small keyboard (play songs on keys)",
          "Bea, 8: A watercolour set (watercolours)",
          "Ben, 7: A toy drum (make music by hitting things)",
          "Chloe, 10: A diary with a lock (lock up detective clues)",
          "Dev, 10: A typewriter (write stories with buttons)",
          "Diego, 7: A volcano science kit (a small, safe volcano)",
          "Elsie, 5: A toy train set (be a train driver)",
          "Emeka, 8: A toy stethoscope (hear their heartbeat)",
        ],
      },
    },
    {
      nama: t("Jawaban lost letters: Farah sampai Mina", "Lost letter answers: Farah to Mina"),
      id: "Jawaban Gus dan Mabel ditandai benar oleh gamenya sendiri.",
      en: "The game itself marked the answers for Gus and Mabel as right.",
      butir: {
        id: [
          "Farah, 8: A climbing rope (memanjat)",
          "Gus, 5: Wooden blocks (menumpuk lalu merobohkan)",
          "Juno, 6: A snowman kit (perlengkapan manusia salju)",
          "Kofi, 6: A toy fire truck (jadi pemadam kebakaran)",
          "Luca, 5: A soft indoor ball (bola yang tidak lewat pagar)",
          "Mabel, 6: Stilts (jadi tinggi sehari)",
          "Mateo, 9: A kids' cookbook (memasak sarapan untuk kakek)",
          "Maya, 9: A star chart (nama semua bintang)",
          "Mei, 5: A plush rabbit (teman untuk boneka beruang)",
          "Mina, 7: A telescope (melihat bulan dari dekat)",
        ],
        en: [
          "Farah, 8: A climbing rope (climbing)",
          "Gus, 5: Wooden blocks (stack things, then knock them down)",
          "Juno, 6: A snowman kit (snowman supplies)",
          "Kofi, 6: A toy fire truck (be a firefighter)",
          "Luca, 5: A soft indoor ball (a ball that stays inside the fence)",
          "Mabel, 6: Stilts (be tall for a day)",
          "Mateo, 9: A kids' cookbook (cook breakfast for grandpa)",
          "Maya, 9: A star chart (the name of every star)",
          "Mei, 5: A plush rabbit (a friend for the bear)",
          "Mina, 7: A telescope (see the moon up close)",
        ],
      },
    },
    {
      nama: t("Jawaban lost letters: Nia sampai Wren", "Lost letter answers: Nia to Wren"),
      id: "Jawaban Pablo ditandai benar oleh gamenya. Untuk Ravi, satu pemain menyarankan A big coat dan satu lagi weather station. Isi suratnya cocok dengan yang kedua. Untuk Wren, jawabannya bacaan kami.",
      en: "The game marked Pablo's answer as right. For Ravi one player suggested A big coat and another the weather station. The letter fits the second. For Wren the answer is our own reading.",
      butir: {
        id: [
          "Nia, 10: Juggling balls (belajar juggling)",
          "Nora, 5: A night light (sesuatu yang menyala dalam gelap)",
          "Pablo, 6: Knee pads (pelindung lutut untuk naik sepeda)",
          "Pax, 7: Ice skates (meluncur di es)",
          "Poppy, 7: A jump rope (melompati tali)",
          "Ravi, 8: A weather station kit (cuaca tiap hari)",
          "Sana, 7: A play tent (berkemah di ruang tamu)",
          "Suki, 6: A fish tank castle (rumah ikan mas)",
          "Theo, 6: A pogo stick (sesuatu yang memantul)",
          "Viktor, 8: A compass (tahu arah utara)",
          "Wren, 10: Binoculars (menghitung burung dari jauh)",
        ],
        en: [
          "Nia, 10: Juggling balls (learn to juggle)",
          "Nora, 5: A night light (something that glows in the dark)",
          "Pablo, 6: Knee pads (armour for the knees when riding)",
          "Pax, 7: Ice skates (slide on ice)",
          "Poppy, 7: A jump rope (jump a rope)",
          "Ravi, 8: A weather station kit (the weather every day)",
          "Sana, 7: A play tent (camp in the living room)",
          "Suki, 6: A fish tank castle (a home for the goldfish)",
          "Theo, 6: A pogo stick (something that goes boing)",
          "Viktor, 8: A compass (know which way is north)",
          "Wren, 10: Binoculars (count birds from far away)",
        ],
      },
    },
    {
      nama: t("Hadiah empat bell", "What the four bells give"),
      id: "Hadiahnya datang di base utamamu, bersama Cash senilai beberapa menit pendapatanmu.",
      en: "The prizes arrive on your main base, together with Cash worth some minutes of your income.",
      butir: {
        id: [
          "Mailroom (32K gift): 2 gulung Emberline Elf Lantern string lights dan Cash 10 menit.",
          "List Room (8M gift): 2 kartu Varro Evergreen 8800 dan Cash 20 menit.",
          "Sorting Floor (290M gift): 1 server Corbel E8 Evergreen siap pakai dan Cash 30 menit.",
          "Sleigh Hall (2.2B gift): The Nice List bernomor, 1 server Corbel E8 Evergreen lagi, dan Cash 60 menit. Jadi totalnya kamu mendapat 2 server Evergreen, kata beberapa pemain.",
          "The Nice List hanya pajangan, kata beberapa pemain. Isinya nomormu dan namamu, dan bisa kamu gulingkan ke tempat lain.",
          "Papannya menulis \"Prizes fit the building you have when you ring the bell.\" Jadi versi hadiahnya mengikuti gedungmu saat itu. Menunda bell belum tentu aman: seorang pemain bilang gamenya meminta bell dibunyikan dulu sebelum lanjut.",
        ],
        en: [
          "Mailroom (32K gifts): 2 reels of Emberline Elf Lantern string lights and 10 minutes of Cash.",
          "List Room (8M gifts): 2 Varro Evergreen 8800 cards and 20 minutes of Cash.",
          "Sorting Floor (290M gifts): 1 ready-built Corbel E8 Evergreen server and 30 minutes of Cash.",
          "Sleigh Hall (2.2B gifts): The Nice List, numbered, 1 more Corbel E8 Evergreen server and 60 minutes of Cash. That makes 2 Evergreen servers in all, several players say.",
          "The Nice List is only a decoration, several players say. It carries your number and name, and you can roll it to another spot.",
          "The board says \"Prizes fit the building you have when you ring the bell.\" So you get the version for the building you own at that moment. Holding a bell back may not be safe: one player says the game asks for it before you can move on.",
        ],
      },
      foto: [
        g("santa-prizes", "Tab PRIZES: empat bell dan delapan stocking", "The PRIZES tab: four bells and eight stockings", true),
        g("santa-evergreen", "Dua kartu Varro Evergreen 8800", "Two Varro Evergreen 8800 cards"),
        g("bells-done", "Keempat bell selesai: semuanya bertuliskan DONE", "All four bells finished: every one says DONE"),
        g("nice-list", "Santa's Sack di kiri dan The Nice List di kanan", "Santa's Sack on the left and The Nice List on the right"),
      ],
    },
    {
      nama: t("Kalau bell-nya tidak bisa dibunyikan", "If you cannot ring the bell"),
      id: "Tiap hall punya bell besar sendiri di dinding, di kanan pintu ke hall berikutnya. Di Mailroom letaknya di sebelah papan elf. Tiang bell di tengah hall hanya untuk memesan mesin, dan menulis \"EVERY BAY IS FILLED\" kalau semua bay sudah terisi.",
      en: "Each hall has its own big bell on the wall, to the right of the door to the next hall. In the Mailroom it is next to the elf board. The bell post in the middle of the hall only orders machines, and says \"EVERY BAY IS FILLED\" once all the bays are taken.",
      foto: [g("santa-wall-bell", "Bell di dinding Mailroom, di sebelah papan elf", "The wall bell in the Mailroom, next to the elf board")],
    },
    {
      nama: t("Delapan stocking", "The eight stockings"),
      id: "Tergantung di atas perapian di hall pertama, di sebelah Santa. Isinya lost letters atau Cash. Buka yang sudah penuh di perapian itu.",
      en: "They hang over the fireplace in the first hall, next to Santa. Each holds lost letters or Cash. Open a full one at the fireplace.",
      butir: {
        id: [
          "Terisi saat jumlah gift-mu mencapai 250K, 1.5M, 5M, 40M, 120M, 600M, 1.1B, dan 1.65B.",
          "Tidak ada timer. Kalau ada yang penuh, HUD di base utamamu menulis \"A stocking is full\".",
        ],
        en: [
          "They fill when your gifts reach 250K, 1.5M, 5M, 40M, 120M, 600M, 1.1B and 1.65B.",
          "There is no timer. When one is ready, the HUD on your main base says \"A stocking is full\".",
        ],
      },
      foto: [g("santa-stockings", "Perapian dengan delapan stocking", "The fireplace with the eight stockings")],
    },
    {
      nama: t("Santa's shop: kapan dan di mana", "Santa's shop: when and where"),
      id: "Toko ini terpisah dari workshop. Santa datang di 5 menit pertama dari tiap 10 menit: pukul xx:00, xx:10, xx:20, dan seterusnya, sama di semua server.",
      en: "This shop is separate from the workshop. Santa is there for the first 5 minutes of every 10: at xx:00, xx:10, xx:20 and so on, the same on every server.",
      butir: {
        id: [
          "Dia berhenti di bundaran dengan pohon Natal, di jalan pertama. Papan di sana menghitung mundur kedatangannya.",
          "Sejak 26 Desember dia juga berhenti di gurun, dengan penanda jarak bertuliskan SANTA.",
          "Barang yang kamu beli datang di delivery pad desert site-mu, atau di gedung yang kamu punya.",
        ],
        en: [
          "He stops at the roundabout with the Christmas tree, on the first street. A sign there counts down to his next visit.",
          "Since 26 December he also stops in the desert, with a distance marker that says SANTA.",
          "What you buy arrives on your desert site's delivery pad, or at the building you have.",
        ],
      },
      foto: [g("santa-roundabout", "Bundaran tempat Santa berhenti", "The roundabout where Santa stops")],
    },
    {
      nama: "Corbel E8 Midnight Gold",
      id: "Server eksklusif Santa yang dijual sejak 30 Desember, sampai 2 Januari pukul 00:00 UTC (jam tujuh pagi WIB). Isinya 8 kartu Varro Midnight Gold 8800.",
      en: "Santa's exclusive server since 30 December, on sale until 2 January at 00:00 UTC. It comes with 8 Varro Midnight Gold 8800 cards.",
      butir: {
        id: [
          "Compute-nya 70.400 TF, sedangkan E8 dengan 8 Varro Ember 6400 punya 51.200 TF.",
          "Satu per kunjungan, paling banyak 32. Server dari penjualan sebelumnya tidak ikut dihitung.",
          "Harganya 5 menit pendapatanmu. Seorang pemain di akhir game melihat $99.5B.",
          "Kalau pendapatanmu masih kecil, ada harga terendah: satu layar menunjukkan $721M.",
          "Tertulis \"Sells for $0\", jadi servernya untuk dipakai dan tidak bisa dijual lagi.",
        ],
        en: [
          "It has 70,400 TF of compute, against 51,200 TF for an E8 with 8 Varro Ember 6400 cards.",
          "One per visit, 32 at most. Servers from the earlier sales do not count towards that.",
          "It costs 5 minutes of your income. One late-game player saw $99.5B.",
          "There is a lowest price if your income is still small: one screen shows $721M.",
          "It says \"Sells for $0\", so it is for using and cannot be sold on.",
        ],
      },
      foto: [g("midnight-gold", "Corbel E8 Midnight Gold di Santa's Ledger. Lingkaran merah dari pemain", "The Corbel E8 Midnight Gold in Santa's Ledger. The red circle is the player's")],
    },
    {
      nama: t("Server Santa yang sudah tidak dijual", "Santa's servers no longer on sale"),
      id: "Dua server sebelumnya sudah berakhir. Yang sudah kamu beli tetap milikmu.",
      en: "Two earlier servers have come and gone. The ones you bought stay yours.",
      butir: {
        id: [
          "Corbel E8 Candy Cane: dijual sampai 27 Desember pukul 00:00 UTC. Compute-nya juga 70.400 TF, dengan 8 kartu Varro Candy Cane 8800.",
          "Corbel E8 Gingerbread: dijual sejak 27 Desember, lalu diganti Midnight Gold pada 30 Desember.",
          "Masing-masing punya batas sendiri, 32 untuk versi E8. Versi kecil lebih sedikit: seorang pemain melihat 4 untuk N4.",
          "Kamu mendapat versi yang cocok dengan gedungmu, misalnya kartu Candy Cane 55 atau 550 di gedung yang lebih kecil.",
        ],
        en: [
          "Corbel E8 Candy Cane: sold until 27 December at 00:00 UTC. It also has 70,400 TF, with 8 Varro Candy Cane 8800 cards.",
          "Corbel E8 Gingerbread: sold from 27 December, then replaced by Midnight Gold on 30 December.",
          "Each had its own limit, 32 for the E8 version. Smaller versions had fewer: one player saw 4 for the N4.",
          "You got the version that fit your building, such as Candy Cane 55 or 550 cards in a smaller one.",
        ],
      },
      foto: [g("santa-candy-cane", "Halaman Corbel E8 Candy Cane di Santa's Ledger", "The Corbel E8 Candy Cane page in Santa's Ledger")],
    },
    {
      nama: t("Santa's Sack dan stocking gratis", "Santa's Sack and the free stocking"),
      id: "Santa's Sack hanya pajangan bernomor. Santa's stocking gratis dan bisa diambil sekali tiap kunjungan.",
      en: "Santa's Sack is only a numbered decoration. Santa's stocking is free, once every visit.",
      butir: {
        id: [
          "Santa's Sack harganya 1 jam pendapatanmu, satu per company, dan tidak bisa dijual kembali.",
          "Sack-nya muncul kira-kira tiap 4 jam menurut ledger, tapi jeda yang kami lihat dari kurang dari 3 sampai lebih dari 8 jam, dan mungkin ada yang terlewat. Ikuti \"Next in\" di ledger.",
          "Santa's stocking berisi sedikit Cash. Di base besar isinya $1.9B.",
        ],
        en: [
          "Santa's Sack costs 1 hour of your income, one per company, and sells for nothing.",
          "The ledger says it is in stock about every 4 hours, but the gaps we saw ran from under 3 to over 8 hours, and we may have missed one. Go by \"Next in\" in the ledger.",
          "Santa's stocking holds a little Cash. On a big base it was $1.9B.",
        ],
      },
      foto: [g("santa-sack", "Santa's Sack di dalam base", "Santa's Sack inside a base")],
    },
    {
      nama: t("Part biasa dengan diskon", "Normal parts at a discount"),
      id: "Tiap kunjungan Santa juga membawa 4 jenis part biasa, masing-masing 2 buah, sekitar 10-20% lebih murah dari toko. Stoknya berganti tiap kunjungan.",
      en: "On every visit Santa also brings 4 kinds of normal parts, 2 of each, about 10-20% cheaper than the store. The stock changes every visit.",
      butir: {
        id: [
          "Varro Ember 6400 x8: $307M sampai $345M, di toko $384M.",
          "Varro Arc 3200 x8: $25.6M sampai $28.8M, di toko $32M.",
          "Corbel E8: $480,000 atau $540,000, di toko $600,000.",
          "Corbel A8: $200,000 atau $212,500, di toko $250,000.",
          "\"Not in your store yet\" berarti part itu belum terbuka untukmu.",
        ],
        en: [
          "Varro Ember 6400 x8: $307M to $345M, $384M in the store.",
          "Varro Arc 3200 x8: $25.6M to $28.8M, $32M in the store.",
          "Corbel E8: $480,000 or $540,000, $600,000 in the store.",
          "Corbel A8: $200,000 or $212,500, $250,000 in the store.",
          "\"Not in your store yet\" means you have not unlocked that part.",
        ],
      },
    },
    {
      nama: "\"Santa is counting...\"",
      id: "Ini pertanyaan terbanyak soal event ini. Tulisannya muncul di Santa's shop saat barang eksklusif dan stocking gratisnya belum bisa diambil, padahal part biasa sudah bisa dibeli. Developer belum menjelaskan penyebabnya.",
      en: "This is the most asked question about the event. It shows in Santa's shop when the exclusive items and the free stocking cannot be taken yet, while normal parts can already be bought. The developer has not explained the cause.",
      butir: {
        id: [
          "Tetap di kota dan tunggu kunjungan berikutnya. Beberapa pemain bilang ini sering terjadi tepat sesudah datang dari gurun.",
          "Tutup ledger-nya, lalu buka lagi.",
          "Masuk ulang ke game. Seorang pemain berhasil dengan cara ini.",
        ],
        en: [
          "Stay in the city and wait for the next visit. Several players say it happens most right after coming from the desert.",
          "Close the ledger and open it again.",
          "Rejoin the game. This worked for one player.",
        ],
      },
    },
    {
      nama: t("Masalah lain", "Other problems"),
      id: "Yang juga ditanyakan pemain, dengan jawaban yang ada di Discord.",
      en: "Other things players ask, with the answers found on Discord.",
      butir: {
        id: [
          "Barang dari Santa tidak ketemu: lihat delivery pad di desert site-mu.",
          "Kartu hadiah bisa mendarat di Big Warehouse walau kamu sudah punya Desert Hall. Bawa dengan tangan lewat terowongan.",
          "Kartu hilang di tengah jalan: beberapa pemain menemukannya lagi di Desert Hall.",
          "HUD di base utama menulis \"Dozed off. Wake it up\": workshop-mu tertidur. Masuk lagi supaya mesinnya jalan.",
        ],
        en: [
          "An item from Santa is missing: look on the delivery pad of your desert site.",
          "Prize cards can land in the Big Warehouse even if you already have the Desert Hall. Carry them by hand through the tunnel.",
          "A card vanished on the way: some players found it again at the Desert Hall.",
          "The HUD on your main base says \"Dozed off. Wake it up\": your workshop fell asleep. Go back in to get the machines running.",
        ],
      },
    },
    {
      nama: t("Apakah layak dikerjakan?", "Is it worth doing?"),
      id: "Hanya beberapa pemain yang berpendapat, dan mereka tidak sepakat. Yang mendukung menyebut node yang lebih kuat dan Cash tambahan. Yang tidak bilang pengaruhnya kecil untuk base yang sudah jadi. Workshop-nya berjalan di samping base utamamu, jadi sekali mampir tiap beberapa jam sudah cukup untuk memajukannya.",
      en: "Only a few players gave an opinion, and they disagree. Those in favour point to stronger nodes and extra Cash. Those against say it hardly changes a finished base. The workshop runs alongside your main base, so a visit every few hours is enough to move it forward.",
    },
    {
      nama: t("Yang belum kami ketahui", "What we do not know yet"),
      id: "Belum ada jawabannya di layar game atau obrolan yang kami baca, per 31 Desember.",
      en: "Neither the game screens nor the chat we read had an answer, as of 31 December.",
      butir: {
        id: [
          "Nama dan harga mesin di Sleigh Hall.",
          "Isi LAST PUSH. Seorang pemain menduga elf bekerja dua kali lebih cepat lagi, tapi itu belum terbukti.",
          "Isi stocking 40M, 600M, 1.1B, dan 1.65B. Dari yang 120M, seorang pemain mendapat Cash.",
          "Harga Pip, Gaffer, Gold Stamps, Bigger Pot, dan Express Post.",
        ],
        en: [
          "The name and price of the machine in the Sleigh Hall.",
          "What LAST PUSH does. One player expects the elves to work twice as fast again, but that is unconfirmed.",
          "What the 40M, 600M, 1.1B and 1.65B stockings hold. One player got Cash from the 120M one.",
          "The prices of Pip, Gaffer, Gold Stamps, Bigger Pot and Express Post.",
        ],
      },
    },
  ],
};
