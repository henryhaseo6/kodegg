// Wuthering Waves: halaman topik Qiuyuan (/panduan/qiuyuan/). Skill dari profil resminya (3479, Oktober 2025), saran Echo, senjata, dan tim dari Resonator Review resminya (5757, November 2026),
// tanggal banner dari pengumuman banner versi 2.7 (3494 dan 3501), 3.2, dan 3.8 (5754). Angka skill dari wiki komunitas (wutheringwaves.fandom.com, Qiuyuan/Combat, halaman senjata, Echo, dan bahannya).
// Build, rotasi, dan tim dari panduan pemain di Discord resmi, Oktober 2025 sampai awal Desember 2026, ditambah chat akhir Desember 2026. Hitungan dan kesimpulan kami sendiri ditandai di teksnya.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Qiuyuan di Wuthering Waves", "Qiuyuan in Wuthering Waves"),
  ket: n(
    "Qiuyuan adalah support Aero untuk tim Echo Skill. Gilirannya singkat: dua Basic Attack, lalu tiga Heavy Attack khusus. Sesudah itu dia menyerahkan buff besar ke DPS utamamu. Halaman ini menjelaskan rotasi mudahnya, kenapa Crit. Rate 65% penting, tim terbaiknya, dan kapan dia layak jadi DPS utama.",
    "Qiuyuan is an Aero support for Echo Skill teams. His turn is short: two Basic Attacks, then three special Heavy Attacks. After that he hands a large buff to your main DPS. This page covers his easy rotation, why 65% Crit. Rate matters, his best teams, and when he is worth playing as the main DPS."
  ),
  baris: [
    b("Apakah Qiuyuan bisa didapat sekarang?", "Can you get Qiuyuan right now?", "Tidak. Banner terakhirnya selesai 3 Desember 2026, dan tanggal kembalinya belum diumumkan.", "No. His last banner ended on 3 December 2026, and no return date has been announced.", {
      butir: [
        ["Banner pertama: Wanderer Knows No Far and Near, 30 Oktober sampai 19 November 2025, di versi 2.7.", "First banner: Wanderer Knows No Far and Near, 30 October to 19 November 2025, in version 2.7."],
        ["Banner kedua: 19 Maret sampai 9 April 2026, di versi 3.2.", "Second banner: 19 March to 9 April 2026, in version 3.2."],
        ["Banner ketiga: 12 November sampai 3 Desember 2026, di versi 3.8, bersama Lily dan Sigrika.", "Third banner: 12 November to 3 December 2026, in version 3.8, alongside Lily and Sigrika."],
        ["Senjata khasnya, Emerald Sentence, ada di banner senjata pada tanggal yang sama.", "His signature weapon, Emerald Sentence, was on the weapon banner on the same dates."],
      ],
    }),
    b("Apakah dia layak ditarik saat kembali?", "Is he worth pulling when he returns?", "Tergantung DPS utamamu. Buff-nya khusus untuk Echo Skill DMG, jadi di tim lain sebagian besar tidak terpakai.", "It depends on your main DPS. His buffs are built for Echo Skill DMG, so most of them go unused on other teams.", {
      ikon: [["Sigrika", "Galbrena", "Phrolova"], ["Lucilla"], []],
      butir: [
        ["Punya Sigrika, Galbrena, atau Phrolova, tapi belum punya Lucilla: ya. Ini juga saran WW Echoes untuk pemain lama di versi 3.8.", "You own Sigrika, Galbrena or Phrolova, but not Lucilla: yes. WW Echoes gives veterans the same advice for version 3.8."],
        ["Sudah punya Lucilla: tidak mendesak, karena perannya sama. Lain cerita kalau Lucilla sudah dipakai tim Hiyuki.", "You already own Lucilla: not urgent, because she fills the same role. It is different if your Hiyuki team is using her."],
        ["Tidak punya DPS Echo Skill: lewati, kecuali kamu memang suka karakternya.", "You have no Echo Skill DPS: skip him, unless you simply like the character."],
      ],
    }),
    b("Support atau DPS utama?", "Support or main DPS?", "Support sampai S2. WW Echoes baru menyarankannya sebagai DPS utama mulai S3.", "A support up to S2. WW Echoes only suggests him as a main DPS from S3.", {
      butir: [
        ["S0 sudah cukup untuk support. Semua buff utamanya sudah ada di sana.", "S0 is enough for a support. All of his main buffs are already there."],
        ["S3 memberi dia serangan baru dan satu putaran Heavy Attack tambahan. Ada bagian khususnya di bawah.", "S3 gives him a new attack and a second round of Heavy Attacks. There is a section on it below."],
      ],
    }),
    b("Cara kerjanya dalam satu kalimat", "How he works in one sentence", "Masuk dengan Intro Skill, pakai semua tombolnya, 2 Basic Attack, lalu tahan Basic Attack sampai tiga Heavy Attack-nya selesai.", "Enter with Intro Skill, press all of his buttons, 2 Basic Attacks, then hold Basic Attack until his three Heavy Attacks are done.", {
      butir: [
        ["Bar-nya bernama Swordster's Soliloquy, dan batasnya 600.", "His gauge is called Swordster's Soliloquy, and it goes up to 600."],
        ["Intro Skill langsung mengisi 400. Dua Basic Attack menambah 200, jadi pas penuh.", "Intro Skill fills 400 right away. Two Basic Attacks add 200, so it is exactly full."],
      ],
    }),
    b("Rotasi mudah", "The easy rotation", "Urutan WW Echoes, dengan satu perubahan dari rolang: Resonance Skill-nya ditahan.", "WW Echoes' order, with one change from rolang: you hold his Resonance Skill.", {
      langkah: [
        ["Masuk dengan Intro Skill.", "Enter with Intro Skill."],
        ["Echo Skill.", "Echo Skill."],
        ["Resonance Liberation.", "Resonance Liberation."],
        ["Tahan Resonance Skill.", "Hold Resonance Skill."],
        ["2 Basic Attack.", "2 Basic Attacks."],
        ["Tahan Basic Attack sampai ketiga Heavy Attack khususnya selesai, lalu ganti ke DPS utamamu.", "Hold Basic Attack until all three special Heavy Attacks are done, then swap to your main DPS."],
      ],
    }),
    b("Kenapa urutannya begitu?", "Why that order?", "Tiap tombol di awal menyiapkan sesuatu untuk ketiga Heavy Attack-nya. Ini kesimpulan kami dari teks skill-nya.", "Each button at the start sets something up for the three Heavy Attacks. This is our own reading of the skill texts.", {
      butir: [
        ["Echo Skill sebelum Basic Attack: saat bar-nya bertambah lagi, dia mendapat ATK 10% selama 20 detik. Ini dari Inherent Skill.", "Echo Skill before Basic Attack: the next time his gauge goes up, he gains 10% ATK for 20 seconds. This comes from an Inherent Skill."],
        ["Resonance Liberation sebelum Heavy Attack: buff Crit. DMG-nya juga berlaku untuk dia sendiri.", "Resonance Liberation before the Heavy Attacks: its Crit. DMG buff applies to him too."],
        ["2 Basic Attack paling akhir: begitu bar-nya penuh, kamu cuma punya 8 detik.", "The 2 Basic Attacks go last: once his gauge is full, you only have 8 seconds."],
      ],
    }),
    b("Urutan rolang yang sedikit berbeda", "rolang's slightly different order", "Di kartu versi 3.x, 2 Basic Attack ada di paling depan. Kesimpulan kami: ini harus dimainkan lebih cepat, karena 8 detiknya sudah berjalan.", "On the version 3.x cards, the 2 Basic Attacks come first. Our own reading: this has to be played faster, because the 8 seconds are already running.", {
      langkah: [
        ["Intro Skill, lalu 2 Basic Attack.", "Intro Skill, then 2 Basic Attacks."],
        ["Tahan Resonance Skill, lalu Resonance Liberation.", "Hold Resonance Skill, then Resonance Liberation."],
        ["Tahan Basic Attack untuk ketiga Heavy Attack.", "Hold Basic Attack for the three Heavy Attacks."],
        ["Echo Skill, lalu ganti. Di catatan versi 3.8, rolang menaruh Echo Skill sebelum Resonance Liberation.", "Echo Skill, then swap. In the version 3.8 notes, rolang puts Echo Skill before Resonance Liberation."],
      ],
    }),
    b("Apa yang terbuka di 200, 400, dan 600?", "What opens up at 200, 400 and 600?", "Tiga batas di bar-nya memberi tiga hal berbeda.", "The three marks on his gauge give three different things.", {
      foto: [v("qiuyuan-inkwash", "Empat tahap Inkwash", "The four stages of Inkwash")],
      butir: [
        ["200: Basic Attack-nya berubah menjadi Thus Spoke the Blade: Inkwash, rangkaian empat tahap.", "200: his Basic Attack becomes Thus Spoke the Blade: Inkwash, a four-stage combo."],
        ["400: Bamboo's Shade. Karakter aktif di tim mendapat Echo Skill DMG Bonus 30% selama 30 detik.", "400: Bamboo's Shade. The team's active character gains 30% Echo Skill DMG Bonus for 30 seconds."],
        ["600: Inksplash of Mind selama 8 detik. Di sinilah ketiga Heavy Attack khususnya keluar.", "600: Inksplash of Mind for 8 seconds. This is where his three special Heavy Attacks come out."],
      ],
    }),
    b("Cara mengisi bar-nya", "How to fill his gauge", "Intro Skill memberi paling banyak. Jadi pastikan karakter sebelumnya keluar dengan Concerto Energy penuh.", "Intro Skill gives the most by far. So make sure the character before him leaves with full Concerto Energy.", {
      foto: [v("qiuyuan-intro", "Intro Skill: Attack the Must-Defend", "Intro Skill: Attack the Must-Defend")],
      butir: [
        ["Intro Skill: 400.", "Intro Skill: 400."],
        ["Tiap tahap Inkwash: 100.", "Each stage of Inkwash: 100."],
        ["Basic Attack biasa tahap 3: 100. Tahap 1 dan 2 tidak memberi apa-apa.", "Plain Basic Attack stage 3: 100. Stages 1 and 2 give nothing."],
        ["Dodge Counter: 100.", "Dodge Counter: 100."],
      ],
    }),
    b("Masuk tanpa Intro Skill?", "Entered without Intro Skill?", "Lebih mudah kalau kamu memulai pertarungan dengan healer, jadi Qiuyuan masuk dengan Intro Skill. Kalau tidak, ada jalan pintas: sesudah Heavy Attack biasa, Basic Attack berikutnya langsung Inkwash tahap 4.", "It is easier to start the fight with your healer, so Qiuyuan enters with Intro Skill. If not, there is a shortcut: after a normal Heavy Attack, your next Basic Attack goes straight to Inkwash stage 4.", {
      foto: [v("qiuyuan-normal", "Basic Attack biasa", "His plain Basic Attack")],
      langkah: [
        ["Heavy Attack, lalu 1 Basic Attack. Bar-nya jadi 100.", "Heavy Attack, then 1 Basic Attack. The gauge is at 100."],
        ["Ulangi sekali lagi. Sekarang 200.", "Do it once more. Now it is at 200."],
        ["4 Basic Attack, yang semuanya Inkwash. Sekarang 600.", "4 Basic Attacks, all of them Inkwash. Now it is at 600."],
      ],
    }),
    b("Tiga Heavy Attack khususnya", "His three special Heavy Attacks", "Tahan Basic Attack saat bar-nya penuh. Ketiganya keluar berurutan: To Teach, To Save, lalu To Sacrifice.", "Hold Basic Attack while the gauge is full. They come out in order: To Teach, To Save, then To Sacrifice.", {
      foto: [v("qiuyuan-heavy", "To Teach, To Save, To Sacrifice", "To Teach, To Save, To Sacrifice")],
      butir: [
        ["DMG-nya dihitung sebagai Heavy Attack DMG.", "Their damage counts as Heavy Attack DMG."],
        ["Tapi tiap serangan dihitung sebagai memakai Echo Skill. Itu alasan dia begitu berguna untuk Sigrika.", "Each one still counts as using an Echo Skill, though. That is why he is so useful to Sigrika."],
        ["Terus tahan tombolnya. Kamu tidak perlu menekan tiga kali.", "Just keep holding the button. You do not need to press three times."],
      ],
    }),
    b("Quietude Within: 50% lebih sakit", "Quietude Within: 50% more damage", "Begitu bar-nya penuh, ketiga Heavy Attack itu memberi 50% lebih banyak DMG. Ini dari Inherent Skill, jadi buka lebih dulu.", "Once his gauge is full, those three Heavy Attacks deal 50% more damage. This comes from an Inherent Skill, so unlock it early.", {
      butir: [
        ["To Sacrifice yang mengenai musuh juga mengembalikan 30 Concerto Energy.", "If To Sacrifice hits, it also returns 30 Concerto Energy."],
        ["Bertahan 10 detik, dan cuma bisa aktif sekali tiap 22 detik.", "It lasts 10 seconds, and can only start once every 22 seconds."],
        ["Hilang kalau kamu ganti karakter. Selesaikan ketiga serangannya dulu.", "It is gone when you swap. Finish all three attacks first."],
      ],
    }),
    b("Cara keluar dengan Concerto Energy penuh", "How to leave with full Concerto Energy", "Tanpa Concerto Energy penuh, Outro Skill-nya tidak keluar, dan DPS utamamu kehilangan buff terbesarnya.", "Without full Concerto Energy his Outro Skill does not trigger, and your main DPS loses the biggest buff.", {
      butir: [
        ["To Sacrifice: 30. Karena itu serangan ketiga jangan sampai meleset.", "To Sacrifice: 30. That is why the third hit must not miss."],
        ["Resonance Liberation: 20.", "Resonance Liberation: 20."],
        ["Intro Skill dan Resonance Skill: masing-masing 10.", "Intro Skill and Resonance Skill: 10 each."],
        ["Ini baru 70. Sisanya dari serangan lain, jadi jangan keluar sebelum bar Concerto Energy-nya penuh.", "That makes 70. The rest comes from his other attacks, so do not leave before the Concerto Energy bar is full."],
      ],
    }),
    b("Tahan Resonance Skill-nya", "Hold his Resonance Skill", "rolang menulis bahwa ini penting di semua rotasi Qiuyuan, untuk Concerto Energy-nya. DMG-nya hampir sama: 215,52% saat ditekan, 215,53% saat ditahan.", "rolang writes that this matters in every Qiuyuan rotation, for his Concerto Energy. The damage is nearly the same: 215.52% tapped, 215.53% held.", {
      foto: [v("qiuyuan-skill-tahan", "Undaunted Wayfarer: tahan Resonance Skill", "Undaunted Wayfarer: hold Resonance Skill")],
      butir: [
        ["Ditahan: dia meluncur ke musuh. Bisa juga dipakai di udara.", "Held: he dashes at the enemy. You can use it in mid-air as well."],
        ["Gerakannya memakai STA.", "The dash uses STA."],
        ["Cooldown-nya 14 detik, jadi sekali per giliran.", "Its cooldown is 14 seconds, so once per turn."],
      ],
    }),
    b("Kapan cukup ditekan?", "When is a tap enough?", "Saat musuh akan memukulmu. Kalau waktunya pas, Qiuyuan kebal terhadap serangan itu dan menahan musuh di sekitarnya.", "When an enemy is about to hit you. Time it right, and Qiuyuan ignores that hit and holds nearby enemies in place.", {
      foto: [v("qiuyuan-skill", "Through the Groves: tekan Resonance Skill", "Through the Groves: tap Resonance Skill")],
      butir: [
        ["Selama serangan itu dia juga tidak bisa diinterupsi.", "He also cannot be interrupted during that attack."],
        ["Musuhnya lepas lagi begitu kamu ganti karakter.", "Enemies are released as soon as you swap."],
      ],
    }),
    b("Resonance Liberation: Crit. DMG untuk tim", "Resonance Liberation: Crit. DMG for the team", "Sundering Strike memberi 795,24% di level 10. Yang lebih penting: karakter aktif mendapat Crit. DMG sampai 30% selama 30 detik.", "Sundering Strike deals 795.24% at level 10. More importantly, the active character gains up to 30% Crit. DMG for 30 seconds.", {
      foto: [v("qiuyuan-liberation", "Sundering Strike", "Sundering Strike")],
      butir: [
        ["Besarnya tergantung Crit. Rate Qiuyuan sendiri. Angkanya ada di bagian berikutnya.", "How much depends on Qiuyuan's own Crit. Rate. The numbers are in the next section."],
        ["Butuh 125 Resonance Energy, dan cooldown-nya 25 detik.", "It costs 125 Resonance Energy, and its cooldown is 25 seconds."],
        ["DMG-nya dihitung sebagai Echo Skill DMG.", "Its damage counts as Echo Skill DMG."],
      ],
    }),
    b("Kenapa harus Crit. Rate 65%?", "Why 65% Crit. Rate?", "Tiap 1% Crit. Rate di atas 50% memberi tim 2% Crit. DMG. Di 65% kamu dapat semuanya, yaitu 30%.", "Every 1% of his Crit. Rate above 50% gives the team 2% Crit. DMG. At 65% you get all of it, which is 30%.", {
      butir: [
        ["50% atau kurang: tim tidak mendapat Crit. DMG sama sekali.", "50% or less: the team gets no Crit. DMG at all."],
        ["55%: 10%. Lalu 60%: 20%.", "55%: 10%. Then 60%: 20%."],
        ["Lebih dari 65% cuma menambah DMG Qiuyuan sendiri.", "Going above 65% only raises Qiuyuan's own damage."],
      ],
    }),
    b("Outro Skill: 50% untuk karakter berikutnya", "Outro Skill: 50% for the next character", "Karakter yang masuk sesudahnya mendapat Echo Skill DMG Amplification 50% selama 14 detik.", "The character who comes in next gains 50% Echo Skill DMG Amplification for 14 seconds.", {
      foto: [v("qiuyuan-outro", "Outro Skill: Strike Before Ready", "Outro Skill: Strike Before Ready")],
      butir: [
        ["Hilang kalau karakter itu keluar. Jadi yang masuk harus DPS utamamu, bukan healer. Kecualinya tim Phrolova dan Cantarella.", "It ends if that character leaves. So the one coming in must be your main DPS, not your healer. The exception is the Phrolova and Cantarella team."],
        ["Outro Skill-nya juga memukul, sebesar 100% dari ATK Qiuyuan.", "The Outro Skill also hits, for 100% of Qiuyuan's ATK."],
      ],
    }),
    b("Semua buff-nya dalam satu daftar", "All of his buffs in one list", "Dengan S0 dan rotasi mudah, DPS Echo Skill mendapat ini semua saat masuk.", "With S0 and the easy rotation, an Echo Skill DPS gets all of this on entering.", {
      butir: [
        ["Echo Skill DMG Amplification 50%, selama 14 detik. Dari Outro Skill.", "50% Echo Skill DMG Amplification for 14 seconds. From Outro Skill."],
        ["Echo Skill DMG Bonus 30%, selama 30 detik. Dari Bamboo's Shade.", "30% Echo Skill DMG Bonus for 30 seconds. From Bamboo's Shade."],
        ["Crit. DMG sampai 30%, selama 30 detik. Dari Resonance Liberation.", "Up to 30% Crit. DMG for 30 seconds. From Resonance Liberation."],
        ["Echo Skill DMG Bonus 20%, selama 30 detik. Hanya dengan Emerald Sentence.", "20% Echo Skill DMG Bonus for 30 seconds. Only with Emerald Sentence."],
        ["Echo Skill DMG Bonus sampai 16%, selama 30 detik. Dari set Law of Harmony.", "Up to 16% Echo Skill DMG Bonus for 30 seconds. From the Law of Harmony set."],
      ],
    }),
    b("Siapa yang benar-benar mendapat untung?", "Who really benefits?", "Karakter yang serangannya dihitung sebagai Echo Skill DMG. Ini bukan cuma tombol Echo-nya.", "Characters whose attacks count as Echo Skill DMG. That means more than just the Echo button.", {
      ikon: [["Sigrika"], ["Galbrena"], ["Phrolova"]],
      butir: [
        ["Sigrika: serangan utamanya hampir semuanya Echo Skill DMG. Kuro Games dan Alex & Noela Gaming sama-sama memasangkan keduanya.", "Sigrika: almost all of her main attacks are Echo Skill DMG. Kuro Games and Alex & Noela Gaming both pair them up."],
        ["Galbrena: DMG-nya terbagi antara Heavy Attack dan Echo Skill, jadi cuma sebagian yang naik. Echo Skill tim juga mengisi Afterflame-nya selama Threshold State.", "Galbrena: her damage is split between Heavy Attack and Echo Skill, so only part of it goes up. The team's Echo Skills also refill her Afterflame during Threshold State."],
        ["Phrolova: saat dia di luar lapangan, tiap Echo Skill berbeda dari tim membuat Hecate menyerang lebih kuat, dan Qiuyuan memberi empat. Tapi buff 50%-nya hilang begitu Phrolova keluar.", "Phrolova: while she is off the field, each different Echo Skill from the team triggers a stronger Hecate attack, and Qiuyuan gives four. But his 50% buff ends once Phrolova leaves."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Tiga baris pertama disarankan Kuro Games di Resonator Review-nya. Sisanya dari panduan pemain.", "Kuro Games recommends the first three lines in its Resonator Review. The rest come from player guides.", {
      ikon: [["Sigrika", "Shorekeeper", "Lily"], ["Galbrena", "Shorekeeper", "Lily"], ["Phrolova", "Shorekeeper", "Lily"], ["Sigrika", "Mornye"], ["Sigrika", "Ciaccona"], ["Phrolova", "Cantarella"], ["Mortefi", "Verina"]],
      butir: [
        ["Sigrika, Qiuyuan, dan Shorekeeper atau Lily.", "Sigrika, Qiuyuan, and Shorekeeper or Lily."],
        ["Galbrena, Qiuyuan, dan Shorekeeper atau Lily.", "Galbrena, Qiuyuan, and Shorekeeper or Lily."],
        ["Phrolova, Qiuyuan, dan Shorekeeper atau Lily.", "Phrolova, Qiuyuan, and Shorekeeper or Lily."],
        ["Sigrika, Qiuyuan, Mornye: dari WW Echoes, Alex & Noela Gaming, dan kartu rolang.", "Sigrika, Qiuyuan, Mornye: from WW Echoes, Alex & Noela Gaming, and rolang's cards."],
        ["Sigrika, Qiuyuan, Ciaccona: dari Alex & Noela Gaming dan Haruyuki Noheka. Tim ini tanpa healer.", "Sigrika, Qiuyuan, Ciaccona: from Alex & Noela Gaming and Haruyuki Noheka. This team has no healer."],
        ["Phrolova, Qiuyuan, Cantarella: dari WW Echoes dan Kanen.", "Phrolova, Qiuyuan, Cantarella: from WW Echoes and Kanen."],
        ["Mortefi, Qiuyuan, Verina: tim murah dari Haruyuki Noheka.", "Mortefi, Qiuyuan, Verina: Haruyuki Noheka's budget team."],
      ],
    }),
    b("Urutan main dengan Sigrika", "Turn order with Sigrika", "Tiap karakter cuma masuk sekali per putaran, jadi urutannya mudah diingat.", "Each character comes in only once per loop, so the order is easy to remember.", {
      pajang: ["Shorekeeper", "Qiuyuan", "Sigrika"],
      langkah: [
        ["Healer: gilirannya sampai Concerto Energy penuh. Langkah Shorekeeper, Lily, dan Mornye ada di halaman masing-masing.", "Healer: play the turn until Concerto Energy is full. The steps for Shorekeeper, Lily and Mornye are on their own pages."],
        ["Qiuyuan: rotasi mudah di atas.", "Qiuyuan: the easy rotation above."],
        ["Sigrika: dua putaran pendek, lalu serangan penutupnya. Langkahnya ada di halaman Sigrika.", "Sigrika: two short passes, then her finisher. The steps are on the Sigrika page."],
        ["Kembali ke healer, lalu ulangi.", "Back to the healer, then repeat."],
      ],
    }),
    b("Kenapa Sigrika butuh dia?", "Why does Sigrika need him?", "Selain buff-nya, Qiuyuan memberi empat Echo Skill sendirian. Sigrika butuh enam yang berbeda dari tim. Ini hitungan kami dari teks skill-nya.", "On top of his buffs, Qiuyuan gives four Echo Skills alone. Sigrika wants six different ones from the team. This is our own count from the skill texts.", {
      ikon: [["Qiuyuan"], ["Sigrika"], []],
      butir: [
        ["Tiga Heavy Attack khususnya, ditambah Echo Skill-nya sendiri.", "His three special Heavy Attacks, plus his own Echo Skill."],
        ["Dua sisanya dari healer dan Sigrika. Jangan pakai Echo utama yang sama di dua karakter.", "The other two come from the healer and Sigrika. Do not give two characters the same main Echo."],
        ["Kalau satu Heavy Attack terpotong, Sigrika kehilangan satu Echo Skill.", "If one Heavy Attack gets cut off, Sigrika loses one Echo Skill."],
      ],
    }),
    b("Urutan main dengan Galbrena dan Shorekeeper", "Turn order with Galbrena and Shorekeeper", "Dari WW Echoes, versi 2.7. Dengan Lily, urutannya sama.", "From WW Echoes, version 2.7. With Lily the order is the same.", {
      pajang: ["Shorekeeper", "Qiuyuan", "Galbrena"],
      langkah: [
        ["Shorekeeper: isi Concerto Energy sampai penuh, lalu keluar.", "Shorekeeper: fill her Concerto Energy, then leave."],
        ["Qiuyuan: rotasi mudah di atas.", "Qiuyuan: the easy rotation above."],
        ["Galbrena: Intro Skill, Resonance Skill, Echo Skill, 3 Heavy Attack, Dodge, Resonance Skill, lalu Resonance Liberation.", "Galbrena: Intro Skill, Resonance Skill, Echo Skill, 3 Heavy Attacks, Dodge, Resonance Skill, then Resonance Liberation."],
        ["Masih Galbrena: Basic Attack sampai Resonance Skill khususnya terbuka, pakai, lalu Basic Attack yang diperkuat sampai Concerto Energy penuh.", "Still Galbrena: Basic Attacks until her special Resonance Skill opens up, use it, then enhanced Basic Attacks until Concerto Energy is full."],
        ["Kembali ke Shorekeeper, lalu ulangi.", "Back to Shorekeeper, then repeat."],
      ],
    }),
    b("Qiuyuan atau Lupa untuk Galbrena?", "Qiuyuan or Lupa for Galbrena?", "Keduanya bagus, tapi healer-nya berbeda. Alex & Noela Gaming menghitungnya di versi 3.0, dengan S0 dan senjata khas. Angkanya DMG tim per putaran, cuma untuk membandingkan tim.", "Both are good, but they want different healers. Alex & Noela Gaming worked it out in version 3.0, at S0 with signature weapons. The figures are team damage per rotation, only for comparing teams.", {
      ikon: [["Qiuyuan", "Shorekeeper"], ["Lupa", "Mornye"], []],
      butir: [
        ["Qiuyuan: 1,81 dengan Shorekeeper, 1,71 dengan Mornye.", "Qiuyuan: 1.81 with Shorekeeper, 1.71 with Mornye."],
        ["Lupa: 1,73 dengan Mornye, 1,59 dengan Shorekeeper.", "Lupa: 1.73 with Mornye, 1.59 with Shorekeeper."],
        ["Seorang pemain di chat akhir Desember tetap memilih Lupa, karena rotasinya lebih cepat dan Qiuyuan sering terinterupsi.", "One player in late December chat still prefers Lupa, because the rotation is faster and Qiuyuan often gets interrupted."],
      ],
    }),
    b("Urutan main dengan Phrolova dan Cantarella", "Turn order with Phrolova and Cantarella", "Dari WW Echoes, versi 2.7. Di sini Cantarella memang masuk sesudah Qiuyuan, karena Outro Skill Cantarella yang harus jatuh ke Phrolova. Menurut Kanen, Outro Skill Qiuyuan kurang berguna untuk dia.", "From WW Echoes, version 2.7. Here Cantarella does come in after Qiuyuan, because it is her Outro Skill that should go to Phrolova. According to Kanen, Qiuyuan's Outro Skill is of little use to her.", {
      pajang: ["Phrolova", "Qiuyuan", "Cantarella"],
      langkah: [
        ["Phrolova membuka pertarungan dan memakai gilirannya sampai Resonance Liberation. Ganti saat Concerto Energy penuh.", "Phrolova opens the fight and plays her turn up to Resonance Liberation. Swap at full Concerto Energy."],
        ["Qiuyuan: rotasi mudah di atas.", "Qiuyuan: the easy rotation above."],
        ["Cantarella: gilirannya sampai Concerto Energy penuh.", "Cantarella: her turn until Concerto Energy is full."],
        ["Kembali ke Phrolova, lalu ulangi.", "Back to Phrolova, then repeat."],
      ],
    }),
    b("Apakah dia support terbaik untuk Phrolova?", "Is he the best support for Phrolova?", "Cantarella lebih cocok, kata frenchtutor_. Draugwen juga menyebutnya pasangan inti, tapi Qiuyuan masuk daftar itu juga.", "frenchtutor_ calls Cantarella the better fit, and Draugwen also lists her as a core partner. But Qiuyuan is on that list too.", {
      ikon: [["Cantarella"], ["Qiuyuan"], []],
      butir: [
        ["Cantarella: menaikkan Havoc DMG dan Resonance Skill DMG, sekaligus menyembuhkan.", "Cantarella: raises Havoc DMG and Resonance Skill DMG, and heals as well."],
        ["Qiuyuan: memberi banyak Echo Skill untuk Hecate dan menaikkan Echo Skill DMG. Menurut frenchtutor_, Phrolova memberi Echo Skill DMG hampir sebanyak Resonance Skill DMG.", "Qiuyuan: gives Hecate plenty of Echo Skills and raises Echo Skill DMG. By frenchtutor_'s account, Phrolova deals almost as much Echo Skill DMG as Resonance Skill DMG."],
        ["Punya ketiganya? Pakai bersama. Di tim itu, Shorekeeper di tempat Qiuyuan hasilnya hampir sama menurut Kanen: 67,1 ribu lawan 66,9 ribu DPS.", "Own all three? Play them together. On that team, Shorekeeper in Qiuyuan's place comes out almost the same for Kanen: 67.1 thousand against 66.9 thousand DPS."],
      ],
    }),
    b("Tim murah: Mortefi dan Verina", "A budget team: Mortefi and Verina", "Dari Haruyuki Noheka. Mortefi karakter 4★, dan Verina ada di banner standar.", "From Haruyuki Noheka. Mortefi is a 4★, and Verina is on the standard banner.", {
      ikon: [["Mortefi"], ["Qiuyuan"], ["Verina"], []],
      butir: [
        ["Mortefi: Outro Skill-nya memberi Heavy Attack DMG Amplification 38% selama 14 detik.", "Mortefi: his Outro Skill gives 38% Heavy Attack DMG Amplification for 14 seconds."],
        ["Qiuyuan masuk tepat sesudah Mortefi, karena ketiga serangan utamanya Heavy Attack DMG.", "Qiuyuan enters right after Mortefi, because his three main attacks deal Heavy Attack DMG."],
        ["Verina: heal dan buff untuk semua tim.", "Verina: healing and buffs for any team."],
        ["Saran kami, anggap ini tim sementara. Buff Echo Skill Qiuyuan hampir tidak terpakai di sini.", "Our advice is to treat this as a temporary team. Qiuyuan's Echo Skill buffs do very little here."],
      ],
    }),
    b("Shorekeeper, Lily, atau Mornye?", "Shorekeeper, Lily or Mornye?", "Pakai yang kamu punya. Kuro Games mencantumkan Shorekeeper dan Lily untuk ketiga DPS-nya.", "Use whichever you own. Kuro Games lists both Shorekeeper and Lily for all three of his DPS partners.", {
      ikon: [["Shorekeeper"], ["Lily"], ["Mornye"], ["Verina"]],
      butir: [
        ["Shorekeeper: Crit. untuk tim di dalam medannya, dan semua DMG 15%.", "Shorekeeper: Crit. stats for the team inside her field, and 15% to all DMG."],
        ["Lily: semua DMG 25%, Crit. untuk Echo Skill, dan tim lebih sulit diinterupsi. Yang terakhir ini membantu Qiuyuan.", "Lily: 25% to all DMG, Crit. stats for Echo Skills, and a team that is harder to interrupt. That last part helps Qiuyuan."],
        ["Mornye: pas dengan Sigrika. Untuk Galbrena dan Qiuyuan, Shorekeeper sedikit lebih baik di hitungan Alex & Noela Gaming.", "Mornye: a good fit with Sigrika. For Galbrena and Qiuyuan, Shorekeeper comes out slightly ahead in Alex & Noela Gaming's figures."],
        ["Verina: pengganti yang cukup. Untuk Galbrena, Kanen memperkirakan selisih DPS-nya sekitar 13%. Itu hitungan cepat dari sebelum Qiuyuan rilis.", "Verina: good enough as a stand-in. For Galbrena, Kanen put the DPS gap at about 13%. That was a quick estimate from before Qiuyuan's release."],
      ],
    }),
    b("Qiuyuan atau Lucilla?", "Qiuyuan or Lucilla?", "Seorang pemain di chat akhir Desember menilai keduanya kurang lebih setara untuk Sigrika.", "One player in late December chat calls them about the same for Sigrika.", {
      ikon: [["Qiuyuan"], ["Lucilla"], ["Hiyuki"]],
      butir: [
        ["Qiuyuan: buff-nya lebih besar di Echo Skill DMG Bonus, tapi butuh Energy Regen dan Crit. Rate.", "Qiuyuan: a larger Echo Skill DMG Bonus, but he needs Energy Regen and Crit. Rate."],
        ["Lucilla: Crit. DMG-nya lebih besar tapi khusus Echo Skill, dan dia tidak butuh Energy Regen.", "Lucilla: a larger Crit. DMG buff, but only for Echo Skills, and she needs no Energy Regen."],
        ["Punya Hiyuki? Saran kami, simpan Lucilla untuk dia, dan pakai Qiuyuan di tim Echo Skill.", "Own Hiyuki? Our advice is to save Lucilla for her, and use Qiuyuan on the Echo Skill team."],
      ],
    }),
    b("Jangan sampai terinterupsi", "Do not get interrupted", "Ini salah satu kelemahannya sebelum S1. Kalau salah satu Heavy Attack terpotong, buff dan Concerto Energy-nya ikut kurang.", "This is one of his weaknesses before S1. If one of the Heavy Attacks is cut off, you lose buffs and Concerto Energy with it.", {
      butir: [
        ["Sesaat sesudah Basic Attack atau Heavy Attack, dia mengabaikan satu serangan dan membalas sendiri dengan Dodge Counter.", "For a moment after a Basic Attack or Heavy Attack, he ignores one hit and answers with a Dodge Counter by himself."],
        ["Dodge Counter juga mengisi 100 di bar-nya, jadi menghindar tidak membuang waktu. Ini tidak berlaku selama Inksplash of Mind.", "A Dodge Counter also fills 100 on his gauge, so dodging does not waste time. This does not work during Inksplash of Mind."],
        ["WiseSam menyarankan hal yang sama melawan musuh Glacio di Endstate Matrix versi 3.7: balas dengan Dodge Counter kalau timmu mudah terinterupsi.", "WiseSam gives the same tip against the Glacio enemy in the version 3.7 Endstate Matrix: answer with Dodge Counters if your team is easy to interrupt."],
        ["Musuh sedang bersiap menyerang? Tunggu serangannya lewat, baru isi bar-nya sampai penuh.", "Is the enemy winding up an attack? Let it pass, then fill the gauge."],
      ],
    }),
    b("Lebih cepat: Resonance Skill sebagai cancel", "Faster: Resonance Skill as a cancel", "Dari kartu rolang, versi 3.8. Resonance Skill yang ditahan memotong sisa animasi To Sacrifice.", "From rolang's cards, version 3.8. A held Resonance Skill cuts off the rest of To Sacrifice's animation.", {
      langkah: [
        ["Intro Skill, lalu 2 Basic Attack.", "Intro Skill, then 2 Basic Attacks."],
        ["Tahan Basic Attack untuk ketiga Heavy Attack.", "Hold Basic Attack for the three Heavy Attacks."],
        ["Begitu To Sacrifice mengenai musuh, tahan Resonance Skill.", "As soon as To Sacrifice connects, hold Resonance Skill."],
        ["Echo Skill, Dash, lalu Resonance Liberation. Ganti.", "Echo Skill, Dash, then Resonance Liberation. Swap."],
      ],
    }),
    b("Kapan memakai versi itu?", "When should you use that version?", "Mulai putaran kedua, dan kalau rotasi mudahnya sudah lancar. Kartunya memang ditulis untuk putaran ulang.", "From the second loop on, once the easy rotation feels smooth. The card is written for the repeating part of the fight.", {
      butir: [
        ["rolang membuatnya untuk tim Sigrika yang mengejar lima serangan penutup, karena menghemat sekitar 1 detik. Cancel-nya sedikit lebih sulit.", "rolang made it for Sigrika teams going for five finishers, because it saves about 1 second. The cancels are slightly harder."],
        ["Tidak cocok kalau kamu cuma mengejar empat: di awal pertarungan, ketiga Heavy Attack-nya keluar tanpa Crit. DMG dari Resonance Liberation.", "It is not meant for going for four: at the start of the fight, his three Heavy Attacks get no Crit. DMG from Resonance Liberation."],
        ["Salah waktu, dan To Sacrifice tidak kena. Kamu kehilangan 30 Concerto Energy.", "Get the timing wrong and To Sacrifice does not hit. You lose 30 Concerto Energy."],
      ],
    }),
    b("Senjata khasnya: Emerald Sentence", "His signature weapon: Emerald Sentence", "Crit. Rate 24,3% dan ATK 12%. Sebagian efeknya juga berlaku untuk seluruh tim.", "24.3% Crit. Rate and 12% ATK. Part of its effect helps the whole team as well.", {
      foto: [senjata("Emerald Sentence", "Emerald Sentence, senjata khas Qiuyuan. Gambar dari pengumuman banner resminya.", "Emerald Sentence, Qiuyuan's signature weapon. Artwork from its official banner notice.")],
      butir: [
        ["Intro Skill memberi seluruh tim Echo Skill DMG Bonus 20% selama 30 detik.", "Intro Skill gives the whole team 20% Echo Skill DMG Bonus for 30 seconds."],
        ["Echo Skill dalam 10 detik sesudah Intro Skill atau Basic Attack: Heavy Attack DMG Bonus 30% untuk dia selama 12 detik. Echo lain menambah tumpuk kedua. Bisa aktif sekali tiap 10 detik, dan hilang kalau dia keluar.", "Echo Skill within 10 seconds of Intro Skill or Basic Attack: 30% Heavy Attack DMG Bonus for him for 12 seconds. A different Echo adds a second stack. It can trigger once every 10 seconds, and it is gone when he swaps out."],
        ["Cuma ada di banner senjatanya, yang juga sudah selesai.", "It is only on its weapon banner, which has ended as well."],
      ],
    }),
    b("Senjata lain yang cocok", "Other weapons that work", "Cari Crit. Rate dulu, karena itu yang membuka buff timnya. Semua di bawah adalah Sword.", "Look for Crit. Rate first, because that is what opens up his team buff. All of these are Swords.", {
      ikon: "awal",
      butir: [
        ["Emerald of Genesis (5★): Crit. Rate 24,3%, Energy Regen 12,8%, dan ATK 6% selama 10 detik tiap Resonance Skill. Ada di banner senjata standar.", "Emerald of Genesis (5★): 24.3% Crit. Rate, 12.8% Energy Regen, and 6% ATK for 10 seconds per Resonance Skill. It is on the standard weapon banner."],
        ["Red Spring (5★), senjata khas Camellya: Crit. Rate 24,3% dan ATK 12%. Bonus Basic Attack DMG-nya tidak terpakai di serangan utamanya.", "Red Spring (5★), Camellya's signature: 24.3% Crit. Rate and 12% ATK. Its Basic Attack DMG bonus does nothing for his main attacks."],
        ["Feather Edge (4★): Crit. Rate 20,2%, dan ATK 7,2% selama 15 detik sesudah Resonance Liberation. Dari jalur berbayar Pioneer Podcast.", "Feather Edge (4★): 20.2% Crit. Rate, and 7.2% ATK for 15 seconds after Resonance Liberation. From the paid track of a Pioneer Podcast."],
        ["Lumingloss (4★): ATK 36,4%, dan Heavy Attack DMG Bonus 20% selama 10 detik sesudah Resonance Skill. Juga dari jalur berbayar Pioneer Podcast.", "Lumingloss (4★): 36.4% ATK, and 20% Heavy Attack DMG Bonus for 10 seconds after Resonance Skill. Also from the paid track of a Pioneer Podcast."],
        ["Commando of Conviction (4★): ATK 30,3%, dan 15% lagi selama 15 detik sesudah Intro Skill. Bisa didapat dari Convene.", "Commando of Conviction (4★): 30.3% ATK, and 15% more for 15 seconds after Intro Skill. You can get it from Convene."],
      ],
    }),
    b("Perlu senjata khasnya?", "Do you need his signature?", "Tidak wajib. Emerald of Genesis sekitar 7% di belakangnya, tapi timmu kehilangan Echo Skill DMG Bonus 20%. WW Echoes menaruh senjatanya sebelum S1 kalau kamu mau lebih.", "Not required. Emerald of Genesis is about 7% behind, but your team loses the 20% Echo Skill DMG Bonus. If you want more, WW Echoes puts the weapon before S1.", {
      ikon: [["Emerald Sentence"], ["Emerald of Genesis"], ["Red Spring"], ["Blazing Brilliance"]],
      butir: [
        ["Emerald Sentence: 107,05% di hitungan Kanen versi 2.7.", "Emerald Sentence: 107.05% in Kanen's version 2.7 figures."],
        ["Emerald of Genesis: 100%, patokannya.", "Emerald of Genesis: 100%, the baseline."],
        ["Red Spring: 99,2%.", "Red Spring: 99.2%."],
        ["Blazing Brilliance, senjata khas Changli: 99,18%. Isinya Crit. DMG, jadi Crit. Rate-mu harus datang dari Echo.", "Blazing Brilliance, Changli's signature: 99.18%. It gives Crit. DMG, so your Crit. Rate has to come from Echoes."],
      ],
    }),
    b("Senjata 4★ tanpa Crit. Rate: hati-hati", "4★ weapons without Crit. Rate: be careful", "Lumingloss, Commando of Conviction, dan Endless Collapse memberi ATK. Artinya 65% Crit. Rate harus kamu cari di tempat lain.", "Lumingloss, Commando of Conviction and Endless Collapse give ATK. That means you have to find 65% Crit. Rate elsewhere.", {
      butir: [
        ["Tanpa Crit. Rate dari senjata, dia mulai dari 13%: 5% bawaan dan 8% dari stat bonus.", "With no Crit. Rate from the weapon he starts at 13%: 5% base and 8% from stat bonuses."],
        ["Pakai Echo COST 4 dengan Crit. Rate. Itu menambah 22%.", "Use a COST 4 Echo with Crit. Rate. That adds 22%."],
        ["Masih kurang 30%, dan itu harus dari substat. Ini hitungan kami.", "You are still 30% short, and that has to come from substats. This is our own count."],
      ],
    }),
    b("Echo terbaik", "Best Echoes", "Law of Harmony ×3, ditambah 2 potong set Aero mana pun. Echo utamanya Reminiscence: Fenrico.", "Law of Harmony ×3, plus 2 pieces of any Aero set. His main Echo is Reminiscence: Fenrico.", {
      pajang: ["Law of Harmony", "Reminiscence: Fenrico", "Sierra Gale"],
      butir: [
        ["Law of Harmony 3 potong: tiap Echo Skill memberi dia Heavy Attack DMG Bonus 30% selama 4 detik.", "Law of Harmony with 3 pieces: each Echo Skill gives him 30% Heavy Attack DMG Bonus for 4 seconds."],
        ["Set yang sama memberi tim Echo Skill DMG Bonus 4% per Echo yang berbeda, sampai 16%.", "The same set gives the team 4% Echo Skill DMG Bonus per different Echo, up to 16%."],
        ["2 potong Sierra Gale, Gusts of Welkin, atau Windward Pilgrimage: Aero DMG 10%. Ketiganya sama.", "2 pieces of Sierra Gale, Gusts of Welkin or Windward Pilgrimage: 10% Aero DMG. All three are equal."],
        ["Reminiscence: Fenrico di slot utama: Aero DMG 12% dan Heavy Attack DMG 12%.", "Reminiscence: Fenrico in the main slot: 12% Aero DMG and 12% Heavy Attack DMG."],
      ],
    }),
    b("Kenapa set itu pas untuk dia?", "Why does that set suit him?", "Ketiga Heavy Attack khususnya dihitung sebagai Echo Skill, jadi dia mengaktifkan set-nya sendiri. Ini kesimpulan kami dari teks set-nya.", "His three special Heavy Attacks count as Echo Skills, so he triggers the set by himself. This is our own reading of the set's text.", {
      butir: [
        ["Tiap Heavy Attack memperpanjang bonus 30% yang cuma 4 detik itu untuk serangan berikutnya.", "Each Heavy Attack renews that 4-second 30% bonus for the next one."],
        ["Ditambah Echo Skill-nya, dia bisa mengisi keempat tumpuk untuk tim dalam satu giliran.", "With his own Echo Skill on top, he can fill all four team stacks in one turn."],
      ],
    }),
    b("Pilihan Echo lain", "Other Echo options", "Dipakai kalau set utamanya belum jadi, atau kalau kamu cuma butuh buff-nya.", "For when the main set is not ready, or when you only want his buffs.", {
      ikon: [["Sierra Gale", "Nightmare: Feilian Beringal"], ["Moonlit Clouds", "Impermanence Heron"], []],
      butir: [
        ["Sierra Gale ×5 dengan Nightmare: Feilian Beringal: pilihan sementara dari WW Echoes. Aero DMG 30% selama 15 detik sesudah Intro Skill.", "Sierra Gale ×5 with Nightmare: Feilian Beringal: WW Echoes' temporary pick. 30% Aero DMG for 15 seconds after Intro Skill."],
        ["Moonlit Clouds ×5 dengan Impermanence Heron: pilihan Kanen untuk tim Galbrena. Karakter berikutnya mendapat ATK 22,5% selama 15 detik. Dia juga mendapat DMG 12% kalau serangan pertama Echo-nya kena dan Qiuyuan keluar dengan Outro Skill dalam 15 detik.", "Moonlit Clouds ×5 with Impermanence Heron: Kanen's pick for the Galbrena team. The next character gains 22.5% ATK for 15 seconds. They also gain 12% DMG if the Echo's first hit lands and Qiuyuan leaves with his Outro Skill within 15 seconds."],
        ["Dengan Sigrika, tetap pakai Law of Harmony kalau bisa. Seluruh bonus timnya Echo Skill DMG.", "With Sigrika, stay on Law of Harmony if you can. Its whole team bonus is Echo Skill DMG."],
      ],
    }),
    b("Stat Echo", "Echo stats", "Susunannya 4-3-3-1-1. Saran Kuro Games dan panduan pemain hampir sama.", "Use a 4-3-3-1-1 layout. Kuro Games and the player guides nearly agree.", {
      butir: [
        ["COST 4: Crit. Rate sampai kamu mencapai 65%. Sudah lewat dari substat? Pindah ke Crit. DMG.", "COST 4: Crit. Rate until you reach 65%. Already there with substats? Switch to Crit. DMG."],
        ["COST 3: Aero DMG di keduanya. Kuro Games juga mencantumkan ATK.", "COST 3: Aero DMG on both. Kuro Games lists ATK as well."],
        ["COST 1: ATK di keduanya.", "COST 1: ATK on both."],
        ["Resonance Liberation-nya sering telat? Kanen memakai satu COST 3 dengan Energy Regen.", "Is his Resonance Liberation often late? Kanen uses Energy Regen on one COST 3."],
      ],
    }),
    b("Substat", "Substats", "Crit. Rate dan Crit. DMG dulu, lalu ATK%, Heavy Attack DMG Bonus, dan Energy Regen secukupnya.", "Crit. Rate and Crit. DMG first, then ATK%, Heavy Attack DMG Bonus, and just enough Energy Regen.", {
      butir: [
        ["Nilai satu baris menurut Kanen: Crit. 4,45%, ATK% 3,28%, Heavy Attack DMG 2,04%, ATK biasa 1,72%.", "What one roll is worth, by Kanen's figures: Crit. 4.45%, ATK% 3.28%, Heavy Attack DMG 2.04%, flat ATK 1.72%."],
        ["Lewati Basic Attack dan Resonance Skill DMG Bonus. Serangan utamanya tidak memakai keduanya.", "Skip Basic Attack and Resonance Skill DMG Bonus. His main attacks use neither."],
      ],
    }),
    b("Target stat", "Stat targets", "Angka di layar karakter, di luar pertarungan. WW Echoes menghitungnya dengan Emerald Sentence rank 1.", "The numbers on his character screen, outside combat. WW Echoes worked them out with a rank 1 Emerald Sentence.", {
      butir: [
        ["Crit. Rate 65%. Ini yang pertama dikejar. Haruyuki Noheka menulis 70%.", "65% Crit. Rate. Get this first. Haruyuki Noheka says 70%."],
        ["ATK 2.200. Haruyuki Noheka sudah puas dengan 2.000.", "2,200 ATK. Haruyuki Noheka is happy with 2,000."],
        ["Crit. DMG 260%. Haruyuki Noheka menulis 250%.", "260% Crit. DMG. Haruyuki Noheka says 250%."],
        ["Energy Regen 130%. Haruyuki Noheka menulis 120%, dan Kanen 150%.", "130% Energy Regen. Haruyuki Noheka says 120%, and Kanen 150%."],
      ],
    }),
    b("Berapa Energy Regen yang kamu butuhkan?", "How much Energy Regen do you need?", "Cukup supaya Resonance Liberation siap tiap putaran. Tanpa itu, tim kehilangan Crit. DMG 30%.", "Enough to have Resonance Liberation ready every loop. Without it the team loses 30% Crit. DMG.", {
      butir: [
        ["Mulai dari 130%, lalu lihat hasilnya di pertarungan. Selalu siap? Kamu boleh turun sedikit.", "Start at 130%, then see how it goes in a fight. Always ready? You can go a little lower."],
        ["Flareinvain menulis 120% cukup kalau Resonance Skill-mu selalu kena, dan lebih tinggi kalau tidak.", "Flareinvain writes that 120% is enough if your Resonance Skill always hits, and higher if it does not."],
        ["Emerald of Genesis sudah memberi 12,8%.", "Emerald of Genesis already gives 12.8%."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Urutan WW Echoes dan Haruyuki Noheka. Kanen menghitung 63,76% DMG-nya datang dari Forte Circuit, dan menaruh Intro Skill di atas Resonance Skill.", "WW Echoes' and Haruyuki Noheka's order. Kanen counts 63.76% of his damage from Forte Circuit, and puts Intro Skill above Resonance Skill.", {
      langkah: [
        ["Kedua Inherent Skill.", "Both Inherent Skills."],
        ["Forte Circuit sampai 10. Inkwash dan ketiga Heavy Attack-nya ada di sini.", "Forte Circuit to 10. Inkwash and the three Heavy Attacks are both here."],
        ["Resonance Liberation, 20,71% dari DMG-nya di hitungan Kanen.", "Resonance Liberation, 20.71% of his damage in Kanen's figures."],
        ["Resonance Skill.", "Resonance Skill."],
        ["Intro Skill dan Normal Attack terakhir. Buff timnya tidak tergantung level keduanya.", "Intro Skill and Normal Attack last. His team buffs do not depend on either level."],
      ],
    }),
    b("Cuma butuh buff-nya? Hemat bahanmu", "Only want his buffs? Save your materials", "Buff timnya tidak naik dengan level skill. Jadi untuk support murni, yang penting Crit. Rate 65% dan Energy Regen.", "His team buffs do not grow with skill levels. So for a pure support, 65% Crit. Rate and Energy Regen are what matter.", {
      butir: [
        ["Naikkan dulu levelnya, kedua Inherent Skill, dan stat bonus Crit. Rate.", "Level him up first, along with both Inherent Skills and the Crit. Rate stat bonuses."],
        ["Forte Circuit dan Resonance Liberation bisa berhenti di tengah, lalu dilanjutkan belakangan. Ini saran kami.", "You can stop Forte Circuit and Resonance Liberation halfway and finish them later. This is our own advice."],
      ],
    }),
    b("Resonance Chain", "Resonance Chain", "S0 sudah cukup untuk support. WW Echoes menyarankan S2 kalau mau support yang lebih kuat, dan S3 kalau mau DPS utama.", "S0 is enough for a support. WW Echoes suggests S2 for a stronger support, and S3 for a main DPS.", {
      butir: [
        ["S1: ketiga Heavy Attack khususnya tidak bisa diinterupsi, dan Crit. Rate naik 20%.", "S1: his three special Heavy Attacks cannot be interrupted, and he gains 20% Crit. Rate."],
        ["S2: Bamboo's Shade juga memberi tim Echo Skill DMG Amplification 30%.", "S2: Bamboo's Shade also gives the team 30% Echo Skill DMG Amplification."],
        ["S3: Multiplier Resonance Liberation naik 500%, dan Resonance Skill khusus terbuka.", "S3: Resonance Liberation's multiplier goes up by 500%, and a special Resonance Skill opens up."],
        ["S4: ATK naik 20%.", "S4: 20% more ATK."],
        ["S5: DMG-nya mengabaikan 15% DEF musuh.", "S5: his damage ignores 15% of the enemy's DEF."],
        ["S6: satu serangan tambahan 600% ATK saat Inksplash of Mind berakhir, asal dia masih di lapangan. Resonance Skill khususnya juga memberi Crit. DMG 100% selama 6 detik, yang hilang kalau dia keluar.", "S6: one more hit for 600% ATK when Inksplash of Mind ends, as long as he is still on the field. His special Resonance Skill also gives 100% Crit. DMG for 6 seconds, which is lost if he swaps out."],
      ],
    }),
    b("S1 atau senjatanya dulu?", "S1 or his weapon first?", "Senjatanya, kata WW Echoes. Tapi S1 lebih masuk akal kalau kamu sudah punya senjata Crit. Rate dan sering terinterupsi.", "The weapon, says WW Echoes. But S1 makes more sense if you already own a Crit. Rate weapon and often get interrupted.", {
      butir: [
        ["Untuk DMG, S1 cuma menambah 0,9% di hitungan Kanen versi 2.7. Dengan S2, totalnya 12,4%.", "For damage, S1 only adds 0.9% in Kanen's version 2.7 figures. With S2 the total is 12.4%."],
        ["Yang tidak terlihat di angka itu: Crit. Rate 20% dari S1 membuat target 65% jauh lebih mudah.", "What that figure does not show: the 20% Crit. Rate from S1 makes the 65% target far easier."],
      ],
    }),
    b("Mulai S3: cara main sebagai DPS utama", "From S3: playing him as the main DPS", "Resonance Skill khususnya, Straw Cape in Drizzly Rain, mengisi 400 lagi. Jadi dia bisa memakai ketiga Heavy Attack dua kali dalam satu giliran.", "His special Resonance Skill, Straw Cape in Drizzly Rain, fills another 400. So he can use the three Heavy Attacks twice in one turn.", {
      langkah: [
        ["Rotasi mudah di atas, tapi jangan ganti karakter.", "The easy rotation above, but do not swap out."],
        ["Resonance Skill khusus. Syaratnya Concerto Energy penuh, dan kamu sudah keluar dari Inksplash of Mind.", "The special Resonance Skill. It needs full Concerto Energy, and you must be out of Inksplash of Mind."],
        ["2 Basic Attack. Bar-nya penuh lagi.", "2 Basic Attacks. The gauge is full again."],
        ["Tahan Basic Attack untuk ketiga Heavy Attack sekali lagi, lalu ganti.", "Hold Basic Attack for the three Heavy Attacks once more, then swap."],
      ],
    }),
    b("Apa yang berubah di putaran kedua itu?", "What changes in that second round?", "Resonance Skill khususnya memberi 500% ATK, lalu memperkuat ketiga Heavy Attack berikutnya.", "The special Resonance Skill deals 500% ATK, then strengthens the next three Heavy Attacks.", {
      butir: [
        ["Multiplier ketiganya naik 600%, menggantikan bonus 50% dari Quietude Within.", "Their multiplier goes up by 600%, in place of the 50% bonus from Quietude Within."],
        ["Serangannya juga mengembalikan 30 Concerto Energy, jadi kamu tetap bisa keluar dengan penuh. Skill ini sendiri memakai 60.", "They also return 30 Concerto Energy, so you can still leave with a full bar. The skill itself costs 60."],
        ["Di luar Co-op, Outro Skill berikutnya memberi 500% ATK.", "Outside Co-op, the next Outro Skill deals 500% ATK."],
        ["Bisa dipakai sekali tiap 20 detik.", "You can use it once every 20 seconds."],
      ],
    }),
    b("Tim untuk Qiuyuan S3", "Teams for an S3 Qiuyuan", "Sekarang dia yang butuh buff. Cari karakter yang menaikkan Heavy Attack DMG untuk karakter berikutnya.", "Now he is the one who needs buffs. Look for characters who raise Heavy Attack DMG for the next one in.", {
      ikon: [["Iuno", "Shorekeeper"], ["Phrolova", "Shorekeeper", "Cantarella"], ["Mortefi", "Shorekeeper"], ["Ciaccona", "Shorekeeper"]],
      butir: [
        ["Iuno dan Shorekeeper: Outro Skill Iuno memberi Heavy Attack DMG Amplification 50% selama 10 detik.", "Iuno and Shorekeeper: Iuno's Outro Skill gives 50% Heavy Attack DMG Amplification for 10 seconds."],
        ["Phrolova, dengan Shorekeeper atau Cantarella: 25% selama 14 detik, dan Phrolova juga memberi DMG dari luar lapangan.", "Phrolova, with Shorekeeper or Cantarella: 25% for 14 seconds, and Phrolova keeps dealing damage off the field."],
        ["Mortefi dan Shorekeeper: 38% selama 14 detik. Ini versi murahnya.", "Mortefi and Shorekeeper: 38% for 14 seconds. This is the cheaper version."],
        ["Ciaccona dan Shorekeeper: dari Flareinvain. Ciaccona membantu lewat Aero DMG, bukan Heavy Attack.", "Ciaccona and Shorekeeper: from Flareinvain. Ciaccona helps with Aero DMG, not Heavy Attack."],
      ],
    }),
    b("Urutan main untuk Qiuyuan S3", "Turn order for an S3 Qiuyuan", "Dari WW Echoes, versi 2.7. Karakter yang memberi buff Heavy Attack masuk tepat sebelum dia, dan buff itu hilang kalau Qiuyuan keluar.", "From WW Echoes, version 2.7. The character with the Heavy Attack buff goes right before him, and that buff ends if Qiuyuan swaps out.", {
      pajang: ["Shorekeeper", "Iuno", "Qiuyuan"],
      langkah: [
        ["Shorekeeper: isi Concerto Energy sampai penuh, lalu keluar.", "Shorekeeper: fill her Concerto Energy, then leave."],
        ["Iuno: rotasi mudah di halaman Iuno. Atau Mortefi maupun Phrolova di tempatnya.", "Iuno: the easy rotation on the Iuno page. Or Mortefi or Phrolova in her place."],
        ["Qiuyuan: giliran panjang dengan dua putaran Heavy Attack.", "Qiuyuan: the long turn with two rounds of Heavy Attacks."],
        ["Kembali ke Shorekeeper, lalu ulangi.", "Back to Shorekeeper, then repeat."],
      ],
    }),
    b("Cocok untuk Endstate Matrix?", "Is he good in Endstate Matrix?", "Ya, bersama Sigrika di fase 4.0. Ada Power Circuit Echo Skill yang menaikkan Echo Skill 65%.", "Yes, with Sigrika in the 4.0 phase. The Echo Skill Power Circuit raises Echo Skill by 65%.", {
      ikon: [["Sigrika", "Qiuyuan", "Lily"], [], []],
      butir: [
        ["Contoh dari satu pemain: 11.967 poin bersama Sigrika dan Lily.", "One player's result: 11,967 points with Sigrika and Lily."],
        ["Hindari Feilian Beringal dengan tim itu, karena elemennya juga Aero.", "Avoid Feilian Beringal with that team, because it is Aero as well."],
        ["Musuh dan tim lain ada di halaman Endstate Matrix.", "The enemies and other teams are on the Endstate Matrix page."],
      ],
    }),
    b("Berguna untuk menjelajah?", "Is he useful for exploring?", "Ya. Tahan Resonance Skill tanpa musuh di dekatnya, dan dia melompat lalu terbang ke depan selama STA masih ada.", "Yes. Hold Resonance Skill with no enemy nearby, and he leaps up and flies forward for as long as his STA lasts.", {
      butir: [
        ["Bisa dimulai di udara, jadi cocok untuk menyeberangi jurang.", "You can start it in mid-air, which helps when crossing gaps."],
        ["Lepas tombolnya untuk mendarat. Musuh di dekat tempat mendarat ikut terpukul.", "Release the button to land. Enemies near the landing spot get hit."],
      ],
    }),
    b("Kelebihan dan kekurangannya", "His strengths and weaknesses", "Ringkasan dari panduan dan chat pemain.", "A summary from player guides and chat.", {
      butir: [
        ["Kelebihan: gilirannya singkat dan mudah dihafal.", "Strength: his turn is short and easy to remember."],
        ["Kelebihan: buff Echo Skill yang besar, sudah lengkap di S0.", "Strength: large Echo Skill buffs, complete at S0."],
        ["Kelebihan: DMG-nya sendiri juga lumayan untuk support.", "Strength: his own damage is decent for a support, too."],
        ["Kekurangan: mudah terinterupsi sebelum S1.", "Weakness: easy to interrupt before S1."],
        ["Kekurangan: butuh Crit. Rate 65%, jadi Echo-nya tidak bisa asal.", "Weakness: he needs 65% Crit. Rate, so not just any Echoes will do."],
        ["Kekurangan: kurang berguna tanpa DPS Echo Skill.", "Weakness: less useful without an Echo Skill DPS."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Timmu terasa lemah padahal ada dia? Cek lima hal ini.", "Does your team feel weak even with him? Check these five things.", {
      butir: [
        ["Healer masuk tepat sesudah Qiuyuan. Buff 50%-nya jatuh ke orang yang salah, kecuali di tim Phrolova dan Cantarella.", "The healer comes in right after Qiuyuan. His 50% buff goes to the wrong person, except on the Phrolova and Cantarella team."],
        ["Crit. Rate masih di bawah 65%, atau malah di bawah 50%.", "Crit. Rate still below 65%, or even below 50%."],
        ["Berhenti menahan Basic Attack sebelum To Sacrifice keluar.", "Letting go of Basic Attack before To Sacrifice comes out."],
        ["Menunda terlalu lama sesudah bar-nya penuh. Inksplash of Mind cuma 8 detik, dan bar-nya kosong sesudah itu.", "Waiting too long after the gauge is full. Inksplash of Mind lasts just 8 seconds, and the gauge is empty after that."],
        ["Keluar tanpa Concerto Energy penuh, jadi Outro Skill-nya tidak jalan.", "Leaving without full Concerto Energy, so his Outro Skill never triggers."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Kamu bisa mencicilnya sebelum banner-nya kembali.", "For level 1 to 90 and every skill to 10. You can collect these before his banner returns.", {
      ikon: "teks",
      butir: [
        ["Level: Truth in Lies ×46 dan Wintry Bell ×60.", "Levels: Truth in Lies ×46 and Wintry Bell ×60."],
        ["Skill: Curse of the Abyss ×26, dari bos mingguan.", "Skills: Curse of the Abyss ×26, from a weekly boss."],
        ["Whisperin Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Whisperin Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Metallic Drip untuk skill: Inert ×25, Reactive ×28, Polarized ×55, Heterized ×67.", "Metallic Drip for skills: Inert ×25, Reactive ×28, Polarized ×55, Heterized ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm his materials", "Dari rute WW Echoes. Satu bos memberi bahan sekaligus Echo utamanya.", "From WW Echoes' route. One boss gives both a material and his main Echo.", {
      ikon: "teks",
      butir: [
        ["Truth in Lies: bos Fenrico di Lumen Tower, Fabricatorium of the Deep, Rinascita. Reminiscence: Fenrico juga dari sini.", "Truth in Lies: the boss Fenrico at Lumen Tower, Fabricatorium of the Deep, Rinascita. Reminiscence: Fenrico drops here too."],
        ["Wintry Bell: Shifang Pharmacy di Jinzhou menjual 15 tiap minggu, masing-masing 3.000 Shell Credit. Di Bell-Borne Ravine ada 31 lagi.", "Wintry Bell: Shifang Pharmacy in Jinzhou sells 15 each week, at 3,000 Shell Credits apiece. Bell-Borne Ravine has 31 more."],
        ["Curse of the Abyss: bos mingguan Threnodian: Leviathan di Three Heroes' Crest, Sanguis Plateaus.", "Curse of the Abyss: the weekly boss Threnodian: Leviathan at Three Heroes' Crest, Sanguis Plateaus."],
        ["Metallic Drip: Forgery Challenge Flaming Remnants di dekat Port City of Guixu, atau Garden of Salvation di Requiem Ravine.", "Metallic Drip: the Forgery Challenge Flaming Remnants near Port City of Guixu, or Garden of Salvation at Requiem Ravine."],
        ["Whisperin Core: dari musuh jenis Whisperin. Toko Uncle Wei di Jinzhou juga menjual 60 LF dan 20 MF, sekali saja.", "Whisperin Core: from Whisperin enemies. Uncle Wei's shop in Jinzhou also sells 60 LF and 20 MF, one time only."],
      ],
    }),
    b("Tempat mencari Echo-nya", "Where to farm his Echoes", "Semuanya di Rinascita. Jangan pakai tim Aero untuk bosnya: Aero RES-nya 40%.", "All of them are in Rinascita. Do not bring an Aero team to the boss: it has 40% Aero RES.", {
      ikon: [["Reminiscence: Fenrico"], [], [], []],
      butir: [
        ["COST 4: bos Fenrico. Dia baru terbuka sesudah Main Quest Dreamcatchers in the Secret Gardens, Chapter II Act VII.", "COST 4: the boss Fenrico. He only unlocks after the Main Quest Dreamcatchers in the Secret Gardens, Chapter II Act VII."],
        ["COST 3: Nightmare: Cyan-Feathered Heron dan Rage Against the Statue.", "COST 3: Nightmare: Cyan-Feathered Heron and Rage Against the Statue."],
        ["COST 1: Nightmare: Gulpuff, Nightmare: Chirpuff, dan Golden Junrock.", "COST 1: Nightmare: Gulpuff, Nightmare: Chirpuff and Golden Junrock."],
        ["Ketiga Nightmare itu ada di satu tempat: Nightmare Nest di Tideline Verge, Sanguis Plateaus.", "Those three Nightmares are in one place: the Nightmare Nest at Tideline Verge, Sanguis Plateaus."],
      ],
    }),
  ],
};

export const qiuyuan = halaman("qiuyuan", "Qiuyuan", isi, {
  judul: n("Qiuyuan di Wuthering Waves", "Wuthering Waves Qiuyuan Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Crit. Rate 65%, tiga Heavy Attack, tim Sigrika dan Galbrena", "65% Crit. Rate, three Heavy Attacks, Sigrika and Galbrena teams"),
  ringkas: n("Dua Basic Attack, tiga Heavy Attack, lalu buff Echo Skill besar untuk DPS utamamu.", "Two Basic Attacks, three Heavy Attacks, then a large Echo Skill buff for your main DPS."),
  utama: { posisi: "40% 40%", id: "Qiuyuan, Aero 5★, rilis di versi 2.7", en: "Qiuyuan, 5★ Aero, from Version 2.7" },
  fakta: [
    [n("Peran", "Role"), n("Support dan sub-DPS Echo Skill. DPS utama mulai S3", "Echo Skill support and sub-DPS. Main DPS from S3")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Aero, Sword", "Aero, Sword")],
    [n("Senjata", "Weapon"), n("Emerald Sentence. Gantinya Emerald of Genesis atau Feather Edge", "Emerald Sentence. Emerald of Genesis or Feather Edge as substitutes")],
    [n("Echo", "Echoes"), n("Law of Harmony ×3 dan Sierra Gale ×2, Reminiscence: Fenrico", "Law of Harmony ×3 and Sierra Gale ×2, Reminiscence: Fenrico")],
    [n("Target", "Targets"), n("Crit. Rate 65%, ATK 2.200, Crit. DMG 260%, Energy Regen 130%", "65% Crit. Rate, 2,200 ATK, 260% Crit. DMG, 130% Energy Regen")],
    [n("Tim terbaik", "Best team"), n("Sigrika, dengan Shorekeeper atau Lily", "Sigrika, with Shorekeeper or Lily")],
    [n("Banner", "Banner"), n("Terakhir sampai 3 Desember 2026. Belum ada tanggal kembali", "Last one ended on 3 December 2026. No return date yet")],
  ],
});
