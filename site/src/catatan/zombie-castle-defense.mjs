// Catatan KodeGG untuk Zombie Castle Defense (Roblox, Grows Offline Studios). Bahan: #announcements Discord resminya (20 Nov sampai
// 26 Des 2026; kodenya di worker/src/pengumuman-manual.mjs), 26.961 pesan #questions di server itu beserta screenshot-nya (diekspor
// pemilik situs 29 Des), deskripsi dan event resminya di Roblox (API publik). Halaman topiknya di zombie-castle-topik.mjs dan
// zombie-castle-topik2.mjs, gambarnya di zombie-castle-gambar.mjs.
//
// Yang dicocokkan: DPS dasar tiap senjata = damage x tembakan per menit / 60 (shotgun 8 peluru), dan harga reroll, nilai core, rune,
// serta tabel peluang dibaca dari layar gamenya. RELEASE ditulis mati karena tim gamenya sendiri yang menulisnya (28 Nov).
// Sengaja TIDAK ditulis: harga Robux, giveaway, perebutan title, nama pemain dan staf. Tak ada yang diuji di dalam game.
import { topik1 } from "./zombie-castle-topik.mjs";
import { topik2 } from "./zombie-castle-topik2.mjs";
import { g } from "./zombie-castle-gambar.mjs";
const t = (id, en) => ({ id, en });
const G = "/assets/catatan/zombie-castle-defense";
export default {
  halaman: {
    topik: t("Senjata, Attachment & Dungeon", "Guns, Attachments & Dungeon"),
    update: t(
      "Semua update Zombie Castle Defense: Genie, Dungeon, World 8 sampai 10, Raid, dan 9 kode resminya.",
      "Every Zombie Castle Defense update: the Genie, Dungeons, Worlds 8 to 10, Raids and all 9 official codes.",
    ),
    panduan: t(
      "Senjata terbaik, build 21 stat, jalur World 1-10, core dan rune, relic, dan cara mendapat Chaos.",
      "The best guns, the 21-stat build, the World 1-10 route, cores and runes, relics and how to get Chaos.",
    ),
  },
  gambarMilik: "Grows Offline Studios",
  gambarAsal: t("dari halaman Roblox dan Discord resminya", "comes from its Roblox page and official Discord"),
  diperbarui: "2026-12-31T05:24:00Z",
  ringkas: t(
    "Zombie Castle Defense adalah game Roblox dari Grows Offline Studios. Kamu menjaga gerbang castle dari serbuan zombie dan boss, membuat senjata di forge, lalu mengisinya dengan attachment, core, dan rune. Gamenya dirilis untuk semua umur pada 20 November 2026 dan sudah dikunjungi lebih dari 27 juta kali.",
    "Zombie Castle Defense is a Roblox game by Grows Offline Studios. You hold the castle gate against zombies and bosses, forge guns, then fill them with attachments, cores and runes. It opened to all ages on 20 November 2026 and has passed 27 million visits.",
  ),
  mendatang: [
    {
      sampai: "2026-12-31T20:00:00Z",
      id: ["Update berikutnya, 1 Januari 03.00 WIB", "Membawa New Year's Pass, Tailor dengan cosmetic baru, perbaikan bug, dan beberapa perubahan kecil untuk kenyamanan bermain."],
      en: ["Next update, 31 December 20:00 UTC", "It brings the New Year's Pass, the Tailor with fresh cosmetics, bug fixes and a few quality of life changes."],
    },
    {
      sampai: "2027-01-01T20:00:00Z",
      id: ["2x Global Luck sampai 2 Januari, 03.00 WIB", "Untuk semua pemain, mulai tepat sesudah update 1 Januari pukul 03.00 WIB."],
      en: ["2x Global Luck until 1 January, 20:00 UTC", "For everyone, starting right after the update on 31 December at 20:00 UTC."],
    },
  ],
  ejaan: [
    { kode: "CHRISTMAS2026", id: "CHRISTMAS lalu tahunnya, tanpa spasi", en: "CHRISTMAS and then the year, with no space" },
    { kode: "THORNBLOOM", id: "THORN dan BLOOM digabung, dari World 9: Thornbloom Wilds", en: "THORN and BLOOM as one word, from World 9: Thornbloom Wilds" },
    { kode: "DUNGEONS", id: "dengan S di belakang", en: "it ends in an S" },
    { kode: "HOLIDAYS", id: "dengan S di belakang", en: "it ends in an S" },
  ],
  ditolak: t(
    "Kotak kodenya ada di menu Shop, kanan atas. Pemain baru perlu menyelesaikan tutorial singkatnya dulu supaya semua menu terbuka. RELEASE sudah tidak berlaku sejak November, menurut tim gamenya.",
    "The code box is in the Shop menu, at the top right. New players need to finish the short tutorial first, so that all menus open. RELEASE stopped working in November, according to the game's team.",
  ),
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman yang lebih rinci, dengan gambar dari dalam game.", "More detailed pages, with pictures from the game."),
  },
  tabel: [
    {
      judul: t("Statistik tetap semua senjata", "Fixed stats of every gun"),
      ket: t("Sama di semua rarity, jadi yang berubah hanya damage-nya. Shotgun menembakkan 8 peluru sekaligus, dan damage di tabel ini sudah menghitung semuanya. Angkanya untuk rarity Omega, dari tabel seorang pemain.", "The same in every rarity, so only the damage changes. Shotguns fire 8 pellets at once, and the damage in this table already counts all of them. The numbers are for the Omega rarity, from a player's table."),
      kolom: { id: ["Senjata", "Damage", "Tembakan/menit", "Magazine", "Reload", "Accuracy"], en: ["Gun", "Damage", "Shots/min", "Magazine", "Reload", "Accuracy"] },
      data: [["SPAS-12", "172K", "180", "8", "2.20s", "13"], ["Deagle", "287K", "90", "7", "1.40s", "45"], ["LMG", "42.2K", "550", "75", "3.20s", "28"], ["Pumpgun", "328K", "70", "6", "2.40s", "11"], ["P90", "23.9K", "900", "50", "2.00s", "25"], ["Barrett", "372K", "55", "5", "2.80s", "87"], ["Pistol", "48.4K", "420", "10", "1.15s", "33"], ["AK47, M16, SCAR", "31.0K", "600", "30", "1.50s", "33"]],
    },
    {
      judul: t("Peluang attachment per wave di Endless Hard World 10", "Attachment odds by wave in World 10 Hard Endless"),
      ket: t("Dari screenshot pemain sebelum 26 Desember, dengan event 2x luck, pass 2x, dan luck potion 100%. Sesudah itu peluang Divine dan Chaos dinaikkan, dan luck-mu sendiri bisa berbeda.", "From a player's screenshot before 26 December, with the 2x luck event, the 2x pass and a 100% luck potion. The Divine and Chaos chances were raised after that, and your own luck can differ."),
      kolom: { id: ["Wave", "Primordial", "Sacred", "Omega", "Divine", "Chaos"], en: ["Wave", "Primordial", "Sacred", "Omega", "Divine", "Chaos"] },
      data: [["10", "1.2%", "0.11%", "0.04%", "0.02%", "–"], ["20", "3.4%", "0.24%", "0.10%", "0.05%", "0.01%"], ["30", "23.3%", "0.60%", "0.22%", "0.12%", "0.02%"], ["35", "49.1%", "2.9%", "0.34%", "0.19%", "0.03%"], ["40", "73.7%", "7.0%", "0.52%", "0.28%", "0.05%"], ["45", "70.1%", "17.7%", "2.2%", "0.43%", "0.08%"], ["50", "39.6%", "44.9%", "5.9%", "1.1%", "0.12%"]],
    },
    {
      judul: t("Peluang rarity relic", "Relic rarity odds"),
      ket: t("Dibaca dari layar Dungeon pada 27 Desember 2026. Peluang menemukan relic sendiri 1% per chest biasa, tanpa pass berbayar.", "Read from the Dungeon screen on 27 December 2026. The chance to find a relic at all is 1% per normal chest, without a paid pass."),
      kolom: { id: ["Rarity", "Peluang"], en: ["Rarity", "Chance"] },
      data: [["Cracked", "64.9%"], ["Rusty", "26.6%"], ["Refined", "7.5%"], ["Polished", "0.88%"], ["Pristine", "0.15%"]],
    },
  ],
  angka: [
    ...topik1,
    ...topik2,
    {
      judul: t("Yang paling sering ditanyakan pemain", "What players ask most"),
      ket: t("Jawaban singkat per 29 Desember 2026. Halaman topiknya berisi penjelasan lengkap.", "Short answers as of 29 December 2026. The topic pages have the full explanation."),
      baris: [
        { nama: t("Senjata apa yang terbaik?", "What is the best gun?"), kelas: "guns", id: "Deagle untuk world, Nightmare, dan Endless. SPAS-12 untuk raid. Rarity tetap lebih penting daripada jenisnya.", en: "The Deagle for worlds, Nightmare and Endless. The SPAS-12 for raids. Rarity still matters more than the type." },
        { nama: t("Attachment-ku harus bagaimana?", "How should I set up my attachments?"), kelas: "attachments", id: "4 Damage, 4 Crit Damage, 3 Double Shot, 3 Giant Slayer, 2 Fire Rate, lalu 1 untuk tiap stat pendukung.", en: "4 Damage, 4 Crit Damage, 3 Double Shot, 3 Giant Slayer, 2 Fire Rate, then 1 of each support stat." },
        { nama: t("Aku mentok di World 7. Apa yang salah?", "I am stuck in World 7. What is wrong?"), kelas: "world-route", id: "Biasanya slot attachment kosong, tidak ada Crit Chance, atau rarity senjatanya terlalu rendah. Farming Nightmare satu atau dua world di bawahnya.", en: "Usually empty attachment slots, no Crit Chance, or a gun of too low a rarity. Farm Nightmare one or two worlds below." },
        { nama: t("Core mana yang dipakai?", "Which cores should I use?"), kelas: "cores-runes", id: "Long Shot, Close Combat, Combo, Execute, Explosion on Death, dan Ammo Saver. Yang ketujuh bebas.", en: "Long Shot, Close Combat, Combo, Execute, Explosion on Death and Ammo Saver. The seventh is up to you." },
        { nama: t("Apakah luck berlaku di Dungeon?", "Does luck work in the Dungeon?"), kelas: "dungeon-relics", id: "Tidak. Simpan luck potion untuk forge, Endless, dan rune.", en: "No. Save luck potions for the forge, Endless and runes." },
        { nama: t("Bagaimana cara pasti mendapat Chaos?", "Is there a sure way to get Chaos?"), kelas: "genie-luck", id: "Minta attachment Chaos ke Genie. Menurut pemain, tiap run World 10 Hard sampai wave 50 menambah sekitar 1%.", en: "Wish for a Chaos attachment at the Genie. Players say each World 10 Hard run to wave 50 adds about 1%." },
      ],
    },
    {
      judul: t("Yang dikerjakan tiap hari dan tiap minggu", "What to do every day and every week"),
      ket: t("Sumber token paling rutin. Jam resetnya terbaca dari hitungan mundur di dalam game.", "The steadiest token sources. The reset times come from the countdowns in the game."),
      baris: [
        { nama: t("Tiap hari", "Every day"), id: "Bounty harian berganti tengah malam UTC, atau jam tujuh pagi WIB.", en: "Daily bounties change at midnight UTC.",
          butir: { id: ["Selesaikan enam bounty harian. Kebanyakan membayar 1 Stat Token atau 1 Removal Token.", "Menangkan satu stage baru di Daily Raid.", "Putar Lucky Wheel gratis di lobby."], en: ["Finish the six daily bounties. Most pay 1 Stat Token or 1 Removal Token.", "Win one new stage of the Daily Raid.", "Take the free Lucky Wheel spin in the lobby."] } },
        { nama: t("Tiap minggu", "Every week"), id: "Raid Shop diisi ulang tiap Senin.", en: "The Raid Shop refills every Monday.",
          butir: { id: ["Beli Stat Token dan Removal Token di Raid Shop.", "Selesaikan bounty mingguan.", "Buka Clan Chest tiap Sabtu, setelah bermain wave bersama clan."], en: ["Buy the Stat Tokens and Removal Tokens in the Raid Shop.", "Finish the weekly bounties.", "Open the Clan Chest every Saturday, after playing waves with your clan."] } },
        { nama: t("Clan", "Clans"), id: "Satu clan menampung 10 pemain dan memberi bonus yang naik dengan levelnya. Raid dan Endless sama-sama memberi clan XP. Leaderboard mingguan memberi hadiah untuk Top 250.", en: "A clan holds up to 10 players and gives boosts that grow with its level. Raids and Endless both give clan XP. The weekly leaderboard rewards the Top 250." },
      ],
    },
    {
      judul: t("Christmas Pass gratis, sampai 6 Januari", "The free Christmas Pass, until 6 January"),
      selesai: "2027-01-06T13:00:00Z",
      ket: t("Event Natalnya berjalan sejak 1 Desember 2026. Halaman event Roblox-nya menulis akhir 6 Januari, 13.00 UTC.", "The Christmas event has been running since 1 December 2026. Its Roblox event page lists the end as 6 January, 13:00 UTC."),
      baris: [
        { nama: t("Cara memulainya", "How to start"), id: "Datangi Santa di sebelah pohon Natal di lobby. Pass-nya gratis. Kamu naik level dengan mengumpulkan kado dari musuh yang kamu bunuh, di mode apa pun.", en: "Go to Santa next to the Christmas tree in the lobby. The pass is free. You level it up by collecting gifts from the enemies you kill, in any mode.",
          foto: [g("christmas-pass", "Christmas Pass: 50 tier berisi potion, token, dan skin.", "The Christmas Pass: 50 tiers with potions, tokens and skins.")] },
        { nama: t("Isinya", "What is inside"), id: "Tier 22 memberi 7 Stat Token, dan tier 49 memberi 3 Removal Token. Tier 50 berisi skin Frostbite untuk semua 10 senjata. Sesudah itu ada bonus chest, dan yang pertama butuh 100 kado.", en: "Tier 22 gives 7 Stat Tokens, and tier 49 gives 3 Removal Tokens. Tier 50 holds the Frostbite skins for all 10 guns. After that come bonus chests, and the first needs 100 gifts." },
        { nama: t("Cara tercepat", "The fastest way"), id: "Pendapat pemain berbeda. Jawaban terbaru, 24 dan 27 Desember, menyebut raid. Yang lain memilih World 1, di Endless atau Nightmare, karena musuhnya mati seketika. Satu run Endless World 1 sampai wave 177 memberi 72 kado.", en: "Players disagree. The newest answers, on 24 and 27 December, say raids. Others pick World 1, in Endless or Nightmare, because its enemies die at once. One World 1 Endless run to wave 177 gave 72 gifts." },
      ],
    },
  ],
  lain: [
    {
      id: ["Tiga kode lain dari pemain", "Pemain juga menyebut FRIENDS, 1KLIKES, dan NIGHTMARE masih bisa ditukar pada 26 Desember. Developer tidak pernah mengumumkannya di Discord, jadi kami tidak menghitungnya sebagai kode aktif. Mencobanya tidak ada ruginya."],
      en: ["Three more codes from players", "Players also said FRIENDS, 1KLIKES and NIGHTMARE still worked on 26 December. The developer never announced them on Discord, so we do not count them as active codes. Trying them costs nothing."],
    },
    {
      id: ["Simpan token dari kode", "THORNBLOOM, OMEGA, dan DUNGEONS masing-masing memberi 5 Stat Token, 3 Removal Token, dan 500 Gold. Pemain berpengalaman menyimpannya sampai punya attachment Sacred atau lebih tinggi."],
      en: ["Save the tokens you get from codes", "THORNBLOOM, OMEGA and DUNGEONS each give 5 Stat Tokens, 3 Removal Tokens and 500 Gold. Experienced players keep them until they have Sacred or better attachments."],
    },
    {
      id: ["Kode baru datang bersama update besar", "Tiap update besar sejak Raid membawa satu kode baru. Update terakhir pada 26 Desember datang sehari sesudah HOLIDAYS."],
      en: ["New codes come with the big updates", "Every big update since Raids brought one new code. The latest update, on 26 December, came a day after HOLIDAYS."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/SBPAcx5XDs",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Zombie Castle Defense"],
    en: ["Summarised from the announcements on the", "official Zombie Castle Defense Discord"],
  },
  update: [
    { waktu: "2026-12-26T15:01:00Z", besar: true, kode: [],
      id: ["Genie, Clan Chest, dan Dungeon yang lebih mudah", "Genie menjamin rarity, senjata, atau relic yang kamu minta. Terbuka di castle level 13."],
      en: ["The Genie, Clan Chest and easier Dungeons", "The Genie guarantees the rarity, gun or relic you wish for. It unlocks at castle level 13."],
      rincian: {
        id: ["Genie: minta satu rarity attachment, satu rarity rune, satu senjata, dan satu relic sekaligus", "Lucky Clover: relic baru yang menambah Global Luck", "Clan Chest: bermain wave dengan clan, lalu buka tiap Sabtu", "Dungeon: sedikit lebih mudah", "Relic: peluang rarity tinggi lebih besar", "Divine dan Chaos: peluang drop dinaikkan", "World 10 serta Raid Boss 9 dan 10: lebih mudah"],
        en: ["The Genie: wish for one attachment rarity, one rune rarity, one gun and one relic at the same time", "Lucky Clover: a new relic that boosts your Global Luck", "Clan Chest: play waves with your clan, then open it every Saturday", "Dungeons: a bit easier", "Relics: better chances for the high rarities", "Divine and Chaos: better drop chances", "World 10 and Raid Bosses 9 and 10: easier"],
      } },
    { waktu: "2026-12-25T11:51:00Z", kode: ["HOLIDAYS"],
      id: ["Kode Natal dan 2x luck selama 50 jam", "Developer juga mengumumkan perubahan dari saran pemain, yang datang sehari kemudian."],
      en: ["A Christmas code and 50 hours of 2x luck", "The developer also announced changes based on player suggestions, which arrived a day later."] },
    { waktu: "2026-12-23T19:00:00Z", besar: true, kode: ["DUNGEONS"],
      gambar: { src: `${G}/dungeon-update.webp`, lebar: 768, tinggi: 432, id: "Gambar resmi yang membocorkan gerbang Dungeon", en: "Official teaser artwork for the Dungeon gate" },
      id: ["Dungeon dan World 10", "Dungeon tanpa akhir untuk relic dan Stat Token, serta world tertinggi saat ini."],
      en: ["Dungeons and World 10", "Endless Dungeons for relics and Stat Tokens, plus the highest world so far."],
      rincian: {
        id: ["Dungeon: terbuka di castle level 10, sendiri atau berempat (sampai 4 pemain)", "World 10, The Gold Mine: 11 musuh baru dan 2 boss baru", "Syarat World 10: selesaikan World 9 Level 10 dan capai 250.000 Power", "Rarity baru: Divine dan Chaos", "Raid boss baru: The Goldstinger", "Kado Natal: 3 kado gratis, masing-masing 24 jam", "2x luck: 12 jam untuk semua server"],
        en: ["Dungeons: unlock at castle level 10, solo or in a team (up to 4 players)", "World 10, The Gold Mine: 11 new enemies and 2 new bosses", "World 10 needs World 9 Level 10 cleared and 250,000 Power", "New rarities: Divine and Chaos", "New raid boss: The Goldstinger", "Christmas gifts: 3 free gifts, 24 hours each", "2x luck: 12 hours on every server"],
      } },
    { waktu: "2026-12-18T19:00:00Z", kode: ["OMEGA"],
      id: ["Rarity Omega", "Senjata, attachment, dan rune paling langka saat itu."],
      en: ["The Omega rarity", "The rarest guns, attachments and runes at the time."],
      rincian: {
        id: ["Core: merge banyak core sekaligus", "Clan: leader bisa mengganti nama dan tag tiap 24 jam", "Dungeon: gerbangnya muncul di lobby", "Loading lebih cepat dan perbaikan bug"],
        en: ["Cores: merge lots of them at once", "Clans: leaders can change the name and tag every 24 hours", "Dungeons: the gate appeared in the lobby", "Faster loading and bug fixes"],
      } },
    { waktu: "2026-12-12T19:01:00Z", besar: true, kode: ["THORNBLOOM"],
      id: ["World 9: Thornbloom Wilds", "Dua rarity baru, raid boss baru, dan Daily Raid untuk farming Stat Token."],
      en: ["World 9: Thornbloom Wilds", "Two new rarities, a new raid boss and the Daily Raid for farming Stat Tokens."],
      rincian: {
        id: ["Syarat: selesaikan World 8 Level 10 dan capai 100.000 Power", "11 musuh baru dan 2 boss: The Blightbloom dan The Ape King", "Rarity baru: Primordial dan Sacred", "Raid boss baru: The Crimson Bloom, dengan core tier 9", "Daily Raid: Stat Token tiap hari", "2x luck: 50 jam di akhir pekan itu, sejak 11 Desember"],
        en: ["Requirement: clear World 8 Level 10 and reach 100,000 Power", "11 new enemies and 2 bosses: The Blightbloom and The Ape King", "New rarities: Primordial and Sacred", "New raid boss: The Crimson Bloom, with tier 9 cores", "Daily Raid: Stat Tokens every day", "2x luck: 50 hours that weekend, from 11 December"],
      } },
    { waktu: "2026-12-06T18:53:00Z", kode: [],
      id: ["Damage Numbers dirombak", "Lebih rapi dan jauh lebih ringan. Ada juga 2x luck satu jam dan 3 Stat Token gratis untuk semua pemain."],
      en: ["Damage Numbers reworked", "Cleaner and much lighter on performance. There was also one hour of 2x luck, and 3 free Stat Tokens for everyone."] },
    { waktu: "2026-12-05T23:20:00Z", kode: ["THANKYOU"],
      id: ["Perbaikan raid, plus kode kompensasi", "Double Shot, Piercing, dan Bounce sebelumnya tidak mengenai raid boss."],
      en: ["Raid fixes and an apology code", "Double Shot, Piercing and Bounce did not hit raid bosses before."],
      rincian: {
        id: ["Double Shot di raid: peluru tambahannya kini memberi damage penuh", "Raid boss: health dinaikkan untuk mengimbanginya", "Core tier 8: kini lebih kuat daripada tier 7", "Performa: lag berkurang, dan ronde lebih cepat dimulai", "Shop: bug yang mengubah sebagian harga diperbaiki", "2x luck: diperpanjang 2 jam", "THANKYOU: 3 Stat Token sebagai kompensasi"],
        en: ["Double Shot in raids: your extra bullets now deal full damage", "Raid bosses: more health to match", "Tier 8 cores: now stronger than tier 7", "Performance: less lag, and rounds start faster", "Shop: a bug that changed some prices is fixed", "2x luck: 2 hours longer", "THANKYOU: 3 Stat Tokens as compensation"],
      } },
    { waktu: "2026-12-05T19:00:00Z", besar: true, kode: ["FROSTFANG"],
      gambar: { src: `${G}/world-8-update.webp`, lebar: 768, tinggi: 432, id: "Gambar resmi World 8", en: "Official World 8 artwork" },
      id: ["World 8: Frostfang Hollow", "Sebelas musuh baru, dua boss, dan rarity Ethereal."],
      en: ["World 8: Frostfang Hollow", "Eleven new enemies, two bosses and the Ethereal rarity."],
      rincian: {
        id: ["Syarat: selesaikan World 7 Level 10 dan capai 50.000 Power", "Boss: The Frost Warden dan The Frostfang", "Raid boss baru: The Frostfang, dengan core tier 8", "Power Rank baru: Aurora, Eclipse, Dominion, dan Omega", "2x luck: 4 jam sejak update", "Castle level 11: health, health gerbang, inventory, dan Global Luck bertambah", "Pumpgun: damage naik banyak. Pistol, P90, dan LMG: naik sedikit", "World 7: health musuh diturunkan", "Back to Lobby: hadiahmu tidak hilang"],
        en: ["Requirement: clear World 7 Level 10 and reach 50,000 Power", "Bosses: The Frost Warden and The Frostfang", "New raid boss: The Frostfang, with tier 8 cores", "New Power Ranks: Aurora, Eclipse, Dominion and Omega", "2x luck: 4 hours from the update", "Castle level 11: more health, gate health, inventory space and Global Luck", "Pumpgun: a big damage buff. Pistol, P90 and LMG: slight buffs", "World 7: less enemy health", "Back to Lobby: you keep your rewards"],
      } },
    { waktu: "2026-12-01T11:00:00Z", kode: ["CHRISTMAS2026"],
      gambar: { src: `${G}/christmas.webp`, lebar: 768, tinggi: 432, id: "Gambar resmi event Natal: Santa di depan pohon Natal", en: "Official Christmas event artwork: Santa in front of the Christmas tree" },
      id: ["Christmas at the Castle", "Christmas Pass gratis di Santa. Kodenya diumumkan 30 November, bersama pilihan Friends Only untuk party, dan baru bisa ditukar saat event ini mulai."],
      en: ["Christmas at the Castle", "A free Christmas Pass at Santa. The code was announced on 30 November, together with a Friends Only option for parties, and only worked once the event began."] },
    { waktu: "2026-11-29T22:47:00Z", kode: [],
      id: ["Lucky Wheel, Test Range, dan co-op 6 pemain", "Update kecil dengan banyak fitur."],
      en: ["Lucky Wheel, Test Range and 6-player co-op", "A small update with many features."],
      rincian: {
        id: ["Lucky Wheel: putar sekali sehari untuk attachment, Stat Token, atau gold", "Test Range: tembak boneka dan lihat DPS-mu", "Co-op: sampai 6 pemain di Levels, Nightmare, dan Raid", "Index: core kini punya halamannya sendiri", "Leaderboard baru: Playtime dan Raid Top Runs", "Deathless King: diseimbangkan di Normal, Hard, dan Nightmare"],
        en: ["Lucky Wheel: one spin a day for attachments, Stat Tokens or gold", "Test Range: shoot dummies and see your DPS", "Co-op: up to 6 players in Levels, Nightmare and Raids", "Index: cores now have their own page", "New leaderboards: Playtime and Raid Top Runs", "Deathless King: rebalanced on Normal, Hard and Nightmare"],
      } },
    { waktu: "2026-11-27T15:01:00Z", besar: true, kode: ["RAID"],
      id: ["Raid Update", "Tujuh raid boss, terbuka di castle level 7."],
      en: ["The Raid Update", "Seven raid bosses, unlocked at castle level 7."],
      rincian: {
        id: ["Raid Core: pasang di attachment-mu", "Raid Shop: penawarannya berganti tiap minggu", "Perbaikan bug dan kenyamanan"],
        en: ["Raid Cores: put them on your attachments", "Raid Shop: its offers change every week", "Quality of life changes and bug fixes"],
      } },
    { waktu: "2026-11-24T20:28:00Z", kode: [],
      id: ["Auto Sell dan Wave Skip", "Attachment yang tidak kamu mau kini terjual otomatis."],
      en: ["Auto Sell and Wave Skip", "Attachments you do not want are now sold automatically."],
      rincian: {
        id: ["Wave Skip: tombol pintas di PC dan konsol", "Damage Numbers: bisa dimatikan di Settings", "Back to Lobby: kembali langsung dari pertandingan"],
        en: ["Wave Skip: a shortcut on PC and console", "Damage Numbers: can be turned off in Settings", "Back to Lobby: return straight from a match"],
      } },
    { waktu: "2026-11-23T21:24:00Z", kode: [],
      id: ["Clan dan Auto Roll", "Endless juga memberi attachment yang lebih bagus makin jauh kamu bertahan."],
      en: ["Clans and Auto Roll", "Endless also gives better attachments the further you get."],
      rincian: {
        id: ["Clan: sampai 10 pemain, dengan level dan bonus bersama", "Auto Roll: di Attachment Station", "Leaderboard: hadiah mingguan untuk Top 250", "Shop: kamu bisa mengirim hadiah ke pemain lain"],
        en: ["Clans: up to 10 players, with shared levels and boosts", "Auto Roll: at the Attachment Station", "Leaderboards: weekly rewards for the Top 250", "Shop: you can send gifts to other players"],
      } },
    { waktu: "2026-11-20T14:43:00Z", kode: ["RELEASE"],
      id: ["Rilis untuk semua umur", "Kode pertamanya sudah tidak berlaku lagi."],
      en: ["Released for all ages", "Its first code no longer works."] },
  ],
};
