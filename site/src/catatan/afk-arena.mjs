// Catatan KodeGG untuk AFK Arena versi Classic (id afka). Versi Companions adalah game terpisah di KodeGG (afkac, lihat afk-companions.mjs).
// Bahan: ekspor Discord resmi 29 Des 2026 (#classic-updates, #hero-profile, #dev-corner Mar sampai Des 2026, dibaca dari gambar resminya; kanal pemain lihat afk-arena-panduan.mjs).
// Game ini tak punya sumber berbahasa Indonesia: nama hero, skill, item, dan mode tetap bahasa Inggris. Tak ada yang diuji di dalam game. Paket dan harga tidak dimuat.
// Gambar hero kolaborasi (Ais, Hestia, Kafka, Kikoru) tidak dipakai: hak ciptanya milik pihak lain. Hero: afk-arena-hero.mjs.
//
// Hero baru: entri UPDATE paling atas, baris di afk-arena-hero.mjs, dan bagian "Singnis dan hero baru lain". Periksa: hasil tier list komunitas (30 Des 2026), kontes popularitas (Januari 2027),
// akhir kolaborasi (kira-kira 11 Januari, taksiran pemain), dan patch 209 (tantangan 3 tim di Celestial Tower dan Hypogean Tower).
import { NAGA, TIER, barisBangun, barisHero, potret } from "./afk-arena-hero.mjs";
import { PANDUAN } from "./afk-arena-panduan.mjs";

const t = (id, en) => ({ id, en });
const b = (nama, id, en) => ({ nama: Array.isArray(nama) ? t(...nama) : nama, id, en });
const RESMI = "https://discord.com/channels/441477431501783060";

/** Satu update: waktu pengumuman, URL pengumuman, kunci gambar (null = tanpa gambar), judul, ringkasan, rincian. */
const versi = (waktu, url, kunci, judul, ket, { kode = [], id = [], en = [], besar = true } = {}) => ({
  waktu, besar, kode, ...(url ? { url: `${RESMI}/${url}` } : {}),
  ...(kunci ? { gambar: {
    src: `/assets/catatan/afk-arena/${kunci}.webp`, besar: `/assets/catatan/afk-arena/${kunci}-1200.webp`, lebar: 768, tinggi: 432,
    id: `Gambar resmi AFK Arena, ${judul[0]}`, en: `Official art for AFK Arena, ${judul[1]}`,
  } } : {}),
  id: [judul[0], ket[0]], en: [judul[1], ket[1]], ...(id.length ? { rincian: { id, en } } : {}),
});
const kecil = { besar: false };

