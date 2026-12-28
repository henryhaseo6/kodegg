// Panduan Anime Pixel Legends: jalur berkembang, gear, crest, pet, tim per boss, dan Awakening Stones. Bahan: panduan
// buatan pemain yang dibagikan di #questions-help Discord resminya (26 Des 2026), screenshot layar game dari channel yang sama
// (25 sampai 27 Des 2026, dipotong tanpa chat dan nama pemain), serta #tier-list resmi 26 Des 2026.
export const UKURAN = {"awakening-stones":[720,513],"frost-crystal":[440,553],"arena-ranks":[720,246],"crest-secret":[720,270],"crest-twin-dragon":[360,295],"siege-golem-drops":[720,264],"story-abyss":[720,191],"unit-s":[760,168],"unit-a":[760,166],"gear-dps":[760,133],"gear-tank":[600,281],"pets-best":[760,163],"team-lioness":[760,470],"banner-masks":[760,333],"guild-skills":[570,312],"guild-butcher":[440,399],"card-ribcage":[440,359],"exchange-price":[440,353],"pet-tenfold":[760,97],"card-cannon":[440,466],"card-mantle":[440,464],"card-owl-mask":[520,395],"card-scythe":[440,499],"guild-best-hit":[560,214],"idle-gems":[560,202],"raid-owl":[560,373],"reforge-perfect":[560,333],"rush-adam":[640,246],"unit-cq":[440,288],"unit-krampus":[400,241],"unit-ms":[440,296],"unit-n1h":[440,273],"unit-sk":[440,284],"unit-ss":[440,305]};
export const g = (nama, id, en, penuh = false) => {
  const u = UKURAN[nama];
  if (!u) throw new Error("gambar Anime Pixel Legends tidak dikenal: " + nama);
  return { src: `/assets/catatan/anime-pixel-legends/${nama}.webp`, lebar: u[0], tinggi: u[1], id, en, penuh };
};
const n = (id, en) => ({ id, en });

