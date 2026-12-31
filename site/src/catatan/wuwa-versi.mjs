// Wuthering Waves: halaman topik semua versi (/panduan/versions/). Dari catatan update resmi 1.1 sampai 4.0 di wutheringwaves.kurogames.com, dan 1.0 dari
// wiki komunitas (wutheringwaves.fandom.com). Yang ditulis "masih ada" adalah konten yang ditandai permanen di catatan update versinya.
import { b, halaman, n, seni } from "./wuwa-topik-alat.mjs";

const isi = {
  judul: n("Semua versi Wuthering Waves", "All Wuthering Waves versions"),
  ket: n(
    "Semua versi Wuthering Waves dari 1.0 sampai 4.0: tanggal rilis, karakter dan senjata baru, area dan cerita, serta apa yang masih bisa kamu mainkan sekarang. Disusun dari catatan update resmi, versi terbaru di atas.",
    "Every Wuthering Waves version from 1.0 to 4.0: release date, new characters and weapons, areas and story, and what you can still play today. Based on the official patch notes, newest first."
  ),
  baris: [
    b("Urutan cerita dan wilayahnya", "Story and region order", "Cerita utama dibagi menjadi lima Chapter. Tiap Chapter membuka area baru, dan Chapter IV kembali ke Huanglong. Semua Main Quest lama tetap ada, jadi kamu tidak ketinggalan cerita.", "The main story has five Chapters. Each one opens new areas, and Chapter IV returns to Huanglong. Every old Main Quest stays in the game, so you have not missed any of the story.", {
      butir: [
        ["Chapter I, versi 1.0 sampai 1.3: Jinzhou di Huanglong, Mt. Firmament, lalu Black Shores.", "Chapter I, versions 1.0 to 1.3: Jinzhou in Huanglong, Mt. Firmament, then the Black Shores."],
        ["Chapter II, versi 2.0 sampai 2.8: Ragunna dan Septimont di Rinascita, lalu Honami City.", "Chapter II, versions 2.0 to 2.8: Ragunna and Septimont in Rinascita, then Honami City."],
        ["Chapter III, versi 3.0 sampai 3.4: Lahai-Roi dan Roya Frostlands.", "Chapter III, versions 3.0 to 3.4: Lahai-Roi and the Roya Frostlands."],
        ["Chapter IV, versi 3.5 sampai 3.8: Mengzhou di Huanglong, dimulai dari Land of Xuanfang.", "Chapter IV, versions 3.5 to 3.8: Mengzhou in Huanglong, starting in the Land of Xuanfang."],
        ["Chapter V, mulai versi 4.0: Sierra Buffalo di New Federation.", "Chapter V, from version 4.0: Sierra Buffalo in the New Federation."],
      ],
    }),
    b("Yang masih bisa kamu ambil dari versi lama", "What you can still get from old versions", "Baru mulai atau kembali main? Semua ini permanen menurut catatan update resminya.", "New or returning? All of this is permanent according to the official patch notes.", {
      butir: [
        ["Outfit gratis Perpetual Spark untuk Rover: selesaikan Main Quest Chapter III Act III, lalu klaim di halaman Events.", "The free Perpetual Spark outfit for Rover: finish Main Quest Chapter III Act III, then claim it on the Events page."],
        ["Dua tampilan Expedition Motorbike dari cerita: livery Memories of the Stars dari Whispers Between Stars, dan chassis Cloud Ride dari Main Quest Chapter IV Act I.", "Two Expedition Motorbike looks from the story: the Memories of the Stars livery from Whispers Between Stars, and the Cloud Ride chassis from Main Quest Chapter IV Act I."],
        ["Pedang 5★ gratis Bloodpact's Pledge untuk Rover: Aero, dari Main Quest Chapter II Act IV.", "The free 5★ sword Bloodpact's Pledge for Rover: Aero, from Main Quest Chapter II Act IV."],
        ["Strider Mechsuit, kendaraan terbang dan tempur dari Chapter V.", "The Strider Mechsuit, a vehicle for flying and fighting from Chapter V."],
        ["Tantangan yang diulang untuk Astrite: Tower of Adversity, Whimpering Wastes, dan Endstate Matrix.", "Recurring challenges that pay Astrite: Tower of Adversity, Whimpering Wastes and Endstate Matrix."],
        ["Weekly Activity: Fantasies of the Thousand Gateways dan Phantasma Dreamland: Rhapsody. Keduanya terbuka di Union Level 30 dan hadiahnya direset tiap Senin.", "Weekly Activity: Fantasies of the Thousand Gateways and Phantasma Dreamland: Rhapsody. Both open at Union Level 30 and reset their rewards every Monday."],
        ["New Voyage Events untuk akun baru: hadiah login, Union Level, target, dan cerita.", "New Voyage Events for new accounts: rewards for logging in, Union Level, goals and story."],
      ],
    }),
    b("Yang sudah tidak bisa didapat", "What is gone", "Hadiah event terbatas berakhir bersama versinya. Ini biasanya hadiah login, senjata 4★ dari event, Sigil, dan Phantom Echo tertentu.", "Limited event rewards end with their version. Usually that means login gifts, 4★ event weapons, Sigils and certain Phantom Echoes.", {
      butir: [
        ["Resonator dan senjata limited tidak hilang selamanya. Kamu menunggu bannernya kembali, dan riwayat lengkapnya ada di halaman Karakter.", "Limited Resonators and weapons are not gone forever. You wait for a rerun, and the full history is on the Characters page."],
        ["Lucy dan Rebecca dari kolaborasi Cyberpunk: Edgerunners hanya bisa ditarik sampai 1 Februari 2027. Ini kesempatan terakhir menurut pengumuman resminya.", "Lucy and Rebecca from the Cyberpunk: Edgerunners collab can be pulled until 1 February 2027. The official announcement calls it their last run."],
        ["Kode redeem lama hampir semuanya mati. Kode yang masih jalan ada di halaman Kode.", "Nearly every old redeem code is dead. The working ones are on the Codes page."],
      ],
    }),
    b("Harus mulai dari cerita lama?", "Do you have to start with the old story?", "Tidak harus. Pioneer Experience membuka cerita terbaru lebih awal, dan progres Main Quest lamamu tidak berubah. Di versi 4.0, fitur ini membuka Prologue Chapter V begitu syaratnya terpenuhi.", "No. Pioneer Experience opens the newest story early without changing your progress in the older Main Quests. In version 4.0 it unlocks the Chapter V Prologue once you meet the requirements.", {
      butir: [
        ["Main dari awal kalau kamu peduli cerita. Banyak karakter Chapter V dan IV sudah muncul di Chapter sebelumnya.", "Start from the beginning if you care about the story. Many Chapter IV and V characters first appear in earlier Chapters."],
        ["Pakai Pioneer Experience kalau kamu mengejar event, bahan, dan bos versi terbaru, lalu kembali ke cerita lama kapan saja.", "Use Pioneer Experience if you want the current events, materials and bosses, then go back to the old story whenever you like."],
      ],
    }),
    b("Seberapa sering versi baru keluar?", "How often do new versions arrive?", "Sejak 3.5, tiap versi berjalan 40 sampai 43 hari, atau sekitar enam minggu, dan dibagi dua paruh dengan banner berbeda. Banner 4.0 berakhir 1 Februari 2027, jadi 4.1 kemungkinan menyusul di awal Februari. Kuro Games belum mengumumkan tanggalnya.", "Since 3.5 each version has lasted 40 to 43 days, or about six weeks, split into two halves with different banners. The 4.0 banners end on 1 February 2027, so 4.1 will likely follow in early February. Kuro Games has not announced the date."),

    b("Versi 4.0: Sierra Buffalo dan Anna", "Version 4.0: Sierra Buffalo and Anna", "Rilis 22 Desember 2026, dengan judul Homebound, Into Twilight, Scars and All. Awal Chapter V, dan versi yang sedang berjalan.", "Released on 22 December 2026 as Homebound, Into Twilight, Scars and All. It opens Chapter V and is the current version.", {
      butir: [
        ["Karakter: Anna dengan Nightmare's Desire, lalu Lucielle dengan Meow mulai 14 Januari 2027.", "Characters: Anna with Nightmare's Desire, then Lucielle with Meow from 14 January 2027."],
        ["Cerita: Chapter V Prologue dan Act I, Rustbone's Plaint. Tales Quest Dust on the Old Trail menyusul 14 Januari, dengan hadiah broadblade 4★ Old Fang.", "Story: the Chapter V Prologue and Act I, Rustbone's Plaint. The Tales Quest Dust on the Old Trail follows on 14 January and gives the 4★ broadblade Old Fang."],
        ["Fitur: Strider Mechsuit dan Off-Tune mode baru, Tune Concord.", "Features: the Strider Mechsuit and a new Off-Tune mode, Tune Concord."],
        ["Permanen: Buffalo Gold Rush, New Fed, Old Scars, dan Mechsuit Prime. Yang terbatas: Astrite ×300 dari New Federation: An Invitation, selama 4.0 saja.", "Permanent: Buffalo Gold Rush, New Fed, Old Scars and Mechsuit Prime. Limited: Astrite ×300 from New Federation: An Invitation, during 4.0 only."],
      ],
      foto: [seni("4.0", "Key art resmi versi 4.0", "Official key art for version 4.0")],
    }),
    b("Versi 3.8: Train of Souls dan Lily", "Version 3.8: Train of Souls and Lily", "Rilis 12 November 2026, dengan judul Lilies in a Dying Dream. Penutup Chapter IV, dan tempat Anna pertama kali muncul.", "Released on 12 November 2026 as Lilies in a Dying Dream. It ends Chapter IV and is where Anna first appears.", {
      butir: [
        ["Karakter: Lily dengan Lullaby.", "Characters: Lily with Lullaby."],
        ["Cerita dan area: Chapter IV Act V, A Bouquet for Tomorrow, di Train of Souls. Masih bisa dimainkan.", "Story and area: Chapter IV Act V, A Bouquet for Tomorrow, on the Train of Souls. Still playable."],
        ["Fitur: Blitz Mode, dan Resonator Ascension Planner yang diperbarui.", "Features: Blitz Mode and an updated Resonator Ascension Planner."],
      ],
      foto: [seni("3.8", "Key art resmi versi 3.8", "Official key art for version 3.8")],
    }),
    b("Versi 3.7: Simulacrum Nexus dan Hsin", "Version 3.7: Simulacrum Nexus and Hsin", "Rilis 30 September 2026, dengan judul Prism's Illusion, Heart's Illumination.", "Released on 30 September 2026 as Prism's Illusion, Heart's Illumination.", {
      butir: [
        ["Karakter: Hsin dengan Blooming Jadehaven, lalu Suoming dengan Unspoken Rue mulai 22 Oktober.", "Characters: Hsin with Blooming Jadehaven, then Suoming with Unspoken Rue from 22 October."],
        ["Cerita dan area: Chapter IV Act IV, Simulacrum of the Heart, di Simulacrum Nexus of Mengzhou. Tales Quest pertama juga di sini, Moonlike Heart, Mortal Longing.", "Story and area: Chapter IV Act IV, Simulacrum of the Heart, in the Simulacrum Nexus of Mengzhou. The first Tales Quest, Moonlike Heart, Mortal Longing, is here too."],
        ["Masih bisa: event foto Past Dreams, Traced Seals dan event permanen Blooms for the Shadow.", "Still available: the photo event Past Dreams, Traced Seals and the permanent event Blooms for the Shadow."],
        ["Fitur: Echo yang sama ditumpuk di Backpack.", "Features: identical Echoes now stack in the Backpack."],
      ],
      foto: [seni("3.7", "Key art resmi versi 3.7", "Official key art for version 3.7")],
    }),
    b("Versi 3.6: Xuanyuan Domain dan Qingxiao", "Version 3.6: Xuanyuan Domain and Qingxiao", "Rilis 20 Agustus 2026, dengan judul Lamplight in Mirage, Sword's Resolve in Heart.", "Released on 20 August 2026 as Lamplight in Mirage, Sword's Resolve in Heart.", {
      butir: [
        ["Karakter: Qingxiao dengan Glint of Clouds, lalu Jingran dengan Thousandfold Deliverance mulai 10 September.", "Characters: Qingxiao with Glint of Clouds, then Jingran with Thousandfold Deliverance from 10 September."],
        ["Cerita dan area: Chapter IV Act III, Song of the Heart Sword, di Xuanyuan Domain, lalu segue The Nethermancer's Requiem. Keduanya permanen.", "Story and area: Chapter IV Act III, Song of the Heart Sword, in the Xuanyuan Domain, then the segue The Nethermancer's Requiem. Both are permanent."],
        ["Fitur: Mail Favorites dan tema tampilan untuk Expedition Motorbike.", "Features: Mail Favorites and display themes for the Expedition Motorbike."],
      ],
      foto: [seni("3.6", "Key art resmi versi 3.6", "Official key art for version 3.6")],
    }),
    b("Versi 3.5: Mengzhou dan Yangyang: Xuanling", "Version 3.5: Mengzhou and Yangyang: Xuanling", "Rilis 10 Juli 2026, dengan judul Blade of Past Resounds, Lingering Dream Hymns. Awal Chapter IV.", "Released on 10 July 2026 as Blade of Past Resounds, Lingering Dream Hymns. It opens Chapter IV.", {
      butir: [
        ["Karakter: Yangyang: Xuanling dengan Azure Oath, lalu Suisui dengan Firstlight's Herald mulai 30 Juli. Rover juga mendapat Attribute Electro.", "Characters: Yangyang: Xuanling with Azure Oath, then Suisui with Firstlight's Herald from 30 July. Rover also gained the Electro Attribute."],
        ["Cerita dan area: Chapter IV Act I, Act II, dan segue The Chant of Unseen Ties di Land of Xuanfang, plus tiga Exploration Quest.", "Story and area: Chapter IV Act I, Act II and the segue The Chant of Unseen Ties in the Land of Xuanfang, plus three Exploration Quests."],
        ["Masih bisa: Mingshen Notices, event foto Shape of Yesterday, dan chassis motor Cloud Ride dari Act I.", "Still available: Mingshen Notices, the photo event Shape of Yesterday, and the Cloud Ride motorbike chassis from Act I."],
        ["Fitur: New Voyage Events untuk akun baru.", "Features: New Voyage Events for new accounts."],
      ],
      foto: [seni("3.5", "Key art resmi versi 3.5", "Official key art for version 3.5")],
    }),
    b("Versi 3.4: kolaborasi Edgerunners dan Lucilla", "Version 3.4: Edgerunners collab and Lucilla", "Rilis 8 Juni 2026, dengan judul The Dream Not Dreamed. Kolaborasi dengan Cyberpunk: Edgerunners.", "Released on 8 June 2026 as The Dream Not Dreamed. A collaboration with Cyberpunk: Edgerunners.", {
      butir: [
        ["Karakter: Lucy dengan Spectral Trigger dan Rebecca dengan Skull Thrasher, lalu Lucilla dengan Freeze Frame mulai 13 Juni. Selama versi ini Rebecca gratis dari event login.", "Characters: Lucy with Spectral Trigger and Rebecca with Skull Thrasher, then Lucilla with Freeze Frame from 13 June. Rebecca was free from a login event during this version."],
        ["Cerita: At Dream's Edge, cerita kolaborasinya, dan segue We Choose the Sky. Keduanya permanen.", "Story: At Dream's Edge, the collab story, and the segue We Choose the Sky. Both are permanent."],
        ["Masih bisa: event Phantasma Dreamland, lalu versi mingguannya, Phantasma Dreamland: Rhapsody.", "Still available: the Phantasma Dreamland event and its weekly version, Phantasma Dreamland: Rhapsody."],
        ["Fitur: tab Weekly Activity di Guidebook.", "Features: the Weekly Activity tab in the Guidebook."],
      ],
      foto: [seni("3.4-lucilla", "Lucilla di pengumuman resmi versi 3.4", "Lucilla in the official version 3.4 announcement")],
    }),
    b("Versi 3.3: Dimmr Plains, Hiyuki, dan Denia", "Version 3.3: Dimmr Plains, Hiyuki and Denia", "Rilis 30 April 2026, dengan judul Reverbs From the End of Galaxies. Versi anniversary kedua.", "Released on 30 April 2026 as Reverbs From the End of Galaxies. The second anniversary version.", {
      butir: [
        ["Karakter: Hiyuki dengan Frostburn, lalu Denia dengan Forged Dwarf Star mulai 21 Mei.", "Characters: Hiyuki with Frostburn, then Denia with Forged Dwarf Star from 21 May."],
        ["Cerita dan area: Chapter III Act V, Starlights from Yesterdays, dan dua segue di Dimmr Plains.", "Story and area: Chapter III Act V, Starlights from Yesterdays, and two segues in the Dimmr Plains."],
        ["Masih bisa: Into the Land of Paradox dan event foto Dimmr Travelogue.", "Still available: Into the Land of Paradox and the photo event Dimmr Travelogue."],
        ["Fitur: aksesori untuk outfit.", "Features: accessories for outfits."],
      ],
      foto: [seni("3.3", "Key art resmi versi 3.3", "Official key art for version 3.3")],
    }),
    b("Versi 3.2: Sigrika dan Endstate Matrix", "Version 3.2: Sigrika and Endstate Matrix", "Rilis 19 Maret 2026, dengan judul Resolution to Illuminate the Shadows.", "Released on 19 March 2026 as Resolution to Illuminate the Shadows.", {
      butir: [
        ["Karakter: Sigrika dengan Solsworn Ciphers.", "Characters: Sigrika with Solsworn Ciphers."],
        ["Cerita: Chapter III Act IV, Gold Suspended in Shadows, lalu segue Rabbit Reflected in Shades.", "Story: Chapter III Act IV, Gold Suspended in Shadows, then the segue Rabbit Reflected in Shades."],
        ["Masih bisa: Whispers Between Stars, cerita sampingan beberapa Resonator dengan hadiah Astrite dan livery motor Memories of the Stars.", "Still available: Whispers Between Stars, side stories for several Resonators that give Astrite and the Memories of the Stars motorbike livery."],
        ["Fitur: Endstate Matrix, tantangan sulit yang berulang.", "Features: Endstate Matrix, a recurring hard challenge."],
      ],
      foto: [seni("3.2", "Key art resmi versi 3.2", "Official key art for version 3.2")],
    }),
    b("Versi 3.1: Frostlands Surface dan Aemeath", "Version 3.1: Frostlands Surface and Aemeath", "Rilis 5 Februari 2026, dengan judul For You Who Walk in Snow.", "Released on 5 February 2026 as For You Who Walk in Snow.", {
      butir: [
        ["Karakter: Aemeath dengan Everbright Polestar, lalu Luuk Herssen dengan Daybreaker's Spine mulai 26 Februari.", "Characters: Aemeath with Everbright Polestar, then Luuk Herssen with Daybreaker's Spine from 26 February."],
        ["Cerita dan area: Chapter III Act III, The Star That Voyages Far, di Frostlands Surface, lalu segue All That Sunlight Touches.", "Story and area: Chapter III Act III, The Star That Voyages Far, in the Frostlands Surface, then the segue All That Sunlight Touches."],
        ["Masih bisa: outfit Rover gratis Perpetual Spark sesudah Act III.", "Still available: the free Rover outfit Perpetual Spark after Act III."],
        ["Fitur: lima Echo 5★ bisa digabung menjadi satu dengan Sonata pilihanmu.", "Features: five 5★ Echoes can be merged into one with a Sonata Effect of your choice."],
      ],
      foto: [seni("3.1", "Key art resmi versi 3.1", "Official key art for version 3.1")],
    }),
    b("Versi 3.0: Lahai-Roi, Lynae, dan Mornye", "Version 3.0: Lahai-Roi, Lynae and Mornye", "Rilis 25 Desember 2025, dengan judul We Who See the Stars. Awal Chapter III.", "Released on 25 December 2025 as We Who See the Stars. It opens Chapter III.", {
      butir: [
        ["Karakter: Lynae dengan Spectrum Blaster, lalu Mornye dengan Starfield Calibrator mulai 15 Januari 2026.", "Characters: Lynae with Spectrum Blaster, then Mornye with Starfield Calibrator from 15 January 2026."],
        ["Cerita dan area: Chapter III Prologue, Act I, dan Act II di Lahai-Roi, wilayah Startorch Academy, plus tiga Exploration Quest.", "Story and area: the Chapter III Prologue, Act I and Act II in Lahai-Roi, home of Startorch Academy, plus three Exploration Quests."],
        ["Masih bisa: Operation: Frontier Renewal, membangun kembali rute Lahai-Roi, dari Union Level 8.", "Still available: Operation: Frontier Renewal, where you rebuild Lahai-Roi's routes, from Union Level 8."],
        ["Fitur: Expedition Motorbike, Tune Break, dan lima senjata 5★ standar baru, Synth Armament.", "Features: the Expedition Motorbike, Tune Break, and five new standard 5★ weapons, the Synth Armament series."],
      ],
      foto: [seni("3.0", "Key art resmi versi 3.0", "Official key art for version 3.0")],
    }),
    b("Versi 2.8: Honami City dan Chisa", "Version 2.8: Honami City and Chisa", "Rilis 20 November 2025, dengan judul To the City Set in Amber. Penutup Chapter II.", "Released on 20 November 2025 as To the City Set in Amber. It closes Chapter II.", {
      butir: [
        ["Karakter: Chisa dengan Kumokiri, dan Buling (4★).", "Characters: Chisa with Kumokiri, and Buling (4★)."],
        ["Cerita dan area: Chapter II Act XII, Stagnant Dawn on Wastelands, dan segue Flowing Starlight in the Iris di Honami City, Chronorift Metropolis.", "Story and area: Chapter II Act XII, Stagnant Dawn on Wastelands, and the segue Flowing Starlight in the Iris in Honami City, Chronorift Metropolis."],
        ["Masih bisa: sarang Echo Nightmare harian di Honami City, tanpa Waveplate.", "Still available: the daily Nightmare Nest in Honami City, at no Waveplate cost."],
        ["Fitur: rekomendasi Echo utama.", "Features: main Echo recommendations."],
      ],
      foto: [seni("2.8", "Key art resmi versi 2.8", "Official key art for version 2.8")],
    }),
    b("Versi 2.7: Galbrena dan Qiuyuan", "Version 2.7: Galbrena and Qiuyuan", "Rilis 9 Oktober 2025, dengan judul Dawn Breaks on Dark Tides.", "Released on 9 October 2025 as Dawn Breaks on Dark Tides.", {
      butir: [
        ["Karakter: Galbrena dengan Lux & Umbra, lalu Qiuyuan dengan Emerald Sentence mulai 30 Oktober.", "Characters: Galbrena with Lux & Umbra, then Qiuyuan with Emerald Sentence from 30 October."],
        ["Cerita dan area: Chapter II Act X dan Act XI, dengan Three Heroes' Crest dan Journeying Paradise, lalu segue A Stranger in a Strange Land.", "Story and area: Chapter II Act X and Act XI, with Three Heroes' Crest and the Journeying Paradise, then the segue A Stranger in a Strange Land."],
        ["Masih bisa: sarang Echo Nightmare harian di Three Heroes' Crest.", "Still available: the daily Nightmare Nest at Three Heroes' Crest."],
      ],
      foto: [seni("2.7", "Key art resmi versi 2.7", "Official key art for version 2.7")],
    }),
    b("Versi 2.6: Sanguis Plateaus, Augusta, dan Iuno", "Version 2.6: Sanguis Plateaus, Augusta and Iuno", "Rilis 28 Agustus 2025, dengan judul By Sun's Scourge, By Moon's Revelation.", "Released on 28 August 2025 as By Sun's Scourge, By Moon's Revelation.", {
      butir: [
        ["Karakter: Augusta dengan Thunderflare Dominion, lalu Iuno dengan Moongazer's Sigil mulai 17 September.", "Characters: Augusta with Thunderflare Dominion, then Iuno with Moongazer's Sigil from 17 September."],
        ["Cerita dan area: Chapter II Act VIII, By Sun's Burning Hand, dan Act IX, By Moon's Fated Light, di Sanguis Plateaus.", "Story and area: Chapter II Act VIII, By Sun's Burning Hand, and Act IX, By Moon's Fated Light, in the Sanguis Plateaus."],
        ["Masih bisa: quest sampingan Dream of A Rusted Sword, yang memberi Phantom: Kerasaur.", "Still available: the side quest Dream of A Rusted Sword, which gives Phantom: Kerasaur."],
      ],
      foto: [seni("2.6", "Key art resmi versi 2.6", "Official key art for version 2.6")],
    }),
    b("Versi 2.5: Fabricatorium of the Deep dan Phrolova", "Version 2.5: Fabricatorium of the Deep and Phrolova", "Rilis 24 Juli 2025, dengan judul Unfading Melody of Life.", "Released on 24 July 2025 as Unfading Melody of Life.", {
      butir: [
        ["Karakter: Phrolova dengan Lethean Elegy.", "Characters: Phrolova with Lethean Elegy."],
        ["Cerita dan area: Chapter II Act VII, Dreamcatchers in the Secret Gardens, di Fabricatorium of the Deep, lalu Main Quest Overture: Rust, Sword and the Sun tentang masa lalu Augusta. Keduanya permanen.", "Story and area: Chapter II Act VII, Dreamcatchers in the Secret Gardens, in the Fabricatorium of the Deep, then the Main Quest Overture: Rust, Sword and the Sun about Augusta's past. Both are permanent."],
        ["Masih bisa: Nightmare Purification, Echo Nightmare harian tanpa Waveplate.", "Still available: Nightmare Purification, daily Nightmare Echoes at no Waveplate cost."],
        ["Fitur: Echo bisa dikunci dan dibuang otomatis, dan slot tim naik dari 5 menjadi 10.", "Features: automatic locking and discarding of Echoes, and team slots went from 5 to 10."],
      ],
      foto: [seni("2.5", "Key art resmi versi 2.5", "Official key art for version 2.5")],
    }),
    b("Versi 2.4: Septimont, Cartethyia, dan Lupa", "Version 2.4: Septimont, Cartethyia and Lupa", "Rilis 12 Juni 2025, dengan judul Lightly We Toss the Crown.", "Released on 12 June 2025 as Lightly We Toss the Crown.", {
      butir: [
        ["Karakter: Cartethyia dengan Defier's Thorn, lalu Lupa dengan Wildfire Mark mulai 3 Juli.", "Characters: Cartethyia with Defier's Thorn, then Lupa with Wildfire Mark from 3 July."],
        ["Cerita dan area: Chapter II Act V, Shadow of Glory, dan Act VI, Flames of Heart, di Septimont, plus tiga Exploration Quest Where Sky is Clear and Glory Shines dan satu lagi, Flames in the Deep.", "Story and area: Chapter II Act V, Shadow of Glory, and Act VI, Flames of Heart, in Septimont, plus the three Exploration Quests of Where Sky is Clear and Glory Shines and one more, Flames in the Deep."],
        ["Masih bisa: Banners Never Fall, tantangan berburu Tacet Discord.", "Still available: Banners Never Fall, a Tacet Discord hunting challenge."],
      ],
      foto: [seni("2.4", "Key art resmi versi 2.4", "Official key art for version 2.4")],
    }),
    b("Versi 2.3: Zani dan Ciaccona", "Version 2.3: Zani and Ciaccona", "Rilis 29 April 2025, dengan judul Fiery Arpeggio of Summer Reunion. Versi anniversary pertama.", "Released on 29 April 2025 as Fiery Arpeggio of Summer Reunion. The first anniversary version.", {
      butir: [
        ["Karakter: Zani dengan Blazing Justice, lalu Ciaccona dengan Woodland Aria mulai 22 Mei.", "Characters: Zani with Blazing Justice, then Ciaccona with Woodland Aria from 22 May."],
        ["Cerita: Companion Story Zani, A Blaze in the Dark. Masih bisa dimainkan dari Union Level 20.", "Story: Zani's Companion Story, A Blaze in the Dark. Still playable from Union Level 20."],
        ["Fitur: hadiah ulang tahun, Glossary, tombol ulang untuk bos, dan Data Modification, yang mengganti main stat Echo 5★ yang belum dinaikkan.", "Features: birthday gifts, the Glossary, a restart button for bosses, and Data Modification, which changes the main stat of a 5★ Echo you have not levelled."],
      ],
      foto: [seni("2.3", "Key art resmi versi 2.3", "Official key art for version 2.3")],
    }),
    b("Versi 2.2: Avinoleum, Cantarella, dan Rover: Aero", "Version 2.2: Avinoleum, Cantarella and Rover: Aero", "Rilis 27 Maret 2025, dengan judul Tangled Truth in Inverted Tower.", "Released on 27 March 2025 as Tangled Truth in Inverted Tower.", {
      butir: [
        ["Karakter: Cantarella dengan Whispers of Sirens. Rover mendapat Attribute Aero, dan bisa menyembuhkan tim.", "Characters: Cantarella with Whispers of Sirens. Rover gained the Aero Attribute, which can heal the team."],
        ["Cerita dan area: Chapter II Act IV, The Maiden, The Defier, The Death Crier, di Avinoleum. Act ini membuka Rover: Aero, jadi dia masih bisa kamu dapat gratis.", "Story and area: Chapter II Act IV, The Maiden, The Defier, The Death Crier, in Avinoleum. This Act unlocks Rover: Aero, so you can still get that form for free."],
        ["Masih bisa: pedang 5★ gratis Bloodpact's Pledge dari Act IV, yang dibuat untuk Rover: Aero, Companion Story Cantarella, A Fleeting Night's Dream, dan Exploration Quest Should the Shooting Stars Blaze.", "Still available: the free 5★ sword Bloodpact's Pledge from Act IV, made for Rover: Aero, Cantarella's Companion Story, A Fleeting Night's Dream, and the Exploration Quest Should the Shooting Stars Blaze."],
      ],
      foto: [seni("2.2", "Key art resmi versi 2.2", "Official key art for version 2.2")],
    }),
    b("Versi 2.1: Riccioli Islands, Phoebe, dan Brant", "Version 2.1: Riccioli Islands, Phoebe and Brant", "Rilis 13 Februari 2025, dengan judul Waves Sing, and the Cerulean Bird Calls.", "Released on 13 February 2025 as Waves Sing, and the Cerulean Bird Calls.", {
      butir: [
        ["Karakter: Phoebe dengan Luminous Hymn, lalu Brant dengan Unflickering Valor mulai 6 Maret.", "Characters: Phoebe with Luminous Hymn, then Brant with Unflickering Valor from 6 March."],
        ["Cerita dan area: Vault Underground lewat Exploration Quest Silent as a Falling Leaf, Riccioli Islands lewat Tutorial Quest Set Sail! Pro Angler!, dan Companion Story Brant, Sail Day, Captain!", "Story and area: the Vault Underground through the Exploration Quest Silent as a Falling Leaf, the Riccioli Islands through the Tutorial Quest Set Sail! Pro Angler!, and Brant's Companion Story, Sail Day, Captain!"],
        ["Masih bisa: memancing di Old Man and the Whale, dan Whimpering Wastes dari Union Level 30.", "Still available: fishing in Old Man and the Whale, and Whimpering Wastes from Union Level 30."],
        ["Fitur: saran Echo, preset Echo, dan filter stat.", "Features: Echo suggestions, Echo presets and stat filters."],
      ],
      foto: [seni("2.1", "Key art resmi versi 2.1", "Official key art for version 2.1")],
    }),
    b("Versi 2.0: Rinascita, Carlotta, dan Roccia", "Version 2.0: Rinascita, Carlotta and Roccia", "Rilis 2 Januari 2025, dengan judul All Silent Souls Can Sing. Awal Chapter II dan wilayah besar kedua.", "Released on 2 January 2025 as All Silent Souls Can Sing. It opens Chapter II and the second major region.", {
      butir: [
        ["Karakter: Carlotta dengan The Last Dance, lalu Roccia dengan Tragicomedy mulai 23 Januari.", "Characters: Carlotta with The Last Dance, then Roccia with Tragicomedy from 23 January."],
        ["Cerita dan area: Chapter II Prologue sampai Act III di Ragunna, plus Companion Story Carlotta dan Roccia. Semuanya masih ada.", "Story and area: the Chapter II Prologue to Act III in Ragunna, plus Companion Stories for Carlotta and Roccia. All still there."],
        ["Fitur: terbang dengan Utility jenis Flight, outfit karakter, dan pilihan mengganti penampilan Rover.", "Features: flying with a Flight-type Utility, character outfits, and an option to switch Rover's appearance."],
      ],
      foto: [seni("2.0", "Key art resmi versi 2.0", "Official key art for version 2.0")],
    }),
    b("Versi 1.4: Camellya", "Version 1.4: Camellya", "Rilis 14 November 2024, dengan judul When the Night Knocks.", "Released on 14 November 2024 as When the Night Knocks.", {
      butir: [
        ["Karakter: Camellya dengan Red Spring, dan Lumi (4★).", "Characters: Camellya with Red Spring, and Lumi (4★)."],
        ["Masih bisa: Companion Story Camellya, Forking Paths Among the Stars, dan event Somnium Labyrinth yang menjadi permanen, dari Union Level 17.", "Still available: Camellya's Companion Story, Forking Paths Among the Stars, and the Somnium Labyrinth event, which became permanent, from Union Level 17."],
        ["Fitur: Weapon Projection untuk mengganti tampilan senjata, dan Fast Travel ke bos dan Tacet Suppression dari peta.", "Features: Weapon Projection to change how a weapon looks, and Fast Travel to bosses and Tacet Suppression from the map."],
      ],
      foto: [seni("1.4", "Key art resmi versi 1.4", "Official key art for version 1.4")],
    }),
    b("Versi 1.3: Black Shores dan Shorekeeper", "Version 1.3: Black Shores and Shorekeeper", "Rilis 29 September 2024, dengan judul To the Shore's End. Penutup Chapter I.", "Released on 29 September 2024 as To the Shore's End. It closes Chapter I.", {
      butir: [
        ["Karakter: Shorekeeper dengan Stellar Symphony, dan Youhu (4★).", "Characters: Shorekeeper with Stellar Symphony, and Youhu (4★)."],
        ["Cerita dan area: Chapter I Act VIII, To the Shore's End, di Black Shores, dan Companion Story Encore. Masih bisa dimainkan.", "Story and area: Chapter I Act VIII, To the Shore's End, on the Black Shores, and Encore's Companion Story. Still playable."],
        ["Fitur: Batch Merge, menggabungkan sampai 100 Echo sekaligus.", "Features: Batch Merge, for merging up to 100 Echoes at once."],
      ],
      foto: [seni("1.3", "Key art resmi versi 1.3", "Official key art for version 1.3")],
    }),
    b("Versi 1.2: Zhezhi dan Xiangli Yao", "Version 1.2: Zhezhi and Xiangli Yao", "Rilis 15 Agustus 2024, dengan judul In the Turquoise Moonglow.", "Released on 15 August 2024 as In the Turquoise Moonglow.", {
      butir: [
        ["Karakter: Zhezhi dengan Rime-Draped Sprouts, lalu Xiangli Yao dengan Verity's Handle mulai 7 September.", "Characters: Zhezhi with Rime-Draped Sprouts, then Xiangli Yao with Verity's Handle from 7 September."],
        ["Masih bisa: Companion Story Zhezhi, True Colors, dan Exploration Quest Vigil of Endless Night.", "Still available: Zhezhi's Companion Story, True Colors, and the Exploration Quest Vigil of Endless Night."],
        ["Fitur: Waveplate yang berlebih disimpan sebagai Waveplate Crystal, jadi tidak langsung hangus.", "Features: excess Waveplates are stored as Waveplate Crystals instead of going to waste."],
      ],
      foto: [seni("1.2", "Key art resmi versi 1.2", "Official key art for version 1.2")],
    }),
    b("Versi 1.1: Mt. Firmament, Jinhsi, dan Changli", "Version 1.1: Mt. Firmament, Jinhsi and Changli", "Rilis 28 Juni 2024, dengan judul Thaw of Eons.", "Released on 28 June 2024 as Thaw of Eons.", {
      butir: [
        ["Karakter: Jinhsi dengan Ages of Harvest, lalu Changli dengan Blazing Brilliance mulai 22 Juli.", "Characters: Jinhsi with Ages of Harvest, then Changli with Blazing Brilliance from 22 July."],
        ["Cerita dan area: Chapter I Act VII, Thaw of Eons, di Mt. Firmament, dan Companion Story Changli, Immortal Blaze. Masih bisa dimainkan.", "Story and area: Chapter I Act VII, Thaw of Eons, on Mt. Firmament, and Changli's Companion Story, Immortal Blaze. Still playable."],
        ["Fitur: batas level Data Bank naik ke 21. Di level itu semua Echo yang jatuh bintang lima.", "Features: the Data Bank level cap rose to 21. At that level every Echo that drops is five-star."],
      ],
      foto: [seni("1.1", "Key art resmi versi 1.1", "Official key art for version 1.1")],
    }),
    b("Versi 1.0: rilis global", "Version 1.0: global release", "Rilis 23 Mei 2024, dengan judul Waking of a World. Data versi ini dari wiki komunitas, karena catatan resminya mulai dari 1.1.", "Released on 23 May 2024 as Waking of a World. This version's data comes from the community wiki, since the official patch notes start at 1.1.", {
      butir: [
        ["Karakter limited: Jiyan dengan Verdant Summit, lalu Yinlin dengan Stringmaster mulai 6 Juni.", "Limited characters: Jiyan with Verdant Summit, then Yinlin with Stringmaster from 6 June."],
        ["Karakter 5★ standar: Calcharo, Encore, Jianxin, Lingyang, dan Verina. Mereka masih ada di Convene standar.", "Standard 5★ characters: Calcharo, Encore, Jianxin, Lingyang and Verina. They are still in the Standard Convene."],
        ["Cerita dan area: Prologue dan Chapter I Act I sampai Act VI di Huanglong, sekitar kota Jinzhou. Masih jadi titik awal semua akun baru.", "Story and area: the Prologue and Chapter I Act I to Act VI in Huanglong, around the city of Jinzhou. Every new account still starts here."],
      ],
    }),
  ],
};

