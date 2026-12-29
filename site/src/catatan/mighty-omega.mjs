// Catatan KodeGG untuk Mighty Omega (Roblox, grup Kengun Omega 4800422). Bahan: #updates, #announcements, #sub-announcements, #codes, dan #guides
// Discord resminya (2020 sampai 29 Des 2026, diekspor pemilik situs 29 Des 2026), Trello yang ditautkan staf di Discord itu pada 27 Des 2026
// (file JSON-nya diberikan pemilik situs; trello.com tidak dibaca otomatis), deskripsi game di Roblox, dan obrolan pemain 27-29 Des 2026.
//
// Game berhenti diupdate sesudah 25 Okt 2025 dan kembali 20 Des 2026, jadi angka di Trello kebanyakan dari 2025 dan ditulis begitu.
// Sengaja TIDAK ditulis: harga Robux, bug yang membuat pemain diban, nama pemain dan staf, transaksi antar pemain, dan rincian bukti untuk
// pemindahan stat. Tak ada yang diuji di dalam game.
const t = (id, en) => ({ id, en });
const A = "/assets/catatan/mighty-omega";
export const UKURAN = {
  bar: [700, 133], slider: [480, 582], stat: [450, 546], kasur: [455, 440], traveler: [412, 290], gaya: [414, 436],
  infobook: [538, 260], aptitude: [700, 248], trial: [700, 378], mode: [700, 431],
};
const g = (nama, id, en) => ({ src: `${A}/${nama}.webp`, lebar: UKURAN[nama][0], tinggi: UKURAN[nama][1], id, en });
const besar = (nama, id, en) => ({ src: `${A}/${nama}.webp`, lebar: 768, tinggi: 432, id, en });
const TRELLO = t(
  "Angkanya dari Trello yang ditautkan staf di Discord resmi dan dari catatan patch 2025. Game baru kembali 20 Desember 2026, jadi bisa berubah saat update besarnya keluar.",
  "The numbers come from the Trello board staff link on the official Discord and from the 2025 patch notes. The game only came back on 20 December 2026, so they may change with the big update.",
);

