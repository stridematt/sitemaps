"""New Mexico: every card for the New Mexico state guide and the Albuquerque city guide's new suburb cards (Dec 10 2026, state
autopilot, one pass; docs/new-mexico-regions.md). Built from the event pages by tools/regions/ev_import_state.py
(events_import.json), ev_extra.py (events_extra.json, the two Christmas on the Pecos pages in Carlsbad) and events_reuse.json (the
Albuquerque guide's Santa Fe events and River of Lights, imported again with an empty guides folder so the state guide can lead
with them, the Maryland lesson), each through the Dec 10 recheck of its host's page (recheck.json). Free only where the host says free."""
import os, json, re as _re, sys as _sys
H = os.path.dirname(os.path.abspath(__file__))
ST = 'NM'
ABQ = '/new-mexico-events/albuquerque/best-christmas-activities'
GK = {ABQ: 'abq', '/new-mexico-events/best-christmas-activities': 'nm'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))
_LIB = ('santafelibrary.org', 'edgewood-nm.gov/events/ornament')

# Dec 10 2026: D1 free flags to bring to the host recheck (both editions and page_detail): NULL where the host does not say
# free, 1 where it does (Old Mesilla's carols, "Price: Free" on Visit Las Cruces)
FREE_NULL = {'50th-annual-las-posadas-on-the-santa-fe-plaza-nm': 'RTT-0029875', 'christmas-eve-farolito-walk-on-canyon-road-santa-fe-nm': 'RTT-0029884',
             'ornament-decorating-at-edgewood-community-library-nm': 'RTT-0029899', 'santa-paws-and-mrs-claws-holiday-pet-event-rio-rancho-nm': 'RTT-0017296'}
FREE_ONE = {'christmas-carols-and-luminarias-on-the-plaza-in-old-mesilla-nm': 'RTT-0017336'}
# The two Christmas on the Pecos event pages answer 200 on Squarespace but D1 marked them gone on Nov 28 with the town page's
# other rows; the SQL makes them live again so the cards' pages count (docs/new-mexico-regions.md)
RELIVE = ['christmas-on-the-pecos-boat-tours-carlsbad-nm', 'pecos-express-holiday-train-carlsbad-nm']

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC.get('hosts', {}): x['host'] = tuple(_RC['hosts'][x['slug']])
    if x['slug'] in _RC['no_free']:
        x['free'] = False
        lib = any(h in x['host'][1] for h in _LIB)
        x['cost'] = 'No fee listed by the library' if lib else 'No price listed by the host'
        x['signup'] = 'Details on the library&rsquo;s page' if lib else 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(not stated.*|price not listed|no fee listed|see host page|ticketed|tickets required.*|check the host.{1,12}s page|check website)\.?$', _re.I)
A = []
for _f in ('events_import.json', 'events_extra.json', 'events_reuse.json'):
    for _cp, _xs in json.load(open(os.path.join(H, _f))).items():
        if _cp not in GK: continue
        for _x in filter(None, map(recheck, _xs)):
            A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                          loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                          body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                          new=False, src=_x['host'][1], lat=None, lng=None, reused=_f == 'events_reuse.json'))
for _e in A:
    if _NOPRICE.match(_e['cost'].strip()): _e['cost'] = 'No price listed by the host'
    if any(h in _e['host'][1] for h in _LIB) and not _e['free'] and _e['cost'] == 'No price listed by the host': _e['cost'] = 'No fee listed by the library'

