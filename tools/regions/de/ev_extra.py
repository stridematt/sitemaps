"""Delaware, Dec 10 2026: an event page the importer left out that belongs on the state guide (state-autopilot 3b).
The Santa Claus Express was left out as a copy of the Holiday Lights Express: both event pages linked the same Visit
Wilmington page with the same first date. It is its own train, so its card is built here with the railroad's own page as
the host and the railroad's schedule (wwrr.com/schedule, read Dec 10 2026) for the days and first departures.
Writes events_extra.json in the events_import.json layout. Usage: python3 ev_extra.py <event page dir> <split.json>"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse  # noqa: F401  (replaces I.parse with the long-run date reader)
I.TODAY = '2026-12-10'
pages, split = sys.argv[1:3]
S = json.load(open(split)); S.pop('_', None)
TOWN = {f'/christmas-events/{t}-de': g for g, ts in S.items() for t in ts.split()}
FROM = {'santa-claus-express-wilmington-de': '/christmas-events/wilmington-de'}
BODY = {
 'santa-claus-express-wilmington-de': [
   'The Wilmington and Western Railroad&rsquo;s Santa Claus Express is a 1.5-hour round trip from Greenbank Station to Ashland and back, pulled by a historic diesel or one of the railroad&rsquo;s antique steam locomotives. Santa rides along, greets everyone on board and gives every child a treat.',
   'Trains leave at 12:30, 2 and 3:30 pm on Saturdays and Sundays, December 12, 13, 19 and 20, with morning trains on December 24. Coach seats are $27 for adults, $26 for seniors and $25 for children 2 to 12; under 2 ride free. Seats are reserved and assigned.'],
}
TIP = {'santa-claus-express-wilmington-de': 'Some departures are already on a waitlist, so we would book the first open time on the railroad&rsquo;s schedule and bring a camera for Santa&rsquo;s walk through the coach.'}
COST = {'santa-claus-express-wilmington-de': 'Adults $27, seniors $26, children 2 to 12 $25, under 2 free'}
HOST = {'santa-claus-express-wilmington-de': ('Wilmington and Western Railroad', 'https://wwrr.com/santa-claus-express/')}
D = {'santa-claus-express-wilmington-de': [[x, '12:30', '', ''] for x in ('2026-12-12', '2026-12-13', '2026-12-19', '2026-12-20')] + [['2026-12-24', '10:30', '', '']]}
WHEN = {'santa-claus-express-wilmington-de': 'Saturdays and Sundays, December 12, 13, 19 and 20, 2026, at 12:30, 2 and 3:30 pm; Thursday, December 24 from 10:30 am'}
out = {}
for s, cp in FROM.items():
    e, why = I.parse(open(os.path.join(pages, s + '.html'), encoding='utf-8').read(), s)
    assert e, (s, why)
    e['body'] = BODY[s]
    n = I.name(e)
    e['n'] = I.ent(I.voice(n, e['raw_name'])); e['ty'] = I.types(e)
    e['tip'] = TIP[s]
    e['when'] = I.ent(I.voice(e['when'])); e['cost'] = I.ent(COST.get(s) or I.voice(e['cost'] or 'No price listed by the host')); e['ages'] = I.ent(I.voice(e['ages']))
    e['host'] = HOST.get(s) or (I.ent(I.voice(e['host'][0] or e['venue'])), e['host'][1])
    if s in D: e['d'] = D[s]
    if s in WHEN: e['when'] = WHEN[s]
    e['signup'] = 'Free; details on the host&rsquo;s page' if e['free'] else 'Tickets and details on the host&rsquo;s page'
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"DE {e['zip']}"] if x.strip())
    e['from'] = cp
    out.setdefault(TOWN[cp], []).append(e)
json.dump(out, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in out.items()})
