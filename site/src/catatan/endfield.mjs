// Catatan KodeGG untuk Arknights: Endfield. Bahan: pengumuman resmi dalam bahasa Inggris dan Indonesia (endfield.gryphline.com/en-us/news/<nomor> dan
// /id-id/news/<nomor>; isinya JSON publik di web-news.gryphline.com/api/bulletin/<nomor>?lang=…&code=arknights_endfield_official), terutama Catatan Pembaruan
// Versi 8907, 0751, 0758, 5200, 5208, 9560, 0740, pengumuman tiap banner, dan DEV Comm. Rate, jaminan, Headhunt Biasa, dan Cakrawala Baru dilengkapi dari wiki
// Fandom gamenya (halaman Headhunt, 18 Mar 2026). Dibaca 23 Des 2026. endfield.wiki.gg melarang bot AI di robots.txt: tidak dibaca, jangan dipakai.
// Data operator dan banner: endfield-karakter.mjs. Nama cerita, area, event, dan mode memakai nama resmi di tiap bahasa, bukan terjemahan sendiri.
// Tak ada yang diuji di dalam game. Jadwal resminya "server time" (Asia UTC+8, Americas/Europe UTC-5); versi Indonesia memakai jam server Asia dalam WIB.
//
// Version 2.0 The Pallid's End: DEV Comm /news/3821, 30 Des 2026 02.30 UTC. Versi Indonesianya masih berbahasa Inggris, jadi istilahnya tidak diterjemahkan.
//
// Tiap versi baru (sekitar 6 minggu): entri update, baris K/BANNER, jadwal, dan art dari catatan pembaruannya. Sebelum 2.0 versinya tidak bernomor, jadi kuncinya nama pendek.
import { banner, JENIS_ID, karakter, operator, potret } from "./endfield-karakter.mjs";

const t = (id, en) => ({ id, en });
/** Pengumuman yang sama ada dalam dua bahasa. */
const berita = (no) => ({ id: `https://endfield.gryphline.com/id-id/news/${no}`, en: `https://endfield.gryphline.com/en-us/news/${no}` });

/** Satu versi: kunci gambar, tanggal (server Asia dibuka 04.00 UTC), nomor berita, judul dan ringkasan, operator baru dan rerun, senjata 6★ baru, area, sisanya baris biasa. */
const versi = (kunci, tgl, no, judul, ket, { kode = [], baru = [], rerun = [], senjata = [], area, id = [], en = [], jam = "04:00", awalan = ["Versi", "Version"] }) => {
  const daftar = (a, l) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")}${a.length > 2 && l === "id" ? "," : ""} ${l === "id" ? "dan" : "and"} ${a.at(-1)}`);
  const isi = (l, lain, i) => [
    ...baru.map((n) => { const [, b, k, e] = operator(n); return l === "id" ? `Operator ${b}★ baru: ${n} (${k} - ${e})` : `New ${b}★ operator: ${n} (${k} - ${e})`; }),
    ...(rerun.length ? [`${l === "id" ? "Rerun di Headhunt RE-Faktor" : "Reruns in RE-Factor Headhunting"}: ${daftar(rerun, l)}`] : []),
    ...(senjata.length ? [`${l === "id" ? "Senjata 6★ baru" : senjata.length > 1 ? "New 6★ weapons" : "New 6★ weapon"}: ${daftar(senjata.map(([n, j]) => `${n} (${l === "id" ? JENIS_ID[j] : j})`), l)}`] : []),
    ...(area ? [`${l === "id" ? "Area baru" : / and /.test(area[1]) ? "New areas" : "New area"}: ${area[i]}`] : []),
    ...lain,
  ];
  const nama = (i) => (awalan[i] ? `${awalan[i]} ${judul[i]}` : judul[i]);
  return {
    waktu: `${tgl}T${jam}:00Z`, besar: true, kode, url: berita(no),
    gambar: {
      src: `/assets/catatan/endfield/${kunci}.webp`, besar: `/assets/catatan/endfield/${kunci}-1200.webp`, lebar: 768, tinggi: 432,
      id: `Gambar resmi Arknights: Endfield, ${judul[0]}`, en: `Official art for Arknights: Endfield, ${judul[1]}`,
    },
    id: [nama(0), ket[0]], en: [nama(1), ket[1]],
    rincian: { id: isi("id", id, 0), en: isi("en", en, 1) },
  };
};

