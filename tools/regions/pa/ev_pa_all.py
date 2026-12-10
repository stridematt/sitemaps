"""Pennsylvania: every card on the pass 1 Pennsylvania guides (Dec 9 2026, state autopilot, pass 1 the east;
docs/pennsylvania-regions.md). Built from the event pages by tools/regions/ev_import_state.py (events_import.json, with
tools/regions/evparse.py for long runs) and the Dec 9 recheck of each host's page (recheck.json): dropped events are left
off, carried ones keep the day their event page was checked, the rest are dated Dec 9. Eight lead events the Philadelphia
city guide already carries (Longwood, Sesame Place, Linvilla, Shady Brook, Elmwood Park Zoo, the New Hope and West Chester
railroads, Christkindlmarkt) also get a card on their region guide; they are marked lead=True in events_import.json.
Each guide's region module picks its cards with pick(g)."""
import os, json, re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'PA'
G = '/pennsylvania-events/{}/best-christmas-activities'
GK = {G.format('philadelphia-suburbs'): 'ps', G.format('lehigh-valley'): 'lv'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

# fixes from the Dec 9 host recheck (the host's page wins over the event page)
_FIX = {
    # Abington Township: Sunday, December 13, 4 to 7 pm; December 20 is only the rain date
    'christmas-in-keswick-village-glenside-pa': dict(d=[['2026-12-13', '16:00', '19:00', '']]),
    # the library spells the author Lydia Cohn
    'holiday-storytime-with-local-author-lydia-cohen-kennett-square-pa': dict(n='Holiday Storytime with Local Author Lydia Cohn in Kennett Square'),
    # Delaware County does not print nightly hours for the Rose Tree lights: no start or end times
    'rose-tree-festival-of-lights-at-rose-tree-park-media-pa': dict(d=[['2026-12-10', '', '', ''], ['2026-12-12', '', '', ''], ['2026-12-13', '', '', '']]),
    # ZIP codes the event pages left out (Centre Square in Easton is 18042; Coca-Cola Park is in 18109)
    'colorful-christmas-at-crayola-experience-easton-pa': dict(zip='18042', geo='Easton, PA 18042'),
    'easton-winter-village-pa': dict(zip='18042', geo='Centre Square, Easton, PA 18042'),
    # Dec 9 2026 (#984): names that keep their place words, so the Worker's description can name them (a bare "Wild Lights"
    # or "Illumination" reads as a generic name and is dropped)
    'wild-lights-at-elmwood-park-zoo-norristown-pa': dict(n='Elmwood Park Zoo Wild Lights in Norristown'),
    'illumination-at-coca-cola-park-allentown-pa': dict(n='Coca-Cola Park Illumination in Allentown', zip='18109', geo='Coca-Cola Park, Allentown, PA 18109'),
    # the library's title ends in two exclamation marks, which the importer turned into stops
    'lolly-hopwood-kids-winter-concert-southampton-pa': dict(n='Lolly Hopwood Kids Winter Concert in Southampton'),
}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    x.update(_FIX.get(x['slug'], {}))
    # the tea room is closed on Christmas Day (its card says so); no row for it
    x['d'] = [r for r in x['d'] if not (x['slug'] == 'winter-wonderland-tea-wayne-pa' and r[0] == '2026-12-25')]
    u = x['host'][1]
    if 'fareharbor.com' in u and 'rallytakesthetrain-usd' not in u:
        u += ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
        x['host'] = (x['host'][0], u)
    return x

_NOPRICE = re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er.?s? (page|site)|see the host page for prices|ticketed|check with .*|tickets required|general admission)\.?$', re.I)

def card(g, x):
    return dict(g=g, slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'], venue=x['venue'], street=x['street'],
                loc=x['loc'], zip=x['zip'], geo=x['geo'], d=x['d'], when=x['when'],
                cost='No price listed by the host' if _NOPRICE.match(x['cost'].strip()) else x['cost'], free=x['free'], ages=x['ages'],
                body=x['body'], tip=x['tip'], host=tuple(x['host']), signup=x['signup'], checked=x['checked'], imported=True,
                new=False, src=x['host'][1], lat=None, lng=None, lead=x.get('lead', False))

A = []
for _cp, _xs in json.load(open(os.path.join(H, 'events_import.json'))).items():
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(card(GK[_cp], _x))

def pick(g):
    return [e for e in A if e['g'] == g]
E = A  # dryrun_sql.py reads E

