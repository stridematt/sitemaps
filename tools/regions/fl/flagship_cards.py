"""Florida pass 1, Dec 9 2026: the suburb events that move onto an existing city guide (Orlando: Winter Park, Maitland,
Apopka, Ocoee, Kissimmee, St. Cloud, Celebration, Davenport; Port Orange: Daytona Beach, Ormond Beach, New Smyrna Beach, Edgewater), as
cards in the guide's own layout (tools/regions/al/suburb_cards.py), from the event pages (events_import.json) after the
Dec 9 recheck (recheck.json). Each card keeps the day it was checked.
Usage: python3 flagship_cards.py <city key> <guide post json>   (writes $RTT_EXTRA/cards.json, default /home/claude/extra, for add_cards.py)"""
import sys, os, json, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'al')); sys.path.insert(0, H)
import suburb_cards as S
from ev_fl_all import recheck
TODAY = '2026-12-10'
OUT = os.environ.get('RTT_EXTRA', '/home/claude/extra')   # Florida runs with its own folder so two states never share the file
from ev_fl_all import tidy
if __name__ == '__main__':
    key, post = sys.argv[1:3]
    # the template is the guide's first card that shows all four facts (When, Where, Cost, Ages); Orlando's first card has three
    import re
    body = json.load(open(post))['item']['body']; T = None
    for m in re.finditer(r'<section class="rtt-pe-ride"', body):
        t = S.template(body[m.start():])
        if len(re.findall(r'<span class="rtt-xc__i" title="[^"]+">(<svg[\s\S]*?</svg>)</span>', t)) >= 4: T = t; break
    xs = json.load(open(os.path.join(H, 'events_import.json')))[f'/florida-events/{key}/best-christmas-activities']
    cards, meta = {}, {}
    for x in filter(None, map(recheck, xs)):
        x = tidy(x)
        d = [r for r in x['d'] if (r[3] or r[0]) >= TODAY]
        if not d: continue
        wk = any(datetime.date.fromisoformat(r[0]).weekday() >= 5 for r in d)
        e = dict(slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'].split()[0],
                 fl=' '.join(f for f, on in [('free', x['free']), ('weekend', wk)] if on),
                 l=', '.join(p for p in [x['venue'], x['street'] if x['street'] != x['town'] else '', f"{x['town']}, FL {x['zip']}".strip()] if p),
                 d=d, when=x['when'], cost=x['cost'], ages=x['ages'], body=x['body'], tip=x['tip'], host=x['host'][0], hosturl=x['host'][1], signup=x['signup'])
        S.CHECKED = x['checked']
        cid, h, m = S.card(e, T); cards[cid] = h; meta[cid] = m
    os.makedirs(OUT, exist_ok=True)
    json.dump({key: {'cards': cards, 'meta': meta}}, open(OUT + '/cards.json', 'w'), ensure_ascii=False)
    print(key, len(cards), 'cards')