const UPDATE = [
  versi("2027-01-01T05:02:40Z", "442959257466568715/1588422185318350991", null, ["Kode Tahun Baru 2027", "New Year 2027 code"],
    ["Kode untuk Classic berlaku sampai 30 Januari 2027, sekali per ID. Kode Companions berbeda.", "The code for Classic works until 30 January 2027, once per ID. Companions has a different code."], { kode: ["DON2027classic"], besar: false }),
  versi("2026-12-25T05:49:00Z", null, null, ["Kode Natal", "Christmas code"],
    ["Kode Natal untuk Classic berlaku sampai 19 Januari 2027. Companions punya kode sendiri, dan keduanya tidak bisa ditukar silang.", "The Christmas code for Classic works until 19 January 2027. Companions has its own code, and the two are not interchangeable."], { kode: ["b4kzm2fbvx"], besar: false }),
  versi("2026-12-23T19:47:00Z", "551555695305293868/1585388649946554451", "singnis", ["Singnis, Fatebender", "Singnis, Fatebender"],
    ["Hero Celestial terbaru, seorang support. Dia bisa dipakai sejak maintenance 29 Desember.", "The newest Celestial hero, a support. He has been playable since the maintenance on 29 December."], {
      id: ["Mirror Realm: Singnis tidak bisa diserang, dan sebuah Proxy bertarung menggantikannya", "Fate Diverged: memanggil Divergent Shade dari musuh dengan Attack Rating awal tertinggi. Melawan bos dia mendapat Observation", "Absolute Horizon: Black Hole yang menarik musuh", "Skill Awakened: Free Will"],
      en: ["Mirror Realm: Singnis cannot be targeted while a Proxy fights in his place", "Fate Diverged: creates a Divergent Shade of the enemy with the highest initial Attack Rating. Against bosses he gains Observation instead", "Absolute Horizon: a Black Hole that pulls enemies in", "Awakened skill: Free Will"],
    }),
  versi("2026-12-22T15:59:00Z", "551555695305293868/1584969689489215633", null, ["Kolaborasi Ais dan Hestia", "Ais and Hestia collaboration"],
    ["Kolaborasi dengan \"Is It Wrong to Try to Pick Up Girls in a Dungeon? V\", dengan dua hero Dimensional dan satu kode untuk Classic.", "A collaboration with \"Is It Wrong to Try to Pick Up Girls in a Dungeon? V\", with two Dimensional heroes and one code for Classic."], {
      kode: ["goafkxdanmachi"],
      id: ["Ais Wallenstein, Sword Princess: DPS yang serangannya naik untuk tiap rekan yang masih hidup", "Hestia, Goddess of the Hearth: support yang bertarung bersama rekan dengan Attack Rating awal tertinggi"],
      en: ["Ais Wallenstein, Sword Princess: a DPS whose attack grows for every surviving ally", "Hestia, Goddess of the Hearth: a support who fights alongside the ally with the highest initial Attack Rating"],
    }),
  versi("2026-12-11T01:44:00Z", "551555695305293868/1580762116451995861", "selene", ["Skin Selene, Moonlit Iceheart", "Selene skin, Moonlit Iceheart"],
    ["Skin untuk pemenang AFK Hero Popularity Contest. Pada Juli tim game menjanjikannya gratis untuk semua pemain.", "The skin for the winner of the AFK Hero Popularity Contest. In July the team promised it for free to all players."], kecil),
  versi("2026-12-01T22:45:00Z", "551555695305293868/1577455571949322451", "fidella", ["Fidella, Witness of Oaths", "Fidella, Witness of Oaths"],
    ["Warrior Celestial baru, dan kode Thanksgiving yang berlaku sampai 31 Desember.", "A new Celestial warrior, and a Thanksgiving code that works until 31 December."], {
      kode: ["A7F3HZIR3Q"],
      id: ["Memilih rekan dengan Attack Rating awal tertinggi sebagai Oathsworn. Dengan skill Exclusive, dia memilih 2 rekan"],
      en: ["Picks the ally with the highest initial Attack Rating as Oathsworn. With the Exclusive skill she picks 2 allies"],
    }),
  versi("2026-11-12T04:18:00Z", "551555695305293868/1570291767281193022", null, ["Brenna, Blighted Vanguard", "Brenna, Blighted Vanguard"],
    ["Warrior Highborn Draconis baru untuk barisan depan.", "A new Highborn Draconis warrior for the front line."], {
      id: ["Skill: Blighted Rampage, Imprisoning Wedge, Guardian's Cleave, dan Quaking Tide"], en: ["Skills: Blighted Rampage, Imprisoning Wedge, Guardian's Cleave and Quaking Tide"],
    }),
  versi("2026-11-10T21:31:00Z", "1432354477444169758/1569826748231581877", null, ["Tanya jawab developer", "Developer Q&A"],
    ["Tim game menjawab pertanyaan pemain soal Legends' Championship, isi toko, Cursed Realm, dan tower.", "The team answered player questions about the Legends' Championship, stores, the Cursed Realm and towers."], {
      id: ["Patch 206: Soulstone Talimar dan Gorok di Challenger Store, Liberta dan Lucilla di Dream Store", "Efek Exhaustion di Legends' Championship sedang dievaluasi ulang supaya satu tim tidak menang terus", "Batas damage Cursed Realm akan dinaikkan lagi, waktu itu belum ada tanggalnya", "Tantangan 3 tim untuk Celestial Tower dan Hypogean Tower dijadwalkan di patch 209", "Rencana: gear bisa diganti dari Battle Preparation di Cursed Realm dengan menekan lama hero", "Hero Elite yang dobel bisa dilepas mulai patch berikutnya"],
      en: ["Patch 206: Soulstones for Talimar and Gorok in the Challenger Store, for Liberta and Lucilla in the Dream Store", "The Exhaustion effect in the Legends' Championship is being re-evaluated so one team cannot keep winning", "The Cursed Realm damage cap will be raised again, with no date given at the time", "A challenge with 3 teams for the Celestial Tower and Hypogean Tower is scheduled for patch 209", "Planned: changing gear from Battle Preparation in the Cursed Realm by long-pressing a hero", "Duplicate Elite heroes can be retired from the next patch"],
      besar: false,
    }),
  versi("2026-11-10T21:30:00Z", "551555695305293868/1569826709346320401", "greisman", ["Greisman, Endless Pursuit", "Greisman, Endless Pursuit"],
    ["Mage Graveborn baru, yang sekarang disarankan pemain untuk akun baru.", "A new Graveborn mage, now recommended by players for new accounts."], {
      id: ["Hero musuh yang Deciphered menerima crit damage lebih besar dari rekan yang berdiri di seberangnya", "Kartu profil Awakened Theowyn, Queen of Bound Souls, dan skin Dracula Sanguine Feast"],
      en: ["Deciphered enemies take more critical strike damage from the ally standing opposite them", "The profile card of Awakened Theowyn, Queen of Bound Souls, and the Dracula skin Sanguine Feast"],
    }),
  versi("2026-09-18T03:56:00Z", "551555695305293868/1550354683032248392", null, ["Kolaborasi KAIJU No. 8", "KAIJU No. 8 collaboration"],
    ["Mulai 23 September dengan Kafka Hibino dan Kikoru Shinomiya sebagai hero Dimensional.", "Started on 23 September with Kafka Hibino and Kikoru Shinomiya as Dimensional heroes."]),
  versi("2026-09-07T18:54:00Z", "551555695305293868/1546594521125494868", "oren", ["Oren, Scourge Blade", "Oren, Scourge Blade"],
    ["Ranger Lightbearer baru yang menembak dari jarak jauh.", "A new Lightbearer ranger who shoots from long range."], {
      id: ["Skill: Soulbrand, Blade Barrage, Explosive Draw, dan Phantom Execution"], en: ["Skills: Soulbrand, Blade Barrage, Explosive Draw and Phantom Execution"],
    }),
  versi("2026-08-27T02:17:00Z", "551555695305293868/1542357482691629057", "valeri", ["Valeri, Wilds Inventor", "Valeri, Wilds Inventor"],
    ["Tank Mauler baru dari update 25 Agustus. Dia bisa menyelamatkan rekan dari serangan mematikan.", "A new Mauler tank from the 25 August update. He can save an ally from a fatal hit."], {
      id: ["Skill: Emergency Pickup, Directed Blast, Field Maintenance, dan Wasteland Drift"], en: ["Skills: Emergency Pickup, Directed Blast, Field Maintenance and Wasteland Drift"],
    }),
  versi("2026-08-13T10:00:00Z", "551555695305293868/1537400402171920489", null, ["Perubahan Merchant dan Pass", "Merchant and Pass changes"],
    ["Diumumkan untuk update 25 Agustus: Pass lebih pendek dan lebih mudah, dan Wishing Well ditutup.", "Announced for the 25 August update: shorter and easier Passes, and the end of the Wishing Well."], {
      id: ["Monthly Card punya pilihan Time Emblem, dan Deluxe Monthly Card punya Draconis Insignia", "Pass lama tetap jalan sampai habis dengan label Old", "Wishing Well ditutup 28 September dan tidak dibuka lagi"],
      en: ["The Monthly Card can include Time Emblems, and the Deluxe Monthly Card Draconis Insignias", "Old Passes keep running until they expire, marked as Old", "The Wishing Well closed on 28 September and will not reopen"],
      besar: false,
    }),
  versi("2026-08-05T10:15:00Z", "551555695305293868/1534505199345995867", "thalassa", ["Thalassa, Abyssal Warden", "Thalassa, Abyssal Warden"],
    ["Support Highborn Draconis baru yang menyembuhkan tim dan berubah jadi naga.", "A new Highborn Draconis support who heals the team and turns into a dragon."], {
      id: ["Selama Abyssal Realm aktif, hero musuh yang bukan Draconis tidak bisa memakai Ultimate"], en: ["While the Abyssal Realm is active, enemy non-Draconis heroes cannot use their Ultimates"],
    }),
  versi("2026-08-01T04:15:00Z", "1432354477444169758/1532965093036527699", null, ["Rencana guild dan Abyssal Expedition", "Plans for guilds and Abyssal Expedition"],
    ["Tim game menjelaskan rencana untuk paruh kedua 2026.", "The team explained its plans for the second half of 2026."], {
      id: ["Guild Camp baru untuk Classic, dan tampilan guild yang bisa diubah", "Formasi Guild Hunt bisa disimpan", "Abyssal Expedition Season 18 mundur ke akhir Agustus, dan Season 19 memakai tema baru", "Event terbatas yang cuma memakai hero dari empat faksi biasa"],
      en: ["A new Guild Camp for Classic, and guild looks that can be customised", "Guild Hunt formations can be saved", "Abyssal Expedition Season 18 moved to late August, and Season 19 gets a new theme", "Limited events that only allow heroes from the four regular factions"],
      besar: false,
    }),
  versi("2026-07-23T03:50:00Z", "551555695305293868/1529697182494757047", "kyno", ["Kyno, Athena, Medusa, dan gear Mythic T5", "Kyno, Athena, Medusa and Mythic T5 gear"],
    ["Tiga hero diperkenalkan sekaligus, bersama tingkat gear baru.", "Three heroes were introduced at once, together with a new gear tier."], {
      id: ["Kyno, Scrapforge Prodigy: tank naga", "Athena, Goddess of Wisdom, dan Medusa, Cursed Gaze: hero Dimensional", "Gear Mythic T4 di level maksimal bisa naik ke T5 dengan Rune Core", "Stone T1 sampai T4 lama bisa ditukar jadi Rune Stone: 2, 3, 5, dan 15 buah"],
      en: ["Kyno, Scrapforge Prodigy: a dragon tank", "Athena, Goddess of Wisdom, and Medusa, Cursed Gaze: Dimensional heroes", "Mythic T4 gear at max level can be raised to T5 with Rune Cores", "Old T1 to T4 stones can be swapped for Rune Stones: 2, 3, 5 and 15 each"],
    }),
  versi("2026-07-05T22:48:00Z", "551555695305293868/1523460554889363608", "trix", ["Trix, Imp of Misrule", "Trix, Imp of Misrule"],
    ["Ranger Hypogean baru yang bisa hidup lagi berkali-kali.", "A new Hypogean ranger who can revive again and again."]),
  versi("2026-07-02T07:04:00Z", "551555695305293868/1522135788899270767", null, ["Jadwal hero empat faksi", "Schedule for four-faction heroes"],
    ["Tim game meminta maaf karena hero dari empat faksi biasa jarang keluar, lalu memberi hadiah kompensasi.", "The team apologised for releasing so few heroes from the four regular factions and sent a compensation gift."], kecil),
  versi("2026-06-22T02:38:00Z", "551555695305293868/1518445083521843263", "eluard", ["Awakened Eluard, Catalyst of Fate", "Awakened Eluard, Catalyst of Fate"],
    ["Mage Awakened baru yang bisa membatalkan serangan mematikan pada rekan.", "A new Awakened mage who can nullify a fatal attack on an ally."]),
  versi("2026-05-14T04:16:00Z", "551555695305293868/1504336594092425236", null, ["Severin, Scholar of Form", "Severin, Scholar of Form"],
    ["Hero Highborn Draconis baru yang merasuki musuh dan membuatnya bertarung untuk timmu.", "A new Highborn Draconis hero who possesses an enemy and makes it fight for your team."]),
  versi("2026-05-14T04:07:00Z", "1297847339347607613/1504334300437545171", null, ["Misfortis, Fortune's Folly", "Misfortis, Fortune's Folly"],
    ["Tank Celestial yang membagi damage ke seluruh tim. Pemain menyarankan 1 kopi untuk semua akun baru.", "A Celestial tank who shares damage across the team. Players suggest 1 copy for every new account."]),
  versi("2026-03-27T13:22:00Z", "551555695305293868/1487079392260919437", null, ["Dracula, The Sanguine Queen", "Dracula, The Sanguine Queen"],
    ["Hero Dimensional baru untuk Classic dan Companions.", "A new Dimensional hero for Classic and Companions."]),
  versi("2026-03-04T16:31:00Z", "1297847339347607613/1478792120352374979", null, ["Harvey, the Forsaken Hound", "Harvey, the Forsaken Hound"],
    ["Tank Hypogean yang menanggung sebagian damage untuk rekan dengan Attack Rating tertinggi.", "A Hypogean tank who takes part of the damage for the ally with the highest Attack Rating."]),
  versi("2026-03-04T16:26:00Z", "551555695305293868/1478790776195387444", null, ["Abyssal Expedition: Ashen Harvest", "Abyssal Expedition: Ashen Harvest"],
    ["Musim beta baru dengan bos Cindercrow Specter.", "A new beta season with the boss Cindercrow Specter."], kecil),
];

