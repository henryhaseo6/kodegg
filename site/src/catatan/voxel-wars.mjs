// Catatan KodeGG untuk Voxel Wars (Roblox). XMAS UPDATE = #announcements, #codes, dan event resminya di Roblox (25 Des 2026). Bahan lain: wiki dan catatan patch di situs resminya, voxelwars.gg
// (103 halaman dibaca 19 Des 2026, robots.txt mengizinkan), ditambah channel #announcements, #codes, dan
// #patchlog di Discord resminya (disalin pemilik situs hari yang sama). Semua angka dari wiki itu, patch 0.5;
// "kill tercepat" = kolom Time to kill di tabel perbandingannya. Nama senjata, map, dan mode verbatim.
// Catatan patch hanya bertanggal, jadi jamnya ditulis 12:00 UTC. Tak ada yang diuji di dalam game.
export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Senjata, Level & Map", en: "Weapons, Levels & Maps" },
    update: {
      id: "Update Voxel Wars dari patch 0.1 sampai XMAS UPDATE: map, senjata, mode, dan kode baru. Diringkas dari catatan patch dan Discord resminya.",
      en: "Voxel Wars updates from patch 0.1 to the XMAS UPDATE: new maps, weapons, modes and codes. Summarised from the official patch notes and Discord.",
    },
    panduan: {
      id: "Level, harga Scrap, dan angka 41 senjata, 14 gear, 8 kendaraan, dan 12 map, dari wiki resminya.",
      en: "Levels, Scrap prices and numbers for 41 guns, 14 gear items, 8 vehicles and 12 maps, from the official wiki.",
    },
  },
  diperbarui: "2026-12-26T07:20:00Z",
  ringkas: {
    id: "Voxel Wars adalah game perang 15 lawan 15 di Roblox dari Voxel Front, dan semua bangunannya bisa dihancurkan. Discord resminya dibuka 7 November 2026, dan patch 0.1 sampai 0.5 keluar antara 21 November dan 13 Desember, disusul XMAS UPDATE pada 25 Desember. Developer sudah mengumumkan enam kode, semuanya tanpa batas waktu.",
    en: "Voxel Wars is a 15v15 war game on Roblox by Voxel Front where every building can be destroyed. Its official Discord opened on 7 November 2026, and patches 0.1 to 0.5 came out between 21 November and 13 December, followed by the XMAS UPDATE on 25 December. The developer has announced six codes so far, none with an end date.",
  },
  mendatang: [
    {
      sampai: "2027-01-15T00:00:00Z",
      id: ["Holiday Crate hilang 15 Januari", "Isinya 41 skin Natal, satu untuk tiap senjata yang ada di patch 0.5. Setiap match yang kamu cetak score punya peluang 5% memberi satu crate gratis."],
      en: ["Holiday Crate leaves on 15 January", "It holds 41 holiday skins, one for every gun in patch 0.5. Every match you score in has a 5% chance to give you a free crate."],
    },
  ],
  ejaan: [
    { kode: "HIGHTIDE", id: "HIGH dan TIDE disambung tanpa spasi", en: "HIGH and TIDE joined together, no space" },
    { kode: "FREESCRAP", id: "FREE dan SCRAP disambung tanpa spasi", en: "FREE and SCRAP joined together, no space" },
  ],
  ditolak: {
    id: "Salin kodenya persis, semuanya huruf kapital tanpa spasi. Developer tidak menulis batas waktu di satu pun kodenya, jadi penolakan bisa juga berarti kodenya sudah pernah kamu tukar.",
    en: "Copy the code exactly, all capitals and no spaces. The developer gave none of the codes an end date, so a rejection can also mean you have already redeemed it.",
  },
  angka: [
    {
      judul: { id: "Yang baru di XMAS UPDATE", en: "New in the XMAS UPDATE" },
      ket: {
        id: "Dari pengumuman resmi XMAS UPDATE. Level, harga, dan damage-nya belum ada di wiki resmi waktu dicek 26 Desember. Tabel lain di halaman ini masih memakai angka patch 0.5.",
        en: "From the official XMAS UPDATE announcement. Levels, prices and damage were not on the official wiki when we checked on 26 December. The other tables on this page still use patch 0.5 numbers.",
      },
      baris: [
        { nama: "Brinewell", id: "Map baru. Update ini juga membawa sistem ombak laut yang baru.", en: "A new map. The update also brings a new ocean wave system." },
        { nama: "Carbine", id: "Kelas senjata baru dengan lima senjata: ZK-205, QL-192, BC-10, SW-553, dan MC-68.", en: "A new weapon class with five guns: ZK-205, QL-192, BC-10, SW-553 and MC-68." },
        { nama: "TB-12", id: "Shotgun baru.", en: "A new shotgun." },
        { nama: "VF-18", id: "Attack jet baru dengan dua kursi.", en: "A new attack jet with two seats." },
        { nama: "Battle Pass", id: "Punya hadiah gratis dan premium.", en: "Has free and premium rewards." },
        { nama: { id: "Hadiah Natal gratis", en: "Free holiday present" }, id: "Untuk semua pemain. Kata developer, ambilnya lewat patch notes. Isinya tidak disebut.", en: "For every player. The developer says you get it in the patch notes, but not what is inside." },
        { nama: { id: "Profil pemain", en: "Player profile" }, id: "Sekarang ada pilihan background.", en: "Backgrounds are now available." },
      ],
    },
    {
      judul: { id: "Senjata dengan kill tercepat", en: "Fastest-killing guns" },
      ket: {
        id: "Waktu membunuh dari jarak dekat, kena badan, tanpa attachment, menurut tabel di wiki resmi. Satu tentara punya 200 health. Headshot memberi damage 1,4 kali, sedangkan tangan dan kaki 0,84 kali.",
        en: "Time to kill up close with body hits and no attachments, from the table on the official wiki. A soldier has 200 health. Headshots deal 1.4 times the damage, arms and legs 0.84 times.",
      },
      baris: [
        { nama: "Assault Rifle", id: "BT-762, 0,27 detik (level 20, 1.400 Scrap). Untuk awal, K-433 sudah 0,32 detik (level 2, 100 Scrap).", en: "BT-762, 0.27 s (level 20, 1,400 Scrap). Early on, the K-433 already manages 0.32 s (level 2, 100 Scrap)." },
        { nama: "SMG", id: "CQ-10, 0,23 detik (level 29, 1.800 Scrap). Lebih cepat didapat: HM-45, 0,28 detik (level 6, 550 Scrap).", en: "CQ-10, 0.23 s (level 29, 1,800 Scrap). Sooner to unlock: HM-45, 0.28 s (level 6, 550 Scrap)." },
        { nama: "LMG", id: "GR-240, 0,30 detik (level 28, 1.750 Scrap). Lebih cepat didapat: MG-60, 0,35 detik (level 16, 1.150 Scrap).", en: "GR-240, 0.30 s (level 28, 1,750 Scrap). Sooner to unlock: MG-60, 0.35 s (level 16, 1,150 Scrap)." },
        { nama: "DMR", id: "QS-9, 0,27 detik (level 23, 1.475 Scrap). Lebih cepat didapat: FS-16, 0,33 detik (level 9, 650 Scrap).", en: "QS-9, 0.27 s (level 23, 1,475 Scrap). Sooner to unlock: FS-16, 0.33 s (level 9, 650 Scrap)." },
        { nama: "Sniper Rifle", id: "Headshot dari keempatnya langsung membunuh. Kalau kena badan, SC-11 paling cepat, 1,20 detik untuk dua tembakan (level 15, 1.100 Scrap).", en: "A headshot from any of the four kills. On body hits the SC-11 is quickest, 1.20 s for two shots (level 15, 1,100 Scrap)." },
        { nama: "Shotgun", id: "PA-12, TX-14, dan SO-2 membunuh dengan satu tembakan dari dekat. PA-12 gratis sejak awal.", en: "The PA-12, TX-14 and SO-2 kill with one shot up close. The PA-12 is free from the start." },
        { nama: "Pistol", id: "DR-27 cukup satu tembakan badan dari dekat, tapi harus diisi ulang setiap habis menembak (level 12, 750 Scrap).", en: "The DR-27 needs a single body hit up close, but reloads after every shot (level 12, 750 Scrap)." },
      ],
    },
    {
      judul: { id: "Level dan harga semua senjata", en: "Level and price of every gun" },
      ket: {
        id: "Level yang dibutuhkan, lalu harganya dalam Scrap. Membuka ke-41 senjata butuh level 31 dan total 37.875 Scrap. Carbine dan TB-12 dari XMAS UPDATE belum dihitung.",
        en: "The level you need, then the price in Scrap. Unlocking all 41 guns takes level 31 and 37,875 Scrap in total. The Carbines and the TB-12 from the XMAS UPDATE are not counted yet.",
      },
      baris: [
        { nama: "Assault Rifle", id: "VR-30 gratis. K-433 level 2 (100), GX-36 level 7 (600), SK-556 level 10 (850), RN-545 level 12 (1.000), MX-65 level 17 (1.200), BT-762 level 20 (1.400), KA-4 level 30 (1.900).", en: "VR-30 free. K-433 level 2 (100), GX-36 level 7 (600), SK-556 level 10 (850), RN-545 level 12 (1,000), MX-65 level 17 (1,200), BT-762 level 20 (1,400), KA-4 level 30 (1,900)." },
        { nama: "SMG", id: "PX-9 gratis. KP-50 level 4 (450), HM-45 level 6 (550), PD-46 level 18 (1.250), SP-44 level 19 (1.300), TK-17 level 21 (1.425), CQ-10 level 29 (1.800).", en: "PX-9 free. KP-50 level 4 (450), HM-45 level 6 (550), PD-46 level 18 (1,250), SP-44 level 19 (1,300), TK-17 level 21 (1,425), CQ-10 level 29 (1,800)." },
        { nama: "LMG", id: "HB-100 gratis. BX-110 level 11 (950), HX-83 level 13 (1.000), MG-60 level 16 (1.150), KT-8 level 26 (1.650), NX-68 level 27 (1.700), GR-240 level 28 (1.750).", en: "HB-100 free. BX-110 level 11 (950), HX-83 level 13 (1,000), MG-60 level 16 (1,150), KT-8 level 26 (1,650), NX-68 level 27 (1,700), GR-240 level 28 (1,750)." },
        { nama: "DMR", id: "MR-14 gratis. FS-16 level 9 (650), GV-12 level 14 (1.050), QS-9 level 23 (1.475), KR-54 level 24 (1.525), HR-20 level 31 (2.000).", en: "MR-14 free. FS-16 level 9 (650), GV-12 level 14 (1,050), QS-9 level 23 (1,475), KR-54 level 24 (1,525), HR-20 level 31 (2,000)." },
        { nama: "Sniper Rifle", id: "LR-7 gratis. SC-11 level 15 (1.100), VX-50 level 22 (1.450), RX-10 level 25 (1.600).", en: "LR-7 free. SC-11 level 15 (1,100), VX-50 level 22 (1,450), RX-10 level 25 (1,600)." },
        { nama: "Shotgun", id: "PA-12 gratis. TX-14 level 10 (850), RK-18 level 15 (1.100), SO-2 level 16 (900).", en: "PA-12 free. TX-14 level 10 (850), RK-18 level 15 (1,100), SO-2 level 16 (900)." },
        { nama: "Pistol", id: "SP-17 gratis. HC-7 level 2 (350), SV-20 level 4 (450), ZK-10 level 8 (600), DR-27 level 12 (750).", en: "SP-17 free. HC-7 level 2 (350), SV-20 level 4 (450), ZK-10 level 8 (600), DR-27 level 12 (750)." },
      ],
    },
    {
      judul: { id: "Gear dan granat", en: "Gear and throwables" },
      ket: {
        id: "Kamu membawa satu utility, satu senjata melee, dan satu throwable. Throwable dibatasi dua per nyawa.",
        en: "You carry one utility, one melee weapon and one throwable. Throwables are limited to two per life.",
      },
      baris: [
        { nama: "Rocket Launcher", id: "Gratis sejak awal. Satu roket per isi ulang, cukup untuk melubangi tembok.", en: "Free from the start. One rocket per reload, enough to blast a hole through a wall." },
        { nama: "Builder's Hammer", id: "Gratis sejak awal. Membangun barikade, tembok, ramp, dan auto turret dengan Supply.", en: "Free from the start. Builds barricades, walls, ramps and auto turrets with Supply." },
        { nama: "Repair Torch", id: "Level 5, 350 Scrap. Memperbaiki kendaraan dari dekat tanpa habis, tapi bisa kepanasan.", en: "Level 5, 350 Scrap. Repairs vehicles up close and never runs out, but it overheats." },
        { nama: "Anti-Air Launcher", id: "Level 7, gratis. Misilnya mengejar pesawat dan helikopter, dan hanya bisa ditembakkan setelah LOCKED.", en: "Level 7, free. Its missile follows aircraft and only fires once LOCKED." },
        { nama: "Javelin", id: "Level 10, gratis. Versi untuk kendaraan darat: misilnya naik lalu menghantam atapnya.", en: "Level 10, free. The same idea for ground vehicles: the missile climbs, then dives onto the roof." },
        { nama: "Flamethrower", id: "Level 13, 500 Scrap. Membakar musuh dan kayu, bahan bakarnya terisi lagi saat berhenti.", en: "Level 13, 500 Scrap. Burns enemies and wood, and refuels when you stop." },
        { nama: "Sledgehammer / Shovel", id: "Dua-duanya gratis sejak awal. Sledgehammer menghancurkan blok, Shovel menggali parit untuk berlindung.", en: "Both free from the start. The Sledgehammer breaks blocks, the Shovel digs trenches for cover." },
        { nama: "Frag Grenade", id: "Gratis sejak awal. Meledak 3 detik setelah dilepas, jadi boleh dipegang dulu.", en: "Free from the start. It explodes 3 seconds after you let go, so you can hold on to it first." },
        { nama: "Smoke Grenade", id: "Level 2, 250 Scrap. Asapnya bertahan sekitar 20 detik dan juga menutup pandangan bot dan turret.", en: "Level 2, 250 Scrap. The smoke lasts about 20 seconds and blinds bots and turrets too." },
        { nama: "Molotov", id: "Level 4, 300 Scrap. Membakar tanah beberapa detik, hanya musuh yang kena.", en: "Level 4, 300 Scrap. Sets the ground on fire for a few seconds, and only enemies burn." },
        { nama: "Claymore", id: "Level 6, 350 Scrap. Lasernya aktif setelah satu detik dan meledak saat musuh lewat.", en: "Level 6, 350 Scrap. Its lasers switch on after a second and the first enemy to cross sets it off." },
        { nama: "Landmine", id: "Level 9, 400 Scrap. Khusus kendaraan musuh, dan hilang kalau kamu mati.", en: "Level 9, 400 Scrap. Only for enemy vehicles, and it disappears when you die." },
        { nama: "C4", id: "Level 12, 450 Scrap. Menempel di tembok, lantai, dan kendaraan, lalu diledakkan sekaligus.", en: "Level 12, 450 Scrap. Sticks to walls, floors and vehicles, then every charge goes off at once." },
      ],
    },
    {
      judul: { id: "Scorestreak", en: "Scorestreaks" },
      ket: {
        id: "Pilih satu sebelum bertanding. Streak-nya terbuka kalau kamu mencapai jumlah kill-nya dalam satu nyawa.",
        en: "Equip one before the match. You earn it by reaching its number of kills in a single life.",
      },
      baris: [
        { nama: "Airstrike", id: "4 kill, gratis sejak awal. Satu pesawat menjatuhkan 6 bom berbaris di titik yang kamu tandai.", en: "4 kills, free from the start. A bomber drops a line of 6 bombs on the spot you mark." },
        { nama: "Minigun", id: "5 kill, level 3, 900 Scrap. Satu sabuk peluru penuh tanpa isi ulang.", en: "5 kills, level 3, 900 Scrap. One full belt, no reloads." },
        { nama: "Airdrop", id: "5 kill, level 5, 1.200 Scrap. Peti berisi satu scorestreak acak, dan siapa pun bisa membukanya setelah 10 detik.", en: "5 kills, level 5, 1,200 Scrap. A crate with one random scorestreak, open to anyone after 10 seconds." },
        { nama: "Hellfire Missile", id: "5 kill, level 6, 1.500 Scrap. Misil yang kamu kendalikan sendiri dari atas.", en: "5 kills, level 6, 1,500 Scrap. A missile you steer yourself from high above." },
        { nama: "Radar", id: "6 kill, level 2, 600 Scrap. Memperlihatkan musuh di sekitar selama 15 detik, juga yang berlindung.", en: "6 kills, level 2, 600 Scrap. Outlines nearby enemies for 15 seconds, even behind cover." },
        { nama: "Trident", id: "7 kill, level 10, 2.000 Scrap. Tiga misil ke tiga titik yang kamu pilih di peta.", en: "7 kills, level 10, 2,000 Scrap. Three missiles on three spots you pick on the map." },
        { nama: "Gunship", id: "12 kill, level 15, 2.500 Scrap. Tiga senjata dari udara selama 32 detik.", en: "12 kills, level 15, 2,500 Scrap. Three guns from the air for 32 seconds." },
      ],
    },
    {
      judul: { id: "Kendaraan dan upgrade-nya", en: "Vehicles and their upgrades" },
      ket: {
        id: "Lima kendaraan gratis, tiga pesawat pribadi dibeli dengan Scrap. Upgrade terbuka lewat level kendaraannya sendiri, terpisah dari level karaktermu. VF-18 dari XMAS UPDATE belum ada di daftar ini.",
        en: "Five vehicles are free and three personal aircraft cost Scrap. Upgrades open with the vehicle's own level, separate from your character level. The VF-18 from the XMAS UPDATE is not on this list yet.",
      },
      baris: [
        { nama: "Humvee", id: "Gratis, kecepatan 58. Minigun di level 5, Rocket Launcher di level 12.", en: "Free, top speed 58. Minigun at level 5, Rocket Launcher at level 12." },
        { nama: "IFV", id: "Gratis, kecepatan 33. Autocannon yang meledak saat kena. AP Rounds di level 7 memberi 160% damage ke kendaraan.", en: "Free, top speed 33. An autocannon that bursts on impact. AP Rounds at level 7 deal 160% to vehicles." },
        { nama: "Tank", id: "Gratis, kecepatan 21, meriam 240 damage. AP Sabot di level 11 memberi 150% ke kendaraan, Interceptor di level 17 menembak jatuh roket.", en: "Free, top speed 21, a 240-damage cannon. AP Sabot at level 11 deals 150% to vehicles, Interceptor at level 17 shoots down rockets." },
        { nama: "Anti-Air", id: "Gratis. Dua flak cannon dan misil yang mengunci dalam 1,5 detik. Lemah terhadap target darat kecuali dengan Armor Piercing di level 12.", en: "Free. Twin flak cannons and a missile that locks in 1.5 seconds. Weak against ground targets unless you fit Armor Piercing at level 12." },
        { nama: "Helicopter", id: "Gratis, kecepatan 105, dipakai bersama tim: pilot, penembak depan, dan penembak pintu.", en: "Free, top speed 105, shared by the team: a pilot, a nose gunner and door gunners." },
        { nama: "Stealth Chopper", id: "10.000 Scrap, satu kursi, kecepatan 125. Dua senapan putar dan 8 roket.", en: "10,000 Scrap, one seat, top speed 125. Two rotary guns and 8 rockets." },
        { nama: "Fighter Jet", id: "20.000 Scrap, satu kursi, kecepatan 340. Cannon dan 4 bom, satu bom kembali tiap 8 detik.", en: "20,000 Scrap, one seat, top speed 340. A cannon and 4 bombs, one back every 8 seconds." },
        { nama: "Stealth Bomber", id: "35.000 Scrap, satu kursi, kecepatan 214. Menjatuhkan 10 bom berbaris.", en: "35,000 Scrap, one seat, top speed 214. Drops a line of 10 bombs." },
      ],
    },
    {
      judul: { id: "12 map dan modenya", en: "All 12 maps and their modes" },
      ket: {
        id: "Map dan mode berikutnya dipilih lewat voting setiap ronde selesai. Dalam kurung: titik yang diperebutkan di King of the Hill. Mode untuk Brinewell, map baru dari XMAS UPDATE, belum ditulis di wiki resmi.",
        en: "The next map and mode are voted on after every round. In brackets: the point you fight over in King of the Hill. The official wiki does not list modes for Brinewell, the new XMAS UPDATE map, yet.",
      },
      baris: [
        { nama: "Saltpan", id: "Domination, King of the Hill (pumping plant), Hardpoint, Team Deathmatch, Capture the Flag.", en: "Domination, King of the Hill (pumping plant), Hardpoint, Team Deathmatch, Capture the Flag." },
        { nama: "Pinewold", id: "Domination, King of the Hill (depot), Hardpoint, Team Deathmatch, Capture the Flag.", en: "Domination, King of the Hill (depot), Hardpoint, Team Deathmatch, Capture the Flag." },
        { nama: "Drywell", id: "Domination, King of the Hill (pump hall), Hardpoint, Team Deathmatch, Capture the Flag.", en: "Domination, King of the Hill (pump hall), Hardpoint, Team Deathmatch, Capture the Flag." },
        { nama: "Frostmill", id: "Domination, King of the Hill (dam), Hardpoint, Team Deathmatch.", en: "Domination, King of the Hill (dam), Hardpoint, Team Deathmatch." },
        { nama: "Highcrag", id: "Domination, King of the Hill (crown), Hardpoint, Team Deathmatch.", en: "Domination, King of the Hill (crown), Hardpoint, Team Deathmatch." },
        { nama: "Jadestep", id: "Domination, King of the Hill (hill), Hardpoint.", en: "Domination, King of the Hill (hill), Hardpoint." },
        { nama: "Pinewold Open", id: "Domination, Hardpoint, Team Deathmatch.", en: "Domination, Hardpoint, Team Deathmatch." },
        { nama: "Sickle Cay", id: "Domination, Hardpoint, Team Deathmatch.", en: "Domination, Hardpoint, Team Deathmatch." },
        { nama: "Kestrel Gorge", id: "Domination, King of the Hill (church), Team Deathmatch.", en: "Domination, King of the Hill (church), Team Deathmatch." },
        { nama: "Cinder Wash", id: "Domination, King of the Hill (depot), Team Deathmatch.", en: "Domination, King of the Hill (depot), Team Deathmatch." },
        { nama: "Ironfield", id: "King of the Hill (command post) dan Gun Game.", en: "King of the Hill (command post) and Gun Game." },
        { nama: "Icelock", id: "Domination dan Team Deathmatch. Hadir di patch 0.5.", en: "Domination and Team Deathmatch. Added in patch 0.5." },
      ],
    },
    {
      judul: { id: "Cara menang tiap mode", en: "How to win each mode" },
      ket: { id: "Aturan dari wiki resmi. Domination, King of the Hill, Hardpoint, dan Team Deathmatch berlangsung paling lama 15 menit.", en: "Rules from the official wiki. Domination, King of the Hill, Hardpoint and Team Deathmatch run for up to 15 minutes." },
      baris: [
        { nama: "Domination", id: "Ada tiga titik, A, B, dan C. Tim yang memegang lebih banyak titik mendapat score.", en: "There are three points, A, B and C. The team holding more of them scores." },
        { nama: "King of the Hill", id: "Satu titik di tengah map. Tim yang memegangnya mendapat score.", en: "One point in the middle of the map. The team holding it scores." },
        { nama: "Hardpoint", id: "Seperti King of the Hill, tapi titiknya pindah setiap 3 menit.", en: "Like King of the Hill, but the point moves every 3 minutes." },
        { nama: "Team Deathmatch", id: "Tim pertama yang mencapai 150 kill menang.", en: "The first team to 150 kills wins." },
        { nama: "Capture the Flag", id: "Bawa bendera ke markasmu. Tim pertama dengan 10 bendera menang, dan bendera yang jatuh kembali setelah 20 detik.", en: "Carry the flag home. The first team to 10 flags wins, and a dropped flag returns after 20 seconds." },
        { nama: "Gun Game", id: "Senjatamu berganti setiap kill. Yang pertama menyelesaikan 25 senjata menang, dan yang terakhir adalah Sledgehammer.", en: "Your gun changes with every kill. The first through all 25 wins, and the last one is the Sledgehammer." },
      ],
    },
    {
      judul: { id: "Score, XP, dan Scrap", en: "Score, XP and Scrap" },
      ket: {
        id: "Score sama dengan XP, dan setiap 10 score memberi 1 Scrap. Level tertinggi 100.",
        en: "Score counts as XP, and every 10 score gives 1 Scrap. The top level is 100.",
      },
      baris: [
        { nama: { id: "Ronde", en: "Rounds" }, id: "Menyelesaikan ronde 200 score, menang 500 score ditambah 50 Scrap.", en: "Playing a round is worth 200 score, winning 500 score plus 50 Scrap." },
        { nama: { id: "Objektif", en: "Objectives" }, id: "Merebut bendera 300, merebut titik 200, menetralkan titik 100.", en: "Flag captured 300, point captured 200, point neutralized 100." },
        { nama: { id: "Kill dan bantuan", en: "Kills and support" }, id: "Kill 100, menghidupkan teman 100, support 50, squad assist 25.", en: "Kill 100, revive 100, support 50, squad assist 25." },
        { nama: { id: "Pesawat musuh", en: "Enemy aircraft" }, id: "Stealth Bomber 650, Fighter Jet dan Stealth Chopper 550, Helicopter 450.", en: "Stealth Bomber 650, Fighter Jet and Stealth Chopper 550, Helicopter 450." },
        { nama: { id: "Kendaraan darat musuh", en: "Enemy ground vehicles" }, id: "Tank 350, Anti-Air 300, IFV 250, Humvee 100.", en: "Tank 350, Anti-Air 300, IFV 250, Humvee 100." },
        { nama: { id: "Alat musuh", en: "Enemy equipment" }, id: "Turret 150, Claymore, C4, dan Landmine masing-masing 50.", en: "Turret 150, and 50 each for a Claymore, C4 or Landmine." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Kapan kode baru keluar", "Empat kode terakhir muncul di sekitar update: HIGHTIDE di hari patch 0.3, CLANS empat hari setelah patch 0.4, HOLIDAY sehari setelah patch 0.5, dan CHRISTMAS di hari XMAS UPDATE."],
      en: ["When new codes come out", "The last four codes arrived around an update: HIGHTIDE on the day of patch 0.3, CLANS four days after patch 0.4, HOLIDAY a day after patch 0.5, and CHRISTMAS on the day of the XMAS UPDATE."],
    },
    {
      soal: "kode",
      id: ["NEWFIT tidak ada di Discord", "Kode ini tidak diumumkan di channel codes Discord resminya, tapi masih dicatat aktif oleh situs lain."],
      en: ["NEWFIT is not on Discord", "This code was never posted in the codes channel of the official Discord, but other sites still list it as active."],
    },
    {
      id: ["Belanja pertama", "Simpan 100 Scrap untuk K-433 di level 2. Waktu membunuhnya 0,32 detik, lebih cepat dari VR-30 bawaan (0,37 detik), dan harganya paling murah dari semua senjata yang dibeli."],
      en: ["Your first purchase", "Save 100 Scrap for the K-433 at level 2. It kills in 0.32 seconds against 0.37 for the starting VR-30, and no other paid gun is cheaper."],
    },
    {
      id: ["Total untuk membuka semuanya", "Semua senjata, gear, dan scorestreak di patch 0.5 butuh 49.175 Scrap. Itu belum termasuk upgrade kendaraan, tiga pesawat pribadi, dan barang baru dari XMAS UPDATE."],
      en: ["What everything costs", "Every gun, gear item and scorestreak in patch 0.5 adds up to 49,175 Scrap. Vehicle upgrades, the three personal aircraft and the new XMAS UPDATE items come on top."],
    },
    {
      id: ["Menghancurkan tank", "Dua C4 atau dua Landmine cukup untuk satu tank. Dari jauh pakai Javelin, tapi tank dan IFV bisa memasang asap yang membuat misil tidak bisa mengunci selama 7 sampai 9 detik."],
      en: ["Taking out a tank", "Two C4 charges or two Landmines wreck a tank. From a distance use the Javelin, though tanks and IFVs can fit smoke that blocks missile locks for 7 to 9 seconds."],
    },
    {
      id: ["Main dalam squad", "Squad berisi sampai empat orang. Undang lewat tombol plus di kiri bawah atau tekan U, dan XP bertambah 10% selama ada teman squad di server yang sama."],
      en: ["Playing in a squad", "A squad holds up to four players. Invite with the plus button at the bottom left or press U, and you earn 10% more XP while a squadmate is in your server."],
    },
    {
      id: ["Clan", "Membuat clan butuh 25.000 Scrap, atau bergabung saja ke clan yang sudah ada. Anggotanya sampai 25 orang, dan levelnya naik dari Scrap yang didonasikan."],
      en: ["Clans", "Starting a clan costs 25,000 Scrap, or you can join one instead. It holds up to 25 members and levels up with the Scrap they donate."],
    },
    {
      id: ["Skin kendaraan", "Dibuka dengan kill di kendaraan itu sendiri, tanpa membeli. Skin tank pertama, Woodland, butuh 10 kill, sedangkan yang terakhir, Night Armour, butuh 1.000."],
      en: ["Vehicle skins", "You unlock them with kills in that vehicle, not by buying them. The first tank skin, Woodland, takes 10 kills, and the last one, Night Armour, takes 1,000."],
    },
    {
      id: ["Hadiah harian", "Daily supply siap 24 jam setelah kamu mengambilnya, lalu ada 24 jam lagi sebelum streak-nya putus. Hari ketujuh memberi skin senjata FLUX."],
      en: ["Daily supply", "It is ready 24 hours after your last claim, and you then have 24 more before the streak breaks. Day 7 gives the FLUX gun skin."],
    },
  ],
  sumberUpdate: {
    url: "https://voxelwars.gg/patch-notes",
    id: ["Diringkas dari pengumuman di Discord resminya dan", "catatan patch di voxelwars.gg"],
    en: ["Summarised from the announcements on the official Discord and the", "patch notes on voxelwars.gg"],
  },
  update: [
    { waktu: "2026-12-25T16:28:29Z", kode: ["CHRISTMAS"], besar: true, url: "https://discord.com/channels/1568452897853677630/1568453075440635954/1586086039146201250",
      rincian: {
        id: ["Map baru: Brinewell", "Laut: sistem ombak baru", "Carbine: kelas senjata baru berisi ZK-205, QL-192, BC-10, SW-553, dan MC-68", "Shotgun baru: TB-12", "Jet baru: VF-18, attack jet dua kursi", "Battle Pass: banyak hadiah gratis dan premium", "Profil: background untuk profil pemain", "Hadiah: semua pemain mendapat satu hadiah kecil lewat patch notes"],
        en: ["New map: Brinewell", "Ocean: a new wave system", "Carbines: a new weapon class with the ZK-205, QL-192, BC-10, SW-553 and MC-68", "New shotgun: TB-12", "New jet: VF-18, a two-seater attack jet", "Battle Pass: many free and premium rewards", "Profiles: backgrounds for your player profile", "Gift: every player gets a little gift in the patch notes"],
      },
      id: ["XMAS UPDATE", "Map Brinewell, kelas senjata Carbine, jet dua kursi, dan Battle Pass. Kode CHRISTMAS keluar di hari yang sama."],
      en: ["XMAS UPDATE", "The Brinewell map, the Carbine weapon class, a two-seater jet and a Battle Pass. The code CHRISTMAS came out the same day."] },
    { waktu: "2026-12-14T12:01:00Z", kode: ["HOLIDAY"],
      id: ["Kode Natal", "Kode HOLIDAY diumumkan sehari setelah patch 0.5, tanpa batas waktu."],
      en: ["Holiday code", "The code HOLIDAY was announced a day after patch 0.5, with no end date."] },
    { waktu: "2026-12-13T12:00:00Z", kode: [], besar: true, url: "https://voxelwars.gg/patch-notes/0.5",
      rincian: {
        id: ["Map baru: Icelock, kapal kargo besar di pelabuhan, untuk Team Deathmatch dan Domination", "Skin Natal: 41 skin di Holiday Crate, tiga di antaranya mythic. Crate-nya hilang 15 Januari", "Sickle Cay: air yang lebih realistis di PC dan console", "Dilemahkan: GV-12 (recoil), KA-4 (damage jarak jauh), TX-14 (jarak dan recoil)", "Diperkuat: BT-762, MG-60, BX-110, HX-83, QS-9, dan RK-18, plus magasin lebih besar untuk TK-17 dan CQ-10", "Perbaikan: senjata tidak lagi hilang saat diganti cepat, dan beberapa HP tidak lagi macet setelah masuk game"],
        en: ["New map: Icelock, a huge cargo ship in a harbour, for Team Deathmatch and Domination", "Holiday skins: 41 skins in the Holiday Crate, three of them mythic. The crate leaves on 15 January", "Sickle Cay: more realistic water on PC and console", "Weakened: GV-12 (recoil), KA-4 (long-range damage), TX-14 (range and recoil)", "Strengthened: BT-762, MG-60, BX-110, HX-83, QS-9 and RK-18, plus bigger magazines for the TK-17 and CQ-10", "Fixes: guns no longer vanish when you switch fast, and some phones no longer freeze after joining"],
      },
      id: ["Icelock (patch 0.5)", "Map kapal kargo, skin Natal untuk semua senjata, dan penyesuaian damage."],
      en: ["Icelock (patch 0.5)", "A cargo ship map, holiday skins for every gun, and damage changes."] },
    { waktu: "2026-12-10T12:29:00Z", kode: ["CLANS"],
      id: ["Kode CLANS dan Game Night kedua", "Kode CLANS keluar empat hari setelah fitur clan. Di hari yang sama ada Game Night kedua di Discord, kali ini dengan hadiah."],
      en: ["CLANS code and the second Game Night", "The code CLANS came out four days after the clan feature. A second Game Night followed on Discord the same day, this time with prizes."] },
    { waktu: "2026-12-07T21:25:00Z", kode: [],
      id: ["Tempat promosi clan", "Discord resminya membuka channel khusus untuk mencari anggota clan, satu postingan per clan."],
      en: ["A place to promote clans", "The official Discord opened a channel for recruiting clan members, with one post per clan."] },
    { waktu: "2026-12-06T12:00:00Z", kode: [], besar: true, url: "https://voxelwars.gg/patch-notes/0.4",
      rincian: {
        id: ["Clan: buat sendiri dengan 25.000 Scrap atau bergabung, sampai 25 anggota", "Map baru: Cinder Wash di tanah tandus, dan Kestrel Gorge di desa pegunungan bersalju", "Senjata baru: HR-20, DMR dengan 20 peluru, terbuka di level 31", "DMR: peluru 55% lebih cepat dan tidak lagi jatuh, dan bidikan lebih cepat stabil", "Assault Rifle: BT-762, MX-65, dan RN-545 menembak lebih lambat, VR-30 dan KA-4 lebih cepat", "Helicopter: kecepatan naik dari 85 ke 105, dan damage-nya ke tank dan IFV sekitar dua kali lipat", "Bot: tidak lagi membawa sniper rifle atau DMR"],
        en: ["Clans: start one for 25,000 Scrap or join one, up to 25 members", "New maps: Cinder Wash in dry badlands, and Kestrel Gorge in a snowy mountain village", "New gun: HR-20, a 20-round DMR that unlocks at level 31", "DMRs: bullets fly 55% faster and no longer drop, and the sight settles sooner", "Assault rifles: BT-762, MX-65 and RN-545 fire slower, VR-30 and KA-4 faster", "Helicopter: top speed up from 85 to 105, and about twice the damage to tanks and IFVs", "Bots: no longer carry sniper rifles or DMRs"],
      },
      id: ["Clan (patch 0.4)", "Fitur clan, dua map baru, dan perombakan semua DMR."],
      en: ["Clans (patch 0.4)", "The clan feature, two new maps, and a rework of every DMR."] },
    { waktu: "2026-12-04T22:22:00Z", kode: [],
      id: ["Game Night pertama", "Acara petak umpet bersama pemain lain, diumumkan di Discord resminya."],
      en: ["The first Game Night", "A hide and seek event with other players, announced on the official Discord."] },
    { waktu: "2026-11-28T15:58:00Z", kode: ["HIGHTIDE"], besar: true, url: "https://voxelwars.gg/patch-notes/0.3",
      rincian: {
        id: ["Map baru: Sickle Cay, pulau tropis dengan sungai, jembatan, dan perahu", "Squad: sampai empat orang, dengan tambahan 10% XP", "Mode baru: Capture the Flag di Drywell, Pinewold, dan Saltpan", "Senjata baru: KA-4 (level 30) dan Javelin untuk kendaraan darat (level 10)", "Radar: scorestreak baru di 6 kill, memperlihatkan musuh di balik tembok selama 15 detik", "Skin kendaraan: dibuka dengan kill di kendaraan itu", "Private server: host bisa memilih map, mode, waktu, score, bot, dan killstreak"],
        en: ["New map: Sickle Cay, a tropical island with rivers, bridges and boats", "Squads: up to four players, with 10% extra XP", "New mode: Capture the Flag on Drywell, Pinewold and Saltpan", "New weapons: KA-4 (level 30) and the Javelin against ground vehicles (level 10)", "Radar: a new scorestreak at 6 kills that shows enemies through walls for 15 seconds", "Vehicle skins: unlocked with kills in that vehicle", "Private servers: the host picks the map, mode, time, score, bots and killstreaks"],
      },
      id: ["Sickle Cay (patch 0.3)", "Map pulau, squad, dan Capture the Flag. Kode HIGHTIDE keluar di hari yang sama."],
      en: ["Sickle Cay (patch 0.3)", "An island map, squads and Capture the Flag. The code HIGHTIDE came out the same day."] },
    { waktu: "2026-11-23T09:02:00Z", kode: [], url: "https://voxelwars.gg/patch-notes/0.2",
      id: ["Recoil (patch 0.2)", "Recoil dirombak: setiap tembakan langsung menendang, dan tiap senjata punya arahnya sendiri. K-433 dan MX-65 ke kanan, VR-30, RN-545, dan BT-762 ke kiri. Tarik ke bawah untuk menahannya."],
      en: ["Recoil (patch 0.2)", "Recoil was reworked: every shot kicks at once, and each gun pulls its own way. K-433 and MX-65 go right, VR-30, RN-545 and BT-762 go left. Pull down to hold it."] },
    { waktu: "2026-11-21T21:03:00Z", kode: [], besar: true, url: "https://voxelwars.gg/patch-notes/0.1",
      rincian: {
        id: ["Kendaraan baru: AA Tank dengan dua flak cannon dan misil pengunci", "Scorestreak baru: Trident, tiga titik di peta dibom sekaligus", "Senjata baru: SO-2, CQ-10, dan Landmine", "Map baru: Pinewold Open, lokasi peluncuran roket yang roketnya bisa diledakkan", "Jet: penerbangan lebih berat, kecepatan puncak lebih tinggi", "Spawn: musuh cuma punya 5 detik untuk keluar dari bangunan spawn-mu", "Pengaturan: halaman GRAPHICS baru dan kualitas AUTOMATIC"],
        en: ["New vehicle: the AA Tank, with twin flak cannons and lock-on missiles", "New scorestreak: Trident, which bombs three spots on the map", "New weapons: SO-2, CQ-10 and the Landmine", "New map: Pinewold Open, a launch site where the rocket can be blown up", "Jet: heavier handling and a higher top speed", "Spawns: enemies get 5 seconds to leave your spawn building", "Settings: a new GRAPHICS page and AUTOMATIC quality"],
      },
      id: ["AA Tank (patch 0.1)", "Catatan patch pertama, dengan kendaraan, scorestreak, senjata, dan map baru."],
      en: ["AA Tank (patch 0.1)", "The first patch notes, with a new vehicle, scorestreak, weapons and map."] },
    { waktu: "2026-11-21T10:39:00Z", kode: [],
      id: ["Rating usia 16+", "Rating game sempat berubah menjadi 16+. Developer bilang perubahan itu dari Roblox, bukan dari mereka, lalu mengabarkan masalahnya sudah beres."],
      en: ["16+ age rating", "The game's rating briefly changed to 16+. The developer said the change came from Roblox, not from them, and later reported it as fixed."] },
    { waktu: "2026-11-19T11:05:00Z", kode: ["FREESCRAP"],
      id: ["Kode FREESCRAP", "Kode kedua, sehari setelah yang pertama. Isinya 500 Scrap menurut situs lain."],
      en: ["FREESCRAP code", "The second code, a day after the first. Other sites list its reward as 500 Scrap."] },
    { waktu: "2026-11-18T10:06:00Z", kode: ["WARFRONT"],
      id: ["Kode pertama", "WARFRONT diumumkan tanpa menyebut hadiahnya, hanya disebut kejutan."],
      en: ["The first code", "WARFRONT was announced without naming the reward, only as a surprise."] },
  ],
  gambar: [],
};
