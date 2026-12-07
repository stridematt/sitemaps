#!/usr/bin/env bash
# Compose every NYC-connected page locally, exactly as the Worker serves it, into $OUT (default /tmp/rv):
#   c_<church_id>.html   each church page with a page_path that is on the database design (edge1)
#   g_<guide>.html       the NYC, Brooklyn and Bronx guides, their tradition pages, and g_state.html (New York state)
# Raw pages come from Squarespace's own host (no Worker in front). Run from the repo root after
# python3 tools/ce/build_sql.py --check && python3 tools/ce/profiles_sql.py
set -euo pipefail
OUT=${OUT:-/tmp/rv}; SQS=https://rally-takes-the-train-site.squarespace.com
mkdir -p "$OUT"
node --no-warnings -e "
const fs=require('fs');const {DatabaseSync}=require('node:sqlite');const db=new DatabaseSync(':memory:');
db.exec(fs.readFileSync('tools/ce/schema.sql','utf8'));
for(const c of ['new-york-ny','brooklyn-ny','bronx-ny']) if(fs.existsSync('tools/ce/out/'+c+'.sql')) db.exec(fs.readFileSync('tools/ce/out/'+c+'.sql','utf8'));
const r=db.prepare(\"SELECT church_id,page_path FROM ce_churches WHERE status='live' AND page_path IS NOT NULL\").all();
fs.writeFileSync('$OUT/list.txt', r.map(x=>x.church_id+' '+x.page_path).join('\n')+'\n');"
curl -s -m 60 "$SQS/christmas-eve-services/new-york-ny" -o "$OUT/graw_new-york-ny.html"
while read -r id p; do
  [ -n "$id" ] || continue
  curl -s -m 60 "$SQS$p" -o "$OUT/raw_$id.html"
  node --no-warnings tools/ce/page/compose.mjs "$id" "$OUT/raw_$id.html" "$OUT/graw_new-york-ny.html" "$OUT/c_$id.html" >/dev/null 2>"$OUT/err_$id.txt" || echo "compose failed: $id (see $OUT/err_$id.txt)"
done < "$OUT/list.txt"
for g in new-york-ny: new-york-ny:catholic new-york-ny:episcopal brooklyn-ny: brooklyn-ny:catholic brooklyn-ny:baptist bronx-ny:; do
  c=${g%%:*}; v=${g##*:}; f=$c${v:+-$v}
  curl -s -m 60 "$SQS/christmas-eve-services/$f" -o "$OUT/graw_$f.html"
  node --no-warnings tools/ce/page/compose_guide.mjs "$c" "$v" "$OUT/graw_$f.html" "$OUT/g_$f.html" || echo "compose failed: $f"
done
curl -s -m 60 "$SQS/christmas-eve-services/new-york" -o "$OUT/graw_new-york.html"
node --no-warnings tools/ce/page/compose_guide.mjs state-ny "" "$OUT/graw_new-york.html" "$OUT/g_state.html"
ls "$OUT"/c_*.html "$OUT"/g_*.html | wc -l | xargs echo "pages composed:"
