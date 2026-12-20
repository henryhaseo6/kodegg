#!/usr/bin/env bash
# Mencetak 1 bila situs di-deploy langsung dari GitHub Actions (deploy-situs.yml), 0 bila lewat
# build Cloudflare seperti sebelum 20 Des 2026.
#
# 1 hanya bila Variable DEPLOY_LANGSUNG = 1 DAN deploy langsung terakhir yang tuntas tidak gagal.
# Jadi token yang dicabut atau gangguan unggah tak membekukan situs: run bot berikutnya otomatis
# memakai jatah build Cloudflare lagi, sampai satu deploy langsung berhasil.
# Env: DEPLOY_LANGSUNG, GITHUB_REPOSITORY, GH_TOKEN.
[ "${DEPLOY_LANGSUNG:-}" = "1" ] || { echo 0; exit 0; }
akhir=$(gh run list -R "$GITHUB_REPOSITORY" --workflow deploy-situs.yml --branch main --limit 10 --json conclusion \
  --jq '[.[].conclusion | select(. == "success" or . == "failure" or . == "timed_out")][0] // "belum ada"' 2>/dev/null) || akhir="tak terbaca"
case "$akhir" in
  success | "belum ada") echo 1 ;;
  *) echo "deploy langsung terakhir: $akhir → kembali ke build Cloudflare" >&2; echo 0 ;;
esac
