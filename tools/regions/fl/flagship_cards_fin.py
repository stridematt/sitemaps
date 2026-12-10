"""Florida finish, Dec 10 2026 (state autopilot; the pass 1 script is flagship_cards.py): the suburb events that move onto the
existing city guides (Miami, West Palm Beach, Port Saint Lucie, Fort Myers, Sarasota, Tampa, St. Petersburg, Jacksonville), as
cards in the guide's own layout (tools/regions/al/suburb_cards.py), from the event pages (events_fin.json) after the Dec 10
recheck (recheck_fin.json). Each card keeps the day it was checked.
Usage: python3 flagship_cards_fin.py <city key> <guide post json>   (writes $RTT_EXTRA/cards.json for add_cards.py)"""
import sys, os, json, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'al')); sys.path.insert(0, H)
import suburb_cards as S
from ev_fin_all import cleaned
TODAY = '2026-12-11'   # cards for events that end on December 10 are left off: they are over by the time the guides publish
OUT = os.environ.get('RTT_EXTRA', '/home/claude/extra')   # Florida runs with its own folder so two states never share the file

if __name__ == '__main__':
    key, post = sys.argv[1:3]
    # the template is the guide's first card that shows all four facts (When, Where, Cost, Ages); Orlando's first card has three
    import re
    body = json.load(open(post))['item']['body']; T = None
    for m in re.finditer(r'<section class="rtt-pe-ride"', body):
        t = S.template(body[m.start():])
        if len(re.findall(r'<span class="rtt-xc__i" title="[^"]+">(<svg[\s\S]*?</svg>)</span>', t)) >= 4: T = t; break
    cards, meta = {}, {}
    for x in cleaned(f'/florida-events/{key}/best-christmas-activities'):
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
