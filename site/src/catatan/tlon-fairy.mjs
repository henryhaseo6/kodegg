// The Legend of Neverland: riwayat banner Flower Fairy, Flower Fairy Season, dan Selection Pool, dihitung dari 940 pengumuman di
// #official-news Discord resminya (Global), Apr 2022 – 20 Des 2026; diekspor pemilik situs 21 Des 2026.
// Ditambah Refreshed Wind Selection Pool (diumumkan 25 Des 2026) dan Delphinium kembali (28 Des 2026).
// Yang dihitung: pengumuman bertanggal yang memajang Flower Fairy itu sendiri, termasuk Simulated Link Pool; bukan Selection Pool,
// Stage Card Pool, atau event lain. Banner yang selesai 04:59 ditulis selesai hari sebelumnya. Dua salah ketik developer dibetulkan:
// Lycoris "2/11/2022" di posting 2 Des 2022, dan Bird of Paradise "28/2/2025" di posting 24 Jan 2025.
// Elemen dari Selection Pool-nya, atau dari hashtag pengumumannya. "Orchid Butterfly" di Simulated Link = Butterfly Orchid.

/** Potret (karya ArkGames, dipotong dari gambar pengumuman yang menyebut namanya): public/assets/catatan/tlon-fairy/. */
const TANPA_POTRET = new Set(["Lycoris", "Viola", "Eichhornia", "Blue Rose", "Snakeberry", "Kerria"]);
export const potret = (nama) => (TANPA_POTRET.has(nama) ? null : `/assets/catatan/tlon-fairy/${nama.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.webp`);

/** [Flower Fairy, elemen, banner sendiri terakhir, berapa kali, hari terakhir di Selection Pool, tercatat sejak]. Terbaru dulu. */
export const FAIRY = [
  ["Delphinium", "Wind", "2026-12-29 – 2027-01-01", "2", "–", "2026-10-01"],
  ["Borage", "Water", "2026-12-21 – 2026-12-24", "2", "–", "2026-08-01"],
  ["Cactus", "Wind", "2026-12-17 – 2026-12-20", "3", "–", "2026-09-20"],
  ["Poinsettia", "Holy", "2026-12-01 – 2026-12-14", "1", "2026-12-24", "2026-12-01"],
  ["Melodic Marigold", "Fire", "2026-11-23 – 2026-11-26", "5", "2026-12-02", "2025-10-01"],
  ["Peony", "Holy", "2026-11-19 – 2026-11-22", "1", "2026-12-24", "2026-11-19"],
  ["Winterholly", "Water", "2026-11-11 – 2026-11-14", "3", "2026-12-17", "2025-12-17"],
  ["Myrtle", "Earth", "2026-11-03 – 2026-11-06", "6", "–", "2025-05-28"],
  ["Chorisia", "Fire", "2026-11-01 – 2026-11-14", "1", "–", "2026-11-01"],
  ["Butterfly Orchid", "Holy", "2026-09-28 – 2026-10-01", "10", "2024-12-27", "2024-10-02"],
  ["Erythrina Primeval", "Fire", "2026-09-16 – 2026-09-19", "2", "2026-12-02", "2026-07-10"],
  ["Nightshade", "Holy", "2026-09-12 – 2026-09-15", "8", "2026-12-24", "2025-09-03"],
  ["Myrsine", "Fire", "2026-08-27 – 2026-08-30", "3", "2026-12-02", "2026-05-19"],
  ["Snakeberry", "Holy", "2026-08-23 – 2026-08-26", "10", "–", "2024-12-25"],
  ["Amaryllis", "Earth", "2026-08-19 – 2026-08-22", "5", "–", "2026-01-01"],
  ["Royal Jasmine", "Water", "2026-08-15 – 2026-08-18", "1", "2026-12-17", "2026-06-01"],
  ["Scarlet Bloom", "Holy", "2026-08-11 – 2026-08-14", "3", "2026-12-24", "2026-02-01"],
  ["Kerria", "Earth", "2026-07-30 – 2026-08-01", "2", "–", "2026-04-01"],
  ["Soapberry", "Wind", "2026-07-18 – 2026-07-21", "6", "2026-12-31", "2025-08-20"],
  ["Snapdragon", "Earth", "2026-01-14 – 2026-01-18", "4", "2026-07-02", "2025-04-09"],
  ["Bird of Paradise", "Earth", "2025-10-10 – 2025-10-14", "5", "2026-07-02", "2024-12-18"],
  ["Spring Radiance - Camellia", "Wind", "2025-09-27 – 2025-09-30", "5", "2026-12-31", "2024-12-04"],
  ["Frangipani", "Water", "2025-09-19 – 2025-09-23", "1", "2026-12-17", "2025-07-02"],
  ["Calamus", "Water", "2025-09-06 – 2025-09-09", "3", "2026-12-17", "2025-03-19"],
  ["Scarlet Wish Chestnut Rose", "Fire", "2025-07-11 – 2025-07-15", "2", "2026-12-02", "2025-02-12"],
  ["Disciplinary Officer Erythrina", "Earth", "2025-06-28 – 2025-07-01", "4", "2026-07-02", "2024-11-20"],
  ["Hibiscus", "Holy", "2025-02-08 – 2025-02-11", "5", "2026-08-27", "2024-02-28"],
  ["Lycoris", "Holy", "2025-01-11 – 2025-01-14", "9", "2026-08-27", "2022-10-03"],
  ["Gypsophila", "Holy", "2024-12-07 – 2024-12-10", "2", "2026-12-10", "2024-03-06"],
  ["Winter Cherry", "Fire", "2024-10-12 – 2024-10-14", "2", "2026-09-23", "2023-11-22"],
  ["Hydrangea of Flames", "Fire", "2024-09-25 – 2024-10-01", "2", "2026-09-23", "2024-04-03"],
  ["Tranquil Balloon Flower", "Wind", "2024-09-04 – 2024-09-09", "1", "2026-12-31", "2024-09-04"],
  ["Sakura", "Holy", "2024-08-31 – 2024-09-03", "3", "2026-08-27", "2023-03-15"],
  ["Mistletoe", "Holy", "2024-08-17 – 2024-08-20", "3", "2026-12-10", "2022-12-20"],
  ["Tulip", "Earth", "2024-08-13 – 2024-08-16", "2", "2026-07-02", "2024-05-01"],
  ["Dahlia", "Fire", "2024-07-28 – 2024-08-02", "1", "2026-09-23", "2024-07-28"],
  ["Ixora", "Fire", "2024-07-19 – 2024-07-23", "3", "2025-10-28", "2023-06-21"],
  ["Gardenia", "Water", "2024-06-12 – 2024-06-18", "1", "2026-12-17", "2024-06-12"],
  ["Blue Rose", "Water", "2024-05-25 – 2024-05-28", "2", "2026-09-16", "2024-02-07"],
  ["Almond Blossom", "Wind", "2024-05-15 – 2024-05-21", "2", "2026-12-31", "2024-03-20"],
  ["Twin Lotus", "Holy", "2024-02-21 – 2024-02-27", "5", "2026-12-10", "2023-01-13"],
  ["Foxglove", "Earth", "2024-01-31 – 2024-02-06", "2", "2025-10-21", "2023-09-27"],
  ["Lavender", "Water", "2024-01-24 – 2024-01-30", "2", "2025-11-03", "2023-07-19"],
  ["Edelweiss", "Wind", "2023-12-20 – 2023-12-26", "1", "2026-12-31", "2023-12-20"],
  ["Laurel", "Holy", "2023-10-04 – 2023-10-10", "2", "2026-12-10", "2023-05-30"],
  ["Eichhornia", "Water", "2023-08-23 – 2023-08-29", "1", "2025-11-03", "2023-08-23"],
  ["Hyacinth", "Wind", "2023-08-07 – 2023-08-12", "1", "2024-10-29", "2023-08-07"],
  ["Viola", "Water", "2023-08-01 – 2023-08-06", "3", "2024-06-25", "2022-11-15"],
  ["Dandelion", "Wind", "2023-07-12 – 2023-07-16", "2", "2025-12-15", "2023-04-11"],
  ["Rose", "Fire", "2023-06-09 – 2023-06-13", "2", "2025-09-23", "2023-02-08"],
  ["Carnation", "Earth", "2023-05-17 – 2023-05-23", "1", "2025-11-24", "2023-05-17"],
  ["Daisy", "Earth", "2023-04-23 – 2023-04-29", "2", "2025-10-21", "2023-01-25"],
];

