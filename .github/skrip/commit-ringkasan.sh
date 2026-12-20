#!/usr/bin/env bash
# Menyimpan ringkasan pengumuman dari jalur cepat (discord-cepat.yml) ke main. Hanya
# worker/data/update-resmi.json yang ikut: feed Discord & kodenya dicatat bot lengkap.
# Main bisa maju kapan saja (bot lengkap menulis berkas yang sama) → hasilnya ditempelkan ke versi
# TERBARU lewat src/gabung-update.mjs, bukan menimpanya.
# Keluaran (GITHUB_OUTPUT): tersimpan=1
set -e
F=worker/data/update-resmi.json
if git diff --quiet -- "$F"; then echo "Tak ada ringkasan baru."; exit 0; fi
git config user.name "kodegg-bot"
git config user.email "bot@kodegg.com"
SENDIRI=$(mktemp)
cp "$F" "$SENDIRI"
for i in 1 2 3 4 5; do
  git fetch --quiet --depth 1 origin main
  git reset --quiet --hard FETCH_HEAD
  node --input-type=module -e '
    import { readFileSync, writeFileSync } from "node:fs"; import { pathToFileURL } from "node:url";
    const [f, sendiri] = process.argv.slice(1), baca = (p) => JSON.parse(readFileSync(p, "utf8"));
    const { gabungUpdateResmi } = await import(pathToFileURL(process.cwd() + "/worker/src/gabung-update.mjs"));
    writeFileSync(f, JSON.stringify(gabungUpdateResmi(baca(sendiri), baca(f)), null, 1) + "\n");' "$F" "$SENDIRI"
  if git diff --quiet -- "$F"; then echo "Ringkasannya sudah ada di main."; exit 0; fi
  git add "$F"
  git commit --quiet -m "data(update): ringkasan pengumuman Discord [skip ci]"
  if git push --quiet origin HEAD:main; then
    echo "push berhasil (percobaan $i)"
    [ -z "${GITHUB_OUTPUT:-}" ] || echo "tersimpan=1" >> "$GITHUB_OUTPUT"
    exit 0
  fi
  echo "main maju lagi — ulang ($i)"
done
echo "::warning title=Ringkasan cepat::gagal disimpan, dibaca lagi oleh run tiap jam"
