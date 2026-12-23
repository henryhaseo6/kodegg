// Catatan KodeGG untuk Honkai: Star Rail. Bahan: pengumuman resmi versi 1.1–4.8 dalam bahasa Inggris dan Indonesia
// (hsr.hoyoverse.com/en-us/news/<id> dan /id-id/news/<id>; daftarnya JSON publik di sg-public-api-static.hoyoverse.com/content_v2_user/app/
// 113fe6d3b4514cdd/getContentList, iChanId 248 = semua berita, 250 = pengumuman versi), pengumuman Warp di dalam game, dan wiki Fandom gamenya
// untuk tanggal rerun, bahan, aturan Warp, dan kode siaran. Dibaca 23 Des 2026. Data karakter: hsr-karakter.mjs.
// Nama misi, area, event, dan toko memakai nama resmi di tiap bahasa, bukan terjemahan sendiri. Tak ada yang diuji di dalam game.
// Jadwal resminya "server time" atau UTC+8; versi Indonesia memakai jam server Asia (UTC+8) dalam WIB.
//
// Tiap versi baru (sekitar 6 minggu): entri update, baris K/BANNER/BAHAN, jadwal, dan art dari pengumuman versinya.
import { BANNER, bahan, banner, karakter, potret } from "./hsr-karakter.mjs";

const t = (id, en) => ({ id, en });
/** Pengumuman yang sama ada dalam dua bahasa. */
const berita = (no) => ({ id: `https://hsr.hoyoverse.com/id-id/news/${no}`, en: `https://hsr.hoyoverse.com/en-us/news/${no}` });
/** Light Cone khas karakter Fate[UBW], yang tak ada di BANNER karena Warp-nya tanpa batas waktu. */
const KHAS = { Saber: "A Thankless Coronation", Archer: "The Hell Where Ideals Burn", "Rin Tohsaka": "Flickering Stars", Gilgamesh: "I Am As You Behold", ...Object.fromEntries(BANNER.map((r) => [r[0], r[5]])) };
const DATA = { id: Object.fromEntries(karakter("id").map((k) => [k[0], k])), en: Object.fromEntries(karakter("en").map((k) => [k[0], k])) };
const sebut = (l) => (n) => `${n} (${DATA[l][n][2]}: ${DATA[l][n][3]})${KHAS[n] ? (l === "id" ? `, dengan Light Cone ${KHAS[n]}` : `, with the Light Cone ${KHAS[n]}`) : ""}`;
const daftar = (a, l) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")}${a.length > 2 && l === "id" ? "," : ""} ${l === "id" ? "dan" : "and"} ${a.at(-1)}`);

/** Satu versi: nomor, tanggal rilis (server dibuka 03.00 UTC), nomor berita, judul dan ringkasan, kode siaran, karakter baru dan yang kembali, sisanya baris biasa. */
const versi = (v, tgl, no, judul, ket, { kode = [], baru = [], kembali = [], area, id = [], en = [], jam = "03:00" }) => {
  const isi = (l, lain, i) => [
    ...baru.map((n) => `${l === "id" ? `Karakter ${DATA[l][n][1]} baru` : `New ${DATA[l][n][1]} character`}: ${sebut(l)(n)}`),
    ...(kembali.length ? [`${l === "id" ? "Kembali di Event Warp" : "Returning in Event Warps"}: ${daftar(kembali, l)}`] : []),
    ...(area ? [`${l === "id" ? "Area baru" : / and |, /.test(area[1]) ? "New areas" : "New area"}: ${area[i]}`] : []),
    ...lain,
  ];
  return {
    waktu: `${tgl}T${jam}:00Z`, besar: true, kode, url: berita(no),
    gambar: {
      src: `/assets/catatan/hsr/${v}.webp`, besar: `/assets/catatan/hsr/${v}-1200.webp`, lebar: 768, tinggi: 432,
      id: `Gambar resmi Honkai: Star Rail Versi ${v}, ${judul[0]}`, en: `Official art for Honkai: Star Rail Version ${v}, ${judul[1]}`,
    },
    id: [`Versi ${v}: ${judul[0]}`, ket[0]], en: [`Version ${v}: ${judul[1]}`, ket[1]],
    rincian: { id: isi("id", id, 0), en: isi("en", en, 1) },
  };
};

