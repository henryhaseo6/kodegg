#!/usr/bin/env bash
# Dipanggil di akhir deploy-situs.yml. Env: HASIL (job.status), GH_TOKEN, GITHUB_*.
LABEL=alarm-deploy-langsung
terbuka=$(gh issue list -R "$GITHUB_REPOSITORY" --label "$LABEL" --state open --json number --jq '.[0].number // empty' 2>/dev/null)
if [ "$HASIL" = "success" ]; then
  [ -z "$terbuka" ] || gh issue close "$terbuka" -R "$GITHUB_REPOSITORY" --comment "Deploy langsung sudah berhasil lagi, jadi alarm ini ditutup otomatis."
  exit 0
fi
[ "$HASIL" = "failure" ] && [ -z "$terbuka" ] || exit 0
sebelum=$(gh run list -R "$GITHUB_REPOSITORY" --workflow deploy-situs.yml --branch main --status completed --limit 1 --json conclusion --jq '.[0].conclusion // empty')
[ "$sebelum" = "failure" ] || { echo "baru sekali gagal, belum perlu kabar"; exit 0; }
gh label create "$LABEL" -R "$GITHUB_REPOSITORY" --color B60205 --description "Deploy langsung ke Cloudflare gagal" 2>/dev/null || true
printf '%s\n' \
  "Deploy langsung ke Cloudflare gagal dua kali beruntun. Situs tetap ter-update lewat build Cloudflare seperti dulu, jadi tidak beku, tapi kode baru tampil lebih lambat dan jatah 500 build terpakai lagi." \
  "" "Kemungkinan: token Cloudflare kedaluwarsa atau terhapus (secret CLOUDFLARE_API_TOKEN), Cloudflare sedang gangguan, atau build-nya gagal. Rinciannya:" \
  "$GITHUB_SERVER_URL/$GITHUB_REPOSITORY/actions/runs/$GITHUB_RUN_ID" "" \
  "Issue ini ditutup otomatis begitu deploy langsung berhasil lagi." "" "@$GITHUB_REPOSITORY_OWNER" > "$RUNNER_TEMP/kabar.md"
gh issue create -R "$GITHUB_REPOSITORY" --title "[DEPLOY] Deploy langsung ke Cloudflare gagal" --label "$LABEL" --body-file "$RUNNER_TEMP/kabar.md"
