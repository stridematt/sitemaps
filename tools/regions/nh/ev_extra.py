"""New Hampshire, Dec 10 2026: an event page the importer left out that belongs on the state guide (state-autopilot 3b).
Astronaut Santa Day has a host link and its date, but the importer read no about text from it, so the body is written
here from the McAuliffe-Shepard Discovery Center's own page (checked Dec 10 2026). Writes events_extra.json in the
events_import.json layout. Usage: python3 ev_extra.py <event page dir> <split.json>"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse  # noqa: F401  (replaces I.parse with the long-run date reader)
I.TODAY = '2026-12-10'
pages, split = sys.argv[1:3]
S = json.load(open(split)); S.pop('_', None)
TOWN = {f'/christmas-events/{t}-nh': g for g, ts in S.items() for t in ts.split()}
FROM = {'astronaut-santa-day-concord-nh': '/christmas-events/concord-nh'}
BODY = {
 'astronaut-santa-day-concord-nh': [
   'Astronaut Santa splashes down at the McAuliffe-Shepard Discovery Center in Concord on Sunday, December 13, 2026, from 11 am to 4 pm. Families meet him by the space-flown shuttle tire on the second floor.',
   'The visit is included with general admission to the center. After meeting Santa there are holiday activities and exhibits, the Science Store, and a planetarium show for $7 a ticket.'],
}
TIP = {'astronaut-santa-day-concord-nh': 'The visit runs for five hours, so we would pick a time after lunch and pair it with a planetarium show.'}
COST = {'astronaut-santa-day-concord-nh': 'Included with general admission; planetarium shows $7 a ticket'}
out = {}
for s, cp in FROM.items():
    e, why = I.parse(open(os.path.join(pages, s + '.html'), encoding='utf-8').read(), s)
    assert e, (s, why)
    e['body'] = BODY[s]
    n = I.name(e)
    e['n'] = I.ent(I.voice(n, e['raw_name'])); e['ty'] = I.types(e)
    e['tip'] = TIP[s]
    e['when'] = I.ent(I.voice(e['when'])); e['cost'] = I.ent(COST.get(s) or I.voice(e['cost'] or 'No price listed by the host')); e['ages'] = I.ent(I.voice(e['ages']))
    e['host'] = (I.ent(I.voice(e['host'][0] or e['venue'])), e['host'][1])
    e['signup'] = 'Free; details on the host&rsquo;s page' if e['free'] else 'Tickets and details on the host&rsquo;s page'
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"NH {e['zip']}"] if x.strip())
    e['from'] = cp
    out.setdefault(TOWN[cp], []).append(e)
json.dump(out, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in out.items()})
