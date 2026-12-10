"""Maine, Dec 10 2026: an event page the importer left out that belongs on the state guide (state-autopilot 3b).
The Boothbay Railway Village's North Pole Express has a host link and dates, but the importer read no about text from
its event page, so the body is written here from the museum's own page (railwayvillage.org, read Dec 10 2026).
Writes events_extra.json in the events_import.json layout. Usage: python3 ev_extra.py <event page dir> <split.json>"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse  # noqa: F401  (replaces I.parse with the long-run date reader)
I.TODAY = '2026-12-10'
pages, split = sys.argv[1:3]
S = json.load(open(split)); S.pop('_', None)
TOWN = {f'/christmas-events/{t}-me': g for g, ts in S.items() for t in ts.split()}
FROM = {'north-pole-express-boothbay-me': '/christmas-events/boothbay-me'}
BODY = {
 'north-pole-express-boothbay-me': [
   'The Boothbay Railway Village Museum runs its North Pole Express on Saturdays and Sundays, December 12, 13, 19 and 20, 2026. Families start in the 1912 Freeport Station by the wood stove, write a letter to Santa, then ride the village train through grounds dressed as a winter forest.',
   'At Thorndike Station, the North Pole, Santa climbs aboard to greet everyone, and every child gets a keepsake. The grounds are open 10:30 am to 4:30 pm, and trains leave eight times a day from 10:45 am. Tickets are $21 for everyone 3 and up, sold only online and in advance.'],
}
TIP = {'north-pole-express-boothbay-me': 'Tickets are online only, so we would book before the drive; check in at Freeport Station as soon as you arrive.'}
COST = {'north-pole-express-boothbay-me': '$21 a person ages 3 and up; under 3 free on a lap'}
HOST = {'north-pole-express-boothbay-me': ('Boothbay Railway Village', 'https://railwayvillage.org/north-pole-express/')}
D = {'north-pole-express-boothbay-me': [[x, '10:45', '16:30', ''] for x in ('2026-12-12', '2026-12-13', '2026-12-19', '2026-12-20')]}
WHEN = {'north-pole-express-boothbay-me': 'Saturdays and Sundays, December 12, 13, 19 and 20, 2026; trains from 10:45 am, grounds open 10:30 am to 4:30 pm'}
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
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"ME {e['zip']}"] if x.strip())
    e['from'] = cp
    out.setdefault(TOWN[cp], []).append(e)
json.dump(out, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in out.items()})
