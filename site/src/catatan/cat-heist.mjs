// Catatan KodeGG untuk CAT HEIST [Horror] (Roblox, SSAMPPONG GAMES). Bahan: #game-announcements, #server-announcements, #heist-chat, dan
// #general Discord resminya (23 Des 2026 sampai 1 Jan 2027, diekspor pemilik situs; kodenya di worker/src/pengumuman-manual.mjs),
// serta badge, pass, dan deskripsi resminya di Roblox (API publik, 1 Jan 2027). Halaman topiknya di cat-heist-topik.mjs, bersama
// catatan mana yang kami hitung dan mana yang dari pemain.
//
// Yang berubah ditulis versi terakhirnya: sejak update 28 Des loker tidak selalu aman, map tidak bisa di-reset, dan run teman tidak bisa
// disusul. Wiki buatan penggemar saling bertentangan, jadi tidak dipakai. Sengaja TIDAK ditulis: harga Robux, glitch, nama pemain.
// Harga toko, emote, hadiah harian, dan menu room dari screenshot kami sendiri, 1 Jan 2027. Lainnya tak diuji di dalam game.
import { topik, g, KUCING, SENJATA, EMOTE, HARGA_EMOTE, CANS, NYAWA } from "./cat-heist-topik.mjs";
const t = (id, en) => ({ id, en });
const ikon = (peta) => (nama) => peta[nama]?.src ?? null;
/** [waktu, cans ditemukan, bonus waktu, pass, total] dari layar akhir run. */
const RUN = [
  ["4:51", "83", "x1.3", "2x Cans + VIP", "353"], ["5:32", "43", "x1.3", "–", "95"], ["5:34", "74", "x1.3", "–", "135"], ["6:48", "94", "x1.3", "–", "161"], ["6:51", "170", "x1.3", "2x Cans + VIP", "624"],
  ["7:45", "185", "x1.3", "2x Cans + VIP", "671"], ["7:47", "90", "x1.3", "–", "156"], ["9:40", "138", "x1.3", "–", "218"], ["9:57", "267", "x1.3", "2x Cans + VIP", "927"], ["10:24", "92", "x1.2", "VIP", "176"],
  ["10:31", "175", "x1.2", "–", "246"], ["10:41", "165", "x1.2", "–", "234"], ["31:04", "0", "x1", "–", "30"],
];

