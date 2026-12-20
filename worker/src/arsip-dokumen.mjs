// Dokumen arsip chat yang enak dibaca: satu berkas .md per channel dan satu daftar isi. Selalu ditulis
// ulang dari .data/<game>.json (src/arsip.mjs), jadi jangan diedit tangan. Jam selalu WIB, supaya
// hasilnya sama di Mac dan di GitHub. Murni.
const p2 = (n) => String(n).padStart(2, "0");
const BLN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const WIB = 7 * 36e5;
// Postingan dari screenshot cuma punya tanggal (hari: true), jadi tidak digeser zona waktu.
const bagian = (p) => { const d = new Date((typeof p.w === "number" ? p.w : Date.parse(p.w)) + (p.hari ? 0 : WIB)); return { t: d.getUTCFullYear(), b: d.getUTCMonth(), h: d.getUTCDate(), ...(p.hari ? {} : { j: `${p2(d.getUTCHours())}.${p2(d.getUTCMinutes())}` }) }; };
const tgl = (p) => { const x = bagian(p); return `${x.h} ${BLN[x.b].slice(0, 3)} ${x.t}`; };
const DARI = { tempel: "copas di chat", screenshot: "screenshot", feed: "feed otomatis", forward: "forward" };
const asalnya = (post) => [...new Set(post.map((p) => DARI[p.dari] ?? p.dari))].join(", ");

/** Teks Discord → Markdown tanpa mengubah katanya: kode khusus Discord dibikin kebaca, judul di dalam isi tidak merusak daftar isi. */
function isi(t) {
  return t
    .replace(/<t:(\d+)(?::\w)?>/g, (_, d) => { const x = bagian({ w: Number(d) * 1000 }); return `${x.h} ${BLN[x.b]} ${x.t} ${x.j}`; })
    .replace(/<a?:(\w+):\d+>/g, ":$1:").replace(/<@&?!?\d+>/g, "@…").replace(/<#\d+>/g, "#…").replace(/<(https?:[^>\s]+)>/g, "$1")
    .replace(/</g, "&lt;")
    .split("\n").map((l) => l.replace(/^(\s*)(#{1,6}\s|>|-{3,}\s*$|={3,}\s*$)/, "$1\\$2").replace(/^ {4,}/, "   ").replace(/\s+$/, ""))
    .map((l, i, a) => (l && a[i + 1] ? `${l}  ` : l)).join("\n");
}

export function dokumen(g, ch) {
  const post = [...ch.post].sort((a, b) => (a.w < b.w ? 1 : a.w > b.w ? -1 : 0));
  let s = `# ${g.nama}: #${ch.nama}\n\n${post.length} postingan, ${tgl(post.at(-1))} sampai ${tgl(post[0])}. Yang terbaru di atas. Asalnya dari ${asalnya(post)}. Jam pakai WIB.\n`;
  if (post.some((p) => p.dari === "screenshot")) s += "\nYang dari screenshot dibaca komputer, jadi bisa ada huruf yang salah baca dan jamnya nggak kecatat. Kalau ragu, cek gambar aslinya.\n";
  if (post.some((p) => p.dari === "tempel" && /\b(minutes?|hours?|days?|months?|years?) ago\b/.test(p.teks))) s += "\nTulisan kayak \"8 days ago\" atau \"2 months ago\" dihitung dari hari dicopas, bukan dari tanggal postingannya.\n";
  if (ch.ket) s += `\n${ch.ket}\n`;
  if (ch.gambar?.length) s += `\nGambar asli (cuma di Mac): ${ch.gambar.map((x) => x.nama).join(", ")}\n`;
  const judul = (p) => { const x = bagian(p); return `${tgl(p)}${x.j ? `, ${x.j}` : ""}`; };
  let bulan = "";
  for (let i = 0; i < post.length; ) {
    const x = bagian(post[i]), b = `${BLN[x.b]} ${x.t}`, k = judul(post[i]);
    if (b !== bulan) { s += `\n## ${b}\n`; bulan = b; }
    // Postingan di menit yang sama: satu judul, urutannya seperti di Discord (yang duluan di atas).
    const kel = [];
    while (i < post.length && judul(post[i]) === k) kel.push(post[i++]);
    kel.sort((a, c) => (a.w < c.w ? -1 : a.w > c.w ? 1 : 0));
    s += `\n### ${k}\n\n${kel.map((q) => isi(q.teks) + (q.url ? `\n\n[Buka di Discord](${q.url})` : "")).join("\n\n")}\n`;
  }
  return s;
}

/** README.md: daftar semua game dan channel, yang belum dikenal paling atas. */
export function indeks(semua, belumKenal = []) {
  const urut = Object.values(semua).sort((a, b) => a.nama.localeCompare(b.nama)), akhir = (c) => c.post.reduce((m, p) => (p.w > m.w ? p : m));
  let s = "# Arsip Discord KodeGG\n\nPengumuman Discord per game dan per channel: dimulai dari copas di chat, disambung bot dari Follow dan Forward. Repo ini privat karena isinya percakapan orang. AI memakainya sebagai konteks waktu membaca pesan baru.\n";
  if (belumKenal.length) s += `\n## Channel yang belum dikenal\n\nForward nggak membawa nama channel. Balas pesannya di kotak-masuk dengan nama channelnya, misalnya \`#update-log\`, cukup sekali.\n\n${belumKenal.map((b) => `- ${b.nama}: ${b.post} postingan${b.contoh ? `, [contohnya](${b.contoh})` : ""}`).join("\n")}\n`;
  for (const g of urut) {
    s += `\n## ${g.nama}\n\n| Channel | Postingan | Terbaru | Asal |\n|---|---:|---|---|\n`;
    for (const [cs, ch] of Object.entries(g.channel).filter(([, c]) => c.post.length)) s += `| [${ch.nama.replace(/\|/g, "\\|")}](${encodeURI(g.slug)}/${encodeURI(cs)}.md) | ${ch.post.length} | ${tgl(akhir(ch))} | ${asalnya(ch.post)} |\n`;
  }
  return s;
}
