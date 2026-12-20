// Kode TRENCH: DECAY di #codes Discord resminya (discord.gg/trenchdecay, server studio rook.), disalin pemilik
// situs 20 Des 2026. Jam lokal GMT+4 → UTC, ketelitian menit, tanpa tautan pesan.
//
// HAMPIR SEMUA kodenya minta pemain menekan reaction di pengumumannya dulu, supaya bot Discord-nya (@Appy)
// mengenali username-nya. Tanpa itu kodenya ditolak: ditulis di catatan gamenya (site/src/catatan/trench-decay.mjs).
//
// 21 Nov 2026 developer menulis "[Old Codes have now been archived]". BUKAN `matikanSumber`: 10MVISITS (14 Nov)
// masih tertulis di deskripsi game 18 Des dan dilaporkan jalan oleh pemain 20 Des, jadi tidak semua kode yang
// lebih tua mati. Yang lebih tua ditandai `cek` (CEK DULU) selama situs lain masih mencatatnya aktif.
//
// Empat kode (opsi `kanal`) cuma dibagikan di #update-log, disalin di hari yang sama. "THELIVEFUN+ 1000 Medals"
// (10 Okt) tak ditulis: tak jelas tanda + itu bagian kodenya atau bukan.
//
// Tidak ditulis: kode pribadi sekali pakai untuk level Discord dan booster.
const ARSIP = Date.parse("2026-11-21T00:03:00Z");
const MASIH_JALAN = new Set(["10MVISITS"]);

