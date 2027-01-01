// Catatan KodeGG untuk AFK Arena: Companions (id afkac). Versi Classic adalah game terpisah di KodeGG (afka, lihat afk-arena.mjs).
// Bahan: ekspor Discord resmi 29 Des 2026 (#companions-updates dan #hero-profile Des 2025 sampai Des 2026, dibaca dari teks dan gambar resminya; kanal pemain lihat afk-companions-panduan.mjs).
// Game ini tak punya sumber berbahasa Indonesia: nama hero, skill, item, dan mode tetap bahasa Inggris. Tak ada yang diuji di dalam game. Paket dan harga tidak dimuat.
// Gambar hero kolaborasi (Ais, Hestia, Kafka, Kikoru, One-Punch Man) tidak dipakai: hak ciptanya milik pihak lain. Hero: afk-companions-hero.mjs.
//
// Hero baru: entri UPDATE paling atas, baris di afk-companions-hero.mjs, dan bagian panduan yang menyebutnya. Periksa: hasil tier list komunitas (30 Des 2026), akhir banner kolaborasi
// (kira-kira 13 Januari, hitungan dari timer di game), event Alna (perkiraan pemain Januari), dan kartu panduan =compov, =compwl, =compsg, =compaw, =compdims di Discord resmi.
import { BINTANG, SUARA, barisAwakened, barisDimensi, barisHero, barisProfil, potret } from "./afk-companions-hero.mjs";
import { PANDUAN } from "./afk-companions-panduan.mjs";

const t = (id, en) => ({ id, en });
const b = (nama, id, en) => ({ nama: Array.isArray(nama) ? t(...nama) : nama, id, en });
const RESMI = "https://discord.com/channels/441477431501783060/1318112317916975124";

/** Satu update: waktu pengumuman, id pesan, kunci gambar (null = tanpa gambar), judul, ringkasan, rincian. */
const versi = (waktu, pesan, kunci, judul, ket, { kode = [], id = [], en = [], besar = true, url } = {}) => ({
  waktu, besar, kode, ...(pesan || url ? { url: url ?? `${RESMI}/${pesan}` } : {}),
  ...(kunci ? { gambar: {
    src: `/assets/catatan/afk-companions/${kunci}.webp`, besar: `/assets/catatan/afk-companions/${kunci}-1200.webp`, lebar: 768, tinggi: 432,
    id: `Gambar resmi AFK Arena: Companions, ${judul[0]}`, en: `Official art for AFK Arena: Companions, ${judul[1]}`,
  } } : {}),
  id: [judul[0], ket[0]], en: [judul[1], ket[1]], ...(id.length ? { rincian: { id, en } } : {}),
});
const kecil = { besar: false };
const KODE = "https://discord.com/channels/441477431501783060/442959257466568715";

