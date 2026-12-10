"""Louisiana, Dec 10 2026: the suburb events that move onto the New Orleans city guide (Metairie, Kenner, Harahan, Terrytown,
Arabi, St. Bernard, Destrehan, Luling) and the Shreveport city guide (Bossier City, Haughton, Minden, Belcher, Greenwood,
Plain Dealing), as cards in each guide's own layout (tools/regions/al/suburb_cards.py), from the event pages
(events_import.json) after the Dec 10 recheck (recheck.json, through ev_la_all.py). Each card keeps the day it was checked.
Copied from tools/regions/md/flagship_cards.py.
Usage: python3 flagship_cards.py <guide post json> <nola|shv>   (writes $RTT_EXTRA, default /tmp/la-extra/<key>.json; then run
  RTT_EXTRA=/tmp/la-extra/nola.json RTT_EVCACHE=/tmp/la-pages/ python3 tools/flagship/batch/add_cards.py <guide post json> nola \\
    https://www.rallytakesthetrain.com/louisiana-events/new-orleans/best-christmas-activities LA tools/regions/la/pages/new-orleans-city-guide-gated.html)"""
import sys, os, json, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'al')); sys.path.insert(0, H)
import suburb_cards as S
from ev_la_all import pick
if __name__ == '__main__':
    post, key = sys.argv[1], sys.argv[2]
    T = S.template(json.load(open(post))['item']['body'])
    cards, meta = {}, {}
    for x in pick(key):
        d = x['d']
        wk = any(datetime.date.fromisoformat(r[0]).weekday() >= 5 for r in d)
        e = dict(slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'].split()[0],
                 fl=' '.join(f for f, on in [('free', x['free']), ('weekend', wk)] if on),
                 l=', '.join(p for p in [x['venue'], x['street'] if x['street'] != x['town'] else '', f"{x['town']}, LA {x['zip']}".strip()] if p),
                 d=d, when=x['when'], cost=x['cost'], ages=x['ages'], body=x['body'], tip=x['tip'], host=x['host'][0], hosturl=x['host'][1], signup=x['signup'])
        S.CHECKED = x['checked']
        cid, h, m = S.card(e, T); cards[cid] = h; meta[cid] = m
    out = os.environ.get('RTT_EXTRA', f'/tmp/la-extra/{key}.json')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    json.dump({key: {'cards': cards, 'meta': meta}}, open(out, 'w'), ensure_ascii=False)
    print(key, len(cards), 'cards')
