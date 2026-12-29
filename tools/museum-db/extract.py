import re,json,html,collections,sys
from multiprocessing import Pool
from bs4 import BeautifulSoup
from feats import F
ws=lambda s:re.sub(r'\s+',' ',s or '').strip()
RX={k:(re.compile(v[3],re.I),re.compile(r'\b(?:'+v[4]+')',re.I) if v[4] else None) for k,v in F.items()}
RX['diesel_loco']=(re.compile(r'\b[Dd]iesels?\b|\b(GP|SD|SW|RS|FP|E)-?[0-9]{1,2}[A-Z]?\b'),RX['diesel_loco'][1])
RX['model_trains']=(re.compile(r'\b([Mm]odel ([Rr]ail\w*|[Tt]rains?)|(HO|O|N|G|S|Z)[- ]([Ss]cale|[Gg]auge)|[Tt]rain layouts?|[Gg]arden [Rr]ail\w*)\b'),RX['model_trains'][1])
NEG=re.compile(r"\b(no|not|never|without|nor|neither|cannot|none|rather than|instead of|except)\b|n[’']t\b",re.I)
PAST=re.compile(r"\b(used to|no longer|formerly offered|in past (years|seasons)|previously|paused|suspended|once (offered|ran|had|held|gave|carried|let)|until (19|20)\d\d|(ended|stopped|closed|ceased|retired) in|destroyed|demolished|was (torn|scrapped|sold)|were (torn|scrapped|sold)|does not currently|not currently|planned|hopes? to|plans? to|would|future)\b",re.I)
HEDGE=re.compile(r"\b(ask|check|call|confirm|contact|email)\b[^.]{0,40}\b(whether|if|about|before|for)\b|\bwhether\b|\bif you (need|want)\b|\bnot (posted|listed|mention|say|state|publish)\w*|\bdoes(n[’']t| not) (post|list|mention|say)",re.I)
HISTORY={'civil_war','wwii','black_history','native_chinese','transcontinental','harvey','casey_jones','mining','presidents','movies','circus','orphan','landmark','nrhp','depot','tunnel_bridge','narrow_gauge'}
NEAR=re.compile(r"\b(\d+|a few|few) (miles?|minutes?|blocks?|hours?|mi)\b[^.]{0,40}\b(away|north|south|east|west|northeast|northwest|southeast|southwest|down|up|drive|apart|from|in)\b|\bmiles (away|north|south|east|west)|\b(nearby|elsewhere|roundup|our guides?|our \w+ guide|see our|look at the|instead|neighboring|sister museum|pair (it|this|the)|also in town|for (an actual|a real|a longer) (train )?ride|closest|nearest|combine)\b",re.I)
PASTV=re.compile(r"\b(was|were|had|ran|carried|brought|visited|opened|began|became|served|pulled|used|stopped|gave|made|offered|took|worked|hauled|came|bought|donated|acquired|moved|arrived|passed)\b",re.I)
PRES=re.compile(r"\b(is|are|has|have|includes?|holds?|displays?|sits?|stands?|offers?|runs?|sells?|welcomes?|can|features?|keeps?|shows?|lets?|hosts?|operates?|carr(y|ies)|rides?|see|climb|stocks|houses|preserves|covers|allows?|accepts?|gets?|pulls?|leaves?|departs?|available|on display|today|now)\b",re.I)
NOOK={'train_rides','santa_train','halloween','easter','dogs','stroller','wheelchair','food','restrooms','parking','gift_shop','climb_aboard','reservation','photography','field_trips','picnic','model_trains','steam_ride','birthday','overnight','amtrak','rail_bikes','cab_ride','climate','thomas','fall_foliage'}
def norm(n): return re.sub(r'\s*\(.*?\)','',n).replace('’',"'").strip()
def variants(n):
    n=norm(n); v={n}; v.add(re.sub(r'^The ','',n)); v|={x.replace('&','and') for x in list(v)}; v|={x.replace(' and ',' & ') for x in list(v)}
    return {x for x in v if len(x)>6}
