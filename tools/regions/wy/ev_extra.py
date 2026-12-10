"""Wyoming, Dec 10 2026: two Cheyenne event pages the importer left out as 'already on a guide' (they share Visit Cheyenne's
Old West Holiday page and first date with Letter Writing with Santa's Elves, but they are different events: Santa's horses at
Kringle Ranch and photos with Santa and Mrs. Claus at the Whipple House). Read from their own event pages; checked on Visit
Cheyenne's page today (recheck.json). Writes events_extra.json in the events_import.json layout.
Usage: python3 ev_extra.py <event page dir> <split.json>"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse  # noqa: F401  (replaces I.parse with the long-run date reader)
I.TODAY = '2026-12-11'
pages, split = sys.argv[1:3]
S = json.load(open(split)); S.pop('_', None)
TOWN = {f'/christmas-events/{t}-wy': g for g, ts in S.items() for t in ts.split()}
FROM = {'meet-santas-horses-at-kringle-ranch-cheyenne-wy': '/christmas-events/cheyenne-wy',
        'photos-with-santa-and-mrs-claus-at-the-whipple-house-cheyenne-wy': '/christmas-events/cheyenne-wy'}
out = {}
for s, cp in FROM.items():
    e, why = I.parse(open(os.path.join(pages, s + '.html'), encoding='utf-8').read(), s)
    assert e, (s, why)
    n = I.name(e)
    e['n'] = I.ent(I.voice(n, e['raw_name'])); e['ty'] = I.types(e)
    e['body'] = [I.ent(I.voice(b)) for b in e['body']]; e['tip'] = I.ent(I.voice(e['tip'] or ''))
    e['when'] = I.ent(I.voice(e['when'])); e['cost'] = I.ent(I.voice(e['cost'] or 'No price listed by the host')); e['ages'] = I.ent(I.voice(e['ages'] or 'All ages'))
    e['host'] = (I.ent(I.voice(e['host'][0] or e['venue'])), e['host'][1])
    e['signup'] = 'Free; details on the host&rsquo;s page' if e['free'] else 'Details on the host&rsquo;s page'
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"WY {e['zip']}"] if x.strip())
    e['from'] = cp
    out.setdefault(TOWN[cp], []).append(e)
json.dump(out, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in out.items()})