const UPDATE = [
  versi("2027-01-01T05:02:40Z", null, null, ["Kode Tahun Baru 2027", "New Year 2027 code"],
    ["Kode untuk Companions berlaku sampai 30 Januari 2027, sekali per ID. Kode Classic berbeda.", "The code for Companions works until 30 January 2027, once per ID. Classic has a different code."], { kode: ["DON2027companions"], besar: false, url: `${KODE}/1588422185318350991` }),
  versi("2026-12-25T06:06:00Z", null, null, ["Kode Natal", "Christmas code"],
    ["Kode Natal untuk Companions berlaku sampai 19 Januari 2027. Kode Classic tidak bisa dipakai di sini.", "The Christmas code for Companions works until 19 January 2027. The Classic code cannot be used here."], { kode: ["b46d96xhmq"], besar: false, url: `${KODE}/1585897285525438465` }),
  versi("2026-12-22T15:59:00Z", "1584963514152521801", null, ["Skill Ais dan Hestia", "Ais and Hestia skills"],
    ["Kartu skill dua hero kolaborasi \"Is It Wrong to Try to Pick Up Girls in a Dungeon? V\", dan kode untuk Companions.", "Skill cards for the two heroes of the \"Is It Wrong to Try to Pick Up Girls in a Dungeon? V\" collaboration, and a code for Companions."], {
      kode: ["afkxdanmachigo"],
      id: ["Ais Wallenstein, Sword Princess: serangannya naik untuk tiap rekan yang masih hidup, dan dia mendapat energi tambahan saat melukai bos", "Hestia, Goddess of the Hearth: bertarung bersama rekan dengan Attack Rating awal tertinggi dan memulihkan energi seluruh rekan. Ais tidak pernah jadi pilihan pertamanya"],
      en: ["Ais Wallenstein, Sword Princess: her attack grows for every surviving ally, and she gains extra energy when she damages a boss", "Hestia, Goddess of the Hearth: fights alongside the ally with the highest initial Attack Rating and restores energy to all allies. She never picks Ais first"],
    }),
  versi("2026-12-11T01:44:00Z", "1580762118179922033", null, ["Kolaborasi baru dan skin Selene", "New collaboration and Selene skin"],
    ["Kolaborasi dimulai 16 Desember. Skin Selene Moonlit Iceheart, hadiah kontes popularitas, menyusul gratis.", "The collaboration starts on 16 December. The Selene skin Moonlit Iceheart, the popularity contest prize, follows for free."]),
  versi("2026-12-01T22:45:00Z", "1577455573442760774", "fidella", ["Fidella, Witness of Oaths", "Fidella, Witness of Oaths"],
    ["Warrior baru untuk Stargazing, dan kode Thanksgiving yang berlaku sampai 31 Desember.", "A new warrior for Stargazing, and a Thanksgiving code that works until 31 December."], {
      kode: ["A7NP3SGEAV"],
      id: ["Peran resmi: membuat sumpah dengan rekan untuk memberi berbagai buff", "Posisi depan, untuk Campaign, Arena of Heroes, dan Solo Dream Realms", "Pasangan di kartu profilnya: Selene, Lady Simona, Trishea, dan Palmer"],
      en: ["Official role: makes oaths with allies to provide a range of buffs", "Front row, for the Campaign, Arena of Heroes and Solo Dream Realms", "Partners on her profile card: Selene, Lady Simona, Trishea and Palmer"],
    }),
  versi("2026-11-10T21:30:00Z", "1569826720809488505", "eorin", ["Eorin, the Forest Sting", "Eorin, the Forest Sting"],
    ["Hero Wilder baru, bersama kartu profil Leofric dan skin Dracula Sanguine Feast.", "A new Wilder hero, along with the profile card of Leofric and the Dracula skin Sanguine Feast."], {
      id: ["Leofric, the Malevolent Menace: support barisan belakang untuk Campaign, Dream Realms, dan Arena of Heroes"],
      en: ["Leofric, the Malevolent Menace: a back row support for the Campaign, Dream Realms and Arena of Heroes"],
    }),
  versi("2026-09-18T03:56:00Z", "1550354687230877717", null, ["Kolaborasi KAIJU No. 8", "KAIJU No. 8 collaboration"],
    ["Mulai 23 September dengan Kafka Hibino dan Kikoru Shinomiya sebagai hero Dimensional.", "Started on 23 September with Kafka Hibino and Kikoru Shinomiya as Dimensional heroes."], {
      id: ["Kafka Hibino: masuk Berserk State saat menerima damage mematikan, dan menandai kelemahan musuh untuk semua rekan", "Kikoru Shinomiya: mengumpulkan Unleashed Combat Power, dan makin kuat bersama Kafka"],
      en: ["Kafka Hibino: enters the Berserk State when he takes fatal damage, and marks enemy weaknesses for all allies", "Kikoru Shinomiya: builds up Unleashed Combat Power and grows stronger together with Kafka"],
    }),
  versi("2026-09-07T18:54:00Z", "1546594537709764641", "canisa", ["Canisa & Ruke, Wrathful Beast", "Canisa & Ruke, Wrathful Beast"],
    ["Hero Stargazing baru yang bagi pemain sudah berguna dengan 1 kopi.", "A new Stargazing hero that players already find useful at 1 copy."]),
  versi("2026-08-27T02:18:00Z", "1542357495727652875", "selene", ["Skin Selene, Moonlit Lullaby", "Selene skin, Moonlit Lullaby"],
    ["Skin baru untuk Selene.", "A new skin for Selene."], kecil),
  versi("2026-07-23T03:50:00Z", "1529697201306206509", null, ["Medusa dan Athena", "Medusa and Athena"],
    ["Dua hero Dimensional sekaligus, dan hasil AFK Hero Popularity Contest yang dimenangkan Selene.", "Two Dimensional heroes at once, and the result of the AFK Hero Popularity Contest, won by Selene."], {
      id: ["Medusa, Cursed Gaze: menumpuk Stonecurse yang mengubah musuh jadi Soulless Statue", "Athena, Goddess of Wisdom: melindungi rekan dengan perisai dan menyegel sihir musuh dengan tombaknya", "Dipasang bersama, Medusa memberi racun Serpent's Venom ke senjata dan Aegis milik Athena"],
      en: ["Medusa, Cursed Gaze: applies Stonecurse that turns enemies into Soulless Statues", "Athena, Goddess of Wisdom: protects allies with her shield and seals enemy magic with her lance", "Deployed together, Medusa adds Serpent's Venom to Athena's weapon and Aegis"],
    }),
  versi("2026-07-05T22:48:00Z", "1523460563194085437", "baden", ["Awakened Baden dan Talimar", "Awakened Baden and Talimar"],
    ["Awakened Hero Graveborn pertama di Companions, dan support Mauler untuk Dream Realm.", "The first Awakened Graveborn hero in Companions, and a Mauler support for the Dream Realm."], {
      id: ["Awakened Baden, Knight of Blight: memanggil kembaran dan bisa hidup lagi. Rekan yang memberi control menaikkan damage-nya", "Talimar, Hook of the Wastes: memperkuat rekan dan melemahkan musuh bersama Baitsy"],
      en: ["Awakened Baden, Knight of Blight: summons a double and can revive. Allies with control effects raise his damage", "Talimar, Hook of the Wastes: buffs allies and weakens foes together with Baitsy"],
    }),
  versi("2026-06-22T02:41:00Z", null, null, ["Judy & Punch, Twisted Stringstress", "Judy & Punch, Twisted Stringstress"],
    ["Mage Dimensional dengan damage area besar, paling kuat bersama rekan yang bisa mengumpulkan musuh.", "A Dimensional mage with massive AoE damage, strongest with allies who can gather enemies together."], { besar: false, url: "https://discord.com/channels/441477431501783060/1297847339347607613/1518445796066988133" }),
  versi("2026-06-18T03:44:00Z", "1517012219320074260", null, ["Perbaikan Count Snickerfang", "Count Snickerfang fix"],
    ["Skill Bloodsucking Bunny terlalu kuat sejak bintang 1. Sejak update 16 Juni skill itu bekerja sesuai deskripsinya.", "The skill Bloodsucking Bunny was too strong from 1 star on. Since the 16 June update it works as described."], {
      besar: false,
      id: ["Pemain yang sudah menaikkannya bisa minta reset dan pengembalian bahan lewat Support sampai 31 Juli"], en: ["Players who had upgraded it could ask Support for a reset and refund until 31 July"],
    }),
  versi("2026-05-14T04:18:00Z", "1504336998956007496", "saurus", ["Saurus, the Risen Warrior", "Saurus, the Risen Warrior"],
    ["Warrior Wilder baru, diumumkan untuk patch 2.294.", "A new Wilder warrior, announced for patch 2.294."]),
  versi("2026-03-27T13:22:00Z", "1487079394014134322", null, ["Dracula, The Sanguine Queen", "Dracula, The Sanguine Queen"],
    ["Hero Dimensional yang keluar di Classic dan Companions sekaligus, dan sampai sekarang jadi target pertama pemain baru.", "A Dimensional hero released in Classic and Companions at once, and still the first target for new players."], {
      id: ["Bloodmoon Feast: memberi damage ke semua musuh tiap detik dan memulihkan HP rekan", "Eternal Decree: mencegah musuh dengan total damage tertinggi menerima heal atau shield", "Skill Exclusive: Blood Covenant"],
      en: ["Bloodmoon Feast: damages all enemies every second and restores health to allies", "Eternal Decree: stops the enemy with the highest total damage from receiving healing or shields", "Exclusive skill: Blood Covenant"],
    }),
  versi("2026-02-15T23:27:00Z", "1472736105320419502", "drez", ["Drez, the Quicksand Recluse", "Drez, the Quicksand Recluse"],
    ["Hero Mauler baru.", "A new Mauler hero."], kecil),
  versi("2026-02-10T03:52:00Z", "1470628417627226345", "lucilla", ["Patch 2.287: Lucilla dan Faction Soul Gem", "Patch 2.287: Lucilla and Faction Soul Gems"],
    ["Patch yang mengubah cara ascend: hero naik dengan kopi dan soul gem dari faksinya.", "The patch that changed ascension: heroes now go up with copies and soul gems of their faction."], {
      id: ["Lucilla, the Maiden of Dusk: support Hypogean yang menyegel atribut musuh, lewat Stargazer", "Destiny Summon: pilih satu dari Belinda, Trishea, Satrana, atau Mira", "Lorsan masuk ke Noble Tavern dan Hero Soulstone", "Hero Elite bisa didaur ulang jadi Soul Gem di Rickety Cart, dan menu ascend pindah ke halaman upgrade hero", "Event Radiant Revelry, Lumina Riches, Heart Warmers, Sealed Pledge, dan Everlasting Vows", "Kompensasi maintenance 1.200 diamond"],
      en: ["Lucilla, the Maiden of Dusk: a Hypogean support who seals enemy attributes, from the Stargazer", "Destiny Summon: choose one of Belinda, Trishea, Satrana or Mira", "Lorsan joins the Noble Tavern and Hero Soulstones", "Elite heroes can be recycled into Soul Gems at the Rickety Cart, and ascending moved to the hero upgrade page", "Events: Radiant Revelry, Lumina Riches, Heart Warmers, Sealed Pledge and Everlasting Vows", "Maintenance compensation of 1,200 diamonds"],
    }),
  versi("2026-01-25T10:13:00Z", "1464926181177425932", "kelthur", ["Kelthur, the Plaguegrip", "Kelthur, the Plaguegrip"],
    ["Hero Graveborn dengan bayangan yang ikut bertarung.", "A Graveborn hero with a spectral shadow at his side."], kecil),
  versi("2026-01-10T00:27:00Z", "1459342922091724840", "lorsan", ["Lorsan, the Wind Whisperer", "Lorsan, the Wind Whisperer"],
    ["Hero Wilder baru, yang sejak Februari masuk ke summon biasa.", "A new Wilder hero, part of the normal summons since February."], kecil),
  versi("2025-12-26T13:46:00Z", "1454108184548478976", null, ["Kolaborasi One-Punch Man", "One-Punch Man collaboration"],
    ["Saitama dan Terrible Tornado datang ke Classic dan Companions pada awal Januari.", "Saitama and Terrible Tornado came to Classic and Companions in early January."]),
  versi("2025-12-15T21:41:00Z", "1450241470757077104", "eluard", ["Patch 2.283: Eluard", "Patch 2.283: Eluard"],
    ["Mage Lightbearer baru lewat Destiny Summon, dan event musim dingin Chrono Strife.", "A new Lightbearer mage through Destiny Summon, and the winter event Chrono Strife."], {
      id: ["Eluard, Protector of Souls: dilindungi Divine Shield, memberi buff, dan menghukum musuh yang membunuh rekannya", "Satrana masuk ke Noble Tavern dan Hero Soulstone", "Skin Rosaline Glasswork Dream dari event Chrono Strife", "Expedition: masa tukar Supreme Skin diperpanjang dari 4 ke 5 season"],
      en: ["Eluard, Protector of Souls: protected by his Divine Shield, he grants buffs and punishes enemies who killed his allies", "Satrana joins the Noble Tavern and Hero Soulstones", "Rosaline skin Glasswork Dream from the Chrono Strife event", "Expedition: the Supreme Skin exchange period grows from 4 to 5 seasons"],
    }),
];

