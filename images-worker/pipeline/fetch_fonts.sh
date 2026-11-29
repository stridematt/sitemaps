#!/bin/bash
# Fraunces (titles) and Poppins (city and date lines) from Fontsource, into pipeline/fonts/.
set -e
cd "$(dirname "$0")" && mkdir -p fonts && cd fonts
for p in fraunces poppins; do
  npm pack -q "@fontsource/$p@5.3.0" >/dev/null
  mkdir -p x && tar xzf "fontsource-$p-5.3.0.tgz" -C x && rm -rf "x_fontsource-$p-5.3.0" && mv x/package "x_fontsource-$p-5.3.0" && rm "fontsource-$p-5.3.0.tgz"
done
rmdir x 2>/dev/null || true
