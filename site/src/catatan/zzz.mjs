// Catatan KodeGG untuk Zenless Zone Zero. Bahan: pengumuman resmi versi 1.1–3.4 dalam bahasa Inggris dan Indonesia
// (zenless.hoyoverse.com/en-us/news/<id> dan /id-id/news/<id>; daftarnya JSON publik di sg-public-api-static.hoyoverse.com/content_v2_user/app/
// 3e9196a4b9274bd7/getContentList, iChanId 288 = semua berita, 296 = pengumuman), pengumuman FM Waktu Terbatas di dalam game, laporan siaran 3.4
// (news 167399 dan 167400), dan wiki Fandom gamenya untuk tanggal rerun, bahan, aturan jaminan, dan Battery. Dibaca 23 Des 2026.
// Jadwal siaran 3.5: #twitter-feed Discord resminya, 25 Des 2026 (30 Des, 19.30 UTC+8).
// Data agen: zzz-karakter.mjs. Nama cerita, area, event, dan mode memakai nama resmi di tiap bahasa, bukan terjemahan sendiri.
// Tak ada yang diuji di dalam game. Jadwal resminya "server time" atau UTC+8; versi Indonesia memakai jam server Asia (UTC+8) dalam WIB.
//
// Tiap versi baru (sekitar 6 minggu): entri update, baris K/BANNER/BAHAN, jadwal, dan art dari pengumuman versinya.
import { BANNER, bahan, banner, karakter, potret } from "./zzz-karakter.mjs";

const t = (id, en) => ({ id, en });
/** Pengumuman yang sama ada dalam dua bahasa. */
const berita = (no) => ({ id: `https://zenless.hoyoverse.com/id-id/news/${no}`, en: `https://zenless.hoyoverse.com/en-us/news/${no}` });
const DATA = Object.fromEntries(karakter("en").map((k) => [k[0], k]));
const sebut = (l) => (n) => `${n} (${DATA[n][2]} - ${DATA[n][3]}), ${l === "id" ? "dengan W-Engine" : "with the W-Engine"} ${DATA[n][4]}`;
const daftar = (a, l) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")}${a.length > 2 && l === "id" ? "," : ""} ${l === "id" ? "dan" : "and"} ${a.at(-1)}`);

/** Satu versi: nomor, tanggal (server dibuka 03.00 UTC), nomor berita, judul dan ringkasan, kode siaran, agen baru dan yang kembali, Bangboo, sisanya baris biasa. */
const versi = (v, tgl, no, judul, ket, { kode = [], baru = [], kembali = [], bangboo = [], area, id = [], en = [], jam = "03:00" }) => {
  const isi = (l, lain, i) => [
    ...baru.map((n) => `${l === "id" ? `Agen Tier-${DATA[n][1]} baru` : `New ${DATA[n][1]}-Rank Agent`}: ${sebut(l)(n)}`),
    ...(kembali.length ? [`${l === "id" ? "Kembali di Pencarian Sinyal" : "Returning in Signal Searches"}: ${daftar(kembali, l)}`] : []),
    ...(bangboo.length ? [`${l === "id" ? "Bangboo baru" : "New Bangboo"}: ${daftar(bangboo.map(([n, r]) => `${n} (${l === "id" ? `Tier-${r}` : `${r}-Rank`})`), l)}`] : []),
    ...(area ? [`${l === "id" ? "Area baru" : / and |, /.test(area[1]) ? "New areas" : "New area"}: ${area[i]}`] : []),
    ...lain,
  ];
  return {
    waktu: `${tgl}T${jam}:00Z`, besar: true, kode, url: berita(no),
    gambar: {
      src: `/assets/catatan/zzz/${v}.webp`, besar: `/assets/catatan/zzz/${v}-1200.webp`, lebar: 768, tinggi: 432,
      id: `Gambar resmi Zenless Zone Zero Versi ${v}, ${judul[0]}`, en: `Official art for Zenless Zone Zero Version ${v}, ${judul[1]}`,
    },
    id: [`Versi ${v}: ${judul[0]}`, ket[0]], en: [`Version ${v}: ${judul[1]}`, ket[1]],
    rincian: { id: isi("id", id, 0), en: isi("en", en, 1) },
  };
};

