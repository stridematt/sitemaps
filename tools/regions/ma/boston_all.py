"""Massachusetts, Dec 9 2026 (Matt: every Massachusetts event on a guide): the Boston-area event pages not yet on the Boston
city guide, as cards in the guide's own layout (suburb_cards.py), from the event pages (ev_import.py) after the Dec 9 recheck
on each host's page (recheck.json). Each card keeps the day it was checked.
Usage: python3 boston_all.py <boston post json>   (writes /home/claude/extra/cards.json for add_cards.py)"""
import sys, os, json, re, html
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'al')); sys.path.insert(0, H)
import suburb_cards as S
from ev_ma_all import recheck
TY = lambda ty: ty.split()[0]
FL = lambda e: ' '.join(x for x, on in [('free', e['free']), ('weekend', any(__import__('datetime').date.fromisoformat(r[0]).weekday() >= 5 for r in e['d']))] if on)
if __name__ == '__main__':
    T = S.template(json.load(open(sys.argv[1]))['item']['body'])
    xs = json.load(open(os.path.join(H, 'events_import.json')))['/massachusetts-events/boston/best-christmas-activities']
    cards, meta = {}, {}
    for x in filter(None, map(recheck, xs)):
        d = [r for r in x['d'] if (r[3] or r[0]) >= '2026-12-09']
        if not d: continue
        e = dict(slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=TY(x['ty']), fl=FL({**x, 'd': d}),
                 l=', '.join(p for p in [x['venue'], x['street'] if x['street'] != x['town'] else '', f"{x['town']}, MA {x['zip']}".strip()] if p),
                 d=d, when=x['when'], cost=x['cost'], ages=x['ages'], body=x['body'], tip=x['tip'],
                 host=x['host'][0], hosturl=x['host'][1], signup=x['signup'])
        S.CHECKED = x['checked']
        cid, h, m = S.card(e, T); cards[cid] = h; meta[cid] = m
    os.makedirs('/home/claude/extra', exist_ok=True)
    json.dump({'boston': {'cards': cards, 'meta': meta}}, open('/home/claude/extra/cards.json', 'w'), ensure_ascii=False)
    print(len(cards), 'cards')
