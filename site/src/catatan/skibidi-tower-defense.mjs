// Catatan KodeGG untuk Skibidi Tower Defense (Roblox, grup SuperSkibidi Games 33397850). Bahan: #announcements, #sub-news, dan #update-log
// Discord resminya (8 Mar 2024 sampai 25 Des 2026, diekspor pemilik situs 25 Des 2026; kodenya di worker/src/pengumuman-manual.mjs), serta
// deskripsi, badge, dan event resminya di Roblox (API publik, 25 Des 2026). #codes belum diekspor. Halaman topiknya di skibidi-td-topik.mjs dan
// skibidi-td-topik-2.mjs, dari #general-chat 30 dan 31 Des 2026, layar di dalam game yang dikirim pemain di sana, dan wiki pemain.
//
// Gamenya berhenti di-update dari Januari sampai 20 Des 2026, jadi angka lama di panduan diberi tanggalnya. Syarat 5 kemenangan dari Den
// (developer cuma menulis "a certain amount of wins", 2 Mar 2025). Kode "superbased" cuma ada di Story Instagram denisbased, yang
// ditautkan developer di #sub-news; tulisannya dilihat pemilik situs 25 Des 2026.
// Sengaja TIDAK ditulis: harga dan diskon Robux, lowongan dan nama staf, daftar pemain yang di-ban, situs value list pihak ketiga, giveaway.
// Tak ada yang diuji di dalam game.
import { topik, g } from "./skibidi-td-topik.mjs";
const t = (id, en) => ({ id, en });
const gambar = (nama, id, en) => ({ src: `/assets/catatan/skibidi-tower-defense/${nama}.webp`, lebar: 768, tinggi: 432, id, en });

// Render unit dari lampiran #announcements. File-nya tak bernama, jadi dicocokkan dengan daftar unit di pengumuman yang sama (jumlah,
// dan cirinya). 16 di antaranya dicek ke nama file di wiki pemain (Fandom, 25 Des 2026), termasuk Guardian (palu) dan Large (meriam) yang
// mudah tertukar. Yang tak bisa dipastikan (Elf TV Man/Woman) dan yang memuat wajah (Upgraded DJ Toilet) dibiarkan tanpa gambar. Ejaan "Cukcoo" di pengumumannya ditulis Cuckoo.
const TANPA_GAMBAR = new Set(["Elf TV Man", "Elf TV Woman", "Upgraded DJ Toilet"]);
const potret = (nama) => (TANPA_GAMBAR.has(nama) ? null : `/assets/catatan/skibidi-tower-defense/unit/${nama.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.webp`);
const UNIT = [
  ["Upgraded Titan Rocketman", "Tahun Baru 2025", "New Year 2025"],
  ["2025 Firework Master Cameraman", "Tahun Baru 2025", "New Year 2025"],
  ...["Titan Santa Clock", "Titan Icethrower", "Titan Candleman", "Scrooge Clockman", "Candycane Drillman", "Gingerbread Speakerman", "Elf TV Man", "Elf TV Woman", "Camera Snowman"].map((u) => [u, "Natal 2024", "Christmas 2024"]),
  ...["Dominus Drillman", "Valkyrie Camerawoman", "Guest TV Man", "Rocket Speakernoob"].map((u) => [u, "Retro Gem Crate", "Retro Gem Crate"]),
  ...[["Turkey Titan", "Godly"], ["Chef TV Man", "Mythic"], ["Pilgrim Clockman", "Legendary"], ["Scarecrow", "Epic"]].map(([u, r]) => [u, `Thanksgiving Crate, ${r}`, `Thanksgiving Crate, ${r}`]),
  ...[["Astro Upgraded Titan Cameraman", "Cosmic"], ["Upgraded Plungerwoman", "Godly"], ["Upgraded Large TV Man", "Mythic"], ["Upgraded DJ Toilet", "Mythic"]].map(([u, r]) => [u, `Prism Crate, ${r}`, `Prism Crate, ${r}`]),
  ...["Titan Pyro Speakerman", "Titan Pyro TV Man", "Pyro Camerawoman", "Pyro TV Man"].map((u) => [u, "Fire Crate", "Fire Crate"]),
  ...[["Sinister Clockman", "Cosmic"], ["Chief Clockman", "Godly"], ["Scientist Clockman", "Mythic"], ["Clock Strider Mech", "Mythic"], ["Large Clockman", "Legendary"], ["Guardian Clockman", "Legendary"], ["Cuckoo Clockman", "Epic"], ["Pendulum Clockman", "Epic"], ["Alarm Clockman", "Epic"]].map(([u, r]) => [u, `Clock Event, ${r}`, `Clock Event, ${r}`]),
  ["Armed Cameraman", "Balance Patch September 2024, Epic", "September 2024 balance patch, Epic"],
  ...["Golden Titan Cameraman", "Golden Titan Speakerman", "Golden Speakerwoman", "Golden Speakerman"].map((u) => [u, "Golden Crate", "Golden Crate"]),
  ["Rave Speakerman", "Unit eksklusif, September 2024", "Exclusive unit, September 2024"],
  ...["Dragon Titan Drillman", "Rockstar Titan Speakerman", "Commander Cameraman", "FutureClockman"].map((u) => [u, "Update Juli 2024", "July 2024 update"]),
];

