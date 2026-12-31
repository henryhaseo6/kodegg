// GODDESS OF VICTORY: NIKKE (id "gov"). Sumber: ekspor Discord resminya (22 Des 2026): 5.033 pengumuman #game-news (salinan otomatis akun X resminya),
// #cd-keys, dan panduan pemain di #guides dan #faq. Jadwal versi dibaca dari poster "update is complete" tiap versi. Semua jam resmi UTC+9.
// Versi baru (tiap dua sampai tiga minggu): tambah entri paling atas di UPDATE, baris di nikke-karakter.mjs, lalu gambar 768 + 1200 piksel.
// Kolaborasi (Lycoris Recoil, Persona) berlisensi pihak ketiga: ditulis tanpa gambar.
import { banner, karakter, potret } from "./nikke-karakter.mjs";

const t = (id, en) => ({ id, en });
const A = "https://discord.com/channels/946719263866101821/946719766758973460/";
const gambar = (berkas, id, en) => ({ src: `/assets/catatan/nikke/${berkas}.webp`, besar: `/assets/catatan/nikke/${berkas}-1200.webp`, lebar: 768, tinggi: 432, id, en });
const seni = (berkas, versi) => gambar(berkas, `Gambar resmi NIKKE untuk versi ${versi}`, `Official NIKKE artwork for ${versi}`);