_sys.path.insert(0, os.path.join(H, '..', 'va'))
from ev_nova import days as _days
_X = {'2026-12-24'}
for _e in A:
    s = _e['slug']
    if s == 'christmas-on-the-pecos-boat-tours-carlsbad-nm':
        _e['d'] = _days('2026-12-11', '2026-12-31', lambda w, d: ('18:00', '21:30'), skip=_X)
        _e['when'] = 'Nightly through December 31, 2026 (closed December 24), departures 6 to 9:30 pm'
        _e['cost'] = '$20 ages 13 and up, $15 ages 3 to 12, $10 service members, 2 and under free on a lap'
    if s == 'pecos-express-holiday-train-carlsbad-nm':
        _e['d'] = _days('2026-12-11', '2026-12-31', lambda w, d: ('18:00', '21:45'), skip=_X)
        _e['when'] = 'Nightly through December 31, 2026 (closed December 24), departures 6 to 9:45 pm'
        _e['cost'] = '$15 ages 13 and up, $10 ages 3 to 12 and service members, 2 and under free on a lap'
    if s == 'la-luz-de-las-noches-santa-fe-nm':   # never a range row that starts in the future: one row per open night
        _e['d'] = _days('2026-12-17', '2026-12-31', lambda w, d: ('16:30', '19:30'), skip={'2026-12-24', '2026-12-25'})
        _e['when'] = 'December 17 to 31, 2026 (closed December 24 and 25), 4:30 to 7:30 pm nightly'
    if s == 'kids-make-a-gingerbread-house-santa-fe-nm':   # the host page is the December 12 session
        _e['d'] = [['2026-12-12', '14:00', '15:30', '']]; _e['when'] = 'Saturday, December 12, 2026, 2 to 3:30 pm'
        _e['n'] = 'Kids Make a Gingerbread House in Santa Fe'
    if s == 'christmas-carols-and-luminarias-on-the-plaza-in-old-mesilla-nm':
        _e['free'] = True; _e['cost'] = 'Free'; _e['signup'] = 'Free; details on the host&rsquo;s page'
    if s == 'santa-paws-and-mrs-claws-holiday-pet-event-rio-rancho-nm':
        _e['cost'] = 'No entry price listed; the ugly sweater contest is $5 a pet, cash or check'
    if s == 'skate-dona-ana-las-cruces-nm': _e['src'] = _e['host'][1]

# Dec 10 2026 (Maryland lesson): bodies that open mid-thought get an opening sentence written from the same page
_LEAD = {
 'la-luz-de-las-noches-santa-fe-nm': 'La Luz de las Noches lights the Santa Fe Botanical Garden on Museum Hill from December 17 to 31, 2026, closed December 24 and 25, from 4:30 to 7:30 pm.',
 'skate-dona-ana-las-cruces-nm': 'Skate Dona Ana is a covered outdoor ice rink in Las Cruces, open November 20, 2026 to February 15, 2027.',
 'santa-fe-desert-chorales-pop-up-carols-nm': 'The Santa Fe Desert Chorale sings a free pop-up carol set at the Santa Fe Public Library on Wednesday, December 16, 2026, at 5:30 pm.',
 'santa-fe-symphony-string-quartet-holiday-storytime-nm': 'A Santa Fe Symphony string quartet plays at a holiday storytime at the Santa Fe Public Library on Monday, December 21, 2026, at 3 pm.',
 'santa-paws-and-mrs-claws-holiday-pet-event-rio-rancho-nm': 'Rio Rancho&rsquo;s Santa Paws and Mrs. Claws is a holiday pet event and adopt-a-thon at the Sabana Grande Recreation Center on Saturday, December 19, 2026, from 10 am to 2 pm, with pet photos and an ugly sweater contest.',
}
for _e in A:
    if _e['slug'] in _LEAD: _e['body'] = [_LEAD[_e['slug']] + ' ' + _e['body'][0]] + _e['body'][1:]

# a no_free card keeps no sentence that calls it free (Georgia lesson)
for _e in A:
    if _e['slug'] in _RC['no_free']:
        _cut = lambda t: ' '.join(x for x in _re.split(r'(?<=[.])\s+', t) if not _re.search(r'\bfree\b', x, _re.I))
        _e['body'] = [y for y in (_cut(x) for x in _e['body']) if y]; _e['tip'] = _cut(_e['tip']) or 'Check the host&rsquo;s page for the latest times before you go.'

_NAME = [('in the heart of', 'in')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