const UPDATE = [
  versi("dunia-jamur-2", "2026-12-16", "0733", ["Dunia Jamur, paruh kedua", "World o'Shrooms, second half"],
    ["Rossi kembali lewat banner Mustika Merah, dan Mimino bisa diambil gratis dengan potensi maks.", "Rossi returns in the Precious Scarlet banner, and Mimino is free at max potential."], {
      rerun: ["Rossi"], awalan: ["", ""],
      id: ["Gratis: Mimino dan senjata 5★ Star of Tomorrow, keduanya potensi maks, dari Penjaga Pekerja: Presensi", "Event tantangan BANGKIT! MEGAARENA!: Oroberyl ×1.200", "Permainan Penuh Keajaiban Wortel Hoki: Oroberyl ×1.000", "Gema Perang masuk Musim Kewaspadaan, dengan 3 stage baru: Oroberyl ×300"],
      en: ["Free: Mimino and the 5★ weapon Star of Tomorrow, both at max potential, from Workers' Guards: Roll Call", "Challenge event RISE! MEGA ARENA!: Oroberyl ×1,200", "Lucky Carrot's Games of Wonder: Oroberyl ×1,000", "Echoes of War enters the Season of Wariness with 3 new stages: Oroberyl ×300"],
    }),
  versi("dunia-jamur", "2026-11-25", "0740", ["Menjumpaimu di Dunia Jamur", "Meeting You in the World o'Shrooms"],
    ["Kay bergabung, Bendungan Lama terbuka di Wuling, dan Gilberta kembali lewat Headhunt RE-Faktor.", "Kay joins, the Old Dam opens in Wuling, and Gilberta returns through RE-Factor Headhunting."], {
      baru: ["Kay", "Mimino"], rerun: ["Gilberta"], senjata: [["Sweet Deal", "Polearm"], ["Raid Comet", "Polearm"]], area: ["Wuling - Bendungan Lama", "Wuling - Old Dam"],
      id: ["Misi Eksplorasi: Jamur Raksasa di Depan Mata", "Mode baru: Rekonstruksi Zona Eksklusi, terbuka sesudah misi Membangun Kembali Rumah II", "Gameplay baru di Bendungan Lama: Wafel Terbang", "Monumen Umbra: seri spesial Tiran Dipersenjatai", "Cairan Penyempurna Origo Mk I menjamin penyempurnaan gear Wuling kualitas emas berhasil", "Alat Game mendapat Pilihan Tim Cerdas dan Panduan Build Cerdas", "Kompensasi: Oroberyl ×900 untuk pemeliharaan dan Oroberyl ×900 untuk perbaikan bug"],
      en: ["Exploration Mission: Giga-Shroom Up Close", "New mode: Exclusion Zone Rebuilding, unlocked after the mission Rebuilding a Home II", "New gameplay at the Old Dam: Waffle Piloting", "Umbral Monument: the special series Despot Weaponized", "Origo-Artificing Fluid Mk Ⅰ guarantees that artificing gold Wuling gear succeeds", "Game Tools get Smart Team Picks and Smart Build Guide", "Compensation: Oroberyl ×900 for the maintenance and Oroberyl ×900 for bug fixes"],
    }),
  versi("suaka-tinta", "2026-10-15", "9560", ["Suaka Tinta", "Sanctuary of Ink"],
    ["Si dan Argent Flow bergabung, cerita utama berlanjut, dan game ini dirilis di Steam pada hari yang sama.", "Si and Argent Flow join, the main story continues, and the game comes out on Steam the same day."], {
      kode: ["ENDFIELDSTEAM"], baru: ["Si", "Argent Flow"], rerun: ["Tangtang"], senjata: [["Jade Vessel", "Greatsword"], ["Lunar Calling", "Sword"], ["Long Heritage", "Greatsword"], ["Complexed Industry", "Sword"]], area: ["Wuling - Lukisan Si", "Wuling - Si's Painting"],
      id: ["Cerita utama sampai Bab II Proses VIII: Melukis dengan Tinta Baru", "Event tantangan Kontrak Kontingensi: Operasi Eksperimen Indigo: Oroberyl ×2.000", "Dapur Membara Yuanyuan: Oroberyl ×1.000", "Fitur baru: Mesin Tani Otomatis dan Bagan Gear", "Obat Sanity OBW yang kedaluwarsa sekarang otomatis dipakai"],
      en: ["Main story up to Chapter II Process VIII: Paint with Fresh Ink", "Challenge event Contingency Contract: Indigo Experimental Operation: Oroberyl ×2,000", "Yuanyuan's Blazing Stoves: Oroberyl ×1,000", "New features: Auto-Farmer and Gear Plan", "Expired LTO Sanity Meds are now used automatically"],
    }),
  versi("angin-salju", "2026-09-02", "5208", ["Dimensi Mimpi Angin dan Salju", "Dreamscape of Wind and Snow"],
    ["Typhoeus bergabung, dua area bersalju terbuka, dan Headhunt RE-Faktor untuk rerun mulai dipakai.", "Typhoeus joins, two snowy areas open, and RE-Factor Headhunting for reruns begins."], {
      baru: ["Typhoeus", "Purrchena"], rerun: ["Yvonne"], senjata: [["Umbra of Frigid Eventide", "Arts Unit"], ["Suffering's End", "Arts Unit"]], area: ["Hutan Salju dan Suiming di Wuling", "Snowy Forest and Suiming in Wuling"],
      id: ["Gratis saat itu: Purrchena, Token Purrchena ×5, dan senjata 5★ Dessert Moment ×6 dari Feline Besar Gemas! RAWR!", "Event tantangan Ujian Busur: Oroberyl ×1.200", "Halang Rintang Pelari: Oroberyl ×1.200", "Dukungan AIC: Serangan Lung Gembul: Oroberyl ×1.600", "Fitur baru: Gambaran Umum Progresi, untuk melihat bahan tiap operator dan senjata"],
      en: ["Free at the time: Purrchena, Purrchena's Token ×5 and the 5★ weapon Dessert Moment ×6 from Purry Big Feline! RAWR!", "Challenge event Trial of the Bow: Oroberyl ×1,200", "Runners' Steeplechase: Oroberyl ×1,200", "AIC Support: Chubby Lung Attacks: Oroberyl ×1,600", "New feature: Progression Overview, which lists the materials for every operator and weapon"],
    }),
  versi("kepulangan", "2026-07-16", "5200", ["Kepulangan", "Homecoming"],
    ["Versi setengah tahun, dengan Arcane, Liino, hadiah perayaan besar, dan mode permanen Gema Perang.", "The half-year version, with Arcane, Liino, big celebration gifts and the permanent mode Echoes of War."], {
      baru: ["Arcane", "Liino"], senjata: [["Type 42: Solemn Phalanx", "Arts Unit"], ["Bedazzling Night Debut", "Polearm"], ["Farsight", "Sword"], ["Junction Point", "Arts Unit"], ["Golden Age", "Polearm"]], area: ["Terusan Yinglung dan Zona Eksklusi Wuling Utara", "Yinglung Pass and North Wuling Exclusion Zone"],
      id: ["Cerita utama sampai Bab II Proses VII: Matahari Masih Saja Terbenam", "Gratis saat itu: Oroberyl ×3.000 dan senjata 6★ Farsight dari Persembahan atas Pertemanan", "Mode permanen baru: Gema Perang, dengan musim yang berganti", "Aktivitas permanen baru: Buka Lebih Awal Misi Utama: Wuling", "Fitur baru: Bursa Talosite dan Transmutasi"],
      en: ["Main story up to Chapter II Process VII: Stubbornly Lingers the Setting Sun", "Free at the time: Oroberyl ×3,000 and the 6★ weapon Farsight from Tribute of Companionship", "New permanent mode: Echoes of War, with rotating seasons", "New permanent activity: Main Mission Early Unlock: Wuling", "New features: Talosite Exchange and Transmute"],
    }),
  versi("sketsa-pusaka", "2026-06-05", "0758", ["Sketsa Pusaka yang Hilang", "Sketches of Lost Heirlooms"],
    ["Mi Fu dan Camille bergabung, Lembah Benteng Pedang terbuka, dan Kontrak Kontingensi hadir pertama kali.", "Mi Fu and Camille join, Sword Vault Dale opens, and Contingency Contract appears for the first time."], {
      baru: ["Mi Fu", "Camille"], senjata: [["Amaranthine Tassel", "Greatsword"], ["Phantom Pain", "Greatsword"], ["Blessing of Lustrous Carmine", "Polearm"], ["Beacon of Duty", "Polearm"]], area: ["Wuling - Lembah Benteng Pedang", "Wuling - Sword Vault Dale"],
      id: ["Mode permanen baru: Ujian Ilmu Pedang, yang memberi Surat Saham Wuling", "Event tantangan Kontrak Kontingensi: Operasi Eksperimen Pengapian Ulang", "Fitur baru: Daftar Keinginan Esensi, yang otomatis mengunci esensi yang cocok dengan senjata pilihanmu"],
      en: ["New permanent mode: Trial of Swordmancy, which gives Wuling Stock Bills", "Challenge event Contingency Contract: Re-Ignition Experimental Operation", "New feature: Essence Wishlist, which automatically locks essences that match the weapons you choose"],
    }),
  versi("musim-semi", "2026-04-17", "0751", ["Saat Musim Semi Terbangun", "At the Wake of Spring"],
    ["Zhuang Fangyi bergabung, cerita Wuling berlanjut, dan ada banner spesial berisi empat operator.", "Zhuang Fangyi joins, the Wuling story continues, and a special banner features four operators."], {
      baru: ["Zhuang Fangyi"], senjata: [["Lone Barge", "Arts Unit"], ["Flickers in the Mist", "Arts Unit"]], area: ["Batu Penanda dan Area Uji Coba di Wuling", "Marker Stone and Test Area in Wuling"],
      id: ["Cerita utama sampai Bab II Proses VI: Sependapat, Sepemikiran", "Headhunt Spesial Festival Kegemilangan: Laevatain, Gilberta, Ardelia, dan Pogranichnik", "Event pemula permanen baru: Booster Progresi Operator"],
      en: ["Main story up to Chapter II Process VI: Kindred Souls Who Share a Vision", "Special Headhunting Fest of Brilliance: Laevatain, Gilberta, Ardelia and Pogranichnik", "New permanent beginner event: Operator Progression Booster"],
    }),
  versi("ombak-pasang", "2026-03-12", "8907", ["Perairan Dalam Tua Tiada, Disangkal oleh Ombak Pasang", "Old Deep Water Dies, by Rising Tide It is Denied"],
    ["Update besar pertama, dengan Tangtang, Rossi, dan Kampung Benteng Qingbo di Wuling.", "The first big update, with Tangtang, Rossi and the Qingbo Stockade in Wuling."], {
      baru: ["Tangtang", "Rossi"], senjata: [["Brigand's Calling", "Handcannon"], ["Home Longing", "Handcannon"], ["Lupine Scarlet", "Sword"], ["Glorious Memory", "Sword"]], area: ["Wuling - Kampung Benteng Qingbo", "Wuling - Qingbo Stockade"],
      id: ["Cerita utama sampai Bab II Proses III: Sungai Sumber Hidup Kami", "Aktivitas permanen baru: Persembahan Khusus Pemula, berisi Surat Izin HH Khusus ×10", "Event tantangan: Latihan Bertahan Hidup"],
      en: ["Main story up to Chapter II Process III: 'Twas One River That Gave Us Drink", "New permanent activity: Beginner's Chartered Tribute, with Chartered HH Permit ×10", "Challenge event: Survival Training"],
    }),
  versi("rilis", "2026-01-22", "9574", ["Rilis global", "Global launch"],
    ["Arknights: Endfield dibuka di PlayStation 5, PC, Android, dan iOS, dengan Laevatain sebagai operator limited pertama.", "Arknights: Endfield opens on PlayStation 5, PC, Android and iOS, with Laevatain as the first limited operator."], {
      jam: "03:00", awalan: ["", ""], baru: ["Laevatain", "Gilberta", "Yvonne"],
      id: ["Operator 6★ di Headhunt Biasa: Ember, Lifeng, Ardelia, Last Rite, dan Pogranichnik", "Progres akun yang sama tersambung di semua platform", "Sejak 5 Februari, misi Bab I Proses I: Tembus Kepungan memberi Surat Izin Pemilihan Penetapan ×1"],
      en: ["6★ operators in Basic Headhunting: Ember, Lifeng, Ardelia, Last Rite and Pogranichnik", "Progress on the same account is synced across platforms", "Since 5 February, the mission Chapter Ⅰ Process I: Break the Siege gives Designation Selection Permit ×1"],
    }),
];

