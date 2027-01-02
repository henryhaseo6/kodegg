// Halaman "Desert Hall & Crew" di panduan Build an AI: Big Warehouse (Hall 9), lahan gurun, fiber, dan kru.
// Bahan: layar game di screenshot pemain dan obrolan #community-help Discord resminya, 17 sampai 31 Desember 2026, serta
// #announcements. Harga liquid loop di gurun dan gaji Recycler belum terlihat di layar mana pun, dan disebut begitu.
import { g, t } from "./build-an-ai-gambar.mjs";

export const gurun = {
  judul: t("Panduan Big Warehouse, Desert Hall, dan kru", "Big Warehouse, Desert Hall and crew guide"),
  ket: t(
    "Listrik dan liquid loop tiap pod, membangun Desert Hall, memasang fiber, dan memakai Technician. Angkanya dari layar game di screenshot pemain, 17 sampai 31 Desember 2026.",
    "Power and liquid loops for each pod, building the Desert Hall, laying fiber and using Technicians. The numbers come from game screens in player screenshots, 17 to 31 December 2026.",
  ),
  baris: [
    {
      nama: t("Membeli Big Warehouse", "Buying the Big Warehouse"),
      id: "Di Browser namanya Hall 9. Isinya 60 bay di 3 pod, 6 row, dan listrik 1,000,000 W.",
      en: "The Browser calls it Hall 9. It has 60 bays in 3 pods, 6 rows, and 1,000,000 W of power.",
      butir: {
        id: [
          "Harganya $200M di semua laporan sebelum Rocket Program Update (19 Desember). Sejak itu sebagian save membayar $120M dan sebagian lagi tetap $200M. Seorang pemain bilang harganya berbeda dengan teman yang mulai di hari yang sama. Bedanya masih ada pada 30 Desember, dan kami belum menemukan penyebabnya.",
          "Rack lamamu ikut pindah ke pod 1. Colokkan lagi Rack cord dan kabel network-nya.",
          "AC dan kipas lama tidak berguna lagi, karena gedung ini memakai chiller di atap.",
        ],
        en: [
          "It cost $200M in every report before the Rocket Program Update (19 December). Since then some saves pay $120M and others still $200M. One player says a friend who started on the same day pays the other price. The difference was still there on 30 December, and we have not found the reason.",
          "Your old racks move into pod 1. Plug their Rack cords and network leads back in.",
          "Old ACs and fans are no use here, because this building uses roof chillers.",
        ],
      },
      foto: [g("hall-9", "Hall 9 di Browser, dibandingkan dengan Small Warehouse", "Hall 9 in the Browser, compared with the Small Warehouse")],
    },
    {
      nama: t("Listrik dan liquid loop dibeli terpisah", "Wiring and liquid loops are bought separately"),
      id: "Tiap pod butuh dua pekerjaan dari Brightwire: wiring dan liquid loop. Ini penyebab paling umum rack yang tidak mau jalan.",
      en: "Each pod needs two Brightwire jobs: wiring and a liquid loop. This is the most common reason for racks that will not run.",
      butir: {
        id: [
          "Wiring: pod 1 sudah termasuk, pod 2 $10M, pod 3 $20M.",
          "Liquid loop: pod 1 $15M, pod 2 $25M, pod 3 $35M.",
          "Roof chiller 4: $5M, sekitar 4 menit.",
          "Listrik utama 4 MW: $40M menurut seorang pemain. Gedung yang penuh memakai 1,923 kW, jadi kamu akan membutuhkannya.",
          "\"No liquid loop in this pod yet. Brightwire can fit it.\" berarti loop pod itu belum dibeli.",
        ],
        en: [
          "Wiring: pod 1 is included, pod 2 $10M, pod 3 $20M.",
          "Liquid loop: pod 1 $15M, pod 2 $25M, pod 3 $35M.",
          "Roof chiller 4: $5M, about 4 minutes.",
          "The 4 MW mains: $40M, one player says. A full building uses 1,923 kW, so you will need it.",
          "\"No liquid loop in this pod yet. Brightwire can fit it.\" means you have not bought that pod's loop.",
        ],
      },
      foto: [
        g("pod-wiring", "Wiring pod 2 dan 3, serta Roof chiller 4", "Pod 2 and 3 wiring, and Roof chiller 4", true),
        g("liquid-loops", "Liquid loop untuk ketiga pod", "Liquid loops for all three pods", true),
        g("no-liquid-loop", "Rack di pod yang belum punya liquid loop", "A rack in a pod without a liquid loop"),
      ],
    },
    {
      nama: t("Mengisi Big Warehouse", "Filling the Big Warehouse"),
      id: "Server terbaik di sini adalah Corbel L8. Corbel A8 dan E8 butuh fiber, yang tidak ada di gedung ini.",
      en: "The best server here is the Corbel L8. The Corbel A8 and E8 need fiber, which this building does not have.",
      langkah: {
        id: [
          "Beli liquid loop pod 1.",
          "Rakit satu L8 dengan tangan. Sesudah itu L8 siap pakai bisa dibeli seharga $1,236,500, kata dua pemain.",
          "Kunci rack Corbel R4L di bay, lalu masukkan 4 node.",
          "Sambungkan Rack cord, Coolant hose, dan satu network lead per rack, lalu kabel tiap node ke rack.",
          "Nyalakan tiap node dengan tombolnya.",
          "Isi row A dan B, lalu lanjut ke pod 2 dan pod 3.",
        ],
        en: [
          "Buy the pod 1 liquid loop.",
          "Build one L8 by hand. After that you can buy ready-built L8s for $1,236,500, two players say.",
          "Bolt a Corbel R4L rack into a bay, then slide in 4 nodes.",
          "Connect the Rack cord, a Coolant hose and one network lead per rack, then each node to the rack.",
          "Switch on each node with its button.",
          "Fill rows A and B, then go on to pod 2 and pod 3.",
        ],
      },
      foto: [
        g("liquid-node-parts", "Daftar part untuk server berpendingin cairan", "The parts list for a liquid-cooled server"),
        g("hall-9-full", "Hall 9 yang penuh: 3,072,000 TF di 20.0 °C", "A full Hall 9: 3,072,000 TF at 20.0 °C", true),
      ],
    },
    {
      nama: t("Macet di $8.1M per menit?", "Stuck at $8.1M a minute?"),
      id: "Itu demand cap untuk Gen 6, dan menambah server tidak menaikkannya. Latih Gen 7 Frontier. Dengan 60 rack penuh, pendapatanmu jadi sekitar 184M per menit.",
      en: "That is the demand cap for Gen 6, and more servers will not raise it. Train Gen 7 Frontier. With 60 full racks your income goes to about 184M a minute.",
    },
    {
      nama: t("Mentok di 184M, padahal batasnya 192M?", "Stuck at 184M, but the limit is 192M?"),
      id: "Itu normal. Big Warehouse yang penuh punya 3,072,000 TF, dan itu memang hanya cukup untuk sekitar 184M per menit dengan Gen 7.",
      en: "That is normal. A full Big Warehouse has 3,072,000 TF, and with Gen 7 that is only enough for about 184M a minute.",
      butir: {
        id: [
          "Layar training menulis batasnya: \"Demand pays at most $192M/min now\". Itu untuk grade B.",
          "Batas ini bukan syarat untuk Gen 8. Yang kamu butuhkan adalah Desert Hall, karena Gen 8 dilatih di sana.",
          "Mengisi slot RAM dan sled yang kosong tidak menambah apa pun. Node tambahan di BENCH hanya memberi kurang dari 1M per menit menurut hitungan kami.",
          "Sisanya datang dari Desert Hall. Lima Corbel A8 sudah cukup menurut hitungan kami, jadi rack kedua di sana langsung membuatnya \"demand full\".",
          "Sesudah itu rack baru hanya mempercepat training. Bagian Big Warehouse bisa turun karena kedua gedung berbagi batas yang sama. Gen 8 menaikkan batasnya ke $1B.",
        ],
        en: [
          "The training screen shows the limit: \"Demand pays at most $192M/min now\". That is for a B grade.",
          "The limit is not a requirement for Gen 8. What you need is the Desert Hall, because Gen 8 trains there.",
          "Filling the empty RAM and sled slots adds nothing. Extra nodes on BENCH give less than 1M a minute by our count.",
          "The rest comes from the Desert Hall. Five Corbel A8s are enough by our count, so your second rack there takes you to \"demand full\".",
          "After that, new racks only speed up training. The Big Warehouse's share can drop, because both buildings share one limit. Gen 8 raises it to $1B.",
        ],
      },
      foto: [
        g("gen7-demand", "Batas Gen 7 di layar training", "The Gen 7 limit on the training screen", true),
      ],
    },
    {
      nama: t("Membeli lahan dan membangun Desert Hall", "Buying the land and building the Desert Hall"),
      id: "Lahannya $10B, dan baru dijual sesudah Big Warehouse-mu melatih Gen 7. Dengan bahan dan upah, totalnya sekitar $35.5B menurut hitungan kami.",
      en: "The land costs $10B, and is only for sale once your Big Warehouse has trained Gen 7. With materials and wages the total is about $35.5B by our count.",
      langkah: {
        id: [
          "Beli lahannya di Browser.",
          "Naik ke control room di Big Warehouse dan rekrut arsitek Arlo Quill di meja gambarnya. Dia tidak ada di gurun.",
          "Belikan dia kopi supaya rancangannya lebih cepat.",
          "Pilih warna luar, lobby, lampu, dan papan nama. Warna luarnya tidak bisa diubah lagi.",
          "Pilih jumlah pekerja, lalu bayar tiap tahap. Pembangunannya tetap jalan saat kamu offline.",
        ],
        en: [
          "Buy the land in the Browser.",
          "Go up to the control room in the Big Warehouse and hire the architect, Arlo Quill, at the drawing table. He is not in the desert.",
          "Buy him a coffee to speed up the plans.",
          "Pick the outside colour, lobby, lights and sign. The outside colour cannot be changed later.",
          "Choose the number of workers, then pay for each phase. Building goes on while you are offline.",
        ],
      },
      foto: [
        g("desert-land", "Lahan gurun dengan ketujuh tahap pembangunannya", "The desert land with all seven building phases", true),
        g("hall-outside", "Pilihan warna luar Desert Hall, tidak bisa diganti", "The outside colours for your Desert Hall, a final choice"),
      ],
    },
    {
      nama: t("Tujuh tahap dan jumlah pekerja", "The seven phases and crew size"),
      id: "Bahannya $22B. Dengan 4 pekerja seluruhnya butuh 14 jam 20 menit dan upah sekitar $3.44B. Dengan 32 pekerja sekitar 3 jam, kata seorang pemain.",
      en: "Materials cost $22B. With 4 workers it takes 14 hours 20 minutes in all and about $3.44B in wages. With 32 workers it is about 3 hours, one player says.",
      butir: {
        id: [
          "Survey and grading $1B, Foundations $2B, Steel $3B, Shell $4B.",
          "Power yard $5B, Fiber $2B, Fit-out $5B.",
          "Contoh tahap Shell: 4 pekerja selesai dalam 2 jam 59 menit dengan upah $716M. 32 pekerja selesai dalam 34 menit dengan upah $1.08B.",
          "Menurut hitungan kami, 32 pekerja kira-kira lima kali lebih cepat, dengan upah sekitar 50% lebih mahal. Jumlahnya bisa diubah kapan saja.",
        ],
        en: [
          "Survey and grading $1B, Foundations $2B, Steel $3B, Shell $4B.",
          "Power yard $5B, Fiber $2B, Fit-out $5B.",
          "Shell as an example: 4 workers finish in 2 hours 59 minutes for $716M in wages. 32 workers finish in 34 minutes for $1.08B.",
          "By our count, 32 workers are about five times as fast for roughly 50% more in wages. You can change the number at any time.",
        ],
      },
      foto: [g("crew-size", "Jumlah pekerja, waktu, dan upah di tahap Shell", "Crew size, time and wages in the Shell phase")],
    },
    {
      nama: t("Pergi ke Desert Hall", "Getting to the Desert Hall"),
      id: "Lewat terowongan di ujung jalan, di sebelah dealer kendaraan. Bisa jalan kaki atau naik kendaraan.",
      en: "Go through the tunnel at the end of the street, next to the vehicle dealership. Walk or drive.",
      butir: {
        id: [
          "Gamenya memuat satu lokasi saja, jadi tunggu beberapa menit kalau hall-mu masih kosong atau servernya terlihat mati.",
          "Hall barumu dimulai kosong. Server lama tetap di Big Warehouse dan tetap menghasilkan.",
          "Truk yang kamu beli muncul di kotak \"truck bay\" di depan hall. Lihat ke bawah ke kotak itu, lalu tekan E.",
        ],
        en: [
          "The game loads one site at a time, so wait a few minutes if your hall looks empty or the servers look off.",
          "Your new hall starts empty. Old servers stay in the Big Warehouse and keep earning.",
          "A truck you bought appears at the \"truck bay\" rectangle in front of the hall. Look down at it and press E.",
        ],
      },
    },
    {
      nama: t("Menyalakan pod di Desert Hall", "Powering pods in the Desert Hall"),
      id: "Hall ini punya 120 bay: 6 pod, 12 row. Wiring tiap pod dibayar lagi, di luar biaya bangunan.",
      en: "This hall has 120 bays: 6 pods, 12 rows. Each pod's wiring costs extra, on top of the building.",
      butir: {
        id: [
          "Pod 1 $500M, pod 2 $1B, pod 3 $1.5B.",
          "Tiga pekerjaan berikutnya di daftar itu $2B, $2.5B, dan $3B. Dari urutannya, itu pod 4 sampai 6.",
          "Tiap pod juga butuh liquid loop. Harganya di gurun belum kami lihat.",
          "Pesan pekerjaan listriknya lebih dulu karena lama, dan isi rack dengan A8 sambil menunggu, saran seorang pemain.",
        ],
        en: [
          "Pod 1 $500M, pod 2 $1B, pod 3 $1.5B.",
          "The next three jobs on the list are $2B, $2.5B and $3B. By their order these are pods 4 to 6.",
          "Each pod also needs a liquid loop. We have not seen the desert price yet.",
          "Order the electrical jobs first because they take long, and fill racks with A8s while you wait, one player suggests.",
        ],
      },
      foto: [g("desert-pods", "Wiring pod 1 sampai 3 di Desert Hall", "Pod 1 to 3 wiring in the Desert Hall", true)],
    },
    {
      nama: t("Memasang fiber", "Laying fiber"),
      id: "Corbel A8 dan E8 tidak memakai kabel network biasa. Tiap row butuh satu Lumen fiber drum ($250,000).",
      en: "The Corbel A8 and E8 do not use normal network leads. Each row needs one Lumen fiber drum ($250,000).",
      langkah: {
        id: [
          "Beli drum-nya di Browser, bagian Cables, lalu angkat.",
          "Bawa ke kotak \"ROW A\" di awal row, di sebelah pintu geser HOT AISLE, lalu sambungkan.",
          "Jalan lewat hot aisle sampai ujung row.",
          "Sambungkan di kotak \"END A\". Kedua kotaknya menyala.",
          "Pasang satu fiber lead dari tiap node ke kotak putih berisi 4 port di atas rack.",
        ],
        en: [
          "Buy the drum in the Browser under Cables, then pick it up.",
          "Take it to the \"ROW A\" box at the start of the row, next to the HOT AISLE sliding door, and connect it.",
          "Walk through the hot aisle to the end of the row.",
          "Connect it at the \"END A\" box. Both boxes light up.",
          "Run one fiber lead from each node to the white box with 4 ports above the rack.",
        ],
      },
      foto: [
        g("fiber-drum", "Langkah pertama: Lumen fiber drum", "First step: the Lumen fiber drum"),
        g("fiber-row-a", "Kotak ROW A di awal row", "The ROW A box at the start of the row"),
        g("fiber-hot-aisle", "Rutenya lewat hot aisle. Garis merah digambar pemain", "The way through the hot aisle. A player drew the red line"),
        g("fiber-end-a", "Kotak END A di ujung row", "The END A box at the end of the row"),
        g("fiber-leads", "Empat fiber lead di atas rack", "Four fiber leads above the rack"),
        g("e8-back", "Belakang rack E8: listrik hitam, fiber biru muda", "The back of an E8 rack: black for power, cyan for fiber"),
      ],
    },
    {
      nama: t("Server tertulis tidak punya network", "Servers that say no network"),
      id: "Hampir selalu karena fiber-nya.",
      en: "It is nearly always the fiber.",
      butir: {
        id: [
          "\"Row A has no fiber yet: this drop is dark\": drum untuk row itu belum dipasang.",
          "Kabel network biasa terpasang di A8 atau E8: ganti dengan fiber lead.",
          "Semua kabel benar tapi tetap mati: tekan tombol power di tiap node.",
          "Baru masuk ke game: tunggu dulu, atau keluar lalu masuk lagi.",
        ],
        en: [
          "\"Row A has no fiber yet: this drop is dark\": the drum for that row has not been laid.",
          "A normal network lead on an A8 or E8: swap it for a fiber lead.",
          "All cables are right and it is still off: press the power button on each node.",
          "You just joined: wait a little, or leave and join again.",
        ],
      },
      foto: [g("fiber-dark", "Drop fiber di row yang belum dipasangi drum", "A fiber drop in a row without a drum")],
    },
    {
      nama: t("Corbel A8 atau E8", "Corbel A8 or E8"),
      id: "A8 bisa dibeli begitu Desert Hall terbuka. E8 baru terbuka sesudah Gen 8 Hivemind.",
      en: "You can buy the A8 as soon as the Desert Hall opens. The E8 unlocks after Gen 8 Hivemind.",
      butir: {
        id: [
          "Corbel A8 siap pakai: $40.3M, 25,600 TF. Satu rack lengkap $161.39M.",
          "Corbel E8 siap pakai: $480M, 51,200 TF. Satu rack lengkap $1.92B.",
          "Desert Hall yang penuh E8 ditambah Big Warehouse yang penuh: 27.6M TF. Desert Hall-nya sendiri memakai 3.85 dari 8 MW.",
          "Slot RAM dan drive yang kosong tidak perlu diisi. Hasilnya tidak bertambah.",
          "Node lama dihargai saat kamu menukarnya: 4 A8 memberi potongan sekitar $48.4M.",
        ],
        en: [
          "Ready-built Corbel A8: $40.3M, 25,600 TF. A full rack is $161.39M.",
          "Ready-built Corbel E8: $480M, 51,200 TF. A full rack is $1.92B.",
          "A Desert Hall full of E8 plus a full Big Warehouse: 27.6M TF. The Desert Hall itself uses 3.85 of 8 MW.",
          "You do not need to fill empty RAM and drive slots. They add nothing.",
          "Old nodes are traded in when you upgrade: 4 A8s take about $48.4M off.",
        ],
      },
      foto: [
        g("desert-servers", "Harga A8 dan E8 di Shop", "A8 and E8 prices in the Shop", true),
        g("desert-full", "HUD dengan Desert Hall yang penuh", "The HUD with a full Desert Hall"),
      ],
    },
    {
      nama: t("Kru: siapa mengerjakan apa", "Crew: who does what"),
      id: "Rekrut lewat Home, Sites, tab CREW. Pelamar baru datang tiap 5 menit. Kru yang tidak punya pekerjaan tidak digaji.",
      en: "Hire them under Home, Sites, on the CREW tab. New applicants come every 5 minutes. Crew without work cost nothing.",
      butir: {
        id: [
          "Technician, paling banyak 4: membeli, memasang, dan menyalakan rack lengkap. Hanya bekerja di Desert Hall.",
          "Cabler, paling banyak 2: memasang kabel di rack yang kamu taruh sendiri. Menurut kebanyakan pemain, dia tidak memasang fiber drum.",
          "Recycler, paling banyak 2: membuang kardus kosong.",
          "Engineer, paling banyak 12: membuat roket.",
          "Astronaut, paling banyak 2: memasang server di space station-mu, dengan upah $75M sampai $125M per server. Rinciannya ada di halaman Space Data Center.",
        ],
        en: [
          "Technician, 4 at most: buys, installs and switches on complete racks. Only works in the Desert Hall.",
          "Cabler, 2 at most: plugs in the racks you place yourself. Most players say they do not lay the fiber drum.",
          "Recycler, 2 at most: clears away empty boxes.",
          "Engineer, 12 at most: builds the rocket.",
          "Astronaut, 2 at most: fits servers on your space station, for $75M to $125M a server. The details are on the Space Data Center page.",
        ],
      },
      foto: [g("cablers", "Cabler di tab CREW", "Cablers on the CREW tab", true)],
    },
    {
      nama: t("Gaji Technician dan Cabler", "What Technicians and Cablers cost"),
      id: "Technician digaji per menit, Cabler per kabel. Angkanya dari pemain di Desert Hall. Pro paling sering disarankan.",
      en: "Technicians are paid by the minute, Cablers by the cable. The numbers are from players in the Desert Hall. Pro is the usual advice.",
      butir: {
        id: [
          "Technician biasa dan Quick: $2M per menit. Quick bekerja 25% lebih cepat.",
          "Technician Thrifty: $1.5M per menit.",
          "Technician Pro: $2.5M per menit, bekerja 50% lebih cepat.",
          "Cabler: $250K per kabel, atau $187.5K untuk Thrifty.",
          "Satu rack butuh kira-kira 8 menit, kata seorang pemain.",
          "Pro lebih murah per rack daripada yang biasa menurut hitungan kami, karena selesai lebih cepat.",
        ],
        en: [
          "Steady and Quick Technicians: $2M a minute. Quick works 25% faster.",
          "Thrifty Technicians: $1.5M a minute.",
          "Pro Technicians: $2.5M a minute, working 50% faster.",
          "Cablers: $250K a cable, or $187.5K for Thrifty.",
          "One rack takes about 8 minutes, one player says.",
          "By our count a Pro costs less per rack than a Steady one, because the job is done sooner.",
        ],
      },
      foto: [g("technicians", "Technician biasa, Quick, dan Pro", "Steady, Quick and Pro Technicians", true)],
    },
    {
      nama: t("Menyuruh Technician bekerja", "Putting Technicians to work"),
      id: "Technician membeli server-nya sendiri. Server yang sudah kamu beli tidak dipakainya.",
      en: "Technicians buy their own servers. They do not use the ones you bought.",
      langkah: {
        id: [
          "Nyalakan satu node dengan tangan di Desert Hall. Baru sesudah itu Technician terbuka.",
          "Pastikan row itu sudah punya wiring, liquid loop, dan fiber drum.",
          "Buka Sites, tab WORK ORDERS, lalu pilih bay dengan tombol panah.",
          "Klik kotak abu-abu di tengah untuk mengganti jenisnya: rack baru, node saja, atau upgrade ke E8.",
          "Tekan Order. Kamu bisa menumpuk sampai 24 pesanan.",
        ],
        en: [
          "Switch on one node by hand in the Desert Hall. Technicians only unlock after that.",
          "Make sure the row has its wiring, liquid loop and fiber drum.",
          "Open Sites, the WORK ORDERS tab, and pick a bay with the arrows.",
          "Click the grey bar in the middle to change the type: new rack, nodes only, or an upgrade to E8.",
          "Press Order. You can queue up to 24 orders.",
        ],
      },
      foto: [g("work-orders", "Tab WORK ORDERS dengan pesanan yang sedang jalan", "The WORK ORDERS tab with orders in progress", true)],
    },
    {
      nama: t("Technician diam saja", "Technicians standing still"),
      id: "Bug Fix Update (29 Desember) memperbaiki technician, cabler, dan pelamar baru yang freeze untuk semua orang di satu server. Kalau punyamu masih diam, periksa berurutan dari atas.",
      en: "The Bug Fix Update (29 December) fixed technicians, cablers and new applicants freezing for everyone on a server. If yours still stand still, check these from the top down.",
      butir: {
        id: [
          "Belum ada pesanan di WORK ORDERS.",
          "Kamu melihatnya di Big Warehouse. Dia hanya bekerja di Desert Hall.",
          "Row-nya belum punya wiring, liquid loop, atau fiber.",
          "Masih diam: pindah server, atau masuk ke private server. Itu berhasil untuk beberapa pemain, walau tidak semua.",
          "Terakhir, batalkan pesanannya dan pesan lagi. Uangnya kembali, kata seorang pemain.",
        ],
        en: [
          "There is no order in WORK ORDERS.",
          "You are looking at them in the Big Warehouse. They only work in the Desert Hall.",
          "The row is missing its wiring, liquid loop or fiber.",
          "Still nothing: switch servers, or join a private server. That worked for several players, though not for all.",
          "Last, cancel the order and place it again. The money comes back, one player says.",
        ],
      },
    },
    {
      nama: t("Technician saat kamu offline", "Technicians while you are offline"),
      id: "Mereka terus bekerja dengan gaji penuh, padahal pendapatanmu hanya 5%. Jangan menumpuk banyak pesanan sebelum pergi kalau uangmu pas-pasan.",
      en: "They keep working at full wages while your income is only 5%. Do not queue many orders before you leave if money is tight.",
    },
    {
      nama: t("Membawa barang eksklusif ke gurun", "Taking exclusive items to the desert"),
      id: "Kartu Evergreen, patung, dan server dari Santa bisa dibawa. Angkat dengan tangan atau taruh di hand cart Haulwell, lalu jalan lewat terowongan.",
      en: "Evergreen cards, statues and Santa's servers can come along. Carry them by hand or put them in the Haulwell hand cart, then walk through the tunnel.",
      butir: {
        id: [
          "Barangnya sering hilang sebentar di terowongan. Dia muncul lagi sesudah hall-nya selesai dimuat.",
          "Tidak ada di tanganmu? Lihat di pad pengiriman dan di meja lantai dasar.",
          "Forklift dan pallet tidak bisa. Barangnya kembali ke lahan asalnya.",
          "Seorang pemain melaporkan barangnya tidak pernah kembali, jadi bawa satu per satu.",
          "Jangan coba ini dengan node siap pakai biasa. Dua pemain melihat barangnya hilang di terowongan.",
        ],
        en: [
          "Items often vanish for a moment in the tunnel. They come back once the hall has loaded.",
          "Not in your hands? Look on the delivery pad and on the ground-floor tables.",
          "The forklift and pallets do not work. The item goes back to the lot it came from.",
          "One player reported an item that never came back, so take them one at a time.",
          "Do not try this with a normal ready-built node. Two players saw theirs disappear in the tunnel.",
        ],
      },
    },
    {
      nama: t("Pendapatan Big Warehouse turun sesudah pindah", "Big Warehouse income drops after the move"),
      id: "Beberapa pemain melihat angka Street turun sesudah pindah, dari sekitar 180M sampai serendah 54M per menit. Seorang pemain menduga permintaannya dibagi ke semua compute-mu. Pemain lain menyebut contract atau bug. Belum ada penjelasan resmi.",
      en: "Several players saw the Street number fall after moving, from about 180M to as low as 54M a minute. One player thinks demand is shared across all your compute. Others blame contracts or a bug. There is no official explanation.",
    },
    {
      nama: t("Yang belum kami ketahui", "What we do not know yet"),
      id: "Belum ada jawabannya di layar game atau obrolan yang kami baca.",
      en: "Neither the game screens nor the chat we read had an answer.",
      butir: {
        id: [
          "Harga liquid loop dan chiller tambahan di Desert Hall.",
          "Gaji Recycler, dan gaji Cabler di Big Warehouse.",
          "Arti \"WAITING FOR FLOOR SPACE\", dan penyebab pasti \"Power Supply Too Small\" di Corbel A8.",
        ],
        en: [
          "The price of liquid loops and extra chillers in the Desert Hall.",
          "What a Recycler costs, and what a Cabler costs in the Big Warehouse.",
          "What \"WAITING FOR FLOOR SPACE\" means, and the exact cause of \"Power Supply Too Small\" on a Corbel A8.",
        ],
      },
    },
  ],
};
