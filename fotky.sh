#!/bin/sh
# Z doostřených fotek v ZIPu udělá zesvětlené WebP v plné a malé velikosti.
set -eu
zip="${1:-$HOME/Stažené/ratajova-doostrene.zip}"
for id in 20151117_175806 20151117_175910 20151118_123421 20180201_141622 20180201_141914 20210622_114433 20260124_102943
do
  out="public/foto/IMG_$id"
  unzip -p "$zip" "IMG_$id.jpg" | magick - -auto-orient -resize '1800x1600>' -gamma 1.18 -modulate 100,106 -strip -quality 84 "$out.webp" &&
    magick "$out.webp" -resize '900x900>' -quality 80 "$out-900.webp" &
done
wait
