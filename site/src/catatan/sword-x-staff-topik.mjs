// Halaman topik Sword x Staff (/panduan/<slug>/): bagian kelas dan build. Bagian lainnya di sword-x-staff-topik-2.mjs, alat bantunya di sword-x-staff-alat.mjs.
// Bahan: forum #guides, #new-season-discussion, dan #game-chat di Discord resminya (diekspor pemilik situs 30 Des 2026) serta poster kelas dan pengumuman resminya.
// Susunan skill = pilihan pemain, ditulis ulang dari teks atau dari potongan layarnya. Nama skill mengikuti poster resmi kalau ada. Tak ada yang diuji di dalam game.
import { b, g, n, susun } from "./sword-x-staff-alat.mjs";

export const kelas = {
  judul: n("Memilih dan mengganti kelas", "Choosing and changing your class"),
  ket: n(
    "Ciri kelas dari poster resminya, sisanya pendapat dan pengalaman pemain di Discord resminya sampai 30 Desember.",
    "Class descriptions come from the official posters. The rest is player opinion and experience from the official Discord up to 30 December.",
  ),
  baris: [
    b("Kelas mana untuk pemain gratisan", "Which class for a free player", "Sorcerer paling sering disebut paling gampang, karena serangannya kena banyak musuh dan cepat di story. Duelist di urutan berikutnya. Knight dan Sage lebih lambat kalau main sendiri, tapi dicari di tim.", "Sorcerer is named most often as the easiest, because its attacks hit many enemies and it clears the story fast. Duelist comes next. Knight and Sage are slower alone but wanted in teams.", {
      foto: [g("skill-archmage", "Skill resmi Archmage, tingkat 3 dari jalur Sorcerer.", "Official Archmage skills, tier 3 of the Sorcerer line.")],
    }),
    b("Ciri empat kelas", "What the four classes do", "Kamu mulai sebagai Warrior atau Mage, lalu memilih cabangnya di Cinder Ridge.", "You start as a Warrior or a Mage, then pick a branch in Cinder Ridge.", {
      butir: [
        ["Duelist: cepat dan mengandalkan burst. Bonus kelasnya Crit Rate, tapi serangannya mudah ditahan Knight.", "Duelist: fast and built on burst. Its class bonus is Crit Rate, but Knights block its hits easily."],
        ["Knight: benteng tim dengan shield dan block. Bonus kelasnya Block Rate.", "Knight: the team's fortress with shields and blocks. Its class bonus is Block Rate."],
        ["Sorcerer: ahli serangan area. Bonus kelasnya Accuracy, jadi damage-nya stabil.", "Sorcerer: the area damage expert. Its class bonus is Accuracy, so its damage is steady."],
        ["Sage: heal, kontrol, dan summon. Bonus kelasnya Healing Boost.", "Sage: healing, control and summons. Its class bonus is Healing Boost."],
      ],
    }),
    b("Nama kelas tiap tingkat", "Class names by tier", "Tingkat 3 terbuka di Season 1, lalu satu tingkat baru tiap season. Nama tingkat 6 untuk jalur Sage belum kami temukan.", "Tier 3 opens in Season 1, then one new tier each season. We haven't found the tier 6 name for the Sage line.", {
      butir: [
        ["Duelist: Berserker, Conqueror, Ravager, Marauder.", "Duelist: Berserker, Conqueror, Ravager, Marauder."],
        ["Knight: Paladin, Guardian, Templar, Justicar.", "Knight: Paladin, Guardian, Templar, Justicar."],
        ["Sorcerer: Archmage, Destroyer, Magister, lalu Arcanarch. Nama terakhir ini ejaan pemain, belum kami lihat di pengumuman resmi.", "Sorcerer: Archmage, Destroyer, Magister, then Arcanarch. That last name is how players spell it. We haven't seen it in an official post."],
        ["Sage: Arcanist, Dominator, Prophet.", "Sage: Arcanist, Dominator, Prophet."],
      ],
    }),
    b("Kapan boleh ganti kelas", "When to change class", "Tunggu Aqualis dan Lv. 100. Di Verdantglade dan Cinder Ridge skill tidak dikonversi, jadi Warrior yang pindah ke Mage cuma punya dua skill bawaan Mage.", "Wait for Aqualis and Lv. 100. In Verdantglade and Cinder Ridge your skills are not converted, so a Warrior who becomes a Mage has only the two default Mage skills."),
    b("Lossless Class Change", "Lossless Class Change", "Terbuka di Aqualis lewat Class Mentor di map. Biayanya satu Slate, dan kamu dapat satu gratis tiap minggu. Slate gratis yang tidak dipakai tidak menumpuk.", "Opens in Aqualis at the Class Mentor on the map. It costs one Slate, and you get a free one every week. Unused free Slates don't stack.", {
      butir: [
        ["Kamu memilih satu dari tiga set skill acak.", "You choose one of three random skill sets."],
        ["Technique jadi Technique, Charm jadi Charm, dengan rarity dasar dan tingkat kelas yang sama. Bintangnya tetap, skill-nya acak.", "Techniques become Techniques and Charms become Charms, with the same base rarity and class tier. The stars stay, the skill itself is random."],
        ["Selama 8 jam kamu masih bisa kembali dan semuanya pulih. Setelah itu, kembali ke kelas lama butuh Slate lagi.", "For 8 hours you can go back and get everything restored. After that, returning costs another Slate."],
      ],
    }),
    b("Yang tertinggal kalau ganti kelas", "What stays behind when you change", "Power langsung turun, karena senjata dan gear lama terkunci di tas dan kelas baru mulai dari gear biru. Relic, Companion, dan gem juga dibangun untuk stat kelas lama.", "Your Power drops at once, because your old weapon and gear are locked in the bag and the new class starts with blue gear. Your relics, Companions and gems were also built for the old class.", {
      butir: [
        ["Simpan beberapa gear bagus untuk kelas baru sebelum pindah.", "Save some good gear for the new class before you switch."],
        ["Jangan pindah cuma karena satu season menguntungkan kelas lain. Tiga pemain yang membahasnya sama-sama menyarankan bertahan.", "Don't switch only because one season favours another class. Three players who discussed this all advise staying."],
      ],
    }),
    b("Class Rollback", "Class Rollback", "Mengembalikanmu ke Warrior atau Mage tanpa konversi. Gunanya menarik skill tingkat rendah dari pool yang kecil. Untuk kebanyakan pemain, Lossless Class Change lebih baik.", "Puts you back to Warrior or Mage with no conversion. It is meant for pulling low-tier skills from a small pool. For most players the Lossless Class Change is better."),
    b("Bonus stat kelas tingkat 5", "Tier 5 class stat bonuses", "Dibaca dari layar game yang dibagikan pemain.", "Read from in-game screens shared by players.", {
      butir: [
        ["Magister: ATK 54%, DEF 36%, HP 37%, SPD 40%, Accuracy 20%.", "Magister: ATK 54%, DEF 36%, HP 37%, SPD 40%, Accuracy 20%."],
        ["Templar: ATK 36%, DEF 49%, HP 44%, SPD 38%, Block Rate 20%.", "Templar: ATK 36%, DEF 49%, HP 44%, SPD 38%, Block Rate 20%."],
        ["Ravager: ATK 44%, DEF 37%, HP 37%, SPD 49%, Crit Rate 20%.", "Ravager: ATK 44%, DEF 37%, HP 37%, SPD 49%, Crit Rate 20%."],
        ["Prophet: ATK, DEF, dan SPD 40,5%, HP 45,5%, Crit RES 10%, Healing Boost 20%.", "Prophet: ATK, DEF and SPD 40.5%, HP 45.5%, Crit RES 10%, Healing Boost 20%."],
      ],
    }),
    b("Kelas terkuat per season", "Strongest class by season", "Pemain tidak sepakat, dan beberapa bilang tidak ada kelas terbaik. Ini pendapat yang paling sering muncul.", "Players don't agree, and some say there is no best class. These are the opinions that come up most.", {
      butir: [
        ["Season 1: Duelist sering kesulitan di sini, lalu jauh lebih kuat di season berikutnya.", "Season 1: Duelists often struggle here, then get much stronger the season after."],
        ["Season 2: Conqueror disebut paling kuat, Dominator lemah.", "Season 2: Conqueror is called the strongest and Dominator weak."],
        ["Season 3: Prophet naik. Sorcerer selalu bagus untuk gerombolan musuh.", "Season 3: Prophet moves up. Sorcerers are always good against groups."],
        ["Season 4: Marauder paling sering ditebak jadi yang terkuat, tapi ada yang menjagokan jalur Sorcerer. Season-nya baru mulai 19 Desember.", "Season 4: Marauder is the most common guess for the strongest, though some back the Sorcerer line. The season only started on 19 December."],
      ],
    }),
    b("Naik kelas di Season 4", "Class advancement in Season 4", "Mentor untuk tingkat 6 ada di Harpadia IX, sekitar 3-4 hari setelah season mulai.", "The tier 6 mentor is in Harpadia IX, about 3-4 days after the season starts.", {
      butir: [
        ["Satu Ravager menghitung 3.073 Stellatie dan 400 Covenite untuk memenuhi syarat skill-nya tanpa Skill Voucher.", "One Ravager counted 3,073 Stellaties and 400 Covenites to meet the skill requirement without Skill Vouchers."],
        ["Setelah syaratnya terpenuhi, berhenti menarik skill dan simpan sisanya untuk kelas baru.", "Once you meet the requirement, stop pulling skills and save the rest for the new class."],
      ],
    }),
    b("Skill baru jangan langsung dipakai", "Don't rush to the new skills", "Skill kelas baru baru mengalahkan set lama setelah rarity-nya cukup tinggi. Panduan Duelist menyebut Mythic untuk Ravager dan Divine untuk Marauder. Sebelum itu, pakai set lama dan ganti satu per satu.", "New class skills only beat your old set once their rarity is high enough. The Duelist guides name Mythic for Ravager and Divine for Marauder. Until then keep the old set and swap skills one by one."),
    b("Komposisi 4v4", "4v4 team line-up", "Satu susunan yang disarankan pemain di Season 2: Knight di depan dengan Heart of Challenge, Valor Surge, dan Lunarwater Threads, dua Sorcerer Wind di pojok belakang, dan satu Duelist dengan Gale Dance untuk Speed. Sage sering tidak dibawa, tapi satu pemain tetap suka ada healer.", "One line-up players suggest for Season 2: a Knight in front with Heart of Challenge, Valor Surge and Lunarwater Threads, two Wind Sorcerers in the back corners, and a Duelist with Gale Dance for Speed. Sages are often left out, though one player still likes a healer."),
  ],
};

