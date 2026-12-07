"""prep_city.py <slug>: stored html, meta, cards, near towns for a flagship rebuild"""
import json,sys,math,os,subprocess
slug=sys.argv[1]; D=f'/home/claude/{slug}'; os.makedirs(D,exist_ok=True)
j=json.load(open(f'/home/claude/b8raw/{slug}.json')); it=j['item']; b=it['body']
i=b.find('<div class="ke-gated"'); e=b.find('\n  \n  \n\n\n\n</div>\n\n<style class="transform-vars">')
assert i>=0 and e>i, (i,e)
h=b[i:e]
open(f'{D}/origin.html','w').write(h); open(f'{D}/old_stored.html','w').write(h)
json.dump({'id':it['id'],'title':it['title'],'urlId':it['urlId'],'publishOn':it.get('publishOn')},open(f'{D}/old_meta.json','w'))
subprocess.run(['python3','/home/claude/hou/parse_cards.py',f'{D}/origin.html',f'{D}/cards.json'],check=True)
R='/home/claude/stridematt/sitemaps/tools/truth/'
geo=json.load(open(R+'geo.json')); live=json.load(open(R+'live.json'))
me='/christmas-events/'+slug
if me not in geo:
    json.dump([],open(f'{D}/near.json','w')); print(slug,'stored',len(h),'near 0 (no coordinates; use the page town list)',it['title']); sys.exit(0)
la,lo=geo[me]
def mi(a,b): 
    R_=3958.8; p1,p2=math.radians(a[0]),math.radians(b[0]); dl=math.radians(b[1]-a[1]); dp=p2-p1
    x=math.sin(dp/2)**2+math.cos(p1)*math.cos(p2)*math.sin(dl/2)**2; return 2*R_*math.asin(math.sqrt(x))
near=[]
for k,(a,o) in geo.items():
    c=live['cities'].get(k)
    if k==me or not c or c[3]!='United States': continue
    d=mi((la,lo),(a,o)); n=(live['pages'].get(k) or [c[0]])[0]
    if d<=50 and n>0: near.append([round(d,1),c[2],k.split('/')[-1],n])
near.sort(); json.dump(near,open(f'{D}/near.json','w'))
print(slug,'stored',len(h),'near',len(near),it['title'])
