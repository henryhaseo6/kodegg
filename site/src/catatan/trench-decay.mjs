// Catatan KodeGG untuk TRENCH: DECAY (Roblox, studio rook.). Bahan: 22 event resmi gamenya di Roblox (12 Jul
// 2026 sampai yang dijadwalkan 2 Jan 2027), 137 badge resminya beserta jumlah pemain yang mendapatkannya, dan
// deskripsi resminya (API publik Roblox, 20 Des 2026). Nama boss, mode, faction, class, warbond, dan badge
// verbatim. Beberapa event cuma menulis "TBD"; isinya tidak ditebak, dan halamannya menyebut begitu. Badge
// menyebut "Battery" untuk misi yang di event bernama "The Marine Fort". Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
/** 454109 → "454 ribu" / "454 thousand"; 4683 → "4.683" / "4,683". */
const jumlah = (n, id) => n >= 1e6 ? `${(Math.floor(n / 1e5) / 10).toLocaleString(id ? "id-ID" : "en-US")} ${id ? "juta" : "million"}`
  : n >= 1e5 ? `${Math.round(n / 1e3)} ${id ? "ribu" : "thousand"}` : n.toLocaleString(id ? "id-ID" : "en-US");
/** Baris tabel dengan jumlah pemain di belakangnya. */
const baris = (L, id, en) => L.map(([nama, n, kId, kEn]) => ({
  nama,
  id: [kId, n ? `${id} ${jumlah(n, true)} pemain.` : "Belum ada pemain yang punya badge-nya."].filter(Boolean).join(" "),
  en: [kEn, n ? `${en} ${jumlah(n, false)} players.` : "Nobody has its badge yet."].filter(Boolean).join(" "),
}));
const TANGGAL = t("20 Desember 2026", "20 December 2026");

// [nama, jumlah pemain, keterangan ID, keterangan EN]
const BOSS = [
  ["Heavy Emissary", 16441, "Boss yang paling sering dikalahkan.", "The boss players beat most often."],
  ["Jaeger", 13936, "Datang bersama update Skyfall, Agustus 2026.", "Arrived with the Skyfall update in August 2026."],
  ["Commissar Cerebus", 9039, "Punya peluang 2% menjatuhkan Commissar Mask. Serangannya dibuat untuk menghadapi banyak pemain sekaligus.", "Has a 2% chance to drop his Commissar Mask. His attacks are built for taking on several players at once."],
  ["Big Bertha", 6433, "Bisa dihancurkan atau direbut.", "Can be destroyed or seized."],
  ["The Blinded", 3414, "Menunggu di terowongan tergelap di Mines. Dia tidak bisa melihatmu, tapi bisa mendengarmu.", "Lurks in the darkest tunnel of the Mines. He can't see you, but he can hear you."],
];
const VOSTOK_BOSS = [
  ["The Red Echelon", 4683], ["The Iron Hedgehog", 3858], ["The Bile Colossus", 1022], ["The Storm Crow", 917], ["The Grey Widow", 0], ["The Armoured Train", 0],
];
const TARTARUS = [
  ["Floor 1", 27140], ["Floor 2", 21420], ["Floor 3", 17881], ["Floor 4", 16084], ["Floor 5", 17435],
  ["The Reaper", 14223, "Boss-nya. Badge-nya bernama Death Denied.", "The boss. His badge is called Death Denied."],
];
// [nama faction, capai 100 reputation, capai reputation maksimal]
const FACTION = [["The Fourth Coalition", 19200, 14058], ["The Nomads", 16216, 9685], ["The Oathkeepers", 6271, 3894]];
const LANGKA = [
  ["The Long Road Home", 13, "Extract dari 500 misi.", "Extract from 500 missions."],
  ["Bunker 5000?!", 14, "Seal total 5.000 bunker.", "Seal 5,000 bunkers in total."],
  ["The Completionist", 22, "Kumpulkan semua badge lain.", "Collect all the other badges."],
  ["Ten out of Ten", 31, "Dapat 10 kali S rank di misi bertahan.", "Earn 10 S ranks on defence missions."],
  ["The Hundred Days", 46, "Login 100 hari berturut-turut.", "Log in 100 days in a row."],
  ["Patron Saint", 58, "Hidupkan kembali 1.000 Enlisted yang tumbang.", "Revive 1,000 fallen Enlisted."],
  ["The Immovable", 79, "Menangkan 50 misi bertahan.", "Win 50 defence missions."],
  ["The Big Game Hunter", 89, "Kalahkan Jaeger, Emissary, Blinded, Bertha, dan Cerebus masing-masing 50 kali.", "Defeat Jaeger, Emissary, Blinded, Bertha and Cerebus 50 times each."],
  ["Bunkerball Run", 90, "Selesaikan 500 bunker dalam satu run.", "Complete 500 bunkers in a single run."],
  ["The Jack of Trades", 99, "Selesaikan skill tree semua class.", "Complete the skill trees of every class."],
];

