import os
D=os.path.dirname(os.path.abspath(__file__))
import json,re,collections,statistics as S
from html.parser import HTMLParser
pages=json.load(open(os.path.join(D,'pages.json')))
tr={t['page']:t for t in json.load(open(os.path.join(D,'..','trains.json')))['trains']}
class P(HTMLParser):
    def __init__(s): super().__init__(); s.skip=0; s.out=[]; s.inmain=0
    def handle_starttag(s,t,a):
        if t=='main': s.inmain=1
        if t in('script','style','svg','nav','template'): s.skip+=1
        if t in('p','li','h1','h2','h3','dt','dd','th','td','span','a','div','section'): s.out.append('\n')
    def handle_endtag(s,t):
        if t in('script','style','svg','nav','template'): s.skip-=1
        if t=='main': s.inmain=0
    def handle_data(s,d):
        if s.inmain and not s.skip: s.out.append(d)
def text(h):
    h=re.sub(r'<section class="rtt-nextup".*?</section>','',h,flags=re.S)
    p=P(); p.feed(h); return re.sub(r'[ \t]+',' ',''.join(p.out))
def words(s,norm=False):
    if norm: s=re.sub(r'\d[\d,.:]*','#',s); s=re.sub(r"\b[A-Z][\w'’&.-]*",'N',s)
    return re.findall(r"[a-z0-9#']+",s.lower())
def sh(w): return [' '.join(w[i:i+5]) for i in range(len(w)-4)]
T={u:text(h) for u,h in pages.items()}
abouts={u:' '.join(tr[u].get('about') or []) for u in T if u in tr}
res={}
for norm in (False,True):
    S_={u:sh(words(T[u],norm)) for u in T}
    cnt=collections.Counter(k for u in T for k in set(S_[u]))
    for u in T:
        s=S_[u]; res.setdefault(u,{})['tpl' if norm else 'raw']=round(100*sum(cnt[k]==1 for k in s)/max(1,len(s)))
        res[u]['w']=len(words(T[u]))
# share of each ride page's words that come from its about (which is also on the state guide)
for u in T:
    if u in abouts: res[u]['about_w']=len(words(abouts[u]))
def summ(kind):
    us=[u for u in T if (u.endswith('this-weekend'))==(kind=='weekend')]
    r=[res[u] for u in us]
    o={'n':len(us),'words_med':S.median(x['w'] for x in r),'raw_med':S.median(x['raw'] for x in r),'raw_under80':sum(x['raw']<80 for x in r),'tpl_med':S.median(x['tpl'] for x in r),'tpl_under80':sum(x['tpl']<80 for x in r)}
    if kind=='ride':
        o['about_words_med']=S.median(x['about_w'] for x in r); o['template_words_med']=S.median(x['w']-x['about_w'] for x in r)
        o['own_text_share_med']=round(100*S.median(x['about_w']/x['w'] for x in r))
    return o
print(json.dumps({'ride':summ('ride'),'weekend':summ('weekend')},indent=1))
json.dump({'res':res},open(os.path.join(D,'res.json'),'w'))
# most repeated lines across ride pages
lines=collections.Counter()
for u in T:
    if u.endswith('this-weekend'): continue
    for l in set(x.strip() for x in T[u].split('\n') if len(x.strip())>25):
        lines[re.sub(r'\d','#',l)]+=1
for l,n in lines.most_common(25): print(n,'|',l[:140])
