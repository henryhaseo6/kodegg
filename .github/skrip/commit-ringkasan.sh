#!/usr/bin/env bash
# Menyimpan hasil baca AI dari jalur cepat (discord-cepat.yml) ke main: ringkasan update, hasil baca
# kode, dan catatan biaya. Feed Discord-nya sendiri tetap dicatat bot lengkap.
# Main bisa maju kapan saja (bot lengkap menulis berkas yang sama) → tiap berkas DIGABUNG dengan versi
# terbaru lewat worker/src/gabung-berkas.mjs, bukan menimpanya. Commit-nya disusun tanpa menyentuh
# berkas di folder kerja, jadi langkah sesudahnya tetap melihat data yang sama.
# Keluaran (GITHUB_OUTPUT): tersimpan=1
set -e
BERKAS="update-resmi.json kode-ai-discord.json biaya-ai.json"
TMP=$(mktemp -d)
CABANG=${CABANG:-main} # lain hanya untuk uji
export GIT_AUTHOR_NAME="kodegg-bot" GIT_AUTHOR_EMAIL="bot@kodegg.com" GIT_COMMITTER_NAME="kodegg-bot" GIT_COMMITTER_EMAIL="bot@kodegg.com"
DANGKAL=""
if [ "$(git rev-parse --is-shallow-repository)" = "true" ]; then DANGKAL="--depth=1"; fi
for i in 1 2 3 4 5; do
  git fetch --quiet $DANGKAL origin "$CABANG"
  export GIT_INDEX_FILE="$TMP/index-$i"
  git read-tree FETCH_HEAD
  UBAH=0
  for f in $BERKAS; do
    [ -f "worker/data/$f" ] || continue
    git show "FETCH_HEAD:worker/data/$f" > "$TMP/remote.json" 2>/dev/null || echo "null" > "$TMP/remote.json"
    node worker/src/gabung-berkas.mjs "$f" "worker/data/$f" "$TMP/remote.json" > "$TMP/hasil.json"
    if cmp -s "$TMP/remote.json" "$TMP/hasil.json"; then continue; fi
    git update-index --add --cacheinfo "100644,$(git hash-object -w "$TMP/hasil.json"),worker/data/$f"
    UBAH=1
  done
  if [ "$UBAH" = "0" ]; then echo "Tak ada hasil AI yang baru."; exit 0; fi
  COMMIT=$(git commit-tree "$(git write-tree --missing-ok)" -p FETCH_HEAD -m "data(ai): ringkasan & hasil baca kode Discord [skip ci]")
  if git push --quiet origin "$COMMIT:refs/heads/$CABANG"; then
    echo "push berhasil (percobaan $i)"
    [ -z "${GITHUB_OUTPUT:-}" ] || echo "tersimpan=1" >> "$GITHUB_OUTPUT"
    exit 0
  fi
  echo "main maju lagi — ulang ($i)"
done
echo "::warning title=Hasil AI jalur cepat::gagal disimpan, dibaca lagi oleh run tiap jam"
