// Halaman topik Skibidi Tower Defense: trait, Watchman of Doom (Doomsday dan crafting), serta trading. Pemula dan unit ada di skibidi-td-topik-2.mjs.
// Bahan: pengumuman resmi (#announcements, #update-log, #sub-news, #faq), jawaban dan screenshot pemain di #general-chat Discord resminya (30 dan 31 Des 2026),
// data publik Roblox, dan wiki pemain (Fandom, lewat api.php). Tabel trait di wiki itu bertanggal 5 April 2025; hanya Grandmaster yang dicocokkan dengan layar Desember 2026.
// Baris bertanda "UBAH:" memuat hal yang bisa berubah karena update Tahun Baru atau penyeimbangan ulang; cek lagi setiap ada update.
// Belum diketahui, jadi tidak ditulis atau ditulis sebagai belum diketahui: isi persis misi Doomsday, resep lengkap Juggernaut, peluang Doom Crate, dan tanggal akhir Doomsday serta event Natal.
// Sengaja TIDAK ditulis: harga Robux, angka nilai trading, situs value list, macro, akun kedua. Tak ada yang diuji di dalam game.
import { beginner, g, gambarTopik, units } from "./skibidi-td-topik-2.mjs";
export { g, gambarTopik };
const n = (id, en) => ({ id, en });
const G = "/assets/catatan/skibidi-tower-defense";
const halaman = (slug, nama, bagian, kelas) => ({
  ...bagian, soal: "kelas",
  kelas: { slug, nama, gambar: `${G}/kartu-${slug}.webp`, ...kelas, utama: { src: `${G}/atas-${slug}.webp`, lebar: 768, tinggi: 432, ...kelas.utama } },
});

