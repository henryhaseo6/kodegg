// Catatan KodeGG untuk Toilet Tower Defense (Roblox, Telanthric Development). Bahan: #update-logs, #announcements, dan #value-list-updates
// Discord resminya (16 Jul 2023 sampai 24 Des 2026, diekspor pemilik situs 24 Des 2026, ditambah #update-logs 25 dan 26 Des 2026; kodenya di worker/src/pengumuman-manual.mjs),
// daftar badge dan event resminya di Roblox (API publik, 24 sampai 26 Des 2026), serta potret unit dari situs resminya, toilettowerdefense.com.
//
// Nilai trading diisi "Value List Contributors" di server resmi, bukan developer: selalu tulis tanggalnya. Tabelnya memuat unit bernilai
// tertinggi yang diperbarui 19–31 Des 2026; perbarui sekaligus dari #value-list-updates, jangan satu-satu. Pesan 31 Des 13.24 UTC sudah masuk.
// Sengaja TIDAK ditulis: harga Robux, jumlah akun yang diblokir, nama staf, dan "New code: Rimzula. Use to feel sadness" (7 Des 2026,
// ditulis seorang anggota tim, tanpa hadiah). Angka DPS dari situs resminya juga tidak dipakai: dari sebelum Rebalance Update.
// Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
// 15,000 → 15.000 dan 0.5% → 0,5%; nama "Titan Speakerman 3.0" dibiarkan
const lokal = (s) => s.replace(/(\d),(?=\d{3})/g, "$1#").replace(/(\d)\.(?=\d+(?:%|x|m))/g, "$1,").replaceAll("#", ".");
const dua = (data) => ({ id: data.map((r) => r.map((x) => x.id ?? lokal(x))), en: data.map((r) => r.map((x) => x.en ?? x)) });
const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-");
/** Unit yang ada potretnya di situs resmi (basis datanya berhenti di Agustus 2025, jadi unit baru belum ada). */
export const POTRET = new Set(["Golden Speakerman Titan", "Telanthric Titan", "Nuke Titan TV Man", "Frost Speakerman Titan", "Upgraded Titan Clockman", "Titan Cactus Man", "Hacked Juggernaut Titan", "Titan Infected Speakerman", "Upgraded Titan Drilldragon", "Titan Forcefield Man", "Futuristic Titan Speakerman", "Futuristic Titan Cameraman", "Astro Upgraded Titan Cameraman"]);
export const potret = (n) => (POTRET.has(n) ? `/assets/catatan/ttd-unit/${slug(n)}.webp` : null);
const ikon = { url: potret, kolom: [0] };
const tgl = (n) => t(`${n} Des`, `${n} Dec`);
const G = "/assets/catatan/toilet-tower-defense/";
const gambar = (nama, id, en) => ({ src: `${G}${nama}.webp`, lebar: 768, tinggi: 432, id, en });

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Nilai Trading, Crate & Event Natal", "Trading Values, Crates & Christmas"),
    update: t(
      "Semua update Toilet Tower Defense sejak game ini aktif lagi: rebalance, Astro Mode, Episode 80 sampai 83, event Natal, dan Rewind.",
      "Every Toilet Tower Defense update since the comeback: the rebalance, Astro Mode, Episodes 80 to 83, the Christmas event and Rewind.",
    ),
    panduan: t(
      "Nilai trading unit Toilet Tower Defense, peluang crate, unit dengan DPS tertinggi, dan event Rewind serta Natal.",
      "Toilet Tower Defense trading values, crate chances, the highest DPS units and the Rewind and Christmas events.",
    ),
  },
  gambarMilik: "Telanthric Development",
  gambarAsal: t("dari event resminya di Roblox dan situs resminya", "comes from its official Roblox events and website"),
  diperbarui: "2026-12-31T15:57:00Z",
  ringkas: t(
    "Toilet Tower Defense adalah tower defense dari Telanthric di Roblox: pasang Cameraman, Speakerman, dan TV Man untuk menahan gelombang toilet. Update dan kode rutin kembali sejak November 2026, setelah sekitar 3 tahun tanpa kode. Kodenya memberi boost, biasanya 2x luck untuk summon.",
    "Toilet Tower Defense is a Roblox tower defense game by Telanthric: place Cameramen, Speakermen and TV Men to hold back waves of toilets. Regular updates and codes returned in November 2026 after about 3 years without codes. Codes give boosts, usually 2x luck for summons.",
  ),
  mendatang: [
    {
      sampai: "2026-12-31T19:00:00Z",
      id: ["New Year's Event mulai 1 Januari, 02.00 WIB", "Update berikutnya menurut developer. Event resminya di Roblox menyebut satu unit baru."],
      en: ["New Year's Event starts on 31 December, 19:00 UTC", "This is the next update, according to the developer. Its official Roblox event mentions a new unit."],
    },
    {
      sampai: "2027-01-01T05:00:00Z",
      id: ["Pakai Camera Token sebelum tahun baru", "Camera Token hangus di akhir 2026. Tekan Use di kartunya di shop untuk mengklaim unit exclusive, game pass, pack, dan crate secara gratis."],
      en: ["Use your Camera Token before New Year", "Camera Tokens expire at the end of 2026. Press Use on its card in the shop to claim exclusive units, game passes, packs and crates for free."],
    },
    {
      sampai: "2027-01-07T05:00:00Z",
      id: ["Event Natal berakhir 6 Januari", "Itu juga batas terakhir membuka hadiah di bawah pohon. Developer tidak menyebut jamnya."],
      en: ["The Christmas event ends on 6 January", "That is also your last chance to open the gifts under the tree. The developer gave no time of day."],
    },
    {
      sampai: "2027-01-16T18:00:00Z",
      id: ["Event Rewind sampai 17 Januari, 01.00 WIB", "Empat mode event lama kembali lewat portal Rewind di lobby. Kumpulkan Rewind Tickets dan Rewind Cores sebelum event-nya selesai."],
      en: ["The Rewind event runs until 16 January, 18:00 UTC", "Four old event modes are back through the Rewind portal in the lobby. Collect Rewind Tickets and Rewind Cores before it ends."],
    },
  ],
  ejaan: [
    { kode: "TVMenAura", id: "T, V, M, dan A besar, sisanya kecil", en: "capital T, V, M and A, the rest lowercase" },
    { kode: "ChristmasEve", id: "C dan E besar, tanpa spasi", en: "capital C and E, no space" },
  ],
  ditolak: t(
    "Developer jarang menulis sampai kapan kodenya berlaku. MondayLuck pada 30 November hanya berlaku hari itu juga, jadi tukar kode baru secepatnya.",
    "The developer rarely says how long a code lasts. MondayLuck on 30 November only worked that same day, so redeem new codes quickly.",
  ),
  tabel: [
    {
      judul: t("Nilai trading unit termahal", "Trading values of the priciest units"),
      ket: t("Dalam gem (m = juta, k = ribu), dari channel nilai di Discord resminya. Itu patokan para trader, bukan harga dari developer, dan bisa berubah tiap hari. Nilainya untuk unit biasa tanpa tanda duped.", "In gems (m = million, k = thousand), from the value channel on the official Discord. It is a guide by traders, not a price set by the developer, and it can change daily. Values are for normal units without a duped tag."),
      kolom: { id: ["Unit", "Nilai", "Diperbarui"], en: ["Unit", "Value", "Updated"] },
      data: dua([
        ["Golden Speakerman Titan", "12m", tgl(25)],
        ["Telanthric Titan", "10m–10.5m", tgl(25)],
        ["Nuke Titan TV Man", "7m–7.5m", tgl(21)],
        ["Upgraded Titan Clockman", "6m–6.5m", tgl(25)],
        ["Frost Speakerman Titan", "6m", tgl(25)],
        ["Titan Speakerman 3.0", "5.5m–6m", tgl(25)],
        ["Hacked Juggernaut Titan", "5m", tgl(25)],
        ["Titan Cactus Man", "5m", tgl(20)],
        ["Titan Infected Speakerman", "3.5m–4m", tgl(25)],
        ["Titan Colossus Maximus", "3.5m", tgl(25)],
        ["Upgraded Titan Drilldragon", "2m–2.5m", tgl(21)],
        ["Komodo Titan Speakerman", "1.5m–2m", tgl(25)],
        ["Chrono Clockman", "1.5m", tgl(25)],
        ["Sinister Titan Clockman", "750k–800k", tgl(23)],
        ["Titan Cryo Clock Striker", "700k–800k", tgl(31)],
        ["Jeffrey", "750k", tgl(31)],
        ["Titan Meat ball", "750k", tgl(31)],
        ["Chief Clockman", "700k", tgl(31)],
        ["Engineer Speakerman", "650k–700k", tgl(25)],
        ["Futuristic G-Man", "600k–650k", tgl(21)],
        ["Spider TV", "600k", tgl(21)],
        ["Puppet Master TV", "600k", tgl(31)],
        ["Titan Forcefield Man", "500k–550k", tgl(21)],
        ["Clone Titan TV Man", "500k", tgl(26)],
        ["Plasma Titan Cameraman", "500k", tgl(21)],
        ["Titan Abomination", "500k", tgl(31)],
        ["Titan Krampus", "400k–425k", tgl(26)],
        ["Golden Future Large Clockman", "400k", tgl(31)],
        ["Titan Glacier Tv Man", "350k–400k", tgl(31)],
        ["Titan Mafia Toilet", "350k", tgl(21)],
        ["Angelic Guardian", "300k–350k", tgl(21)],
        ["Scientist Cameraman 1337", "250k–300k", tgl(31)],
        ["Titan Clockmaker", "225k–235k", tgl(29)],
        ["Large Forcefield Cameraman", "200k–215k", tgl(29)],
        ["Owner Cameraman", "185k–200k", tgl(29)],
      ]),
      ikon,
    },
    {
      judul: t("Peluang Godly Crate", "Godly Crate chances"),
      ket: t("Di Summon, 500 Coins sekali buka. Peluangnya dari pengumuman 21 November. Karakter baru terus ditambahkan ke crate ini, jadi angkanya bisa sudah bergeser.", "At the Summon, 500 Coins each. Chances are from the 21 November announcement. New characters keep joining this crate, so they may have shifted."),
      kolom: { id: ["Unit", "Peluang", "Rarity"], en: ["Unit", "Chance", "Rarity"] },
      data: dua([
        ["Titan Speakerman 3.0", "0.0001%", "Celestial"],
        ["Jeffrey", "0.0005%", "Ultimate"],
        ["Larry", "0.05%", "Godly"],
        ["Laser Plungerwoman", "0.5%", "Mythic"],
        ["Dark TV Man", "4%", "Legendary"],
        ["Escort TV Man", "35%", "Epic"],
        ["Scarf TV Man", "60%", "Rare"],
      ]),
    },
    {
      judul: t("Unit dengan DPS tertinggi", "Highest DPS units"),
      ket: t("DPS di level maksimal, hanya yang disebut developer sejak Rebalance Update 6 November. Unit lain bisa saja lebih tinggi.", "DPS at max level, only units the developer named since the Rebalance Update of 6 November. Other units may be higher."),
      kolom: { id: ["Unit", "DPS maksimal", "Diumumkan"], en: ["Unit", "Max DPS", "Announced"] },
      data: dua([
        ["Futuristic Titan Speakerman", "190,000", t("7 Nov", "7 Nov")],
        ["Komodo", "180,000", t("7 Nov", "7 Nov")],
        ["Aurora Titan TV Man", "180,000", tgl(25)],
        ["Futuristic Titan Cameraman", "170,000", t("7 Nov", "7 Nov")],
        ["Astro Boss Toilet", "150,000", tgl(12)],
        ["Viking Speakerman", "135,000", tgl(19)],
        ["Astro Upgraded Titan Cameraman", "100,000", t("7 Nov", "7 Nov")],
      ]),
      ikon,
    },
  ],
  angka: [
    {
      judul: t("Mode event Rewind", "Rewind event modes"),
      selesai: "2027-01-16T18:00:00Z",
      ket: t("Dari update 26 Desember. Masuk lewat portal Rewind di lobby. Event-nya berakhir 16 Januari waktu New York.", "From the 26 December update. Enter through the Rewind portal in the lobby. The event ends on 16 January, New York time."),
      baris: [
        { nama: "Easter 2024", id: "Easy, 10 wave.", en: "Easy, 10 waves." },
        { nama: "Summer 2024", id: "Medium, 20 wave.", en: "Medium, 20 waves." },
        { nama: "Christmas 2024", id: "Hard, 30 wave.", en: "Hard, 30 waves." },
        { nama: "Halloween 2023", id: "Nightmare, 40 wave.", en: "Nightmare, 40 waves." },
        { nama: t("Hadiah", "Rewards"), id: "Menang memberi Coins, Rewind Tickets, dan Rewind Cores. Ada 4 badge baru, 1 untuk tiap mode.", en: "Wins give Coins, Rewind Tickets and Rewind Cores. There are 4 new badges, 1 for each mode." },
        { nama: "Rewind Quests", id: "Diambil di area Rewind.", en: "Pick them up in the Rewind area." },
      ],
    },
    {
      judul: t("Clock unit dan evolusi 5 star", "Clock units and 5-star evolutions"),
      ket: t("Unit baru di Rewind Shop sejak 26 Desember. Peluang dan DPS-nya tidak diumumkan.", "New units in the Rewind Shop since 26 December. Their chances and DPS were not announced."),
      baris: [
        { nama: "Stopwatch Clockman", id: "Legendary, dan Mythic sesudah evolusi.", en: "Legendary, and Mythic once evolved." },
        { nama: "Hourglass Large Clockman", id: "Mythic, dan Godly sesudah evolusi.", en: "Mythic, and Godly once evolved." },
        { nama: t("Unit rahasia", "Secret unit"), id: "Godly, dan Ultimate sesudah evolusi. Terungkap begitu semua pemain mengumpulkan 1.000.000 kemenangan Rewind bersama.", en: "Godly, and Ultimate once evolved. It is revealed when all players together reach 1,000,000 Rewind wins." },
        { nama: "Time Traveler Clockman", id: "Exclusive.", en: "Exclusive." },
        { nama: t("Menambah star", "Adding stars"), id: "Gabungkan 2 clock unit yang sama dengan Rewind Cores. Di 5 star, unit berevolusi ke rarity berikutnya.", en: "Merge 2 of the same clock unit with Rewind Cores. At 5 stars the unit evolves into the next rarity." },
        { nama: t("Nomor seri", "Serial numbers"), id: "Hanya untuk versi Ultimate, hasil evolusi dari unit Godly.", en: "Only on the Ultimate, which is the evolved Godly." },
      ],
    },
    {
      judul: t("Mode Gift Factory", "Gift Factory mode"),
      ket: t("Mode event Natal sejak 5 Desember. Menang di sini memberi Presents.", "The Christmas event mode since 5 December. Winning here earns Presents."),
      baris: [
        { nama: "Easy", id: "20 wave, bosnya Santa Boss Toilet.", en: "20 waves, with the Santa Boss Toilet at the end." },
        { nama: "Medium", id: "30 wave, bosnya Caroler Trio Toilet.", en: "30 waves, with the Caroler Trio Toilet." },
        { nama: "Hard", id: "40 wave, bosnya Christmas Jetpack Trio Toilet.", en: "40 waves, with the Christmas Jetpack Trio Toilet." },
        { nama: "Nightmare", id: "50 wave, bosnya Skibidi Krampus.", en: "50 waves, with Skibidi Krampus." },
      ],
    },
    {
      judul: t("Crate dan Christmas Pass", "Christmas crates and pass"),
      selesai: "2027-01-07T05:00:00Z",
      ket: t("Presents dipakai di Christmas Shop. Peluang isi dua crate ini tidak diumumkan. Event Natal berakhir 6 Januari.", "Presents are spent in the Christmas Shop. The chances in these two crates were not announced. The Christmas event ends on 6 January."),
      baris: [
        { nama: "Snow Crate", id: "100 Presents. Isinya Jolly Cameraman, Festive Speakerman, Snowboard Cameraman, Snowglobe TV Man, atau Titan Yeti TV Man (Ultimate).", en: "100 Presents. Holds Jolly Cameraman, Festive Speakerman, Snowboard Cameraman, Snowglobe TV Man or Titan Yeti TV Man (Ultimate)." },
        { nama: "Krampus Crate", id: "500 Presents. Isinya Coal Cameraman, Krampus Cameraman, Titan Yeti TV Man, atau Titan Krampus (Celestial).", en: "500 Presents. Holds Coal Cameraman, Krampus Cameraman, Titan Yeti TV Man or Titan Krampus (Celestial)." },
        { nama: "Christmas Pass", id: "100 tier. Unitnya: Hot Cocoa Speakerwoman (tier 10), Christmas Lights Speakerman (25), Wreath Camerawoman (50), Nutcracker Cameraman (75), dan Titan Clockmaker (100).", en: "100 tiers. Its units: Hot Cocoa Speakerwoman (tier 10), Christmas Lights Speakerman (25), Wreath Camerawoman (50), Nutcracker Cameraman (75) and Titan Clockmaker (100)." },
        { nama: "Pass XP", id: "Didapat dari wave yang dikalahkan serta quest harian dan mingguan. Pengalinya naik kalau kamu mengalahkan banyak toilet.", en: "Comes from waves you beat plus daily and weekly quests. Its multiplier grows as you rack up toilet kills." },
        { nama: "Advent Calendar", id: "Satu pintu tiap hari di lobby, dan hari terakhirnya 25 Desember. Pintu 25 berisi Tree Large Cameraman.", en: "One door a day in the lobby, with 25 December as the last day. Door 25 holds the Tree Large Cameraman." },
      ],
    },
    {
      judul: t("Quest pohon Natal", "Christmas tree quests"),
      selesai: "2027-01-07T05:00:00Z",
      ket: t("Quest dari Elf Camerawoman ini sudah berakhir 25 Desember. Hadiah yang sudah kamu dapat masih bisa dibuka sampai event Natal berakhir pada 6 Januari.", "These quests from the Elf Camerawoman ended on 25 December. Gifts you already earned can still be opened until the Christmas event ends on 6 January."),
      baris: [
        { nama: t("Hadiah", "Gifts"), id: "Tiap quest yang kamu selesaikan menaruh satu hadiah di bawah pohon.", en: "Every quest you finished put one gift under the tree." },
        { nama: t("Level hadiah", "Gift levels"), id: "Hadiah level 2 memberi 1,5x isi, level 3 memberi 2x.", en: "A level 2 gift gives 1.5x the reward, level 3 gives 2x." },
        { nama: t("Hadiah unit level 3", "Level 3 unit gifts"), id: "Memberi satu unit shiny tambahan.", en: "Give one extra shiny unit." },
        { nama: "Sleigh", id: "Mount pertama yang bisa terbang, untuk yang menyelesaikan semua quest-nya sebelum berakhir.", en: "The first mount that can fly, for those who finished the whole questline before it ended." },
      ],
    },
    {
      judul: t("Cara dapat Coins lebih cepat", "How to earn Coins faster"),
      ket: t("Dari catatan update resmi November dan Desember.", "From the official update notes of November and December."),
      baris: [
        { nama: t("2x tiap akhir pekan", "2x every weekend"), id: "Semua mode memberi Coins dobel, dari Sabtu pukul 02.00 WIB sampai Senin siang WIB.", en: "Every mode gives double Coins, from Friday 19:00 UTC until the end of Sunday in US Eastern time." },
        { nama: "Astro Mode", id: "Difficulty tersulit, 1.500 Coins kalau menang. Developer menyarankan unit Godly ke atas.", en: "The hardest difficulty, 1,500 Coins for a win. The developer recommends Godly units or better." },
        { nama: "AFK Farm", id: "Coins per menitnya naik sesuai mode tersulit yang pernah kamu menangkan, sampai +10 untuk Astro Mode.", en: "Coins per minute rise with the hardest mode you have beaten, up to +10 for Astro Mode." },
        { nama: "2x Coins Boost", id: "Menggandakan seluruh hasil AFK Farm. Kode ChristmasEve memberi boost 2x Coins.", en: "Doubles everything the AFK Farm gives. The code ChristmasEve includes a 2x Coins boost." },
        { nama: "Santa Gift Drops", id: "Tiap jam Santa TV Man terbang lewat dan melempar hadiah untuk semua pemain: 200 Coins, 100 Gems, atau 5 Toilet Shards. Ada sejak 25 Desember.", en: "Every hour Santa TV Man flies over and throws everyone a gift: 200 Coins, 100 Gems or 5 Toilet Shards. Added on 25 December." },
      ],
    },
    {
      judul: t("Kecepatan match dan level", "Match speed and levels"),
      ket: t("Sejak 28 November. Kamu mendapat XP dari tiap wave yang dikalahkan.", "Since 28 November. You earn XP for every wave you beat."),
      baris: [
        { nama: "1.5x", id: "Terbuka di level 10, atau dengan memberi like dan favorit atau bergabung ke grupnya.", en: "Unlocks at level 10, or by liking and favouriting the game or joining its group." },
        { nama: "2x", id: "Terbuka di level 25, atau lewat gamepass.", en: "Unlocks at level 25, or with a gamepass." },
        { nama: t("Main bareng", "In a party"), id: "Ketua party yang mengatur kecepatannya, jadi cukup dia yang punya.", en: "The party leader sets the speed, so only they need it unlocked." },
        { nama: "Endless", id: "Punya tombol 2x dan 3x sendiri.", en: "Has its own 2x and 3x buttons." },
        { nama: "Level 100", id: "Hadiahnya satu unit Ultimate rahasia yang belum dirilis.", en: "The reward is a secret Ultimate unit that is not out yet." },
      ],
    },
    {
      judul: t("Farm", "Farm units"),
      ket: t("Unit yang menghasilkan uang di dalam match.", "Units that make money during a match."),
      baris: [
        { nama: "Carrot Farmer Bunnyman", id: "600 per wave, dan kamu bisa memasang 5: total 3.000 per wave.", en: "600 per wave, and you can place 5, so 3,000 per wave in total." },
        { nama: "Corn Farmer", id: "Memberi uang ke seluruh tim. Maksimal 2 yang terpasang.", en: "Pays your whole team. You can place 2 at most." },
        { nama: "Titan Santa TV Man", id: "Melempar hadiah berisi uang tiap wave, dan memberi damage 25% lebih besar ke toilet terkuat di jangkauannya.", en: "Throws a present with money every wave and deals 25% more damage to the strongest toilet in range." },
      ],
    },
    {
      judul: t("Crate selain Godly Crate", "Other crates and their chances"),
      ket: t("Peluangnya dari pengumuman resmi masing-masing crate.", "Chances from the official announcement of each crate."),
      baris: [
        { nama: "Clone Crate", id: "Ditukar dengan unit duped. Clone Titan Speakerman 90%, Clone Titan Cameraman 9%, Clone Titan TV Man 1%.", en: "Trade in duped units for it. Clone Titan Speakerman 90%, Clone Titan Cameraman 9%, Clone Titan TV Man 1%." },
        { nama: "Speaker Armada Crate", id: "500 gem di shop. Blade Speakerman 90%, Sledgehammer Speakerman 10%, Titan Speaker Strider 0,1%.", en: "500 gems in the shop. Blade Speakerman 90%, Sledgehammer Speakerman 10%, Titan Speaker Strider 0.1%." },
        { nama: "Speaker Scientist Crate", id: "Hazmat Cameraman 70%, Physician Speakerman 29%, Engineer Speakerman 1%. Gratis satu untuk 100.000 pemain pertama yang menang di Astro Mode, asal akunnya berumur minimal 14 hari.", en: "Hazmat Cameraman 70%, Physician Speakerman 29%, Engineer Speakerman 1%. One is free for the first 100,000 players to beat Astro Mode, on accounts at least 14 days old." },
      ],
    },
    {
      judul: t("Aturan trading dan gem", "Trading and gem rules"),
      ket: t("Berlaku sejak pembersihan unit duplikat di November.", "In place since the clean-up of duplicated units in November."),
      baris: [
        { nama: t("Tanda duped", "Duped tag"), id: "Unit hasil duplikasi diberi tanda, dan nilainya jauh lebih rendah. Hacked Juggernaut Titan yang duped cuma 200k–250k.", en: "Duplicated units carry a tag and are worth far less. A duped Hacked Juggernaut Titan is only 200k–250k." },
        { nama: "Marketplace", id: "Biaya 5% dari tiap penjualan.", en: "A 5% fee on every sale." },
        { nama: "Auctions", id: "Di Trading Plaza dan Pro Plaza. Berlangsung 60 detik, tiap tawaran mengembalikan waktunya ke 10 detik, dan biayanya 10%.", en: "In the Trading Plaza and Pro Plaza. They run 60 seconds, every bid resets the timer to 10 seconds, and the fee is 10%." },
        { nama: t("Batas gem", "Gem limit"), id: "50 juta per akun, naik dari 10 juta.", en: "50 million per account, up from 10 million." },
        { nama: t("Kunci unit", "Lock units"), id: "Unit dan crate di inventory bisa dikunci supaya tidak terjual, tertukar, atau terbuka.", en: "Lock units and crates in your inventory so they cannot be sold, traded or opened by accident." },
      ],
    },
    {
      judul: t("Badge yang bisa dikejar sekarang", "Badges you can earn now"),
      ket: t("Jumlah pemiliknya dari daftar badge resmi di Roblox, 24 Desember.", "Owner counts from the official Roblox badge list, 24 December."),
      baris: [
        { nama: "Christmas 2026 Easy", id: "Sudah didapat lebih dari 1 juta pemain.", en: "More than 1 million players have it." },
        { nama: "Christmas Medium Mode", id: "Sekitar 599.000 pemain.", en: "About 599,000 players." },
        { nama: "Christmas 2026 Hard", id: "Sekitar 193.000 pemain.", en: "About 193,000 players." },
        { nama: "Christmas 2026 Nightmare", id: "Sekitar 186.000 pemain.", en: "About 186,000 players." },
        { nama: "Astro Mode", id: "Sekitar 230.000 pemain.", en: "About 230,000 players." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Kapan kode Toilet Tower Defense keluar?", "Biasanya bersama update besar, Sabtu pukul 13.00 waktu New York atau Minggu pukul 01.00 WIB. Kode juga bisa muncul mendadak saat hari libur, seperti ChristmasEve pada 24 Desember."],
      en: ["When do Toilet Tower Defense codes come out?", "Usually with the big update, on Saturday at 18:00 UTC. They can also appear without warning on holidays, like ChristmasEve on 24 December."],
    },
    {
      soal: "kode",
      id: ["Kenapa kode lama tidak bisa dipakai lagi?", "Semua kode dari Juli dan Agustus 2023 dihapus pada 31 Agustus 2023, saat trading hadir, supaya tidak dipakai akun alt berulang kali. Kode baru ada lagi mulai 6 November 2026."],
      en: ["Why do the old codes no longer work?", "Every code from July and August 2023 was removed on 31 August 2023, when trading arrived, so alt accounts could not farm them. New codes came back on 6 November 2026."],
    },
    {
      id: ["Bagaimana cara mendapat Camera Token?", "Drop yang sangat langka dari semua difficulty, Endless, dan mode event. Peluangnya lebih besar di mode yang lebih sulit. Sampai 25 Desember baru ditemukan sekitar 2.000."],
      en: ["How do I get a Camera Token?", "It is a very rare drop from any difficulty, Endless and event modes, with a better chance in harder modes. By 25 December about 2,000 had been found."],
    },
    {
      id: ["Kenapa chat trading kosong?", "Roblox hanya mengizinkan chat pribadi untuk pasangan pemain tertentu, dan umur ikut menentukan. Ini aturan Roblox, bukan bug gamenya."],
      en: ["Why is the trade chat empty?", "Roblox only allows private chats between certain players, and age is part of it. This is a Roblox rule, not a bug in the game."],
    },
    {
      id: ["Apa itu Legacy Mode?", "Lobby dan map lama yang dibuka lewat portal, dimainkan dengan unit legacy. Sekarang isinya juga event Natal 2023."],
      en: ["What is Legacy Mode?", "The old lobby and maps, opened through a portal and played with legacy units. It currently has the 2023 Christmas event too."],
    },
    {
      id: ["Tombol apa yang berguna di PC?", "Setelah memilih unit, tekan E untuk upgrade dan X dua kali untuk menjualnya."],
      en: ["Which keys are useful on PC?", "With a unit selected, press E to upgrade it and X twice to sell it."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/gMBrcxAyyp",
    id: ["Dirangkum dari catatan update di", "Discord resmi Toilet Tower Defense"],
    en: ["Summarised from the update notes on the", "official Toilet Tower Defense Discord"],
  },
  update: [
    { waktu: "2026-12-26T18:07:03Z", besar: true, kode: [], url: "https://discord.com/channels/1130182472924147854/1130183204666626128/1586445253173583973",
      id: ["2026 Rewind Event", "Empat mode event lama kembali lewat portal baru di lobby, dan Rewind Shop menjual clock unit yang bisa berevolusi."],
      en: ["2026 Rewind Event", "Four old event modes return through a new portal in the lobby, and the Rewind Shop sells clock units that can evolve."],
      rincian: {
        id: ["Mode: Easter 2024, Summer 2024, Christmas 2024, dan Halloween 2023", "Hadiah: Coins, Rewind Tickets, Rewind Cores, dan 4 badge baru", "Clock unit: Stopwatch Clockman, Hourglass Large Clockman, Time Traveler Clockman, dan satu unit yang masih dirahasiakan", "5-Star Evolutions: gabungkan 2 clock unit yang sama dengan Rewind Cores untuk menambah star", "Global Goal: unit rahasianya terungkap di 1.000.000 kemenangan Rewind semua pemain", "Traits: menunya dibuat ulang", "Perbaikan: menu unit tidak lagi macet kalau ditutup saat menjual, dan unit yang sudah terjual tidak lagi tampil di menu jual"],
        en: ["Modes: Easter 2024, Summer 2024, Christmas 2024 and Halloween 2023", "Rewards: Coins, Rewind Tickets, Rewind Cores and 4 new badges", "Clock units: Stopwatch Clockman, Hourglass Large Clockman, Time Traveler Clockman and one unit that is still secret", "5-Star Evolutions: merge 2 of the same clock unit with Rewind Cores to add a star", "Global Goal: the secret unit is revealed at 1,000,000 Rewind wins across all players", "Traits: the menu was remade", "Fixes: the units menu no longer gets stuck if you close it while selling, and sold units no longer show in the sell menu"],
      } },
    { waktu: "2026-12-25T05:26:56Z", besar: true, kode: [],
      id: ["Christmas Day Mini-Update", "Hadiah di bawah pohon Natal dibuka, Santa TV Man membagikan hadiah tiap jam, dan ada dua Admin Abuse dalam sehari."],
      en: ["Christmas Day Mini-Update", "The gifts under the Christmas tree open, Santa TV Man throws gifts every hour, and there are two Admin Abuse events in one day."],
      rincian: {
        id: ["Aurora Titan TV Man: exclusive yang hanya tersedia 24 jam, 180.000 DPS di level maksimal, dan satu-satunya unit yang bisa mengenai Astro Toilet tersembunyi", "Christmas Pack: hanya 24 jam, berisi 250 Toilet Shards, 1.000 Gems, 5.000 Coins, dan 3 Speaker Scientist Crate", "Santa Gift Drops: 200 Coins, 100 Gems, atau 5 Toilet Shards", "Advent Calendar: 25 Desember adalah hari terakhirnya", "Trading: sebagian trade tidak lagi batal saat kedua pihak memasang banyak item", "Shiny Engineer Speakerman: boost +10% miliknya diperbaiki, dan diskon maksimalnya sekarang 27,5%", "Lain-lain: portal Natal baru"],
        en: ["Aurora Titan TV Man: an exclusive available for 24 hours only, 180,000 DPS at max level, and the only unit that can hit hidden Astro Toilets", "Christmas Pack: 24 hours only, with 250 Toilet Shards, 1,000 Gems, 5,000 Coins and 3 Speaker Scientist Crates", "Santa Gift Drops: 200 Coins, 100 Gems or 5 Toilet Shards", "Advent Calendar: 25 December is its last day", "Trading: some trades no longer cancel when both sides add lots of items", "Shiny Engineer Speakerman: its +10% boost was fixed, and the max discount is now 27.5%", "Other: a new Christmas portal"],
      } },
    { waktu: "2026-12-24T10:55:35Z", besar: true, kode: ["ChristmasEve"],
      id: ["2x Coins dan kode ChristmasEve", "Untuk 24 dan 25 Desember: Coins dobel, peluang Camera Token 5x, dan kode baru dengan boost 2x luck serta 2x Coins."],
      en: ["2x Coins and the ChristmasEve code", "For 24 and 25 December: double Coins, a 5x Camera Token chance and a new code with 2x luck and 2x Coins boosts."],
      gambar: gambar("natal", "Gambar event resmi Toilet Tower Defense: toilet raksasa bertopi Santa dan bersyal merah di hadapan seorang Cameraman", "Official Toilet Tower Defense event image: a giant toilet with a Santa hat and red scarf facing a Cameraman") },
    { waktu: "2026-12-19T18:05:19Z", besar: true, kode: ["TVMenAura"],
      id: ["Episode 83", "Empat TV Man baru masuk ke Godly Crate, bersama Speaker Scientist Crate dan Viking Speakerman."],
      en: ["Episode 83", "Four new TV Men join the Godly Crate, along with the Speaker Scientist Crate and Viking Speakerman."],
      gambar: gambar("viking", "Gambar event resmi Episode 83: Viking Speakerman melompat dengan dua kapak merah di pegunungan bersalju", "Official Episode 83 event image: Viking Speakerman leaping with two red axes over snowy mountains"),
      rincian: {
        id: ["Godly Crate: John (Epic), Henry (Legendary), Terrance (Mythic), dan Bartholomew (Godly)", "Viking Speakerman: 135.000 DPS di level maksimal, dan tiap pukulan ke-3 memberi 2x damage", "Speaker Scientist Crate: gratis untuk 100.000 pemain pertama yang menang di Astro Mode"],
        en: ["Godly Crate: John (Epic), Henry (Legendary), Terrance (Mythic) and Bartholomew (Godly)", "Viking Speakerman: 135,000 DPS at max level, and every 3rd hit deals 2x damage", "Speaker Scientist Crate: free for the first 100,000 players to beat Astro Mode"],
      } },
    { waktu: "2026-12-12T18:07:54Z", besar: true, kode: [],
      id: ["Christmas Part 2 dan Episode 82", "Quest pohon Natal dari Elf Camerawoman, dengan hadiah yang bisa dinaikkan levelnya dan mount terbang pertama."],
      en: ["Christmas Part 2 and Episode 82", "Christmas tree quests from the Elf Camerawoman, with gifts you can level up and the first flying mount."],
      gambar: gambar("astro-boss", "Gambar event resmi Episode 82: Astro Boss Toilet dengan inti menyala dan empat meriam di langit senja bersalju", "Official Episode 82 event image: the Astro Boss Toilet with a glowing core and four cannons in a snowy sunset"),
      rincian: {
        id: ["Astro Boss Toilet: laser inti dan 4 meriam, 150.000 DPS di level maksimal", "Legacy: lag diperbaiki, dan wave terakhir kembali memberi hadiah", "Game pass: sekarang bisa dihadiahkan dari shop", "Ranked: unit tidak bisa lagi diganti dengan masuk ulang"],
        en: ["Astro Boss Toilet: a core laser and 4 cannons, 150,000 DPS at max level", "Legacy: lag fixed, and the last wave gives its rewards again", "Game passes: can now be gifted from the shop", "Ranked: rejoining no longer lets you swap units"],
      } },
    { waktu: "2026-12-05T18:37:34Z", besar: true, kode: ["ChristmasXP"],
      id: ["Christmas Event 2026", "Mode Gift Factory dengan 4 difficulty, Christmas Pass 100 tier, dan dua crate yang dibeli dengan Presents."],
      en: ["Christmas Event 2026", "The Gift Factory mode with 4 difficulties, a 100-tier Christmas Pass and two crates bought with Presents."],
      gambar: gambar("yeti", "Gambar event resmi Christmas 2026: Titan Yeti TV Man berbulu putih membawa pentungan es", "Official Christmas 2026 event image: the white-furred Titan Yeti TV Man carrying an icy club"),
      rincian: {
        id: ["Unit pass: dari Hot Cocoa Speakerwoman sampai Titan Clockmaker di tier 100", "Krampus Crate: berisi Titan Krampus, unit Celestial", "Northern Titan Clockman: exclusive baru di shop", "Legacy Mode: memuat event Natal 2023"],
        en: ["Pass units: from Hot Cocoa Speakerwoman to Titan Clockmaker at tier 100", "Krampus Crate: holds Titan Krampus, a Celestial unit", "Northern Titan Clockman: a new exclusive in the shop", "Legacy Mode: has the 2023 Christmas event"],
      } },
    { waktu: "2026-11-30T09:41:17Z", kode: ["MondayLuck"],
      id: ["Cyber Monday", "QTX 6070 Speakerman, Processer Cameraman, dan RAM TV Man hadir di Summon selama satu hari. Astro Mode dibuat lebih mudah, dengan uang awal yang lebih sedikit."],
      en: ["Cyber Monday", "QTX 6070 Speakerman, Processer Cameraman and RAM TV Man were in the Summon for one day. Astro Mode became easier, with less starting money."] },
    { waktu: "2026-11-28T18:27:25Z", besar: true, kode: [],
      id: ["Episode 81 dan kecepatan match", "Tombol 1,5x dan 2x di tiap match, level pemain, dan Advent Calendar."],
      en: ["Episode 81 and match speed", "1.5x and 2x buttons in every match, player levels and the Advent Calendar."],
      rincian: {
        id: ["Godly Crate: Buzzsaw Skibidi Mutant (Legendary)", "Astro Mode: Annihilator Astro Toilet, miniboss baru di wave 55", "Titan Santa TV Man: exclusive Natal yang juga menghasilkan uang", "Ranked: hadiah leaderboard sekarang sampai 300 besar"],
        en: ["Godly Crate: Buzzsaw Skibidi Mutant (Legendary)", "Astro Mode: Annihilator Astro Toilet, a new miniboss on wave 55", "Titan Santa TV Man: a Christmas exclusive that also makes money", "Ranked: leaderboard rewards now reach the top 300"],
      } },
    { waktu: "2026-11-21T18:07:20Z", besar: true, kode: [],
      id: ["Episode 80 dan Astro Mode", "Difficulty tersulit yang baru, Godly Crate, auction, dan Summon yang lebih cepat."],
      en: ["Episode 80 and Astro Mode", "A new hardest difficulty, the Godly Crate, auctions and faster summoning."],
      rincian: {
        id: ["Summon: jedanya turun dari 3 detik menjadi 1 detik, dan animasinya bisa dilewati", "Crate lama: Advanced Toilet Crate dan Ultra Toilet Crate dihapus", "Speaker Armada Crate: 500 gem di shop", "AFK Farm: tambahan Coins per menit sesuai mode tersulit yang dimenangkan", "Auto sell: unit Godly bisa ikut dijual otomatis"],
        en: ["Summon: the cooldown drops from 3 seconds to 1 second, and you can skip the animation", "Old crates: Advanced Toilet Crate and Ultra Toilet Crate removed", "Speaker Armada Crate: 500 gems in the shop", "AFK Farm: extra Coins per minute for the hardest mode you have beaten", "Auto sell: Godly units can be included"],
      } },
    { waktu: "2026-11-14T18:07:40Z", besar: true, kode: [],
      id: ["Thanksgiving Event", "Mode Thanksgiving dengan 4 difficulty, Camera Token, dan Coins dobel tiap akhir pekan. Event-nya berakhir 1 Desember."],
      en: ["Thanksgiving Event", "A Thanksgiving mode with 4 difficulties, the Camera Token and double Coins every weekend. The event ended on 1 December."],
      gambar: gambar("thanksgiving", "Gambar event resmi Thanksgiving 2026: pintu masuk Turkey Town diapit dua patung kalkun", "Official Thanksgiving 2026 event image: the Turkey Town entrance between two turkey statues"),
      rincian: {
        id: ["Corn Farmer: farm baru yang memberi uang ke seluruh tim", "Legacy Mode: event Thanksgiving 2023 dan Halloween crate", "Buff: Titan Clover Man, Electric TV Man, semua farm, dan beberapa Titan lain"],
        en: ["Corn Farmer: a new farm that pays the whole team", "Legacy Mode: the 2023 Thanksgiving event and the Halloween crate", "Buffs: Titan Clover Man, Electric TV Man, all farms and several other Titans"],
      } },
    { waktu: "2026-11-11T19:05:01Z", besar: true, kode: [],
      id: ["Lobby baru dan Clone Crate", "Lobby kembali seperti versi aslinya tapi lebih luas, dan unit duped bisa ditukar dengan tiga Titan baru."],
      en: ["New lobby and Clone Crate", "The lobby is a bigger version of the original, and duped units can be traded in for three new Titans."],
      rincian: {
        id: ["Map: versi lama dari map utama kembali", "Abysmal: sekarang difficulty yang dipilih lewat voting, bukan map sendiri", "Stun block: sistem baru, dan jumlahnya terlihat di menu unit", "Leaderboard Clone Crate: 100 penukar terbanyak tiap minggu mendapat gem"],
        en: ["Maps: the old versions of the main maps are back", "Abysmal: now a difficulty you vote for, not its own map", "Stun blocks: a new system, shown in the unit menu", "Clone Crate leaderboard: the top 100 traders each week get gems"],
      } },
    { waktu: "2026-11-07T19:33:09Z", kode: [],
      id: ["QoL Update", "Menu Units di kanan layar, tombol E dan X di PC, trait untuk farm, dan jumlah unit yang beredar dihitung ulang dari nol."],
      en: ["QoL Update", "A Units menu on the right, E and X keys on PC, traits for farms, and the count of existing units restarted from zero."] },
    { waktu: "2026-11-06T18:05:14Z", besar: true, kode: ["REBALANCE"],
      id: ["Rebalance Update", "Semua unit diseimbangkan ulang supaya rarity benar-benar berarti, dan kode hadir lagi setelah sekitar 3 tahun."],
      en: ["Rebalance Update", "Every unit was rebalanced so rarities mean something again, and codes returned after about 3 years."],
      gambar: gambar("rebalance", "Gambar event resmi Rebalance Update: Cameraman besar di samping grafik naik bertuliskan REBALANCED", "Official Rebalance Update event image: a large Cameraman next to a rising chart that says REBALANCED"),
      rincian: {
        id: ["Endless: unit slow dan knockback dilemahkan, jadi match tidak lagi berjam-jam", "Leaderboard: Ranked dan Endless dimulai ulang", "Gem: batasnya naik dari 10 juta menjadi 50 juta", "Shop: semua crate lama dihapus", "Speedrun Mode: diperbaiki, dengan loadout baru tiap minggu"],
        en: ["Endless: slow and knockback units were nerfed, so matches no longer last for hours", "Leaderboards: Ranked and Endless restarted", "Gems: the limit went from 10 million to 50 million", "Shop: all old crates removed", "Speedrun Mode: fixed, with new loadouts every week"],
      } },
    { waktu: "2026-11-01T03:40:13Z", kode: [],
      id: ["Duplikasi unit dihentikan", "Celah untuk menggandakan unit ditutup, unit hasil duplikasi diberi tanda, dan game lebih ringan di HP."],
      en: ["Unit duping stopped", "The exploit that duplicated units was closed, duplicated units got a tag, and the game runs better on phones."] },
    { waktu: "2026-05-02T17:00:55Z", kode: [],
      id: ["Legacy Update", "Portal menuju lobby dan map lama, yang dimainkan dengan unit legacy."],
      en: ["Legacy Update", "A portal to the old lobby and maps, played with legacy units."] },
  ],
};
