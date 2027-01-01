// Wuthering Waves: halaman topik Endstate Matrix: Nightmare's End (/panduan/endstate-matrix/), fase pertama (versi 4.0).
// Syarat, zona, jadwal, hadiah, dan Computational Support dari gambar pengumuman resmi 5956. Syarat Astrite, title, dan bonus tiap musuh dari ringkasan WiseSam (31 Des 2026).
// Vigor, tanda panah, tugas Encrypted Data, dan contoh skor dibaca dari layar game yang dibagikan pemain. Aturan Echo dan Demo Resonators dari panduan JesusXGR untuk versi 3.5.
// Ganti fase (versi 4.1): musuh, Power Circuit, Resonator ber-Vigor 2, dan jadwalnya perlu ditulis ulang.
import { b, halaman, layar, n, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Cara menyelesaikan Endstate Matrix 4.0", "How to clear Endstate Matrix 4.0"),
  ket: n(
    "Endstate Matrix: Nightmare's End adalah mode tempur sulit dengan hadiah Astrite ×400 tiap fase. Halaman ini menjelaskan berapa tim yang kamu butuhkan, siapa yang cocok melawan tiap musuh, Power Circuit mana yang dipilih, dan cara membuka skin senjatanya.",
    "Endstate Matrix: Nightmare's End is a hard combat mode worth Astrite ×400 each phase. This page explains how many teams you need, who to use against each enemy, which Power Circuit to pick, and how to unlock the weapon skin."
  ),
  baris: [
    b("Cara membuka Endstate Matrix", "How to unlock Endstate Matrix", "Kamu perlu membuktikan diri dulu di dua mode lain. Cukup sekali untuk tiap syarat.", "You have to prove yourself in two other modes first. Once is enough for each requirement.", {
      langkah: [
        ["Kumpulkan 24 Crest dalam satu fase Hazard Zone di Tower of Adversity.", "Earn 24 Crests in one phase of the Hazard Zone in Tower of Adversity."],
        ["Capai 3.500 poin dalam satu fase Respawning Waters: Torrents di Whimpering Wastes, sejak versi 3.2.", "Reach 3,500 points in one phase of Respawning Waters: Torrents in Whimpering Wastes, any time since version 3.2."],
      ],
    }),
    b("Jadwal fase dan siklusnya", "Phases and the cycle", "Fase pertama mulai 29 Desember 2026 pukul 04.00 waktu server, dan berakhir sebelum maintenance versi 4.1.", "Phase one started on 29 December 2026 at 04:00 server time, and ends before the version 4.1 maintenance.", {
      butir: [
        ["Satu siklus punya 5 fase, satu fase tiap versi. Nightmare's End berjalan dari versi 4.0 sampai 4.4.", "One cycle has 5 phases, one per version. Nightmare's End runs from version 4.0 to 4.4."],
        ["Hadiah fase bisa diambil lagi setiap fase baru. Hadiah siklus cuma sekali, dan progresnya terkumpul dari semua fase.", "You can earn the phase rewards again every new phase. The cycle rewards come once, and their progress adds up across all phases."],
        ["Jadi dahulukan hadiah fase sebelum versi 4.1. Hadiah siklusnya bisa menyusul di fase berikutnya.", "So do the phase rewards first, before version 4.1. The cycle rewards can wait for later phases."],
      ],
    }),
    b("Stability Accords dan Singularity Expansion", "Stability Accords and Singularity Expansion", "Mode ini punya dua zona. Sebagian besar tugas hadiahnya ada di zona kedua.", "The mode has two zones. Most of the reward tasks are in the second one.", {
      butir: [
        ["Stability Accords: paling banyak 3 tim. Kalahkan semua musuh dalam satu putaran untuk membuka zona kedua.", "Stability Accords: 3 teams at most. Defeat all enemies in one round to unlock the second zone."],
        ["Singularity Expansion: jumlah tim tidak dibatasi. Tiap putaran berisi 5 musuh, lalu putaran berikutnya dibuka dengan musuh yang lebih kuat.", "Singularity Expansion: no limit on teams. Each round has 5 enemies, then the next round opens with stronger ones."],
        ["Musuh yang belum mati tidak diulang. Tim berikutnya melanjutkan dari sisa HP-nya.", "An enemy you did not finish is not reset. Your next team continues from its remaining HP."],
        ["Capai 56.000 poin di Singularity Expansion, dan kamu boleh melewati Stability Accords di fase berikutnya. Hadiahnya langsung terbuka.", "Reach 56,000 points in Singularity Expansion and you can skip Stability Accords in the next phase. Its rewards unlock right away."],
      ],
    }),
    b("Berapa tim untuk tiap hadiah?", "How many teams do you need for each reward?", "Sejak versi 4.0, hadiah fase dihitung dari jumlah musuh yang dikalahkan, bukan dari poin. Patokan ini dari ringkasan WiseSam untuk fase ini.", "Since version 4.0, phase rewards count the enemies you defeat, not your points. These targets come from WiseSam's summary for this phase.", {
      pajang: ["Astrite", "Premium Tuner", "Premium Sealed Tube", "Shell Credit"],
      butir: [
        ["Semua Astrite: selesaikan Stability Accords, lalu 4 tim yang masing-masing mengalahkan 1 musuh. Kira-kira 25.000 poin.", "All the Astrite: clear Stability Accords, then use 4 teams that each defeat 1 enemy. Roughly 25,000 points."],
        ["Premium Tuner ×100: 6 musuh, sekitar 44.000 poin.", "Premium Tuner ×100: 6 enemies, around 44,000 points."],
        ["Bahan musuh: 6 tim berbeda, masing-masing mengalahkan 1 musuh. Tim lemah boleh ikut, asal pukulan terakhirnya dari mereka.", "Enemy materials: 6 different teams that each defeat 1 enemy. Weak teams count too, as long as they land the final hit."],
        ["Title Echo of Dedication: 9 musuh. Perkiraan pemain 76.000 sampai 77.000 poin. Title ini berbatas waktu.", "The title Echo of Dedication: 9 enemies. Players estimate 76,000 to 77,000 points. This title is temporary."],
      ],
    }),
    b("Cara mendapat skin senjata Yesterday No More", "How to get the Yesterday No More weapon skin", "Skin Rectifier ini butuh 800 Encrypted Data. Kamu mengumpulkannya dari tugas siklus, dan semuanya hangus saat siklusnya berakhir.", "This Rectifier skin needs 800 Encrypted Data. You collect it from the cycle's tasks, and all of it is cleared when the cycle ends.", {
      butir: [
        ["100: Sigil Past the Endstate: Nightmare's End.", "100: the Sigil Past the Endstate: Nightmare's End."],
        ["250: Premium Tuner ×300.", "250: Premium Tuner ×300."],
        ["400 dan 600: masing-masing satu Transducer.", "400 and 600: one Transducer each."],
        ["800: skin senjata Projection: Yesterday No More.", "800: the weapon skin Projection: Yesterday No More."],
      ],
      foto: [
        v("matriks-skin", "Projection: Yesterday No More, skin untuk senjata Rectifier", "Projection: Yesterday No More, a skin for Rectifier weapons"),
        layar("matriks-hadiah", "Hadiah siklus di 100, 250, 400, 600, dan 800 Encrypted Data", "Cycle rewards at 100, 250, 400, 600 and 800 Encrypted Data"),
      ],
    }),
    b("Tugas mana yang dikejar dulu?", "Which tasks should you do first?", "Tugas yang berulang tiap fase. Menurut WiseSam nilainya 160 per fase, jadi 5 fase pas 800 untuk skinnya.", "The ones that repeat every phase. WiseSam counts 160 per phase, so 5 phases give exactly the 800 for the skin.", {
      butir: [
        ["Untuk semuanya, kalahkan 9 musuh. Di antaranya, dua tim harus mengalahkan 2 musuh sekaligus di putaran kedua atau sesudahnya.", "To finish them all, defeat 9 enemies. Along the way, two teams must each defeat 2 enemies in round two or later."],
        ["Challenge Task cuma bisa diselesaikan sekali, tapi tetap terbuka sampai siklusnya berakhir. Kamu bisa kembali saat timmu lebih kuat.", "A Challenge Task can be done only once, but it stays open until the cycle ends. You can come back when your teams are stronger."],
        ["Contohnya, mengalahkan total 50 musuh selama siklus ini memberi 25. Ini selesai sendiri kalau kamu rutin bermain.", "For example, defeating 50 enemies in total during this cycle gives 25. That one finishes itself if you keep playing."],
        ["Yang berat: 18.000 poin dalam satu pertarungan dengan tim berisi Lucielle atau Anna, dan 4 musuh oleh satu tim di putaran kedua atau sesudahnya.", "The hard ones: 18,000 points in one battle with a team that includes Lucielle or Anna, and 4 enemies by one team in round two or later."],
      ],
      foto: [layar("matriks-tugas", "Empat Challenge Task di fase pertama", "Four of the Challenge Tasks in phase one")],
    }),
    b("Lima musuh dan tim yang cocok", "The five enemies and who to bring", "Urutannya selalu sama di tiap putaran. Hindari elemen yang sama dengan musuhnya, karena DMG-nya berkurang.", "The order is the same every round. Avoid bringing the enemy's own element, because it takes less damage from it.", {
      butir: [
        ["Impermanence Heron (Havoc): pakai tim dengan healer. Kena heal menaikkan DMG 10% selama 5 detik, dan Anna di mode Tune Concord memberi 30% selama 30 detik.", "Impermanence Heron (Havoc): bring a team with a healer. Being healed raises DMG by 10% for 5 seconds, and Anna in Tune Concord mode gives 30% for 30 seconds."],
        ["Hyvatia (Spectro): menerima DMG Tune Rupture 100% lebih besar, jadi ini lawan untuk Aemeath mode Tune Rupture.", "Hyvatia (Spectro): takes 100% more Tune Rupture DMG, which makes it the target for Aemeath in Tune Rupture mode."],
        ["Feilian Beringal (Aero): awalnya semua tim kena RES 20%. Tiap Tune Break menaikkan DMG 12,5%, sampai 4 kali, dan Mornye S1 mempercepatnya.", "Feilian Beringal (Aero): at first every team hits into 20% RES. Each Tune Break raises DMG by 12.5%, up to 4 times, and Mornye at S1 speeds this up."],
        ["Suhsin the Inevitable (Electro): Unison memberinya Paradox. Tiap tumpuk menaikkan DMG 15%, dan di 2 tumpuk semua RES-nya hilang. Simpan tim Hsin untuk ini.", "Suhsin the Inevitable (Electro): Unison gives it Paradox. Each stack raises DMG by 15%, and at 2 stacks it loses all RES. Save your Hsin team for this."],
        ["Matrix Mimic: cocok untuk tim apa saja. Mengalahkannya memberi tambahan 1.000 poin, kata dua pemain. Pakai tim Aero-mu di sini.", "Matrix Mimic: any team works. Two players say defeating it gives an extra 1,000 points. Use your Aero teams here."],
      ],
      foto: [layar("matriks-musuh", "Urutan musuhnya: Impermanence Heron, Hyvatia, Feilian Beringal, Suhsin, Matrix Mimic", "The enemy order: Impermanence Heron, Hyvatia, Feilian Beringal, Suhsin, Matrix Mimic")],
    }),
    b("Power Circuit mana yang dipilih?", "Which Power Circuit should you pick?", "Lihat jenis DMG utama timmu. Kalau ragu, General selalu berguna karena menaikkan semua DMG.", "Look at your team's main type of damage. If you are not sure, General always helps because it raises all damage.", {
      butir: [
        ["General: DMG 20%, ditambah 20% untuk Resonance Skill. Untuk Carlotta, Jinhsi, dan Hsin yang punya Resonance Chain.", "General: 20% DMG, plus 20% for Resonance Skill. For Carlotta, Jinhsi, and Hsin with Resonance Chain nodes."],
        ["Negative Status: DMG 25%, dan Fusion Burst 80%. Untuk tim dengan Chisa atau Suisui, atau Aemeath bersama Denia kalau kamu tidak punya Lynae dan Anna.", "Negative Status: 25% DMG, and 80% for Fusion Burst. For teams with Chisa or Suisui, or Aemeath with Denia if you have neither Lynae nor Anna."],
        ["Echo Skill: Echo Skill 65%, 25% selama 2 detik saat mendapat Shield, dan 25% selama 30 detik dari Unison. Untuk Sigrika, Jingran, dan Iuno sebagai DPS utama.", "Echo Skill: 65% for Echo Skills, 25% for 2 seconds when you gain a Shield, and 25% for 30 seconds from Unison. For Sigrika, Jingran, and Iuno as the main DPS."],
        ["Tune Break: 25% untuk seluruh tim dari Tunability - Shifting, 20% untuk tim dan 30% untuk pemakainya dari Tune Concord - Shifting, dan 30% untuk pemakainya dari Tune Rupture. Semuanya 30 detik.", "Tune Break: 25% for the whole team from Tunability - Shifting, 20% for the team and 30% for the user from Tune Concord - Shifting, and 30% for the user from Tune Rupture. All of these last 30 seconds."],
        ["Aemeath, Lynae, dan Mornye: pilih Tune Break. Totalnya 55%, menurut WiseSam.", "Aemeath, Lynae and Mornye: pick Tune Break. WiseSam puts the total at 55%."],
      ],
      foto: [layar("matriks-tune", "Isi Enhancement: Tune Break, dari layar game pemain", "What Enhancement: Tune Break says, from a player's game screen")],
    }),
    b("Apakah Computational Support layak dipakai?", "Is Computational Support worth using?", "Biasanya tidak, kecuali kamu punya tiga karakter yang memang menganggur. Musuh menerima DMG 45% lebih besar, tapi tiga Resonator yang kamu pilih tidak bisa bertarung lagi.", "Usually not, unless you have three characters sitting idle. Enemies take 45% more total DMG, but the three Resonators you choose can no longer fight.", {
      butir: [
        ["Pilih tiga Resonator 5★ milikmu yang Vigor-nya masih penuh. Karakter dari banner standar tidak bisa dipakai, kata pemain.", "Choose three 5★ Resonators you own that still have full Vigor. Players say characters from the standard banner cannot be used."],
        ["Jatahnya 2 kali per fase, dan hanya di Singularity Expansion.", "You get 2 uses per phase, and only in Singularity Expansion."],
        ["Ini menggantikan Power Circuit biasa. Kamu cuma bisa memakai salah satunya.", "It replaces the normal Power Circuit. You can only use one of the two."],
        ["Dengan Power Circuit yang cocok, selisihnya jadi kecil. Beberapa pemain menyebut fitur ini untuk mengejar skor tim yang sudah sangat kuat.", "With a Power Circuit that fits, the difference becomes small. Several players see it as a way to push the score of an already very strong team."],
      ],
      foto: [layar("matriks-support", "Layar Computational Support, dengan jatah 2 kali", "The Computational Support screen, with 2 uses left")],
    }),
    b("Vigor: siapa yang bisa dipakai dua kali?", "Vigor: who can you use twice?", "Tiap pertarungan memakai 1 Vigor, dan kebanyakan Resonator cuma punya 1. Jadi satu DPS hanya bisa masuk satu tim.", "Each battle costs 1 Vigor, and most Resonators have only 1. So a DPS can be in just one team.", {
      butir: [
        ["Yang punya 2 Vigor di fase ini: Mornye, Shorekeeper, Suisui, Verina, Lily, Buling, Baizhi, dan Rebecca.", "With 2 Vigor in this phase: Mornye, Shorekeeper, Suisui, Verina, Lily, Buling, Baizhi and Rebecca."],
        ["Chisa sekarang cuma punya 1. Bonus 2 Vigor-nya dulu hanya untuk versi 3.5.", "Chisa has only 1 now. Her 2 Vigor was a bonus for version 3.5."],
        ["Angka di sebelah ikon petir menunjukkan sisa Vigor-nya.", "The number next to the lightning icon shows how much Vigor is left."],
        ["Vigor dihitung terpisah untuk tiap zona, menurut panduan JesusXGR dari versi sebelumnya. Jadi tim di Stability Accords bisa dipakai lagi di Singularity Expansion.", "Vigor is counted separately for each zone, according to JesusXGR's guide from an earlier version. So teams from Stability Accords can fight again in Singularity Expansion."],
      ],
      foto: [layar("matriks-vigor", "Verina, Lily, Suisui, dan Mornye punya 2 Vigor di daftar ini", "Verina, Lily, Suisui and Mornye have 2 Vigor in this list")],
    }),
    b("Senjata, Echo, dan Demo Resonators", "Weapons, Echoes and Demo Resonators", "Senjata yang sudah dipakai satu Resonator tidak bisa dipindah ke Resonator lain di mode ini. Echo juga begitu, menurut panduan JesusXGR.", "In this mode, a weapon that one Resonator has used cannot move to another. JesusXGR's guide says the same about Echoes.", {
      butir: [
        ["Siapkan senjata dan Echo sendiri untuk tiap anggota tim. Senjata 4★ yang lama menganggur jadi berguna.", "Prepare a weapon and Echoes for every team member. The old 4★ weapons you never use become handy here."],
        ["Karaktermu belum dibangun? Buka tab Demo Resonators. Levelnya jadi 90 dengan Echo siap pakai.", "Have a character you never built? Open the Demo Resonators tab. They become level 90 with ready-made Echoes."],
        ["Menurut panduan JesusXGR, Demo hanya tersedia untuk karakter yang sudah kamu punya, dan hasilnya kalah dari build sendiri.", "JesusXGR's guide says Demo only covers characters you already own, and that a build of your own does better."],
      ],
    }),
    b("Tanda panah di karakter lama", "The arrow on older characters", "Panah kuning berarti Resonator itu diperkuat khusus di Endstate Matrix. Kebanyakan karakter lama.", "A yellow arrow means that Resonator is strengthened just for Endstate Matrix. Most of them are older characters.", {
      butir: [
        ["Di fase ini yang punya panah antara lain Cantarella, Phoebe, Carlotta, Camellya, Zhezhi, Changli, Yinlin, Roccia, dan Rebecca.", "In this phase the arrow shows on Cantarella, Phoebe, Carlotta, Camellya, Zhezhi, Changli, Yinlin, Roccia and Rebecca, among others."],
        ["Buka Resonator Enhancements di layar utama mode ini untuk membaca efek dan daftar lengkapnya.", "Open Resonator Enhancements on the mode's main screen to read the effects and the full list."],
        ["Satu Challenge Task meminta 5.000 poin dengan tim berisi Resonator yang diperkuat. Satu pemain mengartikannya sebagai karakter yang dapat bonus di mode ini.", "One Challenge Task asks for 5,000 points with a team that includes an enhanced Resonator. One player reads that as the characters with a bonus in this mode."],
      ],
      foto: [layar("matriks-panah", "Panah kuning di Cantarella, Phoebe, Carlotta, dan Camellya", "Yellow arrows on Cantarella, Phoebe, Carlotta and Camellya")],
    }),
    b("Urutan tim: yang lemah duluan", "Team order: weakest first", "Di putaran pertama HP musuh kecil, jadi DMG tim kuat banyak terbuang. Simpan dua tim terbaikmu untuk putaran kedua.", "Enemies have low HP in round one, so a strong team wastes much of its damage there. Save your best two teams for round two.", {
      langkah: [
        ["Buka putaran pertama dengan tim terlemahmu. Cocokkan dengan musuhnya, bukan hanya kekuatannya.", "Open round one with your weakest teams. Match them to the enemy, not just to its strength."],
        ["Kalau satu musuh tinggal sedikit HP-nya, kirim tim Demo untuk menghabisinya. Tim berikutnya mulai dari musuh baru dengan waktu penuh.", "If an enemy has only a little HP left, send a Demo team to finish it. Your next team starts on a fresh enemy with full time."],
        ["Sisakan sedikit HP Matrix Mimic di akhir putaran pertama. Tim kuatmu mengalahkannya dalam sekejap, lalu langsung membuka putaran kedua.", "Leave Matrix Mimic a little HP at the end of round one. Your strong team finishes it in a moment and opens round two right away."],
        ["Di putaran kedua, masukkan tim kuat ke musuh yang cocok untuk mereka.", "In round two, send your strong teams at the enemies that suit them."],
      ],
    }),
    b("Cara mengalahkan dua musuh dengan satu tim", "How to defeat two enemies with one team", "Tugas berulangnya meminta ini dari dua tim. Kamu tidak perlu tim yang sangat kuat, cukup siapkan musuhnya dulu.", "The repeating task asks this from two teams. You do not need a super strong team, you just have to prepare the enemy first.", {
      langkah: [
        ["Kirim tim lemah ke musuh pertama. Berhenti saat HP-nya tinggal sekitar 1%.", "Send a weak team at the first enemy. Stop when it has about 1% HP left."],
        ["Masukkan tim kuatmu. Mereka menghabisi musuh itu dalam satu pukulan, lalu langsung melawan yang berikutnya.", "Bring in your strong team. They finish that enemy in one hit and go straight to the next one."],
        ["Ulangi dengan tim kuat kedua.", "Do the same for your second strong team."],
        ["Untuk tugas ini, kedua musuh harus dari putaran kedua atau sesudahnya. Jadi jangan pakai Matrix Mimic di putaran pertama sebagai musuh pertamanya.", "For this task, both enemies must be from round two or later. So do not use the round-one Matrix Mimic as the first of the two."],
      ],
    }),
    b("Contoh 86.069 poin dengan 11 tim", "An example: 86,069 points with 11 teams", "Hasil seorang pemain di fase ini. Yang di bawah adalah tim ke-6 sampai ke-10, semuanya di putaran kedua.", "One player's result this phase. Below are teams 6 to 10, all of them in round two.", {
      butir: [
        ["Sigrika, Qiuyuan, Lily: 11.967 dengan Echo Skill.", "Sigrika, Qiuyuan, Lily: 11,967 with Echo Skill."],
        ["Qingxiao, Denia, Mornye: 10.015 dengan Tune Break.", "Qingxiao, Denia, Mornye: 10,015 with Tune Break."],
        ["Iuno, Lynae, Mornye: 7.063 dengan Tune Break.", "Iuno, Lynae, Mornye: 7,063 with Tune Break."],
        ["Aemeath, Anna, Lupa: 15.064 dengan Tune Break.", "Aemeath, Anna, Lupa: 15,064 with Tune Break."],
        ["Hsin, Jinhsi, Lily: 9.045 dengan General.", "Hsin, Jinhsi, Lily: 9,045 with General."],
      ],
      ikon: "awal",
      foto: [layar("matriks-hasil", "Tim ke-6 sampai ke-10 dari hasil 86.069 poin", "Teams 6 to 10 of the 86,069-point result")],
    }),
    b("Skor berapa yang wajar?", "What is a normal score?", "Skor tiap tim sangat bergantung pada senjata, Resonance Chain, dan musuhnya. Ini patokan dari pemain di Discord resminya.", "A team's score depends a lot on weapons, Resonance Chain and the enemy. These are reference points from players on the official Discord.", {
      butir: [
        ["Tim Demo atau karakter 4★: ratusan sampai sekitar 3.000. Gunanya untuk menghabisi sisa HP.", "Demo teams or 4★ characters: from a few hundred up to about 3,000. They are there to finish off remaining HP."],
        ["Tim lama: sekitar 5.000 di putaran pertama sudah bagus.", "Older teams: around 5,000 in round one is already good."],
        ["Tim baru dengan rotasi biasa: sekitar 10.000.", "Recent teams with a simple rotation: around 10,000."],
        ["WiseSam mencapai 79.091 dengan 8 tim. Tim terakhirnya, Aemeath S6, menyumbang 35.430, jadi jangan jadikan itu patokan.", "WiseSam reached 79,091 with 8 teams. The last one, an S6 Aemeath, added 35,430, so do not measure yourself against that."],
      ],
    }),
    b("Kesulitan melawan Hyvatia?", "Struggling with Hyvatia?", "Kamu tidak sendirian. Ini musuh yang paling banyak dikeluhkan di fase ini, karena serangan jauhnya memotong skill timmu.", "You are not alone. Players complain about this enemy more than any other this phase, because its ranged attacks interrupt your skills.", {
      butir: [
        ["Hyvatia menyerang hampir langsung di awal. Mulai dengan Basic Attack Aemeath, lalu dodge, sebelum berganti ke Mornye.", "Hyvatia attacks almost right away. Start with Aemeath's Basic Attacks, then dodge, before you switch to Mornye."],
        ["Belum punya Aemeath? Pemain lain menyarankan Qingxiao, Hiyuki, atau Iuno bersama Lynae dan Mornye.", "No Aemeath? Other players suggest Qingxiao, Hiyuki, or Iuno with Lynae and Mornye."],
        ["Jangan pakai tim Demo untuk menguras HP-nya dari awal. Satu pemain butuh 5 tim lemah dan Hyvatia masih belum mati.", "Do not try to wear it down from full HP with Demo teams. One player used 5 weak teams and Hyvatia was still standing."],
      ],
    }),
    b("Cuma punya dua atau tiga tim?", "Only have two or three teams?", "Ambil hadiah fase yang mudah sebelum maintenance versi 4.1, lalu berhenti. Mode ini dibuat untuk akun dengan banyak tim. Encrypted Data dan Challenge Task bisa dilanjutkan sampai versi 4.4.", "Take the easy phase rewards before the version 4.1 maintenance, then stop. This mode is built for accounts with many teams. Encrypted Data and Challenge Tasks carry on until version 4.4.", {
      butir: [
        ["Kalahkan Stability Accords dulu. Batasnya memang cuma 3 tim.", "Clear Stability Accords first. It only allows 3 teams anyway."],
        ["Lalu isi dengan tim Demo dari karakter yang kamu punya. Setiap musuh yang kalah mendekatkanmu ke hadiah berikutnya.", "Then fill in with Demo teams from the characters you own. Every enemy you defeat brings the next reward closer."],
        ["Tim ketiga dan keempat yang layak pakai lebih berguna di sini daripada menambah Resonance Chain di satu tim.", "A decent third and fourth team help more here than extra Resonance Chain nodes on one team."],
      ],
    }),
    b("Mengulang tanpa kehilangan skor", "Retrying without losing your score", "Kamu bisa mengulang satu tim saja, tapi hasil tim sesudahnya ikut terhapus.", "You can retry a single team, but the results of every team after it are cleared too.", {
      butir: [
        ["Restart menghapus catatan tim itu dan semua tim sesudahnya, kalau hasil barunya kamu simpan.", "Restart clears the records of that team and every team after it, once you save the new result."],
        ["Reset All menghapus semuanya.", "Reset All clears everything."],
        ["Karena itu, rapikan urutan dari tim pertama. Mengulang tim keenam lebih murah daripada mengulang tim kedua.", "So get the order right from the first team on. Redoing team six costs you less than redoing team two."],
        ["Suhsin lama muncul? Itu bug, dan sudah diperbaiki pada 31 Desember.", "Was Suhsin slow to appear? That was a bug, and it was fixed on 31 December."],
      ],
    }),
    b("Yang berubah di versi 4.1", "What changes in version 4.1", "Fase kedua dimulai di versi 4.1, dan Strider Mechsuit mulai bisa dipakai di Endstate Matrix.", "Phase two starts in version 4.1, and that is when you can bring the Strider Mechsuit into Endstate Matrix.", {
      butir: [
        ["Mechsuit dipakai dalam Annihilation Mode. Aturan lengkapnya belum diumumkan.", "You pilot it in Annihilation Mode. The full rules are not announced yet."],
        ["Tugas berulangnya mulai dari nol lagi, dan Challenge Task baru dibuka.", "The repeating tasks start over, and new Challenge Tasks unlock."],
        ["Encrypted Data yang sudah terkumpul tetap tersimpan sampai siklusnya berakhir.", "The Encrypted Data you already have stays until the cycle ends."],
      ],
    }),
  ],
};

