import re,json,html,sys
# usage: endrev.py dir  -> prints every card id marked ended with its last date, When text (or the first card text when no When), and flags rvc / no-When cards
D=sys.argv[1]; h=open(D+'/p0.html').read(); ids=set(json.load(open(D+'/ids.json')))
def t(x): return re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',x))
for m in re.finditer(r'<(\w+)\s+class="([^"]*)"\s+id="(ev-[^"]+)"[^>]*data-cal="([^"]*)"',h):
    cls,i=m.group(2),m.group(3)
    if i not in ids: continue
    d=json.loads(html.unescape(m.group(4)))['d']; last=max((x[3] or x[0]) for x in d)
    s=t(h[m.start():m.start()+20000]); s=re.sub(r'\.rtt[^{]*\{[^}]*\}|\.rvc[^{]*\{[^}]*\}|aside[^{]*\{[^}]*\}','',s)
    w=re.search(r'When:(.{0,160})',s); flag=('RVC ' if 'rvc' in cls else '')+('NOWHEN ' if not w else '')
    print(flag+last,i[3:60],'|',(w.group(1) if w else s[:200]))
