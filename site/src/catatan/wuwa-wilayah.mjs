// Wuthering Waves: area Sierra Buffalo (Panduan) dan tim Anna (Karakter).
// Area: gambar pengumuman resmi "New Region Preview I" (artikel 5937, 16 Des 2026), quest dari patch notes 4.0, letak event dari kalender resminya.
// Tim: panduan WW Echoes di Discord resminya (thread 1585188017545547866, 23 Des 2026); urutan serangannya ditulis persis seperti di sana.

/** Foto kecil area (karya Kuro Games): public/assets/catatan/wuwa-wilayah/. */
export const fotoWilayah = (nama) => `/assets/catatan/wuwa-wilayah/${nama.toLowerCase().replaceAll(" ", "-")}.webp`;

/** [area, tempat penting, isi (ID), isi (EN), quest dan event (ID), (EN)]. */
const W = [
  ["South Sierra Buffalo", "Buffalo Rock, Long Beach Drive-In", "Kota Goldrunner terbesar, tempat orang datang mencari damai.", "The largest Goldrunner settlement, where people came looking for peace.", "Buffalo Gold Rush terbuka di Buffalo Rock.", "Buffalo Gold Rush unlocks at Buffalo Rock."],
  ["Lawless Zone", "Mount Promeus, Down Town, Hawks' Roost", "Kota bawah tanah yang dikuasai geng dan perdagangan gelap. Ada Tacet Field baru di sini.", "An underground city run by gangs and illicit trade. It has a new Tacet Field.", "Tales Quest: Dust on the Old Trail, mulai 14 Januari.", "Tales Quest: Dust on the Old Trail, from 14 January."],
  ["Dust Plains", "Old Battlefield, Connett Bridge, The Whale Fall", "Bekas Federated Cities yang hancur karena Resonator War. Ada Tacet Discord Nest baru di sini.", "The old Federated Cities, left in ruins by the Resonator War. It has a new Tacet Discord Nest.", "Exploration Quest: The Clamor Beneath the Ruins.", "Exploration Quest: The Clamor Beneath the Ruins."],
  ["Saltcoral Springs", "Ground Zero, Deepwater Port", "Hamparan pasir penuh geyser, dengan danau garam berapi biru.", "A sea of sand full of geysers, with salt lakes that flicker with blue flames.", "Exploration Quest: Before the Storm Season.", "Exploration Quest: Before the Storm Season."],
  ["Archspring Depths", "Brineheart", "Jalur air di dalam gunung berongga, menuju laut karang bawah tanah.", "Waterways inside a hollow mountain, leading to an underground coral sea.", "Exploration Quest: The Sea with a Heart at Peace.", "Exploration Quest: The Sea with a Heart at Peace."],
  ["Abyssal Sands", "–", "Gua dasar laut di bawah Saltcoral Springs, dengan \"sandfall\", pasir yang jatuh di dalam air.", "A seafloor cavern below Saltcoral Springs, with a \"sandfall\" beneath the waves.", "–", "–"],
  ["Sunken Deep", "Old Eden, Archspring Waterpath", "Kota tenggelam dengan Old Eden, tempat hiburan rahasia di bawah laut.", "A sunken city with Old Eden, a secret entertainment hub under the sea.", "Traces of the Past, mulai 31 Desember.", "Traces of the Past, from 31 December."],
];
export const wilayah = (l) => W.map(([n, tempat, id, en, qid, qen]) => [n, tempat, ...(l === "id" ? [id, qid] : [en, qen])]);

const MORNYE = "Mornye: E - A*n - Enhanced H - Enhanced E - Enhanced A*n - Finishing H - RQ";
const MORNYE2 = "Mornye: Intro Skill + Enhanced E - Enhanced A*n - Finishing H - RQ";
const ANNA = "Anna: Intro Skill + E - R - Enhanced E - E - Enhanced A*4 - Finishing E";
/** [karakter utama, teman tim, mode Anna, urutan pertama, awal putaran berikutnya]. */
const TIM = [
  ["Aemeath", "Anna, Mornye", "Tune Rupture", [MORNYE, ANNA, "Aemeath: Intro Skill + AAE - R - AAAE - AAAE - H - Enhanced R"], MORNYE2],
  ["Suoming", "Anna, Mornye", "Tune Concord", [MORNYE, ANNA, "Suoming: Intro Skill + R - E1 - Enhanced A*n - Enhanced E - Finishing A"], MORNYE2],
  ["Camellya", "Anna, Shorekeeper", "Tune Concord", ["Shorekeeper: 4AH*2 - E - Q - R", ANNA, "Camellya: Intro Skill + A*n (single target) / EA*n (AoE), Enhanced E (Ephemeral) - A*n"], "Shorekeeper: Intro Skill"],
];
export const tim = (l) => TIM.map(([u, teman, mode, awal, lagi]) => [u, teman, mode, [...awal, `${lagi}${l === "id" ? ", lalu ulangi dari langkah 2" : ", then repeat from step 2"}`].map((x, i) => `${i + 1}. ${x}`).join("\n")]);
