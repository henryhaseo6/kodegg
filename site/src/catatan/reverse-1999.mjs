// Catatan KodeGG untuk Reverse: 1999 (Bluepoch). Bahan: 778 postingan di #announcements dan #community-news Discord resminya
// (29 Sep 2022 sampai 18 Des 2026, diekspor pemilik situs 21 Des 2026; kodenya di worker/src/pengumuman-manual.mjs) beserta
// gambar "Free Rewards Schedule" dan "Great Rewards & Rich Content" versi 4.0. Ditambah 3.819 postingan #twitter-feed (akun X
// resminya, Jul 2023 sampai 21 Des 2026): jadwal banner (reverse-1999-banner.mjs), karakter 6★ tiap versi, dan jadwal 4.0.
// Peluang summon dari wiki Fandom. Banner Drake dan jadwal 4.0 dari gambar "Ver.4.0 Event Calendar" di #uttu-extra-issue (17 Des
// 2026). Halaman Karakter: reverse-1999-karakter.mjs. Bagian pemain baru dan
// banner From the Lake's Heart Januari 2027 dari #newbie-guide & FAQ (14 Des 2026).
//
// Sengaja TIDAK ditulis: harga paket, undian uang tunai, lomba kreator, dan event khusus Discord yang butuh undangan orang lain.
// Tak ada yang diuji di dalam game. Dua halaman topiknya di reverse-1999-topik.mjs (30 Des 2026).
import { BANNER } from "./reverse-1999-banner.mjs";
import { PLAN, PLAN_LAIN, potret, TIM } from "./reverse-1999-karakter.mjs";
import { topik } from "./reverse-1999-topik.mjs";
const t = (id, en) => ({ id, en });
/** [versi, nama, tanggal rilis, karakter 6★ baru]. Terbaru dulu. */
export const VERSI = [
  ["4.0", "Pa gur yv y porthaur?", "2026-12-17", "Huntsworn Lilya, Drake"],
  ["3.9", "Rekindled! Games of the Summer-Gold Sea", "2026-11-05", "Hedone, Narcissus"],
  ["3.8", "The Temporal Scale", "2026-09-24", "Everecho, Cornerstone"],
  ["3.7", "On Another's Sorrow", "2026-08-13", "Rhiannon, Ms. Stranger, Coppélia"],
  ["Collab", "Atomic Heart: Polymerized Dreams", "2026-07-23", "The Twins"],
  ["3.6", "Last and First Principles", "2026-07-02", "Enigma"],
  ["3.5", "The Turquoise Serpent Club", "2026-05-28", "Lorentz Butterfly, Ramona"],
  ["3.4", "Spring Unending", "2026-04-16", "Paper Heron, Cheng Heguang"],
  ["3.3", "The Campaign's Tale", "2026-03-05", "Marsha, Igor"],
  ["3.2", "A Flowing Feast", "2026-01-20", "Beryl, Brume"],
  ["3.1", "The Midnight Whistle", "2025-12-11", "Rubuska, Corvus"],
  ["3.0", "A Long Long Way", "2025-10-30", "Sentinel, Charon"],
  ["2.8", "Paradise Regained", "2025-09-19", "Nautika, Moldir, Ulrich"],
  ["Collab", "Assassin's Creed", "2025-08-07", "Ezio, Kassandra"],
  ["2.7", "1987 Cosmic Overture", "2025-07-03", "Hissabeth, Kiperina"],
  ["2.6", "Folie et Déraison", "2025-05-29", "Recoleta, Aleph"],
  ["2.5", "Showdown in Chinatown", "2025-04-24", "Liang Yue, Noire"],
  ["2.4", "Last Evenings on Earth", "2025-03-27", "Barcarola, Fatutu"],
  ["2.3", "Chronicles of Uluru: London Dawning", "2025-02-20", "Willow, Flutterpage"],
  ["2.2", "Tristes Tropiques", "2025-01-09", "Anjo Nala, Lopera"],
  ["2.1", "Route 77: The Haunted Highway", "2024-12-05", "Tuesday, Argus"],
  ["2.0", "Floor it! To the Golden City", "2024-10-31", "Mercuria, J"],
  ["1.9", "Vereinsamt", "2024-09-19", "Lucy, Kakania, Semmelweis"],
  ["1.8", "Farewell, Rayashki", "2024-08-15", "Vila, Windsong"],
  ["1.7", "E lucevan le stelle", "2024-07-11", "Isolde, Marcus"],
  ["1.6", "Notes on Shuori", "2024-05-30", "Jiu Niangzi, Getian"],
  ["1.5", "Revival! The Uluru Games", "2024-04-18", "Spathodea, Ezra"],
  ["1.4", "The Prisoner in the Cave", "2024-02-29", "37, 6"],
  ["1.3", "Journey to Mor Pankh", "2024-01-18", "Kaalaa Baunaa, Shamane"],
  ["1.2", "A Nightmare at Green Lake", "2023-12-07", "Tooth Fairy, Jessica"],
  ["1.1", "The Theft of the Rimet Cup", "2023-11-09", "Melania, Pickles"],
  ["1.0", "Global release", "2023-10-26", "–"],
];
/** Kode dan catatan tambahan untuk entri update, menurut tanggal rilisnya. */
const TAMBAH = {
  "2026-12-17": { kode: ["TheFirstChiming", "CheersToCreators", "HappyNewYear2027", "1217CarnivalUnveiled", "CodeofChivalry", "TempestWitch", "LilyainHotPursuit", "GunsNDrake", "MysteryBoxCamelot"], besar: true,
    id: "Versi Mystery Box Carnival dengan 40 summon gratis, cerita utama baru, dan dua karakter 6★.",
    en: "The Mystery Box Carnival version, with 40 free summons, a new main story chapter and two 6★ characters.",
    rincian: {
      id: ["Karakter: Huntsworn Lilya (Carnival Limited) dan Drake", "Summon: 40 gratis dari login dan event", "Clear Drop: 3310 dari cerita utama dan event", "Karakter gratis: satu 6★ yang belum kamu punya, dan satu 6★ Euphoria pilihanmu", "Sistem baru: Corner of the Otherworld", "Siaran The First Chiming: tiga kode dengan total 90 Clear Drop dan hadiah lain, sampai 3 Januari"],
      en: ["Characters: Huntsworn Lilya (Carnival Limited) and Drake", "Summons: 40 free from logins and events", "Clear Drops: 3310 from the main story and events", "Free characters: a 6★ you do not own yet, and a 6★ Euphoria of your choice", "New system: Corner of the Otherworld", "The First Chiming stream: three codes for a total of 90 Clear Drops and more, until 3 January"],
    } },
  "2026-11-05": { besar: true, id: "Petualangan di pulau Ephaistonos, dengan Hedone dan Narcissus sebagai karakter baru.", en: "An adventure on the island of Ephaistonos, with Hedone and Narcissus as the new characters." },
  "2026-09-24": { besar: true, id: "Datang bersama banner pemula yang diperbarui: 30 summon gratis dengan jaminan satu karakter 6★.", en: "It came with an updated beginner banner: 30 free summons with one guaranteed 6★ character.",
    rincian: {
      id: ["Karakter: Everecho dan Cornerstone", "The First Drop of Rain: 30 summon gratis untuk pemain baru", "Garment: satu Paid Garment pilihan gratis selama event, atau 1.680 Crystal Drop"],
      en: ["Characters: Everecho and Cornerstone", "The First Drop of Rain: 30 free summons for new players", "Garment: one paid garment of your choice for free during the event, or 1,680 Crystal Drops"],
    } },
  "2026-08-13": { kode: ["Ms.Familiar"], besar: true, id: "Versi ulang tahun ketiga.", en: "The third anniversary version.",
    rincian: {
      id: ["Karakter: Rhiannon (Anniversary Limited) dan Ms. Stranger", "Karakter gratis: Coppélia (6★), cukup login", "Summon: 45 gratis dari login dan sign-in", "Prize of the Past: bonus 15 summon untuk 7 hari sign-in di September"],
      en: ["Characters: Rhiannon (Anniversary Limited) and Ms. Stranger", "Free character: Coppélia (6★), just for logging in", "Summons: 45 free from logins and sign-ins", "Prize of the Past: a 15-summon bonus for 7 days of sign-ins in September"],
    } },
  "2026-07-23": { besar: true, id: "Kolaborasi dengan Atomic Heart. The Twins hanya muncul di sini.", en: "A collaboration with Atomic Heart. The Twins are exclusive to it." },
  "2026-04-16": { kode: ["PaperHeronLiveHost0404", "HalfAnnivLive0404", "PaperCuttingHeron", "ChengOnPatrol", "HalfAnniUnending"], besar: true,
    id: "Versi ulang tahun ke-2,5, dengan 100 pull gratis selama 10 hari.", en: "The 2.5th anniversary version, with 100 free pulls over 10 days." },
  "2026-01-20": { besar: true, id: "Versi Mystery Box Carnival, dan mesin gamenya diganti. Semua orang harus mengunduh ulang datanya.", en: "A Mystery Box Carnival version, and the game moved to a new engine. Everyone had to download the data again." },
  "2025-10-30": { besar: true, id: "Awal seri 3.0.", en: "The start of the 3.0 series." },
  "2025-09-19": { kode: ["UlrichWatchYourHead"], id: "Versi ulang tahun kedua, dengan 30 summon dan karakter 6★ Ulrich gratis.", en: "The second anniversary version, with 30 free summons and the 6★ character Ulrich for free." },
  "2025-08-07": { besar: true, id: "Kolaborasi dengan Assassin's Creed, dengan Ezio, Kassandra, dan 40 summon gratis.", en: "A collaboration with Assassin's Creed, with Ezio, Kassandra and 40 free summons." },
  "2025-03-27": { kode: ["7StarRocket1999"], id: "Karakter baru: Barcarola dan Fatutu. Kodenya dibagikan 1 April.", en: "New characters: Barcarola and Fatutu. The code was shared on 1 April." },
  "2025-04-24": { kode: ["ShowdowninChinatown0424", "KungFuOfficerDebut"], id: "Versi ulang tahun ke-1,5.", en: "The 1.5th anniversary version." },
  "2025-01-09": { id: "Versi Mystery Box Carnival 2025, dengan Anjo Nala dan Lopera.", en: "The 2025 Mystery Box Carnival version, with Anjo Nala and Lopera." },
  "2024-10-31": { id: "Awal seri 2.0.", en: "The start of the 2.0 series." },
  "2024-09-19": { id: "Versi ulang tahun pertama, sekaligus penutup seri 1.0. Semmelweis (6★) dibagikan gratis.", en: "The first anniversary version, and the finale of the 1.0 series. Semmelweis (6★) was given away for free." },
  "2023-10-26": { id: "Server global dibuka di iOS, Android, dan PC.", en: "The global server opened on iOS, Android and PC." },
};
/**
 * Gambar rilis resmi tiap versi (karya Bluepoch, dari pengumuman "is now available!" di #announcements), dikecilkan ke lebar 768 dan 1200
 * (layar HP rapat butuh sekitar 1.100; sumber 1.6 cuma 800):
 * public/assets/catatan/r1999/. Versi 1.1 tak punya. Kalau Bluepoch minta dihapus: hapus foldernya dan baris `gambar` di bawah.
 */