const UPDATE = [
  {
    waktu: "2026-12-31T09:03:00Z", besar: true, kode: [], url: A + "1588120157358915678", gambar: seni("fairytale", "FAIRY TALE'S END"),
    id: ["FAIRY TALE'S END", "Goddess Squad akhirnya masuk ke Ark, dan Ark menyiapkan pesta penyambutan untuk mereka."],
    en: ["FAIRY TALE'S END", "The Goddess Squad finally enters the Ark, and the Ark has a welcome reception ready for them."],
    rincian: {
      id: ["SSR Pilgrim baru: Dorothy: Goddess (Supporter, SMG), dengan Pick Up Recruitment sendiri", "Story event ber-voice penuh sampai 21 Januari", "Kembali: Snow White: Heavy Arms di New Year's Special Recruit, 1 sampai 22 Januari (UTC+9)", "Kostum terbatas Goddess of Victory untuk Dorothy: Goddess, dan enam kostum limited yang kembali, 1 sampai 22 Januari (UTC+9)", "Mode Raid Rush sampai 28 Januari, dengan hadiah achievement, Union Rank, dan login", "Kompensasi maintenance: Gem ×300"],
      en: ["New Pilgrim SSR: Dorothy: Goddess (Supporter, SMG), with her own Pick Up Recruitment", "Fully voiced story event until 21 January", "Returning: Snow White: Heavy Arms in the New Year's Special Recruit, 1 to 22 January (UTC+9)", "Limited costume Goddess of Victory for Dorothy: Goddess, and six returning limited costumes, 1 to 22 January (UTC+9)", "The Raid Rush mode until 28 January, with achievement, Union Rank and login rewards", "Maintenance compensation: Gem ×300"],
    },
  },
  {
    waktu: "2026-12-28T08:05:00Z", kode: [], url: A + "1587018514756141161",
    id: ["Maintenance 31 Desember, siapkan ruang kosong 18 GB", "Maintenance dan update versinya berjalan 31 Desember, dijadwalkan 7 jam. Lamanya masih bisa berubah."],
    en: ["Maintenance on 31 December, with 18 GB of space needed", "Maintenance and the version update run on 31 December and are scheduled to take 7 hours. The actual length may vary."],
    rincian: {
      id: ["HP butuh ruang kosong minimal 18 GB untuk update ini, atau 25 GB untuk pemain baru", "Kompensasi maintenance diumumkan belakangan"],
      en: ["Your phone needs at least 18 GB of free space for this update, or 25 GB for new players", "Maintenance compensation will be announced later"],
    },
  },
  {
    waktu: "2026-12-28T06:03:00Z", kode: [], url: A + "1586987810714554420",
    id: ["New Year Countdown Gift: hadiah lewat mail tiap hari", "Dari 28 sampai 31 Desember, login ke game untuk menerima New Year Greeting Mails dan mengambil hadiahnya."],
    en: ["New Year Countdown Gift: a gift by mail every day", "From 28 to 31 December, log in to receive New Year Greeting Mails and claim your gifts."],
    rincian: {
      id: ["Mail dikirim sekali sehari di dalam game, dan bisa terlambat", "Tiap mail berlaku 7 hari sejak dikirim"],
      en: ["Mail goes out once a day in the game, and may arrive late", "Each mail is valid for 7 days from the date it is sent"],
    },
  },
  {
    waktu: "2026-12-27T10:53:00Z", kode: ["DOROTHY2027GIFT", "MATIS2027GIFT", "EDEN2027GIFT", "COUNTERS2027GIFT", "GODDESS2027GIFT"], url: A + "1586691321500794901",
    id: ["Livestream Tahun Baru: lima kode dan Dorothy: Goddess", "Livestream-nya memperkenalkan Dorothy: Goddess dan event FAIRY TALE'S END yang rilis 31 Desember. Tiap kodenya berisi Advanced Recruit Voucher ×2 plus hadiah lain, dan berlaku sampai 27 Januari."],
    en: ["New Year livestream: five codes and Dorothy: Goddess", "The stream introduced Dorothy: Goddess and the FAIRY TALE'S END event, out on 31 December. Each code holds Advanced Recruit Voucher ×2 plus other rewards, and works until 27 January."],
    rincian: {
      id: ["Kode keempat yang benar COUNTERS2027GIFT, pakai S. Channel kode Discord resminya salah ketik COUNTER2027GIFT", "SSR baru: Dorothy: Goddess (Pilgrim, SMG), dengan Pick Up Recruitment sendiri", "Story event FAIRY TALE'S END, ber-voice penuh: 31 Desember sesudah maintenance sampai 21 Januari", "Kostum terbatas Goddess of Victory untuk Dorothy: Goddess lewat Costume Gacha: 1 sampai 22 Januari (UTC+9)", "Hadiah Tahun Baru setara lebih dari 115 recruit, dari event komunitas, mail Tahun Baru, dan event di dalam game", "Teaser kolaborasi baru berbentuk Event Quest. Nama game-nya belum dibuka"],
      en: ["The fourth code is COUNTERS2027GIFT, with an S. The official Discord code channel mistyped it as COUNTER2027GIFT", "New SSR: Dorothy: Goddess (Pilgrim, SMG), with her own Pick Up Recruitment", "Fully voiced story event FAIRY TALE'S END: 31 December after maintenance until 21 January", "Limited costume Goddess of Victory for Dorothy: Goddess through the Costume Gacha: 1 to 22 January (UTC+9)", "New Year rewards worth over 115 recruits, from community events, New Year mail and in-game events", "Teaser for a new collaboration in the form of an Event Quest. The partner has not been named"],
    },
  },
  {
    waktu: "2026-12-27T09:13:00Z", kode: [], url: A + "1586673453740724390",
    id: ["PC Launcher diperbarui karena masalah domain", "Salah satu domain yang dipakai PC Launcher ternyata tidak dikelola tim NIKKE, jadi diganti dengan domain resmi. Tutup PC Launcher lalu buka lagi supaya update-nya terpasang."],
    en: ["PC Launcher updated over a domain issue", "One of the domains used by the PC Launcher was not managed by the NIKKE team, so it was replaced with an official one. Close the PC Launcher and open it again to apply the update."],
    rincian: {
      id: ["Untuk masalah domain ini, pemeriksaan resminya tidak menemukan tanda PC Launcher diubah pihak lain atau ancaman keamanan nyata"],
      en: ["For this domain issue, the official investigation found no signs of PC Launcher tampering or any actual security threat"],
    },
  },
  {
    waktu: "2026-12-11T15:16:00Z", kode: [], url: A + "1580966590009184458",
    id: ["Champion Arena Season 3 dihentikan karena bug formasi", "Slot kosong di Squad tetap kosong selama pertarungan, jadi season-nya dihentikan dan semua pemain dapat kompensasi."],
    en: ["Champion Arena Season 3 suspended over a formation bug", "Empty Squad slots stayed empty for the whole battle, so the season was stopped and every player was compensated."],
    rincian: {
      id: ["Kompensasi: Arena Exchange Voucher ×13000, Growth Set: 24H ×2, Custom Module ×5, Ultra-Double Boost Module ×100, dan Darling for a Day ×3", "Perbaikan sementara dipasang 16 Desember", "Season 4 tetap mulai 17 Desember, dan tiap Squad wajib berisi lima Nikke sebelum bisa disimpan", "Rookie Arena dan SP Arena diperbaiki di update berikutnya"],
      en: ["Compensation: Arena Exchange Voucher ×13000, Growth Set: 24H ×2, Custom Module ×5, Ultra-Double Boost Module ×100 and Darling for a Day ×3", "A temporary fix went in on 16 December", "Season 4 still started on 17 December, and every Squad needs five Nikkes before you can save it", "Rookie Arena and SP Arena will be fixed in the next update"],
    },
  },
  {
    waktu: "2026-12-03T09:05:00Z", besar: true, kode: [], url: A + "1577974005015646354", gambar: seni("hoho", "A.C.P.U.! HO HO HOLD IT!"),
    id: ["A.C.P.U.! HO HO HOLD IT!", "Natal pertama di permukaan. Badai salju menutup jalan, dan A.C.P.U. berangkat mengantar hadiah ke warga."],
    en: ["A.C.P.U.! HO HO HOLD IT!", "The first Christmas on the surface. A blizzard cuts everyone off, and the A.C.P.U. sets out to deliver presents."],
    rincian: {
      id: ["SSR limited baru: Bready: Santa Stollen (Wind, Attacker, Sniper Rifle) sampai 24 Desember", "SSR limited baru: Quiry: Blind Rudolph (Wind, Attacker, Machine Gun) 10 sampai 31 Desember", "Kembali: Diesel: Winter Sweets dan Brid: Silent Track sampai 24 Desember", "Mini game MECHA PATROL DRIFT dan login 21 hari Christmas Village Map", "Login 21 hari COZY ROZY X-MAS berhadiah kostum Anchor: Innocent Maid, Squishy Muffler", "BLANK TICKET masuk Archives, jadi ceritanya bisa dimainkan kapan saja", "Solo Raid season 44 (Nostalgia) 10 sampai 17 Desember", "Fitur baru Set Birthday, dengan event ulang tahun mulai 1 Januari", "Kompensasi maintenance: Gem ×300"],
      en: ["New limited SSR: Bready: Santa Stollen (Wind, Attacker, Sniper Rifle) until 24 December", "New limited SSR: Quiry: Blind Rudolph (Wind, Attacker, Machine Gun) from 10 to 31 December", "Returning: Diesel: Winter Sweets and Brid: Silent Track until 24 December", "The MECHA PATROL DRIFT mini game and the 21-day Christmas Village Map login event", "The 21-day COZY ROZY X-MAS login event, with the Anchor: Innocent Maid costume Squishy Muffler", "BLANK TICKET joins the Archives, so its story can be played at any time", "Solo Raid season 44 (Nostalgia) from 10 to 17 December", "A new Set Birthday feature, with a birthday event from 1 January", "Maintenance compensation: Gem ×300"],
    },
  },
  {
    waktu: "2026-11-19T06:17:00Z", besar: true, kode: [], url: A + "1572858403812937750", gambar: seni("sky", "SKY ON THE ROCK"),
    id: ["SKY ON THE ROCK", "Seorang anak datang ke kantor Over the Horizon, ingin naik balon udara. Sky menyuruhnya pulang, tapi anak itu kembali lagi."],
    en: ["SKY ON THE ROCK", "A young girl visits the Over the Horizon office wishing to ride a hot air balloon. Sky sends her away, but she keeps coming back."],
    rincian: {
      id: ["SSR baru: Sky (Iron, Supporter, Sniper Rifle) sampai 3 Desember", "Kostum Delta: Ninja Thief, Undercover Santa, mulai 1 Desember", "Kostum yang kembali: Crown Naked King dan Modernia Second Affection", "GO! NINJA THIEF! masuk Archives", "Login 7 hari FLIGHT D-DAY", "Coordinated Operation melawan Land Eater 20 sampai 22 November"],
      en: ["New SSR: Sky (Iron, Supporter, Sniper Rifle) until 3 December", "The Delta: Ninja Thief costume Undercover Santa, from 1 December", "Returning costumes: Crown's Naked King and Modernia's Second Affection", "GO! NINJA THIEF! joins the Archives", "The 7-day FLIGHT D-DAY login event", "Coordinated Operation against Land Eater from 20 to 22 November"],
    },
  },
  {
    waktu: "2026-11-04T23:11:00Z", kode: [], url: A + "1567677675211071710",
    id: ["Launcher PC sempat disusupi, cek keamanan disarankan", "Berkas launcher Windows diubah pihak lain, sehingga program berbahaya bisa ikut berjalan. Versi mobile tidak terdampak."],
    en: ["The PC launcher was tampered with, security check advised", "A third party altered files in the Windows launcher, which could have let malicious programs run. Mobile was not affected."],
    rincian: {
      id: ["Yang perlu cek: siapa pun yang membuka launcher Windows sejak 27 September 2026", "Cara termudah lewat fitur keamanan ACE di klien PC resminya", "Langkah manualnya ada di situs resmi NIKKE", "Launcher sudah diperbaiki 4 November, dan pembaruan keamanan tambahan menyusul 12 November"],
      en: ["Who should check: anyone who opened the Windows launcher since 27 September 2026", "The easiest way is the ACE security feature in the official PC client", "Manual steps are on the official NIKKE website", "The launcher was fixed on 4 November, and an extra security update followed on 12 November"],
    },
  },
  {
    waktu: "2026-10-28T22:15:00Z", besar: true, url: A + "1565126914186813542", gambar: seni("maria", "4th Anniversary MARIA-n"),
    kode: ["RECLAIMTHESURFACE", "TOTHEFRONTLINE", "GODDESSMARCHON", "FORGETMENOT", "NIKKE4EVER", "MEMORIESWITHYOU", "TOMONICHIJOUE", "NIKKE4thYongsan", "4ANNIVVICTORY", "NIKKENOWAND4EVER"],
    id: ["MARIA-n (4th Anniversary)", "Masa lalu Marian akhirnya diceritakan, dan Main Story berlanjut ke Chapter 49 dan 50."],
    en: ["MARIA-n (4th Anniversary)", "Marian's past is finally told, and the Main Story moves on to Chapters 49 and 50."],
    rincian: {
      id: ["SSR Pilgrim baru: Marian: Queen (Fire, Attacker, Machine Gun) sampai 19 November", "SSR Pilgrim baru: Scarlet: Goddeath (Fire, Attacker, Assault Rifle) 5 sampai 26 November", "SSR gratis: Rapunzel: Sanctuary (Fire, Supporter, Rocket Launcher) ×4 dari event", "Pilgrim Selective Recruitment: Nayuta, Cinderella, dan Grave", "Hadiah event setara lebih dari 259 Recruit", "Mini game FADING AFFECTION dan login 14 hari TO THE ENDPOINT", "ARK GUARDIAN masuk Archives", "Bos baru Nostalgia"],
      en: ["New Pilgrim SSR: Marian: Queen (Fire, Attacker, Machine Gun) until 19 November", "New Pilgrim SSR: Scarlet: Goddeath (Fire, Attacker, Assault Rifle) from 5 to 26 November", "Free SSR: Rapunzel: Sanctuary (Fire, Supporter, Rocket Launcher) ×4 from the events", "Pilgrim Selective Recruitment: Nayuta, Cinderella and Grave", "Event rewards worth more than 259 Recruits", "The FADING AFFECTION mini game and the 14-day TO THE ENDPOINT login event", "ARK GUARDIAN joins the Archives", "New boss: Nostalgia"],
    },
  },
  {
    waktu: "2026-10-08T06:32:00Z", besar: true, kode: [], url: A + "1557641755711508492", gambar: seni("witch", "LITTLE WITCH TRICK"),
    id: ["LITTLE WITCH TRICK", "Belorta menyiapkan festival Halloween dan sibuk menjahili semua orang, sampai rumor aneh mulai beredar."],
    en: ["LITTLE WITCH TRICK", "Belorta prepares for the Halloween festival and has a great time with her pranks, until strange rumors start to spread."],
    rincian: {
      id: ["SSR baru: Belorta: Pumpkin Witch (Water, Supporter, Rocket Launcher) sampai 28 Oktober", "Kostum Label: Occultist", "Side Story baru GINGERBREAD HOUSE sejak 4 Oktober, terbuka sesudah Campaign 6-15", "Union Raid 9 sampai 15 Oktober dan Solo Raid season 42", "Kompensasi maintenance: Gem ×300"],
      en: ["New SSR: Belorta: Pumpkin Witch (Water, Supporter, Rocket Launcher) until 28 October", "The Label costume Occultist", "A new Side Story, GINGERBREAD HOUSE, since 4 October, open after Campaign 6-15", "Union Raid from 9 to 15 October and Solo Raid season 42", "Maintenance compensation: Gem ×300"],
    },
  },
  {
    waktu: "2026-09-17T09:15:00Z", besar: true, kode: [], url: A + "1550072595901317122", gambar: seni("showdown", "COIN RUSH SHOWDOWN"),
    id: ["COIN RUSH SHOWDOWN", "Commander ikut battle royale di Big Three Manufacturers' Expo bersama Plan C Squad, dan terseret ke sebuah konspirasi."],
    en: ["COIN RUSH SHOWDOWN", "The Commander joins a battle royale at the Big Three Manufacturers' Expo with the Plan C Squad and is pulled into a conspiracy."],
    rincian: {
      id: ["SSR baru: Guilty: Mighty Bunny sampai 8 Oktober, dan Sin: Swift Bunny 24 September sampai 15 Oktober", "Limited Select Recruit: Rupee: Winter Shopper, Anne: Miracle Fairy, Ludmilla: Winter Owner, Mica: Snow Buddy, Maiden: Ice Rose, dan Guillotine: Winter Slayer", "Mini game THREE COMPANY RUMBLE dan login 14 hari EXPO CHECK-IN", "STAR ANIS masuk Archives", "Solo Raid 24 September sampai 1 Oktober"],
      en: ["New SSRs: Guilty: Mighty Bunny until 8 October, and Sin: Swift Bunny from 24 September to 15 October", "Limited Select Recruit: Rupee: Winter Shopper, Anne: Miracle Fairy, Ludmilla: Winter Owner, Mica: Snow Buddy, Maiden: Ice Rose and Guillotine: Winter Slayer", "The THREE COMPANY RUMBLE mini game and the 14-day EXPO CHECK-IN login event", "STAR ANIS joins the Archives", "Solo Raid from 24 September to 1 October"],
    },
  },
  {
    waktu: "2026-09-03T09:04:00Z", besar: true, kode: [], url: A + "1544996433889984524", gambar: seni("villain", "GREAT VILLAIN UNION"),
    id: ["GREAT VILLAIN UNION", "Drake yang makin kuat mendirikan New Villain Union, lalu menemukan jejak raksasa di luar Reclamation Site 01."],
    en: ["GREAT VILLAIN UNION", "A powered-up Drake launches the New Villain Union, then finds a massive trail outside Reclamation Site 01."],
    rincian: {
      id: ["SSR baru: Drake: Great Villain (Wind, Defender, Shotgun) sampai 17 September", "ARCANE ARCHIVE masuk Archives", "Login 7 hari DAILY EVIL DEED", "Union Raid 4 sampai 10 September", "Coordinated Operation melawan Storm Bringer 11 sampai 13 September"],
      en: ["New SSR: Drake: Great Villain (Wind, Defender, Shotgun) until 17 September", "ARCANE ARCHIVE joins the Archives", "The 7-day DAILY EVIL DEED login event", "Union Raid from 4 to 10 September", "Coordinated Operation against Storm Bringer from 11 to 13 September"],
    },
  },
  {
    waktu: "2026-08-12T22:07:00Z", besar: true, kode: [], url: A + "1537221136931229699",
    id: ["PERSONA ON FRONTLINE (kolaborasi Persona)", "Kolaborasi dengan P3R, P4G, dan P5R, bersama Main Story Chapter 47 dan 48."],
    en: ["PERSONA ON FRONTLINE (Persona collab)", "A collaboration with P3R, P4G and P5R, alongside Main Story Chapters 47 and 48."],
    rincian: {
      id: ["SSR kolaborasi: Queen (Makoto Niijima) sampai 10 September, dan Yukiko Amagi 20 Agustus sampai 10 September", "SR gratis: Aigis, dari event dan login 14 hari PHANTOM THIEVES' CALLING CARD", "Mini game MIDNIGHT PHANTOM RUNNER", "TRUE FLAVOR masuk Archives", "Bos baru Liberalio Body", "Solo Raid 20 sampai 27 Agustus"],
      en: ["Collab SSRs: Queen (Makoto Niijima) until 10 September, and Yukiko Amagi from 20 August to 10 September", "Free SR: Aigis, from the event and the 14-day PHANTOM THIEVES' CALLING CARD login event", "The MIDNIGHT PHANTOM RUNNER mini game", "TRUE FLAVOR joins the Archives", "New boss: Liberalio Body", "Solo Raid from 20 to 27 August"],
    },
  },
  {
    waktu: "2026-07-23T09:12:00Z", besar: true, kode: [], url: A + "1529778121069301812", gambar: seni("matis", "PROJECT MATIS"),
    id: ["PROJECT MATIS", "Menjelang Third Surface Reclamation War, tubuh baru Laplace dan Maxwell disetel ulang, dan Syuen teringat masa lalunya."],
    en: ["PROJECT MATIS", "With the Third Surface Reclamation War near, Laplace and Maxwell's new bodies are readjusted, and Syuen recalls her past."],
    rincian: {
      id: ["SSR baru: Laplace: Ultimate Hero (Wind, Attacker) sampai 12 Agustus", "SSR baru: Maxwell: Ordinary Mechanic (Wind, Supporter) 30 Juli sampai 20 Agustus", "Kostum baru Prototype Hero dan Chief Researcher, dan Dorothy Nostalgia kembali", "NEW FLAVOR masuk Archives", "Login 14 hari HERO DAYS", "Union Raid 31 Juli sampai 6 Agustus"],
      en: ["New SSR: Laplace: Ultimate Hero (Wind, Attacker) until 12 August", "New SSR: Maxwell: Ordinary Mechanic (Wind, Supporter) from 30 July to 20 August", "New costumes Prototype Hero and Chief Researcher, and Dorothy's Nostalgia returns", "NEW FLAVOR joins the Archives", "The 14-day HERO DAYS login event", "Union Raid from 31 July to 6 August"],
    },
  },
  {
    waktu: "2026-07-02T09:08:00Z", besar: true, kode: ["WAVETOYOU2026", "UNBREAKABLEMEMORIES"], url: A + "1522167150901727244",
    gambar: gambar("wave", "Island Eater, bos baru di versi WAVE TO YOU", "Island Eater, the new boss in WAVE TO YOU"),
    id: ["WAVE TO YOU", "Rombongan Marciana dan Cinderella terseret pusaran air, lalu terjebak bersama di sebuah pulau yang tidak biasa."],
    en: ["WAVE TO YOU", "Marciana's class trip and Cinderella's group are caught in the same whirlpool and stranded on an unusual island."],
    rincian: {
      id: ["SSR limited baru: Cinderella: Crystal Wave (Iron, Attacker) sampai 23 Juli", "SSR limited baru: Marciana: Marine Study (Iron, Attacker) 9 sampai 30 Juli", "Kembali: Dorothy: Serendipity sampai 23 Juli, dan Elegg: Boom and Shock 9 sampai 30 Juli", "Mini game ISLAND BREAKER dan login 14 hari WAVE OF THE DAY", "FOR REST masuk Archives", "Bos baru Island Eater", "Dua season Solo Raid, 3 sampai 8 Juli dan 16 sampai 23 Juli"],
      en: ["New limited SSR: Cinderella: Crystal Wave (Iron, Attacker) until 23 July", "New limited SSR: Marciana: Marine Study (Iron, Attacker) from 9 to 30 July", "Returning: Dorothy: Serendipity until 23 July, and Elegg: Boom and Shock from 9 to 30 July", "The ISLAND BREAKER mini game and the 14-day WAVE OF THE DAY login event", "FOR REST joins the Archives", "New boss: Island Eater", "Two Solo Raid seasons, 3 to 8 July and 16 to 23 July"],
    },
  },
  {
    waktu: "2026-06-11T12:21:00Z", besar: true, kode: [], url: A + "1514605551366176900",
    gambar: gambar("ranger", "Mini game FIGHT! ARK RANGER!", "The FIGHT! ARK RANGER! mini game"),
    id: ["ARK RANGER", "Ark Ranger Black bosan cuma jadi pahlawan di TV, dan turun ke jalan saat warga Ark dalam bahaya."],
    en: ["ARK RANGER", "Ark Ranger Black is tired of only being a hero on TV, and takes to the streets when the people of the Ark are in danger."],
    rincian: {
      id: ["SSR baru: Ark Ranger Black (Wind, Attacker, Assault Rifle) sampai 2 Juli", "Limited Select Recruit: Anis: Sparkling Summer, Mary: Bay Goddess, Neon: Blue Ocean, Helm: Aquamarine, Sakura: Bloom in Summer, dan Rosanna: Chic Ocean", "Mini game FIGHT! ARK RANGER! dan login 14 hari ARK RANGER THE MOVIE", "BOOM! THE GHOST! masuk Archives", "Bos baru Annihilio", "Union Raid 12 sampai 18 Juni dan Solo Raid 18 sampai 25 Juni"],
      en: ["New SSR: Ark Ranger Black (Wind, Attacker, Assault Rifle) until 2 July", "Limited Select Recruit: Anis: Sparkling Summer, Mary: Bay Goddess, Neon: Blue Ocean, Helm: Aquamarine, Sakura: Bloom in Summer and Rosanna: Chic Ocean", "The FIGHT! ARK RANGER! mini game and the 14-day ARK RANGER THE MOVIE login event", "BOOM! THE GHOST! joins the Archives", "New boss: Annihilio", "Union Raid from 12 to 18 June and Solo Raid from 18 to 25 June"],
    },
  },
  {
    waktu: "2026-05-28T06:11:00Z", besar: true, kode: [], url: A + "1509438865985900564", gambar: seni("spice", "BITTER SPICE"),
    id: ["BITTER SPICE", "Sesudah Anis pergi, Prika dan Mint meneruskan T.T. STAR berdua. Comeback sudah dekat, tapi lagu barunya belum jadi."],
    en: ["BITTER SPICE", "With Anis gone, Prika and Mint carry on as T.T. STAR. Their comeback is close, and the new song is nowhere near finished."],
    rincian: {
      id: ["SSR baru: Prika (Water, Supporter, Sniper Rifle) sampai 11 Juni", "Kostum Prika: Cool Paprika", "OVER THE HORIZON masuk Archives", "Login 7 hari TWINKLE GREEN STAR", "Solo Raid 28 Mei sampai 4 Juni"],
      en: ["New SSR: Prika (Water, Supporter, Sniper Rifle) until 11 June", "The Prika costume Cool Paprika", "OVER THE HORIZON joins the Archives", "The 7-day TWINKLE GREEN STAR login event", "Solo Raid from 28 May to 4 June"],
    },
  },
  {
    waktu: "2026-05-14T11:20:00Z", besar: true, kode: [], url: A + "1504443291179946044", gambar: seni("bside", "B-SIDE IDOL"),
    id: ["B-SIDE IDOL", "Mint memikat seluruh Ark, sampai muncul seorang pria yang sama sekali tidak terkesan."],
    en: ["B-SIDE IDOL", "Mint has the whole Ark under her spell, until a man turns up who is not impressed at all."],
    rincian: {
      id: ["SSR baru: Mint (Iron, Supporter, Rocket Launcher) sampai 4 Juni", "Kolaborasi Stellar Blade kembali: EVE dan Raven 21 Mei sampai 11 Juni", "SR gratis Lily lewat MEMORIES TELLER, yang kini masuk Archives", "Login 7 hari BACK STAGE GIFT", "Union Raid 15 sampai 21 Mei"],
      en: ["New SSR: Mint (Iron, Supporter, Rocket Launcher) until 4 June", "The Stellar Blade collab returns: EVE and Raven from 21 May to 11 June", "Free SR Lily through MEMORIES TELLER, which is now in the Archives", "The 7-day BACK STAGE GIFT login event", "Union Raid from 15 to 21 May"],
    },
  },
  {
    waktu: "2026-04-22T22:10:00Z", besar: true, url: A + "1496634411964305528", gambar: seni("star", "3.5th Anniversary STAR ANIS"),
    kode: ["ProtectArkStar", "CheerForAnis", "3andhalfwithCommander", "EncounterOnceMore", "CommanderLoveTrial", "ANISIDOLNIGHT", "AnisSeoulTower04", "ANISISBACK", "TTSTARINLONDON", "NIKKE1250DAYSOLD"],
    id: ["STAR ANIS (3.5th Anniversary)", "Anis memilih jadi bintang pop, dan membentuk T.T. STAR bersama Mint dan Prika. Main Story berlanjut ke Chapter 45 dan 46."],
    en: ["STAR ANIS (3.5th Anniversary)", "Anis chooses to become a pop star and forms T.T. STAR with Mint and Prika. The Main Story moves on to Chapters 45 and 46."],
    rincian: {
      id: ["SSR Overspec baru: Anis: Star (Electric, Rocket Launcher) sampai 14 Mei", "SSR Overspec baru: Neon: Vision Eye (Electric, Rocket Launcher) 30 April sampai 21 Mei", "SSR gratis: Avistar (Electric, Supporter, Machine Gun)", "Game ritme permanen TRACING THE STARS", "LORD, FOR JUSTICE masuk Archives", "Login 14 hari STAR NIGHT dan bos baru Egovista"],
      en: ["New Overspec SSR: Anis: Star (Electric, Rocket Launcher) until 14 May", "New Overspec SSR: Neon: Vision Eye (Electric, Rocket Launcher) from 30 April to 21 May", "Free SSR: Avistar (Electric, Supporter, Machine Gun)", "TRACING THE STARS, a permanent rhythm game", "LORD, FOR JUSTICE joins the Archives", "The 14-day STAR NIGHT login event and the new boss Egovista"],
    },
  },
  {
    waktu: "2026-04-09T06:15:00Z", besar: true, kode: [], url: A + "1491682960678584511", gambar: seni("good", "GOOD WORLD"),
    id: ["GOOD WORLD", "Commander tertidur di bangku taman karena kelelahan, lalu terbangun oleh tangis anak kecil dan bertemu Nikke berbaju putih."],
    en: ["GOOD WORLD", "Exhausted, the Commander falls asleep on a park bench, wakes to a child crying, and meets a Nikke dressed in white."],
    rincian: {
      id: ["SSR baru: Snow Crane (Water, Defender, Sniper Rifle) sampai 22 April", "GODDESS FALL masuk Archives", "Login 7 hari GOOD ATTENDANCE", "Union Raid 10 sampai 16 April", "Kostum yang kembali untuk Drake, Liter, Exia, dan Biscuit"],
      en: ["New SSR: Snow Crane (Water, Defender, Sniper Rifle) until 22 April", "GODDESS FALL joins the Archives", "The 7-day GOOD ATTENDANCE login event", "Union Raid from 10 to 16 April", "Returning costumes for Drake, Liter, Exia and Biscuit"],
    },
  },
  {
    waktu: "2026-03-19T09:04:00Z", besar: true, kode: [], url: A + "1484115331394961411", gambar: seni("love", "2X2 LOVE"),
    id: ["2X2 LOVE", "Commander membantu memperbaiki citra M.M.R. Vocational School, bersama Arcana dan Privaty. Ceritanya dimainkan seperti dating sim."],
    en: ["2X2 LOVE", "The Commander helps M.M.R. Vocational School with its public image, alongside Arcana and Privaty. The story plays like a dating sim."],
    rincian: {
      id: ["SSR baru: Arcana: Fortune Mate (Fire, Attacker, Shotgun) sampai 9 April", "Kostum baru untuk Privaty, Vesti: Tactical Upgrade, dan Viper", "Login 14 hari LOVE DIARY, dan login 21 hari CHEER UP SPRING! berhadiah kostum Clay", "Solo Raid 20 sampai 27 Maret"],
      en: ["New SSR: Arcana: Fortune Mate (Fire, Attacker, Shotgun) until 9 April", "New costumes for Privaty, Vesti: Tactical Upgrade and Viper", "The 14-day LOVE DIARY login event, and the 21-day CHEER UP SPRING! event with a Clay costume", "Solo Raid from 20 to 27 March"],
    },
  },
  {
    waktu: "2026-03-05T06:13:00Z", besar: true, kode: [], url: A + "1478998943739416636", gambar: seni("heaven", "ENTER HEAVEN"),
    id: ["ENTER HEAVEN", "Pesan dari sisa Heavenly Ascension muncul di Outer Rim, dan Central Government mulai meragukan E.H."],
    en: ["ENTER HEAVEN", "Messages from a suspected remnant of Heavenly Ascension appear in the Outer Rim, and the Central Government starts to doubt E.H."],
    rincian: {
      id: ["SSR baru: E.H. (Wind, Attacker, SMG) sampai 19 Maret", "WISDOM SPRING masuk Archives", "Login 7 hari DAYS OF REDEMPTION", "Union Raid 6 sampai 12 Maret"],
      en: ["New SSR: E.H. (Wind, Attacker, SMG) until 19 March", "WISDOM SPRING joins the Archives", "The 7-day DAYS OF REDEMPTION login event", "Union Raid from 6 to 12 March"],
    },
  },
  {
    waktu: "2026-02-11T22:08:00Z", besar: true, kode: ["MILLIONCOMMANDERS"], url: A + "1471266552266625125",
    id: ["LIE CAUSE RECOIL (kolaborasi Lycoris Recoil)", "Kolaborasi dengan Lycoris Recoil, bersama Main Story Chapter 43 dan 44."],
    en: ["LIE CAUSE RECOIL (Lycoris Recoil collab)", "A collaboration with Lycoris Recoil, alongside Main Story Chapters 43 and 44."],
    rincian: {
      id: ["SSR kolaborasi: Chisato Nishikigi sampai 12 Maret, dan Takina Inoue 19 Februari sampai 12 Maret", "SR gratis: Kurumi", "Mini game LYCO RECO BEATS dan login 14 hari LYCO RECO MENU", "Favorite Item baru untuk Privaty, Moran, Zwei, dan Centi", "SECRET GARDEN masuk Archives", "Bos baru Altruia"],
      en: ["Collab SSRs: Chisato Nishikigi until 12 March, and Takina Inoue from 19 February to 12 March", "Free SR: Kurumi", "The LYCO RECO BEATS mini game and the 14-day LYCO RECO MENU login event", "New Favorite Items for Privaty, Moran, Zwei and Centi", "SECRET GARDEN joins the Archives", "New boss: Altruia"],
    },
  },
  {
    waktu: "2026-01-29T09:07:00Z", besar: true, kode: [], url: A + "1466358998570762272", gambar: seni("maid", "FATAL MAID"),
    id: ["FATAL MAID", "Velvet masih canggung di Maid Cafe. Saat kafenya jadi incaran, Cocoa menjalankan operasi rahasia."],
    en: ["FATAL MAID", "Velvet still struggles to fit in at the Maid Cafe. When it becomes a target, Cocoa launches a secret operation."],
    rincian: {
      id: ["SSR baru: Velvet (Wind, Supporter, Sniper Rifle) sampai 11 Februari", "ROMANTIC VALENTINE masuk Archives", "Login 7 hari MAID CAFE STAMP", "Union Raid 30 Januari sampai 5 Februari"],
      en: ["New SSR: Velvet (Wind, Supporter, Sniper Rifle) until 11 February", "ROMANTIC VALENTINE joins the Archives", "The 7-day MAID CAFE STAMP login event", "Union Raid from 30 January to 5 February"],
    },
  },
  {
    waktu: "2026-01-15T06:11:00Z", besar: true, kode: [], url: A + "1461241384962101311", gambar: seni("sin", "SIN EDITOR"),
    id: ["SIN EDITOR", "Ada yang janggal di laporan media Ark, jadi Commander mencari jawabannya di perpustakaan yang menyimpan semua catatan Ark."],
    en: ["SIN EDITOR", "Something is off about the Ark's media reports, so the Commander looks for answers in the library that keeps all of its records."],
    rincian: {
      id: ["SSR baru: Label (Iron, Defender, Assault Rifle) sampai 29 Januari", "OUT OF UNIFORM dan NONSENSE RED masuk Archives", "Login 7 hari PARANOID DAYS", "Coordinated Operation melawan Land Eater 16 sampai 18 Januari"],
      en: ["New SSR: Label (Iron, Defender, Assault Rifle) until 29 January", "OUT OF UNIFORM and NONSENSE RED join the Archives", "The 7-day PARANOID DAYS login event", "Coordinated Operation against Land Eater from 16 to 18 January"],
    },
  },
  {
    waktu: "2025-12-30T09:11:00Z", besar: true, kode: ["2026EATBETTER", "2026LETSDANCE", "2026WORKHARDER", "2026KEEPTACTICAL", "2026HAPPYNEWYEAR"], url: A + "1455488337690230913", gambar: seni("guardian", "ARK GUARDIAN"),
    id: ["ARK GUARDIAN", "Event Tahun Baru tentang Snow White, dari hangatnya ladang bunga sampai kejamnya medan perang."],
    en: ["ARK GUARDIAN", "The New Year event about Snow White, from the warmth of the flower fields to the cruelty of the battlefield."],
    rincian: {
      id: ["SSR Pilgrim baru: Snow White: Heavy Arms (Water, Attacker, Sniper Rifle) 1 sampai 22 Januari", "Kembali: Rapi: Red Hood 1 sampai 22 Januari", "FOOTSTEPS, WALK, RUN masuk Archives", "Login 14 hari UNTIL CLOSE", "Union Raid 2 sampai 8 Januari dan Solo Raid 8 sampai 15 Januari"],
      en: ["New Pilgrim SSR: Snow White: Heavy Arms (Water, Attacker, Sniper Rifle) from 1 to 22 January", "Returning: Rapi: Red Hood from 1 to 22 January", "FOOTSTEPS, WALK, RUN joins the Archives", "The 14-day UNTIL CLOSE login event", "Union Raid from 2 to 8 January and Solo Raid from 8 to 15 January"],
    },
  },
  {
    waktu: "2025-12-04T09:05:00Z", besar: true, kode: [], url: A + "1446064792585502750", gambar: seni("terminus", "TERMINUS TICKET"),
    id: ["TERMINUS TICKET", "Nora akhirnya naik AZX ke permukaan. Saat rencananya berantakan, Diesel dan Brid mengubah rute ke Final Stop."],
    en: ["TERMINUS TICKET", "Nora finally boards the AZX to the surface. When things go wrong, Diesel and Brid reroute to the Final Stop."],
    rincian: {
      id: ["SSR limited baru: Diesel: Winter Sweets 4 sampai 25 Desember, dan Brid: Silent Track 11 sampai 31 Desember", "Kembali: Maiden: Ice Rose dan Guillotine: Winter Slayer sampai 25 Desember", "Mini game AZX SERVICE TIME dan login 21 hari TRAIN PAMPHLET", "ICE DRAGON SAGA masuk Archives"],
      en: ["New limited SSRs: Diesel: Winter Sweets from 4 to 25 December, and Brid: Silent Track from 11 to 31 December", "Returning: Maiden: Ice Rose and Guillotine: Winter Slayer until 25 December", "The AZX SERVICE TIME mini game and the 21-day TRAIN PAMPHLET login event", "ICE DRAGON SAGA joins the Archives"],
    },
  },
  {
    waktu: "2025-11-20T06:10:00Z", besar: true, kode: [], url: A + "1440947428558901279", gambar: seni("blank", "BLANK TICKET"),
    id: ["BLANK TICKET", "Soline menemukan Nora, perempuan tua yang duduk di AZX tanpa izin dan menolak turun."],
    en: ["BLANK TICKET", "Soline finds Nora, an old woman who has taken a seat on the AZX without permission and refuses to leave."],
    rincian: {
      id: ["SSR baru: Soline: Frost Ticket (Water, Supporter, Shotgun) sampai 4 Desember", "LIFE AGAIN masuk Archives", "Login 7 hari TICKET CHECK", "Coordinated Operation melawan Land Eater"],
      en: ["New SSR: Soline: Frost Ticket (Water, Supporter, Shotgun) until 4 December", "LIFE AGAIN joins the Archives", "The 7-day TICKET CHECK login event", "Coordinated Operation against Land Eater"],
    },
  },
  {
    waktu: "2025-10-29T22:04:00Z", besar: true, url: A + "1433215061488304149", gambar: seni("fall", "3rd Anniversary GODDESS FALL"),
    kode: ["3YEARSWITHCOMMANDER", "IAMNAYUTA", "PUNYQUEEN", "GODDESSASSEMBLE", "THXFOR980000", "3YEARSWITHNIKKE", "NIKKEASSEMBLE3RD", "thxfor990000"],
    id: ["GODDESS FALL (3rd Anniversary)", "The Queen, akar dari semuanya, turun ke Eden."],
    en: ["GODDESS FALL (3rd Anniversary)", "The Queen, the root cause of everything, descends upon Eden."],
    rincian: {
      id: ["SSR Pilgrim baru: Nayuta (Wind, Supporter, SMG) sampai 20 November", "SSR Pilgrim baru: Liberalio (Wind, Attacker, Sniper Rifle) 6 sampai 27 November", "SSR gratis: Chime (Iron, Supporter, SMG)", "Pilgrim Selective Recruitment: Dorothy, Red Hood, dan Modernia", "Mini game REBUILD: EDEN dan login 14 hari ROUTE OF QUEEN", "PHANTOM THIEF VS DETECTIVE masuk Archives", "Solo Raid 13 sampai 20 November"],
      en: ["New Pilgrim SSR: Nayuta (Wind, Supporter, SMG) until 20 November", "New Pilgrim SSR: Liberalio (Wind, Attacker, Sniper Rifle) from 6 to 27 November", "Free SSR: Chime (Iron, Supporter, SMG)", "Pilgrim Selective Recruitment: Dorothy, Red Hood and Modernia", "The REBUILD: EDEN mini game and the 14-day ROUTE OF QUEEN login event", "PHANTOM THIEF VS DETECTIVE joins the Archives", "Solo Raid from 13 to 20 November"],
    },
  },
];
const tayang = (u) => Date.parse(u.waktu) <= Date.now();
const utas = (id) => `https://discord.com/channels/946719263866101821/${id}`;

