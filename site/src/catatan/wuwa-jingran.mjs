// Wuthering Waves: halaman topik Jingran (/panduan/jingran/). Skill dari gambar Combat Guide di pengumuman resminya (5399), tanggal dan nama banner dari pengumuman versi 3.6 (5310),
// angka skill dari wiki komunitas (wutheringwaves.fandom.com, Jingran/Combat, halaman senjata dan Echo-nya, dan skill teman setimnya). Build, rotasi, dan tim dari panduan pemain di Discord resmi,
// Agustus sampai September 2026 (versi 3.6), ditambah chat akhir Desember 2026. Hitungan DMG ditandai siapa pembuatnya. Jumlah persen Heavy Attack, hitungan HP tanpa senjata khas, dan hitungan Qi dihitung sendiri dari angka level 10.
import { b, halaman, n, senjata, v } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Jingran di Wuthering Waves", "Jingran in Wuthering Waves"),
  ket: n(
    "Jingran adalah DPS utama Fusion yang kekuatannya datang dari HP, bukan ATK. Rotasinya mudah, tapi dia butuh 50.000 HP dan teman yang tepat. Halaman ini membantu kamu memutuskan apakah dia layak ditunggu, lalu menjelaskan rotasi, tim, senjata, dan build-nya.",
    "Jingran is a Fusion main DPS whose power comes from HP, not ATK. His rotation is easy, but he needs 50,000 HP and the right teammates. This page helps you decide whether he is worth waiting for, then covers his rotation, teams, weapons and build."
  ),
  baris: [
    b("Apakah Jingran bisa ditarik sekarang?", "Can you pull Jingran right now?", "Tidak. Dia baru sekali punya banner, dan tanggal kembalinya belum diumumkan.", "No. He has had only one banner so far, and no return date has been announced.", {
      butir: [
        ["Versi 3.6: 10 sampai 29 September 2026, dengan nama banner Where Santu Beckons.", "Version 3.6: 10 to 29 September 2026, on the banner Where Santu Beckons."],
        ["Paruh kedua versi 4.0 diisi Lucielle, Qingxiao, dan Denia, jadi dia tidak ada di sana.", "The second half of version 4.0 has Lucielle, Qingxiao and Denia, so he is not there."],
        ["Sebagian pemain menebak dia kembali di versi 4.1. Itu cuma tebakan.", "Some players guess he returns in version 4.1. That is only a guess."],
      ],
    }),
    b("Siapa yang cocok menunggu dia?", "Who should wait for him?", "Dia paling sepadan kalau kamu sudah punya Iuno dan Shorekeeper, dan siap mengambil senjata khasnya juga.", "He is best value if you already own Iuno and Shorekeeper, and are ready to get his signature weapon too.", {
      ikon: [["Iuno"], ["Iuno", "Shorekeeper"], ["Mortefi", "Verina"], ["Thousandfold Deliverance"], []],
      butir: [
        ["Punya Iuno: tunggu dia. Hampir semua panduan dan pemain menyebut Iuno teman terbaiknya.", "You have Iuno: wait for him. Almost every guide and player calls Iuno his best partner."],
        ["Iuno dan Shorekeeper sama-sama sedang tidak ada di banner biasa. Banner terakhir Iuno selesai 22 Oktober 2026, dan Shorekeeper 17 September 2025. Untuk akun baru, dua pemain bilang Iuno bisa dipilih di New Voyage Convene.", "Neither Iuno nor Shorekeeper is on a regular banner now. Iuno's last one ended on 22 October 2026, and Shorekeeper's on 17 September 2025. For new accounts, two players say you can choose Iuno on New Voyage Convene."],
        ["Belum punya Iuno: dia tetap jalan dengan Mortefi dan Verina, tapi DMG-nya lebih rendah.", "You do not have Iuno: he still works with Mortefi and Verina, but deals less damage."],
        ["Cuma cukup untuk karakternya, tanpa senjata: pikir dua kali. Beberapa pemain bilang dia sangat butuh senjata itu.", "You can only afford the character, not the weapon: think twice. Several players say he badly needs it."],
        ["Suka rotasi pendek dan mudah diingat? Dia salah satu yang paling gampang dimainkan.", "You like short rotations that are easy to remember? He is one of the easiest to play."],
      ],
    }),
    b("Cara kerjanya dalam satu kalimat", "How he works in one sentence", "Kumpulkan 300 Qi, tahan Basic Attack untuk Heavy Attack yang besar, lalu ulangi selagi Resonance Liberation-nya aktif.", "Collect 300 Qi, hold Basic Attack for a huge Heavy Attack, then repeat while his Resonance Liberation is active.", {
      pajang: ["Jingran"],
      langkah: [
        ["Masuk lewat Intro Skill. Itu memberi 100 Qi.", "Enter with his Intro Skill. That gives 100 Qi."],
        ["Resonance Liberation memberi 200 Qi lagi dan menyalakan Yinghuo, mode terkuatnya, selama 15 detik.", "Resonance Liberation gives another 200 Qi and starts Yinghuo, his strongest mode, for 15 seconds."],
        ["Selama Yinghuo, 4 Heavy Attack pertama jauh lebih kuat, dan masing-masing memanggil Chimei Wangliang untuk menyerang juga.", "During Yinghuo, the first 4 Heavy Attacks are far stronger, and each one summons Chimei Wangliang to strike as well."],
        ["Keempatnya sudah keluar? Ganti karakter.", "All four are out? Swap to your next character."],
      ],
      foto: [v("jingran-liberation", "Burial of Thousand Souls, Resonance Liberation-nya", "Burial of Thousand Souls, his Resonance Liberation")],
    }),
    b("Dua wujud: Yin Vessel dan Yang Font", "Two states: Yin Vessel and Yang Font", "Tiap Heavy Attack besar memindahkan dia ke wujud lainnya. Kamu tidak perlu mengatur ini, tapi inilah alasan rotasinya lancar.", "Every big Heavy Attack moves him to the other state. You do not need to manage this, but it is why his rotation flows.", {
      butir: [
        ["Dia mulai di Yang Font. Heavy Attack-nya di sini bernama Stardome Meander, dan bisa dipakai di udara.", "He starts in Yang Font. His Heavy Attack here is Stardome Meander, which also works in mid-air."],
        ["Di Yin Vessel namanya Soul Raid. DMG keduanya hampir sama.", "In Yin Vessel it is Soul Raid. Their damage is almost the same."],
        ["Tiap wujud punya Resonance Skill sendiri dengan CD 15 detik. Jadi dalam satu giliran kamu bisa memakai dua.", "Each state has its own Resonance Skill with a 15-second cooldown. So you can use two in one turn."],
      ],
      foto: [v("jingran-soul-raid", "Soul Raid dari Yin Vessel", "Soul Raid from Yin Vessel"), v("jingran-stardome", "Stardome Meander dari Yang Font", "Stardome Meander from Yang Font")],
    }),
    b("Kenapa harus 50.000 HP?", "Why 50,000 HP?", "Empat bonusnya mengikuti Max HP, dan semuanya berhenti naik di 50.000. Sebagian besar HP itu datang dari senjata khas dan main stat, jadi substat tetap mendahulukan Crit.", "Four of his bonuses follow Max HP, and all of them stop growing at 50,000. Most of that HP comes from his signature weapon and main stats, so substats still go to Crit. first.", {
      butir: [
        ["Heavy Attack selama Yinghuo: di level 10, Soul Raid naik dari sekitar 234% ke 762%, dan Stardome Meander dari 240% ke 782%. Cuma HP di atas 25.000 yang dihitung.", "Heavy Attacks during Yinghuo: at level 10, Soul Raid goes from about 234% to 762%, and Stardome Meander from 240% to 782%. Only HP above 25,000 counts."],
        ["Fusion DMG Bonus: 75%.", "Fusion DMG Bonus: 75%."],
        ["ATK: tambahan 1.800. Itu lebih dari separuh ATK-nya.", "ATK: 1,800 extra. That is more than half of all his ATK."],
        ["Fortune in Disguise, bonus saat dia masuk: sampai 125% Fusion DMG Bonus lagi.", "Fortune in Disguise, the bonus when he enters: up to another 125% Fusion DMG Bonus."],
        ["Yang dihitung adalah Max HP, bukan HP yang tersisa. Jadi HP-nya yang terpotong tidak mengurangi DMG.", "Max HP is what counts, not the HP he has left. So losing HP does not lower his damage."],
      ],
    }),
    b("Rotasi mudah", "The easy rotation", "Dari WW Echoes, dan sama untuk semua timnya. Resonance Skill selalu diikuti satu Basic Attack di udara.", "From WW Echoes, and the same in every team. Always follow Resonance Skill with one Basic Attack in the air.", {
      langkah: [
        ["Masuk dengan Intro Skill, lalu langsung Resonance Liberation.", "Enter with Intro Skill, then use Resonance Liberation at once."],
        ["Tahan Basic Attack: Heavy Attack pertama.", "Hold Basic Attack: the first Heavy Attack."],
        ["Resonance Skill, Basic Attack di udara, lalu Heavy Attack kedua.", "Resonance Skill, Basic Attack in the air, then the second Heavy Attack."],
        ["Resonance Skill lagi, Basic Attack di udara, lalu Heavy Attack ketiga.", "Resonance Skill again, Basic Attack in the air, then the third Heavy Attack."],
        ["Basic Attack 3 kali, lalu Heavy Attack keempat. Ganti karakter.", "Basic Attack 3 times, then the fourth Heavy Attack. Swap."],
      ],
      foto: [v("jingran-skill", "Resonance Skill dan Basic Attack di udara", "Resonance Skill and the Basic Attack in the air")],
    }),
    b("Kenapa urutan itu pas", "Why that order works", "Tiap Heavy Attack memakai 300 Qi. Urutan di atas selalu mengisinya tepat waktu, tanpa serangan yang terbuang.", "Each Heavy Attack uses 300 Qi. The order above always refills it in time, with no wasted attacks.", {
      butir: [
        ["Resonance Liberation memberi 3 Wayfarer's Mark. Masing-masing mengembalikan 200 Qi sesudah Heavy Attack.", "Resonance Liberation gives 3 Wayfarer's Marks. Each one returns 200 Qi after a Heavy Attack."],
        ["Sisa 100 Qi datang dari Basic Attack di udara sesudah Resonance Skill.", "The other 100 Qi comes from the Basic Attack in the air after Resonance Skill."],
        ["Sebelum Heavy Attack keempat, kedua Resonance Skill sudah terpakai. Basic Attack 3 kali menggantikannya, karena sesudah Heavy Attack kamu mulai dari tahap 2. Tahap 3 dan 4 memberi 50 Qi masing-masing.", "Before the fourth Heavy Attack, both Resonance Skills are used up. 3 Basic Attacks replace them, because after a Heavy Attack you start at stage 2. Stages 3 and 4 give 50 Qi each."],
        ["Kena serangan dan sempat Dodge? Dodge Counter juga memberi 100 Qi.", "Did you Dodge an attack along the way? Dodge Counter gives 100 Qi too."],
      ],
    }),
    b("Echo Skill dan Tune Break: kapan dipakai?", "When to use Echo Skill and Tune Break?", "Di sela rotasi, jangan di tengahnya. Dua pembuat kartu rotasi menaruh Echo Skill di tempat berbeda, dan keduanya aman.", "Around the rotation, not in the middle of it. Two rotation card makers put Echo Skill in different places, and both are safe.", {
      butir: [
        ["rolang: Echo Skill paling akhir, tepat sebelum ganti karakter.", "rolang: Echo Skill at the very end, right before you swap."],
        ["TheCollector: Echo Skill paling awal, sebelum Resonance Liberation.", "TheCollector: Echo Skill at the very start, before Resonance Liberation."],
        ["Tune Break: kalau siap, rolang memakainya sesudah Heavy Attack pertama, lalu memindahkan 3 Basic Attack ke situ. Sisanya sama.", "Tune Break: if it is ready, rolang uses it after the first Heavy Attack, then moves the 3 Basic Attacks to that spot. The rest stays the same."],
      ],
    }),
    b("Ghost Shroud: kenapa dia suka Shield", "Ghost Shroud: why he likes Shields", "Shield mengisi Ghost Shroud, sampai 50 poin. Saat dia masuk lewat Intro Skill, semuanya berubah jadi Fusion DMG Bonus selama 15 detik.", "Shields fill Ghost Shroud, up to 50 points. When he enters with Intro Skill, all of it turns into Fusion DMG Bonus for 15 seconds.", {
      butir: [
        ["50 poin dengan 50.000 HP berarti 125%. Dengan 25 poin, kamu cuma mendapat separuhnya.", "50 points at 50,000 HP means 125%. With 25 points you only get half of that."],
        ["Dia mengisi sendiri: 1 poin tiap kali mendapat Shield, paling cepat tiap 0,5 detik. Dia membuat Shield sendiri selama menyerang.", "He fills it himself: 1 point each time he gains a Shield, at most every 0.5 seconds. He makes his own Shields while attacking."],
        ["Shield teman lebih berharga: 2 poin, juga paling cepat tiap 0,5 detik, dan yang pertama sesudah Jingran keluar lewat Outro Skill menambah 15.", "A teammate's Shield is worth more: 2 points, also at most every 0.5 seconds, and the first one after Jingran leaves with his Outro Skill adds 15."],
        ["Di awal pertarungan dia langsung punya 25 poin.", "At the start of a fight he already has 25 points."],
        ["Bonusnya hilang begitu dia keluar. Jadi selesaikan rotasinya dulu.", "The bonus is gone the moment he leaves. So finish his rotation first."],
      ],
      foto: [v("jingran-intro", "Question the Tombs, Intro Skill-nya", "Question the Tombs, his Intro Skill")],
    }),
    b("Tim terbaik: Iuno dan Shorekeeper", "Best team: Iuno and Shorekeeper", "Semua panduan yang kami baca menaruh tim ini di tempat pertama. Urutannya Shorekeeper, Iuno, lalu Jingran.", "Every guide we read puts this team first. The order is Shorekeeper, Iuno, then Jingran.", {
      pajang: ["Jingran", "Iuno", "Shorekeeper"],
      langkah: [
        ["Shorekeeper memasang medannya dan mengisi Concerto Energy, lalu ganti.", "Shorekeeper places her field and fills Concerto Energy, then swaps."],
        ["Iuno: Echo Skill, Resonance Liberation, lompat, Basic Attack 3 kali, Resonance Skill 2 kali, lalu tahan Basic Attack saat Concerto Energy penuh.", "Iuno: Echo Skill, Resonance Liberation, jump, Basic Attack 3 times, Resonance Skill 2 times, then hold Basic Attack once Concerto Energy is full."],
        ["Jingran: satu rotasi penuh, lalu kembali ke Shorekeeper.", "Jingran: one full rotation, then go back to Shorekeeper."],
      ],
    }),
    b("Kenapa Iuno sangat cocok?", "Why does Iuno fit so well?", "Dia menaikkan Heavy Attack DMG, memberi Shield, dan menyembuhkan. Jingran memakai ketiganya.", "She raises Heavy Attack DMG, makes Shields, and heals. Jingran uses all three.", {
      butir: [
        ["Outro Skill-nya menaikkan Heavy Attack DMG 50% selama 10 detik. Jadi jangan menunda Resonance Liberation saat Jingran masuk.", "Her Outro Skill raises Heavy Attack DMG by 50% for 10 seconds. So do not delay Resonance Liberation when Jingran enters."],
        ["Medannya memberi semua DMG 4% tiap kali kamu mendapat Shield di dalamnya, sampai 40%. Jingran mendapat Shield tiap 0,5 detik, jadi dia mengisinya sendiri. Tetaplah di dalam lingkarannya.", "Her field gives 4% to all DMG each time you gain a Shield inside it, up to 40%. Jingran gains one every 0.5 seconds, so he fills it himself. Stay inside the circle."],
        ["Iuno terus membuat Shield untuk dirinya, dan itu mengisi Ghost Shroud Jingran.", "Iuno keeps making Shields for herself, and those fill Jingran's Ghost Shroud."],
        ["Bonus Outro itu bisa habis sebelum Heavy Attack keempat kalau kamu lambat. Itu wajar.", "That Outro bonus can run out before the fourth Heavy Attack if you are slow. That is normal."],
      ],
    }),
    b("Build Iuno untuk tim ini", "How to build Iuno for this team", "Senjata khasnya tidak wajib. Simpan Astrite untuk senjata Jingran.", "Her signature weapon is not required. Save your Astrite for Jingran's weapon.", {
      butir: [
        ["Echo: WW Echoes memakai Crown of Valor ×3 dengan set Aero ×2, yang menaikkan DMG Iuno sendiri.", "Echoes: WW Echoes uses Crown of Valor ×3 with an Aero set ×2, which raises Iuno's own damage."],
        ["Moonlit Clouds ×5 juga bagus, karena menaikkan ATK karakter berikutnya. Seorang pemain menyarankannya kalau Jingran sudah di Resonance Chain ketiga.", "Moonlit Clouds ×5 is also good, as it raises the next character's ATK. One player suggests it once Jingran has his third Resonance Chain node."],
        ["Resonance Chain Iuno: dahulukan Jingran. Menurut seorang pemain, yang ketiga milik Jingran jauh lebih berharga.", "Iuno's Resonance Chain: put Jingran first. One player says his third node is worth far more."],
      ],
    }),
    b("Tim Fusion tanpa Iuno", "A Fusion team without Iuno", "Lupa dan Mornye kalau kamu punya keduanya. Lupa dan Brant juga ada di beberapa panduan.", "Lupa and Mornye, if you own both. Lupa and Brant also appear in several guides.", {
      ikon: [["Lupa", "Mornye"], ["Lupa", "Brant"]],
      butir: [
        ["Lupa dan Mornye: Lupa menaikkan Fusion DMG 20%, dan dengan 3 karakter Fusion, serangan tim mengabaikan 15% Fusion RES musuh. Urutannya Mornye, Lupa, lalu Jingran.", "Lupa and Mornye: Lupa raises Fusion DMG by 20%, and with 3 Fusion characters the team's attacks ignore 15% of the enemy's Fusion RES. The order is Mornye, Lupa, then Jingran."],
        ["Lupa dan Brant: Brant yang menyembuhkan dan memberi Shield. Bonus 3 karakter Fusion tetap aktif.", "Lupa and Brant: Brant does the healing and makes Shields. You keep the bonus for 3 Fusion characters."],
      ],
    }),
    b("Tim murah", "A cheap team", "Mortefi dan Verina. Mortefi cuma 4★, dan pemain di Discord resminya bilang akun baru mendapat Verina gratis.", "Mortefi and Verina. Mortefi is only a 4★, and players on the official Discord say new accounts get Verina for free.", {
      ikon: [["Mortefi"], ["Shorekeeper"], [], []],
      butir: [
        ["Mortefi menaikkan Heavy Attack DMG 38% selama 14 detik, cukup untuk hampir seluruh giliran Jingran.", "Mortefi raises Heavy Attack DMG by 38% for 14 seconds, enough for nearly all of Jingran's turn."],
        ["Punya Shorekeeper? Ganti Verina dengannya.", "Do you have Shorekeeper? Use her instead of Verina."],
        ["Rebecca bisa menggantikan Mortefi. Mungkin kamu sudah punya dia dari event login versi 3.4. Kalau belum, tidak perlu dikejar.", "Rebecca can replace Mortefi. You may already have her from the version 3.4 login event. If not, there is no need to chase her."],
        ["Teman-teman ini hampir tidak pernah memberi Shield, jadi Ghost Shroud cuma terisi dari Jingran sendiri. Satu giliran mengisi kira-kira separuhnya. Mainkan gilirannya sampai selesai supaya isinya sebanyak mungkin.", "These teammates almost never give Shields, so only Jingran fills Ghost Shroud. One turn fills about half of it. Play his turn to the end to get as much as you can."],
      ],
    }),
    b("Healer mana: Shorekeeper, Mornye, atau Verina?", "Which healer: Shorekeeper, Mornye or Verina?", "Shorekeeper bersama Iuno atau Mortefi. Mornye di tim Fusion. Verina kalau kamu belum punya keduanya.", "Shorekeeper with Iuno or Mortefi. Mornye in the Fusion team. Verina if you own neither.", {
      ikon: [["Shorekeeper"], ["Mornye"], ["Verina"], ["Lynae"]],
      butir: [
        ["Shorekeeper: Crit. Rate 12,5% dan Crit. DMG 25%. Dengan dia, kamu bisa memakai dua Echo COST 4 Crit. DMG.", "Shorekeeper: 12.5% Crit. Rate and 25% Crit. DMG. With her you can use two Crit. DMG COST 4 Echoes."],
        ["Mornye: semua DMG 25%. Dia ada di banner sampai 14 Januari, tapi menurut pemain, menarik dia cuma untuk Jingran tidak perlu.", "Mornye: 25% to all DMG. She is on a banner until 14 January, but players say there is no need to pull her only for Jingran."],
        ["Verina: semua DMG 15% dan ATK 20%. Seorang pemain bilang Mornye cuma sedikit lebih baik di sini.", "Verina: 15% to all DMG and 20% ATK. One player says Mornye is only a small upgrade here."],
        ["Lynae: WW Echoes juga menyebutnya sebagai teman ketiga, karena dia menaikkan DMG Iuno dan seluruh tim. Yang menyembuhkan jadi cuma Iuno.", "Lynae: WW Echoes also lists her as the third member, because she raises the DMG of Iuno and the whole team. Iuno is then the only healer."],
      ],
    }),
    b("Senjata terbaik: Thousandfold Deliverance", "Best weapon: Thousandfold Deliverance", "Senjata ini yang membuat 50.000 HP bisa dicapai. HP-nya naik sekitar 72% di level 90, dan tanpa senjata ini kamu kehilangan sekitar 11.000.", "This weapon is what makes 50,000 HP possible. It gives about 72% HP at level 90, and without it you lose around 11,000.", {
      butir: [
        ["Semua Attribute DMG Bonus 12%.", "12% All-Attribute DMG Bonus."],
        ["Intro Skill atau Shield memberi Crit. DMG 4%, sampai 24%. Di 6 tumpuk, Crit. Rate untuk Heavy Attack juga naik 12%.", "Intro Skill or a Shield gives 4% Crit. DMG, up to 24%. At 6 stacks, Heavy Attacks also gain 12% Crit. Rate."],
        ["Heavy Attack mengabaikan sampai 30% DEF musuh.", "Heavy Attacks ignore up to 30% of the enemy's DEF."],
        ["Angka di atas untuk rank 1. Senjata ini juga menunggu banner, dan terakhir ada bersama Jingran.", "The figures above are for rank 1. This weapon also has to wait for a banner, and last appeared with Jingran."],
      ],
      foto: [senjata("Thousandfold Deliverance", "Thousandfold Deliverance, senjata khas Jingran", "Thousandfold Deliverance, Jingran's signature weapon")],
    }),
    b("Tidak punya senjata itu? Ini urutannya", "Do not have it? Here is the order", "Kanen menghitung DMG tiap senjata 5★ di rank 1, dengan Radiance Cleaver sebagai 100%. Senjata khasnya ada di 123%.", "Kanen worked out the damage of each 5★ weapon at rank 1, with Radiance Cleaver as 100%. His signature weapon sits at 123%.", {
      ikon: [["Thunderflare Dominion"], ["Verdant Summit"], [], ["Radiance Cleaver"], []],
      butir: [
        ["Thunderflare Dominion, 113%: senjata Augusta. Shield membuat Heavy Attack mengabaikan DEF, jadi cocok dengan Jingran.", "Thunderflare Dominion, 113%: Augusta's weapon. Shields let Heavy Attacks ignore DEF, which suits Jingran."],
        ["Verdant Summit, 108%: senjata Jiyan. Menaikkan Heavy Attack DMG sampai 48% sesudah Intro Skill dan Resonance Liberation.", "Verdant Summit, 108%: Jiyan's weapon. Raises Heavy Attack DMG by up to 48% after Intro Skill and Resonance Liberation."],
        ["Wildfire Mark, 104%: senjata Lupa. Pakai kalau sedang menganggur.", "Wildfire Mark, 104%: Lupa's weapon. Use it if nobody else needs it."],
        ["Radiance Cleaver, 100%: dari banner senjata standar, tempat kamu memilih sendiri senjatanya. Ini pilihan paling masuk akal tanpa banner limited.", "Radiance Cleaver, 100%: from the standard weapon banner, where you choose the weapon. It is the most sensible pick without a limited banner."],
        ["4★: Aureate Zenith (Crit. DMG) lalu Autumntrace (Crit. Rate). Keduanya dari bagian berbayar Pioneer Podcast, jadi jangan dibeli khusus untuk dia.", "4★: Aureate Zenith (Crit. DMG), then Autumntrace (Crit. Rate). Both come from the paid part of the Pioneer Podcast, so do not buy it just for him."],
      ],
    }),
    b("Echo terbaik", "Best Echoes", "Lamp of Nether Road ×5, set yang dibuat untuk Shield. Susunannya 4-4-1-1-1, bukan 4-3-3-1-1 seperti kebanyakan karakter.", "Lamp of Nether Road ×5, a set made for Shields. The layout is 4-4-1-1-1, not 4-3-3-1-1 like most characters.", {
      ikon: [["Lamp of Nether Road"], ["Myriad Snare: Rustfire Chassis"], ["Calamity Effigy"], ["Porcelain Picket", "Stone Picket", "Kernel Puppet: Grief", "Kernel Puppet: Fright"], ["Lamp of Nether Road", "Crown of Valor", "The False Sovereign"]],
      butir: [
        ["Efek set: HP 10%, Crit. Rate sampai 20% dari Shield, lalu Fusion DMG Bonus 15% saat tumpukannya penuh. Jingran mencapainya dalam sekitar 2 detik.", "Set effect: 10% HP, up to 20% Crit. Rate from Shields, then 15% Fusion DMG Bonus at full stacks. Jingran gets there in about 2 seconds."],
        ["Echo utama: Myriad Snare: Rustfire Chassis. Memberi Fusion DMG dan Heavy Attack DMG 12% di tempat utama.", "Main Echo: Myriad Snare: Rustfire Chassis. It gives 12% to both Fusion DMG and Heavy Attack DMG in the main slot."],
        ["COST 4 kedua: Calamity Effigy. Jangan taruh di tempat utama, karena bonusnya untuk Aero.", "Second COST 4: Calamity Effigy. Do not put it in the main slot, as its bonus is for Aero."],
        ["Tiga COST 1 yang berbeda: pilih dari Porcelain Picket, Stone Picket, Kernel Puppet: Grief, dan Kernel Puppet: Fright.", "Three different COST 1 Echoes: pick from Porcelain Picket, Stone Picket, Kernel Puppet: Grief and Kernel Puppet: Fright."],
        ["Belum lengkap? Pakai dulu Lamp of Nether Road ×2 dengan Crown of Valor ×3, misalnya dengan The False Sovereign.", "Not complete yet? Start with Lamp of Nether Road ×2 and Crown of Valor ×3, for example with The False Sovereign."],
      ],
    }),
    b("Main stat dan substat", "Main stats and substats", "HP dari tiga Echo COST 1, Crit. dari dua Echo COST 4. DEF tidak berguna sama sekali, karena DEF Jingran selalu 0.", "HP from three COST 1 Echoes, Crit. from two COST 4 Echoes. DEF does nothing at all, because Jingran's DEF is always 0.", {
      butir: [
        ["COST 4: Crit. DMG di keduanya kalau Crit. Rate di halaman stat sudah dekat 50%. Kalau belum, ganti satu ke Crit. Rate.", "COST 4: Crit. DMG on both if your stat page is already near 50% Crit. Rate. If not, change one to Crit. Rate."],
        ["COST 1: HP% di ketiganya.", "COST 1: HP% on all three."],
        ["Substat: Crit. Rate dan Crit. DMG, lalu HP% sampai 50.000, lalu Energy Regen sampai 120%.", "Substats: Crit. Rate and Crit. DMG, then HP% up to 50,000, then Energy Regen up to 120%."],
        ["Kanen menaruh HP% di atas Crit. DMG selama HP-mu belum 50.000. Crit. Rate tetap yang pertama.", "Kanen ranks HP% above Crit. DMG until you reach 50,000 HP. Crit. Rate still comes first."],
        ["Sudah 50.000 HP? Lanjut ke Heavy Attack DMG Bonus dan ATK%. HP di atas itu tidak menambah DMG dari bonusnya.", "Already at 50,000 HP? Move on to Heavy Attack DMG Bonus and ATK%. HP above that adds nothing to his bonuses."],
      ],
    }),
    b("Target stat", "Stat targets", "Untuk level 90 dengan senjata khasnya: HP 50.000, ATK 3.000, Crit. Rate 50%, Crit. DMG 300%, dan Energy Regen 120%.", "For level 90 with his signature weapon: 50,000 HP, 3,000 ATK, 50% Crit. Rate, 300% Crit. DMG and 120% Energy Regen.", {
      butir: [
        ["Crit. Rate 50% kelihatan rendah, tapi itu cukup. Saat bertarung set Echo menambah 20%, senjata 12% untuk Heavy Attack, dan Shorekeeper 12,5%. Totalnya 94,5%.", "50% Crit. Rate looks low, but it is enough. In combat his Echo set adds 20%, the weapon 12% for Heavy Attacks, and Shorekeeper 12.5%. That makes 94.5%."],
        ["Tanpa Shorekeeper, kejar sekitar 60% sampai 65%. Ini hitungan kami dari angka yang sama. Haruyuki Noheka malah menargetkan 70% dengan Crit. DMG 260%.", "Without Shorekeeper, aim for about 60% to 65%. This is our own math from the same numbers. Haruyuki Noheka goes further, with 70% and 260% Crit. DMG."],
        ["Energy Regen terlalu rendah berarti Resonance Liberation belum siap di giliran berikutnya, dan tanpa itu Heavy Attack-nya jauh lebih lemah.", "Too little Energy Regen means Resonance Liberation is not ready for his next turn, and without it his Heavy Attacks are much weaker."],
      ],
    }),
    b("Hitungan menuju 50.000 HP", "The math to 50,000 HP", "Hitungan WW Echoes untuk level 90: sekitar 47.200 sebelum substat. Sisanya sekitar 18% HP dari substat, kira-kira dua baris.", "WW Echoes' math for level 90: about 47,200 before substats. The rest is about 18% HP from substats, roughly two lines.", {
      butir: [
        ["HP dasar: 15.375.", "Base HP: 15,375."],
        ["Stat dari pohon skill 12%, senjata khas 72%, dan set Echo 10%.", "12% from skill tree stats, 72% from the signature weapon and 10% from the Echo set."],
        ["Tiga Echo COST 1: masing-masing 22,8% dan 2.280 HP.", "Three COST 1 Echoes: 22.8% and 2,280 HP each."],
        ["Tanpa senjata khas, hitungan yang sama berhenti di sekitar 36.100. Jangan memaksa sampai 50.000: ambil HP% kalau kebetulan dapat, dan tetap dahulukan Crit.", "Without the signature weapon, the same math stops at about 36,100. Do not force 50,000: take HP% when you happen to get it, and still put Crit. first."],
      ],
    }),
    b("Urutan menaikkan skill", "Skill level order", "Forte Circuit dulu, karena di situ DMG Heavy Attack-nya. Menurut hitungan Kanen, sekitar 60% DMG Jingran datang dari sini.", "Forte Circuit first, because that is where his Heavy Attack damage is. By Kanen's figures, about 60% of Jingran's damage comes from here.", {
      langkah: [
        ["Buka kedua Inherent Skill, lalu stat HP dan Crit. Rate.", "Unlock both Inherent Skills, then the HP and Crit. Rate stats."],
        ["Forte Circuit sampai 10.", "Forte Circuit to 10."],
        ["Resonance Liberation dan Resonance Skill sampai 10. Panduan berbeda soal mana yang dulu. Kanen menaruh Resonance Liberation di depan.", "Resonance Liberation and Resonance Skill to 10. Guides disagree on which comes first. Kanen puts Resonance Liberation ahead."],
        ["Normal Attack sampai 8, lalu Intro Skill sampai 6.", "Normal Attack to 8, then Intro Skill to 6."],
      ],
    }),
    b("Resonance Chain mana yang layak", "Which Resonance Chain is worth it", "Tanpa Resonance Chain pun dia sudah kuat. Kalau mau lebih, berhenti di yang kedua atau ketiga. Angka totalnya hitungan Kanen, dengan tanpa Resonance Chain sebagai 100%.", "He is already strong without any. If you want more, stop at the second or third node. The totals are Kanen's figures, with no nodes as 100%.", {
      butir: [
        ["Pertama, 108%: Resonance Skill naik 80% dan tidak bisa diganggu. Kecil, jadi jangan berhenti di sini.", "First, 108%: Resonance Skill gains 80% and cannot be interrupted. It is small, so do not stop here."],
        ["Kedua, 136%: Heavy Attack besarnya naik 46%, dan dia mulai bertarung dengan Qi penuh. Di awal pertarungan dia juga mendapat efek yang membuat Heavy Attack berikutnya jauh lebih kuat dan mengisi 25% Resonance Energy.", "Second, 136%: his big Heavy Attacks gain 46%, and he starts fights with full Qi. At the start of a fight he also gets an effect that makes the next Heavy Attack much stronger and restores 25% Resonance Energy."],
        ["Ketiga, 160%: sampai 2.500 ATK dari HP sesudah Resonance Liberation, menggantikan yang 1.800. Tiap Heavy Attack juga memberi 5 Ghost Shroud, jadi dia lebih bebas memilih teman.", "Third, 160%: up to 2,500 ATK from HP after Resonance Liberation, in place of the 1,800. Each Heavy Attack also gives 5 Ghost Shroud, so he is freer in his choice of teammates."],
        ["Keempat dan kelima, 169%: DMG tim 20% saat ada yang mendapat Shield, lalu penyelamat dari serangan mematikan sekali tiap 10 menit.", "Fourth and fifth, 169%: 20% team DMG when someone gains a Shield, then one save from a fatal hit every 10 minutes."],
        ["Keenam, 263%: lonjakan terbesar, tapi cuma untuk penggemar beratnya.", "Sixth, 263%: the biggest jump, but only for dedicated fans."],
      ],
    }),
    b("Senjata khas atau Resonance Chain dulu?", "Signature weapon or Resonance Chain first?", "Senjata dulu. WW Echoes menaruhnya di atas Resonance Chain pertama, dan hitungan Kanen mendukungnya.", "The weapon first. WW Echoes ranks it above his first node, and Kanen's figures agree.", {
      pajang: ["Jingran", "Thousandfold Deliverance", "Radiance Cleaver"],
      butir: [
        ["Dari Radiance Cleaver: senjata khasnya menambah sekitar 23%, sedangkan Resonance Chain pertama cuma sekitar 8%.", "Coming from Radiance Cleaver: the signature weapon adds about 23%, while his first node adds only about 8%."],
        ["Sudah punya Thunderflare Dominion? Selisihnya turun ke sekitar 9%. Di sini mengejar Resonance Chain kedua juga masuk akal.", "Already own Thunderflare Dominion? The gap drops to about 9%. In that case, going for his second node makes sense too."],
      ],
    }),
    b("DEF-nya 0: cara tetap hidup", "His DEF is 0: how to stay alive", "Dia menerima DMG lebih besar dari karakter lain. Gantinya, dia terus membuat Shield dan heal padanya jauh lebih besar.", "He takes more damage than other characters. In return he keeps making Shields, and heals on him are much bigger.", {
      butir: [
        ["Selama 15 detik sesudah Intro Skill atau Resonance Skill, dia mendapat Shield tiap 0,5 detik saat menyerang. Dengan 50.000 HP besarnya 1.500, atau 750 selama Yinghuo.", "For 15 seconds after Intro Skill or Resonance Skill, he gains a Shield every 0.5 seconds while attacking. At 50,000 HP it is worth 1,500, or 750 during Yinghuo."],
        ["Healing yang dia terima naik sampai 310%. Jadi healer biasa pun cukup.", "Healing he receives goes up by as much as 310%. So an ordinary healer is enough."],
        ["Resonance Liberation memotong HP-nya ke 50%. Itu normal, dan tidak mengurangi DMG.", "Resonance Liberation cuts his HP to 50%. That is normal, and does not lower his damage."],
        ["Shadow Step: tekan Dodge sambil bergerak. Dia menyerang, dan kalau waktunya pas, itu dihitung sebagai Dodge yang berhasil.", "Shadow Step: press Dodge while moving. He attacks, and with good timing it counts as a successful Dodge."],
      ],
    }),
    b("Kesalahan yang sering terjadi", "Common mistakes", "Kalau DMG-nya terasa kecil, cek lima hal ini dulu.", "If his damage feels low, check these five things first.", {
      butir: [
        ["Mengejar ATK% sebelum HP cukup.", "Chasing ATK% before you have enough HP."],
        ["Memakai Heavy Attack besar sebelum Resonance Liberation.", "Using the big Heavy Attack before Resonance Liberation."],
        ["Lupa Basic Attack di udara sesudah Resonance Skill. Tanpa itu, 100 Qi hilang. Waktumu 4 detik.", "Forgetting the Basic Attack in the air after Resonance Skill. Without it you lose 100 Qi. You have 4 seconds."],
        ["Masuk tanpa Intro Skill. Ghost Shroud tidak berubah jadi bonus, dan Qi-nya kurang 100.", "Entering without Intro Skill. Ghost Shroud does not turn into a bonus, and you are 100 Qi short."],
        ["Keluar sebelum Heavy Attack keempat. Sisa Fire of Life hilang saat Yinghuo habis.", "Leaving before the fourth Heavy Attack. Any Fire of Life left is lost when Yinghuo ends."],
      ],
    }),
    b("Masih kuat di versi 4.0?", "Is he still strong in version 4.0?", "Ya, menurut pemain di chat akhir Desember. Tapi dia lebih cocok ke satu musuh besar daripada ke kerumunan yang tersebar.", "Yes, according to players in chat in late December. But he suits one big enemy better than a scattered crowd.", {
      butir: [
        ["Di versi 3.6, WW Echoes menyebut dia cocok untuk Endstate Matrix. Di versi 4.0, pilihan bonus Echo Skill di sana memberi 25% selama 2 detik tiap kali dia mendapat Shield.", "In version 3.6, WW Echoes called him a good pick for Endstate Matrix. In version 4.0, the Echo Skill bonus option there gives 25% for 2 seconds each time he gains a Shield."],
        ["Seorang pemain bilang jangkauan serangannya lebih sempit dari Aemeath.", "One player says his attacks cover a smaller area than Aemeath's."],
        ["Seorang pemain mencatat 2,4 sampai 2,5 juta DMG per rotasi tanpa Resonance Chain dengan senjata khasnya. Hasilmu tergantung Echo dan musuhnya.", "One player reports 2.4 to 2.5 million DMG per rotation with no Resonance Chain and his signature weapon. Yours depends on your Echoes and the enemy."],
      ],
    }),
    b("Bahan level dan skill", "Ascension and skill materials", "Untuk level 1 sampai 90 dan semua skill sampai 10. Kamu bisa mencicilnya sebelum banner-nya kembali.", "For level 1 to 90 and every skill to 10. You can collect these before his banner returns.", {
      ikon: "teks",
      butir: [
        ["Level: Forged Empyrean's Sigh ×46 dan Cloudperch Seed ×60.", "Levels: Forged Empyrean's Sigh ×46 and Cloudperch Seed ×60."],
        ["Skill: Skyward Glazed Heart ×26, dari bos mingguan.", "Skills: Skyward Glazed Heart ×26, from a weekly boss."],
        ["Whisperin Core untuk level dan skill: LF ×29, MF ×40, HF ×52, FF ×61.", "Whisperin Core for levels and skills: LF ×29, MF ×40, HF ×52, FF ×61."],
        ["Carved Crystal untuk skill: LF ×25, MF ×28, HF ×55, FF ×67.", "Carved Crystal for skills: LF ×25, MF ×28, HF ×55, FF ×67."],
        ["Shell Credit sekitar 3,05 juta untuk semuanya.", "About 3.05 million Shell Credits for everything."],
      ],
    }),
    b("Tempat mencari bahan dan Echo-nya", "Where to farm materials and Echoes", "Mulai dari bos Calamity Effigy. Dia memberi bahan level dan Echo COST 4 kedua sekaligus.", "Start with the boss Calamity Effigy. It gives both his level material and his second COST 4 Echo.", {
      ikon: "teks",
      butir: [
        ["Forged Empyrean's Sigh: bos Calamity Effigy di Xuanfang Hold, Mengzhou.", "Forged Empyrean's Sigh: the boss Calamity Effigy in Xuanfang Hold, Mengzhou."],
        ["Cloudperch Seed: 51 dalam satu rute WW Echoes di sekitar Eastern Xuan Peaks, atau beli 15 per minggu di Huaxu Apothecary, masing-masing 3.000 Shell Credit.", "Cloudperch Seed: 51 in one WW Echoes route around the Eastern Xuan Peaks, or buy 15 per week at Huaxu Apothecary, at 3,000 Shell Credits each."],
        ["Skyward Glazed Heart: bos mingguan Court of Shackled Souls di Eastern Xuan Peaks.", "Skyward Glazed Heart: the weekly boss Court of Shackled Souls in the Eastern Xuan Peaks."],
        ["Carved Crystal: Forgery Challenge Split Chasm di Southern Yuan Hills, atau Forgery Challenge di Fangspire Chasm, Roya Frostlands.", "Carved Crystal: the Forgery Challenge Split Chasm in the Southern Yuan Hills, or the one in Fangspire Chasm, Roya Frostlands."],
        ["Whisperin Core: musuh jenis Whisperin di Sea of Flames. Weapon Shop di Jinzhou juga menjual 60 LF dan 20 MF, sekali saja.", "Whisperin Core: Whisperin enemies in the Sea of Flames. The Weapon Shop in Jinzhou also sells 60 LF and 20 MF, one time only."],
        ["Echo utamanya: bos Myriad Snare: Rustfire Chassis di Western Fang Peaks, Mengzhou.", "His main Echo: the boss Myriad Snare: Rustfire Chassis in the Western Fang Peaks, Mengzhou."],
      ],
    }),
  ],
};

