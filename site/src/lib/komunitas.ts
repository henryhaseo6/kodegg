// Bantuan sisi-browser untuk fitur komunitas (suara "Jalan?" & "Lapor kode").
// ID perangkat = UUID acak di localStorage (lihat halaman Privasi), dipakai
// bersama kedua fitur supaya satu perangkat = satu suara.

export function bacaLS<T>(k: string, def: T): T {
  try {
    return JSON.parse(localStorage.getItem(k) ?? "") ?? def;
  } catch {
    return def;
  }
}

export function simpanLS(k: string, v: unknown) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
}

export function perangkat(): string {
  let d = "";
  try {
    d = localStorage.getItem("kodegg:dev") ?? "";
    if (!d) {
      d = crypto.randomUUID();
      localStorage.setItem("kodegg:dev", d);
    }
  } catch {
    d = crypto.randomUUID();
  }
  return d;
}
