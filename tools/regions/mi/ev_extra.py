"""Michigan pass 2, Dec 10 2026: event pages the importer left out that belong on the state guide (state-autopilot 3b; the
Colorado and Ohio lessons). Writes p2/events_extra.json in the events_import.json layout.
- Walk Through the Lights at Gull Meadow Farms (Richland): its event page has no date list (one range in its facts, November
  28 to December 27), so the importer read only opening night and called it over. One range row from the facts.
- Lead events of the city guides, reused as cards on the state guide (the same event pages, rechecked on their hosts the same
  day, as Ohio and Tennessee did): Winter Wonderland at the Gilmore Car Museum (Hickory Corners, on the Grand Rapids guide but in
  the Kalamazoo and Battle Creek corner of the state), Wonderland of Lights at Potter Park Zoo (Lansing) and the Christmas Lite
  Show drive-thru in Comstock Park (Grand Rapids). The pass 1 region guides' leads (the Big Bright Light Show, Wild Lights at
  the Detroit Zoo, Holiday Nights in Greenfield Village, Wayne County LightFest) come from ev_mi_all.py.
Usage: python3 ev_extra.py <event page dir>"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse  # noqa: F401
pages = sys.argv[1]
ST_G = '/michigan-events/best-christmas-activities'
REUSE = ['winter-wonderland-at-gilmore-car-museum-hickory-corners-mi', 'wonderland-of-lights-lansing-mi', 'christmas-lite-show-drive-thru-comstock-park-mi']
D = {'walk-through-the-lights-richland-mi': [['2026-11-28', '', '', '2026-12-27']]}
out = {}
for s in REUSE + list(D):
    I.TODAY = '2026-11-01' if s in D else '2026-12-11'
    e, why = I.parse(open(os.path.join(pages, s + '.html'), encoding='utf-8').read(), s)
    assert e, (s, why)
    if s in D: e['d'] = D[s]
    e['n'] = I.name(e)
    e['ty'] = I.types(e); e['n'] = I.ent(I.voice(e['n'], e['raw_name']))
    e['body'] = [I.ent(I.voice(x, e['raw_name'])) for x in e['body']]
    e['tip'] = I.ent(I.voice(e['tip'] or 'Check the host’s page for the latest times before you go.', e['raw_name']))
    e['when'] = I.ent(I.voice(e['when'])); e['cost'] = I.ent(I.voice(e['cost'] or 'No price listed by the host')); e['ages'] = I.ent(I.voice(e['ages']))
    e['host'] = (I.ent(I.voice(e['host'][0] or e['venue'])), e['host'][1])
    e['signup'] = 'Free; details on the host&rsquo;s page' if e['free'] else 'Tickets and details on the host&rsquo;s page'
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"MI {e['zip']}"] if x.strip())
    e['from'] = ST_G
    out.setdefault(ST_G, []).append(e)
json.dump(out, open(os.path.join(H, 'p2', 'events_extra.json'), 'w'), indent=1, ensure_ascii=False)
print({k: len(v) for k, v in out.items()})