export default {
  halaman: {
    topik: t("Aturan Pity, Jadwal Event & Hadiah", "Pity Rules, Event Schedule & Gifts"),
    update: t(
      "Isi tiap versi Arknights: Endfield sejak rilis: operator dan senjata baru, rerun, area baru, dan mode baru.",
      "What came with every Arknights: Endfield version since launch: new operators and weapons, reruns, areas and modes.",
    ),
    panduan: t(
      "Aturan pity Headhunt, jadwal event Dunia Jamur, hadiah gratis yang masih terbuka, dan mode tantangan.",
      "Headhunting pity rules, the World o'Shrooms event schedule, free gifts still open, and challenge modes.",
    ),
  },
  diperbarui: "2026-12-30T05:25:00Z",
  revisi: [
    { waktu: "2026-12-30T05:25:00Z", di: ["panduan"], id: "Ditambah: Version 2.0 rilis 7 Januari, lengkap dengan isinya, hadiah New Version Guide yang harus diambil sebelum itu, dan hadiah ulang tahun pertama.", en: "Added: Version 2.0 launches on 7 January, with what is in it, the New Version Guide rewards to claim before then, and the first anniversary gifts." },
  ],
  gambarAtas: { src: "/assets/catatan/endfield-atas.webp", besar: "/assets/catatan/endfield-atas-1200.webp", lebar: 768, tinggi: 432 },
  gambarMilik: "GRYPHLINE",
  ringkas: t(
    "Arknights: Endfield adalah RPG 3D dari GRYPHLINE yang menggabungkan pertarungan tim dengan membangun pabrik, dibuka 22 Januari 2026. Versi Menjumpaimu di Dunia Jamur berjalan sejak 25 November 2026. Kode redeem jarang keluar, jadi hadiah terbesarnya datang dari event dan mail.",
    "Arknights: Endfield is a 3D RPG by GRYPHLINE that mixes team combat with building factories. It launched on 22 January 2026, and the version Meeting You in the World o'Shrooms has been running since 25 November 2026. Redeem codes are rare, so the biggest gifts come from events and in-game mail.",
  ),
  mendatang: [
    {
      sampai: "2026-12-27T04:00:00Z",
      id: ["Mikologi Esoterik dibuka 27 Desember", "Set spasial baru di Edisi Spesial Penggali Teka-Teki, pukul 11.00 WIB di server Asia. Hadiahnya sampai Oroberyl ×600."],
      en: ["Esoteric Mycology opens on 27 December", "The new spatial set in Delver of the Cryptic Special Edition opens at 12:00 server time, with up to Oroberyl ×600."],
    },
    {
      sampai: "2027-01-06T20:00:00Z",
      id: ["Pasokan Sanity, 31 Desember sampai 7 Januari", "Misi hariannya memberi Izin Penggunaan Sanity dan Booster Sanity Darurat. Selesai 7 Januari, 03.00 WIB di server Asia."],
      en: ["Sanity Supply runs from 31 December", "Daily missions give Sanity Usage Permits and Emergency Sanity Boosters. It ends on 7 January at 04:00 in Asia, and on 6 January at 17:00 in the Americas and Europe."],
    },
    {
      // Tutup "before the next version update", tanpa jam: dihilangkan bersama Pasokan Sanity.
      sampai: "2027-01-06T20:00:00Z",
      id: ["Oroberyl ×1.500 gratis sebelum Version 2.0", "Di halaman New Version Guide, tekan Claim Rewards untuk Oroberyl ×1.000 dan bahan lain, lalu Pre-Register Now untuk Oroberyl ×500. Login sesudah pembaruan memberi ×500 lagi. Tautannya ada di mail dalam game."],
      en: ["Free Oroberyl ×1,500 before Version 2.0", "On the New Version Guide page, hit Claim Rewards for Oroberyl ×1,000 and other materials, then Pre-Register Now for Oroberyl ×500. Logging in after the update gives another ×500. The link is in your in-game mail."],
    },
    {
      sampai: "2027-01-07T04:00:00Z",
      id: ["Version 2.0 The Pallid's End rilis 7 Januari", "Tanggalnya dari pengumuman resmi, yang tidak menyebut jamnya. Versi ini membuka wilayah Gypsosia. Ambil semua hadiah di mail sebelum pemeliharaannya."],
      en: ["Version 2.0 The Pallid's End launches on 7 January", "The date is from the official notice, which gives no time. This version opens the Gypsosia region. Claim everything in your mail before the maintenance."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Selesaikan dulu misi Bab I Proses I: Tembus Kepungan, karena hadiahnya masuk lewat mail. ENDFIELD4PC cuma bisa ditukar di PC. Kalau kode lain ditolak, biasanya masa berlakunya sudah habis.",
    "First finish the mission Chapter I Process I: Break the Siege, because rewards arrive by mail. ENDFIELD4PC can only be redeemed on PC. If any other code is rejected, it has usually expired.",
  ),
  // Halaman /karakter/ (lib/halaman-game.mjs).
  karakter: {
    topik: t("Daftar Operator & Riwayat Banner", "Operator List & Banner History"),
    ket: t(
      "Semua operator Arknights: Endfield, cara mendapatkannya, dan riwayat banner serta senjata khasnya sejak rilis.",
      "Every Arknights: Endfield operator, how to get them, and the full banner and weapon history since launch.",
    ),
    tabel: [
      {
        judul: t("Semua operator dan cara mendapatkannya", "Every operator and how to get them"),
        ket: t(
          "Operator limited di atas, dari yang terbaru. Mereka tidak pernah masuk Headhunt Biasa, dan hilang dari Headhunt Khusus sesudah tiga banner. Kumpulan operator 5★ dan 4★ dari wiki komunitas.",
          "Limited operators come first, newest at the top. They never join Basic Headhunting, and they leave Chartered Headhunting after three banners. The 5★ and 4★ pools are from the community wiki.",
        ),
        kolom: { id: ["Operator", "Bintang", "Kelas", "Elemen", "Dari"], en: ["Operator", "Rarity", "Class", "Element", "From"] },
        data: { id: karakter("id"), en: karakter("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Riwayat banner dan senjatanya", "Banner and weapon history"),
        ket: t(
          "Yang terbaru di atas, dengan tanggal waktu server. Senjatanya ada di Edisi Senjata, bukan di bannernya. Di luar tabel ini, Laevatain, Gilberta, Ardelia, dan Pogranichnik juga muncul bersama di Headhunt Spesial Festival Kegemilangan, 14 Mei sampai 5 Juni 2026.",
          "Newest first, with dates in server time. The weapon is in the Arsenal Issue, not in the banner itself. Outside this table, Laevatain, Gilberta, Ardelia and Pogranichnik also appeared together in the Special Headhunting Fest of Brilliance, from 14 May to 5 June 2026.",
        ),
        kolom: { id: ["Operator", "Banner", "Tanggal", "Jenis", "Senjata 6★ Rate NAIK"], en: ["Operator", "Banner", "Dates", "Type", "Rate-UP 6★ weapon"] },
        data: { id: banner("id"), en: banner("en") }, ikon: { url: potret, kolom: [0] },
      },
    ],
    sumber: {
      url: "https://discord.gg/akendfield",
      id: ["Operator, banner, dan senjata dari situs resminya, sedangkan kumpulan operator 5★ dan 4★ dari wiki komunitas. Kabar terbaru ada di", "Discord resmi Arknights: Endfield"],
      en: ["Operators, banners and weapons come from the official website, and the 5★ and 4★ pools from the community wiki. The latest news is on the", "official Arknights: Endfield Discord"],
    },
  },
  angka: [
    {
      judul: t("Jadwal event Dunia Jamur", "World o'Shrooms event schedule"),
      ket: t("Dari pengumuman resmi. Jam di bawah ini untuk server Asia, dalam WIB. Nama eventnya sama seperti di game.", "From the official notice. All times are server time: UTC+8 in Asia, UTC-5 in the Americas and Europe."),
      baris: [
        { nama: t("Penjaga Pekerja: Presensi", "Workers' Guards: Roll Call"), id: "Sampai pembaruan versi berikutnya. Login dan ikuti beberapa mode: Mimino (5★) dan senjata Star of Tomorrow (5★), keduanya potensi maks.", en: "Until the next version update. Log in and play a few modes: Mimino (5★) and the weapon Star of Tomorrow (5★), both at max potential." },
        { nama: t("BANGKIT! MEGAARENA!", "RISE! MEGA ARENA!"), id: "Sampai pembaruan versi berikutnya. Stage tantangan: Oroberyl ×1.200 dan bingkai potret.", en: "Until the next version update. Challenge stages: Oroberyl ×1,200 and a portrait frame." },
        { nama: t("Permainan Penuh Keajaiban Wortel Hoki", "Lucky Carrot's Games of Wonder"), id: "Sampai pembaruan versi berikutnya. Kumpulkan Kertas Wortel, lalu tukar di Bursa Suvenir: Oroberyl ×1.000.", en: "Until the next version update. Collect Carrot Payper and spend it at the Souvenir Exchange: Oroberyl ×1,000." },
        { nama: t("Pembangunan Susunan: Sembuhkan Luka Lama", "Array Building: Mend the Old Gash"), id: "Selama versi ini. Tugas Konstruksi: Oroberyl ×1.000 dan Cairan Penyempurna Origo Mk I. Tugasnya hilang sesudah event selesai.", en: "Throughout this version. Construction Tasks: Oroberyl ×1,000 and Origo-Artificing Fluid Mk Ⅰ. The tasks disappear when the event ends." },
        { nama: t("Aku Mimpi Wafel Madu", "I Dream of Honey Waffles"), id: "Misi sampingan: Oroberyl ×600. Masih bisa dimainkan sesudah eventnya selesai.", en: "A side mission: Oroberyl ×600. You can still play it after the event ends." },
        { nama: t("Endmin! Ayo Sortir Hadiahnya!", "Endmin! Let's Sort the Prezzies!"), id: "23 Desember, 11.00 sampai pembaruan versi berikutnya. Event web: Oroberyl ×300 dan T-Cred.", en: "23 December, 12:00 until the next version update. A web event: Oroberyl ×300 and T-Creds." },
        { nama: t("Edisi Spesial Penggali Teka-Teki", "Delver of the Cryptic Special Edition"), id: "Mulai 27 Desember, 11.00. Set spasial Mikologi Esoterik dengan 3 Dimensi Protokol: Oroberyl ×600. Ini pembaruan terakhir mode ini untuk sementara.", en: "From 27 December, 12:00. The spatial set Esoteric Mycology with 3 Protocol Spaces: Oroberyl ×600. It is the last update to this mode for now." },
        { nama: t("Pasokan Sanity", "Sanity Supply"), id: "31 Desember, 03.00 sampai 7 Januari, 03.00. Misi harian: Izin Penggunaan Sanity dan Booster Sanity Darurat.", en: "31 December, 04:00 to 7 January, 04:00 (Americas and Europe: until 6 January, 17:00). Daily missions: Sanity Usage Permits and Emergency Sanity Boosters." },
      ],
    },
    {
      judul: t("Banner yang sedang berjalan", "Current banners"),
      ket: t("Dari pengumuman resmi tiap banner.", "From the official notice for each banner."),
      baris: [
        { nama: "Rossi (6★, Guard - Physical)", id: "Headhunt RE-Faktor #1 Mustika Merah, sampai pembaruan versi berikutnya. Senjatanya Lupine Scarlet di Edisi Cakar Merah.", en: "RE-Factor Headhunting #1 Precious Scarlet, until the next version update. Weapon: Lupine Scarlet in the Scarlet Claws Issue." },
        { nama: "Kay (6★, Vanguard - Nature)", id: "Headhunt Khusus Paron, Ransel, dan Madu selesai 23 Desember, 10.59 WIB di server Asia. Senjatanya, Sweet Deal, masih ada di Edisi Pengembara Santai sampai tiga banner Headhunt Khusus selesai, dihitung dari banner Kay.", en: "Chartered Headhunting Anvil, Backpack, Plus A Pot o'Honey ends on 23 December at 11:59 server time. The weapon, Sweet Deal, stays in the Casual Roamer Issue for three Chartered banners, counting from Kay's." },
        { nama: t("Banner Headhunt Khusus berikutnya", "Next Chartered banner"), id: "Jadwalnya belum diumumkan. Version 2.0 membawa dua operator 6★ baru, Warfarin dan Namtch. Jeda tanpa Headhunt Khusus juga pernah terjadi dari 30 September sampai 15 Oktober.", en: "No dates yet. Version 2.0 brings two new 6★ operators, Warfarin and Namtch. There was also a gap without Chartered banners from 30 September to 15 October." },
        { nama: t("Belum pernah rerun", "No rerun yet"), id: "Laevatain (selain di Festival Kegemilangan), Zhuang Fangyi, Mi Fu, Camille, Arcane, Liino, Typhoeus, Si, Argent Flow, dan Kay. Empat rerun sejauh ini datang 7 sampai 10 bulan sesudah banner pertamanya.", en: "Laevatain (apart from Fest of Brilliance), Zhuang Fangyi, Mi Fu, Camille, Arcane, Liino, Typhoeus, Si, Argent Flow and Kay. The four reruns so far came 7 to 10 months after the first banner." },
      ],
    },
    {
      judul: t("Aturan pity Headhunt Khusus", "Chartered Headhunting pity rules"),
      ket: t("Dari pengumuman resmi, dan wiki komunitas untuk rate serta kenaikannya. Banner limited terbuka sesudah misi Bab I Proses I: Tembus Kepungan.", "From the official notices, and the community wiki for the rates and how they rise. Limited banners unlock after the mission Chapter I Process I: Break the Siege."),
      baris: [
        { nama: t("Rate dasar", "Base rates"), id: "6★ 0,8%, 5★ 8%, dan 4★ 91,2%.", en: "6★ 0.8%, 5★ 8% and 4★ 91.2%." },
        { nama: t("Jaminan 6★", "6★ guarantee"), id: "Paling lambat di pull ke-80. Sesudah 65 pull tanpa 6★, peluangnya naik 5% tiap pull. Hitungannya terbawa ke banner Headhunt Khusus berikutnya.", en: "By the 80th pull at the latest. After 65 pulls without a 6★ the rate rises by 5% per pull. The count carries over to the next Chartered banner." },
        { nama: t("Jaminan operator Rate NAIK", "Rate-UP operator guarantee"), id: "Tiap 6★ punya peluang 50% jadi operator utamanya. Dalam 120 pull di satu banner, dia pasti datang, sekali saja. Hitungan 120 ini tidak terbawa ke banner lain.", en: "Each 6★ has a 50% chance to be the featured operator. They are guaranteed within 120 pulls on one banner, once only. This count of 120 does not carry over." },
        { nama: t("Rekrutmen Mendesak", "Urgent Recruitment"), id: "Sesudah 30 pull, kamu dapat 10 pull gratis dengan minimal satu 5★. Pull gratis ini tidak masuk hitungan jaminan.", en: "After 30 pulls you get 10 free pulls with at least one 5★. These free pulls do not count toward any guarantee." },
        { nama: t("Dokumen Headhunt", "Headhunting Dossier"), id: "Sesudah 60 pull, kamu dapat 10 pull untuk banner Headhunt Khusus berikutnya. Kalau tidak dipakai, izinnya hangus waktu banner itu selesai.", en: "After 60 pulls you get 10 pulls for the next Chartered banner. If you don't use them, the permits expire when that banner ends." },
        { nama: t("Token operator", "Operator token"), id: "Satu token operator utamanya tiap 240 pull, untuk menaikkan potensi.", en: "One token of the featured operator every 240 pulls, used to raise potential." },
        { nama: t("Jaminan 5★", "5★ guarantee"), id: "Minimal satu operator 5★ atau 6★ tiap 10 pull.", en: "At least one 5★ or 6★ operator every 10 pulls." },
      ],
    },
    {
      judul: t("Beda jenis banner lain", "How the other banners differ"),
      ket: t("RE-Faktor dari pengumuman resmi. Headhunt Biasa dan Cakrawala Baru dari wiki komunitas.", "RE-Factor from the official notice. Basic and New Horizons Headhunting from the community wiki."),
      baris: [
        { nama: t("Headhunt RE-Faktor (rerun)", "RE-Factor Headhunting (reruns)"), id: "6★ dalam 80 pull, dan operator utamanya dalam 120 pull pertama. Hitungan 120 ini terbawa ke rerun berikutnya dari banner yang sama. Pull gratis Rekrutmen Mendesak datang tiga kali: di 30, 60, dan 90.", en: "A 6★ within 80 pulls, and the featured operator within the first 120. This count of 120 carries over to later reruns of the same banner. Free Urgent Recruitment pulls come three times: at 30, 60 and 90." },
        { nama: t("Edisi Senjata RE-Faktor", "RE-Factor Issue (weapons)"), id: "Satu edisi berisi 10 senjata. 6★ dijamin di edisi ke-4, dan senjata utamanya di edisi ke-8.", en: "One issue gives 10 weapons. A 6★ is guaranteed on the 4th issue, and the featured weapon on the 8th." },
        { nama: t("Headhunt Biasa", "Basic Headhunting"), id: "6★ dalam 80 pull, tanpa operator limited. Sesudah 300 pull, kamu memilih satu dari Ember, Lifeng, Ardelia, Last Rite, atau Pogranichnik, sekali saja.", en: "A 6★ within 80 pulls, with no limited operators. After 300 pulls you choose one of Ember, Lifeng, Ardelia, Last Rite or Pogranichnik, once only." },
        { nama: t("Headhunt Cakrawala Baru", "New Horizons Headhunting"), id: "Khusus pemain baru, maksimal 40 pull dengan izin dari cerita utama. 6★ dijamin dalam 40 pull, dan sesudahnya kamu memilih satu senjata 6★.", en: "For new players only, up to 40 pulls with permits from the main story. A 6★ is guaranteed within 40 pulls, and afterwards you choose one 6★ weapon." },
        { nama: t("Tiket Senjata", "Arsenal Tickets"), id: "Tiap operator dari pull memberi tiket untuk Edisi Senjata: 2.000 untuk 6★, 200 untuk 5★, dan 20 untuk 4★.", en: "Every operator you pull gives tickets for weapon issues: 2,000 for a 6★, 200 for a 5★ and 20 for a 4★." },
      ],
    },
    {
      judul: t("Hadiah gratis yang masih terbuka", "Free gifts still open"),
      ket: t("Dari pengumuman resmi. Fitur mail terbuka sesudah misi Bab I Proses I: Tembus Kepungan.", "From the official notices. The mail feature unlocks after the mission Chapter I Process I: Break the Siege."),
      baris: [
        { nama: t("Oroberyl ×2.000 dari New Version Guide", "Oroberyl ×2,000 from the New Version Guide"), id: "Claim Rewards di halamannya memberi Oroberyl ×1.000, T-Cred ×10.000, Elementary Cognitive Carrier ×8, dan Arms INSP Set ×4. Pre-Register Now memberi Oroberyl ×500, ditambah ×500 lagi waktu login sesudah pembaruan. Tekan keduanya sebelum Version 2.0, dan hadiahnya masuk lewat mail.", en: "Claim Rewards on the page gives Oroberyl ×1,000, T-Creds ×10,000, Elementary Cognitive Carrier ×8 and Arms INSP Set ×4. Pre-Register Now gives Oroberyl ×500, plus another ×500 when you log in after the update. Hit both before Version 2.0, and the rewards arrive by mail." },
        { nama: t("Oroberyl ×3.000 dari Ucapan Terima Kasih yang Tulus", "Oroberyl ×3,000 from A Heartfelt Thank You"), id: "Tiga mail berisi ×1.000, untuk akun yang membuka fitur mail sebelum pembaruan versi berikutnya. Tiap mail hangus sesudah 30 hari.", en: "Three mails of ×1,000 for accounts that unlock mail before the next version update. Each mail expires after 30 days." },
        { nama: t("Oroberyl ×3.000 dari Terima Kasih Spesial", "Oroberyl ×3,000 from Special Thanks"), id: "Satu mail lagi, dibagikan sejak 19 November sampai versi ini selesai. Mailnya berlaku 30 hari.", en: "One more mail, handed out from 19 November until this version ends. The mail is valid for 30 days." },
        { nama: t("Oroberyl ×1.800 kompensasi", "Oroberyl ×1,800 compensation"), id: "Dua mail ×900 untuk akun yang dibuat sebelum 25 November. Hangus waktu pemeliharaan versi berikutnya.", en: "Two mails of ×900 for accounts created before 25 November. They expire at the next version maintenance." },
        { nama: "Mimino + Star of Tomorrow", id: "Operator dan senjata 5★ dengan potensi maks, dari Penjaga Pekerja: Presensi.", en: "A 5★ operator and a 5★ weapon at max potential, from Workers' Guards: Roll Call." },
        { nama: t("Oroberyl ×5.000 dari event", "Oroberyl ×5,000 from events"), id: "Jumlah tujuh sumber yang masih bisa diambil: MEGAARENA ×1.200, Wortel Hoki ×1.000, Pembangunan Susunan ×1.000, Wafel Madu ×600, Mikologi Esoterik ×600, Sortir Hadiah ×300, dan Musim Kewaspadaan di Gema Perang ×300.", en: "The total of seven sources you can still finish: MEGA ARENA ×1,200, Lucky Carrot ×1,000, Array Building ×1,000, Honey Waffles ×600, Esoteric Mycology ×600, Sort the Prezzies ×300, and the Season of Wariness in Echoes of War ×300." },
      ],
    },
    {
      judul: t("Untuk pemain baru", "For new players"),
      ket: t("Dari pengumuman resmi. Semuanya permanen.", "From the official notices. All of these are permanent."),
      baris: [
        { nama: t("Pilih satu operator 6★", "Choose one 6★ operator"), id: "Misi Bab I Proses I: Tembus Kepungan memberi Surat Izin Pemilihan Penetapan ×1: Ardelia, Pogranichnik, Last Rite, Ember, atau Lifeng.", en: "The mission Chapter I Process I: Break the Siege gives Designation Selection Permit ×1: Ardelia, Pogranichnik, Last Rite, Ember or Lifeng." },
        { nama: t("Persembahan Khusus Pemula", "Beginner's Chartered Tribute"), id: "Surat Izin HH Khusus ×10 dari misi yang ditentukan di Bab I, untuk banner limited.", en: "Chartered HH Permit ×10 from set missions in Chapter I, for limited banners." },
        { nama: t("Booster Progresi Operator", "Operator Progression Booster"), id: "Mengembalikan banyak bahan waktu kamu mencapai target progresi, termasuk Protoprisma dan T-Cred.", en: "Gives back plenty of materials as you reach progression goals, including Protoprism and T-Creds." },
        { nama: t("Gear dari Level Otoritas", "Gear from Authority Level"), id: "Level 16, 17, dan 18 masing-masing memberi komponen untuk 4 gear biru. Level 28, 29, dan 30 masing-masing untuk 4 gear ungu.", en: "Levels 16, 17 and 18 each give components for 4 pieces of blue gear. Levels 28, 29 and 30 each do the same for 4 pieces of purple gear." },
        { nama: t("Buka Lebih Awal Misi Utama: Wuling", "Main Mission Early Unlock: Wuling"), id: "Sesudah Bab I Proses II: Progres Remediasi, kamu bisa langsung ke Wuling tanpa menyelesaikan Bab I. Progres Bab I tetap aman.", en: "After Chapter I Process II: Remediation Progress, you can go straight to Wuling without finishing Chapter I. Your Chapter I progress stays as it is." },
        { nama: t("Pilihan Tim dan Panduan Build Cerdas", "Smart Team Picks and Build Guide"), id: "Alat Game resmi yang menyarankan tim dan urutan build dari operator yang kamu punya.", en: "Official Game Tools that suggest teams and a build order based on the operators you own." },
      ],
    },
    {
      judul: t("Mode tantangan permanen", "Permanent challenge modes"),
      ket: t("Dari pengumuman resmi.", "From the official notices."),
      baris: [
        { nama: t("Gema Perang", "Echoes of War"), id: "Sekarang Musim Kewaspadaan, dengan 3 siklus berisi 3 stage. Tiga stage baru di tingkat Normal memberi Oroberyl ×300.", en: "Now in the Season of Wariness, with 3 cycles of 3 stages. The three new stages on Normal give Oroberyl ×300." },
        { nama: t("Monumen Umbra", "Umbral Monument"), id: "Seri terbarunya Tiran Dipersenjatai, dengan 2 stage bos. Event berhadiah Oroberyl ×1.200 untuk seri ini selesai 23 Desember.", en: "The latest series is Despot Weaponized, with 2 boss stages. Its event with Oroberyl ×1,200 ended on 23 December." },
        { nama: t("Ujian Ilmu Pedang", "Trial of Swordmancy"), id: "Memberi Surat Saham Wuling. Percobaan berhadiahnya terbatas tiap hari, sesudah itu cuma mode bebas.", en: "Gives Wuling Stock Bills. Rewarded attempts are limited each day; after that only the free mode is left." },
        { nama: t("Rekonstruksi Zona Eksklusi", "Exclusion Zone Rebuilding"), id: "Kirim pasokan dari pabrik untuk membangun ulang Zona Eksklusi. Terbuka sesudah misi Membangun Kembali Rumah II.", en: "Deliver factory supplies to rebuild the Exclusion Zone. Unlocked after the mission Rebuilding a Home II." },
      ],
    },
    {
      judul: t("Kapan kode baru keluar", "When new codes appear"),
      ket: t("Dari catatan kode kami dan pengumuman resminya.", "From our code records and the official notices."),
      baris: [
        { nama: t("Jarang, dan biasanya untuk perayaan", "Rarely, and usually for a celebration"), id: "Kode resmi terakhir, ENDFIELDSTEAM, keluar awal Oktober untuk merayakan 300.000 wishlist di Steam dan habis 25 November.", en: "The last official code, ENDFIELDSTEAM, came out in early October to celebrate 300,000 Steam wishlists and expired on 25 November." },
        { nama: "ENDFIELDGIFT", id: "Berisi Oroberyl ×150 dan tercatat permanen di beberapa situs, tapi belum pernah kami temukan di pengumuman resmi.", en: "Worth Oroberyl ×150 and listed as permanent by several sites, but we have not found it in any official notice." },
        { nama: t("Halaman panduan versi baru", "New version guide page"), id: "Beberapa hari sebelum dua versi terakhir, situs resminya membagikan Oroberyl ×1.000 untuk yang login di halaman panduan versinya. Halaman untuk Version 2.0 sudah terbuka, sampai pembaruannya.", en: "A few days before the last two versions, the official site gave Oroberyl ×1,000 to players who logged in on the version guide page. The page for Version 2.0 is open now, until the update." },
      ],
    },
    {
      judul: t("Yang akan datang di Version 2.0", "What's coming in Version 2.0"),
      ket: t("The Pallid's End rilis 7 Januari. Dari DEV Comm resmi 22 November dan 30 Desember.", "The Pallid's End launches on 7 January. From the official DEV Comms of 22 November and 30 December."),
      baris: [
        { nama: t("Wilayah baru: Perbatasan Zaman Kapur (Gypsosia)", "New region: The Cretaceous Frontiers (Gypsosia)"), id: "Bisa dibuka lebih awal lewat Buka Lebih Awal Misi Utama: Gypsosia, sesudah misi Bab I Proses I: Tembus Kepungan.", en: "You can open it early through Main Mission Early Unlock: Gypsosia, after the mission Chapter I Process I: Break the Siege." },
        { nama: t("Sampai 15 tim", "Up to 15 teams"), id: "Jumlah maksimal tim naik, dengan layar All Teams untuk melihat semuanya.", en: "The team limit goes up, with an All Teams screen to see them all." },
        { nama: t("Hadiah pemula disesuaikan", "Beginner rewards adjusted"), id: "Persembahan Cakrawala Baru dan Persembahan Khusus Pemula akan diubah supaya cocok dengan Gypsosia.", en: "New Horizons Tribute and Beginner's Chartered Tribute will be changed to fit Gypsosia." },
        { nama: t("Bahan untuk Warfarin dan Namtch", "Materials for Warfarin and Namtch"), id: "Kedua operator 6★ baru ini dan senjata baru versi ini memakai bahan yang sudah ada di game. Daftar bahannya belum diumumkan. Eternoderma, Weeping Ironleaf, dan Kreidenstone baru dipakai operator di versi sesudahnya.", en: "Both new 6★ operators and this version's new weapons use materials already in the game. The exact list has not been announced. Eternoderma, Weeping Ironleaf and Kreidenstone are for new operators in later versions." },
        { nama: t("Live-Run dan Auto-Run di AIC Factory", "Live-Run and Auto-Run in the AIC Factory"), id: "Sesudah PAC di ketiga wilayah terbuka, pabrik di paling banyak 2 wilayah berjalan dengan Live-Run. Wilayah lain memakai Auto-Run, yang memberi AIC-CC untuk ditukar dengan item.", en: "Once the PACs in all three regions are unlocked, factories in up to 2 regions stay on Live-Run. The others go to Auto-Run, which earns AIC-CC to exchange for items." },
        { nama: "Shattered Protocol: Template Framework", id: "Event terbatas dengan mode tempur baru. Semua operator bisa dipakai, dan yang belum kamu punya tersedia sebagai Trial Operator Lv. 85.", en: "A limited-time event with a new combat mode. Every operator is usable, and those you don't own come as Trial Operators at Lv. 85." },
        { nama: "Adornments System", id: "Operator Outfit, Operator Accessory, dan Weapon Shell, yang cuma mengubah tampilan. Enam salinan satu senjata 6★ memberi Weapon Shell potensi maksnya. Untuk senjata yang kamu dapat sebelum sistem ini rilis, hadiahnya dikirim lewat mail.", en: "Operator Outfits, Operator Accessories and Weapon Shells, which only change how things look. Six copies of a 6★ weapon give its max potential Weapon Shell. For weapons you got before the system launches, it arrives by mail." },
        { nama: "Story Mode", id: "Kalau kalah dari musuh kuat tertentu di misi utama, kamu bisa mengulangnya dengan tingkat kesulitan lebih rendah.", en: "If certain powerful enemies beat you in the main mission, you can retry at a lower difficulty." },
        { nama: t("Purrchena masuk Headhunt", "Purrchena joins Headhunting"), id: "Operator 5★ ini masuk Headhunt Khusus dan RE-Faktor, dan senjata 5★ Dessert Moment masuk Edisi Senjata. Banner dan edisi yang dibuka sebelum pembaruan tidak ikut berubah.", en: "This 5★ operator joins Chartered and RE-Factor Headhunting, and the 5★ weapon Dessert Moment joins the Arsenal Issues. Banners and issues opened before the update do not change." },
        { nama: "Weekly Routine: Weekly Travelogue", id: "11 Januari, 03.00 WIB sampai 22 Februari, 03.00 WIB di server Asia. Capai target mingguan untuk mendapat Carrot Postcards, lalu hadiahnya mengikuti jumlah Wuvvy Stamp di tiap kartu.", en: "11 January, 04:00 to 22 February, 04:00 server time. Reach weekly milestones to earn Carrot Postcards, then get rewards based on the Wuvvy Stamps on each card." },
        { nama: t("Hadiah ulang tahun pertama", "First anniversary gifts"), id: "Lebih dari Oroberyl ×18.500, 15 Headhunting Permit, satu operator 6★ permanen pilihanmu, satu senjata 6★ permanen pilihanmu, dan outfit Perlica Sunshine's Regression. Sumbernya pra-registrasi, Anniversary Monthly Pass, Anniversary Sign-In, Fortune Connect-and-Win, dan Footprints of Our Journey yang mulai 22 Januari.", en: "Over 18,500 Oroberyl, 15 Headhunting Permits, a permanent 6★ operator of your choice, a permanent 6★ weapon of your choice, and the Perlica outfit Sunshine's Regression. They come from pre-registration, the Anniversary Monthly Pass, Anniversary Sign-In, Fortune Connect-and-Win, and Footprints of Our Journey, which starts on 22 January." },
      ],
    },
  ],
  lain: [
    {
      id: ["Jam server", "Server Asia memakai UTC+8, satu jam di depan WIB. Server Americas dan Europe memakai UTC-5, jadi banner dan event di sana selesai lebih lambat, kecuali yang ditutup bersama pemeliharaan."],
      en: ["Server time", "Asia uses UTC+8, while both the Americas and Europe use UTC-5. Banners and events there end later than in Asia, except those that close with the maintenance."],
    },
    {
      id: ["Nomor versi", "Sampai Dunia Jamur, versi Arknights: Endfield cuma punya nama. The Pallid's End disebut Version 2.0 di pengumuman resminya. Sejak rilis, versi baru datang tiap 5 sampai 7 minggu."],
      en: ["Version numbers", "Up to World o'Shrooms, Arknights: Endfield versions only had names. The official notice calls The Pallid's End Version 2.0. Since launch, a new version has come every 5 to 7 weeks."],
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/akendfield",
    id: ["Isi tiap versi dari pengumuman di situs resminya. Kabar terbaru ada di", "Discord resmi Arknights: Endfield"],
    en: ["Each version comes from the notices on the official website. The latest news is on the", "official Arknights: Endfield Discord"],
  },
  update: UPDATE,
  terjadwal: [],
  gambar: [],
};
