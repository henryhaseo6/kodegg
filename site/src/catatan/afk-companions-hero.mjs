// Data hero AFK Arena: Companions untuk halaman /karakter/ (lihat afk-companions.mjs). Sumber: kartu hero resmi di Discord resmi (#hero-profile, #companions-updates, Des 2025 sampai Des 2026),
// kartu panduan komunitas edisi Desember 2026 (penulis: Kiari, FemGoober, Sailus, Iperx), dan 15 tier list pemain (12-20 Des 2026, cuma dihitung, tanpa nama).
// Fungsi hero berkartu profil = baris "Design Focus", disalin apa adanya (bahasa Inggris); terjemahannya buatan KodeGG. Pasangan dibaca dari potret di kartu itu.
// Hero kolaborasi tidak diberi potret: hak ciptanya milik pihak lain.

const POTRET = {
  "Fidella": "fidella", "Eorin": "eorin", "Leofric": "leofric", "Canisa & Ruke": "canisa", "Medusa": "medusa", "Athena": "athena", "Awakened Baden": "baden", "Talimar": "talimar",
  "Judy & Punch": "judy", "Saurus": "saurus", "Dracula": "dracula", "Drez": "drez", "Lucilla": "lucilla", "Kelthur": "kelthur", "Lorsan": "lorsan",
  "Awakened Brutus": "brutus", "Awakened Solise": "solise", "Awakened Maetria": "maetria", "Palmer": "palmer", "Lady Simona": "simona",
};
export const potret = (nama) => (POTRET[nama] ? `/assets/catatan/afk-companions-karakter/${POTRET[nama]}.webp` : null);

/** [nama, bulan pengumuman ID, EN, peran, fungsi ID, fungsi EN], terbaru di atas. */
export const HERO = [
  ["Fidella", "Des 2026", "Dec 2026", "Warrior", "Membuat sumpah dengan rekan untuk memberi berbagai buff.", "Makes oaths with allies to provide a range of buffs."],
  ["Eorin", "Nov 2026", "Nov 2026", "Wilder", "Menurut pemain: pemberi damage untuk Dream Realm sejak awal akun. Soal mode lain, pemain tidak sepakat.", "According to players: a damage dealer for the Dream Realm from day one. They disagree about other modes."],
  ["Leofric", "Nov 2026", "Nov 2026", "Support", "Punya banyak cara untuk mengendalikan dan melemahkan musuh, sambil melindungi rekan.", "Has multiple methods of controlling and weakening his enemies, while also protecting his allies."],
  ["Canisa & Ruke", "Sep 2026", "Sep 2026", "Hypogean", "Menurut pemain: 1 kopi sudah berguna di awal, dan di A5 memberi damage besar di campaign.", "According to players: useful early at 1 copy, and a strong campaign damage dealer at A5."],
  ["Medusa", "Jul 2026", "Jul 2026", "Ranger", "Menumpuk Stonecurse untuk mengubah musuh jadi Soulless Statue, yang membatasi damage mereka.", "Applies stacks of Stonecurse to transform enemies into Soulless Statues, limiting their damage output."],
  ["Athena", "Jul 2026", "Jul 2026", "Tank", "Memakai perisainya untuk melindungi rekan dan menaikkan DPS mereka, dan tombaknya untuk menyegel sihir musuh.", "Uses her shield to protect allies and boost their DPS, and uses her lance to seal enemy magic, paving the way to victory."],
  ["Awakened Baden", "Jul 2026", "Jul 2026", "Ranger", "Memanggil kembaran untuk menambah jumlah, dan bisa hidup lagi supaya jauh lebih tahan lama.", "Deploys strength in numbers by summoning a double, and reincarnates himself to boost his endurance significantly."],
  ["Talimar", "Jul 2026", "Jul 2026", "Mauler, Support", "Bekerja sama dengan ikan peliharaannya, Baitsy, untuk memperkuat rekan dan melemahkan musuh.", "Works with her fishy companion Baitsy to buff allies and weaken foes."],
  ["Judy & Punch", "Jun 2026", "Jun 2026", "Mage", "Memerintah Punch untuk membantu bertarung, mengganggu dan mengendalikan musuh sambil memberi damage area yang besar.", "Commands Punch to assist in battle, disrupting and controlling enemies while dealing massive AoE damage."],
  ["Saurus", "Mei 2026", "May 2026", "Wilder, Warrior", "Pengumuman resminya cuma menyebut perannya. 10 dari 14 tier list pemain menaruhnya di C.", "The official post only gives his role. 10 of 14 player tier lists put him in C."],
  ["Dracula", "Mar 2026", "Mar 2026", "Mage", "Mengisi Vampiric Chalice lewat Life Leech untuk memberi damage dan control ke musuh sambil memulihkan HP rekan.", "Collects Blood in her Vampiric Chalice based on her Life Leech to inflict damage and controls on enemies while restoring health to allies."],
  ["Drez", "Feb 2026", "Feb 2026", "Mauler", "Disebut resmi sebagai penyergap yang mematikan. 10 dari 15 tier list pemain menaruhnya di C.", "Officially announced as a deadly ambusher. 10 of 15 player tier lists put him in C."],
  ["Lucilla", "Feb 2026", "Feb 2026", "Hypogean, Support", "Mengejar musuh dan menyegel atribut mereka. Musuh di dalam domain-nya tidak bisa mendapat shield.", "Chases enemies and seals their attributes. Enemies within her domains cannot gain shields."],
  ["Kelthur", "Jan 2026", "Jan 2026", "Graveborn", "Diperdebatkan: seorang pemain melihat kegunaan melawan tim yang mengulur waktu, seorang lagi di kasus PvE tertentu, dan yang ketiga menilainya buruk.", "Disputed: one player sees a use against stalling teams, another in very niche PvE cases, and a third tested him and rates him as bad."],
  ["Lorsan", "Jan 2026", "Jan 2026", "Wilder", "Kartu panduan komunitas menilai 1 kopi Elite sudah cukup untuknya.", "The community guide card says 1 Elite copy is often enough."],
];

