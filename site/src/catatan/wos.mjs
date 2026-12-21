// Catatan KodeGG untuk Whiteout Survival. Bahan: ekspor #giftcodes, #patch_notes, #news, #ongoing_events,
// #state_transfer_preview & #social_media_feed (isi postingan Facebook resminya) dari Discord resmi, plus FAQ di
// forum Discord itu: Combat, Troops, Resource, Survivors, Alliance, Facility/Fortress/Sunfire Castle, Foundry Battle,
// Mercenary Prestige, State, State Transfer, State Merger, Frostdragon Tyrant, Auto-Hunting, Top Up, Troubleshooting, dan Other (disalin pemilik situs 21 Des 2026). Data kode: worker/src/riwayat-wos.mjs. Nama mode, item,
// dan angka verbatim. Tak ada yang diuji di dalam game.
// FAQ-nya berumur (2023–2024). Yang sudah dibantah pengumuman lebih baru tak dipakai: "state merge belum ada"
// (2023, kini ada), "tak ada surat alliance" (2023, Alliance Mail ada sejak 20 Okt 2026), bonus march Facility 5/10/15%
// (Mar 2023; peta Facility Sep 2023 cuma punya Expedition Facility Lv.3, 15%), dan Sunfire Castle jam 10:00 UTC
// (Feb 2023, digeser ke 12:00 UTC pada April 2023). Harga pack tak ditulis.
export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: { id: "Pertempuran, Alliance & State Transfer", en: "Combat, Alliances & State Transfer" },
    update: {
      id: "Update besar Whiteout Survival dan perubahan yang paling terasa, diringkas dari catatan update resminya sejak Desember 2025.",
      en: "The big Whiteout Survival updates and the changes you will notice most, summarised from the official update notes since December 2025.",
    },
    panduan: {
      id: "Cara kerja pertempuran, pasukan, alliance, Sunfire Castle, sampai State Transfer, menurut FAQ resminya.",
      en: "How combat, troops, alliances, Sunfire Castle and State Transfer work, based on the official FAQs.",
    },
  },
  diperbarui: "2026-12-21T06:30:00Z",
  ringkas: {
    id: "Whiteout Survival adalah game strategi online dari Century Games tentang membangun kota di dunia yang membeku. Kodenya dibagikan developer di Discord dan Facebook resmi, paling sering saat hari raya, dan umurnya pendek: dalam setahun terakhir biasanya hanya berlaku sekitar 4 hari. Sejak Juni 2022 tercatat 224 kode resmi di halaman ini.",
    en: "Whiteout Survival is an online strategy game by Century Games about building a city in a frozen world. The developer shares codes on the official Discord and Facebook page, mostly around holidays, and they are short-lived: over the past year they usually lasted only about 4 days. This page has 224 official codes on record since June 2022.",
  },
  mendatang: [
    {
      sampai: "2026-12-26T00:00:00Z",
      id: ["Kode Natal", "Empat tahun berturut-turut developer membagikan kode Natal pada 25 Desember, selalu antara jam 19.00 dan 19.45 WIB."],
      en: ["Christmas code", "The developer has shared a Christmas code on 25 December four years in a row, always between 12:00 and 12:45 UTC."],
    },
    {
      sampai: "2026-12-31T23:59:00Z",
      id: ["Voting Avatar Frame ulang tahun ke-4", "Karya untuk lomba desain Avatar Frame bisa dikirim sampai 21 Desember. Lima finalis dipilih tim seni gamenya, lalu pemain memberi suara pada 26 sampai 31 Desember. Pemenangnya diumumkan 1 sampai 5 Januari."],
      en: ["Fourth anniversary Avatar Frame vote", "Entries for the Avatar Frame design contest are open until 21 December. The art team picks five finalists, then players vote from 26 to 31 December. Winners are announced between 1 and 5 January."],
    },
    {
      sampai: "2027-01-03T00:00:00Z",
      id: ["Kode Tahun Baru", "Dalam empat pergantian tahun terakhir selalu ada kode baru antara 31 Desember dan 2 Januari."],
      en: ["New Year code", "Over the last four New Years there has always been a new code between 31 December and 2 January."],
    },
    {
      sampai: "2027-01-09T23:59:00Z",
      id: ["State Transfer berikutnya, 3 sampai 9 Januari", "Grup state-nya belum diumumkan. Untuk transfer bulan November dan Desember, daftar grup baru keluar tiga sampai lima hari sebelum event dibuka."],
      en: ["Next State Transfer, 3 to 9 January", "The state groups have not been announced yet. For the November and December transfers, the group list came out three to five days before the event opened."],
    },
  ],
  ejaan: [
    { kode: "gogoWOS", id: "gogo huruf kecil, lalu WOS huruf besar", en: "gogo in lower case, then WOS in capitals" },
    { kode: "HelloDecember", id: "huruf besar hanya di H dan D, tanpa spasi", en: "capitals only on the H and the D, no space" },
  ],
  ditolak: {
    id: "Cek dulu tanggalnya. Kebanyakan kode Whiteout Survival mati beberapa hari setelah dibagikan, dan batasnya hampir selalu 23:59 UTC, yaitu 06.59 WIB keesokan harinya. Kodenya juga peka huruf besar dan kecil. Pemain iPhone dan iPad perlu menukarnya lewat halaman gift code resmi, bukan dari dalam game.",
    en: "Check the date first. Most Whiteout Survival codes die a few days after they are shared, and the cut-off is almost always 23:59 UTC. Codes are also case-sensitive. iPhone and iPad players need to redeem on the official gift code page instead of inside the game.",
  },
  angka: [
    {
      soal: "kode",
      judul: { id: "Kapan kode baru biasanya keluar", en: "When new codes usually come out" },
      ket: { id: "Dari 224 pengumuman kode resmi sejak Juni 2022. Ini pola tahun-tahun sebelumnya, bukan janji developer. Kode yang ditulis di sini sudah kedaluwarsa.", en: "Based on 224 official code announcements since June 2022. This is the pattern of past years, not a promise from the developer. The codes named here have expired." },
      baris: [
        { nama: { id: "Tahun Baru", en: "New Year" }, id: "Setiap tahun, 31 Desember sampai 2 Januari: Byebye2022, WOS24HNY, Happy25, Byebye2025.", en: "Every year, between 31 December and 2 January: Byebye2022, WOS24HNY, Happy25, Byebye2025." },
        { nama: { id: "Imlek", en: "Lunar New Year" }, id: "Setiap tahun, akhir Januari atau Februari: HappyCNY2023, 9c5x2R, YearofSnake, YearoftheHorse.", en: "Every year, in late January or February: HappyCNY2023, 9c5x2R, YearofSnake, YearoftheHorse." },
        { nama: "Valentine", id: "Setiap tahun, 14 Februari: sweetheart, 4D8W6k, ILoveU, VDay2026.", en: "Every year, on 14 February: sweetheart, 4D8W6k, ILoveU, VDay2026." },
        { nama: { id: "Ulang tahun game", en: "Game anniversary" }, id: "Setiap tahun, awal Maret: 1stANNIVWOS, 2ndAnniversary, WOSHappyBirthday.", en: "Every year, in early March: 1stANNIVWOS, 2ndAnniversary, WOSHappyBirthday." },
        { nama: { id: "Hari Perempuan", en: "Women's Day" }, id: "Setiap tahun, 8 Maret: WDAY2023, WomenPower, WOMENDAY25, Herstory26.", en: "Every year, on 8 March: WDAY2023, WomenPower, WOMENDAY25, Herstory26." },
        { nama: "Ramadan", id: "Tiga tahun berturut-turut: RAMADAN2024, WOSRamadan25, RamadanJoy2026.", en: "Three years in a row: RAMADAN2024, WOSRamadan25, RamadanJoy2026." },
        { nama: { id: "Idulfitri", en: "Eid al-Fitr" }, id: "Setiap tahun: x9N1W, pV1XlA4ve, EidAlFitr25, EidMubarak2026.", en: "Every year: x9N1W, pV1XlA4ve, EidAlFitr25, EidMubarak2026." },
        { nama: { id: "Paskah", en: "Easter" }, id: "Setiap tahun, akhir Maret sampai April: WOSEaster, 2G7k9H, EGG0420, EasterBunny26.", en: "Every year, between late March and April: WOSEaster, 2G7k9H, EGG0420, EasterBunny26." },
        { nama: { id: "Hari Buruh", en: "Labor Day" }, id: "Setiap tahun, 1 Mei: MayDay2023, a7F9Zp, HappyMay, HappyMayDay.", en: "Every year, on 1 May: MayDay2023, a7F9Zp, HappyMay, HappyMayDay." },
        { nama: { id: "Hari Ibu & Hari Ayah", en: "Mother's & Father's Day" }, id: "Setiap tahun, Mei dan Juni: BestMom, WOSFD25, LoveMom2026, GreatDad26.", en: "Every year, in May and June: BestMom, WOSFD25, LoveMom2026, GreatDad26." },
        { nama: "Halloween", id: "Setiap tahun, 31 Oktober: Halloween, Spooky2023, Spooky24, TrickorTreat25, SpookySeason26.", en: "Every year, on 31 October: Halloween, Spooky2023, Spooky24, TrickorTreat25, SpookySeason26." },
        { nama: "Thanksgiving", id: "Setiap tahun di akhir November: feastseason, ThxgivingD23, Turkey2024, Feast25, THANKYOU26.", en: "Every year in late November: feastseason, ThxgivingD23, Turkey2024, Feast25, THANKYOU26." },
        { nama: { id: "Natal", en: "Christmas" }, id: "Setiap tahun, 25 Desember: Xmas2022, WOSXMAS2023, Xmas2YOU, WOSXMAS2025.", en: "Every year, on 25 December: Xmas2022, WOSXMAS2023, Xmas2YOU, WOSXMAS2025." },
      ],
    },
    {
      judul: { id: "Cara kerja pertempuran", en: "How combat works" },
      ket: { id: "Dari FAQ pertempuran di Discord resminya, ditulis sepanjang 2023.", en: "From the combat FAQ on the official Discord, written during 2023." },
      baris: [
        { nama: { id: "Formasi", en: "Formation" }, id: "Infantry di depan menahan serangan, Lancer di tengah, dan Marksman di belakang dengan damage tertinggi ke satu target.", en: "Infantry stand in front and soak up damage, Lancers in the middle, and Marksmen at the back with the highest single-target damage." },
        { nama: { id: "Urutan sasaran", en: "Target order" }, id: "Pasukan menyerang baris terdepan musuh dulu, lalu baris berikutnya. Skill Lancer kadang langsung mengenai Marksman di belakang.", en: "Troops hit the enemy's front row first, then the next one. A Lancer skill sometimes strikes the Marksmen at the back directly." },
        { nama: "Attack & Lethality", id: "Attack lebih untuk menurunkan pertahanan musuh, sedangkan Lethality lebih untuk mengurangi HP. Keduanya masuk rumus damage.", en: "Attack is more about lowering the enemy's defense, while Lethality is more about HP damage. Both are part of the damage formula." },
        { nama: { id: "Skill Expedition atau Exploration", en: "Expedition or Exploration skills" }, id: "Kalau hanya bisa membawa 3 hero, yang dipakai skill Expedition. Kalau bisa sampai 5 hero, yang dipakai skill Exploration.", en: "When you can only bring 3 heroes, Expedition skills apply. When you can bring up to 5 heroes, Exploration skills apply." },
        { nama: { id: "Hitungan detik di skill", en: "Seconds in skill texts" }, id: "Expedition berjalan per giliran, jadi 1 detik berarti 1 giliran. Exploration berjalan real-time.", en: "Expedition is turn-based, so 1 second means 1 turn. Exploration runs in real time." },
        { nama: { id: "Hero yang gugur", en: "Fallen heroes" }, id: "Skill Expedition tetap bekerja setelah heronya gugur, dan tetap aktif walau pasukanmu tidak punya tipe yang sama.", en: "Expedition skills keep working after the hero falls, and they stay active even if your squad has no troops of the same type." },
        { nama: { id: "Arti kata troops", en: "What troops means" }, id: "Her/his troops berarti satu tipe yang dipimpin hero itu, all friendly troops berarti dua tipe lainnya, dan all troops berarti ketiganya.", en: "Her/his troops means the one type that hero leads, all friendly troops means the other two types, and all troops means all three." },
        { nama: "Rally", id: "Pemimpin rally membawa 9 skill hero. Dari anggota lain hanya 4 skill pertama yang ikut dihitung.", en: "The rally leader brings 9 hero skills. Only 4 first skills from the other members are added." },
        { nama: "Garrison", id: "Bonus pertahanan diambil dari pemain dengan stat tertinggi, ditambah 4 skill pertama dari anggota lain.", en: "Defense bonuses come from the player with the highest stats, plus 4 first skills from the other members." },
        { nama: { id: "Pasukan yang hilang", en: "Troop losses" }, id: "Saat menyerang kota pemain lain, 35% korban di pihak penyerang mati. Di Sunfire Castle semua korban masuk Infirmary dulu, dan baru mati setelah Infirmary penuh.", en: "When you attack another player's city, 35% of the attacker's casualties die. At Sunfire Castle all casualties go to the Infirmary first and only die once it is full." },
        { nama: { id: "Mempercepat march", en: "Marching faster" }, id: "Lewat skill pasif Gina, skin march (5% per skin dan bisa ditumpuk), Expedition Facility milik alliance (15%), atau Gems untuk satu march (25% atau 50%).", en: "Through Gina's passive skill, march skins (5% each, and they stack), an Expedition Facility held by your alliance (15%), or Gems for a single march (25% or 50%)." },
      ],
    },
    {
      judul: { id: "Melatih dan menjaga pasukan", en: "Training and protecting troops" },
      ket: { id: "Dari FAQ pasukan di Discord resminya, ditulis 2023.", en: "From the troops FAQ on the official Discord, written in 2023." },
      baris: [
        { nama: { id: "Latih baru atau promosikan", en: "Train or promote" }, id: "Di awal, perbanyak pasukan baru dulu. Setelah jumlahnya cukup, utamakan mempromosikan pasukan lama, karena sekali jalan jumlah yang naik ke tier tertinggi lebih banyak.", en: "Early on, train new troops first. Once your army is big enough, put promoting old troops first, because each batch brings more of them to the top tier." },
        { nama: { id: "Kapan bisa promosi", en: "When you can promote" }, id: "Setelah pasukan T5 terbuka. Lakukan saat Hall of Chiefs atau Alliance Mobilization karena poinnya besar.", en: "Once T5 troops are unlocked. Do it during Hall of Chiefs or Alliance Mobilization, where it earns a lot of points." },
        { nama: { id: "Level camp", en: "Camp levels" }, id: "Kecepatan dan kapasitas latihan adalah gabungan ketiga camp ditambah riset, jadi angkanya sama di semua camp.", en: "Training speed and capacity add up all three camps plus research, so the total is the same in every camp." },
        { nama: { id: "Hero di camp", en: "Heroes in a camp" }, id: "Hero yang ditaruh di camp levelnya ikut naik menyamai hero instruktur lainnya, jadi tidak semua hero perlu dinaikkan dengan XP.", en: "A hero placed in a camp is raised to the level of the other instructors, so you do not need to spend XP on every hero." },
        { nama: { id: "Kalau kotamu diserang", en: "When your city is attacked" }, id: "Mulai rally dengan waktu terlama supaya pasukanmu terkunci dan tidak ikut terluka, atau kirim sebagai bantuan ke teman yang memakai Shield. Resource tetap bisa dirampas.", en: "Start a rally with the longest timer so your troops are locked in and cannot be hurt, or send them to reinforce an ally with a Shield. Your resources can still be plundered." },
        { nama: { id: "Membubarkan pasukan", en: "Dismissing troops" }, id: "Lewat profil, Troops, lalu ketuk pasukannya.", en: "Go to your profile, Troops, then tap the troops you want to dismiss." },
      ],
    },
    {
      judul: { id: "Mencari resource", en: "Getting resources" },
      ket: { id: "Dari FAQ resource di Discord resminya, ditulis 2023.", en: "From the resource FAQ on the official Discord, written in 2023." },
      baris: [
        { nama: "Steel", id: "Paling banyak dari Exploration dan Idle Income-nya. Makin jauh stage-mu, makin besar Idle Income.", en: "Mostly from Exploration and its Idle Income. The further you get, the higher the Idle Income." },
        { nama: { id: "Saat offline", en: "While offline" }, id: "Produksi kota tetap berjalan, paling lama 12 jam.", en: "City production keeps running for up to 12 hours." },
        { nama: { id: "Memilih level tambang", en: "Choosing a node level" }, id: "Buka World, ketuk ikon kaca pembesar, pilih jenisnya, lalu levelnya.", en: "Open World, tap the magnifying glass, pick the type, then the level." },
        { nama: { id: "Hasil tidak penuh", en: "Not getting everything" }, id: "Pasukannya kurang. Jumlah resource yang bisa dibawa terlihat di layar march sebelum berangkat.", en: "You sent too few troops. The march screen shows how much they can carry before you deploy." },
        { nama: "Storehouse", id: "Hanya melindungi sebagian resource dari serangan. Kamu tetap bisa mengumpulkan lebih dari batasnya, tapi sisanya bisa dirampas.", en: "It only protects part of your resources from attacks. You can keep collecting past the limit, but the rest can be plundered." },
        { nama: { id: "Kirim ke teman", en: "Sending to allies" }, id: "Tidak bisa. Anggota alliance tidak dapat saling mengirim resource.", en: "Not possible. Alliance members cannot transfer resources to each other." },
      ],
    },
    {
      judul: { id: "Penduduk kota", en: "Survivors in your city" },
      ket: { id: "Dari FAQ survivor di Discord resminya, ditulis 2023.", en: "From the survivors FAQ on the official Discord, written in 2023." },
      baris: [
        { nama: { id: "Menaikkan mood", en: "Raising their mood" }, id: "Upgrade bangunan dan perabotnya, dan tangani isi Suggestion Box dengan benar. Untuk naik cepat, pakai Festivities di Chief's House.", en: "Upgrade buildings and their furniture, and handle the Suggestion Box properly. For a quick boost, use Festivities in the Chief's House." },
        { nama: { id: "Penduduk sakit", en: "Sick survivors" }, id: "Dirawat di Clinic. Kalau tempat tidurnya penuh, mereka sembuh lebih lambat di rumah. Cegah dengan Furnace yang lebih panas di malam hari dan makanan yang cukup.", en: "They recover at the Clinic, or more slowly at home if there are no free beds. Prevent it with a hotter Furnace at night and plenty of food." },
        { nama: { id: "Cek kesehatan & pekerjaan", en: "Checking health and jobs" }, id: "Ketuk jumlah penduduk di bar paling atas.", en: "Tap the survivor count in the top bar." },
        { nama: "Rush Job", id: "Memberi hasil 5 hari waktu game, bukan 5 hari sungguhan. Satu hari game sama dengan 12 menit dan penduduk bekerja 10 jam sehari, jadi hasilnya setara 25 menit produksi.", en: "It gives 5 days of game time, not 5 real days. One game day is 12 minutes and survivors work 10 hours a day, so you get about 25 minutes of production." },
      ],
    },
    {
      judul: { id: "Banner dan wilayah alliance", en: "Alliance banners and territory" },
      ket: { id: "Dari FAQ alliance di Discord resminya, sebagian besar ditulis 2023.", en: "From the alliance FAQ on the official Discord, mostly written in 2023." },
      baris: [
        { nama: { id: "Menguasai resource alliance", en: "Claiming alliance resources" }, id: "Minimal 75% petaknya harus masuk wilayahmu. Karena ukurannya 2x2, berarti 3 dari 4 petak.", en: "At least 75% of the tile must be inside your territory. The tiles are 2x2, so that means 3 of the 4 squares." },
        { nama: { id: "Jumlah banner", en: "Number of banners" }, id: "Maksimal 285. Sepuluh pertama gratis, dan biaya berikutnya naik terus.", en: "Up to 285. The first ten are free, and each one after that costs more." },
        { nama: { id: "Tiga wilayah peta", en: "Three map areas" }, id: "Icefield tempat semua mulai, Tundra yang punya Iron, lalu Fertile Land dengan resource level tertinggi.", en: "Icefield where everyone starts, Tundra which has Iron, then Fertile Land with the highest-level resources." },
        { nama: "Alliance HQ", id: "Hanya bisa dibangun di Icefield dan Tundra. HQ Tundra butuh 700 ribu Meat, 700 ribu Wood, 400 ribu Coal, dan 200 ribu Iron.", en: "Can only be built in Icefield and Tundra. The Tundra HQ takes 700k Meat, 700k Wood, 400k Coal and 200k Iron." },
        { nama: { id: "Kabut di peta", en: "Fog on the map" }, id: "Tundra terbuka setelah Banner Raised High di Monument, dan Fertile Land setelah Grand Conquest. Untuk memasang banner di sana perlu tech Tundra Survey dan Fertile Land Expedition.", en: "Tundra opens after Banner Raised High in the Monument, and Fertile Land after Grand Conquest. To place banners there you need the Tundra Survey and Fertile Land Expedition techs." },
        { nama: { id: "Banner kedaluwarsa", en: "Expired banners" }, id: "Tetap berdiri sampai dihancurkan dan aktif lagi begitu tersambung ke HQ. Selama kedaluwarsa, produksinya berhenti.", en: "They stay up until someone destroys them and work again once connected to an HQ. While expired, they produce nothing." },
        { nama: { id: "Mengganti ketua (R5)", en: "Replacing the leader (R5)" }, id: "R4 bisa mengambil alih kalau R5 offline 3 hari. Tanpa R4, anggota mana pun bisa setelah 5 hari dengan 200 Gems.", en: "An R4 can take over once the R5 has been offline for 3 days. Without an R4, any member can after 5 days for 200 Gems." },
        { nama: { id: "Bonus statue", en: "Statue bonuses" }, id: "Kecepatan gathering: Silver 3%, Gold 5%, Diamond 7% dari Championship, lalu Guardian 5%, Pioneer 7%, Conquer 10% dari Mobilization.", en: "Gathering speed: Silver 3%, Gold 5%, Diamond 7% from Championship, then Guardian 5%, Pioneer 7%, Conquer 10% from Mobilization." },
      ],
    },
    {
      judul: { id: "Facility, Fortress, dan Sunfire Castle", en: "Facilities, Fortresses and Sunfire Castle" },
      ket: { id: "Dari FAQ dan peta di Discord resminya, ditulis Februari sampai September 2023.", en: "From the FAQ and maps on the official Discord, written between February and September 2023." },
      baris: [
        { nama: { id: "Bonus Facility 5% dan 8%", en: "Facility bonuses of 5% and 8%" }, id: "Construction dan Tech memberi 5% di Lv.1 dan 8% di Lv.3. Weapons (Attack) dan Defense memberi 5% di Lv.2 dan 8% di Lv.4.", en: "Construction and Tech give 5% at Lv.1 and 8% at Lv.3. Weapons (Attack) and Defense give 5% at Lv.2 and 8% at Lv.4." },
        { nama: { id: "Facility dengan satu level", en: "Single-level Facilities" }, id: "Gathering dan Production 5% (Lv.1), Training 5% (Lv.2), dan Expedition 15% kecepatan march (Lv.3).", en: "Gathering and Production 5% (Lv.1), Training 5% (Lv.2), and Expedition 15% march speed (Lv.3)." },
        { nama: { id: "Bonus tidak bertumpuk", en: "Bonuses do not stack" }, id: "Dua Facility dengan jenis dan level yang sama hanya dihitung sekali. Selama statusnya Vulnerable, bonusnya mati.", en: "Two Facilities of the same type and level only count once. While a Facility is Vulnerable, its bonus is off." },
        { nama: { id: "Perlu banner atau tidak", en: "Banner needed or not" }, id: "Facility hanya bisa diserang kalau bannermu menempel di areanya. Fortress, Stronghold, dan Sunfire Castle tidak perlu banner.", en: "You can only attack a Facility if your banner touches its area. Fortresses, Strongholds and Sunfire Castle need no banner." },
        { nama: "Fortress & Stronghold", id: "Alliance memilih 3 dari 5 jam yang ditawarkan, dan yang paling banyak dipilih menjadi jam perang. Bertahan 30 menit untuk menguasainya.", en: "Alliances pick 3 of the 5 times on offer, and the most popular one becomes the battle time. Hold it for 30 minutes to capture it." },
        { nama: { id: "Baru pindah alliance", en: "Just switched alliance" }, id: "Kamu tidak bisa ikut perang Fortress dalam 24 jam pertama setelah bergabung.", en: "You cannot fight for a Fortress during the first 24 hours after joining." },
        { nama: { id: "Zona merah Sunfire Castle", en: "Sunfire Castle red zone" }, id: "Dua jam sebelum perang ada badai yang melempar semua kota keluar dari zona merah. Teleport ke sana setelah badai berhenti, satu jam sebelum mulai.", en: "Two hours before the battle a storm throws every city out of the red zone. Teleport in after it stops, one hour before the start." },
        { nama: { id: "Menang di Sunfire Castle", en: "Winning Sunfire Castle" }, id: "Pemenangnya alliance yang paling lama menduduki kastel. Kuasai juga turret-nya, karena turret milik lawan terus melukai pasukan di dalam kastel.", en: "The alliance that holds the castle the longest wins. Take the turrets too, because enemy turrets keep damaging the troops inside." },
        { nama: "President", id: "Siapa pun di alliance pemenang bisa dipilih. Kalau tidak dipilih dalam 2 jam, gelarnya jatuh ke ketua alliance. President tidak bisa keluar dari alliance selama menjabat.", en: "Anyone in the winning alliance can be chosen. If nobody is picked within 2 hours, the title goes to the alliance leader. The President cannot leave the alliance while in office." },
      ],
    },
    {
      judul: { id: "Foundry Battle", en: "Foundry Battle" },
      ket: { id: "Dari FAQ Foundry Battle di Discord resminya, ditulis 2023.", en: "From the Foundry Battle FAQ on the official Discord, written in 2023." },
      baris: [
        { nama: { id: "Syarat", en: "Requirement" }, id: "Alliance harus masuk 20 besar Alliance Power tepat sebelum tahap voting dimulai.", en: "Your alliance must be in the top 20 for Alliance Power right before voting starts." },
        { nama: { id: "Persiapan", en: "Preparation" }, id: "Voting jam selama 2 hari, pendaftaran oleh R4 dan R5 selama 2 hari, lalu pencarian lawan selama 2 hari.", en: "2 days of voting on the time, 2 days of registration by R4 and R5, then 2 days of matchmaking." },
        { nama: { id: "Peserta", en: "Participants" }, id: "Sampai 30 petarung dan 10 cadangan. Pertarungannya berlangsung satu jam.", en: "Up to 30 combatants and 10 substitutes. The battle lasts one hour." },
        { nama: { id: "Pasukan yang terluka", en: "Wounded troops" }, id: "Sembuh sendiri begitu event selesai.", en: "They recover on their own when the event ends." },
        { nama: { id: "Tips poin", en: "Points tip" }, id: "Incar bangunan yang sudah lama dikuasai satu pihak. Saat pemiliknya berganti, poin yang terkumpul berserakan di sekitarnya dan bisa diambil siapa saja.", en: "Watch buildings that one side has held for a long time. When the owner changes, the collected points scatter around it and anyone can pick them up." },
      ],
    },
    {
      judul: { id: "State Transfer: aturan utamanya", en: "State Transfer: the main rules" },
      ket: { id: "Dari FAQ resmi bulan Oktober 2024. Event-nya belakangan dibuka sebulan sekali, dan grupnya diumumkan beberapa hari sebelumnya.", en: "From the official FAQ of October 2024. The event has lately been held once a month, with the groups announced a few days in advance." },
      baris: [
        { nama: { id: "Bisa pindah ke mana", en: "Where you can go" }, id: "Hanya ke state di grup yang sama, dan karaktermu tidak boleh lebih dari 90 hari lebih tua daripada state tujuan. Pindahnya permanen.", en: "Only to a state in the same group, and your character cannot be more than 90 days older than that state. The move is permanent." },
        { nama: "Transfer Pass", id: "Butuh 1 sampai 50, dihitung dari Transfer Score kamu dan Transfer Rating state tujuan. Alliance Shop menjual 1 per minggu, dan bisa ditabung dari sekarang.", en: "You need 1 to 50, based on your Transfer Score and the state's Transfer Rating. The Alliance Shop sells 1 per week, and you can save them up ahead of time." },
        { nama: { id: "Kuota per state", en: "Slots per state" }, id: "Ordinary State menerima 55 pemain dan Leading State 30. Siapa cepat dia dapat.", en: "An Ordinary State takes 55 players and a Leading State 30, first come, first served." },
        { nama: "Special Invite", id: "Untuk pemain yang melebihi Power Cap. Tiap state punya maksimal 3, dan yang terpakai kembali 1 setiap tanggal 1. Transfer Pass tetap harus dibayar.", en: "For players above the Power Cap. Each state holds up to 3 and gets 1 used invite back on the 1st of every month. You still have to pay the Transfer Passes." },
        { nama: { id: "Resource", en: "Resources" }, id: "Yang melebihi batas perlindungan Storehouse hilang. Isi Backpack, Gems, dan Frost Star aman.", en: "Anything above the Storehouse Protection limit is lost. Backpack items, Gems and Frost Stars are safe." },
        { nama: { id: "Pasukan", en: "Troops" }, id: "Infirmary dan Enlistment Office harus kosong dulu. Membubarkan pasukan atau melepas gear tidak menurunkan Transfer Score.", en: "The Infirmary and Enlistment Office must be empty first. Dismissing troops or taking off gear does not lower your Transfer Score." },
        { nama: { id: "Event yang sedang berjalan", en: "Ongoing events" }, id: "Hadiah peringkatnya tidak kamu dapat, hanya hadiah menurut progresmu. Selesaikan dulu event penting sebelum pindah.", en: "You will not get ranking rewards, only the rewards for your own progress. Finish important events before you move." },
        { nama: { id: "Jumlah karakter", en: "Number of characters" }, id: "Boleh punya sampai 4 karakter di satu state.", en: "You can have up to 4 characters in one state." },
      ],
    },
    {
      judul: { id: "State Merger: apa yang berubah", en: "State Merger: what changes" },
      ket: { id: "Dari FAQ resmi bulan Juli 2024. Penggabungan ini wajib untuk semua pemain di state yang terpilih.", en: "From the official FAQ of July 2024. The merger is mandatory for everyone in the chosen states." },
      baris: [
        { nama: { id: "Yang digabung", en: "Which states merge" }, id: "Dilihat dari keaktifan dan progres state, tidak harus bertetangga, dan bisa lebih dari 2 state sekaligus. Diumumkan seminggu sebelumnya.", en: "Based on activity and progress, not necessarily neighbours, and it can be more than 2 states at once. It is announced one week ahead." },
        { nama: { id: "Yang tetap aman", en: "What stays safe" }, id: "Resource, Transfer Pass, pasukan di Infirmary dan Enlistment Office, keanggotaan alliance, dan Star Rating alliance.", en: "Resources, Transfer Passes, troops in the Infirmary and Enlistment Office, alliance membership and the alliance Star Rating." },
        { nama: { id: "Yang hilang", en: "What you lose" }, id: "Bookmark dihapus dan semua bangunan alliance dibongkar. Biayanya kembali ke Alliance Storehouse, lalu wilayah dibangun ulang.", en: "Bookmarks are cleared and all alliance buildings are dismantled. The cost goes back to the Alliance Storehouse, then the territory is rebuilt." },
        { nama: { id: "Membangun ulang", en: "Rebuilding" }, id: "Alliance HQ langsung jadi saat dipasang. Banner mulai dari 5, lalu bertambah seiring waktu sampai jumlah lamamu.", en: "The Alliance HQ is ready the moment you place it. Banners start at 5 and unlock over time up to your previous number." },
        { nama: { id: "Nama atau tag kembar", en: "Duplicate names or tags" }, id: "R4 dan R5 mendapat satu kali ganti nama atau tag gratis.", en: "R4 and R5 members get one free change of the name or tag." },
      ],
    },
    {
      judul: { id: "Frostdragon Tyrant", en: "Frostdragon Tyrant" },
      ket: { id: "Dari FAQ resmi bulan September 2024, saat event ini pertama kali diadakan.", en: "From the official FAQ of September 2024, when the event was first held." },
      baris: [
        { nama: { id: "Lawan", en: "Matchmaking" }, id: "State dengan progres mirip masuk zona yang sama, dilihat dari level Fire Crystal, generasi hero, Chief Gear, Charm, dan Pet.", en: "States with similar progress share a zone, judged by Fire Crystal level, hero generation, Chief Gear, Charms and Pets." },
        { nama: { id: "Peserta", en: "Participants" }, id: "R4 dan R5 memilih sampai 60 anggota. Kamu harus sudah di alliance itu sebelum Phase 1: Alliance Sign-Up selesai.", en: "R4 and R5 members pick up to 60 members. You must be in the alliance before Phase 1: Alliance Sign-Up ends." },
        { nama: { id: "Yang tidak ikut bertarung", en: "Members who stay behind" }, id: "Masih bisa membantu menyembuhkan pasukan peserta.", en: "They can still help heal the participants' troops." },
        { nama: { id: "Korban", en: "Losses" }, id: "Menyerang bangunan atau bertahan hanya melukai pasukan, tapi menyerang kota pemain membuat pasukan mati. Infirmary di medan perang tidak ada batasnya. Kosongkan dulu setelah keluar, karena cedera berikutnya bisa membuat pasukan mati kalau Infirmary penuh.", en: "Attacking buildings or defending only injures troops, but attacking a player's city kills some of them. The Infirmary has no cap inside the battlefield. Empty it after you leave, because new injuries can kill troops while it is full." },
      ],
    },
    {
      judul: { id: "Masalah akun dan pembelian", en: "Account and purchase problems" },
      ket: { id: "Dari FAQ Troubleshooting, State, dan Other di Discord resminya. Untuk urusan akun, customer support ada di dalam game: Settings, lalu Contact Us.", en: "From the Troubleshooting, State and Other FAQs on the official Discord. For account issues, customer support is inside the game: Settings, then Contact Us." },
      baris: [
        { nama: "Player ID", id: "Ketuk avatar di kiri atas. ID ada di bawah namamu dan bisa disalin. Nomor ini juga yang diminta halaman gift code.", en: "Tap your avatar at the top left. The ID is below your name and can be copied. The gift code page asks for the same number." },
        { nama: "Error 3004", id: "Biasanya karena ada beberapa akun Google di HP. Keluarkan yang lain dan sisakan satu akun utama.", en: "Usually caused by several Google accounts on the device. Sign out of the others and keep one main account." },
        { nama: "Error 3110", id: "Login ulang akun Google, periksa Google Play Services, lalu hapus cache.", en: "Sign in to your Google account again, check Google Play Services, then clear the cache." },
        { nama: { id: "Pack tidak masuk", en: "Missing pack" }, id: "Kirim bukti pembayaran ke customer support. Di iOS tagihannya kadang baru tercatat besoknya.", en: "Send the receipt to customer support. On iOS the billing sometimes only shows up the next day." },
        { nama: { id: "Pack dan event top-up", en: "Packs and top-up events" }, id: "Yang dihitung untuk event hanya angka di ikon koin pada pack, bukan jumlah Gems-nya. Angka 0 berarti pack itu tidak dihitung.", en: "Only the number on the pack's coin icon counts toward the event, not the amount of Gems. A 0 means that pack does not count." },
        { nama: { id: "Akun hilang", en: "Lost account" }, id: "Siapkan Account ID, nomor state, email atau akun sosial yang dipakai, bukti pembelian, dan data karakternya.", en: "Have your Account ID, state number, linked email or social account, purchase receipt and character details ready." },
        { nama: { id: "Hapus karakter atau akun", en: "Delete a character or account" }, id: "Ada di Settings, lalu Other. Delete Character menghapus satu karakter dan tidak bisa untuk karakter terakhir. Delete Account menghapus semuanya. Dua-duanya permanen.", en: "Go to Settings, then Other. Delete Character removes one character and does not work on your last one. Delete Account removes everything. Both are permanent." },
      ],
    },
  ],
  panduan: {
    judul: { id: "Wiki resminya", en: "The official wiki" },
    ket: { id: "Diumumkan di Discord resminya pada Juni 2025. Isinya berbahasa Inggris.", en: "Announced on the official Discord in June 2025." },
    daftar: [
      { nama: "Whiteout Survival Wiki", oleh: "Whiteout Survival", waktu: "2025-06", url: "https://www.whiteoutsurvival.wiki/", id: "data hero, bangunan, dan event", en: "data on heroes, buildings and events" },
    ],
  },
  sumberUpdate: {
    url: "https://discord.gg/whiteoutsurvival",
    id: ["Diringkas dari catatan update di", "Discord resmi Whiteout Survival"],
    en: ["Summarised from the update notes on the", "official Whiteout Survival Discord"],
  },
  update: [
    { waktu: "2026-12-20T13:37:56Z", kode: [], besar: true, rincian: {
        id: ["Wish baru muncul di Wish Station setelah Furnace mencapai Fire Crystal Lv. 6, lalu terbuka lagi di Lv. 7 dan Lv. 8", "Bangunan baru: Ski Resort, Gaming Parlor, Bathhouse, Bungee Tower, Beauty Salon, dan Sauna", "Beauty Salon membawa pekerjaan baru, Beautician", "Parking Lot membuat penduduk naik kendaraan ke bangunan yang jauh, dan Funicular Car naik ke Ski Resort", "Gaming Parlor membuka mini-game pertama, dan tiap upgrade-nya (dua kali) membuka satu lagi", "Bangunan hiburan memberi hadiah harian", "Total Login Rewards: Mr bear datang membawa hadiah setiap 365 hari login", "R4 ke atas bisa memberi hitungan mundur atau jadwal pada Alliance Label"],
        en: ["New Wishes appear at the Wish Station once the Furnace reaches Fire Crystal Lv. 6, with more at Lv. 7 and Lv. 8", "New buildings: Ski Resort, Gaming Parlor, Bathhouse, Bungee Tower, Beauty Salon and Sauna", "The Beauty Salon brings a new occupation, Beautician", "With a Parking Lot, survivors drive to buildings farther away, and the Funicular Car goes up to the Ski Resort", "The Gaming Parlor unlocks the first mini-game, and each of its two upgrades unlocks another", "Leisure buildings give daily rewards", "Total Login Rewards: Mr bear brings gifts for every 365 days you log in", "R4 and higher can put a countdown or a schedule on Alliance Labels"] },
      id: ["Fire Crystal Age Phase 2", "Kota mendapat bangunan hiburan seperti Ski Resort, Bathhouse, dan Gaming Parlor, yang terbuka mulai Fire Crystal Lv. 6. Server dimulai ulang 21 Desember antara jam 13.00 dan 15.00 WIB untuk update ini."],
      en: ["Fire Crystal Age Phase 2", "Cities get leisure buildings such as the Ski Resort, Bathhouse and Gaming Parlor, starting at Fire Crystal Lv. 6. Servers restart on 21 December between 06:00 and 08:00 UTC for this update."] },
    { waktu: "2026-10-20T01:00:00Z", kode: [], besar: true, rincian: {
        id: ["Mergeventure: gabungkan Piece yang sama untuk membuka kabut dan mengumpulkan Merge Coins", "Gift: mulai Furnace Lv. 13 kamu bisa mengirim hadiah ke pemain lain, tanpa bonus stat", "Popularity: Likes yang kamu terima tampil di Chief Profile", "Expedition Arena bergantian tiap minggu dengan Exploration Arena, tanpa kehilangan pasukan", "Expert baru: Justus", "Skill Efficient Recon milik Agnes bisa menjalankan semua Intel sekaligus", "Alliance Mail: R4 dan R5 bisa mengirim surat ke anggota mulai Alliance Lv. 5", "Group Chat lintas state untuk Furnace Lv. 30 di state yang sudah membuka Fire Crystal Lv. 5", "Dawn Honor di Frostdragon Tyrant sampai Lv. 5", "Bonus Bank 5% kini cukup 23 jam"],
        en: ["Mergeventure: merge identical Pieces to clear the fog and collect Merge Coins", "Gifts: from Furnace Lv. 13 you can send Gifts to other players, with no stat bonuses", "Popularity: the Likes you receive show on your Chief Profile", "Expedition Arena alternates weekly with Exploration Arena, with no troop losses", "New Expert: Justus", "Agnes' Efficient Recon skill can run all Intel at once", "Alliance Mail: R4 and R5 can write to members from Alliance Lv. 5", "Cross-state Group Chats for Furnace Lv. 30 in states that have unlocked Fire Crystal Lv. 5", "Dawn Honor in Frostdragon Tyrant now goes up to Lv. 5", "The 5% Bank option now takes 23 hours"] },
      id: ["Mergeventure dan Expedition Arena", "Event menggabungkan barang, mode Arena yang memakai stat Expedition, Expert Justus, dan fitur Gift hadir sekaligus. Alliance akhirnya bisa mengirim surat ke semua anggota."],
      en: ["Mergeventure and Expedition Arena", "A merging event, an Arena mode based on Expedition stats, the Expert Justus and the Gift feature all arrived together. Alliances can finally send mail to all their members."] },
    { waktu: "2026-10-12T02:35:00Z", kode: [],
      id: ["Winter Siege: Hearts dan Morale", "Garrison Squad biasa kini punya 5 Hearts dan Warden Squad 6. Morale berkurang 5% per kemenangan bertahan selama masih di atas 90%, lalu 2%, dan tidak turun di bawah 60%."],
      en: ["Winter Siege: Hearts and Morale", "Regular Garrison Squads now have 5 Hearts and Warden Squads 6. Morale drops 5% per successful defense while above 90%, then 2%, and never goes below 60%."] },
    { waktu: "2026-09-11T06:00:00Z", kode: [],
      id: ["Winter Siege: tier awal dan penentu menang", "Tier pertama alliance kini mengikuti tier Alliance Championship. Kalau bintang kedua pihak sama, yang menang adalah pihak dengan sisa Total Power pasukan lebih besar di Stronghold-nya."],
      en: ["Winter Siege: starting tier and tie-breaks", "An alliance's first tier now follows its Alliance Championship tier. If both sides have the same number of stars, the side with more Total Power left in its Strongholds wins."] },
    { waktu: "2026-08-17T06:00:00Z", kode: [], besar: true, rincian: {
        id: ["Fire Crystal Age dimulai saat Furnace mencapai Fire Crystal Lv. 1", "Mailbox berubah menjadi Wish Station, dan Wish yang selesai memberi Wish Sigils untuk Wish Shop", "Chief Order baru: Crunch Time, Advanced Training, dan Dawn Alliance Commendation", "Endless Trials: lawan Wulfgar sampai 30 kali serangan solo per hari", "Hero Ascension Training dan Exclusive Gear Forge", "Legendary T6 Chief Gear (3-Star) di state dengan hero Gen 6, serta Chief Charm Lv. 17 dan Lv. 18 di state dengan hero Gen 8", "Upgrade Gear Mastery mulai Lv. 4 dibagi per tahap kecil dengan total biaya yang sama", "Group Chat sampai 200 orang", "Auto-Join Rally berhenti sendiri kalau Infirmary terisi lebih dari 90%", "Shield baru yang berlaku 12 jam"],
        en: ["The Fire Crystal Age starts when the Furnace reaches Fire Crystal Lv. 1", "The Mailbox became the Wish Station, and completed Wishes give Wish Sigils for the Wish Shop", "New Chief Orders: Crunch Time, Advanced Training and Dawn Alliance Commendation", "Endless Trials: fight Wulfgar with up to 30 solo attacks a day", "Hero Ascension Training and Exclusive Gear Forge", "Legendary T6 Chief Gear (3-Star) in states with Gen 6 heroes, plus Chief Charm Lv. 17 and Lv. 18 in states with Gen 8 heroes", "Gear Mastery upgrades from Lv. 4 are split into small stages at the same total cost", "Group Chats of up to 200 people", "Auto-Join Rally stops by itself when the Infirmary is more than 90% full", "A new Shield that lasts 12 hours"] },
      id: ["Fire Crystal Age dan Endless Trials", "Kota yang mencapai Fire Crystal Lv. 1 masuk babak baru dengan Wish Station dan profil lengkap untuk tiap penduduk. Endless Trials mengadu damage tertinggi dalam satu serangan melawan Wulfgar."],
      en: ["Fire Crystal Age and Endless Trials", "Cities that reach Fire Crystal Lv. 1 enter a new era with the Wish Station and a full profile for every survivor. Endless Trials ranks your highest single-attack damage against Wulfgar."] },
    { waktu: "2026-07-30T06:00:00Z", kode: [],
      id: ["Wild Brawl jadi 10 kali", "Tiap event Wild Brawl kini memberi 10 kesempatan. March untuk berburu Beast di misi Intel lebih cepat, dan beberapa barang di VIP Shop bisa ditukar di level VIP yang lebih rendah."],
      en: ["Wild Brawl goes up to 10", "Each Wild Brawl event now gives 10 attempts. Marches for Beast hunts in Intel missions are faster, and some VIP Shop items need a lower VIP level."] },
    { waktu: "2026-07-20T03:30:00Z", kode: [],
      id: ["Resource Lv.9 dan Flame Tech", "State dengan hero Gen 10 mendapat titik resource Lv.9 di Wilderness. Flame Tech bertambah riset yang memangkas biaya latihan dan penyembuhan Exalted Troops."],
      en: ["Lv.9 resources and Flame Tech", "States with Gen 10 heroes got Lv.9 resource nodes in the Wilderness. Flame Tech gained research that cuts the training and healing cost of Exalted Troops."] },
    { waktu: "2026-07-06T06:00:00Z", kode: [], besar: true, rincian: {
        id: ["Winter Siege: pertarungan Stronghold antar-alliance", "Alliance Leader bisa mengatur whitelist langsung dari halaman anggota", "Channel khusus R4 dan R5 di Alliance Chat", "10x Fishing di Fishing Tournament setelah Seaweed Guide terbuka", "Tundra Arms League: jumlah rally Polar Terror untuk tugasnya dipangkas setengah", "Transfer Channel terbuka mulai Furnace Lv. 20", "Chief Charm Lv. 12 sampai 16 terbuka bersama hero Gen 5", "Beast Lv.22 sampai 30 terbuka lebih awal"],
        en: ["Winter Siege: Stronghold battles between alliances", "Alliance Leaders can manage the whitelist from the members page", "A separate R4 and R5 channel in Alliance Chat", "10x Fishing in the Fishing Tournament once the Seaweed Guide is unlocked", "Tundra Arms League: the number of Polar Terror rallies for its task was cut in half", "The Transfer Channel opens at Furnace Lv. 20", "Chief Charm Lv. 12 to 16 unlock together with Gen 5 heroes", "Beasts Lv.22 to 30 unlock earlier"] },
      id: ["Winter Siege", "Alliance saling menyerang Stronghold dengan Garrison Squad. Update ini juga merapikan puluhan hal kecil, dari chat sampai peta."],
      en: ["Winter Siege", "Alliances attack each other's Strongholds with Garrison Squads. This update also tidied up dozens of small things, from chat to the map."] },
    { waktu: "2026-04-15T06:00:00Z", kode: [], besar: true, rincian: {
        id: ["Flame Tech untuk state yang sudah membuka Helios Troops", "Icefire Warhymn League: liga solo empat tahap tanpa kehilangan pasukan", "Pemain bisa menebak hasil pertandingannya untuk mendapat hadiah", "Collection Gallery memajang skin permanen dan memberi Collection Points", "Expert baru: Kathy, untuk Frostfire Mine", "Dreamscape Memory menjadi event rutin"],
        en: ["Flame Tech for states that have unlocked Helios Troops", "Icefire Warhymn League: a solo league in four phases with no troop losses", "Players can predict match results for rewards", "The Collection Gallery shows your permanent skins and gives Collection Points", "New Expert: Kathy, for Frostfire Mine", "Dreamscape Memory became a recurring event"] },
      id: ["Icefire Warhymn League dan Flame Tech", "Liga perorangan pertama dengan babak Sign-Up, Qualifier, Elimination, dan Pinnacle, disusul cabang riset Flame Tech dan Expert Kathy."],
      en: ["Icefire Warhymn League and Flame Tech", "The first solo league, with Sign-Up, Qualifier, Elimination and Pinnacle phases, joined by the Flame Tech research branch and the Expert Kathy."] },
    { waktu: "2026-03-26T08:00:00Z", kode: [],
      id: ["March dan rally lebih cepat", "Waktu march ke Beast, Polar Terror, dan target lain di Wilderness dipersingkat. Polar Terror kini bisa dirally 3 atau 10 menit, sedangkan pilihan 30 dan 60 menit dihapus."],
      en: ["Faster marches and rallies", "Marches to Beasts, Polar Terror and other Wilderness targets got shorter. Polar Terror rallies can now be set to 3 or 10 minutes, while the 30 and 60 minute options are gone."] },
    { waktu: "2026-03-02T02:00:00Z", kode: [], besar: true, rincian: {
        id: ["Expert baru: Ronne, untuk Tundra Trade Route", "Wild Brawl menjadi event rutin", "Position Reservation punya mode per slot waktu", "Daybreak Island mendapat misi Blessing of Daylight setelah Tree of Life maksimal", "Pengumuman alliance bisa disematkan dan diberi bintang", "Surat jadwal event bisa menampilkan waktu UTC atau waktu lokal", "Raid di Snowbusters terbuka permanen setelah Area 24", "Tombol Auto-Join di pencarian Polar Terror"],
        en: ["New Expert: Ronne, for the Tundra Trade Route", "Wild Brawl became a recurring event", "Position Reservation has a mode by time slot", "Daybreak Island gained Blessing of Daylight missions once the Tree of Life is maxed", "Alliance notices can be pinned and starred", "Event schedule mails can show UTC or local time", "Snowbusters Raid unlocks permanently after Area 24", "An Auto-Join button in the Polar Terror search"] },
      id: ["Expert Ronne", "Tentara bayaran Ronne membantu di Tundra Trade Route. Reservasi jabatan state kini bisa memakai slot waktu, dan surat event bisa menampilkan jam lokal."],
      en: ["Expert Ronne", "The mercenary Ronne helps on the Tundra Trade Route. State positions can now be booked by time slot, and event mails can show your local time."] },
    { waktu: "2025-12-22T06:00:00Z", kode: [], besar: true, rincian: {
        id: ["Expert baru: Valeria", "Tema baru untuk Tundra Album", "Furnace Upgrade Pack terkirim otomatis ke chat alliance saat Furnace mencapai level tertentu", "Sampai 6 skin march bisa dipakai bergantian", "Squad Preset sampai 12", "Idle Trek menyelesaikan satu event Trek acak setiap 5 detik", "Alliance bisa ditandai Friendly atau Hostile di peta", "Beberapa skill Expedition hero dirombak"],
        en: ["New Expert: Valeria", "A new theme for the Tundra Album", "A Furnace Upgrade Pack goes to alliance chat when your Furnace reaches certain levels", "Up to 6 march skins can take turns", "Up to 12 Squad Presets", "Idle Trek completes one random Trek event every 5 seconds", "Alliances can be marked Friendly or Hostile on the map", "Several hero Expedition skills were reworked"] },
      id: ["Expert Valeria dan Idle Trek", "Valeria bergabung sebagai Expert baru. Tundra Trek bisa berjalan sendiri lewat Idle Trek, dan alliance lain bisa ditandai sebagai kawan atau lawan."],
      en: ["Expert Valeria and Idle Trek", "Valeria joined as a new Expert. Tundra Treks can run on their own through Idle Trek, and other alliances can be marked as friend or foe."] },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Di mana kodenya diumumkan", "Kode hari raya hampir selalu muncul di Facebook resminya, dalam setahun terakhir paling sering sekitar jam 19.45 atau 20.37 WIB. Kode acak yang tampak seperti huruf campur keluar di channel giftcodes Discord. Isi hadiahnya tidak pernah ditulis di pengumumannya."],
      en: ["Where codes are announced", "Holiday codes almost always appear on the official Facebook page, over the past year mostly around 12:45 or 13:37 UTC. Codes made of random letters come out in the giftcodes channel on Discord. The announcements never say what the reward is."],
    },
    {
      soal: "kode",
      id: ["Ada kode yang harus dicari sendiri", "Developer suka menyembunyikan kode: di Easter Egg Hunt Discord pada April 2023, di video kembang api akhir 2024, di balik kuis 1 April 2025, dan di wiki resminya pada Juni 2025. Dari yang disembunyikan itu, di arsip kami baru ada satu: nwk12EVRc, yang terselip di FAQ Fortress dan dibatasi untuk 1.000 pemain pertama."],
      en: ["Some codes have to be found", "The developer likes to hide codes: in a Discord Easter Egg Hunt in April 2023, in a fireworks video at the end of 2024, behind a quiz on 1 April 2025, and on the official wiki in June 2025. Only one of those is in our archive so far: nwk12EVRc, tucked into the Fortress FAQ and limited to the first 1,000 players."],
    },
    {
      id: ["Auto-Join Rally", "Buka Alliance, War, lalu Auto-Join. Simpan formasi lewat ikon gerigi, centang Use the Formation, dan pilih rally yang mau diikuti. Hadiah anggota dibatasi 50 kali sehari untuk Polar Terror dan 50 kali untuk Gina's Revenge. Setelah itu kamu tetap bisa membantu, tapi tanpa hadiah."],
      en: ["Auto-Join Rally", "Open Alliance, War, then Auto-Join. Save a formation with the gear icon, tick Use the Formation, and choose the rallies to join. Member rewards are capped at 50 a day for Polar Terror and 50 for Gina's Revenge. After that you can still help, but without rewards."],
    },
    {
      id: ["Auto Hunting", "Buka peta, ketuk kaca pembesar, pilih Beasts, lalu Auto Hunting. Atur level Beast, batas isi Infirmary, dan pemakaian item Stamina. Maksimal 2 march bisa berburu sekaligus, dan march itu terkunci sampai kamu hentikan. Perburuan berhenti sendiri kalau kamu keluar dari game, kehabisan Stamina, kalah, atau teleport. FAQ resminya mensyaratkan VIP aktif."],
      en: ["Auto Hunting", "Open the map, tap the magnifying glass, choose Beasts, then Auto Hunting. Set the Beast levels, the Infirmary limit and the use of Stamina items. Up to 2 marches can hunt at once, and they stay locked until you stop them. Hunting ends by itself when you quit the game, run out of Stamina, lose a battle or teleport. The official FAQ says you need active VIP."],
    },
    {
      id: ["Mercenary Prestige", "Tingkat kesulitan berikutnya baru terbuka setelah kamu mengalahkan ke-50 Mercenary di tingkat sebelumnya. Boss-nya dipanggil oleh R4 atau R5, dan yang tidak online saat itu kehilangan kesempatan menyerang. Sepakati jamnya dulu di alliance."],
      en: ["Mercenary Prestige", "The next difficulty only unlocks after you defeat all 50 Mercenaries on the previous one. An R4 or R5 summons the boss, and anyone offline at that moment loses the chance to hit it. Agree on a time with your alliance first."],
    },
    {
      id: ["Karakter baru di state lain", "Ketuk avatar, Settings, Characters, lalu Create new character. Kamu bisa membuat maksimal 2 karakter per state. State baru dibuka saat state sebelumnya penuh, dan hitung mundurnya terlihat di halaman yang sama."],
      en: ["A new character in another state", "Tap your avatar, Settings, Characters, then Create new character. You can create up to 2 characters per state. A new state opens once the previous one is full, and its countdown shows on the same page."],
    },
    {
      soal: "update",
      id: ["Pola jadwal update", "Dalam setahun terakhir update besar datang setiap satu sampai tiga bulan, biasanya dengan restart server mulai jam 13.00 WIB. Tidak semua fitur langsung muncul, karena banyak yang menunggu umur state atau generasi hero tertentu."],
      en: ["How updates are scheduled", "Over the past year a big update has come every one to three months, usually with a server restart from 06:00 UTC. Not every feature shows up right away, because many wait for a certain state age or hero generation."],
    },
    {
      soal: "update",
      id: ["Masalah keamanan akun, Oktober 2026", "Developer mengakui ada celah yang membuat akun bisa ditiru, lalu menyatakan sudah menutupnya pada 28 Oktober dan memberi kompensasi. Menurut penyelidikan mereka, kata sandi tidak bocor."],
      en: ["Account security issue, October 2026", "The developer confirmed a flaw that allowed accounts to be impersonated, then said on 28 October that it was fixed and that affected players were compensated. According to their investigation, no passwords leaked."],
    },
  ],
  gambar: [],
};
