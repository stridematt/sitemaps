"""The gate: build.py stops here, before writing the load file, if anything below is wrong."""
import re,math,collections,os,json
BOX=dict(AL=(30.1,35.1,-88.6,-84.8),AK=(51,71.5,-180,-129),AZ=(31.3,37.1,-114.9,-109),AR=(33,36.6,-94.7,-89.6),CA=(32.5,42.1,-124.5,-114.1),CO=(36.9,41.1,-109.1,-102),CT=(40.9,42.1,-73.8,-71.7),DE=(38.4,39.9,-75.8,-75),DC=(38.7,39.0,-77.2,-76.9),FL=(24.4,31.1,-87.7,-79.9),GA=(30.3,35.1,-85.7,-80.8),HI=(18.8,22.4,-160.5,-154.7),ID=(41.9,49.1,-117.3,-111),IL=(36.9,42.6,-91.6,-87.4),IN=(37.7,41.8,-88.1,-84.7),IA=(40.3,43.6,-96.7,-90.1),KS=(36.9,40.1,-102.1,-94.5),KY=(36.4,39.2,-89.6,-81.9),LA=(28.9,33.1,-94.1,-88.8),ME=(42.9,47.5,-71.2,-66.9),MD=(37.8,39.8,-79.6,-75),MA=(41.2,42.9,-73.6,-69.9),MI=(41.6,48.4,-90.5,-82.3),MN=(43.4,49.5,-97.3,-89.4),MS=(30.1,35.1,-91.7,-88),MO=(35.9,40.7,-95.8,-89),MT=(44.3,49.1,-116.1,-104),NE=(39.9,43.1,-104.1,-95.3),NV=(34.9,42.1,-120.1,-114),NH=(42.6,45.4,-72.6,-70.6),NJ=(38.8,41.4,-75.6,-73.8),NM=(31.3,37.1,-109.1,-103),NY=(40.4,45.1,-79.8,-71.8),NC=(33.8,36.6,-84.4,-75.4),ND=(45.9,49.1,-104.1,-96.5),OH=(38.3,42.4,-84.9,-80.5),OK=(33.6,37.1,-103.1,-94.4),OR=(41.9,46.4,-124.7,-116.4),PA=(39.7,42.4,-80.6,-74.6),RI=(41.1,42.1,-71.9,-71.1),SC=(32,35.3,-83.4,-78.5),SD=(42.4,46,-104.1,-96.4),TN=(34.9,36.7,-90.4,-81.6),TX=(25.8,36.6,-106.7,-93.5),UT=(36.9,42.1,-114.1,-109),VT=(42.7,45.1,-73.5,-71.4),VA=(36.5,39.5,-83.7,-75.2),WA=(45.5,49.1,-124.9,-116.9),WV=(37.1,40.7,-82.7,-77.7),WI=(42.4,47.2,-92.9,-86.2),WY=(40.9,45.1,-111.1,-104))
ZIP=json.loads('{"AL":"35-36","AK":"99","AZ":"85-86","AR":"71-72","CA":"90-96","CO":"80-81","CT":"06","DE":"19","FL":"32-34","GA":"30-31,39","HI":"96","ID":"83","IL":"60-62","IN":"46-47","IA":"50-52","KS":"66-67","KY":"40-42","LA":"70-71","ME":"03-04","MD":"20-21","MA":"01-02,05","MI":"48-49","MN":"55-56","MS":"38-39","MO":"63-65","MT":"59","NE":"68-69","NV":"88-89","NH":"03","NJ":"07-08","NM":"87-88","NY":"06,10-14","NC":"27-28","ND":"58","OH":"43-45","OK":"73-74","OR":"97","PA":"15-19","RI":"02","SC":"29","SD":"57","TN":"37-38","TX":"75-79,88","UT":"84","VT":"05","VA":"20-24","WA":"98-99","WV":"24-26","WI":"53-54","WY":"82-83","DC":"20"}')
def zok(st,z): n=int(z[:2]); return any(int(a.split('-')[0])<=n<=int(a.split('-')[-1]) for a in ZIP[st].split(','))
def check(rows,feats,F,faqs,facts,near,evs,stale):
    P=[]; add=P.append; S={r['slug'] for r in rows}; V=collections.defaultdict(dict)
    for s,k,v,c,e,src in feats: V[s][k]=(v,c,e)
    # enough of everything: a broken download or a changed template must not empty the database
    for what,n,least in(('museums',len(rows),640),('features',len(feats),6500),('questions',len(faqs),12000),('facts',len(facts),4800),('with coordinates',sum(r['lat'] is not None for r in rows),630),('with a price',sum(r['price_adult'] is not None for r in rows),120),('with open days',sum(bool(r['open_days']) for r in rows),300),('verified',sum(r['verified'] for r in rows),120)):
        if n<least: add(f'only {n} {what}, expected at least {least}')
    if len(S)!=len(rows): add('duplicate slugs')
    for r in rows:
        s=r['slug']; st=r['state']
        if not r['name'] or st not in BOX: add(f'{s}: no name or unknown state {st}'); continue
        if (r['lat'] is None)!=(r['lng'] is None): add(f'{s}: half a coordinate')
        if r['lat'] is not None:
            a,b,c,d=BOX[st]
            if not(a-.05<=r['lat']<=b+.05 and c-.05<=r['lng']<=d+.05): add(f"{s}: pin {r['lat']},{r['lng']} is outside {st}")
        if r['zip'] and not(re.match(r'\d{5}(-\d{4})?$',r['zip']) and zok(st,r['zip'])): add(f"{s}: ZIP {r['zip']} does not fit {st}")
        if r['phone'] and len(re.sub(r'\D','',r['phone']).lstrip('1'))!=10: add(f"{s}: phone {r['phone']}")
        if r['website'] and not re.match(r'https?://[\w.-]+\.\w{2,}',r['website']): add(f"{s}: website {r['website']}")
        ad,ch,se=r['price_adult'],r['price_child'],r['price_senior']
        for n,x in(('adult',ad),('child',ch),('senior',se)):
            if x is not None and not 0<x<=400: add(f'{s}: {n} price {x}')
        if ad and ((ch or 0)>ad or (se or 0)>ad): add(f'{s}: child or senior price above adult')
        if ad and r['is_free']: add(f'{s}: free and has an adult price')
        if (ad or ch) and not r['price_for']: add(f'{s}: price without price_for')
        if r['free_under_age'] is not None and not 1<=r['free_under_age']<=19: add(f"{s}: free under {r['free_under_age']}")
        if r['age_min'] and r['age_max'] and r['age_min']>r['age_max']: add(f'{s}: ages reversed')
        if r['visit_min'] and r['visit_min']>r['visit_max']: add(f'{s}: visit length reversed')
        f=V[s]
        if r['status']=='closed' and any(F[k][0] in('ride','season','kids','visit') and v[0]!='no' for k,v in f.items()): add(f'{s}: closed but still offers something')
        if f.get('train_rides',('',))[0]=='no' and any(f.get(k,('',))[0]=='yes' for k in('steam_ride','santa_train')): add(f'{s}: no train rides, yet a steam ride or Santa train')
        if f.get('free_parking',('',))[0]=='yes' and f.get('parking',('',))[0]=='no': add(f'{s}: free parking but no parking')
        if f.get('santa_train',('',))[0]=='yes' and f.get('christmas_event',('',))[0]!='yes': add(f'{s}: Santa train without a Christmas event')
    seen=set()
    for s,k,v,c,e,src in feats:
        if s not in S or k not in F: add(f'feature for unknown museum or key: {s} {k}')
        if (s,k) in seen: add(f'{s}: {k} twice')
        seen.add((s,k))
        if v not in('yes','limited','no'): add(f'{s}: {k}={v}')
        if not e or len(e)<8: add(f'{s}: {k} has no evidence')
    for a,b,_ in near:
        if b not in S: add(f'{a}: nearby museum {b} does not exist')
    for s,n,a,b,*_ in evs:
        if a and b and b<a: add(f'{s}: {n} ends before it starts')
    for s,o,q,a in faqs:
        if not q or not a: add(f'{s}: empty question or answer {o}')
        if re.search(r'&(amp|nbsp|rsquo|#\d+);|<[a-z/]',q+a): add(f'{s}: code left in answer {o}')
    for x in stale: add('fixes.json entry matches nothing, remove or correct it: '+x)
    return P
