// Wuthering Waves: halaman topik Hiyuki (/panduan/hiyuki/). Skill dan set Echo dari situs resmi (4613) dan wiki komunitas (wutheringwaves.fandom.com, Hiyuki/Combat, Negative Status).
// Tanggal banner dari pengumuman resmi. Build, rotasi, dan tim dari panduan pemain di Discord resmi, April sampai Desember 2026. Hitungan DMG berasal dari versi 3.3 dan ditandai di teksnya.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Hiyuki di Wuthering Waves", "Hiyuki in Wuthering Waves"),
  ket: n(
    "Hiyuki adalah DPS utama Glacio yang berganti wujud, menghunus pedang beberapa kali, lalu menutupnya dengan satu serangan besar. Halaman ini untuk yang sudah punya dia dan yang menunggu banner-nya: cara main, build, tim, dan siapa yang ditarik berikutnya.",
    "Hiyuki is a Glacio main DPS who changes form, draws her sword several times, then finishes with one huge hit. This page is for players who own her and players waiting for her banner: how to play her, her build, her teams, and who to pull next."
  ),
  baris: [
    b("Apakah Hiyuki bisa ditarik sekarang?", "Can you pull Hiyuki right now?", "Tidak. Banner terakhirnya selesai 21 Desember 2026, dan jadwal berikutnya belum diumumkan.", "No. Her last banner ended on 21 December 2026, and no new date has been announced.", {
      butir: [
        ["Versi 3.3: 30 April sampai 21 Mei 2026, banner pertamanya.", "Version 3.3: 30 April to 21 May 2026, her first banner."],
        ["Versi 3.6: 10 sampai 29 September 2026.", "Version 3.6: 10 to 29 September 2026."],
        ["Versi 3.8: 3 sampai 21 Desember 2026.", "Version 3.8: 3 to 21 December 2026."],
        ["Paruh kedua versi 4.0 diisi Lucielle, Qingxiao, dan Denia, jadi dia juga tidak ada di sana.", "The second half of version 4.0 has Lucielle, Qingxiao and Denia, so she is not there either."],
      ],
    }),
    b("Layak ditunggu?", "Is she worth waiting for?", "Ya, kalau kamu suka DPS yang jurusnya jelas dan punya teman yang cocok. Dia masih termasuk pilihan atas pemain di versi 4.0, dan skill-nya tidak pernah dilemahkan.", "Yes, if you like a DPS with a clear set of moves and you have partners for her. Players still rate her among the top picks in version 4.0, and her skills were never nerfed.", {
      butir: [
        ["Tarik saat dia kembali kalau kamu punya Lucilla, Suisui, atau Chisa.", "Pull when she returns if you own Lucilla, Suisui or Chisa."],
        ["Lynae bersama Mornye juga bisa jadi timnya.", "Lynae together with Mornye also makes a team for her."],
        ["Pertimbangkan lagi kalau belum punya satu pun. Teman terbaiknya semua 5★ terbatas.", "Think twice if you have none of them. Her best partners are all limited 5★ characters."],
      ],
    }),
    b("Sudah punya Hiyuki: tarik siapa berikutnya?", "You own Hiyuki: who should you pull next?", "Lengkapi timnya dulu. Lucilla dan Suisui juga sedang tidak ada di banner, jadi simpan Astrite-mu.", "Finish her team first. Lucilla and Suisui are not on a banner either, so save your Astrite.", {
      pajang: ["Lucilla", "Suisui", "Frostburn"],
      langkah: [
        ["Lucilla atau Suisui, siapa pun yang belum kamu punya.", "Lucilla or Suisui, whichever you are missing."],
        ["Frostburn, senjata khasnya, di banner Hiyuki berikutnya.", "Frostburn, her signature weapon, on her next banner."],
        ["DPS utama kedua dengan Attribute lain, supaya tim lainmu ikut kuat.", "A second main DPS with another Attribute, so your other team gets stronger too."],
      ],
    }),
    b("Hiyuki atau tunggu Amethyst?", "Hiyuki or wait for Amethyst?", "Per 31 Desember, skill Amethyst belum diumumkan. Semua perbandingan yang beredar masih tebakan pemain.", "As of 31 December, Amethyst's skills are not public. Every comparison you see is still a player's guess.", {
      butir: [
        ["Tim Hiyuki-mu sudah jalan: tidak perlu buru-buru. Tunggu detail resminya.", "Your Hiyuki team already works: no rush. Wait for the official details."],
        ["Jangan membongkar build Hiyuki atau berhenti menaikkannya karena tebakan.", "Do not scrap her build or stop leveling her because of guesses."],
      ],
    }),
    b("Cara kerjanya dalam satu putaran", "How one full cycle works", "Isi satu bar, masuk ke wujud bersalju, hunus pedang tiga kali, lalu lepaskan serangan besar.", "Fill one gauge, step into her snowy form, draw the sword three times, then let the big hit go.", {
      langkah: [
        ["Isi Dedication sampai 300 dengan Intro Skill dan serangan biasa.", "Fill Dedication to 300 with her Intro Skill and normal attacks."],
        ["Tahan Basic Attack untuk Frost Splinter. Resonance Liberation pertama terbuka.", "Hold Basic Attack for Frost Splinter. This unlocks her first Resonance Liberation."],
        ["Tekan Resonance Liberation. Dia masuk ke Foreclaimed Self, tanpa memakai Resonance Energy.", "Press Resonance Liberation. She enters Foreclaimed Self, at no Resonance Energy cost."],
        ["Serang untuk mengisi Frostheart, lalu pakai Iai tiga kali.", "Attack to fill Frostheart, then use Iai three times."],
        ["Tahan Basic Attack untuk Bitterfrost.", "Hold Basic Attack for Bitterfrost."],
        ["TAHAN Resonance Liberation untuk serangan besarnya. Dia kembali ke wujud biasa.", "HOLD Resonance Liberation for the big hit. She returns to her normal form."],
      ],
      foto: [
        v("hiyuki-splinter", "Frost Splinter: tahan Basic Attack saat Dedication penuh", "Frost Splinter: hold Basic Attack when Dedication is full"),
        v("hiyuki-inward", "Inward Vision: Resonance Liberation pertama, pintu ke Foreclaimed Self", "Inward Vision: the first Resonance Liberation, her way into Foreclaimed Self"),
      ],
    }),
    b("Resonance Liberation kedua harus ditahan", "Hold the second Resonance Liberation", "Kalau serangan besarnya terasa lemah, biasanya tombolnya cuma ditekan. Ini kesalahan yang sering ditanyakan pemain.", "If the big hit feels weak, you most likely tapped the button. Players ask about this one a lot.", {
      butir: [
        ["Ditekan sebentar: Snowforged Blade cuma terpakai kalau jumlahnya tepat 3.", "Tap: it only spends Snowforged Blade if you have exactly 3."],
        ["Ditahan: semuanya terpakai satu per satu, berapa pun jumlahnya.", "Hold: it spends them one by one, however many you have."],
        ["Makin banyak Snowforged Blade, makin besar DMG-nya. Bitterfrost memberi satu.", "The more Snowforged Blade, the more DMG. Bitterfrost gives one."],
        ["Putaran pertama lebih kuat karena ada satu tambahan gratis, yang cuma terisi di luar pertarungan.", "The first cycle is stronger because of one free blade, which only refills out of combat."],
      ],
      foto: [v("hiyuki-blade", "Blade Liberation: Resonance Liberation kedua, serangan terbesarnya", "Blade Liberation: the second Resonance Liberation, her biggest hit")],
    }),
    b("Cara memakai Iai", "How to use Iai", "Iai adalah tebasan cepat saat pedangnya ditarik dari sarung. Butuh sedikit latihan karena biasanya dimulai dari Dodge. Cara lainnya: tahan Resonance Skill sesudah memakainya di wujud bersalju.", "Iai is a quick slash as she draws her sword. It takes a little practice because it usually starts from a Dodge. The other way in: hold Resonance Skill after using it in her snowy form.", {
      langkah: [
        ["Pastikan Frostheart minimal 100. Satu Iai memakai 100.", "Make sure you have at least 100 Frostheart. Each Iai costs 100."],
        ["Serang dulu, baru Dodge. Dodge tanpa menyerang tidak membuka Iai.", "Attack first, then Dodge. A Dodge with no attack before it does not open Iai."],
        ["Tekan Basic Attack untuk Iai.", "Press Basic Attack for Iai."],
        ["Selama Frostheart masih 100 atau lebih, tekan Basic Attack lagi untuk Iai berikutnya, tanpa Dodge baru. Setelah 3 Iai, lanjut ke Bitterfrost.", "While Frostheart is still 100 or more, press Basic Attack again for the next Iai, with no new Dodge. After 3 Iai, go on to Bitterfrost."],
      ],
      foto: [v("hiyuki-iai", "Iai: tebasan dari Iai Stance, sekaligus menahan serangan musuh", "Iai: the slash from Iai Stance, which also blocks an enemy attack")],
    }),
    b("Rotasi mudah dengan tiga Iai", "The easy rotation with three Iai", "Dari kartu rotasi rolang, versi 4.0. Mulai dengan Intro Skill.", "From rolang's rotation cards, version 4.0. Start with her Intro Skill.", {
      langkah: [
        ["Basic Attack sekali, lalu tahan untuk Frost Splinter.", "One Basic Attack, then hold it for Frost Splinter."],
        ["Resonance Liberation.", "Resonance Liberation."],
        ["Basic Attack 3 kali, Resonance Skill 2 kali, lalu Basic Attack 3 kali lagi.", "3 Basic Attacks, Resonance Skill 2 times, then 3 more Basic Attacks."],
        ["Tune Break kalau sudah siap.", "Tune Break if it is ready."],
        ["Basic Attack, Dodge, lalu Iai 3 kali.", "Basic Attack, Dodge, then Iai 3 times."],
        ["Tahan Basic Attack untuk Bitterfrost.", "Hold Basic Attack for Bitterfrost."],
        ["Tahan Resonance Liberation, lalu ganti karakter.", "Hold Resonance Liberation, then swap out."],
      ],
    }),
    b("Kapan pindah ke empat Iai", "When to move on to four Iai", "Setelah versi tiga Iai lancar. Hasilnya lebih besar, tapi satu kesalahan bisa merusak putarannya.", "Once the version with three Iai feels natural. It deals more, but one slip can ruin the cycle.", {
      butir: [
        ["Isi sebagian Dedication lebih awal: masuk sebentar ke Hiyuki saat giliran support, lalu keluar lagi.", "Fill part of Dedication early: switch to Hiyuki briefly during a support's turn, then switch back."],
        ["Pakai Resonance Skill di udara supaya Frostheart terisi lebih cepat.", "Use Resonance Skill in the air so Frostheart fills faster."],
        ["Bagi Iai menjadi dua pasang, dengan serangan biasa di antaranya.", "Split the Iai into two pairs, with normal attacks between them."],
        ["Tune Break tepat sesudah Iai kedua membuat putarannya sedikit lebih cepat, kata 2 pemain di Discord resminya. Sesudahnya langsung keluar Basic Attack ketiga. Dodge, lalu mulai lagi dari Basic Attack pertama.", "Using Tune Break right after the second Iai makes the cycle a little faster, according to 2 players on the official Discord. Her third Basic Attack comes out straight away. Dodge, then start again from the first Basic Attack."],
        ["Versi lima Iai juga ada, tapi tidak dibutuhkan untuk konten biasa.", "A version with five Iai exists too, but normal content never asks for it."],
      ],
    }),
    b("Glacio Chafe dan Glacio Bite", "Glacio Chafe and Glacio Bite", "Glacio Chafe adalah tumpukan es yang memperlambat musuh. Bersama Hiyuki, tumpukan itu berubah menjadi Glacio Bite, yang memberi DMG tiap kali dipasang.", "Glacio Chafe is a stack of frost that slows enemies. With Hiyuki on the team it becomes Glacio Bite, which deals DMG every time it is applied.", {
      butir: [
        ["DMG Glacio Bite mengikuti batas maksimum tumpukannya, bukan jumlahnya sekarang.", "Glacio Bite DMG follows the maximum stack limit, not the current count."],
        ["Karena itu Suisui dan Chisa berharga: keduanya menaikkan batas itu.", "That is why Suisui and Chisa are valuable: both raise that limit."],
        ["Teman yang memasang Glacio Chafe atau Havoc Bane memberinya Snow Rust, yang menaikkan Crit. DMG dan Glacio Bite.", "Partners who apply Glacio Chafe or Havoc Bane give her Snow Rust, which raises Crit. DMG and Glacio Bite."],
        ["Lucilla dan Suisui memasang Glacio Chafe, dan Chisa memasang Havoc Bane. Lucilla harus di mode Glacio Chafe, bukan mode Echo.", "Lucilla and Suisui apply Glacio Chafe, and Chisa applies Havoc Bane. Lucilla must be in Glacio Chafe mode, not Echo mode."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Lucilla dan Suisui adalah pasangan yang paling sering disarankan panduan sejak versi 3.5.", "Lucilla and Suisui are the pair that guides have suggested most since version 3.5.", {
      ikon: [["Hiyuki", "Lucilla", "Suisui"], ["Hiyuki", "Lucilla", "Chisa"], ["Hiyuki", "Lynae", "Mornye"], []],
      butir: [
        ["Hiyuki, Lucilla, Suisui: tim terbaiknya.", "Hiyuki, Lucilla, Suisui: her best team."],
        ["Hiyuki, Lucilla, Chisa: hampir setara, dan Chisa juga menyembuhkan.", "Hiyuki, Lucilla, Chisa: very close, and Chisa heals as well."],
        ["Hiyuki, Lynae, Mornye: pilihan bagus kalau tiga nama di atas belum ada.", "Hiyuki, Lynae, Mornye: a good choice if you own none of those three."],
        ["Jangan pasang Chisa dan Mornye bersamaan. Kamu kehilangan sub-DPS.", "Do not run Chisa and Mornye together. You give up your sub-DPS."],
      ],
    }),
    b("Tim murah yang masuk akal", "A budget team that makes sense", "Sanhua adalah karakter 4★ yang paling mudah masuk. Gilirannya singkat, jadi tidak memakan waktu Hiyuki.", "Sanhua is the easiest 4★ to fit in. Her turn is short, so she does not eat into Hiyuki's time.", {
      ikon: [["Hiyuki", "Sanhua", "Suisui"], ["Hiyuki", "Sanhua", "Verina", "Baizhi"], ["Sanhua"]],
      butir: [
        ["Hiyuki, Sanhua, Suisui: kalau kamu cuma punya satu support 5★ terbatas.", "Hiyuki, Sanhua, Suisui: if you own just one limited 5★ support."],
        ["Hiyuki, Sanhua, Verina atau Baizhi: tanpa karakter terbatas lain.", "Hiyuki, Sanhua, Verina or Baizhi: with no other limited character."],
        ["Buff Basic Attack dari Sanhua hampir tidak terpakai, karena sebagian besar serangan Hiyuki dihitung sebagai Resonance Liberation DMG. Kelebihannya cuma giliran yang singkat, jadi ganti dia begitu punya Lucilla atau Lynae.", "Sanhua's Basic Attack buff is barely used, because most of Hiyuki's hits count as Resonance Liberation DMG. Her short turn is the real advantage, so replace her once you have Lucilla or Lynae."],
      ],
    }),
    b("Pengganti Lucilla dan Suisui", "Replacing Lucilla or Suisui", "Tidak ada hitungan yang mencakup semua tim, jadi pakai urutan ini sebagai arah saja.", "No single set of figures covers every team, so treat this order as a direction only.", {
      ikon: [["Lucilla", "Lynae"], ["Suisui", "Chisa"], ["Mornye", "Lynae"]],
      butir: [
        ["Lucilla diganti Lynae: sekitar 9% lebih lemah menurut satu hitungan pemain dari Juni.", "Lucilla replaced by Lynae: about 9% weaker by one player's figures from June."],
        ["Suisui diganti Chisa: selisihnya kecil. Shorekeeper dan Verina aman, tapi tidak memberi Snow Rust.", "Suisui replaced by Chisa: a small gap. Shorekeeper and Verina are safe but give no Snow Rust."],
        ["Mornye paling berguna kalau Lynae juga ada di tim.", "Mornye does the most when Lynae is on the team too."],
      ],
    }),
    b("Apakah Anna cocok dengan Hiyuki?", "Does Anna work with Hiyuki?", "Bisa, di mode Tune Concord. Tapi jangan tarik Anna cuma untuk Hiyuki.", "Yes, in Tune Concord mode. Just do not pull Anna only for Hiyuki.", {
      pajang: ["Hiyuki", "Anna"],
      butir: [
        ["Buff Basic Attack dari Anna terbuang, karena serangan Hiyuki dihitung sebagai Resonance Liberation DMG.", "Anna's Basic Attack buff is wasted, because Hiyuki's hits count as Resonance Liberation DMG."],
        ["Buff All DMG-nya tetap berlaku.", "Her All DMG buff still works."],
        ["Satu pemain di obrolan akhir Desember menilai Anna masih jauh di bawah Lucilla. Pemain lain merasa hasilnya naik setelah Sanhua diganti Anna.", "One player in late December chat puts Anna well below Lucilla. Another saw higher DMG after swapping Sanhua for Anna."],
        ["Pakai Anna kalau kamu sudah punya dia, dan Lucilla atau Lynae belum ada.", "Use Anna if you already own her and lack Lucilla and Lynae."],
      ],
    }),
    b("Senjata terbaik dan pilihan gratis", "Best weapons and free options", "Emerald of Genesis sudah cukup untuk konten biasa. Senjata khasnya lebih baik daripada menambah Resonance Chain.", "Emerald of Genesis is enough for normal content. Her signature is a better buy than Resonance Chain.", {
      ikon: "awal", foto: [senjata("Frostburn", "Frostburn, senjata khas Hiyuki. Gambar dari pengumuman banner resminya.", "Frostburn, Hiyuki's signature weapon. Artwork from its official banner notice.")],
      butir: [
        ["Frostburn (5★): senjata khasnya. Sekitar 13% sampai 25% di atas Emerald of Genesis, tergantung panduannya.", "Frostburn (5★): her signature. About 13% to 25% ahead of Emerald of Genesis, depending on the guide."],
        ["Emerald of Genesis (5★ standar): Crit. Rate, ATK, dan Energy Regen.", "Emerald of Genesis (standard 5★): Crit. Rate, ATK and Energy Regen."],
        ["Blazing Brilliance (5★): setara Emerald of Genesis, kalau kebetulan kamu punya.", "Blazing Brilliance (5★): on par with Emerald of Genesis, if you happen to own it."],
        ["Feather Edge (4★): sekitar 6% di bawah Emerald of Genesis kalau duplikatnya penuh.", "Feather Edge (4★): about 6% below Emerald of Genesis at full duplicates."],
      ],
    }),
    b("Echo terbaik", "Best Echoes", "Wishes of Quiet Snowfall ×5 di semua panduan. Lucilla memakai set yang sama, jadi sisa Echo-nya tidak terbuang.", "Wishes of Quiet Snowfall ×5 in every guide. Lucilla uses the same set, so your spare Echoes are not wasted.", {
      pajang: ["Wishes of Quiet Snowfall", "Reminiscence: Threnodian - Voidborne Construct"], ikon: "teks",
      butir: [
        ["Memasang Glacio Chafe menaikkan Glacio DMG 10% selama 15 detik.", "Applying Glacio Chafe raises Glacio DMG by 10% for 15 seconds."],
        ["Saat bertarung, set ini juga memberi 25% Crit. Rate. Lihat target di bawah.", "In combat the set also gives 25% Crit. Rate. See the targets below."],
        ["Echo utama: Reminiscence: Threnodian - Voidborne Construct.", "Main Echo: Reminiscence: Threnodian - Voidborne Construct."],
        ["Sementara: Lingering Tunes ×5.", "Temporary: Lingering Tunes ×5."],
      ],
    }),
    b("Main stat, substat, dan target", "Main stats, substats and targets", "Patokan: Crit. Rate 75% di halaman stat, Crit. DMG 255% sampai 270%, ATK 2.100, dan Energy Regen 120% sampai 130%.", "Aim for 75% Crit. Rate on the stat page, 255% to 270% Crit. DMG, 2,100 ATK and 120% to 130% Energy Regen.", {
      butir: [
        ["Kenapa cuma 75%? Set Echo-nya menambah 25% saat bertarung, jadi totalnya 100%. Lebih dari itu terbuang.", "Why only 75%? Her Echo set adds 25% in combat, for a total of 100%. Anything above is wasted."],
        ["COST 4: Crit. DMG. Pakai Crit. Rate kalau masih kurang.", "COST 4: Crit. DMG. Use Crit. Rate if you are short."],
        ["COST 3: Glacio DMG di keduanya. ATK% di salah satunya hampir sama.", "COST 3: Glacio DMG on both. ATK% on one of them is almost equal."],
        ["COST 1: ATK% di keduanya.", "COST 1: ATK% on both."],
        ["Substat: Crit. Rate, Crit. DMG, ATK%, lalu Resonance Liberation DMG Bonus.", "Substats: Crit. Rate, Crit. DMG, ATK%, then Resonance Liberation DMG Bonus."],
      ],
    }),
    b("Substat yang tidak perlu dikejar", "Substats you can ignore", "Hampir semua serangannya di Foreclaimed Self dihitung sebagai Resonance Liberation DMG, walau tombolnya Basic Attack.", "Nearly all her hits in Foreclaimed Self count as Resonance Liberation DMG, even though you press Basic Attack.", {
      butir: [
        ["Basic Attack DMG Bonus dan Heavy Attack DMG Bonus hampir tidak berpengaruh.", "Basic Attack DMG Bonus and Heavy Attack DMG Bonus do almost nothing."],
        ["Energy Regen cukup satu atau dua substat. Resonance Liberation pertamanya gratis.", "One or two Energy Regen substats will do. Her first Resonance Liberation is free."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Tiga yang teratas dinaikkan sampai 10. Persentasenya sumbangan DMG menurut hitungan Kanen.", "Take the top three to 10. The percentages are DMG shares from Kanen's figures.", {
      langkah: [
        ["Buka kedua Inherent Skill.", "Unlock both Inherent Skills."],
        ["Resonance Liberation: 37%.", "Resonance Liberation: 37%."],
        ["Normal Attack: 27%.", "Normal Attack: 27%."],
        ["Forte Circuit: 24%.", "Forte Circuit: 24%."],
        ["Resonance Skill: 8%, dan Intro Skill: 1%. Keduanya boleh berhenti di 8.", "Resonance Skill: 8%, and Intro Skill: 1%. Both can stop at 8."],
      ],
    }),
    b("Resonance Chain mana yang layak", "Which Resonance Chain is worth it", "Dia lengkap tanpa Resonance Chain. Ambil Frostburn dulu, baru pikirkan yang ketiga. Angkanya kenaikan total dari hitungan Kanen, versi 3.3.", "She is complete without any. Get Frostburn first, then think about the third. The figures are Kanen's total gains, version 3.3.", {
      butir: [
        ["Pertama: 9%. Serangan biasanya di Foreclaimed Self jauh lebih kuat.", "First: 9%. Her normal attacks in Foreclaimed Self hit much harder."],
        ["Kedua: 28%. Iai lebih kuat, dan tiap pertarungan dimulai dengan lebih banyak bekal.", "Second: 28%. Iai hits harder, and she starts each fight better prepared."],
        ["Ketiga: 59%. Titik berhenti yang paling sering disarankan.", "Third: 59%. The stopping point guides suggest most."],
        ["Keenam: 131%. Untuk penggemar beratnya.", "Sixth: 131%. For people who truly love her."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Kalau putarannya berantakan, cek empat hal ini.", "If your cycle falls apart, check these four things.", {
      butir: [
        ["Ganti karakter sesudah Resonance Skill di wujud biasa. Bonus pengisian Dedication-nya hilang.", "Swapping out after Resonance Skill in her normal form. The bonus Dedication is lost."],
        ["Resonance Liberation kedua dipakai sebelum Bitterfrost.", "Using the second Resonance Liberation before Bitterfrost."],
        ["Dodge saat Frostheart belum 100.", "Dodging before you have 100 Frostheart."],
        ["Lucilla tertinggal di mode Echo. Satu pemain baru menyadarinya setelah skor Endstate Matrix-nya jauh di bawah timnya yang lain.", "Lucilla is still in Echo mode. One player only noticed after an Endstate Matrix score far below their other team."],
        ["Panik saat diserang. Frost Splinter tidak bisa terganggu, dan Iai menahan serangan.", "Panicking under attack. Frost Splinter cannot be interrupted, and Iai blocks hits."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10.", "For level 1 to 90 and every skill to 10.", {
      ikon: "teks",
      butir: [
        ["Level: Our Choice ×46 dan Redbell ×60.", "Levels: Our Choice ×46 and Redbell ×60."],
        ["Skill: We Who Question ×26, dari bos mingguan.", "Skills: We Who Question ×26, from a weekly boss."],
        ["Exoswarm Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Exoswarm Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Polarizer untuk skill: Broken Wing ×25, Monowing ×28, Polywing ×55, Layered Wing ×67.", "Polarizer for skills: Broken Wing ×25, Monowing ×28, Polywing ×55, Layered Wing ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm the materials", "Semuanya bisa dikumpulkan sambil menunggu banner-nya.", "You can gather all of it while you wait for her banner.", {
      ikon: "teks",
      butir: [
        ["Our Choice: bos Nameless Explorer di SkyArk Space Station.", "Our Choice: the boss Nameless Explorer at SkyArk Space Station."],
        ["Redbell: petik di Solisia Landing dan Sealed Fissure, atau beli 15 per minggu di toko Startorch Academy.", "Redbell: pick it at Solisia Landing and Sealed Fissure, or buy 15 per week at the Startorch Academy shop."],
        ["We Who Question: bos mingguan Seed of Illusory Origin di Dimmr Deep.", "We Who Question: the weekly boss Seed of Illusory Origin in Dimmr Deep."],
        ["Polarizer: Forgery Challenge Fallen Sanctum. Exoswarm Core: musuh Exoswarm.", "Polarizer: the Forgery Challenge Fallen Sanctum. Exoswarm Core: Exoswarm enemies."],
      ],
    }),
  ],
};

export const hiyuki = halaman("hiyuki", "Hiyuki", isi, {
  judul: n("Hiyuki di Wuthering Waves", "Wuthering Waves Hiyuki Guide"),
  topik: n("Build, Rotasi Iai & Tim", "Build, Iai Rotation & Teams"),
  kartu: n("Rotasi tiga Iai, tim murah, dan siapa yang ditarik berikutnya.", "The rotation with three Iai, budget teams, and who to pull next."),
  ringkas: n("Build Hiyuki di Wuthering Waves: rotasi Iai, tim Lucilla dan Suisui, tim murah, senjata, Crit. Rate 75%, dan jadwal banner.", "Hiyuki build for Wuthering Waves: Iai rotation, Lucilla and Suisui team, budget team, weapons, 75% Crit. Rate, banner dates."),
  utama: { posisi: 50, id: "Hiyuki, Resonator Glacio 5★ yang rilis di versi 3.3", en: "Hiyuki, the 5★ Glacio Resonator released in Version 3.3" },
  fakta: [
    [n("Peran", "Role"), n("DPS utama Glacio Chafe", "Glacio Chafe main DPS")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Glacio, Sword", "Glacio, Sword")],
    [n("Senjata", "Weapon"), n("Frostburn, atau Emerald of Genesis gratis", "Frostburn, or Emerald of Genesis for free")],
    [n("Echo", "Echo"), n("Wishes of Quiet Snowfall ×5", "Wishes of Quiet Snowfall ×5")],
    [n("Target", "Targets"), n("Crit. 75/260, Energy Regen 120%", "75/260 Crit., 120% Energy Regen")],
    [n("Tim terbaik", "Best team"), n("Lucilla dan Suisui", "Lucilla and Suisui")],
    [n("Banner", "Banner"), n("Belum ada jadwal baru", "No new date yet")],
  ],
});
