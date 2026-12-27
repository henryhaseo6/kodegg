// Catatan KodeGG untuk Mechanic Legends (Roblox, grup Wrench Work 229375011). Bahan: #announcements, #sub-announcements, dan
// #game-codes Discord resminya (22 Okt sampai 21 Des 2026, diekspor pemilik situs 21 Des 2026; kodenya di worker/src/pengumuman-manual.mjs)
// dan API publik Roblox (hari yang sama). Update Natal: pengumuman lengkap 22 Des 2026 11:03 UTC, penjelasan Christmas Junkyard 12:17 UTC (peluang mobil dari gambar layar game di pesan itu); akhir event-nya dari halaman event Roblox. Update kecil 23 Des 2026: pengumuman 09:18 UTC. Tabel mesin baru dan Takumi Tenrai Circuit: pengumuman 25 Des 2026, 14:22 dan 10:00 UTC.
//
// Tabel engine swap = tabel resmi 25 Des, menggantikan yang 29 Okt. Di sana "Nisho Revala S", "Tahara Traser", "Reizan Tenrai", dan "Avelin Speedster";
// dipakai nama dari pengumuman update-nya (Nisho Revela S, Tahara Tracer, Takumi Tenrai, Avelin Vektor Speedster). Tabel "Mobil pertama" BUKAN dari developer:
// faktanya dari tiga panduan pemain di web yang isinya cocok, ditulis ulang. Batas $250,000 untuk High-End Buyer cuma dari satu panduan
// (developer menyebut pembelinya, bukan batasnya). Sengaja TIDAK ditulis: harga Robux, nama staf dan tester, lowongan, aturan server.
// Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const gbr = (nama, tinggi, id, en) => ({ src: `/assets/catatan/mechanic-legends/${nama}.webp`, lebar: 768, tinggi, id, en });
const atau = (a, kata) => (a.length > 1 ? `${a.slice(0, -1).join(", ")}${a.length > 2 ? "," : ""} ${kata} ${a.at(-1)}` : a[0]);
const I4 = "1.6L Inline-4", I6 = "2.6L Inline-6", V8 = "5.7L V8", ROT = "1.3L Twin-Rotor";
const swap = (nama, asli, ...ganti) => ({ nama, id: `Bawaan ${asli}. Bisa diganti ${atau(ganti, "atau")}.`, en: `Comes with a ${asli}. Takes a ${atau(ganti, "or")}.` });

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Engine Swap, Mobil & Body Kit", "Engine Swaps, Cars & Body Kits"),
    update: t(
      "Semua update Mechanic Legends: Christmas Update, Car Wash, Racing Update, Live Auctions, Paint Booth, body kit, dan kodenya.",
      "Every Mechanic Legends update: the Christmas Update, Car Wash, Racing Update, Live Auctions, Paint Booth, body kits and codes.",
    ),
    panduan: t(
      "Cara dapat Candy Canes, mesin yang cocok untuk tiap mobil, mobil langka, body kit, dan cara menjual mobil pertama.",
      "How to earn Candy Canes, which engines fit each car, rare cars and body kits, and how to flip your first car.",
    ),
  },
  gambarMilik: "Wrench Work",
  gambarAsal: t("dari Discord dan halaman resminya di Roblox", "comes from its Discord and official Roblox page"),
  diperbarui: "2026-12-27T03:23:00Z",
  ringkas: t(
    "Mechanic Legends adalah game bengkel mobil di Roblox dari Wrench Work. Kamu membeli mobil rusak di junkyard, memperbaikinya, lalu memodifikasi atau menjualnya. Kamu juga bisa mengerjakan mobil pelanggan. Map-nya bernama Los Archilis dan satu server berisi paling banyak 12 pemain. Kodenya biasanya memberi uang game, dan muncul saat ada update baru.",
    "Mechanic Legends is a Roblox car workshop game by Wrench Work. You buy wrecks from the junkyard, fix them, then modify or sell them. You can also work on customer cars. The map is called Los Archilis, and a server holds up to 12 players. Its codes usually give in-game cash and arrive with a new update.",
  ),
  mendatang: [
    {
      sampai: "2026-12-27T00:00:00Z",
      id: ["Avelin Vektor Speedster keluar dari Store, 27 Desember pukul 07.00 WIB", "Developer menyebutnya kesempatan terakhir."],
      en: ["The Avelin Vektor Speedster leaves the Store, 27 December 00:00 UTC", "The developer calls it the last chance."],
    },
    {
      sampai: "2026-12-27T17:00:00Z",
      id: ["Christmas Auction diulang 27 Desember", "Karena ada penundaan, developer menjalankan ulang lelang yang lebih kecil. Hitung mundur di gambarnya mengarah ke sekitar pukul 10.00 WIB. Winter Island tetap bisa dimasuki sampai lelang itu dan sedikit sesudahnya."],
      en: ["The Christmas Auction runs again on 27 December", "Because of the delays, the developer is re-running a smaller auction. The countdown in their image points to about 03:00 UTC. Winter Island stays open until then and a bit after."],
    },
    {
      sampai: "2026-12-31T17:00:00Z",
      id: ["Event Natal berakhir 1 Januari pukul 00.00 WIB", "Tanggal ini dari halaman event Roblox-nya. 250 teratas di Candy Cane Leaderboard saat event berakhir mendapat Christmas Go-Kart."],
      en: ["The Christmas Event ends on 31 December at 17:00 UTC", "The date is from its Roblox event page. The top 250 on the Candy Cane Leaderboard when it ends win the Christmas Go-Kart."],
    },
  ],
  ejaan: [
    { kode: "CANDYCANE", id: "huruf besar semua di pengumuman update 22 Desember, tapi candycane di ucapan Natal 24 Desember. Kalau satu ditolak, coba yang satunya", en: "all capitals in the 22 December update post, but candycane in the 24 December Christmas message. If one is rejected, try the other" },
  ],
  ditolak: t(
    "Yang diumumkan developer sejak 22 Desember hanya CANDYCANE dan TheBestGift. Tujuh kode sebelumnya sudah ditandai mati di daftar resminya, termasuk ROLLRACE dan sorryforthewait.",
    "The only codes announced since 22 December are CANDYCANE and TheBestGift. The seven earlier codes are marked as inactive on the official list, including ROLLRACE and sorryforthewait.",
  ),
  angka: [
    {
      judul: t("Event Natal: Candy Canes dan Holiday Pass", "Christmas Event: Candy Canes and the Holiday Pass"),
      ket: t("Dari pengumuman 22, 23, dan 27 Desember. Candy Canes adalah mata uang event ini.", "From the announcements of 22, 23 and 27 December. Candy Canes are the event currency."),
      baris: [
        { nama: "Christmas Tree Run", id: "Ambil Roof Rack gratis dari Tree Clerk, cari pohon di map, lalu bawa pulang di atap mobil. Pohon di sekitar kota 60 Candy Canes, pohon berlampu di perbukitan 350, dan pohon emas di pegunungan 900.", en: "Grab a free Roof Rack from the Tree Clerk, find a tree on your map and drive it back on your roof. Trees around town pay 60 Candy Canes, lit trees in the hills 350, and golden trees in the mountains 900." },
        { nama: "Elf Customer Jobs", id: "Elf milik Santa membawa mobil Natal mereka ke bengkelmu dan membayar dengan Candy Canes. Sejak 23 Desember bayarannya hampir 40% lebih banyak, dan elf jauh lebih sering muncul di job board.", en: "Santa's elves bring their Christmas cars to your shop and pay in Candy Canes. Since 23 December they pay almost 40% more, and elves show up on your job board a lot more often." },
        { nama: "Holiday Pass", id: "15 tier di stall Santa, dibuka dengan Candy Canes. Isinya cash, Christmas Aero Discs, Winter Carbon Bucket Seats, tiga kali buka Christmas Auction Garage gratis, dan 2026 Christmas Light Kit di akhir. Sejak 23 Desember tier-tier akhirnya sedikit lebih mahal.", en: "15 tiers at Santa's stall, unlocked with Candy Canes: cash, Christmas Aero Discs, Winter Carbon Bucket Seats, three free Christmas Auction Garage opens, and a 2026 Christmas Light Kit at the end. Since 23 December the later tiers cost slightly more." },
        { nama: "Christmas Junkyard", id: "Sekitar tiap 2 jam junkyard berubah selama 10 menit, dan mobilnya dijual dengan Candy Canes. Mobil langka 3x lebih mungkin muncul (sebelum 23 Desember 2x), dan separuhnya berwarna Natal. Hanya terjadi di server publik.", en: "About every 2 hours the junkyard changes for 10 minutes, and its cars sell for Candy Canes. Rare cars are 3x as likely (2x before 23 December), and half of them wear a Christmas color. It only happens in public servers." },
        { nama: t("Peluang mobil di Christmas Junkyard", "Car odds in the Christmas Junkyard"), id: "Avelin Vektor GT 0.15%, Takumi Tenrai 0.022%, dan Avelin Vektor GT Aero 0.004%. Ini angka 22 Desember. Sehari kemudian developer menaikkan peluangnya, tanpa menyebut angka barunya. Hanya Vektor GT yang eksklusif di sini. Mobil lain juga ada di junkyard biasa, tapi peluangnya lebih kecil.", en: "Avelin Vektor GT 0.15%, Takumi Tenrai 0.022% and Avelin Vektor GT Aero 0.004%. These are the 22 December numbers. The developer raised the odds a day later, without giving the new numbers. Only the Vektor GT is exclusive to it. The other cars also appear in the normal junkyard, at lower odds." },
        { nama: "Christmas modifications", id: "Hanya muncul di mobil Christmas Junkyard, dan semuanya menaikkan nilai mobil. Yang paling langka adalah Christmas Lights.", en: "They only spawn on cars in the Christmas Junkyard, and all of them raise the car's value. Christmas Lights are the rarest." },
        { nama: "Candy Cane Buyer", id: "Pembeli mobil Natalmu. Mobil dari Christmas Junkyard hanya bisa dijual di sini.", en: "Buys your Christmas cars. Cars from a Christmas lot can only be sold here." },
        { nama: "Candy Cane Leaderboard", id: "250 teratas saat event berakhir mendapat Christmas Go-Kart. Skornya direset 22 Desember, dan hasil Christmas Auction Garage tidak dihitung lagi.", en: "The top 250 when the event ends win the Christmas Go-Kart. Scores were reset on 22 December, and the Christmas Auction Garage no longer counts." },
        { nama: "Christmas Present", id: "Selesaikan 10 customer job, lalu buka present di bawah pohon. Setiap pemain dapat satu, dengan peluang kecil berisi Kogata Works Body Kit untuk Hoshin Pei.", en: "Finish 10 customer jobs, then open the present under the tree. Everyone gets one, with a small chance of the Kogata Works Body Kit for the Hoshin Pei." },
        { nama: "2026 Christmas Light Kit", id: "Lampu hias yang dipasang seperti body kit dan menaikkan nilai mobil. Sekali terpasang, hanya cocok di mobil itu.", en: "String lights that work like a body kit and raise your car's value. Once they are on a car, they only fit that car." },
      ],
    },
    {
      judul: t("Mesin yang cocok untuk tiap mobil", "Which engines fit each car"),
      ket: t("Tabel resmi developer, 25 Desember. Takumi Tenrai Circuit dan Takumi S320 tidak ada di tabel itu.", "The developer's own table from 25 December. The Takumi Tenrai Circuit and Takumi S320 are not in it."),
      baris: [
        swap("Akiro XNR", I6, I4, V8),
        swap("Avelin B10", "5.2L V10", I4, I6, V8),
        swap("Avelin C190", I4, I6, V8),
        swap("Avelin C4", I4, I6),
        swap("Avelin C4 Wagon", I4, I6, V8),
        swap("Bauer R3", V8, I4, I6, ROT),
        swap("Fujiro RXT", I4, I6, V8),
        swap("Hoshin Metro", I4, I6, V8),
        swap("Mizora Miora", I4, I6, V8, ROT),
        swap("Mizora MT7", ROT, I4, I6, V8),
        swap("Mizora MT8", I6, I4, V8, ROT),
        swap("Nisho Zenith R", I6, I4, V8, ROT),
        swap("Nisho Zenith Apex-R", "3.8L twin-turbo V6", ROT, I4, I6, V8),
        swap("Nisho Revela S", I4, I6, V8, ROT),
        swap("Tahara Strata", I6, I4, V8, ROT),
        swap("Vendetta XR", V8, I4, I6),
        { nama: t("Hanya mesin bawaan", "Stock engine only"), id: "Avelin Vektor Speedster, Avelin Vektor GT, Avelin Vektor GT Aero, Brawler Venom, Brawler Venom ATK, Falken Crest, Falken R64 Turbo, Falken Strada GT, Falken Veloce GT, Ferrucna Taurino, Hudson LM, Hoshin Pei, Nisho Z630, Takumi Tenrai, Tahara Tracer, Vendetta Capo, Varenza Prisma Evoluzione, dan Varenza Prisma Evoluzione GT-S.", en: "Avelin Vektor Speedster, Avelin Vektor GT, Avelin Vektor GT Aero, Brawler Venom, Brawler Venom ATK, Falken Crest, Falken R64 Turbo, Falken Strada GT, Falken Veloce GT, Ferrucna Taurino, Hudson LM, Hoshin Pei, Nisho Z630, Takumi Tenrai, Tahara Tracer, Vendetta Capo, Varenza Prisma Evoluzione and Varenza Prisma Evoluzione GT-S." },
        { nama: "V10 & V12", id: "Belum bisa dipasang di mobil lain. Developer bilang ukurannya yang membuat sulit.", en: "They cannot go into other cars yet. The developer says their size is what makes it hard." },
      ],
    },
    {
      judul: t("Mobil langka dan tempat mencarinya", "Rare cars and where to find them"),
      ket: t("Mobil yang ditambahkan sejak November, dari pengumuman update.", "Cars added since November, from the update announcements."),
      baris: [
        { nama: "LM-R", id: "Mobil eksklusif yang diperlihatkan di Christmas Auction, 27 Desember. Developer menulis masih ada lagi di beberapa server.", en: "The exclusive car unveiled at the Christmas Auction on 27 December. The developer wrote that more were coming up in some servers." },
        { nama: "Avelin Vektor GT", id: "Hanya di Christmas Junkyard, sejak 22 Desember. Supercar 2007 dengan mesin 5.4L V8. Developer menyebutnya Epic, dengan perkiraan nilai sekitar $400k.", en: "Only in the Christmas Junkyard, since 22 December. A 2007 supercar with a 5.4L V8. The developer calls it an Epic, with an estimated value of about $400k." },
        { nama: "Avelin Vektor GT Aero", id: "SUPER RARE sejak 22 Desember. Ada di junkyard biasa, dengan peluang lebih besar di Christmas Junkyard, dan menjadi hadiah paling langka di Christmas Auction Garage. Mesinnya 5.4L V8.", en: "SUPER RARE, added on 22 December. It appears in the normal junkyard, with better odds in the Christmas Junkyard, and is the rarest prize in the Christmas Auction Garage. It has a 5.4L V8." },
        { nama: "Takumi Tenrai", id: "Super rare sejak 22 Desember. Supercar 2012 dengan mesin 4.8L V10 yang berputar sampai 9,000 RPM. Ada di junkyard biasa, dengan peluang lebih besar di Christmas Junkyard, dan bisa muncul dalam 2 warna Natal.", en: "Super rare, added on 22 December. A 2012 supercar with a 4.8L V10 that revs to 9,000 RPM. It appears in the normal junkyard, with better odds in the Christmas Junkyard, and can come in 2 Christmas colors." },
        { nama: "Takumi Tenrai Circuit", id: "Ada di exclusive shop untuk waktu terbatas, diumumkan 25 Desember. Developer tidak menyebut kapan mobil ini keluar dari sana.", en: "In the exclusive shop for a limited time, announced on 25 December. The developer has not said when it leaves." },
        { nama: "Avelin Vektor Speedster", id: "Hanya di Store, dan keluar dari sana 27 Desember (WIB). Supercar 2009 tanpa atap, dengan 4 pilihan warna dan helm yang bisa dicat warna sendiri.", en: "Only in the Store, and it leaves on 27 December (UTC). A 2009 supercar with no roof, in 4 colorways, with a helmet you can paint its own color." },
        { nama: "Tahara Tracer", id: "Junkyard. Sedan turbo 1996 dengan mesin 2.6L Inline 6 dan transmisi manual 5 percepatan. Punya warna pabrik yang lebih langka.", en: "Junkyard. A 1996 turbo sedan with a 2.6L Inline 6 and a 5-speed manual. It has rarer factory colors." },
        { nama: "Nisho Zenith Apex-R", id: "Junkyard dan Auction Garage. Versi Apex-R NSM SUPER RARE.", en: "Junkyard and Auction Garages. The Apex-R NSM version is SUPER RARE." },
        { nama: "Hoshin Pei", id: "Junkyard dan Auction Garage. Truk kei mungil berlabel RARE.", en: "Junkyard and Auction Garage. A tiny kei truck labelled RARE." },
        { nama: "Varenza Prisma Evoluzione", id: "Junkyard dan Auction Garage, SUPER RARE. Versi GT-S hanya dijual di Store sampai 12 Desember. Sejak 22 Desember keduanya bawaan turbo dan all-wheel drive.", en: "Junkyard and Auction Garages, SUPER RARE. The GT-S version was only in the Store until 12 December. Since 22 December both come turbocharged with all-wheel drive." },
        { nama: "Nisho Revela S", id: "Junkyard dan auction. Coupe turbo yang gampang drift.", en: "Junkyard and auctions. A turbo coupe that loves to slide." },
        { nama: "Venom & Venom ATK", id: "Junkyard dan auction. Keduanya memakai 8.4L V10, dan ATK lebih langka. Sejak 23 Desember ATK punya warna pabrik legendary, Dausk Yellow. Bauer R3 juga.", en: "Junkyard and auctions. Both run an 8.4L V10, and the ATK is rarer. Since 23 December the ATK has a legendary factory color, Dausk Yellow. So does the Bauer R3." },
        { nama: "Serpent", id: "Special Drop: Venom ATK rakitan penuh yang sangat langka, hanya 2 warna.", en: "A Special Drop: a very rare, fully built Venom ATK in only 2 colors." },
        { nama: "Stripe Delete LM", id: "Special Drop pertama. Harganya lebih tinggi dari versi biasa. Cari di junkyard dan auction.", en: "The first Special Drop. It is worth more than the normal version. Watch the junkyard and auctions." },
        { nama: "Falken Strada GT", id: "Junkyard. Disebut mobil paling langka di sana saat ditambahkan 1 November.", en: "Junkyard. Called the rarest car on the lot when it was added on 1 November." },
        { nama: "Falken Veloce GT", id: "Tidak muncul di junkyard. Hanya dari Store atau hasil membuka auction.", en: "Never spawns in the junkyard. It only comes from the Store or from opening auctions." },
        { nama: "Hudson Reaper", id: "Truk derek yang parkir di junkyard. Menurut panduan pemain, butuh gamepass. Tidak memakan slot garasi.", en: "The tow truck parked in the junkyard. Player guides say it needs a game pass. It does not use a garage spot." },
      ],
    },
    {
      judul: t("Body kit dan mobilnya", "Body kits and their cars"),
      ket: t("Kit sudah terpasang di mobil junkyard berlabel BODYKIT, dan sangat langka. Semua bagiannya bisa dilepas dan dipindah ke mobil biasa dengan model yang sama.", "Kits come pre-installed on junkyard cars tagged BODYKIT, and they are very rare. Every piece can be taken off and moved to a regular car of the same model."),
      baris: [
        { nama: "Tachikoma", id: "Untuk Falken R64 Turbo, lengkap dengan velg sendiri.", en: "For the Falken R64 Turbo, with its own wheels." },
        { nama: "Top Speed", id: "Untuk Tahara Strata, lengkap dengan velg sendiri.", en: "For the Tahara Strata, with its own wheels." },
        { nama: "Marga Hills", id: "Untuk Akiro XNR.", en: "For the Akiro XNR." },
        { nama: "Super Seven", id: "Untuk MT7.", en: "For the MT7." },
        { nama: "Clubsport", id: "Untuk Bauer R3.", en: "For the Bauer R3." },
        { nama: "Source Lab", id: "Untuk Nisho Revela S, dengan velg Feeling 56CR.", en: "For the Nisho Revela S, with Feeling 56CR wheels." },
        { nama: t("Beli langsung", "Buying one"), id: "Body kit kadang muncul di rak Featured di Performance Shop. Isinya berganti tiap 24 jam.", en: "The Featured stands at the Performance Shop sometimes stock a body kit. They change every 24 hours." },
      ],
    },
    {
      judul: t("Memperbaiki dan menjual mobil pertama", "Fixing and selling your first car"),
      ket: t("Dari panduan pemain, Oktober sampai Desember. Developer belum menulis panduan resmi.", "From player guides, October to December. The developer has not written an official guide."),
      baris: [
        { nama: t("1. Pilih mobil", "1. Pick a car"), id: "Tahan E di mobil junkyard untuk melihat kondisi, Est. Repairs, dan Market Value. Pilih yang harga beli dan perbaikannya masih di bawah Market Value.", en: "Hold E on a junkyard car to see its condition, Est. Repairs and Market Value. Pick one whose price plus repairs stays below the Market Value." },
        { nama: t("2. Naikkan di lift", "2. Put it on the lift"), id: "Masuk ke lift di garasi, tekan F untuk keluar, lalu E untuk naik dan Q untuk turun.", en: "Drive onto the lift in your garage, press F to get out, then E to raise and Q to lower." },
        { nama: t("3. Cari kerusakan", "3. Find the damage"), id: "Buka kap mesin dan pegang Wrench. Bagian yang rusak akan ditandai.", en: "Open the hood and hold the Wrench. Damaged parts are highlighted." },
        { nama: t("4. Perbaiki", "4. Repair"), id: "Aki masuk ke Battery Charger. Bagian yang aus dibersihkan di Ultrasonic Cleaner, lalu dipoles di Part Polisher sampai 100%. Yang sudah hancur harus dibeli baru di Parts Direct.", en: "Batteries go in the Battery Charger. Worn parts go through the Ultrasonic Cleaner, then the Part Polisher up to 100%. Scrapped ones have to be bought new at Parts Direct." },
        { nama: t("5. Cat ulang", "5. Repaint"), id: "Pilih Strip Paint di Prep Booth untuk membuang cat lama dan karat, lalu pindah ke Paint Booth.", en: "Choose Strip Paint in the Prep Booth to remove old paint and rust, then move to the Paint Booth." },
        { nama: t("6. Jual", "6. Sell"), id: "Bawa ke Sell Used Cars di seberang junkyard. Menurut satu panduan, mobil di atas $250,000 dijual ke High-End Buyer.", en: "Take it to Sell Used Cars across from the junkyard. One guide says cars above $250,000 go to the High-End Buyer." },
        { nama: t("Mobil tidak menyala?", "Car won't start?"), id: "Mobil awal di tutorial butuh Wiring Harness baru. Pesan di Parts Direct, kategori Engine.", en: "The tutorial car needs a new Wiring Harness. Order it from Parts Direct, under Engine." },
      ],
    },
    {
      judul: t("Uang tambahan dan mobil murah", "Extra cash and cheap cars"),
      ket: t("Dari pengumuman resmi, 29 Oktober sampai 22 Desember.", "From the official announcements, 29 October to 22 December."),
      baris: [
        { nama: t("Hadiah grup", "Group reward"), id: "$5,000 sekali saja. Gabung grup Roblox Wrench Work lewat papan update di junkyard.", en: "$5,000, one time. Join the Wrench Work Roblox group at the updates board in the junkyard." },
        { nama: t("Mobil pelanggan", "Customer cars"), id: "Bagian mesin yang hilang atau hancur gratis dipesan. Bagian itu hanya cocok di mobil tersebut.", en: "Missing or scrapped engine parts are free to order. They only fit that car." },
        { nama: t("Jual bagian mobil", "Selling parts"), id: "Jual ke Parts Clerk di toko suku cadang. Makin bagus kondisinya, makin mahal.", en: "Sell to the Parts Clerk at the parts store. Better condition pays more." },
        { nama: "Junkyard", id: "Isinya berganti tiap 10 menit, sebelumnya 12 menit. Mobil langka diumumkan di chat.", en: "It refreshes every 10 minutes, down from 12. Rare cars are announced in chat." },
        { nama: t("Harga di dealer", "Dealer prices"), id: "Mobil yang velgnya tidak lengkap dibayar lebih murah. Mobil dengan aksesori Natal dibayar lebih mahal.", en: "The dealer pays less for a car with missing wheels and more for Christmas extras." },
        { nama: "Tow Deals", id: "Mobil berlabel Needs a Tow lebih murah, tapi hanya untuk pemilik truk derek. Mobilnya tidak bisa menyala dan perlu lebih banyak perbaikan.", en: "Cars marked Needs a Tow are cheaper, but only for tow truck owners. They do not start and need more fixing." },
        { nama: "Premium Auction Garage", id: "$125,000 untuk satu mobil acak. Peluangnya ditampilkan saat mobilnya dibuka.", en: "$125,000 for a random car. The odds are shown when the car is revealed." },
      ],
    },
    {
      judul: t("Tempat di Los Archilis", "Places in Los Archilis"),
      ket: t("Tekan Y untuk membuka map penuh, memasang rute GPS, atau teleport ke toko.", "Press Y to open the full map, set a GPS route or teleport to the shops."),
      baris: [
        { nama: "Performance Shop", id: "Turbo, supercharger, dan mesin billet. Ada Tuning Bay, Suspension Bay, Dyno untuk mengukur tenaga, dan rak Featured yang berganti tiap 24 jam.", en: "Turbos, superchargers and billet engine parts. It has a Tuning Bay, a Suspension Bay, a Dyno to measure power, and Featured stands that change every 24 hours." },
        { nama: "Wheel Store", id: "Velg, warna velg, ukuran ban, dan Snow Tires. Rak Limited berganti tiap 24 jam.", en: "Rims, rim colors, tire sizes and Snow Tires. The Limited shelf changes every 24 hours." },
        { nama: "Paint Booth", id: "Cat bodi, velg, interior, dan kursi aftermarket dengan preview. Warna pabrik yang langka akan hilang kalau ditimpa, dan gamenya memberi peringatan dulu.", en: "Paint the body, rims, interior and aftermarket seats with a live preview. Rare factory colors are lost if you paint over them, and the game warns you first." },
        { nama: "Car Wash", id: "$25 untuk 1 menit. Pakai Foam dulu, lalu semprot. Sisa waktunya dikembalikan.", en: "$25 for 1 minute. Cover the car in Foam, then spray it off. Unused time is refunded." },
        { nama: "Drag Strip", id: "Di loading dock, sendirian atau lawan teman. Hasilnya reaction time, ET, dan trap speed.", en: "At the loading dock, solo or against a friend. You get your reaction time, ET and trap speed." },
        { nama: "Roll Race", id: "Balapan setengah mil di jembatan pelabuhan, mulai dari 30 atau 60 mph. Bisa lawan bot.", en: "A half-mile race down the harbor bridge from a 30 or 60 mph roll. You can race a bot." },
        { nama: "Legend Auctions", id: "Hanya buka saat event. Tawaran tertinggi langsung membawa pulang mobilnya.", en: "Only open during the event. The highest bid takes the car home." },
        { nama: "Warehouse Garage", id: "$250,000. Bengkel lebih besar dengan tempat memajang mobil.", en: "$250,000. A bigger shop with spots to display your cars." },
        { nama: "DMV", id: "Di dekat toko suku cadang. Tiap nomor pelat hanya bisa dipakai satu pemain.", en: "Near the parts store. Every plate number belongs to one player only." },
        { nama: "Stunt Mountain County Park", id: "Tempat dengan pemandangan bagus untuk car show. Sejak Desember ada jembatan baru dengan air terjun dan terowongan di sisi kanannya.", en: "A scenic spot for car shows. Since December there is a new bridge with a waterfall and tunnel on its right side." },
      ],
    },
    {
      judul: t("Tombol yang jarang diketahui", "Controls worth knowing"),
      ket: t("Dari update log, November dan Desember.", "From the update logs, November and December."),
      baris: [
        { nama: "Phone", id: "Q, atau N saat menyetir. Isinya peluang junkyard, daftar job, petunjuk arah, daftar server, dan tune dari Handheld Tuner. Sejak 23 Desember bisa dipakai dengan controller.", en: "Q, or N while you drive. It shows junkyard odds, jobs, directions and servers, and flashes Handheld Tuner tunes. Since 23 December it works with a controller." },
        { nama: t("Klakson", "Horn"), id: "H", en: "H" },
        { nama: "Drag Parachute", id: "V, di atas 40 mph. Parasutnya $1,450 di Performance Shop.", en: "V, above 40 mph. The parachute is $1,450 at the Performance Shop." },
        { nama: "Burnout", id: "Matikan TCS, lalu tahan rem tangan dan gas. Bisa di mobil RWD dan FWD.", en: "Turn TCS off, then hold the handbrake and gas. Works on RWD and FWD cars." },
        { nama: "Sequential", id: "Tekan tombol naik atau turun gigi saat mode Auto.", en: "Tap shift up or down while in Auto." },
        { nama: "Controller", id: "A untuk rem tangan, B dan X untuk pindah gigi, tahan RB untuk melihat ke belakang.", en: "A is the handbrake, B and X shift, and holding RB looks back." },
        { nama: t("Setir di HP", "Steering on mobile"), id: "Tombol kiri dan kanan. Bisa diganti ke slider di Settings.", en: "Left and right buttons. You can switch to a slider in Settings." },
        { nama: t("First person di HP", "First person on mobile"), id: "Ketuk tombol mata, ada sejak 23 Desember.", en: "Tap the eye button, added on 23 December." },
        { nama: "Freecam", id: "Ada di bar atas, untuk screenshot dan video.", en: "In the top bar, for screenshots and videos." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Kapan kode Mechanic Legends berikutnya?", "Belum ada tanggalnya. Yang terbaru CANDYCANE dan TheBestGift, rilis bersama update Natal 22 Desember. Kode baru biasanya muncul bersama update atau saat update terlambat, jadi cek lagi setelah ada update baru."],
      en: ["When is the next Mechanic Legends code?", "No date has been announced. The latest are CANDYCANE and TheBestGift, released with the Christmas update on 22 December. New codes usually come with an update, or when one ran late, so check back after each new update."],
    },
    {
      soal: "kode",
      id: ["Kenapa kode seperti LAUNCH atau 30KLIKES ditolak?", "Kode itu tidak pernah diumumkan developer. Selain CANDYCANE dan TheBestGift, daftar resminya hanya memuat 7 kode yang semuanya sudah mati: ROLLRACE, sorryforthewait, preauctionhype, paintshopupdate, nextupdatehype, newupdatewhodis, dan delaylegends."],
      en: ["Why are codes like LAUNCH or 30KLIKES rejected?", "The developer never announced them. Besides CANDYCANE and TheBestGift, the official list only has 7 codes, all inactive now: ROLLRACE, sorryforthewait, preauctionhype, paintshopupdate, nextupdatehype, newupdatewhodis and delaylegends."],
    },
    {
      id: ["Apakah junkyard di VIP server lebih jelek?", "Hanya untuk mobil gelombang pertama. Developer menurunkan peluangnya 15% di VIP server supaya pemain tidak keluar masuk server demi mobil baru. Gelombang pertama itu berganti lebih cepat, yaitu 6 menit, dan sesudahnya peluangnya sama dengan server biasa. Christmas Junkyard hanya ada di server publik."],
      en: ["Is the junkyard worse on VIP servers?", "Only for the first batch of cars. The developer cut its odds by 15% on VIP servers so players would not keep rejoining for a new lot. That first lot refreshes faster, after 6 minutes, and the odds after it are the same as on normal servers. The Christmas Junkyard only happens in public servers."],
    },
    {
      id: ["Bisakah dimainkan dengan controller atau di konsol?", "Controller Xbox dan PlayStation sudah didukung, lengkap dengan ikon tombol dan getaran sejak 21 November. Untuk konsol, developer menulis pada 8 November bahwa dukungan penuhnya segera datang, dan belum ada kabar lanjutannya."],
      en: ["Can I play with a controller or on console?", "Xbox and PlayStation controllers are supported, with matching button icons and rumble since 21 November. For consoles, the developer wrote on 8 November that full support was coming soon, and there has been no news since."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/mechanic",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Mechanic Legends"],
    en: ["Summarised from the announcements on the", "official Mechanic Legends Discord"],
  },
  update: [
    { waktu: "2026-12-25T14:22:44Z", kode: [], url: "https://discord.com/channels/1491314257126756352/1569478213246255104/1586026416611528746",
      id: ["Tabel engine swap yang baru", "Developer membagikan daftar baru mobil dan mesin yang cocok, sekarang termasuk mobil yang keluar sesudah Oktober."],
      en: ["New engine swap table", "The developer shared a new list of cars and the engines that fit them, now including cars released after October."],
      rincian: {
        id: ["Mizora MT7: bisa memakai 1.6L Inline-4, 2.6L Inline-6, atau 5.7L V8", "Nisho Revela S: bisa memakai 2.6L Inline-6, 5.7L V8, atau 1.3L Twin-Rotor", "Nisho Zenith Apex-R: selain 1.3L Twin-Rotor, juga 1.6L Inline-4, 2.6L Inline-6, dan 5.7L V8", "Hanya mesin bawaan: 18 mobil, termasuk Brawler Venom, Hoshin Pei, dan Takumi Tenrai"],
        en: ["Mizora MT7: takes the 1.6L Inline-4, 2.6L Inline-6 or 5.7L V8", "Nisho Revela S: takes the 2.6L Inline-6, 5.7L V8 or 1.3L Twin-Rotor", "Nisho Zenith Apex-R: besides the 1.3L Twin-Rotor, also the 1.6L Inline-4, 2.6L Inline-6 and 5.7L V8", "Stock engine only: 18 cars, including the Brawler Venom, Hoshin Pei and Takumi Tenrai"],
      } },
    { waktu: "2026-12-25T10:00:16Z", kode: [], url: "https://discord.com/channels/1491314257126756352/1502177517770117251/1585960364258885643",
      id: ["Takumi Tenrai Circuit dan lelang Natal", "Takumi Tenrai Circuit ada di exclusive shop untuk waktu terbatas. Christmas Exclusive Auction dimulai 27 Desember pukul 08.00 WIB, dengan mobil eksklusif dan mungkin satu kendaraan one-off."],
      en: ["Takumi Tenrai Circuit and the Christmas auction", "The Takumi Tenrai Circuit is in the exclusive shop for a limited time. The Christmas Exclusive Auction starts on 27 December at 01:00 UTC, with exclusive cars and maybe a one-off vehicle."] },
    { waktu: "2026-12-23T09:18:09Z", kode: [], url: "https://discord.com/channels/1491314257126756352/1502177517770117251/1585224987755684013",
      id: ["Small Christmas Update", "Elf job membayar hampir 40% lebih banyak Candy Canes, dan mobil langka 3x lebih mungkin muncul di Christmas Junkyard. Avelin Vektor Speedster keluar dari Store 27 Desember pukul 07.00 WIB."],
      en: ["Small Christmas Update", "Elf jobs pay almost 40% more Candy Canes, and rare cars are 3x as likely in the Christmas Junkyard. The Avelin Vektor Speedster leaves the Store on 27 December at 00:00 UTC."],
      rincian: {
        id: ["Elf job: jauh lebih sering muncul di job board", "Holiday Pass: tier-tier akhir sedikit lebih mahal", "Takumi Tenrai: bisa muncul dalam 2 warna Natal", "Avelin Vektor Speedster: helmnya bisa dicat warna sendiri", "R64 Turbo: twin turbo dan knalpot baru", "Taurino: twin turbo dan Center-Exit Exhaust. Kedua knalpot baru ini hanya ada di rak Limited Stock Performance Shop", "5.4L V8: Upgraded Turbos, Top Mount, dan transmisi Sequential", "Dausk Yellow: warna pabrik legendary untuk Venom ATK dan Bauer R3", "Nisho Z630: knalpot bawaannya bisa dilepas", "Phone: bisa dipakai dengan controller", "HP: ada tombol mata untuk first person. Meminta masuk garasi, mengetik kode cat, dan masuk lobby dengan kode sudah berfungsi"],
        en: ["Elf jobs: show up on your job board a lot more often", "Holiday Pass: the later tiers cost slightly more", "Takumi Tenrai: can come in 2 Christmas colors", "Avelin Vektor Speedster: its helmet can be painted its own color", "R64 Turbo: twin turbos and a new exhaust", "Taurino: twin turbos and a Center-Exit Exhaust. Both new exhausts are only on the Performance Shop's Limited Stock stands", "5.4L V8: Upgraded Turbos, a Top Mount and a Sequential transmission", "Dausk Yellow: a legendary factory color for the Venom ATK and Bauer R3", "Nisho Z630: the stock exhaust can be taken off", "Phone: works with a controller", "Mobile: a new eye button for first person. Requesting a garage visit, typing paint codes and joining a lobby with a code now work"],
      } },
    { waktu: "2026-12-22T12:17:00Z", kode: [], url: "https://discord.com/channels/1491314257126756352/1555382928861696113/1584907665765826591",
      id: ["Penjelasan Christmas Junkyard", "Hanya Avelin Vektor GT biasa yang eksklusif di sana. Server baru sekarang menampilkan peluang tiap mobil."],
      en: ["Christmas Junkyard explained", "Only the regular Avelin Vektor GT is exclusive to it. New servers now show the odds of each car."],
      rincian: {
        id: ["Server: Christmas Junkyard hanya ada di server publik", "Mobil lain: juga ada di junkyard biasa, dengan peluang lebih besar di Christmas Junkyard", "Avelin Vektor GT: Epic, perkiraan nilainya sekitar $400k", "Christmas modifications: hanya muncul di Christmas Junkyard dan menaikkan nilai mobil"],
        en: ["Servers: the Christmas Junkyard only happens in public servers", "Other cars: also in the normal junkyard, with better odds in the Christmas Junkyard", "Avelin Vektor GT: an Epic, with an estimated value of about $400k", "Christmas modifications: only spawn in the Christmas Junkyard and raise the car's value"],
      } },
    { waktu: "2026-12-22T11:03:35Z", besar: true, kode: ["CANDYCANE", "TheBestGift"],
      gambar: gbr("christmas", 432, "Gambar resmi Christmas Event Mechanic Legends", "Official artwork for the Mechanic Legends Christmas Event"),
      id: ["Christmas Update", "Event Natal dengan Candy Canes, empat mobil baru, dan Phone di dalam game."],
      en: ["Christmas Update", "A Christmas event with Candy Canes, four new cars and an in-game Phone."],
      rincian: {
        id: ["Candy Canes: dari Christmas Tree Run dan Elf Customer Jobs", "Holiday Pass: 15 tier di stall Santa", "Christmas Junkyard: sekitar tiap 2 jam, selama 10 menit", "Mobil: Avelin Vektor GT, GT Aero, Takumi Tenrai, dan Avelin Vektor Speedster", "Phone: tekan Q, atau N saat menyetir. Marketplace menyusul", "Prisma Evoluzione dan GT-S: kini turbo dan all-wheel drive, gratis untuk yang masih memakai suku cadang bawaan", "Reizan S320: berganti nama jadi Takumi S320", "Jatuh ke bawah map: kamu dikembalikan ke jalan terdekat, masih di dalam mobil"],
        en: ["Candy Canes: from Christmas Tree Runs and Elf Customer Jobs", "Holiday Pass: 15 tiers at Santa's stall", "Christmas Junkyard: about every 2 hours, for 10 minutes", "Cars: Avelin Vektor GT, GT Aero, Takumi Tenrai and Avelin Vektor Speedster", "Phone: press Q, or N while you drive. Marketplace is coming soon", "Prisma Evoluzione and GT-S: now turbocharged with all-wheel drive, free of charge if yours still has its stock parts", "Reizan S320: now called the Takumi S320", "Falling under the map: you are put back on the nearest road, still in your car"],
      } },
    { waktu: "2026-12-20T00:06:00Z", kode: [],
      gambar: gbr("winter", 432, "Gambar resmi Winter Event Mechanic Legends", "Official artwork for the Mechanic Legends Winter Event"),
      id: ["Winter Event diumumkan, lalu tertunda", "Disebut sebagai update terbesar mereka sejauh ini. Rilisnya mundur dari 20 ke 22 Desember."],
      en: ["Winter Event announced, then delayed", "Announced as their biggest update so far. The release slipped from 20 to 22 December."],
      rincian: {
        id: ["Salju: menutupi seluruh map", "Kendaraan: 6 yang baru, dengan cara mendapatkan yang baru juga", "Index: salah satu fitur yang paling banyak diminta", "Candy Cane: mata uang event"],
        en: ["Snow: covers the whole map", "Vehicles: 6 new ones, with new ways to get them", "Index: one of the most requested features", "Candy Canes: the event currency"],
      } },
    { waktu: "2026-12-13T03:10:00Z", besar: true, kode: ["ROLLRACE"],
      gambar: gbr("car-wash", 432, "Mencuci mobil di Car Wash, gambar dari developer", "Washing a car at the Car Wash, picture from the developer"),
      id: ["Car Wash Update", "Mobil kini bisa kotor, dan ada balapan baru di jembatan pelabuhan."],
      en: ["Car Wash Update", "Cars now get dirty, and there is a new race on the harbor bridge."],
      rincian: {
        id: ["Kotor: rumput, tanah, pasir, dan lumpur menempel di mobil", "Car Wash: $25 untuk 1 menit, sisa waktu dikembalikan", "Roll Race: mulai dari 30 atau 60 mph, lawan pemain atau bot", "Tahara Tracer: sedan turbo 1996 di junkyard", "Map: jembatan baru dengan air terjun dan terowongan"],
        en: ["Dirt: grass, dirt, sand and mud stick to your car", "Car Wash: $25 for 1 minute, unused time is refunded", "Roll Race: start from 30 or 60 mph against a player or a bot", "Tahara Tracer: a 1996 turbo sedan in the junkyard", "Map: a new bridge with a waterfall and tunnel"],
      } },
    { waktu: "2026-12-07T19:09:00Z", besar: true, kode: ["sorryforthewait"],
      gambar: gbr("prisma-evoluzione", 432, "Varenza Prisma Evoluzione versi GT-S, gambar dari developer", "The GT-S version of the Varenza Prisma Evoluzione, picture from the developer"),
      id: ["Racing Update, Part 1", "Tiga mobil baru, lobby pemain, dan parasut yang akhirnya berfungsi."],
      en: ["Racing Update, Part 1", "Three new cars, player lobbies, and a parachute that finally works."],
      rincian: {
        id: ["Mobil: Nisho Zenith Apex-R, Hoshin Pei, dan Varenza Prisma Evoluzione", "Lobby: publik atau privat, sampai 20 pemain, masih uji coba", "Rotary swap: 1.3L Twin-Rotor muat di 6 mobil lain", "Knalpot: lubangnya benar-benar memotong kap atau bodi", "Ban: tinggi dan lebarnya bisa diatur di Wheel Store", "Junkyard: berganti tiap 10 menit, sebelumnya 12"],
        en: ["Cars: Nisho Zenith Apex-R, Hoshin Pei and Varenza Prisma Evoluzione", "Lobbies: public or private, up to 20 players, still in testing", "Rotary swaps: the 1.3L Twin-Rotor fits 6 more cars", "Exhausts: they cut a real hole in the hood or body", "Tires: set the height and width at the Wheel Store", "Junkyard: refreshes every 10 minutes, was 12"],
      } },
    { waktu: "2026-11-29T23:55:00Z", kode: [],
      id: ["Live auction kedua", "Tanpa harga minimum, 10 mobil, dan peluang mobil modifikasi yang lebih besar setelah protes pemain di auction pertama."],
      en: ["Second live auction", "No reserve price, 10 lots and better odds for modified cars, after complaints about the first auction."] },
    { waktu: "2026-11-29T03:05:00Z", besar: true, kode: ["preauctionhype"],
      gambar: gbr("legend-auctions", 432, "Gambar resmi event Legend Auctions", "Official artwork for the Legend Auctions event"),
      id: ["Live Auctions Update", "Lelang langsung dengan uang game, truk derek, dan satu mobil baru."],
      en: ["Live Auctions Update", "Live bidding with in-game cash, a tow truck and one new car."],
      rincian: {
        id: ["Legend Auctions: tawaran tertinggi membawa pulang mobilnya", "Hudson Reaper: truk derek yang membuka Tow Deals", "Nisho Revela S: coupe turbo, dengan body kit Source Lab", "Serpent: Special Drop dari Venom ATK, hanya 2 warna", "Transmisi Sequential: hanya di rak Featured"],
        en: ["Legend Auctions: the highest bid takes the car home", "Hudson Reaper: a tow truck that unlocks Tow Deals", "Nisho Revela S: a turbo coupe, with the Source Lab body kit", "Serpent: a Special Drop of the Venom ATK in only 2 colors", "Sequential transmissions: only on the Featured stands"],
      } },
    { waktu: "2026-11-21T23:19:00Z", besar: true, kode: ["paintshopupdate"],
      gambar: gbr("venom", 432, "Gambar resmi Customization Update dengan mobil Venom", "Official Customization Update artwork with the Venom"),
      id: ["Paint Booth Update", "Paint Booth dirombak, dan Venom datang dengan mesin 8.4L V10."],
      en: ["Paint Booth Update", "The Paint Booth was rebuilt, and the Venom arrived with an 8.4L V10."],
      rincian: {
        id: ["Paint Booth: preview langsung, cat interior, dan cat velg", "Bahan cat: Satin, Alcantara, Plaid, Houndstooth, dan Carbon Fiber dibeli sekali untuk semua mobil", "Mobil: Venom dan Venom ATK yang lebih langka", "Body kit: Marga Hills, Super Seven, dan Clubsport", "Stunt Mountain County Park: lokasi baru untuk car show", "Freecam: di bar atas"],
        en: ["Paint Booth: live preview, interior paint and rim paint", "Materials: Satin, Alcantara, Plaid, Houndstooth and Carbon Fiber, bought once for every car", "Cars: the Venom and the rarer Venom ATK", "Body kits: Marga Hills, Super Seven and Clubsport", "Stunt Mountain County Park: a new spot for car shows", "Freecam: in the top bar"],
      } },
    { waktu: "2026-11-15T00:29:00Z", besar: true, kode: ["nextupdatehype"],
      gambar: gbr("body-kit", 432, "Gambar resmi Body Kit Update", "Official Body Kit Update artwork"),
      id: ["Body Kit Update", "Dua body kit pertama, mesin rotary untuk MT7, dan rak Featured yang berganti tiap hari."],
      en: ["Body Kit Update", "The first two body kits, a rotary engine for the MT7, and Featured stands that change daily."],
      rincian: {
        id: ["Body kit: Tachikoma untuk R64 Turbo dan Top Speed untuk Strata", "MT7: mesin 1.3L Twin-Rotor sendiri", "Warna velg: pilih sendiri atau ketik kode hex", "Kursi: Carbon Bucket, Carbon Sport, dan Fabric Sport", "DMV: nomor pelat yang tidak bisa dipakai pemain lain"],
        en: ["Body kits: Tachikoma for the R64 Turbo and Top Speed for the Strata", "MT7: its own 1.3L Twin-Rotor engine", "Rim colors: pick your own or type a hex code", "Seats: Carbon Bucket, Carbon Sport and Fabric Sport", "DMV: plate numbers nobody else can claim"],
      } },
    { waktu: "2026-11-08T08:50:00Z", besar: true, kode: [],
      gambar: gbr("dyno", 432, "Gambar resmi Dyno Update", "Official Dyno Update artwork"),
      id: ["Performance Update Pt. 2", "Ukur tenaga di Dyno, buat tune sendiri, dan beli Warehouse Garage."],
      en: ["Performance Update Pt. 2", "Measure power on the Dyno, build your own tunes, and buy the Warehouse Garage."],
      rincian: {
        id: ["Dyno: rekor tenaga barumu diumumkan ke seluruh server", "Custom Tunes: buat di Tuning Pad", "Warehouse Garage: $250,000, dengan tempat memajang mobil", "Klakson: tekan H", "Burnout: TCS mati, tahan rem tangan dan gas", "Parts Clerk: beli bagian mobil dari pemain"],
        en: ["Dyno: a new power record is announced to the whole server", "Custom Tunes: build them on the Tuning Pads", "Warehouse Garage: $250,000, with spots to display cars", "Horn: press H", "Burnouts: TCS off, hold the handbrake and gas", "Parts Clerk: buys car parts from players"],
      } },
    { waktu: "2026-11-01T05:28:00Z", besar: true, kode: [],
      gambar: gbr("performance-shop", 432, "Performance Shop, gambar dari developer", "The Performance Shop, picture from the developer"),
      id: ["Performance Shop dibuka", "Tempat baru untuk tune, suspensi, dan suku cadang performa, plus map penuh."],
      en: ["The Performance Shop opens", "A new place for tunes, suspension and performance parts, plus a full map."],
      rincian: {
        id: ["Tuning Bay: pasang tune Stage 1 lewat komputernya", "Suspension Bay: atur camber, offset, ketinggian, dan kekerasan", "Map penuh: tekan Y untuk GPS dan teleport", "Falken Strada GT: kini muncul di junkyard", "Peringatan: mobil memberi tahu kerusakan yang membuatnya bermasalah"],
        en: ["Tuning Bay: flash a Stage 1 tune from its computer", "Suspension Bay: set camber, offset, ride height and stiffness", "Full map: press Y for GPS and teleport", "Falken Strada GT: now turns up in the junkyard", "Warnings: your car tells you which fault is causing trouble"],
      } },
    { waktu: "2026-10-29T11:08:00Z", besar: true, kode: [],
      id: ["Engine swap", "Mesin dari mobil lain bisa dipasang di 13 mobil, dan Drag Strip dibuka."],
      en: ["Engine swaps", "13 cars can take an engine from another car, and the Drag Strip opened."],
      rincian: {
        id: ["Engine swap: kosongkan ruang mesin, lalu pasang blok mesin lain", "Drag Strip: di loading dock, sendirian atau lawan teman", "Premium Auction Garage: $125,000", "Hadiah grup: $5,000 sekali saja", "Mobil pelanggan: bagian mesin yang hilang gratis dipesan"],
        en: ["Engine swaps: strip the engine bay, then drop in another block", "Drag Strip: at the loading dock, solo or against a friend", "Premium Auction Garage: $125,000", "Group reward: $5,000, one time", "Customer cars: missing engine parts are free to order"],
      } },
  ],
};
