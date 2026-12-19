// Catatan KodeGG untuk Throw An Egg Into Space (Roblox, Port Studioz). Bahan: channel announcements,
// sub-announcements, update-log, dan codes di Discord resminya (disalin pemilik situs 19 Des 2026),
// event resmi gamenya di Roblox, badge resminya beserta jumlah pemain yang mendapatkannya (API Roblox,
// 19 Des 2026 16.45 UTC+4), dan deskripsi resminya. Tanggal arena = tanggal badge atau event-nya dibuat.
// Nama arena, pet, dan tombol verbatim. Tak ada yang diuji di dalam game.
export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Arena, Pet & Auto Sell", en: "Arenas, Pets & Auto Sell" },
    update: {
      id: "Update Throw An Egg Into Space dari awal rilis sampai sekarang: arena baru, event Blizzard, Present Shop, dan kodenya. Diringkas dari update log dan event resminya.",
      en: "Throw An Egg Into Space updates from launch until now: new arenas, the Blizzard event, the Present Shop and codes. Summarised from the official update log and events.",
    },
    panduan: {
      id: "Urutan arena, berapa pemain yang sudah sampai, tingkat pet paling langka, dan setelan yang menghemat waktu.",
      en: "Arena order, how many players have made it, the rarest pet tiers, and the settings that save you time.",
    },
  },
  diperbarui: "2026-12-19T16:10:00Z",
  ringkas: {
    id: "Throw An Egg Into Space adalah game simulator di Roblox dari Port Studioz. Kamu melempar telur setinggi mungkin, menetaskan pet, lalu menaruh pet di kandang supaya menghasilkan cash. Gamenya muncul di Roblox pada 10 November 2026, dan pada 12 Desember rekornya sudah 296 ribu pemain sekaligus.",
    en: "Throw An Egg Into Space is a simulator on Roblox by Port Studioz. You throw your egg as high as you can, hatch a pet, then put it in your pen to earn cash. It appeared on Roblox on 10 November 2026, and by 12 December its record was 296 thousand players at once.",
  },
  mendatang: [
    {
      sampai: "2026-12-26T18:00:00Z",
      id: ["Update berikutnya Sabtu, 26 Desember", "Event-nya dijadwalkan pukul 21.00 WIB, dan isinya masih dirahasiakan developer."],
      en: ["The next update is on Saturday, 26 December", "The event is set for 14:00 UTC, and the developer is keeping its contents secret."],
    },
    {
      sampai: "2027-01-07T23:59:00Z",
      id: ["Event Natal sampai 7 Januari", "Kumpulkan 500 hadiah untuk Gingerbread Titan. Versi GOLD-nya di 5.000, RAINBOW di 10.000, dan DARK MATTER di 20.000. Hadiah yang sudah kamu kumpulkan tidak direset."],
      en: ["Christmas stays until 7 January", "Collect 500 presents for the Gingerbread Titan. GOLD comes at 5,000, RAINBOW at 10,000 and DARK MATTER at 20,000. Your presents were not reset."],
    },
  ],
  ejaan: [
    { kode: "METEOR", id: "huruf besar semua", en: "all capitals" },
    { kode: "TOSSCREW", id: "TOSS dan CREW disambung tanpa spasi", en: "TOSS and CREW joined together, no space" },
    { kode: "HOHOHO", id: "HO ditulis tiga kali, tanpa spasi", en: "HO written three times, no space" },
    { kode: "70KLIKES", id: "angka 70, huruf K, lalu LIKES, semuanya disambung", en: "the number 70, the letter K, then LIKES, all joined together" },
  ],
  ditolak: {
    id: "Setiap kali target like baru tercapai, developer mengganti kode LIKES yang lama di deskripsi gamenya. Jadi kalau 60KLIKES ditolak, coba 70KLIKES. Kolom kodenya ada di ikon gerigi di kanan atas.",
    en: "Each time the game reaches a new like goal, the developer replaces the old LIKES code in the game's description. If 60KLIKES is rejected, try 70KLIKES. The code box is behind the Gear icon at the top right.",
  },
  angka: [
    {
      judul: { id: "Urutan arena dan jumlah pemain yang sampai", en: "Arena order and how many players made it" },
      ket: {
        id: "Arena pertama termasuk the Moon, the Sun, dan the Universe. Sesudah itu tiap arena punya badge sendiri, dan ini jumlah pemain yang sudah mendapatkannya pada 19 Desember 2026.",
        en: "The first arenas include the Moon, the Sun and the Universe. After those, every arena has its own badge. These are the players who had earned each one on 19 December 2026.",
      },
      baris: [
        { nama: "The World Nest", id: "4,9 juta pemain.", en: "4.9 million players." },
        { nama: "The Great Hen", id: "4,1 juta pemain.", en: "4.1 million players." },
        { nama: "The Aurora", id: "3,2 juta pemain.", en: "3.2 million players." },
        { nama: "The Sky Forge", id: "1,96 juta pemain. Ditambahkan 2 Desember.", en: "1.96 million players. Added on 2 December." },
        { nama: "The Creator", id: "1 juta pemain. Ditambahkan 2 Desember.", en: "1 million players. Added on 2 December." },
        { nama: "The Clockwork Heavens", id: "641 ribu pemain. Ditambahkan 6 Desember.", en: "641 thousand players. Added on 6 December." },
        { nama: "The Starlit Garden", id: "430 ribu pemain. Ditambahkan 6 Desember.", en: "430 thousand players. Added on 6 December." },
        { nama: "The Mirror Realm", id: "304 ribu pemain. Ditambahkan 6 Desember.", en: "304 thousand players. Added on 6 December." },
        { nama: "The Motherboard", id: "216 ribu pemain. Ditambahkan 12 Desember.", en: "216 thousand players. Added on 12 December." },
        { nama: "The Desktop", id: "149 ribu pemain. Ditambahkan 12 Desember.", en: "149 thousand players. Added on 12 December." },
        { nama: "The PC", id: "91 ribu pemain. Ditambahkan 12 Desember.", en: "91 thousand players. Added on 12 December." },
        { nama: "???", id: "53 ribu pemain. Arena terakhir, ditambahkan 12 Desember.", en: "53 thousand players. The last arena, added on 12 December." },
        { nama: { id: "Area Infinity", en: "Infinity areas" }, id: "Ada di ??? sejak 19 Desember: Earth Incursion, Twin Suns, Galaxy Collision, dan Black Hole, yang muncul dengan peluang 1 banding 200.", en: "Found at ??? since 19 December: Earth Incursion, Twin Suns, Galaxy Collision and the 1 in 200 Black Hole." },
      ],
    },
    {
      judul: { id: "Pet yang paling langka", en: "The rarest pets" },
      ket: {
        id: "Urutan kelangkaan menurut badge resminya, dengan jumlah pemain yang pernah menetaskannya sampai 19 Desember 2026.",
        en: "Rarity order according to the official badges, with the number of players who had hatched one by 19 December 2026.",
      },
      baris: [
        { nama: "Secret", id: "Pernah didapat 5,8 juta pemain.", en: "Hatched by 5.8 million players." },
        { nama: "Eternal", id: "Lebih langka daripada Secret. Pernah didapat 3,3 juta pemain.", en: "Rarer than Secret. Hatched by 3.3 million players." },
        { nama: "Divine", id: "Tingkat paling langka yang punya badge. Pernah didapat 1,1 juta pemain.", en: "The rarest tier with its own badge. Hatched by 1.1 million players." },
        { nama: "Rainbow", id: "Varian warna yang punya badge sendiri. Rainbow Egg juga dijual di Present Shop.", en: "A variant with its own badge. The Present Shop also sells a Rainbow Egg." },
        { nama: "FROZEN", id: "Varian dari Blizzard, dengan hasil cash dan harga jual dua kali lipat.", en: "A variant from Blizzards that earns and sells for 2x." },
        { nama: "Meteor", id: "Pet dari hujan meteor, dengan hasil cash 1,5 kali lipat.", en: "Pets from meteor showers, which earn 1.5x." },
        { nama: { id: "Ukuran raksasa", en: "Giant sizes" }, id: "COLOSSAL, TITANIC, dan BEHEMOTH. Salah satunya cukup untuk badge Big Game.", en: "COLOSSAL, TITANIC and BEHEMOTH. Any of them unlocks the Big Game badge." },
      ],
    },
    {
      judul: { id: "Setelan yang menghemat waktu", en: "Settings that save you time" },
      ket: {
        id: "Sebagian besar datang dari update 8 Desember dan bisa dipakai gratis.",
        en: "Most of these arrived with the 8 December update and are free to use.",
      },
      baris: [
        { nama: "AUTO SELL", id: "Menjual hasil lemparan sampai tingkat kelangkaan pilihanmu. Pet baru, varian, pet besar, dan yang lebih bagus dari isi kandangmu selalu disimpan.", en: "Sells your catch up to a rarity you pick. New pets, variants, big pets and anything better than your pen are always kept." },
        { nama: "SKIP HATCHES", id: "Melewati animasi menetas menurut kelangkaan atau peluang, dari 1 in 1K sampai 1 in 1B. Berlaku juga untuk Super Lucky Tosses.", en: "Skips hatches by rarity or by odds, from 1 in 1K up to 1 in 1B. It works on Super Lucky Tosses too." },
        { nama: "AUTO TOSS", id: "Gamepass berbayar yang melempar sendiri walaupun kamu AFK, mengambil hadiah x2 LUCK, dan memberi tas isi 500 pet.", en: "A paid gamepass that tosses for you even while you are AFK, pops the x2 LUCK presents, and comes with a 500-pet backpack." },
        { nama: { id: "PLACE ALL dan HATCH ALL", en: "PLACE ALL and HATCH ALL" }, id: "Menaruh dan menetaskan semuanya sekaligus.", en: "Place and hatch everything at once." },
        { nama: { id: "Tanda hati", en: "The heart" }, id: "Mengunci pet favorit supaya aman saat memakai Sell mode di tas.", en: "Keeps your favorite pets safe when you use Sell mode in your backpack." },
      ],
    },
    {
      judul: { id: "Cara menambah cash dan Strength", en: "How to get more cash and Strength" },
      ket: {
        id: "Yang tertulis di deskripsi dan update log resminya.",
        en: "Everything here comes from the official description and update log.",
      },
      baris: [
        { nama: { id: "Lemparan PERFECT", en: "PERFECT throw" }, id: "Ketuk meteran di bagian atas untuk lemparan yang sempurna.", en: "Tap the meter at the top for a PERFECT throw." },
        { nama: "Strength", id: "Didapat dengan mengangkat curl bar, supaya telurmu sampai ke arena yang lebih jauh. Update 6 dan 12 Desember menambah 43 bar baru.", en: "Comes from lifting curl bars, so your egg reaches further arenas. The 6 and 12 December updates added 43 new bars." },
        { nama: "Pet Index", id: "Melengkapinya memberi bonus cash permanen sampai +100%.", en: "Completing it gives a permanent cash boost of up to +100%." },
        { nama: "Daily Quests", id: "Tiga quest baru setiap hari, dengan hadiah cash, XP, dan BIG pet.", en: "Three new quests every day for cash, XP and a BIG pet." },
        { nama: "Present Shop", id: "Tangkap hadiah selama melempar, lalu tukar dengan Rainbow Egg, Super Lucky Throws, pet FROZEN, atau cash. Gingerbread Pen harganya 4.000 hadiah, dan satu pet besar yang berganti tiap minggu 3.000 hadiah.", en: "Catch presents while you throw, then spend them on a Rainbow Egg, Super Lucky Throws, a FROZEN pet or cash. The Gingerbread Pen costs 4,000 presents, and a big pet that changes every week costs 3,000." },
        { nama: "Blizzard", id: "Badai di seluruh server sejam sekali, tepat di awal jam. Sebelum 19 Desember masih setiap 30 menit. Dua dari lima lemparan menghasilkan pet FROZEN.", en: "A server-wide storm once an hour, on the hour. It was every 30 minutes before 19 December. Two in five tosses come out FROZEN." },
        { nama: { id: "Hujan meteor", en: "Meteor showers" }, id: "Setiap jam di menit 15, 30, dan 45.", en: "Every hour at :15, :30 and :45." },
        { nama: "Stardust Egg", id: "Gratis di kandangmu setiap 12 jam. Isinya selalu HUGE, dan GOLD atau lebih bagus.", en: "Free at your pen every 12 hours, always HUGE and GOLD or better." },
        { nama: { id: "Hadiah harian", en: "Daily prizes" }, id: "Tiga hadiah tiap hari, di 20, 60, dan 120 hadiah Natal.", en: "Three prizes a day, at 20, 60 and 120 presents." },
      ],
    },
    {
      judul: { id: "Badge yang paling sulit", en: "The hardest badges" },
      ket: {
        id: "Di luar badge arena, inilah yang paling jarang dimiliki pemain sampai 19 Desember 2026.",
        en: "Apart from the arena badges, these were the least common on 19 December 2026.",
      },
      baris: [
        { nama: "Maxed Out Bar!", id: "Angkat bar terkuat di game. Baru 85 ribu pemain yang punya.", en: "Lift the strongest bar there is. Only 85 thousand players have it." },
        { nama: "Maxed Out Trail!", id: "Miliki trail terbaik. Baru 122 ribu pemain yang punya.", en: "Own the best trail in the game. Only 122 thousand players have it." },
        { nama: "Full Page!", id: "Lengkapi semua pet di satu halaman arena pada Index.", en: "Fill every pet on one arena's page in the Index." },
        { nama: "1 in a Million!", id: "Tetaskan pet dengan peluang 1 in 1,000,000 atau lebih langka.", en: "Hatch a pet that shows 1 in 1,000,000 or rarer." },
      ],
    },
    {
      judul: { id: "Trading yang aman", en: "Trading safely" },
      ket: {
        id: "Berlaku untuk trade di dalam game dan di Discord resminya.",
        en: "This covers trades in the game and on the official Discord.",
      },
      baris: [
        { nama: { id: "Di dalam game", en: "In the game" }, id: "Ada peringatan sebelum kamu menyetujui trade yang sangat tidak adil.", en: "You get a warning before a really unfair deal." },
        { nama: { id: "Di Discord", en: "On Discord" }, id: "Pakai perintah /trade dan isi formulirnya. Kedua pemain harus setuju lewat DM sebelum masuk ke channel privat.", en: "Use the /trade command and fill out the form. Both players have to accept in a DM before they get a private channel." },
        { nama: { id: "Penipu", en: "Scammers" }, id: "Laporkan ke staf lewat tiket di Discord resminya.", en: "Report them to the staff through a ticket on the official Discord." },
      ],
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/throwaneggintospace",
    id: ["Diringkas dari event resminya di Roblox dan update log di", "Discord resmi Throw An Egg Into Space"],
    en: ["Summarised from its official Roblox events and the update log on the", "official Throw An Egg Into Space Discord"],
  },
  update: [
    { waktu: "2026-12-19T15:30:00Z", kode: ["METEOR", "70KLIKES"], besar: true,
      rincian: {
        id: ["Area Infinity: Earth Incursion, Twin Suns, Galaxy Collision, dan Black Hole di ???", "Isi: 15 pet baru, tab Infinity di Index, dan 2 bar baru bernama Zenith dan Ascendant", "Hujan meteor: tiap jam di menit 15, 30, dan 45, dengan pet yang menghasilkan 1,5 kali lipat", "Stardust Egg: gratis setiap 12 jam", "Natal: Gingerbread Titan menjadi hadiah Prize Track yang baru", "Blizzard: sekarang sejam sekali", "Low Graphics: untuk perangkat yang lemah"],
        en: ["Infinity areas: Earth Incursion, Twin Suns, Galaxy Collision and the Black Hole at ???", "Contents: 15 new pets, an Infinity tab in the Index, and 2 new bars called Zenith and Ascendant", "Meteor showers: every hour at :15, :30 and :45, with pets that earn 1.5x", "Stardust Egg: free every 12 hours", "Christmas: the Gingerbread Titan is the new Prize Track pet", "Blizzards: now once an hour", "Low Graphics: smoother play on weaker devices"],
      },
      id: ["INFINITY UPDATE", "Update keempat, dengan empat area di ujung permainan dan hujan meteor."],
      en: ["INFINITY UPDATE", "The fourth update, with four areas at the far end of the game and meteor showers."] },
    { waktu: "2026-12-19T04:03:00Z", kode: ["70KLIKES"],
      id: ["Kode 70 ribu like", "Deskripsi gamenya mengganti 60KLIKES dengan 70KLIKES."],
      en: ["The 70K likes code", "The game's description swapped 60KLIKES for 70KLIKES."] },
    { waktu: "2026-12-14T04:12:00Z", kode: [],
      id: ["Lag pet diperbaiki", "Forever pack diperbarui dan punya telur khusus sendiri. Batas untuk Jingle Deer dicabut lagi."],
      en: ["Pet lag fixed", "The forever pack was updated and has its own special egg. The Jingle Deer limit was undone."] },
    { waktu: "2026-12-12T17:39:00Z", kode: [],
      id: ["Rekor 296 ribu pemain", "Diumumkan sesudah ADMIN ABUSE PART 2, di hari yang sama dengan update Natal."],
      en: ["A record 296 thousand players", "Announced after ADMIN ABUSE PART 2, on the same day as the Christmas update."] },
    { waktu: "2026-12-12T16:32:00Z", kode: ["HOHOHO", "30KLIKES"], besar: true,
      rincian: {
        id: ["Arena: The Motherboard, The Desktop, The PC, dan ???", "Isi: 24 pet baru dan 31 bar baru", "Present Shop: tangkap hadiah selama melempar, lalu belanjakan", "Leaderboard: Global, Region, dan Friends", "Tas: Sell mode, dan tanda hati untuk pet favorit", "Trade: ada peringatan sebelum trade yang tidak adil", "Overcharge: dihapus, dan sisanya berubah menjadi Strength"],
        en: ["Arenas: The Motherboard, The Desktop, The PC and ???", "Contents: 24 new pets and 31 new bars", "Present Shop: catch presents while you throw, then spend them", "Leaderboards: Global, Region and Friends", "Backpack: Sell mode, and a heart for your favorite pets", "Trades: a warning before a really unfair deal", "Overcharge: gone, with your charges turned into Strength"],
      },
      id: ["THE CHRISTMAS UPDATE", "Update ketiga, dengan empat arena bertema komputer dan toko hadiah."],
      en: ["THE CHRISTMAS UPDATE", "The third update, with four computer-themed arenas and a present shop."] },
    { waktu: "2026-12-07T21:04:00Z", kode: [], besar: true,
      rincian: {
        id: ["AUTO SELL: gratis untuk semua pemain", "SKIP HATCHES: lewati animasi menurut kelangkaan atau peluang", "AUTO TOSS: sekarang ikut mengambil hadiah x2 LUCK", "Pet langka: menampilkan nomor tangkapan dan jumlah yang ada", "Presents: halaman keempat, berakhir di Dark Matter Jingle Deer"],
        en: ["AUTO SELL: free for everyone", "SKIP HATCHES: skip by rarity or by odds", "AUTO TOSS: now pops the x2 LUCK presents too", "Rare pets: show their catch number and how many exist", "Presents: a fourth page that ends in a Dark Matter Jingle Deer"],
      },
      id: ["Quality of Life + Fixes", "Permainan jadi lebih cepat berkat penjualan otomatis. Bug pada luck maksimum juga diperbaiki."],
      en: ["Quality of Life + Fixes", "Auto selling made the game much quicker to play. The max luck bug was fixed as well."] },
    { waktu: "2026-12-06T13:00:00Z", kode: [], besar: true,
      rincian: {
        id: ["Blizzard: badai setiap 30 menit, 2 dari 5 lemparan menjadi FROZEN", "Arena: Clockwork Heavens, Starlit Garden, dan Mirror Realm", "Isi: 18 pet baru, 12 bar baru, dan 3 badge", "Auto Toss: gamepass baru dengan tas isi 500 pet", "Daily Quests: 3 quest baru setiap hari", "Pet Index: bonus cash permanen sampai +100%"],
        en: ["Blizzards: a storm every 30 minutes, with 2 in 5 tosses FROZEN", "Arenas: Clockwork Heavens, Starlit Garden and Mirror Realm", "Contents: 18 new pets, 12 new bars and 3 badges", "Auto Toss: a new gamepass with a 500-pet backpack", "Daily Quests: 3 new quests every day", "Pet Index: a permanent cash boost of up to +100%"],
      },
      id: ["BLIZZARD PART 2", "Tiga arena baru dan event badai salju untuk waktu terbatas."],
      en: ["BLIZZARD PART 2", "Three new arenas and a limited-time snowstorm event."] },
    { waktu: "2026-12-02T17:37:00Z", kode: [],
      id: ["The Sky Forge dan The Creator", "Dua arena sesudah The Aurora, masing-masing dengan badge sendiri."],
      en: ["The Sky Forge and The Creator", "Two arenas past The Aurora, each with its own badge."] },
    { waktu: "2026-12-01T17:24:00Z", kode: ["TOSSCREW"],
      id: ["BLIZZARD EVENT dan kode khusus Discord", "Event Blizzard pertama dimulai, dan anggota Discord mendapat kode +10% luck. Trading juga dijanjikan datang hari itu."],
      en: ["BLIZZARD EVENT and a Discord-only code", "The first Blizzard event began, and Discord members got a +10% luck code. Trading was promised for the same day."] },
    { waktu: "2026-11-24T21:33:00Z", kode: [],
      id: ["Badge arena pertama", "The World Nest, The Great Hen, dan The Aurora mendapat badge."],
      en: ["The first arena badges", "The World Nest, The Great Hen and The Aurora received their badges."] },
    { waktu: "2026-11-21T20:49:00Z", kode: [],
      id: ["Badge pertama", "Pemain bisa mengejar badge untuk pet Secret, Eternal, dan Divine, serta bar dan trail terbaik."],
      en: ["The first badges", "Players could go after badges for Secret, Eternal and Divine pets, plus the best bar and trail."] },
    { waktu: "2026-11-10T15:36:00Z", kode: [],
      id: ["Muncul di Roblox", "Port Studioz membuat gamenya pada 10 November 2026."],
      en: ["First seen on Roblox", "Port Studioz created the game on 10 November 2026."] },
  ],
  lain: [
    {
      soal: "kode",
      id: ["TOSSCREW tidak ada di deskripsi game", "Kode ini dibagikan di Discord resminya untuk anggota komunitas, dan memberi +10% luck. Deskripsi gamenya cuma menyuruh pemain bergabung untuk mendapatkannya."],
      en: ["TOSSCREW is not in the game's description", "It was shared on the official Discord for community members and gives +10% luck. The description only tells players to join the server for it."],
    },
    {
      soal: "kode",
      id: ["Kode baru mengikuti jumlah like", "Contohnya 30KLIKES, 60KLIKES, dan 70KLIKES. Kode yang lama biasanya hilang dari deskripsi begitu yang baru keluar, jadi pakai secepatnya."],
      en: ["New codes follow the like count", "Examples are 30KLIKES, 60KLIKES and 70KLIKES. The old one tends to leave the description once a new one is out, so use it quickly."],
    },
    {
      soal: "update",
      id: ["Update besar datang di akhir pekan", "BLIZZARD PART 2 keluar hari Minggu 6 Desember dan update Natal hari Sabtu 12 Desember. INFINITY UPDATE menyusul hari Sabtu 19 Desember, dan yang berikutnya Sabtu 26 Desember."],
      en: ["Big updates land on weekends", "BLIZZARD PART 2 came out on Sunday 6 December and the Christmas update on Saturday 12 December. The INFINITY UPDATE followed on Saturday 19 December, and the next one is set for Saturday 26 December."],
    },
    {
      id: ["Isi AUTO SELL dengan hati-hati", "Pilih tingkat yang sudah tidak kamu butuhkan, karena pet di bawahnya langsung terjual. Beri tanda hati pada pet yang ingin disimpan sebelum menjual dari tas."],
      en: ["Set AUTO SELL with care", "Pick a rarity you no longer need, because everything below it is sold right away. Give the pets you want to keep a heart before you sell from your backpack."],
    },
  ],
  gambar: [],
};
