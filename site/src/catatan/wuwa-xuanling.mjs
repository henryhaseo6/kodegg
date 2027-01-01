// Wuthering Waves: halaman topik Yangyang: Xuanling (/panduan/yangyang-xuanling/). Skill, senjata, dan set Echo dari situs resmi (5007, 5160, 5810) dan wiki komunitas
// (wutheringwaves.fandom.com, Yangyang: Xuanling/Combat, Chisa/Combat, Suisui/Combat). Tanggal banner dari pengumuman resmi. Build, rotasi, dan tim dari panduan pemain di
// Discord resmi, Juli 2026 (versi 3.5). Hitungan DMG juga dari versi 3.5 dan ditandai di teksnya. Jumlah persen dua Heavy Attack dihitung sendiri dari angka skill level 10.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Yangyang: Xuanling di Wuthering Waves", "Yangyang: Xuanling in Wuthering Waves"),
  ket: n(
    "Yangyang: Xuanling, atau YYXL di obrolan pemain, adalah DPS utama Havoc yang berganti dua gaya pedang dan menumpuk Havoc Bane di musuh. Halaman ini untuk yang sudah punya dia dan yang menunggu banner-nya: rotasi, build, tim, dan teman mana yang harus didahulukan.",
    "Yangyang: Xuanling, or YYXL in player chat, is a Havoc main DPS who switches between two sword stances and stacks Havoc Bane on enemies. This page is for players who own her and players waiting for her banner: rotation, build, teams, and which partner to get first."
  ),
  baris: [
    b("Apakah Yangyang: Xuanling bisa ditarik sekarang?", "Can you pull Yangyang: Xuanling right now?", "Tidak. Banner terakhirnya selesai 21 Desember 2026, dan jadwal berikutnya belum diumumkan.", "No. Her last banner ended on 21 December 2026, and no new date has been announced.", {
      butir: [
        ["Versi 3.5: 10 sampai 30 Juli 2026, banner pertamanya.", "Version 3.5: 10 to 30 July 2026, her first banner."],
        ["Versi 3.8: 3 sampai 21 Desember 2026, bersama Suisui dan Hiyuki.", "Version 3.8: 3 to 21 December 2026, alongside Suisui and Hiyuki."],
        ["Paruh kedua versi 4.0 diisi Lucielle, Qingxiao, dan Denia, jadi dia juga tidak ada di sana.", "The second half of version 4.0 has Lucielle, Qingxiao and Denia, so she is not there either."],
      ],
    }),
    b("Apa bedanya dengan Yangyang biasa?", "How is she different from the regular Yangyang?", "Dia karakter terpisah, bukan skin. Build dan bahannya tidak bisa saling dipakai.", "She is a separate character, not a skin. They do not share a build or materials.", {
      ikon: [["Yangyang: Xuanling"], ["Yangyang"]],
      butir: [
        ["Yangyang: Xuanling: 5★ Havoc, cuma dari banner terbatas.", "Yangyang: Xuanling: 5★ Havoc, only from limited banners."],
        ["Yangyang: 4★ Aero. Keduanya memakai Sword.", "Yangyang: 4★ Aero. Both use a Sword."],
      ],
    }),
    b("Layak ditunggu?", "Is she worth waiting for?", "Ya, kalau Chisa atau Suisui sudah ada di akunmu. Pemain di Discord resminya masih menyebutnya bagus di versi 4.0, tapi tidak semua setuju timnya layak dibangun dari nol sekarang.", "Yes, if you already own Chisa or Suisui. Players on the official Discord still call her good in version 4.0, but not everyone thinks her team is worth building from scratch now.", {
      butir: [
        ["Tarik saat dia kembali kalau kamu punya salah satunya. Mortefi yang 4★ cukup untuk tempat ketiga.", "Pull when she returns if you own either one. The 4★ Mortefi is enough for the third slot."],
        ["Pertimbangkan lagi kalau dua-duanya belum ada. Banner terakhir Chisa selesai 22 Oktober, dan banner Suisui selesai 21 Desember.", "Think twice if you have neither. Chisa's last banner ended on 22 October, and Suisui's on 21 December."],
      ],
    }),
    b("Sudah punya dia: tarik siapa berikutnya?", "You own her: who should you pull next?", "Lengkapi timnya dulu. Keduanya sedang tidak ada di banner, jadi simpan Astrite-mu.", "Finish her team first. Neither partner is on a banner now, so save your Astrite.", {
      pajang: ["Chisa", "Suisui", "Azure Oath"],
      langkah: [
        ["Chisa. Dia yang paling susah digantikan di tim ini.", "Chisa. She is the hardest one to replace in this team."],
        ["Suisui, untuk tempat support.", "Suisui, for the support slot."],
        ["Azure Oath, senjata khasnya, sebelum Resonance Chain pertama.", "Azure Oath, her signature weapon, before the first Resonance Chain."],
      ],
    }),
    b("Cara kerjanya dalam satu putaran", "How one full cycle works", "Habiskan satu bar, ganti gaya pedang, kumpulkan 2 Azure Plume, lalu tahan Basic Attack. Lakukan itu dua kali, satu di tiap gaya.", "Empty one gauge, switch stance, collect 2 Azure Plume, then hold Basic Attack. Do that twice, once in each stance.", {
      langkah: [
        ["Intro Skill memberi 1 Azure Plume dan memasang 1 Havoc Bane.", "Her Intro Skill gives 1 Azure Plume and applies 1 Havoc Bane."],
        ["Basic Attack 4 kali menghabiskan Melody. Pukulan keempat memasang 1 Havoc Bane lagi.", "4 Basic Attacks use up Melody. The fourth hit applies 1 more Havoc Bane."],
        ["Saat Melody kosong, Resonance Skill berubah menjadi Sword Stance Flow. Gayanya berganti, Melody penuh lagi, dan Azure Plume bertambah 1.", "With Melody empty, Resonance Skill becomes Sword Stance Flow. She switches stance, refills Melody and gains 1 Azure Plume."],
        ["Dengan 2 Azure Plume, tahan Basic Attack untuk Heavy Attack yang diperkuat.", "With 2 Azure Plume, hold Basic Attack for the empowered Heavy Attack."],
        ["Resonance Liberation memberi 1 Azure Plume dan mengosongkan Melody, jadi Sword Stance Flow berikutnya langsung siap.", "Resonance Liberation gives 1 Azure Plume and empties Melody, so the next Sword Stance Flow is ready at once."],
      ],
      foto: [
        v("xuanling-flow", "Sword Stance Flow: Resonance Skill saat Melody kosong", "Sword Stance Flow: Resonance Skill when Melody is empty"),
        v("xuanling-liberation", "Hush of a Thousand Voices, Resonance Liberation-nya", "Hush of a Thousand Voices, her Resonance Liberation"),
      ],
    }),
    b("Dua Heavy Attack: Azure dan Feather", "The two Heavy Attacks: Azure and Feather", "Tombolnya sama, hasilnya beda. Yang keluar tergantung gaya pedangnya saat itu.", "Same button, different result. What you get depends on the stance she is in.", {
      butir: [
        ["Azure Sword Stance: satu pusaran besar di depannya, total sekitar 450% ATK di level 10. Cepat selesai.", "Azure Sword Stance: one big cyclone in front of her, about 450% ATK in total at level 10. Over quickly."],
        ["Feather Sword Stance: tebasan, lalu serangan udara otomatis kalau tebasannya kena. Sesudah itu Basic Attack berubah menjadi 3 pukulan Havoc in Bloom.", "Feather Sword Stance: a slash, then an automatic mid-air attack if the slash hits. After that, Basic Attack turns into 3 hits of Havoc in Bloom."],
        ["Kalau ketiga pukulan itu kena, total Feather sekitar 1.070% ATK. Karena itu jangan buru-buru menekan tombol lain.", "If all three hits land, Feather totals about 1,070% ATK. So do not rush into another button."],
        ["Masing-masing mendapat tambahan Crit. DMG 160%, tapi cuma sekali tiap 25 detik. Satu Azure dan satu Feather per giliran memakai keduanya.", "Each one gains 160% extra Crit. DMG, but only once every 25 seconds. One Azure and one Feather per turn uses both."],
      ],
      foto: [
        v("xuanling-heavy-azure", "Heavy Attack di Azure Sword Stance", "Heavy Attack in Azure Sword Stance"),
        v("xuanling-heavy-feather", "Heavy Attack di Feather Sword Stance, disambung serangan udara Feather Fall", "Heavy Attack in Feather Sword Stance, followed by the mid-air attack Feather Fall"),
        v("xuanling-bloom", "Havoc in Bloom: tiga pukulan sesudah Feather Fall", "Havoc in Bloom: three hits after Feather Fall"),
      ],
    }),
    b("Rotasi mudah: satu Feather, satu Azure", "The easy rotation: one Feather, one Azure", "Tiga panduan pemain yang menuliskan rotasi semuanya memuat yang ini. Biasanya dia mulai di Azure Sword Stance, jadi Feather keluar lebih dulu.", "The three player guides that write out a rotation all include this one. She starts in Azure Sword Stance by default, so Feather comes out first.", {
      langkah: [
        ["Masuk dengan Intro Skill, lalu pakai Echo Skill.", "Enter with her Intro Skill, then use Echo Skill."],
        ["Basic Attack 4 kali.", "4 Basic Attacks."],
        ["Resonance Skill, lalu tahan Basic Attack untuk Heavy Attack Feather.", "Resonance Skill, then hold Basic Attack for the Feather Heavy Attack."],
        ["Lanjutkan Basic Attack untuk 3 pukulan Havoc in Bloom. Versi singkat dari Alex & Noela Gaming melewati langkah ini dan selesai dalam 10 sampai 11 detik.", "Keep using Basic Attack for the 3 hits of Havoc in Bloom. Alex & Noela Gaming's short version skips this step and takes 10 to 11 seconds."],
        ["Resonance Liberation.", "Resonance Liberation."],
        ["Resonance Skill, lalu tahan Basic Attack untuk Heavy Attack Azure.", "Resonance Skill, then hold Basic Attack for the Azure Heavy Attack."],
        ["Ganti karakter.", "Swap out."],
      ],
    }),
    b("Perlu belajar rotasi dua Feather?", "Should you learn the two Feather rotation?", "Tidak perlu untuk konten biasa. Panduan pemain sendiri tidak sepakat soal rotasi yang sering ditulis 2F ini.", "Not for normal content. Player guides do not even agree on this rotation, often written as 2F.", {
      butir: [
        ["Kanen tidak menyarankannya. Feather kedua tidak mendapat tambahan Crit. DMG 160%, dan gilirannya lebih lama.", "Kanen advises against it. The second Feather misses the 160% Crit. DMG bonus, and the turn takes longer."],
        ["Alex & Noela Gaming menilai batas atasnya lebih tinggi, asal kamu terus berganti karakter di tengah serangan. Gilirannya sekitar 13 sampai 14 detik.", "Alex & Noela Gaming rate its ceiling higher, as long as you keep swapping characters in the middle of attacks. The turn takes about 13 to 14 seconds."],
        ["Lancarkan dulu rotasi mudahnya. Selisihnya baru terasa saat mengejar skor.", "Get the easy rotation smooth first. The gap only matters when you chase a score."],
      ],
    }),
    b("Havoc Bane, dan kenapa Chisa penting", "Havoc Bane, and why Chisa matters", "Havoc Bane menurunkan DEF musuh 2% per tumpukan. Untuk Xuanling, isinya jauh lebih banyak dari itu.", "Havoc Bane lowers enemy DEF by 2% per stack. For Xuanling it does far more than that.", {
      pajang: ["Yangyang: Xuanling", "Chisa"],
      butir: [
        ["Normalnya batasnya 3 tumpukan. Outro Skill Chisa menaikkannya menjadi 6.", "The normal limit is 3 stacks. Chisa's Outro Skill raises it to 6."],
        ["DMG Xuanling naik 10% per tumpukan untuk tiga yang pertama, dan 12% per tumpukan untuk tumpukan 4 sampai 6.", "Xuanling's DMG rises by 10% per stack for the first three, and by 12% per stack for stacks 4 to 6."],
        ["Tiap kali tim memasang Havoc Bane, Crit. DMG kedua Heavy Attack dan Havoc in Bloom naik 25%, sampai 150%. Bonus ini cuma bertahan 4 detik, jadi harus terus disambung.", "Each time the team applies Havoc Bane, Crit. DMG for both Heavy Attacks and Havoc in Bloom rises by 25%, up to 150%. It only lasts 4 seconds, so it has to be kept going."],
        ["Chisa menandai musuh selama 30 detik, lalu memasang Havoc Bane tiap 2 detik saat musuh itu kena serangan. Itu yang menjaga bonusnya tetap hidup.", "Chisa marks an enemy for 30 seconds, then applies Havoc Bane every 2 seconds while it takes hits. That is what keeps the bonus alive."],
      ],
    }),
    b("Kenapa DMG-nya terasa kecil?", "Why does her DMG feel low?", "Biasanya karena urutannya, bukan karena Echo-nya jelek. Cek lima hal ini.", "It is usually the order of her moves, not bad Echoes. Check these five things.", {
      butir: [
        ["Basic Attack ditahan sebelum Azure Plume berjumlah 2. Heavy Attack yang diperkuat tidak keluar.", "You hold Basic Attack before you have 2 Azure Plume. The empowered Heavy Attack does not come out."],
        ["Resonance Skill ditekan sebelum Melody habis. Dia cuma berganti gaya, tanpa Azure Plume.", "You press Resonance Skill before Melody runs out. She only switches stance and gets no Azure Plume."],
        ["Heavy Attack yang sama dipakai dua kali berturut-turut. Yang kedua tidak mendapat tambahan Crit. DMG 160%.", "You use the same Heavy Attack twice in a row. The second one misses the 160% Crit. DMG bonus."],
        ["Havoc in Bloom terpotong. Pukulan ketiganya yang paling besar.", "You cut Havoc in Bloom short. Its third hit is the biggest."],
        ["Chisa belum memakai Outro Skill, jadi Havoc Bane berhenti di 3 tumpukan.", "Chisa has not used her Outro Skill, so Havoc Bane stops at 3 stacks."],
      ],
    }),
    b("Tim terbaik", "Best teams", "Chisa dan Suisui adalah pasangan yang dipilih panduan pemain dan rekomendasi resmi Kuro Games.", "Chisa and Suisui are the pair picked by player guides and by Kuro Games' own recommendation.", {
      ikon: [["Yangyang: Xuanling", "Chisa", "Suisui"], ["Yangyang: Xuanling", "Chisa", "Mortefi"], ["Yangyang: Xuanling", "Suisui", "Mortefi"], ["Yangyang: Xuanling", "Chisa", "Shorekeeper"], ["Yangyang: Xuanling", "Iuno", "Shorekeeper"]],
      butir: [
        ["Xuanling, Chisa, Suisui: tim terbaiknya.", "Xuanling, Chisa, Suisui: her best team."],
        ["Xuanling, Chisa, Mortefi: kalau Suisui belum ada. Iuno bisa menggantikan Mortefi.", "Xuanling, Chisa, Mortefi: if you lack Suisui. Iuno can take Mortefi's place."],
        ["Xuanling, Suisui, Mortefi: kalau Chisa belum ada atau dipakai tim lain.", "Xuanling, Suisui, Mortefi: if you lack Chisa or another team needs her."],
        ["Xuanling, Chisa, Shorekeeper: paling aman untuk bertahan hidup.", "Xuanling, Chisa, Shorekeeper: the safest one for staying alive."],
        ["Xuanling, Iuno, Shorekeeper: tim kedua di rekomendasi resminya. Tim ketiganya mengganti Iuno dengan Rebecca.", "Xuanling, Iuno, Shorekeeper: the second team in the official recommendation. The third one swaps Iuno for Rebecca."],
      ],
    }),
    b("Siapa memberi apa", "What each partner brings", "Hampir semua serangan besarnya dihitung sebagai Heavy Attack DMG. Cari teman yang menaikkan itu, Havoc DMG, atau DMG secara umum.", "Nearly all her big hits count as Heavy Attack DMG. Look for partners who raise that, Havoc DMG, or DMG in general.", {
      ikon: [["Chisa"], ["Suisui"], ["Mortefi"], ["Iuno"], ["Phrolova"], [], ["Shorekeeper"]],
      butir: [
        ["Chisa: batas Havoc Bane naik 3, 18% DEF musuh diabaikan, plus heal dan Shield.", "Chisa: 3 more Havoc Bane stacks, 18% of enemy DEF ignored, plus healing and a Shield."],
        ["Suisui: semua DMG 25% selama 30 detik. Selama area Resonance Liberation-nya aktif, Sword Stance Flow juga membuat Havoc DMG menembus 6% DEF dan 12% Havoc RES.", "Suisui: 25% to all DMG for 30 seconds. While her Resonance Liberation area is active, Sword Stance Flow also lets Havoc DMG ignore 6% DEF and 12% Havoc RES."],
        ["Mortefi: Heavy Attack DMG 38% selama 14 detik, cukup untuk satu giliran penuh.", "Mortefi: 38% Heavy Attack DMG for 14 seconds, enough for a full turn."],
        ["Iuno: Heavy Attack DMG 50%, tapi cuma 10 detik. Jangan berlama-lama.", "Iuno: 50% Heavy Attack DMG, but for only 10 seconds. Do not linger."],
        ["Phrolova: Havoc DMG 20% dan Heavy Attack DMG 25% selama 14 detik.", "Phrolova: 20% Havoc DMG and 25% Heavy Attack DMG for 14 seconds."],
        ["Rebecca: semua DMG 15%, ditambah Heavy Attack DMG yang naik pelan-pelan, sekitar 25% sesudah 10 detik dan paling tinggi 35%. Tidak lebih baik dari Chisa, tapi bisa dipakai kalau Chisa belum ada.", "Rebecca: 15% to all DMG, plus Heavy Attack DMG that builds up slowly, about 25% after 10 seconds and 35% at most. She does not beat Chisa, but works if you lack Chisa."],
        ["Shorekeeper: semua DMG 15%, heal, dan penyelamat saat kamu terpental.", "Shorekeeper: 15% to all DMG, healing, and a save when you get knocked up."],
      ],
    }),
    b("Urutan giliran timnya", "Turn order for the team", "Xuanling selalu terakhir. Yang berbeda cuma siapa yang masuk tepat sebelum dia.", "Xuanling always goes last. The only question is who comes right before her.", {
      butir: [
        ["Dengan Suisui: Suisui, Chisa, lalu Xuanling.", "With Suisui: Suisui, Chisa, then Xuanling."],
        ["Suisui juga bisa memberi ATK sampai 50%, kalau dia keluar dengan Floral Epistle penuh (600) dan area Resonance Liberation-nya aktif. Yang dihitung cuma Energy Regen Suisui di atas 200%, dan maksimumnya tercapai di 260%.", "Suisui can also give up to 50% ATK, if she leaves with full Floral Epistle (600) and her Resonance Liberation area active. Only her Energy Regen above 200% counts, and the maximum comes at 260%."],
        ["ATK itu cuma 6 detik tiap kali Sword Stance Flow kena, jadi langsung sambung dengan Heavy Attack.", "That ATK lasts only 6 seconds each time Sword Stance Flow hits, so follow up with the Heavy Attack at once."],
        ["Dengan Mortefi atau Iuno: Chisa, Mortefi atau Iuno, lalu Xuanling. Buff mereka cuma untuk karakter berikutnya dan hilang saat dia keluar.", "With Mortefi or Iuno: Chisa, Mortefi or Iuno, then Xuanling. Their buff only goes to the next character and ends when she leaves."],
        ["Dengan Shorekeeper: Shorekeeper, Chisa, lalu Xuanling.", "With Shorekeeper: Shorekeeper, Chisa, then Xuanling."],
        ["Tanpa Chisa: support dulu, lalu Mortefi atau Iuno, lalu Xuanling.", "Without Chisa: the support first, then Mortefi or Iuno, then Xuanling."],
        ["Set Echo untuk Chisa menurut Kanen: Moonlit Clouds kalau dia masuk tepat sebelum Xuanling, Rejuvenating Glow kalau ada satu karakter di antaranya.", "Chisa's Echo set according to Kanen: Moonlit Clouds if she comes right before Xuanling, Rejuvenating Glow if someone goes in between."],
      ],
    }),
    b("Tim murah tanpa Chisa dan Suisui", "A budget team without Chisa or Suisui", "Mortefi dan Verina. Panduan Haruyuki Noheka mencantumkannya sebagai tim gratis, dan beberapa pemain di Discord resminya menyarankannya akhir Desember.", "Mortefi and Verina. Haruyuki Noheka's guide lists it as the free-to-play team, and several players on the official Discord suggested it in late December.", {
      ikon: [["Yangyang: Xuanling", "Mortefi", "Verina"], ["Mortefi"], ["Lynae"], []],
      butir: [
        ["Xuanling, Mortefi, Verina: tanpa karakter terbatas lain. Buling bisa menggantikan Verina.", "Xuanling, Mortefi, Verina: with no other limited character. Buling can take Verina's place."],
        ["Mortefi: pakai Moonlit Clouds dengan Cadenza atau Static Mist.", "Mortefi: use Moonlit Clouds with Cadenza or Static Mist."],
        ["Lynae: bisa dipakai, tapi Mortefi lebih cocok. Buff Resonance Liberation DMG dari Lynae terbuang di Xuanling.", "Lynae: usable, but Mortefi fits better. Lynae's Resonance Liberation DMG buff is wasted on Xuanling."],
        ["Havoc Bane berhenti di 3 tumpukan, dan bonus Crit. DMG-nya bisa habis di tengah Havoc in Bloom.", "Havoc Bane stops at 3 stacks, and the Crit. DMG bonus can run out in the middle of Havoc in Bloom."],
      ],
    }),
    b("Senjata terbaik dan pilihan gratis", "Best weapons and free options", "Emerald of Genesis sudah cukup untuk konten biasa. Angkanya dari hitungan Kanen, versi 3.5, dengan Emerald of Genesis sebagai patokan.", "Emerald of Genesis is enough for normal content. The figures are Kanen's, version 3.5, measured against Emerald of Genesis.", {
      ikon: "awal", foto: [senjata("Azure Oath", "Azure Oath, senjata khas Yangyang: Xuanling. Gambar dari pengumuman banner resminya.", "Azure Oath, Yangyang: Xuanling's signature weapon. Artwork from its official banner notice.")],
      butir: [
        ["Azure Oath (5★): 16% di atas patokan. Crit. Rate 24,3%. Sesudah memasang Havoc Bane, Heavy Attack DMG naik 36% dan menembus 12% DEF selama 8 detik.", "Azure Oath (5★): 16% ahead. 24.3% Crit. Rate. After she applies Havoc Bane, Heavy Attack DMG rises by 36% and ignores 12% DEF for 8 seconds."],
        ["Emerald Sentence (5★): 4% di atas patokan. Pakai Echo Skill sesudah Intro Skill supaya bonus Heavy Attack DMG-nya aktif.", "Emerald Sentence (5★): 4% ahead. Use Echo Skill after your Intro Skill to trigger its Heavy Attack DMG bonus."],
        ["Emerald of Genesis (5★ standar): Crit. Rate, ATK, dan Energy Regen.", "Emerald of Genesis (standard 5★): Crit. Rate, ATK and Energy Regen."],
        ["Fables of Wisdom (4★): 13% di bawah patokan dengan duplikat penuh. Dibuat sendiri, resepnya dari Nimbus Sanctum.", "Fables of Wisdom (4★): 13% behind at full duplicates. You craft it, with the recipe from Nimbus Sanctum."],
        ["Lumingloss (4★): menaikkan Heavy Attack DMG tiap kali memakai Resonance Skill.", "Lumingloss (4★): raises Heavy Attack DMG whenever you use Resonance Skill."],
        ["Feather Edge (4★): Crit. Rate, ditambah ATK 7,2% sampai 23% selama 15 detik sesudah Resonance Liberation. Yang tidak terpakai cuma bonus Resonance Liberation DMG-nya.", "Feather Edge (4★): Crit. Rate, plus 7.2% to 23% ATK for 15 seconds after Resonance Liberation. Only its Resonance Liberation DMG bonus goes unused."],
      ],
    }),
    b("Echo terbaik", "Best Echoes", "Song of Feathered Trace ×5, di tiga panduan pemain dan di rekomendasi resminya. Susunannya 4-3-3-1-1.", "Song of Feathered Trace ×5, in three player guides and in the official recommendation. The layout is 4-3-3-1-1.", {
      pajang: ["Song of Feathered Trace", "Thousand-Puppet Pavilion"], ikon: "teks",
      butir: [
        ["Memasang Havoc Bane memberi Crit. Rate 20% dan Heavy Attack DMG 35% selama 15 detik.", "Applying Havoc Bane gives 20% Crit. Rate and 35% Heavy Attack DMG for 15 seconds."],
        ["Echo utama: Thousand-Puppet Pavilion. Pedang yang dipanggilnya menyerang tiap kali Havoc Bane dipasang, jadi pakai Echo Skill di awal giliran.", "Main Echo: Thousand-Puppet Pavilion. The blades it summons strike whenever Havoc Bane is applied, so use Echo Skill at the start of her turn."],
        ["Sementara: Havoc Eclipse ×5 dengan Nightmare: Crownless.", "Temporary: Havoc Eclipse ×5 with Nightmare: Crownless."],
      ],
    }),
    b("Main stat, substat, dan target", "Main stats, substats and targets", "Patokan: Crit. Rate 70% sampai 75% di halaman stat, Crit. DMG 260%, ATK 2.000 sampai 2.200, dan Energy Regen 120% sampai 130%.", "Aim for 70% to 75% Crit. Rate on the stat page, 260% Crit. DMG, 2,000 to 2,200 ATK and 120% to 130% Energy Regen.", {
      butir: [
        ["Kenapa cuma 75%? Set Echo-nya menambah 20% saat bertarung. Lebih dari 80% di halaman stat terbuang.", "Why only 75%? Her Echo set adds 20% in combat. Anything above 80% on the stat page is wasted."],
        ["COST 4: Crit. DMG. Pakai Crit. Rate kalau masih kurang.", "COST 4: Crit. DMG. Use Crit. Rate if you are short."],
        ["COST 3: Havoc DMG di keduanya. ATK% cuma kalau substat-nya jauh lebih bagus.", "COST 3: Havoc DMG on both. ATK% only if its substats are much better."],
        ["COST 1: ATK% di keduanya.", "COST 1: ATK% on both."],
        ["Substat: Crit. Rate dan Crit. DMG, lalu Heavy Attack DMG Bonus dan ATK%. Energy Regen secukupnya sampai target tercapai.", "Substats: Crit. Rate and Crit. DMG, then Heavy Attack DMG Bonus and ATK%. Take Energy Regen only until you reach the target."],
      ],
    }),
    b("Substat yang tidak perlu dikejar", "Substats you can ignore", "Nama skill dan jenis DMG-nya sering berbeda. Ini yang membuat banyak pemain salah pilih Echo.", "A skill's name and its DMG type often differ. That is how many players end up keeping the wrong Echo.", {
      butir: [
        ["Resonance Liberation DMG Bonus: tidak berguna. Resonance Liberation-nya dihitung sebagai Heavy Attack DMG.", "Resonance Liberation DMG Bonus: useless. Her Resonance Liberation counts as Heavy Attack DMG."],
        ["Resonance Skill DMG Bonus: hampir tidak terpakai. Sword Stance Flow juga dihitung sebagai Heavy Attack DMG.", "Resonance Skill DMG Bonus: barely used. Sword Stance Flow counts as Heavy Attack DMG too."],
        ["Basic Attack DMG Bonus: kecil. Semua Normal Attack biasanya cuma sekitar 4% dari DMG-nya.", "Basic Attack DMG Bonus: small. All her plain Normal Attacks make up only about 4% of her DMG."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Dua yang teratas dinaikkan sampai 10 lebih dulu. Persentasenya sumbangan DMG menurut hitungan Kanen, versi 3.5.", "Take the top two to 10 first. The percentages are DMG shares from Kanen's figures, version 3.5.", {
      langkah: [
        ["Buka kedua Inherent Skill.", "Unlock both Inherent Skills."],
        ["Forte Circuit: 55%.", "Forte Circuit: 55%."],
        ["Resonance Liberation: 37%.", "Resonance Liberation: 37%."],
        ["Normal Attack: 4%.", "Normal Attack: 4%."],
        ["Intro Skill dan Resonance Skill: paling akhir. Berhenti di 6 sampai 8 sudah cukup.", "Intro Skill and Resonance Skill: last. Stopping at 6 to 8 is fine."],
      ],
    }),
    b("Resonance Chain mana yang layak", "Which Resonance Chain is worth it", "Dia lengkap tanpa Resonance Chain. Ambil Azure Oath dulu, lalu pikirkan yang kedua atau ketiga. Angkanya kenaikan total dari hitungan Kanen, versi 3.5.", "She is complete without any. Get Azure Oath first, then think about the second or third. The figures are Kanen's total gains, version 3.5.", {
      butir: [
        ["Pertama: 8%. Serangannya lebih susah terganggu, jadi lebih nyaman dimainkan.", "First: 8%. Her attacks are harder to interrupt, so she feels smoother to play."],
        ["Kedua: 29%. Tiap pertarungan baru dimulai dengan 2 Azure Plume.", "Second: 29%. She starts each new fight with 2 Azure Plume."],
        ["Ketiga: 57%. Resonance Liberation jauh lebih kuat, dan batas Havoc Bane naik 3 tanpa bantuan teman.", "Third: 57%. Resonance Liberation hits far harder, and the Havoc Bane limit rises by 3 with no help from a partner."],
        ["Keenam: 156%. Untuk penggemar beratnya.", "Sixth: 156%. For people who truly love her."],
      ],
    }),
    b("Cocok untuk konten apa?", "Which content suits her?", "Kuat melawan satu bos maupun kelompok, karena Havoc Bane-nya menyebar ke musuh di sekitar.", "She is strong against one boss or a group, because her Havoc Bane spreads to nearby enemies.", {
      butir: [
        ["Endstate Matrix fase ini tidak berpihak padanya, menurut pemain di Discord resminya. Kalau tetap mau memakainya, pilih Negative Status di Power Circuit, karena dia memasang Havoc Bane sendiri.", "This phase's Endstate Matrix does not favour her, according to players on the official Discord. If you use her anyway, pick Negative Status in Power Circuit, since she applies Havoc Bane herself."],
        ["Di mode itu Chisa cuma bisa dipakai sekali. Putuskan dulu apakah dia untuk Xuanling atau untuk tim lain.", "In that mode you can only use Chisa once. Decide first whether she goes to Xuanling or to another team."],
        ["Hindari musuh Havoc, misalnya Impermanence Heron di Endstate Matrix dan bos mingguan Thousand-Puppet Pavilion. Bawa DPS lain ke sana.", "Avoid Havoc enemies, such as Impermanence Heron in Endstate Matrix and the weekly boss Thousand-Puppet Pavilion. Bring another DPS there."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10.", "For level 1 to 90 and every skill to 10.", {
      ikon: "teks",
      butir: [
        ["Level: Solidarity's Loneflame ×46 dan Cloudperch Seed ×60.", "Levels: Solidarity's Loneflame ×46 and Cloudperch Seed ×60."],
        ["Skill: Skyward Glazed Heart ×26, dari bos mingguan.", "Skills: Skyward Glazed Heart ×26, from a weekly boss."],
        ["Autopuppet Kernel untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Autopuppet Kernel for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Polarizer untuk skill: Broken Wing ×25, Monowing ×28, Polywing ×55, Layered Wing ×67.", "Polarizer for skills: Broken Wing ×25, Monowing ×28, Polywing ×55, Layered Wing ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahannya", "Where to farm the materials", "Hampir semuanya ada di Mengzhou. Suisui memakai bahan bos yang sama, jadi sisanya tidak terbuang.", "Almost all of it is in Mengzhou. Suisui uses the same boss materials, so leftovers are not wasted.", {
      ikon: "teks",
      butir: [
        ["Solidarity's Loneflame: bos Myriad Snare: Rustfire Chassis di Western Fang Peaks.", "Solidarity's Loneflame: the boss Myriad Snare: Rustfire Chassis at Western Fang Peaks."],
        ["Cloudperch Seed: petik di Eastern Xuan Peaks, atau beli 15 per minggu di Huaxu Apothecary, Xuanfang Hold.", "Cloudperch Seed: pick it at Eastern Xuan Peaks, or buy 15 per week at Huaxu Apothecary in Xuanfang Hold."],
        ["Skyward Glazed Heart: bos mingguan di Court of Shackled Souls. Echo utamanya, Thousand-Puppet Pavilion, juga dari sini.", "Skyward Glazed Heart: the weekly boss at Court of Shackled Souls. Her main Echo, Thousand-Puppet Pavilion, drops here too."],
        ["Polarizer: Forgery Challenge Wingfall Chasm di Southern Yuan Hills.", "Polarizer: the Forgery Challenge Wingfall Chasm in Southern Yuan Hills."],
        ["Autopuppet Kernel: musuh Autopuppet, atau beli 60 LF per minggu di Ministry of Development Crafting Bay, Xuanfang Hold.", "Autopuppet Kernel: Autopuppet enemies, or buy 60 LF per week at the Ministry of Development Crafting Bay in Xuanfang Hold."],
      ],
    }),
  ],
};

export const xuanling = halaman("yangyang-xuanling", "Yangyang: Xuanling", isi, {
  judul: n("Yangyang: Xuanling di Wuthering Waves", "Wuthering Waves Yangyang: Xuanling Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("Rotasi mudah, tim tanpa Chisa, dan substat yang percuma.", "The easy rotation, teams without Chisa, and substats to skip."),
  ringkas: n("Build Yangyang: Xuanling di Wuthering Waves: rotasi mudah, tim Chisa dan Suisui, tim murah, senjata, Echo, dan jadwal banner.", "Yangyang: Xuanling build for Wuthering Waves: easy rotation, Chisa and Suisui team, budget team, weapons, Echoes, banners."),
  utama: { posisi: 50, id: "Yangyang: Xuanling, Havoc 5★, rilis di versi 3.5", en: "Yangyang: Xuanling, 5★ Havoc, from Version 3.5" },
  fakta: [
    [n("Peran", "Role"), n("DPS utama Havoc Bane", "Havoc Bane main DPS")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Havoc, Sword", "Havoc, Sword")],
    [n("Senjata", "Weapon"), n("Azure Oath, atau Emerald of Genesis (standar)", "Azure Oath, or the standard Emerald of Genesis")],
    [n("Echo", "Echo"), n("Song of Feathered Trace ×5", "Song of Feathered Trace ×5")],
    [n("Target", "Targets"), n("Crit. 70/260, Energy Regen 120%", "70/260 Crit., 120% Energy Regen")],
    [n("Tim terbaik", "Best team"), n("Chisa dan Suisui", "Chisa and Suisui")],
    [n("Banner", "Banner"), n("Belum ada jadwal baru", "No new date yet")],
  ],
});
