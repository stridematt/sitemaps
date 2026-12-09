"""North Carolina, Dec 9 2026: the suburb events that move onto the existing city guides (Charlotte: Matthews, Mint Hill,
Indian Trail, Waxhaw, Monroe and the Gaston County towns; Durham: Chapel Hill, Carrboro, Hillsborough, Pittsboro, Siler City;
Greensboro: Burlington, Graham, Mebane, Summerfield, Eden, High Point, Archdale, Thomasville, Asheboro; Winston-Salem: Clemmons, Kernersville), as
cards in the guide's own layout (tools/regions/al/suburb_cards.py), from the event pages (events_import.json) after the
Dec 9 recheck (recheck.json). Each card keeps the day it was checked.
Usage: python3 flagship_cards.py <city key> <guide post json>   (writes /home/claude/extra/cards.json for add_cards.py)"""
import sys, os, json, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'al')); sys.path.insert(0, H)
import suburb_cards as S
from ev_nc_all import recheck
TODAY = '2026-12-10'
if __name__ == '__main__':
    key, post = sys.argv[1:3]
    B = json.load(open(post))['item']['body']; T = None
    # the guide's first card with all four fact icons (When, Where, Cost, Ages) is the template (Greensboro's first card has no Ages)
    for _i in [m.start() for m in __import__('re').finditer(r'<section class="rtt-pe-ride"', B)]:
        T = S.template(B[_i:])
        if len(__import__('re').findall(r'<span class="rtt-xc__i" title="[^"]+">', T)) >= 4: break
    imp = json.load(open(os.path.join(H, 'events_import.json')))
    if os.path.exists(os.path.join(H, 'events_import_p2.json')): imp.update(json.load(open(os.path.join(H, 'events_import_p2.json'))))
    xs = imp[f'/north-carolina-events/{key}/best-christmas-activities']
    cards, meta = {}, {}
    for x in filter(None, map(recheck, xs)):
        d = [r for r in x['d'] if (r[3] or r[0]) >= TODAY]
        if not d: continue
        wk = any(datetime.date.fromisoformat(r[0]).weekday() >= 5 for r in d)
        e = dict(slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'].split()[0],
                 fl=' '.join(f for f, on in [('free', x['free']), ('weekend', wk)] if on),
                 l=', '.join(p for p in [x['venue'], x['street'] if x['street'] != x['town'] else '', f"{x['town']}, NC {x['zip']}".strip()] if p),
                 d=d, when=x['when'], cost=x['cost'], ages=x['ages'], body=x['body'], tip=x['tip'], host=x['host'][0], hosturl=x['host'][1], signup=x['signup'])
        S.CHECKED = x['checked']
        cid, h, m = S.card(e, T); cards[cid] = h; meta[cid] = m
    os.makedirs('/home/claude/extra', exist_ok=True)
    json.dump({key: {'cards': cards, 'meta': meta}}, open('/home/claude/extra/cards.json', 'w'), ensure_ascii=False)
    print(key, len(cards), 'cards')
