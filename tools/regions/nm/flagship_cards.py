"""New Mexico, Dec 10 2026: the suburb events that move onto the Albuquerque city guide (Corrales, Edgewood, Los Lunas and Rio Rancho;
the guide already carries the Belen, Bernalillo and other suburb headliners), as cards in the guide's own layout (tools/regions/al/suburb_cards.py),
from the event pages (events_import.json) after the Dec 10 recheck (recheck.json, through ev_nm_all.py). Each card keeps
the day it was checked. Copied from tools/regions/ky/flagship_cards.py.
Usage: python3 flagship_cards.py <guide post json>   (writes $RTT_EXTRA, default /tmp/south1-nm-extra/cards.json; then run
  RTT_EXTRA=/tmp/south1-nm-extra/cards.json RTT_EVCACHE=/tmp/south1-nm-pages/ python3 tools/flagship/batch/add_cards.py <guide post json> albuquerque \\
    https://www.rallytakesthetrain.com/new-mexico-events/albuquerque/best-christmas-activities NM tools/regions/nm/pages/albuquerque-city-guide-gated.html)"""
import sys, os, json, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'al')); sys.path.insert(0, H)
import suburb_cards as S
from ev_nm_all import pick
if __name__ == '__main__':
    post = sys.argv[1]
    T = S.template(json.load(open(post))['item']['body'])
    cards, meta = {}, {}
    for x in pick('abq'):
        d = x['d']
        wk = any(datetime.date.fromisoformat(r[0]).weekday() >= 5 for r in d)
        e = dict(slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'].split()[0],
                 fl=' '.join(f for f, on in [('free', x['free']), ('weekend', wk)] if on),
                 l=', '.join(p for p in [x['venue'], x['street'] if x['street'] != x['town'] else '', f"{x['town']}, NM {x['zip']}".strip()] if p),
                 d=d, when=x['when'], cost=x['cost'], ages=x['ages'], body=x['body'], tip=x['tip'], host=x['host'][0], hosturl=x['host'][1], signup=x['signup'])
        S.CHECKED = x['checked']
        cid, h, m = S.card(e, T); cards[cid] = h; meta[cid] = m
    out = os.environ.get('RTT_EXTRA', '/tmp/south1-nm-extra/cards.json')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    json.dump({'albuquerque': {'cards': cards, 'meta': meta}}, open(out, 'w'), ensure_ascii=False)
    print('albuquerque', len(cards), 'cards')
