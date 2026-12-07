import json,re,html,glob,os,sys
def text(h):
    h=re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>|<svg[\s\S]*?</svg>',' ',h)
    h=re.sub(r'<[^>]+>',' ',h); h=html.unescape(h)
    return re.findall(r"[a-z0-9$']+",h.lower())
def grams(w,n=8): return set(' '.join(w[i:i+n]) for i in range(len(w)-n+1))
pages={}
for f in sorted(glob.glob('/home/claude/aud/*.json')):
    j=json.load(open(f)); pages[os.path.basename(f)[:-5]]=j['item']['body']
G={k:grams(text(v)) for k,v in pages.items()}
from collections import Counter
cnt=Counter(); [cnt.update(g) for g in G.values()]
res=[]
for k,g in G.items():
    shared=sum(1 for x in g if cnt[x]>1)
    res.append((k,len(g),round(100*(1-shared/len(g)),1)))
for r in sorted(res,key=lambda r:r[2]): print(*r)
json.dump({k:[x for x in G[k] if cnt[x]>1] for k in G},open('/home/claude/aud/shared.json','w'))