export const matriks = halaman("endstate-matrix", "Endstate Matrix Guide", isi, {
  judul: n("Panduan Endstate Matrix 4.0 Wuthering Waves", "Wuthering Waves Endstate Matrix 4.0 Guide"),
  topik: n("Tim, Musuh & Hadiah", "Teams, Enemies & Rewards"),
  kartu: n("Jumlah tim, lawan tiap musuh, dan skin senjatanya.", "Teams needed, who fits each enemy, and the skin."),
  ringkas: n("Syarat, lima musuh, Power Circuit, Vigor, urutan tim, dan cara membuka skin senjata Nightmare's End.", "How to unlock it, the five enemies, Power Circuits, Vigor, team order and the Nightmare's End weapon skin."),
  utama: { posisi: 100, id: "Artwork resmi Endstate Matrix: Nightmare's End", en: "Official Endstate Matrix: Nightmare's End artwork" },
  fakta: [
    [n("Fase pertama sampai", "Phase one ends"), n("Sebelum maintenance versi 4.1", "Before the version 4.1 maintenance")],
    [n("Hadiah utama tiap fase", "Main reward each phase"), n("Astrite ×400", "Astrite ×400")],
    [n("Semua Astrite", "All the Astrite"), n("Stability Accords, lalu 4 tim dengan 1 musuh tiap tim", "Stability Accords, then 4 teams with 1 enemy each")],
    [n("Title", "Title"), n("9 musuh, kira-kira 77.000 poin", "9 enemies, roughly 77,000 points")],
    [n("Tugas berulang", "Repeating tasks"), n("9 musuh, dan 2 tim yang masing-masing mengalahkan 2", "9 enemies, plus 2 teams that each defeat 2")],
    [n("Skin senjata", "Weapon skin"), n("800 Encrypted Data", "800 Encrypted Data")],
    [n("Lewati zona pertama berikutnya", "Skip the next first zone"), n("56.000 poin", "56,000 points")],
  ],
});
