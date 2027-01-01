// Wuthering Waves: halaman topik Suoming (/panduan/suoming/). Skill dari gambar Combat Guide di pengumuman resminya (5644), angkanya dari wiki komunitas
// (wutheringwaves.fandom.com, Suoming/Combat, halaman senjatanya, dan skill teman setimnya). Tanggal banner dari pengumuman resmi di Discord dan X (21 Oktober 2026). Build, rotasi, dan tim dari panduan pemain di
// Discord resmi, Oktober sampai Desember 2026 (versi 3.7, 3.8, dan 4.0). Hitungan DMG ditandai siapa pembuatnya. Jumlah persen skill dihitung sendiri dari angka level 10.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Suoming di Wuthering Waves", "Suoming in Wuthering Waves"),
  ket: n(
    "Suoming punya dua peran: sub-DPS untuk tim Unison bersama Hsin atau Jinhsi, dan DPS utama Electro bersama Anna. Halaman ini membantu kamu memilih perannya, lalu memberi rotasi, tim murah, senjata, dan build untuk masing-masing.",
    "Suoming has two roles: a sub-DPS for Unison teams with Hsin or Jinhsi, and an Electro main DPS with Anna. This page helps you pick her role, then covers rotations, a cheap team, weapons and a build for each."
  ),
  baris: [
    b("Apakah Suoming bisa ditarik sekarang?", "Can you pull Suoming right now?", "Tidak. Dia baru sekali punya banner, dan tanggal kembalinya belum diumumkan.", "No. She has had only one banner so far, and no return date has been announced.", {
      butir: [
        ["Versi 3.7: 22 Oktober sampai 11 November 2026, dengan nama banner Nine Deaths, One Unbent Heart.", "Version 3.7: 22 October to 11 November 2026, on the banner Nine Deaths, One Unbent Heart."],
        ["Paruh kedua versi 4.0 diisi Lucielle, Qingxiao, dan Denia, jadi dia tidak ada di sana.", "The second half of version 4.0 has Lucielle, Qingxiao and Denia, so she is not there."],
        ["Ada pemain yang menebak dia kembali di versi 4.1 bersama Hsin. Itu cuma tebakan, belum ada pengumuman dari Kuro Games.", "At least one player guesses she returns in version 4.1 along with Hsin. That is only a guess, with nothing announced by Kuro Games."],
      ],
    }),
    b("Layak ditunggu?", "Is she worth waiting for?", "Ya, terutama kalau kamu sudah punya Hsin atau Anna. Tanpa keduanya, pilihan timnya terbatas.", "Yes, above all if you already own Hsin or Anna. Without either, her team options are limited.", {
      ikon: [["Hsin"], ["Anna"], [], []],
      butir: [
        ["Punya Hsin: dia teman terbaiknya untuk mode Unison. WW Echoes sangat menyarankannya.", "You own Hsin: she is the best partner for Unison mode. WW Echoes highly recommends her here."],
        ["Punya Anna: Suoming jadi DPS utama yang kuat, tanpa butuh Hsin.", "You own Anna: Suoming becomes a strong main DPS, with no need for Hsin."],
        ["Akun baru: disarankan kalau kamu ingin tim Unison atau belum punya DPS utama.", "New account: suggested if you want a Unison team or still lack a main DPS."],
        ["Sudah punya DPS utama Electro lain: boleh dilewati.", "You already have another Electro main DPS: feel free to skip her."],
      ],
    }),
    b("Punya Suoming tapi tidak punya Hsin?", "You have Suoming but not Hsin?", "Dia tetap berguna. Pakai dia sebagai DPS utama, karena peran itu tidak butuh teman Unison.", "She is still useful. Play her as your main DPS, since that role needs no Unison partner.", {
      ikon: [["Anna"], ["Sanhua"], ["Jinhsi"]],
      butir: [
        ["Anna sekarang teman terbaiknya untuk peran ini. Kalau belum punya, Lynae juga bagus.", "Anna is now her best partner for this role. If you do not have Anna, Lynae is good too."],
        ["Pilihan murahnya Sanhua, yang 4★ dan menaikkan Basic Attack DMG.", "The cheap option is Sanhua, a 4★ who raises Basic Attack DMG."],
        ["Punya Jinhsi? Suoming bisa jadi sub-DPS Unison untuknya.", "Own Jinhsi? Suoming can be her Unison sub-DPS."],
      ],
    }),
    b("Sudah punya dia: tarik apa berikutnya?", "You own her: what should you pull next?", "Temannya dulu, baru senjatanya. Emerald of Genesis dari banner standar sudah cukup untuk mulai. Urutan ini dari kartu build Sydney, versi 3.7.", "Her partner first, then her weapon. The standard Emerald of Genesis is enough to start with. This order is from Sydney's build card, version 3.7.", {
      pajang: ["Hsin", "Anna", "Unspoken Rue", "Shorekeeper"],
      langkah: [
        ["Hsin untuk tim Unison, atau teman untuk peran DPS utama. Kartu itu menulis Lynae, dan sejak versi 4.0 Anna lebih cocok.", "Hsin for a Unison team, or a partner for the main DPS role. The card lists Lynae, and since version 4.0 Anna fits better."],
        ["Unspoken Rue, senjata khasnya, kalau dia DPS utamamu.", "Unspoken Rue, her signature weapon, if she is your main DPS."],
        ["Support seperti Shorekeeper atau Mornye.", "A support such as Shorekeeper or Mornye."],
        ["Resonance Chain ketiga, kalau masih ada sisa.", "Her third Resonance Chain node, if you have pulls left."],
      ],
    }),
    b("Sub-DPS atau DPS utama?", "Sub-DPS or main DPS?", "Yang menentukan adalah tombol sesudah Resonance Liberation. Ganti karakter berarti sub-DPS. Tekan Resonance Skill berarti DPS utama.", "The button you press after Resonance Liberation decides it. Swap out and she is a sub-DPS. Press Resonance Skill and she is the main DPS.", {
      ikon: [["Hsin", "Jinhsi"], ["Anna", "Lynae", "Sanhua"], [], []],
      butir: [
        ["Sub-DPS: dia masuk dua kali per putaran, memperkuat Hsin atau Jinhsi, dan meninggalkan petir yang terus menyerang.", "Sub-DPS: she comes in twice per cycle, strengthens Hsin or Jinhsi, and leaves thunder behind that keeps attacking."],
        ["DPS utama: dia masuk terakhir dan menyelesaikan semuanya dalam satu giliran sekitar 12 detik.", "Main DPS: she comes in last and does everything in one turn of about 12 seconds."],
        ["Jangan mencampur keduanya dalam satu putaran. Sesudah kamu memakai Unison untuk ganti karakter, mode DPS utamanya terkunci selama 30 detik.", "Do not mix the two in one cycle. Once you use Unison to swap, her main DPS mode is locked for 30 seconds."],
        ["Unison Response tidak jalan di Co-op. Pakai peran DPS utama saat main bareng.", "Unison Response does not work in Co-op. Use the main DPS role when you play with others."],
      ],
    }),
    b("Cara kerjanya dalam satu putaran", "How one full cycle works", "Masuk dengan Intro Skill, isi bar Delusion sampai 800, lalu keluarkan Engraved Heart, serangan penutupnya yang sangat besar.", "Enter with her Intro Skill, fill the Delusion gauge to 800, then release Engraved Heart, her huge finisher.", {
      langkah: [
        ["Dia mulai di Awakened Mind, wujud lemahnya. Intro Skill langsung mengubahnya ke Deep Mind.", "She starts in Awakened Mind, her weaker form. Her Intro Skill changes her to Deep Mind at once."],
        ["Di Deep Mind, payungnya terbuka: Basic Attack jadi 4 serangan yang lebih kuat, dan Resonance Liberation terbuka.", "In Deep Mind her umbrella opens: her Basic Attack becomes 4 stronger hits, and Resonance Liberation unlocks."],
        ["Pakai Resonance Liberation. Bar terisi 200, dan dia mendapat Unison selama 5 detik.", "Use Resonance Liberation. It adds 200 to the gauge and gives her Unison for 5 seconds."],
        ["Terus serang sampai bar penuh. Sisanya cuma terisi kalau dia sendiri yang menyerang di lapangan.", "Keep attacking until the gauge is full. The rest only fills from her own hits while she is on the field."],
        ["Tekan Resonance Skill untuk menarik musuh ke satu titik.", "Press Resonance Skill to pull enemies together."],
        ["Tekan Basic Attack untuk Engraved Heart. Sesudah itu dia kembali ke Awakened Mind, siap untuk Intro Skill berikutnya.", "Press Basic Attack for Engraved Heart. After that she returns to Awakened Mind, ready for her next Intro Skill."],
      ],
      foto: [
        v("suoming-canopy", "Basic Attack di Deep Mind, dengan payung terbuka", "Her Basic Attack in Deep Mind, with the umbrella open"),
        v("suoming-heart", "Engraved Heart, serangan penutupnya", "Engraved Heart, her finisher"),
      ],
    }),
    b("Serangan mana yang paling besar?", "Which of her attacks hit hardest?", "Engraved Heart jauh di atas yang lain. Jumlahnya dari angka skill level 10.", "Engraved Heart is far above the rest. The totals come from the level 10 skill numbers.", {
      butir: [
        ["Engraved Heart: sekitar 1.550% ATK. Kalau tombolnya ditahan, dia menyerang terus lebih lama.", "Engraved Heart: about 1,550% ATK. Hold the button and she keeps attacking for longer."],
        ["Miasma Lock, Resonance Liberation-nya: sekitar 700% ATK. Butuh 125 Resonance Energy, dengan jeda 25 detik.", "Miasma Lock, her Resonance Liberation: about 700% ATK. It needs 125 Resonance Energy and has a 25-second cooldown."],
        ["Intro Skill: sekitar 370% ATK dari Awakened Mind, dan 530% dari Deep Mind.", "Intro Skill: about 370% ATK from Awakened Mind and 530% from Deep Mind."],
        ["Basic Attack di Deep Mind: 130% sampai 360% ATK per tahap. Sebagai DPS utama, angkanya jadi dua kali lipat.", "Basic Attack in Deep Mind: 130% to 360% ATK per stage. As a main DPS these numbers double."],
      ],
    }),
    b("Mode DPS utama: Seal Master", "Main DPS mode: Seal Master", "Seal Master aktif kalau kamu menekan Resonance Skill saat dia masih punya Unison. Lamanya 12 detik.", "Seal Master turns on when you press Resonance Skill while she still has Unison. It lasts 12 seconds.", {
      butir: [
        ["Basic Attack payung terbuka naik 100%, dan Crit. DMG-nya naik 100%. Engraved Heart ikut mendapat Crit. DMG itu, jadi keluarkan sebelum 12 detik habis.", "Her open-umbrella Basic Attacks gain 100%, and her Crit. DMG rises by 100%. Engraved Heart gets that Crit. DMG too, so release it before the 12 seconds run out."],
        ["Tiap tahap Basic Attack itu juga mengisi 5 Concerto Energy tambahan.", "Each stage of those Basic Attacks also restores 5 extra Concerto Energy."],
        ["Harganya: Unison dan 20 Concerto Energy terpakai, dan bar Delusion kembali ke nol. Karena itu, tekan Resonance Skill tepat sesudah Resonance Liberation, bukan di tengah serangan.", "The price: it uses up Unison and 20 Concerto Energy and resets the Delusion gauge to zero. So press Resonance Skill right after Resonance Liberation, not midway through your attacks."],
        ["Seal Master hilang kalau dia keluar dari lapangan.", "Seal Master ends if she leaves the field."],
      ],
    }),
    b("Mode sub-DPS: apa yang dia berikan?", "Sub-DPS mode: what does she bring?", "Kalau kamu ganti karakter saat Unison aktif, temannya mendapat banyak bonus sekaligus.", "If you swap while Unison is active, the next character gets several bonuses at once.", {
      butir: [
        ["Electro DMG Amplification 20% selama 8 detik. Kalau temannya sudah punya Unison Boon, Resonance Skill DMG-nya juga naik 25%.", "20% Electro DMG Amplification for 8 seconds. If that teammate already has Unison Boon, they also get 25% Resonance Skill DMG."],
        ["Electro DMG Bonus 30%, ditambah 20% tiap tumpuk Unison Boon, sampai total 70%. Syaratnya, ganti dalam 8 detik sesudah Resonance Liberation atau Engraved Heart.", "30% Electro DMG Bonus, plus 20% per stack of Unison Boon, for a total of 70%. You must swap within 8 seconds of Resonance Liberation or Engraved Heart."],
        ["Thunder Crest: petir yang menyerang sekali per detik, paling banyak 6 kali dalam 8 detik.", "Thunder Crest: thunder that strikes once per second, up to 6 times within 8 seconds."],
        ["Jinhsi menyerang dengan Spectro, jadi kedua bonus Electro tadi tidak berlaku untuknya. Yang dia dapat: Resonance Skill DMG, Unison Boon, dan Thunder Crest.", "Jinhsi deals Spectro DMG, so neither Electro bonus helps her. What she gets is the Resonance Skill DMG, Unison Boon and Thunder Crest."],
        ["Bonus DMG untuk temannya hilang begitu temannya keluar dari lapangan.", "The damage bonuses end as soon as that teammate leaves the field."],
      ],
      foto: [v("suoming-crest", "Thunder Crest, saat temannya yang bertarung", "Thunder Crest, while a teammate is fighting")],
    }),
    b("Apa itu Unison dan Unison Boon?", "What are Unison and Unison Boon?", "Unison mengizinkan kamu berganti karakter dengan Outro dan Intro Skill tanpa menunggu Concerto Energy penuh.", "Unison lets you swap with an Outro and Intro Skill without waiting for full Concerto Energy.", {
      pajang: ["Suoming", "Hsin", "Jinhsi"],
      butir: [
        ["Suoming mendapatnya dari Resonance Liberation, dan waktunya cuma 5 detik.", "Suoming gets it from Resonance Liberation, and it lasts only 5 seconds."],
        ["Kalau temannya yang punya Unison lalu kamu kembali ke Suoming, Intro Skill-nya jadi versi Unison Response. Bonusnya 10 Concerto Energy tambahan, sekali tiap 25 detik.", "When a teammate has Unison and you swap back to Suoming, her Intro Skill becomes its Unison Response version. That adds 10 extra Concerto Energy, once every 25 seconds."],
        ["Tiap Unison Response memberi Unison Boon selama 30 detik: total DMG 3% per tumpuk, paling banyak 2. Kalau Hsin ada di tim, batasnya 3.", "Each Unison Response gives Unison Boon for 30 seconds: 3% total DMG per stack, up to 2. With Hsin in the team the limit is 3."],
        ["Cuma Resonator yang bisa Unison Response yang mendapat Unison Boon, jadi healer-mu tidak ikut.", "Only Resonators who can trigger Unison Response get Unison Boon, so your healer does not."],
      ],
    }),
    b("Rotasi DPS utama yang mudah", "The easy main DPS rotation", "Urutan dari panduan WW Echoes. Kumpulkan dulu bonus dari kedua temannya, lalu masuk dengan Suoming.", "This order is from WW Echoes' guide. Collect the bonuses from both teammates first, then bring Suoming in.", {
      pajang: ["Mornye", "Anna", "Suoming"],
      langkah: [
        ["Healer: isi Concerto Energy sampai penuh, lalu ganti ke Anna, Lynae, atau Sanhua.", "Healer: fill Concerto Energy, then swap to Anna, Lynae or Sanhua."],
        ["Sub-DPS: selesaikan gilirannya sampai Concerto Energy penuh, lalu ganti ke Suoming.", "Sub-DPS: play their turn until Concerto Energy is full, then swap to Suoming."],
        ["Suoming: Intro Skill, Resonance Liberation, lalu langsung Resonance Skill untuk Seal Master.", "Suoming: Intro Skill, Resonance Liberation, then Resonance Skill at once for Seal Master."],
        ["Tekan Basic Attack terus sampai bar Delusion penuh. Sesudah tahap 4, serangannya lanjut ke tahap 2.", "Keep pressing Basic Attack until the Delusion gauge is full. After stage 4 the chain goes on to stage 2."],
        ["Resonance Skill, lalu Engraved Heart. Ganti ke healer dan ulangi.", "Resonance Skill, then Engraved Heart. Swap to the healer and repeat."],
      ],
    }),
    b("Versi cepat untuk skor tinggi", "The faster version for high scores", "Kartu rotasi versi 4.0 memakai serangan tahan, karena DMG-nya lebih besar. Ini lebih sulit, jadi kuasai dulu versi mudahnya.", "The version 4.0 rotation card uses held attacks, because they deal more damage. It is harder, so learn the easy version first.", {
      langkah: [
        ["Intro Skill, Resonance Liberation, Resonance Skill, lalu Dash untuk memotong animasinya.", "Intro Skill, Resonance Liberation, Resonance Skill, then Dash to cut the animation."],
        ["Basic Attack 2 kali, lalu tahan untuk Whirling Thunder tahap 1 dan 2. Dash begitu serangan keduanya kena.", "Basic Attack 2 times, then hold for Whirling Thunder stages 1 and 2. Dash as soon as the second one hits."],
        ["Basic Attack 2 kali, tahan untuk Whirling Thunder tahap 1, Dash, lalu satu Basic Attack.", "Basic Attack 2 times, hold for Whirling Thunder stage 1, Dash, then one Basic Attack."],
        ["Resonance Skill, Engraved Heart, lalu Echo Skill.", "Resonance Skill, Engraved Heart, then Echo Skill."],
        ["Usahakan selesai dalam 14 detik. Bonus Lynae dan Sanhua habis saat itu, sedangkan bonus Anna di detik ke-16. Kalau belum bisa, ulangi saja Basic Attack tahap 1 dan 2, karena itu mengisi bar lebih cepat.", "Try to finish within 14 seconds. Lynae's and Sanhua's bonuses end then, and Anna's end after 16. If you cannot manage that yet, just repeat Basic Attack stages 1 and 2, because they fill the gauge faster."],
      ],
    }),
    b("Rotasi Unison dengan Hsin", "The Unison rotation with Hsin", "Suoming dan Hsin masing-masing masuk dua kali. Urutan ini dari panduan WW Echoes.", "Suoming and Hsin each come in twice. This order is from WW Echoes' guide.", {
      pajang: ["Shorekeeper", "Suoming", "Hsin"],
      langkah: [
        ["Shorekeeper: isi Concerto Energy sampai penuh, lalu ganti.", "Shorekeeper: fill Concerto Energy, then swap."],
        ["Suoming: Intro Skill, Resonance Liberation, lalu langsung ganti.", "Suoming: Intro Skill, Resonance Liberation, then swap at once."],
        ["Hsin: Intro Skill, 2 Basic Attack, tahan Basic Attack, Formshift, lalu langsung ganti.", "Hsin: Intro Skill, 2 Basic Attacks, hold Basic Attack, Formshift, then swap at once."],
        ["Suoming: Intro Skill. Barnya sudah separuh penuh, 200 dari Resonance Liberation tadi dan 200 dari Intro Skill ini. Resonance Skill, Basic Attack sampai penuh, Resonance Skill lagi, Engraved Heart.", "Suoming: Intro Skill. Her gauge is already half full, with 200 from the earlier Resonance Liberation and 200 from this Intro Skill. Resonance Skill, Basic Attack until full, Resonance Skill again, Engraved Heart."],
        ["Pastikan Concerto Energy penuh, lalu ganti ke Hsin dalam 8 detik. Selesaikan gilirannya sampai Pillars Across Heaven, lalu kembali ke Shorekeeper.", "Check that Concerto Energy is full, then swap to Hsin within 8 seconds. Finish her turn up to Pillars Across Heaven, then go back to Shorekeeper."],
      ],
    }),
    b("Rotasi Unison dengan Jinhsi", "The Unison rotation with Jinhsi", "Thunder Crest membantu Jinhsi mengisi Incandescence, sumber DMG terbesarnya.", "Thunder Crest helps Jinhsi build Incandescence, the source of her biggest damage.", {
      pajang: ["Shorekeeper", "Suoming", "Jinhsi"],
      langkah: [
        ["Shorekeeper: isi Concerto Energy sampai penuh, lalu ganti.", "Shorekeeper: fill Concerto Energy, then swap."],
        ["Suoming: Intro Skill, Resonance Liberation, lalu langsung ganti.", "Suoming: Intro Skill, Resonance Liberation, then swap at once."],
        ["Jinhsi: Intro Skill, lalu lanjutkan sampai Illuminous Epiphany keluar. Skill itu yang memberinya Unison.", "Jinhsi: Intro Skill, then play until Illuminous Epiphany comes out. That skill gives her Unison."],
        ["Suoming: Intro Skill, isi barnya, Resonance Skill, Engraved Heart, sampai Concerto Energy penuh.", "Suoming: Intro Skill, fill the gauge, Resonance Skill, Engraved Heart, until Concerto Energy is full."],
        ["Kembali ke Shorekeeper, lalu ulangi.", "Go back to Shorekeeper and repeat."],
      ],
    }),
    b("Kenapa DMG-nya terasa kecil?", "Why does her DMG feel low?", "Biasanya karena urutan tombolnya. Cek lima hal ini sebelum mengganti Echo.", "It is usually the button order. Check these five things before you change Echoes.", {
      butir: [
        ["Seal Master tidak aktif karena Aligned Seals masih berjalan. Efek itu muncul kalau kamu ganti karakter saat Unison aktif, dan bertahan 30 detik.", "Seal Master does not turn on because Aligned Seals is still active. You get that effect by swapping while Unison is active, and it lasts 30 seconds."],
        ["Kamu menekan Resonance Skill lebih dari 5 detik sesudah Resonance Liberation, jadi Unison-nya sudah habis.", "You press Resonance Skill more than 5 seconds after Resonance Liberation, so Unison is already gone."],
        ["Engraved Heart keluar sesudah Seal Master berakhir.", "Engraved Heart comes out after Seal Master has ended."],
        ["Dia masuk tanpa Intro Skill. Intro Skill memberi 50% Electro DMG Bonus selama 15 detik, dan langsung membuka Deep Mind.", "She enters without her Intro Skill. It gives 50% Electro DMG Bonus for 15 seconds and opens Deep Mind right away."],
        ["Anna masih di mode Tune Rupture. Untuk Suoming, pakai Tune Concord.", "Anna is still in Tune Rupture mode. For Suoming, use Tune Concord."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Untuk DPS utama, pakai Anna. Untuk sub-DPS, pakai Hsin. Keduanya bisa dipisah ke dua tim kalau kamu butuh banyak tim.", "For main DPS, use Anna. For sub-DPS, use Hsin. You can also split them into two teams when you need several.", {
      ikon: [["Suoming", "Anna", "Mornye"], ["Suoming", "Anna", "Shorekeeper"], ["Suoming", "Lynae", "Mornye"], ["Suoming", "Anna", "Lucielle"], ["Hsin", "Suoming", "Shorekeeper"], ["Jinhsi", "Suoming", "Shorekeeper"]],
      butir: [
        ["Suoming, Anna, Mornye: 2,34 juta DMG per rotasi menurut hitungan Alex & Noela Gaming, sedikit di atas Aemeath, Anna, Mornye dengan 2,17 juta.", "Suoming, Anna, Mornye: 2.34 million DMG per rotation in Alex & Noela Gaming's figures, a little ahead of Aemeath, Anna, Mornye at 2.17 million."],
        ["Suoming, Anna, Shorekeeper: pilih ini kalau Crit. Rate-nya masih kurang. Suisui juga bisa jadi healer-nya.", "Suoming, Anna, Shorekeeper: pick this if her Crit. Rate is still low. Suisui also works as the healer."],
        ["Suoming, Lynae, Mornye: tim DPS utama terbaiknya di versi 3.7 menurut Sydney. Punya Rebecca? Dia juga bisa mengisi tempat Lynae.", "Suoming, Lynae, Mornye: her best main DPS team in version 3.7, according to Sydney. If you own Rebecca, she can fill Lynae's spot too."],
        ["Suoming, Anna, Lucielle: 2,54 juta di hitungan yang sama. Lucielle baru datang 14 Januari, jadi ini perkiraan sebelum rilis.", "Suoming, Anna, Lucielle: 2.54 million in the same figures. Lucielle arrives on 14 January, so this is a pre-release estimate."],
        ["Hsin, Suoming, Shorekeeper: tim Unison terkuat. Lily bisa menggantikan Shorekeeper.", "Hsin, Suoming, Shorekeeper: the strongest Unison team. Lily can take Shorekeeper's place."],
        ["Jinhsi, Suoming, Shorekeeper: Unison tanpa Hsin. Di sini pun Lily bisa dipakai.", "Jinhsi, Suoming, Shorekeeper: Unison without Hsin. Lily works here as well."],
      ],
    }),
    b("Tim murah: Sanhua dan Verina", "The cheap team: Sanhua and Verina", "Cuma Suoming yang karakter terbatas. Kedua temannya mudah didapat.", "Suoming is the only limited character here. Both teammates are easy to get.", {
      ikon: [["Sanhua"], ["Verina"], ["Shorekeeper"]],
      butir: [
        ["Sanhua (4★): Outro Skill-nya menaikkan Basic Attack DMG 38% selama 14 detik. Masuk, keluarkan semua skill, lalu ganti ke Suoming.", "Sanhua (4★): the Outro Skill raises Basic Attack DMG by 38% for 14 seconds. Come in, use every skill, then swap to Suoming."],
        ["Verina (5★ standar): menyembuhkan tim dan menaikkan ATK 20% selama 20 detik.", "Verina (standard 5★): heals the team and raises ATK by 20% for 20 seconds."],
        ["Dengan Shorekeeper sebagai pengganti Verina, tim ini sendirian mencetak 8.963 poin untuk seorang pemain di Endstate Matrix versi 3.7.", "With Shorekeeper in place of Verina, this team alone scored 8,963 points for one player in Endstate Matrix in version 3.7."],
      ],
    }),
    b("Siapa memberi apa", "What each partner brings", "Hampir semua serangan besarnya dihitung sebagai Basic Attack DMG. Cari teman yang menaikkan itu, Electro DMG, atau semua DMG.", "Nearly all her big hits count as Basic Attack DMG. Look for partners who raise that, Electro DMG, or all DMG.", {
      ikon: [["Anna"], ["Lynae"], ["Sanhua"], ["Mornye"], ["Shorekeeper"], ["Suisui"], ["Hsin"]],
      butir: [
        ["Anna: semua DMG 15% dan Basic Attack DMG 25% selama 16 detik, di mode Tune Concord.", "Anna: 15% to all DMG and 25% Basic Attack DMG for 16 seconds, in Tune Concord mode."],
        ["Lynae: semua DMG 15% selama 14 detik. Bonus Resonance Liberation DMG-nya cuma membantu Miasma Lock.", "Lynae: 15% to all DMG for 14 seconds. The Resonance Liberation DMG bonus only helps Miasma Lock."],
        ["Sanhua: Basic Attack DMG 38% selama 14 detik.", "Sanhua: 38% Basic Attack DMG for 14 seconds."],
        ["Mornye: semua DMG 25% selama 30 detik, dan tim lebih sulit mati. Menurut seorang pemain, Interfered Marker-nya tidak aktif kalau Anna di Tune Concord.", "Mornye: 25% to all DMG for 30 seconds, and a team that is harder to kill. One player notes that the Interfered Marker does not trigger with Anna in Tune Concord."],
        ["Shorekeeper: semua DMG 15%, heal, Crit. Rate sampai 12,5%, dan Crit. DMG sampai 25%.", "Shorekeeper: 15% to all DMG, healing, up to 12.5% Crit. Rate and up to 25% Crit. DMG."],
        ["Suisui: semua DMG 25% selama 30 detik.", "Suisui: 25% to all DMG for 30 seconds."],
        ["Hsin: semua DMG 20% selama 30 detik di mode Unison.", "Hsin: 20% to all DMG for 30 seconds in Unison mode."],
      ],
    }),
    b("Senjata terbaik dan pilihan gratis", "Best weapons and free options", "Emerald of Genesis sudah cukup. Di kartu build Sydney, Unspoken Rue 26% lebih kuat darinya.", "Emerald of Genesis is good enough. On Sydney's build card, Unspoken Rue is 26% stronger than it.", {
      ikon: "awal", foto: [senjata("Unspoken Rue", "Unspoken Rue, senjata khas Suoming. Gambar dari banner resminya.", "Unspoken Rue, Suoming's signature weapon. Artwork from its official banner.")],
      butir: [
        ["Unspoken Rue (5★): Crit. Rate 24,3%, ATK 12%, dan Electro DMG 30% sesudah mendapat Unison. Seluruh tim juga mendapat Electro DMG 24%. Saat Seal Master aktif, bonus tim itu berganti jadi 40% untuk dia sendiri.", "Unspoken Rue (5★): 24.3% Crit. Rate, 12% ATK, and 30% Electro DMG after gaining Unison. The whole team also gets 24% Electro DMG. When Seal Master starts, that team bonus turns into 40% for herself."],
        ["Red Spring (5★): senjata khas Camellya. Crit. Rate 24,3%, ATK 12%, dan Basic Attack DMG sampai 70%. Seal Master juga memicu bagian terbesarnya.", "Red Spring (5★): Camellya's signature weapon. 24.3% Crit. Rate, 12% ATK, and up to 70% Basic Attack DMG. Seal Master triggers the biggest part of that too."],
        ["Emerald of Genesis (5★ standar): Crit. Rate 24,3%, Energy Regen 12,8%, dan ATK sampai 12%.", "Emerald of Genesis (standard 5★): 24.3% Crit. Rate, 12.8% Energy Regen, and up to 12% ATK."],
        ["Feather Edge (4★): Crit. Rate 20,2%, dan ATK 7% sampai 23% sesudah Resonance Liberation. Ini pilihan 4★ pertama WW Echoes, dari Pioneer Podcast.", "Feather Edge (4★): 20.2% Crit. Rate, and 7% to 23% ATK after Resonance Liberation. It is WW Echoes' first 4★ pick, from the Pioneer Podcast."],
        ["Lumingloss (4★): ATK 36,4%, dan Basic Attack DMG 20% sampai 64% selama 10 detik sesudah Resonance Skill. Pasang Crit. Rate di Echo COST 4.", "Lumingloss (4★): 36.4% ATK, and 20% to 64% Basic Attack DMG for 10 seconds after Resonance Skill. Put Crit. Rate on your COST 4 Echo."],
      ],
    }),
    b("Echo terbaik", "Best Echoes", "Heart of Sworn Vigil ×5 untuk kedua perannya. Susunannya 4-3-3-1-1.", "Heart of Sworn Vigil ×5 for both roles. The layout is 4-3-3-1-1.", {
      pajang: ["Heart of Sworn Vigil", "Reminiscence: Suhsin the Inevitable", "Moonlit Clouds", "Impermanence Heron"], ikon: "teks",
      butir: [
        ["Mendapat Unison atau memicu Unison Response memberi Crit. Rate 15% dan Electro DMG 22,5% selama 30 detik.", "Gaining Unison or triggering Unison Response gives 15% Crit. Rate and 22.5% Electro DMG for 30 seconds."],
        ["Echo utama: Reminiscence: Suhsin the Inevitable, dari bos mingguan di Simulacrum Nexus. Electro DMG naik 10%, lalu 10% lagi dengan cara yang sama.", "Main Echo: Reminiscence: Suhsin the Inevitable, from the weekly boss in Simulacrum Nexus. It gives 10% Electro DMG, then 10% more the same way."],
        ["Untuk sub-DPS, kartu build Sydney memasang Soulfrayer (COST 3) di slot utama. Suhsin dia simpan untuk peran DPS utama.", "For the sub-DPS role, Sydney's build card puts Soulfrayer (COST 3) in the main slot. It keeps Suhsin for the main DPS role."],
        ["Moonlit Clouds ×5 dengan Impermanence Heron: pilihan kalau kamu cuma ingin dia memperkuat Hsin atau Jinhsi. Outro Skill-nya lalu menaikkan ATK karakter berikutnya 22,5% selama 15 detik.", "Moonlit Clouds ×5 with Impermanence Heron: an option if you only want her to strengthen Hsin or Jinhsi. Her Outro Skill then raises the next character's ATK by 22.5% for 15 seconds."],
        ["Punya sedikit Echo bagus? Di tim Unison, beri yang terbaik ke Hsin.", "Short on good Echoes? In a Unison team, give the best ones to Hsin."],
      ],
    }),
    b("Main stat, substat, dan target", "Main stats, substats and targets", "Patokan: Crit. Rate 70%, Crit. DMG 260%, ATK 2.000 sampai 2.400, dan Energy Regen 110% sampai 120%.", "Aim for 70% Crit. Rate, 260% Crit. DMG, 2,000 to 2,400 ATK and 110% to 120% Energy Regen.", {
      butir: [
        ["Dahulukan Crit. Rate. Seal Master sudah menambah Crit. DMG 100%, jadi tiap serangan yang tidak Crit. rugi besar.", "Do Crit. Rate first. Seal Master already adds 100% Crit. DMG, so every hit that does not Crit. costs you a lot."],
        ["Jangan melewati 85% di halaman stat, karena set Echo-nya menambah 15% saat bertarung. Dengan Shorekeeper, batasnya sekitar 72,5%.", "Do not go past 85% on the stat page, because her Echo set adds 15% in combat. With Shorekeeper, the limit is about 72.5%."],
        ["COST 4: Crit. DMG kalau senjatanya memberi Crit. Rate. Crit. Rate kalau memakai Lumingloss atau masih kurang.", "COST 4: Crit. DMG if her weapon gives Crit. Rate. Use Crit. Rate with Lumingloss or if you are short."],
        ["COST 3: Electro DMG di keduanya. COST 1: ATK% di keduanya.", "COST 3: Electro DMG on both. COST 1: ATK% on both."],
        ["Substat: Crit. Rate dan Crit. DMG, lalu ATK%, lalu Basic Attack DMG Bonus. Energy Regen secukupnya sampai Resonance Liberation selalu siap.", "Substats: Crit. Rate and Crit. DMG, then ATK%, then Basic Attack DMG Bonus. Take Energy Regen only until Resonance Liberation is always ready."],
      ],
    }),
    b("Substat yang tidak perlu dikejar", "Substats you can ignore", "Beberapa serangannya memakai tombol skill, tapi DMG-nya tetap dihitung sebagai Basic Attack DMG.", "Some of her attacks use the skill button, but the damage still counts as Basic Attack DMG.", {
      butir: [
        ["Resonance Skill DMG Bonus: tidak menaikkan Unforsaken Mind atau Engraved Heart.", "Resonance Skill DMG Bonus: does nothing for Unforsaken Mind or Engraved Heart."],
        ["Resonance Liberation DMG Bonus: cuma membantu Miasma Lock, dan Thunder Crest di mode sub-DPS.", "Resonance Liberation DMG Bonus: only helps Miasma Lock, and Thunder Crest in sub-DPS mode."],
        ["Heavy Attack DMG Bonus: tidak berguna. Serangan tahannya tetap Basic Attack.", "Heavy Attack DMG Bonus: useless. Her held attacks are still Basic Attacks."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Forte Circuit selalu pertama. Sesudah itu, panduan pemain berbeda sedikit, tergantung perannya.", "Forte Circuit always comes first. After that, player guides differ a little, depending on her role.", {
      langkah: [
        ["Buka kedua Inherent Skill. Tanpa itu, Seal Master dan bonus untuk temannya belum ada.", "Unlock both Inherent Skills. Without them you have no Seal Master and no bonus for her teammate."],
        ["Forte Circuit sampai 10. Engraved Heart ikut level ini.", "Forte Circuit to 10. Engraved Heart follows this level."],
        ["DPS utama: Normal Attack sampai 10, lalu Resonance Liberation dan Intro Skill.", "Main DPS: Normal Attack to 10, then Resonance Liberation and Intro Skill."],
        ["Sub-DPS: Resonance Liberation dan Intro Skill dulu, lalu Normal Attack.", "Sub-DPS: Resonance Liberation and Intro Skill first, then Normal Attack."],
        ["Resonance Skill: paling akhir di sebagian besar panduan.", "Resonance Skill: last in most guides."],
      ],
    }),
    b("Resonance Chain mana yang layak", "Which Resonance Chain is worth it", "Tidak ada yang wajib. Ambil teman dan senjatanya dulu. Persentasenya dari Alex & Noela Gaming, versi 3.7.", "None of it is needed. Get her partner and weapon first. The percentages are from Alex & Noela Gaming, version 3.7.", {
      butir: [
        ["Pertama: Intro Skill naik 60%, dan serangan penarik musuhnya tidak bisa diganggu.", "First: Intro Skill gains 60%, and the attack that pulls enemies cannot be interrupted."],
        ["Kedua: 9%. Crit. DMG naik 40%, dan karakter berikutnya mendapat 10%, ditambah 6% tiap tumpuk Unison Boon. Cukup untuk peran sub-DPS.", "Second: 9%. She gains 40% Crit. DMG, and the next character gets 10%, plus 6% per stack of Unison Boon. A good place to stop as a sub-DPS."],
        ["Ketiga: 24%. Basic Attack DMG-nya naik 30% selama 25 detik sesudah Resonance Liberation. Tempat berhenti untuk DPS utama.", "Third: 24%. Her Basic Attack DMG rises by 30% for 25 seconds after Resonance Liberation. The place to stop as a main DPS."],
        ["Keempat dan kelima: ATK 20%, lalu Resonance Liberation 40%.", "Fourth and fifth: 20% ATK, then 40% on Resonance Liberation."],
        ["Keenam: 93%. Engraved Heart naik 50%, dan Crit. DMG naik 200% lagi selama Seal Master.", "Sixth: 93%. Engraved Heart gains 50%, and Seal Master adds another 200% Crit. DMG."],
      ],
    }),
    b("Cara bertahan dengan payungnya", "Staying alive with her umbrella", "Resonance Skill-nya bisa dipakai untuk menangkis. Ini berguna melawan bos yang menyerang keras.", "Her Resonance Skill works as a counter. That helps against bosses that hit hard.", {
      butir: [
        ["Tekan Resonance Skill tepat sebelum serangan musuh kena. Serangan itu tidak melukainya, dan musuh di sekitarnya terhenti sebentar.", "Press Resonance Skill just before an enemy hit lands. That hit does no damage, and nearby enemies freeze for a moment."],
        ["Sesudah itu dia membalas dengan Crimson Gleam. Selama itu dia tidak bisa diganggu dan tidak menerima DMG.", "She then strikes back with Crimson Gleam. During it she cannot be interrupted and takes no damage."],
        ["Engraved Heart juga membuatnya kebal sebentar. Tapi kamu tidak bisa bergerak atau ganti karakter sampai serangannya selesai.", "Engraved Heart also makes her immune for a short time. But you cannot move or swap until the attack is over."],
      ],
      foto: [v("suoming-rift", "Resonance Skill saat musuh menyerang", "Her Resonance Skill as an enemy attacks")],
    }),
    b("Cocok untuk konten apa?", "Which content suits her?", "Dia kuat ke satu bos dan ke kelompok kecil, karena serangannya menarik musuh ke satu titik.", "She is strong against a single boss and small groups, because she pulls enemies together.", {
      butir: [
        ["Di Endstate Matrix, kamu bisa memakai dia dengan Anna dan Hsin dengan Jinhsi atau Electro Rover. Itu dua tim dari satu pasangan.", "In Endstate Matrix, you can run her with Anna, and Hsin with Jinhsi or Electro Rover. That makes two teams out of one pair."],
        ["Suhsin the Inevitable di mode itu tahan Electro sampai Unison memberinya 2 tumpuk Paradox. Pakai tim Unison untuk bos itu.", "Suhsin the Inevitable in that mode resists Electro until Unison gives it 2 stacks of Paradox. Use the Unison team for that boss."],
        ["Jangan membuka pertarungan dengan dia. Tanpa Intro Skill, dia harus mengisi 800 Delusion dulu untuk masuk ke Deep Mind.", "Do not open a fight with her. Without her Intro Skill she must first fill 800 Delusion to reach Deep Mind."],
        ["Trophy Crimson Smash: Suoming harus tetap di udara lebih dari 1 detik selama Engraved Heart.", "The trophy Crimson Smash: Suoming has to stay in the air for over 1 second during Engraved Heart."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Kamu bisa mencicilnya sebelum banner-nya kembali.", "For level 1 to 90 and every skill to 10. You can collect these before her banner returns.", {
      ikon: "teks",
      butir: [
        ["Level: Forged Empyrean's Sigh ×46 dan Miasmic Branch ×60.", "Levels: Forged Empyrean's Sigh ×46 and Miasmic Branch ×60."],
        ["Skill: Remnant of the Wheel ×26, dari bos mingguan.", "Skills: Remnant of the Wheel ×26, from a weekly boss."],
        ["Howler Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Howler Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Polarizer untuk skill: Broken Wing ×25, Monowing ×28, Polywing ×55, Layered Wing ×67.", "Polarizer for skills: Broken Wing ×25, Monowing ×28, Polywing ×55, Layered Wing ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm the materials", "Hampir semuanya ada di Mengzhou. Hsin memakai bahan bos mingguan yang sama.", "Almost all of it is in Mengzhou. Hsin uses the same weekly boss material.", {
      ikon: "teks",
      butir: [
        ["Forged Empyrean's Sigh: bos Calamity Effigy di Xuanfang Hold.", "Forged Empyrean's Sigh: the boss Calamity Effigy in Xuanfang Hold."],
        ["Miasmic Branch: 48 dalam satu rute di Heartscape Labyrinth dan Heart of Bloom, atau beli 15 per minggu di Huaxu Apothecary, Xuanfang Hold.", "Miasmic Branch: 48 in one route through Heartscape Labyrinth and Heart of Bloom, or buy 15 per week at Huaxu Apothecary in Xuanfang Hold."],
        ["Remnant of the Wheel: bos mingguan Ordinance of the Inevitable di Simulacrum Nexus. Echo utamanya juga dari sini.", "Remnant of the Wheel: the weekly boss Ordinance of the Inevitable in Simulacrum Nexus. Her main Echo drops here too."],
        ["Polarizer: Forgery Challenge Wingfall Chasm di Southern Yuan Hills.", "Polarizer: the Forgery Challenge Wingfall Chasm in Southern Yuan Hills."],
        ["Howler Core: musuh jenis Howler di Norfall Valley dan sekitar Tiger's Maw Mine. Weapon Shop di Jinzhou juga menjual 60 LF dan 20 MF, sekali saja.", "Howler Core: Howler enemies in Norfall Valley and around Tiger's Maw Mine. The Weapon Shop in Jinzhou also sells 60 LF and 20 MF, one time only."],
      ],
    }),
  ],
};

export const suoming = halaman("suoming", "Suoming", isi, {
  judul: n("Suoming di Wuthering Waves", "Wuthering Waves Suoming Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Sub-DPS Hsin atau DPS utama, tim murah, dan senjatanya.", "Hsin's sub-DPS or a main DPS, a cheap team, and weapons."),
  ringkas: n("Build Suoming di Wuthering Waves: sub-DPS atau DPS utama, rotasi, tim Anna dan Hsin, tim murah, senjata, Echo, dan banner.", "Suoming build for Wuthering Waves: sub-DPS or main DPS, rotations, Anna and Hsin teams, weapons, Echoes and banner."),
  utama: { posisi: 30, id: "Suoming, Electro 5★, rilis di versi 3.7", en: "Suoming, 5★ Electro, from Version 3.7" },
  fakta: [
    [n("Peran", "Role"), n("Sub-DPS Unison atau DPS utama", "Unison sub-DPS or main DPS")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Electro, Sword", "Electro, Sword")],
    [n("Senjata", "Weapon"), n("Unspoken Rue, atau Emerald of Genesis", "Unspoken Rue, or Emerald of Genesis")],
    [n("Echo", "Echo"), n("Heart of Sworn Vigil ×5", "Heart of Sworn Vigil ×5")],
    [n("Target", "Targets"), n("Crit. 70/260, Energy Regen 110% sampai 120%", "70/260 Crit., 110% to 120% Energy Regen")],
    [n("Tim terbaik", "Best team"), n("Anna dan Mornye, atau Hsin dan Shorekeeper", "Anna and Mornye, or Hsin and Shorekeeper")],
    [n("Banner", "Banner"), n("Belum ada jadwal baru", "No new date yet")],
  ],
});
