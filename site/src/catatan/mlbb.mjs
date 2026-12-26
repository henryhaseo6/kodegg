// Catatan KodeGG untuk Mobile Legends: Bang Bang. Bahan: patch notes 2.1.88, 2.2.16, dan 2.2.38 di situs resminya (dibaca dalam
// dua bahasa, 22 Des 2026), peringkat hero di mobilelegends.com/rank, dan ekspor Discord resminya (#official-news, #announcements).
// M8 Pass, event Follow, Battle Privileges, dan skin Januari: #official-news, 26 Des 2026.
// Istilah Indonesia mengikuti situs resminya. Tak ada yang diuji di dalam game. Tanggal acara memakai jam server gamenya.
//
// Situsnya aplikasi JavaScript: curl cuma dapat kerangkanya, jadi baca lewat browser. Tiap season baru (±3 bulan): entri update,
// baris SEASON, angka Battlefield, hero barunya, dan PERINGKAT (rank → Past 7 days). Discord resminya tak pernah menulis kode redeem.
const t = (id, en) => ({ id, en });
const A = "https://www.mobilelegends.com/news/articleldetail?newsid=";
/** Gambar resmi Moonton dari Discord-nya, dipotong 16:9: public/assets/catatan/mlbb/. */
const gambar = (berkas, id, en) => ({ src: `/assets/catatan/mlbb/${berkas}.webp`, besar: `/assets/catatan/mlbb/${berkas}-besar.webp`, lebar: 768, tinggi: 432, id, en });
/** Potret hero dari halaman peringkat resminya. */
export const potret = (nama) => `/assets/catatan/mlbb/hero/${nama.toLowerCase()}.webp`;

/** [hero, pick, win, ban] dalam persen: Past 7 days, semua rank, diperbarui situsnya 22 Des 2026 01:11. */
export const MENANG = [
  ["Marcel", "0.31", "58.96", "36.40"], ["Argus", "0.66", "57.04", "1.82"], ["Khufra", "0.45", "56.45", "2.89"], ["Floryn", "1.03", "56.23", "12.46"],
  ["Diggie", "0.20", "56.13", "3.95"], ["Masha", "0.28", "56.05", "14.23"], ["Bruno", "0.92", "55.94", "1.43"], ["Lolita", "0.07", "55.40", "0.15"],
  ["Minotaur", "0.85", "55.30", "6.41"], ["Rafaela", "0.63", "55.03", "4.62"],
];
export const BAN = [
  ["Hirara", "0.78", "52.69", "58.59"], ["Belerick", "1.69", "52.19", "44.11"], ["Obsidia", "2.03", "51.70", "42.00"], ["Sun", "1.67", "52.24", "41.56"],
  ["Estes", "0.61", "51.76", "40.14"], ["Marcel", "0.31", "58.96", "36.40"], ["Nolan", "1.56", "47.90", "27.46"], ["Saber", "1.19", "49.89", "26.28"],
  ["Eudora", "1.75", "50.07", "25.63"], ["Dori", "0.80", "46.15", "23.80"],
];
const persen = (d) => ({ id: d.map(([n, ...a]) => [n, ...a.map((x) => `${x.replace(".", ",")}%`)]), en: d.map(([n, ...a]) => [n, ...a.map((x) => `${x}%`)]) });
const KOLOM = { id: ["Hero", "Pick rate", "Win rate", "Ban rate"], en: ["Hero", "Pick rate", "Win rate", "Ban rate"] };

/** [season, patch, mulai, hero baru, catatan id, catatan en] */
export const SEASON = [
  ["S43", "Whimsical Tour", "2026-12-16", "Dori", "Khufra \"Count of Curses\"", "Khufra \"Count of Curses\""],
  ["S42", "Starward Decade", "2026-09-16", "–", "Tampilan baru untuk 8 hero, ulang tahun ke-10", "New looks for 8 heroes, 10th Anniversary"],
  ["S41", "Scarlet Embers", "2026-06-17", "Hirara", "Hampir semua Roamer klasik diperkuat", "Most classic Roamers buffed"],
  ["S40", "Decisive Moment", "2026-03-11", "Marcel", "Penyesuaian besar Mage Mid Lane", "Mid Lane Mage balance pass"],
  ["S39", "Cloudrise", "2025-12-18", "Sora", "Conceal dan Dire Hit diubah", "Conceal and Dire Hit reworked"],
  ["S38", "Abyss Reborn", "2025-09-17", "Obsidia", "Project NEXT 2025, Map Change pertama", "Project NEXT 2025, the first Map Change"],
  ["S37", "Phoenix Empress Rising", "2025-06-18", "Zetian", "–", "–"],
];