export const duelist = {
  judul: n("Build Duelist sampai Marauder", "Duelist to Marauder builds"),
  ket: n(
    "Dari panduan AsuraBlade, AdventRIP, dan pemain lain di forum resminya. Build Marauder baru berumur beberapa hari dan masih bisa berubah.",
    "From the guides by AsuraBlade, AdventRIP and other players in the official forum. The Marauder builds are only days old and may still change.",
  ),
  baris: [
    b("Warrior", "Warrior", "Di hari pertama pakai saja skill damage terkuatmu. Setelah punya pilihan, susun dua set ini. Kalau Crit Rate masih di bawah 50%, pakai Boiling Bloodlust.", "On your first days just use your strongest damage skills. Once you have a choice, build these two sets. If your Crit Rate is under 50%, use Boiling Bloodlust.", {
      butir: [
        ["Satu musuh: Edge Strike, Lion Combo, Whirlwind, Heavy Impact. Charm: Insightful Eye, Strength Rules, Warrior's Essence, Blade Tempest.", "Single target: Edge Strike, Lion Combo, Whirlwind, Heavy Impact. Charms: Insightful Eye, Strength Rules, Warrior's Essence, Blade Tempest."],
        ["Banyak musuh: Gravity Pull, Leap Attack, Whirlwind, lalu Mountain Collapse atau Quadrant Slash. Charm: Insightful Eye, Strength Rules, Warrior's Essence, Counter Blade.", "Groups: Gravity Pull, Leap Attack, Whirlwind, then Mountain Collapse or Quadrant Slash. Charms: Insightful Eye, Strength Rules, Warrior's Essence, Counter Blade."],
      ],
    }),
    b("Duelist, tingkat 2", "Duelist, tier 2", "Kalau sering mati, ganti satu Charm dengan Indomitable Will.", "If you die often, swap one Charm for Indomitable Will.", {
      butir: [
        ["Satu musuh: Edge Strike, Lion Combo, Flash Dash, Heavy Impact. Charm: Insightful Eye, Crit Mastery, Strength Rules, Blazing Clash.", "Single target: Edge Strike, Lion Combo, Flash Dash, Heavy Impact. Charms: Insightful Eye, Crit Mastery, Strength Rules, Blazing Clash."],
        ["Banyak musuh: Flame Aura, Leap Attack, Whirlwind, Sunset Sword. Charm: Insightful Eye, Crit Mastery, Strength Rules, Counter Blade.", "Groups: Flame Aura, Leap Attack, Whirlwind, Sunset Sword. Charms: Insightful Eye, Crit Mastery, Strength Rules, Counter Blade."],
        ["PvP lawan Knight: Darkness Descends, Fire Slash, Edge Strike, Heavy Impact. Eye for an Eye milik Knight menghukum serangan yang kena berkali-kali.", "PvP against Knights: Darkness Descends, Fire Slash, Edge Strike, Heavy Impact. The Knight's Eye for an Eye punishes multi-hit attacks."],
      ],
    }),
    b("Berserker, tingkat 3", "Berserker, tier 3", "Blade of Judgement menyumbang 45-60% damage Berserker menurut satu panduan, jadi kejar Charm ini di Season 1. Charm ini butuh banyak hit: Eclipse Slash memberi 6, Sunset Sword 5.", "According to one guide Blade of Judgement does 45-60% of a Berserker's damage, so chase this Charm in Season 1. It needs many hits: Eclipse Slash has 6, Sunset Sword 5.", {
      butir: [
        ["Satu musuh: Hunter's Judgment, Lion Combo, Sunset Sword, Eclipse Slash. Charm: Blade of Judgement, Insightful Eye, Crit Mastery, Strength Rules.", "Single target: Hunter's Judgment, Lion Combo, Sunset Sword, Eclipse Slash. Charms: Blade of Judgement, Insightful Eye, Crit Mastery, Strength Rules."],
        ["Banyak musuh: Flame Aura, Hunter's Judgment, Whirlwind, Sunset Sword. Charm: Blade of Judgement, Insightful Eye, Crit Mastery, Blade Siphon.", "Groups: Flame Aura, Hunter's Judgment, Whirlwind, Sunset Sword. Charms: Blade of Judgement, Insightful Eye, Crit Mastery, Blade Siphon."],
        ["PvP: set satu musuh, tapi Strength Rules diganti Indomitable Will. Pakai Gale Dance kalau kamu kalah cepat.", "PvP: the single target set with Indomitable Will instead of Strength Rules. Use Gale Dance if you are slower."],
      ],
    }),
    b("Conqueror untuk dungeon dan bos", "Conqueror for dungeons and bosses", "Semua set Conqueror memakai Charm Piercing Assault dan hampir semuanya Tactical Adaptation.", "Every Conqueror set uses the Charm Piercing Assault, and almost all of them Tactical Adaptation.", {
      butir: [
        ["Dungeon: Doom Blade, Dreadful Shadow, Blade Storm, Flickering Blade. Charm tambahan: Soul Breaker, Indomitable Will.", "Dungeon: Doom Blade, Dreadful Shadow, Blade Storm, Flickering Blade. Extra Charms: Soul Breaker, Indomitable Will."],
        ["Bos: Flash Fire, Flame Aura, Eclipse Slash, Flickering Blade. Charm tambahan: Blade of Judgement, Crit Mastery.", "Boss: Flash Fire, Flame Aura, Eclipse Slash, Flickering Blade. Extra Charms: Blade of Judgement, Crit Mastery."],
        ["Dungeon mudah yang mau cepat: Flash Fire, Fire Slash, Gravity Pull, Flickering Blade. Semuanya tanpa cooldown. Charm tambahan: Soul Splash, Sharp Feathers.", "Fast runs in easy dungeons: Flash Fire, Fire Slash, Gravity Pull, Flickering Blade. None has a cooldown. Extra Charms: Soul Splash, Sharp Feathers."],
        ["Bertahan hidup: Doom Blade, Hunter's Judgment, Eclipse Slash, Sunset Sword. Charm tambahan: Blade Siphon, lalu Soul Breaker atau Soulfire Protection.", "Survival: Doom Blade, Hunter's Judgment, Eclipse Slash, Sunset Sword. Extra Charms: Blade Siphon, then Soul Breaker or Soulfire Protection."],
      ],
      foto: [g("conqueror", "Conqueror dan empat skill yang dikenalkan bersamanya.", "Conqueror and the four skills introduced with it.")],
    }),
    b("Conqueror untuk PvP dan Split Mirage", "Conqueror for PvP and Split Mirage", "Susunannya berubah kalau lawannya Knight.", "The set changes when you face a Knight.", {
      butir: [
        ["Lawan selain Knight: Fire Slash, Darkness Descends, Eclipse Slash, Flickering Blade. Charm: Piercing Assault, Tactical Adaptation, Soul Breaker, Indomitable Will.", "Against anyone but Knights: Fire Slash, Darkness Descends, Eclipse Slash, Flickering Blade. Charms: Piercing Assault, Tactical Adaptation, Soul Breaker, Indomitable Will."],
        ["Lawan Knight: Doom Blade, Asura's Grasp, Darkness Descends, Fire Slash. Soul Breaker diganti Desperate Valor.", "Against Knights: Doom Blade, Asura's Grasp, Darkness Descends, Fire Slash. Desperate Valor replaces Soul Breaker."],
        ["Split Mirage cepat: Flash Fire, Doom Blade, Flash Dash, Leap Attack. Charm: Piercing Assault, Crit Mastery, Soul Splash, Warrior's Essence.", "Fast Split Mirage: Flash Fire, Doom Blade, Flash Dash, Leap Attack. Charms: Piercing Assault, Crit Mastery, Soul Splash, Warrior's Essence."],
      ],
    }),
    b("Ravager untuk damage", "Ravager for damage", "Ravager terasa lemah di awal, lalu kuat setelah Crit Rate melewati sekitar 120% dan skill-nya Divine ke atas.", "Ravager feels weak at first, then gets strong once your Crit Rate passes about 120% and your skills are Divine or better.", {
      butir: [
        ["Banyak musuh: Doom Blade, Night Curse, Solaris Storm, Blade Storm. Charm: Piercing Assault, Crit Mastery, Tactical Adaptation, Soul Breaker.", "Groups: Doom Blade, Night Curse, Solaris Storm, Blade Storm. Charms: Piercing Assault, Crit Mastery, Tactical Adaptation, Soul Breaker."],
        ["Satu musuh dengan Nyxarchon: Shattering Dance, Flickering Blade, Sunset Sword, Eclipse Slash. Charm: Blade of Judgement, Crit Mastery, Tactical Adaptation, Blazing Clash.", "Single target with Nyxarchon: Shattering Dance, Flickering Blade, Sunset Sword, Eclipse Slash. Charms: Blade of Judgement, Crit Mastery, Tactical Adaptation, Blazing Clash."],
        ["Satu musuh dengan Pandarial: Shattering Dance, Air Break, Flickering Blade, Eclipse Slash. Blade of Judgement diganti Piercing Assault.", "Single target with Pandarial: Shattering Dance, Air Break, Flickering Blade, Eclipse Slash. Piercing Assault replaces Blade of Judgement."],
      ],
    }),
    b("Empat set Ravager dari AdventRIP", "AdventRIP's four Ravager sets", "Dari panduannya, 2 Desember. Keempatnya memakai Charm Piercing Assault dan Tactical Adaptation, jadi di bawah cuma dua Charm sisanya.", "From their guide, 2 December. All four use the Charms Piercing Assault and Tactical Adaptation, so only the other two are listed.", {
      butir: [
        ["Dungeon: Glacial Song, Shadow's End, Solaris Storm, Blade Storm. Charm: Scarlet Zeal, Soul Splash.", "Dungeon: Glacial Song, Shadow's End, Solaris Storm, Blade Storm. Charms: Scarlet Zeal, Soul Splash."],
        ["Damage tertinggi: Air Break, Flash Fire, Blade Storm, Flickering Blade. Charm: Scarlet Zeal, Dominant Gaze.", "Highest damage: Air Break, Flash Fire, Blade Storm, Flickering Blade. Charms: Scarlet Zeal, Dominant Gaze."],
        ["PvP: Technique sama seperti damage tertinggi. Charm: Soul Breaker, Indomitable Will.", "PvP: the same Techniques as highest damage. Charms: Soul Breaker, Indomitable Will."],
        ["Lawan tank: Air Break, Shattering Dance, Blade Storm, Flash Fire. Charm: Scarlet Zeal, Indomitable Will.", "Against tanks: Air Break, Shattering Dance, Blade Storm, Flash Fire. Charms: Scarlet Zeal, Indomitable Will."],
      ],
    }),
    b("Ravager untuk bertahan dan support", "Ravager for survival and support", "AdventRIP memakai set support ini kalau dia bukan pemain terkuat di tim. Penulis lain menolak ide support dan menyarankan Ravager tetap fokus damage.", "AdventRIP uses this support set when they are not the strongest player in the team. Another author rejects the idea and says a Ravager should stick to damage.", {
      butir: [
        ["Bertahan: Night Curse, Solaris Storm, Blade Storm, Eclipse Slash. Charm: Piercing Assault, Tactical Adaptation, Blade Siphon, dan satu slot bebas.", "Survival: Night Curse, Solaris Storm, Blade Storm, Eclipse Slash. Charms: Piercing Assault, Tactical Adaptation, Blade Siphon and one free slot."],
        ["Support: Gale Dance, Night Curse, Air Break, Glacial Song. Charm: Piercing Assault, Tactical Adaptation, Shadowstep, dan satu slot bebas.", "Support: Gale Dance, Night Curse, Air Break, Glacial Song. Charms: Piercing Assault, Tactical Adaptation, Shadowstep and one free slot."],
        ["Kalau ada Nyxarchon di tim, ganti Air Break dengan Shattering Dance, karena Nyxarchon sudah menurunkan DEF musuh.", "If the team has a Nyxarchon, replace Air Break with Shattering Dance, because Nyxarchon already lowers enemy DEF."],
      ],
    }),
    b("Marauder, tingkat 6", "Marauder, tier 6", "Hasil tes pertama satu pemain, 25 dan 27 Desember. Pusatnya Hellblood Frenzy: damage besar selama 3 giliran, setelah itu kamu menerima damage dua kali lipat. Untuk pertarungan panjang, pakai Charm lain.", "One player's first tests, 25 and 27 December. Everything turns on Hellblood Frenzy: huge damage for 3 turns, then you take double damage. For long fights use another Charm.", {
      butir: [
        ["Dungeon harian: Air Break, Shadowflash Dance, Raining Blades, Hellfire Fist. Charm: Hellblood Frenzy, Piercing Assault, Flaming Heel, Razor Momentum.", "Daily dungeon: Air Break, Shadowflash Dance, Raining Blades, Hellfire Fist. Charms: Hellblood Frenzy, Piercing Assault, Flaming Heel, Razor Momentum."],
        ["Crucible: Sinseal, Air Break, Shadowflash Dance, Hellfire Fist. Charm: Hellblood Frenzy, Scarlet Zeal, Flaming Heel, Tactical Adaptation.", "Crucible: Sinseal, Air Break, Shadowflash Dance, Hellfire Fist. Charms: Hellblood Frenzy, Scarlet Zeal, Flaming Heel, Tactical Adaptation."],
        ["Chaos Invasion: Sinseal, Raining Blades, Shadowflash Dance, Hellfire Fist. Charm: Dominant Gaze, Scarlet Zeal, Tactical Adaptation, Flaming Heel.", "Chaos Invasion: Sinseal, Raining Blades, Shadowflash Dance, Hellfire Fist. Charms: Dominant Gaze, Scarlet Zeal, Tactical Adaptation, Flaming Heel."],
        ["PvP: Technique sama seperti dungeon harian, tapi Razor Momentum diganti Scarlet Zeal.", "PvP: the daily dungeon Techniques, with Scarlet Zeal instead of Razor Momentum."],
      ],
    }),
    b("Kenapa Flaming Heel jadi bagus", "Why Flaming Heel becomes good", "Shadowflash Dance memicu Flaming Heel di tiap hit, jadi Charm yang lemah di Ravager jadi kuat di Marauder. Razor Momentum cuma menumpuk dengan serangan Physical.", "Shadowflash Dance triggers Flaming Heel on every hit, so a Charm that was weak on Ravager gets strong on Marauder. Razor Momentum only stacks with Physical hits."),
    b("Skill mana yang diberi shard dulu", "Which skills get shards first", "Dua panduan sepakat soal Air Break dan Shattering Dance untuk Ravager.", "Two guides agree on Air Break and Shattering Dance for Ravager.", {
      butir: [
        ["Setelah itu satu panduan memilih Dominant Gaze, Tempest Edge, dan Flaming Heel. Panduan lain memilih Solaris Storm, Night Curse, dan Shadowstep.", "After that one guide picks Dominant Gaze, Tempest Edge and Flaming Heel. The other picks Solaris Storm, Night Curse and Shadowstep."],
        ["Pemain gratisan cukup membawa Blade of Judgement sampai Immortal. Jangan kejar bintang 10, simpan untuk Piercing Assault dan Flickering Blade.", "Free players can stop Blade of Judgement at Immortal. Don't push it to 10 stars, save for Piercing Assault and Flickering Blade."],
      ],
    }),
    b("Blade of Judgement atau Tempest Edge", "Blade of Judgement or Tempest Edge", "Pertahankan Blade of Judgement sampai Tempest Edge punya rarity yang sama. Di Season 3 satu akun sangat kuat mengukur Tempest Edge di Immortal lebih tinggi 10-25% daripada Blade of Judgement. Untuk Season 4 pemain yang sama memperkirakan Blade of Judgement kembali jauh lebih kuat.", "Keep Blade of Judgement until Tempest Edge has the same rarity. In Season 3 one very strong account measured Tempest Edge at Immortal 10-25% above Blade of Judgement. For Season 4 the same player expects Blade of Judgement to be far stronger again."),
    b("Doom Blade atau Darkness Descends", "Doom Blade or Darkness Descends", "Doom Blade untuk pemakaian umum: kena area dan menurunkan armor. Darkness Descends dipakai kalau kamu perlu menghapus buff, misalnya buff DEF Knight yang memantulkan damage atau Formation Breaker milik Sorcerer.", "Doom Blade is the standard pick: it hits an area and shreds armor. Take Darkness Descends when you need to remove a buff, such as a Knight's reflecting DEF buff or a Sorcerer's Formation Breaker."),
    b("Aturan kecil yang sering ditanyakan", "Small rules people often ask about", "Dijawab penulis panduan Duelist di forumnya.", "Answered by Duelist guide authors in the forum.", {
      butir: [
        ["Flame Aura dari beberapa Duelist tidak menumpuk. Cuma yang levelnya tertinggi yang berlaku.", "Flame Aura from several Duelists does not stack. Only the highest level counts."],
        ["Piercing Assault menghitung jenis buff, bukan tumpukannya. Blazing Clash dihitung 1, Gale Dance 2.", "Piercing Assault counts different buffs, not stacks. Blazing Clash counts as 1, Gale Dance as 2."],
        ["Lawan Sorcerer dengan Repelling Wind, pakai Gravity Pull. Jangkauannya jauh dan tanpa cooldown.", "Against Sorcerers with Repelling Wind use Gravity Pull. It has long range and no cooldown."],
        ["Pilih Physical Mastery daripada Elemental Mastery kalau bisa, karena Air Break dan Shattering Dance bertipe Physical.", "Pick Physical Mastery over Elemental Mastery if you can, because Air Break and Shattering Dance are Physical."],
      ],
    }),
  ],
};

