// PANEN: mencari game baru dari halaman yang sudah kita petakan (src/uid-map.mjs).
//
// Sampai 18 Des 2026 panen hanya melihat RoCodes, dan selalu 60 calon dengan kode terbanyak.
// Yang 60 itu hampir tak berubah, jadi 1.510 dari 1.572 calon tak pernah dinilai sama sekali.
// Calon dari Roblox Den (±5.400 halaman) malah tak ikut: jalan masuknya cuma den-scout, yang
// menilai ulang game kecil sebulan sekali — game yang naik di tengah bulan terlewat.
//
// Sekarang semua calon dapat giliran: ±400 per run (8 permintaan Roblox), berputar menurut jam,
// jadi seluruh daftar ditanyakan ulang beberapa kali sehari dengan beban tetap. Syarat masuknya
// tak berubah: ambang pemain yang sama, dan halamannya punya kode aktif.
import { cariUniverse } from "./pemain-roblox.mjs";
import { panenSapuan } from "./uid-map.mjs";

/**
 * Lengkapi universeId calon dari Den. Den hanya memberi placeId, sedangkan jumlah pemain
 * ditanyakan per universeId, jadi tiap placeId perlu satu pertanyaan — sekali saja, hasilnya
 * disimpan di den-uid.json (`uid`; 0 = Roblox bilang tempatnya tak ada).
 *
 * Batas laju terukur 18 Des 2026: 60 beruntun lolos, lalu 429; tertahan di ±100 per menit.
 * Karena itu berjeda, dan berhenti begitu ditolak: sisanya run berikutnya.
 *
 * @param {object} o
 * @param {object} o.memoDen  isi den-uid.json
 * @param {object} o.memoRo   isi rocodes-uid.json (place → uid yang sudah diketahui, gratis)
 * @param {object} [o.pemain] isi den-scout.json: yang belum dinilai & yang terbesar didahulukan
 * @param {Set<string>} [o.lewati] slug Den yang sudah di katalog
 */
export async function lengkapiUid({ memoDen, memoRo = {}, pemain = {}, lewati = new Set(), jatah, jeda = 700, cari = cariUniverse }) {
  const memoBaru = { ...memoDen };
  const dariRo = new Map(Object.values(memoRo).filter((v) => v?.uid && v?.place).map((v) => [Number(v.place), Number(v.uid)]));
  const perlu = [];
  let gratis = 0;
  for (const [slug, v] of Object.entries(memoDen)) {
    if (!v?.place || v.uid != null || !(v.kode > 0) || lewati.has(slug)) continue;
    const uid = dariRo.get(Number(v.place));
    if (uid) { memoBaru[slug] = { ...v, uid }; gratis++; } else perlu.push(slug);
  }
  const urut = (s) => pemain[s]?.players ?? Infinity;
  perlu.sort((a, b) => (urut(a) === urut(b) ? 0 : urut(b) - urut(a)));

  let ditanya = 0, terjawab = 0, dapat = 0, batas = false;
  for (const slug of perlu.slice(0, jatah)) {
    if (ditanya && jeda) await new Promise((r) => setTimeout(r, jeda));
    const r = await cari(memoBaru[slug].place);
    ditanya++;
    if (r.batas) { batas = true; break; }
    if (!r.pasti) continue; // gagal jaringan: dicoba lagi run depan
    memoBaru[slug] = { ...memoBaru[slug], uid: r.uid ?? 0 };
    terjawab++;
    if (r.uid) dapat++;
  }
  return { memoBaru, ditanya, dapat, gratis, batas, sisa: perlu.length - terjawab };
}

/**
 * Calon game baru dari kedua sumber, satu baris per universeId. Murni.
 *
 * `bentrok` = slug yang sama di sumber satunya milik game LAIN (atau belum bisa dipastikan).
 * Menambahkannya akan mencampur kode dua game berbeda yang namanya sama, jadi dilewati.
 * @returns {{uid:number, slug:string, rocodesSlug:string|null, denSlug:string|null, kode:number, nama:string|null, bentrok:boolean}[]}
 */
export function kandidatPanen(memoRo, memoDen, uidDipantau = new Set()) {
  const peta = new Map();
  const tambah = (daftar, field) => {
    for (const k of daftar) {
      const e = peta.get(k.uid) ?? { uid: k.uid, slug: k.slug, rocodesSlug: null, denSlug: null, kode: 0, nama: k.nama };
      e[field] ??= k.slug;
      e.kode = Math.max(e.kode, k.kode);
      peta.set(k.uid, e);
    }
  };
  tambah(panenSapuan(memoRo, uidDipantau), "rocodesSlug");
  tambah(panenSapuan(memoDen, uidDipantau), "denSlug");

  const lain = (memo, slug, uid, place) => {
    const v = memo[slug];
    if (!v) return false;
    if (v.uid) return Number(v.uid) !== uid;
    return !!v.place && Number(v.place) !== Number(place);
  };
  return [...peta.values()].map((e) => ({
    ...e,
    bentrok: (!e.denSlug && lain(memoDen, e.rocodesSlug, e.uid, memoRo[e.rocodesSlug]?.place)) || (!e.rocodesSlug && lain(memoRo, e.denSlug, e.uid, memoDen[e.denSlug]?.place)),
  }));
}

/** Sebagian calon untuk run ini, berputar tiap jam sampai semuanya kebagian. Murni. */
export function giliranPanen(kandidat, jatah, now = Date.now()) {
  const urut = [...kandidat].sort((a, b) => a.uid - b.uid); // urutan tetap antar-run
  const kelompok = Math.max(1, Math.ceil(urut.length / jatah));
  const ke = Math.floor(now / 36e5) % kelompok;
  return urut.slice(ke * jatah, (ke + 1) * jatah);
}