def sents(t): return [s.strip() for s in re.split(r'(?<=[.!?])\s+(?=[A-Z“"\'’0-9$])',t) if s.strip()]
def one(s):
    raw=open(f'../html/{s}.html').read(); hub=HUB.get(s,{})
    b=BeautifulSoup(raw,'lxml'); g=[]
    for x in b.select('script[type="application/ld+json"]'):
        try: j=json.loads(x.string or ''); g+=j.get('@graph',[j]) if isinstance(j,dict) else j
        except Exception: pass
    g=[n for n in g if isinstance(n,dict)]
    path='/museums/'+s
    cand=[n for n in g if (n.get('additionalProperty') or n.get('address')) and path in str(n.get('@id',''))+str(n.get('mainEntityOfPage',''))+str(n.get('subjectOf',''))]
    m=max(cand,key=lambda n:len(json.dumps(n)),default={})
    og=lambda p:(b.select_one(f'meta[property="{p}"]') or {}).get('content','')
    P=b.select('.rtt-post')
    kids=b.select_one('.rtt-kz') is not None
    vid=[n for n in g if n.get('@type')=='VideoObject']
    # equipment cards from the kids view, before it is removed
    cards=[ws(li.get_text(' | ',strip=True)) for li in b.select('.rtt-kz .kz-cards > li')]
    near=[(a.get('href','').split('/museums/')[-1].split('#')[0]) for a in b.select('.rtt-mp-near a[href*="/museums/"]')]
    for a in b.select('a.__cf_email__,.__cf_email__,a[href^="/cdn-cgi/l/email-protection"]'):
        e=a.get('data-cfemail') or (a.get('href','').split('#')[1] if '#' in a.get('href','') else '')
        try: k=int(e[:2],16); a.string=''.join(chr(int(e[i:i+2],16)^k) for i in range(2,len(e),2))
        except Exception: pass
    for x in b.select('script,style,svg,noscript,.rtt-kz,.rtt-sr,.rtt-mode'): x.decompose()
    for x in b.find_all(string=re.compile(r'opens in a new tab')): x.replace_with('')
    P=b.select('.rtt-post'); r={'slug':s,'url':path}
    h1=b.select_one('h1'); r['h1']=ws(h1.get_text(' ')) if h1 else ''
    r['name']=html.unescape(m.get('name') or hub.get('n') or (P and ws((P[0].select('.rtt-mp-crumb li') or [h1])[-1].get_text())) or '')
    alt=m.get('alternateName') or []; r['alt']=[alt] if isinstance(alt,str) else alt
    cr=[ws(x.get_text(' ')).strip('/ ') for x in b.select('.rtt-mp-crumb li')]
    r['crumb']=cr
    ad=m.get('address') or {}; ad=ad[0] if isinstance(ad,list) else ad
    r['street']=ad.get('streetAddress','') if isinstance(ad,dict) else ''; r['town']=hub.get('c') or (ad.get('addressLocality') if isinstance(ad,dict) else '') or ''
    r['state']=hub.get('s') or (ad.get('addressRegion') if isinstance(ad,dict) else '') or ''; r['zip']=ad.get('postalCode','') if isinstance(ad,dict) else ''
    geo=m.get('geo') or {}; r['lat']=geo.get('latitude') or hub.get('la'); r['lng']=geo.get('longitude') or hub.get('lo')
    r['geo_src']='page' if geo.get('latitude') else ('hub' if hub.get('la') else '')
    r['phone']=m.get('telephone') if isinstance(m.get('telephone'),str) else (m.get('telephone') or [''])[0]
    r['image']=og('og:image'); r['desc']=ws((b.select_one('meta[name="description"]') or {}).get('content',''))
    r['type']=hub.get('t',''); r['tags']=hub.get('g',''); r['kids_guide']=int(kids); r['videos']=len({v.get('embedUrl') for v in vid if path in json.dumps(v)})
    # glance rows
    facts=collections.OrderedDict()
    for gl in b.select('.rtt-post .rtt-route-facts, .rtt-post .rtt-mp-glance'):
        for dt in gl.select('dt'):
            dd=dt.find_next_sibling('dd')
            if dd: facts.setdefault(ws(dt.get_text(' ')),ws(dd.get_text(' ')))
    for a in m.get('additionalProperty') or []:
        if isinstance(a,dict) and a.get('value') is not None: facts.setdefault(a.get('name'),ws(str(a['value'])))
    r['facts']=facts
    r['email']='';r['website']=''; r['social']=[]
    for li in b.select('.rtt-mp-contact__list li'):
        t=ws(li.get_text(' '))
        if t.startswith('Email') and not r['email']:
            e=re.search(r'[\w.+-]+@[\w.-]+\.\w+',t); r['email']=e[0] if e else ''
        if t.startswith('Website') and li.a: r['website']=li.a.get('href','')
        if t.startswith('Phone') and not r['phone']: r['phone']=t[5:].strip()
        if t.startswith('Address') and not r['street']: r['address_text']=t[7:].strip()
    sa=m.get('sameAs') or []; sa=[sa] if isinstance(sa,str) else sa
    r['social']=[u for u in sa if re.search(r'facebook|instagram|youtube|tiktok|x\.com|twitter|wikipedia|flickr|pinterest|threads',u)]
    if not r['website']: r['website']=next((u for u in sa if u not in r['social']),'')
    ck=ws(' '.join(x.get_text(' ') for x in b.select('.rtt-mp-checked'))); mm=re.search(r'checked ([A-Z]\w+ \d+, \d{4})',ck); r['checked']=mm[1] if mm else ''
    r['badge']=ws(' '.join(x.get_text(' ') for x in b.select('.rtt-mu-badges')[:1]))
    r['lede']=ws(' '.join(x.get_text(' ') for x in b.select('.rtt-post__lede')[:1]))
    r['highlights']=[ws(x.get_text(' ')) for x in b.select('.rtt-mp-hl li')]
    r['unique']=ws(' '.join(x.get_text(' ') for x in b.select('.rtt-mp-unique')[:1]))
    r['dontmiss']=[ws(x.get_text(' ')) for x in b.select('.rtt-mp-dm__list > li')]
    r['tips']=[ws(x.get_text(' ')) for x in b.select('.rtt-mp-tips > li')]
    r['cards']=cards; r['near']=near
    r['verified']=int(any('reviewed and approved by' in ws(x.get_text(' ')).lower() for x in b.select('.rtt-post h2,.rtt-post h3')))
    faq=[]
    for n in g:
        if n.get('@type')=='FAQPage' and path in str(n.get('@id',''))+str(n.get('url','')):
            for q in n.get('mainEntity') or []:
                faq.append([ws(html.unescape(re.sub('<[^>]+>','',q.get('name','')))),ws(html.unescape(re.sub('<[^>]+>','',(q.get('acceptedAnswer') or {}).get('text',''))))])
    r['faq']=faq
    ev=[]
    for n in g:
        if 'Event' in str(n.get('@type')) :
            o=n.get('offers') or {}; o=o[0] if isinstance(o,list) and o else o; o=o if isinstance(o,dict) else {}
            ev.append(dict(name=html.unescape(n.get('name','')),start=str(n.get('startDate',''))[:25],end=str(n.get('endDate',''))[:25],url=n.get('url',''),low=o.get('lowPrice') or o.get('price'),high=o.get('highPrice') or o.get('price'),desc=ws(n.get('description',''))[:300]))
    r['events']=ev
    tr=[]
    for n in g:
        if n.get('@type')=='TouristTrip':
            o=n.get('offers') or {}; o=o[0] if isinstance(o,list) and o else o; o=o if isinstance(o,dict) else {}
            tr.append(dict(name=html.unescape(n.get('name','')),desc=ws(n.get('description',''))[:400],low=o.get('lowPrice') or o.get('price'),high=o.get('highPrice') or o.get('price')))
    r['rides']=tr
    # body: this museum's own sections, without neighbours, link lists and sources
    secs=[]
    for p in P:
        for x in p.select('.rtt-mp-near,.rtt-mp-more,.rtt-mu-src,.rtt-mp-claim,.rtt-post__faq,.rtt-xl,.rtt-mp-row,nav,.rtt-mp-contact,.rtt-mu-pass'): x.extract()
        for sec in p.select('.rtt-mp-sec'):
            h=sec.select_one('h2'); hd=ws(h.get_text(' ')) if h else ''
            nb=[a for a in sec.select('a[href*="/museums/"]') if s not in a['href']]
            if h: h.extract()
            for a in nb:
                par=a.find_parent(['p','li']) 
                if par and par.name: par.extract()
            secs.append([hd,ws(sec.get_text(' '))])
    r['sections']=secs
    # features
    feats={}
    def put(k,v,e,src,w):
        c=feats.get(k)
        if not c or w>c[3]+(0 if c[2] in('section','faq') and src not in('section','faq') else 0) or (c[3]<=1 and c[2] in('section','faq') and src not in('section','faq')): feats[k]=[v,e[:300],src,w]
    amen=[a.get('name') for a in m.get('amenityFeature') or [] if isinstance(a,dict) and a.get('value') not in(False,'False','false')]
    AM={'Train rides':'train_rides','Model railroad layouts':'model_trains','Trolley or streetcar rides':'trolley_ride','Hands-on exhibits for kids':'hands_on','Gift shop':'gift_shop','Free parking':'free_parking','Parking':'parking','Wheelchair lift':'wheelchair_lift'}
    r['amenities']=amen
    for a in amen:
        if a in AM: put(AM[a],'yes','Listed on the page: '+a,'schema',3)
        if a and 'Gift shop' in a: put('gift_shop','yes','Listed on the page: '+a,'schema',3)
    own=variants(r['name'])|variants(cr[-1] if cr else '')|variants(hub.get('n',''))
    nm=ws(r['name']); core=re.sub(r"(,.*| at .*| of .*)$",'',norm(nm)); own|=variants(core)
    ownrx=re.compile('|'.join(re.escape(x) for x in sorted(own,key=len,reverse=True)) or 'zzzz',re.I)
    clean=lambda t:ownrx.sub('MUSEUM',t.replace('’',"'"))
    others=lambda t:any(o not in own for o in OTH.findall(t.replace('’',"'")))
    r['_dbg']=0
    c_schema=lambda k:k in feats and feats[k][2]=='schema'
    for q,a in faq:
        first=re.match(r'(yes|no)\b',a,re.I)
        if not first: continue
        s0=sents(a)[0] if sents(a) else ''; s1=' '.join(sents(a)[:2]); v=first[1].lower(); qc=clean(q)
        if re.match(r'(did|was|were|why|what)\b',q,re.I) or HEDGE.search(s1) or re.search(r'\b(near|another|other|else|exhibits from|nearby|instead)\b',q,re.I): continue
        if v=='no' and re.search(r'\b(still|free|cost|extra|only|same|own|included)\b',q,re.I): continue
        if v=='yes' and (re.search(r'no longer|has ended|not currently',s1,re.I)): continue
        for kk,(rs,rq) in RX.items():
            if not rq or not rq.search(qc): continue
            # one question answers one thing: "Can dogs ride the train? No." says nothing about train rides
            if kk!='dogs' and re.search(r'\b(dogs?|pets?)\b',q,re.I): continue
            if kk not in('stroller','food','restrooms') and re.search(r'\b(strollers?|bring food|refund\w*|sold out|weather)\b',q,re.I): continue
            if v=='no':
                if kk in('train_rides','trolley_ride') and c_schema(kk): continue
                if kk=='santa_train' and re.search(r'polar express|\bleft\b|refund',q,re.I): continue
                if kk=='halloween' and re.search(r'patch|stop at',q,re.I): continue
                if kk in('parking','photography') and re.search(r'posted|listed|online',s0): continue
                if kk=='food' and re.search(r'\bbring\b',q,re.I): continue
            if v=='no' and kk not in NOOK: continue
            if v=='no' and re.search(r'advance|reserv|need|have to|must',q,re.I) and kk!='reservation': continue
            if v=='no' and re.search(r'\bbut\b|except',s0) : continue
            put(kk,v,q+' '+s1,'faq',5)
    pool=[('lede',r['lede']),('unique',r['unique'])]+[('glance',f'{k}: {v}.') for k,v in facts.items()]+[('highlight',x+'.') for x in r['highlights']]+[('dontmiss',x) for x in r['dontmiss']]+[('tip',x) for x in r['tips']]+[('section',x[1]) for x in secs]+[('faq',a) for q,a in faq]
    for src,t in pool:
        for st in sents(t):
            if NEAR.search(st) or others(st): continue
            st0=st; st=clean(st)
            if src in('section','faq') and (not PRES.search(st) or PASTV.search(st)): weak=True
            else: weak=False
            hist=PAST.search(st); hed=HEDGE.search(st)
            for k,(rs,rq) in RX.items():
                mt=rs.search(st)
                if not mt: continue
                if k in HISTORY: 
                    if not NEG.search(st[max(0,mt.start()-25):mt.end()+10]): put(k,'yes',st0,src,1)
                    continue
                if hist or hed or weak: continue
                if F[k][0]=='season' and re.search(r'\bclosed\b',st,re.I): continue
                win=st[max(0,mt.start()-45):mt.end()+35]
                if NEG.search(win): continue
                put(k,'yes',st0,src,1.5 if src in('glance','tip') else 1)
    r['feats']={k:v[:3]+[1 if (v[2] in('schema','glance','highlight','dontmiss','lede','unique','tip') or v[3]>=5) else 0] for k,v in feats.items()}
    return r
HUB={x['i']:x for x in json.load(open('hub.json'))}
_a=set()
for _x in HUB.values(): _a|=variants(_x['n'])
_a={x for x in _a if len(x.split())>1}
OTH=re.compile(r'\b(?:'+'|'.join(re.escape(x) for x in sorted(_a,key=len,reverse=True))+r')\b')
if __name__=='__main__':
    S=open('slugs.txt').read().split()
    with Pool() as p: R=p.map(one,S,chunksize=8)
    json.dump(R,open('raw.json','w'),ensure_ascii=False)
    n=len(R); print(n)
    for k in ('name','street','town','state','zip','lat','phone','email','website','image','checked','lede','highlights','dontmiss','tips','faq','events','rides','verified','kids_guide','cards','type','sections','facts','near'): print(k,sum(1 for r in R if r.get(k)),end='; ')
    print('\nfaq',sum(len(r['faq']) for r in R),'events',sum(len(r['events']) for r in R),'rides',sum(len(r['rides']) for r in R),'facts',sum(len(r['facts']) for r in R),'feats',sum(len(r['feats']) for r in R))
    C=collections.Counter((k,v[0]) for r in R for k,v in r['feats'].items())
    print({k:(C[(k,'yes')],C[(k,'no')]) for k in F})
