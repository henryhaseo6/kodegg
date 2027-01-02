// Build Bard untuk halaman panduan Grimwilds. Bahan: utas #builds Bard milik ire7687 (16 sampai 26 Desember 2026, posting terakhir diubah 23 Desember), tooltip di screenshot pemain, dan catatan update resmi.
import { g, t } from "./grimwilds-gambar.mjs";

export const bard = {
  judul: t("Build Bard", "Bard build"),
  ket: t(
    "Class support yang masuk 16 Desember: kamu menguatkan teman, melemahkan musuh, dan hampir tidak menyerang sendiri. Dasarnya panduan ire7687, dilengkapi dengan jawaban di utasnya sampai 27 Desember dan teks tooltip dari dalam game.",
    "The support class added on 16 December: you strengthen allies, weaken enemies and hardly attack yourself. Based on ire7687's guide, completed with answers from its thread until 27 December and with in-game tooltip text.",
  ),
  baris: [
    {
      nama: t("Cara kerjanya", "How it works"),
      id: "Kamu memainkan tiga alat musik dalam urutan tetap: Lute, Drum, Flute, lalu kembali ke Lute. Yang perlu diingat sejak awal:",
      en: "You play three instruments in a fixed order: Lute, Drum, Flute, then back to the Lute. What to remember from the start:",
      butir: {
        id: [
          "Lute menambah damage teman, Drum melindungi mereka, Flute membuat musuh lebih rapuh.",
          "Setiap alat punya tiga skill sendiri. Panduan ini menyebutnya lagu.",
          "Kamu paling lama 3 turn di satu alat, lalu otomatis pindah ke alat berikutnya.",
          "Setiap lagu memakai mana dan 1 Note. Memainkan lagu juga mengisi ult-mu, Harmonic Convergence.",
          "Hasilnya tergantung teman. Beri tahu mereka lagu apa yang sedang aktif, supaya pukulan besarnya keluar di waktu yang tepat.",
        ],
        en: [
          "The Lute raises your allies' damage, the Drum protects them, the Flute makes enemies easier to hurt.",
          "Each instrument has three skills of its own. This guide calls them songs.",
          "You stay on one instrument for 3 turns at most, then move to the next one automatically.",
          "Every song costs mana and 1 Note. Playing songs also charges your ult, Harmonic Convergence.",
          "The result depends on your teammates. Tell them which song is active, so their big hit comes at the right time.",
        ],
      },
    },
    {
      nama: t("Skill di tiap alat musik", "The skills on each instrument"),
      id: "Angka di belakang nama adalah biaya mana dari layar class, 17 Desember. Tiga skill selalu ada di alat mana pun: Strum (gratis, serangan dasar), Interlude (10, pindah alat), dan Harmonic Convergence (gratis, ult).",
      en: "The number after each name is the mana cost from the class screen, 17 December. Three skills are there on every instrument: Strum (free, basic attack), Interlude (10, changes instrument) and Harmonic Convergence (free, the ult).",
      butir: {
        id: [
          "Lute: Echoing Chord (10) mengulang pukulan teman, Rising Anthem (15) menambah damage teman, Crescendo (20) adalah serangan.",
          "Drum: Protective Echo (10) memberi ward, yaitu perisai yang menahan damage. Iron Sonata (15) memberi damage resist, dan Purifying Melody (20) membersihkan efek buruk.",
          "Flute: Echoing Affliction (10) melipatgandakan efek buruk di musuh, Fracturing Chorus (15) menyiapkan satu pukulan keras, Dissonant Rupture (20) adalah serangan.",
          "Titik merah muda di atas ikon menunjukkan alatnya: titik pertama Lute, kedua Drum, ketiga Flute.",
        ],
        en: [
          "Lute: Echoing Chord (10) repeats an ally's hit, Rising Anthem (15) raises an ally's damage, Crescendo (20) is an attack.",
          "Drum: Protective Echo (10) gives a ward, a shield that holds damage. Iron Sonata (15) gives damage resist, and Purifying Melody (20) removes harmful effects.",
          "Flute: Echoing Affliction (10) multiplies a harmful effect on an enemy, Fracturing Chorus (15) sets up one hard hit, Dissonant Rupture (20) is an attack.",
          "The pink dot above an icon shows its instrument: first dot Lute, second Drum, third Flute.",
        ],
      },
      foto: [
        g("bard-skills-lute", "Skill di Lute", "The skills on the Lute", true),
        g("bard-skills-drum", "Skill di Drum", "The skills on the Drum", true),
        g("bard-skills-flute", "Skill di Flute", "The skills on the Flute", true),
      ],
    },
    {
      nama: t("Notes, tenaga kedua selain mana", "Notes, your second resource"),
      id: "Notes membatasi berapa lagu yang bisa kamu mainkan sebelum kembali ke Lute.",
      en: "Notes limit how many songs you can play before you are back on the Lute.",
      butir: {
        id: [
          "Kamu membawa 5 Note. Setiap lagu memakai 1.",
          "Pindah ke alat berikutnya atas pilihan sendiri mengembalikan 1 Note. Kembali ke Lute mengisi semuanya.",
          "Kalau Note habis, lagu-lagumu terkunci sampai kamu tiba di Lute lagi. Strum, Interlude, dan ult tetap bisa dipakai.",
          "Contoh hitungan: 2 lagu di Lute, pindah sendiri (dapat 1), 3 lagu di Drum, lalu 1 di Flute. Itu 6 lagu, pas dengan 5 Note ditambah 1.",
          "Ult juga mengisi ulang Notes, kata ire7687. Jadi sesudah ult kamu bisa bermain lebih lama lagi.",
        ],
        en: [
          "You carry 5 Notes. Every song uses 1.",
          "Moving to the next instrument by choice gives 1 Note back. Coming round to the Lute refills them all.",
          "With no Notes left, your songs are locked until you reach the Lute again. Strum, Interlude and the ult still work.",
          "An example: 2 songs on the Lute, move on by choice (get 1), 3 songs on the Drum, then 1 on the Flute. That is 6 songs, exactly 5 Notes plus 1.",
          "The ult refills your Notes too, says ire7687, so after it you can keep playing for longer.",
        ],
      },
    },
    {
      nama: t("Perform, Transition, dan Interlude", "Perform, Transition and Interlude"),
      id: "Setiap kali memainkan lagu, kamu memilih mau tetap di alat itu atau pindah.",
      en: "Each time you play a song, you choose whether to stay on that instrument or move on.",
      butir: {
        id: [
          "Perform: mainkan lagu dan tetap di alat yang sama.",
          "Transition: mainkan lagu, lalu pindah ke alat berikutnya di akhir turn. Ini cara pindah yang paling hemat, karena turn-mu tetap terpakai untuk sebuah lagu.",
          "Interlude (10 mana): langsung pindah tanpa memainkan lagu. Berguna untuk melewati Flute dan kembali ke Lute.",
          "Kombinasi dari seorang pemain: kehabisan Note di Drum dan terlempar ke Flute? Pakai Interlude ke Lute, lalu satu lagu Lute dengan Transition. Dalam satu turn kamu sudah menuju Drum lagi.",
        ],
        en: [
          "Perform: play the song and stay on the same instrument.",
          "Transition: play the song, then move to the next instrument at the end of the turn. This is the cheapest way to move, because your turn still produces a song.",
          "Interlude (10 mana): move at once without playing a song. Useful to skip the Flute and return to the Lute.",
          "A combination from one player: out of Notes on the Drum and pushed to the Flute? Use Interlude to the Lute, then one Lute song with Transition. Within one turn you are on your way back to the Drum.",
        ],
      },
    },
    {
      nama: t("Mengisi ult", "Charging your ult"),
      id: "Harmonic Convergence butuh 8 Resonance, yang terkumpul dari memainkan lagu. Selama aktif kamu bisa memainkan lagu dari ketiga alat, dan kata ire7687 buff-mu jauh lebih kuat.",
      en: "Harmonic Convergence needs 8 Resonance, which you build by playing songs. While it is active you can play songs from all three instruments, and ire7687 says your buffs do far more.",
      butir: {
        id: [
          "Lagu pertama di tiap alat memberi Resonance lebih banyak. Lagu berikutnya di alat yang sama memberi 1.",
          "Hitungan ire7687: 2 dari Lute, 4 dari Drum, 2 dari Flute. Jadi satu putaran penuh cukup untuk satu ult.",
          "Legendary Magnum Opus menurunkan kebutuhannya jadi 6.",
          "Ada relic yang membawa sisa stack ke pertarungan berikutnya. Dengan itu, ult tercepatnya keluar di turn 2.",
          "Pakai ult begitu siap. Paling bagus sesudah 2 lagu Drum, karena Notes terisi lagi dan kamu bisa lanjut di Drum.",
        ],
        en: [
          "The first song on each instrument gives more Resonance. Later songs on the same instrument give 1.",
          "ire7687's count: 2 from the Lute, 4 from the Drum, 2 from the Flute. One full round is therefore enough for one ult.",
          "The Magnum Opus Legendary lowers the cost to 6.",
          "One relic carries leftover stacks into the next fight. With it, the author's fastest ult came on turn 2.",
          "Use the ult as soon as it is ready. It is best after 2 Drum songs, because your Notes refill and you can carry on with the Drum.",
        ],
      },
    },
    {
      nama: t("Siapa diberi apa", "Who gets what"),
      id: "Pilih lagu berdasarkan siapa yang butuh:",
      en: "Choose songs by who needs them:",
      butir: {
        id: [
          "Echoing Chord: penyerang dengan pukulan terbesar. Serangan berikutnya terulang sebesar 12% + 0,4% per Int, jadi 20% di 20 Int. Hilang sesudah satu serangan, atau sesudah 3 turn kalau tidak dipakai.",
          "Rising Anthem: penyerang yang akan mengeluarkan skill besar. Dia membangunnya sampai 4 stack, lalu memukul di puncaknya.",
          "Iron Sonata: tank. Di satu screenshot 21 Desember, lagu ini memberi seorang Paladin 38,7% damage resist.",
          "Protective Echo: teman yang sedang diincar. Lagu ini menyerap sebagian damage yang masuk, sekitar 70% di contoh ire7687. Efeknya cuma 1 turn: kalau tidak ada musuh yang bertindak sebelum giliran temanmu, lagunya hilang percuma, kata seorang pemain. Ras Runemend menambah 1 turn.",
          "Fracturing Chorus: target utama musuh. Sesudah 3 pukulan, pukulan berikutnya 50% lebih keras.",
          "Echoing Affliction: musuh yang akan diberi racun, Bleed, atau efek sejenis. Dalam 3 turn, efek buruk berikutnya masuk 3 kali.",
        ],
        en: [
          "Echoing Chord: the attacker with the biggest hit. Their next attack repeats for 12% + 0.4% per Int, so 20% at 20 Int. It is gone after one attack, or after 3 turns if unused.",
          "Rising Anthem: an attacker about to use a big skill. They build it up to 4 stacks, then strike at the peak.",
          "Iron Sonata: the tank. In one screenshot from 21 December it gave a Paladin 38.7% damage resist.",
          "Protective Echo: whoever is being targeted. It absorbs part of the incoming damage, about 70% in ire7687's example. It only lasts 1 turn: if no enemy acts before that ally's turn, the song is wasted, one player says. The Runemend race adds 1 turn.",
          "Fracturing Chorus: the main enemy target. After 3 hits, the next hit is 50% harder.",
          "Echoing Affliction: an enemy about to receive poison, Bleed or a similar effect. Within 3 turns, the next harmful effect lands 3 times.",
        ],
      },
      foto: [
        g("bard-echoing-chord", "Tooltip Echoing Chord", "Echoing Chord tooltip"),
        g("bard-echoing-affliction", "Tooltip Echoing Affliction dari 16 Desember. Sejak 21 Desember lagu ini bisa mengenai beberapa musuh", "Echoing Affliction tooltip from 16 December. Since 21 December it can hit several enemies"),
      ],
    },
    {
      nama: t("Siklus standar", "The standard cycle"),
      id: "Ini urutan ire7687 di luar ult, satu lagu per turn. Mulai dari sini kalau kamu baru pertama memakai Bard.",
      en: "This is ire7687's order outside the ult, one song per turn. Start with it if you have never played a Bard.",
      langkah: {
        id: [
          "Lute: Echoing Chord ke penyerang utama, dengan Perform.",
          "Lute: Echoing Chord ke penyerang kedua, dengan Transition. Kalau cuma ada satu penyerang, pakai Transition sejak langkah pertama.",
          "Drum: Iron Sonata ke tank.",
          "Drum: Protective Echo ke tank.",
          "Drum: Protective Echo dengan Transition ke teman yang belum punya perlindungan.",
          "Flute: Fracturing Chorus dengan Transition ke musuh utama. Kamu kembali ke Lute dan Notes terisi.",
          "Ulangi, dan sisipkan ult begitu siap.",
        ],
        en: [
          "Lute: Echoing Chord on the main attacker, with Perform.",
          "Lute: Echoing Chord on the second attacker, with Transition. With only one attacker, use Transition in the first step already.",
          "Drum: Iron Sonata on the tank.",
          "Drum: Protective Echo on the tank.",
          "Drum: Protective Echo with Transition on an ally who has no protection yet.",
          "Flute: Fracturing Chorus with Transition on the main enemy. You return to the Lute and your Notes refill.",
          "Repeat, and slip in the ult as soon as it is ready.",
        ],
      },
    },
    {
      nama: t("Kapan mengubah siklusnya", "When to change the cycle"),
      id: "Siklus itu titik awal. ire7687 sendiri menulis bahwa tidak ada urutan pasti.",
      en: "The cycle is a starting point. ire7687 writes that there is no fixed order.",
      butir: {
        id: [
          "Boss bersiap memukul keras: dahulukan Protective Echo, kalau bisa ke semua orang.",
          "Seorang teman terus diincar: arahkan semua lagu Drum ke dia.",
          "Banyak efek buruk di tim: dengan node yang cocok, Purifying Melody melepas 2 efek buruk dari tiap teman dan memindahkannya ke musuh acak.",
          "Pembagian waktunya: Drum adalah tempat utamamu, tiga turn penuh. Lute satu atau dua turn, Flute satu lagu saja.",
          "Ada Rogue atau Devourer: pakai Echoing Affliction tepat sebelum mereka menempelkan efek buruknya.",
          "Turn pertama dengan Encore, boon yang menggratiskan skill pertama: langsung Rising Anthem atau Iron Sonata ke seluruh tim.",
          "Sejak lagu bisa mengenai beberapa teman, tinggal lebih lama di Lute untuk Rising Anthem juga masuk akal.",
        ],
        en: [
          "A boss is winding up a big hit: play Protective Echo first, on everyone if you can.",
          "One ally keeps getting targeted: put all your Drum songs on them.",
          "Lots of harmful effects on the team: with its skill tree node, Purifying Melody takes 2 of them off each ally and puts them on a random enemy.",
          "How to split your time: the Drum is your main place, for all three turns. One or two turns on the Lute, a single song on the Flute.",
          "A Rogue or Devourer in the party: play Echoing Affliction right before they apply their harmful effect.",
          "First turn with Encore, the boon that makes your first skill free: open with Rising Anthem or Iron Sonata on the whole team.",
          "Since songs can reach several allies, staying longer on the Lute for Rising Anthem makes sense too.",
        ],
      },
    },
    {
      nama: t("Urutan selama ult", "Songs during your ult"),
      id: "Selama Harmonic Convergence, ire7687 memainkan lagu dari ketiga alat berurutan. Urutannya ada dua. Untuk bertahan: Echoing Chord dan Rising Anthem ke penyerang, lalu Iron Sonata dan Protective Echo ke semua teman. Untuk damage:",
      en: "During Harmonic Convergence, ire7687 plays songs from all three instruments in a row. There are two orders. To survive: Echoing Chord and Rising Anthem on an attacker, then Iron Sonata and Protective Echo on everyone. For damage:",
      langkah: {
        id: [
          "Protective Echo ke semua teman.",
          "Iron Sonata ke semua teman, atau cuma ke tank kalau mana-mu pas-pasan.",
          "Rising Anthem ke semua penyerang.",
          "Fracturing Chorus ke musuh utama.",
        ],
        en: [
          "Protective Echo on every ally.",
          "Iron Sonata on every ally, or only on the tanks if mana is tight.",
          "Rising Anthem on every attacker.",
          "Fracturing Chorus on the main enemy.",
        ],
      },
    },
    {
      nama: t("Kombo besar bersama tim", "The big team combo"),
      id: "Butuh voice atau chat yang lancar, jadi paling mudah berdua. Tujuannya satu pukulan raksasa: menurut ire7687, pukulan Berserker sebesar 8.000 bisa naik sekitar 220%.",
      en: "It needs voice or good chat, so it is easiest as a duo. The goal is one giant hit: by ire7687's estimate, an 8,000 damage Berserker hit can rise by about 220%.",
      langkah: {
        id: [
          "Pakai ult.",
          "Di turn ketiga ult, beri Rising Anthem ke penyerang terkuat.",
          "Turn berikutnya, pasang Fracturing Chorus di boss.",
          "Penyerang itu membangun Rising Anthem sampai 4 stack. Tim memukul boss sampai Chorus 3/3, lalu berhenti.",
          "Penyerang mengeluarkan skill terbesarnya. Untuk Paladin yang membangun damage, itu Final Judgement.",
        ],
        en: [
          "Use your ult.",
          "On the third turn of the ult, give Rising Anthem to your strongest attacker.",
          "On the turn after that, put Fracturing Chorus on the boss.",
          "The attacker builds Rising Anthem to 4 stacks. The team hits the boss until Chorus shows 3/3, then stops.",
          "The attacker lands their biggest skill. For a damage Paladin that is Final Judgement.",
        ],
      },
    },
    {
      nama: t("Memilih beberapa teman sekaligus", "Targeting several allies at once"),
      id: "Sejak 21 Desember sebagian besar lagu bisa mengenai beberapa target, dan biaya mana dihitung per target. Banyak yang bingung dengan tombolnya:",
      en: "Since 21 December most songs can hit several targets, and the mana cost counts per target. The controls confuse many players:",
      langkah: {
        id: [
          "Pilih lagunya.",
          "Klik bar HP teman satu per satu, bukan karakternya. Untuk musuh, pakai bar mereka di atas bar skill-mu.",
          "Klik dua kali bar terakhir untuk menjalankan lagunya.",
        ],
        en: [
          "Pick the song.",
          "Click your allies' health bars one by one, not their characters. For enemies, use their bars above your skill bar.",
          "Double-click the last bar to play the song.",
        ],
      },
      butir: {
        id: [
          "Mana-mu harus cukup untuk semua target. Kalau kurang, bar berikutnya tidak bisa diklik.",
          "Pada 1 Januari beberapa pemain melaporkan cara ini tidak selalu jalan. Seorang penulis build bilang cuma Echoing Affliction yang pasti berhasil, dan mendengar bahwa mercenary dan summon tidak bisa dipilih. Dua pemain lain memakai cara ini: klik lagunya, klik bar HP teman, lalu klik lagunya sekali lagi. Salah satunya bilang semua lagu jalan.",
        ],
        en: [
          "You need enough mana for every target. If you are short, you can't click the next bar.",
          "On 1 January some players reported that this doesn't always work. One build's author says only Echoing Affliction works reliably, and has heard that mercenaries and summons can't be picked. Two other players do it this way: click the song, click the health bars, then click the song again. One of them says every song worked.",
        ],
      },
    },
    {
      nama: t("Stat", "Stats"),
      id: "Con dan Int seimbang, 1:1. Kamu dapat 3 poin per level, jadi bergantian 2:1 dan 1:2.",
      en: "Con and Int evenly, 1:1. You get 3 points per level, so alternate 2:1 and 1:2.",
      butir: {
        id: [
          "Kejar 20 Int lebih dulu. Ward dan buff-mu baru mencapai angka yang tertulis di 20 Int, dan lebih lemah di bawahnya. Ini salah satu sebab Bard terasa lemah di awal.",
          "Sesudah sekitar 20 Con, ire7687 membolehkan sisanya ke Int, asal accessory-mu memberi HP yang cukup.",
          "Pilihan lain: 1 Con untuk setiap 2 Int. Buff lebih kuat, tapi kamu lebih mudah jatuh. Ini soal selera.",
        ],
        en: [
          "Reach 20 Int first. Your wards and buffs only hit their listed strength at 20 Int and are weaker below it. This is one reason the Bard feels weak early.",
          "After about 20 Con, ire7687 is fine with putting the rest into Int, as long as your accessories give enough health.",
          "Another option: 1 Con for every 2 Int. Stronger buffs, but you go down more easily. It is a matter of taste.",
        ],
      },
    },
    {
      nama: t("Ras", "Race"),
      id: "Runemend paling cocok, lalu Kitsune atau Cerythian.",
      en: "Runemend fits best, then Kitsune or Cerythian.",
      butir: {
        id: [
          "Runemend: setiap buff yang kamu beri 10% lebih kuat dan bertahan 1 turn lebih lama.",
          "Runemend juga menyalakan satu dari 3 runestone setiap kali musuh memukulmu atau temanmu. Begitu semuanya menyala, seluruh tim sembuh 3% max HP dan kehilangan satu efek buruk.",
          "Kitsune mengurangi damage dan kadang menyembuhkan, tapi penyembuhannya memakan satu turn. Itu merepotkan untuk Bard.",
          "Cerythian membuatmu lebih tahan. Seorang pemain merasa ras ini lebih cocok untuk Bard daripada Runemend.",
        ],
        en: [
          "Runemend: every buff you give is 10% stronger and lasts 1 turn longer.",
          "Runemend also lights one of 3 runestones each time an enemy hits you or an ally. Once all are lit, the whole team heals 3% of max health and loses one harmful effect.",
          "Kitsune reduces damage and sometimes heals, but its heal takes a turn. That is awkward on a Bard.",
          "Cerythian makes you tougher. One player finds it better for the Bard than Runemend.",
        ],
      },
      foto: [g("bard-runemend", "Runemend, varian Runeborn. Tooltip dari 26 Desember", "Runemend, a Runeborn variant. Tooltip from 26 December")],
    },
    {
      nama: t("Urutan skill tree", "Skill tree order"),
      id: "Nomor di gambar pertama ditulis ire7687. Dahulukan node besar yang memperkuat lagu. Node pembersih di ujung cabang bisa menunggu sampai poinmu berlebih.",
      en: "The numbers in the first picture are ire7687's. Take the big nodes that strengthen your songs first. The cleansing nodes at the ends of the branches can wait until you have points to spare.",
      langkah: {
        id: [
          "Cabang Anthem sampai Long Echo: Echoing Chord mengulang 30%, bukan 20%.",
          "Cabang War Drum: Answering Beat dan Battle Rhythm.",
          "Dua node besar di Drumhead.",
          "Node besar pertama di Lullaby.",
          "Dua node besar di Warm Strings.",
          "Ujung cabang Anthem.",
          "Rising Chorus di cabang Discord: pukulan sesudah Fracturing Chorus 65% lebih keras, bukan 50%.",
          "Keystone Fortissimo.",
          "Sisanya: node kedua Lullaby, ujung Drumhead, lalu Turned Note di War Drum.",
        ],
        en: [
          "The Anthem branch up to Long Echo: Echoing Chord repeats 30% instead of 20%.",
          "The War Drum branch: Answering Beat and Battle Rhythm.",
          "The two big nodes on Drumhead.",
          "The first big node on Lullaby.",
          "The two big nodes on Warm Strings.",
          "The end of the Anthem branch.",
          "Rising Chorus on the Discord branch: the hit after Fracturing Chorus is 65% harder instead of 50%.",
          "The Fortissimo keystone.",
          "The rest: the second Lullaby node, the end of Drumhead, then Turned Note on War Drum.",
        ],
      },
      foto: [
        g("bard-tree-order", "Urutan bernomor dari ire7687. Cincin luar menunjukkan oath yang diambil", "ire7687's numbered order. The outer ring shows the oaths taken", true),
        g("bard-first-nodes", "Empat node pertama yang disarankan: Battle Rhythm, Long Echo, satu di Drumhead, satu di Warm Strings", "The four nodes to get first: Battle Rhythm, Long Echo, one on Drumhead, one on Warm Strings", true),
        g("bard-long-echo", "Node Long Echo di skill tree", "The Long Echo node in the skill tree"),
      ],
    },
    {
      nama: t("Build support penuh, 1 Januari", "Full support build, 1 January"),
      id: "Build ini dibagikan foxykid215 sesudah New Beginnings. Katanya 90% support, jadi tidak cocok untuk solo.",
      en: "foxykid215 shared this build after New Beginnings. The author calls it 90% support, so it is not for solo play.",
      langkah: {
        id: ["Long Echo.", "Hardened Beat.", "Rallying Anthem, bersama Warm Chord.", "Standing Ovation dan Shared Breath.", "Sesudah itu, node mana pun yang kamu suka."],
        en: ["Long Echo.", "Hardened Beat.", "Rallying Anthem, together with Warm Chord.", "Standing Ovation and Shared Breath.", "After that, any node you like."],
      },
      butir: {
        id: [
          "Stat: sekitar 2:1 Int dan Con.",
          "Boon: Ostinato (Rare), lalu Chorus Line dan Sustain Pedal (Legendary). Untuk Common, ambil HP, dodge, atau block.",
          "Ras: penulisnya memakai Wyrmkin varian Jadescale. Menurutnya Kitsune, Dustwing, Runemend, dan Cerythian juga cocok.",
          "Buka dengan Echoing Chord. Kalau temanmu masih bersiap, lanjut ke Strum, Focus, atau skill ras untuk menghemat mana.",
          "Rising Anthem dipakai sesudah temanmu selesai bersiap, karena buff-nya dihitung per turn.",
        ],
        en: [
          "Stats: about 2:1 Int and Con.",
          "Boons: Ostinato (Rare), then Chorus Line and Sustain Pedal (Legendary). For Commons, take health, dodge or block.",
          "Race: the author runs a Wyrmkin with the Jadescale variant, and says Kitsune, Dustwing, Runemend and Cerythian fit as well.",
          "Open with Echoing Chord. If your allies are still setting up, go on with Strum, Focus or your race move to save mana.",
          "Use Rising Anthem after your allies have finished setting up, because its buff is counted in turns.",
        ],
      },
      foto: [g("bard-tree-support", "Skill tree support penuh dari foxykid215, dengan 9 oath terisi", "foxykid215's full support skill tree, with all 9 oaths sworn", true)],
    },
    {
      nama: t("Dua keystone", "The two keystones"),
      id: "Bard boleh mengambil keduanya. Pohon ire7687 baru memakai Fortissimo.",
      en: "A Bard can take both. ire7687's tree only uses Fortissimo so far.",
      butir: {
        id: [
          "Fortissimo: buff dan debuff dari skill-mu 10% lebih kuat, tapi bertahan 1 turn lebih singkat. Terbuka sesudah 15 poin di sisi Fanfare.",
          "Sanctuary: setiap lagu juga memberi ward 3% max HP ke teman dengan HP paling sedikit, tapi lagu-lagumu memakai 5 mana lebih banyak.",
          "Seorang pemain menganggap Fortissimo buruk karena buff-nya cepat habis. ire7687 tetap memakainya: Oath of the Fanfare dan Runemend masing-masing mengembalikan 1 turn, dan kebanyakan lagu habis karena dipakai memukul.",
        ],
        en: [
          "Fortissimo: your abilities' buffs and debuffs are 10% stronger but last 1 turn less. It opens after 15 points on the Fanfare side.",
          "Sanctuary: every song also wards the ally lowest on health for 3% of their max health, but your songs cost 5 more mana.",
          "One player calls Fortissimo bad because the buffs run out quickly. ire7687 still takes it: the Oath of the Fanfare and Runemend each give 1 turn back, and most songs are used up by a hit anyway.",
        ],
      },
      foto: [
        g("bard-fortissimo", "Tooltip Fortissimo", "Fortissimo tooltip"),
        g("bard-sanctuary", "Tooltip Sanctuary", "Sanctuary tooltip"),
      ],
    },
    {
      nama: t("Oath dari Dread Seal", "Dread Seal Oaths"),
      id: "Dread Seal pecah saat kamu menamatkan run di Dread tertentu, dan tiap segel membuka satu oath. Oath harus diambil berurutan. Ini pilihan ire7687:",
      en: "A Dread Seal breaks when you clear a run at a certain Dread, and each seal opens one oath. Oaths must be sworn in order. These are ire7687's picks:",
      butir: {
        id: [
          "I (Dread 5) Oath of Vigor: max HP +3%. II (Dread 10) Oath of Harmony: ward yang kamu beri 8% lebih kuat.",
          "III (Dread 15) Wide Echo: Protective Echo juga melindungi teman di sebelah target, setengah kekuatannya. Di sekitar sini Bard mulai terasa enak dimainkan.",
          "IV (Dread 20) Oath of Iron: max HP +6%.",
          "V (Dread 25) Oath of the Fanfare: buff bertahan 1 turn lebih lama. Pilihan lainnya, Refrain, memberimu ward 2% max HP setiap memainkan lagu.",
          "VI (Dread 30) Opening Note: skill pertama di setiap pertarungan tidak memakai Note.",
          "VII (Dread 40) Oath of the Herald: Echoing Chord mengulang 2 pukulan. Pilihan lainnya, Bastion, memperkuat ward 10%.",
          "VIII (Dread 50) Oath of the Steady Beat dan IX (Dread 60) Oath of the Coda. Teks efeknya belum terlihat di screenshot mana pun.",
        ],
        en: [
          "I (Dread 5) Oath of Vigor: max health +3%. II (Dread 10) Oath of Harmony: wards you give are 8% stronger.",
          "III (Dread 15) Wide Echo: Protective Echo also covers the ally beside the target at half strength. Around here the Bard starts to feel good to play.",
          "IV (Dread 20) Oath of Iron: max health +6%.",
          "V (Dread 25) Oath of the Fanfare: buffs last 1 turn longer. The other option, Refrain, wards you for 2% of max health whenever you play a song.",
          "VI (Dread 30) Opening Note: your first ability each fight costs no Note.",
          "VII (Dread 40) Oath of the Herald: Echoing Chord repeats 2 hits. The other option, Bastion, makes wards 10% stronger.",
          "VIII (Dread 50) Oath of the Steady Beat and IX (Dread 60) Oath of the Coda. No screenshot so far shows what they do.",
        ],
      },
      foto: [
        g("bard-oath-5", "Pilihan Oath V: Refrain atau Fanfare", "Oath V choices: Refrain or Fanfare"),
        g("bard-oath-7", "Pilihan Oath VII: Bastion atau Herald", "Oath VII choices: Bastion or Herald"),
      ],
    },
    {
      nama: t("Boon", "Boons"),
      id: "Ambil semua Legendary dan relic khusus Bard. Boon Rare-nya lemah, jadi beli Deck of Fortune lebih awal supaya kamu bisa menandai yang kamu incar.",
      en: "Take every Legendary and relic made for Bard. The Rares are weak, so buy the Deck of Fortune early to mark the ones you want.",
      butir: {
        id: [
          "Encore (Legendary): skill bermana pertama di setiap pertarungan gratis. Dengan ini kamu bisa membuka dengan lagu untuk seluruh tim.",
          "Legendary Iron Sonata: buff-nya tidak habis selama pemakainya terus dipukul. Cocok untuk tank.",
          "Chorus Line (Legendary): Fracturing Chorus menandai semua musuh, dan tiap tanda meledak sendiri-sendiri.",
          "Magnum Opus (Legendary): ult di 6 Resonance, turun dari 8.",
          "Spendthrift (Bargain): skill 40% lebih murah, tapi mana regen turun 40%. Satu ult sudah cukup menjaga mana, jadi ini paling terasa di turn awal.",
          "Selebihnya: max HP, initiative, Deep Well, Catch Your Breath, Reckless Pace, dan Common yang membuat ward-mu ikut mengurangi damage.",
        ],
        en: [
          "Encore (Legendary): the first skill that costs mana is free in each fight. It lets you open with a song for the whole team.",
          "The Iron Sonata Legendary: the buff does not run out while its holder keeps getting hit. Good for a tank.",
          "Chorus Line (Legendary): Fracturing Chorus marks every enemy, and each mark bursts on its own.",
          "Magnum Opus (Legendary): ult at 6 Resonance, down from 8.",
          "Spendthrift (Bargain): skills cost 40% less mana, but mana regen drops by 40%. One ult is enough to keep your mana up, so you feel this most in the first turns.",
          "For the rest: max health, initiative, Deep Well, Catch Your Breath, Reckless Pace, and the Common that makes your wards also reduce damage.",
        ],
      },
      foto: [g("bard-chorus-line", "Legendary Chorus Line", "The Chorus Line Legendary")],
    },
    {
      nama: "Gear",
      id: "Daftar ire7687, yang mengutamakan HP. Lute apa pun cukup sampai kamu menemukan Heartwood Ensemble di Hollow.",
      en: "ire7687's list, which favours health. Any lute will do until you find the Heartwood Ensemble in the Hollow.",
      butir: {
        id: [
          "Armor: set Glowreed kalau bisa. Kalau belum, Hearthsong atau Deepsong.",
          "Anting: Iron Studs, lalu Veinglass Stud (max HP dan max mana).",
          "Punggung: Peanut's Pelt atau Bone Ward. Peanut's Pelt membuat musuh Weak selama 1 turn, sekali per turn, saat ia memukul teman di sebelahmu.",
          "Kalung: Deepvein Pendant (max HP) atau Mother's Fang. Kalau bisa, kejar charm Wardbone dari boss Ossarch. Menurut ire7687, charm itu mengurangi damage selama kamu punya ward.",
          "Cincin: Deepvein Ring dengan satu Twinroot Ring. Sejak 21 Desember, Twinroot memberi ward 12% max HP sekali per pertarungan, saat kamu atau temanmu turun di bawah 35% HP.",
          "Lainnya: Toll Stone. Sepatunya bebas.",
        ],
        en: [
          "Armour: the Glowreed set if you can. Until then, Hearthsong or Deepsong.",
          "Earrings: Iron Studs, then Veinglass Studs (max health and max mana).",
          "Back: Peanut's Pelt or Bone Ward. Once per turn, Peanut's Pelt makes an enemy Weak for 1 turn when it hits an ally beside you.",
          "Neck: Deepvein Pendant (max health) or Mother's Fang. If you can, go for the Wardbone charm from the Ossarch boss. According to ire7687, it cuts damage while you have a ward.",
          "Rings: Deepvein Rings with one Twinroot Ring. Since 21 December, Twinroot gives a ward of 12% max health once per fight, when you or an ally drops below 35% health.",
          "Other: Toll Stone. Any boots will do.",
        ],
      },
    },
    {
      nama: t("Heirloom dan Shrine of Oaths", "Heirloom and Shrine of Oaths"),
      id: "Heirloom: Tuning Fork, yang pertama di daftar (ire7687). Di Shrine of Oaths ire7687 tidak menyebut satu oath wajib. Ia mengingatkan bahwa Oath of the Sun mengurangi penyembuhan, dan ward dari oath itu sudah dipotong pada 21 Desember.",
      en: "Heirloom: Tuning Fork, the first in the list (ire7687). At the Shrine of Oaths ire7687 names no must-have. The author warns that the Oath of the Sun reduces healing, and the ward from that oath was cut on 21 December.",
    },
    {
      nama: "Party",
      id: "Jangan jadi satu-satunya support. Bard hampir tidak bisa menyembuhkan.",
      en: "Don't be the only support. A Bard can barely heal.",
      butir: {
        id: [
          "Paladin: pasangan terbaik. Dia menyembuhkan tanpa perlu diminta, dan sebagai tank dia memakai Iron Sonata dan ward sepenuhnya.",
          "Penyerang dengan satu pukulan besar, seperti Berserker, paling untung dari Echoing Chord, Rising Anthem, dan Fracturing Chorus.",
          "Rogue dan Devourer: Echoing Affliction mempercepat stack mereka.",
          "Dread 84 tanpa tank berat. Satu tim Bard, Priest, Rogue, dan Mistwalker sering kalah sebelum Iron Sonata sampai ke semua orang. Mereka lalu memakai Interlude supaya bisa memainkan 2 Iron Sonata di turn pertama, tapi itu pun belum cukup. Saran ire7687: bawa tank.",
          "Kekuatan khusus Bard: di Dread tinggi ada cuaca yang mematikan penyembuhan dan lifesteal. Ward tetap bekerja, kata ire7687.",
        ],
        en: [
          "Paladin: the best partner. They heal without being asked, and as a tank they make full use of Iron Sonata and wards.",
          "Attackers with one big hit, such as the Berserker, gain the most from Echoing Chord, Rising Anthem and Fracturing Chorus.",
          "Rogue and Devourer: Echoing Affliction speeds up their stacks.",
          "Dread 84 without a tank is hard. One team of Bard, Priest, Rogue and Mistwalker often died before Iron Sonata reached everyone. They then used Interlude to play 2 Iron Sonatas on the first turn, but even that wasn't enough. ire7687's advice is to bring a tank.",
          "A special strength: at high Dread there is weather that shuts off healing and lifesteal. Wards still work, says ire7687.",
        ],
      },
    },
    {
      nama: t("Solo dan level awal", "Solo and early levels"),
      id: "Solo hampir tidak bisa, kecuali di Dread rendah. Naikkan level bersama tim: sampai sekitar level 5, Strum satu-satunya seranganmu. Kalau terpaksa sendirian, ini urutan ire7687:",
      en: "Solo is barely possible, except at low Dread. Level with a team: until about level 5, Strum is your only attack. If you have to go alone, this is ire7687's order:",
      langkah: {
        id: [
          "Echoing Chord ke dirimu sendiri, dengan Transition ke Drum.",
          "Strum untuk mengisi mana, lalu Iron Sonata.",
          "Protective Echo dengan Transition ke Flute.",
          "Interlude kembali ke Lute, lalu serang dengan Strum atau Crescendo.",
        ],
        en: [
          "Echoing Chord on yourself, with Transition to the Drum.",
          "Strum to regain mana, then Iron Sonata.",
          "Protective Echo with Transition to the Flute.",
          "Interlude back to the Lute, then attack with Strum or Crescendo.",
        ],
      },
    },
    {
      nama: t("Kesalahan yang sering terjadi", "Common mistakes"),
      id: "Kalau lagu-lagumu terasa tidak bekerja, periksa ini dulu:",
      en: "If your songs seem to do nothing, check these first:",
      butir: {
        id: [
          "Tertukar antara Echoing Chord (Lute, untuk teman) dan Fracturing Chorus (Flute, untuk musuh). Skill tree menyingkatnya jadi Chord dan Chorus.",
          "Mengira buff hilang karena bug. Lagu memang habis begitu dipakai, dan buff Lute serta Drum bisa aktif di teman yang sama.",
          "Menumpuk semua perlindungan di satu orang. Ward menahan paling banyak 35% max HP. Damage resist makin sedikit nilainya di atas 33% dan tidak pernah mencapai 50%.",
          "Menyerah di level rendah. Banyak pemain merasa lagunya lemah di awal, dan ire7687 mengakui naik levelnya berat. Kekuatannya datang dari Int, node besar, dan oath ketiga.",
          "Memberi Rising Anthem tanpa bilang apa-apa, sehingga teman memukul sebelum 4 stack.",
        ],
        en: [
          "Mixing up Echoing Chord (Lute, for allies) and Fracturing Chorus (Flute, for enemies). The skill tree shortens them to Chord and Chorus.",
          "Taking a vanished buff for a bug. A song ends once it is used, and Lute and Drum buffs can be active on the same ally.",
          "Piling all protection onto one person. A ward holds at most 35% of max health. Damage resist counts for less past 33% and never reaches 50%.",
          "Giving up at low level. Many players find the songs weak early, and ire7687 admits that levelling is rough. The strength comes from Int, the big nodes and the third oath.",
          "Giving Rising Anthem without a word, so the ally strikes before 4 stacks.",
        ],
      },
    },
    {
      nama: t("Yang masih diperdebatkan", "Still being debated"),
      id: "Pemain Bard belum sepakat soal hal-hal ini:",
      en: "Bard players do not agree on these points:",
      butir: {
        id: [
          "Sepadan atau tidak? Pada 18 Desember seorang pemain level 25 menilai bantuannya terlalu kecil dibanding musuh yang ikut menguat karena anggota tambahan. ire7687 menilai sepadan kalau ada Paladin. Lagu untuk banyak target baru datang sesudahnya.",
          "Bard penyerang: Rising Anthem, Crescendo, ult, lalu Crescendo sekitar 6 kali. Bisa, tapi kamu berhenti membantu tim, dan ire7687 tidak menyarankannya.",
          "Node yang membuat Echoing Affliction masuk 4 kali: seorang pemain menyukainya bersama Rogue. ire7687 melewatinya, karena 3 kali biasanya sudah mencapai batas.",
        ],
        en: [
          "Is it worth a slot? On 18 December a level 25 player found the help too small next to enemies that grow with an extra member. ire7687 finds it worth it with a Paladin. Multi-target songs only came later.",
          "Damage Bard: Rising Anthem, Crescendo, ult, then Crescendo about 6 times. It works, but you stop helping the team, and ire7687 advises against it.",
          "The node that makes Echoing Affliction land 4 times: one player likes it with a Rogue. ire7687 skips it, because 3 times usually reaches the cap already.",
        ],
      },
    },
    {
      nama: t("Sejak Christmas Update", "Since the Christmas Update"),
      id: "Perubahan pada 21 Desember:",
      en: "What changed on 21 December:",
      butir: {
        id: [
          "Rising Anthem, Protective Echo, Iron Sonata, dan Echoing Affliction bisa mengenai beberapa target, masing-masing dengan biaya mana penuh.",
          "Echoing Chord tetap untuk satu teman.",
          "Encore tidak lagi terpakai oleh skill yang memang gratis, jadi Strum tidak menghabiskannya.",
          "Sejak 31 Desember Bard punya subclass, Visionary. Cara membukanya ada di halaman Visionary.",
        ],
        en: [
          "Rising Anthem, Protective Echo, Iron Sonata and Echoing Affliction can hit several targets, each at the full mana cost.",
          "Echoing Chord still targets one ally.",
          "Encore is no longer used up by a skill that is free anyway, so Strum does not spend it.",
          "Since 31 December the Bard has a subclass, the Visionary. How to unlock it is on the Visionary page.",
        ],
      },
    },
  ],
};