// [waktu UTC, judul ID, isi ID, judul EN, isi EN, rincian?]. Yang punya rincian tampil sebagai update besar.
const UPDATE = [
  ["2026-12-19T00:00:00Z", "Merry Christmas! dan Vostokoslavia", "Perjalanan akhirnya sampai di negeri es, bersamaan dengan event Natal.", "Merry Christmas! and Vostokoslavia", "The journey finally reached the icy lands, together with the Christmas event.", {
    id: ["Event Natal: mode terbatas, kosmetik, dan musuh baru", "Vostokoslavia: map, misi, dan cerita baru", "Faction: yang baru di Vostokoslavia", "Lainnya: item, kosmetik, dan musuh baru"],
    en: ["Christmas event: a limited mode, cosmetics and enemies", "Vostokoslavia: new maps, missions and story", "Factions: new ones in Vostokoslavia", "Also: new items, cosmetics and enemies"] }],
  ["2026-12-05T00:00:00Z", "Road to Vostokoslavia", "Chapter baru: menembus Trenchline di atas kendaraan menuju negara berikutnya di map.", "Road to Vostokoslavia", "A new chapter: ride across new Trenchlines to reach the next country on the map.", {
    id: ["Kendaraan: pilih Armored Train, Heavy Tanker, atau Farben Automobile, lalu pertahankan sampai tujuan", "Musuh: jenis baru di sepanjang jalan", "Boss: enam nama baru tercatat di badge-nya"],
    en: ["Vehicles: pick the Armored Train, Heavy Tanker or Farben Automobile, then defend it all the way", "Enemies: new ones along the road", "Bosses: six new names appear in the badges"] }],
  ["2026-11-21T00:00:00Z", "Thanksgiving", "Kosmetik dan musuh bertema Thanksgiving.", "Thanksgiving", "Thanksgiving themed cosmetics and enemies."],
  ["2026-11-14T00:00:00Z", "Don't Fear the Reaper", "Developer tidak menulis isinya di event ini. Badge untuk tujuh papan skor mingguan muncul sehari sebelumnya.", "Don't Fear the Reaper", "The developer left the contents out of this event. Badges for seven weekly leaderboards appeared the day before."],
  ["2026-10-30T23:00:00Z", "Home by Spring", "Salah satu update terbesar, dengan area campaign, misi cerita, dan World Event baru.", "Home by Spring", "One of the biggest updates, with new campaign areas, a story mission and a new World Event.", {
    id: ["Tarot Cards: kartu baru yang bisa ditukar dengan pemain lain", "Senjata: Weapon Modifications, Charms, dan Boons", "Perlengkapan: Capes dan slot Regalia", "Campaign: area baru, musuh baru, dan satu misi cerita", "Prestige: sekarang memberi hadiah", "Tartarus: badge untuk kelima floor-nya muncul sehari kemudian", "Lainnya: UI dirombak, perbaikan Division, dan bug besar dibereskan"],
    en: ["Tarot Cards: new cards you can trade with other players", "Weapons: Weapon Modifications, Charms and Boons", "Gear: Capes and a Regalia slot", "Campaign: new areas, new enemies and a story mission", "Prestige: now gives rewards", "Tartarus: badges for its five floors appeared a day later", "Also: a UI overhaul, Division improvements and major bug fixes"] }],
  ["2026-10-23T23:00:00Z", "Trenchline Improvements", "Tampilan baru di semua perangkat. Mobile dan console sekarang didukung penuh.", "Trenchline Improvements", "A new UI on every device. Mobile and console are now fully supported."],
  ["2026-10-09T23:00:00Z", "Hold the Line", "Update Halloween yang merombak misi bertahan.", "Hold the Line", "The Halloween update, which overhauled the defense maps.", {
    id: ["Map: The Railway, The Marine Fort, dan The Cathedral, lebih luas dan terbuka", "Cerita: ketiganya dirancang dengan jalan cerita", "Mode Roguelite: level baru", "Lainnya: gear dan boss baru"],
    en: ["Maps: The Railway, The Marine Fort and The Cathedral, bigger and more open", "Story: all three were designed with one in mind", "Roguelite mode: new levels", "Also: new gear and new bosses"] }],
  ["2026-09-25T23:00:00Z", "Zona The Deep", "Zona yang sepenuhnya baru.", "The Deep zone", "An entirely new zone.", {
    id: ["The Deep: nama zona barunya", "Musuh: jenis baru dan boss baru", "Hadiah: rebut senjata mereka"],
    en: ["The Deep: the name of the new zone", "Enemies: new ones, plus new bosses", "Rewards: claim their weapons"] }],
  ["2026-09-05T00:00:00Z", "The Final Push", "Event-nya tidak menyebut isi updatenya. Kode FINALPUSHUPDATE kami catat di hari yang sama.", "The Final Push", "The event does not say what was in it. We recorded the code FINALPUSHUPDATE on the same day."],
  ["2026-08-28T23:00:00Z", "Into the Deep", "Turun ke Mines yang gelap, tempat musuhnya berubah karena tidak kena matahari.", "Into the Deep", "Down into the dark Mines, where enemies have changed without the sun.", {
    id: ["Mines: area baru dengan boss di terowongan tergelapnya", "Warbond The Yanks: seragam dan BAR rifle", "Warbond The Trench Diggers: alat peledak dan lampu untuk terowongan", "The New Order: menyerbu acak dengan Tank, Soldier, dan Zeppelin", "Senjata: sistem tembak dan crosshair dirombak", "Inventory: tampilan baru"],
    en: ["Mines: a new area with a boss in its darkest tunnel", "The Yanks Warbond: a uniform and the BAR rifle", "The Trench Diggers Warbond: explosive tools and a light for the tunnels", "The New Order: random raids with Tanks, Soldiers and Zeppelins", "Guns: the gun system and crosshairs were overhauled", "Inventory: a new look"] }],
  ["2026-08-24T05:00:00Z", "Lost Pages", "Halaman cerita yang tersebar di parit, untuk dikumpulkan.", "Lost Pages", "Lore pages scattered across the trenches to collect."],
  ["2026-08-21T23:00:00Z", "The Raid", "Mode bertahan mendapat tiga mode baru dan lobby 15 pemain.", "The Raid", "The Defense mode got three new modes and 15 player lobbies.", {
    id: ["Infection Mode: PvPvE", "Raiders: PvPvE", "Defend the Point: PvE", "Lainnya: 2 Warbond dan 3 senjata baru"],
    en: ["Infection Mode: PvPvE", "Raiders: PvPvE", "Defend the Point: PvE", "Also: 2 new Warbonds and 3 new guns"] }],
  ["2026-08-15T15:52:00Z", "Skyfall", "Boss Jaeger dan perluasan sistem Division.", "Skyfall", "The Jaeger boss and a bigger Division system.", {
    id: ["Boss: Jaeger", "Warbond: Entombed In Steel dan The Syndicate", "Division: Garrison penuh dan sumbangan lewat War Table"],
    en: ["Boss: the Jaeger", "Warbonds: Entombed In Steel and The Syndicate", "Divisions: a full Garrison and War Table contributions"] }],
  ["2026-08-11T05:30:00Z", "Fraud Watch", "Boss Commissar Cerebus dibuat jauh lebih pintar.", "Fraud Watch", "Commissar Cerebus became a much smarter boss.", {
    id: ["Serangan: heavy attack baru dengan damage area", "Gerakan: dorongan area, menghindar, dan pathfinding baru", "Drop: peluang 2% mendapat Commissar Mask"],
    en: ["Attacks: new heavy attacks with area damage", "Movement: area pushback, dodging and new pathfinding", "Drop: a 2% chance at his Commissar Mask"] }],
  ["2026-08-10T04:30:00Z", "Weather Report!", "Sembilan jenis cuaca dan sekitar 20 random event baru. Musiknya juga bisa dimatikan.", "Weather Report!", "Nine kinds of weather and around 20 new random events. The music can be turned off too."],
  ["2026-08-04T03:00:00Z", "Modifiers!", "Modifier yang bisa dipilih untuk mengubah cara bermain. Makin sulit, makin besar hadiahnya.", "Modifiers!", "Modifiers you can pick to change how a run plays, with rewards for higher challenges."],
  ["2026-08-01T15:00:00Z", "Enter the Zone", "Semua area dirombak, dan sistem vote diganti Campaign Map.", "Enter the Zone", "Every area was overhauled, and a Campaign Map replaced the old vote.", {
    id: ["Area: beberapa yang baru, dan semua yang lama dirombak", "Campaign Map: pilih satu dari beberapa jalur bercabang", "Jalur: sebagian area cuma bisa dicapai lewat jalur tertentu", "Stage 5: semua jalur bertemu di Mission Objective"],
    en: ["Areas: some new, and every old one overhauled", "Campaign Map: vote between branching paths", "Paths: some areas are the only way to go deeper", "Stage 5: every path meets at the Mission Objective"] }],
  ["2026-07-22T16:00:00Z", "The Class Update", "Tiap class mendapat skill tree penuh dan kemampuannya sendiri.", "The Class Update", "Every class got a full skill tree and its own abilities.", {
    id: ["Skill tree: satu untuk tiap class", "Skill point: didapat dari menyelesaikan tantangan", "Kosmetik: yang tembus badan sudah diperbaiki"],
    en: ["Skill trees: one for every class", "Skill points: earned by completing challenges", "Cosmetics: clipping issues were fixed"] }],
  ["2026-07-20T22:00:00Z", "Cosmetics Update!", "Dua Warbond, empat senjata, dan banyak kosmetik baru.", "Cosmetics Update!", "Two Warbonds, four firearms and plenty of cosmetics."],
  ["2026-07-12T03:30:00Z", "Defend Our Country", "Mission Objective dan satu area baru.", "Defend Our Country", "New Mission Objectives and a brand new area."],
];

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Boss, Tartarus & Vostokoslavia", en: "Bosses, Tartarus & Vostokoslavia" },
    update: {
      id: "Semua update TRENCH: DECAY sejak Juli 2026: Road to Vostokoslavia, Home by Spring, Hold the Line, The Deep, dan event Natalnya. Diringkas dari event resminya di Roblox.",
      en: "Every TRENCH: DECAY update since July 2026: Road to Vostokoslavia, Home by Spring, Hold the Line, The Deep and the Christmas event. Summarised from its official Roblox events.",
    },
    panduan: {
      id: "Daftar boss, floor Tartarus, Road to Vostokoslavia, misi bertahan, faction, event Natal, dan badge paling jarang.",
      en: "Every boss, the floors of Tartarus, the Road to Vostokoslavia, defence missions, factions and the rarest badges.",
    },
  },
  diperbarui: "2026-12-20T05:47:00Z",
  ringkas: {
    id: "TRENCH: DECAY adalah squad PvE roguelite shooter di Roblox dari studio rook. Tiap permainan membawamu lewat campaign yang berbeda dan ikut mengisi peta dunia yang dipakai semua pemain. Gamenya dibuat Juli 2026, masih BETA, dan sudah dikunjungi 12,6 juta kali. Kodenya kebanyakan memberi Medals dan crate.",
    en: "TRENCH: DECAY is a squad PvE roguelite shooter on Roblox by studio rook. Every playthrough takes you through a different campaign and adds to a world map all players share. It was created in July 2026, is still in BETA, and has passed 12.6 million visits. Most of its codes give Medals and crates.",
  },
  mendatang: [
    {
      sampai: "2026-12-26T08:00:00Z",
      id: ["Kalahkan Krampus tepat di hari Natal", "Ada badge khusus bernama Krampus on Christmas Day untuk yang mengalahkannya di Christmas Crash pada 25 Desember. Developer tidak menyebut zona waktunya."],
      en: ["Beat Krampus on Christmas Day itself", "A special badge called Krampus on Christmas Day goes to players who defeat him in Christmas Crash on 25 December. The developer does not name a time zone."],
    },
    {
      sampai: "2026-12-26T02:00:00Z",
      id: ["Maps and Mayhem, 26 Desember 07.00 WIB", "Update berikutnya merombak map dan membuat ulang area."],
      en: ["Maps and Mayhem, 26 December 00:00 UTC", "The next update brings a map overhaul and remade areas."],
    },
    {
      sampai: "2027-01-01T21:43:00Z",
      id: ["Event Natal sampai 2 Januari, 04.43 WIB", "Itu jam berakhirnya event di halaman Roblox resminya, dengan mode Christmas Crash dan Christmas Pass 20 tier."],
      en: ["The Christmas event runs until 1 January, 21:43 UTC", "That is when the event ends on its official Roblox page. It includes the Christmas Crash mode and a 20 tier Christmas Pass."],
    },
    {
      sampai: "2027-01-02T02:00:00Z",
      id: ["The New Order, 2 Januari 07.00 WIB", "Update besar berikutnya sudah dijadwalkan. Developer cuma menulis bahwa mereka akan kembali."],
      en: ["The New Order, 2 January 00:00 UTC", "The next major update is already scheduled. All the developer says is that they shall return."],
    },
  ],
  ejaan: [
    { kode: "MajorDefenseBackUp", id: "empat kata disambung, dan huruf U di BackUp besar", en: "four words joined together, with a capital U in BackUp" },
    { kode: "MajorObjectives", id: "huruf M dan O besar, sisanya kecil", en: "a capital M and O, the rest in lower case" },
    { kode: "3KCCU", id: "angka 3 di depan, lalu KCCU", en: "the number 3 first, then KCCU" },
    { kode: "CODEWORKYPRIVATEPROPERTEH", id: "ujungnya PROPERTEH, bukan PROPERTY", en: "it ends in PROPERTEH, not PROPERTY" },
    { kode: "DEADWESTISINTRENCHDECAYSUNIVERSE", id: "enam kata disambung tanpa tanda baca, paling aman disalin", en: "six words joined with no punctuation, so it is safest to copy it" },
  ],
  ditolak: {
    id: "Kodenya dimasukkan lewat tombol CODES di kanan atas layar menu, sebelum masuk misi. CODEWORKYPRIVATEPROPERTEH dan THANKFULRUSSIANTURKEY baru bisa dipakai sesudah kamu mendaftar ke 2 event gamenya di Roblox.",
    en: "Codes go in through the CODES button at the top right of the menu screen, before you enter a mission. CODEWORKYPRIVATEPROPERTEH and THANKFULRUSSIANTURKEY only work after you sign up for 2 of the game's Roblox events.",
  },
  angka: [
    {
      judul: t("Boss dan yang sudah mengalahkannya", "Every boss and who has beaten it"),
      ket: t(`Jumlah pemain yang sudah mengalahkan boss itu 10 kali, dari badge resminya pada ${TANGGAL.id}. Boss Tartarus dan Vostokoslavia ada di tabel sendiri.`, `Players who have beaten each boss 10 times, from the official badges on ${TANGGAL.en}. The Tartarus and Vostokoslavia bosses have their own tables.`),
      baris: baris(BOSS, "Dikalahkan 10 kali oleh", "Beaten 10 times by"),
    },
    {
      judul: t("Boss di Road to Vostokoslavia", "Bosses on the Road to Vostokoslavia"),
      ket: t(`Urut dari yang paling banyak dikalahkan, ${TANGGAL.id}. Kamu naik Armored Train, Heavy Tanker, atau Farben Automobile, dan harus menjaganya sepanjang jalan.`, `Ordered by how many players have beaten them, ${TANGGAL.en}. You ride the Armored Train, Heavy Tanker or Farben Automobile and have to defend it along the way.`),
      baris: baris(VOSTOK_BOSS, "Dikalahkan", "Beaten by"),
    },
    {
      judul: t("Sejauh apa pemain sampai di Road to Vostokoslavia", "How far players get on the Road to Vostokoslavia"),
      ket: t(`Dari badge resminya, ${TANGGAL.id}.`, `From the official badges, ${TANGGAL.en}.`),
      baris: baris([
        [t("Hangar pertama", "First hangar"), 14460],
        ["Chapter 1", 6254],
        [t("Chapter 5 dalam satu run", "Chapter 5 in one run"), 120],
        [t("Chapter 10 dalam satu run", "Chapter 10 in one run"), 22],
        [t("Seragam atau topi tersembunyi", "A folded uniform or hidden hat"), 4540, "Dicari di sepanjang jalan.", "Look for them along the road."],
        [t("10 seragam atau topi", "10 uniforms or hats"), 1234],
      ], "Dicapai", "Reached by"),
    },
    {
      judul: t("Lima floor Tartarus", "The five floors of Tartarus"),
      ket: t(`Jumlah pemain yang menyelesaikan tiap floor, ${TANGGAL.id}. Badge-nya ada sejak 31 Oktober 2026.`, `Players who have cleared each floor, ${TANGGAL.en}. The badges have been around since 31 October 2026.`),
      baris: baris(TARTARUS, "Diselesaikan", "Cleared by"),
    },
    {
      judul: t("Misi bertahan: Railway, Battery, Cathedral", "Defence missions: Railway, Battery, Cathedral"),
      ket: t("Di pengumuman updatenya, Battery disebut The Marine Fort. Angkanya jumlah pemain yang punya badge-nya.", "The update announcement calls the Battery The Marine Fort. The numbers are players who own each badge."),
      baris: baris([
        [t("Menang di Cathedral", "Win the Cathedral"), 12896],
        [t("Menang di Railway", "Win the Railway"), 10805],
        [t("Menang di Battery", "Win the Battery"), 10804],
        [t("Menang di ketiganya", "Win all three"), 4796],
        [t("Satu kali S rank", "One S rank"), 1225],
        [t("Ketiganya di tingkat Lieutenant", "All three on Lieutenant"), 302],
        [t("S rank di ketiganya", "An S rank on all three"), 113],
      ], "Dicapai", "Done by"),
    },
    {
      judul: t("Tantangan event Natal", "Christmas event challenges"),
      ket: t(`Semuanya dari badge Christmas Crash dan Christmas Pass, ${TANGGAL.id}.`, `All from the Christmas Crash and Christmas Pass badges, ${TANGGAL.en}.`),
      baris: baris([
        [t("Main Christmas Crash sekali", "Play Christmas Crash once"), 7675],
        [t("Kalahkan Krampus", "Defeat Krampus"), 2091],
        [t("4 miniboss Natal dalam satu run", "All 4 Christmas minibosses in one run"), 1999],
        [t("Kalahkan Krampus 5 kali", "Defeat Krampus 5 times"), 60],
        [t("Pecahkan teka-teki Natal", "Solve the Christmas riddle"), 31],
        [t("Buka 12 kado di bawah pohon", "Open all 12 gifts under the tree"), 25],
        [t("Selesaikan 20 tier Christmas Pass", "Finish all 20 Christmas Pass tiers"), 6],
        [t("Kumpulkan 6 Christmas Cores", "Collect all 6 Christmas Cores"), 0],
      ], "Dicapai", "Done by"),
    },
    {
      judul: t("Faction dan reputation", "Factions and reputation"),
      ket: t("Tiga faction yang reputation-nya bisa dinaikkan. The New Order adalah musuhnya.", "The three factions you can build reputation with. The New Order is the enemy."),
      baris: FACTION.map(([nama, seratus, penuh]) => ({ nama, id: `100 reputation dicapai ${jumlah(seratus, true)} pemain, maksimal ${jumlah(penuh, true)} pemain.`, en: `100 reputation reached by ${jumlah(seratus, false)} players, maxed out by ${jumlah(penuh, false)}.` })),
    },
    {
      judul: t("Level, prestige, dan class", "Levels, prestige and classes"),
      ket: t("Skill point untuk class didapat dari menyelesaikan tantangan.", "Class skill points come from completing challenges."),
      baris: baris([
        [t("Punya 3 class", "Own 3 classes"), 36832],
        ["Level 50", 23546],
        [t("Satu skill tree selesai", "One skill tree completed"), 16516],
        ["Level 100", 7922],
        [t("Punya semua class yang tersedia", "Own every open class"), 6318],
        [t("Prestige, lalu level 100 lagi", "Prestige, then level 100 again"), 3716],
        [t("Prestige dua kali, lalu level 100 lagi", "Prestige twice, then level 100 again"), 2183],
        [t("3 skill tree selesai", "3 skill trees completed"), 1823],
      ], "Dicapai", "Reached by"),
    },
    {
      judul: t("Barang yang dicari di parit", "What to collect in the trenches"),
      ket: t(`Field page berisi cerita dunianya dan tersebar di parit. Jumlah pemainnya per ${TANGGAL.id}.`, `Field pages tell the story of the world and are scattered across the trenches. Player counts are from ${TANGGAL.en}.`),
      baris: baris([
        [t("Field page pertama", "Your first field page"), 56351],
        [t("5 part Pinfire", "All 5 Pinfire parts"), 6806],
        [t("Semua senjata", "Every gun"), 1206],
        [t("Semua 22 field page", "All 22 field pages"), 497],
        [t("Semua collectible", "Every collectible"), 175],
      ], "Dicapai", "Done by"),
    },
    {
      judul: t("Semua jenis cuaca", "Every type of weather"),
      ket: t("Daftar resmi dari update Weather Report!, Agustus 2026. Modifier Natural Disaster Survival membuat cuacanya lebih sering berubah.", "The official list from the Weather Report! update, August 2026. The Natural Disaster Survival modifier raises the weather rate."),
      baris: [
        { nama: t("Tenang", "Calm"), id: "Clear Sky.", en: "Clear Sky." },
        { nama: t("Kabut", "Fog"), id: "Drifting Haze dan Heavy Fog.", en: "Drifting Haze and Heavy Fog." },
        { nama: t("Hujan", "Rain"), id: "Drizzle, Rain, dan Thunderstorm.", en: "Drizzle, Rain and Thunderstorm." },
        { nama: t("Debu dan abu", "Dust and ash"), id: "Dust, Ashfall, dan Emberfall.", en: "Dust, Ashfall and Emberfall." },
      ],
    },
    {
      judul: t("Badge yang paling jarang", "The rarest badges"),
      ket: t(`Dari 137 badge resminya, ${TANGGAL.id}. Badge event, juara mingguan, dan Vostokoslavia tidak dihitung.`, `Out of 137 official badges, ${TANGGAL.en}. Event, weekly winner and Vostokoslavia badges are left out.`),
      baris: baris(LANGKA, "Dimiliki", "Owned by"),
    },
  ],
  sumberUpdate: {
    url: "https://www.roblox.com/games/127608823846098/TRENCH-DECAY",
    id: ["Diringkas dari event resmi TRENCH: DECAY di", "halaman gamenya di Roblox"],
    en: ["Summarised from TRENCH: DECAY's official events on its", "Roblox game page"],
  },
  update: UPDATE.map(([waktu, jId, iId, jEn, iEn, rincian]) => ({ waktu, kode: [], ...(rincian ? { besar: true, rincian } : {}), id: [jId, iId], en: [jEn, iEn] })),
  lain: [
    {
      soal: "kode",
      id: ["Kodenya keluar berkelompok bersama update besar", "Lima kode kami catat 6 Desember, sehari sesudah Road to Vostokoslavia, dan sembilan lainnya di akhir Oktober menjelang Home by Spring. Jadi cek lagi sesudah update 26 Desember."],
      en: ["Codes come in batches with big updates", "We recorded five on 6 December, a day after Road to Vostokoslavia, and nine in late October ahead of Home by Spring. So check back after the 26 December update."],
    },
    {
      soal: "kode",
      id: ["Semuanya bisa didapat tanpa membayar", "Developer menulis bahwa semua senjata, gamepass, dan kosmetik bisa dibuka gratis. Kode yang memberi Medals mempercepatnya."],
      en: ["Everything can be unlocked for free", "The developer says all weapons, gamepasses and cosmetics are free-to-play unlockable. Codes that give Medals speed that up."],
    },
    {
      soal: "update",
      id: ["Update datang Sabtu pagi waktu Indonesia", "Sejak akhir Agustus 2026, hampir semuanya dijadwalkan Sabtu pukul 06.00 atau 07.00 WIB. Cuma Lost Pages yang keluar hari Senin."],
      en: ["Updates arrive late on Friday, UTC", "Since late August 2026, almost every one has been scheduled for 23:00 UTC on Friday or 00:00 UTC on Saturday. Only Lost Pages came out on a Monday."],
    },
    {
      id: ["Nyalakan Aim Assist dan Auto Shoot kalau main di HP", "Keduanya ada di Preferences Menu, bersama FOV, Brightness, Sensitivity, dan Gamma. Daftar kontrolnya juga di menu itu."],
      en: ["Turn on Aim Assist and Auto Shoot on mobile", "Both are in the Preferences Menu, along with FOV, Brightness, Sensitivity and Gamma. The list of controls is there too."],
    },
    {
      id: ["Senjata yang sama bisa punya perk berbeda", "Perk tiap senjata acak, jadi bandingkan dulu sebelum membuang yang dobel."],
      en: ["The same gun can have different perks", "Every weapon rolls random perks, so compare duplicates before getting rid of one."],
    },
    {
      id: ["Major Orders dikerjakan semua pemain", "Misi ini dihitung dari semua server sekaligus, jadi permainanmu ikut menyumbang walau kamu bermain sendiri."],
      en: ["Major Orders are shared by everyone", "These missions count progress from every server at once, so your runs contribute even when you play alone."],
    },
    {
      id: ["Tujuh papan skor mingguan", "Classic, Tartarus Keep, Modifier Mayhem, One Chance, Boss Rush, The Long Mile, dan Scavenger Hunt. Juara tiap minggunya mendapat badge sendiri."],
      en: ["Seven weekly leaderboards", "Classic, Tartarus Keep, Modifier Mayhem, One Chance, Boss Rush, The Long Mile and Scavenger Hunt. Each week's winner gets a badge of its own."],
    },
  ],
  gambar: [],
};
