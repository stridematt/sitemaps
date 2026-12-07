"""prep_ca.py <slug>: like prep_city.py for Canadian cities: fetch stored post from the admin domain, cards, near towns (Canada, 80 km)"""
import json,sys,math,os,subprocess,urllib.request
slug=sys.argv[1]; CTRY=sys.argv[2] if len(sys.argv)>2 else 'Canada'; D=f'/home/claude/{slug}'; os.makedirs(D,exist_ok=True)
raw=f'/home/claude/b8raw/{slug}.json'
if not os.path.exists(raw):
    j=json.load(urllib.request.urlopen(f'https://rally-takes-the-train-site.squarespace.com/christmas-events/{slug}?format=json',timeout=60)); json.dump(j,open(raw,'w'))
j=json.load(open(raw)); it=j['item']; b=it['body']
i=b.find('<div class="ke-gated"'); e=b.find('\n  \n  \n\n\n\n</div>\n\n<style class="transform-vars">')
assert i>=0 and e>i, (i,e)
h=b[i:e]
open(f'{D}/origin.html','w').write(h); open(f'{D}/old_stored.html','w').write(h)
json.dump({'id':it['id'],'title':it['title'],'urlId':it['urlId'],'publishOn':it.get('publishOn')},open(f'{D}/old_meta.json','w'))
subprocess.run(['python3','/home/claude/hou/parse_cards.py',f'{D}/origin.html',f'{D}/cards.json'],check=True)
R='/home/claude/stridematt/sitemaps/tools/truth/'
live=json.load(open(R+'live.json')); me='/christmas-events/'+slug
C=live['cities']; c0=C[me]
geo={k:(v[7],v[8]) for k,v in C.items() if len(v)>8 and v[3]=='Canada'}
try: g2=json.load(open(R+'geo.json')); geo.update({k:v for k,v in g2.items() if k in C and C[k][3]==CTRY})
except Exception: pass
MAN={'/christmas-events/vancouver-bc':(49.28,-123.12),'/christmas-events/kitchener-waterloo-on':(43.45,-80.49),'/christmas-events/toronto-on':(43.65,-79.38),'/christmas-events/london-on':(42.98,-81.25),'/christmas-events/edmonton-ab':(53.55,-113.49),'/christmas-events/calgary-ab':(51.05,-114.07),'/christmas-events/ottawa-on':(45.42,-75.69),'/christmas-events/victoria-bc':(48.43,-123.37)}
geo.update(MAN)
if me not in geo: print(slug,'no coordinates for city; near empty'); json.dump([],open(f'{D}/near.json','w')); sys.exit(0)
la,lo=geo[me]
def km(a,b):
    R_=6371; p1,p2=math.radians(a[0]),math.radians(b[0]); dl=math.radians(b[1]-a[1]); dp=p2-p1
    x=math.sin(dp/2)**2+math.cos(p1)*math.cos(p2)*math.sin(dl/2)**2; return 2*R_*math.asin(math.sqrt(x))
near=[]
for k,(a,o) in geo.items():
    if k==me: continue
    d=km((la,lo),(a,o)); n=C[k][0]
    if d<=80 and n>0: near.append([round(d,1),C[k][2],k.split('/')[-1],n])
near.sort(); json.dump(near,open(f'{D}/near.json','w'))
print(slug,'stored',len(h),'cards',len(json.load(open(f'{D}/cards.json'))),'near',len(near),it['title'])
