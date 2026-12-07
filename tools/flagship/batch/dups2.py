import json,re,unicodedata,collections
d=json.load(open('/mnt/user-data/uploads/Documents/rtt-tmp/dup-candidates.json'))[0]['results']
cl=json.load(open('/home/claude/stridematt/sitemaps/tools/clusters.json'))
same=collections.defaultdict(set)
for c in cl['clusters']:
    sl=[p['url'].rstrip('/').split('/')[-1] for p in c.get('pages',[])]
    for a in sl: same[a]|=set(sl)
ART=set('the a an and of at in on to de la le les el los las du des der die das und von im am et y en'.split())
def norm(s): s=unicodedata.normalize('NFKD',s or '').encode('ascii','ignore').decode().lower(); return re.sub(r'[^a-z0-9 ]+',' ',s)
def toks(s): return [t for t in norm(s).split() if t not in ART]
LANGSUF=re.compile(r'-(fr|de|en|es|it|nl|pt|lb|el|ja|ko|pl|po-russki)$')
pairs=[]
for r in d:
    sl=r['slugs'].split(' || '); nm=r['names'].split(' || '); ve=(r['venues'] or '').split(' || '); en=(r['ends'] or '').split(' || ')
    g=lambda L,i: L[i] if i<len(L) else ''
    for i in range(len(sl)):
        for j in range(i+1,len(sl)):
            a,b=sl[i],sl[j]
            if b in same.get(a,()) : continue                       # hreflang language versions
            if LANGSUF.sub('',a)==LANGSUF.sub('',b): continue        # -lu / -lu-fr style language twins
            ti,tj=toks(g(nm,i)),toks(g(nm,j))
            if not ti or not tj: continue
            si,sj=set(ti),set(tj)
            jac=len(si&sj)/len(si|sj)
            nums_i={t for t in ti if t.isdigit()}; nums_j={t for t in tj if t.isdigit()}
            if nums_i!=nums_j: continue                              # different time slots / editions
            if re.search(r'-(lu|jp)(-[a-z]+)?$',a) or re.search(r'-(lu|jp)(-[a-z]+)?$',b) or 'luxembourg' in a or 'luxembourg' in b: continue
            tw=(r['towns'] or '').split(' || '); twi,twj=norm(g(tw,i)).strip(),norm(g(tw,j)).strip()
            if not twi or twi!=twj: continue                         # same town only (chain events in other towns differ)
            vi,vj=norm(g(ve,i)).strip(),norm(g(ve,j)).strip()
            venue_ok = (not vi or not vj or vi==vj or vi in vj or vj in vi)
            if jac>=0.8 and venue_ok and g(en,i)==g(en,j):
                pairs.append(dict(j=round(jac,2),url=r['url'],d=r['d'],a=a,b=b,na=g(nm,i),nb=g(nm,j),va=g(ve,i),vb=g(ve,j)))
json.dump(pairs,open('/home/claude/batch/dup_pairs.json','w'),ensure_ascii=False,indent=0)
print('pairs',len(pairs))
for p in pairs: print(p['j'],'|',p['na'][:50],'<>',p['nb'][:50],'|',p['a'][:55],'<>',p['b'][:55])
