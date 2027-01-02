// Catatan KodeGG untuk Build an AI (Roblox, grup dog go brrrrr). Bahan: #announcements Discord resminya (4 sampai 21 Des
// 2026) dan #faq, diekspor pemilik situs 21 Des 2026 (kodenya di worker/src/pengumuman-manual.mjs); deskripsi dan event
// resminya di Roblox (API publik, 21 Des 2026; event Santa's Workshop dan jumlah kunjungan 25 Des 2026); #announcements 24 dan 26 Des 2026; "Rocket Update Guide" buatan pemain yang ditautkan di #faq; dan jawaban
// yang berulang di #community-help. Yang dua terakhir selalu disebut dari pemain, tanpa nama selain penulis panduannya.
//
// Panduan roket itu menulis total 930,4B. Bahan baku dari supplier (202,7B) dihitung dua kali: angka yang sama muncul lagi
// di rincian tiap section. Di sini totalnya 727,7B. Batas level Risk-nya perkiraan penulisnya, dan disebut begitu.
// Sengaja TIDAK ditulis: harga Robux, Cash Pack, dan obrolan pribadi pemain. Tak ada yang diuji di dalam game.
//
// 26 Des 2026 (malam UTC): halaman per topik (build-an-ai-{santa,awal,gurun,latih,roket,luncur,station}.mjs) dari screenshot dan klip pemain di
// #community-help, ekspor pemilik situs (28 Des 2026: 9.962 pesan lagi, 27-28 Des). Bug Fix Update = #announcements, 29 Des 2026 03.13 UTC. New Year Update = #announcements, 31 Des 2026 01.16 UTC, dan jam selesainya dari event resminya di Roblox. #community-help 28 sampai 31 Des 2026 (diekspor pemilik situs, 31 Des 2026) dan angka publik Roblox 31 Des 2026. Mekanismenya sama dengan halaman per class Grimwilds, dengan `kelas.topik`.
import { g, t } from "./build-an-ai-gambar.mjs";
import { awal } from "./build-an-ai-awal.mjs";
import { gurun } from "./build-an-ai-gurun.mjs";
import { latih } from "./build-an-ai-latih.mjs";
import { luncur } from "./build-an-ai-luncur.mjs";
import { roket } from "./build-an-ai-roket.mjs";
import { santa } from "./build-an-ai-santa.mjs";
import { station } from "./build-an-ai-station.mjs";

