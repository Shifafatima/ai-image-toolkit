#!/bin/sh
# Re-renders the HTML sources in src/ to PNGs with headless Chrome, and copies the OG image into public/.
set -e
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
r() { "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --force-device-scale-factor=1 --window-size="$2" --screenshot="$PWD/$3" "file://$PWD/src/$1" 2>/dev/null; }
r og.html 1200,630 og-image-1200x630.png
r instagram.html 1080,1080 instagram-post-1080.png
r pinterest.html 1000,1500 pinterest-pin-compress.png
r logo.html 600,160 logo-600x160.png
cp og-image-1200x630.png ../../public/og-image.png
echo "Rendered og-image-1200x630.png, instagram-post-1080.png, pinterest-pin-compress.png, logo-600x160.png → public/og-image.png updated"
