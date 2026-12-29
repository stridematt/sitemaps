import re,json,collections,math,sqlite3
from feats import F
from extract import variants,PAST
_raw=open('raw.json').read()
_raw=re.sub(r'[\w.+-]+@[\w-]+(?:\.[\w-]+)+',"the address on the museum's page",_raw)   # no email addresses in the database
R=json.loads(_raw); HUB={x['i']:x for x in json.load(open('hub.json'))}
ST=dict(zip("AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY DC".split(),"Alabama,Alaska,Arizona,Arkansas,California,Colorado,Connecticut,Delaware,Florida,Georgia,Hawaii,Idaho,Illinois,Indiana,Iowa,Kansas,Kentucky,Louisiana,Maine,Maryland,Massachusetts,Michigan,Minnesota,Mississippi,Missouri,Montana,Nebraska,Nevada,New Hampshire,New Jersey,New Mexico,New York,North Carolina,North Dakota,Ohio,Oklahoma,Oregon,Pennsylvania,Rhode Island,South Carolina,South Dakota,Tennessee,Texas,Utah,Vermont,Virginia,Washington,West Virginia,Wisconsin,Wyoming,Washington DC".split(',')))
NS={v:k for k,v in ST.items()}; NS['Washington, D.C.']=NS['District of Columbia']='DC'
D=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']; dn=r'(Mon|Tues?|Wed(?:nes)?|Thu(?:rs)?|Fri|Sat(?:ur)?|Sun)(?:day)?s?\b'
MO='January February March April May June July August September October November December'.split()
def di(x): return D.index(x[:3])
def days(h):
    if not h or re.match(r'(not posted|posted|no public|no regular|no longer|not applicable|scheduled|seasonal[,;]|closed for|select|no )',h,re.I): return None
    h0=re.split(r';\s*(?=closed|phone|office)|\bclosed\b|\bphone line\b|\btours? by appointment',h,flags=re.I)[0]
    s=set()
    if re.search(r'\b(daily|every day|seven days|7 days|365 days|open all day|dawn to dusk|24 hours)\b',h0,re.I): s=set(range(7))
    for a,b in re.findall(dn+r'\s*(?:to|through|thru|-|–)\s*'+dn,h0):
        i,j=di(a),di(b); s|={(i+k)%7 for k in range((j-i)%7+1)}
    for a in re.findall(dn,h0): s.add(di(a))
    if re.search(r'\bweekends?\b',h0,re.I): s|={5,6}
    if re.search(r'\bweekdays\b',h0,re.I): s|={0,1,2,3,4}
    return s or None
def months(h):
    if not h: return None
    if re.search(r'year[- ]round|365 days',h,re.I): return set(range(12))
    m=re.search(r'\b('+'|'.join(MO)+r')\b(?: \d+)?(?:, \d{4})?\s*(?:to|through|-|–)\s*(?:early |mid-?|late )?('+'|'.join(MO)+r')\b',h)
    if m and not re.search(r';.*\b(to|through)\b.*('+'|'.join(MO)+')',h):
        i,j=MO.index(m[1]),MO.index(m[2]); return {(i+k)%12 for k in range((j-i)%12+1)}
    if re.search(r'memorial day (weekend )?(to|through) labor day',h,re.I): return {4,5,6,7,8}
    return None
