// Catatan KodeGG untuk Road to Area 51 (Roblox, grup Road to Area 51 51718762). Bahan: #announcements dan #update-log Discord resminya
// (5 sampai 24 Des 2026, diekspor pemilik situs 25 Des 2026; kodenya di worker/src/pengumuman-manual.mjs), serta deskripsi, badge, dan
// event resminya di Roblox (API publik, 25 Des 2026).
//
// Developer hampir tak menulis cara bermain, jadi class, upgrade, boss, dan jalur akhir cerita dirangkum dari panduan pemain yang
// dicocokkan satu sama lain dan dengan badge resmi (tautannya di `panduan`). Yang cuma ada di satu sumber ditandai di `ket`-nya.
// Sengaja TIDAK ditulis: harga Robux, peluang crate berbayar, lowongan moderator dan content creator, kode pintu lab (berubah tiap run),
// peluang muncul Krampus (tak ada sumber yang pasti). Tak ada yang diuji di dalam game.
//
// New Years Eve Update dan jadwal Season 1: dua event resminya di Roblox (API publik, 31 Des 2026 22.24 UTC).
// 28 Des 2026: halaman topik (ending, boss, Stamps & crate) ada di area51-topik.mjs, dari export channel game-discussion.
import { topik } from "./area51-topik.mjs";
const t = (id, en) => ({ id, en });
const gambar = (nama, id, en) => ({ src: `/assets/catatan/road-to-area-51/${nama}.webp`, lebar: 768, tinggi: 432, id, en });

// Badge resmi tiap akhir cerita (nama badge → file ikonnya).
const BADGE = { Overseer: "made-it-out", Mothership: "took-the-city-back", "Grey Matter": "moonshot", "The Mountain": "moved-the-mountain", "North Pole": "home-for-christmas" };
const badge = (nama) => (BADGE[nama] ? `/assets/catatan/road-to-area-51/badge/${BADGE[nama]}.webp` : null);

