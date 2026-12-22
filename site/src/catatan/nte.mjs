// Catatan KodeGG untuk Neverness to Everness (NTE). Bahan: 27 artikel di situs resminya (nte.perfectworld.com/en/article/news,
// robots.txt-nya kosong; dibaca 21 Des 2026), ekspor Discord resminya dari pemilik situs (gift-code, announcements, social-feed,
// community-events, nte-guides), dan sembilan gambar rangkuman resmi siaran pratinjau 1.6 (9 Des 2026). Data karakter: nte-karakter.mjs.
// Peluang banner dan City Tycoon dari wiki Fandom. Nama board, Arc, event, dan item verbatim. Tak ada yang diuji di dalam game.
// Jam resminya UTC+8; di sini WIB (id) dan UTC (en). Pergantian board 05:59 UTC+8 = 04.59 WIB = 21:59 UTC hari sebelumnya.
//
// Tiap versi baru (6 minggu, dua paruh @ 3 minggu): entri update paruh 1 & 2, baris KARAKTER/BOARD/BAHAN, jadwal, dan gambarnya
// (key art pratinjau dari wiki "Version X Preview", board dari "<nama board>.jpg"). Channel gift-code dan announcements sudah di-Follow.
import { BAHAN, BOARD, HADIAH, karakter, potret } from "./nte-karakter.mjs";

const t = (id, en) => ({ id, en });
const A = "https://nte.perfectworld.com/en/article/news/";
/** Gambar resmi Hotta Studio per update, 768 px dan 1200 px: public/assets/catatan/nte/. 1.2-iroi dan 1.6-nitsa dipotong dari gambar pengumumannya. */
const gambar = (berkas, id, en, { tinggi = 432, besar = true } = {}) => ({
  src: `/assets/catatan/nte/${berkas}.webp`, ...(besar ? { besar: `/assets/catatan/nte/${berkas}-1200.webp` } : {}), lebar: 768, tinggi, id, en,
});