def money(a):
    o=dict(adult=None,child=None,senior=None,free=None,under=None,donation=0)
    if not a: return o
    if re.match(r'free\b(?! for)',a,re.I) and not re.search(r'train|ride|trolley[^.;]*\$|\$\d+ (?!suggested)',a) : o['free']=1
    elif re.match(r'(the )?(depot |museum |grounds |general )?(museum |admission |entry )?(is )?free\b',a,re.I) and '$' not in a: o['free']=1
    if re.search(r'donation',a,re.I): o['donation']=1
    if re.search(r'suggested donation',a,re.I) and not o['free']: return o
    first=re.split(r'\. (?=[A-Z])',a)[0]
    first=re.sub(r'\((?:[^)$]*)\)',lambda m:m[0].replace(',',' ').replace(';',' '),first)
    seg=[x for x in first.split(';') if '$' in x]
    LAB=[('adult',r'\b(adults?|general|per person|a person|each|ages 1[2-9] (and|&) (up|older)|1[2-9] (and|&) (up|older))\b'),('senior',r'\bseniors?\b|\b6\d\+'),('child',r'\b(child(ren)?|kids?|youth|ages? \d+ (to|through) (1\d|[4-9])(?:th)?)\b')]
    if seg:
        pf=bool(re.search(r'^[^$]*\$\d+(\.\d\d)? (for )?(per |a )?(adults?|ages|seniors?|child|kids|general|person)',seg[0],re.I)) and not re.search(r'\b(adults?|seniors?|child\w*|kids)\b[^$]*\$',seg[0].split('$')[0]+'$',re.I)
        for sg in ([first] if not re.search(r'\b(ride|combo|train|museum and|trolley)\b.*;',first) and len(seg)>1 else seg[:1]):
            sg=sg.replace(';',',')
            if pf: parts=[(m[1],m[2]) for m in re.finditer(r'\$(\d+(?:\.\d\d)?)([^$]*)',sg)]
            else: parts=[(m[2],m[1]) for m in re.finditer(r'([^$]*)\$(\d+(?:\.\d\d)?)',sg)]
            for pr,lab in parts:
                if re.search(r'\b(off|extra|per hour|fee|pass|family|group|season|deposit|only)\b',lab.split(',')[-1 if not pf else 0],re.I): continue
                lb=re.sub(r'under \d+ free|\d+ and under free|[^,]*\bfree\b[^,]*','',lab)
                for k,rx in LAB:
                    if o[k] is None and re.search(rx,lb,re.I): o[k]=float(pr); break
        if not pf and o['adult'] and not o['senior']:
            m=re.search(r'\bseniors?\b[^$;]{0,70}\$(\d+(?:\.\d\d)?)',first,re.I)
            if m: o['senior']=float(m[1])
    m=re.search(r'\bunder (\d+)[^$;]{0,34}\bfree\b',a,re.I); n=re.search(r'\b(\d+) (?:and|or|&) under\b[^$;]{0,34}\bfree\b|\bfree\b[^$;,]{0,24}?\b(\d+) (?:and|or) under\b',a,re.I); m2=re.search(r'\bfree (?:for )?(?:ages |kids |children )?under (\d+)',a,re.I)
    if n: o['under']=int(n[1] or n[2])+1
    elif m or m2: o['under']=int((m or m2)[1])
    if o['under'] and o['under']>19: o['under']=None
    if o['adult'] and o['free']: o['free']=None
    if o['senior'] and o['adult'] and o['senior']>o['adult']: o['senior']=None
    if o['adult'] and o['child'] and o['child']>o['adult']: o['child']=None
    return o
W=dict(half=.5,one=1,two=2,three=3,an=1,a=1)
def mins(p):
    if not p: return None,None
    p=p.lower().replace('½','.5'); 
    if re.search(r'full day|all day|whole day',p): return 240,480
    if re.search(r'half (a |an )?day',p): return 180,300
    if 'half an hour to an hour' in p: return 30,60
    v=[]
    for m in re.finditer(r'(\d+(?:\.\d+)?|\bone|\btwo|\bthree|\ban?|half an?)(?:\s*(?:to|-|–|or)\s*(\d+(?:\.\d+)?|an?|two|three))?\s*(minutes?|mins?|hours?|hrs?)',p):
        u=60 if m[3][0]=='h' else 1
        for g in(m[1],m[2]):
            if g: v.append((.5 if g.startswith('half') else W.get(g) if g in W else float(g))*u)
    if not v: return None,None
    if p.startswith('under'): return 15,int(max(v))
    return int(min(v)),int(max(v[:4]))
def ages(b):
    if not b: return None,None
    b=b.lower(); lo=hi=None
    if re.search(r'all ages|any age|toddler|preschool',b): lo=1 if 'toddler' in b or 'all' in b or 'any' in b else 3
    m=re.search(r'(\d+) (?:to|through|-) (\d+)',b); n=re.search(r'(\d+) and (?:up|older)|(\d+)\+',b)
    if m: lo=lo or int(m[1]); hi=int(m[2])
    elif n: lo=lo or int(n[1] or n[2]); hi=99
    m=re.search(r'to (?:about )?(?:age )?(\d+)\b',b)
    if m and not hi: hi=int(m[1])
    if 'school-age' in b or 'school age' in b: lo=lo or 5; hi=hi or 12
    if re.search(r'all ages|any age',b): hi=99
    if re.match(r'older kids|teens',b): lo=lo or 8; hi=hi or 17
    return lo,hi
