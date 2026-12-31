// Halaman "Rocket Program" di panduan Build an AI. Bahan: layar game di screenshot dan klip pemain dari #community-help
// Discord resminya (25 sampai 31 Desember 2026) dan catatan update resmi 19, 21, 24, dan 26 Desember. Yang cuma dari
// obrolan pemain disebut begitu. Harga supplier berbeda di tiap permainan, jadi tak ada daftar "supplier terbaik".
import { g, t } from "./build-an-ai-gambar.mjs";

export const roket = {
  judul: t("Panduan Rocket Program", "Rocket Program guide"),
  ket: t(
    "Dari lahan kosong sampai roket yang siap terbang: desain tiap section, engineer, supplier, flight computer, dan cara menurunkan Risk. Angkanya dari layar game di screenshot pemain, 25 sampai 31 Desember 2026.",
    "From an empty lot to a rocket that is ready to fly: the design of every section, engineers, suppliers, flight computers and how to lower Risk. The numbers come from game screens in player screenshots from 25 to 31 December 2026.",
  ),
  baris: [
    {
      nama: t("Urutan kerjanya", "The order of work"),
      id: "Semua diatur dari papan ROCKET PROGRAM, yang punya lima tab: Board, Suppliers, Readiness, Reports, dan Flights.",
      en: "Everything runs from the ROCKET PROGRAM board, which has five tabs: Board, Suppliers, Readiness, Reports and Flights.",
      langkah: {
        id: [
          "Latih Hivemind (Gen 8) dan buka Desert Hall, lalu beli lahan di belakangnya. Arlo menggambar rancangannya dan Bedrock Builders yang membangun.",
          "Rekrut Rhea Calder di lantai 3 Desert Hall, di ujung koridor sebelah lift. Sesudah itu rekrut engineer dari tab CREW, paling banyak 12.",
          "Pilih satu supplier untuk tiap bahan: Carbon, Superalloy, Titanium, dan Wiring.",
          "Pesan keenam section dari tab Board. Pilih desainnya sebelum pengerjaannya dimulai.",
          "Rakit 3 server node dengan tangan, lalu pasang di avionics ring sebagai flight computer.",
          "Periksa tiap section dan uji mesinnya di test stand, sampai Risk-nya Low.",
          "Gulung roketnya ke pad dan lakukan static fire sampai lolos.",
          "Bawa roketnya masuk lagi untuk diisi cargo. Langkah ini dan seterusnya ada di halaman Launch & Landing.",
        ],
        en: [
          "Train Hivemind (Gen 8) and open your Desert Hall, then buy the land behind it. Arlo draws the plans and Bedrock Builders build it.",
          "Hire Rhea Calder on floor 3 of the Desert Hall, at the end of the corridor by the lift. Then hire engineers on the CREW tab, 12 at most.",
          "Pick one supplier for each material: Carbon, Superalloy, Titanium and Wiring.",
          "Order all six sections from the Board tab. Choose each design before work on it starts.",
          "Build 3 server nodes by hand and fit them in the avionics ring as flight computers.",
          "Inspect every section and test the engines on the test stand until Risk is Low.",
          "Roll the rocket out to the pad and run static fires until one passes.",
          "Bring the rocket back in to load cargo. That step and everything after it is on the Launch & Landing page.",
        ],
      },
      foto: [g("board", "Tab Board: enam section di kanan, tombol test stand dan pad di kiri bawah", "The Board tab: six sections on the right, the test stand and pad buttons at the bottom left", true), g("assembly-building", "Assembly building, tempat keenam section dirakit", "The assembly building, where the six sections are put together", true)],
    },
    {
      nama: t("Membangun launch range", "Building the launch range"),
      id: "Lahannya $50B, lalu ada enam tahap bangunan dari Bedrock Builders. Gamenya menulis totalnya: bahan $175B, belum termasuk upah.",
      en: "The land is $50B, followed by six building stages from Bedrock Builders. The game gives the total: $175B of materials, before wages.",
      langkah: {
        id: [
          "Road and grading: $10B, 30 menit.",
          "Assembly building: $40B, 2 jam.",
          "Test stand: $25B, 1 jam 30 menit.",
          "Launch mount and tower: $50B, 3 jam.",
          "Tank farm: $30B, 2 jam.",
          "Launch control: $20B, 1 jam 30 menit.",
        ],
        en: [
          "Road and grading: $10B, 30 minutes.",
          "Assembly building: $40B, 2 hours.",
          "Test stand: $25B, 1 hour 30 minutes.",
          "Launch mount and tower: $50B, 3 hours.",
          "Tank farm: $30B, 2 hours.",
          "Launch control: $20B, 1 hour 30 minutes.",
        ],
      },
      butir: {
        id: [
          "Itu waktu dengan 4 pekerja, jadi totalnya 10 jam 30 menit. Upahnya kira-kira $63B, tertulis di layarnya.",
          "Pekerja lebih banyak mempercepatnya, tapi upahnya naik. Seorang pemain membayar 271B untuk keenam tahap.",
        ],
        en: [
          "Those are the times with 4 workers, so 10 hours 30 minutes in all. Wages are about $63B, as the screen says.",
          "More workers speed it up, but wages go up too. One player paid 271B for all six stages.",
        ],
      },
      foto: [g("range-land", "Enam tahap launch range dengan harga dan waktunya", "The six launch range stages with their prices and times", true)],
    },
    {
      nama: t("Desain mana yang dipilih", "Which designs to pick"),
      id: "Tiap section punya 3 desain, dan semuanya cocok satu sama lain. Untuk roket pertama, ambil saja pilihan Rhea: tidak ada yang dikorbankan, dan muatannya 8 pallet.",
      en: "Every section has 3 designs, and they all fit together. For your first rocket just take Rhea's picks: nothing is traded away, and it carries 8 pallets.",
      butir: {
        id: [
          "Yang paling sering diganti pemain adalah upper stage. Standard stage harus dibuat lagi untuk tiap penerbangan, sedangkan Glider pulang sendiri. Kebanyakan pemain memilih Glider untuk penerbangan rutin.",
          "Cara menggantinya: buka work order section itu, lihat baris VERSION, lalu tekan Change. Tombolnya hilang begitu pengerjaan dimulai.",
          "Kalau section-nya sudah jadi, pakai dulu atau ganti yang lama. Pilihan desain muncul lagi di work order berikutnya.",
          "Tombol gantinya di tab Readiness: buka work order section itu, tekan Replace, lalu Scrap. Tombol Change muncul sesudahnya. Payload bay harus kosong dulu.",
          "Desain yang pernah kamu buat jadi lebih murah: 8% di pembuatan kedua, 15% di pembuatan ketiga, dan 28% di pembuatan kelima.",
        ],
        en: [
          "The part players swap most is the upper stage. The Standard stage has to be built again for every flight, while the Glider comes home. Most players choose the Glider for regular flights.",
          "To change it, open the work order for that section, find the VERSION line and press Change. The button goes away once work starts.",
          "If the section is already built, use it or replace it first. The design choice comes back on the next work order.",
          "The swap button is on the Readiness tab: open that section's work order, press Replace, then Scrap. The Change button shows up after that. The payload bay has to be empty first.",
          "Designs you have built before get cheaper: 8% off the second build, 15% off the third and 28% off the fifth.",
        ],
      },
    },
    {
      nama: t("Desain upper stage", "Upper stage designs"),
      id: "Pilihan yang paling terasa, karena menentukan muatan dan apa yang harus dibuat ulang sesudah terbang.",
      en: "The choice you will notice most, because it decides how much you carry and what you rebuild after each flight.",
      butir: {
        id: [
          "Standard stage: muatan penuh 8 pallet, tapi dibuat baru untuk tiap penerbangan.",
          "Glider: pulang sesudah terbang. Muatannya turun 3 jadi 5 pallet, dan biaya buatnya 50% lebih mahal. Refurbish-nya juga lebih mahal: $16B di dua layar dengan Glider, $8B dengan desain standar.",
          "Bubble stage: 40% lebih murah dan 40% lebih cepat dibuat, muatannya 7 pallet. Tetap harus dibuat baru tiap kali.",
          "Glider juga hilang kalau roketnya meledak.",
        ],
        en: [
          "Standard stage: the full 8 pallets, but it is built new for every flight.",
          "Glider: comes home after the flight. It carries 3 fewer, so 5 pallets, and costs 50% more to build. Refurbishing costs more too: $16B on two Glider screens, $8B with the standard designs.",
          "Bubble stage: costs 40% less and is built 40% faster, and it carries 7 pallets. You still build a new one every time.",
          "The Glider is lost too if the rocket blows up.",
        ],
      },
      foto: [g("design-upper-stage", "Tiga desain upper stage", "The three upper stage designs", true)],
    },
    {
      nama: t("Racikan yang sering dibagikan", "A build many players share"),
      id: "Racikan ini membuat Glider tetap memuat 8 pallet. Bahan bakarnya $70B sekali terbang, sedangkan desain standar $10B.",
      en: "This build lets the Glider carry 8 pallets again. Fuel is $70B a flight, against $10B with the standard designs.",
      butir: {
        id: [
          "Upper stage: Glider. Payload bay: Cargo pods.",
          "Engine bay: Spike engine. Avionics ring: Radar ears.",
          "Booster tanks: Ribbed tanks, untuk mengimbangi risiko pecah dari Cargo pods.",
          "Landing legs: Air cushions supaya refurbish lebih murah, atau Spider legs supaya booster lebih jarang meleset.",
        ],
        en: [
          "Upper stage: Glider. Payload bay: Cargo pods.",
          "Engine bay: Spike engine. Avionics ring: Radar ears.",
          "Booster tanks: Ribbed tanks, to make up for the extra risk of the Cargo pods.",
          "Landing legs: Air cushions for cheaper refurbishing, or Spider legs so the booster misses less often.",
        ],
      },
    },
    {
      nama: t("Desain payload bay and nose", "Payload bay and nose designs"),
      id: "Ini tempat cargo-mu. Cargo pods menambah muatan dengan bahan bakar dan risiko lebih besar.",
      en: "This is where your cargo goes. Cargo pods carry more, at the price of fuel and risk.",
      butir: {
        id: [
          "Round nose: serba bisa, pilihan Rhea.",
          "Cargo pods: menambah 2 pallet, tapi memakai bahan bakar $40B lebih banyak tiap peluncuran dan membuat roketmu 50% lebih mungkin pecah. Di banyak layar kartunya terpotong di \"50 % more\".",
          "Needle nose: 40% lebih kecil kemungkinannya pecah dan hemat bahan bakar $5B, dengan muatan 1 pallet lebih sedikit.",
        ],
        en: [
          "Round nose: the all-rounder and Rhea's pick.",
          "Cargo pods: carry 2 more pallets, but burn $40B more fuel a launch and make your rocket 50% more likely to break up. On many screens the card is cut off at \"50 % more\".",
          "Needle nose: 40% less likely to break up and saves $5B of fuel, with 1 fewer pallet.",
        ],
      },
      foto: [g("design-payload-bay", "Tiga desain payload bay and nose", "The three payload bay and nose designs", true)],
    },
    {
      nama: t("Desain avionics ring", "Avionics ring designs"),
      id: "Tempat 3 flight computer. Kedua desain lainnya 3 kali lebih mahal.",
      en: "It holds the 3 flight computers. Both of the other designs cost 3 times as much.",
      butir: {
        id: [
          "Plain ring: serba bisa, pilihan Rhea.",
          "Radar ears: booster meleset dari landing pad separuh lebih jarang.",
          "Sensor belt: tiap uji menemukan 25% lebih banyak masalah, tapi pembuatannya 50% lebih lama.",
        ],
        en: [
          "Plain ring: the all-rounder and Rhea's pick.",
          "Radar ears: the booster misses the landing half as often.",
          "Sensor belt: every test finds 25% more, but it takes 50% longer to build.",
        ],
      },
      foto: [g("design-avionics-ring", "Tiga desain avionics ring", "The three avionics ring designs", true)],
    },
    {
      nama: t("Desain booster tanks", "Booster tank designs"),
      id: "Tangki yang pecah berarti seluruh roket dan cargo-nya hilang.",
      en: "If the tanks break up, you lose the whole rocket and its cargo.",
      butir: {
        id: [
          "Smooth tanks: serba bisa, pilihan Rhea.",
          "Ribbed tanks: kemungkinan pecahnya separuh, dengan harga 60% lebih mahal.",
          "Triple tubes: 40% lebih murah dan 40% lebih cepat, tapi kesalahan pembuatannya 50% lebih banyak.",
        ],
        en: [
          "Smooth tanks: the all-rounder and Rhea's pick.",
          "Ribbed tanks: half as likely to break up, for 60% more money.",
          "Triple tubes: 40% cheaper and 40% faster, but with 50% more building mistakes.",
        ],
      },
      foto: [g("design-booster-tanks", "Tiga desain booster tanks", "The three booster tank designs", true)],
    },
    {
      nama: t("Desain landing legs and fins", "Landing leg designs"),
      id: "Menentukan seberapa sering booster-mu mendarat dengan selamat.",
      en: "These decide how often your booster lands in one piece.",
      butir: {
        id: [
          "Petal legs: serba bisa, pilihan Rhea.",
          "Spider legs: meleset separuh lebih jarang, tapi harganya 2 kali lipat.",
          "Air cushions: refurbish 50% lebih murah dan cepat, tapi 50% lebih sering meleset.",
        ],
        en: [
          "Petal legs: the all-rounder and Rhea's pick.",
          "Spider legs: miss the landing half as often, but cost 2 times as much.",
          "Air cushions: refurbishing is 50% cheaper and faster, but they miss 50% more often.",
        ],
      },
      foto: [g("design-landing-legs", "Tiga desain landing legs and fins", "The three landing leg designs", true)],
    },
    {
      nama: t("Desain booster engine bay", "Booster engine designs"),
      id: "Satu-satunya section yang bisa diuji sendiri di test stand.",
      en: "The only section you can test by itself on the test stand.",
      butir: {
        id: [
          "Nine engines: serba bisa, pilihan Rhea.",
          "Big Three: 30% lebih murah dan 30% lebih cepat dibuat, tapi refurbish-nya 50% lebih mahal dan lama.",
          "Spike engine: menambah 1 pallet, dengan bahan bakar $20B lebih banyak tiap peluncuran. Dipasangkan dengan Glider, muatannya jadi 6 pallet.",
        ],
        en: [
          "Nine engines: the all-rounder and Rhea's pick.",
          "Big Three: 30% cheaper and 30% faster to build, but refurbishing costs and takes 50% more.",
          "Spike engine: carries 1 more pallet and burns $20B more fuel a launch. Paired with the Glider it carries 6 pallets.",
        ],
      },
      foto: [g("design-engine-bay", "Tiga desain booster engine bay", "The three booster engine designs", true)],
    },
    {
      nama: t("Careful, Steady, atau Rush", "Careful, Steady or Rush"),
      id: "Kecepatan ini dipilih di work order. Waktu dan upahnya bergantung pada tim dan section-nya; contoh di gambar adalah Bubble stage seorang pemain.",
      en: "You choose the pace on the work order. Time and wages depend on your team and the section; the picture shows one player's Bubble stage.",
      butir: {
        id: [
          "Careful: kesalahan separuh, paling lama, dan total upahnya paling besar.",
          "Steady: kecepatan biasa.",
          "Rush: jauh lebih cepat dan upahnya lebih kecil, tapi kesalahannya dua kali lipat. Bersiaplah lebih banyak memeriksa.",
          "Tips pemain: kumpulkan pekerjaan Careful untuk waktu kamu tidak bermain. Dia bilang pekerjaannya selesai selagi dia pergi, tapi dua pemain lain menanyakannya tanpa jawaban.",
        ],
        en: [
          "Careful: half the mistakes, the longest time and the highest total wage.",
          "Steady: the normal pace.",
          "Rush: much faster with a smaller wage, but twice the mistakes. Expect to inspect more.",
          "A player tip: save the Careful jobs for when you are not playing. They say the jobs finished while they were away, but two others asked about it and got no answer.",
        ],
      },
      foto: [g("pace", "Contoh Bubble stage: 59 menit, 36 menit, atau 22 menit", "A Bubble stage as an example: 59, 36 or 22 minutes", true)],
    },
    {
      nama: t("Engineer mana yang direkrut", "Which engineers to hire"),
      id: "Lihat angka Mistakes di tab Board: makin kecil makin baik. Batasnya 12 orang.",
      en: "Watch the Mistakes number on the Board tab: lower is better. The limit is 12 people.",
      butir: {
        id: [
          "Principal lebih baik dari Senior, dan Senior lebih baik dari Junior. Angka Mistakes dan upah dasarnya menurut daftar seorang pemain: Principal x0.70 dan $80M per menit, Senior x1.00 dan $40M, Junior x1.30 dan $20M.",
          "Sifatnya mengubah angka itu, menurut daftar yang sama: Careful mengalikan Mistakes dengan 0.6, Pro dengan 0.8 (upah 25% lebih tinggi), dan Quick dengan 1.25.",
          "Harga rekrut menurut panduan seorang pemain: Careful Principal $5B (kesalahan x0.42) dan Pro Principal $7.5B (x0.56, tapi lebih cepat).",
          "Tim 12 Careful Principal mencapai Mistakes x0.42, angka terendah yang kami lihat. Bayarannya $960M per menit selama mereka bekerja.",
          "Kalau itu terasa lambat, campur dengan Pro Principal. Satu pemain memakai 10 Pro dan 2 Careful.",
          "Pendapatan yang tiba-tiba minus itu normal: upah dibayar per menit selagi ada pekerjaan, dan gratis saat mereka menganggur.",
          "Rhea sudah direkrut tapi engineer masih terkunci? Masuk ulang atau pindah server. Itu berhasil untuk beberapa pemain sebelum update 26 Desember.",
        ],
        en: [
          "Principal beats Senior, and Senior beats Junior. Base Mistakes and wages from one player's list: Principal x0.70 and $80M a minute, Senior x1.00 and $40M, Junior x1.30 and $20M.",
          "Their trait changes that, by the same list: Careful multiplies Mistakes by 0.6, Pro by 0.8 (with 25% higher wages) and Quick by 1.25.",
          "Hiring prices from one player's guide: a Careful Principal costs $5B (mistakes x0.42) and a Pro Principal $7.5B (x0.56, but faster).",
          "A team of 12 Careful Principals reaches Mistakes x0.42, the lowest we have seen. It costs $960M a minute while they work.",
          "If that feels slow, mix in Pro Principals. One player runs 10 Pro and 2 Careful.",
          "Income that suddenly turns negative is normal: wages are paid by the minute while there is work, and cost nothing when the team is idle.",
          "Hired Rhea but engineers are still locked? Rejoin or change servers. That worked for several players before the 26 December update.",
        ],
      },
    },
    {
      nama: t("Memilih supplier", "Choosing suppliers"),
      id: "Supplier yang sama bisa memberi harga dan garansi berbeda di permainan orang lain, jadi daftar \"supplier terbaik\" tidak berlaku untukmu. Nilai sendiri dari tanda-tanda ini.",
      en: "The same supplier can offer another player a different price and warranty, so lists of the \"best supplier\" will not match your game. Judge them by these signs instead.",
      butir: {
        id: [
          "Pertanyaan: kamu boleh menanyakan 3 dari 6. Hindari yang mengelak.",
          "Sample: stiker serial kedua yang menutupi stiker lain adalah tanda buruk, menurut dua pemain. Kembalikan yang begitu.",
          "Audit: ketuk nama supplier di tab Suppliers. Biayanya $2B, butuh 15 menit, dan penilaian principal engineer benar 95% dari waktu. Cari hasil a sound shop.",
          "Warranty: pilih yang punya, kecuali supplier-nya sudah terbukti sound shop. Satu pemain rugi dua kali $72B sebelum memakai supplier bergaransi, tapi pemain lain lebih memilih sound shop tanpa warranty.",
          "Incoming inspection: nyalakan. Tiap lot butuh 5 menit, dan principal engineer menemukan lot jelek 85% dari waktu.",
          "Supplier file mencatat kiriman terlambat dan cacat, jadi periksa sebelum memesan lagi. Kalau semuanya jelek, tekan Ask for new quotes.",
          "Salah menekan Ask for new quotes? Wakil supplier yang tidak kamu perlukan bisa disuruh pulang dari kartunya, kata seorang pemain.",
        ],
        en: [
          "Questions: you can ask 3 of the 6. Avoid anyone who dodges them.",
          "Sample: a second serial sticker covering another one is a bad sign, according to two players. Send that one back.",
          "Audit: tap the supplier's name on the Suppliers tab. It costs $2B and takes 15 minutes, and a principal engineer is right 95% of the time. Look for a sound shop.",
          "Warranty: choose someone who offers it, unless an audit already showed a sound shop. One player lost $72B twice before switching to a supplier with a warranty, but others prefer a sound shop without one.",
          "Incoming inspection: keep it on. Each lot takes 5 minutes, and principal engineers find a bad lot 85% of the time.",
          "The supplier file records late deliveries and defects, so check it before you order again. If they all look bad, press Ask for new quotes.",
          "Pressed Ask for new quotes by accident? You can send the reps you do not need home from their card, one player says.",
        ],
      },
      foto: [
        g("suppliers", "Tab Suppliers: harga, waktu kirim, dan garansi tiap penawaran", "The Suppliers tab: price, delivery time and warranty for each quote", true),
        g("supplier-file", "Supplier file yang selalu terlambat, 5 dari 5 kiriman", "A supplier file that is always late, 5 out of 5 deliveries"),
      ],
    },
    {
      nama: t("Memasang flight computer", "Fitting the flight computers"),
      id: "Tiga server node ini harus dirakit tangan. Node siap pakai selalu ditolak. Cara di bawah ini disarankan seorang pemain.",
      en: "These three server nodes must be built by hand. Ready-built nodes are always refused. One player suggests the way below.",
      langkah: {
        id: [
          "Beli 3 node siap pakai, supaya kamu tidak perlu mencari part satu per satu.",
          "Cabut semua part-nya sampai kosong, tanpa ada yang tertinggal.",
          "Pasang lagi semuanya, termasuk power supply. Dua pemain melupakan yang ini.",
          "Bawa node-nya ke avionics ring, lalu tekan E. Mengeklik saja tidak memasukkannya, dan ini kesalahan yang paling sering.",
        ],
        en: [
          "Buy 3 ready-built nodes, so you do not have to look for each part.",
          "Take every part out until the node is empty, leaving nothing behind.",
          "Put everything back in, including the power supply. Two players had left that one out.",
          "Carry the node to the avionics ring and press E. Clicking does not put it in, and that is the most common mistake.",
        ],
      },
      butir: {
        id: [
          "Node apa pun boleh asal rakitan tangan, kata beberapa pemain. Ada yang menyarankan N4, ada yang E8. Server dari Santa atau New Year tidak diterima, kata seorang pemain.",
          "Panelnya menulis \"Three flight computers: one can fail\", jadi roketnya masih punya cadangan.",
        ],
        en: [
          "Any node works as long as you build it by hand, several players say. Some suggest N4, others E8. Santa's and New Year servers are not accepted, one player says.",
          "The panel says \"Three flight computers: one can fail\", so the rocket has a spare.",
        ],
      },
    },
    {
      nama: t("Membaca tab Readiness", "Reading the Readiness tab"),
      id: "Tiap section punya empat centang dan satu nilai Risk. Dua angka besar di atas adalah peluang seluruh penerbangan.",
      en: "Each section has four ticks and a Risk rating. The two big numbers at the top are the odds for the whole flight.",
      butir: {
        id: [
          "Built: selesai dibuat. Inspected: sudah diperiksa engineer.",
          "By hand: kamu memeriksa sendiri titik bertanda ? kuning dengan menahan E. Payload bay punya 3 titik, dan avionics ring punya 3 atau 4 di layar yang kami lihat.",
          "Titik ketiga payload bay sering terlewat: ada di pojok kiri belakang, di garis hitam pertemuan payload bay dan nose.",
          "Fired: sudah diuji nyala. Payload bay dan upper stage bertuliskan Inspection only, jadi keduanya tidak bisa diuji.",
          "Cargo reaches orbit dan Booster comes home dihitung terpisah. Semua section bisa Low sementara roket utuhnya masih berisiko.",
        ],
        en: [
          "Built: finished. Inspected: checked by your engineers.",
          "By hand: you checked the spots with a yellow ? yourself by holding E. The payload bay has 3, and the avionics ring has 3 or 4 on the screens we saw.",
          "The third payload bay spot is easy to miss: it is at the back left corner, on the black line where the bay meets the nose.",
          "Fired: it has been test fired. The payload bay and upper stage say Inspection only, so they cannot be fired.",
          "Cargo reaches orbit and Booster comes home are counted separately. Every section can be Low while the whole rocket still carries risk.",
        ],
      },
      foto: [g("readiness", "Roket yang siap: semua section Low, 100 dan 98 dari 100", "A rocket that is ready: every section Low, 100 and 98 in 100", true)],
    },
    {
      nama: t("Cara menurunkan Risk", "How to lower Risk"),
      id: "Ulangi inspeksi dan uji sampai tidak turun lagi. Pemain dengan peluang 100 dari 100 biasanya melakukan belasan inspeksi dan static fire.",
      en: "Repeat inspections and tests until it stops falling. Players who reach 100 in 100 usually run more than ten inspections and static fires.",
      butir: {
        id: [
          "Engine bay: uji di test stand, atau lewat static fire.",
          "Avionics ring, booster tanks, dan landing legs: hanya lewat static fire roket utuh di pad.",
          "Payload bay dan upper stage: hanya lewat inspeksi. Menurut seorang pemain, tiap inspeksi berikutnya makin kecil efeknya.",
          "Satu uji bisa memunculkan masalah baru, jadi perbaiki dan periksa lagi sesudahnya.",
          "Contoh dari dua pemain yang semua section-nya Low: 6 sampai 10 inspeksi, semua titik dicek dengan tangan, dan 7 sampai 20 uji api untuk section yang bisa diuji.",
          "Resep seorang pemain: tim dengan Mistakes di bawah x0.85, tanpa Rush, 2-4 inspeksi untuk semua section, 2-3 uji mesin, 4-8 static fire, lalu landing practice sampai 95 ke atas.",
          "Static fire tidak membuat roketnya aus, kata seorang pemain.",
          "Macet di 99? Cari section bertuliskan 1 in 100, bukan under 1 in 100. Kalau ada pallet ke-9 atau ke-10, lepaskan.",
          "\"Unproven design\" bukan kerusakan, kata seorang pemain. Tulisan ini juga tampil di section yang Risk-nya sudah Low.",
          "Tulisan seperti \"Proven 50 %\" berarti desain itu sudah pernah kamu terbangkan. Section berikutnya dengan desain yang sama jadi lebih sedikit cacatnya. Angkanya berhenti di 50%, kata seorang pemain sesudah lebih dari 15 penerbangan.",
        ],
        en: [
          "Engine bay: fire it on the test stand, or in a static fire.",
          "Avionics ring, booster tanks and landing legs: only through a static fire of the whole rocket on the pad.",
          "Payload bay and upper stage: only through inspections. One player says each extra inspection helps a little less.",
          "A test can turn up a new problem, so repair and inspect again afterwards.",
          "An example from two players with every section at Low: 6 to 10 inspections, every spot checked by hand, and 7 to 20 fire tests on the sections you can fire.",
          "One player's recipe: a team with Mistakes under x0.85, no Rush, 2 to 4 inspections on every section, 2 to 3 engine tests, 4 to 8 static fires, then landing practice to 95 or more.",
          "Static fires do not wear the rocket out, one player says.",
          "Stuck at 99? Look for a section that says 1 in 100 instead of under 1 in 100. If you carry a 9th or 10th pallet, take it off.",
          "\"Unproven design\" is not damage, one player says. It also shows on a section whose Risk is already Low.",
          "A line such as \"Proven 50 %\" means you have flown that design before. The next section you build with it comes out with fewer defects. It stops at 50%, says one player after more than 15 flights.",
        ],
      },
    },
  ],
};