export default {
  halaman: {
    topik: t("Pemula, Unit, Trait & Doomsday", "Beginner, Units & Traits"),
    update: t(
      "Update Skibidi Tower Defense terbaru: Christmas Update, comeback Doomsday, penyeimbangan unit, dan riwayat sejak 2024.",
      "The latest Skibidi Tower Defense updates: Christmas, the Doomsday comeback, unit balancing and the history since 2024.",
    ),
    panduan: t(
      "Panduan Skibidi Tower Defense: rute pemula, statistik unit, trait terbaik, resep Watchman of Doom, dan trading aman.",
      "Skibidi Tower Defense guide: beginner route, unit stats, best traits, the Watchman of Doom recipe and safe trading.",
    ),
  },
  gambarMilik: "SuperSkibidi Games",
  gambarAsal: t("dari halaman, event, dan Discord resminya, serta screenshot pemain di Discord itu", "comes from its official page, events and Discord, plus player screenshots posted there"),
  diperbarui: "2026-12-31T08:12:00Z",
  revisi: [
    { waktu: "2026-12-31T08:12:00Z", di: ["panduan"],
      id: "Lima halaman baru: pemula dan mode, statistik unit, trait, Watchman of Doom, dan trading. Ditambah bagian event Natal. Koreksi: Samurai Cameraman tidak lagi didapat dari Endless.",
      en: "Five new pages: beginner and modes, unit stats, traits, Watchman of Doom, and trading. Also added a Christmas event section. Corrected: Samurai Cameraman no longer comes from Endless." },
    { waktu: "2026-12-29T15:23:00Z", di: ["panduan"], id: "Ditambah: rencana penyeimbangan ulang unit dan tingkat kesulitan sesudah update Tahun Baru.", en: "Added: the plan to rebalance units and difficulties after the New Year's update." },
  ],
  ringkas: t(
    "Skibidi Tower Defense adalah game tower defense di Roblox. Kamu memasang Cameraman, Speakerman, TV Man, dan unit lain untuk menahan serbuan Skibidi Toilet. Gamenya dibuat 24 November 2023, lama tidak di-update, lalu kembali lewat update Doomsday pada 20 Desember 2026.",
    "Skibidi Tower Defense is a tower defense game on Roblox. You place Cameramen, Speakermen, TV Men and other units to hold off waves of Skibidi Toilets. It was created on 24 November 2023, went a long time without updates, and came back with the Doomsday update on 20 December 2026.",
  ),
  mendatang: [
    {
      sampai: "2027-01-01T18:00:28Z",
      id: ["Update Tahun Baru, 2 Januari pukul 01.00 WIB", "Jadwal ini dari event resmi di Roblox, yang digeser satu hari pada 30 Desember. Event itu menyebut unit baru dan isi lainnya."],
      en: ["New Year's update, 1 January at 18:00 UTC", "This comes from the official Roblox event, which was moved back by one day on 30 December. It promises new units and more."],
    },
  ],
  ejaan: [
    { kode: "superbased", id: "huruf kecil semua dan disambung", en: "all lowercase, one word" },
    { kode: "CHRISTMAS2026", id: "pakai tahun 2026, bukan CHRISTMAS saja", en: "it ends in 2026, not just CHRISTMAS" },
  ],
  ditolak: t(
    "Cek jumlah kemenanganmu dulu, karena kode baru bisa ditukar setelah kamu menang beberapa kali. Kode dari Desember 2025 seperti SORRY juga bisa saja sudah mati.",
    "Check your win count first, because codes only work after you have won a few matches. Codes from December 2025, such as SORRY, may also be dead by now.",
  ),
  tabel: [
    {
      judul: t("Daftar unit dan asalnya", "Units and where they came from"),
      ket: t("Dari pengumuman resmi Juli 2024 sampai Januari 2025, bukan semua unit di game ini. Crate dan event lama belum tentu masih dibuka.", "From the official announcements, July 2024 to January 2025. This is not every unit in the game, and old crates and events may no longer be open."),
      kolom: { id: ["Unit", "Asal dan rarity"], en: ["Unit", "Source and rarity"] },
      ikon: { url: potret, kolom: [0] },
      data: { id: UNIT.map(([u, id]) => [u, id]), en: UNIT.map(([u, , en]) => [u, en]) },
    },
    {
      judul: t("Map event yang bisa dimainkan lagi", "Event maps you can play again"),
      ket: t("Dari catatan update resmi 8 Februari 2025, saat keempatnya masuk ke permainan biasa.", "From the official update notes of 8 February 2025, when all four joined normal play."),
      kolom: { id: ["Map", "Ciri"], en: ["Map", "What to expect"] },
      data: {
        id: [
          ["CyberCity", "Medannya bertingkat-tingkat, jadi letak unit perlu dipikirkan ulang"],
          ["EvilTown", "Toilet Town versi gelap dengan dua jalur"],
          ["MoonBase", "Gravitasi rendah dan jalur melingkar lebar. Cocok untuk unit jarak jauh"],
          ["TimeVoid", "Jalur spiral panjang ke tengah, hampir tanpa garis lurus atau sudut untuk unit"],
        ],
        en: [
          ["CyberCity", "A highly vertical map that makes you rethink where units go"],
          ["EvilTown", "A dark version of Toilet Town with two lanes"],
          ["MoonBase", "Lower gravity and a wide circular path. Rewards long ranged units"],
          ["TimeVoid", "A long spiral path moving inward, with very few straight lines and no corners for units"],
        ],
      },
    },
  ],
  // Halaman topik di /panduan/<slug>/ (skibidi-td-topik.mjs).
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman yang lebih rinci, dengan gambar dari dalam game.", "More detailed pages, with pictures from the game."),
  },
  angka: [
    ...topik,
    // UBAH: hapus atau ubah ke bentuk lampau begitu event Natal ditutup.
    {
      judul: t("Yang bisa diambil dari event Natal", "What to get from the Christmas event"),
      ket: t("Dari pengumuman resmi dan jawaban pemain, 24 sampai 31 Desember 2026. Tanggal akhirnya belum diumumkan.", "From the official posts and player answers, 24 to 31 December 2026. No end date has been announced."),
      baris: [
        { nama: t("Mr. Claus Clockman gratis", "Free Mr. Claus Clockman"), id: "Buka advent calendar di lobby dan ambil hadiah hari itu. Pada 31 Desember seorang pemain menulis bahwa unit ini tersedia di sana, pada hari ke-12. Unit ini membantu melawan boss kalau dipasang beberapa sekaligus, tapi kurang cocok sebagai unit pertama.", en: "Open the advent calendar in the lobby and take that day's reward. On 31 December a player wrote that this unit was available there, on day 12. Several of them together help against bosses, but he is a poor first unit." },
        { nama: "Mrs. Claus Clockwoman", id: "Unit yang berbeda, dari Christmas pass. Naikkan pass-nya lewat quest di dalam pass, misalnya main satu kali bersama teman untuk 250 XP.", en: "A different unit, from the Christmas pass. Level the pass with the quests inside it, for example one game with friends for 250 XP.", foto: [g("quest", "Quest Natal: main satu kali bersama teman memberi 250 XP", "A Christmas quest: one game with friends pays 250 XP")] },
        { nama: "Snowflakes", id: "Mata uang event untuk membuka Christmas Crate. Pakai sebelum event-nya berakhir, karena saldo dari tahun lalu direset saat event ini mulai.", en: "The event currency for opening Christmas Crates. Spend them before the event ends, because last year's balances were reset when this one began." },
        { nama: t("Christmas Crate lama atau baru?", "The old or the new Christmas Crate?"), id: "Lihat dulu isi keduanya, lalu buka crate yang memuat unit yang memang kamu cari. Jangan berharap Cosmic cepat keluar. Seorang pemain memakai 110 ribu Snowflakes tanpa mendapat satu pun.", en: "Look at the contents of both, then open the one with the unit you really want. Don't count on a quick Cosmic. One player spent 110 thousand Snowflakes without getting any." },
      ],
    },
    {
      judul: t("Kemampuan unit penting", "What key units do"),
      ket: t("Dari catatan update resmi, September 2024 sampai Juni 2025. Angkanya bisa sudah berubah sejak game ini kembali.", "From the official update notes, September 2024 to June 2025. Numbers may have changed since the game came back."),
      baris: [
        { nama: "G-Toilet", kelas: "units", id: "Menembak beberapa musuh sekaligus, 100k DPS ke 4 musuh. Ability Focus Switch mengubahnya jadi 200k DPS ke satu target. Musuh astro menerima 50% damage tambahan.", en: "Shoots several enemies at once, 100k DPS to 4 enemies. The Focus Switch ability turns that into 200k DPS on a single target. Astro enemies take 50% more damage." },
        { nama: "Speaker Strider 2.0", id: "Serangan jarak jauh dengan splash. Kalau dikepung terlalu banyak musuh, ability penahannya aktif sendiri.", en: "Long range attacks with splash. Its crowd control ability triggers by itself when too many enemies surround it." },
        { nama: "Larry", id: "Damage langsung yang sangat tinggi untuk harganya, tanpa splash. Bentuk astro-nya terbang mengitari map.", en: "Very high direct damage for its cost, without splash. Its astro form flies around the map." },
        { nama: "Upgraded Titan Cloverman", id: "Memberi berbagai efek ke musuh, dengan peluang kecil menghasilkan 100x damage.", en: "Hits enemies with a variety of effects, with a small chance of 100x damage." },
        { nama: "Fiddle Drillman", id: "Membuat pasukan memberi damage sampai 50% lebih besar.", en: "Makes troops deal up to 50% more damage." },
        { nama: "Director Cameraman", id: "Mendukung unit ber-ability di dekatnya. Unit di dekatnya cuma terkena stun selama 1 detik.", en: "Supports ability units near it. Allies near it only stay stunned for 1 second." },
        { nama: "Chief Clockman", id: "Serangannya meninggalkan area yang melukai dan memperlambat musuh, sampai 90% di upgrade terakhir.", en: "Attacks leave an area that damages and slows enemies, by up to 90% at the last upgrade." },
        { nama: "Titan Clockman", id: "Time Stasis menghentikan musuh di dekatnya selama 5 detik. Serangannya memperlambat musuh 75%.", en: "Time Stasis stops nearby enemies for 5 seconds. Its attacks slow enemies by 75%." },
        { nama: "Plague Doctor", id: "Ability-nya menjangkau seluruh map.", en: "Its ability covers the whole map." },
        { nama: "Upgraded Speakerwoman", id: "Damage 2 kali lipat ke musuh yang HP-nya di bawah setengah.", en: "Deals 2 times the damage to enemies below half health." },
        { nama: "Upgraded Dark Speakerman", id: "Setelah pulih dari stun, menyerang 3 kali lebih cepat selama 15 detik.", en: "After recovering from a stun, it attacks 3 times as fast for 15 seconds." },
        { nama: "Engineer", id: "Memasang turret sekali pakai dan barikade di dekat base. Di level 15 terbuka stun tower.", en: "Places consumable turrets and barricades that protect the base. A stun tower unlocks at level 15." },
      ],
    },
    {
      judul: t("King Scientist Clockman setelah dirombak", "King Scientist Clockman after its rework"),
      ket: t("Dari catatan penyeimbangan resmi 21 Desember 2026.", "From the official balance notes of 21 December 2026."),
      baris: [
        { nama: t("Batas pasang", "Placement limit"), id: "4 unit. Sebelumnya tanpa batas.", en: "4 units. It used to be unlimited." },
        { nama: "Ability", id: "Memberi 5% dari total uang yang dipakai untuk tower teman dalam jangkauannya, termasuk upgrade, sampai $50K sekali pakai.", en: "Gives 5% of the total spent on allied towers in range, upgrades included, up to $50K per use." },
        { nama: t("Passive damage", "Damage passive"), id: "Naik dari 10% menjadi 15%.", en: "Raised from 10% to 15%." },
        { nama: t("Unit lain yang naik", "Other buffed units"), id: "Astro Upgraded Titan Speakerman, Astro Duchess, dan Watchman of Doom mendapat sedikit tambahan DPS.", en: "Astro Upgraded Titan Speakerman, Astro Duchess and Watchman of Doom got a slight DPS buff." },
      ],
    },
    {
      judul: t("Tag OG, unit dupe, dan aman saat trade", "OG tags, duped units and safe trading"),
      ket: t("Dari pengumuman resmi Februari 2025 sampai Desember 2026.", "From the official announcements, February 2025 to December 2026."),
      baris: [
        { nama: t("Tag OG", "OG tag"), kelas: "trading", id: "Dipasang ke unit Christmas Crate lama yang didapat sebelum Christmas Update 2026, dan ke Glacier Titan TV Man lama sebelum patch 25 Desember.", en: "Given to old Christmas Crate units acquired before the 2026 Christmas Update, and to old Glacier Titan TV Man units from before the 25 December patch." },
        { nama: t("Unit dupe", "Duped units"), kelas: "trading", id: "Tetap bisa dipakai bermain, tapi terkunci dan tidak bisa di-trade.", en: "You can still play with them, but they are locked and can't be traded." },
        { nama: t("ID unit", "Unit IDs"), id: "Muncul di bagian bawah tooltip tiap unit sejak 22 Desember 2026.", en: "Shown at the bottom of each unit's tooltip since 22 December 2026." },
        { nama: "King Clockman", id: "Pada Januari 2026 developer meminta pemain tidak men-trade unit ini, karena hampir semua yang beredar adalah dupe.", en: "In January 2026 the developer asked players not to trade this unit, because almost all of the ones going around were duped." },
      ],
    },
    {
      judul: t("Mode, kesulitan, dan boss", "Modes, difficulty and bosses"),
      ket: t("Dari catatan update resmi, Juli 2024 sampai Juni 2025.", "From the official update notes, July 2024 to June 2025."),
      baris: [
        { nama: "Nightmare", id: "60 wave dengan musuh baru dan boss Astro Duchess.", en: "60 waves with new enemies and the Astro Duchess boss." },
        { nama: "Insane", id: "Necromancer Toilet muncul di wave 50.", en: "The Necromancer Toilet appears on wave 50." },
        { nama: "Endless", kelas: "beginner", id: "Bisa dimainkan di semua map. Samurai Cameraman dulu didapat dari sini, tapi pemain bilang pada 30 Desember unit ini sudah tidak bisa didapat.", en: "Works on every map. Samurai Cameraman used to drop here, but players said on 30 December that he can't be obtained any more." },
        { nama: "Challenges", id: "2 tantangan baru tiap hari dengan aturan khusus. Hadiahnya Prisms untuk membuka Prism Crate.", en: "2 new challenges every day with custom rules. They pay Prisms, which open the Prism Crate." },
        { nama: "Astro Shield", kelas: "traits", id: "Perisai musuh yang cuma berkurang 1 per pukulan, jadi unit dengan serangan cepat lebih berguna daripada satu pukulan besar.", en: "An enemy shield that only takes 1 damage per hit, so fast attackers do more than one big hit." },
      ],
    },
    {
      judul: t("Peluang critical", "Critical hit chances"),
      ket: t("Dari update St. Patrick's Day, 15 Maret 2025.", "From the St. Patrick's Day update of 15 March 2025."),
      baris: [
        { nama: t("Semua unit", "Every unit"), id: "Peluang dasar 10%.", en: "10% base chance." },
        { nama: "Tap Dancer Speakerman", id: "Critical dasar 20%, menyerang 360 derajat.", en: "20% base critical, and it attacks in 360 degrees." },
        { nama: "Celtic Cameraman", id: "50%, dan bisa lewat 100% dengan trait critical.", en: "50%, and it can go over 100% with a critical trait." },
        { nama: "Irish Clockman", id: "Tambahan 60% di atas peluang dasarnya.", en: "An additional 60% on top of the base chance." },
      ],
    },
    {
      judul: t("Bahan Executioner", "Executioner materials"),
      ket: t("Dari patch 31 Mei 2025, saat unit ini dibuat lebih mudah didapat.", "From the patch of 31 May 2025, which made this unit easier to get."),
      baris: [
        { nama: "Astro Cores", id: "Butuh 5 (sebelumnya 6). Peluang drop 3%.", en: "Needs 5 (was 6). 3% drop chance." },
        { nama: "Astro Shards", id: "Butuh 3.000 (sebelumnya 5.000).", en: "Needs 3,000 (was 5,000)." },
        { nama: "Astro Blades", id: "Peluang drop 8%.", en: "8% drop chance." },
      ],
    },
  ],
  panduan: {
    judul: t("Wiki pemain", "The player wiki"),
    ket: t("Peluang dan efek trait selain Grandmaster di halaman trait berasal dari wiki ini. Tabelnya bertanggal April 2025.", "The odds and effects of every trait except Grandmaster on the traits page come from this wiki. Its table dates from April 2025."),
    daftar: [
      { nama: "Skibidi Tower Defense Wiki", url: "https://skibidi-tower-defense.fandom.com/wiki/Traits", oleh: "Skibidi Tower Defense Wiki", waktu: "2025-04", kelas: ["traits", "beginner"], id: "wiki pemain dengan tabel trait dan saran untuk Endless", en: "a player wiki with a trait table and tips for Endless" },
    ],
  },
  lain: [
    {
      soal: "kode",
      id: ["Dari mana kode superbased?", "Developer menulis di Discord resminya bahwa ia membagikan kode 1.000 Snowflakes di Story Instagram denisbased pada 25 Desember. Story hilang setelah 24 jam, jadi kodenya kami catat di sini. Tanggal berakhirnya tidak disebut. Ia juga menulis akan sesekali membagikan kode lain di akun itu."],
      en: ["Where does the superbased code come from?", "The developer wrote on the official Discord that a code for 1,000 Snowflakes was going up on the denisbased Instagram Story on 25 December. Stories disappear after 24 hours, so we keep the code here. No end date was given. The developer also plans to post more codes on that account every once in a while."],
    },
    {
      soal: "kode",
      id: ["Snowflakes lama sudah direset", "Saat Christmas Update keluar pada 24 Desember 2026, developer menulis bahwa Snowflakes direset karena eventnya baru. Kode Snowflakes dari Natal tahun lalu belum tentu masih memberi hadiah."],
      en: ["Old Snowflakes were reset", "When the Christmas Update came out on 24 December 2026, the developer wrote that Snowflakes had been reset because this is a new event. Snowflake codes from last Christmas may no longer pay out."],
    },
    {
      id: ["Unit akan diseimbangkan ulang sesudah update Tahun Baru", "Pengumuman 29 Desember menyebut unit dan tingkat kesulitannya sekarang belum seimbang. Perombakannya kemungkinan bertahap, supaya masukan pemain bisa dipakai untuk tahap berikutnya. Untuk unit, yang diubah yang sudah ada, bukan unit baru. Tanggalnya belum disebut."],
      en: ["Units will be rebalanced after the New Year's update", "The 29 December announcement says units and difficulties are currently unbalanced. The rework will likely come in phases, so that player feedback can shape the next ones. For units, it covers the existing ones, not new ones. No date was given."],
    },
    {
      id: ["Event Doomsday masih berjalan", "Staf Discord-nya menulis pada 23 Desember bahwa Doomsday tidak berakhir saat event Natal mulai. Tanggal berakhirnya kemungkinan diumumkan lebih dulu."],
      en: ["The Doomsday event is still running", "Discord staff wrote on 23 December that Doomsday would not end when the Christmas event started. Its end date will likely be announced beforehand."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/YaCnRPvBzH",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Skibidi Tower Defense"],
    en: ["Summarised from the announcements on the", "official Skibidi Tower Defense Discord"],
  },
  update: [
    { waktu: "2026-12-25T05:52:00Z", besar: true, kode: ["superbased"],
      id: ["Patch Hari Natal", "Glacier Titan TV Man kembali, tampilan trait roll baru, dan kode Snowflakes di Instagram developer."],
      en: ["Christmas Day patch", "Glacier Titan TV Man returns, trait rolls get a new look, and a Snowflakes code goes up on the developer's Instagram."],
      rincian: {
        id: ["Glacier Titan TV Man: dijual lagi untuk waktu terbatas, dan semua unit lamanya mendapat tag OG", "Trait: tampilan roll dan ikonnya diperbarui", "Morph dan aura: tampilannya diperbarui", "Event Natal: progres pass sekarang terlihat di bagian atas", "Gift: Doomsday pass dan unit eksklusif bisa dihadiahkan", "Semua bug yang sudah dilaporkan diperbaiki, dan performanya ditingkatkan"],
        en: ["Glacier Titan TV Man: back on sale for a limited time, and all existing ones got the OG tag", "Traits: updated roll screen and icons", "Morphs and auras: updated screens", "Christmas event: pass progress now shows at the top", "Gifting: the Doomsday pass and exclusive units can be gifted", "All bugs reported so far were fixed, along with performance improvements"],
      } },
    { waktu: "2026-12-24T18:11:00Z", besar: true, kode: ["CHRISTMAS2026"],
      id: ["Christmas Update", "Event Natal dimulai dengan Snowflakes yang direset dan kode 1.000 Snowflakes."],
      en: ["Christmas Update", "The Christmas event starts with Snowflakes reset and a code for 1,000 Snowflakes."],
      rincian: {
        id: ["Snowflakes: direset karena eventnya baru", "Tag OG: dipasang ke unit OG Christmas Crate yang didapat sebelum update ini"],
        en: ["Snowflakes: reset because this is a new event", "OG tag: added to OG Christmas Crate units acquired before this update"],
      } },
    { waktu: "2026-12-22T00:33:00Z", kode: [],
      id: ["ID unit dan perbaikan bug", "Tiap unit menampilkan ID-nya di tooltip, dan unit asli yang salah ditandai dupe diperbaiki."],
      en: ["Unit IDs and bug fixes", "Every unit shows its ID in the tooltip, and genuine units wrongly marked as duped were fixed."] },
    { waktu: "2026-12-21T22:10:00Z", besar: true, kode: [],
      id: ["Penyeimbangan unit", "King Scientist Clockman dirombak, 3 unit lain diperkuat, dan peluang Doom Crate disesuaikan."],
      en: ["Unit balancing", "King Scientist Clockman was reworked, 3 other units were buffed and the Doom Crate odds were adjusted."],
      rincian: {
        id: ["King Scientist Clockman: batas pasang 4, ability memberi 5% sampai $50K, passive damage 15%", "Astro Upgraded Titan Speakerman, Astro Duchess, dan Watchman of Doom: DPS naik sedikit", "Doom Crate: peluangnya disesuaikan karena batas crafting Doom Key dihapus"],
        en: ["King Scientist Clockman: placement limit of 4, ability gives 5% up to $50K, damage passive at 15%", "Astro Upgraded Titan Speakerman, Astro Duchess and Watchman of Doom: slight DPS buffs", "Doom Crate: odds adjusted because the Doom Key crafting limit was removed"],
      } },
    { waktu: "2026-12-20T19:10:00Z", besar: true, kode: [],
      gambar: gambar("doomsday", "Gambar event resmi Doomsday: sosok titan bermahkota berdiri di belakang kota yang hancur di bawah langit merah", "Official Doomsday event image: a crowned titan looming behind a ruined city under a red sky"),
      id: ["Doomsday: gamenya kembali", "Map baru, lebih dari 10 unit baru, event Watchman of Doom, dan lobby lama kembali."],
      en: ["Doomsday: the game is back", "A new map, more than 10 new units, the Watchman of Doom event and the return of the old lobby."],
      rincian: {
        id: ["Event Watchman of Doom", "Map baru dan lebih dari 10 unit baru", "Lobby OG kembali", "Tampilan dirombak", "Duping: diperbaiki, dan unit hasil dupe dikenali", "Performa lebih baik dan banyak bug diperbaiki"],
        en: ["Watchman of Doom event", "A new map and more than 10 new units", "The OG lobby is back", "Revamped interface", "Duping: fixed, and duped units identified", "Better performance and lots of bug fixes"],
      } },
    { waktu: "2025-12-30T18:05:00Z", kode: [],
      id: ["Update kecil akhir tahun", "Unit eksklusif baru di toko, King Clockman keluar dari crate, dan tampilan toko diperbarui. Sesudah ini update berhenti sampai Desember 2026."],
      en: ["Small end of year update", "A new exclusive unit in the shop, King Clockman removed from the crates and a refreshed shop. Updates then stopped until December 2026."] },
    { waktu: "2025-12-25T18:05:00Z", kode: [],
      id: ["King Clockman", "King Clockman masuk ke Godly Crate, dan Glacier Titan TV Man diperkuat."],
      en: ["King Clockman", "King Clockman joined the Godly Crate and Glacier Titan TV Man was buffed."] },
    { waktu: "2025-12-24T18:09:00Z", kode: [],
      id: ["Christmas Update 2025", "5 unit Natal baru, event Natal, dan season pass."],
      en: ["2025 Christmas Update", "5 new Christmas units, a Christmas event and a season pass."] },
    { waktu: "2025-12-21T18:12:00Z", kode: ["SORRY"],
      id: ["Event 78 kembali", "Event 78 dibuka lagi selama 12 hari. Kode SORRY keluar karena developer salah menulis coin untuk hadiah gem."],
      en: ["The 78 event returns", "The 78 event came back for 12 days. The SORRY code came out because the developer had typed coins instead of gems."] },
    { waktu: "2025-07-11T21:44:00Z", kode: [],
      id: ["Hadiah chapter 2 digandakan", "Hadiah chapter 2 menjadi dua kali lipat, termasuk peluang bahan langka."],
      en: ["Chapter 2 rewards doubled", "Chapter 2 pays double, including the odds of rare resources."] },
    { waktu: "2025-06-18T03:11:00Z", besar: true, kode: [],
      id: ["Episode 78 Part 2", "Global boss Mothership, chapter 2, dan unit Speaker Strider 2.0, Larry, serta Pablo."],
      en: ["Episode 78 Part 2", "The Mothership global boss, chapter 2, and the units Speaker Strider 2.0, Larry and Pablo."],
      rincian: {
        id: ["Mothership: HP-nya dikurangi bersama oleh semua pemain, dan hadiahnya dibuka setelah boss ini kalah", "Chapter 2: kota hancur dengan dua jalur", "Speaker Strider 2.0: butuh sekitar 11 kemenangan hard", "Pablo: petarung jarak dekat dengan versi emas sebagai hadiah terakhir global boss", "Musuh astro baru, sebagian memakai Astro Shield"],
        en: ["Mothership: all players bring its health down together, and rewards open once it is defeated", "Chapter 2: a wrecked city with two lanes", "Speaker Strider 2.0: takes about 11 hard wins", "Pablo: a brawler with a golden version as the final global boss reward", "New astro enemies, some with an Astro Shield"],
      } },
    { waktu: "2025-05-31T02:55:00Z", kode: [],
      id: ["Executioner lebih mudah didapat", "Bahannya dikurangi, peluang drop-nya naik, dan XP kira-kira dua kali lipat."],
      en: ["Executioner made easier", "It needs fewer materials, drop chances went up and XP gain roughly doubled."] },
    { waktu: "2025-04-26T06:17:00Z", kode: ["FINALHOUR"],
      id: ["Perbaikan Endurance dan Endless", "Hadiah kedua mode yang terlalu kecil diperbaiki. FINALHOUR dibagikan saat update-nya mundur 1 jam."],
      en: ["Endurance and Endless fixes", "Rewards that were far too low in both modes were fixed. FINALHOUR was given out when the update slipped by 1 hour."] },
    { waktu: "2025-04-07T00:06:00Z", besar: true, kode: ["LASTDELAY", "sinisterguy"],
      id: ["Redux 2", "Sistem inti gamenya diprogram ulang. Kode sinisterguy memberi unit Sinister Guy untuk waktu terbatas."],
      en: ["Redux 2", "The core game systems were reprogrammed. The sinisterguy code gave the Sinister Guy unit for a limited time."],
      rincian: {
        id: ["Sinister Guy: unit murah untuk pemain baru, dibagikan gratis lewat kode", "LASTDELAY: kode gem selama update-nya mundur"],
        en: ["Sinister Guy: a cheap unit for new players, given away through a code", "LASTDELAY: a gem code while the update was delayed"],
      } },
    { waktu: "2025-03-15T02:12:00Z", besar: true, kode: ["0404"],
      id: ["St. Patrick's Day 2025", "8 unit baru, season dengan 30 tier, map Cog Castle, dan peluang critical untuk semua unit."],
      en: ["St. Patrick's Day 2025", "8 new units, a season with 30 tiers, the Cog Castle map and critical hits for every unit."],
      rincian: {
        id: ["Upgraded Titan Cloverman dan 7 unit lain bertema Irlandia", "Season: 30 tier, hadiah terakhirnya unit godly tanpa perlu premium pass", "Cog Castle: map baru dengan musuh lama", "Critical: semua unit punya peluang dasar 10%", "0404: kode Clovers yang keluar 26 Maret"],
        en: ["Upgraded Titan Cloverman and 7 other Irish-themed units", "Season: 30 tiers, with a godly unit at the end and no premium pass needed", "Cog Castle: a new map with returning enemies", "Critical hits: every unit has a 10% base chance", "0404: a Clovers code released on 26 March"],
      } },
    { waktu: "2025-03-02T02:43:00Z", kode: ["thankyou", "weareback"],
      id: ["Aturan unit dupe dan dua kode", "Unit dupe tidak dihapus, tapi tidak bisa di-trade. Dua kode dibagikan untuk pemain."],
      en: ["Duped unit rules and two codes", "Duped units are not deleted, but they can't be traded. Two codes were given to players."] },
    { waktu: "2025-02-15T03:10:00Z", besar: true, kode: [],
      id: ["Redux 1", "Upgraded Titan Drillman didesain ulang, Valentines Crate, dan lobby baru."],
      en: ["Redux 1", "A redesigned Upgraded Titan Drillman, the Valentines Crate and a new lobby."],
      rincian: {
        id: ["REDUX Upgraded Titan Drillman: desain baru, dengan varian emas", "Valentines Crate: 4 unit baru", "Lobby: map bisa dipilih tanpa perlu berkeliling", "Coin Crate: makin mahal, makin besar peluang unit berharga"],
        en: ["REDUX Upgraded Titan Drillman: a new design, with a gold variant", "Valentines Crate: 4 new units", "Lobby: pick maps without walking around", "Coin Crates: the pricier the crate, the better the odds of a valuable unit"],
      } },
    { waktu: "2025-02-08T05:28:00Z", kode: [],
      id: ["Prism Crate 4", "Overclocked Titan Pencilwoman, 3 unit jetpack, dan 4 map event kembali."],
      en: ["Prism Crate 4", "Overclocked Titan Pencilwoman, 3 jetpack units and 4 returning event maps."] },
    { waktu: "2024-12-25T07:07:00Z", kode: [],
      gambar: gambar("natal-2024", "Render resmi Titan Santa Clock, Titan Icethrower, Titan Candleman, dan boss Krampus", "Official renders of Titan Santa Clock, Titan Icethrower, Titan Candleman and the Krampus boss"),
      id: ["Christmas Update 2024", "9 unit baru, map Polar Bastion, dan boss Krampus."],
      en: ["2024 Christmas Update", "9 new units, the Polar Bastion map and the Krampus boss."] },
    { waktu: "2024-11-26T00:48:00Z", kode: [],
      gambar: gambar("thanksgiving", "Render resmi Turkey Titan, Chef TV Man, Pilgrim Clockman, dan Scarecrow", "Official renders of Turkey Titan, Chef TV Man, Pilgrim Clockman and Scarecrow"),
      id: ["Thanksgiving Crate dan Prism Crate baru", "4 unit Thanksgiving, dan 4 unit Prism yang dipimpin Astro Upgraded Titan Cameraman."],
      en: ["Thanksgiving Crate and new Prism Crate", "4 Thanksgiving units, and 4 Prism units led by Astro Upgraded Titan Cameraman."] },
    { waktu: "2024-10-30T13:34:00Z", kode: [],
      id: ["Event Halloween", "Map Graveyard dan unit seram. Musuh Nightmare menjadi 2 kali lebih kuat dan hadiahnya naik 25%."],
      en: ["Halloween event", "The Graveyard map and spooky units. Nightmare enemies became 2 times as tough and its rewards rose by 25%."] },
    { waktu: "2024-10-14T07:13:00Z", kode: [],
      gambar: gambar("fire-crate", "Render resmi Titan Pyro Speakerman, Titan Pyro TV Man, Pyro Camerawoman, dan Pyro TV Man", "Official renders of Titan Pyro Speakerman, Titan Pyro TV Man, Pyro Camerawoman and Pyro TV Man"),
      id: ["Fire Crate dan trait baru", "Unit bertema api, dan hampir semua trait diganti, termasuk trait langka Grandmaster."],
      en: ["Fire Crate and new traits", "Fire-themed units, and almost every trait was replaced, including the rare Grandmaster."] },
    { waktu: "2024-09-27T07:30:00Z", kode: ["400klikes", "sinister"],
      gambar: gambar("clock-event", "Render resmi Sinister Clockman, Chief Clockman, Scientist Clockman, dan Clock Strider Mech", "Official renders of Sinister Clockman, Chief Clockman, Scientist Clockman and Clock Strider Mech"),
      id: ["Clock Event", "9 unit jam, map Time Void, dan boss Sinister Titan Clockman dengan 200 juta HP."],
      en: ["Clock Event", "9 clock units, the Time Void map and the Sinister Titan Clockman boss with 200 million health."] },
    { waktu: "2024-09-15T21:00:00Z", kode: [],
      id: ["Mode Nightmare", "Kesulitan baru dengan 60 wave dan boss Astro Duchess. AFK juga dirombak."],
      en: ["Nightmare mode", "A new difficulty with 60 waves and the Astro Duchess boss. AFK was reworked too."] },
    { waktu: "2024-09-07T08:28:00Z", kode: [],
      gambar: gambar("golden-crate", "Render resmi Golden Titan Cameraman, Golden Titan Speakerman, Golden Speakerwoman, dan Golden Speakerman", "Official renders of Golden Titan Cameraman, Golden Titan Speakerman, Golden Speakerwoman and Golden Speakerman"),
      id: ["Golden Crate", "4 unit emas, unit eksklusif Rave Speakerman, dan tantangan Incompetence tanpa ability unit."],
      en: ["Golden Crate", "4 golden units, the exclusive Rave Speakerman, and the Incompetence challenge without unit abilities."] },
    { waktu: "2024-07-26T17:24:00Z", kode: [],
      gambar: gambar("necromancer", "Render resmi boss Necromancer Toilet yang memegang beliung", "Official render of the Necromancer Toilet boss holding a pickaxe"),
      id: ["Necromancer dan Challenges", "Boss Necromancer Toilet di wave 50 mode Insane, dan 2 tantangan harian berhadiah Prisms."],
      en: ["Necromancer and Challenges", "The Necromancer Toilet boss on wave 50 of Insane mode, and 2 daily challenges that pay Prisms."] },
    { waktu: "2024-06-29T13:18:00Z", kode: ["1MILMEMBERS", "G4L4XY3V3NT", "BUGSFIXED"],
      id: ["Galaxy Event", "9 unit bertema luar angkasa dan 3 kode yang masing-masing memberi 50 gem."],
      en: ["Galaxy Event", "9 space-themed units and 3 codes worth 50 gems each."] },
    { waktu: "2024-03-30T09:51:00Z", kode: [],
      id: ["Recode Update", "Seluruh gamenya diprogram ulang dan Upgraded Spider Camera ditambahkan."],
      en: ["Recode Update", "The whole game was reprogrammed and Upgraded Spider Camera was added."] },
  ],
};
