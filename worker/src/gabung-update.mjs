// Menggabungkan dua versi data/update-resmi.json (20 Des 2026). Berkasnya ditulis dua proses yang bisa
// berjalan bersamaan: bot lengkap (update-codes) dan ringkasan cepat tiap 10 menit (discord-cepat).
// Tanpa ini yang terakhir push menghapus ringkasan dari proses satunya.
//
// Ringkasan yang cuma ada di satu sisi bisa berarti dua hal: BARU dibuat di sana, atau DIBUANG di sini
// (dihapus developer, kedaluwarsa). Pembedanya `dibaca`: sisi yang sudah membaca pengumuman itu tapi
// tak menyimpannya memang membuangnya.

/**
 * Tulisan yang ditahan (update-ditahan.mjs) dan masih berlaku: pengumumannya belum dibaca ulang sejak itu
 * (`dibaca` masih sidik yang sama) dan kabarnya belum tayang. Yang sama: catatan terbaru menang. Murni.
 */
export function ditahanBerlaku(daftar, { update, dibaca }) {
  const tayang = new Set(Object.values(update ?? {}).flat().map((u) => u.id)), per = new Map();
  for (const t of daftar) if (dibaca?.[t.id] === t.sidik && !tayang.has(t.id) && !(per.get(t.id)?.pada > t.pada)) per.set(t.id, t);
  return [...per.values()].sort((x, y) => x.waktu.localeCompare(y.waktu) || x.id.localeCompare(y.id));
}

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
  const h = { ...a, update: Object.fromEntries(Object.entries(per).sort(([x], [y]) => x.localeCompare(y))), dibaca: { ...b.dibaca, ...a.dibaca } };
  // Jatah harian ringkasan pengumuman grup (baca-update.mjs): catatan keduanya digabung.
  if (a.grupPada || b.grupPada) h.grupPada = [...new Set([...(b.grupPada ?? []), ...(a.grupPada ?? [])])].sort();
  return a.ditahan || b.ditahan ? { ...h, ditahan: ditahanBerlaku([...(b.ditahan ?? []), ...(a.ditahan ?? [])], h) } : h;
}