BUILD={'Baldwin':r'\bBaldwin\b(?! (City|County))','Alco (American Locomotive Company)':r'\b(ALCO|Alco|ALCo|American Locomotive (Company|Works))\b','Lima':r'\bLima(?= (Locomotive|Berkshire|Shay|built|in|\w+ works)|[- ]built)','EMD / Electro-Motive':r'\b(EMD|Electro-Motive)\b','General Electric':r'\b(General Electric|GE \d\d)','Porter':r'\b(H\.? ?K\.? Porter|Porter (?=\d|locomotive|0-))','Whitcomb':r'\bWhitcomb\b','Plymouth':r'\bPlymouth (?=locomotive|diesel|switcher|gas|\d|Locomotive)','Fairbanks-Morse':r'\bFairbanks[- ]Morse\b','Davenport':r'\bDavenport (?=locomotive|Locomotive|switcher|0-|\d)','Vulcan':r'\bVulcan (?=Iron|locomotive|0-|\d)','Pullman':r'\bPullman\b(?! (porter|Porter|National|State|, W))','Budd':r'\bBudd\b','St. Louis Car Company':r'\bSt\. Louis Car (Company|Co)','J.G. Brill':r'\bBrill\b','American Car and Foundry':r'\b(American Car (and|&) Foundry|ACF)\b','Montreal Locomotive Works':r'\bMontreal Locomotive|\bMLW\b','Crown Metal Products':r'\bCrown Metal','Chance Rides':r'\bChance (Rides|C\.? ?P)|C\.P\. Huntington','Cincinnati Car Company':r'\bCincinnati Car (Company|Co)','Juniata Shops':r'\bJuniata\b','Climax':r'\bClimax\b','Heisler':r'\bHeisler\b','Shay':r'\bShay\b'}
RR={'Pennsylvania Railroad':r'\b(Pennsylvania Railroad|PRR)\b','New York Central':r'\bNew York Central\b','Baltimore and Ohio':r'\b(Baltimore (and|&) Ohio|B&O)\b','Chesapeake and Ohio':r'\b(Chesapeake (and|&) Ohio|C&O)\b','Norfolk and Western':r'\b(Norfolk (and|&) Western|N&W)\b','Southern Railway':r'\bSouthern Railway\b','Southern Pacific':r'\bSouthern Pacific\b','Union Pacific':r'\bUnion Pacific\b','Santa Fe':r'\b(Atchison, Topeka (and|&) Santa Fe|AT&SF|Santa Fe (Rail\w+|depot|station|line|steam|locomotive|caboose|No\.))','Burlington (CB&Q)':r'\b(CB&Q|Chicago, Burlington (and|&) Quincy|Burlington (Route|Zephyr|Northern))','Great Northern':r'\bGreat Northern\b','Northern Pacific':r'\bNorthern Pacific\b','Milwaukee Road':r'\bMilwaukee Road\b','Rock Island':r'\bRock Island (Line|Railroad|depot|Lines|Depot)|Chicago, Rock Island','Illinois Central':r'\bIllinois Central\b','Louisville and Nashville':r'\b(Louisville (and|&) Nashville|L&N)\b','Nickel Plate Road':r'\bNickel Plate\b','Erie Lackawanna':r'\bErie[- ]Lackawanna\b','Lackawanna':r'\b(Delaware, Lackawanna|DL&W|Lackawanna Railroad)','Lehigh Valley':r'\bLehigh Valley (Railroad|RR|depot|station|line|No)','Reading Railroad':r'\bReading (Railroad|Company|Lines|Railway)\b','Boston and Maine':r'\b(Boston (and|&) Maine|B&M)\b','Maine Central':r'\bMaine Central\b','New Haven Railroad':r'\bNew Haven Railroad\b|New York, New Haven','Delaware and Hudson':r'\b(Delaware (and|&) Hudson|D&H)\b','Western Maryland':r'\bWestern Maryland\b','Atlantic Coast Line':r'\bAtlantic Coast Line\b','Seaboard Air Line':r'\bSeaboard (Air|Coast)\b','Florida East Coast':r'\bFlorida East Coast\b','Missouri Pacific':r'\bMissouri Pacific\b','Katy (MKT)':r'\b(Missouri[-, ]+Kansas[- ]+(and |& )?Texas|MKT|Katy (Railroad|Depot|depot|line|caboose))','Frisco':r'\b(Frisco (Rail\w+|Line|Depot|depot|steam|caboose|No)|St\. Louis[- ]+San Francisco)','Cotton Belt':r'\bCotton Belt\b','Kansas City Southern':r'\bKansas City Southern\b','Texas and Pacific':r'\bTexas (and|&) Pacific\b','Denver and Rio Grande':r'\b(Denver (and|&) Rio Grande|D&RG\w*|Rio Grande (Western|narrow|Railroad))','Western Pacific':r'\bWestern Pacific\b','Central Pacific':r'\bCentral Pacific\b','Soo Line':r'\bSoo Line\b','Chicago and North Western':r'\bChicago (and|&) North ?Western\b|C&NW','Amtrak':r'\bAmtrak\b','Conrail':r'\bConrail\b','Rutland':r'\bRutland Rail','Central of Georgia':r'\bCentral of Georgia\b','Central Vermont':r'\bCentral Vermont\b','Alaska Railroad':r'\bAlaska Railroad\b','Grand Trunk':r'\bGrand Trunk\b','Pere Marquette':r'\bPere Marquette\b','Wabash':r'\bWabash (Rail\w+|depot|station|No|caboose)','Monon':r'\bMonon\b','Long Island Rail Road':r'\bLong Island Rail ?[Rr]oad\b|LIRR','Pacific Electric':r'\bPacific Electric\b','Jersey Central':r'\b(Jersey Central|Central Railroad of New Jersey|CNJ)\b','Clinchfield':r'\bClinchfield\b','Spokane, Portland and Seattle':r'\bSP&S\b|Spokane, Portland'}
WN={'2-6-0':'Mogul','2-8-0':'Consolidation','2-8-2':'Mikado','4-4-0':'American','4-6-0':'Ten-Wheeler','4-6-2':'Pacific','4-8-4':'Northern','4-8-2':'Mountain','4-6-4':'Hudson','2-8-4':'Berkshire','2-6-6-2':'Mallet','4-8-8-4':'Big Boy','4-6-6-4':'Challenger','2-6-2':'Prairie','2-10-0':'Decapod','2-10-2':'Santa Fe','0-4-0':'switcher','0-6-0':'switcher','4-4-2':'Atlantic','2-10-4':'Texas','2-6-6-6':'Allegheny'}
REG={'New England':'CT ME MA NH RI VT','Mid-Atlantic':'NY NJ PA DE MD DC','Southeast':'VA WV NC SC GA FL KY TN AL MS','Midwest':'OH MI IN IL WI MN IA MO','Great Plains':'ND SD NE KS OK','Southwest':'TX NM AZ','Rocky Mountains':'CO UT WY MT ID NV','West Coast':'CA OR WA','Alaska and Hawaii':'AK HI'}
rg={s:k for k,v in REG.items() for s in v.split()}
CITY={}
_g=json.loads(re.search(r'id="rtt-mh-data"[^>]*>(.*?)</script>',open('hub.html').read(),re.S)[1])['g']
for _s,_v in _g.items():
    for _c in _v.split('~'):
        _p=_c.split(',')
        if len(_p)>=3: CITY[(_s,_p[0].lower())]=(int(_p[1])/100,int(_p[2])/100)
