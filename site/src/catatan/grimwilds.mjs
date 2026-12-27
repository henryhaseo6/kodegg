// Catatan KodeGG untuk Grimwilds (Roblox). Bahan: channel #announcement, #updates, #information, dan 22 utas
// #builds di Discord resminya (disalin pemilik situs 19 Des 2026). Build ditulis pemain, bukan developer:
// disebut nama penulisnya, dan angkanya dihitung dari ke-22 utas itu. Sebagian ditulis sebelum patch 16 Des
// 2026. Nama class, skill, boon, dan item verbatim. Tak ada yang diuji di dalam game.
// 22 Des 2026: angka Christmas Update dari empat pesan #updates; semua build di atas lebih tua dari update itu.
// 26 Des 2026: satu bagian build per class dari arsip #builds, ditambah "Sejak Christmas Update" dari #updates.
// 26 Des 2026 (sore): delapan build, tips boss, belanja Rune, dan cara membuka subclass ditulis ulang dari 29.924
// pesan di 12 utas #builds (19-26 Des) beserta gambarnya; ada di grimwilds-*.mjs. Rogue, Paladin, Ranger, dan
// Priest menyusul dari ekspor kedua (39.471 pesan di 22 utas, 25 Nov-26 Des), yang juga membetulkan urutan stat
// Stormslinger dan masa berlaku oath di Shrine of Oaths.
// 27 Des 2026: ekspor #builds 26 dan 27 Desember (9.589 pesan, 408 gambar): isi vow, seal, Undercoil, Rootwarren,
// party, dan tambahan di semua halaman class.
// 26 Des 2026 (siang UTC): Warrior jadi class ke-13, dan semua class lain diperbarui dari ekspor ketiga (41.312 pesan
// di 41 utas, sampai 26 Des), termasuk panduan solo Dread 84 milik SecLiQ. Satu modul per class.
// 26 Des 2026 (sore UTC): tiap class dapat halaman sendiri (grimwilds-kelas.mjs). Halaman Panduan tinggal kartu
// ke-13 class dan bagian yang berlaku untuk semuanya.
import { g } from "./grimwilds-gambar.mjs";
import { kelas } from "./grimwilds-kelas.mjs";
import { wyrmkin } from "./grimwilds-ras.mjs";
import { party, seal, vow } from "./grimwilds-vow.mjs";
import { belanja, boss, subclass } from "./grimwilds-wizard.mjs";

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Build, Stat & Gear per Class", en: "Class Builds, Stats & Gear" },
    update: {
      id: "Update Grimwilds sejak masa tes sampai sekarang: class baru, boss yang dirombak, perubahan angka, dan kodenya. Diringkas dari pengumuman resminya.",
      en: "Grimwilds updates from the test phase until now: the new class, reworked bosses, balance changes and codes. Summarised from the official announcements.",
    },
    panduan: {
      id: "Build lengkap 13 class dengan gambar skill tree, boon, gear, dan urutan skill, plus tips boss dan cara buka subclass.",
      en: "Full builds for 13 classes with skill tree screenshots, boons, gear and skill orders, plus boss tips and subclass unlocks.",
    },
  },
  diperbarui: "2026-12-27T19:24:00Z",
  kreditGambar: {
    id: "Screenshot di halaman ini diambil pemain dan dibagikan di Discord resmi Grimwilds. Gambar gamenya milik Goated Industries. Ketuk gambar untuk ukuran penuh.",
    en: "The screenshots on this page were taken by players and shared on the official Grimwilds Discord. The game art belongs to Goated Industries. Tap a picture to see it at full size.",
  },
  ringkas: {
    id: "Grimwilds adalah roguelike turn-based di Roblox dari Goated Industries, bisa dimainkan sampai empat orang. Gamenya rilis 12 Desember 2026, dan developer sudah membagikan lima belas kode sampai 28 Desember. Yang berbatas waktu bertahan 2 jam sampai 7 hari, jadi tukar kode baru secepatnya.",
    en: "Grimwilds is a turn-based roguelike on Roblox by Goated Industries for up to four players. It launched on 12 December 2026, and the developer had shared fifteen codes by 27 December. The time-limited ones last between 2 hours and 7 days, so redeem new codes quickly.",
  },
  mendatang: [
    {
      sampai: "2027-01-04T23:00:00Z",
      id: ["Event Natal, sampai 5 Januari", "Berjalan sejak 22 Desember. Menurut jadwal resminya di Roblox, event ini berakhir 5 Januari pukul 06.00 WIB. Mulai dengan bicara ke Lucien di lobby."],
      en: ["Christmas event, until 4 January", "Running since 21 December. The official Roblox schedule has it ending on 4 January at 23:00 UTC. Start by talking to Lucien in the lobby."],
    },
    {
      sampai: "2027-01-11T23:59:00Z",
      id: ["Jadescale dan Yulestag, sampai 11 Januari", "Dua varian ras langka ini cuma tersedia sampai tanggal itu: Jadescale untuk Wyrmkin dan Yulestag untuk Cerythian. Developer tidak menyebut jamnya."],
      en: ["Jadescale and Yulestag, until 11 January", "These two rare race variants are only available until that date: Jadescale for Wyrmkin and Yulestag for Cerythian. The developer did not give a time."],
    },
    {
      sampai: "2027-01-03T18:46:00Z",
      id: ["Kode berikutnya di 65 ribu like", "Developer menjanjikannya waktu membagikan 50KLIKES. Pada 28 Desember jumlahnya sudah lewat 50 ribu."],
      en: ["Next code at 65K likes", "The developer promised it when sharing 50KLIKES. On 27 December the game had passed 50K likes."],
    },
  ],
  ejaan: [
    { kode: "20kccubonus", id: "semuanya huruf kecil: angka 20, kccu, lalu bonus", en: "all lowercase: the number 20, kccu, then bonus" },
    { kode: "Christmas", id: "C besar, sisanya huruf kecil", en: "capital C, the rest lowercase" },
    { kode: "GRIMSMAS", id: "GRIM lalu SMAS, bukan XMAS", en: "GRIM, then SMAS, not XMAS" },
    { kode: "50KLIKES", id: "angka 50, huruf K, lalu LIKES", en: "the number 50, the letter K, then LIKES" },
    { kode: "35KLIKES", id: "angka 35, huruf K, lalu LIKES", en: "the number 35, the letter K, then LIKES" },
    { kode: "25KLIKES", id: "angka 25, huruf K, lalu LIKES", en: "the number 25, the letter K, then LIKES" },
    { kode: "20KLIKES", id: "angka 20, huruf K, lalu LIKES", en: "the number 20, the letter K, then LIKES" },
    { kode: "16KLIKES", id: "angka 16, huruf K, lalu LIKES", en: "the number 16, the letter K, then LIKES" },
    { kode: "1MVISITS", id: "diawali angka 1, bukan huruf I. Versi lamanya, 1MLIKES, salah ketik dan sudah diganti", en: "starts with the number 1, not the letter I. The earlier 1MLIKES was a typo and has been replaced" },
  ],
  ditolak: {
    id: "Cek level karaktermu. Sejak 13 Desember developer memberi syarat level dasar untuk kode baru, tapi angkanya tidak disebut. RELEASE tidak punya syarat level.",
    en: "Check your character's level. Since 13 December the developer sets a base level for new codes, without saying which one. RELEASE has no level requirement.",
  },
  kelas: {
    judul: { id: "Build lengkap per class", en: "Full build for each class" },
    ket: {
      id: "Pilih class-mu. Tiap halaman berisi skill tree, stat, ras, boon, gear, heirloom, dan urutan skill, lengkap dengan gambar.",
      en: "Pick your class. Each page has the skill tree, stats, race, boons, gear, heirloom and skill order, with pictures.",
    },
  },
  angka: [
    {
      judul: { id: "Stat yang disarankan per class", en: "Recommended stats for each class" },
      ket: {
        id: "Versi singkatnya, dari build pemain di channel builds Discord resminya. Build lengkap dan nama penulisnya ada di halaman tiap class. Rasio 2:1 berarti dua poin ke stat pertama untuk setiap satu poin ke stat kedua. Sejak 16 Desember, Con di atas 20 menambah HP lebih sedikit, sedangkan sebagian build ini lebih tua dari itu.",
        en: "The short version, from player builds in the official Discord's builds channel. The full build and its author are on the page for each class. A 2:1 ratio means two points in the first stat for every point in the second. Since 16 December, Con above 20 adds less health, and some of these builds are older than that.",
      },
      baris: [
        { nama: "Warrior", kelas: "warrior", id: "9-12 Con dulu, lalu 2:1 Str dan Con. Mulai Dread 60, 1:1.", en: "9 to 12 Con first, then 2:1 Str and Con. From Dread 60, 1:1." },
        { nama: "Rogue", kelas: "rogue", id: "10 Dex, lalu 2:1 Str dan Con sampai 120-130 HP, sisanya Str.", en: "10 Dex, then 2:1 Str and Con until 120 to 130 HP, the rest into Str." },
        { nama: "Mistwalker", kelas: "mistwalker", id: "Solo 20 Con, lalu 2:1 Con dan Str. Untuk damage atau party 6-10 Dex, lalu 2:1 Str dan Con.", en: "Solo 20 Con, then 2:1 Con and Str. For damage or a party 6 to 10 Dex, then 2:1 Str and Con." },
        { nama: "Berserker", kelas: "berserker", id: "Solo 2:1 Str dan Con di hutan, lalu semuanya Con di Hollow. Party dengan Priest atau Paladin, 10:1 Str dan Con.", en: "Solo 2:1 Str and Con in the forest, then everything into Con in the Hollow. In a party with a Priest or Paladin, 10:1 Str and Con." },
        { nama: "Paladin", kelas: "paladin", id: "Tank 10 Faith dengan Priest atau 15 tanpa Priest, sisanya Con. DPS solo di Dread tinggi: 35 Con, lalu Faith.", en: "Tank 10 Faith with a Priest or 15 without one, the rest into Con. Solo DPS at high Dread: 35 Con, then Faith." },
        { nama: "Ranger", kelas: "ranger", id: "Party 2:1 Str dan Con, solo 2:1 Con dan Str. Jangan isi Dex.", en: "In a party 2:1 Str and Con, solo 2:1 Con and Str. No Dex." },
        { nama: "Stormslinger", kelas: "stormslinger", id: "Fisik: 10 Dex, lalu 2:1 Con dan Str sampai 18-20 Con, sisanya Str. Hybrid: 10 Dex, lalu 3 Str, 1 Con, 2 Int, berulang.", en: "Physical: 10 Dex, then 2:1 Con and Str until 18 to 20 Con, the rest into Str. Hybrid: 10 Dex, then 3 Str, 1 Con, 2 Int, repeated." },
        { nama: "Wizard", kelas: "wizard", id: "Int sampai 100 mana, 15 Con, 10 Dex, lalu 2:1 Int dan Con.", en: "Int until 100 mana, 15 Con, 10 Dex, then 2:1 Int and Con." },
        { nama: "Soulwarden", kelas: "soulwarden", id: "2:1 Con dan Int sampai sekitar 30 Con, sisanya Int.", en: "2:1 Con and Int until about 30 Con, the rest into Int." },
        { nama: "Priest", kelas: "priest", id: "Healer 20 Faith, lalu 20 Con, sisanya Faith. DPS 9 atau 19 Con, lalu hanya Faith.", en: "Healer 20 Faith, then 20 Con, the rest into Faith. DPS 9 or 19 Con, then only Faith." },
        { nama: "Bard", kelas: "bard", id: "Con dan Int seimbang, 1:1. Kejar 20 Int dulu.", en: "Con and Int evenly, 1:1. Reach 20 Int first." },
        { nama: "Brawler", kelas: "brawler", id: "2:1 Str dan Con sampai sekitar 12 Con, sisanya Str. Solo 2:1 Con dan Str.", en: "2:1 Str and Con until about 12 Con, the rest into Str. Solo 2:1 Con and Str." },
        { nama: "Devourer", kelas: "devourer", id: "Di hutan 2:1 Str dan Con, di Hollow 2:1 Con dan Str. Tanpa Faith.", en: "In the forest 2:1 Str and Con, in the Hollow 2:1 Con and Str. No Faith." },
      ],
    },
    ...kelas,
    {
      judul: { id: "Ras yang paling sering disarankan", en: "Most recommended races" },
      ket: { id: "Dihitung dari 22 build yang ditulis sebelum Christmas Update, ditambah saran dari utas yang lebih baru. Beberapa penulis bilang ras tidak terlalu berpengaruh sampai Dread tinggi.", en: "Counted across 22 builds written before the Christmas Update, plus advice from newer threads. Several authors say race matters little until high Dread." },
      baris: [
        { nama: "Kitsune", id: "11 build. Punya skill penyembuh dan pengurang damage, jadi cocok untuk hampir semua class. Tidak cocok untuk Soulwarden. Sejak Christmas Update, Moon Veil menyembuhkan 5% max HP dan tidak bisa diperkuat lagi.", en: "11 builds. It brings a heal and damage reduction, so it suits almost every class. It does not work with Soulwarden. Since the Christmas Update, Moon Veil heals 5% of max health and nothing can boost it anymore." },
        { nama: "Hellsworn", id: "8 build, terutama untuk class penyerang: Berserker, Ranger, Rogue, Stormslinger, dan Warrior.", en: "8 builds, mostly for attackers: Berserker, Ranger, Rogue, Stormslinger and Warrior." },
        { nama: "Runemend", id: "5 build. Varian Runeborn yang menyembuhkan party 3% max HP dan membuat buff-mu 10% lebih kuat. Dipilih Priest, Paladin, dan Bard.", en: "5 builds. A Runeborn variant that heals the party for 3% of max health and makes your buffs 10% stronger. Picked by Priest, Paladin and Bard." },
        { nama: "Corvin", id: "5 build, untuk Rogue, Ranger, Mistwalker, dan Stormslinger. Varian Goose paling sering disebut.", en: "5 builds, for Rogue, Ranger, Mistwalker and Stormslinger. The Goose variant is named most." },
        { nama: "Cerythian", id: "4 build. Gem-nya mengurangi damage yang diterima, cocok untuk support dan tank.", en: "4 builds. Its gems reduce the damage you take, which suits supports and tanks." },
        { nama: "Stoneborn, Runeward", id: "Dua pilihan untuk bertahan. Stoneborn menerima 10% damage lebih sedikit, bagus untuk Warrior sampai sekitar level 30. Runeward, varian Runeborn, memberi ward gratis untuk tank di Dread tinggi.", en: "Two defensive picks. Stoneborn takes 10% less damage and suits a Warrior until about level 30. Runeward, a Runeborn variant, gives a free ward to tanks at high Dread." },
        ...wyrmkin,
      ],
    },
    {
      judul: { id: "Gear yang paling sering disarankan", en: "Most recommended gear" },
      ket: { id: "Angkanya jumlah build yang menyebut item itu, dari 22 build yang ditulis sebelum Christmas Update.", en: "The number is how many of the 22 builds name the item. All were written before the Christmas Update." },
      baris: [
        { nama: { id: "Sepatu", en: "Boots" }, id: "Sepatu Delver, 14 build dari hampir semua class.", en: "Delver boots, 14 builds across almost every class." },
        { nama: { id: "Anting", en: "Earrings" }, id: "Nightshade 13 build dan Alphafang 10 build untuk penyerang. Veinglass 8 build untuk tank dan support. Iron Studs dipakai di awal.", en: "Nightshade in 13 builds and Alphafang in 10 for attackers. Veinglass in 8 for tanks and supports. Iron Studs are the early pick." },
        { nama: { id: "Cincin", en: "Rings" }, id: "Emerald Ring 13 build, biasanya dua sekaligus. Twinroot Ring 5 build untuk tank dan support, tapi sejak Christmas Update cincin ini memberi ward dan tidak lagi membagi penyembuhan.", en: "Emerald Ring in 13 builds, usually two of them. Twinroot Ring in 5 for tanks and supports, but since the Christmas Update it gives a ward and no longer shares healing." },
        { nama: { id: "Kalung", en: "Necklace" }, id: "Hollowheart Charm 11 build untuk lifesteal. Deepvein Pendant 7 build untuk HP.", en: "Hollowheart Charm in 11 builds for lifesteal. Deepvein Pendant in 7 for HP." },
        { nama: { id: "Sabuk", en: "Belt" }, id: "Orehide Girdle 11 build dan Plunderer's Purse 9 build. Tank memakai Wardstone Talisman.", en: "Orehide Girdle in 11 builds and Plunderer's Purse in 9. Tanks use the Wardstone Talisman." },
        { nama: { id: "Punggung", en: "Back" }, id: "Packleader's Cloak 10 build, terutama kalau sudah punya Alphafang karena memberi bonus set.", en: "Packleader's Cloak in 10 builds, especially with Alphafang, since the two give a set bonus." },
        { nama: "Dread Relic", id: "Vow Ring 9 build. Kalau tidak dapat, Crown of Thorns 5 build. Dua-duanya dilemahkan di Christmas Update.", en: "Vow Ring in 9 builds. Failing that, Crown of Thorns in 5. Both were weakened in the Christmas Update." },
      ],
    },
    {
      judul: { id: "Boon yang layak diambil", en: "Boons worth taking" },
      ket: { id: "Boon yang muncul di paling banyak build sebelum Christmas Update. Boon khusus class ada di halaman class masing-masing.", en: "The boons that appear in the most builds from before the Christmas Update. Class-specific boons are on the page for each class." },
      baris: [
        { nama: "Thickened Skin", id: "Common, 9 build. Menambah HP, dan disarankan untuk semua peran.", en: "Common, 9 builds. Adds HP and is recommended for every role." },
        { nama: "Encore", id: "Legendary, 8 build. Masuk daftar teratas Wizard, Priest, Paladin, dan Stormslinger.", en: "Legendary, 8 builds. A top pick for Wizard, Priest, Paladin and Stormslinger." },
        { nama: "Wicked Edge", id: "Common, 6 build. Menambah crit damage.", en: "Common, 6 builds. Adds crit damage." },
        { nama: "Opportunist, Riptide, Blightcaller", id: "Rare, masing-masing 5 build. Menurut zutokaka tambahan damage-nya 15%, 15%, dan 10%.", en: "Rare, 5 builds each. According to zutokaka they add 15%, 15% and 10% damage." },
        { nama: "Font of Life", id: "Legendary, 5 build, semuanya Priest atau Paladin. Sejak Christmas Update, 30% overhealing dialirkan ke teman yang paling terluka. Sebelumnya boon ini menambah penyembuhan dan ward 25%.", en: "Legendary, 5 builds, all Priest or Paladin. Since the Christmas Update, 30% of overhealing goes to your most wounded ally. Before that, it added 25% to healing and wards." },
        { nama: "Oath of Blood", id: "Oath Shrine, 5 build. Dulu menukar HP dengan mana. Sejak Christmas Update, tiap kill mengembalikan 15% max mana, tapi Focus memberi 25% lebih sedikit.", en: "Oath Shrine, 5 builds. It used to pay health for mana. Since the Christmas Update, kills restore 15% of your max mana, but Focus gives 25% less." },
        { nama: { id: "Boon khusus Hollow", en: "Boons only in the Hollow" }, id: "Outmatched memberi +2%, +4%, atau +6% damage untuk tiap level target di atas level run-mu, sampai 3 level. Prospector's Pick memberi +10%, +20%, atau +30% damage ke musuh yang Warded, Shelled, atau sedang Guard. Dua-duanya Common dan cuma muncul di Hollow.", en: "Outmatched gives +2%, +4% or +6% damage for each level the target is above your run level, up to 3 levels. Prospector's Pick gives +10%, +20% or +30% damage to enemies that are Warded, Shelled or Guarding. Both are Common and only show up in the Hollow.", foto: [g("boon-outmatched", "Outmatched di Reliquary", "Outmatched in the Reliquary"), g("boon-prospectors-pick", "Prospector's Pick di Reliquary", "Prospector's Pick in the Reliquary")] },
      ],
    },
    belanja,
    vow,
    boss,
    party,
    subclass,
    {
      judul: { id: "Perubahan angka di Christmas Update", en: "Balance changes in the Christmas Update" },
      ket: { id: "Dari catatan update resminya, untuk yang kena ke semua class. Perubahan khusus satu class ada di halaman class-nya. Angka sebelum panah berlaku sebelum update.", en: "From the official update notes, for changes that affect every class. Changes to a single class are on the page for that class. The number before the arrow is the old value." },
      baris: [
        { nama: "Revenant", id: "Bangkit sekali per zone. Sebelumnya sekali per run.", en: "Revives once per zone. It was once per run before." },
        { nama: { id: "Boon lain", en: "Other boons" }, id: "Hunter's Call 4% → 2% per Mark. Lifewell 30% → 20%. Tender Mercies 6% → 5% per kartu. Dawn Prayer tidak lagi menyembuhkan: holy hit pertamamu di tiap pertarungan memberi 25/40/55% damage lebih.", en: "Hunter's Call 4% → 2% per Mark. Lifewell 30% → 20%. Tender Mercies 6% → 5% per card. Dawn Prayer no longer heals: your first holy hit each fight deals 25/40/55% more damage." },
        { nama: "Camp Oath", id: "Giant-Slayer +20% → +12%. Rampart: ward 12% → 6% max HP, block +15% → +8%. Reaper tidak lagi memberi +15% damage saat membunuh. Sun: ward 50% → 20% dari penyembuhan. Gallows mengeksekusi di bawah 20% HP, dulu 30%, dan sesudahnya damage-mu turun 25% selama 2 turn.", en: "Giant-Slayer +20% → +12%. Rampart: ward 12% → 6% of max health, block +15% → +8%. Reaper no longer gives +15% damage on a kill. Sun: ward 50% → 20% of healing. Gallows kills below 20% health, down from 30%, and you deal 25% less damage for 2 turns after." },
        { nama: { id: "Cincin dan relic", en: "Rings and relics" }, id: "Vow Ring per Dread: damage 1% → 0,5%, max HP 0,5% → 0,25%, block 0,5% → 0,25%. Crown of Thorns: 1 → 3 elite kill per stack. Twinroot Ring: sekali per pertarungan, kamu atau teman yang turun di bawah 35% HP mendapat ward 12% max HP.", en: "Vow Ring per Dread: damage 1% → 0.5%, max health 0.5% → 0.25%, block 0.5% → 0.25%. Crown of Thorns: 1 → 3 elite kills per stack. Twinroot Ring: once per fight, you or an ally dropping below 35% health gets a ward worth 12% of max health." },
        { nama: { id: "Bonus set dan Encore", en: "Set bonuses and Encore" }, id: "Bonus set tidak lagi menghitung dua item yang sama, jadi sepasang anting yang sama dihitung satu. Encore tidak lagi terpakai oleh skill yang memang gratis.", en: "Set bonuses no longer count two copies of the same piece, so a matching pair of earrings counts once. Encore is no longer used up on a skill that was already free." },
        { nama: { id: "Skill tree dan crit", en: "Skill tree and crit" }, id: "Crit chance dari oath, Held Breath, Itchy Finger, dan Fence's Ledger sekarang ikut dihitung ke batas crit. Node Peak tidak lagi memotong cooldown terpanjangmu 1 turn, tapi membuat langkah berikutnya 20% lebih kuat.", en: "Crit chance from oaths, Held Breath, Itchy Finger and Fence's Ledger now counts toward the crit soft cap. The Peak node no longer cuts your longest cooldown by 1 turn, and makes your next move 20% stronger instead." },
        { nama: { id: "Tempat gear didapat", en: "Where gear drops" }, id: "Gua Rootmaw jadi Ironsnout's Mine dengan boss baru, dan Blood Moon Wolf menggantikan Dire Wolf dengan 6 loot baru. Sumber drop yang disebut build lama bisa saja sudah berubah.", en: "Rootmaw's cave became Ironsnout's Mine with a new boss, and the Blood Moon Wolf replaced the Dire Wolf with 6 new pieces of loot. Drop sources named in older builds may have changed." },
        { nama: { id: "Senjata boss", en: "Boss weapons" }, id: "Sejak 23 Desember cukup 1 trophy untuk membuatnya, jadi bisa dibuat saat solo.", en: "Since 23 December they take 1 trophy to craft, so you can make them on a solo run." },
      ],
    },
    {
      judul: { id: "Dread, Rune, dan Oath", en: "Dread, Runes and Oaths" },
      ket: { id: "Dari catatan update resmi 13 dan 16 Desember 2026.", en: "From the official update notes of 13 and 16 December 2026." },
      baris: [
        { nama: { id: "Rune per Dread", en: "Runes per Dread" }, id: "Setiap tingkat Dread menambah 7,5% Rune dari semua sumber. Sebelum 16 Desember angkanya 6%.", en: "Every Dread level adds 7.5% to all Rune payouts. It was 6% before 16 December." },
        { nama: "Dread Seal", id: "Menamatkan Grimwood dihitung sampai Dread 15. Mulai Dread 16 kamu harus menamatkan Hollow Below.", en: "Clearing Grimwood counts up to Dread 15. From Dread 16 you need to clear the Hollow Below." },
        ...seal,
        { nama: { id: "Harga Oath", en: "Oath prices" }, id: "100, 150, 250, 350, 500, 800, 1.000, 1.500, lalu 2.000 Rune.", en: "100, 150, 250, 350, 500, 800, 1,000, 1,500, then 2,000 Runes." },
        { nama: { id: "Slot ras ke-8", en: "Race slot 8" }, id: "Terbuka setelah menamatkan Dread 50 dan membayar 2.500 Rune.", en: "Unlocked by clearing Dread 50 and paying 2,500 Runes." },
        { nama: "Constitution", id: "Setiap poin memberi 2 HP sampai 20 poin, lalu makin sedikit. 30 Con memberi 56 HP, 40 Con 68 HP, dan 50 Con 77 HP.", en: "Each point gives 2 HP up to 20 points, then less. 30 Con gives 56 HP, 40 Con 68 HP and 50 Con 77 HP." },
        { nama: { id: "HP di atas 250", en: "HP above 250" }, id: "Tambahannya dikurangi. 300 HP jadi 293, 350 jadi 327, dan 400 jadi 354.", en: "Gains are reduced. 300 HP becomes 293, 350 becomes 327 and 400 becomes 354." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Berapa lama kodenya berlaku", "8KLIKES dan 12KLIKES cuma 3 hari, 16KLIKES, 20KLIKES, 25KLIKES, dan 1MVISITS 4 hari, 35KLIKES dan 50KLIKES 7 hari, dan SMALLFIX habis dalam 2 jam. RELEASE, HOTFIX1, 5KLIKES, GRIMSMAS, Christmas, dan 20kccubonus diumumkan tanpa batas waktu."],
      en: ["How long codes last", "8KLIKES and 12KLIKES lasted only 3 days, 16KLIKES, 20KLIKES, 25KLIKES and 1MVISITS 4 days, 35KLIKES and 50KLIKES last 7 days, and SMALLFIX was gone after 2 hours. RELEASE, HOTFIX1, 5KLIKES, GRIMSMAS, Christmas and 20kccubonus were announced without an end date."],
    },
    {
      soal: "kode",
      id: ["Isi kodenya", "Developer tidak menulis hadiahnya di pengumuman. Hadiah di kartu kode berasal dari situs lain, dan kebanyakan berupa Race Reroll dan Variant Reroll."],
      en: ["What the codes give", "The developer does not list the rewards in the announcements. The rewards on the code cards come from other sites and are mostly Race Rerolls and Variant Rerolls."],
    },
    {
      id: ["Cara memulai event Natal", "Bicara ke Lucien di lobby untuk memulai The Stolen Yule, quest dengan 11 chapter. Mata uang event-nya, Presents, didapat dari pertarungan, menamatkan run, daily errand, memancing, dan hadiah yang tersembunyi di lobby. Di lobby juga ada 50 lonceng tersembunyi, dan membunyikan semuanya memberi hadiah."],
      en: ["Starting the Christmas event", "Talk to Lucien in the lobby to begin The Stolen Yule, a quest with 11 chapters. The event currency, Presents, comes from fights, clears, daily errands, fishing and gifts hidden around the lobby. The lobby also has 50 hidden bells, and ringing them all gives a reward."],
    },
    {
      id: ["Cara melawan The Yuletide Terror", "Capai chapter 11, lalu main di Dread 20 atau lebih tinggi. Developer menyarankan party 4 orang. Di Dread 84, The Terror's Cape selalu didapat setiap kill. Peluang The Split Skull awalnya 10%, lalu pada 25 Desember developer menaikkannya tanpa menyebut angka. Boss-nya, yang juga disebut Krampus, dilemahkan di hari yang sama. Di Dread 50 ke atas, title Grimsmas Miracle punya peluang 50%."],
      en: ["Fighting The Yuletide Terror", "Reach chapter 11, then play on Dread 20 or higher. The developer recommends a party of 4. On Dread 84, The Terror's Cape drops on every kill. The Split Skull started at 10%, and on 25 December the developer raised that without giving a number. The boss, also called Krampus, was weakened the same day. On Dread 50 and above, the Grimsmas Miracle title has a 50% chance."],
    },
    {
      id: ["Tips di awal run", "Buat gear begitu bahannya cukup, dan isi semua slot walaupun dengan cincin murah. Potion dan bahan lebih berguna daripada whetstone. Whetstone milik NPC sebaiknya dikembalikan sebelum boss Zone 1, karena gantinya potion yang menambah damage 30% untuk tiga serangan. (SlumpedGod)"],
      en: ["Early run tips", "Craft gear as soon as you have the materials and fill every slot, even with cheap rings. Potions and materials beat whetstones. Return the NPC's whetstone before the Zone 1 boss, because you get a potion that adds 30% damage to three attacks. (SlumpedGod)"],
    },
    {
      id: ["Mengganti stance Paladin", "Klik ikon pedang kecil di antara bar HP dan Mana. Aegis mengurangi damage yang kamu terima 10% dan menarik serangan musuh. Zeal menambah damage 20%, tapi kamu menerima 10% lebih banyak. (normalperson2_u)"],
      en: ["Switching Paladin stances", "Click the small sword icon between the HP and Mana bars. Aegis cuts the damage you take by 10% and draws enemy attacks. Zeal adds 20% damage, but you take 10% more. (normalperson2_u)"],
    },
    {
      id: ["Cari teman main", "Pakai Find a Party untuk antre bersama pemain dari server lain. Fitur ini ada sejak 13 Desember, dan pemimpin party bisa menyerahkan posisi host."],
      en: ["Finding a party", "Use Find a Party to queue with players from other servers. It has been in the game since 13 December, and party leaders can hand over host."],
    },
    {
      id: ["Kalau gamenya berat", "Nyalakan Low Graphics mode, yang ditambahkan 16 Desember. Christmas Update juga membuat lobby lebih lancar dan memberi tata letak baru untuk HP."],
      en: ["If the game runs slowly", "Turn on Low Graphics mode, added on 16 December. The Christmas Update also made the lobby run smoother and gave phones new layouts."],
    },
  ],
  panduan: {
    ket: {
      id: "Ditulis pemain di channel builds. Semuanya berbahasa Inggris, dan tautannya baru terbuka kalau kamu sudah bergabung di Discord resminya. Yang bertanggal November ditulis sebelum game rilis, dan sebagian lain lebih tua dari Christmas Update (21 Desember). Tiga yang terakhir video YouTube.",
      en: "Written by players in the builds channel. The links only open once you have joined the official Discord. The ones dated November were written before the game launched, and some of the others are older than the Christmas Update (21 December). The last three are YouTube videos.",
    },
    daftar: [
      { nama: "Warrior: Whirlwind + Retribution", kelas: ["warrior"], oleh: "SinonPFS", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1585017820604014662", id: "Warrior untuk Dread tinggi, dengan urutan skill tree bernomor", en: "Warrior for high Dread, with a numbered skill tree order" },
      { nama: "Warrior Build", kelas: ["warrior"], oleh: "mewtwo1690", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1583679668077469868", id: "Warrior Whirlwind untuk pemula, solo dan party", en: "Whirlwind Warrior for beginners, solo and in a party" },
      { nama: "Beginner Mistwalker Guide", kelas: ["mistwalker"], oleh: "DevNature", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1584146430459650109", id: "Mistwalker untuk pemula, dengan skill tree lengkap", en: "Mistwalker for beginners, with the full skill tree" },
      { nama: "Stable Solo Mistwalker", kelas: ["mistwalker"], oleh: "ari", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1585571738010394674", id: "Mistwalker solo yang mengutamakan Con, 24 Desember", en: "a solo Mistwalker that puts Con first, 24 December" },
      { nama: "Mistwalker Build", kelas: ["mistwalker"], oleh: "Didi", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1585204218996981885", id: "Mistwalker damage, 23 Desember", en: "a damage Mistwalker, 23 December" },
      { nama: "Hybrid Stormslinger", kelas: ["stormslinger"], oleh: "ire7687", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1584738419454640188", id: "Stormslinger yang mencampur damage fisik dan magic", en: "a Stormslinger that mixes physical and magic damage" },
      { nama: "Paladin Solo Build", kelas: ["paladin"], oleh: "SecLiQ", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1586200724310720636", id: "Paladin yang menamatkan Dread 84 sendirian", en: "a Paladin that cleared Dread 84 alone" },
      { nama: "Paladin Horse Build", kelas: ["paladin"], oleh: "WeRT_1080", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1584985732987224074", id: "Paladin campuran tank dan damage", en: "a Paladin that mixes tank and damage" },
      { nama: "Arch Priest", kelas: ["priest"], oleh: "Creeper_Boy13th", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1585796320117924001", id: "Priest penyembuh yang juga melemahkan musuh", en: "a healing Priest that also weakens enemies" },
      { nama: "Tanky Healing Priest", kelas: ["priest"], oleh: "0penromee", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1585635128929943623", id: "Priest penyembuh yang lebih tahan lama", en: "a sturdier healing Priest" },
      { nama: "Paladin Tank", kelas: ["paladin"], oleh: "Kyluvia", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1582281916361744384", id: "Paladin tank dengan Taunt dan heal", en: "a tank Paladin with Taunt and healing" },
      { nama: "Solo Brawler vs Ember Eater", kelas: ["brawler", "devourer"], oleh: "ashergaming11", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1585910478645891192", id: "cara membuka Devourer tanpa bantuan", en: "how to unlock the Devourer without help" },
      { nama: "Laced Turkish Kebab Devourer", kelas: ["devourer"], oleh: "R_ooya1", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1584903222256992348", id: "Devourer versi baru, dengan gambar skill tree tiap jalur", en: "the reworked Devourer, with skill tree pictures for each path" },
      { nama: "To All Brawler Mains", kelas: ["brawler"], oleh: "TheYgents", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1585137941179801651", id: "Brawler dengan urutan skill tree bernomor", en: "Brawler with a numbered skill tree order" },
      { nama: "For the Wanna Be Brawlers", kelas: ["brawler"], oleh: "ashergaming11", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1584852062791802880", id: "Brawler untuk pemula, sampai membuka Devourer", en: "Brawler for beginners, up to unlocking the Devourer" },
      { nama: "Ranger/Archer 103", kelas: ["ranger"], oleh: "Neqris", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1583378400507334756", id: "panduan Ranger paling lengkap, dari level awal sampai gear akhir", en: "the most complete Ranger guide, from early levels to end-game gear" },
      { nama: "Archer/Ranger", kelas: ["ranger"], oleh: "Ymer2", waktu: "2026-11", url: "https://discord.com/channels/1487106852025270385/1575292470353461340", id: "utas Ranger terbesar, tempat pemain Dread 84 menjawab pertanyaan", en: "the largest Ranger thread, where Dread 84 players answer questions" },
      { nama: "General Paladin Guide", kelas: ["paladin"], oleh: "normalperson2_u", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1582302998766424145", id: "Paladin tank dan DPS, dengan boon dan gear tiap zone", en: "tank and DPS Paladin, with boons and gear for each zone" },
      { nama: "Stormslinger Sustain DPS", kelas: ["stormslinger"], oleh: "BootTheSnoot", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1583196883067867157", id: "Stormslinger yang tahan lama, ditulis sesudah patch 16 Desember", en: "a durable Stormslinger, written after the 16 December patch" },
      { nama: "Solo Mistwalker", kelas: ["mistwalker"], oleh: "SlumpedGod", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1582939343775993966", id: "Mistwalker solo dengan block dan dodge tinggi", en: "solo Mistwalker built around block and dodge" },
      { nama: "Aurafarming Mistwalker", kelas: ["mistwalker"], oleh: "kzuda", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1582702704105496617", id: "Mistwalker dodge dan cara mengisi mist penuh di turn pertama", en: "dodge Mistwalker and how to fill your mist on turn one" },
      { nama: "Bard build", kelas: ["bard"], oleh: "ire7687", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1582567032652832818", id: "Bard support untuk party dengan Paladin", en: "support Bard for a party with a Paladin" },
      { nama: "DPS Priest", kelas: ["priest"], oleh: "otoerqotoroyo", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1582674624557228072", id: "Priest yang menyerang tapi tetap bisa menyembuhkan", en: "an attacking Priest that can still heal" },
      { nama: "Healing Priest", kelas: ["priest"], oleh: "girolon", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1577403650098073752", id: "Priest penyembuh, dengan urutan boon dan gear", en: "healing Priest with boon and gear order" },
      { nama: "Soulwarden 101", kelas: ["soulwarden"], oleh: "sailzers", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1579107100280496208", id: "Soulwarden yang memakai ult di turn pertama", en: "Soulwarden that uses its ult on turn one" },
      { nama: "Berserker 102", kelas: ["berserker"], oleh: "kapk77", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1579698371436879943", id: "Berserker solo dan party", en: "solo and party Berserker" },
      { nama: "Party Berserker", kelas: ["berserker"], oleh: "M4NRR", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1583114300011053056", id: "Berserker semua Str yang bergantung pada Priest", en: "an all-Str Berserker that relies on a Priest" },
      { nama: "Rogue guide", kelas: ["rogue"], oleh: "Aleccx07", waktu: "2026-11", url: "https://discord.com/channels/1487106852025270385/1576292783906619472", id: "Rogue crit, dengan gear dari Forest sampai Hollow", en: "crit Rogue with gear from the Forest to the Hollow" },
      { nama: "DPS Mage", kelas: ["wizard"], oleh: "Momo", waktu: "2026-11", url: "https://discord.com/channels/1487106852025270385/1575927808448794876", id: "Wizard untuk party yang berpusat pada damage-nya", en: "Wizard for a party built around its damage" },
      { nama: "Floodgate and Coiled Knives", kelas: ["rogue"], oleh: "zutokaka", waktu: "2026-11", url: "https://discord.com/channels/1487106852025270385/1576041387282141224", id: "dua build Rogue dengan urutan boon", en: "two Rogue builds with a boon order" },
      { nama: "Paladin Guide", kelas: ["paladin"], oleh: "Jane Paladin", waktu: "2026-11", url: "https://discord.com/channels/1487106852025270385/1575300836245115045", id: "Paladin tank dan DPS, dengan pilihan stat untuk tiap peran", en: "tank and DPS Paladin with a stat spread for each role" },
      { nama: "Solo Paladin Build (DPS)", kelas: ["paladin"], oleh: "BenjaminLaugt", waktu: "2026-11", url: "https://discord.com/channels/1487106852025270385/1576367969099845662", id: "Paladin DPS solo, masih diperbarui sesudah Christmas Update", en: "solo DPS Paladin, still updated after the Christmas Update" },
      { nama: "Health Stormslinger", kelas: ["stormslinger"], oleh: "RyoshiSama", waktu: "2026-11", url: "https://discord.com/channels/1487106852025270385/1576468854744285436", id: "Stormslinger yang bertahan lewat lifesteal, obrolannya terus diperbarui", en: "a Stormslinger that survives through lifesteal, still being updated in the chat" },
      { nama: "Phys DPS Stormslinger", kelas: ["stormslinger"], oleh: "ire7687", waktu: "2026-11", url: "https://discord.com/channels/1487106852025270385/1575274249998827551", id: "Stormslinger fisik, dengan urutan skill dan tanpa Encore", en: "physical Stormslinger, with skill orders for runs with and without Encore" },
      { nama: "How to get Mistwalker", kelas: ["mistwalker"], oleh: "Lomein", waktu: "2026-12", url: "https://www.youtube.com/watch?v=qygtLmmO5O4", id: "video cara membuka Mistwalker", en: "video on how to unlock Mistwalker" },
      { nama: "How to get Stormslinger", kelas: ["stormslinger"], oleh: "Lomein", waktu: "2026-12", url: "https://www.youtube.com/watch?v=3rBX5zVbAbA", id: "video cara membuka Stormslinger", en: "video on how to unlock Stormslinger" },
      { nama: "How to get Devourer", kelas: ["devourer"], oleh: "Lomein", waktu: "2026-12", url: "https://www.youtube.com/watch?v=EQDGJ1uMg4I", id: "video cara membuka Devourer", en: "video on how to unlock Devourer" },
    ],
  },
  sumberUpdate: {
    url: "https://discord.gg/EVBxUR8bPx",
    id: ["Diringkas dari pengumuman di", "Discord resmi Grimwilds"],
    en: ["Summarised from the announcements on the", "official Grimwilds Discord"],
  },
  update: [
    { waktu: "2026-12-20T19:35:00Z", kode: ["25KLIKES"],
      id: ["Kode 25K like", "Kode 25KLIKES berlaku 4 hari, sampai 25 Desember pukul 02.35 WIB. Berikutnya keluar di 35 ribu like."],
      en: ["25K likes code", "The code 25KLIKES lasts 4 days, until 24 December at 19:35 UTC. The next one comes at 35K likes."] },
    { waktu: "2026-12-19T18:04:00Z", kode: ["20KLIKES"],
      id: ["Kode 20K like", "Kode 20KLIKES berlaku 4 hari, sampai 24 Desember pukul 01.04 WIB. Berikutnya keluar di 25 ribu like."],
      en: ["20K likes code", "The code 20KLIKES lasts 4 days, until 23 December at 18:04 UTC. The next one comes at 25K likes."] },
    { waktu: "2026-12-18T05:22:00Z", kode: ["16KLIKES"],
      id: ["Kode 16K like", "Kode 16KLIKES berlaku 4 hari. Pada hari yang sama developer bilang perbaikan untuk pemain HP segera datang."],
      en: ["16K likes code", "The code 16KLIKES lasts 4 days. The same day the developer said improvements for mobile players are coming soon."] },
    { waktu: "2026-12-16T15:22:00Z", kode: ["12KLIKES"],
      id: ["Kode 12K like", "Kode 12KLIKES berlaku 3 hari, sampai 19 Desember jam 22.22 WIB."],
      en: ["12K likes code", "The code 12KLIKES lasts 3 days, until 19 December at 15:22 UTC."] },
    { waktu: "2026-12-16T02:59:00Z", kode: ["1MVISITS"], besar: true,
      rincian: {
        id: ["Class baru: Bard, dengan tiga alat musik untuk menguatkan teman dan melemahkan musuh", "Boss: Old Grizzle diganti boss baru dengan empat gear, dan Den Mother dirombak", "Rune: bonus per Dread naik dari 6% ke 7,5%", "HP: Constitution di atas 20 dan HP di atas 250 memberi tambahan yang lebih kecil", "Stormslinger: Fan the Hammer dilemahkan sekitar 20% lewat node dan boon-nya", "Rogue: Backstab dari Stealth selalu crit lagi", "Pengaturan: Low Graphics mode", "Perbaikan: Priest bisa menghidupkan teman yang gugur lagi, dan controller di console dibenahi"],
        en: ["New class: Bard, with three instruments that strengthen allies and weaken enemies", "Bosses: Old Grizzle was replaced by a new boss with four gear pieces, and the Den Mother was reworked", "Runes: the bonus per Dread rose from 6% to 7.5%", "HP: Constitution above 20 and HP above 250 now give smaller gains", "Stormslinger: Fan the Hammer is about 20% weaker through its nodes and boons", "Rogue: Backstab from Stealth always crits again", "Settings: Low Graphics mode", "Fixes: Priests can revive fallen heroes again, and console controllers were repaired"],
      },
      id: ["The Show Must Go On", "Update besar pertama setelah rilis, dengan class ketujuh dan banyak perubahan angka. Beberapa perombakan hutan ditunda karena belum selesai."],
      en: ["The Show Must Go On", "The first big update after launch, with a seventh class and many balance changes. Some forest reworks were held back because they were not finished."] },
    { waktu: "2026-12-15T05:10:00Z", kode: [],
      id: ["Event Natal diumumkan", "Update dan event bertema Natal dijadwalkan 21 Desember."],
      en: ["Christmas event announced", "A Christmas-themed update and event are planned for 21 December."] },
    { waktu: "2026-12-14T17:13:00Z", kode: ["8KLIKES"],
      id: ["Kode 8K like", "Kode 8KLIKES berlaku 3 hari dan berakhir 17 Desember."],
      en: ["8K likes code", "The code 8KLIKES lasted 3 days and ended on 17 December."] },
    { waktu: "2026-12-13T19:19:00Z", kode: ["SMALLFIX"], besar: true,
      rincian: {
        id: ["Party: antre dengan pemain dari server lain, dan host bisa dipindahkan", "Seal: menamatkan Grimwood dihitung sampai Dread 15, dan papan Vow menunjukkan seal yang akan terbuka", "Rune: bonus per Dread berlaku untuk hasil akhir run dan Rune dari camp", "Oath: harga baru, dari 100 sampai 2.000 Rune"],
        en: ["Parties: queue with players from other servers, and hand over host", "Seals: clearing Grimwood counts up to Dread 15, and the Vow board shows which seals you will break", "Runes: the bonus per Dread applies to clears and camp Runes", "Oaths: new prices, from 100 to 2,000 Runes"],
      },
      id: ["Party Queue & Dread Seal", "Pencarian party lintas server dibuka, dan aturan Dread Seal diperjelas. Kode SMALLFIX cuma berlaku 2 jam."],
      en: ["Party Queue & Dread Seals", "Cross-server party search opened, and the Dread Seal rules became clearer. The code SMALLFIX lasted only 2 hours."] },
    { waktu: "2026-12-13T15:25:00Z", kode: ["5KLIKES"],
      id: ["Rencana setelah rilis", "Developer menyebut ras baru, class Bard, perombakan encounter lama, dan Zone 3 sebagai rencana berikutnya. Mulai sekarang kode baru punya syarat level."],
      en: ["Plans after launch", "The developer listed a new race, the Bard class, reworked encounters and Zone 3 as the next steps. From now on new codes need a certain level."] },
    { waktu: "2026-12-13T04:38:00Z", kode: ["HOTFIX1"], besar: true,
      rincian: {
        id: ["HexMaw: loot pool baru, semuanya bisa di-craft dengan bahan Well-Rim Shard", "Encounter: Turf War dirombak, dan The Riddling Raven menjadi The Raven's Wager", "Oriel & Sable: semua damage turun 25%, dan Last Stand Sable jadi 2 turn", "Magister Vael: tidak lagi memakai Rune Storm atau Puppet Strings saat menunggangi ular", "Party: waktu memilih setelah yang lain siap naik dari 8 ke 12 detik", "Heartwood Core: bonus awakening naik dari 20% ke 40%"],
        en: ["HexMaw: a new loot pool, all craftable with Well-Rim Shard", "Encounters: Turf War was reworked, and The Riddling Raven became The Raven's Wager", "Oriel & Sable: all damage down 25%, and Sable's Last Stand takes 2 turns", "Magister Vael: no longer casts Rune Storm or Puppet Strings while riding the serpent", "Parties: the timer once everyone else is ready rose from 8 to 12 seconds", "Heartwood Core: awakening bonus up from 20% to 40%"],
      },
      id: ["Hotfix 1", "Perbaikan besar pertama, kurang dari sehari setelah rilis. Oriel dan Sable dibuat lebih mudah, dan HexMaw mendapat gear baru."],
      en: ["Hotfix 1", "The first big round of fixes, less than a day after launch. Oriel and Sable became easier, and HexMaw got new gear."] },
    { waktu: "2026-12-12T20:22:00Z", kode: [],
      id: ["Perbaikan malam pertama", "Cutscene menuju Zone 2 selesai, waktu QTE Sable dibetulkan, dan anti-cheat dibuat lebih longgar. Rating usianya juga beres, jadi semua pemain bisa masuk."],
      en: ["First-night fixes", "The cutscene into Zone 2 was finished, Sable's QTE timing was fixed, and the anti-cheat became more lenient. The maturity rating was sorted out too, so everyone can play."] },
    { waktu: "2026-12-12T16:07:00Z", kode: ["RELEASE"], besar: true,
      id: ["Rilis Grimwilds", "Game dibuka untuk umum dengan enam class: Warrior, Rogue, Brawler, Wizard, Ranger, dan Priest. Kecepatan dasarnya dinaikkan ke 1,35x satu jam kemudian."],
      en: ["Grimwilds launch", "The game opened to everyone with six classes: Warrior, Rogue, Brawler, Wizard, Ranger and Priest. The base speed was raised to 1.35x an hour later."] },
    { waktu: "2026-12-10T22:16:00Z", kode: [], video: { id: "MlcJPATvB2I", judul: "Grimwilds Release Trailer" },
      id: ["Trailer rilis", "Trailer resminya keluar dua hari sebelum game dibuka."],
      en: ["Release trailer", "The official trailer came out two days before the game opened."] },
    { waktu: "2026-11-26T01:51:00Z", kode: [],
      id: ["Tanggal rilis diumumkan", "Developer menetapkan rilis 12 Desember. Pemain tes sebelumnya sudah diberi tahu bahwa datanya akan dihapus saat rilis, kecuali subclass yang sudah terbuka."],
      en: ["Release date announced", "The developer set the launch for 12 December. Testers had already been told their data would be wiped at launch, except for unlocked subclasses."] },
  ],
  gambar: [],
};
