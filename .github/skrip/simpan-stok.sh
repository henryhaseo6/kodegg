#!/usr/bin/env bash
# Menyimpan gambar resmi baru ke cabang `gambar` di repo privat kodegg-arsip (worker/stok-gambar.mjs).
# Folder stok adalah checkout tipis: cuma indeks dan posisi yang diunduh, gambar lama tidak. `--sparse` membuat
# gambar baru tetap bisa ditambahkan, dan yang tak terunduh tidak dianggap dihapus.
set -e
D=${1:-stok}
[ "$(git -C "$D" rev-parse --abbrev-ref HEAD)" = "gambar" ] || { echo "Stok gambar: cabangnya tak ada, dilewati."; exit 0; }
node worker/stok-gambar.mjs "$D"
git -C "$D" add --sparse .
if git -C "$D" diff --cached --quiet; then echo "Stok gambar: tak ada yang baru."; exit 0; fi
if git -C "$D" diff --cached --name-status | grep -q '^D'; then echo "::error title=Stok gambar::ada gambar lama yang akan terhapus, dibatalkan"; exit 1; fi
git -C "$D" -c user.name="kodegg-bot" -c user.email="bot@kodegg.com" commit --quiet -m "gambar resmi baru"
git -C "$D" push --quiet origin gambar
echo "Stok gambar tersimpan."