def grade(k,v,e):
    x=e.lower()
    if v!='yes': return v
    if k=='dogs':
        core=re.sub(r'(ada )?service (dogs?|animals?)','SVC',x)
        if (re.search(r'only (trained |task-trained )?svc',core,re.I) and not re.search(r'(pets|dogs)[^.]{0,40}(can|may|are) (ride|welcome|allowed)',core)) or 'only in the parking' in core or not re.search(r'\b(dogs?|pets?|pup)\b',core) or re.search(r'not allow pets|other animals are not',core): return 'no'
        if re.search(r'outdoor cars?|open[- ]air|open car|on regular (trains|trips)|non-event|with limits|certain|on the (forest|grounds)|not on the',core): return 'limited'
    if k=='stroller':
        if re.search(r'leave (the|your|the big) stroller|stroller and car seat in the car|strollers? (and car seats )?(stays?|go to)|stay (off|home|at the|in the)|none are allowed|discouraged|hard going|can be hard|carrier may be easier|are stored at|park (your |the )?strollers?|only as far',x): return 'no'
        if re.search(r'fold|gravel|sturdy|jogging|smaller strollers|bumpy|steps|narrow|large strollers|compact|stairs|farm ground|call|confirm|ask|if you have',x): return 'limited'
    if k=='wheelchair':
        if re.search(r'\bno wheelchairs?\b|cannot fit|not (wheelchair )?accessible\b(?!.*\bis accessible)',x) and not re.search(r'street level|station (building )?is|platform',x): return 'no'
        if re.search(r'\bonly\b|cannot|\bnot\b|except|\bsome (cars|trips|trains|areas|exhibits|wheelchairs|buildings)|notice|reserv|by phone|call|steps|stairs|ahead|restoration|narrow|under \d+ inches|most|partial|help from|first floor|platform',x): return 'limited'
    return v
def acro(n):
    w=[x for x in re.findall(r"[A-Za-z]+",n) if x.lower() not in('the','of','and','at','a','in','for')]; return ''.join(x[0] for x in w).upper()
import os
FIX={}; STALE=[]
for _k,_d in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'fixes.json'))).items():
    if _k[0]=='_' or _k in('fields','aliases'): continue
    for _v,_l in _d.items():
        for _p in _l:
            _m=[r['slug'] for r in R if r['slug'].startswith(_p) and _k in r['feats']]
            if not _m: STALE.append(_k+' '+_p)
            for _s in _m: FIX[(_s,_k)]=None if _v=='null' else _v
FIELD={}
for _p,_f in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'fixes.json')))['fields'].items():
    _m=[r['slug'] for r in R if r['slug'].startswith(_p)]
    if len(_m)!=1: print('field fix matches',len(_m),_p)
    for _s in _m: FIELD[_s]=_f
OTHER=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'fixes.json')))['aliases']
for _p in OTHER:
    if sum(r['slug'].startswith(_p) for r in R)!=1: STALE.append('alias '+_p)
