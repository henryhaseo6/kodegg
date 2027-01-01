// Bee Swarm Simulator: halaman Anomaly (/panduan/anomalies/). Cara main, level, dan hadiah per rank dari wiki game-nya (halaman Anomaly, Rune, Rune Shards, Sunflower Beams,
// Bamboo Shoots, Rosebud Brambles; dibaca 1 Jan 2027). Wiki menandainya belum lengkap: angka yang berbeda antarhalaman ditulis dua-duanya atau dilewati.
// Bentuk rune per field dari bagan pemain di Discord resminya (lihat bee-swarm-susunan.mjs); pasangan combo-nya dicocokkan dengan bentuk combo di wiki. Tak ada yang diuji di dalam game.
import { b, g, n, BADGE } from "./bee-swarm-alat.mjs";

const s = (kunci, nama) => g(`combo-${kunci}`, `Susunan ${nama}`, `The ${nama.replace(/^The /, "")} layout`);

export const anomalies = {
  judul: n("Anomaly di Bee Swarm Simulator", "Anomalies in Bee Swarm Simulator"),
  ket: n(
    "Anomaly adalah tiga minigame baru dari update 25 Desember 2026: Bamboo Shoots, Sunflower Beams, dan Rosebud Brambles. Datanya dari wiki game-nya, yang masih dilengkapi, per 1 Januari 2027.",
    "Anomalies are three new minigames from the 25 December 2026 update: Bamboo Shoots, Sunflower Beams and Rosebud Brambles. The data comes from the game's wiki, which is still being filled in, as of 1 January 2027.",
  ),
  baris: [
    b("Cara memulai Anomaly", "How to start an Anomaly", "Anomaly dibuka lewat rune, lambang heksagon di dinding dekat tiga field. Rune hanya menyala kalau hive-mu punya Hive Combo aktif dengan bentuk yang sama.", "You open an Anomaly with a rune, a hexagon symbol on the wall near three fields. A rune only works if your hive has an active Hive Combo of the same shape.", {
      kelas: "hive-combos",
      langkah: [
        ["Cari rune di dekat Bamboo Field, Sunflower Field, atau Rose Field. Game memberi pesan di field mana rune acak muncul.", "Look for a rune near the Bamboo Field, Sunflower Field or Rose Field. The game posts a message saying where a random rune has appeared."],
        ["Cocokkan bentuknya dengan combo di hive-mu. Jenis bee-nya bebas, yang dilihat hanya bentuk.", "Compare its shape with the combos in your hive. Which bees you use doesn't matter, only the shape does."],
        ["Berdiri di sampingnya dan tekan tombol yang muncul.", "Stand next to it and press the prompt."],
        ["Muncul tulisan The Rune is silent? Artinya belum ada combo aktif dengan bentuk itu.", "Seeing The Rune is silent? It means you have no active combo of that shape."],
      ],
      foto: [g("rune-red", "Rune di dinding merah: tiga heksagon", "A rune on the red wall: three hexagons")],
    }),
    b("Rune acak dan rune permanen", "Random runes and permanent runes", "Ada dua jenis, dan rune acak tidak menaikkan rank-mu. Keduanya punya cooldown sendiri-sendiri.", "There are two kinds, and random runes don't raise your rank. Their cooldowns are separate.", {
      pajang: BADGE.slice(0, 3),
      butir: [
        ["Rune acak muncul tiap jam untuk seluruh server dan hilang sesudah 15 menit. Bentuknya tidak bisa diubah.", "Random runes appear every hour for the whole server and vanish after 15 minutes. You can't change their shape."],
        ["Rune permanen hanya terlihat olehmu. Badge Hive Combo Cadet (5 combo) membukanya di Bamboo, Hotshot (20) di Sunflower, dan Ace (50) di Rose.", "Only you can see your permanent runes. The Hive Combo badge Cadet (5 combos) unlocks one at Bamboo, Hotshot (20) at Sunflower and Ace (50) at Rose."],
        ["Rune permanen bisa dipakai lagi sesudah sekitar 2 jam. Halaman lain di wiki menulis 2 sampai 3 jam.", "A permanent rune is ready again after about 2 hours. Another wiki page says 2 to 3 hours."],
        ["Bentuk rune permanen boleh kamu ganti, juga dengan cooldown. Ganti kalau bentuknya tidak cocok dengan combo mana pun di hive-mu.", "You may change the shape of a permanent rune, also on a cooldown. Do it when the shape fits none of your combos."],
      ],
    }),
    b("Bentuk rune di tiap field", "Which rune shapes each field uses", "Tiap field hanya memakai sebagian bentuk. Pembagian ini dari bagan buatan pemain dan belum ada di wiki, tapi jumlahnya pas: bersama-sama, ketiganya mencakup semua 11 bentuk yang mungkin dari tiga sel.", "Each field only uses some of the shapes. This split comes from a player-made chart and isn't on the wiki yet, but it adds up: together the three fields cover all 11 shapes that three cells can make.", {
      butir: [
        ["Biru, Bamboo Field: garis tegak dan dua segitiga.", "Blue, Bamboo Field: a vertical line and two triangles."],
        ["Kuning, Sunflower Field: V, V terbalik, dan dua garis miring.", "Yellow, Sunflower Field: a V, an upside-down V and two slanted lines."],
        ["Merah, Rose Field: empat bentuk kait.", "Red, Rose Field: four hook shapes."],
      ],
      foto: [g("rune-bamboo", "Bentuk rune Bamboo Field", "Bamboo Field rune shapes"), g("rune-sunflower", "Bentuk rune Sunflower Field", "Sunflower Field rune shapes"), g("rune-rose", "Bentuk rune Rose Field", "Rose Field rune shapes")],
    }),
    b("Combo untuk rune Bamboo", "Combos for Bamboo runes", "Tiga combo cukup untuk semua rune Bamboo. Tidak satu pun dari contoh ini butuh Gifted atau Mutation.", "Three combos cover every Bamboo rune. None of these examples needs a Gifted bee or a Mutation.", {
      butir: [
        ["Garis tegak: Buzz Buds (Shy, Demo, Shocked), Red Buds (Shy, Rad, Riley), atau Candlestack (3 Fire).", "Vertical line: Buzz Buds (Shy, Demo, Shocked), Red Buds (Shy, Rad, Riley) or Candlestack (3 Fire)."],
        ["Segitiga dengan dua bee di kiri: Leafy Landmines (Looker, Bomber, Rascal), Mischief Maker (3 Rascal), atau The Three Kings (3 Lion).", "Triangle with two bees on the left: Leafy Landmines (Looker, Bomber, Rascal), Mischief Maker (3 Rascal) or The Three Kings (3 Lion)."],
        ["Segitiga dengan dua bee di kanan: The Defenders (2 Brave, Basic), Imploders (Bubble, Commander, Hasty), atau Detonation Team (Commander, Bomber, Demo).", "Triangle with two bees on the right: The Defenders (2 Brave, Basic), Imploders (Bubble, Commander, Hasty) or Detonation Team (Commander, Bomber, Demo)."],
      ],
      foto: [s("leafy-landmines", "Leafy Landmines"), s("the-defenders", "The Defenders")],
    }),
    b("Combo untuk rune Sunflower", "Combos for Sunflower runes", "Bentuk Sunflower paling mudah, karena banyak combo pertama pemain memakai V dan garis miring.", "Sunflower shapes are the easiest, since many first combos are a V or a slanted line.", {
      butir: [
        ["V: Red Team Go!, The Undyed, Microboosters, atau Explosively Cool.", "V: Red Team Go!, The Undyed, Microboosters or Explosively Cool."],
        ["V terbalik: Blue Team Go!, Bumble Buddies, atau Fusion Bomb (Bubble, Bomber, Fire).", "Upside-down V: Blue Team Go!, Bumble Buddies or Fusion Bomb (Bubble, Bomber, Fire)."],
        ["Miring naik ke kanan: Evapor-Hate (Cool, Demon, Bucko), Goo Unit (Honey, Brave, Gummy), atau Big Jug (Carpenter, Bumble, Bomber).", "Slanted up to the right: Evapor-Hate (Cool, Demon, Bucko), Goo Unit (Honey, Brave, Gummy) or Big Jug (Carpenter, Bumble, Bomber)."],
        ["Miring turun ke kanan: The Handsome (3 Honey), Stuck In Our Ways (2 Stubborn, Demo), atau Traitor (Demon, Riley, Bubble).", "Slanted down to the right: The Handsome (3 Honey), Stuck In Our Ways (2 Stubborn, Demo) or Traitor (Demon, Riley, Bubble)."],
      ],
      foto: [s("the-undyed", "The Undyed"), s("bumble-buddies", "Bumble Buddies"), s("evapor-hate", "Evapor-Hate"), s("the-handsome", "The Handsome")],
    }),
    b("Combo untuk rune Rose", "Combos for Rose runes", "Bentuk kait paling jarang dipakai orang, jadi siapkan sebelum kamu meraih badge Ace. Lihat arah kaitnya baik-baik, karena keempatnya mirip.", "Hook shapes are the ones people have least often, so prepare them before you reach the Ace badge. Check which way the hook points, since all four look alike.", {
      butir: [
        ["Dua bee di kiri, kait di kanan bawah: Emboldening Song (Bumble, Buoyant, Music) atau Fleeting Tune (Exhausted, Hasty, Music).", "Two bees on the left, hook at the bottom right: Emboldening Song (Bumble, Buoyant, Music) or Fleeting Tune (Exhausted, Hasty, Music)."],
        ["Kait di kiri atas, dua bee di kanan: TNT Time (2 Bomber, Demo) atau Swift Scooper (3 Hasty).", "Hook at the top left, two bees on the right: TNT Time (2 Bomber, Demo) or Swift Scooper (3 Hasty)."],
        ["Dua bee di kanan, kait di kiri bawah: Knock On Wood (Basic, Commander, Carpenter), Honey Fountain (Honey, Stubborn, Carpenter), atau Cool Catchers (Frosty, Cool, Puppy).", "Two bees on the right, hook at the bottom left: Knock On Wood (Basic, Commander, Carpenter), Honey Fountain (Honey, Stubborn, Carpenter) or Cool Catchers (Frosty, Cool, Puppy)."],
        ["Kait di kanan atas, dua bee di kiri: Secret Assault (3 Ninja) atau Lobflation (2 Buoyant, Honey).", "Hook at the top right, two bees on the left: Secret Assault (3 Ninja) or Lobflation (2 Buoyant, Honey)."],
      ],
      foto: [s("emboldening-song", "Emboldening Song"), s("tnt-time", "TNT Time")],
    }),
    b("Rune Shard: mulai tanpa combo", "Rune Shards: start without a combo", "Rune Shard memulai Anomaly di field tempat kamu berdiri, tanpa combo apa pun. Simpan untuk quest Onett atau saat kamu punya boost di field itu.", "A Rune Shard starts the Anomaly of the field you stand in, with no combo needed. Save them for Onett's quest or for when you have a boost on that field.", {
      butir: [
        ["Cooldown-nya 4 menit menurut wiki.", "Their cooldown is 4 minutes, says the wiki."],
        ["Belum jelas apakah Rune Shard menaikkan rank. Satu halaman wiki menulis iya untuk Bamboo Shoots, halaman lain hanya menyebut rune permanen.", "It isn't clear whether a Rune Shard raises your rank. One wiki page says it does for Bamboo Shoots, another names only permanent runes."],
        ["Gratis: satu di bawah ramp menuju Onett, di 30 Bee Zone.", "Free: one under the ramp leading to Onett, in the 30 Bee Zone."],
        ["Gift Box Beesmas: 1 di Lilac, lalu masing-masing 3 di Puffy, Rainbow, Mythic, dan Corrugated.", "Beesmas Gift Boxes: 1 in Lilac, then 3 each in Puffy, Rainbow, Mythic and Corrugated."],
        ["Quest Beesmas: 4 dari Robo Bear dan 10 dari Gummy Bear. Runes of Ruin di katalog berisi 10.", "Beesmas quests: 4 from Robo Bear and 10 from Gummy Bear. Runes of Ruin in the catalog holds 10."],
        ["Bamboo Shoots bisa menjatuhkannya, dan Slot-Swapper yang kamu sumbangkan ke Wind Shrine juga memberi Rune Shard.", "Bamboo Shoots can drop them, and donating Slot-Swappers to the Wind Shrine gives Rune Shards too."],
      ],
    }),
    b("Cara rank bekerja", "How ranks work", "Tiap field punya rank sendiri, dari 1 sampai 15. Rank naik setiap kali kamu menyelesaikan Anomaly yang kamu mulai sendiri dengan rune permanen, dan tiap rank membayar sekali.", "Each field has its own rank, from 1 to 15. It rises every time you finish an Anomaly that you started yourself with a permanent rune, and each rank pays once.", {
      butir: [
        ["Hadiah pasti di tiap rank: 1 Slot-Swapper, ditambah Blue Extract (Bamboo), Oil (Sunflower), atau Red Extract (Rose). Jumlahnya 1 di rank 1 sampai 5, 2 sampai rank 10, dan 3 sesudahnya.", "Guaranteed at every rank: 1 Slot-Swapper, plus Blue Extract (Bamboo), Oil (Sunflower) or Red Extract (Rose). You get 1 at ranks 1 to 5, 2 up to rank 10 and 3 after that."],
        ["Di Sunflower Beams, rank hanya naik kalau level yang kamu capai lebih tinggi dari rank-mu sekarang. Banyak pemain mengira ini bug.", "In Sunflower Beams your rank only rises if you reach a level above your current rank. Many players take this for a bug."],
        ["Satu pemain yang gagal di Bamboo Shoots tidak mendapat hadiah rank. Jangan mulai kalau kamu belum siap.", "One player who failed Bamboo Shoots got no rank reward. Don't start before you are ready."],
        ["Membantu Anomaly milik orang lain tetap memberi loot biasa, karena hadiah muncul untuk setiap orang yang ikut.", "Helping with someone else's Anomaly still gives normal loot, since rewards appear for everyone who contributed."],
      ],
    }),
    b("Cara main Bamboo Shoots", "How to play Bamboo Shoots", "Kamu menumbuhkan bambu dengan pollen, lalu memanjatnya sampai hadiah besar di puncak. Tidak ada musuh, jadi ini Anomaly paling aman untuk hive kecil.", "You grow bamboo with pollen, then climb it to the big reward at the top. There are no enemies, which makes it the safest Anomaly for a small hive.", {
      langkah: [
        ["Ikuti panah merah ke bambu yang masih tembus pandang, lalu kumpulkan pollen di sekitarnya sampai meterannya penuh.", "Follow the red arrow to a see-through shoot and collect pollen around it until its meter is full."],
        ["Lompat ke atasnya dan ambil token. Dari atas bambu, lompatanmu lebih tinggi.", "Jump on top and take the token. You jump higher from a bamboo shoot."],
        ["Ulangi di bambu berikutnya, yang lebih tinggi. Hadiah di bambu terakhir baru terbuka sesudah semuanya tumbuh.", "Repeat with the next, taller one. The reward on the last shoot only unlocks once all of them have grown."],
        ["Sering jatuh? Seorang pemain menyarankan melihat lurus ke bawah saat melompat.", "Keep falling off? One player suggests looking straight down while you jump."],
        ["Selesaikan, lalu pakai boost Bamboo Field yang kamu dapat untuk quest pollen biru.", "Finish it, then use the Bamboo Field boost you get for your blue pollen quests."],
      ],
    }),
    b("Kelangkaan dan hadiah Bamboo Shoots", "Bamboo Shoots rarity and rewards", "Bambu punya lima kelangkaan. Di rune acak ia acak, sedangkan di rune permanenmu ia ikut rank.", "Bamboo comes in five rarities. On random runes it is random, while on your permanent rune it follows your rank.", {
      butir: [
        ["Boost Bamboo Field: x1 dari Common dan Rare, x2 dari Epic dan Legendary, x3 dari Mythic.", "Bamboo Field boost: x1 from Common and Rare, x2 from Epic and Legendary, x3 from Mythic."],
        ["Legendary mulai rank 10 dan Mythic mulai rank 13. Mythic meminta pollen jauh lebih banyak, jadi ajak pemain lain.", "Legendary starts at rank 10 and Mythic at rank 13. Mythic needs far more pollen, so bring other players."],
        ["Rank 5: Silver Egg. Rank 9: Gold Egg. Rank 10: Ticket Voucher. Rank 15: Gifted Silver Egg dan Ticket Voucher.", "Rank 5: Silver Egg. Rank 9: Gold Egg. Rank 10: Ticket Voucher. Rank 15: Gifted Silver Egg and Ticket Voucher."],
        ["Rank 7 memberi Star Jelly, tapi satu halaman wiki mencatat 3 Smooth Dice juga mungkin.", "Rank 7 gives a Star Jelly, though one wiki page notes it can be 3 Smooth Dice instead."],
        ["Sesudah rank 15, bambu Mythic masih bisa memberi Loaded Dice, Purple Potion, Super Smoothie, dan kadang Ticket Voucher. Ini alasan terbaik untuk terus memainkannya.", "After rank 15, Mythic shoots can still give Loaded Dice, Purple Potions, Super Smoothies and sometimes a Ticket Voucher. That is the best reason to keep playing it."],
      ],
    }),
    b("Cara main Sunflower Beams", "How to play Sunflower Beams", "Tiga bunga matahari menyorot field selama 3 menit. Kumpulkan pollen di cahaya putih, hindari yang merah.", "Three sunflowers light up the field for 3 minutes. Collect pollen in the white light and avoid the red.", {
      butir: [
        ["Hanya pollen dari dalam lingkaran putih yang mengisi meteran. Tiap level naik, cahaya putih pindah ke bunga lain.", "Only pollen from inside the white circle fills the meter. With each level, the white light moves to another sunflower."],
        ["Cahaya merah yang menemukanmu akan mengejar pelan. Sesekali ia berbunyi lalu menyapu field dengan cepat, dan di situ damage-nya jauh lebih besar.", "A red light that finds you follows slowly. Now and then it makes a sound and sweeps the field fast, and that is when it really hurts."],
        ["Mulai level 12 ada cahaya keempat yang lambat tapi sakit. Ia mengikuti pemain terdekat.", "From level 12 a fourth beam joins in, slow but painful. It follows the nearest player."],
        ["Anomaly tidak berakhir kalau kamu kalah atau keluar dari field. Kembali saja dan lanjutkan sampai waktunya habis.", "The Anomaly doesn't end if you die or leave the field. Just come back and keep going until time runs out."],
        ["Kebutuhan pollen kira-kira berlipat dua tiap level, jadi naikkan boost Sunflower Field sebelum mulai.", "The pollen needed roughly doubles each level, so stack up your Sunflower Field boost before you start."],
      ],
    }),
    b("Hadiah Sunflower Beams dan level 13", "Sunflower Beams rewards and level 13", "Hadiahnya paling tipis dari ketiganya, tapi quest Gummy Bear meminta level 13. Pemain solo kebanyakan berhenti di level 10 sampai 12.", "It has the thinnest rewards of the three, but Gummy Bear's quest wants level 13. Most solo players stop at levels 10 to 12.", {
      butir: [
        ["Rank 5: Silver Egg. Rank 7: Star Jelly. Rank 9: Swirled Wax. Rank 10: Ticket Voucher. Rank 15: Gifted Gold Egg dan Ticket Voucher.", "Rank 5: Silver Egg. Rank 7: Star Jelly. Rank 9: Swirled Wax. Rank 10: Ticket Voucher. Rank 15: Gifted Gold Egg and Ticket Voucher."],
        ["Di akhir, field dipenuhi Sunflower Seed, Oil, dan Treat.", "At the end the field fills with Sunflower Seeds, Oil and Treats."],
        ["Untuk level 13, mainlah bersama pemain lain, atau ikuti saran seorang pemain: boost Sunflower Field x4 dan Super Smoothie.", "For level 13, play with other people, or follow one player's advice: a x4 Sunflower Field boost and Super Smoothies."],
      ],
    }),
    b("Cara main Rosebud Brambles", "How to play Rosebud Brambles", "Sebuah Rosebud tumbuh di tengah Rose Field, sementara duri merambat dari kedua tepinya. Kumpulkan pollen di dekat tiap bramble untuk membersihkannya sebelum sampai ke tengah.", "A Rosebud grows in the middle of the Rose Field while brambles creep in from both edges. Collect pollen next to each bramble to clear it before it reaches the centre.", {
      butir: [
        ["Bersihkan semua bramble untuk menaikkan level. Kalau ada yang tersisa saat waktunya habis, bramble itu maju dan yang baru muncul di belakangnya.", "Clear every bramble to level up. If one is left when time runs out, it moves closer and new ones grow behind it."],
        ["Permainan selesai saat bramble sampai ke Rosebud. Ia lalu meletus dan memberi semua hadiah yang terkumpul.", "The run is over when the brambles reach the Rosebud. It then pops and hands out the rewards."],
        ["Writhing Bramble (merah) mengirim duri yang tidak bisa dihancurkan melintasi field. Bersihkan induknya supaya berhenti.", "A Writhing Bramble (red) sends an unbreakable bramble across the field. Clear its source to stop it."],
        ["Tenacious Bramble (hijau) terus menghapus pollen yang kamu kumpulkan padanya dan tetangganya. Serang ini dulu, beramai-ramai.", "A Tenacious Bramble (green) keeps resetting the pollen collected on itself and its neighbours. Take it down first, together."],
      ],
    }),
    b("Persiapan dan hadiah Rosebud", "Preparing for the Rosebud, and its rewards", "Ini Anomaly tersulit untuk main sendiri. Hive merah unggul di sini, dan pemain hive merah memakainya untuk mencari Stinger.", "This is the hardest Anomaly to do alone. Red hives do best here, and they use it to farm Stingers.", {
      butir: [
        ["Pasang semua Sprinkler-mu supaya bunga cepat tumbuh lagi. Boost field dari dice, Glitter, atau Red Field Booster sangat membantu.", "Put down all your Sprinklers so the flowers grow back quickly. A field boost from dice, Glitter or the Red Field Booster helps a lot."],
        ["Pakai perlengkapan pollen merah seperti Demon Mask atau Fire Mask. Wiki menyarankan Precise Bee untuk level tinggi.", "Wear red pollen gear such as the Demon Mask or Fire Mask. The wiki recommends Precise Bee for the higher levels."],
        ["Vicious Bee di hive menambah Stinger dari bramble dan Rosebud sebesar 50%, atau 100% kalau Gifted.", "A Vicious Bee in your hive adds 50% more Stingers from brambles and the Rosebud, or 100% if it is Gifted."],
        ["Level 10 diminta quest Spirit Bear. Banyak pemain solo mentok di level 8 atau 9, jadi mulailah di server yang ramai.", "Spirit Bear's quest wants level 10. Many solo players get stuck at level 8 or 9, so start it in a busy server."],
        ["Rank 5: Silver Egg. Rank 7: Star Jelly. Rank 9: Purple Potion. Rank 10: Ticket Voucher. Rank 12: 10 Stinger. Rank 15: Gifted Gold Egg dan Ticket Voucher.", "Rank 5: Silver Egg. Rank 7: Star Jelly. Rank 9: Purple Potion. Rank 10: Ticket Voucher. Rank 12: 10 Stingers. Rank 15: Gifted Gold Egg and Ticket Voucher."],
      ],
    }),
    b("Anomaly mana yang didahulukan", "Which Anomaly to do first", "Urutan badge sudah menentukan jalannya: Bamboo, Sunflower, lalu Rose. Kebetulan itu juga urutan yang masuk akal.", "The badges already set the path: Bamboo, Sunflower, then Rose. That happens to be a sensible order too.", {
      pajang: ["Bamboo Field", "Sunflower Field", "Rose Field"],
      butir: [
        ["Baru punya 5 combo: mainkan Bamboo Shoots setiap rune permanenmu siap. Slot-Swapper dari sana membantumu menemukan combo berikutnya.", "Only 5 combos so far: play Bamboo Shoots whenever your permanent rune is ready. Its Slot-Swappers help you discover the next combos."],
        ["20 combo: tambahkan Sunflower Beams. Selesaikan sampai rank 10 untuk Ticket Voucher, lalu boleh kamu kurangi.", "20 combos: add Sunflower Beams. Take it to rank 10 for the Ticket Voucher, then you can ease off."],
        ["50 combo: tambahkan Rosebud, terutama kalau hive-mu merah atau kamu butuh Stinger.", "50 combos: add the Rosebud, above all if your hive is red or you need Stingers."],
        ["Gabungkan dengan quest: field Anomaly sering sama dengan field yang diminta bear.", "Combine them with quests: the Anomaly fields are often the ones the bears ask for."],
      ],
    }),
    b("Anomaly untuk quest Beesmas", "Anomalies for the Beesmas quests", "Enam NPC meminta Anomaly tahun ini. Perhatikan quest Onett: rune acak tidak dihitung di sana.", "Six NPCs want Anomalies this year. Mind Onett's quest: random runes don't count for it.", {
      kelas: "beesmas",
      butir: [
        ["Science Bear: naikkan level Sunflower Beams 10 kali, boleh dalam beberapa ronde.", "Science Bear: level up the Sunflower Beams 10 times, spread over several runs if you like."],
        ["Bucko Bee: tumbuhkan 50 Bamboo Shoots dan ambil 10 Blue Extract dari sana.", "Bucko Bee: grow 50 Bamboo Shoots and collect 10 Blue Extracts from them."],
        ["Riley Bee: kalahkan 500 Bramble dan ambil 10 Red Extract dari Rosebud. Red Extract muncul dari Rosebud-nya, jadi selesaikan rondenya.", "Riley Bee: defeat 500 Brambles and collect 10 Red Extracts from the Rosebud. They come from the Rosebud itself, so finish the run."],
        ["Spirit Bear: Rosebud level 10. Gummy Bear: Sunflower Beams level 13 dan 250 kali naik level.", "Spirit Bear: a level 10 Rosebud. Gummy Bear: level 13 Sunflower Beams and 250 level-ups."],
        ["Onett: aktifkan 25 Anomaly, hanya dengan rune permanen atau Rune Shard.", "Onett: activate 25 Anomalies, using only permanent runes or Rune Shards."],
      ],
    }),
  ],
};
