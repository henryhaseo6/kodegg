// Catatan KodeGG untuk Skibidi Tower Defense (Roblox, grup SuperSkibidi Games 33397850). Bahan: #announcements, #sub-news, dan #update-log
// Discord resminya (8 Mar 2024 sampai 25 Des 2026, diekspor pemilik situs 25 Des 2026; kodenya di worker/src/pengumuman-manual.mjs), serta
// deskripsi, badge, dan event resminya di Roblox (API publik, 25 Des 2026). #codes belum diekspor. Halaman topiknya di skibidi-td-topik.mjs dan
// skibidi-td-topik-2.mjs dan -3.mjs, dari #general-chat 30 Des 2026 sampai 2 Jan 2027, layar di dalam game yang dikirim pemain di sana, dan wiki pemain.
//
// Gamenya berhenti di-update dari Januari sampai 20 Des 2026, jadi angka lama di panduan diberi tanggalnya. Syarat 5 kemenangan untuk kode
// resmi sejak catatan HERBERT'S VISION 0.2 (1 Jan 2027). Keempat kode di catatan itu masuk lewat bot, bukan pengumuman-manual.mjs. Kode "superbased"
// cuma ada di Story Instagram denisbased, yang ditautkan developer di #sub-news; tulisannya dilihat pemilik situs 25 Des 2026. Tabel
// penyeimbangan dari Update Log di dalam game (1 Jan 2027, screenshot pemain); bagian paling atasnya bisa jadi tidak lengkap.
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

// Penyeimbangan 1 Januari 2027: [unit, arah, perubahan]. Angka verbatim dari Update Log di dalam game; kolom ketiga sudah termasuk HERBERT'S VISION 0.2 (21:03 UTC).
const IKON = (nama) => `/assets/catatan/skibidi-tower-defense/ikon/${nama.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.webp`;
const PATCH = [
  ["Counter Titan", "Buff", "Damage 5,000 > 8,334"], ["Dominus Drillman", "Buff", "Damage 12,500 > 16,600"], ["Titan Computer Woman", "Buff", "Damage 50,000 > 65,000"],
  ["Darkheart Clockwoman", "Buff", "Damage 14,000 > 16,667"], ["Doomsday Nukeman", "Buff", "Range 55 > 60"], ["Titan Clockwoman", "Buff", "Limit 1 > 2"], ["Titan Pencilwoman", "Buff", "Limit 1 > 2"],
  ["Watchman of Doom", "Buff", "Damage 490,000 > 500,000"], ["Cloner", "Buff", "Limit 4 > 5"], ["Headless Cameraman", "Buff", "Damage 40,000 > 48,000, range 60 > 65"],
  ["Upgraded Titan Cameraman", "Buff", "Damage 7,000 > 10,000"], ["Ultimate Titan TV Man", "Buff", "Damage 15,000 > 27,000"], ["Golden Chief Drillman", "Buff", "Cooldown 240s > 140s, limit 1 > 2"],
  ["Chief Drillman", "Buff", "Cooldown 240s > 150s, limit 1 > 2"], ["Hammer Pencilman", "Buff", "Splash None > 6"], ["Speaker Large TV Man", "Buff", "Damage 500 > 700, range 32 > 36"],
  ["Large TV Man", "Buff", "Damage 800 > 1,125, range 28 > 32"], ["Acid Gunner", "Buff", "Damage 400 > 600, lvl 1 dmg 50 > 375"],
  ["Upgraded Cinema Titan", "0.2", "Range 50 > 60. In 0.2: total cost 23,875 > 19,100, hypnosis 1.5x > 1.75x"],
  ["Astro Prototype Titan Speakerman", "0.2", "Range 60 > 62, lvl 4 dmg 216,000 > 144,000. In 0.2: 100k > 130k DPS"],
  ["Astro Upgraded Titan Cameraman", "0.2", "Total cost 74,850 > 80,300. In 0.2: 75k > 100k DPS"],
  ["Frozen Cameraman", "0.2", "Damage 5,000 > 2,500, total cost 26,000 > 36,500. In 0.2: total cost 36,500 > 30,000"],
  ["Reindeer Speakerman", "0.2", "In 0.2: damage boost is back"],
  ["Speaker Carrier 2.0", "Adjusted", "Damage 60,000 > 72,000, total cost 16,570 > 89,920"], ["King Scientist Clockman", "Adjusted", "Total cost 122,700 > 110,000, limit 4 > 3"],
  ["2025 Firework Master Cameraman", "Nerf", "Cooldown 1.33s > 2s, total cost 8,100 > 9,700"], ["Chief Scientist Cameraman", "Nerf", "Total cost 32,250 > 63,750"],
  ["Samurai Cameraman", "Nerf", "Total cost 32,750 > 34,000"], ["Camera Mech", "Nerf", "Lvl 1 range 45 > 32"], ["Icethrower", "Nerf", "Freeze 15s > 30s (cooldown between freezes)"],
  ["Pablo", "Nerf", "Limit None > 8"], ["R1CH Pablo", "Nerf", "Limit 5 > 4"], ["Astro Large TV Man", "Nerf", "Limit None > 8"],
];
const ubahId = (x) => x.replace(/In 0\.2/g, "Di 0.2").replace("cooldown between freezes", "jeda antar pembekuan").replace(/damage boost is back/, "bonus damage kembali").replace(/(\d),(\d)/g, "$1.$2").replace(/1\.33s/, "1,33s").replace(/1\.5x/, "1,5x").replace(/1\.75x/, "1,75x");

