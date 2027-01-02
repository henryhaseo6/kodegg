// Wuthering Waves: halaman topik Sigrika (/panduan/sigrika/). Skill dari profil resminya (4410, Maret 2026), saran Echo, senjata, dan tim dari Resonator Review resminya (5737, November 2026),
// tanggal banner dari pengumuman banner versi 3.2 dan 3.8 (5754). Angka skill dari wiki komunitas (wutheringwaves.fandom.com, Sigrika/Combat, halaman senjata, Echo, dan bahannya).
// Build, rotasi, dan tim dari panduan pemain di Discord resmi, Maret sampai Desember 2026, ditambah chat akhir Desember 2026. Hitungan dan kesimpulan kami sendiri ditandai di teksnya.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Sigrika di Wuthering Waves", "Sigrika in Wuthering Waves"),
  ket: n(
    "Sigrika adalah DPS utama Aero yang hampir semua DMG-nya dihitung sebagai Echo Skill DMG. Gilirannya terdiri dari dua putaran pendek yang mirip, lalu satu serangan penutup besar. Halaman ini menjelaskan cara kerja Rune-nya, rotasi mudah, kenapa dia butuh Qiuyuan atau Lucilla, dan build yang cukup.",
    "Sigrika is an Aero main DPS whose damage almost all counts as Echo Skill DMG. Her turn is two short, similar passes followed by one big finisher. This page covers how her Runes work, the easy rotation, why she needs Qiuyuan or Lucilla, and a build that is good enough."
  ),
  baris: [
    b("Apakah Sigrika bisa didapat sekarang?", "Can you get Sigrika right now?", "Tidak. Banner terakhirnya selesai 3 Desember 2026, dan tanggal kembalinya belum diumumkan.", "No. Her last banner ended on 3 December 2026, and no return date has been announced.", {
      butir: [
        ["Banner pertama: When the Runes Glitter, 19 Maret sampai 9 April 2026, di versi 3.2.", "First banner: When the Runes Glitter, 19 March to 9 April 2026, in version 3.2."],
        ["Banner kedua: 12 November sampai 3 Desember 2026, di versi 3.8, bersama Lily dan Qiuyuan.", "Second banner: 12 November to 3 December 2026, in version 3.8, alongside Lily and Qiuyuan."],
        ["Senjata khasnya, Solsworn Ciphers, muncul di banner senjata pada tanggal yang sama.", "Her signature weapon, Solsworn Ciphers, was on the weapon banner on the same dates."],
      ],
    }),
    b("Apakah dia layak ditarik saat kembali?", "Is she worth pulling when she returns?", "Ya, kalau kamu punya Qiuyuan atau Lucilla. Tanpa salah satunya dia tetap jalan, tapi kehilangan banyak DMG.", "Yes, if you own Qiuyuan or Lucilla. She still works without them, but loses a lot of damage.", {
      ikon: [["Qiuyuan", "Lucilla"], ["Lynae", "Mornye"], []],
      butir: [
        ["Punya Qiuyuan atau Lucilla, ditambah healer seperti Shorekeeper atau Lily: timnya sudah lengkap.", "You own Qiuyuan or Lucilla, plus a healer such as Shorekeeper or Lily: her team is complete."],
        ["Cuma punya Lynae dan Mornye: tim ini juga disarankan Kuro Games, tapi salah satu bonus terbesarnya tidak akan aktif. Alasannya ada di bagian Blessing of Runes.", "You only own Lynae and Mornye: Kuro Games recommends this team too, but one of her biggest bonuses never turns on. The Blessing of Runes section explains why."],
        ["Mencari DPS yang bisa dimainkan tanpa tim khusus: dia bukan pilihan yang pas.", "You want a DPS who works without a special team: she is not the right pick."],
      ],
    }),
    b("Cara kerjanya dalam satu kalimat", "How she works in one sentence", "Basic Attack sampai tahap 4, satu serangan yang diperkuat untuk mendapat Rune, lalu tahan Basic Attack. Lakukan dua kali, dan tahan Resonance Skill untuk penutupnya.", "Basic Attack up to stage 4, one enhanced attack to get Runes, then hold Basic Attack. Do that twice, and hold Resonance Skill for the finisher.", {
      butir: [
        ["Tiap kali kamu menahan Basic Attack dengan dua Rune, Full Stop naik 50. Di 100, serangan penutupnya siap.", "Each time you hold Basic Attack with two Runes, Full Stop goes up by 50. At 100, her finisher is ready."],
        ["Di antara dua putaran itu, pakai Resonance Liberation.", "Use Resonance Liberation between the two passes."],
      ],
    }),
    b("Rotasi mudah", "The easy rotation", "Dari kartu rolang, versi 3.8. WW Echoes memakai urutan yang hampir sama, cuma Echo Skill-nya sedikit lebih lambat.", "From rolang's cards, version 3.8. WW Echoes uses nearly the same order, just with Echo Skill slightly later.", {
      langkah: [
        ["Masuk dengan Intro Skill.", "Enter with Intro Skill."],
        ["Echo Skill.", "Echo Skill."],
        ["Tiga Basic Attack, lalu tekan sekali lagi untuk Basic Attack yang diperkuat (Elucidated).", "Three Basic Attacks, then press once more for the enhanced Basic Attack (Elucidated)."],
        ["Tahan Basic Attack.", "Hold Basic Attack."],
        ["Resonance Liberation.", "Resonance Liberation."],
        ["Ulangi: tiga Basic Attack, satu yang diperkuat, lalu tahan Basic Attack.", "Repeat: three Basic Attacks, one enhanced, then hold Basic Attack."],
        ["Tahan Resonance Skill untuk Learn My True Name, lalu ganti karakter.", "Hold Resonance Skill for Learn My True Name, then swap out."],
      ],
    }),
    b("Kenapa cuma tiga Basic Attack?", "Why only three Basic Attacks?", "Rangkaiannya punya empat tahap, tapi di rotasi ini kamu selalu mulai dari tahap 2.", "The combo has four stages, but in this rotation you always start from stage 2.", {
      foto: [v("sigrika-normal", "Basic Attack sampai tahap 4", "Basic Attack through stage 4")],
      butir: [
        ["Sesudah Intro Skill, Basic Attack langsung ke tahap 2. Begitu juga sesudah Heavy Attack biasa dan serangan dari udara.", "After Intro Skill, Basic Attack goes straight to stage 2. The same is true after a normal Heavy Attack and a plunge."],
        ["Dengan 50 Full Stop atau lebih, rangkaiannya juga mulai dari tahap 2. Itu sebabnya putaran kedua sama persis.", "With 50 Full Stop or more, the combo also starts from stage 2. That is why the second pass is identical."],
        ["Masuk tanpa Intro Skill? Kamu butuh empat Basic Attack, dan tanpa Convergent satu serangan yang diperkuat cuma memberi satu Rune.", "Entered without Intro Skill? You need four Basic Attacks, and without Convergent one enhanced attack only gives one Rune."],
        ["Dodge Counter menyambung ke tahap 4, jadi menghindar tidak membuang waktumu.", "A Dodge Counter leads into stage 4, so dodging does not waste your time."],
      ],
    }),
    b("Decipher: 5 detik untuk serangan yang diperkuat", "Decipher: 5 seconds for an enhanced attack", "Sesudah tahap 4, Sigrika masuk ke Decipher selama 5 detik. Satu serangan yang diperkuat langsung mengakhirinya.", "After stage 4, Sigrika enters Decipher for 5 seconds. One enhanced attack ends it right away.", {
      butir: [
        ["Basic Attack: Elucidated, total 307,79% di level 10. Memberi Rune: Trust.", "Basic Attack: Elucidated, 307.79% in total at level 10. Gives Rune: Trust."],
        ["Resonance Skill: BIG BOOMY BOOM!, 288,09%. Memberi Rune: Answer.", "Resonance Skill: BIG BOOMY BOOM!, 288.09%. Gives Rune: Answer."],
        ["Resonance Skill dengan minimal 50 Full Stop: Soliskin to the Aid, 278,26%. Juga memberi Rune: Answer.", "Resonance Skill with at least 50 Full Stop: Soliskin to the Aid, 278.26%. Also gives Rune: Answer."],
        ["Dodge Counter saat Decipher: sama kuatnya dengan Elucidated, dan juga memberi Rune: Trust.", "Dodge Counter during Decipher: as strong as Elucidated, and it also gives Rune: Trust."],
      ],
      foto: [v("sigrika-skill", "BIG BOOMY BOOM!", "BIG BOOMY BOOM!"), v("sigrika-soliskin", "Soliskin to the Aid", "Soliskin to the Aid")],
    }),
    b("Serangannya harus kena", "The attack has to hit", "Rune cuma didapat kalau serangan yang diperkuat itu mengenai musuh. Meleset berarti kamu harus mengulang rangkaian Basic Attack-nya.", "You only get a Rune if that enhanced attack hits an enemy. Miss, and you have to go through the combo again.", {
      butir: [
        ["Musuhnya sedang melompat atau pindah tempat? Tunggu sebentar. Kamu punya 5 detik.", "Is the enemy jumping or moving away? Wait a moment. You have 5 seconds."],
        ["Jangan ganti karakter saat Decipher masih aktif. Efeknya langsung hilang.", "Do not swap while Decipher is active. It ends at once."],
      ],
    }),
    b("Rune: isi dua, lalu pakai", "Runes: get two, then spend them", "Tahan Basic Attack memakai dua Rune sekaligus. Satu serangan yang diperkuat cuma memberi satu, jadi sisanya datang dari Convergent atau Divergent.", "Holding Basic Attack spends two Runes at once. One enhanced attack only gives one, so the other comes from Convergent or Divergent.", {
      butir: [
        ["Convergent: dari Intro Skill. Rune berikutnya ditemani satu Rune yang sama.", "Convergent: from Intro Skill. Your next Rune comes with a second one of the same type."],
        ["Divergent: dari Resonance Liberation. Rune berikutnya ditemani satu Rune dari jenis lainnya.", "Divergent: from Resonance Liberation. Your next Rune comes with one of the other type."],
        ["Keduanya bertahan 20 detik. Kalau dua-duanya aktif, Convergent dipakai lebih dulu.", "Both last 20 seconds. If you have both, Convergent is used first."],
        ["Keduanya tidak bekerja saat Full Stop sudah 100. Jadi pakai serangan penutupnya dulu.", "Neither works while Full Stop is at 100, so use your finisher first."],
      ],
    }),
    b("Buka Inherent Skill-nya lebih dulu", "Unlock her Inherent Skills first", "Convergent berasal dari Inherent Skill True Names Invoked. Tanpa itu, putaran pertama butuh dua kali serangan yang diperkuat.", "Convergent comes from the Inherent Skill True Names Invoked. Without it, your first pass needs two enhanced attacks.", {
      butir: [
        ["True Names Invoked: Intro Skill memberi Convergent.", "True Names Invoked: Intro Skill gives Convergent."],
        ["True Names Aligned: Blessing of Runes, dan Energy Regen yang berubah jadi DMG.", "True Names Aligned: Blessing of Runes, and Energy Regen that turns into damage."],
        ["Haruyuki Noheka juga menaruh kedua Inherent Skill ini paling depan.", "Haruyuki Noheka puts these two Inherent Skills first as well."],
      ],
    }),
    b("Tahan Basic Attack: tiga hasil berbeda", "Holding Basic Attack: three different results", "Namanya Schemata of Runes. Efeknya tergantung dua Rune yang kamu pakai, dan semuanya kuat.", "The attack is called Schemata of Runes. Its effect depends on the two Runes you spend, and all three are strong.", {
      foto: [v("sigrika-schemata", "Schemata of Runes dengan dua Rune", "Schemata of Runes with two Runes")],
      butir: [
        ["Trust dan Answer: Runic Outburst, 588,34% di level 10. Ini yang terbesar.", "Trust and Answer: Runic Outburst, 588.34% at level 10. This is the biggest one."],
        ["Dua Trust: Runic Chain Whip, 397,58%. Musuh di sekitarnya ikut terhenti sebentar.", "Two Trust: Runic Chain Whip, 397.58%. Nearby enemies are also held in place for a moment."],
        ["Dua Answer: Runic Soliskin, 397,54%. Menarik musuh ke satu tempat.", "Two Answer: Runic Soliskin, 397.54%. Pulls enemies together."],
        ["Di atas itu, serangan Schemata-nya sendiri menambah 132,51%.", "On top of that, the Schemata attack itself adds 132.51%."],
      ],
    }),
    b("Mana yang keluar di rotasi mudah?", "Which ones come out in the easy rotation?", "Putaran pertama Chain Whip, putaran kedua Outburst. Kamu tidak perlu menghitung Rune sendiri.", "Chain Whip in the first pass, Outburst in the second. You never have to count Runes yourself.", {
      butir: [
        ["Putaran pertama: Intro Skill memberi Convergent, jadi satu Trust menjadi dua.", "First pass: Intro Skill gives Convergent, so one Trust becomes two."],
        ["Putaran kedua: Resonance Liberation memberi Divergent, jadi Trust datang bersama Answer.", "Second pass: Resonance Liberation gives Divergent, so Trust comes with an Answer."],
        ["Melawan banyak musuh, tekan Resonance Skill di putaran pertama sebagai ganti Basic Attack yang diperkuat. Kamu dapat Runic Soliskin, yang menarik mereka.", "Against a group, press Resonance Skill in the first pass instead of the enhanced Basic Attack. You get Runic Soliskin, which pulls them in."],
      ],
    }),
    b("Serangan penutupnya: Learn My True Name", "Her finisher: Learn My True Name", "Tahan Resonance Skill saat Full Stop sudah 100. Totalnya 1.211,48% di level 10, serangan terbesar di gilirannya.", "Hold Resonance Skill once Full Stop is at 100. It deals 1,211.48% in total at level 10, the biggest hit of her turn.", {
      foto: [v("sigrika-true-name", "Learn My True Name di 100 Full Stop", "Learn My True Name at 100 Full Stop")],
      butir: [
        ["Cooldown-nya 25 detik, jadi sekali per giliran.", "Its cooldown is 25 seconds, so once per turn."],
        ["Tahan, jangan cuma ditekan. Kalau ditekan, yang keluar Resonance Skill biasa.", "Hold it, do not just tap. A tap gives you a regular Resonance Skill."],
        ["Concerto Energy naik 10.", "It gives 10 Concerto Energy."],
      ],
    }),
    b("Jangan bergerak selama serangan penutup", "Do not move during the finisher", "Lepas semua tombol sampai serangannya selesai. rolang menulis DMG-nya turun drastis kalau kamu menekan apa pun di tengahnya.", "Take your hands off every button until it is done. rolang writes that the damage drops drastically if you press anything in the middle.", {
      butir: [
        ["Termasuk tombol gerak. DMG-nya bisa hilang tanpa kamu sadari.", "That includes the movement keys. You can lose damage without noticing."],
        ["Baru ganti karakter sesudah animasinya selesai.", "Swap only after the animation has finished."],
      ],
    }),
    b("Full Stop hilang kapan?", "When do you lose Full Stop?", "Yang memakainya cuma serangan penutup, dan itu menghabiskan semua 100-nya. Batasnya memang 100.", "Only the finisher spends it, and it uses all 100. The limit is 100 as well.", {
      butir: [
        ["Mulai dari 50 Full Stop, Sigrika bisa menyimpan 4 Rune. Di bawah itu cuma 2.", "From 50 Full Stop, Sigrika can hold 4 Runes. Below that, only 2."],
        ["Sudah penuh tapi dapat Rune baru? Rune yang paling kiri hilang.", "Already full and you gain a new Rune? You lose the leftmost one."],
      ],
    }),
    b("Apa yang dilakukan Resonance Liberation?", "What does her Resonance Liberation do?", "Where Trust Leads Me! memberi 861,43% di level 10, dan Divergent untuk putaran berikutnya.", "Where Trust Leads Me! deals 861.43% at level 10, and gives Divergent for the next pass.", {
      foto: [v("sigrika-liberation", "Where Trust Leads Me!", "Where Trust Leads Me!")],
      butir: [
        ["Butuh 125 Resonance Energy. Cooldown-nya 25 detik.", "It costs 125 Resonance Energy. The cooldown is 25 seconds."],
        ["Concerto Energy naik 20.", "It gives 20 Concerto Energy."],
        ["DMG-nya juga dihitung sebagai Echo Skill DMG, bukan Resonance Liberation DMG.", "Its damage also counts as Echo Skill DMG, not Resonance Liberation DMG."],
      ],
    }),
    b("Echo Skill DMG: kenapa ini penting untuk build-nya", "Echo Skill DMG: why it matters for her build", "Kecuali serangan biasa, Resonance Skill biasa, Intro Skill, dan Outro Skill, serangannya dihitung sebagai Echo Skill DMG. Seorang pemain di chat menyebutnya sekitar 99%.", "Apart from her plain attacks, plain Resonance Skill, Intro Skill and Outro Skill, her attacks count as Echo Skill DMG. One player in chat puts it at about 99%.", {
      butir: [
        ["Berguna: Echo Skill DMG, Aero DMG, ATK, Crit. Rate, dan Crit. DMG.", "Useful: Echo Skill DMG, Aero DMG, ATK, Crit. Rate and Crit. DMG."],
        ["Hampir tidak berguna: Basic Attack, Heavy Attack, Resonance Skill, dan Resonance Liberation DMG Bonus, termasuk di substat.", "Almost useless: Basic Attack, Heavy Attack, Resonance Skill and Resonance Liberation DMG Bonus, including on substats."],
      ],
    }),
    b("Soliskin Vitality: bar yang diisi timmu", "Soliskin Vitality: the gauge your team fills", "Tiap Echo Skill dari siapa pun di tim memberi 10, sampai 60. Kamu butuh 30 untuk tiap Schemata of Runes.", "Every Echo Skill from anyone on the team gives 10, up to 60. You need 30 for each Schemata of Runes.", {
      butir: [
        ["Ada 30: Multiplier efek Rune-nya naik 50%, dan kamu dapat 1 Innate Gift?.", "With 30: the Rune effect's multiplier goes up by 50%, and you gain 1 Innate Gift?."],
        ["Kurang dari 30: semuanya terpakai, dan tiap 10 cuma memberi DMG Amplification 15%. Innate Gift? tidak didapat.", "With less than 30: it is all used up, and each 10 only gives 15% DMG Amplification. You get no Innate Gift?."],
        ["Echo dengan nama yang sama cuma dihitung sekali. Hitungannya diulang sesudah Outro Skill Sigrika.", "Echoes with the same name only count once. The count resets after Sigrika's Outro Skill."],
      ],
    }),
    b("Cara mengisi 60 Soliskin Vitality", "How to get all 60 Soliskin Vitality", "Kamu butuh enam Echo Skill berbeda per putaran tim. Qiuyuan dan Lucilla bisa memberi empat sendirian. Ini hitungan kami dari teks skill-nya.", "You need six different Echo Skills per team loop. Qiuyuan and Lucilla can each give four alone. This is our own count from the skill texts.", {
      ikon: [["Qiuyuan"], ["Lucilla"], ["Shorekeeper", "Lily", "Sigrika"], ["Sigrika"]],
      butir: [
        ["Qiuyuan: ketiga Heavy Attack khususnya dihitung sebagai Echo Skill, ditambah Echo-nya sendiri.", "Qiuyuan: his three special Heavy Attacks count as Echo Skills, plus his own Echo."],
        ["Lucilla di mode Echo: ketiga Oblivion dihitung sebagai Echo Skill yang berbeda, ditambah Echo-nya sendiri.", "Lucilla in Echo mode: her three Oblivions count as different Echo Skills, plus her own Echo."],
        ["Dua sisanya dari healer dan Sigrika. Jadi semua anggota tim harus memakai Echo Skill, dan Echo utamanya jangan sama.", "The last two come from your healer and Sigrika. So everyone has to use Echo Skill, and their main Echoes must not be the same."],
        ["Pakai Echo Skill Sigrika sebelum kamu menahan Basic Attack yang pertama.", "Use Sigrika's Echo Skill before you hold Basic Attack for the first time."],
      ],
    }),
    b("Innate Gift?: simpan dua untuk penutup", "Innate Gift?: two for the finisher", "Tiap tumpuk menaikkan efek Rune dan Learn My True Name 30%. Batasnya 2, pas dengan dua Schemata of Runes.", "Each stack raises her Rune effects and Learn My True Name by 30%. The limit is 2, exactly what two Schemata of Runes give.", {
      butir: [
        ["Ini DMG Amplification, jadi dihitung terpisah dari DMG Bonus biasa.", "This is DMG Amplification, so it is counted separately from normal DMG Bonus."],
        ["Hilang sesudah Learn My True Name, atau saat kamu ganti karakter. Selesaikan gilirannya sebelum keluar.", "It is gone after Learn My True Name, or when you swap out. Finish her turn before leaving."],
      ],
    }),
    b("Blessing of Runes: buff untuk tim", "Blessing of Runes: a buff for the team", "Tiap Echo Skill dengan nama berbeda memberi 1 tumpuk, sampai 6. Sekali penuh, tumpukannya tidak hilang sampai kamu mengganti susunan tim.", "Each Echo Skill with a different name gives 1 stack, up to 6. Once full, the stacks stay until you change your line-up.", {
      ikon: [[], ["Sigrika"], ["Lynae", "Mornye"]],
      butir: [
        ["Tiap tumpuk: karakter aktif mendapat 3% Aero DMG Bonus dan 3% Echo Skill DMG Bonus.", "Each stack: the active character gains 3% Aero DMG Bonus and 3% Echo Skill DMG Bonus."],
        ["Di 6 tumpuk: Sigrika mendapat 30% lagi untuk keduanya.", "At 6 stacks: Sigrika gains another 30% of both."],
        ["Tim dengan Lynae dan Mornye cuma punya tiga Echo Skill, jadi berhenti di 3 tumpuk. Ini kesimpulan kami dari teks skill-nya, dan alasan terbesar untuk memakai Qiuyuan atau Lucilla.", "A team with Lynae and Mornye only has three Echo Skills, so it stops at 3 stacks. This is our own reading of the skill text, and the biggest reason to use Qiuyuan or Lucilla."],
      ],
    }),
    b("Energy Regen berubah jadi DMG", "Energy Regen turns into damage", "Tiap 1% Energy Regen di atas 125% memberi 2% Echo Skill DMG Bonus, sampai 50%. Penuhnya di 150%.", "Every 1% of Energy Regen above 125% gives 2% Echo Skill DMG Bonus, up to 50%. It is full at 150%.", {
      butir: [
        ["Di 130% kamu dapat 10%, di 140% dapat 30%, dan di 150% dapat 50%.", "You get 10% at 130%, 30% at 140% and 50% at 150%."],
        ["Lebih dari 150% cuma mempercepat Resonance Liberation, tanpa DMG tambahan.", "Going over 150% only charges Resonance Liberation faster, with no extra damage."],
        ["Tidak wajib 150%. Alex & Noela Gaming menyarankan sekitar 130%, WW Echoes dan Kanen sekitar 140%.", "You do not need 150%. Alex & Noela Gaming suggest about 130%, WW Echoes and Kanen about 140%."],
      ],
    }),
    b("Intro Skill dan Outro Skill", "Intro Skill and Outro Skill", "Intro Skill memulai gilirannya dengan Convergent. Outro Skill memukul sekali lagi sebelum dia keluar.", "Intro Skill starts her turn with Convergent. Outro Skill lands one more hit as she leaves.", {
      foto: [v("sigrika-intro", "Intro Skill: Solsworn Etymology", "Intro Skill: Solsworn Etymology"), v("sigrika-outro", "Outro Skill: In This Very Moment", "Outro Skill: In This Very Moment")],
      butir: [
        ["Intro Skill: 163,42% di level 10, dan Concerto Energy naik 10.", "Intro Skill: 163.42% at level 10, and 10 Concerto Energy."],
        ["Outro Skill: Aero DMG 795% dari ATK Sigrika.", "Outro Skill: Aero DMG equal to 795% of Sigrika's ATK."],
        ["Sesudahnya dia menyimpan 2 Encapsulated selama 30 detik. Tiap Echo Skill dari tim memakai satu dan menahan musuh di tempatnya sebentar.", "Afterwards she keeps 2 Encapsulated for 30 seconds. Each Echo Skill from the team uses one and holds the target in place for a moment."],
      ],
    }),
    b("Buff 14 detik: jangan terlalu lama", "A 14-second buff: do not take too long", "Outro Skill Qiuyuan dan Lucilla memberi Sigrika Echo Skill DMG Amplification 50% selama 14 detik. Serangan penutupnya ada di akhir giliran, jadi jangan membuang waktu di awal.", "The Outro Skills of Qiuyuan and Lucilla give Sigrika 50% Echo Skill DMG Amplification for 14 seconds. Her finisher comes at the end of the turn, so do not waste time at the start.", {
      ikon: [["Qiuyuan", "Lucilla"], ["Solsworn Ciphers"], []],
      butir: [
        ["Sigrika harus masuk tepat sesudah mereka. Buff itu cuma untuk karakter berikutnya, dan hilang kalau dia keluar.", "Sigrika must enter right after them. The buff is only for the next character, and it ends if she leaves."],
        ["Efek senjata khasnya juga cuma 15 detik sejak Intro Skill atau Echo Skill.", "Her signature weapon's effect also lasts just 15 seconds from Intro Skill or Echo Skill."],
        ["Sering telat? Jangan kejar semuanya. Lancarkan rotasinya dulu, baru pelajari cancel di bagian berikutnya.", "Often too late? Do not chase everything. Get the rotation smooth first, then learn the cancels in the next section."],
      ],
    }),
    b("Cara mempercepat gilirannya", "How to speed up her turn", "Dari kartu tips rolang. Sigrika bergantung pada animation cancel, dan ini dua yang ditulis di sana.", "From rolang's tips card. Sigrika relies on animation cancels, and these are the two it describes.", {
      butir: [
        ["Tahan Basic Attack begitu serangan yang diperkuat mengenai musuh. Heavy Attack memotong sisa animasinya.", "Hold Basic Attack as soon as your enhanced attack connects. The Heavy Attack cuts off the rest of the animation."],
        ["Selama Schemata of Runes, masukkan serangan berikutnya saat Soliskin-nya berubah bentuk. Efek Rune tetap jalan di belakang.", "During Schemata of Runes, enter your next attack when her Soliskin changes shape. The Rune effect keeps going in the background."],
        ["Jangan lakukan ini di Learn My True Name.", "Do not do this during Learn My True Name."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Lima yang pertama disarankan Kuro Games di Resonator Review-nya. Sisanya dari panduan pemain.", "Kuro Games recommends the first five in its Resonator Review. The rest come from player guides.", {
      ikon: [["Sigrika", "Qiuyuan", "Shorekeeper"], ["Sigrika", "Lucilla", "Shorekeeper"], ["Sigrika", "Qiuyuan", "Lily"], ["Sigrika", "Lucilla", "Lily"], ["Sigrika", "Lynae", "Mornye"], ["Sigrika", "Qiuyuan", "Mornye"], ["Sigrika", "Phrolova", "Cantarella"]],
      butir: [
        ["Sigrika, Qiuyuan, Shorekeeper: pilihan pertama di hampir semua panduan dari versi 3.2.", "Sigrika, Qiuyuan, Shorekeeper: the first choice in nearly every guide from version 3.2."],
        ["Sigrika, Lucilla, Shorekeeper: pakai Lucilla di mode Echo.", "Sigrika, Lucilla, Shorekeeper: keep Lucilla in Echo mode."],
        ["Sigrika, Qiuyuan, Lily: Lily menambah Crit. khusus untuk Echo Skill.", "Sigrika, Qiuyuan, Lily: Lily adds Crit. stats just for Echo Skills."],
        ["Sigrika, Lucilla, Lily: juga ada di kartu rolang versi 3.8.", "Sigrika, Lucilla, Lily: also on rolang's version 3.8 cards."],
        ["Sigrika, Lynae, Mornye: kalau kamu tidak punya Qiuyuan dan Lucilla.", "Sigrika, Lynae, Mornye: if you own neither Qiuyuan nor Lucilla."],
        ["Sigrika, Qiuyuan, Mornye: dari WW Echoes dan Alex & Noela Gaming.", "Sigrika, Qiuyuan, Mornye: from WW Echoes and Alex & Noela Gaming."],
        ["Sigrika, Phrolova, Cantarella: dari panduan yang sama.", "Sigrika, Phrolova, Cantarella: from the same two guides."],
      ],
    }),
    b("Tim murah", "A budget team", "Aalto dan Verina, saran Haruyuki Noheka. Aalto karakter 4★, dan Verina ada di banner standar.", "Aalto and Verina, as suggested by Haruyuki Noheka. Aalto is a 4★, and Verina is on the standard banner.", {
      ikon: [["Aalto"], ["Verina"], ["Shorekeeper"], []],
      butir: [
        ["Aalto: Outro Skill-nya memberi Aero DMG Amplification 23% selama 14 detik.", "Aalto: his Outro Skill gives 23% Aero DMG Amplification for 14 seconds."],
        ["Verina: heal dan buff untuk semua tim.", "Verina: healing and buffs for any team."],
        ["Kanen memakai Shorekeeper di tempat Verina.", "Kanen uses Shorekeeper in Verina's place."],
        ["Menurut hitungan kami, tim ini juga cuma punya tiga Echo Skill, jadi bonus penuh Blessing of Runes tidak aktif.", "By our count, this team also has just three Echo Skills, so the full Blessing of Runes bonus stays off."],
      ],
    }),
    b("Urutan main dengan Qiuyuan dan Shorekeeper", "Turn order with Qiuyuan and Shorekeeper", "Dari WW Echoes, versi 3.2, dengan satu perubahan dari rolang: Resonance Skill Qiuyuan ditahan. Tiap karakter cuma masuk sekali per putaran.", "From WW Echoes, version 3.2, with one change from rolang: you hold Qiuyuan's Resonance Skill. Each character comes in only once per loop.", {
      pajang: ["Shorekeeper", "Qiuyuan", "Sigrika"],
      langkah: [
        ["Shorekeeper: gilirannya sampai Concerto Energy penuh. Langkahnya ada di halaman Shorekeeper.", "Shorekeeper: play her turn until Concerto Energy is full. The steps are on the Shorekeeper page."],
        ["Qiuyuan: Intro Skill, Echo Skill, Resonance Liberation, tahan Resonance Skill, 2 Basic Attack, lalu tahan Basic Attack sampai ketiga Heavy Attack-nya selesai.", "Qiuyuan: Intro Skill, Echo Skill, Resonance Liberation, hold Resonance Skill, 2 Basic Attacks, then hold Basic Attack until all three Heavy Attacks are done."],
        ["Sigrika: rotasi mudah di atas.", "Sigrika: the easy rotation above."],
        ["Kembali ke Shorekeeper, lalu ulangi.", "Back to Shorekeeper, then repeat."],
      ],
    }),
    b("Satu tips untuk Qiuyuan", "One tip for Qiuyuan", "Tahan Resonance Skill-nya, jangan cuma ditekan. Kata rolang, ini penting di semua rotasi Qiuyuan untuk Concerto Energy-nya.", "Hold his Resonance Skill instead of tapping it. rolang says this matters in every Qiuyuan rotation for his Concerto Energy.", {
      butir: [
        ["Ketiga Heavy Attack khususnya harus keluar. Tanpa itu Sigrika kehilangan tiga Echo Skill.", "All three of his special Heavy Attacks have to come out. Without them, Sigrika loses three Echo Skills."],
        ["Keadaan yang membuka ketiganya cuma bertahan 8 detik, jadi jangan menunda.", "The state that unlocks them only lasts 8 seconds, so do not wait."],
      ],
    }),
    b("Urutan main dengan Lucilla dan Lily", "Turn order with Lucilla and Lily", "Dari kartu rolang, versi 3.8. Mode Echo untuk Lucilla.", "From rolang's cards, version 3.8. Use Echo mode for Lucilla.", {
      pajang: ["Lily", "Lucilla", "Sigrika"],
      langkah: [
        ["Lily: 3 Basic Attack, Resonance Skill, tahan Basic Attack, Echo Skill, lalu Resonance Liberation.", "Lily: 3 Basic Attacks, Resonance Skill, hold Basic Attack, Echo Skill, then Resonance Liberation."],
        ["Lucilla: tahan Resonance Skill, Resonance Liberation, Echo Skill, lalu tahan Basic Attack sampai selesai.", "Lucilla: hold Resonance Skill, Resonance Liberation, Echo Skill, then hold Basic Attack until she is done."],
        ["Sigrika: rotasi mudah di atas.", "Sigrika: the easy rotation above."],
        ["Kembali ke Lily. Mulai putaran kedua dia cukup 1 Basic Attack di awal.", "Back to Lily. From the second loop on, she only needs 1 Basic Attack at the start."],
      ],
    }),
    b("Urutan main dengan Lynae dan Mornye", "Turn order with Lynae and Mornye", "Dari WW Echoes, versi 3.2. Gilirannya sama untuk Sigrika, cuma kedua temannya yang berbeda.", "From WW Echoes, version 3.2. Sigrika's turn stays the same, only her teammates change.", {
      pajang: ["Mornye", "Lynae", "Sigrika"],
      langkah: [
        ["Mornye: gilirannya sampai Concerto Energy penuh. Langkahnya ada di halaman Mornye.", "Mornye: play her turn until Concerto Energy is full. The steps are on the Mornye page."],
        ["Lynae: rotasi mudah di halaman Lynae.", "Lynae: the easy rotation on the Lynae page."],
        ["Sigrika: rotasi mudah di atas.", "Sigrika: the easy rotation above."],
        ["Kembali ke Mornye, lalu ulangi.", "Back to Mornye, then repeat."],
      ],
    }),
    b("Qiuyuan atau Lucilla?", "Qiuyuan or Lucilla?", "Seorang pemain di chat akhir Desember menilai keduanya kurang lebih setara. Pakai yang kamu punya.", "One player in late December chat calls them about the same. Use whichever you own.", {
      ikon: [["Qiuyuan"], ["Lucilla"], ["Hiyuki"]],
      butir: [
        ["Qiuyuan: Echo Skill DMG Bonus 30% selama 30 detik, Crit. DMG sampai 30% kalau Crit. Rate-nya sendiri 65%, dan Outro Skill 50% tadi.", "Qiuyuan: 30% Echo Skill DMG Bonus for 30 seconds, up to 30% Crit. DMG if his own Crit. Rate is 65%, and the 50% Outro Skill above."],
        ["Lucilla: Echo Skill DMG Bonus 25%, Crit. DMG 40% khusus Echo Skill, dan Outro Skill yang sama besarnya. Rotasinya lebih santai.", "Lucilla: 25% Echo Skill DMG Bonus, 40% Crit. DMG for Echo Skills only, and an equally strong Outro Skill. Her rotation is more relaxed."],
        ["Punya Hiyuki juga? Saran kami, simpan Lucilla untuk dia, dan beri Qiuyuan ke Sigrika.", "Own Hiyuki as well? Our advice is to save Lucilla for her, and give Qiuyuan to Sigrika."],
      ],
    }),
    b("Shorekeeper, Lily, atau Mornye?", "Shorekeeper, Lily or Mornye?", "Pemain di chat menyebut Shorekeeper dan Lily hampir setara di tim ini. Mornye juga bisa.", "Players in chat call Shorekeeper and Lily nearly equal on this team. Mornye works too.", {
      ikon: [["Shorekeeper"], ["Lily"], ["Mornye"]],
      butir: [
        ["Shorekeeper: semua DMG 15%, ditambah Crit. Rate sampai 12,5% dan Crit. DMG sampai 25% di dalam medannya.", "Shorekeeper: 15% to all DMG, plus up to 12.5% Crit. Rate and 25% Crit. DMG inside her field."],
        ["Lily: semua DMG 25%, Crit. untuk Echo Skill, dan tim lebih sulit diinterupsi. Butuh Energy Regen 260%.", "Lily: 25% to all DMG, Crit. stats for Echo Skills, and a team that is harder to interrupt. She needs 260% Energy Regen."],
        ["Mornye: semua DMG 25%. Simpan dia kalau tim Tune Break-mu lebih membutuhkannya.", "Mornye: 25% to all DMG. Save her if your Tune Break team needs her more."],
      ],
    }),
    b("Ciaccona dan Phrolova di timnya", "Ciaccona and Phrolova on her team", "Dua-duanya muncul di panduan versi 3.2, sebelum Lucilla dan Lily rilis.", "Both appear in version 3.2 guides, from before Lucilla and Lily came out.", {
      ikon: [["Ciaccona"], ["Phrolova"], ["Qiuyuan", "Phrolova"]],
      butir: [
        ["Ciaccona: Aero DMG Bonus 24% untuk tim selama Solo Concert-nya berjalan. Alex & Noela Gaming memasangkannya dengan Qiuyuan, tanpa healer. Haruyuki Noheka memilih Mornye, dan Kanen memilih Rover Aero.", "Ciaccona: 24% Aero DMG Bonus for the team while her Solo Concert is playing. Alex & Noela Gaming pair her with Qiuyuan, without a healer. Haruyuki Noheka picks Mornye, and Kanen picks Aero Rover."],
        ["Phrolova: terus memberi DMG dari luar, dan Scarlet Coda-nya dihitung sebagai Echo Skill. Buff Outro Skill-nya tidak berguna untuk Sigrika.", "Phrolova: keeps dealing damage off the field, and her Scarlet Coda counts as an Echo Skill. Her Outro Skill buffs do nothing for Sigrika."],
        ["Qiuyuan dan Phrolova bersama: seorang pemain di chat menyarankannya untuk menjelajah.", "Qiuyuan and Phrolova together: one player in chat suggests it for exploring."],
      ],
    }),
    b("Lebih kuat: dua Runic Outburst", "Stronger: two Runic Outbursts", "rolang menyebutnya 2x outburst. Sigrika membuka pertarungan, menyimpan dua Rune, lalu keluar.", "rolang calls it 2x outburst. Sigrika opens the fight, stores two Runes, then leaves.", {
      langkah: [
        ["Sigrika: Resonance Liberation, 4 Basic Attack, lalu Basic Attack yang diperkuat. Sekarang kamu punya Trust dan Answer. Ganti.", "Sigrika: Resonance Liberation, 4 Basic Attacks, then the enhanced Basic Attack. You now hold Trust and Answer. Swap."],
        ["Healer dan Qiuyuan atau Lucilla memainkan gilirannya seperti biasa.", "Your healer and Qiuyuan or Lucilla play their turns as usual."],
        ["Sigrika: Intro Skill, Echo Skill, lalu langsung tahan Basic Attack. Outburst pertama keluar.", "Sigrika: Intro Skill, Echo Skill, then hold Basic Attack right away. That is the first Outburst."],
        ["3 Basic Attack, Resonance Skill yang diperkuat, lalu Resonance Skill biasa.", "3 Basic Attacks, the enhanced Resonance Skill, then the normal Resonance Skill."],
        ["2 Basic Attack, Basic Attack yang diperkuat, tahan Basic Attack, lalu tahan Resonance Skill.", "2 Basic Attacks, the enhanced Basic Attack, hold Basic Attack, then hold Resonance Skill."],
      ],
    }),
    b("Kapan memakai versi itu?", "When should you use that version?", "Kalau rotasi mudahnya sudah lancar. Kelebihannya, Outburst 588,34% menggantikan Chain Whip 397,58%.", "Once the easy rotation feels smooth. The gain is a 588.34% Outburst in place of a 397.58% Chain Whip.", {
      butir: [
        ["Resonance Skill biasa menyambung ke Basic Attack tahap 3, jadi di langkah terakhir cukup 2 Basic Attack.", "The normal Resonance Skill leads into Basic Attack stage 3, so the last step only needs 2 Basic Attacks."],
        ["Resonance Liberation di awal keluar tanpa buff dari tim. Itu harga dari cara ini.", "The opening Resonance Liberation gets no buffs from the team. That is the price of this method."],
        ["Pembukanya cuma dimainkan sekali. Di putaran berikutnya, healer masuk lebih dulu, dan giliran Sigrika tetap sama.", "Her opener is only played once. In later loops your healer goes first, and Sigrika's turn stays the same."],
        ["Kartu itu tidak menunjukkan Resonance Liberation di giliran utamanya. Saran kami, kembali ke rotasi mudah kalau kamu bingung.", "The card shows no Resonance Liberation in her main turn. If you get lost, our advice is to go back to the easy rotation."],
      ],
    }),
    b("Cocok untuk quickswap?", "Is she good for quickswapping?", "Tidak terlalu, kata rolang. Kekuatannya datang dari cancel di dalam gilirannya sendiri, bukan dari sering ganti karakter.", "Not very, says rolang. Her strength comes from cancels inside her own turn, not from swapping often.", {
      butir: [
        ["Innate Gift? hilang tiap kali dia keluar, jadi memotong gilirannya merugikan.", "She loses Innate Gift? whenever she leaves, so cutting her turn short hurts."],
        ["Rotasi quickswap memang ada di kartu rolang, untuk pemain yang ingin melangkah sedikit lebih jauh.", "rolang's cards do include quickswap rotations, for players who want to push a little further."],
      ],
    }),
    b("Senjata khasnya: Solsworn Ciphers", "Her signature weapon: Solsworn Ciphers", "Crit. DMG 48,6% dan ATK 12%, ditambah dua bonus yang pas dengan DMG Sigrika.", "48.6% Crit. DMG and 12% ATK, plus two bonuses that match Sigrika's damage exactly.", {
      foto: [senjata("Solsworn Ciphers", "Solsworn Ciphers, senjata khas Sigrika. Gambar dari pengumuman banner resminya.", "Solsworn Ciphers, Sigrika's signature weapon. Artwork from its official banner notice.")],
      butir: [
        ["Sesudah Intro Skill atau Echo Skill: Echo Skill DMG Amplification 32% selama 15 detik.", "After Intro Skill or Echo Skill: 32% Echo Skill DMG Amplification for 15 seconds."],
        ["Saat memberi Echo Skill DMG: Aero DMG mengabaikan 10% DEF musuh selama 6 detik.", "When dealing Echo Skill DMG: her Aero DMG ignores 10% of the enemy's DEF for 6 seconds."],
        ["Cuma ada di banner senjatanya, yang juga sudah selesai.", "It is only on its weapon banner, which has ended as well."],
      ],
    }),
    b("Senjata lain yang cocok", "Other weapons that work", "Cari Crit. atau ATK. Semua senjata di bawah adalah Gauntlets.", "Look for Crit. stats or ATK. Every weapon below is a set of Gauntlets.", {
      ikon: "awal",
      butir: [
        ["Pulsation Bracer (5★): Crit. Rate 24,3% dan ATK 12%, dari banner senjata standar. Bonus Basic Attack DMG-nya tidak terpakai.", "Pulsation Bracer (5★): 24.3% Crit. Rate and 12% ATK, from the standard weapon banner. Its Basic Attack DMG bonus goes unused."],
        ["Abyss Surges (5★): ATK 36,4% dan Energy Regen 12,8%, juga dari banner senjata standar. Energy Regen-nya ikut jadi DMG.", "Abyss Surges (5★): 36.4% ATK and 12.8% Energy Regen, also from the standard weapon banner. Her kit turns that Energy Regen into damage."],
        ["Aether Strike (4★): Crit. DMG 40,5%, dan ATK 7,2% selama 15 detik sesudah Resonance Liberation. Dari jalur berbayar Pioneer Podcast versi 2.6.", "Aether Strike (4★): 40.5% Crit. DMG, and 7.2% ATK for 15 seconds after Resonance Liberation. From the paid track of the version 2.6 Pioneer Podcast."],
        ["Celestial Spiral (4★): ATK 18,2%, dan 10% lagi selama 16 detik sesudah Resonance Skill. Bisa didapat dari Convene.", "Celestial Spiral (4★): 18.2% ATK, and 10% more for 16 seconds after Resonance Skill. You can get it from Convene."],
        ["Stonard (4★): Crit. Rate 20,2%. Dari jalur berbayar Pioneer Podcast versi 1.0, jadi biasanya cuma pemain lama yang punya.", "Stonard (4★): 20.2% Crit. Rate. From the paid track of the version 1.0 Pioneer Podcast, so usually only veterans have it."],
      ],
    }),
    b("Perlu senjata khasnya?", "Do you need her signature?", "Tidak wajib, tapi ini peningkatan pertama yang layak. WW Echoes menaruhnya sebelum Resonance Chain pertama.", "It is not required, but it is the first upgrade worth getting. WW Echoes puts it before her first Resonance Chain node.", {
      ikon: [["Solsworn Ciphers"], ["Pulsation Bracer"], ["Abyss Surges"], ["Blazing Justice"]],
      butir: [
        ["Solsworn Ciphers: 118% di hitungan Kanen versi 3.2.", "Solsworn Ciphers: 118% in Kanen's version 3.2 figures."],
        ["Pulsation Bracer: 100%, patokannya.", "Pulsation Bracer: 100%, the baseline."],
        ["Abyss Surges: 97%. Jadi dua senjata standar itu hampir sama saja.", "Abyss Surges: 97%. So the two standard weapons are almost the same."],
        ["Punya Blazing Justice, senjata khas Zani? Alex & Noela Gaming juga mencantumkannya. Isinya Crit. DMG, ATK 12%, dan mengabaikan 8% DEF.", "Own Blazing Justice, Zani's signature? Alex & Noela Gaming list it too. It gives Crit. DMG and 12% ATK, and ignores 8% DEF."],
      ],
    }),
    b("Echo terbaik", "Best Echoes", "Sound of True Name ×5 dengan Nameless Explorer sebagai Echo utama. Set-nya juga saran Kuro Games, dan Echo utamanya dari panduan pemain.", "Sound of True Name ×5 with Nameless Explorer as the main Echo. Kuro Games recommends the set as well, and player guides pick the main Echo.", {
      pajang: ["Sound of True Name", "Nameless Explorer"],
      butir: [
        ["Dengan 2 potong: Aero DMG 10%.", "With 2 pieces: 10% Aero DMG."],
        ["Dengan 5 potong: memberi Echo Skill DMG menaikkan Crit. Rate Echo Skill 20% dan Aero DMG 15%, selama 5 detik.", "With 5 pieces: dealing Echo Skill DMG raises Echo Skill Crit. Rate by 20% and Aero DMG by 15%, for 5 seconds."],
        ["Nameless Explorer di slot utama: Aero DMG 12% dan Echo Skill DMG Bonus 20%.", "Nameless Explorer in the main slot: 12% Aero DMG and 20% Echo Skill DMG Bonus."],
        ["Susunannya 4-3-3-1-1.", "Use a 4-3-3-1-1 layout."],
      ],
    }),
    b("Echo sementara", "Echoes to use for now", "Sierra Gale ×5 dengan Nightmare: Feilian Beringal, kalau set utamanya belum jadi. Saran WW Echoes dan Haruyuki Noheka.", "Sierra Gale ×5 with Nightmare: Feilian Beringal, if the main set is not ready yet. WW Echoes and Haruyuki Noheka both suggest it.", {
      pajang: ["Sierra Gale", "Nightmare: Feilian Beringal"],
      butir: [
        ["Dengan 5 potong: Aero DMG 30% selama 15 detik sesudah Intro Skill.", "With 5 pieces: 30% Aero DMG for 15 seconds after Intro Skill."],
        ["Nightmare: Feilian Beringal: Aero DMG 12%. Bonus Heavy Attack DMG-nya tidak berguna, karena Heavy Attack utamanya dihitung sebagai Echo Skill DMG.", "Nightmare: Feilian Beringal: 12% Aero DMG. Its Heavy Attack DMG bonus is wasted, because her main Heavy Attack counts as Echo Skill DMG."],
      ],
    }),
    b("Stat Echo", "Echo stats", "COST 3 sering ditanyakan pemain. Jawabannya tergantung Energy Regen-mu, dan batas 130% di bawah ini dari Alex & Noela Gaming.", "Players often ask about COST 3. The answer depends on your Energy Regen, and the 130% line below comes from Alex & Noela Gaming.", {
      butir: [
        ["COST 4: Crit. Rate atau Crit. DMG. Pakai Solsworn Ciphers atau Aether Strike? Mulai dengan Crit. Rate. Pakai Pulsation Bracer? Mulai dengan Crit. DMG.", "COST 4: Crit. Rate or Crit. DMG. Using Solsworn Ciphers or Aether Strike? Start with Crit. Rate. Using Pulsation Bracer? Start with Crit. DMG."],
        ["COST 3, Energy Regen di bawah 130%: satu Energy Regen dan satu ATK.", "COST 3, Energy Regen below 130%: one Energy Regen and one ATK."],
        ["COST 3, Energy Regen 130% ke atas: ATK dan Aero DMG, atau dua ATK.", "COST 3, Energy Regen at 130% or more: ATK and Aero DMG, or two ATK."],
        ["COST 1: ATK di keduanya.", "COST 1: ATK on both."],
      ],
    }),
    b("Dua Aero DMG di COST 3, boleh?", "Two Aero DMG pieces on COST 3?", "Boleh, tapi panduan berbeda pendapat. Sigrika sudah punya banyak Aero DMG dari tempat lain, jadi ATK sering lebih terasa.", "You can, but guides disagree. Sigrika already gets a lot of Aero DMG from elsewhere, so ATK often does more.", {
      butir: [
        ["WW Echoes dan Haruyuki Noheka: dua Aero DMG.", "WW Echoes and Haruyuki Noheka: two Aero DMG."],
        ["Kuro Games: Aero DMG dan ATK, atau dua ATK.", "Kuro Games: Aero DMG and ATK, or two ATK."],
        ["Kanen: satu ATK, lalu bebas antara ATK, Energy Regen, dan Aero DMG.", "Kanen: one ATK, then your pick of ATK, Energy Regen or Aero DMG."],
        ["Alex & Noela Gaming menyarankan COST 3 dikerjakan terakhir, sesudah kamu tahu berapa Energy Regen dari substat.", "Alex & Noela Gaming advise doing the COST 3 pieces last, once you know how much Energy Regen your substats give."],
      ],
    }),
    b("Substat", "Substats", "Crit. Rate dan Crit. DMG dulu, lalu Energy Regen dan ATK%.", "Crit. Rate and Crit. DMG first, then Energy Regen and ATK%.", {
      butir: [
        ["Nilai satu baris menurut Kanen: Crit. Rate 4,42%, Crit. DMG 3,90%, Energy Regen 3,75%, ATK% 1,95%.", "What one roll is worth, by Kanen's figures: Crit. Rate 4.42%, Crit. DMG 3.90%, Energy Regen 3.75%, ATK% 1.95%."],
        ["Energy Regen cuma sebagus itu sampai 150%. Sesudahnya tidak lagi memberi DMG.", "Energy Regen is only that good up to 150%. Past that it gives no more damage."],
        ["Lewati Basic Attack, Heavy Attack, Resonance Skill, dan Resonance Liberation DMG Bonus.", "Skip Basic Attack, Heavy Attack, Resonance Skill and Resonance Liberation DMG Bonus."],
      ],
    }),
    b("Target stat", "Stat targets", "Angka di layar karakter, di luar pertarungan. WW Echoes menghitungnya dengan Solsworn Ciphers rank 1.", "The numbers on her character screen, outside combat. WW Echoes worked them out with a rank 1 Solsworn Ciphers.", {
      butir: [
        ["ATK 2.200. Haruyuki Noheka sudah puas dengan 1.800.", "2,200 ATK. Haruyuki Noheka is happy with 1,800."],
        ["Crit. Rate 70%.", "70% Crit. Rate."],
        ["Crit. DMG 270%. Haruyuki Noheka menulis 250%.", "270% Crit. DMG. Haruyuki Noheka says 250%."],
        ["Energy Regen 140%. Haruyuki Noheka menulis 120%, tapi di angka itu bonus DMG-nya belum aktif.", "140% Energy Regen. Haruyuki Noheka says 120%, but at that number the damage bonus is not active yet."],
      ],
    }),
    b("Kenapa Crit. Rate cukup 70%?", "Why is 70% Crit. Rate enough?", "Karena set Echo-nya menambah 20% untuk Echo Skill, dan itu tidak terlihat di layar karakter. Jadi di pertarungan hitungannya 90%.", "Because her Echo set adds 20% for Echo Skills, which does not show on the character screen. In combat you are really at 90%.", {
      ikon: [["Shorekeeper"], ["Lily"], []],
      butir: [
        ["Dengan Shorekeeper, medannya menambah sampai 12,5% lagi. Menurut hitungan kami, 67,5% di layar sudah cukup untuk 100%.", "With Shorekeeper, her field adds up to 12.5% more. By our count, 67.5% on the screen is then enough for 100%."],
        ["Dengan Lily di Energy Regen 260%, Echo Skill juga mendapat Crit. Rate. Kamu boleh sedikit di bawah 70%.", "With Lily at 260% Energy Regen, Echo Skills gain Crit. Rate as well. You can sit slightly below 70%."],
        ["Lebih dari 100% tidak berguna. Pindahkan kelebihannya ke Crit. DMG.", "Anything over 100% is wasted. Move the extra into Crit. DMG."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Sesudah Inherent Skill, Forte Circuit yang pertama. Kanen menghitung 62,74% DMG-nya datang dari sana.", "After the Inherent Skills, Forte Circuit comes first. Kanen counts 62.74% of her damage from it.", {
      langkah: [
        ["Kedua Inherent Skill.", "Both Inherent Skills."],
        ["Forte Circuit sampai 10. Schemata of Runes dan Learn My True Name ada di sini.", "Forte Circuit to 10. Schemata of Runes and Learn My True Name are both here."],
        ["Resonance Liberation, 14,67% dari DMG-nya.", "Resonance Liberation, 14.67% of her damage."],
        ["Normal Attack, 14,61%. Basic Attack yang diperkuat masuk di sini.", "Normal Attack, 14.61%. This includes the enhanced Basic Attack."],
        ["Resonance Skill, kalau kamu sering memakai versi yang diperkuat. Panduan berbeda soal urutannya dengan Normal Attack.", "Resonance Skill, if you often use the enhanced version. Guides disagree on whether it goes before Normal Attack."],
        ["Intro Skill terakhir.", "Intro Skill last."],
      ],
    }),
    b("Resonance Chain", "Resonance Chain", "S0 sudah lengkap. Kalau mau lebih, WW Echoes menyebut S2 yang paling sepadan.", "S0 is a complete kit. If you want more, WW Echoes calls S2 the best value.", {
      butir: [
        ["S1: Multiplier serangan yang diperkuat naik 70%, dan serangan itu kebal interupsi, kecuali Dodge Counter.", "S1: her enhanced attacks gain 70% multiplier, and apart from the Dodge Counter they cannot be interrupted."],
        ["S2: Multiplier Learn My True Name naik 120%. Di luar pertarungan, Divergent terisi sendiri sesudah 4 detik.", "S2: Learn My True Name's multiplier goes up by 120%. Out of combat, Divergent comes back by itself after 4 seconds."],
        ["S3: Innate Gift? sampai 4, dan tidak hilang sesudah Learn My True Name atau saat kamu ganti karakter.", "S3: up to 4 Innate Gift?, and they stay after Learn My True Name and when you swap."],
        ["S4: tiap Echo Skill dari tim memberi semua anggota ATK 20% selama 20 detik.", "S4: each Echo Skill from the team gives everyone 20% ATK for 20 seconds."],
        ["S5: Multiplier Resonance Liberation naik 30%.", "S5: Resonance Liberation's multiplier goes up by 30%."],
        ["S6: musuh menerima 30% lebih banyak DMG dari Sigrika. Tiap Innate Gift? menambah DMG Amplification 15% lagi dan mengabaikan 7,5% DEF.", "S6: enemies take 30% more DMG from Sigrika. Each Innate Gift? adds another 15% DMG Amplification and ignores 7.5% DEF."],
      ],
    }),
    b("Seberapa besar naiknya?", "How much does each step add?", "Hitungan Kanen dari versi 3.2, dengan S0 sebagai 100%.", "Kanen's figures from version 3.2, with S0 as 100%.", {
      butir: [
        ["S1 106,2%, S2 133,7%, dan S3 149,1%.", "S1 106.2%, S2 133.7% and S3 149.1%."],
        ["S4 157,9%, S5 161,8%, dan S6 254,1%.", "S4 157.9%, S5 161.8% and S6 254.1%."],
        ["S1 sendiri kecil, jadi berhenti di S0 atau lanjut ke S2. S1 lebih berguna kalau seranganmu sering terpotong.", "S1 alone adds little, so stop at S0 or go on to S2. S1 helps more if your attacks often get interrupted."],
      ],
    }),
    b("Kelebihan dan kekurangannya", "Her strengths and weaknesses", "Ringkasan dari panduan dan chat pemain.", "A summary from player guides and chat.", {
      butir: [
        ["Kelebihan: pola tombolnya berulang, jadi cepat dihafal.", "Strength: her button pattern repeats, so you learn it fast."],
        ["Kelebihan: DMG besar terkumpul di akhir gilirannya, dan S0 sudah cukup.", "Strength: big burst damage at the end of her turn, and S0 is enough."],
        ["Kelebihan: menarik dan menahan musuh, jadi serangannya lebih jarang meleset.", "Strength: she pulls and holds enemies, so her attacks miss less often."],
        ["Kekurangan: sangat bergantung pada Qiuyuan atau Lucilla.", "Weakness: she depends heavily on Qiuyuan or Lucilla."],
        ["Kekurangan: tanpa S1, serangannya masih bisa diinterupsi.", "Weakness: without S1, her attacks can still be interrupted."],
      ],
    }),
    b("Cocok untuk Endstate Matrix?", "Is she good in Endstate Matrix?", "Ya, di fase 4.0. Ada Power Circuit Echo Skill yang menaikkan Echo Skill 65%.", "Yes, in the 4.0 phase. The Echo Skill Power Circuit raises Echo Skill by 65%.", {
      ikon: [["Sigrika", "Qiuyuan", "Lily"], [], []],
      butir: [
        ["Contoh dari satu pemain: 11.967 poin bersama Qiuyuan dan Lily.", "One player's result: 11,967 points with Qiuyuan and Lily."],
        ["Hindari Feilian Beringal, karena elemennya juga Aero. Matrix Mimic lebih cocok.", "Avoid Feilian Beringal, which is Aero as well. Matrix Mimic is a better match."],
        ["Musuh dan tim lain ada di halaman Endstate Matrix.", "The enemies and other teams are on the Endstate Matrix page."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "DMG-nya terasa kecil? Cek lima hal ini dulu.", "Does her damage feel low? Check these five things first.", {
      butir: [
        ["Menekan tombol atau bergerak saat Learn My True Name.", "Pressing a button or moving during Learn My True Name."],
        ["Lupa Echo Skill di salah satu anggota tim, atau Echo utamanya sama.", "Forgetting Echo Skill on one of your characters, or giving two of them the same main Echo."],
        ["Lupa Echo Skill Sigrika sebelum menahan Basic Attack. Di tim dengan sedikit Echo Skill, Soliskin Vitality-nya jadi kurang dari 30.", "Forgetting Sigrika's Echo Skill before you hold Basic Attack. On a team with few Echo Skills, that leaves her below 30 Soliskin Vitality."],
        ["Resonance Liberation dipakai di akhir, jadi putaran kedua tidak punya Divergent.", "Saving Resonance Liberation for the end, so the second pass has no Divergent."],
        ["Energy Regen masih di bawah 125%, jadi bonus DMG-nya nol.", "Energy Regen still below 125%, so its damage bonus is zero."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Kamu bisa mencicilnya sebelum banner-nya kembali.", "For level 1 to 90 and every skill to 10. You can collect these before her banner returns.", {
      ikon: "teks",
      butir: [
        ["Level: Our Choice ×46 dan Arithmetic Shell ×60.", "Levels: Our Choice ×46 and Arithmetic Shell ×60."],
        ["Skill: Gold in Memory ×26, dari bos mingguan.", "Skills: Gold in Memory ×26, from a weekly boss."],
        ["Exoswarm Pendant untuk level dan skill: Fractured ×29, Worn ×40, Chipped ×52, Intact ×61.", "Exoswarm Pendant for levels and skills: Fractured ×29, Worn ×40, Chipped ×52, Intact ×61."],
        ["Waveworn Shard untuk skill: LF ×25, MF ×28, HF ×55, FF ×67.", "Waveworn Shard for skills: LF ×25, MF ×28, HF ×55, FF ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm her materials", "Semuanya ada di Lahai-Roi, dan satu bos memberi bahan sekaligus Echo utamanya.", "Everything is in Lahai-Roi, and one boss gives both a material and her main Echo.", {
      ikon: "teks",
      butir: [
        ["Our Choice: bos Nameless Explorer di SkyArk Space Station, Starblind Crashsite. Echo utamanya juga dari sini.", "Our Choice: the boss Nameless Explorer at SkyArk Space Station, Starblind Crashsite. Her main Echo drops here too."],
        ["Arithmetic Shell: rute WW Echoes di Bjartr Woods memberi 52. N.A.N.A. di City Square, Startorch Academy, menjual 15 tiap minggu, masing-masing 3.000 Shell Credit.", "Arithmetic Shell: WW Echoes' route in Bjartr Woods yields 52. N.A.N.A. in City Square, Startorch Academy, sells 15 each week, at 3,000 Shell Credits apiece."],
        ["Gold in Memory: bos mingguan Sigillum di Gate of the Lost Star.", "Gold in Memory: the weekly boss Sigillum at the Gate of the Lost Star."],
        ["Waveworn Shard: Forgery Challenge Lesson in Void, di barat Spacetrek Observatory.", "Waveworn Shard: the Forgery Challenge Lesson in Void, west of Spacetrek Observatory."],
        ["Exoswarm Pendant: musuh Roya Outcasts. Synth Armament Crafting Bay juga menjual 60 Fractured dan 20 Worn, sekali saja.", "Exoswarm Pendant: Roya Outcasts enemies. The Synth Armament Crafting Bay also sells 60 Fractured and 20 Worn, one time only."],
      ],
    }),
    b("Tempat mencari Echo-nya", "Where to farm her Echoes", "Hampir semuanya di Lahai-Roi. Jangan pakai tim Aero untuk bosnya: Aero RES-nya 40%.", "Almost all of them are in Lahai-Roi. Do not bring an Aero team to the boss: it has 40% Aero RES.", {
      ikon: [["Nameless Explorer"], [], [], ["Nightmare: Feilian Beringal"]],
      butir: [
        ["COST 4: Nameless Explorer di SkyArk Space Station.", "COST 4: Nameless Explorer at SkyArk Space Station."],
        ["COST 3: Spacetrek Explorer, Sabercat Reaver, Sabercat Prowler, dan Twin Nova: Collapsar Blade.", "COST 3: Spacetrek Explorer, Sabercat Reaver, Sabercat Prowler and Twin Nova: Collapsar Blade."],
        ["COST 1: Flora Drone, Mining Drone, dan Zip Zap.", "COST 1: Flora Drone, Mining Drone and Zip Zap."],
        ["Untuk set sementara: Nightmare: Feilian Beringal di Hallowed Reach, Rinascita.", "For the temporary set: Nightmare: Feilian Beringal in Hallowed Reach, Rinascita."],
      ],
    }),
  ],
};

export const sigrika = halaman("sigrika", "Sigrika", isi, {
  judul: n("Sigrika di Wuthering Waves", "Wuthering Waves Sigrika Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Rune, Full Stop, Energy Regen, tim Qiuyuan dan Lucilla", "Runes, Full Stop, Energy Regen, Qiuyuan and Lucilla teams"),
  ringkas: n("Dua putaran pendek, lalu satu serangan penutup besar. Butuh Qiuyuan atau Lucilla untuk DMG penuhnya.", "Two short passes, then one big finisher. She needs Qiuyuan or Lucilla for her full damage."),
  utama: { posisi: "50% 40%", id: "Sigrika, Aero 5★, rilis di versi 3.2", en: "Sigrika, 5★ Aero, from Version 3.2" },
  fakta: [
    [n("Peran", "Role"), n("DPS utama Echo Skill", "Echo Skill main DPS")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Aero, Gauntlets", "Aero, Gauntlets")],
    [n("Senjata", "Weapon"), n("Solsworn Ciphers. Gantinya Pulsation Bracer atau Abyss Surges", "Solsworn Ciphers. Pulsation Bracer or Abyss Surges as substitutes")],
    [n("Echo", "Echoes"), n("Sound of True Name ×5, Nameless Explorer", "Sound of True Name ×5, Nameless Explorer")],
    [n("Target", "Targets"), n("ATK 2.200, Crit. Rate 70%, Crit. DMG 270%, Energy Regen 130 sampai 150%", "2,200 ATK, 70% Crit. Rate, 270% Crit. DMG, 130 to 150% Energy Regen")],
    [n("Tim terbaik", "Best team"), n("Qiuyuan atau Lucilla, dengan Shorekeeper atau Lily", "Qiuyuan or Lucilla, with Shorekeeper or Lily")],
    [n("Banner", "Banner"), n("Terakhir sampai 3 Desember 2026. Belum ada tanggal kembali", "Last one ended on 3 December 2026. No return date yet")],
  ],
});
