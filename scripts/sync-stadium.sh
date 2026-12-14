#!/usr/bin/env bash
# Copies the 3D stadium from the claude-memory repo (demos/stadium-3d, where it is edited) into public/stadium,
# so it is served at /stadium/ on this site. Paths become absolute (the page also works at /stadium without the
# slash) and links to this site become relative, so the Android app keeps them inside the app.
# Usage: scripts/sync-stadium.sh [path to claude-memory/demos/stadium-3d]
set -euo pipefail
src="${1:-../claude-memory/demos/stadium-3d}"
dst="$(dirname "$0")/../public/stadium"
mkdir -p "$dst/work"
cp "$src"/work/*.webp "$dst/work/"
sed -e 's#`work/\${f}\.webp`#`/stadium/work/${f}.webp`#' \
    -e 's#https://shubham-builds-eight\.vercel\.app/\?#/#g' \
    "$src/index.html" > "$dst/index.html"
grep -q '/stadium/work/' "$dst/index.html" || { echo "image path not rewritten" >&2; exit 1; }
echo "Synced $(ls "$dst/work" | wc -l) screenshots and index.html into public/stadium"
