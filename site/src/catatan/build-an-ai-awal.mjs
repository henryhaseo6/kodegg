// Halaman "Early Game" di panduan Build an AI: garage, City loft, dan Small Warehouse sampai Row B menyala.
// Bahan: layar game di screenshot pemain dan obrolan #community-help Discord resminya, 17 sampai 31 Desember 2026, serta #faq.
// Harga kartu, rack Corbel R4, dan N4 siap pakai belum terlihat di layar mana pun, jadi tidak ditulis.
import { g, t } from "./build-an-ai-gambar.mjs";

export const awal = {
  judul: t("Panduan awal game", "Early game guide"),
  ket: t(
    "Dari PC pertama di garage, mengatasi panas di City loft, sampai delapan rack di Small Warehouse. Angkanya dari layar game di screenshot pemain, 17 sampai 31 Desember 2026.",
    "From the first PC in the garage, through the heat in the City loft, to eight racks in the Small Warehouse. The numbers come from game screens in player screenshots, 17 to 31 December 2026.",
  ),
  baris: [
    {
      nama: t("Tiga tempat pertama", "The first three places"),
      id: "Tiap tempat punya batas listrik, pendinginan, dan ruangnya sendiri.",
      en: "Each place has its own limits on power, cooling and space.",
      butir: {
        id: [
          "Garage: listrik 3,600 W di dua sirkuit, bisa naik jadi 7,800 W. Tempat awalmu.",
          "City loft: $25,000. Listrik 14,400 W, muat 8 rig, pendinginan 5,000 W dengan pintu terbuka.",
          "Small Warehouse: $750,000. Listrik 72,000 W, 8 bay rack, pendinginan 16,000 W dengan pintu dock terbuka. Listriknya bisa naik jadi 144,000 W.",
        ],
        en: [
          "Garage: 3,600 W of power on two circuits, up to 7,800 W with upgrades. Your starting place.",
          "City loft: $25,000. 14,400 W of power, room for 8 rigs, 5,000 W of cooling with the door open.",
          "Small Warehouse: $750,000. 72,000 W of power, 8 rack bays, 16,000 W of cooling with the dock door open. Power can go up to 144,000 W.",
        ],
      },
    },
    {
      nama: t("Merakit PC pertama", "Building your first PC"),
      id: "Buka Shop (tombol G), pesan semua part, lalu rakit di meja garage.",
      en: "Open the Shop (the G key), order every part, then put it together on the garage bench.",
      langkah: {
        id: [
          "Beli case, motherboard, CPU, CPU cooler, RAM, storage, PSU, dan graphics card.",
          "Lihat kebutuhan RAM graphics card-mu di Shop, dan beli RAM sebanyak itu.",
          "Pasang motherboard ke case, lalu part lainnya. Tekan F untuk melihat ke dalam.",
          "Colokkan kabel listrik ke dinding dan kabel network ke router di meja.",
          "Tekan E untuk menyalakannya. Tulisan merah menyebut part yang kurang.",
          "Tekan T, lalu mulai training. Sesudah itu rakit PC kedua di sirkuit yang lain.",
        ],
        en: [
          "Buy a case, motherboard, CPU, CPU cooler, RAM, storage, PSU and graphics card.",
          "Check how much RAM your graphics card needs in the Shop, and buy that much.",
          "Put the motherboard in the case, then the other parts. Press F to look inside.",
          "Run a power cable to the wall and a network cable to the router on the bench.",
          "Press E to power it on. Red text names the missing part.",
          "Press T and start training. After that, build a second PC on the other circuit.",
        ],
      },
      foto: [g("garage-bench", "Meja garage dengan router, kipas, dan PC pertama", "The garage bench with the router, a fan and the first PC", true)],
    },
    {
      nama: t("PC tidak mau menyala?", "PC will not start?"),
      id: "Lihat tulisan merahnya. Daftar komputer di Terminal juga menyebut status tiap mesin, dengan tombol Show untuk mencarinya.",
      en: "Look at the red text. The computer list in the Terminal also gives the state of each machine, with a Show button to find it.",
      butir: {
        id: [
          "\"No boot drive\": storage-nya belum dipasang. Ini yang paling sering ditanyakan.",
          "\"No graphics card\" atau \"No motherboard\": part itu belum ada atau belum terpasang.",
          "\"No GPU\" di server Corbel N4: node ini hanya menerima kartu Workstation atau Datacenter.",
          "Semua terpasang tapi tetap mati: seorang pemain menyelesaikannya dengan keluar lalu masuk lagi.",
        ],
        en: [
          "\"No boot drive\": the storage is missing. This is the one players ask about most.",
          "\"No graphics card\" or \"No motherboard\": that part is missing or not fitted.",
          "\"No GPU\" on a Corbel N4 server: this node only takes Workstation or Datacenter cards.",
          "Everything is fitted and it is still off: one player fixed it by leaving and joining again.",
        ],
      },
      foto: [g("n4-no-gpu", "Corbel N4 tanpa kartu, dengan tulisan \"No GPU\"", "A Corbel N4 without cards, showing \"No GPU\"")],
    },
    {
      nama: t("Listrik garage dan 4 PC", "Garage power and 4 PCs"),
      id: "Sesudah semua upgrade Electrician dibeli, listriknya naik dari 3,600 W di dua sirkuit jadi 7,800 W di empat sirkuit.",
      en: "Once you own every Electrician upgrade, power goes from 3,600 W on two circuits to 7,800 W on four.",
      butir: {
        id: [
          "Keempatnya bernama BENCH WALL, SHELF WALL, LEFT WALL, dan DOOR WALL. Lihat baloknya di kiri bawah layar.",
          "Kesalahan di foto: 4 PC dicolokkan ke BENCH dan SHELF saja. Kedua breaker turun, padahal LEFT WALL masih kosong.",
          "Colokkan tiap PC ke dinding yang berbeda: satu di BENCH, satu di SHELF, satu di LEFT, dan satu di DOOR. Yang dihitung stopkontaknya, bukan tempat PC-nya berdiri. Ini saran beberapa pemain di Discord.",
          "Isi tiap PC menurut salah satu dari mereka: Stanza Mid, Plinth Duo, 2 Varro Apex 40, RAM 32 GB, storage 1 TB, dan 3 Gale 140. PSU-nya yang 1200 Twin. Dengan yang 850, PC-nya tidak mau menyala karena ada 2 kartu.",
          "Yang terbesar kami lihat dari resep seorang pemain: 4 PC itu ditambah 3 Stanza Mini dengan 1 Varro Surge 12 di tiap case. Kami belum melihat screenshot-nya.",
          "Buka pintu garage, lalu arahkan semua box fan ke luar. Tulisan \"Aimed at nothing\" berarti arahnya belum pas.",
          "Pemain berbeda pendapat soal langkah berikutnya. Sebagian melewati City loft dan menabung untuk Small Warehouse di garage, sebagian lagi pindah karena listrik di sana lebih besar.",
        ],
        en: [
          "They are called BENCH WALL, SHELF WALL, LEFT WALL and DOOR WALL. Watch their bars at the bottom left of the screen.",
          "The mistake in the photo: 4 PCs on BENCH and SHELF only. Both breakers tripped while LEFT WALL was still empty.",
          "Plug each PC into a different wall: one on BENCH, one on SHELF, one on LEFT and one on DOOR. What counts is the socket, not where the PC stands. This tip comes from several players on Discord.",
          "One of them gave these parts for each PC: Stanza Mid, Plinth Duo, 2 Varro Apex 40, 32 GB of RAM, 1 TB of storage and 3 Gale 140. Use the 1200 Twin PSU. With the 850 the PCs would not start, because of the 2 cards.",
          "The biggest garage we found is one player's recipe: those 4 PCs plus 3 Stanza Minis with 1 Varro Surge 12 each. We have not seen a screenshot of it.",
          "Open the garage door and point every box fan out of it. \"Aimed at nothing\" means the direction is not right yet.",
          "Players disagree on what comes next. Some skip the City loft and save for the Small Warehouse in the garage, others move because the loft has more power.",
        ],
      },
      foto: [
        g("garage-four-pcs", "Empat PC di rak garage. Di foto ini masih memakai PSU 850, yang ternyata terlalu kecil", "Four PCs on the garage shelf. They still have the 850 PSU here, which turned out too small"),
        g("garage-circuits", "Contoh yang salah: BENCH dan SHELF merah, LEFT WALL kosong", "How not to do it: BENCH and SHELF in the red, LEFT WALL empty"),
      ],
    },
    {
      nama: t("Case dan kartu untuk City loft", "Cases and cards for the City loft"),
      id: "Open frame Stanza Lattice 6 adalah pilihan utama di sini, karena muat 6 kartu.",
      en: "The Stanza Lattice 6 open frame is the main choice here, because it holds 6 cards.",
      butir: {
        id: [
          "Stanza Mini $40, Stanza Mid $90, Stanza Lattice 6 $350.",
          "Untuk lebih dari 2 kartu di Lattice kamu butuh motherboard Plinth Hex ($600), yang punya 4 slot RAM.",
          "6 Varro Atelier 110 memberi 660 TF dengan 1,905 W. 3 Varro Apex 40 memberi 120 TF dengan 1,455 W. Atelier jauh lebih hemat listrik dan panas.",
        ],
        en: [
          "Stanza Mini $40, Stanza Mid $90, Stanza Lattice 6 $350.",
          "For more than 2 cards in a Lattice you need the Plinth Hex motherboard ($600), which has 4 RAM slots.",
          "6 Varro Atelier 110 give 660 TF for 1,905 W. 3 Varro Apex 40 give 120 TF for 1,455 W. The Atelier saves a lot of power and heat.",
        ],
      },
      foto: [
        g("pc-cases", "Tiga case di Shop dengan harganya", "The three cases in the Shop with prices", true),
        g("open-frame", "Open frame berisi kartu, motherboard, dan PSU", "An open frame with cards, motherboard and PSU"),
        g("lattice-rigs", "Tiga Lattice dengan TF dan listriknya", "Three Lattice rigs with their TF and power use", true),
      ],
    },
    {
      nama: t("City loft kepanasan", "The City loft is too hot"),
      id: "Mesin melambat di atas 30 °C dan mati di 40 °C. Solusinya membuang panas ke luar lewat pintu balkon.",
      en: "Machines slow down above 30 °C and switch off at 40 °C. The fix is to push the heat out of the balcony door.",
      langkah: {
        id: [
          "Buka pintu balkon.",
          "Taruh box fan di depan pintu, menghadap ke luar.",
          "Lihat tiap kipas. Tulisannya harus \"Blowing heat out the door\".",
          "Ambil listrik kipas dari sirkuit yang masih kosong, misalnya LIVING ROOM.",
          "Kalau masih di atas 30 °C, tambah kipas atau matikan satu rig.",
        ],
        en: [
          "Open the balcony door.",
          "Put box fans in front of the door, facing out.",
          "Look at each fan. It has to say \"Blowing heat out the door\".",
          "Power the fans from a circuit that is still free, such as LIVING ROOM.",
          "If it is still above 30 °C, add fans or switch one rig off.",
        ],
      },
      foto: [
        g("fan-blowing-out", "Tulisan yang benar, di sini di Small Warehouse: \"Blowing heat out the door\"", "The right message, here in the Small Warehouse: \"Blowing heat out the door\""),
        g("fan-aimed-at-nothing", "Kipas ini mati dan tidak diarahkan ke mana pun", "This fan is off and aimed at nothing"),
      ],
    },
    {
      nama: t("Berapa rig yang muat di City loft", "How many rigs the City loft can take"),
      id: "Kebanyakan pemain menyarankan 2 Lattice penuh, paling banyak 3. AC Gale Glacier 30 tidak bisa dipakai di sini.",
      en: "Most players suggest 2 full Lattices, 3 at most. The Gale Glacier 30 AC does not work here.",
      butir: {
        id: [
          "Jumlah kipasnya berbeda-beda: dua pemain memakai 12 dan 20, seorang pemain menjalankan 2 Lattice tanpa kipas, dan seorang lagi tetap kepanasan dengan 20 kipas. Pemain lain juga bilang 2 Lattice tidak butuh kipas asal pintunya terbuka, tanpa menyebut jumlah kartunya.",
          "Dengan Gen 3, pendapatan berhenti di $18,000 per menit, atau $19,800 dengan grade A. Rig tambahan tidak menaikkannya, tapi mempercepat training Gen 4, dan itu yang menaikkan batasnya.",
        ],
        en: [
          "Fan counts vary: two players used 12 and 20, one ran 2 Lattices without any, and one still overheated with 20 fans. Another player also says 2 Lattices need no fans as long as the doors are open, without saying how many cards they held.",
          "With Gen 3, income stops at $18,000 a minute, or $19,800 with an A grade. Extra rigs do not raise that, but they speed up training Gen 4, which does.",
        ],
      },
      foto: [g("loft-too-hot", "Contoh yang salah: kipas menghadap ke dalam, ruangan 51 °C", "How not to do it: fans facing in, room at 51 °C")],
    },
    {
      nama: t("Setup terbesar untuk City loft", "The biggest City loft setup"),
      id: "Resep ini dibagikan dua pemain yang sering membantu di Discord. Screenshot salah satunya menunjukkan 3,300 TF dengan listrik 10.9 kW.",
      en: "Two players who often help on Discord share this recipe. A screenshot from one of them shows 3,300 TF at 10.9 kW.",
      langkah: {
        id: [
          "Pasang Dryer splitter di stopkontak DRYER.",
          "Rakit 3 Stanza Lattice 6 dengan 6 Varro Atelier 110, dan colokkan ketiganya ke splitter itu.",
          "Rakit 3 Lattice lagi dengan 4 Atelier 110. Colokkan masing-masing ke WORKBENCH, RIG WALL, dan KITCHEN.",
          "Colokkan 2 Power strip ke LIVING ROOM, lalu 2 lagi ke strip itu. Sekarang ada 22 colokan.",
          "Taruh 20 sampai 22 box fan menghadap pintu balkon yang terbuka. Tiap kipas harus bertuliskan \"Blowing heat out the door\".",
        ],
        en: [
          "Put a Dryer splitter on the DRYER socket.",
          "Build 3 Stanza Lattice 6 with 6 Varro Atelier 110 each, and plug all three into that splitter.",
          "Build 3 more Lattices with 4 Atelier 110 each. Plug one into WORKBENCH, one into RIG WALL and one into KITCHEN.",
          "Plug 2 Power strips into LIVING ROOM, then 2 more into those strips. That gives you 22 sockets.",
          "Place 20 to 22 box fans facing the open balcony door. Each one has to say \"Blowing heat out the door\".",
        ],
      },
      foto: [
        g("loft-six-rigs", "Enam Lattice: tiga di Dryer splitter, tiga di stopkontak lain. Rig-nya boleh di lantai", "Six Lattices: three on the Dryer splitter, three on other sockets. Rigs can stand on the floor", true),
        g("loft-fan-pile", "Kipas dan Power strip di depan pintu balkon yang terbuka", "Fans and Power strips at the open balcony door"),
      ],
    },
    {
      nama: t("Breaker turun", "Tripped breakers"),
      id: "Sirkuit yang terpakai lebih dari 80% akan turun sesudah beberapa menit, dan semua mesin di sirkuit itu mati.",
      en: "A circuit over 80% trips after a few minutes, and every machine on it goes off.",
      butir: {
        id: [
          "Mesin ikut sirkuit dari stopkontak yang dipakainya, bukan dari tempatnya berdiri. Tarik kabelnya ke dinding lain untuk membagi beban.",
          "Untuk rig besar, pasang Dryer splitter di stopkontak DRYER 240 V. Tiga Lattice jalan di sana dengan 5,415 W.",
          "Untuk menyalakannya lagi: cabut sesuatu, pergi ke panel, lihat breaker-nya, lalu tekan E.",
        ],
        en: [
          "A machine belongs to the circuit of the socket it uses, not to where it stands. Run its cable to another wall to share the load.",
          "For big rigs, put a Dryer splitter on the DRYER 240 V socket. Three Lattices ran there at 5,415 W.",
          "To turn it back on: unplug something, go to the panel, look at the breaker and press E.",
        ],
      },
      foto: [g("breaker-panel", "Panel breaker dengan lampu peringatan kuning", "The breaker panel with a yellow warning light")],
    },
    {
      nama: t("Pindah ke Small Warehouse", "Moving to the Small Warehouse"),
      id: "Beli lewat Browser, Bigger place. Mesinmu dibawa dalam keadaan jadi, tapi semua kabelnya dicabut.",
      en: "Buy it in the Browser under Bigger place. Your machines come along built, but every cable comes out.",
      butir: {
        id: [
          "Jangan pindah dengan uang pas $750,000. Seorang pemain melakukannya, lalu kehabisan uang untuk server pertama.",
          "Rig lamamu tetap menghasilkan di drop splitter gratis selama kamu merakit server pertama.",
          "Sesudah itu berhenti membeli PC. Semua uang masuk ke server.",
        ],
        en: [
          "Do not move with exactly $750,000. One player did, and had nothing left for the first server.",
          "Your old rigs keep earning on the free drop splitter while you build the first server.",
          "After that, stop buying PCs. All your money goes into servers.",
        ],
      },
      foto: [g("small-warehouse-listing", "Small Warehouse di Browser, dibandingkan dengan City loft", "The Small Warehouse in the Browser, compared with the City loft")],
    },
    {
      nama: t("Belanjaan untuk server pertama", "Shopping list for the first server"),
      id: "Server pertama adalah Corbel N4, dan harus dirakit dengan tangan. Node ini saja sekitar $14,050 menurut hitungan kami, belum termasuk kartu dan rack.",
      en: "The first server is a Corbel N4, and you have to build it by hand. The node alone comes to about $14,050 by our count, without cards and rack.",
      butir: {
        id: [
          "1 rack Corbel R4, 1 Rack cord ($150), dan 1 Long network lead ($14).",
          "1 Corbel N4 ($2,500) dan 1 motherboard Plinth Twin ($3,000).",
          "2 CPU Quill Ridge 32 ($1,400 per buah) dan 3 Tally 128 GB ECC ($900 per buah).",
          "1 Burrow Sled 4T ($400) dan 2 Hearth 2400 Hot-swap ($1,100 per buah).",
          "3 Gale Wall 80 ($150 per buah) dan sampai 4 kartu Varro Rackline 400.",
          "1 Power patch lead ($5) dan 1 Network patch lead ($4).",
        ],
        en: [
          "1 Corbel R4 rack, 1 Rack cord ($150) and 1 Long network lead ($14).",
          "1 Corbel N4 ($2,500) and 1 Plinth Twin motherboard ($3,000).",
          "2 Quill Ridge 32 CPUs ($1,400 each) and 3 Tally 128 GB ECC ($900 each).",
          "1 Burrow Sled 4T ($400) and 2 Hearth 2400 Hot-swap ($1,100 each).",
          "3 Gale Wall 80 ($150 each) and up to 4 Varro Rackline 400 cards.",
          "1 Power patch lead ($5) and 1 Network patch lead ($4).",
        ],
      },
      foto: [
        g("next-server", "Daftar YOUR NEXT SERVER di Shop", "The YOUR NEXT SERVER checklist in the Shop"),
        g("server-parts", "Part server dan harganya", "Server parts and their prices", true),
      ],
    },
    {
      nama: t("Memasang server pertama", "Setting up the first server"),
      id: "Rakit node-nya di luar rack. Kalau motherboard tidak mau masuk, node-nya masih ada di dalam rack.",
      en: "Build the node outside the rack. If the motherboard will not go in, the node is still inside the rack.",
      langkah: {
        id: [
          "Taruh rack di bay bertanda kuning, A1 sampai A4, sampai terkunci di tempatnya.",
          "Pasang motherboard, CPU, RAM, sled, power supply, kipas, dan kartu ke dalam N4.",
          "Geser node ke dalam rack.",
          "Colokkan Rack cord dari drop di langit-langit ke rack, lalu Power patch lead dari rack ke node.",
          "Tarik Long network lead dari router ke port luar rack, lalu Network patch lead dari port tengah ke node.",
          "Tekan E untuk menyalakannya. Sesudah ini node siap pakai terbuka, kata dua pemain.",
        ],
        en: [
          "Put the rack in a yellow bay, A1 to A4, until it snaps into place.",
          "Fit the motherboard, CPUs, RAM, sled, power supplies, fans and cards into the N4.",
          "Slide the node into the rack.",
          "Run the Rack cord from the ceiling drop to the rack, then a Power patch lead from the rack to the node.",
          "Run the Long network lead from the router to an outer port on the rack, then a Network patch lead from a middle port to the node.",
          "Press E to power it on. Ready-built nodes unlock after this, two players say.",
        ],
      },
      foto: [g("n4-finished", "Corbel N4 yang sudah jadi, dengan 4 kartu", "A finished Corbel N4 with 4 cards")],
    },
    {
      nama: t("Node siap pakai yang kelihatan kurang", "Ready-built nodes that look incomplete"),
      id: "Slot RAM dan sled yang kosong tidak perlu diisi. Ini pertanyaan yang paling sering muncul, dan hampir semua pemain menjawab sama: hasilnya tidak berubah.",
      en: "You do not need to fill the empty RAM and sled slots. This is the most common question, and nearly every player gives the same answer: it changes nothing.",
      butir: {
        id: [
          "Satu N4 dengan 4 Rackline 400 memberi 1,600 TF. Satu rack berisi 4 node: 6,400 TF.",
          "Delapan rack penuh: 51,200 TF.",
          "Tiap node punya tombol power sendiri. Dia baru menghasilkan kalau listrik dan network-nya tersambung dan sudah menyala.",
        ],
        en: [
          "One N4 with 4 Rackline 400 gives 1,600 TF. A rack of 4 nodes gives 6,400 TF.",
          "Eight full racks: 51,200 TF.",
          "Each node has its own power button. It only earns once power and network are connected and it is switched on.",
        ],
      },
    },
    {
      nama: t("Router penuh dan server tanpa network", "Full router, servers without network"),
      id: "Kesalahan yang paling sering di gedung ini: semua node dicolokkan ke router, padahal port-nya hanya 8.",
      en: "The most common mistake in this building: plugging every node into the router, which only has 8 ports.",
      langkah: {
        id: [
          "Tarik satu Long network lead dari router ke tiap rack. Router-nya ada di tiang tengah.",
          "Di rack, dua port paling luar adalah masuknya. Enam port di tengah untuk node.",
          "Pasang satu Network patch lead dari port tengah ke tiap node.",
          "Kalau router terlalu jauh, sambungkan rack ke rack: dari port kosong rack pertama ke port masuk rack kedua.",
        ],
        en: [
          "Run one Long network lead from the router to each rack. The router is on the pillar in the middle.",
          "On the rack, the two outer ports are the input. The six in the middle are for nodes.",
          "Run one Network patch lead from a middle port to each node.",
          "If the router is too far, link rack to rack: from a spare port on the first rack to the input of the second.",
        ],
      },
      foto: [
        g("rack-chain", "Router ke rack, lalu rack ke rack. Garis oranye digambar pemain", "Router to rack, then rack to rack. A player drew the orange lines", true),
        g("router-full", "Contoh yang salah: kedelapan port router terpakai", "How not to do it: all eight router ports in use"),
      ],
    },
    {
      nama: "Network switch",
      id: "Alat ini menambah 4 port. Kalau rack-mu sudah tersambung seperti di atas, kamu tidak membutuhkannya.",
      en: "This adds 4 more ports. If your racks are wired as above, you do not need one.",
      butir: {
        id: [
          "Port UP harus ke router. Port 1 sampai 4 untuk mesinmu.",
          "Switch juga butuh kabel listriknya sendiri.",
          "\"Link its Up port to the router\" berarti port UP belum tersambung ke router.",
        ],
        en: [
          "The UP port has to go to the router. Ports 1 to 4 are for your machines.",
          "The switch also needs its own power cable.",
          "\"Link its Up port to the router\" means the UP port is not connected to the router yet.",
        ],
      },
      foto: [g("network-switch", "Network switch dari Weft, dengan port UP di kiri", "The Weft network switch, with the UP port on the left")],
    },
    {
      nama: t("Menyalakan Row B", "Turning on Row B"),
      id: "Bay B1 sampai B4 bertanda SPARE karena belum ada listriknya. Pesan lewat Browser, Electrician.",
      en: "Bays B1 to B4 say SPARE because they have no power yet. Order it in the Browser under Electrician.",
      langkah: {
        id: [
          "Pesan 144 kW service dulu: $750,000, sekitar 3 menit.",
          "Pesan Drop B1 dan Drop B2, masing-masing $150,000, satu per satu.",
          "Lanjut dengan Drop B3 dan B4.",
          "Pasang AC ketiga, lalu isi keempat bay itu dengan rack.",
        ],
        en: [
          "Order the 144 kW service first: $750,000, about 3 minutes.",
          "Order Drop B1 and Drop B2, $150,000 each, one at a time.",
          "Go on with Drop B3 and B4.",
          "Install the third AC, then fill those four bays with racks.",
        ],
      },
      foto: [
        g("brightwire", "Pekerjaan listrik dari Brightwire Electric", "Electrical jobs from Brightwire Electric", true),
        g("spare-drop", "Drop bertanda SPARE belum punya listrik", "A drop marked SPARE has no power yet"),
      ],
    },
    {
      nama: t("Mendinginkan Small Warehouse", "Cooling the Small Warehouse"),
      id: "Pakai AC Gale Glacier 30, dan biarkan pintu dock terbuka. AC hanya bekerja di pad kuning di dinding belakang.",
      en: "Use Gale Glacier 30 AC units, and leave the dock door open. The AC only works on a yellow pad at the back wall.",
      butir: {
        id: [
          "Satu unit $45,000, membuang panas 30,000 W, dan memakai listrik 9,000 W.",
          "Colokkan ke stopkontak HVAC di sebelah pad, jangan ke drop rack.",
          "Paling banyak 3 AC. Pad keempat ada, tapi AC keempat membuat sirkuit HVAC kelebihan beban. AC ketiga butuh 144 kW service dulu.",
          "Seorang pemain tetap kepanasan dengan 3 AC dan semua pintu terbuka. Menurutnya penyebabnya slot sled yang diisi penuh di tiap server.",
        ],
        en: [
          "One unit costs $45,000, removes 30,000 W of heat and uses 9,000 W of power.",
          "Plug it into the HVAC sockets next to the pad, not into a rack drop.",
          "3 ACs at most. There is a fourth pad, but a fourth AC overloads the HVAC circuit. The third one needs the 144 kW service first.",
          "One player still overheated with 3 ACs and every door open. They say the cause was filling every drive sled slot in each server.",
        ],
      },
      foto: [g("glacier-30", "Gale Glacier 30: \"cooling pad only\"", "The Gale Glacier 30: \"cooling pad only\"")],
    },
    {
      nama: t("Compute terbesar di Small Warehouse", "The most compute for the Small Warehouse"),
      id: "Sesudah delapan rack penuh, masih ada listrik di BENCH, DOCK, OFFICE, dan HVAC. Resep seorang pemain memakainya untuk empat node tambahan, dan compute-nya naik dari 51,200 ke 55,130 TF.",
      en: "With eight racks full, there is still power left on BENCH, DOCK, OFFICE and HVAC. One player's recipe uses it for four extra nodes, which takes you from 51,200 to 55,130 TF.",
      langkah: {
        id: [
          "Rakit 3 Corbel N4 dengan tangan, masing-masing dengan 2 Varro Rackline 400 dan 1 Varro Atelier 110. Taruh di dekat tangga.",
          "Dengan Long power lead, colokkan masing-masing ke BENCH, DOCK, dan OFFICE. Untuk OFFICE, taruh dulu Power strip di pintu kantor.",
          "Sambungkan network-nya dengan Long network lead ke port kosong di belakang rack.",
          "Pasang Drop splitter di stopkontak HVAC keempat. Colokkan satu N4 lagi dengan 3 Rackline 400 di sana.",
          "Tetap pakai 3 Gale Glacier 30, dan buka pintu dock.",
        ],
        en: [
          "Build 3 Corbel N4 by hand, each with 2 Varro Rackline 400 and 1 Varro Atelier 110. Put them near the stairs.",
          "With Long power leads, plug one into BENCH, one into DOCK and one into OFFICE. For OFFICE, put a Power strip at the office door first.",
          "Connect their network with Long network leads to spare ports on the back of a rack.",
          "Put a Drop splitter on the fourth HVAC socket. Plug in one more N4 there, with 3 Rackline 400.",
          "Keep using 3 Gale Glacier 30 units, and leave the dock door open.",
        ],
      },
      foto: [
        g("small-warehouse-full-power", "Semua sirkuit terpakai: 55.1k TF dengan 101 kW", "Every circuit in use: 55.1k TF at 101 kW"),
      ],
    },
    {
      nama: t("Kapan pindah lagi", "When to move on"),
      id: "Di Small Warehouse kamu bisa melatih AI sampai Gen 6 Researcher. Gen 7 dilatih di Big Warehouse.",
      en: "In the Small Warehouse you can train your AI up to Gen 6 Researcher. Gen 7 trains in the Big Warehouse.",
      butir: {
        id: [
          "\"demand full\" berarti AI-mu yang jadi batasnya. Latih Gen berikutnya, jangan menambah server.",
          "Big Warehouse berharga $120M atau $200M, tergantung save-mu.",
          "Node tambahan di atas mempercepat training. Uangnya baru ikut naik di Gen 6, sekitar $212,000 per menit menurut hitungan kami. Di Gen 5 pendapatanmu sudah mentok.",
          "Simpan kode boost 2x sampai kedelapan rack-mu jalan, dan isi dua slot contract.",
          "Kru belum bisa direkrut di sini.",
        ],
        en: [
          "\"demand full\" means your AI is the limit. Train the next gen instead of adding servers.",
          "The Big Warehouse costs $120M or $200M, depending on your save.",
          "The extra nodes above speed up training. They only add money at Gen 6, about $212,000 a minute by our count. At Gen 5 your income is already at its limit.",
          "Save your 2x boost codes until all eight racks run, and fill both contract slots.",
          "You cannot hire crew here yet.",
        ],
      },
    },
  ],
};