rows=[];terms=[];feats=[];facts=[];faqs=[];evs=[];rides=[];things=[];alias=[];near=[];fts=[]; rep=collections.Counter()
for r in R:
    s=r['slug']; f=r['facts']; cr=r['crumb']; h=HUB.get(s,{})
    st=r['state']; st=NS.get(st,st)
    if st not in ST: st=NS.get(cr[1] if len(cr)>1 else '','') ; 
    crst=NS.get(cr[1],'') if len(cr)>1 else ''
    if crst and crst!=st: rep['state differs from breadcrumb: '+s+f' {st}/{crst}']+=1
    town=r['town'] or (cr[2] if len(cr)>3 else '')
    FIXP={'southern-pacific-4449-portland-california':('Portland','OR'),'lehigh-valley-railroad-historical-society-shortsville-pennsylvania':('Shortsville','NY')}
    if s in FIXP: town,st=FIXP[s]
    if re.match(r'(statewide|archive in|northern |central )',town,re.I): town=None
    if 'state' in FIELD.get(s,{}): st=FIELD[s]['state']
    fact=lambda *ks:next((f[k] for k in ks if f.get(k)),None)
    H=fact('Hours','Hours as posted','Museum hours'); A=fact('Admission','Admission as posted','Museum admission','Adult admission'); 
    d=days(H); mo=months(H); p=money(A); lo,hi=mins(fact('Plan for','Time to plan','Time to allow')); al,ah=ages(fact('Best ages','Ages'))
    if 'free' in r['tags'].split() and not p['adult'] and p['free'] is None and A and re.search(r'\bfree\b',A,re.I) and not re.search(r'\$',A): p['free']=1
    txt=' '.join([r['badge'],H or '',r['lede']])
    closed=bool(re.search(r'no longer (operat|stands)|not operating|permanently closed|closed permanently|excursions (have )?ended|has closed|did not return|closed; no',txt,re.I) or re.match(r'closed$',H or '',re.I))
    paused=bool(re.search(r'temporarily closed(?! mon| sun| tue)|currently (closed|paused)|closed for (renovation|restoration|repairs)|not currently offered|service (is )?(paused|suspended)|suspended',txt,re.I))
    appt=bool(re.search(r'^(open )?by appointment|by appointment only|appointment only',H or '',re.I)); nopub=bool(re.match(r'no (regular )?(public|posted)',H or '',re.I))
    status='closed' if closed else 'paused' if paused else 'no public hours' if nopub or ('closed' in r['tags'].split() and not d) else 'by appointment' if appt else 'open' if d else 'check first'
    allt=' '.join([r['lede'],r['unique']]+r['highlights']+r['dontmiss']+r['tips']+[x[1] for x in r['sections']]+[a for q,a in r['faq']]+r['cards'])
    dm=' '.join(r['highlights']+r['dontmiss']+r['cards']+[r['lede'],r['unique']])
    B=r'(?:depot|station|roundhouse|freight house|terminal|passenger station|train station)'; hl=' . '.join(r['highlights']+[r['lede']])
    if status=='closed':
        for k in [k for k in r['feats'] if F[k][0] in('ride','season','kids','visit') and r['feats'][k][0]!='no']: del r['feats'][k]
        feats[:]=[q for q in feats if q[0]!=s or q[1] in r['feats']]
    m=re.search(r'\b(1[89]\d\d)s? (?:[\w&.-]+ ){0,4}?'+B+r'\b',hl) or re.search(B+r'\b[^.;]{0,30}\b(?:built|completed|opened|dating|dates)\b[^.;]{0,14}\b(1[89]\d\d)\b',hl)
    built=int(m[1]) if m else None
    r['feats']={k:v for k,v in r['feats'].items() if FIX.get((s,k),0) is not None}
    for k,v in r['feats'].items(): v[0]=FIX.get((s,k)) or grade(k,v[0],v[1]); feats.append((s,k,v[0],v[3],v[1],v[2]))
    fe=r['feats']; x=fe.get('santa_train')
    if x and x[0]=='yes':
        fe['christmas_event']=list(x)
        moves=any(fe.get(k,('',))[0]=='yes' for k in('train_rides','trolley_ride','mini_ride','steam_ride'))
        if not moves or not re.search(r'\b(trains?|express|trolley|streetcar|rides?|limited|special|railroad|railway|flyer)\b',re.sub(r'(Railroad|Railway|Train|Trolley) (Museum|Depot|Station)|[Mm]odel [Tt]rains?|Storytime|Polar Express Reading','',x[1])): del fe['santa_train']
        feats[:]=[q for q in feats if not(q[0]==s and q[1]=='santa_train' and 'santa_train' not in fe)]
        feats.append((s,'christmas_event','yes',x[3],x[1],x[2]))
    eq=[k for k,v in r['feats'].items() if v[0]=='yes']
    la,lo2,prec=r['lat'],r['lng'],'exact' if r['geo_src']=='page' else 'town' if r['lat'] else None
    if not la and town and (st,town.lower()) in CITY: la,lo2=CITY[(st,town.lower())]; prec='town'
    rows.append(dict(slug=s,name=r['name'],kind=r['type'] or next((k for k in ('Heritage railroad','Depot museum','Railroad museum','Rail gallery','Historic site','Preservation group','Trolley museum','Rail park','Model trains') if r['badge'].lower().startswith(k.lower())),None),town=town,state=st,state_name=ST.get(st),region=rg.get(st),street=r['street'] or None,zip=(r['zip'] or None),lat=la,lng=lo2,geo_precision=prec,phone=r['phone'] or None,website=r['website'] or None,social=json.dumps(r['social']) if r['social'] else None,image=r['image'] or None,summary=r['lede'],status=status,hours_text=H,open_days=','.join(D[i] for i in sorted(d)) if d else None,open_months=','.join(str(i+1) for i in sorted(mo)) if mo else None,admission_text=A,is_free=p['free'],takes_donations=p['donation'],price_adult=p['adult'],price_child=p['child'],price_senior=p['senior'],free_under_age=p['under'],visit_min=lo,visit_max=hi,age_min=al,age_max=ah,best_for=fact('Best for'),depot_built=built,prominence=min(10,(3 if 'big-collection' in r['tags'] else 0)+(2 if r['kids_guide'] else 0)+(2 if any(k in r['feats'] and r['feats'][k][0]=='yes' for k in('train_rides','trolley_ride')) else 0)+(1 if len(r['dontmiss'])>=5 else 0)+(1 if r['videos'] else 0)+(1 if (r['type'] or '') in('Railroad museum','Heritage railroad','Trolley museum') else 0)),price_for=('ride or event' if re.search(r'\b(train|ride|trolley|fare|excursion|event|express|coach|trip|summit|round trip|one way|lantern|halloween)\b',re.split(r';|\. ',A or '')[0],re.I) else 'admission') if (p['adult'] or p['child']) else None,verified=r['verified'],kids_guide=r['kids_guide'],videos=r['videos'],faq_count=len(r['faq']),checked_on=r['checked'] or None))
    rows[-1].update(FIELD.get(s,{})); rows[-1]['state_name']=ST.get(rows[-1]['state']); rows[-1]['region']=rg.get(rows[-1]['state'])
    if rows[-1]['price_adult'] is None and rows[-1]['price_child'] is None: rows[-1]['price_for']=None
    elif not rows[-1]['price_for']: rows[-1]['price_for']='admission'
    vs={v for v in variants(r['name'])|variants(cr[-1] if cr else '')|variants(h.get('n',''))|variants(r['h1']) if len(v)<90}|set(r['alt'])
    vs|={x for p_,l_ in OTHER.items() if s.startswith(p_) for x in l_}
    aa=acro(r['name']); AC={aa} if len(aa)>=4 or len(aa)==3 and re.search(r'\b'+aa+r'\b',allt) else set()
    ac=AC|set(re.findall(r'\(([A-Z][A-Z&]{2,6})\)',r['name']+' '+r['h1']+' '+r['lede'])); 
    for v in sorted(vs|ac): 
        if v!=r['name']: alias.append((s,v,'name'))
    for k,v in f.items():
        if k!='Email': facts.append((s,k,v[:900]))
    for i,(q,a) in enumerate(r['faq']): faqs.append((s,i+1,q,a))
    for e in r['events']:
        if e['name']: evs.append((s,e['name'],e['start'][:10] or None,e['end'][:10] or None,e['low'],e['high'],e['url'] or None))
    for e in r['rides']: rides.append((s,e['name'],e['desc'],e['low'],e['high']))
    for x in r['dontmiss']: things.append((s,'dont-miss',x[:600]))
    for x in r['highlights']: things.append((s,'highlight',x[:300]))
    for x in r['cards']:
        c=re.sub(r'^Tap to flip \| ','',x); things.append((s,'equipment',c.replace(' | ',' · ')[:600]))
    for i,n in enumerate(dict.fromkeys(r['near'])): near.append((s,n,i+1))
    T=set()
    for k,x in BUILD.items():
        if re.search(x,dm): T.add(('builder',k))
    nm=r['name']
    for k,x in RR.items():
        if re.search(x,dm) or len(re.findall(x,allt))>=3: T.add(('railroad',k))
    for w in set(re.findall(r'\b(?:0|2|4)-(?:4|6|8|10|12)-(?:0|2|4|6|8)(?:-(?:0|2|4|6))?\b',allt)): T.add(('wheels',w+(f' {WN[w]}' if w in WN else '')))
    for w in set(re.findall(r'\b(GP-?\d{1,2}|SD-?\d{2}|SW-?\d{1,4}|NW-?2|RS-?\d{1,2}|RSD-?\d+|S-?[1-4]|FP?-?[379]A?|FL-?9|E-?[5-9]A?|F-?40PH?|RDC(?:-\d)?|GG-?1|PCC|K-?4s?|K-?3[678]|44-ton(?:ner)?|45-ton(?:ner)?|65-ton(?:ner)?|25-ton(?:ner)?)\b',allt)): T.add(('model',w.replace('-','') if not 'ton' in w else w))
    for w in set(re.findall(r'\b(?:locomotive|engine|car|caboose|trolley|coach|streetcar|Pacific|Railroad|Baldwin|Alco|diesel)?\s?(?:No\. ?|Number |#)(\d{1,5}[A-Z]?)\b',allt)): T.add(('number',w))
    for w in set(re.findall(r'\b((?:HO|O|N|G|S|Z)) (?:scale|gauge)\b',allt)): T.add(('scale',w+' scale'))
    for t,v in sorted(T): terms.append((s,t,v))
    yes=lambda strong:' '.join(F[k][1]+' '+F[k][2] for k,v in r['feats'].items() if v[0]!='no' and v[3]==strong)
    fts.append((s,r['name']+' '+' '.join(sorted(vs|ac)),f"{town or str()} {ST.get(st,'')} {st} {rg.get(st) or ''} {r['zip']}",(r['type'] or '')+' '+yes(1),' '.join(v for t,v in sorted(T))+' '+' '.join(r['highlights']+r['dontmiss']+r['cards']),' '.join([r['lede'],r['unique']]+r['tips']+list(f.values())+[e['name'] for e in r['events']]),yes(0)+' '+' '.join(x[1] for x in r['sections'])))