// [waktu UTC, teks verbatim (nama orang dan ping dibuang), [[kode, hadiah verbatim | null]], opsi]
const CODES = [
  ["2026-07-04T01:05:00Z", "Codes for all!\nMeleeCrateFreebie1 +1 Enlisted Melees Crate\nCosmeticCrateTryMeOut +1 Enlisted Cosmetics Crate\nFirearmsMoreLikeArmFire +1 Enlisted Firearms Crate",
    [["MeleeCrateFreebie1", "+1 Enlisted Melees Crate"], ["CosmeticCrateTryMeOut", "+1 Enlisted Cosmetics Crate"], ["FirearmsMoreLikeArmFire", "+1 Enlisted Firearms Crate"]]],
  // Kodenya hanya di gambar "TRENCH: BETA 1.0.0 — BETA RELEASE CODES".
  ["2026-07-05T15:52:00Z", "", [["BetaT3st3r", "BETA Tester Gas Mask and BETA Tester Rank"], ["EarlySupporterTimeAddUp", "+1HR to the Early Supporter Event, Instant ES CHAPEAU unlock!"], ["100MedalsForFree", null]], { gambar: true }],
  ["2026-07-05T17:25:00Z", "USE CODE: MajorDefenseBackUp", [["MajorDefenseBackUp", null]]],
  ["2026-07-06T21:44:00Z", "USE CODE: MAJORUPDATEPUSHOUTLETSGO for 2 cosmetic crates!", [["MAJORUPDATEPUSHOUTLETSGO", "2 cosmetic crates"]]],
  ["2026-07-08T05:41:00Z", "USE CODE MERCILESSWARBOND FOR 300 MEDALS AND 2 COSMETIC CRATES!?", [["MERCILESSWARBOND", "300 MEDALS AND 2 COSMETIC CRATES"]]],
  ["2026-07-12T16:17:00Z", "How are you guys enjoying the update? Use code:\nMajorObjectives\nFor medals AND cosmetics!", [["MajorObjectives", null]]],
  ["2026-07-22T20:58:00Z", "We hit 1M VISITS ALREADY !?!?!\nUSE CODE: 1MVISITS for 800 medals and 3 cosmetic crates!", [["1MVISITS", "800 medals and 3 cosmetic crates"]]],
  ["2026-07-26T07:45:00Z", "We reached the front page!\nUse code FRONTPAGEREWARD\nFor 400 medals, 2 cos crates, 1 fire and melee crate.", [["FRONTPAGEREWARD", "400 medals, 2 cos crates, 1 fire and melee crate"]]],
  ["2026-07-27T05:05:00Z", "Use code DMH1AMTESTING for 300 free medals!", [["DMH1AMTESTING", "300 free medals"]], { kanal: "update-log" }],
  ["2026-07-29T03:03:00Z", "WE HIT 5k MEMBERS ON DISCORD! USE 5KMEMBERSPEAK! FOR REWARDS", [["5KMEMBERSPEAK!", null]]],
  ["2026-08-21T22:36:00Z", "4MVISITS - 600 MEDALS", [["4MVISITS", "600 MEDALS"]]],
  ["2026-08-22T04:13:00Z", "Finally, as thanks for sticking around, use code: DEFENSEWEEKENDBASH for 400 Medals!", [["DEFENSEWEEKENDBASH", "400 Medals"]], { kanal: "update-log" }],
  ["2026-08-23T08:04:00Z", "HIDDENCODELOLUFOUNDME - 400 Medals", [["HIDDENCODELOLUFOUNDME", "400 Medals"]], { kanal: "update-log" }],
  ["2026-08-28T23:07:00Z", "FREECOLUMBIAWARBONDCEF\nFIRST TEN PEOPLE FOR FREE WARBOND!!", [["FREECOLUMBIAWARBONDCEF", "FREE WARBOND"]], { mati: true }],
  // BRAZILINDEP hanya di gambar ("TRENCH DECAY X BRAZIL INDEPENDENCE DAY!").
  ["2026-09-05T00:05:00Z", "CODE 1\nHAPPY BRAZILIAN INDEPENDENCE DAY!!!!", [["BRAZILINDEP", null]], { gambar: true }],
  ["2026-09-05T00:05:00Z", "FINALPUSHUPDATE\nCODE 2 FOR 2K MEDALS AND 2 COSMETIC CRATES\nREACT TO MAKE IT WORK", [["FINALPUSHUPDATE", "2K MEDALS AND 2 COSMETIC CRATES"]]],
  ["2026-09-25T23:04:00Z", "INTOTHEDEEP\nREACT TO CLAIM IT\nBELLSARECHIMING\nREACT TO CLAIM FOR THE EVENTTT", [["INTOTHEDEEP", null], ["BELLSARECHIMING", null]]],
  ["2026-10-10T02:40:00Z", "New code `3KCCU`: 3000 medals, first 3000 players only", [["3KCCU", "3000 medals"]], { kanal: "update-log" }],
  // Hadiah tak diisi: 38 menit kemudian developer meminta maaf, dan situs lain mencatatnya cuma 1 Medal.
  ["2026-10-11T02:38:00Z", "Code is: SUPERCODE1000\n1000 MEDALS AND INFINITE USES!! REACT TO MAKE SURE IT WORKS (NEEDS USERNAME)", [["SUPERCODE1000", null]]],
  ["2026-10-11T03:16:00Z", "RETURNCODE1000 (Will return 1000 medals)\nWOULDYOUCODER (Code minigame for medals)\nMYSTERYCODE100 (Special delivery!)\nDECISION1000 (Fate of the Enlisted)\nYou must react to this message so our @Appy bot can properly verify discord members. Enjoy!",
    [["RETURNCODE1000", "1000 medals"], ["WOULDYOUCODER", "Code minigame for medals"], ["MYSTERYCODE100", "Special delivery!"], ["DECISION1000", "Fate of the Enlisted"]]],
  ["2026-10-11T03:43:00Z", "Okay, if you missed out on the Prototype weapons, or would like one last reward code, you may use this one to get them.\nPROTOTYPECLAIMCODE", [["PROTOTYPECLAIMCODE", "Prototype weapons"]]],
  ["2026-10-12T03:13:00Z", "Use code: THECODEXBADGE\nYou must react so @Appy can verify you!", [["THECODEXBADGE", null]]],
  ["2026-10-14T04:21:00Z", "Use Code: INTELFACTOR\nYou must react so @Appy can verify you!", [["INTELFACTOR", null]]],
  ["2026-10-23T22:51:00Z", "REACT TO CLAIM CODES!\nINFODOC1500\n1,500 Intel Docs\nREGALIAYESPLEASE\n2 Regalia crates\nCHARMSOHMY\n2 Charm crates\nCOSMETICSNEW\n2 Cosmetic crates\nGIVEMEMYHAND\n2 Dead Man’s Hand draws\nWHATISMYFUTURE\n1 tarot draw\nLETSGETTHISPARTYSTARTED\n2 hours of supporter time\nFINALMEDALCODE\n3,000 Medals",
    [["INFODOC1500", "1,500 Intel Docs"], ["REGALIAYESPLEASE", "2 Regalia crates"], ["CHARMSOHMY", "2 Charm crates"], ["COSMETICSNEW", "2 Cosmetic crates"], ["GIVEMEMYHAND", "2 Dead Man’s Hand draws"], ["WHATISMYFUTURE", "1 tarot draw"], ["LETSGETTHISPARTYSTARTED", "2 hours of supporter time"], ["FINALMEDALCODE", "3,000 Medals"]]],
  ["2026-10-28T05:52:00Z", "USE CODE: PUMPKINPARTY FOR +200 PUMPKINS!!", [["PUMPKINPARTY", "+200 PUMPKINS"]]],
  ["2026-10-30T23:02:00Z", "ALL CODES, REACT TO CLAIM!\nPUMPKINPLEASE - 300 Pumpkins (You can buy the title now)\nTARTARUSTARTARSAUCE - 1 Tarot Crate\nREGARDINGREGALIA - 1 Regalia Crate\nHEAVYMEDAL - 2K Medals",
    [["PUMPKINPLEASE", "300 Pumpkins"], ["TARTARUSTARTARSAUCE", "1 Tarot Crate"], ["REGARDINGREGALIA", "1 Regalia Crate"], ["HEAVYMEDAL", "2K Medals"]]],
  ["2026-10-31T00:36:00Z", "CERBERUSESSECRETCRATES\nCERBERUSESSECRETCRATES2\nOnly valid for 1 hour, to apologize for early Cerb softlock!", [["CERBERUSESSECRETCRATES", null], ["CERBERUSESSECRETCRATES2", null]], { berlaku: "2026-10-31T01:36:00Z" }],
  ["2026-10-31T02:25:00Z", "TARTARUSLAGNOMORE\nOnly valid for 1 hour for lag fix!", [["TARTARUSLAGNOMORE", null]], { berlaku: "2026-10-31T03:25:00Z" }],
  ["2026-10-31T12:59:00Z", "OKAYONEMORECODE\nValid forever!", [["OKAYONEMORECODE", null]]],
  ["2026-11-14T00:01:00Z", "5 CODES!\nLIVEANDLETLIVE 2,000 medals\n10MVISITS 1,000 medals\nQOLFINALLYUPDATE 1 tarot card draw\n20KENLISTEES 1 tarot card draw\nBOSSTOKENHEADSTART 12 boss tokens",
    [["LIVEANDLETLIVE", "2,000 medals"], ["10MVISITS", "1,000 medals"], ["QOLFINALLYUPDATE", "1 tarot card draw"], ["20KENLISTEES", "1 tarot card draw"], ["BOSSTOKENHEADSTART", "12 boss tokens"]]],
  ["2026-11-21T00:03:00Z", "Big Batch of codes, coming your way!\nTHANKSGIVINGBOUNTY 2000 medals\nTHANKSGIVINGFEAST 50 turkey legs\nTHANKSGIVINGRAFFLE 20 vouchers\nTHANKSGIVINGDANCE 2 emote crates\nTHANKSGIVINGMANIFEST 50 turkey legs",
    [["THANKSGIVINGBOUNTY", "2000 medals"], ["THANKSGIVINGFEAST", "50 turkey legs"], ["THANKSGIVINGRAFFLE", "20 vouchers"], ["THANKSGIVINGDANCE", "2 emote crates"], ["THANKSGIVINGMANIFEST", "50 turkey legs"]]],
  ["2026-11-21T00:14:00Z", "Codes are fixed, here is compensation\nCODEWORKYPRIVATEPROPERTEH", [["CODEWORKYPRIVATEPROPERTEH", null]]],
  ["2026-12-04T23:53:00Z", "FREE CODES!\nBUGFIXER\n1,000 Medals\nROADTOMEDALS\n2,000 Medals\nCOSMETICALKINGDOM\n3 Cosmetics crates\nOPERANDUSRELEASE",
    [["BUGFIXER", "1,000 Medals"], ["ROADTOMEDALS", "2,000 Medals"], ["COSMETICALKINGDOM", "3 Cosmetics crates"], ["OPERANDUSRELEASE", null]]],
  // "only be valid for the weekend ... Maybe ill extend it...": pemain melaporkannya masih jalan 20 Des, jadi tanpa `berlaku`.
  ["2026-12-05T16:24:00Z", "HERES THE WARBOND CODE!\nDEADWESTISINTRENCHDECAYSUNIVERSE", [["DEADWESTISINTRENCHDECAYSUNIVERSE", "Warbond"]]],
  ["2026-12-19T00:04:00Z", "SANTASNICELIST\nDONTOPENTOOSOON (each +1 gift open)\nMEDALSFORCHRISTMAS (2,000 medals)\nNOTREALLYAWRAPPEDGIFT (one Cosmetics, one Charms and one Regalia crate)",
    [["SANTASNICELIST", "+1 gift open"], ["DONTOPENTOOSOON", "+1 gift open"], ["MEDALSFORCHRISTMAS", "2,000 medals"], ["NOTREALLYAWRAPPEDGIFT", "one Cosmetics, one Charms and one Regalia crate"]]],
  ["2026-12-19T16:34:00Z", "Codes for the day are ( Expires in 10 hours )\nFREEGIFTDAYONE\nSTANDOUTAGAIN\nTo give extra Medals, and more gift opens under the tree!", [["FREEGIFTDAYONE", null], ["STANDOUTAGAIN", null]], { berlaku: "2026-12-20T02:34:00Z" }],
];

export const RIWAYAT_TRENCH = CODES.map(([waktu, teks, kode, { gambar, kanal = "codes", ...opsi } = {}]) => ({
  game: "trench-decay", platform: "roblox", waktu, server: `TRENCH: DECAY #${kanal}`, url: "https://discord.gg/trenchdecay", teks, ...(gambar ? {} : { dariTeks: true }), ...opsi,
  kode: kode.map(([code, reward]) => ({ code, ...(reward ? { reward } : {}), ...(Date.parse(waktu) < ARSIP && !MASIH_JALAN.has(code) ? { cek: true } : {}) })),
}));
