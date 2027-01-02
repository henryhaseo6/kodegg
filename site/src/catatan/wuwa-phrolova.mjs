// Wuthering Waves: halaman topik Phrolova (/panduan/phrolova/). Skill dari profil resminya (2907, Juli 2025), saran Echo, senjata, dan tim dari Resonator Review resminya (4690, Mei 2026),
// tanggal banner dari pengumuman banner versi 2.5, 2.8, dan 3.3. Angka skill dari wiki komunitas (wutheringwaves.fandom.com, Phrolova/Combat, halaman senjata, Echo, dan bahannya).
// Build, rotasi, dan tim dari panduan pemain di Discord resmi, Juli 2025 sampai Agustus 2026, ditambah chat akhir Desember 2026 dan awal Januari 2027. Hitungan dan kesimpulan kami sendiri ditandai di teksnya.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Phrolova di Wuthering Waves", "Phrolova in Wuthering Waves"),
  ket: n(
    "Phrolova adalah DPS Havoc yang terus menyerang sesudah kamu menggantinya. Kamu mengumpulkan enam not, menekan dua tombol, lalu Hecate bertarung untukmu selama 24 detik. Halaman ini menjelaskan rotasi mudahnya, arti warna notnya, build, dan timnya dengan atau tanpa Cantarella.",
    "Phrolova is a Havoc DPS who keeps attacking after you swap her out. You collect six notes, press two buttons, then Hecate fights for you for 24 seconds. This page covers her easy rotation, what the note colors mean, her build, and her teams with or without Cantarella."
  ),
  baris: [
    b("Apakah Phrolova bisa didapat sekarang?", "Can you get Phrolova right now?", "Tidak dari banner biasa. Banner terakhirnya selesai 7 Juni 2026, dan tanggal kembalinya belum diumumkan.", "Not from a regular banner. Her last one ended on 7 June 2026, and no return date has been announced.", {
      butir: [
        ["Banner pertama: Requiem Without End, 24 Juli sampai 14 Agustus 2025, di versi 2.5.", "First banner: Requiem Without End, 24 July to 14 August 2025, in version 2.5."],
        ["Banner kedua: 11 sampai 24 Desember 2025, di versi 2.8.", "Second banner: 11 to 24 December 2025, in version 2.8."],
        ["Banner ketiga: 21 Mei sampai 7 Juni 2026, di versi 3.3.", "Third banner: 21 May to 7 June 2026, in version 3.3."],
        ["Akun baru punya jalan lain: New Voyage Convene. Menurut daftar dari pemain, Phrolova termasuk pilihannya.", "New accounts have another way: New Voyage Convene. Going by players' lists, Phrolova is one of the choices."],
      ],
    }),
    b("Pemula: pilih dia di New Voyage Convene?", "New players: pick her in New Voyage Convene?", "Ya, dia salah satu pilihan terbaik di sana. Rotasinya mudah, dia tidak butuh Energy Regen, dan ada tim murah untuknya.", "Yes, she is one of the best picks there. Her rotation is easy, she needs no Energy Regen, and she has a budget team.", {
      butir: [
        ["A Silent Grantbeat (Juli 2026) menyebutnya DPS terkuat di banner itu kalau berdiri sendiri, dan menyarankan senjata khasnya menyusul nanti.", "A Silent Grantbeat (July 2026) calls her the strongest standalone DPS on that banner, and suggests getting her signature weapon later."],
        ["Beberapa pemain di chat akhir Desember 2026 lebih memilih Shorekeeper untuk akun baru, dari banner lain. Alasannya, dia cocok di hampir semua tim.", "Several players in late December 2026 chat would rather get Shorekeeper on a new account, from another banner. The reason: she fits almost every team."],
        ["Tim awalnya: Phrolova, Taoqi, Verina. Urutannya ada di bawah.", "Her starter team: Phrolova, Taoqi, Verina. The turn order is below."],
      ],
    }),
    b("Apakah dia layak ditarik saat kembali?", "Is she worth pulling when she returns?", "Ya, kalau kamu bisa menambah satu hal lagi: senjata khasnya atau Cantarella. Tanpa keduanya dia jauh lebih lemah.", "Yes, if you can add one more thing: her signature weapon or Cantarella. Without either, she is a lot weaker.", {
      butir: [
        ["Di hitungan Kanen, masing-masing menambah sekitar 28% DPS.", "In Kanen's figures, each of them adds about 28% DPS."],
        ["Kanen tidak menyarankan Phrolova tanpa senjata khasnya, kecuali kalau kamu punya Cantarella.", "Kanen does not recommend Phrolova without her signature weapon, unless you own Cantarella."],
        ["Punya beberapa DPS dari versi 3.x atau 4.0? Tidak mendesak. Dia rilis di 2025, dan beberapa pemain di chat menyarankan menabung untuk DPS baru.", "Own several DPS characters from version 3.x or 4.0? Not urgent. She came out in 2025, and some players in chat suggest saving for a newer DPS."],
      ],
    }),
    b("Cara kerjanya dalam satu kalimat", "How she works in one sentence", "Kumpulkan enam not, tekan Heavy Attack untuk Scarlet Coda, tekan Resonance Liberation, lalu ganti karakter dan biarkan Hecate menyerang.", "Collect six notes, press Heavy Attack for Scarlet Coda, press Resonance Liberation, then swap out and let Hecate attack.", {
      butir: [
        ["Di lapangan: sekitar sepertiga DMG-nya dari serangan biasa, terutama Scarlet Coda.", "On the field: about a third of her damage comes from her normal attacks, mostly Scarlet Coda."],
        ["Di luar lapangan: Hecate menyerang sendiri, dan lebih keras tiap kali teman setim memakai Echo Skill.", "Off the field: Hecate attacks by herself, and hits harder each time a teammate uses an Echo Skill."],
      ],
    }),
    b("Rotasi mudah", "The easy rotation", "Dari WW Echoes. Urutan ini selalu memberi tepat enam not, baik saat membuka pertarungan maupun di putaran berikutnya.", "From WW Echoes. This order always gives exactly six notes, both when you open the fight and on later loops.", {
      langkah: [
        ["3 Basic Attack, lalu Basic Attack sekali lagi. Dua not.", "3 Basic Attacks, then one more Basic Attack. Two notes."],
        ["Resonance Skill 2 kali. Empat not.", "Resonance Skill 2 times. Four notes."],
        ["Echo Skill.", "Echo Skill."],
        ["3 Basic Attack, lalu Basic Attack sekali lagi. Enam not.", "3 Basic Attacks, then one more Basic Attack. Six notes."],
        ["Tahan serangan untuk Heavy Attack. Scarlet Coda keluar.", "Hold attack for Heavy Attack. Scarlet Coda comes out."],
        ["Tekan Resonance Liberation sebentar, jangan ditahan.", "Tap Resonance Liberation, do not hold it."],
        ["Ganti karakter.", "Swap out."],
      ],
    }),
    b("Masuk dengan Intro Skill? Lebih cepat lagi", "Entering with Intro Skill? Even faster", "Tekan Basic Attack segera sesudah Intro Skill, dan rangkaiannya langsung mulai dari tahap 3. Kamu menghemat dua Basic Attack.", "Press Basic Attack right after Intro Skill, and the combo starts at stage 3. You save two Basic Attacks.", {
      foto: [v("phrolova-intro", "Basic Attack tahap 3, sesudah Intro Skill", "Basic Attack stage 3, after Intro Skill")],
      butir: [
        ["Not pertama sesudah Intro Skill otomatis menjadi Cadenza, not terbaik.", "The first note after Intro Skill automatically becomes Cadenza, the best note."],
        ["Jalan pintas ini juga berlaku sesudah Dodge Counter.", "The same shortcut works after a Dodge Counter."],
      ],
    }),
    b("Enam not: dari mana asalnya?", "Six notes: where do they come from?", "Namanya Volatile Note. Serangannya harus mengenai musuh, kalau meleset notnya tidak datang.", "They are called Volatile Notes. The attack has to hit an enemy, and a miss gives you no note.", {
      foto: [v("phrolova-basic", "Tiga Basic Attack Phrolova", "Phrolova's three Basic Attacks")],
      butir: [
        ["Basic Attack tahap 3: satu Strings, yang merah.", "Basic Attack stage 3: one Strings, the red one."],
        ["Resonance Skill: satu Winds, yang ungu.", "Resonance Skill: one Winds, the purple one."],
        ["Serangan lanjutan sesudah salah satunya: satu not lagi dengan warna yang sama seperti tombolnya.", "The follow-up after either of them: one more note, in the color of the button you press."],
        ["Not ketujuh mendorong keluar Strings atau Winds yang paling kiri.", "A seventh note pushes out the leftmost Strings or Winds."],
      ],
    }),
    b("Serangan lanjutan: Reincarnate", "The follow-ups: Reincarnate", "Sesudah Basic Attack tahap 3 atau Resonance Skill, Phrolova masuk ke Reincarnate. Tombol berikutnya jadi lebih kuat, sekali saja.", "After Basic Attack stage 3 or Resonance Skill, Phrolova enters Reincarnate. Your next button is stronger, one time only.", {
      foto: [v("phrolova-forte", "Dua serangan lanjutan di Reincarnate", "The two follow-up attacks in Reincarnate")],
      butir: [
        ["Basic Attack: Movement of Fate and Finality. Menahan musuh di tempat, dan memberi Strings.", "Basic Attack: Movement of Fate and Finality. It holds the enemy in place, and gives Strings."],
        ["Resonance Skill: Murmurs in a Haunting Dream. Memberi Winds.", "Resonance Skill: Murmurs in a Haunting Dream. It gives Winds."],
        ["Keduanya hanya bisa dipakai di tanah, dan dihitung sebagai Resonance Skill DMG.", "Both only work on the ground, and count as Resonance Skill DMG."],
      ],
    }),
    b("Kenapa notnya kadang terasa langsung dua?", "Why do notes sometimes seem to come in twos?", "Karena tiap serangan pembuka punya lanjutan. Pemain di chat juga bingung soal ini, padahal polanya tetap.", "Because every opener has a follow-up. Players in chat get confused by this too, but the pattern never changes.", {
      butir: [
        ["3 Basic Attack ditambah 1 lanjutan: selalu dua not.", "3 Basic Attacks plus 1 follow-up: always two notes."],
        ["Resonance Skill ditambah 1 lanjutan: selalu dua not.", "Resonance Skill plus 1 follow-up: always two notes."],
        ["Jadi pikirkan tiga pasang, bukan enam not. Ini cara kami mengingatnya.", "So think of three pairs, not six notes. That is how we remember it."],
      ],
    }),
    b("Not mana yang terbaik?", "Which notes are best?", "Cadenza, lalu Strings. Winds sedikit lebih lemah, tapi bedanya cuma sekitar 5%.", "Cadenza, then Strings. Winds is slightly weaker, but only by about 5%.", {
      butir: [
        ["Strings (merah): Hecate menahan musuh di tempat.", "Strings (red): Hecate holds enemies in place."],
        ["Winds (ungu): Hecate menarik musuh berkumpul.", "Winds (purple): Hecate pulls enemies together."],
        ["Cadenza (campuran): keduanya sekaligus, dengan DMG sebesar Strings.", "Cadenza (mixed): both at once, with the same damage as Strings."],
        ["Jangan mengejar warna sempurna. Enam not yang cepat lebih penting, menurut kami.", "Do not chase perfect colors. Six quick notes matter more, in our view."],
      ],
    }),
    b("Cara mendapat Cadenza", "How to get Cadenza", "Not berikutnya sesudah Intro Skill atau Echo Skill selalu menjadi Cadenza. Ini dari Inherent Skill Accidental, jadi buka dulu.", "The next note after Intro Skill or Echo Skill always becomes Cadenza. This comes from the Inherent Skill Accidental, so unlock it first.", {
      butir: [
        ["Karena itu Echo Skill ada di tengah rotasi, sebelum pasangan not terakhir.", "That is why Echo Skill sits in the middle of the rotation, before the last pair of notes."],
        ["Echo Skill juga membuatnya lebih sulit diinterupsi dan mengurangi 30% DMG yang diterima, selama 15 detik.", "Echo Skill also makes her harder to interrupt and cuts the damage she takes by 30%, for 15 seconds."],
      ],
    }),
    b("Resonance Skill-nya", "Her Resonance Skill", "Memberi satu Winds dan 10 Concerto Energy, dengan cooldown 12 detik. Jadi cukup sekali per giliran.", "Gives one Winds and 10 Concerto Energy, with a 12-second cooldown. So once per turn is enough.", {
      foto: [v("phrolova-skill", "Resonance Skill: Whispers in a Fleeting Dream", "Resonance Skill: Whispers in a Fleeting Dream")],
      butir: [
        ["Lanjutannya bebas: Resonance Skill lagi untuk Winds, atau Basic Attack untuk Strings.", "The follow-up is up to you: Resonance Skill again for Winds, or Basic Attack for Strings."],
        ["Kanen dan Draugwen memilih Basic Attack, karena Strings lebih kuat. WW Echoes memilih Resonance Skill.", "Kanen and Draugwen pick Basic Attack, because Strings hits harder. WW Echoes picks Resonance Skill."],
      ],
    }),
    b("Scarlet Coda: pukulan terbesarnya", "Scarlet Coda: her biggest hit", "Dengan enam not, Heavy Attack berubah menjadi Scarlet Coda. Pukulan ini menarik musuh di dekatnya dan menahan mereka.", "With six notes, Heavy Attack turns into Scarlet Coda. It pulls in nearby enemies and holds them.", {
      foto: [v("phrolova-scarlet-coda", "Scarlet Coda", "Scarlet Coda")],
      butir: [
        ["Dihitung sebagai Resonance Skill DMG, dan sekaligus sebagai memakai Echo Skill.", "It counts as Resonance Skill DMG, and also as casting an Echo Skill."],
        ["Memberi 40 Concerto Energy dan memakai 25 STA.", "It gives 40 Concerto Energy and costs 25 STA."],
        ["Membuka Resonance Liberation. Tanpa Scarlet Coda, tombol itu tidak menyala.", "It unlocks Resonance Liberation. Without Scarlet Coda, that button stays off."],
      ],
    }),
    b("Kenapa Scarlet Coda tidak keluar?", "Why does Scarlet Coda not come out?", "Ada tiga syarat, dan semuanya harus terpenuhi.", "There are three conditions, and all of them must be met.", {
      butir: [
        ["Enam not. Kurang satu saja, yang keluar Heavy Attack biasa.", "Six notes. With even one missing, you get a normal Heavy Attack."],
        ["Compose aktif. State ini kembali tiap 25 detik, jadi Scarlet Coda paling banyak sekali per 25 detik.", "Compose is active. This state returns every 25 seconds, so you get Scarlet Coda at most once per 25 seconds."],
        ["Resonance Liberation belum menunggu dipakai. Kalau sudah menyala, tekan itu dulu.", "Resonance Liberation is not already waiting. If it is lit, press that first."],
      ],
    }),
    b("Aftersound: kenapa dia makin lama makin sakit", "Aftersound: why she hits harder over time", "Tiap stack menaikkan Scarlet Coda dan Crit. DMG-nya. Kamu mulai pertarungan dengan 10, dan batasnya 24.", "Each stack raises Scarlet Coda and her Crit. DMG. You start a fight with 10, and the limit is 24.", {
      butir: [
        ["Scarlet Coda di level 10: sekitar 1.486% ATK dengan 10 stack, dan sekitar 2.641% dengan 24. Ini hitungan kami dari angka di wiki.", "Scarlet Coda at level 10: about 1,486% of ATK with 10 stacks, and about 2,641% with 24. We worked this out from the wiki's figures."],
        ["Crit. DMG: 2,5% per stack, jadi 25% di awal dan 60% saat penuh.", "Crit. DMG: 2.5% per stack, so 25% at the start and 60% when full."],
        ["Lewat dari 24, tiap stack baru tetap menambah 1% Crit. DMG, sampai 100%.", "Past 24, each new stack still adds 1% Crit. DMG, up to 100%."],
      ],
    }),
    b("Cara menambah Aftersound", "How to gain Aftersound", "Satu stack tiap kali Hecate memakai serangan kuatnya saat Phrolova di luar lapangan. Karena itu dia harus keluar.", "One stack each time Hecate uses her strong attack while Phrolova is off the field. That is why she has to leave.", {
      butir: [
        ["Dua langsung datang dari Outro Skill-nya.", "Two come right away from her Outro Skill."],
        ["Sisanya dari Echo Skill teman setim. Dengan Cantarella dan seorang healer kami menghitung tujuh per putaran, jadi penuh di putaran ketiga.", "The rest come from teammates' Echo Skills. With Cantarella and a healer we count seven per loop, so you are full by the third loop."],
        ["Semua stack hilang sesudah 30 detik di luar pertarungan. Jangan terlalu lama di antara dua kelompok musuh.", "All stacks are gone after 30 seconds out of combat. Do not wait too long between two groups of enemies."],
      ],
    }),
    b("Crit. DMG di layar jauh lebih tinggi. Normal?", "Your Crit. DMG shows much higher in battle. Normal?", "Ya. Aftersound menambahkannya selama pertarungan, dan seorang pemain di chat melihat lebih dari 300%.", "Yes. Aftersound adds it during the fight, and one player in chat sees more than 300%.", {
      butir: [
        ["Jangan memakai angka di pertarungan untuk menilai build. Lihat layar karakter di luar pertarungan.", "Do not judge your build by the number in battle. Check the character screen outside of it."],
        ["Karena bonus ini, Crit. Rate biasanya lebih berharga daripada Crit. DMG untuknya. Ini kesimpulan kami.", "Because of this bonus, Crit. Rate is usually worth more to her than Crit. DMG. This is our own reading."],
      ],
    }),
    b("Resonance Liberation: 24 detik Maestro", "Resonance Liberation: 24 seconds of Maestro", "Waltz of Forsaken Depths memanggil Hecate. Phrolova mendapat 120% ATK, lalu memainkan enam not itu satu per satu, masing-masing 4 detik.", "Waltz of Forsaken Depths calls Hecate. Phrolova gains 120% ATK, then plays the six notes one by one, 4 seconds each.", {
      foto: [v("phrolova-liberation", "Waltz of Forsaken Depths", "Waltz of Forsaken Depths")],
      butir: [
        ["Tidak memakai Resonance Energy sama sekali. Batas energinya 0.", "It costs no Resonance Energy at all. Her maximum is 0."],
        ["Memberi 20 Concerto Energy.", "It gives 20 Concerto Energy."],
        ["Jenis serangan kuat Hecate mengikuti not yang sedang dimainkan.", "Hecate's strong attack follows the note that is playing at that moment."],
      ],
    }),
    b("Tap atau tahan? Ini penting", "Tap or hold? It matters", "Selalu tap. Kalau ditahan, yang keluar Curtain Call: satu pukulan, lalu semua notmu hilang dan Maestro tidak pernah mulai.", "Always tap. If you hold it, you get Curtain Call: one hit, then all your notes are gone and Maestro never starts.", {
      butir: [
        ["Curtain Call memberi sekitar 465% ATK di level 10. Jauh di bawah 24 detik bersama Hecate.", "Curtain Call deals about 465% of ATK at level 10. That is far less than 24 seconds with Hecate."],
        ["Tap sekali saja. Kalau kamu tetap di lapangan dan menekannya lagi, Maestro juga langsung berakhir.", "Tap only once. If you stay on the field and press it again, Maestro ends right away too."],
        ["Curtain Call cuma berguna kalau musuh sudah hampir kalah.", "Curtain Call is only useful when the enemy is almost down."],
      ],
    }),
    b("Hecate di luar lapangan", "Hecate off the field", "Cara main utamanya. Hecate menyerang otomatis dan tidak bisa terluka.", "This is the main way to play her. Hecate attacks on her own and cannot be hurt.", {
      foto: [v("phrolova-hecate", "Hecate menyerang", "Hecate attacking")],
      butir: [
        ["Tiap Echo Skill dari teman setim memicu satu serangan kuat, sampai 10 kali per Maestro.", "Each Echo Skill from a teammate triggers one strong attack, up to 10 times per Maestro."],
        ["Echo dengan nama yang sama cuma dihitung sekali. Jadi jangan pasang Echo utama yang sama di dua teman setim.", "Echoes with the same name only count once. So do not give two teammates the same main Echo."],
        ["Di level 10, satu serangan kuat sekitar 348% ATK. Serangan biasa Hecate cuma sekitar 28%.", "At level 10, one strong attack deals about 348% of ATK. Hecate's basic attack deals only about 28%."],
      ],
    }),
    b("Apa yang dihitung sebagai Echo Skill?", "What counts as an Echo Skill?", "Bukan cuma tombol Echo. Beberapa skill karakter ikut dihitung, dan itulah alasan timnya memakai Cantarella atau Qiuyuan.", "Not just the Echo button. Some character skills count too, and that is why her teams use Cantarella or Qiuyuan.", {
      ikon: [["Cantarella"], ["Qiuyuan"], ["Shorekeeper"], []],
      butir: [
        ["Cantarella: tiga skill-nya, ditambah Echo-nya sendiri. Jadi empat.", "Cantarella: three of her skills, plus her own Echo. So four."],
        ["Qiuyuan: tiga Heavy Attack khususnya, ditambah Echo-nya sendiri. Juga empat.", "Qiuyuan: his three special Heavy Attacks, plus his own Echo. Also four."],
        ["Healer: satu, dari Echo-nya.", "Healers: one, from their Echo."],
        ["Serangan yang memberi Echo Skill DMG belum tentu dihitung. Kanen mengingatkan keduanya berbeda.", "An attack that deals Echo Skill DMG does not always count. Kanen points out that the two are different."],
      ],
    }),
    b("Boleh tetap di lapangan selama Maestro?", "Can you stay on the field during Maestro?", "Boleh, dan enak untuk menjelajah sendirian. Untuk bos, ganti karakter.", "You can, and it is nice for exploring alone. Against bosses, swap out.", {
      butir: [
        ["Basic Attack memerintah Hecate. Sesudah dua serangan biasa, yang ketiga selalu serangan kuat.", "Basic Attack gives Hecate orders. After two basic attacks, the third is always a strong one."],
        ["Tombol dodge membuat Hecate menghindar, dan lompat mengembalikan posisinya.", "The dodge button makes Hecate dodge, and jump resets her position."],
        ["Hati-hati: kalau Hecate terkena serangan, Phrolova ikut terluka.", "Careful: when Hecate is hit, Phrolova takes the damage too."],
        ["Kamu tidak mendapat Aftersound, dan teman setimmu tidak bermain.", "You gain no Aftersound, and your teammates do not get to play."],
      ],
    }),
    b("Kapan kembali ke Phrolova?", "When do you go back to Phrolova?", "Saat Maestro hampir habis, lewat Intro Skill. Kembali ke Phrolova selalu mengakhiri Maestro dan menghapus notnya.", "When Maestro is almost over, through an Intro Skill. Going back to Phrolova always ends Maestro and clears her notes.", {
      butir: [
        ["Dengan Intro Skill: Suite of Immortality keluar, sekitar 596% ATK di level 10.", "With an Intro Skill: Suite of Immortality comes out, about 596% of ATK at level 10."],
        ["Tanpa Intro Skill: cuma Curtain Call, dan kesempatan Suite of Immortality hilang.", "Without an Intro Skill: just Curtain Call, and your chance at Suite of Immortality is gone."],
        ["Jadi pastikan karakter sebelum dia keluar dengan Concerto Energy penuh.", "So make sure the character before her leaves with full Concerto Energy."],
      ],
    }),
    b("Outro Skill-nya", "Her Outro Skill", "Karakter berikutnya mendapat 20% Havoc DMG dan 25% Heavy Attack DMG Amplification, selama 14 detik atau sampai dia diganti.", "The next character gains 20% Havoc DMG and 25% Heavy Attack DMG Amplification, for 14 seconds or until they leave.", {
      foto: [v("phrolova-outro", "Hecate membantu karakter berikutnya", "Hecate helping the next character")],
      butir: [
        ["Kalau Maestro aktif, Hecate langsung memakai 2 serangan kuat.", "If Maestro is active, Hecate uses 2 strong attacks right away."],
        ["Paling berguna untuk Roccia, Galbrena, atau Qiuyuan, yang memakai Heavy Attack.", "Most useful for Roccia, Galbrena or Qiuyuan, who use Heavy Attacks."],
      ],
    }),
    b("Di mana menaruh Echo Skill?", "Where do you put Echo Skill?", "WW Echoes memakainya sebelum pasangan not terakhir, dan Kanen tepat sesudah pasangan pertama. Draugwen menunggu sampai sesudah Scarlet Coda.", "WW Echoes uses it before the last pair of notes, and Kanen right after the first pair. Draugwen waits until after Scarlet Coda.", {
      butir: [
        ["Sebelum Scarlet Coda: kamu mendapat Cadenza, dan efek Lethean Elegy bisa sudah aktif saat Scarlet Coda keluar.", "Before Scarlet Coda: you get a Cadenza, and the Lethean Elegy effect can already be active when Scarlet Coda lands."],
        ["Sesudah Scarlet Coda: kamu tidak mendapat not baru, karena not tidak masuk saat Resonance Liberation menunggu.", "After Scarlet Coda: you get no new note, because none come in while Resonance Liberation is waiting."],
        ["Saran kami: sebelum pasangan not terakhir, terutama dengan Lethean Elegy, karena efeknya cuma 12 detik.", "Our advice: before the last pair of notes, especially with Lethean Elegy, because its effect only lasts 12 seconds."],
      ],
    }),
    b("Rotasi Draugwen: potong dengan dodge", "Draugwen's rotation: cancel with dodge", "Menghindar sesudah Basic Attack tahap 3 memotong animasinya. Ini versi sesudah Intro Skill.", "Dodging after Basic Attack stage 3 cuts the animation short. This is the version after Intro Skill.", {
      langkah: [
        ["Intro Skill, 1 Basic Attack (tahap 3), dodge, lalu 1 Basic Attack.", "Intro Skill, 1 Basic Attack (stage 3), dodge, then 1 Basic Attack."],
        ["Resonance Skill, lalu 1 Basic Attack.", "Resonance Skill, then 1 Basic Attack."],
        ["3 Basic Attack, dodge, lalu 1 Basic Attack.", "3 Basic Attacks, dodge, then 1 Basic Attack."],
        ["Scarlet Coda, Echo Skill, Resonance Liberation, lalu ganti.", "Scarlet Coda, Echo Skill, Resonance Liberation, then swap."],
      ],
    }),
    b("Target stat", "Stat targets", "Dari WW Echoes, di luar pertarungan. Dia tidak butuh Energy Regen sama sekali.", "From WW Echoes, outside of battle. She needs no Energy Regen at all.", {
      butir: [
        ["Crit. Rate: 70%, tanpa menghitung bonus set-nya.", "Crit. Rate: 70%, not counting her set bonus."],
        ["Crit. DMG: 260%.", "Crit. DMG: 260%."],
        ["ATK: 2.200.", "ATK: 2,200."],
        ["Havoc DMG: 82%. Ini datang sendiri dari Echo yang benar.", "Havoc DMG: 82%. The right Echoes give you this by themselves."],
      ],
    }),
    b("Hati-hati: Crit. Rate bisa kelebihan", "Careful: you can have too much Crit. Rate", "Set Dream of the Lost memberi 20% Crit. Rate. Jadi lebih dari 80% dari sumber lain terbuang.", "The Dream of the Lost set gives 20% Crit. Rate. So anything above 80% from other sources is wasted.", {
      butir: [
        ["Dengan Lethean Elegy atau Stringmaster, pakai Crit. DMG di Echo COST 4. Ini juga saran Kuro Games.", "With Lethean Elegy or Stringmaster, use Crit. DMG on the COST 4 Echo. Kuro Games suggests this too."],
        ["Dengan Cosmic Ripples atau Whispers of Sirens, Crit. Rate di COST 4 biasanya lebih aman.", "With Cosmic Ripples or Whispers of Sirens, Crit. Rate on COST 4 is usually safer."],
      ],
    }),
    b("Set Echo terbaik", "Best Echo set", "Dream of the Lost ×3, ditambah dua buah Havoc Eclipse atau Midnight Veil. Kuro Games dan panduan pemain sama-sama menaruhnya di urutan pertama.", "Dream of the Lost ×3, plus two pieces of Havoc Eclipse or Midnight Veil. Kuro Games and the player guides all put this first.", {
      pajang: ["Dream of the Lost", "Havoc Eclipse", "Midnight Veil"],
      butir: [
        ["Dream of the Lost: Crit. Rate 20% dan Echo Skill DMG 35%, selama Resonance Energy-nya 0. Untuk Phrolova itu selalu.", "Dream of the Lost: 20% Crit. Rate and 35% Echo Skill DMG while her Resonance Energy is 0. For Phrolova that is always."],
        ["Havoc Eclipse atau Midnight Veil: Havoc DMG 10%. Dua buah memberi bonus yang sama, jadi pilih stat yang lebih bagus.", "Havoc Eclipse or Midnight Veil: 10% Havoc DMG. Two pieces give the same bonus, so pick whichever has better stats."],
        ["WW Echoes juga menyebut dua buah Frosty Resolve sebagai pilihan kedua: Resonance Skill DMG 12%.", "WW Echoes also lists two pieces of Frosty Resolve as a second option: 12% Resonance Skill DMG."],
      ],
    }),
    b("Echo mana yang dipasang?", "Which Echoes to equip?", "Susunan 4-3-3-1-1. Nightmare: Hecate di slot utama, sisanya bebas selama jumlah set-nya pas.", "A 4-3-3-1-1 layout. Nightmare: Hecate goes in the main slot, the rest is open as long as the set counts are right.", {
      ikon: [["Nightmare: Hecate"], ["Chop Chop", "Nightmare: Tambourinist"], [], []],
      butir: [
        ["COST 4: Nightmare: Hecate. Slot utama memberi Havoc DMG 12% dan Echo Skill DMG 20%.", "COST 4: Nightmare: Hecate. The main slot gives 12% Havoc DMG and 20% Echo Skill DMG."],
        ["COST 3: Chop Chop dan Nightmare: Tambourinist. Dengan Hecate, set Dream of the Lost langsung lengkap.", "COST 3: Chop Chop and Nightmare: Tambourinist. Together with Hecate, that completes Dream of the Lost."],
        ["COST 1: dua yang berbeda dari Havoc Eclipse, misalnya Havoc Warrior dan Baby Roseshroom.", "COST 1: two different ones from Havoc Eclipse, such as Havoc Warrior and Baby Roseshroom."],
        ["Atau dari Midnight Veil, misalnya Fae Ignis dan Nimbus Wraith.", "Or from Midnight Veil, such as Fae Ignis and Nimbus Wraith."],
      ],
    }),
    b("Stat utama Echo", "Echo main stats", "Kuro Games dan Kanen sama-sama memilih ini.", "Kuro Games and Kanen both pick these.", {
      butir: [
        ["COST 4: Crit. DMG, atau Crit. Rate kalau Crit. Rate-mu masih rendah.", "COST 4: Crit. DMG, or Crit. Rate if yours is still low."],
        ["COST 3: Havoc DMG di keduanya. Draugwen menganggap ATK% di salah satunya juga boleh.", "COST 3: Havoc DMG on both. Draugwen considers ATK% on one of them fine too."],
        ["COST 1: ATK%.", "COST 1: ATK%."],
      ],
    }),
    b("Substat", "Substats", "Crit. Rate dan Crit. DMG dulu. Untuk urutan berikutnya panduan berbeda pendapat. Energy Regen tidak berguna untuknya.", "Crit. Rate and Crit. DMG first. Guides disagree on what comes next. Energy Regen does nothing for her.", {
      butir: [
        ["Crit. Rate dan Crit. DMG: satu substat menambah sekitar 4,7% DMG di hitungan Kanen.", "Crit. Rate and Crit. DMG: one substat adds about 4.7% damage in Kanen's figures."],
        ["ATK%: sekitar 2,8%, jadi nomor dua untuk Kanen.", "ATK%: about 2.8%, so second for Kanen."],
        ["Resonance Skill DMG: sekitar 1,7% untuk Kanen. WW Echoes dan Draugwen justru menaruhnya di atas ATK%.", "Resonance Skill DMG: about 1.7% for Kanen. WW Echoes and Draugwen put it above ATK% instead."],
        ["ATK biasa: sekitar 1,6%.", "Flat ATK: about 1.6%."],
      ],
    }),
    b("Belum punya set-nya?", "Don't have the set yet?", "Haruyuki Noheka menyarankan Havoc Eclipse ×5 dengan Nightmare: Crownless. Draugwen juga menaruhnya di urutan kedua.", "Haruyuki Noheka suggests Havoc Eclipse ×5 with Nightmare: Crownless. Draugwen ranks it second as well.", {
      pajang: ["Havoc Eclipse", "Nightmare: Crownless"],
      butir: [
        ["5 buah: Havoc DMG 7,5% lagi sesudah Basic Attack atau Heavy Attack, sampai 4 stack.", "5 pieces: another 7.5% Havoc DMG after Basic Attack or Heavy Attack, up to 4 stacks."],
        ["Tiap stack cuma 15 detik, jadi sebagian waktu Maestro tidak mendapatnya. Ini kesimpulan kami.", "Each stack only lasts 15 seconds, so part of Maestro goes without it. This is our own reading."],
      ],
    }),
    b("Senjata khasnya: Lethean Elegy", "Her signature weapon: Lethean Elegy", "Pilihan terbaiknya dengan jarak besar. Kedua jenis DMG-nya naik sekaligus.", "Her best choice by a wide margin. Both of her damage types go up at once.", {
      foto: [senjata("Lethean Elegy", "Lethean Elegy, senjata khas Phrolova", "Lethean Elegy, Phrolova's signature weapon")],
      butir: [
        ["Crit. Rate 24,3% dan ATK 12%.", "24.3% Crit. Rate and 12% ATK."],
        ["Sesudah memberi Echo Skill DMG, selama 12 detik: Resonance Skill DMG 32% lebih besar, Echo Skill DMG 32% lebih besar (Amplification), dan 8% DEF musuh diabaikan.", "For 12 seconds after dealing Echo Skill DMG: 32% Resonance Skill DMG Bonus, 32% Echo Skill DMG Amplification, and 8% of the target's DEF is ignored."],
        ["Selama Maestro efeknya terus diperbarui, karena serangan Hecate dihitung sebagai Echo Skill DMG.", "During Maestro it keeps refreshing, because Hecate's attacks count as Echo Skill DMG."],
        ["Datang dan pergi bersama banner Phrolova, jadi sekarang tidak tersedia.", "It comes and goes with Phrolova's banner, so it is not available right now."],
      ],
    }),
    b("Senjata pengganti 5★", "5★ substitute weapons", "Persentasenya dari Kanen, dengan Cosmic Ripples sebagai 100%. Selisih tiga senjata terbawah kecil, jadi pakai yang sudah kamu punya.", "Percentages are from Kanen, with Cosmic Ripples as 100%. The bottom three are close, so use whichever you already own.", {
      ikon: "awal",
      butir: [
        ["Lethean Elegy: 128%. Di kartunya tertulis 123%, tapi Kanen mengoreksinya.", "Lethean Elegy: 128%. The card says 123%, but Kanen corrected it."],
        ["Stringmaster: 106%. Crit. Rate 36%, dan ATK tambahan saat dia di luar lapangan.", "Stringmaster: 106%. 36% Crit. Rate, and extra ATK while she is off the field."],
        ["Whispers of Sirens: 105%. Yang berguna terutama Crit. DMG 72%.", "Whispers of Sirens: 105%. Mostly useful for its 72% Crit. DMG."],
        ["Cosmic Ripples: 100%. Dari banner senjata standar, dengan ATK 53,9%.", "Cosmic Ripples: 100%. From the standard weapon banner, with 53.9% ATK."],
      ],
    }),
    b("Senjata 4★", "4★ weapons", "Cuma untuk sementara. Kanen menyarankan mencari Cosmic Ripples dari banner standar, karena lebih kuat.", "Only as a stopgap. Kanen suggests going for Cosmic Ripples from the standard banner, because it is stronger.", {
      ikon: "awal",
      butir: [
        ["Augment: Crit. Rate 20,2%, dan ATK 15% selama 15 detik sesudah Resonance Liberation. Pilihan 4★ pertama WW Echoes.", "Augment: 20.2% Crit. Rate, and 15% ATK for 15 seconds after Resonance Liberation. WW Echoes' first 4★ pick."],
        ["Fusion Accretion: ATK, ditambah ATK 10% selama 16 detik sesudah Resonance Skill. Pilihan 4★ pertama Draugwen.", "Fusion Accretion: ATK, plus 10% ATK for 16 seconds after Resonance Skill. Draugwen's first 4★ pick."],
      ],
    }),
    b("Kenapa Stringmaster tidak lebih tinggi?", "Why is Stringmaster not higher?", "Banyak pemain punya senjata ini, jadi pertanyaannya sering muncul. Jawabannya ada di Maestro.", "Many players own this weapon, so the question comes up a lot. The answer is in Maestro.", {
      pajang: ["Stringmaster"],
      butir: [
        ["Maestro sudah memberi ATK 120%. Tambahan ATK dari senjata jadi kurang terasa, kata Draugwen.", "Maestro already gives 120% ATK. More ATK from a weapon adds less on top of that, says Draugwen."],
        ["Bonus ATK utamanya butuh Resonance Skill DMG tiap 5 detik. Hecate memberi Echo Skill DMG, jadi bonus itu berhenti. Ini kesimpulan kami.", "Its main ATK bonus needs Resonance Skill DMG every 5 seconds. Hecate deals Echo Skill DMG, so that bonus stops. This is our own reading."],
      ],
    }),
    b("Cantarella atau senjata khasnya dulu?", "Cantarella or her signature weapon first?", "Keduanya sama kuat di hitungan Kanen: 28,12% dan 28,03%. Jadi pilih menurut akunmu.", "They are equal in Kanen's figures: 28.12% and 28.03%. So go by your account.", {
      ikon: [["Cantarella"], ["Lethean Elegy"], ["Stringmaster"]],
      butir: [
        ["Cantarella: juga menyembuhkan, dan berguna di tim lain.", "Cantarella: she heals too, and is useful on other teams."],
        ["Lethean Elegy: tanpa 50/50, dan kamu bisa memakai Taoqi sebagai pengganti Cantarella.", "Lethean Elegy: no 50/50, and you can use Taoqi in Cantarella's place."],
        ["Sudah punya Stringmaster dan bisa mengambil keduanya? Lethean Elegy untuk Phrolova, Stringmaster untuk Cantarella.", "Already own Stringmaster and can get both? Lethean Elegy for Phrolova, Stringmaster for Cantarella."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill priority", "Resonance Liberation dulu, lalu Normal Attack dan Forte Circuit. Tiga ini memberi sekitar 91% DMG-nya.", "Resonance Liberation first, then Normal Attack and Forte Circuit. These three make up about 91% of her damage.", {
      butir: [
        ["Resonance Liberation: sekitar 39% di hitungan Kanen. Isinya semua serangan Hecate.", "Resonance Liberation: about 39% in Kanen's figures. It holds all of Hecate's attacks."],
        ["Normal Attack: sekitar 34%. Di sinilah Scarlet Coda.", "Normal Attack: about 34%. This is where Scarlet Coda is."],
        ["Forte Circuit: sekitar 17%.", "Forte Circuit: about 17%."],
        ["Intro Skill: sekitar 7%. Resonance Skill: sekitar 2%. Keduanya paling akhir.", "Intro Skill: about 7%. Resonance Skill: about 2%. Leave these two for last."],
        ["Buka kedua Inherent Skill sebelum semuanya. Tanpa itu tidak ada Cadenza dan tidak ada bonus Crit. DMG.", "Unlock both Inherent Skills before any of this. Without them there is no Cadenza and no Crit. DMG bonus."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Dua tim pertama disarankan Kuro Games di Resonator Review-nya. Sisanya dari panduan pemain.", "Kuro Games recommends the first two teams in its Resonator Review. The rest come from player guides.", {
      ikon: [["Phrolova", "Qiuyuan", "Shorekeeper"], ["Phrolova", "Cantarella", "Shorekeeper"], ["Phrolova", "Cantarella", "Qiuyuan"], ["Phrolova", "Cantarella", "Roccia"], ["Phrolova", "Cantarella", "Galbrena"], ["Phrolova", "Taoqi", "Verina"]],
      butir: [
        ["Phrolova, Qiuyuan, Shorekeeper: kalau kamu tidak punya Cantarella.", "Phrolova, Qiuyuan, Shorekeeper: if you do not own Cantarella."],
        ["Phrolova, Cantarella, Shorekeeper: paling aman, dengan dua penyembuh.", "Phrolova, Cantarella, Shorekeeper: the safest, with two healers."],
        ["Phrolova, Cantarella, Qiuyuan: hampir sama kuat, dan Hecate paling sibuk.", "Phrolova, Cantarella, Qiuyuan: almost as strong, and it keeps Hecate the busiest."],
        ["Phrolova, Cantarella, Roccia: tim Havoc penuh.", "Phrolova, Cantarella, Roccia: the all-Havoc team."],
        ["Phrolova, Cantarella, Galbrena: dua DPS sekaligus.", "Phrolova, Cantarella, Galbrena: two DPS characters at once."],
        ["Phrolova, Taoqi, Verina: tim murah.", "Phrolova, Taoqi, Verina: the budget team."],
      ],
    }),
    b("Siapa di slot ketiga bersama Cantarella?", "Who goes third with Cantarella?", "Shorekeeper, tapi bedanya kecil. Ini DPS tim di hitungan Kanen, Desember 2025.", "Shorekeeper, but the gap is small. This is team DPS in Kanen's figures, December 2025.", {
      ikon: "awal",
      butir: [
        ["Shorekeeper: 67,1 ribu.", "Shorekeeper: 67.1 thousand."],
        ["Qiuyuan: 66,9 ribu.", "Qiuyuan: 66.9 thousand."],
        ["Roccia: 64 ribu.", "Roccia: 64 thousand."],
        ["Verina: 63 ribu.", "Verina: 63 thousand."],
        ["Buling: 62 ribu di S6, 59 ribu di S0.", "Buling: 62 thousand at S6, 59 thousand at S0."],
      ],
    }),
    b("Kenapa Cantarella begitu cocok?", "Why does Cantarella fit so well?", "Buff-nya tepat untuk Scarlet Coda, dan skill-nya terus memanggil Hecate. Dia juga menyembuhkan tim.", "Her buffs are made for Scarlet Coda, and her skills keep calling on Hecate. She heals the team as well.", {
      butir: [
        ["Outro Skill-nya: 20% Havoc DMG dan 25% Resonance Skill DMG Amplification selama 14 detik.", "Her Outro Skill: 20% Havoc DMG and 25% Resonance Skill DMG Amplification for 14 seconds."],
        ["Buff itu hilang kalau Phrolova keluar. Jadi Cantarella harus masuk tepat sebelum Phrolova.", "The buff is gone once Phrolova leaves. So Cantarella has to go right before Phrolova."],
        ["Serangan Hecate tidak menghapus Hazy Dream milik Cantarella, sedangkan serangan teman setim lain menghapusnya.", "Hecate's attacks do not remove Cantarella's Hazy Dream, while other teammates' attacks do."],
      ],
    }),
    b("Urutan main dengan Cantarella dan healer", "Turn order with Cantarella and a healer", "Dari WW Echoes. Bisa dengan Shorekeeper, Verina, atau Baizhi.", "From WW Echoes. Works with Shorekeeper, Verina or Baizhi.", {
      pajang: ["Shorekeeper", "Cantarella", "Phrolova"],
      langkah: [
        ["Phrolova: Resonance Skill 2 kali, lalu keluar. Dua not pertama sudah menunggu.", "Phrolova: Resonance Skill 2 times, then leave. Her first two notes are waiting."],
        ["Healer: isi Concerto Energy sampai penuh.", "Healer: fill up Concerto Energy."],
        ["Cantarella: Intro Skill, Resonance Skill, Resonance Liberation, Heavy Attack, Resonance Skill, Echo Skill, 3 Basic Attack, Resonance Skill.", "Cantarella: Intro Skill, Resonance Skill, Resonance Liberation, Heavy Attack, Resonance Skill, Echo Skill, 3 Basic Attacks, Resonance Skill."],
        ["Phrolova: Intro Skill, 2 Basic Attack, Resonance Skill 2 kali, Echo Skill, Scarlet Coda, Resonance Liberation.", "Phrolova: Intro Skill, 2 Basic Attacks, Resonance Skill 2 times, Echo Skill, Scarlet Coda, Resonance Liberation."],
        ["Mulai putaran kedua, lewati langkah pertama. Phrolova butuh 3 Basic Attack dan 1 lanjutan lagi sesudah Echo Skill, karena notnya mulai dari nol. Ini hitungan kami.", "From the second loop on, skip the first step. Phrolova needs 3 more Basic Attacks and 1 follow-up after Echo Skill, because her notes start from zero. This is our own count."],
      ],
    }),
    b("Urutan main dengan Qiuyuan dan Shorekeeper", "Turn order with Qiuyuan and Shorekeeper", "Dari Draugwen, bagian yang diulang. Tanpa berganti di tengah giliran, supaya buff Qiuyuan tidak hilang.", "From Draugwen, the part you repeat. No swapping in the middle of a turn, so you do not lose Qiuyuan's buff.", {
      pajang: ["Phrolova", "Shorekeeper", "Qiuyuan"],
      langkah: [
        ["Phrolova: rotasi dengan dodge di atas.", "Phrolova: the dodge rotation above."],
        ["Shorekeeper: Intro Skill, 5 Basic Attack, Resonance Liberation, Heavy Attack, Resonance Skill, Echo Skill, 5 Basic Attack, Heavy Attack.", "Shorekeeper: Intro Skill, 5 Basic Attacks, Resonance Liberation, Heavy Attack, Resonance Skill, Echo Skill, 5 Basic Attacks, Heavy Attack."],
        ["Qiuyuan: Intro Skill, Echo Skill, Resonance Liberation, Resonance Skill, 2 Basic Attack, lalu tahan Heavy Attack sampai ketiga pukulannya keluar.", "Qiuyuan: Intro Skill, Echo Skill, Resonance Liberation, Resonance Skill, 2 Basic Attacks, then hold Heavy Attack until all three hits are out."],
        ["Kembali ke Phrolova, lalu ulangi.", "Back to Phrolova, then repeat."],
      ],
    }),
    b("Apakah Qiuyuan cukup bagus?", "Is Qiuyuan good enough?", "Ya. Cantarella tetap lebih kuat, tapi Kuro Games dan Draugwen sama-sama menyebut Qiuyuan sebagai pasangannya.", "Yes. Cantarella is still stronger, but Kuro Games and Draugwen both name Qiuyuan as a partner.", {
      butir: [
        ["Kalau kamu sudah punya Lethean Elegy, Kanen menilai kamu tidak perlu mengejar Cantarella. Qiuyuan atau bahkan Taoqi sudah cukup.", "If you already own Lethean Elegy, Kanen sees no need to chase Cantarella. Qiuyuan or even Taoqi will do."],
        ["Buff Echo Skill DMG 50% miliknya hilang begitu Phrolova keluar, jadi sebagian besar serangan Hecate tidak mendapatnya.", "His 50% Echo Skill DMG buff ends once Phrolova leaves, so most of Hecate's attacks miss out on it."],
        ["Tyizor (Mei 2026, di S2) mengganti Shorekeeper dengan Verina. Qiuyuan mengisi Forte Circuit dua kali, dan satu putaran tetap 25 sampai 26 detik.", "Tyizor (May 2026, at S2) uses Verina over Shorekeeper. Qiuyuan fills his Forte Circuit twice, and one loop still takes 25 to 26 seconds."],
      ],
    }),
    b("Tim murah: Taoqi dan Verina", "Budget team: Taoqi and Verina", "Outro Skill Taoqi menaikkan Resonance Skill DMG sebesar 38% selama 14 detik. Itu saja tugasnya, jadi dia tidak perlu build untuk DMG.", "Taoqi's Outro Skill Amplifies Resonance Skill DMG by 38% for 14 seconds. That is her whole job, so she needs no damage build.", {
      pajang: ["Verina", "Taoqi", "Phrolova"],
      langkah: [
        ["Phrolova: Resonance Skill 2 kali, lalu keluar.", "Phrolova: Resonance Skill 2 times, then leave."],
        ["Verina: isi Concerto Energy sampai penuh.", "Verina: fill up Concerto Energy."],
        ["Taoqi: Intro Skill, 3 Basic Attack, Resonance Skill, Resonance Liberation, 4 Basic Attack, Heavy Attack, 3 Basic Attack, Echo Skill.", "Taoqi: Intro Skill, 3 Basic Attacks, Resonance Skill, Resonance Liberation, 4 Basic Attacks, Heavy Attack, 3 Basic Attacks, Echo Skill."],
        ["Phrolova: giliran yang sama seperti di tim Cantarella, termasuk tambahannya mulai putaran kedua.", "Phrolova: the same turn as on the Cantarella team, including the extra hits from the second loop on."],
      ],
    }),
    b("Build untuk Taoqi", "Building Taoqi", "Kanen bahkan menyebut level 1 cukup, asal senjatanya Discord dan Energy Regen-nya pas.", "Kanen even says level 1 is fine, as long as she has Discord and enough Energy Regen.", {
      ikon: [["Discord"], ["Moonlit Clouds", "Impermanence Heron"], [], ["Lumi"]],
      butir: [
        ["Senjata: Discord, 4★ yang mengisi Concerto Energy.", "Weapon: Discord, a 4★ that fills Concerto Energy."],
        ["Echo: Moonlit Clouds ×5 dengan Impermanence Heron, dan Energy Regen di kedua COST 3.", "Echoes: Moonlit Clouds ×5 with Impermanence Heron, and Energy Regen on both COST 3."],
        ["Energy Regen: sekitar 170% sampai 180%. Dengan S5 cukup 120%, kata Kanen.", "Energy Regen: about 170% to 180%. With S5, 120% is enough, says Kanen."],
        ["Punya Lumi? Outro Skill-nya juga 38%, tapi cuma 10 detik.", "Have Lumi? Her Outro Skill is also 38%, but only for 10 seconds."],
      ],
    }),
    b("Kenapa bukan Danjin atau Havoc Rover?", "Why not Danjin or Havoc Rover?", "Kanen menaruh Danjin di bawah Taoqi, dan menilai Havoc Rover tidak sepadan. Pendapat Draugwen soal Rover berbeda.", "Kanen puts Danjin behind Taoqi, and does not think Havoc Rover is worth it. Draugwen sees Rover differently.", {
      ikon: [["Danjin"], ["Rover"], ["Taoqi"]],
      butir: [
        ["Danjin: 23% Havoc DMG Amplification. Lebih kecil dari Taoqi, dan lebih sulit dimainkan.", "Danjin: 23% Havoc DMG Amplification. Less than Taoqi gives, and harder to play."],
        ["Havoc Rover: gratis, dan menurunkan Havoc RES musuh. Draugwen memakainya di tim murahnya dengan Verina.", "Havoc Rover: free, and lowers enemy Havoc RES. Draugwen uses Rover on a budget team with Verina."],
        ["Jangan pakai Taoqi dan Danjin bersama. Buff keduanya cuma untuk karakter berikutnya, jadi satu terbuang.", "Do not run Taoqi and Danjin together. Both only buff the next character, so one goes to waste."],
      ],
    }),
    b("Tim dengan Roccia", "The Roccia team", "Roccia menguatkan Cantarella, Cantarella menguatkan Phrolova, dan Phrolova menguatkan Roccia. Cantarella satu-satunya penyembuh.", "Roccia buffs Cantarella, Cantarella buffs Phrolova, and Phrolova buffs Roccia. Cantarella is the only healer.", {
      pajang: ["Roccia", "Cantarella", "Phrolova"],
      langkah: [
        ["Phrolova: Resonance Skill 2 kali, lalu keluar.", "Phrolova: Resonance Skill 2 times, then leave."],
        ["Roccia: 4 Basic Attack, Resonance Liberation, Resonance Skill, lalu 3 Basic Attack yang diperkuat.", "Roccia: 4 Basic Attacks, Resonance Liberation, Resonance Skill, then 3 enhanced Basic Attacks."],
        ["Cantarella, lalu Phrolova: sama seperti di tim healer.", "Cantarella, then Phrolova: the same as on the healer team."],
      ],
    }),
    b("Tim dengan Galbrena", "The Galbrena team", "Draugwen menyebutnya sebagai tim dua DPS, dengan Cantarella untuk keduanya. Galbrena memakai Heavy Attack, jadi Outro Skill Phrolova berguna.", "Draugwen lists it as a double DPS team, with Cantarella feeding both. Galbrena uses Heavy Attacks, so Phrolova's Outro Skill helps.", {
      pajang: ["Phrolova", "Galbrena", "Cantarella"],
      butir: [
        ["Urutannya: Phrolova, Galbrena, Cantarella, lalu kembali ke Phrolova.", "The order: Phrolova, Galbrena, Cantarella, then back to Phrolova."],
        ["Kanen lebih suka memisahkan mereka: Galbrena dengan Qiuyuan, Phrolova dengan Cantarella atau Taoqi. Jadi kamu punya dua tim.", "Kanen would rather split them up: Galbrena with Qiuyuan, Phrolova with Cantarella or Taoqi. That way you have two teams."],
      ],
    }),
    b("Bagaimana dengan Lucilla, Lily, dan Anna?", "What about Lucilla, Lily and Anna?", "Lucilla cocok. Lily bisa, tapi sebagian buff-nya terbuang. Anna bukan pilihan yang jelas.", "Lucilla fits. Lily works, but part of her buff is wasted. Anna is not an obvious fit.", {
      ikon: [["Lucilla"], ["Lily"], ["Anna"]],
      butir: [
        ["Lucilla: di mode Echo dia menaikkan Echo Skill DMG. WW Echoes memasangkannya dengan Phrolova dan Cantarella (Juni 2026).", "Lucilla: in Echo mode she raises Echo Skill DMG. WW Echoes pairs her with Phrolova and Cantarella (June 2026)."],
        ["Lily: buff-nya cuma untuk karakter yang sedang di lapangan, sedangkan Hecate menyerang dari luar. Shorekeeper lebih baik di sini.", "Lily: her buff is only for the character on the field, while Hecate attacks from off it. Shorekeeper is better here."],
        ["Anna: pemain di chat berbeda pendapat, dan beberapa meragukannya. Jangan menariknya khusus untuk Phrolova.", "Anna: players in chat disagree, and several doubt it. Do not pull her just for Phrolova."],
      ],
    }),
    b("Healer terbaik untuknya", "Her best healer", "Shorekeeper, disusul sangat dekat oleh Mornye. Verina cukup untuk semua konten biasa.", "Shorekeeper, with Mornye very close behind. Verina is enough for all regular content.", {
      ikon: [["Shorekeeper", "Mornye"], ["Verina"], ["Buling"], ["Chisa"]],
      butir: [
        ["Alex & Noela Gaming (Januari 2026) menghitung 1,63 dengan Shorekeeper dan 1,61 dengan Mornye, bersama Cantarella. Angkanya DMG tim per putaran, cuma untuk membandingkan.", "Alex & Noela Gaming (January 2026) get 1.63 with Shorekeeper and 1.61 with Mornye, alongside Cantarella. It is team damage per rotation, only for comparison."],
        ["Verina: pilihan gratis terbaik, dan sedikit lebih cepat dari Buling.", "Verina: the best free option, and slightly faster than Buling."],
        ["Buling: pakai kalau Verina sudah di tim lain.", "Buling: use her if Verina is on another team."],
        ["Chisa: kurang cocok. Dia lebih berguna di tim Negative Status, kata Kanen.", "Chisa: not a good fit. She does more on Negative Status teams, says Kanen."],
      ],
    }),
    b("Build untuk Cantarella di tim ini", "Building Cantarella for this team", "Dia harus keluar dengan Concerto Energy penuh tepat sebelum Phrolova. DMG-nya sendiri nomor dua.", "She has to leave with full Concerto Energy right before Phrolova. Her own damage comes second.", {
      ikon: [["Moonlit Clouds"], ["Midnight Veil"], ["Stringmaster", "Whispers of Sirens"], []],
      butir: [
        ["Dengan Shorekeeper: Moonlit Clouds ×5, di kartu Kanen. ATK-nya jatuh ke Phrolova.", "With Shorekeeper: Moonlit Clouds ×5, on Kanen's card. The ATK goes to Phrolova."],
        ["Dengan Roccia: Midnight Veil ×5, yang memberi Phrolova 15% Havoc DMG.", "With Roccia: Midnight Veil ×5, which gives Phrolova 15% Havoc DMG."],
        ["Senjata: Whispers of Sirens adalah senjata khasnya, tapi cuma menambah sekitar 1,8% untuk tim di hitungan Kanen.", "Weapon: Whispers of Sirens is her signature weapon, but only adds about 1.8% for the team in Kanen's figures."],
        ["Energy Regen: 140%, saran WW Echoes.", "Energy Regen: 140%, as WW Echoes suggests."],
      ],
    }),
    b("Build untuk Qiuyuan di tim ini", "Building Qiuyuan for this team", "Kanen menyarankan Law of Harmony ×3 dengan Fallacy of No Return. Healer-nya lalu memakai Moonlit Clouds.", "Kanen suggests Law of Harmony ×3 with Fallacy of No Return. The healer then uses Moonlit Clouds.", {
      pajang: ["Law of Harmony", "Fallacy of No Return", "Moonlit Clouds"],
      butir: [
        ["Law of Harmony menaikkan Echo Skill DMG seluruh tim, jadi Hecate juga mendapatnya di luar lapangan.", "Law of Harmony raises Echo Skill DMG for the whole team, so Hecate gets it off the field too."],
        ["Build lengkapnya ada di halaman Qiuyuan.", "His full build is on the Qiuyuan page."],
      ],
    }),
    b("Resonance Chain: mana yang berharga?", "Resonance Chain: which ones are worth it?", "S0 sudah cukup. Kalau mau lebih, kebanyakan panduan menyebut S2, S3, dan S6.", "S0 is enough. If you want more, most guides name S2, S3 and S6.", {
      butir: [
        ["S1: kedua serangan lanjutan +80%. Di luar pertarungan, notnya terisi sampai dua Cadenza.", "S1: both follow-up attacks get +80%. Out of combat, her notes refill to two Cadenza."],
        ["S2: Scarlet Coda +75%, dan langsung memberi 14 Aftersound. Jadi 24 stack tercapai di Scarlet Coda pertama.", "S2: Scarlet Coda gets +75%, and gives 14 Aftersound at once. So you reach 24 stacks with the first Scarlet Coda."],
        ["S3: Echo Skill DMG +80% (Amplification), dan Scarlet Coda mengubah semua not menjadi Cadenza.", "S3: Echo Skill DMG is Amplified by 80%, and Scarlet Coda turns every note into Cadenza."],
        ["S4: memakai Echo Skill memberi seluruh tim 20% DMG semua elemen selama 30 detik.", "S4: casting Echo Skill gives the whole team 20% DMG of all Attributes for 30 seconds."],
        ["S5: musuh di dekatnya tertahan 4 detik saat Maestro mulai, tapi efek itu berhenti kalau kamu ganti karakter. DMG yang diterimanya berkurang 30% selama Maestro.", "S5: nearby enemies are held for 4 seconds when Maestro starts, but that ends if you swap out. She takes 30% less damage during Maestro."],
        ["S6: serangan kuat Hecate +24%. Selama Maestro, musuh juga menerima 40% lebih banyak DMG dari dia dan Hecate saat dia di luar lapangan.", "S6: Hecate's strong attacks get +24%. During Maestro, enemies also take 40% more damage from her and Hecate while she is off the field."],
      ],
    }),
    b("Resonance Chain dalam angka", "Resonance Chain in numbers", "DPS dibanding S0, dari kartu Kanen. Draugwen menyebut S3 sebagai tempat berhenti terbaik.", "DPS compared with S0, from Kanen's card. Draugwen calls S3 the best place to stop.", {
      butir: [
        ["S1: 112%.", "S1: 112%."],
        ["S2: 144%.", "S2: 144%."],
        ["S3: 164%.", "S3: 164%."],
        ["S4 dan S5: 177%.", "S4 and S5: 177%."],
        ["S6: 241%.", "S6: 241%."],
        ["Ambil Lethean Elegy sebelum S1. WW Echoes dan Draugwen sama-sama menyarankannya.", "Get Lethean Elegy before S1. WW Echoes and Draugwen both advise it."],
      ],
    }),
    b("Phrolova di konten endgame", "Phrolova in endgame modes", "Paling kuat lawan kelompok musuh dan pertarungan panjang, karena Aftersound terus bertambah.", "She is at her best against groups and in long fights, because Aftersound keeps building.", {
      butir: [
        ["Whimpering Wastes: kekuatannya ada di sini. Scarlet Coda dan Hecate sama-sama menarik musuh.", "Whimpering Wastes: this is her strong suit. Scarlet Coda and Hecate both pull enemies in."],
        ["Bos yang sering pindah: Hecate tetap mengejar. Warichan memberi timnya dengan Cantarella dan Roccia nilai tinggi untuk itu (April 2026).", "Bosses that move around: Hecate keeps chasing. Warichan rates her team with Cantarella and Roccia highly for that (April 2026)."],
        ["Bos yang sering menghindar atau terbang, seperti Hyvatia: sulit. Serangan yang meleset berarti not yang hilang.", "Bosses that dodge or fly a lot, like Hyvatia: hard. A missed attack is a missed note."],
        ["Endstate Matrix: di versi 3.5 JesusXGR memilih General Enhancement untuknya, bukan jalur Echo Skill.", "Endstate Matrix: in version 3.5 JesusXGR picked General Enhancement for her, not the Echo Skill circuit."],
      ],
    }),
    b("Kesalahan yang paling sering", "The most common mistakes", "Kalau DMG-nya terasa rendah, cek ini dulu sebelum mencari Echo baru.", "If her damage feels low, check these before farming new Echoes.", {
      butir: [
        ["Menahan Resonance Liberation. Notnya hilang, dan Hecate tidak pernah datang.", "Holding Resonance Liberation. The notes are gone, and Hecate never shows up."],
        ["Kembali ke Phrolova terlalu cepat. Maestro langsung berakhir.", "Going back to Phrolova too early. Maestro ends at once."],
        ["Tim tanpa banyak Echo Skill. Hecate lalu cuma memakai serangan biasanya.", "A team with few Echo Skills. Hecate then only uses her basic attacks."],
        ["Dua teman setim dengan Echo utama yang sama. Yang kedua tidak dihitung.", "Two teammates with the same main Echo. The second one does not count."],
        ["Mengejar Energy Regen di Echo. Dia tidak memakainya.", "Farming Energy Regen on her Echoes. She does not use it."],
      ],
    }),
    b("Bahan untuk menaikkannya", "Materials to raise her", "Dari level 1 ke 90, dengan semua skill ke 10.", "From level 1 to 90, with every skill at 10.", {
      ikon: "teks",
      butir: [
        ["Level: Truth in Lies ×46 dan \"Afterlife\" ×60.", "Levels: Truth in Lies ×46 and \"Afterlife\" ×60."],
        ["Skill: The Netherworld's Stare ×26, dari bos mingguan.", "Skills: The Netherworld's Stare ×26, from a weekly boss."],
        ["Polygon Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Polygon Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Helix untuk skill: Lento ×25, Adagio ×28, Andante ×55, Presto ×67.", "Helix for skills: Lento ×25, Adagio ×28, Andante ×55, Presto ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm her materials", "Hampir semuanya di Rinascita. Dari rute WW Echoes dan wiki komunitas.", "Almost all of it is in Rinascita. From WW Echoes' route and the community wiki.", {
      ikon: "teks",
      butir: [
        ["Truth in Lies: bos Fenrico di Lumen Tower, Fabricatorium of the Deep. Sekali ambil 60 Waveplate.", "Truth in Lies: the boss Fenrico at Lumen Tower, Fabricatorium of the Deep. 60 Waveplates per claim."],
        ["\"Afterlife\": 49 bisa dipetik di Fabricatorium of the Deep, 29 di antaranya di The Lost Beyond. Danvers di Silver Helmet, Septimont menjual 15 tiap minggu, masing-masing 3.000 Shell Credit.", "\"Afterlife\": you can pick 49 in the Fabricatorium of the Deep, 29 of them in The Lost Beyond. Danvers at the Silver Helmet in Septimont sells 15 each week, at 3,000 Shell Credits apiece."],
        ["The Netherworld's Stare: bos mingguan Hecate, di Beyond the Crimson Curtain, barat laut Ragunna.", "The Netherworld's Stare: the weekly boss Hecate, in Beyond the Crimson Curtain, northwest of Ragunna."],
        ["Polygon Core: dari musuh seperti Chop Chop dan Cuddle Wuddle, atau Forgery Challenge di Rinascita.", "Polygon Core: from enemies like Chop Chop and Cuddle Wuddle, or the Forgery Challenge in Rinascita."],
        ["Helix: Forgery Challenge Misty Forest atau Abyss of Initiation.", "Helix: the Forgery Challenges Misty Forest or Abyss of Initiation."],
      ],
    }),
    b("Tempat mencari Echo-nya", "Where to farm her Echoes", "Echo versi Nightmare ada di Fabricatorium of the Deep, dan tidak memakai Waveplate.", "The Nightmare Echoes are in the Fabricatorium of the Deep, and cost no Waveplates.", {
      ikon: [["Nightmare: Hecate"], ["Nightmare: Tambourinist"], ["Chop Chop"]],
      butir: [
        ["Nightmare: Hecate: bos yang muncul lagi tidak lama sesudah dikalahkan.", "Nightmare: Hecate: a boss that comes back shortly after you beat it."],
        ["Nightmare: Tambourinist: dari Nightmare Nest di sana. Tiap Nest memberi 36 musuh per hari.", "Nightmare: Tambourinist: from the Nightmare Nest there. Each Nest gives you 36 enemies per day."],
        ["Chop Chop: musuh biasa, dan sekaligus memberi Polygon Core.", "Chop Chop: a regular enemy, and it drops Polygon Core too."],
      ],
    }),
  ],
};

export const phrolova = halaman("phrolova", "Phrolova", isi, {
  judul: n("Phrolova di Wuthering Waves", "Wuthering Waves Phrolova Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Enam not, Scarlet Coda, tim dengan dan tanpa Cantarella", "Six notes, Scarlet Coda, teams with and without Cantarella"),
  ringkas: n("Kumpulkan enam not, pakai Scarlet Coda, lalu keluar dan biarkan Hecate menyerang.", "Collect six notes, use Scarlet Coda, then swap out and let Hecate do the work."),
  utama: { posisi: "50% 35%", id: "Phrolova, Havoc 5★, rilis di versi 2.5", en: "Phrolova, 5★ Havoc, from Version 2.5" },
  fakta: [
    [n("Peran", "Role"), n("DPS Havoc yang menyerang dari luar lapangan", "Havoc DPS who attacks from off the field")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Havoc, Rectifier", "Havoc, Rectifier")],
    [n("Senjata", "Weapon"), n("Lethean Elegy. Gantinya Stringmaster atau Cosmic Ripples", "Lethean Elegy. Stringmaster or Cosmic Ripples as substitutes")],
    [n("Echo", "Echoes"), n("Dream of the Lost ×3 dan Havoc Eclipse ×2, dengan Nightmare: Hecate", "Dream of the Lost ×3 and Havoc Eclipse ×2, with Nightmare: Hecate")],
    [n("Target", "Targets"), n("Crit. Rate 70%, Crit. DMG 260%, ATK 2.200", "70% Crit. Rate, 260% Crit. DMG, 2,200 ATK")],
    [n("Tim terbaik", "Best team"), n("Cantarella atau Qiuyuan, dengan Shorekeeper", "Cantarella or Qiuyuan, with Shorekeeper")],
    [n("Banner", "Banner"), n("Terakhir sampai 7 Juni 2026. Belum ada tanggal kembali", "Last one ended on 7 June 2026. No return date yet")],
  ],
});
