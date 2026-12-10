"""Mississippi, Dec 10 2026: event pages the importer left out that belong on a guide (state-autopilot 3b). The page has
a host link and dates, but the importer read no about text from them, so the body is written here from the event page
and rechecked on the host's page (recheck.json). Writes events_extra.json in the events_import.json layout.
Usage: python3 ev_extra.py <event page dir> <split.json>"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse  # noqa: F401  (replaces I.parse with the long-run date reader)
I.TODAY = '2026-12-11'
pages, split = sys.argv[1:3]
S = json.load(open(split)); S.pop('_', None)
TOWN = {f'/christmas-events/{t}-ms': g for g, ts in S.items() for t in ts.split()}
FROM = {'reeds-tupelo-christmas-parade-ms': '/christmas-events/tupelo-ms'}
BODY = {
 'reeds-tupelo-christmas-parade-ms': [
   'Reed&rsquo;s Tupelo Christmas Parade rolls through downtown Tupelo after dark on Friday, December 11, 2026, from 6 to 8 pm. This is the 78th parade, run by the Downtown Tupelo Main Street Association and sponsored by Reed&rsquo;s Department Store.',
   'Expect marching bands, walking groups and lit floats along Main Street, and the night ends the way it always does, with Santa Claus on the last float. It is free to watch from the curb.'],
}
TIP = {'reeds-tupelo-christmas-parade-ms': 'Get downtown early for parking, bring chairs or a blanket for the curb, and stay to the end: Santa comes last.'}
out = {}
for s, cp in FROM.items():
    e, why = I.parse(open(os.path.join(pages, s + '.html'), encoding='utf-8').read(), s)
    assert e, (s, why)
    e['body'] = BODY[s]
    n = I.name(e)
    e['n'] = I.ent(I.voice(n, e['raw_name'])); e['ty'] = I.types(e)
    e['tip'] = TIP[s]
    e['when'] = I.ent(I.voice(e['when'])); e['cost'] = I.ent(I.voice(e['cost'] or 'No price listed by the host')); e['ages'] = I.ent(I.voice(e['ages']))
    e['host'] = (I.ent(I.voice(e['host'][0] or e['venue'])), e['host'][1])
    e['signup'] = 'Free; details on the host&rsquo;s page' if e['free'] else 'Tickets and details on the host&rsquo;s page'
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"MS {e['zip']}"] if x.strip())
    e['from'] = cp
    out.setdefault(TOWN[cp], []).append(e)
json.dump(out, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in out.items()})
