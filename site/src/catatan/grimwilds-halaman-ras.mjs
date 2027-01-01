// Halaman Ras Grimwilds (1 Jan 2027): peluang, ras untuk tiap class, lalu isi tiap ras dan variannya. Angka Dustwing, Masquerader, dan
// Revenant dari kartu ras di dalam game sesudah New Beginnings; Kitsune, Runeborn, dan Cerythian dari panduan pemain di #builds (Desember 2026).
import { g, t } from "./grimwilds-gambar.mjs";

export const ras = {
  judul: t("Panduan ras", "Race guide"),
  ket: t(
    "Update New Beginnings menambah dua ras Epic, Dustwing dan Masquerader, dan merombak Revenant. Di sini ada peluang tiap ras, ras yang paling disarankan pemain, dan isi varian yang baru. Angka ras baru diambil dari kartu di dalam game.",
    "The New Beginnings update added two Epic races, Dustwing and Masquerader, and reworked the Revenant. This page covers the odds of every race, the races players recommend most, and what the new variants do. The numbers for the new races come from the in-game cards.",
  ),
  baris: [
    {
      nama: t("Ras terbaik, singkatnya", "Best races in short"),
      id: "Beberapa penulis build bilang ras baru terasa penting di Dread tinggi. Jadi jangan menunggu ras langka untuk mulai bermain.",
      en: "Several build authors say race only starts to matter at high Dread. So don't wait for a rare race before you start playing.",
      butir: {
        id: [
          "Untuk bertahan dan solo: Kitsune. Hampir semua class memakainya.",
          "Untuk damage: Hellsworn, terutama kalau ada healer di party.",
          "Untuk tank dan support: Runeborn varian Runemend atau Runeward, lalu Cerythian.",
          "Kalau belum punya ras Legendary atau Mythic: Corvin varian Goose untuk class penyerang.",
          "Kalau baru mulai: Stoneborn, yang menerima 10% damage lebih sedikit.",
        ],
        en: [
          "To survive and play solo: Kitsune. Almost every class uses it.",
          "For damage: Hellsworn, mostly with a healer in the party.",
          "For tanks and supports: Runeborn with the Runemend or Runeward variant, then Cerythian.",
          "Without a Legendary or Mythic race: Corvin with the Goose variant for damage classes.",
          "If you are just starting: Stoneborn, which takes 10% less damage.",
        ],
      },
    },
    {
      nama: t("Peluang tiap ras dan pity", "Race odds and pity"),
      id: "Ini daftar di tombol Odds pada layar pembuatan karakter, sesudah update. Peluangnya untuk satu tingkat, lalu dibagi ke ras di dalamnya.",
      en: "This is the list behind the Odds button in the character creator, after the update. Each chance is for the whole rarity and is shared by the races in it.",
      butir: {
        id: [
          "Common 52,75%: Human, Stoneborn, Sylvan.",
          "Uncommon 27%: Vargr, Gloamkin, Feyborn.",
          "Rare 14%: Duskborn, Hollowborn, Felari. Dijamin dalam 25 roll.",
          "Epic 5%: Corvin, Vespertil, Cerythian, Masquerader, Dustwing. Dijamin dalam 60 roll.",
          "Legendary 1%: Revenant, Runeborn, Wyrmkin. Dijamin dalam 150 roll.",
          "Mythic 0,25%: Hellsworn, Kitsune. Dijamin dalam 500 roll.",
        ],
        en: [
          "Common 52.75%: Human, Stoneborn, Sylvan.",
          "Uncommon 27%: Vargr, Gloamkin, Feyborn.",
          "Rare 14%: Duskborn, Hollowborn, Felari. Guaranteed within 25 rolls.",
          "Epic 5%: Corvin, Vespertil, Cerythian, Masquerader, Dustwing. Guaranteed within 60 rolls.",
          "Legendary 1%: Revenant, Runeborn, Wyrmkin. Guaranteed within 150 rolls.",
          "Mythic 0.25%: Hellsworn, Kitsune. Guaranteed within 500 rolls.",
        ],
      },
      foto: [g("ras-odds", "Peluang tiap tingkat ras sesudah New Beginnings", "The odds of each race rarity after New Beginnings")],
    },
    {
      nama: t("Dustwing: cara kerjanya", "Dustwing: how it works"),
      id: "Ras ngengat baru dari tingkat Epic. Kartunya menyarankan Priest dan Wizard. Semua variannya memakai Dust dan skill Wingbeat.",
      en: "The new Epic moth race. Its card favours the Priest and the Wizard. Every variant uses Dust and the skill Wingbeat.",
      butir: {
        id: [
          "Moth Dust: tiap serangan yang kena menaruh 1 Dust di target, paling banyak 5. Dust sendiri tidak berbuat apa-apa. Varianmu dan Wingbeat yang memakainya.",
          "Wingbeat: menghapus Dust dari semua musuh. Tiap musuh yang punya Dust terkena Blinded selama 1 turn, dengan peluang meleset 5% per Dust, paling banyak 25%. Cooldown 4 turn, tanpa mana.",
          "Kamu harus mengenai musuh dulu. Karena itu class yang jarang menyerang sulit memakainya.",
          "Kesan pemain di hari pertama terbagi. Beberapa menyebutnya lemah, tapi seorang pemain menilai varian Lantern lumayan untuk Priest.",
        ],
        en: [
          "Moth Dust: each hit you land puts 1 Dust on the target, up to 5. Dust does nothing by itself. Your variant and Wingbeat spend it.",
          "Wingbeat: clears the Dust from every enemy. Each enemy that had any is Blinded for 1 turn, with a 5% miss chance per Dust, up to 25%. 4-turn cooldown, no mana.",
          "You have to land hits first. That makes it hard to use on a class that rarely attacks.",
          "First-day opinions are split. Several players call it weak, but one thinks the Lantern variant seems decent on the Priest.",
        ],
      },
      foto: [g("ras-dustwing-woolly", "Kartu Dustwing varian Woolly", "The Dustwing card, Woolly variant")],
    },
    {
      nama: t("Dustwing: kelima variannya", "Dustwing: all five variants"),
      id: "Varian menentukan apa yang terjadi saat Dust di satu musuh mencapai 5. Woolly dan Lantern bekerja dengan cara lain.",
      en: "The variant decides what happens when an enemy reaches 5 Dust. Woolly and Lantern work differently.",
      butir: {
        id: [
          "Lantern (Drawn to the Light): tiap Dust membuat musuh menerima 1% damage lebih besar dari party-mu, sampai 5%. Dust-nya tidak hilang di angka 5.",
          "Hearthmoth (Hearthglow): di 5 Dust, teman dengan HP paling rendah pulih 5% max HP.",
          "Luna (Moonlit Eyespots): di 5 Dust, serangan musuh itu berikutnya 25% lebih lemah.",
          "Silkmoth (Silk Spool): di 5 Dust, musuh itu tidak bisa menghindar selama 1 turn.",
          "Woolly (Cozy Fluff): kamu menerima 4% damage lebih sedikit, tanpa syarat.",
          "Saran seorang pemain untuk Lantern di Priest: jangan pakai Wingbeat, supaya tambahan 5% damage-nya terus berjalan.",
        ],
        en: [
          "Lantern (Drawn to the Light): each Dust makes the enemy take 1% more damage from your party, up to 5%. Its Dust doesn't clear at 5.",
          "Hearthmoth (Hearthglow): at 5 Dust, your lowest-health ally heals 5% of their max health.",
          "Luna (Moonlit Eyespots): at 5 Dust, that enemy's next attack deals 25% less damage.",
          "Silkmoth (Silk Spool): at 5 Dust, that enemy can't dodge for 1 turn.",
          "Woolly (Cozy Fluff): you take 4% less damage, with no condition.",
          "One player's tip for Lantern on the Priest: don't use Wingbeat, so the extra 5% damage never stops.",
        ],
      },
      foto: [
        g("ras-dustwing-lantern", "Dustwing varian Lantern", "Dustwing, Lantern variant"),
        g("ras-dustwing-hearthmoth", "Dustwing varian Hearthmoth", "Dustwing, Hearthmoth variant"),
        g("ras-dustwing-luna", "Dustwing varian Luna", "Dustwing, Luna variant"),
        g("ras-dustwing-silkmoth", "Dustwing varian Silkmoth", "Dustwing, Silkmoth variant", 300),
      ],
    },
    {
      nama: t("Masquerader: cara kerjanya", "Masquerader: how it works"),
      id: "Ras boneka baru dari tingkat Epic. Kartunya menyarankan Warrior, Priest, dan Rogue.",
      en: "The new Epic puppet race. Its card favours the Warrior, the Priest and the Rogue.",
      butir: {
        id: [
          "Applause: tiap skill yang kamu pakai memberi 1 Applause, sampai 4. Di angka 4, skill berikutnya memberi 15% damage lebih besar dan menghabiskan semuanya.",
          "Strings Attached: seranganmu ke musuh yang Strung memberi 10% damage lebih besar.",
          "Pull the Strings: 3 physical damage, dan targetnya Strung selama 2 turn. Serangannya ke kamu 20% lebih lemah. Gratis, cooldown 4 turn.",
          "Pull the Strings tidak memakai mana. Seorang penulis build Stormslinger menyukainya untuk turn saat mana-nya kosong.",
        ],
        en: [
          "Applause: every skill you use earns 1 Applause, up to 4. At 4, your next skill deals 15% more damage and spends them.",
          "Strings Attached: your hits on a Strung enemy deal 10% more damage.",
          "Pull the Strings: 3 physical damage, and the target is Strung for 2 turns. Its attacks on you deal 20% less. Free, 4-turn cooldown.",
          "Pull the Strings costs no mana. One Stormslinger build author likes it as a filler for turns without mana.",
        ],
      },
      foto: [
        g("ras-masquerader-base", "Applause dan Strings Attached di kartu ras", "Applause and Strings Attached on the race card"),
        g("ras-pull-the-strings", "Kartu skill Pull the Strings", "The Pull the Strings skill card", 320),
      ],
    },
    {
      nama: t("Masquerader: Marionette, Porcelain, Phantom", "Masquerader: Marionette, Porcelain, Phantom"),
      id: "Varian yang lebih langka menambah bonus di atas varian sebelumnya, jadi Phantom punya semuanya.",
      en: "Each rarer variant adds a bonus on top of the one before, so Phantom has everything.",
      butir: {
        id: [
          "Marionette, yang paling umum: hanya Applause, Strings Attached, dan Pull the Strings.",
          "Porcelain: ditambah Gilded Cracks. Tiap kali HP-mu turun melewati 75%, 50%, dan 25%, damage-mu naik 3% sampai fight selesai, paling banyak 9%.",
          "Phantom, yang paling langka: ditambah Phantom Hand. Di awal tiap turn-mu, tangan hantunya memberi 2 magic damage ke semua musuh yang Strung.",
          "Gilded Cracks paling terasa di class yang HP-nya memang sering turun. Seorang pemain menyebut Devourer.",
          "Dibanding Corvin varian Goose, penulis build Stormslinger itu bilang Goose memberi total damage lebih besar.",
        ],
        en: [
          "Marionette, the most common: only Applause, Strings Attached and Pull the Strings.",
          "Porcelain: adds Gilded Cracks. Each time you drop below 75%, 50% and 25% health, you deal 3% more damage for the rest of the fight, up to 9%.",
          "Phantom, the rarest: adds Phantom Hand. At the start of each of your turns, the ghost hand deals 2 magic damage to every Strung enemy.",
          "Gilded Cracks pays off most on a class whose health drops a lot anyway. One player names the Devourer.",
          "Compared with Corvin's Goose variant, that Stormslinger author says Goose gives more damage overall.",
        ],
      },
      foto: [g("ras-masquerader-phantom", "Passive varian Phantom: Gilded Cracks dan Phantom Hand", "The Phantom variant's passives: Gilded Cracks and Phantom Hand")],
    },
    {
      nama: t("Revenant Experiment", "Revenant Experiment"),
      id: "Revenant dirombak di New Beginnings. Kedua varian yang kami lihat, Experiment dan Vengeful, menyimpan 20% damage yang kamu berikan sebagai Stolen Life, sampai 30% max HP. Ada juga varian biasa dengan skill Grave Touch, tapi kami belum melihat kartunya. Simpanannya kosong lagi sesudah tiap fight. Kartunya menyarankan Warrior dan Brawler.",
      en: "The Revenant was reworked in New Beginnings. Both variants we have seen, Experiment and Vengeful, store 20% of the damage you deal as Stolen Life, up to 30% of your max health. There is also a basic variant with the skill Grave Touch, but we haven't seen its card. It empties after each fight. The card favours the Warrior and the Brawler.",
      butir: {
        id: [
          "Di Experiment, Stolen Life menjadi Charge. Skill Discharge menghabiskan semuanya: petir hijau mengenai semua musuh sebesar Charge-mu, dengan peluang 50% memberi Shocked.",
          "Selama Charge penuh, kamu menerima 8% damage lebih sedikit.",
          "Sekali per zona, serangan mematikan menyisakan 15% HP ditambah Charge-mu, lalu Charge itu meledak ke semua musuh.",
          "Banyak pemain sekarang memilih varian ini, karena Discharge berguna selama kamu masih hidup.",
          "Salah satunya memakainya di Stormslinger dan puas. Seorang lainnya sudah mencobanya dan langsung mengganti rasnya.",
        ],
        en: [
          "On Experiment, Stolen Life becomes Charge. The skill Discharge spends all of it: green lightning hits every enemy for the amount you stored, with a 50% chance of Shocked.",
          "While your Charge is full, you take 8% less damage.",
          "Once per zone, a lethal hit leaves you at 15% health plus your Charge, and the Charge bursts over every enemy.",
          "Many players now pick this variant, because Discharge is useful while you are still alive.",
          "One of them runs it on a Stormslinger and is happy with it. Another tried it and rolled it off right away.",
        ],
      },
      foto: [
        g("ras-revenant-experiment", "Kartu Revenant varian Experiment", "The Revenant card, Experiment variant", 300),
        g("ras-revenant-experiment-text", "Shocking Reanimation dan Unfeeling", "Shocking Reanimation and Unfeeling"),
      ],
    },
    {
      nama: t("Revenant Vengeful", "Revenant Vengeful"),
      id: "Varian untuk damage. Stolen Life tidak menyembuhkanmu selama kamu hidup. Bonus lama saat HP rendah juga sudah hilang. Dua hal itu sering dikeluhkan.",
      en: "The damage variant. Stolen Life does not heal you while you are alive, and the old bonus at low health is gone. Players complain about both.",
      butir: {
        id: [
          "Deathly Might: selama Stolen Life penuh, kamu memberi 12% damage lebih besar.",
          "Burning Vengeance: sekali per zona, serangan mematikan menghidupkanmu lagi di 1 HP selama 2 turn. Selama itu kamu tidak bisa mati, dan damage-mu naik 20% sampai 50% sesuai simpananmu.",
          "Bunuh satu musuh dalam 2 turn itu, dan kamu pulih sebesar simpananmu ditambah 10% max HP. Kalau tidak ada yang mati, kamu yang mati.",
          "Pemain Berserker dan Warrior sering bertanya: Vengeful atau Experiment? Beberapa memilih Vengeful untuk damage dan Experiment untuk bertahan, tapi jawabannya belum sepakat.",
          "Kalau kamu melawan boss sendirian, hitung dulu: membunuh sesuatu dalam 2 turn sulit di sana.",
        ],
        en: [
          "Deathly Might: while your Stolen Life is full, you deal 12% more damage.",
          "Burning Vengeance: once per zone, a lethal hit brings you back at 1 health for 2 turns. You can't die during that time, and you deal 20% to 50% more damage depending on what you stored.",
          "Kill an enemy within those 2 turns and you heal what you stored plus 10% of max health. If nothing dies, you do.",
          "Berserker and Warrior players often ask: Vengeful or Experiment? Some pick Vengeful for damage and Experiment to survive, but the answers don't agree yet.",
          "If you fight a boss alone, think it through first: killing something within 2 turns is hard there.",
        ],
      },
      foto: [
        g("ras-revenant-vengeful", "Kartu Revenant varian Vengeful", "The Revenant card, Vengeful variant", 300),
        g("ras-revenant-vengeful-text", "Burning Vengeance dan Deathly Might", "Burning Vengeance and Deathly Might"),
      ],
    },
    {
      nama: t("Kitsune: ras untuk bertahan", "Kitsune: the survival race"),
      id: "Ras Mythic yang paling sering disarankan. Rinciannya dari panduan seorang pemain Paladin, 15 Desember, kecuali angka Moon Veil yang sudah kami sesuaikan dengan Christmas Update.",
      en: "The most recommended Mythic race. The details come from a Paladin player's guide of 15 December, except the Moon Veil heal, which we brought in line with the Christmas Update.",
      butir: {
        id: [
          "Skill penyembuhnya memulihkan 15% max HP satu hero, menghapus satu debuff, dan bisa memberi Fox Double yang menyerap 8% damage.",
          "Foxfire terisi dari damage yang kamu atau Fox Double-mu terima, heal yang kamu berikan, dan seranganmu ke musuh yang Beguiled. Foxfire Lantern menambah 20%. Di 100, Foxfire berubah menjadi Moon Veil di turn berikutnya.",
          "Moon Veil berjalan 3 turn: 20% damage lebih sedikit untukmu dan 10% untuk teman. Tiap turn hero yang paling terluka pulih 5% max HP.",
          "Heal dari ras tidak ikut naik dengan Faith, kata catatan patch 1 Januari.",
          "Varian Tenko paling lengkap. Varian lain, seperti Byakko dan Genko, tidak punya semua efek di atas.",
        ],
        en: [
          "Its healing skill restores 15% of a hero's max health, clears one debuff and can give a Fox Double that absorbs 8% damage.",
          "Foxfire fills from damage you or your Fox Doubles take, healing you give and hits on Beguiled enemies. Foxfire Lantern adds 20%. At 100, Foxfire turns into Moon Veil on your next turn.",
          "Moon Veil lasts 3 turns: 20% less damage for you and 10% for allies. Each turn the most wounded hero heals 5% of max health.",
          "Race heals don't grow with Faith, according to the 1 January patch notes.",
          "The Tenko variant is the most complete. The others, such as Byakko and Genko, don't have every effect above.",
        ],
      },
    },
    {
      nama: t("Hellsworn: ras untuk damage", "Hellsworn: the damage race"),
      id: "Ras Mythic pilihan class penyerang: Berserker, Ranger, Rogue, Stormslinger, Warrior, Mistwalker, Wizard, Brawler, Devourer, dan Gravewarden. Kami belum punya kartunya, jadi angkanya tidak kami tulis.",
      en: "The Mythic pick for damage classes: Berserker, Ranger, Rogue, Stormslinger, Warrior, Mistwalker, Wizard, Brawler, Devourer and Gravewarden. We don't have its card yet, so we leave out the numbers.",
      butir: {
        id: [
          "Paling bagus di party dengan Priest, karena Hellsworn tidak membantumu bertahan sebaik Kitsune.",
          "Variannya antara lain Archfiend dan Prime Evil. Seorang pemain menyarankan varian 3% kalau kamu punya reroll lebih.",
          "Untuk Warlock pendapatnya terbagi. Ada yang memakainya untuk damage, ada yang bilang tidak cocok.",
        ],
        en: [
          "Best in a party with a Priest, because Hellsworn doesn't keep you alive as well as Kitsune does.",
          "Its variants include Archfiend and Prime Evil. One player suggests the 3% variant if you have rerolls to spare.",
          "Opinions differ for the Warlock. Some use it for damage, one player says it doesn't suit the class.",
        ],
      },
    },
    {
      nama: t("Runeborn: lima varian yang berbeda jauh", "Runeborn: five very different variants"),
      id: "Ras Legendary ini berubah total tergantung variannya, jadi cek varianmu sebelum memilih class.",
      en: "This Legendary race changes completely with its variant, so check yours before you pick a class.",
      butir: {
        id: [
          "Runemend: menyembuhkan party saat kena pukul dan membuat buff-mu 10% lebih kuat. Untuk Priest, Bard, Visionary, Paladin, dan Gravewarden.",
          "Runeward: ward gratis. Untuk tank di Dread tinggi.",
          "Runefleet: turn tambahan. Disukai pemain Mistwalker dan Rogue, terutama solo atau berdua.",
          "Runerage: tambahan damage. Penulis tier list Ranger menaruhnya di tingkat kedua. Pada hari update mereka sempat menyebutnya lemah tanpa pernah memakainya, lalu bilang masih bagus. Pemain lain di utas yang sama menyukai tambahan 10% damage-nya.",
          "Runeprism: tiap warna runestone yang menyala memberi bonus, misalnya biru +3% block, merah +3% damage, dan hijau +3% dodge. Kalau keempatnya sewarna, efeknya 25% lebih kuat. Kartunya menulis cocok untuk semua class, dan belum ada saran yang lebih jelas dari pemain.",
        ],
        en: [
          "Runemend: heals the party when it gets hit and makes your buffs 10% stronger. For Priest, Bard, Visionary, Paladin and Gravewarden.",
          "Runeward: a free ward. For tanks at high Dread.",
          "Runefleet: extra turns. Liked by Mistwalker and Rogue players, mostly solo or in a duo.",
          "Runerage: extra damage. The author of a Ranger tier list put it in second place. On update day they first called it weak without ever having used it, then said it is still good. Another player in the same thread likes its 10% damage bonus.",
          "Runeprism: each colour among your lit runestones gives a bonus, such as blue +3% block, red +3% damage and green +3% dodge. When all four share a colour, the payout is 25% stronger. Its card favours any path, and players have no clearer advice yet.",
        ],
      },
    },
    {
      nama: t("Wyrmkin: pilih scale-nya", "Wyrmkin: pick the scale"),
      id: "Ras Legendary ini membawa cuaca ke tiap fight. Ketujuh scale dengan angkanya ada di panduan utama, bagian Ras yang paling sering disarankan.",
      en: "This Legendary race brings weather to every fight. All seven scales and their numbers are in the main guide, under Most recommended races.",
      butir: {
        id: [
          "Jadescale: untuk party. Dodge untuk semua, dan wind damage tiap turn. Cuma tersedia sampai 11 Januari.",
          "Shadowscale: dodge untuk party, dan musuh lebih sering meleset. Disukai Mistwalker untuk solo.",
          "Rimescale: musuh memberi damage lebih sedikit. Seorang pemain Gravewarden mengganti Jadescale-nya dengan ini.",
          "Kata seorang pemain, wind damage Jadescale juga menghabiskan pertahanan pertama elite dari vow Dread.",
        ],
        en: [
          "Jadescale: for a party. Dodge for everyone and wind damage every turn. Only available until 11 January.",
          "Shadowscale: dodge for the party, and enemies miss more often. Liked by Mistwalkers for solo play.",
          "Rimescale: enemies deal less damage. One Gravewarden player swapped their Jadescale for it.",
          "One player says Jadescale's wind damage also uses up the first guard that a Dread vow gives to elites.",
        ],
      },
    },
    {
      nama: t("Corvin, Cerythian, dan Vespertil", "Corvin, Cerythian and Vespertil"),
      id: "Tiga ras Epic lama ini masih sering dipakai, dan jauh lebih mudah didapat daripada ras Legendary.",
      en: "These three older Epic races are still widely used, and far easier to get than a Legendary.",
      butir: {
        id: [
          "Corvin: untuk damage. Tambahan 20% damage-nya baru jalan saat HP musuh di bawah setengah, tapi +8% crit chance ke musuh yang Bleeding selalu berlaku. Varian Goose paling sering disarankan, untuk Rogue, Ranger, Mistwalker, dan Stormslinger.",
          "Cerythian: untuk support dan tank. Gem-nya menyala tiap turn, dan tiap gem mengurangi damage yang kamu terima sebesar 1,25%. Gem bisa dipakai untuk memberi ward ke teman.",
          "Cerythian varian Gemstag dan Yulestag bagus saat berdua, Gemcrowned untuk tim penuh, kata penulis build Priest. Yulestag cuma tersedia sampai 11 Januari.",
          "Vespertil: varian Elder dan Royal dipakai Rogue, Warrior, dan Mistwalker.",
        ],
        en: [
          "Corvin: for damage. Its 20% extra damage only works once an enemy is below half health, but its +8% crit chance against Bleeding enemies always applies. Goose is the most recommended variant, for Rogue, Ranger, Mistwalker and Stormslinger.",
          "Cerythian: for supports and tanks. Its gems light up every turn, and each gem cuts the damage you take by 1.25%. You can spend gems to ward an ally.",
          "The Gemstag and Yulestag variants suit a duo and Gemcrowned a full team, says a Priest build author. Yulestag is only available until 11 January.",
          "Vespertil: Rogue, Warrior and Mistwalker players use the Elder and Royal variants.",
        ],
      },
    },
    {
      nama: t("Ras Common sampai Rare yang layak dipakai", "Common to Rare races worth keeping"),
      id: "Kalau reroll-mu habis, ras ini cukup untuk naik level. Urutannya dari panduan Warrior, Ranger, dan Priest.",
      en: "If you are out of rerolls, these are good enough to level up. The picks come from Warrior, Ranger and Priest guides.",
      butir: {
        id: [
          "Stoneborn: 10% damage lebih sedikit. Bagus untuk Warrior, Paladin, dan Priest. Di Dread tinggi musuh bisa mencurinya, kata seorang penulis.",
          "Duskborn: menyimpan damage yang kamu terima dan heal yang berlebih, sampai 20% max HP, lalu memakainya sebagai magic damage.",
          "Felari: pilihan damage kalau belum punya Corvin. Ada di tingkat ketiga untuk Ranger, bersama Feyborn dan Human.",
          "Human: aman untuk semua class.",
        ],
        en: [
          "Stoneborn: 10% less damage taken. Good for the Warrior, Paladin and Priest. At high Dread enemies can steal it, says one author.",
          "Duskborn: stores damage you take and excess healing, up to 20% of max health, then spends it as magic damage.",
          "Felari: a damage pick if you have no Corvin yet. It sits in third place for the Ranger, next to Feyborn and Human.",
          "Human: fine for every class.",
        ],
      },
    },
    {
      nama: t("Sebelum kamu reroll", "Before you reroll"),
      id: "Reroll ras dan reroll varian adalah dua barang yang berbeda. Salah pilih bisa membuang ras yang mau kamu simpan.",
      en: "Race rerolls and variant rerolls are two different items. Mixing them up can throw away a race you wanted to keep.",
      butir: {
        id: [
          "Race Reroll mengganti rasnya. Variant Reroll hanya mengganti varian ras yang sekarang.",
          "Seorang pemain kehilangan Hellsworn karena memakai race reroll saat mau mengganti variannya. Baca tombolnya dulu.",
          "Game bertanya dulu sebelum mengganti varian langka atau ras Legendary ke atas. Jangan klik terlalu cepat.",
          "Simpan ras bagus di slotnya, lalu roll di slot lain. Slot ras ke-8 terbuka sesudah menamatkan Dread 50 dan membayar 2.500 Rune.",
          "Pakai kode aktif dulu, karena beberapa memberi reroll gratis.",
        ],
        en: [
          "A Race Reroll changes the race. A Variant Reroll only changes the variant of your current race.",
          "One player lost Hellsworn by using a race reroll when they wanted a new variant. Read the button first.",
          "The game asks before it replaces a rare variant or a Legendary or better race. Don't click through too fast.",
          "Keep a good race in its slot and roll in another one. Race slot 8 opens after you clear Dread 50 and pay 2,500 Runes.",
          "Redeem the active codes first, because some of them give free rerolls.",
        ],
      },
    },
  ],
};