export default {
  halaman: {
    topik: t("Latihan, Clan & Gaya Bertarung", "Training, Clans & Fighting Styles"),
    update: t(
      "Update Mighty Omega terbaru: game kembali Desember 2026, map lebih ringan, console, dan riwayat patch sejak Maret 2025.",
      "The latest Mighty Omega updates: the December 2026 return, a lighter map, console access and patches since March 2025.",
    ),
    panduan: t(
      "Panduan Mighty Omega: langkah pertama, latihan stat, lean atau muscle, peluang clan, syarat gaya bertarung, MC, dan mode.",
      "Mighty Omega guide: first steps, stat training, lean or muscle, clan odds, fighting style requirements, MC and modes.",
    ),
  },
  gambarMilik: "Kengun Omega",
  gambarAsal: t("dari halaman resminya di Roblox", "comes from its official Roblox page"),
  diperbarui: "2026-12-29T05:30:00Z",
  ringkas: t(
    "Mighty Omega adalah game bertarung dan latihan fisik di Roblox buatan Kengun Omega, dan aksesnya berbayar. Kamu melatih stat di gym, memilih clan dan gaya bertarung, lalu melawan pemain lain. Game ini kembali pada 20 Desember 2026 sesudah sekitar setahun tanpa update, tanpa reset stat massal. Update pertamanya dijanjikan membawa map baru, tapi tanggalnya belum diumumkan.",
    "Mighty Omega is a Roblox fighting and training game by Kengun Omega with paid access. You train your stats at the gym, pick a clan and a fighting style, then fight other players. It came back on 20 December 2026 after about a year without updates, with no global stat wipe. The first update is meant to bring a new map, but it has no date yet.",
  ),
  mendatang: [
    {
      sampai: "2027-01-03T23:59:59Z",
      id: ["Kode Natal dan tawaran Natal sampai 3 Januari", "Kode theghostofchristmaspast berlaku sampai tanggal itu. Developer juga membuka tiket Discord untuk pemain yang diban karena pelanggaran ringan, dan keputusannya ada di moderator."],
      en: ["The Christmas code and offers end on 3 January", "The code theghostofchristmaspast works until then. The developer also takes Discord tickets from players banned for minor offences, and moderators decide each case."],
    },
  ],
  ejaan: [
    { kode: "100tp", id: "kode permanen untuk pemain di atas 100 Total Power", en: "a permanent code for players above 100 Total Power" },
  ],
  ditolak: t(
    "Cek Total Power kamu dulu. Kode biasa butuh minimal 30 TP, sedangkan 100tp, 250tp, dan 500tp hanya untuk pemain di atas angka itu. Kotak kodenya menampilkan syarat TP yang tepat.",
    "Check your Total Power first. Normal codes need at least 30 TP, while 100tp, 250tp and 500tp only work above those numbers. The code box shows the exact TP requirement.",
  ),
  angka: [
    {
      judul: t("Langkah pertama untuk pemain baru", "First steps for new players"),
      ket: t(
        "Urutan ini kami susun dari Trello, catatan patch, dan saran pemain di Discord resmi. Hampir semuanya bisa dikerjakan sejak 0 TP.",
        "We put this order together from the Trello board, the patch notes and advice from players on the official Discord. You can do almost all of it from 0 TP.",
      ),
      baris: [
        {
          nama: t("Kenali bar di layar", "Learn the bars on screen"),
          id: "Yang paling sering menjatuhkan pemain baru adalah stamina, karena stamina minus beberapa detik membuatmu pingsan walau HP masih penuh.",
          en: "Stamina is what catches new players out: a few seconds below zero and you pass out, even with full HP.",
          butir: {
            id: ["Hijau: HP. Merah di belakangnya adalah HP yang masih bisa pulih saat bertarung.", "Biru: stamina. Turun saat menyerang, menahan, dash, dan lari.", "Kuning: rasa lapar. Garis merah di dalamnya adalah kalori.", "Ungu: Power, terisi saat bertarung dan dipakai untuk mode serta skill tertentu."],
            en: ["Green: HP. The red behind it is health you can still recover in combat.", "Blue: stamina. Attacking, blocking, dashing and running all drain it.", "Yellow: hunger. The red line inside it is calories.", "Purple: Power. It fills while you fight and pays for modes and some skills."],
          },
          foto: [g("bar", "Dari atas: HP, stamina, rasa lapar, dan Power, dengan Body Fatigue dan uang di sebelahnya", "From the top: HP, stamina, hunger and Power, with Body Fatigue and cash next to them")],
        },
        {
          nama: t("Tugas stat dari Joji dan Masuyo", "Stat tasks from Joji and Masuyo"),
          id: "Dua NPC ini berdiri di dekat tempat spawn dan tugasnya tanpa syarat TP. Hadiahnya kenaikan stat langsung, plus Style EXP untuk gaya yang kamu pilih. Jangan keluar game saat memilih. Makin tinggi stat kamu, makin kecil hadiahnya dan makin lama jedanya.",
          en: "These two NPCs stand near the spawn, and their tasks have no TP requirement. They pay direct stat gains, plus Style EXP for a style you choose. Do not leave the game while choosing. The higher your stat, the smaller the reward and the longer the wait.",
        },
        {
          nama: "Daily Quests",
          id: "Tekan L untuk membuka daftar tugas. Tiap 24 jam ada 5 tugas acak, seperti push up, treadmill, atau kerja paruh waktu. Masing-masing memberi 20 QC dan $4.000.",
          en: "Press L to open the task list. Every 24 hours you get 5 random quests, such as push-ups, treadmill sessions or part-time jobs. Each one pays 20 QC and $4,000.",
        },
        {
          nama: t("Uang pertama dari kerja", "First cash from jobs"),
          id: "Ada 2 papan kerja: di depan Ramen Shop dan di depan Extra Mart kota. Restock paling cepat karena kamu hanya pergi ke satu titik lalu kembali. Sweeping dan Delivery lebih lama.",
          en: "There are 2 job boards: outside the Ramen Shop and outside the city Extra Mart. Restock is the fastest, since you only go to one point and come back. Sweeping and Delivery take longer.",
        },
        {
          nama: t("Beginner League di subway", "Beginner League in the subway"),
          id: "Bicara dengan Kazuo Yamashita di Subway Station, lalu pilih Beginner League. Kamu melawan NPC untuk boost latihan, uang, dan peluang 33% mendapat Skill EXP. Jedanya 1 jam per pertarungan.",
          en: "Talk to Kazuo Yamashita in the Subway Station and pick the Beginner League. You fight an NPC for a training boost, cash and a 33% chance at Skill EXP. There is a 1-hour wait between fights.",
        },
        {
          nama: t("Kode setelah 30 TP", "Codes after 30 TP"),
          id: "Kode butuh minimal 30 Total Power, jadi latihan dulu. Pakai Clan Reroll yang kamu punya sebelum menukar kode: beberapa pemain melaporkan hadiah reroll tidak masuk saat jumlahnya sudah maksimal.",
          en: "Codes need at least 30 Total Power, so train first. Use the Clan Rerolls you have before redeeming: some players report that reroll rewards do not arrive when you are already at the maximum.",
        },
        {
          nama: "Skill Points",
          id: "Kamu mulai dengan 500 Skill Points dan 6 slot skill. Tiap 100 Skill EXP pada satu skill membuka 1 upgrade, maksimal 5 per skill dan 3 di slider yang sama. Setelan slider bisa diubah gratis 3 kali per skill, sesudah itu butuh Global Skill Token.",
          en: "You start with 500 Skill Points and 6 skill slots. Every 100 Skill EXP on a skill unlocks 1 upgrade, up to 5 per skill and 3 in the same slider. You can change the sliders 3 times per skill for free, then you need Global Skill Tokens.",
          foto: [g("slider", "Editor skill: tiap slider bisa diberi upgrade, di sini Range dan Cooldown", "The skill editor: each slider can take upgrades, here Range and Cooldown")],
        },
      ],
    },
    {
      judul: t("Kontrol dan dasar bertarung", "Controls and combat basics"),
      ket: t(
        "Tombol PC dari deskripsi resmi di Roblox dan Trello. Untuk console, developer belum menulis daftar tombolnya.",
        "PC keys from the official Roblox description and the Trello board. The developer has not listed any console buttons yet.",
      ),
      baris: [
        { nama: t("Lari dan dash", "Run and dash"), id: "Ketuk W dua kali untuk lari, R untuk berganti antara jogging dan sprint, Q untuk dash.", en: "Double-tap W to run, R to switch between jogging and sprinting, Q to dash." },
        { nama: "M1, M2", id: "Klik kiri untuk serangan ringan, klik kanan untuk serangan berat yang menembus block (guardbreak).", en: "Left click for a light attack, right click for a heavy attack that breaks a block (guardbreak)." },
        { nama: "Block", id: "Tahan F.", en: "Hold F." },
        { nama: "Perfect Block", id: "Tahan F lalu klik kiri. Ini menghentikan lawan yang memakai guardbreak. Cooldown 12 detik, atau 4 detik kalau berhasil.", en: "Hold F and left click. It stops an opponent who is using a guardbreak. The cooldown is 12 seconds, or 4 seconds if it lands." },
        { nama: "Counter", id: "Tahan F lalu klik kanan. Membalas serangan apa pun yang mengenai block kamu. Cooldown 16 detik.", en: "Hold F and right click. It answers any attack that hits your block. The cooldown is 16 seconds." },
        { nama: t("R saat memegang gaya bertarung", "R with your style equipped"), id: "Mengisi Rhythm. Banyak trait dan mode bergantung pada Rhythm.", en: "Charges your Rhythm. Many traits and modes depend on Rhythm." },
        { nama: "T, H", id: "T menyalakan mode saat Power cukup. H menyalakan aptitude Hellfire dan butuh 30 Power.", en: "T turns on your mode when you have enough Power. H turns on the Hellfire aptitude and needs 30 Power." },
        { nama: "V, C", id: "V untuk menindih atau grip lawan yang jatuh, C untuk merampok lawan yang KO.", en: "V mounts or grips a downed opponent, and C robs one who is knocked out." },
        { nama: "Space", id: "Saat jatuh, tekan Space untuk berguling bangun. Sejak patch 18 Oktober 2025, bangun makin murah kalau kamu dijatuhkan berkali-kali dalam 40 detik.", en: "When you are down, press Space to roll and get up. Since the 18 October 2025 patch, getting up gets cheaper when you are downed several times within 40 seconds." },
        { nama: t("Perintah chat", "Chat commands"), id: "/e unstuck saat tersangkut, /e hideui dan /e showui untuk menyembunyikan atau menampilkan UI.", en: "/e unstuck when you are stuck, /e hideui and /e showui to hide or show the UI." },
      ],
    },
    {
      judul: t("Cara melatih tiap stat", "How to train each stat"),
      ket: TRELLO,
      baris: [
        {
          nama: "Durability", id: "HP kamu: 1 Durability sama dengan 1 HP, maksimal 2.850. Pakai Solo Durability Training dan berhenti sebelum kamu pingsan. Kalau KO saat latihan, stat tidak naik dan fatigue naik 10 kali lipat.",
          en: "Your HP: 1 Durability equals 1 HP, up to 2,850. Use Solo Durability Training and stop before you knock yourself out. If you are KOed while training, you gain no stats and 10 times the fatigue.",
          foto: [g("stat", "Papan stat seorang pemain di sekitar 200 Total Power, sebagai bayangan target", "One player's stat board at about 200 Total Power, to give you an idea of the target")],
        },
        { nama: "Stamina", id: "Treadmill paling cepat, lalu roadwork. Jogging memberi stamina lebih banyak daripada sprint. Kenaikannya mulai melambat di 1.100, dan batasnya 4.300.", en: "The treadmill is fastest, then roadwork. Jogging gives more stamina than sprinting. Gains slow down at 1,100, and the cap is 4,300." },
        { nama: "Running Speed", id: "Treadmill, sprint, atau squat cepat. Efeknya berkurang 70% sesudah 800. Batasnya 2.666,66, kecuali Sasagawa (3.000) dan Mikazuchi (3.333,33).", en: "Treadmill, sprinting or fast squats. It loses 70% of its effect past 800. The cap is 2,666.66, except for Sasagawa (3,000) and Mikazuchi (3,333.33)." },
        { nama: "Striking Power", id: "Pukul punching bag saat karaktermu berkeringat, atau push up cepat. Menambah damage dan hitstun, tapi juga membuat serangan lebih boros stamina.", en: "Hit a punching bag while your character is sweating, or do fast push-ups. It adds damage and hitstun, but your attacks cost more stamina." },
        { nama: "Striking Speed", id: "Beli Strike Speed Training, lalu pukul punching bag tepat waktu. Efeknya mulai melambat di sekitar 1.550.", en: "Buy Strike Speed Training, then hit a punching bag with the right timing. Its effect slows down at around 1,550." },
        { nama: "Upper Body Muscle", id: "Bench press, lebih baik daripada push up pelan.", en: "Bench press, which beats slow push-ups." },
        { nama: "Lower Body Muscle", id: "Squat rack, lebih baik daripada squat pelan. Juga membantu jarak dash.", en: "Squat rack, which beats slow squats. It also helps your dash distance." },
        { nama: "Fat", id: "Makan saat kalori di atas 70%. Menambah HP dan damage Sumo serta Wrestling, tapi menurunkan kecepatan. Batasnya 650, atau 750 untuk clan Jigoro.", en: "Eat while your calories are above 70%. It adds HP and damage for Sumo and Wrestling, but slows you down. The cap is 650, or 750 for the Jigoro clan." },
        { nama: t("Hasil lebih besar di akhir pekan", "Bigger gains at the weekend"), id: "Jumat sampai Minggu: bayaran kerja 1,5x, Durability 1,5x, dan hadiah Contract 2x.", en: "Friday to Sunday: 1.5x job pay, 1.5x Durability gains and 2x Contract rewards." },
      ],
    },
    {
      judul: t("Boost latihan dari spar, per hari", "Spar training boosts by day"),
      ket: t(
        "Lawan pemain lain di ring spar dojo dengan minimal $170 di tangan. Pemenang dapat boost 60 menit dan yang kalah 30 menit, sesuai harinya. Boost bisa ditumpuk sampai 4 jam.",
        "Fight another player in a dojo sparring ring with at least $170 on you. The winner gets a 60-minute boost and the loser 30 minutes, depending on the day. Boosts stack up to 4 hours.",
      ),
      baris: [
        { nama: "Running Speed", id: "Senin.", en: "Monday." },
        { nama: "Muscle", id: "Selasa dan Jumat.", en: "Tuesday and Friday." },
        { nama: "Stamina", id: "Rabu dan Minggu.", en: "Wednesday and Sunday." },
        { nama: "Durability", id: "Kamis.", en: "Thursday." },
        { nama: "Striking Power, Striking Speed", id: "Sabtu.", en: "Saturday." },
      ],
    },
    {
      judul: t("Body Fatigue, makanan, dan suplemen", "Body Fatigue, food and supplements"),
      ket: t(
        "Body Fatigue naik tiap kali stat kamu naik. Mengaturnya dengan benar lebih penting daripada latihan tanpa henti.",
        "Body Fatigue goes up whenever your stats do. Managing it well matters more than training non-stop.",
      ),
      baris: [
        {
          nama: t("Tidur di 65%", "Sleep at 65%"), id: "Lewat 65%, hasil latihan turun tajam dan stamina lebih boros. Dengan aptitude Fortitude batasnya 85%. Tidur di kasur juga menyembuhkan injury. Patch 25 Oktober 2025 membuat fatigue pulih 50% lebih cepat.",
          en: "Past 65%, your gains drop sharply and stamina drains faster. With the Fortitude aptitude the limit is 85%. Sleeping in a bed also heals injuries. The 25 October 2025 patch made fatigue recover 50% faster.",
          foto: [g("kasur", "Kasur di rumah sakit, $45 sekali pakai saat gambar ini dibagikan (September 2025)", "A hospital bed, $45 per use when this picture was shared (September 2025)")],
        },
        { nama: t("Jangan biarkan lapar", "Do not go hungry"), id: "Di bawah 30%, HP dan stamina pulih lebih lambat. Kalau hampir kosong, Muscle dan Fat kamu ikut hilang.", en: "Below 30%, HP and stamina recover more slowly. Close to empty, you also lose Muscle and Fat." },
        { nama: "Light Vest", id: "Butuh 70 Upper Body Muscle. Menambah hasil latihan Muscle, Running Speed, Stamina, dan Solo Durability, tapi fatigue juga naik lebih cepat.", en: "Needs 70 Upper Body Muscle. It adds gains for Muscle, Running Speed, Stamina and Solo Durability, but fatigue rises faster too." },
        { nama: "Limb Weights", id: "Butuh 70 Lower Body Muscle. Menambah hasil Striking Speed, Running Speed, dan Stamina. Lepas sebelum bertarung karena damage dan kecepatanmu turun.", en: "Needs 70 Lower Body Muscle. It adds gains for Striking Speed, Running Speed and Stamina. Take them off before a fight, since they lower your damage and speed." },
        { nama: "BCAA", id: "Fatigue naik lebih lambat selama 2 menit per botol, bisa ditumpuk sampai 10 menit.", en: "Fatigue rises more slowly for 2 minutes per bottle, stackable up to 10 minutes." },
        { nama: "Protein Shake", id: "Hasil Muscle naik 20-30% selama 3 menit.", en: "Muscle gains go up 20-30% for 3 minutes." },
        { nama: "Fat Burner, Scalar", id: "Fat Burner menjaga Muscle saat kamu membakar Fat. Scalar membalik latihan sehingga Striking Power dan Striking Speed turun, jadi jangan minum kalau tidak sengaja ingin menurunkannya.", en: "Fat Burner protects your Muscle while you burn Fat. Scalar reverses training so you lose Striking Power and Striking Speed, so do not drink it unless that is what you want." },
      ],
    },
    {
      judul: t("Auto Macro resmi di dalam game", "The official in-game Auto Macro"),
      ket: t(
        "Fitur latihan otomatis buatan developer, ada di dalam game sejak 22 Maret 2025.",
        "The developer's own automatic training feature, in the game since 22 March 2025.",
      ),
      baris: [
        { nama: t("Cara mendapatkan", "How to get it"), id: "Beli dari Masuyo di dekat tempat spawn seharga 25.000 MC.", en: "Buy it from Masuyo near the spawn for 25,000 MC." },
        { nama: t("Yang bisa dilatih", "What it trains"), id: "Mesin gym, treadmill, Striking Power, Striking Speed, dan Solo Durability.", en: "Gym machines, treadmills, Striking Power, Striking Speed and Solo Durability." },
        {
          nama: t("Sebelum menyalakan", "Before you turn it on"),
          id: "Persiapan ini mencegahnya berhenti di tengah jalan.", en: "A little preparation stops it from getting stuck halfway.",
          langkah: {
            id: ["Berdiri di dekat alat yang ingin dipakai, supaya tidak berebut alat dengan pemain lain.", "Siapkan makanan di inventory, karena karaktermu makan sendiri saat lapar.", "Bawa uang untuk membeli makanan dan tidur.", "Pastikan kamu tidak sedang bertarung. Auto Macro tidak bisa menyala saat combat dan berhenti kalau kamu KO."],
            en: ["Stand next to the equipment you want, so you do not end up sharing it with someone else.", "Keep food in your inventory, since your character eats by itself when hungry.", "Carry cash for food and sleep.", "Make sure you are not in combat. Auto Macro cannot start in combat and stops if you are KOed."],
          },
        },
        { nama: t("Tidur otomatis", "Automatic sleep"), id: "Ada sejak 21 September 2025, bersama memakai vest dan limb weights otomatis.", en: "In the game since 21 September 2025, along with putting on the vest and limb weights." },
        { nama: t("Update Desember 2026", "December 2026 update"), id: "Pada 23 Desember developer membuat Auto Macro lebih praktis. Menurutnya, Auto Macro seharusnya juga lebih efisien dan jalan di markas organisasi.", en: "On 23 December the developer made the Auto Macro more convenient. They say it should also be more efficient and work in organization bases." },
        { nama: t("Kalau terputus karena diam", "If you get disconnected"), id: "Roblox mengeluarkan pemain yang diam sekitar 20 menit. Setelan auto-rejoin ditambahkan 13 September 2025, tapi masih percobaan, jadi cek sesekali.", en: "Roblox disconnects players who are idle for about 20 minutes. An auto-rejoin setting was added on 13 September 2025, but it is experimental, so check in now and then." },
        { nama: t("Risikonya", "The risk"), id: "Pemain lain tetap bisa menyerang dan merampokmu, jadi simpan uangmu di bank dulu.", en: "Other players can still attack and rob you, so put your cash in the bank first." },
      ],
    },
    {
      judul: t("Lean atau muscle?", "Lean or muscle?"),
      ket: t(
        "Pilihan terbesar di game ini. Lean berarti Total Muscle tidak lewat lean cap, muscle berarti jauh di atasnya. Bagian saran di bawah adalah pendapat pemain.",
        "The biggest choice in the game. Lean means keeping Total Muscle under your lean cap, muscle means going far above it. The advice rows below are player opinion.",
      ),
      baris: [
        { nama: "Lean", id: "Cepat, serangan cepat, dan lebih hemat stamina. Cocok kalau kamu suka mengatur jarak. Kelemahannya, sekali tertangkap kamu kehilangan HP lebih banyak.", en: "Fast on your feet, fast attacks and easier on stamina. Good if you like to control the distance. The downside: you lose more HP when you get caught." },
        { nama: "Muscle", id: "Damage dan HP terus naik. Mulai 410 Total Muscle seranganmu menahan lawan lebih lama (clan dengan lean cap tinggi butuh lebih banyak, sampai 524,8 untuk Reinhold). Mulai 450 kamu lebih cepat lepas dari combo (poise). Bayarannya serangan lebih pelan dan stamina boros.", en: "Damage and HP keep growing. From 410 Total Muscle your hits stun for longer (clans with a high lean cap need more, up to 524.8 for Reinhold). From 450 you escape combos faster (poise). You pay with slower attacks and heavy stamina use." },
        { nama: "Hybrid", id: "Boxing, Muay Thai, dan Garra del Jaguar membuat Muscle ikut menambah kecepatan serangan, tapi HP, stun, atau poise dari Muscle berkurang.", en: "Boxing, Muay Thai and Garra del Jaguar let Muscle add attack speed too, but you get less HP, stun or poise from that Muscle." },
        {
          nama: t("Lean cap tiap clan", "Lean cap by clan"),
          id: "Total Muscle (Upper ditambah Lower) yang bisa kamu bawa sebelum gerakan mulai melambat.",
          en: "The Total Muscle (Upper plus Lower) you can carry before you start to slow down.",
          butir: {
            id: ["Reinhold: 307,2", "Yolotall: 300", "Ohn: 295,2", "Hatsumi: 265,68", "Clan lain: standarnya 240. Wu juga lebih tinggi, tapi angkanya tidak diumumkan"],
            en: ["Reinhold: 307.2", "Yolotall: 300", "Ohn: 295.2", "Hatsumi: 265.68", "Other clans: 240 is the standard. Wu is higher too, but its number was never published"],
          },
        },
        { nama: t("Saran pemain untuk pemula", "Player advice for beginners"), id: "Pilih satu dan bertahan di situ. Satu pemain yang sering berganti bercerita statnya selalu tertinggal. Untuk muscle, beberapa pemain menyarankan sekitar 800 Total Muscle dulu, baru stamina, karena Muscle ikut menaikkan titik saat latihan stamina mulai melambat.", en: "Pick one and stick with it. One player who kept switching says their stats always lagged behind. For muscle, some players suggest about 800 Total Muscle first and stamina after that, because Muscle also raises the point where stamina gains slow down." },
        { nama: t("Kalau terlanjur kebanyakan Muscle", "If you gained too much Muscle"), id: "Muscle Loss Task dari Joji menurunkan Total Muscle tepat ke lean cap clan kamu. Fat Loss Task dari Masuyo mengembalikan Fat ke 0.", en: "Joji's Muscle Loss Task brings your Total Muscle down to exactly your clan's lean cap. Masuyo's Fat Loss Task sets Fat back to 0." },
        { nama: t("Mencegah Muscle dari hadiah", "Stop Muscle rewards"), id: "Matikan Muscle Rewards di Settings. Hadiah Encounter dan gamemode tidak akan menambah Muscle lagi.", en: "Turn off Muscle Rewards in Settings. Encounter and gamemode rewards will no longer add Muscle." },
        { nama: t("Tinggi badan", "Height"), id: "Karakter tinggi punya jangkauan lebih jauh, karakter pendek lebih cepat menyerang dan berlari.", en: "Tall characters reach further, short ones attack and run faster." },
      ],
    },
    {
      judul: t("Semua clan dan peluangnya", "Every clan and its odds"),
      ket: t(
        "Peluang dan bonus dari Trello. Sesudah 250 roll kamu dijamin mendapat salah satu clan langka (pity). Sekitar 66,43% roll tidak memberi clan khusus.",
        "Odds and bonuses from the Trello board. After 250 rolls the pity system gives you one of the rare clans. About 66.43% of rolls give no special clan.",
      ),
      baris: [
        { nama: "Wu", id: "0,0355%. Mode Guihun, versi Removal yang bisa lewat 100%, plus skill Sky Crash dan Eightfold Demolition. Tidak termasuk pity.", en: "0.0355%. Guihun, a version of Removal that can pass 100%, plus the skills Sky Crash and Eightfold Demolition. Not part of the pity pool." },
        { nama: "Ohn", id: "0,35%. Flow State 22% lebih kuat, skill Raging Blow dan Hatsudou, serta stat latihan terbaik secara keseluruhan.", en: "0.35%. Flow State is 22% stronger, you can use Raging Blow and Hatsudou, and it has the best training bonuses overall." },
        { nama: "Kure", id: "0,71%. Mode Removal sampai 70%, skill Kure seperti Lion Bite dan Eye Slice, dan Supreme Fang.", en: "0.71%. The Removal mode up to 70%, Kure skills such as Lion Bite and Eye Slice, and Supreme Fang." },
        { nama: "Kiryu", id: "0,71%. Mode Fallen Demon lebih kuat dan damage skill Kiryu naik 12%.", en: "0.71%. A stronger Fallen Demon mode and 12% more damage on Kiryu skills." },
        { nama: "Mikazuchi", id: "1,06%. Batas Running Speed tertinggi (3.333,33) dan skill petir seperti Lightning Flash.", en: "1.06%. The highest Running Speed cap (3,333.33) and lightning skills such as Lightning Flash." },
        { nama: "Hatsumi", id: "1,06%. Gaya Aikido dan skill lemparannya, plus lean cap sedikit lebih tinggi.", en: "1.06%. The Aikido style and its throws, plus a slightly higher lean cap." },
        { nama: "Gaoh", id: "1,06%. 4 skill khusus, termasuk Twin Dragon, yang bisa dipakai di udara.", en: "1.06%. 4 clan skills, including Twin Dragon, that also work in the air." },
        { nama: "Reinhold", id: "1,41%. Lean cap tertinggi, hasil Muscle terbaik, dan mode Muscle Control. Pilihan utama untuk muscle.", en: "1.41%. The highest lean cap, the best Muscle gains and the Muscle Control mode. The top pick for a muscle build." },
        { nama: "Jigoro", id: "1,41%. Batas Fat 750 dan gerakan tidak terlalu melambat karena berat badan. Cocok untuk Sumo.", en: "1.41%. A Fat cap of 750 and less slowdown from your weight. A good fit for Sumo.", foto: [g("infobook", "Infobook di Misc UI menjelaskan clan, gaya, dan skill tanpa keluar dari game", "The Infobook in the Misc UI explains clans, styles and skills without leaving the game")] },
        { nama: "Yolotall", id: "2,83%. Badan lebih tinggi 0,15 selama di clan ini dan lean cap 300.", en: "2.83%. You are 0.15 taller while in this clan, and the lean cap is 300." },
        { nama: "Sasagawa", id: "4,59%. Batas Running Speed 3.000 dan aptitude Windfury lebih sering aktif.", en: "4.59%. A Running Speed cap of 3,000, and the Windfury aptitude triggers more often." },
        { nama: "Prime", id: "4,59%. Advanced Brawl lebih sakit, trait Sadist dan Masochist lebih kuat.", en: "4.59%. More Advanced Brawl damage and stronger Sadist and Masochist traits." },
        { nama: "Sen", id: "4,59%. Muay Thai lebih sakit dan trait Adrenaline lebih kuat.", en: "4.59%. More Muay Thai damage and a stronger Adrenaline trait." },
        { nama: "Hura", id: "4,59%. Karate lebih sakit dan trait Foresight lebih kuat.", en: "4.59%. More Karate damage and a stronger Foresight trait." },
        { nama: "Yamaguchi", id: "4,59%. Hanya bonus latihan biasa.", en: "4.59%. Only ordinary training bonuses." },
        { nama: "Pity", id: "Isinya Ohn, Kure, Mikazuchi, Gaoh, Hatsumi, Kiryu, Reinhold, dan Yolotall. Mendapat Ohn, Kure, atau Mikazuchi mengulang hitungan dari 250.", en: "The pool is Ohn, Kure, Mikazuchi, Gaoh, Hatsumi, Kiryu, Reinhold and Yolotall. Rolling Ohn, Kure or Mikazuchi resets the count to 250." },
      ],
    },
    {
      judul: t("Syarat dan ciri gaya bertarung", "Fighting styles: requirements and strengths"),
      ket: t(
        "Tiap gaya dipelajari dari pelatihnya sendiri di kota. Upper dan Lower di sini berarti Upper dan Lower Body Muscle. Syaratnya dari Trello.",
        "You learn each style from its own trainer in the city. Upper and Lower here mean Upper and Lower Body Muscle. Requirements come from the Trello board.",
      ),
      baris: [
        {
          nama: "Boxing", id: "Pukulan cepat, jangkauan pendek. Butuh 80 Upper, 80 Lower, 50 Striking Speed, dan 120 Style EXP.", en: "Fast punches, short range. Needs 80 Upper, 80 Lower, 50 Striking Speed and 120 Style EXP.",
          foto: [g("gaya", "Daftar gaya di menu Primary Style Switch", "The styles listed in the Primary Style Switch menu")],
        },
        { nama: "Advanced Brawl", id: "Pelan tapi sakit dan menahan lawan lama. Butuh 80 Upper, 80 Lower, 50 Striking Power, dan 120 Style EXP.", en: "Slow, but it hits hard and stuns for long. Needs 80 Upper, 80 Lower, 50 Striking Power and 120 Style EXP." },
        { nama: "Karate", id: "Hemat stamina, damage di atas rata-rata, serangan pelan. Butuh 70 Upper, 70 Lower, dan 120 Style EXP.", en: "Easy on stamina, above average damage, slow attacks. Needs 70 Upper, 70 Lower and 120 Style EXP." },
        { nama: "Muay Thai", id: "Tendangannya berjangkauan lebih jauh, stun tinggi, M2 cepat dan kuat. Butuh 70 Upper, 75 Lower, 15 Striking Power, dan 120 Style EXP.", en: "Longer reach on its kicks, high stun and a quick, strong M2. Needs 70 Upper, 75 Lower, 15 Striking Power and 120 Style EXP." },
        { nama: "Taekwondo", id: "Jangkauan jauh dan cepat, tapi stun rendah. Butuh 70 Upper, 75 Lower, 15 Striking Power, dan 120 Style EXP.", en: "Long range and speed, but low stun. Needs 70 Upper, 75 Lower, 15 Striking Power and 120 Style EXP." },
        { nama: "Kung Fu", id: "Stun tinggi, tapi M2 lama. Butuh 75 Upper, 70 Lower, 10 Striking Power, dan 120 Style EXP.", en: "High stun, but a slow M2. Needs 75 Upper, 70 Lower, 10 Striking Power and 120 Style EXP." },
        { nama: "Capoeira", id: "Jangkauan M1 jauh. Butuh 60 Upper, 90 Lower, dan 120 Style EXP.", en: "Long M1 range. Needs 60 Upper, 90 Lower and 120 Style EXP." },
        { nama: "Wrestling", id: "Damage lebih banyak datang dari Muscle dan Fat daripada Striking Power. Butuh 80 Upper, 80 Lower, dan 100 Style EXP.", en: "Damage comes from Muscle and Fat more than Striking Power. Needs 80 Upper, 80 Lower and 100 Style EXP." },
        { nama: "Sumo", id: "Juga memakai Muscle dan Fat. Butuh 45 Upper, 45 Lower, 35 Fat, dan 100 Durability.", en: "Also built on Muscle and Fat. Needs 45 Upper, 45 Lower, 35 Fat and 100 Durability." },
        { nama: "Judo", id: "Jangkauan jauh, stun tinggi, sangat terbantu Muscle dan Fat. Syarat pastinya tidak ditulis di Trello.", en: "Long range and high stun, and it gains a lot from Muscle and Fat. The Trello board does not list exact requirements." },
        { nama: "Kali Arnis", id: "Damage tinggi dengan jangkauan pendek. Syarat pastinya tidak ditulis di Trello.", en: "High damage at short range. The Trello board does not list exact requirements." },
        { nama: "Razor's Edge", id: "Sangat cepat, stun kecil. Kalahkan pelatihnya sampai bintang 3 di tingkat kesulitan 3. Skill-nya butuh bintang 3 di tingkat 5.", en: "Very fast with little stun. Beat its trainer until you have 3 stars on difficulty 3. Its skills need 3 stars on difficulty 5." },
        { nama: "Yohei", id: "Bisa menahan serangan dari segala arah. Selesaikan tugas Bando Yohei di Police Station, minimal 100 TP.", en: "Blocks attacks from every direction. Finish Bando Yohei's tasks at the Police Station, from 100 TP." },
        { nama: "Densetsu-ryu", id: "Punya double front dash dan M2 cepat. Tugasnya dari Juno di Café, butuh 15.000 AC atau Juno's Gym Equipment.", en: "Has a double front dash and a fast M2. Juno at the Café gives the tasks, and you need 15,000 AC or Juno's Gym Equipment." },
        { nama: "Garra del Jaguar", id: "Kuat untuk lean maupun muscle. Tugasnya dari Ixbalanqué di depan Boxing Gym, minimal 100 TP. Kamu butuh Hunahpú's Mark dari Encounter NPC dan KO di gamemode.", en: "Works for lean and muscle. Ixbalanqué in front of the Boxing Gym gives the tasks, from 100 TP. You need Hunahpú's Mark from Encounter NPCs and knockouts in gamemodes." },
        { nama: t("Mengumpulkan Style EXP", "Collecting Style EXP"), id: "Lawan pelatih gaya itu (butuh 70 Style EXP dulu, atau 0 kalau sudah jadi gaya utama), spar dengan pemain lain, atau selesaikan tugas stat dari Joji dan Masuyo.", en: "Fight that style's trainer (you need 70 Style EXP first, or 0 if it is already your primary style), spar other players, or finish the stat tasks from Joji and Masuyo." },
      ],
    },
    {
      judul: t("Cara mendapat MC, reroll, dan skill", "How to get MC, rerolls and skills"),
      ket: t(
        "MC (Mighty Coins) dipakai untuk Auto Macro, reroll, dan Skill EXP. Semua cara ini gratis.",
        "MC (Mighty Coins) pay for the Auto Macro, rerolls and Skill EXP. Every way listed here is free.",
      ),
      baris: [
        {
          nama: "Contracts", id: "Pertarungan melawan bos di subway yang memberi MC, skill, dan gaya khusus. Buka selama 1 jam pada pukul 05:00, 12:00, 17:00, dan 23:00 UTC. Contract Ticket membukanya kapan saja. Kamu bisa membawa teman, kecuali di Contract solo seperti Worm Sewers Aftermath.",
          en: "Boss fights in the subway that drop MC, skills and special styles. They open for 1 hour at 05:00, 12:00, 17:00 and 23:00 UTC. A Contract Ticket opens one at any time. You can bring friends, except in solo Contracts such as Worm Sewers Aftermath.",
        },
        { nama: "Glory, Poison", id: "Glory adalah 2 lawan 2, Poison semua lawan semua. Undangannya muncul sekitar tiap 45 menit. Hadiahnya MC, Anniversary Coins (AC), stat, dan peluang reroll.", en: "Glory is 2 versus 2, Poison is a free-for-all. An invite pops up about every 45 minutes. They pay MC, Anniversary Coins (AC), stats and a chance at rerolls." },
        { nama: "Encounter NPC", id: "Muncul tiap 30-45 menit, dan pertarungannya paling lama 25 menit. Ajak pemain lain, karena terlalu berat untuk sendirian. Kamu harus memberi minimal 5% damage supaya dapat hadiah.", en: "One spawns every 30-45 minutes, and the fight lasts up to 25 minutes. Bring others, since it can be too much alone. You must deal at least 5% of its HP to earn rewards." },
        { nama: t("Clan Reroll harian", "A daily Clan Reroll"), id: "Kerjakan tugas Dancer Iara, lalu Dancer Jose. Keduanya bisa diulang dan memberi Clan Reroll.", en: "Do Dancer Iara's task, then Dancer Jose's. Both are repeatable and give Clan Rerolls." },
        { nama: t("Tugas MC lain", "Other MC tasks"), id: "Juno di Café memberi MC dan Medium Skill EXP Book untuk tugas gamemode harian. Kiyoko di Subway Station juga punya tugas harian.", en: "Juno at the Café pays MC and a Medium Skill EXP Book for a daily gamemode task. Kiyoko in the Subway Station has a daily task too." },
        {
          nama: "Traveler", id: "Menjual 4 item acak untuk MC, dan Clan Reroll selalu ada di antaranya. Isinya berganti tiap 6 jam. NPC ini juga menjual skill untuk uang game.", en: "Sells 4 random items for MC, and a Clan Reroll is always one of them. Stock changes every 6 hours. The same NPC sells skills for in-game cash.",
          foto: [g("traveler", "Contoh toko dari developer (Maret 2025). Harganya bisa berbeda sekarang", "The shop as shown by the developer (March 2025). Prices may differ now")],
        },
        { nama: "QC Shop", id: "Tukar QC dari Daily Quests: Clan Reroll, Skill Reset, atau Primary Style Switch masing-masing 700 QC, Trait Reroll 125 QC.", en: "Spend QC from Daily Quests: a Clan Reroll, Skill Reset or Primary Style Switch costs 700 QC each, a Trait Reroll 125 QC." },
        {
          nama: "Trial of 100", id: "Menara melawan NPC satu per satu, dengan hadiah tiap 5 lantai. Lantai 100 juga syarat Flow State. Lantai 150 dan 200 membuka 2 slot aptitude.", en: "A tower of NPC fights with rewards every 5 floors. Floor 100 is also needed for Flow State. Floors 150 and 200 unlock 2 aptitude slots.",
          foto: [g("trial", "Lobby Trial of 100 di dalam game", "The Trial of 100 lobby in the game"), g("aptitude", "Menu My Aptitudes. Slot ketiga terbuka dari Contract", "The My Aptitudes menu. The third slot comes from a Contract")],
        },
      ],
    },
    {
      judul: t("Cara mendapat Flow State dan mode lain", "How to get Flow State and other modes"),
      ket: t(
        "Mode adalah buff kuat yang dinyalakan dengan T saat Power cukup. Memakainya menambah Mode Fatigue, kecuali di dalam Contract.",
        "A mode is a strong buff you turn on with T once you have enough Power. Using it adds Mode Fatigue, except inside Contracts.",
      ),
      baris: [
        {
          nama: "Flow State", id: "Mode yang bisa didapat semua clan.", en: "The mode every clan can get.",
          langkah: {
            id: ["Selesaikan Trial of 100 dan capai 100 Total Power.", "Tunggu Luke Xin muncul di kota, lalu kalahkan dalam 6 menit untuk mendapat Flow Book.", "Bermeditasi 2 menit tanpa putus dengan buku itu. Sebelum 16 Agustus 2025 butuh 20 menit."],
            en: ["Finish the Trial of 100 and reach 100 Total Power.", "Wait for Luke Xin to spawn in the city, then beat him within 6 minutes to get a Flow Book.", "Meditate with the book for 2 minutes without a break. Before 16 August 2025 it took 20 minutes."],
          },
          foto: [g("mode", "Mode dan skill memberi efek cahaya yang mudah dikenali saat bertarung", "Modes and skills have bright effects that are easy to spot in a fight")],
        },
        {
          nama: "Supreme Flow", id: "Versi lebih kuat, dinyalakan dengan menahan T. Butuh Flow Page dari Contract (peluang sekitar 15%) dan $30.000, lalu kalahkan Luke Xin di subway.", en: "A stronger version you turn on by holding T. You need a Flow Page from Contracts (about a 15% chance) and $30,000, then beat Luke Xin in the subway.",
          butir: {
            id: ["Syarat lean: 1.600 Striking Power, 1.400 Durability, 1.750 Stamina, dan 500 Striking Speed.", "Syarat muscle: 2.600 Total Muscle dan 1.750 Stamina."],
            en: ["Lean requirement: 1,600 Striking Power, 1,400 Durability, 1,750 Stamina and 500 Striking Speed.", "Muscle requirement: 2,600 Total Muscle and 1,750 Stamina."],
          },
        },
        { nama: "Removal", id: "Khusus Kure. Capai tingkat tertinggi melawan pelatih Kure dulu. Butuh juga Kure Style, 3 skill Kure, dan sekitar 125-140 TP. Tiap kemenangan Removal Training menambah 5% sampai 70%.", en: "Kure only. First reach the highest difficulty against the Kure trainer. You also need Kure Style, 3 Kure skills and about 125-140 TP. Every Removal Training win adds 5%, up to 70%." },
        { nama: "Fallen Demon", id: "Bisa jatuh dari Contract solo Worm Sewers Aftermath, lebih sering di tingkat Extreme. Memberi Blink, dash singkat dengan tombol Z.", en: "Drops from the solo Worm Sewers Aftermath Contract, more often on Extreme. It gives you Blink, a short dash on the Z key." },
        { nama: "Muscle Control", id: "Khusus Reinhold. Kalahkan Julius Reinhold di Trial of 200 atau di Official League.", en: "Reinhold only. Beat Julius Reinhold in the Trial of 200 or the Official League." },
        { nama: "Mode Fatigue", id: "Buff melemah sesudah 50-65%, dan di 100% mode tidak bisa dinyalakan sampai fatigue turun lagi.", en: "Buffs get weaker past 50-65%, and at 100% you cannot turn a mode on until it drops again." },
      ],
    },
    {
      judul: t("Masalah yang sering ditanyakan", "Common problems"),
      ket: t(
        "Dari pertanyaan pemain dan pengumuman resmi sesudah game kembali.",
        "From player questions and official announcements after the game came back.",
      ),
      baris: [
        { nama: t("Apakah stat direset?", "Were stats wiped?"), id: "Tidak. Developer memastikan pada 20 Desember 2026 bahwa tidak ada reset stat untuk semua pemain. Pengecualiannya pemain yang naik dengan cara curang (boosting): keuntungannya akan diambil.", en: "No. The developer confirmed on 20 December 2026 that there is no global stat wipe. The exception is players who boosted unfairly: they will lose what they gained that way." },
        { nama: t("Akun lama hilang", "Lost your old account"), id: "Stat bisa dipindah ke akun baru lewat tiket di Discord resmi, tapi hanya kalau akun lamamu diban permanen Roblox dan tidak bisa dipulihkan, atau Mighty Omega diblokir di negaramu. Siapkan bukti kepemilikan, dan jangan masuk game dengan akun baru selama proses pemindahan.", en: "Your stats can move to a new account through a ticket on the official Discord, but only if Roblox terminated the old one and you cannot recover it, or Mighty Omega is banned in your country. Have proof of ownership ready, and stay out of the game on the new account during the transfer." },
        { nama: t("Keluar saat bertarung", "Leaving during combat"), id: "Jangan. Kamu kehilangan semua item, termasuk Light Vest dan Limb Weights, juga uang, dan mendapat hukuman tambahan bernama loggers disability.", en: "Do not. You lose all of your items, including your Light Vest and Limb Weights, plus money, and you get a penalty called loggers disability." },
        { nama: t("Uang dirampok", "Getting robbed"), id: "Pemain yang mengalahkanmu bisa mengambil sampai $25.000 kalau kamu membawa minimal $1.500. Simpan sisanya di bank.", en: "A player who beats you can take up to $25,000 if you carry at least $1,500. Keep the rest in the bank." },
        { nama: t("Terkena injury", "You have an injury"), id: "Injury menurunkan stat. Tidur di kasur sampai Body Fatigue mulai turun.", en: "Injuries lower your stats. Sleep in a bed until your Body Fatigue starts to drop." },
        { nama: t("Game terasa berat", "The game runs poorly"), id: "Nyalakan Low GFX di Settings. Map juga dibuat lebih ringan pada 25 Desember 2026.", en: "Turn on Low GFX in Settings. The map was also made lighter on 25 December 2026." },
        { nama: t("Bisa di console?", "Does it work on console?"), id: "Staf menulis pada 24 Desember 2026 bahwa console seharusnya sudah bisa main. Tapi pemain melaporkan kamu masih butuh keyboard dan mouse, karena controller belum didukung.", en: "Staff wrote on 24 December 2026 that console should be able to play now. Players report that you still need a keyboard and mouse, since controllers are not supported yet." },
      ],
    },
  ],
  panduan: {
    judul: t("Sumber lain", "More sources"),
    ket: t(
      "Trello ini dibagikan staf di Discord resmi pada 27 Desember 2026 dan memuat daftar lengkap skill, aptitude, dan trait.",
      "Staff shared this Trello board on the official Discord on 27 December 2026. It has the full lists of skills, aptitudes and traits.",
    ),
    daftar: [
      { nama: "Mighty Omega Trello", url: "https://trello.com/b/LXm4Takt/mighty-omega", oleh: "Mighty Omega", waktu: "2026-12", id: "daftar skill, clan, gaya bertarung, dan lokasi", en: "lists of skills, clans, fighting styles and locations" },
    ],
  },
  lain: [
    {
      soal: "kode",
      id: ["Kenapa kode Mighty Omega ditolak?", "Paling sering karena Total Power belum cukup. Kode biasa butuh minimal 30 TP, dan kotak kodenya menampilkan syarat yang tepat. Tiga kode permanen (100tp, 250tp, 500tp) menunggu sampai TP kamu lewat angkanya."],
      en: ["Why is my Mighty Omega code rejected?", "Usually because your Total Power is too low. Normal codes need at least 30 TP, and the code box shows the exact requirement. The three permanent codes (100tp, 250tp, 500tp) wait until your TP is above their number."],
    },
  ],
  gambar: [],
  sumberUpdate: {
    url: "https://discord.gg/mightyomega",
    id: ["Dirangkum dari pengumuman dan catatan patch di", "Discord resmi Mighty Omega"],
    en: ["Summarised from the announcements and patch notes on the", "official Mighty Omega Discord"],
  },
  update: [
    { waktu: "2026-12-25T09:21:00Z", kode: ["theghostofchristmaspast"],
      id: ["Map lebih ringan dan tawaran Natal", "Developer mencatat FPS naik sekitar 45% di pengujian mereka, terutama terasa di PC lama dan HP."],
      en: ["A lighter map and Christmas offers", "The developer measured about 45% more FPS in their own tests, mostly for older PCs and phones."],
      rincian: {
        id: ["Map diringankan, lalu tabrakan yang salah di beberapa tempat diperbaiki bertahap", "Pemain yang diban karena pelanggaran ringan bisa meminta ban dicabut lewat tiket sampai 3 Januari", "Pemindahan stat ke akun baru dibuka untuk pemain yang akun lamanya diban permanen dan tidak bisa dipulihkan, atau yang negaranya memblokir game ini"],
        en: ["A lighter map, followed by step-by-step fixes for broken collisions in some places", "Players banned for minor offences can ask for an unban through a ticket until 3 January", "Stat transfers to a new account opened for players whose old one was terminated and cannot be recovered, or whose country bans the game"],
      } },
    { waktu: "2026-12-24T02:28:00Z", kode: [],
      id: ["Mighty Omega dibuka untuk console", "Menurut staf, pemain console seharusnya sudah bisa masuk sesudah restart server. Perbaikan untuk layar loading yang tidak selesai juga dijanjikan di restart itu."],
      en: ["Mighty Omega opens up to console", "Staff say console players should be able to get in after a server restart. A fix for the endless loading screen was promised for that restart too."] },
    { waktu: "2026-12-23T02:22:00Z", kode: [],
      id: ["Auto Macro lebih praktis", "Auto Macro dibuat lebih praktis dan seharusnya juga lebih efisien serta jalan di markas organisasi, bersama perbaikan bug lain."],
      en: ["A more convenient Auto Macro", "The Auto Macro is more convenient, and it should also be more efficient and work in organization bases, alongside other bug fixes."] },
    { waktu: "2026-12-21T05:52:00Z", kode: [],
      id: ["Perbaikan bug besar sesudah game kembali", "Pemain seharusnya tidak lagi dianggap keluar saat bertarung ketika server dimatikan. Tidak ada konten baru."],
      en: ["Major bug fixes after the return", "Server shutdowns should no longer count as combat logging. No new content."] },
    { waktu: "2026-12-20T08:33:00Z", besar: true, kode: [],
      gambar: besar("kembali", "Gambar utama Mighty Omega di Roblox: petarung berotot menatap tajam dengan latar gelap", "The main Mighty Omega art on Roblox: a muscular fighter staring ahead on a dark background"),
      id: ["Mighty Omega kembali", "Developer meminta maaf karena lama tidak memberi kabar dan mengumumkan game ini dikerjakan lagi."],
      en: ["Mighty Omega is back", "The developer apologised for the long silence and announced that work on the game has started again."],
      rincian: {
        id: ["Update pertama akan memakai banyak konten yang dulu sudah disiapkan tapi belum selesai", "Map baru dijanjikan ikut di update itu", "Tidak ada reset stat untuk semua pemain, tapi keuntungan dari boosting akan diambil", "Tanggal update belum diumumkan"],
        en: ["The first update will use a lot of content that was prepared earlier but never finished", "A new map is promised with that update", "No global stat wipe, but gains from unfair boosting will be removed", "The update has no date yet"],
      } },
    { waktu: "2025-10-25T18:00:00Z", besar: true, kode: [],
      gambar: besar("haunted", "Gambar resmi event Halloween: Pumpkin Lord bertubuh besar di kuburan berkabut", "Official Halloween event art: the huge Pumpkin Lord in a foggy graveyard"),
      id: ["Haunted Event dan Infobook", "Event Halloween, sekaligus update besar terakhir sebelum game berhenti diupdate."],
      en: ["Haunted Event and the Infobook", "The Halloween event, and the last big update before the game went quiet."],
      rincian: {
        id: ["Contract Spooky Grave kembali", "Candy jar di kota memberi 2-4 permen, dengan 8 jenis permen untuk ditukar", "Event Berserk kembali: cari kalung Behelit lalu lawan Zodd", "Infobook: cari penjelasan skill dan gaya di dalam game", "Teleport ke Bobsled City, Private Arena, atau Trials of 100 dari Misc UI", "Fatigue dasar pulih 50% lebih cepat", "Hadiah tugas harian Juno naik", "30 warna gradasi rambut: 7 biasa dan 23 khusus"],
        en: ["The Spooky Grave Contract is back", "Candy jars in the city give 2-4 candies, with 8 kinds of candy to trade in", "The Berserk event is back: find the Behelit necklace, then fight Zodd", "Infobook: look up skills and styles inside the game", "Teleport to Bobsled City, the Private Arena or Trials of 100 from the Misc UI", "Base fatigue recovers 50% faster", "Better rewards for Juno's daily task", "30 hair gradients: 7 normal and 23 special ones"],
      } },
    { waktu: "2025-10-18T16:09:00Z", kode: [],
      id: ["Downed Decay", "Sistem baru supaya pemain tidak terus dijatuhkan: selama 40 detik sesudah jatuh pertama, bangun makin cepat dan makin murah."],
      en: ["Downed Decay", "A new system against being knocked down over and over: for 40 seconds after the first knockdown, getting up is faster and cheaper."],
      rincian: {
        id: ["Jarak guling saat bangun naik 20%", "Efek stamina Bear Hug hanya jalan dengan gaya Sumo dan 240 Fat atau 1.200 Total Muscle", "Shoulder Throw: cooldown dasar 55 menjadi 45 detik"],
        en: ["You roll 20% further when getting up", "Bear Hug's stamina effect only works with Sumo and 240 Fat or 1,200 Total Muscle", "Shoulder Throw: base cooldown from 55 to 45 seconds"],
      } },
    { waktu: "2025-10-04T15:19:00Z", kode: [],
      id: ["Perubahan damage decay", "Pengurangan damage di combo panjang sekarang dihitung dengan perkalian. HP dari Fat turun sedikit."],
      en: ["Damage decay change", "Damage loss in long combos is now multiplied instead of added up. Fat gives slightly less health."] },
    { waktu: "2025-09-21T16:25:00Z", kode: [],
      id: ["Auto Macro bisa tidur sendiri", "Auto Macro juga memakai vest dan limb weights sendiri untuk latihan Striking Speed dan Striking Power."],
      en: ["Auto Macro sleeps by itself", "It also puts on the vest and limb weights for Striking Speed and Striking Power training."],
      rincian: {
        id: ["Fallen Demon: Power dasar habis 30% lebih cepat", "Blink sekarang memakai 11% stamina, atau 7% untuk clan Kiryu", "Quickswap hanya kembali ke gaya kalau skill-nya berhasil dipakai"],
        en: ["Fallen Demon: base Power drains 30% faster", "Blink now costs 11% stamina, or 7% for the Kiryu clan", "Quickswap only switches back if the skill was used successfully"],
      } },
    { waktu: "2025-09-13T18:50:00Z", kode: [],
      id: ["Quickswap dan Quickuse", "Dua setelan baru: kembali ke gaya bertarung sesudah memakai skill, dan memakai skill begitu dipilih."],
      en: ["Quickswap and Quickuse", "Two new settings: go back to your style after using a skill, and use a skill as soon as you select it."] },
    { waktu: "2025-08-16T15:00:00Z", besar: true, kode: [],
      id: ["Clan Pity dan tugas pengurang Muscle", "Roll clan sekarang punya jaminan, dan pemain lean bisa membuang Muscle berlebih."],
      en: ["Clan Pity and the Muscle Loss Task", "Clan rolls now have a guarantee, and lean players can get rid of extra Muscle."],
      rincian: {
        id: ["Clan langka dijamin pada 250 roll", "Muscle Loss Task dari Joji dan Fat Loss Task dari Masuyo", "Setelan Muscle Rewards untuk menolak hadiah Muscle", "Meditasi Flow State: 20 menit menjadi 2 menit", "Removal Training: 2% menjadi 5% per kemenangan", "Tugas Encounter NPC baru dari Ixbalanqué, bisa diulang tiap 2 hari"],
        en: ["A rare clan is guaranteed at 250 rolls", "Joji's Muscle Loss Task and Masuyo's Fat Loss Task", "A Muscle Rewards setting to refuse Muscle drops", "Flow State meditation: from 20 minutes to 2 minutes", "Removal Training: from 2% to 5% per win", "A new Encounter NPC task from Ixbalanqué, repeatable every 2 days"],
      } },
    { waktu: "2025-07-20T15:59:00Z", besar: true, kode: [],
      gambar: besar("jaguar", "Gambar resmi Garra del Jaguar: petarung bertopeng jaguar dengan percikan api", "Official Garra del Jaguar art: a fighter in a jaguar mask with sparks around him"),
      id: ["Gaya baru: Garra del Jaguar", "Gaya hybrid untuk lean dan muscle, plus perombakan Encounter NPC."],
      en: ["New style: Garra del Jaguar", "A hybrid style for lean and muscle builds, plus reworked Encounter NPCs."],
      rincian: {
        id: ["4 skill: Empuje Aureo, Golpe del Sol, Descenso Radiante, dan pure skill Castigo Divino", "Tugasnya dari Ixbalanqué, minimal 100 TP", "Encounter NPC muncul tiap 30-45 menit dan pertarungannya 25 menit", "Minimal 5% HP NPC untuk mendapat hadiah", "Jaguar's Mask bisa jatuh dari Encounter, tapi sangat langka"],
        en: ["4 skills: Empuje Aureo, Golpe del Sol, Descenso Radiante and the pure skill Castigo Divino", "Ixbalanqué gives the tasks, from 100 TP", "Encounter NPCs spawn every 30-45 minutes and the fight lasts 25 minutes", "You need at least 5% of the NPC's HP for rewards", "Jaguar's Mask can drop from Encounters, but it is very rare"],
      } },
    { waktu: "2025-06-01T02:06:00Z", kode: [],
      id: ["Muscle bisa menambah kecepatan serangan", "Percobaan untuk Boxing dan Muay Thai, dengan stun, HP, dan poise dari Muscle yang lebih kecil sebagai gantinya."],
      en: ["Muscle can add attack speed", "An experiment for Boxing and Muay Thai, in exchange for less stun, HP and poise from Muscle."],
      rincian: {
        id: ["Sisa damage tetap masuk saat hyper armor pecah", "Auto Macro lebih efisien untuk Striking Speed dan Striking Power", "Auto Macro sekarang membeli makanan dalam jumlah maksimal"],
        en: ["Leftover damage now goes through when hyper armor breaks", "Auto Macro is more efficient for Striking Speed and Striking Power", "Auto Macro now buys the maximum amount of food"],
      } },
    { waktu: "2025-05-18T14:59:00Z", besar: true, kode: [],
      id: ["Anniversary bagian kedua: Muay Thai baru", "Semua skill Muay Thai dirombak, dan clan Kure serta Wu mendapat tugas sendiri."],
      en: ["Anniversary part two: new Muay Thai", "Every Muay Thai skill was reworked, and the Kure and Wu clans got their own tasks."],
      rincian: {
        id: ["Pure skill Tiger King Spear membuka versi EX untuk skill Muay Thai selama 15 detik", "Tugas Elioh Kure meningkatkan Eye Slice dan Lion Bite", "Tugas Gilbert Wu untuk clan Wu memberi Sky Crash dan Eightfold Demolition, bisa diulang tiap 3 hari", "Tugas gamemode baru dari Juno"],
        en: ["The pure skill Tiger King Spear unlocks EX versions of Muay Thai skills for 15 seconds", "Elioh Kure's tasks upgrade Eye Slice and Lion Bite", "Gilbert Wu's task for the Wu clan gives Sky Crash and Eightfold Demolition, repeatable every 3 days", "A new gamemode task from Juno"],
      } },
    { waktu: "2025-05-04T14:30:00Z", besar: true, kode: [],
      id: ["Anniversary Event: Densetsu-ryu, Glory, dan Poison", "Satu gaya baru dan dua gamemode yang masih ada sampai sekarang."],
      en: ["Anniversary Event: Densetsu-ryu, Glory and Poison", "One new style and two gamemodes that are still in the game."],
      rincian: {
        id: ["Densetsu-ryu dengan 4 skill dan double front dash", "Glory: tim dengan 2 petarung aktif sekaligus", "Poison: semua lawan semua sampai tersisa 1", "Clan Wu bisa didapat lagi", "Cooldown perfect block naik dari 3,5 menjadi 12 detik", "Cooldown counter turun dari 20 menjadi 16 detik"],
        en: ["Densetsu-ryu with 4 skills and a double front dash", "Glory: teams with 2 active fighters at a time", "Poison: a free-for-all until 1 fighter is left", "The Wu clan can be rolled again", "Perfect block cooldown up from 3.5 to 12 seconds", "Counter cooldown down from 20 to 16 seconds"],
      } },
    { waktu: "2025-04-09T17:25:00Z", kode: [],
      id: ["Solo Durability Training", "Durability bisa dilatih tanpa bantuan pemain lain. Berhentilah sebelum pingsan."],
      en: ["Solo Durability Training", "You can train Durability without another player. Stop before you knock yourself out."] },
    { waktu: "2025-03-22T16:18:00Z", kode: [],
      id: ["Auto Macro masuk ke dalam game", "Dijual Masuyo seharga 25.000 MC. Berjalan sendiri ke alat latihan terdekat dan makan saat lapar."],
      en: ["Auto Macro arrives in the game", "Masuyo sells it for 25,000 MC. It walks to the nearest equipment and eats when hungry."],
      rincian: {
        id: ["Tugas harian baru dari Kiyoko", "Semua aptitude Genetics pindah ke tingkat Common", "Aptitude Fortitude juga mengurangi injury"],
        en: ["A new daily task from Kiyoko", "All Genetics aptitudes moved to Common rarity", "The Fortitude aptitude also reduces injuries"],
      } },
    { waktu: "2025-03-08T15:45:00Z", kode: [],
      id: ["Toko Traveler dan Contract Ticket", "Dua cara baru untuk maju tanpa menunggu jam Contract."],
      en: ["Traveler's shop and Contract Tickets", "Two new ways to progress without waiting for Contract hours."],
      rincian: {
        id: ["Toko Traveler: 4 item acak untuk MC, berganti tiap 6 jam, selalu ada Clan Reroll", "Contract Ticket membuka Contract di luar jamnya untuk seluruh lobby", "Tugas baru dari Kyel, Daniel, Iara, Jose, Tetsurō, dan Kuroki"],
        en: ["Traveler's shop: 4 random items for MC, new every 6 hours, always with a Clan Reroll", "A Contract Ticket opens a Contract outside its hours for the whole lobby", "New tasks from Kyel, Daniel, Iara, Jose, Tetsurō and Kuroki"],
      } },
    { waktu: "2025-03-01T16:31:00Z", besar: true, kode: [],
      gambar: besar("aftermath", "Gambar resmi Worm Sewers Aftermath: Setsuna tersenyum dengan aura ungu, bergaya panel manga", "Official Worm Sewers Aftermath art: Setsuna smiling in a purple aura, drawn like a manga panel"),
      id: ["Worm Sewers Aftermath, clan Kiryu, dan gaya Yohei", "Contract solo baru dengan mode Fallen Demon, plus tugas stat untuk pemula."],
      en: ["Worm Sewers Aftermath, the Kiryu clan and the Yohei style", "A new solo Contract with the Fallen Demon mode, plus stat tasks for beginners."],
      rincian: {
        id: ["2 tingkat kesulitan, dan yang lebih sulit memberi hadiah lebih baik", "Mode Fallen Demon dengan Blink", "Clan baru Kiryu dan 3 skill Koei baru", "Gaya Yohei bisa menahan serangan dari segala arah", "Tugas pertama dari NPC latihan dan Bando Yohei", "Batas Durability naik menjadi 2.850"],
        en: ["2 difficulty levels, with better rewards on the harder one", "The Fallen Demon mode with Blink", "The new Kiryu clan and 3 new Koei skills", "The Yohei style blocks attacks from every direction", "The first tasks from the training NPCs and Bando Yohei", "Durability cap raised to 2,850"],
      } },
  ],
};