export default {
  halaman: {
    topik: t("Jadwal, Aturan Recruit & Synchro", "Schedule, Recruit Rules & Synchro"),
    update: t(
      "Isi tiap versi NIKKE sejak 3rd Anniversary, dengan Nikke baru, banner yang kembali, event, dan kode livestream-nya.",
      "What came with every NIKKE version since the 3rd Anniversary, with new Nikkes, returning banners, events and livestream codes.",
    ),
    panduan: t(
      "Jadwal event NIKKE, kapan kode baru keluar, aturan Recruit dan Mileage, tembok level 160, dan Anomaly Interception.",
      "The NIKKE event schedule, when new codes appear, Recruit and Mileage rules, the level 160 wall, and Anomaly Interception.",
    ),
  },
  diperbarui: "2026-12-31T15:57:00Z",
  revisi: [
    { waktu: "2026-12-31T15:57:00Z", di: ["panduan"], id: "Ditambah: jadwal versi FAIRY TALE'S END, dengan banner, event cerita, dan Raid Rush.", en: "Added: the schedule for the FAIRY TALE'S END version, with its banners, story event and Raid Rush." },
    { waktu: "2026-12-31T15:57:00Z", di: ["update"], id: "Ditambah: isi versi FAIRY TALE'S END yang rilis 31 Desember.", en: "Added: what came with the FAIRY TALE'S END version, released on 31 December." },
    { waktu: "2026-12-30T05:25:00Z", di: ["panduan"], id: "Ditambah: Snow White: Heavy Arms dipastikan kembali di New Year's Special Recruit, bersama enam kostum limited, sampai 22 Januari.", en: "Added: Snow White: Heavy Arms is confirmed to return in the New Year's Special Recruit, along with six limited costumes, until 22 January." },
    { waktu: "2026-12-28T09:24:00Z", di: ["update"], id: "Ditambah: jam maintenance 31 Desember, hadiah mail Tahun Baru tiap hari, dan update PC Launcher.", en: "Added: the 31 December maintenance hours, the daily New Year mail gifts, and the PC Launcher update." },
  ],
  gambarAtas: { src: "/assets/catatan/nikke-atas.webp", besar: "/assets/catatan/nikke-atas-1200.webp", lebar: 768, tinggi: 432 },
  gambarMilik: "SHIFT UP",
  ringkas: t(
    "GODDESS OF VICTORY: NIKKE adalah RPG tembak-menembak dari SHIFT UP, dibuka 4 November 2022. Versi baru datang tiap dua sampai tiga minggu, dan yang sekarang adalah FAIRY TALE'S END. Kode paling berharga keluar dari livestream besar, dan livestream Tahun Baru 27 Desember memberi lima kode baru.",
    "GODDESS OF VICTORY: NIKKE is a shooter RPG by SHIFT UP that launched on 4 November 2022. A new version arrives every two to three weeks, and the current one is FAIRY TALE'S END. The most valuable codes come from the big livestreams, and the New Year stream on 27 December gave five new ones.",
  ),
  mendatang: [
    {
      sampai: "2027-01-03T14:59:00Z",
      id: ["Voting Players' Choice Award sampai 3 Januari", "Pilih karya favoritmu di 4th Anniversary Global Creator Contest dan dapatkan Recruit Voucher. Selesai pukul 21.59 WIB. Tautan voting-nya ada di thread postingan X resmi NIKKE."],
      en: ["Players' Choice Award voting ends on 3 January", "Vote for your favorite entries in the 4th Anniversary Global Creator Contest to get Recruit Vouchers. It closes at 23:59 (UTC+9). The voting link is in the thread of NIKKE's official X post."],
    },
    {
      sampai: "2027-01-04T19:59:00Z",
      id: ["Login COZY ROZY X-MAS sampai 5 Januari", "Selesai pukul 02.59 WIB. Hadiahnya termasuk kostum Anchor: Innocent Maid, Squishy Muffler."],
      en: ["The COZY ROZY X-MAS login event ends on 5 January", "It closes at 04:59 (UTC+9). Rewards include the Anchor: Innocent Maid costume Squishy Muffler."],
    },
    {
      sampai: "2027-01-20T19:59:00Z",
      id: ["FAIRY TALE'S END, 31 Desember sampai 21 Januari", "Event cerita Tahun Baru dengan Dorothy: Goddess, dibuka sesudah maintenance 31 Desember dan selesai pukul 02.59 WIB."],
      en: ["FAIRY TALE'S END, 31 December to 21 January", "The New Year story event with Dorothy: Goddess opens after maintenance on 31 December and closes at 04:59 (UTC+9)."],
    },
    {
      sampai: "2027-01-21T19:59:00Z",
      id: ["Snow White: Heavy Arms kembali, 31 Desember sampai 22 Januari", "Rerun di New Year's Special Recruit, dibuka 31 Desember pukul 22.00 WIB dan selesai 22 Januari pukul 02.59 WIB. Enam kostum limited kembali di waktu yang sama: Helm - Chandelier, Dolla - Dark Rose, Zwei - First Festa, Ein - Handmade Festa, Quency: Escape Queen - Masquerade Swan, dan Emma: Tactical Upgrade - Secret Therapy."],
      en: ["Snow White: Heavy Arms returns, 1 to 22 January", "A rerun in the New Year's Special Recruit. It opens on 1 January at 00:00 and closes on 22 January at 04:59 (UTC+9). Six limited costumes return for the same period: Helm - Chandelier, Dolla - Dark Rose, Zwei - First Festa, Ein - Handmade Festa, Quency: Escape Queen - Masquerade Swan and Emma: Tactical Upgrade - Secret Therapy."],
    },
    {
      sampai: "2027-01-27T19:59:00Z",
      id: ["Raid Rush, 31 Desember sampai 28 Januari", "Mode yang merangkum setahun pertarungan Solo Raid, dengan kesulitan Challenge. Dibuka sesudah maintenance 31 Desember dan selesai pukul 02.59 WIB. Cukup login selama event untuk mendapat Gems dan development material."],
      en: ["Raid Rush, 31 December to 28 January", "A mode that wraps up a year of Solo Raid battles, on Challenge difficulty. It opens after maintenance on 31 December and closes at 04:59 (UTC+9). Just logging in during the event gives Gems and development materials."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Tukarkan di blablalink.com/cdk, atau dari game lewat Notices di kanan atas Lobby, lalu CD-Key Redemption Portal. Satu kode cuma bisa dipakai sekali per akun. Kode livestream biasanya berlaku sekitar satu bulan, sedangkan kode kecil dari media sosial sering tidak punya tanggal akhir.",
    "Redeem at blablalink.com/cdk, or from the game through Notices at the top right of the Lobby, then CD-Key Redemption Portal. Each code works once per account. Livestream codes usually last about a month, while small social media codes often have no end date.",
  ),
  // Halaman /karakter/ (lib/halaman-game.mjs).
  karakter: {
    topik: t("Class, Code, Burst & Riwayat Banner", "Class, Code, Burst & Banner History"),
    ket: t(
      "Semua 210 Nikke yang bisa dimainkan: rarity, Code, Class, Burst, senjata, Squad, dan tanggal rilisnya, plus riwayat banner sejak 3rd Anniversary.",
      "All 210 playable Nikkes with their rarity, Code, Class, Burst, weapon, Squad and release date, plus banner history since the 3rd Anniversary.",
    ),
    tabel: [
      {
        judul: t("Semua Nikke", "Every Nikke"),
        ket: t(
          "SSR di atas, dari yang terbaru, lalu SR dan R. Burst menunjukkan tahap Burst Skill-nya, dan All berarti bisa di tahap mana saja. Overspec adalah versi khusus yang dihitung bersama Pilgrim. Abnormal adalah karakter kolaborasi, yang cuma ada selama kolaborasinya.",
          "SSRs come first, newest at the top, then SR and R. Burst is the stage of their Burst Skill, and All means any stage. Overspec units are special versions grouped with Pilgrims. Abnormal marks collab characters, who are only available during their collab.",
        ),
        kolom: { id: ["Nikke", "Rarity", "Code", "Class", "Burst", "Senjata", "Manufacturer", "Squad", "Rilis"], en: ["Nikke", "Rarity", "Code", "Class", "Burst", "Weapon", "Manufacturer", "Squad", "Released"] },
        data: { id: karakter("id"), en: karakter("en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Riwayat banner sejak 3rd Anniversary", "Banner history since the 3rd Anniversary"),
        ket: t(
          "Dari pengumuman resminya. Tanggalnya UTC+9. Banner pilihan (Pilgrim Selective dan Limited Select Recruit) membuatmu memilih sendiri Nikke yang jadi target.",
          "From the official notices. Dates are in UTC+9. Selective banners (Pilgrim Selective and Limited Select Recruit) let you choose which Nikke to aim for.",
        ),
        kolom: { id: ["Nikke", "Versi", "Mulai", "Selesai", "Jenis"], en: ["Nikke", "Version", "Start", "End", "Type"] },
        data: { id: banner("id"), en: banner("en") }, ikon: { url: potret, kolom: [0] },
      },
    ],
    sumber: {
      url: "https://discord.gg/nikke-en",
      id: ["Data karakter dari wiki komunitasnya, dan tanggal banner dari pengumuman di", "Discord resmi NIKKE"],
      en: ["Character data comes from the community wiki, and banner dates from the announcements on the", "official NIKKE Discord"],
    },
  },
  angka: [
    {
      judul: t("Jadwal versi sekarang", "Current version schedule"),
      ket: t("FAIRY TALE'S END, dari pengumuman resminya. Jam sudah dalam WIB.", "FAIRY TALE'S END, from the official notices. Times are in UTC+9."),
      baris: [
        { nama: "FAIRY TALE'S END", id: "Event cerita, sampai 21 Januari, 02.59.", en: "Story event, until 21 January, 04:59." },
        { nama: "Dorothy: Goddess", id: "SSR baru, Pick Up Recruitment-nya sudah dibuka.", en: "New SSR, and her Pick Up Recruitment is open." },
        { nama: "Snow White: Heavy Arms", id: "Kembali 31 Desember, 22.00 sampai 22 Januari, 02.59.", en: "Rerun from 1 January, 00:00 to 22 January, 04:59." },
        { nama: "Dorothy: Goddess - Goddess of Victory", id: "Kostum di Costume Gacha, 31 Desember, 22.00 sampai 22 Januari, 02.59.", en: "Costume in the Costume Gacha, 1 January, 00:00 to 22 January, 04:59." },
        { nama: "Raid Rush", id: "Sampai 28 Januari, 02.59.", en: "Until 28 January, 04:59." },
        { nama: "COZY ROZY X-MAS", id: "Login 21 hari, sampai 5 Januari, 02.59.", en: "21-day login event, until 5 January, 04:59." },
        { nama: "Players' Choice Award", id: "Voting berhadiah Recruit Voucher, sampai 3 Januari, 21.59.", en: "Vote for Recruit Vouchers, until 3 January, 23:59." },
        { nama: "NIKKE Creator Festival", id: "Untuk kreator, sampai 20 Januari, 21.59.", en: "For creators, until 20 January, 23:59." },
      ],
    },
    {
      judul: t("Kapan kode baru keluar", "When new codes appear"),
      ket: t("Dari 290 kode di Discord resminya sejak 2022.", "From the 290 codes posted on the official Discord since 2022."),
      baris: [
        { nama: t("Livestream anniversary", "Anniversary livestreams"), id: "Akhir April dan akhir Oktober, beberapa hari sebelum versinya rilis. Livestream 24 Oktober 2026 memberi lima kode, termasuk FORGETMENOT dengan Recruit Voucher ×10.", en: "Late April and late October, a few days before the version launches. The 24 October 2026 stream gave five codes, including FORGETMENOT with Recruit Voucher ×10." },
        { nama: t("Livestream Tahun Baru", "New Year livestream"), id: "Livestream 29 Desember 2025 memberi lima kode, dan empat di antaranya berisi Advanced Recruit Voucher ×2. Livestream 27 Desember 2026 memberi lima kode, semuanya dengan voucher yang sama, berlaku sampai 27 Januari 2027.", en: "The 29 December 2025 stream gave five codes, and four of them held Advanced Recruit Voucher ×2. The 27 December 2026 stream gave five codes, all with the same vouchers, valid until 27 January 2027." },
        { nama: t("Livestream musim panas", "Summer livestream"), id: "WAVETOYOU2026 pada 27 Juni 2026, dengan Advanced Recruit Voucher ×10.", en: "WAVETOYOU2026 on 27 June 2026, with Advanced Recruit Voucher ×10." },
        { nama: t("Masa berlaku", "How long they last"), id: "Kode livestream berlaku sekitar 25 sampai 42 hari.", en: "Livestream codes last about 25 to 42 days." },
        { nama: t("Acara dan media sosial", "Events and social media"), id: "Kode kecil tanpa tanggal akhir, biasanya Gem ×100 atau Ultra Boost Module ×20.", en: "Small codes with no end date, usually Gem ×100 or Ultra Boost Module ×20." },
      ],
    },
    {
      judul: t("Jenis Recruit dan Mileage", "Recruit types and Mileage"),
      ket: t("Dari pengumuman resmi dan panduan pemain di Discord resminya, terakhir diperbarui November 2026.", "From official notices and a player guide on the official Discord, last updated in November 2026."),
      baris: [
        { nama: "Ordinary Recruit", id: "Banner standar dengan Wishlist, memakai Recruit Voucher. Tiap Recruit memberi 1 Silver Mileage.", en: "The standard banner with a Wishlist, using Recruit Vouchers. Each Recruit gives 1 Silver Mileage." },
        { nama: "Pick Up Recruit", id: "Banner Nikke baru, memakai Advanced Recruit Voucher. Peluang Nikke bannernya 2%, dan tiap Recruit memberi 1 Gold Mileage.", en: "The new Nikke banner, using Advanced Recruit Vouchers. The featured Nikke has a 2% rate, and each Recruit gives 1 Gold Mileage." },
        { nama: t("Banner Pilgrim dan Overspec", "Pilgrim and Overspec banners"), id: "Peluangnya 1%, jadi sekitar 63% setelah 100 Recruit.", en: "The rate is 1%, which works out to about 63% after 100 Recruits." },
        { nama: t("Sesudah bannernya selesai", "After the banner ends"), id: "Nikke biasa masuk Ordinary Recruit. Nikke limited musiman tidak, dan juga tidak ada di Mileage Shop atau dari Mold.", en: "Regular Nikkes join Ordinary Recruit. Seasonal limited ones do not, and they are not in the Mileage Shop or from Molds either." },
        { nama: "Gold Mileage", id: "200 tiket ditukar 1 salinan Nikke yang sedang jadi banner, jadi pemain lama menyarankan menabungnya untuk Pilgrim.", en: "200 tickets buy 1 copy of the currently featured Nikke, so veteran players suggest saving them for Pilgrims." },
        { nama: "Silver Mileage", id: "200 tiket ditukar 1 Spare Body dari pilihan yang berganti-ganti.", en: "200 tickets buy 1 Spare Body from a rotating selection." },
        { nama: "Recruitment Benefits", id: "Bonus di sebagian banner Pilgrim: tiap 720 Recruit memberi 100 Recruit gratis.", en: "A bonus on some Pilgrim banners: every 720 Recruits gives 100 free Recruits." },
        { nama: "Wishlist", id: "Lima Nikke dari tiap Manufacturer, total 20. Cuma berlaku di Ordinary Recruit.", en: "Five Nikkes per Manufacturer, 20 in total. It only applies to Ordinary Recruit." },
      ],
    },
    {
      judul: t("Kapan Nikke limited kembali", "When limited Nikkes return"),
      ket: t("Pola dari banner sebelumnya, bukan janji resmi.", "A pattern from past banners, not an official promise."),
      baris: [
        { nama: t("Musim dingin", "Winter"), id: "Kembali sekali di musim dingin berikutnya, seperti Diesel: Winter Sweets dan Brid: Silent Track pada Desember 2026.", en: "They return once the following winter, like Diesel: Winter Sweets and Brid: Silent Track in December 2026." },
        { nama: t("Musim panas", "Summer"), id: "Kembali sekali di musim panas berikutnya, seperti Dorothy: Serendipity dan Elegg: Boom and Shock pada Juli 2026.", en: "They return once the following summer, like Dorothy: Serendipity and Elegg: Boom and Shock in July 2026." },
        { nama: t("Tahun Baru", "New Year"), id: "Kembali di Tahun Baru berikutnya. Rapi: Red Hood kembali 1 sampai 22 Januari 2026, dan Snow White: Heavy Arms 1 sampai 22 Januari 2027 (UTC+9).", en: "They return the following New Year. Rapi: Red Hood came back from 1 to 22 January 2026, and Snow White: Heavy Arms returns from 1 to 22 January 2027 (UTC+9)." },
        { nama: "Limited Select Recruit", id: "Tempat Nikke limited yang lebih lama. Versi musim panas ada pada Juni 2026, dan versi musim dingin pada September 2026.", en: "Where older limited Nikkes come back. The summer ones were in June 2026, and the winter ones in September 2026." },
      ],
    },
    {
      judul: t("Synchro Device dan tembok level 160", "Synchro Device and the level 160 wall"),
      ket: t("Dari panduan pemula Alcor Zeta di Discord resminya.", "From Alcor Zeta's beginner guide on the official Discord."),
      baris: [
        { nama: "Synchro Device", id: "Terbuka di stage 4-15. Nikke yang dipasang ikut level terendah dari lima Nikke tertinggimu, jadi cukup naikkan lima Nikke.", en: "Opens at stage 4-15. Nikkes placed in it match the lowest of your five highest levels, so you only need to level five." },
        { nama: t("Jumlah slot", "Number of slots"), id: "Mulai dari 25, maksimal 50.", en: "Starts at 25, up to 50." },
        { nama: "Level 160", id: "Untuk lewat, kamu butuh lima SSR dengan Limit Break penuh (3 bintang).", en: "To pass it you need five SSRs at full Limit Break (3 stars)." },
        { nama: t("SSR gratis", "Free SSRs"), id: "Privaty dari misi Day by Day, lalu Alice dari Alice's Diary.", en: "Privaty from the Day by Day missions, then Alice from Alice's Diary." },
        { nama: "Bonus Recruit", id: "100 poin ditukar Liter, Tia, Naga, Helm, atau Alice, maksimal 10 kali.", en: "100 points buy Liter, Tia, Naga, Helm or Alice, up to 10 times." },
        { nama: "Social Point", id: "Kirim dan terima sampai 30 poin sehari dari teman, cukup untuk 3 Recruit.", en: "Send and receive up to 30 points a day with friends, enough for 3 Recruits." },
        { nama: "Level 200", id: "Nikke yang sudah level 200 tidak bisa di-reset, jadi pilih lima yang memang kamu pakai.", en: "A Nikke at level 200 can no longer be reset, so pick five you really use." },
      ],
    },
    {
      judul: t("Anomaly Interception", "Anomaly Interception"),
      ket: t("Terbuka sesudah bos Chapter 22, minimal 100.000 Combat Power, dan jatahnya sama dengan Interception EX. Dari panduan Retro di Discord resminya.", "Opens after the Chapter 22 boss, needs at least 100,000 Combat Power, and shares its attempts with Interception EX. From Retro's guide on the official Discord."),
      baris: [
        { nama: "Kraken", id: "Custom Module untuk Overload. Tidak memberi T9 Manufacturer Equipment. 100 pecahan ditukar 1 Custom Module.", en: "Custom Modules for Overload. It gives no T9 Manufacturer Equipment. 100 shards make 1 Custom Module." },
        { nama: "Ultra", id: "T9 Manufacturer Equipment bagian kepala.", en: "T9 Manufacturer Equipment for the head." },
        { nama: "Mirror Container", id: "T9 Manufacturer Equipment bagian lengan.", en: "T9 Manufacturer Equipment for the arms." },
        { nama: "Harvester", id: "T9 Manufacturer Equipment bagian kaki.", en: "T9 Manufacturer Equipment for the legs." },
        { nama: "Indivilia", id: "T9 Manufacturer Equipment bagian badan.", en: "T9 Manufacturer Equipment for the torso." },
        { nama: "Manufacturer Arms", id: "Dari semua bos selain Kraken. 200 buah ditukar 1 T9 Manufacturer Equipment acak.", en: "From every boss except Kraken. 200 of them make 1 random T9 Manufacturer Equipment." },
        { nama: t("Tingkat hadiah", "Reward stages"), id: "Hadiah naik tiap stage. Peluang Custom Module naik banyak di stage 3 dan 6.", en: "Rewards rise with each stage. Custom Module odds jump at stages 3 and 6." },
      ],
    },
    {
      judul: t("Overload", "Overload"),
      ket: t("Dari panduan fury_1404 di Discord resminya. Prioritasnya pendapat pemain.", "From fury_1404's guide on the official Discord. The priorities are player opinion."),
      baris: [
        { nama: t("Syarat", "Requirements"), id: "T9 Manufacturer Equipment di level 5, plus Custom Module.", en: "T9 Manufacturer Equipment at level 5, plus Custom Modules." },
        { nama: t("Peluang efek per slot", "Effect chance per slot"), id: "Slot 1 selalu dapat, slot 2 50%, dan slot 3 30%.", en: "Slot 1 always gets one, slot 2 has 50%, and slot 3 has 30%." },
        { nama: t("Tingkat efek", "Effect tiers"), id: "Dari 1 sampai 15. Yang terbaik, 15, ditandai hitam.", en: "From 1 to 15. The best, 15, is shown in black." },
        { nama: t("Untuk Attacker", "For Attackers"), id: "Kejar 4 baris Element Damage dulu, lalu 1 sampai 2 baris Max Ammunition Capacity, sisanya ATK.", en: "Aim for 4 lines of Element Damage first, then 1 to 2 of Max Ammunition Capacity, and ATK for the rest." },
        { nama: "Reset Attributes", id: "Kalau jenis efeknya sudah pas, pakai Reset Attributes untuk mengacak angkanya saja.", en: "Once you have the right effects, use Reset Attributes to reroll only their values." },
      ],
    },
    {
      judul: t("Setelan pertarungan", "Battle settings"),
      ket: t("Saran mooey di Discord resminya, untuk PvE.", "Suggestions by mooey on the official Discord, for PvE."),
      baris: [
        { nama: "Min Firing Rounds Adjustment", id: "Nyalakan kalau FPS-mu rendah, di Settings, Battle.", en: "Turn it on if your frame rate is low, under Settings, Battle." },
        { nama: "Skill Cutscene", id: "Pilih Simple supaya pertarungan tidak terpotong.", en: "Set it to Simple so cutscenes do not interrupt the fight." },
        { nama: "Attention When Target Appears, Screen Shaking & Blur", id: "Matikan keduanya.", en: "Turn both off." },
        { nama: "Mark Off-Screen Targets", id: "Nyalakan.", en: "Turn it on." },
        { nama: t("Warna tanda tembakan", "Hit marker colours"), id: "Merah berarti kena core, biru berarti dapat bonus jarak, dan abu-abu berarti tanpa bonus jarak.", en: "Red is a core hit, blue means you get the range bonus, and grey means you do not." },
      ],
    },
    {
      judul: t("Nikke yang dicari pemain baru", "Nikkes new players look for"),
      ket: t("Pendapat Snorlax di Discord resminya, untuk reroll di awal. Bukan data resmi, dan sebagian cuma ada di bannernya sendiri.", "Snorlax's opinion on the official Discord, for early rerolls. This is not official data, and some of them are only on their own banner."),
      baris: [
        { nama: t("Terbaik", "Best"), id: "Crown, Anis: Star, Rapi: Red Hood, Snow White: Heavy Arms, Marian: Queen, dan Scarlet: Goddeath.", en: "Crown, Anis: Star, Rapi: Red Hood, Snow White: Heavy Arms, Marian: Queen and Scarlet: Goddeath." },
        { nama: t("Masih bagus", "Still good"), id: "Scarlet: Black Shadow, Red Hood, Little Mermaid, Cinderella, Nayuta, Liberalio, dan Neon: Vision Eye.", en: "Scarlet: Black Shadow, Red Hood, Little Mermaid, Cinderella, Nayuta, Liberalio and Neon: Vision Eye." },
      ],
    },
  ],
  panduan: {
    judul: t("Panduan pemain", "Player guides"),
    ket: t("Dari channel #guides di Discord resminya. Isinya berbahasa Inggris, dan sebagian ditulis sebelum versi terbaru.", "From the #guides channel on the official Discord. Some were written before the latest versions."),
    daftar: [
      { nama: "New Player Starting Guide", oleh: "Alcor Zeta", waktu: "2026-09", url: utas("1510990943829102652"), id: "Urutan harian, fitur yang terbuka tiap chapter, dan apa yang perlu ditabung.", en: "Dailies, what each chapter opens, and what to save." },
      { nama: "Wishlist Guide", oleh: "Pierot", waktu: "2026-07", url: utas("1394140133778784336"), id: "Siapa yang masuk Wishlist di Ordinary Recruit.", en: "Who to put on your Ordinary Recruit Wishlist." },
      { nama: "Reroll Guide", oleh: "Snorlax", waktu: "2026-11", url: utas("1495744905337634918"), id: "Nikke yang layak dikejar di akun baru.", en: "Which Nikkes are worth rerolling for." },
      { nama: "Core Dust Benchmarks", oleh: "Pierot", waktu: "2026-10", url: utas("1229775845334319185"), id: "Core Dust per jam di tiap Outpost Level.", en: "Core Dust per hour at each Outpost Level." },
      { nama: "Anomaly Interception Guide", oleh: "Retro", waktu: "2026-10", url: utas("1306171358123659274"), id: "Mekanik, tim, dan contoh main untuk kelima bosnya.", en: "Mechanics, teams and example runs for all five bosses." },
      { nama: "Overload Guide", oleh: "fury_1404", waktu: "2025-10", url: utas("1429574849524928552"), id: "Cara mengunci baris dan efek mana yang diprioritaskan.", en: "How to lock lines and which effects to prioritise." },
      { nama: "Synchro Device Guide", oleh: "Alcor Zeta", waktu: "2025-09", url: utas("1350050372106059787"), id: "Cara melewati level 160 lebih cepat.", en: "How to get past level 160 faster." },
      { nama: "Favorite Item Guide", oleh: "Core", waktu: "2025-03", url: utas("1350997356241358868"), id: "Syarat dan bahan Favorite Item.", en: "Favorite Item requirements and materials." },
      { nama: "Harmony Cubes", oleh: "MoWu", waktu: "2025-03", url: utas("1245498090354638989"), id: "Cube mana yang dinaikkan duluan.", en: "Which cubes to level first." },
    ],
  },
  lain: [
    {
      id: ["Jam resmi NIKKE", "Pengumumannya memakai UTC+9, dua jam di depan WIB. Hari baru mulai pukul 05.00 UTC+9, atau 03.00 WIB."],
      en: ["NIKKE's official time", "Announcements use UTC+9. Most events start and end at 05:00 (UTC+9), when the game's day changes."],
    },
    {
      id: ["Siapkan ruang kosong", "Update 31 Desember butuh ruang kosong 18 GB, atau 25 GB untuk pemain baru. iPhone dan iPad minimal iOS 15."],
      en: ["Free up some space", "The 31 December update needs 18 GB of free space, or 25 GB for new players. iPhone and iPad need iOS 15 or later."],
    },
    {
      id: ["Pernah main di PC sejak 27 September?", "Jalankan cek keamanan ACE di klien PC resminya, karena launcher Windows sempat disusupi. Detailnya ada di riwayat update, 4 November."],
      en: ["Played on PC since 27 September?", "Run the ACE security check in the official PC client, because the Windows launcher was tampered with. Details are in the update history, 4 November."],
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/nikke-en",
    id: ["Diringkas dari pengumuman resminya. Yang terbaru ada di", "Discord resmi NIKKE"],
    en: ["Summarised from the official announcements. The latest ones are on the", "official NIKKE Discord"],
  },
  update: UPDATE.filter(tayang),
  terjadwal: UPDATE.filter((u) => !tayang(u)), // cuma dibaca bot (worker/src/entri-update.mjs), supaya updatenya tak ditulis dua kali
  gambar: [],
};
