// APLIKASI MENGINGAT BAHASA (25 Des 2026, permintaan pemilik situs).
//
// Aplikasi (PWA) selalu mulai dari start_url manifest-nya: /id/ atau /en/ menurut halaman tempat ia
// dipasang. Yang mengganti bahasa di dalam aplikasi jadi kembali ke bahasa lama tiap kali membukanya.
// start_url tak boleh diubah: tanpa `id` di manifest, itulah identitas aplikasi yang sudah terpasang.
//
// Pilihannya disimpan di perangkat (localStorage "kodegg:bahasa"), tak pernah dikirim (halaman Privasi).
// Hanya bekerja di mode aplikasi: di browser, alamat yang dibuka orang tak pernah dialihkan.
//
// Dipasang sebagai skrip inline di <head> lewat toString() (Base.astro), jadi isinya TAK BOLEH memakai
// apa pun dari luar fungsi ini.
//   - Dialihkan hanya di halaman pertama jendela aplikasi (sessionStorage hilang saat ditutup), dan hanya
//     dari beranda: tautan notifikasi dan tombol kembali tetap membuka halaman yang dituju.
//   - Offline tak dialihkan: beranda bahasa lain mungkin belum tersimpan di perangkat.
export function bahasaApp(w) {
  try {
    const n = w.navigator, mode = (m) => w.matchMedia("(display-mode: " + m + ")").matches;
    if (!mode("standalone") && !mode("fullscreen") && n.standalone !== true) return;
    const kunci = "kodegg:bahasa", buka = "kodegg:app-buka", sah = (l) => l === "id" || l === "en";
    const pertama = !w.sessionStorage.getItem(buka);
    w.sessionStorage.setItem(buka, "1");
    w.document.addEventListener("click", (e) => {
      const a = e.target && e.target.closest && e.target.closest(".kg-lang a[hreflang]");
      if (a && sah(a.hreflang)) try { w.localStorage.setItem(kunci, a.hreflang); } catch {}
    });
    const di = /^\/(id|en)\/$/.exec(w.location.pathname), mau = w.localStorage.getItem(kunci);
    if (pertama && di && sah(mau) && mau !== di[1] && n.onLine !== false) {
      w.kgDialihkan = true; // halaman ini tak dihitung (HitungAnonim), yang dituju yang dihitung
      w.location.replace("/" + mau + "/" + w.location.search);
    }
  } catch {}
}
