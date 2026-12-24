// Catatan KodeGG untuk Guardian Tales (EU, NA, LA, OC, dan Asia). Bahan: ekspor Discord resmi 24 Des 2026 (#news, #guides, #faq-frequent-issues) dan
// artikel resmi di gdtsglobal.zendesk.com, dibaca di browser 25 Des 2026: 65494029580185 (22 Des), 64999866631833 (8 Des), 63657548472089 (pemindahan akun),
// 54689637988249 (FAQ kupon), 54718573126169 (kupon aktif), dan catatan update 2026 lainnya. Situs itu menolak skrip (cek bot): baca cuma lewat browser biasa.
// Hero dan Party Effect: guardian-tales-hero.mjs. Kode: worker/src/riwayat-gtales.mjs.
// Game ini tak punya versi Indonesia: nama hero, mode, item, dan event tetap bahasa Inggris. Tak ada yang diuji di dalam game. Paket dan harga tidak dimuat.
// Salah ketik di sumber yang sengaja tidak disalin: tanggal Step-Up Summon dan Guild Raid 'Huge Desk' di catatan 22 Des 2026.
// #guides ditulis pemain, sebagian sudah lama. Harga stamina di sana (Mei 2025) kalah oleh perubahan resmi 8 Jul 2025.
//
// Update tiap dua minggu, hari Selasa: tambah entri UPDATE, ganti "Event yang sedang berjalan" dan kelemahan Dungeon Kingdom Arena, lalu tabel hero kalau ada yang baru.
import { ELEMEN, baris, potret, rincianHero } from "./guardian-tales-hero.mjs";

const t = (id, en) => ({ id, en });
const b = (nama, id, en) => ({ nama: Array.isArray(nama) ? t(...nama) : nama, id, en });

/** Satu update: kunci gambar (null = tanpa gambar), tanggal maintenance, ID pesan di #news, judul, ringkasan, lalu rincian. Baris hero datang dari tabel hero. */
const versi = (kunci, hari, no, judul, ket, { kode = [], id = [], en = [], besar = true } = {}) => {
  const r = { id: [...rincianHero(hari, "id"), ...id], en: [...rincianHero(hari, "en"), ...en] };
  return {
    waktu: `${hari}T05:00:00Z`, besar, kode, url: `https://discord.com/channels/685074259910852633/685130472224849932/${no}`,
    ...(kunci ? { gambar: {
      src: `/assets/catatan/guardian-tales/${kunci}.webp`, besar: `/assets/catatan/guardian-tales/${kunci}-1200.webp`, lebar: 768, tinggi: 432,
      id: `Gambar resmi Guardian Tales, ${judul[0]}`, en: `Official art for Guardian Tales, ${judul[1]}`,
    } } : {}),
    id: [judul[0], ket[0]], en: [judul[1], ket[1]], ...(r.id.length ? { rincian: r } : {}),
  };
};

