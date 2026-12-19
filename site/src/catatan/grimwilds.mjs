// Catatan KodeGG untuk Grimwilds (Roblox). Bahan: channel #announcement, #updates, #information, dan 22 utas
// #builds di Discord resminya (disalin pemilik situs 19 Des 2026). Build ditulis pemain, bukan developer:
// disebut nama penulisnya, dan angkanya dihitung dari ke-22 utas itu. Sebagian ditulis sebelum patch 16 Des
// 2026. Nama class, skill, boon, dan item verbatim. Tak ada yang diuji di dalam game.
export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Build, Stat & Gear per Class", en: "Class Builds, Stats & Gear" },
    update: {
      id: "Update Grimwilds sejak masa tes sampai sekarang: class baru, boss yang dirombak, perubahan angka, dan kodenya. Diringkas dari pengumuman resminya.",
      en: "Grimwilds updates from the test phase until now: the new class, reworked bosses, balance changes and codes. Summarised from the official announcements.",
    },
    panduan: {
      id: "Stat, ras, gear, dan urutan skill tiap class, dirangkum dari 22 build pemain di Discord resminya.",
      en: "Stats, races, gear and skill order for each class, drawn from 22 player builds on the official Discord.",
    },
  },
  diperbarui: "2026-12-19T08:26:00Z",
  ringkas: {
    id: "Grimwilds adalah roguelike turn-based di Roblox dari Goated Industries, bisa dimainkan sampai empat orang. Gamenya rilis 12 Desember 2026, dan developer membagikan delapan kode di minggu pertamanya. Yang berbatas waktu cuma bertahan 2 jam sampai 4 hari, jadi tukar kode baru secepatnya.",
    en: "Grimwilds is a turn-based roguelike on Roblox by Goated Industries for up to four players. It launched on 12 December 2026, and the developer shared eight codes in the first week. The time-limited ones only lasted between 2 hours and 4 days, so redeem new codes quickly.",
  },
  mendatang: [
    {
      sampai: "2026-12-22T12:00:00Z",
      id: ["Update Natal 21 Desember", "Developer menjadwalkan update dan event bertema Natal untuk 21 Desember. Jamnya belum diumumkan."],
      en: ["Christmas update on 21 December", "The developer plans a Christmas-themed update and event for 21 December. No time has been announced."],
    },
    {
      sampai: "2026-12-26T00:00:00Z",
      id: ["Kode berikutnya di 20 ribu like", "Sejak rilis, kode baru keluar setiap target like tercapai: 5K, 8K, 12K, lalu 16K pada 18 Desember."],
      en: ["Next code at 20K likes", "Since launch, a new code has come out at every like goal: 5K, 8K, 12K, then 16K on 18 December."],
    },
  ],
  ejaan: [
    { kode: "16KLIKES", id: "angka 16, huruf K, lalu LIKES", en: "the number 16, the letter K, then LIKES" },
    { kode: "1MVISITS", id: "diawali angka 1, bukan huruf I. Versi lamanya, 1MLIKES, salah ketik dan sudah diganti", en: "starts with the number 1, not the letter I. The earlier 1MLIKES was a typo and has been replaced" },
  ],
  ditolak: {
    id: "Cek level karaktermu. Sejak 13 Desember developer memberi syarat level dasar untuk kode baru, tapi angkanya tidak disebut. RELEASE tidak punya syarat level.",
    en: "Check your character's level. Since 13 December the developer sets a base level for new codes, without saying which one. RELEASE has no level requirement.",
  },
  angka: [
    {
      judul: { id: "Stat yang disarankan per class", en: "Recommended stats for each class" },
      ket: {
        id: "Ditulis pemain di channel builds Discord resminya, dengan nama penulisnya. Rasio 2:1 berarti dua poin ke stat pertama untuk setiap satu poin ke stat kedua.",
        en: "Written by players in the builds channel of the official Discord, with the author named. A 2:1 ratio means two points in the first stat for every point in the second.",
      },
      baris: [
        { nama: "Wizard", id: "Int sampai 100 mana, Con sampai 15, lalu sekitar 10 Dex. Sesudahnya 2:1 antara Con dan Int, mana yang kurang. Khusus party. (Momo)", en: "Int until 100 mana, Con to 15, then about 10 Dex. After that 2:1 between Con and Int, whichever you lack. For parties only. (Momo)" },
        { nama: "Rogue", id: "Kejar 10 Dex dulu, lalu 2:1 Str dan Con sampai 120 sampai 130 HP. Sisanya Str. (Aleccx07)", en: "Rush 10 Dex, then 2:1 Str and Con until 120 to 130 HP. The rest goes into Str. (Aleccx07)" },
        { nama: "Mistwalker", id: "15 sampai 20 Con, lalu 10 sampai 20 Dex, sisanya Con. (kzuda) Pilihan lain 2:1 Con dan Str dengan minimal 15 Str. (SlumpedGod)", en: "15 to 20 Con, then 10 to 20 Dex, and the rest into Con. (kzuda) Another option is 2:1 Con and Str with at least 15 Str. (SlumpedGod)" },
        { nama: "Berserker", id: "Solo 2:1 atau 3:1 Con dan Str, party 3:1 Str dan Con. (kapk77) Kalau selalu ada Priest, semua ke Str. (M4NRR)", en: "Solo 2:1 or 3:1 Con and Str, party 3:1 Str and Con. (kapk77) With a Priest always around, everything into Str. (M4NRR)" },
        { nama: "Ranger", id: "1:1 Str dan Con sampai 8 sampai 13 Con sebelum melawan Oriel dan Sable. Di party, Str harus lebih tinggi. (Neqris)", en: "1:1 Str and Con until 8 to 13 Con before facing Oriel and Sable. In a party, keep Str higher. (Neqris)" },
        { nama: "Stormslinger", id: "10 Dex, lalu 2:1 Con dan Str sampai 18 sampai 20 Con, sesudahnya semua ke Str. (ire7687)", en: "10 Dex, then 2:1 Con and Str until 18 to 20 Con, then everything into Str. (ire7687)" },
        { nama: "Priest", id: "Healer: Faith sampai 19, lalu Con dan Faith sampai 20, sisanya Con. (girolon) DPS: 2:1 Con dan Faith di Zone 1, hanya Faith di Zone 2. (otoerqotoroyo)", en: "Healer: Faith to 19, then Con and Faith to 20, the rest into Con. (girolon) DPS: 2:1 Con and Faith in Zone 1, only Faith in Zone 2. (otoerqotoroyo)" },
        { nama: "Paladin", id: "Tank: 15 Faith, sisanya Con. DPS: 2:1 Con dan Faith sampai 15 Faith, lalu 2:1 Con dan Str. (normalperson2_u)", en: "Tank: 15 Faith, the rest into Con. DPS: 2:1 Con and Faith until 15 Faith, then 2:1 Con and Str. (normalperson2_u)" },
        { nama: "Soulwarden", id: "2 Con dan 1 Int di setiap level. (sailzers)", en: "2 Con and 1 Int at every level. (sailzers)" },
        { nama: "Bard", id: "Con dan Int seimbang, 1:1. Jangan jadi satu-satunya support, pasangkan dengan Paladin. (ire7687)", en: "Con and Int evenly, 1:1. Do not be the only support, pair up with a Paladin. (ire7687)" },
      ],
    },
    {
      judul: { id: "Ras yang paling sering disarankan", en: "Most recommended races" },
      ket: { id: "Dihitung dari 22 build. Beberapa penulis bilang ras tidak terlalu berpengaruh sampai Dread tinggi.", en: "Counted across 22 builds. Several authors say race matters little until high Dread." },
      baris: [
        { nama: "Kitsune", id: "11 build. Punya skill penyembuh dan pengurang damage, jadi cocok untuk hampir semua class. Tidak cocok untuk Soulwarden.", en: "11 builds. It brings a heal and damage reduction, so it suits almost every class. It does not work with Soulwarden." },
        { nama: "Hellsworn", id: "8 build, terutama untuk class penyerang: Berserker, Ranger, Rogue, dan Stormslinger.", en: "8 builds, mostly for attackers: Berserker, Ranger, Rogue and Stormslinger." },
        { nama: "Runemend", id: "5 build. Varian Runeborn yang menyembuhkan, dipilih Priest, Paladin, dan Bard.", en: "5 builds. A healing Runeborn variant picked by Priest, Paladin and Bard." },
        { nama: "Corvin", id: "5 build, untuk Rogue, Ranger, Mistwalker, dan Stormslinger. Varian Goose paling sering disebut.", en: "5 builds, for Rogue, Ranger, Mistwalker and Stormslinger. The Goose variant is named most." },
        { nama: "Cerythian", id: "4 build. Gem-nya mengurangi damage yang diterima, cocok untuk support dan tank.", en: "4 builds. Its gems reduce the damage you take, which suits supports and tanks." },
      ],
    },
    {
      judul: { id: "Gear yang paling sering disarankan", en: "Most recommended gear" },
      ket: { id: "Angkanya jumlah build yang menyebut item itu, dari 22 build.", en: "The number is how many of the 22 builds name the item." },
      baris: [
        { nama: { id: "Sepatu", en: "Boots" }, id: "Sepatu Delver, 14 build dari hampir semua class.", en: "Delver boots, 14 builds across almost every class." },
        { nama: { id: "Anting", en: "Earrings" }, id: "Nightshade 13 build dan Alphafang 10 build untuk penyerang. Veinglass 8 build untuk tank dan support. Iron Studs dipakai di awal.", en: "Nightshade in 13 builds and Alphafang in 10 for attackers. Veinglass in 8 for tanks and supports. Iron Studs are the early pick." },
        { nama: { id: "Cincin", en: "Rings" }, id: "Emerald Ring 13 build, biasanya dua sekaligus. Twinroot Ring 5 build untuk tank dan support.", en: "Emerald Ring in 13 builds, usually two of them. Twinroot Ring in 5 for tanks and supports." },
        { nama: { id: "Kalung", en: "Necklace" }, id: "Hollowheart Charm 11 build untuk lifesteal. Deepvein Pendant 7 build untuk HP.", en: "Hollowheart Charm in 11 builds for lifesteal. Deepvein Pendant in 7 for HP." },
        { nama: { id: "Sabuk", en: "Belt" }, id: "Orehide Girdle 11 build dan Plunderer's Purse 9 build. Tank memakai Wardstone Talisman.", en: "Orehide Girdle in 11 builds and Plunderer's Purse in 9. Tanks use the Wardstone Talisman." },
        { nama: { id: "Punggung", en: "Back" }, id: "Packleader's Cloak 10 build, terutama kalau sudah punya Alphafang karena memberi bonus set.", en: "Packleader's Cloak in 10 builds, especially with Alphafang, since the two give a set bonus." },
        { nama: "Dread Relic", id: "Vow Ring 9 build. Kalau tidak dapat, Crown of Thorns 5 build.", en: "Vow Ring in 9 builds. Failing that, Crown of Thorns in 5." },
      ],
    },
    {
      judul: { id: "Boon yang layak diambil", en: "Boons worth taking" },
      ket: { id: "Boon yang muncul di paling banyak build. Boon khusus class ada di panduan masing-masing penulis di bawah.", en: "The boons that appear in the most builds. Class-specific boons are in each author's guide below." },
      baris: [
        { nama: "Thickened Skin", id: "Common, 9 build. Menambah HP, dan disarankan untuk semua peran.", en: "Common, 9 builds. Adds HP and is recommended for every role." },
        { nama: "Encore", id: "Legendary, 8 build. Masuk daftar teratas Wizard, Priest, Paladin, dan Stormslinger.", en: "Legendary, 8 builds. A top pick for Wizard, Priest, Paladin and Stormslinger." },
        { nama: "Wicked Edge", id: "Common, 6 build. Menambah crit damage.", en: "Common, 6 builds. Adds crit damage." },
        { nama: "Opportunist, Riptide, Blightcaller", id: "Rare, masing-masing 5 build. Menurut zutokaka tambahan damage-nya 15%, 15%, dan 10%.", en: "Rare, 5 builds each. According to zutokaka they add 15%, 15% and 10% damage." },
        { nama: "Font of Life", id: "Legendary, 5 build, semuanya Priest atau Paladin. Memperkuat penyembuhan.", en: "Legendary, 5 builds, all Priest or Paladin. It strengthens healing." },
        { nama: "Oath of Blood", id: "Oath Shrine, 5 build. Dipakai untuk menutup kebutuhan mana, misalnya oleh Mistwalker.", en: "Oath Shrine, 5 builds. Used to cover mana costs, for example by Mistwalker." },
      ],
    },
    {
      judul: { id: "Urutan skill per class", en: "Skill order by class" },
      ket: { id: "Rotasi dasar dari penulis build. Sesuaikan dengan musuh dan boon yang kamu dapat.", en: "Basic rotations from the build authors. Adjust them to the enemy and the boons you get." },
      baris: [
        { nama: "Wizard", id: "Selalu buka dengan Arcane Overflow. Kumpulkan 3 arcane charge dan 100 mana, lalu pakai Annihilation.", en: "Always open with Arcane Overflow. Build 3 arcane charges and 100 mana, then use Annihilation." },
        { nama: "Soulwarden", id: "Musuh biasa: Ghastly Armament, Soul Imbue, Invoke Reaper. Boss: Ghastly Armament, lalu langsung Invoke Reaper.", en: "Normal fights: Ghastly Armament, Soul Imbue, Invoke Reaper. Bosses: Ghastly Armament, then Invoke Reaper right away." },
        { nama: "Priest", id: "Mend, Radiance, Mend, Bless. Lawan musuh yang pukulannya besar, mulai dari Radiance karena membutakan mereka.", en: "Mend, Radiance, Mend, Bless. Against heavy hitters, start with Radiance because it blinds them." },
        { nama: "Stormslinger", id: "Sebelum ult terbuka: Live Wire, Fan the Hammer, Arc Round, lalu ulangi.", en: "Before your ult unlocks: Live Wire, Fan the Hammer, Arc Round, then repeat." },
        { nama: "Mistwalker", id: "Haunt, lalu Flicker ke musuh yang terkena Haunt. Butuh Oath of Blood supaya mana-nya cukup.", en: "Haunt, then Flicker on the haunted enemy. You need Oath of Blood to have enough mana." },
        { nama: "Paladin", id: "Tank: pakai Guard untuk pindah ke Aegis supaya musuh menyerangmu, dan jaga Consecrate tetap aktif. DPS: tumpuk Holy Flame, lalu ledakkan dengan Smiting Blow atau Final Judgement.", en: "Tank: Guard-swap into Aegis so enemies target you, and keep Consecrate up. DPS: stack Holy Flame, then detonate it with Smiting Blow or Final Judgement." },
        { nama: "Bard", id: "Echoing Chord ke penyerang utama, Iron Sonata ke tank, Protective Echo ke yang belum terlindungi, lalu Fracturing Chorus.", en: "Echoing Chord on the main attacker, Iron Sonata on the tank, Protective Echo on whoever is unprotected, then Fracturing Chorus." },
      ],
    },
    {
      judul: { id: "Dread, Rune, dan Oath", en: "Dread, Runes and Oaths" },
      ket: { id: "Dari catatan update resmi 13 dan 16 Desember 2026.", en: "From the official update notes of 13 and 16 December 2026." },
      baris: [
        { nama: { id: "Rune per Dread", en: "Runes per Dread" }, id: "Setiap tingkat Dread menambah 7,5% Rune dari semua sumber. Sebelum 16 Desember angkanya 6%.", en: "Every Dread level adds 7.5% to all Rune payouts. It was 6% before 16 December." },
        { nama: "Dread Seal", id: "Menamatkan Grimwood dihitung sampai Dread 15. Mulai Dread 16 kamu harus menamatkan Hollow Below.", en: "Clearing Grimwood counts up to Dread 15. From Dread 16 you need to clear the Hollow Below." },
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
      id: ["Berapa lama kodenya berlaku", "8KLIKES dan 12KLIKES cuma 3 hari, 16KLIKES dan 1MVISITS 4 hari, dan SMALLFIX habis dalam 2 jam. RELEASE, HOTFIX1, dan 5KLIKES diumumkan tanpa batas waktu."],
      en: ["How long codes last", "8KLIKES and 12KLIKES lasted only 3 days, 16KLIKES and 1MVISITS 4 days, and SMALLFIX was gone after 2 hours. RELEASE, HOTFIX1 and 5KLIKES were announced without an end date."],
    },
    {
      soal: "kode",
      id: ["Isi kodenya", "Developer tidak menulis hadiahnya di pengumuman. Hadiah di kartu kode berasal dari situs lain, dan kebanyakan berupa Race Reroll dan Variant Reroll."],
      en: ["What the codes give", "The developer does not list the rewards in the announcements. The rewards on the code cards come from other sites and are mostly Race Rerolls and Variant Rerolls."],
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
      id: ["Membuka subclass Devourer", "Menurut Pnut, kamu butuh Brawler level 25, satu run di Dread 25, dan 1.000 Rune. Syarat ini ditulis saat masa tes 1 Desember, jadi bisa saja sudah berubah."],
      en: ["Unlocking the Devourer subclass", "According to Pnut you need a level 25 Brawler, a Dread 25 run and 1,000 Runes. This was written during the test phase on 1 December, so it may have changed."],
    },
    {
      id: ["Cari teman main", "Pakai Find a Party untuk antre bersama pemain dari server lain. Fitur ini ada sejak 13 Desember, dan pemimpin party bisa menyerahkan posisi host."],
      en: ["Finding a party", "Use Find a Party to queue with players from other servers. It has been in the game since 13 December, and party leaders can hand over host."],
    },
    {
      id: ["Kalau gamenya berat", "Nyalakan Low Graphics mode, yang ditambahkan 16 Desember. Pada 18 Desember developer bilang perbaikan untuk versi HP segera menyusul."],
      en: ["If the game runs slowly", "Turn on Low Graphics mode, added on 16 December. On 18 December the developer said mobile improvements are coming soon."],
    },
  ],
  panduan: {
    ket: {
      id: "Ditulis pemain di channel builds. Semuanya berbahasa Inggris, dan tautannya baru terbuka kalau kamu sudah bergabung di Discord resminya. Yang bertanggal November ditulis sebelum game rilis.",
      en: "Written by players in the builds channel. The links only open once you have joined the official Discord. The ones dated November were written before the game launched.",
    },
    daftar: [
      { nama: "Ranger/Archer 103", oleh: "Neqris", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1583378400507334756", id: "panduan Ranger paling lengkap, dari level awal sampai gear akhir", en: "the most complete Ranger guide, from early levels to end-game gear" },
      { nama: "General Paladin Guide", oleh: "normalperson2_u", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1582302998766424145", id: "Paladin tank dan DPS, dengan boon dan gear tiap zone", en: "tank and DPS Paladin, with boons and gear for each zone" },
      { nama: "Stormslinger Sustain DPS", oleh: "BootTheSnoot", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1583196883067867157", id: "Stormslinger yang tahan lama, ditulis sesudah patch 16 Desember", en: "a durable Stormslinger, written after the 16 December patch" },
      { nama: "Solo Mistwalker", oleh: "SlumpedGod", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1582939343775993966", id: "Mistwalker solo dengan block dan dodge tinggi", en: "solo Mistwalker built around block and dodge" },
      { nama: "Aurafarming Mistwalker", oleh: "kzuda", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1582702704105496617", id: "Mistwalker dodge dan cara mengisi mist penuh di turn pertama", en: "dodge Mistwalker and how to fill your mist on turn one" },
      { nama: "Bard build", oleh: "ire7687", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1582567032652832818", id: "Bard support untuk party dengan Paladin", en: "support Bard for a party with a Paladin" },
      { nama: "DPS Priest", oleh: "otoerqotoroyo", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1582674624557228072", id: "Priest yang menyerang tapi tetap bisa menyembuhkan", en: "an attacking Priest that can still heal" },
      { nama: "Healing Priest", oleh: "girolon", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1577403650098073752", id: "Priest penyembuh, dengan urutan boon dan gear", en: "healing Priest with boon and gear order" },
      { nama: "Soulwarden 101", oleh: "sailzers", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1579107100280496208", id: "Soulwarden yang memakai ult di turn pertama", en: "Soulwarden that uses its ult on turn one" },
      { nama: "Berserker 102", oleh: "kapk77", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1579698371436879943", id: "Berserker solo dan party", en: "solo and party Berserker" },
      { nama: "Party Berserker", oleh: "M4NRR", waktu: "2026-12", url: "https://discord.com/channels/1487106852025270385/1583114300011053056", id: "Berserker semua Str yang bergantung pada Priest", en: "an all-Str Berserker that relies on a Priest" },
      { nama: "Rogue guide", oleh: "Aleccx07", waktu: "2026-11", url: "https://discord.com/channels/1487106852025270385/1576292783906619472", id: "Rogue crit, dengan gear dari Forest sampai Hollow", en: "crit Rogue with gear from the Forest to the Hollow" },
      { nama: "DPS Mage", oleh: "Momo", waktu: "2026-11", url: "https://discord.com/channels/1487106852025270385/1575927808448794876", id: "Wizard untuk party yang berpusat pada damage-nya", en: "Wizard for a party built around its damage" },
    ],
  },
  sumberUpdate: {
    url: "https://discord.gg/EVBxUR8bPx",
    id: ["Diringkas dari pengumuman di", "Discord resmi Grimwilds"],
    en: ["Summarised from the announcements on the", "official Grimwilds Discord"],
  },
  update: [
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