export const sorcerer = {
  judul: n("Build Sorcerer sampai Magister", "Sorcerer to Magister builds"),
  ket: n(
    "Dari forum build Sorcerer, infografik Yuuma, dan potongan layar pemain. Build tingkat 6 belum ada yang cukup matang untuk ditulis.",
    "From the Sorcerer build forum, Yuuma's infographics and player screenshots. No tier 6 build is mature enough to list yet.",
  ),
  baris: [
    b("Elemen yang dipakai", "Which element to play", "Kebanyakan Sorcerer memakai Wind atau Light, dan Fire untuk gerombolan di Split Mirage. Di PvP Season 3 hampir semua Magister memakai Wind.", "Most Sorcerers play Wind or Light, with Fire for the groups in Split Mirage. In Season 3 PvP almost every Magister plays Wind.", {
      butir: [
        ["Skill Water lemah untuk Sorcerer sampai tingkat 5, bahkan melawan bos api di Crucible.", "Water skills are weak for Sorcerers up to tier 5, even against the fire boss in the Crucible."],
        ["Pemain menunggu build Water di tingkat 6, tapi belum ada hasilnya.", "Players expect a Water build at tier 6, but there are no results yet."],
      ],
    }),
    b("Siapkan tiga set", "Keep three loadouts", "Satu untuk gerombolan, satu untuk bos, satu untuk PvP. Ganti skill satu per satu dan uji di Training Dummy, karena skill lama yang sudah tinggi bisa mengalahkan skill baru.", "One for groups, one for bosses and one for PvP. Swap skills one at a time and test them on the Training Dummy, because a well-raised old skill can beat a new one."),
    b("Sorcerer, tingkat 2", "Sorcerer, tier 2", "Pakai empat elemen berbeda supaya Elemental Harmony menumpuk 4 kali. Charm ini cuma bagus kalau elemennya memang empat.", "Use four different elements so that Elemental Harmony stacks 4 times. The Charm is only good with all four.", {
      butir: [
        ["Technique: Water Assault, Fireball, Wind's Delight, Light of Dawn.", "Techniques: Water Assault, Fireball, Wind's Delight, Light of Dawn."],
        ["Charm: Mana Surge dan Elemental Harmony, lalu dua Charm terkuatmu.", "Charms: Mana Surge and Elemental Harmony, then your two strongest ones."],
      ],
    }),
    b("Archmage, tingkat 3", "Archmage, tier 3", "Divine Wrath dan Radiant Sear tetap berguna beberapa season, jadi dua ini aman dinaikkan.", "Divine Wrath and Radiant Sear stay useful for several seasons, so these two are safe to raise.", {
      butir: [
        ["Bos: Water Assault, Meteoric Flames, Wind's Delight, Divine Wrath. Charm: Mana Surge, Rapid Cast, Radiant Sear, Elemental Harmony.", "Boss: Water Assault, Meteoric Flames, Wind's Delight, Divine Wrath. Charms: Mana Surge, Rapid Cast, Radiant Sear, Elemental Harmony."],
        ["Banyak musuh: Howling Hurricane menggantikan Wind's Delight, dan Aqua Vortex menggantikan Water Assault.", "Groups: Howling Hurricane replaces Wind's Delight, and Aqua Vortex replaces Water Assault."],
        ["Arena lawan kelas pedang: Meteoric Strike, Howling Hurricane, Wind's Delight, Chain Lightning. Charm: Gale Shield, Void Bubble, Rapid Cast, Radiant Sear. Fantomon Armopi.", "Arena against sword classes: Meteoric Strike, Howling Hurricane, Wind's Delight, Chain Lightning. Charms: Gale Shield, Void Bubble, Rapid Cast, Radiant Sear. Fantomon Armopi."],
      ],
      foto: [g("archmage-bos", "Set bos Archmage. Technique di kiri, Charm di kanan.", "An Archmage boss set. Techniques on the left, Charms on the right.")],
    }),
    b("Destroyer, tingkat 4", "Destroyer, tier 4", "Formation Breaker terbuka di sini dan tetap jadi inti untuk beberapa season.", "Formation Breaker opens here and stays a core skill for several seasons.", {
      butir: [
        ["Dungeon dan map: Formation Breaker, Wind Blade Spiral, Howling Hurricane, Meteoric Flames. Charm: Rapid Cast, Radiant Sear, Overload Protection, Cyclone's Lament.", "Dungeon and map: Formation Breaker, Wind Blade Spiral, Howling Hurricane, Meteoric Flames. Charms: Rapid Cast, Radiant Sear, Overload Protection, Cyclone's Lament."],
        ["Bos: Formation Breaker, Meteoric Flames, Thunder of Judgment, Divine Wrath. Charm: Rapid Cast, Radiant Sear, Mana Surge, dan satu Charm Light.", "Boss: Formation Breaker, Meteoric Flames, Thunder of Judgment, Divine Wrath. Charms: Rapid Cast, Radiant Sear, Mana Surge and one Light Charm."],
        ["PvP 1v1: Formation Breaker, Wind Blade Spiral, Wind's Delight, Howling Hurricane. Charm: Rapid Cast, Cyclone's Lament, Repelling Wind, dan satu Charm Wind yang namanya belum kami temukan. Fantomon Pandarial.", "1v1 PvP: Formation Breaker, Wind Blade Spiral, Wind's Delight, Howling Hurricane. Charms: Rapid Cast, Cyclone's Lament, Repelling Wind and one Wind Charm whose name we haven't found. Fantomon Pandarial."],
      ],
      foto: [g("destroyer", "Destroyer dan empat skill yang dikenalkan bersamanya.", "Destroyer and the four skills introduced with it.")],
    }),
    b("Magister lawan bos", "Magister against bosses", "Dari infografik Yuuma, September dan Oktober 2026.", "From Yuuma's infographic, September and October 2026.", {
      butir: susun("Formation Breaker, Light of Dawn, Thunder of Judgment, Divine Wrath", "Incarnation of Light, Mana Surge, Thunderbolt Mark, Radiant Sear", "Pandarial",
        ["Kalau memakai Nyxarchon, ganti Mana Surge dengan Rapid Cast.", "With Nyxarchon, use Rapid Cast instead of Mana Surge."],
        ["Penulis lain memakai Meteoric Flames, belakangan Wind's Delight, sebagai skill keempat.", "Another author uses Meteoric Flames, and lately Wind's Delight, as the fourth skill."]),
      foto: [g("magister-bos", "Set bos Magister dari penulis lain, dengan Pandarial.", "A Magister boss set from another author, with Pandarial.")],
    }),
    b("Magister lawan gerombolan", "Magister against groups", "Set Fire ini dipakai di map, dan satu penulis memakai susunan yang hampir sama di Gem Tower.", "This Fire set is used on the map, and one author runs nearly the same line-up in the Gem Tower.", {
      butir: susun("Fiery Star Trail, Crimson Whirl, Fireball, Meteoric Flames", "Fiery Burst, Explosive Spirit, Ember Flare, Rapid Cast", "Nyxarchon",
        ["Kalau Crit Rate sudah tinggi, ganti Explosive Spirit dengan Raging Wildfire atau Charm bertahan.", "With high Crit Rate, swap Explosive Spirit for Raging Wildfire or a defensive Charm."],
        ["Untuk Gem Tower, Formation Breaker menggantikan Fireball.", "For the Gem Tower, Formation Breaker replaces Fireball."]),
    }),
    b("Magister PvP 1v1", "Magister 1v1 PvP", "Dua gaya yang dipakai pemain: Light untuk lawan umum, Wind untuk melawan Ravager.", "Players use two styles: Light for most opponents, Wind against Ravagers.", {
      butir: [
        ["Light: Formation Breaker, Light of Dawn, Thunder of Judgment, Divine Wrath. Charm: Radiant Sear, Radiant Warp, Vital Rhythm, Repelling Wind.", "Light: Formation Breaker, Light of Dawn, Thunder of Judgment, Divine Wrath. Charms: Radiant Sear, Radiant Warp, Vital Rhythm, Repelling Wind."],
        ["Wind: Twin Gale, Wind Blade Spiral, Wind's Delight, Howling Hurricane. Charm: Radiant Warp, Cyclone's Lament, Repelling Wind, Vital Rhythm.", "Wind: Twin Gale, Wind Blade Spiral, Wind's Delight, Howling Hurricane. Charms: Radiant Warp, Cyclone's Lament, Repelling Wind, Vital Rhythm."],
        ["Pakai Formation Breaker sampai Twin Gale punya rarity yang lebih tinggi.", "Use Formation Breaker until Twin Gale has a higher rarity."],
        ["Fantomon: Pandarial dulu untuk Light, Aegiswing dulu untuk Wind.", "Fantomon: Pandarial first for Light, Aegiswing first for Wind."],
      ],
      foto: [g("magister-pvp", "Set PvP Wind dari penulis lain, dengan Formation Breaker dan Pandarial.", "Another author's Wind PvP set, with Formation Breaker and Pandarial.")],
    }),
    b("Cara kerja Formation Breaker", "How Formation Breaker works", "Menaikkan ATK semua teman dalam jarak 3 petak selama 2 giliran, dengan peluang 50% memajukan action bar mereka 20%. Cooldown-nya 2 dan bisa dipakai sejak giliran pertama.", "It raises the ATK of all allies within 3 grids for 2 turns, with a 50% chance to move them up 20% on the action bar. Its cooldown is 2 and it is ready on the first turn.", {
      butir: [
        ["Cuma Formation Breaker terbaik di tim yang berlaku. Kalau temanmu punya yang lebih tinggi, pakai skill damage lain.", "Only the best Formation Breaker in a team counts. If a teammate has a higher one, use another damage skill."],
        ["Kalau ada dua Sorcerer, biarkan yang lebih cepat yang memakainya.", "With two Sorcerers, let the faster one cast it."],
      ],
    }),
    b("Skill Voucher untuk skill apa", "Where to use Skill Vouchers", "Simpan untuk Formation Breaker. Sebelum tingkat 4 jangan dipakai, kecuali kamu belum pernah dapat Rapid Cast.", "Save them for Formation Breaker. Don't use any before tier 4, unless you never pulled Rapid Cast."),
    b("Rapid Cast dan Pandarial", "Rapid Cast and Pandarial", "Pandarial bisa menggantikan Rapid Cast, jadi satu slot Charm kosong. Kalau dipakai bersama, Divine Wrath yang cooldown-nya 2 bisa keluar di giliran 1.", "Pandarial can replace Rapid Cast, which frees a Charm slot. Used together, they let Divine Wrath, with its cooldown of 2, fire on turn 1."),
    b("Stat dan gem", "Stats and gems", "Untuk gem, urutannya serangan, crit, Speed, lalu HP. Satu susunan yang disarankan: Ruby, Obsidian, Amethyst, Citrine.", "For gems the order is attack, crit, Speed, then HP. One suggested set is Ruby, Obsidian, Amethyst and Citrine.", {
      butir: [
        ["Gear Archmage di Season 1: Attack, Crit Rate dengan Crit Damage, Elemental Mastery, lalu Elemental Affinity.", "Archmage gear in Season 1: Attack, Crit Rate with Crit Damage, Elemental Mastery, then Elemental Affinity."],
        ["Elemental Mastery melemah mulai Season 2.", "Elemental Mastery gets weaker from Season 2 on."],
      ],
    }),
    b("Chaos Tyrant: Wind atau Light", "Chaos Tyrant: Wind or Light", "Belum ada jawaban pasti. Satu pemain mencatat 67,7 miliar dengan Wind dan Decoy milik Sage tanpa buff patung atau makanan, lalu 56 miliar dengan Light yang memakai keduanya. Pemain lain justru lebih tinggi dengan Light, tergantung Speed, rarity, dan timnya.", "There is no settled answer. One player recorded 67.7 billion with Wind and a Sage's Decoy without a statue buff or food, and 56 billion with Light using both. Another scored higher with Light. It depends on Speed, rarity and the team."),
  ],
};