const URUTAN = [
  [["Diamond", "Diamonds"], ["Banner Dimensional saja, berhenti di 300, 820, atau 1.500 summon", "Dimensional banner only, stop at 300, 820 or 1,500 summons"]],
  [["Hero Dimensional", "Dimensional hero"], ["Pemain gratis: Athena ke A1. Kalau bisa 820 summon: Dracula ke A5", "Free players: Athena to A1. If you can reach 820 summons: Dracula to A5"]],
  [["Faction scroll", "Faction scrolls"], ["Wilder sampai Awakened Solise terbuka, lalu Mauler", "Wilders until Awakened Solise unlocks, then Maulers"]],
  [["Stargazing", "Stargazing"], ["10 kartu untuk Twins, Lucilla ke Mythic, lalu simpan", "10 cards for the Twins, Lucilla to Mythic, then save"]],
  [["Pet", "Pets"], ["Twinlum Spirit, sudah bagus di Legendary", "Twinlum Spirit, already good at Legendary"]],
  [["SI30 pertama", "First SI30"], ["Trishea, Athena, atau Dracula", "Trishea, Athena or Dracula"]],
];
const G = (id, en) => (l) => (l === "id" ? id : en);
const WISHLIST = [
  ["Lightbearer", G("Walker, Palmer, Rosaline, Sonja*, Rowan", "Walker, Palmer, Rosaline, Sonja*, Rowan"), G("Raine*, Belinda, Gwyneth*, Thane, Estrilda*, Scarlet", "Raine*, Belinda, Gwyneth*, Thane, Estrilda*, Scarlet")],
  ["Mauler", G("Talimar, Crassio, Skreg, Skriath*, Satrana*", "Talimar, Crassio, Skreg, Skriath*, Satrana*"), G("Salaki, Kren*, Safiya*, Numisu*", "Salaki, Kren*, Safiya*, Numisu*")],
  ["Wilder", G("Trishea, Lyca, Mishka, Nevanthi, Eorin", "Trishea, Lyca, Mishka, Nevanthi, Eorin"), G("Tasi, Pippa, Eironn, Oku", "Tasi, Pippa, Eironn, Oku")],
  ["Graveborn", G("Mira, Lady Simona, Thoran, Silas*, Shemira", "Mira, Lady Simona, Thoran, Silas*, Shemira"), G("Daimon, Oden, Treznor*, Isabella*", "Daimon, Oden, Treznor*, Isabella*")],
];
const GEAR = [
  ["Intelligence", G("Senjata, helm, boots, baju", "Weapon, helmet, boots, armor"), G("Senjata, helm, boots, baju", "Weapon, helmet, boots, armor")],
  ["Agility", G("Senjata, boots atau helm, baju", "Weapon, boots or helmet, armor"), G("Senjata, helm, baju atau boots", "Weapon, helmet, armor or boots")],
  ["Strength", G("Senjata, boots atau baju, helm", "Weapon, boots or armor, helmet"), G("Senjata atau boots, baju, helm", "Weapon or boots, armor, helmet")],
];
const pasang = (rows) => ({ id: rows.map((r) => r.map((s) => (typeof s === "function" ? s("id") : Array.isArray(s) ? s[0] : s))), en: rows.map((r) => r.map((s) => (typeof s === "function" ? s("en") : Array.isArray(s) ? s[1] : s))) });
const dua = (f) => ({ id: f("id"), en: f("en") });
const ikon = { url: potret, kolom: [0] };

