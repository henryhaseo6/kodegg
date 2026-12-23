// Halaman /event/ Kingshot. Bahan utama: halaman event di wiki resminya (kingshotwiki.com/events/<nama>, dibaca 23 Des 2026),
// lalu catatan update resmi di #patch_notes. Yang dari panduan pemain di Discord resminya ditandai di `ket`.
// Beda sumber: catatan update menang atas wiki yang lebih tua (Cesares Fury kini 25 stage, wiki masih 50; Viking Bounty milik Wilson).
// Harga pack dan Transfer Pass tidak ditulis. Tak ada yang diuji di dalam game.
import { jangkar } from "../lib/halaman-game.mjs";

const b = (nama, id, en) => ({ nama: Array.isArray(nama) ? { id: nama[0], en: nama[1] } : nama, id, en });
const ev = (grup, judul, ket, baris, lain = {}) => ({ soal: "event", grup, judul: Array.isArray(judul) ? { id: judul[0], en: judul[1] } : { id: judul, en: judul }, ket: { id: ket[0], en: ket[1] }, baris, ...lain });
const WIKI = ["Dari wiki resminya, dibaca 23 Desember 2026.", "From the official wiki, read on 23 December 2026."];
export const potret = (nama) => `/assets/catatan/kingshot-hero/${jangkar(nama)}.webp`;

export const event = {
  topik: { id: "Jadwal, Poin KvK & Hero Bear Hunt", en: "Schedule, KvK Points & Bear Hunt Heroes" },
  ket: { id: "Jadwal dan syarat tiap event, poin Kingdom of Power, hero untuk Bear Hunt, dan kapan memakai bahan.", en: "When each event runs and who can join, Kingdom of Power points, Bear Hunt heroes and when to spend." },
  jadwal: {
    judul: { id: "Jadwal dan syarat event", en: "Event schedule and requirements" },
    ket: { id: "Semua jam memakai UTC, sama dengan jam di dalam game. Tambah 7 jam untuk WIB. Kingdom yang masih muda belum mendapat semua event ini.", en: "All times are UTC, the same as the in-game clock. Young kingdoms do not get all of these events yet." },
    kolom: { id: ["Event", "Kapan", "Syarat"], en: ["Event", "When", "Requirement"] },
    data: {
      id: [
        ["Kingdom of Power (KvK)", "Tiap 28 hari, perang di hari Sabtu", "Kingdom berumur sekitar 70 hari, Town Center Lv. 16"],
        ["Castle Battle", "Tiap 2 minggu, Sabtu, selama 5 jam", "–"],
        ["Strongest Governor", "Sebulan sekali, 7 hari", "–"],
        ["Hall of Governors", "Tiap 2 minggu, mulai hari ke-6 kingdom", "Kingdom di Gen 1 dan 2"],
        ["Kingdom Transfer", "Minggu sampai Sabtu, berikutnya 3 sampai 9 Januari 2027", "Lebih dari 25 hari sejak transfer terakhir"],
        ["Bear Hunt", "Tiap 2 hari", "Punya Alliance"],
        ["Alliance Championship", "Tiap minggu, daftar Senin 00.00 sampai Rabu 23.00 UTC", "Town Center Lv. 10"],
        ["Swordland Showdown", "Tiap 2 minggu, Minggu", "Terdaftar di salah satu legion"],
        ["Tri-Alliance Clash", "Tiap 4 minggu", "Terdaftar di Alliance"],
        ["Alliance Brawl", "Setelah Kingdom of Power, 6,5 hari", "Alliance 20 besar di kingdom"],
        ["Merchant Empire", "Sebulan sekali, 7 hari", "–"],
        ["Hero Roulette", "Tiap 2 minggu, bersama Strongest Governor atau KvK", "–"],
        ["Hall of Heroes", "Tiap minggu, Minggu sampai Selasa", "–"],
        ["Officer Project", "2 hari, mulai Rabu atau Minggu", "–"],
        ["Armament Competition", "Senin dan Selasa, lalu Jumat dan Sabtu, tiap 2 minggu", "Age of Truegold"],
        ["Champagne Fair", "Sebulan sekali, 2 hari", "Setelah Hall of Governors ke-3"],
        ["Mystic Divination", "Tiap 4 minggu, 2 hari", "–"],
        ["Buccaneer Bounty", "Kira-kira tiap 4 sampai 6 minggu, 7 hari", "–"],
        ["Golden Glaives", "3 hari, bersama Strongest Governor dan KvK", "–"],
        ["Cesares Fury", "Sebulan sekali, 3 hari", "–"],
        ["Eternity's Reach", "Tiap 2 minggu, Selasa, 30 menit", "Daftar paling lambat 15 menit sebelumnya"],
        ["Desert Trial", "Tiap 2 minggu, 3 hari", "Sampai Gen 4, lalu diganti Champion's Way"],
      ],
      en: [
        ["Kingdom of Power (KvK)", "Every 28 days, with the battle on a Saturday", "Kingdom about 70 days old, Town Center Lv. 16"],
        ["Castle Battle", "Every 2 weeks on Saturday, for 5 hours", "–"],
        ["Strongest Governor", "Once a month, 7 days", "–"],
        ["Hall of Governors", "Every 2 weeks, from day 6 of the kingdom", "Kingdoms in Gen 1 and 2"],
        ["Kingdom Transfer", "Sunday to Saturday, next on 3 to 9 January 2027", "More than 25 days since your last transfer"],
        ["Bear Hunt", "Every 2 days", "An Alliance"],
        ["Alliance Championship", "Every week, sign up Monday 00:00 to Wednesday 23:00 UTC", "Town Center Lv. 10"],
        ["Swordland Showdown", "Every 2 weeks on Sunday", "Signed up in one of the legions"],
        ["Tri-Alliance Clash", "Every 4 weeks", "Signed up with an Alliance"],
        ["Alliance Brawl", "After Kingdom of Power, 6.5 days", "Top 20 Alliance in the kingdom"],
        ["Merchant Empire", "Once a month, 7 days", "–"],
        ["Hero Roulette", "Every 2 weeks, with Strongest Governor or KvK", "–"],
        ["Hall of Heroes", "Every week, Sunday to Tuesday", "–"],
        ["Officer Project", "2 days, starting on Wednesday or Sunday", "–"],
        ["Armament Competition", "Monday and Tuesday, then Friday and Saturday, every 2 weeks", "Age of Truegold"],
        ["Champagne Fair", "Once a month, 2 days", "After the 3rd Hall of Governors"],
        ["Mystic Divination", "Every 4 weeks, 2 days", "–"],
        ["Buccaneer Bounty", "Roughly every 4 to 6 weeks, 7 days", "–"],
        ["Golden Glaives", "3 days, with Strongest Governor and KvK", "–"],
        ["Cesares Fury", "Once a month, 3 days", "–"],
        ["Eternity's Reach", "Every 2 weeks on Tuesday, 30 minutes", "Register at least 15 minutes before"],
        ["Desert Trial", "Every 2 weeks, 3 days", "Until Gen 4, then Champion's Way replaces it"],
      ],
    },
  },
  kelompok: [
    { kunci: "kingdom", judul: { id: "Event antar-kingdom", en: "Kingdom events" } },
    { kunci: "alliance", judul: { id: "Event Alliance", en: "Alliance events" } },
    { kunci: "hadiah", judul: { id: "Event hadiah dan shard", en: "Reward and shard events" } },
    { kunci: "mode", judul: { id: "Mode sendiri", en: "Solo modes" } },
  ],
  sumber: {
    url: "https://kingshotwiki.com/events/",
    id: ["Daftar event lengkap beserta gambar hadiahnya ada di", "wiki resmi Kingshot", "."],
    en: ["The full list of events, with pictures of the rewards, is on the", "official Kingshot wiki", "."],
  },
};