/** Ringkasan urutan dari panduan pemain, 28 Des 2026. */
const URUTAN = [
  [["Summon biasa", "Normal summons"], ["Ivan, Randle, Greisman", "Ivan, Randle, Greisman"]],
  [["Stargazer", "Stargazers"], ["Misfortis (1 kopi), Knox (1 bintang, dengan 1 kopi Lysander), Misfortis (1 bintang), lalu Aurelia atau Daemia", "Misfortis (1 copy), Knox (1 star, with 1 copy of Lysander), Misfortis (1 star), then Aurelia or Daemia"]],
  [["Time Emblem", "Time Emblems"], ["Hybris (1 kopi), Awakened Fawkes (1 bintang), Hybris (1 bintang), Envy", "Hybris (1 copy), Awakened Fawkes (1 star), Hybris (1 star), Envy"]],
  [["Draconis Insignia", "Draconis Insignias"], ["Elthara (1 kopi), Brenna (1 kopi), Thalassa (1 bintang), Elthara (1 bintang)", "Elthara (1 copy), Brenna (1 copy), Thalassa (1 star), Elthara (1 star)"]],
  [["Signature Item +30", "Signature Item +30"], ["Ivan, Randle, Awakened Fawkes, Jerome", "Ivan, Randle, Awakened Fawkes, Jerome"]],
  [["Engraving 60", "Engraving 60"], ["Knox, Awakened Fawkes, Hybris, Aurelia", "Knox, Awakened Fawkes, Hybris, Aurelia"]],
  [["Beast", "Beasts"], ["Seal 15, Ice Crown 12, Seal 18", "Seal 15, Ice Crown 12, Seal 18"]],
];
const urutan = (l) => URUTAN.map((r) => r.map((x) => x[l === "id" ? 0 : 1]));

