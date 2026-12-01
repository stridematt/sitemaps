import os
REPO=os.environ.get('REPO', os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')))
WORK=os.environ.get('WORK', '/tmp/newlang')
HERE=os.path.dirname(os.path.abspath(__file__))
import re,difflib,json
old=open(os.path.join(WORK,'old.js')).read().split('\n'); new=open(os.path.join(WORK,'new.js')).read().split('\n')
tok=lambda s: re.findall(r'\w+|\s+|[^\w\s]',s)
sm=difflib.SequenceMatcher(None,old,new,autojunk=False)
out=[]  # (kind, old_text, new_text)
for op,i1,i2,j1,j2 in sm.get_opcodes():
    if op=='equal': continue
    if op=='insert': out.append(['lines','\n'.join(new[j1:j2])]); continue
    if op=='replace' and (i2-i1)==(j2-j1):
        for a,b in zip(old[i1:i2],new[j1:j2]):
            A,B=tok(a),tok(b); s2=difflib.SequenceMatcher(None,A,B,autojunk=False)
            ins=[(o, ''.join(A[o[1]:o[2]]), ''.join(B[o[3]:o[4]])) for o in s2.get_opcodes() if o[0]!='equal']
            out.append(['line',a,b,[[x[0][0],x[1],x[2]] for x in ins]])
    else: out.append(['block','\n'.join(old[i1:i2]),'\n'.join(new[j1:j2])])
json.dump(out,open(os.path.join(WORK,'ops.json'),'w'))
from collections import Counter
print(Counter(o[0] for o in out))
for o in out:
    if o[0]=='block': print('BLOCK', len(o[1]),len(o[2]), repr(o[1][:120]))
    if o[0]=='line':
        k=[x for x in o[3] if x[0]!='insert']
        if k: print('NONINS', [ (x[0],x[1][:60],x[2][:60]) for x in k][:3])
