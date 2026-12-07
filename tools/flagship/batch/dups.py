import json,re,collections,unicodedata
d=json.load(open('/mnt/user-data/uploads/Documents/rtt-tmp/dup-candidates.json'))[0]['results']
STOP=set('the a an and of at in on with to for de la le les el los las du des der die das und von im am et y en a la 2026 annual christmas holiday holidays navidad noel weihnachten kerst natale natal santa'.split())
def norm(s): s=unicodedata.normalize('NFKD',s or '').encode('ascii','ignore').decode().lower(); return re.sub(r'[^a-z0-9 ]+',' ',s)
def toks(s,town=''):
    tw=set(norm(town).split())
    return {t for t in norm(s).split() if t not in STOP and t not in tw and len(t)>1 and not re.fullmatch(r'\d+(st|nd|rd|th)?',t)}
def sim(a,b):
    if not a or not b: return 0
    return len(a&b)/min(len(a),len(b))  # overlap coefficient
pairs=[]
for r in d:
    sl=r['slugs'].split(' || '); nm=r['names'].split(' || '); ve=(r['venues'] or '').split(' || '); tw=(r['towns'] or '').split(' || '); en=(r['ends'] or '').split(' || ')
    n=len(sl)
    for i in range(n):
        for j in range(i+1,n):
            ti,tj=toks(nm[i],tw[i] if i<len(tw) else ''),toks(nm[j],tw[j] if j<len(tw) else '')
            s=sim(ti,tj)
            vi=norm(ve[i] if i<len(ve) else '').strip(); vj=norm(ve[j] if j<len(ve) else '').strip()
            same_v = vi and vj and (vi==vj or vi in vj or vj in vi)
            same_end=(en[i] if i<len(en) else '')==(en[j] if j<len(en) else '')
            if s>=0.75 and (same_v or not vi or not vj) and same_end:
                pairs.append((s,r['url'],r['d'],sl[i],sl[j],nm[i],nm[j],ve[i] if i<len(ve) else '',ve[j] if j<len(ve) else ''))
json.dump(pairs,open('/home/claude/batch/dup_pairs.json','w'),ensure_ascii=False)
print('pairs',len(pairs))
import random; random.seed(3)
for p in random.sample(pairs,25): print(round(p[0],2),'|',p[5][:45],'<>',p[6][:45],'|',p[3][:45],'<>',p[4][:45])
