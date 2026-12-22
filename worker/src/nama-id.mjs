// JUDUL INDONESIA game Roblox (Des 2026). Roblox menampilkan judul terjemahan ke pemain Indonesia
// ("TR Legacy" → "Warisan TR", "Build A Plane" → "Bangun Pesawat"), jadi itu yang mereka ketik di
// kolom cari kita — dan dulu hasilnya kosong. Judulnya diambil dari API publik Roblox dengan
// accept-language id-ID (worker/fetch-nama-id.mjs → data/nama-id-roblox.json) dan dipakai HANYA
// untuk mencocokkan pencarian; nama game di situs tetap nama aslinya.
//
// Murni: tes di worker/test/nama-id.test.mjs.

/** universeId per permintaan: 100 dijawab HTTP 400 (lihat pemain-roblox.mjs). */
export const PER = 50;
const MAKS_PANJANG = 70;

const norm = (s) => String(s ?? "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Bagian-bagian judul (dipisah "|") tanpa hiasan promosi: tag "[UPD]"/"(…)" dan emoji. */
const bagianJudul = (s) =>
  String(s ?? "")
    .split("|")
    .map((b) =>
      b
        .replace(/\[[^\]]*\]|\([^)]*\)|【[^】]*】|「[^」]*」/g, " ")
        .replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}\u{FE0F}\u{200D}\u{20E3}]/gu, " ")
        .replace(/\s+/g, " ")
        .replace(/^[\s\-–—:·•/]+|[\s\-–—:·•/]+$/g, ""),
    );

/** Judul tanpa hiasan promosi: bagian pertama yang berisi huruf latin atau angka. */
export const judulBersih = (s) => bagianJudul(s).find(norm) ?? "";

/**
 * Judul Indonesia yang layak dicatat, atau "" bila Roblox tak punya terjemahannya (judul yang
 * dikembalikan sama dengan nama asli) atau judulnya tak memuat huruf latin.
 */
export function judulIndonesia(dariApi, g) {
  // "🎄 CHRISTMAS | Realistic Car Driving" → "🎄 Natal | …": ambil bagian yang urutannya sama
  // dengan nama game di judul asli, bukan selalu yang pertama.
  const asli = bagianJudul(g?.rawName);
  const id = bagianJudul(dariApi);
  const nama = norm(judulBersih(g?.name));
  const i = asli.length === id.length ? asli.findIndex((b) => norm(b) && (norm(b).includes(nama) || nama.includes(norm(b)))) : -1;
  const j = norm(id[i]) ? id[i] : judulBersih(dariApi);
  if (!j || j.length > MAKS_PANJANG) return "";
  const n = norm(j);
  return n === norm(g?.name) || n === norm(judulBersih(g?.name)) || n === norm(judulBersih(g?.rawName)) ? "" : j;
}

/**
 * Game yang ditanyakan run ini: yang belum pernah ditanyakan dulu (maks `baru` permintaan), lalu
 * giliran bergilir menurut jam supaya judul yang diganti developer ikut berubah. Dengan 2 giliran
 * per jam, ±1.400 game selesai diputari dalam ±14 jam.
 */
export function pilihGiliran(games, catatan, jam, { baru = 2, giliran = 2 } = {}) {
  const semua = Object.keys(games).filter((id) => games[id]?.universeId && !games[id].hilangSejak).sort();
  const pilih = new Set(semua.filter((id) => !(id in catatan)).slice(0, baru * PER));
  const n = Math.ceil(semua.length / PER);
  for (let i = 0; i < Math.min(giliran, n); i++) {
    const k = (jam * giliran + i) % n;
    for (const id of semua.slice(k * PER, (k + 1) * PER)) pilih.add(id);
  }
  return [...pilih];
}

/**
 * Gabungkan jawaban API ({universeId: judul}) ke catatan. Game yang ditanyakan tapi tak dijawab
 * (dihapus/di-private) memakai judul lamanya; game yang sudah keluar dari katalog dibuang.
 */
export function gabungJudul(catatan, ditanya, jawaban, games) {
  const out = {};
  for (const id of Object.keys(games).sort()) if (id in catatan) out[id] = catatan[id];
  for (const id of ditanya) {
    const j = jawaban[games[id].universeId];
    out[id] = j == null ? (catatan[id] ?? "") : judulIndonesia(j, games[id]);
  }
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => (a < b ? -1 : 1)));
}
