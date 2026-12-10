"""Ohio, Dec 10 2026: event pages the importer left out that belong on a guide (state-autopilot 3b; the Colorado lesson on
pages with no about text). Writes events_extra.json in the events_import.json layout.
- Children's Gingerbread House Workshop at Kingwood Center Gardens (Mansfield): its event page has no about text; written
  from Kingwood's own event page, read December 10, 2026.
- The biggest events of the four city guides, reused as lead cards on the state guide (the same event pages, rechecked on
  their hosts the same day, as Tennessee did): the Cincinnati Zoo's PNC Festival of Lights, the
  Columbus Zoo's Wildlights, the Cleveland Zoo's Wild Winter Lights, the Akron Zoo's Wild Lights and Castle Noel in Medina.
Left out on purpose: Santa Nights at Lakeview Park (Lorain): the event page lists Saturdays 5 to 7 pm, but Lorain County Metro
Parks' holiday page, read December 10, lists Santa Nights on Thursdays (December 3, 10 and 17, 6 to 8:30 pm) at its visitor
center, so the page contradicts the host. The two Cuyahoga County library Polar Express story times (North Olmsted, Olmsted
Falls) have no about text and the library calendar is drawn by script.
Usage: python3 ev_extra.py <event page dir> <split.json>"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse  # noqa: F401
I.TODAY = '2026-12-10'
pages, split = sys.argv[1:3]
S = json.load(open(split)); S.pop('_', None)
TOWN = {f'/christmas-events/{t}-oh': g for g, ts in S.items() for t in ts.split()}
ST_G = '/ohio-events/best-christmas-activities'
FROM = {'childrens-gingerbread-house-decorating-mansfield-oh': '/christmas-events/mansfield-oh'}
REUSE = ['pnc-festival-of-lights-cincinnati-oh', 'wildlights-powell-oh',
         'wild-winter-lights-presented-by-nopec-cleveland-oh', 'wild-lights-akron-oh', 'castle-noel-medina-oh']
FROM.update({x: ST_G for x in REUSE})
BODY = {'childrens-gingerbread-house-decorating-mansfield-oh': [
    'Kids build and decorate a fully edible gingerbread house at Kingwood Center Gardens, with gingerbread baked by 5 Points Bakery, royal icing and candies. Kingwood says to bring extra candy from home to make the house your own.',
    'One ticket covers up to two children and one adult working on one house together, and it includes admission to the gardens. An extra adult is $5 for non-members.']}
out = {}
for s, cp in FROM.items():
    e, why = I.parse(open(os.path.join(pages, s + '.html'), encoding='utf-8').read(), s)
    assert e, (s, why)
    if s in BODY: e['body'] = BODY[s]
    e['n'] = 'Children\u2019s Gingerbread House Workshop at Kingwood' if s in BODY else I.name(e)
    e['ty'] = I.types(e); e['n'] = I.ent(I.voice(e['n'], e['raw_name']))
    e['body'] = [I.ent(I.voice(x, e['raw_name'])) for x in e['body']]
    e['tip'] = I.ent(I.voice(e['tip'] or 'Check the host’s page for the latest times before you go.', e['raw_name']))
    e['when'] = I.ent(I.voice(e['when'])); e['cost'] = I.ent(I.voice(e['cost'] or 'No price listed by the host')); e['ages'] = I.ent(I.voice(e['ages']))
    e['host'] = (I.ent(I.voice(e['host'][0] or e['venue'])), e['host'][1])
    e['signup'] = 'Free; details on the host&rsquo;s page' if e['free'] else 'Tickets and details on the host&rsquo;s page'
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"OH {e['zip']}"] if x.strip())
    e['from'] = cp
    out.setdefault(TOWN.get(cp, cp), []).append(e)
json.dump(out, open(os.path.join(H, 'events_extra.json'), 'w'), indent=1, ensure_ascii=False)
print({k: len(v) for k, v in out.items()})