const UPDATE = [
  // Jamnya sedikit di belakang supaya ringkasan otomatis pengumuman yang sama (03.03) tak tampil dobel.
  versi("4.8", "2026-12-23", 168353, ["Pengembara dari Rol Film", "Traveler from the Film Reel"],
    ["Kolaborasi dengan Zenless Zone Zero: Ellen dan Astra Yao datang ke Planarcadia, dan Astra Yao bisa diambil gratis.", "The Zenless Zone Zero collaboration: Ellen and Astra Yao come to Planarcadia, and Astra Yao is free to claim."], {
      jam: "03:04", kode: ["HT4DV8SBYFTB", "7SLDDQTSZESF", "4A5DU8BBHXT3"], baru: ["Ellen", "Astra Yao"], kembali: ["Robin • Summeretto"], area: ["Fasilitas Penahanan Anomali", "ASC Center"],
      id: ["Gratis: Astra Yao ×1 dan bahan untuk menaikkannya ke Lv. 60, lewat event Melodi yang Bertautan", "Misi Trailblaze: Planarcadia, Pengembara dari Rol Film", "Misi Trailblaze Lanjutan: Mimpi di Planarcadia, bersama event kolaborasi Simfoni Utopia \"En-nah\"!", "Endgame: tema baru di Arbitrase Anomali, Apocalyptic Shadow, Pure Fiction, dan Memory of Chaos", "Kompensasi: Stellar Jade ×300 untuk maintenance dan Stellar Jade ×300 untuk perbaikan bug", "Syarat iOS: minimal iOS 15.0"],
      en: ["Free: Astra Yao ×1 and materials to raise her to Lv. 60, from the Intersecting Melodies event", "Trailblaze Mission: Planarcadia, Traveler from the Film Reel", "Trailblaze Continuance: Planarcadia Reverie, with the collaboration event \"En-nah\" Arcadia Symphony!", "Endgame: new themes in Anomaly Arbitration, Apocalyptic Shadow, Pure Fiction and Memory of Chaos", "Compensation: Stellar Jade ×300 for the maintenance and Stellar Jade ×300 for bug fixes", "iOS requirement: iOS 15.0 or later"],
    }),
  versi("4.7", "2026-11-11", 167246, ["Kini, Sematkan Tawa pada Seluruh Bintang", "Now, Lay Laughter to All Stars"],
    ["Aeon ★ Aha jadi karakter yang bisa dimainkan, dan hadiah check-in naik jadi Star Rail Special Pass ×20.", "Aeon ★ Aha becomes playable, and the check-in reward doubles to Star Rail Special Pass ×20."], {
      kode: ["AHABLESSYOU", "NEVERGONNAMAKE", "NEVERGONNAGIVE"], baru: ["Aeon ★ Aha"], kembali: ["Yao Guang", "Silver Wolf LV.999", "Sparxie", "Dan Heng • Imbibitor Lunae", "Jing Yuan", "Acheron"], area: ["Starfroster dan Kegembiraan Sesaat", "Starfroster and Moment of Joy"],
      id: ["Hadiah login: Golden Companion Spirit ×1 dari event Rekan Perjalanan Ribuan Bintang", "Light Cone 4★ dari cerita: See You at the World's End! (Elation)", "Musim baru: Perang Mata Uang: Petualangan ke Dalam Lukisan", "Toko Pertemuan Bintang-Bintang: tambah Jiaoqiu dan Light Cone Those Many Springs"],
      en: ["Login gift: Golden Companion Spirit ×1 from the Stellar Companions event", "4★ Light Cone from the story: See You at the World's End! (Elation)", "New season: Currency Wars: Voyage Into the Canvas", "Stellar Convergence store: Jiaoqiu and the Light Cone Those Many Springs added"],
    }),
  versi("4.6", "2026-09-28", 166468, ["Sebelum Bulan Terbit, Menari Bersama Sang Buas", "Dance With the Beast Before Moonrise"],
    ["Lanjutan cerita Astropolis bersama Pearl, dan taman untuk mengoleksi Piaraan Fantasi Antarbintang.", "The Astropolis story continues with Pearl, plus a park for collecting Astral Imageas."], {
      kode: ["MALSV2F247FP", "7S4AD2X35NE3", "KA5SV3FJM7WX"], baru: ["Pearl"], kembali: ["Evanescia", "Mortenax Blade"], area: ["Institut Penelitian Ilmu Kehidupan", "Life Sciences Institute"],
      id: ["Event utama: Taman Hiburan \"Piaraan Fantasi Antarbintang\"", "Endgame: dua periode Memory of Chaos dalam satu versi"],
      en: ["Main event: Astral Imagea Park", "Endgame: two Memory of Chaos phases in one version"],
    }),
  versi("4.5", "2026-08-26", 165767, ["Pertaruhan di Astropolis", "To Roll the Stars in Astropolis"],
    ["Dunia baru Astropolis, dengan Robin dan Aventurine dalam wujud baru.", "The new world Astropolis, with new forms of Robin and Aventurine."], {
      kode: ["YAJQ2TR6ZY2P", "LSJ9JARPZH33", "2TKRKAR6YG2X"], baru: ["Robin • Summeretto", "Aventurine • Waveflair"], kembali: ["Hyacine", "Ashveil"], area: ["Distrik Pusat Astropolis, Menara Penunjuk, dan Paviliun Suara Hampa", "Astropolis Central District, Lodestar Tower and Skycall Aery"],
      id: ["Misi Trailblaze Lanjutan: Dari Rugi Menuju Puncak, Dimulai dari Strategi Nol Biaya", "Mekanik musuh baru: Korosi \"Voracity\""],
      en: ["Trailblaze Continuance: How to Lose Your Way to the Top: The Zero-Dollar Strategy", "New enemy mechanic: Voracity Corrosion"],
    }),
  versi("4.4", "2026-07-15", 165195, ["Gema Peluit di Ambang Kesunyian", "In Ravages Does the Whistle Sound"],
    ["Kolaborasi Fate[UBW] kedua, bersama Rin Tohsaka dan Gilgamesh.", "The second Fate[UBW] collaboration, with Rin Tohsaka and Gilgamesh."], {
      kode: ["XTJ9MV38DL3X", "HT3QMCJ9U4JB", "WAK84U29VLYP"], baru: ["Himeko • Nova", "Rin Tohsaka", "Gilgamesh"], kembali: ["Dan Heng • Permansor Terrae", "Evernight", "Sparxie", "Aventurine", "Cerydra", "Anaxa"], area: ["Jamuan Kehampaan Ibu Kota Iblis dan Buaian Bintang Jatuh", "Desolate Maw's Demonhold and Fallen Star's Cradle"],
      id: ["Gratis: pilih Gilgamesh atau Archer, dengan bahan ke Lv. 60, lewat event Kontrak Takdir: Mulai Kembali (sudah berakhir)", "Misi Trailblaze Lanjutan: Perang Cawan Suci Imagenae"],
      en: ["Free: a choice of Gilgamesh or Archer, with materials to Lv. 60, from the Fate Contract: Renewal event (now over)", "Trailblaze Continuance: Imagenae: Holy Grail War"],
    }),
  versi("4.3", "2026-06-01", 164415, ["Terbenam di Sungai Kelupaan Milik Kehidupan", "The Lethe Below the Living"],
    ["Blade kembali dalam wujud baru, Mortenax Blade, dan hadiah harian bisa diambil lebih cepat.", "Blade returns in a new form, Mortenax Blade, and daily rewards become quicker to claim."], {
      kode: ["EB395CJ8V5XF", "YT295D38DLEB", "CA395VK8ULCP"], baru: ["Mortenax Blade"], kembali: ["Yao Guang", "Cyrene", "Phainon"], area: ["Pertapaan Inkford", "Inkford Hermitage"],
      id: ["Misi permanen baru: Pelatihan Harian, cukup memakai 1 Fuel Voucher atau Deep Immersifier", "Bahan baru: Tears of Rail, pengganti Material Trace tingkat tinggi yang kurang"],
      en: ["New permanent mission: Daily Training, done by using 1 Fuel Voucher or Deep Immersifier", "New material: Tears of Rail, a substitute for advanced Trace Materials you are short of"],
    }),
  versi("4.2", "2026-04-22", 163625, ["Maka, Semua Makhluk Tertawa Tiada Henti", "So Laughed the Masses"],
    ["Versi ulang tahun ketiga, dengan Trailblazer (Elation: Lightning) dan Golden Companion Spirit gratis.", "The third anniversary version, with Trailblazer (Elation: Lightning) and a free Golden Companion Spirit."], {
      kode: ["HAPPY3RDANNIV", "SHAREANDSAVEIT", "HERESTHECODE"], baru: ["Silver Wolf LV.999", "Evanescia"], kembali: ["Firefly", "Castorice", "The Dahlia", "Sunday", "Feixiao", "Tribbie"], area: ["Kota Seafeld dan Menara TV Seafeld", "Seafeld City and Seafeld TV Tower"],
      id: ["Path baru tokoh utama: Trailblazer (Elation: Lightning)", "Undangan Bintang: tambah Yunli, Argenti, dan Silver Wolf", "Fitur baru: Asisten Pom-Pom (Beta) dan preset set Relic"],
      en: ["New Path for the main character: Trailblazer (Elation: Lightning)", "Celestial Invitation: Yunli, Argenti and Silver Wolf added", "New features: Pom-Pom's Assist (Beta) and Relic set presets"],
    }),
  versi("4.1", "2026-03-25", 163273, ["Haru Biru Pemecah Fajar", "Unraveled for Daybreak"],
    ["Ashveil datang, dan Divergent Universe dapat topik besar baru.", "Ashveil arrives, and Divergent Universe gets a major new subject."], {
      baru: ["Ashveil"], kembali: ["Hyacine", "Boothill"], area: ["Stasiun Awan Panorama dan Gedung Pearluxe", "Lookout Cloud Station and Pearluxe Tower"],
      id: ["Mode permanen: Divergent Universe: Catatan Perjalanan Utopia", "Toko Herta: Light Cone 5★ Elation Brimming With Blessings (Elation)"],
      en: ["Permanent mode: Divergent Universe: Arcadian Chronicles", "Herta's Store: 5★ Light Cone Elation Brimming With Blessings (Elation)"],
    }),
  versi("4.0", "2026-02-13", 162706, ["Tatkala Purnama, Tiada Batara", "No Aha at Full Moon"],
    ["Awal bab Planarcadia dan Path baru, Elation, dengan satu karakter limited 5★ gratis pilihan sendiri.", "The Planarcadia chapter and the new Path Elation begin, with one free limited 5★ character of your choice."], {
      baru: ["Yao Guang", "Sparxie"], kembali: ["Black Swan", "Evernight", "Hysilens", "Rappa", "Sparkle", "Cerydra"], area: ["Kota Dua Dimensi, Akademi Graphia, Distrik Dovebrook, dan Bar \"Ujung Dunia\"", "Duomension City, Graphia Academy, Dovebrook District and the \"World's End\" Tavern"],
      id: ["Gratis: 1 karakter limited 5★ dan bahan ke Lv. 60, lewat event Hadiah Sambutan Utopia (sudah berakhir)", "Trial karakter Asahan Kilau Baru: karakter lama yang diperkuat"],
      en: ["Free: 1 limited 5★ character and materials to Lv. 60, from the Commencement Reception event (now over)", "Novaflare character trials: older characters who have been enhanced"],
    }),
  versi("3.8", "2025-12-17", 161539, ["Kenangan adalah Pembukaan dari Mimpi", "Memories are the Prelude to Dreams"],
    ["Kembali ke Penacony bersama The Dahlia, menjelang bab Planarcadia.", "A return to Penacony with The Dahlia, ahead of the Planarcadia chapter."], {
      baru: ["The Dahlia"], kembali: ["Firefly", "Lingsha", "Fugue", "Sunday", "Aglaea"], area: ["Dream of Gnawing Oak", "Dream of Gnawing Oak"],
      id: ["Penyesuaian mode: Perang Mata Uang: Permainan Zero-Sum"],
      en: ["Mode adjustments: Currency Wars: Zero-Sum Game"],
    }),
  versi("3.7", "2025-11-05", 160735, ["Kala Esok Bangkit dari Bayang Kemarin", "As Tomorrow Became Yesterday"],
    ["Akhir bab Amphoreus bersama Cyrene, dan mode permanen baru Perang Mata Uang.", "The end of the Amphoreus chapter with Cyrene, and the new permanent mode Currency Wars."], {
      baru: ["Cyrene"], kembali: ["Tribbie", "Castorice", "Hyacine", "Mydei", "Cipher", "Phainon"], area: ["Makam Agung Titan Tanpa Nama versi \"Sisa-Sisa Mimpi Kelam\" dan Reruntuhan Waktu versi \"Tepi Seberang Pusara Memori\"", "\"Nightmare's Echo\" Great Tomb of the Nameless Titan and \"Memortis Shore\" Ruins of Time"],
      id: ["Mode permanen: Perang Mata Uang: Permainan Zero-Sum", "Hadiah login: Golden Companion Spirit ×1", "Light Cone 4★ dari cerita: Fly Into a Pink Tomorrow (Remembrance)", "Kostum baru untuk Trailblazer: Gaya Perintis"],
      en: ["Permanent mode: Currency Wars: Zero-Sum Game", "Login gift: Golden Companion Spirit ×1", "4★ Light Cone from the story: Fly Into a Pink Tomorrow (Remembrance)", "New outfits for the Trailblazer: Trailblaze Fashion"],
    }),
  versi("3.6", "2025-09-24", 159638, ["Kembali ke Bentala Kala Malam Panjang", "Back to Earth in Evernight"],
    ["Evernight datang, dan Dan Heng • Permansor Terrae dibagikan gratis selama eventnya.", "Evernight arrives, and Dan Heng • Permansor Terrae was free during its event."], {
      baru: ["Evernight", "Dan Heng • Permansor Terrae"], kembali: ["The Herta", "Anaxa"], area: ["Grove of Epiphany versi \"Rimba Jejak Pendar\" dan Makam Agung Titan Tanpa Nama versi \"Matriks Universal\"", "\"Radiant Scarwood\" Grove of Epiphany and \"Universal Matrix\" Great Tomb of the Nameless Titan"],
      id: ["Gratis: Dan Heng • Permansor Terrae ×1 dan bahan ke Lv. 60 (sudah berakhir)", "Hadiah lewat pesan: Interference Key ×1, Lone Stardust ×600, dan Jade Feather ×200", "Toko baru: Karunia Debu Bintang"],
      en: ["Free: Dan Heng • Permansor Terrae ×1 and materials to Lv. 60 (now over)", "Mail gift: Interference Key ×1, Lone Stardust ×600 and Jade Feather ×200", "New store: Gift of Stardust"],
    }),
  versi("3.5", "2025-08-13", 158598, ["Sebelum Kematian Para Pahlawan", "Before Their Deaths"],
    ["Hysilens dan Cerydra bergabung di laut Styxia.", "Hysilens and Cerydra join at the sea of Styxia."], {
      kode: ["TB2NPKQ8USKF", "CT2N72RRUAJK", "YA37N29RUSJ7"], baru: ["Hysilens", "Cerydra"], kembali: ["Kafka", "Silver Wolf"], area: ["Styxia versi \"Laut Bernyanyi\"", "\"Warbling Shores\" Styxia"],
    }),
  versi("3.4", "2025-07-02", 157441, ["Karena Mentari Kelak Membawa Kehancuran", "For the Sun is Set to Die"],
    ["Kolaborasi Fate[UBW] pertama, dan karakter lama mulai diperkuat.", "The first Fate[UBW] collaboration, and the first enhancements for older characters."], {
      kode: ["DTJ7CVACLBGF", "ZS36CVBUMTZB", "FTJ6CVTULSXP"], baru: ["Phainon", "Saber", "Archer"], kembali: ["Sunday", "Tribbie", "Sparkle", "Blade", "Jingliu", "Firefly"], area: ["Aedes Elysiae", "Aedes Elysiae"],
      id: ["Gratis: Archer ×1 dan bahan ke Lv. 60 (sudah berakhir)", "Misi Trailblaze Lanjutan: Mimpi Indah dan Cawan Suci", "Karakter yang diperkuat: Silver Wolf, Blade, Kafka, dan Jingliu"],
      en: ["Free: Archer ×1 and materials to Lv. 60 (now over)", "Trailblaze Continuance: Sweet Dreams and the Holy Grail", "Enhanced characters: Silver Wolf, Blade, Kafka and Jingliu"],
    }),
  versi("3.3", "2025-05-21", 156002, ["Kejatuhan Kala Fajar Menyingsing", "The Fall at Dawn's Rise"],
    ["Hyacine dan Cipher datang, dan Manusia Pentung kembali dengan babak Raja Iblis.", "Hyacine and Cipher arrive, and the Galactic Baseballer returns to face the Demon King."], {
      kode: ["SAJ4KLZLDMW3", "GT34K5Z4U4EX", "WS25K4Y4C5ET"], baru: ["Hyacine", "Cipher"], kembali: ["The Herta", "Aglaea"],
      id: ["Event: Legenda Manusia Pentung: Raja Iblis"],
      en: ["Event: Legend of the Galactic Baseballer: Demon King"],
    }),
  versi("3.2", "2025-04-09", 155407, ["Melewati Rumpun Bunga di Tanah Peristirahatan", "Through the Petals in the Land of Repose"],
    ["Versi ulang tahun kedua, dan toko untuk menukar karakter 5★ dibuka.", "The second anniversary version, with a new store for exchanging 5★ characters."], {
      kode: ["CA353MC6WMQB", "LT25JMU7F477", "JS3MKMVNEL63"], baru: ["Castorice", "Anaxa"], kembali: ["Jiaoqiu", "Fugue", "Acheron", "Dr. Ratio"], area: ["Tebing Awan Fajar versi \"Majelis Setengah Dewa\" dan Styxia versi \"Kota Kuno Tulang Naga\"", "\"Demigod Council\" Dawncloud and \"Dragonbone City\" Styxia"],
      id: ["Toko baru: Pertemuan Bintang-Bintang, awalnya dengan Ruan Mei, Luocha, dan karakter 5★ reguler"],
      en: ["New store: Stellar Convergence, starting with Ruan Mei, Luocha and the standard 5★ characters"],
    }),
  versi("3.1", "2025-02-26", 154500, ["Gerbang Menyambut Fajar, Takhta Menyambut Senja", "Light Slips the Gate, Shadow Greets the Throne"],
    ["Tribbie dan Mydei bergabung dalam perjalanan di Amphoreus.", "Tribbie and Mydei join the journey through Amphoreus."], {
      kode: ["7A324EYX6SHT", "4A2KLEHFPBGF", "DB22LWYXPSY3"], baru: ["Tribbie", "Mydei"], kembali: ["Yunli", "Huohuo"], area: ["Grove of Epiphany versi \"Hutan Bisikan\" dan Janusopolis versi \"Wilayah Suci Ramalan\"", "\"Murmuring Woods\" Grove of Epiphany and \"Sanctum of Prophecy\" Janusopolis"],
    }),
  versi("3.0", "2025-01-15", 127987, ["Lagu Kemenangan Era Penciptaan Ulang", "Paean of Era Nova"],
    ["Awal bab Amphoreus dan Path baru, Remembrance.", "The Amphoreus chapter and the new Path Remembrance begin."], {
      kode: ["EAJJPMN3DDE3", "BS3265PKCVXT", "RTKJPM6JVCFF"], baru: ["The Herta", "Aglaea"], kembali: ["Lingsha", "Feixiao", "Jade", "Silver Wolf", "Boothill", "Robin"], area: ["\"Kota Suci Abadi\" Okhema, Castrum Kremnos, \"Jurang Takdir\" Janusopolis, dan Vortex of Genesis", "\"Eternal Holy City\" Okhema, Castrum Kremnos, \"Abyss of Fate\" Janusopolis and Vortex of Genesis"],
      id: ["Path baru tokoh utama: Trailblazer (Remembrance: Ice)", "Batas Trailblaze Power: naik menjadi 300", "Item Relic baru: Wishful Resin dan Variable Dice"],
      en: ["New Path for the main character: Trailblazer (Remembrance: Ice)", "Trailblaze Power limit: raised to 300", "New Relic items: Wishful Resin and Variable Dice"],
    }),
  versi("2.7", "2024-12-04", 127247, ["Mulai Menapak, Kala Hari Kedelapan", "A New Venture on the Eighth Dawn"],
    ["Penutup bab Penacony bersama Sunday, dengan satu karakter 5★ reguler gratis.", "The Penacony chapter closes with Sunday, and one free standard 5★ character."], {
      kode: ["DSJKDYQF82J3", "MTJ2CG9XRK2F", "UAJJDY9E8JJT"], baru: ["Sunday", "Fugue"], kembali: ["Jing Yuan", "Firefly"], area: ["Party Car", "Party Car"],
      id: ["Event: Panduan Dekorasi Rumah Alam Semesta", "Hadiah Express: 1 karakter 5★ reguler (sudah berakhir)"],
      en: ["Event: Cosmic Home Décor Guide", "Express Gift: 1 standard 5★ character (now over)"],
    }),
  versi("2.6", "2024-10-23", 126559, ["Kronik Era Kekacauan Pinecany", "Annals of Pinecany's Mappou Age"],
    ["Rappa dan dunia ninja di kampus Penacony.", "Rappa brings ninjas to Penacony's university."], {
      kode: ["WB3H6664CK9T", "2T3Z77PLCK67", "3BKGPPN4VJN3"], baru: ["Rappa"], kembali: ["Dan Heng • Imbibitor Lunae", "Aventurine", "Acheron"], area: ["Penacony Paperfold University College", "Penacony Paperfold University College"],
      id: ["Misi Trailblaze Lanjutan: Kemarahan Pisang: Perang Tanpa Ninja dan Kemanusiaan", "Simulated Universe: Zona Rahasia"],
      en: ["Trailblaze Continuance: Banana Outrage: Battles Without Ninja and Humanity", "Simulated Universe: Unknowable Domain"],
    }),
  versi("2.5", "2024-09-10", 125792, ["Busur Indranila Mengoyak Serigala Akasa", "Flying Aureus Shot to Lupine Rue"],
    ["Feixiao dan Lingsha di puncak Ritual Bela Diri Xianzhou.", "Feixiao and Lingsha at the climax of the Xianzhou Luminary Wardance."], {
      kode: ["NB2W2XZ46VJT", "2BKWKEHL6DJX", "DB3FKWZ4NUG7"], baru: ["Feixiao", "Lingsha", "Moze"], kembali: ["Kafka", "Black Swan", "Robin", "Topaz & Numby"], area: ["Skysplitter", "Skysplitter"],
      id: ["Event utama: Ritual Bela Diri", "Hadiah login: Stellar Jade ×1.000, Fuel ×10, dan Tears of Dreams ×150"],
      en: ["Main event: Luminary Wardance", "Login gift: Stellar Jade ×1,000, Fuel ×10 and Tears of Dreams ×150"],
    }),
  versi("2.4", "2024-07-31", 125060, ["Duel Sengit di Atas Langit Biru", "Finest Duel Under the Pristine Blue"],
    ["Kembali ke Xianzhou bersama Yunli dan Jiaoqiu, dan March 7th mendapat Path kedua.", "Back to the Xianzhou with Yunli and Jiaoqiu, and March 7th gains a second Path."], {
      kode: ["ZA2FMHCD6553", "QSKF4GUV6ML7", "NS3ELGCC64LF"], baru: ["Yunli", "Jiaoqiu"], kembali: ["Huohuo", "Sparkle"], area: ["Shackling Prison", "The Shackling Prison"],
      id: ["Path baru: March 7th (Hunt: Imaginary)", "Event: Catatan Latihan Pedang Bunga Pertama"],
      en: ["New Path: March 7th (The Hunt: Imaginary)", "Event: Saga of Primaveral Blade"],
    }),
  versi("2.3", "2024-06-19", 124161, ["Selamat Tinggal, Penacony", "Farewell, Penacony"],
    ["Firefly dan Jade datang, bersama dua mode permanen baru.", "Firefly and Jade arrive, along with two new permanent modes."], {
      kode: ["3AJUD36P766B", "DA3VV367PP7X", "QB3DC36PP673"], baru: ["Firefly", "Jade"], kembali: ["Ruan Mei", "Argenti"], area: ["Radiant Feldspar", "The Radiant Feldspar"],
      id: ["Mode permanen: Divergent Universe: Komedi Duniawi", "Mode permanen: Apocalyptic Shadow, dengan Xueyi gratis dari Tingkat Kesulitan 2"],
      en: ["Permanent mode: Divergent Universe: The Human Comedy", "Permanent mode: Apocalyptic Shadow, with Xueyi free from Difficulty 2"],
    }),
  versi("2.2", "2024-05-08", 123642, ["Jatuh Air Mata, Kala Sadar Menyapa", "Then Wake to Weep"],
    ["Robin dan Boothill, dengan panggung besar Penacony.", "Robin and Boothill, with Penacony's grand stage."], {
      kode: ["VSKTGNPMNBRB", "BT3BG67LPS9X", "RSKSYP646TR3"], baru: ["Robin", "Boothill"], kembali: ["Topaz & Numby", "Fu Xuan"], area: ["Dreamflux Reef, SoulGlad™ Scorchsand Audition Venue, dan Penacony Grand Theater", "Dreamflux Reef, SoulGlad™ Scorchsand Audition Venue and Penacony Grand Theater"],
      id: ["Misi Trailblaze: Orang Bodoh Selalu Menekan Bel Dua Kali", "Event: Clockie: Kenangan Mimpi Indah dan Legenda Manusia Pentung"],
      en: ["Trailblaze Mission: The Fool Always Rings Twice", "Events: Clockie: Dreamjoy Memoir and The Legend of Galactic Baseballer"],
    }),
  versi("2.1", "2024-03-27", 123034, ["Berlari Menuju Jurang Kegelapan", "Into the Yawning Chasm"],
    ["Acheron, Aventurine, dan versi ulang tahun pertama.", "Acheron, Aventurine and the first anniversary version."], {
      kode: ["3SRN6L3AADLK", "YTRN743TSUL7", "2S8N6M3ATV6T"], baru: ["Acheron", "Aventurine", "Gallagher"], kembali: ["Luocha", "Jingliu"], area: ["Dewlight Pavilion dan Clock Studios Theme Park", "Dewlight Pavilion and Clock Studios Theme Park"],
      id: ["Misi Trailblaze: Iblis Berbalut Beludru", "Event: Anekdot dalam Gelas dan Perjalanan Antarbintang"],
      en: ["Trailblaze Mission: The Devil in Velvet", "Events: Vignettes in a Cup and Cosmodyssey"],
    }),
  versi("2.0", "2024-02-06", 122325, ["Jikalau Bermimpi di Tengah Malam", "If One Dreams At Midnight"],
    ["Astral Express tiba di Penacony, planet pesta di dunia mimpi.", "The Astral Express reaches Penacony, the planet of festivities in the dreamscape."], {
      kode: ["LTQA2Q5249KF", "EA8BKR4JL93T", "TT9S28LK4QHP"], baru: ["Black Swan", "Sparkle", "Misha"], kembali: ["Dan Heng • Imbibitor Lunae", "Jing Yuan"], area: ["\"Reverie\" Hotel, Golden Hour, Dream's Edge, dan A Child's Dream", "The Reverie, Golden Hour, Dream's Edge and A Child's Dream"],
      id: ["Misi Trailblaze: Perjalanan Panjang Siang Menuju Malam", "Misi Bersama: Tarian Topeng Duet"],
      en: ["Trailblaze Mission: Long Day's Journey Into Night", "Companion Mission: Masquerade Duet"],
    }),
  versi("1.6", "2023-12-27", 114194, ["Mahkota Kefanaan dan Keilahian", "Crown of the Mundane and Divine"],
    ["Ruan Mei, Dr. Ratio gratis, dan mode permanen Pure Fiction.", "Ruan Mei, a free Dr. Ratio and the permanent mode Pure Fiction."], {
      kode: ["VA8APU34C8C3", "QTRTNC3LU9UX", "7S9SPCJ5CRUT"], baru: ["Ruan Mei", "Dr. Ratio", "Xueyi"], kembali: ["Blade", "Kafka"], area: ["Seclusion Zone", "Seclusion Zone"],
      id: ["Gratis: Dr. Ratio dari event Proposal dari Dr. Ratio (sudah berakhir)", "Mode permanen: Pure Fiction, dengan Lynx gratis"],
      en: ["Free: Dr. Ratio from the Proposal from Dr. Ratio event (now over)", "Permanent mode: Pure Fiction, with Lynx free"],
    }),
  versi("1.5", "2023-11-15", 113648, ["Cerita di Malam Berkabut", "The Crepuscule Zone"],
    ["Huohuo dan perburuan hantu di Fyxestroll Garden.", "Huohuo and a ghost hunt in Fyxestroll Garden."], {
      kode: ["JB9BE7K5RQY3", "HT8BX7JL89Z7", "6B9BFPK58Q3T"], baru: ["Huohuo", "Argenti", "Hanya"], kembali: ["Silver Wolf"], area: ["Fyxestroll Garden", "Fyxestroll Garden"],
      id: ["Event utama: Cerita Mistis Foxian", "Event: Pertandingan Bela Diri Boulder Town"],
      en: ["Main event: A Foxian Tale of the Haunted", "Event: Boulder Town Martial Exhibition"],
    }),
  versi("1.4", "2023-10-11", 113276, ["Terbangun dari Mimpi Musim Dingin", "Jolted Awake From a Winter Dream"],
    ["Jingliu dan Topaz & Numby, dengan cerita baru di Jarilo-VI.", "Jingliu and Topaz & Numby, with a new story on Jarilo-VI."], {
      kode: ["TAP8H27JBRGP", "JSPRZ272S9JB", "MT79YKNKARJX"], baru: ["Jingliu", "Topaz & Numby", "Guinaifen"], kembali: ["Seele"], area: ["Pillars of Creation dan Old Weapon Testing Ground", "Pillars of Creation and Old Weapon Testing Ground"],
      id: ["Misi Trailblaze Lanjutan: Pasar Masa Depan", "Event utama: Perang Aetherium"],
      en: ["Trailblaze Continuance: Future Market", "Main event: Aetherium Wars"],
    }),
  versi("1.3", "2023-08-30", 112854, ["Cermin Kekacauan Dunia", "Celestial Eyes Above Mortal Ruins"],
    ["Dan Heng • Imbibitor Lunae, Fu Xuan, dan akhir cerita pertama di Xianzhou.", "Dan Heng • Imbibitor Lunae, Fu Xuan and the end of the first Xianzhou story."], {
      kode: ["LANPVGET8HFT", "ASN6CHXBRHW3", "BA7NCHFA9HWX"], baru: ["Dan Heng • Imbibitor Lunae", "Fu Xuan", "Lynx"], area: ["Aurum Alley", "Aurum Alley"],
      id: ["Event: Hiruk Pikuk Aurum Alley"],
      en: ["Event: Aurum Alley's Hustle and Bustle"],
    }),
  versi("1.2", "2023-07-19", 112340, ["Bahkan Keabadian Pun Berakhir", "Even Immortality Ends"],
    ["Blade dan Kafka, dua Stellaron Hunter, bisa didapat.", "Blade and Kafka, two of the Stellaron Hunters, become available."], {
      kode: ["5TPBPGAGBDAK", "MSPT7HAZTCTX", "7B6B7GBZTVTB"], baru: ["Blade", "Kafka", "Luka"], area: ["Alchemy Commission dan Scalegorge Waterscape", "Alchemy Commission and Scalegorge Waterscape"],
      id: ["Event: Dongeng Luar Biasa dan Pencarian Harta Karun Bawah Tanah"],
      en: ["Events: Tales of the Fantastic and Underground Treasure Hunt"],
    }),
  versi("1.1", "2023-06-07", 111793, ["Penjelajahan Galaksi", "Galactic Roaming"],
    ["Update besar pertama, dengan Silver Wolf dan Luocha.", "The first major update, with Silver Wolf and Luocha."], {
      kode: ["CS75WMP976AK", "ZTPTNMTX8LUF", "8A6T6LBFQ4D3", "DB7A64BW8LC7"], baru: ["Silver Wolf", "Luocha", "Yukong"],
      id: ["Event: Permainan Berburu Bintang dan Kumpulan Benda Langka Museum Kota Beku"],
      en: ["Events: Starhunt Game and Everwinter City Museum Ledger of Curiosities"],
    }),
];