export const versi = halaman("versions", "All Versions", isi, {
  judul: n("Semua Versi Wuthering Waves", "All Wuthering Waves Versions"),
  topik: n("1.0 sampai 4.0, Tanggal dan Isinya", "1.0 to 4.0, Dates and Content"),
  kartu: n("Karakter, area, dan konten yang masih ada dari 1.0 ke 4.0.", "Characters, areas and what is still playable from 1.0 to 4.0."),
  ringkas: n("Tanggal rilis, karakter, senjata, area, dan cerita tiap versi, plus konten lama yang masih bisa dimainkan.", "Release dates, characters, weapons, areas and story for each version, plus old content you can still play."),
  utama: { posisi: 50, id: "Key art resmi Wuthering Waves", en: "Official Wuthering Waves key art" },
  fakta: [
    [n("Versi sekarang", "Current version"), n("4.0, sejak 22 Desember 2026", "4.0, since 22 December 2026")],
    [n("Rilis pertama", "First release"), n("1.0, 23 Mei 2024", "1.0, 23 May 2024")],
    [n("Lama satu versi", "Version length"), n("Sekitar enam minggu", "About six weeks")],
    [n("Cerita terbaru", "Latest story"), n("Chapter V Act I", "Chapter V Act I")],
    [n("Bisa langsung ke cerita baru?", "Skip to the new story?"), n("Ya, lewat Pioneer Experience", "Yes, through Pioneer Experience")],
  ],
});