/** Kartu profil resmi khusus Companions: [nama, posisi, dipakai di, pasangan] */
const DEPAN = ["Depan", "Frontline"], BELAKANG = ["Belakang", "Backline"];
export const PROFIL = [
  ["Fidella", DEPAN, "Campaign, Arena of Heroes, Solo Dream Realms", "Selene, Lady Simona, Trishea, Palmer"],
  ["Leofric", BELAKANG, "Campaign, Dream Realms, Arena of Heroes", "Walker, Raku, Kren, Theowyn"],
  ["Medusa", BELAKANG, "Campaign, PVP, Solo Dream Realms", "Athena, Selene, Talimar, Trishea"],
  ["Athena", DEPAN, "Campaign, Arena of Heroes", "Mira, Trishea, Audrae, Raku"],
  ["Awakened Baden", DEPAN, "Arena of Heroes, Campaign", "Nevanthi, Selene, Desira"],
  ["Talimar", BELAKANG, "Dream Realms, Campaign", "Mira, Lucilla, Trishea, Maetria"],
  ["Judy & Punch", BELAKANG, "Cursed Realm, Arena of Heroes", "Selene, Skriath, Scarlet"],
  ["Dracula", BELAKANG, "Campaign, Arena of Heroes", "Rowan, Audrae, Ferael"],
];

/** Hero Dimensional: [nama, target, SI, catatan ID, catatan EN] */
export const DIMENSI = [
  ["Dracula", "A5", "SI30", "Serba bisa. A5 memberinya kebangkitan. Mythic SI20 sudah cukup untuk support Dream Realm dan campaign awal.", "The all-rounder. A5 gives her a revive. Mythic SI20 already covers Dream Realm support and the early campaign."],
  ["Athena", "A1, A3, A5", "SI30", "Ledakan pembuka yang kuat di Arena awal sejak A1. SI20 cuma menambah sedikit, dan SI10 butuh boots T2.", "A strong opening burst in early Arena from A1. SI20 adds little, and SI10 needs T2 boots."],
  ["Medusa", "Mythic, lalu A5|Mythic, then A5", "SI30", "Sangat bagus di Arena dan Campaign, terutama bersama Athena. Setiap bintang dan tingkat SI terasa.", "Excellent in Arena and Campaign, especially with Athena. Every star and SI step matters."],
  ["Ais Wallenstein", "A3", "SI20", "Carry untuk Dream Realm, bos guild, dan campaign awal. A1 cukup untuk bos. Lemah di Arena.", "A carry for the Dream Realm, guild bosses and the early campaign. A1 is enough for bosses. Weak in Arena."],
  ["Hestia", "Mythic, A1", "SI20", "Support. Sebagian besar nilainya sudah ada di Mythic, tapi dia cepat mati di campaign dan Arena.", "A support. Most of her value is there at Mythic, but she dies quickly in the campaign and Arena."],
  ["Kafka Hibino", "Mythic", "SI20", "Membuat tim yang bertahan lama jadi kuat di PvP. Dia butuh pet dan carry, karena damage-nya sendiri kecil.", "Makes stalling teams strong in PvP. He needs a pet and a carry, because he deals little damage himself."],
  ["Judy & Punch", "A5", "SI30", "Sangat bagus di Dream Realm, bagus di Campaign, lumayan di Arena. Prioritas rendah untuk pemain gratis.", "Excellent in the Dream Realm, good in the Campaign, decent in Arena. Low priority for free players."],
  ["Merlin", "A5", "SI30", "Sangat bagus di Arena, bagus di Campaign, tidak berguna di Dream Realm. Prioritas rendah.", "Excellent in Arena, good in the Campaign, no use in the Dream Realm. Low priority."],
  ["Arthur", "Mythic", "SI20", "Memperkuat Walker dan Gwyneth di sebagian ruangan Dream Realm. Untuk mode lain targetnya A5 SI30.", "Buffs Walker and Gwyneth in some Dream Realm rooms. For other modes the target is A5 SI30."],
];

