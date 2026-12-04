"""Writes en_cards.json (every current event, English) and de_cards_new.json (the new events, German)."""
import json, re, sys
sys.path.insert(0, '/home/claude/fra')
from fcard import en_card, de_card, slugify
from events import EN, NEW, DROP
DEC = json.load(open('/home/claude/weihnachten-mit-kindern-frankfurt/de_cards_full.json'))
def place(o):
    w = o['facts'].get('Wo', '') or o['l']
    return re.sub(r'\s*\(öffnet in der Karten-App\)$', '', w)
def en_slug(n, town):
    base = slugify(re.sub(r'\s*\([^)]*\)\s*$', '', n)); ts = slugify(town)
    s = base if ts in base else f'{base}-{ts}'
    if len(s) > 76: s = s[:76].rsplit('-', 1)[0]
    return s + '-de'
OUT, DE_NEW = [], []
for o in DEC:
    if o['slug'] in DROP: continue
    e = dict(EN[o['slug']], checked='2026-12-04')
    town = e.pop('town')
    cid = 'ev-' + slugify(town) + '-' + slugify(re.sub(r'\s*\([^)]*\)\s*$', '', e['n']))[:40].strip('-')
    slug = en_slug(e['n'], town)
    d = [list(x) for x in o['d']]
    OUT.append(dict(cid=cid, slug=slug, de_slug=o['slug'], de_id=o['id'], u=o['u'], d=d, l=place(o), html=en_card(cid, slug, e, o['ty'], o['fl'], town, place(o), o['u'], d)))
for x in NEW:
    town = x['town']
    e = dict(x['en'], checked=x['checked'])
    cid = 'ev-' + slugify(town) + '-' + slugify(re.sub(r'\s*\([^)]*\)\s*$', '', e['n']))[:40].strip('-')
    slug = en_slug(e['n'], town)
    OUT.append(dict(cid=cid, slug=slug, key=x['key'], u=x['u'], d=x['d'], l=x['l'], html=en_card(cid, slug, e, x['ty'], x['fl'], town, x['l'], x['u'], x['d'])))
    g = dict(x['de'], checked=x['checked'])
    dcid = 'ev-' + slugify(town) + '-' + slugify(g['n'])[:40].strip('-')
    ds = slugify(g['n']); ts = slugify(town); dslug = (ds if ts in ds else f'{ds}-{ts}')[:76].rstrip('-') + '-de'
    DE_NEW.append(dict(cid=dcid, slug=dslug, key=x['key'], u=x['u'], d=x['d'], l=x['l'], html=de_card(dcid, dslug, g, x['ty'], x['fl'], town, x['l'], x['u'], x['d'])))
for L in (OUT, DE_NEW):
    ids = [o['cid'] for o in L]; assert len(ids) == len(set(ids)), ids
    sl = [o['slug'] for o in L]; assert len(sl) == len(set(sl))
have = open('/home/claude/weihnachten-mit-kindern-frankfurt/origin.html').read()
for o in DE_NEW: assert f'id="{o["cid"]}"' not in have and f'/christmas-events/{o["slug"]}"' not in have, o['cid']
json.dump(OUT, open('/home/claude/fra/en_cards.json', 'w'), ensure_ascii=False, indent=0)
json.dump(DE_NEW, open('/home/claude/fra/de_cards_new.json', 'w'), ensure_ascii=False, indent=0)
for o in OUT: print('EN', o['slug'])
for o in DE_NEW: print('DE', o['slug'])
