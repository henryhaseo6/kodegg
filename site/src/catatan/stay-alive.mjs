// Catatan KodeGG untuk STAY ALIVE (Roblox, grup definitely not larpers 407506657). Bahan: #announcements, #update-logs, #information, dan
// #links Discord resminya (21 Okt sampai 13 Des 2026, diekspor pemilik situs 22 Des 2026; kodenya di worker/src/pengumuman-manual.mjs),
// dua video resmi di #announcements (sabotage 12 Nov, trailer 13 Des), serta deskripsi dan badge resminya di Roblox (22 Des 2026).
// Ditambah catatan update v0.3.0 dari #update-logs (25 Des 2026 03.47 UTC) dan jumlah kunjungan yang dibaca hari itu.
//
// "Bone" di #update-logs adalah Bon. Kecepatannya berubah lima kali; yang dipakai angka terakhir (9 Nov), yang oleh developer disebut
// sementara. Nama misi dan hadiah Alum-nya serta "MONSTER IS BLINDED FOR 13S" dibaca dari layar di trailer resmi.
// Sengaja TIDAK ditulis: bayar untuk jadi Bon, boost berbayar, pemenang lomba, hukuman cheater, nama staf. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const gbr = (nama, id, en) => ({ src: `/assets/catatan/stay-alive/${nama}.webp`, lebar: 768, tinggi: 432, id, en });

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Mortalis, Class & Event Natal", "Mortalis, Classes & Christmas Event"),
    update: t(
      "Semua update STAY ALIVE: Mortalis dan Christmas Market, Pumpkin Rabbit, The Hunter, map Pool dan Mansion, dan kode yang dirilis bersamanya.",
      "Every STAY ALIVE update: Mortalis and the Christmas Market, Pumpkin Rabbit, The Hunter, the Pool and Mansion maps, and the codes that came along.",
    ),
    panduan: t(
      "Cara bertahan di STAY ALIVE: tiga wujud Mortalis, Snowflakes, semua class yang diumumkan, misi, blackout, dan Launch Hop.",
      "How to survive in STAY ALIVE: the three forms of Mortalis, Snowflakes, all announced classes, quests, blackouts, Launch Hop.",
    ),
  },
  gambarMilik: "definitely not larpers",
  gambarAsal: t("dari halaman resminya di Roblox dan video resmi di Discord-nya", "comes from its official Roblox page and the official videos on its Discord"),
  diperbarui: "2026-12-25T04:32:00Z",
  ringkas: t(
    "STAY ALIVE adalah game horor petak umpet di Roblox dari grup definitely not larpers. Tiap ronde kamu muncul di titik acak, lalu bertahan selama mungkin dari Bon the Rabbit dan Pumpkin Rabbit, dua monster dari The Walten Files, dan sejak 25 Desember juga dari Mortalis. Kamu selalu bisa respawn, dan makin lama bertahan, makin besar hadiahnya. Rilis akhir Oktober 2026, gamenya sudah dikunjungi lebih dari 16 juta kali.",
    "STAY ALIVE is a horror hide and seek game on Roblox by the group definitely not larpers. Each round you spawn at a random point and survive as long as you can against Bon the Rabbit and Pumpkin Rabbit, two monsters from The Walten Files, and since 25 December also Mortalis. You can always respawn, and the longer you last, the bigger the rewards. Released in late October 2026, it has already passed 16 million visits.",
  ),
  mendatang: [
    {
      sampai: "2027-01-01T00:00:00Z",
      id: ["Kode berakhir 31 Desember", "Developer menulis semua kode habis pada 31 Desember 2026, tanpa menyebut jamnya. Tukar HUNTER, P.RABBIT, dan MORT....TY sebelum hari itu."],
      en: ["Codes end on 31 December", "The developer wrote that all codes expire on 31 December 2026, without giving a time. Redeem HUNTER, P.RABBIT and MORT....TY before that day."],
    },
    {
      sampai: "2027-01-15T00:00:00Z",
      id: ["Event Natal sampai sekitar 14 Januari", "Developer menulis tanggalnya dengan kata mungkin. Pada tanggal yang sama, class Jester tidak lagi bisa dibeli dengan Snowflakes."],
      en: ["The Christmas event runs until about 14 January", "The developer marked the date with a maybe. That is also the last day to buy the Jester class with Snowflakes."],
    },
  ],
  ejaan: [
    { kode: "P.RABBIT", id: "huruf P, titik, lalu RABBIT, tanpa spasi", en: "the letter P, a dot, then RABBIT, no spaces" },
    { kode: "MORT....TY", id: "huruf MORT, empat titik, lalu TY, tanpa spasi", en: "the letters MORT, four dots, then TY, no spaces" },
    { kode: "500K", id: "angka 500 lalu huruf K", en: "the number 500, then the letter K" },
  ],
  ditolak: t(
    "Titik di P.RABBIT dan MORT....TY adalah bagian kodenya, jadi salin apa adanya. POOL dari November kami tandai mungkin habis, karena belum ada sumber lain yang memastikannya.",
    "The dots in P.RABBIT and MORT....TY are part of the codes, so copy them as they are. POOL from November is marked as possibly expired, because no other source confirms it yet.",
  ),
  tabel: [
    {
      judul: t("Class yang sudah diumumkan", "Classes announced so far"),
      ket: t("Dari pengumuman resmi, 10 November sampai 25 Desember. Daftar lengkapnya ada di shop dalam game, yang sekarang juga menjelaskan tiap class.", "From the official announcements, 10 November to 25 December. The full list is in the in-game shop, which now describes each class too."),
      kolom: { id: ["Class", "Yang diketahui", "Sejak"], en: ["Class", "What is known", "Since"] },
      data: {
        id: [
          ["Jester", "Membuka surprise box acak yang mengubah stat-nya. Punya 5 tool eksklusif. Bisa dibeli dengan Snowflakes sampai 14 Januari", "25 Des"],
          ["Warrior", "Memakai battle axe untuk menjatuhkan monster yang menyerang. Bisa juga menghancurkan barikade", "25 Des"],
          ["Ranger", "Membawa Fire Gun yang bisa menghentikan monster. Di trailer resminya, monster buta selama 13 detik", "13 Des"],
          ["Guard", "Diperkuat 25 Desember: ping lebih baik, lebih cepat tanpa penalti, mendeteksi pintu keluar lebih awal, dan punya Beeper pendeteksi monster. Night vision menyala otomatis saat blackout", "–"],
          ["Scout", "Upgrade keduanya menambah kecepatan gerak. Sebelum 25 Desember upgrade itu tidak bekerja dengan benar", "–"],
          ["Builder", "Satu-satunya class yang tidak bisa melihat dalam gelap saat blackout", "–"],
          ["Explorer", "Kemampuannya tidak dijelaskan di pengumuman", "21 Nov"],
          ["Clockmaker", "Kemampuannya tidak dijelaskan di pengumuman", "21 Nov"],
        ],
        en: [
          ["Jester", "Opens random surprise boxes that change his stats. Has 5 exclusive tools. Can be bought with Snowflakes until 14 January", "25 Dec"],
          ["Warrior", "Uses a battle axe to knock down attacking monsters. Can also destroy barricades", "25 Dec"],
          ["Ranger", "Carries a Fire Gun that can stun the monster. In the official trailer the monster is blinded for 13 seconds", "13 Dec"],
          ["Guard", "Buffed on 25 December: better ping, more speed with no penalty, early exit detection, and a Beeper that detects monsters. Night vision switches on by itself during a blackout", "–"],
          ["Scout", "The second upgrade raises movement speed. Before 25 December it did not work correctly", "–"],
          ["Builder", "The only class that cannot see in the dark during a blackout", "–"],
          ["Explorer", "The announcement does not explain its abilities", "21 Nov"],
          ["Clockmaker", "The announcement does not explain its abilities", "21 Nov"],
        ],
      },
    },
    {
      judul: t("Misi di dalam ronde", "Quests during a round"),
      ket: t("Misinya opsional. Nama dan hadiahnya terbaca di layar pada trailer resmi 13 Desember, jadi ini hanya contoh.", "Quests are optional. Names and rewards are read from the screen in the official trailer of 13 December, so these are only examples."),
      kolom: { id: ["Misi", "Yang dilakukan", "Hadiah"], en: ["Quest", "What to do", "Reward"] },
      data: {
        id: [
          ["Escape the monster up close", "Lolos dari monster dari jarak dekat 3 kali. Bertanda HARD, berwarna merah", "100 Alum"],
          ["Find hidden relics", "Temukan 3 relic tersembunyi", "15 Alum"],
          ["Hold the zone", "Bertahan di zona selama 20 detik", "10 Alum"],
          ["Push players", "Dorong 2 pemain", "6 Alum"],
        ],
        en: [
          ["Escape the monster up close", "Get away from the monster at close range 3 times. Marked HARD, in red", "100 Alum"],
          ["Find hidden relics", "Find 3 hidden relics", "15 Alum"],
          ["Hold the zone", "Stay in the zone for 20 seconds", "10 Alum"],
          ["Push players", "Push 2 players", "6 Alum"],
        ],
      },
    },
  ],
  angka: [
    {
      judul: t("Mortalis dan tiga wujudnya", "Mortalis and his three forms"),
      ket: t("Dari catatan update resmi 25 Desember. Tiap wujud punya animasi, suara, dan jumpscare sendiri.", "From the official update notes of 25 December. Each form has its own animations, sounds and jumpscares."),
      baris: [
        { nama: "The Mimic", id: "Menyamar sebagai pemain dan meniru gerakannya.", en: "Disguises himself as a player and imitates their movements." },
        { nama: "Peekaboo", id: "Bernyanyi dengan mata tertutup. Diamlah saat dia di dekatmu.", en: "Sings with his eyes closed. Stay still when he is near." },
        { nama: "The Acrobat", id: "Melompat dan berguling liar menembus kerumunan.", en: "Jumps and rolls wildly through the crowd." },
        { nama: "Santa", id: "Saat pintu keluar terbuka, Mortalis berubah jadi Santa. Tertangkap olehnya memberi 10 Snowflakes.", en: "When the exits open, Mortalis turns into Santa. Getting caught by him gives you 10 Snowflakes." },
      ],
    },
    {
      judul: t("Event Natal dan Snowflakes", "Christmas event and Snowflakes"),
      ket: t("Dari catatan update resmi 25 Desember. Berakhir sekitar 14 Januari.", "From the official update notes of 25 December. It ends around 14 January."),
      baris: [
        { nama: t("Ronde event", "Event rounds"), id: "Tiap ronde kedua adalah ronde event selama 7 menit.", en: "Every second round is an event round lasting 7 minutes." },
        { nama: t("Mengumpulkan kado", "Collecting gifts"), id: "Ambil kado yang jatuh, lalu antar ke Gift Booth untuk mendapat Snowflakes.", en: "Pick up falling gifts and bring them to the Gift Booth for Snowflakes." },
        { nama: t("Tas", "Bag"), id: "Bisa di-upgrade sampai muat 5 kado.", en: "Can be upgraded to carry up to 5 gifts." },
        { nama: t("Tugas", "Tasks"), id: "Memberi Snowflakes tambahan.", en: "Give extra Snowflakes." },
        { nama: t("Belanja Snowflakes", "Spending Snowflakes"), id: "Beli hadiah berisi emote eksklusif, atau class Jester.", en: "Buy presents with exclusive emotes, or the Jester class." },
        { nama: "Emote Common", id: "Snow Angel, Cursed Gift, Snowball, Mittens, dan Countdown.", en: "Snow Angel, Cursed Gift, Snowball, Mittens and Countdown." },
        { nama: "Emote Rare", id: "Ice Skater, Carol, Snowman, Living Tree, dan Midnight.", en: "Ice Skater, Carol, Snowman, Living Tree and Midnight." },
        { nama: "Emote Legendary", id: "Sled Ride, Reindeer, dan Frozen King. Kereta luncurnya benar-benar bisa dinaiki, dan bola salju dari Snowball bisa dilempar.", en: "Sled Ride, Reindeer and Frozen King. You can actually ride the sled, and throw the snowballs from Snowball." },
      ],
    },
    {
      judul: t("Bon dalam angka", "Bon in numbers"),
      ket: t("Angka terakhir dari catatan update resmi. Pumpkin Rabbit dan Mortalis belum punya angka resmi.", "The latest figures from the official update logs. Pumpkin Rabbit and Mortalis have no official numbers yet."),
      baris: [
        { nama: t("Kecepatan", "Speed"), id: "31, sedangkan sprint-mu 32,5. Jadi kamu sedikit lebih cepat selama stamina ada. Developer menyebut angka 9 November ini sementara.", en: "31, while your sprint is 32.5. You are slightly faster as long as you have stamina. The developer called these 9 November values temporary." },
        { nama: t("Ganti target", "Switching targets"), id: "Tiap 3 detik, dulu 6 detik.", en: "Every 3 seconds, down from 6." },
        { nama: t("Jarak serang", "Attack range"), id: "8, dulu 10.", en: "8, down from 10." },
        { nama: "Vent", id: "Dia keluar masuk lewat vent, dengan suara yang bisa kamu dengar. Setelah keluar, dia diam 1 detik.", en: "He moves through vents, and you can hear him. After coming out he waits 1 second." },
        { nama: t("Di dekat pintu keluar", "Near the exits"), id: "Terlalu lama menunggu di pintu keluar membuatnya mengamuk. Kecepatannya jadi 72 dan sekali tangkap langsung mati.", en: "Waiting too long at the exit doors enrages him. His speed jumps to 72 and one catch kills you instantly." },
      ],
    },
    {
      judul: t("Bantuan untuk pemain baru", "Help for new players"),
      ket: t("Kamu dihitung pemain baru selama belum lolos 2 kali. Dari catatan 28 dan 31 Oktober.", "You count as a new player until you have escaped 2 times. From the logs of 28 and 31 October."),
      baris: [
        { nama: "Spawn Protection", id: "15 detik di awal ronde. Pemain berpengalaman mendapat 5 detik.", en: "15 seconds at the start of a round. Experienced players get 5 seconds." },
        { nama: t("Saat dikejar", "When chased"), id: "Bon mengejar pemain baru dengan kecepatan 25.", en: "Bon chases new players at a speed of 25." },
        { nama: "EXIT", id: "Pintu keluar diberi label dan penunjuk jarak.", en: "Exit doors show a label and the distance to them." },
        { nama: "Tutorial", id: "Menjelaskan aturan dasar saat pertama main.", en: "Explains the basics when you first play." },
      ],
    },
    {
      judul: t("Blackout dan fuse box", "Blackouts and fuse boxes"),
      ket: t("Sabotage pertama di game ini, sejak 12 November.", "The first sabotage in the game, since 12 November."),
      baris: [
        { nama: t("Yang terjadi", "What happens"), id: "Semua lampu di map padam. Paling banyak sekali dalam satu ronde.", en: "Every light on the map goes out. It happens at most once per round." },
        { nama: t("Cara menyalakannya", "How to fix it"), id: "Perbaiki 4 fuse box yang tersebar di map.", en: "Repair 4 fuse boxes spread around the map." },
        { nama: "Push", id: "Kamu bisa mendorong pemain yang sedang memperbaiki, lalu menyelesaikannya sendiri untuk 20 Alum.", en: "You can push away someone who is repairing and finish it yourself for 20 Alum." },
        { nama: t("Senter", "Flashlight"), id: "Diperkuat dari 0,5 ke 2 pada 13 November, dengan sudut cahaya yang lebih baik.", en: "Buffed from 0.5 to 2 on 13 November, with a better light angle." },
      ],
    },
    {
      judul: t("Teknik slide", "Slide techniques"),
      ket: t("Dari pengumuman 8 Desember, untuk keyboard. Keduanya tidak berlaku di mode The Hunter.", "From the 8 December announcement, for keyboard. Neither works in The Hunter mode."),
      baris: [
        { nama: "Slide", id: "Tekan C. Kamu bisa berbelok dan membatalkannya, tapi stamina tidak pulih selama slide.", en: "Press C. You can turn and cancel it, but stamina does not recover while sliding." },
        { nama: "Basic Link (Slide-Hop)", id: "Tahan W, tekan C, tunggu 0,12 sampai 0,22 detik, lalu Space. Begitu mendarat, tekan C lagi dalam 0,08 detik. Jangan tekan C di udara.", en: "Hold W, press C, wait 0.12 to 0.22 seconds, then press Space. Press C again within 0.08 seconds of landing. Do not press C in the air." },
        { nama: "Launch Hop", id: "Lakukan 2 Basic Link. Di slide ketiga, tekan Space 0,12 sampai 0,16 detik setelah C untuk melompat tinggi ke depan. Cooldown 6 detik.", en: "Do 2 Basic Links. On the third slide, press Space 0.12 to 0.16 seconds after C to launch high and forward. 6-second cooldown." },
      ],
    },
    {
      judul: t("Item, map, dan mode", "Items, maps and modes"),
      ket: t("Yang disebut di pengumuman resmi sampai 25 Desember.", "Named in the official announcements up to 25 December."),
      baris: [
        { nama: "Blink", id: "Memindahkanmu ke tempat acak di map.", en: "Teleports you to a random spot on the map." },
        { nama: "Enduro", id: "Memulihkan stamina.", en: "Restores your stamina." },
        { nama: "Map", id: "Mansion, Pool, dan Sewers termasuk yang disebut. Sejak Desember ada juga versi musim dinginnya.", en: "Mansion, Pool and Sewers are among those named. Winter versions arrived in December." },
        { nama: "Christmas Market", id: "Map event bersalju sejak 25 Desember, dengan musik, kabut, dan lagu escape sendiri.", en: "A snowy event map since 25 December, with its own music, fog and escape themes." },
        { nama: "The Hunter", id: "Mode petak umpet sejak awal Desember. Pesan developernya: ini bukan kejar-kejaran, jadi bersembunyilah.", en: "A hide and seek mode since early December. The developer's advice: this is not tag, so hide." },
        { nama: t("Isi server", "Server size"), id: "Paling banyak 12 pemain. Ada juga server khusus voice chat.", en: "Up to 12 players. There is also a dedicated voice chat server." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Di mana memasukkan kode STAY ALIVE?", "Gabung dulu ke grup Roblox definitely not larpers. Di dalam game, buka SHOP di sisi kiri, pilih PROMO CODE, tempel kodenya, lalu tekan REDEEM."],
      en: ["Where do I enter STAY ALIVE codes?", "Join the definitely not larpers Roblox group first. In the game, open SHOP on the left side, choose PROMO CODE, paste the code and press REDEEM."],
    },
    {
      soal: "kode",
      id: ["Di mana kode baru diumumkan?", "Di channel announcements Discord resminya dan di grup Roblox developernya. Sejauh ini semua kodenya datang bersama update besar."],
      en: ["Where are new codes posted?", "In the announcements channel of the official Discord and in the developer's Roblox group. So far every code has come with a big update."],
    },
    {
      id: ["Untuk apa class di-upgrade?", "Class baru punya kelemahan bawaan. Upgrade lewat Shop, lalu Upgrades, menghapus semua kelemahan itu."],
      en: ["Why upgrade a class?", "Classes start with debuffs. Upgrading them through Shop, then Upgrades, removes all of them."],
    },
    {
      id: ["Bagaimana mendapat badge MASTER?", "Selesaikan satu Red Hard Quest, misi langka berwarna merah. Itu satu-satunya badge gamenya sekarang."],
      en: ["How do I get the MASTER badge?", "Complete one Red Hard Quest, the rare quest shown in red. It is the game's only badge for now."],
    },
    {
      id: ["Kenapa tidak bisa air jump lagi?", "Developer menghapusnya bersama sistem slide baru, karena pemain bisa mencapai tempat yang tidak terjangkau monster atau terlempar keluar map. Launch Hop dibuat sesudahnya, tapi tidak berlaku di The Hunter."],
      en: ["Why is the air jump gone?", "The developer removed it with the new slide system, because players could reach spots the monster could not, or get thrown out of the map. Launch Hop came afterwards, but it does not work in The Hunter."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/CXCNU8Qafx",
    id: ["Dirangkum dari pengumuman di", "Discord resmi STAY ALIVE"],
    en: ["Summarised from the announcements on the", "official STAY ALIVE Discord"],
  },
  update: [
    { waktu: "2026-12-25T03:47:13Z", besar: true, kode: [],
      id: ["Mortalis dan Christmas Market", "Update v0.3.0 membawa monster ketiga dengan tiga wujud, event Natal, serta class Jester dan Warrior."],
      en: ["Mortalis and the Christmas Market", "Update v0.3.0 brings a third monster with three forms, a Christmas event, and the Jester and Warrior classes."],
      rincian: {
        id: ["Mortalis: The Mimic, Peekaboo, dan The Acrobat, lalu berubah jadi Santa saat pintu keluar terbuka", "Event: antar kado ke Gift Booth untuk Snowflakes di ronde event 7 menit", "Emote: 13 emote terbatas", "Jester: surprise box acak dan 5 tool eksklusif", "Warrior: battle axe untuk menjatuhkan monster dan menghancurkan barikade", "Guard: ping lebih baik, lebih cepat, dan Beeper pendeteksi monster", "Scout: upgrade kedua kini benar-benar menambah kecepatan", "Tampilan: menu, shop, dan inventory baru, dengan penjelasan class dan statistik pemain", "Send Gifts: kirim class atau emote ke teman", "Pengaturan: grafis untuk perangkat lemah, efek emote pemain lain, dan volume terpisah"],
        en: ["Mortalis: The Mimic, Peekaboo and The Acrobat, then Santa once the exits open", "Event: bring gifts to the Gift Booth for Snowflakes in 7-minute event rounds", "Emotes: 13 limited ones", "Jester: random surprise boxes and 5 exclusive tools", "Warrior: a battle axe that knocks down monsters and destroys barricades", "Guard: better ping, more speed, and a Beeper that detects monsters", "Scout: the second upgrade now really adds speed", "Interface: a new menu, shop and inventory, with class descriptions and player stats", "Send Gifts: send classes or emotes to friends", "Settings: graphics for weaker devices, other players' emote effects, and separate volumes"],
      } },
    { waktu: "2026-12-13T16:49:55Z", besar: true, kode: ["HUNTER", "P.RABBIT", "MORT....TY"],
      id: ["Pumpkin Rabbit dan class Ranger", "Monster kedua hadir, hasil voting pemain di bulan November. Ranger membawa Fire Gun untuk menghentikan monster."],
      en: ["Pumpkin Rabbit and the Ranger class", "The second monster is here, picked by player vote in November. Ranger brings a Fire Gun that stuns the monster."],
      gambar: gbr("fire-gun", "Cuplikan trailer resmi STAY ALIVE: tembakan Fire Gun menyala merah di perpustakaan, dengan tulisan Monster is blinded for 13s", "Frame from the official STAY ALIVE trailer: a red Fire Gun blast in the library, with the text Monster is blinded for 13s") },
    { waktu: "2026-12-08T13:32:54Z", besar: true, kode: [],
      id: ["The Hunter, map musim dingin, dan slide baru", "Update tiga bagian yang dirilis selama tiga hari."],
      en: ["The Hunter, winter maps and new sliding", "A three-part update released over three days."],
      rincian: {
        id: ["Mode baru: The Hunter, petak umpet", "Map: versi musim dingin dari map yang ada", "Slide: bisa berbelok dan dibatalkan, tapi air jump dihapus", "Teknik: Slide-Hop dan Launch Hop, tidak berlaku di The Hunter", "Emote: 6 dance baru"],
        en: ["New mode: The Hunter, hide and seek", "Maps: winter versions of existing maps", "Sliding: you can turn and cancel, but the air jump is gone", "Techniques: Slide-Hop and Launch Hop, not in The Hunter", "Emotes: 6 new dances"],
      } },
    { waktu: "2026-11-21T22:46:37Z", kode: [],
      id: ["Misi, Blink, dan Enduro", "Misi opsional muncul di tengah ronde. Bon sekarang diam 1 detik setelah keluar dari vent."],
      en: ["Quests, Blink and Enduro", "Optional quests now appear during a round. Bon waits 1 second after leaving a vent."],
      rincian: {
        id: ["Blink: teleport ke tempat acak", "Enduro: memulihkan stamina", "Emote: 3 baru"],
        en: ["Blink: teleports you to a random spot", "Enduro: restores stamina", "Emotes: 3 new ones"],
      } },
    { waktu: "2026-11-21T11:49:19Z", besar: true, kode: ["POOL"],
      id: ["Map Pool, Explorer, dan Clockmaker", "Satu map dan dua class baru. Bon berganti target tiap 3 detik, bukan 6, supaya tidak lagi melewati pemain begitu saja."],
      en: ["Pool map, Explorer and Clockmaker", "One new map and two new classes. Bon switches targets every 3 seconds instead of 6, so he no longer runs past players."],
      gambar: gbr("pool", "Cuplikan trailer resmi STAY ALIVE: kolam renang gelap di map Pool dengan lantai pucat dan bangku di dinding", "Frame from the official STAY ALIVE trailer: the dark swimming pool of the Pool map with a pale floor and benches along the wall") },
    { waktu: "2026-11-13T23:46:13Z", kode: [],
      id: ["Perbaikan kamera HP", "Kamera tidak lagi bergerak sendiri saat berlari."],
      en: ["Mobile camera fix", "The camera no longer moves on its own while running."] },
    { waktu: "2026-11-13T08:51:21Z", kode: [],
      id: ["Blackout lebih jarang", "Paling banyak satu per ronde, dengan jeda 95 detik, sebelumnya 35. Senter jauh lebih terang."],
      en: ["Fewer blackouts", "At most one per round, with an interval of 95 seconds, up from 35. Flashlights are much brighter."] },
    { waktu: "2026-11-12T19:46:27Z", besar: true, kode: [],
      id: ["Sabotage pertama: blackout", "Semua lampu padam sampai pemain memperbaiki 4 fuse box. Server voice chat juga dibuka."],
      en: ["First sabotage: blackout", "All lights go out until players repair 4 fuse boxes. A voice chat server opened too."],
      gambar: gbr("blackout", "Cuplikan video resmi STAY ALIVE: lorong gelap saat blackout dengan penanda Fuse Box", "Frame from an official STAY ALIVE video: a dark hallway during a blackout with a Fuse Box marker"),
      rincian: {
        id: ["Fuse box: dorong pemain lain dan selesaikan sendiri untuk 20 Alum", "Guard: night vision otomatis", "Builder: tidak bisa melihat dalam gelap", "Perbaikan: pemain tidak lagi muncul di dalam kotak hitam"],
        en: ["Fuse boxes: push others away and finish the repair for 20 Alum", "Guard: automatic night vision", "Builder: cannot see in the dark", "Fix: players no longer spawn inside a black square"],
      } },
    { waktu: "2026-11-10T19:25:09Z", kode: [],
      id: ["Stamina dan Guard", "Stamina tidak lagi pulih saat slide. Cooldown ping Guard turun dari 60 ke 30 detik, dan ada 3 emote baru."],
      en: ["Stamina and Guard", "Stamina no longer recovers while sliding. Guard's ping cooldown went from 60 to 30 seconds, and 3 emotes were added."] },
    { waktu: "2026-11-09T16:45:20Z", kode: [],
      id: ["Lari lebih cepat dari Bon", "Bon turun dari 34 ke 31, sprint pemain naik dari 30 ke 32,5. Mansion mendapat 2 tempat slide baru."],
      en: ["Faster than Bon", "Bon went from 34 to 31, and player sprint from 30 to 32.5. Mansion got 2 new slide spots."] },
    { waktu: "2026-11-06T11:37:52Z", besar: true, kode: ["500K"],
      id: ["Map Mansion, upgrade class, dan kode", "Map baru yang jadi urutan pertama di rotasi. Promo code juga mulai berlaku."],
      en: ["Mansion map, class upgrades and codes", "A new map that comes first in the rotation. Promo codes started too."],
      gambar: gbr("mansion", "Cuplikan trailer resmi STAY ALIVE: pintu ganda terbuka di lorong merah map Mansion", "Frame from the official STAY ALIVE trailer: open double doors in a red hallway of the Mansion map"),
      rincian: {
        id: ["Class: upgrade lewat Shop menghapus kelemahannya", "Emote: 9 baru", "Spectate: setelah lolos, kamu bisa menonton pemain lain dan Bon"],
        en: ["Classes: upgrades in the Shop remove their debuffs", "Emotes: 9 new ones", "Spectating: after escaping you can watch other players and Bon"],
      } },
    { waktu: "2026-11-01T01:17:12Z", kode: [],
      id: ["Spawn Protection dan anti-camping", "Awal ronde lebih aman, terutama untuk pemain baru. Menunggu di pintu keluar membuat Bon mengamuk."],
      en: ["Spawn Protection and anti-camping", "The start of a round is safer, above all for new players. Waiting at the exits enrages Bon."] },
    { waktu: "2026-10-30T17:52:52Z", kode: [],
      id: ["Tutorial dan penunjuk EXIT", "Pintu keluar kini menunjukkan jaraknya. Bon melambat dari 34 ke 32."],
      en: ["Tutorial and EXIT indicator", "Exit doors now show how far away they are. Bon slowed down from 34 to 32."] },
    { waktu: "2026-10-27T17:27:39Z", kode: [],
      id: ["Patch pertama", "Jumpscare baru, Bon lebih lambat (36 ke 34), jarak serangnya turun dari 10 ke 8, dan suara vent ditambahkan."],
      en: ["First patch", "A new jumpscare, a slower Bon (36 to 34), attack range down from 10 to 8, and new vent sounds."] },
  ],
};