# retired page
alias=[a for a in dict.fromkeys(alias)]
SQL='''CREATE TABLE mu_museums(slug TEXT PRIMARY KEY,name TEXT NOT NULL,kind TEXT,town TEXT,state TEXT,state_name TEXT,region TEXT,street TEXT,zip TEXT,lat REAL,lng REAL,geo_precision TEXT,phone TEXT,website TEXT,social TEXT,image TEXT,summary TEXT,status TEXT,hours_text TEXT,open_days TEXT,open_months TEXT,admission_text TEXT,is_free INTEGER,takes_donations INTEGER,price_adult REAL,price_child REAL,price_senior REAL,free_under_age INTEGER,visit_min INTEGER,visit_max INTEGER,age_min INTEGER,age_max INTEGER,best_for TEXT,depot_built INTEGER,price_for TEXT,prominence INTEGER NOT NULL DEFAULT 0,verified INTEGER NOT NULL DEFAULT 0,kids_guide INTEGER NOT NULL DEFAULT 0,videos INTEGER,faq_count INTEGER,checked_on TEXT)
CREATE TABLE mu_feature_defs(key TEXT PRIMARY KEY,grp TEXT NOT NULL,label TEXT NOT NULL,synonyms TEXT)
CREATE TABLE mu_features(slug TEXT NOT NULL,key TEXT NOT NULL,value TEXT NOT NULL CHECK(value IN('yes','limited','no')),confirmed INTEGER NOT NULL,evidence TEXT,source TEXT,PRIMARY KEY(slug,key)) WITHOUT ROWID
CREATE TABLE mu_facts(slug TEXT NOT NULL,label TEXT NOT NULL,value TEXT NOT NULL,PRIMARY KEY(slug,label)) WITHOUT ROWID
CREATE TABLE mu_terms(slug TEXT NOT NULL,type TEXT NOT NULL,value TEXT NOT NULL,PRIMARY KEY(type,value,slug)) WITHOUT ROWID
CREATE TABLE mu_things(id INTEGER PRIMARY KEY,slug TEXT NOT NULL,type TEXT NOT NULL,text TEXT NOT NULL)
CREATE TABLE mu_events(id INTEGER PRIMARY KEY,slug TEXT NOT NULL,name TEXT NOT NULL,start_date TEXT,end_date TEXT,price_low REAL,price_high REAL,url TEXT)
CREATE TABLE mu_rides(id INTEGER PRIMARY KEY,slug TEXT NOT NULL,name TEXT NOT NULL,about TEXT,price_low REAL,price_high REAL)
CREATE TABLE mu_faq(id INTEGER PRIMARY KEY,slug TEXT NOT NULL,ord INTEGER NOT NULL,question TEXT NOT NULL,answer TEXT NOT NULL)
CREATE TABLE mu_aliases(slug TEXT NOT NULL,alias TEXT NOT NULL,type TEXT NOT NULL,PRIMARY KEY(alias,slug)) WITHOUT ROWID
CREATE TABLE mu_near(slug TEXT NOT NULL,near_slug TEXT NOT NULL,ord INTEGER NOT NULL,PRIMARY KEY(slug,near_slug)) WITHOUT ROWID
CREATE TABLE mu_words(word TEXT PRIMARY KEY,n INTEGER NOT NULL) WITHOUT ROWID
CREATE TABLE mu_meta(key TEXT PRIMARY KEY,value TEXT NOT NULL) WITHOUT ROWID
CREATE VIRTUAL TABLE mu_fts USING fts5(slug UNINDEXED,names,place,features,things,about,body,tokenize='porter unicode61')
CREATE VIRTUAL TABLE mu_faq_fts USING fts5(question,answer,content='mu_faq',content_rowid='id',tokenize='porter unicode61')
CREATE INDEX mu_museums_state ON mu_museums(state,town)
CREATE INDEX mu_museums_geo ON mu_museums(lat,lng)
CREATE INDEX mu_features_key ON mu_features(key,value,confirmed)
CREATE INDEX mu_things_slug ON mu_things(slug)
CREATE INDEX mu_faq_slug ON mu_faq(slug)
CREATE INDEX mu_events_date ON mu_events(end_date,slug)'''.split('\n')
def num(x):
    try: return float(x)
    except: return None
