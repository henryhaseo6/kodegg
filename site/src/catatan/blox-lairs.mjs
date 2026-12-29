// Halaman topik Blox Fruits: Lairs dan Fruit Shards. Halaman lainnya di blox-topik.mjs. Aturan dasarnya dari catatan Update 31 (#game-updates, 24 Des 2026 15.53 UTC) dan patch
// "NEW SERVERS" (25 Des 2026 21.35 UTC). Jenis pintu, ciri Dragon dan Venom lair, warna dan jumlah shard, serta perbandingan form = laporan
// pemain di #game-discussion dan #general Discord resminya, 27 sampai 29 Des 2026, dan halamannya menyebut begitu. Peluang tidak pernah diumumkan.
// Batas rank, akhir run, nama bos, dan uang = Blox Fruits Wiki di Fandom (wiki komunitas, API-nya, 29 Des 2026).
// Tidak ditulis: harga Robux, Chromatic Gacha Box, jasa berbayar pemain, dan tier list buah (pendapatnya saling bertentangan).
// Tak ada yang diuji di dalam game.
import { foto, halaman } from "./blox-topik.mjs";
const n = (id, en) => ({ id, en });

const lairs = {
  judul: n("Lairs dan Fruit Shards", "Lairs and Fruit Shards"),
  ket: n(
    "Aturan dasarnya dari catatan Update 31 dan patch Hari Natal. Batas rank dan nama bos dari wiki komunitas, sisanya laporan pemain di Discord resminya, 27 sampai 29 Desember 2026.",
    "The basic rules come from the Update 31 notes and the Christmas Day patch. Rank limits and boss names come from the community wiki, the rest are player reports from the official Discord, 27 to 29 December 2026.",
  ),
  baris: [
    { nama: n("Apa itu lair", "What a lair is"),
      id: "Lair adalah pulau dengan tantangan PvE berwaktu untuk 1 sampai 4 pemain, yang muncul saat kamu berlayar di Third Sea. Banyak pemain masih menyebutnya dungeon.",
      en: "A lair is an island with a timed PvE challenge for 1 to 4 players that appears while you sail the Third Sea. Many players still call it a dungeon.",
      butir: {
        id: ["Kalahkan musuh untuk mendapat kunci, lalu lawan bos terakhirnya.", "Hadiahnya beberapa macam, termasuk Relics dan Fruit Shards.", "Makin cepat selesai, makin tinggi rank dan makin bagus hadiahnya.", "Sejak patch Hari Natal, semua orang di pulau yang sama jadi sekutu."],
        en: ["Defeat enemies to get keys, then fight the final boss.", "You get several rewards, including Relics and Fruit Shards.", "The faster you finish, the higher your rank and the better the rewards.", "Since the Christmas Day patch, everyone on the same island is allied."],
      },
      foto: [foto("pintu-lair", "Pintu masuk berbentuk tengkorak. Gambar resmi dari Blox Bulletin #027", "A skull-shaped entrance. Official art from Blox Bulletin #027")] },
    { nama: n("Cara menemukan lair", "How to find a lair"),
      id: "Kemunculannya acak, seperti sea event lain. Lamanya sangat beragam: ada yang bertemu dalam 5 menit, ada yang berlayar berjam-jam.",
      en: "They spawn at random, like other sea events. The wait varies a lot: some players meet one within 5 minutes, others sail for hours.",
      butir: {
        id: ["Berlayarlah di Danger Level 6. Menurut wiki komunitas, lair muncul di sana.", "Beberapa pemain menyarankan berlayar sampai ujung laut lalu berbalik. Satu orang balik sampai Danger Level 5, yang lain tetap di Danger Level 6. Ini belum terbukti.", "Lair juga muncul saat kamu berlayar sendirian.", "Untuk kapal, Miracle disukai karena kecil dan mudah menghindar, sedangkan Sentinel muat lebih banyak orang."],
        en: ["Sail in Danger Level 6. The community wiki says lairs appear there.", "Some players suggest sailing to the edge of the sea and turning back. One goes back to Danger Level 5, another stays in Danger Level 6. This is not proven.", "Lairs also spawn when you sail alone.", "For boats, players like the Miracle because it is small and dodges well, while the Sentinel carries more people."],
      } },
    { nama: n("Empat pintu dan bosnya", "The four entrances and their bosses"),
      id: "Nama pintunya memberi tahu bos mana yang mungkin ada di dalam. Prismatic shard hanya cocok untuk buah bosnya, jadi lewati pintu yang tidak kamu butuhkan.",
      en: "The name of the entrance tells you which bosses can be inside. A prismatic shard only fits the fruit of that boss, so skip the entrances you do not need.",
      butir: {
        id: ["Burning Entrance: The Ashen Tyrant (Flame), dengan peluang kecil menjadi Aetherion (Dragon).", "Demonic Entrance: The Abyss Walker (Dark) atau The Silent Martyr (Pain), dengan peluang kecil menjadi Noxious (Venom).", "Skyward Entrance: The Fallen Seraph (Light) atau Terror of the Skies (Eagle).", "Crystal Entrance: The Frost Warden (Ice)."],
        en: ["Burning Entrance: The Ashen Tyrant (Flame), with a small chance of Aetherion (Dragon).", "Demonic Entrance: The Abyss Walker (Dark) or The Silent Martyr (Pain), with a small chance of Noxious (Venom).", "Skyward Entrance: The Fallen Seraph (Light) or Terror of the Skies (Eagle).", "Crystal Entrance: The Frost Warden (Ice)."],
      } },
    { nama: n("Menyelesaikan lair, langkah demi langkah", "Clearing a lair, step by step"),
      id: "Urutannya sama di semua lair.",
      en: "The order is the same in every lair.",
      langkah: {
        id: ["Pakai dulu buah yang mau kamu upgrade, karena shard masuk ke buah yang sedang dipakai.", "Mendarat di pulau, sentuh Dark Mirror di tengah, dan kalahkan klon dirimu. Tiap pemain di sana mendapat klonnya sendiri.", "Masuk lewat portal yang terbuka. Waktunya mulai berjalan saat kamu masuk.", "Bersihkan ruangan sampai mendapat 2 kunci. Kunci berlaku untuk seluruh kelompok, jadi kalian bisa berpencar.", "Buka pintu bos dan kalahkan bosnya sebelum waktu habis."],
        en: ["Equip the fruit you want to upgrade first, because shards go into the fruit you are using.", "Land on the island, use the Dark Mirror in the middle and defeat the clone of yourself. Every player there gets their own clone.", "Go through the portal that opens. The timer starts when you enter.", "Clear rooms until you have 2 keys. Keys count for the whole party, so you can split up.", "Open the boss door and defeat the boss before time runs out."],
      } },
    { nama: n("Batas waktu tiap rank", "Time limits for each rank"),
      id: "Semua run dimulai di rank S, lalu turun seiring waktu habis. Dengan lebih banyak pemain, waktunya lebih pendek. Batas menurut wiki komunitas:",
      en: "Every run starts at S rank and drops as time runs down. With more players, the timer is shorter. The limits according to the community wiki:",
      butir: {
        id: ["S: sisa waktu lebih dari 60%, hadiah 2x.", "A: 40% sampai 60%, hadiah 1,5x.", "B: 20% sampai 40%, hadiah 1,25x.", "C: kurang dari 20%, hadiah 1x.", "Rank S sendirian bisa. Seorang pemain mendapatkannya dengan mencari dan memasang dua kunci dulu, baru membersihkan ruangan lain. Menurut dua pemain, waktu berhenti setelah kedua kunci terpasang."],
        en: ["S: more than 60% of the time left, 2x rewards.", "A: 40% to 60%, 1.5x rewards.", "B: 20% to 40%, 1.25x rewards.", "C: less than 20%, 1x rewards.", "An S rank is possible alone. One player got it by finding and placing both keys first and clearing the other rooms after. Two players say the timer stops once both keys are in."],
      } },
    { nama: n("Nyawa cadangan dan campfire", "Spare life and campfire"),
      id: "Kamu punya satu nyawa cadangan di tiap lair.",
      en: "You have one spare life in each lair.",
      butir: {
        id: ["Mati pertama kali mengembalikanmu ke ruang pertama, dan ikon hatimu menjadi hitam.", "Berdiri di dekat campfire di ruang pertama memulihkan health lebih cepat.", "Chef bisa memasak di campfire yang sama.", "Menurut beberapa pemain, Venom lair punya lorong bercabang dan banyak musuh, jadi simpan nyawamu di sana."],
        en: ["Your first death sends you back to the first room and turns your heart icon black.", "Standing by the campfire in the first room restores health faster.", "A Chef can cook at the same campfire.", "Players say the Venom lair has branching corridors and a lot of enemies, so save your life there."],
      } },
    { nama: n("Cara mendapat Dragon lair", "How to get the Dragon lair"),
      id: "Cari Burning Entrance dan kalahkan klonmu. Saat itulah pulaunya bisa berubah.",
      en: "Look for a Burning Entrance and defeat your clone. That is the moment the island can change.",
      butir: {
        id: ["Gerbang bersayap berbentuk V atau berlian: ini Dragon lair.", "Portal bulat yang muncul dari tanah: ini Flame lair biasa.", "Kalau tidak berubah setelah klon kalah, pulaunya juga tidak akan berubah setelah bosnya kalah.", "Peluangnya tidak diumumkan. Seorang pemain mendapatkannya setelah 15 Flame lair, yang lain belum juga setelah 80.", "Wiki komunitas menyebut perubahannya bisa terjadi kalau ada pemain yang masuk dengan salah satu buah lair itu. Tapi seorang pemain menemukannya sambil memakai Light. Pakai Dragon sebelum masuk portal. Menurut pemain, buah tidak bisa diganti di dalam lair, dan Prismatic shard hanya jatuh kalau buahmu sama dengan buah bosnya."],
        en: ["A winged gate shaped like a V or a diamond: this is the Dragon lair.", "A round portal that rises from the ground: this is a normal Flame lair.", "If nothing changes after the clone, it will not change after the boss either.", "The chance has not been announced. One player got it after 15 Flame lairs, another still had none after 80.", "The community wiki says the change can happen when a player enters with one of that lair's fruits. Still, one player found it while using Light. Equip Dragon before you enter the portal. Players say you cannot switch fruits inside a lair, and the prismatic shard only drops if your fruit matches the boss."],
      } },
    { nama: n("Cara mendapat Venom lair", "How to get the Venom lair"),
      id: "Venom berasal dari Demonic Entrance, pintu yang sering ditemui pemain. Yang langka adalah perubahannya.",
      en: "Venom comes from the Demonic Entrance, which players meet often. The change itself is the rare part.",
      butir: {
        id: ["Pulau berubah bentuk menjadi tengkorak setelah klon kalah: ini Venom lair.", "Kalau tidak berubah, isinya Dark atau Pain.", "Hasilnya sangat acak: seorang pemain butuh 10 Demonic Entrance, yang lain belum dapat setelah 40, dan ada juga yang bertemu 3 Venom lair berturut-turut."],
        en: ["The island morphs into a skull after the clone: this is the Venom lair.", "If it does not change, you get Dark or Pain.", "Results are very random: one player needed 10 Demonic Entrances, another had none after 40, and one met 3 Venom lairs in a row."],
      } },
    { nama: n("Lima warna Fruit Shards", "The five Fruit Shard colors"),
      id: "Tiap warna punya sumber sendiri, jadi lair saja tidak cukup untuk upgrade penuh.",
      en: "Every color has its own source, so lairs alone are not enough for a full upgrade.",
      butir: {
        id: ["Hijau: dari lair. Run cepat sampai bosnya kalah memberi sekitar 300 menurut seorang pemain, dan rank S bisa langsung mengisi penuh. Kamu hanya bisa menyimpan 500 sekaligus.", "Biru: dari lair juga. Batas simpannya 20, dan warna ini biasanya cukup.", "Kuning: dari kapal musuh, terutama ship raid. Pemain belum sepakat kapal kecil mana yang memberi, dan tidak selalu jatuh.", "Oranye: dari Sea Beast, sekitar 5 sampai 15 per ekor menurut seorang pemain. Ini yang paling lama dikumpulkan.", "Prismatic (pelangi): dari bos lair yang sesuai dengan buahmu."],
        en: ["Green: from lairs. A fast run with the boss defeated gives about 300 according to one player, and an S rank can fill you up right away. You can only hold 500 at a time.", "Blue: from lairs too. The cap is 20, and you rarely run short of this color.", "Yellow: from enemy ships, mainly ship raids. Players disagree on which smaller ships drop it, and it is not guaranteed.", "Orange: from Sea Beasts, about 5 to 15 each according to one player. This one takes the longest to collect.", "Prismatic (rainbow): from the lair boss that matches your fruit."],
      } },
    { nama: n("Berapa shard yang dibutuhkan", "How many shards you need"),
      id: "Biayanya dibagi ke banyak upgrade, jadi totalnya boleh melewati batas simpan. Total lengkap tiap buah ada di halaman Skill Trees. Singkatnya, menurut wiki komunitas:",
      en: "The cost is spread over many upgrades, so the total can exceed the cap. The Skill Trees page has the full totals for each fruit. In short, according to the community wiki:",
      butir: {
        id: ["Dragon (North): 816 hijau, 516 kuning, 480 oranye, 24 biru, dan 1 Prismatic.", "Venom lengkap: 3.720 hijau, 840 kuning, 680 oranye, 60 biru, dan 1 Prismatic.", "Hanya Venom Crawler, menurut seorang pemain: 1.360 hijau, 440 oranye, 200 kuning, 22 biru, dan 1 Prismatic."],
        en: ["Dragon (North): 816 green, 516 yellow, 480 orange, 24 blue and 1 prismatic.", "Venom in full: 3,720 green, 840 yellow, 680 orange, 60 blue and 1 prismatic.", "Only the Venom Crawler, according to one player: 1,360 green, 440 orange, 200 yellow, 22 blue and 1 prismatic."],
      } },
    { nama: n("Kenapa shard tidak masuk", "Why you got no shards"),
      id: "Periksa hal ini dulu sebelum mengira gamenya rusak.",
      en: "Check these before you assume the game is broken.",
      butir: {
        id: ["Buah yang kamu pakai harus punya upgrade berbiaya shard: Venom, Dragon, Flame, Ice, Dark, Light, Eagle, atau Pain. Buah lain seperti Buddha tidak menerima apa-apa.", "Shard masuk ke buah yang sedang terpasang. Menurut seorang pemain, kamu tetap boleh menyerang dengan pedang, fighting style, atau gun.", "Shard hijau atau biru sudah penuh.", "Sea Beast dan kapal tidak selalu memberi shard. Menurut seorang pemain, kamu harus memberi sekitar 40% damage ke Sea Beast."],
        en: ["The fruit you use needs an upgrade that costs shards: Venom, Dragon, Flame, Ice, Dark, Light, Eagle or Pain. Other fruits such as Buddha receive nothing.", "Shards go to the fruit you have equipped. One player says you can still attack with swords, fighting styles or guns.", "Your green or blue shards are already full.", "Sea Beasts and ships do not always drop shards. One player adds that you must deal about 40% of the damage to the Sea Beast."],
      } },
    { nama: n("Lawan bos atau pulang lebih awal", "Fight the boss or leave early"),
      id: "Setelah punya 2 kunci, kamu bisa keluar lewat kabut di ruang pertama atau lanjut melawan bosnya. Menurut wiki komunitas, akhirnya menentukan berapa shard yang kamu simpan:",
      en: "Once you have 2 keys, you can leave through the fog in the first room or go on to the boss. According to the community wiki, the ending decides how many shards you keep:",
      butir: {
        id: ["Bos kalah: semua shard, plus hadiah bos dikali rank.", "Keluar lewat kabut: semua shard, tanpa hadiah bos.", "Kalah dari bos atau kehabisan waktu: hanya setengah shard, tanpa hadiah bos.", "Kalau mengejar Prismatic shard, bosnya wajib dikalahkan.", "Seorang pemain di HP melaporkan pilihan keluar di kabut tidak bisa ditekan. Patch 29 Desember tidak menyebut perbaikannya."],
        en: ["Boss defeated: all shards, plus the boss rewards times your rank.", "Leaving through the fog: all shards, no boss rewards.", "Losing to the boss or running out of time: only half the shards, no boss rewards.", "If you want the prismatic shard, you have to defeat the boss.", "One player on mobile reports that the fog exit cannot be tapped. The patch of 29 December does not mention a fix."],
      } },
    { nama: n("Hadiah bos lair", "Lair boss rewards"),
      id: "Angka ini dari wiki komunitas, dan naik mengikuti rank.",
      en: "These numbers come from the community wiki and go up with your rank.",
      butir: {
        id: ["2 relic acak, ditambah isi Relic Chest di dalam lair.", "Uang: 150.000 di rank C, 225.000 di rank A.", "Fragments: 1.250 di rank C, 1.875 di rank A.", "Prismatic shard, kalau buahmu sama dengan buah bosnya.", "Pemain yang tidak memakai salah satu dari 8 buah ber-shard hanya mendapat 50% hadiahnya."],
        en: ["2 random relics, plus what you find in Relic Chests inside the lair.", "Money: 150,000 at C rank, 225,000 at A rank.", "Fragments: 1,250 at C rank, 1,875 at A rank.", "A prismatic shard, if your fruit matches the boss's fruit.", "Players who do not use one of the 8 shard fruits only get 50% of the rewards."],
      } },
    { nama: n("The Silent Martyr dan Last Stand", "The Silent Martyr and Last Stand"),
      id: "Saat bos Pain hampir kalah, health bar-nya terisi lagi dan berubah merah. Jangan memaksakan serangan. Bar itu turun sendiri dalam waktu sedikit di bawah satu menit, dan kamu hanya perlu bertahan sampai kosong.",
      en: "When the Pain boss is almost beaten, its health bar refills and turns red. Do not force your attacks. The bar drains by itself in a little under a minute, and you only have to survive until it is empty." },
    { nama: n("Yang dibuka dengan Fruit Shards", "What Fruit Shards unlock"),
      id: "Shard dipakai di menu Hidden Abilities. Menu itu dibuka lewat Mysterious Scientist di Third Sea atau Awakenings Expert di Second Sea.",
      en: "You spend shards in the Hidden Abilities menu. You open it through the Mysterious Scientist in the Third Sea or the Awakenings Expert in the Second Sea.",
      butir: {
        id: ["Form baru: Dragon (North) dan Venom Crawler. Pemain menyebut Prismatic shard sebagai syarat upgrade terakhir sebuah buah, termasuk dua form ini. Untuk Ice, pendapatnya berbeda.", "Flame, Ice, Dark, dan Light: upgrade buah baru, termasuk elemental meter.", "Eagle dan Pain: Hidden Abilities baru.", "Sebagian upgrade juga meminta tugas. Sejak patch Hari Natal, tugasnya boleh dikerjakan dalam urutan apa pun."],
        en: ["New forms: Dragon (North) and Venom Crawler. Players say the prismatic shard is for a fruit's last upgrade, including these two forms. For Ice, opinions differ.", "Flame, Ice, Dark and Light: new fruit upgrades, including elemental meters.", "Eagle and Pain: new Hidden Abilities.", "Some upgrades also ask for tasks. Since the Christmas Day patch you can do them in any order."],
      } },
    { nama: n("Dragon North, East, atau West", "Dragon North, East or West"),
      id: "Permanent Dragon tetap memberi East dan West, tapi North dibuka terpisah. Menurut pemain, Dragon biasa pun cukup untuk membuka North.",
      en: "Permanent Dragon still gives you East and West, but North is unlocked separately. Players say a normal Dragon is enough to unlock North.",
      butir: {
        id: ["North: tahan banting, serangannya luas, tapi lambat dan mudah kena karena badannya besar. Beberapa skill sulit mengenai lawan di udara.", "West: cepat, paling disukai untuk PvP.", "East: kuat bertahan dan mudah dipakai grinding.", "Sejak patch Hari Natal, North lebih cepat mencapai kecepatan penuh saat terbang lurus atau menanjak.", "Bisa tidaknya kembali ke form lama masih diperdebatkan. Dua pemain bilang cukup mematikan North di menu upgrade, tapi yang lain bilang Dragon tanpa Permanent terkunci di North.", "Beberapa pemain bilang skin Frostbound Dragon langsung membuka form North. Satu pemain membantahnya."],
        en: ["North: tanky with wide attacks, but slow and easy to hit because of its size. Some skills struggle against airborne targets.", "West: fast, the favorite for PvP.", "East: sturdy and easy to grind with.", "Since the Christmas Day patch, North gets up to speed faster when flying level or climbing.", "Players disagree on whether you can return to your old form. Two say you just turn North off in the upgrade menu, but others say a Dragon without Permanent is stuck with North.", "Several players say the Frostbound Dragon skin unlocks the North form right away. One player disagrees."],
      } },
    { nama: n("Venom Hydra atau Crawler", "Venom Hydra or Crawler"),
      id: "Hydra berkepala tiga langsung tersedia, sedangkan Crawler dibuka dengan shard. Pemain belum sepakat mana yang lebih kuat.",
      en: "The three-headed Hydra comes by default, while the Crawler is unlocked with shards. Players do not agree on which is stronger.",
      butir: {
        id: ["Hydra: serangannya luas, sering disarankan untuk sea event dan PvE karena bisa berjalan di atas laut. Geraknya lambat.", "Crawler: sangat cepat dan kuat di darat, tapi tidak bisa berjalan di laut dan kesulitan melawan pemain yang terus terbang.", "Seorang pemain mencatat pertahanan 50% di Hydra dan 35% di Crawler."],
        en: ["Hydra: wide attacks, often suggested for sea events and PvE because it can walk on the sea. It moves slowly.", "Crawler: very fast and strong on the ground, but it cannot walk on the sea and struggles against players who stay in the air.", "One player lists 50% defense for Hydra and 35% for Crawler."],
      } },
    { nama: n("Persiapan: relic dan masakan", "Getting ready: relics and food"),
      id: "Dua hal lain dari Update 31 membuat lair lebih mudah. Keduanya punya halaman sendiri di panduan ini.",
      en: "Two other parts of Update 31 make lairs easier. Both have their own page in this guide.",
      butir: {
        id: ["Relics: 2 bagian Prismatic Genes memberi 7,5% damage dan defense.", "Flank Steak dari Chef: damage bos turun 20% selama 15 menit.", "Cheeseburger dari Chef: 1 revive gratis di dalam lair."],
        en: ["Relics: 2 pieces of Prismatic Genes give 7.5% damage and defense.", "Flank Steak from a Chef: bosses deal 20% less damage for 15 minutes.", "Cheeseburger from a Chef: 1 free revive inside a lair."],
      } },
  ],
};