export const knight = {
  judul: n("Build Knight sampai Justicar", "Knight to Justicar builds"),
  ket: n(
    "Dari panduan Yuuma, Lu Cid, Pettanko, Keripo, dan pemain lain di forum resminya. Build Justicar masih tahap uji coba, 29 dan 30 Desember.",
    "From the guides by Yuuma, Lu Cid, Pettanko, Keripo and other players in the official forum. The Justicar builds are still tests from 29 and 30 December.",
  ),
  baris: [
    b("Cara kerja block", "How blocking works", "Peluang menahan serangan = Block Rate milikmu dikurangi Accuracy musuh. Serangan yang tertahan tidak bisa crit. Melawan Accuracy 70%, kamu butuh Block Rate 170% untuk pasti menahan.", "Your chance to block is your Block Rate minus the enemy's Accuracy. A blocked hit can't crit. Against 70% Accuracy you need 170% Block Rate for a sure block.", {
      butir: [
        ["Block Efficiency tidak pernah dihitung di bawah 150%, jadi Knight damage cukup menaikkan Block Rate.", "Block Efficiency never counts below 150%, so a damage Knight only needs Block Rate."],
        ["Urutan stat Knight dari satu panduan: Block Rate, Block Efficiency, Effect Hit Rate, Effect RES, Crit Rate, damage, DEF, HP.", "One guide's stat order for Knights: Block Rate, Block Efficiency, Effect Hit Rate, Effect RES, Crit Rate, damage, DEF, HP."],
      ],
    }),
    b("Skill Paladin", "Paladin skills", "Empat skill yang dikenalkan bersama Paladin di Season 1. Star Shattering Slash dan Lunarwater Threads masih dipakai di build tingkat 4 dan 5.", "The four skills introduced with Paladin in Season 1. Star Shattering Slash and Lunarwater Threads are still used in tier 4 and 5 builds.", {
      foto: [g("skill-paladin", "Holy Purification, Star Shattering Slash, Forceful Charge, dan Lunarwater Threads.", "Holy Purification, Star Shattering Slash, Forceful Charge and Lunarwater Threads.")],
    }),
    b("Guardian: tank dan support", "Guardian: tank and support", "Guardian adalah tingkat 4, di Season 2.", "Guardian is tier 4, in Season 2.", {
      butir: [
        ["Tank murni: Luminous Shield, Desperate Protection, Lunarwater Threads, Heart of Challenge. Charm: Iron Will, Holy Aegis, Iron Fortress, Oath of Vigil. Fantomon Aegiswing atau Armopi.", "Pure tank: Luminous Shield, Desperate Protection, Lunarwater Threads, Heart of Challenge. Charms: Iron Will, Holy Aegis, Iron Fortress, Oath of Vigil. Fantomon Aegiswing or Armopi."],
        ["Awal Season 2 di dungeon: Lunarwater Threads, Heart of Challenge, Star Shattering Slash, Desperate Protection. Charm: Rebound, Reflective Armor, Block Awareness, Block Mastery.", "Early Season 2 dungeons: Lunarwater Threads, Heart of Challenge, Star Shattering Slash, Desperate Protection. Charms: Rebound, Reflective Armor, Block Awareness, Block Mastery."],
        ["Support: Valor Surge, Leap Attack, Heart of Challenge, Seismic Tide. Charm: Iron Fortress, Frigid Aura, Frigid Glint, Pursuit of Victory. Fantomon Chomusuke, Nyxarchon, atau Kels.", "Support: Valor Surge, Leap Attack, Heart of Challenge, Seismic Tide. Charms: Iron Fortress, Frigid Aura, Frigid Glint, Pursuit of Victory. Fantomon Chomusuke, Nyxarchon or Kels."],
      ],
      foto: [g("guardian", "Guardian dan empat skill yang dikenalkan bersamanya.", "Guardian and the four skills introduced with it.")],
    }),
    b("Guardian: damage", "Guardian: damage", "Di bulan Juli set pertama disarankan untuk Conquest dan Chaos Invasion. Untuk Chaos Invasion dalam tim, pemain lain di bulan November menyebut set Water jauh lebih kuat. Set Water menumpuk Cold, yang menaikkan damage Water sampai 50%.", "In July the first set was suggested for Conquest and Chaos Invasion. For Chaos Invasion in a team, another player in November called the Water set far stronger. The Water set stacks Cold, which raises Water damage by up to 50%.", {
      butir: [
        ["Physical: Swirling Blade, Ricocheting Shield, Phantom Blade, Star Shattering Slash. Charm: Insightful Eye, Warrior's Essence, Defensive Assault, Pursuit of Victory.", "Physical: Swirling Blade, Ricocheting Shield, Phantom Blade, Star Shattering Slash. Charms: Insightful Eye, Warrior's Essence, Defensive Assault, Pursuit of Victory."],
        ["Water: Lunarwater Threads, Raging Maelstrom, Phantom Blade, Star Shattering Slash. Charm: Frigid Aura, Frigid Glint, Holy Aegis, Pursuit of Victory.", "Water: Lunarwater Threads, Raging Maelstrom, Phantom Blade, Star Shattering Slash. Charms: Frigid Aura, Frigid Glint, Holy Aegis, Pursuit of Victory."],
      ],
    }),
    b("Guardian: PvP dan Split Mirage", "Guardian: PvP and Split Mirage", "Di 4v4, lebih cepat dari Knight lawan sering menentukan hasilnya.", "In 4v4, being faster than the enemy Knight often decides the match.", {
      butir: [
        ["1v1: Valor Surge, Light Sword Array, Star Shattering Slash, Swirling Blade. Charm: Soul Protection, Block Awareness, Reflective Armor, lalu Block Mastery atau Rebound. Fantomon Aegiswing.", "1v1: Valor Surge, Light Sword Array, Star Shattering Slash, Swirling Blade. Charms: Soul Protection, Block Awareness, Reflective Armor, then Block Mastery or Rebound. Fantomon Aegiswing."],
        ["4v4: Valor Surge, Lunarwater Threads, Heart of Challenge, Hampering Strike. Charm: Iron Fortress, Holy Aegis, Stone Skin, Soul Protection.", "4v4: Valor Surge, Lunarwater Threads, Heart of Challenge, Hampering Strike. Charms: Iron Fortress, Holy Aegis, Stone Skin, Soul Protection."],
        ["Split Mirage dengan partner lebih kuat: Lunarwater Threads, Heart of Challenge, Desperate Protection, Valor Surge. Charm: Iron Fortress, Soul Protection, Holy Aegis, Reflective Armor.", "Split Mirage with a stronger partner: Lunarwater Threads, Heart of Challenge, Desperate Protection, Valor Surge. Charms: Iron Fortress, Soul Protection, Holy Aegis, Reflective Armor."],
      ],
    }),
    b("Templar: tank dungeon", "Templar: dungeon tank", "Tingkat 5, dari infografik Yuuma. Knight lain memakai inti Charm yang sama.", "Tier 5, from Yuuma's infographic. Another Knight uses the same core Charms.", {
      butir: susun("Valor Surge, Sanctified Soul, Lunarwater Threads, Heart of Challenge", "Iron Fortress, Holy Aegis, Oath of Vigil, Iron Will", "Aegiswing"),
      foto: [g("templar-dungeon", "Set dungeon Templar milik Knight lain, dengan Aegiswing.", "Another Knight's Templar dungeon set, with Aegiswing.")],
    }),
    b("Templar: bos dan gerombolan", "Templar: bosses and groups", "Dua set damage dari infografik yang sama, keduanya dengan Aegiswing.", "Two damage sets from the same infographic, both with Aegiswing.", {
      butir: [
        ["Crucible dan bos: Valor Surge, Iron Slashes, Swirling Blade, Star Shattering Slash. Charm: Holy Recuperation, Sacred Rhythm, Insightful Eye, Defensive Assault.", "Crucible and bosses: Valor Surge, Iron Slashes, Swirling Blade, Star Shattering Slash. Charms: Holy Recuperation, Sacred Rhythm, Insightful Eye, Defensive Assault."],
        ["Gerombolan, Water: Valor Surge, Light Sword Array, Lunarwater Threads, Raging Maelstrom. Charm: Holy Recuperation, Sacred Rhythm, Frigid Glint, Frigid Aura.", "Groups, Water: Valor Surge, Light Sword Array, Lunarwater Threads, Raging Maelstrom. Charms: Holy Recuperation, Sacred Rhythm, Frigid Glint, Frigid Aura."],
        ["Sacred Rhythm baru menambah damage mulai giliran ketigamu, jadi lemah di pertarungan pendek.", "Sacred Rhythm only adds damage from your third turn, so it is weak in short fights."],
      ],
    }),
    b("Templar: PvP", "Templar: PvP", "Taunt adalah tugas utamamu di mode tim.", "Taunting is your main job in team modes.", {
      butir: [
        ["1v1: Valor Surge, Light Sword Array, Swirling Blade, Star Shattering Slash. Charm: Holy Recuperation, Sacred Rhythm, Reflective Armor, Soul Protection.", "1v1: Valor Surge, Light Sword Array, Swirling Blade, Star Shattering Slash. Charms: Holy Recuperation, Sacred Rhythm, Reflective Armor, Soul Protection."],
        ["2v2: Last Stand, Lunarwater Threads, Dawn Burst, Heart of Challenge. Charm: Iron Will, Punishment Sigil, Oath of Vigil, Rebound.", "2v2: Last Stand, Lunarwater Threads, Dawn Burst, Heart of Challenge. Charms: Iron Will, Punishment Sigil, Oath of Vigil, Rebound."],
        ["4v4: Valor Surge, Lunarwater Threads, Heart of Challenge, Hampering Strike. Charm: Iron Fortress, Soul Protection, Holy Aegis, Block Awareness.", "4v4: Valor Surge, Lunarwater Threads, Heart of Challenge, Hampering Strike. Charms: Iron Fortress, Soul Protection, Holy Aegis, Block Awareness."],
        ["Heart of Challenge dan Hampering Strike sama-sama taunt. Knight lain menyarankan membawa keduanya cuma kalau kamu memakai Pandarial. Tanpa Pandarial, cukup Heart of Challenge.", "Heart of Challenge and Hampering Strike are both taunts. Another Knight suggests bringing both only if you use Pandarial. Without Pandarial, Heart of Challenge is enough."],
      ],
    }),
    b("Heart of Challenge atau Hampering Strike", "Heart of Challenge or Hampering Strike", "Cooldown-nya sama. Heart of Challenge bisa keluar di ronde 0, sebelum pertarungan mulai. Hampering Strike tidak bisa, tapi pukulannya lebih keras.", "They share the same cooldown. Heart of Challenge can be cast in round 0, before the fight starts. Hampering Strike can't, but it hits harder."),
    b("Holy Recuperation dan Pandarial", "Holy Recuperation with Pandarial", "Holy Recuperation baru memberi bonus damage kalau ada giliran tanpa Technique. Pandarial memotong cooldown 1, jadi giliran itu jarang datang. Pasangkan dengan Aegiswing atau Nyxarchon.", "Holy Recuperation needs a turn without a Technique to give its damage bonus. Pandarial cuts cooldowns by 1, so that turn rarely comes. Pair it with Aegiswing or Nyxarchon."),
    b("Bruiser Knight", "Bruiser Knight", "Gaya tank yang juga memukul, dari panduan Keripo. Dia menyarankannya mulai Season 2 untuk akun besar, bukan untuk pemain gratisan.", "A tank that also hits, from Keripo's guide. They suggest it from Season 2 for bigger accounts, not for free players.", {
      butir: [
        ["Mulai dari Swirling Blade dengan Defensive Assault, lalu Star Shattering Slash, Rebound, dan Valor Surge.", "Start with Swirling Blade and Defensive Assault, then Star Shattering Slash, Rebound and Valor Surge."],
        ["Di Templar tambahkan Last Stand, Sacred Shine, atau Iron Slashes, dan Charm Sacred Rhythm.", "As a Templar add Last Stand, Sacred Shine or Iron Slashes, and the Charm Sacred Rhythm."],
        ["Fantomon-nya Aegiswing, untuk Crit dan Accuracy.", "The Fantomon is Aegiswing, for Crit and Accuracy."],
      ],
    }),
    b("Memantulkan damage", "Reflecting damage", "Setelah Block Rate melewati sekitar 120%, ganti satu Charm block dengan Block Efficiency, dan ganti skill block dengan shield seperti Desperate Protection. Kamu tetap butuh taunt.", "Once your Block Rate passes about 120%, swap one block Charm for Block Efficiency and the block skill for a shield such as Desperate Protection. You still need a taunt.", {
      butir: [
        ["Sejak 20 Oktober karakter yang kena damage mematikan langsung jatuh, jadi Rebound, Reflective Armor, Light Sword Array, dan Counter Blade tidak lagi aktif di pukulan terakhir.", "Since 20 October a character that takes lethal damage falls at once, so Rebound, Reflective Armor, Light Sword Array and Counter Blade no longer trigger on the killing hit."],
        ["Soul Protection mengubah separuh HP jadi shield, jadi cocok kalau Accuracy lawan tinggi.", "Soul Protection turns half of your HP into a shield, so it suits fights against high Accuracy."],
      ],
    }),
    b("Justicar, tingkat 6", "Justicar, tier 6", "Penulisnya sendiri menyebut set ini uji coba, dan sebagian ikon belum bernama. Yang sudah jelas ini.", "The authors themselves call these sets tests, and some icons are still unnamed. This much is clear.", {
      butir: [
        ["Dungeon: Valor Surge, Heart of Challenge, skill Water baru yang menarik musuh, dan satu shield. Charm: Iron Will, Holy Aegis, Iron Fortress. Fantomon Aegiswing.", "Dungeon: Valor Surge, Heart of Challenge, the new Water pull and a shield. Charms: Iron Will, Holy Aegis, Iron Fortress. Fantomon Aegiswing."],
        ["Tournament: Lunarwater Threads, Heart of Challenge, Hampering Strike, dan skill tarik area. Charm: Iron Will, Iron Fortress, Oath of Vigil. Fantomon Pandarial.", "Tournament: Lunarwater Threads, Heart of Challenge, Hampering Strike and an area pull. Charms: Iron Will, Iron Fortress, Oath of Vigil. Fantomon Pandarial."],
        ["Ice Shackles memberi pengurangan damage yang kuat, dan berguna di map serta Bond Odyssey.", "Ice Shackles gives strong damage reduction and is useful on the map and in Bond Odyssey."],
      ],
      foto: [
        g("justicar-dungeon", "Set uji coba Justicar untuk dungeon, 29 Desember.", "A Justicar test set for dungeons, 29 December."),
        g("justicar-mirage", "Set Water Justicar untuk Split Mirage, 30 Desember. Set ini memakai Holy Recuperation dengan Pandarial, berbeda dari saran umum di halaman ini.", "A Water Justicar set for Split Mirage, 30 December. It pairs Holy Recuperation with Pandarial, unlike the general advice on this page."),
      ],
    }),
    b("Skill Voucher Justicar", "Justicar Skill Vouchers", "Belum ada pemenang yang jelas. Pilih menurut peranmu.", "There is no clear winner yet. Choose by your role.", {
      butir: [
        ["Punishment Sigil untuk tank block yang membantu tim.", "Punishment Sigil for a block tank who supports the team."],
        ["First Light kalau timmu punya banyak Sage.", "First Light if your team has many Sages."],
        ["Sacred Rhythm untuk pemakaian umum, Last Stand dan Iron Slashes untuk satu musuh.", "Sacred Rhythm as a general pick, Last Stand and Iron Slashes for a single target."],
      ],
    }),
  ],
};

