"""Tennessee, Dec 9 2026: the suburb events that move onto the existing city guides (Nashville: Franklin, Brentwood,
Gallatin, Hendersonville, Murfreesboro, Mt. Juliet, Lebanon and more; Memphis: Germantown, Collierville, Bartlett, Arlington), as cards in the guide's own layout
(tools/regions/al/suburb_cards.py), from the event pages (events_import.json) after the Dec 9 recheck (recheck.json).
Each card keeps the day it was checked.
Usage: python3 flagship_cards.py <city key> <guide post json>   (writes /tmp/tn-extra/cards.json; then run
  RTT_EXTRA=/tmp/tn-extra/cards.json RTT_EVCACHE=<event page dir>/ python3 tools/flagship/batch/add_cards.py ...)"""
import sys, os, json, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'al')); sys.path.insert(0, H)
import suburb_cards as S
from ev_tn_all import A
TODAY = '2026-12-10'
if __name__ == '__main__':
    key, post = sys.argv[1:3]
    T = S.template(json.load(open(post))['item']['body'])
    # the cards as ev_tn_all.py leaves them: recheck applied, costs cleaned, FareHarbor links carrying our code
    xs = [x for x in A if x['g'] == f'/tennessee-events/{key}/best-christmas-activities']
    cards, meta = {}, {}
    for x in xs:
        d = [r for r in x['d'] if (r[3] or r[0]) >= TODAY]
        if not d: continue
        wk = any(datetime.date.fromisoformat(r[0]).weekday() >= 5 for r in d)
        e = dict(slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'].split()[0],
                 fl=' '.join(f for f, on in [('free', x['free']), ('weekend', wk)] if on),
                 l=', '.join(p for p in [x['venue'], x['street'] if x['street'] != x['town'] else '', f"{x['town']}, TN {x['zip']}".strip()] if p),
                 d=d, when=x['when'], cost=x['cost'], ages=x['ages'], body=x['body'], tip=x['tip'], host=x['host'][0], hosturl=x['host'][1], signup=x['signup'])
        S.CHECKED = x['checked']
        cid, h, m = S.card(e, T); cards[cid] = h; meta[cid] = m
    os.makedirs('/tmp/tn-extra', exist_ok=True)
    out = '/tmp/tn-extra/cards.json'
    allc = json.load(open(out)) if os.path.exists(out) else {}
    allc[key] = {'cards': cards, 'meta': meta}
    json.dump(allc, open(out, 'w'), ensure_ascii=False)
    print(key, len(cards), 'cards')