export const ANGKA_EVENT = [
  // ---- antar-kingdom ----
  ev("kingdom", ["Kingdom of Power: fase persiapan", "Kingdom of Power: preparation"], WIKI, [
    b(["Lawan", "Matchmaking"], "Dipilih dari total Power 100 pemain aktif teratas, dan hanya antar-kingdom dengan generasi hero yang sama.", "Based on the total Power of the top 100 active players, and only between kingdoms of the same hero generation."),
    b(["Peti harian", "Daily chests"], "Ada tiga peti pribadi tiap hari, di 30.000, 100.000, dan 200.000 poin. Mencapai 200.000 juga memberi 1 State Medal.", "There are three personal chests a day, at 30,000, 100,000 and 200,000 points. Reaching 200,000 also earns 1 State Medal."),
    b("State Medal", "5 dari hari persiapan dan 1 dari ikut perang kastel. Medal ke-6 membuka hadiah terbaik, jadi pemain lemah pun sebaiknya ikut.", "5 come from the preparation days and 1 from joining the castle battle. The 6th unlocks the best prizes, so weaker players should join too."),
    b("Duel of the Elites", "150 pemain dengan Power tertinggi di tiap kingdom dibagi ke 10 grup. Juara 1 tiap grup memberi bonus poin untuk kingdom di hari berikutnya.", "The top 150 players by Power in each kingdom are split into 10 groups. The number 1 of each group earns a point bonus for the kingdom on the next day."),
    b(["Kalau menang persiapan", "If you win preparation"], "Kingdom-mu yang menyerang. Kastelmu sendiri aman, dan kecepatan Healing naik 15%.", "Your kingdom becomes the attacker. Your own castle is safe, and healing speed goes up by 15%."),
    b(["Sebelum memakai bahan", "Before you spend"], "Aktifkan skill Gray Wolf, dekrit Double Time, dan jabatan kastel yang cocok. Chief Minister untuk hari bangunan dan riset, Noble Advisor untuk hari pasukan.", "Turn on the Gray Wolf skill, the Double Time decree and the right castle position. Chief Minister suits the construction and research days, Noble Advisor the troop day."),
  ], {
    pendek: { id: "Kingdom of Power (KvK)", en: "Kingdom of Power (KvK)" },
    tabel: {
      judul: { id: "Poin persiapan KvK per hari", en: "KvK preparation points by day" },
      ket: { id: "Hari 1 = Senin. Hari 5 berjalan sampai Sabtu 10.00 UTC. Gathering hanya memberi sedikit poin, dan berburu beast tidak memberi poin.", en: "Day 1 is Monday. Day 5 runs until Saturday 10:00 UTC. Gathering gives very few points and hunting beasts gives none." },
      kolom: { id: ["Yang dipakai", "Poin", "Hari"], en: ["What you use", "Points", "Day"] },
      data: {
        id: [
          ["1 Tempered Truegold untuk bangunan", "30.000", "1"], ["1 Truegold untuk bangunan", "2.000", "1, 2, 5"], ["1 Intel Mission", "6.000", "1, 3, 5"], ["Speedup 1 menit", "30", "1"], ["Skor Governor Charm +1", "70", "1"],
          ["1 putaran Hero Roulette", "8.000", "2, 3"], ["1 Master Emblem", "6.000", "2"], ["1 Mythic Shard", "3.040", "2"], ["1 Epic Shard", "1.220", "2"], ["1 Rare Shard", "350", "2"],
          ["1 Advanced Taming Mark", "15.000", "3, 5"], ["1 Common Taming Mark", "1.150", "3"], ["Pet advancement +1", "50", "3"],
          ["1 Mithril", "40.000", "4, 5"], ["1 Widget", "8.000", "4, 5"], ["1 Forgehammer", "4.000", "4, 5"], ["Melatih 1 pasukan", "3 sampai 75", "4"], ["Skor Governor Gear +1", "36", "5"],
        ],
        en: [
          ["1 Tempered Truegold on a building", "30,000", "1"], ["1 Truegold on a building", "2,000", "1, 2, 5"], ["1 Intel Mission", "6,000", "1, 3, 5"], ["1 minute of speedup", "30", "1"], ["Governor Charm score +1", "70", "1"],
          ["1 Hero Roulette spin", "8,000", "2, 3"], ["1 Master Emblem", "6,000", "2"], ["1 Mythic Shard", "3,040", "2"], ["1 Epic Shard", "1,220", "2"], ["1 Rare Shard", "350", "2"],
          ["1 Advanced Taming Mark", "15,000", "3, 5"], ["1 Common Taming Mark", "1,150", "3"], ["Pet advancement +1", "50", "3"],
          ["1 Mithril", "40,000", "4, 5"], ["1 Widget", "8,000", "4, 5"], ["1 Forgehammer", "4,000", "4, 5"], ["Train 1 troop", "3 to 75", "4"], ["Governor Gear score +1", "36", "5"],
        ],
      },
    },
  }),
  ev("kingdom", ["Kingdom of Power: hari perang", "Kingdom of Power: battle day"], WIKI, [
    b(["Jam perang", "Battle hours"], "Perang berjalan Sabtu 10.00 sampai 22.00 UTC. Perebutan kastel 12.00 sampai 17.00 UTC.", "The battle runs on Saturday from 10:00 to 22:00 UTC. The castle fight is from 12:00 to 17:00 UTC."),
    b(["Cara menang", "How to win"], "Tahan kastel 2,5 jam tanpa putus. Kalau tidak ada yang bisa, yang menang adalah total waktu terlama. Waktunya dihitung per Alliance, bukan per kingdom.", "Hold the castle for 2.5 hours in a row. If nobody does, the longest total time wins. Time is counted per Alliance, not per kingdom."),
    b("Turret", "Tiap Turret menambah Lethality pasukan di dalam kastel: 8% untuk satu, 12% untuk dua, 15% untuk tiga, dan 20% untuk keempatnya.", "Turrets add Lethality to your squads in the castle: 8% for one, 12% for two, 15% for three and 20% for all four."),
    b(["Siapa yang bisa diserang", "Who you can attack"], "Hanya pemain dengan selisih Town Center paling banyak 3 level. Di rally, yang dihitung level pemimpinnya.", "Only players within 3 Town Center levels of yours. In a rally, the leader's level counts."),
    b("Field Triage", "Pemulihan dasarnya 30%. Tiap pemain membagikan 20 Rescue Order dan bisa menerima sampai 50, masing-masing 1%. Medical Satchel menambah 10%, jadi paling tinggi 90%.", "Base recovery is 30%. Each player hands out 20 Rescue Orders and can receive up to 50, worth 1% each. Medical Satchels add 10%, for a maximum of 90%."),
    b(["Pasukan yang gugur di kastel", "Troops lost at the castle"], "Masuk Enlistment Office, dan 70% bisa dipulihkan dengan Loyalty Points.", "They go to the Enlistment Office, where 70% can be recovered with Loyalty Points."),
    b(["Infirmary penuh", "Full Infirmary"], "Kalau Infirmary penuh, korban baru langsung mati. Sembuhkan sedikit demi sedikit sambil minta bantuan Alliance.", "When your Infirmary is full, new casualties die for good. Heal in small batches and ask your Alliance for help."),
  ]),
  ev("kingdom", "Castle Battle", ["Dari wiki resminya. Tim hero di tabelnya saran pemain untuk rally, dan bisa berubah saat generasi baru datang.", "From the official wiki. The hero teams in the table are player advice for rallies and can change with new generations."], [
    b(["Yang pertama", "The first one"], "Dalam 54 hari pertama kingdom, lalu tiap 2 minggu di hari Sabtu.", "Within the first 54 days of the kingdom, then every 2 weeks on Saturday."),
    b(["Cara menang", "How to win"], "Kuasai kastel selama total 2,5 jam, atau punya total waktu terlama saat event 5 jam itu selesai.", "Hold the castle for 2.5 hours in total, or have the longest total time when the 5-hour event ends."),
    b(["Hadiah utama", "Main prize"], "Alliance pemenang menunjuk King, yang membuka bonus untuk seluruh kingdom.", "The winning Alliance appoints the King, which unlocks bonuses for the whole kingdom."),
    b(["Ikut tetap berguna", "Joining still pays"], "Event ini sumber bahan Charm yang rutin, walau Alliance-mu tidak merebut kastelnya.", "The event is a steady source of Charm materials, even if your Alliance never takes the castle."),
  ], {
    tabel: {
      judul: { id: "Tim rally dan garrison menurut generasi", en: "Rally and garrison teams by generation" },
      ket: { id: "Di Gen 6, Triton bisa menggantikan Amadeus kalau heronya belum kuat. Di Gen 5 dan 6, Thrud bisa menggantikan Petra kalau formasinya memakai Cavalry.", en: "In Gen 6, Triton can stand in for Amadeus if yours is weak. In Gen 5 and 6, Thrud can replace Petra when your formation uses Cavalry." },
      kolom: { id: ["Gen", "Menyerang", "Bertahan"], en: ["Gen", "Attack", "Defense"] },
      ikon: { url: potret, kolom: [1, 2] },
      data: [
        ["3", "Amadeus, Petra, Marlin", "Eric, Jaeger, Hilde"],
        ["4", "Amadeus, Petra, Rosa", "Alcar, Jaeger, Margot"],
        ["5", "Amadeus, Petra, Rosa", "Long Fei, Jaeger, Margot"],
        ["6", "Amadeus, Petra, Yang", "Triton, Jaeger, Sophia"],
        ["7", "Amadeus, Ava, Wee & Woo", "Charles, Jaeger, Sophia"],
      ],
    },
  }),
  ev("kingdom", "Kingdom Transfer", ["Dari wiki resminya dan pengumuman jadwal developer.", "From the official wiki and the developer's schedule announcements."], [
    b(["Transfer berikutnya", "Next transfer"], "3 sampai 9 Januari 2027. Daftar grup kingdom biasanya keluar 2 atau 3 hari sebelumnya di Discord resminya.", "3 to 9 January 2027. The list of kingdom groups usually comes out 2 or 3 days earlier on the official Discord."),
    b(["Tiga fase", "Three phases"], "Pre-Transfer dari Minggu sampai Selasa, Invitational di Rabu dan Kamis, lalu Open Transfer di Jumat dan Sabtu.", "Pre-Transfer from Sunday to Tuesday, Invitational on Wednesday and Thursday, then Open Transfer on Friday and Saturday."),
    b(["Syarat pindah", "Requirements"], "Keluar dari Alliance, semua pasukan ada di kota, Power di bawah batas kingdom tujuan, dan kurang dari 4 karakter di sana.", "Leave your Alliance, bring all troops home, stay under the target kingdom's Power cap, and have fewer than 4 characters there."),
    b("Transfer Pass", "Butuh 1 sampai 50, tergantung Power dan grup kingdom-mu.", "You need 1 to 50, depending on your Power and kingdom group."),
    b("Leading Kingdom", "20 undangan ditambah 10 tempat terbuka.", "20 invites plus 10 open spots."),
    b("Ordinary Kingdom", "35 undangan biasa, 3 undangan khusus untuk pemain di atas batas Power, dan 20 tempat terbuka.", "35 normal invites, 3 special invites for players above the Power cap, and 20 open spots."),
    b(["Yang hilang", "What you lose"], "Skor Arena kembali ke 1.000, semua Group Chat keluar, dan resource di atas kapasitas Storehouse hangus.", "Your Arena score goes back to 1,000, you leave all Group Chats, and resources above your Storehouse capacity are lost."),
  ]),
  ev("kingdom", "Strongest Governor & Hall of Governors", WIKI, [
    b("Strongest Governor", "Berjalan 7 hari dan melawan pemain dari kingdom lain. Urutannya: bangunan, hero, skill, pasukan, skill, pasukan, lalu hero dan gathering.", "Runs for 7 days against players from other kingdoms. The order is construction, heroes, skills, troops, skills, troops, then heroes and gathering."),
    b(["Hadiah harian", "Daily rewards"], "Ada 5 tingkat poin tiap hari, ditambah sampai 2 Challenge Medal dari misi.", "There are 5 point tiers a day, plus up to 2 Challenge Medals from tasks."),
    b("Hall of Governors", "Versi untuk kingdom muda. Tiga event pertama untuk Amadeus, dan shard-nya hanya untuk 10 besar.", "The version for young kingdoms. The first three events feature Amadeus, and only the top 10 get his shards."),
    b(["Event ke-4 dan ke-5", "The 4th and 5th event"], "Hadiahnya shard Hilde untuk 100 besar.", "They give Hilde shards to the top 100."),
  ]),
  // ---- Alliance ----
  ev("alliance", "Bear Hunt", ["Aturannya dari wiki dan catatan update resmi. Pilihan hero dan rasionya saran pemain di wiki itu.", "The rules come from the wiki and official patch notes. Hero picks and ratios are player advice on that wiki."], [
    b(["Dua trap", "Two traps"], "Ada dua supaya anggota beda jam bisa ikut. Kamu cuma bisa ikut satu, lalu menunggu sampai 00.00 UTC di hari ke-2.", "There are two so members in different time zones can join. You can only join one, then you wait until 00:00 UTC on the 2nd day."),
    b(["Trap Lv. 5", "Trap at Lv. 5"], "Naikkan dengan Explosive Arrowheads. Di level itu seluruh Alliance dapat Attack +25%.", "Upgrade it with Explosive Arrowheads. At that level the whole Alliance gets +25% Attack."),
    b(["Rasio saat memimpin rally", "Ratio when leading"], "10% Infantry, 10% Cavalry, 80% Archer.", "10% Infantry, 10% Cavalry, 80% Archers."),
    b(["Rasio saat ikut rally", "Ratio when joining"], "20% Infantry, 30% Cavalry, 50% Archer. Kalau pasukanmu sudah banyak, pakai 10/10/80 juga.", "20% Infantry, 30% Cavalry, 50% Archers. Once you have a large army, use 10/10/80 here too."),
    b(["Hero terbaik untuk ikut rally", "Best heroes for joining"], "Amadeus, Chenko, Amane, Yeonwoo, Margot, atau Vivian di slot pertama. Hanya skill Expedition pertama hero itu yang ikut dihitung.", "Amadeus, Chenko, Amane, Yeonwoo, Margot or Vivian in the first slot. Only that hero's first Expedition skill counts."),
    b(["Kalau heronya tidak cocok", "If you have none of them"], "Kirim pasukan tanpa hero. Skill bertahan malah memakai jatah skill rally.", "Send troops without a hero. A defensive skill would only take up a rally skill slot."),
    b(["Trap terjadwal", "Scheduled trap"], "Sejak update 4 Maret 2026, trap berikutnya bisa mulai sendiri setelah cooldown selesai.", "Since the 4 March 2026 update, the next trap can start by itself once the cooldown ends."),
  ], {
    tabel: {
      judul: { id: "Hero untuk memimpin rally Bear Hunt", en: "Heroes for leading Bear Hunt rallies" },
      ket: { id: "Saran pemain di wiki resminya. Urutan heronya tidak berpengaruh, karena semua skill pemimpin rally aktif.", en: "Player advice on the official wiki. The order of the heroes does not matter, because all of the leader's skills are active." },
      kolom: { id: ["Gen", "Tanpa Amadeus", "Dengan Amadeus"], en: ["Gen", "Without Amadeus", "With Amadeus"] },
      ikon: { url: potret, kolom: [1, 2] },
      data: [
        ["1", "Howard, Jabel, Quinn", "Amadeus, Jabel, Saul"],
        ["2", "Zoe, Jabel, Quinn", "Amadeus, Hilde, Marlin"],
        ["3", "Zoe, Petra, Quinn", "Amadeus, Petra, Marlin"],
        ["4 & 5", "Zoe, Petra, Rosa", "Amadeus, Petra, Rosa"],
        ["6", "Zoe, Petra, Rosa", "Amadeus, Petra, Yang"],
      ],
    },
  }),
  ev("alliance", "Viking Vengeance", WIKI, [
    b(["20 stage", "20 stages"], "Viking menyerang kota semua anggota. Kota yang gagal bertahan 2 kali tidak diserang lagi.", "Vikings attack the towns of all members. A town that fails 2 times is no longer targeted."),
    b(["Stage khusus", "Special stages"], "Stage 7, 14, dan 17 hanya menyerang anggota yang online. Stage 10 dan 20 menyerang HQ Alliance.", "Stages 7, 14 and 17 only hit members who are online. Stages 10 and 20 hit the Alliance HQ."),
    b(["Sumber poin", "Where points come from"], "Dari musuh yang dibunuh pasukanmu di kota anggota lain, dan yang dibunuh anggota lain di kotamu.", "From enemies your troops kill in other members' towns, and those other members kill in yours."),
    b(["Kosongkan kotamu", "Empty your town"], "Tukar pasukan dengan anggota lain. Pasukan sendiri yang tertinggal mengurangi poin anggota yang membantu.", "Swap troops with other members. Your own troops left at home take points away from those helping you."),
    b(["Jangan Healing terlalu cepat", "Do not heal too early"], "Pasukan yang sembuh kembali ke kotamu dan mengurangi poin anggota yang membantu. Waktu yang aman hanya setelah stage 9, sebelum HQ diserang.", "Healed troops return to your town and take points away from those helping you. The safe moment is after stage 9, before the HQ is attacked."),
  ]),
  ev("alliance", "Swordland Showdown", WIKI, [
    b(["Peserta", "Players"], "Dua legion per Alliance, masing-masing 30 pemain dan 10 cadangan. Cadangan bisa masuk setelah 3 menit kalau ada tempat kosong.", "Two legions per Alliance, each with 30 players and 10 substitutes. Substitutes can enter after 3 minutes if there is room."),
    b(["Legion 1 lebih penting", "Legion 1 matters most"], "Hasilnya menentukan hadiah semua anggota, jadi isi dengan pemain terkuat dan paling aktif.", "Its result decides the rewards for all members, so fill it with your strongest and most active players."),
    b(["Merebut bangunan", "Taking buildings"], "Butuh 3 menit sampai dikuasai penuh. Bell Tower mempersingkat waktunya.", "It takes 3 minutes to gain full control. The Bell Tower shortens that."),
    b(["Poin yang bisa direbut", "Points you can steal"], "50% poin Alliance tersimpan di bangunannya, dan jatuh saat bangunan itu direbut. Ambil sebelum lawan.", "50% of the Alliance points stay in the building and drop when it changes hands. Pick them up before the enemy does."),
    b(["Bangunan bernilai tinggi", "Most valuable buildings"], "Swordshrine paling tinggi, lalu Sanctum, lalu Abbey.", "The Swordshrine is worth the most, then the Sanctum, then the Abbeys."),
    b(["Healing gratis", "Free healing"], "Sejak 28 Oktober 2025 ada Healing Speedup 1 jam gratis yang terisi lagi seiring waktu.", "Since 28 October 2025 you get free 1-hour Healing Speedups that refill over time."),
  ]),
  ev("alliance", "Tri-Alliance Clash", WIKI, [
    b(["Peserta", "Players"], "Tiga Alliance bertemu di satu medan. Tiap legion berisi 30 pemain dan 10 cadangan, dan tiap pemain membawa 3 squad.", "Three Alliances meet on one battlefield. Each legion has 30 players and 10 substitutes, and every player brings 3 squads."),
    b(["Empat fase", "Four phases"], "Persiapan 3 menit, perebutan bangunan 17 menit, garrison 20 menit, lalu Temple of Tides 20 menit.", "3 minutes of preparation, 17 minutes of capturing, 20 minutes of garrisons, then 20 minutes for the Temple of Tides."),
    b("Temple of Tides", "Memberi 1.800 poin per menit dan biasanya menentukan pemenangnya.", "Gives 1,800 points per minute and usually decides the winner."),
    b(["Melewati bangunan", "Skipping a building"], "Butuh 5 squad untuk melewati satu bangunan.", "It takes 5 squads to get past a building."),
    b(["Jangan keluar Alliance", "Do not leave your Alliance"], "Anggota tidak bisa keluar dari Alliance setelah masuk medan.", "Members cannot leave the Alliance after entering the battlefield."),
  ]),
  ev("alliance", "Alliance Championship", WIKI, [
    b(["Pendaftaran", "Sign-up"], "Tiga lane, masing-masing 20 pemain. Alliance butuh paling sedikit 10 peserta.", "Three lanes with 20 players each. The Alliance needs at least 10 participants."),
    b(["Stat dibekukan", "Stats are locked in"], "Pendaftaran menyimpan stat saat itu, termasuk skill pet yang sedang aktif. Daftar saat bonusmu menyala, dan jangan perbarui setelah bonusnya habis.", "Signing up saves your current stats, including active pet skills. Register while your buffs are on, and do not update after they run out."),
    b(["Pertarungan", "Battles"], "Sampai 5 ronde melawan 5 Alliance lain, dan semuanya berjalan sendiri. Satu march paling banyak bertarung 2 kali per ronde.", "Up to 5 rounds against 5 other Alliances, all played automatically. One march fights at most 2 times per round."),
    b(["Cukup menang dua lane", "Winning two lanes is enough"], "Taruh 40 pemain terkuat di 2 lane, dan lepaskan lane ketiga.", "Put your 40 strongest players in 2 lanes and give up the third."),
    b(["Persiapan antar-ronde", "Between rounds"], "Ada 11 jam sebelum tiap ronde untuk melihat susunan lawan di ronde sebelumnya.", "There are 11 hours before each round to look at how the enemy lined up last time."),
  ]),
  ev("alliance", "Alliance Brawl & Merchant Empire", WIKI, [
    b("Alliance Brawl", "Lawan Alliance dari kingdom lain selama 6,5 hari. Total ada 13 horn, dan 7 horn cukup untuk menang.", "Your Alliance faces one from another kingdom for 6.5 days. There are 13 horns in total, and 7 are enough to win."),
    b(["Hari terakhir", "The last day"], "Berjalan 36 jam dan bernilai 4 horn, jadi simpan bahan untuk hari ini.", "It lasts 36 hours and is worth 4 horns, so save some materials for it."),
    b("Merchant Empire", "Kawal caravan selama 6 hari. Di hari ke-7 kamu masih bisa menyerang caravan lawan selama 4 jam.", "Escort caravans for 6 days. On day 7 you can still raid enemy caravans for 4 hours."),
    b(["Mengganti caravan", "Refreshing caravans"], "Tiap caravan dapat 1 refresh gratis. Refresh ke-6 pasti memberi caravan Mythic.", "Each caravan gets 1 free refresh. Every 6th refresh is guaranteed to be a Mythic caravan."),
  ]),
  ev("alliance", "Alliance Mobilization", ["Dari wiki resminya. Angka 200 poin itu saran pemain.", "From the official wiki. The 200-point rule is player advice."], [
    b(["Misi eksklusif", "Exclusive missions"], "Ada 2 misi milikmu sendiri dengan bonus 120% sampai 200%, dan bisa diganti berkali-kali setelah jeda.", "You have 2 missions of your own with a bonus of 120% to 200%, and you can refresh them again and again after a cooldown."),
    b(["Batas harian", "Daily limit"], "Misi eksklusif bisa diselesaikan 4 kali sehari.", "You can finish 4 exclusive missions a day."),
    b("Custom Mission Voucher", "2 gratis per event dari Alliance Monuments. Yang pertama bisa memilih misi 200%, sisanya 120%.", "2 free ones per event from the Alliance Monuments. The first can pick a 200% mission, the rest are 120%."),
    b(["Saran pemain", "Player tip"], "Ambil misi bernilai 200 poin ke atas, dan seimbangkan misi yang memakai dan yang mengumpulkan resource.", "Pick missions worth 200 points or more, and balance those that spend resources with those that collect them."),
  ]),
  // ---- hadiah ----
  ev("hadiah", "Hero Roulette", WIKI, [
    b(["Hero yang tampil", "Featured hero"], "Satu Mythic dari generasi sekarang. Urutannya bergantian: Archer, Infantry, lalu Cavalry.", "One Mythic hero of the current generation. The class rotates: Archer, Infantry, then Cavalry."),
    b(["Biaya putaran", "Cost per spin"], "1 Lucky Chip, setara 1.500 Gems. Putar 10 kali sekaligus hanya memakai 9 chip.", "1 Lucky Chip, worth 1,500 Gems. Spinning 10 times at once only costs 9 chips."),
    b(["Hadiah pasti di 5 dan 15 putaran", "Guaranteed at 5 and 15 spins"], "5 dan 10 Mythic Shard.", "5 and 10 Mythic Shards."),
    b(["Hadiah pasti di 35 dan 70 putaran", "Guaranteed at 35 and 70 spins"], "20 dan 30 Mythic Shard.", "20 and 30 Mythic Shards."),
    b(["Hadiah pasti di 120 putaran", "Guaranteed at 120 spins"], "50 Mythic Shard. Total dari semua tahap 115.", "50 Mythic Shards. All milestones add up to 115."),
    b(["Kapan memutar", "When to spin"], "Di hari yang memberi poin untuk Strongest Governor atau Kingdom of Power. Di KvK, itu hari ke-2 dan ke-3.", "On the days that score for Strongest Governor or Kingdom of Power. In KvK, those are days 2 and 3."),
  ]),
  ev("hadiah", "Hall of Heroes & Champagne Fair", WIKI, [
    b("Hall of Heroes", "Tukar Mark of Valor dengan shard dan widget hero generasi lama. Satu Mark harganya 150 Gems.", "Trade Marks of Valor for shards and widgets of older heroes. One Mark costs 150 Gems."),
    b(["Batas Mark", "Mark limit"], "Paling banyak 100 per event dengan Gems, termasuk 1 yang gratis. Mark tidak hangus, tetapi tiap generasi punya Mark sendiri.", "At most 100 per event with Gems, including 1 free. Marks never expire, but every generation has its own."),
    b("Champagne Fair", "Tukar shard, widget, dan buku skill yang tidak terpakai dengan Fair Voucher.", "Turn spare shards, widgets and skill books into Fair Vouchers."),
    b(["Nilai tukar", "Exchange rates"], "Epic Shard 10 dan Rare Shard 6. Buku skill Epic 4 dan Rare 2. Mythic Shard sisa 100 sampai 300, tergantung generasi.", "Epic Shards give 10 and Rare Shards 6. Epic skill books give 4 and Rare ones 2. Spare Mythic Shards give 100 to 300, depending on the generation."),
    b(["Simpan voucher", "Save your vouchers"], "Fair Voucher tidak pernah hangus. Tunggu Mithril, Forgehammer, bahan pet, atau widget, dan lewati resource biasa.", "Fair Vouchers never expire. Wait for Mithril, Forgehammers, pet materials or widgets, and skip plain resources."),
  ]),
  ev("hadiah", "Officer Project & Armament Competition", WIKI, [
    b("Officer Project", "Tipe A mulai Rabu, untuk Charm dan pasukan. Tipe B mulai Minggu, untuk Governor Gear dan shard hero.", "Type A starts on Wednesday and covers Charms and troops. Type B starts on Sunday and covers Governor Gear and hero shards."),
    b("Armament Competition", "Tipe 1 di Senin dan Selasa, dengan Artisan's Vision di hadiah terakhirnya. Tipe 2 di Jumat dan Sabtu, dengan Truegold.", "Type 1 runs on Monday and Tuesday and ends with Artisan's Vision. Type 2 runs on Friday and Saturday and ends with Truegold."),
    b(["Hemat bahan", "Save materials"], "Pakai bahan yang sama saat event ini berbarengan dengan Alliance Brawl atau Alliance Mobilization, supaya satu bahan dihitung di beberapa event.", "Spend when these overlap with Alliance Brawl or Alliance Mobilization, so one item counts for several events."),
    b(["Jangan kejar peringkat", "Skip the leaderboard"], "Wiki-nya menyarankan cukup sampai hadiah tahap terakhir, kecuali kamu memang punya banyak bahan.", "The wiki suggests stopping at the last milestone unless you have plenty of materials."),
  ], {
    tabel: {
      judul: { id: "Poin Officer Project dan Armament Competition", en: "Officer Project and Armament Competition points" },
      ket: { id: "Tanda – berarti tidak ada di daftar misinya. Shard serbaguna juga dihitung.", en: "A – means it is not on the mission list. General shards count as well." },
      kolom: { id: ["Yang dipakai", "Officer Project", "Armament Competition"], en: ["What you use", "Officer Project", "Armament Competition"] },
      data: {
        id: [
          ["1 Mithril", "60.000 (A)", "8.000 (2)"], ["1 Widget", "12.000 (A, B)", "1.600 (2)"], ["1 Forgehammer", "6.000 (A, B)", "800 (2)"],
          ["1 Mythic Shard", "3.040 (B)", "125 (1)"], ["1 Epic Shard", "1.220 (B)", "50 (1)"], ["1 Rare Shard", "350 (B)", "15 (1)"],
          ["Skor Governor Gear +1", "70 (B)", "3 (1, 2)"], ["Skor Governor Charm +1", "70 (A)", "–"], ["1 Truegold untuk bangunan", "–", "100 (1, 2)"], ["1 Tempered Truegold untuk bangunan", "–", "1.500 (1, 2)"], ["1 Truegold Dust untuk riset", "–", "50 (1, 2)"], ["Speedup 1 menit", "–", "1 (1, 2)"],
          ["Melatih 1 pasukan Lv. 11", "37 (A)", "–"], ["Melatih 1 pasukan Lv. 10", "30 (A)", "–"], ["Melatih 1 pasukan Lv. 8", "17 (A)", "–"],
        ],
        en: [
          ["1 Mithril", "60,000 (A)", "8,000 (2)"], ["1 Widget", "12,000 (A, B)", "1,600 (2)"], ["1 Forgehammer", "6,000 (A, B)", "800 (2)"],
          ["1 Mythic Shard", "3,040 (B)", "125 (1)"], ["1 Epic Shard", "1,220 (B)", "50 (1)"], ["1 Rare Shard", "350 (B)", "15 (1)"],
          ["Governor Gear score +1", "70 (B)", "3 (1, 2)"], ["Governor Charm score +1", "70 (A)", "–"], ["1 Truegold on a building", "–", "100 (1, 2)"], ["1 Tempered Truegold on a building", "–", "1,500 (1, 2)"], ["1 Truegold Dust on research", "–", "50 (1, 2)"], ["1 minute of speedup", "–", "1 (1, 2)"],
          ["Train 1 Lv. 11 troop", "37 (A)", "–"], ["Train 1 Lv. 10 troop", "30 (A)", "–"], ["Train 1 Lv. 8 troop", "17 (A)", "–"],
        ],
      },
    },
  }),
  ev("hadiah", "Mystic Divination", WIKI, [
    b(["Cara main", "How it works"], "Pilih satu wish reward, lalu balik kartu satu per satu dari 10 kartu sampai ketemu.", "Pick one wish reward, then flip cards one by one out of 10 until you find it."),
    b(["Biaya membalik", "Cost to flip"], "1, 2, 3, 4, 6, 8, 12, 15, 20, lalu 25 Fortune Token. Totalnya 96 untuk semua kartu.", "1, 2, 3, 4, 6, 8, 12, 15, 20, then 25 Fortune Tokens. All cards together cost 96."),
    b(["Token gratis", "Free tokens"], "1 gratis tiap hari event dan 22 dari misi harian. Sisanya tidak hangus, jadi bisa ditabung.", "1 free on each event day and 22 from daily missions. Leftovers stay in your Backpack, so you can save them."),
    b(["Saran pemain", "Player tip"], "Balik 4 kartu dengan 10 token, lalu reset kalau kartu lainnya biasa saja. Lanjutkan kalau ada hadiah besar.", "Flip 4 cards for 10 tokens, then reset if the other cards are ordinary. Keep going if something big is on the table."),
  ]),
  ev("hadiah", "Buccaneer Bounty & Golden Glaives", WIKI, [
    b("Buccaneer Bounty", "Tiap peti butuh 60 Corsair Key, apa pun warnanya. Peti merah dan emas paling bagus.", "Every chest costs 60 Corsair Keys, whatever its color. The red and gold ones are the best."),
    b(["Kunci harian", "Daily keys"], "4 misi harian masing-masing memberi 30 kunci: login, memakai Speedup 1.000 menit, mengalahkan 10 beast, dan 2 kali Epic Recruitment.", "4 daily missions give 30 keys each: logging in, using 1,000 minutes of speedups, defeating 10 beasts, and 2 Epic Recruitments."),
    b(["Refresh peti", "Refreshing chests"], "3 kali gratis sehari dan tidak menumpuk. Setelah itu 90 kunci per refresh.", "3 free a day, and they do not stack. After that each one costs 90 keys."),
    b("Golden Glaives", "Kumpulkan batu dari Intel Mission: 1 dari misi biasa dan 10 dari misi Golden Glaives. Tukar sebelum hari ke-3 selesai.", "Collect stones from Intel Missions: 1 from a normal mission and 10 from a Golden Glaives one. Exchange them before day 3 ends."),
  ]),
  // ---- mode sendiri ----
  ev("mode", "Cesares Fury", ["Dari wiki resminya. Jumlah stage-nya mengikuti update 24 Agustus 2026.", "From the official wiki. The number of stages follows the 24 August 2026 update."], [
    b(["Jumlah stage", "Number of stages"], "Sekarang 25 per tingkat kesulitan, dulu 50. Menamatkannya membuka tingkat berikutnya bulan depan.", "Now 25 per difficulty, down from 50. Clearing them all unlocks the next difficulty a month later."),
    b(["Tingkat kesulitan", "Difficulties"], "Easy, Normal, Hard, Nightmare, dan Insane. Pilihannya tidak bisa diganti sampai event berikutnya.", "Easy, Normal, Hard, Nightmare and Insane. You cannot change your choice until the next event."),
    b("Stamina", "15 untuk mencari Rebel, lalu 10 untuk menyerang. Dengan Diana cukup 8.", "15 to find a Rebel, then 10 to attack. With Diana it is 8."),
    b("Cesares Accord", "5 per event untuk minta anggota Alliance mengalahkan Rebel, dan bisa dapat 5 lagi dengan membantu orang lain. Simpan untuk stage yang berat.", "5 per event to have your Alliance beat a Rebel for you, and you can earn 5 more by helping others. Keep them for the hard stages."),
    b(["Hadiah ikut rally", "Rally rewards"], "Cesares Aid Chest hanya bisa didapat 7 kali sehari.", "You can get the Cesares Aid Chest 7 times a day."),
    b("Cesares Captain", "Serang paling sedikit 1 kali. Damage sekecil apa pun sudah cukup untuk hadiahnya.", "Attack at least 1 time. Any amount of damage is enough for the reward."),
  ]),
  ev("mode", "Eternity's Reach", ["Dari wiki resminya. Urutan skill-nya saran pemain di sana.", "From the official wiki. The skill order is player advice there."], [
    b(["Jam yang bisa dipilih", "Time slots"], "02.00, 05.00, 11.00, 14.00, 16.00, 18.00, dan 21.00 UTC.", "02:00, 05:00, 11:00, 14:00, 16:00, 18:00 and 21:00 UTC."),
    b(["Kalau terlambat", "If you are late"], "Jangan masuk. Kamu masih bisa mendaftar lagi di jam berikutnya.", "Do not enter. You can still register for a later slot."),
    b("Fractured Vein", "Muncul 2 kali selama 30 menit. Masing-masing berisi 4.000 poin, jadi kirim semua squad ke sana.", "They appear 2 times in 30 minutes. Each holds 4,000 points, so send every squad there."),
    b(["Urutan skill", "Skill order"], "Kanan, kanan, kiri, kiri, kanan. Yang ke-3 paling penting: 5.000 Copper tiap menempati vein biasa, dengan jeda 1 menit.", "Right, right, left, left, right. The 3rd matters most: 5,000 Copper whenever you occupy a common vein, with a 1-minute cooldown."),
    b("Peak of Eternity", "Titik di tengah memberi poin paling banyak, tetapi biasanya direbut pemain terkuat.", "The center gives the most points, but the strongest players usually fight over it."),
  ]),
  ev("mode", "Desert Trial & Champion's Way", WIKI, [
    b("Desert Trial", "Mulai rally melawan 10 Dreadwolf untuk 10 shard Diana. Ikut rally orang lain tidak dihitung.", "Start rallies against 10 Dreadwolves for 10 Diana shards. Joining other rallies does not count."),
    b(["Kenapa Diana penting", "Why Diana matters"], "Diana mengurangi Stamina untuk berburu dan memulai rally, jadi berguna terus.", "Diana lowers the Stamina cost of hunting and starting rallies, so she stays useful."),
    b("Champion's Way", "Menggantikan Desert Trial di Gen 4. Hadiahnya terbuka di 1, 3, 5, 7, dan 10 kemenangan atas Elite Rebel.", "Replaces Desert Trial in Gen 4. Chests unlock at 1, 3, 5, 7 and 10 wins against Elite Rebels."),
    b("Weapon Scraps", "Tidak hangus dan bisa dipakai setelah event selesai.", "They never expire and can be used after the event ends."),
    b(["Hadiah ikut rally", "Rally rewards"], "Sampai 50 kali sehari di Champion's Way.", "Up to 50 times a day in Champion's Way."),
  ]),
  ev("mode", "Fishing Tournament", WIKI, [
    b("Bait", "Mulai dengan 5, bertambah 1 tiap 3 jam, dan paling banyak tersimpan 10.", "You start with 5, get 1 every 3 hours, and can store up to 10."),
    b(["Urutan upgrade", "Upgrade order"], "Line dulu, lalu Hook, lalu Sinker. Alatnya kembali dari awal tiap musim, jadi naikkan sejak hari pertama.", "Line first, then Hook, then Sinker. Gear resets every season, so upgrade it from the first day."),
    b("Power Cast", "Terbuka setelah alatnya maksimal dan 50 jenis ikan ditemukan. Sejak 19 Oktober 2026 ada pilihan 10x.", "Unlocks once your gear is maxed and you have found 50 kinds of fish. Since 19 October 2026 there is a 10x option."),
    b(["Token sisa", "Leftover tokens"], "Tiap 10 Fishing Token yang tidak dipakai berubah jadi 10.000 resource.", "Every 10 unused Fishing Tokens turn into 10,000 resources."),
  ]),
];
