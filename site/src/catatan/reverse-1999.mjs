// Catatan KodeGG untuk Reverse: 1999 (Bluepoch). Bahan: 778 postingan di #announcements dan #community-news Discord resminya
// (29 Sep 2022 sampai 18 Des 2026, diekspor pemilik situs 21 Des 2026; kodenya di worker/src/pengumuman-manual.mjs) beserta
// gambar "Free Rewards Schedule" dan "Great Rewards & Rich Content" versi 4.0. Tabel versinya disusun dari pengumuman rilis
// ("is now available!") dan video Xtreme Talent yang menyertainya; "–" = tak disebut di pengumuman.
//
// Sengaja TIDAK ditulis: harga paket, undian uang tunai, lomba kreator, dan event khusus Discord yang butuh undangan orang lain.
// Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
/** [versi, nama, tanggal rilis, karakter baru]. Terbaru dulu. */
export const VERSI = [
  ["4.0", "Pa gur yv y porthaur?", "2026-12-17", "Huntsworn Lilya, Drake"],
  ["3.9", "Rekindled! Games of the Summer-Gold Sea", "2026-11-05", "Hedone"],
  ["3.8", "The Temporal Scale", "2026-09-24", "Everecho"],
  ["3.7", "On Another's Sorrow", "2026-08-13", "Rhiannon, Ms. Stranger"],
  ["Collab", "Atomic Heart: Polymerized Dreams", "2026-07-23", "The Twins"],
  ["3.6", "Last and First Principles", "2026-07-02", "Enigma"],
  ["3.5", "The Turquoise Serpent Club", "2026-05-28", "Lorentz Butterfly"],
  ["3.4", "Spring Unending", "2026-04-16", "Paper Heron, Cheng Heguang"],
  ["3.3", "The Campaign's Tale", "2026-03-05", "–"],
  ["3.2", "A Flowing Feast", "2026-01-20", "Beryl"],
  ["3.1", "The Midnight Whistle", "2025-12-11", "Rubuska"],
  ["3.0", "A Long Long Way", "2025-10-30", "Sentinel"],
  ["2.8", "Paradise Regained", "2025-09-19", "Nautika"],
  ["Collab", "Assassin's Creed", "2025-08-07", "Ezio"],
  ["2.7", "1987 Cosmic Overture", "2025-07-03", "Hissabeth"],
  ["2.6", "Folie et Déraison", "2025-05-29", "Recoleta"],
  ["2.5", "Showdown in Chinatown", "2025-04-24", "Liang Yue"],
  ["2.4", "Last Evenings on Earth", "2025-03-27", "Barcarola"],
  ["2.3", "Chronicles of Uluru: London Dawning", "2025-02-20", "Willow"],
  ["2.2", "Tristes Tropiques", "2025-01-09", "Anjo Nala"],
  ["2.1", "Route 77: The Haunted Highway", "2024-12-05", "Tuesday"],
  ["2.0", "Floor it! To the Golden City", "2024-10-31", "Mercuria"],
  ["1.9", "Vereinsamt", "2024-09-19", "Lucy"],
  ["1.8", "Farewell, Rayashki", "2024-08-15", "Vila"],
  ["1.7", "E lucevan le stelle", "2024-07-11", "Isolde"],
  ["1.6", "Notes on Shuori", "2024-05-30", "Jiu Niangzi"],
  ["1.5", "Revival! The Uluru Games", "2024-04-18", "Spathodea"],
  ["1.4", "The Prisoner in the Cave", "2024-02-29", "37"],
  ["1.3", "Journey to Mor Pankh", "2024-01-18", "Kaalaa Baunaa"],
  ["1.2", "A Nightmare at Green Lake", "2023-12-07", "–"],
  ["1.1", "The Theft of the Rimet Cup", "2023-11-09", "–"],
  ["1.0", "Global release", "2023-10-26", "–"],
];
/** Kode dan catatan tambahan untuk entri update, menurut tanggal rilisnya. */
const TAMBAH = {
  "2026-12-17": { kode: ["1217CarnivalUnveiled", "CodeofChivalry", "TempestWitch", "LilyainHotPursuit", "GunsNDrake", "MysteryBoxCamelot"], besar: true,
    id: "Versi Mystery Box Carnival dengan 40 summon gratis, cerita utama baru, dan dua karakter 6★.",
    en: "The Mystery Box Carnival version, with 40 free summons, a new main story chapter and two 6★ characters.",
    rincian: {
      id: ["Karakter: Huntsworn Lilya (Carnival Limited) dan Drake", "Summon: 40 gratis dari login dan event", "Clear Drop: 3310 dari cerita utama dan event", "Karakter gratis: satu 6★ yang belum kamu punya, dan satu 6★ Euphoria pilihanmu", "Sistem baru: Corner of the Otherworld"],
      en: ["Characters: Huntsworn Lilya (Carnival Limited) and Drake", "Summons: 40 free from logins and events", "Clear Drops: 3310 from the main story and events", "Free characters: a 6★ you do not own yet, and a 6★ Euphoria of your choice", "New system: Corner of the Otherworld"],
    } },
  "2026-11-05": { besar: true, id: "Petualangan di pulau Ephaistonos, dengan Hedone sebagai karakter baru.", en: "An adventure on the island of Ephaistonos, with Hedone as the new character." },
  "2026-09-24": { besar: true, id: "Datang bersama banner pemula yang diperbarui: 30 summon gratis dengan jaminan satu karakter 6★.", en: "It came with an updated beginner banner: 30 free summons with one guaranteed 6★ character.",
    rincian: {
      id: ["Karakter: Everecho", "The First Drop of Rain: 30 summon gratis untuk pemain baru", "Garment: satu Paid Garment pilihan gratis selama event, atau 1.680 Crystal Drop"],
      en: ["Character: Everecho", "The First Drop of Rain: 30 free summons for new players", "Garment: one paid garment of your choice for free during the event, or 1,680 Crystal Drops"],
    } },
  "2026-08-13": { besar: true, id: "Versi ulang tahun ketiga.", en: "The third anniversary version.",
    rincian: {
      id: ["Karakter: Rhiannon (Anniversary Limited) dan Ms. Stranger", "Summon: 45 gratis dari login dan sign-in", "Prize of the Past: bonus 15 summon untuk 7 hari sign-in di September"],
      en: ["Characters: Rhiannon (Anniversary Limited) and Ms. Stranger", "Summons: 45 free from logins and sign-ins", "Prize of the Past: a 15-summon bonus for 7 days of sign-ins in September"],
    } },
  "2026-07-23": { besar: true, id: "Kolaborasi dengan Atomic Heart. The Twins hanya muncul di sini.", en: "A collaboration with Atomic Heart. The Twins are exclusive to it." },
  "2026-04-16": { kode: ["PaperHeronLiveHost0404", "HalfAnnivLive0404", "PaperCuttingHeron", "ChengOnPatrol", "HalfAnniUnending"], besar: true,
    id: "Versi ulang tahun ke-2,5, dengan 100 pull gratis selama 10 hari.", en: "The 2.5th anniversary version, with 100 free pulls over 10 days." },
  "2026-01-20": { besar: true, id: "Versi Mystery Box Carnival, dan mesin gamenya diganti. Semua orang harus mengunduh ulang datanya.", en: "A Mystery Box Carnival version, and the game moved to a new engine. Everyone had to download the data again." },
  "2025-10-30": { besar: true, id: "Awal seri 3.0.", en: "The start of the 3.0 series." },
  "2025-09-19": { id: "Versi ulang tahun kedua, dengan 30 summon gratis.", en: "The second anniversary version, with 30 free summons." },
  "2025-08-07": { besar: true, id: "Kolaborasi dengan Assassin's Creed, dengan Ezio dan 40 summon gratis.", en: "A collaboration with Assassin's Creed, with Ezio and 40 free summons." },
  "2025-03-27": { kode: ["7StarRocket1999"], id: "Karakter baru: Barcarola. Kodenya dibagikan 1 April.", en: "New character: Barcarola. The code was shared on 1 April." },
  "2025-04-24": { kode: ["ShowdowninChinatown0424", "KungFuOfficerDebut"], id: "Versi ulang tahun ke-1,5.", en: "The 1.5th anniversary version." },
  "2025-01-09": { id: "Versi Mystery Box Carnival 2025, dengan Anjo Nala.", en: "The 2025 Mystery Box Carnival version, with Anjo Nala." },
  "2024-10-31": { id: "Awal seri 2.0.", en: "The start of the 2.0 series." },
  "2024-09-19": { id: "Versi ulang tahun pertama, sekaligus penutup seri 1.0.", en: "The first anniversary version, and the finale of the 1.0 series." },
  "2023-10-26": { id: "Server global dibuka di iOS, Android, dan PC.", en: "The global server opened on iOS, Android and PC." },
};
const update = VERSI.map(([v, nama, tgl, karakter]) => {
  const x = TAMBAH[tgl] ?? {}, judul = v === "Collab" ? nama : v === "1.0" ? null : `Version ${v}: ${nama}`;
  const baru = karakter === "–" ? null : karakter;
  return {
    waktu: `${tgl}T12:00:00Z`, ...(x.besar ? { besar: true } : {}), kode: x.kode ?? [],
    id: [judul ?? "Rilis global", x.id ?? (baru ? `Karakter baru: ${baru}.` : "Cerita dan event baru.")],
    en: [judul ?? "Global release", x.en ?? (baru ? `New character: ${baru}.` : "New story and events.")],
    ...(x.rincian ? { rincian: x.rincian } : {}),
  };
});

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Hadiah Versi 4.0, Pola Kode & Daftar Versi", "Version 4.0 Rewards, Code Patterns & Versions"),
    update: t(
      "Semua versi Reverse: 1999 dari rilis global sampai 4.0, lengkap dengan tanggal, nama cerita, dan karakter barunya.",
      "Every Reverse: 1999 version from the global release to 4.0, with dates, story names and new characters.",
    ),
    panduan: t(
      "Hadiah gratis versi 4.0, kapan kode baru keluar dan habis, daftar semua versi dan karakternya, kolaborasi, dan ulang tahun.",
      "Free version 4.0 rewards, when new codes appear and expire, every version with its characters, collabs and anniversaries.",
    ),
  },
  diperbarui: "2026-12-21T11:00:00Z",
  ringkas: t(
    "Reverse: 1999 adalah RPG strategi giliran dari Bluepoch tentang Vertin, yang menyelamatkan orang dari \"Storm\", badai yang memutar balik waktu. Server globalnya dibuka 26 Oktober 2023 untuk iOS, Android, dan PC, dan versi baru datang kira-kira tiap enam minggu.",
    "Reverse: 1999 is a turn-based strategy RPG by Bluepoch about Vertin, who saves people from the \"Storm\" that turns back time. Its global server opened on 26 October 2023 for iOS, Android and PC, and a new version arrives roughly every six weeks.",
  ),
  mendatang: [
    {
      sampai: "2027-01-04T04:59:00Z",
      id: ["Event Discord The Sky Will Witness sampai 4 Januari, 11.59 WIB", "Ikuti di Discord resminya untuk sampai 120 Clear Drop."],
      en: ["The Sky Will Witness Discord event runs until 4 January, 04:59 UTC", "Take part on the official Discord for up to 120 Clear Drops."],
    },
    {
      sampai: "2027-01-28T10:00:00Z",
      id: ["Hadiah versi 4.0 sampai 28 Januari", "Login untuk 10 summon, 20 Unilog, dan dua karakter 6★. Rinciannya ada di halaman panduan."],
      en: ["Version 4.0 rewards run until 28 January", "Log in for 10 summons, 20 Unilogs and two 6★ characters. The guide page has the details."],
    },
  ],
  ejaan: [
    { kode: "5YRBRF9", id: "tujuh karakter: angka 5 di depan dan 9 di belakang, tanpa huruf O atau angka nol", en: "seven characters: a 5 in front and a 9 at the end, with no letter O or zero" },
  ],
  ditolak: t(
    "Tukarkan lewat Settings di menu kiri bawah, lalu tab Account, lalu Exchange Code Reward. Besar kecil hurufnya tidak berpengaruh. Kalau ditolak, biasanya kodenya sudah habis: kode dari siaran preview cuma bertahan sekitar dua hari.",
    "Redeem in Settings at the lower left, then the Account tab, then Exchange Code Reward. Capital letters do not matter. If a code is rejected it has usually expired: codes from a preview stream only last about two days.",
  ),
  tabel: [
    {
      judul: t("Semua versi dan karakter barunya", "Every version and its new characters"),
      ket: t("Dari pengumuman rilis di Discord resminya. Tanda – berarti karakternya tidak disebut di pengumuman itu.", "From the release announcements on the official Discord. A – means that post did not name a character."),
      kolom: { id: ["Versi", "Nama", "Rilis", "Karakter baru"], en: ["Version", "Name", "Released", "New characters"] },
      data: VERSI,
    },
  ],
  angka: [
    {
      judul: t("Hadiah gratis versi 4.0", "Free rewards in version 4.0"),
      ket: t("17 Desember 2026 sampai 28 Januari 2027. Dari jadwal hadiah resmi yang dibagikan 5 Desember 2026.", "17 December 2026 to 28 January 2027. From the official reward schedule shared on 5 December 2026."),
      baris: [
        { nama: t("10 summon", "10 summons"), id: "Cukup login sekali.", en: "Just log in once." },
        { nama: "20 Unilog", id: "Satu tiap hari login, dalam dua putaran. Putaran kedua mulai 7 Januari.", en: "One for each day you log in, over two rounds. The second round starts on 7 January." },
        { nama: t("Event 12 hari", "The 12-day event"), id: "10 summon lagi, satu karakter 6★ yang belum kamu punya, dan satu karakter 6★ Euphoria pilihanmu.", en: "10 more summons, a 6★ character you do not own, and a 6★ Euphoria character of your choice." },
        { nama: "3310 Clear Drop", id: "Dari cerita utama dan event baru.", en: "From the new main story and events." },
        { nama: t("Garment Voyager", "Voyager's garment"), id: "Gabungkan dua hadiah login, Roar Jukebox dan Cut-to-fit Garment.", en: "Combine two login rewards, the Roar Jukebox and the Cut-to-fit Garment." },
        { nama: t("Garment Regulus", "Regulus's garment"), id: "Login mulai 24 Desember.", en: "Log in from 24 December." },
        { nama: "37", id: "Bahan upgrade Euphoria dan satu Psychube, juga dari login.", en: "A Euphoria upgrade item and a Psychube, also from logging in." },
      ],
    },
    {
      judul: t("Kapan kode baru keluar, dan berapa lama hidupnya", "When new codes come out, and how long they last"),
      ket: t("Dirangkum dari pengumuman kode resmi, April 2025 sampai Desember 2026.", "Worked out from the official code announcements, April 2025 to December 2026."),
      baris: [
        { nama: t("Siaran preview", "Preview streams"), id: "3 kode dengan total 240 Clear Drop, sekitar 12 hari sebelum versi besar. Habis dalam 2 hari, jadi tukarkan hari itu juga.", en: "3 codes worth 240 Clear Drops in total, about 12 days before a big version. They end within 2 days, so redeem them the same day." },
        { nama: t("Hitung mundur", "Countdown"), id: "1 kode tiap hari selama 3 hari terakhir sebelum versi baru. Kode versi 4.0 habis 18 Desember pukul 11.59 WIB, sehari setelah rilis.", en: "1 code a day for the last 3 days before a new version. The version 4.0 codes ended on 18 December at 04:59 UTC, the day after release." },
        { nama: "Headonion", id: "Hampir tiap edisi majalah komunitas di Discord-nya memuat kode. Edisi 053 terbit 4 Desember.", en: "Almost every issue of the community magazine on Discord includes a code. Issue 053 came out on 4 December." },
        { nama: t("Kode permanen", "Permanent codes"), id: "5YRBRF9 dibagikan sejak minggu pertama rilis dan diumumkan tanpa batas waktu.", en: "5YRBRF9 has been around since release week and was announced without an end date." },
      ],
    },
    {
      judul: t("Untuk pemain baru", "For new players"),
      ket: t("Banner pemula diperbarui di versi 3.8.", "The beginner banner was updated in version 3.8."),
      baris: [
        { nama: "The First Drop of Rain", id: "30 summon gratis, dan minimal satu karakter 6★ pasti kamu dapat di dalamnya.", en: "30 free summons, with at least one 6★ character guaranteed among them." },
        { nama: "Unitone", id: "Pakai Unitone khusus banner ini sebelum banner-nya selesai. Sisanya otomatis berubah jadi Unilog.", en: "Use this banner's own Unitones before you finish it. Leftovers turn into Unilogs automatically." },
        { nama: t("Ukuran unduhan", "Download size"), id: "Sejak versi 3.2, data gamenya sekitar 13 sampai 15 GB di HP dan 20 sampai 23 GB di PC. Pakai Wi-Fi.", en: "Since version 3.2 the game data takes about 13 to 15 GB on phones and 20 to 23 GB on PC. Use Wi-Fi." },
      ],
    },
    {
      judul: t("Versi yang hadiahnya paling besar", "The versions with the biggest rewards"),
      ket: t("Dua jenis versi ini selalu membagikan karakter 6★ atau puluhan summon gratis.", "These two kinds of versions always give away 6★ characters or dozens of free summons."),
      baris: [
        { nama: "Mystery Box Carnival", id: "Tiap akhir tahun atau Januari: versi 2.2, 3.2, dan 4.0. Hadiahnya satu 6★ yang belum kamu punya.", en: "Every year end or January: versions 2.2, 3.2 and 4.0. You get a 6★ you do not own yet." },
        { nama: t("Ulang tahun", "Anniversaries"), id: "Versi 1.9, 2.8, dan 3.7.", en: "Versions 1.9, 2.8 and 3.7." },
        { nama: t("Setengah tahun", "Half anniversaries"), id: "Versi 2.5 dan 3.4, biasanya di bulan April.", en: "Versions 2.5 and 3.4, usually in April." },
      ],
    },
    {
      judul: t("Kolaborasi", "Collaborations"),
      ket: t("Karakter kolaborasi tidak ada di banner biasa.", "Collab characters are not on the regular banners."),
      baris: [
        { nama: "Atomic Heart", id: "23 Juli 2026, dengan The Twins.", en: "23 July 2026, with The Twins." },
        { nama: "Assassin's Creed", id: "7 Agustus 2025, dengan Ezio.", en: "7 August 2025, with Ezio." },
        { nama: "Discovery", id: "November 2024, berupa event web tanpa karakter baru.", en: "November 2024, a web event without a new character." },
      ],
    },
  ],
  lain: [
    {
      id: ["Butuh bantuan akun?", "Tulis ke re1999_gl_cs@bluepoch.com, atau pakai Feedback di layar utama gamenya."],
      en: ["Need help with your account?", "Write to re1999_gl_cs@bluepoch.com, or use Feedback on the game's home screen."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/reverse1999",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Reverse: 1999"],
    en: ["Summarised from the announcements on the", "official Reverse: 1999 Discord"],
  },
  update,
};