export const jingran = halaman("jingran", "Jingran", isi, {
  judul: n("Jingran di Wuthering Waves", "Wuthering Waves Jingran Guide"),
  topik: n("Build, Rotasi & Tim", "Build, Rotation & Teams"),
  kartu: n("DPS Fusion dengan HP 50.000, rotasi mudah, dan tim Iuno.", "A 50,000 HP Fusion DPS, his easy rotation, and Iuno's team."),
  ringkas: n("Build Jingran di Wuthering Waves: target 50.000 HP, rotasi mudah, tim Iuno, tim murah, senjata pengganti, dan Echo.", "Jingran build for Wuthering Waves: the 50,000 HP target, easy rotation, Iuno team, cheap team, weapons and Echoes."),
  utama: { posisi: 25, id: "Jingran, Fusion 5★, rilis di versi 3.6", en: "Jingran, 5★ Fusion, from Version 3.6" },
  fakta: [
    [n("Peran", "Role"), n("DPS utama Heavy Attack", "Heavy Attack main DPS")],
    [n("Attribute dan senjata", "Attribute and weapon"), n("Fusion, Broadblade", "Fusion, Broadblade")],
    [n("Senjata", "Weapon"), n("Thousandfold Deliverance, atau Thunderflare Dominion", "Thousandfold Deliverance, or Thunderflare Dominion")],
    [n("Echo", "Echo"), n("Lamp of Nether Road ×5", "Lamp of Nether Road ×5")],
    [n("Target", "Targets"), n("HP 50.000, Crit. 50/300, Energy Regen 120%", "50,000 HP, 50/300 Crit., 120% Energy Regen")],
    [n("Tim terbaik", "Best team"), n("Iuno dan Shorekeeper", "Iuno and Shorekeeper")],
    [n("Banner", "Banner"), n("Belum ada jadwal baru", "No new date yet")],
  ],
});