export const awal = [
  {
    judul: n("Dari pemula sampai end game", "From beginner to end game"),
    ket: n("Urutan dari panduan pemain Sh1ron3 dan Sascha yang dibagikan di Discord resminya, 26 Desember 2026.", "The order from the player guide by Sh1ron3 and Sascha, shared on the official Discord on 26 December 2026."),
    baris: [
      { nama: n("Awal permainan", "Early game"),
        langkah: {
          id: ["Summon di Standard Banner sampai punya unit Legendary.", "Mainkan story untuk mengumpulkan gear.", "Lanjut summon di Standard Banner untuk unit Mythic."],
          en: ["Summon on the Standard Banner until you have Legendary units.", "Play the story to collect gear.", "Keep summoning on the Standard Banner for Mythic units."],
        },
        id: "Tim pemula yang disarankan: King of Curses, Unbound Captain, Goddess of the Sacred Flood, dan Black Flash Brawler.", en: "The suggested beginner team: King of Curses, Unbound Captain, Goddess of the Sacred Flood and Black Flash Brawler." },
      { nama: n("Gear Secret pertama", "Your first Secret gear"),
        langkah: {
          id: ["Farm raid Arsenal Horror untuk Arsenal Horror's Maw.", "Farm raid Siege Golem untuk Staff of Seven Jewels.", "Beli atau summon unit Secret dari Standard Banner: Number One Hero, Final Moon Fang, dan Crimson Lioness.", "Beli Fused Devil Scythe di Exchange. Raid Twin Devils yang menjatuhkannya sudah diganti Owl Empress."],
          en: ["Farm the Arsenal Horror raid for Arsenal Horror's Maw.", "Farm the Siege Golem raid for the Staff of Seven Jewels.", "Buy or summon the Standard Banner Secret units: Number One Hero, Final Moon Fang and Crimson Lioness.", "Buy the Fused Devil Scythe on the Exchange. The Twin Devils raid that dropped it has been replaced by Owl Empress."],
        },
        foto: [g("siege-golem-drops", "Isi raid Siege Golem. Peluang di gambar sudah digandakan oleh 2x Drops.", "Siege Golem raid drops. The odds shown are already doubled by 2x Drops.", true)],
        id: "Gear Secret dijatuhkan raid dengan peluang kecil, jadi tingkat Abyss paling menguntungkan kalau timmu kuat.", en: "Raids drop Secret gear at low odds, so Abyss pays off best if your team can handle it." },
      { kelas: "secret-units", nama: n("Menuju tim terkuat", "Building the strongest team"),
        langkah: {
          id: ["Naikkan unit Secret ke +5. Contract Queen cukup +0.", "Naikkan semua gear Secret ke +10.", "Beli pet Tenfold Beast (dulu Ten-Tails) atau Aurora Wolf.", "Beli Stitched Scythemaster, lalu Soul King, lalu Contract Queen."],
          en: ["Take your Secret units to +5. Contract Queen is fine at +0.", "Take every Secret gear piece to +10.", "Buy a Tenfold Beast (formerly Ten-Tails) or Aurora Wolf pet.", "Buy Stitched Scythemaster, then Soul King, then Contract Queen."],
        },
        id: "Banner Contract Queen sudah berakhir, jadi sekarang carilah di Exchange atau lewat trade. Setelah tim ini jadi, World 2, Infinite, dan Elemental Rush menjadi tempat mencari gear terakhir.", en: "The Contract Queen banner is over, so look for her on the Exchange or in trades. Once this team is done, World 2, Infinite and Elemental Rush are where you look for the final gear." },
    ],
  },
  {
    judul: n("Awakening Stones", "Awakening Stones"),
    ket: n("Menggantikan medali Mythic sejak 26 Desember. Angkanya dari layar AWAKEN di dalam game.", "They replaced Mythic medals on 26 December. The numbers come from the AWAKEN screen in the game."),
    baris: [
      { nama: n("Untuk apa", "What they do"), id: "Dipakai untuk awakening unit Mythic. Mask Maker butuh 6.000. Pemain menyebut angka yang sama untuk Mythic baru lain dari Masks and Reapers.", en: "They awaken Mythic units. Mask Maker needs 6,000. Players report the same number for the other new Mythics from Masks and Reapers." },
      { nama: n("Cara mendapatkannya", "Where to get them"),
        butir: {
          id: ["Menang raid: 1, 2, atau 3, tergantung tingkat kesulitannya.", "Boss guild: sampai 180 sehari, mengikuti pukulan terbaikmu.", "Infinite: 2 untuk tiap wave boss yang kamu lewati.", "Arena Shop: 1.500 seharga 500 Arena Tokens, sekali seminggu.", "Guild Shop: 1.500 seharga 100 Guild Tokens, sekali seminggu.", "Christmas Bingo: satu garis diagonal memberi 300, selama eventnya berjalan.", "Kode MASKSANDREAPERS: 1.500."],
          en: ["Winning raids: 1, 2 or 3, depending on the difficulty.", "Guild boss: up to 180 a day, based on your best hit.", "Infinite: 2 for every boss wave you clear.", "Arena Shop: 1,500 for 500 Arena Tokens, once a week.", "Guild Shop: 1,500 for 100 Guild Tokens, once a week.", "Christmas Bingo: one diagonal line gives 300 while the event runs.", "The code MASKSANDREAPERS: 1,500."],
        },
        foto: [g("awakening-stones", "Layar AWAKEN menunjukkan sisa batu yang kurang dan sumber utamanya.", "The AWAKEN screen shows how many stones you still need and the main sources.")],
        id: "Utamakan boss guild dan jatah mingguan di dua toko, karena hasil raid sedikit sekali.", en: "Put the guild boss and the weekly stock in both shops first, because raids give very few." },
      { nama: n("Tempatnya di menu", "Where to find the menu"), id: "Buka HEROES, lalu tab AWAKEN. Unit harus level 60 dulu, dan setelah awakening batas levelnya naik ke 80. Unit Secret dan Divine cuma punya satu bentuk, jadi tidak perlu awakening.", en: "Open HEROES, then the AWAKEN tab. A unit must reach level 60 first, and awakening raises its cap to 80. Secret and Divine units have only one form, so they don't need awakening." },
    ],
  },
];

