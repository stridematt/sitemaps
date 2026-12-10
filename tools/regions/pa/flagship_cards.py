"""Pennsylvania pass 2, Dec 10 2026: the suburb events that move onto the Pittsburgh and Lancaster city guides (the towns are in
split.json), as cards in the guide's own layout (tools/regions/al/suburb_cards.py), from the event pages (events_import2.json)
after the Dec 10 recheck (recheck2.json, through ev_pa_all.py). Each card keeps the day it was checked.
Usage: python3 flagship_cards.py <city key> <guide post json>   (writes $RTT_EXTRA, default /tmp/pafin-extra-cards/cards.json; then
  RTT_EXTRA=/tmp/pafin-extra-cards/cards.json RTT_EVCACHE=<event page dir>/ python3 tools/flagship/batch/add_cards.py <guide post json> <city key> \\
    https://www.rallytakesthetrain.com/pennsylvania-events/<city key>/best-christmas-activities PA tools/regions/pa/pages/<city key>-city-guide-gated.html)"""
import sys, os, json, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'al')); sys.path.insert(0, H)
import suburb_cards as S
from ev_pa_all import pick2
if __name__ == '__main__':
    key, post = sys.argv[1:3]
    T = S.template(json.load(open(post))['item']['body'])
    cards, meta = {}, {}
    for x in pick2(f'/pennsylvania-events/{key}/best-christmas-activities'):
        d = x['d']
        wk = any(datetime.date.fromisoformat(r[0]).weekday() >= 5 for r in d)
        e = dict(slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'].split()[0],
                 fl=' '.join(f for f, on in [('free', x['free']), ('weekend', wk)] if on),
                 l=', '.join(p for p in [x['venue'], x['street'] if x['street'] != x['town'] else '', f"{x['town']}, PA {x['zip']}".strip()] if p),
                 d=d, when=x['when'], cost=x['cost'], ages=x['ages'], body=x['body'], tip=x['tip'], host=x['host'][0], hosturl=x['host'][1], signup=x['signup'])
        S.CHECKED = x['checked']
        cid, h, m = S.card(e, T); cards[cid] = h; meta[cid] = m
    out = os.environ.get('RTT_EXTRA', '/tmp/pafin-extra-cards/cards.json')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    allc = json.load(open(out)) if os.path.exists(out) else {}
    allc[key] = {'cards': cards, 'meta': meta}
    json.dump(allc, open(out, 'w'), ensure_ascii=False)
    print(key, len(cards), 'cards')