const UPDATE = [
  versi(null, "2026-12-22", "1584472327305961647", ["Kolaborasi ShigotoNeko, Part 2", "ShigotoNeko collaboration, Part 2"],
    ["Paruh kedua kolaborasi berjalan sampai 5 Januari, dengan Let's go Bingo Machine dan Dungeon Kingdom Arena baru.", "The second half of the collaboration runs until 5 January, with Let's go Bingo Machine and a new Dungeon Kingdom Arena."], {
      id: ["Dungeon Kingdom Arena 31 Desember sampai 6 Januari, dengan kelemahan ailment yang berubah tiap hari", "Guild Raid 'Huge Desk'"],
      en: ["Dungeon Kingdom Arena from 31 December to 6 January, with a different ailment weakness each day", "Guild Raid 'Huge Desk'"],
    }),
  versi(null, "2026-12-08", "1579333225581383691", ["Kolaborasi ShigotoNeko, Part 1", "ShigotoNeko collaboration, Part 1"],
    ["Hero kolaborasi ShigotoNeko datang dengan Exclusive Equipment Predecessor's Toolbox.", "The collaboration hero ShigotoNeko arrived with the Exclusive Equipment Predecessor's Toolbox."], {
      id: ["Attendance Event memberi kostum kolaborasi Knight, tampilan Little Princess, dan monumen Heavenhold", "Guild Raid 'Dungeon in Dunes' dan Giant Gacha Machine"],
      en: ["The Attendance Event gives a Knight collaboration costume, a Little Princess appearance and a Heavenhold monument", "Guild Raid 'Dungeon in Dunes' and the Giant Gacha Machine"],
    }),
  versi(null, "2026-11-24", "1574289346671026176", ["Heavenhold Marble", "Heavenhold Marble"],
    ["Update kecil dengan event dadu Heavenhold Marble dan Guild Raid 'West Witch's Revenge'.", "A small update with the dice event Heavenhold Marble and Guild Raid 'West Witch's Revenge'."], { besar: false }),
  versi("amelia", "2026-11-10", "1569217064353140816", ["Amelia Gray", "Amelia Gray"],
    ["Hero baru pertama sesudah game pindah ke Kong Studios, bersama Memorial dan event untuk pemain yang kembali.", "The first new hero since the game moved to Kong Studios, with a Memorial and an event for returning players."], {
      id: ["Memorial baru: Eve of Homecoming: Invader Coverage 2", "Roadmap Event 'Focus On' dan Guild Raid 'Playing Monster'", "Eva's Special Training for Returning Guardians dan login event pemain baru, sampai 2 Februari 2027"],
      en: ["New Memorial: Eve of Homecoming: Invader Coverage 2", "Roadmap Event 'Focus On' and Guild Raid 'Playing Monster'", "Eva's Special Training for Returning Guardians and a login event for new players, until 2 February 2027"],
    }),
  versi(null, "2026-10-27", "1564142411553181777", ["Pindah ke Kong Studios", "Move to Kong Studios"],
    ["Layanan resmi berpindah dari Kakao Games ke Kong Studios, developer gamenya sendiri.", "The service officially moved from Kakao Games to Kong Studios, the game's own developer."], {
      id: ["Akun lama dibuka dengan Link Code di layar login, lalu ditautkan ke Google, Apple, atau Facebook", "Data akun yang tidak didaftarkan untuk pindah dihapus di maintenance ini", "Tema Halloween untuk Heavenhold dan Guild Raid 'Trespassers of the Sky'"],
      en: ["Existing accounts are opened with a Link Code on the login screen, then linked to Google, Apple or Facebook", "Data of accounts that never applied for the transfer was deleted in this maintenance", "A Halloween theme for Heavenhold and Guild Raid 'Trespassers of the Sky'"],
    }),
  versi("astoria", "2026-10-13", "1559083410948100118", ["Gluttonous Astoria", "Gluttonous Astoria"],
    ["Hero baru Astoria, dengan New Hero Campaign yang memberi hadiah untuk membesarkannya.", "New hero Astoria, with a New Hero Campaign that rewards you for raising her."], {
      id: ["Giant Capsule Machine dan Guild Raid 'Broadcast Mishaps Beware!'"], en: ["Giant Capsule Machine and Guild Raid 'Broadcast Mishaps Beware!'"],
    }),
  versi(null, "2026-09-29", "1553994689697423390", ["Event Chuseok", "Chuseok event"],
    ["Attendance Chuseok, Meteor Excavation, dan Guild Raid 'Night of the Oasis'.", "Chuseok attendance, Meteor Excavation and Guild Raid 'Night of the Oasis'."], { besar: false }),
  versi("geumrin", "2026-09-15", "1548938632549765130", ["Golden Carp Geumrin", "Golden Carp Geumrin"],
    ["Hero baru Geumrin, Memorial tentang Shen City, dan 100 summon gratis.", "New hero Geumrin, a Memorial about Shen City and 100 free summons."], {
      id: ["Memorial baru: The Last Dragon of Shen City", "Roadmap Event 'Path of the Golden Carp' dan Guild Raid 'Dragon Gate Ascension'"],
      en: ["New Memorial: The Last Dragon of Shen City", "Roadmap Event 'Path of the Golden Carp' and Guild Raid 'Dragon Gate Ascension'"],
    }),
  versi(null, "2026-09-01", "1543848372937555988", ["Pendaftaran pindah akun dibuka", "Account transfer requests open"],
    ["Pendaftaran pemindahan akun dari Kakao Games dibuka sampai 27 Oktober, bersama Guild Raid 'Emerald Palace'.", "Requests to move accounts from Kakao Games opened until 27 October, together with Guild Raid 'Emerald Palace'."], { besar: false }),
  versi("v", "2026-08-18", "1538774644545290392", ["Mad Engineer V", "Mad Engineer V"],
    ["Hero baru V, ikon aplikasi baru, dan Heavenhold Marble.", "New hero V, a new app icon and Heavenhold Marble."], {
      id: ["Guild Raid 'Kanterbury Express' dan Attendance Event 'No Show, No Ride!'"], en: ["Guild Raid 'Kanterbury Express' and the Attendance Event 'No Show, No Ride!'"],
    }),
  versi(null, "2026-08-13", "1537372699427475496", ["Pengumuman pindah penerbit", "Publisher change announced"],
    ["Kong Studios mengumumkan akan mengambil alih layanan dari Kakao Games. Mereka sudah menjalankan versi Jepangnya sendiri.", "Kong Studios announced it would take over the service from Kakao Games. It already ran the Japanese version itself."], { besar: false }),
  versi(null, "2026-08-04", "1533731164592930836", ["Guild Raid Bloody Moonlight", "Guild Raid Bloody Moonlight"],
    ["Update kecil dengan Giant Capsule Machine dan kostum spesial Dabin.", "A small update with the Giant Capsule Machine and a special costume for Dabin."], { besar: false }),
  versi("seira", "2026-07-21", "1528687928224780298", ["Seira dan ulang tahun ke-6", "Seira and the 6th anniversary"],
    ["Hero baru Seira, Side Story baru, attendance ulang tahun 28 hari, dan 100 summon gratis.", "New hero Seira, a new Side Story, a 28-day anniversary attendance event and 100 free summons."], {
      id: ["Side Story baru: Come in, Kanterbury", "Roadmap Event 'Herald of Counterattack' dan Guild Raid 'Dead City Frequency'"],
      en: ["New Side Story: Come in, Kanterbury", "Roadmap Event 'Herald of Counterattack' and Guild Raid 'Dead City Frequency'"],
    }),
  versi(null, "2026-07-07", "1523614491881771121", ["Guild Raid Summer Beach Festival", "Guild Raid Summer Beach Festival"],
    ["Update kecil dengan Let's go Bingo Machine.", "A small update with Let's go Bingo Machine."], { besar: false }),
  versi(null, "2026-06-23", "1518513077652557846", ["Roadmap Bottom of the 9th, Two Outs", "Roadmap Bottom of the 9th, Two Outs"],
    ["Event musim panas bertema bisbol, dengan Slime Juice on Sale dan Guild Raid 'Battleball Playoffs!'.", "A baseball-themed summer event, with Slime Juice on Sale and Guild Raid 'Battleball Playoffs!'."], { besar: false }),
  versi(null, "2026-06-09", "1513408944570368211", ["Myth 1st Corps Commander", "1st Corps Commander Myth"],
    ["1st Corps Commander mendapat Grade 6 Myth, bersama Guild Raid 'Off Limits'.", "1st Corps Commander received a Grade 6 Myth, together with Guild Raid 'Off Limits'."]),
  versi(null, "2026-05-26", "1508647534875381810", ["Boss Rush", "Boss Rush"],
    ["Update kecil dengan Boss Rush dan Guild Raid 'By Four They Come'.", "A small update with Boss Rush and Guild Raid 'By Four They Come'."], { besar: false }),
  versi(null, "2026-05-12", "1503337372643754054", ["Direktur baru", "New director"],
    ["Surat dari direktur baru: update jadi lebih kecil dan lebih jarang, tapi ceritanya tetap dilanjutkan.", "A letter from the new director: updates become smaller and slower, but the story continues."], { besar: false }),
  versi(null, "2026-04-28", "1498249188461252758", ["Hidden Wonder dan attendance musim semi", "Hidden Wonder and spring attendance"],
    ["Update kecil dengan attendance 14 hari dan Giant Capsule Machine.", "A small update with a 14-day attendance event and the Giant Capsule Machine."], { besar: false }),
  versi("scintilla", "2026-04-14", "1494504718482018435", ["Myth Flame Harpy Scintilla", "Flame Harpy Scintilla Myth"],
    ["Scintilla mendapat Grade 6 Myth, dan Kama-ZONE dibuka lagi dengan musim bertema dirinya.", "Scintilla received a Grade 6 Myth, and Kama-ZONE returned with a season about her."], {
      id: ["Kama-ZONE: Mecha Harpy Scintilla Season, dengan 4 Artifact baru", "Hero Tower untuk Kamael dan J"],
      en: ["Kama-ZONE: Mecha Harpy Scintilla Season, with 4 new Artifacts", "Hero Tower for Kamael and J"],
    }),
  versi("lacrima", "2026-03-17", "1483017778351833169", ["Avatar of Balance Lacrima", "Avatar of Balance Lacrima"],
    ["Hero baru Lacrima, dengan stage Co-op baru dan Summon Festival.", "New hero Lacrima, with a new Co-op stage and the Summon Festival."], {
      id: ["Stage Co-op baru: Expansion: The One With No Name"], en: ["New Co-op stage: Expansion: The One With No Name"],
    }),
  versi(null, "2026-03-03", "1477947532872122440", ["Kolaborasi Clevatess, paruh kedua", "Clevatess collaboration, second half"],
    ["Alicia bergabung sebagai hero kolaborasi sampai 17 Maret, bersama Boss Rush khusus.", "Alicia joined as a collaboration hero until 17 March, along with a special Boss Rush."], { besar: false }),
  versi(null, "2026-02-17", "1472885330494492845", ["Kolaborasi Clevatess, paruh pertama", "Clevatess collaboration, first half"],
    ["Klen datang lewat Pick-Up Summon, sedangkan Nelluru dibagikan gratis dari event.", "Klen came through the Pick-Up Summon, while Nelluru was a free event reward."], { besar: false }),
  versi("erina", "2026-02-03", "1467810279822983347", ["Myth Legendary Hero Erina", "Legendary Hero Erina Myth"],
    ["Erina mendapat Grade 6 Myth, bersama Memorial Side Story baru.", "Erina received a Grade 6 Myth, together with a new Memorial Side Story."], {
      id: ["Memorial Side Story baru: Masquerade of Sneers and Deception", "Roadmap Event 'Director of National Security' dan Guild Raid 'Challengers of the Arena'"],
      en: ["New Memorial Side Story: Masquerade of Sneers and Deception", "Roadmap Event 'Director of National Security' and Guild Raid 'Challengers of the Arena'"],
    }),
  versi("gremory", "2026-01-20", "1462723198624731176", ["Myth Mad Scientist Gremory", "Mad Scientist Gremory Myth"],
    ["Gremory mendapat Ascent dan Grade 6 Myth sekaligus, bersama Boss Rush dan attendance tahun baru.", "Gremory received an Ascent and a Grade 6 Myth at once, with a Boss Rush and New Year attendance."], {
      id: ["Guild Raid 'Off Limits' dan Heavenhold Marble"], en: ["Guild Raid 'Off Limits' and Heavenhold Marble"],
    }),
  versi("mikke", "2026-01-06", "1457653446927712380", ["Myth Ronin Cat Mikke", "Ronin Cat Mikke Myth"],
    ["Mikke mendapat Grade 6 Myth, dan game merayakan hari ke-2000.", "Mikke received a Grade 6 Myth, and the game celebrated its 2000th day."], {
      id: ["2000-Day Celebration Attendance dan Guild Raid 'The Warmest Village'"], en: ["2000-Day Celebration Attendance and Guild Raid 'The Warmest Village'"],
    }),
  versi("noel", "2025-12-22", "1451122423570108627", ["Gnome Doctor Noel", "Gnome Doctor Noel"],
    ["Hero baru Noel dengan Memorial Short Story Natal, plus filter baru di Hero Knowledge.", "New hero Noel with a Christmas Memorial Short Story, plus new filters in Hero Knowledge."], {
      id: ["Memorial Short Story baru: Silent Inn, Holy Battleground, terbuka sesudah World 6-3", "Guild Raid 'Santa's Gift Factory'"],
      en: ["New Memorial Short Story: Silent Inn, Holy Battleground, open after clearing World 6-3", "Guild Raid 'Santa's Gift Factory'"],
    }),
  versi(null, "2025-12-09", "1447498562010218559", ["Myth Warlord Mercenary Orca", "Warlord Mercenary Orca Myth"],
    ["Orca mendapat Grade 6 Myth. Sehari kemudian keluar kode terakhir yang pernah diumumkan di Discord resmi.", "Orca received a Grade 6 Myth. The last code ever announced on the official Discord followed a day later."], { kode: ["nemesis"], besar: false }),
  versi(null, "2025-11-25", "1442438051858087937", ["Myth Novice Heavenly Maiden Dabin", "Novice Heavenly Maiden Dabin Myth"],
    ["Dabin mendapat Grade 6 Myth dan Memorial Side Story 'Fire for Peace!!'. Kode Black Friday menyusul beberapa hari kemudian.", "Dabin received a Grade 6 Myth and the Memorial Side Story 'Fire for Peace!!'. A Black Friday code followed a few days later."], { kode: ["GTBF2025"], besar: false }),
  versi(null, "2025-11-11", "1437366311029051412", ["Myth Android Twin Nifty", "Android Twin Nifty Myth"],
    ["Nifty mendapat Grade 6 Myth, bersama Guild Raid 'Battle Stadium'.", "Nifty received a Grade 6 Myth, together with Guild Raid 'Battle Stadium'."], { besar: false }),
  versi("haruka", "2025-10-28", "1432277781328167022", ["Mystic Violet Haruka", "Mystic Violet Haruka"],
    ["Hero baru Haruka dengan Memorial Short Story sendiri.", "New hero Haruka with her own Memorial Short Story."], {
      id: ["Memorial Short Story baru: Prism☆Star: Bursting Radiance", "Tombol Batch Exchange untuk menukar banyak hadiah Roadmap Event sekaligus"],
      en: ["New Memorial Short Story: Prism☆Star: Bursting Radiance", "A Batch Exchange button to trade for many Roadmap Event rewards at once"],
    }),
  versi("wakamo", "2025-10-14", "1427204256951304253", ["Onmyoji Wakamo dan Co-op Season 3", "Onmyoji Wakamo and Co-op Season 3"],
    ["Hero baru Wakamo dan musim ketiga Co-op Expedition.", "New hero Wakamo and the third season of Co-op Expedition."], {
      id: ["Co-op Expedition Season 3: Dark Immortal Arc: The One With No Name", "Waktu pertarungan sekarang berhenti saat Leader Skill dipakai di World, Rift, Tower, Guild Raid, dan Boss Rush"],
      en: ["Co-op Expedition Season 3: Dark Immortal Arc: The One With No Name", "The battle timer now pauses while a Leader Skill plays in World, Rift, Tower, Guild Raid and Boss Rush"],
    }),
  versi(null, "2025-09-30", "1422130942692032512", ["Myth Movie Star Eugene", "Movie Star Eugene Myth"],
    ["Eugene mendapat Grade 6 Myth, bersama Guild Raid 'Monster Landing'.", "Eugene received a Grade 6 Myth, together with Guild Raid 'Monster Landing'."], { besar: false }),
  versi(null, "2025-09-16", "1417057998370770944", ["Pure Flame Illuni dan Dead Cells", "Pure Flame Illuni and Dead Cells"],
    ["Hero baru Illuni datang bersamaan dengan kolaborasi Dead Cells.", "New hero Illuni arrived together with the Dead Cells collaboration."]),
  versi(null, "2025-09-02", "1411984312126935173", ["World 22 Mount Volver", "World 22 Mount Volver"],
    ["World 22 'Mount Volver' dibuka bersama hero baru Kahlor.", "World 22 'Mount Volver' opened together with the new hero Kahlor."]),
  versi(null, "2025-08-19", "1406910890179035228", ["Myth Trickster Lucy", "Trickster Lucy Myth"],
    ["Lucy mendapat Grade 6 Myth, dan Hero Tower Arabelle dibuka.", "Lucy received a Grade 6 Myth, and Arabelle's Hero Tower opened."], { besar: false }),
  versi(null, "2025-08-05", "1402154231120793650", ["Kama-ZONE: Lifeguard Season", "Kama-ZONE: Lifeguard Season"],
    ["Bianca mendapat Grade 6 Myth, dan AA72 punya cerita baru 'Stella's Second Summer'.", "Bianca received a Grade 6 Myth, and AA72 got the new story 'Stella's Second Summer'."], { besar: false }),
  versi("ultah-5", "2025-07-22", "1397080813316870146", ["Ulang tahun ke-5", "5th anniversary"],
    ["Hero baru Chriselle, Myth untuk Knight, dan tema ulang tahun untuk Heavenhold.", "New hero Chriselle, a Myth for the Knight and an anniversary theme for Heavenhold."], {
      kode: ["GT5forever"], id: ["Monumen Little Princess Theme Park"], en: ["The Little Princess Theme Park monument"],
    }),
  versi(null, "2025-07-08", "1392007706595954728", ["Southpaw Fireballer Randi", "Southpaw Fireballer Randi"],
    ["Hero baru Randi dan Myth untuk Beth. Batas beli stamina harian naik dari 5 jadi 20 kali.", "New hero Randi and a Myth for Beth. The daily stamina purchase limit rose from 5 to 20."]),
  versi(null, "2025-06-24", "1386933917944123432", ["Beach Cleanup Hitter Rie", "Beach Cleanup Hitter Rie"],
    ["Hero baru Rie dengan Short Story 'RE: Windup', dan Guild Castle bertema musim panas.", "New hero Rie with the Short Story 'RE: Windup', and a summer theme for the Guild Castle."], { besar: false }),
  versi(null, "2025-06-10", "1381860609246888039", ["Laid-back Muncher Xiaoman", "Laid-back Muncher Xiaoman"],
    ["Hero baru Xiaoman dan Myth untuk Idol Captain Eva.", "New hero Xiaoman and a Myth for Idol Captain Eva."], { besar: false }),
  versi(null, "2025-05-27", "1376788336655728691", ["Little Baroness Daisy dan Hero Tower", "Little Baroness Daisy and Hero Tower"],
    ["Hero baru Daisy, mode Hero Tower, dan The Tales of the Tetis Hero Season 3.", "New hero Daisy, the Hero Tower mode and The Tales of the Tetis Hero Season 3."]),
  versi(null, "2025-05-13", "1371713625672253590", ["Codename J", "Codename J"],
    ["Hero baru J. Masuk pertama kali ke Tower, Heavenhold Tower, dan Tower of Horizon tidak lagi memakai stamina.", "New hero J. The first entry into Tower, Heavenhold Tower and Tower of Horizon no longer costs stamina."], { besar: false }),
  versi("la-ventura", "2025-04-29", "1366640555164962826", ["World 21 La Ventura dan Grade 6 Myth", "World 21 La Ventura and Grade 6 Myth"],
    ["World 21 dibuka, dan hero bisa naik ke Grade 6 Myth untuk pertama kalinya.", "World 21 opened, and heroes could reach Grade 6 Myth for the first time."], {
      id: ["Side Story baru: Myth: The Sprouting Seed", "Grade 6 Equipment Evolution untuk Exclusive Equipment"],
      en: ["New Side Story: Myth: The Sprouting Seed", "Grade 6 Equipment Evolution for Exclusive Equipment"],
    }),
];

