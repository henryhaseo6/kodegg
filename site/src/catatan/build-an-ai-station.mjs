// Halaman "Space Data Center" di panduan Build an AI: core kit, can, wing, radiator, Corbel Z8, crew capsule, Starmind.
// Bahan: layar game di screenshot dan klip pemain dari #community-help Discord resminya, 26 sampai 31 Desember 2026. Jumlah
// pallet, biaya station penuh, dan TF-hour Galaxy Brain adalah hitungan kami dari angka di layar, dan ditulis begitu di teksnya.
// Astronaut, rack yang kembali, dan grade A Gen 10-11: #announcements, 31 Desember 2026 (New Year Update).
import { g, t } from "./build-an-ai-gambar.mjs";

export const station = {
  judul: t("Panduan Space Data Center", "Space Data Center guide"),
  ket: t(
    "Membangun data center di orbit untuk melatih Starmind (Gen 10) dan Galaxy Brain (Gen 11): apa yang dikirim lebih dulu, kebutuhan tiap can, dan cara naik ke sana. Angkanya dari layar game di screenshot pemain, 26 sampai 31 Desember 2026.",
    "Building a data center in orbit to train Starmind (Gen 10) and Galaxy Brain (Gen 11): what to send first, what each can needs, and how to get up there. The numbers come from game screens in player screenshots, 26 to 31 December 2026.",
  ),
  baris: [
    {
      nama: t("Penerbangan pertama: core kit", "First flight: the core kit"),
      id: "Station-mu dimulai dari core kit. Harganya $81B dan pas 8 pallet, jadi satu penerbangan dengan desain standar cukup.",
      en: "Your station starts with the core kit. It costs $81B and is exactly 8 pallets, so one flight with the standard designs is enough.",
      butir: {
        id: [
          "Isinya 2 truss, 2 solar wing, 1 radiator, dan 3 server module.",
          "Yang kamu dapat: hub, airlock, satu can berisi rack, dan 4 server.",
          "Station-nya berdiri kira-kira satu menit sesudah cargo dilepas. Ke-4 server menunggu di cargo lock. Pasang sendiri, atau serahkan ke Astronaut.",
          "Glider hanya membawa 5 pallet, atau 8 dengan Cargo pods dan Spike engine. Tanpa keduanya, pakai Standard stage untuk penerbangan ini kalau mau selesai sekali jalan.",
        ],
        en: [
          "It holds 2 trusses, 2 solar wings, 1 radiator and 3 server modules.",
          "You get the hub, the airlock, one can of racks and 4 servers.",
          "The station stands about a minute after the cargo is released. The 4 servers wait in the cargo lock. Rack them yourself, or leave it to Astronauts.",
          "The Glider carries only 5 pallets, or 8 with Cargo pods and the Spike engine. Without those two, use the Standard stage for this flight if you want it done in one go.",
        ],
      },
      foto: [g("core-kit", "Core kit di tab Flights", "The core kit on the Flights tab")],
    },
    {
      nama: t("Cara naik ke station", "How to get to the station"),
      id: "Naik lewat crew capsule bertuliskan CREW 01, di sebelah launch tower dan di sisi kiri pad.",
      en: "You ride the crew capsule marked CREW 01, next to the launch tower on the left side of the pad.",
      butir: {
        id: [
          "Kapsulnya baru muncul sesudah core kit sampai di orbit. Penerbangan kosong atau yang hanya berisi pallet klien tidak memunculkannya.",
          "Roket yang membawa cargo tidak ikut membawamu.",
          "Sejak New Year Update (31 Desember), Astronaut bisa memasang server-nya untukmu. Tetaplah di station selama mereka bekerja.",
          "Jatuh dari station tidak masalah. Kamu ditarik kembali.",
        ],
        en: [
          "The capsule appears only after the core kit has reached orbit. An empty flight, or one with only client pallets, does not bring it.",
          "The rocket that carries your cargo does not take you along.",
          "Since the New Year Update (31 December), Astronauts can fit the servers for you. Stay on the station while they work.",
          "Falling off the station is harmless. You are pulled back.",
        ],
      },
      foto: [g("crew-capsule", "Crew capsule di sebelah launch tower", "The crew capsule next to the launch tower")],
    },
    {
      nama: t("Kalau kapsul mengembalikanmu ke bumi", "If the capsule sends you back to Earth"),
      id: "Developer memperbaikinya di Bug Fix Update (29 Desember): kapsulnya menahanmu di dalam sampai tiba, juga di server yang ramai. Kalau masih terjadi, ini yang dicoba pemain sebelum perbaikan itu.",
      en: "The developers fixed this in the Bug Fix Update (29 December): the capsule keeps you on board until you arrive, even on busy servers. If it still happens, this is what players tried before the fix.",
      butir: {
        id: [
          "Tunggu 2-10 menit di dalam. Pemain lain menduga station-nya masih dimuat.",
          "Masuk ulang ke game, lalu naik lagi.",
          "Coba lewat private server.",
        ],
        en: [
          "Wait 2 to 10 minutes inside. Other players think the station is still loading.",
          "Rejoin the game, then ride up again.",
          "Try it from a private server.",
        ],
      },
    },
    {
      nama: t("Membuka solar wing dan radiator", "Opening the solar wings and radiators"),
      id: "Keduanya sampai dalam keadaan terlipat dan tidak berguna sebelum kamu buka dengan tangan.",
      en: "Both arrive folded and do nothing until you release them by hand.",
      langkah: {
        id: [
          "Keluar lewat airlock.",
          "Ikuti walkway dan panah oranye ke bagian yang masih terlipat.",
          "Lepaskan tiap solar wing dan radiator. Tab Flights menulis berapa yang masih terlipat.",
        ],
        en: [
          "Go out through the airlock.",
          "Follow the walkway and the orange arrow to the folded part.",
          "Release each solar wing and radiator. The Flights tab shows how many are still folded.",
        ],
      },
      foto: [
        g("station-walkway", "Walkway di luar airlock", "The walkway outside the airlock", true),
        g("solar-and-radiators", "Solar wing di kiri dan radiator di kanan, semuanya terbuka", "Solar wings on the left and radiators on the right, all open", true),
      ],
    },
    {
      nama: t("Kebutuhan satu can", "What one can needs"),
      id: "Can adalah ruangan berisi 8 rack, cukup untuk 32 server. Kartu kuning \"Your station needs\" selalu menunjukkan kiriman berikutnya.",
      en: "A can is a room with 8 racks, enough for 32 servers. The yellow \"Your station needs\" card always shows what to send next.",
      butir: {
        id: [
          "3 server module menjadi satu can.",
          "3 solar wing untuk listriknya dan 2 radiator untuk membuang panasnya.",
          "1 truss sebagai tempat can berikutnya. Tulisan \"No free place: a truss first\" berarti truss-nya belum ada.",
          "4 pallet server, masing-masing berisi 8 Corbel Z8.",
          "Totalnya 13 pallet untuk tiap can baru, menurut hitungan kami.",
          "Ada ruangan yang datang tanpa rack? New Year Update mengembalikan rack-nya, kata developer.",
        ],
        en: [
          "3 server modules make one can.",
          "3 solar wings for its power and 2 radiators to shed its heat.",
          "1 truss as the place for the next can. \"No free place: a truss first\" means that truss is missing.",
          "4 pallets of servers, with 8 Corbel Z8 on each.",
          "That is 13 pallets for every new can, by our count.",
          "Did a room come with no racks? The New Year Update gives them back, the developers say.",
        ],
      },
      foto: [g("station-parts", "Kartu kebutuhan station dan harga tiap part", "The station's needs and the price of each part")],
    },
    {
      nama: t("Harga part station", "Station part prices"),
      id: "Dibeli di tab Flights, bagian ALL STATION PARTS. Seorang pemain bilang bagian ini baru terbuka setelah core kit lengkap di orbit.",
      en: "Bought on the Flights tab under ALL STATION PARTS. One player says this opens only once the full core kit is in orbit.",
      butir: {
        id: [
          "Truss $5B.",
          "Solar wing $8B.",
          "Radiator $10B.",
          "Server module $15B.",
          "Corbel Z8 dipesan terpisah di Rigstock, sampai 8 per pallet.",
        ],
        en: [
          "Truss $5B.",
          "Solar wing $8B.",
          "Radiator $10B.",
          "Server module $15B.",
          "Corbel Z8 servers are ordered separately in Rigstock, up to 8 to a pallet.",
        ],
      },
    },
    {
      nama: t("Penerbangan kedua", "Second flight"),
      id: "Lengkapi can pertama dulu, karena core kit belum mengisinya sampai penuh.",
      en: "Finish the first can, because the core kit does not fill it.",
      butir: {
        id: [
          "1 solar wing dan 1 radiator.",
          "4 pallet Corbel Z8, jadi 32 server. Core kit sudah memberi 4, jadi beberapa tersisa untuk can berikutnya.",
          "Dengan Standard stage masih ada 2 tempat kosong. Isi dengan truss, atau dengan pesanan klien.",
        ],
        en: [
          "1 solar wing and 1 radiator.",
          "4 pallets of Corbel Z8, so 32 servers. The core kit already gave you 4, so a few are left for the next can.",
          "The Standard stage still has 2 free places. Use them for trusses or a client order.",
        ],
      },
    },
    {
      nama: t("Mengirim Corbel Z8", "Sending Corbel Z8 servers"),
      id: "Server tidak bisa dikirim langsung ke station. Semuanya lewat bumi dulu.",
      en: "Servers cannot be delivered straight to the station. Everything goes through Earth first.",
      langkah: {
        id: [
          "Pesan Corbel Z8 di Rigstock. Beli per delapan, supaya pallet-nya penuh.",
          "Ambil di dock atau di lahan dekat engine test site.",
          "Muat dengan tombol Load di tab Flights, lalu terbangkan. Forklift tidak bisa untuk pallet server, kata beberapa pemain.",
          "Di station, ambil dari cargo lock dan pasang di rack.",
        ],
        en: [
          "Order Corbel Z8 in Rigstock. Buy in eights so the pallets are full.",
          "Pick them up at the dock or on the lot near the engine test site.",
          "Load them with the Load button on the Flights tab and fly them. The forklift does not work for server pallets, several players say.",
          "On the station, take them from the cargo lock and rack them.",
        ],
      },
      butir: {
        id: [
          "Z8 siap pakai boleh untuk station, kata seorang pemain. Yang wajib dirakit tangan hanya 3 flight computer di roket.",
          "Kabel power dan network ikut bersama server-nya. Kalau kurang, pesan dari toko selagi kamu di station.",
        ],
        en: [
          "Ready-built Z8 servers are fine for the station, one player says. Only the 3 flight computers in the rocket must be built by hand.",
          "Power and network leads come with the servers. If you run short, order them from the store while you are on the station.",
        ],
      },
      foto: [g("z8-pallet", "Pallet Corbel Z8 di cargo lock", "A pallet of Corbel Z8 in the cargo lock")],
    },
    {
      nama: t("Harga dan tenaga Corbel Z8", "Corbel Z8 price and power"),
      id: "Z8 baru bisa dibeli sesudah core station-mu ada di orbit. Ada dua pilihan di Rigstock.",
      en: "The Z8 only unlocks once your station's core is in orbit. Rigstock sells it in two forms.",
      butir: {
        id: [
          "Siap pakai: $4.8B per server, 512,000 TF, memakai 5,727 W, dan hanya masuk ke liquid rack.",
          "Chassis kosong: $6,000,000 dengan 8 slot kartu Zenith. Kartunya dibeli terpisah.",
          "Satu pallet berisi 8 server siap pakai berarti $38.4B, menurut hitungan kami.",
        ],
        en: [
          "Ready-built: $4.8B a server, 512,000 TF, uses 5,727 W, and fits liquid racks only.",
          "Empty chassis: $6,000,000 with 8 Zenith card slots. The cards are bought separately.",
          "A full pallet of 8 ready-built servers comes to $38.4B, by our count.",
        ],
      },
      foto: [
        g("corbel-z8", "Corbel Z8 di Rigstock: chassis kosong dan versi siap pakai, masih terkunci", "Corbel Z8 in Rigstock: the empty chassis and the ready-built version, both still locked"),
      ],
    },
    {
      nama: t("Merekrut Astronaut", "Hiring Astronauts"),
      id: "Astronaut memasang server di rack, menyambung kabelnya, lalu menyalakannya. Rekrut di aplikasi Sites, tab CREW, paling banyak 2 orang. Upahnya dihitung per server, bukan per menit.",
      en: "Astronauts put servers in the racks, cable them and switch them on. Hire them in the Sites app on the CREW tab, 2 at most. They are paid by the server, not by the minute.",
      butir: {
        id: [
          "Tetaplah di station. Kartunya menulis \"Works aboard your station while you are there\". Seorang pemain meninggalkan mereka 10 menit, dan tidak ada server yang terpasang.",
          "Steady: rekrut $5B, upah $100M per server.",
          "Quick: 25% lebih cepat, rekrut $8.75B, upah $100M per server.",
          "Thrifty: rekrut $7.5B, upah $75M per server. Baru lebih murah dari Steady kalau dia memasang lebih dari 100 server, menurut hitungan kami.",
          "Pro: 50% lebih cepat, upah $125M per server. Harga rekrutnya belum kami lihat.",
          "Mengisi station penuh (192 server) berarti upah $19.2B dengan Steady atau $14.4B dengan Thrifty, menurut hitungan kami. Selama tidak ada pekerjaan, mereka tidak digaji.",
          "Seorang pemain merasa mereka juga membereskan sampah, tapi dia tidak yakin.",
        ],
        en: [
          "Stay on the station. The card says \"Works aboard your station while you are there\". One player left them for 10 minutes and no server had been placed.",
          "Steady: $5B to hire, $100M a server.",
          "Quick: 25% faster, $8.75B to hire, $100M a server.",
          "Thrifty: $7.5B to hire, $75M a server. Only cheaper than a Steady one after more than 100 servers, by our count.",
          "Pro: 50% faster, $125M a server. We have not seen the hiring price.",
          "Filling a full station (192 servers) costs $19.2B in wages with Steady or $14.4B with Thrifty, by our count. They get no wage while there is no job.",
          "One player thinks they also clear up trash, but was not sure.",
        ],
      },
      foto: [
        g("astronauts", "Tiga pelamar Astronaut: Steady, Quick, dan Thrifty", "Three Astronaut applicants: Steady, Quick and Thrifty", true),
        g("astronaut-pro", "Astronaut Pro yang sudah direkrut: $125M per server", "A Pro Astronaut already hired: $125M a server"),
      ],
    },
    {
      nama: t("Kabel dan alat di station", "Cables and tools on the station"),
      id: "Toko tetap bisa dibuka di station, tapi yang diantar langsung ke cargo lock hanya kabel tertentu. Sisanya ikut roket.",
      en: "You can still open the store on the station, but only some leads come straight to the cargo lock. Everything else goes up by rocket.",
      butir: {
        id: [
          "Buka halaman 2 di kategori Cables. Yang tiba dalam kira-kira 1 menit: Rack cord, Power patch lead, Network patch lead, dan Coolant hose.",
          "Untuk listrik, beli Power patch lead, bukan Power lead. Dua kabel itu sering tertukar, dan yang kedua tidak diantar ke station.",
          "Menunggu di Desert Hall sampai penerbangan berikutnya: Long network lead dan Fiber lead.",
          "Network patch lead panjangnya 8 studs, Long network lead 24 studs. Kirim yang panjang lebih dulu kalau rack-mu jauh dari switch.",
          "Pallet yang bisa kamu pesan untuk roket hanya truss, solar wing, radiator, server module, server, dan pallet klien, kata seorang pemain. Kabel panjang tidak perlu pallet sendiri: kabelnya ikut penerbangan berikutnya.",
          "Pallet jack dan forklift tidak bisa dibawa ke station, juga sesudah New Year Update, kata beberapa pemain. Pindahkan server satu per satu, atau serahkan ke Astronaut. Di station ada Hand Cart: seorang pemain memakainya untuk kabel, dan pemain lain tidak bisa menaruh server di atasnya.",
        ],
        en: [
          "Open page 2 of the Cables category. These arrive in about 1 minute: Rack cord, Power patch lead, Network patch lead and Coolant hose.",
          "For power, buy the Power patch lead, not the Power lead. The two are easy to mix up, and the second one is not delivered to the station.",
          "These wait at the Desert Hall for your next flight: Long network lead and Fiber lead.",
          "A Network patch lead is 8 studs long and a Long network lead 24. Send the long ones up early if a rack sits far from the switch.",
          "The only pallets you can order for the rocket are trusses, solar wings, radiators, server modules, servers and client pallets, one player says. Long leads need no pallet of their own: they come along on the next flight.",
          "You cannot bring a pallet jack or forklift to the station, not even since the New Year Update, several players say. Move the servers one by one, or leave it to Astronauts. There is a Hand Cart up there: one player uses it for cables, and another could not put servers on it.",
        ],
      },
      foto: [
        g("station-store", "Rigstock dibuka dari station. Lingkaran merah dari pemain: kabel yang tiba dalam 1 menit", "Rigstock opened from the station. The red circles are the player's: leads that arrive in 1 minute", true),
      ],
    },
    {
      nama: t("Station yang sudah penuh", "A full station"),
      id: "Ukuran akhirnya adalah hub dan 6 can. Lebih dari itu tidak bisa, dan station kedua juga tidak bisa, kata beberapa pemain.",
      en: "The final size is the hub and 6 cans. You cannot go past that or build a second station, several players say.",
      butir: {
        id: [
          "6 can, 48 rack, dan 192 server. Compute-nya kira-kira 98.3M TF, 4 kali Desert Hall yang penuh.",
          "18 solar wing dan 12 radiator, dengan 1,152 kW untuk listrik dan pembuangan panas. Semuanya terpakai kira-kira 1,100 kW.",
          "Truss-nya 6, termasuk 2 dari core kit. Truss atau server module lebih dari itu hanya menunggu di WAITING. Sejak New Year Update daftar part-nya menulis \"No more fit: full size\".",
          "Menurut hitungan kami, totalnya 78 pallet: 54 pallet part dan 24 pallet server. Dengan 8 pallet sekali terbang, paling sedikit 10 penerbangan. Kenyataannya seorang pemain butuh 12, dan pemain lain 17 karena membawa lebih sedikit.",
          "Biayanya menurut hitungan yang sama: part $564B termasuk core kit, ditambah $902.4B untuk 188 server siap pakai. Jadi kira-kira $1.47T, belum termasuk bahan bakar, refurbish, dan upah.",
        ],
        en: [
          "6 cans, 48 racks and 192 servers. Compute is about 98.3M TF, 4 times a full Desert Hall.",
          "18 solar wings and 12 radiators, with 1,152 kW of power and of heat shedding. A full station uses about 1,100 kW of it.",
          "It takes 6 trusses, including the 2 from the core kit. Any truss or server module beyond that just sits under WAITING. Since the New Year Update the parts list says \"No more fit: full size\".",
          "By our count it is 78 pallets in all: 54 of parts and 24 of servers. At 8 pallets a flight that is 10 flights at the very least. In practice one player needed 12, and another 17 because they carried fewer.",
          "The cost by the same count: $564B for parts, core kit included, plus $902.4B for 188 ready-built servers. That makes about $1.47T before fuel, refurbishing and wages.",
        ],
      },
      foto: [
        g("station-map", "Papan station: 3 dari 6 can sudah jadi, semua wing dan radiator terbuka", "The station board: 3 of 6 cans are done, with every wing and radiator open", true),
        g("station-full", "Station penuh: keenam can terisi, listrik dan panas di 1,100 dari 1,152 kW", "A full station: all six cans filled, power and heat at 1,100 of 1,152 kW"),
        g("station-corridor", "Lorong di dalam station", "The corridor inside the station", true),
      ],
    },
    {
      nama: t("Pendapatan station penuh", "What a full station earns"),
      id: "Dengan station, Desert Hall, dan Big Warehouse yang semuanya penuh, layar pemain menunjukkan 126.7M TF. Pendapatannya bergantung pada AI model dan grade-nya.",
      en: "With the station, Desert Hall and Big Warehouse all full, players' screens show 126.7M TF. What it earns depends on your AI model and its grade.",
      butir: {
        id: [
          "Starmind (Gen 10) dengan grade B: sedikit di bawah $10B per menit. Dengan grade A sekitar $10.9B menurut hitungan kami.",
          "Galaxy Brain (Gen 11) dengan grade B: $19.8B per menit. Seorang pemain merinci: station $15.3B, Desert Hall $3.8B, dan Big Warehouse $479M.",
          "Galaxy Brain dengan grade A: $21.7B per menit.",
          "Ada juga layar dengan $42.6B atau $43.5B per menit. Itu kira-kira 2x dari angka di atas, jadi kemungkinan besar ada pengganda 2x yang aktif.",
          "Sesudah semuanya penuh, yang tersisa adalah contract, launch letters dari klien, dan menunggu update berikutnya, kata beberapa pemain.",
        ],
        en: [
          "Starmind (Gen 10) with a B: just under $10B a minute. With an A it is about $10.9B by our count.",
          "Galaxy Brain (Gen 11) with a B: $19.8B a minute. One player lists the parts: station $15.3B, Desert Hall $3.8B and Big Warehouse $479M.",
          "Galaxy Brain with an A: $21.7B a minute.",
          "There are also screens with $42.6B or $43.5B a minute. That is about 2x the number above, so a 2x multiplier was most likely active.",
          "Once everything is full, what is left is contracts, launch letters from clients and waiting for the next update, several players say.",
        ],
      },
      foto: [g("galaxy-brain-a", "Galaxy Brain dengan grade A: 6,920 Smarts dan $21.7B per menit", "Galaxy Brain with an A grade: 6,920 Smarts and $21.7B a minute")],
    },
    {
      nama: t("Server di can ke-6 tidak mau menyala", "The servers in can 6 will not start"),
      id: "Beberapa pemain mendapat peringatan listrik atau panas waktu mengisi can terakhir. Belum ada solusi yang terbukti, tapi periksa ini dulu.",
      en: "Several players got a power or heat warning while filling the last can. There is no proven fix, but check these first.",
      langkah: {
        id: [
          "Hitung solar wing dan radiator di papan station: harus 18 dan 12, dan semuanya sudah terbuka.",
          "Dengan 5 can penuh, HUD menunjukkan kira-kira 80%. Itu normal, dan can ke-6 masih muat.",
          "Nyalakan server can ke-6. Dengan semuanya terbuka, angkanya berhenti di 95%, jadi masih di bawah batas.",
        ],
        en: [
          "Count the solar wings and radiators on the station board: it should be 18 and 12, all of them open.",
          "With 5 full cans the HUD shows about 80%. That is normal, and can 6 still fits.",
          "Switch on the servers in can 6. With everything open the number stops at 95%, so you stay under the limit.",
        ],
      },
    },
    {
      nama: t("Melatih Starmind", "Training Starmind"),
      id: "Starmind adalah Gen 10, dan hanya bisa dilatih di station.",
      en: "Starmind is Gen 10, and it can only be trained on the station.",
      butir: {
        id: [
          "Makin banyak server di orbit, makin cepat. Tulisan di layarnya: \"More servers train Starmind faster\".",
          "Contoh dari pemain: masih 10 jam di 10.5%, dan pemain dengan lebih banyak server masih 3 jam 30 menit di 44.6%.",
          "Hasil grade B: 6,600 Smarts dan bayaran $78 per TF, dengan 3 dari 5 tes lulus. Omnimind (Gen 9) membayar $72. Mulai dari 5,980 atau 6,000 tidak ada bedanya.",
          "Hasil grade A: 6,620 Smarts dan $85.80 per TF.",
        ],
        en: [
          "The more servers you have in orbit, the faster it goes. The screen says \"More servers train Starmind faster\".",
          "Examples from players: 10 hours left at 10.5%, and 3 hours 30 minutes left at 44.6% for someone with more servers.",
          "A grade B result: 6,600 Smarts and $78 per TF, with 3 of 5 tests passed. Omnimind (Gen 9) pays $72. Starting from 5,980 or 6,000 makes no difference.",
          "A grade A result: 6,620 Smarts and $85.80 per TF.",
        ],
      },
      foto: [g("starmind-result", "Layar hasil Starmind: 6,600 Smarts, grade B, $78 per TF", "The Starmind result screen: 6,600 Smarts, grade B, $78 per TF")],
    },
    {
      nama: t("Tanda yang membingungkan di station penuh", "Confusing signs on a full station"),
      id: "Tiga hal ini sering ditanyakan, dan menurut jawaban di chat ketiganya tidak perlu dikhawatirkan.",
      en: "Three things players often ask about. Going by the answers in the chat, none of them is a problem.",
      butir: {
        id: [
          "Kartunya masih meminta 24 pallet server dan menulis 48 rack kosong. Pemain yang station-nya sudah penuh juga melihatnya. Kalau 192 server-mu sudah menyala, abaikan saja, kata beberapa pemain. Per 31 Desember kartu ini masih muncul.",
          "Listrik dan panas berwarna merah di 95%. Itu normal kalau semua can penuh, dan server-nya baru kepanasan di atas 100%, kata beberapa pemain. Kalau belum penuh, cek apakah masih ada wing atau radiator yang terlipat.",
          "Hitung mundur di spanduk Space Data Center. Itu hanya untuk acaranya di Roblox, kata moderator. Station-mu tidak hilang.",
        ],
        en: [
          "The card still asks for 24 pallets of servers and says 48 racks are empty. Players with a full station see it too. If all 192 servers are running, just ignore it, several players say. As of 31 December the card is still there.",
          "Power and heat turn red at 95%. That is normal once every can is full, and servers only overheat above 100%, several players say. If yours is not full yet, check for a wing or radiator that is still folded.",
          "The countdown on the Space Data Center banner. It is only for the event on Roblox, a moderator says. Your station stays.",
        ],
      },
      foto: [g("servers-card", "Kartu yang tetap meminta 24 pallet server", "The card that keeps asking for 24 pallets of servers")],
    },
    {
      nama: t("Grade A untuk Gen 10 dan 11", "An A grade on Gen 10 and 11"),
      id: "Bisa. Layar pemain sudah menunjukkan keduanya: Starmind A dengan 6,620 Smarts dan Galaxy Brain A dengan 6,920 Smarts. Gangguannya muncul di 2 menit terakhir, seperti di Gen lain, dan kamu punya kira-kira 30 detik.",
      en: "Yes, you can. Players' screens now show both: a Starmind A at 6,620 Smarts and a Galaxy Brain A at 6,920. The fault comes in the last 2 minutes, as on the other gens, and you have about 30 seconds.",
      butir: {
        id: [
          "Sejak New Year Update (31 Desember) grade A bisa didapat di luar angkasa, kata developer. Kami belum melihat layar pemain yang mendapatkannya di station sesudah update itu.",
          "Sebelum update itu, beberapa pemain hanya berhasil dengan berdiri di Desert Hall. Banyak yang menunggu di station tidak melihat gangguan apa pun dan mendapat B.",
          "Pilih satu tempat sebelum hitungannya mencapai 2 menit, lalu jangan pindah. Menurut seorang pemain, gangguannya muncul di tempat kamu berada saat itu.",
          "Layar tidak selalu mengumumkan gangguannya. Di Desert Hall, baris yang mati di panel listrik HUD menunjukkan tempatnya, lihat halaman Training & Income. Di station, panel itu menampilkan can, bukan baris.",
        ],
        en: [
          "Since the New Year Update (31 December) you can get an A in space, the developers say. We have not yet seen a screen from a player who got one on the station after that update.",
          "Before it, several players only managed it by standing in the Desert Hall. Many who waited on the station saw no fault at all and got a B.",
          "Pick one place before the timer reaches 2 minutes, then stay there. One player says the fault appears wherever you are at that moment.",
          "The screen does not always announce the fault. In the Desert Hall, the row that goes dark on the HUD power panel shows where it is, see the Training & Income page. On the station that panel shows cans, not rows.",
        ],
      },
    },
    {
      nama: t("Sesudah Starmind: Galaxy Brain (Gen 11)", "After Starmind: Galaxy Brain (Gen 11)"),
      id: "Galaxy Brain adalah AI model terakhir untuk saat ini. Bayarannya 2 kali lipat Starmind, jadi mulai latih begitu Starmind selesai.",
      en: "Galaxy Brain is the last AI model for now. It pays 2 times as much as Starmind, so start it as soon as Starmind is done.",
      butir: {
        id: [
          "Hasil grade B: 6,900 Smarts dan $156 per TF. Grade A: 6,920 Smarts dan kira-kira $171 per TF.",
          "Lamanya bergantung pada compute-mu. Satu layar menulis 12 jam 57 menit dengan 77.3M TF.",
          "Menurut hitungan kami itu kira-kira 1 miliar TF-hour. Jadi 30M TF butuh kira-kira 33 jam, 44M 23 jam, dan 126M 8 jam.",
          "Selama training, pendapatanmu turun kira-kira separuh. Seorang pemain turun dari $9.82B ke $4.9B per menit.",
          "Grade-nya tidak bisa diulang, dan belum ada Gen 12. Jadi pastikan kamu ada di game waktu training-nya selesai.",
        ],
        en: [
          "A grade B result: 6,900 Smarts and $156 per TF. Grade A: 6,920 Smarts and about $171 per TF.",
          "How long it takes depends on your compute. One screen says 12 hours 57 minutes with 77.3M TF.",
          "By our count that is about 1 billion TF-hours. So 30M TF needs about 33 hours, 44M 23 hours and 126M 8 hours.",
          "While it trains, your income drops by about half. One player went from $9.82B to $4.9B a minute.",
          "You cannot redo the grade, and there is no Gen 12 yet. So make sure you are in the game when training ends.",
        ],
      },
      foto: [
        g("galaxy-brain-start", "Sebelum melatih Galaxy Brain: 12 jam 57 menit dan $156 per TF", "Before training Galaxy Brain: 12 hours 57 minutes and $156 per TF"),
        g("galaxy-brain-result", "Hasil Galaxy Brain grade B: 6,900 Smarts", "A grade B Galaxy Brain: 6,900 Smarts"),
      ],
    },
    {
      nama: t("Pendapatan terlihat turun", "Income looks lower"),
      id: "Gedungmu di bumi tetap menghasilkan selama kamu di station, dan jumlahnya juga ditulis terpisah sebagai \"2 sites, away\". Kalau pendapatanmu turun, periksa upah engineer, contract, dan training yang sedang jalan.",
      en: "Your buildings on Earth keep earning while you are on the station, and their share is also shown separately as \"2 sites, away\". If your income drops, check engineer wages, contracts and any training that is running.",
    },
  ],
};
