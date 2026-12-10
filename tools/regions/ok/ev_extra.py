"""Oklahoma, Dec 10 2026: event pages the importer left out that belong on a guide (state-autopilot 3b). Both pages have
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
TOWN = {f'/christmas-events/{t}-ok': g for g, ts in S.items() for t in ts.split()}
FROM = {'sapulpa-christmas-parade-of-lights-ok': '/christmas-events/sapulpa-ok', 'sweets-with-santa-tulsa-ok': '/christmas-events/tulsa-ok'}
BODY = {
 'sapulpa-christmas-parade-of-lights-ok': [
   'Sapulpa&rsquo;s Christmas Parade of Lights steps off at 6 pm on Saturday, December 12, 2026, in historic downtown Sapulpa, with lighted floats on Route 66 and Main Street after dark.',
   'The Sapulpa Chamber of Commerce runs it, and it is free to watch from the route; come early for a curb spot downtown.'],
 'sweets-with-santa-tulsa-ok': [
   'Sweets with Santa is a come and go morning at the Tulsa Zoo on Saturday, December 12, 2026, from 10 am to 1 pm in Rajan&rsquo;s Restaurant at the center of the Lost Kingdom.',
   'Families meet Santa for photos, join animal chats at 10:15, 11, 11:45 and 12:30, and make crafts and enrichment for the zoo&rsquo;s animals. Tickets are $12 a person ($7 for zoo members), free under 1; zoo admission is separate.'],
}
TIP = {'sapulpa-christmas-parade-of-lights-ok': 'The parade starts at 6 pm; we would park a few blocks off Main Street and walk in.',
       'sweets-with-santa-tulsa-ok': 'Pick the animal chat time that suits your child, then do the stations around it.'}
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
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"OK {e['zip']}"] if x.strip())
    e['from'] = cp
    out.setdefault(TOWN[cp], []).append(e)
json.dump(out, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in out.items()})