const traits = {
  judul: n("Semua trait dan cara memilihnya", "Every trait and how to choose"),
  ket: n(
    "Layar Grandmaster dari Desember 2026. Trait lain dari wiki pemain (April 2025), jadi cocokkan dengan tombol Trait Chances di game.",
    "The Grandmaster screen is from December 2026. The others come from the player wiki (April 2025), so check them against Trait Chances.",
  ),
  baris: [
    { nama: n("Cara roll trait", "How to roll a trait"),
      id: "Satu roll menghabiskan 50 gem dan mengganti trait yang sekarang. Roll unit yang akan lama kamu pakai, bukan unit yang sebentar lagi diganti.",
      en: "One roll costs 50 gems and replaces the current trait. Roll on a unit you will use for a long time, not on one you will soon swap out.",
      langkah: {
        id: ["Buka layar Unit Traits di lobby dan pilih unitnya.", "Tekan Trait Chances untuk melihat peluang dan efek yang berlaku sekarang.", "Tentukan trait yang kamu mau, lalu biarkan roll otomatis berjalan sampai salah satunya muncul. Fitur ini ada sejak Oktober 2024.", "Berhenti begitu dapat. Trait yang bagus tidak bisa kembali kalau kamu roll lagi."],
        en: ["Open the Unit Traits screen in the lobby and choose the unit.", "Press Trait Chances to see the odds and effects that apply right now.", "Choose the traits you want, then let the automatic roll run until one of them appears. This has been in the game since October 2024.", "Stop once you have it. A good trait does not come back if you roll again."],
      },
      foto: [g("trait-screen", "Layar Unit Traits: Grandmaster berpeluang 0,02%, satu roll 50 gem", "The Unit Traits screen: Grandmaster has a 0.02% chance, one roll costs 50 gems")] },
    { nama: n("Berapa gem yang harus disiapkan", "How many gems to prepare"),
      id: "Tidak ada pity untuk trait, kata seorang pemain. Angka di bawah adalah hitungan kami dari peluangnya: rata-rata roll dikali 50 gem. Kamu bisa jauh lebih beruntung atau jauh lebih sial.",
      en: "There is no pity for traits, says one player. The numbers below are our own calculation from the odds: average rolls times 50 gems. You can be far luckier or far unluckier.",
      butir: {
        id: ["Prime III atau trait lain di 2,86%: sekitar 35 roll, 1.750 gem.", "Payday, Assassin, atau Prodigy di 1,58%: sekitar 63 roll, 3.150 gem.", "Master, Sniper, atau Super Payday di 0,08%: sekitar 1.250 roll, 62.500 gem.", "Grandmaster di 0,02%: sekitar 5.000 roll, 250.000 gem. Seorang pemain mendapatkannya dalam 20 roll, yang lain butuh lebih dari 5.000 walau memakai 2x luck."],
        en: ["Prime III or another trait at 2.86%: about 35 rolls, 1,750 gems.", "Payday, Assassin or Prodigy at 1.58%: about 63 rolls, 3,150 gems.", "Master, Sniper or Super Payday at 0.08%: about 1,250 rolls, 62,500 gems.", "Grandmaster at 0.02%: about 5,000 rolls, 250,000 gems. One player got it within 20 rolls, another needed more than 5,000 even with 2x luck."],
      } },
    { nama: "Prime III",
      id: "Target paling masuk akal untuk unit damage pertama: damage dan kecepatan masing-masing naik 75%, dan peluangnya 2,86%.",
      en: "The most sensible goal for your first damage unit: damage and speed each go up by 75%, and the chance is 2.86%.",
      butir: {
        id: ["Biaya unit naik 100%. Frozen Cameraman dari $1.500 menjadi $3.000.", "Range tidak bertambah. Pasang unitnya lebih dekat ke jalur."],
        en: ["The unit costs 100% more. Frozen Cameraman goes from $1,500 to $3,000.", "Range does not grow. Place the unit closer to the path."],
      } },
    { nama: "Master",
      id: "Damage naik 50%, cooldown turun 50%, dan range naik 25%, tanpa menaikkan biaya unit. Peluangnya 0,08%.",
      en: "Damage goes up by 50%, cooldown drops by 50% and range grows by 25%, without raising the unit's cost. The chance is 0.08%.",
      butir: {
        id: ["Paling berguna di unit yang harus terpasang di awal, saat uang masih sedikit.", "Juga cocok untuk unit yang kamu pasang dalam jumlah banyak, seperti 2025 Firework Master Cameraman."],
        en: ["Most useful on a unit that has to go down early, while money is short.", "It also suits units you place in large numbers, such as 2025 Firework Master Cameraman."],
      } },
    { nama: "Grandmaster",
      id: "Trait terkuat: damage naik 100%, serangan 100% lebih cepat, dan range naik 50%. Dari angka itu, DPS-nya menjadi sekitar 4 kali lipat.",
      en: "The strongest trait: 100% more damage, 100% faster attacks and 50% more range. Going by those numbers, DPS becomes about 4 times as high.",
      butir: {
        id: ["Biaya unit naik 200%, jadi 3 kali harga biasa. Sinister Clockman menjadi $75 ribu sekali pasang.", "Pakai di satu unit damage utama yang dipasang di tengah atau akhir pertandingan.", "Kurang cocok untuk unit pembuka dan unit yang dipasang banyak."],
        en: ["The unit costs 200% more, so 3 times the normal price. Sinister Clockman becomes $75 thousand to place.", "Use it on one main damage unit that goes down in the middle or late part of a match.", "It is a poor fit for openers and for units you place in large numbers."],
      } },
    { nama: n("Prime III atau Master?", "Prime III or Master?"),
      id: "Pemain berbeda pendapat, dan keduanya punya alasan. Kalau gem-mu di bawah 60.000, pilih Prime III, karena Master jauh lebih langka.",
      en: "Players disagree, and both sides have a point. With fewer than 60,000 gems, go for Prime III, because Master is far rarer.",
      butir: {
        id: ["Untuk Prime III: tambahan damage-nya lebih besar dan jauh lebih mudah didapat.", "Untuk Master: menambah range dan biaya unit tetap. Di mode dengan uang awal kecil, ini terasa.", "Kalau Master muncul lebih dulu saat kamu mengejar Prime III, simpan saja."],
        en: ["For Prime III: the damage bonus is bigger and it is much easier to get.", "For Master: it adds range and the unit's cost stays the same. In modes with little starting money, you notice that.", "If Master shows up while you are chasing Prime III, keep it."],
      } },
    { nama: "Bargain III",
      id: "Trait terbaik untuk unit farm: biayanya turun 50%, damage-nya turun 15%. Farm tidak butuh damage, jadi kamu hampir tidak kehilangan apa-apa. Peluangnya 2,86%.",
      en: "The best trait for a farm unit: it costs 50% less and deals 15% less damage. Farms don't need damage, so you lose almost nothing. The chance is 2.86%." },
    { nama: n("Payday dan Super Payday", "Payday and Super Payday"),
      id: "Musuh yang dikalahkan unit ini memberi uang 2 kali lipat dengan Payday (1,58%) dan 4 kali lipat dengan Super Payday (0,08%). Taruh di unit yang menyerang cepat dan berdiri di awal jalur, supaya banyak musuh jatuh di tangannya.",
      en: "Enemies this unit defeats pay 2 times the money with Payday (1.58%) and 4 times with Super Payday (0.08%). Put it on a fast attacker near the start of the path, so that many enemies fall to it." },
    { nama: n("Strength III, Speed III, dan Critical III", "Strength III, Speed III and Critical III"),
      id: "Ketiganya berpeluang 2,86% dan tidak menaikkan biaya. Ini pengganti yang bagus selama Prime III belum datang.",
      en: "All three have a 2.86% chance and don't raise the cost. They are good stand-ins until Prime III shows up.",
      butir: {
        id: ["Strength III: damage naik 45%.", "Speed III: menyerang 50% lebih cepat. Lebih baik melawan Astro Shield, yang berkurang per pukulan.", "Critical III: peluang 70% untuk memberi 2x damage. Rata-ratanya sekitar 55% sampai 64% damage tambahan menurut hitungan kami, karena tiap unit sudah punya peluang dasar 10%."],
        en: ["Strength III: 45% more damage.", "Speed III: attacks 50% faster. Better against Astro Shields, which wear down per hit.", "Critical III: a 70% chance of 2x damage. That averages about 55% to 64% more damage by our calculation, because every unit already has a 10% base chance."],
      } },
    { nama: n("Trait tingkat I dan II", "Tier I and II traits"),
      id: "Ini yang paling sering muncul. Menurut wiki pemain, tingkat I berpeluang 40% dan tingkat II 30%. Jangan berhenti di sini untuk unit utama.",
      en: "These show up most often. According to the player wiki, tier I has a 40% chance and tier II 30%. Don't stop here on a main unit.",
      butir: {
        id: ["Tingkat I: Strength 15% damage, Speed 15% lebih cepat, Critical 5% peluang 2x damage.", "Tingkat II: Strength 30% damage, Speed 30% lebih cepat, Critical 20% peluang 2x damage."],
        en: ["Tier I: Strength 15% damage, Speed 15% faster, Critical a 5% chance of 2x damage.", "Tier II: Strength 30% damage, Speed 30% faster, Critical a 20% chance of 2x damage."],
      } },
    // UBAH: seorang pemain (30 Des) menulis Sniper sudah dilemahkan; angka barunya belum ada.
    { nama: "Sniper",
      id: "Range unit menjadi 2 kali lipat, dengan peluang 0,08% menurut wiki tahun 2025. Seorang pemain bilang peluang dan efeknya sudah diturunkan sejak itu, jadi cek Trait Chances. Damage-nya tidak naik: pemain yang memakai Sniper di unit damage utamanya kalah di Doomsday.",
      en: "The unit's range becomes 2 times as long, with a 0.08% chance according to the 2025 wiki. One player says both the odds and the effect have been lowered since, so check Trait Chances. It adds no damage: a player with Sniper on the main damage unit lost in Doomsday." },
    { nama: n("Untouchable, Assassin, Prodigy, dan Pyromancer III", "Untouchable, Assassin, Prodigy and Pyromancer III"),
      id: "Trait dengan satu kegunaan khusus.",
      en: "Traits with one special use.",
      butir: {
        id: ["Untouchable (2,86%): kebal stun. Cocok untuk unit lambat dengan cooldown di atas 1,5 detik, karena satu stun sangat merugikannya.", "Assassin (1,58%): menyerang toilet khusus 70% lebih cepat.", "Prodigy (1,58%): XP unit 2 kali lipat. Pakai saat menaikkan level, lalu ganti.", "Pyromancer III (2,86%): wiki-nya tidak menulis efeknya. Baca di Trait Chances."],
        en: ["Untouchable (2.86%): can't be stunned. Good for slow units with a cooldown above 1.5 seconds, because one stun hurts them a lot.", "Assassin (1.58%): attacks special toilets 70% faster.", "Prodigy (1.58%): 2 times the unit XP. Use it while levelling, then replace it.", "Pyromancer III (2.86%): the wiki does not say what it does. Read it in Trait Chances."],
      } },
    { nama: n("Trait yang cocok per peran", "Which trait fits which role"), kelas: "units",
      id: "Pilih menurut tugas unitnya, bukan menurut kelangkaan trait.",
      en: "Choose by the unit's job, not by how rare the trait is.",
      butir: {
        id: ["Pembuka: Master, atau tanpa Prime III kalau uang awal kecil.", "Damage utama: Grandmaster, Master, atau Prime III.", "Farm: Bargain III.", "Unit yang dipasang banyak: Master.", "Booster: Grandmaster menambah range, tapi memasangnya 3 kali lebih mahal. Pemain masih memperdebatkan apakah itu sepadan.", "Executioner: seorang pemain menilai Grandmaster tidak sepadan, karena passive-nya sudah menurunkan cooldown."],
        en: ["Opener: Master, or skip Prime III when starting money is low.", "Main damage: Grandmaster, Master or Prime III.", "Farm: Bargain III.", "Units placed in large numbers: Master.", "Booster: Grandmaster adds range, but makes them 3 times as expensive to place. Players still argue whether that pays off.", "Executioner: one player thinks Grandmaster is not worth it, because his passive already lowers the cooldown."],
      } },
    { nama: n("Kenapa stat di tooltip tidak berubah", "Why the tooltip stats don't change"),
      id: "Itu normal. Tooltip menampilkan stat dasar tanpa trait. Untuk melihat efeknya, pasang unit di pertandingan dan klik unitnya. Pengaruh trait terlihat di kartu itu.",
      en: "That is normal. The tooltip shows the base stats without the trait. To see the effect, place the unit in a match and click it. The card there includes the trait." },
    { nama: n("Apakah 2x Luck bekerja?", "Does 2x Luck work?"),
      id: "Beberapa pemain ragu. Yang satu butuh lebih dari 5.000 roll dengan 2x luck untuk satu Grandmaster, yang lain bilang angka peluangnya tidak berubah. Itu belum membuktikan apa-apa: walau peluangnya dua kali lipat, sekitar 1 dari 7 pemain masih gagal sesudah roll sebanyak itu, menurut hitungan kami.",
      en: "Some players doubt it. One needed more than 5,000 rolls with 2x luck for a Grandmaster, another says the shown odds don't change. That proves nothing yet: even with doubled odds, about 1 in 7 players would still miss after that many rolls, by our calculation." },
  ],
};