export default {
  halaman: {
    topik: t("Walkthrough, Kucing & Griny", "Walkthrough, Cats & Griny"),
    update: t(
      "Update CAT HEIST sejak rilis: cara sembunyi yang baru 28 Desember, perbaikan bug, kode, dan rencana mode Easy dan Nightmare.",
      "CAT HEIST updates since launch: the new hiding rules of 28 December, bug fixes, codes, and the planned Easy and Nightmare modes.",
    ),
    panduan: t(
      "Cara menamatkan CAT HEIST: kontrol, nyawa, letak kunci, kemampuan kucing, senjata, badge, dan cara selamat dari Griny.",
      "How to finish CAT HEIST: controls, lives, where the keys are, cat abilities, weapons, badges and how to survive Griny.",
    ),
  },
  gambarMilik: "SSAMPPONG GAMES",
  gambarAsal: t("dari halaman Roblox dan Discord resminya, serta dari dalam gamenya", "comes from its Roblox page, its official Discord and the game itself"),
  diperbarui: "2027-01-02T05:25:00Z",
  revisi: [
    { waktu: "2027-01-01T17:41:00Z", di: ["panduan", "cats", "weapons", "cans"], id: "Semua harga di toko sekarang lengkap, termasuk 2 kucing yang sebelumnya belum tercatat, Silver dan Smiley. Jolly ternyata emote, bukan kucing. Hadiah harian gratis dan 12 emote juga ditambahkan.", en: "Every shop price is now listed, including 2 cats we were missing details for, Silver and Smiley. Jolly turned out to be an emote, not a cat. The free daily reward and all 12 emotes were added too." },
  ],
  ringkas: t(
    "CAT HEIST adalah game horor co-op di Roblox dari SSAMPPONG GAMES, yang dikerjakan satu orang. Kamu dan sampai empat kucing lain menyusup ke gudang anjing, mencuri makanan kaleng, lalu kabur dari Griny. Rilis 22 Desember 2026, dan menembus 1 juta kunjungan delapan hari kemudian. Kodenya memberi cans dan nyawa.",
    "CAT HEIST is a co-op horror game on Roblox by SSAMPPONG GAMES, a one-person studio. You and up to four other cats break into the dogs' warehouse, steal canned food and escape from Griny. It launched on 22 December 2026 and passed 1 million visits eight days later. Its codes give cans and lives.",
  ),
  mendatang: [
    {
      sampai: "2027-01-11T00:00:00Z",
      id: ["Mode Easy dan Nightmare kemungkinan besar di minggu 4 Januari", "Pada 31 Desember developer bilang keduanya kemungkinan besar keluar minggu depannya, bersama kustomisasi karakter. Itu perkiraan, bukan janji. Nightmare lebih gelap dan memberi lebih banyak cans."],
      en: ["Easy and Nightmare mode, most likely in the week of 4 January", "On 31 December the developer said both will most likely come the following week, together with character customization. That is an estimate, not a promise. Nightmare is darker and pays more cans."],
    },
    {
      sampai: "2027-04-01T00:00:00Z",
      id: ["Chapter 2 sedang direncanakan", "Belum ada tanggalnya. Semuanya dikerjakan satu orang, dan developer sendiri bilang pengerjaannya bisa agak lambat."],
      en: ["Chapter 2 is being planned", "There is no date yet. One person makes the whole game, and the developer says work may be a little slow."],
    },
  ],
  ejaan: [
    { kode: "CHRISTMASCANS", id: "berakhiran CANS. Pengumuman pertamanya salah ketik tanpa huruf S", en: "ends in CANS. The first announcement had a typo without the final S" },
    { kode: "20KCCU", id: "angka 20, lalu KCCU dengan dua huruf C", en: "the number 20, then KCCU with a double C" },
    { kode: "10KCCU", id: "angka 10, lalu KCCU dengan dua huruf C", en: "the number 10, then KCCU with a double C" },
    { kode: "THANKYOUFORPLAYING", id: "empat kata disambung tanpa spasi", en: "four words joined without spaces" },
  ],
  ditolak: t(
    "Tiap kode cuma bisa ditukar sekali per akun. Kode yang ditulis orang di chat lobby bisa saja karangan: pakai yang ada di halaman ini, yang semuanya dari developer.",
    "Each code works once per account. Codes posted in the lobby chat can be made up: use the ones on this page, which all come from the developer.",
  ),
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman yang lebih rinci, dengan gambar dari dalam game.", "More detailed pages, with pictures from the game."),
  },
  tabel: [
    {
      judul: t("Semua kucing: kemampuan dan harga", "All cats: abilities and prices"),
      ket: t("Disalin dari tab Skin di toko, 1 Januari 2027. Harga dalam cans.", "Copied from the Skin tab in the shop, 1 January 2027. Prices are in cans."),
      kolom: { id: ["Kucing", "Harga", "Kemampuan"], en: ["Cat", "Price", "Ability"] },
      data: {
        id: [["Tabby", "Gratis", "No special ability"], ["Ginger", "400", "Searches drawers faster, Finds more cans"], ["Grumpy", "600", "Runs longer before tiring"], ["Silver", "900", "Quieter footsteps"], ["Owlet", "1.000", "Spots nearby keys and cans"], ["Smiley", "1.300", "Revives teammates faster, Steadier breath while hiding"], ["Snow", "1.600", "Climbs walls faster, Crawls faster"], ["Bean", "2.500", "Escapes Griny's grip once per round"]],
        en: [["Tabby", "Free", "No special ability"], ["Ginger", "400", "Searches drawers faster, Finds more cans"], ["Grumpy", "600", "Runs longer before tiring"], ["Silver", "900", "Quieter footsteps"], ["Owlet", "1,000", "Spots nearby keys and cans"], ["Smiley", "1,300", "Revives teammates faster, Steadier breath while hiding"], ["Snow", "1,600", "Climbs walls faster, Crawls faster"], ["Bean", "2,500", "Escapes Griny's grip once per round"]],
      },
      ikon: { url: ikon(KUCING), kolom: [0] },
    },
    {
      judul: t("Semua senjata: harga, peluru, dan tembakan", "All weapons: prices, ammo and shots needed"),
      ket: t("Harga dalam cans dan magazine dari toko, 1 Januari 2027. Tiga kolom terakhir adalah jumlah tembakan untuk mengusir Griny, dari catatan satu pemain.", "Prices in cans and magazine sizes are from the shop, 1 January 2027. The last three columns show how many shots drive Griny off, from one player's notes."),
      kolom: { id: ["Senjata", "Harga", "Magazine", "Solo", "Berdua", "Bertiga"], en: ["Gun", "Price", "Magazine", "Solo", "Duo", "Trio"] },
      data: {
        id: [["Glock", "Gratis", "7", "4", "7", "14"], ["Thompson", "300", "30", "5", "5", "9"], ["Remington 870", "700", "6", "1", "1", "2"], ["AK-47", "1.200", "30", "4", "7", "8"], ["Hunting Rifle", "1.800", "5", "1", "2", "2"]],
        en: [["Glock", "Free", "7", "4", "7", "14"], ["Thompson", "300", "30", "5", "5", "9"], ["Remington 870", "700", "6", "1", "1", "2"], ["AK-47", "1,200", "30", "4", "7", "8"], ["Hunting Rifle", "1,800", "5", "1", "2", "2"]],
      },
      ikon: { url: ikon(SENJATA), kolom: [0] },
    },
    {
      judul: t("Semua emote dan harganya", "All emotes and their prices"),
      ket: t("Dari tab Emote di toko, 1 Januari 2027. Harga dalam cans.", "From the Emote tab in the shop, 1 January 2027. Prices are in cans."),
      kolom: { id: ["Emote", "Harga"], en: ["Emote", "Price"] },
      data: {
        id: Object.entries(HARGA_EMOTE).map(([x, h]) => [x, h ? h.toLocaleString("id-ID") : "Gratis"]),
        en: Object.entries(HARGA_EMOTE).map(([x, h]) => [x, h ? h.toLocaleString("en-US") : "Free"]),
      },
      ikon: { url: ikon(EMOTE), kolom: [0] },
    },
    {
      judul: t("Contoh hasil run: waktu dan cans", "Sample runs: time and cans"),
      ket: t("Dari layar akhir yang dibagikan pemain di Discord resminya. Di semua baris ini totalnya (cans + 30) x bonus waktu, lalu dikalikan pass.", "From end screens players shared on the official Discord. In all of these rows the total is (cans + 30) x time bonus, then multiplied by the passes."),
      kolom: { id: ["Waktu", "Cans ditemukan", "Bonus waktu", "Pass", "Total"], en: ["Time", "Cans found", "Time bonus", "Passes", "Total"] },
      data: RUN,
    },
  ],
  angka: [
    ...topik,
    {
      judul: t("Jawaban cepat", "Quick answers"),
      ket: t("Pertanyaan yang sering muncul di Discord resminya, ditambah soal loker sejak update 28 Desember dan hadiah hariannya.", "Common questions from the official Discord, plus lockers since the 28 December update and the daily reward."),
      baris: [
        { nama: t("Di mana kuncinya?", "Where are the keys?"), id: "Di laci, lemari arsip, dan loker, tetapi tempatnya diacak tiap run. Temukan vault dulu, karena sebelum itu laci tidak bisa dibuka.", en: "In drawers, file cabinets and lockers, but the spots are random every run. Find the vault first, because drawers stay shut until then.", kelas: "walkthrough" },
        { nama: t("Kucing mana yang harus kubeli dulu?", "Which cat should I buy first?"), id: "Ginger, 400 cans, karena menemukan lebih banyak cans di tiap run.", en: "Ginger, 400 cans, because it finds more cans in every run.", kelas: "cats" },
        { nama: t("Apakah loker masih aman?", "Are lockers still safe?"), id: "Cuma kalau Griny tidak melihatmu masuk. Kalau dia melihatnya, ada peluang 30 sampai 60% kamu ditarik keluar.", en: "Only if Griny does not see you get in. If it does, there is a 30 to 60% chance that it pulls you out.", kelas: "griny" },
        { nama: t("Bisakah Griny dibunuh?", "Can Griny be killed?"), id: "Bisa, tetapi dia kembali sesudah 1 menit. Senjata yang paling sering disarankan AK-47.", en: "Yes, but it comes back after 1 minute. The AK-47 is the gun suggested most.", kelas: "weapons" },
        { nama: t("Bagaimana cara mendapat The Pied Piper?", "How do I get The Pied Piper?"), id: "Buat lima makhluk kecil mengikutimu sekaligus selama listrik padam.", en: "Get five small creatures to follow you at once during a blackout.", kelas: "badges" },
        { nama: t("Ada hadiah harian?", "Is there a daily reward?"), id: "Ada, 100 cans dan 2 nyawa tiap hari, gratis. Ambil di SHOP, tab Robux, bagian Daily, sesudah bergabung ke grup Roblox-nya.", en: "Yes, 100 cans and 2 lives every day, for free. Claim it in the SHOP, Robux tab, under Daily, after joining the Roblox group.", kelas: "cans" },
        { nama: t("Kenapa cans-ku sedikit?", "Why do I get so few cans?"), id: "Bonus waktunya turun sesudah sekitar 10 menit, tetapi yang paling menentukan adalah jumlah laci yang kamu buka.", en: "The time bonus drops after about 10 minutes, but what counts most is how many drawers you open.", kelas: "cans" },
      ],
    },
    {
      judul: t("Kontrol di PC, HP, dan konsol", "Controls on PC, mobile and console"),
      ket: t("Dari daftar tombol di layar pemain. Tombol konsol belum bisa diubah.", "From the button list on players' screens. Console buttons cannot be changed yet."),
      baris: [
        { nama: "PC", id: "Tahan Alt untuk mengeluarkan kursor, misalnya saat mau menekan tombol di layar.", en: "Hold Alt to free your cursor, for example to press a button on the screen.",
          butir: { id: ["Sprint: Shift", "Crouch: C", "Flashlight: F", "Hint: H", "Emote: B", "Settings: M", "Radar: 2, kalau punya passnya", "Bidik: klik kanan. Tembak: klik kiri. Ambil dan buka: E"], en: ["Sprint: Shift", "Crouch: C", "Flashlight: F", "Hint: H", "Emote: B", "Settings: M", "Radar: 2, if you own the pass", "Aim: right click. Shoot: left click. Pick up and open: E"] },
          foto: [g("aula-kontrol", "Semua tombol PC ada di kanan bawah. Angka 3/12 adalah peluru: 3 di dalam, 12 cadangan.", "All PC keys are at the bottom right. The 3/12 is your ammo: 3 loaded, 12 spare.")] },
        { nama: t("HP", "Mobile"), id: "Semua lewat tombol bulat di kanan layar: emote, senter, isi ulang, bidik, tembak, lari, dan merangkak.", en: "Everything uses the round buttons on the right: emote, flashlight, reload, aim, shoot, run and crouch.",
          foto: [g("tombol-hp", "Tombol di HP. Yang menyala putih sedang aktif, di sini senter dan lari.", "The mobile buttons. White means it is on, here the flashlight and sprint.")] },
        { nama: "PlayStation", id: "Sprint: tekan stik kiri. Crouch: lingkaran. D-pad: atas untuk senter, kanan untuk hint, bawah untuk emote.", en: "Sprint: press the left stick. Crouch: circle. D-pad: up for the flashlight, right for a hint, down for emotes." },
        { nama: "Xbox", id: "Sprint: tekan stik kiri. Crouch: B. D-pad: atas untuk senter, bawah untuk emote.", en: "Sprint: press the left stick. Crouch: B. D-pad: up for the flashlight, down for emotes." },
        { nama: t("Radar di konsol", "Radar on console"), id: "Tidak ada tombolnya. Nyalakan di Settings, tab Passes, lalu radarnya bekerja sendiri.", en: "It has no button. Turn it on in Settings under Passes, and it works by itself." },
      ],
    },
    {
      judul: t("Cara kerja nyawa dan bangkit", "How lives and reviving work"),
      ket: t("Gamenya sendiri hampir tidak menjelaskan ini, jadi kami susun dari jawaban pemain dan teks di layar.", "The game hardly explains this, so we pieced it together from player answers and on-screen text."),
      baris: [
        { nama: t("Minimal 3 nyawa tiap run", "At least 3 lives every run"), id: "Kamu selalu mulai dengan 3 nyawa, walau simpananmu kosong. Nyawa dari kode, hadiah harian, atau pembelian adalah tambahan.", en: "You always start with 3 lives, even if you have none saved. Lives from codes, the daily reward or purchases come on top.", pajang: [NYAWA] },
        { nama: t("Membangkitkan teman memakai nyawamu", "Reviving a friend uses your life"), id: "Dekati temanmu yang tumbang dan tekan tombol Revive. Angka di dalam kurung adalah sisa nyawamu sendiri.", en: "Walk up to a downed friend and press the Revive button. The number in brackets is how many lives you have left.",
          foto: [g("bangkitkan", "Tulisan Revive (Lives: 1) di kucing yang tumbang, di PlayStation.", "The Revive (Lives: 1) prompt on a downed cat, on PlayStation.")] },
        { nama: t("Nyawa tidak dibagi", "Lives are not shared"), id: "Tiap pemain punya jumlahnya sendiri. Kalau nyawamu habis, cuma teman yang masih bisa membangkitkanmu yang menolong.", en: "Every player has their own. When yours are gone, only a friend who can revive you will help." },
        { nama: t("Kunci tidak hilang", "Keys are not lost"), id: "Kunci orang yang mati tetap di tempatnya dan bercahaya, jadi temanmu bisa melanjutkan.", en: "A dead player's keys stay on the spot and glow, so your friends can carry on." },
        { nama: t("Saat kejar-kejaran terakhir", "During the final chase"), id: "Seorang pemain bilang kamu terus bangkit di sini walau nyawamu habis. Belum jelas apakah itu disengaja, jadi bisa saja berubah.", en: "One player says you keep coming back here even without lives. It is not clear if that is intended, so it may change." },
        { nama: t("Tidak ada reset", "No reset"), id: "Sejak 28 Desember kamu tidak bisa me-reset karakter di Chapter 1. Saran lama untuk reset saat tersangkut sudah tidak berlaku.", en: "Since 28 December you cannot reset your character in Chapter 1. Old advice to reset when stuck no longer works." },
      ],
    },
    {
      judul: t("Kesalahan yang paling sering", "The most common mistakes"),
      ket: t("Dari cerita pemain yang gagal dan jawaban pemain berpengalaman.", "From players who failed a run, and the answers of experienced ones."),
      baris: [
        { nama: t("Merangkak sepanjang run", "Crouching the whole run"), id: "Pemain berpengalaman malah menyebut ini kesalahan. Lari selama Griny jauh, dan merangkak cuma saat dia dekat.", en: "Experienced players call this a mistake. Sprint while Griny is far away, and only crouch when it is close." },
        { nama: t("Menembak tanpa alasan", "Shooting for no reason"), id: "Tembakan terdengar paling jauh dan pelurumu sedikit. Simpan untuk saat kamu harus mengusir Griny.", en: "Gunshots carry the furthest and you have little ammo. Save it for when you must drive Griny off." },
        { nama: t("Sembunyi saat sedang dilihat", "Hiding while it is watching"), id: "Dulu itu aman, sekarang tidak lagi. Hilang dulu dari pandangannya.", en: "That used to be safe, but not any more. Get out of its sight first.", kelas: "griny" },
        { nama: t("Membuka laci sebelum vault", "Opening drawers before the vault"), id: "Laci belum bisa digeledah di tahap itu. Cari pintu vault dulu.", en: "They cannot be searched at that point. Look for the vault door first." },
        { nama: t("Berdiri di jalur Griny yang kabur", "Standing in Griny's way as it flees"), id: "Kamu tidak dibunuh lagi, tetapi terpental, dan itu bisa memisahkanmu dari tim.", en: "It no longer grabs you, but you get knocked aside, and that can split you from your team." },
        { nama: t("Percaya kode di chat lobby", "Trusting codes in the lobby chat"), id: "Ada yang menyebar kode karangan di sana. Kode asli diumumkan developer di Discord dan kami catat di halaman kodenya.", en: "Some are made up. Real codes come from the developer on Discord, and we list them on the codes page." },
      ],
    },
    {
      judul: t("Bug yang masih dilaporkan", "Bugs players still report"),
      ket: t("Per 1 Januari 2027. Laporkan lewat tiket di Discord resminya.", "As of 1 January 2027. You can report them with a ticket on the official Discord."),
      baris: [
        { nama: t("Tidak bisa maju saat dikejar", "Stuck during the chase"), id: "Tombol maju kadang berhenti bekerja. Update 28 Desember menangani beberapa penyebabnya, tetapi seorang pemain masih melaporkannya tanggal 31.", en: "The forward key sometimes stops working. The 28 December update addressed some causes, but one player still reported it on the 31st." },
        { nama: t("Kunci di tempat aneh", "Keys in odd places"), id: "Coba dulu memanjat ke sisi lain. Yang terlihat di dalam tangga biasanya masih bisa diambil.", en: "Try climbing to the other side first. The one that shows inside the stairs can usually be reached.", kelas: "walkthrough" },
        { nama: t("Koneksi putus", "Lost connection"), id: "Anggota party bisa masuk lagi ke run yang sama. Seorang pemain solo kehilangan run-nya saat terputus.", en: "Party members can rejoin the same run. One solo player lost the run after a disconnect." },
      ],
    },
  ],
  lain: [
    {
      id: ["Yang direncanakan, tanpa tanggal pasti", "Mode Easy dan Nightmare akan punya jumlah nyawa dan kekuatan monster yang berbeda, dengan hadiah lebih besar di tingkat yang sulit. Papan peringkat untuk cans dan speedrun menyusul bersama Nightmare. Aksesori nantinya cuma kosmetik."],
      en: ["Planned, with no fixed date", "Easy and Nightmare will have different numbers of lives and monster strength, with bigger rewards on the harder one. Leaderboards for cans and speedruns will come along with Nightmare. Accessories will be cosmetic only."],
    },
  ],
  panduan: {
    ket: t("Video yang kami pakai untuk memeriksa urutan objective, jumlah kunci, dan cara mendapat badge.", "The videos we used to check the order of objectives, the number of keys and how to get the badges."),
    daftar: [
      { nama: "ALL BADGES in CAT HEIST [Horror] Roblox", oleh: "codeshunterx4", waktu: "2027-01", url: "https://www.youtube.com/watch?v=AY9iGFTf8a4", id: "video yang memperlihatkan 12 badge satu per satu", en: "a video that shows 12 of the badges one by one", kelas: ["badges"] },
      { nama: "Roblox CAT HEIST [Horror] Full Walkthrough", oleh: "codeshunterx4", waktu: "2026-12", url: "https://www.youtube.com/watch?v=DSQekZLbCzc", id: "satu run dari awal sampai layar akhir", en: "one run from the start to the end screen", kelas: ["walkthrough", "weapons"] },
      { nama: "ROBLOX - CAT HEIST - [Full Walkthrough]", oleh: "TheKacperosEN", waktu: "2026-12", url: "https://www.youtube.com/watch?v=tsIrdGyHIfw", id: "walkthrough lain dengan map yang berbeda", en: "another walkthrough on a different map", kelas: ["walkthrough"] },
      { nama: "We Played As CATS In A Roblox Horror Game", oleh: "Mitty", waktu: "2026-12", url: "https://www.youtube.com/watch?v=HAZr5cjg7x4", id: "run berempat dengan 5 kunci", en: "a four-player run with 5 keys", kelas: ["walkthrough"] },
    ],
  },
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/tWU4tDmAqf",
    id: ["Dirangkum dari pengumuman di", "Discord resmi SSAMPPONG GAMES"],
    en: ["Summarised from the announcements on the", "official SSAMPPONG GAMES Discord"],
  },
  // Entri 31 dan 26 Des dari tulisan developer di #heist-chat dan #general, bukan dari channel pengumuman.
  update: [
    { waktu: "2027-01-01T19:42:00Z", besar: true, kode: ["20KCCU"], url: "https://discord.com/channels/1584964518705111112/1584981745382588566/1588643479779680399",
      id: ["20K pemain sekaligus", "Kode baru 20KCCU untuk merayakannya, berlaku sampai 9 Januari (UTC). Hadiahnya tidak disebut. Developer sedang merencanakan update berikutnya dari ratusan saran pemain."],
      en: ["20K players at once", "A new code, 20KCCU, marks the milestone and is valid until 9 January (UTC). Its reward is not named. The developer is planning the next update from hundreds of player suggestions."] },
    { waktu: "2026-12-31T05:02:00Z", kode: [],
      id: ["Cuplikan mode Nightmare", "Di obrolan Discord, developer menulis bahwa Easy dan Nightmare kemungkinan besar keluar minggu depannya. Belum ada tanggal pasti."],
      en: ["First look at Nightmare mode", "In the Discord chat, the developer wrote that Easy and Nightmare will most likely come out the following week. There is no fixed date."],
      rincian: {
        id: ["Nightmare: lebih banyak cans, dan gambarnya jauh lebih gelap. Developer bilang masih terlalu sulit dan akan dipermudah", "Kustomisasi karakter: direncanakan bersama kedua mode itu", "Papan peringkat: cans, speedrun, dan donasi, bersama Nightmare. Ini ditulis sehari sebelumnya"],
        en: ["Nightmare: more cans, and the preview is much darker. The developer says it is still too hard and will be toned down", "Character customization: planned together with both modes", "Leaderboards: cans, speedruns and donations, together with Nightmare. This was written a day earlier"],
      } },
    { waktu: "2026-12-30T20:45:00Z", besar: true, kode: ["10KCCU", "1MVISITS"], url: "https://discord.com/channels/1584964518705111112/1584981745382588566/1587934701706940477",
      id: ["10K pemain sekaligus & 1 juta kunjungan", "Dua kode baru, bersama-sama 500 cans dan 6 nyawa, berlaku sampai 7 Januari (UTC). Kedua kode Natal berakhir 31 Desember (UTC)."],
      en: ["10K players at once & 1 million visits", "Two new codes, together worth 500 cans and 6 lives, valid until 7 January (UTC). Both Christmas codes ended on 31 December (UTC)."] },
    { waktu: "2026-12-28T09:37:00Z", besar: true, kode: [], url: "https://discord.com/channels/1584964518705111112/1584981745382588566/1587041720951111762",
      id: ["Loker tidak lagi selalu aman", "Update terbesar sejak rilis. Griny sekarang bisa menarikmu keluar dari tempat sembunyi, dan banyak bug saat kejar-kejaran dibereskan."],
      en: ["Lockers are no longer always safe", "The biggest update since launch. Griny can now pull you out of hiding spots, and many chase bugs were fixed."],
      rincian: {
        id: ["Bersembunyi: peluang 30 sampai 60% ditarik keluar dan mati kalau Griny melihatmu masuk", "Menahan napas: muncul 60 sampai 100%, makin sering kalau kamu masuk dengan makin terlihat", "Griny yang kabur: menabrakmu sampai terpental, tidak lagi mencengkeram", "Griny: melompat turun dari tempat tinggi dan akhirnya pergi dari pemain yang tidak terjangkau", "Kejar-kejaran: reruntuhan di belakangmu sedikit lebih lambat, tetapi tumpukan besar sekarang membunuhmu", "Kejar-kejaran: beberapa penyebab pemain tidak bisa bergerak ditangani", "Bean: tidak lagi terlempar ke luar map saat lolos dari Griny", "Teman: tidak bisa lagi menyusul ke run yang sudah jalan, tetapi anggota party bisa masuk lagi", "Settings: bisa dibuka saat cutscene, dan kursor keluar dengan Alt", "Reset karakter: dimatikan di Chapter 1"],
        en: ["Hiding: a 30 to 60% chance of being pulled out and killed if Griny sees you get in", "Breath-holding: triggers 60 to 100% of the time, more often the more visibly you get in", "Fleeing Griny: knocks you aside instead of grabbing you", "Griny: jumps down from ledges, and walks away from players it cannot reach", "Chase: the debris behind you is slightly slower, but large piles now kill you", "Chase: several possible causes of players being unable to move were addressed", "Bean: no longer thrown outside the map when it escapes Griny", "Friends: can no longer join a run in progress, but party members can reconnect", "Settings: can be opened during cutscenes, and Alt frees the cursor", "Character reset: switched off in Chapter 1"],
      } },
    { waktu: "2026-12-28T04:39:00Z", kode: [], url: "https://discord.com/channels/1584964518705111112/1584981745382588566/1586966859394322432",
      id: ["SSAMPPONG GAMES mencapai 10K anggota", "Developer berterima kasih dan mengumumkan update perbaikan untuk hari yang sama."],
      en: ["SSAMPPONG GAMES reaches 10K members", "The developer thanked everyone and announced a bug fix update for later the same day."] },
    { waktu: "2026-12-27T06:31:00Z", kode: ["CHRISTMASCANS"], url: "https://discord.com/channels/1584964518705111112/1584981745382588566/1586632658245648416",
      id: ["Kode Natal dibetulkan", "Kode yang benar CHRISTMASCANS. Pengumuman pertamanya kurang satu huruf S di ujung."],
      en: ["Christmas code corrected", "The right code is CHRISTMASCANS. The first announcement was missing the final S."] },
    { waktu: "2026-12-26T05:05:00Z", kode: [],
      id: ["Griny lebih mudah dikalahkan", "Developer menulis di Discord bahwa kesulitan membunuh Griny baru diturunkan, tetapi sengaja tidak dibuat terlalu mudah. Angkanya tidak disebut."],
      en: ["Griny is easier to beat", "The developer wrote on Discord that killing Griny had just been made easier, but on purpose not too easy. No numbers were given."] },
    { waktu: "2026-12-25T19:53:00Z", besar: true, kode: [], url: "https://discord.com/channels/1584964518705111112/1584981745382588566/1586109616700526643",
      id: ["Perbaikan untuk HP, dan kunci yang bercahaya", "Laci dan tombol di HP sekarang bereaksi dengan benar, dan kunci dari pemain yang mati gampang ditemukan."],
      en: ["Mobile fixes and glowing keys", "Drawers and buttons on mobile now respond correctly, and keys from dead players are easy to find."],
      rincian: {
        id: ["Kunci yang jatuh: sekarang punya cahaya penunjuk", "Griny: kabur lagi sesudah ditembak berkali-kali", "HP: laci yang disorot tidak lagi membuka laci lain, dan interaksinya lebih tepat", "HP: tombol lari kembali normal sesudah memanjat atau bersembunyi di loker", "HP: daftar pemain untuk hadiah bisa digulir"],
        en: ["Dropped keys: now have a guiding light", "Griny: flees again after being shot repeatedly", "Mobile: a highlighted drawer no longer opens a different one, and interactions are more accurate", "Mobile: the sprint toggle resets after climbing or hiding in lockers", "Mobile: the player list for gifts can be scrolled"],
      } },
    { waktu: "2026-12-25T03:00:00Z", kode: ["CHRISTMASCANS", "XMASLIVE"], url: "https://discord.com/channels/1584964518705111112/1584981745382588566/1585854705001697283",
      id: ["Dua kode Natal", "Hadiah Natal dari developer, ditukar lewat Settings. Keduanya sudah berakhir 31 Desember (UTC)."],
      en: ["Two Christmas codes", "A Christmas gift from the developer, redeemed in Settings. Both ended on 31 December (UTC)."] },
    { waktu: "2026-12-24T17:52:00Z", kode: [], url: "https://discord.com/channels/1584964518705111112/1584981745382588566/1585716710399549544",
      id: ["Bisa memberi hadiah", "Pass dan item yang dibeli dengan Robux sekarang bisa dihadiahkan ke pemain lain."],
      en: ["Gifting arrives", "Game passes and items bought with Robux can now be given to other players."] },
    { waktu: "2026-12-24T08:56:00Z", kode: [], url: "https://discord.com/channels/1584964518705111112/1584981745382588566/1585581849923690630",
      id: ["Rencana ke depan", "Developer mengumumkan mode Easy dan Nightmare serta Chapter 2. Semuanya masih rencana, tanpa tanggal."],
      en: ["What comes next", "The developer announced Easy and Nightmare modes and Chapter 2. All of it is planned, with no dates."] },
    { waktu: "2026-12-23T03:00:00Z", kode: [], url: "https://discord.com/channels/1584964518705111112/1584981745382588566/1585129916804890674",
      id: ["CAT HEIST diumumkan di Discord", "Gamenya rilis 22 Desember, sesudah dikerjakan satu orang sejak 5 November."],
      en: ["CAT HEIST goes up on Discord", "The game launched on 22 December, after one person had worked on it since 5 November."] },
  ],
};