/** Target Stargazing: [nama, mode, minimum, tengah, akhir]. Bintang * = kegunaannya terbatas di tahap itu. */
export const BINTANG = [
  ["Lucilla", "Dream Realm", "M SI20", "A1 SI20", "A5 SI30"], ["Lucilla", "Arena", "M SI20 *", "A3 SI20 *", "A5 SI30"], ["Lucilla", "Campaign, Tower", "M SI20", "A1 SI20", "A5 SI20"],
  ["Liberta", "Dream Realm", "M SI20", "A1 SI20, A3 SI30", "A5 SI30"], ["Liberta", "Arena", "M SI20 *", "A3 SI30 + Lucilla A5", "A5 SI30 + Lucilla A5"], ["Liberta", "Campaign, Tower", "M SI20 *", "A1 SI20, A3 SI30", "A5 SI30"],
  ["Fidella", "Dream Realm", "M SI30 *", "A1 SI30", "A5 SI30"], ["Fidella", "Arena", "M SI20, SI30", "A1 SI30, A3 SI30", "A5 SI30"], ["Fidella", "Campaign, Tower", "M SI30 *", "A1 SI30, A3 SI30", "A5 SI30"],
];

/** Hitungan 15 tier list pemain: [nama, S, A, B, C], urut nilai rata-rata. Tidak semua pemain menilai semua hero. */
export const SUARA = [
  ["Dracula", 14, 1, 0, 0], ["Medusa", 14, 1, 0, 0], ["Athena", 14, 0, 1, 0], ["Lucilla", 13, 2, 0, 0], ["Kafka Hibino", 9, 6, 0, 0], ["Fidella", 10, 3, 1, 1], ["Liberta", 8, 6, 0, 1],
  ["Judy & Punch", 4, 9, 1, 1], ["Awakened Thane", 2, 7, 4, 0], ["Canisa & Ruke", 3, 6, 2, 2], ["Palmer", 2, 6, 7, 0], ["Awakened Baden", 0, 8, 3, 2], ["Talimar", 0, 7, 7, 1], ["Alna", 2, 3, 8, 2],
  ["Kikoru Shinomiya", 0, 5, 9, 1], ["Lorsan", 0, 5, 9, 1], ["Leofric", 1, 3, 7, 2], ["Eorin", 2, 2, 7, 3], ["Lady Simona", 1, 1, 6, 6], ["Vyloris", 0, 1, 4, 9], ["Drez", 0, 1, 4, 10], ["Saurus", 0, 1, 3, 10], ["Kelthur", 0, 1, 3, 11],
].map((b) => b.map(String));

/** Awakened Hero: [nama, faksi, SI, catatan ID, catatan EN] */
export const AWAKENED = [
  ["Awakened Brutus", "Mauler", "SI20", "Sering jadi pilihan pertama terbaik. Cocok dengan hero Dimensional dan unggul di PvP.", "Often the best first unlock. Fits with Dimensional heroes and excels in PvP."],
  ["Awakened Solise", "Wilder", "SI30", "Carry awal yang kuat, lalu menurun. Heal dan buff-nya tetap berguna. SI30 untuk Campaign dan PvP.", "A strong early carry who falls off later. Her healing and buffs stay useful. SI30 for Campaign and PvP."],
  ["Awakened Thane", "Lightbearer", "SI10", "Dipakai terutama untuk efek SP-nya di Campaign. Lumayan di PvP. Kata pemain, serangannya mengabaikan dodge.", "Mainly used for his SP effect in the Campaign. Decent in PvP. Players say his attacks ignore dodge."],
  ["Awakened Baden", "Graveborn", "SI10", "Seimbang di semua mode. Ascension yang lebih tinggi memberi stat yang dia butuhkan.", "Balanced in every mode. Higher ascension gives him the stats he needs."],
  ["Awakened Talene", "Celestial", "SI20", "Serbaguna, terutama di Dream Realm, tapi terbatas di Campaign. SI30 untuk Arena. Masih jarang dimiliki.", "Versatile, especially in the Dream Realm, but limited in the Campaign. SI30 for Arena. Few accounts own her."],
  ["Awakened Maetria", "Hypogean", "SI30", "Efeknya cocok hampir di mana saja, dan dia unggul di Dream Realm. Masih jarang dimiliki.", "Her effect fits almost anywhere, and she excels in the Dream Realm. Few accounts own her."],
];

const satu = (l) => (l === "id" ? 0 : 1);
export const barisHero = (l) => HERO.map(([n, bi, be, peran, id, en]) => [n, l === "id" ? bi : be, peran, l === "id" ? id : en]);
export const barisProfil = (l) => PROFIL.map(([n, p, ...sisa]) => [n, p[satu(l)], ...sisa]);
export const barisDimensi = (l) => DIMENSI.map(([n, tuju, si, id, en]) => [n, tuju.split("|")[tuju.includes("|") ? satu(l) : 0], si, l === "id" ? id : en]);
export const barisAwakened = (l) => AWAKENED.map(([n, f, si, id, en]) => [n, f, si, l === "id" ? id : en]);