// UBAH: seluruh bagian ini bergantung pada event Doomsday. Kalau event-nya ditutup, ubah judul, langkah membuka, dan bagian waktu.
const watchman = {
  judul: n("Membuka Doomsday dan membuat Watchman of Doom", "Unlocking Doomsday and crafting Watchman of Doom"),
  ket: n(
    "Resep dari layar di dalam game, 30 dan 31 Desember 2026. Waktu, jumlah kemenangan, dan saran tim dari pemain.",
    "The recipe is from in-game screens, 30 and 31 December 2026. Times, win counts and team tips come from players.",
  ),
  baris: [
    { nama: n("Sampai kapan bisa dibuat?", "How long can you still craft him?"),
      id: "Tanggal akhirnya belum diumumkan per 31 Desember. Staf menulis bahwa Doomsday tidak berakhir karena event Natal, dan bahwa penutupannya kemungkinan diumumkan lebih dulu. Tidak ada pula pernyataan resmi bahwa crafting-nya tetap ada sesudah event. Kalau bahanmu hampir lengkap, selesaikan secepatnya.",
      en: "No end date had been announced as of 31 December. Staff wrote that Doomsday would not end because of the Christmas event, and that its end will likely be announced beforehand. Nor is there an official word that crafting stays after the event. If your materials are almost complete, finish as soon as you can." },
    { nama: n("1. Buka Doomsday lewat misinya", "1. Unlock Doomsday through its missions"), kelas: "beginner",
      id: "Datangi peti DOOMSDAY di lobby, di sebelah papan Top 50 Wins. Map-nya baru terbuka sesudah misi di sana selesai.",
      en: "Go to the DOOMSDAY chest in the lobby, next to the Top 50 Wins board. The map only opens after you finish the missions there.",
      langkah: {
        id: ["Baca misinya di tab Missions. Kalau bingung harus main mode apa, jawabannya tertulis di sana.", "Menangkan Endurance di Hard. Seorang pemain menyebut ini syarat misi pertama.", "Salah satu misi meminta sebuah map Resistance. Pemain yang mengerjakannya menyebut map yang di tengah.", "Bawa teman kalau misinya terlalu berat."],
        en: ["Read the missions in the Missions tab. If you don't know which mode to play, the answer is written there.", "Win Endurance on Hard. One player names this as what the first mission needs.", "One of the missions asks for a Resistance map. A player working on it describes it as the one in the middle.", "Bring friends if a mission is too hard."],
      },
      foto: [g("event-area", "Area DOOMSDAY di lobby, dari gambar resmi", "The DOOMSDAY area in the lobby, from the official picture")] },
    { nama: n("2. Kenali jendela Doomsday", "2. Know the Doomsday window"),
      id: "Semuanya ada di satu jendela dengan empat tab. Di atasnya terlihat jumlah key, kemenangan, dan XP-mu.",
      en: "Everything is in one window with four tabs. The top shows your keys, wins and XP.",
      butir: {
        id: ["Missions: misi pembuka dan resep Watchman of Doom.", "Doomsday Pass: hadiah dari XP, termasuk beberapa key.", "Boss Event: di sini hadiah Replicated Cannon, kata dua pemain.", "Doom Crate: tempat membuka crate, dan membuat key di bagian paling bawah."],
        en: ["Missions: the unlock missions and the Watchman of Doom recipe.", "Doomsday Pass: rewards for XP, including some keys.", "Boss Event: this has the Replicated Cannon reward, say two players.", "Doom Crate: where you open crates and, at the very bottom, craft keys."],
      },
      foto: [g("doomsday-window", "Jendela Doomsday sesudah 190 kemenangan", "The Doomsday window after 190 wins")] },
    { nama: n("Resep Watchman of Doom", "The Watchman of Doom recipe"),
      id: "Buat di Crafting di lobby. Satu akun bisa membuat maksimal 3.",
      en: "Craft him at Crafting in the lobby. One account can make up to 3.",
      butir: {
        id: ["150K Infected Scrap dan 7,5K Doom Shard", "150 Reinforced Plate, 50 Astro Cannon, 25 Astro Sword, dan 10 Core Component", "1 DOOMBLADE", "1 Juggernaut Ultimate Titan TV Man, yang habis terpakai"],
        en: ["150K Infected Scrap and 7.5K Doom Shards", "150 Reinforced Plates, 50 Astro Cannons, 25 Astro Swords and 10 Core Components", "1 DOOMBLADE", "1 Juggernaut Ultimate Titan TV Man, which is used up"],
      },
      foto: [g("wod-recipe", "Resep lengkapnya. Angka kiri adalah yang sudah dimiliki pemain ini", "The full recipe. The left numbers are what this player already has")] },
    { nama: n("Bahan dari kemenangan Doomsday", "Materials from Doomsday wins"),
      id: "Hampir semua bahan jatuh sendiri selama kamu menang. Doom Shard dan Reinforced Plate biasanya selesai terakhir, jadi pantau dua itu.",
      en: "Almost everything drops while you win. Doom Shards and Reinforced Plates are usually the last to fill up, so keep an eye on those two.",
      butir: {
        id: ["Doom Shard: biasanya 35 tiap menang. Layar hadiah lain menunjukkan 53, jadi jumlahnya bisa lebih besar.", "Reinforced Plate: sekitar 1 tiap pertandingan. Seorang pemain punya 119 sesudah 115 kemenangan.", "Infected Scrap: terkumpul paling cepat. Seorang pemain menyimpan lebih dari 500 ribu."],
        en: ["Doom Shards: usually 35 per win. Another reward screen shows 53, so it can be more.", "Reinforced Plates: about 1 per match. One player had 119 after 115 wins.", "Infected Scrap: this piles up the fastest. One player holds more than 500 thousand."],
      },
      foto: [g("materials", "Bahan di inventory: baris atas Core Component, DOOMBLADE, dan Astro Key, baris bawah Reinforced Plate, Doom Shard, dan Infected Scrap", "Materials in the inventory: Core Component, DOOMBLADE and Astro Key in the top row, Reinforced Plate, Doom Shard and Infected Scrap in the bottom row"), g("win-35", "Hadiah satu kemenangan: 35 Doom Shard dan sebuah DOOMBLADE", "Rewards of one win: 35 Doom Shards and a DOOMBLADE"), g("win-53", "Kemenangan lain memberi 53 Doom Shard", "Another win paid 53 Doom Shards")] },
    { nama: "DOOMBLADE",
      id: "Peluangnya 0,5% tiap menang, dan pasti dapat dalam 200 kemenangan. Jangan mengejarnya secara khusus. Kamu butuh kemenangan sebanyak itu juga untuk Doom Shard.",
      en: "The chance is 0.5% per win, and it is guaranteed within 200 wins. Don't chase it on its own. You need about that many wins for the Doom Shards anyway.",
      butir: {
        id: ["Seorang pemain mendapatkannya di kemenangan ke-55.", "Pemain lain sudah punya 2 di kemenangan ke-45."],
        en: ["One player got it on win 55.", "Another already had 2 by win 45."],
      } },
    { nama: n("Berapa kemenangan yang dibutuhkan?", "How many wins does it take?"),
      id: "Siapkan sekitar 160 sampai 225 kemenangan untuk Watchman pertama. Itu rentang dari empat pemain.",
      en: "Plan for about 160 to 225 wins for your first Watchman. That is the range four players give.",
      butir: {
        id: ["Doom Shard sendirian butuh sekitar 215 kemenangan, kalau tiap menang memberi 35. Ini hitungan kami.", "Key dari pass dan crate bahan bisa mengurangi jumlah ini.", "Kalau kamu juga membuat Juggernaut dan Replicated Cannon, seorang pemain menghitung 257 sampai 258 kemenangan.", "Dengan 7 menit per pertandingan, 215 kemenangan berarti sekitar 25 jam bermain."],
        en: ["Doom Shards alone take about 215 wins if every win pays 35. This is our own calculation.", "Keys from the pass and the material crate can lower this number.", "If you also craft the Juggernaut and the Replicated Cannon, one player calculates 257 to 258 wins.", "At 7 minutes per match, 215 wins means about 25 hours of play."],
      } },
    { nama: n("Key dan crate bahan", "Keys and the material crate"),
      id: "Ini cara mempercepat Doom Shard. Kumpulkan 150 Reinforced Plate untuk resepnya dulu. Sesudah itu, plate yang lebih baru dijadikan key.",
      en: "This is how you speed up Doom Shards. Collect the 150 Reinforced Plates for the recipe first. Only turn what is left over into keys.",
      langkah: {
        id: ["Buka tab Doom Crate dan gulir ke paling bawah. Di sana key dibuat dari Reinforced Plate dan gem.", "Pilih resep key terbesar kalau mampu. Seorang pemain menyebut 150 plate ditambah gem menghasilkan lebih dari 350 key.", "Buka crate bahan, bukan crate unit. Seorang pemain membuka hampir 300 crate unit dan tidak mendapat apa pun yang ia simpan.", "Dari lebih dari 150 key, seorang pemain mendapat 600 Doom Shard."],
        en: ["Open the Doom Crate tab and scroll to the bottom. Keys are crafted there from Reinforced Plates and gems.", "Choose the biggest key recipe if you can afford it. One player says 150 plates plus gems make over 350 keys.", "Open the material crate, not the unit crate. One player opened nearly 300 unit crates and got nothing worth keeping.", "From more than 150 keys, one player got 600 Doom Shards."],
      },
      foto: [g("crate-material", "Sembilan hasil crate bahan: Doom Shard x10, Infected Scrap x150, dan satu Astro Sword", "Nine material crate results: Doom Shard x10, Infected Scrap x150 and one Astro Sword")] },
    { nama: "Juggernaut Ultimate Titan TV Man",
      id: "Bahan ini adalah unit utuh. Kamu bisa membuatnya sendiri atau mencarinya lewat trade, dan seorang pemain bilang trade lebih mudah.",
      en: "This ingredient is a complete unit. You can craft him yourself or trade for him, and one player says trading is easier.",
      butir: {
        id: ["Membuatnya memakan sekitar 20K Infected Scrap lagi, kata seorang pemain.", "Kamu juga butuh satu Replicated Cannon dari hadiah Boss Event.", "Jangan pasang ke tim, kunci, atau tanda tangani unit ini. Unit seperti itu ditolak oleh crafting.", "Daftar lengkap bahannya terlihat di menu Crafting."],
        en: ["Crafting him takes about 20K more Infected Scrap, says one player.", "You also need one Replicated Cannon from the Boss Event rewards.", "Don't equip, lock or sign this unit. Crafting refuses units like that.", "The full list of ingredients is shown in the Crafting menu."],
      } },
    { nama: n("Tim untuk Doomsday", "A team for Doomsday"), kelas: "units",
      id: "Doomsday berisi 64 wave, kata seorang pemain. Bawa unit splash untuk gerombolan, satu unit kuat untuk boss, dan satu farm.",
      en: "Doomsday has 64 waves, says one player. Bring splash units for the crowds, one strong unit for the boss and one farm.",
      butir: {
        id: ["Hemat: Frozen Cameraman dan satu farm. Seorang pemain bilang dua itu sudah cukup.", "Damage utama: Astro Upgraded Titan Speakerman dengan Prime III.", "Boss: Astro Upgraded Titan Cameraman, yang menghabisinya dalam sekejap menurut seorang pemain.", "Contoh di gambar menyelesaikan satu pertandingan dalam 7 menit. Unit ketiganya Sinister Clockman seharga $75 ribu, jadi farm-nya sangat penting."],
        en: ["Budget: Frozen Cameraman and one farm. One player says those two are enough.", "Main damage: Astro Upgraded Titan Speakerman with Prime III.", "Boss: Astro Upgraded Titan Cameraman, who finishes it in an instant according to one player.", "The team in the picture clears a match in 7 minutes. Its third unit is a $75 thousand Sinister Clockman, so the farm matters a lot."],
      },
      foto: [g("wod-team", "Tim yang menyelesaikan Doomsday dalam 7 menit, dengan Reindeer Speakerman sebagai farm", "A team that clears Doomsday in 7 minutes, with Reindeer Speakerman as its farm")] },
    { nama: n("Menyelesaikan lebih cepat", "Clearing it faster"),
      id: "Kamu akan mengulang mode ini ratusan kali, jadi tiap menit yang dihemat berarti.",
      en: "You will repeat this mode hundreds of times, so every minute you save counts.",
      butir: {
        id: ["Main berempat dengan Auto Skip dan kecepatan 2,5x (pass 2x ditambah Santa Meddyson). Tim seperti itu selesai dalam 5 sampai 6 menit, kata seorang pemain.", "Tim biasa butuh sekitar 7 sampai 10 menit, dan tim lemah lebih dari 30.", "Satu Santa Meddyson di tim mempercepat pertandingan untuk semua.", "Ganti unit yang lambat. Seorang pemain memangkas 10 menit hanya dengan mengganti satu unit."],
        en: ["Play as four with Auto Skip and 2.5x speed (the 2x pass plus Santa Meddyson). A team like that finishes in 5 to 6 minutes, says one player.", "Most teams need about 7 to 10 minutes, and weak ones more than 30.", "One Santa Meddyson in the team speeds up the match for everyone.", "Replace slow units. One player saved 10 minutes by swapping a single unit."],
      } },
    { nama: n("Statistik Watchman of Doom", "Watchman of Doom's stats"),
      id: "Saat dipasang DPS-nya cuma 6.000. Kekuatannya datang dari upgrade, sampai 245K DPS dan 490K damage sekali serang.",
      en: "He only has 6,000 DPS when placed. His strength comes from upgrades, up to 245K DPS and 490K damage per attack.",
      butir: {
        id: ["Satu serangan tiap 2,0 detik, dengan range 54 sampai 80.", "Doom Cannon menembak sampai ujung range-nya.", "Core Beam terbuka di level 2. Damage-nya dibagi rata dengan meriam, dan beam-nya memberi stun dalam 60% range. Pasang dekat jalur supaya stun-nya kena."],
        en: ["One attack every 2.0 seconds, with range 54 to 80.", "Doom Cannon fires up to the edge of his range.", "Core Beam unlocks at level 2. It shares the damage evenly with the cannon and stuns within 60% of the range. Place him near the path so the stun reaches."],
      },
      foto: [g("wod-stats", "Stat dan passive Watchman of Doom", "Watchman of Doom's stats and passives")] },
    { nama: n("Memakai ability-nya", "Using his abilities"),
      id: "Doomblade dan Floating Astro TVs berbagi cooldown, jadi kamu hanya bisa memakai salah satu. Pilih menurut situasinya.",
      en: "Doomblade and Floating Astro TVs share a cooldown, so you can only use one of them at a time. Choose by the situation.",
      butir: {
        id: ["Doomblade: sesudah 3,5 detik menghantam satu garis sebesar 20 detik DPS dasar, plus stun 3 detik. Pakai untuk boss yang berjalan lurus.", "Floating Astro TVs: 2 kali DPS dasar ke musuh di dekatnya selama 15 detik sambil mendorong mereka mundur. Pakai saat musuh hampir sampai base.", "Tri-bladed claws: enam pedang membagi 20% damage-nya ke musuh. Selama pedangnya terbang, ia bisa terkena stun, jadi tarik kembali sebelum boss menyerang.", "Doom teleport: pindah ke tempat kosong, dengan cooldown sendiri."],
        en: ["Doomblade: after 3.5 seconds it hits a line for 20 seconds of base DPS, plus a 3 second stun. Use it on a boss walking in a straight line.", "Floating Astro TVs: 2 times the base DPS to nearby enemies for 15 seconds while pushing them back. Use it when enemies are close to your base.", "Tri-bladed claws: six blades split 20% of his damage over enemies. While they are out he can be stunned, so recall them before a boss attacks.", "Doom teleport: moves him to open ground, on its own cooldown."],
      },
      foto: [g("wod-abilities", "Empat ability aktifnya", "His four active abilities")] },
    { nama: n("Berapa Watchman yang perlu dibuat?", "How many Watchmen should you craft?"),
      id: "Satu sudah cukup untuk bermain. Di pertandingan, tiga pemain melaporkan hanya 1 Watchman yang bisa dipasang untuk seluruh tim. Seorang pemain menduga itu bug, dan developer belum menjelaskannya. Yang kedua dan ketiga hanya berguna untuk koleksi atau trade.",
      en: "One is enough for playing. In matches, three players report that only 1 Watchman can be placed for the whole team. One player thinks it is a bug, and the developer has not explained it. A second or third one only helps for collecting or trading." },
    { nama: n("Crafting lain: G-Toilet 5.0 dan Executioner", "Other crafting: G-Toilet 5.0 and Executioner"),
      id: "Keduanya memakai bahan sendiri, bukan bahan Doomsday.",
      en: "Both use their own materials, not the ones from Doomsday.",
      butir: {
        id: ["G-Toilet 5.0: naik versi dengan bahan kamera, speaker, dan TV. Dua pemain menyebut kamera dari Cyber City. Untuk yang lain, Camera Base dan Last Stand juga disebut, tapi pemain belum sepakat.", "Bahan itu langka. Seorang pemain butuh satu sampai dua hari untuk satu buah.", "Executioner: memakai Astro Cores, Astro Shards, dan Astro Blades. Jumlahnya ada di panduan umum."],
        en: ["G-Toilet 5.0: upgrades with cameras, speakers and TVs. Two players name Cyber City for the camera. Camera Base and Last Stand are named for the rest, but players don't agree yet.", "These parts are rare. One player needs one to two days for a single one.", "Executioner: takes Astro Cores, Astro Shards and Astro Blades. The amounts are in the general guide."],
      } },
  ],
};

