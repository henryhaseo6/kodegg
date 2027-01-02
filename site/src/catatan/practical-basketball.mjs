// Catatan KodeGG untuk Practical Basketball (Roblox, grup Practical's Games 16701350). Bahan: #announcements, #updates, #controls, #faq, dan
// #game-information Discord resminya (2023 sampai 25 Des 2026, diekspor pemilik situs 25 Des 2026; kodenya di worker/src/pengumuman-manual.mjs),
// serta deskripsi, event, dan galeri resminya di Roblox (API publik, 25 Des 2026).
//
// Developer tidak menulis syarat badge dan arti takeover, jadi itu dari panduan pemain (tautannya di `panduan`). Hanya 27 badge yang angka Gold
// dan Diamond-nya SAMA di dua daftar terpisah (Bloxodes 17 Nov, All Things How 3 Agu) yang ditulis; 16 berbeda dan syarat Glove bermakna ganda, jadi dilewati.
// Sengaja TIDAK ditulis: harga Robux, nama staf dan pemain, serta angka uji coba Agustus yang mungkin sudah berubah (durasi quarter Rec,
// lama hukuman keluar). Gambar loot box Thanksgiving tidak dipakai karena memuat nama pemain. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const gambar = (nama, id, en) => ({ src: `/assets/catatan/practical-basketball/${nama}.webp`, lebar: 768, tinggi: 432, id, en });
const TEMPAT = { Leagues: "leagues", "Clean Cuts": "clean-cuts", "Public Gym": "public-gym", "Too Good To Dye": "too-good-to-dye" };
const tempat = (nama) => (TEMPAT[nama] ? `/assets/catatan/practical-basketball/tempat/${TEMPAT[nama]}.webp` : null);

// Kontrol: [nama, tombol PC, tombol controller]; sisanya kata penghubung per bahasa.
const kontrol = (baris) => baris.map(([nama, pcId, conId, pcEn, conEn]) => ({ nama, id: `PC: ${pcId}. Controller: ${conId}.`, en: `PC: ${pcEn}. Controller: ${conEn}.` }));
// Badge: [nama, syarat Gold, syarat Diamond, efek ID, efek EN].
const badge = (baris) => baris.map(([nama, g, d, id, en]) => ({ nama, id: `${id} Gold: ${g}. Diamond: ${d}.`, en: `${en} Gold: ${g}. Diamond: ${d}.` }));
const KET_BADGE = t(
  "Dicatat pemain sebelum Season 2, dan angkanya sama di dua daftar yang terpisah. Tanda + berarti semua angkanya harus tercapai.",
  "Noted by players before Season 2, with the same numbers in two separate lists. A + means you need every number.",
);

