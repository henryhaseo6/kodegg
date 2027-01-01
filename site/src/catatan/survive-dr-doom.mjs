// Catatan KodeGG untuk Survive Dr Doom (Roblox, grup Highlands St 41864646). Bahan: #announcements, #updates, #codes, dan
// #common-questions Discord resminya (8 sampai 30 Des 2026: ekspor pemilik situs 25 Des 2026, lalu pengumuman yang dibaca bot; kodenya di
// worker/src/pengumuman-manual.mjs), serta deskripsi dan event resminya di Roblox (API publik, 26 Des 2026).
//
// Peluang spin, pity, dan level Solstice dibaca dari screenshot layar CLASSES yang dipasang developer di #common-questions 20 Des;
// update 24 Des menulis "Cleaner spin odds" tanpa angka, jadi tanggalnya ditulis di halaman. Bonus class level dari update 12 Des;
// Solstice di screenshot itu punya bonus sendiri.
// Update 12 Des berjudul "UPDATE 5" di Discord, tapi event Roblox-nya "Update 4" dan kode UPDATE5! baru keluar 18 Des: ditulis Update 4.
// Kartu Roblox di pengumuman Update 6 masih memuat deskripsi Update 5, jadi kode di kartu itu sudah mati (24 Des; 2.5KLIKES lewat batas like-nya).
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
      "Update Survive Dr Doom terbaru: Update 6.5 dengan tujuh jurus baru Doom, lalu Update 6 dengan God of Stories, Allfather, mode Incursion, dan map Asgard.",
      "The latest Survive Dr Doom updates: Update 6.5 with seven new Doom moves, then Update 6 with God of Stories, Allfather, the Incursion mode and the Asgard map.",
    ),
    panduan: t(
      "Peluang spin dan pity Survive Dr Doom, jurus tiap class, bonus level, mode spesial, map, dan cara menghadapi Doom.",
      "Survive Dr Doom spin odds and pity, moves of each class, level bonuses, special modes, maps and how to handle Doom.",
    ),
  },
  gambarMilik: "Highlands St",
  gambarAsal: t("dari halaman dan event resminya di Roblox", "comes from its official Roblox page and events"),
  diperbarui: "2027-01-01T06:24:00Z",
  revisi: [
    { waktu: "2026-12-29T23:22:00Z", di: ["panduan"], id: "Dibetulkan: sejak Update 6.5, stun, cengkeraman, dan ragdoll tidak lagi menghentikan jurus Doom. Ditambah: tujuh jurus baru Doom, perubahan God of Stories dan Gamma Titan, serta harga slot class.", en: "Corrected: since Update 6.5, stuns, grabs and ragdolls no longer stop Doom's moves. Added: seven new Doom moves, the God of Stories and Gamma Titan changes, and class slot prices." },
  ],
  ringkas: t(
    "Survive Dr Doom adalah game bertahan hidup di Roblox dari Highlands St. Tiap ronde satu pemain menjadi Dr. Doom, dan yang lain harus bertahan sampai waktunya habis dengan class pahlawan dari spin. Gamenya dibuat 6 November 2026 dan sudah dikunjungi lebih dari 3,1 juta kali. Kodenya memberi Lucky Spin.",
    "Survive Dr Doom is a Roblox survival game by Highlands St. Each round one player becomes Dr. Doom and everyone else has to last until the timer runs out, using hero classes from spins. It was created on 6 November 2026 and has passed 3.1 million visits. Its codes give Lucky Spins.",
  ),
  mendatang: [
    {
      sampai: "2027-01-02T19:00:00Z",
      id: ["God of Stories dan Allfather sampai 3 Januari, 02.00 WIB", "Setelah itu kedua class terbatas ini tidak lagi keluar dari spin, dan Mischief Crate serta Thunder Crate ikut hilang. Yang sudah kamu punya tetap milikmu. Kode ODINBROTHERS dan UPDATE6-15MIN berakhir di jam yang sama."],
      en: ["God of Stories and Allfather until 2 January, 19:00 UTC", "After that these two limited classes leave the spins, and the Mischief Crate and Thunder Crate go too. Anything you already have is yours to keep. The codes ODINBROTHERS and UPDATE6-15MIN end at the same time."],
    },
    {
      sampai: "2027-01-02T19:00:00Z",
      id: ["Mad Titan, mulai 3 Januari 02.00 WIB", "Event berikutnya sudah terjadwal di halaman Roblox resminya dengan nama ini. Isinya belum diumumkan."],
      en: ["Mad Titan, from 2 January 19:00 UTC", "The next event is already scheduled on the official Roblox page under this name. Its contents have not been announced."],
    },
  ],
  ejaan: [
    { kode: "ODINBROTHERS", id: "ODIN dan BROTHERS disambung tanpa spasi", en: "ODIN and BROTHERS joined with no space" },
    { kode: "UPDATE6-15MIN", id: "UPDATE6, tanda hubung, lalu 15MIN, tanpa spasi", en: "UPDATE6, a hyphen, then 15MIN, with no spaces" },
    { kode: "20KLIKES", id: "angka 20, huruf K, lalu LIKES tanpa spasi", en: "the number 20, the letter K, then LIKES with no space" },
    { kode: "19KLIKES", id: "angka 19, huruf K, lalu LIKES tanpa spasi", en: "the number 19, the letter K, then LIKES with no space" },
  ],
  ditolak: t(
    "Kode like di game ini cepat mati: tiap kode berakhir begitu like-nya bertambah 2.000 dari angka di namanya. Sejak Update 6 kamu harus player level 5 dulu untuk menukar kode. UPDATE6-15MIN juga meminta kamu bertahan 15 menit di satu server, dan sebagian kode mengharuskan kamu bergabung dengan grup Roblox-nya.",
    "Like codes in this game die quickly: each one ends once the game gains 2,000 likes past the number in its name. Since Update 6 you must be player level 5 to redeem codes. UPDATE6-15MIN also asks you to stay 15 minutes in one server, and some codes need you to be in the Roblox group.",
  ),
  tabel: [
    {
      judul: t("Peluang spin biasa", "Normal spin odds"),
      ket: t("Dari layar CLASSES yang dibagikan developer 21 Desember 2026. Dua class terbatasnya dari catatan Update 6, 27 Desember. Peluangnya bisa berubah sesudah update. Sejak Update 6.5 gamenya menampilkan peluang pastinya.", "From the CLASSES screen the developer shared on 20 December 2026. The two limited classes are from the Update 6 notes of 26 December. Odds can change after an update. Since Update 6.5 the game shows the exact odds."),
      kolom: { id: ["Rarity", "Peluang"], en: ["Rarity", "Chance"] },
      data: {
        id: [["Common", "45%"], ["Uncommon", "35%"], ["Rare", "14%"], ["Epic", "4%"], ["Legendary", "1,3%"], ["Mythical", "0,5%"], ["Cosmic", "0,1%"], ["God of Stories", "0,1%, terbatas"], ["Allfather", "0,1%, terbatas"]],
        en: [["Common", "45%"], ["Uncommon", "35%"], ["Rare", "14%"], ["Epic", "4%"], ["Legendary", "1.3%"], ["Mythical", "0.5%"], ["Cosmic", "0.1%"], ["God of Stories", "0.1%, limited"], ["Allfather", "0.1%, limited"]],
      },
    },
    {
      judul: t("Jurus tiap class", "What each class does"),
      ket: t("Hanya class yang dijelaskan di catatan update resmi, 13 sampai 30 Desember 2026.", "Only the classes explained in the official update notes, 12 to 29 December 2026."),
      kolom: { id: ["Class", "Jurus"], en: ["Class", "Moves"] },
      data: {
        id: [
          ["God of Stories", "Terbatas. Plot Twist, Unwrite, Full Stop, World Tree. Di level 3: Timeline Crash. Sejak Update 6.5 tidak ada second life lagi, Unwrite memulihkan paling banyak 60, World Tree menyelamatkan tim tapi bukan dirinya, dan serangannya tidak lagi menembus dinding"],
          ["Allfather", "Terbatas. Storm Cleave, Lightning Rush, Godbolt, Thunder Rift. Di level 3: Storm King"],
          ["Arch Sorcerer", "Mandala Discs, dan Sling Ring yang membuat Doom jatuh lewat trapdoor. Di level 3: Infinite Selves dan Portal Storm"],
          ["Overmind", "Legion Strike di tombol X, tanpa pukulan klik kiri lagi. Drone bertahan dua kali lebih lama sejak Update 6"],
          ["Gamma Titan", "Rampage: damage 25% lebih besar dan max health 30% lebih banyak, sejak Update 6.5"],
          ["Solstice", "Terbatas, sudah keluar dari spin sejak Update 6. Sun Fists, Comet, Sun Lance, Supernova. Isi meter dengan damage, lalu tekan Z sekali per ronde untuk The Void"],
          ["Chaos Witch", "Mythical. M1 Hex Bolts, tahan Q untuk Chaos Grip, tahan R untuk Scarlet Nova"],
          ["Wildcard", "Rare. Q Grand Finale, R Vanishing Act, F Full Deck"],
          ["Size Shifter", "Ant Rush: mengecil, menerjang, lalu uppercut. Giant Man: membesar, menginjak, lalu menendang Doom melintasi map"],
          ["Stormcaller", "Hammer Throw, Skybreaker, dan Storm Bolt"],
          ["Webslinger", "Dua ayunan beruntun, Web Trap, dan Web Whirl yang memutar lalu melempar Doom"],
          ["Shield", "Tahan untuk menangkis dari semua sisi. Shield Charge melempar Doom jauh"],
          ["Ring Master", "Tahan Ring Shield untuk menangkis dari semua sisi sampai pecah"],
        ],
        en: [
          ["God of Stories", "Limited. Plot Twist, Unwrite, Full Stop, World Tree. At level 3: Timeline Crash. Since Update 6.5 there is no second life, Unwrite heals up to 60, World Tree saves the team but not him, and he can no longer hit through walls"],
          ["Allfather", "Limited. Storm Cleave, Lightning Rush, Godbolt, Thunder Rift. At level 3: Storm King"],
          ["Arch Sorcerer", "Mandala Discs, and a Sling Ring that drops Doom through a trapdoor. At level 3: Infinite Selves and Portal Storm"],
          ["Overmind", "Legion Strike on X, with no more left click punch. Drones last twice as long since Update 6"],
          ["Gamma Titan", "Rampage: 25% more damage and 30% more max health, since Update 6.5"],
          ["Solstice", "Limited, left the spins with Update 6. Sun Fists, Comet, Sun Lance, Supernova. Fill the meter with damage, then press Z once a round for The Void"],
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
      ket: t("Dari layar CLASSES 21 Desember, update 24, 27, dan 30 Desember, serta deskripsi resmi gamenya.", "From the CLASSES screen on 20 December, the 24, 26 and 29 December updates and the official game description."),
      baris: [
        { nama: "Lucky Spin", id: "Selalu memberi Epic atau lebih tinggi, dengan peluang Mythical 10x.", en: "Always gives Epic or better, with 10x Mythical luck." },
        { nama: t("Pity Mythic", "Mythic pity"), id: "Hitungannya sampai 400.", en: "The counter goes up to 400." },
        { nama: t("Pity Cosmic", "Cosmic pity"), id: "Hitungannya sampai 600.", en: "The counter goes up to 600." },
        { nama: t("God of Stories dan Allfather", "God of Stories and Allfather"), id: "0,1% di spin biasa dan 2% di Lucky Spin, sampai event God of Stories berakhir.", en: "0.1% on a normal spin and 2% on a Lucky Spin, until the God of Stories event ends." },
        { nama: t("Class terbatas", "Limited classes"), id: "Tidak bisa dobel: class terbatas yang sudah kamu punya tidak akan keluar lagi.", en: "No duplicates: you can't roll a limited class you already own." },
        { nama: t("Spin gratis", "Free spins"), id: "1 spin tiap 10 menit, ditambah 1 spin kalau kamu memberi like dan bergabung dengan grupnya.", en: "1 spin every 10 minutes, plus 1 spin for liking the game and joining the group." },
        { nama: t("Slot class", "Class slots"), id: "Slot 7 sampai 10 kini masing-masing $30.000, sejak Update 6.5. Sebelumnya sampai $50.000.", en: "Slots 7 to 10 are now $30,000 each, since Update 6.5. They were up to $50,000." },
      ],
    },
    {
      judul: t("Bonus class level", "Class level bonuses"),
      ket: t("Main satu ronde dengan sebuah class untuk menaikkan levelnya. Dari update 13 Desember 2026 dan sesudahnya.", "Play rounds as a class to level it up. From the 12 December 2026 update and later ones."),
      baris: [
        { nama: "LV 1", id: "+5% Damage.", en: "+5% Damage." },
        { nama: "LV 2", id: "-10% Cooldown.", en: "-10% Cooldowns." },
        { nama: "LV 3", id: "Jurus baru untuk class itu.", en: "A new move for that class." },
        { nama: "Solstice", id: "Punya bonusnya sendiri: Burning Lance, Nova yang memperlambat Doom, lalu jurus Second Sun.", en: "Has its own bonuses: Burning Lance, a Nova that slows Doom, then the Second Sun move." },
        { nama: "God of Stories", id: "Jurus level 3: Timeline Crash.", en: "Level 3 move: Timeline Crash." },
        { nama: "Allfather", id: "Jurus level 3: Storm King.", en: "Level 3 move: Storm King." },
        { nama: "Arch Sorcerer", id: "Jurus level 3: Infinite Selves dan Portal Storm.", en: "Level 3 moves: Infinite Selves and Portal Storm." },
        { nama: "Wildcard", id: "Jurus level 3: Wild Ride.", en: "Level 3 move: Wild Ride." },
        { nama: "Chaos Witch", id: "Jurus level 3: The Hex.", en: "Level 3 move: The Hex." },
        { nama: "Visor", id: "Jurus level 3: Optic Boost, pengganti Death Spin.", en: "Level 3 move: Optic Boost, which replaced Death Spin." },
      ],
    },
    {
      judul: t("Menghadapi Dr. Doom", "Facing Dr. Doom"),
      ket: t("Kekuatannya menurut catatan update resmi sampai 30 Desember 2026.", "His abilities according to the official update notes up to 29 December 2026."),
      baris: [
        { nama: "Health", id: "Maksimal 3.000, dan disesuaikan otomatis supaya peluang menang kedua pihak mendekati 50/50.", en: "3,000 at most, and auto-balanced to aim for a 50/50 win rate." },
        { nama: "Lifesteal", id: "Makin kuat class yang ia kalahkan, makin banyak health yang ia dapat. Sejak Update 6 jumlahnya tinggal setengah.", en: "The stronger the class he defeats, the more he heals. Since Update 6 he heals half as much." },
        { nama: t("Pukulan ketiga", "Third punch"), id: "Tidak lagi menghentikan jurus yang sedang kamu pakai, sejak Update 6.", en: "No longer knocks you out of a move, since Update 6." },
        { nama: t("Waktu ronde", "Round time"), id: "Kill tidak lagi menambah waktu, sejak Update 6.", en: "Kills no longer add extra time, since Update 6." },
        { nama: "Scrying Eye", id: "Mata hidup yang ia lempar. Mata ini menampakkan survivor di balik tembok dan mengejar dengan sinar.", en: "A living eye he throws. It reveals survivors through walls and chases them with a beam." },
        { nama: "Sentinel", id: "Pengganti Doombot. Lebih mudah dihindari, tapi pukulannya lebih sakit dan bisa mencengkeram.", en: "They replaced the Doombots. Easier to dodge, but they hit harder and can grab." },
        { nama: "Stun", id: "Sejak Update 6.5 jurusnya tidak bisa dibatalkan lagi. Stun, cengkeraman, dan ragdoll tidak menghentikannya di tengah jurus, tapi kamu masih bisa melukainya.", en: "Since Update 6.5 his moves can't be cancelled. Stuns, grabs and ragdolls won't stop him mid-move, but you can still damage him." },
        { nama: "Gravity Well", id: "Damage-nya 60 sejak Update 6.5, sebelumnya 50.", en: "Its damage is 60 since Update 6.5, up from 50." },
        { nama: t("Ancang-ancang", "Wind-ups"), id: "Sebagian jurusnya kini punya jeda lebih lama sebelum mengenai, jadi perhatikan gerakannya.", en: "Some of his moves now take longer to wind up, so watch for them." },
        { nama: t("Peti", "Chests"), id: "Buka peti untuk perlengkapan dan lemparan: frag, stun, dan smoke. Sejak Update 6.5 tiap peti yang kamu buka memulihkan 15% health, dan tidak ada lagi yang kosong.", en: "Open chests for gear and throwables: frag, stun and smoke. Since Update 6.5 each one you open heals 15% of your health, and none are empty." },
        { nama: t("Giliran jadi Doom", "Your turn as Doom"), id: "Peluangmu naik tiap ronde selama belum terpilih, dan persentase di layar adalah peluang aslinya. Tidak mau jadi Doom? Nyalakan setting Survivor Only.", en: "Your chance goes up every round you are not picked, and the % on screen is the real one. Don't want to be Doom? Turn on the Survivor Only setting." },
      ],
    },
    {
      judul: t("Tujuh jurus baru Doom", "Doom's seven new moves"),
      ket: t("Dari catatan Update 6.5, 30 Desember 2026.", "From the Update 6.5 notes of 29 December 2026."),
      baris: [
        { nama: "Range Stomp", id: "Gelombang kejut yang menghancurkan dinding. Lompat untuk menghindarinya.", en: "A shockwave that breaks walls. Jump to dodge it." },
        { nama: "Black Hole", id: "Menarik semua orang ke dalam, lalu meledak.", en: "Drags everyone in, then blows up." },
        { nama: "Dark Shadows", id: "Mencengkeram semua orang di dekatnya, lalu melempar mereka.", en: "Grabs everyone nearby and hurls them." },
        { nama: "Doom's Verdict", id: "Menarikmu ke satu pukulan yang sangat besar.", en: "Pulls you into one enormous punch." },
        { nama: "Doom's Judgment", id: "Sinar yang menembus dan merobek dinding.", en: "A beam that tears through walls." },
        { nama: "Doom's Bulwark", id: "Dinding sihir yang meledak saat pecah.", en: "A magic wall that explodes when it breaks." },
        { nama: "Insolence", id: "Kalau kamu memukulnya dari depan, ia menghentikanmu dengan dua jari.", en: "Hit him from the front and he stops you with two fingers." },
      ],
    },
    {
      judul: t("Mode spesial tiap ronde ketiga", "Special modes every third round"),
      ket: t("Dari update 13 dan 27 Desember 2026. Untuk sebagian besar mode, developer hanya menyebut namanya.", "From the 12 and 26 December 2026 updates. For most modes the developer only gives the name."),
      baris: [
        { nama: t("Kapan muncul", "When they appear"), id: "Tiap ronde ketiga, satu mode diundi ke salah satu map di voting.", en: "Every third round, one mode is rolled onto a map in the vote." },
        { nama: t("Dengan nama Doom", "Named after Doom"), id: "Doom Free For All dan Super Doom.", en: "Doom Free For All and Super Doom." },
        { nama: t("Mode lainnya", "The other modes"), id: "Free For All, Speed Rush, Moon Gravity, Double Damage, Vampire, Second Wind, Hero Shuffle, dan Ability Rush.", en: "Free For All, Speed Rush, Moon Gravity, Double Damage, Vampire, Second Wind, Hero Shuffle and Ability Rush." },
        { nama: "Incursion", id: "Mode baru dari Update 6, tanpa Doom. Dua tim bertarung sementara Earth kedua jatuh ke map. Kapan mode ini muncul tidak dijelaskan.", en: "New in Update 6, with no Doom. Two teams fight while a second Earth falls on the map. When it appears was not explained." },
      ],
    },
    {
      judul: t("Sepuluh map yang ada", "The ten maps"),
      ket: t("Sembilan map lamanya dibuat ulang 23 Desember 2026, dengan lebih banyak benda yang bisa dihancurkan. Asgard menyusul 27 Desember.", "The nine older maps were remade on 22 December 2026, with more things to break. Asgard followed on 26 December."),
      baris: [
        { nama: t("Map tetap", "Permanent maps"), id: "Castle Doom, Pioneer Tower, Fallen Battleground, Defenders Compound, Defenders Tower, Gifted Academy, Doomgrad, dan Golden City.", en: "Castle Doom, Pioneer Tower, Fallen Battleground, Defenders Compound, Defenders Tower, Gifted Academy, Doomgrad and Golden City." },
        { nama: "Asgard", id: "Map baru dari Update 6.", en: "The new map from Update 6." },
        { nama: "North Pole Village", id: "Map terbatas. Sejak Update 6 tidak lagi muncul di setiap voting. Hadir 14 hari sejak Update 5, jadi menurut hitungan kami sampai sekitar awal Januari.", en: "A limited map. Since Update 6 it is no longer in every map vote. It is here for 14 days from Update 5, so by our count until around the start of January." },
      ],
    },
    {
      judul: t("Skin crate Update 6", "Update 6 skin crates"),
      ket: t("Dari catatan update 27 Desember 2026. Tiap crate hanya ada 5.000 dan hilang begitu habis. Keduanya hanya bisa didapat sampai 3 Januari, 02.00 WIB.", "From the 26 December 2026 update notes. There are only 5,000 of each crate, and sold out means gone. Both are only available until 2 January, 19:00 UTC."),
      baris: [
        { nama: "Mischief Crate", id: "15 skin, yang tertinggi Midnight King.", en: "15 skins, with Midnight King as the top one." },
        { nama: "Thunder Crate", id: "15 skin, sebagian dengan jurus baru. Yang tertinggi God Slayer.", en: "15 skins, some with new moves. The top one is God Slayer." },
      ],
    },
    {
      judul: t("Isi event Natal", "What the Christmas event has"),
      ket: t("Dari Holiday Update, 19 Desember 2026.", "From the Holiday Update on 18 December 2026."),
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
      id: ["Kapan kode like berikutnya keluar?", "Developer mengeluarkan kode baru tiap target like tercapai, dan target berikutnya sesudah 20KLIKES adalah 21.000 like. Papan kode resminya menulis batas tiap kode: 19KLIKES berakhir di 21.000 like dan 20KLIKES di 22.000 like. Kami membaca jumlah like-nya tiap jam dan mengarsipkan kode yang sudah lewat batas."],
      en: ["When does the next like code arrive?", "The developer releases a new code at every like goal, and the next goal after 20KLIKES is 21,000 likes. The official code board lists when each one ends: 19KLIKES at 21,000 likes and 20KLIKES at 22,000 likes. We read the like count every hour and archive codes that are past their limit."],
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
    { waktu: "2026-12-26T20:52:00Z", kode: ["13KLIKES"], url: "https://discord.com/channels/1579728667465224235/1579749191628882000/1586486769203937462",
      id: ["13.000 like tercapai", "Kode baru memberi 3 Lucky Spin dan berlaku sampai gamenya mencapai 15.000 like."],
      en: ["13,000 likes reached", "The new code gives 3 Lucky Spins and lasts until the game reaches 15,000 likes."] },
    { waktu: "2026-12-26T19:00:50Z", besar: true, kode: ["ODINBROTHERS", "UPDATE6-15MIN", "YUKON100"], url: "https://discord.com/channels/1579728667465224235/1579749134636810310/1586458789551411293",
      id: ["Update 6: God of Stories", "Dua class terbatas baru, mode Incursion tanpa Doom, map Asgard, dan rework untuk Arch Sorcerer serta Overmind."],
      en: ["Update 6: God of Stories", "Two new limited classes, the Incursion mode without a Doom, the Asgard map, and reworks for Arch Sorcerer and Overmind."],
      rincian: {
        id: ["God of Stories dan Allfather: 0,1% di spin biasa dan 2% di Lucky Spin, sampai event God of Stories berakhir", "Skin crate: Mischief Crate dan Thunder Crate, masing-masing 15 skin dan hanya 5.000 yang tersedia", "Incursion: dua tim bertarung sementara Earth kedua jatuh ke map", "Arch Sorcerer: Mandala Discs dan Sling Ring, lalu Infinite Selves dan Portal Storm di level 3", "Overmind: Legion Strike di tombol X, dan drone bertahan dua kali lebih lama", "Dr Doom: pukulan ketiganya tidak lagi menghentikan jurusmu, kill tidak menambah waktu, dan kill memulihkan setengah dari sebelumnya", "Emote: Walk of Fate di Premium Bundle, dan Call the Thunder di Standard Bundle", "Survivor Only: setting baru supaya kamu tidak pernah terpilih jadi Doom", "Kode: sekarang butuh player level 5", "North Pole Village: tidak lagi muncul di setiap voting map"],
        en: ["God of Stories and Allfather: 0.1% on a normal spin and 2% on a Lucky Spin, until the God of Stories event ends", "Skin crates: Mischief Crate and Thunder Crate, 15 skins each and only 5,000 of each available", "Incursion: two teams fight while a second Earth falls on the map", "Arch Sorcerer: Mandala Discs and Sling Ring, then Infinite Selves and Portal Storm at level 3", "Overmind: Legion Strike on X, and drones last twice as long", "Dr Doom: his third punch no longer knocks you out of a move, kills give no extra time, and kills heal him half as much", "Emotes: Walk of Fate in the Premium Bundle and Call the Thunder in the Standard Bundle", "Survivor Only: a new setting so you are never picked as Doom", "Codes: now need player level 5", "North Pole Village: no longer in every map vote"],
      } },
    { waktu: "2026-12-26T02:30:00Z", kode: ["12KLIKES"], url: "https://discord.com/channels/1579728667465224235/1579749191628882000/1586209475721826486",
      id: ["12.000 like tercapai", "Kode baru memberi 3 Lucky Spin dan berlaku sampai gamenya mencapai 14.000 like."],
      en: ["12,000 likes reached", "The new code gives 3 Lucky Spins and lasts until the game reaches 14,000 likes."] },
    { waktu: "2026-12-25T06:22:00Z", kode: ["11KLIKES", "10KLIKES"],
      id: ["11.000 like tercapai", "Kode baru memberi 3 Lucky Spin. Papan kode resminya saat itu hanya mencantumkan tiga kode aktif."],
      en: ["11,000 likes reached", "The new code gives 3 Lucky Spins. The official code board listed only three active codes at the time."] },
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