export default {
  halaman: {
    topik: t("Aturan Pity, Jadwal 4.8 & Endgame", "Pity Rules, 4.8 Schedule & Endgame"),
    update: t(
      "Isi tiap versi Honkai: Star Rail sejak 1.1: karakter baru, Warp yang kembali, area baru, dan kode siarannya.",
      "What came with every Honkai: Star Rail version since 1.1: new characters, returning Warps, new areas and stream codes.",
    ),
    panduan: t(
      "Jadwal event dan Warp versi 4.8, aturan pity, Undangan Bintang, tema endgame, dan kapan kode baru biasanya keluar.",
      "Version 4.8 event and Warp schedules, pity rules, Celestial Invitation, endgame themes, and when new codes appear.",
    ),
  },
  diperbarui: "2026-12-23T07:50:00Z",
  gambarAtas: { src: "/assets/catatan/hsr-atas.webp", besar: "/assets/catatan/hsr-atas-1200.webp", lebar: 768, tinggi: 432 },
  gambarMilik: "HoYoverse",
  ringkas: t(
    "Honkai: Star Rail adalah RPG turn-based dari HoYoverse, dibuka 26 April 2023, dan Versi 4.8 rilis 23 Desember 2026. Tiap siaran pratinjau versi baru membagikan tiga kode dengan total 300 Stellar Jade, tapi cuma berlaku sekitar sehari.",
    "Honkai: Star Rail is a turn-based RPG by HoYoverse that launched on 26 April 2023, with Version 4.8 out on 23 December 2026. Each preview stream for a new version gives three codes worth 300 Stellar Jade in total, but they only last about a day.",
  ),
  mendatang: [
    {
      sampai: "2026-12-27T20:00:00Z",
      id: ["Apocalyptic Shadow: Tamu Surgawi Militan mulai 28 Desember", "Dibuka pukul 03.00 WIB di server Asia. Basic Attack DMG yang diterima musuh naik 25%, dan Elation DMG naik 15%."],
      en: ["Apocalyptic Shadow: Militant Celestial starts on 28 December", "It opens at 04:00 server time. Enemies take 25% more Basic ATK DMG and 15% more Elation DMG."],
    },
    {
      sampai: "2027-01-13T03:59:00Z",
      id: ["Warp Robin • Summeretto sampai 13 Januari", "Harmoni Musim Panas selesai pukul 10.59 WIB di server Asia, termasuk Light Cone Rise and Sing."],
      en: ["The Robin • Summeretto Warp ends on 13 January", "Summer Chorus closes at 11:59 server time, along with the Light Cone Rise and Sing."],
    },
    {
      sampai: "2027-01-20T12:30:00Z",
      id: ["Persiapan Tempur mulai 20 Januari", "Dibuka pukul 19.30 WIB: Relic dan bahan Versi 5.0 lebih awal, plus ekstra Trailblaze Power ×120 tiap hari."],
      en: ["Ready to Move Out starts on 20 January", "It opens at 20:30 (UTC+8): early Version 5.0 Relics and materials, plus an extra Trailblaze Power ×120 every day."],
    },
    {
      sampai: "2027-01-31T19:59:00Z",
      id: ["Warp Ellen dan Astra Yao sampai 1 Februari", "Jangan Usik Laut Dalam dan Gemilang Masa Muda selesai pukul 02.59 WIB, menjelang akhir Versi 4.8."],
      en: ["The Ellen and Astra Yao Warps end on 1 February", "Let Sleeping Sharks Lie and The Greatest Glow close at 03:59, just before Version 4.8 ends."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Tukarkan di hsr.hoyoverse.com/gift, atau di dalam game lewat menu ponsel, tombol titik tiga di profil, lalu Redemption Code (tidak ada di iOS). Fitur Mail harus sudah terbuka. Kalau ditolak, biasanya kodenya sudah habis, karena kode siaran cuma berlaku sekitar sehari.",
    "Redeem at hsr.hoyoverse.com/gift, or in the game through the phone menu, the three dots on your profile, then Redemption Code (not available on iOS). You need the Mail feature unlocked. If a code is rejected it has usually expired, because stream codes only last about a day.",
  ),
  // Halaman /karakter/ (lib/halaman-game.mjs).
  karakter: {
    topik: t("Riwayat Banner & Bahan", "Banner History & Materials"),
    ket: t(
      "Semua karakter Honkai: Star Rail: cara mendapatkannya, kapan terakhir dapat Event Warp, dan bahan upgrade-nya.",
      "Every Honkai: Star Rail character: how to get them, when they last had an Event Warp, and their upgrade materials.",
    ),
    tabel: [
      {
        judul: t("Semua karakter dan cara mendapatkannya", "Every character and how to get them"),
        ket: t(
          "Karakter limited di atas, dari yang terbaru, lalu 5★ standar, 4★, dan Trailblazer. Karakter limited ada di Event Warp-nya sendiri. Yang bertanda Undangan Bintang juga bisa kamu pasang sebagai karakter cadangan saat 50:50 meleset, dan yang bertanda Pertemuan Bintang-Bintang bisa ditukar di toko itu.",
          "Limited characters come first, newest at the top, then standard 5★, 4★ and Trailblazer. Limited characters are on their own Event Warp. Those marked Celestial Invitation can also be set as the fallback when you lose the 50:50, and those marked Stellar Convergence can be bought in that store.",
        ),
        kolom: { id: ["Karakter", "Rarity", "Path", "Combat Type", "Dari"], en: ["Character", "Rarity", "Path", "Combat Type", "From"] },
        data: { id: karakter("id"), en: karakter("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Riwayat Event Warp karakter limited", "Event Warp history of limited characters"),
        ket: t(
          "Yang terakhir dapat Warp di atas. Tanggalnya jam server, dari wiki komunitas, dan karakter barunya dicocokkan dengan pengumuman resmi. Aventurine • Waveflair pada 13 Januari juga dari wiki dan belum ada di pengumuman resminya. Saber, Archer, Rin Tohsaka, dan Gilgamesh tidak dihitung, karena Warp Fate[UBW] tidak punya tanggal berakhir.",
          "The most recent Warps come first. Dates are server time from the community wiki, with new characters checked against the official notices. Aventurine • Waveflair on 13 January also comes from the wiki and is not in an official notice yet. Saber, Archer, Rin Tohsaka and Gilgamesh are left out, because the Fate[UBW] Warps have no end date.",
        ),
        kolom: { id: ["Karakter", "Event Warp sendiri", "Warp terakhir", "Pertama", "Kali", "Light Cone khas"], en: ["Character", "Own Event Warp", "Last Warp", "First", "Times", "Signature Light Cone"] },
        data: { id: banner("id"), en: banner("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Bahan upgrade tiap karakter", "Upgrade materials for each character"),
        ket: t(
          "Nama di luar kurung adalah tempatnya, dan di dalam kurung bahannya. Bahan musuh dan Calyx punya tiga tingkat; yang ditulis tingkat tertingginya. Echo of War bisa diambil hadiahnya tiga kali seminggu. Semua karakter juga butuh Tracks of Destiny. Datanya dari wiki komunitas. Trailblazer dan March 7th tidak ditulis karena bahannya beda di tiap Path.",
          "The name outside the brackets is the place, and the one inside is the material. Enemy and Calyx materials come in three tiers; the table lists the top one. Echo of War rewards can be claimed three times a week. Every character also needs Tracks of Destiny. Data from the community wiki. Trailblazer and March 7th are left out because their materials differ by Path.",
        ),
        kolom: { id: ["Karakter", "Stagnant Shadow", "Bahan musuh", "Calyx (Crimson)", "Echo of War"], en: ["Character", "Stagnant Shadow", "Enemy drops", "Calyx (Crimson)", "Echo of War"] },
        data: { id: bahan("id"), en: bahan("en") }, ikon: { url: potret, kolom: [0] },
      },
    ],
    sumber: {
      url: "https://discord.gg/honkaistarrail",
      id: ["Karakter dan Light Cone dari pengumuman di situs resminya, sedangkan tanggal rerun dan bahan dari wiki komunitas. Kabar terbaru ada di", "Discord resmi Honkai: Star Rail"],
      en: ["Characters and Light Cones come from the notices on the official website, and rerun dates and materials from the community wiki. The latest news is on the", "official Honkai: Star Rail Discord"],
    },
  },
  angka: [
    {
      judul: t("Jadwal event Versi 4.8", "Version 4.8 event schedule"),
      ket: t("Dari pengumuman resmi. Jam di bawah ini untuk server Asia, dalam WIB. Nama eventnya sama seperti di game.", "From the official notice. Times are server time unless marked UTC+8."),
      baris: [
        { nama: t("Melodi yang Bertautan", "Intersecting Melodies"), id: "Sampai Versi 5.0 berakhir. Login untuk mengambil Astra Yao (Harmony: Quantum) ×1 dan bahan ke Lv. 60. Level Trailblaze minimal 3.", en: "Until Version 5.0 ends. Log in to claim Astra Yao (Harmony: Quantum) ×1 and materials to Lv. 60. Needs Trailblaze Level 3." },
        { nama: t("Karunia Pengembaraan", "Gift of Odyssey"), id: "Sampai 31 Januari, 02.59. Check-in tujuh hari: Star Rail Special Pass ×10 dan piaraan Eous.", en: "Until 31 January, 03:59. Seven days of check-in: Star Rail Special Pass ×10 and the pet Eous." },
        { nama: t("Simfoni Utopia \"En-nah\"!", "\"En-nah\" Arcadia Symphony!"), id: "Sampai 1 Februari, 02.59. Event utama kolaborasi, terbuka seiring Misi Trailblaze Lanjutan Mimpi di Planarcadia. Sesudah itu menetap di Pojok Nostalgia.", en: "Until 1 February, 03:59 (UTC+8). The main collaboration event, unlocked by the Trailblaze Continuance Planarcadia Reverie. It then stays in Conventional Memoir." },
        { nama: t("Penahanan, Dimulai dari Dadu", "Containment Starts With a Roll"), id: "13 Januari, 11.00 sampai 1 Februari, 02.59. Level Trailblaze minimal 21.", en: "13 January, 12:00 to 1 February, 03:59 (UTC+8). Needs Trailblaze Level 21." },
        { nama: t("Persiapan Tempur", "Ready to Move Out"), id: "20 Januari, 19.30 sampai 1 Februari, 02.59. Relic dan bahan Versi 5.0 lebih awal, plus ekstra Trailblaze Power ×120 tiap hari. Level Trailblaze minimal 21.", en: "20 January, 20:30 to 1 February, 03:59 (UTC+8). Early Version 5.0 Relics and materials, plus an extra Trailblaze Power ×120 daily. Needs Trailblaze Level 21." },
        { nama: t("Kehormatan Tanpa Nama", "Nameless Honor"), id: "Sampai 1 Februari, 02.59. Battle pass versi ini.", en: "Until 1 February, 03:59. This version's battle pass." },
      ],
    },
    {
      judul: t("Event Warp Versi 4.8", "Version 4.8 Event Warps"),
      ket: t("Dari pengumuman Warp di dalam game. Jam server Asia, dalam WIB.", "From the in-game Warp notice. Times are server time."),
      baris: [
        { nama: "Ellen (Destruction: Ice)", id: "Jangan Usik Laut Dalam, sampai 1 Februari, 02.59. Light Cone-nya No Shifts on Rainy Days.", en: "Let Sleeping Sharks Lie, until 1 February, 03:59. Light Cone: No Shifts on Rainy Days." },
        { nama: "Astra Yao (Harmony: Quantum)", id: "Gemilang Masa Muda, sampai 1 Februari, 02.59. Light Cone-nya Shine Bright Like Her. Satu Astra Yao sudah gratis dari Melodi yang Bertautan.", en: "The Greatest Glow, until 1 February, 03:59. Light Cone: Shine Bright Like Her. You already get one Astra Yao free from Intersecting Melodies." },
        { nama: "Robin • Summeretto (Remembrance: Wind)", id: "Harmoni Musim Panas, sampai 13 Januari, 10.59. Light Cone-nya Rise and Sing.", en: "Summer Chorus, until 13 January, 11:59. Light Cone: Rise and Sing." },
        { nama: t("Karakter 4★ dengan peluang lebih besar", "Boosted 4★ characters"), id: "Natasha, Pela, dan Hanya.", en: "Natasha, Pela and Hanya." },
        { nama: t("Warp Fate[UBW]", "Fate[UBW] Warps"), id: "Saber, Archer, Rin Tohsaka, dan Gilgamesh, tanpa tanggal berakhir. Hitungan jaminannya terpisah dari Event Warp biasa.", en: "Saber, Archer, Rin Tohsaka and Gilgamesh, with no end date. Their guarantee count is separate from regular Event Warps." },
      ],
    },
    {
      judul: t("Aturan Warp dan pity", "Warp and pity rules"),
      ket: t("Dari aturan Warp di dalam game, lewat wiki komunitas.", "From the in-game Warp rules, via the community wiki."),
      baris: [
        { nama: t("Event Warp Karakter", "Character Event Warp"), id: "5★ paling lambat di Warp ke-90. Peluang dasarnya 0,6%, atau rata-rata 1,6% kalau jaminannya dihitung. 50% dapat karakter Warp-nya; kalau meleset, 5★ berikutnya pasti karakter itu.", en: "A 5★ by the 90th Warp at the latest. The base rate is 0.6%, or 1.6% on average with the guarantee. 50% for the featured character; if you miss, the next 5★ is guaranteed to be them." },
        { nama: t("Event Warp Light Cone", "Light Cone Event Warp"), id: "5★ paling lambat di Warp ke-80. Peluang dasarnya 0,8%, atau rata-rata 1,87%. 75% dapat Light Cone Warp-nya; kalau meleset, 5★ berikutnya pasti.", en: "A 5★ by the 80th Warp at the latest. The base rate is 0.8%, or 1.87% on average. 75% for the featured Light Cone; if you miss, the next 5★ is guaranteed." },
        { nama: t("Jaminan 4★", "4★ guarantee"), id: "Minimal satu tiap 10 Warp, di semua jenis Warp.", en: "At least one every 10 Warps, on every type of Warp." },
        { nama: t("Hitungan terbawa", "The count carries over"), id: "Semua Event Warp Karakter berbagi satu hitungan, dan terbawa ke versi berikutnya. Event Warp Light Cone punya hitungannya sendiri.", en: "All Character Event Warps share one count, which carries over to later versions. Light Cone Event Warps have their own count." },
        { nama: t("Warp Bintang-Bintang", "Stellar Warp"), id: "Warp standar tanpa batas waktu, 5★ paling lambat di Warp ke-90. Sesudah 300 Warp, kamu memilih satu karakter 5★ standar, sekali saja.", en: "The permanent standard Warp, with a 5★ by the 90th Warp. After 300 Warps you choose one standard 5★ character, once only." },
        { nama: t("Warp Keberangkatan", "Departure Warp"), id: "Warp pemula, maksimal 50 kali. Tiap 10 Warp cuma butuh Star Rail Pass ×8, dan satu karakter 5★ dijamin.", en: "The beginner Warp, up to 50 times. Every 10 Warps cost only Star Rail Pass ×8, and one 5★ character is guaranteed." },
      ],
    },
    {
      judul: t("Undangan Bintang", "Celestial Invitation"),
      ket: t("Kamu memilih sendiri tujuh karakter 5★ yang bisa keluar saat 50:50 meleset. Dari pengumuman Warp di dalam game.", "You choose the seven 5★ characters that can appear when you lose the 50:50. From the in-game Warp notice."),
      baris: [
        { nama: t("Pilihan limited", "Limited choices"), id: "Yunli, Argenti, Silver Wolf, Fu Xuan, Blade, dan Seele.", en: "Yunli, Argenti, Silver Wolf, Fu Xuan, Blade and Seele." },
        { nama: t("Pilihan standar", "Standard choices"), id: "Himeko, Welt, Bronya, Gepard, Clara, Yanqing, dan Bailu.", en: "Himeko, Welt, Bronya, Gepard, Clara, Yanqing and Bailu." },
        { nama: t("Peluangnya", "The odds"), id: "50% tetap untuk karakter Warp-nya. Sisanya dibagi rata ke tujuh pilihanmu.", en: "50% still goes to the featured character. The rest is split evenly between your seven choices." },
      ],
    },
    {
      judul: t("Toko Pertemuan Bintang-Bintang", "Stellar Convergence store"),
      ket: t("Ada di menu Toko. Barang tokonya dari wiki komunitas dan pengumuman tiap versi.", "Found in the Store menu. Stock from the community wiki and each version's notice."),
      baris: [
        { nama: t("Karakter limited", "Limited characters"), id: "Jiaoqiu, Robin, Huohuo, Topaz & Numby, Ruan Mei, dan Luocha, masing-masing Golden Companion Spirit ×1.", en: "Jiaoqiu, Robin, Huohuo, Topaz & Numby, Ruan Mei and Luocha, each for Golden Companion Spirit ×1." },
        { nama: t("Karakter standar", "Standard characters"), id: "Himeko, Clara, Bronya, Welt, Gepard, Yanqing, dan Bailu, dengan harga yang sama. Karakter yang sudah Eidolon Lv. 6 tidak bisa ditukar lagi.", en: "Himeko, Clara, Bronya, Welt, Gepard, Yanqing and Bailu, at the same price. Characters already at Eidolon Lv. 6 cannot be exchanged." },
        { nama: "Silver Companion Spirit", id: "Dua buah bisa ditukar jadi satu Golden Companion Spirit.", en: "Two of them can be exchanged for one Golden Companion Spirit." },
        { nama: "Light Cone Memory Shard", id: "Empat buah untuk satu Light Cone 5★ di toko itu, misalnya Those Many Springs, Flowing Nightglow, atau Night of Fright.", en: "Four of them buy one 5★ Light Cone in the store, such as Those Many Springs, Flowing Nightglow or Night of Fright." },
      ],
    },
    {
      judul: t("Tema endgame Versi 4.8", "Version 4.8 endgame themes"),
      ket: t("Dari pengumuman resmi. Jam server Asia, dalam WIB.", "From the official notice. Times are server time."),
      baris: [
        { nama: t("Apocalyptic Shadow: Tamu Surgawi Militan", "Apocalyptic Shadow: Militant Celestial"), id: "28 Desember, 03.00 sampai 8 Februari, 02.59. Basic Attack DMG yang diterima semua musuh naik 25%, dan Elation DMG naik 15%.", en: "28 December, 04:00 to 8 February, 03:59. Basic ATK DMG taken by all enemies increases by 25% and Elation DMG by 15%." },
        { nama: t("Pure Fiction: Melukis Alam Fana", "Pure Fiction: Painted Mortal Realm"), id: "11 Januari, 03.00 sampai 22 Februari, 02.59. Tiap musuh yang kena Basic Attack atau Ultimate menambah 3 poin Nilai Ketangguhan.", en: "11 January, 04:00 to 22 February, 03:59. Every enemy hit by a Basic ATK or Ultimate adds 3 Grit Value." },
        { nama: t("Memory of Chaos: Teratai Reinkarnasi", "Memory of Chaos: Lotus of Afterlife"), id: "25 Januari, 03.00 sampai 8 Maret, 02.59. Weakness Break menambah Hit Memory Turbulence, maksimal 15.", en: "25 January, 04:00 to 8 March, 03:59. Breaking Weakness adds Memory Turbulence hits, up to 15." },
        { nama: t("Arbitrase Anomali: Gelak Tawa dan Ratapan Nestapa", "Anomaly Arbitration: Glee and Gloom"), id: "Mulai Versi 4.8. Mode tersulit, dengan tiga tim berbeda tanpa berbagi Light Cone atau Relic, lalu satu bos. Menurut wiki komunitas, terbuka sesudah bintang penuh di Memory of Chaos Stage 12, Pure Fiction Stage 4, dan Apocalyptic Shadow Tingkat Kesulitan 4.", en: "From Version 4.8. The hardest mode, with three different teams that cannot share Light Cones or Relics, then one boss. According to the community wiki, it opens after full stars in Memory of Chaos Stage 12, Pure Fiction Stage 4 and Apocalyptic Shadow Difficulty 4." },
        { nama: t("Korosi Voracity", "Voracity Corrosion"), id: "Masih ada di sebagian stage. Selama melawan musuhnya, kamu mendapat buff Aha's Big Help Lv. 3.", en: "Still affects some stages. While fighting corroded enemies you get the Lv. 3 Aha's Big Help buff." },
      ],
    },
    {
      judul: t("Trailblaze Power: isi ulang dan pemakaian", "Trailblaze Power: refills and costs"),
      ket: t("Dari wiki komunitas.", "From the community wiki."),
      baris: [
        { nama: "Trailblaze Power", id: "Terisi 1 tiap 6 menit, atau 240 sehari. Batasnya 300, jadi penuh dalam 30 jam.", en: "Refills by 1 every 6 minutes, or 240 a day. The limit is 300, so it fills in 30 hours." },
        { nama: t("Trailblaze Power Cadangan", "Reserved Trailblaze Power"), id: "Sesudah penuh, sisanya masuk ke sini: 1 tiap 18 menit, sampai 2.400.", en: "Once you are full, the overflow goes here: 1 every 18 minutes, up to 2,400." },
        { nama: "Calyx", id: "10 per kali.", en: "10 per run." },
        { nama: "Stagnant Shadow, Echo of War", id: "30 per kali. Hadiah Echo of War tiga kali seminggu.", en: "30 per run. Echo of War rewards three times a week." },
        { nama: "Cavern of Corrosion, Simulated Universe", id: "40 per kali.", en: "40 per run." },
      ],
    },
    {
      judul: t("Kapan kode baru keluar", "When new codes appear"),
      ket: t("Dari tanggal kode siaran sejak Versi 1.1.", "From the dates of stream codes since Version 1.1."),
      baris: [
        { nama: t("Siaran pratinjau", "Preview stream"), id: "Biasanya 10 sampai 12 hari sebelum versi baru, dengan tiga kode sekaligus. Tiap kode berisi Stellar Jade ×100 dan sedikit bahan upgrade.", en: "Usually 10 to 12 days before a new version, with three codes at once. Each gives Stellar Jade ×100 and a few upgrade items." },
        { nama: t("Masa berlaku", "How long they last"), id: "Sekitar sehari. Kode Versi 4.8 keluar 11 Desember, jadi sekarang sudah habis.", en: "About a day. The Version 4.8 codes came out on 11 December, so they have already expired." },
        { nama: t("Kode tanpa tanggal berakhir", "Codes without an end date"), id: "STARRAILGIFT, IFYOUAREREADINGTHIS, FAREWELL, CREATIONNYMPH, dan OMEGA, masing-masing Stellar Jade ×50 atau ×60. Tiap akun cuma bisa memakainya sekali.", en: "STARRAILGIFT, IFYOUAREREADINGTHIS, FAREWELL, CREATIONNYMPH and OMEGA, worth Stellar Jade ×50 or ×60 each. Every account can use them once." },
        { nama: t("Berikutnya", "Next"), id: "Kemungkinan sekitar 20 Januari 2027, menjelang Versi 5.0. Ini perkiraan kami dari jadwal sebelumnya, bukan pengumuman resmi.", en: "Probably around 20 January 2027, ahead of Version 5.0. This is our estimate from past schedules, not an official date." },
      ],
    },
    {
      judul: t("Hadiah gratis di Versi 4.8", "Free rewards in Version 4.8"),
      ket: t("Yang sudah diumumkan, di luar cerita, eksplorasi, dan tantangan.", "Announced so far, not counting the story, exploration and challenges."),
      baris: [
        { nama: "Astra Yao ×1", id: "Dari Melodi yang Bertautan, dengan bahan ke Lv. 60.", en: "From Intersecting Melodies, with materials to Lv. 60." },
        { nama: "Star Rail Special Pass ×10", id: "Dari tujuh hari check-in Karunia Pengembaraan.", en: "From seven days of Gift of Odyssey check-ins." },
        { nama: "Stellar Jade ×600", id: "Dua kompensasi ×300 untuk akun Level Trailblaze 4 ke atas sebelum maintenance 23 Desember. Kompensasi bug harus diambil sebelum 22 Januari, 22.59 WIB. Satu Warp butuh Stellar Jade ×160.", en: "Two ×300 compensation mails for accounts at Trailblaze Level 4 or above before the 23 December maintenance. Claim the bug compensation before 22 January, 23:59 (UTC+8). One Warp costs Stellar Jade ×160." },
      ],
    },
  ],
  lain: [
    {
      id: ["Jam server", "Warp dan sebagian event mengikuti jam server masing-masing. Server Asia memakai UTC+8, satu jam di depan WIB. Di server Europe dan America selesainya lebih lambat."],
      en: ["Server time", "Warps and some events follow each server's own clock, so Europe and America finish later than Asia. Times marked UTC+8 are the same moment everywhere."],
    },
    {
      id: ["Cek iPhone kamu dulu", "Mulai Versi 4.8, iPhone dan iPad butuh iOS 15.0 ke atas."],
      en: ["Check your iPhone first", "From Version 4.8, iPhone and iPad need iOS 15.0 or later."],
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/honkaistarrail",
    id: ["Isi tiap versi dari pengumuman di situs resminya, dan Warp yang kembali dari wiki komunitas. Kabar terbaru ada di", "Discord resmi Honkai: Star Rail"],
    en: ["Each version comes from the notices on the official website, and returning Warps from the community wiki. The latest news is on the", "official Honkai: Star Rail Discord"],
  },
  update: UPDATE,
  terjadwal: [],
  gambar: [],
};