# Pennsylvania pass 2 (finish, Dec 10 2026; docs/pennsylvania-regions.md "Pass 2"): the Harrisburg, Hershey and York region
# guide ('hh'), the state guide ('pa') and the suburb cards for the Pittsburgh and Lancaster city guides (keyed by the guide's
# path; flagship_cards.py builds them). From events_import2.json (the town pages' event pages), events_extra2.json (lead events
# reused from the city guides: Hershey's three on the region guide, five on the state guide) and the Dec 10 recheck
# (recheck2.json). ev_new2.py adds the two new event pages. Cards whose last date is before FIRST_DAY are left off.
GK2 = {G.format('harrisburg-hershey'): 'hh', '/pennsylvania-events/best-christmas-activities': 'pa'}
_RC2 = json.load(open(os.path.join(H, 'recheck2.json')))
FIRST_DAY = '2026-12-11'
_FIX2 = {
    # the library lists no fee for its programs but does not say free
    'christmas-tree-clay-pot-craft-york-pa': dict(cost='No fee listed by the library'),
    # Morris Arboretum's Nighttime Express is sold out; this card is the daytime railway
    'holiday-garden-railway-at-morris-arboretum-philadelphia-pa': dict(n='Holiday Garden Railway at Morris Arboretum'),
}
# event pages that cut their first sentence at "Mrs." (the Maryland lesson): the sentence restored from the rest of the page
_FIRST2 = {'mrs-claus-returns-again-mechanicsburg-pa': ('Claus back to', 'Mrs. Claus is back at'),
           'santa-claus-hut-december-saturdays-lock-haven-pa': ('and Mrs. Claus back to the Santa Claus Hut', 'Mr. and Mrs. Claus are back at the Santa Claus Hut'),
           'story-time-with-mrs-claus-york-pa': ('Claus leads', 'Mrs. Claus leads')}
# registration closed before the first publish day (sign-up shut December 9, by the card's own page)
_DROP2 = {'gingerbread-house-workshop-mechanicsburg-pa'}
def recheck2(x):
    if x['slug'] in _RC2['dropped'] or x['slug'] in _DROP2: return None
    x = dict(x)
    if x['slug'] not in _RC2['carried']: x['checked'] = _RC2['checked']
    if x['slug'] in _RC2['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    x.update(_FIX2.get(x['slug'], {}))
    if x['slug'] in _FIRST2:
        a, b = _FIRST2[x['slug']]; assert x['body'][0].startswith(a), x['slug']
        x['body'] = [b + x['body'][0][len(a):]] + x['body'][1:]
    u = x['host'][1]
    if 'fareharbor.com' in u and 'rallytakesthetrain-usd' not in u:
        u += ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
    x['host'] = (x['host'][0], u)
    return x

def _live(e):
    return max((r[3] or r[0]) for r in e['d']) >= FIRST_DAY

A2 = []
_IN2 = [json.load(open(os.path.join(H, f))) for f in ('events_import2.json', 'events_extra2.json')]
for _cp, _xs in [kv for d in _IN2 for kv in d.items()]:
    for _x in filter(None, map(recheck2, _xs)):
        c = card(GK2.get(_cp, _cp), _x)
        if _live(c): A2.append(c)
# words the gate catches in card text (proper names keep theirs: "Enchanted Lights: A Magical Holiday Stroll" is in allow_magic)
for _e in A2:
    for _a, _b in [('in the heart of', 'in')]:
        _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)
from ev_new2 import NEW as _NEW2
A2 += [dict(e, lead=False) for e in _NEW2]
# the biggest events of the pass 1 region guides, reused as cards on the state guide (the same event pages and cards)
REUSE_P1 = ['a-longwood-christmas-kennett-square-pa', 'wild-lights-at-elmwood-park-zoo-norristown-pa', 'christkindlmarkt-bethlehem-pa', 'illumination-at-coca-cola-park-allentown-pa']
# the region guide's two Hershey leads, reused on the state guide
REUSE_HH = ['hersheypark-christmas-candylane-pa', 'the-christmas-tree-showcase-at-hershey-gardens-pa']

def pick2(g):
    out = [e for e in A2 if e['g'] == g]
    if g == 'pa':
        out += [dict(e, g='pa') for s in REUSE_P1 for e in A if e['slug'] == s]
        out += [dict(e, g='pa') for s in REUSE_HH for e in A2 if e['slug'] == s]
    return out