evs=[(a,b,c,d,num(e),num(f),g) for a,b,c,d,e,f,g in evs]; rides=[(a,b,c,num(d),num(e)) for a,b,c,d,e in rides]
def q(v): return 'NULL' if v is None else str(int(v)) if isinstance(v,bool) else repr(v) if isinstance(v,(int,float)) else "'"+str(v).replace("'","''").replace('\x00','')+"'"
out=['-- Train museum database for D1 rally-events. Built by tools/museum-db/build.py from the live museum pages. Safe to run again: it replaces only mu_ tables.']
for t in re.findall(r'CREATE (?:VIRTUAL )?TABLE (\w+)','\n'.join(SQL))[::-1]: out.append(f'DROP TABLE IF EXISTS {t};')
out+= [x+';' for x in SQL if not x.startswith('CREATE INDEX')]
def ins(t,cols,data):
    head=f'INSERT INTO {t}({cols}) VALUES '; buf=[];n=0
    for d in data:
        v='('+','.join(q(x) for x in d)+')'; b=len(v.encode())
        if buf and n+b>80000: out.append(head+',\n'.join(buf)+';'); buf=[];n=0
        buf.append(v); n+=b+2
    if buf: out.append(head+',\n'.join(buf)+';')
ins('mu_museums',','.join(rows[0]),[tuple(x.values()) for x in rows]); ins('mu_feature_defs','key,grp,label,synonyms',[(k,v[0],v[1],v[2]) for k,v in F.items()])
ins('mu_features','slug,key,value,confirmed,evidence,source',feats); ins('mu_facts','slug,label,value',facts); ins('mu_terms','slug,type,value',terms)
ins('mu_things','slug,type,text',things); ins('mu_events','slug,name,start_date,end_date,price_low,price_high,url',evs); ins('mu_rides','slug,name,about,price_low,price_high',rides)
ins('mu_faq','slug,ord,question,answer',faqs); ins('mu_aliases','slug,alias,type',alias); ins('mu_near','slug,near_slug,ord',near); ins('mu_fts','slug,names,place,features,things,about,body',fts)
wc=collections.Counter()
for f_ in fts:
    for w_ in set(re.findall(r'[a-z]{4,}',' '.join(f_[1:4]).lower())): wc[w_]+=3
    for w_ in set(re.findall(r'[a-z]{4,}',f_[4].lower())): wc[w_]+=1
