#!/usr/bin/env bash
# Menyimpan data hasil run update-codes ke main. Dipanggil DUA kali per run (20 Des 2026):
#   commit-data.sh data    sesudah data & ringkasan selesai, SEBELUM video → kode baru tayang tanpa
#                          menunggu ±5 menit pekerjaan YouTube
#   commit-data.sh video   sesudah video & playlist → catatan unggahan
#
# Env: LANGSUNG (1 = deploy lewat deploy-situs.yml, lihat mode-deploy.sh), DISCORD_KODE_BARU,
#      DESKRIPSI_BARU, GITHUB_OUTPUT, JAM_UTC (hanya untuk tes).
# Keluaran: terkirim=1 (ada commit yang ter-push), minta_deploy=1 (mode langsung: perlu deploy-situs).
set -e
TAHAP=${1:-data}
keluar() { [ -z "${GITHUB_OUTPUT:-}" ] || echo "$1" >> "$GITHUB_OUTPUT"; }

if git diff --quiet -- worker/data/ site/public/assets/roblox/; then
  echo "Tidak ada perubahan data."
  exit 0
fi
git config user.name "kodegg-bot"
git config user.email "bot@kodegg.com"
git add worker/data/ site/public/assets/roblox/

# Playlist YouTube baru = tombol "Video di YouTube" BARU di halaman game → perubahan tampilan,
# wajib dideploy. Dulu tak dihitung: entri playlist sering nyusul di run TANPA kode baru (mis. video
# dibuat manual) → tombolnya baru nongol saat build lantai berikutnya. Kejadian nyata: Adopt Me!
# (playlist masuk 10:02 WIB, situs masih build 09:01 WIB).
YTPL=0
if ! git diff --cached --quiet -- worker/data/yt-playlists.json; then YTPL=1; fi

if [ "$TAHAP" = "video" ]; then PESAN="chore: update data (video/playlist)"; else PESAN="chore: update data (kode/event/berita)"; fi

if [ "${LANGSUNG:-0}" = "1" ]; then
  # ── DEPLOY LANGSUNG ────────────────────────────────────────────────────
  # Situs dibangun deploy-situs.yml, jadi Cloudflare TAK PERNAH ikut membangun ([skip ci]) dan
  # jatah 500 build/bulan tak terpakai. Data baru selalu layak tayang; catatan video hanya bila
  # ada tombol playlist baru.
  git commit -m "$PESAN [skip ci]"
  if [ "$TAHAP" = "data" ] || [ "$YTPL" = "1" ]; then DEPLOY=1; else DEPLOY=0; fi
