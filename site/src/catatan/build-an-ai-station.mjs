// Halaman "Space Data Center" di panduan Build an AI: core kit, can, wing, radiator, Corbel Z8, crew capsule, Starmind.
// Bahan: layar game di screenshot dan klip pemain dari #community-help Discord resminya, 26 Desember 2026. Jumlah truss dan
// biaya station penuh adalah hitungan kami dari angka di layar, dan ditulis begitu di teksnya.
// Astronaut, rack yang kembali, dan grade A Gen 10-11: #announcements, 31 Desember 2026 (New Year Update).
import { g, t } from "./build-an-ai-gambar.mjs";

export const station = {
  judul: t("Panduan Space Data Center", "Space Data Center guide"),
  ket: t(
    "Membangun data center di orbit untuk melatih Starmind (Gen 10): apa yang dikirim lebih dulu, kebutuhan tiap can, dan cara naik ke sana. Angkanya dari layar game di screenshot pemain, 26 sampai 28 Desember 2026.",
    "Building a data center in orbit to train Starmind (Gen 10): what to send first, what each can needs, and how to get up there. The numbers come from game screens in player screenshots, 26 to 28 December 2026.",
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
          "Sejak New Year Update kamu bisa merekrut Astronaut di tab CREW. Mereka memasang rack, kabel, dan menyalakan server di station. Sebelumnya semua itu harus kamu kerjakan sendiri.",
          "Jatuh dari station tidak masalah. Kamu ditarik kembali.",
        ],
        en: [
          "The capsule appears only after the core kit has reached orbit. An empty flight, or one with only client pallets, does not bring it.",
          "The rocket that carries your cargo does not take you along.",
          "Since the New Year Update you can hire Astronauts on the CREW tab. They rack, cable and start servers on the station. Before that you had to do all of it yourself.",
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
      nama: t("Kabel dan alat di station", "Cables and tools on the station"),
      id: "Toko tetap bisa dibuka di station, tapi yang diantar langsung ke cargo lock hanya kabel tertentu. Sisanya ikut roket.",
      en: "You can still open the store on the station, but only some leads come straight to the cargo lock. Everything else goes up by rocket.",
      butir: {
        id: [
          "Buka halaman 2 di kategori Cables. Yang tiba dalam kira-kira 1 menit: Rack cord, Power patch lead, Network patch lead, dan Coolant hose.",
          "Untuk listrik, beli Power patch lead, bukan Power lead. Dua kabel itu sering tertukar, dan yang kedua tidak diantar ke station.",
          "Menunggu di Desert Hall sampai penerbangan berikutnya: Long network lead dan Fiber lead.",
          "Network patch lead panjangnya 8 studs, Long network lead 24 studs. Kirim yang panjang lebih dulu kalau rack-mu jauh dari switch.",
          "Pallet jack tidak bisa dibawa ke station, kata beberapa pemain. Server dipindahkan satu per satu dengan tangan. Di station ada Hand Cart: seorang pemain memakainya untuk kabel, dan pemain lain tidak bisa menaruh server di atasnya.",
        ],
        en: [
          "Open page 2 of the Cables category. These arrive in about 1 minute: Rack cord, Power patch lead, Network patch lead and Coolant hose.",
          "For power, buy the Power patch lead, not the Power lead. The two are easy to mix up, and the second one is not delivered to the station.",
          "These wait at the Desert Hall for your next flight: Long network lead and Fiber lead.",
          "A Network patch lead is 8 studs long and a Long network lead 24. Send the long ones up early if a rack sits far from the switch.",
          "You cannot bring a pallet jack to the station, several players say. You move the servers one by one by hand. There is a Hand Cart up there: one player uses it for cables, and another could not put servers on it.",
        ],
      },
      foto: [
        g("station-store", "Rigstock dibuka dari station. Lingkaran merah dari pemain: kabel yang tiba dalam 1 menit", "Rigstock opened from the station. The red circles are the player's: leads that arrive in 1 minute", true),
      ],
    },
    {
      nama: t("Station yang sudah penuh", "A full station"),
      id: "Papan \"Your station\" di dalam station menunjukkan ukuran akhirnya: hub dan 6 bagian.",
      en: "The \"Your station\" board inside the station shows the final size: the hub and 6 sections.",
      butir: {
        id: [
          "6 can, 48 rack, dan 192 server.",
          "18 solar wing dan 12 radiator, dengan 1152 kW untuk listrik dan pembuangan panas.",
          "Compute-nya kira-kira 98.3M TF, kata seorang pemain. Itu cocok dengan angka di layar pemain lain.",
          "Menurut hitungan kami, itu 7 truss dan 79 pallet. Dengan 8 pallet sekali terbang, kira-kira 10 penerbangan. Dengan Glider kira-kira 16.",
          "Part station-nya kira-kira $569B menurut hitungan yang sama, belum termasuk server, bahan bakar, dan refurbish.",
          "Pendapatan: layar seorang pemain dengan station penuh menunjukkan 126M TF, sudah termasuk gedung di bumi, dan $42.6B per menit. Itu jauh di atas angka di bawah, jadi kemungkinan ada boost yang aktif.",
          "Sesudah Galaxy Brain selesai, dua pemain mendapat $18.6B dan $19.8B per menit. Salah satunya merinci: station $15.3B, Desert Hall $3.8B, dan Big Warehouse $479M.",
          "Menurut beberapa pemain trussnya 6, bukan 7. Truss yang berlebih cuma tertulis WAITING dan tidak dipakai.",
        ],
        en: [
          "6 cans, 48 racks and 192 servers.",
          "18 solar wings and 12 radiators, with 1152 kW of power and of heat shedding.",
          "Compute is about 98.3M TF, one player says. That matches the numbers on other players' screens.",
          "By our count that is 7 trusses and 79 pallets. At 8 pallets a flight that is about 10 flights. With the Glider it is about 16.",
          "The station parts come to about $569B by the same count, before servers, fuel and refurbishing.",
          "Income: the screen of one player with a full station shows 126M TF, buildings on Earth included, and $42.6B a minute. That is far above the numbers below, so a boost was probably running.",
          "With Galaxy Brain finished, two players earn $18.6B and $19.8B a minute. One of them lists the parts: station $15.3B, Desert Hall $3.8B and Big Warehouse $479M.",
          "Several players say it takes 6 trusses, not 7. Extra trusses just say WAITING and are not used.",
        ],
      },
      foto: [
        g("station-map", "Papan station: 3 dari 6 can sudah jadi, semua wing dan radiator terbuka", "The station board: 3 of 6 cans are done, with every wing and radiator open", true),
        g("station-full", "Station penuh: keenam can terisi, listrik dan panas di 1,100 dari 1,152 kW", "A full station: all six cans filled, power and heat at 1,100 of 1,152 kW"),
        g("station-corridor", "Lorong di dalam station", "The corridor inside the station", true),
      ],
    },
    {
      nama: t("Melatih Starmind", "Training Starmind"),
      id: "Starmind adalah Gen 10, dan hanya bisa dilatih di station.",
      en: "Starmind is Gen 10, and it can only be trained on the station.",
      butir: {
        id: [
          "Makin banyak server di orbit, makin cepat. Tulisan di layarnya: \"More servers train Starmind faster\".",
          "Contoh dari pemain: masih 10 jam di 10.5%, dan pemain dengan lebih banyak server masih 3 jam 30 menit di 44.6%.",
          "Hasil grade B: 6,600 Smarts dan bayaran $78 per TF. Omnimind (Gen 9) membayar $72. Mulai dari 5,980 atau 6,000 tidak ada bedanya.",
          "Dua layar hasil yang kami lihat sama-sama grade B, dengan 3 dari 5 tes lulus.",
        ],
        en: [
          "The more servers you have in orbit, the faster it goes. The screen says \"More servers train Starmind faster\".",
          "Examples from players: 10 hours left at 10.5%, and 3 hours 30 minutes left at 44.6% for someone with more servers.",
          "A grade B result: 6,600 Smarts and $78 per TF. Omnimind (Gen 9) pays $72. Starting from 5,980 or 6,000 makes no difference.",
          "Both result screens we have seen are grade B, with 3 of 5 tests passed.",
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
          "Kartunya masih meminta 24 pallet server dan menulis 48 rack kosong. Pemain yang station-nya sudah penuh juga melihatnya. Kalau 192 server-mu sudah menyala, abaikan saja, saran seorang pemain.",
          "Listrik dan panas berwarna merah di 95%. Itu normal kalau semua can penuh. Kalau belum penuh, cek apakah masih ada wing atau radiator yang terlipat.",
          "Hitung mundur di spanduk Space Data Center. Itu hanya untuk acaranya di Roblox, kata moderator. Station-mu tidak hilang.",
        ],
        en: [
          "The card still asks for 24 pallets of servers and says 48 racks are empty. Players with a full station see it too. If all 192 servers are running, just ignore it, one player advises.",
          "Power and heat turn red at 95%. That is normal once every can is full. If yours is not full yet, check for a wing or radiator that is still folded.",
          "The countdown on the Space Data Center banner. It is only for the event on Roblox, a moderator says. Your station stays.",
        ],
      },
      foto: [g("servers-card", "Kartu yang tetap meminta 24 pallet server", "The card that keeps asking for 24 pallets of servers")],
    },
    {
      nama: t("Grade A untuk Starmind", "An A grade for Starmind"),
      id: "Bisa, kata developer di New Year Update (31 Desember): Gen 10 dan 11 sekarang bisa mendapat A di luar angkasa. Catatan di bawah dari sebelum update itu. Waktu itu satu layar menunjukkan 6,620 Smarts sesudah Starmind selesai, sedangkan grade B berakhir di 6,600. Huruf A-nya sendiri belum kami lihat.",
      en: "Yes, the developers say in the New Year Update (31 December): Gen 10 and 11 can get an A in space now. The notes below are from before that update. Back then one screen showed 6,620 Smarts after Starmind finished, while a grade B ends at 6,600. We have not seen the letter A itself.",
      butir: {
        id: [
          "Selisih 20 itu sama seperti di Omnimind: 5,980 untuk B dan 6,000 untuk A.",
          "Pemain dengan 6,620 bilang gangguannya kadang tidak ditulis di layar. Jadi berkelilinglah dan cari sendiri.",
          "Banyak pemain lain online sampai selesai, tidak melihat gangguan apa pun, dan tetap mendapat B, juga yang sedang di station.",
          "Saran dari dua pemain: tunggu 2 menit terakhir, lalu cari kabel yang lepas atau breaker yang turun. Waktunya 30 detik. Yang satu menyarankan menunggu di station, tapi itu tebakannya.",
          "Yang pasti, training-nya punya \"FINAL STRETCH\" dengan hitungan mundur seperti Gen lain. Jadi masuklah ke game sebelum itu mulai.",
        ],
        en: [
          "Omnimind has the same gap of 20: 5,980 for a B and 6,000 for an A.",
          "The player with 6,620 says the screen does not always announce the fault. So walk around and look for it yourself.",
          "Many other players stayed online to the end, saw no fault at all and still got a B, including some who were on the station.",
          "Advice from two players: wait for the last 2 minutes, then look for a loose cable or a tripped breaker. You have 30 seconds. One of them says to wait on the station, but that is a guess.",
          "What is certain is that the run has a \"FINAL STRETCH\" with a countdown, like the other gens. So be in the game before it starts.",
        ],
      },
    },
    {
      nama: t("Sesudah Starmind: Galaxy Brain (Gen 11)", "After Starmind: Galaxy Brain (Gen 11)"),
      id: "Pengumuman update-nya hanya menyebut Gen 10, tapi di layar beberapa pemain sudah ada Gen 11 bernama Galaxy Brain.",
      en: "The update announcement only mentions Gen 10, but several players' screens already show a Gen 11 called Galaxy Brain.",
      butir: {
        id: [
          "Training-nya lebih lama. Tiga layar pemain: 15.8% dengan sisa 18 jam 4 menit, 18.2% dengan sisa 10 jam 35 menit, dan 38.5% dengan sisa 22 jam 21 menit.",
          "Sisa waktunya berbeda-beda, kemungkinan karena jumlah server tiap pemain juga berbeda.",
          "Hasil grade B: 6,900 Smarts. Bayarannya kira-kira $156 per TF menurut hitungan kami, 2 kali lipat Starmind.",
          "Selama training, pendapatanmu turun kira-kira separuh. Seorang pemain turun dari $9.82B ke $4.9B per menit.",
          "Grade A belum pernah kami lihat di Gen 11, sampai 28 Desember. Sejak New Year Update, developer bilang grade A bisa didapat.",
        ],
        en: [
          "It trains longer. Three players' screens: 15.8% with 18 hours 4 minutes left, 18.2% with 10 hours 35 minutes left, and 38.5% with 22 hours 21 minutes left.",
          "The time left varies, most likely because each player has a different number of servers.",
          "A grade B result: 6,900 Smarts. It pays about $156 per TF by our count, 2 times as much as Starmind.",
          "While it trains, your income drops by about half. One player went from $9.82B to $4.9B a minute.",
          "We have not seen an A grade for Gen 11, as of 28 December. Since the New Year Update, the developers say you can get one.",
        ],
      },
      foto: [
        g("galaxy-brain-result", "Hasil Galaxy Brain grade B: 6,900 Smarts", "A grade B Galaxy Brain: 6,900 Smarts"),
        g("galaxy-brain-run", "Galaxy Brain di 38.5% di layar seorang pemain", "Galaxy Brain at 38.5% on a player's screen"),
      ],
    },
    {
      nama: t("Pendapatan terlihat turun", "Income looks lower"),
      id: "Gedungmu di bumi tetap menghasilkan selama kamu di station, dan jumlahnya juga ditulis terpisah sebagai \"2 sites, away\". Kalau pendapatanmu turun, periksa upah engineer, contract, dan training yang sedang jalan.",
      en: "Your buildings on Earth keep earning while you are on the station, and their share is also shown separately as \"2 sites, away\". If your income drops, check engineer wages, contracts and any training that is running.",
    },
  ],
};
