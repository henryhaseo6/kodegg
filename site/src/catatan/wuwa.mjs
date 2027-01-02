// Catatan KodeGG untuk Wuthering Waves. Bahan: patch notes 1.1–4.0 dan pengumuman banner di situs resminya
// (wutheringwaves.kurogames.com/en/main/news, robots.txt-nya tidak melarang apa pun; isinya JSON publik di
// hw-media-cdn-mingchao.kurogame.com/akiwebsite/website2.0/json/G152/en/article/<id>.json, dibaca 22 Des 2026), ekspor Discord resminya dari
// pemilik situs (game-updates, server-updates, featured-guides, guide-submission, v4x-guide-submission), dan wiki Fandom untuk data karakter.
// Data karakter: wuwa-karakter.mjs. Nama quest, event, item, dan Sonata verbatim. Tak ada yang diuji di dalam game.
// Jadwal resminya "server time" (beda tiap server); versi Indonesia memakai jam server SEA (UTC+8) dalam WIB.
//
// Wilayah, musim, dan hadiah event 4.0: dibaca dari gambar pengumuman resminya, artikel 5937, 5945, dan 6015 (24 Des 2026).
//
// Tiap versi baru (sekitar 6 minggu, dua paruh): entri update, baris K/BANNER/BAHAN, jadwal, dan key art dari gambar pertama patch notes-nya.
import { build, PANDUAN } from "./wuwa-build.mjs";
import { BAHAN, BANNER, karakter, potret } from "./wuwa-karakter.mjs";
import { sumberTopik } from "./wuwa-sumber.mjs";
import { topik } from "./wuwa-topik.mjs";
import { fotoWilayah, tim, wilayah } from "./wuwa-wilayah.mjs";

const t = (id, en) => ({ id, en });
const A = "https://wutheringwaves.kurogames.com/en/main/news/detail/";
/** Gambar resmi Kuro Games per update, 768 px dan 1200 px: public/assets/catatan/wuwa/. */
const gambar = (berkas, id, en) => ({ src: `/assets/catatan/wuwa/${berkas}.webp`, besar: `/assets/catatan/wuwa/${berkas}-1200.webp`, lebar: 768, tinggi: 432, id, en });
const versi = (v, judul) => gambar(v, `Gambar resmi Wuthering Waves versi ${v}, ${judul}`, `Official art for Wuthering Waves version ${v}, ${judul}`);
const banner = (berkas, nama, siapa) => gambar(berkas, `Gambar resmi banner ${nama} dengan ${siapa}`, `Official art for the ${nama} banner with ${siapa}`);

/** Halaman panduan satu Resonator, untuk namanya di tabel Karakter. */
const halamanKarakter = (nama, l) => { const a = topik.find((x) => x.kelas.nama === nama); return a ? `/${l}/game/wuthering-waves/${l === "id" ? "panduan" : "guide"}/${a.kelas.slug}/` : null; };