export const gear = [
  {
    judul: n("Urutan gear untuk tiap peran", "Gear order for each role"),
    ket: n("Dari panduan pemain yang sama. Tiap unit memakai dua gear.", "From the same player guide. Each unit wears two pieces."),
    baris: [
      { nama: "DPS",
        langkah: {
          id: ["Gear Legendary dari story.", "Ganti satu dengan Arsenal Horror Rifle.", "Staff of Seven Jewels ditambah Fused Devil Scythe. Untuk Number One Hero, pasangannya Arsenal Horror's Maw."],
          en: ["Legendary gear from the story.", "Swap one piece for the Arsenal Horror Rifle.", "Staff of Seven Jewels plus the Fused Devil Scythe. For Number One Hero, pair it with Arsenal Horror's Maw."],
        },
        foto: [g("gear-dps", "Gear DPS tier S di tier list resmi. Staff of Seven Jewels juga tier S.", "S-tier DPS gear on the official tier list. The Staff of Seven Jewels is S tier too.", true)],
        id: "Maw dipasang di Number One Hero karena tiap tim butuh armor break, dan ia masuk ke hampir semua tim. Kamu jadi tidak perlu memindah-mindah gear. Kalau timmu memakai Stitched Scythemaster, menurut pemain Maw tidak wajib karena ia sudah memberi ARMOR BREAK.", en: "The Maw goes on Number One Hero because every team needs armor break and he fits almost every team. That way you don't have to keep moving gear around. Players say you can skip the Maw if your team has Stitched Scythemaster, because he already applies ARMOR BREAK." },
      { kelas: "gear-stats", nama: n("DPS, tahap terakhir", "DPS, final stage"),
        butir: {
          id: ["Number One Hero: Arsenal Horror's Maw dan Mad Clown Scythe.", "Soul King, Masked Sovereign, Stitched Scythemaster, dan Final Moon Fang: One-Eyed Mask dan Lance of the First.", "Crimson Lioness: Blazing Bat dan Fused Devil Scythe, lalu Scythe diganti Hellfire Fang."],
          en: ["Number One Hero: Arsenal Horror's Maw and the Mad Clown Scythe.", "Soul King, Masked Sovereign, Stitched Scythemaster and Final Moon Fang: One-Eyed Mask and Lance of the First.", "Crimson Lioness: Blazing Bat and the Fused Devil Scythe, then swap the Scythe for Hellfire Fang."],
        },
        id: "Gear ini langka dan mahal, jadi tidak perlu dikejar sebelum tahap sebelumnya penuh.", en: "This gear is rare and expensive, so there's no need to chase it before the previous stage is maxed." },
      { nama: "Tank",
        langkah: {
          id: ["Gear Legendary dari story.", "Arsenal Horror Heart ditambah satu gear Legendary.", "Arsenal Horror Heart dan Twin Devil Mantle.", "Witch's Hat dan Cosmos Shroud.", "Abyssal Carapace dan Heavenly Dragon Mantle."],
          en: ["Legendary gear from the story.", "Arsenal Horror Heart plus one Legendary piece.", "Arsenal Horror Heart and Twin Devil Mantle.", "Witch's Hat and Cosmos Shroud.", "Abyssal Carapace and Heavenly Dragon Mantle."],
        },
        foto: [g("gear-tank", "Gear Tank tier S di tier list resmi.", "S-tier Tank gear on the official tier list.")],
        id: "Twin Devil Mantle berasal dari raid Twin Devils yang sudah diganti, jadi sekarang carilah di Exchange. Tier list resmi juga menaruh Cloud Lotus Throne dan Undying Rose Bulwark di tier S untuk Tank.", en: "Twin Devil Mantle came from the Twin Devils raid, which has been replaced, so look for it on the Exchange. The official tier list also puts Cloud Lotus Throne and Undying Rose Bulwark in tier S for Tanks." },
      { nama: "Support & Healer",
        langkah: {
          id: ["Gear Legendary dari story.", "Arsenal Horror Heart ditambah satu gear Legendary.", "Arsenal Horror Heart dan Twin Soul Pendant.", "High Shaman Crown dan Twin Soul Pendant.", "Untuk bertahan: Cloud Lotus Throne dan Heavenly Dragon Mantle. Untuk buff: Glacier Leash dan Judgment Flail."],
          en: ["Legendary gear from the story.", "Arsenal Horror Heart plus one Legendary piece.", "Arsenal Horror Heart and Twin Soul Pendant.", "High Shaman Crown and Twin Soul Pendant.", "To survive: Cloud Lotus Throne and Heavenly Dragon Mantle. To buff: Glacier Leash and Judgment Flail."],
        },
        id: "Twin Soul Pendant juga dari raid Twin Devils yang sudah diganti, jadi carilah di Exchange. Contract Queen memakai Glacier Leash dan Staff of Seven Jewels di panduan itu.", en: "Twin Soul Pendant also came from the replaced Twin Devils raid, so look for it on the Exchange. In that guide, Contract Queen wears Glacier Leash and the Staff of Seven Jewels." },
    ],
  },
  {
    judul: n("Crest terbaik", "The best crests"),
    ket: n("Urutannya dari panduan pemain. Peluang dan bonusnya dari layar game.", "The order comes from the player guide. Odds and bonuses come from the game screen."),
    baris: [
      { nama: n("Urutan untuk tiap peran", "Order for each role"),
        butir: {
          id: ["DPS: Water Breathing, Perfect Susanoo, Drums of Liberation, lalu Void Monarch.", "Tank: Eternal Dragon, Moonlight Miracle, lalu Celestial Sovereign.", "Support dan healer: Frozen Soul, Twin Dragon Sovereign, lalu Celestial Sovereign."],
          en: ["DPS: Water Breathing, Perfect Susanoo, Drums of Liberation, then Void Monarch.", "Tank: Eternal Dragon, Moonlight Miracle, then Celestial Sovereign.", "Support and healer: Frozen Soul, Twin Dragon Sovereign, then Celestial Sovereign."],
        },
        id: "Untuk DPS, kebanyakan pemain tetap memakai Drums of Liberation dan baru menggantinya dengan Void Monarch, bukan Celestial Sovereign.", en: "For DPS, most players keep Drums of Liberation and only swap it for Void Monarch, not Celestial Sovereign." },
      { nama: "Void Monarch", foto: [g("crest-secret", "Dua crest Secret beserta peluang dan bonusnya.", "The two Secret crests with their odds and bonuses.", true)],
        id: "Secret, 0,0005%. +30% HP, +25% ATK, +25% SPECIAL, +15% DEFENSE, +15% SPEED, +20% ENERGY GAIN.", en: "Secret, 0.0005%. +30% HP, +25% ATK, +25% SPECIAL, +15% DEFENSE, +15% SPEED, +20% ENERGY GAIN." },
      { nama: "Celestial Sovereign", id: "Secret, 0,0005%. +40% HP, +20% ATK, +20% SPECIAL, +25% DEFENSE, +10% SPEED, +25% ENERGY GAIN.", en: "Secret, 0.0005%. +40% HP, +20% ATK, +20% SPECIAL, +25% DEFENSE, +10% SPEED, +25% ENERGY GAIN." },
      { nama: "Twin Dragon Sovereign", foto: [g("crest-twin-dragon", "Crest Mythic untuk support.", "The Mythic crest for supports.")],
        id: "Mythic, 0,033333%. +40% SPECIAL, +30% ENERGY GAIN, +12% CRIT CHANCE.", en: "Mythic, 0.033333%. +40% SPECIAL, +30% ENERGY GAIN, +12% CRIT CHANCE." },
      { nama: "Eternal Dragon", id: "Legendary, 0,33333%. +30% HP dan +10% DEFENSE.", en: "Legendary, 0.33333%. +30% HP and +10% DEFENSE." },
      { nama: "Frozen Soul", id: "Epic, 3,3333%. +20% SPECIAL dan +15% ENERGY GAIN.", en: "Epic, 3.3333%. +20% SPECIAL and +15% ENERGY GAIN." },
    ],
  },
  {
    judul: n("Pet mana yang dipakai", "Which pet to use"),
    ket: n("Dari panduan pemain dan jawaban di #questions-help.", "From the player guide and answers in #questions-help."),
    baris: [
      { nama: n("Urutannya", "The order"),
        langkah: {
          id: ["Monkey King (Legendary).", "Six-Tail Slug atau Five-Tail Horse (Mythic).", "Tenfold Beast atau Aurora Wolf (Secret).", "Wish Dragon atau Frost Chimera (Divine)."],
          en: ["Monkey King (Legendary).", "Six-Tail Slug or Five-Tail Horse (Mythic).", "Tenfold Beast or Aurora Wolf (Secret).", "Wish Dragon or Frost Chimera (Divine)."],
        },
        id: "Dua pet di langkah yang sama setara menurut panduan itu, jadi pakai yang kamu dapat lebih dulu.", en: "The guide treats two pets in the same step as equals, so use whichever you get first." },
      { nama: n("Tier list pet resmi", "Official pet tier list"), foto: [g("pets-best", "Dari kiri: Frost Chimera dan Wish Dragon di tier S, lalu lima pet tier A. Reaper Raven tidak ada di gambar ini.", "From the left: Frost Chimera and Wish Dragon in tier S, then five A-tier pets. Reaper Raven is not in this picture.", true)],
        id: "Versi 27 Desember. Tier S: Frost Chimera dan Wish Dragon, keduanya Divine. Tier A berisi pet Secret: Destroyer Cat, Tenfold Beast, Star Attendant, Aurora Wolf, Cursed Queen, dan Reaper Raven. Mythic terbaik ada di tier B: Nine-Tail Ember Fox, King of Everything, Sleigh Deer, Five-Tail Horse, Six-Tail Slug, Glacier Serpent, dan Eight-Tail Ox.", en: "Version of 27 December. Tier S: Frost Chimera and Wish Dragon, both Divine. Tier A holds the Secret pets: Destroyer Cat, Tenfold Beast, Star Attendant, Aurora Wolf, Cursed Queen and Reaper Raven. The best Mythics are in tier B: Nine-Tail Ember Fox, King of Everything, Sleigh Deer, Five-Tail Horse, Six-Tail Slug, Glacier Serpent and Eight-Tail Ox." },
      { nama: n("Tenfold Beast atau Aurora Wolf?", "Tenfold Beast or Aurora Wolf?"), id: "Menurut pemain, Aurora Wolf untuk raid dan boss karena serangannya ke satu musuh, sedangkan Tenfold Beast untuk story karena mengenai semua musuh. Bedanya tipis di raid, padahal Tenfold Beast roll B ke bawah jauh lebih murah di Exchange.", en: "Players use Aurora Wolf for raids and bosses because it hits a single enemy, and the Tenfold Beast for the story because it hits everyone. The gap in raids is small, while a Tenfold Beast with a B roll or lower is much cheaper on the Exchange." },
      { nama: "Tenfold Beast", foto: [g("pet-tenfold", "Bonus untuk seluruh tim di bintang 1, roll B.", "The bonus for the whole team at 1 star, B roll.", true)],
        butir: {
          id: ["Ability TENFOLD BOMB, tiap 10 detik: 300% ATK tim ke semua musuh, MIGHT (30%, 5s) untuk tim, dan 15 energy untuk tiap fighter.", "Bintang 1, roll B: +21,6% ATK dan +26,4% max HP.", "Bintang 5, roll B: +30,6% sampai 35,1% ATK dan sekitar +30% max HP."],
          en: ["Ability TENFOLD BOMB, every 10 seconds: 300% of the team's ATK to every enemy, MIGHT (30%, 5s) for the team and 15 energy for each fighter.", "1 star, B roll: +21.6% ATK and +26.4% max HP.", "5 stars, B roll: +30.6% to 35.1% ATK and about +30% max HP."],
        },
        id: "Pet Secret bertipe Attack Pet. Angkanya contoh dari layar beberapa pemain. Pet dengan bintang dan roll yang sama bisa sedikit berbeda.", en: "A Secret pet of the Attack Pet type. The numbers are examples from a few players' screens. Pets with the same stars and roll can differ a little." },
    ],
  },
];

