#!/bin/bash
# usage: enbuild.sh <dir>   English event pages for every Frankfurt event, then card links aligned to the page slugs
set -e
F=/home/claude/fra; W=$F/$1; mkdir -p $W/ev; cd $W
python3 - <<'PY'
import json
O=json.load(open('/home/claude/fra/en_cards.json'))
R='https://www.rallytakesthetrain.com'
ld={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Christmas Events for Kids","item":R+"/christmas-events-for-kids"},{"@type":"ListItem","position":2,"name":"Christmas Events for Kids in Germany","item":R+"/christmas-events/christmas-in-germany-with-kids"},{"@type":"ListItem","position":3,"name":"Frankfurt"}]}
cards=''.join(o['html'].replace('<a class="rtt-pe-ride__book" href="/christmas-events/'+o['slug']+'" data-rtt-evp="'+o['slug']+'">','<a class="rtt-pe-ride__book" href="'+o['u'].replace('&','&amp;')+'">')+'\n' for o in O)
open('page.html','w').write('<html>'+cards+'<script type="application/ld+json">'+json.dumps(ld)+'</script><script type="application/ld+json">{"priceCurrency": "EUR"}</script></html>')
PY
python3 /home/claude/epb/city2/parse.py page.html cards.json > /dev/null
python3 /home/claude/epb/city2/conv_intl.py --cards cards.json --city_slug christmas-in-frankfurt-with-kids --page page.html --out ev > conv.log
python3 - <<'PY'
import json,glob
O=json.load(open('/home/claude/fra/en_cards.json')); m={}
for f in glob.glob('ev/*.json'):
    s=open(f).read().replace('/christmas-events/christmas-in-frankfurt-with-kids','/germany-events/frankfurt/best-christmas-activities'); open(f,'w').write(s)
    j=json.loads(s); m[j['card_id']]=j['slug']
for o in O:
    s=m[o['cid']]
    if s!=o['slug']: o['html']=o['html'].replace(o['slug'],s); o['slug']=s
json.dump(O,open('/home/claude/fra/en_cards.json','w'),ensure_ascii=False,indent=0)
PY
cp /home/claude/epb/{enrich_listed.py,quick_answers.py,build_intl.py,tracker.py,marquee.py,og.py} .; ln -sfn /home/claude/epb/assets assets; ln -sfn /home/claude/epb/reference reference
python3 enrich_listed.py ev page.html > enrich.log 2>&1
python3 build_intl.py ev/*.json > build.log 2>&1
ls out | wc -l