const UPDATE = [
  {
    // Tampil sendiri begitu paruh keduanya mulai (lihat `tayang` di bawah). Ganti gambarnya dengan banner Lucielle begitu terbit.
    waktu: "2027-01-14T02:00:00Z", kode: [], url: A + "5881",
    gambar: versi("4.0", "Homebound, Into Twilight, Scars and All"),
    id: ["Lucielle, dengan Qingxiao dan Denia kembali", "Paruh kedua versi 4.0, bersama Tales Quest Calcharo dan event login berhadiah Astrite ×800."],
    en: ["Lucielle arrives, with Qingxiao and Denia returning", "The second half of version 4.0, with Calcharo's Tales Quest and a login event worth Astrite ×800."],
    rincian: {
      id: ["Resonator 5★ baru: Lucielle (Spectro, Pistols), dengan senjata Meow", "Kembali: Qingxiao dan Denia. Rerun senjata khas mereka belum diumumkan", "Tales Quest: Dust on the Old Trail", "Event tempur Sync Simulation", "Event login Dream in the Shell, dengan livery Mechsuit Silence"],
      en: ["New 5★ Resonator: Lucielle (Spectro, Pistols), with the weapon Meow", "Returning: Qingxiao and Denia. Reruns of their signature weapons are not announced yet", "Tales Quest: Dust on the Old Trail", "Sync Simulation combat event", "Dream in the Shell login event, with the Mechsuit livery Silence"],
    },
  },
  {
    // Rilis 03.00 UTC. Jamnya sedikit di belakang supaya dua ringkasan otomatis dari channel resminya (04.15) tak tampil dobel.
    waktu: "2026-12-22T04:16:00Z", besar: true, kode: ["NEWFEDERATION", "CHAPTEROFTHEYEAR", "MECHREADY"], url: A + "6037",
    gambar: versi("4.0", "Homebound, Into Twilight, Scars and All"),
    id: ["Version 4.0: Homebound, Into Twilight, Scars and All", "Wilayah baru Sierra Buffalo di New Federation, Main Quest Chapter V, dan Strider Mechsuit gratis untuk semua pemain."],
    en: ["Version 4.0: Homebound, Into Twilight, Scars and All", "The new region Sierra Buffalo in the New Federation, Main Quest Chapter V, and a free Strider Mechsuit for everyone."],
    rincian: {
      id: ["Resonator 5★ baru: Anna (Fusion, Rectifier), dengan senjata Nightmare's Desire", "Kembali: Aemeath dan Mornye, plus kolaborasi Lucy dan Rebecca untuk terakhir kali", "Main Quest Chapter V Act I: Rustbone's Plaint", "Mode Off-Tune baru, Tune Concord, dan Sonata baru Vow for Tomorrow dan Thorns of Ambition", "Kompensasi maintenance Astrite ×300 dan Crystal Solvent ×2, kompensasi bug Astrite ×300", "Hadiah lewat mail: Radiant Tide ×10 dan Crystal Solvent ×10", "Syarat minimal naik ke iOS 15.0 dan macOS 15.0, dan ukuran di PC berkurang sekitar 20 GB"],
      en: ["New 5★ Resonator: Anna (Fusion, Rectifier), with the weapon Nightmare's Desire", "Returning: Aemeath and Mornye, plus the Lucy and Rebecca collab for the last time", "Main Quest Chapter V Act I: Rustbone's Plaint", "A new Off-Tune mode, Tune Concord, and the new Sonata Effects Vow for Tomorrow and Thorns of Ambition", "Maintenance compensation Astrite ×300 and Crystal Solvent ×2, bug fix compensation Astrite ×300", "Mail gift: Radiant Tide ×10 and Crystal Solvent ×10", "Minimum systems are now iOS 15.0 and macOS 15.0, and the PC client is about 20 GB smaller"],
    },
  },
  {
    waktu: "2026-12-03T02:00:00Z", kode: [], url: A + "5830",
    gambar: banner("3.8-yangyang-xuanling", "Voices on Azure Feathers", "Yangyang: Xuanling"),
    id: ["Yangyang: Xuanling, Suisui, dan Hiyuki kembali", "Paruh kedua versi 3.8, sampai 21 Desember."],
    en: ["Yangyang: Xuanling, Suisui and Hiyuki return", "The second half of version 3.8, until 21 December."],
    rincian: {
      id: ["Banner: Voices on Azure Feathers, Blessings From Dewy Winds, dan Thousand Futures Mirrored in Snow", "Senjata: Azure Oath, Firstlight's Herald, dan Frostburn"],
      en: ["Banners: Voices on Azure Feathers, Blessings From Dewy Winds and Thousand Futures Mirrored in Snow", "Weapons: Azure Oath, Firstlight's Herald and Frostburn"],
    },
  },
  {
    waktu: "2026-11-12T03:00:00Z", besar: true, kode: ["TRAINOFSOULS", "BLOOMINGFLOWERS", "SCHOOLLIFE"], url: A + "5783",
    gambar: versi("3.8", "Lilies in a Dying Dream"),
    id: ["Version 3.8: Lilies in a Dying Dream", "Penutup Chapter IV di Train of Souls, bersama Lily."],
    en: ["Version 3.8: Lilies in a Dying Dream", "The end of Chapter IV aboard the Train of Souls, with Lily."],
    rincian: {
      id: ["Resonator 5★ baru: Lily (Spectro, Pistols), dengan senjata Lullaby", "Kembali: Sigrika dan Qiuyuan", "Banner pilihan Starpath Reverbs II: Camellya, Roccia, Phoebe, atau Brant", "Main Quest Chapter IV Act V: A Bouquet for Tomorrow", "Event Second Coming of Solaris: Unwritten Dreams", "Fitur baru Blitz Mode dan Resonator Ascension Planner", "Deluxe Outfit Hiyuki: Lune Noire"],
      en: ["New 5★ Resonator: Lily (Spectro, Pistols), with the weapon Lullaby", "Returning: Sigrika and Qiuyuan", "Starpath Reverbs II, a banner where you pick Camellya, Roccia, Phoebe or Brant", "Main Quest Chapter IV Act V: A Bouquet for Tomorrow", "Second Coming of Solaris: Unwritten Dreams event", "New features: Blitz Mode and the Resonator Ascension Planner", "Hiyuki's Deluxe Outfit, Lune Noire"],
    },
  },
  {
    waktu: "2026-10-22T02:00:00Z", kode: [], url: A + "5668",
    gambar: banner("3.7-lynae", "Undefined Spectrum", "Lynae"),
    id: ["Suoming, dengan Lucilla dan Lynae kembali", "Paruh kedua versi 3.7, sampai 11 November."],
    en: ["Suoming arrives, with Lucilla and Lynae returning", "The second half of version 3.7, until 11 November."],
    rincian: {
      id: ["Resonator 5★ baru: Suoming (Electro, Sword), dengan senjata Unspoken Rue", "Senjata yang kembali: Freeze Frame dan Spectrum Blaster"],
      en: ["New 5★ Resonator: Suoming (Electro, Sword), with the weapon Unspoken Rue", "Returning weapons: Freeze Frame and Spectrum Blaster"],
    },
  },
  {
    waktu: "2026-09-30T03:00:00Z", besar: true, kode: ["FALLINGSANCTUM", "FINDSENTINEL", "WAKINGMOON", "STARRYSTAGE2", "KEEPONSHINING"], url: A + "5571",
    gambar: versi("3.7", "Prism's Illusion, Heart's Illumination"),
    id: ["Version 3.7: Prism's Illusion, Heart's Illumination", "Puncak cerita Xuanfang di Simulacrum Nexus of Mengzhou, bersama Hsin."],
    en: ["Version 3.7: Prism's Illusion, Heart's Illumination", "The climax of the Xuanfang story in the Simulacrum Nexus of Mengzhou, with Hsin."],
    rincian: {
      id: ["Resonator 5★ baru: Hsin (Electro, Rectifier), dengan senjata Blooming Jadehaven", "Kembali: Chisa dan Iuno", "Main Quest Chapter IV Act IV: Simulacrum of the Heart", "Jenis quest baru, Tales Quest, dimulai dengan Moonlike Heart, Mortal Longing", "Sonata baru: Heart of Sworn Vigil, Flash of Electric Reflection, dan Flower of Tinged Yearning", "Echo yang sama sekarang ditumpuk di Backpack", "Dua kode Oktober datang dari program Solaris Starry Stage Season 2"],
      en: ["New 5★ Resonator: Hsin (Electro, Rectifier), with the weapon Blooming Jadehaven", "Returning: Chisa and Iuno", "Main Quest Chapter IV Act IV: Simulacrum of the Heart", "A new quest type, Tales Quest, starting with Moonlike Heart, Mortal Longing", "New Sonata Effects: Heart of Sworn Vigil, Flash of Electric Reflection and Flower of Tinged Yearning", "Identical Echoes now stack in the Backpack", "Two October codes came from the Solaris Starry Stage Season 2 program"],
    },
  },
  {
    waktu: "2026-09-10T02:00:00Z", kode: [], url: A + "5431",
    gambar: banner("3.6-hiyuki", "Thousand Futures Mirrored in Snow", "Hiyuki"),
    id: ["Jingran, dengan Hiyuki dan Mornye kembali", "Paruh kedua versi 3.6, sampai 29 September."],
    en: ["Jingran arrives, with Hiyuki and Mornye returning", "The second half of version 3.6, until 29 September."],
    rincian: {
      id: ["Resonator 5★ baru: Jingran (Fusion, Broadblade), dengan senjata Thousandfold Deliverance", "Senjata yang kembali: Frostburn dan Starfield Calibrator"],
      en: ["New 5★ Resonator: Jingran (Fusion, Broadblade), with the weapon Thousandfold Deliverance", "Returning weapons: Frostburn and Starfield Calibrator"],
    },
  },
  {
    waktu: "2026-08-20T03:00:00Z", besar: true, kode: ["HEARTOFSWORD", "ETERNALFLAME", "THEANSWER"], url: A + "5357",
    gambar: versi("3.6", "Lamplight in Mirage, Sword's Resolve in Heart"),
    id: ["Version 3.6: Lamplight in Mirage, Sword's Resolve in Heart", "Lokasi baru Xuanyuan Domain dan lanjutan cerita Mengzhou, bersama Qingxiao."],
    en: ["Version 3.6: Lamplight in Mirage, Sword's Resolve in Heart", "The new Xuanyuan Domain location and more of the Mengzhou story, with Qingxiao."],
    rincian: {
      id: ["Resonator 5★ baru: Qingxiao (Aero, Sword), dengan senjata Glint of Clouds", "Kembali: Denia", "Main Quest Chapter IV Act III: Song of the Heart Sword, lalu segue The Nethermancer's Requiem", "Event Resonance Sim Realm dan Second Coming of Solaris: Coded Deception", "Fitur baru Mail Favorites, dan rekomendasi Echo yang lebih rinci"],
      en: ["New 5★ Resonator: Qingxiao (Aero, Sword), with the weapon Glint of Clouds", "Returning: Denia", "Main Quest Chapter IV Act III: Song of the Heart Sword, then the segue The Nethermancer's Requiem", "Resonance Sim Realm and Second Coming of Solaris: Coded Deception events", "New Mail Favorites feature and more detailed Echo recommendations"],
    },
  },
  {
    waktu: "2026-07-30T02:00:00Z", kode: [], url: A + "5220",
    gambar: banner("3.5-aemeath", "Take Flight in Spring", "Aemeath"),
    id: ["Suisui, dengan Aemeath kembali", "Paruh kedua versi 3.5, sampai 19 Agustus."],
    en: ["Suisui arrives, with Aemeath returning", "The second half of version 3.5, until 19 August."],
    rincian: {
      id: ["Resonator 5★ baru: Suisui (Glacio, Rectifier), dengan senjata Firstlight's Herald", "Senjata yang kembali: Everbright Polestar"],
      en: ["New 5★ Resonator: Suisui (Glacio, Rectifier), with the weapon Firstlight's Herald", "Returning weapon: Everbright Polestar"],
    },
  },
  {
    waktu: "2026-07-10T03:00:00Z", besar: true, kode: ["MECHANISMCITY", "INTOTHEFOG", "REUNION"], url: A + "5091",
    gambar: versi("3.5", "Blade of Past Resounds, Lingering Dream Hymns"),
    id: ["Version 3.5: Blade of Past Resounds, Lingering Dream Hymns", "Wilayah baru Mengzhou: Land of Xuanfang, dua babak Chapter IV, dan Rover: Electro."],
    en: ["Version 3.5: Blade of Past Resounds, Lingering Dream Hymns", "The new region Mengzhou: Land of Xuanfang, two acts of Chapter IV, and Rover: Electro."],
    rincian: {
      id: ["Resonator 5★ baru: Yangyang: Xuanling (Havoc, Sword), dengan senjata Azure Oath", "Kembali: Lynae dan Luuk Herssen", "Reverb Convene pertama, banner karakter lama yang bisa dipilih", "Main Quest Chapter IV Act I: The Wind Before the Storm, dan Act II: Xuanling Sings, Storm Quelled", "Sonata baru: Lamp of Nether Road, Heart of Evil's Purge, dan Song of Feathered Trace", "Konten permanen baru: Mingshen Notices"],
      en: ["New 5★ Resonator: Yangyang: Xuanling (Havoc, Sword), with the weapon Azure Oath", "Returning: Lynae and Luuk Herssen", "The first Reverb Convene, a banner where you choose an older character", "Main Quest Chapter IV Act I: The Wind Before the Storm, and Act II: Xuanling Sings, Storm Quelled", "New Sonata Effects: Lamp of Nether Road, Heart of Evil's Purge and Song of Feathered Trace", "New permanent content: Mingshen Notices"],
    },
  },
  {
    waktu: "2026-06-08T03:00:00Z", besar: true, kode: ["STRANGEVISITORS", "BEYONDTHEDOOR", "SAYCHEESE"], url: A + "4819",
    gambar: banner("3.4-lucilla", "Tomorrow in the Frame", "Lucilla"),
    id: ["Version 3.4: The Dream Not Dreamed", "Kolaborasi Cyberpunk: Edgerunners, dengan Rebecca gratis dari event login."],
    en: ["Version 3.4: The Dream Not Dreamed", "The Cyberpunk: Edgerunners collab, with Rebecca free from a login event."],
    rincian: {
      id: ["Resonator kolaborasi: Lucy (Spectro) dan Rebecca (Electro), keduanya Pistols", "Resonator 5★ baru: Lucilla (Glacio, Rectifier) mulai 13 Juni, dengan senjata Freeze Frame", "Cartethyia kembali mulai 18 Juni", "Cerita kolaborasi: At Dream's Edge", "Main Quest Chapter III segue: We Choose the Sky"],
      en: ["Collab Resonators: Lucy (Spectro) and Rebecca (Electro), both Pistols", "New 5★ Resonator: Lucilla (Glacio, Rectifier) from 13 June, with the weapon Freeze Frame", "Cartethyia returned from 18 June", "Collab story: At Dream's Edge", "Main Quest Chapter III segue: We Choose the Sky"],
    },
  },
  {
    waktu: "2026-05-21T02:00:00Z", kode: [], url: A + "4691",
    gambar: banner("3.3-denia", "False Promise for Tomorrow", "Denia"),
    id: ["Denia, dengan Chisa dan Phrolova kembali", "Paruh kedua versi 3.3, sampai 7 Juni."],
    en: ["Denia arrives, with Chisa and Phrolova returning", "The second half of version 3.3, until 7 June."],
    rincian: {
      id: ["Resonator 5★ baru: Denia (Fusion, Rectifier), dengan senjata Forged Dwarf Star", "Hadiah anniversary kedua mulai 23 Mei: Radiant Tide ×10 lagi"],
      en: ["New 5★ Resonator: Denia (Fusion, Rectifier), with the weapon Forged Dwarf Star", "A second anniversary gift from 23 May: another Radiant Tide ×10"],
    },
  },
  {
    waktu: "2026-04-30T03:00:00Z", besar: true, kode: ["FACEALEPH1", "2NDANNIVERSARY", "EVERSHINE"], url: A + "4613",
    gambar: versi("3.3", "Reverbs From the End of Galaxies"),
    id: ["Version 3.3: Reverbs From the End of Galaxies", "Anniversary kedua, area Dimmr Plains, dan Hiyuki."],
    en: ["Version 3.3: Reverbs From the End of Galaxies", "The second anniversary, the Dimmr Plains area, and Hiyuki."],
    rincian: {
      id: ["Resonator 5★ baru: Hiyuki (Glacio, Sword), dengan senjata Frostburn", "Kembali: Mornye dan Iuno", "Main Quest Chapter III Act V: Starlights from Yesterdays", "Event login anniversary: Radiant Tide ×10 dan Crystal Solvent ×10", "Sonata baru: Reel of Spliced Memories dan Wishes of Quiet Snowfall", "Sistem aksesori outfit, dan konten permanen Into the Land of Paradox"],
      en: ["New 5★ Resonator: Hiyuki (Glacio, Sword), with the weapon Frostburn", "Returning: Mornye and Iuno", "Main Quest Chapter III Act V: Starlights from Yesterdays", "Anniversary login event: Radiant Tide ×10 and Crystal Solvent ×10", "New Sonata Effects: Reel of Spliced Memories and Wishes of Quiet Snowfall", "Outfit accessories, and the permanent event Into the Land of Paradox"],
    },
  },
  {
    waktu: "2026-03-19T03:00:00Z", besar: true, kode: ["DARKSIDE", "RABBITHOLE", "RUNEREADER"], url: A + "4447",
    gambar: versi("3.2", "Resolution to Illuminate the Shadows"),
    id: ["Version 3.2: Resolution to Illuminate the Shadows", "Sigrika, dan mode sulit berulang yang baru, Endstate Matrix."],
    en: ["Version 3.2: Resolution to Illuminate the Shadows", "Sigrika, and Endstate Matrix, a new high-difficulty recurring challenge."],
    rincian: {
      id: ["Resonator 5★ baru: Sigrika (Aero, Gauntlets), dengan senjata Solsworn Ciphers", "Kembali: Qiuyuan, lalu Lynae, Zani, dan Phoebe mulai 9 April", "Main Quest Chapter III Act IV: Gold Suspended in Shadows", "Echo di bawah 5★ bisa ditandai otomatis untuk dibuang"],
      en: ["New 5★ Resonator: Sigrika (Aero, Gauntlets), with the weapon Solsworn Ciphers", "Returning: Qiuyuan, then Lynae, Zani and Phoebe from 9 April", "Main Quest Chapter III Act IV: Gold Suspended in Shadows", "Echoes below 5★ can be marked for discard automatically"],
    },
  },
  {
    waktu: "2026-02-26T02:00:00Z", kode: [], url: A + "4321",
    gambar: banner("3.1-luuk-herssen", "When Winter Thaws", "Luuk Herssen"),
    id: ["Luuk Herssen, dengan Galbrena kembali", "Paruh kedua versi 3.1, sampai 18 Maret."],
    en: ["Luuk Herssen arrives, with Galbrena returning", "The second half of version 3.1, until 18 March."],
    rincian: {
      id: ["Resonator 5★ baru: Luuk Herssen (Spectro, Gauntlets), dengan senjata Daybreaker's Spine", "Senjata yang kembali: Lux & Umbra"],
      en: ["New 5★ Resonator: Luuk Herssen (Spectro, Gauntlets), with the weapon Daybreaker's Spine", "Returning weapon: Lux & Umbra"],
    },
  },
  {
    waktu: "2026-02-05T03:00:00Z", besar: true, kode: ["PAPERPLANE", "WARMSUNLIGHT", "JOURNEYWELL"], url: A + "4188",
    gambar: versi("3.1", "For You Who Walk in Snow"),
    id: ["Version 3.1: For You Who Walk in Snow", "Frostlands Surface dibuka, bersama Aemeath dan outfit gratis untuk Rover."],
    en: ["Version 3.1: For You Who Walk in Snow", "Frostlands Surface opens, with Aemeath and a free outfit for Rover."],
    rincian: {
      id: ["Resonator 5★ baru: Aemeath (Fusion, Sword), dengan senjata Everbright Polestar", "Kembali: Chisa dan Lupa", "Main Quest Chapter III Act III: The Star That Voyages Far, yang memberi outfit Rover Perpetual Spark", "Sonata baru: Trailblazing Star, Chromatic Foam, dan Sound of True Name", "Lima Echo 5★ bisa digabung jadi satu dengan Sonata pilihanmu"],
      en: ["New 5★ Resonator: Aemeath (Fusion, Sword), with the weapon Everbright Polestar", "Returning: Chisa and Lupa", "Main Quest Chapter III Act III: The Star That Voyages Far, which gives Rover's Perpetual Spark outfit", "New Sonata Effects: Trailblazing Star, Chromatic Foam and Sound of True Name", "Five 5★ Echoes can be merged into one with a Sonata Effect of your choice"],
    },
  },
  {
    waktu: "2026-01-15T02:00:00Z", kode: [], url: A + "4009",
    gambar: banner("3.0-mornye", "Distant May the Starlights Be", "Mornye"),
    id: ["Mornye, dengan Augusta dan Iuno kembali", "Paruh kedua versi 3.0, sampai 4 Februari."],
    en: ["Mornye arrives, with Augusta and Iuno returning", "The second half of version 3.0, until 4 February."],
    rincian: {
      id: ["Resonator 5★ baru: Mornye (Fusion, Broadblade), dengan senjata Starfield Calibrator", "Senjata yang kembali: Thunderflare Dominion dan Moongazer's Sigil"],
      en: ["New 5★ Resonator: Mornye (Fusion, Broadblade), with the weapon Starfield Calibrator", "Returning weapons: Thunderflare Dominion and Moongazer's Sigil"],
    },
  },
  {
    waktu: "2025-12-25T03:00:00Z", besar: true, kode: ["BACKTOSCHOOL", "HITTHEROAD", "STARCHASER"], url: A + "3920",
    gambar: versi("3.0", "We Who See the Stars"),
    id: ["Version 3.0: We Who See the Stars", "Wilayah baru Lahai-Roi, Startorch Academy, dan Expedition Motorbike."],
    en: ["Version 3.0: We Who See the Stars", "The new region Lahai-Roi, Startorch Academy, and the Expedition Motorbike."],
    rincian: {
      id: ["Resonator 5★ baru: Lynae (Spectro, Pistols), dengan senjata Spectrum Blaster", "Kembali: Cartethyia dan Ciaccona", "Lima senjata 5★ standar baru, seri Synth Armament", "Sonata baru: Pact of Neonlight Leap, Halo of Starry Radiance, dan Rite of Gilded Revelation"],
      en: ["New 5★ Resonator: Lynae (Spectro, Pistols), with the weapon Spectrum Blaster", "Returning: Cartethyia and Ciaccona", "Five new standard 5★ weapons, the Synth Armament series", "New Sonata Effects: Pact of Neonlight Leap, Halo of Starry Radiance and Rite of Gilded Revelation"],
    },
  },
  {
    waktu: "2025-11-20T03:00:00Z", besar: true, kode: ["ENDLESSSUMMER", "CRUMBLEDCITY", "SLICEDSPACE"], url: A + "3657",
    gambar: versi("2.8", "To the City Set in Amber"),
    id: ["Version 2.8: To the City Set in Amber", "Kota Chronorift Metropolis dan Chisa."],
    en: ["Version 2.8: To the City Set in Amber", "The Chronorift Metropolis and Chisa."],
    rincian: {
      id: ["Resonator baru: Chisa (5★ Havoc, Broadblade), lalu Buling (4★ Electro, Rectifier)", "Kembali: Phoebe, lalu Phrolova dan Cantarella mulai 11 Desember", "Main Quest Chapter II Act XII: Stagnant Dawn on Wastelands", "Sonata baru: Thread of Severed Fate"],
      en: ["New Resonators: Chisa (5★ Havoc, Broadblade), then Buling (4★ Electro, Rectifier)", "Returning: Phoebe, then Phrolova and Cantarella from 11 December", "Main Quest Chapter II Act XII: Stagnant Dawn on Wastelands", "New Sonata Effect: Thread of Severed Fate"],
    },
  },
  {
    waktu: "2025-10-09T03:00:00Z", besar: true, kode: ["NOMATTERTHECOST", "RISKEVERYTHING", "FIGHTFORHOPE"], url: A + "3412",
    gambar: versi("2.7", "Dawn Breaks on Dark Tides"),
    id: ["Version 2.7: Dawn Breaks on Dark Tides", "Dua babak Chapter II, bersama Galbrena dan Qiuyuan."],
    en: ["Version 2.7: Dawn Breaks on Dark Tides", "Two acts of Chapter II, with Galbrena and Qiuyuan."],
    rincian: {
      id: ["Resonator 5★ baru: Galbrena (Fusion, Pistols), lalu Qiuyuan (Aero, Sword) mulai 30 Oktober", "Kembali: Lupa, lalu Zani mulai 30 Oktober", "Main Quest Chapter II Act X: The Bygone Shall Always Return, dan Act XI: Dawn Breaks on Dark Tides", "Sonata baru: Flamewing's Shadow"],
      en: ["New 5★ Resonators: Galbrena (Fusion, Pistols), then Qiuyuan (Aero, Sword) from 30 October", "Returning: Lupa, then Zani from 30 October", "Main Quest Chapter II Act X: The Bygone Shall Always Return, and Act XI: Dawn Breaks on Dark Tides", "New Sonata Effect: Flamewing's Shadow"],
    },
  },
  {
    waktu: "2025-08-28T03:00:00Z", besar: true, kode: ["BURNINGSUN", "MOONLIGHT", "FACETHEFATE"], url: A + "3194",
    gambar: versi("2.6", "By Sun's Scourge, By Moon's Revelation"),
    id: ["Version 2.6: By Sun's Scourge, By Moon's Revelation", "Area Sanguis Plateaus, bersama Augusta dan Iuno."],
    en: ["Version 2.6: By Sun's Scourge, By Moon's Revelation", "The Sanguis Plateaus area, with Augusta and Iuno."],
    rincian: {
      id: ["Resonator 5★ baru: Augusta (Electro, Broadblade), lalu Iuno (Aero, Gauntlets) mulai 17 September", "Kembali: Carlotta dan Shorekeeper, lalu Ciaccona", "Main Quest Chapter II Act VIII: By Sun's Burning Hand, dan Act IX: By Moon's Fated Light", "Sonata baru: Crown of Valor dan Law of Harmony"],
      en: ["New 5★ Resonators: Augusta (Electro, Broadblade), then Iuno (Aero, Gauntlets) from 17 September", "Returning: Carlotta and Shorekeeper, then Ciaccona", "Main Quest Chapter II Act VIII: By Sun's Burning Hand, and Act IX: By Moon's Fated Light", "New Sonata Effects: Crown of Valor and Law of Harmony"],
    },
  },
  {
    waktu: "2025-07-24T03:00:00Z", besar: true, kode: ["ILLUSIONHAUNTS", "DREAMSPERSIST", "THISISFINALE"], url: A + "2966",
    gambar: versi("2.5", "Unfading Melody of Life"),
    id: ["Version 2.5: Unfading Melody of Life", "Fabricatorium of the Deep, bersama Phrolova."],
    en: ["Version 2.5: Unfading Melody of Life", "The Fabricatorium of the Deep, with Phrolova."],
    rincian: {
      id: ["Resonator 5★ baru: Phrolova (Havoc, Rectifier), dengan senjata Lethean Elegy", "Kembali: Roccia, lalu Cantarella dan Brant mulai 14 Agustus", "Main Quest Chapter II Act VII: Dreamcatchers in the Secret Gardens", "Nightmare Purification: Echo Nightmare harian tanpa Waveplate", "Sonata baru: Dream of the Lost"],
      en: ["New 5★ Resonator: Phrolova (Havoc, Rectifier), with the weapon Lethean Elegy", "Returning: Roccia, then Cantarella and Brant from 14 August", "Main Quest Chapter II Act VII: Dreamcatchers in the Secret Gardens", "Nightmare Purification: daily Nightmare Echoes without spending Waveplates", "New Sonata Effect: Dream of the Lost"],
    },
  },
  {
    waktu: "2025-06-12T03:00:00Z", besar: true, kode: ["SHADOWOFGLORY", "FLAMESOFHEART", "AGONISON", "SOLARISSEASIDESTORY", "SUMMERSHALLNOTFADE"], url: A + "2801",
    gambar: versi("2.4", "Lightly We Toss the Crown"),
    id: ["Version 2.4: Lightly We Toss the Crown", "Kota gladiator Septimont, bersama Cartethyia dan Lupa."],
    en: ["Version 2.4: Lightly We Toss the Crown", "The gladiator city of Septimont, with Cartethyia and Lupa."],
    rincian: {
      id: ["Resonator 5★ baru: Cartethyia (Aero, Sword), lalu Lupa (Fusion, Broadblade) mulai 3 Juli", "Main Quest Chapter II Act V: Shadow of Glory, dan Act VI: Flames of Heart", "Sonata baru: Windward Pilgrimage dan Flaming Clawprint", "Tantangan permanen Banners Never Fall", "Dua kode Juni datang dari program Solaris Seaside Story"],
      en: ["New 5★ Resonators: Cartethyia (Aero, Sword), then Lupa (Fusion, Broadblade) from 3 July", "Main Quest Chapter II Act V: Shadow of Glory, and Act VI: Flames of Heart", "New Sonata Effects: Windward Pilgrimage and Flaming Clawprint", "Banners Never Fall, a permanent challenge", "Two June codes came from the Solaris Seaside Story program"],
    },
  },
  {
    waktu: "2025-04-29T03:00:00Z", besar: true, kode: ["1STANNIVERSARY", "EVERFLOWING", "WITHYOU"], url: A + "2561",
    gambar: versi("2.3", "Fiery Arpeggio of Summer Reunion"),
    id: ["Version 2.3: Fiery Arpeggio of Summer Reunion", "Anniversary pertama, bersama Zani dan Ciaccona."],
    en: ["Version 2.3: Fiery Arpeggio of Summer Reunion", "The first anniversary, with Zani and Ciaccona."],
    rincian: {
      id: ["Resonator 5★ baru: Zani (Spectro, Gauntlets), lalu Ciaccona (Aero, Pistols) mulai 22 Mei", "Banner anniversary dengan sepuluh karakter lama yang bisa dipilih", "Event Cubie Derby dan Cube, Cubic n Cubie", "Fitur baru: hadiah ulang tahun, Glossary, dan Data Modification"],
      en: ["New 5★ Resonators: Zani (Spectro, Gauntlets), then Ciaccona (Aero, Pistols) from 22 May", "Anniversary banners with ten older characters to choose from", "Cubie Derby and Cube, Cubic n Cubie events", "New features: birthday gifts, the Glossary and Data Modification"],
    },
  },
  {
    waktu: "2025-03-27T03:00:00Z", besar: true, kode: ["IMPERATOR", "LEVIATHAN", "WHOAMI"], url: A + "2381",
    gambar: versi("2.2", "Tangled Truth in Inverted Tower"),
    id: ["Version 2.2: Tangled Truth in Inverted Tower", "Area Avinoleum, Cantarella, dan Rover: Aero."],
    en: ["Version 2.2: Tangled Truth in Inverted Tower", "The Avinoleum area, Cantarella, and Rover: Aero."],
    rincian: {
      id: ["Resonator 5★ baru: Cantarella (Havoc, Rectifier), dengan senjata Whispers of Sirens", "Kembali: Camellya, lalu Shorekeeper mulai 17 April", "Main Quest Chapter II Act IV: The Maiden, The Defier, The Death Crier, yang membuka Rover: Aero", "Sonata baru: Gusts of Welkin"],
      en: ["New 5★ Resonator: Cantarella (Havoc, Rectifier), with the weapon Whispers of Sirens", "Returning: Camellya, then Shorekeeper from 17 April", "Main Quest Chapter II Act IV: The Maiden, The Defier, The Death Crier, which unlocks Rover: Aero", "New Sonata Effect: Gusts of Welkin"],
    },
  },
  {
    waktu: "2025-02-13T03:00:00Z", besar: true, kode: ["TREASUREHUNT", "VAULTOPS", "SETSAIL"], url: A + "2154",
    gambar: versi("2.1", "Waves Sing, and the Cerulean Bird Calls"),
    id: ["Version 2.1: Waves Sing, and the Cerulean Bird Calls", "Riccioli Islands dan Vault Underground, bersama Phoebe dan Brant."],
    en: ["Version 2.1: Waves Sing, and the Cerulean Bird Calls", "The Riccioli Islands and the Vault Underground, with Phoebe and Brant."],
    rincian: {
      id: ["Resonator 5★ baru: Phoebe (Spectro, Rectifier), lalu Brant (Fusion, Sword) mulai 6 Maret", "Changli kembali mulai 6 Maret", "Tantangan permanen Whimpering Wastes, dan mode mingguan Fantasies of the Thousand Gateways", "Fitur baru: saran Echo, preset Echo, dan filter stat"],
      en: ["New 5★ Resonators: Phoebe (Spectro, Rectifier), then Brant (Fusion, Sword) from 6 March", "Changli returned from 6 March", "Whimpering Wastes, a permanent challenge, and the weekly mode Fantasies of the Thousand Gateways", "New features: Echo suggestions, Echo presets and stat filters"],
    },
  },
  {
    waktu: "2025-01-02T03:00:00Z", besar: true, kode: ["GETREADY", "OFFWEGO", "JOINCARNEVALE", "STARRYSTAGE", "ALLEYESONUS"], url: A + "1912",
    gambar: versi("2.0", "All Silent Souls Can Sing"),
    id: ["Version 2.0: All Silent Souls Can Sing", "Wilayah kedua, Rinascita, bersama Carlotta dan Roccia."],
    en: ["Version 2.0: All Silent Souls Can Sing", "The second region, Rinascita, with Carlotta and Roccia."],
    rincian: {
      id: ["Resonator 5★ baru: Carlotta (Glacio, Pistols), lalu Roccia (Havoc, Gauntlets) mulai 23 Januari", "Kembali: Zhezhi, lalu Jinhsi", "Main Quest Chapter II dari prolog sampai Act III", "Outfit karakter pertama di gamenya", "Dua kode Januari datang dari program karya penggemar 2025"],
      en: ["New 5★ Resonators: Carlotta (Glacio, Pistols), then Roccia (Havoc, Gauntlets) from 23 January", "Returning: Zhezhi, then Jinhsi", "Main Quest Chapter II from the prologue to Act III", "The game's first character outfits", "Two January codes came from the 2025 Fan Creation Special Program"],
    },
  },
  {
    waktu: "2024-11-14T03:00:00Z", besar: true, kode: [], url: A + "1647",
    gambar: versi("1.4", "When the Night Knocks"),
    id: ["Version 1.4: When the Night Knocks", "Camellya dan event besar di Somnoire."],
    en: ["Version 1.4: When the Night Knocks", "Camellya and a large event set in the Somnoire."],
    rincian: {
      id: ["Resonator baru: Camellya (5★ Havoc, Sword), lalu Lumi (4★ Electro, Broadblade)", "Yinlin dan Xiangli Yao kembali mulai 12 Desember", "Event Dreamscape Odyssey", "Fitur baru Weapon Projection"],
      en: ["New Resonators: Camellya (5★ Havoc, Sword), then Lumi (4★ Electro, Broadblade)", "Yinlin and Xiangli Yao returned from 12 December", "Dreamscape Odyssey event", "New Weapon Projection feature"],
    },
  },
  {
    waktu: "2024-09-29T03:00:00Z", besar: true, kode: ["SHOREKEEPER", "BLACKSHORES", "FORYOU"], url: A + "1454",
    gambar: versi("1.3", "To the Shore's End"),
    id: ["Version 1.3: To the Shore's End", "Cerita Black Shores, bersama Shorekeeper."],
    en: ["Version 1.3: To the Shore's End", "The Black Shores story, with the Shorekeeper."],
    rincian: {
      id: ["Resonator baru: Shorekeeper (5★ Spectro, Rectifier), lalu Youhu (4★ Glacio, Gauntlets)", "Jiyan kembali mulai 24 Oktober", "Main Quest Chapter I Act VIII: To the Shore's End"],
      en: ["New Resonators: Shorekeeper (5★ Spectro, Rectifier), then Youhu (4★ Glacio, Gauntlets)", "Jiyan returned from 24 October", "Main Quest Chapter I Act VIII: To the Shore's End"],
    },
  },
  {
    waktu: "2024-08-15T05:00:00Z", besar: true, kode: [], url: A + "1190",
    gambar: versi("1.2", "In the Turquoise Moonglow"),
    id: ["Version 1.2: In the Turquoise Moonglow", "Zhezhi dan Xiangli Yao."],
    en: ["Version 1.2: In the Turquoise Moonglow", "Zhezhi and Xiangli Yao."],
    rincian: {
      id: ["Resonator 5★ baru: Zhezhi (Glacio, Rectifier), lalu Xiangli Yao (Electro, Gauntlets) mulai 7 September", "Waveplate yang berlebih sekarang disimpan", "Utility baru: Hoverdroid: Shooter"],
      en: ["New 5★ Resonators: Zhezhi (Glacio, Rectifier), then Xiangli Yao (Electro, Gauntlets) from 7 September", "Excess Waveplates are now stored", "New Utility: Hoverdroid: Shooter"],
    },
  },
  {
    waktu: "2024-06-28T04:00:00Z", besar: true, kode: [], url: A + "996",
    gambar: versi("1.1", "Thaw of Eons"),
    id: ["Version 1.1: Thaw of Eons", "Area baru Mt. Firmament, bersama Jinhsi dan Changli."],
    en: ["Version 1.1: Thaw of Eons", "The new Mt. Firmament area, with Jinhsi and Changli."],
    rincian: {
      id: ["Resonator 5★ baru: Jinhsi (Spectro, Broadblade), lalu Changli (Fusion, Sword) mulai 22 Juli", "Main Quest Chapter I Act VII: Thaw of Eons", "Mode Depths of Illusive Realm: Dreams Ablaze in Darkness"],
      en: ["New 5★ Resonators: Jinhsi (Spectro, Broadblade), then Changli (Fusion, Sword) from 22 July", "Main Quest Chapter I Act VII: Thaw of Eons", "Depths of Illusive Realm: Dreams Ablaze in Darkness mode"],
    },
  },
];
const tayang = (u) => Date.parse(u.waktu) <= Date.now();
const D = "https://discord.com/channels/963760374543450182/";

