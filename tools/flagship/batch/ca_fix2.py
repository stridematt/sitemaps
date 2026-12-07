"""ca_fix2.py <slug> <City> <ProvName> : US-anatomy fixes on a Canadian flagship new_stored.html:
December planner (details.rtt-xp) before the search box, FAQ moved after the history (with the more-links line), no rtt-kx box."""
import re,sys,json,html as H,datetime
slug,CITY,PROV=sys.argv[1:4]
f=f'/home/claude/{slug}/new_stored.html'; h=open(f,encoding='utf-8').read(); log=[]
n=open('/home/claude/naperville-il/new_stored.html',encoding='utf-8').read()
x=n.find('<details class="rtt-xp">'); xs=n.rfind('<style',0,x); STY=n[xs:x]
# --- planner
if '<details class="rtt-xp">' not in h:
    C=json.load(open(f'/home/claude/{slug}/cards.json'))
    town={m.group(1):H.unescape(m.group(2)) for m in re.finditer(r'<section class="rtt-pe-ride[^"]*" id="([^"]+)"[^>]*data-xf-town="([^"]*)"',h)}
    tys={m.group(1):m.group(2) for m in re.finditer(r'<section class="rtt-pe-ride[^"]*" id="([^"]+)"[^>]*data-xf-ty="([^"]*)"',h)}
    D0=datetime.date(2026,11,1); MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']; ML=['January','February','March','April','May','June','July','August','September','October','November','December']
    def d(s): return datetime.date.fromisoformat(s)
    def lab(s): x=d(s); return f'{MO[x.month-1]} {x.day}'
    rows=[]
    for c in C:
        if c['id'] not in town: continue
        st=min(e[0] for e in c['d']); en=max((e[3] or e[0]) for e in c['d'])
        rows.append((st,en,c))
    rows.sort(key=lambda r:(r[0],r[1],r[2]['n']))
    pct=lambda k: f'{100*k/62:.2f}%'
    lis=[]
    for st,en,c in rows:
        a=max(0,(d(st)-D0).days); b=min(61,(d(en)-D0).days)
        if b<a: b=a
        lic=' rtt-plan__bar--lic' if re.search(r'\bstory\b',tys.get(c['id'],'')) or re.search(r'Santa|Mrs\. Claus|[Ss]tory',c['n']) else ''
        sm=lab(st)+('' if st==en else ' to '+lab(en))
        lis.append(f'<li class="rtt-plan__row"><span class="rtt-plan__name"><a href="#{c["id"]}">{H.escape(c["n"])}</a><small>{H.escape(town[c["id"]])} &middot; {sm}</small></span><span class="rtt-plan__track" aria-hidden="true"><span class="rtt-plan__mo" style="left:48.39%"></span><span class="rtt-plan__xmas" style="left:87.10%"></span><span class="rtt-plan__bar{lic}" style="left:{pct(a)};width:{pct(b-a+1)}"></span></span></li>')
    fst=rows[0]; lst=max(r[1] for r in rows); fd=d(fst[0]); ld=d(lst)
    pid='plan-h-'+slug.split('-')[-1]
    plan=(f'<details class="rtt-xp"><summary><span>See every event on a December calendar</span></summary><div class="rtt-plan" id="planner" role="region" aria-labelledby="{pid}">\n'
      f'  <p class="rtt-plan__k">Plan your December</p>\n  <p class="rtt-plan__h" id="{pid}">When each {H.escape(CITY)} Christmas event for kids happens</p>\n'
      f'  <p class="rtt-plan__p">The first is {H.escape(fst[2]["n"])} in {H.escape(town[fst[2]["id"]])} on {ML[fd.month-1]} {fd.day}; the last runs to {ML[ld.month-1]} {ld.day}. Each bar spans an event&rsquo;s dates, not every hour in them, so check the host&rsquo;s page for times.</p>\n'
      f'  <div class="rtt-plan__axis" aria-hidden="true"><span></span><span class="rtt-plan__ticks"><span style="left:0.0%">Nov</span><span style="left:48.39%">Dec</span></span></div>\n'
      f'  <ul class="rtt-plan__list" role="list">{"".join(lis)}</ul>\n'
      f'  <p class="rtt-plan__legend" aria-hidden="true"><span><i class="l"></i>Santa, Mrs. Claus and story times</span><span><i></i>Other holiday events</span><span><i class="x"></i>Christmas Day</span></p>\n</div></details>')
    i=h.find('<form class="rtt-xs"'); assert i>0
    h=h[:i]+STY+plan+h[i:]; log.append(f'planner {len(lis)} rows')
# --- no rtt-kx
h,k=re.subn(r'<section class="rtt-kx"[\s\S]*?</section>','',h); log.append(f'kx {k}')
# --- FAQ after history
i=h.find('<h2 id="faq">'); hi=h.find('<section class="h rtt-hist"')
if 0<i<hi:
    j=h.find('<script type="application/ld+json">',i); faq=h[i:j]; h=h[:i]+h[j:]
    hi=h.find('<section class="h rtt-hist"')
    d_=0; e=-1
    for m in re.finditer(r'<section\b|</section>',h[hi:]):
        d_+= -1 if m.group(0)=='</section>' else 1
        if d_==0: e=hi+m.end(); break
    more=('<p class="rtt-more-links"><b>Keep the Christmas going:</b> <a href="/christmas-eve-tracker?utm_source=christmas_events&amp;utm_medium=keep_exploring&amp;utm_campaign=rally_tracker">track Rally the corgi on Christmas Eve</a>, print <a href="/coloring-pages">free Christmas coloring pages</a>, learn <a href="/merry-christmas-in-different-languages">how to say Merry Christmas in 100+ languages</a>, find <a href="/train-museums">train museums to visit with kids</a>, or browse Christmas events in <a href="/christmas-events/canada">every Canadian city</a>.</p>')
    mi=n.find('<p class="rtt-more-links"'); ms=n.find('<style',mi); me=n.find('</style>',ms)+8; MST=n[ms:me] if ms-mi<2000 else ''
    if 'rtt-more-links' in h: more=''
    faq=re.sub(r'<h2 id="faq">[\s\S]*?</h2>',f'<h2 id="faq">{H.escape(CITY)} Christmas events for kids: <em>questions parents ask</em></h2>',faq,count=1)
    h=h[:e]+more+MST+faq+h[e:]; log.append('faq moved')
open(f,'w',encoding='utf-8').write(h)
for b in re.findall(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>',h): json.loads(b)
print(' ca_fix2',slug,'; '.join(log))