const UPDATE = [
  versi("3.4", "2026-12-02", 167559, ["Senjakala Hari Itu", "The Finality of the Day"],
    ["Sunbringer datang bersama kolaborasi Honkai: Star Rail. Robin bisa diambil gratis, dan Kafka menyusul pada 1 Januari.", "Sunbringer arrives with the Honkai: Star Rail collaboration. Robin is free to claim, and Kafka follows on 1 January."], {
      kode: ["SUNCHASER"], baru: ["Sunbringer", "Robin", "Kafka"], kembali: ["Alice"], bangboo: [["Sleepwalkerboo", "S"], ["Pom-Pom", "A"]], area: ["Roscaelifer, Ruang Rahasia di Puncak Menara", "Roscaelifer - Upper Sanctum"],
      id: ["Gratis: Robin ×1, bahan ke Lv. 40, dan Drive Disc dari event Pengunjung Spesial", "Cerita Utama: Season 3 Chapter 5", "Drive Disc baru di Patroli Area: Monument of the Star dan Bloodwing Nocturne", "Tantangan baru: Newborn Chain di Perburuan Keji dan Rewritten - Truvia di Ruang Tantangan Profesional", "Mode baru: Labirin Misterius: Juragan Lelang dan Adegan Pembuka: Kedatangan sang Kesatria", "Kompensasi: Polychrome ×300 untuk maintenance dan Polychrome ×300 untuk perbaikan bug"],
      en: ["Free: Robin ×1, materials to Lv. 40 and Drive Discs from the Special Visitor event", "Main Story: Season 3 Chapter 5", "New Drive Discs in Area Patrol: Monument of the Star and Bloodwing Nocturne", "New challenges: Newborn Chain in Notorious Hunt and Rewritten - Truvia in Expert Challenge", "New modes: Enigma of the Labyrinth: Auction Tycoon and Opening Act: Enter the Knight", "Compensation: Polychrome ×300 for the maintenance and Polychrome ×300 for bug fixes"],
    }),
  versi("3.3", "2026-10-21", 166963, ["Perjalanan Kembali ke Langit", "Journey to the Sky"],
    ["Phoenix dan Severian bergabung, dan game ini mendapat fitur Panduan Agen.", "Phoenix and Severian join, and the game gets an Agent Guides feature."], {
      kode: ["JRNY2SKY"], baru: ["Phoenix", "Severian"], kembali: ["Velina", "Norma"], area: ["Quietude Isle dan Menara Kontrol Wilayah Udara", "Quietude Isle and Airspace Control Tower"],
      id: ["Cerita Utama: Season 3 Chapter 4", "W-Engine Tier-A baru: Candlelit Scheme", "Gameplay baru: Mecha Bangboo", "Event utama: Teror di Rumah Misterius"],
      en: ["Main Story: Season 3 Chapter 4", "New A-Rank W-Engine: Candlelit Scheme", "New gameplay: Bangboo Mech", "Main event: Spooky Funhouse Tales"],
    }),
  versi("3.2", "2026-09-09", 166000, ["Kisah Rahasia Mereka", "Their Secret Histories"],
    ["Spesialisasi baru Armorer, dan pemain baru bisa memilih satu Agen Tier-S limited di Panduan Proxy Pemula.", "The new Armorer specialty, and new players can pick one limited S-Rank Agent in the Beginner Guide."], {
      kode: ["FLINTWORKS"], baru: ["Claret", "Roxy"], kembali: ["Nangong Yu", "Promeia"], area: ["Area Vyrium, Institut Penelitian Porcelloy, dan Stasiun Transit Shrouded Reef", "Vyrium District, Porcelloy Research Institute and Shrouded Reef Transfer Station"],
      id: ["Cerita Utama: Season 3 Chapter 3", "Agen pilihan di Panduan Proxy Pemula: Jane, Hugo, atau Soldier 0 - Anby", "Tantangan baru: Kusarikku di Perburuan Keji dan Conqueror di Ruang Tantangan Profesional", "Event: Pahlawan Pinball Klang, Klang! dan Operasi Dukungan Malaikat"],
      en: ["Main Story: Season 3 Chapter 3", "Selectable Agents in the Beginner Guide: Jane, Hugo or Soldier 0 - Anby", "New challenges: Kusarikku in Notorious Hunt and Conqueror in Expert Challenge", "Events: Clink, Clank, Pinball Knight! and Angels Support Operation"],
    }),
  versi("3.1", "2026-07-29", 165414, ["Sunyi Panjang Sebuah Pamit", "The Long Goodbye"],
    ["Versi ulang tahun kedua, dengan hadiah satu Agen Tier-S limited dan mode permanen Labirin Misterius.", "The second anniversary version, with a limited S-Rank Agent as a gift and the permanent mode Enigma of the Labyrinth."], {
      kode: ["ZZZY2ANNIV"], baru: ["Remielle", "Sigrid"], kembali: ["Aria", "Dialyn", "Ukinami Yuzuha", "Asaba Harumasa"], bangboo: [["Ariel", "S"]], area: ["Gear Street di Booastrum", "Gear Street in Booastrum"],
      id: ["Gratis saat itu: Agen Tier-S limited, W-Engine Tier-S, dan Polychrome dari Hadiah Anniversary Marcel", "Hadiah login: Encrypted Master Tape ×10 dari Hadiah dari sang Awan", "Cerita Utama: Season 3 Chapter 2", "Mode ekstrem baru di Operasi Serbuan Maut, terbuka sesudah 9 bintang", "Mode permanen baru: Labirin Misterius: Operasi Bagel"],
      en: ["Free at the time: a limited S-Rank Agent, an S-Rank W-Engine and Polychromes from Marcel Anniversary Gift", "Login gift: Encrypted Master Tape ×10 from Gift From the Clouds", "Main Story: Season 3 Chapter 2", "New Adversity Mode in Deadly Assault, unlocked with 9 Stars", "New permanent mode: Enigma of the Labyrinth: Operation Bagel"],
    }),
  versi("3.0", "2026-06-17", 164775, ["Pengakuan Seorang Parasomnia", "A Sleepwalker's Confession"],
    ["Season 3 dimulai di Roscaelifer, dengan atribut baru Wind dan Pyrois sebagai hadiah cerita.", "Season 3 begins in Roscaelifer, with the new Wind attribute and Pyrois as a story reward."], {
      kode: ["BEYONDTHECLOUDS"], baru: ["Velina", "Norma"], kembali: ["Ye Shunguang", "Sunna"], bangboo: [["Ultra Jake", "S"]], area: ["Booastrum di Roscaelifer", "Booastrum in Roscaelifer"],
      id: ["Agen Faksi Phaethon: Pyrois (Ether - Attack), dari misi Pengobatan Gejala", "Cerita Utama: Season 3 Chapter 1", "Gameplay baru: Simulasi Pertempuran Pemusnahan, Rencana Ekspansi Interboo, dan Transit Aerial", "Check-in: Polychrome ×480 dari Void Hunter Generasi Pertama Telah Kembali"],
      en: ["Phaethon Faction Agent: Pyrois (Ether - Attack), from the mission Treating Symptoms", "Main Story: Season 3 Chapter 1", "New gameplay: Annihilation Simulacrum, Interboo Expansion Plan and Aerial Transit", "Check-in: Polychrome ×480 from First-Generation Void Hunter Returns"],
    }),
  versi("2.8", "2026-05-06", 163836, ["New Eridu Menyambut Senja", "New: Eridan Sunset"],
    ["Season 2 ditutup, dan Billy kembali dalam wujud baru sebagai Starlight - Billy.", "Season 2 comes to a close, and Billy returns in a new form as Starlight - Billy."], {
      kode: ["PROMEIA"], baru: ["Promeia", "Starlight - Billy"], kembali: ["Lucia", "Orphie & Magus"], bangboo: [["Booltergeist", "A"]],
      id: ["Cerita Utama: Season 2 Epilog, New Eridu Menyambut Senja (II)", "Event: Rencana Penyelamatan Bootopia dan Selamat Pagi, Roscaelifer!", "Fitur baru: Panduan Polychrome"],
      en: ["Main Story: Season 2 Epilogue, New: Eridan Sunset (B)", "Events: Operation: Save Bootopia and Good Morning, Roscaelifer", "New feature: Polychrome Guide"],
    }),
  versi("2.7", "2026-03-24", 163253, ["Jawara Takkan Tumbang", "Champions Never Fall to the Past"],
    ["Nangong Yu dan Cissia bergabung, bersama bagian pertama penutup Season 2.", "Nangong Yu and Cissia join, along with the first part of the Season 2 finale."], {
      kode: ["MISSHISS"], baru: ["Nangong Yu", "Cissia"], kembali: ["Yidhari", "Seed"],
      id: ["Cerita Utama: Season 2 Epilog, New Eridu Menyambut Senja (I)", "W-Engine Tier-A baru: The Simmering Pot", "Gameplay baru: Pelatihan Pertarungan Sengit: Amukan Ombak", "Event: Kisah Rasa Menggugah Selera dan Pasukan Khusus Penanggulangan Bencana"],
      en: ["Main Story: Season 2 Epilogue, New: Eridan Sunset (A)", "New A-Rank W-Engine: The Simmering Pot", "New gameplay: Battle Trial: Tidal Wave", "Events: Chronicle of Simmering Flavors and Special Disaster Control Squad"],
    }),
  versi("2.6", "2026-02-06", 162561, ["Encore untuk Impian Tertidur", "Encore for an Old Dream"],
    ["Dua anggota Angels of Delusion, Sunna dan Aria, datang bersama area live house baru.", "Two members of Angels of Delusion, Sunna and Aria, arrive with a new livehouse area."], {
      kode: ["DREAMINGANGEL"], baru: ["Sunna", "Aria"], kembali: ["Yixuan", "Ukinami Yuzuha"], bangboo: [["Biggest Fan", "S"]], area: ["404 Live House", "404 Error Livehouse"],
      id: ["Cerita: Season 2 Interlude", "Event: Momen Resonansi Delusi dan Kejutan Carrot Emas"],
      en: ["Story: Season 2 Interlude", "Events: A Harmony of Delusions and Gilded Surprise, Wonderful Boo-ns"],
    }),
  versi("2.5", "2025-12-30", 161728, ["Menjadi Pelita dalam Kegelapan", "To Be Fuel for the Night"],
    ["Zhao dibagikan gratis, dan sistem Visi Potensi mulai memperkuat agen lama.", "Zhao was given away for free, and the Potential Vision system began to strengthen older Agents."], {
      kode: ["VOIDHUNTER1230"], baru: ["Ye Shunguang", "Zhao"], kembali: ["Alice", "Soldier 0 - Anby", "Astra Yao"], bangboo: [["Sprout", "S"]], area: ["Reruntuhan Pabrik Pelabuhan, Markas Pemrosesan Porcelume, dan Tambang Lumite Ore", "Old Port Factory, Porcelume Processing Base and Lumite Mine"],
      id: ["Gratis: Zhao dan bahan ke Lv. 40 dari event Pengunjung Spesial (sudah berakhir)", "Cerita Utama: Season 2 Chapter 6", "Pencarian Sinyal baru: Siaran Ulang Eksklusif, untuk memilih agen limited yang kembali", "Toko baru: Penukaran Koleksi"],
      en: ["Free: Zhao and materials to Lv. 40 from the Special Visitor event (now over)", "Main Story: Season 2 Chapter 6", "New Signal Search: Exclusive Rescreening, for choosing which limited Agent returns", "New store: Collectible Exchange"],
    }),
  versi("2.4", "2025-11-26", 161086, ["Di Ambang Jurang Hampa", "On the Precipice of the Abyss"],
    ["Dialyn dan Banyue bergabung, dan Komano Manato masuk ke FM Stabil.", "Dialyn and Banyue join, and Komano Manato moves to the Stable Channel."], {
      kode: ["KRAMPUS"], baru: ["Dialyn", "Banyue"], kembali: ["Hugo", "Ellen"], bangboo: [["Birkblick", "S"], ["Bild N. Boolok", "A"]],
      id: ["Cerita Utama: Season 2 Chapter 5", "Event: \"Ehn-Nah\" Hikayat Catur dan Mecha Emas Anyar"],
      en: ["Main Story: Season 2 Chapter 5", "Events: \"En-Nah\" Chess Saga and Neo Golden Mecha"],
    }),
  versi("2.3", "2025-10-15", 160259, ["Kenangan Mimpi Silam", "Memories of Dreams Bygone"],
    ["Tiga agen baru sekaligus, dan Soldier 0 - Anby mendapat penguatan lewat Kebangkitan Bilah Perak.", "Three new Agents at once, and Soldier 0 - Anby gets stronger through Silver Blade Unleashed."], {
      kode: ["LUCIA1015"], baru: ["Lucia", "Yidhari", "Komano Manato"], kembali: ["Vivian", "Ju Fufu"], area: ["Timesworn Hills", "Timesworn Hills"],
      id: ["Cerita Utama: Season 2 Chapter 4", "Gameplay baru: Simulasi Ambang Batas: Gema Bersimpang", "Hadiah login: Encrypted Master Tape ×10 dari Program Terbaru"],
      en: ["Main Story: Season 2 Chapter 4", "New gameplay: Threshold Simulation: Branching Echoes", "Login gift: Encrypted Master Tape ×10 from All-New Program"],
    }),
  versi("2.2", "2025-09-04", 159176, ["Janganlah Tunduk pada Damai Malam", "Do Not Go Gentle Into That Good Night"],
    ["Seed serta Orphie & Magus bergabung, dan Trigger kembali untuk pertama kali.", "Seed and Orphie & Magus join, and Trigger returns for the first time."], {
      kode: ["OBOLSQUAD"], baru: ["Seed", "Orphie & Magus"], kembali: ["Trigger", "Evelyn"], bangboo: [["Mercury", "S"], ["Excaliboo", "A"]],
      id: ["Cerita Utama: Season 2 Chapter 3", "Event: Perjalanan Ajaib Bunga Eksotis dan Kumpulan Bangboo Pemberani"],
      en: ["Main Story: Season 2 Chapter 3", "Events: Floral Voyage Into the Unknown and Band of Brave Bangboo"],
    }),
  versi("2.1", "2025-07-16", 157696, ["Deburan Ombak Kala Menyapa", "The Impending Crash of Waves"],
    ["Versi musim panas di Fantasy Resort, dengan Ukinami Yuzuha dan Alice.", "The summer version at Fantasy Resort, with Ukinami Yuzuha and Alice."], {
      kode: ["SPOOKSHACK"], baru: ["Ukinami Yuzuha", "Alice"], kembali: ["Hoshimi Miyabi", "Tsukishiro Yanagi"], bangboo: [["Miss Esme", "S"]], area: ["Sailume Bay dan Resor Fantasy", "Sailume Bay and Fantasy Resort"],
      id: ["Cerita Utama: Season 2 Chapter 2", "Gameplay baru: Menara Pertarungan Sengit: Kehormatan", "Event utama: Kisah Mimpi Musim Panas, dengan outfit gratis untuk Belle dan Wise"],
      en: ["Main Story: Season 2 Chapter 2", "New gameplay: Endless Tower: Glory", "Main event: Tales of Midsummer Dreams, with free outfits for Belle and Wise"],
    }),
  versi("2.0", "2025-06-06", 156753, ["Di Mana Awan Menyambut Fajar", "Where Clouds Embrace the Dawn"],
    ["Season 2 dan ulang tahun pertama: spesialisasi Rupture, plus Agen Tier-S standar pilihan sebagai hadiah.", "Season 2 and the first anniversary: the Rupture specialty, plus a standard S-Rank Agent of your choice as a gift."], {
      kode: ["ZZZANNIVERSARY"], baru: ["Yixuan", "Ju Fufu", "Pan Yinhu"], kembali: ["Astra Yao", "Caesar"], bangboo: [["Belion", "S"]], area: ["Failume Heights dan Suibian Temple", "Failume Heights and Suibian Temple"],
      id: ["Gratis saat itu: Agen Tier-S dan W-Engine Tier-S standar pilihan dari Channel Eksklusif Festival", "Hadiah login: Encrypted Master Tape ×10 dari Hadiah Failume", "Cerita Utama: Season 2 Chapter 1"],
      en: ["Free at the time: a standard S-Rank Agent and S-Rank W-Engine of your choice from Festival Channel", "Login gift: Encrypted Master Tape ×10 from Failume Gift", "Main Story: Season 2 Chapter 1"],
    }),
  versi("1.7", "2025-04-23", 155604, ["Masa Lalu Terkubur Bersama Air Mata", "Bury Your Tears With the Past"],
    ["Season 1 ditutup bersama Vivian dan Hugo.", "Season 1 closes with Vivian and Hugo."], {
      kode: ["MOCKINGBIRD"], baru: ["Vivian", "Hugo"], kembali: ["Jane", "Lighter"], bangboo: [["Robin", "S"], ["Overtimeboo", "A"]],
      id: ["Cerita Utama: Season 1 Epilog (II)", "Event: Utarakan Hati dengan Bunga dan Bangboo, Gaskan!"],
      en: ["Main Story: Season 1 Epilogue (B)", "Events: Say It With Flowers and Bangboo Bash"],
    }),
  versi("1.6", "2025-03-12", 154662, ["Di Atas Reruntuhan yang Terlupa", "Among the Forgotten Ruins"],
    ["Soldier 0 - Anby dan Trigger bergabung, dengan Pulchra sebagai Agen Tier-A baru.", "Soldier 0 - Anby and Trigger join, with Pulchra as the new A-Rank Agent."], {
      kode: ["SOLDIER0ANBY"], baru: ["Soldier 0 - Anby", "Trigger", "Pulchra"], kembali: ["Burnice", "Zhu Yuan"],
      id: ["Cerita Utama: Season 1 Epilog, Masa Lalu Terkubur Bersama Air Mata (I)", "Gameplay baru: Hollow Zero: Menari dalam Jaring", "Event: Lagu Silver Soldier"],
      en: ["Main Story: Season 1 Epilogue, Bury Your Tears With the Past (A)", "New gameplay: Hollow Zero: Dancing on Strings", "Event: Silver Soldier Song"],
    }),
  versi("1.5", "2025-01-22", 129572, ["Momen Astra-vaganza", "Astra-nomical Moment"],
    ["Astra Yao dan Evelyn bergabung, dan untuk pertama kali agen limited lama kembali.", "Astra Yao and Evelyn join, and older limited Agents return for the first time."], {
      kode: ["ASTRANOMICAL"], baru: ["Astra Yao", "Evelyn"], kembali: ["Ellen", "Qingyi"], bangboo: [["Snap", "S"]], area: ["Starloop", "Starloop"],
      id: ["Episode Spesial: Momen Astra-vaganza", "Gameplay baru: Pelatihan Pertarungan Sengit: Jalan Buntu", "Outfit gratis untuk Nicole dari event Hari yang Gemilang"],
      en: ["Special Episode: Astra-nomical Moment", "New gameplay: Battle Trial: The Last Stand", "Free outfit for Nicole from the event The Day of Brilliant Wishes"],
    }),
  versi("1.4", "2024-12-18", 127445, ["Menebas Badai Meteor", "A Storm of Falling Stars"],
    ["Hoshimi Miyabi datang, Asaba Harumasa dibagikan gratis, dan dua mode permanen besar dibuka.", "Hoshimi Miyabi arrives, Asaba Harumasa was given away for free, and two big permanent modes open."], {
      kode: ["VOIDHUNTER"], baru: ["Hoshimi Miyabi", "Asaba Harumasa"], bangboo: [["Agent Gulliver", "S"], ["Brawlerboo", "A"]], area: ["Pelabuhan Elpis, Reverb Arena, dan Kantor HSO Section 6", "Port Elpis, Reverb Arena and H.S.O.S. 6 Office"],
      id: ["Gratis: Asaba Harumasa dan bahan ke Lv. 40 dari event Pengunjung Spesial (sudah berakhir)", "Cerita Utama: Chapter 5", "Mode baru: Hollow Zero: Dimensi Tanpa Arah dan Operasi Serbuan Maut"],
      en: ["Free: Asaba Harumasa and materials to Lv. 40 from the Special Visitor event (now over)", "Main Story: Chapter 5", "New modes: Hollow Zero: Lost Void and Deadly Assault"],
    }),
  versi("1.3", "2024-11-06", 126739, ["Balas Dendam Virtual", "Virtual Revenge"],
    ["Tsukishiro Yanagi dan Lighter bergabung, bersama mode Hollow Zero baru.", "Tsukishiro Yanagi and Lighter join, along with a new Hollow Zero mode."], {
      kode: ["VIRTUALREVENGE"], baru: ["Tsukishiro Yanagi", "Lighter"], bangboo: [["Baddieboo", "A"], ["Knightboo", "A"]], area: ["Sān-Z STUDIO dan HAND Pusat", "Sān-Z STUDIO and HAND Headquarters"],
      id: ["Episode Spesial: Balas Dendam Virtual", "Gameplay baru: Fraktur Arpegio", "Sistem baru: Mingguan Ridu"],
      en: ["Special Episode: Virtual Revenge", "New gameplay: Arpeggio Fault", "New system: Ridu Weekly"],
    }),
  versi("1.2", "2024-09-25", 126054, ["Tour de Inferno", "Tour de Inferno"],
    ["Cerita pindah ke Blazewood bersama Caesar dan Burnice.", "The story moves to Blazewood with Caesar and Burnice."], {
      kode: ["TOURDEINFERNO"], baru: ["Caesar", "Burnice"], bangboo: [["Red Moccus", "S"]], area: ["Blazewood", "Blazewood"],
      id: ["Cerita Utama: Chapter 4", "Mode Blitz di Hollow Zero - Taman Layu", "Sistem baru: Backup Battery"],
      en: ["Main Story: Chapter 4", "Blitz Mode in Hollow Zero - Withering Garden", "New system: Backup Battery"],
    }),
  versi("1.1", "2024-08-14", 125244, ["Tikus Berbulu Domba", "Undercover R&B"],
    ["Update besar pertama, dengan Qingyi, Jane, dan Seth dari kepolisian New Eridu.", "The first big update, with Qingyi, Jane and Seth from New Eridu's police."], {
      kode: ["UNDERCOVERRNB"], baru: ["Qingyi", "Jane", "Seth"], bangboo: [["Officer Cui", "S"]], area: ["New Eridu Public Security", "New Eridu Public Security"],
      id: ["Episode Spesial: Tikus Berbulu Domba", "W-Engine Tier-A baru: Gilded Blossom", "Hadiah login: Encrypted Master Tape ×10 dari Program Terbaru"],
      en: ["Special Episode: Undercover R&B", "New A-Rank W-Engine: Gilded Blossom", "Login gift: Encrypted Master Tape ×10 from All-New Programs"],
    }),
  versi("1.0", "2024-07-04", 124378, ["rilis global", "global launch"],
    ["Zenless Zone Zero dibuka di semua platform, dengan Ellen dan Zhu Yuan sebagai agen limited pertama.", "Zenless Zone Zero opens on all platforms, with Ellen and Zhu Yuan as the first limited Agents."], {
      jam: "02:00", kode: ["ZZZFREE100"], baru: ["Ellen", "Zhu Yuan"],
      id: ["Agen Tier-S standar: Grace, Koleda, Lycaon, Nekomata, Rina, dan Soldier 11"],
      en: ["Standard S-Rank Agents: Grace, Koleda, Lycaon, Nekomata, Rina and Soldier 11"],
    }),
];