export default {
  halaman: {
    topik: t("Aturan Pity, Jadwal 4.0 & Mechsuit", "Pity Rules, 4.0 Schedule & Mechsuit"),
    update: t(
      "Isi tiap versi Wuthering Waves sejak 1.1, lengkap dengan karakter baru, banner yang kembali, dan kode siaran pratinjaunya.",
      "What came with every Wuthering Waves version since 1.1, with new characters, returning banners and preview stream codes.",
    ),
    panduan: t(
      "Wilayah Sierra Buffalo, jadwal dan hadiah event 4.0, aturan pity, Mechsuit, build karakter, dan kapan kode baru keluar.",
      "Sierra Buffalo's areas, the 4.0 events and rewards, pity rules, the Mechsuit, character builds, and when new codes appear.",
    ),
  },
  diperbarui: "2027-01-02T04:43:00Z",
  revisi: [
    { waktu: "2027-01-02T04:43:00Z", di: ["panduan"], id: "Ditambah: halaman Phrolova, berisi rotasi mudah enam notnya, cara memakai Hecate dari luar lapangan, tim dengan dan tanpa Cantarella, senjata pengganti, Echo, dan bahannya.", en: "Added: a page for Phrolova, with her easy six-note rotation, how to use Hecate from off the field, teams with and without Cantarella, substitute weapons, Echoes and materials." },
    { waktu: "2027-01-02T04:10:00Z", di: ["panduan"], id: "Ditambah: halaman Cartethyia, berisi rotasi mudah, cara kerja tiga pedangnya, cara menjaga stack Aero Erosion, tim dengan dan tanpa Ciaccona, build berbasis HP, senjata pengganti, dan bahannya.", en: "Added: a page for Cartethyia, with her easy rotation, how her three swords work, keeping Aero Erosion stacks up, teams with and without Ciaccona, her HP build, substitute weapons and materials." },
    { waktu: "2027-01-02T03:16:00Z", di: ["panduan"], id: "Ditambah: halaman Qiuyuan, berisi rotasi mudah, kenapa Crit. Rate 65% penting, tim dengan Sigrika, Galbrena, dan Phrolova, cara main DPS utama mulai S3, senjata pengganti, Echo, dan bahannya.", en: "Added: a page for Qiuyuan, with his easy rotation, why 65% Crit. Rate matters, teams with Sigrika, Galbrena and Phrolova, how to play him as main DPS from S3, substitute weapons, Echoes and materials." },
    { waktu: "2027-01-01T20:48:00Z", di: ["panduan"], id: "Ditambah: halaman Sigrika, berisi rotasi mudah, cara kerja Rune dan Full Stop, tim dengan Qiuyuan atau Lucilla, urutan giliran timnya, Energy Regen, senjata pengganti, Echo, dan Resonance Chain.", en: "Added: a page for Sigrika, with her easy rotation, how Runes and Full Stop work, teams with Qiuyuan or Lucilla, team turn orders, Energy Regen, substitute weapons, Echoes and Resonance Chain." },
    { waktu: "2027-01-01T20:20:00Z", di: ["panduan"], id: "Ditambah: halaman Lucilla, berisi cara mengenai Perfect Focus, pilihan mode untuk Hiyuki atau tim Echo Skill, rotasi mudah, urutan giliran timnya, senjata pengganti, Echo untuk tiap mode, dan Resonance Chain.", en: "Added: a page for Lucilla, with how to hit Perfect Focus, which mode to use for Hiyuki or Echo Skill teams, the easy rotation, team turn orders, substitute weapons, Echoes for each mode and Resonance Chain." },
    { waktu: "2027-01-01T19:42:00Z", di: ["panduan"], id: "Ditambah: halaman Lily, berisi rotasi mudah, alasan target Energy Regen 260%, tim Unison dan Echo Skill, perbandingan dengan Shorekeeper, senjata pengganti, Echo, dan Resonance Chain.", en: "Added: a page for Lily, with her easy rotation, why the target is 260% Energy Regen, Unison and Echo Skill teams, a comparison with Shorekeeper, substitute weapons, Echoes and Resonance Chain." },
    { waktu: "2027-01-01T18:12:00Z", di: ["panduan"], id: "Ditambah: halaman Chisa, berisi rotasi mudah, cara kerja gergajinya, tim dengan Xuanling, Hiyuki, Aemeath, dan Cartethyia, tim murah, senjata pengganti, Echo, dan Resonance Chain.", en: "Added: a page for Chisa, with her easy rotation, how her chainsaw works, teams with Xuanling, Hiyuki, Aemeath and Cartethyia, budget teams, substitute weapons, Echoes and Resonance Chain." },
    { waktu: "2027-01-01T17:04:00Z", di: ["panduan"], id: "Ditambah: halaman Suisui, berisi rotasi mudah, kenapa Energy Regen 260%, cara kerja heal-nya, tim dengan Hiyuki, Xuanling, dan Hsin, senjata murah, Echo, dan Resonance Chain.", en: "Added: a page for Suisui, with her easy rotation, why 260% Energy Regen matters, how her healing works, teams with Hiyuki, Xuanling and Hsin, cheap weapons, Echoes and Resonance Chain." },
    { waktu: "2027-01-01T15:42:00Z", di: ["panduan"], id: "Ditambah: halaman Luuk Herssen, berisi apakah dia masih layak dipakai, rotasi mudah dan alasannya, tim dengan Denia, Lynae, dan Sanhua, senjata pengganti, Echo, dan Resonance Chain.", en: "Added: a page for Luuk Herssen, with whether he is still worth using, his easy rotation and why it works, teams with Denia, Lynae and Sanhua, other weapons, Echoes and Resonance Chain." },
    { waktu: "2027-01-01T14:25:00Z", di: ["panduan"], id: "Ditambah di halaman Mornye: urutan main tiap tim, waktu Tune Break, Echo sementara, Endstate Matrix, dan banner berikutnya. Dikoreksi: Reactor Husk memberi 10% Energy Regen, jadi dengan Discord kamu butuh 24,2% dari substat.", en: "Added to the Mornye page: turn order for each team, Tune Break timing, temporary Echoes, Endstate Matrix and future banners. Corrected: Reactor Husk gives 10% Energy Regen, so with Discord you need 24.2% from substats." },
    { waktu: "2027-01-01T14:05:00Z", di: ["panduan"], id: "Ditambah: halaman Lynae, berisi rotasi mudah, cara memilih Tune Rupture atau Tune Strain, tim dengan Mornye, pengganti, senjata murah, Echo, dan Resonance Chain.", en: "Added: a page for Lynae, with the easy rotation, how to choose Tune Rupture or Tune Strain, teams with Mornye, replacements, cheap weapons, Echoes and Resonance Chain." },
    { waktu: "2027-01-01T13:35:00Z", di: ["panduan"], id: "Ditambah: halaman Iuno, berisi cara memilih peran support atau DPS utama, rotasi mudah, tim untuk Jingran, Augusta, dan Lynae, senjata murah, Echo, dan Resonance Chain.", en: "Added: a page for Iuno, with how to choose between support and main DPS, the easy rotation, teams for Jingran, Augusta and Lynae, cheap weapons, Echoes and Resonance Chain." },
    { waktu: "2027-01-01T12:45:00Z", di: ["panduan"], id: "Ditambah: halaman Jingran, berisi apakah dia layak ditunggu, rotasi mudah dan alasannya, cara mencapai 50.000 HP, tim Iuno dan tim murah, senjata pengganti, dan Echo.", en: "Added: a page for Jingran, with whether he is worth waiting for, his easy rotation and why it works, how to reach 50,000 HP, the Iuno team and a cheap team, other weapons and Echoes." },
    { waktu: "2027-01-01T12:00:00Z", di: ["panduan"], id: "Ditambah: halaman Shorekeeper, berisi apakah dia bisa didapat sekarang, healer pengganti, rotasi mudah dan cepat, cara mencapai Energy Regen 250%, senjata gratis, Echo, dan tim.", en: "Added: a page for Shorekeeper, with whether you can get her now, replacement healers, an easy and a faster rotation, how to reach 250% Energy Regen, free weapons, Echoes and teams." },
    { waktu: "2027-01-01T10:30:00Z", di: ["panduan"], id: "Ditambah: halaman Suoming, berisi cara memilih peran sub-DPS atau DPS utama, rotasi dengan Anna, Hsin, dan Jinhsi, tim murah, senjata, dan Echo. Dikoreksi: buff Outro Skill Anna berjalan 16 detik, bukan 14.", en: "Added: a page for Suoming, with how to choose between sub-DPS and main DPS, rotations with Anna, Hsin and Jinhsi, a cheap team, weapons and Echoes. Corrected: Anna's Outro Skill buffs last 16 seconds, not 14." },
    { waktu: "2027-01-01T09:20:00Z", di: ["panduan"], id: "Ditambah: halaman Hsin, berisi cara memilih mode Unison atau Electro Flare, rotasi tiap mode, tim gratis dengan Electro Rover, senjata, dan Echo.", en: "Added: a page for Hsin, with how to choose between Unison and Electro Flare mode, a rotation for each, a free team with Electro Rover, weapons and Echoes." },
    { waktu: "2027-01-01T09:00:00Z", di: ["panduan"], id: "Ditambah: halaman Yangyang: Xuanling, berisi rotasi mudah, tim dengan dan tanpa Chisa, senjata, Echo, dan substat yang tidak berguna untuknya.", en: "Added: a page for Yangyang: Xuanling, with the easy rotation, teams with and without Chisa, weapons, Echoes and the substats that do nothing for her." },
    { waktu: "2027-01-01T08:15:00Z", di: ["panduan"], id: "Ditambah: halaman Endstate Matrix 4.0 dengan tim untuk tiap musuh, Power Circuit, dan cara membuka skin senjatanya. Dikoreksi: Computational Support memakai Resonator 5★ limited milikmu, bukan hanya lima nama yang kami tulis sebelumnya.", en: "Added: an Endstate Matrix 4.0 page with teams for each enemy, Power Circuits and how to unlock the weapon skin. Corrected: Computational Support uses limited 5★ Resonators you own, not just the five names we listed before." },
    { waktu: "2027-01-01T07:47:00Z", di: ["panduan"], id: "Ditambah: halaman event dadu Square Up: Game of Fate, berisi tabel skor, urutan lawan, dan empat build pemain.", en: "Added: a page for the dice event Square Up: Game of Fate, with the scoring table, who to fight first and four player builds." },
    { waktu: "2026-12-31T19:35:00Z", di: ["panduan"], id: "Ditambah: delapan halaman topik, yaitu Anna, Mornye, Aemeath, Denia, Qingxiao, Hiyuki, semua versi, dan panduan pemula. Halaman karakter berisi build, rotasi, tim, bahan, dan animasi skill resmi.", en: "Added: eight topic pages for Anna, Mornye, Aemeath, Denia, Qingxiao, Hiyuki, all versions and beginners. The character pages have builds, rotations, teams, materials and official skill clips." },
  ],
  kelas: {
    topik: true,
    judul: t("Panduan per karakter dan topik", "Guides by character and topic"),
    ket: t("Halaman yang lebih rinci, dengan build, rotasi, tim, dan animasi skill resminya.", "More detailed pages, with builds, rotations, teams and official skill animations."),
  },
  gambarAtas: { src: "/assets/catatan/wuwa-atas.webp", besar: "/assets/catatan/wuwa-atas-1200.webp", lebar: 768, tinggi: 432 },
  gambarMilik: "Kuro Games",
  ringkas: t(
    "Wuthering Waves adalah action RPG open-world dari Kuro Games, dibuka 23 Mei 2024, dan versi 4.0 rilis 22 Desember 2026. Kode dari siaran pratinjaunya bernilai 300 Astrite, tapi cuma berlaku sekitar dua hari. Di luar itu, kode baru jarang keluar.",
    "Wuthering Waves is an open-world action RPG by Kuro Games that launched on 23 May 2024, with version 4.0 out on 22 December 2026. Codes from its preview streams are worth 300 Astrite but only last about two days. New codes are rare outside those streams.",
  ),
  mendatang: [
    {
      sampai: "2026-12-29T09:00:00Z",
      id: ["Endstate Matrix siklus ketiga mulai 29 Desember", "Fase pertama Nightmare's End dibuka pukul 03.00 WIB di server SEA, dan berjalan sampai maintenance versi 4.1."],
      en: ["The third Endstate Matrix cycle starts on 29 December", "Phase one of Nightmare's End opens at 04:00 server time and runs until the version 4.1 maintenance."],
    },
    {
      sampai: "2027-01-05T15:59:00Z",
      id: ["V4.0 Discord Sign-In Event sampai 5 Januari", "Hubungkan akun game di Discord resminya, lalu tekan Sign-In untuk mendapat Astrite. Hadiahnya mengikuti jumlah hari kamu sign-in, dan masuk ke Mails di game. Selesai pukul 22.59 WIB."],
      en: ["The V4.0 Discord Sign-In Event ends on 5 January", "Link your game account on the official Discord, then press Sign-In to earn Astrites. Rewards depend on how many days you sign in and arrive in your in-game Mails. It closes at 23:59 (UTC+8)."],
    },
    {
      sampai: "2027-01-08T15:59:00Z",
      id: ["Journey with Friends sampai 8 Januari", "Event Discord resminya untuk mengajak teman yang sudah lama tidak main. Kalau kalian masing-masing mencapai 60 Bounty Points, keduanya mendapat Astrite ×20. Selesai pukul 22.59 WIB."],
      en: ["Journey with Friends ends on 8 January", "An official Discord event for inviting back a friend who has not played in a while. If each of you reaches 60 Bounty Points, you both get Astrite ×20. It closes at 23:59 (UTC+8)."],
    },
    {
      sampai: "2027-01-14T14:59:00Z",
      id: ["Banner Anna, Aemeath, dan Mornye sampai 14 Januari", "Selesai pukul 08.59 WIB di server SEA. Satu jam kemudian giliran Lucielle, Qingxiao, dan Denia."],
      en: ["The Anna, Aemeath and Mornye banners end on 14 January", "They close at 09:59 server time. Lucielle, Qingxiao and Denia take over at 10:00."],
    },
    {
      sampai: "2027-02-01T16:59:00Z",
      id: ["Kolaborasi Lucy dan Rebecca berakhir 1 Februari, dan tidak akan kembali", "Banner kolaborasinya selesai pukul 10.59 WIB di server SEA. Sisa Dreamcatcher Tide, Shadowforge Tide, dan Illusive Coral lalu ditukar jadi Shell Credit ×10.000 per buah."],
      en: ["The Lucy and Rebecca collab ends on 1 February and will not return", "The collab banners close at 11:59 server time. Leftover Dreamcatcher Tides, Shadowforge Tides and Illusive Corals then turn into Shell Credit ×10,000 each."],
    },
  ],
  ejaan: [],
  ditolak: t(
    "Tukarkan di dalam game: buka Terminal, Settings, Other Settings, lalu Redemption Code. Akunmu harus sudah Union Level 2. Kalau ditolak, biasanya kodenya sudah habis, karena kode siaran pratinjau cuma berlaku sekitar dua hari.",
    "Redeem in the game: open the Terminal, Settings, Other Settings, then Redemption Code. Your account needs Union Level 2. If a code is rejected it has usually expired, because preview stream codes only last about two days.",
  ),
  // Halaman /karakter/ (lib/halaman-game.mjs).
  karakter: {
    topik: t("Build, Riwayat Banner & Bahan", "Builds, Banner History & Materials"),
    ket: t(
      "Semua Resonator Wuthering Waves: cara mendapatkannya, build yang disarankan, kapan terakhir dapat banner, dan bahan upgrade-nya.",
      "Every Wuthering Waves Resonator: how to get them, a recommended build, when they last had a banner, and their upgrade materials.",
    ),
    tabel: [
      {
        judul: t("Semua Resonator dan cara mendapatkannya", "Every Resonator and how to get them"),
        ket: t(
          "Karakter limited di atas, dari yang terbaru, lalu 5★ standar, 4★, dan Rover. Karakter limited cuma ada di banner dengan namanya sendiri. Lucielle mulai 14 Januari.",
          "Limited characters come first, newest at the top, then standard 5★, 4★ and Rover. Limited characters are only on their own banner. Lucielle arrives on 14 January.",
        ),
        kolom: { id: ["Resonator", "Rarity", "Attribute", "Senjata", "Dari"], en: ["Resonator", "Rarity", "Attribute", "Weapon", "From"] },
        data: { id: karakter("id"), en: karakter("en") }, ikon: { url: potret, kolom: [0] }, halaman: halamanKarakter,
      },
      {
        judul: t("Build tiap Resonator", "A build for each Resonator"),
        ket: t(
          "Ringkasan panduan WW Echoes di Discord resminya. Ini pendapat pemain, bukan data resmi. Senjata terbaik ditulis duluan, dan susunan Echo-nya COST 4-3-3-1-1 kecuali disebut lain. Target dihitung untuk karakter Level 90, biasanya dengan senjata khasnya. Klik versinya untuk membuka panduan lengkapnya. Panduan versi 1 dan 2 ditulis sebelum banyak Sonata baru ada, jadi cek lagi sebelum menghabiskan bahan. Lucielle dan karakter lain yang tidak ada di sini belum punya panduan di seri itu.",
          "A summary of the WW Echoes guides on the official Discord. This is player opinion, not official data. The best weapon comes first, and the Echo setup is COST 4-3-3-1-1 unless noted. Targets assume a Level 90 character, usually with their signature weapon. Select the version to open the full guide. Guides from versions 1 and 2 predate many newer Sonata Effects, so check again before spending materials. Lucielle and other characters missing here have no guide in that series yet.",
        ),
        kolom: { id: ["Resonator", "Senjata", "Sonata dan Echo utama", "Stat utama", "Substat", "Target minimal", "Peran", "Versi panduan"], en: ["Resonator", "Weapon", "Sonata and main Echo", "Main stats", "Substats", "Minimum targets", "Role", "Guide version"] },
        data: { id: build("id"), en: build("en") }, ikon: { url: potret, kolom: [0] }, tautan: { kolom: 7, url: (n) => PANDUAN[n] }, halaman: halamanKarakter,
      },
      {
        judul: t("Tim dan rotasi Anna", "Anna's teams and rotations"),
        ket: t(
          "Dari panduan WW Echoes di Discord resminya, 23 Desember. Ini pendapat pemain, bukan data resmi. A = Basic Attack, H = Heavy Attack, E = Resonance Skill, R = Resonance Liberation, Q = Echo Skill, dan n berarti ulangi sampai penuh. Tiap karakter bertahan sampai Concerto Energy penuh, lalu ganti. Rotasi untuk Lupa, Suisui, dan Hiyuki ada di kartu rotasi yang ditautkan di halaman Panduan.",
          "From the WW Echoes guide on the official Discord, 23 December. This is player opinion, not official data. A = Basic Attack, H = Heavy Attack, E = Resonance Skill, R = Resonance Liberation, Q = Echo Skill, and n means repeat until full. Each character stays in until Concerto Energy is full, then swaps. Rotations with Lupa, Suisui and Hiyuki are on the rotation cards linked from the Guide page.",
        ),
        kolom: { id: ["Karakter utama", "Teman tim", "Mode Anna", "Urutan serangan"], en: ["Main carry", "Teammates", "Anna's mode", "Attack order"] },
        data: { id: tim("id"), en: tim("en") }, ikon: { url: potret, kolom: [0, 1] },
      },
      {
        judul: t("Riwayat banner karakter limited", "Banner history of limited characters"),
        ket: t(
          "Dari pengumuman resminya, termasuk paruh kedua versi 4.0. Tanggalnya jam server. Banner pilihan tidak dihitung: Anniversary (April dan Mei 2025) dan Starpath Reverbs (Juli dan November 2026). Jiyan, Yinlin, Jinhsi, Changli, Zhezhi, dan Xiangli Yao terakhir bisa dipilih di Starpath Reverbs pertama, sedangkan Camellya, Roccia, Phoebe, dan Brant di yang kedua.",
          "From the official notices, including the second half of version 4.0. Dates are server time. Banners where you pick the character are not counted: Anniversary (April and May 2025) and Starpath Reverbs (July and November 2026). Jiyan, Yinlin, Jinhsi, Changli, Zhezhi and Xiangli Yao were last available in the first Starpath Reverbs, and Camellya, Roccia, Phoebe and Brant in the second.",
        ),
        kolom: { id: ["Resonator", "Banner", "Banner terakhir", "Pertama", "Kali", "Senjata khas"], en: ["Resonator", "Banner", "Last banner", "First", "Times", "Signature weapon"] },
        data: BANNER, ikon: { url: potret, kolom: [0] },
      },
      {
        judul: t("Bahan upgrade tiap Resonator", "Upgrade materials for each Resonator"),
        ket: t(
          "Nama di luar kurung adalah bosnya, dan di dalam kurung bahannya. Bahan musuh dan Forgery punya empat tingkat; yang ditulis adalah keluarga bahannya dan tingkat Forgery tertinggi. Datanya dari wiki komunitas. Bahan Anna dari panduan pemain di Discord resminya, dan bahan Lucielle belum diumumkan.",
          "The name outside the brackets is the boss, and the one inside is the material. Enemy and Forgery materials come in four tiers; the table lists the enemy family and the top Forgery tier. Data from the community wiki. Anna's materials come from player guides on the official Discord, and Lucielle's are not known yet.",
        ),
        kolom: { id: ["Resonator", "Bos", "Bahan musuh", "Bahan di peta", "Forgery Challenge", "Bos mingguan"], en: ["Resonator", "Boss", "Enemy drops", "Map material", "Forgery Challenge", "Weekly boss"] },
        data: BAHAN, ikon: { url: potret, kolom: [0] },
      },
    ],
    sumber: {
      url: "https://discord.gg/wutheringwaves",
      id: ["Tanggal banner dari situs resminya, data karakter dan bahan dari wiki komunitas, sedangkan build dan bahan Anna dari panduan pemain di", "Discord resmi Wuthering Waves"],
      en: ["Banner dates come from the official website, character and material data from the community wiki, and the builds and Anna's materials from player guides on the", "official Wuthering Waves Discord"],
    },
  },
  // Halaman /panduan/: bagian pertama.
  tabel: [
    {
      judul: t("Tujuh area di Sierra Buffalo", "The seven areas of Sierra Buffalo"),
      ket: t(
        "Ringkasan dari pengumuman wilayah barunya, 16 Desember. Kamu sampai di sini lewat prolog Main Quest Chapter V. Pemain RoseZayd menyarankan urutan Buffalo Rock, Hawks' Roost, Saltcoral Springs, lalu Brineheart dan Old Eden. Gambarnya milik Kuro Games.",
        "Summarised from the new region notice of 16 December. You get here in the prologue of Main Quest Chapter V. Player RoseZayd suggests going to Buffalo Rock, Hawks' Roost, Saltcoral Springs, then Brineheart and Old Eden. Artwork by Kuro Games.",
      ),
      kolom: { id: ["Area", "Tempat penting", "Isinya", "Quest dan event"], en: ["Area", "Landmarks", "What it is", "Quests and events"] },
      data: { id: wilayah("id"), en: wilayah("en") }, ikon: { url: fotoWilayah, kolom: [0], foto: true },
    },
  ],
  angka: [
    ...topik,
    {
      judul: t("Musim dan aktivitas di Sierra Buffalo", "Seasons and activities in Sierra Buffalo"),
      ket: t("Dari dua pengumuman wilayah barunya, 16 dan 17 Desember, dan kalender event resminya.", "From the two new region notices of 16 and 17 December, and the official event calendar."),
      baris: [
        { nama: "Switch Season", id: "Buka panel Switch Season di peta untuk mengganti musim sendiri.", en: "Open the Switch Season panel on the map to change the season yourself." },
        { nama: "Dry Season", id: "Air surut dan tanahnya kering.", en: "Water levels drop and the land turns arid." },
        { nama: "Flood Season", id: "Remnant Creatures lebih aktif.", en: "Remnant Creatures grow more active." },
        { nama: "Storm Season", id: "Langitnya hampir penuh ombak dan kawanan Flying Mirages. Terbuka di Union Level 8, sesudah kamu sampai di Hawks' Roost dalam Main Quest Rustbone's Plaint.", en: "Waves and swarms of Flying Mirages almost fill the sky. It unlocks at Union Level 8, once you reach Hawks' Roost in the Main Quest Rustbone's Plaint." },
        { nama: "Spent Casings", id: "Didapat dari tab Goldrunner's Gazetteer, Bounty Hunt, dan Rain Curtain Race. Kumpulkan untuk menaikkan level Buffalo Gold Rush, dengan hadiah sampai Astrite ×500.", en: "Earned in the Goldrunner's Gazetteer, Bounty Hunt and Rain Curtain Race tabs. Collect them to raise your Buffalo Gold Rush level, for up to Astrite ×500." },
        { nama: "Dream Pathway Relics", id: "Dreamcatcher bernama Anzeni kehilangan relik yang sudah dia kumpulkan.", en: "A Dreamcatcher named Anzeni has lost the relics he had gathered." },
        { nama: "Bounties and Oddities", id: "Cari potongan poster buronan untuk Maggie Siringo. Informannya ada di sekitar papan buronan di Hawks' Roost.", en: "Find bounty poster scraps for Maggie Siringo. The informant wanders around the bounty board in Hawks' Roost." },
        { nama: "Side Quest", id: "The Light That Descended from the Sky (lewat pesan WavesLine dari Freya), Heaven for a Day (di Buffalo Rock), dan Story of a Tin Dog (Carlov di Down Town).", en: "The Light That Descended from the Sky (a WavesLine message from Freya), Heaven for a Day (in Buffalo Rock) and Story of a Tin Dog (Carlov in Down Town)." },
        { nama: "Tidal Supply Chest", id: "Satu sudah ditemukan pemain bernama Noodles, dari Exploration Quest The Sea with a Heart at Peace. Daftarnya masih bertambah.", en: "A player named Noodles has found one so far, from the Exploration Quest The Sea with a Heart at Peace. The list is still growing." },
      ],
    },
    {
      judul: t("Jadwal dan hadiah event versi 4.0", "Version 4.0 event schedule and rewards"),
      ket: t("Dari patch notes dan kalender event resminya. Jam di bawah ini untuk server SEA, dalam WIB. UL berarti Union Level.", "From the official patch notes and event calendar. All times are server time. UL means Union Level."),
      baris: [
        { nama: "Gifts of Wilderness", id: "Sampai 1 Februari, 02.59. UL 8. Login tujuh hari: Radiant Tide ×5 dan Lustrous Tide ×5.", en: "Until 1 February, 03:59. UL 8. Seven days of logging in: Radiant Tide ×5 and Lustrous Tide ×5." },
        { nama: "Square Up: Game of Fate", kelas: "game-of-fate", id: "Sampai 1 Februari, 10.59. UL 14, sesudah sampai di Old Eden atau meninggalkan Buffalo Rock. Astrite ×1.200 dan Phantom: Wreck Shark. Sesudah itu eventnya jadi permanen tanpa hadiah terbatasnya, tapi livery Mechsuit First Light tetap bisa didapat.", en: "Until 1 February, 11:59. UL 14, after reaching Old Eden or leaving Buffalo Rock. Astrite ×1,200 and Phantom: Wreck Shark. It then becomes permanent without the limited-time rewards, but you can still earn the Mechsuit livery First Light." },
        { nama: "New Federation: An Invitation", id: "Sampai 1 Februari, 10.59. UL 14. Lanjutkan Main Quest Rustbone's Plaint untuk Astrite sampai ×300.", en: "Until 1 February, 11:59. UL 14. Progress through the Main Quest Rustbone's Plaint for up to Astrite ×300." },
        { nama: "Traces of the Past", id: "31 Desember, 03.00 sampai 14 Januari, 02.59. UL 8, sesudah sampai di Old Eden. Dua foto per hari: tebak tempatnya di peta sampai skor 100, lalu potret ulang di sana. Astrite ×400.", en: "31 December, 04:00 to 14 January, 03:59. UL 8, after reaching Old Eden. Two photos a day: guess the spot on the map until you score 100, then recreate the shot there. Astrite ×400." },
        { nama: "Bountiful Crescendo", id: "7 Januari, 03.00 sampai 14 Januari, 02.59. UL 14. Hadiah dobel dari Simulation dan Forgery Challenge.", en: "7 January, 04:00 to 14 January, 03:59. UL 14. Double rewards from Simulation and Forgery Challenges." },
        { nama: "Dream in the Shell", id: "14 Januari, 09.00 sampai 1 Februari, 02.59. UL 8. Event login: Astrite ×800 dan livery Mechsuit Silence.", en: "14 January, 10:00 to 1 February, 03:59. UL 8. Login event: Astrite ×800 and the Mechsuit livery Silence." },
        { nama: "Sync Simulation", id: "14 Januari, 09.00 sampai 1 Februari, 02.59. UL 14 dan punya Strider Mechsuit. Event tempur dengan Mechsuit: Astrite ×500.", en: "14 January, 10:00 to 1 February, 03:59. UL 14 with the Strider Mechsuit unlocked. A Mechsuit combat event: Astrite ×500." },
        { nama: "Beyond the Waves: Sierra Buffalo", id: "21 Januari, 03.00 sampai 1 Februari, 02.59. UL 14. Tugas sekali sehari untuk Adventure Log: Astrite ×400 dan Lustrous Tide ×5.", en: "21 January, 04:00 to 1 February, 03:59. UL 14. Once-a-day tasks that give Adventure Logs: Astrite ×400 and Lustrous Tide ×5." },
        { nama: "Chord Cleansing", id: "25 Januari, 03.00 sampai 1 Februari, 02.59. UL 19. Hadiah dobel dari Tacet Suppression, jadi waktu yang pas untuk mencari Echo.", en: "25 January, 04:00 to 1 February, 03:59. UL 19. Double rewards from Tacet Suppression, so a good time to farm Echoes." },
        { nama: t("Permanen", "Permanent"), id: "Buffalo Gold Rush (Astrite ×500, UL 8), Mechsuit Prime (Astrite ×300, UL 14), dan New Fed, Old Scars (Astrite ×210, sesudah Rustbone's Plaint selesai). Tidak perlu buru-buru.", en: "Buffalo Gold Rush (Astrite ×500, UL 8), Mechsuit Prime (Astrite ×300, UL 14), and New Fed, Old Scars (Astrite ×210, after finishing Rustbone's Plaint). There is no rush." },
      ],
    },
    {
      judul: t("Aturan Convene dan pity", "Convene and pity rules"),
      ket: t("Dari halaman Convene Details dan pengumuman banner resminya.", "From the official Convene Details page and banner notices."),
      baris: [
        { nama: t("Jaminan 5★", "5★ guarantee"), id: "Paling lambat di Convene ke-80. Peluang dasarnya 0,8%, atau rata-rata 1,8% kalau jaminannya dihitung.", en: "By the 80th Convene at the latest. The base rate is 0.8%, or 1.8% on average with the guarantee included." },
        { nama: t("Jaminan 4★", "4★ guarantee"), id: "Minimal satu tiap 10 Convene.", en: "At least one every 10 Convenes." },
        { nama: t("Banner karakter limited", "Limited character banner"), id: "50% dapat karakter bannernya. Kalau meleset, 5★ berikutnya pasti karakter itu. Hitungannya terbawa ke banner karakter limited berikutnya.", en: "50% for the featured character. If you miss, the next 5★ is guaranteed to be them. The count carries over to later limited character banners." },
        { nama: t("Banner senjata limited", "Limited weapon banner"), id: "5★ yang keluar pasti senjata bannernya. Memakai Forging Tide.", en: "The 5★ is always the featured weapon. It uses Forging Tide." },
        { nama: "Reverb Convene", id: "Kamu memilih sendiri karakter lama yang jadi target. Hitungan jaminannya terpisah, dan terbawa ke Reverb berikutnya.", en: "You choose an older character as the target. Its guarantee count is separate and carries over to the next Reverb." },
        { nama: "Utterance of Marvels", id: "Banner pemula, maksimal 50 Convene, dan 5★ pasti keluar sebelum habis.", en: "The beginner banner, up to 50 Convenes, with a 5★ guaranteed before it runs out." },
        { nama: "Beginner's Choice Convene", id: "Terbuka sesudah banner pemula. Pilih Verina, Encore, Calcharo, Lingyang, atau Jianxin, dan 5★ yang keluar pasti pilihanmu.", en: "Opens after the beginner banner. Pick Verina, Encore, Calcharo, Lingyang or Jianxin, and the 5★ you get is always your pick." },
      ],
    },
    {
      judul: t("Kapan kode baru keluar", "When new codes appear"),
      ket: t("Dari semua pengumuman kode di Discord resminya sejak September 2024.", "From every code announcement on the official Discord since September 2024."),
      baris: [
        { nama: t("Siaran pratinjau", "Preview stream"), id: "6 sampai 14 hari sebelum versi baru, dengan tiga kode sekaligus. Tiap kode berisi Astrite ×100 dan sedikit bahan upgrade.", en: "6 to 14 days before a new version, with three codes at once. Each gives Astrite ×100 and a few upgrade items." },
        { nama: t("Masa berlaku", "How long they last"), id: "Sekitar dua hari. Kode versi 4.0 keluar 11 Desember dan habis 13 Desember.", en: "About two days. The version 4.0 codes came out on 11 December and expired on 13 December." },
        { nama: t("Program karya penggemar", "Fan creation programs"), id: "Kadang memberi dua kode tambahan, terakhir STARRYSTAGE2 dan KEEPONSHINING pada Oktober 2026.", en: "These sometimes add two more codes, most recently STARRYSTAGE2 and KEEPONSHINING in October 2026." },
        { nama: t("Berikutnya", "Next"), id: "Kemungkinan akhir Januari 2027, menjelang versi 4.1. Ini perkiraan kami dari jadwal sebelumnya, bukan pengumuman resmi.", en: "Probably late January 2027, ahead of version 4.1. This is our estimate from past schedules, not an official date." },
      ],
    },
    {
      judul: t("Convene gratis di versi 4.0", "Free Convenes in version 4.0"),
      ket: t("Dijumlah dari kalender event dan pengumuman resminya, di luar peti, quest, dan mode tantangan.", "Added up from the official event calendar and notices, not counting chests, quests and challenge modes."),
      baris: [
        { nama: "Radiant Tide ×15", id: "×10 lewat mail (Union Level 2, sampai versi berikutnya) dan ×5 dari Gifts of Wilderness.", en: "×10 by mail (Union Level 2, until the next version) and ×5 from Gifts of Wilderness." },
        { nama: "Lustrous Tide ×10", id: "×5 dari Gifts of Wilderness dan ×5 dari Beyond the Waves, untuk banner standar.", en: "×5 from Gifts of Wilderness and ×5 from Beyond the Waves, for the standard banner." },
        { nama: t("Astrite ×3.600 dari event terbatas", "Astrite ×3,600 from limited events"), id: "×1.200 Square Up: Game of Fate, ×800 Dream in the Shell, ×500 Sync Simulation, ×400 Traces of the Past, ×400 Beyond the Waves, dan ×300 New Federation: An Invitation.", en: "×1,200 Square Up: Game of Fate, ×800 Dream in the Shell, ×500 Sync Simulation, ×400 Traces of the Past, ×400 Beyond the Waves and ×300 New Federation: An Invitation." },
        { nama: t("Astrite ×1.010 dari event permanen", "Astrite ×1,010 from permanent events"), id: "×500 Buffalo Gold Rush, ×300 Mechsuit Prime, dan ×210 New Fed, Old Scars.", en: "×500 Buffalo Gold Rush, ×300 Mechsuit Prime and ×210 New Fed, Old Scars." },
        { nama: t("Astrite ×600 kompensasi", "Astrite ×600 in compensation"), id: "Untuk akun yang dibuat sebelum maintenance 22 Desember.", en: "For accounts made before the 22 December maintenance." },
        { nama: t("Totalnya", "In total"), id: "Astrite ×5.210. Satu Convene butuh Astrite ×160, jadi cukup untuk 32 Convene di luar Radiant Tide tadi.", en: "Astrite ×5,210. One Convene costs Astrite ×160, so that covers 32 Convenes on top of the Radiant Tides." },
      ],
    },
    {
      judul: t("Kolaborasi Lucy dan Rebecca", "The Lucy and Rebecca collab"),
      ket: t("Dari pengumuman resmi 8 Desember. Ini kesempatan terakhir untuk karakter dan senjatanya.", "From the official notice of 8 December. This is the last chance for these characters and weapons."),
      baris: [
        { nama: "Dreamcatcher Tide", id: "Dipakai di banner karakter kolaborasi. 50% dapat karakter bannernya, lalu 5★ berikutnya pasti.", en: "Used on the collab character banners. 50% for the featured character, then guaranteed on the next 5★." },
        { nama: "Shadowforge Tide", id: "Dipakai di banner senjata kolaborasi. 5★-nya pasti Spectral Trigger atau Skull Thrasher, sesuai bannernya.", en: "Used on the collab weapon banners. The 5★ is always that banner's weapon, Spectral Trigger or Skull Thrasher." },
        { nama: t("Hitungan jaminan", "Guarantee count"), id: "Hanya dibagi antar-banner kolaborasi, terpisah dari banner limited biasa.", en: "Shared only between the collab banners, and separate from regular limited banners." },
        { nama: "Sweetdream Tuning", id: "Hadiah tambahan di 20, 40, 80, 120, 160, 200, 280, 360, dan 420 Convene. Totalnya Dreamcatcher Tide ×30 dan At Dream's Edge - Waveband ×2 (Waveband Lucy atau Rebecca, pilih sendiri). Hitungan dari versi 3.4 masih terbawa.", en: "Extra rewards at 20, 40, 80, 120, 160, 200, 280, 360 and 420 Convenes, for a total of Dreamcatcher Tide ×30 and At Dream's Edge - Waveband ×2 (Lucy's or Rebecca's Waveband, your choice). Your count from version 3.4 still applies." },
      ],
    },
    {
      judul: t("Strider Mechsuit", "Strider Mechsuit"),
      ket: t("Gratis dari cerita versi 4.0. Dari pengumuman resminya.", "Free from the version 4.0 story. From the official notice."),
      baris: [
        { nama: "Hover Mode, Flight Mode", id: "Mulai dengan melayang, lalu terbang dan boost memakai Energy. Spin Boost menyambung boost berikutnya.", en: "It starts out hovering, then flies and boosts using Energy. Spin Boost chains one boost into the next." },
        { nama: "Airsphere Utility", id: "Membuat kantong udara untuk menjelajah di bawah air.", en: "Creates an air pocket for exploring underwater." },
        { nama: "Exploration Mode, Annihilation Mode", id: "Yang pertama menembak dari jauh dengan misil pengunci, yang kedua serangan jarak dekat.", en: "The first fights at range with lock-on missiles, the second up close." },
        { nama: "Assist Mode", id: "Mechsuit mendampingi timmu: DMG tim naik 20%, dan 10% lagi selama terlindung shield. Tidak bisa di Co-op.", en: "The Mechsuit supports your team: 20% more team DMG, plus another 10% while shielded. Not available in Co-op." },
        { nama: t("Menaikkan level", "Leveling up"), id: "Core Calibration Data dari quest, eksplorasi, event, dan musuh. Skill-nya memakai Module Update Protocol.", en: "Core Calibration Data from quests, exploration, events and enemies. Skills use Module Update Protocols." },
        { nama: "Endstate Matrix", id: "Baru bisa dipakai di sana mulai versi 4.1.", en: "It can only be used there from version 4.1." },
      ],
    },
    {
      judul: t("Tune Concord dan Sonata baru", "Tune Concord and the new Sonata Effects"),
      ket: t("Efek Sonata-nya ditulis persis seperti di patch notes 4.0.", "The Sonata Effects are quoted from the 4.0 patch notes."),
      baris: [
        { nama: "Tune Concord", id: "Mode Off-Tune ketiga, sesudah Tune Rupture dan Tune Strain. Seranganmu mengisi Off-Tune Level musuh sampai Mistune, lalu Tune Break mengosongkannya lagi. Musuh cuma bisa kena satu jenis Shifting sekaligus.", en: "The third Off-Tune mode, after Tune Rupture and Tune Strain. Attacks fill the enemy's Off-Tune Level until Mistune, and Tune Break resets it. An enemy can only have one type of Shifting at a time." },
        { nama: "Anna", id: "Bisa berganti antara Tune Concord dan Tune Rupture di halaman skill-nya sebelum bertarung.", en: "Can switch between Tune Concord and Tune Rupture on her skill page before combat." },
        ...["Vow for Tomorrow (5pcs Set)|When the Resonator heals Resonators in the team, they gain Dusk for 3s. Each time they deduct their HP, they gain Dawn for 3s. When they have both Dusk and Dawn, both are removed, and nearby Resonators in the team gain 0.01% All-Attribute DMG Bonus for every 0.1% Energy Regen the Resonator has, up to 25%. This effect lasts for 30s.",
          "Thorns of Ambition (5pcs Set)|The Resonator gains Truce for 10s when they heal themselves. Inflicting Tune Concord - Shifting on an enemy grants the Resonator Compulsion for 10s. When the Resonator has both Truce and Compulsion, casting Outro Skill removes both Truce and Compulsion and increases the ATK of the incoming Resonator switched in with an Intro Skill by 40% for 15s or until they are switched out.",
        ].map((s) => s.split("|")).map(([nama, isi]) => ({ nama, id: isi, en: isi })),
      ],
    },
    {
      judul: t("Negative Status sejak versi 2.8", "Negative Status since version 2.8"),
      ket: t("Ringkasan panduan pemain WUWA Guide di Discord resminya, November 2025. Batas stack-nya bisa dinaikkan karakter tertentu, misalnya Chisa (+3).", "A summary of a player guide by WUWA Guide on the official Discord, November 2025. Some characters raise the stack limits, such as Chisa (+3)."),
      baris: [
        { nama: "Havoc Bane", id: "Tiap stack mengurangi DEF musuh 2%, maksimal 3 stack.", en: "Each stack lowers the enemy's DEF by 2%, up to 3 stacks." },
        { nama: "Fusion Burst", id: "Meledak di 10 stack, mengenai target dan musuh di dekatnya. Kalau 10 stack tidak tercapai dalam sekitar 15 detik, stack-nya hilang.", en: "Explodes at 10 stacks, hitting the target and nearby enemies. If it does not reach 10 stacks within about 15 seconds, the stacks are lost." },
        { nama: "Glacio Chafe", id: "Memperlambat musuh dan membekukannya di 10 stack. Tiap kali dipasang, langsung memberi Glacio DMG sesuai jumlah stack.", en: "Slows enemies and freezes them at 10 stacks. Every application also deals Glacio DMG based on the current stacks." },
        { nama: "Electro Flare", id: "Terus memberi Electro DMG, dan tiap kali kena setengah stack-nya terpakai. Di atas 10 stack, sisanya menjadi Electro Rage yang memperkuat DMG berikutnya.", en: "Keeps dealing Electro DMG, using up half the stacks with each tick. Past 10 stacks, extra applications become Electro Rage, which strengthens the next tick." },
      ],
    },
    {
      judul: t("Endstate Matrix: Nightmare's End", "Endstate Matrix: Nightmare's End"),
      ket: t("Siklus ketiga, versi 4.0 sampai 4.4, dalam lima fase. Dari pengumuman resminya dan layar game pemain.", "The third cycle, versions 4.0 to 4.4, in five phases. From the official notice and players' game screens."),
      baris: [
        { nama: t("Tim dan musuhnya", "Teams and enemies"), kelas: "endstate-matrix", id: "Siapa yang cocok melawan tiap musuh, Power Circuit mana yang dipilih, dan berapa tim untuk tiap hadiah.", en: "Who to bring against each enemy, which Power Circuit to pick, and how many teams each reward takes." },
        { nama: t("Syarat", "Requirements"), id: "Minimal 24 Crest di satu fase Hazard Zone (Tower of Adversity), dan 3.500 poin di satu fase Respawning Waters: Torrents (Whimpering Wastes), sejak versi 3.2.", en: "At least 24 Crests in one Hazard Zone phase (Tower of Adversity), and 3,500 points in one Respawning Waters: Torrents phase (Whimpering Wastes), any time since version 3.2." },
        { nama: "Stability Accords", id: "Maksimal tiga tim. Menyelesaikannya membuka Singularity Expansion.", en: "Up to three teams. Clearing it unlocks Singularity Expansion." },
        { nama: "Singularity Expansion", id: "Jumlah tim bebas. Dengan 56.000 poin, Stability Accords di fase berikutnya bisa dilewati.", en: "Any number of teams. At 56,000 points you can skip Stability Accords in the next phase." },
        { nama: "Computational Support", id: "Korbankan tiga Resonator 5★ limited milikmu yang Vigor-nya penuh, dan musuh menerima DMG 45% lebih besar. Jatahnya dua kali per fase.", en: "Give up three limited 5★ Resonators you own with full Vigor, and enemies take 45% more DMG. You can do this twice per phase." },
        { nama: t("Hadiah", "Rewards"), id: "Astrite ×400 tiap fase, dan skin senjata Yesterday No More untuk 800 Encrypted Data selama siklusnya.", en: "Astrite ×400 each phase, and the Yesterday No More weapon skin for 800 Encrypted Data over the cycle." },
      ],
    },
    {
      judul: t("Build karakter versi 4.0", "Character builds in version 4.0"),
      ket: t("Ringkasan dua puluh dua karakter yang sedang atau segera dapat banner, dan yang banyak ditanyakan. Build lengkap, rotasi, dan timnya ada di halaman masing-masing.", "A short look at twenty-two characters who are on banner now or soon, or who players ask about most. Full builds, rotations and teams are on their own pages."),
      baris: [
        { nama: "Anna", kelas: "anna", id: "Sub-DPS Fusion untuk Aemeath, Suoming, dan Camellya. Pilih mode Tune yang sama dengan DPS utamamu. Senjata standar Cosmic Ripples sudah cukup.", en: "A Fusion sub-DPS for Aemeath, Suoming and Camellya. Match her Tune mode to your main DPS. The standard weapon Cosmic Ripples is enough." },
        { nama: "Mornye", kelas: "mornye", id: "Healer untuk tim Tune Rupture dan Tune Strain. Kejar Energy Regen 260%, dan pakai senjata 4★ Discord kalau tidak punya senjata khasnya.", en: "The healer for Tune Rupture and Tune Strain teams. Aim for 260% Energy Regen, and use the 4★ weapon Discord if you lack her signature." },
        { nama: "Aemeath", kelas: "aemeath", id: "DPS utama Fusion dengan dua tubuh. Pakai mode Tune Rupture bersama Anna atau Lynae, dan Fusion Burst bersama Denia. Emerald of Genesis sudah cukup.", en: "A Fusion main DPS with two bodies. Use Tune Rupture mode with Anna or Lynae, and Fusion Burst with Denia. Emerald of Genesis is enough." },
        { nama: "Denia", kelas: "denia", id: "Sub-DPS Fusion yang kembali 14 Januari. Mode Tune Strain untuk Qingxiao dan Luuk Herssen, mode Fusion Burst untuk Aemeath. Senjata khasnya tidak wajib.", en: "A Fusion sub-DPS who returns on 14 January. Use Tune Strain mode for Qingxiao and Luuk Herssen, and Fusion Burst mode for Aemeath. You can skip her signature weapon." },
        { nama: "Qingxiao", kelas: "qingxiao", id: "DPS utama Aero yang kembali 14 Januari. Siapkan Mornye, ditambah Denia atau Lynae di mode Tune Strain. Tanpa mereka, sebagian besar bonusnya tidak jalan.", en: "An Aero main DPS who returns on 14 January. Have Mornye ready, plus Denia or Lynae in Tune Strain mode. Without them, most of her bonuses never kick in." },
        { nama: "Hiyuki", kelas: "hiyuki", id: "DPS utama Glacio yang sedang tidak ada di banner. Tim terbaiknya Lucilla dan Suisui, dan Sanhua pilihan murahnya. Cukup 75% Crit. Rate, karena set Echo-nya menambah sisanya.", en: "A Glacio main DPS who is not on a banner right now. Her best team is Lucilla and Suisui, with Sanhua as the budget pick. 75% Crit. Rate is enough, because her Echo set adds the rest." },
        { nama: "Yangyang: Xuanling", kelas: "yangyang-xuanling", id: "DPS utama Havoc yang juga sedang tidak ada di banner. Chisa adalah teman terpentingnya, lalu Suisui. Mortefi dan Verina cukup untuk tim murah, dan Emerald of Genesis cukup untuk senjata.", en: "A Havoc main DPS who is not on a banner right now either. Chisa is her most important partner, then Suisui. Mortefi and Verina make a good budget team, and Emerald of Genesis is enough as a weapon." },
        { nama: "Hsin", kelas: "hsin", id: "DPS utama Electro yang belum punya tanggal kembali. Pakai mode Unison bersama Suoming, atau Electro Flare bersama Electro Rover dan Buling untuk tim gratis. Dahulukan Blooming Jadehaven, karena dengan senjata standar DMG-nya turun jauh.", en: "An Electro main DPS with no return date yet. Use Unison mode with Suoming, or Electro Flare with Electro Rover and Buling for a free team. Get Blooming Jadehaven first, because her damage drops a lot with a standard weapon." },
        { nama: "Suoming", kelas: "suoming", id: "Sub-DPS Unison untuk Hsin dan Jinhsi, atau DPS utama Electro bersama Anna di mode Tune Concord. Belum punya tanggal kembali. Senjata standar Emerald of Genesis sudah cukup, dan Sanhua jadi teman murahnya.", en: "A Unison sub-DPS for Hsin and Jinhsi, or an Electro main DPS with Anna in Tune Concord mode. She has no return date yet. The standard weapon Emerald of Genesis is enough, and Sanhua is her cheap partner." },
        { nama: "Shorekeeper", kelas: "shorekeeper", id: "Healer Spectro untuk hampir semua tim, tapi belum punya tanggal kembali. Kejar Energy Regen 240% dan pakai Variation. Tidak punya dia? Mulai dengan Verina, atau Mornye kalau DPS utamamu memakai Tune Rupture.", en: "A Spectro healer for almost any team, with no return date yet. Aim for 240% Energy Regen and use Variation. Do not have her? Start with Verina, or Mornye if your main DPS uses Tune Rupture." },
        { nama: "Jingran", kelas: "jingran", id: "DPS utama Fusion yang mengandalkan HP, tapi belum punya tanggal kembali. Kejar 50.000 HP dengan senjata khasnya, dan pasangkan dengan Iuno dan Shorekeeper. Belum punya Iuno? Pakai Mortefi.", en: "A Fusion main DPS who relies on HP, with no return date yet. Aim for 50,000 HP with his signature weapon, and pair him with Iuno and Shorekeeper. No Iuno yet? Use Mortefi." },
        { nama: "Iuno", kelas: "iuno", id: "Support Aero untuk Jingran dan Augusta, atau DPS utama bersama Lynae dan Mornye. Belum punya tanggal kembali. Sebagai support, senjata 4★ Aether Strike sudah cukup. Pakai Crown of Valor ×3 dengan set Aero ×2.", en: "An Aero support for Jingran and Augusta, or a main DPS with Lynae and Mornye. She has no return date yet. As a support, the 4★ weapon Aether Strike is enough. Use Crown of Valor ×3 with an Aero set ×2." },
        { nama: "Lynae", kelas: "lynae", id: "Sub-DPS Spectro untuk Aemeath, Qingxiao, Luuk Herssen, dan banyak DPS lain, paling kuat bersama Mornye. Belum punya tanggal kembali. Pakai Spectrum Blaster atau Static Mist, dengan Pact of Neonlight Leap ×5.", en: "A Spectro sub-DPS for Aemeath, Qingxiao, Luuk Herssen and many others, at her best with Mornye. She has no return date yet. Use Spectrum Blaster or Static Mist, with Pact of Neonlight Leap ×5." },
        { nama: "Luuk Herssen", kelas: "luuk-herssen", id: "DPS utama Spectro untuk tim Tune Strain, paling kuat bersama Denia dan Mornye. Belum punya tanggal kembali. Pakai Daybreaker's Spine atau Pulsation Bracer, dengan Rite of Gilded Revelation ×5.", en: "A Spectro main DPS for Tune Strain teams, at his best with Denia and Mornye. He has no return date yet. Use Daybreaker's Spine or Pulsation Bracer, with Rite of Gilded Revelation ×5." },
        { nama: "Suisui", kelas: "suisui", id: "Healer Glacio untuk tim Negative Status, paling kuat bersama Hiyuki atau Yangyang: Xuanling. Belum punya tanggal kembali. Kejar Energy Regen 260%. Senjata 4★ Variation sudah cukup.", en: "A Glacio healer for Negative Status teams, at her best with Hiyuki or Yangyang: Xuanling. She has no return date yet. Aim for 260% Energy Regen. The 4★ weapon Variation is enough." },
        { nama: "Chisa", kelas: "chisa", id: "Support Havoc untuk tim Negative Status: heal, Shield, dan DEF musuh yang diabaikan. Teman terpenting Yangyang: Xuanling. Belum punya tanggal kembali. Kumokiri yang terbaik, tapi Lustrous Razor sudah cukup.", en: "A Havoc support for Negative Status teams: healing, a Shield and ignored enemy DEF. The most important partner for Yangyang: Xuanling. She has no return date yet. Kumokiri is her best weapon, but Lustrous Razor is enough." },
        { nama: "Lily", kelas: "lily", id: "Healer dan support Spectro untuk tim Unison (Hsin, Suoming, Jinhsi) dan Echo Skill (Sigrika, Galbrena). Belum punya tanggal kembali. Kejar Energy Regen 260%. Lullaby yang terbaik, tapi Cadenza sudah cukup.", en: "A Spectro healer and support for Unison teams (Hsin, Suoming, Jinhsi) and Echo Skill teams (Sigrika, Galbrena). She has no return date yet. Aim for 260% Energy Regen. Lullaby is the best weapon, but Cadenza is enough." },
        { nama: "Lucilla", kelas: "lucilla", id: "Support dan sub-DPS Glacio untuk Hiyuki atau DPS Echo Skill (Sigrika, Galbrena, Phrolova). Belum punya tanggal kembali. Pilih mode yang tepat sebelum bertarung. Freeze Frame yang terbaik, tapi Cosmic Ripples sudah cukup.", en: "A Glacio support and sub-DPS for Hiyuki or an Echo Skill DPS (Sigrika, Galbrena, Phrolova). She has no return date yet. Choose the right mode before the fight. Freeze Frame is the best weapon, but Cosmic Ripples is enough." },
        { nama: "Sigrika", kelas: "sigrika", id: "DPS utama Aero yang hampir semua DMG-nya dihitung sebagai Echo Skill DMG, paling kuat bersama Qiuyuan atau Lucilla. Belum punya tanggal kembali. Kejar Energy Regen 130 sampai 150%. Pakai Solsworn Ciphers, Pulsation Bracer, atau Abyss Surges, dengan Sound of True Name ×5.", en: "An Aero main DPS whose damage almost all counts as Echo Skill DMG, at her best with Qiuyuan or Lucilla. She has no return date yet. Aim for 130 to 150% Energy Regen. Use Solsworn Ciphers, Pulsation Bracer or Abyss Surges, with Sound of True Name ×5." },
        { nama: "Qiuyuan", kelas: "qiuyuan", id: "Support Aero untuk DPS Echo Skill seperti Sigrika, Galbrena, dan Phrolova. Belum punya tanggal kembali. Kejar Crit. Rate 65%, karena buff Crit. DMG untuk timnya bergantung pada itu. Pakai Emerald Sentence atau Emerald of Genesis, dengan Law of Harmony ×3.", en: "An Aero support for Echo Skill DPS characters like Sigrika, Galbrena and Phrolova. He has no return date yet. Aim for 65% Crit. Rate, because his team's Crit. DMG buff depends on it. Use Emerald Sentence or Emerald of Genesis, with Law of Harmony ×3." },
        { nama: "Cartethyia", kelas: "cartethyia", id: "DPS utama Aero yang DMG-nya dihitung dari HP. Belum punya tanggal kembali. Paling kuat dengan Ciaccona, ditambah Aero Rover atau Chisa. Pakai Defier's Thorn atau Emerald of Genesis, dengan Windward Pilgrimage ×5 dan HP% di tiga Echo COST 1.", en: "An Aero main DPS whose damage is based on HP. She has no return date yet. She is strongest with Ciaccona, plus Aero Rover or Chisa. Use Defier's Thorn or Emerald of Genesis, with Windward Pilgrimage ×5 and HP% on three COST 1 Echoes." },
        { nama: "Phrolova", kelas: "phrolova", id: "DPS Havoc yang terus menyerang dari luar lapangan. Belum punya tanggal kembali. Paling kuat dengan Cantarella atau Qiuyuan, ditambah Shorekeeper. Pakai Lethean Elegy, atau Stringmaster dan Cosmic Ripples sebagai pengganti, dengan Dream of the Lost ×3. Tidak butuh Energy Regen.", en: "A Havoc DPS who keeps attacking from off the field. She has no return date yet. She is strongest with Cantarella or Qiuyuan, plus Shorekeeper. Use Lethean Elegy, or Stringmaster or Cosmic Ripples as a substitute, with Dream of the Lost ×3. She needs no Energy Regen." },
      ],
    },
    {
      judul: t("Kembali main sesudah lama berhenti", "Coming back after a break"),
      ket: t("Ringkasan saran pemain di channel panduan pemain lama, Discord resminya. Journey with Friends dari pengumuman resminya, 24 Desember.", "A summary of player advice in the returning-player channel on the official Discord. Journey with Friends comes from the official announcement of 24 December."),
      baris: [
        { nama: t("Hari pertama", "Day one"), kelas: "beginner", id: "Klaim mail, buka event login, lalu cek event Reprise of Tides untuk pemain yang kembali.", en: "Claim your mail, open the login events, then check the Reprise of Tides event for returning players." },
        { nama: "Journey with Friends", id: "Sampai 8 Januari 2027. Terima undangan teman di Discord resminya sebelum login lagi ke game. Syaratnya Union Level 8 ke atas dan tidak login minimal 30 hari berturut-turut.", en: "Until 8 January 2027. Accept a friend's invitation on the official Discord before you log back in. You need Union Level 8 or above and at least 30 days in a row without logging in." },
        { nama: t("Cerita", "Story"), id: "Pioneer Experience membuka Chapter V lebih awal, dan progres Main Quest lamamu tidak terpengaruh. Mechsuit dan Astrite ×300 ada di sana.", en: "Pioneer Experience lets you start Chapter V early, and it does not affect your current Main Quest progress. The Mechsuit and Astrite ×300 are there." },
        { nama: "Skill Training", id: "Di menu Path of Growth, untuk mencoba lagi karakter yang sudah kamu lupa.", en: "In the Path of Growth menu, to relearn characters you have forgotten." },
        { nama: "Echo", id: "Total COST 12, biasanya susunan 4-3-3-1-1. Bereskan ini sebelum mengejar karakter baru.", en: "12 total COST, usually as 4-3-3-1-1. Sort these out before pulling new characters." },
      ],
    },
  ],
  panduan: {
    judul: t("Alat dan panduan pemain", "Player tools and guides"),
    ket: t("Dibagikan di Discord resminya, dan sebagian dipilih adminnya untuk channel featured-guides. Semuanya dalam bahasa Inggris.", "Shared on the official Discord, some picked by its staff for the featured-guides channel. All in English."),
    daftar: [
      { nama: "Returning Player Guide 4.0", oleh: "Alex & Noela Gaming", waktu: "2026-12", url: D + "1584864587063492658", id: "urutan yang perlu dikerjakan pemain lama, dengan video", en: "what returning players should do first, with a video", kelas: ["beginner"] },
      { nama: "Sierra Buffalo Guide", oleh: "RoseZayd", waktu: "2026-12", url: D + "1584938986529366127", id: "tujuh infografis: wilayah, Mechsuit, tempat mencari Echo, jadwal, dan build", en: "seven infographics on the areas, the Mechsuit, Echo farming, the schedule and builds" },
      { nama: "Anna Guide", oleh: "Alex & Noela Gaming", waktu: "2026-12", url: D + "1584861073025015898", id: "senjata, Echo, dan perbandingan DMG tiap tim", en: "weapons, Echoes and a DMG comparison of each team", kelas: ["anna"] },
      { nama: "Anna Build Infographic Guide", oleh: "WW Echoes", waktu: "2026-12", url: D + "1585188017545547866", id: "tiga tim Anna, dengan perlengkapan semua anggotanya", en: "three Anna teams, with gear for every member", kelas: ["anna"] },
      { nama: "Resonator Rotation Cards 4.0", oleh: t("pemain di Discord resminya", "a player on the official Discord"), waktu: "2026-12", url: D + "1585229070545977354", id: "rotasi Anna dengan Suoming, Aemeath, dan Hiyuki, serta giliran Shorekeeper, dari yang mudah sampai yang sulit", en: "Anna rotations with Suoming, Aemeath and Hiyuki, plus Shorekeeper turns, from easy to hard", kelas: ["anna", "aemeath", "mornye", "suoming", "shorekeeper"] },
      { nama: "Anna Material & Farming Route", oleh: "WW Echoes", waktu: "2026-12", url: D + "1584843001321226321", id: "semua bahan Anna dan rute mengambilnya", en: "all of Anna's materials and a route to collect them", kelas: ["anna"] },
      { nama: "Anna, Aemeath & Mornye Pull and Build Guide", oleh: "WW Echoes", waktu: "2026-12", url: D + "1584845018705956995", id: "analisis banner paruh pertama 4.0", en: "an analysis of the first-half 4.0 banners", kelas: ["anna", "mornye", "aemeath"] },
      { nama: "Check This Before Spending Your Astrites", oleh: "Setsuna", waktu: "2026-12", url: D + "1584857967663120504", id: "cara menentukan banner mana yang perlu akunmu", en: "how to decide which banner your account needs" },
      { nama: "WuWa Builder", oleh: "Tripeppi", waktu: "2026-10", url: "https://app.tripeppi-wuwabuilder.com/", id: "menghitung hasil Echo dan build semua karakter", en: "works out Echo and build results for every character" },
      { nama: "Echo Lab", oleh: "ONQNOIR", waktu: "2026-08", url: "https://onqnoir.github.io/echo-lab/", id: "membandingkan Echo baru dengan yang sedang kamu pakai", en: "compares a new Echo with the one you are using" },
      { nama: "Waveplate Calculator 3.7", oleh: "Sydney", waktu: "2026-11", url: "https://docs.google.com/spreadsheets/d/1U2YVlmHSMOB8kiUSjtSU4dWN3r_EwaZSPTMiB9nH9vo/edit?usp=sharing", id: "menghitung Waveplate dan bahan sampai karaktermu selesai", en: "how many Waveplates and materials a character still needs" },
      { nama: "The Rotation Vault", oleh: "TheCollector", waktu: "2026-09", url: D + "1551280446204289075", id: "urutan serangan tim premium", en: "rotations for premium teams" },
      { nama: "Resonator Overworld Locations", oleh: "xris", waktu: "2026-09", url: D + "1548239133728702494", id: "tempat bertemu tiap karakter di peta, sampai versi 3.6", en: "where to meet each character on the map, up to version 3.6" },
      { nama: "Version 3.8 Achievement", oleh: "Rito", waktu: "2026-11", url: D + "1570424471746125945", id: "letak achievement baru, termasuk yang tersembunyi; ada juga untuk tiap versi sejak 2.4", en: "where to find the new achievements, hidden ones included; earlier threads cover each version since 2.4" },
      { nama: "Best Daily Farm Routes", oleh: "Senodus", waktu: "2026-12", url: D + "1583258054844227685", id: "rute harian untuk Shell Credit serta EXP senjata dan karakter, dengan video", en: "daily routes for Shell Credits, weapon EXP and character EXP, with a video" },
      { nama: "Whimpering Wastes In-depth Guide", oleh: "wakocoke", waktu: "2026-08", url: D + "1534093355544219780", id: "cara poinnya dihitung, daftar musuh, dan tips, dengan video", en: "how points work, the enemies and tips, with a video" },
      { nama: "Efficient Use of Weekly Material", oleh: "sean6919", waktu: "2025-10", url: D + "1433408920646455378", id: "skill mana yang layak dinaikkan sampai level 10", en: "which skills are worth raising to level 10" },
      { nama: "Tidal Supply Chests Locations", oleh: "Noodles", waktu: "2026-10", url: D + "1555474782722457660", id: "letak peti berisi Lustrous Tide, versi 2.0 sampai 3.7", en: "chests that hold Lustrous Tides, versions 2.0 to 3.7" },
      { nama: "Tidal Supply Chests Locations 4.0", oleh: "Noodles", waktu: "2026-12", url: D + "1585340915310919680", id: "lanjutannya untuk Sierra Buffalo, masih dilengkapi", en: "the Sierra Buffalo follow-up, still being filled in" },
      { nama: "Wuthering Waves Changelogs", oleh: "Noodles", waktu: "2026-12", url: "https://github.com/noodlescritic/WutheringWavesArchive/tree/main/Changelogs", id: "arsip bug dan perbaikan yang diumumkan di dalam game", en: "an archive of known issues and fixes posted in the game" },
      ...sumberTopik,
    ],
  },
  lain: [
    {
      id: ["Jam server", "Event dan banner mengikuti jam server masing-masing. Server SEA memakai UTC+8, satu jam di depan WIB. Di server Europe dan America semuanya selesai lebih lambat."],
      en: ["Server time", "Events and banners follow each server's own clock, so Europe and America finish later than Asia and SEA."],
    },
    {
      id: ["Cek HP kamu dulu", "Mulai versi 4.0, iPhone dan iPad butuh iOS 15.0 ke atas, dan Mac butuh macOS 15.0 ke atas."],
      en: ["Check your device first", "From version 4.0, iPhone and iPad need iOS 15.0 or later, and Mac needs macOS 15.0 or later."],
    },
    {
      id: ["Kode yang cuma untuk satu akun", "Hadiah event Discord dan media sosialnya sering berupa kode sekali pakai. Kode seperti itu tidak kami cantumkan sebagai kode umum."],
      en: ["Codes meant for one account", "Discord and social media event prizes are often single-use codes. We do not list those as public codes."],
    },
  ],
  sumberUpdate: {
    url: "https://discord.gg/wutheringwaves",
    id: ["Diringkas dari patch notes di situs resminya. Pengumuman terbarunya ada di", "Discord resmi Wuthering Waves"],
    en: ["Summarised from the patch notes on the official website. The latest announcements are on the", "official Wuthering Waves Discord"],
  },
  update: UPDATE.filter(tayang),
  terjadwal: UPDATE.filter((u) => !tayang(u)), // cuma dibaca bot (worker/src/entri-update.mjs), supaya updatenya tak ditulis dua kali
  gambar: [],
};
