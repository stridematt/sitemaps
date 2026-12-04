#!/bin/bash
# Fraunces (titles) and Poppins (city and date lines) from Fontsource, into pipeline/fonts/.
set -e
cd "$(dirname "$0")" && mkdir -p fonts && cd fonts
for p in fraunces poppins; do
  npm pack -q "@fontsource/$p@5.3.0" >/dev/null
  mkdir -p x && tar xzf "fontsource-$p-5.3.0.tgz" -C x && rm -rf "x_fontsource-$p-5.3.0" && mv x/package "x_fontsource-$p-5.3.0" && rm "fontsource-$p-5.3.0.tgz"
done
rmdir x 2>/dev/null || true

# Complete TTFs for the international cards (Noto families for Cyrillic, Greek, Japanese, Thai, Georgian, Arabic),
# from the @expo-google-fonts packages, into pipeline/fonts/full/.
mkdir -p full && cd full
for p in fraunces poppins noto-serif noto-sans noto-serif-jp noto-sans-jp noto-serif-thai noto-sans-thai noto-serif-georgian noto-sans-georgian noto-naskh-arabic noto-sans-arabic; do
  npm pack -q "@expo-google-fonts/$p" >/dev/null && t=$(ls expo-google-fonts-$p-*.tgz) && mkdir -p "$p" && tar xzf "$t" -C "$p" --strip-components=1 && rm "$t"
done
