#!/usr/bin/env bash
# Render tools/og-card.html to public/preview.jpg (1200x630) for link previews.
set -euo pipefail
cd "$(dirname "$0")/.."
tmp="$(mktemp -d)"
google-chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --allow-file-access-from-files --window-size=1200,800 --virtual-time-budget=3000 \
  --screenshot="$tmp/card.png" "file://$PWD/tools/og-card.html" 2>/dev/null
convert "$tmp/card.png" -crop 1200x630+0+0 +repage -strip -quality 86 public/preview.jpg
echo "wrote public/preview.jpg ($(du -h public/preview.jpg | cut -f1))"

# Monogram icon: tab icon + phone home-screen icon
google-chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --allow-file-access-from-files --window-size=512,700 --virtual-time-budget=3000 \
  --screenshot="$tmp/icon.png" "file://$PWD/tools/icon.html" 2>/dev/null
convert "$tmp/icon.png" -crop 512x512+0+0 +repage -strip public/icon-512.png
convert public/icon-512.png -resize 180x180 public/apple-touch-icon.png
convert public/icon-512.png -resize 32x32 public/favicon-32.png
rm -rf "$tmp"
echo "wrote icons"