export const asal = {
  judul: n("Di mana gear terbaik didapat", "Where the best gear drops"),
  ket: n("Raid dari layar game dan pengumuman resmi. Sisanya dari jawaban pemain, 24 sampai 27 Desember 2026.", "Raids come from the game screen and official posts. The rest comes from players' answers, 24 to 27 December 2026."),
  baris: [
    { kelas: "gear-stats", nama: "Raid",
      butir: {
        id: ["Arsenal Horror: Arsenal Horror's Maw.", "Siege Golem: Staff of Seven Jewels.", "Krampus: Glacier Leash.", "Owl Empress: Mask of the Owl Empress."],
        en: ["Arsenal Horror: Arsenal Horror's Maw.", "Siege Golem: Staff of Seven Jewels.", "Krampus: Glacier Leash.", "Owl Empress: Mask of the Owl Empress."],
      },
      id: "Semuanya gear Secret, jadi peluangnya kecil di tingkat mana pun.", en: "All of these are Secret, so the odds are low on every difficulty." },
    { kelas: "raids-bosses", nama: "Elemental Rush",
      butir: {
        id: ["Adam: Lance of the First.", "Ifrit: Hellfire Fang.", "Statue of God: Judgment Flail."],
        en: ["Adam: Lance of the First.", "Ifrit: Hellfire Fang.", "Statue of God: Judgment Flail."],
      },
      id: "Simpan Elemental Keys untuk boss yang gear-nya kamu butuhkan.", en: "Save your Elemental Keys for the boss whose gear you need." },
    { nama: "Story",
      butir: {
        id: ["Stage 13-5 di World 2: Mad Clown Scythe.", "Sky Dungeon (chapter 10): Blazing Bat, dari boss-nya."],
        en: ["Stage 13-5 in World 2: Mad Clown Scythe.", "Sky Dungeon (chapter 10): Blazing Bat, from its bosses."],
      },
      kelas: "raids-bosses", id: "Untuk Blazing Bat, pemain paling sering mengulang stage 10-5. Menurut mereka, cuma stage boss, yaitu stage kelima tiap chapter, yang menjatuhkan gear Secret.", en: "For the Blazing Bat, players mostly repeat stage 10-5. They say only boss stages, the fifth stage of each chapter, drop Secret gear." },
    { kelas: "raids-bosses", nama: "Secret Boss", id: "Golden Dragon Cannon, Cloud Lotus Throne, dan Heavenly Dragon Mantle. Boss ini kadang muncul di story dan Infinite.", en: "Golden Dragon Cannon, Cloud Lotus Throne and Heavenly Dragon Mantle. This boss sometimes shows up in the story and Infinite." },
    { nama: "Reaper Chests", id: "One-Eyed Mask. Pemain mendapatkannya dari Reaper Chests di guild.", en: "One-Eyed Mask. Players get it from Reaper Chests in the guild." },
  ],
};