export default {
  halaman: {
    topik: t("Hero, Tim & Time Emblem", "Heroes, Teams & Time Emblems"),
    update: t("Hero, kolaborasi, dan perubahan resmi AFK Arena Classic sejak Maret 2026, dari Dracula sampai Singnis.", "Official AFK Arena Classic heroes, collaborations and changes since March 2026, from Dracula to Singnis."),
    panduan: t("Hero pertama, wishlist, Time Emblem, tim campaign, dan kesalahan yang merusak akun baru.", "First heroes, wishlist, Time Emblems, campaign teams and the mistakes that ruin new accounts."),
  },
  diperbarui: "2027-01-01T05:27:00Z",
  gambarMilik: "Lilith Games",
  gambarAsal: t("dari Discord resminya", "comes from its official Discord"),
  ringkas: t(
    "AFK Arena punya dua versi dengan kode terpisah, Classic dan Companions. Halaman ini untuk Classic: tiga kode resminya untuk kolaborasi, Natal, dan Tahun Baru. Tukar di halaman resmi dengan UID kamu, satu kali per akun.",
    "AFK Arena has two versions with separate codes, Classic and Companions. This page is for Classic: its three official codes are for the collaboration, Christmas and New Year. Redeem them on the official page with your UID, once per account.",
  ),
  mendatang: [
    {
      sampai: "2027-01-19T16:00:00Z",
      id: ["Kode Natal berlaku sampai 19 Januari", "b4kzm2fbvx berhenti berlaku pukul 23.00 WIB."],
      en: ["The Christmas code works until 19 January", "b4kzm2fbvx stops working at 16:00 UTC."],
    },
    {
      sampai: "2027-01-30T16:00:00Z",
      id: ["Kode Tahun Baru berlaku sampai 30 Januari", "DON2027classic berhenti berlaku pukul 23.00 WIB."],
      en: ["The New Year code works until 30 January", "DON2027classic stops working at 16:00 UTC."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Periksa dulu versi gamemu: kode Classic tidak jalan di Companions, dan sebaliknya. Lalu salin kodenya persis, karena huruf besar dan kecilnya bercampur, dan pastikan UID yang kamu isi benar. Satu kode cuma bisa dipakai sekali per UID.",
    "Check which version you play first: Classic codes do not work in Companions, and the other way round. Then copy the code exactly, because upper and lower case are mixed, and make sure the UID is right. Each code works once per UID.",
  ),
  karakter: {
    topik: t("Hero Baru, Tier List & Build 2026", "New Heroes, Tier List & Builds 2026"),
    ket: t("Hero AFK Arena yang keluar di 2026: peran, build resmi, tier list tiga pemain, dan nilai tiap naga.", "AFK Arena heroes released in 2026: roles, official builds, three player tier lists and a rating for each dragon."),
    tabel: [
      {
        judul: t("Hero baru 2026", "New heroes in 2026"),
        ket: t("Yang terbaru di atas. Fungsinya dari kartu hero resmi. Hero kolaborasi dibahas di halaman panduan.", "Newest first. What they do comes from the official hero cards. Collaboration heroes are covered on the guide page."),
        kolom: { id: ["Hero", "Faksi dan peran", "Fungsi"], en: ["Hero", "Faction and role", "What they do"] },
        data: { id: barisHero("id"), en: barisHero("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Build resmi per hero", "Official build for each hero"),
        ket: t("Dari kartu profil di Discord resmi. Urutan upgrade dimulai dari yang paling penting, dan tanda = berarti sama pentingnya. Exclusive adalah skill Signature Item.", "From the profile cards on the official Discord. The upgrade order starts with the most important, and = means equally important. Exclusive is the Signature Item skill."),
        kolom: { id: ["Hero", "Posisi", "Dipakai di", "Urutan upgrade", "Koleksi"], en: ["Hero", "Position", "Used in", "Upgrade order", "Collection"] },
        data: { id: barisBangun("id"), en: barisBangun("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Tier list hero 2026 dari tiga pemain", "2026 hero tier list from three players"),
        ket: t(
          "Dari pemilihan tier list komunitas di Discord resmi, 12-13 Desember 2026. Ini pendapat pemain, bukan daftar resmi. Singnis, Ais, dan Hestia belum keluar waktu itu. Kalau akunmu baru, lihat kolom pertama. Pembuatnya menulis sesudahnya bahwa Greisman seharusnya minimal A.",
          "From the community tier list vote on the official Discord, 12-13 December 2026. These are player opinions, not an official list. Singnis, Ais and Hestia were not out yet. On a new account, look at the first column. Its author later wrote that Greisman should be at least A.",
        ),
        kolom: { id: ["Hero", "Akun baru", "Kompetitif", "Pemain lama"], en: ["Hero", "New account", "Competitive", "Veteran"] },
        data: { id: TIER, en: TIER }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Nilai hero naga per mode", "Dragon hero ratings by mode"),
        ket: t(
          "Dari panduan pemain di Discord resmi, 9 Desember 2026, dengan 5 sebagai nilai tertinggi. Tanda ? berarti belum cukup diuji, dan – berarti tidak dipakai di mode itu. Severin sudah berguna di Cursed Realm dengan 1 kopi, dan Elthara di Treasure Scramble.",
          "From a player guide on the official Discord, 9 December 2026, with 5 as the best rating. A ? means not tested enough, and – means it is not used in that mode. Severin already works in the Cursed Realm at 1 copy, and Elthara in Treasure Scramble.",
        ),
        kolom: { id: ["Hero", "Treasure Scramble", "Nightmare Corridor", "Cursed Realm"], en: ["Hero", "Treasure Scramble", "Nightmare Corridor", "Cursed Realm"] },
        data: { id: NAGA, en: NAGA }, ikon: { url: potret, kolom: [0] },
      },
    ],
    sumber: {
      url: "https://discord.gg/afkarena",
      id: ["Peran dan build dari kartu hero resmi. Hero berikutnya diumumkan di", "Discord resmi AFK Arena"],
      en: ["Roles and builds come from the official hero cards. The next heroes are announced on the", "official AFK Arena Discord"],
    },
  },
  tabel: [
    {
      judul: t("Urutan cepat untuk akun baru", "Quick order for a new account"),
      ket: t("Ringkasan panduan pemain di Discord resmi, 28 Desember 2026. Alasannya ada di bagian-bagian di bawah.", "A summary of the player guides on the official Discord, 28 December 2026. The reasons are in the sections below."),
      kolom: { id: ["Untuk apa", "Urutan"], en: ["What", "Order"] },
      data: { id: urutan("id"), en: urutan("en") },
    },
  ],
  angka: [
    ...PANDUAN,
    {
      soal: "kode",
      judul: t("Cara kode AFK Arena bekerja", "How AFK Arena codes work"),
      ket: t("Dari pengumuman kode di Discord resmi, November 2026 sampai Januari 2027.", "From the code announcements on the official Discord, November 2026 to January 2027."),
      baris: [
        b(["Dua game, dua kode", "Two games, two codes"], "Pengumuman kode berisi satu kode untuk Classic dan satu untuk Companions. Kode yang salah versi akan ditolak.", "Code announcements carry one code for Classic and one for Companions. A code for the wrong version is rejected."),
        b(["Kapan keluar", "When they appear"], "Di hari besar dan kolaborasi: Halloween, Thanksgiving, kolaborasi 22 Desember, Natal, lalu Tahun Baru.", "On holidays and with collaborations: Halloween, Thanksgiving, the collaboration on 22 December, Christmas, then New Year."),
        b(["Berapa lama", "How long they last"], "Kode Thanksgiving berlaku sekitar 6 minggu. Kode Natal dan Tahun Baru sekitar 1 bulan.", "The Thanksgiving code lasts about 6 weeks. The Christmas and New Year codes last about 1 month."),
      ],
    },
  ],
  lain: [
    {
      soal: "update",
      id: ["Yang ditunggu berikutnya", "Voting AFK Hero Popularity Contest dibuka Januari 2027. Tantangan 3 tim untuk Celestial Tower dan Hypogean Tower dijadwalkan di patch 209."],
      en: ["What comes next", "Voting for the AFK Hero Popularity Contest opens in January 2027. A challenge with 3 teams for the Celestial Tower and Hypogean Tower is scheduled for patch 209."],
    },
    {
      id: ["Tambah teman untuk meminjam hero", "Sejak patch 29 Desember daftar teman muat 60 orang, tapi friendship heart tetap 20 sehari. Makin banyak teman, makin banyak hero kuat yang bisa dipinjam."],
      en: ["Add friends to borrow heroes", "Since the 29 December patch the friend list holds 60 people, but it is still 20 friendship hearts a day. More friends means more strong heroes to borrow."],
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/afkarena",
    id: ["Isi tiap entri dari pengumuman resminya. Kabar terbaru ada di", "Discord resmi AFK Arena"],
    en: ["Each entry comes from the official announcements. The latest news is on the", "official AFK Arena Discord"],
  },
  update: UPDATE,
  terjadwal: [],
  gambar: [],
};