export default {
  halaman: {
    topik: t("Hero Pertama, Wishlist & Tim", "First Heroes, Wishlist & Teams"),
    update: t("Hero, kolaborasi, dan patch resmi AFK Arena: Companions dari Eluard sampai Ais dan Hestia.", "Official AFK Arena: Companions heroes, collaborations and patches, from Eluard to Ais and Hestia."),
    panduan: t("Dracula atau Athena, wishlist, batas level, Stargazing, pet, dan tim campaign untuk akun baru.", "Dracula or Athena, wishlist, level caps, Stargazing, pets and campaign teams for new accounts."),
  },
  diperbarui: "2027-01-01T05:27:00Z",
  gambarMilik: "Lilith Games",
  gambarAsal: t("dari Discord resminya", "comes from its official Discord"),
  ringkas: t(
    "Companions adalah versi AFK Arena yang lebih ringan, dengan kode sendiri. Tiga kode resminya sekarang untuk kolaborasi, Natal, dan Tahun Baru. Tukar di halaman resmi dengan UID kamu, satu kali per akun.",
    "Companions is the lighter version of AFK Arena, with its own codes. Its three official codes right now are for the collaboration, Christmas and New Year. Redeem them on the official page with your UID, once per account.",
  ),
  mendatang: [
    {
      sampai: "2027-01-19T16:00:00Z",
      id: ["Kode Natal berlaku sampai 19 Januari", "b46d96xhmq berhenti berlaku pukul 23.00 WIB."],
      en: ["The Christmas code works until 19 January", "b46d96xhmq stops working at 16:00 UTC."],
    },
    {
      sampai: "2027-01-30T16:00:00Z",
      id: ["Kode Tahun Baru berlaku sampai 30 Januari", "DON2027companions berhenti berlaku pukul 23.00 WIB."],
      en: ["The New Year code works until 30 January", "DON2027companions stops working at 16:00 UTC."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Periksa dulu versi gamemu: kode Classic tidak jalan di Companions, dan sebaliknya. Lalu salin kodenya persis, karena huruf besar dan kecilnya bercampur, dan pastikan UID yang kamu isi benar. Satu kode cuma bisa dipakai sekali per UID.",
    "Check which version you play first: Classic codes do not work in Companions, and the other way round. Then copy the code exactly, because upper and lower case are mixed, and make sure the UID is right. Each code works once per UID.",
  ),
  karakter: {
    topik: t("Tier List, Dimensional & Awakened", "Tier List, Dimensionals & Awakened"),
    ket: t("Tier list Companions dari 15 pemain, target Dimensional, Stargazing, Awakened Hero, dan hero baru 2026.", "A Companions tier list from 15 players, plus Dimensional, Stargazing and Awakened targets and new 2026 heroes."),
    tabel: [
      {
        judul: t("Tier list hero 2026 dari 15 pemain", "2026 hero tier list from 15 players"),
        ket: t(
          "Kami menghitung 15 tier list dari pemilihan komunitas di Discord resmi, 12-20 Desember 2026. Angkanya berarti berapa pemain menaruh hero itu di tiap tingkat, diurutkan dari rata-rata terbaik. Ini pendapat pemain. Ais dan Hestia belum ikut dinilai.",
          "We counted 15 tier lists from the community vote on the official Discord, 12-20 December 2026. The numbers show how many players put a hero in each tier, sorted by the best average. These are player opinions. Ais and Hestia were not part of it yet.",
        ),
        kolom: t(["Hero", "S", "A", "B", "C"], ["Hero", "S", "A", "B", "C"]), data: { id: SUARA, en: SUARA }, ikon,
      },
      {
        judul: t("Target hero Dimensional", "Dimensional hero targets"),
        ket: t("Dari kartu panduan komunitas edisi Desember 2026. Untuk Ais, Hestia, dan Kafka dari jawaban pemain lama.", "From the community guide card, December 2026 edition. Ais, Hestia and Kafka come from answers by veteran players."),
        kolom: t(["Hero", "Berhenti di", "SI", "Catatan"], ["Hero", "Stop at", "SI", "Notes"]), data: dua(barisDimensi), ikon,
      },
      {
        judul: t("Target Stargazing per mode", "Stargazing targets by mode"),
        ket: t("Dari kartu panduan komunitas edisi Desember 2026. Tanda * berarti kegunaannya masih terbatas di tahap itu.", "From the community guide card, December 2026 edition. A * means it is still of limited use at that stage."),
        kolom: t(["Hero", "Mode", "Minimum", "Tengah", "Akhir"], ["Hero", "Mode", "Minimum", "Midpoint", "Last"]), data: { id: BINTANG, en: BINTANG }, ikon,
      },
      {
        judul: t("Awakened Hero", "Awakened Heroes"),
        ket: t("SI adalah tingkat Signature Item yang cukup untuk kebanyakan pemain. Dari kartu panduan komunitas dan obrolan pemain, Desember 2026.", "SI is the Signature Item level that is enough for most players. From the community guide card and player chat, December 2026."),
        kolom: t(["Hero", "Faksi", "SI", "Catatan"], ["Hero", "Faction", "SI", "Notes"]), data: dua(barisAwakened), ikon,
      },
      {
        judul: t("Hero yang diumumkan di 2026", "Heroes announced in 2026"),
        ket: t("Yang terbaru di atas. Fungsinya dari kartu hero resmi, kecuali yang ditulis menurut pemain. Hero kolaborasi dibahas di halaman panduan.", "Newest first. What they do comes from the official hero cards, unless it says according to players. Collaboration heroes are covered on the guide page."),
        kolom: t(["Hero", "Diumumkan", "Peran", "Fungsi"], ["Hero", "Announced", "Role", "What they do"]), data: dua(barisHero), ikon,
      },
      {
        judul: t("Posisi dan pasangan resmi", "Official positions and partners"),
        ket: t("Dari kartu profil khusus Companions di Discord resmi.", "From the Companions profile cards on the official Discord."),
        kolom: t(["Hero", "Posisi", "Dipakai di", "Pasangan"], ["Hero", "Position", "Used in", "Partners"]), data: dua(barisProfil), ikon,
      },
    ],
    sumber: {
      url: "https://discord.gg/afkarena",
      id: ["Peran dan pasangan dari kartu hero resmi. Hero berikutnya diumumkan di", "Discord resmi AFK Arena"],
      en: ["Roles and partners come from the official hero cards. The next heroes are announced on the", "official AFK Arena Discord"],
    },
  },
  tabel: [
    {
      judul: t("Urutan cepat untuk akun baru", "Quick order for a new account"),
      ket: t("Ringkasan kartu panduan komunitas edisi Desember 2026. Alasannya ada di bagian-bagian di bawah.", "A summary of the community guide cards, December 2026 edition. The reasons are in the sections below."),
      kolom: t(["Untuk apa", "Urutan"], ["What", "Order"]), data: pasang(URUTAN),
    },
    {
      judul: t("Wishlist per faksi", "Wishlist by faction"),
      ket: t("Dibaca dari kiri ke kanan: makin kiri makin sering dipakai dan makin besar manfaatnya. Tanda * berarti ganti lebih awal, sebelum A5. Dari kartu komunitas edisi Desember 2026.", "Read from left to right: further left means used more often and a bigger gain from upgrades. A * means swap early, before A5. From the community card, December 2026 edition."),
      kolom: t(["Faksi", "Lima pertama", "Berikutnya"], ["Faction", "First five", "Next"]), data: pasang(WISHLIST),
    },
    {
      judul: t("Urutan menaikkan gear Mythic", "Mythic gear upgrade order"),
      ket: t("T1 dan T2 adalah tingkat batu yang dipasang di gear. Kerjakan dari kiri ke kanan.", "T1 and T2 are the stone tiers you add to gear. Work from left to right."),
      kolom: t(["Tipe hero", "T1", "T2"], ["Hero type", "T1", "T2"]), data: pasang(GEAR),
    },
  ],
  angka: [
    ...PANDUAN,
    {
      soal: "kode",
      judul: t("Cara kode Companions bekerja", "How Companions codes work"),
      ket: t("Dari pengumuman kode di Discord resmi, November 2026 sampai Januari 2027.", "From the code announcements on the official Discord, November 2026 to January 2027."),
      baris: [
        b(["Dua game, dua kode", "Two games, two codes"], "Pengumuman kode berisi satu kode untuk Classic dan satu untuk Companions. Kode yang salah versi akan ditolak.", "Code announcements carry one code for Classic and one for Companions. A code for the wrong version is rejected."),
        b(["Kapan keluar", "When they appear"], "Di hari besar dan kolaborasi: Halloween, Thanksgiving, kolaborasi 22 Desember, Natal, lalu Tahun Baru.", "On holidays and with collaborations: Halloween, Thanksgiving, the collaboration on 22 December, Christmas, then New Year."),
        b(["Terlalu banyak percobaan", "Too many attempts"], "Seorang pemain mendapat pesan \"too many attempts\" sesudah satu kode. Tunggu dulu sebelum mencoba lagi.", "One player got the message \"too many attempts\" after a single code. Wait a while before you try again."),
      ],
    },
  ],
  lain: [
    {
      soal: "update",
      id: ["Yang ditunggu berikutnya", "Banner kolaborasi berakhir kira-kira 13 Januari 2027. Sesudahnya pemain menunggu event Alna, yang belum punya tanggal resmi."],
      en: ["What comes next", "The collaboration banner ends around 13 January 2027. After that players expect the Alna event, which has no official date yet."],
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