const tim = (nama, isi, id, en) => ({ nama, id: `${isi}.${id ? " " + id : ""}`, en: `${isi}.${en ? " " + en : ""}` });
export const susunan = [
  {
    judul: n("Tim untuk story dan raid", "Teams for story and raids"),
    ket: n("Susunan dari panduan Sh1ron3 dan Sascha, versi 27 Desember 2026. Ini saran pemain, dan unit lain yang sekelas juga bisa. Tim untuk Arena diatur terpisah di slot PVP pada menu HEROES.", "Line-ups from the guide by Sh1ron3 and Sascha, version of 27 December 2026. These are player suggestions, and similar units work too. Your Arena team is set separately, in the PVP slot of the HEROES menu."),
    baris: [
      { ...tim(n("Story World 1", "World 1 story"), "Requiem Gangstar, Demon Lord of the Tempest, Conqueror of Flames, Thousand Blades Knight"), foto: [g("unit-s", "Tier S untuk DPS, dari kiri: Masked Sovereign, Stitched Scythemaster, Soul King, Crimson Lioness, Number One Hero, Final Moon Fang.", "Tier S for DPS, from the left: Masked Sovereign, Stitched Scythemaster, Soul King, Crimson Lioness, Number One Hero, Final Moon Fang.", true), g("unit-a", "Tier A, dari kiri: Absolute Despair, Dragonfire Brawler, Twilight Wing, Demon Lord of the Tempest, Conqueror of Flames, Mask Maker.", "Tier A, from the left: Absolute Despair, Dragonfire Brawler, Twilight Wing, Demon Lord of the Tempest, Conqueror of Flames, Mask Maker.", true)] },
      { ...tim(n("Story World 2", "World 2 story"), "Contract Queen, Number One Hero, Soul King, Thousand Blades Knight", "Stage terakhir di Abyss, 13-5, menyarankan 950.000 power. Ada pemain yang lolos dengan 550.000.", "The last Abyss stage, 13-5, recommends 950,000 power. One player clears it with 550,000."), foto: [g("story-abyss", "Chapter 13 di Abyss: musuh level 143-152, dengan gems dan ore 4x lipat.", "Chapter 13 on Abyss: level 143-152 enemies, with x4 gems and ore.", true)] },
      tim("Arsenal Horror", "Demon Lord of the Tempest, Conqueror of Flames, Unbound Captain, Goddess of the Sacred Flood", "Tim tanpa unit Secret.", "A team without any Secret units."),
      tim("Siege Golem", "Requiem Gangstar, Chief of the Kingdom of Science, Conqueror of Flames, The One", "Boss ini menerima 25% lebih sedikit damage, serta kebal BLEED dan POISON.", "This boss takes 25% less damage and is immune to BLEED and POISON."),
      tim("Owl Empress", "Requiem Gangstar, Chief of the Kingdom of Science, Number One Hero, Guardian Overseer"),
      tim("Krampus", "Soul King, Number One Hero, Stitched Scythemaster, Crimson Lioness"),
      tim(n("Semua raid, main manual", "Any raid, played manually"), "Soul King, Contract Queen, Number One Hero, Crimson Lioness"),
    ],
  },
  {
    judul: n("Tim untuk Elemental Rush dan boss besar", "Teams for Elemental Rush and big bosses"),
    ket: n("Dari panduan yang sama. SOG adalah singkatan pemain untuk Statue of God.", "From the same guide. SOG is the players' short name for Statue of God."),
    baris: [
      tim("Rime Beast", "Requiem Gangstar, Chief of the Kingdom of Science, Child of Thorns, Stitched Scythemaster"),
      tim("Ifrit", "Unbound Captain, Goddess of the Sacred Flood, Sawtooth Warhound, Libra Gold Saint"),
      tim("Adam", "Overlord of Death, Final Moon Fang, Room Surgeon, Guardian Overseer"),
      { nama: "Guanyin", id: "Versi terbaru panduan itu menulis SKIP, jadi mereka menyarankan melewatkan boss ini. Di versi sebelumnya timnya Crimson Lioness, Blood Blossom Demon, dan Sun Dance Swordsman.", en: "The newest version of that guide says SKIP, so they suggest leaving this boss alone. The version before it used Crimson Lioness, Blood Blossom Demon and Sun Dance Swordsman." },
      tim("Statue of God (SOG)", "Goddess of Light, Number One Hero, Soul King, Thousand Blades Knight"),
      tim("World Boss", "Contract Queen, Soul King, Number One Hero, Stitched Scythemaster"),
      tim("Guild Boss", "Soul King, Number One Hero, Stitched Scythemaster, Crimson Lioness"),
    ],
  },
];

