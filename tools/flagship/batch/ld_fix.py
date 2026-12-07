import json,re,html
TODAY='2026-12-04'
def rng(x):
    s=x[0]; e=x[3] if len(x)>3 and re.fullmatch(r'\d{4}-\d\d-\d\d',str(x[3] or '')) else s
    return s,e
def cardmap(h):
    M={}; names={}
    for m in re.finditer(r'<section class="rtt-pe-ride[^"]*" id="(ev-[^"]+)"[^>]*?data-cal="([^"]*)"',h):
        try: cal=json.loads(html.unescape(m.group(2)))
        except: continue
        R=[rng(x) for x in cal.get('d',[]) if x]
        if not R: continue
        info=(min(r[0] for r in R),max(r[1] for r in R),R)
        end=h.find('</section>',m.start()); blk=h[m.start():end]
        for i in [m.group(1)]+re.findall(r'<span id="(ev-[^"]+)" aria-hidden',blk): M[i[3:]]=info
        names[html.unescape(cal.get('n','')).strip().lower()]=info
    return M,names
def find(k,M):
    if k in M: return M[k],False
    mm=re.match(r'(.*)-(\d{8})(?:-\d+)?$',k)
    if mm:
        b=mm.group(1)
        for kk in M:
            if kk==b or kk.startswith(b[:38]) or b.startswith(kk[:38]): return M[kk],True
        return None,True
    for kk in M:
        if kk.startswith(k[:38]) or k.startswith(kk[:38]): return M[kk],False
    return None,False
def fix(h,offers):
    m=re.search(r'<script type="application/ld\+json">(\{[^<]*"BlogPosting"[\s\S]*?)</script>',h)
    old=m.group(1); j=json.loads(old); M,N=cardmap(h); log=[]; g2=[]; OPS=[]
    for x in j['@graph']:
        if x.get('@type')!='Event': g2.append(x); continue
        k=x['@id'].split('#event-')[-1]; info,series=find(k,M)
        if not info:
            nm=(x.get('alternateName') or '').strip().lower()
            info=N.get(nm); series=bool(re.search(r'-\d{8}(-\d+)?$',k))
            if not info and len(nm)>=10:
                hits=[v for n2,v in N.items() if nm in n2 or (len(n2)>=10 and n2 in nm)]
                if len(hits)==1: info=hits[0]
            if not info and nm:
                W=lambda t:set(w for w in re.findall(r"[a-z]+",t) if len(w)>3)
                a=W(nm); hits=[v for n2,v in N.items() if a and len(a&W(n2))>=max(2,0.6*max(len(a),len(W(n2))))]
                if len(hits)==1: info=hits[0]
        if not info: log.append('drop '+k); OPS.append(['drop',x['@id']]); continue
        if not series:
            s=(x.get('startDate') or '')[:10]; e=(x.get('endDate') or x.get('startDate') or '')[:10]
            if info[1]>e:
                tail=(x.get('endDate') or '')[10:]; x['endDate']=info[1]+tail; log.append(f'end {k[:40]} {e}->{info[1]}'); OPS.append(['set',x['@id'],'endDate',x['endDate']])
            if info[0]<s and info[0]>=TODAY:
                tail=(x.get('startDate') or '')[10:]; x['startDate']=info[0]+tail; log.append(f'start {k[:40]} {s}->{info[0]}'); OPS.append(['set',x['@id'],'startDate',x['startDate']])
        for cid,off in offers.items():
            if k==cid[3:] or (not series and k.startswith(cid[3:][:38])):
                o=dict(x.get('offers') or {}); o.update(off); o['priceCurrency']='USD'
                if off['@type']=='AggregateOffer': o.pop('price',None)
                else: o.pop('lowPrice',None); o.pop('highPrice',None)
                x['offers']=o; x['isAccessibleForFree']=False; log.append('offer '+k[:40]); OPS.append(['set',x['@id'],'offers',o]); OPS.append(['set',x['@id'],'isAccessibleForFree',False])
        g2.append(x)
    j['@graph']=g2
    for x in g2:
        if x.get('@type') in ('BlogPosting','Article'): x['dateModified']='2026-12-03T15:00:00-08:00'
    return OPS,log
def dangling(h):
    ids=set(re.findall(r'\bid="([^"]+)"',h)); P={}
    for m in re.finditer(r'<a [^>]*?href="#(ev-[^"]+)"[^>]*>((?:(?!</a>)[\s\S])*?)</a>',h):
        if m.group(1) not in ids: P[m.group(0)]=m.group(2)
    return [[a,b,h.count(a)] for a,b in P.items()]
