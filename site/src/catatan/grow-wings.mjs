// Catatan KodeGG untuk Grow Wings! (Roblox, Scute Studios). Bahan: #announcements, #patch-notes, dan #codes Discord resminya
// (7 sampai 29 Des 2026; kodenya di worker/src/pengumuman-manual.mjs); sepuluh panduan pemain di forum #guides dan 1.199 pesan di
// channel tanya jawab server itu beserta gambar dan klipnya (diekspor pemilik situs 21 dan 29 Des); serta deskripsi, event, dan
// badge resminya di Roblox (API publik). Halaman topiknya di grow-wings-topik.mjs.
//
// Yang dicocokkan: biaya dan peluang Ascension Lv. 11 dan 12 sama dengan layar gamenya, luck Sparrow Exalted +2% dan Parrot
// Primordial +5% sama dengan tabelnya, jumlah feathers semua sayap 254.51M sama dengan totalnya, dan income Seraph Hydra (1.28T)
// serta Emberjaw Rex (8T) sama dengan Index. Patch notes menulis "Ember T-Rex", di game namanya Emberjaw Rex.
// Pengali ukuran berasal dari pemilik gamenya menurut panduannya. Molten ditulis x4, dan bantahan satu pemain (x5) ikut disebut.
// Nama skill tidak diterjemahkan. Penjelasannya terjemahan dari panduan berbahasa Inggris.
// Sengaja TIDAK ditulis: harga Robux, giveaway, nama pemain dan staf. Tak ada yang diuji di dalam game.
import { g, topik } from "./grow-wings-topik.mjs";
const t = (id, en) => ({ id, en });
const p = (nama, id, en) => ({ nama, id, en });
const KET_SKILL = t("Nama pet dan zonanya, lalu nama skill dan efeknya. Dari panduan pemain di Discord resminya, dicek lagi 29 Desember 2026.", "The pet and its zone, then the ability and what it does. From a player guide on the official Discord, checked again on 29 December 2026.");

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Skill Pet, Zona & Luck", "Pet Abilities, Zones & Luck"),
    update: t(
      "Semua update Grow Wings!, dari The Gates sampai Christmas Update, bocoran Huge Content Update, dan 15 kode resminya.",
      "Every Grow Wings! update from The Gates to the Christmas Update, the Huge Content Update preview, and all 15 codes.",
    ),
    panduan: t(
      "Skill semua pet, stamina 20 zona, luck sampai 11x, Christmas Wish, farming Exalted, dan pengali income.",
      "Every pet ability, stamina for 20 zones, up to 11x luck, the Christmas Wish, Exalted farming and income multipliers.",
    ),
  },
  gambarMilik: "Scute Studios",
  gambarAsal: t("dari halaman Roblox dan Discord resminya", "comes from its Roblox page and official Discord"),
  diperbarui: "2026-12-29T19:51:00Z",
  revisi: [
    { waktu: "2026-12-29T19:51:00Z", di: ["panduan", "update"], id: "Ditambah: lima halaman topik (luck, Christmas Wish, pet terbaik, Ascension, stamina), skill Emberjaw Rex dan pet Natal, tabel income dasar, dan bocoran Huge Content Update. Urutan luck mengikuti panduan 23 Desember.", en: "Added: five topic pages (luck, Christmas Wish, best pets, Ascension, stamina), the Emberjaw Rex and Christmas pet abilities, a base income table and the Huge Content Update preview. The luck order follows the 23 December guide." },
  ],
  ringkas: t(
    "Grow Wings! adalah game Roblox dari Scute Studios. Kamu terbang dari satu zona ke zona berikutnya, menangkap pet, lalu memakai sayap dan skill mereka. Feathers membuat sayapmu makin besar. Gamenya dibuat 7 November 2026 dan sudah dikunjungi lebih dari 45 juta kali.",
    "Grow Wings! is a Roblox game by Scute Studios. You fly from zone to zone, catch pets, then use their wings and abilities. Feathers make your wings bigger. The game was created on 7 November 2026 and has passed 45 million visits.",
  ),
  mendatang: [
    {
      sampai: "2027-01-02T15:00:00Z",
      id: ["Huge Content Update pada 2 Januari, 22.00 WIB", "Halaman event Roblox-nya menampilkan siluet tiga pulau baru dan menyebut Admin Abuse (AA)."],
      en: ["The Huge Content Update arrives on 2 January, 15:00 UTC", "Its Roblox event page shows the outlines of three new islands and mentions an Admin Abuse (AA)."],
    },
  ],
  ejaan: [
    { kode: "5MVISITS8", id: "angka di belakangnya cuma 8. Kode 1MVISITS87 berakhir 87", en: "it ends in just 8. The code 1MVISITS87 ends in 87" },
    { kode: "SCUTE71", id: "SCUTE dari nama studionya, Scute Studios", en: "SCUTE comes from the studio's name, Scute Studios" },
    { kode: "25KLIKES27", id: "LIKES, bukan VISITS, dan berakhir 27", en: "LIKES, not VISITS, and it ends in 27" },
  ],
  ditolak: t(
    "Kotak kodenya ada di menu Shop, bagian bawah. Kalau kode baru ditolak, keluar lalu masuk lagi ke gamenya: developer sendiri menyarankan itu saat membagikan DISCORD31.",
    "The code box is at the bottom of the Shop menu. If a new code is rejected, leave the game and join again: the developer suggested exactly that when sharing DISCORD31.",
  ),
  // Halaman topik di /panduan/<slug>/ (grow-wings-topik.mjs).
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman yang lebih rinci, dengan gambar dari dalam game.", "More detailed pages, with pictures from the game."),
  },
  tabel: [
    {
      judul: t("Semua 20 zona dan stamina yang dibutuhkan", "All 20 zones and the stamina you need"),
      ket: t("Urut dari bawah ke atas. Ini perkiraan pemain. Dengan skill seperti Solar Roc atau Phoenix, kamu bisa sampai dengan stamina lebih rendah.", "From the ground up. These are player estimates. With abilities like Solar Roc or Phoenix you can get there with less."),
      kolom: { id: ["Zona", "Stamina"], en: ["Zone", "Stamina"] },
      data: [["Home Island", "100–500"], ["Meadow Air", "500–1K"], ["Low Breeze", "1K–2K"], ["Puff Layer", "2K–5K"], ["Cloud Sea", "5K–50K"], ["Thunderhead", "50K–100K"], ["High Blue", "100K–500K"], ["Veil Clouds", "500K–1M"], ["Tempest", "1M–5M"], ["Sunspire", "5M–25M"], ["Summit Crown", "25M–80M"], ["Aurora Veil", "80M–200M"], ["Moon Gate", "300M–800M"], ["The Cosmos", "800M–2B"], ["Ascension Altar", "2B"], ["Nebula Drift", "2B–10B"], ["Event Horizon", "10B–15B"], ["Elysium", "15B–20B"], ["The Gates", "20B"], ["Polaris", "50B–200B"], ["Fossil Falls", "200B–400B"], ["Pangaea", "400B–500B"]],
    },
    {
      judul: t("Ascension: biaya, peluang, dan bonus level 1 sampai 14", "Ascension: costs, odds and bonuses for levels 1 to 14"),
      ket: t("Stamina dan Cash yang dikorbankan hilang selamanya, tapi pet dan bonusnya tetap. Level 5 juga memberi 1 slot pen.", "The stamina and Cash you sacrifice are gone for good, but your pets and bonuses stay. Level 5 also adds 1 pen slot."),
      kolom: { id: ["Level", "Stamina", "Cash", "Exalted", "Primordial", "Training", "Feathers offline"], en: ["Level", "Stamina", "Cash", "Exalted", "Primordial", "Training", "Offline feathers"] },
      data: [["1", "1B", "$50T", "1/1000", "–", "+0.5x", "10%"], ["2", "3B", "$200T", "1/667", "–", "+0.75x", "15%"], ["3", "9B", "$800T", "1/455", "–", "+1x", "20%"], ["4", "27B", "$3.2Qa", "1/333", "–", "+1.25x", "25%"], ["5", "81B", "$12.8Qa", "1/250", "–", "+1.5x", "30%"], ["6", "243B", "$51.2Qa", "1/200", "–", "+1.75x", "35%"], ["7", "729B", "$204Qa", "1/167", "–", "+2x", "40%"], ["8", "2.18T", "$819Qa", "1/133", "–", "+2.25x", "40%"], ["9", "4.4T", "$3.27Qi", "1/133", "1/5000", "+2.5x", "40%"], ["10", "8.8T", "$13.1Qi", "1/133", "1/2500", "+2.75x", "40%"], ["11", "17.5T", "$52.4Qi", "1/133", "1/1667", "+3x", "40%"], ["12", "35T", "$210Qi", "1/133", "1/1250", "+3.25x", "40%"], ["13", "70T", "$839Qi", "1/133", "1/1000", "+3.5x", "40%"], ["14", "140T", "$3.36Sx", "1/133", "1/833", "+3.75x", "40%"]],
    },
    {
      judul: t("Luck permanen dari pet Exalted dan Primordial", "Permanent luck from Exalted and Primordial pets"),
      ket: t("Petnya cukup ada di inventory, tidak perlu di pen. Batasnya +100% dari Exalted dan +50% dari Primordial. Kalau petnya dijual, luck-nya ikut hilang.", "The pet only has to be in your inventory, not in your pen. The cap is +100% from Exalted and +50% from Primordial pets. Sell the pet and its luck goes too."),
      kolom: { id: ["Rarity pet", "Exalted", "Primordial"], en: ["Pet rarity", "Exalted", "Primordial"] },
      data: [["Common", "2%", "4%"], ["Uncommon", "2.5%", "5%"], ["Rare", "3%", "6%"], ["Epic", "4%", "8%"], ["Legendary", "5%", "10%"], ["Mythic", "6%", "12%"], ["Cosmic", "7%", "14%"], ["Secret", "8%", "16%"], ["Eternal", "9%", "18%"], ["Divine", "10%", "20%"], ["Ethereal", "12%", "24%"]],
    },
    {
      judul: t("Pet dengan income dasar tertinggi", "Pets with the highest base income"),
      ket: t("Sebelum dikali ukuran dan mutation, per 24 Desember 2026. Pet eksklusif tidak masuk, karena income-nya mengikuti pen tiap pemain.", "Before size and mutation, as of 24 December 2026. Exclusive pets are left out, because their income depends on each player's pen."),
      kolom: { id: ["Pet", "Zona", "Per detik"], en: ["Pet", "Zone", "Per second"] },
      data: [["Emberjaw Rex", "Pangaea", "$8T"], ["Winterfang", "Polaris", "$3.2T"], ["Relic Spinosaur", "Fossil Falls", "$1.8T"], ["Seraph Hydra", "Elysium", "$1.28T"], ["Narwhal", "Polaris", "$800B"]],
    },
    {
      judul: t("Pengali pendapatan tiap mutation", "Income multiplier of every mutation"),
      ket: t("Mutation menambah Cash dari pet di pen. Untuk Molten, satu pemain melihat x5 di layarnya, bukan x4.", "Mutations raise the Cash your pen pets earn. For Molten, one player saw x5 on their screen instead of x4."),
      kolom: { id: ["Mutation", "Pendapatan"], en: ["Mutation", "Income"] },
      data: [["Golden", "x1.5"], ["Shiny", "x1.5"], ["Candy", "x2"], ["Frost", "x2.5"], ["Rainbow", "x3"], ["Aurora", "x3"], ["Molten", "x4"], ["Storm", "x5"], ["Prism", "x5"], ["Candy Cane", "x6"], ["Void", "x8"], ["Celestial", "x15"], ["Exalted", "x50"], ["Primordial", "x100"]],
    },
    {
      judul: t("Pengali pendapatan menurut ukuran pet", "Income multiplier by pet size"),
      ket: t("Ukuran dan mutation berlaku bersama. Kejar pet besar dulu, karena mutation masih bisa diganti dengan Mutation Potion.", "Size and mutation stack. Go for big pets first, because a Mutation Potion can still change the mutation."),
      kolom: { id: ["Ukuran", "Pendapatan"], en: ["Size", "Income"] },
      data: [["Tiny", "< x0.28"], ["Normal", "x0.28–1.86"], ["Big", "x1.86–6.7"], ["Huge", "x6.7–22"], ["Giant", "x22–40"], ["Colossal", "x40–56"], ["Titan", "x56–104"], ["Sky Titan", "x104–238"]],
    },
    {
      judul: t("Semua tahap sayap dan feathers yang dibutuhkan", "Every wing stage and the feathers it costs"),
      ket: t("Totalnya 254.51M feathers. Kolom terakhir adalah jumlah pemain yang punya badge resminya, 21 Desember 2026.", "The total is 254.51M feathers. The last column is how many players own the official badge, 21 December 2026."),
      kolom: { id: ["Sayap", "Feathers", "Pemain"], en: ["Wings", "Feathers", "Players"] },
      data: [["Hatchling", "–", "9.9M"], ["Fledgling", "1", "8.8M"], ["Pinfeather", "6", "7.4M"], ["Fluffwing", "20", "6.6M"], ["Plumed", "100", "5.5M"], ["Bright Plume", "900", "3.6M"], ["Royal Plume", "6K", "2.3M"], ["Silver Plume", "22K", "1.5M"], ["Radiant Plume", "70K", "975K"], ["Golden Plume", "180K", "618K"], ["Diamond Plume", "380K", "390K"], ["Platinum Plume", "750K", "254K"], ["Prism Plume", "1.4M", "181K"], ["Celestial Plume", "2.5M", "130K"], ["Cosmic Plume", "4.2M", "91K"], ["Nebula Plume", "10M", "55K"], ["Eclipse Plume", "25M", "28K"], ["Elysian Plume", "60M", "13K"], ["Aether Plume", "150M", "2.9K"]],
    },
  ],
  angka: [
    ...topik,
    {
      judul: t("Yang paling sering ditanyakan pemain", "What players ask most"),
      ket: t("Jawaban singkat per 29 Desember 2026. Halaman topiknya berisi penjelasan lengkap.", "Short answers as of 29 December 2026. The topic pages have the full explanation."),
      baris: [
        { nama: t("Pet apa yang dipilih di Christmas Wish?", "Which pet should I pick with my Christmas Wish?"), kelas: "christmas-wish", id: "Patokan kami: Christmas Star kalau rata-rata income pet di pen-mu di atas 8T. Di bawah itu, Emberjaw Rex.", en: "Our rule of thumb: Christmas Star if the pets in your pen average above 8T. Below that, Emberjaw Rex." },
        { nama: t("Bagaimana mendapat luck terbesar?", "How do I get the most luck?"), kelas: "luck-stacking", id: "Tumpuk Galaxy Dragon, Mimic, Christmas Star, dan Emberjaw Rex. Totalnya sampai 11x.", en: "Stack Galaxy Dragon, Mimic, Christmas Star and Emberjaw Rex. That adds up to 11x." },
        { nama: t("Apa gunanya Celestial Lóng?", "What does Celestial Lóng do?"), kelas: "luck-stacking", id: "Membuat 5 pet membesar dan mengikutimu selama 20 detik. Ukuran barunya tetap ada.", en: "It makes 5 pets grow and follow you for 20 seconds. They keep their new size." },
        { nama: t("Apakah pet Exalted harus ada di pen?", "Do Exalted pets have to be in the pen?"), kelas: "ascension", id: "Tidak. Luck-nya dihitung selama petnya ada di inventory.", en: "No. Their luck counts as long as they are in your inventory." },
        { nama: t("Kapan mulai Ascension?", "When should I start to ascend?"), kelas: "ascension", id: "Saat staminamu sekitar 2B, walaupun level 1 hanya meminta 1B.", en: "At around 2B stamina, even though level 1 only asks for 1B." },
        { nama: t("Bagaimana menambah stamina?", "How do I get more stamina?"), kelas: "stamina-zones", id: "Isi cabang stamina di skill tree, lalu AFK di Current. Autoclicker tidak diperlukan.", en: "Fill the stamina branches of the skill tree, then go AFK in the Current. You do not need an autoclicker." },
        { nama: t("Kapan pet langka muncul?", "When do rare pets spawn?"), kelas: "best-pets", id: "Langitnya reset tiap 5 menit. Pet Eternal ke atas muncul di semua server bersamaan.", en: "The sky resets every 5 minutes. Eternal pets and above appear on all servers at once." },
      ],
    },
    {
      judul: t("Mutation dan Mutation Potion", "Mutations and Mutation Potions"),
      ket: t("Dari patch notes, daftar kode resminya, dan jawaban pemain di Discord.", "From the official patch notes and code list, and player answers on Discord."),
      baris: [
        { nama: t("Kode", "Codes"), id: "MIRACLE5 memberi 2. ENCHANT71 dan SHIMMER22 masing-masing 1.", en: "MIRACLE5 gives 2. ENCHANT71 and SHIMMER22 give 1 each." },
        { nama: t("Lengkapi satu zona", "Complete a zone"), id: "Temukan semua pet di satu zona, dan kamu dapat 1.", en: "Find every pet in a zone and you get 1." },
        { nama: "Time Trial", id: "Pemain tercepat di 20 ring The Gates mendapat 1. Lintasannya ganti tiap 3 hari.", en: "The fastest player through the 20 rings at The Gates wins 1. The course changes every 3 days." },
        { nama: t("Kapan memakainya", "When to use one"), id: "Potion mengganti mutation yang sudah ada dengan mutation acak, jadi pakai di pet yang belum punya mutation bagus. Skill petnya tidak berubah.", en: "The potion replaces the current mutation with a random one, so use it on a pet without a good mutation. The pet keeps its ability.",
          foto: [g("menu-mutation-potion", "Pilih petnya, lalu tekan Use Potion.", "Pick a pet, then press Use Potion.")] },
        { nama: t("Peluang tiap mutation", "The odds of each mutation"), id: "Daftar di dalam game ini diposting pemain pada 16 Desember. Golden dan Shiny paling sering, 16%, sedangkan Celestial hanya 1%. Jumlahnya sekitar 100%, jadi ini tampaknya pembagian saat petmu mendapat mutation, bukan peluang tiap tangkapan. Exalted dan Primordial butuh Ascension.", en: "A player posted this in-game list on 16 December. Golden and Shiny are the most common at 16%, and Celestial is only 1%. They add up to about 100%, so this looks like the split when a pet gets a mutation, not the chance per catch. Exalted and Primordial need Ascension.",
          foto: [g("peluang-mutation", "Dari kiri: Golden, Shiny, Candy, Frost, Rainbow, Aurora, Molten, Storm, Prism, Void, Celestial, Exalted, Primordial.", "From the left: Golden, Shiny, Candy, Frost, Rainbow, Aurora, Molten, Storm, Prism, Void, Celestial, Exalted, Primordial.")] },
        { nama: t("Dua mutation sekaligus", "Two mutations at once"), id: "Bisa, tetapi hanya kalau petnya sudah punya mutation saat masih liar, misalnya Golden atau Rainbow, lalu mendapat satu lagi di pen. Potion tidak bisa menambah mutation kedua.", en: "It can happen, but only when the wild pet already has a mutation, such as Golden or Rainbow, and gains another in your pen. A potion cannot add a second one." },
      ],
    },
    {
      judul: t("Skill pet: Pangaea sampai The Cosmos", "Pet abilities: Pangaea to The Cosmos"),
      ket: KET_SKILL,
      baris: [
        p("Emberjaw Rex (Pangaea)", "Apex Hunt: tiap pet yang kamu tangkap menambah speed dan luck, sampai 4x luck.", "Apex Hunt: every pet you catch adds speed and luck, up to 4x luck."),
        p("Obsidian Ankylosaur (Pangaea)", "Fault Line: kamu dan pemain di dekatmu naik 50% lebih cepat selama 12 detik.", "Fault Line: you and nearby players climb 50% faster for 12 seconds."),
        p("Meganeura (Pangaea)", "Snap Turn: belok seketika selama 8 detik, dengan rem 2x lebih kuat.", "Snap Turn: instant turns for 8 seconds, with 2x braking."),
        p("Relic Spinosaur (Fossil Falls)", "Fossil Echo: tandai satu tempat, lalu kembali ke sana dalam 20 detik.", "Fossil Echo: mark a spot, then snap back to it within 20 seconds."),
        p("Amber Raptor (Fossil Falls)", "Amber Trap: membekukan pet liar terbaik selama 5 detik.", "Amber Trap: freezes the best wild pet for 5 seconds."),
        p("Glyptodon (Fossil Falls)", "Shell Lock: menahan satu serangan yang bisa menjatuhkan petmu (90 detik).", "Shell Lock: blocks the next hit that would knock your pet loose (90 seconds)."),
        p("Winterfang (Polaris)", "Hunter's Vision: kecepatan 3x selama 60 detik dengan setengah stamina, dan semua pet di zona itu terlihat.", "Hunter's Vision: 3x speed for 60 seconds at half stamina, and you see every pet in the zone."),
        p("Narwhal (Polaris)", "Deep Dive: menukik 2x lebih cepat selama 30 detik tanpa memakai stamina.", "Deep Dive: dive 2x faster for 30 seconds without using stamina."),
        p("Glacier Bear (Polaris)", "Chill Out: cooldown semua skill 50% lebih singkat selama 5 menit.", "Chill Out: all ability cooldowns are 50% shorter for 5 minutes."),
        p("Frost Owl (Polaris)", "Frost Touch: peluang 10% mutation Frost untuk pet yang kamu bawa pulang.", "Frost Touch: a 10% chance of the Frost mutation on pets you bring home."),
        p("Seraph Hydra (Elysium)", "Spirit Form: melayang 20 detik dengan setengah stamina, plus luck 2x.", "Spirit Form: float for 20 seconds at half stamina, plus 2x luck."),
        p("Angel Bunny (Elysium)", "Cloud Hop: membuat awan untuk tempat istirahat.", "Cloud Hop: makes a cloud to rest on."),
        p("Peryton (Elysium)", "Guardian's Wake: pemain di belakangmu memakai stamina 30% lebih sedikit.", "Guardian's Wake: players behind you use 30% less stamina."),
        p("Singularity Scorpion (Event Horizon)", "Wormhole: pindah langsung ke pulau tertinggimu.", "Wormhole: warp to your highest island."),
        p("Mimic (Event Horizon)", "Mystery Chest: satu buff 2x acak (luck, cash, feathers, atau training) selama 5 menit.", "Mystery Chest: a random 2x buff (luck, cash, feathers or training) for 5 minutes."),
        p("Nebula Leviathan (Nebula Drift)", "Leviathan's Maw: menelan 3 pet di dekatmu.", "Leviathan's Maw: swallows 3 nearby pets."),
        p("Galaxy Dragon (The Cosmos)", "Supernova: luck 3x selama 10 menit.", "Supernova: 3x luck for 10 minutes."),
        p("Starfall Kitsune (The Cosmos)", "Wishing Star: sebuah bintang berubah jadi pet yang hanya bisa kamu tangkap.", "Wishing Star: a star becomes a pet only you can catch."),
      ],
    },
    {
      judul: t("Skill pet: Moon Gate sampai Tempest", "Pet abilities: Moon Gate to Tempest"),
      ket: KET_SKILL,
      baris: [
        p("Moon Wyrm (Moon Gate)", "Moon Gate: mengirim pulang pet yang sedang kamu bawa.", "Moon Gate: sends the pets you are carrying home."),
        p("Fenrir (Moon Gate)", "Long Claws: jangkauan tangkap +8 studs selama 12 detik.", "Long Claws: +8 studs of catch reach for 12 seconds."),
        p("Borealis Stag (Aurora Veil)", "Aurora Surge: mengisi 40% stamina untuk semua.", "Aurora Surge: refills 40% stamina for everyone."),
        p("Prism Peacock (Aurora Veil)", "Prism Sight: melihat ukuran dan mutation pet di dekatmu.", "Prism Sight: see the size and mutation of nearby pets."),
        p("Celestial Lóng (Summit Crown)", "Celestial Bond: 5 pet membesar dan mengikutimu selama 20 detik.", "Celestial Bond: 5 pets grow and follow you for 20 seconds."),
        p("Solar Roc (Summit Crown)", "Sunburst: kecepatan 2x selama 15 detik, tanpa memakai stamina sampai pulau tertinggimu.", "Sunburst: 2x speed for 15 seconds, with no stamina cost up to your highest island."),
        p("Phoenix (Sunspire)", "Blaze: melesat sangat kencang selama 1 detik, tapi tidak bisa belok.", "Blaze: a huge 1-second speed burst, but you cannot steer."),
        p("Sun Drake (Sunspire)", "Solar Flare: membakar 1% feathers untuk kecepatan mendekati Omega selama 20 detik.", "Solar Flare: burns 1% of your feathers for near-Omega speed for 20 seconds."),
        p("Dragon (Tempest)", "Dragon Luck: luck 2x untuk pet yang kamu bawa pulang.", "Dragon Luck: 2x luck on pets you bring home."),
        p("Void Raven (Tempest)", "Shadow Blink: teleport jauh ke depan.", "Shadow Blink: teleport far forward."),
        p("Megalodon (Tempest)", "Torpedo: melesat, lalu menukik 2x lebih cepat selama 6 detik.", "Torpedo: dash, then dive 2x as fast for 6 seconds."),
      ],
    },
    {
      judul: t("Skill pet: Veil Clouds sampai Meadow Air", "Pet abilities: Veil Clouds to Meadow Air"),
      ket: KET_SKILL,
      baris: [
        p("Moon Moth (Veil Clouds)", "Moonglow: memancing pet di sekitar supaya mendekat.", "Moonglow: lures nearby pets to you."),
        p("Baku (Veil Clouds)", "Daydream: kalau staminamu habis, kamu terbang gratis 8 detik (tiap 3 menit).", "Daydream: when you run out of stamina, you fly free for 8 seconds (every 3 minutes)."),
        p("Pegasus (High Blue)", "Homeward Gallop: terbang pulang dengan sangat cepat.", "Homeward Gallop: fly home super fast."),
        p("Cockatrice (High Blue)", "Wake-Up Call: menyalakan suar, dan semua pemain terbang 30% lebih cepat ke arahnya.", "Wake-Up Call: sets off a flare, and everyone flies 30% faster towards it."),
        p("Eagle (Thunderhead)", "Updraft: melesat lurus ke atas.", "Updraft: burst straight up."),
        p("Thunder Bat (Thunderhead)", "Static Shock: seranganmu menguras 25% stamina.", "Static Shock: your attacks drain 25% stamina."),
        p("Feathered Serpent (Thunderhead)", "Wind Trail: meninggalkan jalur angin di belakangmu.", "Wind Trail: leaves a wind current behind you."),
        p("Raiju (Thunderhead)", "Thunder Ascent: naik gratis selama 6 detik ke arah pulau tertinggi.", "Thunder Ascent: a free 6-second climb to the highest island."),
        p("Sky Whale (Cloud Sea)", "Big Gulp: membawa 1 pet tambahan, selalu aktif.", "Big Gulp: carry 1 extra pet, always on."),
        p("Cloud Sheep (Puff Layer)", "Lullaby: pet di dekatmu tertidur dan pelan-pelan membesar.", "Lullaby: nearby pets fall asleep and slowly grow."),
        p("Owl (Puff Layer)", "Night Eyes: melihat pet di sekitar dan menemukan yang paling langka.", "Night Eyes: see nearby pets and find the rarest."),
        p("Paper Crane (Low Breeze)", "Paper Plane: terbang gratis selama 6 detik.", "Paper Plane: fly free for 6 seconds."),
        p("Flying Pig (Meadow Air)", "Truffle Sniff: menemukan pet terlangka dari jauh.", "Truffle Sniff: find the rarest pet from far away."),
      ],
    },
    {
      judul: t("Skill pet: event Natal dan pet rahasia", "Pet abilities: Christmas event and secret pets"),
      ket: KET_SKILL,
      baris: [
        p("Christmas Star", "Wish Upon a Star: +1 luck selama 4 menit, jadi 2x kalau tanpa buff lain.", "Wish Upon a Star: +1 luck for 4 minutes, which is 2x with no other buff."),
        p("Ornament Drake", "Fairy Lights: pet di dekatmu menyala, lengkap dengan ukuran dan mutation-nya.", "Fairy Lights: nearby pets light up with their size and mutation."),
        p("Nutcracker Gryphon", "Toy Soldier March: pulang tanpa memakai stamina.", "Toy Soldier March: a free march home."),
        p("Thunderhawk", "Thunderbolt: menyambar ke pet terdekat dan langsung menangkapnya.", "Thunderbolt: zaps to the nearest pet and grabs it."),
        p("Cyclone Wyvern", "Eye of the Storm: perisai 8 detik yang meniup mundur penyerang.", "Eye of the Storm: an 8-second shield that blows attackers back."),
        p("Baby Penguin", "Feather Finder: Call Feathers 20% lebih sering jatuh.", "Feather Finder: Call Feathers drop 20% more often."),
        p("Yule Elk", "Yuletide Gift: mengisi 50% stamina untuk semua di dekatmu, lalu terbang 30% lebih hemat selama 20 detik.", "Yuletide Gift: refills 50% stamina for everyone near you, then flying is 30% cheaper for 20 seconds."),
        p("Northstar Owl", "Frost Touch: peluang 10% mutation Frost untuk tiap pet yang kamu bawa pulang.", "Frost Touch: a 10% chance of the Frost mutation on every pet you bring home."),
        p("Holly Fox", "Snack Time: mengisi 20% sampai 100% stamina, acak.", "Snack Time: refills 20% to 100% stamina, at random."),
        p("Chimera", "Serpent Strike: mengambil sampai 3 pet di dekatmu.", "Serpent Strike: snatches up to 3 nearby pets."),
        p("Muskox", "Polar Pulse: mengisi 35% stamina untuk semua di dekatmu.", "Polar Pulse: refills 35% stamina for everyone near you."),
        p("Otter", "Pearl Dive: menukik 2x lebih cepat selama 25 detik tanpa memakai stamina.", "Pearl Dive: dive 2x faster for 25 seconds without using stamina."),
        p("Sphinx", "Pharaoh's Fortune: satu buff 2x acak selama 4 menit.", "Pharaoh's Fortune: a random 2x buff for 4 minutes."),
      ],
    },
  ],
  lain: [
    {
      id: ["Latihan stamina tanpa autoclicker", "Sejak patch 22 Desember, kamu tidak dikeluarkan karena AFK saat berlatih di Current. Developer menulis autoclicker tidak diperlukan lagi."],
      en: ["Train stamina without an autoclicker", "Since the 22 December patch, you are not kicked for being AFK while you train in the Current. The developer says there is no need for autoclickers now."],
    },
    {
      id: ["Growth stage memberi boost training permanen", "Berlaku sejak patch 22 Desember. Tujuannya membantu midgame dan meringankan grind Ascension. Developer tidak menyebut besar boost-nya."],
      en: ["Growth stages give permanent training boosts", "New in the 22 December patch, to help with the midgame and lessen the Ascension grind. The developer does not say how big the boosts are."],
    },
    {
      id: ["Simpan kode boost untuk saat yang tepat", "Sebagian besar kodenya memberi boost 15 sampai 30 menit. Tukarkan saat kamu siap bermain lama. Sejak 15 Desember, boost berhenti berjalan kalau koneksimu terputus."],
      en: ["Save boost codes for the right moment", "Most codes give a boost of 15 to 30 minutes. Redeem them when you have time to play. Since 15 December, boosts stop running if you get disconnected."],
    },
    {
      id: ["Tidak ada trading di game ini", "Developer menegaskan stafnya tidak pernah meminta password atau menawarkan Robux gratis. Laporkan siapa pun yang melakukannya."],
      en: ["This game has no trading", "The developer says staff will never ask for your password or offer free Robux. Report anyone who does."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/grow-wings",
    id: ["Dirangkum dari patch notes dan pengumuman di", "Discord resmi Grow Wings!"],
    en: ["Summarised from the patch notes and announcements on the", "official Grow Wings! Discord"],
  },
  update: [
    { waktu: "2026-12-29T05:07:00Z", kode: [], url: "https://discord.com/channels/1577257228296003614/1579072736557408336/1587336440063201370",
      gambar: { src: "/assets/catatan/grow-wings/huge-content-update.webp", lebar: 768, tinggi: 432, id: "Gambar resmi Huge Content Update: siluet tiga pulau, seekor naga, burung bangau, dan kupu-kupu", en: "Official Huge Content Update artwork: the outlines of three islands, a dragon, a crane and a butterfly" },
      id: ["Bocoran Huge Content Update", "Developer membagikan dua gambar, salah satunya zona baru dengan gunung berkabut. Halaman event Roblox-nya menjadwalkan update ini pada 2 Januari."],
      en: ["Huge Content Update preview", "The developer shared two pictures, one of them a new zone with misty mountains. The Roblox event page lists the update for 2 January."] },
    { waktu: "2026-12-22T22:26:00Z", kode: ["SKYHIGH59"], url: "https://discord.com/channels/1577257228296003614/1579072736557408336/1585060859670167564",
      id: ["Patch 10 ribu anggota Discord", "Growth stage memberi boost training permanen, dan latihan di Current tidak butuh autoclicker lagi."],
      en: ["The 10K Discord members patch", "Growth stages give permanent training boosts, and training in the Current no longer needs an autoclicker."],
      rincian: {
        id: ["Growth stage: boost training permanen, untuk membantu midgame dan meringankan grind Ascension", "Current: tidak ada AFK kick lagi", "Feathers: fitur baru \"Call feather merging\", tanpa penjelasan lebih lanjut dari developer", "Pet eksklusif: skala kekuatannya dirombak lagi"],
        en: ["Growth stages: permanent training boosts, to help with the midgame and lessen the Ascension grind", "The Current: no more AFK kicks", "Feathers: a new \"Call feather merging\" feature, which the developer does not explain further", "Exclusives: their scaling was reworked again"],
      } },
    { waktu: "2026-12-20T14:35:00Z", kode: ["5MVISITS8", "25KLIKES27", "SNOWFALL55", "1MVISITS87", "SCUTE71"],
      id: ["Daftar 14 kode diperbarui", "Developer merapikan daftar kodenya di Discord. Lima di antaranya tidak punya pengumuman sendiri."],
      en: ["The list of 14 codes was updated", "The developer tidied up the code list on Discord. Five of them never had their own announcement."] },
    { waktu: "2026-12-19T17:53:00Z", kode: ["THANKYOU78"],
      id: ["Pet Natal akan diseimbangkan", "Pet eksklusifnya terlalu kuat, jadi kekuatannya nanti mengikuti progres pemain. Pet yang sudah kamu punya tidak berubah."],
      en: ["Christmas pets to be rebalanced", "The exclusive pets were too strong, so they will scale with each player's progress. Pets you already own do not change."] },
    { waktu: "2026-12-19T15:00:00Z", besar: true, kode: ["SHIMMER22", "ENCHANT71"],
      id: ["Christmas Update", "Dua zona baru, Christmas Island, dan tahap sayap ke-19, dibuka dengan Admin Abuse."],
      en: ["Christmas Update", "Two new zones, Christmas Island and a 19th wing stage, opening with an Admin Abuse."],
      rincian: {
        id: ["Zona: Fossil Falls dan Pangaea", "Pet: Emberjaw Rex, Ethereal baru (Ember T-Rex di patch notes)", "Christmas Island: tukar Ornaments dengan pet eksklusif, atau kumpulkan 3000 untuk satu Wish", "Sayap: tahap baru, Aether", "Trampolin: pilih tujuanmu sebelum melompat", "Pet yang dibawa: pilih mana yang mau dilepas", "Menu: tab Items untuk potion, serta pencarian dan favorit untuk sayap"],
        en: ["Zones: Fossil Falls and Pangaea", "Pet: Emberjaw Rex, a new Ethereal (Ember T-Rex in the patch notes)", "Christmas Island: trade Ornaments for exclusive pets, or save 3000 for a Wish", "Wings: a new stage, Aether", "Trampoline: choose where to go before you jump", "Carried pets: pick which one to drop", "Menus: an Items tab for potions, plus search and favorites for wings"],
      } },
    { waktu: "2026-12-16T04:54:00Z", kode: ["MIRACLE5"],
      id: ["Ethereal pertama di Polaris", "Penyimpanan pet bisa diperbesar dengan Cash, dan item di Shop bisa dihadiahkan ke pemain lain."],
      en: ["Polaris gets its first Ethereal", "You can expand pet storage with Cash and gift Shop items to other players."],
      rincian: {
        id: ["Trampolin: bisa di-upgrade sampai Elysium", "Bulk Sell: sekarang termasuk pet Cosmic", "Discord: channel notifikasi untuk pet langka dan mutation"],
        en: ["Trampoline: can be upgraded up to Elysium", "Bulk Sell: now includes Cosmic pets", "Discord: a channel that alerts you to rare pets and mutations"],
      } },
    { waktu: "2026-12-15T03:00:00Z", besar: true, kode: ["50KLIKES56"],
      id: ["Pet unik di tiap zona", "26 pet baru. Lengkapi satu zona untuk 1 Mutation Potion gratis."],
      en: ["Unique pets in every zone", "26 new pets. Complete a zone for 1 free Mutation Potion."],
      rincian: {
        id: ["Musik: tiap zona punya suasananya sendiri", "Boost: tidak berkurang saat koneksimu terputus", "Tampilan: cahaya yang terlalu silau diperbaiki", "Performa: lebih ringan, dengan anti-cheat lebih kuat"],
        en: ["Music: every zone has its own mood", "Boosts: they do not run down while you are disconnected", "Visuals: the glare from the lighting was fixed", "Performance: lighter, with a stronger anti-cheat"],
      } },
    { waktu: "2026-12-12T17:00:00Z", besar: true, kode: ["SORRY83"],
      id: ["Frost Update", "Zona ke-17, Polaris, terbuka di atas The Gates."],
      en: ["Frost Update", "Zone 17, Polaris, opens above The Gates."],
      rincian: {
        id: ["Pet: Woolly Mammoth, Baby Penguin, Holly Fox, Glacier Bear, Frost Owl, dan Narwhal", "Upgrade: 8 upgrade Polar baru, termasuk cabang Glacier", "Santa Potion: memberi topi Santa ke pet mana pun", "Pet Giant dan Titan: bisa ditangkap dari bagian tubuh mana saja", "HP: jauh lebih lancar, dan Low Graphics menyala sendiri saat lag", "Tutorial: tidak lagi macet"],
        en: ["Pets: Woolly Mammoth, Baby Penguin, Holly Fox, Glacier Bear, Frost Owl and Narwhal", "Upgrades: 8 new Polar upgrades, including a Glacier branch", "Santa Potion: gives any pet a Santa hat", "Giant and Titan pets: can be caught by touching any part of them", "Phones: much smoother, and Low Graphics turns on by itself when the game lags", "Tutorial: no longer gets stuck"],
      } },
    { waktu: "2026-12-11T10:14:00Z", kode: ["WINGS5"],
      id: ["Channel bahasa baru di Discord", "Ada ruang obrolan Spanyol, Portugis, dan Filipina."],
      en: ["New language channels on Discord", "Spanish, Portuguese and Filipino chats opened."] },
    { waktu: "2026-12-09T08:19:00Z", kode: ["DISCORD31"],
      id: ["Kode terima kasih untuk anggota Discord", "Kalau kodenya ditolak, developer menyarankan masuk ulang ke gamenya."],
      en: ["A thank-you code for Discord members", "If the code is rejected, the developer suggests rejoining the game."] },
    { waktu: "2026-12-08T21:36:00Z", kode: ["SERAPH"],
      id: ["Perbaikan kemunculan pet", "Servernya dinyalakan ulang, dan developer meminta maaf lewat kode."],
      en: ["Pet spawns fixed", "The servers were restarted, and the developer apologised with a code."] },
    { waktu: "2026-12-08T07:39:00Z", besar: true, kode: [],
      id: ["The Gates Update", "Tiga zona baru, 7 pet, rarity Ethereal, dan balapan Time Trial."],
      en: ["The Gates Update", "Three new zones, 7 pets, the Ethereal rarity and the Time Trial race."],
      rincian: {
        id: ["Zona: Nebula Drift, Event Horizon, dan Elysium, dengan The Gates di puncaknya", "Time Trial: lintasan 20 ring, dan yang tercepat mendapat Mutation Potion tiap 3 hari", "Pet: Seraph Hydra, Singularity Scorpion, Nebula Leviathan, Angel Bunny, Halo Lion, Orbit Tortoise, dan Nova Wolf", "Sayap: Nebula Plume, Eclipse Plume, dan Elysian Plume", "Ascension: bonus permanen sampai +3.75x training dan 40% feathers saat offline", "Pet Eternal, Divine, dan Ethereal: muncul di semua server pada saat yang sama", "Favorit: pet yang diberi hati tidak bisa terjual", "Tiny Wings: mengecilkan sayap pemain lain di layarmu"],
        en: ["Zones: Nebula Drift, Event Horizon and Elysium, with The Gates at the top", "Time Trial: a 20-ring course, and the fastest player wins a Mutation Potion every 3 days", "Pets: Seraph Hydra, Singularity Scorpion, Nebula Leviathan, Angel Bunny, Halo Lion, Orbit Tortoise and Nova Wolf", "Wings: Nebula Plume, Eclipse Plume and Elysian Plume", "Ascension: permanent bonuses up to +3.75x training and 40% offline feathers", "Eternal, Divine and Ethereal pets: appear on every server at the same moment", "Favorites: pets with a heart cannot be sold", "Tiny Wings: shrinks other players' wings on your screen"],
      } },
    { waktu: "2026-12-07T00:16:00Z", kode: [],
      id: ["Discord resminya dibuka", "Hubungkan akun Roblox-mu di sana untuk dapat role sesuai tahap sayapmu."],
      en: ["The official Discord opened", "Link your Roblox account there to get a role for your wing stage."] },
    { waktu: "2026-12-06T01:00:00Z", kode: [],
      id: ["Admin Abuse", "Event satu jam sebagai ucapan terima kasih ke pemain."],
      en: ["Admin Abuse", "A one-hour event to give back to the players."] },
    { waktu: "2026-11-07T22:03:00Z", kode: [],
      id: ["Gamenya dibuat", "Tanggal ini dari halaman Roblox-nya."],
      en: ["The game was created", "This date comes from its Roblox page."] },
  ],
};