else
  # ── Hemat build Cloudflare Pages (limit 500/bln) ──────────────────────
  # Data di-commit TIAP JAM (firstSeenAt/arsip persist di repo), tapi situs tak perlu DEPLOY tiap
  # jam: build.mjs re-fetch data segar tiap build, jadi konten selalu terbaru saat build jalan.
  # Deploy hanya bila run ini bawa KODE BARU (muncul seketika, sinkron dg notif), ATAU 10×/hari
  # (~tiap 2-3 jam) sbg lantai (event/news/pemain tak basi lama). Selain itu → commit pakai
  # [skip ci] → Cloudflare LEWATI build. Kode tetap terdeteksi & video tetap dibuat tiap jam.
  NEWCODES=0; FLOOR=0; UJI=0
  # Build bulan ini = commit first-parent main tanpa tanda lewati (butuh history penuh). Push
  # manual ikut terhitung.
  AWAL_BULAN=$(date -u +%Y-%m-01T00:00:00Z)
  BUILD_BULAN=$(git log --first-parent HEAD --since="$AWAL_BULAN" --format=%s | grep -viE '\[(skip[ -]ci|ci[ -]skip|cf-pages-skip)\]' | wc -l | tr -d ' ')
  echo "build Cloudflare Pages bulan ini: $BUILD_BULAN / 500"
  H=${JAM_UTC:-$(date -u +%H)}
  if [ "$TAHAP" = "data" ]; then
    for f in worker/data/new-codes.json worker/data/new-roblox-codes.json; do
      if [ -f "$f" ] && node -e "process.exit(((JSON.parse(require('fs').readFileSync('$f','utf8')).codes)||[]).length>0?0:1)" 2>/dev/null; then NEWCODES=1; fi
    done
    # Kode resmi BARU dari pengumuman Discord (worker/baca-discord.mjs menulis DISCORD_KODE_BARU ke
    # GITHUB_ENV). Kode Discord Roblox tak masuk new-roblox-codes.json — situs membacanya langsung
    # dari feed — jadi tanpa ini ia baru tayang di jam lantai berikutnya.
    if [ "${DISCORD_KODE_BARU:-0}" -gt 0 ] 2>/dev/null; then
      NEWCODES=1
      echo "kode resmi baru dari Discord: $DISCORD_KODE_BARU → deploy"
    fi
    # Kode baru dari DESKRIPSI game yang mengubah tampilan situs (baca-deskripsi-api.mjs).
    if [ "${DESKRIPSI_BARU:-0}" -gt 0 ] 2>/dev/null; then
      NEWCODES=1
      echo "kode baru dari deskripsi Roblox → deploy"
    fi
    # Kode yang HILANG juga wajib terbit, bukan cuma yang bertambah: fetch-roblox menandai run yang
    # menerapkan vonis uji lapangan BARU (kode yang user buktikan mati di dalam game). Tanpa ini
    # situs bisa memajang kode yang kita SUDAH TAHU mati sampai jam lantai berikutnya (7 Agu 2026:
    # 22 kode, berjam-jam). Hanya menyala pada run pertama sesudah user mencatat uji.
    if [ -f worker/data/deploy-alasan.json ] && node -e "process.exit((JSON.parse(require('fs').readFileSync('worker/data/deploy-alasan.json','utf8')).alasan||[]).length>0?0:1)" 2>/dev/null; then UJI=1; fi
  fi
  # Playlist baru cuma menambah tombol video, jadi tak layak satu build sendiri saat bulan ini sudah
  # di atas jatah hariannya (500/31 per hari): tombolnya ikut build berikutnya, ≤3 jam (18 Des 2026).
  if [ "$YTPL" = "1" ] && [ "$BUILD_BULAN" -gt $((500 * $(date -u +%-d) / 31)) ]; then
    YTPL=0
    echo "playlist baru menunggu deploy berikutnya ($BUILD_BULAN build, di atas jatah harian)"
  fi
  # REM BUILD CLOUDFLARE PAGES (17 Des 2026). Paket gratis = 500 build/bulan; kalau habis, situs
  # beku di versi terakhir sampai tanggal 1 — kode baru tak tampil.
  #   < 420   : seperti biasa
  #   420–479 : lantai cuma 3×/hari (00, 08, 16 UTC); playlist baru menunggu
  #   ≥ 480   : hanya KODE BARU dan vonis uji lapangan yang deploy
  LANTAI=" 00 02 05 07 10 12 14 17 19 22 "
  if [ "$BUILD_BULAN" -ge 480 ]; then
    LANTAI=""; YTPL=0
    echo "::notice title=Rem build Cloudflare::$BUILD_BULAN/500 build bulan ini — hanya kode baru & uji lapangan yang deploy"
  elif [ "$BUILD_BULAN" -ge 420 ]; then
    LANTAI=" 00 08 16 "; YTPL=0
    echo "::notice title=Rem build Cloudflare::$BUILD_BULAN/500 build bulan ini — deploy rutin dikurangi jadi 3×/hari"
  fi
  if [ "$TAHAP" = "data" ]; then case "$LANTAI" in *" $H "*) FLOOR=1 ;; esac; fi
  if [ "$NEWCODES" = "1" ] || [ "$FLOOR" = "1" ] || [ "$YTPL" = "1" ] || [ "$UJI" = "1" ]; then
    git commit -m "$PESAN"
  else
    git commit -m "$PESAN [skip ci]"
  fi
  DEPLOY=0 # Cloudflare membangun sendiri dari commit ini
fi

# Push tahan-balapan: remote bisa MAJU di antara checkout & push (push manual atau run lain) → push
# ditolak "fetch first". Solusi: rebase di atas remote lalu ulang. Saat konflik JSON, data bot (fetch
# tersegar run ini) MENANG (-X theirs); kalau ada game baru ditambah manual, datanya nyusul otomatis
# di run jam berikutnya (bot baca games.mjs).
for i in 1 2 3 4 5; do
  if git push; then
    echo "push berhasil (percobaan $i)"
    keluar "terkirim=1"
    if [ "$DEPLOY" = "1" ]; then keluar "minta_deploy=1"; fi
    exit 0
  fi
  echo "push ditolak — integrasikan remote lalu ulang ($i)"
  git pull --rebase -X theirs --autostash origin main || { git rebase --abort 2>/dev/null || true; }
  # `-X theirs` memenangkan versi LOKAL, dan untuk roblox-codes.json itu memang yang diinginkan
  # (potret tarikan tersegar menang). Tapi video-state.json & video-harian.json bukan potret
  # melainkan CATATAN KUMULATIF — menimpanya menghapus apa yang run lain sudah kerjakan.
  #
  # 8 Agu 2026: run A mengunggah 39 video & menulis todayCount 65, run B menimpanya dengan 43 dari
  # state basi. B tak melihat jejak A, lalu mengulang 9 game yang sama; batas 65/hari jebol jadi 82
  # unggahan dan kuota harian YouTube tembus 100%.
  node worker/gabung-state.mjs origin/main || echo "  (gabung state dilewati)"
  # kuota-yt.json ikut: sama-sama catatan kumulatif, jadi hasil penggabungannya harus masuk commit.
  # discord-feed.json: hasil baca gambar yang di-push baca-gambar.yml selama run ini.
  # update-resmi, kode-ai-discord, biaya-ai: hasil AI yang di-push discord-cepat.yml selama run ini.
  KUMULATIF="worker/data/video-state.json worker/data/video-harian.json worker/data/kuota-yt.json worker/data/discord-feed.json worker/data/update-resmi.json worker/data/kode-ai-discord.json worker/data/biaya-ai.json worker/data/panduan-ubah.json"
  if ! git diff --quiet -- $KUMULATIF; then
    git add $KUMULATIF
    git commit --amend --no-edit --quiet
  fi
done
echo "::error::gagal push setelah 5 percobaan"
exit 1
