// Halaman topik Blox Fruits: Lairs dan Fruit Shards. Aturan dasarnya dari catatan Update 31 (#game-updates, 24 Des 2026 15.53 UTC) dan patch
// "NEW SERVERS" (25 Des 2026 21.35 UTC). Jenis pintu, ciri Dragon dan Venom lair, warna dan jumlah shard, serta perbandingan form = laporan
// pemain di #game-discussion dan #general Discord resminya, 27 Des 2026, dan halamannya menyebut begitu. Peluang tidak pernah diumumkan.
// Tidak ditulis: harga Robux, Chromatic Gacha Box, jasa berbayar pemain, dan tier list buah (pendapatnya saling bertentangan).
// Tak ada yang diuji di dalam game.
const n = (id, en) => ({ id, en });
const G = "/assets/catatan/blox-fruits";
const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian, soal: "kelas",
  kelas: { slug, nama, gambar: `${G}/kartu-${slug}.webp`, ...kelas, utama: { src: `${G}/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});

const lairs = {
  judul: n("Lairs dan Fruit Shards", "Lairs and Fruit Shards"),
  ket: n(
    "Aturan dasarnya dari catatan Update 31 dan patch Hari Natal. Jenis pintu, jumlah shard, dan perbandingan form adalah laporan pemain di Discord resminya, 27 Desember 2026.",
    "The basic rules come from the Update 31 notes and the Christmas Day patch. Entrance types, shard amounts and form comparisons are player reports from the official Discord, 27 December 2026.",
  ),
  baris: [
    { nama: n("Apa itu lair", "What a lair is"),
      id: "Lair adalah pulau dengan tantangan PvE berwaktu yang muncul saat kamu berlayar di Third Sea. Banyak pemain masih menyebutnya dungeon.",
      en: "A lair is an island with a timed PvE challenge that appears while you sail the Third Sea. Many players still call it a dungeon.",
      butir: {
        id: ["Kalahkan musuh untuk mendapat kunci, lalu lawan bos terakhirnya.", "Hadiahnya beberapa macam, termasuk Relics dan Fruit Shards.", "Makin cepat selesai, makin tinggi rank dan makin bagus hadiahnya.", "Sejak patch Hari Natal, semua orang di pulau yang sama jadi sekutu."],
        en: ["Defeat enemies to get keys, then fight the final boss.", "You get several rewards, including Relics and Fruit Shards.", "The faster you finish, the higher your rank and the better the rewards.", "Since the Christmas Day patch, everyone on the same island is allied."],
      } },
    { nama: n("Cara menemukan lair", "How to find a lair"),
      id: "Kemunculannya acak, seperti sea event lain. Lamanya sangat beragam: ada yang bertemu dalam 5 menit, ada yang berlayar berjam-jam.",
      en: "They spawn at random, like other sea events. The wait varies a lot: some players meet one within 5 minutes, others sail for hours.",
      butir: {
        id: ["Berlayarlah di Danger Level 6. Ini saran yang paling sering muncul.", "Beberapa pemain menyarankan berlayar sampai ujung laut lalu berbalik. Satu orang balik sampai Danger Level 5, yang lain tetap di Danger Level 6. Ini belum terbukti.", "Lair juga muncul saat kamu berlayar sendirian.", "Untuk kapal, Miracle disukai karena kecil dan mudah menghindar, sedangkan Sentinel muat lebih banyak orang."],
        en: ["Sail in Danger Level 6. This is the advice we saw most often.", "Some players suggest sailing to the edge of the sea and turning back. One goes back to Danger Level 5, another stays in Danger Level 6. This is not proven.", "Lairs also spawn when you sail alone.", "For boats, players like the Miracle because it is small and dodges well, while the Sentinel carries more people."],
      } },
    { nama: n("Empat pintu dan bosnya", "The four entrances and their bosses"),
      id: "Nama pintunya memberi tahu bos mana yang mungkin ada di dalam. Prismatic shard hanya cocok untuk buah bosnya, jadi lewati pintu yang tidak kamu butuhkan.",
      en: "The name of the entrance tells you which bosses can be inside. A prismatic shard only fits the fruit of that boss, so skip the entrances you do not need.",
      butir: {
        id: ["Burning Entrance: Flame, dengan peluang kecil menjadi Dragon.", "Demonic Entrance: Dark, Pain, atau Venom.", "Skyward Entrance: Light atau Eagle.", "Crystal Entrance: Ice."],
        en: ["Burning Entrance: Flame, with a small chance of Dragon.", "Demonic Entrance: Dark, Pain or Venom.", "Skyward Entrance: Light or Eagle.", "Crystal Entrance: Ice."],
      } },
    { nama: n("Menyelesaikan lair, langkah demi langkah", "Clearing a lair, step by step"),
      id: "Urutannya sama di semua lair.",
      en: "The order is the same in every lair.",
      langkah: {
        id: ["Pakai dulu buah yang mau kamu upgrade, karena shard masuk ke buah yang sedang dipakai.", "Mendarat di pulau dan kalahkan klon dirimu yang muncul.", "Masuk lewat portal atau gerbang yang terbuka.", "Kalahkan musuh sampai mendapat 2 kunci. Kunci berasal dari musuh, bukan tergeletak di lantai.", "Buka pintu bos dan kalahkan bosnya sebelum waktu habis."],
        en: ["Equip the fruit you want to upgrade first, because shards go into the fruit you are using.", "Land on the island and defeat the clone of yourself that appears.", "Go through the portal or gate that opens.", "Defeat enemies until you have 2 keys. Keys come from enemies, they do not lie on the floor.", "Open the boss door and defeat the boss before time runs out."],
      } },
    { nama: n("Kunci dan rank", "Keys and rank"),
      id: "Kadang kedua kunci sudah didapat sebelum semua musuh habis, jadi kamu tidak selalu perlu membersihkan seluruh ruangan.",
      en: "Sometimes you have both keys before every enemy is gone, so you do not always need to clear every room.",
      butir: {
        id: ["Venom lair punya beberapa lorong bercabang dan musuhnya lebih banyak. Seorang pemain kehabisan waktu di sana dengan 1 kunci.", "Rank S sendirian sulit: seorang pemain selalu turun ke A saat mencari kunci kedua.", "Relic Mythic pernah didapat dari Flame lair dengan rank S. Belum jelas apakah rank S memang syaratnya."],
        en: ["The Venom lair has several branching corridors and more enemies. One player ran out of time there with 1 key.", "An S rank is hard to get alone: one player always drops to A while looking for the second key.", "A Mythic relic has come from a Flame lair with an S rank. Whether an S rank is required is not clear."],
      } },
    { nama: n("Cara mendapat Dragon lair", "How to get the Dragon lair"),
      id: "Cari Burning Entrance dan kalahkan klonmu. Saat itulah pulaunya bisa berubah.",
      en: "Look for a Burning Entrance and defeat your clone. That is the moment the island can change.",
      butir: {
        id: ["Gerbang bersayap berbentuk V atau berlian: ini Dragon lair.", "Portal bulat yang muncul dari tanah: ini Flame lair biasa.", "Kalau tidak berubah setelah klon kalah, pulaunya juga tidak akan berubah setelah bosnya kalah.", "Peluangnya tidak diumumkan. Seorang pemain mendapatkannya setelah 15 Flame lair, yang lain belum juga setelah 80.", "Pemain berbeda pendapat soal wajib tidaknya memakai Dragon saat mencari. Seorang pemain menemukannya sambil memakai Light. Yang penting, pakai Dragon sebelum bosnya kalah supaya Prismatic shard masuk ke sana."],
        en: ["A winged gate shaped like a V or a diamond: this is the Dragon lair.", "A round portal that rises from the ground: this is a normal Flame lair.", "If nothing changes after the clone, it will not change after the boss either.", "The chance has not been announced. One player got it after 15 Flame lairs, another still had none after 80.", "Players disagree on whether you must have Dragon equipped while searching. One found it while using Light. What matters is to equip Dragon before the boss falls, so the prismatic shard goes to it."],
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
        id: ["Hijau: dari lair. Run cepat sampai bosnya kalah memberi sekitar 300, kadang lebih. Kamu hanya bisa menyimpan 500 sekaligus.", "Biru: dari lair juga. Batas simpannya 20, dan warna ini paling jarang kurang.", "Kuning: dari kapal musuh, terutama ship raid. Pemain belum sepakat kapal kecil mana yang memberi, dan tidak selalu jatuh.", "Oranye: dari Sea Beast, sekitar 5 sampai 15 per ekor. Ini yang paling lama dikumpulkan.", "Prismatic (pelangi): dari bos lair yang sesuai dengan buahmu."],
        en: ["Green: from lairs. A fast run with the boss defeated gives about 300, sometimes more. You can only hold 500 at a time.", "Blue: from lairs too. The cap is 20, and you rarely run short of this color.", "Yellow: from enemy ships, mainly ship raids. Players disagree on which smaller ships drop it, and it is not guaranteed.", "Orange: from Sea Beasts, about 5 to 15 each. This one takes the longest to collect.", "Prismatic (rainbow): from the lair boss that matches your fruit."],
      } },
    { nama: n("Berapa shard yang dibutuhkan", "How many shards you need"),
      id: "Biayanya dibagi ke banyak upgrade. Totalnya boleh melewati batas simpan, karena shard dibelanjakan bertahap. Angka ini dari pemain, bukan dari developer. Kebutuhan minimal Venom menurut seorang pemain:",
      en: "The cost is spread over many upgrades. The total can exceed the cap because you spend shards step by step. These numbers come from players, not the developers. The minimum for Venom according to one player:",
      butir: {
        id: ["Hijau: 1.360.", "Oranye: 440.", "Kuning: 200.", "Biru: 22.", "Prismatic: 1.", "Untuk Dragon (North), tiga pemain menyebut sekitar 400 sampai 500 shard oranye."],
        en: ["Green: 1,360.", "Orange: 440.", "Yellow: 200.", "Blue: 22.", "Prismatic: 1.", "For Dragon (North), three players name about 400 to 500 orange shards."],
      } },
    { nama: n("Kenapa shard tidak masuk", "Why you got no shards"),
      id: "Periksa hal ini dulu sebelum mengira gamenya rusak.",
      en: "Check these before you assume the game is broken.",
      butir: {
        id: ["Buah yang kamu pakai harus punya upgrade berbiaya shard: Venom, Dragon, Flame, Ice, Dark, Light, Eagle, atau Pain. Buah lain seperti Buddha tidak menerima apa-apa.", "Shard masuk ke buah yang sedang terpasang. Menurut seorang pemain, kamu tetap boleh menyerang dengan pedang, fighting style, atau gun.", "Shard hijau atau biru sudah penuh.", "Sea Beast dan kapal tidak selalu memberi shard. Menurut seorang pemain, kamu harus memberi sekitar 40% damage ke Sea Beast."],
        en: ["The fruit you use needs an upgrade that costs shards: Venom, Dragon, Flame, Ice, Dark, Light, Eagle or Pain. Other fruits such as Buddha receive nothing.", "Shards go to the fruit you have equipped. One player says you can still attack with swords, fighting styles or guns.", "Your green or blue shards are already full.", "Sea Beasts and ships do not always drop shards. One player adds that you must deal about 40% of the damage to the Sea Beast."],
      } },
    { nama: n("Lawan bos atau pulang lebih awal", "Fight the boss or leave early"),
      id: "Setelah punya 2 kunci, kamu bisa keluar lewat kabut dengan shard yang sudah terkumpul, atau lanjut melawan bosnya. Aturan pastinya belum diumumkan.",
      en: "Once you have 2 keys, you can leave through the fog with the shards you have collected, or go on to the boss. The exact rules have not been announced.",
      butir: {
        id: ["Menurut seorang pemain, bosnya memberi shard tambahan, tapi shard yang sudah kamu dapat ikut dipertaruhkan.", "Pemain lain menyebut hanya 50% shard yang tersisa kalau tidak memakai jalan keluar kabut. Di HP, pilihan itu tidak bisa ditekan olehnya.", "Kalau mengejar Prismatic shard, bosnya wajib dikalahkan."],
        en: ["One player says the boss gives extra shards, but puts the shards you already earned at risk.", "Another mentions keeping only 50% without the fog exit. On mobile, that player could not tap the option.", "If you want the prismatic shard, you have to defeat the boss."],
      } },
    { nama: n("Yang dibuka dengan Fruit Shards", "What Fruit Shards unlock"),
      id: "Shard dipakai di menu Hidden Abilities. Menurut pemain, menu itu dibuka lewat NPC Scientist di Third Sea.",
      en: "You spend shards in the Hidden Abilities menu. Players say you open it through the Scientist NPC in the Third Sea.",
      butir: {
        id: ["Form baru: Dragon (North) dan Venom Crawler. Pemain menyebut Prismatic shard sebagai syarat upgrade terakhir sebuah buah, termasuk dua form ini. Untuk Ice, pendapatnya berbeda.", "Flame, Ice, Dark, dan Light: upgrade buah baru, termasuk elemental meter.", "Eagle dan Pain: Hidden Abilities baru.", "Sebagian upgrade juga meminta tugas. Sejak patch Hari Natal, tugasnya boleh dikerjakan dalam urutan apa pun."],
        en: ["New forms: Dragon (North) and Venom Crawler. Players say the prismatic shard is for a fruit's last upgrade, including these two forms. For Ice, opinions differ.", "Flame, Ice, Dark and Light: new fruit upgrades, including elemental meters.", "Eagle and Pain: new Hidden Abilities.", "Some upgrades also ask for tasks. Since the Christmas Day patch you can do them in any order."],
      } },
    { nama: n("Dragon North, East, atau West", "Dragon North, East or West"),
      id: "Permanent Dragon tetap memberi East dan West, tapi North dibuka terpisah. Menurut pemain, Dragon biasa pun cukup untuk membuka North.",
      en: "Permanent Dragon still gives you East and West, but North is unlocked separately. Players say a normal Dragon is enough to unlock North.",
      butir: {
        id: ["North: tahan banting, serangannya luas, tapi lambat dan mudah kena karena badannya besar. Beberapa skill sulit mengenai lawan di udara.", "West: cepat, paling disukai untuk PvP.", "East: kuat bertahan dan mudah dipakai grinding.", "Sejak patch Hari Natal, North lebih cepat mencapai kecepatan penuh saat terbang lurus atau menanjak.", "Dua pemain bilang kamu bisa kembali ke form lama dengan mematikan North di menu upgrade.", "Beberapa pemain bilang skin Frostbound Dragon langsung membuka form North. Satu pemain membantahnya."],
        en: ["North: tanky with wide attacks, but slow and easy to hit because of its size. Some skills struggle against airborne targets.", "West: fast, the favorite for PvP.", "East: sturdy and easy to grind with.", "Since the Christmas Day patch, North gets up to speed faster when flying level or climbing.", "Two players say you can return to your old form by turning North off in the upgrade menu.", "Several players say the Frostbound Dragon skin unlocks the North form right away. One player disagrees."],
      } },
    { nama: n("Venom Hydra atau Crawler", "Venom Hydra or Crawler"),
      id: "Hydra berkepala tiga langsung tersedia, sedangkan Crawler dibuka dengan shard. Pemain belum sepakat mana yang lebih kuat.",
      en: "The three-headed Hydra comes by default, while the Crawler is unlocked with shards. Players do not agree on which is stronger.",
      butir: {
        id: ["Hydra: serangannya luas, sering disarankan untuk sea event dan PvE karena bisa berjalan di atas laut. Geraknya lambat.", "Crawler: sangat cepat dan kuat di darat, tapi tidak bisa berjalan di laut dan kesulitan melawan pemain yang terus terbang.", "Seorang pemain mencatat pertahanan 50% di Hydra dan 35% di Crawler."],
        en: ["Hydra: wide attacks, often suggested for sea events and PvE because it can walk on the sea. It moves slowly.", "Crawler: very fast and strong on the ground, but it cannot walk on the sea and struggles against players who stay in the air.", "One player lists 50% defense for Hydra and 35% for Crawler."],
      } },
    { nama: n("Relics dan bonus set", "Relics and set bonuses"),
      id: "Relics adalah equipment baru dengan 12 set. Memakai 2 atau 4 bagian dari set yang sama membuka bonusnya.",
      en: "Relics are new equipment with 12 sets. Wearing 2 or 4 pieces of the same set unlocks its bonus.",
      butir: {
        id: ["Set Prismatic menurut pemain: 2 bagian memberi 7,5% damage dan defense, 4 bagian memotong cooldown kemampuan race V3 sebesar 17,5%.", "Set yang juga sering dipuji: Honorbound, Hunter, dan Evil Eye.", "Poles relic atau ubah jadi Dust langsung dari inventory."],
        en: ["The Prismatic set according to players: 2 pieces give 7.5% damage and defense, 4 pieces cut the cooldown of your race V3 ability by 17.5%.", "Other sets players praise: Honorbound, Hunter and Evil Eye.", "Polish relics or turn them into Dust straight from your inventory."],
      } },
    { nama: n("Chef: masakan untuk lair", "Chef: dishes for lairs"),
      id: "Chef adalah subclass baru di bagian belakang Tiki Outpost. Ada 7 hidangan dengan bonus PvE yang menurut catatan resmi sangat berguna di lair.",
      en: "Chef is a new subclass at the back of Tiki Outpost. Its 7 dishes give PvE bonuses that the official notes call especially useful in lairs.",
      butir: {
        id: ["Bahannya dicari di pulau acak yang muncul saat berlayar di Third Sea.", "Menurut seorang pemain, bicara dulu dengan NPC-nya, lalu kalahkan 10 Sea Beast untuk mendapat subclass ini.", "Pemain lain menyebut satu makanan manis yang membuatmu kebal damage air laut."],
        en: ["Look for ingredients on the random islands that appear while you sail the Third Sea.", "One player says to talk to the NPC first, then defeat 10 Sea Beasts to get the subclass.", "Another mentions a candy that makes you ignore damage from sea water."],
      } },
  ],
};

export const topik = [
  halaman("lairs", "Lairs & Fruit Shards", lairs, {
    judul: n("Lairs dan Fruit Shards Blox Fruits", "Blox Fruits Lairs and Fruit Shards"),
    topik: n("Dragon Lair, Venom Lair & Warna Shard", "Dragon Lair, Venom Lair & Shard Colors"),
    kartu: n("Jenis pintu, ciri Dragon lair, dan sumber tiap shard.", "Entrance types, Dragon lair signs and shard sources."),
    ringkas: n("Pintu lair dan bosnya, ciri Dragon dan Venom lair, sumber tiap warna shard, serta form North dan Crawler.", "Lair entrances and bosses, signs of the Dragon and Venom lairs, where each shard drops, and North and Crawler."),
    utama: { posisi: 6, id: "Venom Rework. Gambar: Gamer Robot Inc", en: "Venom Rework. Art: Gamer Robot Inc" },
    fakta: [[n("Lokasi", "Where"), n("Third Sea, disarankan Danger Level 6", "Third Sea, Danger Level 6 suggested")], [n("Dragon lair", "Dragon lair"), n("Dari Burning Entrance", "From a Burning Entrance")], [n("Venom lair", "Venom lair"), n("Dari Demonic Entrance", "From a Demonic Entrance")]],
  }),
];
