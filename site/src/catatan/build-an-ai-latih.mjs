// Halaman "Training & Income" di panduan Build an AI: sebelas AI model, grade A, demand cap, contract, offline, co-op.
// Bahan: layar game di screenshot pemain dan obrolan #community-help Discord resminya, 17 sampai 31 Desember 2026, serta
// #announcements. Hitungan kami sendiri disebut di teksnya. Training AI tidak punya pilihan tempo: Careful/Steady/Rush milik roket.
import { g, t } from "./build-an-ai-gambar.mjs";

export const latih = {
  judul: t("Panduan training dan pendapatan", "Training and income guide"),
  ket: t(
    "Cara melatih AI model berikutnya, mendapat grade A, menembus \"demand full\", memilih contract, dan main bareng teman. Angkanya dari layar game di screenshot pemain, 17 sampai 31 Desember 2026.",
    "How to train the next AI model, get an A grade, get past \"demand full\", pick contracts and play with friends. The numbers come from game screens in player screenshots, 17 to 31 December 2026.",
  ),
  baris: [
    {
      nama: t("Lima hal yang sering salah dikira", "Five things players get wrong"),
      id: "Kalau baru mulai, baca ini dulu. Rinciannya ada di bagian-bagian di bawah.",
      en: "If you are new, read this first. The details are in the sections below.",
      butir: {
        id: [
          "Menambah server tidak menaikkan pendapatan kalau HUD sudah menulis \"demand full\". Latih AI model berikutnya.",
          "Grade A ditentukan di 2 menit terakhir training, dan kamu harus ada di dalam game.",
          "Saat offline kamu hanya mendapat 5%, paling lama 8 jam, sedangkan gaji kru tetap dibayar penuh.",
          "Di contract, yang perlu dibaca adalah \"Bonus income\". Angka \"Pays\" belum dikurangi pendapatan yang kamu lepas.",
          "Pendapatan yang turun selama training itu normal, karena setengah compute-mu dipakai untuk melatih. Angkanya hanya tetap kalau sisanya masih memenuhi demand.",
        ],
        en: [
          "More servers do not raise your income once the HUD says \"demand full\". Train the next AI model.",
          "An A grade is decided in the last 2 minutes of training, and you have to be in the game.",
          "Offline you earn only 5%, for 8 hours at most, while your crew's wages are charged in full.",
          "In a contract, read \"Bonus income\". The \"Pays\" number does not take off the income you give up.",
          "Income that drops during training is normal, because half your compute goes into it. It only holds if the rest still fills demand.",
        ],
      },
    },
    {
      nama: t("Sebelas AI model", "The eleven AI models"),
      id: "Smarts adalah skor totalnya, dan menentukan posisimu di Top models. Angka dalam kurung untuk grade A.",
      en: "Smarts is the total score, and it decides your place in Top models. Numbers in brackets are for an A grade.",
      butir: {
        id: [
          "Gen 1 Chatterbox, Gen 2 Study Buddy (A berakhir di 1,390), Gen 3 Coder (demand cap $18,000 per menit, A $19,800).",
          "Gen 4 Analyst: Smarts 2,930, demand cap $105,000 per menit (A $115,500).",
          "Gen 5 Agent: Smarts 3,870, demand cap $1.2M sampai $1.3M per menit. Menurut hitungan kami, itu beda grade B dan A.",
          "Gen 6 Researcher: Smarts 4,880, demand cap $8.1M per menit (A $8.9M).",
          "Gen 7 Frontier: Smarts 5,500, demand cap $192M per menit. Big Warehouse yang penuh belum mencapainya.",
          "Gen 8 Hivemind: Smarts 5,880, bayaran $66 per TF, demand cap sekitar $1.06B per menit (A sekitar $1.16B). Dilatih di desert site.",
          "Gen 9 Omnimind: Smarts 5,980 (A 6,000), bayaran $72 per TF, demand cap $2.1B per menit (A $2.3B).",
          "Gen 10 Starmind: Smarts 6,600 (A 6,620), bayaran $78 per TF (A $85.80), demand cap kira-kira $10B per menit kata seorang pemain. Hanya bisa dilatih di orbit, lihat halaman Space Data Center.",
          "Gen 11 Galaxy Brain: Smarts 6,900 (A 6,920), bayaran $156 per TF (A kira-kira $171), demand cap $20.2B per menit (A $22.3B) kata seorang pemain. Ini AI model terakhir untuk saat ini.",
        ],
        en: [
          "Gen 1 Chatterbox, Gen 2 Study Buddy (an A ends at 1,390), Gen 3 Coder (demand cap $18,000 a minute, A $19,800).",
          "Gen 4 Analyst: 2,930 Smarts, demand cap $105,000 a minute (A $115,500).",
          "Gen 5 Agent: 3,870 Smarts, demand cap $1.2M to $1.3M a minute. By our count that is the difference between a B and an A.",
          "Gen 6 Researcher: 4,880 Smarts, demand cap $8.1M a minute (A $8.9M).",
          "Gen 7 Frontier: 5,500 Smarts, demand cap $192M a minute. A full Big Warehouse does not reach it.",
          "Gen 8 Hivemind: 5,880 Smarts, pays $66 per TF, demand cap about $1.06B a minute (A about $1.16B). Trains at the desert site.",
          "Gen 9 Omnimind: 5,980 Smarts (A 6,000), pays $72 per TF, demand cap $2.1B a minute (A $2.3B).",
          "Gen 10 Starmind: 6,600 Smarts (A 6,620), pays $78 per TF (A $85.80), demand cap about $10B a minute, one player says. Trains only in orbit, see the Space Data Center page.",
          "Gen 11 Galaxy Brain: 6,900 Smarts (A 6,920), pays $156 per TF (A about $171), demand cap $20.2B a minute (A $22.3B), one player says. It is the last AI model for now.",
        ],
      },
      foto: [g("top-models", "Top models: Galaxy Brain grade B di 6,900, tepat di bawah Old Man Nebula", "Top models: a grade B Galaxy Brain at 6,900, right below Old Man Nebula")],
    },
    {
      nama: t("Cara melatih AI berikutnya", "How to train the next AI"),
      id: "Training berjalan sendiri sesudah dimulai. Tidak ada pilihan dataset atau tempo. \"Ask the model\" hanya obrolan dan tidak mempercepat apa pun.",
      en: "Training runs by itself once you start it. There is no dataset or pace to choose. \"Ask the model\" is only chat and does not speed anything up.",
      langkah: {
        id: [
          "Nyalakan compute sebanyak mungkin, karena itu yang menentukan lamanya.",
          "Buka Terminal dari komputer (tombol T di PC).",
          "Baca \"About ... on your ... TF of compute\" untuk melihat lamanya dengan server yang kamu punya.",
          "Tekan START TRAINING. Di HP tombolnya bernama Start, di tab Training.",
          "Atur supaya selesainya saat kamu bisa main. Kalau tidak, tekan Pause dulu. Progresnya tidak hilang.",
        ],
        en: [
          "Turn on as much compute as you can, because that decides how long it takes.",
          "Open the Terminal on a computer (the T key on PC).",
          "Read \"About ... on your ... TF of compute\" to see how long it takes with the servers you have.",
          "Press START TRAINING. On phones the button is called Start, on the Training tab.",
          "Plan it so it ends when you can play. If that does not work out, press Pause first. Progress is kept.",
        ],
      },
      foto: [
        g("home-screen", "Layar Home: Terminal, Access, Sites, Mail, dan Top models", "The Home screen: Terminal, Access, Sites, Mail and Top models", true),
        g("start-training", "Halaman sebelum melatih Gen 9 Omnimind", "The page before training Gen 9 Omnimind"),
      ],
    },
    {
      nama: t("Berapa lama training-nya", "How long training takes"),
      id: "Makin banyak TF, makin cepat. Contoh dari layar dan obrolan pemain:",
      en: "The more TF you have, the faster it goes. Examples from players' screens and chat:",
      butir: {
        id: [
          "Gen 7 dengan sekitar 3M TF: masih sekitar 2 jam lagi di tengah jalan.",
          "Gen 8 dengan Desert Hall yang hampir penuh: sekitar 3 jam, kata seorang pemain. Hanya dengan Big Warehouse, pemain lain butuh 27 jam.",
          "Gen 9 dengan 18.6M TF: 8 jam 57 menit. Dengan 27.6M TF: 6 jam 3 menit.",
          "Gen 11 dengan 77.3M TF: 12 jam 57 menit.",
          "Hitung sendiri, menurut hitungan kami dari layar-layar itu: bagi 167M dengan TF-mu untuk Gen 9, atau 1,000M untuk Gen 11. Hasilnya dalam jam.",
        ],
        en: [
          "Gen 7 with about 3M TF: about 2 hours still to go partway through.",
          "Gen 8 with a nearly full Desert Hall: about 3 hours, one player says. With only the Big Warehouse, another needed 27 hours.",
          "Gen 9 with 18.6M TF: 8 hours 57 minutes. With 27.6M TF: 6 hours 3 minutes.",
          "Gen 11 with 77.3M TF: 12 hours 57 minutes.",
          "To work out yours, by our count from those screens: divide 167M by your TF for Gen 9, or 1,000M for Gen 11. The answer is in hours.",
        ],
      },
      foto: [g("run-in-progress", "Training Gen 6 Researcher di 18.4%", "Gen 6 Researcher training at 18.4%")],
    },
    {
      nama: t("Cara mendapat grade A", "How to get an A grade"),
      id: "Hasil biasa adalah B. Di akhir training muncul satu gangguan, dan memperbaikinya tepat waktu mengubah B jadi A. Pemain mengalaminya di Gen awal maupun akhir, jadi latihlah sejak awal. Gen 10 dan 11 juga bisa mendapat A, lihat halaman Space Data Center.",
      en: "The normal result is a B. One fault appears at the end of training, and fixing it in time turns the B into an A. Players met it on early and late gens alike, so practise from the start. Gen 10 and 11 can get an A too, see the Space Data Center page.",
      langkah: {
        id: [
          "Masuk ke game sekitar 5 menit sebelum training selesai.",
          "Tunggu \"FINAL STRETCH\" di Terminal. Kotak kuning akan menulis gangguannya, tempatnya, dan hitungan mundurnya.",
          "Tekan Back, lalu pergi ke tempat yang ditandai. Waktumu kira-kira 30 detik.",
          "Perbaiki: nyalakan breaker di panel, colokkan kabel yang lepas, atau nyalakan node yang mati.",
          "Buka Terminal lagi untuk melihat grade-nya, lalu pastikan semua breaker menyala.",
        ],
        en: [
          "Be in the game about 5 minutes before training ends.",
          "Wait for \"FINAL STRETCH\" in the Terminal. A yellow box names the fault, the place and a countdown.",
          "Press Back and go to the marked spot. You have about 30 seconds.",
          "Fix it: reset the breaker at the panel, plug the loose cable back in, or switch the node on.",
          "Open the Terminal again to see your grade, then make sure every breaker is on.",
        ],
      },
      foto: [g("final-stretch", "FINAL STRETCH dengan gangguan POWER BLIP dan sisa waktunya", "FINAL STRETCH with a POWER BLIP fault and the time left")],
    },
    {
      nama: t("Menemukan gangguannya lebih cepat", "Finding the fault faster"),
      id: "30 detik itu singkat di gedung besar, dan Terminal tidak selalu menulis gangguannya. Tips ini dari pemain di Discord resminya.",
      en: "30 seconds is short in a big building, and the Terminal does not always name the fault. These tips come from players on the official Discord.",
      butir: {
        id: [
          "Di Desert Hall, perhatikan panel listrik di HUD, yang berisi baris A sampai L. Baris yang tiba-tiba mati adalah tempat gangguannya.",
          "Kabel yang lepas ditandai, tapi breaker yang turun tidak. Kalau tidak ada tanda apa pun, periksa breaker di electric room.",
          "Jangan pindah gedung sesudah hitungannya mencapai 2 menit. Menurut seorang pemain, gangguannya muncul di tempat kamu berada saat itu.",
        ],
        en: [
          "In the Desert Hall, watch the power panel on the HUD, with rows A to L. The row that suddenly goes dark is where the fault is.",
          "A loose cable is highlighted, but a tripped breaker is not. If nothing is marked, check the breakers in the electric room.",
          "Do not change buildings once the timer reaches 2 minutes. One player says the fault appears wherever you are at that moment.",
        ],
      },
      foto: [g("power-panel", "Panel listrik Desert Hall di HUD, dengan baris A sampai L", "The Desert Hall's power panel on the HUD, with rows A to L")],
    },
    {
      nama: t("Yang membuat grade A gagal", "What costs you the A"),
      id: "Grade tidak bisa diulang untuk Gen yang sudah selesai. Kesempatan berikutnya ada di Gen berikutnya.",
      en: "You cannot redo the grade of a gen you have finished. Your next chance is the next gen.",
      butir: {
        id: [
          "Offline saat training selesai: hasilnya B.",
          "Diam atau AFK di dalam game: gangguannya lewat begitu saja.",
          "Mengandalkan Cabler: menurut seorang pemain, gangguannya harus kamu perbaiki sendiri.",
          "Beberapa pemain memperbaikinya atau tidak melihat gangguannya, dan tetap mendapat B. Penyebabnya belum diketahui.",
        ],
        en: [
          "Being offline when training ends: you get a B.",
          "Standing idle or AFK in the game: the fault passes you by.",
          "Relying on a Cabler: one player says you have to fix the fault yourself.",
          "A few players fixed it, or never saw a fault, and still got a B. The reason is not known.",
        ],
      },
    },
    {
      nama: t("Apa yang diberikan grade A", "What an A gives you"),
      id: "Pendapatan sekitar 10% lebih tinggi, termasuk demand cap-nya. Di Gen 9 yang penuh, itu 2.1B per menit, bukan 1.9B.",
      en: "About 10% more income, demand cap included. On a full Gen 9 that is 2.1B a minute instead of 1.9B.",
      butir: {
        id: [
          "Di Gen 9, IDEAS jadi 100, bukan 98. Sebagian contract menulis \"Needs IDEAS 100\" dan hanya terbuka untuk grade A.",
          "Di Gen 9, Smarts jadi 6,000, bukan 5,980.",
          "Di Gen 11, A membuatmu melewati Old Man Nebula (6,910 Smarts) ke posisi 1 di Top models. Dengan B kamu berhenti di posisi 2.",
          "Deskripsi gamenya menyebut grade S, tapi beberapa pemain bilang S belum bisa didapat. Kami juga belum melihatnya.",
        ],
        en: [
          "On Gen 9, IDEAS becomes 100 instead of 98. Some contracts say \"Needs IDEAS 100\" and only open with an A.",
          "On Gen 9, Smarts becomes 6,000 instead of 5,980.",
          "On Gen 11, an A takes you past Old Man Nebula (6,910 Smarts) to number 1 in Top models. With a B you stop at number 2.",
          "The game description mentions an S grade, but several players say you cannot get one yet. We have not seen one either.",
        ],
      },
      foto: [g("contract-ideas", "Contract yang butuh IDEAS 100", "A contract that needs IDEAS 100")],
    },
    {
      nama: t("Cara pendapatan dihitung", "How income is worked out"),
      id: "Pendapatan = compute (TF) dikali bayaran per TF dari AI model-mu, sampai batas yang disebut demand cap. Kalau sudah di batas, HUD menulis \"demand full\".",
      en: "Income = compute (TF) times what your AI model pays per TF, up to a limit called the demand cap. When you reach it, the HUD says \"demand full\".",
      butir: {
        id: [
          "Demand cap naik kalau kamu melatih AI model berikutnya, dan sekitar 10% kalau grade-nya A.",
          "RAM, storage, dan CPU tambahan di dalam node tidak menaikkan pendapatan. Hanya listriknya yang bertambah.",
          "Gedung yang kamu tinggalkan tetap menghasilkan penuh dari server yang menyala saat kamu pergi, menurut aplikasi Sites. Angkanya bisa turun saat Desert Hall terisi, lihat halaman Desert Hall & Crew.",
          "Tagihan listriknya kecil: sekitar $38,555 per menit untuk Big Warehouse yang penuh.",
        ],
        en: [
          "The demand cap goes up when you train the next AI model, and by about 10% with an A grade.",
          "Extra RAM, storage or CPUs inside a node do not raise your income. They only use more power.",
          "A building you leave keeps earning in full from the servers that ran when you left, says the Sites app. The number can fall as the Desert Hall fills up, see the Desert Hall & Crew page.",
          "The power bill is small: about $38,555 a minute for a full Big Warehouse.",
        ],
      },
      foto: [
        g("demand-full", "HUD Small Warehouse dengan \"demand full\" dan contract yang sedang jalan", "A Small Warehouse HUD with \"demand full\" and contracts running"),
        g("demand-spare", "My rigs: pelanggan hanya bisa memakai 150,000 compute, sisanya menganggur", "My rigs: customers can only use 150,000 compute, the rest is spare", true),
      ],
    },
    {
      nama: t("Pendapatan paling tinggi di tiap tahap", "The most you can earn at each stage"),
      id: "Kalau HUD menulis \"demand full\", hanya Gen berikutnya yang menaikkannya. Kalau tidak, tambah server atau pindah gedung.",
      en: "If the HUD says \"demand full\", only the next gen raises it. If not, add servers or move to a bigger building.",
      butir: {
        id: [
          "Gen 3 Coder: $18,000 per menit (A $19,800), di City loft maupun Small Warehouse.",
          "Small Warehouse, Gen 4: $105,000 per menit (A $115,500).",
          "Small Warehouse, Gen 5: $1.2M sampai $1.3M per menit.",
          "Big Warehouse, Gen 6: $8.1M per menit (A $8.9M). Batas ini tercapai di 150,000 TF, jadi rack berikutnya hanya mempercepat training Gen 7.",
          "Big Warehouse penuh, Gen 7: sekitar 184M per menit (A 203M). Dengan dua rack di Desert Hall kamu mencapai batasnya, 192M.",
          "Desert Hall, Gen 8: sekitar 1.06B per menit (A 1.16B), tercapai di sekitar 16M TF menurut hitungan kami.",
          "Desert Hall penuh E8 ditambah Big Warehouse yang penuh, Gen 9: 1.9B per menit (A 2.1B). Hall-nya saja sekitar 1.8B. Tanpa server di station compute-mu belum mencapai demand cap, jadi \"demand full\" tidak muncul.",
          "Semua gedung dan station penuh, Gen 10: sedikit di bawah $10B per menit (A sekitar $10.9B). Gen 11: $19.8B per menit (A $21.7B). Tanpa boost, demand cap Gen 11 tidak tercapai.",
        ],
        en: [
          "Gen 3 Coder: $18,000 a minute (A $19,800), in the City loft and the Small Warehouse alike.",
          "Small Warehouse, Gen 4: $105,000 a minute (A $115,500).",
          "Small Warehouse, Gen 5: $1.2M to $1.3M a minute.",
          "Big Warehouse, Gen 6: $8.1M a minute (A $8.9M). You reach this limit at 150,000 TF, so further racks only speed up training Gen 7.",
          "Full Big Warehouse, Gen 7: about 184M a minute (A 203M). Two racks in the Desert Hall take you to the limit, 192M.",
          "Desert Hall, Gen 8: about 1.06B a minute (A 1.16B), reached at around 16M TF by our count.",
          "Desert Hall full of E8 plus a full Big Warehouse, Gen 9: 1.9B a minute (A 2.1B). The hall alone gives about 1.8B. Without servers on the station you do not reach the demand cap, so \"demand full\" does not appear.",
          "Every building and the station full, Gen 10: just under $10B a minute (A about $10.9B). Gen 11: $19.8B a minute (A $21.7B). Without a boost you do not reach the Gen 11 demand cap.",
        ],
      },
    },
    {
      nama: t("Kenapa pendapatanku turun?", "Why did my income drop?"),
      id: "Buka kartu Cash untuk melihat Income, Power, dan Wages. Penyebab yang paling sering:",
      en: "Open the Cash card to see Income, Power and Wages. The usual causes:",
      butir: {
        id: [
          "Training sedang jalan: setengah compute dipakai untuk melatih. Pendapatanmu hanya tetap kalau setengah sisanya masih memenuhi demand. Di Gen 8 angkanya bisa turun walau tadinya \"demand full\".",
          "Gaji kru: sejak sekitar 24 Desember gaji ikut dihitung di angka per menit. Engineer yang bekerja bisa membuatnya minus.",
          "Contract sedang jalan: compute-nya dipinjam dulu, dan bayarannya datang di akhir.",
          "Boost 2x sudah habis.",
          "Breaker turun atau ruangannya kepanasan, atau kamu baru masuk dan servernya masih menyala satu per satu.",
        ],
        en: [
          "Training is running: half your compute goes into it. Your income only holds if the other half still fills demand. On Gen 8 it can drop even if the HUD said \"demand full\" before.",
          "Crew wages: since about 24 December they count in the per-minute number. Engineers at work can push it below zero.",
          "A contract is running: it borrows compute first, and the pay comes at the end.",
          "Your 2x boost ran out.",
          "A breaker tripped or the room is too hot, or you just joined and the servers are still starting one by one.",
        ],
      },
      foto: [g("cash-card", "Kartu Cash dengan gaji lebih besar dari pendapatan", "A Cash card with wages higher than income")],
    },
    {
      nama: t("Contract di Mail", "Contracts in Mail"),
      id: "Contract menyewakan sebagian compute-mu selama 15 menit, 1 jam, atau 4 jam. Kamu bisa menjalankan 2 sekaligus.",
      en: "A contract rents out part of your compute for 15 minutes, 1 hour or 4 hours. You can run 2 at a time.",
      langkah: {
        id: [
          "Buka Home, lalu Mail. Ada tiga tawaran.",
          "Bandingkan \"Bonus income\" per menitnya. Itu yang kamu dapat di atas pendapatan biasa.",
          "Lewati yang syarat nilainya belum kamu capai, misalnya \"Needs IDEAS 100\".",
          "Tekan Sign, lalu isi slot kedua.",
          "Sesudah selesai, kembali ke Mail untuk mengambil bayarannya.",
        ],
        en: [
          "Open Home, then Mail. There are three offers.",
          "Compare the \"Bonus income\" per minute. That is what you gain on top of your normal income.",
          "Skip the ones that need a score you do not have yet, such as \"Needs IDEAS 100\".",
          "Press Sign, then fill the second slot.",
          "When it is done, go back to Mail to collect the pay.",
        ],
      },
      foto: [g("contract-offer", "Tawaran 15 menit dengan Bonus income +$1.4B", "A 15-minute offer with +$1.4B Bonus income"), g("contract-running", "Contract yang sedang jalan, dengan tombol Drop", "A contract in progress, with the Drop button")],
    },
    {
      nama: t("Kapan contract menguntungkan", "When a contract is worth it"),
      id: "Pemain berbeda pendapat soal contract, dan angkanya menjelaskan kenapa.",
      en: "Players disagree about contracts, and the numbers explain why.",
      butir: {
        id: [
          "Demand sudah penuh dan masih banyak compute menganggur: contract jadi tambahan bersih. Kalau tulisan \"demand full\" hilang sesudah kamu menekan Sign, contract itu ikut mengambil pendapatan biasa. Dua pemain di Small Warehouse mengalaminya.",
          "Demand belum penuh: contract pendek dan yang butuh IDEAS 100 memberi bonus per menit paling besar di tawaran yang kami lihat.",
          "Satu tawaran 4 jam yang kami lihat hanya memberi bonus $17.4M per menit, sedangkan yang 15 menit $99.5M. Pakai yang 4 jam sebelum offline, karena dibayar penuh saat kamu pergi.",
          "Dengan station penuh, bayarannya ikut besar. Di satu layar, contract selama 1 jam meminjam 30% compute dan membayar $489B. Compute yang dipinjam tidak menghasilkan uang selama itu, jadi untungnya lebih kecil.",
          "Contract juga memperlambat training, kata dua pemain.",
          "Contract bisa dihentikan dengan Drop. Kami belum tahu apa yang hilang kalau kamu menekannya.",
        ],
        en: [
          "Demand is full and you have plenty of spare compute: a contract is pure extra. If \"demand full\" disappears after you sign, the contract is also taking normal income. It happened to two players in the Small Warehouse.",
          "Demand is not full: short contracts and those that need IDEAS 100 had the biggest bonus per minute in the offers we saw.",
          "The one 4-hour offer we saw gave a bonus of only $17.4M a minute, against $99.5M for a 15-minute one. Use 4-hour ones before you go offline, because they pay in full while you are away.",
          "With a full station the pay grows too. On one screen, contracts lasting 1 hour borrowed 30% of the compute and paid $489B. The borrowed compute earns nothing meanwhile, so the real gain is smaller.",
          "Contracts also slow down training, two players say.",
          "You can stop a contract with Drop. We do not know yet what you lose if you press it.",
        ],
      },
    },
    {
      nama: t("Sebelum kamu offline", "Before you go offline"),
      id: "AI model-mu menghasilkan 5% selama kamu pergi, paling lama 8 jam. Gaji kru tetap penuh, jadi kamu bisa kembali dengan uang lebih sedikit.",
      en: "Your AI model earns 5% while you are away, for up to 8 hours. Crew wages stay at full price, so you can come back with less money.",
      butir: {
        id: [
          "Isi kedua slot dengan contract 4 jam, karena contract tetap dibayar penuh.",
          "Jangan tinggalkan pekerjaan kru yang panjang kalau uangmu pas-pasan, karena kru yang bekerja digaji penuh. Seorang pemain rugi $21.8B dalam 47 menit karena gaji, dan pemain lain rugi kira-kira $100B selama pergi.",
          "Training, pembangunan, dan pekerjaan kru tetap jalan saat kamu offline.",
          "Pause training kalau selesainya saat kamu tidur dan kamu mengejar grade A.",
          "Hitung paling banyak 8 jam training offline. Seorang pemain mengujinya: sesudah 12 jam pergi, waktunya hanya berkurang 8 jam. Pemain lain yang sering membantu bilang hal yang sama. Dua pemain tidak setuju, tapi tanpa bukti yang jelas.",
        ],
        en: [
          "Fill both slots with 4-hour contracts, because contracts still pay in full.",
          "Do not leave long crew jobs running if money is tight, because working crew are paid in full. One player lost $21.8B in 47 minutes to wages, and another lost about $100B while away.",
          "Training, building and crew work go on while you are offline.",
          "Pause training if it would end while you sleep and you want the A.",
          "Count on 8 hours of offline training at most. One player tested it: after 12 hours away, only 8 hours had come off the timer. Another regular helper says the same. Two players disagree, but without clear proof.",
        ],
      },
      foto: [
        g("away-lost", "Welcome back: rugi $21.8B dalam 47 menit karena gaji", "Welcome back: $21.8B lost in 47 minutes to wages"),
        g("away-earned", "Welcome back tanpa gaji: tetap untung", "Welcome back without wages: still a gain"),
      ],
    },
    {
      nama: t("Memakai kode dan boost 2x", "Using codes and 2x boosts"),
      id: "Masukkan kode di Settings (M), tab GAME. Tiap kode bisa dipakai sekali.",
      en: "Enter codes in Settings (M), under the GAME tab. Each code works once.",
      butir: {
        id: [
          "Boost 2x Cash juga menembus demand cap: $105,000 jadi $210,000 per menit.",
          "Pakai saat rack-mu sudah penuh, supaya yang dikali dua lebih besar.",
          "Waktu boost bisa ditumpuk sampai 3 jam.",
          "Sejak New Year Update, 2x Cash dan 2x Compute tetap dihitung saat kamu pergi. 2x Training yang habis selagi kamu pergi juga tetap dihitung.",
          "Sejak update yang sama, training skip langsung masuk ke training-mu.",
        ],
        en: [
          "A 2x Cash boost goes past the demand cap too: $105,000 becomes $210,000 a minute.",
          "Use it when your racks are full, so there is more to double.",
          "Boost time stacks up to 3 hours.",
          "Since the New Year Update, 2x Cash and 2x Compute count while you are away. A 2x Training boost that runs out while you are away still counts.",
          "Since the same update, training skips go into your run right away.",
        ],
      },
    },
    {
      nama: t("Main bareng teman", "Playing with friends"),
      id: "Semuanya diatur di aplikasi Access. Sampai 4 teman bisa menjalankan satu company bersama.",
      en: "It is all set in the Access app. Up to 4 friends can run one company together.",
      butir: {
        id: [
          "Partner: berbagi Cash, part, dan training denganmu.",
          "Allow: membantu di company-mu. Kalau dia melihat \"hasn't allowed orders\", pemilik company perlu mengizinkannya di Access.",
          "Block: dari namanya, untuk melarang seseorang di company-mu. Kami belum melihat efeknya.",
          "Invite friends: untuk teman yang belum ada di server.",
          "Kode sebaiknya ditukar di company-mu sendiri. Seorang pemain menukarnya saat jadi partner, dan hadiahnya masuk ke temannya.",
        ],
        en: [
          "Partner: shares your cash, parts and training runs.",
          "Allow: helps in your company. If they see \"hasn't allowed orders\", the owner has to allow it in Access.",
          "Block: by its name, it shuts someone out of your company. We have not seen what it does.",
          "Invite friends: for friends who are not in the server yet.",
          "Redeem codes in your own company. One player did it while partnered, and the reward went to their friend.",
        ],
      },
      foto: [g("access", "Tombol Partner, Allow, Block, dan Invite friends di Access", "The Partner, Allow, Block and Invite friends buttons in Access")],
    },
    {
      nama: t("Kembali ke company sendiri", "Getting back to your own company"),
      id: "Tekan ikon rumah di kanan atas, di sebelah Settings. Di YOUR SAVES, pilih save-mu lalu tekan PLAY.",
      en: "Press the house icon at the top right, next to Settings. In YOUR SAVES, pick your save and press PLAY.",
      butir: {
        id: [
          "Ada 3 save dengan progres yang terpisah. Save yang tidak dimainkan tetap menghasilkan, dan pendapatannya tertulis di kartunya.",
          "Tombol DELETE ada di sebelah PLAY, jadi hati-hati menekannya.",
          "Error Code 773 saat pindah ke company teman belum punya solusi yang terbukti. Saran kami: kalau kamu di private server, coba server publik.",
        ],
        en: [
          "There are 3 saves with separate progress. A save you are not playing keeps earning, and its card shows how much.",
          "The DELETE button is right next to PLAY, so be careful.",
          "Error Code 773 when joining a friend's company has no proven fix yet. Our suggestion: if you are on a private server, try a public one.",
        ],
      },
      foto: [g("your-saves", "YOUR SAVES dengan tiga save", "YOUR SAVES with three saves", true)],
    },
    {
      nama: t("Menjual server lama", "Selling old servers"),
      id: "Buka Browser, lalu tab Sell. Matikan node-nya dan cabut kabelnya dulu, karena server yang menyala tidak ikut terjual.",
      en: "Open the Browser, then the Sell tab. Switch the nodes off and pull their cables first, because running servers are not sold.",
      butir: {
        id: [
          "Rack terjual bersama node di dalamnya. Kardus harus dibuka dulu.",
          "Komputer utuh dihargai 75%. Untuk node harganya jauh lebih rendah: di satu layar, Corbel A8 dijual $12.1M padahal barunya $40.3M.",
          "Di Desert Hall, pakai perintah Upgrade dari Technician untuk mengganti server lama. Dia menukar node lama dengan yang baru.",
        ],
        en: [
          "A rack sells together with the nodes in it. Boxes have to be opened first.",
          "A whole computer gives 75% back. Nodes give far less: on one screen a Corbel A8 sold for $12.1M while a new one costs $40.3M.",
          "In the Desert Hall, use the Technician's Upgrade order to replace old servers. They trade the old nodes in for new ones.",
        ],
      },
    },
    {
      nama: t("Yang belum kami ketahui", "What we do not know yet"),
      id: "Belum ada jawabannya di layar game atau obrolan yang kami baca.",
      en: "Neither the game screens nor the chat we read had an answer.",
      butir: {
        id: [
          "Demand cap untuk Gen 1 dan 2.",
          "Cara memakai waktu \"Banked\" di jendela Skip ahead.",
          "Apakah boost 2x harus aktif saat contract ditandatangani atau saat bayarannya diambil.",
        ],
        en: [
          "The demand caps of Gen 1 and 2.",
          "How to spend \"Banked\" time in the Skip ahead window.",
          "Whether a 2x boost has to be active when you sign a contract or when you collect it.",
        ],
      },
    },
  ],
};
