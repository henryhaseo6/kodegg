// Langkah redeem Roblox — DITULIS SENDIRI, memakai fakta dari sumber.
//
// Kenapa tidak menyalin langkah sumber apa adanya: 443 dari 473 halaman game
// dulu menampilkan kalimat Roblox Den/RoCodes utuh, tanpa atribusi, dan sama
// persis di versi ID maupun EN. Kode redeem sendiri adalah FAKTA dan bebas
// dipakai siapa pun — tapi kalimat yang mereka karang adalah ekspresi, dan itu
// satu-satunya bagian dari situs ini yang benar-benar bisa diklaim orang lain.
// Menyalinnya juga membuat pembaca Indonesia disuguhi instruksi berbahasa
// Inggris, jadi memperbaikinya menutup dua masalah sekaligus.
//
// Yang diambil dari sumber hanya FAKTA antarmukanya: nama tombol ("Settings"),
// letaknya ("top-right corner"), nama kolom kodenya ("Enter code here"), dan
// tempatnya kalau ditukar di dalam map. Kalimatnya kita rangkai sendiri, dalam
// dua bahasa.
//
// Sampai 23 Des 2026 hanya nama tombolnya yang dipakai: letaknya hilang di 1.159
// dari 1.328 game, dan sebagian kalimat sumber terbaca keliru ("Buka menu lewat
// up the Code", "tekan Yay fishing"). Sekarang tiap kalimat dibaca menjadi
// daftar AKSI berurutan (bacaAksi), lalu daftar itu yang dirangkai.
//
// Kalimat yang tak terbaca dilewati, bukan ditebak. Kalau tak ada satu pun aksi
// yang terbaca, halaman memakai langkah baku yang kita tulis sendiri.

// Gambar pada ikon, bukan label resmi: boleh diterjemahkan.
const IKON = {
  "gear": ["gerigi", "gear"], "gears": ["gerigi", "gear"], "cog": ["gerigi", "gear"], "cogwheel": ["gerigi", "gear"],
  "shopping cart": ["keranjang belanja", "shopping cart"], "cart": ["keranjang belanja", "shopping cart"], "shopping basket": ["keranjang belanja", "shopping basket"], "basket": ["keranjang belanja", "basket"], "shopping bag": ["tas belanja", "shopping bag"],
  "gift": ["kado", "gift"], "gift box": ["kado", "gift box"], "giftbox": ["kado", "gift box"], "present": ["kado", "present"], "presents": ["kado", "present"],
  "star": ["bintang", "star"], "ticket": ["tiket", "ticket"], "tickets": ["tiket", "ticket"], "bell": ["lonceng", "bell"], "trophy": ["piala", "trophy"], "crown": ["mahkota", "crown"], "key": ["kunci", "key"], "book": ["buku", "book"],
  "twitter": ["Twitter", "Twitter"], "bird": ["burung Twitter", "Twitter bird"], "twitter bird": ["burung Twitter", "Twitter bird"], "blue bird": ["burung Twitter", "Twitter bird"], "x": ["X", "X"], "discord": ["Discord", "Discord"],
  "plus": ["plus (+)", "plus (+)"], "+": ["plus (+)", "plus (+)"], "backpack": ["ransel", "backpack"], "bag": ["tas", "bag"], "phone": ["HP", "phone"], "house": ["rumah", "house"], "home": ["rumah", "home"],
  "heart": ["hati", "heart"], "chest": ["peti", "chest"], "money": ["uang", "money"], "cash": ["uang", "cash"], "coin": ["koin", "coin"], "diamond": ["berlian", "diamond"], "gem": ["permata", "gem"],
  "three lines": ["tiga garis", "three-line"], "three dots": ["tiga titik", "three-dot"], "hamburger": ["tiga garis", "three-line"], "arrow": ["panah", "arrow"], "green arrow": ["panah hijau", "green arrow"],
  "checkmark": ["centang", "check mark"], "check mark": ["centang", "check mark"], "green check": ["centang hijau", "green check mark"], "green checkmark": ["centang hijau", "green check mark"], "green tick": ["centang hijau", "green check mark"], "tick": ["centang", "check mark"], ">": ["panah (>)", "arrow (>)"], "arrow (>)": ["panah (>)", "arrow (>)"],
  "<": ["panah (<)", "arrow (<)"], "right arrow": ["panah kanan", "right arrow"], "left arrow": ["panah kiri", "left arrow"], "downward arrow": ["panah bawah", "down arrow"],
  "three line": ["tiga garis", "three-line"], "three-line": ["tiga garis", "three-line"], "three horizontal bars": ["tiga garis", "three-line"], "3 bars": ["tiga garis", "three-line"], "3 bar": ["tiga garis", "three-line"], "burger": ["tiga garis", "three-line"],
  "three-dot": ["tiga titik", "three-dot"], "three-dots": ["tiga titik", "three-dot"], "3 dots": ["tiga titik", "three-dot"],
  "telephone": ["telepon", "telephone"], "smartphone": ["HP", "smartphone"], "door": ["pintu", "door"], "thumbs up": ["jempol", "thumbs up"], "sparkle": ["kilau", "sparkle"], "mail": ["surat", "mail"], "envelope": ["amplop", "envelope"],
  "map": ["peta", "map"], "hat": ["topi", "hat"], "coupon": ["kupon", "coupon"], "tag": ["label harga", "tag"], "tags": ["label harga", "tag"], "paper": ["kertas", "paper"], "butterfly": ["kupu-kupu", "butterfly"], "money bag": ["kantong uang", "money bag"],
  "square": ["kotak", "square"], "profile": ["profil", "profile"], "cat": ["kucing", "cat"], "treasure chest": ["peti harta", "treasure chest"],
};
const BENDA = "button|icon|tab|menu|key|box|section|option|area|npc|room|symbol|logo|sign|kiosk|building|field|window|screen|page";
const KATA_BENDA = new RegExp(`^(?:${BENDA})s?$`, "i");
// Kata yang menutup nama tombol: sesudahnya keterangan, bukan lagi nama.
const HENTI = /^(?:at|on|in|inside|within|from|located|to|and|then|which|that|near|nearby|next|of|by|under|underneath|beneath|below|above|again|once|for|found|or|with|after|before|until|till|while|where|when|if|is|are|you|it|as|beside|behind|during|via|using|via|into|now)$/i;
const UMUM = /^(?:a|an|the|your|this|that|it|its|here|then|and|in-game|game|code|codes|text|empty|blank|white|black|input|entry|redemption|redeem|corresponding|appropriate|provided|given|open|new|following|\.+|)$/i;
/** Nama kolom yang cuma "text box" / "code box" tak dikutip: itu sebutan umum, bukan tulisan di layarnya. */
const kolomUmum = (x) => /^(?:(?:empty|blank|white|gr[ae]y|red|black|green)\s*)+$/i.test(x) || (x === x.toLowerCase() ? x.split(" ").every((w) => UMUM.test(w)) : /^(?:codes?|text|input|\W*)$/i.test(x));
const VERBA = "clicking|click|pressing|press|tapping|tap|hitting|hit|selecting|select|choosing|choose|pushing|push|opening|open(?:\\s+up)?|interacting with|interact with|talking to|talk to|touch(?:ing)?|access(?:ing)?|speak(?:ing)? (?:to|with)|navigat(?:e|ing) to|switch(?:ing)? to";

// Untuk tombol: "GAME", "Open", dan "Codes" itu label sungguhan, bukan kata pengisi.
const UMUM_KLIK = /^(?:a|an|the|your|this|that|it|its|here|then|and|in-game|one|\.+|)$/i;
const WARNA = { blue: "biru", green: "hijau", red: "merah", yellow: "kuning", purple: "ungu", orange: "oranye", pink: "pink", white: "putih", black: "hitam", golden: "emas", gold: "emas", grey: "abu-abu", gray: "abu-abu", first: "pertama", second: "kedua", middle: "tengah", small: "kecil", old: "lama" };
// Benda di dalam map yang digambarkan sumber dengan kata biasa, bukan nama resminya.
const BENDA_MAP = { "green orb": "bola hijau", "pink gift area": "area kado pink", "gift box": "kotak kado", "pink glowing gift": "kado pink yang menyala", "mailbox outside your studio": "kotak surat di luar studio", "computer": "komputer", "green codes area": "area kode berwarna hijau", "yellow pc": "PC kuning" };
/** Gambar ikon dalam dua bahasa, termasuk yang disebut warnanya ("blue gift"). */
function gambarIkon(x) {
  const k = String(x ?? "").toLowerCase().trim();
  if (IKON[k]) return IKON[k];
  const [w, ...r] = k.split(" "), d = IKON[r.join(" ")];
  return WARNA[w] && d ? [`${d[0]} ${WARNA[w]}`, `${w} ${d[1]}`] : null;
}

