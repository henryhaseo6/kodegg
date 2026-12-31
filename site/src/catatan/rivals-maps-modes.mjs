// Halaman "Maps & Modes" di panduan RIVALS. Bahan: halaman Maps, tiap map, Arcade Server, Contracts, dan Explosive Barrel di
// robloxrivals.fandom.com (dibaca 31 Des 2026). Delta dan Split diumumkan di #updates Discord resminya (28 Nov dan 5 Des 2026).
// Wiki belum menulis isi Brawl, Clash, Delta, dan Split, dan disebut begitu. Tak ada yang diuji di dalam game.
import { g, t } from "./rivals-gambar.mjs";

export const map = {
  judul: t("Map, mode, dan senjata yang cocok", "Maps, modes and which weapons fit"),
  ket: t(
    "Dirangkum dari wiki komunitas dan pengumuman resmi, per 31 Desember 2026. Saran senjatanya dari kami, berdasarkan bentuk map dan jarak tembak.",
    "Based on the community wiki and the official announcements, as of 31 December 2026. The weapon advice is ours, based on each map's layout and weapon range.",
  ),
  baris: [
    {
      nama: t("Arti warna icon map", "What the map icon colours mean"),
      id: "Warna di pemilihan map menunjukkan tingkat kesulitannya, bukan ukurannya.",
      en: "The colour in the map vote shows how difficult a map is, not how big.",
      butir: {
        id: ["Hijau: mudah. Kuning: sedang. Merah: sulit.", "Putih: cuma ada di Private Server.", "Masih baru? Pilih yang hijau. Di map merah kamu bisa kalah karena jatuh, bukan karena ditembak."],
        en: ["Green: easy. Yellow: medium. Red: hard.", "White: only in Private Servers.", "New here? Vote green. On red maps you can lose to a fall instead of a bullet."],
      },
    },
    {
      nama: "Arena",
      id: "Map yang paling sering dipilih, dan yang pertama harus kamu hafal. Kedua sisinya sama persis.",
      en: "The map players choose most, and the first one to learn by heart. Both sides are identical.",
      butir: {
        id: ["Tidak ada barrel atau kaca, cuma ramp di kedua sisi.", "Dari ramp kamu mendapat tinggi untuk menembak lebih dulu.", "Wildcat, Shotgun, dan Assault Rifle semuanya cocok di sini."],
        en: ["No barrels or glass, just ramps on both sides.", "The ramps give you height to shoot first.", "The Wildcat, Shotgun and Assault Rifle all work here."],
      },
    },
    {
      nama: "Battleground",
      id: "Jembatan di tengah bisa ditutup dengan memukul tombol di dalamnya. Lawan yang menyeberang jadi terhambat.",
      en: "Hit a button inside the central bridge to close its middle. That slows down enemies who are crossing.",
      butir: {
        id: ["Balok panjang di dekat spawn adalah cover pertamamu.", "Mudah, dan ada di Ranked 2v2 dan 3v3. Daftar Ranked di wiki juga menulisnya untuk 1v1."],
        en: ["The long blocks near your spawn are your first cover.", "Easy, and part of Ranked 2v2 and 3v3. The wiki's Ranked list also names it for 1v1."],
      },
    },
    {
      nama: "Bridge",
      id: "Sempit, sedikit cover, dan banyak halangan. Ini map untuk pertarungan dekat.",
      en: "Tight, little cover and lots of obstacles. This is a map for close fights.",
      butir: {
        id: ["Shotgun, Shorty, dan melee paling untung.", "Bus kuning di tengah bisa dipanjat dengan Scythe untuk mendapat posisi tinggi."],
        en: ["The Shotgun, Shorty and melee weapons gain the most.", "Climb the yellow bus in the middle with a Scythe to get high ground."],
      },
    },
    {
      nama: t("Docks dan Station", "Docks and Station"),
      id: "Garis pandang panjang dan banyak atap. Sniper dan Crossbow paling kuat di sini.",
      en: "Long sightlines and plenty of roofs. The Sniper and Crossbow are at their best here.",
      butir: {
        id: [
          "Docks: kaca gedungnya bisa dipecahkan, dan jatuh ke air berarti langsung mati.",
          "Station: dua gedung yang bisa dimasuki di satu sisi, dan dua kereta di sisi lain.",
          "Tanpa Sniper, pakai triple jump untuk naik ke atap dan mengusir lawan dari sana.",
        ],
        en: [
          "Docks: you can break the windows, and falling into the water is instant death.",
          "Station: two buildings you can enter on one side, and two trains on the other.",
          "Without a Sniper, triple jump onto the roofs and push enemies off them.",
        ],
      },
    },
    {
      nama: t("Construction dan Dimension", "Construction and Dimension"),
      id: "Dua map sulit dengan banyak tempat jatuh. Lihat pijakanmu sebelum melihat lawan.",
      en: "Two hard maps with many places to fall. Watch your footing before you watch the enemy.",
      butir: {
        id: [
          "Construction: papan kayu penuh lubang di sekitar crane. Crane-nya bisa dipanjat untuk posisi tinggi.",
          "Dimension: portal besar di bawah membawamu ke platform atas.",
          "Bawa sesuatu untuk kembali, misalnya Scythe atau Fists.",
          "Airblast dan hantaman Maul bisa menjatuhkan lawan di tepi.",
        ],
        en: [
          "Construction: wooden planks full of holes around a crane. You can climb the crane for height.",
          "Dimension: the big portal at the bottom takes you to the upper platform.",
          "Bring something to save yourself, such as a Scythe or the Fists.",
          "Airblast and the Maul's hits can knock enemies off the edge.",
        ],
      },
    },
    {
      nama: "Onyx",
      id: "Sulit, dan dikelilingi lava. Lava memantulkanmu sambil memberi damage, jadi jatuh sekali belum tentu mati.",
      en: "Hard, and surrounded by lava. The lava bounces you and hurts you, so one fall is not always the end.",
      butir: {
        id: ["Menurut wiki, tiap sentuhan memberi 5 sampai 70 damage.", "Kedua tim muncul di pilar. Jangan berlama-lama di sana, karena posisimu mudah ditebak."],
        en: ["The wiki says each touch deals 5 to 70 damage.", "Both teams spawn on pillars. Do not stay there, because everyone knows where you are."],
      },
    },
    {
      nama: t("Splash dan Iceberg", "Splash and Iceberg"),
      id: "Dua map air dengan aturan yang berbeda, jadi jangan sampai tertukar.",
      en: "Two water maps with different rules, so do not mix them up.",
      butir: {
        id: ["Splash: airnya memantulkanmu sedikit, jadi kamu masih bisa kembali, kecuali kalau kamu sedang membeku. Ada trampolin di tengah.", "Iceberg: air berarti mati. Ada 3 titik spawn, menara logam, dan 2 explosive barrel."],
        en: ["Splash: the water bounces you a little, so you can still get back, unless you are frozen. There is a trampoline in the middle.", "Iceberg: water means death. It has 3 spawn points, metal towers and 2 explosive barrels."],
      },
    },
    {
      nama: t("Westown, Museum, dan Studio", "Westown, Museum and Studio"),
      id: "Map dengan bangunan dan beberapa lantai. Periksa balkon dan tangga dulu.",
      en: "Maps with buildings and several floors. Check balconies and stairs first.",
      butir: {
        id: [
          "Westown: 2 rumah besar yang bisa dimasuki, dan kereta berisi dinamit di tengah.",
          "Museum: tangga besar dan dua lorong ke lantai dua. Detektor logamnya berbunyi saat ada yang lewat, jadi dengarkan.",
          "Studio: dua balkon yang dicapai lewat tangga di depan tiap spawn.",
        ],
        en: [
          "Westown: 2 big houses you can enter, and a train with dynamite in the middle.",
          "Museum: a big staircase and two hallways to the second floor. The metal detector buzzes when someone walks through, so listen for it.",
          "Studio: two balconies, reached by the stairs in front of each spawn.",
        ],
      },
    },
    {
      nama: t("Crossroads, Playground, Village, dan Graveyard", "Crossroads, Playground, Village and Graveyard"),
      id: "Empat map yang lebih santai, tapi masing-masing punya satu jebakan.",
      en: "Four calmer maps, but each has one catch.",
      butir: {
        id: [
          "Crossroads: luas dan terbuka, jadi bawa senjata untuk jarak menengah.",
          "Playground: berliku seperti labirin, dengan ban yang memantulkanmu. Lawan mudah hilang dari pandangan.",
          "Village: api unggunnya memberi damage kalau kamu masuk ke sana.",
          "Graveyard: gelap dan tidak simetris, dengan rumah bertingkat dan gereja.",
        ],
        en: [
          "Crossroads: big and open, so bring a medium-range weapon.",
          "Playground: winding like a maze, with tyres that bounce you. Enemies slip out of sight easily.",
          "Village: the campfire hurts you if you walk into it.",
          "Graveyard: dark and not symmetrical, with a tall house and a church.",
        ],
      },
    },
    {
      nama: t("Map baru Season 4", "New Season 4 maps"),
      id: "Developer menjanjikan 4 map baru di Season 4. Delta datang 28 November dan Split 5 Desember 2026.",
      en: "The developers promised 4 new maps for Season 4. Delta arrived on 28 November and Split on 5 December 2026.",
      butir: {
        id: ["Brawl: arena persegi panjang dengan dinding miring, pintu, dan platform tinggi. Bagian tengahnya sedikit lebih rendah.", "Clash: satu sisi merah dan satu sisi biru.", "Bentuk Delta dan Split belum tercatat rinci, jadi kami tidak menebaknya.", "Factory sudah dihapus. Di wiki, Gate, Brawl, dan Delta masih berstatus eksperimen."],
        en: ["Brawl: a rectangular arena with slanted walls, doorways and raised platforms. The middle sits slightly lower.", "Clash: one red side and one blue side.", "The layouts of Delta and Split are not described in detail yet, so we do not guess.", "Factory has been removed. The wiki still marks Gate, Brawl and Delta as experimental."],
      },
    },
    {
      nama: "Explosive barrel",
      id: "Ada di Docks, Construction, Iceberg, dan Westown. Jangan berlindung di baliknya.",
      en: "Found on Docks, Construction, Iceberg and Westown. Do not take cover behind one.",
      butir: {
        id: ["Meledak setelah menerima 50 damage, dan memberi 75 damage.", "Itu setengah dari HP penuh, jadi tembak barrel-nya kalau lawan berdiri di dekatnya."],
        en: ["It blows up after taking 50 damage and deals 75.", "That is half of full health, so shoot the barrel when an enemy stands next to it."],
      },
    },
    {
      nama: t("Mode duel biasa", "Normal duels"),
      id: "Dari 1v1 sampai 5v5. Tim pertama yang memenangkan 5 ronde menang.",
      en: "From 1v1 to 5v5. The first team to win 5 rounds wins.",
      butir: {
        id: ["Beginner 2v2 cuma untuk pemain baru, dan tempat terbaik untuk memulai.", "3v3 ke atas memakai map versi Big yang lebih luas, jadi senjata jarak jauh lebih berguna.", "Ada juga 1v1v1 dan 2v2v2, dengan tiga pihak sekaligus."],
        en: ["Beginner 2v2 is only for new players, and the best place to start.", "3v3 and up use the larger Big versions of maps, so long-range weapons help more.", "There are also 1v1v1 and 2v2v2, with three sides at once."],
      },
    },
    {
      nama: "Free For All & Team Deathmatch",
      id: "Bagian dari Arcade Server: kamu bisa masuk kapan saja, dan kalah tidak merusak win streak.",
      en: "Part of the Arcade Servers: you can join at any time, and losing does not hurt your win streak.",
      butir: {
        id: ["Semua pemain punya 100 HP, bukan 150.", "Eliminasi memberi 2 poin, assist 1 poin.", "Tidak ada EXP di bawah level 100.", "Riot Shield, Subspace Tripmine, Smoke Grenade, Flashbang, dan War Horn tidak boleh dipakai.", "Cocok untuk pemanasan sebelum Ranked."],
        en: ["Everyone has 100 HP instead of 150.", "An elimination gives 2 points, an assist 1 point.", "No EXP below level 100.", "The Riot Shield, Subspace Tripmine, Smoke Grenade, Flashbang and War Horn are not allowed.", "Good for warming up before Ranked."],
      },
    },
    {
      nama: "Gun Game",
      id: "Semua mulai dengan senjata yang sama, dan tiap eliminasi memberi senjata baru.",
      en: "Everyone starts with the same weapon, and every elimination gives you a new one.",
      butir: {
        id: ["Di 26 poin kamu mendapat Glass Cannon, yang mengeliminasi dengan satu tembakan.", "Di 27 poin kamu mendapat Glast Shard. Satu backstab dengannya memenangkan match.", "Cara gratis untuk mencoba banyak senjata sebelum membeli."],
        en: ["At 26 points you get the Glass Cannon, which eliminates in one shot.", "At 27 points you get the Glast Shard. One backstab with it wins the match.", "A free way to try many weapons before you buy."],
      },
    },
    {
      nama: t("Mode bergilir untuk pemula", "Rotating modes for beginners"),
      id: "Mode ini berganti tiap jam di menu Play. Daftar lengkapnya ada di panduan utama.",
      en: "These modes change every hour in the Play menu. The main guide has the full list.",
      butir: {
        id: [
          "Default Duel: semua memakai senjata gratis, jadi harga senjata tidak berpengaruh.",
          "Mirror Matchup: semua mendapat loadout acak yang sama. Bagus untuk mencoba senjata Prime.",
          "RIVALS RNG: senjatamu ditentukan oleh dadu.",
          "Bunny Sniping: gravitasi rendah, dan latihan yang bagus untuk Sniper.",
        ],
        en: [
          "Default Duel: everyone uses the free weapons, so what you own does not matter.",
          "Mirror Matchup: everyone gets the same random loadout. Good for trying Prime weapons.",
          "RIVALS RNG: dice decide your weapons.",
          "Bunny Sniping: low gravity, and good Sniper practice.",
        ],
      },
      foto: [
        g("default-loadout", "Senjata gratis di Default Duel, dari art official", "The free weapons used in Default Duel, from the official art"),
        g("mirror-matchup", "Mirror Matchup, dari art official", "Mirror Matchup, from the official art"),
        g("rivals-rng", "RIVALS RNG, dari art official", "RIVALS RNG, from the official art"),
        g("bunny-sniping", "Bunny Sniping, dari art official", "Bunny Sniping, from the official art"),
      ],
    },
    {
      nama: t("Mode bergilir untuk main ramai", "Rotating modes for groups"),
      id: "Lebih seru dengan teman, karena aturannya berubah total.",
      en: "More fun with friends, because the rules change completely.",
      butir: {
        id: ["Head Honcho: lindungi ketua timmu dan kalahkan ketua lawan.", "Double Trouble: dua senjata sekaligus.", "Limitless Loadout: senjata apa pun di slot mana pun.", "Juggernaut: 1 lawan 7."],
        en: ["Head Honcho: protect your leader and take out theirs.", "Double Trouble: two weapons at once.", "Limitless Loadout: any weapon in any slot.", "Juggernaut: 1 against 7."],
      },
      foto: [
        g("head-honcho", "Head Honcho, dari art official", "Head Honcho, from the official art"),
        g("double-trouble", "Double Trouble, dari art official", "Double Trouble, from the official art"),
        g("limitless", "Limitless Loadout, dari art official", "Limitless Loadout, from the official art"),
      ],
    },
    {
      nama: "Map Contract",
      id: "Tiap map memberi hadiah untuk ronde yang kamu menangkan di sana, termasuk di Ranked.",
      en: "Every map rewards you for rounds you win on it, Ranked included.",
      butir: {
        id: [
          "10 ronde: 1 Key. 40: Charm Capsule. 100: Wrap Box.",
          "300 ronde: Finisher Pack. 600: 4 Key. 1.000: charm Diorama map itu.",
          "Bergantian antara beberapa map memberi Key lebih cepat daripada bertahan di satu map.",
        ],
        en: [
          "10 rounds: 1 Key. 40: a Charm Capsule. 100: a Wrap Box.",
          "300 rounds: a Finisher Pack. 600: 4 Keys. 1,000: that map's Diorama charm.",
          "Rotating between several maps earns Keys faster than staying on one.",
        ],
      },
    },
  ],
};
