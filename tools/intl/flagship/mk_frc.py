import json, re, sys, unicodedata
sys.path.insert(0,'/home/claude/paris')
from cardgen import fr_card
from new_events import NEW
def slugify(s):
    s=unicodedata.normalize('NFKD',s.replace('’','').replace("'",'')).encode('ascii','ignore').decode().lower()
    return re.sub(r'-+','-',re.sub(r'[^a-z0-9]+','-',s)).strip('-')
OUT=[]
fr_have=open('/home/claude/noel-avec-les-enfants-paris/origin.html').read()
for x in NEW:
    e=dict(x['fr'],checked=x['checked']); town=x['town']
    slug=x.get('fr_slug') or (lambda b,t: b if t in b else f'{b}-{t}')(slugify(e['n']),slugify(town))
    cid='ev-'+slugify(town)+'-'+slugify(e['n'])[:40].strip('-')
    assert f'id="{cid}"' not in fr_have, cid
    m=re.search(r'\b750(\d\d)\b',x['l']); arr=int(m.group(1)) if m and town=='Paris' else None
    OUT.append(dict(cid=cid,slug=slug,key=x['key'],page=not x.get('fr_slug'),html=fr_card(cid,slug,e,x['ty'],x['fl'],town,x['l'],x['u'],x['d'],arr),d=x['d']))
json.dump(OUT,open('/home/claude/paris/fr_cards_new.json','w'),ensure_ascii=False,indent=0)
for o in OUT: print(o['key'],o['cid'],o['slug'],o['page'])
