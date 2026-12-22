// Catatan KodeGG untuk SUPES (Roblox, grup bird game okey 32497330). Bahan: #updates, #announcements, dan #sub-announcements Discord
// resminya (4 sampai 21 Des 2026, diekspor pemilik situs 22 Des 2026; kodenya di worker/src/pengumuman-manual.mjs), serta deskripsi,
// badge, dan event resminya di Roblox (API publik, 22 Des 2026).
//
// Balance-nya berubah hampir tiap hari, jadi hanya angka TERAKHIR yang dipakai, dan yang sudah ditarik lagi ditinggalkan (resep Serum V
// 10 Des, syarat pity 15 serum yang dinaikkan beberapa jam kemudian, perlindungan level 15 dan 20 sebelum menjadi 8).
// Homelander = "the patriot" di catatan 12 dan 14 Des serta di badge; Soldier Boy = "soldier man" di catatan 15 Des. Disimpulkan dari
// kemampuan yang sama (laser, terbang; perisai), tidak ditulis langsung.
// Sengaja TIDAK ditulis: harga Robux, nama staf, lowongan, urusan internal server. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const gbr = (nama, id, en) => ({ src: `/assets/catatan/supes/${nama}.webp`, lebar: 768, tinggi: 432, id, en });

export default {
  // Halaman /update/ dan /panduan/ (lib/halaman-game.mjs).
  halaman: {
    topik: t("Power, Serum V & Cybernetics", "Powers, Serum V & Cybernetics"),
    update: t(
      "Semua update SUPES: event Natal, Pro Server, cybernetics, Spider, Telekinesis, dan kode yang dirilis bersamanya.",
      "Every SUPES update: the Christmas event, Pro Servers, cybernetics, Spider, Telekinesis, and the codes released with them.",
    ),
    panduan: t(
      "Semua power di SUPES, cara mendapat Serum V dan V-1, cybernetics untuk non-supe, serta cara melindungi barangmu.",
      "Every power in SUPES, how to get Serum V and V-1, cybernetics for non-supes, and how to protect your loot.",
    ),
  },
  gambarMilik: "bird game okey",
  gambarAsal: t("dari halaman resminya di Roblox", "comes from its official Roblox page"),
  diperbarui: "2026-12-22T06:50:00Z",
  ringkas: t(
    "SUPES adalah game pertarungan open world di Roblox dari grup bird game okey. Kamu mulai sebagai penjahat biasa, membeli senjata dan mobil, merampok bank bersama crew, lalu melawan para supe atau menjadi salah satunya lewat Serum V. Mati berarti kehilangan sebagian besar barang yang tidak diasuransikan. Rilis 4 Desember 2026, gamenya sudah dikunjungi lebih dari 1,6 juta kali.",
    "SUPES is an open world fighting game on Roblox by the group bird game okey. You start as an ordinary criminal, buy guns and cars, rob banks with your crew, and then fight the supes or become one with Serum V. Dying costs you most of the loot you have not insured. Released on 4 December 2026, it has already passed 1.6 million visits.",
  ),
  mendatang: [
    {
      sampai: "2026-12-26T16:15:00Z",
      gambar: { ...gbr("dua-power", "Gambar resmi SUPES: supe berperisai mengangkat mobil merah dengan satu tangan", "Official SUPES artwork: a supe with a shield lifting a red car with one hand"), milik: "bird game okey" },
      id: ["Update berikutnya: 26 Desember pukul 23.15 WIB", "Dua power baru, misi baru, dan fitur untuk pemain endgame. Jadwalnya dari event resmi di Roblox. Developer juga menjanjikan trade gamepass."],
      en: ["Next update: 26 December, 16:15 UTC", "Two new powers, new missions and features for endgame players. The time comes from the official Roblox event. The developer has also promised gamepass trading."],
    },
    {
      sampai: "2027-02-01T00:00:00Z",
      id: ["Supe Pass berjalan sampai akhir Januari", "Jalur gratisnya memberi Serum V case, salah satunya di tier 5."],
      en: ["The Supe Pass runs until the end of January", "Its free track includes a Serum V case at tier 5."],
    },
  ],
  ejaan: [
    { kode: "1KINTHEHOOD", id: "angka 1, huruf K, lalu INTHEHOOD, tanpa spasi", en: "the number 1, the letter K, then INTHEHOOD, no spaces" },
    { kode: "THXFOR1KLIKES", id: "THXFOR, angka 1, lalu KLIKES", en: "THXFOR, the number 1, then KLIKES" },
  ],
  ditolak: t(
    "Developer pernah menulis bahwa kode 400LIKES berlaku seminggu, jadi lima kode sampai 15 Desember kami tandai mungkin habis. SPIDER beredar di situs lain, tapi tidak pernah ditulis di Discord resminya.",
    "The developer once wrote that the 400LIKES code lasts a week, so we mark the five codes up to 15 December as possibly expired. SPIDER is listed on another site but was never posted on the official Discord.",
  ),
  tabel: [
    {
      judul: t("Semua power dan kemampuannya", "Every power and what it does"),
      ket: t("Dari catatan update resmi, 9 sampai 20 Desember. Dua power lagi datang di update berikutnya.", "From the official update notes, 9 to 20 December. Two more powers arrive in the next update."),
      kolom: { id: ["Power", "Kemampuan", "Yang perlu diingat"], en: ["Power", "Abilities", "Good to know"] },
      data: {
        id: [
          ["Homelander", "Terbang, laser mata, X-ray, dan neck grab yang bisa melempar lawan", "Juga disebut the Patriot. Pukulan berat bisa menghentikan laser atau menjatuhkannya saat terbang"],
          ["Soldier Boy", "Radiation blast, perisai yang bisa dilempar dan memantul, serta lunge dan slam", "Juga disebut Soldier Man. Perisainya punya 580 HP dan pulih sendiri. Radiasinya mengambil 1 level power lawan"],
          ["Telekinesis", "Mengangkat bangunan dan tubuh, terbang di atas batu, dan Upheaval di mastery maksimal", "Infinity terbuka di power level 5 dan aktif sendiri"],
          ["Spider", "Web swing, web shot, slingshot, dan memanjat dinding", "Peluang 12% dari Serum V dan damage yang masuk berkurang 25%"],
          ["A-Train", "Sprint super cepat, bisa menyeberangi air", "Tembakan berat ke kaki menghentikan larinya, cooldown 3 detik"],
          ["Jumper", "Teleport", "Punya panic teleport untuk lepas dari ragdoll dan stun"],
          ["Translucent", "Menyerang dari belakang", "Serangan dari belakang +15%, dengan damage lebih ke anggota tubuh dan bleed"],
        ],
        en: [
          ["Homelander", "Flight, laser eyes, X-ray, and a neck grab that can throw people", "Also called the Patriot. Heavy hits can cancel his laser or knock him out of the air"],
          ["Soldier Boy", "Radiation blast, a shield that can be thrown and ricochets, plus a lunge and a slam", "Also called Soldier Man. His shield has 580 HP and repairs itself. His radiation takes 1 power level from others"],
          ["Telekinesis", "Lifts buildings and bodies, rides rocks, and Upheaval at max mastery", "Infinity unlocks at power level 5 and works passively"],
          ["Spider", "Web swing, web shots, slingshot and wall climbing", "12% odds from Serum V, and takes 25% less damage"],
          ["A-Train", "Super-fast sprint that can cross water", "Heavy shots to the legs stop his run, with a 3-second cooldown"],
          ["Jumper", "Teleporting", "Has a panic teleport to escape ragdolls and stuns"],
          ["Translucent", "Attacks from behind", "Attacks from behind deal +15%, with extra limb damage and bleed"],
        ],
      },
    },
  ],
  angka: [
    {
      judul: t("Serum V, V-1, dan Rokakaka", "Serum V, V-1 and Rokakaka"),
      ket: t("Dari catatan update resmi. Peluang yang tidak ditulis developer tidak kami tebak.", "From the official update notes. We do not guess odds the developer never published."),
      baris: [
        { nama: "Serum V", id: "Memberi power acak. Dosis berikutnya menaikkan level power-mu, sampai level 5.", en: "Gives a random power. Further doses raise your power level, up to level 5." },
        { nama: "V-1", id: "Langsung menaikkan power ke level maksimal dan jauh lebih langka. Peluang power-nya 40% Homelander, 40% Soldier Boy, dan 20% Telekinesis.", en: "Takes any power straight to max level and is far rarer. Its odds are 40% Homelander, 40% Soldier Boy and 20% Telekinesis." },
        { nama: "Temp V", id: "Power sementara. Didapat dari hadiah login hari ke-3 dan beberapa dealer.", en: "A temporary power. It comes from the day 3 login reward and some dealers." },
        { nama: "Pity", id: "Terlalu lama tanpa power terbaik? Serum berikutnya pasti Homelander, Soldier Boy, atau A-Train dengan peluang sama. Jumlah serumnya dinaikkan pada 19 Desember tanpa menyebut angkanya.", en: "Too long without a top power? The next serum is guaranteed to be Homelander, Soldier Boy or A-Train at equal odds. The number of serums needed was raised on 19 December without saying to what." },
        { nama: t("Rokakaka", "Rokakaka"), id: "Buah untuk mereset power supaya bisa diundi lagi. Ada di peti langka, oil rig, airdrop, dan kadang di dealer. Maksimal bawa 10.", en: "A fruit that resets your power so you can roll again. Found in rare chests, on the oil rig, in airdrops and sometimes at dealers. You can carry up to 10." },
        { nama: t("Batas bawa", "Carry limit"), id: "3 Serum V di inventory dan 3 lagi di vault. Gamepass menambah masing-masing 1.", en: "3 Serum V in your inventory and 3 more in your vault. A gamepass adds 1 to each." },
        { nama: "Overdose", id: "Dosis berlebih bisa membunuhmu. Kalau power sudah level maksimal, gamenya tidak mengizinkanmu memakai Serum V.", en: "Too much can kill you. Once your power is at max level, the game no longer lets you use Serum V." },
      ],
    },
    {
      judul: t("Cara mendapat Serum V", "Ways to get Serum V"),
      ket: t("Dari catatan update resmi, 6 sampai 14 Desember.", "From the official update notes, 6 to 14 December."),
      baris: [
        { nama: t("Pesawat Serum V", "Serum V plane"), id: "Tembak jatuh pesawatnya. Satu case berisi 3 dosis.", en: "Shoot the plane down. One case holds 3 doses." },
        { nama: "Fight a Supe", id: "Misi mulai level 15 untuk mengumpulkan bahan Serum V.", en: "A mission from level 15 that pays Serum V materials." },
        { nama: "Lab Raid", id: "Tidak lagi gagal kalau kamu mati. Sampelnya jatuh di tempat kamu mati.", en: "It no longer fails when you die. The samples drop where you fell." },
        { nama: "Crafting", id: "Bahannya dari misi, loot, dan pesawat.", en: "Materials come from missions, loot and planes." },
        { nama: t("Login harian", "Daily login"), id: "Hari ke-3 memberi Temp V, hari ke-7 memberi Serum V case.", en: "Day 3 gives Temp V and day 7 gives a Serum V case." },
        { nama: "Supe Pass", id: "Tier 5 jalur gratis berisi Serum V case.", en: "Tier 5 of the free track is a Serum V case." },
        { nama: "V incubator", id: "Dibuat di rare dealer untuk mencoba mengembalikan power yang hilang. Makin murni, makin besar peluangnya.", en: "Crafted at the rare dealer to try to win back a lost power. The purer it is, the better the chance." },
      ],
    },
    {
      judul: t("Power level dan kematian", "Power levels and dying"),
      ket: t("Aturan sejak 15 Desember, dengan perubahan 19 Desember.", "Rules since 15 December, with the changes of 19 December."),
      baris: [
        { nama: "Common", id: "Turun 1 level setelah 3 kali mati.", en: "Loses 1 level after 3 deaths." },
        { nama: "Epic", id: "Turun 1 level setelah 2 kali mati.", en: "Loses 1 level after 2 deaths." },
        { nama: t("Level 5 boosted", "Boosted level 5"), id: "Turun 1 level setiap kali mati.", en: "Loses 1 level on every death." },
        { nama: "NPC", id: "Mati karena NPC di server biasa tidak menurunkan level power.", en: "Dying to NPCs on standard servers does not cost power levels." },
        { nama: "Power mastery", id: "Tetap tersimpan walau power-mu hilang, dan memberi buff kecil tiap naik.", en: "Stays with you even if you lose the power, and gives small buffs as it grows." },
      ],
    },
    {
      judul: t("Cybernetics untuk non-supe", "Cybernetics for non-supes"),
      ket: t("Hadir 19 Desember. Hanya untuk pemain tanpa power.", "Added on 19 December. Only for players without a power."),
      baris: [
        { nama: t("Tempatnya", "Where"), id: "Lab di dalam sewers. Kamu bisa memasang penanda arah ke sana dari map.", en: "The lab inside the sewers. You can set a waypoint to it from the map." },
        { nama: t("Bahan", "Materials"), id: "Isi ulang dead power cell di power box. Bagiannya dari loot, toko, dan misi.", en: "Charge dead power cells at power boxes. Parts come from loot, shops and missions." },
        { nama: t("Pilihan", "Options"), id: "Arm cannon, supe jammer, shield generator, reinforced heart, heart pump, dan leg braces.", en: "Arm cannon, supe jammer, shield generator, reinforced heart, heart pump and leg braces." },
        { nama: t("Mod arm cannon", "Arm cannon mods"), id: "Immunity breaker dan seeker pod.", en: "Immunity breaker and seeker pod." },
        { nama: t("Kalau rusak", "When it breaks"), id: "Implan yang mencapai 0% tidak hancur saat kamu mati. Ia mati sampai diperbaiki di Sarah.", en: "An implant at 0% is not destroyed when you die. It stays offline until you repair it at Sarah's." },
      ],
    },
    {
      judul: t("Melindungi barangmu", "Protecting your loot"),
      ket: t("Mati membuat barang yang tidak diasuransikan hilang.", "Dying costs you the loot you have not insured."),
      baris: [
        { nama: t("Asuransi", "Insurance"), id: "Yang pertama gratis di bank.", en: "Your first one is free at the bank." },
        { nama: "Vault", id: "Membobol vault orang butuh minimal 40 detik.", en: "Breaking into someone's vault takes at least 40 seconds." },
        { nama: "Fortify", id: "Bayar gems untuk mengunci sampai setengah isi vault dan uangmu. Barangnya bisa kamu pilih sendiri.", en: "Pay gems to lock up to half of your vault items and cash. You choose which items." },
        { nama: "Carry weight", id: "Mulai dari 15 dan bisa naik ke 30 lewat mastery Strong Back.", en: "Starts at 15 and goes up to 30 with the Strong Back mastery." },
        { nama: "NPC", id: "Kalau kamu mati terutama karena NPC, barangmu tidak hilang.", en: "If NPCs did most of the damage, you keep your items." },
        { nama: "Restart server", id: "Tidak dihitung sebagai combat log.", en: "Does not count as a combat log." },
        { nama: t("Barang dari kode", "Items from codes"), id: "Bertanda \"code\", tidak bisa dijatuhkan atau di-trade.", en: "Marked \"code\", and cannot be dropped or traded." },
      ],
    },
    {
      judul: t("Level, PvP, dan server", "Levels, PvP and servers"),
      ket: t("Dari catatan 10 sampai 19 Desember.", "From the notes of 10 to 19 December."),
      baris: [
        { nama: t("Di bawah level 8", "Below level 8"), id: "Pemula dilindungi dari PvP. Tapi crate dan heist otomatis menyalakan PvP-mu.", en: "Rookies are protected from PvP. Crates and heists switch your PvP on automatically, though." },
        { nama: "Level 10", id: "Semua heist terbuka, dan peluru anti-supe bisa dibuat.", en: "All heists open up, and anti-supe rounds can be crafted." },
        { nama: "Level 15", id: "Misi Fight a Supe dan Pro Server terbuka.", en: "The Fight a Supe mission and Pro Servers open up." },
        { nama: "Pro Server", id: "PvP selalu menyala. Bayaran misi dan bounty lebih besar, dan world event 25% lebih sering.", en: "PvP is always on. Missions and bounties pay more, and there are 25% more world events." },
        { nama: "Bank heist", id: "Misi pengintaian cukup diselesaikan sekali, lalu bank heist terbuka seterusnya.", en: "Do the scouting mission once and the bank heist stays unlocked." },
        { nama: t("Main bareng teman", "Playing with friends"), id: "Bonus 15% cash dan XP bersama teman atau anggota crew.", en: "15% more cash and XP with friends or crewmates." },
        { nama: t("Isi server", "Server size"), id: "Paling banyak 30 pemain.", en: "Up to 30 players." },
      ],
    },
    {
      judul: t("Event dan boss di map", "Events and bosses on the map"),
      ket: t("Dari catatan update resmi, 14 sampai 19 Desember.", "From the official update notes, 14 to 19 December."),
      baris: [
        { nama: "Santa", id: "Terbang tiap setengah jam dan menjatuhkan kado. Dia bisa ditembak jatuh.", en: "Flies over every half hour and drops presents. You can shoot him down." },
        { nama: "Supe Slayer", id: "Boss yang menjatuhkan Supe Slayer sword. Armor dan mask-nya punya peluang 1%.", en: "A boss who drops the Supe Slayer sword. His armor and mask have a 1% drop chance." },
        { nama: "Supe Raid", id: "World event sejak 14 Desember.", en: "A world event since 14 December." },
        { nama: "Supe Jailbreak", id: "World event sejak 14 Desember.", en: "A world event since 14 December." },
        { nama: "Wanted 5", id: "Bintang tertinggi mendatangkan supe dan militer. Di bintang 4, polisi ikut masuk ke sewers.", en: "The highest wanted level brings supes and the military. At 4 stars, police follow you into the sewers." },
      ],
    },
  ],
  lain: [
    {
      soal: "kode",
      id: ["Di mana memasukkan kode SUPES?", "Tekan tombol kode di bar atas. Di console, menunya ada di Settings. Kalau ada hadiah yang tidak muat, gamenya memberi tahu dan sisanya tetap bisa ditukar."],
      en: ["Where do I enter SUPES codes?", "Press the codes button on the top bar. On console it is in Settings. If something does not fit, the game tells you and still lets you redeem the rest."],
    },
    {
      soal: "kode",
      id: ["Kapan kode berikutnya keluar?", "Saat gamenya mencapai 15.000 like, menurut deskripsi resminya di Roblox. Kode juga sering datang bersama update besar, seperti CHRISTMAS dan ROKA."],
      en: ["When is the next code?", "When the game reaches 15,000 likes, according to its official Roblox description. Codes also tend to arrive with big updates, like CHRISTMAS and ROKA."],
    },
    {
      id: ["Apa saja yang bisa di-trade?", "Hampir semuanya sejak 19 Desember: outfit, mask, snowmobile, barang event, serum, token, dan crate. Yang tetap tidak bisa adalah barang dari kode. Trade gamepass dijanjikan di update berikutnya."],
      en: ["What can be traded?", "Almost everything since 19 December: outfits, masks, snowmobiles, event gear, serums, tokens and crates. Items from codes stay untradable. Gamepass trading is promised for the next update."],
    },
    {
      id: ["Apa saja barang Natal di SUPES?", "Candy cane (tetap ada walau kamu mati), freeze gun, snowball launcher, present launcher, ice brass knuckles, ornament grenade, lump of coal, hot chocolate, dan snowmobile. Ada juga outfit, mask, skin senjata, corak mobil, dan dekorasi rumah. Kado bisa berisi bahan V dan V-1 catalyst yang langka."],
      en: ["What are the Christmas items in SUPES?", "Candy cane (kept on death), freeze gun, snowball launcher, present launcher, ice brass knuckles, ornament grenade, lump of coal, hot chocolate and a snowmobile. There are also outfits, masks, gun skins, car liveries and home decor. Presents can hold V materials and rare V-1 catalysts."],
    },
    {
      id: ["Bisakah menang tanpa power?", "Bisa, dan developer sengaja memperkuat jalur ini. Cybernetics hanya untuk non-supe, begitu juga neutraliser rounds. Peluru anti-supe bisa dipakai semua orang."],
      en: ["Can you win without a power?", "Yes, and the developer is building up that path on purpose. Cybernetics are for non-supes only, and so are neutraliser rounds. Anti-supe rounds work for everyone."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/UXXyxUuzwg",
    id: ["Dirangkum dari pengumuman di", "Discord resmi SUPES"],
    en: ["Summarised from the announcements on the", "official SUPES Discord"],
  },
  update: [
    { waktu: "2026-12-21T22:55:00Z", kode: ["7000LIKES"],
      id: ["Kode 7.000 like", "Target berikutnya 15.000 like."],
      en: ["Code for 7,000 likes", "The next goal is 15,000 likes."] },
    { waktu: "2026-12-20T18:08:00Z", kode: ["ROKA"],
      id: ["Homelander diperkuat", "Developer tidak ingin dia kalah dari Soldier Boy, yang diperkuat beberapa jam sebelumnya."],
      en: ["Homelander buffed", "The developer did not want him below Soldier Boy, who was buffed a few hours earlier."],
      rincian: {
        id: ["Pukulan: ringan 8,4 ke 10,5, berat 19,8 ke 24", "Neck grab: damage maksimal 45 ke 65", "Pertahanan: damage resistance 45% ke 50%", "Laser: 75% damage ke supe boosted, sebelumnya 50%", "Terbang: cooldown boost 1,5 ke 0,35 detik", "Rokakaka: batas bawa 5 ke 10"],
        en: ["Punches: light 8.4 to 10.5, heavy 19.8 to 24", "Neck grab: damage cap 45 to 65", "Defense: damage resistance 45% to 50%", "Laser: 75% damage against boosted supes, up from 50%", "Flight: boost cooldown 1.5 to 0.35 seconds", "Rokakaka: carry cap 5 to 10"],
      } },
    { waktu: "2026-12-19T21:11:00Z", kode: [],
      id: ["Cybernetics lebih mudah didapat", "Bahannya lebih murah, bagiannya lebih sering jatuh, dan implan yang rusak tidak lagi hancur saat kamu mati. Syarat pity Serum V dinaikkan."],
      en: ["Cybernetics easier to get", "They cost fewer materials, parts drop more often, and a broken implant is no longer destroyed when you die. The Serum V pity requirement went up."] },
    { waktu: "2026-12-19T17:39:00Z", besar: true, kode: ["CHRISTMAS"],
      id: ["Christmas Update", "Map musim dingin, Santa yang bisa ditembak jatuh, Pro Server, cybernetics, dan boss Supe Slayer."],
      en: ["Christmas Update", "A winter map, a Santa you can shoot down, Pro Servers, cybernetics and the Supe Slayer boss."],
      gambar: gbr("brankas", "Gambar resmi SUPES: tiga perampok bersenjata di ruang brankas, dengan supe bermata merah di belakang mereka", "Official SUPES artwork: three armed robbers in a bank vault with a red-eyed supe behind them"),
      rincian: {
        id: ["Santa: lewat tiap setengah jam dan menjatuhkan kado", "Barang Natal: candy cane, freeze gun, snowball launcher, present launcher, snowmobile, dan lainnya", "Pro Server: level 15 ke atas, PvP selalu menyala, bayaran lebih besar", "Main menu: server browser dan sampai 4 slot karakter", "Cybernetics: enam implan untuk non-supe di lab sewers", "Senjata: Supe Slayer sword, grenade launcher, dan FPV drone", "Trading: hampir semua barang sekarang bisa di-trade", "Wanted: bintang 5 mendatangkan supe dan militer", "V-1: 40% Homelander, 40% Soldier Boy, 20% Telekinesis", "Kemampuan baru: lempar perisai Soldier Boy, Upheaval Telekinesis, dan panic teleport Jumper"],
        en: ["Santa: flies over every half hour and drops presents", "Christmas items: candy cane, freeze gun, snowball launcher, present launcher, snowmobile and more", "Pro Servers: level 15 and up, PvP always on, higher payouts", "Main menu: a server browser and up to 4 character slots", "Cybernetics: six implants for non-supes at the sewers lab", "Weapons: Supe Slayer sword, grenade launcher and FPV drone", "Trading: almost everything can be traded now", "Wanted: 5 stars bring supes and the military", "V-1: 40% Homelander, 40% Soldier Boy, 20% Telekinesis", "New abilities: Soldier Boy's shield throw, Telekinesis Upheaval and Jumper's panic teleport"],
      } },
    { waktu: "2026-12-18T01:43:00Z", kode: ["2500LIKES"],
      id: ["Kode 2.500 like", "Target sesudahnya dipasang di 7.000 like."],
      en: ["Code for 2,500 likes", "The goal after it was set at 7,000 likes."] },
    { waktu: "2026-12-16T01:18:00Z", kode: [],
      id: ["Bank heist terbuka permanen", "Misi pengintaiannya sekarang cukup sekali. Uang bank dan stash yang kadang macet juga diperbaiki."],
      en: ["Bank heist unlocks for good", "The scouting mission is now needed only once. Bank cash and stashes that sometimes got stuck were fixed too."] },
    { waktu: "2026-12-15T21:59:00Z", besar: true, kode: ["1KINTHEHOOD", "THXFOR1KLIKES"],
      id: ["Sewers dan aturan mati yang baru", "Area bawah tanah baru, power yang tidak secepat dulu hilang, dan perlindungan PvP untuk pemula."],
      en: ["Sewers and new death rules", "A new underground area, powers that are harder to lose, and PvP protection for new players."],
      rincian: {
        id: ["Power: common turun level setelah 3 kali mati, epic setelah 2", "Telekinesis: bisa mengangkat bangunan, dan Infinity terbuka di level 5", "Neck grab: ada dash, tapi total damage-nya turun", "Pemula: bisa meminjam gear sekali setelah kehilangannya di PvP", "Kode: hadiah yang muat tetap bisa ditukar", "Bank heist: lebih mudah dimainkan sendirian"],
        en: ["Powers: commons drop a level after 3 deaths, epics after 2", "Telekinesis: can lift buildings, and Infinity unlocks at level 5", "Neck grab: got a dash, but lower total damage", "New players: can borrow gear once after losing it in PvP", "Codes: rewards that fit can still be redeemed", "Bank heist: easier to do solo"],
      } },
    { waktu: "2026-12-14T07:08:00Z", kode: [],
      id: ["Vanity slot", "Pakai item terkuat tanpa mengubah penampilanmu. Barang dari kode mulai ditandai dan tidak bisa di-trade."],
      en: ["Vanity slots", "Wear your strongest item without changing how you look. Items from codes are now marked and cannot be traded."] },
    { waktu: "2026-12-14T01:48:00Z", besar: true, kode: ["200LIKES", "400LIKES"],
      id: ["World Events, Spider, dan Telekinesis", "Dua power baru dari Serum V, ditambah event Supe Raid dan Supe Jailbreak."],
      en: ["World Events, Spider and Telekinesis", "Two new Serum V powers, plus the Supe Raid and Supe Jailbreak events."],
      gambar: gbr("spider", "Gambar resmi SUPES: supe bertopeng berayun dengan jaring di atas iringan mobil polisi", "Official SUPES artwork: a masked supe swinging on a web above a line of police cars"),
      rincian: {
        id: ["Power: Spider dan Telekinesis", "Event: Supe Raid dan Supe Jailbreak", "Power mastery: tetap tersimpan walau power hilang", "Seals Fits: toko outfit untuk kostum dan mask supe", "Crew sparring: latihan melawan crew tanpa kehilangan gear", "Tutorial: dari 7 misi menjadi 3", "Homelander: neck grab"],
        en: ["Powers: Spider and Telekinesis", "Events: Supe Raid and Supe Jailbreak", "Power mastery: stays even if you lose the power", "Seals Fits: an outfit shop for supe suits and masks", "Crew sparring: fight crewmates without losing gear", "Tutorial: cut from 7 missions to 3", "Homelander: neck grab"],
      } },
    { waktu: "2026-12-12T19:15:00Z", kode: [],
      id: ["Buku panduan di dalam game", "Tombol guide di bar atas menjelaskan Compound V, reset power, dan bank dengan gambar. Loading saat masuk juga jauh lebih singkat."],
      en: ["In-game guide", "A guide button on the top bar explains Compound V, power resets and banking with pictures. Joining the game is much faster too."] },
    { waktu: "2026-12-11T20:10:00Z", kode: ["WRELEASE"],
      id: ["Kode redeem hadir", "Kode pertamanya memberi gems dan uang. Peluru anti-supe terbuka otomatis di level 10, dan asuransi pertama gratis."],
      en: ["Redeemable codes arrive", "The first code gives gems and money. Anti-supe rounds unlock on their own at level 10, and the first insurance is free."] },
    { waktu: "2026-12-10T22:18:00Z", kode: [],
      id: ["Perbaikan besar untuk HP", "Crash dan loading yang gagal di HP dibereskan. Hadiah login harian diperbesar, dan main bersama teman memberi bonus 15% cash dan XP."],
      en: ["Big mobile fixes", "Mobile crashes and failed loading were fixed. Daily login rewards got bigger, and playing with friends gives 15% more cash and XP."] },
    { waktu: "2026-12-09T23:17:00Z", kode: [],
      id: ["Barang aman dari NPC", "Mati terutama karena NPC tidak lagi menghilangkan barangmu. Minimap menandai tembakan dan perampokan di dekatmu."],
      en: ["NPCs no longer cost you items", "Dying mostly to NPCs no longer makes you lose your items. The minimap now marks nearby gunshots and robberies."] },
    { waktu: "2026-12-09T14:49:00Z", besar: true, kode: [],
      id: ["Serum V dirombak", "Power tidak lagi hilang sekali mati. Sekarang ada 5 level yang naik lewat Serum V dan turun saat kamu mati."],
      en: ["Serum V rework", "Powers no longer vanish on death. They now have 5 levels that rise with Serum V and fall when you die."],
      gambar: gbr("laser", "Gambar resmi SUPES: pemain menembakkan laser ke arah mobil polisi di malam hari", "Official SUPES artwork: a player firing lasers at police cars at night"),
      rincian: {
        id: ["Power: 5 level, makin rendah makin lemah", "Rokakaka: buah untuk mereset power dan mengundi ulang", "V-1: langsung ke level maksimal, tapi jauh lebih langka", "Serum V: lebih sering muncul, dan case dari pesawat berisi 3 dosis", "Soldier Boy: radiasinya mengambil 1 level, bukan seluruh power"],
        en: ["Powers: 5 levels, weaker the lower you are", "Rokakaka: a fruit that resets your power for a new roll", "V-1: straight to max level, but far rarer", "Serum V: more common, and plane cases hold 3 doses", "Soldier Boy: his radiation takes 1 level instead of the whole power"],
      } },
    { waktu: "2026-12-07T11:38:00Z", kode: [],
      id: ["Perbaikan kontrol HP", "Tombol keluar mobil ditambahkan dan tombol power yang salah diperbaiki. Hari itu isi server juga dinaikkan menjadi 30 pemain."],
      en: ["Mobile control fixes", "A button to leave cars was added and wrong power buttons were fixed. Servers also grew to 30 players that day."] },
    { waktu: "2026-12-06T23:15:00Z", besar: true, kode: [],
      id: ["Jalur misi sampai level 40", "Lebih dari 20 misi baru yang menuntunmu setelah tutorial, plus V incubator untuk merebut lagi power yang hilang."],
      en: ["Mission path to level 40", "More than 20 new missions that guide you after the tutorial, plus V incubators to win back a lost power."],
      gambar: gbr("lari", "Gambar resmi SUPES: supe berlari dengan jejak listrik biru di tengah kota", "Official SUPES artwork: a supe running through the city with a blue electric trail"),
      rincian: {
        id: ["Misi: 20 lebih, boleh diikuti atau dilewati", "V incubator: dibuat di rare dealer", "HP: tombol sprint, tombol tembak kiri, dan auto fire", "Courier van: tembak 2 gembok di belakangnya", "Crew: ketua bisa mengganti nama seminggu sekali"],
        en: ["Missions: more than 20, optional to follow", "V incubator: crafted at the rare dealer", "Mobile: a sprint button, a left fire button and auto fire", "Courier vans: shoot the 2 locks off the back", "Crews: leaders can rename theirs once a week"],
      } },
    { waktu: "2026-12-06T15:38:00Z", kode: [],
      id: ["Vault bisa diperkuat", "Lindungi sampai setengah barang dan uangmu dengan gems. HP dan controller mendapat aim assist dan tombol yang bisa diatur."],
      en: ["Vault fortifying", "Protect up to half of your items and cash with gems. Mobile and controller got aim assist and adjustable buttons."] },
    { waktu: "2026-12-05T21:41:00Z", besar: true, kode: [],
      id: ["Toko senjata dan carry weight", "Tiap dealer punya meja gunsmith, dan semua barang sekarang punya berat."],
      en: ["Gun shops and carry weight", "Every dealer now has a gunsmith bench, and everything you carry has weight."],
      gambar: gbr("mobil", "Gambar resmi SUPES: mobil sport ungu bergambar matahari terbenam", "Official SUPES artwork: a purple sports car with a sunset livery"),
      rincian: {
        id: ["Carry weight: 15, bisa naik ke 30", "Senjata: caliber menggantikan upgrade damage dan fire rate", "Armor: bisa dibawa, rusak, dan diperbaiki", "Heist: pemain di bawah level tetap boleh ikut dan menyimpan hasilnya", "NPC: darahnya dipotong setengah", "Kendaraan: hitbox lebih akurat dan ada kapal polisi"],
        en: ["Carry weight: 15, can grow to 30", "Guns: calibers replaced the damage and fire rate upgrades", "Armor: can be carried, broken and repaired", "Heists: players below the level can still join and keep what they grab", "NPCs: health cut in half", "Vehicles: more accurate hitboxes, plus police boats"],
      } },
    { waktu: "2026-12-04T18:28:00Z", kode: [],
      id: ["SUPES dirilis", "Patch hari pertama mengurangi uang yang hilang saat mati, menambah copet, dan memberi Beretta di permainan pertamamu."],
      en: ["SUPES is out", "The first-day patch cut the cash you lose on death, added pickpocketing and gave every new player a Beretta."],
      gambar: gbr("rilis", "Gambar resmi SUPES: pria bertopeng memegang senapan biru, dengan supe bermata laser terbang di belakangnya", "Official SUPES artwork: a masked man with a blue rifle and a laser-eyed supe flying behind him") },
  ],
};
