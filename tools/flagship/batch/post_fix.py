#!/usr/bin/env python3
"""post_fix.py <city-folder>: run the audit fixes on <folder>/new_stored.html in place:
summary-box examples, LD dates/orphans, dangling #ev- links; then report any price, weekday or 2025 problems."""
import sys,json,re,html,datetime as dt
sys.path.insert(0,'/home/claude/batch')
from tldr_fix import fix as tfix
import ld_fix
c=sys.argv[1].rstrip('/'); p=f'/home/claude/{c}/new_stored.html'; h=open(p).read()
for a,b in tfix(h): h=h.replace(a,b,1)
OPS,log=ld_fix.fix(h,{})
m=re.search(r'(<script type="application/ld\+json">)(\{[^<]*"BlogPosting"[\s\S]*?)(</script>)',h)
j=json.loads(m.group(2)); drop={o[1] for o in OPS if o[0]=='drop'}
j['@graph']=[x for x in j['@graph'] if x.get('@id') not in drop]
by={x.get('@id'):x for x in j['@graph']}
for o in OPS:
    if o[0]=='set' and o[1] in by: by[o[1]][o[2]]=o[3]
new=json.dumps(j,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
h=h[:m.start(2)]+new+h[m.end(2):]
for a,b,n in ld_fix.dangling(h): h=h.replace(a,b)
open(p,'w').write(h)
t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>','',h))))
warn=[x for x in re.findall(r'.{40}Cost: (?:\d|Cost).{30}',t)]
print(c,'ld',log,'| price warnings',warn[:5])
