"""ca_post.py <slug> <City> : Canadian flagship fixes after assemble (breadcrumb, CA schema, US-style search + further afield)."""
import re,json,sys,html as H
slug,CITY=sys.argv[1],sys.argv[2]
f=f'/home/claude/{slug}/new_stored.html'; h=open(f,encoding='utf-8').read(); log=[]
def fix(b):
    try: j=json.loads(b)
    except Exception: return None
    g=j.get('@graph',[j]); ch=0
    for x in g:
        if x.get('@type')=='BreadcrumbList':
            L=x['itemListElement']; names=[i.get('name') for i in L]
            if 'Christmas Events for Kids' not in names:
                last=L[-1]
                x['itemListElement']=[{"@type":"ListItem","position":1,"name":"Home","item":"https://www.rallytakesthetrain.com/"},
                  {"@type":"ListItem","position":2,"name":"Christmas Events for Kids","item":"https://www.rallytakesthetrain.com/christmas-events-for-kids"},
                  {"@type":"ListItem","position":3,"name":"Canada","item":"https://www.rallytakesthetrain.com/christmas-events/canada"},
                  {"@type":"ListItem","position":4,"name":last['name'],"item":last['item']}]; ch+=1; log.append('breadcrumb')
    s=json.dumps(j,ensure_ascii=False,separators=(',',':'))
    n0=s
    s=s.replace('"inLanguage":"en-US"','"inLanguage":"en-CA"').replace('"priceCurrency":"USD"','"priceCurrency":"CAD"').replace('"addressCountry":"US"','"addressCountry":"CA"')
    if s!=n0: log.append('ld CA fixes')
    return s.replace('<','\\u003c') if (ch or s!=n0) else None
def rep(m):
    r=fix(m.group(2)); return m.group(1)+(r if r is not None else m.group(2))+m.group(3)
h=re.sub(r'(<script type="application/ld\+json"[^>]*>)([\s\S]*?)(</script>)',rep,h)
i=h.find('<h2 id="more-cities">')
if i>0:
    j=h.find('</ul>',i)+5
    links=[(u,H.unescape(t).replace('Christmas events for kids in ','')) for u,t in re.findall(r'href="(/christmas-events/[a-z0-9-]+)">([^<]+)',h[i:j])][:11]
    FL=['/christmas-events/vancouver-bc','/christmas-events/toronto-on','/christmas-events/kitchener-waterloo-on','/christmas-events/london-on','/christmas-events/edmonton-ab','/christmas-events/calgary-ab','/christmas-events/ottawa-on','/christmas-events/victoria-bc']
    allL=[(u,H.unescape(t).replace('Christmas events for kids in ','')) for u,t in re.findall(r'href="(/christmas-events/[a-z0-9-]+)">([^<]+)',h[i:j])]
    links=sorted(allL,key=lambda x:(x[0] not in FL, FL.index(x[0]) if x[0] in FL else 0))[:10]
    links=[(u,t.split(',')[0] if t.endswith(('Ontario','Alberta','British Columbia')) else t) for u,t in links][:10]
    lk=', '.join(f'<a href="{u}">{H.escape(t)}</a>' for u,t in links[:-1])+f' and <a href="{links[-1][0]}">{H.escape(links[-1][1])}</a>'
    form=(f'<form class="rtt-xs" action="/christmas-events-for-kids" method="get" role="search" aria-label="Search all Christmas events for kids by town"><label for="xs-q-{slug}">Somewhere else? Search your town to see the closest Christmas events, sorted by distance.</label>'
          f'<div class="rtt-xs__row"><input id="xs-q-{slug}" name="q" type="text" autocomplete="address-level2" enterkeyhint="search" placeholder="Your town, like {H.escape(CITY)}"><button type="submit">Search by town</button></div></form>\n\n'
          f'<p>Looking further afield? Our <a href="/christmas-events/canada">Canada Christmas events for kids guide</a> lists every confirmed event in the country, and we have city guides for {lk}. The <a href="/christmas-events-for-kids">Christmas events search</a> sorts every event by distance from your town.</p>')
    h=h[:i]+form+h[j:]; log.append(f'further afield {len(links)} links')
open(f,'w',encoding='utf-8').write(h)
for b in re.findall(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>',h): json.loads(b)
print(' ca_post:',slug,'; '.join(log),'| left: en-US',h.count('"inLanguage":"en-US"'),'USD',h.count('"priceCurrency":"USD"'),'US',h.count('"addressCountry":"US"'))
