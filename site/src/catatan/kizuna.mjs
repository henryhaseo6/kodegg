// Catatan KodeGG untuk Kizuna (Roblox, grup Kizuna High 206710124). Bahan: #announcements, #sub-announcements, #update-logs, dan #rules
// Discord resminya (10 Agu sampai 22 Des 2026, diekspor pemilik situs 22 Des 2026; kodenya di worker/src/pengumuman-manual.mjs), screenshot
// kizunahigh.com/codes (22 Des 2026), trailer resmi di Discord-nya, serta deskripsi, badge, dan event resminya di Roblox.
//
// kizunahigh.com menolak bot, jadi tidak dibaca otomatis; halaman /board/ di sana hanya disebut, tidak disalin. Banner event Update 4,
// Update 5, dan Class of '26 memakai foto atlet sungguhan, jadi tidak dipakai. Rarity style hanya untuk yang disebut di catatan update.
// Sengaja TIDAK ditulis: harga Robux, lomba undangan dan pemenangnya, lowongan staf, urusan staf. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const gbr = (nama, id, en) => ({ src: `/assets/catatan/kizuna/${nama}.webp`, lebar: 768, tinggi: 432, id, en });

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Fighting Style, Yen & Badge", "Fighting Styles, Yen & Badges"),
    update: t(
      "Semua update Kizuna sejak rilis: the town, apartemen, paintball, ice skating, fighting style baru, dan kode yang menyertainya.",
      "Every Kizuna update since launch: the town, apartments, paintball, ice skating, new fighting styles, and their codes.",
    ),
    panduan: t(
      "Panduan Kizuna: rarity fighting style, cara grab dan dropkick, cara mencari yen, safe job, event Natal, dan badge langka.",
      "Kizuna guide: fighting style rarities, grabs and dropkicks, ways to earn yen, the safe job, Christmas, and the rarest badges.",
    ),
  },
  gambarMilik: "Kizuna High",
  gambarAsal: t("dari halaman resminya di Roblox dan trailer resmi di Discord-nya", "comes from its official Roblox page and the official trailers on its Discord"),
  diperbarui: "2026-12-22T08:40:00Z",
  ringkas: t(
    "Kizuna adalah game sekolah Jepang di Roblox dari grup Kizuna High. Kamu masuk kelas, bekerja, ikut klub, lalu berkelahi sepulang sekolah, di server sampai 50 pemain. Penampilan dan fighting style didapat lewat reroll, dan itulah hadiah hampir semua kodenya. Rilis 14 November 2026, gamenya sudah dikunjungi lebih dari 4,9 juta kali.",
    "Kizuna is a Japanese high school game on Roblox by the group Kizuna High. You go to class, get a job, join a club and fight after school, in servers of up to 50 players. Looks and fighting styles come from rerolls, which is what almost every code gives. Released on 14 November 2026, it has already passed 4.9 million visits.",
  ),
  mendatang: [
    {
      sampai: "2026-12-26T21:30:00Z",
      id: ["Class of '26, 27 Desember 04.30 WIB", "Developernya menyebut ini update terbesar Kizuna sejauh ini, menuju kelulusan Tahun Baru. Hampir setiap update besar membawa kode baru."],
      en: ["Class of '26, 26 December at 21:30 UTC", "The developer calls it the biggest Kizuna update so far, leading into the New Year's graduation. Nearly every big update has brought new codes."],
    },
    {
      sampai: "2027-01-01T05:00:00Z",
      id: ["Outfit snowflake sampai 1 Januari, 12.00 WIB", "Outfit dari christmas shop hanya bisa dipakai sampai saat itu."],
      en: ["Snowflake outfits until 1 January, 05:00 UTC", "Outfits from the christmas shop can only be worn until then."],
    },
  ],
  ejaan: [
    { kode: "MERRYCHRISTMAS", id: "semua huruf besar, tanpa spasi", en: "all capitals, no spaces" },
    { kode: "RIPMYWIFI", id: "RIP, MY, lalu WIFI, tanpa spasi", en: "RIP, MY, then WIFI, no spaces" },
  ],
  ditolak: t(
    "Tulis dengan huruf besar persis seperti di sini, dan ingat tiap kode hanya sekali per akun. CONTENTCREATOR juga ada di daftar resminya, tapi khusus content creator, jadi akan ditolak untuk pemain biasa.",
    "Type the capitals exactly as shown here, and remember each code works once per account. CONTENTCREATOR is on the official list too, but it is for content creators only, so it will be rejected for everyone else.",
  ),
  tabel: [
    {
      judul: t("Fighting style baru dan rarity-nya", "New fighting styles and their rarity"),
      ket: t("Style yang ditambahkan sejak Update 1, dari catatan update resmi. Style lama seperti Boxing, Muay Thai, dan Wing Chun tidak disebut rarity-nya.", "Styles added since Update 1, from the official update logs. Older styles such as Boxing, Muay Thai and Wing Chun are not given a rarity there."),
      kolom: { id: ["Style", "Rarity", "Ciri khasnya", "Sejak"], en: ["Style", "Rarity", "What it does", "Since"] },
      data: {
        id: [
          ["Swagger", "Mythic", "Hindari serangan dan kenai crit tanpa terpukul untuk mengisi 3 bintang. 2 bintang memberi barrage satu tangan, 3 bintang flurry dua tangan", "Update 4"],
          ["Sambo", "Legendary", "Crit-nya grab yang membanting, lalu swing untuk melempar. Pukul penggunanya untuk melepaskan korban", "Update 3"],
          ["Krav Maga", "Legendary", "Crit-nya menjatuhkan siapa pun yang HP-nya 30% atau kurang", "Update 2"],
          ["Drunken", "Legendary", "Rangkaian lima pukulan dan crit sambil dash", "Update 1"],
          ["Oshi-zumo", "Epic", "Empat dorongan telapak ala sumo. Crit-nya menyeruduk lawan menembus perabot dan kaca", "Update 5"],
          ["Silat", "Epic", "Crit-nya berputar rendah ke double palm, lalu dua pukulan dan satu tendangan putar", "Update 4"],
          ["Kune Do", "Epic", "Crit-nya melompat dan menendang lawan jauh ke seberang", "Update 3"],
          ["Taekkyeon", "Epic", "Guard menyapu dan crit dua tendangan", "Update 2"],
        ],
        en: [
          ["Swagger", "Mythic", "Dodge and land crits without getting hit to fill 3 stars. 2 stars give a one hand barrage, 3 stars a two hand flurry", "Update 4"],
          ["Sambo", "Legendary", "Its crit is a grab that slams, and a swing throws them. Hit the grappler to break it", "Update 3"],
          ["Krav Maga", "Legendary", "Its crit drops anyone at 30% HP or less", "Update 2"],
          ["Drunken", "Legendary", "A five hit chain and a dashing crit", "Update 1"],
          ["Oshi-zumo", "Epic", "Four open hand sumo thrusts. Its crit shoves them through furniture and glass", "Update 5"],
          ["Silat", "Epic", "Its crit spins in low to a double palm, then two strikes and a spinning kick", "Update 4"],
          ["Kune Do", "Epic", "Its crit leaves the ground and kicks them across the street", "Update 3"],
          ["Taekkyeon", "Epic", "A sweeping guard and a two kick crit", "Update 2"],
        ],
      },
    },
    {
      judul: t("Badge yang paling jarang dimiliki", "The badges fewest players have"),
      ket: t("Jumlah pemilik per 22 Desember 2026, dari badge resminya di Roblox.", "Number of owners on 22 December 2026, from the official Roblox badges."),
      kolom: { id: ["Badge", "Syarat", "Pemilik"], en: ["Badge", "How to earn it", "Owners"] },
      data: {
        id: [
          ["Honor Roll", "Dapatkan semua badge lainnya", "0"],
          ["Checkmate", "Menang 25 game catur", "3"],
          ["Top of the Class", "Pertahankan GPA 3,8 selama 15 kelas bernilai", "4"],
          ["Corner Pocket", "Menang 25 game pool", "11"],
          ["Field Goal", "Menang 10 game paper football", "14"],
          ["Heart Racing", "Dapat rank S di KODOU", "15"],
          ["Prize Hoarder", "Menangkan 25 hadiah dari UFO catcher", "16"],
          ["Well Liked", "Kumpulkan 10 tanda tangan di yearbook", "17"],
          ["Sweet Dreams", "Isi semua halaman dream journal", "17"],
        ],
        en: [
          ["Honor Roll", "Earn every other badge", "0"],
          ["Checkmate", "Win 25 chess games", "3"],
          ["Top of the Class", "Hold a 3.8 GPA over 15 graded classes", "4"],
          ["Corner Pocket", "Win 25 pool games", "11"],
          ["Field Goal", "Win 10 paper football games", "14"],
          ["Heart Racing", "Get an S rank in KODOU", "15"],
          ["Prize Hoarder", "Win 25 prizes from the UFO catchers", "16"],
          ["Well Liked", "Get 10 signatures in your yearbook", "17"],
          ["Sweet Dreams", "Fill every page of your dream journal", "17"],
        ],
      },
    },
  ],
  angka: [
    {
      judul: t("Dasar berkelahi", "Fighting basics"),
      ket: t("Aturan terbaru sampai Update 5, 20 Desember.", "The latest rules up to Update 5, 20 December."),
      baris: [
        { nama: "Grab", id: "Angkat tangan, lalu grab orang di depanmu. Grab menembus block yang ditahan, dan parry yang pas menghentikannya. Kalau kamu yang kena, 2 pukulan yang pas waktunya melepaskanmu.", en: "Put your fists up and grab someone in front of you. A grab beats a held block, and a timed parry stops it. If you are the one caught, 2 timed hits break you out." },
        { nama: "Dropkick", id: "Sprint maju sedetik dengan tangan terangkat, lompat, lalu serang di udara. Memakai stamina. Lawan bisa menangkapnya dengan block tepat saat kamu melompat.", en: "Sprint forward for a second with your fists up, jump, then attack in the air. It costs stamina. Others can catch it by blocking as you leap." },
        { nama: "Takedown", id: "Tombolnya kembali ke X sejak Update 5, dan tidak lagi bentrok dengan grab.", en: "Back on X since Update 5, and it no longer clashes with grabs." },
        { nama: "Adrenaline", id: "Menyala saat 2 orang atau lebih mengeroyokmu. Makin besar damage yang kamu terima, makin besar pemulihannya. Terisi lagi dalam 60 detik.", en: "Kicks in when 2 or more people gang up on you. The more damage you took, the more it heals. It recharges in 60 seconds." },
        { nama: "Grip", id: "Sekarang stat sendiri yang di-roll di halaman pribadi. Sebelum itu semua style memakai grip dasar. Update 5 menambah 5 grip baru.", en: "Now its own stat, rolled on your personal page. Until you roll one, every style uses the basic grip. Update 5 added 5 new ones." },
        { nama: t("Warna pukulan", "Hit colours"), id: "Biru untuk pukulan biasa, merah untuk charged hit, crit, dan counter.", en: "Blue for normal hits, red for charged hits, crits and counters." },
      ],
    },
    {
      judul: t("Senjata dan tempatnya", "Weapons and where to get them"),
      ket: t("Yang lokasinya disebut di catatan update resmi.", "Those whose location is named in the official update logs."),
      baris: [
        { nama: "Tomahawk", id: "Cabut dari tunggul di dekat api unggun pantai, atau beli di toko Goro. Tahan crit untuk melempar.", en: "Pull it out of the stump by the beach campfire, or buy it at Goro's. Hold crit to throw it." },
        { nama: "Brass knuckles", id: "Terbuka saat kamu mencapai Demon di ranked. Pasang lewat baris hands di lemari apartemen.", en: "Unlocked by reaching Demon in ranked. Put them on in the hands row of your apartment wardrobe." },
        { nama: "Makeshift RPG", id: "Komponennya ada di lemari kepala sekolah atau di Goro. Hanya 3 per server.", en: "The pieces are in the principal's case or at Goro's. Only 3 per server." },
        { nama: "Firecracker", id: "Curi dari lemari kepala sekolah. Tahan untuk menyalakan, lepas untuk melempar.", en: "Steal them from the principal's case. Hold to light, let go to throw." },
        { nama: t("Gitar listrik", "Electric guitar"), id: "Ambil dari stand di music room.", en: "Grab it from the stand in the music room." },
        { nama: "Spray can", id: "Gratis di art room, untuk graffiti.", en: "Free in the art room, for graffiti." },
      ],
    },
    {
      judul: t("Cara mencari yen", "Ways to earn yen"),
      ket: t("Yen berlaku bersama di semua save slot sejak Update 4.", "Yen has been shared across all save slots since Update 4."),
      baris: [
        { nama: "School job", id: "Dibayar sekitar 25% lebih besar sejak Update 3.", en: "Pays about 25% more since Update 3." },
        { nama: "Tomo Mart clerk", id: "Layani pembeli, pel tumpahan, dan jatuhkan pencuri. Kamu juga mendapat bagian saat pemain berbelanja di shift-mu.", en: "Ring up shoppers, mop spills and take down shoplifters. You also get a cut when players buy something on your shift." },
        { nama: t("Memancing", "Fishing"), id: "Ambil joran di dermaga pantai, lalu jual ikannya di cat cafe Kevin. Ada 10 jenis ikan saat fiturnya dirilis.", en: "Take a rod off the rack on the beach dock, then sell the fish at Kevin's cat cafe. There were 10 kinds of fish at launch." },
        { nama: "Vending machine", id: "Sewa mesin merah di jalan kota, lalu jual masakan dan ikanmu dengan harga sendiri.", en: "Rent a red machine on the town streets and sell your own food and fish at your own prices." },
        { nama: t("Menulis dan menggambar", "Writing and drawing"), id: "Terbitkan buku di school library atau doujin di toko Maxwell. Harga buku paling tinggi ¥1.000.", en: "Publish books in the school library or doujin at Maxwell's. A book can cost up to ¥1,000." },
        { nama: t("Pajak yen", "Yen tax"), id: "15% sejak Update 3, turun dari 20%.", en: "15% since Update 3, down from 20%." },
      ],
    },
    {
      judul: t("Safe job", "Safe job"),
      ket: t("Membobol brankas kepala sekolah, sejak Update 3.", "Cracking the principal's safe, since Update 3."),
      baris: [
        { nama: t("Buka brankasnya", "Open the safe"), id: "Brankasnya di belakang meja kepala sekolah. Putar dial dan temukan 3 angkanya.", en: "It sits behind the principal's desk. Turn the dial and find all 3 numbers." },
        { nama: t("Lewati satu angka", "Skip a number"), id: "Hack lewat KZ-NET, atau ambil kunci dari penjaga yang pingsan.", en: "Hack it on KZ-NET, or take a key off a knocked out guard." },
        { nama: t("Bawa kabur", "Get away"), id: "Begitu terbuka, alarm mengunci sekolah. Kamu dibayar setelah tas uangnya keluar dari gerbang depan. Kalau jatuh, siapa pun bisa mengambilnya.", en: "Once it is open, the alarm locks the school down. You get paid when the cash bag is out of the front gate. If you drop it, anyone can grab it." },
      ],
    },
    {
      judul: t("Harga barang", "What things cost"),
      ket: t("Harga dalam yen yang disebut di catatan update resmi.", "Prices in yen named in the official update logs."),
      baris: [
        { nama: t("Sepeda", "Bike"), id: "¥29.000 di toko Pico.", en: "¥29,000 at Pico's." },
        { nama: t("Papan selancar", "Surfboard"), id: "¥10.000 di toko Pico. Surfing ditutup selama laut membeku.", en: "¥10,000 at Pico's. Surfing is off while the sea is frozen." },
        { nama: t("Sepatu ice skating", "Ice skates"), id: "¥2.500 di rak dermaga, dan jadi milikmu selamanya.", en: "¥2,500 at the rack on the dock, and yours to keep." },
        { nama: "Pet backpack", id: "¥1.500 di cat cafe Kevin.", en: "¥1,500 at Kevin's cat cafe." },
      ],
    },
    {
      judul: t("Event Natal", "Christmas event"),
      ket: t("Sejak update 4.5, 14 Desember.", "Since update 4.5, 14 December."),
      baris: [
        { nama: "Snowflake", id: "Didapat dari bermain, lempar bola salju, membuat snowman, naik sled, masuk kelas, bekerja, dan arcade.", en: "Earned by playing, snowball hits, snowmen, sled rides, class, jobs and the arcade." },
        { nama: "Christmas shop", id: "Buka present dengan snowflake untuk aksesori musim dingin. Kalau isinya sudah kamu punya, kamu mendapat snowflake.", en: "Open presents with snowflakes for winter accessories. If you already own the item, you get snowflakes back." },
        { nama: t("Present gratis", "Free present"), id: "Satu setiap hari, dan makin besar kalau kamu rajin datang.", en: "One every day, and it grows the more days you come back." },
        { nama: t("Christmas di toko Goro", "Christmas at Goro's"), id: "Pohon, lampu, wreath, dan dekorasi lain untuk apartemen, sampai 3 Januari jam 22.00 WIB.", en: "A tree, lights, a wreath and other apartment decor, until 3 January at 15:00 UTC." },
        { nama: "Ice rink", id: "Laut di pantai membeku. Shift untuk boost, spasi untuk lompat, tahan Q untuk berputar.", en: "The sea at the beach froze over. Shift to boost, space to jump, hold Q to twirl." },
      ],
    },
    {
      judul: t("Apartemen dan pet", "Apartments and pets"),
      ket: t("Apartemenmu ada di kota. Naik bus kuning dari gerbang sekolah.", "Your apartment is in the town. Take the yellow bus from the school gate."),
      baris: [
        { nama: "Build mode", id: "Tekan BUILD di decorate mode untuk menggambar ruangan, dinding, dan lantai atas sendiri.", en: "Hit BUILD in decorate mode to draw your own rooms, walls and an upstairs." },
        { nama: "Roommate", id: "Teman bisa pindah masuk setelah bond kalian rank 10. Paling banyak 6 roommate.", en: "A friend can move in once your bond hits rank 10. Up to 6 roommates." },
        { nama: "Pet", id: "Adopsi shiba, kucing, puppy, bulldog, atau kelinci di lantai atas cat cafe Kevin. Beri makan, minum, dan ajak main di rumah supaya bisa diajari trik.", en: "Adopt a shiba, cat, puppy, bulldog or rabbit upstairs at Kevin's cat cafe. Keep it fed, watered and played with at home to teach it tricks." },
        { nama: t("Kelinci", "Rabbits"), id: "Ada 5 warna, dan Dutch yang langka.", en: "There are 5 coats, and Dutch is the rare one." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Di mana memasukkan kode Kizuna?", "Buka student menu di dalam game, pilih CODES, tekan REDEEM CODE, lalu tempel kodenya. Spasi di ujung tidak berpengaruh, tapi huruf besar kecilnya berpengaruh."],
      en: ["Where do I enter Kizuna codes?", "Open the student menu in the game, go to CODES, press REDEEM CODE and paste the code. Spaces at the ends do not matter, but capitals do."],
    },
    {
      soal: "kode",
      id: ["Kenapa kode Kizuna cepat habis?", "Kode updatenya biasanya hidup sekitar seminggu, dan kode minta maaf kadang cuma 45 menit. Daftar resminya di kizunahigh.com/codes. Developernya mengingatkan kizunahigh.org bukan situs mereka."],
      en: ["Why do Kizuna codes expire so fast?", "Update codes usually last about a week, and apology codes sometimes only 45 minutes. The official list is on kizunahigh.com/codes. The developer warns that kizunahigh.org is not theirs."],
    },
    {
      id: ["Bisakah reroll dikirim atau ditukar?", "Tidak. Trading reroll dihapus pada 3 Desember karena berisiko melanggar aturan Roblox. Kartu KASSEN dan part BEY punya trade table sendiri."],
      en: ["Can I send or trade rerolls?", "No. Reroll trading was removed on 3 December because it risked breaking Roblox rules. KASSEN cards and BEY parts have their own trade table."],
    },
    {
      id: ["Bagaimana mematikan PvP?", "Hanya bisa di server RP, lewat settings. Namamu jadi teal dan kamu tidak bisa dipukul, tapi juga tidak bisa membawa senjata, menolong orang, mengambil bounty, atau ikut safe job. Jeda antarpergantian 30 detik."],
      en: ["How do I turn PvP off?", "Only on RP servers, in settings. Your name turns teal and you cannot be hit, but you also cannot carry weapons, revive people, do bounties or join the safe job. You wait 30 seconds between switches."],
    },
    {
      id: ["Apa saja yang bisa membuatmu kena ban?", "Kizuna memakai sistem 3 strike. Menahan pemain pingsan lebih dari 3 menit atau menjatuhkannya berulang tanpa alasan dihitung strike. Memakai exploit, atau jual beli apa pun dari Kizuna dengan uang atau Robux, langsung ban permanen."],
      en: ["What can get you banned?", "Kizuna uses a 3 strike system. Keeping someone knocked for over 3 minutes, or knocking them repeatedly for no reason, is a strike. Exploiting, or trading anything from Kizuna for money or Robux, is a permanent ban."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/kizunahigh",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Kizuna"],
    en: ["Summarised from the announcements on the", "official Kizuna Discord"],
  },
  update: [
    { waktu: "2026-12-20T03:57:24Z", besar: true, kode: ["MERRYCHRISTMAS", "RIPMYWIFI", "ALWAYSDELAYING"],
      id: ["Update 5: ice skating dan Oshi-zumo", "Laut membeku jadi arena ice skating. Grip sekarang di-roll terpisah dari style, dan yen bisa dipinjamkan ke pemain lain."],
      en: ["Update 5: ice skating and Oshi-zumo", "The sea froze into an ice rink. Grips are now rolled separately from styles, and you can lend yen to other players."],
      rincian: {
        id: ["Senjata: tomahawk dan brass knuckles", "Grip: 5 baru, termasuk neck break dan belly flop", "Loan shark: bunga dan tenggat ditentukan pemberi pinjaman", "Vending machine: sewa dan jual makananmu sendiri", "Giant slingshot: lontarkan dirimu atau orang yang kamu gendong", "Face doodle: coret wajah pemain yang pingsan", "Uniform: Furin dan Bungei, masing-masing 5%", "Penampilan: 8 rambut, 6 aksesori, dan 11 wajah baru", "Weapon skin: case hardened, koi, dan unryu"],
        en: ["Weapons: tomahawk and brass knuckles", "Grips: 5 new ones, including neck break and belly flop", "Loan sharks: the lender sets the rate and the deadline", "Vending machines: rent one and sell your own food", "Giant slingshot: launch yourself or someone you carry", "Face doodles: draw on a knocked player's face", "Uniforms: Furin and Bungei, 5% each", "Looks: 8 hairs, 6 accessories and 11 faces", "Weapon skins: case hardened, koi and unryu"],
      } },
    { waktu: "2026-12-14T06:46:17Z", besar: true, kode: [],
      id: ["Update 4.5: Natal dan salju", "Christmas shop dengan snowflake, perang bola salju, dan igloo di halaman sekolah."],
      en: ["Update 4.5: Christmas and snow", "A christmas shop with snowflakes, snowball fights, and an igloo in the courtyard."],
      gambar: gbr("igloo", "Cuplikan trailer resmi Kizuna: igloo di halaman sekolah yang bersalju, dengan hitung mundur di pintunya", "Frame from an official Kizuna trailer: the igloo in the snowy courtyard with a countdown on its door"),
      rincian: {
        id: ["Igloo: hot cocoa dan voting isi present berikutnya", "Sled: ada di snow hill dan di kota, bisa ditarik dengan sepeda", "Snowman: tumpuk bola salju lalu beri topi dan syal", "Intercom: sekarang terkunci, hack lewat KZ-NET untuk bicara 90 detik", "Balance: RPG dilemahkan dan charged M1 lebih lama cooldown-nya"],
        en: ["Igloo: hot cocoa and votes for the next present", "Sleds: on the snow hill and in town, and bikes can pull them", "Snowmen: stack snowballs, then add a hat and scarf", "Intercom: now locked, hack it on KZ-NET to talk for 90 seconds", "Balance: RPG nerfs and a longer cooldown on charged M1s"],
      } },
    { waktu: "2026-12-12T23:19:02Z", besar: true, kode: ["HOLIDAYUPDATE", "50KMEMBERS", "SORRYFORTHEWAIT", "WHOPUTTHATBLOCKTHERE"],
      id: ["Update 4: paintball, grab, dan arcade", "Arena paintball dengan 4 mode dan ranked, ditambah grab yang menembus block. Update ini mundur sehari karena sebagian isinya harus diubah agar sesuai aturan Roblox."],
      en: ["Update 4: paintball, grabs and the arcade", "A paintball arena with 4 modes and ranked play, plus grabs that beat a block. It slipped by a day because parts had to be reworked to fit Roblox rules."],
      rincian: {
        id: ["Paintball: free for all, team deathmatch, gun game, dan capture the flag, dengan 8 marker", "Style: Swagger (Mythic) dan Silat (Epic)", "PvP toggle: khusus server RP", "Tokyo Corp Arcade: UFO catcher, punching machine, dance stage, dan Hoop Fever", "School library: tulis buku sendiri dan pinjam buku pemain lain", "Sepeda: hop, wheelie, dan sweep", "Pet: kelinci dan pet backpack", "Club: sampai 10 rank"],
        en: ["Paintball: free for all, team deathmatch, gun game and capture the flag, with 8 markers", "Styles: Swagger (Mythic) and Silat (Epic)", "PvP toggle: RP servers only", "Tokyo Corp Arcade: UFO catchers, a punching machine, dance stages and Hoop Fever", "School library: write your own books and borrow from others", "Bikes: hop, wheelie and sweep", "Pets: rabbits and a pet backpack", "Clubs: up to 10 ranks"],
      } },
    { waktu: "2026-12-05T19:04:51Z", besar: true, kode: ["SNOWUPDATE", "2MILVISITS", "EARLYTOTHESNOW"],
      id: ["Update 3: safe job, dropkick, dan salju", "Brankas kepala sekolah bisa dibobol, dan salju bisa turun menggantikan hujan. Malam itu lebih dari 9.000 orang bermain bersamaan."],
      en: ["Update 3: safe job, dropkicks and snow", "The principal's safe can be cracked, and snow can take over from the rain. Over 9,000 people played at the same time that night."],
      gambar: gbr("safe", "Cuplikan trailer resmi Kizuna: brankas hijau kepala sekolah dengan dial bundar", "Frame from the official Kizuna trailer: the principal's green safe with its round dial"),
      rincian: {
        id: ["Style: Kune Do (Epic) dan Sambo (Legendary)", "Senjata: makeshift RPG", "Finisher: air mancur, tangga, dan RPG", "Penampilan: 12 rambut dan 39 aksesori", "Uniform: Jujutsu dan Ouran, masing-masing 5%", "HP: 37 case dan 30 charm", "Game: checkers, reversi, dan editor map KODOU", "Doujin: gambar manga sendiri dan jual di toko Maxwell", "VR: sekarang didukung"],
        en: ["Styles: Kune Do (Epic) and Sambo (Legendary)", "Weapon: makeshift RPG", "Finishers: fountain, stairs and RPG", "Looks: 12 hairs and 39 accessories", "Uniforms: Jujutsu and Ouran, 5% each", "Phones: 37 cases and 30 charms", "Games: checkers, reversi and a KODOU map editor", "Doujin: draw your own manga and sell it at Maxwell's", "VR: now supported"],
      } },
    { waktu: "2026-12-03T22:41:59Z", kode: [],
      id: ["Trading reroll dihapus", "Roblox memberi tahu developernya bahwa fitur itu bisa membuat gamenya dibatasi untuk 18+ di banyak wilayah."],
      en: ["Reroll trading removed", "Roblox told the developer that the feature could get the game restricted to 18+ in many regions."] },
    { waktu: "2026-11-29T02:40:42Z", kode: [],
      id: ["Perbaikan memancing dan surfing", "Menangkap pencuri di toko dibayar dengan benar, dan mendarat setelah lompatan surfing tidak selalu membuatmu jatuh."],
      en: ["Fishing and surfing fixes", "Catching a shoplifter now pays properly, and landing a surfing jump no longer always wipes you out."] },
    { waktu: "2026-11-28T19:04:50Z", besar: true, kode: ["GAKURANMOGGED", "MBFORDELAY", "NOTSOEARLYBIRD"],
      id: ["Update 2: pet, pantai, dan build mode", "Bangun ruangan sendiri di apartemen, adopsi pet, lalu memancing atau surfing di pantai."],
      en: ["Update 2: pets, the beach and build mode", "Build your own rooms in the apartment, adopt a pet, then fish or surf at the beach."],
      gambar: gbr("fishing", "Cuplikan trailer resmi Kizuna: memancing di dermaga pantai, dengan bar tarikan ikan di layar", "Frame from the official Kizuna trailer: fishing off the beach dock, with the reel bar on screen"),
      rincian: {
        id: ["Style: Taekkyeon (Epic) dan Krav Maga (Legendary)", "Lao Kuen: jadi lebih langka, 0,25%", "Game: MEIKYU (tabletop RPG), ZAIBATSU (papan properti), dan KODOU (rhythm)", "Senjata: firecracker", "Dye aksesori: 12 warna sampai Prism yang Legendary", "Uniform: Yuuei dan Seitokai, masing-masing 5%", "Band: 103 lagu baru", "Reroll: bisa undo dan redo"],
        en: ["Styles: Taekkyeon (Epic) and Krav Maga (Legendary)", "Lao Kuen: now rarer, 0.25%", "Games: MEIKYU (tabletop RPG), ZAIBATSU (property board game) and KODOU (rhythm)", "Weapon: firecrackers", "Accessory dyes: 12, up to the Legendary Prism", "Uniforms: Yuuei and Seitokai, 5% each", "Band: 103 new songs", "Rerolls: undo and redo"],
      } },
    { waktu: "2026-11-28T01:51:20Z", kode: [],
      id: ["Auto-roll berhenti saat dipukul", "Reroll tidak lagi terpakai di latar belakang. Tombol first person juga ditambahkan di HP."],
      en: ["Auto-roll stops when you get hit", "It no longer spends rerolls in the background. A first person button was added on mobile too."] },
    { waktu: "2026-11-24T20:32:56Z", besar: true, kode: ["THANKSGIVINGDELAYIHATEKIZUNA", "THANKSGIVING", "INFINITELOOP"],
      id: ["Thanksgiving Update", "Golden turkey lepas di sekolah tiap setengah jam, dan Tomo Mart membuka lowongan clerk. Event Thanksgiving-nya sudah selesai."],
      en: ["Thanksgiving Update", "A golden turkey got loose around school every half hour, and Tomo Mart started hiring clerks. The Thanksgiving event is over."],
      gambar: gbr("thanksgiving", "Banner event resmi Kizuna: gambar kartun kalkun berkacamata hitam dan tulisan Thanksgiving", "Official Kizuna event banner: a cartoon turkey in sunglasses with the word Thanksgiving"),
      rincian: {
        id: ["Parry: waktunya mengikuti pukulan di layarmu", "Adrenaline: menyala saat 2 orang atau lebih mengeroyokmu", "Pantai: api unggun dan lapangan voli kedua", "Wajah: 6 baru", "Fight club: buka malam hari"],
        en: ["Parry: the timing follows the hit on your screen", "Adrenaline: kicks in when 2 or more people gang up on you", "Beach: a campfire and a second volleyball court", "Faces: 6 new ones", "Fight club: opens at night"],
      } },
    { waktu: "2026-11-23T00:51:28Z", kode: [],
      id: ["Patch 3", "Perbaikan lantai kota, tangga fight club, dan animasi pogo stick. Crit yang memecahkan guard sekarang hanya memecahkannya."],
      en: ["Patch 3", "Fixes for the town floor, the fight club stairs and pogo stick animations. A crit that breaks a guard now only breaks it."] },
    { waktu: "2026-11-21T22:30:52Z", kode: [],
      id: ["Patch 2", "Drunken tidak lagi hilang saat masuk ulang, dan pemain tidak lagi jatuh ke bawah map setelah naik bus."],
      en: ["Patch 2", "Drunken no longer disappears when you rejoin, and players stop falling under the map after the bus ride."] },
    { waktu: "2026-11-21T18:44:07Z", besar: true, kode: ["LOVEKIZUNA", "EARLYUPD1"],
      id: ["Update 1: the town dan fight club", "Naik bus kuning ke kota yang berisi toko, pantai, apartemen, dan fight club dengan ranked."],
      en: ["Update 1: the town and the fight club", "Take the yellow bus to a town with shops, a beach, apartments and a fight club with ranked fights."],
      gambar: gbr("update-1", "Banner resmi Kizuna Update 1: tiga murid berseragam biru berpose di depan pagar atap sekolah", "Official Kizuna Update 1 banner: three students in blue uniforms posing by the school rooftop fence"),
      rincian: {
        id: ["Style: Drunken (Legendary)", "BEY: rakit top dari blade, core, dan tip", "Senjata: gitar listrik", "Pogo stick dan spray can", "Daily reward: hadiah lebih besar di hari ke-14 dan ke-30", "Save slot: dari 5 jadi 10", "Downed: teman bisa menolongmu saat kamu jatuh"],
        en: ["Style: Drunken (Legendary)", "BEY: build a top from blade, core and tip parts", "Weapon: electric guitar", "Pogo stick and spray cans", "Daily rewards: bigger prizes at 14 and 30 days", "Save slots: 10 instead of 5", "Downed: friends can revive you when you get knocked"],
      } },
    { waktu: "2026-11-16T12:18:13Z", kode: [],
      id: ["Perbaikan controller", "Block bisa dipasang di L1, dan input delay di konsol dikurangi malam itu juga."],
      en: ["Controller fixes", "Block can be bound to L1, and input delay on consoles was reduced the same evening."] },
    { waktu: "2026-11-15T19:38:58Z", kode: ["EACLOSURE"],
      id: ["Patch 1.1", "Bond slot jadi 15, dan perubahan balance KASSEN dari patch 1 dibatalkan. EACLOSURE khusus pemain early access."],
      en: ["Patch 1.1", "Bond slots went up to 15, and the KASSEN balance change from patch 1 was reverted. EACLOSURE was for early access players only."] },
    { waktu: "2026-11-15T16:23:21Z", kode: ["100KVISITS"],
      id: ["Patch 1", "Server ramai jauh lebih lancar, dan murid pendek pulih sedikit lebih cepat setelah rangkaian M1."],
      en: ["Patch 1", "Big servers run a lot smoother, and short students recover slightly faster after a full M1 chain."] },
    { waktu: "2026-11-14T17:29:44Z", besar: true, kode: ["RELEASE", "EARLYBIRD", "SORRYFORDELAY"],
      id: ["Kizuna rilis", "Terbuka untuk semua setelah early access sejak 11 Oktober. Sekitar 3.000 orang bermain bersamaan di hari pertama."],
      en: ["Kizuna launches", "Open to everyone after an early access that began on 11 October. About 3,000 people played at the same time on day one."],
      gambar: gbr("skateboard", "Gambar resmi Kizuna: murid berambut putih melompat dengan skateboard di atas halaman sekolah", "Official Kizuna artwork: a white-haired student jumping on a skateboard above the school yard") },
  ],
};
