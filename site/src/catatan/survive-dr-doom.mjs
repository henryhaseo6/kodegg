// Catatan KodeGG untuk Survive Dr Doom (Roblox, grup Highlands St 41864646). Bahan: #announcements, #updates, #codes, dan
// #common-questions Discord resminya (8 sampai 25 Des 2026, diekspor pemilik situs 25 Des 2026; kodenya di
// worker/src/pengumuman-manual.mjs), serta deskripsi dan event resminya di Roblox (API publik, 25 Des 2026).
//
// Peluang spin, pity, dan level Solstice dibaca dari screenshot layar CLASSES yang dipasang developer di #common-questions 20 Des;
// update 24 Des menulis "Cleaner spin odds" tanpa angka, jadi tanggalnya ditulis di halaman. Bonus class level dari update 12 Des;
// Solstice di screenshot itu punya bonus sendiri.
// Update 12 Des berjudul "UPDATE 5" di Discord, tapi event Roblox-nya "Update 4" dan kode UPDATE5! baru keluar 18 Des: ditulis Update 4.
// Jam: tengah malam EST = 05.00 UTC, 2 PM EST = 19.00 UTC. Akhir North Pole Village = 14 hari dari 18 Des, hitungan kami.
// Sengaja TIDAK ditulis: harga Robux dan pass berbayar, ajakan mengikuti akun demi kode. Gambar galeri yang memuat karakter lain
// tak dipakai. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const gambar = (nama, id, en) => ({ src: `/assets/catatan/survive-dr-doom/${nama}.webp`, lebar: 768, tinggi: 432, id, en });

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Class, Peluang Spin & Mode", "Classes, Spin Odds & Modes"),
    update: t(
      "Update Survive Dr Doom terbaru: Ultron kembali, rework class, Holiday Update dengan Solstice, dan mode spesial.",
      "The latest Survive Dr Doom updates: Ultron's return, the class reworks, the Holiday Update with Solstice and special modes.",
    ),
    panduan: t(
      "Peluang spin dan pity Survive Dr Doom, jurus tiap class, bonus level, mode spesial, map, dan cara menghadapi Doom.",
      "Survive Dr Doom spin odds and pity, moves of each class, level bonuses, special modes, maps and how to handle Doom.",
    ),
  },
  gambarMilik: "Highlands St",
  gambarAsal: t("dari halaman dan event resminya di Roblox", "comes from its official Roblox page and events"),
  diperbarui: "2026-12-26T03:24:00Z",
  ringkas: t(
    "Survive Dr Doom adalah game bertahan hidup di Roblox dari Highlands St. Tiap ronde satu pemain menjadi Dr. Doom, dan yang lain harus bertahan sampai waktunya habis dengan class pahlawan dari spin. Gamenya dibuat 6 November 2026 dan sudah dikunjungi lebih dari 2,3 juta kali. Kodenya memberi Lucky Spin.",
    "Survive Dr Doom is a Roblox survival game by Highlands St. Each round one player becomes Dr. Doom and everyone else has to last until the timer runs out, using hero classes from spins. It was created on 6 November 2026 and has passed 2.3 million visits. Its codes give Lucky Spins.",
  ),
  mendatang: [
    {
      sampai: "2026-12-26T05:00:00Z",
      id: ["Ultron dan kode GOODLUCK berakhir", "Keduanya selesai 26 Desember pukul 12.00 WIB, tepat saat Hari Natal berakhir di waktu EST. Tukarkan GOODLUCK sebelum itu untuk 5 Lucky Spin."],
      en: ["Ultron and the GOODLUCK code end", "Both end on 26 December at 05:00 UTC, when Christmas Day ends in EST. Redeem GOODLUCK before then for 5 Lucky Spins."],
    },
    {
      sampai: "2026-12-26T19:00:00Z",
      id: ["Solstice keluar dari spin", "Class terbatas ini pergi 27 Desember pukul 02.00 WIB. Yang sudah kamu dapat tetap milikmu."],
      en: ["Solstice leaves the spins", "The limited class leaves on 26 December at 19:00 UTC. If you already own him, you keep him."],
    },
    {
      sampai: "2027-01-02T19:00:00Z",
      id: ["God of Stories, mulai 27 Desember 02.00 WIB", "Event berikutnya sudah terjadwal di halaman Roblox resminya, dengan nama God of Stories Loki. Isinya belum diumumkan."],
      en: ["God of Stories, from 26 December 19:00 UTC", "The next event is already scheduled on the official Roblox page under the name God of Stories Loki. Its contents have not been announced."],
    },
  ],
  ejaan: [
    { kode: "12KLIKES", id: "angka 12, huruf K, lalu LIKES tanpa spasi", en: "the number 12, the letter K, then LIKES with no space" },
    { kode: "11KLIKES", id: "angka 11, huruf K, lalu LIKES tanpa spasi", en: "the number 11, the letter K, then LIKES with no space" },
    { kode: "GOODLUCK", id: "GOOD dan LUCK disambung tanpa spasi", en: "GOOD and LUCK joined with no space" },
  ],
  ditolak: t(
    "Kode like di game ini cepat mati: tiap kode berakhir begitu like-nya bertambah 2.000 dari angka di namanya. Kode update baru bisa dipakai sesudah kamu bermain 10 menit, dan sebagian kode mengharuskan kamu bergabung dengan grup Roblox-nya.",
    "Like codes in this game die quickly: each one ends once the game gains 2,000 likes past the number in its name. Update codes only work after 10 minutes of play, and some codes need you to be in the Roblox group.",
  ),
  tabel: [
    {
      judul: t("Peluang spin biasa", "Normal spin odds"),
      ket: t("Dari layar CLASSES yang dibagikan developer 20 Desember 2026. Peluangnya bisa berubah sesudah update.", "From the CLASSES screen the developer shared on 20 December 2026. Odds can change after an update."),
      kolom: { id: ["Rarity", "Peluang"], en: ["Rarity", "Chance"] },
      data: {
        id: [["Common", "45%"], ["Uncommon", "35%"], ["Rare", "14%"], ["Epic", "4%"], ["Legendary", "1,3%"], ["Mythical", "0,5%"], ["Cosmic", "0,1%"], ["Solstice", "0,1%, terbatas"]],
        en: [["Common", "45%"], ["Uncommon", "35%"], ["Rare", "14%"], ["Epic", "4%"], ["Legendary", "1.3%"], ["Mythical", "0.5%"], ["Cosmic", "0.1%"], ["Solstice", "0.1%, limited"]],
      },
    },
    {
      judul: t("Jurus tiap class", "What each class does"),
      ket: t("Hanya class yang dijelaskan di catatan update resmi, 12 sampai 24 Desember 2026.", "Only the classes explained in the official update notes, 12 to 24 December 2026."),
      kolom: { id: ["Class", "Jurus"], en: ["Class", "Moves"] },
      data: {
        id: [
          ["Solstice", "Terbatas. Sun Fists, Comet, Sun Lance, Supernova. Isi meter dengan damage, lalu tekan Z sekali per ronde untuk The Void"],
          ["Chaos Witch", "Mythical. M1 Hex Bolts, tahan Q untuk Chaos Grip, tahan R untuk Scarlet Nova"],
          ["Wildcard", "Rare. Q Grand Finale, R Vanishing Act, F Full Deck"],
          ["Size Shifter", "Ant Rush: mengecil, menerjang, lalu uppercut. Giant Man: membesar, menginjak, lalu menendang Doom melintasi map"],
          ["Stormcaller", "Hammer Throw, Skybreaker, dan Storm Bolt"],
          ["Webslinger", "Dua ayunan beruntun, Web Trap, dan Web Whirl yang memutar lalu melempar Doom"],
          ["Shield", "Tahan untuk menangkis dari semua sisi. Shield Charge melempar Doom jauh"],
          ["Ring Master", "Tahan Ring Shield untuk menangkis dari semua sisi sampai pecah"],
        ],
        en: [
          ["Solstice", "Limited. Sun Fists, Comet, Sun Lance, Supernova. Fill the meter with damage, then press Z once a round for The Void"],
          ["Chaos Witch", "Mythical. M1 Hex Bolts, hold Q for Chaos Grip, hold R for Scarlet Nova"],
          ["Wildcard", "Rare. Q Grand Finale, R Vanishing Act, F Full Deck"],
          ["Size Shifter", "Ant Rush: shrink, race in, then uppercut. Giant Man: grow, stomp, then boot Doom across the map"],
          ["Stormcaller", "Hammer Throw, Skybreaker and Storm Bolt"],
          ["Webslinger", "Two swings in a row, Web Trap, and Web Whirl, which spins Doom around and hurls him"],
          ["Shield", "Hold to block from every side. Shield Charge sends Doom flying"],
          ["Ring Master", "Hold Ring Shield to block from every side until it breaks"],
        ],
      },
    },
  ],
  angka: [
    {
      judul: t("Lucky Spin, pity, dan spin gratis", "Lucky Spins, pity and free spins"),
      ket: t("Dari layar CLASSES 20 Desember, update 24 Desember, dan deskripsi resmi gamenya.", "From the CLASSES screen on 20 December, the 24 December update and the official game description."),
      baris: [
        { nama: "Lucky Spin", id: "Selalu memberi Epic atau lebih tinggi, dengan peluang Mythical 10x.", en: "Always gives Epic or better, with 10x Mythical luck." },
        { nama: t("Pity Mythic", "Mythic pity"), id: "Hitungannya sampai 400.", en: "The counter goes up to 400." },
        { nama: t("Pity Cosmic", "Cosmic pity"), id: "Hitungannya sampai 600.", en: "The counter goes up to 600." },
        { nama: "Ultron", id: "0,1% di spin biasa dan 2% di Lucky Spin, sampai Hari Natal berakhir.", en: "0.1% on a normal spin and 2% on a Lucky Spin, until Christmas Day ends." },
        { nama: t("Class terbatas", "Limited classes"), id: "Tidak bisa dobel: class terbatas yang sudah kamu punya tidak akan keluar lagi.", en: "No duplicates: you can't roll a limited class you already own." },
        { nama: t("Spin gratis", "Free spins"), id: "1 spin tiap 10 menit, ditambah 1 spin kalau kamu memberi like dan bergabung dengan grupnya.", en: "1 spin every 10 minutes, plus 1 spin for liking the game and joining the group." },
      ],
    },
    {
      judul: t("Bonus class level", "Class level bonuses"),
      ket: t("Main satu ronde dengan sebuah class untuk menaikkan levelnya. Dari update 12 Desember 2026 dan sesudahnya.", "Play rounds as a class to level it up. From the 12 December 2026 update and later ones."),
      baris: [
        { nama: "LV 1", id: "+5% Damage.", en: "+5% Damage." },
        { nama: "LV 2", id: "-10% Cooldown.", en: "-10% Cooldowns." },
        { nama: "LV 3", id: "Satu jurus baru untuk class itu.", en: "One new move for that class." },
        { nama: "Solstice", id: "Punya bonusnya sendiri: Burning Lance, Nova yang memperlambat Doom, lalu jurus Second Sun.", en: "Has its own bonuses: Burning Lance, a Nova that slows Doom, then the Second Sun move." },
        { nama: "Wildcard", id: "Jurus level 3: Wild Ride.", en: "Level 3 move: Wild Ride." },
        { nama: "Chaos Witch", id: "Jurus level 3: The Hex.", en: "Level 3 move: The Hex." },
        { nama: "Visor", id: "Jurus level 3: Optic Boost, pengganti Death Spin.", en: "Level 3 move: Optic Boost, which replaced Death Spin." },
      ],
    },
    {
      judul: t("Menghadapi Dr. Doom", "Facing Dr. Doom"),
      ket: t("Kekuatannya menurut catatan update resmi sampai 24 Desember 2026.", "His abilities according to the official update notes up to 24 December 2026."),
      baris: [
        { nama: "Health", id: "Maksimal 3.000, dan disesuaikan otomatis supaya peluang menang kedua pihak mendekati 50/50.", en: "3,000 at most, and auto-balanced to aim for a 50/50 win rate." },
        { nama: "Lifesteal", id: "Makin kuat class yang ia kalahkan, makin banyak health yang ia dapat.", en: "The stronger the class he defeats, the more he heals." },
        { nama: "Scrying Eye", id: "Mata hidup yang ia lempar. Mata ini menampakkan survivor di balik tembok dan mengejar dengan sinar.", en: "A living eye he throws. It reveals survivors through walls and chases them with a beam." },
        { nama: "Sentinel", id: "Pengganti Doombot. Lebih mudah dihindari, tapi pukulannya lebih sakit dan bisa mencengkeram.", en: "They replaced the Doombots. Easier to dodge, but they hit harder and can grab." },
        { nama: "Stun", id: "Doom tidak bisa lagi mengabaikan stun.", en: "Doom can no longer shrug off stuns." },
        { nama: t("Ancang-ancang", "Wind-ups"), id: "Sebagian jurusnya kini punya jeda lebih lama sebelum mengenai, jadi perhatikan gerakannya.", en: "Some of his moves now take longer to wind up, so watch for them." },
        { nama: t("Peti", "Chests"), id: "Buka peti untuk perlengkapan dan lemparan: frag, stun, dan smoke.", en: "Open chests for gear and throwables: frag, stun and smoke." },
        { nama: t("Giliran jadi Doom", "Your turn as Doom"), id: "Peluangmu naik tiap ronde selama belum terpilih, dan persentase di layar adalah peluang aslinya.", en: "Your chance goes up every round you are not picked, and the % on screen is the real one." },
      ],
    },
    {
      judul: t("Mode spesial tiap ronde ketiga", "Special modes every third round"),
      ket: t("Dari update 12 Desember 2026. Developer hanya menyebut nama modenya, tanpa penjelasan angka.", "From the 12 December 2026 update. The developer only lists the mode names, with no numbers."),
      baris: [
        { nama: t("Kapan muncul", "When they appear"), id: "Tiap ronde ketiga, satu mode diundi ke salah satu map di voting.", en: "Every third round, one mode is rolled onto a map in the vote." },
        { nama: t("Dengan nama Doom", "Named after Doom"), id: "Doom Free For All dan Super Doom.", en: "Doom Free For All and Super Doom." },
        { nama: t("Mode lainnya", "The other modes"), id: "Free For All, Speed Rush, Moon Gravity, Double Damage, Vampire, Second Wind, Hero Shuffle, dan Ability Rush.", en: "Free For All, Speed Rush, Moon Gravity, Double Damage, Vampire, Second Wind, Hero Shuffle and Ability Rush." },
      ],
    },
    {
      judul: t("Sembilan map yang ada", "The nine maps"),
      ket: t("Semuanya dibuat ulang 22 Desember 2026, dengan lebih banyak benda yang bisa dihancurkan.", "All of them were remade on 22 December 2026, with more things to break."),
      baris: [
        { nama: t("Map tetap", "Permanent maps"), id: "Castle Doom, Pioneer Tower, Fallen Battleground, Defenders Compound, Defenders Tower, Gifted Academy, Doomgrad, dan Golden City.", en: "Castle Doom, Pioneer Tower, Fallen Battleground, Defenders Compound, Defenders Tower, Gifted Academy, Doomgrad and Golden City." },
        { nama: "North Pole Village", id: "Map terbatas yang selalu muncul di voting. Hadir 14 hari sejak 18 Desember, jadi menurut hitungan kami sampai sekitar 1 Januari.", en: "A limited map that is always in the vote. It is here for 14 days from 18 December, so by our count until around 1 January." },
      ],
    },
    {
      judul: t("Isi event Natal", "What the Christmas event has"),
      ket: t("Dari Holiday Update, 18 Desember 2026.", "From the Holiday Update on 18 December 2026."),
      baris: [
        { nama: "Candy Cane", id: "Menggantikan uang yang berserakan di map. Tiap ambilan bernilai 3 sampai 8.", en: "Replaces the cash pickups on the map. Each pickup is worth 3 to 8." },
        { nama: "Christmas Crate", id: "Dibuka dengan 150 Candy Cane.", en: "Opens for 150 Candy Canes." },
        { nama: "Emote", id: "19 emote Natal, termasuk Santa's Sleigh, Reindeer Ride, dan Snow Globe.", en: "19 Christmas emotes, including Santa's Sleigh, Reindeer Ride and Snow Globe." },
        { nama: "Skin", id: "16 skin class Natal, 6 skin Solstice, dan 5 skin Doom seperti Krampus dan Santa Doom.", en: "16 Christmas class skins, 6 Solstice skins and 5 Doom skins such as Krampus and Santa Doom." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Kapan kode like berikutnya keluar?", "Developer mengeluarkan kode baru tiap target like tercapai, dan target berikutnya per 26 Desember adalah 13.000 like. Papan kode resminya menulis batas tiap kode: 11KLIKES berakhir di 13.000 like dan 12KLIKES di 14.000 like. Kami membaca jumlah like-nya tiap jam dan mengarsipkan kode yang sudah lewat batas."],
      en: ["When does the next like code arrive?", "The developer releases a new code at every like goal, and as of 26 December the next goal is 13,000 likes. The official code board lists when each one ends: 11KLIKES at 13,000 likes and 12KLIKES at 14,000 likes. We read the like count every hour and archive codes that are past their limit."],
    },
    {
      id: ["Solstice hilang? Cek inventory class terbatas", "Developer menulis bahwa Solstice masuk ke Limited Classes, bukan ke daftar class biasa. Buka CLASSES di lobby, lalu tekan Limited Classes. Class terbatas tidak memakan slot biasa dan menjadi milikmu selamanya."],
      en: ["Solstice missing? Check your limited classes", "The developer says Solstice goes into Limited Classes instead of the regular list. Open CLASSES in the lobby, then press Limited Classes. Limited classes don't take up regular slots, and you keep them forever."],
    },
    {
      id: ["Awas tawaran Robux atau item gratis", "Developer menegaskan itu penipuan. Mereka tidak pernah mengirim DM untuk meminta kata sandi atau cookie akunmu. Blokir dan laporkan pengirimnya."],
      en: ["Beware of free Robux or item offers", "The developer says these are scams. They will never DM you asking for your password or cookie. Block and report whoever sent it."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/fHZJuBbpH",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Survive Dr. Doom"],
    en: ["Summarised from the announcements on the", "official Survive Dr. Doom Discord"],
  },
  update: [
    { waktu: "2026-12-26T02:30:00Z", kode: ["12KLIKES"], url: "https://discord.com/channels/1579728667465224235/1579749191628882000/1586209475721826486",
      id: ["12.000 like tercapai", "Kode baru memberi 3 Lucky Spin dan berlaku sampai gamenya mencapai 14.000 like."],
      en: ["12,000 likes reached", "The new code gives 3 Lucky Spins and lasts until the game reaches 14,000 likes."] },
    { waktu: "2026-12-25T06:22:00Z", kode: ["11KLIKES", "10KLIKES"],
      id: ["11.000 like tercapai", "Kode baru memberi 3 Lucky Spin. Papan kode resminya hanya mencantumkan tiga kode aktif."],
      en: ["11,000 likes reached", "The new code gives 3 Lucky Spins. The official code board lists only three active codes."] },
    { waktu: "2026-12-24T10:07:00Z", besar: true, kode: ["GOODLUCK"],
      id: ["Ultron Is Back", "Ultron kembali ke spin sampai Hari Natal berakhir, bersama Sentinel dan penyeimbangan class."],
      en: ["Ultron Is Back", "Ultron returned to the spins until Christmas Day ends, along with Sentinels and class balancing."],
      rincian: {
        id: ["Ultron: 0,1% di spin biasa dan 2% di Lucky Spin. Pemilik lama mendapat skin Full Borg gratis", "Dr Doom: Doombot diganti Sentinel, dengan serangan baru dan cooldown lebih lama", "Solstice: efek visual baru", "Webslinger: skin Weaver 2002, damage dikurangi, dan Web Trap menahan Doom lebih sebentar", "Chaos Witch: Scarlet Nova dan Chaos Grip dilemahkan, cooldown-nya lebih lama", "Visor: Optic Boost menggantikan Death Spin di level 3", "Penyembuhan: tanda plus hijau muncul saat survivor pulih", "Kode: kode update dan liburan yang lama sudah berakhir"],
        en: ["Ultron: 0.1% on a normal spin and 2% on a Lucky Spin. Existing owners get the Full Borg skin for free", "Dr Doom: Doombots became Sentinels, with new attacks and a longer cooldown", "Solstice: new visual effects", "Webslinger: a Weaver 2002 skin, less damage, and Web Trap holds Doom for less time", "Chaos Witch: Scarlet Nova and Chaos Grip were weakened and have longer cooldowns", "Visor: Optic Boost replaces Death Spin at level 3", "Healing: green plus signs show when a survivor heals", "Codes: older update and holiday codes have expired"],
      } },
    { waktu: "2026-12-22T23:55:00Z", besar: true, kode: [],
      gambar: gambar("aula", "Gambar resmi Survive Dr Doom: Dr. Doom bergaya Roblox berdiri di aula bercahaya hijau", "Official Survive Dr Doom image: a Roblox-style Dr. Doom standing in a hall lit in green"),
      id: ["Class Rework Update", "Lima class mendapat jurus baru atau rombakan, dan kesembilan map dibuat ulang."],
      en: ["Class Rework Update", "Five classes got new moves or a rework, and all nine maps were remade."],
      rincian: {
        id: ["Size Shifter: jurusnya serba baru, yaitu Ant Rush dan Giant Man", "Stormcaller: Hammer Throw dan Skybreaker baru, ditambah Storm Bolt", "Webslinger: dua ayunan beruntun dan jurus baru Web Whirl", "Shield: lemparan, tangkisan, dan charge baru, dengan health yang tidak pulih sampai pecah", "Ring Master: Ring Shield kini ditahan dan menutup semua sisi", "Dr Doom: jatuh dari langit saat perburuan dimulai, dan Scrying Eye dirombak", "Map: kesembilannya dibuat ulang", "Emote: jendela baru, tinggal ketuk atau seret ke roda", "Class terbatas: tidak ada lagi yang dobel"],
        en: ["Size Shifter: an all-new kit with Ant Rush and Giant Man", "Stormcaller: a new Hammer Throw and Skybreaker, plus Storm Bolt", "Webslinger: two swings in a row and the new Web Whirl move", "Shield: a new throw, block and charge, with health that stays damaged until it breaks", "Ring Master: Ring Shield is now held and covers every side", "Dr Doom: drops from the sky when the Hunt starts, and the Scrying Eye was reworked", "Maps: all nine were remade", "Emotes: a new window where you tap or drag them onto your wheel", "Limited classes: no more duplicates"],
      } },
    { waktu: "2026-12-18T18:59:00Z", besar: true, kode: ["UPDATE5!", "UPDATE5-15MIN", "HAPPYHOLIDAYS", "KRAMPUS", "DOOMSMAS", "LATVERIA"],
      id: ["Holiday Update (Update 5)", "Dua class baru, map North Pole Village, dan event Natal dengan Candy Cane."],
      en: ["Holiday Update (Update 5)", "Two new classes, the North Pole Village map and a Christmas event with Candy Canes."],
      rincian: {
        id: ["Solstice: class Guardian baru dengan wujud The Void", "Wildcard: class Rare pelempar kartu", "North Pole Village: map terbatas selama 14 hari", "Candy Cane: kumpulkan 150 untuk membuka Christmas Crate", "Emote: 19 emote Natal", "Skin: 16 untuk class, 6 untuk Solstice, dan 5 untuk Doom", "Dr Doom: health maksimal 3.000 dan lifesteal menurut class yang dikalahkan", "Shield: tangkisannya kini ditahan", "Class level: Solstice, Wildcard, dan Chaos Witch kini punya level"],
        en: ["Solstice: a new Guardian class with a Void form", "Wildcard: a Rare card-throwing class", "North Pole Village: a limited map for 14 days", "Candy Canes: collect 150 to open a Christmas Crate", "Emotes: 19 Christmas emotes", "Skins: 16 for classes, 6 for Solstice and 5 for Doom", "Dr Doom: 3,000 max health and lifesteal based on the class he defeats", "Shield: the block is now a hold move", "Class levels: Solstice, Wildcard and Chaos Witch now have them"],
      } },
    { waktu: "2026-12-12T18:59:00Z", besar: true, kode: [],
      gambar: gambar("chaos-witch", "Gambar event resmi Survive Dr Doom: Chaos Witch berambut merah menahan Dr. Doom dengan sihir merah", "Official Survive Dr Doom event image: the red-haired Chaos Witch holding Dr. Doom with red magic"),
      id: ["Update 4: mode spesial dan Chaos Witch", "Tiap ronde ketiga kini bisa memunculkan mode spesial. Discord-nya menulis Update 5, sedangkan event Roblox-nya Update 4."],
      en: ["Update 4: special modes and Chaos Witch", "Every third round can now bring a special mode. Discord called it Update 5, while the Roblox event says Update 4."],
      rincian: {
        id: ["Mode: 10 mode spesial yang diundi di voting map", "Chaos Witch: class Mythical baru", "Defenders Tower: map baru dengan Bumi kedua di langit", "Class level: bonus sampai LV 3", "Skin: 6 skin baru, termasuk Coven Elder dan Horned Fairy", "Peluang jadi Doom: naik tiap ronde selama belum terpilih", "Pemain baru: hitung mundur saat masuk di tengah ronde dan loading lebih cepat", "Perbaikan: joystick HP tidak lagi memicu serangan beruntun"],
        en: ["Modes: 10 special modes rolled in the map vote", "Chaos Witch: a new Mythical class", "Defenders Tower: a new map with a second Earth in the sky", "Class levels: bonuses up to LV 3", "Skins: 6 new ones, including Coven Elder and Horned Fairy", "Doom chance: goes up every round you are not picked", "New players: a countdown when joining mid-round and faster loading", "Fixes: the phone joystick no longer spams attacks"],
      } },
    { waktu: "2026-12-05T19:00:00Z", kode: [],
      id: ["Update 3", "Tanggalnya dari event resmi di Roblox. Discord-nya baru dibuka 8 Desember, jadi isinya tidak tercatat di sana."],
      en: ["Update 3", "The date comes from its official Roblox event. The Discord only opened on 8 December, so its contents are not documented there."] },
    { waktu: "2026-11-28T19:00:00Z", kode: [],
      id: ["Update 2", "Update pertama yang punya event sendiri di halaman Roblox-nya. Isinya juga tidak tercatat."],
      en: ["Update 2", "The first update with its own event on the Roblox page. Its contents are not documented either."] },
    { waktu: "2026-11-06T14:41:00Z", kode: [],
      id: ["Gamenya dibuat", "Tanggal ini dari halaman Roblox-nya."],
      en: ["The game was created", "This date comes from its Roblox page."] },
  ],
};