export default {
  halaman: {
    topik: t("Event, Unit, Trait & Doomsday", "Event, Units & Traits"),
    update: t(
      "Update Skibidi Tower Defense terbaru: Tahun Baru, HERBERT'S VISION 0.2, perubahan unit, dan jadwal Clockwork 2.",
      "The latest Skibidi Tower Defense updates: New Year, HERBERT'S VISION 0.2, unit changes and the Clockwork 2 date.",
    ),
    panduan: t(
      "Panduan Skibidi Tower Defense: event Tahun Baru, unit terbaik sesudah patch, trait, resep Watchman of Doom, dan trading.",
      "Skibidi Tower Defense guide: the New Year event, best units after the patch, traits, Watchman of Doom and safe trading.",
    ),
  },
  gambarMilik: "SuperSkibidi Games",
  gambarAsal: t("dari halaman, event, dan Discord resminya, serta screenshot pemain di Discord itu", "comes from its official page, events and Discord, plus player screenshots posted there"),
  diperbarui: "2027-01-02T10:10:00Z",
  revisi: [
    { waktu: "2027-01-02T10:10:00Z", di: ["panduan", "update"],
      id: "Enam halaman baru: event Tahun Baru, pemula, unit, trait, Watchman of Doom, dan trading. Ditambah tabel perubahan unit 1 Januari. Diperbaiki: kode butuh 5 kemenangan, dan King Scientist Clockman maksimal 3.",
      en: "Six new pages: the New Year event, beginner, units, traits, Watchman of Doom and trading. Also a table of the 1 January unit changes. Corrected: codes need 5 wins, and King Scientist Clockman is limited to 3." },
    { waktu: "2026-12-29T15:23:00Z", di: ["panduan"], id: "Ditambah: rencana penyeimbangan ulang unit dan tingkat kesulitan sesudah update Tahun Baru.", en: "Added: the plan to rebalance units and difficulties after the New Year's update." },
  ],
  ringkas: t(
    "Skibidi Tower Defense adalah game tower defense di Roblox. Kamu memasang Cameraman, Speakerman, TV Man, dan unit lain untuk menahan serbuan Skibidi Toilet. Gamenya dibuat 24 November 2023, lama tidak di-update, lalu kembali lewat update Doomsday pada 20 Desember 2026.",
    "Skibidi Tower Defense is a tower defense game on Roblox. You place Cameramen, Speakermen, TV Men and other units to hold off waves of Skibidi Toilets. It was created on 24 November 2023, went a long time without updates, and came back with the Doomsday update on 20 December 2026.",
  ),
  mendatang: [
    {
      sampai: "2027-01-16T19:31:30Z",
      id: ["Clockwork 2, 17 Januari pukul 02.31 WIB", "Developer menyebutnya update terbesar dalam sejarah game ini: PvP, banyak unit baru, perombakan unit besar, dan mode baru. Daftar di Upgraded Titan Clockman di lobby. Jadwalnya dari event resmi di Roblox."],
      en: ["Clockwork 2, 16 January at 19:31 UTC", "The developer calls it the biggest update in the game's history: PvP, many new units, big unit reworks and new game modes. Sign up at Upgraded Titan Clockman in the lobby. The date comes from the official Roblox event."],
    },
  ],
  ejaan: [
    { kode: "superbased", id: "huruf kecil semua dan disambung", en: "all lowercase, one word" },
    { kode: "CHRISTMAS2026", id: "pakai tahun 2026, bukan CHRISTMAS saja", en: "it ends in 2026, not just CHRISTMAS" },
  ],
  ditolak: t(
    "Cek jumlah kemenanganmu dulu. Kamu butuh 5 kemenangan sebelum bisa menukar kode, menurut catatan resmi 1 Januari 2027. Kode dari Desember 2025 seperti SORRY juga bisa saja sudah mati.",
    "Check your win count first. You need 5 wins to redeem codes, according to the official notes of 1 January 2027. Codes from December 2025, such as SORRY, may also be dead by now.",
  ),
  tabel: [
    {
      judul: t("Perubahan unit sejak 1 Januari 2027", "Unit changes since 1 January 2027"),
      ket: t("Dari Update Log di dalam game dan catatan HERBERT'S VISION 0.2. Beberapa batas pasang baru tidak ada di log, misalnya Samurai Cameraman yang sekarang maksimal 3.", "From the in-game Update Log and the HERBERT'S VISION 0.2 notes. Some new placement limits are not in the log, such as Samurai Cameraman, who is now limited to 3."),
      kolom: { id: ["Unit", "Perubahan", "Jenis"], en: ["Unit", "Change", "Type"] },
      ikon: { url: IKON, kolom: [0] },
      data: { id: PATCH.map(([u, j, x]) => [u, ubahId(x), j === "0.2" ? "Diubah lagi di 0.2" : j === "Adjusted" ? "Disesuaikan" : j]), en: PATCH.map(([u, j, x]) => [u, x, j === "0.2" ? "Changed again in 0.2" : j]) },
    },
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
    // Tanggal akhirnya tidak diumumkan; hitung mundur di dalam game habis sekitar 7 Jan 2027. Isi `selesai` begitu event-nya ditutup.
    {
      judul: t("Yang bisa diambil dari event Natal", "What to get from the Christmas event"),
      ket: t("Dari pengumuman resmi, layar di dalam game, dan jawaban pemain sampai 2 Januari 2027.", "From the official posts, in-game screens and player answers up to 2 January 2027."),
      baris: [
        { nama: t("Sampai kapan?", "Until when?"), id: "Hitung mundur di jendela event-nya habis sekitar 7 Januari. Developer belum menyebut tanggalnya sendiri. Habiskan Snowflakes sebelum hari itu.", en: "The countdown in the event window runs out around 7 January. The developer has not named a date. Spend your Snowflakes before that day." },
        { nama: "Candy TriTitan", id: "Sekarang butuh 75K Snowflakes, naik dari 25K, dan turun dari Cosmic menjadi Godly. Tetap unit yang kuat: DPS 7.800 sampai 100K, range 40 sampai 75, dan tiga perisai tiap wave yang masing-masing menahan satu stun.", en: "He now takes 75K Snowflakes, up from 25K, and went from Cosmic to Godly. Still a strong unit: 7,800 to 100K DPS, range 40 to 75, and three shields every wave that each block one stun.", foto: [g("candy-stats", "Tooltip Candy TriTitan sesudah 1 Januari", "Candy TriTitan's tooltip since 1 January")] },
        { nama: "Snowflakes", id: "Menangkan Endurance. Di Brutal beberapa pemain mendapat 1.000 tiap menang. Sejak 1 Januari Doomsday tidak lagi memberi Snowflakes, kata beberapa pemain.", en: "Win Endurance. On Brutal several players got 1,000 per win. Since 1 January Doomsday no longer pays Snowflakes, several players say." },
        { nama: t("Christmas Crate lama atau baru?", "The old or the new Christmas Crate?"), id: "Lihat dulu isi keduanya, lalu buka crate yang memuat unit yang memang kamu cari. Jangan berharap unit terlangka cepat keluar: Santa Titan TV Man tertulis 0,062%, dan seorang pemain memakai 110 ribu Snowflakes tanpa mendapat satu Cosmic pun.", en: "Look at the contents of both, then open the one with the unit you really want. Don't count on the rarest units: Santa Titan TV Man is listed at 0.062%, and one player spent 110 thousand Snowflakes without getting a single Cosmic." },
        { nama: "Mrs. Claus Clockwoman", id: "Unit farm dari Christmas pass. Naikkan pass-nya lewat quest di dalamnya, misalnya main satu kali bersama teman untuk 250 XP.", en: "A farm unit from the Christmas pass. Level the pass with the quests inside it, for example one game with friends for 250 XP.", foto: [g("quest", "Quest Natal: main satu kali bersama teman memberi 250 XP", "A Christmas quest: one game with friends pays 250 XP")] },
        { nama: "Mr. Claus Clockman", id: "Hadiah hari ke-12 di advent calendar, menurut seorang pemain pada 31 Desember. Sesudah update 1 Januari seorang pemain lain tidak menemukan kalendernya lagi, jadi jangan mengandalkannya.", en: "The day 12 reward of the advent calendar, according to a player on 31 December. After the 1 January update another player could not find the calendar any more, so don't count on it." },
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
      ket: t("Dari catatan penyeimbangan resmi 21 Desember 2026 dan Update Log 1 Januari 2027.", "From the official balance notes of 21 December 2026 and the Update Log of 1 January 2027."),
      baris: [
        { nama: t("Batas pasang", "Placement limit"), id: "3 unit sejak 1 Januari 2027. Pada 21 Desember masih 4, dan sebelumnya tanpa batas.", en: "3 units since 1 January 2027. It was 4 on 21 December, and unlimited before that." },
        { nama: "Ability", id: "Memberi 5% dari total uang yang dipakai untuk tower teman dalam jangkauannya, termasuk upgrade, sampai $50K sekali pakai.", en: "Gives 5% of the total spent on allied towers in range, upgrades included, up to $50K per use." },
        { nama: t("Passive damage", "Damage passive"), id: "Naik dari 10% menjadi 15%.", en: "Raised from 10% to 15%." },
        { nama: t("Total biaya", "Total cost"), id: "Turun dari 122.700 menjadi 110.000 pada 1 Januari 2027.", en: "Lowered from 122,700 to 110,000 on 1 January 2027." },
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
        { nama: "Endless", kelas: "beginner", id: "Bisa dimainkan di semua map. Samurai Cameraman didapat dari sini dengan peluang kecil tiap 10 wave, kata seorang anggota staf pada 2 Januari. Beberapa pemain meragukannya.", en: "Works on every map. Samurai Cameraman has a small chance to drop here every 10 waves, a staff member said on 2 January. Several players doubt it." },
        { nama: "Challenges", id: "Sedang tidak bisa dimainkan: mode ini belum dirombak, kata seorang anggota staf pada 1 Januari. Karena itu Prism Crate juga belum bisa dibuka. Dulu ada 2 tantangan baru tiap hari dengan hadiah Prisms.", en: "Not playable right now: the mode has not been reworked yet, a staff member said on 1 January. That is why the Prism Crate can't be opened either. There used to be 2 new challenges every day that paid Prisms." },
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
    judul: t("Wiki pemain", "Player wikis"),
    ket: t("Peluang dan efek sebagian besar trait di halaman trait berasal dari wiki Fandom, yang tabelnya bertanggal April 2025. Misi Doomsday dan sebagian cara melawan boss-nya dari dua wiki lain. Semuanya tidak resmi.", "The odds and effects of most traits on the traits page come from the Fandom wiki, whose table dates from April 2025. The Doomsday missions and parts of the boss fights come from the two other wikis. None of them is official."),
    daftar: [
      { nama: "Skibidi Tower Defense Wiki", url: "https://skibidi-tower-defense.fandom.com/wiki/Traits", oleh: "Skibidi Tower Defense Wiki", waktu: "2025-04", kelas: ["traits", "beginner"], id: "wiki pemain dengan tabel trait dan saran untuk Endless", en: "a player wiki with a trait table and tips for Endless" },
      { nama: "Doomsday Questline", url: "https://skibiditowerdefenses.wiki/guides/doomsday-questline/", oleh: "skibiditowerdefenses.wiki", waktu: "2026-12", kelas: ["watchman-of-doom", "beginner"], id: "wiki fan dengan ketiga misi Doomsday", en: "a fan wiki with the three Doomsday missions" },
      { nama: "Skibidi Tower Defense Bosses", url: "https://skibiditowerdefenses.wiki/guides/bosses/", oleh: "skibiditowerdefenses.wiki", waktu: "2026-12", kelas: ["watchman-of-doom"], id: "halaman boss di wiki yang sama, dengan HP dan mekanik boss Doomsday", en: "the boss page of the same wiki, with the HP and mechanics of the Doomsday bosses" },
      { nama: "Endurance, Endless & Doomsday", url: "https://skibidi-tower-defense.wiki/guides/endurance-and-doomsday/", oleh: "skibidi-tower-defense.wiki", kelas: ["watchman-of-doom", "beginner"], id: "wiki fan dengan misi yang sama dan cara melawan boss wave 50 dan 64", en: "a fan wiki with the same missions and how to fight the bosses of waves 50 and 64" },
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
      id: ["Penyeimbangan unit belum selesai", "Tahap pertama keluar pada 1 Januari, lalu sebagian ditarik kembali di hari yang sama lewat 0.2. Seorang anggota tim balancing menulis bahwa patch berikutnya mengubah lebih dari 40 unit, sebagian besar dinaikkan. Perombakan besarnya datang bersama Clockwork 2 pada 16 Januari. Jangan buru-buru membuang unit yang baru dilemahkan."],
      en: ["Unit balancing is not finished", "The first phase came out on 1 January and was partly undone the same day in 0.2. A member of the balancing team wrote that the next patch changes more than 40 units, mostly buffs. The big rework comes with Clockwork 2 on 16 January. Don't rush to give away a unit that was just weakened."],
    },
    {
      id: ["Doomsday masih dibuka, tapi ada hitung mundur", "Developer menulis pada 1 Januari bahwa Doomsday tidak berakhir di update Tahun Baru dan rinciannya menyusul di hari lain. Hitung mundur di jendela event-nya habis sekitar 3 Januari. Apa yang tersisa sesudah itu belum dijelaskan, jadi ambil hadiah pass dan pakai key-mu sekarang."],
      en: ["Doomsday is still open, but there is a countdown", "The developer wrote on 1 January that Doomsday would not end with the New Year's update, with details to follow on another date. The countdown in the event window runs out around 3 January. What stays after that has not been explained, so claim your pass rewards and use your keys now."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/YaCnRPvBzH",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Skibidi Tower Defense"],
    en: ["Summarised from the announcements on the", "official Skibidi Tower Defense Discord"],
  },
  update: [
    { waktu: "2027-01-01T21:03:00Z", besar: true, kode: ["SORRYFORDELAY", "HAPPY2027", "SORRYFORTHENERFS", "CLOCKWORK2"],
      id: ["HERBERT'S VISION 0.2", "Kurang dari tiga jam sesudah update Tahun Baru, developer mengembalikan sebagian kekuatan 5 unit dan memberi 4 kode."],
      en: ["HERBERT'S VISION 0.2", "Less than three hours after the New Year's update, the developer gave 5 units part of their strength back and released 4 codes."],
      rincian: {
        id: ["Astro Prototype Titan Speakerman: 100k menjadi 130k DPS", "Astro Upgraded Titan Cameraman: 75k menjadi 100k DPS", "Reindeer Speakerman: bonus damage-nya kembali", "Upgraded Cinema Titan: total biaya $23.875 menjadi $19.100, hypnosis 1,5x menjadi 1,75x", "Frozen Cameraman: total biaya $36.500 menjadi $30.000", "Di pertandingan: auto ability, auto upgrade, upgrade all, damage tracker, pratinjau range buff, auto replay, dan restart", "Lobby: daftar Clockwork di Upgraded Titan Clockman, title Content Creator, dan halaman PATCHES di update log", "Kode: SORRYFORDELAY 2.000 Coins (sampai 2 Januari), HAPPY2027 500 Fireworks (8 Januari), SORRYFORTHENERFS 1.000 Fireworks (8 Januari), CLOCKWORK2 1.000 Gems (15 Januari). Butuh 5 kemenangan", "Perbaikan: jendela party, teleporter lobby, morph yang membuat pemain tersangkut, tabrakan di sekitar retakan gem, dan jatuh dari map"],
        en: ["Astro Prototype Titan Speakerman: 100k to 130k DPS", "Astro Upgraded Titan Cameraman: 75k to 100k DPS", "Reindeer Speakerman: his damage boost is back", "Upgraded Cinema Titan: total cost $23,875 to $19,100, hypnosis 1.5x to 1.75x", "Frozen Cameraman: total cost $36,500 to $30,000", "In matches: auto ability, auto upgrade, upgrade all, damage tracker, buff range preview, auto replay and restart", "Lobby: Clockwork sign-up at Upgraded Titan Clockman, a Content Creator title and a PATCHES page in the update log", "Codes: SORRYFORDELAY 2,000 Coins (until 2 January), HAPPY2027 500 Fireworks (8 January), SORRYFORTHENERFS 1,000 Fireworks (8 January), CLOCKWORK2 1,000 Gems (15 January). You need 5 wins", "Fixes: the party window, lobby teleporters, morphs that got players stuck, collisions around the gem cracks and falling out of the map"],
      } },
    { waktu: "2027-01-01T18:17:00Z", besar: true, kode: [],
      gambar: gambar("atas-new-year", "Gambar resmi update Tahun Baru: Firecracker Cameraman membawa petasan di antara toilet yang beterbangan", "Official New Year's update image: Firecracker Cameraman holding firecrackers among flying toilets"),
      id: ["Update Tahun Baru", "Event Tahun Baru dengan Fireworks dan resep Firecracker Cameraman, ditambah penyeimbangan lebih dari 30 unit."],
      en: ["New Year's update", "A New Year event with Fireworks and the Firecracker Cameraman recipe, plus balance changes for more than 30 units."],
      rincian: {
        id: ["Event Tahun Baru: sampai 8 Januari, dengan New Year Crate dan resep terbatas", "Unit baru: Starflare Titan Speakerman, Firework Chief Scientist Cameraman, Jubilee TV Woman, dan Firecracker Cameraman", "Diperkuat: 19 unit di Update Log, antara lain Ultimate Titan TV Man, Titan Computer Woman, dan Watchman of Doom", "Dilemahkan: antara lain Frozen Cameraman, 2025 Firework Master Cameraman, dan Chief Scientist Cameraman", "Astro Upgraded Titan Speakerman: namanya menjadi Astro Prototype Titan Speakerman, dari Cosmic ke Godly", "Doomsday: crate yang berisi unit dihapus, Material Crate tetap ada"],
        en: ["New Year event: until 8 January, with the New Year Crate and a limited recipe", "New units: Starflare Titan Speakerman, Firework Chief Scientist Cameraman, Jubilee TV Woman and Firecracker Cameraman", "Buffed: 19 units in the Update Log, including Ultimate Titan TV Man, Titan Computer Woman and Watchman of Doom", "Nerfed: among others Frozen Cameraman, 2025 Firework Master Cameraman and Chief Scientist Cameraman", "Astro Upgraded Titan Speakerman: now called Astro Prototype Titan Speakerman, from Cosmic to Godly", "Doomsday: the crate with units in it is gone, the Material Crate stays"],
      } },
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
