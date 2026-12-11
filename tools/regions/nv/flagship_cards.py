"""Nevada pass 2, Dec 10 2026 (Matt, 18:06: "all in las vegas"): the Henderson, North Las Vegas and Boulder City events that move
onto the Las Vegas city guide, as cards in the guide's own layout (tools/regions/al/suburb_cards.py), from the Nevada cards
(ev_nv_all.py, the Dec 10 host recheck). Each card keeps the day it was checked. Cards already on the guide (the Ethel M cactus
garden lights, Cowboy Christmas at the Firelight Barn) are not added twice.
Usage: RTT_EXTRA=<dir> python3 flagship_cards.py <las vegas post json>   (writes $RTT_EXTRA/cards.json for add_cards.py)"""
import sys, os, json, re, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'al')); sys.path.insert(0, H)
import suburb_cards as S
from ev_nv_all import A
TODAY = '2026-12-12'   # the guide is saved on December 11 at the earliest: events that end on December 11 are left off
TOWNS = {'Henderson', 'North Las Vegas', 'Boulder City'}
OUT = os.environ.get('RTT_EXTRA', '/home/claude/extra')

if __name__ == '__main__':
    post = sys.argv[1]
    body = json.load(open(post))['item']['body']; T = None
    on = set(re.findall(r'/christmas-events/([a-z0-9-]+-nv)\b', body))
    for m in re.finditer(r'<section class="rtt-pe-ride"', body):
        t = S.template(body[m.start():])
        if len(re.findall(r'<span class="rtt-xc__i" title="[^"]+">(<svg[\s\S]*?</svg>)</span>', t)) >= 4: T = t; break
    cards, meta = {}, {}
    for x in A:
        if x['town'] not in TOWNS or x['slug'] in on: continue
        d = [r for r in x['d'] if ((r[3] if len(r) > 3 else '') or r[0]) >= TODAY]
        if not d: continue
        wk = any(datetime.date.fromisoformat(r[0]).weekday() >= 5 for r in d)
        e = dict(slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'].split()[0],
                 fl=' '.join(f for f, ok in [('free', x['free']), ('weekend', wk)] if ok),
                 l=', '.join(p for p in [x['venue'], x['street'] if x['street'] != x['town'] else '', f"{x['town']}, NV {x['zip']}".strip()] if p),
                 d=d, when=x['when'], cost=x['cost'], ages=x['ages'], body=x['body'], tip=x['tip'], host=x['host'][0], hosturl=x['host'][1], signup=x['signup'])
        S.CHECKED = x['checked']
        cid, h, m = S.card(e, T); cards[cid] = h; meta[cid] = m
    os.makedirs(OUT, exist_ok=True)
    json.dump({'las-vegas': {'cards': cards, 'meta': meta}}, open(OUT + '/cards.json', 'w'), ensure_ascii=False)
    print('las-vegas', len(cards), 'cards:', ', '.join(cards))