const LEMAH = [["Basic", "Airborne"], ["Light", "Down"], ["Dark", "Injury"], ["Lava", "Airborne"], ["Deep-Sea", "Down"], ["Verdure", "Injury"], ["Space", "Airborne"]];
const lemah = (l) => LEMAH.map(([n, a], i) => [i ? `${l === "id" ? `${i} Januari` : `${i} January`}` : (l === "id" ? "31 Desember" : "31 December"), n, a]);
const angka = (n, l) => (l === "id" ? n.toLocaleString("de-DE") : n.toLocaleString("en-US"));
// [pembelian, Gems tiap kali, total Gems sesudahnya]: harga resmi sejak 8 Jul 2025, 50 stamina tiap pembelian.
const HARGA = [["1–2", 100, 200], ["3–4", 200, 600], ["5–7", 300, 1500], ["8", 400, 1900], ["9–20", 500, 7900]];
const harga = (l) => HARGA.map(([k, h, s]) => [k, angka(h, l), angka(s, l)]);

export default {
  halaman: {
    topik: t("Akun Pindah, Event & Hero", "Account Transfer, Events & Heroes"),
    update: t(
      "Semua update Guardian Tales sejak April 2025: hero baru, Myth, event, kolaborasi, dan pindahnya ke Kong Studios.",
      "Every Guardian Tales update since April 2025: new heroes, Myths, events, collabs and the move to Kong Studios.",
    ),
    panduan: t(
      "Buka akun lama dengan Link Code, event berjalan, kelemahan bos, hero pilihan pemain, aksesori, dan stamina.",
      "Open an old account with a Link Code, plus running events, boss weaknesses, hero picks, accessories and stamina.",
    ),
  },
  diperbarui: "2026-12-24T20:36:00Z",
  gambarAtas: { src: "/assets/catatan/guardian-tales-atas.webp", besar: "/assets/catatan/guardian-tales-atas-1200.webp", lebar: 768, tinggi: 432 },
  gambarMilik: "Kong Studios",
  gambarAsal: t("dari Fan Kit resminya", "comes from its official Fan Kit"),
  ringkas: t(
    "Guardian Tales belum punya kode baru sejak Desember 2025, dan artikel bantuan resminya menulis tidak ada kode aktif. 47 kode yang pernah diumumkan di Discord resmi ada di arsip di bawah. Sejak 27 Oktober 2026 game ini dikelola Kong Studios sendiri, dan halaman kupon barunya untuk iOS belum diumumkan.",
    "Guardian Tales has had no new code since December 2025, and its official help article says there are no active codes. The 47 codes ever announced on the official Discord are in the archive below. Kong Studios has run the game itself since 27 October 2026, and the new coupon page for iOS has not been announced yet.",
  ),
  mendatang: [
    {
      sampai: "2026-12-29T05:00:00Z",
      id: ["Naikkan Festival Pass sebelum 29 Desember", "Musimnya selesai pukul 12.00 WIB. Hadiahnya masih bisa diambil sampai 5 Januari."],
      en: ["Level your Festival Pass before 29 December", "The season ends at 05:00 UTC. Rewards can still be claimed until 5 January."],
    },
    {
      sampai: "2027-01-05T05:00:00Z",
      id: ["Kolaborasi ShigotoNeko selesai 5 Januari", "Pukul 12.00 WIB. Attendance Event-nya memberi kostum Knight dan monumen Heavenhold cukup dengan login."],
      en: ["The ShigotoNeko collaboration ends on 5 January", "At 05:00 UTC. Its Attendance Event gives a Knight costume and a Heavenhold monument just for logging in."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Kemungkinan besar kodenya sudah kedaluwarsa: artikel bantuan resmi Guardian Tales menulis tidak ada kode aktif sekarang. Kalau ada kode baru, periksa lagi ejaannya, server dan World tempat kamu login, dan apakah kode itu berlaku di servermu. Satu kode cuma bisa diambil sekali per akun, juga kalau kamu punya profil di World 1 dan World 2.",
    "The code has most likely expired: Guardian Tales' official help article says there are no active codes right now. When a new one appears, check the spelling, the server and World you are logged in to, and whether the code covers your server. Each code can be claimed once per account, even if you have profiles on both World 1 and World 2.",
  ),
  karakter: {
    topik: t("Hero Baru & Riwayat Myth", "New Heroes & Myth History"),
    ket: t(
      "Semua hero dan Myth baru Guardian Tales sejak April 2025, lengkap dengan Exclusive Equipment, Party Effect, dan tanggalnya.",
      "Every new Guardian Tales hero and Myth since April 2025, with Exclusive Equipment, Party Effect and release date.",
    ),
    tabel: [
      {
        judul: t("Hero baru", "New heroes"),
        ket: t(
          "Yang terbaru di atas. Party Effect di sini adalah nilai sesudah Awakened Myth penuh. Hero kolaborasi tidak masuk karena cuma bisa didapat selama kolaborasinya.",
          "Newest first. The Party Effect is the value after the full Awakened Myth. Collaboration heroes are left out because they can only be obtained during their event.",
        ),
        kolom: { id: ["Hero", "Keluar", "Party Effect", "Exclusive Equipment"], en: ["Hero", "Released", "Party Effect", "Exclusive Equipment"] },
        data: { id: baris(true, "id"), en: baris(true, "en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Hero lama yang mendapat Myth", "Older heroes with a new Myth"),
        ket: t(
          "Hero yang sudah ada lebih dulu, dengan tanggal Grade 6 Myth-nya dibuka. Hero baru sejak April 2025 langsung punya Myth waktu rilis.",
          "Heroes that were already in the game, with the date their Grade 6 Myth opened. New heroes since April 2025 come with a Myth on release.",
        ),
        kolom: { id: ["Hero", "Myth dibuka", "Party Effect", "Exclusive Equipment"], en: ["Hero", "Myth opened", "Party Effect", "Exclusive Equipment"] },
        data: { id: baris(false, "id"), en: baris(false, "en") }, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Hero Myth per elemen", "Myth heroes by element"),
        ket: t("Dari daftar pemain di Discord resmi, Januari 2026. Hero yang keluar sesudahnya belum ada di daftar itu.", "From a player list on the official Discord, January 2026. Heroes released later are not on that list yet."),
        kolom: { id: ["Elemen", "Hero"], en: ["Element", "Heroes"] },
        data: { id: ELEMEN, en: ELEMEN },
      },
    ],
    sumber: {
      url: "https://gdtsglobal.zendesk.com/hc/en-us",
      id: ["Hero, senjata, dan Party Effect dari catatan update resminya. Catatan terbaru ada di", "pusat bantuan resmi Guardian Tales"],
      en: ["Heroes, weapons and Party Effects come from the official patch notes. The latest ones are in the", "official Guardian Tales help center"],
    },
  },
  tabel: [
    {
      judul: t("Dungeon Kingdom Arena 31 Desember sampai 6 Januari", "Dungeon Kingdom Arena, 31 December to 6 January"),
      ket: t(
        "Dari catatan update resmi 22 Desember. Semua bosnya Slime King dengan tipe berbeda, dan tanggalnya memakai jam server. Bawa hero yang memberi ailment itu, karena kelemahannya berganti tiap hari.",
        "From the official 22 December patch notes. Every boss is a Slime King of a different type, and dates follow server time. Bring heroes that inflict that ailment, because the weakness changes every day.",
      ),
      kolom: { id: ["Hari", "Bos", "Kelemahan"], en: ["Day", "Boss", "Weakness"] },
      data: { id: lemah("id"), en: lemah("en") },
    },
    {
      judul: t("Harga stamina per hari", "Daily stamina prices"),
      ket: t(
        "Harga resmi sejak 8 Juli 2025. Tiap pembelian memberi 50 stamina. Pemain di Discord resmi menyarankan berhenti sesudah 2 atau 3 pembelian.",
        "Official prices since 8 July 2025. Each purchase gives 50 stamina. Players on the official Discord suggest stopping after 2 or 3 purchases.",
      ),
      kolom: { id: ["Pembelian ke", "Gems", "Total"], en: ["Purchase", "Gems", "Total"] },
      data: { id: harga("id"), en: harga("en") },
    },
  ],
  angka: [
    {
      judul: t("Buka akun lama sesudah pindah ke Kong Studios", "Open an old account after the move to Kong Studios"),
      ket: t(
        "Dari pengumuman resmi. Pendaftaran pindah akun ditutup 27 Oktober 2026, pukul 11.59 WIB.",
        "From the official notices. Transfer requests closed on 27 October 2026 at 04:59 UTC.",
      ),
      baris: [
        b("1. Link Code", "Tekan tombol Link Code di bagian bawah layar login.", "Tap the Link Code button at the bottom of the login screen."),
        b("2. User Number", "Isi dengan Player ID yang kamu terima waktu mendaftar.", "Enter the Player ID you received when you applied."),
        b("3. Link Code", "Isi dengan Transfer Code, lalu tekan Confirm. Kalau game dibuka lewat QR code, dua kolom ini terisi sendiri.", "Enter your Transfer Code, then tap Confirm. If you open the game through the QR code, both fields fill in by themselves."),
        b(["4. Tautkan akun", "4. Link your account"], "Buka Settings, lalu Account Settings, dan tautkan ke Google, Apple, atau Facebook supaya datanya aman.", "Open Settings, then Account Settings, and link Google, Apple or Facebook to keep your data safe."),
        b(["Tidak sempat mendaftar", "If you never applied"], "Menurut pengumumannya, data akun yang tidak didaftarkan dihapus pada 27 Oktober.", "According to the notice, data of accounts without a request was deleted on 27 October."),
        b(["Butuh bantuan", "Need help"], "Server EU, NA, LA, dan OC lewat gdtsglobal.zendesk.com. Server Asia lewat gdtsasia.zendesk.com.", "EU, NA, LA and OC servers use gdtsglobal.zendesk.com. The Asia servers use gdtsasia.zendesk.com."),
      ],
    },
    {
      judul: t("Event yang sedang berjalan", "Events running now"),
      ket: t("Dari catatan update resmi November dan Desember 2026. Jam dalam WIB.", "From the official November and December 2026 patch notes. Times are in UTC."),
      baris: [
        b(["Kolaborasi ShigotoNeko", "ShigotoNeko collaboration"], "Sampai 5 Januari, 12.00. Tiap summon di banner kolaborasi memberi 1 Special Pick-up Ticket, dan 200 tiket bisa ditukar dengan heronya atau senjatanya. Sisa tiket berubah jadi Mileage Ticket.", "Until 5 January, 05:00. Each summon on the collaboration banner gives 1 Special Pick-up Ticket, and 200 tickets can be traded for the hero or the weapon. Leftover tickets turn into Mileage Tickets."),
        b("Attendance Event", "Sampai 5 Januari, 12.00. Hadiahnya kostum kolaborasi Knight, tampilan Little Princess, monumen Heavenhold, dan Sticker Pack.", "Until 5 January, 05:00. Rewards include a Knight collaboration costume, a Little Princess appearance, a Heavenhold monument and a Sticker Pack."),
        b("Let's go Bingo Machine", "Sampai 5 Januari, 11.59. Hadiahnya bisa diambil sampai 12 Januari, 11.59.", "Until 5 January, 04:59. Rewards can be claimed until 12 January, 04:59."),
        b("Festival Pass", "Sampai 29 Desember, 12.00. Hadiahnya bisa diambil sampai 5 Januari, 12.00.", "Until 29 December, 05:00. Rewards can be claimed until 5 January, 05:00."),
        b("Guardian Pass", "Sampai 4 Januari, 23.59 jam server.", "Until 4 January, 23:59 server time."),
        b(["Pemain yang kembali", "Returning players"], "Eva's Special Training for Returning Guardians, sampai 2 Februari 2027, 11.59. Untuk akun yang sudah menamatkan World 1 dan tidak login selama 56 hari.", "Eva's Special Training for Returning Guardians, until 2 February 2027, 04:59. For accounts that cleared World 1 and have not logged in for 56 days."),
        b(["Pemain baru", "New players"], "Login event khusus sampai 2 Februari 2027, 11.59.", "A special login event until 2 February 2027, 04:59."),
      ],
    },
    {
      judul: t("Hero mana yang layak dikejar", "Which heroes are worth getting"),
      ket: t(
        "Pendapat satu pemain di Discord resmi, Januari 2026, jadi hero yang keluar sesudahnya belum masuk. Bukan tier list resmi.",
        "One player's opinion on the official Discord, January 2026, so later heroes are not included. This is not an official tier list.",
      ),
      baris: [
        b(["Paling serbaguna", "Most useful overall"], "Eunha, Beth, Daisy, Dabin, dan Idol Eva. Idol Eva gratis untuk pemain baru dari misi basic training, jadi tidak perlu di-summon.", "Eunha, Beth, Daisy, Dabin and Idol Eva. New players get Idol Eva for free from the basic training mission, so there is no need to summon her."),
        b(["Berikutnya", "Next in line"], "Kamael, Kahlor, dan Haruka. Gabriel dan J kadang berguna.", "Kamael, Kahlor and Haruka. Gabriel and J are useful sometimes."),
        b(["Kunci Guild Raid", "Guild Raid keys"], "Randi, Lucy, Orca, Wakamo, Yun, dan Callie. Biasanya cuma dipakai di satu mode.", "Randi, Lucy, Orca, Wakamo, Yun and Callie. They usually matter in one mode only."),
        b(["Wajib dengan Exclusive Equipment", "Need their Exclusive Equipment"], "Idol Eva, Haruka, Lucy, Orca, Wakamo, dan Yun. Tanpa senjatanya, hero ini hampir tidak terpakai.", "Idol Eva, Haruka, Lucy, Orca, Wakamo and Yun. Without their weapon they are hardly usable."),
        b(["Hero Rare yang tetap dipakai", "Rare heroes that still matter"], "Knight dengan Libera, dan kadang Karina.", "Knight with Libera, and sometimes Karina."),
      ],
    },
    {
      judul: t("Aksesori untuk tiap peran", "Accessories for each role"),
      ket: t("Dari panduan pemain di Discord resmi, terakhir diubah Oktober 2025. Urutannya dari yang terbaik.", "From a player guide on the official Discord, last edited in October 2025. Best option first."),
      baris: [
        b("Weapon Skill Regen", "Minotaur Necklace, lalu Ice Queen Ring untuk hero Water, lalu Gold PocketWatch atau Earth Necklace.", "Minotaur Necklace, then Ice Queen Ring for Water heroes, then Gold PocketWatch or Earth Necklace."),
        b(["Damage murni", "Pure damage"], "Shadow Beast Confining Bracelet, Sniper Goggles, lalu Sharpshooter. Limit break penuh lebih penting daripada jenisnya.", "Shadow Beast Confining Bracelet, Sniper Goggles, then Sharpshooter. A full limit break matters more than which one you use."),
        b(["Tahan debuff Def", "Defense debuff resistance"], "Martyr Necklace, lalu Earth Necklace.", "Martyr Necklace, then Earth Necklace."),
        b("Healer", "Protector Brooch atau Ocean Earring. Cuma berguna untuk healer yang memakai stat heal, bukan persentase HP.", "Protector Brooch or Ocean Earring. They only help healers that use the heal stat, not those that heal a percentage of HP."),
        b(["Pemimpin tim", "Party leader"], "Hampir selalu butuh Weapon Skill Regen. Tiga hero lainnya di raid memakai damage murni.", "Almost always wants Weapon Skill Regen. The other three heroes use pure damage in raids."),
      ],
    },
    {
      judul: t("Stamina dan hadiah iklan harian", "Daily stamina and ad rewards"),
      ket: t("Hadiah iklan dari catatan update resmi 8 Juli 2025. Sisanya dari panduan pemain.", "Ad rewards come from the official 8 July 2025 patch notes. The rest is from player guides."),
      baris: [
        b(["Terisi sendiri", "Natural refill"], "1 stamina tiap 10 menit selama belum penuh.", "1 stamina every 10 minutes while you are below the cap."),
        b(["Kiriman di mailbox", "Mailbox gifts"], "Dua kali sehari menurut jam server: 12.00 sampai 24.00 dan 19.00 sampai 24.00.", "Twice a day by server time: 12:00 to 24:00 and 19:00 to 24:00."),
        b(["Iklan di Shop", "Shop ads"], "5 kali sehari: Reserve Stamina ×50, Magic Metal ×30, Hero Crystal ×5, Gems ×100, dan Red Shard ×30.", "5 a day: Reserve Stamina ×50, Magic Metal ×30, Hero Crystals ×5, Gems ×100 and Red Shard ×30."),
        b(["Iklan di mailbox", "Mail ads"], "4 kali sehari: Gems ×60, Reserve Stamina ×30, Hero Crystal ×3, dan Magic Metal ×30.", "4 a day: Gems ×60, Reserve Stamina ×30, Hero Crystals ×3 and Magic Metal ×30."),
        b(["Reset harian", "Daily reset"], "Pukul 00.00 jam server: OC UTC+10, Asia UTC+8, EU UTC, LA UTC-3, dan NA UTC-8.", "At 00:00 server time: OC UTC+10, Asia UTC+8, EU UTC, LA UTC-3 and NA UTC-8."),
      ],
    },
    {
      judul: t("Tips dari pemain", "Player tips"),
      ket: t("Dari panduan di Discord resmi, 2023 sampai 2026.", "From guides on the official Discord, 2023 to 2026."),
      baris: [
        b(["Simpan Mileage untuk senjata", "Save Mileage for weapons"], "Pakai Mileage untuk hero cuma kalau dia melengkapi tim, senjatanya sudah ada, dan bahan untuk membesarkannya cukup.", "Only spend Mileage on a hero who completes a team, whose weapon you have, and whom you can afford to raise."),
        b(["Bonus yang ditambah dan dikali", "Bonuses that add or multiply"], "Bonus dengan jenis dan waktu aktif yang sama dijumlahkan. Kalau salah satunya beda, bonusnya dikalikan, jadi lebih kuat bila dicampur.", "Bonuses of the same type that apply at the same moment are added up. If either differs they multiply, so a mix is stronger."),
        b("Merch", "Kejar Sample Statue of Bravery atau Mad Panda Trio dulu. Merch Unique butuh 6 kopi untuk 5★, dan efek khususnya cuma naik lewat bintang.", "Go for the Sample Statue of Bravery or Mad Panda Trio first. Unique merch needs 6 copies for 5★, and its special effect only grows with stars."),
        b("Epic Limit Breaking Hammer", "Lewat Magic Metal biayanya sekitar 4.700 Gems per palu, tapi cuma ada 3 tiap dua minggu.", "Through Magic Metal a hammer costs about 4,700 Gems, but only 3 are available every two weeks."),
        b("Awakening Dungeon", "Level 150 bisa ditamatkan sejak update 27 Mei 2025, dengan stat yang hampir penuh.", "Level 150 has been beatable since the 27 May 2025 update, with nearly maxed stats."),
      ],
    },
    {
      soal: "kode",
      judul: t("Kapan kode biasanya keluar", "When codes usually appear"),
      ket: t("Dari 47 kode di Discord resmi, September 2020 sampai Desember 2025.", "From the 47 codes on the official Discord, September 2020 to December 2025."),
      baris: [
        b(["Siaran langsung", "Live streams"], "Sumber paling sering. Beberapa kode siaran cuma berlaku sampai minggu berikutnya, malah ada yang kurang dari sehari.", "The most common source. Some stream codes lasted only until the next week, and one lasted less than a day."),
        b(["Ulang tahun game di Juli", "The July anniversary"], "Kodenya keluar di 2021, 2022, dan 2025.", "Codes came out in 2021, 2022 and 2025."),
        b(["Akhir tahun", "The end of the year"], "Kode Natal di 2021 dan 2024, lalu Black Friday di 2025.", "Christmas codes in 2021 and 2024, then Black Friday in 2025."),
      ],
    },
  ],
  lain: [
    {
      soal: "update",
      id: ["Hari update", "Update datang tiap dua minggu, hari Selasa, sesudah maintenance. Sejak April 2026 isinya lebih kecil, dan hero baru biasanya datang sebulan sekali."],
      en: ["Update day", "Updates arrive every two weeks on a Tuesday, after maintenance. They have been smaller since April 2026, and new heroes usually come once a month."],
    },
    {
      id: ["Cari User Number", "Buka Options lewat ikon roda gigi, pilih Account Settings, lalu tekan Copy. Nama servermu terlihat di kanan atas waktu game sedang dimuat."],
      en: ["Finding your User Number", "Open Options with the cogwheel, choose Account Settings, then tap Copy. Your server's name shows at the top right while the game loads."],
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/guardiantales",
    id: ["Isi tiap update dari catatan resminya. Kabar terbaru ada di", "Discord resmi Guardian Tales"],
    en: ["Each update comes from the official patch notes. The latest news is on the", "official Guardian Tales Discord"],
  },
  update: UPDATE,
  terjadwal: [],
  gambar: [],
};
