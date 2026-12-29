#!/usr/bin/env bash
# Rebuild the museum database from the live museum pages. Needs python3 with beautifulsoup4 and lxml, and node 22+.
set -euo pipefail
cd "$(dirname "$0")"; HERE=$PWD; S=$HERE/.state; mkdir -p "$S/html" "$S/work" out; cd "$S/work"
UA="Mozilla/5.0 Chrome/131"; B=https://www.rallytakesthetrain.com
H=$(mktemp); trap 'rm -f "$H"' EXIT; [ -z "${RTT_BOT_KEY:-}" ] || printf 'x-rtt-key: %s\n' "$RTT_BOT_KEY" > "$H"   # lets our own requests past the bot rule
[ "${1:-}" = "--keep-pages" ] || rm -f ../html/*.html
curl -fsS --compressed -A "$UA" -H "@$H" $B/train-museums -o hub.html
python3 - <<'P'
import re,json
d=json.loads(re.search(r'id="rtt-mh-data"[^>]*>(.*?)</script>',open('hub.html').read(),re.S)[1]); json.dump(d['p'],open('hub.json','w'))
P
# the live sitemap is the list of museums: every /museums/ page that is not a state guide or a badge page
for u in $(curl -fsS -A "$UA" -H "@$H" $B/sitemap.xml | grep -oE 'https://[^<]+\.xml'); do curl -fsS -A "$UA" -H "@$H" "$u"; done \
  | grep -oE '/museums/[a-z0-9-]+' | sed 's#/museums/##' | grep -vE '^(train-museums-.*|museum-verified|verified-badge)$' | sort -u > slugs.txt
export UA B H; get(){ [ -s "../html/$1.html" ] || curl -fsS --compressed -m 60 --retry 3 -A "$UA" -H "@$H" -o "../html/$1.html" "$B/museums/$1"; }; export -f get
xargs -P 5 -I{} bash -c 'get {}' < slugs.txt
python3 "$HERE/extract.py"
python3 "$HERE/build.py"
node --no-warnings "$HERE/query.test.mjs" museums.sql
gzip -9 -n -c museums.sql > "$HERE/out/museums.sql.gz"
python3 "$HERE/fallback.py"