export default {
  halaman: {
    topik: t("Aturan Pity, Jadwal 3.4 & Endgame", "Pity Rules, 3.4 Schedule & Endgame"),
    update: t(
      "Isi tiap versi Zenless Zone Zero sejak rilis: agen baru, agen yang kembali, area baru, dan kode siarannya.",
      "What came with every Zenless Zone Zero version since launch: new and returning Agents, new areas and stream codes.",
    ),
    panduan: t(
      "Jadwal event dan banner versi 3.4, aturan pity, agen gratis, endgame, dan kapan kode baru biasanya keluar.",
      "Version 3.4 event and banner schedules, pity rules, free Agents, endgame, and when new codes usually appear.",
    ),
  },
  diperbarui: "2026-12-25T05:18:00Z",
  gambarAtas: { src: "/assets/catatan/zzz-atas.webp", besar: "/assets/catatan/zzz-atas-1200.webp", lebar: 768, tinggi: 432 },
  gambarMilik: "HoYoverse",
  ringkas: t(
    "Zenless Zone Zero adalah RPG aksi dari HoYoverse, dibuka 4 Juli 2024. Versi 3.4 berjalan dari 2 Desember 2026 sampai 13 Januari 2027. Tiap siaran pratinjau versi baru membagikan satu kode berisi Polychrome ×300, tapi cuma berlaku sekitar dua hari.",
    "Zenless Zone Zero is an action RPG by HoYoverse that launched on 4 July 2024. Version 3.4 runs from 2 December 2026 to 13 January 2027. Each preview stream for a new version gives one code worth Polychrome ×300, but it only lasts about two days.",
  ),
  mendatang: [
    {
      sampai: "2026-12-31T00:00:00Z",
      id: ["Siaran Versi 3.5 pada 30 Desember, 18.30 WIB", "Satu kode eksklusif dibagikan di tengah siaran Versi 3.5 \"In Our Times\". Kode siaran sebelumnya cuma berlaku sekitar dua hari, jadi langsung tukarkan."],
      en: ["Version 3.5 stream on 30 December, 11:30 UTC", "One exclusive code is shared during the Version 3.5 \"In Our Times\" stream. Earlier stream codes only lasted about two days, so redeem it right away."],
    },
    {
      sampai: "2027-01-01T04:00:00Z",
      id: ["Kafka dan rerun Alice mulai 1 Januari", "Dibuka pukul 11.00 WIB di server Asia. Kafka sampai 21 Januari, sedangkan Alice cuma sampai 12 Januari."],
      en: ["Kafka and the Alice rerun start on 1 January", "They open at 12:00 server time. Kafka stays until 21 January, but Alice only until 12 January."],
    },
    {
      sampai: "2027-01-11T19:59:00Z",
      id: ["Login untuk Polychrome ×1.600, 1 sampai 12 Januari", "Event Kejutan Sedang Dikirim butuh login 7 hari dan selesai 12 Januari, 02.59 WIB di server Asia, jadi jangan mulai terlambat."],
      en: ["Log in for Polychrome ×1,600 from 1 to 12 January", "Surprises Are on the Way needs 7 login days and ends on 12 January at 03:59 server time, so don't start late."],
    },
    {
      sampai: "2027-01-12T06:59:00Z",
      id: ["Banner Sunbringer dan Robin sampai 12 Januari", "Selesai pukul 13.59 WIB di server Asia, bersama rerun Alice."],
      en: ["The Sunbringer and Robin banners end on 12 January", "They close at 14:59 server time, along with the Alice rerun."],
    },
    {
      sampai: "2027-01-21T06:59:00Z",
      id: ["Banner Kafka sampai 21 Januari", "Lagu Malam Menuju Babak Akhir selesai pukul 13.59 WIB di server Asia, sesudah Versi 3.4 berakhir."],
      en: ["The Kafka banner ends on 21 January", "Final Act's Nocturne closes at 14:59 server time, after Version 3.4 is over."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Tukarkan di zenless.hoyoverse.com/redemption, atau di dalam game lewat Menu, More, lalu Redemption Code. Butuh Inter-Knot Lv. 5. Kalau ditolak, biasanya kodenya sudah habis, karena kode siaran cuma berlaku sekitar dua hari.",
    "Redeem at zenless.hoyoverse.com/redemption, or in the game through Menu, More, then Redemption Code. You need Inter-Knot Lv. 5. If a code is rejected it has usually expired, because stream codes only last about two days.",
  ),
  // Halaman /karakter/ (lib/halaman-game.mjs).
  karakter: {
    topik: t("Riwayat Banner & Bahan", "Banner History & Materials"),
    ket: t(
      "Semua agen Zenless Zone Zero: cara mendapatkannya, kapan terakhir dapat banner, dan bahan Core Skill-nya.",
      "Every Zenless Zone Zero Agent: how to get them, when they last had a banner, and their Core Skill materials.",
    ),
    tabel: [
      {
        judul: t("Semua agen dan cara mendapatkannya", "Every Agent and how to get them"),
        ket: t(
          "Agen limited di atas, dari yang terbaru, lalu Tier-S standar dan Tier-A. Agen limited ada di Pencarian Sinyalnya sendiri. Yang bertanda Panduan Proxy Pemula bisa dipilih satu secara gratis di sana, kalau kamu belum mengambil Hadiah Anniversary Marcel di Versi 3.1.",
          "Limited Agents come first, newest at the top, then standard S-Rank and A-Rank. Limited Agents are on their own Signal Search. You can pick one of those marked Beginner Guide for free there, unless you already claimed the Marcel Anniversary Gift in Version 3.1.",
        ),
        kolom: { id: ["Agen", "Tier", "Atribut", "Spesialisasi", "W-Engine khas", "Dari"], en: ["Agent", "Rank", "Attribute", "Specialty", "Signature W-Engine", "From"] },
        data: { id: karakter("id"), en: karakter("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Riwayat banner agen limited", "Banner history of limited Agents"),
        ket: t(
          "Yang terakhir dapat Pencarian Sinyal di atas. Tanggalnya jam server, dari wiki komunitas, sedangkan jadwal Versi 3.4 dari laporan resminya. Siaran Ulang Eksklusif, tempat kamu memilih satu dari tiga agen lama, ikut dihitung.",
          "The most recent Signal Searches come first. Dates are server time from the community wiki, and the Version 3.4 schedule is from the official report. Exclusive Rescreening, where you choose one of three older Agents, is counted too.",
        ),
        kolom: { id: ["Agen", "Pencarian Sinyal sendiri", "Terakhir", "Pertama", "Kali"], en: ["Agent", "Own Signal Search", "Last", "First", "Times"] },
        data: { id: banner("id"), en: banner("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Bahan Core Skill tiap agen", "Core Skill materials for each Agent"),
        ket: t(
          "Nama di luar kurung adalah musuhnya, dan di dalam kurung bahannya. Nama lengkap bahan dari Ruang Tantangan Profesional diawali Higher Dimensional Data. Hadiah Perburuan Keji gratis tiga kali seminggu. Datanya dari wiki komunitas, yang belum mencatat bahan Kafka.",
          "The name outside the brackets is the enemy, and the one inside is the material. The full names of Expert Challenge materials start with Higher Dimensional Data. Notorious Hunt rewards are free three times a week. Data from the community wiki, which does not list Kafka's materials yet.",
        ),
        kolom: { id: ["Agen", "Ruang Tantangan Profesional", "Perburuan Keji"], en: ["Agent", "Expert Challenge", "Notorious Hunt"] },
        data: { id: bahan("id"), en: bahan("en") }, ikon: { url: potret, kolom: [0] },
      },
    ],
    sumber: {
      url: "https://discord.gg/zenlesszonezero",
      id: ["Agen dan W-Engine dari pengumuman di situs resminya, sedangkan tanggal rerun dan bahan dari wiki komunitas. Kabar terbaru ada di", "Discord resmi Zenless Zone Zero"],
      en: ["Agents and W-Engines come from the notices on the official website, and rerun dates and materials from the community wiki. The latest news is on the", "official Zenless Zone Zero Discord"],
    },
  },
  angka: [
    {
      judul: t("Jadwal event Versi 3.4", "Version 3.4 event schedule"),
      ket: t("Dari pengumuman resmi. Jam di bawah ini untuk server Asia, dalam WIB. Nama eventnya sama seperti di game.", "From the official notice. Times are server time unless marked UTC+8."),
      baris: [
        { nama: t("Pengunjung Spesial", "Special Visitor"), id: "Sampai 24 Februari, 04.59. Login untuk Robin, bahan ke Lv. 40, Drive Disc Yunkui Tales (2 bagian), dan Bunny in Wonderland (4 bagian). Butuh Inter-Knot Lv. 5.", en: "Until 24 February, 05:59 (UTC+8). Log in for Robin, materials to Lv. 40, and the Drive Discs Yunkui Tales (2-piece) and Bunny in Wonderland (4-piece). Needs Inter-Knot Lv. 5." },
        { nama: t("Program Terbaru", "All-New Program"), id: "Sampai 12 Januari, 02.59. Login 7 hari: Encrypted Master Tape ×10.", en: "Until 12 January, 03:59. Log in for 7 days: Encrypted Master Tape ×10." },
        { nama: t("Meniti Jalan Bintang Menuju Janji", "Starbound Rendezvous"), id: "23 Desember, 09.00 sampai 12 Januari, 02.59. Login 7 hari: Polychrome ×240 dan aksesori boneka Pom-Pom.", en: "23 December, 10:00 to 12 January, 03:59. Log in for 7 days: Polychrome ×240 and the Pom-Pom Plush accessory." },
        { nama: t("Pertarungan Penentuan Menjelang Fajar", "The Final Battle Before Dawn"), id: "Sampai 13 Januari, 04.59. Check-in 7 hari di dalam game: Polychrome ×480.", en: "Until 13 January, 05:59 (UTC+8). Check in for 7 days in the game: Polychrome ×480." },
        { nama: t("\"Ehn-Nah\" Jatuh dari Langit", "\"En-Nah\" Into Your Lap"), id: "23 Desember, 09.00 sampai 12 Januari, 02.59. Login 7 hari: Boopon ×10.", en: "23 December, 10:00 to 12 January, 03:59. Log in for 7 days: Boopon ×10." },
        { nama: t("Tidak Ada Tempat untuk Mimpi", "Lost in a Theatrical Dream"), id: "Hadiah terbatas sampai 12 Januari, 02.59: Bangboo Pom-Pom, Hamster Cage Pass, dan Polychrome. Butuh Inter-Knot Lv. 20.", en: "Limited rewards until 12 January, 03:59: the Bangboo Pom-Pom, a Hamster Cage Pass and Polychromes. Needs Inter-Knot Lv. 20." },
        { nama: t("Operasi Decibel Maksimum", "Operation Maximum Decibels"), id: "23 Desember, 09.00 sampai 12 Januari, 02.59. Polychrome dan Boopon. Butuh Inter-Knot Lv. 20.", en: "23 December, 10:00 to 12 January, 03:59. Polychromes and Boopons. Needs Inter-Knot Lv. 20." },
        { nama: t("Ngobrol Sambil Minum Teh!", "Speak Your Mind Tea Party!"), id: "Sampai 4 Januari, 02.59. Polychrome dan kartu nama Manajer Jamuan Teh.", en: "Until 4 January, 03:59. Polychromes and the namecard Tea Party Master." },
        { nama: t("Semangat Luar Biasa!", "Unbelievable Heart!"), id: "Sampai 4 Januari, 02.59. Polychrome dan Boopon.", en: "Until 4 January, 03:59. Polychromes and Boopons." },
        { nama: t("Kejutan Sedang Dikirim", "Surprises Are on the Way"), id: "1 Januari, 09.00 sampai 12 Januari, 02.59. Login 7 hari: Polychrome ×1.600.", en: "1 January, 10:00 to 12 January, 03:59. Log in for 7 days: Polychrome ×1,600." },
        { nama: t("Cekrek! Perburuan Topik Viral!", "Snap! Tracking Hot Topics!"), id: "1 Januari, 09.00 sampai 12 Januari, 02.59. Tuning Calibrator, Polychrome, dan Boopon.", en: "1 January, 10:00 to 12 January, 03:59. A Tuning Calibrator, Polychromes and Boopons." },
        { nama: t("Bounty Data: Simulasi Pertempuran", "Data Bounty: Combat Simulation"), id: "7 Januari, 03.00 sampai 12 Januari, 02.59. Hadiah Ruang Simulasi Pertempuran digandakan.", en: "7 January, 04:00 to 12 January, 03:59. Combat Simulation rewards are doubled." },
        { nama: t("Labirin Misterius: Juragan Lelang", "Enigma of the Labyrinth: Auction Tycoon"), id: "Sampai 13 Januari, 04.59. Butuh Inter-Knot Lv. 40.", en: "Until 13 January, 05:59 (UTC+8). Needs Inter-Knot Lv. 40." },
        { nama: t("Adegan Pembuka: Kedatangan sang Kesatria", "Opening Act: Enter the Knight"), id: "Sampai 13 Januari, 04.59. Butuh Inter-Knot Lv. 45.", en: "Until 13 January, 05:59 (UTC+8). Needs Inter-Knot Lv. 45." },
      ],
    },
    {
      judul: t("Banner Versi 3.4", "Version 3.4 banners"),
      ket: t("Dari pengumuman di dalam game dan laporan siaran resminya. Jam server Asia, dalam WIB.", "From the in-game notice and the official stream report. Times are server time."),
      baris: [
        { nama: "Sunbringer (Genesis Flare - Armorer)", id: "Membakar Malam Hingga Fajar, sampai 12 Januari, 13.59. W-Engine-nya Dragonfire Mirage.", en: "Burning Night Into Day, until 12 January, 14:59. W-Engine: Dragonfire Mirage." },
        { nama: "Robin (Ether - Defense)", id: "Kilau Gemilang Nada Murni, sampai 12 Januari, 13.59. W-Engine-nya Iridescent Starsong. Satu Robin sudah gratis dari Pengunjung Spesial.", en: "Radiant Timbre, until 12 January, 14:59. W-Engine: Iridescent Starsong. You already get one Robin free from Special Visitor." },
        { nama: "Kafka (Electric - Anomaly)", id: "Lagu Malam Menuju Babak Akhir, 1 Januari, 11.00 sampai 21 Januari, 13.59. W-Engine-nya Requiem Araneae.", en: "Final Act's Nocturne, 1 January, 12:00 to 21 January, 14:59. W-Engine: Requiem Araneae." },
        { nama: "Alice (Physical - Anomaly)", id: "Kembali 1 Januari, 11.00 sampai 12 Januari, 13.59. W-Engine-nya Practiced Perfection.", en: "Returns 1 January, 12:00 to 12 January, 14:59. W-Engine: Practiced Perfection." },
      ],
    },
    {
      judul: t("Aturan Pencarian Sinyal dan pity", "Signal Search and pity rules"),
      ket: t("Dari aturan di dalam game, lewat wiki komunitas. Satu pencarian butuh Polychrome ×160.", "From the in-game rules, via the community wiki. One search costs Polychrome ×160."),
      baris: [
        { nama: t("FM Eksklusif (agen)", "Exclusive Channel (Agents)"), id: "Tier-S paling lambat di pencarian ke-90. 50% dapat agen utamanya; kalau meleset, Tier-S berikutnya pasti agen itu.", en: "An S-Rank by the 90th search at the latest. 50% for the featured Agent; if you miss, the next S-Rank is guaranteed to be them." },
        { nama: t("FM W-Engine", "W-Engine Channel"), id: "Tier-S paling lambat di pencarian ke-80. 75% dapat W-Engine utamanya; kalau meleset, Tier-S berikutnya pasti.", en: "An S-Rank by the 80th search at the latest. 75% for the featured W-Engine; if you miss, the next S-Rank is guaranteed." },
        { nama: t("Jaminan Tier-A", "A-Rank guarantee"), id: "Minimal satu tiap 10 pencarian.", en: "At least one every 10 searches." },
        { nama: t("Hitungan terbawa", "The count carries over"), id: "Semua FM Eksklusif berbagi satu hitungan, dan semua FM W-Engine berbagi hitungan sendiri. Keduanya tidak saling memengaruhi.", en: "All Exclusive Channels share one count, and all W-Engine Channels share another. The two do not affect each other." },
        { nama: t("Bintang Tamu Populer (FM Stabil)", "Star-Studded Cast (Stable Channel)"), id: "Tier-S paling lambat di pencarian ke-90. Tier-S pertamamu dijamin dalam 50 pencarian dan pasti agen. Sesudah 300 pencarian, kamu memilih satu dari Grace, Koleda, Lycaon, Nekomata, Rina, atau Soldier 11, sekali saja.", en: "An S-Rank by the 90th search at the latest. Your first S-Rank comes within 50 searches and is always an Agent. After 300 searches you choose one of Grace, Koleda, Lycaon, Nekomata, Rina or Soldier 11, once only." },
        { nama: t("Partner Terbaik (Bangboo)", "An Outstanding Partner (Bangboo)"), id: "Kamu memilih sendiri Bangboo Tier-S yang diincar, dan dia pasti datang paling lambat di pencarian ke-80. Memakai Boopon, bukan Polychrome.", en: "You choose the S-Rank Bangboo yourself, and it is guaranteed by the 80th search. It uses Boopons, not Polychromes." },
        { nama: t("Kustomisasi Sinyal Tier-S", "S-Rank Signal Customization"), id: "Pilih 6 agen atau W-Engine Tier-S sebagai cadangan. Kalau yang utama meleset, kamu pasti dapat salah satu dari 6 itu.", en: "Choose 6 S-Rank Agents or W-Engines as fallbacks. If you miss the featured one, you are guaranteed one of those 6." },
      ],
    },
    {
      judul: t("Agen gratis yang bisa diambil sekarang", "Free Agents you can get now"),
      ket: t("Dari pengumuman resmi tiap versi, dan wiki komunitas untuk agen Tier-A.", "From each version's official notice, and the community wiki for A-Rank Agents."),
      baris: [
        { nama: "Robin", id: "Tier-S limited. Login di event Pengunjung Spesial sebelum 24 Februari 2027.", en: "Limited S-Rank. Log in during the Special Visitor event before 24 February 2027." },
        { nama: t("Jane, Hugo, atau Soldier 0 - Anby", "Jane, Hugo or Soldier 0 - Anby"), id: "Pilih satu di Panduan Proxy Pemula, kalau kamu belum mengambil Hadiah Anniversary Marcel. Sesudah misi wajib tahap 2 selesai, pilih juga satu W-Engine: Sharpened Stinger, Myriad Eclipse, atau Severed Innocence.", en: "Pick one in the Beginner Guide if you never claimed the Marcel Anniversary Gift. After the required Phase 2 missions, also pick one W-Engine: Sharpened Stinger, Myriad Eclipse or Severed Innocence." },
        { nama: "Pyrois", id: "Tier-S. Dari misi Cerita Utama Season 3, Pengobatan Gejala.", en: "S-Rank. From the Season 3 Main Mission, Treating Symptoms." },
        { nama: "Anby, Billy, Nicole", id: "Tier-A. Dari Prolog Cerita Utama.", en: "A-Rank. From the Main Story Prologue." },
        { nama: "Ben, Soukaku", id: "Tier-A. Ben dari event permanen Perjalanan Pemula, Soukaku dari Garis Pertahanan Eridu.", en: "A-Rank. Ben from the permanent event Rookie on the Road, Soukaku from Eridu Frontier." },
      ],
    },
    {
      judul: t("Endgame Versi 3.4", "Version 3.4 endgame"),
      ket: t("Musuh dan buff dari pengumuman resmi. Syarat buka dan waktu ganti dari wiki komunitas.", "Enemies and buffs from the official notice. Unlock levels and rotation from the community wiki."),
      baris: [
        { nama: t("Shiyu Defense, tahap 1", "Shiyu Defense, Phase I"), id: "Buff untuk Armorer (Sharp DMG +20%), Anomaly dengan Fire Anomaly, dan Attack dengan Wind DMG (+30%).", en: "Buffs for Armorer (Sharp DMG +20%), Anomaly with Fire Anomaly, and Attack with Wind DMG (+30%)." },
        { nama: t("Shiyu Defense, tahap 2", "Shiyu Defense, Phase II"), id: "Buff untuk Anomaly dengan Electric (ATK +15%), Fire DMG (+30%), dan Rupture (Sheer DMG +30%).", en: "Buffs for Anomaly with Electric (ATK +15%), Fire DMG (+30%), and Rupture (Sheer DMG +30%)." },
        { nama: t("Shiyu Defense, tahap 3", "Shiyu Defense, Phase III"), id: "Buff untuk Armorer (DEF +20%), Anomaly dengan Electric (ATK +10%), dan tim Wind dengan agen Support (Wind DMG +30%).", en: "Buffs for Armorer (DEF +20%), Anomaly with Electric (ATK +10%), and Wind squads with a Support Agent (Wind DMG +30%)." },
        { nama: t("Operasi Serbuan Maut, fase 1", "Deadly Assault, Phase I"), id: "Newborn Chain - ???, Scorched Horizon - Phaethon, dan Etheric Other - Truvia. Mode ekstrem: Integrated - Kusarikku.", en: "Newborn Chain - ???, Phaethon of the Scorched Horizon and Etheric Other - Truvia. Adversity Mode: Integrated - Kusarikku." },
        { nama: t("Operasi Serbuan Maut, fase 2", "Deadly Assault, Phase II"), id: "Newborn Chain - ???, Ye Shiyuan the Thrall, dan Girtablullu. Mode ekstrem: Integrated - Girtablullu - Stagnant Aberrant.", en: "Newborn Chain - ???, Ye Shiyuan the Thrall and Girtablullu. Adversity Mode: Integrated - Girtablullu - Stagnant Aberrant." },
        { nama: t("Operasi Serbuan Maut, fase 3", "Deadly Assault, Phase III"), id: "Kusarikku, Autonomous Assault Unit - Typhon Destroyer, dan Etheric Other - Truvia. Mode ekstrem: Integrated - Girtablullu - Stagnant Aberrant.", en: "Kusarikku, Autonomous Assault Unit - Typhon Destroyer and Etheric Other - Truvia. Adversity Mode: Integrated - Girtablullu - Stagnant Aberrant." },
        { nama: t("Kapan terbuka", "When they unlock"), id: "Shiyu Defense di Inter-Knot Lv. 35, dan Operasi Serbuan Maut di Lv. 40. Isinya berganti sekitar tiap dua minggu, bergiliran.", en: "Shiyu Defense at Inter-Knot Lv. 35, and Deadly Assault at Lv. 40. Both change about every two weeks, taking turns." },
      ],
    },
    {
      judul: t("Battery: isi ulang dan pemakaian", "Battery Charge: refills and costs"),
      ket: t("Dari wiki komunitas.", "From the community wiki."),
      baris: [
        { nama: t("Isi ulang", "Refill"), id: "1 tiap 6 menit, sampai 240. Dari kosong, penuh dalam 24 jam.", en: "1 every 6 minutes, up to 240. It fills from empty in 24 hours." },
        { nama: t("Tambahan", "Extra"), id: "Kopi di kafe menambah 60 sampai 80 sekali sehari, dan satu Ether Battery menambah 60. Totalnya bisa sampai 1.000.", en: "Coffee at the café adds 60 to 80 once a day, and one Ether Battery adds 60. You can hold up to 1,000." },
        { nama: t("Ruang Simulasi Pertempuran", "Combat Simulation"), id: "20 sampai 100 per kali, tergantung jumlah kartu musuh.", en: "20 to 100 per run, depending on the number of enemy cards." },
        { nama: t("Ruang Tantangan Profesional", "Expert Challenge"), id: "40 per kali.", en: "40 per run." },
        { nama: t("Patroli Area", "Area Patrol"), id: "60 per kali, untuk Drive Disc.", en: "60 per run, for Drive Discs." },
        { nama: t("Perburuan Keji", "Notorious Hunt"), id: "Gratis tiga kali seminggu, sesudah itu 60 per kali.", en: "Free three times a week, then 60 per run." },
      ],
    },
    {
      judul: t("Kapan kode baru keluar", "When new codes appear"),
      ket: t("Dari tanggal kode siaran sejak Versi 1.1.", "From the dates of stream codes since Version 1.1."),
      baris: [
        { nama: t("Siaran pratinjau", "Preview stream"), id: "Biasanya sekitar 12 hari sebelum versi baru, dengan satu kode. Kode Versi 3.4 berisi Polychrome ×300, Denny ×30.000, Senior Investigator Log ×2, dan W-Engine Energy Module ×3.", en: "Usually about 12 days before a new version, with one code. The Version 3.4 code gave Polychrome ×300, Denny ×30,000, Senior Investigator Log ×2 and W-Engine Energy Module ×3." },
        { nama: t("Masa berlaku", "How long they last"), id: "Sekitar dua hari. Kode Versi 3.4, SUNCHASER, keluar 20 November dan habis 22 November.", en: "About two days. The Version 3.4 code, SUNCHASER, came out on 20 November and expired on 22 November." },
        { nama: t("Kode kecil tiap versi", "Small codes in each version"), id: "Berisi Polychrome ×20 sampai ×60, seperti INKSHIFT34 dan LEVELUP34. Kode serupa dari Versi 3.3 sudah mati, jadi jangan menunggu sampai Versi 3.4 selesai.", en: "Worth Polychrome ×20 to ×60, such as INKSHIFT34 and LEVELUP34. Similar codes from Version 3.3 are already dead, so don't wait until Version 3.4 ends." },
        { nama: t("Kode tanpa tanggal berakhir", "Code without an end date"), id: "ZENLESSGIFT, berisi Polychrome ×50 dan masih berlaku waktu kami cek 23 Desember. Tiap akun cuma bisa memakainya sekali.", en: "ZENLESSGIFT, worth Polychrome ×50 and still valid when we checked on 23 December. Every account can use it once." },
        { nama: t("Berikutnya", "Next"), id: "30 Desember 2026 pukul 18.30 WIB, di siaran Versi 3.5. Developer sudah menjanjikan satu kode eksklusif di siaran itu.", en: "30 December 2026 at 11:30 UTC, during the Version 3.5 stream. The developers have promised one exclusive code there." },
      ],
    },
    {
      judul: t("Hadiah gratis di Versi 3.4", "Free rewards in Version 3.4"),
      ket: t("Yang sudah diumumkan, di luar cerita, eksplorasi, dan tantangan.", "Announced so far, not counting the story, exploration and challenges."),
      baris: [
        { nama: t("Polychrome ×2.320", "Polychrome ×2,320"), id: "Dari tiga event login: ×1.600 di Kejutan Sedang Dikirim, ×480 di Pertarungan Penentuan Menjelang Fajar, dan ×240 di Meniti Jalan Bintang Menuju Janji.", en: "From three login events: ×1,600 in Surprises Are on the Way, ×480 in The Final Battle Before Dawn, and ×240 in Starbound Rendezvous." },
        { nama: "Encrypted Master Tape ×10", id: "Dari 7 hari login Program Terbaru.", en: "From 7 login days of All-New Program." },
        { nama: "Boopon ×10", id: "Dari 7 hari login \"Ehn-Nah\" Jatuh dari Langit.", en: "From 7 login days of \"En-Nah\" Into Your Lap." },
        { nama: t("Bangboo Pom-Pom", "The Bangboo Pom-Pom"), id: "Dari misi terbatas di Tidak Ada Tempat untuk Mimpi.", en: "From the limited missions in Lost in a Theatrical Dream." },
        { nama: "Polychrome ×600", id: "Dua kompensasi ×300 untuk akun Inter-Knot Lv. 4 ke atas sebelum maintenance 2 Desember. Kompensasi bug harus diambil sebelum 1 Januari, 22.59 WIB.", en: "Two ×300 compensation mails for accounts at Inter-Knot Lv. 4 or above before the 2 December maintenance. Claim the bug compensation before 1 January, 23:59 (UTC+8)." },
      ],
    },
  ],
  lain: [
    {
      id: ["Jam server", "Banner dan sebagian event mengikuti jam server masing-masing. Server Asia memakai UTC+8, satu jam di depan WIB. Di server Europe dan America selesainya lebih lambat."],
      en: ["Server time", "Banners and some events follow each server's own clock, so Europe and America finish later than Asia. Times marked UTC+8 are the same moment everywhere."],
    },
    {
      id: ["Agen lama yang diperkuat", "Lewat Visi Potensi, beberapa agen lama bisa membuka mekanisme bertarung baru. Vivian dan Ju Fufu ditambahkan di Versi 3.4. Bahannya, Potential Silhouette, ditukar dengan Daily Performance dari antara lain Mingguan Ridu."],
      en: ["Older Agents get stronger", "Potential Vision unlocks new combat mechanics for some older Agents. Vivian and Ju Fufu were added in Version 3.4. The material, Potential Silhouette, is exchanged for Daily Performance from Ridu Weekly and other sources."],
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/zenlesszonezero",
    id: ["Isi tiap versi dari pengumuman di situs resminya, dan agen yang kembali dari wiki komunitas. Kabar terbaru ada di", "Discord resmi Zenless Zone Zero"],
    en: ["Each version comes from the notices on the official website, and returning Agents from the community wiki. The latest news is on the", "official Zenless Zone Zero Discord"],
  },
  update: UPDATE,
  terjadwal: [],
  gambar: [],
};