const UPDATE = [
  {
    // Tampil sendiri begitu versinya rilis (lihat `tayang` di bawah).
    waktu: "2026-12-23T03:00:00Z", besar: true, kode: ["CRAZYPUKALAND", "RVRomance", "FINALE1223"], url: A + "gamenews/20261221/265734.html",
    gambar: gambar("1.6", "Gambar resmi NTE versi 1.6, Crimson Vows and Final Bows", "Official art for NTE version 1.6, Crimson Vows and Final Bows"),
    id: ["Version 1.6: Crimson Vows and Final Bows", "Episode utama baru A Carnival Night to Forget, dengan Nitsa di paruh pertama dan Ellie di paruh kedua."],
    en: ["Version 1.6: Crimson Vows and Final Bows", "A new main episode, A Carnival Night to Forget, with Nitsa in the first half and Ellie in the second."],
    rincian: {
      id: ["Karakter S-class baru: Nitsa (Psyche, Main DPS), lalu Ellie (Incantation) mulai 13 Januari", "Kembali: Iroi, lalu Zankou mulai 13 Januari", "Anomaly Pilgrimage baru: Inquisitor", "Arc baru: e8=Q#, dan The Wrong Gate kembali", "Kendaraan baru: Novus SW01 RS seharga 1.000.000 Fons, lalu OFFLINE dan Miracle Float dari Camp & Roam Mystery Box", "Slot tim naik dari 6 jadi 15, bahan upgrade bisa ditukar, dan file quest yang sudah selesai bisa dihapus supaya gamenya lebih kecil"],
      en: ["New S-class characters: Nitsa (Psyche, Main DPS), then Ellie (Incantation) from 13 January", "Returning: Iroi, then Zankou from 13 January", "New Anomaly Pilgrimage: Inquisitor", "New Arc: e8=Q#, and The Wrong Gate returns", "New vehicles: the Novus SW01 RS for 1,000,000 Fons, plus OFFLINE and Miracle Float from Camp & Roam Mystery Boxes", "Team slots go from 6 to 15, upgrade items can be converted, and files of finished quests can be deleted to shrink the game"],
    },
  },
  {
    waktu: "2026-12-21T10:00:00Z", kode: [], url: A + "gamebroad/20261221/265724.html",
    gambar: gambar("1.6-nitsa", "Gambar resmi Limited Board Theory of Fluidity dengan Nitsa", "Official art for the Theory of Fluidity Limited Board with Nitsa", { tinggi: 399, besar: false }),
    id: ["Unduhan awal 1.6 dibuka, dan banner Nitsa diumumkan", "Unduhan awalnya khusus PC, sekitar 65 GB, sampai 23 Desember pukul 04.59 WIB. Gamenya tetap bisa dimainkan selama mengunduh."],
    en: ["The 1.6 pre-download opens, and Nitsa's banner is announced", "The pre-download is PC only, about 65 GB, until 22 December at 21:59 UTC. You can keep playing while it downloads."],
    rincian: {
      id: ["Limited Board: Theory of Fluidity dengan Nitsa, dan The Lifeline dengan Iroi, 23 Desember sampai 13 Januari", "Arc: e8=Q# di Endgame Special, dan The Wrong Gate di Dreamgate Special", "Kosmetik Flux Perks: glider Flights of Fancy, livery Phantom Flame untuk Novus SW01 RS, dan outfit Indigo Moon", "Kompensasi maintenance: Annulith ×600"],
      en: ["Limited Boards: Theory of Fluidity with Nitsa, and The Lifeline with Iroi, 23 December to 12 January", "Arcs: e8=Q# in the Endgame Special, and The Wrong Gate in the Dreamgate Special", "Flux Perks cosmetics: the Flights of Fancy glider, the Phantom Flame livery for the Novus SW01 RS, and the Indigo Moon outfit", "Maintenance compensation: Annulith ×600"],
    },
  },
  {
    waktu: "2026-12-02T03:00:00Z", kode: [], url: A + "gamenews/20261201/265321.html",
    gambar: gambar("1.5-exe", "Gambar resmi Limited Board Offline Equations dengan Exe", "Official art for the Offline Equations Limited Board with Exe"),
    id: ["Exe, dan Chaos kembali", "Paruh kedua versi 1.5, dengan tiga event sampai 23 Desember."],
    en: ["Exe arrives, and Chaos returns", "The second half of version 1.5, with three events until 22 December."],
    rincian: {
      id: ["Karakter S-class baru: Exe, dengan Arc Dotted Horizon", "Kembali: Chaos, dengan Arc What's Desired", "Event Tycoon's Deck: menyusun jalan dan gedung dari kartu", "Event Fons Rush: Fons dobel di Hethereau Hobbies, 7 sampai 14 Desember", "Event Magic Lucky Flip: balik kartu dari Daily Quest"],
      en: ["New S-class character: Exe, with the Arc Dotted Horizon", "Returning: Chaos, with the Arc What's Desired", "Tycoon's Deck event: lay out streets and buildings from cards", "Fons Rush event: double Fons in Hethereau Hobbies, 7 to 14 December", "Magic Lucky Flip event: flip cards earned from Daily Quests"],
    },
  },
  {
    waktu: "2026-11-11T03:00:00Z", besar: true, kode: ["INVALIDNUMBER", "HIOLDFRIEND", "EXENORESPONSE", "CALLELYMS"], url: A + "gamenews/20261109/264948.html",
    gambar: gambar("1.5", "Gambar resmi NTE versi 1.5, Once Upon a Glitched Call", "Official art for NTE version 1.5, Once Upon a Glitched Call"),
    id: ["Version 1.5: Once Upon a Glitched Call", "Episode utama Meet Me in the Data Stream dan Elyms, plus event bisnis antar barang City Logistics."],
    en: ["Version 1.5: Once Upon a Glitched Call", "The main episode Meet Me in the Data Stream and Elyms, plus the City Logistics delivery business event."],
    rincian: {
      id: ["Karakter S-class baru: Elyms, dengan Arc Echoes on Hold", "Kembali: Shinku, dengan Arc Blushing Mirage", "Anomaly Pilgrimage baru: Amber Broodmother", "City Stamina dan Character Pixel yang berlebih sekarang disimpan, sampai 1.000 dan 2.400", "Fitur Resource Overview: melihat berapa Annulith dan Dice yang masih bisa didapat di versi ini"],
      en: ["New S-class character: Elyms, with the Arc Echoes on Hold", "Returning: Shinku, with the Arc Blushing Mirage", "New Anomaly Pilgrimage: Amber Broodmother", "Excess City Stamina and Character Pixels are now stored, up to 1,000 and 2,400", "Resource Overview feature: see how much Annulith and how many Dice you can still earn this version"],
    },
  },
  {
    waktu: "2026-10-21T03:00:00Z", kode: ["NTENIGHT1021"], url: A + "gamenews/20261019/264675.html",
    gambar: gambar("1.4-akane-rin", "Gambar resmi Limited Board Dazzling Star dengan Akane Rin", "Official art for the Dazzling Star Limited Board with Akane Rin"),
    id: ["Akane Rin dan cerita To Us, Back Then", "Paruh kedua versi 1.4. Semua pemain dapat outfit Akane, House Special, dan Fons ×2.000.000 lewat mail."],
    en: ["Akane Rin and the story To Us, Back Then", "The second half of version 1.4. Every player got Akane's House Special outfit and Fons ×2,000,000 by mail."],
    rincian: {
      id: ["Karakter S-class baru: Akane Rin, dengan Arc Far Side of the Moon", "Cerita Spinoff baru tentang band LINES: To Us, Back Then", "Anomaly Commission baru di Pukaland: No Rest for the Cookies", "Batas Bond Aurelia naik jadi 10"],
      en: ["New S-class character: Akane Rin, with the Arc Far Side of the Moon", "New Spinoff story about the band LINES: To Us, Back Then", "New Pukaland Anomaly Commission: No Rest for the Cookies", "Aurelia's Bond Level cap rises to 10"],
    },
  },
  {
    waktu: "2026-09-30T03:00:00Z", besar: true, kode: ["WITCHHOUSE", "THEWHOOTS", "PUKALANDGOGO", "BLACKBIRDINNTE", "WONDERLOGGIFT", "BLACKBIRDHERE"], url: A + "gamenews/20260929/264409.html",
    gambar: gambar("1.4", "Gambar resmi NTE versi 1.4, For Whom the Verses Mourn", "Official art for NTE version 1.4, For Whom the Verses Mourn"),
    id: ["Version 1.4: For Whom the Verses Mourn", "Taman hiburan Pukaland dan kota St. Arbor dibuka, bersama Blackbird dan kolaborasi Porsche kedua."],
    en: ["Version 1.4: For Whom the Verses Mourn", "The Pukaland theme park and the town of St. Arbor open, together with Blackbird and a second Porsche collab."],
    rincian: {
      id: ["Karakter S-class baru: Blackbird, dengan Arc Crime and Punishment", "Kembali: Lacrimosa, dengan Arc The Last Rose", "Episode utama baru: The Witch", "Puka Membership Program di City Tycoon, dengan pilihan satu karakter S-class standar dan satu Arc S-class", "Sistem baru Accessories, multiplayer di Volley Star, dan batas Hunter Supplies naik ke Lv. 80"],
      en: ["New S-class character: Blackbird, with the Arc Crime and Punishment", "Returning: Lacrimosa, with the Arc The Last Rose", "New main episode: The Witch", "The Puka Membership Program in City Tycoon, with a choice of one standard S-class character and one S-class Arc", "A new Accessories system, multiplayer for Volley Star, and a Hunter Supplies cap of Lvl 80"],
    },
  },
  {
    waktu: "2026-09-09T03:00:00Z", kode: [], url: A + "gamenews/20260908/263947.html",
    gambar: gambar("1.3-linko", "Gambar resmi Limited Board Surfing All Channels! dengan Linko", "Official art for the Surfing All Channels! Limited Board with Linko"),
    id: ["Linko, dan Hotori kembali", "Paruh kedua versi 1.3, dengan sepeda pertama di gamenya."],
    en: ["Linko arrives, and Hotori returns", "The second half of version 1.3, with the game's first bicycle."],
    rincian: {
      id: ["Karakter S-class baru: Linko, dengan Arc Voice of the Voyager", "Kembali: Hotori, dengan Arc Marching Beyond Time", "Sepeda Yesteryear di toko Ticking Back", "Minigame baru Brick by Brick", "2 set perlengkapan dan 2 aksesori baru di 999 Nights"],
      en: ["New S-class character: Linko, with the Arc Voice of the Voyager", "Returning: Hotori, with the Arc Marching Beyond Time", "The Yesteryear bicycle at the Ticking Back shop", "New mini-game Brick by Brick", "2 new equipment sets and 2 new accessories in 999 Nights"],
    },
  },
  {
    waktu: "2026-08-19T03:00:00Z", besar: true, kode: ["FOGDENGAME", "EYEOFDELUSION", "SUMMERTIME", "ZANKOU0819"], url: A + "gamenews/20260817/263605.html",
    gambar: gambar("1.3", "Gambar resmi NTE versi 1.3, Rising from the Moonlit Fog", "Official art for NTE version 1.3, Rising from the Moonlit Fog"),
    id: ["Version 1.3: Rising from the Moonlit Fog", "Wilayah baru Duskmoor dan Zankou. Untuk pertama kalinya karakter limited lama kembali: Nanally."],
    en: ["Version 1.3: Rising from the Moonlit Fog", "The new Duskmoor area and Zankou. A past limited character also returned for the first time: Nanally."],
    rincian: {
      id: ["Karakter S-class baru: Zankou, dengan Arc Ravenous Blade", "Kembali: Nanally, dengan Arc Ready-Ready", "Episode utama baru: Fogden Game", "Tiga aktivitas Hethereau Hobbies baru: Volley Star, Going, Going, Gone!, dan Shadow-n-Seek", "Mode Gauntlet of Valor di 999 Nights, dan tombol Claim All untuk Anomaly Furniture"],
      en: ["New S-class character: Zankou, with the Arc Ravenous Blade", "Returning: Nanally, with the Arc Ready-Ready", "New main episode: Fogden Game", "Three new Hethereau Hobbies activities: Volley Star, Going, Going, Gone! and Shadow-n-Seek", "The Gauntlet of Valor mode in 999 Nights, and a Claim All button for Anomaly Furniture"],
    },
  },
  {
    waktu: "2026-07-29T03:00:00Z", kode: ["COMEBACK"], url: A + "gamenews/20260728/263296.html",
    gambar: gambar("1.2-iroi", "Gambar resmi Iroi dari pengumuman 29 Juli 2026", "Official Iroi art from the 29 July 2026 notice", { tinggi: 432, besar: false }),
    id: ["Iroi", "Paruh kedua versi 1.2, dengan event lelang Going, Going, Gone! dan event memancing."],
    en: ["Iroi arrives", "The second half of version 1.2, with the Going, Going, Gone! auction event and a fishing event."],
    rincian: {
      id: ["Karakter S-class baru: Iroi, dengan Arc The Wrong Gate", "Event: Going, Going, Gone!, Fishing Frenzy, dan Warren Lucky Flip"],
      en: ["New S-class character: Iroi, with the Arc The Wrong Gate", "Events: Going, Going, Gone!, Fishing Frenzy and Warren Lucky Flip"],
    },
  },
  {
    waktu: "2026-07-08T03:00:00Z", besar: true, kode: ["SHINKU0708", "999NIGHTS", "IROI0729", "WELCOMETONTE", "DRAGONGIRL", "NTEKokushi", "NTEMusou"], url: A + "gamenews/20260706/263029.html",
    gambar: gambar("1.2", "Gambar resmi NTE versi 1.2, 999 Nights", "Official art for NTE version 1.2, 999 Nights", { tinggi: 431 }),
    id: ["Version 1.2: 999 Nights", "Dunia fantasi Warren Continent, Shinku, dan versi Steam yang menyusul 10 Juli."],
    en: ["Version 1.2: 999 Nights", "The fantasy world of Warren Continent, Shinku, and a Steam version that followed on 10 July."],
    rincian: {
      id: ["Karakter S-class baru: Shinku, dengan Arc Blushing Mirage", "Episode utama baru: Fighting with a Dragon", "Mode baru 999 Nights", "Riichi Mahjong di Little Sparrow, memelihara ikan, dan Decor Blueprint untuk membagikan dekorasi rumah", "Anomaly Hunt di Appraisal Lv. 5 ke atas dibuat lebih mudah"],
      en: ["New S-class character: Shinku, with the Arc Blushing Mirage", "New main episode: Fighting with a Dragon", "A new 999 Nights mode", "Riichi Mahjong in Little Sparrow, fishkeeping, and Decor Blueprints for sharing home layouts", "Anomaly Hunts at Appraisal Lvl 5 and above became easier"],
    },
  },
  {
    waktu: "2026-06-24T03:00:00Z", kode: [], url: A + "gamebroad/20260623/262810.html",
    gambar: gambar("1.1-chaos", "Gambar resmi Limited Board Forsaken Path dengan Chaos", "Official art for the Forsaken Path Limited Board with Chaos"),
    id: ["Chaos", "Paruh kedua versi 1.1, bersama minigame Fight Club."],
    en: ["Chaos arrives", "The second half of version 1.1, together with the Fight Club minigame."],
    rincian: {
      id: ["Karakter S-class baru: Chaos, dengan Arc What's Desired", "Event Fight Championship dan Pixel Surge"],
      en: ["New S-class character: Chaos, with the Arc What's Desired", "Fight Championship and Pixel Surge events"],
    },
  },
  {
    waktu: "2026-06-03T03:00:00Z", besar: true, kode: ["LACRIMOSA0603", "DREAMWALK0603", "TOMATO100", "RACENOLIMIT"], url: A + "gamebroad/20260602/262479.html",
    gambar: gambar("1.1", "Gambar resmi NTE versi 1.1, Dreamwalk Corridor", "Official art for NTE version 1.1, Dreamwalk Corridor"),
    id: ["Version 1.1: Dreamwalk Corridor", "Update besar pertama: Sunward Island, Lacrimosa, dan kolaborasi Porsche."],
    en: ["Version 1.1: Dreamwalk Corridor", "The first big update: Sunward Island, Lacrimosa and a Porsche collab."],
    rincian: {
      id: ["Karakter S-class baru: Lacrimosa, dengan Arc The Last Rose", "Media sosial di dalam game: Bagel SNS", "Anomaly Pilgrimage baru: Debt Collector", "Mobil bisa jalan sendiri dengan Auto-Drive, dan tampilan HP di dalam game bisa diganti"],
      en: ["New S-class character: Lacrimosa, with the Arc The Last Rose", "An in-game social network: Bagel SNS", "New Anomaly Pilgrimage: Debt Collector", "Auto-Drive for vehicles, and a customizable in-game phone"],
    },
  },
  {
    waktu: "2026-05-13T03:00:00Z", kode: [], url: A + "gamebroad/20260512/262144.html",
    gambar: gambar("1.0-hotori", "Gambar resmi Limited Board Misty Tipsy Style dengan Hotori", "Official art for the Misty Tipsy Style Limited Board with Hotori"),
    id: ["Hotori", "Limited Board kedua di gamenya."],
    en: ["Hotori arrives", "The game's second Limited Board."],
    rincian: {
      id: ["Karakter S-class baru: Hotori, dengan Arc Marching Beyond Time", "Event Zero's Companion dan Whisker Patrol"],
      en: ["New S-class character: Hotori, with the Arc Marching Beyond Time", "Zero's Companion and Whisker Patrol events"],
    },
  },
  {
    waktu: "2026-04-29T03:00:00Z", besar: true, kode: ["504980102FKGOVNS", "NTENANALLYGO", "NTENOWTOENJOY", "NTE0429", "NTEvtuber200", "NTENENE", "NTEFUNGAME", "NTEWINFONS", "NTEFREE"], url: A + "gamenews/20260428/261950.html",
    gambar: gambar("1.0", "Gambar resmi perilisan NTE, 29 April 2026", "Official NTE launch art, 29 April 2026", { tinggi: 388 }),
    id: ["Rilis global", "Dibuka bersamaan di PC, Mac, Android, iOS, dan PS5, dengan Nanally sebagai karakter limited pertama."],
    en: ["Global release", "Launched together on PC, Mac, Android, iOS and PS5, with Nanally as the first limited character."],
  },
];
/** Entri versi yang belum rilis tidak ikut tampil. Situsnya dibangun ulang tiap jam, jadi muncul sendiri sesudah waktunya. */
const tayang = (u) => Date.parse(u.waktu) <= Date.now();

