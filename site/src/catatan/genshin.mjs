// Catatan KodeGG untuk Genshin Impact. Bahan: pengumuman resmi versi 1.1–7.3 dalam bahasa Inggris dan Indonesia
// (genshin.hoyoverse.com/en/news/detail/<id> dan /id/news/detail/<id>; daftarnya JSON publik di sg-public-api-static.hoyoverse.com/
// content_v2_user/app/a1b1f9d3315447cc/getContentList, iAppId 32, iChanId 395), pengumuman event di dalam game, dan wiki Fandom gamenya untuk
// tanggal rerun, bahan, aturan Permohonan, dan kode siaran. Dibaca 23 Des 2026. Data karakter: genshin-karakter.mjs.
// Nama quest, event, dan Permohonan memakai nama resmi di tiap bahasa, bukan terjemahan sendiri; nama area, musuh, dan item memang tetap
// bahasa Inggris di versi Indonesia. Tak ada yang diuji di dalam game.
// Jadwal resminya jam server atau UTC+8; versi Indonesia memakai jam server Asia (UTC+8) dalam WIB.
//
// Tiap versi baru (sekitar 6 minggu): entri update, baris K/BANNER/BAHAN, jadwal, dan art dari pengumuman versinya.
import { BANNER, BUKU, bahan, banner, karakter, potret } from "./genshin-karakter.mjs";

const t = (id, en) => ({ id, en });
/** Pengumuman yang sama ada dalam dua bahasa. */
const berita = (no) => ({ id: `https://genshin.hoyoverse.com/id/news/detail/${no}`, en: `https://genshin.hoyoverse.com/en/news/detail/${no}` });
/** Senjata khas; Polar Star milik Tartaglia baru datang jauh sesudah karakternya. */
const KHAS = Object.fromEntries(BANNER.filter((r) => r[5] !== "–" && r[0] !== "Tartaglia").map((r) => [r[0], r[5]]));
const DATA = { id: Object.fromEntries(karakter("id").map((k) => [k[0], k])), en: Object.fromEntries(karakter("en").map((k) => [k[0], k])) };
const sebut = (l) => (n) => `${n} (${DATA[l][n][2]}, ${DATA[l][n][3]})${KHAS[n] ? (l === "id" ? `, dengan senjata khas ${KHAS[n]}` : `, with the signature weapon ${KHAS[n]}`) : ""}`;
const daftar = (a, l) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")}${a.length > 2 && l === "id" ? "," : ""} ${l === "id" ? "dan" : "and"} ${a.at(-1)}`);

/**
 * Satu versi: nomor ("7.3", atau [berkas, nama ID, nama EN] untuk seri Candra/Luna), tanggal rilis (server dibuka 03.00 UTC), nomor berita,
 * judul dan ringkasan, kode siaran, karakter baru dan yang kembali, area, quest Archon, sisanya baris biasa.
 */
const versi = (v, tgl, no, judul, ket, { kode = [], baru = [], kembali = [], area, archon, id = [], en = [], jam = "03:00" }) => {
  const [berkas, vId, vEn] = Array.isArray(v) ? v : [v, v, v];
  const isi = (l, lain, i) => [
    ...baru.map((n) => `${l === "id" ? `Karakter ${DATA[l][n][1]} baru` : `New ${DATA[l][n][1]} character`}: ${sebut(l)(n)}`),
    ...(kembali.length ? [`${l === "id" ? "Kembali di Event Permohonan" : "Returning in Event Wishes"}: ${daftar(kembali, l)}`] : []),
    ...(area ? [`${l === "id" ? "Area baru" : area.length > 1 ? "New areas" : "New area"}: ${daftar(area, l)}`] : []),
    ...(archon ? [`${l === "id" ? "Quest Archon" : "Archon Quest"}: ${archon[i]}`] : []),
    ...lain,
  ];
  return {
    waktu: `${tgl}T${jam}:00Z`, besar: true, kode, url: berita(no),
    gambar: {
      src: `/assets/catatan/genshin/${berkas}.webp`, ...(berkas === "1.5" ? { lebar: 744, tinggi: 390 } : { besar: `/assets/catatan/genshin/${berkas}-1080.webp`, lebar: 768, tinggi: 277 }), // banner pengumumannya 1080×390; versi 1.5 cuma ada yang kecil
      id: `Gambar resmi Genshin Impact Versi ${vId}, ${judul[0]}`, en: `Official art for Genshin Impact Version ${vEn}, ${judul[1]}`,
    },
    id: [`Versi ${vId}: ${judul[0]}`, ket[0]], en: [`Version ${vEn}: ${judul[1]}`, ket[1]],
    rincian: { id: isi("id", id, 0), en: isi("en", en, 1) },
  };
};