export const sage = {
  judul: n("Build Sage sampai Prophet", "Sage to Prophet builds"),
  ket: n(
    "Dari forum build Russell Puff dan jawaban pemain Sage lain di Discord resminya. Build tingkat 6 belum kami temukan.",
    "From Russell Puff's build thread and answers by other Sage players on the official Discord. We haven't found any tier 6 builds.",
  ),
  baris: [
    b("Dasar Sage", "Sage basics", "Heal tumbuh dari HP maksimum, dan serangannya kebanyakan Dark. Jadi kumpulkan HP dan relic Dark, plus Effect Hit Rate supaya Erosion lebih sering kena.", "Healing grows with your maximum HP, and most attacks are Dark. So collect HP and Dark relics, plus Effect Hit Rate so Erosion lands more often."),
    b("Yang baru di Arcanist", "What Arcanist adds", "Arcanist adalah tingkat 3. Di sinilah Erosion mulai meledak besar. Sebelum itu, summon dan skill Mage sudah cukup.", "Arcanist is tier 3. This is where Erosion starts to burst hard. Until then summons and Mage skills are fine.", {
      butir: [
        ["Belum dapat Shadow Impact setelah naik kelas? Tidak masalah, kelas berikutnya memicu Erosion lebih baik.", "No Shadow Impact after the promotion? That's fine, the next class bursts Erosion better."],
        ["Peti skill tingkat 3 menurut satu panduan: Linked Misfortune dulu, lalu Shadow Vengeance, Frenzy Totem, dan Shadow of Termination.", "Tier 3 skill chests according to one guide: Linked Misfortune first, then Shadow Vengeance, Frenzy Totem and Shadow of Termination."],
      ],
      foto: [g("skill-arcanist", "Skill resmi Arcanist: Shadow of Termination, Frenzy Totem, Mana Blast, dan Abyssal Hand.", "Official Arcanist skills: Shadow of Termination, Frenzy Totem, Mana Blast and Abyssal Hand.")],
    }),
    b("Gear untuk healer", "Gear for healers", "Affix yang paling dicari DMG RES dengan Healing Boost di tiap potong.", "The most wanted affix is DMG RES with Healing Boost on every piece.", {
      butir: [
        ["Setelah itu HP, Healing Boost, Speed, lalu stat bertahan.", "After that HP, Healing Boost, Speed, then defensive stats."],
        ["Healer yang juga menahan serangan menambah Block Rate dan Crit RES.", "A healer who also blocks adds Block Rate and Crit RES."],
      ],
    }),
    b("Stat Dominator dan Prophet", "Stats for Dominator and Prophet", "Dominator di Season 2 butuh Effect Hit Rate untuk Erosion. Prophet di Season 3 lebih butuh Crit Rate dan Crit Damage.", "Dominator in Season 2 needs Effect Hit Rate for Erosion. Prophet in Season 3 gets more from Crit Rate and Crit Damage."),
    b("Dominator support di Crucible", "Dominator support in the Crucible", "Chomusuke dipilih karena menurunkan DEF bos 15%. Tanpa dia, pakai Pandarial atau Sylvaerie.", "Chomusuke is picked because it lowers the boss's DEF by 15%. Without it use Pandarial or Sylvaerie.", {
      butir: susun("Water Assault, Decoy Clone, Abyssal Hand, Frenzy Totem", "Mantra of Blessings, Falling Dark Star, Insight, Soul Impact", "Chomusuke"),
      foto: [g("dominator", "Dominator dan empat skill yang dikenalkan bersamanya.", "Dominator and the four skills introduced with it.")],
    }),
    b("Prophet: debuff, bukan Erosion", "Prophet: debuffs, not Erosion", "Peluang dasarnya lebih tinggi dan tumpukan yang dibutuhkan lebih sedikit. Soul Reap menggantikan Shadow of Termination sebagai pukulan besar, tanpa persiapan.", "Base chances are higher and you need fewer stacks. Soul Reap replaces Shadow of Termination as the big hit, with no setup."),
    b("Prophet healer di Abyss", "Prophet healer in Abyss", "Untuk dungeon Abyss Season 3. Pemain lain juga memakai skill heal Divine di Purgatory.", "For the Season 3 Abyss dungeon. Another player also heals Purgatory with Divine healing skills.", {
      butir: [
        ["Tiga skill heal dan Void Blessing, dengan dua Charm heal.", "Three healing skills and Void Blessing, with two healing Charms."],
        ["Tambahkan efek overheal dan resurrection.", "Add overheal and resurrection effects."],
        ["Fantomon Prismora atau Aegiswing.", "Fantomon Prismora or Aegiswing."],
      ],
    }),
    b("Prophet di Arena", "Prophet in the Arena", "Heal jauh lebih lemah di PvP, jadi kebanyakan Sage mencampur utility, sedikit heal, dan damage.", "Healing is much weaker in PvP, so most Sages mix utility, a little healing and damage.", {
      butir: [
        ["Tiga skill damage tetap, skill keempat berganti: summon damage lawan Duelist dan tank, Frenzy Totem lawan Sorcerer.", "Three damage skills stay and the fourth changes: a damage summon against Duelists and tanks, Frenzy Totem against Sorcerers."],
        ["Shadow Vengeance dipasangkan dengan Soul Pact Resonance.", "Pair Shadow Vengeance with Soul Pact Resonance."],
      ],
    }),
    b("Summon: Waterling dan Rock Rex", "Summons: Waterling and Rock Rex", "Waterling menyembuhkan dari HP yang dia warisi darimu dan ikut memakai Healing Boost, tapi bukan efek Charm. Dia kuat selama hidup, tapi cepat mati di map bos.", "Waterling heals from the HP it inherits from you and uses your Healing Boost, but not your Charm effects. It is strong while it lives and dies fast on boss maps.", {
      butir: [
        ["Rock Rex biasanya cuma tembok untuk satu ronde. Di Split Mirage dia kuat, karena bisa dipanggil lagi di tiap gelombang.", "Rock Rex is usually only a wall for one round. In Split Mirage it is strong, because you can summon it again every wave."],
        ["Untuk Soul Pact Resonance pakai Waterling atau Frenzy Totem, karena keduanya bertahan di lapangan.", "For Soul Pact Resonance use Waterling or Frenzy Totem, because both stay on the field."],
      ],
    }),
    b("Skill Voucher Sage", "Sage Skill Vouchers", "Soul Pact Resonance dulu, lalu Shadowy Current. Mantra of Blessings cuma untuk support murni.", "Soul Pact Resonance first, then Shadowy Current. Mantra of Blessings is only for a pure supporter."),
    b("Fantomon untuk Sage", "Fantomon for Sages", "Nyxarchon untuk pertarungan pendek, karena burst-nya besar. Pandarial untuk gelombang panjang: skill keluar satu ronde lebih cepat, dan bentuk dewasanya ikut menahan dan menyembuhkan.", "Nyxarchon for short fights, because of its burst. Pandarial for long waves: your skills come one round earlier, and its adult form also tanks and heals."),
    b("Peranmu di Split Mirage", "Your role in Split Mirage", "Sesuaikan dengan kekuatan partner.", "Match it to your partner's strength.", {
      butir: [
        ["Partner lebih lemah atau setara: damage penuh.", "Partner weaker or equal: full damage."],
        ["Kamu sedikit lebih lemah: campuran, dengan satu skill heal.", "You are slightly weaker: a hybrid with one heal."],
        ["Partner jauh lebih kuat: support murni.", "Partner much stronger: pure support."],
      ],
    }),
    b("Sage support lawan Chaos Tyrant", "Sage support against Chaos Tyrant", "Frenzy Totem, lingkaran api, Shadow of Termination, dan Decoy Clone. Pakai poin gerak supaya clone tetap di dekat bos.", "Frenzy Totem, the fire ring, Shadow of Termination and Decoy Clone. Use your movement points to keep the clone near the boss."),
    b("Perubahan resmi 20 Oktober", "Official changes on 20 October", "Potion dari Rejuvenating Elixir berhenti menyembuhkan kalau Sage-nya kalah. Erosion tetap memberi damage walau pemakainya sudah keluar dari pertarungan.", "The potion from Rejuvenating Elixir stops healing once the Sage is defeated. Erosion keeps dealing damage after its caster has left the battlefield."),
  ],
};