const trading = {
  judul: n("Trading, tag, dan cara menghindari kerugian", "Trading, tags and how not to lose out"),
  ket: n(
    "Dari pengumuman resmi sampai 31 Desember 2026 dan pengalaman pemain. Angka nilai tidak ditulis, karena daftar resminya ditunda.",
    "From official posts up to 31 December 2026 and players' experience. No value numbers, because the official list has been postponed.",
  ),
  baris: [
    { nama: n("Tempat trading", "Where to trade"),
      id: "Buka Trading Plaza. Pemain memajang unit di booth, dan kamu bisa menawar dari sana. Trade berakhir dengan jendela Trade Offer, tempat kedua pihak melihat isi tawaran.",
      en: "Go to the Trading Plaza. Players display units at booths, and you can make an offer there. A trade ends in the Trade Offer window, where both sides see what is on the table." },
    { nama: n("Cek ini sebelum menekan Accept", "Check this before you press Accept"),
      id: "Lakukan setiap kali, juga untuk trade kecil. Trade yang sudah diterima tidak bisa kamu tarik kembali sendiri.",
      en: "Do it every time, even for small trades. You can't take back an accepted trade on your own.",
      langkah: {
        id: ["Tahan atau arahkan kursor ke tiap unit dan baca tooltip-nya sampai bawah.", "Cocokkan nama lengkapnya. Banyak unit punya versi biasa, Upgraded, dan Astro.", "Lihat apakah ada tag OG, tulisan edisi, dan trait. Itu sering menjadi alasan harganya.", "Cek jumlah unitnya sekali lagi tepat sebelum Accept. Seorang pemain rugi karena isi tawaran berubah di saat terakhir."],
        en: ["Hover over or hold every unit and read its tooltip to the bottom.", "Match the full name. Many units have a normal, an Upgraded and an Astro version.", "Look for an OG tag, an edition line and the trait. They are often the reason for the price.", "Check the number of units once more right before you accept. One player lost out because the offer changed at the last moment."],
      } },
    { nama: n("Mengenali unit dupe", "Spotting a duped unit"),
      id: "Unit dupe adalah hasil penggandaan curang. Tandanya titik merah di kiri atas ikon dan tulisan merah \"Duped Unit\" di tooltip.",
      en: "A duped unit is a copy made by cheating. It has a red dot at the top left of its icon and the red text \"Duped Unit\" in its tooltip.",
      butir: {
        id: ["Kamu hanya bisa melihatnya di lobby. Di pertandingan tidak ada tandanya.", "Di unit dengan tag OG, titik merah menempel di atas huruf O, seperti di gambar pertama. Lihat dari dekat."],
        en: ["You can only see it in the lobby. In a match there is no sign of it.", "On a unit with an OG tag, the red dot sits on top of the letter O, as in the first picture. Look closely."],
      },
      foto: [g("duped-dot", "Unit yang sama: kiri dupe dengan titik merah, kanan asli", "The same unit: the left one is duped and has a red dot, the right one is genuine"), g("duped-tooltip", "Tulisan merah Duped Unit di tooltip", "The red Duped Unit line in the tooltip")] },
    { nama: n("Kalau kamu sudah punya unit dupe", "If you already own a duped unit"),
      id: "Kamu tidak akan di-ban karena memilikinya, kata developer. Unitnya tetap bisa dipakai bermain, tapi terkunci dari trading.",
      en: "You won't be banned for owning one, says the developer. You can still play with it, but it is locked out of trading.",
      butir: {
        id: ["Tidak perlu menjualnya untuk coin.", "Kalau unit aslimu pernah salah ditandai dupe, cek lagi. Kesalahan itu diperbaiki pada 22 Desember 2026.", "Unit dupe yang sudah ada tetap memberi damage normal, jadi pakai saja untuk farming."],
        en: ["There is no need to sell it for coins.", "If a genuine unit of yours was wrongly marked as duped, look again. That was fixed on 22 December 2026.", "A duped unit you own still does its normal damage, so just use it for farming."],
      },
      foto: [g("inventory-dots", "Inventory dengan unit dupe bertitik merah di antara unit asli", "An inventory with red-dotted duped units among genuine ones")] },
    { nama: n("ID unit", "Unit IDs"),
      id: "Sejak 22 Desember, tiap unit menampilkan ID di bagian bawah tooltip. Kalau dua unit punya ID yang sama, salah satunya kemungkinan dupe. Simpan screenshot ID unit mahalmu sebelum dan sesudah trade.",
      en: "Since 22 December, every unit shows an ID at the bottom of its tooltip. If two units share the same ID, one of them is probably duped. Keep a screenshot of the ID of your expensive units before and after a trade." },
    { nama: n("Tag OG", "The OG tag"),
      id: "Tag OG menandai unit yang didapat sebelum versi barunya dijual lagi. Unit yang sama juga ada tanpa tag itu.",
      en: "The OG tag marks units from before they went on sale again. The same unit also exists without the tag.",
      butir: {
        id: ["OG Christmas Crate: unit yang didapat sebelum update 24 Desember 2026.", "Glacier Titan TV Man: unit dari sebelum patch 25 Desember 2026.", "Kalau penawar menyebut OG, pastikan tag kuningnya terlihat di ikon. Seorang pemain baru sadar sesudah trade bahwa Scrooge Clockman-nya bukan OG."],
        en: ["OG Christmas Crate: units acquired before the 24 December 2026 update.", "Glacier Titan TV Man: units from before the 25 December 2026 patch.", "If someone says OG, make sure you see the yellow tag on the icon. One player only noticed after the trade that their Scrooge Clockman was not OG."],
      } },
    { nama: n("Edisi, jumlah beredar, dan unit clean", "Editions, copies and clean units"),
      id: "Tiga hal ini juga memengaruhi tawaran pemain.",
      en: "These three also influence what players offer.",
      butir: {
        id: ["Edisi: tertulis di bawah nama, misalnya \"2nd Edition\".", "Exist: jumlah unit yang beredar. Contohnya 1,7 ribu Watchman of Doom dan 14,6 juta Camera Man.", "Clean: unit tanpa XP dan tanpa trait, menurut pemain. Kalau unitmu clean dan mau dijual, jangan dipakai bermain dulu."],
        en: ["Edition: written under the name, for example \"2nd Edition\".", "Exist: how many are around. For example 1.7 thousand Watchmen of Doom and 14.6 million Camera Men.", "Clean: a unit with no XP and no trait, say players. If yours is clean and you want to trade it, don't play with it first."],
      } },
    { nama: n("Tanda tangan", "Signatures"),
      id: "Unit bisa ditandatangani lewat tombol Sign. Menurut seorang pemain, hampir tidak ada permintaan tambahan untuk itu. Ingat juga bahwa unit bertanda tangan tidak bisa dipakai untuk crafting.",
      en: "Units can be signed with the Sign button. According to one player there is hardly any extra demand for that. Also remember that signed units can't be used for crafting." },
    // UBAH: daftar nilai resmi terbit sesudah penyeimbangan ulang.
    { nama: n("Belum ada daftar nilai resmi", "There is no official value list yet"),
      id: "Developer menunda daftar nilai sampai semua unit selesai diseimbangkan. Daftar yang beredar sekarang tidak resmi, jadi jangan jadikan satu-satunya alasan untuk menerima tawaran.",
      en: "The developer postponed the value list until every unit has been rebalanced. Lists going around now are unofficial, so don't let one be your only reason to accept.",
      butir: {
        id: ["Tanyakan pendapat beberapa pemain, bukan hanya si penawar.", "Lihat permintaannya juga. Astro Duchess langka, tapi banyak pemain tidak menginginkannya."],
        en: ["Ask several players, not only the one making the offer.", "Look at demand as well. Astro Duchess is rare, but many players don't want her."],
      } },
    // UBAH: penyeimbangan ulang.
    { nama: n("Unit yang nilainya bisa jatuh", "Units that may lose value"),
      id: "Tahan dulu trade besar menjelang penyeimbangan ulang. Unit yang kuat hari ini bisa dilemahkan.",
      en: "Hold off on big trades until the rebalance. A unit that is strong today may be weakened.",
      butir: {
        id: ["Pemain paling sering menduga Frozen Cameraman dan 2025 Firework Master Cameraman akan dilemahkan. Itu dugaan, bukan pengumuman.", "Legendary lama turun nilainya sesudah bisa didapat dari area AFK, kata beberapa pemain.", "Unit event bisa kembali dijual, seperti Glacier Titan TV Man pada 25 Desember."],
        en: ["Players most often expect Frozen Cameraman and 2025 Firework Master Cameraman to be weakened. That is a guess, not an announcement.", "Old Legendaries lost value once they came to the AFK area, say several players.", "Event units can return to the shop, as Glacier Titan TV Man did on 25 December."],
      } },
    { nama: "King Clockman",
      id: "Hati-hati dengan unit ini. Pada 6 Januari 2026 developer menulis bahwa 99% King Clockman di plaza adalah dupe, dan sempat mempertimbangkan menghapus semuanya.",
      en: "Be careful with this unit. On 6 January 2026 the developer wrote that 99% of the King Clockmen in the plaza were duped, and considered deleting all of them." },
    { nama: n("Trade di luar jendela trade", "Trades outside the trade window"),
      id: "Tolak tawaran gamepass, gift, atau barang dari game lain sebagai bayaran. Itu disebut cross trading. Pada 2 Januari 2026 developer menulis bahwa 200 pelaku cross trading dan penipu sudah di-ban.",
      en: "Refuse gamepasses, gifts or items from another game as payment. That is called cross trading. On 2 January 2026 the developer wrote that 200 cross traders and scammers had been banned.",
      butir: {
        id: ["Pihak kedua bisa pergi sesudah kamu mengirim, dan game tidak bisa mengembalikan apa pun.", "Jangan buka link dari penawar, termasuk link server privat yang dikirim lewat chat."],
        en: ["The other side can leave after you send your part, and the game can't give anything back.", "Don't open links from the other trader, private server links in chat included."],
      } },
    { nama: n("Melaporkan penipu", "Reporting a scammer"),
      id: "Discord resminya menerima laporan penipu dan penjual unit dupe. Kirim bukti, username, dan alasan laporannya. Karena itu, screenshot tiap trade besar.",
      en: "The official Discord takes reports about scammers and sellers of duped units. Send proof, the username and the reason. That is why you should screenshot every big trade." },
    { nama: n("Bertanya W or L di Discord", "Asking W or L on Discord"),
      id: "W berarti untung, L berarti rugi. Channel khususnya baru terbuka di level 3 Discord, jadi mengobrollah dulu di general chat.",
      en: "W means a win, L means a loss. The channel for it opens at Discord level 3, so chat in general chat first.",
      butir: {
        id: ["Sebelum level 3, pakai channel trading.", "XP chat hanya dihitung sekali tiap 60 detik. Spam tidak mempercepatnya.", "Mengirim gambar di general chat butuh level 20."],
        en: ["Before level 3, use the trading channel.", "Chat XP only counts once every 60 seconds. Spamming does not speed it up.", "Posting pictures in general chat needs level 20."],
      } },
  ],
};