const UPDATE = [
  versi("7.3", "2026-12-16", 168359, ["Dunia yang Ia Cintai", "The World She Loves"],
    ["Dua bab baru cerita Snezhnaya, bersama Anastasya dan Danica.", "Two new chapters of the Snezhnaya story, with Anastasya and Danica."], {
      kode: ["THEWORLDSHELOVES", "CRYOARCHONAFS", "THEHEADMAID"], baru: ["Anastasya", "Danica"], archon: ["Menuju Fajar Tanpa Cela dan Dunia yang Ia Cintai", "To a Dawn Unstained and The World She Loves"],
      id: ["Quest Dunia: Etika Seorang Pelayan Istana", "Senjata event: Blazing Lionfang (Claymore), dari event Senandung Angin dan Nama Bunga", "Artefak baru: Epochal Advent dan Empyrean Sojourn", "Musuh baru: Matrix of Eternally Transcendent Algorithms dan Chimeric Shellspinner", "Endgame: Imaginarium Theater baru mulai 1 Januari, Spiral Abyss baru mulai 16 Januari", "Kompensasi: Primogem ×300 untuk maintenance dan Primogem ×300 untuk perbaikan masalah"],
      en: ["World Quest: Palace Maid's Discipline", "Event weapon: Blazing Lionfang (Claymore), from the event The Wind's Refrain, the Flower's Name", "New artifacts: Epochal Advent and Empyrean Sojourn", "New enemies: Matrix of Eternally Transcendent Algorithms and Chimeric Shellspinner", "Endgame: a new Imaginarium Theater from 1 January, a new Spiral Abyss from 16 January", "Compensation: Primogems ×300 for the maintenance and Primogems ×300 for issue fixes"],
    }),
  versi("7.2", "2026-11-04", 167187, ["Detik-Detik Awal Kehancuran", "Hour of Ruin"],
    ["Snezhnaya meluas ke Novokitezhgrad, dan akun baru boleh memilih satu karakter 5★ standar.", "Snezhnaya expands to Novokitezhgrad, and new accounts can choose one standard 5★ character."], {
      kode: ["HourOfRuin", "ExpertMitya", "PhotoTime"], baru: ["Mitya", "Valeriy"], kembali: ["Furina", "Zibai", "Linnea"], area: ["Novokitezhgrad", "Wingspan Peak"], archon: ["Detik-Detik Awal Kehancuran dan Hari Kemarin dari Seberang Sana", "Hour of Ruin and A Yesterday Sent From Beyond"],
      id: ["Bos baru: Wavebinder", "Chronicled Wish: Nama yang Ditempa Langit Membara, 24 November sampai 15 Desember", "Untuk akun baru: event Melintasi Belantara Beku, Mengasah Kemampuan Diri, berlaku sampai Versi 7.x berakhir"],
      en: ["New boss: Wavebinder", "Chronicled Wish: Names Forged Beneath Blazing Skies, 24 November to 15 December", "For new accounts: the event Across the Frozen Wilds, Honing One's Edge, until Version 7.x ends"],
    }),
  versi("7.1", "2026-09-23", 166383, ["Rekuiem bagi Alam Baka", "A Rekviem for the Underworld"],
    ["Vesna dan Vodyanitsa bergabung, dan cerita Snezhnaya berlanjut.", "Vesna and Vodyanitsa join as the Snezhnaya story continues."], {
      kode: ["Rekviem", "Vesna0923", "PrimaDonna"], baru: ["Vesna", "Vodyanitsa"], kembali: ["Escoffier", "Skirk"], archon: ["Malam Putih, Bak Terbangun dari Mimpi dan Rekuiem bagi Alam Baka", "White Night, Like a Dream Upon Waking and A Rekviem for the Underworld"],
      id: ["Senjata event: Silver Light (Sword), dari event Sayap Perak Menyusuri Rembulan"],
      en: ["Event weapon: Silver Light (Sword), from the event Silverwing in Pursuit of the Moon"],
    }),
  versi("7.0", "2026-08-12", 165655, ["Negeri Salju Tanpa Kasih", "Everwinter Without Mercy"],
    ["Region baru Snezhnaya dibuka, dan Alyosha bisa diambil gratis dari ceritanya.", "The new region Snezhnaya opens, and Alyosha is free from its story."], {
      kode: ["Everwinter", "OntoSnezhnaya", "Odette0812"], baru: ["Odette", "Alyosha"], kembali: ["Arlecchino", "Ineffa", "Flins"], area: ["Volkodlak Tundra", "White Birch Snowgrave", "Everfrozen Earth", "Flamefeather Valley", "Fellfrost Peak"], archon: ["Negeri Salju Tanpa Kasih dan Nyanyian Malam Sang Arwah", "Everwinter Without Mercy and Wraith's Nocturne"],
      id: ["Gratis: Alyosha ×1 lewat event Perburuan Dimulai!, permanen", "Elemen baru tokoh utama: Traveler (Cryo)", "Artefak baru: Scarlet Proof dan Heart of the Furnace"],
      en: ["Free: Alyosha ×1 from the event The Hunt Begins!, permanent", "New element for the main character: Traveler (Cryo)", "New artifacts: Scarlet Proof and Heart of the Furnace"],
    }),
  versi(["luna-8", "Candra VIII", "Luna VIII"], "2026-07-01", 165076, ["Musim Panas?! Festival Fontinalia!", "Sunny Summer Fontinalia"],
    ["Versi musim panas bersama Sandrone, dengan area baru sampai ke Frost Moon.", "The summer version with Sandrone, and new areas reaching all the way to the Frost Moon."], {
      kode: ["Marionette", "ToTheMoon", "TeaPartyTime"], baru: ["Sandrone"], kembali: ["Citlali", "Columbina", "Raiden Shogun"], area: ["Dunanna Pit", "Frost Moon"],
      id: ["Gratis waktu itu: kostum Charlotte Hurlock Variations", "Lightrace Wish: Nubuat dari Terang Langit, dengan Wriothesley, Cyno, dan Yae Miko"],
      en: ["Free at the time: Charlotte's outfit Hurlock Variations", "Lightrace Wish: Heavenlit Prophecy, with Wriothesley, Cyno and Yae Miko"],
    }),
  versi(["luna-7", "Candra VII", "Luna VII"], "2026-05-20", 164256, ["Kebenaran di Balik Lembar-Lembar Purana", "Truth Amongst the Pages of Purana"],
    ["Tiga karakter baru sekaligus: Nicole, Lohen, dan Prune.", "Three new characters at once: Nicole, Lohen and Prune."], {
      kode: ["BacktoSumeru", "NicolaCoCo", "WilltoWin"], baru: ["Nicole", "Lohen", "Prune"], kembali: ["Durin", "Mavuika"], archon: ["Ketika Segalanya Menjadi Kosong dan Ribuan Jalur, Perubahan, dan Peleburan", "As All Falls to Emptiness and Of Myriad Paths, Flux, and Dissolution"],
      id: ["Artefak baru: Celestial Gift dan Disenchantment in Deep Shadow"],
      en: ["New artifacts: Celestial Gift and Disenchantment in Deep Shadow"],
    }),
  versi(["luna-6", "Candra VI", "Luna VI"], "2026-04-08", 163454, ["Kepulangan yang Dinubuatkan", "Augured Homecoming"],
    ["Mondstadt dapat area baru, bersama Linnea.", "Mondstadt gets new areas, alongside Linnea."], {
      kode: ["Scaleblade", "TempleofSpace", "LinneaClassTime"], baru: ["Linnea"], kembali: ["Chasca", "Lauma", "Nefer"], area: ["Windrest Peak", "Temple of Space"],
      id: ["Chronicled Wish: Ketenangan Cahaya Embun, 28 April sampai 19 Mei"],
      en: ["Chronicled Wish: Dewlit Tranquility, 28 April to 19 May"],
    }),
  versi(["luna-5", "Candra V", "Luna V"], "2026-02-25", 162806, ["Kembalinya Ia yang Menangkap Angin", "Homeward, He Who Caught the Wind"],
    ["Varka, Grand Master Mondstadt, akhirnya bisa dimainkan.", "Varka, the Grand Master of Mondstadt, finally becomes playable."], {
      kode: ["VisitWonderland", "VarkaArrives", "Homeward"], baru: ["Varka"], kembali: ["Flins", "Escoffier", "Skirk"],
      id: ["Chronicled Wish: Balada Angin Fajar, 25 Februari sampai 17 Maret", "Miliastra Wonderland: obrolan suara dan riwayat permainan"],
      en: ["Chronicled Wish: Ode to the Dawn Breeze, 25 February to 17 March", "Miliastra Wonderland: voice chat and play history"],
    }),
  versi(["luna-4", "Candra IV", "Luna IV"], "2026-01-14", 162159, ["Seorang Pengembara di Malam Musim Dingin", "A Traveler on a Winter's Night"],
    ["Columbina dan Zibai datang, dan Nod-Krai bertambah tiga area.", "Columbina and Zibai arrive, and Nod-Krai grows by three areas."], {
      kode: ["GallopYeah", "Zibai0515", "ComeNightorDay"], baru: ["Columbina", "Zibai", "Illuga"], kembali: ["Ineffa", "Neuvillette"], area: ["Voidsea Outlook", "Wavechaser Plain", "Ashveil Peak"], archon: ["Seorang Pengembara di Malam Musim Dingin dan Bulan Sejati", "A Traveler on a Winter's Night and True Moon"],
      id: ["Gratis waktu itu: kostum Yaoyao Rainlit Bamboo Reverie, dari event Pujian Lentera untuk Bulan Perak", "Bos baru: The Doctor dan Lord of the Hidden Depths: Whisperer of Nightmares", "Artefak baru: Aubade of Morningstar and Moon dan A Day Carved from Rising Winds"],
      en: ["Free at the time: Yaoyao's outfit Rainlit Bamboo Reverie, from the event A Lanternlit Ode to the Silver Moon", "New bosses: The Doctor and Lord of the Hidden Depths: Whisperer of Nightmares", "New artifacts: Aubade of Morningstar and Moon and A Day Carved from Rising Winds"],
    }),
  versi(["luna-3", "Candra III", "Luna III"], "2025-12-03", 161275, ["Puisi Malam dari Ujung Utara", "A Nocturne of the Far North"],
    ["Durin akhirnya bisa dimainkan, dan sebagian karakter bisa jadi Hexerei lewat quest.", "Durin finally becomes playable, and some characters can become Hexerei through quests."], {
      kode: ["1203Kuunrukous", "Dragon1203Durin", "GOGOCraftspeople"], baru: ["Durin", "Jahoda"], kembali: ["Venti", "Varesa", "Xilonen"], archon: ["Puisi Malam dari Ujung Utara dan Cahaya Rembulan di Kabut Pagi", "A Nocturne of the Far North and Melting Moonlight in the Morning Mist"],
      id: ["Senjata baru: The Daybreak Chronicles (Bow)"],
      en: ["New weapon: The Daybreak Chronicles (Bow)"],
    }),
  versi(["luna-2", "Candra II", "Luna II"], "2025-10-22", 160521, ["Ratapan Bagi Redupnya Rembulan", "An Elegy for Faded Moonlight"],
    ["Mode permanen Miliastra Wonderland dibuka, tempat pemain membuat dan memainkan stage buatan sendiri.", "The permanent mode Miliastra Wonderland opens, where players build and play their own stages."], {
      kode: ["Nefer1022Ashru", "LunaII1022", "MiliastraWonderland"], baru: ["Nefer"], kembali: ["Furina", "Zhongli", "Arlecchino"], archon: ["Bangsa yang Tak Pernah Ada dan Ratapan Bagi Redupnya Rembulan", "A Nation That Doesn't Exist and An Elegy for Faded Moonlight"],
      id: ["Mode permanen: Miliastra Wonderland, dengan karakter Manekin"],
      en: ["Permanent mode: Miliastra Wonderland, with Manekin characters"],
    }),
  versi(["luna-1", "Candra I", "Luna I"], "2025-09-10", 159349, ["Tarian Ombak Salju dan Hutan Rimbun", "A Dance of Snowy Tides and Hoarfrost Groves"],
    ["Region baru Nod-Krai dibuka, dan nomor versinya berganti nama jadi Candra.", "The new region Nod-Krai opens, and versions switch to the Luna name."], {
      kode: ["LunaI0910", "LaumaNodKraiFlins", "HiFiveTraveler"], baru: ["Lauma", "Flins", "Aino"], kembali: ["Nahida", "Yelan"], area: ["Lempo Isle", "Hiisi Island", "Paha Isle"], archon: ["Tarian Ombak Salju dan Hutan Rimbun dan Kidung Duka Abu dan Lentera", "A Dance of Snowy Tides and Hoarfrost Groves and Elegy of Dust and Lamplight"],
      id: ["Mode permanen: Kisah Pelancong", "Imaginarium Theater: Mode Lunar, mulai 1 Oktober", "Artefak baru: Night of the Sky's Unveiling dan Silken Moon's Serenade", "Chronicled Wish: Cangkir Berbentar Rumput Embun, 10 sampai 30 September"],
      en: ["Permanent mode: Travelers' Tales", "Imaginarium Theater: Lunar Mode, from 1 October", "New artifacts: Night of the Sky's Unveiling and Silken Moon's Serenade", "Chronicled Wish: Roving Chalice of Dewgrass, 10 to 30 September"],
    }),
  versi("5.8", "2025-07-30", 158026, ["Tamasya di Resor?! Halo Musim Panas!", "Sunspray Summer Resort"],
    ["Liburan musim panas di resor baru Natlan, bersama Ineffa.", "A summer holiday at a new Natlan resort, with Ineffa."], {
      kode: ["Ineffa0730Birgitta", "Summer0730Asha", "TranquilBanquet"], baru: ["Ineffa"], kembali: ["Citlali", "Chasca", "Mualani"], area: ["Easybreeze Holiday Resort"],
      id: ["Reaksi baru: Lunar-Charged", "Gratis waktu itu: kostum Bennett Adventures in Blazing Hue"],
      en: ["New reaction: Lunar-Charged", "Free at the time: Bennett's outfit Adventures in Blazing Hue"],
    }),
  versi("5.7", "2025-06-18", 157064, ["Ruang, Waktu, dan Dirimu", "A Space and Time for You"],
    ["Skirk, guru Tartaglia, bergabung bersama Dahlia.", "Skirk, Tartaglia's master, joins together with Dahlia."], {
      kode: ["VoidStar0618", "YourSpaceTime", "MasterSkirk0618"], baru: ["Skirk", "Dahlia"], kembali: ["Shenhe", "Mavuika", "Emilie"], archon: ["Ruang, Waktu, dan Dirimu", "A Space and Time for You"],
    }),
  versi("5.6", "2025-05-07", 155739, ["Paralogisme", "Paralogism"],
    ["Satu bab cerita selingan baru, bersama Escoffier dan Ifa.", "A new interlude chapter, with Escoffier and Ifa."], {
      kode: ["IfaCacucu0507", "ChefEscoffier0507", "GI56Paralogism"], baru: ["Escoffier", "Ifa"], kembali: ["Navia", "Kinich", "Raiden Shogun"], archon: ["Paralogisme", "Paralogism"],
      id: ["Bos baru: The Game Before the Gate", "Chronicled Wish: Gemuruh Guntur di Taman Langit, 27 Mei sampai 17 Juni"],
      en: ["New boss: The Game Before the Gate", "Chronicled Wish: Thunder Rends the Plains on High, 27 May to 17 June"],
    }),
  versi("5.5", "2025-03-26", 155172, ["Hari Kembalinya Api Dunia", "Day of the Flame's Return"],
    ["Natlan meluas ke Ancient Sacred Mountain, bersama Varesa dan Iansan.", "Natlan expands to the Ancient Sacred Mountain, with Varesa and Iansan."], {
      kode: ["CoachIansan0326", "GoGoVaresa0326", "GI55Teteocan"], baru: ["Varesa", "Iansan"], kembali: ["Xianyun", "Venti", "Xilonen"], area: ["Atocpan", "Ancient Sacred Mountain"],
    }),
  versi("5.4", "2025-02-12", 154285, ["Rembulan Dalam Naungan Mimpi", "Moonlight Amidst Dreams"],
    ["Yumemizuki Mizuki bergabung, dan Quest Story tidak perlu Kunci Story lagi.", "Yumemizuki Mizuki joins, and Story Quests no longer need Story Keys."], {
      kode: ["GISpecialProgram54", "Mizuki0212Mizuki", "AisaBathhouse"], baru: ["Yumemizuki Mizuki"], kembali: ["Sigewinne", "Furina", "Wriothesley"],
    }),
  versi("5.3", "2025-01-01", 127791, ["Syair Kebangkitan yang Membara", "Incandescent Ode of Resurrection"],
    ["Puncak cerita Natlan bersama Mavuika, dirilis tepat di tahun baru.", "The climax of the Natlan story with Mavuika, released on New Year's Day."], {
      baru: ["Mavuika", "Citlali", "Lan Yan"], kembali: ["Clorinde", "Arlecchino"], archon: ["Syair Kebangkitan yang Membara", "Incandescent Ode of Resurrection"],
      id: ["Elemen baru tokoh utama: Traveler (Pyro)", "Gratis waktu itu: kostum Xiangling New Year's Cheer, dari event Jimat Musim Semi", "Chronicled Wish: Kenangan Akan Giok dan Bebatuan, 21 Januari sampai 11 Februari"],
      en: ["New element for the main character: Traveler (Pyro)", "Free at the time: Xiangling's outfit New Year's Cheer, from the event Springtime Charms", "Chronicled Wish: Remembrance of Jade and Stone, 21 January to 11 February"],
    }),
  versi("5.2", "2024-11-20", 126992, ["Anyaman Sukma Bergejolak", "Tapestry of Spirit and Flame"],
    ["Dua suku Natlan berikutnya, bersama Chasca dan Ororon.", "The next two tribes of Natlan, with Chasca and Ororon."], {
      baru: ["Chasca", "Ororon"], kembali: ["Lyney", "Neuvillette", "Zhongli"], area: ["Tezcatepetonco Range", "Quahuacan Cliff", "Ochkanatlan"], archon: ["Api Semesta Menjadi Satu", "All Fires Fuel the Flame"],
    }),
  versi("5.1", "2024-10-09", 126305, ["Pelangi dalam Kobaran Takdir", "The Rainbow Destined to Burn"],
    ["Perang Natlan melawan Abyss, bersama Xilonen.", "Natlan's war against the Abyss, with Xilonen."], {
      baru: ["Xilonen"], kembali: ["Chiori", "Hu Tao", "Nahida"], archon: ["Di Balik Asap dan Cermin dan Pelangi dalam Kobaran Takdir", "Beyond the Smoke and Mirrors and The Rainbow Destined to Burn"],
      id: ["Spiral Abyss: kalau Lantai 1 sampai 8 sudah penuh bintang, layarnya langsung membuka Lantai 9 sampai 12"],
      en: ["Spiral Abyss: once Floors 1 to 8 have full stars, the screen opens straight on Floors 9 to 12"],
    }),
  versi("5.0", "2024-08-28", 125553, ["Kembang Megah dalam Perjalanan Terik Sang Surya", "Flowers Resplendent on the Sun-Scorched Sojourn"],
    ["Region baru Natlan dibuka, dan aturan Permohonan jadi lebih ringan.", "The new region Natlan opens, and the Wish rules become more generous."], {
      baru: ["Mualani", "Kinich", "Kachina"], kembali: ["Kaedehara Kazuha", "Raiden Shogun"], area: ["Tequemecan Valley", "Coatepec Mountain", "Toyac Springs", "Basin of Unnumbered Flames"], archon: ["Kembang Megah dalam Perjalanan Terik Sang Surya dan Bebatuan Hitam di Bawah Timbunan Bebatuan Putih", "Flowers Resplendent on the Sun-Scorched Sojourn and Black Stone Under a White Stone"],
      id: ["Gratis: Kachina ×1 lewat event Turbo Putar-Putar!", "Aturan Permohonan baru: Capturing Radiance, dan Poin Takdir Epitomized Path turun dari 2 ke 1", "Fitur baru: Mulai Cepat"],
      en: ["Free: Kachina ×1 from the event Turbo Twirly!", "New Wish rules: Capturing Radiance, and Epitomized Path Fate Points cut from 2 to 1", "New feature: Quick Start"],
    }),
  versi("4.8", "2024-07-17", 124837, ["Musim Panas?! Dongeng dan Naga Jahat!", "Summertide Scales and Tales"],
    ["Versi musim panas bersama Emilie.", "The summer version with Emilie."], {
      baru: ["Emilie"], kembali: ["Navia", "Nilou", "Yelan"],
      id: ["Mode baru: Envisaged Echoes", "Gratis waktu itu: kostum Kirara Phantom in Boots"],
      en: ["New mode: Envisaged Echoes", "Free at the time: Kirara's outfit Phantom in Boots"],
    }),
  versi("4.7", "2024-06-05", 123975, ["Memintal Mimpi Tak Berkesudahan", "An Everlasting Dream Intertwined"],
    ["Imaginarium Theater hadir pertama kali, dan batas Original Resin naik jadi 200.", "Imaginarium Theater makes its debut, and the Original Resin cap rises to 200."], {
      baru: ["Clorinde", "Sigewinne", "Sethos"], kembali: ["Alhaitham", "Furina"], archon: ["Dongeng Sebelum Tidur", "Bedtime Story"],
      id: ["Mode permanen: Imaginarium Theater", "Batas Original Resin: dari 160 menjadi 200"],
      en: ["Permanent mode: Imaginarium Theater", "Original Resin cap: from 160 to 200"],
    }),
  versi("4.6", "2024-04-24", 123426, ["Kala Dua Dunia Berkobar, Malam Merah 'kan Padam", "Two Worlds Aflame, the Crimson Night Fades"],
    ["Arlecchino datang, dan area bawah laut Fontaine bertambah.", "Arlecchino arrives, and Fontaine's underwater areas grow."], {
      baru: ["Arlecchino"], kembali: ["Lyney", "Wanderer", "Baizhu"], area: ["Nostoi Region", "Sea of Bygone Eras", "Bayda Harbor"],
    }),
  versi("4.5", "2024-03-13", 122817, ["Tarian Pedang Penenun Brokat", "Blades Weaving Betwixt Brocade"],
    ["Chiori datang, dan jenis Permohonan baru dibuka: Chronicled Wish.", "Chiori arrives, along with a new kind of banner: the Chronicled Wish."], {
      baru: ["Chiori"], kembali: ["Arataki Itto", "Neuvillette", "Kaedehara Kazuha"],
      id: ["Chronicled Wish pertama: Balada Angin Fajar, 13 Maret sampai 2 April", "Fitur baru: Panduan Upgrade"],
      en: ["The first Chronicled Wish: Ode to the Dawn Breeze, 13 March to 2 April", "New feature: Training Guide"],
    }),
  versi("4.4", "2024-01-31", 122141, ["Pesona Corak Angin Musim Semi", "Vibrant Harriers Aloft in Spring Breeze"],
    ["Chenyu Vale dibuka di Liyue, bersama Xianyun dan Gaming.", "Chenyu Vale opens in Liyue, alongside Xianyun and Gaming."], {
      baru: ["Xianyun", "Gaming"], kembali: ["Nahida", "Yae Miko", "Xiao"], area: ["Chenyu Vale: Upper Vale", "Chenyu Vale: Southern Mountain", "Mt. Laixin"],
      id: ["Gratis waktu itu: kostum Xingqiu Bamboo Rain"],
      en: ["Free at the time: Xingqiu's outfit Bamboo Rain"],
    }),
  versi("4.3", "2023-12-20", 114101, ["Mawar dan Senapan", "Roses and Muskets"],
    ["Navia dan Chevreuse, dua karakter baru dari Fontaine.", "Navia and Chevreuse, two new characters from Fontaine."], {
      baru: ["Navia", "Chevreuse"], kembali: ["Kamisato Ayaka", "Raiden Shogun", "Yoimiya"],
    }),
  versi("4.2", "2023-11-08", 113561, ["Penyamaran Sang Pendosa", "Masquerade of the Guilty"],
    ["Akhir cerita utama Fontaine, bersama Furina.", "The end of the main Fontaine story, with Furina."], {
      baru: ["Furina", "Charlotte"], kembali: ["Baizhu", "Kamisato Ayato", "Cyno"], area: ["Morte Region", "Erinnyes Forest"], archon: ["Penyamaran Sang Pendosa", "Masquerade of the Guilty"],
    }),
  versi("4.1", "2023-09-27", 113142, ["Bintang yang Bersinar di Kedalaman", "To the Stars Shining in the Depths"],
    ["Neuvillette dan Wriothesley, versi ulang tahun ketiga.", "Neuvillette and Wriothesley, in the third anniversary version."], {
      baru: ["Neuvillette", "Wriothesley"], kembali: ["Hu Tao", "Venti"], area: ["Liffey Region", "Fontaine Research Institute of Kinetic Energy Engineering Region"], archon: ["Bintang yang Bersinar di Kedalaman dan Percepatan Bencana Alam", "To the Stars Shining in the Depths and Cataclysm's Quickening"],
    }),
  versi("4.0", "2023-08-16", 112690, ["Bagai Rintik Hujan, Turun Tanpa Sebab", "As Light Rain Falls Without Reason"],
    ["Region baru Fontaine dibuka, dengan dunia bawah air.", "The new region Fontaine opens, with a world under the water."], {
      baru: ["Lyney", "Lynette", "Freminet"], kembali: ["Yelan", "Zhongli", "Tartaglia"], area: ["Court of Fontaine Region", "Beryl Region", "Belleau Region"], archon: ["Pendahuluan Kabut Putih dan Ombak Hitam dan Bagai Rintik Hujan, Turun Tanpa Sebab", "Prelude of Blancheur and Noirceur and As Light Rain Falls Without Reason"],
      id: ["Elemen baru tokoh utama: Traveler (Hydro)"],
      en: ["New element for the main character: Traveler (Hydro)"],
    }),
  versi("3.8", "2023-07-05", 112174, ["Musim Panas?! Taman Fantasi Misterius!", "Secret Summer Paradise"],
    ["Versi musim panas tanpa karakter baru, dengan area terbatas Veluriyam Mirage.", "A summer version without new characters, set in the limited-time Veluriyam Mirage."], {
      kembali: ["Eula", "Klee", "Sangonomiya Kokomi", "Wanderer"],
      id: ["Gratis waktu itu: kostum Kaeya Sailwind Shadow"],
      en: ["Free at the time: Kaeya's outfit Sailwind Shadow"],
    }),
  versi("3.7", "2023-05-24", 111578, ["Duel di Puncak Invokation!", "Duel! The Summoners' Summit!"],
    ["Turnamen Genius Invokation TCG, bersama Kirara.", "A Genius Invokation TCG tournament, with Kirara."], {
      baru: ["Kirara"], kembali: ["Yae Miko", "Yoimiya", "Alhaitham", "Kaedehara Kazuha"],
      id: ["Senjata event: Ibis Piercer (Bow)"],
      en: ["Event weapon: Ibis Piercer (Bow)"],
    }),
  versi("3.6", "2023-04-12", 111044, ["Gebyar Hikmat dan Kebijaksanaan", "A Parade of Providence"],
    ["Festival akademik Sumeru, bersama Baizhu dan Kaveh.", "Sumeru's academic festival, with Baizhu and Kaveh."], {
      baru: ["Baizhu", "Kaveh"], kembali: ["Nahida", "Nilou", "Ganyu"], area: ["Gavireh Lajavard", "Realm of Farakhkert"],
    }),
  versi("3.5", "2023-03-01", 105440, ["Napas sang Windblume", "Windblume's Breath"],
    ["Festival Windblume kembali, dan cerita utama membahas Caribert.", "The Windblume festival returns, and the main story turns to Caribert."], {
      baru: ["Dehya", "Mika"], kembali: ["Cyno", "Kamisato Ayaka", "Shenhe"], archon: ["Caribert", "Caribert"],
      id: ["Senjata event: Mailed Flower (Claymore)"],
      en: ["Event weapon: Mailed Flower (Claymore)"],
    }),
  versi("3.4", "2023-01-18", 105081, ["Dentang Lonceng di Malam yang Indah", "The Exquisite Night Chimes"],
    ["Gurun baru di Sumeru, bersama Alhaitham dan Yaoyao.", "A new desert in Sumeru, with Alhaitham and Yaoyao."], {
      baru: ["Alhaitham", "Yaoyao"], kembali: ["Xiao", "Yelan", "Hu Tao"], area: ["Desert of Hadramaveth"],
      id: ["Gratis waktu itu: kostum Lisa A Sobriquet Under Shade"],
      en: ["Free at the time: Lisa's outfit A Sobriquet Under Shade"],
    }),
  versi("3.3", "2022-12-07", 104486, ["Indra Tercerahkan, Segala Wujud Dihapuskan", "All Senses Clear, All Existence Void"],
    ["Mode kartu Genius Invokation TCG dibuka, dan Wanderer bergabung.", "The card game Genius Invokation TCG opens, and the Wanderer joins."], {
      baru: ["Wanderer", "Faruzan"], kembali: ["Arataki Itto", "Kamisato Ayato", "Raiden Shogun"], archon: ["Pembalikan Kejadian", "Inversion of Genesis"],
      id: ["Mode permanen: Genius Invokation TCG"],
      en: ["Permanent mode: Genius Invokation TCG"],
    }),
  versi("3.2", "2022-11-02", 104446, ["Akasha Berdetak, Api Kalpa Bergelora", "Akasha Pulses, the Kalpa Flame Rises"],
    ["Akhir cerita utama Sumeru, bersama Nahida.", "The end of the main Sumeru story, with Nahida."], {
      baru: ["Nahida", "Layla"], kembali: ["Yoimiya", "Yae Miko", "Tartaglia"], archon: ["Akasha Berdetak, Api Kalpa Bergelora", "Akasha Pulses, the Kalpa Flame Rises"],
    }),
  versi("3.1", "2022-09-28", 104403, ["Raja Tanah Merah dan Tiga Peziarah", "King Deshret and the Three Magi"],
    ["Gurun Sumeru dibuka di versi ulang tahun kedua.", "The Sumeru desert opens in the second anniversary version."], {
      baru: ["Cyno", "Nilou", "Candace"], kembali: ["Venti", "Albedo"], area: ["Hypostyle Desert", "Land of Lower Setekh", "Land of Upper Setekh"], archon: ["Mimpi, Kekosongan, dan Muslihat dan Raja Tanah Merah dan Tiga Peziarah", "Dreams, Emptiness, Deception and King Deshret and the Three Magi"],
    }),
  versi("3.0", "2022-08-24", 104354, ["Fajar Seribu Mawar", "The Morn a Thousand Roses Brings"],
    ["Region baru Sumeru dibuka, dan elemen Dendro akhirnya bisa dimainkan.", "The new region Sumeru opens, and the Dendro element finally becomes playable."], {
      baru: ["Tighnari", "Collei", "Dori"], kembali: ["Zhongli", "Ganyu", "Sangonomiya Kokomi"], area: ["Avidya Forest", "Lokapala Jungle", "Ardravi Valley", "Ashavan Realm", "Vissudha Field", "Vanarana"], archon: ["Melewati Tirai Asap dan Hutan Kelam dan Fajar Seribu Mawar", "Through Mists of Smoke and Forests Dark and The Morn a Thousand Roses Brings"],
      id: ["Elemen baru tokoh utama: Traveler (Dendro)"],
      en: ["New element for the main character: Traveler (Dendro)"],
    }),
  versi("2.8", "2022-07-13", 104306, ["Musim Panas! Malam Ajaib? Capriccio!", "Summer Fantasia"],
    ["Musim panas di Golden Apple Archipelago, bersama Shikanoin Heizou.", "Summer in the Golden Apple Archipelago, with Shikanoin Heizou."], {
      baru: ["Shikanoin Heizou"], kembali: ["Kaedehara Kazuha", "Klee", "Yoimiya"],
      id: ["Gratis waktu itu: Fischl dan kostumnya Ein Immernachtstraum, dari event Perjalanan Laut di Musim Panas"],
      en: ["Free at the time: Fischl and her outfit Ein Immernachtstraum, from the event Summertime Odyssey"],
    }),
  versi("2.7", "2022-05-31", 104269, ["Di Balik Mimpi yang Kelam", "Hidden Dreams in the Depths"],
    ["Yelan dan Kuki Shinobu bergabung dalam cerita di dasar Chasm.", "Yelan and Kuki Shinobu join a story deep inside The Chasm."], {
      baru: ["Yelan", "Kuki Shinobu"], kembali: ["Xiao", "Arataki Itto"], archon: ["Jalur Berbahaya", "Perilous Trail"],
    }),
  versi("2.6", "2022-03-30", 104226, ["Embusan Angin di Taman Nila", "Zephyr of the Violet Garden"],
    ["Chasm dibuka di Liyue, bersama Kamisato Ayato.", "The Chasm opens in Liyue, alongside Kamisato Ayato."], {
      baru: ["Kamisato Ayato"], kembali: ["Venti", "Kamisato Ayaka"], archon: ["Lagu Yang Bergema di Dasar Jurang", "Requiem of the Echoing Depths"],
      id: ["Area baru: Chasm", "Gratis waktu itu: Xingqiu, dari event Warna Elok di Taman Violet"],
      en: ["New area: The Chasm", "Free at the time: Xingqiu, from the event Hues of the Violet Garden"],
    }),
  versi("2.5", "2022-02-16", 104191, ["Kala Sakura Merekah", "When the Sakura Bloom"],
    ["Yae Miko akhirnya bisa dimainkan.", "Yae Miko finally becomes playable."], {
      baru: ["Yae Miko"], kembali: ["Sangonomiya Kokomi", "Raiden Shogun"],
      id: ["Senjata event: Oathsworn Eye (Catalyst), dari event Perjamuan Gerbang Tiga Dunia"],
      en: ["Event weapon: Oathsworn Eye (Catalyst), from the event Three Realms Gateway Offering"],
    }),
  versi("2.4", "2022-01-05", 104157, ["Sekilas Rona di Angkasa", "Fleeting Colors in Flight"],
    ["Lantern Rite bersama Shenhe dan Yun Jin, dan Enkanomiya dibuka.", "Lantern Rite with Shenhe and Yun Jin, and Enkanomiya opens."], {
      baru: ["Shenhe", "Yun Jin"], kembali: ["Xiao", "Ganyu", "Zhongli"], area: ["Enkanomiya"], archon: ["Bangau Pulang Mengikuti Angin", "The Crane Returns on the Wind"],
      id: ["Gratis waktu itu: kostum Ningguang Orchid's Evening Gown, dan satu karakter 4★ Liyue pilihan sendiri"],
      en: ["Free at the time: Ningguang's outfit Orchid's Evening Gown, and one 4★ Liyue character of your choice"],
    }),
  versi("2.3", "2021-11-24", 104101, ["Debu dan Bayang-Bayang Salju", "Shadows Amidst Snowstorms"],
    ["Arataki Itto dan Gorou datang, dan ceritanya kembali ke Dragonspine.", "Arataki Itto and Gorou arrive, and the story returns to Dragonspine."], {
      baru: ["Arataki Itto", "Gorou"], kembali: ["Eula", "Albedo"],
      id: ["Senjata event: Cinnabar Spindle (Sword)"],
      en: ["Event weapon: Cinnabar Spindle (Sword)"],
    }),
  versi("2.2", "2021-10-13", 104066, ["Misteri Lautan Kabut", "Into the Perilous Labyrinth of Fog"],
    ["Pulau berkabut Tsurumi Island dibuka di Inazuma.", "The fog-covered Tsurumi Island opens in Inazuma."], {
      baru: ["Thoma"], kembali: ["Tartaglia", "Hu Tao"], area: ["Tsurumi Island"],
      id: ["Gratis waktu itu: Xinyan, dari event Pejuang Labirin"],
      en: ["Free at the time: Xinyan, from the event Labyrinth Warriors"],
    }),
  versi("2.1", "2021-09-01", 104025, ["Dunia di Bawah Cahaya Rembulan", "Floating World Under the Moonlight"],
    ["Raiden Shogun datang, dan memancing jadi fitur baru.", "The Raiden Shogun arrives, and fishing becomes a new feature."], {
      baru: ["Raiden Shogun", "Sangonomiya Kokomi", "Kujou Sara", "Aloy"], area: ["Seirai Island", "Watatsumi Island"], archon: ["Sang Mahahadir di Dunia Fana", "Omnipresence Over Mortals"],
      id: ["Fitur baru: memancing", "Senjata event: Luxurious Sea-Lord (Claymore), dari event Sentuhan Cahaya Rembulan"],
      en: ["New feature: fishing", "Event weapon: Luxurious Sea-Lord (Claymore), from the event Moonlight Merriment"],
    }),
  versi("2.0", "2021-07-21", 103985, ["Dewa Kekal dan Tanah Keabadian", "The Immovable God and the Eternal Euthymia"],
    ["Region baru Inazuma dibuka.", "The new region Inazuma opens."], {
      baru: ["Kamisato Ayaka", "Yoimiya", "Sayu"], archon: ["Dewa Kekal dan Tanah Keabadian dan Kekosongan Pikiran, Kemusnahan Bayangan", "The Immovable God and the Eternal Euthymia and Stillness, the Sublimation of Shadow"],
      id: ["Area baru: Pulau Narukami, Kannazuka, dan Pulau Yashiori", "Elemen baru tokoh utama: Traveler (Electro)", "Gratis waktu itu: Beidou, dari event Persinggahan Petir"],
      en: ["New areas: Narukami Island, Kannazuka and Yashiori Island", "New element for the main character: Traveler (Electro)", "Free at the time: Beidou, from the event Thunder Sojourn"],
    }),
  versi("1.6", "2021-06-09", 103951, ["Petualangan Pulau Musim Panas", "Midsummer Island Adventure"],
    ["Musim panas pertama, dengan area terbatas dan Kaedehara Kazuha.", "The first summer version, with a limited-time area and Kaedehara Kazuha."], {
      baru: ["Kaedehara Kazuha"], kembali: ["Klee"], archon: ["Daun Merah di Musim Gugur", "Autumn Winds, Scarlet Leaves"],
      id: ["Gratis waktu itu: kostum Barbara Summertime Sparkle", "Senjata event: Dodoco Tales (Catalyst)"],
      en: ["Free at the time: Barbara's outfit Summertime Sparkle", "Event weapon: Dodoco Tales (Catalyst)"],
    }),
  versi("1.5", "2021-04-28", 103914, ["Kilau Giok di Lautan Debu", "Beneath the Light of Jadeite"],
    ["Rumah sendiri di Serenitea Pot, bersama Eula dan Yanfei.", "A home of your own in the Serenitea Pot, with Eula and Yanfei."], {
      baru: ["Eula", "Yanfei"], kembali: ["Zhongli"],
      id: ["Fitur permanen: Serenitea Pot"],
      en: ["Permanent feature: Serenitea Pot"],
    }),
  versi("1.4", "2021-03-17", 103878, ["Undangan Windblume", "Invitation of Windblume"],
    ["Festival Windblume di Mondstadt, dan Event Undangan pertama.", "The Windblume festival in Mondstadt, and the first Hangout Events."], {
      baru: ["Rosaria"], kembali: ["Venti", "Tartaglia"], archon: ["Kita Akan Bertemu Lagi", "We Will Be Reunited"],
      id: ["Fitur permanen: Event Undangan", "Senjata event: Windblume Ode (Bow)"],
      en: ["Permanent feature: Hangout Events", "Event weapon: Windblume Ode (Bow)"],
    }),
  versi("1.3", "2021-02-03", 103841, ["Gemerlap Langit Malam", "All That Glitters"],
    ["Lantern Rite pertama, bersama Xiao dan Hu Tao.", "The first Lantern Rite, with Xiao and Hu Tao."], {
      baru: ["Xiao", "Hu Tao"],
      id: ["Permohonan sendiri untuk Keqing: Tarian Lentera, 17 Februari sampai 2 Maret", "Hadiah login waktu itu: Intertwined Fate ×10 dari event Rezeki Menghampirimu"],
      en: ["Keqing's own Wish: Dance of Lanterns, 17 February to 2 March", "Login gift at the time: Intertwined Fate ×10 from the event May Fortune Find You"],
    }),
  versi("1.2", "2020-12-23", 103809, ["Kapur Putih dan Naga Hitam", "The Chalk Prince and the Dragon"],
    ["Gunung salju Dragonspine dibuka, bersama Albedo dan Ganyu.", "The snowy mountain Dragonspine opens, with Albedo and Ganyu."], {
      baru: ["Albedo", "Ganyu"], area: ["Dragonspine"],
      id: ["Senjata event: Festering Desire (Sword)"],
      en: ["Event weapon: Festering Desire (Sword)"],
    }),
  versi("1.1", "2020-11-11", 103763, ["Bintang Baru yang Mendekat", "A New Star Approaches"],
    ["Update besar pertama, dengan akhir cerita Liyue.", "The first major update, with the end of the Liyue story."], {
      baru: ["Tartaglia", "Zhongli", "Diona", "Xinyan"], archon: ["Bintang Baru yang Mendekat", "A New Star Approaches"],
      id: ["Fitur baru: Sistem Reputasi Kota"],
      en: ["New feature: City Reputation System"],
    }),
];

