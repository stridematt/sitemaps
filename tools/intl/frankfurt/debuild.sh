#!/bin/bash
# usage: debuild.sh <dir>   German event pages for the new Frankfurt events
set -e
F=/home/claude/fra; W=$F/$1; mkdir -p $W/ev; cd $W
python3 - <<'PY'
import json,re,sys
sys.path.insert(0,'/home/claude/fra')
from fcard import en_card
from events import NEW
R='https://www.rallytakesthetrain.com'
D={o['key']:o for o in json.load(open('/home/claude/fra/de_cards_new.json'))}
cards=''
for x in NEW:
    e=dict(x['de'],checked=x['checked']); cid=D[x['key']]['cid']
    c=en_card(cid,'x',e,x['ty'],x['fl'],x['town'],x['l'],x['u'],x['d'])
    c=re.sub(r'<a class="rtt-pe-ride__book" href="[^"]+" data-rtt-evp="[^"]+">','<a class="rtt-pe-ride__book" href="'+x['u'].replace('&','&amp;')+'">',c)
    cards+=c+'\n'
ld={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Christmas Events for Kids","item":R+"/christmas-events-for-kids"},{"@type":"ListItem","position":2,"name":"Christmas Events for Kids in Germany","item":R+"/christmas-events/weihnachten-mit-kindern-deutschland"},{"@type":"ListItem","position":3,"name":"Frankfurt"}]}
open('page.html','w').write('<html>'+cards+'<script type="application/ld+json">'+json.dumps(ld)+'</script></html>')
PY
python3 /home/claude/epb/city2/parse.py page.html cards.json > /dev/null
python3 /home/claude/epb/city2/conv_intl.py --cards cards.json --city_slug weihnachten-mit-kindern-frankfurt --page page.html --out ev > conv.log
python3 $F/dejson.py ev
cp /home/claude/epb/{enrich_listed.py,quick_answers.py,build_intl.py,tracker.py,marquee.py,og.py} .; ln -sfn /home/claude/epb/assets assets; ln -sfn /home/claude/epb/reference reference
python3 enrich_listed.py ev page.html > enrich.log 2>&1
python3 build_intl.py ev/*.json > build.log 2>&1
for d in out/*/; do python3 $F/depost.py $d/page.html; done
