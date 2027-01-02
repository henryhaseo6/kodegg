// Wuthering Waves: halaman topik Lily (/panduan/lily/). Skill dari profil resminya (5725, November 2026), tanggal banner dari catatan versi 3.8 (5783) dan pengumuman banner fase 1 (5754),
// angka skill dari wiki komunitas (wutheringwaves.fandom.com, Lily/Combat, halaman senjata, Echo, dan bahannya).
// Build, rotasi, dan tim dari panduan pemain di Discord resmi, November dan Desember 2026 (versi 3.8), ditambah chat akhir Desember 2026. Hitungan kami sendiri ditandai di teksnya.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Lily di Wuthering Waves", "Lily in Wuthering Waves"),
  ket: n(
    "Lily adalah healer dan support untuk dua jenis tim: Unison dan Echo Skill. Tombolnya sedikit, tapi buff-nya baru penuh kalau Energy Regen-nya cukup dan kamu keluar di saat yang tepat. Halaman ini menjelaskan gilirannya langkah demi langkah, kenapa targetnya 260%, tim yang benar-benar cocok, dan senjata yang cukup.",
    "Lily is a healer and support for two kinds of team: Unison and Echo Skill. She has few buttons, but her buffs are only complete with enough Energy Regen and a well-timed exit. This page covers her turn step by step, why the target is 260%, the teams that really suit her, and which weapons are enough."
  ),
  baris: [
    b("Apakah Lily bisa didapat sekarang?", "Can you get Lily right now?", "Tidak. Banner-nya selesai 3 Desember 2026, dan tanggal kembalinya belum diumumkan.", "No. Her banner ended on 3 December 2026, and no return date has been announced.", {
      butir: [
        ["Banner-nya baru sekali: Bloom of Yesterday's Dreamsoil, 12 November sampai 3 Desember 2026, di versi 3.8.", "She has had one banner so far: Bloom of Yesterday's Dreamsoil, 12 November to 3 December 2026, in version 3.8."],
        ["Butuh penggantinya? Shorekeeper mengisi tempat yang sama di tim Hsin dan Sigrika, kalau kamu sudah punya. Dia juga sedang tidak punya banner.", "Need someone in her place? Shorekeeper fills the same spot on Hsin and Sigrika teams, if you already own her. She has no banner right now either."],
      ],
    }),
    b("Apakah dia layak ditarik saat kembali?", "Is she worth pulling when she returns?", "Tergantung DPS utamamu. WW Echoes sangat menyarankannya untuk pemain yang fokus ke tim Unison atau Echo Skill.", "It depends on your main DPS. WW Echoes highly recommends her to players who focus on Unison or Echo Skill teams.", {
      ikon: [["Hsin", "Suoming"], ["Sigrika", "Galbrena"], ["Shorekeeper"], []],
      butir: [
        ["Punya Hsin dan Suoming: ya. Di sini hampir semua buff-nya terpakai.", "You own Hsin and Suoming: yes. Nearly all of her buffs get used here."],
        ["Punya Sigrika atau Galbrena: ya, terutama kalau kamu kekurangan healer.", "You own Sigrika or Galbrena: yes, above all if you are short on healers."],
        ["Sudah punya Shorekeeper dan cuma perlu satu healer: tidak mendesak. Hasil keduanya hampir sama di tim Unison, menurut seorang pemain.", "You already own Shorekeeper and need only one healer: not urgent. One player says the two perform very closely on a Unison team."],
        ["Tidak punya DPS Unison atau Echo Skill: tidak mendesak, kecuali kamu kekurangan healer. Dua buff khususnya tidak akan terpakai.", "You have no Unison or Echo Skill DPS: not urgent, unless you are short on healers. Her two special buffs would go unused."],
      ],
    }),
    b("Siapa yang cocok memakai dia?", "Who should use her?", "Lihat DPS utamamu: memicu Unison Response, atau DMG-nya dihitung sebagai Echo Skill.", "Look at your main DPS: do they trigger Unison Response, or does their damage count as Echo Skill DMG?", {
      ikon: [["Hsin", "Jinhsi"], ["Sigrika"], ["Galbrena"], ["Qingxiao", "Hiyuki"]],
      butir: [
        ["Hsin atau Jinhsi, bersama Suoming: mendapat ATK dari sisi Unison.", "Hsin or Jinhsi, together with Suoming: they get ATK from her Unison side."],
        ["Sigrika: mendapat Crit. dari sisi Echo Skill.", "Sigrika: gets Crit. stats from her Echo Skill side."],
        ["Galbrena: juga cocok, tapi DMG-nya terbagi antara Heavy Attack dan Echo Skill, jadi manfaatnya lebih kecil.", "Galbrena: also fits, but her damage is split between Heavy Attack and Echo Skill, so she gains less."],
        ["DPS lain seperti Qingxiao atau Hiyuki: bisa, tapi Mornye atau Suisui lebih cocok untuk mereka.", "Other DPS such as Qingxiao or Hiyuki: possible, but Mornye or Suisui suits them better."],
      ],
    }),
    b("Cara kerjanya dalam satu kalimat", "How she works in one sentence", "Isi bar, tahan Basic Attack sampai serangan penutupnya keluar, pasang Resonance Liberation, lalu langsung ganti karakter.", "Fill her gauge, hold Basic Attack until the finisher comes out, use Resonance Liberation, then swap right away.", {
      pajang: ["Lily"],
      langkah: [
        ["Barnya bernama Dream Perfume, sampai 300. Basic Attack dan Resonance Skill mengisinya.", "The gauge is called Dream Perfume and holds up to 300. Basic Attacks and Resonance Skill fill it."],
        ["Saat penuh, tahan Basic Attack. Lily menarik musuh, menyembuhkan tim, dan mengisi Concerto Energy.", "When it is full, hold Basic Attack. Lily pulls in enemies, heals the team and builds Concerto Energy."],
        ["Serangan itu ditutup satu ledakan. Inilah yang membuka buff terbesarnya.", "That attack ends in one burst. This is what unlocks her biggest buff."],
        ["Pakai Resonance Liberation, lalu keluar dengan Outro Skill dalam 6 detik sesudah ledakan itu.", "Use Resonance Liberation, then leave with her Outro Skill within 6 seconds of that burst."],
      ],
    }),
    b("Rotasi mudah: giliran pertama", "The easy rotation: her first turn", "Dari kartu rolang untuk versi 3.8. Di rotasi dasar ini, Lily mulai duluan, sebelum DPS mana pun.", "From rolang's cards for version 3.8. In these basic rotations Lily goes first, before any DPS.", {
      langkah: [
        ["Basic Attack 3 kali.", "Basic Attack 3 times."],
        ["Resonance Skill.", "Resonance Skill."],
        ["Tahan Basic Attack sampai serangan penutupnya selesai.", "Hold Basic Attack until the finisher is done."],
        ["Echo Skill.", "Echo Skill."],
        ["Resonance Liberation, lalu langsung ganti karakter.", "Resonance Liberation, then swap at once."],
      ],
      foto: [v("lily-normal", "Basic Attack Lily", "Lily's Basic Attacks"), v("lily-forte", "Heavy Attack yang diperkuat, lalu serangan penutupnya", "Her empowered Heavy Attack, then the finisher")],
    }),
    b("Rotasi mudah: giliran berikutnya", "The easy rotation: every later turn", "Lebih singkat, karena Intro Skill-nya sudah mengisi sebagian bar.", "Shorter, because her Intro Skill already fills part of the gauge.", {
      langkah: [
        ["Masuk dengan Intro Skill dari teman yang Concerto Energy-nya penuh.", "Enter with Intro Skill, from a teammate with full Concerto Energy."],
        ["Basic Attack sekali. Dia langsung memakai serangan ketiga dari rangkaiannya.", "Basic Attack once. She goes straight to the third attack of her string."],
        ["Resonance Skill.", "Resonance Skill."],
        ["Tahan Basic Attack sampai serangan penutupnya selesai.", "Hold Basic Attack until the finisher is done."],
        ["Echo Skill, Resonance Liberation, lalu ganti karakter.", "Echo Skill, Resonance Liberation, then swap."],
      ],
      foto: [v("lily-eternal", "Eternal Bloom, Intro Skill yang diperkuat", "Eternal Bloom, her empowered Intro Skill")],
    }),
    b("Di mana Echo Skill dipakai?", "Where does Echo Skill go?", "Dua-duanya benar. WW Echoes memakainya paling awal bersama Resonance Skill, rolang memakainya sesudah serangan penutup.", "Both ways are fine. WW Echoes uses it first, along with Resonance Skill. rolang uses it after the finisher.", {
      butir: [
        ["Baru belajar? Pakai di awal. Jadi kamu tidak membuang waktu dari 6 detik sesudah serangan penutup.", "New to her? Use it at the start. That way you spend none of the 6 seconds after the finisher."],
        ["Formrender tidak memberi buff dari Echo Skill-nya. Tapi di tim Sigrika jangan sampai lupa: tiap Echo Skill dari tim memberi Sigrika 10 Soliskin Vitality, yang menaikkan DMG-nya.", "Formrender gives no buff from its Echo Skill. On a Sigrika team, though, do not skip it: each Echo Skill used by the team gives Sigrika 10 Soliskin Vitality, which raises her damage."],
        ["Pakai Fallacy of No Return? Jangan lupa. Echo Skill-nya menaikkan ATK tim 10% selama 20 detik.", "Using Fallacy of No Return? Do not forget it. Its Echo Skill raises the team's ATK by 10% for 20 seconds."],
      ],
    }),
    b("Cara tercepat mengisi Dream Perfume", "The fastest way to fill Dream Perfume", "Kamu butuh 300 untuk serangan utamanya. Dua tombol memberi sebagian besarnya.", "You need 300 for her main attack. Two buttons give you most of it.", {
      butir: [
        ["Resonance Skill: 130 sekaligus. Cooldown-nya 13 detik.", "Resonance Skill: 130 at once. Its cooldown is 13 seconds."],
        ["Eternal Bloom, Intro Skill sesudah Resonance Liberation: juga 130.", "Eternal Bloom, the Intro Skill after Resonance Liberation: also 130."],
        ["Basic Attack, serangan di udara, dan serangan balasan sesudah Dodge mengisi sisanya, asal kena musuh.", "Basic Attacks, mid-air attacks and the counter after a dodge fill the rest, as long as they hit."],
        ["Jadi di giliran kedua dan seterusnya, 260 dari 300 datang dari dua tombol itu saja.", "So from the second turn on, 260 of the 300 come from just those two buttons."],
      ],
    }),
    b("Apa yang terjadi selama kamu menahan tombolnya?", "What happens while you hold the button?", "Banyak hal sekaligus. Ini alasan Lily cuma perlu satu serangan besar per giliran.", "A lot at once. This is why Lily needs only one big attack per turn.", {
      butir: [
        ["Musuh di dekatnya terus tertarik ke tengah.", "Nearby enemies keep getting pulled to the centre."],
        ["Seluruh tim sembuh tiap detik selama 2 detik.", "The whole team is healed every second for 2 seconds."],
        ["Concerto Energy bertambah sampai 30.", "Concerto Energy goes up by as much as 30."],
        ["Bar kedua, Dreambell Chime, terisi sampai 300. Saat penuh, serangan penutupnya siap.", "A second gauge, Dreambell Chime, fills up to 300. When it is full, the finisher is ready."],
      ],
    }),
    b("Kenapa serangan penutupnya begitu penting?", "Why does the finisher matter so much?", "Karena tanpa serangan itu, Outro Skill tidak memberi Silvered Dream, buff untuk DPS utamamu.", "Because without it, her Outro Skill does not give Silvered Dream, the buff for your main DPS.", {
      butir: [
        ["Serangan penutup memberi Lily Sillage selama 6 detik. Outro Skill dalam waktu itu mengubahnya jadi Silvered Dream untuk tim, selama 30 detik.", "The finisher gives Lily Sillage for 6 seconds. Using her Outro Skill in that time turns it into Silvered Dream for the team, for 30 seconds."],
        ["Keluar sendiri di akhir Heavy Attack. Bar keduanya sudah penuh? Tekan atau tahan Basic Attack untuk mempercepatnya.", "It comes out by itself at the end of the Heavy Attack. Second gauge already full? Tap or hold Basic Attack to speed it up."],
        ["Kamu tidak bisa ganti karakter selama serangan penutup berjalan. Tunggu sampai selesai.", "You cannot swap while the finisher is running. Wait until it is done."],
        ["Silvered Dream cuma bisa dipicu sekali tiap 20 detik.", "Silvered Dream can only be triggered once every 20 seconds."],
      ],
    }),
    b("Jangan ganti karakter di tengah Heavy Attack", "Do not swap in the middle of her Heavy Attack", "Begitu kamu ganti karakter, serangannya berhenti. Serangan penutup dan Silvered Dream ikut hilang.", "The moment you swap, the attack stops. You lose the finisher, and Silvered Dream with it.", {
      butir: [
        ["Dreambell Chime yang belum terpakai berubah jadi Dream Perfume dengan jumlah yang sama, jadi tidak semuanya terbuang.", "Any unused Dreambell Chime turns into the same amount of Dream Perfume, so it is not all wasted."],
        ["Darurat? Lebih baik Dodge dengan Lily lalu isi lagi, daripada keluar tanpa buff.", "In trouble? It is better to dodge with Lily and fill up again than to leave without the buff."],
      ],
    }),
    b("Dua versi Heavy Attack", "Two versions of her Heavy Attack", "Namanya Woven Fairytale dan Woven Phantasm. Tiap Resonance Skill menukar yang satu dengan yang lain.", "They are called Woven Fairytale and Woven Phantasm. Each Resonance Skill swaps one for the other.", {
      butir: [
        ["Buff, heal, dan tarikannya sama. Total DMG-nya juga hampir sama, sekitar 497% di level 10.", "The buffs, healing and pull are the same. Their total damage is nearly equal too, about 497% at level 10."],
        ["Fairytale memecahnya jadi 20 pukulan, Phantasm jadi 23.", "Fairytale splits it into 20 hits, Phantasm into 23."],
        ["Jadi kamu tidak salah memakai yang mana pun. Versi awalnya Woven Fairytale, dan Resonance Skill pertama menukarnya jadi Woven Phantasm.", "So neither one is a mistake. She starts on Woven Fairytale, and the first Resonance Skill swaps it to Woven Phantasm."],
      ],
      foto: [v("lily-skill", "Resonance Skill menukar versi Heavy Attack-nya", "Resonance Skill swaps her Heavy Attack version")],
    }),
    b("Bar ungu atau kuning: tips lanjutan", "Purple or yellow gauge: an advanced tip", "rolang menyarankan versi ungu hampir di semua keadaan. Lihat warna barnya saat Lily masuk.", "rolang recommends the purple version in almost every case. Check the colour of the gauge when Lily comes in.", {
      butir: [
        ["Bar ungu: isi dengan Basic Attack saja, supaya versinya tidak tertukar.", "Purple gauge: fill it with Basic Attacks only, so the version does not change."],
        ["Bar kuning: pakai Resonance Skill seperti biasa. Versinya berubah jadi ungu.", "Yellow gauge: use Resonance Skill as usual. It changes to purple."],
        ["Belum hafal rotasinya? Abaikan dulu. Yang lebih penting adalah tidak kehilangan Silvered Dream.", "Still learning the rotation? Ignore this for now. Not losing Silvered Dream matters more."],
      ],
    }),
    b("Apa yang dilakukan Resonance Liberation?", "What does her Resonance Liberation do?", "Lily tertidur di Slumberland selama 50 detik, dan tetap ada di lapangan walau kamu ganti karakter.", "Lily falls asleep in Slumberland for 50 seconds, and stays on the field even after you swap.", {
      butir: [
        ["Karakter aktif sembuh tiap 3 detik.", "The active character is healed every 3 seconds."],
        ["Intro Skill teman menarik musuh di sekitarnya, sekali tiap 10 detik.", "A teammate's Intro Skill pulls in the enemies around her, once every 10 seconds."],
        ["Tiap Intro Skill teman menambah ATK seluruh tim. Tumpukannya bernama Dream Aroma, dan hanya bertahan selama 25 detik pertama.", "Every teammate's Intro Skill raises the whole team's ATK. These stacks are called Dream Aroma, and they last only for the first 25 seconds."],
        ["Intro Skill Lily berikutnya berubah jadi Eternal Bloom.", "Lily's next Intro Skill turns into Eternal Bloom."],
        ["Biayanya 175 Resonance Energy, dan cooldown-nya 25 detik.", "It costs 175 Resonance Energy and has a 25-second cooldown."],
      ],
      foto: [v("lily-liberation", "Into the Dream Cradle, pembuka Slumberland", "Into the Dream Cradle, which opens Slumberland")],
    }),
    b("Jangan bertarung terlalu jauh dari Lily", "Do not fight too far from Lily", "Slumberland selesai lebih cepat kalau karakter aktif terlalu jauh darinya.", "Slumberland ends early if the active character gets too far away from her.", {
      butir: [
        ["Pasang di dekat bos, bukan di tempat kamu menghindar.", "Place it close to the boss, not at the spot where you retreated."],
        ["Bosnya suka pindah? Tunggu sampai dia berhenti, baru pakai Resonance Liberation.", "Does the boss move around a lot? Wait until it stops, then use Resonance Liberation."],
      ],
    }),
    b("Lily bisa menyerang sambil tidur", "Lily can attack in her sleep", "Selama Lily masih di lapangan, gerakkan dia. Dreambind terus menyerang, dan menarik musuh tiap 5 detik.", "While Lily is still on the field, move her around. Dreambind keeps attacking, and pulls in enemies every 5 seconds.", {
      butir: [
        ["Serangannya berhenti 10 detik sesudah kamu berhenti bergerak, atau begitu kamu ganti karakter.", "The attacks stop 10 seconds after you stop moving, or as soon as you swap."],
        ["DMG-nya kecil. Di rotasi biasa, langsung ganti karakter saja.", "The damage is small. In a normal rotation, just swap straight away."],
        ["Mau bangun lebih awal? Tekan Resonance Liberation sekali lagi.", "Want to end it early? Press Resonance Liberation once more."],
      ],
    }),
    b("Apa yang didapat tim saat dia keluar?", "What does the team get when she leaves?", "Asal Concerto Energy-nya penuh, selalu 25% All DMG Amplification untuk seluruh tim, selama 30 detik. Sisanya mengikuti cara kamu keluar.", "With full Concerto Energy, always 25% All DMG Amplification for the whole team, for 30 seconds. The rest depends on how you leave.", {
      butir: [
        ["Sesudah serangan penutup: Silvered Dream selama 30 detik. Karakter aktif mendapat bonus Unison atau Echo Skill, dan tim lebih sulit diinterupsi.", "After the finisher: Silvered Dream for 30 seconds. The active character gets the Unison or Echo Skill bonus, and the team is harder to interrupt."],
        ["Sesudah Resonance Liberation: Dream Aroma mulai bertumpuk tiap kali teman masuk dengan Intro Skill.", "After Resonance Liberation: Dream Aroma starts stacking each time a teammate enters with their Intro Skill."],
        ["Semua angka di dua poin itu mengikuti Energy Regen Lily.", "Every number in those two points follows Lily's Energy Regen."],
      ],
      foto: [v("lily-outro", "Lily keluar dengan Outro Skill", "Lily leaves with her Outro Skill")],
    }),
    b("Bonus untuk tim Unison", "The bonus for Unison teams", "Yang bisa memicu Unison Response mendapat ATK, sesuai jumlah tumpukan Unison Boon di tim.", "Anyone who can trigger Unison Response gets ATK, based on how many Unison Boon stacks the team has.", {
      ikon: [["Hsin", "Suoming", "Jinhsi"], [], []],
      butir: [
        ["Yang bisa memicunya baru tiga: Hsin, Suoming, dan Jinhsi.", "Only three can trigger it so far: Hsin, Suoming and Jinhsi."],
        ["Tiap tumpuk memberi ATK sampai 7%, dan yang dihitung paling banyak 4. Jadi totalnya sampai 28%.", "Each stack gives up to 7% ATK, and at most 4 are counted. That makes up to 28% in total."],
        ["Lily sendiri tidak bisa memicu Unison. Kamu tetap butuh dua dari tiga karakter itu.", "Lily cannot trigger Unison herself. You still need two of those three characters."],
      ],
    }),
    b("Bonus untuk tim Echo Skill", "The bonus for Echo Skill teams", "Karakter aktif mendapat Crit. Rate sampai 10% dan Crit. DMG sampai 20%, tapi hanya untuk Echo Skill.", "The active character gets up to 10% Crit. Rate and 20% Crit. DMG, but only for Echo Skill DMG.", {
      ikon: [["Sigrika", "Galbrena"], ["Phrolova"], []],
      butir: [
        ["Serangan utama Sigrika dan sebagian serangan Galbrena dihitung sebagai Echo Skill DMG, jadi mereka ikut mendapatkannya.", "Sigrika's main attacks and some of Galbrena's count as Echo Skill DMG, so both of them benefit."],
        ["Phrolova juga memakai Echo Skill DMG, tapi banyak serangannya keluar saat dia di luar lapangan. Di sana bonus ini tidak jalan.", "Phrolova also deals Echo Skill DMG, but much of it happens while she is off the field. This bonus does not work there."],
        ["Crit. Rate Sigrika boleh sedikit lebih rendah kalau dia selalu bermain dengan Lily ber-Energy Regen 260%. Untuk Galbrena jangan, karena Heavy Attack-nya tidak ikut dibantu.", "Sigrika can run slightly less Crit. Rate if she always plays with a Lily at 260% Energy Regen. Do not do this on Galbrena, because her Heavy Attacks get no help."],
      ],
    }),
    b("Dream Aroma: ATK untuk seluruh tim", "Dream Aroma: ATK for the whole team", "Tiap Intro Skill teman dalam 25 detik memberi 1 tumpuk. Tiap tumpuk menaikkan ATK tim sampai 7%, paling banyak 4 tumpuk.", "Each teammate's Intro Skill within 25 seconds gives 1 stack. Each stack raises team ATK by up to 7%, with a limit of 4.", {
      ikon: [["Hsin", "Suoming"], ["Sigrika", "Qiuyuan"], ["Lily"]],
      butir: [
        ["Tim Unison: Suoming, Hsin, Suoming, Hsin. Empat Intro Skill, jadi ATK tim naik sampai 28%.", "Unison team: Suoming, Hsin, Suoming, Hsin. Four Intro Skills, so team ATK goes up by as much as 28%."],
        ["Tim Echo Skill: cuma dua Intro Skill per putaran, jadi sampai 14%.", "Echo Skill team: only two Intro Skills per cycle, so up to 14%."],
        ["Semua tumpukan hilang 25 detik sesudah Resonance Liberation, atau lebih cepat kalau Lily masuk lagi. Selesaikan giliran DPS utamamu sebelum itu.", "All stacks vanish 25 seconds after Resonance Liberation, or sooner if Lily comes back in. Finish your main DPS's turn before then."],
      ],
    }),
    b("Kenapa Energy Regen 260%?", "Why 260% Energy Regen?", "Buff-nya dihitung dari Energy Regen di atas 190%, dan berhenti naik di 260%.", "Her buffs are counted from Energy Regen above 190%, and stop growing at 260%.", {
      butir: [
        ["190% atau kurang: semua bonus ATK dan Crit. untuk tim bernilai 0%.", "190% or less: every ATK and Crit. bonus for the team is 0%."],
        ["225%: ATK 3,5% per tumpuk, Crit. Rate 5% dan Crit. DMG 10% untuk Echo Skill.", "225%: 3.5% ATK per stack, 5% Crit. Rate and 10% Crit. DMG for Echo Skill."],
        ["260%: ATK 7% per tumpuk, Crit. Rate 10% dan Crit. DMG 20%. Lebih dari ini tidak menambah apa pun.", "260%: 7% ATK per stack, 10% Crit. Rate and 20% Crit. DMG. Going higher adds nothing."],
        ["Yang tetap jalan di bawah 190%: 25% All DMG Amplification, heal, dan tarikannya.", "What still works below 190%: the 25% All DMG Amplification, her healing and her pull."],
      ],
    }),
    b("Dia tidak butuh Crit.", "She does not need Crit. stats", "Energy Regen juga mengisi Crit. untuk dua serangan terbesarnya: serangan penutup dan Eternal Bloom.", "Energy Regen also supplies the Crit. stats for her two biggest attacks: the finisher and Eternal Bloom.", {
      butir: [
        ["Tiap 1% Energy Regen di atas 100% memberi Crit. Rate 0,5% dan Crit. DMG 1% untuk dua serangan itu.", "Every 1% Energy Regen above 100% gives those two attacks 0.5% Crit. Rate and 1% Crit. DMG."],
        ["Di 260%, tambahannya Crit. Rate 80% dan Crit. DMG 160%.", "At 260%, that adds 80% Crit. Rate and 160% Crit. DMG."],
        ["Jadi simpan Echo dengan substat Crit. untuk DPS utamamu.", "So save Echoes with Crit. substats for your main DPS."],
      ],
    }),
    b("Kenapa Concerto Energy-nya cepat penuh?", "Why does her Concerto Energy fill so fast?", "Hampir tiap tombolnya memberi Concerto Energy. Ini hitungan kami dari angka skill di wiki komunitasnya.", "Nearly every button gives some. This is our own sum from the skill numbers on the community wiki.", {
      butir: [
        ["Resonance Skill 8, Heavy Attack 30, serangan penutup 25, Resonance Liberation 20. Totalnya 83.", "Resonance Skill 8, Heavy Attack 30, finisher 25, Resonance Liberation 20. That makes 83."],
        ["Lullaby atau Cadenza di Rank 1 menambah 8, jadi 91. Basic Attack menutup sisanya.", "Lullaby or Cadenza at Rank 1 adds 8, for 91. Basic Attacks cover the rest."],
        ["Dari giliran kedua, Eternal Bloom memberi 20 lagi. Sekarang 103, bahkan tanpa bantuan senjata.", "From the second turn on, Eternal Bloom gives another 20. Now it is 103, even without help from a weapon."],
        ["Sebagian angka ini dari Inherent Skill Woven Scent, yang aktif sekali tiap 20 detik. Buka skill itu lebih dulu.", "Part of this comes from her Inherent Skill Woven Scent, which works once every 20 seconds. Unlock that skill early."],
      ],
    }),
    b("Concerto Energy belum penuh di giliran pertama?", "Concerto Energy not full on her first turn?", "Giliran pertama memang yang paling ketat, karena dia masuk tanpa Intro Skill.", "Her first turn is the tightest one, because she enters without an Intro Skill.", {
      butir: [
        ["Jangan lewatkan 3 Basic Attack di awal, dan pastikan semuanya kena.", "Do not skip the 3 Basic Attacks at the start, and make sure they all land."],
        ["Biarkan Heavy Attack berjalan. Kalau dipotong, 30 Concerto Energy-nya tidak lengkap.", "Let the Heavy Attack run. If you cut it short, you do not get all 30 Concerto Energy."],
        ["Masih kurang? Tambah satu atau dua Basic Attack sebelum Resonance Liberation, asal kamu masih bisa keluar dalam 6 detik sesudah serangan penutup.", "Still short? Add one or two Basic Attacks before Resonance Liberation, as long as you can still leave within 6 seconds of the finisher."],
      ],
    }),
    b("Resonance Liberation belum siap?", "Resonance Liberation not ready?", "Biayanya 175, jadi Energy Regen yang rendah langsung terasa.", "It costs 175, so you notice low Energy Regen right away.", {
      butir: [
        ["Silvered Dream tetap bisa didapat, asal Concerto Energy penuh untuk Outro Skill.", "You can still get Silvered Dream, as long as Concerto Energy is full for her Outro Skill."],
        ["Kamu kekurangan 20 Concerto Energy, jadi tambah Basic Attack lebih dulu. Lalu tetap keluar dalam 6 detik sesudah serangan penutup.", "You are 20 Concerto Energy short, so add Basic Attacks first. Then still leave within 6 seconds of the finisher."],
        ["Yang juga hilang: Dream Aroma, heal dari Slumberland, dan Eternal Bloom di giliran berikutnya.", "You also miss Dream Aroma, the healing from Slumberland, and Eternal Bloom on her next turn."],
        ["Terjadi terus? Cek kedua Echo COST 3. Dua-duanya harus Energy Regen.", "Does it keep happening? Check both COST 3 Echoes. Each one should be Energy Regen."],
      ],
    }),
    b("Intro Skill: biasa dan Eternal Bloom", "Intro Skill: normal and Eternal Bloom", "Yang kuat cuma keluar kalau kamu memakai Resonance Liberation di giliran sebelumnya.", "The strong one only comes out if you used Resonance Liberation on her previous turn.", {
      butir: [
        ["First Bloom, versi biasa: serangan kecil, tanpa isi bar.", "First Bloom, the normal one: a small attack that fills no gauge."],
        ["Eternal Bloom: 130 Dream Perfume, dan 100 Dreambell Chime kalau kamu menahan Basic Attack dalam 8 detik. Serangan penutupnya jadi lebih cepat keluar.", "Eternal Bloom: 130 Dream Perfume, plus 100 Dreambell Chime if you hold Basic Attack within 8 seconds. That makes the finisher come sooner."],
        ["Keduanya menyambung ke serangan ketiga Basic Attack.", "Both lead into the third Basic Attack."],
        ["Eternal Bloom langsung mengakhiri Slumberland yang lama. Tidak apa-apa, karena kamu akan memasangnya lagi.", "Eternal Bloom ends the old Slumberland at once. That is fine, because you are about to place a new one."],
      ],
      foto: [v("lily-intro", "First Bloom, Intro Skill biasa", "First Bloom, her normal Intro Skill")],
    }),
    b("Seberapa besar heal-nya?", "How strong is her healing?", "Cukup untuk hampir semua konten, dan ukurannya mengikuti Max HP Lily. Contoh ini hitungan kami untuk 40.000 HP dan skill level 10, sebelum Healing Bonus.", "Enough for nearly all content, and it scales with Lily's Max HP. These examples are our own sums for 40,000 HP and level 10 skills, before Healing Bonus.", {
      butir: [
        ["Slumberland: 982 untuk karakter aktif, tiap 3 detik.", "Slumberland: 982 for the active character, every 3 seconds."],
        ["Heavy Attack: 631 tiap kali, untuk seluruh tim.", "Heavy Attack: 631 each time, for the whole team."],
        ["Sekali tiap 25 detik, heal Heavy Attack itu naik 400%, jadi 3.155 tiap kali. Kamu tidak perlu menekan apa pun untuk ini.", "Once every 25 seconds that Heavy Attack healing goes up by 400%, to 3,155 each time. You do not have to press anything for it."],
      ],
    }),
    b("Dia juga menyelamatkan teman yang hampir kalah", "She also saves teammates from defeat", "Semua ini dari Inherent Skill Flowers for You, dan bekerja sendiri.", "All of this comes from her Inherent Skill Flowers for You, and it works by itself.", {
      butir: [
        ["HP teman turun di bawah 50%: pulih 50% dari Max HP-nya, sekali tiap 120 detik. Syaratnya serangan penutup keluar dalam 60 detik terakhir.", "A teammate drops below 50% HP: they recover 50% of their Max HP, once every 120 seconds. The finisher must have come out within the last 60 seconds."],
        ["Teman kena pukulan mematikan: dia tidak kalah, dan mendapat Shield sebesar 10% Max HP Lily selama 10 detik. Sekali tiap 5 menit.", "A teammate takes a fatal hit: they survive and get a Shield worth 10% of Lily's Max HP for 10 seconds. Once every 5 minutes."],
        ["HP karakter aktif 50% atau lebih: DMG yang diterima berkurang 10%.", "The active character has 50% HP or more: they take 10% less DMG."],
        ["Dua poin terakhir kami ambil dari profil resminya dan panduan WW Echoes.", "The last two points are from her official profile and WW Echoes' guide."],
      ],
    }),
    b("Dia terus diinterupsi?", "Does she keep getting interrupted?", "Yang rawan adalah saat kamu menahan Basic Attack. Dia cuma terlindungi sebagian di sana.", "The risky part is while you hold Basic Attack. She is only partly protected there.", {
      butir: [
        ["Dream Shelter menahan pukulan pertama: dia kebal interupsi dan menerima DMG 60% lebih kecil, selama 1 detik.", "Dream Shelter takes the first hit: she cannot be interrupted and takes 60% less DMG, for 1 second."],
        ["Jadi jangan mulai tepat sebelum rangkaian serangan bos. Tunggu sampai rangkaiannya lewat.", "So do not start right before a boss's combo. Wait for the combo to pass."],
        ["Selama Slumberland, Lily kebal interupsi dan menerima DMG 50% lebih kecil.", "During Slumberland, Lily cannot be interrupted and takes 50% less DMG."],
        ["Resonance Chain pertama membuat Heavy Attack dan serangan penutupnya kebal interupsi penuh.", "Her first Resonance Chain node makes the Heavy Attack and the finisher fully immune to interruption."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Empat tim dari WW Echoes, versi 3.8. Lily yang mulai duluan di semuanya.", "Four teams from WW Echoes, version 3.8. Lily goes first on all of them.", {
      ikon: [["Hsin", "Suoming", "Lily"], ["Jinhsi", "Suoming", "Lily"], ["Sigrika", "Qiuyuan", "Lily"], ["Galbrena", "Qiuyuan", "Lily"]],
      butir: [
        ["Hsin, Suoming, Lily: Unison. Buff Lily paling banyak terpakai di sini.", "Hsin, Suoming, Lily: Unison. This is where most of Lily's buffs get used."],
        ["Jinhsi, Suoming, Lily: Unison tanpa Hsin.", "Jinhsi, Suoming, Lily: Unison without Hsin."],
        ["Sigrika, Qiuyuan, Lily: Echo Skill. Lucilla juga bisa di tempat Qiuyuan.", "Sigrika, Qiuyuan, Lily: Echo Skill. Lucilla also works in Qiuyuan's spot."],
        ["Galbrena, Qiuyuan, Lily: Echo Skill. Di sini pun Lucilla bisa dipakai.", "Galbrena, Qiuyuan, Lily: Echo Skill. Lucilla works here as well."],
      ],
    }),
    b("Urutan main dengan Hsin dan Suoming", "Turn order with Hsin and Suoming", "Dari WW Echoes, versi 3.8. Kedua temannya masing-masing masuk dua kali, jadi Dream Aroma bisa penuh.", "From WW Echoes, version 3.8. Both teammates come in twice, so Dream Aroma can reach its limit.", {
      pajang: ["Lily", "Suoming", "Hsin"],
      langkah: [
        ["Lily: rotasi mudah di atas.", "Lily: the easy rotation above."],
        ["Suoming: Intro Skill, Resonance Liberation, lalu langsung ganti.", "Suoming: Intro Skill, Resonance Liberation, then swap at once."],
        ["Hsin: Intro Skill, 2 Basic Attack, tahan Basic Attack, Resonance Liberation pertamanya, lalu langsung ganti.", "Hsin: Intro Skill, 2 Basic Attacks, hold Basic Attack, her first Resonance Liberation, then swap at once."],
        ["Suoming: Intro Skill, serang sampai barnya penuh, Resonance Skill yang diperkuat, lalu serangan penutupnya.", "Suoming: Intro Skill, attack until the gauge is full, empowered Resonance Skill, then the finisher."],
        ["Hsin: Intro Skill, 4 Basic Attack, tahan Basic Attack, Resonance Liberation keduanya.", "Hsin: Intro Skill, 4 Basic Attacks, hold Basic Attack, her second Resonance Liberation."],
        ["Kembali ke Lily dengan Intro Skill, lalu ulangi.", "Back to Lily with her Intro Skill, then repeat."],
      ],
    }),
    b("Hsin harus di mode Unison", "Hsin must be in Unison mode", "Hsin punya dua mode. Kalau dia di mode Electro Flare, sisi Unison milik Lily tidak berguna.", "Hsin has two modes. If she is in Electro Flare mode, Lily's Unison side does nothing.", {
      ikon: [["Hsin", "Suoming"], ["Hsin", "Rover", "Suisui"]],
      butir: [
        ["Bersama Suoming atau Jinhsi: mode Unison, dengan Lily.", "With Suoming or Jinhsi: Unison mode, with Lily."],
        ["Bersama Electro Rover: mode Electro Flare, dengan Suisui, Chisa, atau Buling. Lily bukan untuk tim ini.", "With Electro Rover: Electro Flare mode, with Suisui, Chisa or Buling. This is not a team for Lily."],
      ],
    }),
    b("Punya Hsin dan Lily, tapi belum punya Suoming?", "Own Hsin and Lily, but not Suoming?", "Ini pertanyaan yang muncul beberapa kali di chat resminya. Jawabannya tergantung Jinhsi.", "This came up several times in the official chat. The answer depends on Jinhsi.", {
      ikon: [["Jinhsi"], ["Hsin", "Rover"], ["Suoming"]],
      butir: [
        ["Punya Jinhsi: Hsin, Jinhsi, Lily bisa jalan. Giliran keduanya lebih rumit dan DMG-nya lebih rendah daripada dengan Suoming.", "You own Jinhsi: Hsin, Jinhsi, Lily works. The turns are trickier and the damage is lower than with Suoming."],
        ["Tidak punya Jinhsi: pindahkan Hsin ke tim Electro Flare, lalu pakai Lily di tim lain.", "You do not own Jinhsi: move Hsin to an Electro Flare team, and use Lily somewhere else."],
        ["Suoming juga belum punya tanggal kembali, jadi jangan membangun tim ini cuma dari tebakan.", "Suoming has no return date either, so do not plan this team around a guess."],
      ],
    }),
    b("Urutan main dengan Jinhsi dan Suoming", "Turn order with Jinhsi and Suoming", "Dari WW Echoes, versi 3.8. Suoming yang masuk dua kali, Jinhsi cukup sekali.", "From WW Echoes, version 3.8. Suoming comes in twice, Jinhsi only once.", {
      pajang: ["Lily", "Suoming", "Jinhsi"],
      langkah: [
        ["Lily: rotasi mudah di atas.", "Lily: the easy rotation above."],
        ["Suoming: Intro Skill, Resonance Liberation, lalu langsung ganti.", "Suoming: Intro Skill, Resonance Liberation, then swap at once."],
        ["Jinhsi: Intro Skill, Resonance Skill, Resonance Liberation, 3 Basic Attack, Resonance Skill, 1 Basic Attack, Resonance Skill.", "Jinhsi: Intro Skill, Resonance Skill, Resonance Liberation, 3 Basic Attacks, Resonance Skill, 1 Basic Attack, Resonance Skill."],
        ["Suoming: Intro Skill, serang sampai barnya penuh, Resonance Skill yang diperkuat, lalu serangan penutupnya.", "Suoming: Intro Skill, attack until the gauge is full, empowered Resonance Skill, then the finisher."],
        ["Kembali ke Lily, lalu ulangi.", "Back to Lily, then repeat."],
      ],
    }),
    b("Urutan main dengan Sigrika dan Qiuyuan", "Turn order with Sigrika and Qiuyuan", "Dari WW Echoes, versi 3.8. Tiap karakter cuma masuk sekali, jadi ini tim Lily yang paling mudah dipelajari.", "From WW Echoes, version 3.8. Each character comes in only once, which makes this Lily's easiest team to learn.", {
      pajang: ["Lily", "Qiuyuan", "Sigrika"],
      langkah: [
        ["Lily: rotasi mudah di atas.", "Lily: the easy rotation above."],
        ["Qiuyuan: Intro Skill, Echo Skill, Resonance Liberation, tahan Resonance Skill, 2 Basic Attack, lalu tahan Basic Attack sampai ketiga Heavy Attack-nya selesai.", "Qiuyuan: Intro Skill, Echo Skill, Resonance Liberation, hold Resonance Skill, 2 Basic Attacks, then hold Basic Attack until all three Heavy Attacks are done."],
        ["Sigrika: Intro Skill, 3 Basic Attack, Basic Attack yang diperkuat, Echo Skill, tahan Basic Attack.", "Sigrika: Intro Skill, 3 Basic Attacks, empowered Basic Attack, Echo Skill, hold Basic Attack."],
        ["Masih Sigrika: Resonance Liberation, 3 Basic Attack, Basic Attack yang diperkuat, tahan Basic Attack, lalu tahan Resonance Skill.", "Still Sigrika: Resonance Liberation, 3 Basic Attacks, empowered Basic Attack, hold Basic Attack, then hold Resonance Skill."],
        ["Jangan menekan atau bergerak selama serangan terakhir Sigrika. Kalau terpotong, DMG-nya turun jauh, kata rolang.", "Do not press anything or move during Sigrika's last attack. If it gets cut, the damage drops sharply, says rolang."],
      ],
    }),
    b("Lucilla atau Qiuyuan di tim Echo Skill?", "Lucilla or Qiuyuan on an Echo Skill team?", "Dua-duanya disarankan WW Echoes. Pakai yang sudah kamu punya.", "WW Echoes recommends both. Use whichever you already own.", {
      ikon: [["Qiuyuan"], ["Lucilla"]],
      butir: [
        ["Qiuyuan: menaikkan Echo Skill DMG dan Crit. DMG untuk DPS utamamu, dan gilirannya sederhana.", "Qiuyuan: raises Echo Skill DMG and Crit. DMG for your main DPS, and his turn is simple."],
        ["Lucilla: menaikkan Crit. DMG Echo Skill dan Echo Skill DMG, sebagian untuk seluruh tim. Gilirannya: Intro Skill, tahan Resonance Skill, Resonance Liberation, lalu Basic Attack sampai Letting It Go.", "Lucilla: raises Echo Skill Crit. DMG and Echo Skill DMG, partly for the whole team. Her turn: Intro Skill, hold Resonance Skill, Resonance Liberation, then Basic Attacks until Letting It Go."],
      ],
    }),
    b("Urutan main dengan Galbrena", "Turn order with Galbrena", "Dari WW Echoes, versi 3.8. Giliran Lily dan Qiuyuan sama dengan tim Sigrika.", "From WW Echoes, version 3.8. Lily's and Qiuyuan's turns are the same as on the Sigrika team.", {
      pajang: ["Lily", "Qiuyuan", "Galbrena"],
      langkah: [
        ["Galbrena: Intro Skill, Resonance Skill, Echo Skill, 3 Heavy Attack, Dodge.", "Galbrena: Intro Skill, Resonance Skill, Echo Skill, 3 Heavy Attacks, Dodge."],
        ["Resonance Skill, Resonance Liberation, lalu Basic Attack sampai Resonance Skill khususnya terbuka. Pakai skill itu.", "Resonance Skill, Resonance Liberation, then Basic Attacks until her special Resonance Skill opens up. Use that skill."],
        ["4 Basic Attack yang diperkuat, Dodge, lalu 3 lagi.", "4 empowered Basic Attacks, Dodge, then 3 more."],
        ["Kembali ke Lily, lalu ulangi.", "Back to Lily, then repeat."],
      ],
    }),
    b("Boleh dipakai sebagai healer biasa?", "Can she be a general healer?", "Boleh. Haruyuki Noheka menyebutnya support umum yang bagus, terutama dengan Rejuvenating Glow dan Fallacy of No Return.", "Yes. Haruyuki Noheka calls her a good general support, especially with Rejuvenating Glow and Fallacy of No Return.", {
      ikon: [["Hiyuki", "Lucilla", "Lily"], ["Jingran", "Iuno", "Lily"], []],
      butir: [
        ["Hiyuki, Lucilla, Lily: kalau Suisui dan Chisa belum ada atau sedang dipakai.", "Hiyuki, Lucilla, Lily: if Suisui and Chisa are missing or busy elsewhere."],
        ["Jingran, Iuno, Lily: kalau Shorekeeper sedang dipakai tim lain.", "Jingran, Iuno, Lily: if another team is using Shorekeeper."],
        ["Yang tetap didapat tim mana pun: semua DMG 25%, ATK dari Dream Aroma, heal, dan tarikan musuh.", "What any team still gets: 25% to all DMG, ATK from Dream Aroma, healing, and the enemy pull."],
      ],
    }),
    b("Lily atau Shorekeeper?", "Lily or Shorekeeper?", "Di tim Hsin dan Sigrika, pemain di chat resminya menilai keduanya hampir setara.", "On Hsin and Sigrika teams, players in the official chat rate the two nearly equal.", {
      ikon: [["Lily"], ["Shorekeeper"], []],
      butir: [
        ["Lily: semua DMG 25%, ATK untuk tim, dan menarik musuh. Paling pas kalau DPS utamamu sudah punya cukup Crit. Rate.", "Lily: 25% to all DMG, ATK for the team, and a pull. Best when your main DPS already has enough Crit. Rate."],
        ["Shorekeeper: semua DMG 15%, ditambah Crit. untuk tim apa saja. Lebih mudah dipindah ke tim lain.", "Shorekeeper: 15% to all DMG, plus Crit. stats for any team. Easier to move between teams."],
        ["Punya keduanya? Beri Lily ke tim Unison atau Echo Skill, supaya Shorekeeper bebas untuk tim lain.", "Own both? Give Lily to the Unison or Echo Skill team, so Shorekeeper is free for another."],
      ],
    }),
    b("Lily, Suisui, atau Mornye?", "Lily, Suisui or Mornye?", "Ketiganya memberi semua DMG 25%. Yang membedakan adalah jenis tim yang mereka bantu.", "All three give 25% to all DMG. What sets them apart is the kind of team they help.", {
      ikon: [["Lily"], ["Suisui"], ["Mornye"]],
      butir: [
        ["Lily: Unison dan Echo Skill.", "Lily: Unison and Echo Skill."],
        ["Suisui: Negative Status, misalnya Hiyuki dan Yangyang: Xuanling.", "Suisui: Negative Status, for example Hiyuki and Yangyang: Xuanling."],
        ["Mornye: tim Tune, misalnya Aemeath dan Qingxiao. Banner-nya berjalan sampai 14 Januari 2027.", "Mornye: Tune teams, for example Aemeath and Qingxiao. Her banner runs until 14 January 2027."],
      ],
    }),
    b("Senjata khasnya: Lullaby", "Her signature weapon: Lullaby", "Senjata terbaiknya, dengan Energy Regen 77% di level 90. Angka di bawah untuk Rank 1.", "Her best weapon, with 77% Energy Regen at level 90. The numbers below are for Rank 1.", {
      butir: [
        ["HP naik 12%, dan Resonance Liberation memberi 8 Concerto Energy, sekali tiap 20 detik.", "12% HP, and Resonance Liberation gives 8 Concerto Energy, once every 20 seconds."],
        ["Tim Unison: sesudah Heavy Attack Lily menyembuhkan, teman yang mendapat Unison atau memicu Unison Response mendapat ATK 16% selama 30 detik.", "Unison teams: after Lily heals with her Heavy Attack, a teammate who gains Unison or triggers Unison Response gets 16% ATK for 30 seconds."],
        ["Tim Echo Skill: karakter aktif mendapat Echo Skill DMG 24% selama 30 detik.", "Echo Skill teams: the active character gets 24% Echo Skill DMG for 30 seconds."],
      ],
      foto: [senjata("Lullaby", "Lullaby, Pistols 5★", "Lullaby, 5★ Pistols")],
    }),
    b("Senjata lain: Cadenza sudah cukup", "Other weapons: Cadenza is enough", "Pemain yang menjawab di chat resminya memilih Cadenza, bahkan di atas senjata 5★ dari kotak pilihan.", "Players who answered in the official chat pick Cadenza, even over a 5★ weapon from the selector box.", {
      ikon: [["Cadenza"], ["Static Mist"], []],
      butir: [
        ["Cadenza, 4★: Energy Regen 51,8% di level 90, dan Resonance Skill memberi 8 Concerto Energy tiap 20 detik di Rank 1.", "Cadenza, 4★: 51.8% Energy Regen at level 90, and Resonance Skill gives 8 Concerto Energy every 20 seconds at Rank 1."],
        ["Static Mist, 5★: stat utamanya Crit. Rate, yang hampir tidak berguna untuk Lily. Energy Regen cuma 12,8%, tapi DPS berikutnya mendapat ATK 10% selama 14 detik.", "Static Mist, 5★: its main stat is Crit. Rate, which does almost nothing for Lily. It has just 12.8% Energy Regen, but the next DPS gets 10% ATK for 14 seconds."],
        ["Cuma Lullaby dan Cadenza yang stat utamanya Energy Regen. Dengan Pistols lain, kekurangannya harus dari substat Echo.", "Only Lullaby and Cadenza have Energy Regen as their main stat. With any other Pistols, Echo substats have to make up the difference."],
      ],
    }),
    b("Perlu senjata khasnya?", "Do you need her signature?", "Tidak wajib. WW Echoes menyarankannya kalau kamu punya cukup Astrite, dan menempatkannya di atas Resonance Chain pertama.", "It is not required. WW Echoes recommends it if you can afford it, and ranks it above her first Resonance Chain node.", {
      ikon: [["Hsin", "Sigrika"], ["Lullaby"], []],
      butir: [
        ["Dahulukan senjata khas DPS utamamu.", "Get your main DPS's signature first."],
        ["Lullaby menghemat sekitar 25% Energy Regen dari substat dibanding Cadenza, dan memberi buff yang tidak dimiliki senjata lain.", "Lullaby saves you about 25% Energy Regen from substats compared with Cadenza, and gives a buff no other weapon has."],
        ["Lullaby keluar bersama banner Lily, jadi sekarang belum bisa didapat.", "Lullaby comes with Lily's banner, so you cannot get it right now."],
      ],
    }),
    b("Dari mana Cadenza dan Static Mist?", "Where do Cadenza and Static Mist come from?", "Keduanya bisa didapat tanpa menunggu banner Lily.", "You can get both without waiting for Lily's banner.", {
      pajang: ["Cadenza", "Static Mist"],
      butir: [
        ["Cadenza: dari hampir semua banner, termasuk banner standar. Datangnya tergantung keberuntungan.", "Cadenza: from nearly every banner, including the standard ones. Getting it is a matter of luck."],
        ["Static Mist: dari banner senjata standar, dan di sana kamu memilih sendiri senjata 5★-nya.", "Static Mist: from the standard weapon banner, where you choose the 5★ weapon yourself."],
      ],
    }),
    b("Set Echo utama", "Main Echo set", "Flower of Tinged Yearning ×5 dengan Formrender di slot utama. WW Echoes dan Haruyuki Noheka sama-sama menyarankannya.", "Flower of Tinged Yearning ×5 with Formrender in the main slot. WW Echoes and Haruyuki Noheka both recommend it.", {
      ikon: [["Flower of Tinged Yearning"], [], ["Formrender"], ["Thousand-Puppet Pavilion", "Skywatch Lancer"]],
      butir: [
        ["2 potong: Healing Bonus 10%. 5 potong: menyembuhkan teman menaikkan ATK tim 10% selama 30 detik.", "2 pieces: 10% Healing Bonus. 5 pieces: healing a teammate raises team ATK by 10% for 30 seconds."],
        ["Selama itu, teman yang mendapat Unison atau memicu Unison Response mendapat ATK 15% lagi.", "During that time, a teammate who gains Unison or triggers Unison Response gets another 15% ATK."],
        ["Formrender di slot utama memberi Energy Regen 10%. Echo ini COST 3, bukan COST 4.", "Formrender in the main slot gives 10% Energy Regen. This Echo is COST 3, not COST 4."],
        ["Sisanya: Thousand-Puppet Pavilion untuk COST 4, Skywatch Lancer untuk COST 3, dan dua Kernel Puppet yang berbeda untuk COST 1.", "The rest: Thousand-Puppet Pavilion for COST 4, Skywatch Lancer for COST 3, and two different Kernel Puppets for COST 1."],
      ],
    }),
    b("Echo sementara, atau untuk tim lain", "Echoes to start with, or for other teams", "Rejuvenating Glow ×5 dengan Fallacy of No Return. Di luar tim Unison, set ini malah memberi ATK lebih besar.", "Rejuvenating Glow ×5 with Fallacy of No Return. Outside Unison teams, this set actually gives more ATK.", {
      ikon: [["Rejuvenating Glow"], ["Flower of Tinged Yearning"], ["Fallacy of No Return"]],
      butir: [
        ["Menyembuhkan teman menaikkan ATK tim 15% selama 30 detik. Tidak ada syarat Unison.", "Healing a teammate raises team ATK by 15% for 30 seconds. There is no Unison condition."],
        ["Flower of Tinged Yearning memberi 10%, tapi jadi 25% untuk pemakai Unison selama 30 detik penuh. Di tim Unison, set itu yang lebih baik.", "Flower of Tinged Yearning gives 10%, but 25% for Unison users for the full 30 seconds. On a Unison team, that set is better."],
        ["Echo Skill Fallacy of No Return menambah ATK tim 10% dan Energy Regen Lily 10%, tapi cuma 20 detik. Jadi kejar 260% dari substat.", "The Echo Skill of Fallacy of No Return adds 10% team ATK and 10% Energy Regen for Lily, but only for 20 seconds. So get to 260% with substats."],
      ],
    }),
    b("Stat Echo", "Echo stats", "Pola COST 4, 3, 3, 1, 1. Stat utamanya sama di kedua panduan.", "COST pattern 4, 3, 3, 1, 1. Both guides agree on the main stats.", {
      butir: [
        ["COST 4: Healing Bonus.", "COST 4: Healing Bonus."],
        ["COST 3: dua-duanya Energy Regen.", "COST 3: Energy Regen on both."],
        ["COST 1: dua-duanya HP%.", "COST 1: HP% on both."],
        ["Substat menurut WW Echoes: Energy Regen sampai 260%, lalu HP%, lalu HP. Haruyuki Noheka menaruh HP% lebih dulu.", "Substats according to WW Echoes: Energy Regen up to 260%, then HP%, then flat HP. Haruyuki Noheka puts HP% first."],
      ],
    }),
    b("Cara mencapai Energy Regen 260%", "How to reach 260% Energy Regen", "Hitungannya dengan dua Echo COST 3 Energy Regen dan Formrender di slot utama. Semua senjata di level 90.", "These sums assume two Energy Regen COST 3 Echoes and Formrender in the main slot. All weapons are at level 90.", {
      ikon: [["Lullaby"], ["Cadenza"], ["Static Mist"], []],
      butir: [
        ["Lullaby: 100% dasar, 77% senjata, 60% dari COST 3, 10% dari Formrender. Totalnya 247%, jadi kurang 13% dari substat.", "Lullaby: 100% base, 77% weapon, 60% from COST 3, 10% from Formrender. That is 247%, so you need 13% from substats."],
        ["Cadenza: 221,8%, jadi kurang 38,2%.", "Cadenza: 221.8%, so you need 38.2%."],
        ["Static Mist: 182,8%. Ini masih di bawah 190%, jadi tanpa substat, semua bonus ATK dan Crit. untuk tim kosong.", "Static Mist: 182.8%. That is still below 190%, so without substats every ATK and Crit. bonus for the team is empty."],
        ["Belum sampai? Tiap 1% di atas 190% tetap menambah buff. Pakai saja dulu.", "Not there yet? Every 1% above 190% still adds to her buffs. Start using her anyway."],
      ],
    }),
    b("Target stat", "Stat targets", "Cuma dua angka yang penting: Energy Regen 260% dan HP 40.000.", "Only two numbers matter: 260% Energy Regen and 40,000 HP.", {
      butir: [
        ["Energy Regen dulu. Ini menentukan buff untuk seluruh tim.", "Energy Regen first. It decides the buffs for the whole team."],
        ["HP menentukan heal dan DMG Lily sendiri. Kata WW Echoes, tanpa substat kamu sudah punya sekitar 32.900 dengan Lullaby.", "HP decides her healing and her own damage. WW Echoes puts it at about 32,900 with Lullaby before any substats."],
        ["Haruyuki Noheka juga menulis Crit. Rate 40% dan Crit. DMG 160%. Anggap itu bonus, bukan syarat.", "Haruyuki Noheka also lists 40% Crit. Rate and 160% Crit. DMG. Treat those as a bonus, not a requirement."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Buff untuk tim tidak naik dari level skill, jadi ini tidak mendesak. Yang naik cuma heal dan DMG Lily.", "Her team buffs do not grow with skill levels, so there is no rush. Only her healing and damage go up.", {
      langkah: [
        ["Buka kedua Inherent Skill dulu. Concerto Energy tambahan dan penyelamat temannya ada di sana.", "Unlock both Inherent Skills first. Her extra Concerto Energy and the teammate save are there."],
        ["Forte Circuit dan Resonance Liberation ke 10. Keduanya sumber heal-nya.", "Forte Circuit and Resonance Liberation to 10. These two are where her healing comes from."],
        ["Intro Skill ke 8, menurut WW Echoes. Haruyuki Noheka menaikkannya sampai 10.", "Intro Skill to 8, according to WW Echoes. Haruyuki Noheka takes it to 10."],
        ["Normal Attack cukup 5 atau 6. Resonance Skill cukup 5 menurut WW Echoes, sedangkan Haruyuki Noheka menaikkannya sampai 8.", "Normal Attack can stay at 5 or 6. WW Echoes leaves Resonance Skill at 5, while Haruyuki Noheka takes it to 8."],
      ],
    }),
    b("Resonance Chain", "Resonance Chain", "Tanpa Resonance Chain dia sudah berfungsi penuh. Kalau mau lebih, yang kedua adalah titik berhenti yang bagus.", "She works fully without any nodes. If you want more, the second is a good place to stop.", {
      butir: [
        ["Pertama: Heavy Attack dan serangan penutupnya kebal interupsi, dan tiap Intro Skill teman memberi 2 Dream Aroma. Tim Echo Skill jadi bisa mencapai 4.", "First: her Heavy Attack and finisher cannot be interrupted, and each teammate's Intro Skill gives 2 Dream Aroma. Echo Skill teams can now reach 4."],
        ["Kedua: tiap Dream Aroma juga memberi Crit. Rate 2% dan Crit. DMG 6%.", "Second: each Dream Aroma also gives 2% Crit. Rate and 6% Crit. DMG."],
        ["Ketiga: 170 Dream Perfume saat masuk pertarungan dan sesudah Eternal Bloom, 10 Concerto Energy dari Resonance Liberation, dan Dreambell Chime terisi lebih cepat.", "Third: 170 Dream Perfume when a fight starts and after Eternal Bloom, 10 Concerto Energy from Resonance Liberation, and Dreambell Chime fills faster."],
        ["Keempat: heal Slumberland naik 30%.", "Fourth: Slumberland heals 30% more."],
        ["Kelima: jangkauan tarikan dari Intro Skill teman naik 50%.", "Fifth: the pull from teammates' Intro Skills reaches 50% further."],
        ["Keenam: DMG serangan penutup naik 100%, dan Eternal Bloom 700%.", "Sixth: the finisher deals 100% more DMG, and Eternal Bloom 700% more."],
      ],
    }),
    b("Kelebihan dan kekurangannya", "Her strengths and weaknesses", "Ringkasan dari panduan dan chat pemain.", "A summary from player guides and chat.", {
      butir: [
        ["Kelebihan: gilirannya sederhana, heal-nya stabil, dan dia melindungi tim dengan beberapa cara sekaligus.", "Strength: her turn is simple, her healing is steady, and she protects the team in several ways at once."],
        ["Kelebihan: menarik musuh, baik dari Heavy Attack maupun lewat Intro Skill teman.", "Strength: she groups enemies, both with her Heavy Attack and through teammates' Intro Skills."],
        ["Kekurangan: dua buff khususnya cuma untuk sedikit DPS, dan semuanya butuh Energy Regen tinggi.", "Weakness: her two special buffs suit only a few DPS, and all of it needs high Energy Regen."],
        ["Kekurangan: dia tidak bisa ganti karakter di tengah serangan utamanya.", "Weakness: she cannot swap out in the middle of her main attack."],
      ],
    }),
    b("Cocok untuk Endstate Matrix?", "Is she good in Endstate Matrix?", "Ya, kalau timmu Unison atau Echo Skill. Di fase 4.0 dia punya 2 Vigor, jadi bisa masuk ke dua tim.", "Yes, if your team is Unison or Echo Skill. In the 4.0 phase she has 2 Vigor, so she can join two teams.", {
      ikon: [["Hsin", "Suoming"], ["Sigrika", "Qiuyuan"], []],
      butir: [
        ["Hsin dan Suoming: simpan untuk Suhsin the Inevitable. Unison menghilangkan pertahanannya.", "Hsin and Suoming: save them for Suhsin the Inevitable. Unison strips its resistance."],
        ["Sigrika dan Qiuyuan: pilih Power Circuit Echo Skill, yang menaikkan Echo Skill 65%.", "Sigrika and Qiuyuan: pick the Echo Skill Power Circuit, which raises Echo Skill by 65%."],
        ["Contoh skor dan musuh lain ada di halaman Endstate Matrix.", "Sample scores and the other enemies are on the Endstate Matrix page."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Buff-nya terasa tidak ada? Cek lima hal ini dulu.", "Does it feel like she gives no buffs? Check these five things first.", {
      butir: [
        ["Energy Regen-nya belum lewat 190%.", "Her Energy Regen has not passed 190%."],
        ["Keluar sebelum serangan penutup, jadi tidak ada Silvered Dream.", "Leaving before the finisher, so there is no Silvered Dream."],
        ["Terlalu lama di lapangan. Lewat 6 detik sesudah serangan penutup, Sillage hilang.", "Staying too long. More than 6 seconds after the finisher, Sillage is gone."],
        ["Kembali ke Lily di tengah giliran DPS. Dream Aroma langsung habis.", "Coming back to Lily in the middle of a DPS turn. Dream Aroma is removed at once."],
        ["Ganti karakter tanpa Concerto Energy penuh, jadi teman masuk tanpa Intro Skill.", "Swapping without full Concerto Energy, so the teammate enters without an Intro Skill."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Kamu bisa mencicilnya sebelum banner-nya kembali.", "For level 1 to 90 and every skill to 10. You can collect these before her banner returns.", {
      ikon: "teks",
      butir: [
        ["Level: Suncoveter's Reach ×46 dan Reverie Lily ×60.", "Levels: Suncoveter's Reach ×46 and Reverie Lily ×60."],
        ["Skill: Gold in Memory ×26, dari bos mingguan.", "Skills: Gold in Memory ×26, from a weekly boss."],
        ["Exoswarm Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Exoswarm Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Combustor untuk skill: Incomplete ×25, Aftertune ×28, Remnant ×55, Reverb ×67.", "Combustor for skills: Incomplete ×25, Aftertune ×28, Remnant ×55, Reverb ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm her materials", "Hampir semuanya ada di Roya Frostlands. Cuma bunganya yang harus dicari di Mengzhou.", "Nearly everything is in the Roya Frostlands. Only the flower has to come from Mengzhou.", {
      ikon: "teks",
      butir: [
        ["Suncoveter's Reach: bos Hyvatia di Starward Riseway, tenggara Roya Frostlands.", "Suncoveter's Reach: the boss Hyvatia in Starward Riseway, in the southeast of the Roya Frostlands."],
        ["Gold in Memory: bos mingguan Sigillum di Gate of the Lost Star.", "Gold in Memory: the weekly boss Sigillum at the Gate of the Lost Star."],
        ["Reverie Lily: rute WW Echoes di Southern Yuan Hills memberi 45. Huaxu Apothecary di Xuanfang Hold menjual 15 tiap minggu, masing-masing 3.000 Shell Credit. Digabung, pas 60.", "Reverie Lily: WW Echoes' route in Southern Yuan Hills yields 45. Huaxu Apothecary in Xuanfang Hold sells 15 each week, at 3,000 Shell Credits apiece. Together that is exactly 60."],
        ["Exoswarm Core: musuh Exoswarm di sekitar Spacetrek Observatory dan Golden Spiral.", "Exoswarm Core: Exoswarm enemies around Spacetrek Observatory and Golden Spiral."],
        ["Combustor: Forgery Challenge Lesson in Embers, atau Ashen Chasm di Southern Yuan Hills.", "Combustor: the Forgery Challenge Lesson in Embers, or Ashen Chasm in Southern Yuan Hills."],
      ],
    }),
    b("Tempat mencari Echo-nya", "Where to farm her Echoes", "Dua dari satu tempat yang sama, satu lagi dari bos mingguan.", "Two come from the same place, and one from a weekly boss.", {
      ikon: [["Formrender", "Skywatch Lancer"], ["Thousand-Puppet Pavilion"]],
      butir: [
        ["Formrender dan Skywatch Lancer: Simulacrum Nexus of Mengzhou.", "Formrender and Skywatch Lancer: the Simulacrum Nexus of Mengzhou."],
        ["Thousand-Puppet Pavilion: bos mingguan di Court of Shackled Souls, Eastern Xuan Peaks. Suisui memakai Echo yang sama, tapi dengan set berbeda.", "Thousand-Puppet Pavilion: the weekly boss in the Court of Shackled Souls, Eastern Xuan Peaks. Suisui uses the same Echo, but with a different set."],
      ],
    }),
  ],
};

export const lily = halaman("lily", "Lily", isi, {
  judul: n("Lily di Wuthering Waves", "Wuthering Waves Lily Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Rotasi mudah, Energy Regen 260%, tim Unison dan Echo", "The easy rotation, 260% Energy Regen, Unison and Echo teams"),
  ringkas: n("Satu serangan besar per giliran, Energy Regen 260%, lalu tim Unison atau Echo Skill yang tepat.", "One big attack per turn, 260% Energy Regen, then the right Unison or Echo Skill team."),
  utama: { posisi: "50% 30%", id: "Lily, Spectro 5★, rilis di versi 3.8", en: "Lily, 5★ Spectro, from Version 3.8" },
  fakta: [
    [n("Peran", "Role"), n("Healer dan support Unison atau Echo Skill", "Healer and support for Unison or Echo Skill teams")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Spectro, Pistols", "Spectro, Pistols")],
    [n("Buff utama", "Main buff"), n("25% All DMG Amplification untuk tim, 30 detik", "25% All DMG Amplification for the team, 30 seconds")],
    [n("Senjata", "Weapon"), n("Lullaby. Gantinya Cadenza", "Lullaby. Cadenza as the substitute")],
    [n("Echo", "Echoes"), n("Flower of Tinged Yearning ×5 dengan Formrender", "Flower of Tinged Yearning ×5 with Formrender")],
    [n("Target", "Targets"), n("Energy Regen 260%, lalu HP 40.000", "260% Energy Regen, then 40,000 HP")],
    [n("Tim terbaik", "Best team"), n("Hsin dan Suoming, atau Sigrika dan Qiuyuan", "Hsin and Suoming, or Sigrika and Qiuyuan")],
    [n("Banner", "Banner"), n("Terakhir sampai 3 Desember 2026. Belum ada tanggal kembali", "Last one ended on 3 December 2026. No return date yet")],
  ],
});
