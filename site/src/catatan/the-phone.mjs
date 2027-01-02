// Catatan KodeGG untuk THE PHONE (Roblox, grup Zynapse Studio 79003607). Bahan: #updates, #announcements, dan #codes Discord resminya
// (14 Nov sampai 20 Des 2026, diekspor pemilik situs 21 Des 2026; kodenya di worker/src/pengumuman-manual.mjs), serta deskripsi,
// game pass, dan event resminya di Roblox (API publik, 21 Des 2026).
//
// Tabel "Pertandingan pertama" dan "Last Call" BUKAN dari developer: faktanya dari panduan pemain yang terbit di web dan ditulis ulang.
// Event Lost = event khusus map Forest: disimpulkan dari dua pengumuman (20 dan 28 Nov), tidak ditulis langsung.
// Sengaja TIDAK ditulis: harga Robux, nama staf, lowongan tester, giveaway, dan aturan server. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const gbr = (nama, lebar, tinggi, id, en) => ({ src: `/assets/catatan/the-phone/${nama}.webp`, lebar, tinggi, id, en });

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Event, Map & Kursi", "Events, Maps & Chairs"),
    update: t(
      "Semua update THE PHONE: Season 2, On Hold, Séance, event Natal, Season 1, Invasion, dan kode yang dirilis bersamanya.",
      "Every THE PHONE update: Season 2, On Hold, Séance, the Christmas event, Season 1, Invasion, and the codes released with them.",
    ),
    panduan: t(
      "Cara kerja tiap event, map, pilihan SPLIT atau HANG UP, cara mengumpulkan coins, dan kursi gratis di THE PHONE.",
      "How every event works, the maps, SPLIT or HANG UP, how to earn coins, and the free chairs in THE PHONE.",
    ),
  },
  gambarMilik: "Zynapse Studio",
  gambarAsal: t("dari Discord dan halaman resminya di Roblox", "comes from its Discord and official Roblox page"),
  diperbarui: "2027-01-01T06:24:00Z",
  revisi: [
    { waktu: "2027-01-01T06:24:00Z", di: ["update"], id: "Dibetulkan: update Season 2 dijadwalkan pukul 13.00 WIB, bukan 12.00 WIB, dan admin abuse di malam Tahun Baru dibatalkan.", en: "Corrected: the Season 2 update was scheduled for 06:00 UTC, not 05:00 UTC, and the New Year admin abuse was cancelled." },
  ],
  ringkas: t(
    "THE PHONE adalah game bertahan hidup di Roblox dari Zynapse Studio. Pemain duduk melingkar mengelilingi telepon, dan setiap kali telepon berdering ada minigame yang bisa menyingkirkan seseorang. Satu pertandingan diikuti paling banyak 18 pemain, dan yang tersingkir menonton sebagai hantu. Kodenya biasanya memberi coins, yang dipakai untuk kursi, pose, dan dance.",
    "THE PHONE is a Roblox survival game by Zynapse Studio. Players sit in a circle around a telephone, and every time it rings a minigame can knock someone out. A match holds up to 18 players, and anyone eliminated watches as a ghost. Its codes usually give coins, which you spend on chairs, poses and dances.",
  ),
  mendatang: [
    {
      sampai: "2027-01-01T17:00:00Z",
      id: ["Kode THEPHONE2027 sampai 2 Januari pukul 00.00 WIB", "Developer memundurkan kode ini dan update Season 2 sejam, ke 1 Januari pukul 13.00 WIB. Batas akhirnya dari pengumuman pertama dan belum diubah, jadi tukar sebelum jam itu. Hadiahnya kursi dan judul khusus Tahun Baru."],
      en: ["Code THEPHONE2027 until 1 January, 17:00 UTC", "The developer delayed this code and the Season 2 update by an hour, to 06:00 UTC on 1 January. The end time comes from the first announcement and has not been changed, so redeem it before then. It gives an exclusive New Year's chair and title."],
    },
    {
      sampai: "2027-01-03T01:00:00Z",
      id: ["Game Night berikutnya: 2 Januari", "Main bareng developer, sekarang dua minggu sekali tiap Sabtu. Biasanya mulai pukul 18.00 EST, atau Minggu 06.00 WIB."],
      en: ["Next Game Night: 2 January", "Play with the developer, now every other Saturday. It usually starts at 6 PM EST."],
    },
    {
      sampai: "2027-02-01T00:00:00Z",
      id: ["Ghost Interaction System", "Menang voting saran pada 12 Desember dengan 66% suara, jadi akan masuk update mendatang. Tanggalnya belum ada."],
      en: ["Ghost Interaction System", "It won the suggestion vote on 12 December with 66%, so it will be in a future update. There is no date yet."],
    },
  ],
  ejaan: [
    { kode: "10KLIKES", id: "angka 10, huruf K, lalu LIKES, tanpa spasi", en: "the number 10, the letter K, then LIKES, no spaces" },
  ],
  ditolak: t(
    "THEPHONE2027 cuma berlaku sebentar: dijadwalkan keluar 1 Januari pukul 13.00 WIB, dan menurut pengumuman pertamanya berakhir 2 Januari pukul 00.00 WIB. Untuk kode yang lebih lama, pemilik server menulis pada pertengahan Desember bahwa 10KLIKES satu-satunya yang masih bisa dipakai, jadi 8KLIKES, 4KLIKES, 3KLIKES, dan BLACKFRIDAY sudah mati.",
    "THEPHONE2027 only works for a short time: it was due out at 06:00 UTC on 1 January, and the first announcement says it ends at 17:00 UTC that day. As for older codes, the server owner wrote in mid-December that 10KLIKES was the only one still working, so 8KLIKES, 4KLIKES, 3KLIKES and BLACKFRIDAY are dead.",
  ),
  angka: [
    {
      judul: t("Event saat telepon berdering", "Events when the phone rings"),
      ket: t("Dari pengumuman resmi, 17 November sampai 17 Desember. Sejak 28 November urutannya benar-benar acak di tiap pertandingan.", "From the official announcements, 17 November to 17 December. Since 28 November the order is fully random in every match."),
      baris: [
        { nama: "On Hold", id: "Berlomba ke telepon dengan aturan lampu merah, lampu hijau. Bergerak saat musiknya berhenti berarti tersingkir. Event selesai begitu satu pemain mati.", en: "Race to the phone, red light, green light style. Move when the music stops and you are out. It ends once one player has died." },
        { nama: "Séance", id: "Pemain memanggil satu hantu untuk hidup kembali.", en: "Players call on one ghost, who comes back to life." },
        { nama: "Invasion", id: "UFO menguasai lingkaran. Hindari sinarnya dan capai escape pod sebelum terlambat.", en: "A UFO takes over the circle. Avoid the beam and reach the escape pod in time." },
        { nama: "Pick A Door", id: "Ada 3 pintu, tapi hanya 2 yang aman.", en: "There are 3 doors, but only 2 are safe." },
        { nama: "Pass the Bomb", id: "Lempar bom ke pemain lain. Yang memegangnya saat meledak tersingkir.", en: "Throw the bomb to someone else. Whoever holds it when it goes off is out." },
        { nama: "Moon Race", id: "Khusus map Moon. Atur waktu lompatanmu, karena yang terakhir sampai di bendera hilang di luar angkasa.", en: "Moon map only. Time your jumps, because the last one to the flag gets lost in space." },
        { nama: "Lost", id: "Khusus map Forest. Seperti Moon Race, selalu muncul di awal pertandingan.", en: "Forest map only. Like Moon Race, it always shows up early in the match." },
        { nama: "Trial, Long Distance, Lights Out", id: "Event panjang. Seperti Invasion, hanya muncul selama masih ada 6 pemain atau lebih.", en: "Long events. Like Invasion, they only appear while 6 or more players are left." },
      ],
    },
    {
      judul: t("Pertandingan pertamamu", "Your first match"),
      ket: t("Dari panduan pemain, bukan pengumuman developer. Ini urutan pertandingan tutorial dengan 5 pemain, yang bisa dilewati lewat SKIP TUTORIAL.", "From a player guide, not a developer announcement. This is the order of the 5-player tutorial match, which you can skip with SKIP TUTORIAL."),
      baris: [
        { nama: t("1. Lari ke telepon", "1. Phone run"), id: "Kamu punya 35 detik untuk mencapai telepon, menjawab satu pertanyaan, lalu kembali ke lingkaran hijau. Yang terakhir tersingkir.", en: "You have 35 seconds to reach the phone, answer one question and get back inside the green circle. The last one is out." },
        { nama: t("2. Rebutan kursi", "2. Musical chairs"), id: "Jalan mengelilingi telepon selama musik menyala. Saat berhenti, 4 pemain berebut 3 kursi.", en: "Walk around the phone while the music plays. When it stops, 4 players go for 3 chairs." },
        { nama: "3. Coin Rain", id: "Kumpulkan coins selama 24 detik, tak ada yang tersingkir. Tiga pengumpul terbanyak mendapat bonus 50, 30, dan 15.", en: "Collect coins for 24 seconds with nobody eliminated. The best three collectors get a bonus of 50, 30 and 15." },
        { nama: "4. Pass the Bomb", id: "Klik pemain lain untuk melempar bomnya. Setelah meledak, tersisa 2 pemain.", en: "Click another player to throw the bomb. After it goes off, 2 players are left." },
        { nama: "5. Last Call", id: "Dua pemain terakhir mengobrol 10 detik, lalu memilih SPLIT atau HANG UP.", en: "The final two talk for 10 seconds, then pick SPLIT or HANG UP." },
      ],
    },
    {
      judul: t("Last Call: SPLIT atau HANG UP", "Last Call: SPLIT or HANG UP"),
      ket: t("Kedua pemain memilih bersamaan. Aturannya juga tampil di layar.", "Both players pick at the same time. The rules are on screen as well."),
      baris: [
        { nama: t("Dua-duanya SPLIT", "Both pick SPLIT"), id: "Kalian berdua menang.", en: "You both win." },
        { nama: t("Kamu HANG UP, dia SPLIT", "You HANG UP, they SPLIT"), id: "Kamu menang sendirian.", en: "You win alone." },
        { nama: t("Kamu SPLIT, dia HANG UP", "You SPLIT, they HANG UP"), id: "Dia menang sendirian.", en: "They win alone." },
        { nama: t("Dua-duanya HANG UP", "Both pick HANG UP"), id: "Tidak ada yang menang.", en: "Nobody wins." },
      ],
    },
    {
      judul: t("Map", "Maps"),
      ket: t("Menurut halaman Roblox-nya ada 5 map, dan pemain memilihnya lewat voting. Yang kelima tidak disebutkan namanya di pengumuman.", "The Roblox page says there are 5 maps, and players vote on them. The fifth is not named in any announcement."),
      baris: [
        { nama: "Ocean", id: "Lingkaran kursi di tengah air.", en: "The circle of chairs stands in the water." },
        { nama: "Moon", id: "Gravitasi rendah dan batu melayang. Hadir sejak 17 November.", en: "Low gravity and floating rocks. Added on 17 November." },
        { nama: "Forest", id: "Menggantikan map Ice Age pada 20 November.", en: "Replaced the Ice Age map on 20 November." },
        { nama: "Backrooms", id: "Disebut di deskripsi resmi gamenya.", en: "Named in the official game description." },
      ],
    },
    {
      judul: t("Cara mendapat coins", "Ways to earn coins"),
      ket: t("Dari pengumuman resmi November dan Desember.", "From the official announcements in November and December."),
      baris: [
        { nama: t("Tutorial", "Tutorial"), id: "Pemain baru mendapat bonus coins.", en: "New callers get bonus coins." },
        { nama: t("Tebakan hantu", "Ghost Voting"), id: "Sudah tersingkir? Tebak pemenang Last Call. Kalau benar, kamu mendapat 25 coins.", en: "Already out? Predict the Last Call winner. A correct guess pays 25 coins." },
        { nama: t("Season 1 Pass", "Season 1 Pass"), id: "Beberapa misinya berhadiah coins. Hadiah yang sudah kamu punya juga diganti dengan coins.", en: "Some of its missions pay coins. A prize you already own is swapped for coins too." },
        { nama: t("Kode like", "Like codes"), id: "Papan LIKE GOAL di lobby menunjukkan target berikutnya. Tiap target tercapai, kode baru dibuka untuk semua pemain. Kode yang sedang aktif ditulis di lobby.", en: "The LIKE GOAL board in the lobby shows the next target. Every goal reached unlocks a new code for everyone. The active code is written in the lobby." },
        { nama: t("Hadiah harian", "Daily gifts"), id: "Gratis tiap hari selama update Natal.", en: "Free every day during the Christmas update." },
      ],
    },
    {
      judul: t("Kursi dan cara mendapatkannya", "Chairs and how to get them"),
      ket: t("Hanya yang dijelaskan developer. Kursi lain didapat dari spin atau dibeli di lobby.", "Only the ones the developer explained. Other chairs come from spins or the lobby shop."),
      baris: [
        { nama: "Zynapse", id: "Gratis. Bergabunglah dengan grup Zynapse Studio di Roblox, lalu ambil di lobby.", en: "Free. Join the Zynapse Studio group on Roblox, then claim it in the lobby." },
        { nama: "Moon Throne", id: "Hadiah terakhir Season 1 Pass, bersama hantu LUNAR.", en: "The final Season 1 Pass prize, together with the LUNAR ghost." },
        { nama: "Alien", id: "Hadiah misi Season 1 Pass. Ada juga hantu ALIEN.", en: "A Season 1 Pass mission prize. There is an ALIEN ghost too." },
        { nama: "The Watcher", id: "Kursi Mythic yang hadir saat Black Friday, 27 November.", en: "A Mythic chair that arrived on Black Friday, 27 November." },
        { nama: "Roast Turkey", id: "Khusus minggu Thanksgiving. Kandangkan 100 kalkun dan 15 kalkun emas, lalu selamat dari 25 panggilan.", en: "Thanksgiving week only. Pen 100 turkeys and 15 golden turkeys, then survive 25 calls." },
        { nama: "Golden Turkey Throne", id: "Khusus minggu Thanksgiving. Selesaikan misi Roast Turkey 2 kali lagi.", en: "Thanksgiving week only. Complete the Roast Turkey quests 2 more times." },
        { nama: "Chair of the Day", id: "Satu kursi Legendary yang berganti tiap hari.", en: "One Legendary chair that changes every day." },
      ],
    },
    {
      judul: t("Yang ada di lobby", "What is in the lobby"),
      ket: t("Dari pengumuman resmi 19 November sampai 17 Desember.", "From the official announcements, 19 November to 17 December."),
      baris: [
        { nama: t("Telepon CODES", "CODES phone"), id: "Tempat menukar kode, di teras yang sama dengan papan LIKE GOAL.", en: "Where you redeem codes, on the same terrace as the LIKE GOAL board." },
        { nama: "Party Line", id: "Untuk rombongan sampai 18 orang di satu pertandingan. Yang pertama masuk menjadi host dan bisa menyalakan atau mematikan bot.", en: "For groups of up to 18 people in one match. The first player in becomes the host and can turn bots on or off." },
        { nama: "Locker", id: "Kursi, pose, dance, suara, dan hantu dalam satu menu.", en: "Chairs, poses, dances, sounds and ghosts in a single menu." },
        { nama: "Title Menu", id: "Pilih judul yang sudah kamu buka. Judul kemenangan tertinggi butuh 1,000 menang.", en: "Pick any title you have unlocked. The highest win title needs 1,000 wins." },
        { nama: "Leaderboard", id: "Most Wins hanya menghitung pertandingan dengan 3 pemain asli atau lebih. Time Played tidak menghitung waktu diam di lobby.", en: "Most Wins only counts matches with 3 or more real players. Time Played ignores time spent idle in the lobby." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Di mana kode judul \"Blowing Up\"?", "Kode itu tidak pernah ditulis di Discord. Developer hanya membagikannya sebentar lewat Instagram dan X mereka pada pertengahan Desember, jadi kami tidak mencantumkannya. Mereka juga berjanji akan memberi kode khusus lewat TikTok."],
      en: ["Where is the code for the \"Blowing Up\" title?", "It was never written on Discord. The developer only shared it for a short time on their Instagram and X in mid-December, so we do not list it. They have also promised an exclusive code on TikTok."],
    },
    {
      id: ["Kenapa saya tidak bisa spin kursi dengan coins?", "Di beberapa negara dan untuk beberapa akun, Roblox melarang coins dipakai untuk hadiah acak karena coins bisa dibeli dengan Robux. Buka menu spin dan nyalakan pilihan hadiah berupa spin. Setiap 100 coins yang seharusnya kamu dapat akan menjadi 1 spin gratis."],
      en: ["Why can't I spin for chairs with coins?", "In some countries and on some accounts, Roblox does not allow coins on random rewards because coins can be bought with Robux. Open the spin menu and switch your match rewards to spins. Every 100 coins you would have earned becomes 1 free spin."],
    },
    {
      id: ["Apakah satu pertandingan akan dikurangi menjadi 12 pemain?", "Dalam voting 19 November, 77% memilih 12 pemain. Tapi pada 21 Desember halaman Roblox-nya masih menulis sampai 18 pemain, dan belum ada pengumuman bahwa batasnya berubah."],
      en: ["Will matches be cut to 12 players?", "In a vote on 19 November, 77% chose 12 players. On 21 December the Roblox page still said up to 18 players, and no change has been announced."],
    },
    {
      id: ["Bisakah dimainkan di konsol?", "Bisa, sejak 25 November. Kamu juga bisa mengajak teman yang bermain di konsol."],
      en: ["Can I play it on console?", "Yes, since 25 November. You can invite friends who play on console too."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/P4vur4zja4",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Zynapse Studio"],
    en: ["Summarised from the announcements on the", "official Zynapse Studio Discord"],
  },
  update: [
    // diumumkan = pengumuman jam baru dan batalnya admin abuse; isi Season 2 di rincian dari event resminya di Roblox.
    { waktu: "2026-12-31T21:18:00Z", diumumkan: "2027-01-01T05:10:42Z", besar: true, kode: ["THEPHONE2027"],
      id: ["Season 2 dan perayaan Tahun Baru", "Updatenya dijadwalkan 1 Januari pukul 13.00 WIB, sejam lebih lambat dari rencana awal. Admin abuse dibatalkan karena masalah mendadak di gamenya. Halaman event resminya di Roblox mencantumkan season ini sampai 1 Maret."],
      en: ["Season 2 and the New Year celebration", "The update was scheduled for 1 January at 06:00 UTC, an hour later than first planned. The admin abuse was cancelled because of last-minute issues with the game. The official Roblox event page lists this season until 1 March."],
      rincian: {
        id: ["Event: event baru", "Lobby: lobby baru", "Kursi: Mythic Chairs baru", "Map: perombakan map baru", "Kode: THEPHONE2027 memberi kursi dan judul khusus Tahun Baru, dan cuma berlaku sebentar"],
        en: ["Events: new events", "Lobby: a new lobby", "Chairs: new Mythic Chairs", "Maps: new map reworks", "Code: THEPHONE2027 gives an exclusive New Year's chair and title, and only works for a short time"],
      } },
    { waktu: "2026-12-17T23:08:00Z", besar: true, kode: [],
      id: ["Event On Hold", "Lomba ke telepon ala lampu merah, lampu hijau, plus bilik telepon baru di lobby."],
      en: ["The On Hold event", "A red light, green light race to the phone, plus new phone booths in the lobby."],
      rincian: {
        id: ["On Hold: bergerak saat musik berhenti berarti tersingkir", "Most Wins: hanya dihitung kalau ada 3 pemain asli atau lebih", "Time Played: waktu diam di lobby tidak dihitung lagi"],
        en: ["On Hold: move when the music stops and you are out", "Most Wins: only counts with 3 or more real players", "Time Played: idle time in the lobby no longer counts"],
      } },
    { waktu: "2026-12-15T00:16:00Z", besar: true, kode: [],
      id: ["Title Menu", "Semua judul yang kamu buka kini ada di satu menu, dengan judul baru sampai 1,000 menang."],
      en: ["Title Menu", "Every title you unlock now sits in one menu, with new ones for up to 1,000 wins."],
      rincian: {
        id: ["Title Menu: lihat dan pasang judul yang sudah terbuka", "Judul baru: sampai 1,000 menang", "Custom Title: pass berbayar untuk menulis judul sendiri, lengkap dengan font, gradasi 2 atau 3 warna, dan efek"],
        en: ["Title Menu: browse and equip the titles you have unlocked", "New titles: up to 1,000 wins", "Custom Title: a paid pass for writing your own, with a font, a 2 or 3 colour gradient and an effect"],
      } },
    { waktu: "2026-12-13T21:50:00Z", kode: ["10KLIKES"],
      id: ["Kode 10 ribu like", "Pemilik server memastikan 10KLIKES satu-satunya kode yang masih aktif."],
      en: ["The 10,000 likes code", "The server owner confirmed that 10KLIKES is the only code still active."] },
    { waktu: "2026-12-12T00:30:00Z", besar: true, kode: [],
      id: ["Event Séance", "Pemain bisa memanggil satu hantu untuk hidup kembali."],
      en: ["The Séance event", "Players can call on one ghost to come back to life."] },
    { waktu: "2026-12-06T14:47:00Z", kode: ["8KLIKES"],
      id: ["Kode 8 ribu like", "Hari yang sama, gamenya melewati 10.5 juta kunjungan."],
      en: ["The 8,000 likes code", "The game passed 10.5 million visits on the same day."] },
    { waktu: "2026-12-03T22:45:00Z", besar: true, kode: [],
      gambar: gbr("natal", 768, 432, "Gambar resmi update Natal THE PHONE", "Official artwork for the THE PHONE Christmas update"),
      id: ["Update Natal", "Lobby Natal, event dan kursi baru, serta hadiah gratis tiap hari."],
      en: ["Christmas update", "A Christmas lobby, new events and chairs, and a free gift every day."] },
    { waktu: "2026-11-28T21:15:00Z", besar: true, kode: [],
      id: ["Event benar-benar acak", "Urutan event tidak lagi berulang, dan akhir pertandingan jadi lebih cepat."],
      en: ["Truly random events", "The same line-up no longer repeats, and the end of a match is faster."],
      rincian: {
        id: ["Event map: Moon Race dan Lost tetap muncul di awal", "Event panjang: hanya selama masih ada 6 pemain atau lebih", "Coins: hadiah pertandingan masuk langsung ke saldo lagi", "The Watcher: kursinya tidak berputar sendiri lagi"],
        en: ["Map events: Moon Race and Lost still show up early", "Long events: only while 6 or more players are left", "Coins: match rewards go straight to your balance again", "The Watcher: the chair no longer spins on its own"],
      } },
    { waktu: "2026-11-27T22:28:00Z", besar: true, kode: ["BLACKFRIDAY"],
      id: ["Black Friday", "Coins 2x sampai 29 November dan kursi Mythic The Watcher."],
      en: ["Black Friday", "2x coins until 29 November and the Mythic chair The Watcher."] },
    { waktu: "2026-11-25T21:46:00Z", kode: [],
      id: ["Hadiah berupa spin", "Pemain yang tidak bisa spin dengan coins kini bisa menerima hadiah berupa spin gratis."],
      en: ["Rewards as spins", "Players who cannot spin with coins can now get their rewards as free spins."] },
    { waktu: "2026-11-25T03:07:00Z", besar: true, kode: [],
      id: ["Hadir di konsol", "THE PHONE bisa dimainkan di konsol bersama teman di platform lain."],
      en: ["Out on console", "THE PHONE can be played on console with friends on other platforms."] },
    { waktu: "2026-11-24T19:23:00Z", besar: true, kode: [],
      id: ["Update Thanksgiving", "Bantu Farmer Dale menangkap kalkunnya, dan main ramai-ramai lewat Party Line."],
      en: ["Thanksgiving update", "Help Farmer Dale round up his turkeys, and bring a big group through Party Line."],
      rincian: {
        id: ["Round Up: 90 detik untuk mengandangkan kalkun sebanyak mungkin", "Kalkun emas: bernilai 5 poin, dan streak 3 atau lebih menggandakan poinmu", "Party Line: sampai 18 orang di satu pertandingan", "Kursi: Roast Turkey dan Golden Turkey Throne, hanya minggu itu"],
        en: ["Round Up: 90 seconds to pen as many turkeys as you can", "Golden turkey: worth 5 points, and a streak of 3 or more doubles your points", "Party Line: up to 18 people in one match", "Chairs: Roast Turkey and Golden Turkey Throne, that week only"],
      } },
    { waktu: "2026-11-23T17:54:00Z", kode: ["3KLIKES"],
      id: ["Kode 3 ribu like", "Dibuka setelah target di papan LIKE GOAL tercapai."],
      en: ["The 3,000 likes code", "Unlocked when the LIKE GOAL board reached its target."] },
    { waktu: "2026-11-21T17:08:00Z", kode: ["2KLIKES"],
      id: ["Kode 2 ribu like", "Dirilis di hari Game Night pertama."],
      en: ["The 2,000 likes code", "Released on the day of the first Game Night."] },
    { waktu: "2026-11-20T21:00:00Z", besar: true, kode: ["SORRY", "1500LIKES"],
      id: ["Map Forest", "Map yang paling banyak diminta, dengan event khususnya sendiri."],
      en: ["Forest map", "The most requested map, with an event of its own."],
      rincian: {
        id: ["Forest: menggantikan map Ice Age", "Event: satu event baru untuk semua map", "Dirombak: event bom dan pintu", "Kode: SORRY dan 1500LIKES menyusul beberapa jam kemudian"],
        en: ["Forest: replaces the Ice Age map", "Events: one new event for every map", "Reworked: the bomb and door events", "Codes: SORRY and 1500LIKES followed a few hours later"],
      } },
    { waktu: "2026-11-19T16:47:00Z", besar: true, kode: ["THEPHONE", "1KLIKES"],
      id: ["Season 1", "Season Pass pertama, telepon CODES, dan lobby yang ditata ulang."],
      en: ["Season 1", "The first Season Pass, the CODES phone and a rebuilt lobby."],
      rincian: {
        id: ["Season 1 Pass: 10 misi, dengan kursi MOON THRONE dan hantu LUNAR sebagai hadiah terakhir", "Kode: telepon CODES dan papan LIKE GOAL di lobby", "Locker: kursi, pose, dance, suara, dan hantu dalam satu menu", "Roulette: tarikan yang mematikan tidak bisa ditebak lagi", "Invasion: pertandingan tidak macet lagi saat ada pemain keluar"],
        en: ["Season 1 Pass: 10 missions, with the MOON THRONE chair and LUNAR ghost as the final prize", "Codes: the CODES phone and LIKE GOAL board in the lobby", "Locker: chairs, poses, dances, sounds and ghosts in one menu", "Roulette: you can no longer tell which pull is deadly", "Invasion: a player leaving no longer freezes the match"],
      } },
    { waktu: "2026-11-17T21:34:00Z", besar: true, kode: [],
      gambar: gbr("invasion", 768, 432, "Gambar resmi event Invasion THE PHONE", "Official artwork for the THE PHONE Invasion event"),
      id: ["Invasion dan map Moon", "UFO menyerang, dan map baru dengan gravitasi rendah dibuka."],
      en: ["Invasion and the Moon map", "A UFO attacks, and a new low gravity map opens."],
      rincian: {
        id: ["Event: Invasion, Moon Race, dan Pick A Door", "Dances Shop: 5 dance baru tiap hari", "Chair of the Day: satu kursi Legendary tiap hari", "Ghost Voting: tebak pemenang Last Call untuk 25 coins", "Judul kemenangan: lebih mudah dibuka"],
        en: ["Events: Invasion, Moon Race and Pick A Door", "Dances Shop: 5 new dances every day", "Chair of the Day: one Legendary chair every day", "Ghost Voting: predict the Last Call winner for 25 coins", "Win titles: easier to unlock"],
      } },
    { waktu: "2026-11-16T20:08:00Z", kode: [],
      gambar: gbr("kursi-zynapse", 768, 389, "Kursi Zynapse gratis untuk anggota grup", "The free Zynapse chair for group members"),
      id: ["Kursi Zynapse gratis", "Untuk anggota grup Zynapse Studio di Roblox, diambil di lobby."],
      en: ["Free Zynapse chair", "For members of the Zynapse Studio group on Roblox, claimed in the lobby."] },
    { waktu: "2026-11-14T01:00:00Z", kode: [],
      id: ["Tiga event baru", "Update pertama yang diumumkan di Discord, bersama perbaikan bug."],
      en: ["Three new events", "The first update announced on Discord, along with bug fixes."] },
  ],
};