export default {
  halaman: {
    topik: t("Ending, Class & Boss", "Endings, Classes & Bosses"),
    update: t(
      "Update Road to Area 51 terbaru: New Years Eve Update, Class Mastery, 2 class baru, event Natal, dan riwayat patch sejak rilis.",
      "The latest Road to Area 51 updates: the New Years Eve Update, Class Mastery, 2 new classes, the Christmas event and past patches.",
    ),
    panduan: t(
      "Panduan Road to Area 51: rute ending, kemampuan 22 class, boss, farming Stamps, peluang crate, dan mode North Pole.",
      "Road to Area 51 guide: ending routes, what 22 classes do, bosses, Stamps farming, crate odds and North Pole mode.",
    ),
  },
  gambarMilik: "Road to Area 51",
  gambarAsal: t("dari halaman, badge, dan event resminya di Roblox, serta screenshot pemain di Discord resminya", "comes from its official Roblox page, badges and events, plus player screenshots on its official Discord"),
  diperbarui: "2026-12-31T22:26:00Z",
  revisi: [
    { waktu: "2026-12-31T22:26:00Z", di: ["panduan"],
      id: "Ditambah: Class Mastery, yang membuka perk baru lewat level class sejak New Years Eve Update. Event resmi mode North Pole sudah berakhir.",
      en: "Added: Class Mastery, which unlocks new perks through class levels since the New Years Eve Update. The official North Pole mode event has ended." },
    { waktu: "2026-12-31T22:26:00Z", di: ["update"],
      id: "Ditambah: isi New Years Eve Update, termasuk class Weatherman dan Crash Test Dummy, serta jadwal Season 1 Hardcore.",
      en: "Added: what the New Years Eve Update brings, including the Weatherman and Crash Test Dummy classes, plus the Season 1 Hardcore date." },
    { waktu: "2026-12-31T22:26:00Z", di: ["stamps"],
      id: "Ditambah: PARTY BUS bisa didapat dengan Snowflake Tokens sejak New Years Eve Update.",
      en: "Added: the PARTY BUS can be earned with Snowflake Tokens since the New Years Eve Update." },
    { waktu: "2026-12-28T12:04:00Z", di: ["panduan", "badges"],
      id: "Halaman topik baru tentang badge, dengan 14 gambar dari dalam game: syarat dan cara mendapat Not a Scratch, Mint Condition, Unstoppable, Speed Bumps, dan badge langka lainnya.",
      en: "A new topic page on badges, with 14 in-game pictures: what Not a Scratch, Mint Condition, Unstoppable, Speed Bumps and other rare badges ask for and how players get them." },
    { waktu: "2026-12-28T11:36:00Z", di: ["panduan", "endings", "bosses", "stamps"],
      id: "Tiga halaman topik baru: ending, boss, dan Stamps & crate, dengan 22 gambar dari dalam game. Kemampuan Cowboy, Swordsman, dan Foreman dilengkapi, begitu juga harga kendaraan Natal dan badge So Close.",
      en: "Three new topic pages on endings, bosses and Stamps & crates, with 22 in-game pictures. Cowboy, Swordsman and Foreman perks were filled in, along with Christmas vehicle prices and the So Close badge." },
  ],
  ringkas: t(
    "Road to Area 51 adalah game bertahan hidup di Roblox untuk 1 sampai 4 pemain. Kalian naik truk bak terbuka sejauh 51 mil, dari kota pertanian sampai gurun alien, sambil mencari loot, menjaga bensin, dan melawan monster raksasa. Stamps dari kode dipakai untuk membeli class dan kendaraan.",
    "Road to Area 51 is a survival game on Roblox for 1 to 4 players. You ride an old flatbed truck for 51 miles, from farm towns to the alien desert, while you search for loot, keep the tank full and fight giant monsters. Stamps from codes buy classes and vehicles.",
  ),
  mendatang: [
    {
      sampai: "2027-01-01T05:00:00Z",
      id: ["Crate gratis tiap jam, sampai 1 Januari pukul 12.00 WIB", "Pada jam itu juga ada FIREWORK SHOW dan STAMP RAIN di lobby."],
      en: ["A free crate every hour, until 1 January at 05:00 UTC", "The FIREWORK SHOW and STAMP RAIN in the lobby are set for that same time."],
    },
    {
      sampai: "2027-01-04T05:00:00Z",
      id: ["2X Stamps, sampai 4 Januari pukul 12.00 WIB", "Berlaku sepanjang akhir pekan. Developer menulis batasnya tengah malam EST tanggal 4 Januari."],
      en: ["2X Stamps, until 4 January at 05:00 UTC", "It runs all weekend. The developer gives the end as midnight EST on 4 January."],
    },
    {
      sampai: "2027-01-09T22:00:42Z",
      id: ["Event New Years Eve Update, sampai 10 Januari pukul 05.00 WIB", "Itu jam berakhir event resminya. New Year Wheel disebut terbatas, tapi batas waktunya sendiri tidak ditulis."],
      en: ["The New Years Eve Update event, until 9 January at 22:00 UTC", "That is when the official event ends. The New Year Wheel is called limited time, but no end date is given for it."],
    },
    {
      sampai: "2027-01-09T22:00:50Z",
      id: ["SEASON 1: HARDCORE, 10 Januari pukul 05.00 WIB", "Ini jam mulai event resminya. Developer menyebutnya Hardcore Mode dan belum menjelaskan isinya."],
      en: ["SEASON 1: HARDCORE, 9 January at 22:00 UTC", "That is when the official event starts. The developer calls it Hardcore Mode and has not said what is in it."],
    },
  ],
  ejaan: [
    { kode: "XMASSMOKE", id: "di pengumuman Discord-nya tertulis XMASSNOW. Kalau salah satu ditolak, coba yang satunya", en: "the Discord announcement spells it XMASSNOW. If one is rejected, try the other" },
    { kode: "100KLAUNCH", id: "100K dan LAUNCH disambung tanpa spasi", en: "100K and LAUNCH joined together, no space" },
  ],
  ditolak: t(
    "Pastikan kamu sudah bergabung dengan grup Roblox-nya dan berada di server yang baru. Developer menulis kedua syarat itu saat membagikan kode pertamanya.",
    "Make sure you have joined the Roblox group and are in a new server. The developer gave both conditions with the first codes.",
  ),
  tier: {
    judul: t("Class terbaik menurut 4 tier list pemain", "Best classes according to 4 player tier lists"),
    ket: t(
      "Ini pendapat pemain, bukan daftar resmi. Kami bandingkan 4 tier list yang terbit 11 sampai 23 Desember 2026. S berarti class itu ada di dua tingkat teratas pada semua daftar yang menilainya, dan A pada 3 dari 4 daftar.",
      "This is player opinion, not an official list. We compared 4 tier lists published between 11 and 23 December 2026. S means the class sits in the top two tiers of every list that rates it, and A means 3 of the 4 lists.",
    ),
    daftar: [
      { nama: t("Semua peran", "All roles"), S: "Medic, Trucker, Sharpshooter, Rocket Scientist, Speedster", A: "Grey, Tinfoil, Juggernaut, Scavenger" },
    ],
    bawah: t(
      "Medic paling murah di antara class S. Lazarus dan Hustler terbelah, masing-masing 2 daftar di atas dan 2 di bawah. Rocket Scientist dan Speedster baru dinilai 2 daftar. Class dari update 24 Desember dan sesudahnya belum dinilai. Di Discord resminya, Vampire dan Rocket Scientist paling sering disebut sesudah update itu.",
      "Medic is the cheapest of the S classes. Lazarus and Hustler split the lists, with 2 rating them high and 2 rating them lower. Rocket Scientist and Speedster are only rated by 2 lists. The classes from the 24 December update and later are not rated yet. On the official Discord, Vampire and Rocket Scientist come up most often since that update.",
    ),
  },
  tabel: [
    {
      judul: t("Semua ending dan badge-nya", "Every ending and its badge"),
      ket: t(
        "Ikon dan jumlahnya dari badge resmi di Roblox, 28 Desember 2026. Badge The Mountain dan North Pole baru dibuat 24 Desember. New Years Eve Update memberi petunjuk ending baru, yang belum ada di tabel ini.",
        "Icons and counts come from the official Roblox badges on 28 December 2026. The Mountain and North Pole badges were only created on 24 December. The New Years Eve Update hints at a new ending, which is not in this table yet.",
      ),
      kolom: { id: ["Ending", "Syarat dan badge"], en: ["Ending", "Requirement and badge"] },
      ikon: { url: badge, kolom: [0] },
      data: {
        id: [
          ["Overseer", "Tanpa syarat. Didapat 6,9 juta kali."],
          ["Mothership", "Peledak dan 90 mph. Didapat 304 ribu kali."],
          ["Grey Matter", "Class Rocket Scientist. Didapat 1,3 juta kali."],
          ["The Mountain", "Class Grey. Didapat 306 ribu kali."],
          ["North Pole", "Mode North Pole. Didapat 1,1 juta kali."],
        ],
        en: [
          ["Overseer", "Nothing special. Earned 6.9 million times."],
          ["Mothership", "Explosive and 90 mph. Earned 304 thousand times."],
          ["Grey Matter", "Rocket Scientist class. Earned 1.3 million times."],
          ["The Mountain", "Grey class. Earned 306 thousand times."],
          ["North Pole", "North Pole mode. Earned 1.1 million times."],
        ],
      },
    },
  ],
  // Halaman topik di /panduan/<slug>/ (area51-topik.mjs).
  kelas: {
    topik: true,
    judul: t("Panduan per topik", "Guides by topic"),
    ket: t("Halaman yang lebih rinci, dengan gambar dari dalam game.", "More detailed pages, with pictures from the game."),
  },
  angka: [
    ...topik,
    {
      judul: t("Mulai dari mana", "Where to start"),
      ket: t(
        "Rangkuman saran pemain di Discord resminya, 5 sampai 28 Desember 2026. Class Mastery dan mode Hardcore dari catatan New Years Eve Update.",
        "A summary of player advice on the official Discord, 5 to 28 December 2026. Class Mastery and Hardcore mode come from the New Years Eve Update notes.",
      ),
      baris: [
        { nama: t("Tamatkan Overseer dulu", "Beat the Overseer first"), kelas: "endings", id: "Tetap di jalan raya sampai Area 51. Truk gratis tanpa class pun cukup, dan ending ini membuka class Grey.", en: "Stay on the highway all the way to Area 51. The free truck without a class is enough, and this ending unlocks the Grey class." },
        { nama: t("Beli Trucker, lalu Rocket Scientist", "Buy Trucker, then Rocket Scientist"), kelas: "stamps", id: "Trucker menghemat bensin di setiap run. Rocket Scientist membuka jalan ke dua ending lain.", en: "Trucker saves fuel in every run. Rocket Scientist opens the way to two more endings." },
        { nama: t("Belanja bekal sebelum senjata", "Buy supplies before guns"), id: "Dahulukan bensin, medkit, dan bandage di safe zone. Jukebox dan piano yang kamu temukan laku $90 per buah, kata satu pemain.", en: "Get gas, medkits and bandages first in the safe zones. A jukebox or piano you find sells for $90 each, according to one player." },
        { nama: t("Tanya semua NPC di saloon", "Ask every NPC in the saloon"), id: "Di setiap safe zone, salah satu dari mereka bisa memberi tahu kode brankas. Orangnya acak, dan di sebagian run tidak ada yang tahu.", en: "In each safe zone, one of them may tell you the safe code. It is a different person each time, and in some runs nobody knows it." },
        { nama: t("Pilih senjata yang tepat", "Pick the right guns"), id: "Heavy Sniper untuk boss, rifle otomatis untuk gerombolan. Tiga pemain menghindari shotgun, terutama saat melawan boss.", en: "A Heavy Sniper for bosses and an automatic rifle for crowds. Three players avoid shotguns, mostly in boss fights." },
        { nama: t("Bermain sendirian", "Playing solo"), kelas: "bosses", id: "Bisa, asalkan kamu menyelamatkan crew NPC sejak awal. Satu pemain butuh sekitar 45 menit dengan truk gratis.", en: "It works, as long as you rescue NPC crew early. One player needs about 45 minutes with the free truck." },
        { nama: t("Mengejar badge langka", "Hunting rare badges"), kelas: "badges", id: "Baca syaratnya di menu Badges sebelum berangkat. Unstoppable dan Speed Bumps butuh tempat yang musuhnya terus muncul, sedangkan Mint Condition butuh jalan yang bersih.", en: "Read the requirement in the Badges menu before you leave. Unstoppable and Speed Bumps need a place that keeps spawning enemies, while Mint Condition needs a clean drive." },
        { nama: t("Level dan Class Mastery", "Levels and Class Mastery"), id: "Sebelum New Years Eve Update, dua pemain bilang naik level tidak menambah kekuatan. Update itu membawa Class Mastery: naikkan level class untuk membuka perk baru. Mode Hardcore belum ada, tapi sudah dijadwalkan.", en: "Before the New Years Eve Update, two players said levels don't make you stronger. That update brought Class Mastery: level up a class to unlock new perks. Hardcore mode is not out yet, but it has a date." },
      ],
    },
    {
      judul: t("Cara mencapai tiap ending", "How to reach each ending"),
      ket: t(
        "Dirangkum dari panduan pemain sampai 24 Desember 2026. Mulailah dari Overseer, karena ending itu membuka class Grey yang dibutuhkan untuk The Mountain.",
        "Summarised from player guides up to 24 December 2026. Start with the Overseer, because that ending unlocks the Grey class you need for The Mountain.",
      ),
      baris: [
        { nama: "Overseer", kelas: "endings", id: "Ikuti jalan raya sampai Area 51 tanpa berbelok. Tembak 3 power relay di halaman depan, turun dengan lift S4, dan tahan serangan di lab. Overseer baru bisa dilukai setelah core di sekeliling ruangan hancur, dan ia bangkit sekali lagi setelah tampak kalah.", en: "Follow the highway to Area 51 and ignore every turn. Shoot the 3 power relays in the front yard, take the S4 lift down and hold the lab. The Overseer can only be hurt once the cores around the room are broken, and it gets up once more after it seems beaten." },
        { nama: "Mothership", id: "Belok kiri di papan \"City Road closed\" sesudah Timber Ridge. Barikadenya harus diledakkan, misalnya dengan roket Rocket Scientist, grenade launcher, atau dinamit. Sesudah itu lompati jembatan putus dengan kecepatan minimal 90 mph sambil menahan boost.", en: "Turn left at the \"City Road closed\" sign after Timber Ridge. The barricade has to be blown up, for example with a Rocket Scientist's rocket, a grenade launcher or dynamite. Then jump the broken bridge at 90 mph or more while holding boost." },
        { nama: t("Crash (gagal)", "Crash (failure)"), id: "Jalurnya sama dengan Mothership, tapi truknya jatuh di jembatan putus karena terlalu pelan. Kamu mendapat badge So Close di dalam game, tapi tidak ada badge Roblox-nya. Truk muncul lagi dan run berlanjut, jadi ada pemain yang tidak menganggapnya ending.", en: "Same route as the Mothership, but the truck is too slow and falls at the broken bridge. You get the So Close badge inside the game, but there is no Roblox badge for it. The truck respawns and the run goes on, so some players don't count it as an ending." },
        { nama: "Grey Matter", id: "Belok di roket raksasa dekat safe zone terakhir, lalu minta Rocket Scientist di timmu menyalakan panel peluncuran. Di bulan, belanja dulu di Halfmoon, kalahkan Thaw, dan hancurkan 4 pilar sebelum menembak otaknya.", en: "Turn off at the giant rocket near the last safe zone and have your Rocket Scientist start the launch panel. On the moon, shop at Halfmoon, beat the Thaw and break the 4 pillars before you shoot the brain." },
        { nama: "The Mountain", id: "Belok di gunung berapi dekat safe zone terakhir. Satu pemain ber-class Grey harus memindai wajahnya di gerbang. Sesudah melewati Roller dan Siphon, tembak lengan dan kaki boss All Hands, bukan badannya.", en: "Turn off at the volcano near the last safe zone. One player with the Grey class has to scan their face at the gate. After the Roller and the Siphon, shoot the arms and legs of the All Hands boss, not its body." },
      ],
    },
    {
      judul: t("Semua 22 class sebelum New Years Eve Update", "All 22 classes before the New Years Eve Update"),
      ket: t(
        "Dari kartu class di dalam game, dicatat pemain 10 sampai 24 Desember 2026. Kamu membawa satu class tiap run. New Years Eve Update menambah Weatherman dan Crash Test Dummy. Kemampuan keduanya dan perk Class Mastery belum kami lihat.",
        "From the class cards in the game, noted by players between 10 and 24 December 2026. You bring one class per run. The New Years Eve Update adds Weatherman and Crash Test Dummy. We have not seen their perks or the Class Mastery perks yet.",
      ),
      baris: [
        { nama: t("Survivor (gratis)", "Survivor (free)"), id: "Class awal tanpa kemampuan khusus.", en: "The starting class, with no perks." },
        { nama: "Medic (75 Stamps)", id: "Menyembuhkan dan membangkitkan teman 2x lebih cepat. Mulai dengan 2 First Aid.", en: "Heals and revives 2x faster. Starts with 2 First Aid kits." },
        { nama: "Mechanic (75 Stamps)", id: "Upgrade workbench 25% lebih murah, ditambah 25 scrap tiap run.", en: "Workbench upgrades cost 25% less, plus 25 scrap every run." },
        { nama: "Scavenger (175 Stamps)", id: "Melihat loot menembus dinding. Mulai dengan Crowbar dan 5 slot tas tambahan.", en: "Sees loot through walls. Starts with a Crowbar and 5 extra backpack slots." },
        { nama: "Firebug (175 Stamps)", id: "3 Molotov yang terisi lagi. Apinya menular antar musuh dan membakar 2x lebih kuat.", en: "3 Molotovs that refill. Fire spreads between enemies and burns 2x as hard." },
        { nama: "Hustler (250 Stamps)", id: "Menjual barang 1,5x lebih mahal di Trading Post, ditambah $100 tiap run.", en: "Sells items for 1.5x at the Trading Post, plus $100 every run." },
        { nama: "Trucker (250 Stamps)", id: "Truk 30% lebih irit dan kecepatan puncaknya +10%. Dapat Gas Can tiap run.", en: "The truck uses 30% less fuel and its top speed goes up 10%. Gets a Gas Can every run." },
        { nama: "Sharpshooter (250 Stamps)", id: "Damage headshot +25%, bidikan stabil, dan Scout Rifle dengan scope 4x.", en: "Headshot damage +25%, a steady scope and a Scout Rifle with a 4x scope." },
        { nama: "Tinfoil (250 Stamps)", id: "Menemukan alien tech untuk dijual, melihat alien menembus dinding, dan menerima damage 25% lebih kecil dari alien.", en: "Finds alien tech to sell, sees aliens through walls and takes 25% less damage from them." },
        { nama: "Vampire (375 Stamps)", id: "Serangannya memulihkan darah dan larinya cepat di malam hari, tapi terbakar sinar matahari.", en: "Hits restore health and it is fast at night, but it burns in sunlight." },
        { nama: "Speedster (400 Stamps)", id: "Kecepatan truk +10%, lari dan reload lebih cepat, tapi bensin 20% lebih boros.", en: "Truck speed +10%, faster sprint and reload, but 20% more fuel used." },
        { nama: "Juggernaut (500 Stamps)", id: "Damage yang diterima turun 50% dan tidak bisa terpental, tapi 10% lebih lambat.", en: "Takes 50% less damage and can't be knocked back, but moves 10% slower." },
        { nama: "Lazarus (500 Stamps)", id: "Bangkit sendiri sekali tiap run dengan gelombang kejut.", en: "Gets back up on its own once per run, with a shockwave." },
        { nama: "Rocket Scientist (750 Stamps)", id: "RPG-7 dengan 4 roket tiap run dan ledakan 50% lebih luas. Satu-satunya class yang bisa meluncurkan roket ke bulan.", en: "An RPG-7 with 4 rockets every run and a 50% bigger blast. The only class that can launch the rocket to the moon." },
        { nama: "Hotshot (750 Stamps)", id: "Damage pistol +25% dan pelurunya memantul ke zombie kedua, tapi darah maksimalnya 20% lebih kecil.", en: "Pistol damage +25% and shots bounce to a second zombie, but 20% less maximum health." },
        { nama: t("Foreman (1.000 Stamps)", "Foreman (1,000 Stamps)"), id: "Damage +15% sesudah mil ke-26, dan tiap pukulan ke-3 menghantam lebih keras. Satu daily quest pilihanmu dibayar 2x.", en: "Damage +15% after mile 26, and every 3rd hit slams. One daily quest of your choice pays 2x." },
        { nama: t("Cowboy (1.000 Stamps)", "Cowboy (1,000 Stamps)"), id: "Dari update 24 Desember. Mulai dengan laso dan sebuah revolver. Kartu lengkapnya belum kami lihat.", en: "From the 24 December update. Starts with a lasso and a revolver. We haven't seen its full card yet." },
        { nama: t("Yeti (1.500 Stamps)", "Yeti (1,500 Stamps)"), id: "Dari update 24 Desember. Lemparan bola saljunya mengubah musuh jadi manusia salju.", en: "From the 24 December update. Its snowballs turn enemies into snowmen." },
        { nama: "Grey", id: "Terbuka setelah menamatkan ending Overseer. Alien mengabaikanmu sampai kamu menyerang, dan kamu bisa melihat dalam gelap.", en: "Unlocks after you beat the Overseer ending. Aliens ignore you until you attack, and you can see in the dark." },
        { nama: "Astronaut", id: "Terbuka setelah menamatkan ending Grey Matter di bulan. Punya Jetpack dan Moon Hammer.", en: "Unlocks after you beat the Grey Matter ending on the moon. Comes with a Jetpack and a Moon Hammer." },
        { nama: "Santa", id: "Terbuka setelah menamatkan mode North Pole. Snowflake Tokens 1,5x, darah +15%, dan damage +10%.", en: "Unlocks after you beat North Pole mode. 1.5x Snowflake Tokens, +15% health and +10% damage." },
        { nama: "Swordsman", kelas: "stamps", id: "Dari Polar Vault, crate Natal seharga 600 Stamps, dengan peluang 5,01%. Lari +15% tapi damage senjata api -35%. Tahan tombol block untuk menangkis, tekan singkat untuk melempar pedangnya (klik kanan di PC).", en: "From the Polar Vault, a Christmas crate that costs 600 Stamps, at 5.01% odds. Sprint +15% but gun damage -35%. Hold the block button to deflect, tap it to throw the swords (right click on PC)." },
      ],
    },
    {
      judul: t("Upgrade truk di workbench", "Truck upgrades at the workbench"),
      ket: t(
        "Harga scrap yang dilihat pemain di dalam game, Desember 2026. Harga Steel Ram dan Trailer Gun dari mode North Pole. Class Mechanic membayar 25% lebih murah.",
        "Scrap prices players saw in the game, December 2026. Steel Ram and Trailer Gun prices are from North Pole mode. The Mechanic class pays 25% less.",
      ),
      baris: [
        { nama: "Bed Gun (20 scrap)", id: "Minigun di bak truk.", en: "A minigun on the truck bed." },
        { nama: "Front Armor (20 scrap)", id: "Menerobos rongsokan dan mendorong zombie.", en: "Plows through wrecks and shoves zombies." },
        { nama: "Spare Drums (25 scrap)", id: "Tangki bensin +25%.", en: "Fuel tank +25%." },
        { nama: "Blower (35 scrap)", id: "Kecepatan puncak +8 mph.", en: "Top speed +8 mph." },
        { nama: "Tow Trailer (40 scrap)", id: "Bak kedua yang ditarik truk.", en: "A second bed towed behind the truck." },
        { nama: "Jerry Cans (40 scrap)", id: "Tangki bensin +25%, butuh Spare Drums.", en: "Fuel tank +25%, needs Spare Drums." },
        { nama: "Roof Gun (45 scrap)", id: "Menembak dari atap, butuh Bed Gun.", en: "Lets you shoot from the roof, needs Bed Gun." },
        { nama: "Steel Ram (55 scrap)", id: "2 scrap tiap musuh yang ditabrak, butuh Front Armor.", en: "2 scrap for each enemy you run over, needs Front Armor." },
        { nama: "Flood Lights (60 scrap)", id: "Lampu sorot untuk malam hari.", en: "Floodlights for the night." },
        { nama: "Boost Tanks (70 scrap)", id: "Kecepatan puncak +6 mph, butuh Blower.", en: "Top speed +6 mph, needs Blower." },
        { nama: "Trailer Gun (75 scrap)", id: "Senjata untuk menjaga bagian belakang, butuh Tow Trailer.", en: "A gun that covers the rear, needs Tow Trailer." },
      ],
    },
    {
      judul: t("Kendaraan di Garage yang dibeli dengan Stamps", "Garage vehicles you buy with Stamps"),
      ket: t(
        "Dibandingkan dengan Old Faithful, truk awal yang gratis. Dicatat pemain 10 sampai 25 Desember 2026. Bensin plus berarti lebih irit. Stat Night Runner dan High Command belum kami temukan.",
        "Compared with Old Faithful, the free starter truck. Players noted these between 10 and 25 December 2026. A plus for fuel means better economy. We have not found stats for Night Runner and High Command.",
      ),
      baris: [
        { nama: "Skoolie (200 Stamps)", id: "Kecepatan -5%, akselerasi -5%, bensin +28%.", en: "Speed -5%, acceleration -5%, fuel +28%." },
        { nama: "Tractor (250 Stamps)", id: "Kecepatan -14%, akselerasi +30%, bensin +11%.", en: "Speed -14%, acceleration +30%, fuel +11%." },
        { nama: "Engine 51 (300 Stamps)", id: "Kecepatan +6%, akselerasi +10%, bensin +5%.", en: "Speed +6%, acceleration +10%, fuel +5%." },
        { nama: "Bulwark (400 Stamps)", id: "Kecepatan +12%, akselerasi -16%, bensin +16%.", en: "Speed +12%, acceleration -16%, fuel +16%." },
        { nama: "Dune Runner (500 Stamps)", id: "Kecepatan +16%, akselerasi +22%, bensin -23%. Dua pemain memadukannya dengan Trucker supaya tidak boros.", en: "Speed +16%, acceleration +22%, fuel -23%. Two players pair it with Trucker to cancel the extra fuel use." },
        { nama: t("Frostline 51 (3.000 Stamps)", "Frostline 51 (3,000 Stamps)"), id: "Kecepatan +13%, akselerasi +16%, bensin +27%. Kereta Natal ini paling sering dipuji, dan crew NPC bisa memakai Bed Gun dan Roof Gun-nya. Kekurangannya: atapnya menutupi pandangan orang pertama.", en: "Speed +13%, acceleration +16%, fuel +27%. This Christmas train gets the most praise, and the NPC crew can use both its Bed Gun and Roof Gun. The downside: its roof blocks the first-person view." },
        { nama: t("Toy Truck (1.000 Stamps) dan Candy Cruiser (2.000 Stamps)", "Toy Truck (1,000 Stamps) and Candy Cruiser (2,000 Stamps)"), id: "Kendaraan Natal. Harganya dari layar Garage, stat-nya belum kami lihat.", en: "Christmas vehicles. Prices come from the Garage screen. We have not seen their stats." },
        { nama: "Arctic Crawler", kelas: "stamps", id: "Tidak dijual dengan Stamps, tapi dengan 10.000 Snowflake Tokens.", en: "Not sold for Stamps, but for 10,000 Snowflake Tokens." },
      ],
    },
    {
      judul: t("Boss di jalan dan titik lemahnya", "Road bosses and their weak spots"),
      ket: t(
        "Dari panduan pemain dan kartu Index di dalam game, Desember 2026. Boss yang muncul berganti tiap run. Warna merah di jalan menandai tempat serangan berikutnya.",
        "From player guides and the in-game Index cards, December 2026. The bosses you meet change from run to run. Red marks on the road show where the next attack lands.",
      ),
      baris: [
        { nama: "Lamplighter", kelas: "bosses", id: "Hollow Pines, saat berkabut. Jauhi lingkaran cahayanya dan tembak lampunya.", en: "Hollow Pines, in fog. Stay out of its circle of light and shoot the lamp." },
        { nama: "Ironback", id: "Hollow Pines, saat udara cerah. Hindari terjangannya, lalu tembak bagian oranye yang menyala di perut. Isi bensin dulu supaya truk tidak mogok di sampingnya.", en: "Hollow Pines, in clear weather. Dodge the charge, then shoot the glowing orange belly. Fill up first so the truck doesn't stall next to it." },
        { nama: "Nest", id: "Pom bensin penuh telur merah sesudah Timber Ridge. Tembak pompanya, bukan telurnya.", en: "A gas station covered in red eggs after Timber Ridge. Shoot the pumps, not the eggs." },
        { nama: "Stiltwalker", id: "Sagebrush Flats. Jalan lurus, hindari kakinya, dan tembak tengkoraknya. Tembakan di sana juga membuatnya melepas teman yang ditangkap.", en: "Sagebrush Flats. Drive straight, avoid its legs and shoot the skull. Hits there also make it drop a captured teammate." },
        { nama: "Krampus", id: "Sagebrush Flats, terbatas sejak update 19 Desember. Siapkan medkit dan peluru minigun. Ia mengincar truk, jadi terus melaju atau turun dan menjauh.", en: "Sagebrush Flats, for a limited time since the 19 December update. Bring medkits and minigun ammo. He goes for the truck, so keep driving or get out and move away from it." },
        { nama: "Patient Zero", id: "Jalan tanah sesudah Copper Junction. Tembak lubang di wajahnya dan hindari mobil yang dilemparnya.", en: "The dirt road after Copper Junction. Shoot the holes in its face and dodge the cars it throws." },
        { nama: "Grinning Man", id: "Jalan raya sesudah Copper Junction. Ia hanya bergerak saat tidak dilihat, jadi minta satu orang terus mengawasinya.", en: "The highway after Copper Junction. It only moves when nobody is looking, so have one player keep watching it." },
        { nama: "Sand Worm", id: "Antara Rachel dan Last Chance. Pindah jalur saat muncul tulisan \"THE GROUND IS MOVING\", lalu tembak mulutnya.", en: "Between Rachel and Last Chance. Change lanes when \"THE GROUND IS MOVING\" appears, then shoot its mouth." },
        { nama: "Harvester", id: "City Road, jalur ke Mothership. Tembak core hijau di badannya dan jangan tabrak mobil yang dilemparnya.", en: "City Road, on the way to the Mothership. Shoot its green cores and don't ram the cars it throws." },
        { nama: "Mothman", id: "City Road. Pindah jalur saat satu lajur penuh berwarna merah. Kalau ia hinggap di truk, tembak sampai lepas.", en: "City Road. Change lanes when a whole lane turns red. If it lands on the truck, shoot it off." },
      ],
    },
    {
      judul: t("Mode Road to the North Pole", "Road to the North Pole mode"),
      ket: t(
        "Dari catatan update resmi, satu panduan pemain, dan jawaban di Discord, 24 sampai 28 Desember 2026. Event resminya sudah berakhir 1 Januari pukul 05.00 WIB. Catatan New Years Eve Update tidak menyebut apakah modenya masih bisa dimainkan.",
        "From the official update notes, one player guide and Discord answers, 24 to 28 December 2026. The official event ended on 31 December at 22:00 UTC. The New Years Eve Update notes don't say whether the mode is still playable.",
      ),
      baris: [
        { nama: t("Cara masuk", "How to start"), id: "Dekati truk di lobby, lalu pilih North Pole di bagian Modes. Catatan update-nya tidak menyebut syarat class atau level.", en: "Walk up to a truck in the lobby and pick North Pole under Modes. The update notes don't ask for a class or level." },
        { nama: t("Kota yang dilewati", "Towns on the way"), id: "Snowbell, Tinselwood, Icicle Harbor, lalu Mistletoe Market. Isi bensin di semuanya dan bawa beberapa gas can sebagai cadangan.", en: "Snowbell, Tinselwood, Icicle Harbor and then Mistletoe Market. Fill up in all of them and carry a few gas cans as a reserve." },
        { nama: t("Elf Crewmates", "Elf Crewmates"), id: "Cari papan hijau bertuliskan Help atau Free. Satu run muat 4 elf, dan mereka ikut menembak sampai boss terakhir. Tiap elf baru di Index memberi 50 Stamps.", en: "Look for green signs that say Help or Free. A run fits 4 elves, and they shoot alongside you up to the final boss. Each new elf in the Index pays 50 Stamps." },
        { nama: t("Cara membebaskan elf", "How to free the elves"), id: "Perhentiannya berganti tiap run. Ini tugas yang sudah tercatat di panduan pemain.", en: "The stops change from run to run. These are the tasks recorded in the player guide.",
          butir: {
            id: ["Ruth: gali salju di roda, pasang kabel ke winch di tepi danau, lalu tahan E.", "Walt: naik tangga di pohon raksasa sambil menembak laba-laba hiasan.", "Earl: habisi alien yang menjaga 4 rusa kutub.", "Dusty: tarik tuas tungku supaya kereta batu bara melelehkan es pertama, isi lagi untuk es berikutnya, lalu tembak mesin di langit-langit.", "Lulu: tembak 5 lonceng dengan senjata api, bukan pedang."],
            en: ["Ruth: dig the snow away from the wheels, hook the cable to the winch by the lake, then hold E.", "Walt: climb the stairs around the giant tree while you shoot the ornament spiders.", "Earl: clear the aliens that guard the 4 reindeer.", "Dusty: pull the furnace lever so the coal cart melts the first ice, refill it for the next one, then shoot the machine on the ceiling.", "Lulu: shoot the 5 bells with a gun, not a blade."],
          } },
        { nama: t("Boss di jalan", "Bosses on the road"), kelas: "bosses", id: "Krampus: tembak mulutnya. Frostbitten: tembak wajahnya. Snow Serpent: terus melaju sampai ia menyerah.", en: "Krampus: shoot the mouth. Frostbitten: shoot the face. Snow Serpent: keep driving until it gives up." },
        { nama: "Mecha Santa", id: "Boss terakhir di bengkel Santa. Tembak bola emas di mulutnya saat rahangnya terbuka dan bar darahnya kuning. Saat bar-nya merah, tembakan hampir tidak terasa.", en: "The final boss in Santa's workshop. Shoot the golden ball in its mouth while the jaw is open and the health bar is yellow. While the bar is red, shots barely hurt it." },
        { nama: t("Badge The Nice List", "The Nice List badge"), kelas: "badges", id: "Syaratnya belum jelas. Pemain mengutip kata \"clean ride\" dan \"never going down past the door\", dan menafsirkannya sebagai jangan menabrak dan jangan tumbang sesudah masuk pintu. Satu pemain sudah melakukannya dan menyelamatkan elf, tapi tetap tidak mendapatkannya.", en: "Nobody is sure how it works. Players quote the words \"clean ride\" and \"never going down past the door\", and read them as no crashing and not going down after the door. One player did that and saved an elf, and still didn't get it." },
        { nama: t("Hadiah", "Rewards"), id: "Satu run memberi sekitar 430 sampai 440 Stamps, menurut dua pemain. Kemenangan pertama membuka class Santa. Snowflake Tokens dari sini bisa ditabung untuk Arctic Crawler, yang harganya 10.000.", en: "One run pays about 430 to 440 Stamps, according to two players. Your first win unlocks the Santa class. Save the Snowflake Tokens you earn here for the Arctic Crawler, which costs 10,000." },
      ],
    },
    {
      judul: t("Bensin, uang, dan Stamps", "Fuel, cash and Stamps"),
      ket: t(
        "Dari catatan update resmi dan panduan pemain, Desember 2026.",
        "From the official update notes and player guides, December 2026.",
      ),
      baris: [
        { nama: t("Bensin", "Fuel"), id: "Ambil gas can di sepanjang jalan dan sedot mobil kosong dengan truk parkir di dekatnya. Keduanya gratis. Pompa di Elder Creek menjual $1,04 per unit.", en: "Pick up gas cans along the road and siphon abandoned cars with the truck parked close by. Both are free. The pump in Elder Creek charges $1.04 per unit." },
        { nama: "Cash", id: "Dari menjual loot di Trading Post. Di Last Chance, safe zone terakhir, pakai untuk peluru dan medkit, bukan bensin.", en: "From selling loot at the Trading Post. At Last Chance, the last safe zone, spend it on ammo and medkits, not fuel." },
        { nama: "Scrap", id: "Dari rongsokan mobil dan monster raksasa. Dipakai di workbench truk.", en: "From wrecked cars and giant monsters. You spend it at the truck's workbench." },
        { nama: "Stamps", kelas: "stamps", id: "Tersimpan antar run. Didapat dari bermain, daily quests dekat Garage, kartu Index untuk monster yang pernah kamu temui, dan kode.", en: "Kept between runs. You earn them by playing, from the daily quests near the Garage, from Index cards for monsters you have met, and from codes." },
        { nama: t("Crew NPC", "NPC crew"), id: "Selamatkan minimal 1 NPC di awal perjalanan. Ia menembakkan Bed Gun selagi kamu menyetir, tapi tidak memakai Trailer Gun.", en: "Rescue at least 1 NPC early in the run. They fire the Bed Gun while you drive, but they don't use the Trailer Gun." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Hadiah UPD51 tercatat berbeda", "Developer tidak menulis hadiahnya. Sebagian daftar kode mencatat Stamps (25 atau 50), sebagian lagi bendera untuk truk."],
      en: ["Lists disagree on the UPD51 reward", "The developer never said what it gives. Some code lists say Stamps (25 or 50), others say a flag for your truck."],
    },
    {
      soal: "kode",
      id: ["Sebagian kode hanya ada di lobby", "Saat gamenya melewati 5 ribu like pada 8 Desember, developer menaruh kode khusus di papan like di lobby, bukan di Discord. Cek papan itu setiap kali kamu masuk."],
      en: ["Some codes only appear in the lobby", "When the game passed 5 thousand likes on 8 December, the developer put a special code on the like sign in the lobby, not on Discord. Check that sign whenever you join."],
    },
    {
      id: ["SNOWFLAKE SHOWER tiap hari pukul 05.00 WIB", "Selama event Natal, Snowflake Tokens turun di lobby setiap hari pada jam itu. Token juga didapat dari musuh Natal, dan dipakai untuk memutar roda hadiah terbatas. Catatan New Years Eve Update tidak menyebut apakah ini masih berjalan."],
      en: ["SNOWFLAKE SHOWER every day at 5 PM EST (22:00 UTC)", "During the Christmas event, Snowflake Tokens fall in the lobby at that time every day. Christmas enemies drop them too, and they spin the limited time reward wheel. The New Years Eve Update notes don't say whether this is still running."],
    },
    {
      id: ["Hanya ada satu Discord resmi", "Developer memperingatkan pada 13 Desember bahwa banyak server meniru namanya. Menurut mereka, satu-satunya undangan resmi adalah discord.gg/area51roblox."],
      en: ["There is only one official Discord", "On 13 December the developer warned that many servers are impersonating the game. They say the only official invite is discord.gg/area51roblox."],
    },
  ],
  panduan: {
    judul: t("Panduan lengkap dari pemain", "Full guides by players"),
    ket: t(
      "Fakta di halaman ini kami cocokkan dengan panduan berikut. Semuanya berbahasa Inggris dan punya screenshot tiap langkahnya.",
      "We checked the facts on this page against these guides. They come with screenshots of the steps.",
    ),
    daftar: [
      { nama: "How to get all five endings", url: "https://cixgaming.com/articles/road-to-area-51-endings/", oleh: "cixgaming", waktu: "2026-12", kelas: ["endings"], id: "tiap belokan dan langkah boss terakhirnya", en: "every turn-off and the final boss steps" },
      { nama: "Every boss and monster", url: "https://cixgaming.com/articles/road-to-area-51-all-bosses/", oleh: "cixgaming", waktu: "2026-12", kelas: ["bosses", "endings"], id: "semua monster raksasa ditambah 14 musuh kecil", en: "every giant plus 14 smaller enemies" },
      { nama: "Road to the North Pole", url: "https://cixgaming.com/articles/road-to-area-51-north-pole/", oleh: "cixgaming", waktu: "2026-12", kelas: ["badges"], id: "cara membebaskan tiap elf dan fase Mecha Santa", en: "how to free each elf and the Mecha Santa phases" },
      { nama: "Classes and Vehicles", url: "https://allthings.how/road-to-area-51-classes-and-vehicles-every-stamp-price-and-truck-stat/", oleh: "All Things How", waktu: "2026-12", id: "kartu class dan panel Specs tiap truk", en: "class cards and the Specs panel of each truck" },
    ],
  },
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/area51roblox",
    id: ["Dirangkum dari pengumuman di", "Discord resmi Road to Area 51"],
    en: ["Summarised from the announcements on the", "official Road to Area 51 Discord"],
  },
  update: [
    { waktu: "2026-12-31T22:00:42Z", besar: true, kode: [], url: "https://www.roblox.com/events/8899582766444839580",
      id: ["New Years Eve Update", "Class Mastery, 2 class baru, weather events, dan New Year Wheel terbatas. Developer juga merayakan 200 juta kunjungan."],
      en: ["New Years Eve Update", "Class Mastery, 2 new classes, weather events and a limited time New Year Wheel. The developer also celebrates 200 million visits."],
      rincian: {
        id: ["Ending baru: developer hanya menulis \"NEW ENDING???\"", "New Year Wheel: terbatas, dengan 8 hadiah baru", "New Year Quest: dapatkan THE TWELFTH HOUR", "Class Mastery: naikkan level class untuk membuka perk baru", "2 class baru: Weatherman dan Crash Test Dummy", "Weather events baru: musuhnya punya trait", "Bangunan besar baru: dijaga musuh baru", "2 crate baru: REDACTED dan SPECIAL ACCESS", "PARTY BUS: didapat dengan Snowflake Tokens", "Garage: kendaraan baru dan 4 bundle terbatas", "2X Stamps: sepanjang akhir pekan", "Banyak perbaikan bug dan kenyamanan bermain"],
        en: ["New ending: the developer only wrote \"NEW ENDING???\"", "New Year Wheel: limited time, with 8 new prizes", "New Year Quest: earn THE TWELFTH HOUR", "Class Mastery: level up your classes to unlock new perks", "2 new classes: Weatherman and Crash Test Dummy", "New weather events: with trait based enemies", "New large buildings: guarded by new enemies", "2 new crates: REDACTED and SPECIAL ACCESS", "PARTY BUS: earned with Snowflake Tokens", "Garage: new vehicles and 4 limited bundles", "2X Stamps: all weekend", "Massive quality of life improvements and bug fixes"],
      } },
    { waktu: "2026-12-25T14:00:51Z", diumumkan: "2026-12-24T22:01:44Z", kode: [],
      gambar: gambar("natal", "Gambar event resmi: tiga alien hijau bertopi Santa di sekitar pohon Natal, dengan kado beterbangan di gurun", "Official event image: three green aliens in Santa hats around a Christmas tree, with presents flying over the desert"),
      id: ["2X Stamps dan crate gratis", "Selama akhir pekan Natal, Stamps menjadi 2X dan crate gratis dibagikan tiap jam."],
      en: ["2X Stamps and free crates", "Over the Christmas weekend, Stamps are 2X and a free crate is given away every hour."],
      rincian: {
        id: ["Crate gratis: sekali tiap jam", "2X Stamps: berlaku sepanjang akhir pekan Natal"],
        en: ["Free crate: once every hour", "2X Stamps: all Christmas weekend long"],
      } },
    { waktu: "2026-12-24T22:01:00Z", besar: true, kode: ["MERRYXMAS", "NORTHPOLE"],
      gambar: gambar("north-pole", "Gambar event resmi Road to the North Pole: tiga alien hijau bertopi Santa mengintip dari balik pagar permen di padang salju", "Official Road to the North Pole event image: three green aliens in Santa hats peeking over a candy cane fence in the snow"),
      id: ["Road to the North Pole", "Mode terbatas di map musim dingin untuk menyelamatkan Santa, ditambah 4 class baru. XMASFLAG dibagikan lagi bersama dua kode baru."],
      en: ["Road to the North Pole", "A limited time mode on a winter map to save Santa, plus 4 new classes. XMASFLAG was shared again alongside two new codes."],
      rincian: {
        id: ["Mode North Pole: bantu Elf Crewmates melintasi map musim dingin sampai Kutub Utara", "4 class baru: Yeti, Swordsman, Cowboy, dan Santa", "Crate Natal terbatas dengan hadiah baru", "Arctic Crawler: kendaraan yang didapat dengan Snowflake Tokens", "3 kendaraan baru di Garage: Night Runner, High Command, dan Candy Cruiser", "4 bundle Natal baru", "Banyak perbaikan bug dan kenyamanan bermain"],
        en: ["North Pole mode: help the Elf Crewmates cross the winter map all the way to the North Pole", "4 new classes: Yeti, Swordsman, Cowboy and Santa", "Limited time Christmas crates with new rewards", "Arctic Crawler: a vehicle you earn with Snowflake Tokens", "3 new vehicles in the garage: Night Runner, High Command and Candy Cruiser", "4 new Christmas bundles", "Massive quality of life improvements and bug fixes"],
      } },
    { waktu: "2026-12-19T22:02:00Z", besar: true, kode: ["XMASPT1", "XMASFLAG", "XMASSMOKE", "HAPPYXMAS", "100M"],
      id: ["Road to Area 51 Christmas pt 1", "Event Natal dengan Snowflake Tokens, daily quests, ending baru, dan 3 class baru. Gamenya juga melewati 100 juta kunjungan."],
      en: ["Road to Area 51 Christmas pt 1", "The Christmas event with Snowflake Tokens, daily quests, a new ending and 3 new classes. The game also passed 100 million visits."],
      rincian: {
        id: ["Ending baru: developer hanya menulis \"NEW ENDING???\", dan pemain menemukan The Mountain", "3 class baru: Foreman, Hotshot, dan Astronaut", "Daily quests: hadiahnya Stamps", "Advent Calendar: hadiah gratis tiap hari", "Musuh Natal terbatas: menjatuhkan Snowflake Tokens untuk roda hadiah", "Crewmate baru yang bisa diselamatkan", "Giant baru untuk dikalahkan", "2 kendaraan Natal di Garage: ToyTruck dan FrostLine51", "Pohon Natal dekat toko: NPC-nya memberi hadiah gratis", "Banyak bug diperbaiki"],
        en: ["New ending: the developer only wrote \"NEW ENDING???\", and players found The Mountain", "3 new classes: Foreman, Hotshot and Astronaut", "Daily quests: they pay Stamps", "Advent Calendar: free rewards every day", "Limited time Christmas enemies: they drop Snowflake Tokens for the reward wheel", "A new crewmate to rescue", "A new giant to defeat", "2 Christmas vehicles in the garage: ToyTruck and FrostLine51", "Christmas tree near the shops: its NPC gives free rewards", "Many bug fixes"],
      } },
    { waktu: "2026-12-12T22:01:00Z", besar: true, kode: ["100KLAUNCH", "THANKYOU", "UPD51"],
      id: ["Road to Area 51 Update 1", "Lobby dirombak total, vehicle customization, 2 class baru, dan ending baru. Hari itu juga gamenya melewati 100 ribu pemain bersamaan."],
      en: ["Road to Area 51 Update 1", "A fully reworked lobby, vehicle customization, 2 new classes and new endings. That same day the game passed 100 thousand players at once."],
      rincian: {
        id: ["Ending baru: dirahasiakan developer, tapi badge Took the City Back dan Moonshot dibuat pada hari yang sama", "2 class baru: menurut pemain, Rocket Scientist dan Speedster", "Vehicle customization: ada tempat parkir untuk memamerkannya", "Hovercraft offroad", "Lobby: tata letak dan tampilannya baru semua", "Crate baru dengan item yang lebih baik", "Kendaraan baru di Garage", "Loot Mythical", "Banyak peningkatan gameplay"],
        en: ["New endings: the developer kept them secret, but the Took the City Back and Moonshot badges were created that same day", "2 new classes: Rocket Scientist and Speedster, according to players", "Vehicle customization: with a parking lot for showing off", "Offroad hovercraft", "Lobby: a brand new layout and visuals", "A new crate with improved items", "New vehicles in the garage", "Mythical loot", "Tons of gameplay enhancements"],
      } },
    { waktu: "2026-12-08T20:50:00Z", kode: [],
      id: ["Perbaikan bug dan Potato mode", "Patch kecil untuk server baru, terutama untuk performa."],
      en: ["Bug fixes and Potato mode", "A small patch for new servers, mostly about performance."],
      rincian: {
        id: ["Potato mode: tersedia di semua perangkat", "Solo run: keluar lalu masuk lagi sudah diperbaiki", "Tampilan inspect kendaraan yang baru", "Performa ditingkatkan", "Cosmic Racer: posisi crew dan upgrade scrap diperbaiki", "Bug kecil lain diperbaiki"],
        en: ["Potato mode: on all devices", "Solo runs: leaving and rejoining is fixed", "A new inspect look for vehicles", "Performance improvements", "Cosmic Racer: crew member and scrap upgrade placement fixed", "Other minor bug fixes"],
      } },
    { waktu: "2026-12-08T02:41:00Z", kode: [],
      id: ["Kode khusus 5 ribu like", "Developer menaruh kode khusus di papan like di lobby. Target berikutnya saat itu 7.500 like."],
      en: ["A special code for 5 thousand likes", "The developer put a special code on the like sign in the lobby. The next goal at the time was 7,500 likes."] },
    { waktu: "2026-12-06T21:15:00Z", besar: true, kode: ["LAUNCH30", "OGFLAG", "MORESTAMPS"],
      id: ["Release Patch 1", "Patch pertama sesudah gamenya melewati 30 ribu pemain, dengan lebih dari 50 perbaikan bug dan tiga kode pertama."],
      en: ["Release Patch 1", "The first patch after the game passed 30 thousand players, with over 50 bug fixes and the first three codes."],
      rincian: {
        id: ["Index: boss dan musuh yang kamu temui tercatat, dengan hadiahnya", "Mobil sport terbatas dengan boost dan turret tersembunyi", "Konsol: sekarang didukung", "Mobile: kontrolnya lebih baik dan bisa diatur", "Lebih dari 50 perbaikan bug dan kenyamanan bermain"],
        en: ["Index: tracks the bosses and enemies you meet, with rewards", "A limited sports car with a boost and a hidden turret", "Console: now supported", "Mobile: better controls that you can customize", "Over 50 bug fixes and quality of life changes"],
      } },
  ],
};