const berkasGambar = (v, nama) => (v === "Collab" ? (nama.startsWith("Atomic") ? "atomic-heart" : "assassins-creed") : v);
const update = VERSI.map(([v, nama, tgl, karakter]) => {
  const x = TAMBAH[tgl] ?? {}, judul = v === "Collab" ? nama : v === "1.0" ? null : `Version ${v}: ${nama}`;
  const baru = karakter === "–" ? null : karakter;
  const gambar = v === "1.1" ? null : { src: `/assets/catatan/r1999/${berkasGambar(v, nama)}.webp`, ...(v === "1.6" ? {} : { besar: `/assets/catatan/r1999/${berkasGambar(v, nama)}-1200.webp` }), lebar: 768, tinggi: v === "1.2" ? 402 : 432, id: `Gambar rilis resmi Reverse: 1999 ${judul ?? "Rilis global"}`, en: `Official release art for Reverse: 1999 ${judul ?? "Global release"}` };
  return {
    ...(gambar ? { gambar } : {}),
    waktu: `${tgl}T12:00:00Z`, ...(x.besar ? { besar: true } : {}), kode: x.kode ?? [],
    id: [judul ?? "Rilis global", x.id ?? (baru ? `Karakter 6★ baru: ${baru}.` : "Cerita dan event baru.")],
    en: [judul ?? "Global release", x.en ?? (baru ? `New 6★ characters: ${baru}.` : "New story and events.")],
    ...(x.rincian ? { rincian: x.rincian } : {}),
  };
});

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Tim, Banner 4.0 & Pemain Baru", "Teams, 4.0 Banners & New Players"),
    update: t(
      "Semua versi Reverse: 1999 dari rilis global sampai 4.0, lengkap dengan tanggal, nama cerita, dan karakter barunya.",
      "Every Reverse: 1999 version from the global release to 4.0, with dates, story names and new characters.",
    ),
    panduan: t(
      "Banner versi 4.0, tim untuk tujuh karakter limited, cara main 17 tim, dan 200 lebih summon gratis untuk pemain baru.",
      "Version 4.0 banners, teams for seven limited characters, how to play 17 teams, and over 200 free summons for new players.",
    ),
  },
  diperbarui: "2027-01-01T11:28:00Z",
  revisi: [
    { waktu: "2026-12-30T09:18:00Z", di: ["panduan"], id: "Dua halaman topik baru: tim untuk tujuh karakter limited, dan urutan kartu 17 tim. Ditambah event web Natal, hitung mundur tahun baru, dan panduan farming versi 4.0.", en: "Two new topic pages: teams for the seven limited characters, and card orders for 17 teams. Also added: the Christmas web event, the New Year countdown and the version 4.0 farming guide." },
  ],
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman yang lebih rinci, dengan gambar tiap tim.", "More detailed pages, with a picture of every team."),
  },
  ringkas: t(
    "Reverse: 1999 adalah RPG strategi giliran dari Bluepoch tentang Vertin, yang menyelamatkan orang dari \"Storm\", badai yang memutar balik waktu. Server globalnya dibuka 26 Oktober 2023 untuk iOS, Android, dan PC, dan versi baru datang kira-kira tiap enam minggu.",
    "Reverse: 1999 is a turn-based strategy RPG by Bluepoch about Vertin, who saves people from the \"Storm\" that turns back time. Its global server opened on 26 October 2023 for iOS, Android and PC, and a new version arrives roughly every six weeks.",
  ),
  mendatang: [
    {
      sampai: "2027-01-28T09:59:00Z",
      id: ["Just One More Sip sampai 28 Januari", "Game web Natal di reverse1999.bluepoch.com/event/OneMoreSip. Hadiahnya 60 Clear Drop."],
      en: ["Just One More Sip runs until 28 January", "A Christmas web game at reverse1999.bluepoch.com/event/OneMoreSip. It gives 60 Clear Drops."],
    },
    {
      sampai: "2027-01-07T09:59:00Z",
      id: ["Banner ulang Beryl sampai 7 Januari, 16.59 WIB", "On Fate's Cue. Beryl karakter Carnival Limited, jadi tidak ada di banner biasa."],
      en: ["Beryl's rerun ends on 7 January, 09:59 UTC", "On Fate's Cue. Beryl is a Carnival Limited character, so regular banners do not have them."],
    },
    {
      sampai: "2027-01-04T04:59:00Z",
      id: ["Event Discord The Sky Will Witness sampai 4 Januari, 11.59 WIB", "Ikuti di Discord resminya untuk sampai 120 Clear Drop."],
      en: ["The Sky Will Witness Discord event runs until 4 January, 04:59 UTC", "Take part on the official Discord for up to 120 Clear Drops."],
    },
    {
      sampai: "2027-01-12T09:59:00Z",
      id: ["Banner Kiperina sampai 12 Januari, 16.59 WIB", "Wirewalking in Zero Gravity, banner reguler yang menggantikan banner Flutterpage."],
      en: ["Kiperina's banner runs until 12 January, 09:59 UTC", "Wirewalking in Zero Gravity, the regular banner that replaced Flutterpage's."],
    },
    {
      sampai: "2027-01-22T09:59:00Z",
      id: ["From the Lake's Heart, 1 sampai 22 Januari", "Banner pilihan karakter limited lama: Nautika, Lucy, Anjo Nala, Liang Yue, atau Jiu Niangzi."],
      en: ["From the Lake's Heart, 1 to 22 January", "A selection banner for past limited characters: Nautika, Lucy, Anjo Nala, Liang Yue or Jiu Niangzi."],
    },
    {
      sampai: "2027-01-28T09:59:00Z",
      id: ["Banner Drake, 7 sampai 28 Januari", "To Be and to Burn. Drake (Beast) adalah karakter 6★ baru kedua di versi 4.0."],
      en: ["Drake's banner, 7 to 28 January", "To Be and to Burn. Drake (Beast) is the second new 6★ character in version 4.0."],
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
  // Halaman /karakter/ (lib/halaman-game.mjs).
  karakter: {
    topik: t("Kode Resonance Plan, Tim & Riwayat Banner", "Resonance Plan Codes, Teams & Banner History"),
    ket: t(
      "Kode Resonance Plan siap salin untuk 133 karakter, tim tiap arketipe, dan kapan tiap karakter 6★ terakhir dapat banner.",
      "Copy-ready Resonance Plan codes for 133 characters, teams for each archetype, and when each 6★ character last had a banner.",
    ),
    tabel: [
      {
        judul: t("Kode Resonance Plan", "Resonance Plan codes"),
        ket: t(
          "Kode ini memasang susunan Resonance sekaligus: buka Load Settings, pilih Use Resonance/Reasoning Plan, lalu masukkan kodenya. E1 dan E2 berarti dengan Euphoria pertama atau kedua. Beberapa karakter memang berbagi kode yang sama. Ditulis pemain di forum Discord resminya, kebanyakan pada Juni 2026, jadi bukan satu-satunya build yang bagus.",
          "Each code sets a whole Resonance layout at once: open Load Settings, choose Use Resonance/Reasoning Plan, then enter the code. E1 and E2 mean with the first or second Euphoria. Some characters do share the same code. Players wrote these on the official Discord forum, mostly in June 2026, so they are not the only good builds.",
        ),
        kolom: { id: ["Karakter", "Kode", "Arketipe"], en: ["Character", "Code", "Archetype"] }, salin: 1,
        data: PLAN, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Kode Resonance Plan karakter lainnya", "Resonance Plan codes for other characters"),
        ket: t(
          "Kebanyakan karakter bintang rendah yang sering dipakai pemain baru. Kodenya dari Resonance Sheet yang disusun pemain dan dibagikan di Discord resminya, versi 17 Desember 2026. Yang ditulis adalah saran utamanya.",
          "Mostly lower-star characters that new players often use. The codes come from the player-made Resonance Sheet shared on the official Discord, as of 17 December 2026. Only its main recommendation is listed.",
        ),
        kolom: { id: ["Karakter", "Kode", "Untuk"], en: ["Character", "Code", "Built for"] }, salin: 1,
        data: PLAN_LAIN, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Tim tiap arketipe", "Teams for each archetype"),
        ket: t(
          "Dari panduan pemain di forum yang sama, September sampai Desember 2026. Pilih satu carry, lalu isi dengan utility dan sustain dari baris yang sama. Kolom terakhir berisi karakter arketipe lain yang juga cocok.",
          "From the player guides on the same forum, September to December 2026. Pick one carry, then fill up with utility and sustain from the same row. The last column has characters from other archetypes that also fit.",
        ),
        kolom: { id: ["Arketipe", "Carry", "Utility", "Sustain", "Tambahan"], en: ["Archetype", "Carry", "Utility", "Sustain", "Extra"] },
        data: TIM, ikon: { url: potret, kolom: [1, 2, 3, 4] },
      },
      {
        judul: t("Riwayat banner tiap karakter 6★", "Banner history of every 6★ character"),
        ket: t(
          "Server global, dari pengumuman sampai 27 Desember 2026, urut dari banner terbaru. Yang dihitung cuma banner yang memajang karakter itu sendiri. Kolom Ripples adalah hari terakhir karakternya bisa dipilih di Ripples on the Water. Kolom Euphoria adalah versi saat Euphoria-nya keluar.",
          "Global server, from announcements up to 27 December 2026, newest banner first. Only banners featuring that one character are counted. The Ripples column is the last day the character could be picked on Ripples on the Water. The Euphoria column is the version their Euphoria arrived in.",
        ),
        kolom: { id: ["Karakter", "Banner terakhir", "Berapa kali", "Ripples", "Euphoria", "Afflatus"], en: ["Character", "Last banner", "Times", "Ripples", "Euphoria", "Afflatus"] },
        data: BANNER, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Semua versi dan karakter barunya", "Every version and its new characters"),
        ket: t("Dari pengumuman rilis dan banner resminya. Cuma karakter 6★ yang ditulis.", "From the official release and banner announcements. Only 6★ characters are listed."),
        kolom: { id: ["Versi", "Nama", "Rilis", "Karakter 6★ baru"], en: ["Version", "Name", "Released", "New 6★ characters"] },
        data: VERSI, ikon: { url: potret, kolom: [3] },
      },
    ],
    sumber: {
      url: "https://discord.gg/reverse1999",
      id: ["Kode dan timnya dari guides-and-builds dan faq-resources, jadwal bannernya dari pengumuman akun resminya. Semuanya di", "Discord resmi Reverse: 1999"],
      en: ["The codes and teams come from guides-and-builds and faq-resources, and the banner dates from the official account's posts. All of it is on the", "official Reverse: 1999 Discord"],
    },
  },
  angka: [
    ...topik,
    {
      judul: t("Jawaban cepat", "Quick answers"),
      ket: t("Pertanyaan yang paling berguna untuk versi 4.0. Tiap jawaban punya halaman lengkapnya.", "The most useful questions for version 4.0. Each answer has a full page."),
      baris: [
        { nama: t("Pemain baru sebaiknya ambil siapa?", "Who should new players get?"), id: "Huntsworn Lilya, sampai 28 Januari. 268 summon gratis di versi ini cukup untuk menjaminnya, dan 37 untuk timnya juga gratis.", en: "Huntsworn Lilya, until 28 January. The 268 free summons in this version are enough to guarantee her, and 37 for her team is free too.", kelas: "limited-teams" },
        { nama: t("Pilih siapa di From the Lake's Heart?", "Who to pick on From the Lake's Heart?"), id: "Nautika, lalu Lucy, menurut urutan saran resminya. Banner-nya buka 1 sampai 22 Januari.", en: "Nautika, then Lucy, in the official suggested order. The banner is open from 1 to 22 January.", kelas: "limited-teams" },
        { nama: t("Belum punya karakter di tim itu?", "Missing a character from the team?"), id: "Panduan resminya memberi pengganti untuk banyak slot. J E1, misalnya, bisa diganti Kiperina atau Marsha.", en: "The official guide lists stand-ins for many slots. J E1, for example, can be swapped for Kiperina or Marsha.", kelas: "limited-teams" },
        { nama: t("Kartu mana yang dimainkan dulu?", "Which cards do I play first?"), id: "Tergantung timnya. Kami menulis urutan kartu ronde awal untuk 17 tim, dari Pursuit sampai Poison.", en: "It depends on the team. We list the opening card order for 17 teams, from Pursuit to Poison.", kelas: "team-rotations" },
      ],
    },
    {
      judul: t("Banner sekarang dan berikutnya", "Current and upcoming banners"),
      ket: t("Per 30 Desember 2026. Semuanya berganti pukul 17.00 WIB.", "As of 30 December 2026. All of them change at 10:00 UTC."),
      baris: [
        { nama: "The Unswerving Navigator", id: "Huntsworn Lilya (Star), sampai 28 Januari. Ini Carnival Limited, dan hitungan guarantee-nya tidak dibagi dengan banner lain.", en: "Huntsworn Lilya (Star), until 28 January. This is Carnival Limited, and its guarantee is not shared with other banners." },
        { nama: "On Fate's Cue", id: "Beryl (Intellect), sampai 7 Januari. Banner ulang Carnival Limited dengan hitungan guarantee sendiri.", en: "Beryl (Intellect), until 7 January. A Carnival Limited rerun with its own guarantee count." },
        { nama: "Wirewalking in Zero Gravity", id: "Kiperina (Star), sampai 12 Januari. Ini banner reguler yang ganti tiap 14 hari, dengan Barbara (Spirit) dan Tennant (Beast) sebagai 5★ rate-up.", en: "Kiperina (Star), until 12 January. This is the regular banner that changes every 14 days, with Barbara (Spirit) and Tennant (Beast) as the 5★ rate-ups." },
        { nama: "Ripples on the Water", id: "Pilih satu dari 37, Centurion, Voyager, Isolde, J, atau Regulus, sampai 28 Januari. Pilihannya bisa diganti kapan saja.", en: "Pick one of 37, Centurion, Voyager, Isolde, J or Regulus, until 28 January. You can change your pick at any time." },
        { nama: "From the Lake's Heart", id: "Pilih satu karakter limited lama, 1 sampai 22 Januari: Nautika, Lucy, Anjo Nala, Liang Yue, atau Jiu Niangzi.", en: "Pick one past limited character, 1 to 22 January: Nautika, Lucy, Anjo Nala, Liang Yue or Jiu Niangzi." },
        { nama: "To Be and to Burn", id: "Drake (Beast), karakter 6★ baru, 7 sampai 28 Januari.", en: "Drake (Beast), a new 6★ character, 7 to 28 January." },
      ],
    },
    {
      judul: t("Karakter limited dan kapan kembali", "Limited characters and when they return"),
      ket: t("Mereka tidak masuk banner biasa. Pola di bawah dari jadwal dua tahun terakhir, bukan janji resmi.", "They never join the regular banners. The pattern below comes from the last two years of schedules, not from an official promise."),
      baris: [
        { nama: "Mystery Box Carnival", id: "Anjo Nala, Beryl, dan Huntsworn Lilya. Anjo Nala dan Beryl masing-masing kembali di Carnival berikutnya.", en: "Anjo Nala, Beryl and Huntsworn Lilya. Anjo Nala and Beryl each came back in the following Carnival." },
        { nama: "Dushuo Festival", id: "Jiu Niangzi, Liang Yue, dan Paper Heron. Yang dari tahun sebelumnya kembali di awal Mei.", en: "Jiu Niangzi, Liang Yue and Paper Heron. The previous year's character returns in early May." },
        { nama: t("Ulang tahun", "Anniversary"), id: "Lucy, Nautika, dan Rhiannon. Lucy kembali di Oktober 2025, dan Nautika di Agustus 2026.", en: "Lucy, Nautika and Rhiannon. Lucy came back in October 2025, and Nautika in August 2026." },
        { nama: "From the Lake's Heart", id: "Banner pilihan khusus karakter limited lama, dan sudah dua kali dibuka di 2026. Untuk pemain baru, urutan saran resminya: Nautika, Lucy, Anjo Nala, Liang Yue, lalu Jiu Niangzi.", en: "A selection banner just for past limited characters, opened twice in 2026. For new players, the official suggested order is Nautika, Lucy, Anjo Nala, Liang Yue, then Jiu Niangzi.", kelas: "limited-teams" },
        { nama: t("Kolaborasi", "Collabs"), id: "Ezio, Kassandra, dan The Twins belum pernah kembali.", en: "Ezio, Kassandra and The Twins have never come back." },
      ],
    },
    {
      judul: t("Cara kerja summon", "How summons work"),
      ket: t("Peluangnya dari wiki komunitas. Jadwalnya dari pengumuman banner resmi.", "The rates come from the community wiki. The schedule comes from the official banner posts."),
      baris: [
        { nama: "6★", id: "Peluangnya 1,5%, dan pasti dapat dalam 70 summon. Setelah 60 summon tanpa 6★, peluangnya naik jadi 4%, lalu bertambah 2,5% tiap summon.", en: "The rate is 1.5%, with one guaranteed within 70 summons. After 60 summons without a 6★ it rises to 4%, then by another 2.5% per summon." },
        { nama: "Rate-up", id: "Separuh dari 6★ yang keluar adalah karakter di bannernya. Kalau meleset, 6★ berikutnya pasti karakter itu.", en: "Half of all 6★ pulls are the featured character. If you miss, the next 6★ is guaranteed to be that character." },
        { nama: t("Banner reguler", "Regular banner"), id: "Ganti tiap Selasa, 14 hari sekali. Yang paling sering muncul adalah 6, sudah lima kali.", en: "Changes on a Tuesday, every 14 days. The most frequent character is 6, with five banners so far." },
        { nama: t("Paling lama menunggu", "The longest wait"), id: "Centurion, tanpa banner sendiri sejak 30 Januari 2024. Sekarang bisa dipilih di Ripples on the Water.", en: "Centurion, without their own banner since 30 January 2024. You can pick them on Ripples on the Water right now." },
      ],
    },
    {
      judul: t("Jadwal versi 4.0", "Version 4.0 schedule"),
      ket: t("Yang baru mulai pukul 17.00 WIB di tanggalnya.", "New things start at 10:00 UTC on the day."),
      baris: [
        { nama: t("24 Desember", "24 December"), id: "Garment Regulus The Greatest Chord, event Art of Illumination, The Sun's Thrall di Mane's Bulletin, Anecdote Beryl dengan Psychube 5★ Greed sampai 7 Januari, dan event A Snowflake Like No Other dengan 180 Clear Drop sampai 7 Januari.", en: "Regulus's garment The Greatest Chord, the Art of Illumination event, The Sun's Thrall in Mane's Bulletin, Beryl's Anecdote with the 5★ Psychube Greed until 7 January, and A Snowflake Like No Other with 180 Clear Drops until 7 January." },
        { nama: t("29 Desember", "29 December"), id: "Banner reguler Wirewalking in Zero Gravity dengan Kiperina, sampai 12 Januari.", en: "The regular banner Wirewalking in Zero Gravity with Kiperina, until 12 January." },
        { nama: t("31 Desember", "31 December"), id: "Distortion of Faith Type II di Mane's Bulletin.", en: "Distortion of Faith Type II in Mane's Bulletin." },
        { nama: t("1 Januari", "1 January"), id: "Banner pilihan From the Lake's Heart dibuka sampai 22 Januari. Lucidscape diulang, dengan 700 Clear Drop. The First Chiming, siaran karya penggemar untuk tahun baru, mulai pukul 17.00 WIB.", en: "The From the Lake's Heart selection banner opens until 22 January. Lucidscape resets, with 700 Clear Drops. The First Chiming, the New Year livestream with fan creations, starts at 10:00 UTC." },
        { nama: t("7 Januari", "7 January"), id: "Banner Drake dan putaran kedua login harian dimulai, dan banner Beryl selesai. Event Critter Crash: Roaming in Mor Pankh juga dibuka.", en: "Drake's banner and the second round of daily logins start, and Beryl's banner ends. The Critter Crash: Roaming in Mor Pankh event opens too." },
        { nama: t("16 Januari", "16 January"), id: "Limbo diulang, dengan 700 Clear Drop. Putaran sebelumnya dimulai 16 Desember.", en: "Limbo resets, with 700 Clear Drops. The previous round started on 16 December." },
        { nama: t("21 Januari", "21 January"), id: "Event Silhouettes Along the Thames, dengan 400 Clear Drop. Cuma sampai 28 Januari.", en: "The Silhouettes Along the Thames event, with 400 Clear Drops. It only runs until 28 January." },
        { nama: t("25 Januari", "25 January"), id: "Event web The Gatekeeper's Footnotes, yang membagikan Clear Drop, selesai pukul 11.00 WIB.", en: "The Gatekeeper's Footnotes, a web event that gives out Clear Drops, ends at 04:00 UTC." },
        { nama: t("28 Januari", "28 January"), id: "Versi 4.0 selesai.", en: "Version 4.0 ends." },
      ],
    },
    {
      judul: t("Hadiah gratis versi 4.0", "Free rewards in version 4.0"),
      ket: t("17 Desember 2026 sampai 28 Januari 2027. Dari jadwal hadiah resmi yang dibagikan 5 Desember 2026.", "17 December 2026 to 28 January 2027. From the official reward schedule shared on 5 December 2026."),
      baris: [
        { nama: t("10 summon", "10 summons"), id: "Cukup login sekali.", en: "Just log in once." },
        { nama: "20 Unilog", id: "Satu tiap hari login, dalam dua putaran. Putaran kedua mulai 7 Januari.", en: "One for each day you log in, over two rounds. The second round starts on 7 January." },
        { nama: "Night of Endless Melodies", id: "10 summon, satu 6★ yang belum kamu punya, satu 6★ Euphoria pilihanmu, dan satu 5★ pilihanmu. Login pertama memberi 5 Starlit Plectrum, lalu 1 tiap hari sampai 16.", en: "10 summons, a 6★ you do not own, a 6★ Euphoria of your choice and a 5★ of your choice. The first login gives 5 Starlit Plectrums, then 1 a day up to 16." },
        { nama: "3310 Clear Drop", id: "Dari cerita utama dan event baru. Chapter 14 dan Special Chapter-nya saja sudah memberi 2.130.", en: "From the new main story and events. Chapter 14 and its Special Chapter alone give 2,130." },
        { nama: t("Garment Voyager", "Voyager's garment"), id: "Gabungkan dua hadiah login, Roar Jukebox dan Cut-to-fit Garment.", en: "Combine two login rewards, the Roar Jukebox and the Cut-to-fit Garment." },
        { nama: t("Garment Regulus", "Regulus's garment"), id: "Login mulai 24 Desember.", en: "Log in from 24 December." },
        { nama: "Just One More Sip", id: "60 Clear Drop dari game web Natal, bisa diambil sampai 28 Januari.", en: "60 Clear Drops from a Christmas web game, claimable until 28 January." },
        { nama: "Hello, 2027!", id: "Hitung mundur di Discord resminya. Check-in sekali sehari: 2.000 pemain di hari 1 dan 2 membuka bahan upgrade untuk semua peserta, dan 5.000 pemain membuka 30 Clear Drop.", en: "A countdown on the official Discord. Check in once a day: 2,000 players on days 1 and 2 unlock growth materials for everyone who joins, and 5,000 players unlock 30 Clear Drops." },
        { nama: "37", id: "Bahan upgrade Euphoria dan satu Psychube, juga dari login.", en: "A Euphoria upgrade item and a Psychube, also from logging in." },
      ],
    },
    {
      judul: t("Kapan kode baru keluar, dan berapa lama hidupnya", "When new codes come out, and how long they last"),
      ket: t("Dirangkum dari pengumuman kode resmi, Februari 2024 sampai Desember 2026.", "Worked out from the official code announcements, February 2024 to December 2026."),
      baris: [
        { nama: t("Siaran preview", "Preview streams"), id: "3 kode dengan total 240 Clear Drop, sekitar 10 sampai 13 hari sebelum versi Carnival dan ulang tahun. Habis dalam 2 hari, jadi tukarkan hari itu juga.", en: "3 codes worth 240 Clear Drops in total, about 10 to 13 days before Carnival and anniversary versions. They end within 2 days, so redeem them the same day." },
        { nama: t("Versi kolaborasi", "Collab versions"), id: "1 kode berisi 200 Clear Drop, juga cuma 2 hari. Kode Atomic Heart keluar 10 Juli 2026.", en: "1 code with 200 Clear Drops, also for just 2 days. The Atomic Heart code came out on 10 July 2026." },
        { nama: t("Hitung mundur", "Countdown"), id: "1 kode tiap hari selama 3 hari terakhir sebelum versi baru. Kode versi 4.0 habis 18 Desember pukul 11.59 WIB, sehari setelah rilis.", en: "1 code a day for the last 3 days before a new version. The version 4.0 codes ended on 18 December at 04:59 UTC, the day after release." },
        { nama: "Headonion", id: "Hampir tiap edisi majalah komunitas di Discord-nya memuat kode. Edisi 053 terbit 4 Desember.", en: "Almost every issue of the community magazine on Discord includes a code. Issue 053 came out on 4 December." },
        { nama: t("Kode permanen", "Permanent codes"), id: "5YRBRF9 dibagikan sejak minggu pertama rilis dan diumumkan tanpa batas waktu.", en: "5YRBRF9 has been around since release week and was announced without an end date." },
      ],
    },
    {
      judul: t("Untuk pemain baru", "For new players"),
      ket: t("Dari panduan pemain baru resminya, 14 Desember 2026. Totalnya lebih dari 200 summon tanpa bayar.", "From the official new player guide, 14 December 2026. It adds up to more than 200 summons without paying."),
      baris: [
        { nama: t("Cerita utama", "Main story"), id: "137 summon: 18.820 Clear Drop dari semua stage cerita utama, dan 5.900 lagi dari Traces. Kamu juga dapat White Rum (5★) dan garment Sonetto.", en: "137 summons: 18,820 Clear Drops from every main story stage, and 5,900 more from Traces. You also get White Rum (5★) and Sonetto's garment." },
        { nama: "8 Daily Letters", id: "13 summon dan Dikke (5★) dari 8 hari login.", en: "13 summons and Dikke (5★) from 8 days of logging in." },
        { nama: "The Beginner's Gift Set", id: "30 summon setelah menyelesaikan cerita utama 2ND-15.", en: "30 summons for clearing main story stage 2ND-15." },
        { nama: "Beginning of the Tale", id: "Sekitar 20 summon dari tugas pemula, ditambah 2 Psychube 5★.", en: "Around 20 summons from beginner tasks, plus 2 5★ Psychubes." },
        { nama: "After-Class Exercise", id: "460 Clear Drop dari latihan bertarung.", en: "460 Clear Drops from the combat lessons." },
        { nama: "The First Drop of Rain", id: "30 summon gratis, dan minimal satu karakter 6★ pasti kamu dapat di dalamnya.", en: "30 free summons, with at least one 6★ character guaranteed among them." },
        { nama: t("Clear Drop lain", "More Clear Drops"), id: "Naikkan Bond: pakai karakternya bertarung, ketuk dia di layar utama, dan taruh di Wilderness. Lalu mainkan The Three Doors, Reflections, dan Depths of Myth.", en: "Raise Bond: use the character in battle, tap them on the home screen and place them in the Wilderness. Then play The Three Doors, Reflections and Depths of Myth." },
        { nama: "Reflections", id: "Satu Reflection dibuka dengan 2 Penumbra Can. Kamu dapat 1 tiap minggu sesudah mengambil semua hadiah Weekly Activeness.", en: "Each Reflection opens with 2 Penumbra Cans. You get 1 a week after claiming all of your Weekly Activeness rewards." },
        { nama: "Unitone", id: "Pakai Unitone khusus The First Drop of Rain sebelum banner-nya selesai. Sisanya otomatis berubah jadi Unilog.", en: "Use the Unitones for The First Drop of Rain before you finish it. Leftovers turn into Unilogs automatically." },
        { nama: t("Ukuran unduhan", "Download size"), id: "Sejak versi 3.2, data gamenya sekitar 13 sampai 15 GB di HP dan 20 sampai 23 GB di PC. Pakai Wi-Fi.", en: "Since version 3.2 the game data takes about 13 to 15 GB on phones and 20 to 23 GB on PC. Use Wi-Fi." },
      ],
    },
    {
      judul: t("Jawaban teka-teki cerita utama", "Main story puzzle answers"),
      ket: t("Dari kumpulan jawaban pemain di Discord resminya. Untuk 3-12 dan 4-6, solusinya berupa gambar, jadi buka", "From the players' answer list on the official Discord. The solutions for 3-12 and 4-6 are pictures, so open the"),
      tautan: { url: { id: "https://discord.com/channels/928141101846650890/1190177293776195604", en: "https://discord.com/channels/928141101846650890/1190177293776195604" }, id: "postingan aslinya", en: "original post" },
      baris: [
        { nama: "1-7", id: "Quiet Ravenheart", en: "Quiet Ravenheart" },
        { nama: "1-10", id: "86", en: "86" },
        { nama: "1-15", id: "12", en: "12" },
        { nama: "2-4", id: "Dari gundukan tanah: kanan sampai Cactus, naik satu, kiri sampai Gold, naik dua, kanan ke Homeless, turun satu, kanan lewat dua critter berikutnya sampai ujung, lalu naik satu ke bendera.", en: "From the dirt mound: right to Cactus, up one, left to Gold, up two, right to Homeless, down one, right past the next two critters to the edge, then up one to the flag." },
        { nama: "3-7", id: "Basket, lalu Cabinet", en: "Basket, then Cabinet" },
        { nama: "3-15", id: "Red squirrels and woodpeckers", en: "Red squirrels and woodpeckers" },
        { nama: "5-4", id: "4 years", en: "4 years" },
        { nama: "5-9", id: "Right, lalu left", en: "Right, then left" },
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
        { nama: "Assassin's Creed", id: "7 Agustus 2025, dengan Ezio dan Kassandra.", en: "7 August 2025, with Ezio and Kassandra." },
        { nama: "Discovery", id: "November 2024, berupa event web tanpa karakter baru.", en: "November 2024, a web event without a new character." },
      ],
    },
  ],
  // Alat dan panduan buatan pemain, dari #faq-resources (21 Des 2026); semua tautannya dicek hidup.
  // Farming guide-nya berlisensi CC BY-NC, jadi cuma ditautkan, tidak disalin.
  panduan: {
    judul: t("Alat dan panduan buatan pemain", "Tools and guides made by players"),
    ket: t("Semuanya dalam bahasa Inggris dan dibagikan di Discord resminya.", "All in English and shared on the official Discord."),
    daftar: [
      { nama: "Reverse:1999 Beginner Guide", oleh: "magicalgirloflove, stymenace, neraptor & soytheproton", waktu: "2026-03", url: "https://docs.google.com/spreadsheets/d/1Ca6mrrHKU1SP1-54gbasiAMX_xqL6Ft9e01UPJg4fPg/", id: "urutan perkembangan akun dari awal", en: "how to progress an account from the start" },
      { nama: "Kornblume", oleh: "windbow, fran & zero.day", url: "https://windbow27.github.io/kornblume/", id: "perencana bahan upgrade dan pencatat summon", en: "an upgrade material planner and summon tracker" },
      { nama: "Gnomon", oleh: "_remagi_", waktu: "2025-11", url: "https://reverse1999-gnomon.pages.dev/", id: "database karakter dan Psychube, plus panduan Reveries in the Rain", en: "a character and Psychube database, with a guide to Reveries in the Rain" },
      { nama: "Resonance Sheet", oleh: "bluforest, penguin132 & feell", waktu: "2026-12", url: "https://docs.google.com/spreadsheets/d/1iwL7Otp6IG797DIbQKZ632B4zRvIsJfbna7sPXVrtVk/", id: "susunan Resonance untuk hampir semua karakter, lengkap dengan pilihan kedua", en: "Resonance layouts for almost every character, with second options" },
      { nama: "R1999 Team Rotations", oleh: "yawmoo", waktu: "2026-06", url: "https://docs.google.com/spreadsheets/d/1NoTA0Q-aQmhZemVMxEv6C9INUbjz5pOxb7XLXfGu4pk/", id: "urutan kartu tiap ronde untuk tim populer", en: "round-by-round card orders for popular teams", kelas: ["team-rotations"] },
      { nama: "Milagro Incomprensible", oleh: "hn_ks", waktu: "2026-08", url: "https://sites.google.com/view/milagro-incompresible/home", id: "infografis cara memainkan tiap tim", en: "infographics on how to play each team", kelas: ["team-rotations"] },
      { nama: "Apeiron Cave", oleh: "vaevictis", waktu: "2025-06", url: "https://sites.google.com/view/apeironcave/home", id: "infografis karakter, Euphoria, dan cara memilih healer", en: "infographics on characters, Euphoria and choosing a healer" },
      { nama: "Reveries P0 Clears Database", oleh: { id: "banyak pemain", en: "many players" }, waktu: "2025-02", url: "https://docs.google.com/spreadsheets/d/1RW_8QqAyiIzuG0Zv0supj6aralSJsO1L3qVPYYxs_Og/", id: "tim yang menamatkan Reveries in the Rain tanpa Portrait", en: "teams that cleared Reveries in the Rain without Portraits" },
      { nama: "4.0 Material Farming Guide", oleh: "Kenhel", waktu: "2026-12", url: "https://discord.com/channels/928141101846650890/1586366313465643109", id: "stage terbaik untuk tiap bahan upgrade, juga untuk pemain yang baru sampai chapter 9", en: "the best stage for each upgrade material, including for players who are only up to chapter 9" },
      { nama: "New Player Team Building Guide", oleh: "Ms. Radio", waktu: "2026-12", url: "https://discord.com/channels/928141101846650890/1581949316392558663", id: "panduan tim resmi untuk karakter limited versi 4.0", en: "the official team guide for the version 4.0 limited characters", kelas: ["limited-teams"] },
      { nama: "Guide Index", oleh: "Ms. Radio", waktu: "2026-12", url: "https://discord.com/channels/928141101846650890/1519991692730564701", id: "daftar arketipe resmi, dengan urutan kartu untuk delapan arketipe", en: "the official archetype list, with card orders for eight archetypes", kelas: ["team-rotations"] },
      { nama: "R1999 Roster", oleh: "Underlotus", waktu: "2026-10", url: "https://underlotus.github.io/r1999-roster/", id: "membuat gambar koleksi karaktermu", en: "makes a picture of your character collection" },
    ],
  },
  lain: [
    {
      id: ["Jam reset harian", "Tiap hari pukul 17.00 WIB. Tugas harian, login, dan pergantian banner mengikuti jam ini."],
      en: ["Daily reset time", "Every day at 10:00 UTC. Daily tasks, logins and banner changes follow this time."],
    },
    {
      id: ["Launcher PC bermasalah?", "Kalau diminta .NET Desktop Runtime, pasang dulu lalu buka lagi launcher-nya. Kalau tombol Update hilang, pilih Clear Installation Resources di Download Settings. Kalau unduhannya berhenti di 0%, tekan Retry sampai tiga kali, lalu ganti mode unduhannya. Kalau muncul File corrupted, matikan antivirus selama mengunduh. Kalau semua itu gagal, pasang ulang dari situs resminya."],
      en: ["Trouble with the PC launcher?", "If it asks for the .NET Desktop Runtime, install that and open the launcher again. If the Update button is missing, choose Clear Installation Resources in Download Settings. If the download stays at 0%, press Retry up to three times, then switch the download mode. If it says File corrupted, turn off your antivirus while downloading. If none of that works, reinstall from the official website."],
    },
    {
      id: ["Butuh bantuan akun?", "Kirim pesan ke bot Customer Service di Discord resminya, tulis ke re1999_gl_cs@bluepoch.com, atau pakai Feedback di layar utama gamenya. Sertakan ID gamemu, dan foto bukti pesanan kalau pembelianmu belum masuk setelah satu jam. Lupa ID? Minta teman mencari namamu lewat fitur tambah teman."],
      en: ["Need help with your account?", "Message the Customer Service bot on the official Discord, write to re1999_gl_cs@bluepoch.com, or use Feedback on the game's home screen. Include your in-game ID, plus a screenshot of the order if a purchase has not arrived after an hour. Lost your ID? Have a friend search your name with the add friend feature."],
    },
  ],
  gambar: [],
  gambarMilik: "Bluepoch",
  sumberUpdate: {
    url: "https://discord.gg/reverse1999",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Reverse: 1999"],
    en: ["Summarised from the announcements on the", "official Reverse: 1999 Discord"],
  },
  update,
};