const rapi = (s) => String(s ?? "").replace(/&(?:l|r|#8216;|#8217;)squo;/g, "'").replace(/&(?:l|r)dquo;/g, '"').replace(/&hellip;/g, "...").replace(/[“”„]/g, '"').replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim();
const besar = (x) => (x === x.toLowerCase() ? x.charAt(0).toUpperCase() + x.slice(1) : x);
/** Nama yang layak ditampilkan: pendek, berisi huruf/angka atau simbol tombol, bukan pecahan kalimat. */
function labelBersih(x) {
  let t = rapi(x);
  t = (t.match(/(?:^|\s)"([^"]+)"$/)?.[1] ?? t).replace(/^["']|["']$/g, "").replace(/^(?:on\s+)?(?:(?:the|a|an|your|this|that|any|one of the)\s+)+/i, "").replace(/^["']|["']$/g, "").trim();
  t = t.replace(/^>\s+(?=\w)/, "").replace(/\s*(?:\.{2,}|…)\s*$/, "").replace(/[\s,;:"]+$/, "").trim();
  if (!/^[<>#+?!&]+[^ ]*$/.test(t)) t = t.replace(/(?<=\w)\.$/, "");
  if (!t || t.length > 34 || t.split(" ").length > 6 || /[|]/.test(t)) return null;
  if (!/[\p{L}\p{N}]/u.test(t) && !/^(?:\+|#|<|>|<\/?>|\?|!|\$|…)$/.test(t)) return null;
  return t;
}

/** Letak pada layar: { v: "atas"|"bawah"|"tengah", h: "kiri"|"kanan", di: "layar"|"Shop"|"main menu"|null }. */
function bacaLetak(teks) {
  // "at the top, to the right of the chat bubble": kanan di situ bukan sisi layar.
  teks = rapi(teks).replace(/\s*,?\s*to the (?:left|right) of\b.*$/i, "");
  const t = teks.toLowerCase();
  const dekat = rapi(teks).match(/^(?:next to|beside)\s+(?:the\s+)?"?([A-Z][A-Za-z0-9 ]{1,24}?)"?(?:\s+(?:button|icon|option|section))?$/)?.[1];
  if (dekat) return { dekat };
  if (/^\s*(?:next to|beside|near(?!\s+(?:the\s+)?(?:top|bottom|upper|lower|left|right)\b)|above|below|under)\b/.test(t)) return null;
  const v = /\b(?:top|upper)(?:most)?\b/.test(t) ? "atas" : /\b(?:bottom|lower)(?:most)?\b/.test(t) ? "bawah" : /\b(?:middle|center|centre)\b/.test(t) ? "tengah" : null;
  const h = /\bleft(?:most|-hand)?\b/.test(t) ? "kiri" : /\bright(?:most|-hand)?\b/.test(t) ? "kanan" : null;
  const m = rapi(teks).match(/\b(?:of|in|on|from|inside)\s+(?:the|your)\s+(?!(?:far\s+)?(?:top|upper|bottom|lower|left|right|middle|center)\b)((?:[A-Za-z0-9'+&!-]+\s+){0,3}?)(menu|window|ui|gui|screen|page|panel|tab|shop|store|settings|lobby)\b/i);
  let di = null, layar = false;
  if (m) {
    const nama = m[1].trim(), jenis = m[2].toLowerCase();
    if (/^main$/i.test(nama) && /menu|screen/.test(jenis)) di = "main menu";
    else if (/^(?:shop|store|settings)$/i.test(jenis) && !nama) di = besar(jenis);
    else if (/^(?:shop|store|settings)$/i.test(jenis)) di = null;
    else if (jenis === "lobby") di = "lobby";
    else if (jenis === "menu" && !nama && (v || h)) di = "menu"; // menu yang baru saja dibuka
    else if (jenis === "screen" && (!nama || /^(?:game|home|whole|entire)$/i.test(nama))) di = "layar";
    else if (nama && !/^(?:in-game|game|expanded|drop down|dropdown|pop-?up|pop-out|new|next|same|left|right|that|this|side)$/i.test(nama)) { di = besar(nama.replace(/^in-game\s+/i, "")); layar = jenis === "screen"; }
  }
  if (!v && !h && !di) return null;
  return { v, h, di, layar };
}
const LETAK_ID = { atas: "atas", bawah: "bawah", tengah: "tengah" };
function tulisLetak(l, pertama) {
  if (!l) return ["", ""];
  if (l.dekat) return [` di sebelah ${l.dekat}`, ` next to ${l.dekat}`];
  const { v, h } = l;
  // Tombol pertama selalu ada di layar utama, walau sumbernya cuma menulis "on the left".
  const di = l.di ?? (pertama && (v || h) ? "layar" : null);
  const dId = !di ? "" : di === "layar" ? " layar" : /^(?:main menu|lobby|menu)$/.test(di) ? ` ${di}` : ` ${l.layar ? "layar" : "menu"} ${di}`;
  const dEn = !di ? "" : di === "layar" ? " of the screen" : /^(?:main menu|lobby|menu)$/.test(di) ? ` of the ${di}` : ` of the ${di} ${l.layar ? "screen" : "menu"}`;
  if (!v && !h) return [` di${dId}`, di === "layar" ? " on the screen" : ` ${l.layar ? "on" : "in"}${dEn.replace(/^ of/, "")}`];
  if (v && h && v !== "tengah") return [` di pojok ${h} ${LETAK_ID[v]}${dId}`, ` in the ${v === "atas" ? "top" : "bottom"}-${h === "kiri" ? "left" : "right"} corner${dEn}`];
  if (h) return [` di sisi ${h}${dId}`, ` on the ${h === "kiri" ? "left" : "right"} side${dEn}`];
  return [` di bagian ${LETAK_ID[v]}${dId}`, v === "tengah" ? ` in the middle${dEn}` : ` at the ${v === "atas" ? "top" : "bottom"}${dEn}`];
}

/** Baca nama tombol di awal `sisa`. Kembalikan { label, benda, ekor } atau null. */
function bacaNama(sisa) {
  let t = sisa.replace(/^\s*(?:on\s+)?(?:(?:the|a|an|your|this|any)\s+)?(?:in-game\s+)?/i, "");
  const q = t.match(/^"([^"]{1,45})"\s*/) ?? t.match(/^'\s*([^']{1,45}?)\s*'(?=\s|[.,]|$)\s*/);
  if (q) {
    const lanjut = t.slice(q[0].length), b = lanjut.match(new RegExp(`^(${BENDA})s?\\b`, "i"));
    return { label: q[1], benda: b?.[1].toLowerCase() ?? null, ekor: b ? lanjut.slice(b[0].length) : lanjut };
  }
  const kata = [], pola = /\S+/g;
  let m, benda = null, akhir = t.length;
  while ((m = pola.exec(t))) {
    const asli = m[0], k = asli.replace(/[.,;:]+$/, ""), berikut = t.slice(m.index + asli.length).match(/^\s+(\S+)/)?.[1]?.replace(/[.,;:]+$/, "") ?? "";
    const tutup = /[.,;:]$/.test(asli) && !/\.{2,}$/.test(asli);
    if (kata.length && KATA_BENDA.test(k) && !KATA_BENDA.test(berikut)) { benda = k.toLowerCase().replace(/s$/, ""); akhir = m.index + asli.length; break; }
    // "Sign in", "Redeem a Code" tetap utuh kalau kata sambungnya ditulis kapital.
    if (kata.length && HENTI.test(k) && k === k.toLowerCase()) { akhir = m.index; break; }
    if (/^[⟦⟨]/.test(k)) { akhir = m.index; break; }
    kata.push(tutup ? k : asli); akhir = m.index + asli.length;
    if (tutup || kata.length >= 6) break;
  }
  return kata.length ? { label: kata.join(" "), benda, ekor: t.slice(akhir) } : null;
}

const KOLOM = /(?<!\bthe\s)(?<![\"“])\b(?:copy(?:\s+a\s+[a-z ]*?code)?\s+and\s+paste|copy and paste|type|enter|paste|put|input|insert|write|fill)\b((?:(?!\b(?:box|click|press|tap|hit|scroll)\b)[^|])*?)\b(?:into|inside|in|on)\s+(?:(?:the|a|an|that|this|your)\s+)?("[^"]{1,45}"|(?:(?!\b(?:click|press|tap|hit|into|menu)\b)[^|"]){1,45}?)\s*(?:input\s+box|text\s?-?box|text\s?-?field|text\s?-?area|box|field|bar|area|section|slot)\b(?:\s+(?:where\s+it\s+says|that\s+says|which\s+says|that\s+reads|labell?ed|marked|saying)\s+(?:as\s+)?"?([^"|]{2,40}?)"?(?=$|[.,]?\s*$|,\s|\s+and\s|\s+then\s|\.\s))?/i;
const TEMPEL = /(?<!\b(?:the|tap|click|press|hit|on)\s)(?<![\"“])\b(?:type|enter|paste|input|insert|copy)\b\s+(?:(?:in|and|paste|out|down|it|a|an|the|your|any|of|our|one|verified|working|active|valid|available|desired|new)\s+)*codes?\b(?!\s*")/i;

/** Ubah kalimat sumber jadi daftar aksi berurutan. Diekspor supaya bisa dites & diaudit. */
export function bacaAksi(howTo = [], nama = "") {
  const aksi = [];
  const polos = (x) => x.toLowerCase().replace(/^roblox\s+/, "").replace(/[^a-z0-9]+/g, "");
  for (const mentah of howTo) {
    let s = rapi(mentah)
      .replace(/\s*\(([^()]*)\)/g, (_, x) => {
        // "(gear icon)", "(Discord icon at the top right corner)", "(right side of the Store menu)": gambar dan letaknya ikut dipakai.
        const [, k, sisa] = x.match(/^(?:the\s+)?([a-z+ ]+?)(?:\s+icon\b(.*))?$/i) ?? [], ada = k && gambarIkon(k);
        if (ada) return ` ⟦${k.toLowerCase()}⟧${sisa ?? ""}`;
        return /^(?:(?:at|on|in) the )?(?:top|bottom|upper|lower|left|right)\b/i.test(x) && x.length < 50 && !/arrow/i.test(x) ? ` ${/^(?:at|on|in)\b/i.test(x) ? x : `on the ${x}`}` : "";
      })
      .replace(/^to\s+(?:use|redeem|claim|enter|input|get)\b.*?,\s*(?=(?:first|you|head|go|open|click|press|type|enter|tap|start|navigate|launch|walk|in|find|look|join|simply|just|complete|select|scroll|talk)\b)/i, "")
      .replace(/^(?:first(?:ly)?|next|then|after that|lastly|finally|now|once in(?:-| )game|second(?:ly)?|third(?:ly)?)\s*,?\s+/i, "")
      .replace(/^first\s+/i, "").replace(/\bfirst (?=(?:click|press|tap|head|go|open|type|walk|enter|select)\b)/gi, "").replace(/\bthe (?:on|in) the\b/gi, "the").replace(/\bo nthe\b/gi, "on the").replace(/\bhte\b/g, "the").replace(/\bclikc\b/g, "click").replace(/\bclick click\b/g, "click").replace(/`{2,}/g, "").replace(/\btheEnter\b/g, "the Enter").replace(/\bEnteron\b/g, "Enter on")
      .replace(/\bbut+on\b/gi, "button").replace(/\bpres (?=[A-Z]\b)/g, "press ").replace(/\bCod button\b/g, "Code button").replace(/\bcheck green check\b/g, "green check").replace(/\bReedem\b/g, "Redeem").replace(/\b(?:REEDEM|REDEME|REDEEEM)\b|\bREDEE</g, "REDEEM")
      .replace(/\bpress and hold (?=[A-Z]\b)/g, "press ").replace(/\bthe E (?=Open the\b)/g, "the ").replace(/\bcodesi n\b/g, "codes in").replace(/\bclick the on the\b/gi, "click the").replace(/\s+([.,])/g, "$1");
    // Dua cara dalam satu kalimat: tombol di layar jadi langkahnya, tuts keyboard jadi pilihan kedua.
    s = s.replace(/\b(?:[Pp]ress|[Hh]it|[Tt]ap)\s+(?:the\s+)?["']?([A-Z/])["']?(?:\s+key)?(?:\s+on\s+(?:your\s+)?keyboard)?\s+or\s+((?:click|tap|press)\s+(?:on\s+)?(?:the\s+)?[^,.|]*)/, (_, k, b) => `${b} ⟨${k}⟩`)
      .replace(/,?\s+or\s+(?:press|hit|tap)\s+(?:the\s+)?["']?([A-Z0-9/]|TAB|Tab)["']?(?:\s+key)?(?:\s+on\s+(?:your\s+)?keyboard)?(?=\s*(?:[,.]|$|\sto\s))/, (_, k) => ` ⟨${k.length > 1 ? "Tab" : k}⟩`)
      .replace(/\band then (?=(?:the )?[A-Z][A-Za-z]+\s*(?:$|[.,]))/, "and then click ");
    if (/^you can also\b|^(?:enjoy|have fun|tip)\b/i.test(s)) continue;
    s = s.replace(/\bYou can also\b.*$/i, "").replace(/\bTip\s*:.*$/, "");
    const E = [], isi = (re, f) => {
      const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
      s = s.replace(g, (...a) => { const m = a[0], i = a.at(-2); const e = f(a, i); if (e === false) return m; if (e) E.push({ i, ...e }); return ",".padEnd(m.length); });
    };
    // Syarat: grup, suka, favorit, level. Sering menempel di ujung langkah terakhir ("Note that you will need to …").
    const syarat = (x) => {
      const g = x.match(/\bjoin\s+(?:the\s+)?(.+?)\s+(?:roblox\s+)?(?:group|community)\b/i)?.[1]?.replace(/\s+roblox$/i, "").replace(/^(?:game's|roblox|game|the)$/i, "");
      const grup = /\bjoin\b.*\b(?:group|community)\b/i.test(x), suka = /\blike\b/i.test(x), favorit = /\bfavou?rite\b/i.test(x), level = x.match(/\blevel\s+(\d{1,4})\b/i)?.[1];
      if (level) aksi.unshift({ jenis: "level", level });
      if (grup || suka || favorit) aksi.unshift({ jenis: "syarat", grup, namaGrup: g ? labelBersih(g) : null, suka, favorit });
    };
    const lv = s.match(/\breach\b[^,.]*\blevel\s+(\d{1,4})\b/i)?.[1];
    if (lv) aksi.push({ jenis: "level", level: lv });
    const ujung = s.match(/(?:^|[.!]\s*|\s)((?:note\s*(?:that|:)?\s*)?(?:you(?:'ll| will)?\s+(?:must|(?:will\s+)?need to|have to)\b|make sure to\s+(?:join|like)\b)[^.]*\b(?:join|like|favou?rite|level \d+)\b[^.]*\.?)\s*$/i)?.[1]
      ?? (/\bjoin\b[^,.]*\b(?:group|community)\b|^like\b.*\bgame\b/i.test(s) && !/\b(?:box|button|icon|area|click)\b/i.test(s) ? s : null);
    if (ujung) { syarat(ujung); s = s.replace(ujung, " "); }
    if (!s.trim()) continue;
    // Kode yang ditulis di chat dengan awalan: "!update30", "/code 2MVISITS".
    const awalan = s.match(/\busing\s+["']?([!/]\w*)["']?\s+before each code/i)?.[1] ?? s.match(/\btype\s+["']([!/]\w+)["']/i)?.[1];
    if (awalan) { aksi.push({ jenis: "kolom", label: "chat", letak: null, awalan }, { jenis: "klik", label: "Enter", benda: "key", letak: null }); continue; }
    // Sebagian game meminta akun dulu sebelum kolom kodenya bisa dipakai.
    const langganan = s.match(/\bsubscribed? to ([\w .-]+?) on you\s?tube/i)?.[1];
    if (langganan) { aksi.push({ jenis: "langganan", label: langganan }); continue; }
    isi(/\b(?:type|enter|paste|put)\s+your\s+(?:own\s+)?((?:roblox\s+|youtube\s+)?(?:username|user\s?id|channel\s?id))\s+in(?:to|side)?\s+the\s+([^,.|]+?)\s+box(?:\s+and\s+(?:click|press|tap)\s+(?:the\s+)?(\w+)(?:\s+button)?)?/i, (a) => ({ jenis: "isian", apa: /channel/i.test(a[1]) ? "channel ID YouTube" : "username Roblox", label: labelBersih(a[2]), tombol: a[3] ?? null }));
    isi(/\b(?:complete|finish)(?:\s+or\s+skip)?\s+(?:the|a)\s+(?:short\s+)?tutorial\b(?:\s+or\s+(?:skip it|choose to skip it))?/i, (a) => ({ jenis: "tutorial", lewati: /skip/i.test(a[0]) }));
    // Menjalankan gamenya sendiri: sudah jadi langkah pertama kita.
    isi(/\b(?:open|launch|start|join|run|load(?:\s+up)?|boot up|play)\s+(?:up\s+)?[^"|]*?\b(?:on|in|through|via)\s+(?:the\s+)?roblox\b(?:\s+on your device)?/i, () => null);
    isi(/^(?:launch|start|run|boot up|load up)\s+(?!the\b)[^,.|]*?(?=\s+and\s+(?:head|go|tap|click|press)|[,.]|$)/i, () => null);
    // Tombol keyboard yang membuka sesuatu. "Press V to activate your cursor" bukan menu.
    isi(/\b(?:press|hit|tap|click)\s+(?:on\s+)?(?:the\s+)?["']?(tab|[A-Z])["']?(?:\s+(?:key|button))?(?:\s+on\s+(?:your\s+)?keyboard)?\s+(?:to\s+(?:open|access|bring up|pull (?:up|out))|and\s+(?:pull out|open))\s+(?:up\s+)?(?:(?:the|your|a)\s+)?([^,.|]*)/i, (a) => (a[1] === a[1].toUpperCase() || /^tab$/i.test(a[1]) ? { jenis: "tuts", tuts: besar(a[1].toLowerCase()).length === 1 ? a[1].toUpperCase() : "Tab" } : false));
    isi(/^(?:press|hit)\s+(?:the\s+)?["']?(tab|[A-Z])["']?(?:\s+key)?(?:\s+on\s+(?:your\s+)?keyboard\s*(?:\.|$)|(?=\s+and\s+(?:then\s+)?(?:click|tap|select)\b))/i, (a) => ({ jenis: "tuts", tuts: a[1].length > 1 ? "Tab" : a[1].toUpperCase() }));
    isi(/\b(?:press|hit|tap)\s+(?:the\s+)?["']?[A-Z]["']?(?:\s+key)?(?=\s+to\s|\s*(?:[,.]|$))/, (a, i) => (/\b(?:approach|go to|head to|walk|find)\b/i.test(s.slice(0, i)) ? false : null));
    // Kolom kode.
    const depanLetak = (i) => { const x = s.slice(Math.max(0, i - 80), i).match(/(?:^|[,.]\s*|\band\s+)((?:at|on|in)\s+the\s+[^,.]*?(?:corner|side|top|bottom|left|right|screen|menu)[^,.]*?),\s*$/i)?.[1]; return x ? bacaLetak(x) : null; };
    isi(KOLOM, (a, i) => {
      const lab = labelBersih(a[3] ?? a[2]);
      const kata = lab && (a[3] || !kolomUmum(lab)) && !/^in-game$/i.test(lab) ? lab : null;
      const ekor = s.slice(i + a[0].length).match(/^\s*((?:at|on|in|to)\s+[^,.|]*?)(?=\s+and\s|\s+then\s|[,.]|$)/i)?.[1];
      return { jenis: "kolom", label: kata, letak: (ekor ? bacaLetak(ekor) : null) ?? depanLetak(i) };
    });
    isi(/\b(?:type|enter|paste|send|say|input)\b[^,.|]*?\b(?:in|into)\s+(?:the\s+)?(?:in-game\s+|roblox\s+)?chat\b(?:\s?-?box)?/i, () => ({ jenis: "kolom", label: "chat", letak: null }));
    isi(TEMPEL, () => ({ jenis: "kolom", label: null, letak: null }));
    // Menggulir, dengan bagian yang dituju kalau disebut.
    isi(/\bscroll(?:ing)?\b((?:(?!,|\s+then\s+(?:type|enter|paste|click|press|tap)\b|\s+and\s+(?:type|enter|paste|click|press|tap|input|find|hit|select|look)\b|\.\s|\.$|\|).)*)/i, (a) => {
      const b = a[1].match(/\b(?:to|reach|see|find|for|until)\s+(?:the\s+)?"?([A-Za-z0-9!' ]{2,28}?)"?\s+(?:section|area|box|tab|part|option|button)\b/i);
      const lab = b && labelBersih(b[1].replace(/^(?:you\s+)?(?:reach|see|find|get to)\s+(?:the\s+)?/i, ""));
      return { jenis: "gulir", ke: lab && !/^(?:bottom|top|very)\b/i.test(lab) ? besar(lab) : null, bawah: /\b(?:bottom|all the way)\b/i.test(a[1]) };
    });
    // Tempat di dalam map.
    isi(/\b(?:head|go|walk|run|travel|approach|proceed|make your way|enter|find|search for)\b(?:\s+(?:over|up|back|straight|and walk|inside|into|near|to))*\s+(?:one\s+of\s+)?(?:the|a|an|your)\s+((?:(?!\b(?:and|which|that|then|section|box|button|icon|tab)\b)[^,.|]){2,44}?)\s*(?=\s(?:which|that|in|at|on|near|next|located|found|inside|and|then|behind|by|to|with)\b|[,.|]|$)/i, (a) => {
      const x = labelBersih(a[1].replace(/"/g, ""));
      if (x && /\s(?:screen|menu|page)$/i.test(x) && /^(?:head|go|walk|navigate|proceed|enter)/i.test(a[0])) return /^main menu(?: screen)?$/i.test(x) ? { jenis: "layar", label: "main menu", utama: true } : { jenis: "layar", label: besar(x.replace(/\s(?:screen|menu|page)$/i, "")), menu: /menu$/i.test(x) };
      if (!x || /^(?:it|him|her|them|button)$/i.test(x) || /\b(?:section|box|field|menu|screen|tab|button|icon|codes? from|working|verified)\b/i.test(x)) return false;
      if (/^(?:main\s+)?(?:lobby|spawn|spawn area|map|hub|game|bottom|top)$/i.test(x)) return /lobby/i.test(x) ? { jenis: "lobby" } : null;
      if (/^enter/i.test(a[0]) && !/\b(?:room|area|building|house|shop|store|office)\b/i.test(a[0])) return false;
      const n = x.match(/^NPC (?:named|called) (\w+)$/i)?.[1];
      if (n) return { jenis: "tempat", label: `${n} NPC` };
      if (!/\b(?:atms?|codes?|promocodes?|rewards?|gift(?:\s?box)?|npc|chest|phone|machine|board|shop|store|stand|computer|pc|tv|kiosk|room|area|building|house|hut|booth|portal|circle|desk|counter|merchant|guy|statue|sign|bank|office)\b/i.test(x)) return false;
      return { jenis: "tempat", label: x.replace(/^ATMs?\b.*$/, "ATM") };
    });
    isi(/\b(?:[Ff]ind|(?:[Hh]ead|[Gg]o|[Ww]alk) (?:to|into))\s+([A-Z][a-z]+'s (?:[Ss]tore|[Ss]hop|[Hh]ouse|[Tt]ent))\b/, (a) => ({ jenis: "tempat", label: a[1] }));
    isi(/\b(?:[Ff]ind|[Tt]alk to|[Ss]peak (?:to|with))\s+([A-Z][a-z]{2,14})(?=\s*(?:[.,]|$|\s(?:and|at|in|near|on|to)\b))/, (a) => (/^(?:Settings|Shop|Store|Codes?|Rewards?|Menu)$/.test(a[1]) ? false : { jenis: "tempat", label: `${a[1]} NPC` }));
    // Tombol, ikon, tab. Letak yang ditulis DI DEPAN kata kerjanya ikut dibaca.
    const reK = new RegExp(`(\\bto\\s+)?\\b(${VERBA})\\b(?:\\s+on)?(?=\\s)`, "gi");
    let m;
    while ((m = reK.exec(s))) {
      if (m[1]) continue; // "… to open the in-game shop" = tujuan, bukan aksi baru
      const mulai = m.index + m[0].length, n = bacaNama(s.slice(mulai));
      if (!n) continue;
      // "Tap the Shop button by clicking on your money": cara menekan tombol yang sama.
      if (/\bby\s+$/i.test(s.slice(0, m.index)) && E.some((e) => e.jenis === "klik" && !/[.,]/.test(s.slice(e.i, m.index)))) continue;
      const usai = mulai + s.slice(mulai).length - n.ekor.length;
      reK.lastIndex = usai;
      // "open the menu by clicking the Menu button": yang ditekan ada di belakang "by".
      if (/^\s*(?:up\s+)?(?:(?!,|\.).){0,40}?\bby (?:clicking|pressing|tapping)\b/i.test(s.slice(mulai)) && /^open/i.test(m[2])) continue;
      const byAda = n.ekor.match(/^\s*by (?:clicking|pressing|tapping)\s+(?:on\s+)?(?:your|the)\s+([a-z ]{2,20}?)(?=\s+(?:at|on|in|from)\b|[,.]|$)/i);
      let ekor = n.ekor.replace(/^\s*⟦[^⟧]+⟧/, "");
      const jauh = n.ekor.match(/^[^.,|⟦]*⟦([^⟧]+)⟧([^.,|]*)/);
      const gambar = jauh?.[1] ?? null;
      const atau = ekor.match(/^\s*or\s+(?:the\s+)?([A-Za-z ]{2,18}?)\s+(button|icon)\b/i);
      if (atau) ekor = ekor.slice(atau[0].length);
      const tuts = ekor.match(/⟨([A-Za-z0-9/]+)⟩/)?.[1] ?? null;
      ekor = ekor.replace(/\s*⟨[A-Za-z0-9/]+⟩/, "");
      const klausa = ekor.match(/^(?:(?!,|\.\s|\.$|\sand\s|\sthen\s|\sto\s(?:open|get|claim|redeem|access|receive|enter|type|collect|find)\b).)*/i)?.[0] ?? "";
      // "the Green Button or the Redeem button": nama tombolnya, bukan warnanya.
      const lain = WARNA[n.label.toLowerCase()] && n.ekor.match(/^\s*or\s+(?:the\s+)?([A-Z][\w!]{1,14})\s+button/)?.[1];
      const lab = lain || labelBersih(n.label.replace(new RegExp(`\\s+(?:${BENDA})$`, "i"), (x) => (n.benda ? x : "")));
      if (!lab || UMUM_KLIK.test(lab) || /^(?:it|him|her|them|up)\b/.test(lab)) continue;
      // Satu huruf = tuts keyboard untuk berinteraksi ("approach the giftbox and press E").
      if (/^[A-Z]$/.test(lab) && n.benda !== "button" && n.benda !== "icon") { const t = E.findLast((e) => e.jenis === "tempat") ?? (E.length ? null : aksi.at(-1)); if (t?.jenis === "tempat") t.tuts = lab; continue; }
      if (/\bpop-?up$/i.test(lab)) continue;
      if (/^character$/.test(lab)) { E.push({ i: m.index, jenis: "karakter", dua: /double\s*$/i.test(s.slice(0, m.index)) }); continue; }
      if (nama && polos(lab) === polos(nama)) continue;
      if (/^(?:play|start)$/i.test(lab) && !aksi.length && !E.length && !n.benda) { E.push({ i: m.index, jenis: "main" }); continue; }
      if (/\b(?:screen|page|window)$/i.test(lab) && !n.benda) continue;
      const sentuh = /^(?:interact|talk|speak|touch)/i.test(m[2]);
      if ((n.benda === "box" || n.benda === "field") && !sentuh && !gambarIkon(lab)) {
        E.push({ i: m.index, jenis: "kolom", lunak: true, label: kolomUmum(lab) ? null : lab, letak: bacaLetak(klausa) });
      } else {
        E.push({ i: m.index, jenis: sentuh || /^(?:npc|kiosk)$/.test(n.benda ?? "") ? "tempat" : "klik", label: (atau && !n.benda && !/^(?:settings|shop|store|codes?|rewards?)$/i.test(lab) && (n.benda = atau[2].toLowerCase()), lab) + (/^(?:npc|kiosk)$/.test(n.benda ?? "") && !/npc|kiosk/i.test(lab) ? ` ${n.benda === "npc" ? "NPC" : "Kiosk"}` : sentuh && n.benda === "box" ? " box" : ""), benda: n.benda, gambar: gambar ?? (atau && gambarIkon(atau[1]) ? atau[1].toLowerCase().trim() : null), letak: bacaLetak(byAda ? n.ekor.slice(byAda[0].length) : klausa.replace(/⟦.*/, "")) ?? (jauh ? bacaLetak(jauh[2]) : null) ?? depanLetak(m.index), tuts, sentuh });
      }
    }
    // "Find the Codes section on the left side": bagian yang dicari, tanpa kata kerja menekan.
    isi(/\b(?:find|look for|locate)\s+(?!and\b)(?:the\s+)?"?([A-Za-z0-9!' ]{2,28}?)"?\s+(section|box|field|area|button)\b([^,.|]*)/i, (a) => {
      const lab = labelBersih(a[1]);
      if (!lab) return null;
      return /^(?:box|field)$/i.test(a[2]) ? { jenis: "kolom", label: kolomUmum(lab) ? null : lab, letak: bacaLetak(a[3]) } : { jenis: a[2].toLowerCase() === "button" ? "klik" : "bagian", label: besar(lab), benda: a[2].toLowerCase(), letak: bacaLetak(a[3]) };
    });
    // "On the main menu, find the Code box": layarnya disebut tanpa tombol yang ditekan.
    if (/^(?:on|in|at|from) the main menu\b/i.test(rapi(mentah)) && !E.some((e) => e.jenis === "klik")) aksi.push({ jenis: "layar", label: "main menu", utama: true });
    aksi.push(...E.sort((x, y) => x.i - y.i).map(({ i, ...e }) => e));
  }
  return aksi;
}

// Tombol yang menutup proses penukaran, bukan menu yang dibuka lebih dulu.
const TOMBOL_AKHIR = /^(?:redeem(?:\s+(?:code|now))?!?|submit(?:\s+code)?|ok(?:ay)?|confirm|enter|claim!?(?:\s+rewards?)?|verify|send!?|use|apply|done|check|go!?|yes|collect)$/i;

/**
 * Rapikan daftar aksi jadi { syarat, buka[], kolom, akhir }.
 * Berhenti di tombol pertama SESUDAH kolom kode: kalimat sumber di belakangnya
 * sudah membahas hal lain (99 Nights: kode "yay fishing" yang diucapkan di chat).
 */
export function susunAksi(aksi) {
  const syarat = [], buka = [];
  let kolom = null, akhir = null;
  for (const a of aksi) {
    if (akhir) {
      // "click DONE" lalu "click the REDEEM button": dua tombol penutup.
      if (a.jenis === "klik" && /^(?:redeem|claim|submit)\b/i.test(a.label) && !/^(?:redeem|claim|submit)\b/i.test(akhir.label)) akhir.lalu = a.label;
      break;
    }
    if (a.jenis === "syarat" || a.jenis === "tutorial" || a.jenis === "level" || a.jenis === "langganan") { if (!kolom) syarat.push(a); continue; }
    if (a.jenis === "kolom") { kolom = { label: (kolom?.lunak ? a.label ?? kolom.label : kolom?.label ?? a.label), letak: kolom?.letak ?? a.letak, awalan: kolom?.awalan ?? a.awalan, lunak: a.lunak && (kolom?.lunak ?? true) }; continue; }
    if (kolom) {
      if (a.jenis === "klik" && a.benda !== "menu" && !/^menu$/i.test(a.label)) { akhir = { ...a }; continue; }
      if (a.jenis === "gulir" || a.jenis === "main") continue;
      break;
    }
    // Sumber yang menjelaskan jalan ke tempat yang sama dua kali (ATM Jailbreak): cukup sekali.
    const j = a.jenis === "tempat" ? buka.findIndex((b) => b.jenis === "tempat" && b.label.toLowerCase() === a.label.toLowerCase()) : -1;
    if (j >= 0) { if (a.tuts) buka[j].tuts = a.tuts; buka.length = j + 1; continue; }
    const lalu = buka.at(-1);
    // "Find the Codes NPC" lalu "Interact with the NPC": langkah yang sama.
    if (a.sentuh && lalu?.jenis === "tempat" && /\bnpc\b/i.test(lalu.label)) { lalu.tuts ??= a.tuts; continue; }
    if (lalu && a.jenis === lalu.jenis && a.label && a.label.toLowerCase() === lalu.label?.toLowerCase() && a.jenis !== "gulir" && (!a.letak || !lalu.letak || JSON.stringify(a.letak) === JSON.stringify(lalu.letak))) { lalu.letak ??= a.letak; continue; }
    buka.push(a);
  }
  // Sumber yang tak menyebut kolomnya: tombol "Redeem" di ujung tetap tombol penutup.
  if (!akhir && buka.at(-1)?.jenis === "klik" && TOMBOL_AKHIR.test(buka.at(-1).label) && !kolom) akhir = buka.pop();
  return { syarat, buka, kolom, akhir };
}

const ikonDari = (a) => (a.benda === "icon" || a.benda === "symbol" || a.benda === "logo" || /(?:^|\s)(?:gear|cog|gift box|shopping cart|\+|plus|gift|arrow|three (?:dots|lines))$/i.test(a.label ?? "") || a.label === ">" || (a.label && a.label === a.label.toLowerCase()) ? gambarIkon(a.label) : null);
/** Nama tombol + jenisnya dalam dua bahasa: ["tombol Shop", "the Shop button"]. */
function sebut(a) {
  const ik = ikonDari(a);
  if (ik) return [`ikon ${ik[0]}`, `the ${ik[1]} icon`];
  // "the Twitter (bird) icon": gambarnya yang dicari di layar.
  if (a.gambar && gambarIkon(a.label) && gambarIkon(a.gambar)) { const w = gambarIkon(a.gambar); return [`ikon ${w[0]}`, `the ${w[1]} icon`]; }
  const w = a.gambar && gambarIkon(a.gambar), g = w ? [` (ikon ${w[0]})`, ` (${w[1]} icon)`] : ["", ""];
  const L = besar(a.label);
  const b = { icon: ["ikon", "icon"], symbol: ["ikon", "icon"], logo: ["ikon", "icon"], tab: ["tab", "tab"], menu: ["menu", "menu"], option: ["opsi", "option"], section: ["bagian", "section"], area: ["bagian", "section"] }[a.benda] ?? ["tombol", "button"];
  return [`${b[0]} ${L}${g[0]}`, `the ${L} ${b[1]}${g[1]}`];
}

/**
 * LANGKAH YANG DIVERIFIKASI SENDIRI DI DALAM GAME — mengalahkan turunan sumber.
 *
 * Ekstraksi dari howTo sumber bekerja untuk mayoritas game, tapi ia cuma bisa
 * sebaik sumbernya. Saat sumber menyebut sasaran yang KELIRU, hasil turunannya
 * ikut keliru dan tak ada cara mendeteksinya dari teks saja — perlu orang yang
 * benar-benar membuka gamenya.
 *
 * Drag Drive Simulator (diperiksa user 9 Agu 2026, dengan tangkapan layar):
 * kedua sumber menulis "Tap the Shop button" lalu "Press the Redeem button to
 * navigate to the codes page". Kenyataannya tombolnya ikon KERANJANG di sudut
 * kiri bawah — panelnya bernama Store, bukan Shop — dan REDEEM itu TAB di dalam
 * panel tersebut, berjajar dengan GAMEPASS/CASH/GIFT/MEMBERSHIP, bukan tombol
 * yang memindahkan halaman. Pembaca yang mencari tombol "Shop" tak akan
 * menemukannya.
 *
 * Isi entri = { id: [...], en: [...] }, ditulis sendiri dalam dua bahasa.
 * Tambahkan game lain HANYA kalau alurnya punya bukti (tangkapan layar, tulisan
 * developernya) atau turunan sumbernya pasti salah, dan catat buktinya; menebak di sini lebih buruk daripada membiarkan turunan sumber, karena entri
 * manual tak pernah dikoreksi otomatis saat sumber memperbaiki diri.
 */
/** Langkah baku Roblox — dipakai saat sumber tak memberi langkah spesifik.
 *  DIEKSPOR supaya halaman game DAN video memakai kalimat yang sama persis;
 *  sebelumnya teks ini hidup inline di [game].astro, dan video yang menyalinnya
 *  akan diam-diam menyimpang begitu salah satunya diperbaiki. */
export const LANGKAH_STANDAR = {
  id: [
    "Buka game-nya di Roblox",
    "Cari tombol Codes — biasanya di layar utama, atau lewat ikon Twitter/burung atau menu Settings",
    "Tempel kode dari daftar di atas (case-sensitive — salin persis)",
    "Tekan Redeem — hadiah langsung masuk",
  ],
  en: [
    "Open the game in Roblox",
    "Find the Codes button — usually on the main screen, or via a Twitter/bird icon or the Settings menu",
    "Paste a code from the list above (case-sensitive — copy exactly)",
    "Press Redeem — the reward is granted instantly",
  ],
};

// Game Roblox yang kodenya TIDAK peka huruf besar-kecil (kebanyakan game peka). Hanya yang ada buktinya:
//   bee-swarm-simulator: "They are not case-sensitive", halaman Codes di wiki yang ditunjuk Discord resminya (27 Des 2026).
export const TAK_PEKA_HURUF = new Set(["bee-swarm-simulator"]);

export const LANGKAH_MANUAL = {
  // Menu System dan letak kolomnya dari wiki yang ditunjuk Discord resminya (Codes, 27 Des 2026; System Page, 31 Des 2026).
  "bee-swarm-simulator": {
    id: [
      "Jalankan Bee Swarm Simulator di Roblox",
      "Tekan ikon gerigi di kiri atas untuk membuka menu System",
      "Cari kolom Promo Codes di bagian paling atas",
      "Ketik kodenya, lalu tekan Redeem",
    ],
    en: [
      "Launch Bee Swarm Simulator on Roblox",
      "Press the gear icon at the top left to open the System menu",
      "Find the Promo Codes box at the very top",
      "Type the code, then press Redeem",
    ],
  },
  // Letak tab Codes, kolom "Enter code", dan tombol REDEEM dari screenshot menu Settings di Discord resminya; pengumumannya menulis
  // "Settings → Redeem". Tombol M dari daftar tombol di layar PC, 1 Jan 2027.
  "cat-heist": {
    id: [
      "Jalankan CAT HEIST di Roblox",
      "Buka Settings lewat ikon gerigi di kiri atas, atau tekan M di PC",
      "Pilih tab Codes, yang paling kanan",
      "Ketik kodenya di kolom Enter code, lalu tekan REDEEM",
    ],
    en: [
      "Launch CAT HEIST on Roblox",
      "Open Settings with the gear icon at the top left, or press M on PC",
      "Select the Codes tab, the last one on the right",
      "Type the code into the Enter code box, then press REDEEM",
    ],
  },
  // Papan Codes di lobby dari screenshot pemain di Discord resminya, jalan lewat update log dari wiki komunitasnya, 31 Des 2026.
  "doomsday-defense": {
    id: [
      "Jalankan Doomsday Defense di Roblox",
      "Datangi karakter di bawah papan Codes di tengah lobby",
      "Atau tekan tombol update log di kanan atas, lalu Codes",
      "Ketik kodenya persis seperti tertulis, lalu tukarkan",
    ],
    en: [
      "Launch Doomsday Defense on Roblox",
      "Walk up to the character under the Codes sign in the middle of the lobby",
      "Or press the update log button at the top right, then Codes",
      "Type the code exactly as written, then redeem it",
    ],
  },
  // Letak tombolnya dicocokkan dari dua situs lain, 28 Des 2026 (RoCodes dan Den belum punya halamannya).
  "pull-a-seed": {
    id: [
      "Jalankan Pull a Seed di Roblox dan selesaikan tutorialnya dulu",
      "Tekan tombol Shop (ikon keranjang) di sisi kiri layar",
      "Tekan tombol CODES di kanan atas jendela Shop",
      "Ketik kodenya persis seperti tertulis, lalu tekan REDEEM",
    ],
    en: [
      "Launch Pull a Seed on Roblox and finish the tutorial first",
      "Press the Shop button (the cart icon) on the left side of the screen",
      "Press CODES at the top right of the Shop window",
      "Type the code exactly as written, then press REDEEM",
    ],
  },
  // "Codes in the WIKI UI > Check the top of your screen in the lobby!" (#announcements, 24 Des 2026); pemain: "go to index and go to codes"
  // (#general, 26 Des 2026). Beebom masih menunjuk tombol tiket di kiri atas.
  "meme-defense": {
    id: [
      "Jalankan Meme Defense di Roblox dan tunggu sampai kamu ada di lobby",
      "Buka Wiki lewat tombol di bagian atas layar",
      "Pilih bagian Codes",
      "Ketik kodenya persis seperti tertulis, lalu konfirmasi",
    ],
    en: [
      "Launch Meme Defense on Roblox and wait until you are in the lobby",
      "Open the Wiki from the top of the screen",
      "Go to the Codes section",
      "Type the code exactly as written, then confirm",
    ],
  },
  // Dari FAQ resmi developernya (biggames.io/faq/pet-simulator-99, 23 Des 2026), bukan dari membuka gamenya.
  petsim99: {
    id: [
      "Jalankan Pet Simulator 99 di Roblox dan main minimal 5 menit",
      "Buka Exclusive Shop",
      "Pilih Official Merch, lalu tekan Redeem",
      "Ketik kodenya persis seperti tertulis. Merch code hanya bisa ditukar di komputer, tidak di HP atau tablet",
    ],
    en: [
      "Launch Pet Simulator 99 on Roblox and play for at least 5 minutes",
      "Open the Exclusive Shop",
      "Go to Official Merch, then press Redeem",
      "Type the code exactly as written. Merch codes only work on a computer, not on a phone or tablet",
    ],
  },
  // 23 Des 2026. Letak & kolom: tangkapan layar gamenya (bar kanan atas berisi GUILDS, TITLES, TRADE, CODES
  // berikon Discord, DAILY). Dungeons: #update-log resmi 16 Des, "CODES button moved to the top bar in Dugeons".
  // Tutorial: Beebom 21 Des & Dexerto 18 Des. Tiga titik: jawaban satu pemain di Discord resminya, jadi ditulis "coba".
  "steal-an-anime-pack": {
    id: [
      "Jalankan Steal an Anime Pack di Roblox dan selesaikan tutorialnya dulu",
      "Ketuk tombol CODES (ikon Discord) di pojok kanan atas layar, juga saat di Dungeons",
      "Tombolnya tidak kelihatan? Coba ketuk tiga titik di bagian atas layar",
      "Tempel kodenya di kolom \"Enter code here\", lalu tekan REDEEM",
      "Salin PERSIS — kode Roblox peka huruf besar/kecil",
    ],
    en: [
      "Launch Steal an Anime Pack on Roblox and finish the tutorial first",
      "Tap the CODES button (Discord icon) in the top-right corner of the screen, also in Dungeons",
      "Cannot see the button? Try tapping the three dots at the top of the screen",
      "Paste the code into the \"Enter code here\" box, then press REDEEM",
      "Copy it EXACTLY — Roblox codes are case-sensitive",
    ],
  },
  // Dua screenshot dari dalam game (Beebom 24 Des 2026, Bloxodes 22 Nov): ikon gerigi ada di deretan ikon kiri atas, dan baris Codes
  // baru terlihat sesudah menu Settings digulir ke bawah.
  "fish-for-secret-animals": {
    id: [
      "Jalankan Fish for Secret Animals di Roblox dan tunggu sampai masuk sepenuhnya",
      "Ketuk ikon gerigi (Settings) di deretan ikon kiri atas layar",
      "Gulir menu Settings ke bawah sampai baris Codes",
      "Tempel kodenya di kolom \"Enter code\", lalu tekan REDEEM",
      "Salin PERSIS — kode Roblox peka huruf besar/kecil",
    ],
    en: [
      "Launch Fish for Secret Animals on Roblox and wait until you are fully in-game",
      "Tap the gear icon (Settings) in the row of icons at the top left of the screen",
      "Scroll down in the Settings menu to the Codes row",
      "Paste the code into the \"Enter code\" box, then press REDEEM",
      "Copy it EXACTLY — Roblox codes are case-sensitive",
    ],
  },
  // Tiga screenshot dari dalam game, 23 Des 2026: tombol REWARDS, tab CODES, dan kolomnya ("Each code works once per account").
  "anime-pixel-legends": {
    id: [
      "Jalankan Anime Pixel Legends di Roblox dan tunggu sampai masuk sepenuhnya",
      "Ketuk tombol REWARDS (ikon kado) di bagian atas layar, di sebelah kanan papan WAVE",
      "Pilih tab CODES, yang paling kanan di menu Rewards",
      "Tempel kodenya di kolom di bawah tulisan \"GOT A CODE?\", lalu tekan REDEEM",
      "Salin PERSIS. Tiap kode cuma bisa dipakai sekali per akun",
    ],
    en: [
      "Launch Anime Pixel Legends on Roblox and wait until you are fully in-game",
      "Tap the REWARDS button (gift icon) at the top of the screen, to the right of the WAVE panel",
      "Select the CODES tab, the last one on the right in the Rewards menu",
      "Paste the code into the box under \"GOT A CODE?\", then press REDEEM",
      "Copy it EXACTLY. Each code works once per account",
    ],
  },
  // Kodenya tidak diketik: menu CODES memajang daftar kode dengan tombol REDEEM masing-masing (Roblox Den, 23 Des 2026).
  "anime-pixel-defense": {
    id: [
      "Jalankan Anime Pixel Defense di Roblox dan tunggu sampai main menu muncul",
      "Ketuk tombol CODES di pojok kiri atas main menu",
      "Selesaikan syarat yang tertulis di menu itu supaya tombol REDEEM terbuka",
      "Tekan REDEEM untuk mengambil hadiahnya. Di game ini kodenya tidak perlu diketik",
    ],
    en: [
      "Launch Anime Pixel Defense on Roblox and wait for the main menu",
      "Tap the CODES button in the top-left corner of the main menu",
      "Complete the requirements listed in that menu to unlock the REDEEM button",
      "Press REDEEM to claim the reward. This game does not need you to type the code",
    ],
  },
  "drag-drive-simulator": {
    id: [
      "Jalankan Drag Drive Simulator di Roblox dan tunggu sampai masuk sepenuhnya",
      "Ketuk ikon keranjang belanja di sudut kiri bawah untuk membuka panel Store",
      "Di dalam panel Store, pilih tab REDEEM",
      "Ketuk kolom \"Enter Code Here\", lalu tempel kodenya",
      "Tekan tombol REDEEM — hadiahnya langsung masuk",
    ],
    en: [
      "Launch Drag Drive Simulator on Roblox and wait until you are fully in-game",
      "Tap the shopping cart icon in the bottom-left corner to open the Store panel",
      "Inside the Store panel, switch to the REDEEM tab",
      "Tap the \"Enter Code Here\" field, then paste your code",
      "Press the REDEEM button — the reward is granted instantly",
    ],
  },
};

/**
 * Susun langkah redeem versi kita sendiri.
 * @param {string} nama   nama game
 * @param {string[]} howTo langkah mentah dari sumber (hanya dipakai sbg fakta)
 * @param {{id:string[],en:string[]}} standar langkah cadangan milik kita
 */
export function langkahRedeem(nama, howTo, standar, gameId = null) {
  // Langkah manual menang atas apa pun: ia lahir dari melihat gamenya langsung,
  // sedangkan sisanya menebak dari kalimat sumber.
  const manual = gameId && LANGKAH_MANUAL[gameId];
  if (manual) return { ...manual, sendiri: true, manual: true };
  const { syarat, buka, kolom, akhir } = susunAksi(bacaAksi(howTo, nama));
  if (!buka.length && !kolom?.label && !kolom?.letak && !akhir) return { ...standar, sendiri: false };

  const id = [], en = [];
  const tulis = (a, b) => { id.push(a); en.push(b); };
  for (const x of syarat) {
    if (x.jenis === "tutorial") { tulis(x.lewati ? "Selesaikan atau lewati tutorialnya" : "Selesaikan tutorialnya dulu", x.lewati ? "Finish or skip the tutorial" : "Finish the tutorial first"); continue; }
    if (x.jenis === "langganan") { tulis(`Subscribe channel YouTube ${x.label} dulu`, `Subscribe to ${x.label} on YouTube first`); continue; }
    if (x.jenis === "level") { tulis(`Capai Level ${x.level} dulu, kode belum bisa dipakai sebelum itu`, `Reach Level ${x.level} first, codes do not work before that`); continue; }
    const g = x.grup ? [`gabung grup Roblox ${x.namaGrup ?? "game ini"}`, `join the ${x.namaGrup ? `${x.namaGrup} group on Roblox` : "game's Roblox group"}`] : null;
    const l = [x.suka && ["like", "like"], x.favorit && ["favoritkan", "favorite"]].filter(Boolean);
    const lid = l.length ? `${l.map((y) => y[0]).join(" dan ")} game-nya` : null, len = l.length ? `${l.map((y) => y[1]).join(" and ")} the game` : null;
    tulis(besarAwal([g?.[0], lid].filter(Boolean).join(", lalu ")), besarAwal([g?.[1], len].filter(Boolean).join(", then ")));
  }
  // Grup & like dikerjakan di Roblox sebelum masuk; tutorial sesudahnya.
  const masuk = syarat.findIndex((x) => x.jenis !== "syarat");
  const di = masuk < 0 ? id.length : masuk;
  id.splice(di, 0, `Jalankan ${nama} di Roblox dan tunggu sampai masuk sepenuhnya`);
  en.splice(di, 0, `Launch ${nama} on Roblox and wait until you are fully in-game`);

  let pertama = true;
  for (const a of buka) {
    const p = tulisLetak(a.letak, pertama), n = id.length - 1;
    if (a.jenis === "gulir") {
      const g = a.ke ? [`gulir sampai bagian ${a.ke}`, `scroll to the ${a.ke} section`] : a.bawah ? ["gulir ke paling bawah", "scroll all the way down"] : ["gulir ke bawah", "scroll down"];
      if (pertama) tulis(besarAwal(g[0]), besarAwal(g[1]));
      else { id[n] += `, lalu ${g[0]}`; en[n] += `, then ${g[1]}`; }
      continue;
    }
    if (a.jenis === "isian") {
      const [x, y] = a.apa === "username Roblox" ? ["username Roblox", "your Roblox username"] : ["channel ID YouTube", "your YouTube channel ID"];
      tulis(`Isi ${x}${a.label ? ` di kolom "${a.label}"` : ""}${a.tombol ? `, lalu tekan ${besar(a.tombol)}` : ""}`, `Fill in ${y}${a.label ? ` in the "${a.label}" box` : ""}${a.tombol ? `, then press ${besar(a.tombol)}` : ""}`);
    }
    else if (a.jenis === "karakter") tulis(a.dua ? "Ketuk dua kali karakter sendiri" : "Ketuk karakter sendiri", a.dua ? "Double-tap your own character" : "Tap your own character");
    else if (a.jenis === "lobby") tulis("Masuk ke lobby", "Go to the lobby");
    else if (a.jenis === "layar") tulis(`Buka ${a.utama ? "main menu" : `${a.menu ? "menu" : "layar"} ${a.label}`}`, `Go to the ${a.utama ? "main menu" : `${a.label} ${a.menu ? "menu" : "screen"}`}`);
    else if (a.jenis === "main") tulis("Tekan Play", "Press Play");
    else if (a.jenis === "tuts") tulis(`Tekan ${a.tuts} di keyboard untuk membuka menu`, `Press ${a.tuts} on the keyboard to open the menu`);
    else if (a.jenis === "tempat") {
      const L = /\bnpc\b/i.test(a.label) ? besar(a.label) : a.label, K = BENDA_MAP[L.toLowerCase()] ?? besar(L), e = a.tuts ? [`, lalu tekan ${a.tuts}`, `, then press ${a.tuts}`] : ["", ""];
      if (a.sentuh && !/\bnpc\b/i.test(L)) tulis(`Berinteraksi dengan ${K}${e[0]}`, `Interact with the ${L}${e[1]}`);
      else if (/\bnpc\b/i.test(L)) tulis(`Temui NPC ${L.replace(/\s*\bnpc\b\s*/i, " ").trim()}`.trim() + ` di dalam game${e[0]}`, `Find the ${L} in the game${e[1]}`);
      else tulis(`Pergi ke ${K} di dalam game${e[0]}`, `Go to ${/^[A-Z][a-z]+'s /.test(L) ? "" : "the "}${L} in the game${e[1]}`);
    }
    else if (a.jenis === "bagian") tulis(`Cari bagian ${a.label}${p[0]}`, `Find the ${a.label} section${p[1]}`);
    else {
      const [x, y] = sebut(a);
      const t = a.tuts ? [`, atau tekan ${a.tuts} di keyboard`, `, or press ${a.tuts} on the keyboard`] : ["", ""];
      if (a.benda === "menu") tulis(`Buka ${x}${p[0]}${t[0]}`, `Open ${y}${p[1]}${t[1]}`);
      else if (pertama) tulis(`Ketuk ${x}${p[0]}${t[0]}`, `Tap ${y}${p[1]}${t[1]}`);
      else tulis(`Pilih ${x}${p[0]}${t[0]}`, `Select ${y}${p[1]}${t[1]}`);
    }
    if (!["lobby", "main", "layar"].includes(a.jenis)) pertama = false;
  }
  // Sumber cuma menyebut tombol akhirnya ("Press Submit"): cara membuka kolom kodenya memakai langkah baku.
  if (pertama && !kolom?.label && !kolom?.letak && !(kolom && buka.some((a) => a.jenis === "layar"))) tulis(LANGKAH_STANDAR.id[1], LANGKAH_STANDAR.en[1]);

  const p = tulisLetak(kolom?.letak, pertama);
  const k = /^chat$/i.test(kolom?.label ?? "") ? ["chat", "the chat"] : kolom?.label ? [`kolom "${kolom.label}"`, `the "${kolom.label}" box`] : ["kolom kode", "the code box"];
  const ik = akhir && ikonDari({ ...akhir, benda: akhir.benda ?? "icon" });
  const lalu = akhir?.lalu ? [` lalu ${besar(akhir.lalu)}`, ` and then ${besar(akhir.lalu)}`] : ["", ""];
  const t = !akhir ? [", lalu konfirmasi", ", then confirm"] : ik && !TOMBOL_AKHIR.test(akhir.label) ? [`, lalu tekan ikon ${ik[0]}`, `, then press the ${ik[1]} icon`] : [`, lalu tekan ${besar(akhir.label)}${lalu[0]}`, `, then press ${besar(akhir.label)}${lalu[1]}`];
  const w = kolom?.awalan;
  if (w) tulis(w.length > 1 ? `Ketik ${w}, spasi, lalu kodenya di chat${t[0]}` : `Ketik ${w} lalu kodenya tanpa spasi di chat${t[0]}`, w.length > 1 ? `Type ${w}, a space, and the code in the chat${t[1]}` : `Type ${w} followed by the code without a space in the chat${t[1]}`);
  else tulis(`Tempel kodenya di ${k[0]}${p[0]}${t[0]}`, `Paste the code into ${k[1]}${p[1]}${t[1]}`);
  // Peringatan yang selalu relevan dan memang temuan kita sendiri: kode Roblox
  // peka huruf besar/kecil, dan itu penyebab kegagalan paling sering.
  tulis("Salin PERSIS — kode Roblox peka huruf besar/kecil", "Copy it EXACTLY — Roblox codes are case-sensitive");
  return { id, en, sendiri: true };
}
const besarAwal = (x) => x.charAt(0).toUpperCase() + x.slice(1);