export default {
  halaman: {
    topik: t("Badge, Kontrol & Build", "Badges, Controls & Builds"),
    update: t(
      "Update Practical Basketball terbaru: Season 2, event Natal, New Park, perubahan build, dan riwayat patch sejak rilis.",
      "The latest Practical Basketball updates: Season 2, the Christmas event, the New Park, build changes and patches.",
    ),
    panduan: t(
      "Panduan Practical Basketball: kontrol PC dan controller, syarat 27 badge, 18 takeover, batas build Season 2, dan cara ke 99.",
      "Practical Basketball guide: PC and controller controls, 27 badge requirements, 18 takeovers, Season 2 build caps, 99 Overall.",
    ),
  },
  gambarMilik: "Practical's Games",
  gambarAsal: t("dari halaman resminya di Roblox", "comes from its official Roblox page"),
  diperbarui: "2027-01-01T15:25:00Z",
  ringkas: t(
    "Practical Basketball adalah game basket di Roblox dari Practical's Games, rilis penuh 30 Oktober 2026 walau developernya masih menyebutnya alpha. Kamu membuat pemain sendiri, memilih tinggi, atribut, badge, dan takeover, lalu bertanding di Park, Rec, Blacktop, atau League. Kode memberi Coins, Tickets, dan boost 2x.",
    "Practical Basketball is a Roblox basketball game by Practical's Games. It fully released on 30 October 2026, though the developer still calls it an alpha. You build your own player, pick a height, attributes, badges and a takeover, then play in the Park, Rec, Blacktop or a League. Codes give Coins, Tickets and 2x boosts.",
  ),
  mendatang: [
    {
      sampai: "2027-01-01T17:00:39Z",
      id: ["Event Natal sampai 2 Januari pukul 00.00 WIB", "Itu jadwal event resminya di Roblox. Loot box Natal, Christmas Pass, dan Christmas Event Store ikut hilang sesudahnya, jadi habiskan Candy Canes kamu sebelum itu."],
      en: ["The Christmas event ends on 1 January at 17:00 UTC", "That is the end time of the official Roblox event. Christmas loot boxes, the Christmas Pass and the Christmas Event Store go away with it, so spend your Candy Canes before then."],
    },
    {
      sampai: "2027-01-02T00:07:00Z",
      id: ["Batas rebuild build lama: 2 Januari 2027", "Build yang terkena batas atribut Season 2 hanya bisa dipakai 14 hari sejak 19 Desember. Rebuild-nya gratis dari main menu, dan overall, progres, penampilan, serta animasinya tetap tersimpan."],
      en: ["Rebuild affected builds by 2 January 2027", "Builds hit by the Season 2 attribute caps can only be used for 14 days from 19 December. Rebuilding is free from the main menu, and you keep your overall, progress, appearance and animations."],
    },
  ],
  ejaan: [
    { kode: "CHRISTMAS2026", id: "berbeda dari XMAS2026, dan keduanya bisa ditukar", en: "not the same as XMAS2026, and you can redeem both" },
  ],
  ditolak: t(
    "Pastikan kamu sudah bergabung dengan grup Practical's Games dan memberi like pada gamenya, lalu coba lagi di server baru. Developer menyarankan masuk ke Private Gym milikmu sendiri.",
    "Make sure you joined the Practical's Games group and liked the game, then try again in a new server. The developer suggests going to your own Private Gym.",
  ),
  tabel: [
    {
      judul: t("Tempat penting di Plaza", "Useful places in the Plaza"),
      ket: t(
        "Dari channel informasi game di Discord resmi dan catatan update. Fotonya diambil staf developer pada Oktober 2026.",
        "From the game information channel on the official Discord and the update notes. Staff took the photos in October 2026.",
      ),
      kolom: { id: ["Tempat", "Untuk apa"], en: ["Place", "What for"] },
      ikon: { url: tempat, kolom: [0], foto: true },
      data: {
        id: [
          ["Leagues", "Jersey, sleeve, compression, face guard, dan mouthpiece. Masuk lewat Enter League"],
          ["Clean Cuts", "Gaya rambut, janggut, dan warna rambut. Ada di kanan Rec Arena"],
          ["Too Good To Dye", "Mewarnai item bertanda Colorable. Butuh pass Color Dye, tapi hitam dan putih gratis"],
          ["Public Gym", "Latihan menembak bersama pemain lain"],
          ["Subway", "Pintu masuk ke Blacktop"],
          ["Pohon Natal", "Satu hadiah gratis per hari selama 12 hari"],
        ],
        en: [
          ["Leagues", "Jerseys, sleeves, compression gear, face guards and mouthpieces. Go in through Enter League"],
          ["Clean Cuts", "Hairstyles, beards and hair colors. On the right side of the Rec Arena"],
          ["Too Good To Dye", "Dyes items marked Colorable. Needs the Color Dye pass, but black and white are free"],
          ["Public Gym", "Shoot around with other players"],
          ["Subway", "The way into the Blacktop"],
          ["Christmas tree", "One free present a day for 12 days"],
        ],
      },
    },
  ],
  angka: [
    {
      judul: t("Cara naik ke 99 Overall", "How to reach 99 Overall"),
      ket: t(
        "Dari tanya jawab resmi sebelum rilis dan catatan update sampai Desember 2026.",
        "From the official Q&A before release and the update notes up to December 2026.",
      ),
      baris: [
        { nama: t("60 sampai 85", "60 to 85"), id: "Semua build mulai dari 60. Pakai Coins untuk menaikkan atribut sampai 85.", en: "Every build starts at 60. Spend Coins on attributes to get to 85." },
        { nama: t("85 ke atas", "Above 85"), id: "Sisanya hanya datang dari badge, jadi mainkan game sampai badge-nya naik.", en: "The rest only comes from badges, so keep playing games to level them." },
        { nama: "Coins", id: "Dari Daily Rewards, Daily Tasks, pertandingan, Season Pass, kode, dan hadiah Reputation. Tab Menu Tutorial memberi 1.500 Coins sekali selesai.", en: "From Daily Rewards, Daily Tasks, games, the Season Pass, codes and Reputation rewards. Finishing the Tab Menu Tutorial gives 1,500 Coins." },
        { nama: t("Boost dari iklan", "Ad boosts"), id: "Tonton iklan opsional untuk boost Reputation, Coins, atau badge, sampai 3 kali sehari.", en: "Watch an optional ad to boost Reputation, Coins or badges, up to 3 times a day." },
        { nama: t("Slot build gratis", "Free build slots"), id: "All-Star Reputation membuka 1 slot, dan Legend Reputation membuka 1 slot lagi.", en: "All-Star Reputation unlocks 1 slot, and Legend Reputation unlocks 1 more." },
        { nama: "Legend Reputation", id: "Build yang kamu buat sesudah mencapainya mulai dengan 50% badge points maksimal.", en: "Builds you create after reaching it start with 50% of their maximum badge points." },
      ],
    },
    {
      judul: t("Kontrol menembak dan finishing", "Shooting and finishing controls"),
      ket: t(
        "Dari channel kontrol di Discord resmi. Daftarnya ditulis Oktober 2025. Untuk PlayStation, X = Square dan Y = Triangle.",
        "From the controls channel on the official Discord, written in October 2025. On PlayStation, X = Square and Y = Triangle.",
      ),
      baris: kontrol([
        ["Shoot", "tahan E", "tahan X", "hold E", "hold X"],
        ["Pumpfake", "ketuk E", "ketuk X", "tap E", "tap X"],
        ["Fadeaway", "Shift + S + tahan E", "mundur, RT/R2 + X", "Shift + S + hold E", "move back, RT/R2 + X"],
        ["Moving Shot", "Shift + A atau D + tahan E", "bergerak ke samping, RT/R2 + X", "Shift + A or D + hold E", "move sideways, RT/R2 + X"],
        ["Layup", "tahan E sambil lari ke ring", "tahan X sambil lari ke ring", "hold E while running to the rim", "hold X while running to the rim"],
        ["Floater / Euro Step", "Shift + ketuk E dua kali", "RT/R2 + ketuk X dua kali", "Shift + double tap E", "RT/R2 + double tap X"],
        ["Hop Step", "Shift + ketuk E", "RT/R2 + ketuk X", "Shift + tap E", "RT/R2 + tap X"],
        ["Spin Gather", "ketuk E dua kali sambil lari", "ketuk X dua kali sambil lari", "double tap E while running", "double tap X while running"],
        ["Driving Dunk", "Shift + Spasi sambil lari ke ring", "RT/R2 + Y sambil lari ke ring", "Shift + Space while running to the rim", "RT/R2 + Y while running to the rim"],
        ["Standing Dunk", "tahan Spasi", "tahan Y", "hold Space", "hold Y"],
        ["Double Clutch", "F sesudah timing layup atau dunk", "B atau X sesudah timing", "F after timing the layup or dunk", "B or X after timing it"],
      ]),
    },
    {
      judul: t("Kontrol umpan dan lob", "Passing and lob controls"),
      ket: t(
        "Dari channel kontrol resmi dan catatan update 19 Desember 2026. Di PC, tiap teman setim punya nomor 1 sampai 4. Di controller, tombolnya A, B, X, atau Y.",
        "From the official controls channel and the update notes of 19 December 2026. On PC every teammate has a number from 1 to 4. On controller it is A, B, X or Y.",
      ),
      baris: [
        ...kontrol([
          ["Overhead Pass", "nomor teman", "tahan RB/R1 + tombol teman", "teammate number", "hold RB/R1 + teammate button"],
          ["Bounce Pass", "ketuk nomornya dua kali", "tahan RB/R1 + ketuk dua kali", "double tap the number", "hold RB/R1 + double tap"],
          ["Chest Pass", "Shift + nomor", "tahan RB/R1 + RT/R2 + tombol teman", "Shift + number", "hold RB/R1 + RT/R2 + teammate button"],
          ["Flashy Pass", "Shift + ketuk nomornya dua kali", "tahan RB/R1 + RT/R2 + ketuk dua kali", "Shift + double tap the number", "hold RB/R1 + RT/R2 + double tap"],
          ["Fake Pass", "tahan Q + nomor", "tahan L3 + tombol teman", "hold Q + number", "hold L3 + teammate button"],
          ["Alley Oop", "T + nomor", "tahan LB/L1 + RB/R1 + tombol teman", "T + number", "hold LB/L1 + RB/R1 + teammate button"],
          ["Self Lob", "F", "tahan LB/L1 + tekan R3", "F", "hold LB/L1 + press R3"],
          ["Screen", "tahan T", "tahan B atau Circle", "hold T", "hold B or Circle"],
        ]),
        { nama: t("Lob lewat papan ring", "Lob off the backboard"), id: "Baru di Season 2: tahan tombol lob, lalu ketuk tombol umpan dua kali.", en: "New in Season 2: hold the lob button, then double tap the pass button." },
      ],
    },
    {
      judul: t("Kontrol dribble", "Dribble controls"),
      ket: t(
        "Dari channel kontrol resmi. Tombolnya bergantung pada tangan yang memegang bola. Gerakan D-pad juga bisa dilakukan dengan stik kanan.",
        "From the official controls channel. The button depends on which hand has the ball. D-pad moves also work on the right stick.",
      ),
      baris: kontrol([
        ["Crossover", "Z kalau bola di kanan, C kalau di kiri", "D-pad kiri atau kanan", "Z with the ball on the right, C on the left", "D-pad left or right"],
        ["Hesi", "C kalau bola di kanan, Z kalau di kiri", "D-pad kanan atau kiri", "C with the ball on the right, Z on the left", "D-pad right or left"],
        ["Behind the Back", "C lalu X dari kanan, Z lalu X dari kiri", "D-pad kanan atau kiri, lalu bawah", "C then X from the right, Z then X from the left", "D-pad right or left, then down"],
        ["Stepback", "X", "D-pad bawah", "X", "D-pad down"],
        ["Snatchback", "X dua kali", "D-pad bawah dua kali", "X twice", "D-pad down twice"],
        ["Half Spin", "V", "D-pad atas", "V", "D-pad up"],
        ["Shammgod", "V dua kali", "D-pad atas dua kali", "V twice", "D-pad up twice"],
        ["Escape Crossover", "Shift + Z atau C", "RT/R2 + D-pad kiri atau kanan", "Shift + Z or C", "RT/R2 + D-pad left or right"],
        ["Drive", "Shift + W + C atau Z", "maju, RT/R2 + D-pad kanan atau kiri", "Shift + W + C or Z", "move forward, RT/R2 + D-pad right or left"],
      ]),
    },
    {
      judul: t("Kontrol post", "Post controls"),
      ket: t(
        "Dari channel kontrol resmi. Semuanya dimulai dengan menahan tombol post.",
        "From the official controls channel. Everything starts with holding the post button.",
      ),
      baris: kontrol([
        ["Post Up", "tahan G, lepas untuk keluar", "tahan LT/L2, lepas untuk keluar", "hold G, release to leave", "hold LT/L2, release to leave"],
        ["Post Spin", "lepas G sambil tahan A atau D", "lepas LT/L2 sambil geser stik kiri", "release G while holding A or D", "release LT/L2 while moving the left stick"],
        ["Dropstep", "G + arah + ketuk E dua kali", "LT/L2 + arah + ketuk X dua kali", "G + direction + double tap E", "LT/L2 + direction + double tap X"],
        ["Post Hopstep", "G + W, A, atau D + ketuk E", "LT/L2 + arah + ketuk X", "G + W, A or D + tap E", "LT/L2 + direction + tap X"],
        ["Post Hook", "G + A atau D + tahan E", "LT/L2 + kiri atau kanan + tahan X", "G + A or D + hold E", "LT/L2 + left or right + hold X"],
        ["Post Fade", "G + Shift + A, S, atau D + tahan E", "LT/L2 + RT/R2 + arah + tahan X", "G + Shift + A, S or D + hold E", "LT/L2 + RT/R2 + direction + hold X"],
      ]),
    },
    {
      judul: t("Batas build sejak Season 2", "Build caps since Season 2"),
      ket: t(
        "Dari catatan update resmi 19 Desember 2026. Panduan build yang lebih tua belum menghitung perubahan ini. Kata seperti Slashing dan Defensive adalah anomaly build-nya.",
        "From the official update notes of 19 December 2026. Older build guides don't account for these changes. Words like Slashing and Defensive are the build's anomaly.",
      ),
      baris: [
        { nama: "Defensive PG", id: "Intimidator maksimal Diamond, Trampoline maksimal Gold.", en: "Intimidator caps at Diamond, Trampoline at Gold." },
        { nama: "Defensive SG", id: "Navigator maksimal Diamond, Trampoline maksimal Gold.", en: "Navigator caps at Diamond, Trampoline at Gold." },
        { nama: "No Anomaly PG", id: "Intimidator dan Locks maksimal Gold. Mulai tinggi 6'4, Strength naik 3 untuk badan Slim dan Normal, 2 untuk Built, dan 1 untuk Bulky.", en: "Intimidator and Locks cap at Gold. From 6'4 up, Strength rises by 3 for Slim and Normal bodies, 2 for Built and 1 for Bulky." },
        { nama: "Slashing PG", id: "Steal maksimal 89, dan Lateral Quickness turun 2.", en: "Steal caps at 89, and Lateral Quickness drops by 2." },
        { nama: "Post Scoring PG", id: "Steal maksimal 89.", en: "Steal caps at 89." },
        { nama: "Slashing SG", id: "Pass Accuracy dan Ball Handle naik 2. Strength maksimal 88 untuk build ringan sampai 91 untuk yang berat.", en: "Pass Accuracy and Ball Handle rise by 2. Strength caps at 88 on light builds, up to 91 on heavy ones." },
        { nama: "Post Scoring SG", id: "Strength maksimal 88 untuk build ringan sampai 91 untuk yang berat.", en: "Strength caps at 88 on light builds, up to 91 on heavy ones." },
        { nama: "Shooting SF", id: "Block turun sekitar 7 di tinggi 6'5, lalu berangsur normal lagi di 6'10.", en: "Block drops by about 7 at 6'5 and gradually returns to normal at 6'10." },
        { nama: "Playmaking SF", id: "Three Point, Mid Range, dan Moving Shot naik 2.", en: "Three Point, Mid Range and Moving Shot rise by 2." },
        { nama: "Playmaking PF", id: "Batas Ball Handle sekarang 94 di tinggi 6'7 sampai 86 di 7'0.", en: "Ball Handle now caps at 94 at 6'7, down to 86 at 7'0." },
        { nama: "Agility C", id: "Lateral Quickness maksimal 90, tapi hanya 77 di tinggi 7'3. Navigator maksimal Diamond.", en: "Lateral Quickness caps at 90, but only 77 at 7'3. Navigator caps at Diamond." },
        { nama: "Playmaking C", id: "Batas Ball Handle sekarang 92 di tinggi 6'9 sampai 86 di 7'0 ke atas.", en: "Ball Handle now caps at 92 at 6'9, down to 86 at 7'0 and taller." },
      ],
    },
    {
      judul: t("Jumpshot yang berubah di Season 2", "Jumpshots that changed in Season 2"),
      ket: t(
        "Dari catatan update resmi 19 Desember 2026. Developer menulis contest blend sebagai dua angka tanpa menjelaskan artinya.",
        "From the official update notes of 19 December 2026. The developer writes the contest blend as two numbers without explaining them.",
      ),
      baris: [
        { nama: "Phoenix Cooper", id: "Syaratnya sekarang 87 Mid Range atau 85 Three Point. Kamu bisa langsung berjalan di akhir animasinya, jadi jedanya lebih pendek.", en: "Now needs 87 Mid Range or 85 Three Point. You can walk out of the end of the animation, so there is less end lag." },
        { nama: "James Marion", id: "Kecepatannya naik dari 0,875 ke 1, arc-nya lebih tinggi, dan contest blend-nya dari 40/60 ke 50/50.", en: "Speed went up from 0.875 to 1, the arc is higher and the contest blend went from 40/60 to 50/50." },
        { nama: "Duke Kupp", id: "Contest blend dari 50/50 ke 55/45.", en: "Contest blend went from 50/50 to 55/45." },
        { nama: "Rudy Justice", id: "Contest blend dari 40/60 ke 45/55.", en: "Contest blend went from 40/60 to 45/55." },
        { nama: "Taymari Kame", id: "Batas jarak contest dari -0,1 ke -0,2.", en: "Maximum contest range went from -0.1 to -0.2." },
      ],
    },
    {
      judul: t("Syarat badge: menembak dan finishing", "Badge requirements: shooting and finishing"),
      ket: KET_BADGE,
      baris: badge([
        ["Limitless Shooter", "Three 88", "Three 93", "Three-point dari jarak lebih jauh saat kakimu sudah siap.", "Set three-pointers from deeper range."],
        ["Corner Spot-Up", "Three 83", "Three 88", "Tembakan dari pojok lapangan dan garis belakang.", "Shots from the corner and along the baseline."],
        ["Midrange Maestro", "Mid-Range 81", "Mid-Range 87", "Tembakan mid-range lebih sering masuk.", "Makes mid-range shots go in more often."],
        ["Quick Draw", "Mid-Range 84", "Mid-Range 91", "Catch and shoot lebih cepat dilepas.", "A faster release off the catch."],
        ["Fade Artist", "Mid-Range 85 + Moving Shot 75", "Mid-Range 91 + Moving Shot 81", "Tembakan akrobatik.", "Acrobatic shots."],
        ["Formless Shooter", "Mid-Range 85 + Stamina 75", "Mid-Range 93 + Stamina 87", "Tembakan sesudah hop step, spin, stepback, dan pull-up.", "Shots off hop steps, spins, stepbacks and pull-ups."],
        ["Relentless Shooter", "Three 81 + Stamina 78", "Three 90 + Stamina 86", "Penalti tembakan saat stamina rendah lebih kecil.", "A smaller shot penalty on low stamina."],
        ["Whistle Wizard", "Free Throw 85", "Free Throw 90", "Lebih sering mendapat foul.", "Draws fouls more often."],
        ["Aerial Assault", "Close Shot 72 + Layup 80", "Close Shot 77 + Layup 86", "Floater lebih sering masuk.", "Makes floaters go in more often."],
        ["Gymnast", "Layup 86 + Vertical 74", "Layup 91 + Vertical 79", "Layup sulit seperti spin, euro step, dan reverse.", "Tough layups such as spins, euro steps and reverses."],
        ["Alley-Oop Finisher", "Dunk 76 + Vertical 75", "Dunk 84 + Vertical 82", "Alley-oop lebih sering masuk.", "Makes alley-oops go in more often."],
      ]),
    },
    {
      judul: t("Syarat badge: playmaking dan post", "Badge requirements: playmaking and post"),
      ket: KET_BADGE,
      baris: badge([
        ["Quick Handles", "Ball Handle 81 + Speed 70", "Ball Handle 88 + Speed 83", "Dribble lebih cepat disambung ke dribble berikutnya.", "Chains dribble moves faster."],
        ["Tireless Handles", "Ball Handle 79 + Stamina 75", "Ball Handle 88 + Stamina 82", "Dribble memakan lebih sedikit stamina.", "Dribble moves cost less stamina."],
        ["Space Maker", "Ball Handle 70 + Speed 80", "Ball Handle 81 + Speed 87", "Stepback membuat jarak lebih lebar.", "Stepbacks create more space."],
        ["Soul Snatcher", "Ball Handle 81", "Ball Handle 89", "Bek lebih mudah tersandung oleh dribble-mu.", "Defenders stumble more on your dribble moves."],
        ["Dimer", "Pass Accuracy 81", "Pass Accuracy 88", "Teman yang bebas lebih sering memasukkan tembakan dari umpanmu.", "Open teammates hit more shots off your passes."],
        ["Quick Pass", "Pass Accuracy 81", "Pass Accuracy 88", "Umpan lebih cepat dilepas dan lebih cepat sampai.", "Passes leave your hands and arrive faster."],
        ["Post Footwork", "Post Control 83 + Speed 53", "Post Control 88 + Speed 56", "Gerakan post lebih cepat.", "Faster post moves."],
        ["Paint King", "Post Control 85 + Strength 86", "Post Control 90 + Strength 91", "Lebih sering mendorong bek di post.", "Bumps defenders more often."],
      ]),
    },
    {
      judul: t("Syarat badge: bertahan dan rebound", "Badge requirements: defense and rebounding"),
      ket: KET_BADGE,
      baris: badge([
        ["Locks", "Perimeter Defense 81 + Lateral Quickness 74", "Perimeter Defense 89 + Lateral Quickness 81", "Tetap menempel di depan pembawa bola.", "Stay in front of the ball handler."],
        ["Tough Ankles", "Perimeter Defense 76 + Stamina 74", "Perimeter Defense 81 + Stamina 78", "Lebih jarang jatuh karena crossover.", "Get your ankles broken less often."],
        ["Navigator", "Lateral Quickness 83 + Strength 55", "Lateral Quickness 87 + Strength 66", "Lolos dari screen tanpa tersangkut.", "Get through screens without getting stuck."],
        ["Thief", "Steal 84", "Steal 90", "Steal lebih sering berhasil dan lebih jarang foul.", "More steals and fewer fouls on them."],
        ["Lurker", "Block 83 + Vertical 79 + Speed 73", "Block 89 + Vertical 85 + Speed 78", "Chase-down block.", "Chase-down blocks."],
        ["Rim Saver", "Block 81 + Interior Defense 78", "Block 89 + Interior Defense 84", "Block di ring, dan takeover tim ikut terisi.", "Blocks at the rim, which also fill your team's takeover."],
        ["Post Lockdown", "Strength 76 + Interior Defense 75", "Strength 88 + Interior Defense 81", "Bertahan melawan pemain post.", "Defends against post players."],
        ["Rebound Chaser", "Rebound 82", "Rebound 90", "Mengejar rebound dari jarak lebih jauh.", "Chases rebounds from further away."],
      ]),
    },
    {
      judul: t("18 takeover dan build yang cocok", "All 18 takeovers and who they fit"),
      ket: t(
        "Pendapat pemain, dicatat 17 November 2026. Pilih takeover yang memperkuat hal yang paling sering kamu lakukan, bukan yang menutup kelemahan.",
        "Player opinion, noted on 17 November 2026. Pick the takeover that boosts what you already do most, not one that covers a weakness.",
      ),
      baris: [
        { nama: "Knockdown Shooter", id: "Penembak pull-up dan spot-up.", en: "Pull-up and spot-up shooters." },
        { nama: "Fadeaway King", id: "Fadeaway dan stepback mid-range.", en: "Mid-range fadeaways and stepbacks." },
        { nama: "Smooth Operator", id: "Guard yang menembak sesudah dribble.", en: "Guards who shoot off the dribble." },
        { nama: "Artist", id: "Point guard dengan handle dan speed tinggi.", en: "Point guards with high handle and speed." },
        { nama: "Unleash", id: "Guard pencetak poin, tanpa syarat atribut.", en: "Scoring guards, no attribute needed." },
        { nama: "Crafty Finisher", id: "Slasher yang lebih sering layup.", en: "Slashers who use layups more." },
        { nama: "Downhill", id: "Ball handler tinggi yang suka drive.", en: "Tall ball handlers who like to drive." },
        { nama: "Highlight Reel", id: "Wing dengan Driving Dunk dan Vertical.", en: "Wings with Driving Dunk and Vertical." },
        { nama: "Rim Rocker", id: "Wing dan big yang sering dunk.", en: "Wings and bigs who dunk a lot." },
        { nama: "Control Tower", id: "Big yang mengumpan dari post.", en: "Bigs who pass out of the post." },
        { nama: "Resolve", id: "Build baru, tanpa syarat atribut.", en: "New builds, no attribute needed." },
        { nama: "Team Riser", id: "Point guard yang mengutamakan umpan.", en: "Pass-first point guards." },
        { nama: "Board Hunter", id: "Center pemburu rebound.", en: "Rebounding centers." },
        { nama: "Diesel", id: "Center pencetak poin di paint.", en: "Centers who score in the paint." },
        { nama: "Glue Guy", id: "Power forward serba bisa.", en: "All-around power forwards." },
        { nama: "Hound", id: "Guard dan wing penjaga bola.", en: "On-ball guards and wings." },
        { nama: "Paint Controller", id: "Center pelindung ring.", en: "Rim-protecting centers." },
        { nama: "Post General", id: "Pencetak poin dari post.", en: "Back-to-the-basket scorers." },
      ],
    },
    {
      judul: t("Dua contoh build dari pemain", "Two example builds from players"),
      ket: t(
        "Dari satu panduan bertanggal 12 November 2026, sebelum batas atribut Season 2. Cek lagi angkanya di Build Creator.",
        "From one guide dated 12 November 2026, before the Season 2 attribute caps. Check the numbers in the Build Creator.",
      ),
      baris: [
        { nama: "Sharpshooter (SG)", id: "Tinggi 6'6, berat 180 lbs, tanpa anomaly. Mid-Range 96, Three 96, Ball Handle 88, Perimeter Defense 87, Speed 90. Takeover Smooth Operator.", en: "6'6 tall, 180 lbs, no anomaly. Mid-Range 96, Three 96, Ball Handle 88, Perimeter Defense 87, Speed 90. Smooth Operator takeover." },
        { nama: "Demigod (SF)", id: "Tinggi 6'9, berat 230 lbs, tanpa anomaly. Driving Dunk 95, Vertical 95, Perimeter Defense 97, Mid-Range 88, Block 85. Takeover Downhill atau Crafty Finisher.", en: "6'9 tall, 230 lbs, no anomaly. Driving Dunk 95, Vertical 95, Perimeter Defense 97, Mid-Range 88, Block 85. Downhill or Crafty Finisher takeover." },
      ],
    },
    {
      judul: t("Park, Rec, dan Private Gym", "Park, Rec and Private Gym"),
      ket: t(
        "Dari catatan update resmi, Oktober sampai Desember 2026.",
        "From the official update notes, October to December 2026.",
      ),
      baris: [
        { nama: "Park", id: "Mulai streak 5, ada coin jackpot sampai 100.000. Kalahkan pemilik streak untuk merebutnya, atau berhenti main untuk mengambil jackpot-mu sendiri.", en: "From a 5 streak there is a coin jackpot of up to 100,000. Beat the streaker to take it, or hop off to claim your own." },
        { nama: "Rec", id: "Forfeit baru bisa sesudah akhir quarter pertama, kalau timmu tertinggal 10 poin atau lebih. Keluar di tengah game membuatmu kena Rec Ban, jadi kamu tidak bisa antre Rec sampai hukumannya habis.", en: "You can only forfeit after the late first quarter, when your team is down by 10 or more. Leaving mid-game gives you a Rec Ban, so you can't queue for Rec until it ends." },
        { nama: "Blacktop", id: "Antrean 1v1 sampai 5v5. Mode terakhir yang kamu pilih tersimpan.", en: "Queues from 1v1 to 5v5. It remembers the last mode you picked." },
        { nama: "Private Gym", id: "Panggil AI untuk rebound, bertahan, atau bertanding. Untuk membuat pertandingan, buka Tab Menu, lalu Play / Parties.", en: "Spawn AI to rebound, defend or play games. To set up a match, open the Tab Menu, then Play / Parties." },
      ],
    },
    {
      judul: t("Event Natal", "Christmas event"),
      selesai: "2027-01-01T17:00:00Z",
      ket: t(
        "Dari pengumuman resmi 19 dan 25 Desember 2026. Eventnya selesai awal Januari 2027.",
        "From the official announcements of 19 and 25 December 2026. The event ends in early January 2027.",
      ),
      baris: [
        { nama: "Candy Canes", id: "Mata uang event. Dapatkan dengan bermain, lalu tukar di Christmas Event Store dengan kosmetik, item, dan mascot.", en: "The event currency. Earn it by playing, then swap it in the Christmas Event Store for cosmetics, items and mascots." },
        { nama: "Santa's Gift Drop", id: "Santa muncul acak di Plaza dan menjatuhkan hadiah. Makin ramai Plaza-nya, makin banyak hadiahnya. Isinya kebanyakan putaran loot box Natal gratis.", en: "Santa rides around the Plaza at random and drops presents. More players in the Plaza means more presents. Most hold free Christmas loot box rolls." },
        { nama: "12 Days of Giving", id: "Ambil satu hadiah acak per hari di pohon Natal Plaza.", en: "Claim one random present a day at the Plaza's Christmas tree." },
        { nama: "Christmas Clash", id: "Pemain dibagi ke dua tim, dan tim dengan kemenangan terbanyak menang. Top 100 mendapat hadiah eksklusif, dan top 10 mendapat 1.000.000 Coins.", en: "Players are split into two teams, and the team with the most wins takes it. The top 100 get exclusive rewards, and the top 10 get 1,000,000 Coins each." },
        { nama: "Christmas Pass", id: "Terpisah dari Season 2 Pass, dengan jalur gratis dan premium.", en: "Separate from the Season 2 Pass, with a free and a premium track." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Hadiah CHRISTMAS2026 dan XMASUPDATE dari daftar pemain", "Developer hanya menulis kodenya. Dua daftar kode mencatat 15.000 Coins untuk masing-masing."],
      en: ["CHRISTMAS2026 and XMASUPDATE rewards come from player lists", "The developer only posted the codes. Two code lists note 15,000 Coins for each."],
    },
    {
      soal: "kode",
      id: ["500KMEMBERS mungkin sudah mati", "Kode dari 3 November ini masih tercatat aktif di sebagian daftar, tapi lebih banyak pemain yang melaporkannya gagal."],
      en: ["500KMEMBERS may have expired", "This code from 3 November is still active on some lists, but more players report that it fails."],
    },
    {
      soal: "kode",
      id: ["Ada kode tersembunyi di New Park", "Pada 20 November developer menyembunyikan kode 100.000 Coins dan 50.000 Coins (masing-masing 50 kali pakai), serta 25.000 Coins (100 kali pakai). Developer tidak pernah menulis kodenya, dan jatahnya mungkin sudah habis."],
      en: ["Codes were hidden in the New Park", "On 20 November the developer hid codes worth 100,000 Coins and 50,000 Coins (50 uses each) and 25,000 Coins (100 uses). It never posted them, and they may be used up by now."],
    },
    {
      soal: "panduan",
      id: ["Warna kulit dan tangan dominan tidak bisa diganti langsung", "Kamu harus membuat build baru atau me-reset build yang ada, lalu memilihnya lagi."],
      en: ["You can't simply change skin color or dominant hand", "You need to make a new build or reset the one you have, then pick them again."],
    },
    {
      soal: "panduan",
      id: ["Dunk berubah jadi layup?", "Menurut panduan pemain, biasanya karena kamu menekan E, datang dari sudut yang salah, atau kurang laju. Tahan Shift dan mulai lari dari luar area ring."],
      en: ["Your dunk turns into a layup?", "Player guides say it is usually because you pressed E, came in at a bad angle or lacked speed. Hold Shift and start your sprint outside the restricted area."],
    },
    {
      id: ["Awas penipuan", "Game aslinya gratis. Developer tidak pernah menjual akses tester atau meminta kamu membuka situs luar untuk Robux dan hadiah."],
      en: ["Watch out for scams", "The real game is free. The developer never sells tester access or asks you to visit other websites for Robux or rewards."],
    },
  ],
  panduan: {
    judul: t("Panduan lengkap dari pemain", "Full guides by players"),
    ket: t(
      "Syarat badge, takeover, dan contoh build di halaman ini berasal dari panduan berikut. Semuanya ditulis sebelum Season 2, dan berbahasa Inggris.",
      "The badge requirements, takeovers and example builds on this page come from these guides. All were written before Season 2.",
    ),
    daftar: [
      { nama: "All 44 Badges", url: "https://bloxodes.com/wiki/practical-basketball/badges", oleh: "Bloxodes", waktu: "2026-11", id: "syarat tiap tier dari Bronze sampai Amethyst", en: "every tier from Bronze to Amethyst" },
      { nama: "All 18 Takeovers", url: "https://bloxodes.com/wiki/practical-basketball/takeovers", oleh: "Bloxodes", waktu: "2026-11", id: "kapan tiap takeover dipakai dan dihindari", en: "when to pick and avoid each takeover" },
      { nama: "Best Builds", url: "https://axeetech.com/practical-basketball-best-builds/", oleh: "AxeeTech", waktu: "2026-11", id: "semua atribut Sharpshooter dan Demigod", en: "all attributes of the Sharpshooter and Demigod" },
      { nama: "How to Dunk", url: "https://beebom.com/how-to-dunk-in-practical-basketball/", oleh: "Beebom", waktu: "2026-08", id: "semua jenis dunk dan kesalahan umumnya", en: "every kind of dunk and common mistakes" },
      { nama: "How to Alley Oop", url: "https://beebom.com/how-to-alley-oop-in-practical-basketball/", oleh: "Beebom", waktu: "2026-08", id: "waktu yang pas untuk melempar lob", en: "when to throw the lob" },
    ],
  },
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/practicalbasketball",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Practical's Games"],
    en: ["Summarised from the announcements on the", "official Practical's Games Discord"],
  },
  update: [
    // Kode Tahun Barunya dibaca bot dari Discord, jadi tidak ditulis di `kode` (isinya dicocokkan tes dengan entri manual).
    // Dari roadmap-nya, Stage / Ante Up sengaja tidak ditulis: namanya terdengar seperti taruhan, dan developer menulisnya masih tergantung aturan Roblox.
    { waktu: "2027-01-01T05:39:00Z", kode: [], url: "https://discord.com/channels/1060059704925098054/1060071649870884885/1588431377575972980",
      id: ["Tiga kode Tahun Baru", "HAPPYNEWYEARS dan PB2027 masing-masing memberi 15.000 Coins, dan NEWYEARSDAY memberi 25.000 Coins."],
      en: ["Three New Year codes", "HAPPYNEWYEARS and PB2027 give 15,000 Coins each, and NEWYEARSDAY gives 25,000 Coins."] },
    { waktu: "2027-01-01T05:02:00Z", kode: [], url: "https://discord.com/channels/1060059704925098054/1060071649870884885/1588421965750865930",
      id: ["Roadmap baru", "Developer berencana menambah mode baru, memperluas sisi kompetitif, dan mengadakan event rutin. Tanggalnya belum ada. Ini sebagian isi roadmap-nya."],
      en: ["A new roadmap", "The developer plans to add new game modes, expand the competitive side and run recurring events. There are no dates yet. This is part of the roadmap."],
      rincian: {
        id: ["Mode dan kompetisi: In Game Tournaments, Crews, My Team, Pro Am, League Mode, dan Arcade", "Tempat: Public Gym Revamp dan Workout Facility", "Event: Recurring Events di samping event musiman", "Perbaikan yang diutamakan: konsistensi gameplay, balancing, performa, dan matchmaking"],
        en: ["Modes and competition: In Game Tournaments, Crews, My Team, Pro Am, League Mode and Arcade", "Places: Public Gym Revamp and Workout Facility", "Events: Recurring Events alongside the seasonal ones", "Fixes in focus: gameplay consistency, balancing, performance and matchmaking"],
      } },
    { waktu: "2026-12-25T04:20:00Z", kode: ["XMAS2026"],
      id: ["Kode Natal XMAS2026", "Kode terbesar sejauh ini, dan Santa ikut menjatuhkan hadiah di Plaza berbagai server."],
      en: ["Christmas code XMAS2026", "The biggest code so far, and Santa also dropped presents in the Plaza across servers."] },
    { waktu: "2026-12-19T00:05:00Z", besar: true, kode: ["CHRISTMAS2026", "XMASUPDATE"],
      gambar: gambar("dunk", "Gambar resmi game: pemain Reign berseragam hijau tua melompat untuk dunk, dengan pemain Storm di belakangnya", "Official game art: a Reign player in dark green leaps for a dunk with a Storm player behind"),
      id: ["Season 2 dan Christmas Update", "Season Pass baru, event Natal, dan perombakan batas atribut di Build Creator."],
      en: ["Season 2 and the Christmas Update", "A new Season Pass, the Christmas event and a rework of attribute caps in the Build Creator."],
      rincian: {
        id: ["Season 2 Pass dan Christmas Pass, masing-masing dengan hadiahnya sendiri", "Candy Canes: mata uang event untuk Christmas Event Store", "Lebih dari 20 animasi baru, termasuk gaya umpan dan dribble", "3 dunk baru: Jordan Dawson Cradle, Taymari Kame Eastbay, dan Davis Smoke 360 Windmill", "Susunan badge dan animasi sekarang bisa disimpan", "Lob bisa dipantulkan lewat papan ring", "Jumpshot dan fadeaway tidak bisa lagi dilakukan dari lob", "Double clutch dihapus dari standing dunk, dan timing dunk lebih menentukan", "Bola yang kamu tepis lalu direbut timmu sekarang dihitung sebagai steal", "Pemain di build terdampak bisa rebuild gratis dalam 14 hari", "FPS yang anjlok saat menutup Tab Menu diperbaiki"],
        en: ["A Season 2 Pass and a Christmas Pass, each with its own rewards", "Candy Canes: event currency for the Christmas Event Store", "More than 20 new animations, including passing styles and dribbles", "3 new dunks: Jordan Dawson Cradle, Taymari Kame Eastbay and Davis Smoke 360 Windmill", "You can now save badge and animation layouts", "Lobs can be thrown off the backboard", "No more jumpshots or fadeaways off a lob", "Double clutch is gone from standing dunks, and dunk timing matters more", "A ball you deflect that your team recovers now counts as your steal", "Affected builds can be rebuilt for free within 14 days", "Fixed the FPS drop when closing the Tab Menu"],
      } },
    { waktu: "2026-12-06T04:03:00Z", kode: ["QUICKUPDATE"],
      id: ["Penyesuaian gameplay dan gym", "Three point floater ditutup, dan dekorasi Thanksgiving dibongkar."],
      en: ["Gameplay and gym tweaks", "Three point floaters were patched, and the Thanksgiving decorations came down."],
      rincian: {
        id: ["Close shot dan post fade sekarang bisa dibatalkan", "Close shot lebih cepat dengan arc lebih rendah, dan arc post hook lebih tinggi", "Kecepatan steal naik dengan badge Thief", "Contest pada jumpshot Zarr Chef disesuaikan", "Lapangan 1v1 di Park sekarang punya tempat antre", "Daily task: tampilan baru dan sistem reroll baru", "Badge Locks yang bermasalah diperbaiki"],
        en: ["You can now cancel out of close shots and post fades", "Close shots are faster with a lower arc, and post hooks have a higher one", "Steal speed goes up with the Thief badge", "Contests on the Zarr Chef jumpshot were adjusted", "1v1 courts in the Park now have queue spots", "Daily tasks: a new look and a new reroll system", "Fixed an issue with the Locks badge"],
      } },
    { waktu: "2026-11-27T01:09:00Z", kode: ["THANKSGIVINGDAY"],
      id: ["Kode Hari Thanksgiving", "20.000 Coins. Kodenya sudah mati."],
      en: ["Thanksgiving Day code", "20,000 Coins. The code has expired."] },
    { waktu: "2026-11-20T23:08:00Z", besar: true, kode: ["THANKSGIVING2026", "NEWPARK"],
      id: ["New Park dan Thanksgiving Update", "Old Park ditutup lewat event langsung di dalam game, lalu diganti Park yang sepenuhnya baru."],
      en: ["New Park and the Thanksgiving Update", "The Old Park closed with a live in-game event and was replaced by an all-new one."],
      rincian: {
        id: ["Bermain bersama teman di New Park: Coins sampai 2x selama 3 hari pertama", "Kode tersembunyi di New Park, yang terbesar 100.000 Coins", "3 loot box Thanksgiving dengan mascot, green effect, dan banner", "2 mascot Mythic baru dan mobil Turkey", "Lebih dari 40 pakaian dan 30 aksesori musiman", "Iklan opsional untuk boost, sampai 3 kali sehari"],
        en: ["Playing with friends in the New Park: up to 2x Coins for the first 3 days", "Codes hidden in the New Park, the biggest worth 100,000 Coins", "3 Thanksgiving loot boxes with mascots, green effects and banners", "2 new Mythic mascots and a Turkey car", "More than 40 seasonal clothing items and 30 accessories", "Optional video ads for boosts, up to 3 times a day"],
      } },
    { waktu: "2026-11-19T04:44:00Z", kode: ["SORRYFORINCONVENIENCE"],
      id: ["Batasan usia dicabut", "Game sempat terkena batasan usia di Roblox. Developer membagikan kode sebagai permintaan maaf."],
      en: ["Age restriction lifted", "The game was age restricted on Roblox for a while. The developer shared a code to say sorry."] },
    { waktu: "2026-11-15T04:02:00Z", besar: true, kode: ["YOUGOTMAIL", "WEGUARDPOST"],
      id: ["AI di Private Gym dan pertahanan post", "Lawan AI untuk latihan sendiri, dan permainan post yang lebih seimbang."],
      en: ["AI in the Private Gym and post defense", "AI opponents for solo practice, and a more balanced post game."],
      rincian: {
        id: ["Private Gym: AI bisa rebound, bertahan, atau bertanding", "Tombol lapor di kanan atas untuk exploiter dan pelanggar lain", "Rebound sekarang dihitung dari contest dan timing", "Fadeaway punya arc lebih tinggi", "Build Power Forward mendapat badge points maksimal lebih banyak", "Strength lebih berpengaruh saat box out", "Contact dunk yang bebas tidak lagi gagal tercatat"],
        en: ["Private Gym: AI can rebound, defend or play games", "A report button in the top right for exploiters and other rule breakers", "Rebounds now depend on contest and timing", "Fadeaways have a higher arc", "Power Forward builds get more maximum badge points", "Strength matters more when boxing out", "Wide-open contact dunks register properly again"],
      } },
    { waktu: "2026-11-07T00:45:00Z", kode: ["100KCCUPLS"],
      id: ["Color Wheel dan voice chat", "Pakaian bisa diwarnai langsung dari toko, dan mulut karakter bergerak saat kamu bicara."],
      en: ["Color Wheel and voice chat", "You can dye clothes right in the stores, and characters move their mouths when you talk."],
      rincian: {
        id: ["Pewarna hitam dan putih gratis", "Tab Menu Tutorial memberi 1.500 Coins", "Tombol cepat untuk menu kendaraan di sisi layar", "Badge Locks diperkuat", "Exploit masuk lapangan dengan skateboard ditutup"],
        en: ["Free black and white dyes", "The Tab Menu Tutorial gives 1,500 Coins", "A quick button for the vehicle menu on the side of the screen", "The Locks badge got stronger", "Closed an exploit for getting onto courts with skateboards"],
      } },
    { waktu: "2026-11-03T02:34:00Z", kode: ["100KLIKES", "500KMEMBERS"],
      id: ["Coin jackpot di Park", "Dirilis bersama dua kode untuk 100.000 like dan 500.000 anggota grup."],
      en: ["Coin jackpots in the Park", "Released with two codes for 100,000 likes and 500,000 group members."],
      rincian: {
        id: ["Jackpot sampai 100.000 Coins mulai streak 5", "Efek baru untuk streak 25", "Build Legend mulai dengan 50% badge points maksimal", "Blacktop menyimpan mode terakhirmu"],
        en: ["Jackpots of up to 100,000 Coins from a 5 streak", "A new effect for a 25 streak", "Legend builds start with 50% of their maximum badge points", "Blacktop saves your last mode"],
      } },
    { waktu: "2026-11-01T14:04:00Z", kode: ["SORRYFORBUGS"],
      id: ["Perbaikan akhir pekan rilis", "AI lebih mudah dilewati, dan keluar dari Rec sekarang hanya kena Rec Ban, bukan ban dari game."],
      en: ["Launch weekend fixes", "AI players got easier, and leaving a Rec game now gives a Rec Ban instead of a game ban."] },
    { waktu: "2026-10-31T16:39:00Z", kode: ["100M"],
      id: ["100 juta kunjungan", "Semua mode sekarang mengutamakan pemain dari region yang sama."],
      en: ["100 million visits", "Every mode now puts players from the same region first."] },
    { waktu: "2026-10-30T22:00:00Z", besar: true, kode: ["RELEASE"],
      gambar: gambar("rilis", "Gambar event rilis resmi: Zarr Chef dari Nashville Anthem di antara coretan topi koki dan logo game", "Official release event art: Zarr Chef of the Nashville Anthem among doodles of a chef's hat and the game's logo"),
      id: ["Rilis penuh", "Practical Basketball dibuka gratis untuk semua orang sesudah tiga kali stress test."],
      en: ["Full release", "Practical Basketball opened to everyone for free after three stress tests."],
      rincian: {
        id: ["Ranked Rec dan antrean Blacktop dari 1v1 sampai 5v5", "Season Pass, Reputation, dan sistem kode", "Mascot, green effect, selebrasi, dan intro pemain", "Kustomisasi gym", "Jumpshot, dribble, dan dunk baru", "Performa lebih ringan, terutama di HP"],
        en: ["Ranked Rec and Blacktop queues from 1v1 to 5v5", "Season Pass, Reputation and the code system", "Mascots, green effects, celebrations and player intros", "Gym customization", "New jumpshots, dribbles and dunks", "Better performance, especially on phones"],
      } },
    { waktu: "2026-08-12T19:00:00Z", kode: [],
      id: ["Stress Test 3 selesai", "Uji coba terakhir sebelum rilis, dari 29 Juli sampai 12 Agustus. Puncaknya 186.554 pemain sekaligus."],
      en: ["Stress Test 3 ended", "The last test before release ran from 29 July to 12 August. It peaked at 186,554 players at once."] },
  ],
};
