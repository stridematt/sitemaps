#!/bin/bash
# usage: enbuild.sh <dir>   builds English event pages for the new Paris cards into a fresh dir
set -e
P=/home/claude/paris; W=$P/$1; mkdir -p $W/ev; cd $W
python3 $P/mk_en.py > /dev/null
python3 - <<'PY'
import json,re
O=json.load(open('/home/claude/paris/en_cards_new.json'))
h=open('/home/claude/christmas-in-paris-with-kids/origin.html').read()
ld=''.join(re.findall(r'<script type="application/ld\+json">[\s\S]*?</script>',h))
cards=''.join(re.sub(r'<a class="rtt-pe-ride__book" href="[^"]+" data-rtt-evp="[^"]+">','<a class="rtt-pe-ride__book" href="'+o['u'].replace('&','&amp;')+'">',o['html'])+'\n' for o in O if o['page'])
open('page.html','w').write('<html>'+cards+ld+'</html>')
PY
python3 /home/claude/epb/city2/parse.py page.html cards.json > /dev/null
python3 /home/claude/epb/city2/conv_intl.py --cards cards.json --city_slug christmas-in-paris-with-kids --page page.html --out ev > conv.log
python3 - <<'PY'
import json
p='ev/place-de-letoile-christmas-market-on-avenue-de-la-grande-armee-paris-fr.json'; j=json.load(open(p)); j['page']['title']='Place de l’Étoile Christmas Market 2026 | Paris'; json.dump(j,open(p,'w'),ensure_ascii=False,indent=1)
PY
cp /home/claude/epb/{enrich_listed.py,quick_answers.py,build_intl.py,tracker.py,marquee.py,og.py} .; ln -sfn /home/claude/epb/assets assets; ln -sfn /home/claude/epb/reference reference
python3 enrich_listed.py ev page.html > enrich.log 2>&1
python3 build_intl.py ev/*.json > build.log 2>&1
ls out | wc -l
