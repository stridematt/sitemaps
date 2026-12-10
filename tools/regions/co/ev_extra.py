"""Colorado, Dec 9 2026: event pages the importer left out that belong on a guide (state-autopilot 3b; the Washington lesson
on the duplicate rule). Writes events_extra.json in the events_import.json layout.
- Santa's Workshop in Old Town Square (Fort Collins) and Cookies and Stories with Santa at the Colorado Christmas Bazaar
  (Centennial) share a host page and first date with another card (the Old Town Square rink, the Bazaar), so the duplicate
  rule dropped them; they are separate events.
- The Longmont Lights Holiday Parade's event page has no about text: written from the City of Longmont's event page
  (read December 9, 2026).
Left out on purpose: Santa and the Dinos (its only link is the visitor bureau's calendar, not the organizer) and the
Columbine Library's Grinch slime hour (no about text; the library calendar is drawn by script).
Usage: python3 ev_extra.py <event page dir> <split.json>"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse  # noqa: F401  (replaces I.parse with the long-run date reader)
I.TODAY = '2026-12-10'
pages, split = sys.argv[1:3]
S = json.load(open(split)); S.pop('_', None)
TOWN = {f'/christmas-events/{t}-co': g for g, ts in S.items() for t in ts.split()}
FROM = {'santas-workshop-in-old-town-square-fort-collins-co': '/christmas-events/fort-collins-co',
        'cookies-and-stories-with-santa-at-the-colorado-christmas-bazaar-centennial-co': '/christmas-events/centennial-co',
        'longmont-lights-holiday-parade-co': '/christmas-events/longmont-co'}
BODY = {'longmont-lights-holiday-parade-co': ['Longmont’s lighted parade comes down Main Street on Saturday, December 12, starting at 5 pm, with glowing floats, bands and dancers. The city calls this year’s parade Merry Memories.',
                                              'Roosevelt Park, at 700 Longs Peak Ave., has the city’s holiday lights display, so a walk through the park makes a second stop after the parade.']}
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
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"CO {e['zip']}"] if x.strip())
    e['from'] = cp
    out.setdefault(TOWN[cp], []).append(e)
json.dump(out, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in out.items()})