const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian, soal: "kelas",
  kelas: { slug, nama, gambar: `/assets/catatan/build-an-ai/kartu-${slug}.webp`, ...kelas, utama: { src: `/assets/catatan/build-an-ai/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Space Data Center, Rocket Program & Grade A", "Space Data Center, Rocket Program & Grade A"),
    update: t(
      "Semua update Build an AI sejak Desember 2026: Big Warehouse, Desert Site, Rocket Program, Space Data Center, dan New Year Update, lengkap dengan kodenya.",
      "Every Build an AI update since December 2026: the Big Warehouse, Desert Site, Rocket Program, Space Data Center and New Year Update, with codes.",
    ),
    panduan: t(
      "Dari PC pertama sampai Desert Hall, cara mendapat grade A, membuat roket, dan membangun Space Data Center.",
      "From your first PC to the Desert Hall, how to get an A grade, build the rocket and set up your Space Data Center.",
    ),
  },
  diperbarui: "2026-12-31T08:51:00Z",
  // Penjelasan di "Riwayat perubahan" (lib/log-panduan.mjs); waktu = diperbarui editannya.
  revisi: [
    { waktu: "2026-12-31T08:51:00Z", di: ["panduan"], id: "Ditambah: bagian New Year Update, dengan isi fireworks stand, jam midnight show, dan cara mendapat 2027 plaque. Angka Astronaut juga dilengkapi.", en: "Added: a New Year Update section with the fireworks stand, the midnight show times and how to get the 2027 plaque. The Astronaut numbers are in too." },
    { waktu: "2026-12-31T08:51:00Z", di: ["space-station"], id: "Ditambah: harga dan upah Astronaut, dan pendapatan station penuh. Dibetulkan: station penuh butuh 6 truss, bukan 7, dan grade A di Gen 10 dan 11 sudah terlihat di layar pemain.", en: "Added: Astronaut prices and wages, and what a full station earns. Corrected: a full station takes 6 trusses, not 7, and players' screens now show an A on Gen 10 and 11." },
    { waktu: "2026-12-31T08:51:00Z", di: ["training"], id: "Ditambah: angka grade A dan demand cap untuk Gen 10 dan 11, cara menghitung lama training, dan cara menemukan gangguan lebih cepat.", en: "Added: A grade numbers and demand caps for Gen 10 and 11, how to work out training time, and how to find the fault faster." },
    { waktu: "2026-12-31T08:51:00Z", di: ["launch"], id: "Dibetulkan: angka booster bisa mencapai 100, dan mengabaikan contract klien tidak kena denda. Ditambah: hasil bersih penerbangan yang penuh pallet klien.", en: "Corrected: the booster number can reach 100, and ignoring a client contract costs no fee. Added: what a flight full of client pallets leaves you." },
    { waktu: "2026-12-31T08:51:00Z", di: ["rocket"], id: "Ditambah: harga dan waktu tiap tahap launch range, upah engineer, dan resep aman dari seorang pemain.", en: "Added: the price and time of every launch range stage, engineer wages and one player's safe recipe." },
    { waktu: "2026-12-31T08:51:00Z", di: ["santas-workshop"], id: "Ditambah: isi Sleigh Hall, kegunaan The Nice List, server dari bell keempat, dan Corbel E8 Midnight Gold, yang dijual sampai 2 Januari.", en: "Added: a look inside the Sleigh Hall, what The Nice List is for, the fourth bell's server, and the Corbel E8 Midnight Gold, on sale until 2 January." },
    { waktu: "2026-12-31T08:51:00Z", di: ["desert-hall"], id: "Ditambah: jumlah dan upah Astronaut, lama kerja Technician per rack, dan urutan memesan pekerjaan listrik.", en: "Added: the number and wages of Astronauts, how long a Technician takes per rack, and when to order the electrical jobs." },
    { waktu: "2026-12-31T02:22:00Z", di: ["space-station"], id: "Dibetulkan: sejak New Year Update, Astronaut bisa memasang rack, kabel, dan menyalakan server di station, dan developer bilang Gen 10 dan 11 bisa mendapat grade A.", en: "Corrected: since the New Year Update, Astronauts can rack, cable and start servers on the station, and the developers say Gen 10 and 11 can get an A." },
    { waktu: "2026-12-31T02:22:00Z", di: ["training"], id: "Ditambah: menurut New Year Update, 2x Cash dan 2x Compute sekarang tetap dihitung saat kamu pergi, dan Gen 10 dan 11 bisa mendapat grade A.", en: "Added: according to the New Year Update, 2x Cash and 2x Compute now count while you are away, and Gen 10 and 11 can get an A." },
    { waktu: "2026-12-31T02:22:00Z", di: ["panduan", "desert-hall"], id: "Ditambah: Astronaut, kru baru untuk space station-mu.", en: "Added: Astronauts, a new kind of crew for your space station." },
    { waktu: "2026-12-29T05:22:00Z", di: ["launch"], id: "Dibetulkan: sejak Bug Fix Update, perbaikan launch pad dan landing pad bisa dipesan di papan Rocket Program, dan daftar engineer tidak lagi menulis \"nil\".", en: "Corrected: since the Bug Fix Update you can order launch pad and landing pad repairs on the Rocket Program board, and the engineers' list no longer says \"nil\"." },
    { waktu: "2026-12-29T05:22:00Z", di: ["desert-hall"], id: "Ditambah: Bug Fix Update memperbaiki technician, cabler, dan pelamar baru yang freeze.", en: "Added: the Bug Fix Update fixed technicians, cablers and new applicants freezing." },
    { waktu: "2026-12-29T05:22:00Z", di: ["space-station"], id: "Dibetulkan: menurut developer, crew capsule sekarang menahanmu di dalam sampai tiba, juga di server yang ramai.", en: "Corrected: the developers say the crew capsule now keeps you on board until you arrive, even on busy servers." },
    { waktu: "2026-12-28T05:54:00Z", di: ["launch"], id: "Ditambah: cara memperbaiki launch pad yang rusak, dan cara mendapat angka booster 99.", en: "Added: how to repair a broken launch pad, and how to get the booster number to 99." },
    { waktu: "2026-12-28T05:54:00Z", di: ["space-station"], id: "Ditambah: hasil Galaxy Brain (Gen 11) dan tanda di station penuh yang tidak perlu dikhawatirkan. Ditambah juga: pendapatan station penuh.", en: "Added: the Galaxy Brain (Gen 11) result and the signs on a full station you can ignore. Also added: what a full station earns." },
    { waktu: "2026-12-28T05:54:00Z", di: ["santas-workshop"], id: "Dibetulkan: papan acaranya sekarang menulis LAST PUSH mulai 5 Januari, bukan EXTRA ELVES. Ditambah: Corbel E8 Gingerbread.", en: "Corrected: the event board now lists LAST PUSH from 5 January instead of EXTRA ELVES. Added: the Corbel E8 Gingerbread." },
    { waktu: "2026-12-28T05:54:00Z", di: ["rocket"], id: "Ditambah: racikan roket yang sering dibagikan pemain, yang membuat Glider memuat 8 pallet, dan arti Proven 50 %.", en: "Added: the rocket build many players share, which lets the Glider carry 8 pallets, and what Proven 50 % means." },
  ],
  ringkas: t(
    "Build an AI adalah tycoon di Roblox tentang merakit komputer di garasi, melatih AI, lalu membesarkannya sampai jadi data center. Gamenya dibuat 14 November 2026 dan sudah dikunjungi 63 juta kali. Kodenya memberi GPU Crate, boost Cash atau training, dan patung avatarmu sendiri.",
    "Build an AI is a Roblox tycoon where you put together a computer in your garage, train an AI, then grow it into a data center. The game was created on 14 November 2026 and has passed 63 million visits. Its codes give GPU Crates, Cash or training boosts, and a statue of your own avatar.",
  ),
  mendatang: [
    {
      sampai: "2027-01-04T08:00:00Z",
      id: ["Barang New Year sampai 4 Januari", "Beli kembang api dengan Cash di fireworks stand di luar tempatmu. Hadiah gratis: selesaikan AI model pertamamu dan main pada 31 Desember atau 1 Januari untuk mendapat fireworks dan 2027 plaque."],
      en: ["New Year items until 4 January", "Buy fireworks with Cash at the fireworks stand outside your place. Free gift: finish your first AI model and play on 31 December or 1 January to get fireworks and a 2027 plaque."],
    },
    {
      sampai: "2027-01-02T00:00:00Z",
      id: ["Santa's shop sampai 1 Januari", "Santa berhenti di bundaran baru di jalan selama 5 menit dari tiap 10 menit, dengan part eksklusif bernomor. Sejak 26 Desember dia juga berhenti di gurun. Sejak 30 Desember dia menjual server Corbel E8 Midnight Gold."],
      en: ["Santa's shop until 1 January", "Santa stops at the new roundabout on the street for 5 minutes out of every 10, with exclusive numbered parts. Since 26 December he stops in the desert too. Since 30 December he sells the Corbel E8 Midnight Gold server."],
    },
    {
      sampai: "2027-01-04T23:59:00Z",
      id: ["Christmas Pack sampai 4 Januari", "Lampu dan server bertema Natal untuk semua gedungmu."],
      en: ["Christmas Pack until 4 January", "Festive lights and a festive server for every building you own."],
    },
    {
      sampai: "2027-01-08T00:00:00Z",
      id: ["Santa's Workshop sampai 7 Januari", "Data center terpisah di North Pole, terbuka sesudah AI model pertamamu selesai. Papan acaranya menulis LAST PUSH mulai 5 Januari, dan bell masih bisa dibunyikan 7 hari sesudah tutup."],
      en: ["Santa's Workshop until 7 January", "A separate data center at the North Pole that opens once you finish your first AI model. The event board lists LAST PUSH from 5 January, and bells can still be rung for 7 days after it closes."],
    },
  ],
  ejaan: [
    { kode: "80KCCU", id: "KCCU dengan dua huruf C. 20KCCU dan 40KCCU adalah kode lain", en: "KCCU has a double C. 20KCCU and 40KCCU are separate codes" },
    { kode: "OVERCLOCK", id: "satu kata, tanpa spasi", en: "one word, no space" },
  ],
  ditolak: t(
    "Kotak kodenya ada di Settings (tombol M), tab GAME. Di console, geser ke bawah dengan stik kanan. Tidak satu pun kodenya diumumkan dengan batas waktu, jadi periksa dulu ejaannya. Kode boost tidak menambah waktu lagi kalau boost-mu sudah mencapai 3 jam.",
    "The code box is in Settings (the M key), under the GAME tab. On console, scroll down with the right stick. None of the codes were announced with an end date, so check the spelling first. Boost codes add no more time once your boost has reached 3 hours.",
  ),
  kreditGambar: t(
    "Screenshot di halaman ini diambil pemain dan dibagikan di Discord resmi Build an AI. Gambar gamenya milik dog go brrrrr. Ketuk gambar untuk ukuran penuh.",
    "The screenshots on this page were taken by players and shared on the official Build an AI Discord. The game art belongs to dog go brrrrr. Tap a picture to see it at full size.",
  ),
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman bergambar untuk tiap tahap game, dari PC pertama di garage sampai data center di orbit, ditambah event Natal.", "Illustrated pages for every stage of the game, from the first PC in the garage to your data center in orbit, plus the Christmas event."),
  },
  angka: [
    halaman("santas-workshop", "Santa's Workshop", santa, {
      judul: t("Panduan Santa's Workshop Build an AI", "Build an AI Santa's Workshop Guide"),
      topik: t("Lost Letters, Elf & Bell", "Lost Letters, Elves & Bells"),
      kartu: t("Jawaban lost letters, urutan upgrade, dan hadiah bell.", "Lost letter answers, upgrade order and bell prizes."),
      ringkas: t("Jawaban 29 lost letters, urutan upgrade mesin, tiap elf, syarat empat bell, dan isi Santa's shop.", "Answers to 29 lost letters, the machine upgrade order, every elf, what the four bells need, and Santa's shop."),
      utama: { posisi: 85, ...t("Kereta Santa di Sleigh Hall", "Santa's sleigh in the Sleigh Hall") },
      fakta: [
        [t("Terbuka", "Open"), t("Sampai 8 Januari 2027, 07.00 WIB", "Until 8 January 2027, 00:00 UTC")],
        [t("Syarat", "Needs"), t("AI model pertamamu selesai", "Your first finished AI model")],
        [t("Hall", "Halls"), t("Mailroom, List Room, Sorting Floor, Sleigh Hall", "Mailroom, List Room, Sorting Floor, Sleigh Hall")],
        [t("Bell", "Bells"), t("32K, 8M, 290M, dan 2.2B gift", "32K, 8M, 290M and 2.2B gifts")],
      ],
    }),
    halaman("early-game", "Early Game", awal, {
      judul: t("Panduan Awal Game Build an AI", "Build an AI Early Game Guide"),
      topik: t("PC Pertama, City Loft & Server", "First PC, City Loft & Servers"),
      kartu: t("PC pertama, loft yang kepanasan, dan rack pertama.", "First PC, an overheating loft and your first racks."),
      ringkas: t("Merakit PC pertama, mendinginkan City loft, belanjaan server Corbel N4, kabel network, dan Row B.", "Building the first PC, cooling the City loft, the Corbel N4 parts list, network wiring and Row B."),
      utama: { posisi: 40, ...t("PC pertama di garage, dari gambar official gamenya", "The first PC in the garage, from the game's official art") },
      fakta: [
        [t("Garage", "Garage"), t("3,600 W, sampai 7,800 W", "3,600 W, up to 7,800 W")],
        [t("City loft", "City loft"), t("$25,000, 14,400 W", "$25,000, 14,400 W")],
        [t("Small Warehouse", "Small Warehouse"), t("$750,000, 72,000 W, 8 rack", "$750,000, 72,000 W, 8 racks")],
        [t("Server pertama", "First server"), t("Corbel N4, dirakit dengan tangan", "Corbel N4, built by hand")],
      ],
    }),
    halaman("desert-hall", "Desert Hall & Crew", gurun, {
      judul: t("Panduan Desert Hall & Crew Build an AI", "Build an AI Desert Hall & Crew Guide"),
      topik: t("Fiber, Technician & Pod", "Fiber, Technicians & Pods"),
      kartu: t("Big Warehouse, Desert Hall, fiber, dan kru.", "Big Warehouse, Desert Hall, fiber and crew."),
      ringkas: t("Biaya tiap pod, membangun Desert Hall, memasang fiber, harga Corbel A8 dan E8, dan memakai Technician.", "What each pod costs, building the Desert Hall, laying fiber, Corbel A8 and E8 prices, and using Technicians."),
      utama: { posisi: 40, ...t("Lorong server, dari gambar official gamenya", "A server aisle, from the game's official art") },
      fakta: [
        [t("Big Warehouse", "Big Warehouse"), t("$120M atau $200M, 60 bay", "$120M or $200M, 60 bays")],
        [t("Lahan gurun", "Desert land"), t("$10B, sesudah Gen 7", "$10B, after Gen 7")],
        [t("Bangunan", "Building"), t("$22B bahan, sekitar $3.44B upah", "$22B materials, about $3.44B wages")],
        [t("Ukuran", "Size"), t("120 bay di 6 pod", "120 bays in 6 pods")],
      ],
    }),
    halaman("training", "Training & Income", latih, {
      judul: t("Panduan Training & Income Build an AI", "Build an AI Training & Income Guide"),
      topik: t("Grade A, Demand Full & Contract", "Grade A, Demand Full & Contracts"),
      kartu: t("Grade A, demand full, contract, dan co-op.", "Grade A, demand full, contracts and co-op."),
      ringkas: t("Cara mendapat grade A, arti \"demand full\", pendapatan tiap tahap, contract, offline, dan main bareng teman.", "How to get an A grade, what \"demand full\" means, income at each stage, contracts, offline and co-op."),
      utama: { posisi: 45, ...t("Hasil training dengan grade S, dari gambar official gamenya", "A training result with an S grade, from the game's official art") },
      fakta: [
        [t("AI model", "AI models"), t("11, dari Chatterbox sampai Galaxy Brain", "11, from Chatterbox to Galaxy Brain")],
        [t("Grade A", "Grade A"), t("Ditentukan di 2 menit terakhir", "Decided in the last 2 minutes")],
        [t("Offline", "Offline"), t("5%, paling lama 8 jam", "5%, for 8 hours at most")],
        [t("Contract", "Contracts"), t("2 sekaligus", "2 at a time")],
      ],
    }),
    halaman("rocket", "Rocket Program", roket, {
      judul: t("Panduan Rocket Program Build an AI", "Build an AI Rocket Program Guide"),
      topik: t("Desain, Supplier & Risk", "Designs, Suppliers & Risk"),
      kartu: t("Pilih desain, rekrut engineer, dan turunkan Risk.", "Pick designs, hire engineers and lower Risk."),
      ringkas: t("Semua desain roket Build an AI, engineer, supplier, flight computer, dan cara menurunkan Risk, dengan gambar.", "Every Build an AI rocket design, engineers, suppliers, flight computers and how to lower Risk, with pictures."),
      utama: { posisi: 50, ...t("Roket di launch pad", "The rocket on the launch pad") },
      fakta: [
        [t("Syarat", "Needs"), t("Hivemind (Gen 8) dan Desert Hall", "Hivemind (Gen 8) and the Desert Hall")],
        [t("Section", "Sections"), t("6, masing-masing dengan 3 desain", "6, each with 3 designs")],
        [t("Engineer", "Engineers"), t("Paling banyak 12", "12 at most")],
        [t("Biaya", "Cost"), t("Sekitar $728B dari lahan sampai roket pertama, menurut seorang pemain", "About $728B from land to first rocket, according to one player")],
      ],
    }),
    halaman("launch", "Launch & Landing", luncur, {
      judul: t("Panduan Launch & Landing Build an AI", "Build an AI Launch & Landing Guide"),
      topik: t("Memuat Cargo & Landing Pad", "Load Cargo & Landing Pad"),
      kartu: t("Muat cargo, luncurkan, dan daratkan booster.", "Load cargo, launch and land the booster."),
      ringkas: t("Cara memuat cargo, membaca papan LAUNCH, membangun dan memperbaiki landing pad, dan refurbish booster.", "How to load cargo, read the LAUNCH panel, build and repair the landing pad, and refurbish the booster."),
      utama: { posisi: 60, ...t("Booster yang sudah mendarat", "A booster that has landed") },
      fakta: [
        [t("Muatan", "Capacity"), t("8 pallet dengan desain standar, 5 dengan Glider", "8 pallets with the standard designs, 5 with the Glider")],
        [t("Propellant", "Propellant"), t("$10B sekali terbang dengan desain standar", "$10B a launch with the standard designs")],
        [t("Mendarat", "Landing"), t("Mulai dari 60 dari 100, lalu naik lewat latihan dan desain", "Starts at 60 in 100, then rises with practice and designs")],
        [t("Lama terbang", "Flight time"), t("Kurang dari 2 menit", "Under 2 minutes")],
      ],
    }),
    halaman("space-station", "Space Data Center", station, {
      judul: t("Panduan Space Data Center Build an AI", "Build an AI Space Data Center Guide"),
      topik: t("Core Kit, Astronaut & Starmind", "Core Kit, Astronauts & Starmind"),
      kartu: t("Kirim core kit, pasang Corbel Z8, dan latih Starmind.", "Send the core kit, rack Corbel Z8 and train Starmind."),
      ringkas: t("Isi core kit, cara naik ke station, kebutuhan tiap can, harga part, Corbel Z8, Astronaut, dan melatih Starmind.", "What the core kit holds, how to reach the station, what each can needs, part prices, Corbel Z8, Astronauts and Starmind."),
      utama: { posisi: 0, ...t("Solar wing dan radiator di orbit", "Solar wings and radiators in orbit") },
      fakta: [
        [t("Core kit", "Core kit"), t("$81B, 8 pallet, satu penerbangan", "$81B, 8 pallets, one flight")],
        [t("Satu can", "One can"), t("3 server module, 3 solar wing, 2 radiator, 32 server", "3 server modules, 3 solar wings, 2 radiators, 32 servers")],
        [t("Ukuran penuh", "Full size"), t("6 can dan 192 server", "6 cans and 192 servers")],
        [t("AI model", "AI model"), t("Starmind (Gen 10) dan Galaxy Brain (Gen 11)", "Starmind (Gen 10) and Galaxy Brain (Gen 11)")],
      ],
    }),
    {
      judul: t("Dari garasi sampai luar angkasa", "From the garage to space"),
      ket: t("Urutan besarnya, dari deskripsi gamenya, catatan update developer, dan screenshot pemain.", "The big steps, from the game description, the developer's update notes and player screenshots."),
      baris: [
        { nama: "Garage", kelas: "early-game", id: "Rakit komputer pertamamu dengan tangan, lalu latih AI untuk mulai menghasilkan Cash.", en: "Put your first computer together by hand, then train your AI to start earning Cash." },
        { nama: "City loft", kelas: "early-game", id: "$25,000. Panas adalah masalah utamanya: buka pintu balkon dan hadapkan kipas ke luar.", en: "$25,000. Heat is the main problem: open the balcony door and point the fans outside." },
        { nama: "Small Warehouse", kelas: "early-game", id: "$750,000. Server rack pertama. Row B perlu listrik 144 kW dari Brightwire.", en: "$750,000. Your first server racks. Row B needs the 144 kW service from Brightwire." },
        { nama: "Big Warehouse", kelas: "desert-hall", id: "$120M atau $200M, tergantung save-mu. 60 bay untuk server berpendingin cairan. Hanya yang pertama harus dirakit dengan tangan.", en: "$120M or $200M, depending on your save. 60 bays for liquid-cooled servers. Only the first one has to be built by hand." },
        { nama: "Desert Hall", kelas: "desert-hall", id: "Latih Frontier (Gen 7) dulu, lalu beli lahannya seharga $10B. Dibangun dalam 7 fase, juga saat kamu offline, dan muat 120 bay.", en: "Train Frontier (Gen 7) first, then buy the land for $10B. It is built in 7 phases, even while you are offline, and holds 120 bays." },
        { nama: "Launch range", kelas: "rocket", id: "Latih Hivemind (Gen 8) dan buka Desert Hall, lalu beli lahan di belakangnya.", en: "Train Hivemind (Gen 8) and open your Desert Hall, then buy the land behind it." },
        { nama: "Space station", kelas: "space-station", id: "Kirim core kit dengan roketmu. Station-mu berdiri kira-kira satu menit sesudah cargo dilepas.", en: "Send the core kit up on your rocket. Your station stands about a minute after the cargo is released." },
      ],
    },
    {
      judul: t("Cara mendapat grade A saat melatih AI", "How to get an A grade when training your AI"),
      ket: t("Dari jawaban pemain di Discord resminya dan layar Terminal di screenshot mereka.", "From players' answers on the official Discord and the Terminal screens in their screenshots."),
      baris: [
        { nama: t("Hadir di akhir", "Be there at the end"), kelas: "training", id: "Masuk ke game sekitar 5 menit sebelum training selesai. Kalau kamu offline, hasilnya B.", en: "Be in the game about 5 minutes before training ends. If you are offline, you get a B." },
        { nama: t("Bereskan gangguannya", "Fix the fault"), kelas: "training", id: "Di 2 menit terakhir satu breaker turun, satu kabel lepas, atau satu node mati. Terminal menyebut tempatnya.", en: "In the last 2 minutes a breaker trips, a cable slips out or a node goes off. The Terminal names the place." },
        { nama: t("Batas waktunya", "Time limit"), id: "Kalau beres dalam 30 detik, nilainya A. Kalau tidak, biasanya B.", en: "Fix it within 30 seconds for an A. Otherwise it is usually a B." },
        { nama: t("Kenapa penting", "Why it matters"), id: "Grade A menaikkan pendapatanmu sekitar 10%, dan tidak bisa diulang sampai Gen berikutnya.", en: "An A raises your income by about 10%, and you cannot redo it until the next gen." },
      ],
    },
    {
      judul: t("Langkah Rocket Program", "Rocket Program steps"),
      ket: t("Dari catatan update 19 dan 26 Desember 2026, dilengkapi panduan dan screenshot pemain di Discord resminya.", "From the 19 and 26 December 2026 update notes, filled in with player guides and screenshots from the official Discord."),
      baris: [
        { nama: t("1. Bangun launch range", "1. Build the launch range"), id: "Arlo menggambar rancangannya, Bedrock Builders yang membangun.", en: "Arlo draws the plans and Bedrock Builders build it." },
        { nama: t("2. Rekrut Rhea Calder", "2. Hire Rhea Calder"), id: "Chief engineer ini ada di lantai 3 Desert Hall, di ujung koridor sebelah lift. Engineer lain direkrut lewat tab CREW.", en: "The chief engineer is on floor 3 of the Desert Hall, at the end of the corridor by the lift. Other engineers are hired on the CREW tab." },
        { nama: t("3. Pilih supplier", "3. Pick suppliers"), id: "Temui wakilnya di research lounge untuk Carbon, Superalloy, Titanium, dan Wiring.", en: "Meet their reps in the research lounge for Carbon, Superalloy, Titanium and Wiring." },
        { nama: t("4. Pesan 6 section", "4. Order the 6 sections"), kelas: "rocket", id: "Avionics ring, booster engine bay, landing legs, booster tanks, upper stage, dan payload bay, lewat papan program Rhea. Tiap section punya 3 desain.", en: "Avionics ring, booster engine bay, landing legs, booster tanks, upper stage and payload bay, from Rhea's program board. Each one has 3 designs." },
        { nama: t("5. Pasang flight computer", "5. Fit the flight computers"), id: "Rakit 3 server node dengan tangan, lalu tekan E di avionics ring untuk memasangnya.", en: "Build 3 server nodes by hand, then press E at the avionics ring to fit them." },
        { nama: t("6. Periksa dan uji", "6. Inspect and test"), id: "Inspeksi tiap section, uji mesinnya, lalu full static fire di pad.", en: "Inspect every section, test fire the engines, then do a full static fire at the pad." },
        { nama: t("7. Pesan landing pad", "7. Order the landing pad"), id: "Dari Arlo di lantai 1 Desert Hall. Tanpa ini booster-mu tidak kembali.", en: "From Arlo on floor 1 of the Desert Hall. Without it your booster does not come back." },
        { nama: t("8. Muat cargo", "8. Load the cargo"), kelas: "launch", id: "Bawa roketnya kembali ke assembly building, karena cargo tidak bisa dimuat di pad. Tekan Load di tab Flights.", en: "Bring the rocket back to the assembly building, because cargo cannot be loaded on the pad. Press Load on the Flights tab." },
        { nama: t("9. Luncurkan", "9. Launch"), id: "Gulung lagi ke pad, lalu luncurkan dari launch control.", en: "Roll it out to the pad again, then launch from launch control." },
      ],
    },
    {
      judul: t("Data center di luar angkasa", "Your data center in space"),
      ket: t("Dari catatan update 26 dan 31 Desember 2026, dilengkapi screenshot pemain.", "From the 26 and 31 December 2026 update notes, filled in with player screenshots."),
      baris: [
        { nama: "Station", kelas: "space-station", id: "Dimulai dari core kit, yang harus kamu kirim sendiri. Tiap penerbangan sesudahnya membuat station-mu makin besar.", en: "It starts with the core kit, which you have to send up yourself. Every flight after that makes your station bigger." },
        { nama: "Crew capsule", id: "Muncul sesudah core kit sampai di orbit. Naik kapsul ini dari launch range untuk pergi ke station dan berjalan di dalamnya.", en: "It appears once the core kit is in orbit. Ride it up from your launch range to visit the station and walk around inside." },
        { nama: "Solar wing", id: "Buka dengan tangan. Di orbit semua dayamu berasal dari matahari.", en: "Open them by hand. In orbit all your power comes from the sun." },
        { nama: "Radiator", id: "Buka dengan tangan juga. Panas hanya bisa keluar lewat radiator.", en: "Open these by hand too. Heat only leaves through radiators." },
        { nama: "Corbel Z8", id: "Server baru yang hanya jalan di luar angkasa. Kirim dengan roket, pasang di rack, lalu colokkan.", en: "A new server that only runs in space. Fly them up, rack them and plug them in." },
        { nama: "Astronaut", kelas: "space-station", id: "Memasang server di station untukmu. Paling banyak 2 orang, dan mereka hanya bekerja selama kamu ada di station.", en: "Fits the servers on the station for you. 2 at most, and they only work while you are on the station." },
        { nama: "Starmind (Gen 10)", kelas: "space-station", id: "AI model yang hanya bisa dilatih di orbit. Sesudahnya ada Galaxy Brain (Gen 11), yang membayar 2 kali lipat.", en: "An AI model that only trains in orbit. After it comes Galaxy Brain (Gen 11), which pays 2 times as much." },
        { nama: t("Kalau penerbangannya gagal", "If a flight is lost"), id: "Cargo-nya ikut hilang, dan laporannya menjelaskan penyebabnya.", en: "Its cargo is lost too, and the report tells you why." },
      ],
    },
    {
      judul: t("Perkiraan biaya dan waktu membuat roket", "What a rocket costs in cash and time"),
      ket: t("Dari satu pemain yang menyelesaikannya. Angkamu akan berbeda menurut engineer dan supplier yang kamu pilih.", "From one player who finished it. Yours will differ depending on the engineers and suppliers you choose."),
      baris: [
        { nama: t("Lahan dan bangunan", "Land and building"), kelas: "rocket", id: "323,5B: lahan 50B, rancangan 2,5B, dan 6 tahap bangunan 271B. Dengan kru kecil lebih murah, lihat harga tiap tahapnya.", en: "323.5B: 50B for the land, 2.5B for the plans and 271B for the 6 building stages. A small crew costs less, see the price of each stage." },
        { nama: t("Engineer", "Engineers"), id: "33,5B, termasuk Rhea 5B.", en: "33.5B, including 5B for Rhea." },
        { nama: t("Roketnya", "The rocket"), id: "370,7B, sudah termasuk bahan baku dan perbaikan sekitar 30B.", en: "370.7B, with materials and about 30B of repairs included." },
        { nama: "Total", id: "Sekitar 728B. Panduan aslinya menulis 930B, karena bahan bakunya terhitung dua kali.", en: "About 728B. The original guide says 930B because it counts the materials twice." },
        { nama: t("Belum termasuk", "Not included"), kelas: "launch", id: "Core kit $81B, landing pad sekitar $50B, propellant mulai $10B tiap peluncuran, dan refurbish booster mulai $8B.", en: "The $81B core kit, a landing pad for about $50B, propellant from $10B a launch, and booster refurbishing from $8B." },
        { nama: t("Waktu", "Time"), id: "10 sampai 12 jam kalau uangnya sudah cukup.", en: "10 to 12 hours if you already have the money." },
      ],
    },
    {
      judul: t("Memilih supplier yang tidak menipu", "Picking a supplier you can trust"),
      ket: t("Developer menulis bahwa sebagian supplier jujur dan sebagian mengirim barang jelek. Tipsnya dari pemain.", "The developer says some suppliers are honest and some ship shoddy parts. The tips come from players."),
      baris: [
        { nama: t("Tanya dulu", "Ask first"), id: "Tiap bahan punya 3 supplier awal, dan kamu bisa mengajukan 3 pertanyaan. Hindari yang mengelak.", en: "Each material starts with 3 suppliers, and you can ask 3 questions. Avoid anyone who dodges them." },
        { nama: "Warranty", id: "Pilih yang memberi garansi, supaya barang cacat bisa dikembalikan.", en: "Choose one with a warranty, so faulty parts can go back." },
        { nama: "Audit", id: "Biayanya $2B dan butuh 15 menit. Hasil terbaik Sound Shop, masih aman It will do, dan hindari I would not buy.", en: "Costs $2B and takes 15 minutes. Sound Shop is the best result, It will do is fine, and avoid I would not buy." },
        { nama: "Contract", id: "Sejak 24 Desember contract dengan supplier bisa diakhiri.", en: "Since 24 December you can end a supplier contract." },
        { nama: "New quotes", id: "Kalau ketiganya jelek, minta penawaran baru dari papan program.", en: "If all of them look bad, ask for new quotes on the program board." },
      ],
    },
    {
      judul: t("Arti Readiness dan cara menurunkan Risk", "What Readiness means and how to lower Risk"),
      ket: t("Batas angka Risk adalah perkiraan penulis panduannya, bukan angka resmi.", "The Risk ranges are the guide author's own estimate, not official numbers."),
      baris: [
        { nama: "Built", id: "Section-nya sudah selesai dibuat engineer.", en: "Your engineers have finished the section." },
        { nama: "Inspected", id: "Sudah diperiksa. Mengulang inspeksi adalah cara utama menurunkan Risk.", en: "It has been checked. Repeating inspections is the main way to lower Risk." },
        { nama: "By hand", id: "Cari titik bertanda ? kuning dan periksa sendiri. Payload bay punya 3, avionics ring punya 4.", en: "Find the spots with a yellow ? and check them yourself. The payload bay has 3 and the avionics ring has 4." },
        { nama: "Fired", id: "Sudah diuji nyala. Hanya mesinnya yang bisa di test stand. Payload bay dan upper stage tidak bisa diuji.", en: "It has been test fired. Only the engines go on the test stand. The payload bay and upper stage cannot be fired." },
        { nama: "Risk", id: "Low 0 sampai 5, Some 5 sampai 15, High 15 sampai 34, dan Very High 35 ke atas.", en: "Low is 0 to 5, Some is 5 to 15, High is 15 to 34 and Very High is 35 and up." },
        { nama: "Static fire", id: "Bisa gagal dan meledakkan roketmu, jadi jangan dicoba selagi Risk-nya tinggi.", en: "It can fail and blow up your rocket, so do not try it while Risk is high." },
      ],
    },
    {
      judul: t("Flight computer yang tidak mau terpasang", "When a flight computer will not fit"),
      ket: t("Salah satu masalah yang paling sering ditanyakan pemain sejak Rocket Program.", "One of the problems players ask about most since the Rocket Program."),
      baris: [
        { nama: t("Harus rakitan sendiri", "It has to be hand-built"), id: "Server node siap pakai tidak diterima.", en: "Ready-built server nodes are not accepted." },
        { nama: t("Cara gampangnya", "The easy way"), id: "Menurut seorang pemain: beli node siap pakai, cabut semua part-nya, lalu pasang lagi semuanya di node yang sama.", en: "One player's way: buy a ready-built node, take every part out, then put them all back in the same node." },
        { nama: t("Tekan E", "Press E"), kelas: "rocket", id: "Mengeklik tidak memasukkannya. Dekati avionics ring, lalu tekan E.", en: "Clicking does not put it in. Go up to the avionics ring and press E." },
        { nama: t("Tertulis belum selesai", "It says unfinished"), id: "Periksa juga power supply-nya. Dua pemain ternyata melupakan part itu.", en: "Check the power supply too. Two players turned out to have left it out." },
      ],
    },
    {
      judul: t("Kru yang bisa kamu rekrut", "The crew you can hire"),
      ket: t("Dari tab CREW di aplikasi Sites, menurut catatan 11 sampai 31 Desember 2026.", "From the CREW tab in the Sites app, based on notes from 11 to 31 December 2026."),
      baris: [
        { nama: "Technician", kelas: "desert-hall", id: "Mengisi rack di Desert Hall dan mengganti server lama. Tetap bekerja saat kamu offline, dengan gaji penuh. Paling banyak 4.", en: "Fills racks in the Desert Hall and swaps old servers. Keeps working while you are offline, at full wages. 4 at most." },
        { nama: "Cabler", kelas: "desert-hall", id: "Memasang semua kabel rack, kecuali fiber drum. Kalau pod power, coolant loop, atau fiber belum siap, rack-nya dilewati dan alasannya disebut.", en: "Plugs in every rack cable, except the fiber drum. If pod power, the coolant loop or fiber is not ready, the rack is skipped and they say why." },
        { nama: "Recycler", id: "Membuang kardus dan kemasan kosong.", en: "Clears away empty boxes and packaging." },
        { nama: "Engineer", id: "Membuat dan memeriksa section roket di bawah Rhea.", en: "Builds and inspects rocket sections under Rhea." },
        { nama: "Astronaut", kelas: "space-station", id: "Memasang server di space station-mu, sejak New Year Update. Rekrutnya mulai $5B, dan upahnya $75M sampai $125M per server. Paling banyak 2.", en: "Fits servers on your space station, since the New Year Update. Hiring starts at $5B, and wages are $75M to $125M a server. 2 at most." },
      ],
    },
    {
      judul: "New Year Update",
      selesai: "2027-01-04T08:00:00Z",
      ket: t("Barang dan event tahun baru dari update 31 Desember 2026. Barangnya hilang 4 Januari 2027 pukul 15.00 WIB, sedangkan event-nya selesai lebih dulu.", "New Year items and events from the 31 December 2026 update. The items leave on 4 January 2027 at 08:00 UTC, while the events end sooner."),
      baris: [
        { nama: "Fireworks stand", id: "Ada di luar tempatmu, dan dibayar dengan Cash. Isinya Roman candle, Night Barrage (kotak berisi 25 tembakan), Confetti cannon, dan 2027 shell yang menulis 2027 di langit.", en: "It stands outside your place and takes Cash. It sells Roman candles, Night Barrage (a box of 25 shots), Confetti cannons and a 2027 shell that writes 2027 in the sky.", foto: [g("fireworks", "Seorang pemain menatanya sendiri di atas pallet: 2027 shell, Night Barrage, Confetti cannon, dan Roman candle", "A player stacked these on pallets: 2027 shells, Night Barrage, Confetti cannons and Roman candles")] },
        { nama: t("Menyalakan kembang api", "Setting off fireworks"), id: "Taruh di bawah langit terbuka, lalu tahan tombolnya untuk menyalakan sumbunya.", en: "Put it down under open sky, then hold the button to light the fuse." },
        { nama: t("Jangan pesan terlalu banyak", "Do not order too many"), id: "Pesanan besar datang sebagai kardus lepas, tanpa pallet. Seorang pemain yang memesan 2.000 menyarankan paling banyak 100 sekali pesan.", en: "Big orders arrive as loose boxes, without a pallet. One player who ordered 2,000 suggests 100 at most in one go." },
        { nama: "Midnight show", id: "Ada 27 pertunjukan, satu untuk tiap tengah malam di dunia. Yang pertama 31 Desember pukul 17.00 WIB, lalu tiap jam. Menurut hitungan kami yang terakhir 1 Januari pukul 19.00 WIB.", en: "There are 27 shows, one for every midnight around the world. The first is on 31 December at 10:00 UTC, then one every hour. By our count the last is on 1 January at 12:00 UTC." },
        { nama: "2027 plaque", id: "Gratis bersama kembang api: selesaikan AI model pertamamu, lalu main pada 31 Desember atau 1 Januari.", en: "Free, together with fireworks: finish your first AI model, then play on 31 December or 1 January." },
        { nama: "New Year Crate & Pack", id: "Berisi server 2027, midnight gold rack, dan frame dua lantai dengan 12 graphics card. Empat server bertumpuk membentuk angka 2027.", en: "They hold 2027 servers, midnight gold racks and a two-story frame with 12 graphics cards. Four servers stacked together spell 2027.", foto: [g("servers-2027", "Empat server 2027 di satu rack", "Four 2027 servers in one rack")] },
        { nama: t("Dekorasi", "Decorations"), id: "Disco ball raksasa untuk langit-langit, dan topi pesta untuk semua pemain.", en: "A giant disco ball for the ceiling, and party hats for every player." },
      ],
    },
    {
      judul: "Santa's Workshop",
      selesai: "2027-01-08T00:00:00Z",
      ket: t("Event Natal sampai 7 Januari 2027. Jawaban lost letters dan angka tiap mesin ada di halaman khususnya.", "The Christmas event, open until 7 January 2027. Lost letter answers and machine numbers are on its own page."),
      baris: [
        { nama: t("Cara masuk", "How to get in"), kelas: "santas-workshop", id: "Selesaikan AI model pertamamu, lalu lewat pintu merah di jalan atau tekan H.", en: "Finish your first AI model, then go through the red door on the street or press H." },
        { nama: t("Urutan upgrade", "Upgrade order"), kelas: "santas-workshop", id: "Isi semua bay, naikkan semua mesin ke level 25, rekrut elf hall itu, lalu kejar level 50 satu per satu.", en: "Fill every bay, take all machines to level 25, hire that hall's elf, then go for level 50 one machine at a time." },
        { nama: "Elf", kelas: "santas-workshop", id: "Ada tujuh. Empat di antaranya membuat satu hall bekerja dua kali lebih cepat.", en: "There are seven. Four of them make one hall work twice as fast." },
        { nama: "Lost letters", kelas: "santas-workshop", id: "Pilih hadiah yang benar-benar diminta anaknya. Jawaban yang salah hanya dibayar seperempat.", en: "Pick the gift the child really asks for. A wrong answer pays only a quarter." },
        { nama: t("Empat bell", "Four bells"), kelas: "santas-workshop", id: "Hadiahnya Elf Lantern lights, dua kartu Varro Evergreen 8800, server Corbel E8 Evergreen, dan The Nice List, masing-masing dengan Cash.", en: "They give Elf Lantern lights, two Varro Evergreen 8800 cards, a Corbel E8 Evergreen server and The Nice List, each with Cash." },
      ],
    },
    {
      judul: "Frost Pass",
      ket: t("Event musim dingin dari Rocket Program. Tekan P atau cari kiosnya di lahanmu.", "The winter event from the Rocket Program. Press P or find the stall on your lot."),
      baris: [
        { nama: "Tier", id: "30, dengan jalur gratis dan Premium. Tier 30 memberi patung es dirimu.", en: "30, with a free and a Premium track. Tier 30 gives an ice sculpture of you." },
        { nama: "Frostbytes", id: "Didapat dari 5 misi harian.", en: "Earned from 5 daily missions." },
        { nama: "Frost Shop & Frost Crate", id: "Berisi kipas Blizzard, frost rack, Sled, dan barang musim dingin lain.", en: "They hold the Blizzard fan, frost racks, the Sled and other winter items." },
      ],
    },
  ].map((a) => (typeof a.judul === "string" ? { ...a, judul: t(a.judul, a.judul) } : a)),
  lain: [
    {
      id: ["Contract: baca Bonus income-nya", "Contract di aplikasi Mail menyewakan sebagian compute-mu. Kalau demand sudah penuh dan compute-mu masih banyak yang menganggur, hasilnya tambahan bersih. Kalau tidak, pendapatanmu turun dulu dan bayarannya datang di akhir. Bandingkan \"Bonus income\", bukan \"Pays\". Contract tetap dibayar penuh saat kamu offline."],
      en: ["Contracts: read the Bonus income", "Contracts in the Mail app rent out part of your compute. If demand is full and you have plenty of spare compute, they are pure extra. If not, your income drops first and the pay comes at the end. Compare \"Bonus income\", not \"Pays\". Contracts still pay in full while you are offline."],
    },
    {
      id: ["Kehabisan uang dan tidak ada server yang jalan?", "Gamenya memberi starter kit gratis. Kamu juga bisa menjual hampir semua barang, dan komputer utuh yang dimasukkan ke bin bernilai 75% dari harganya. Node server dihargai jauh lebih rendah. Kunci barang yang tidak mau terjual dengan ikon gembok di halaman Sell."],
      en: ["Out of money with nothing running?", "The game gives you a free starter kit. You can also sell almost anything, and a whole computer dropped in the bin pays 75% of its value. Server nodes give far less. Lock the things you want to keep with the padlock on the Sell page."],
    },
    {
      id: ["Main bareng teman", "Co-op membuat sampai 4 teman menjalankan satu perusahaan. Atur izinnya di aplikasi Access. Kamu juga bisa membagikan save-mu supaya mereka melanjutkannya sendiri. Untuk mencoba dari awal tanpa kehilangan progres, pakai salah satu dari 3 save slot, dan slot yang tidak dipakai tetap menghasilkan."],
      en: ["Playing with friends", "Co-op lets up to 4 friends run one company. Set their permissions in the Access app. You can also share your save so they can keep playing it on their own. To start over without losing progress, use one of the 3 save slots, and parked slots keep earning."],
    },
    {
      id: ["Lag di gedung besar?", "Buka Settings, tab PERFORMANCE: satu tombol membuat gamenya lebih mulus di HP dan gedung besar. Pengaturan pintu rack dan Crate display juga membantu."],
      en: ["Lag in big halls?", "Open Settings and the PERFORMANCE tab: one switch makes the game smoother on phones and in big halls. The rack doors and Crate display settings help too."],
    },
  ],
  panduan: {
    ket: t("Panduan ini ditautkan developer di channel FAQ Discord resminya.", "The developer links this guide in the FAQ channel on the official Discord."),
    daftar: [
      { nama: "Build an AI: Rocket Update Guide", url: "https://docs.google.com/document/d/1qFfwpufLtvOaKRar7-GfTr5OwrHSV0oS8P7m6cbr_as/edit", oleh: "k3rmitthefr0gg", waktu: "2026-12", kelas: ["rocket"],
        id: "biaya tiap tahap, supplier, Readiness, dan lokasi uji mesin, lengkap dengan gambar", en: "costs of every stage, suppliers, Readiness and test locations, with pictures" },
    ],
  },
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/393Gy9cunD",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Build an AI"],
    en: ["Summarised from the announcements on the", "official Build an AI Discord"],
  },
  update: [
    { waktu: "2026-12-21T03:23:00Z", kode: [],
      id: ["Perbaikan sesudah Rocket Program", "Server publik yang ramai jadi lebih ringan, dan panel roketnya lebih jelas."],
      en: ["Fixes after the Rocket Program", "Busy public servers run smoother, and the rocket panels are clearer."],
      rincian: {
        id: ["Server publik: gedung besar pemain lain dimuat hanya saat kamu masuk ke lahannya", "Timer: tidak lagi macet di 0 detik kalau jam perangkatmu salah", "Risk: panelnya menyebut angkanya untuk roket utuh, section, atau uji tertentu", "Contract: bayaran per jam sekarang tertulis", "Barang di tangan: yang kamu pegang saat keluar kembali di dekat delivery pad"],
        en: ["Public servers: other players' big bases load only when you step onto their lot", "Timers: no longer stuck at 0 seconds when your device clock is off", "Risk: the panel says whether a number is for the whole rocket, a section or a test", "Contracts: pay per hour is now shown", "Held items: what you were holding when you left comes back by the delivery pad"],
      } },
    { waktu: "2026-12-19T16:59:00Z", besar: true, kode: [],
      id: ["The Rocket Program", "Beli landasan di belakang Desert Hall, rekrut engineer, dan rakit roket dari 6 section."],
      en: ["The Rocket Program", "Buy a launch range behind your Desert Hall, hire engineers and build a rocket from 6 sections."],
      rincian: {
        id: ["Launch range: terbuka sesudah Hivemind (Gen 8) dan Desert Hall", "Supplier: temui wakilnya, ajukan pertanyaan, dan periksa contohnya", "Roket: 3 flight computer, inspeksi, uji mesin, lalu static fire", "Frost Pass: 30 tier dengan 5 misi harian", "Co-op: sampai 4 teman dalam satu perusahaan", "Contract: sewakan compute yang menganggur lewat Mail", "Settings: tab PERFORMANCE baru untuk HP dan gedung besar"],
        en: ["Launch range: unlocks after Hivemind (Gen 8) and the Desert Hall", "Suppliers: meet their reps, ask questions and check samples", "Rocket: 3 flight computers, inspections, engine tests, then a static fire", "Frost Pass: 30 tiers with 5 daily missions", "Co-op: up to 4 friends in one company", "Contracts: rent out spare compute through Mail", "Settings: a new PERFORMANCE tab for phones and big halls"],
      } },
    { waktu: "2026-12-15T03:58:00Z", kode: ["80KCCU"],
      id: ["80.000 pemain dan perbaikan kru", "Technician bisa mengganti server lama langsung di tempatnya, dan kodenya memberi patung avatarmu."],
      en: ["80,000 players and crew fixes", "Technicians can swap old servers in place, and the code gives a statue of your avatar."],
      rincian: {
        id: ["Technician: ganti server satu rack, satu baris, atau semuanya, dan yang lama ditukar jadi Cash", "Gembok: kunci barang supaya tidak terjual", "Console: kode bisa ditukar, dengan stik kanan untuk menggeser", "Pengaturan: Field of view dan Crate display", "Varro Ember 6400: harganya naik dari $16M jadi $48M"],
        en: ["Technicians: swap one rack, a row or all of them, with the old servers traded in for Cash", "Padlock: lock items so they cannot be sold", "Console: codes can be redeemed, with the right stick to scroll", "Settings: Field of view and Crate display", "Varro Ember 6400: the price went from $16M to $48M"],
      } },
    { waktu: "2026-12-13T04:20:00Z", kode: [],
      id: ["Bug Fix Update", "Puluhan perbaikan untuk gurun, forklift, dan kru."],
      en: ["Bug Fix Update", "Dozens of fixes for the desert, the forklift and the crew."],
      rincian: {
        id: ["Technician: tetap bekerja saat kamu offline", "Jual barang: 4x lebih cepat, dengan tombol Sell all", "Pesanan macet: sampai juga, atau uangnya kembali", "Batas pendapatan: terlihat sebelum training dan di HUD", "Decor: batasnya naik jadi 60"],
        en: ["Technicians: keep working while you are offline", "Selling: 4x faster, with a Sell all button", "Stuck orders: they arrive now, or you get a refund", "Income cap: shown before you train and on the HUD", "Decor: the limit went up to 60"],
      } },
    { waktu: "2026-12-11T08:38:00Z", besar: true, kode: ["DESERT", "SANDSTORM", "40KCCU"],
      id: ["The Desert Site", "Lahan baru di luar kota, arsitek, dan data center terbesarmu sejauh ini."],
      en: ["The Desert Site", "New land outside the city, an architect and your biggest data center yet."],
      rincian: {
        id: ["Desert Hall: 120 bay, lift, research floor, dan loading dock sendiri", "AI: Gen 8 Hivemind dan Gen 9 Omnimind", "Server: Corbel A8 dan E8 dengan kartu Varro Arc 3200 dan Ember 6400", "Fiber: bentangkan tiap baris dengan tangan", "Save slot: sampai 3 permainan terpisah", "Kendaraan: Kelpie, Strix V10, dan forklift Liftrite", "Crewline: rekrut technician, recycler, dan cabler"],
        en: ["Desert Hall: 120 bays, a lift, a research floor and its own loading dock", "AI: Gen 8 Hivemind and Gen 9 Omnimind", "Servers: the Corbel A8 and E8 with Varro Arc 3200 and Ember 6400 cards", "Fiber: lay each row by hand", "Save slots: up to 3 separate runs", "Vehicles: the Kelpie, the Strix V10 and the Liftrite forklift", "Crewline: hire technicians, recyclers and cablers"],
      } },
    { waktu: "2026-12-06T21:37:00Z", besar: true, kode: ["20KCCU", "GARAGE", "OVERCLOCK"],
      id: ["Quality of Life", "Pesanan besar datang dengan pallet dan kontainer, dan semua barang bisa dijual."],
      en: ["Quality of Life", "Big orders arrive on pallets and in containers, and every item can be sold."],
      rincian: {
        id: ["Kiriman: hand cart membawa 6 kardus sekaligus, pallet jack membawa satu pallet", "Kabel: jepit di dinding supaya rapi, dan penanda port menunjukkan yang belum terpasang", "Listrik: Row B di small warehouse dengan 144 kW", "Bin: komputer utuh dihargai 75%", "Starter kit: gratis kalau kamu bangkrut tanpa server yang jalan"],
        en: ["Deliveries: a hand cart carries 6 boxes at once, a pallet jack moves a whole pallet", "Cables: clip them along the walls, and port markers show what is missing", "Power: Row B in the small warehouse with 144 kW", "Bin: a whole computer pays 75%", "Starter kit: free if you are broke with nothing running"],
      } },
    { waktu: "2026-12-04T01:19:00Z", besar: true, kode: [],
      id: ["The Big Warehouse", "Gedung raksasa pertama, dengan server berpendingin cairan."],
      en: ["The Big Warehouse", "The first giant hall, with liquid-cooled servers."],
      rincian: {
        id: ["Kapasitas: 60 server bay", "Server: berpendingin cairan, dirakit dengan tangan", "Coolant: selang dan keran untuk tiap rack", "Atap: pendingin baru dan jalur listrik yang lebih besar", "Server Crate: kartu Halo yang hanya ada di crate"],
        en: ["Capacity: 60 server bays", "Servers: liquid-cooled and built by hand", "Coolant: hoses and taps for every rack", "Roof: new cooling plants and a bigger power line", "Server Crate: Halo cards found only in crates"],
      } },
    { waktu: "2026-11-14T03:20:00Z", kode: [],
      id: ["Gamenya dibuat", "Tanggal ini dari halaman Roblox-nya. Pengumuman di Discord resminya baru mulai 4 Desember."],
      en: ["The game was created", "This date comes from its Roblox page. Announcements on the official Discord only start on 4 December."] },
  ],
};