export default {
  // Halaman /update/, /panduan/, dan /karakter/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Jadwal 1.6, Aturan Banner & Fons", "1.6 Schedule, Banner Rules & Fons"),
    update: t(
      "Semua versi Neverness to Everness sejak rilis April 2026: karakter baru, board yang kembali, cerita, dan fitur. Diringkas dari catatan update resminya.",
      "Every Neverness to Everness version since the April 2026 release: new characters, returning boards, stories and features. From the official patch notes.",
    ),
    panduan: t(
      "Jadwal versi 1.6, jaminan 90 roll, bahan untuk Nitsa, kapan kode baru keluar, City Tycoon, dan pegawai kafe terbaik.",
      "The version 1.6 schedule, the 90-roll guarantee, materials for Nitsa, when new codes appear, City Tycoon and café staff.",
    ),
  },
  diperbarui: "2026-12-22T10:03:33Z",
  gambarAtas: { src: "/assets/catatan/nte-atas.webp", besar: "/assets/catatan/nte-atas-1200.webp", lebar: 768, tinggi: 432 },
  gambarMilik: "Hotta Studio",
  ringkas: t(
    "Neverness to Everness (NTE) adalah RPG open-world di kota Hethereau dari Hotta Studio, dan kamu jadi Anomaly Hunter tanpa lisensi. Gamenya dibuka 29 April 2026 untuk Android, iOS, PC, Mac, dan PS5. Versi baru datang tiap enam minggu, dan kode dari siaran pratinjaunya cuma berlaku beberapa hari.",
    "Neverness to Everness (NTE) is an open-world RPG by Hotta Studio set in the city of Hethereau, where you play an unlicensed Anomaly Hunter. It launched on 29 April 2026 for Android, iOS, PC, Mac and PS5. A new version arrives every six weeks, and the codes from its preview stream only last a few days.",
  ),
  mendatang: [
    {
      sampai: "2026-12-22T21:59:00Z",
      id: ["Board Exe dan Chaos sampai 23 Desember, 04.59 WIB", "Tukar juga hadiah kosmetik di halaman Readout Perks dan Fogshroud Perks sebelum itu. Event versi 1.5 juga selesai di jam yang sama."],
      en: ["The Exe and Chaos boards end on 22 December, 21:59 UTC", "Claim their cosmetics on the Readout Perks and Fogshroud Perks pages before then. Version 1.5 events end at the same time."],
    },
    {
      sampai: "2026-12-23T03:00:00Z",
      id: ["Versi 1.6 dibuka 23 Desember, sekitar 10.00 WIB", "Maintenance mulai 05.00 WIB, dan kompensasinya Annulith ×600. Di hari rilis biasanya ada satu kode baru, jadi cek lagi halaman ini."],
      en: ["Version 1.6 opens on 23 December, around 03:00 UTC", "Maintenance starts on 22 December at 22:00 UTC, with Annulith ×600 as compensation. Release days usually bring one new code, so check this page again."],
    },
    {
      sampai: "2027-01-12T21:59:00Z",
      id: ["Board Nitsa dan Iroi, 23 Desember sampai 13 Januari", "Board karakternya Theory of Fluidity dan The Lifeline, dengan hitungan jaminan yang sama. Arc e8=Q# dan The Wrong Gate ada di board terpisah, Endgame Special dan Dreamgate Special, sampai jam yang sama."],
      en: ["The Nitsa and Iroi boards, 23 December to 12 January", "The character boards are Theory of Fluidity and The Lifeline, which share one guarantee count. The Arcs e8=Q# and The Wrong Gate have their own boards, Endgame Special and Dreamgate Special, until the same time."],
    },
    {
      sampai: "2027-02-02T21:59:00Z",
      id: ["Board Ellie dan Zankou, 13 Januari sampai 3 Februari", "The Paradox of Puppetry dan Alluring Shadows. Versi 1.6 selesai bersama kedua board ini."],
      en: ["The Ellie and Zankou boards, 13 January to 2 February", "The Paradox of Puppetry and Alluring Shadows. Version 1.6 ends together with them."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Tukarkan di dalam game: buka menu (ESC), tekan tombol tiga titik, lalu Redeem Code. Kalau ditolak, biasanya kodenya sudah habis, karena kode dari siaran pratinjau cuma berlaku 2 sampai 4 hari.",
    "Redeem in the game: open the menu (ESC), press the three-dot button, then Redeem Code. If a code is rejected it has usually expired, because codes from a preview stream only last 2 to 4 days.",
  ),
  // Halaman /karakter/ (lib/halaman-game.mjs).
  karakter: {
    topik: t("Riwayat Banner, Bahan Upgrade & Hadiah Bond", "Banner History, Materials & Bond Gifts"),
    ket: t(
      "Semua 28 karakter NTE: cara mendapatkannya, kapan terakhir dapat banner, bos yang menjatuhkan bahannya, dan hadiah Bond termurah.",
      "All 28 NTE characters: how to get them, when they last had a banner, which bosses drop their materials, and the cheapest Bond gifts.",
    ),
    tabel: [
      {
        judul: t("Semua karakter dan cara mendapatkannya", "Every character and how to get them"),
        ket: t(
          "Urut dari yang terbaru. Karakter limited cuma ada di board dengan namanya sendiri. Nitsa mulai 23 Desember dan Ellie mulai 13 Januari.",
          "Newest first. Limited characters are only on their own board. Nitsa arrives on 23 December and Ellie on 13 January.",
        ),
        kolom: { id: ["Karakter", "Kelas", "Attribute", "Arc", "Dari"], en: ["Character", "Class", "Attribute", "Arc", "From"] },
        data: { id: karakter("id"), en: karakter("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Riwayat banner karakter limited", "Banner history of limited characters"),
        ket: t(
          "Dari pengumuman resminya, termasuk jadwal versi 1.6. Tanggalnya UTC+8. Sejauh ini tiap karakter kembali 16 sampai 23 minggu sesudah debutnya, dan urutannya hampir sama dengan urutan rilis. Yang belum pernah kembali: Linko, Blackbird, Akane Rin, Elyms, dan Exe.",
          "From the official notices, including the version 1.6 schedule. Dates are UTC+8. So far every character has come back 16 to 23 weeks after their debut, mostly in release order. Not back yet: Linko, Blackbird, Akane Rin, Elyms and Exe.",
        ),
        kolom: { id: ["Karakter", "Board", "Board terakhir", "Pertama", "Kali", "Arc limited"], en: ["Character", "Board", "Last board", "First", "Times", "Limited Arc"] },
        data: BOARD, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Bahan upgrade tiap karakter", "Upgrade materials for each character"),
        ket: t(
          "Nama di luar kurung adalah bosnya, dan di dalam kurung bahannya. Bahan musuh dan kartu skill punya tiga tingkat; yang ditulis adalah keluarga bahannya dan kartu tingkat tertinggi. Datanya dari wiki komunitas. Bahan skill Ellie baru keluar di versi 1.6.",
          "The name outside the brackets is the boss, and the one inside is the material. Enemy drops and skill cards come in three tiers; the table lists the drop family and the top card. Data from the community wiki. Ellie's skill material is new in version 1.6.",
        ),
        kolom: { id: ["Karakter", "Anomaly Hunt", "Bahan musuh", "Kartu skill", "Anomaly Pilgrimage"], en: ["Character", "Anomaly Hunt", "Enemy drops", "Skill card", "Anomaly Pilgrimage"] },
        data: BAHAN, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Hadiah 400 Bond termurah", "The cheapest 400-Bond gifts"),
        ket: t(
          "Dari daftar pemain di Discord resminya, per versi 1.4 (24 Oktober 2026). Elyms, Exe, Nitsa, dan Ellie belum ada di daftar itu. BC = Bridge Crossings, MD = Miguel District, IT = Illusion Town, NH = New Herland.",
          "From a player's list on the official Discord, as of version 1.4 (24 October 2026). It does not cover Elyms, Exe, Nitsa or Ellie. BC = Bridge Crossings, MD = Miguel District, IT = Illusion Town, NH = New Herland.",
        ),
        kolom: { id: ["Karakter", "Hadiah", "Fons", "Toko"], en: ["Character", "Gift", "Fons", "Shop"] },
        data: { id: HADIAH.map(([a, b, c, d]) => [a, b, Number(c).toLocaleString("id-ID"), d]), en: HADIAH.map(([a, b, c, d]) => [a, b, Number(c).toLocaleString("en-US"), d]) },
        ikon: { url: potret, kolom: [0] },
      },
    ],
    sumber: {
      url: "https://discord.gg/nte",
      id: ["Tanggal board dari situs resminya, data karakter dan bahan dari wiki komunitas, dan hadiah Bond dari nte-guides di", "Discord resmi NTE"],
      en: ["Board dates come from the official website, character and material data from the community wiki, and Bond gifts from nte-guides on the", "official NTE Discord"],
    },
  },
  angka: [
    {
      judul: t("Jadwal event versi 1.6", "Version 1.6 event schedule"),
      ket: t("Dari patch notes resmi 21 Desember dan rangkuman siaran pratinjau 9 Desember. Kecuali yang ditulis jam server, semuanya selesai pukul 04.59 WIB.", "From the official patch notes of 21 December and the recap of the 9 December preview stream. Unless it says server time, everything ends at 21:59 UTC."),
      baris: [
        { nama: "Circle Gifts", id: "10 Solid Dice dari 7 hari login: 1, 1, 2, 1, 1, 1, lalu 3.", en: "10 Solid Dice from 7 days of logging in: 1, 1, 2, 1, 1, 1, then 3." },
        { nama: "Stamina Recharge", id: "28 Desember sampai 11 Januari, jam server. City Stamina bernilai dobel di kegiatan Hethereau Hobbies.", en: "28 December to 11 January, server time. City Stamina counts double in Hethereau Hobbies activities." },
        { nama: "Anomaly Rumble", id: "23 Desember sampai 3 Februari. Kumpulkan Dazzling Card, lalu tukar di Event Shop dengan Annulith, Fabricated Dice, Fons, Floe Cinema Ticket, Elite Hunter Guide, dan Chaotic Dye. Menang satu challenge match memberi title Apex Hunter.", en: "23 December to 2 February. Earn Dazzling Cards and trade them in the Event Shop for Annulith, Fabricated Dice, Fons, Floe Cinema Tickets, Elite Hunter Guides and Chaotic Dye. Winning one challenge match unlocks the title Apex Hunter." },
        { nama: "Shadows of the Past", id: "23 Desember sampai 3 Februari. Event bertarung yang mengulang musuh lama. Hadiahnya Annulith, Floe Cinema Ticket, Fons, Elite Hunter Guide, dan Chaotic Dye.", en: "23 December to 2 February. A combat event that brings back past enemies. It gives Annulith, Floe Cinema Tickets, Fons, Elite Hunter Guides and Chaotic Dye." },
        { nama: "Camp & Roam Mystery Boxes", id: "23 Desember sampai 3 Februari. Dibuka dengan Fons atau Annulith, dan harganya naik tiap kotak. Semuanya ada 15 kotak, termasuk kendaraan OFFLINE dan Miracle Float.", en: "23 December to 2 February. Opened with Fons or Annulith, and each box costs more than the last. There are 15 in total, including the OFFLINE and Miracle Float vehicles." },
        { nama: "Zero's Companion - Pukaland Edition", id: "31 Desember sampai 3 Februari. Selesaikan Companion Quest, lalu klaim hadiahnya di Zero's Companion, Target Rewards: Annulith, Fons, Elite Hunter Guide, Colorless Dye, dan Beetle Coin.", en: "30 December to 2 February. Complete Companion Quests, then claim the rewards under Zero's Companion, Target Rewards: Annulith, Fons, Elite Hunter Guides, Colorless Dye and Beetle Coins." },
        { nama: "Muted Circle", id: "31 Desember sampai 14 Januari, jam server. Special Route berikutnya di Beyond the Rails, sesudah Heartforge Circle.", en: "31 December to 14 January, server time. The next Special Route in Beyond the Rails, after Heartforge Circle." },
        { nama: "Dvořák Super Cup", id: "13 Januari sampai 3 Februari. Balap sepeda.", en: "13 January to 2 February. A bicycle race." },
        { nama: "Pixel Surge", id: "18 sampai 25 Januari, jam server. Hadiah dobel saat memakai Character Pixel di empat tempat farming, termasuk Bubble Can Factory dan Rabbit Hole.", en: "18 to 25 January, server time. Double rewards for spending Character Pixels in four farming spots, including Bubble Can Factory and Rabbit Hole." },
        { nama: "Teatime Treasure Hunt", id: "21 Januari sampai 3 Februari.", en: "20 January to 2 February." },
      ],
    },
    {
      judul: t("Cara kerja Limited Board", "How the Limited Board works"),
      ket: t("Aturannya dari pengumuman resmi, dan persentasenya dari wiki komunitas.", "The rules come from the official notices, and the percentages from the community wiki."),
      baris: [
        { nama: t("Jaminan 90 roll", "The 90-roll guarantee"), id: "Kalau 89 roll belum memberi karakter S-class di board itu, roll ke-90 pasti memberinya. Jaminannya untuk karakter di board itu, bukan S-class acak.", en: "If 89 rolls have not given you the featured S-class character, the 90th does. The guarantee is for the character on that board, not a random S-class." },
        { nama: t("Mulai roll ke-71", "From roll 71"), id: "Sesudah 70 roll tanpa hasil, board berubah jadi Modified, dan peluangnya naik dari 0,99% ke 19,59% per roll.", en: "After 70 rolls without a hit the board becomes Modified, and the rate rises from 0.99% to 19.59% per roll." },
        { nama: t("Biaya paling mahal", "The highest cost"), id: "Satu roll memakai 1 Solid Dice, atau 160 Annulith. Jadi 90 roll sama dengan 14.400 Annulith.", en: "One roll uses 1 Solid Dice, or 160 Annulith. So 90 rolls come to 14,400 Annulith." },
        { nama: t("Hitungannya terbawa", "The count carries over"), id: "Semua Limited Board berbagi hitungan jaminan yang sama, jadi roll di board lama tidak hangus.", en: "All Limited Boards share the same guarantee count, so rolls on an old board are not lost." },
        { nama: "Skin Perks", id: "Glider, livery, dan outfit bisa diklaim di 50, 120, dan 200 roll. Hitungan ini terpisah untuk tiap board, tapi tersimpan sampai board bernama sama kembali.", en: "The glider, livery and outfit can be claimed at 50, 120 and 200 rolls. This count is separate for each board, but it is kept until a board with the same name returns." },
        { nama: "Strange Encounters", id: "Board standar. Dalam 50 roll pertama kamu bisa memilih satu dari Baicang, Daffodill, Fadia, Hathor, Jiuyuan, atau Sakiri, dan lima 10× Roll pertama cuma butuh 8 Fabricated Dice.", en: "The standard board. Within your first 50 rolls you can pick one of Baicang, Daffodill, Fadia, Hathor, Jiuyuan or Sakiri, and the first five 10x Rolls only cost 8 Fabricated Dice." },
      ],
    },
    {
      judul: t("Bahan untuk Nitsa", "Materials for Nitsa"),
      ket: t("Untuk level 80 dan semua skill level 10. Jumlahnya dihitung seorang pemain sebelum Nitsa rilis, 14 Desember 2026.", "For level 80 and every skill at level 10. The amounts were worked out by a player before Nitsa's release, on 14 December 2026."),
      baris: [
        { nama: "Hollowflower Seeds", id: "35, dari Amber Broodmother di Anomaly Pilgrimage. Mulai dari ini, karena Anomaly Pilgrimage cuma bisa 3 kali seminggu.", en: "35, from Amber Broodmother in Anomaly Pilgrimage. Start here, because you can only do 3 Anomaly Pilgrimages a week." },
        { nama: "Nest Guard Fragment", id: "86, dari Nestbound Bird di Anomaly Hunt.", en: "86, from Nestbound Bird in Anomaly Hunt." },
        { nama: "Delusions", id: "57 Suspended, 58 Yearning, dan 79 Transcendent, dari musuh biasa.", en: "57 Suspended, 58 Yearning and 79 Transcendent, from regular enemies." },
        { nama: t("Kartu skill", "Skill cards"), id: "40 Synchronicity of Thought, 42 Resonance of Faith, dan 65 Heart-Racing Night.", en: "40 Synchronicity of Thought, 42 Resonance of Faith and 65 Heart-Racing Night." },
        { nama: t("Lainnya", "The rest"), id: "Sekitar 3.966.250 Beetle Coin dan 325 Elite Hunter Guide.", en: "About 3,966,250 Beetle Coins and 325 Elite Hunter Guides." },
      ],
    },
    {
      judul: t("Kapan kode baru keluar", "When new codes come out"),
      ket: t("Dihitung dari semua kode di channel gift-code Discord resminya, April sampai Desember 2026.", "Worked out from every code in the gift-code channel on the official Discord, April to December 2026."),
      baris: [
        { nama: t("Siaran pratinjau", "Preview streams"), id: "3 kode dengan total 300 Annulith, 11 sampai 14 hari sebelum versi baru. Sejak versi 1.4 berlaku 4 hari, sebelumnya cuma 2 hari.", en: "3 codes worth 300 Annulith in total, 11 to 14 days before a new version. Since version 1.4 they last 4 days, and before that only 2." },
        { nama: t("Hari rilis versi", "Version release day"), id: "1 kode berisi 30 Annulith di hari rilis versi 1.1, 1.2, 1.4, dan 1.5. Jadi cek lagi tanggal 23 Desember.", en: "1 code with 30 Annulith on the release day of versions 1.1, 1.2, 1.4 and 1.5. So check again on 23 December." },
        { nama: t("Siaran berikutnya", "The next stream"), id: "Belum diumumkan. Kalau jaraknya sama seperti tiga versi terakhir, sekitar 20 Januari.", en: "Not announced yet. If it follows the last three versions, around 20 January." },
        { nama: t("Kode berkuota", "Codes with limited stock"), id: "Sekali saja sejauh ini: NTENIGHT1021 pada 21 Oktober, yang bisa habis sebelum tanggalnya.", en: "Only once so far: NTENIGHT1021 on 21 October, which could run out before its end date." },
      ],
    },
    {
      judul: t("City Tycoon: level yang penting", "City Tycoon: the levels that matter"),
      ket: t("Angka Fons adalah total yang dibutuhkan, dari wiki komunitas per Juni 2026. Versi 1.4 membuat Fons-nya terkumpul lebih cepat.", "The Fons figure is the running total you need, from the community wiki as of June 2026. Version 1.4 made Fons add up faster."),
      baris: [
        { nama: "Lv. 4", id: "200.200 Fons. The Cafe by Origen terbuka, sumber Fons pasif utamanya.", en: "200,200 Fons. Unlocks The Cafe by Origen, the main source of passive Fons." },
        { nama: "Lv. 6", id: "455.000 Fons. Hunter Exchange terbuka, tempat menukar Fons dengan Annulith dan bahan upgrade.", en: "455,000 Fons. Unlocks the Hunter Exchange, where Fons buys Annulith and upgrade materials." },
        { nama: "Lv. 10", id: "1.510.600 Fons. Pink Paws Heist terbuka.", en: "1,510,600 Fons. Unlocks Pink Paws Heist." },
        { nama: "Lv. 18", id: "5.332.600 Fons. Kamu dapat Chiz, karakter S-class, gratis.", en: "5,332,600 Fons. You get Chiz, an S-class character, for free." },
        { nama: "Lv. 21", id: "6.788.600 Fons. Contemplative Cat, Arc khas Chiz.", en: "6,788,600 Fons. Contemplative Cat, Chiz's signature Arc." },
        { nama: "Lv. 45", id: "34.998.600 Fons. Level tertinggi, dan Chiz jadi Awakening penuh.", en: "34,998,600 Fons. The top level, with Chiz fully awakened." },
      ],
    },
    {
      judul: t("The Cafe by Origen: pegawai dan cabang", "The Cafe by Origen: staff and branches"),
      ket: t("Urutan pegawainya pendapat seorang pemain di Discord resminya, per versi 1.4, jadi Elyms dan Exe belum dinilai. Biaya cabangnya dari wiki.", "The staff order is one player's opinion on the official Discord, as of version 1.4, so Elyms and Exe are not rated. Branch costs come from the wiki."),
      baris: [
        { nama: t("Pegawai utama", "Best staff"), id: "Aurelia, Haniel, Edgar, Sakiri, Lacrimosa, Shinku, Iroi, Linko, dan Akane Rin.", en: "Aurelia, Haniel, Edgar, Sakiri, Lacrimosa, Shinku, Iroi, Linko and Akane Rin." },
        { nama: t("Pengisi slot sisa", "To fill the rest"), id: "Daffodill, Skia, Chiz, atau Baicang. Nanally, Mint, dan Adler cuma kalau belum ada yang lain.", en: "Daffodill, Skia, Chiz or Baicang. Use Nanally, Mint and Adler only if you have no one else." },
        { nama: "Life Skill", id: "Naikkan dulu Life Skill pegawainya. Tanpa itu, bonus Fons-nya tidak jalan.", en: "Raise your staff's Life Skills first. Without them the Fons bonus does not work." },
        { nama: t("Batas simpanan", "Storage limit"), id: "Kafe berhenti menghasilkan sesudah 72 jam, jadi ambil Fons-nya paling lambat tiap 3 hari.", en: "The café stops earning after 72 hours, so collect at least every 3 days." },
        { nama: t("Lima cabang", "Five branches"), id: "Terbuka di Management Level 1, 5, 10, 17, dan 25, dengan biaya 5.000, 20.000, 40.000, 75.000, dan 100.000 Fons.", en: "They open at Management Level 1, 5, 10, 17 and 25, for 5,000, 20,000, 40,000, 75,000 and 100,000 Fons." },
      ],
    },
    {
      judul: t("Menghemat dan mencari Fons", "Saving and finding Fons"),
      ket: t("Gold Pass dan Gold Clash dari pengumuman resmi. Sisanya hasil percobaan pemain di Discord resminya, September dan Oktober 2026.", "The Gold Pass and Gold Clash come from official notices. The rest was tested by players on the official Discord in September and October 2026."),
      baris: [
        { nama: "Pukaland Gold Pass", id: "Tukar Puka Star di Puka Exchange Shop. Semua wahana Pukaland jadi 90% lebih murah, selamanya.", en: "Trade Puka Stars at the Puka Exchange Shop. Every Pukaland attraction becomes 90% cheaper, for good." },
        { nama: t("Mesin capit Pukaland", "The Pukaland claw machine"), id: "Sekali main 5.000 Fons, dan isinya hadiah 400 Bond untuk Shinku, Mint, Haniel, dan Edgar. Beli langsung harganya sampai 12.000.", en: "One try costs 5,000 Fons, and it holds 400-Bond gifts for Shinku, Mint, Haniel and Edgar. Buying one costs up to 12,000." },
        { nama: t("Isi Wallet", "What wallets hold"), id: "Dari sekitar 400 Wallet: 49% berisi 100 Fons, 44% berisi 500, 6% berisi 1.000, dan 1% berisi 35.000.", en: "Out of about 400 wallets, 49% held 100 Fons, 44% held 500, 6% held 1,000 and 1% held 35,000." },
        { nama: "Gold Clash", id: "Event berkala yang membuat Fons dari Pink Paws Heist jadi dobel. Simpan City Stamina untuk event seperti ini.", en: "A recurring event that doubles the Fons from Pink Paws Heist. Save City Stamina for events like this." },
      ],
    },
  ],
  panduan: {
    judul: t("Peta, alat, dan panduan buatan pemain", "Maps, tools and guides made by players"),
    ket: t("Dibagikan di Discord resminya. Semuanya dalam bahasa Inggris, kecuali panduan kafe yang berbahasa Spanyol.", "Shared on the official Discord. All in English, except the café guide, which is in Spanish."),
    daftar: [
      { nama: "Pink Paws Heist Interactive Map", oleh: "яє∂яυмgνя", waktu: "2026-11", url: "https://ntestoryness.com/heist-map", id: "denah seluruh bank, dengan pintu terkunci, teleporter, dan rute patroli musuh", en: "a blueprint of the whole bank, with locked doors, teleporters and enemy patrol routes" },
      { nama: "Ghroth Island Interactive Map", oleh: "яє∂яυмgνя & xWinG", waktu: "2026-12", url: "https://ntestoryness.com/hethereau/ghroth-island/map", id: "denah penjara Ghroth Island", en: "a map of the Ghroth Island prison" },
      { nama: "NTE Daily", oleh: "Magna.EXE", waktu: "2026-11", url: "https://ntedaily.com/", id: "daftar tugas harian dan mingguan yang bisa dicentang, plus kalender event", en: "a daily and weekly checklist, plus an event calendar" },
      { nama: "NTE City Companion", oleh: "Blackbird's Husband", waktu: "2026-10", url: "https://nte-city-companion.neverness-to-everness.workers.dev/", id: "pencatat semua aktivitas di Hethereau", en: "tracks every activity in Hethereau" },
      { nama: "NTE Team Builder", oleh: "SalmanStarneo", waktu: "2026-11", url: "https://silverneostar.github.io/nte-team-builder/", id: "menyusun tim berdasarkan Esper Cycle", en: "plan teams around the Esper Cycle" },
      { nama: "Filter Guide", oleh: "Rhymescheme", waktu: "2026-05", url: "https://docs.google.com/document/d/1nnDCGycEVQ0FQYi-16P6o-WsqbPJFQ5LycCZn4JHjJA", id: "mencari Module dan Console terbaik dengan filter di dalam game", en: "find your best Modules and Consoles with the in-game filters" },
      { nama: "Nitsa Pre-Farm Guide", oleh: "RedSolus", waktu: "2026-12", url: "https://www.youtube.com/watch?v=o951dwM5JlI", id: "video bahan, Console, dan hadiah Bond untuk Nitsa", en: "a video on materials, Consoles and Bond gifts for Nitsa" },
      { nama: "Elyms & Shinku Team Rotation", oleh: "RedSolus", waktu: "2026-11", url: "https://www.youtube.com/watch?v=4vigQjOLlSY", id: "video urutan serangan tim versi 1.5", en: "a video on version 1.5 team rotations" },
      { nama: "The Strongest Teams in 1.4", oleh: "Sezuna", waktu: "2026-10", url: "https://www.youtube.com/watch?v=XVx5hfC5CZs", id: "video tim terkuat dan pengganti untuk karakter yang belum kamu punya", en: "a video on the strongest teams and stand-ins for characters you lack" },
      { nama: "Riichi Mahjong Beginners Guide", oleh: "Fish", waktu: "2026-08", url: "https://www.youtube.com/watch?v=0kfQLLspHJo", id: "video cara main mahjong di Little Sparrow", en: "a video on how to play mahjong in Little Sparrow" },
      { nama: "NTE Blueprint Archive", oleh: "Hiru", waktu: "2026-08", url: "https://nte-blueprints.pages.dev/", id: "kode Decor Blueprint untuk dekorasi rumah", en: "Decor Blueprint codes for home layouts" },
      { nama: "The Cafe by Origen", oleh: "Yukiteru", waktu: "2026-10", url: "https://discord.com/channels/1224197061889757204/1554422650380750858", id: "menu, dekorasi, dan pegawai kafe, dalam bahasa Spanyol", en: "café menus, décor and staff, in Spanish" },
    ],
  },
  lain: [
    {
      id: ["Pilih server SEA", "Servernya ada empat: Asia, America, Europe, dan SEA. Progresnya tidak dibagi, jadi pilih yang benar sejak awal. Dalam satu server, akun yang sama bisa dipakai di HP, PC, dan PS5."],
      en: ["Choosing a server", "There are four servers: Asia, America, Europe and SEA. Progress is not shared between them, so pick the right one from the start. Within one server, the same account works on phones, PC and PS5."],
    },
    {
      id: ["Login yang beda, akun yang beda", "Akun Google, Facebook, Apple, dan email tidak saling terhubung. Ingat cara login yang pertama kali kamu pakai."],
      en: ["Different logins are different accounts", "Google, Facebook, Apple and email logins are kept separate. Remember which one you used first."],
    },
    {
      id: ["Ukuran di PC", "Butuh minimal 60 GB kosong, dan sementara 60 GB lagi saat pemasangan. Mulai versi 1.6, pilih Resource Tier \"HD\" di launcher supaya ukurannya lebih kecil."],
      en: ["Size on PC", "You need at least 60 GB free, plus another 60 GB for a while during installation. From version 1.6, choose the \"HD\" Resource Tier in the launcher to take up less space."],
    },
    {
      id: ["Karakter gratis berikutnya", "Sinclair, karakter gratis baru, sudah diumumkan untuk update mendatang. Tanggalnya belum ada."],
      en: ["The next free character", "Sinclair, a new free character, has been announced for a future update. There is no date yet."],
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/nte",
    id: ["Diringkas dari catatan update di situs resminya. Pengumuman terbarunya ada di", "Discord resmi NTE"],
    en: ["Summarised from the patch notes on the official website. The latest announcements are on the", "official NTE Discord"],
  },
  update: UPDATE.filter(tayang),
  terjadwal: UPDATE.filter((u) => !tayang(u)), // cuma dibaca bot (worker/src/entri-update.mjs), supaya updatenya tak ditulis dua kali
  gambar: [],
};
