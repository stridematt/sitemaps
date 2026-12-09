"""Oregon, Dec 9 2026: the Portland suburbs' events that move onto the Portland city guide (Gresham, Happy Valley,
Milwaukie, Oregon City, Sandy, Lake Oswego, West Linn), as cards in the guide's own layout (tools/regions/al/suburb_cards.py),
from the event pages (events_import.json) after the Dec 9 recheck (recheck.json). Each card keeps the day it was checked.
The suburbs' other events were already cards on the Portland guide.
Usage: python3 portland_cards.py <portland guide post json>   (writes /home/claude/extra/cards.json for add_cards.py)"""
import sys, os, json, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'al')); sys.path.insert(0, H)
import suburb_cards as S
from ev_or_all import recheck
TODAY = '2026-12-10'
if __name__ == '__main__':
    post = sys.argv[1]
    T = S.template(json.load(open(post))['item']['body'])
    xs = json.load(open(os.path.join(H, 'events_import.json')))['/oregon-events/portland/best-christmas-activities']
    cards, meta = {}, {}
    for x in filter(None, map(recheck, xs)):
        d = [r for r in x['d'] if (r[3] or r[0]) >= TODAY]
        if not d: continue
        wk = any(datetime.date.fromisoformat(r[0]).weekday() >= 5 for r in d)
        e = dict(slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'].split()[0],
                 fl=' '.join(f for f, on in [('free', x['free']), ('weekend', wk)] if on),
                 l=', '.join(p for p in [x['venue'], x['street'] if x['street'] != x['town'] else '', f"{x['town']}, OR {x['zip']}".strip()] if p),
                 d=d, when=x['when'], cost=x['cost'], ages=x['ages'], body=x['body'], tip=x['tip'], host=x['host'][0], hosturl=x['host'][1], signup=x['signup'])
        S.CHECKED = x['checked']
        cid, h, m = S.card(e, T); cards[cid] = h; meta[cid] = m
    os.makedirs('/home/claude/extra', exist_ok=True)
    json.dump({'portland': {'cards': cards, 'meta': meta}}, open('/home/claude/extra/cards.json', 'w'), ensure_ascii=False)
    print('portland', len(cards), 'cards')
