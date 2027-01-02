// Halaman topik Fisch: New Year Nessie dan perayaan tahun baru 2027 (31 Des 2026 sampai 9 Jan 2027).
// Bahan: pengumuman resmi 31 Des 2026 di Discord, teks quest dan kartu ikan dari dalam game, jawaban pemain di Discord resminya
// (31 Des 2026 17:00 UTC sampai 2 Jan 2027 03:59 UTC), wiki resminya (fischipedia.org, dibaca 2 Jan 2027, cuma faktanya), dan dua panduan
// pemain yang ditaut di daftar panduan: koordinat Launch Tube dan banner, urutan tujuh quest, serta stat Countdown Caster. Koordinatnya dibulatkan.
// Yang tidak diumumkan (peluang Nessie, jarak dan jumlah orang untuk Celebration, pity) ditulis sebagai tebakan pemain atau tidak diketahui.
// Sengaja tidak ditulis: harga Robux, giveaway, nama pemain, kreator, dan staf. Tak ada yang diuji di dalam game.
const n = (id, en) => ({ id, en });
const G = "/assets/catatan/fisch";
export const UKURAN_NESSIE = {
  "nessie-kartu": [500, 594], "nessie-tangkap": [642, 200], "nessie-mutasi": [1000, 335],
  "boomer-pasokan": [527, 203], "boomer-tube": [577, 240], "boomer-tukar": [671, 400], "papan-2027": [500, 190], "moosewood-malam": [1000, 220],
  "bait-crate": [297, 452], "kembang-api": [627, 112], "party-pete": [346, 240], "skin-wishkeeper": [745, 495], "kacamata-2027": [640, 290],
  "botol-peti": [418, 262], "botol-isi": [1000, 634],
};
export const IKON_NESSIE = ["celebration-4", "celebration-6"];
const g = (nama, id, en, penuh) => ({ src: `${G}/${nama}.webp`, lebar: UKURAN_NESSIE[nama][0], tinggi: UKURAN_NESSIE[nama][1], id, en, ...(penuh ? { penuh } : {}) });