ins('mu_words','word,n',sorted((w,n) for w,n in wc.items() if n>=2))
import hashlib,datetime
stamp=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
meta={'museums':len(rows),'features':len(feats),'faq':len(faqs),'schema':2,'content':hashlib.sha256(json.dumps([rows,sorted(feats),facts,faqs,things,terms,evs],sort_keys=True,default=str).encode()).hexdigest()[:16]}
ins('mu_meta','key,value',[('built_at',stamp)]+[(k,str(v)) for k,v in meta.items()])
from validate import check
problems=check(rows,feats,F,faqs,facts,near,evs,STALE)
if problems:
    print('NOT BUILT. '+str(len(problems))+' problems:'); [print('  -',x) for x in problems[:60]]; raise SystemExit(1)
out.append("INSERT INTO mu_faq_fts(mu_faq_fts) VALUES('rebuild');"); out+=[x+';' for x in SQL if x.startswith('CREATE INDEX')]
open('museums.sql','w').write('\n'.join(out)+'\n')
json.dump(rows,open('rows.json','w'))
import os
if os.path.exists('t.db'): os.remove('t.db')
c=sqlite3.connect('t.db'); c.executescript(open('museums.sql').read()); c.executescript(open('museums.sql').read())
for t in re.findall(r'TABLE (\w+)','\n'.join(SQL)): print(t,c.execute(f'select count(*) from {t}').fetchone()[0],end='; ')
print('\nMB sql',os.path.getsize('museums.sql')/1e6,'db',os.path.getsize('t.db')/1e6,'max stmt',max(len(x.encode()) for x in out))
print({k:sum(1 for x in rows if x[k] not in(None,'')) for k in rows[0]})
print(collections.Counter(x['status'] for x in rows)); print(list(rep)[:20])
print(collections.Counter(t for _,t,_ in terms)); print(collections.Counter(v for _,t,v in terms if t in('railroad','builder')).most_common(25))
