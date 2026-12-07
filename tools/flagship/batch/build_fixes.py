import json,re,sys,os
sys.path.insert(0,'/home/claude/batch'); from tldr_fix import fix as tfix
import ld_fix
cs=[l.strip().split('|') for f in ['batch/batch3_done.txt','batch/batch4_done.txt'] for l in open(f) if l.strip()]
COST={'ev-fort-myers-christmas-movies-with-santa-at-southern-fresh-farms':('$12 per person; children ages 3 and under are free',{'@type':'Offer','price':12}),
'ev-fort-myers-christmas-on-the-farm-at-mandm-farms':('Christmas on the Farm: 2 and under free; Christmas Movie Night on the Farm: $10 per person, 2 and under free',None),
'ev-jacksonville-breakfast-with-black-santa':('Adults $15; children 1 to 12 $10; babies under 1 free',{'@type':'AggregateOffer','lowPrice':10,'highPrice':15}),
'ev-jacksonville-celebrity-lane-christmas-cantata':('From $14.65',{'@type':'Offer','price':14.65}),
'ev-orlando-cookies-with-santa-with-the-tropfy-homes-group':('Free; professional photos $10',None),
'ev-raleigh-pancakes-and-pics-with-santa':('Kids $8 (breakfast, photo, games and crafts); adults $7, or $10 with a photo',{'@type':'AggregateOffer','lowPrice':7,'highPrice':10}),
'ev-san-jose-santa-village-at-flora-haven':('Free Santa village; workshops up to $125',None)}
out={}; summary=[]
for coll,city,st,name,c in cs:
    j=json.load(open(f'aud/{c}.json')); h=j['item']['body']; P=[]; L=[]
    P+= [list(p) for p in tfix(h)]
    for cid,(val,off) in COST.items():
        m=re.search(r'<section class="rtt-pe-ride" id="'+re.escape(cid)+r'"',h)
        if not m: continue
        blk=h[m.start():h.find('</section>',m.start())]
        g=re.search(r'title="Cost"[\s\S]*?(<span class="rtt-xc__v">[\s\S]*?)</li>',blk).group(1)
        P.append([g,f'<span class="rtt-xc__v">{val}</span>'])
        if off: L.append((cid,off))
    if c=='salt-lake-city-ut':
        P.append(['November 17, 2026 to Sunday, March 8, 2027.','November 17, 2026 to March 8, 2027, the rink&rsquo;s posted last day of public skate.'])
    u=re.search(r'<span>Updated <time datetime="[^"]*">[^<]*</time></span>',h)
    if u and 'December 3, 2026' not in u.group(0): P.append([u.group(0),'<span>Updated <time datetime="2026-12-03T15:00:00-08:00">December 3, 2026</time></span>'])
    vf=f'{c}/sections_voice.json'
    if os.path.exists(vf):
        o=json.load(open(f'{c}/sections.json')); n=json.load(open(vf))
        for k in ['lede','how','days','trains','break','calm','hist']:
            if o[k]!=n[k]: P.append([o[k],n[k]])
    OPS,log=ld_fix.fix(h,dict(L))
    P+=ld_fix.dangling(h)
    # voice sections go first so later pairs never touch them
    V=[p for p in P if any(p[0]==json.load(open(f'{c}/sections.json'))[k] for k in ['lede','how','days','trains','break','calm','hist'])]
    P=V+[p for p in P if p not in V]
    out[c]={'id':j['item']['id'],'pairs':P,'ops':OPS,'log':log}
    summary.append(f'{c}: {len(P)} pairs, ld log {len(log)}, voice={os.path.exists(vf)}')
json.dump(out,open('up/fixes_all.json','w'))
print('\n'.join(summary)); print(os.path.getsize('up/fixes_all.json')//1024,'KB')
