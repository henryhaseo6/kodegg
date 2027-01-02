#!/usr/bin/env bash
# Menyusun laporan pengunjung harian dan mendorongnya ke repo privat (folder arsip/, hanya bagian
# pengunjung/). Repo itu juga ditulis bot chat dan Mac pemilik situs: kalau keduluan, disambung ulang.
# Angkanya tak pernah dicetak: log Actions repo ini publik.
set -e
D=${1:-arsip}
node worker/laporan-pengunjung.mjs "$D"
[ -d "$D/pengunjung" ] || exit 0
git -C "$D" add pengunjung
if git -C "$D" diff --cached --quiet; then echo "Tidak ada laporan baru."; exit 0; fi
git -C "$D" -c user.name="kodegg-bot" -c user.email="bot@kodegg.com" commit --quiet -m "laporan pengunjung"
for i in 1 2 3 4; do
  if git -C "$D" push --quiet origin HEAD:main; then echo "Laporan tersimpan (percobaan $i)."; exit 0; fi
  echo "repo privat maju lagi, ulang ($i)"
  git -C "$D" -c user.name="kodegg-bot" -c user.email="bot@kodegg.com" pull --quiet --rebase origin main
done
echo "::error title=Laporan pengunjung::gagal disimpan ke repo privat"
exit 1
