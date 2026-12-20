#!/usr/bin/env bash
# Menyambung arsip chat (repo privat di folder arsip/) dengan feed yang baru dibaca, lalu mendorongnya.
# Mac pemilik situs juga menulis repo itu: kalau keduluan, mulai lagi dari versi terbarunya. Menyambung
# ulang aman karena pesan yang sudah ada tak pernah ditambah dua kali. Isi chat tak pernah dicetak:
# log Actions repo ini publik.
set -e
D=${1:-arsip}
[ -d "$D/.data" ] || { echo "Arsip chat tak ada — dilewati."; exit 0; }
for i in 1 2 3 4; do
  node worker/arsip-discord.mjs "$D"
  git -C "$D" add -A
  if git -C "$D" diff --cached --quiet; then echo "Arsip chat: tak ada yang baru."; exit 0; fi
  git -C "$D" -c user.name="kodegg-bot" -c user.email="bot@kodegg.com" commit --quiet -m "chat baru dari Discord"
  if git -C "$D" push --quiet origin HEAD:main; then echo "Arsip chat tersimpan (percobaan $i)."; exit 0; fi
  echo "arsip maju lagi — ulang ($i)"
  git -C "$D" fetch --quiet --depth=1 origin main
  git -C "$D" reset --quiet --hard FETCH_HEAD
done
echo "::warning title=Arsip chat::gagal disimpan, dicoba lagi run berikutnya"
