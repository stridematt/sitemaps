"""Arizona, Dec 10 2026: event pages the importer left out that belong on a guide (state-autopilot 3b; the Washington lesson
on the duplicate rule). Writes events_extra.json in the events_import.json layout.
- The Rinq, Goodyear's free skating rink on Civic Square, shares the City of Goodyear's events page and first date with
  Holidays on the Square, so the duplicate rule dropped it; it is a separate event (December weekends into January 3).
Left out on purpose: Movie in the Park, The Santa Clause 2 (Apache Junction) and the Grinch plate paint night at As You
Wish Pottery in Surprise: their event pages have no host link, so there is no host page to check them on.
Usage: python3 ev_extra.py <event page dir> <split.json>"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse  # noqa: F401  (replaces I.parse with the long-run date reader)
I.TODAY = '2026-12-10'
pages, split = sys.argv[1:3]
S = json.load(open(split)); S.pop('_', None)
TOWN = {f'/christmas-events/{t}-az': g for g, ts in S.items() for t in ts.split()}
FROM = {'the-rinq-free-ice-skating-goodyear-az': '/christmas-events/goodyear-az'}
BODY = {}
out = {}
for s, cp in FROM.items():
    e, why = I.parse(open(os.path.join(pages, s + '.html'), encoding='utf-8').read(), s)
    assert e, (s, why)
    if s in BODY: e['body'] = BODY[s]
    n = I.name(e)
    e['n'] = I.ent(I.voice(n, e['raw_name'])); e['ty'] = I.types(e)
    e['body'] = [I.ent(I.voice(x, e['raw_name'])) for x in e['body']]
    e['tip'] = I.ent(I.voice(e['tip'] or 'Check the host’s page for the latest times before you go.', e['raw_name']))
    e['when'] = I.ent(I.voice(e['when'])); e['cost'] = I.ent(I.voice(e['cost'] or 'No price listed by the host')); e['ages'] = I.ent(I.voice(e['ages']))
    e['host'] = (I.ent(I.voice(e['host'][0] or e['venue'])), e['host'][1])
    e['signup'] = 'Free; details on the host&rsquo;s page' if e['free'] else 'Tickets and details on the host&rsquo;s page'
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"AZ {e['zip']}"] if x.strip())
    e['from'] = cp
    out.setdefault(TOWN[cp], []).append(e)
json.dump(out, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in out.items()})
