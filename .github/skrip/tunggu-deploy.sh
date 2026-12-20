#!/usr/bin/env bash
# Menunggu sampai kodegg.com menayangkan commit tertentu ATAU yang lebih baru.
#   tunggu-deploy.sh <sha> [jumlah cek=48] [jeda detik=20]      exit 0 = tayang, 1 = habis waktu
#
# "Atau yang lebih baru": sesudah data ter-commit, main bisa sudah maju lagi (catatan video,
# push manual) sebelum deploy-nya mulai, jadi build-id yang tayang bukan persis commit itu.
sha=$1; cek=${2:-48}; jeda=${3:-20}
url=${SITE_URL:-https://kodegg.com}/build-id.txt
for i in $(seq 1 "$cek"); do
  live=$(curl -s --max-time 10 -A 'KodeGGBot/1.0 (+https://kodegg.com)' "$url?cek=$(date +%s)" | tr -d '[:space:]')
  if [ "$live" = "$sha" ]; then echo "✓ tayang (cek ke-$i)"; exit 0; fi
  if [[ "$live" =~ ^[0-9a-f]{40}$ ]]; then
    git cat-file -e "$live^{commit}" 2>/dev/null || git fetch -q --depth 50 origin main 2>/dev/null || true
    if git merge-base --is-ancestor "$sha" "$live" 2>/dev/null; then echo "✓ tayang lewat commit lebih baru ${live:0:8} (cek ke-$i)"; exit 0; fi
  fi
  [ "$i" = "$cek" ] || sleep "$jeda"
done
echo "⚠ belum tayang setelah $cek pengecekan"; exit 1