/** Region tempat domain buku talenta, dari yang terbaru. */
const DOMAIN = [["Snezhnaya", "Relics of the Fallen Grace"], ["Nod-Krai", "Lightless Capital"], ["Natlan", "Blazing Ruins"], ["Fontaine", "Pale Forgotten Glory"], ["Sumeru", "Steeple of Ignorance"], ["Inazuma", "Violet Court"], ["Liyue", "Taishan Mansion"], ["Mondstadt", "Forsaken Rift"]];
const buku = DOMAIN.map(([region, domain]) => {
  const [a, b, c] = BUKU.filter((x) => x[2] === domain).map((x) => x[0]);
  return { nama: region, id: `${a} Senin dan Kamis, ${b} Selasa dan Jumat, ${c} Rabu dan Sabtu. Domain-nya ${domain}.`, en: `${a} on Monday and Thursday, ${b} on Tuesday and Friday, ${c} on Wednesday and Saturday. The Domain is ${domain}.` };
});

export default {
  halaman: {
    topik: t("Aturan Pity, Jadwal 7.3 & Endgame", "Pity Rules, 7.3 Schedule & Endgame"),
    update: t(
      "Isi tiap versi Genshin Impact sejak 1.1: karakter baru, yang kembali di Permohonan, area baru, dan kode siarannya.",
      "What came with every Genshin Impact version since 1.1: new characters, returning Wishes, new areas and stream codes.",
    ),
    panduan: t(
      "Jadwal event dan Permohonan versi 7.3, aturan pity, hari buku talenta, endgame, dan kapan kode baru biasanya keluar.",
      "Version 7.3 event and Wish schedules, pity rules, talent book days, endgame, and when new codes usually appear.",
    ),
  },
  diperbarui: "2026-12-31T15:57:00Z",
  revisi: [
    { waktu: "2026-12-31T15:57:00Z", di: ["panduan"], id: "Ditambah: jadwal resmi Permohonan Nicole dan Varka, 5 sampai 26 Januari, dengan karakter dan senjata 4★-nya, serta event Senandung Angin dan Nama Bunga.", en: "Added: the official schedule for the Nicole and Varka Wishes, 5 to 26 January, with their 4★ characters and weapons, plus the event The Wind's Refrain, the Flower's Name." },
  ],
  gambarAtas: { src: "/assets/catatan/genshin-atas.webp", besar: "/assets/catatan/genshin-atas-1200.webp", lebar: 768, tinggi: 354 },
  gambarMilik: "HoYoverse",
  ringkas: t(
    "Genshin Impact adalah RPG dunia terbuka dari HoYoverse, dibuka 28 September 2020, dan Versi 7.3 rilis 16 Desember 2026. Tiap siaran pratinjau versi baru membagikan tiga kode dengan total 300 Primogem, yang cuma berlaku beberapa hari.",
    "Genshin Impact is an open-world RPG by HoYoverse that launched on 28 September 2020, with Version 7.3 out on 16 December 2026. Each preview stream for a new version gives three codes worth 300 Primogems in total, and they only last a few days.",
  ),
  mendatang: [
    {
      sampai: "2026-12-31T20:00:00Z",
      id: ["Imaginarium Theater baru mulai 1 Januari", "Elemennya Electro, Cryo, dan Anemo, dengan Sandrone dan Yae Miko di antara Karakter Pembuka."],
      en: ["A new Imaginarium Theater starts on 1 January", "The elements are Electro, Cryo and Anemo, with Sandrone and Yae Miko among the Opening Characters."],
    },
    {
      sampai: "2027-01-05T09:59:00Z",
      id: ["Permohonan Anastasya dan Danica sampai 5 Januari", "Selesai pukul 16.59 WIB di server Asia, termasuk senjata Silverdawn dan Torrents of Spring."],
      en: ["The Anastasya and Danica Wishes end on 5 January", "They close at 17:59 server time, along with the weapons Silverdawn and Torrents of Spring."],
    },
    {
      sampai: "2027-01-15T20:00:00Z",
      id: ["Spiral Abyss baru mulai 16 Januari", "Berkahnya Crowning Moon: serangan karakter yang dilindungi perisai melepas gelombang True DMG."],
      en: ["A new Spiral Abyss starts on 16 January", "Its blessing is Crowning Moon: attacks from a shielded character release a shockwave of True DMG."],
    },
    {
      sampai: "2027-01-25T19:59:00Z",
      id: ["Stygian Onslaught sampai 26 Januari", "Selesai pukul 02.59 WIB di server Asia, menjelang akhir Versi 7.3."],
      en: ["Stygian Onslaught ends on 26 January", "It closes at 03:59 server time, just before Version 7.3 ends."],
    },
    {
      sampai: "2027-01-26T06:59:00Z",
      id: ["Permohonan Nicole dan Varka, 5 sampai 26 Januari", "Dibuka 5 Januari pukul 17.00 WIB dan selesai 26 Januari pukul 13.59 WIB di server Asia, termasuk senjata Angelos' Heptades dan Gest of the Mighty Wolf."],
      en: ["Nicole and Varka Wishes, 5 to 26 January", "They open on 5 January at 18:00 and close on 26 January at 14:59 server time, along with the weapons Angelos' Heptades and Gest of the Mighty Wolf."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Tukarkan di genshin.hoyoverse.com/gift, atau di dalam game lewat Paimon Menu, Settings, Account, lalu Redeem Code. Sebagian besar kode butuh Adventure Rank 10. Kalau ditolak, biasanya kodenya sudah habis, karena kode siaran cuma berlaku beberapa hari.",
    "Redeem at genshin.hoyoverse.com/gift, or in the game through the Paimon Menu, Settings, Account, then Redeem Code. Most codes need Adventure Rank 10. If a code is rejected it has usually expired, because stream codes only last a few days.",
  ),
  // Halaman /karakter/ (lib/halaman-game.mjs).
  karakter: {
    topik: t("Riwayat Banner & Bahan", "Banner History & Materials"),
    ket: t(
      "Semua karakter Genshin Impact: cara mendapatkannya, kapan terakhir dapat Event Permohonan, dan bahan upgrade-nya.",
      "Every Genshin Impact character: how to get them, when they last had an Event Wish, and their upgrade materials.",
    ),
    tabel: [
      {
        judul: t("Semua karakter dan cara mendapatkannya", "Every character and how to get them"),
        ket: t(
          "Karakter limited di atas, dari yang terbaru, lalu 5★ standar, Aloy, 4★, dan Traveler. Karakter limited ada di Event Permohonan-nya sendiri. Sebagian juga pernah muncul di Chronicled Wish atau Lightrace Wish.",
          "Limited characters come first, newest at the top, then standard 5★, Aloy, 4★ and the Traveler. Limited characters are on their own Event Wish. Some have also appeared in a Chronicled Wish or a Lightrace Wish.",
        ),
        kolom: { id: ["Karakter", "Rarity", "Elemen", "Senjata", "Region", "Dari"], en: ["Character", "Rarity", "Element", "Weapon", "Region", "From"] },
        data: { id: karakter("id"), en: karakter("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Riwayat Event Permohonan karakter limited", "Event Wish history of limited characters"),
        ket: t(
          "Yang terakhir dapat Permohonan di atas. Tanggalnya jam server, dari wiki komunitas, dan hampir semuanya sudah dicocokkan dengan pengumuman resmi. Chronicled Wish dan Lightrace Wish tidak dihitung. Dehya, Tighnari, Keqing, dan Yumemizuki Mizuki sekarang ada di Permohonan Standar.",
          "The most recent Wishes come first. Dates are server time from the community wiki, and nearly all were checked against the official notices. Chronicled and Lightrace Wishes are not counted. Dehya, Tighnari, Keqing and Yumemizuki Mizuki are now in the Standard Wish.",
        ),
        kolom: { id: ["Karakter", "Permohonan sendiri", "Terakhir", "Pertama", "Kali", "Senjata khas"], en: ["Character", "Own Event Wish", "Last Wish", "First", "Times", "Signature weapon"] },
        data: { id: banner("id"), en: banner("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Bahan upgrade tiap karakter", "Upgrade materials for each character"),
        ket: t(
          "Nama di luar kurung adalah musuh atau serinya, dan di dalam kurung bahannya, region-nya, atau harinya. Bahan musuh dan buku talenta punya tiga tingkat; yang ditulis untuk musuh tingkat tertingginya. Semua buku ada di hari Minggu. Datanya dari wiki komunitas. Traveler tidak ditulis karena bahannya beda di tiap elemen.",
          "The name outside the brackets is the enemy or series, and the one inside is the material, region or days. Enemy materials and talent books come in three tiers; for enemies the table lists the top one. All books are available on Sunday. Data from the community wiki. The Traveler is left out because their materials differ by element.",
        ),
        kolom: { id: ["Karakter", "Bos", "Bahan khas region", "Musuh", "Buku talenta", "Bos mingguan"], en: ["Character", "Boss", "Local specialty", "Enemy", "Talent books", "Weekly boss"] },
        data: { id: bahan("id"), en: bahan("en") }, ikon: { url: potret, kolom: [0] },
      },
    ],
    sumber: {
      url: "https://genshin.hoyoverse.com/id/news",
      id: ["Karakter dan senjata dari pengumuman di situs resminya, sedangkan tanggal rerun dan bahan dari wiki komunitas. Kabar terbaru ada di", "situs resmi Genshin Impact"],
      en: ["Characters and weapons come from the notices on the official website, and rerun dates and materials from the community wiki. The latest news is on the", "official Genshin Impact website"],
    },
  },
  angka: [
    {
      judul: t("Jadwal event Versi 7.3", "Version 7.3 event schedule"),
      ket: t("Dari pengumuman di dalam game dan situs resminya. Jam server Asia, dalam WIB. Nama eventnya sama seperti di game.", "From the in-game notices and the official website. Times are server time."),
      baris: [
        { nama: "Stygian Onslaught", id: "23 Desember, 09.00 sampai 26 Januari, 02.59. Tiga pertarungan berwaktu dengan enam tingkat kesulitan. Disturbance Outbreak-nya sampai 2 Januari, 02.59. Adventure Rank minimal 20.", en: "23 December, 10:00 to 26 January, 03:59. Three timed battles with six difficulty levels. Its Disturbance Outbreak lasts until 2 January, 03:59. Needs Adventure Rank 20." },
        { nama: t("Senandung Angin dan Nama Bunga", "The Wind's Refrain, the Flower's Name"), id: "Mulai 31 Desember, 09.00. Selesaikan target tantangannya untuk senjata eksklusif Blazing Lionfang (Claymore), Primogem, dan Crown of Insight.", en: "From 31 December, 10:00. Complete its challenge objectives for the event-exclusive weapon Blazing Lionfang (Claymore), Primogems and Crown of Insight." },
        { nama: t("Dunia yang Ia Cintai", "The World She Loves"), id: "Sampai 26 Januari, 13.59. Tamatkan Quest Archon-nya sebelum itu untuk Primogem dan bahan karakter tambahan. Adventure Rank minimal 18.", en: "Until 26 January, 14:59. Finish the Archon Quest before then for extra Primogems and character materials. Needs Adventure Rank 18." },
        { nama: t("Tempat Akar Kristal Tumbuh Mendalam", "Where Kristall Roots Run Deep"), id: "Sampai 26 Januari, 13.59. Misi eksplorasi Novokitezhgrad dan Wingspan Peak, dengan tambahan Primogem ×400.", en: "Until 26 January, 14:59. Exploration missions in Novokitezhgrad and Wingspan Peak, with an extra Primogems ×400." },
        { nama: t("Perjalanan Menempa Diri Tanpa Henti", "To Temper Thyself and Journey Far"), id: "Sampai 25 Januari, 02.59. Selesaikan target harian 5 hari seminggu selama 8 minggu untuk satu Stella Fortuna karakter pilihan dari daftar eventnya. Karakternya harus sudah kamu punya. Adventure Rank minimal 14.", en: "Until 25 January, 03:59. Meet the daily goals 5 days a week for 8 weeks to earn one Stella Fortuna for a character you choose from the event's list. You must already own that character. Needs Adventure Rank 14." },
        { nama: t("Penempaan dan Latihan: Adu Siasat", "The Forge Realm's Temper: Game of Wits"), id: "Sepanjang Versi 7.3. Tantangan Genius Invokation TCG dengan aturan khusus. Adventure Rank minimal 32.", en: "All of Version 7.3. Genius Invokation TCG challenges with special rules. Needs Adventure Rank 32." },
        { nama: t("Limpahan Warisan", "Bequeathed Bounty"), id: "Sampai 25 Januari, 02.59. Battle pass versi ini. Adventure Rank minimal 20.", en: "Until 25 January, 03:59. This version's battle pass. Needs Adventure Rank 20." },
      ],
    },
    {
      judul: t("Event Permohonan Versi 7.3", "Version 7.3 Event Wishes"),
      ket: t("Dari pengumuman Permohonan di dalam game dan situs resminya. Jam server Asia, dalam WIB.", "From the in-game Wish notices and the official website. Times are server time."),
      baris: [
        { nama: "Anastasya (Cryo, Bow)", id: "Fajar Menyibak Malam Abadi, sampai 5 Januari, 16.59. Senjata khasnya Silverdawn.", en: "Darkest Night Turns to Dawn, until 5 January, 17:59. Signature weapon: Silverdawn." },
        { nama: "Danica (Electro, Claymore)", id: "Upacara di Bawah Gemintang, sampai 5 Januari, 16.59. Senjata khasnya Torrents of Spring.", en: "In the Pale Star's Service, until 5 January, 17:59. Signature weapon: Torrents of Spring." },
        { nama: "Nicole (Pyro, Catalyst)", id: "Lamunan Mimpi Malaikat, 5 Januari, 17.00 sampai 26 Januari, 13.59. Senjata khasnya Angelos' Heptades.", en: "Angel's Reverie, 5 January, 18:00 to 26 January, 14:59. Signature weapon: Angelos' Heptades." },
        { nama: "Varka (Anemo, Claymore)", id: "Seruan Kemenangan Angin Utara, 5 Januari, 17.00 sampai 26 Januari, 13.59. Senjata khasnya Gest of the Mighty Wolf.", en: "The Northerly Wind's Song of Triumph, 5 January, 18:00 to 26 January, 14:59. Signature weapon: Gest of the Mighty Wolf." },
        { nama: t("Karakter 4★ dengan peluang lebih besar", "Boosted 4★ characters"), id: "Sampai 5 Januari: Alyosha, Layla, dan Sucrose. Sesudahnya: Prune, Thoma, dan Noelle.", en: "Until 5 January: Alyosha, Layla and Sucrose. After that: Prune, Thoma and Noelle." },
        { nama: t("Senjata 4★ dengan peluang lebih besar", "Boosted 4★ weapons"), id: "Sampai 5 Januari: Breezeborne Refrain, Lion's Roar, Rainslasher, Favonius Lance, dan Sacrificial Fragments. Sesudahnya: The Alley Flash, Wine and Song, Alley Hunter, Favonius Greatsword, dan Dragon's Bane.", en: "Until 5 January: Breezeborne Refrain, Lion's Roar, Rainslasher, Favonius Lance and Sacrificial Fragments. After that: The Alley Flash, Wine and Song, Alley Hunter, Favonius Greatsword and Dragon's Bane." },
      ],
    },
    {
      judul: t("Aturan Permohonan dan pity", "Wish and pity rules"),
      ket: t("Dari aturan Permohonan di dalam game, lewat wiki komunitas. Satu Permohonan butuh Primogem ×160.", "From the in-game Wish rules, via the community wiki. One Wish costs Primogems ×160."),
      baris: [
        { nama: t("Event Permohonan Karakter", "Character Event Wish"), id: "5★ paling lambat di Permohonan ke-90. Peluang dasarnya 0,6%, atau rata-rata 1,6% kalau jaminannya dihitung. Kalau meleset dari karakter Permohonan-nya, 5★ berikutnya pasti karakter itu.", en: "A 5★ by the 90th Wish at the latest. The base rate is 0.6%, or 1.6% on average with the guarantee. If you miss the featured character, the next 5★ is guaranteed to be them." },
        { nama: "Capturing Radiance", id: "Bisa menyelamatkanmu saat 50:50 meleset, jadi peluang totalnya 55%. Kalau tiga kali berturut-turut meleset, 50:50 berikutnya pasti dapat.", en: "Can rescue you when you lose the 50:50, which makes the total chance 55%. After losing three in a row, the next 50:50 is a guaranteed win." },
        { nama: t("Event Permohonan Senjata", "Weapon Event Wish"), id: "5★ paling lambat di Permohonan ke-80. Peluang dasarnya 0,7%, atau rata-rata 1,85%. 75% dapat salah satu dari dua senjata Permohonan-nya.", en: "A 5★ by the 80th Wish at the latest. The base rate is 0.7%, or 1.85% on average. 75% for one of the two featured weapons." },
        { nama: "Epitomized Path", id: "Pilih satu senjata dulu sebelum mulai. Kalau 5★ yang keluar bukan itu, kamu dapat 1 Poin Takdir, dan 5★ berikutnya pasti pilihanmu. Poinnya hangus saat Permohonan-nya selesai.", en: "Choose one weapon before you start. If the 5★ you get is a different one, you gain 1 Fate Point and the next 5★ is your choice. The point is lost when the Wish ends." },
        { nama: t("Jaminan 4★", "4★ guarantee"), id: "Minimal satu tiap 10 Permohonan.", en: "At least one every 10 Wishes." },
        { nama: t("Hitungan terbawa", "The count carries over"), id: "Dua Event Permohonan Karakter berbagi satu hitungan, dan terbawa ke versi berikutnya. Senjata, Standar, dan Chronicled Wish punya hitungannya sendiri.", en: "Both Character Event Wishes share one count, which carries over to later versions. Weapon, Standard and Chronicled Wishes each have their own." },
        { nama: "Chronicled Wish, Lightrace Wish", id: "Pilih satu karakter atau senjata 5★ dari daftarnya. 50% dapat pilihanmu; kalau meleset, 5★ berikutnya pasti. Paling lambat di Permohonan ke-90, dan keduanya berbagi hitungan.", en: "Choose one 5★ character or weapon from the list. 50% for your choice; if you miss, the next 5★ is guaranteed. At the latest by the 90th Wish, and the two share one count." },
        { nama: "Wanderlust Invocation", id: "Permohonan Standar tanpa batas waktu, 5★ paling lambat di Permohonan ke-90.", en: "The permanent Standard Wish, with a 5★ by the 90th Wish." },
        { nama: t("Permohonan Pemula", "Beginners' Wish"), id: "Maksimal 20 kali. Tiap 10 Permohonan cuma butuh Acquaint Fate ×8, dan Noelle dijamin.", en: "Up to 20 times. Every 10 Wishes cost only Acquaint Fate ×8, and Noelle is guaranteed." },
      ],
    },
    {
      judul: t("Hari buku talenta", "Talent book days"),
      ket: t("Semua buku ada di hari Minggu. Buku tiap karakter ada di halaman Karakter. Datanya dari wiki komunitas.", "Every book is available on Sunday. Each character's book is on the Characters page. Data from the community wiki."),
      baris: buku,
    },
    {
      judul: t("Endgame Versi 7.3", "Version 7.3 endgame"),
      ket: t("Dari pengumuman resmi, sedangkan syarat level dari wiki komunitas.", "From the official notices, with level requirements from the community wiki."),
      baris: [
        { nama: "Imaginarium Theater", id: "Periode baru tiap tanggal 1. Mulai 1 Januari: Electro, Cryo, dan Anemo. Karakter Pembuka-nya Yae Miko, Beidou, Sandrone, Charlotte, Yumemizuki Mizuki, dan Jahoda. Karakter harus Lv. 60 untuk dua kesulitan terendah dan Lv. 70 untuk sisanya.", en: "A new season on the 1st of each month. From 1 January: Electro, Cryo and Anemo. The Opening Characters are Yae Miko, Beidou, Sandrone, Charlotte, Yumemizuki Mizuki and Jahoda. Characters need Lv. 60 for the two lowest difficulties and Lv. 70 for the rest." },
        { nama: t("Karakter Undangan Januari", "January Special Guest Stars"), id: "Nicole, Durin, Xilonen, dan Aino.", en: "Nicole, Durin, Xilonen and Aino." },
        { nama: t("Spiral Abyss Lantai 11", "Spiral Abyss Floor 11"), id: "Mulai 16 Januari. Semua karakter mendapat 60% Pyro DMG Bonus dan 60% Cryo DMG Bonus.", en: "From 16 January. All party members gain a 60% Pyro DMG Bonus and a 60% Cryo DMG Bonus." },
        { nama: t("Spiral Abyss Lantai 12", "Spiral Abyss Floor 12"), id: "Paruh pertama: DMG Superconduct naik 200% dan Stellar-Conduct 75%. Paruh kedua: sesudah memicu Swirl, karakter aktif mendapat 75% bonus DMG elemen itu selama 4 detik.", en: "First half: Superconduct DMG up by 200% and Stellar-Conduct by 75%. Second half: after triggering Swirl, the active character gains a 75% DMG bonus for that element for 4s." },
        { nama: "Stygian Onslaught", id: "Enam tingkat kesulitan: Normal, Lanjutan, Sulit, Mengancam, Ekstra Sulit, dan Ekstrem. Di Ekstrem, karakter \"Exalted One\" tidak mendapat buff.", en: "Six difficulties: Normal, Advancing, Hard, Menacing, Fearless and Dire. On Dire, the \"Exalted Ones\" lose their buff." },
      ],
    },
    {
      judul: t("Original Resin: isi ulang dan pemakaian", "Original Resin: refills and costs"),
      ket: t("Dari wiki komunitas.", "From the community wiki."),
      baris: [
        { nama: "Original Resin", id: "Terisi 1 tiap 8 menit, atau 180 sehari. Batasnya 200, jadi penuh dalam 26 jam 40 menit.", en: "Refills by 1 every 8 minutes, or 180 a day. The cap is 200, so it fills in 26 hours 40 minutes." },
        { nama: t("Domain dan Ley Line", "Domains and Ley Lines"), id: "20 per kali, atau 40 untuk hadiah dobel.", en: "20 per run, or 40 for double rewards." },
        { nama: t("Bos biasa", "Normal bosses"), id: "40 per kali.", en: "40 per run." },
        { nama: t("Bos mingguan", "Weekly bosses"), id: "30 untuk tiga yang pertama tiap minggu, lalu 60.", en: "30 for the first three each week, then 60." },
      ],
    },
    {
      judul: t("Kapan kode baru keluar", "When new codes appear"),
      ket: t("Dari tanggal kode siaran sejak Versi 5.4.", "From the dates of stream codes since Version 5.4."),
      baris: [
        { nama: t("Siaran pratinjau", "Preview stream"), id: "Biasanya 11 sampai 13 hari sebelum versi baru, dengan tiga kode sekaligus. Tiap kode berisi Primogem ×100 dan sedikit bahan upgrade.", en: "Usually 11 to 13 days before a new version, with three codes at once. Each gives Primogems ×100 and a few upgrade items." },
        { nama: t("Masa berlaku", "How long they last"), id: "Sekitar tiga hari. Kode Versi 7.3 keluar 4 Desember, jadi sekarang sudah habis.", en: "About three days. The Version 7.3 codes came out on 4 December, so they have already expired." },
        { nama: t("Kode berawalan GS73", "Codes starting with GS73"), id: "Kelima kodenya satu kelompok dengan isi yang sama. Menurut wiki komunitas, tiap akun cuma bisa memakai satu.", en: "All five belong to one group with the same rewards. According to the community wiki, each account can use only one." },
        { nama: "GENSHINGIFT", id: "Kode sambutan lama. Wiki komunitas mencatat kuotanya habis 20 Mei 2026, tapi kode ini pernah hidup lagi sebelumnya, jadi boleh dicoba.", en: "The old welcome code. The community wiki says it ran out on 20 May 2026, but it has come back before, so it is worth a try." },
        { nama: t("Berikutnya", "Next"), id: "Kemungkinan sekitar 15 Januari 2027, menjelang versi sesudah 7.3. Ini perkiraan kami dari jadwal sebelumnya, bukan pengumuman resmi.", en: "Probably around 15 January 2027, ahead of the version after 7.3. This is our estimate from past schedules, not an official date." },
      ],
    },
    {
      judul: t("Hadiah dan karakter gratis", "Free rewards and characters"),
      ket: t("Yang masih bisa diambil sekarang, di luar cerita, eksplorasi, dan tantangan.", "What you can still claim now, not counting the story, exploration and challenges."),
      baris: [
        { nama: "Alyosha ×1", id: "Dari Perburuan Dimulai!, permanen. Ikuti Quest Archon Negeri Salju Tanpa Kasih. Adventure Rank minimal 18.", en: "From The Hunt Begins!, permanent. Follow the Archon Quest Everwinter Without Mercy. Needs Adventure Rank 18." },
        { nama: t("Satu karakter 5★ standar", "One standard 5★ character"), id: "Untuk akun yang dibuat sejak Versi 7.2, lewat Melintasi Belantara Beku, Mengasah Kemampuan Diri. Pilih dalam 42 hari sejak mendaftar.", en: "For accounts created since Version 7.2, through Across the Frozen Wilds, Honing One's Edge. Choose within 42 days of registering." },
        { nama: t("Kompensasi Versi 7.3", "Version 7.3 compensation"), id: "Primogem ×300 di pesan untuk akun Adventure Rank 5 ke atas sebelum 16 Desember. Ambil sebelum Versi 7.3 berakhir. Kompensasi keduanya sudah ditutup 19 Desember.", en: "Primogems ×300 by mail for accounts at Adventure Rank 5 or above before 16 December. Claim it before Version 7.3 ends. The second compensation closed on 19 December." },
        { nama: t("Absen Harian HoYoLAB", "HoYoLAB Daily Check-In"), id: "Permanen. Absen pertama memberi Primogem ×100 dan Mora ×10.000.", en: "Permanent. The first check-in gives Primogems ×100 and Mora ×10,000." },
        { nama: t("Karakter 4★ lain", "Other 4★ characters"), id: "Amber, Kaeya, dan Lisa dari cerita awal, Xiangling dari Spiral Abyss 3-3, Collei dari Spiral Abyss 4-3, dan Kachina dari cerita Natlan.", en: "Amber, Kaeya and Lisa from the early story, Xiangling from Spiral Abyss 3-3, Collei from Spiral Abyss 4-3, and Kachina from the Natlan story." },
      ],
    },
  ],
  lain: [
    {
      id: ["Versi Candra itu apa?", "Sesudah Versi 5.8, HoYoverse memakai nama Candra I sampai Candra VIII (Luna di versi Inggris) untuk seri Nod-Krai. Penomoran biasa kembali di Versi 7.0."],
      en: ["What are the Luna versions?", "After Version 5.8, HoYoverse used the names Luna I to Luna VIII for the Nod-Krai series. Regular numbering returned with Version 7.0."],
    },
    {
      id: ["Mau langsung ke Snezhnaya?", "Bisa, walau cerita sebelumnya belum tamat. Syaratnya Adventure Rank 18 dan Quest Archon Lagu Naga dan Kebebasan sudah selesai."],
      en: ["Want to go straight to Snezhnaya?", "You can, even without finishing the earlier stories. You need Adventure Rank 18 and the Archon Quest Song of the Dragon and Freedom completed."],
    },
  ],
  sumberUpdate: {
    url: "https://genshin.hoyoverse.com/id/news",
    id: ["Isi tiap versi dari pengumuman di situs resminya, dan Permohonan yang kembali dari wiki komunitas. Kabar terbaru ada di", "situs resmi Genshin Impact"],
    en: ["Each version comes from the notices on the official website, and returning Wishes from the community wiki. The latest news is on the", "official Genshin Impact website"],
  },
  update: UPDATE,
  terjadwal: [],
  gambar: [],
};