const UPDATE = [
  {
    waktu: "2026-12-26T00:00:00Z", kode: [],
    id: ["M8 Pass dan skin gratis Alpha \"Nazar Sentinel\"", "Event M8 di dalam game mulai 1 Januari, dan beberapa skin baru untuk Januari diumumkan."],
    en: ["The M8 Pass and a free Alpha \"Nazar Sentinel\" skin", "The in-game M8 events start on 1 January, and several new skins for January were announced."],
    rincian: {
      id: ["Alpha \"Nazar Sentinel\": gratis di Level 45 M8 Pass, yang mulai 1 Januari", "Freya \"Ardent Blaze\" dan \"Blaze of Dawn\": skin eksklusif M8 untuk pembeli pass, dan yang kedua terbuka di Level 75", "Event Follow sampai 31 Desember: hadiah harian karena membagikan event M8", "Skin juara M7: Grock \"Colossus of Light\" dan Lapu-Lapu \"Aurora Gaming PH\", segera hadir", "StarLight Januari: Lukas \"Wildfang Reckoner\", mulai 1 Januari"],
      en: ["Alpha \"Nazar Sentinel\": free at Level 45 of the M8 Pass, which starts on 1 January", "Freya \"Ardent Blaze\" and \"Blaze of Dawn\": M8 exclusive skins for pass buyers, with the second one unlocked at Level 75", "Follow event until 31 December: daily rewards for sharing the M8 event", "M7 champion skins: Grock \"Colossus of Light\" and Lapu-Lapu \"Aurora Gaming PH\", coming soon", "January StarLight: Lukas \"Wildfang Reckoner\", from 1 January"],
    },
  },
  {
    waktu: "2026-12-16T00:00:00Z", besar: true, kode: [], url: `${A}3774759`,
    gambar: gambar("dori", "Gambar resmi Dori, hero baru Mobile Legends di season 43", "Official art of Dori, the new Mobile Legends hero in season 43"),
    id: ["Season 43: Whimsical Tour (patch 2.2.38)", "Hero baru Dori, EXP Lane yang jauh lebih cepat naik level, dan pengaturan sebelum match yang dirombak."],
    en: ["Season 43: Whimsical Tour (patch 2.2.38)", "The new hero Dori, an EXP Lane that levels up much faster, and a rebuilt pre-match setup."],
    rincian: {
      id: ["Hero baru: Dori – Shepherd of Smiles, Mage dengan jangkauan skill yang panjang", "Perubahan besar pada tiga hero: Ruby dan Lancelot diperkuat, Masha diperlemah", "Hero EXP Lane dapat jauh lebih banyak EXP, dan Jungler lebih sedikit", "Retribution dan Blessing-nya dirombak", "Bounty Lane menggantikan Needed Lane: antrean lebih cepat dan emblem berlevel lebih tinggi", "Beginner Mode: equipment terbeli otomatis", "Mode Bang Bang, mode Arcade baru, menyusul 24 Desember"],
      en: ["New hero: Dori – Shepherd of Smiles, a Mage with a long casting range", "Major changes to three heroes: Ruby and Lancelot go up, Masha goes down", "EXP Lane heroes get much more EXP, and Junglers get less", "Retribution and its Blessing were reworked", "Bounty Lane replaces Needed Lane: faster matchmaking and higher-level emblems", "Beginner Mode: equipment is bought automatically", "Bang Bang Mode, a new Arcade mode, follows on 24 December"],
    },
  },
  {
    waktu: "2026-12-04T00:00:00Z", kode: [],
    gambar: gambar("friend-fest", "Gambar resmi event Team Gathering dengan skin Faramis Starseer Bishop", "Official Team Gathering event art with the Faramis Starseer Bishop skin"),
    id: ["Friend Fest dan kolaborasi Avatar: The Last Airbender", "Rangkaian event sampai 17 Januari. Beberapa skin bisa didapat gratis, tapi cuma di wilayah yang dapat kolaborasinya."],
    en: ["Friend Fest and the Avatar: The Last Airbender collab", "A run of events until 17 January. Several skins can be earned for free, but only in regions that have the collab."],
    rincian: {
      id: ["Zilong \"Aang\": ditukar dengan Friend Coins di Event Shop", "Faramis \"Starseer Bishop\": dari Team Gathering, 11 Desember sampai 4 Januari", "Natan \"Tempus Admiral\": dari bermain match, 18 Desember sampai 17 Januari", "Minigame Farm Pals sebagai sumber Friend Coins"],
      en: ["Zilong \"Aang\": bought with Friend Coins in the Event Shop", "Faramis \"Starseer Bishop\": from Team Gathering, 11 December to 4 January", "Natan \"Tempus Admiral\": from playing matches, 18 December to 17 January", "The Farm Pals minigame as a source of Friend Coins"],
    },
  },
  {
    waktu: "2026-11-20T00:00:00Z", kode: [],
    gambar: gambar("card-brawl", "Gambar resmi mode Card Brawl", "Official Card Brawl mode art"),
    id: ["Mode Card Brawl", "Brawl dengan kartu upgrade yang dipilih di beberapa ronde. Event tantangannya berlangsung sampai 14 Desember."],
    en: ["Card Brawl mode", "A Brawl where you pick upgrade cards over several rounds. Its challenge event ran until 14 December."],
  },
  {
    waktu: "2026-11-11T00:00:00Z", kode: [],
    id: ["Popol and Kupa versi baru", "Menyerang target yang sama memberi keduanya Attack Speed dan Movement Speed, dan Popol sekarang bisa menunggangi Kupa."],
    en: ["Revamped Popol and Kupa", "Attacking the same target gives them both Attack Speed and Movement Speed, and Popol can now ride Kupa."],
  },
  {
    waktu: "2026-09-28T00:00:00Z", besar: true, kode: [], url: `${A}3503357`,
    gambar: gambar("map-changes", "Gambar resmi empat Map Changes: Healing Turtle, Golden Turret, Revealing Wisps, dan Flying Cloud", "Official art of the four Map Changes: Healing Turtle, Golden Turret, Revealing Wisps and Flying Cloud"),
    id: ["Map Changes 2026", "Tiga perubahan map baru, dan Flying Cloud kembali dengan tampilan baru."],
    en: ["Map Changes 2026", "Three new map changes, and Flying Cloud returns with a new look."],
    rincian: {
      id: ["Healing Turtle: Turtle yang dikalahkan ikut mendorong lane dan memulihkan HP tim", "Golden Turret: menghancurkan Turret memberi jauh lebih banyak Gold untuk satu tim", "Revealing Wisps: Vision Wisp di seluruh map memperlihatkan musuh di dekatmu"],
      en: ["Healing Turtle: a defeated Turtle helps push a lane and restores your team's HP", "Golden Turret: destroying a Turret gives the whole team much more Gold", "Revealing Wisps: Vision Wisps across the map reveal enemies near you"],
    },
  },
  {
    waktu: "2026-09-16T00:00:00Z", besar: true, kode: [], url: `${A}3503357`,
    gambar: gambar("s42", "Gambar resmi season 42 Starward Decade dengan delapan hero yang diperbarui", "Official season 42 Starward Decade art with the eight revamped heroes"),
    id: ["Season 42: Starward Decade (patch 2.2.16)", "Season ulang tahun ke-10: delapan hero dengan tampilan baru dan desain baru Sanctum Island."],
    en: ["Season 42: Starward Decade (patch 2.2.16)", "The 10th Anniversary season: eight heroes with new looks and a redesigned Sanctum Island."],
    rincian: {
      id: ["Tampilan baru: Bruno, Clint, Kadita, Badang, Masha, Luo Yi, Brody, dan Paquito", "Skill Masha dan Bruno ikut diperbarui", "Gold dasar Horned Lizard, Fire Beetle, dan Lava Golem turun 13%", "Batas Team Bounty turun dari 2.000 ke 1.500", "Pilihan target baru: Lowest Effective HP"],
      en: ["New looks: Bruno, Clint, Kadita, Badang, Masha, Luo Yi, Brody and Paquito", "Masha's and Bruno's skills were updated as well", "Base Gold from the Horned Lizard, Fire Beetle and Lava Golem drops by 13%", "The Team Bounty threshold drops from 2,000 to 1,500", "A new targeting option: Lowest Effective HP"],
    },
  },
  {
    waktu: "2026-09-04T00:00:00Z", kode: [],
    gambar: gambar("classic", "Gambar resmi kembalinya lima hero klasik", "Official art for the return of five classic heroes"),
    id: ["Ulang tahun ke-10 dan Classic Heroes", "Vexana, Zilong, Akai, Chou, dan Yi Sun-shin versi lama kembali sampai 1 November. Event-nya juga membagikan Nana \"Stardust Dreamer\" gratis."],
    en: ["10th Anniversary and Classic Heroes", "The old versions of Vexana, Zilong, Akai, Chou and Yi Sun-shin returned until 1 November. The event also gave away Nana \"Stardust Dreamer\"."],
  },
  {
    waktu: "2026-08-13T00:00:00Z", kode: [],
    id: ["Chaos Clash Phase II", "Mode Arcade ini kembali dengan Guest Heroes acak, portal, dan Safe Zone yang pusatnya berpindah-pindah."],
    en: ["Chaos Clash Phase II", "The Arcade mode returned with random Guest Heroes, portals and a Safe Zone whose center moves around."],
  },
  {
    waktu: "2026-08-05T00:00:00Z", kode: [],
    id: ["Kaja versi baru", "Kaja bisa terbang menembus medan, dan Ultimate-nya membuat zona yang mengurung musuh sambil menarik targetnya."],
    en: ["Revamped Kaja", "Kaja can fly through terrain, and his Ultimate creates a zone that traps enemies while dragging the target."],
  },
  {
    waktu: "2026-06-17T00:00:00Z", besar: true, kode: [], url: `${A}3314600`,
    gambar: gambar("s41", "Gambar resmi season 41 Scarlet Embers dengan Hirara", "Official season 41 Scarlet Embers art with Hirara"),
    id: ["Season 41: Scarlet Embers (patch 2.1.88)", "Hero baru Hirara, dan hampir semua Roamer klasik diperkuat."],
    en: ["Season 41: Scarlet Embers (patch 2.1.88)", "The new hero Hirara, and buffs for most classic Roamers."],
    rincian: {
      id: ["Hero baru: Hirara – Fallen Scarlet, Assassin dengan skill yang bisa digabung", "Roaming Blessing: masa pengurangan Gold dan EXP jadi 8 menit, dan Cooldown Conceal turun dari 80 ke 60 detik", "Map Brawl baru: Necrokeep", "Tampilan kontrol bisa diubah saat match berlangsung"],
      en: ["New hero: Hirara – Fallen Scarlet, an Assassin whose skills can be combined", "Roaming Blessing: the reduced Gold period is now 8 minutes, and Conceal's cooldown drops from 80 to 60 seconds", "A new Brawl map: Necrokeep", "The control layout can be changed during a match"],
    },
  },
  {
    waktu: "2026-04-23T00:00:00Z", kode: [],
    id: ["Mode Frozen Sea Showdown", "Semua pemain memakai Franco. Tiap kill membuatmu lebih kuat, dan hook-nya dapat efek acak."],
    en: ["Frozen Sea Showdown mode", "Everyone plays Franco. Each kill makes you stronger, and hooks gain random effects."],
  },
  {
    waktu: "2026-03-11T00:00:00Z", besar: true, kode: [],
    gambar: gambar("s40", "Gambar resmi season 40 Decisive Moment dengan Marcel", "Official season 40 Decisive Moment art with Marcel"),
    id: ["Season 40: Decisive Moment", "Hero baru Marcel, dan sebagian besar Mage Mid Lane disesuaikan."],
    en: ["Season 40: Decisive Moment", "The new hero Marcel, and adjustments for most Mid Lane Mages."],
    rincian: {
      id: ["Hero baru: Marcel, hero Roaming dengan banyak Crowd Control", "Atribut dan biaya Mana kebanyakan Mage Mid Lane didekatkan ke rata-rata"],
      en: ["New hero: Marcel, a Roaming hero with plenty of Crowd Control", "Attributes and Mana costs of most Mid Lane Mages were moved closer to the average"],
    },
  },
  {
    waktu: "2025-12-18T00:00:00Z", besar: true, kode: [],
    gambar: gambar("s39", "Gambar resmi patch Cloudrise dengan Sora", "Official Cloudrise patch art with Sora"),
    id: ["Season 39: Cloudrise", "Hero baru Sora, dan fitur untuk merekam serta membagikan klip."],
    en: ["Season 39: Cloudrise", "The new hero Sora, and a feature to record and share clips."],
    rincian: {
      id: ["Hero baru: Sora – Shifting Cloud, dengan tiga bentuk awan: Wispy Cloud, Stormy Cloud, dan Fluffy Cloud", "Conceal dan Dire Hit diubah", "Tombol melayang untuk merekam video kapan saja"],
      en: ["New hero: Sora – Shifting Cloud, with three cloud forms: Wispy Cloud, Stormy Cloud and Fluffy Cloud", "Conceal and Dire Hit were reworked", "A floating button to record video at any time"],
    },
  },
  {
    waktu: "2025-09-17T00:00:00Z", besar: true, kode: [],
    gambar: gambar("s38", "Gambar resmi Project NEXT 2025 dengan Obsidia", "Official Project NEXT 2025 art with Obsidia"),
    id: ["Season 38: Project NEXT 2025", "Patch Abyss Reborn: hero baru Obsidia, tiga hero yang diperbarui, dan Map Change tahunan pertama."],
    en: ["Season 38: Project NEXT 2025", "The Abyss Reborn patch: the new hero Obsidia, three revamped heroes and the first annual Map Change."],
    rincian: {
      id: ["Hero baru: Obsidia, Marksman", "Hero yang diperbarui: Alice, Dyrroth, dan Thamuz", "Map Change: Expanding River, Dangerous Grass, Broken Walls, dan Flying Cloud", "Sistem Achievement baru"],
      en: ["New hero: Obsidia, a Marksman", "Revamped heroes: Alice, Dyrroth and Thamuz", "Map Change: Expanding River, Dangerous Grass, Broken Walls and Flying Cloud", "A new Achievement system"],
    },
  },
  {
    waktu: "2025-06-18T00:00:00Z", kode: [],
    id: ["Season 37: Phoenix Empress Rising", "Hero baru Zetian."],
    en: ["Season 37: Phoenix Empress Rising", "The new hero Zetian."],
  },
];

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Season 43, Dori & Peringkat Hero", "Season 43, Dori & Hero Rankings"),
    update: t(
      "Semua season Mobile Legends sejak S37: hero baru, hero yang diperbarui, Map Changes, dan mode barunya.",
      "Every Mobile Legends season since S37: new heroes, revamps, Map Changes and new modes.",
    ),
    panduan: t(
      "Win rate dan ban rate hero terbaru, skill Dori, angka patch 2.2.38, jadwal Friend Fest, dan Mode Bang Bang.",
      "Current hero win and ban rates, Dori's skills, patch 2.2.38 numbers, Friend Fest dates and Bang Bang Mode.",
    ),
  },
  diperbarui: "2026-12-26T20:26:00Z",
  gambarAtas: { src: "/assets/catatan/mlbb-atas.webp", besar: "/assets/catatan/mlbb-atas-1200.webp", lebar: 768, tinggi: 432 },
  gambarMilik: "Moonton",
  gambarAsal: t("dari Discord dan situs resminya", "comes from its official Discord and website"),
  ringkas: t(
    "Mobile Legends: Bang Bang adalah MOBA 5v5 dari Moonton untuk Android dan iOS. Season baru datang tiap tiga bulan, dan season 43, Whimsical Tour, mulai 16 Desember 2026 dengan hero baru Dori. Kode redeem-nya jarang, dan hampir selalu dibagikan saat siaran langsung.",
    "Mobile Legends: Bang Bang is a 5v5 MOBA by Moonton for Android and iOS. A new season arrives every three months, and season 43, Whimsical Tour, began on 16 December 2026 with the new hero Dori. Redeem codes are rare and mostly shared during live streams.",
  ),
  mendatang: [
    {
      sampai: "2026-12-31T00:00:00Z",
      id: ["Battle Privileges sampai 30 Desember", "Pada 27 Desember kamu mendapat Double Star-raising Points dan Double Protection Points, masing-masing satu kali. Dari 28 sampai 30 Desember, semua hero dan 100 skin bisa dicoba gratis."],
      en: ["Battle Privileges until 30 December", "On 27 December you get Double Star-raising Points and Double Protection Points, once each. From 28 to 30 December, all heroes and 100 skins are free to try."],
    },
    {
      sampai: "2027-01-01T00:00:00Z",
      id: ["Event Follow M8 sampai 31 Desember", "Tiap hari kamu membagikannya, kamu mendapat 10 Guess Coins. Sesudah membagikannya di 5 hari, ada 2 Banners of Morale."],
      en: ["The M8 Follow event ends on 31 December", "Each day you share it, you get 10 Guess Coins. Once you have shared on 5 days, you get 2 Banners of Morale."],
    },
    {
      sampai: "2027-01-07T00:00:00Z",
      id: ["Bang Bang Mode Challenge sampai 6 Januari", "Mode Arcade 5v5 baru ini sudah dibuka. Misinya memberi hadiah dan Friend Coins, yang bisa ditukar dengan skin."],
      en: ["Bang Bang Mode Challenge ends on 6 January", "The new 5v5 Arcade mode is live. Its tasks give rewards and Friend Coins, which you can trade for a skin."],
    },
    {
      sampai: "2027-01-01T00:00:00Z",
      id: ["Overdrive menyusul 31 Desember", "Aturan kedua Mode Bang Bang, dengan Cooldown yang jauh lebih pendek."],
      en: ["Overdrive follows on 31 December", "The second rule set for Bang Bang Mode, with much shorter cooldowns."],
    },
    {
      sampai: "2027-01-05T00:00:00Z",
      id: ["Team Gathering sampai 4 Januari", "Faramis \"Starseer Bishop\" gratis dari misinya. Lebih cepat kalau satu tim, maksimal 10 orang."],
      en: ["Team Gathering ends on 4 January", "Its tasks give Faramis \"Starseer Bishop\" for free. It goes faster in a team of up to 10 players."],
    },
    {
      sampai: "2027-01-18T00:00:00Z",
      id: ["Friend Fest sampai 17 Januari", "Tukarkan Friend Coins dan Harmony Badges sebelum itu."],
      en: ["Friend Fest ends on 17 January", "Spend your Friend Coins and Harmony Badges before then."],
    },
    {
      sampai: "2027-01-24T00:00:00Z",
      id: ["M8 World Championship di Istanbul, 2 sampai 23 Januari", "Swiss Stage 3 sampai 10 Januari, Knockout Stage 14 sampai 19 Januari, dan Grand Finals 23 Januari. Event di dalam gamenya mulai 1 Januari, dan Level 45 M8 Pass memberi Alpha \"Nazar Sentinel\" gratis."],
      en: ["The M8 World Championship in Istanbul, 2 to 23 January", "Swiss Stage 3 to 10 January, Knockout Stage 14 to 19 January, and Grand Finals on 23 January. The in-game events start on 1 January, and Level 45 of the M8 Pass gives Alpha \"Nazar Sentinel\" for free."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Tukarkan di mobilelegends.com/redeem dengan ID Game dan ID Zone, dua angka di bawah avatar profilmu (Zone ada di dalam kurung). Kode Verifikasi-nya dikirim ke kotak pesan di dalam game dan berlaku 30 menit. Banyak kode Mobile Legends dibatasi jumlah pemakaiannya, jadi kode yang belum lama pun bisa ditolak.",
    "Redeem at mobilelegends.com/redeem with your Game ID and Zone ID, the two numbers under your profile avatar (the Zone is in brackets). The verification code is sent to your in-game mailbox and lasts 30 minutes. Many Mobile Legends codes have a limited number of uses, so even a recent one can be rejected.",
  ),
  tabel: [
    {
      judul: t("Hero dengan win rate tertinggi", "Heroes with the highest win rate"),
      ket: t(
        "Dari halaman peringkat resminya: 7 hari terakhir, semua rank, per 22 Desember 2026. Jadi hampir semuanya sudah memakai patch season 43. Win rate hero yang jarang dipakai, seperti Lolita, lebih mudah naik turun.",
        "From the official ranking page: the past 7 days, all ranks, as of 22 December 2026, so nearly all of it is on the season 43 patch. Win rates of rarely picked heroes, such as Lolita, swing more easily.",
      ),
      kolom: KOLOM, data: persen(MENANG), ikon: { url: potret, kolom: [0] },
    },
    {
      judul: t("Hero yang paling sering di-ban", "The most banned heroes"),
      ket: t(
        "Sumber dan waktunya sama. Marcel satu-satunya yang masuk kedua tabel. Dori sering di-ban walau win rate-nya masih 46,15% di minggu pertama. Angka terbarunya ada di mobilelegends.com/rank.",
        "Same source and period. Marcel is the only hero in both tables. Dori is banned often even though her win rate is still 46.15% in the first week. Live numbers are at mobilelegends.com/rank.",
      ),
      kolom: KOLOM, data: persen(BAN), ikon: { url: potret, kolom: [0] },
    },
    {
      judul: t("Semua season sejak S37", "Every season since S37"),
      ket: t("Tanggal mulainya dari pengumuman resmi. Season 42 selesai 15 Desember 2026 pukul 21:59:59 jam server.", "Start dates come from the official announcements. Season 42 ended on 15 December 2026 at 21:59:59 server time."),
      kolom: { id: ["Season", "Patch", "Mulai", "Hero baru", "Yang lain"], en: ["Season", "Patch", "Started", "New hero", "Also"] },
      data: { id: SEASON.map(([a, b, c, d, e]) => [a, b, c, d, e]), en: SEASON.map(([a, b, c, d, , f]) => [a, b, c, d, f]) }, ikon: { url: potret, kolom: [3] },
    },
  ],
  angka: [
    {
      judul: t("Skill Dori", "Dori's skills"),
      ket: t("Dari profil hero dan patch notes resminya. Angkanya untuk level skill pertama.", "From the official hero profile and patch notes. The numbers are for the first skill level."),
      baris: [
        { nama: t("Pasif: Merry Mark", "Passive: Merry Mark"), id: "Damage skill Dori memberi mark selama 4,5 detik. Kena skill lagi, mark itu meledak: 215 (+15*Level Hero) (+1.1 Total Magic Power) Magic Damage. Tiap memakai skill, Dori dapat 30% Movement Speed selama 1 detik.", en: "Dori's skill damage applies a mark for 4.5 seconds. Another skill hit detonates it for 215 (+15*Hero Level) (+1.1 Total Magic Power) Magic Damage. Each cast gives Dori 30% Movement Speed for 1 second." },
        { nama: "Skill 1: Timid Courage", id: "Memberikan damage ke lawan di sekitar, menyebabkan knockback, dan mendapatkan shield. Damage 250 (+0.8 Total Magic Power), shield 300 (+1.5 Total Magic Power) selama 3 detik.", en: "Damages nearby enemies, knocks them back and gives Dori a shield. Damage 250 (+0.8 Total Magic Power), shield 300 (+1.5 Total Magic Power) for 3 seconds." },
        { nama: "Skill 2: Banner Twirl", id: "Memberikan damage dan slow ke lawan di area cincin. Damage 300 (+1.2 Total Magic Power).", en: "Damages and slows enemies in a ring-shaped area. Damage 300 (+1.2 Total Magic Power)." },
        { nama: "Skill 3: Starlit Parade", id: "Memberikan damage dan stun ke lawan di area cincin yang lebih luas.", en: "Damages and stuns enemies in a larger ring-shaped area." },
        { nama: t("Cara mainnya", "How to play her"), id: "Saran resminya: bersihkan minion dan ganggu lawan dengan Skill 2, lalu cari kesempatan stun dengan Skill 3. Saat teamfight, bantu tim dari jauh.", en: "The official advice: clear waves and poke with Skill 2, then look for a stun with Skill 3. In teamfights, support your team from range." },
      ],
    },
    {
      judul: t("Patch 2.2.38: yang berubah di Battlefield", "Patch 2.2.38: what changed on the Battlefield"),
      ket: t("Angka lama dan barunya dari patch notes resmi.", "Old and new values from the official patch notes."),
      baris: [
        { nama: "EXP Lane", id: "EXP dari siege minion naik banyak antara menit 2 dan 5. Sebelumnya hero EXP Lane tertinggal level dari Jungler.", en: "Siege minions give much more EXP between minutes 2 and 5. Until now, EXP Lane heroes fell behind Junglers in level." },
        { nama: "Retribution", id: "Damage aktifnya dari 750 (+150*Level Hero) jadi 1.000 (+200*menit pertandingan). Bonus 60% hadiah creep sesudah menit 5 dihapus.", en: "Active damage goes from 750 (+150*Hero Level) to 1,000 (+200*match minutes). The extra 60% creep rewards after minute 5 are gone." },
        { nama: "Blessing Retribution", id: "Sekarang 2 Adaptive Attack (Marksman, Mage, Fighter, Assassin) atau 25 Max HP (Tank, Support) tiap creep, kill, atau assist, sampai 40 stack.", en: "Now 2 Adaptive Attack (Marksman, Mage, Fighter, Assassin) or 25 Max HP (Tank, Support) per creep, kill or assist, up to 40 stacks." },
        { nama: t("Jungle lawan", "Enemy jungle"), id: "Damage yang kamu terima di jungle lawan naik 20% selama 5 menit pertama. Dulu cuma 2 menit.", en: "You take 20% more damage in the enemy jungle for the first 5 minutes. It used to be 2 minutes." },
        { nama: "Turtle", id: "Bonus sesudah shield jadi (25+3*level) Adaptive Attack.", en: "The bonus that comes with the shield is now (25+3*level) Adaptive Attack." },
        { nama: "Healing Turtle", id: "True Damage tiap Turtle pendamping ke Turret naik dari 1.000 ke 1.500.", en: "True Damage per Turtle companion against a Turret goes from 1,000 to 1,500." },
        { nama: "Golden Turret", id: "HP tambahannya dihapus, diganti Hybrid Defense besar yang turun jadi 0 menjelang menit 20.", en: "The extra HP is gone, replaced by high Hybrid Defense that falls to 0 near minute 20." },
        { nama: t("Tim yang tertinggal", "Teams that are behind"), id: "Bounty untuk membalikkan keadaan lebih besar, dan waktu respawn sedikit lebih pendek selama 18 menit pertama.", en: "Comeback bounties are larger, and respawns are slightly shorter for the first 18 minutes." },
      ],
    },
    {
      judul: t("Patch 2.2.38: hero yang naik dan turun", "Patch 2.2.38: heroes that went up and down"),
      ket: t("Kebanyakan hero EXP Lane juga diubah: damage awal lebih kecil, tapi tambahan tiap level skill lebih besar.", "Most EXP Lane heroes changed as well: less early damage, but larger gains per skill level."),
      baris: [
        { nama: t("Perubahan besar", "Major changes"), id: "Ruby dan Lancelot naik, Masha turun.", en: "Ruby and Lancelot up, Masha down." },
        { nama: t("Naik", "Up"), id: "Argus, Uranus, Lukas, Aldous, X.Borg, Silvanna, Yu Zhong, Phoveus, Edith, Arlott, Sora, Alice, Zilong, Chou, Lapu-Lapu, Jawhead, Thamuz, Minsitthar, Guinevere, Esmeralda, Terizla, Benedetta, Melissa, Wanwan, dan Natan.", en: "Argus, Uranus, Lukas, Aldous, X.Borg, Silvanna, Yu Zhong, Phoveus, Edith, Arlott, Sora, Alice, Zilong, Chou, Lapu-Lapu, Jawhead, Thamuz, Minsitthar, Guinevere, Esmeralda, Terizla, Benedetta, Melissa, Wanwan and Natan." },
        { nama: t("Turun", "Down"), id: "Barats, Paquito, Cici, Nolan, Obsidia, dan Kalea.", en: "Barats, Paquito, Cici, Nolan, Obsidia and Kalea." },
        { nama: t("Disesuaikan", "Adjusted"), id: "Freya, Dyrroth, Sun, Fredrinn (sekarang Tank / Fighter), Angela, dan Khufra.", en: "Freya, Dyrroth, Sun, Fredrinn (now Tank / Fighter), Angela and Khufra." },
      ],
    },
    {
      judul: t("Mode Bang Bang", "Bang Bang Mode"),
      ket: t("Sudah dibuka sejak 24 Desember. Satu match sekitar 10 menit, dan aturannya berganti tiap minggu.", "Live since 24 December. A match takes about 10 minutes, and the rules change every week."),
      baris: [
        { nama: t("Aturan dasar", "Basic rules"), id: "5v5 tanpa batasan role. Gold dan EXP diberikan penuh untuk maksimal 3 pemain di sekitarnya.", en: "5v5 with no role restrictions. Gold and EXP are given in full to up to 3 players nearby." },
        { nama: "Golem", id: "Di menit 10, kedua tim memanggil Golem dan semua pemain dikurung di area kecil Mid Lane. Kalahkan Golem lawan untuk menang.", en: "At minute 10 both teams summon a Golem and everyone is confined to a small Mid Lane area. Defeat the enemy Golem to win." },
        { nama: "Skill Draft", id: "Mulai 24 Desember. Di menit 1 dan 6 kamu memilih 1 skill dari hero lain.", en: "From 24 December. At minutes 1 and 6 you pick 1 skill from another hero." },
        { nama: "Overdrive", id: "Mulai 31 Desember. Cooldown Reduction dan Attack Speed naik, termasuk batasnya. Overdrive Core muncul untuk pemain acak tiap menit, lalu untuk semua orang sesudah 6 menit.", en: "From 31 December. Cooldown Reduction and Attack Speed go up, caps included. An Overdrive Core goes to a random player every minute, then to everyone after 6 minutes." },
      ],
    },
    {
      judul: t("Jadwal Friend Fest", "Friend Fest schedule"),
      ket: t("Tanggalnya jam server. Event-nya cuma ada di wilayah yang dapat kolaborasi Avatar: The Last Airbender.", "Dates are in server time. The events only run in regions that have the Avatar: The Last Airbender collab."),
      baris: [
        { nama: "Friend Fest Event Shop", id: "4 Desember sampai 17 Januari. Friend Coins ditukar dengan Zilong \"Aang\" dan item lain.", en: "4 December to 17 January. Trade Friend Coins for Zilong \"Aang\" and other items." },
        { nama: "Farm Pals", id: "4 Desember sampai 17 Januari. Lengkapi galeri panen untuk dapat Friend Coins. Tiap Minggu, hasil panen dan hadiah misi hariannya dobel.", en: "4 December to 17 January. Fill the crop gallery to earn Friend Coins. Harvests and Daily Task rewards are doubled every Sunday." },
        { nama: "Friend Coin Giveaway", id: "4 Desember sampai 17 Januari. Misinya memberi Friend Coins dan satu skin Elite pilihan dari 5.", en: "4 December to 17 January. Its tasks give Friend Coins and one Elite skin of your choice out of 5." },
        { nama: "Bang Bang Mode Challenge", id: "24 Desember sampai 6 Januari. Misi di Mode Bang Bang memberi hadiah dan Friend Coins.", en: "24 December to 6 January. Bang Bang Mode tasks give rewards and Friend Coins." },
        { nama: "Super Monday", id: "7 Desember sampai 11 Januari. Login tiap Senin untuk dapat Friend Coins.", en: "7 December to 11 January. Log in every Monday for Friend Coins." },
        { nama: "Free Elimination Effect", id: "11 Desember sampai 7 Januari.", en: "11 December to 7 January." },
        { nama: "Team Gathering", id: "11 Desember sampai 4 Januari. Hadiahnya Faramis \"Starseer Bishop\".", en: "11 December to 4 January. The reward is Faramis \"Starseer Bishop\"." },
        { nama: t("Main match untuk Natan", "Play matches for Natan"), id: "18 Desember sampai 17 Januari. Harmony Badges dari misinya ditukar dengan Natan \"Tempus Admiral\".", en: "18 December to 17 January. Trade the Harmony Badges from its tasks for Natan \"Tempus Admiral\"." },
        { nama: "Surprise Bonus", id: "1 sampai 17 Januari.", en: "1 to 17 January." },
      ],
    },
    {
      judul: t("Map Changes yang sedang aktif", "Map Changes in the current season"),
      ket: t("Dipasang 28 September 2026, dan sebagian angkanya diubah lagi di patch 2.2.38.", "Added on 28 September 2026, with some values changed again in patch 2.2.38."),
      baris: [
        { nama: "Healing Turtle", id: "Mengalahkan Turtle memanggil Turtle kawan yang ikut mendorong lane. Hero di dekatnya pulih HP, dan tiap hero bisa membawa satu Turtle pendamping untuk menabrak Turret.", en: "Defeating the Turtle summons an allied one that pushes a lane. Heroes near it recover HP, and each hero can take one Turtle companion that charges into a Turret." },
        { nama: "Golden Turret", id: "Menghancurkan Turret memberi jauh lebih banyak Gold untuk seluruh tim.", en: "Destroying a Turret gives much more Gold to the whole team." },
        { nama: "Revealing Wisps", id: "Ambil Vision Wisp di map. Wisp itu mengitarimu sebentar, dan terbang ke musuh terdekat untuk memperlihatkannya.", en: "Pick up a Vision Wisp on the map. It circles you for a while and flies to nearby enemies to reveal them." },
        { nama: "Flying Cloud", id: "Kembali dari Project NEXT 2025 dengan tampilan baru.", en: "Back from Project NEXT 2025 with new visuals." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Dari mana kode Mobile Legends datang", "Dalam pengumuman di Discord resminya sejak April 2025, tak satu pun kode redeem ditulis. Yang ada cuma ajakan menonton siaran langsung, misalnya final turnamen MLDT, tempat kodenya muncul acak. Jadi daftar di halaman ini datang dari situs lain, bukan dari pengumuman resmi."],
      en: ["Where Mobile Legends codes come from", "Not one redeem code appears in the official Discord announcements since April 2025. They only invite you to live streams, such as the MLDT tournament finals, where codes show up at random. So the list on this page comes from other websites, not from official posts."],
    },
    {
      soal: "kode",
      id: ["Jangan tertukar dengan Mobile Legends: Adventure", "Itu game lain dari Moonton dengan kode sendiri. Situs lain menulis hadiah \"Miracle Summon Scrolls\" untuk beberapa kode di halaman ini, padahal itu item Adventure. Karena itu hadiahnya tidak kami tampilkan, dan kodenya bisa saja bukan untuk Bang Bang."],
      en: ["Don't confuse it with Mobile Legends: Adventure", "That is a separate Moonton game with its own codes. Other websites list \"Miracle Summon Scrolls\" as the reward for some codes on this page, but that is an Adventure item. So we leave the reward out, and the codes may not be for Bang Bang at all."],
    },
    {
      id: ["Login dengan password akan dihapus", "Sistem Moonton Account diperbarui 16 Desember. Moonton menyarankan login dengan kode verifikasi email atau akun pihak ketiga, karena login dengan password tidak akan didukung lagi nanti. Tanggalnya belum ada."],
      en: ["Password login is going away", "The Moonton Account system was updated on 16 December. Moonton recommends logging in with an email verification code or a third-party account, because password login will no longer be supported later. There is no date yet."],
    },
    {
      id: ["Baru mulai main? Nyalakan Beginner Mode", "Ada di Pengaturan, Kontrol, Fitur Otomatis. Equipment-nya terbeli sendiri selama match."],
      en: ["New to the game? Turn on Beginner Mode", "Find it under Settings, Controls, Auto Function. It buys your equipment for you during a match."],
    },
    {
      id: ["Bounty Lane untuk antrean lebih cepat", "Pengganti Needed Lane. Pilih lane yang sedang kurang pemain, dan kamu dapat match lebih cepat serta emblem berlevel lebih tinggi untuk match itu."],
      en: ["Bounty Lane for faster queues", "It replaces Needed Lane. Pick the lane that is short of players and you get a match sooner, with higher-level emblems for that match."],
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/mobilelegendsbangbang",
    id: ["Diringkas dari patch notes di situs resminya. Pengumuman terbarunya ada di", "Discord resmi Mobile Legends"],
    en: ["Summarised from the patch notes on the official website. The latest announcements are on the", "official Mobile Legends Discord"],
  },
  update: UPDATE,
  gambar: [],
};
