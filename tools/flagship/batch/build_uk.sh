#!/bin/bash
# usage: build_city.sh <folder> <state-events> <city-slug> <ST> "<City>"
set -e
D=/home/claude/$1; PAGE=https://www.rallytakesthetrain.com/$2/$3/best-christmas-activities
python3 /home/claude/batch/finalize.py $D $PAGE $4 $( [ -f $D/fixes.json ] && echo $D/fixes.json ) | head -1
python3 /home/claude/batch/apply_fixes.py $D/old_stored.html $D/sections_final.json $D/old_fixed.html $PAGE
python3 /home/claude/batch/assemble.py $D/old_fixed.html $D/sections_final.json /christmas-events/$1 /$2/$3/best-christmas-activities "$5" $D/new_stored.html 2026-12-06 | cut -c1-260
python3 - $D <<'PY'
import re,sys
d=sys.argv[1]; f=d+'/new_stored.html'; h=open(f).read(); n=0
for a in set(re.findall(r'href="#(ev-[^"]+)"',h)):
    if f'id="{a}"' in h: continue
    h2=re.sub(r'<li class="rtt-plan__row">(?:(?!</li>).)*?href="#'+re.escape(a)+r'"[\s\S]*?</li>','',h,flags=re.S)
    if h2!=h: n+=1; h=h2
for a in set(re.findall(r'href="#(ev-[^"]+)"',h)):
    if f'id="{a}"' in h: continue
    h,k=re.subn(r'<a href="#'+re.escape(a)+r'"[^>]*>(?:(?!</a>).)*</a>','',h,flags=re.S); print('  removed dangling anchor',a,k)
if 'href="#free-events"' in h and 'id="free-events"' not in h:
    m=re.search(r'<h2 id="(city-[^"]+)"',h)
    if m: h=h.replace('href="#free-events"',f'href="#{m.group(1)}"'); print('  free-events links retargeted to',m.group(1))
open(f,'w').write(h); print('  dropped dangling season rows:',n)
PY
python3 - $D <<'PY'
import re,json,sys
d=sys.argv[1]; S=json.load(open(d+'/sections_final.json')); h=open(d+'/new_stored.html').read(); t=''.join(v for v in S.values() if isinstance(v,str))
dg=[a for a in set(re.findall(r'href="#(ev-[^"]+)"',h)) if f'id="{a}"' not in h]
print('  dangling in sections:',[a for a in dg if '#'+a+'"' in t],' size',round(len(h)/1e6,2),'MB')
PY

python3 /home/claude/batch/uk_post.py $1 "$5"
python3 /home/claude/batch/uk_xlinks.py $1
python3 /home/claude/batch/uk_fix2.py $1 "$5" x