export const topik = [
  halaman("beginner", "Beginner & Modes", beginner, {
    judul: n("Panduan Pemula Skibidi Tower Defense", "Skibidi Tower Defense Beginner Guide"),
    topik: n("Unit Awal, Farm & Semua Mode", "First Units, Farms & Every Mode"),
    kartu: n("Unit pertama, farm, level, dan semua mode", "First units, farms, levels and every mode"),
    ringkas: n(
      "Rute awal Skibidi Tower Defense: unit damage dan farm pertama, cara naik level, mencari gem, dan mode yang dimainkan.",
      "How to start in Skibidi Tower Defense: your first damage and farm units, levelling, earning gems and which modes to play.",
    ),
    utama: { posisi: 40, id: "Lobby Skibidi Tower Defense dengan tanda EVENT, PLAY, dan SHOP", en: "The Skibidi Tower Defense lobby with its EVENT, PLAY and SHOP signs" },
    fakta: [[n("Slot unit", "Unit slots"), n("5", "5")], [n("Level maksimum unit", "Maximum unit level"), n("25", "25")], [n("Map termudah", "Easiest map"), n("Toilet Town", "Toilet Town")]],
  }),
  halaman("units", "Units & Stats", units, {
    judul: n("Unit Terbaik Skibidi Tower Defense", "Best Units in Skibidi Tower Defense"),
    topik: n("Statistik, Ability & Farm", "Stats, Abilities & Farms"),
    kartu: n("DPS, range, ability, dan peran unit terkuat", "DPS, range, abilities and roles of the top units"),
    ringkas: n(
      "Statistik dan ability unit Skibidi Tower Defense dari layar di dalam game, unit farm terbaik, booster, dan singkatannya.",
      "Skibidi Tower Defense unit stats and abilities from in-game screens, plus the best farm units, boosters and nicknames.",
    ),
    utama: { posisi: 20, id: "Gambar resmi unit clockman emas dengan jarum jam di punggungnya", en: "Official art of a golden clockman unit with clock hands on its back" },
    fakta: [[n("Unit di index", "Units in the index"), n("285", "285")], [n("DPS tertinggi di sini", "Highest DPS here"), n("Sinister Clockman, 400K", "Sinister Clockman, 400K")], [n("Farm favorit", "Favourite farm"), n("Reindeer Speakerman", "Reindeer Speakerman")]],
  }),
  halaman("traits", "Traits", traits, {
    judul: n("Trait Terbaik Skibidi Tower Defense", "Best Traits in Skibidi Tower Defense"),
    topik: n("Efek, Peluang & Biaya Gem", "Effects, Odds & Gem Costs"),
    kartu: n("Efek tiap trait, peluang, dan perkiraan gem", "Every effect, the odds and the gems you need"),
    ringkas: n(
      "Semua trait Skibidi Tower Defense: efek Grandmaster, Master, dan Prime III, peluangnya, dan trait yang cocok per unit.",
      "All Skibidi Tower Defense traits: what Grandmaster, Master and Prime III do, their odds and which trait suits which unit.",
    ),
    utama: { posisi: 15, id: "Gambar resmi unit speaker merah di antara kilat", en: "Official art of a red speaker unit surrounded by lightning" },
    fakta: [[n("Biaya satu roll", "Cost per roll"), n("50 gem", "50 gems")], [n("Trait terkuat", "Strongest trait"), n("Grandmaster, 0,02%", "Grandmaster, 0.02%")], [n("Untuk farm", "For farms"), n("Bargain III", "Bargain III")]],
  }),
  halaman("watchman-of-doom", "Watchman of Doom", watchman, {
    judul: n("Cara Mendapatkan Watchman of Doom", "How to Get Watchman of Doom"),
    topik: n("Skibidi Tower Defense Doomsday & Crafting", "Skibidi Tower Defense Doomsday & Crafting"),
    kartu: n("Buka Doomsday, resep, key, dan crate bahan", "Unlock Doomsday, the recipe, keys and crates"),
    ringkas: n(
      "Resep lengkap Watchman of Doom di Skibidi Tower Defense, cara membuka Doomsday, jumlah kemenangan, dan tim tercepat.",
      "The full Watchman of Doom recipe in Skibidi Tower Defense, how to unlock Doomsday, the wins you need and the fastest teams.",
    ),
    utama: { posisi: 25, id: "Gambar resmi Watchman of Doom di antara dua titan merah", en: "Official art of Watchman of Doom between two red titans" },
    fakta: [[n("Batas per akun", "Limit per account"), n("3", "3")], [n("Kemenangan yang dibutuhkan", "Wins needed"), n("sekitar 160 sampai 225", "about 160 to 225")], [n("DOOMBLADE", "DOOMBLADE"), n("0,5%, pasti dalam 200", "0.5%, guaranteed in 200")]],
  }),
  halaman("trading", "Trading", trading, {
    judul: n("Panduan Trading Skibidi Tower Defense", "Skibidi Tower Defense Trading Guide"),
    topik: n("Tag OG, Unit Dupe & Trade Aman", "OG Tags, Duped Units & Safe Trades"),
    kartu: n("Tag OG, unit dupe, ID unit, dan trade aman", "OG tags, duped units, unit IDs and safe trades"),
    ringkas: n(
      "Trading aman di Skibidi Tower Defense: cara mengenali unit dupe, arti tag OG, ID unit, dan yang dicek sebelum Accept.",
      "Trade safely in Skibidi Tower Defense: how to spot duped units, what the OG tag means, unit IDs and what to check first.",
    ),
    utama: { posisi: 15, id: "Gambar resmi unit berkepala kamera", en: "Official art of a unit with a camera for a head" },
    fakta: [[n("Tanda unit dupe", "Sign of a dupe"), n("Titik merah di ikon", "Red dot on the icon")], [n("Daftar nilai resmi", "Official value list"), n("Ditunda", "Postponed")], [n("Unit dupe", "Duped units"), n("Tidak bisa ditrade", "Can't be traded")]],
  }),
];
