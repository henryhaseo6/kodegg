// Skill hero ringkas → kalimat pendek dua bahasa, dipakai data hero Whiteout Survival dan Kingshot (gamenya sepembuat,
// susunan skill-nya sama). Bentuk datanya: catatan/wos-hero.mjs.
const giliran = (n, id) => (id ? `${n} giliran` : `${n} turn${n > 1 ? "s" : ""}`);

/**
 * @param {Record<string,string>} KELAS kunci kelas → nama kelas di gamenya
 * @param {Record<string,[string,string]>} SIAPA kunci sasaran → [Indonesia, Inggris]
 */
export function buatTulis(KELAS, SIAPA) {
  /** Satu skill → kalimat pendek. Murni. */
  function tulisSkill([, efek, s = {}], lang) {
    const id = lang === "id";
    const isi = efek.map((e) => {
      if (!Array.isArray(e)) return e[lang];
      const [w, stat, nilai, d] = e, n = w ? SIAPA[w][id ? 0 : 1] : "";
      return (id ? [stat, n, nilai] : [n, stat, nilai]).filter(Boolean).join(" ") + (d ? (id ? ` selama ${giliran(d, id)}` : ` for ${giliran(d, id)}`) : "");
    }).join(", ");
    const syarat = [
      s.p && (id ? `peluang ${s.p}%` : `${s.p}% chance`),
      s.k && (id ? `tiap ${giliran(s.k, id)}` : `every ${giliran(s.k, id)}`),
      s.h && (id ? `tiap ${s.h} serangan${s.oleh ? ` ${KELAS[s.oleh]}` : ""}` : `every ${s.h}${s.oleh ? ` ${KELAS[s.oleh]}` : ""} attacks`),
      s.d && (id ? `selama ${giliran(s.d, id)}` : `for ${giliran(s.d, id)}`),
    ].filter(Boolean);
    return isi[0].toUpperCase() + isi.slice(1) + (syarat.length ? ` (${syarat.join(", ")})` : "") + ".";
  }

  /** Skill Expedition senjata eksklusif: D = pasukan bertahan (Defender Troops), R = pasukan rally. Semuanya +15%. */
  const tulisSenjata = ([nama, untuk, stat], lang) => {
    const w = { D: ["pasukan bertahan", "Defender Troops"], R: ["pasukan rally", "Rally Troops"] }[untuk];
    return lang === "id" ? `${nama}: ${stat} ${w[0]} +15%.` : `${nama}: ${w[1]} ${stat} +15%.`;
  };
  return { tulisSkill, tulisSenjata };
}
