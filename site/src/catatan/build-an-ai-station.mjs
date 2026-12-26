// Halaman "Space Data Center" di panduan Build an AI: core kit, can, wing, radiator, Corbel Z8, crew capsule, Starmind.
// Bahan: layar game di screenshot dan klip pemain dari #community-help Discord resminya, 26 Desember 2026. Jumlah truss dan
// biaya station penuh adalah hitungan kami dari angka di layar, dan ditulis begitu di teksnya.
import { g, t } from "./build-an-ai-gambar.mjs";

export const station = {
  judul: t("Panduan Space Data Center", "Space Data Center guide"),
  ket: t(
    "Membangun data center di orbit untuk melatih Starmind (Gen 10): apa yang dikirim lebih dulu, kebutuhan tiap can, dan cara naik ke sana. Angkanya dari layar game di screenshot pemain, 26 Desember 2026.",
    "Building a data center in orbit to train Starmind (Gen 10): what to send first, what each can needs, and how to get up there. The numbers come from game screens in player screenshots, 26 December 2026.",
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
          "Station-nya berdiri kira-kira satu menit sesudah cargo dilepas. Ke-4 server menunggu di cargo lock dan kamu pasang sendiri.",
          "Glider hanya membawa 5 pallet, jadi pakai Standard stage untuk penerbangan ini kalau mau selesai sekali jalan.",
        ],
        en: [
          "It holds 2 trusses, 2 solar wings, 1 radiator and 3 server modules.",
          "You get the hub, the airlock, one can of racks and 4 servers.",
          "The station stands about a minute after the cargo is released. The 4 servers wait in the cargo lock and you rack them yourself.",
          "The Glider carries only 5 pallets, so use the Standard stage for this flight if you want it done in one go.",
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
          "Kru tidak bisa ikut, jadi semua pekerjaan di station kamu lakukan sendiri.",
          "Jatuh dari station tidak masalah. Kamu ditarik kembali.",
        ],
        en: [
          "The capsule appears only after the core kit has reached orbit. An empty flight, or one with only client pallets, does not bring it.",
          "The rocket that carries your cargo does not take you along.",
          "Your crew cannot come, so you do all the work on the station yourself.",
          "Falling off the station is harmless. You are pulled back.",
        ],
      },
      foto: [g("crew-capsule", "Crew capsule di sebelah launch tower", "The crew capsule next to the launch tower")],
    },
    {
      nama: t("Kalau kapsul mengembalikanmu ke bumi", "If the capsule sends you back to Earth"),
      id: "Sekitar sepuluh pemain melaporkannya pada hari update. Belum ada cara yang terbukti selalu berhasil.",
      en: "About ten players reported this on the day of the update. No fix is proven to work every time.",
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
        ],
        en: [
          "3 server modules make one can.",
          "3 solar wings for its power and 2 radiators to shed its heat.",
          "1 truss as the place for the next can. \"No free place: a truss first\" means that truss is missing.",
          "4 pallets of servers, with 8 Corbel Z8 on each.",
          "That is 13 pallets for every new can, by our count.",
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
          "Muat ke payload bay seperti cargo lain, lalu terbangkan.",
          "Di station, ambil dari cargo lock dan pasang di rack.",
        ],
        en: [
          "Order Corbel Z8 in Rigstock. Buy in eights so the pallets are full.",
          "Pick them up at the dock or on the lot near the engine test site.",
          "Load them into the payload bay like any other cargo and fly them.",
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
        ],
        en: [
          "6 cans, 48 racks and 192 servers.",
          "18 solar wings and 12 radiators, with 1152 kW of power and of heat shedding.",
          "Compute is about 98.3M TF, one player says. That matches the numbers on other players' screens.",
          "By our count that is 7 trusses and 79 pallets. At 8 pallets a flight that is about 10 flights. With the Glider it is about 16.",
          "The station parts come to about $569B by the same count, before servers, fuel and refurbishing.",
        ],
      },
      foto: [
        g("station-map", "Papan station: 3 dari 6 can sudah jadi, semua wing dan radiator terbuka", "The station board: 3 of 6 cans are done, with every wing and radiator open", true),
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
          "Gen 10 adalah yang tertinggi saat ini, per 26 Desember 2026.",
          "Cara mendapat grade A untuk Starmind belum diketahui.",
        ],
        en: [
          "The more servers you have in orbit, the faster it goes. The screen says \"More servers train Starmind faster\".",
          "Examples from players: 10 hours left at 10.5%, and 3 hours 30 minutes left at 44.6% for someone with more servers.",
          "Gen 10 is the highest for now, as of 26 December 2026.",
          "Nobody has worked out how to get an A grade for Starmind yet.",
        ],
      },
    },
    {
      nama: t("Pendapatan terlihat turun", "Income looks lower"),
      id: "Gedungmu di bumi tetap menghasilkan selama kamu di station, dan jumlahnya juga ditulis terpisah sebagai \"2 sites, away\". Kalau pendapatanmu turun, periksa upah engineer, contract, dan training yang sedang jalan.",
      en: "Your buildings on Earth keep earning while you are on the station, and their share is also shown separately as \"2 sites, away\". If your income drops, check engineer wages, contracts and any training that is running.",
    },
  ],
};
