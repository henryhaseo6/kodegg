# Mengaktifkan iklan (Google AdSense)

Slot iklan sudah terpasang di kode, tapi **mati** sampai ID publisher diisi.
Selama mati: tak ada skrip Google, slot tak dirender, `/ads.txt` hanya komentar,
dan Kebijakan Privasi tetap versi "tanpa pelacakan".

## 1. Daftar & verifikasi
1. Daftar di AdSense dengan domain `kodegg.com`. Sebaiknya setelah tampilan baru (Konsol) live.
2. Catat **ID publisher**, bentuknya `ca-pub-XXXXXXXXXXXXXXXX`.

## 2. Isi environment variable di Cloudflare Pages
Settings → Environment variables (Production):

| Nama | Isi |
|---|---|
| `PUBLIC_ADSENSE_CLIENT` | `ca-pub-XXXXXXXXXXXXXXXX` |
| `PUBLIC_ADSENSE_SLOT_INLINE` | ID unit iklan "di konten" (display, responsif) |
| `PUBLIC_ADSENSE_SLOT_SIDE` | ID unit iklan "samping" (display, kotak) |

Lalu deploy ulang (retry deployment terakhir sudah cukup). Hasilnya otomatis:
- tag AdSense dan `<meta name="google-adsense-account">` dimuat hanya di beranda dan halaman game yang punya catatan tulisan kita (lihat "Halaman yang boleh beriklan")
- `/ads.txt` berisi `google.com, pub-…, DIRECT, f08c47fec0942fa0`
- Kebijakan Privasi berganti ke versi yang menjelaskan iklan & cookie

Untuk verifikasi awal, cukup `PUBLIC_ADSENSE_CLIENT` dulu. Kedua ID unit bisa diisi setelah unitnya dibuat.

## 3. Pengaturan di dashboard AdSense (wajib)
- **Privacy & messaging → GDPR**: aktifkan pesan persetujuan untuk Eropa/UK. Ini wajib, karena situs menyasar pengunjung global.
- **Blocking controls → Sensitive categories**: blokir **Gambling & Betting**. Situs harus bersih dari judol (lihat CLAUDE.md).
- **Auto ads** (kalau dinyalakan): matikan format **Anchor ads**, karena bertabrakan dengan nav bawah HP. Format lain boleh.

## Halaman yang boleh beriklan (25 Des 2026)

Google melarang kode iklan di halaman yang dibuat otomatis atau minim isi asli, dan permohonan pertama ditolak
dengan petunjuk soal konten. Jadi kode & slot iklan mati, kecuali halamannya menulis `iklan` pada `<Base>`
dan `<AdSlot>`: beranda, halaman kode game yang punya catatan, dan halaman Update/Panduan/Event/Hero/Karakter-nya.
Game baru yang diberi catatan ikut otomatis. Mau menambah halaman daftar nanti: tulis `iklan` di keduanya.

## Letak slot (manual, maks 2 per halaman)

Slot di halaman daftar sudah terpasang, tapi baru tampil kalau halamannya diberi `iklan`.

- **Kode, game, Roblox per game:** satu di bawah daftar kode, satu di sidebar.
- **Beranda:** setelah "Baru masuk" dan di kolom kanan.
- **Berita:** di bawah daftar dan di panel baca.
- **Kalender, Jelajah, Roblox minggu ini/promo:** satu di dalam konten.

Slot tak pernah diletakkan di atas daftar kode atau dempet tombol SALIN, karena klik tak sengaja melanggar kebijakan AdSense.

Cek tata letak tanpa iklan sungguhan: build dengan `PUBLIC_ADS_PREVIEW=1` untuk menampilkan kotak penanda posisi. Jangan pakai variabel ini di produksi.

## Deploy langsung dari GitHub (20 Des 2026)

Saat `DEPLOY_LANGSUNG` = 1 situs dibangun di GitHub, yang tak membaca setelan Cloudflare. Isi juga
nilai yang sama di GitHub: Settings → Secrets and variables → Actions → tab **Variables**
(`PUBLIC_ADSENSE_SLOT_INLINE`, `PUBLIC_ADSENSE_SLOT_SIDE`). ID publisher sudah tertulis di
`.github/workflows/deploy-situs.yml`.