/** [season, Flower Fairy baru, mulai]. S8, S14, S18, S20, S22, dan S24 tak punya pengumuman yang menyebut namanya. */
export const SEASON = [
  ["S27", "Poinsettia", "2026-12-01"],
  ["S26", "Chorisia", "2026-11-01"],
  ["S25", "Delphinium", "2026-10-01"],
  ["S23", "Borage", "2026-08-01"],
  ["S21", "Royal Jasmine", "2026-06-01"],
  ["S19", "Kerria", "2026-04-01"],
  ["S17", "Scarlet Bloom", "2026-02-01"],
  ["S16", "Amaryllis", "2026-01-01"],
  ["S15", "Winterholly", "2025-12-17"],
  ["S13", "Melodic Marigold", "2025-10-01"],
  ["S12", "Nightshade", "2025-09-03"],
  ["S11", "Soapberry", "2025-08-20"],
  ["S10", "Frangipani", "2025-07-02"],
  ["S9", "Myrtle", "2025-05-28"],
  ["S7", "Snapdragon", "2025-04-09"],
  ["S6", "Calamus", "2025-03-19"],
  ["S5", "Scarlet Wish Chestnut Rose", "2025-02-12"],
  ["S4", "Bird of Paradise", "2024-12-18"],
  ["S3", "Disciplinary Officer Erythrina", "2024-11-20"],
];

/** Selection Pool terakhir tiap elemen: [elemen, isinya, tanggal]. Dua yang terakhir untuk Holy, karena isinya bergantian. */
export const POOL = [
  ["Holy", "Nightshade, Scarlet Bloom, Peony, Poinsettia", "2026-12-18 – 2026-12-24"],
  ["Holy", "Twin Lotus, Mistletoe, Laurel, Gypsophila", "2026-12-04 – 2026-12-10"],
  ["Water", "Gardenia, Calamus, Frangipani, Winterholly, Royal Jasmine", "2026-12-11 – 2026-12-17"],
  ["Fire", "Scarlet Wish Chestnut Rose, Melodic Marigold, Myrsine, Erythrina Primeval", "2026-11-27 – 2026-12-02"],
  ["Wind", "Edelweiss, Almond Blossom, Soapberry, Spring Radiance - Camellia, Tranquil Balloon Flower", "2026-12-25 – 2026-12-31"],
  ["Earth", "Tulip, Disciplinary Officer Erythrina, Bird of Paradise, Snapdragon", "2026-06-26 – 2026-07-02"],
];
