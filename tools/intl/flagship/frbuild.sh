#!/bin/bash
# usage: frbuild.sh <dir> <keys...>   French event pages: English builder fed French content, then frpost.py
set -e
P=/home/claude/paris; W=$P/$1; shift; mkdir -p $W/ev; cd $W
python3 - "$@" <<'PY'
import json,re,sys
sys.path.insert(0,'/home/claude/paris')
from cardgen import en_card
from new_events import NEW
import unicodedata
def slugify(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower().replace("'",'')
    return re.sub(r'-+','-',re.sub(r'[^a-z0-9]+','-',s)).strip('-')
keys=sys.argv[1:]
h=open('/home/claude/christmas-in-paris-with-kids/origin.html').read()
ld=''.join(re.findall(r'<script type="application/ld\+json">[\s\S]*?</script>',h))
cards=''
for x in NEW:
    if x['key'] not in keys: continue
    e=dict(x['fr'],checked=x['checked']); cid='ev-'+slugify(x['town'])+'-'+slugify(e['n'])[:40].strip('-')
    c=en_card(cid,'x',e,x['ty'],x['fl'],x['town'],x['l'],x['u'],x['d'])
    c=re.sub(r'<a class="rtt-pe-ride__book" href="[^"]+" data-rtt-evp="[^"]+">','<a class="rtt-pe-ride__book" href="'+x['u'].replace('&','&amp;')+'">',c)
    cards+=c+'\n'
open('page.html','w').write('<html>'+cards+ld+'</html>')
PY
python3 /home/claude/epb/city2/parse.py page.html cards.json > /dev/null
python3 /home/claude/epb/city2/conv_intl.py --cards cards.json --city_slug christmas-in-paris-with-kids --page page.html --out ev > conv.log
python3 $P/frjson.py ev
cp /home/claude/epb/{enrich_listed.py,quick_answers.py,build_intl.py,tracker.py,marquee.py,og.py} .; ln -sfn /home/claude/epb/assets assets; ln -sfn /home/claude/epb/reference reference
python3 enrich_listed.py ev page.html > enrich.log 2>&1
python3 build_intl.py ev/*.json > build.log 2>&1
ls out
