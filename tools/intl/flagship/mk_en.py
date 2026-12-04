import json, re, sys, unicodedata, html
sys.path.insert(0,'/home/claude/paris')
from cardgen import en_card, fr_card
from en_new import EN
from new_events import NEW
F = {c['id']: c for c in json.load(open('/home/claude/noel-avec-les-enfants-paris/cards.json'))}
def slugify(s):
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower().replace("'",'').replace('&','and')
    return re.sub(r'-+','-',re.sub(r'[^a-z0-9]+','-',s)).strip('-')
def en_slug(n, town):
    nm=re.sub(r'\s*\b20(2[5-7])\b\s*',' ',n.replace('’','')).strip(); base=slugify(nm); ts=slugify(town)
    s=base if ts in base else f'{base}-{ts}'; s+='-fr'
    if len(s)>80:
        tail=(f'-{ts}' if ts not in base else '')+'-fr'; b2=base[:80-len(tail)]
        if '-' in b2 and not base.startswith(b2+'-') and b2!=base: b2=b2.rsplit('-',1)[0]
        b2=b2.strip('-')
        while b2.rsplit('-',1)[-1] in ('with','and','at','the','of','for','a','in','on','to'): b2=b2.rsplit('-',1)[0]
        s=b2+tail
    return s
OUT=[]  # (cid, slug, html, needs_page)
for fid, e in EN.items():
    c = F[fid]; d = [list(x) for x in c['d']]
    if e.get('dend'): d[-1][3] = e['dend']
    if e.get('dstart'): d[0][0] = e['dstart']
    if e.get('notime'): d=[[x[0],'','',x[3]] for x in d]
    L = e.get('l') or c['l']
    town = 'Paris'
    cid = 'ev-paris-' + slugify(e['n'].split('(')[0])[:40].strip('-')
    slug = en_slug(e['n'], town)
    OUT.append(dict(cid=cid, slug=slug, fr_id=fid, html=en_card(cid, slug, e, c['ty'], c['fl'], town, L, c['u'], d), page=True, u=c['u'], d=d))
for x in NEW:
    e = x['en']; town = x['town']
    cid = 'ev-' + slugify(town) + '-' + slugify(e['n'].split('(')[0])[:40].strip('-')
    slug = x.get('en_slug') or en_slug(e['n'], town)
    OUT.append(dict(cid=cid, slug=slug, key=x['key'], html=en_card(cid, slug, dict(e, checked=x['checked']), x['ty'], x['fl'], town, x['l'], x['u'], x['d']), page=not x.get('en_slug'), u=x['u'], d=x['d']))
ids=[o['cid'] for o in OUT]; assert len(ids)==len(set(ids))
en_have=open('/home/claude/christmas-in-paris-with-kids/origin.html').read()
for o in OUT: assert f'id="{o["cid"]}"' not in en_have, o['cid']
json.dump(OUT, open('/home/claude/paris/en_cards_new.json','w'), ensure_ascii=False, indent=0)
for o in OUT: print(o['page'], o['slug'])