export const nessie = {
  judul: n("Dari quest Boomer sampai New Year Nessie", "From Boomer's quests to the New Year Nessie"),
  selesai: "2027-01-09T17:00:00Z",
  ket: n(
    "Aturan event dari pengumuman resmi 31 Desember 2026. Langkah quest dari teks di dalam game, jawaban pemain di Discord resminya, dan dua panduan pemain, sampai 2 Januari 2027.",
    "Event rules come from the official 31 December 2026 post. Quest steps come from the in-game text, answers on the official Discord and two player guides, up to 2 January 2027.",
  ),
  baris: [
    { nama: n("Cara mendapat New Year Nessie", "How to get the New Year Nessie"),
      id: "Selesaikan tujuh quest Boomer di Moosewood. Sesudah itu New Year Nessie bisa ditangkap di air mana pun, dengan rod apa pun. Ia bukan hunt dan tidak punya kolam khusus. Waktunya sampai 9 Januari pukul 12 PM EST.",
      en: "Finish Boomer's seven quests at Moosewood. After that, the New Year Nessie (many players write New Years Nessie) can be caught in any water, with any rod. She isn't a hunt and has no special pool. You have until 9 January at 12 PM EST.",
      langkah: {
        id: ["Temui Boomer di gerobak kembang api, dermaga Moosewood (GPS 371, 135, 220).", "Kerjakan ketujuh questnya. Yang biasanya paling lama adalah Gunpowder Pouch dan lima cookie.", "Katakan \"I saw it\" ke Boomer di akhir pertunjukan. Kamu mendapat Countdown Caster, dan Nessie mulai bisa muncul.", "Memancinglah di dekat pemain lain saat Clear dan malam. Tangkapan pertama jauh lebih mudah daripada yang berikutnya."],
        en: ["Meet Boomer at the fireworks cart on the Moosewood docks (GPS 371, 135, 220).", "Do all seven quests. The Gunpowder Pouch and the five cookies usually take the longest.", "Tell Boomer \"I saw it\" when the show is over. You get the Countdown Caster, and Nessie can start to appear.", "Fish near other players when it is Clear and night. Your first catch is much easier than the ones after it."],
      } },
    { nama: n("Cuaca, waktu, musim, dan bait", "Weather, time, season and bait"),
      id: "Kartu bestiary-nya mencantumkan Clear, Night, dan Winter. Itu menaikkan peluang, bukan syarat. Resilience-nya -20,27%, dan Progress Speed dipotong 73%.",
      en: "Her bestiary card lists Clear, Night and Winter. Those raise your odds, they aren't required. Her Resilience is -20.27%, and your Progress Speed is cut by 73%.",
      butir: {
        id: ["Bait: kartu di jam-jam pertama menulis Truffle Worm. Sejak 1 Januari, pemain melihat kartunya tidak punya bait favorit lagi. Jadi pakai bait yang kamu punya.", "Terlalu terang? Sundial Totem mengubah siang menjadi malam. Harganya 2.000 C$ di Sunstone Island, menurut satu panduan.", "Tempatnya bebas. Pemain menangkapnya antara lain di Gingerbread Town dan Hades' Underworld."],
        en: ["Bait: cards from the first hours said Truffle Worm. Since 1 January, players see no preferred bait on the card any more. So use whatever bait you have.", "Still daytime? A Sundial Totem turns day into night. It costs C$2,000 on Sunstone Island, according to one guide.", "The spot is up to you. Players caught her in Gingerbread Town and Hades' Underworld, among other places."],
      },
      foto: [g("nessie-kartu", "Kartu bestiary New Year Nessie", "The New Year Nessie bestiary card")] },
    { nama: n("Sebelum menemui Boomer", "Before you talk to Boomer"),
      id: "Dua hal kecil ini menghemat waktu dan mencegah penyesalan di quest ketiga.",
      en: "Two small things save time and prevent regrets in the third quest.",
      butir: {
        id: ["Tukar kode Happy2027. Hadiahnya termasuk 27 Firecracker Bait, dan satu tangkapan dengan bait itu sudah memberi satu dari tiga mutasi yang diminta. Wiki resminya menulis syarat level 25, dan juga Lucky+ IV serta Insight IV selama 27 menit, jadi tukarkan tepat sebelum memancing.", "Favoritkan ikan, relic, dan crate yang ingin kamu simpan, saran seorang pemain. Boomer mengambil barang dari inventory-mu sendiri."],
        en: ["Redeem the code Happy2027. It includes 27 Firecracker Bait, and one catch with that bait already gives you one of the three mutations you need. The official wiki lists a level 25 requirement, plus 27 minutes of Lucky+ IV and Insight IV, so redeem it right before you fish.", "Favorite the fish, relics and crates you want to keep, one player advises. Boomer takes things out of your own inventory."],
      } },
    { nama: "Quest 1: The Workshop Accident",
      id: "Boomer meledakkan bengkelnya sendiri, dan tiga perlengkapannya jatuh ke laut. Pancing satu dari tiap pulau, urutannya bebas. Peluangnya 1 banding 20 per tangkapan, di titik mana pun di sekitar pulau itu.",
      en: "Boomer blew up his own workshop, and three of his supplies landed in the sea. Fish up one at each island, in any order. The chance is 1 in 20 per catch, at any spot around that island.",
      butir: {
        id: ["Gunpowder Pouch: Roslit Bay (GPS -2028, 130, 541). Satu panduan menyarankan laut luarnya, bukan kolam yang terlindung.", "Fuse Spool: Sunstone Island (GPS -840, 80, -980).", "Shell Casings: Terrapin Island (GPS -200, 130, 1925).", "Pakai rod yang cepat, karena tiap tangkapan adalah satu percobaan. Beberapa pemain butuh 40 menit sampai lebih dari satu jam untuk Gunpowder Pouch.", "Apakah efek Scavenger membantu? Pemain tidak sepakat. Sebagian besar bilang peluangnya tetap."],
        en: ["Gunpowder Pouch: Roslit Bay (GPS -2028, 130, 541). One guide recommends the outer ocean there, not the sheltered pond.", "Fuse Spool: Sunstone Island (GPS -840, 80, -980).", "Shell Casings: Terrapin Island (GPS -200, 130, 1925).", "Bring a fast rod, because every catch is another try. Several players needed 40 minutes to over an hour for the Gunpowder Pouch.", "Does the Scavenger effect help? Players disagree. Most say the chance is fixed."],
      },
      foto: [g("boomer-pasokan", "Ketiga perlengkapan sudah lengkap", "All three supplies collected", 420)] },
    { nama: "Quest 2: Tube Hunt",
      id: "Cari 6 Launch Tube di Moosewood. Bentuknya kaleng pendek bergaris kuning dan putih yang berdiri di salju. Tabung berkabel yang sudah berdiri di dermaga tidak dihitung. Koordinat ini dibulatkan dari satu panduan:",
      en: "Find 6 Launch Tubes around Moosewood. They are short cans with yellow and white stripes, standing in the snow. The cabled ones already standing on the docks don't count. These coordinates are rounded from one guide:",
      butir: {
        id: ["Kanan papan Top Time, di dekat hadiah: 396, 135, 329.", "Depan toko Merchant: 458, 151, 255.", "Dekat Angler, di sisi kolam: 498, 151, 285.", "Dekat Appraiser, di kiri Merchant: 440, 151, 205.", "Sisi kiri rumah Crew: 586, 164, 212.", "Depan patung Crew Ratings: 603, 165, 254.", "Hadiahnya 25 Firecracker Bait. Dua pemain tidak bisa melihat salah satu tabung, satu di antaranya bahkan sesudah pindah server. Belum ada solusi yang dipastikan."],
        en: ["Right of the Top Time board, by the presents: 396, 135, 329.", "In front of the Merchant's shop: 458, 151, 255.", "By the Angler, on the pond side: 498, 151, 285.", "By the Appraiser, left of the Merchant: 440, 151, 205.", "On the left side of the Crew house: 586, 164, 212.", "In front of the Crew Ratings statue: 603, 165, 254.", "The reward is 25 Firecracker Bait. Two players couldn't see one of the tubes, one of them even after changing servers. There is no confirmed fix yet."],
      },
      foto: [g("boomer-tube", "Quest log menandai tabung yang sudah ditemukan", "The quest log ticks off each tube you find", 420)] },
    { nama: "Quest 3: A Splash of Color",
      id: "Boomer meminta 3 ikan dengan 3 mutasi berbeda dan menyebut tiga nama dari tasmu. Baca dulu sebelum menjawab \"Take them.\", karena barangnya tidak kembali. Ia bisa menyebut relic atau crate langka. Kalau sayang, jawab \"Not those ones.\"",
      en: "Boomer wants 3 fish with 3 different mutations, and he names three from your bag. Read them before you answer \"Take them.\", because you don't get them back. He may name rare relics or crates. To keep them, answer \"Not those ones.\"",
      butir: {
        id: ["Ini bukan perintah menangkap ikan yang ia sebut. Ikan bermutasi apa pun di tasmu bisa dipakai.", "Belum ada yang menunjukkan apa yang ia tawarkan sesudah \"Not those ones.\" Jadi favoritkan barang langkamu sebelum bicara dengannya.", "Shiny, Sparkling, Big, Tiny, dan Glitched adalah atribut, bukan mutasi.", "Firecracker Bait selalu memberi mutasi Firecracking. Cukup satu tangkapan, lalu lepas lagi.", "Magma Rod memberi Ember di sekitar sepertiga tangkapan. Rod ini gratis dari Orc di Roslit Bay (GPS -1850, 165, 160), ditukar dengan Pufferfish. Lepas dulu Firecracker Bait-nya.", "Appraiser juga bisa memberi mutasi, tetapi untung-untungan. Jangan appraise ikan yang mutasinya sudah kamu butuhkan, karena bisa berubah.", "Quest log menulis \"Obtain\", jadi ikan dari teman seharusnya juga bisa.", "Seorang pemain bilang Lunar tidak dihitung.", "Kalau tidak terjadi apa-apa, bicara lagi dengan Boomer."],
        en: ["He isn't ordering you to catch the fish he names. Any mutated fish in your bag can work.", "Nobody has shown what he offers after \"Not those ones.\" So favorite your rare items before you talk to him.", "Shiny, Sparkling, Big, Tiny and Glitched are attributes, not mutations.", "Firecracker Bait always gives the Firecracking mutation. One catch is enough, then take it off again.", "The Magma Rod gives Ember on about a third of its catches. It is free from the Orc in Roslit Bay (GPS -1850, 165, 160) in exchange for a Pufferfish. Take the Firecracker Bait off first.", "The Appraiser can add a mutation too, but that is a gamble. Don't appraise a fish that already has a mutation you need, because it can change.", "The quest log says \"Obtain\", so a fish from a friend should work as well.", "One player says Lunar didn't count.", "If nothing happens, talk to Boomer again."],
      },
      foto: [g("boomer-tukar", "Boomer menyebut tiga barang dari tas pemain", "Boomer names three items from the player's bag", 480)] },
    { nama: "Quest 4: The Test Launch",
      id: "Nyalakan kembang api uji coba tepat di samping Boomer. Kamu terlempar ke atap. Jalan kembali, bilang bahwa kamu sudah mendarat, lalu ambil lima kembang api darinya.",
      en: "Light the test firework right next to Boomer. It launches you onto a roof. Walk back, tell him you landed, and take the five fireworks he gives you." },
    { nama: n("Quest 5: banner dan cookie", "Quest 5: banners and cookies"),
      id: "Di The Festival Committee kamu membantu dua NPC, urutannya bebas. Festival Decorator minta 8 banner dipasang di tempat bertanda bintang biru. Festival Baker minta 5 cookie. Ia bertopi koki putih, di antara papan 2027 dan papan Top C$. Hadiahnya 1.000 Peppermint.",
      en: "In The Festival Committee you help two NPCs, in any order. The Festival Decorator needs 8 banners hung at the blue star markers. The Festival Baker needs 5 cookies. Look for the white chef's hat between the 2027 sign and the Top C$ board. The reward is 1,000 Peppermints.",
      butir: {
        id: ["Kiri Skin Merchant: 418, 135, 208.", "Belakang Phineas: 466, 151, 275.", "Kiri tangga: 513, 151, 257.", "Rumah hijau, dinding luar di belakang pohon: 518, 151, 243.", "Rumah hijau, dekat jendela di samping Merchant: 482, 151, 217.", "Dinding di belakang pohon di kiri tempat itu: 480, 151, 206.", "Belakang Captain Ahab: 431, 142, 300.", "Belakang rumah Crew: 609, 166, 189.", "Cookie jenis apa pun diterima dan boleh dicampur. Bicara dulu dengan Baker, lalu naik Northstar Express ke North Pole.", "Sugar Cookie lebih suka siang yang Clear, Molasses Cookie malam yang Clear. Bait untuk keduanya Gingerbread Grub.", "Lebih cepat lagi: buka Holiday atau Northstar present yang kamu simpan. Cookie bisa keluar dari sana, kata beberapa pemain. Dua pemain bilang membeli present pun lebih cepat daripada memancing."],
        en: ["Left of the Skin Merchant: 418, 135, 208.", "Behind Phineas: 466, 151, 275.", "Left of the ladder: 513, 151, 257.", "Green house, outer wall behind the tree: 518, 151, 243.", "Green house, by the window next to the Merchant: 482, 151, 217.", "The wall behind the tree to the left of that spot: 480, 151, 206.", "Behind Captain Ahab: 431, 142, 300.", "Behind the Crew house: 609, 166, 189.", "Any kind of cookie counts, and you can mix them. Talk to the Baker first, then take the Northstar Express to the North Pole.", "Sugar Cookies prefer Clear days, Molasses Cookies Clear nights. The bait for both is Gingerbread Grub.", "Faster still: open the Holiday or Northstar presents you saved. Cookies can drop from them, several players say. Two players say even buying presents beats fishing."],
      },
      foto: [g("papan-2027", "Papan 2027 di Moosewood", "The 2027 sign at Moosewood"), g("moosewood-malam", "Moosewood penuh bendera dan lampu untuk tahun baru", "Moosewood dressed up in flags and lights for the new year", true)] },
    { nama: n("Quest 6 dan 7: sumbu utama", "Quests 6 and 7: the main fuse"),
      id: "Di The Grand Finale, pasang satu kembang api di tiap tempat peluncuran sepanjang dermaga, tiga semuanya. Lalu Light It Up menutup rangkaiannya.",
      en: "In The Grand Finale, put one firework into each launch spot along the docks, three in total. Light It Up then closes the questline.",
      langkah: {
        id: ["Kembali ke Boomer dan jawab \"pointy end up\".", "Nyalakan sumbu utama, kabel hitam di pasir.", "Tonton pertunjukannya. Nessie melompat keluar dari air.", "Bilang \"I saw it\" ke Boomer. Hadiahnya Countdown Caster, 5 New Year Nessie Firework, dan 50 Firecracker Bait."],
        en: ["Go back to Boomer and answer \"pointy end up\".", "Light the main fuse, the black cable in the sand.", "Watch the show. Nessie leaps out of the water.", "Tell Boomer \"I saw it\". You get the Countdown Caster, 5 New Year Nessie Fireworks and 50 Firecracker Bait."],
      } },
    { nama: n("Boomer tidak mau menerima Nessie?", "Boomer won't take your Nessie?"),
      id: "Setidaknya lima pemain melaporkan hal ini, dan belum ada jawaban dari developer. Dua pemain memperhatikan bahwa tidak ada quest Nessie di quest log. Menurut kami memang tidak ada yang perlu diserahkan: rangkaian quest-nya selesai di \"I saw it\".",
      en: "At least five players reported this, and the developers haven't answered. Two players noticed that the quest log has no Nessie quest. We think there is nothing to hand in: the questline ends at \"I saw it\".",
      butir: {
        id: ["Belum punya Countdown Caster? Berarti dialog terakhirnya belum selesai. Bicara lagi dengan Boomer.", "Sudah punya rodnya? Simpan Nessie-mu. Menangkapnya sudah mengisi bestiary.", "Seorang pemain kehilangan Nessie-nya sesudah menaruhnya di aquarium storage. Lebih aman simpan di inventory."],
        en: ["No Countdown Caster yet? Then the last dialog isn't finished. Talk to Boomer again.", "Already have the rod? Keep your Nessie. The catch itself fills in the bestiary.", "One player lost Nessie after putting her in aquarium storage. Your inventory is the safer place."],
      } },
    { nama: n("Peluang: yang pertama lebih mudah", "Odds: the first one is easier"),
      id: "Developer menulis bahwa Nessie \"much easier to find until you catch her for the first time\". Angkanya tidak pernah diumumkan, jadi semua angka di bawah ini tebakan pemain.",
      en: "The developers wrote that Nessie is \"much easier to find until you catch her for the first time\". They never gave a number, so every figure below is a player's guess.",
      butir: {
        id: ["Dua pemain menyebut peluang tetap 0,5% yang tidak dipengaruhi Luck biasa. Hanya Celebration yang menaikkannya.", "Seorang kreator video menebak 1/150 untuk yang pertama dan sekitar 1/1.000 sesudahnya.", "Waktunya sangat beragam: ada yang mendapat Nessie di lemparan pertama, ada yang belum dapat sesudah 7 jam.", "Boleh menangkap lebih dari satu. Seorang pemain mendapat 5 dalam 7 jam sendirian."],
        en: ["Two players say it is a fixed 0.5% that normal Luck doesn't change. Only Celebration raises it.", "One video creator guesses 1/150 for the first and about 1/1,000 after that.", "The time varies a lot: some got her on the first cast, another still had none after 7 hours.", "You can catch more than one. One player got 5 in 7 hours alone."],
      },
      foto: [g("nessie-tangkap", "Tangkapan pertama seberat 2.834,4 kg. Angka 0,18% itu tampaknya untuk mutasinya, bukan peluang Nessie", "A first catch of 2,834.4 kg. The 0.18% seems to be for the mutation, not Nessie's odds", 480)] },
    { nama: n("Buff Celebration", "The Celebration buff"),
      pajang: [{ src: `${G}/celebration-4.webp`, nama: "Celebration IV", potret: true }, { src: `${G}/celebration-6.webp`, nama: "Celebration VI", potret: true }],
      id: "Memancing di dekat pemain lain membangun buff ini. Menurut pengumuman resminya, kelompok yang cukup besar memberi sampai 3x Luck, +10% Progress Speed, dan peluang Nessie yang jauh lebih baik.",
      en: "Fishing near other players builds this buff. According to the official post, a big enough group gives up to 3x Luck, +10% Progress Speed and a much better chance at Nessie.",
      butir: {
        id: ["Cari kerumunan di dermaga Moosewood. Server yang ramai lebih penting daripada tempatnya.", "Buff-nya bertingkat. Ikon yang kami lihat sampai tingkat VI, seorang pemain menyebut tingkat 8, dan yang lain menyebut peluang Nessie sampai 10x dengan cukup banyak orang.", "Private server juga bisa, asalkan temanmu ikut berkumpul.", "Jarak maksimal dan jumlah orang per tingkat belum diumumkan. Angka di ikonnya adalah sisa waktu event, bukan sisa buff."],
        en: ["Look for a crowd at the Moosewood docks. A busy server matters more than the spot.", "The buff has levels. The icons we saw go up to level VI, one player mentions level 8, and others mention up to 10x Nessie chance with enough people.", "Private servers work too, as long as your friends gather there.", "The maximum distance and the players needed per level were never announced. The number on the icon is the time left in the event, not in the buff."],
      } },
    { nama: n("Rod terbaik dan cara menang", "Best rod and how to win the fight"),
      id: "Pengumuman resminya mengingatkan: \"Watch out for her fireworks!\" Selama ditarik, kembang apinya mengurangi progress-mu, kata beberapa pemain. Jadi pilih rod yang kamu kuasai, bukan yang baru.",
      en: "The official post warns: \"Watch out for her fireworks!\" While you reel, her fireworks take progress away, several players say. So pick a rod you know well, not a new one.",
      butir: {
        id: ["Resilience dan Control membantu menjaga ikan di dalam bar. Cadangan progress penting karena Progress Speed dipotong 73%.", "Jangan mencoba Countdown Caster untuk pertama kali di sini. Seorang pemain kehilangan streak 14.000 karena itu.", "Pastikan batas berat rodnya cukup. Tangkapan biasa sekitar 2.200 sampai 3.400 kg, tetapi yang Giant bisa jauh lebih berat. Kartu bestiary di halaman ini mencatat 18.081,1 kg.", "Macet saat menarik? Seorang pemain kehilangan Nessie tiga kali seperti itu. Belum ada solusinya."],
        en: ["Resilience and Control help you keep the fish inside the bar. A progress buffer matters because your Progress Speed is cut by 73%.", "Don't try out the Countdown Caster for the first time here. One player lost a 14,000 streak that way.", "Make sure your rod can hold her. Normal catches weigh about 2,200 to 3,400 kg, but Giant ones can be far heavier. The bestiary card on this page shows 18,081.1 kg.", "Stuck while reeling? One player lost Nessie three times like that. There is no known fix yet."],
      } },
    { nama: n("Berat, harga, dan mutasi", "Weight, value and mutations"),
      id: "Nessie bisa membawa mutasi dan atribut seperti ikan lain, jadi harga jualnya sangat berbeda-beda. Harga dasarnya belum kami temukan. Satu contoh: Giant dengan mutasi Nevermoor seberat 10.607,8 kg bernilai 645.072 C$.",
      en: "Nessie can carry mutations and attributes like any other fish, so the sale price varies a lot. We haven't found her base value. One example: a Giant with the Nevermoor mutation at 10,607.8 kg was worth C$645,072.",
      butir: {
        id: ["Biasa: 2.180,8 sampai 3.390 kg di pesan tangkapan yang kami lihat.", "Terberat yang kami lihat: 18.081,1 kg, di kartu bestiary seorang pemain.", "Nilai tukarnya belum jelas. Pemain yang bertanya belum mendapat jawaban yang sama."],
        en: ["Normal: 2,180.8 to 3,390 kg in the catch messages we saw.", "Heaviest we saw: 18,081.1 kg, on a player's bestiary card.", "Her trade value is unclear. Players who asked didn't get matching answers."],
      },
      foto: [g("nessie-mutasi", "Mutasi bisa mengubah seluruh warnanya", "A mutation can change her whole color", true)] },
    { nama: "Countdown Caster",
      id: "Rod hadiah Boomer ini punya 127% Luck, 127% Lure Speed, 0,27 Control, 27% Resilience, 27% Progress Speed, dan batas 2.027.000 kg, menurut satu panduan yang membaca kartunya.",
      en: "Boomer's reward rod has 127% Luck, 127% Lure Speed, 0.27 Control, 27% Resilience, 27% Progress Speed and a 2,027,000 kg limit, according to one guide that read its card.",
      butir: {
        id: ["Selama menarik ikan, rod menghitung mundur dari 10. Di angka nol, kembang api menambah progress dan memberi mutasi Countdown.", "Mutasi Countdown bernilai 7,2x, dengan peluang 25% dari rod ini, menurut wiki resminya.", "Ikan yang mudah bisa tertangkap sebelum hitungannya selesai, kata seorang pemain.", "Pendapat pemain terbagi. Bagus untuk pemain baru, tetapi bukan pengganti rod terbaikmu.", "Rod ini tidak wajib untuk menangkap Nessie."],
        en: ["While you reel, the rod counts down from 10. At zero, fireworks add progress and give the Countdown mutation.", "The Countdown mutation is worth 7.2x, with a 25% chance from this rod, according to the official wiki.", "Easy fish can be caught before the countdown ends, one player says.", "Opinions are split. It is good for new players, but no replacement for your best rod.", "You don't need it to catch Nessie."],
      } },
    { nama: n("Firecracker Bait dan Fisch Fireworks", "Firecracker Bait and Fisch Fireworks"),
      id: "Firecracker Bait meletus di ikanmu setiap beberapa detik dan menambah sedikit progress. Fisch Fireworks hanya hiasan langit, dijual di Boomer's Cart seharga 2.500 C$ per buah.",
      en: "Firecracker Bait pops on your fish every few seconds for a bit of bonus progress. Fisch Fireworks only light up the sky and cost C$2,500 each at Boomer's Cart.",
      butir: {
        id: ["Sumber bait: kode Happy2027 (27), quest 2 (25), dan quest 7 (50). Kadang juga keluar dari Bait Crate biasa. Satu kali membuka crate memberi 5 dari hampir 4.000 bait.", "Polanya antara lain 2027, C$, Fisch Logo, Fish Skeleton, Fishing Rod, Kraken, Megalodon, dan New Year Nessie.", "Di konsol, nama dan harga di Boomer's Cart bisa tidak muncul, kata pemain."],
        en: ["Bait sources: the code Happy2027 (27), quest 2 (25) and quest 7 (50). It also drops rarely from regular Bait Crates. One opening gave 5 out of almost 4,000 baits.", "The patterns include 2027, C$, Fisch Logo, Fish Skeleton, Fishing Rod, Kraken, Megalodon and New Year Nessie.", "On console, Boomer's Cart may not show names or prices, players say."],
      },
      foto: [g("bait-crate", "Firecracker di antara isi Bait Crate", "Firecracker among the Bait Crate results"), g("kembang-api", "Pola Fisch Fireworks di inventory", "Fisch Firework patterns in an inventory", 627)] },
    { nama: n("New Year's Exclusives dan peluangnya", "New Year's Exclusives and their odds"),
      id: "Party Pete berdiri di dekat Boomer dengan tulisan New Year's Rewards. Satu putaran 1.000 Peppermint. Hadiah yang sudah kamu punya diganti 250 Peppermint.",
      en: "Party Pete stands near Boomer under the New Year's Rewards label. One spin costs 1,000 Peppermints. A reward you already own pays back 250 Peppermints.",
      butir: {
        id: ["Super Sparkler (lentera): 25%.", "Disco Ball (bobber): 18%.", "Balloon Husky (skin Hail Husky): 12%.", "Golden Hour (skin Countdown Caster): 2%.", "New Year's Wishkeeper (skin Santa's Wishkeeper): 1%.", "Party Hat dan skin Sparkler Rudolph: sisanya, 42% kalau digabung.", "Pity tidak pernah dipastikan. Seorang pemain menghabiskan 100.000 Peppermint tanpa skin 1% itu, yang lain mendapatkannya di putaran kedua. Tentukan batasmu dulu.", "Butuh Peppermint? Merrylight Meadow dengan Northstar Bait paling sering disarankan."],
        en: ["Super Sparkler (lantern): 25%.", "Disco Ball (bobber): 18%.", "Balloon Husky (Hail Husky skin): 12%.", "Golden Hour (Countdown Caster skin): 2%.", "New Year's Wishkeeper (Santa's Wishkeeper skin): 1%.", "Party Hat and the Sparkler Rudolph skin: the rest, 42% combined.", "No pity was ever confirmed. One player spent 100,000 Peppermints without that 1% skin, another got it on the second spin. Set a limit first.", "Need Peppermints? Merrylight Meadow with Northstar Bait is what players suggest most."],
      },
      foto: [g("party-pete", "Party Pete di Moosewood", "Party Pete at Moosewood"), g("skin-wishkeeper", "Skin New Year's Wishkeeper", "The New Year's Wishkeeper skin")] },
    { nama: n("2027 Glasses dan title-nya", "2027 Glasses and the title"),
      id: "Masa klaimnya sudah lewat. Siapa pun yang masuk ke game antara 31 Desember pukul 6 PM EST dan akhir 1 Januari (EST) mendapat companion hat 2027 Glasses dan title \"Haven't Showered Since 2026\". Cek daftar hat companion dan title-mu kalau kamu melewatkan notifikasinya.",
      en: "The claim window is over. Anyone in the game between 31 December at 6 PM EST and the end of 1 January (EST) got the 2027 Glasses companion hat and the title \"Haven't Showered Since 2026\". Check your companion hats and titles if you missed the popup.",
      foto: [g("kacamata-2027", "Notifikasi 2027 Glasses", "The 2027 Glasses popup")] },
    { nama: "Message in a Bottle",
      id: "Botolnya ada di atas peti di samping Boomer's Cart, harganya 500 C$. Pilih satu ikan, tulis pesan sampai 200 karakter, lalu lempar dari dermaga Moosewood. Ikannya kembali di tahun baru berikutnya dengan mutasi Vintage.",
      en: "The bottle sits on a crate next to Boomer's Cart and costs C$500. Pick one fish, write a message of up to 200 characters and throw it from the Moosewood docks. The fish comes back next New Year's with the Vintage mutation.",
      butir: {
        id: ["Kamu hanya bisa mengirim satu botol, dan ikannya pergi sampai tahun depan.", "Ikanmu tidak muncul di daftar? Ikan favorit disembunyikan, jadi lepas dulu tanda favoritnya. Divine Secret juga tidak bisa dipilih, kata lima pemain, walau satu pemain bilang berhasil.", "Apakah Vintage menggantikan mutasi lama? Belum ada yang tahu, dan pengalinya juga belum diumumkan. Pilihan aman: ikan kesayangan tanpa mutasi mahal.", "Batas akhir pengirimannya tidak disebut. Kirim sebelum event berakhir 9 Januari."],
        en: ["You can only send one bottle, and the fish is gone until next year.", "Fish missing from the list? Favorited fish are hidden, so remove the mark first. Divine Secrets can't be picked either, five players say, though one says it worked.", "Does Vintage replace the old mutation? Nobody knows yet, and its multiplier wasn't announced either. A safe pick is a favorite fish without an expensive mutation.", "The last day to send it isn't stated. Do it before the event ends on 9 January."],
      },
      foto: [g("botol-peti", "Botol di atas peti, 500 C$", "The bottle on its crate, C$500"), g("botol-isi", "Pilih ikan di kiri, tulis pesan di kanan", "Pick a fish on the left, write on the right")] },
    { nama: n("New Year Kraken dan Megalodon", "New Year Kraken and Megalodon"),
      id: "Keduanya bukan bagian dari quest Boomer. Mereka muncul di New Year's Bash, event singkat yang hanya bisa dinyalakan developer, bersama New Year Floppy. Wiki resminya mencatat durasi 2 menit 31 detik dan 10x XP.",
      en: "These aren't part of Boomer's quests. They appear in the New Year's Bash, a short event only the developers can start, along with the New Year Floppy. The official wiki lists a length of 2 minutes 31 seconds and 10x XP.",
      butir: {
        id: ["Peluang menurut wiki: New Year Floppy 50%, Kraken 27%, dan Megalodon 27%.", "Event ini berjalan setidaknya dua kali: sekitar 9:35 PM EST pada 31 Desember dan sekitar tengah malam EST. Apakah akan diulang, belum diumumkan."],
        en: ["Odds according to the wiki: New Year Floppy 50%, Kraken 27% and Megalodon 27%.", "It ran at least twice: around 9:35 PM EST on 31 December and around midnight EST. Whether it returns hasn't been announced."],
      } },
    { nama: n("Yang perlu selesai sebelum 9 Januari", "What to finish before 9 January"),
      id: "Perayaan ini berakhir bersama Fischmas 3, 9 Januari pukul 12 PM EST. Kalau waktumu sedikit, ikuti urutan ini.",
      en: "The celebration ends together with Fischmas 3, on 9 January at 12 PM EST. If you are short on time, go in this order.",
      langkah: {
        id: ["Tukar kode Happy2027. Wiki resminya menulis kode ini berakhir di waktu yang sama.", "Selesaikan quest Boomer untuk Countdown Caster.", "Tangkap Nessie pertamamu, yang peluangnya lebih baik.", "Kirim Message in a Bottle.", "Habiskan Peppermint di toko Fischmas dan New Year's Exclusives."],
        en: ["Redeem the code Happy2027. The official wiki says it expires at the same time.", "Finish Boomer's quests for the Countdown Caster.", "Catch your first Nessie, the one with better odds.", "Send your Message in a Bottle.", "Spend your Peppermints at the Fischmas shops and on New Year's Exclusives."],
      } },
  ],
};