export const singkatan = {
  judul: n("Singkatan yang dipakai pemain", "Abbreviations players use"),
  ket: n("Nama di chat sering beda dari nama di game. Unit Mythic dan Legendary juga ganti nama setelah awakening.", "Names in chat often differ from the game. Mythic and Legendary units also change names after awakening."),
  baris: [
    { kelas: "secret-units", nama: n("Secret dan Divine", "Secret and Divine"),
      butir: (() => { const a = ["SK: Soul King", "MS, Kaneki: Masked Sovereign", "N1H: Number One Hero", "FMF, Ichigo: Final Moon Fang", "CL: Crimson Lioness", "CQ, Makima: Contract Queen", "SS, Juuzou: Stitched Scythemaster", "AD: Absolute Despair"]; return { id: a, en: a }; })(),
      id: "SK dan MS adalah Divine, sisanya Secret. Satu catatan pemain menyebut SK, MS, N1H, dan CQ sebagai tim meta saat ini.", en: "SK and MS are Divine, the rest are Secret. One player's notes name SK, MS, N1H and CQ as the current meta team." },
    { nama: n("Mythic dan Legendary", "Mythic and Legendary"),
      butir: (() => { const a = ["TBK: Phantom Knight, Thousand Blades Knight", "Albedo: Pure White Devil, Guardian Overseer", "Giorno: Golden Gangstar, Requiem Gangstar", "Senku: Stone World Scientist, Chief of the Kingdom of Science", "Rimuru: Tempest Slime, Demon Lord of the Tempest", "Shizu: Masked Flame Swordsman, Conqueror of Flames", "Shinra: Devil's Footprints, All Creation Devil", "Denji: Sawtooth Hound, Sawtooth Warhound", "Aqua: Water Goddess, Goddess of the Sacred Flood", "Unohana: Braided Captain, Unbound Captain"]; return { id: a, en: a }; })(),
      id: "Nama pertama sebelum awakening, nama kedua sesudahnya. Chief of the Kingdom of Science kadang tertulis Chief of the Science Village.", en: "The first name is before awakening, the second is after. Chief of the Kingdom of Science is sometimes written as Chief of the Science Village." },
  ],
};
