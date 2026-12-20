// Menggabungkan dua versi data/update-resmi.json (20 Des 2026). Berkasnya ditulis dua proses yang bisa
// berjalan bersamaan: bot lengkap (update-codes) dan ringkasan cepat tiap 10 menit (discord-cepat).
// Tanpa ini yang terakhir push menghapus ringkasan dari proses satunya.
//
// Ringkasan yang cuma ada di satu sisi bisa berarti dua hal: BARU dibuat di sana, atau DIBUANG di sini
// (dihapus developer, kedaluwarsa). Pembedanya `dibaca`: sisi yang sudah membaca pengumuman itu tapi
// tak menyimpannya memang membuangnya.

/** @param {object} a versi sendiri (menang bila keduanya punya) · @param {object|null} b versi remote. Murni. */
export function gabungUpdateResmi(a, b) {
  if (!b?.update) return a;
  if (!a?.update) return b;
  const per = {};
  for (const g of new Set([...Object.keys(a.update), ...Object.keys(b.update)])) {
    const sini = a.update[g] ?? [], ada = new Set(sini.map((u) => u.id));
    const d = [...sini, ...(b.update[g] ?? []).filter((u) => !ada.has(u.id) && !(u.id in (a.dibaca ?? {})))];
    if (d.length) per[g] = d.sort((x, y) => String(y.waktu).localeCompare(String(x.waktu)));
  }
  return {
    ...a,
    update: Object.fromEntries(Object.entries(per).sort(([x], [y]) => x.localeCompare(y))),
    dibaca: { ...b.dibaca, ...a.dibaca },
  };
}
