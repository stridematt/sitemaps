import os
REPO=os.environ.get('REPO', os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')))
WORK=os.environ.get('WORK', '/tmp/newlang')
HERE=os.path.dirname(os.path.abspath(__file__))
import json,re,difflib,sys
exec(open(os.path.join(HERE,'ids.py')).read()); exec(open(os.path.join(HERE,'tr.py')).read())
L=json.load(open(os.path.join(WORK,'lists.json')))
used=set()
def ids2(t):
    t=ids(t)
    t=t.replace('mdEsAround','mdPtAround').replace('mdEsTrust','mdPtTrust').replace('mdEsSoon','mdPtSoon').replace('mdWhenEs','mdWhenPt')
    return t
def T(seg):
    if 'navidad-con-ninos-a-coruna' in seg:
        return seg.replace(seg, f'/* Dec 1 2026: Portugal (pt-PT), natal-com-criancas-<cidade> pages; empty ones get mdPtSoon. */\nvar MD_PT_PORTUGAL = new Set({json.dumps(L["port"])});\nvar MD_PAGES_PT = {json.dumps(L["on"])};\nfor (const p of MD_PAGES_PT) MD_PAGES.add(p);\nfor (const p of {json.dumps(L["nowk"])}) MD_NO_WK.add(p);\n') if seg.startswith('/*') else None
    if 'Matadero Madrid' in seg:
        return 'MD_PT) { const pt = html.match(/Natal (?:em|no|na|nos|nas) ([^<]{2,40}?)(?:\\s+e arredores)?\\s+com crianças/) || html.match(/Natal (?:20\\d\\d )?(?:em|no|na|nos|nas) ([^<:(]{2,40}?)(?:\\s+e arredores)?\\s*(?:&nbsp;|\\u00a0|\\s)*:/); if (pt) return pt[1].trim(); } if (MD_ES) { '
    t=ids2(seg)
    for i,(a,b) in enumerate(sorted(TR,key=lambda x:-len(x[0]))):
        if a in t: t=t.replace(a,b); used.add(a)
    return t
cur=open(os.path.join(REPO,'worker/src/index.js')).read()
ops=json.load(open(os.path.join(WORK,'ops.json')))
tok=lambda s: re.findall(r'\w+|\s+|[^\w\s]',s)
def rebuild(a,b):
    A,B=tok(a),tok(b); out=[]
    for op,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
        seg=''.join(B[j1:j2])
        if op=='equal': out.append(seg)
        elif op=='insert':
            t=T(seg)
            out.append(seg + (t if t is not None else ''))
        else: sys.exit('nonins '+op+repr(seg[:80]))
    return ''.join(out)
miss=[];seen=set()
for o in ops:
    key=o[1] if o[0]=='lines' else o[2]
    if key in seen: continue
    seen.add(key)
    if o[0]=='lines':
        b=o[1]; t=T(b)
        if t is None:  # page list: segment is a run of lines; find its comment start
            t=''
        nb=b+'\n'+t if t else b
        if 'navidad-con-ninos-a-coruna' in b:
            i=b.index('/* Dec 1 2026: Spain'); nb=b[:i]+T('/*')+b[i:]
        c=cur.count(b)
        if c<1: miss.append(('lines',c,b[:100])); continue
        cur=cur.replace(b,nb)
    else:
        a,b=o[1],o[2]; nb=rebuild(a,b)
        c=cur.count(b)
        if c<1: miss.append((o[0],c,b[:120])); continue
        cur=cur.replace(b,nb)
open(os.path.join(WORK,'out.js'),'w').write(cur)
print('miss',len(miss)); [print(m) for m in miss[:20]]
print('unused TR',[a[:70] for a,b in TR if a not in used][:40])
