// Catatan KodeGG untuk Anime Pixel Legends. Bahan: channel #announcements, #update-log, #codes dan
// #tier-list Discord resminya (screenshot pemilik situs 18 Des 2026), deskripsi resmi & API Roblox.
// Nama unit, item, mode, dan angka verbatim; kalau sebuah angka berubah di update berikutnya, yang
// dipakai yang TERBARU. Gambar tier list milik developer: ditulis ulang sebagai teks, tak diunggah.
const hari = (tgl) => `${tgl}T05:00:00Z`; // log-nya dicatat per hari

export default {
  diperbarui: "2026-12-18T16:00:00Z",
  ringkas: {
    id: "Anime Pixel Legends adalah RPG turn-based di Roblox: kumpulkan hero piksel bergaya anime, susun tim, lalu mainkan story, raid, dan wave tanpa akhir. Gamenya dirilis 15 November 2026, dan sebulan kemudian sudah dimainkan lebih dari 1 juta orang sekaligus. Timnya semula hanya dua orang. Pada 10 Desember developer mengumumkan tim yang lebih besar karena gamenya tumbuh terlalu cepat.",
    en: "Anime Pixel Legends is a turn-based RPG on Roblox: collect anime-inspired pixel heroes, build a team, then play story, raids, and endless waves. It launched on 15 November 2026, and a month later more than 1 million people were playing at once. The team started as just two people. On 10 December the developer announced a bigger one, because the game grew too fast for them to keep up.",
  },
  mendatang: {
    sampai: "2026-12-20T00:00:00Z",
    id: ["Update besar Sabtu, 19 Desember", "Developer mengumumkan update Natal bersama Auction House yang dirombak. Beberapa batasan lelang yang dikeluhkan pemain juga akan dicabut."],
    en: ["Big update on Saturday, 19 December", "The developer announced a Christmas update together with a reworked Auction House. Some of the auction limits players asked about will be removed too."],
  },
  ejaan: [],
  ditolak: {
    id: "Semua kode yang keluar sebelum 6 Desember 2026 sudah dinyatakan mati oleh developer. Itu termasuk RELEASE, THANK YOU, dan PIXELLEGENDS, yang waktu peluncuran disebut tanpa batas waktu. Kode baru biasanya diumumkan bersama update, seperti 22 November, 2 Desember, dan 16 Desember.",
    en: "The developer has declared every code released before 6 December 2026 expired. That includes RELEASE, THANK YOU, and PIXELLEGENDS, which were announced with no expiry at launch. New codes usually arrive with an update, as on 22 November, 2 December, and 16 December.",
  },
  tier: {
    judul: { id: "Tier list resmi dari developer", en: "Official tier list from the developer" },
    ket: {
      id: "Dibagikan di Discord resminya. Daftar unit dan item bertanggal 2 Desember 2026, jadi belum memuat Contract Queen, Sawtooth Hound, dan Crimson Hound. Di sini hanya tier S dan A.",
      en: "Shared on the official Discord. The unit and item lists date from 2 December 2026, so they don't include Contract Queen, Sawtooth Hound, or Crimson Hound yet. Only tiers S and A are shown here.",
    },
    daftar: [
      { nama: { id: "Unit DPS", en: "DPS units" }, S: "Soul King, Number One Hero, Final Moon Fang", A: "Crimson Lioness, Spirit Saint" },
      { nama: { id: "Unit Tank", en: "Tank units" }, S: "Thousand Blades Knight, Guardian Overseer", A: "Wrath Shield Hero" },
      { nama: { id: "Unit Support", en: "Support units" }, S: "Chief of the Kingdom of Science", A: "Wing of Darkness, Requiem Gangstar, Goddess of Light, Dragon's Curse, Rejection Princess" },
      { nama: { id: "Team-up", en: "Team-ups" }, S: "Promise of the Wizard King (+35% ATK, +20% CRIT, +30% SP DMG), The Inherited Mask (+35% ATK, +30% CRIT DMG, +25% SP DMG)", A: "Brothers of the Flame, Band of the Hawk, Supreme Being and Overseer" },
      { nama: { id: "Pet", en: "Pets" }, S: "Wish Dragon, Ten-Tails", A: "Cursed Queen" },
      { nama: { id: "Item DPS", en: "DPS items" }, S: "Hellfire Fang, Mad Clown Scythe, Fused Devil Scythe, Judgment Flail, Gun Devil's Maw, Blazing Bat, Beast's End Scythe, Thousand-Hand Fan, Three-Section Staff, Lance of the First", A: "Staff of Seven Jewels, Slime Lord's Katana, Skeleton Knight Gauntlet, Event Horizon, Devilbreaker" },
      { nama: { id: "Item Tank", en: "Tank items" }, S: "Undying Rose Bulwark, Abyssal Carapace", A: "Dragon Emperor Robe" },
      { nama: { id: "Item Support", en: "Support items" }, S: "Crown of the Black Eclipse, Eclipse Scepter", A: "Gun Devil Heart, Crown of the Void, High Shaman Crown" },
    ],
  },
  angka: {
    judul: { id: "Angka yang perlu diingat", en: "Numbers worth knowing" },
    ket: { id: "Angka terbaru yang disebut developer. Bisa berubah di update berikutnya.", en: "The latest numbers given by the developer. They may change in the next update." },
    baris: [
      { nama: "World Boss", id: "Muncul tiap 6 jam dan bertahan 1 jam. Satu boss dengan 1 BILLION HP untuk semua server.", en: "Shows up every 6 hours and stays for 1 hour. One boss with 1 BILLION HP for every server." },
      { nama: "Summon", id: "x1 = 100 gems, x10 = 1.000 gems, x50 = 5.000 gems.", en: "x1 = 100 gems, x10 = 1,000 gems, x50 = 5,000 gems." },
      { nama: "Gold & Diamond Summon", id: "Gold 1.500 gems dan dihitung 15 pity. Diamond 7.500 gems dan dihitung 75 pity.", en: "Gold costs 1,500 gems and counts as 15 pity. Diamond costs 7,500 gems and counts as 75 pity." },
      { nama: "Pity", id: "Mythic pity dipakai bersama di semua banner, dan Mythic apa pun meresetnya. Secret crest terjamin di 10.000 roll.", en: "Mythic pity is shared across every banner, and any Mythic resets it. A Secret crest is guaranteed at 10,000 rolls." },
      { nama: "Mythic Tokens", id: "Mythic dobel setelah +5 memberi token. 10 token bisa dijadikan Mythic pilihan di Blacksmith.", en: "Duplicate Mythics after +5 give tokens. 10 tokens craft any Mythic at the Blacksmith." },
      { nama: "Limit Break", id: "Gear +5 bisa naik sampai +10 memakai salinan item yang sama: 1 untuk +6, sampai 5 untuk +10.", en: "Takes +5 gear up to +10 using copies of the same item: 1 for +6, up to 5 for +10." },
      { nama: "Trading", id: "Mulai level 25.", en: "From level 25." },
      { nama: "Food", id: "Makanan yang sama bisa ditumpuk. Tiap satu menambah 1 jam, paling lama 5 jam.", en: "The same food stacks. Each one adds 1 hour, up to 5 hours." },
    ],
  },
  sumberUpdate: {
    url: "https://discord.gg/zdR76HZvra",
    id: ["Dirangkum dari channel update-log dan announcements di", "Discord resmi Anime Pixel Legends"],
    en: ["Summarised from the update-log and announcements channels on the", "official Anime Pixel Legends Discord"],
  },
  update: [
    { waktu: hari("2026-12-15"), kode: ["CONTRACTQUEEN"],
      id: ["THE QUEEN'S HOUNDS", "Banner baru selama 15 hari dengan Secret Contract Queen, serta Mythic Sawtooth Hound dan Crimson Hound."],
      en: ["THE QUEEN'S HOUNDS", "A new 15-day banner with the Secret Contract Queen and the Mythics Sawtooth Hound and Crimson Hound."] },
    { waktu: hari("2026-12-12"), kode: [],
      id: ["Big QOL Update", "Guild yang masih punya tempat didahulukan di daftar, Quest Board punya Auto-Pick Best Party, dan menyerah di raid langsung mengakhiri raid itu."],
      en: ["Big QOL Update", "Guilds with free spots are listed first, the Quest Board gets Auto-Pick Best Party, and giving up in a raid ends it right away."] },
    { waktu: hari("2026-12-07"), kode: [],
      id: ["QoL UPDATE: Your Suggestions!", "Gear dan pet bisa dikunci dengan LOCK, ada DPS Meter saat bertarung, syarat trading naik ke level 25, dan sebagian kode bisa punya syarat level."],
      en: ["QoL UPDATE: Your Suggestions!", "Gear and pets can be protected with LOCK, a DPS Meter shows during fights, trading moves up to level 25, and some codes may have a level requirement."] },
    { waktu: hari("2026-12-06"), kode: [],
      id: ["MANUAL MODE", "Ultimate bisa ditembakkan sendiri, Auction House dibatasi satu lelang sekaligus, dan gamenya hadir di console."],
      en: ["MANUAL MODE", "You can fire ultimates yourself, the Auction House is limited to one auction at a time, and the game comes to console."] },
    { waktu: hari("2026-12-04"), kode: [],
      id: ["Food dan summon", "Makanan bisa ditumpuk sampai 5 jam, dan harga Gold serta Diamond Summon turun."],
      en: ["Food and summons", "Food stacks up to 5 hours, and Gold and Diamond Summons get cheaper."] },
    { waktu: hari("2026-12-02"), kode: ["JUSTICEFORCRYUX!", "THANKYOUCCU!"],
      id: ["UPDATE 3.2", "Limit Break menaikkan gear sampai +10, Overcap memberi bonus kecil untuk stat yang melewati batas, dan semua kode lama dihapus."],
      en: ["UPDATE 3.2", "Limit Break takes gear up to +10, Overcap gives a small bonus for stats past their cap, and all older codes are removed."] },
    { waktu: hari("2026-11-29"), kode: [],
      id: ["UPDATE 3.1", "Auction House dibuka, Guild Boss punya tingkat NORMAL, HARD, dan NIGHTMARE, dan guild bisa berisi 60 anggota."],
      en: ["UPDATE 3.1", "The Auction House opens, the Guild Boss gets NORMAL, HARD, and NIGHTMARE tiers, and guilds can hold 60 members."] },
    { waktu: hari("2026-11-27"), kode: [],
      id: ["UPDATE 3", "WORLD 2 dengan empat map baru dan ABYSS difficulty, raid Twin Devils, WORLD BOSS lintas server, dan Wish Dragon sebagai pet DIVINE pertama."],
      en: ["UPDATE 3", "WORLD 2 with four new maps and ABYSS difficulty, the Twin Devils raid, a cross-server WORLD BOSS, and Wish Dragon as the first DIVINE pet."] },
    { waktu: hari("2026-11-22"), kode: ["THANKYOU1"],
      id: ["QoL Update", "Auto Summon dan PvP versi uji coba."],
      en: ["QoL Update", "Auto Summon and a test version of PvP."] },
    { waktu: hari("2026-11-19"), kode: [],
      id: ["UPDATE 2", "Sembilan fighter baru, Elemental Rush, raid boss Siege Golem, Mythic Tokens, dan lima slot tim."],
      en: ["UPDATE 2", "Nine new fighters, Elemental Rush, the Siege Golem raid boss, Mythic Tokens, and five team slots."] },
    { waktu: hari("2026-11-16"), kode: [],
      id: ["UPDATE 1", "Rarity SECRET di summon, crest pity, dan auto raid."],
      en: ["UPDATE 1", "SECRET rarity in summons, crest pity, and auto raid."] },
    { waktu: hari("2026-11-15"), kode: ["RELEASE", "THANK YOU", "PIXELLEGENDS"],
      id: ["Rilis", "Game dibuka dengan tiga kode peluncuran."],
      en: ["Launch", "The game opens with three launch codes."] },
  ],
  lain: [
    {
      id: ["Awas server palsu", "Developer memperingatkan adanya server Discord tiruan yang meminta uang, Robux, atau undangan untuk ikut giveaway. Yang resmi tidak pernah memintanya. Masuklah lewat link di deskripsi game Roblox, dan jangan isi data akun di link yang dikirim orang saat mengajak trade."],
      en: ["Beware of fake servers", "The developer warns about copycat Discord servers that ask for money, Robux, or invites to join a giveaway. The official one never does. Use the link in the Roblox game description, and never enter account details on a link someone sends you for a trade."],
    },
  ],
  gambar: [],
};