export const topik = [
  halaman("lairs", "Lairs & Fruit Shards", lairs, {
    judul: n("Lairs dan Fruit Shards Blox Fruits", "Blox Fruits Lairs and Fruit Shards"),
    topik: n("Dragon Lair, Venom Lair & Warna Shard", "Dragon Lair, Venom Lair & Shard Colors"),
    kartu: n("Pintu dan bos, batas rank, dan sumber tiap shard.", "Entrances and bosses, rank limits and shard sources."),
    ringkas: n("Pintu lair dan bosnya, ciri Dragon dan Venom lair, sumber tiap warna shard, serta form North dan Crawler.", "Lair entrances and bosses, signs of the Dragon and Venom lairs, where each shard drops, and North and Crawler."),
    utama: { posisi: 6, id: "Venom Rework. Gambar: Gamer Robot Inc", en: "Venom Rework. Art: Gamer Robot Inc" },
    fakta: [[n("Lokasi", "Where"), n("Third Sea, disarankan Danger Level 6", "Third Sea, Danger Level 6 suggested")], [n("Dragon lair", "Dragon lair"), n("Dari Burning Entrance", "From a Burning Entrance")], [n("Venom lair", "Venom lair"), n("Dari Demonic Entrance", "From a Demonic Entrance")]],
  }),
];
