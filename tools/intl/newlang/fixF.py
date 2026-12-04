import os
WORK=os.environ.get('WORK', '/tmp/newlang')
REPO=os.environ.get('REPO', os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')))
import re
s=open(os.path.join(WORK,'out.js')).read()
src=open(os.path.join(os.path.dirname(__file__),'fscan.py')).read(); exec(src[src.index('def scan'):src.index('edits=[]')])
FX={'"Gratis"':'"Grátis"','`También abierto${W.length > 1 ? " ese día" : ""}`':'`Também aberto${W.length > 1 ? " nesse dia" : ""}`','"Para ese día todavía no hay nada en nuestra lista."':'"Para esse dia ainda não há nada na nossa lista."','"También abierto"':'"Também aberto"'}
ed=[]
for st,en,commas in scan(s):
    if len(commas)!=6: continue
    pt=s[commas[5]+1:en-1]
    if pt.strip() in FX: ed.append((commas[5]+1,en-1,' '+FX[pt.strip()]))
for a,b,t in sorted(ed,reverse=True): s=s[:a]+t+s[b:]
open(os.path.join(WORK,'out.js'),'w').write(s); print(len(ed))
