#!/bin/bash
# Save the raw Squarespace copy of one page (bypasses the Worker) into $RAW (default /tmp/intl/raw).
# Usage: cat paths.txt | xargs -P 8 -n 1 bash tools/intl/fetch_raw.sh
RAW=${RAW:-/tmp/intl/raw}; mkdir -p $RAW; s=$(basename $1); f=$RAW/$s.html
[ -s $f ] && exit 0
for i in 1 2 3; do c=$(curl -s -o $f -w '%{http_code}' -A 'Mozilla/5.0 (Macintosh) Chrome/131' "https://rally-takes-the-train-site.squarespace.com$1"); [ "$c" = 200 ] && [ -s $f ] && { echo "200 $s"; exit 0; }; sleep 2; done; echo "$c $s"; rm -f $f
