"""Michigan pass 2 (Dec 10 2026, state autopilot; docs/michigan-regions.md "Pass 2"): every card on the Michigan state guide and
the new cards for the Grand Rapids city guide.
Built from the event pages by tools/regions/ev_import_state.py (p2/events_import.json; p2/events_extra.json from ev_extra.py holds
Walk Through the Lights in Richland and three city guide leads reused here) and the Dec 10 recheck of each host's page
(p2/recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are dated
Dec 10. The pass 1 region guides' leads (ev_mi_all.py, checked Dec 9) are reused as lead cards too. Free only where the host
says free. Each guide's module picks its cards with pick(g)."""
import os, json, re, datetime
H = os.path.dirname(os.path.abspath(__file__))
ST = 'MI'
GK = {'/michigan-events/best-christmas-activities': 'mi', '/michigan-events/grand-rapids/best-christmas-activities': 'gr'}
_RC = json.load(open(os.path.join(H, 'p2', 'recheck.json')))
FIRST_DAY = '2026-12-11'   # the guides publish on December 10 or 11

def _days(a, b, fn):
    d, e, out = datetime.date.fromisoformat(a), datetime.date.fromisoformat(b), []
    while d <= e:
        r = fn(d)
        if r: out.append([d.isoformat(), r[0], r[1], ''])
        d += datetime.timedelta(days=1)
    return out

def recheck(x):
    s = x['slug']
    if s in _RC['dropped']: return None
    x = dict(x)
    if s not in _RC['carried']: x['checked'] = _RC['checked']
    if s in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    fx = _RC['dates'].get(s)
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    st = _RC['set'].get(s, {})
    if 'add' in st: x['d'] = x['d'] + st['add']
    if 'd' in st: x['d'] = st['d']
    if 'range' in st:
        a, b, t0, t1, t2 = st['range']
        x['d'] = _days(max(a, FIRST_DAY), b, lambda d: (t0, t2 if d.weekday() in (4, 5) else t1))
    for k in ('when', 'cost'):
        if k in st: x[k] = st[k]
    u = x['host'][1]
    if 'fareharbor.com' in u and 'rallytakesthetrain-usd' not in u:
        x['host'] = (x['host'][0], u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd')
    return x

_NOPRICE = re.compile(r'^(not stated( on the (page|city listing))?|price not (listed|stated)|no price listed on the organi[sz]er(?:&rsquo;|.)?s? (page|site)|see the host page for prices|'
                      r'ticketed|tickets required|check with .*|check the host.{1,12}s page|general admission|registration required|ticket price not shown on the page|'
                      r'see the .{3,60} for (details|prices))\.?$', re.I)

def card(g, x):
    return dict(g=g, slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'], venue=x['venue'], street=x['street'],
                loc=x['loc'], zip=x['zip'], geo=x['geo'], d=x['d'], when=x['when'],
                cost='No price listed by the host' if _NOPRICE.match(x['cost'].strip()) else x['cost'], free=x['free'], ages=x['ages'],
                body=x['body'], tip=x['tip'], host=tuple(x['host']), signup=x['signup'], checked=x['checked'], imported=True,
                new=False, src=x['host'][1], lat=None, lng=None)

# Byron Center is a Grand Rapids suburb, though its event page sat on the Byron (Shiawassee County) town page
_GOV = {'christmas-at-everetts-gardens-in-byron-center-mi': 'gr'}
A = []
for f in ('events_import.json', 'events_extra.json'):
    for _cp, _xs in json.load(open(os.path.join(H, 'p2', f))).items():
        for _x in filter(None, map(recheck, _xs)):
            A.append(card(_GOV.get(_x['slug'], GK[_cp]), _x))

# Card names in the plain form people search, and the voice fixes the gate checks
_REN = {'christmas-at-crossroads-holiday-magic-flint-mi': 'Christmas at Crossroads Village in Flint',
        'family-new-years-eve-party-at-gilmore-winter-wonderland-hickory-corners-mi': 'Family New Year&rsquo;s Eve Party at the Gilmore Car Museum',
        'winter-wonderland-at-gilmore-car-museum-hickory-corners-mi': 'Gilmore Car Museum Winter Wonderland in Hickory Corners',
        'photos-with-santa-and-mrs-claus-portage-mi': 'Photos with Santa and Mrs. Claus in Portage',
        'santa-visits-at-legendary-acres-hobby-farm-and-animal-rescue-howell-mi': 'Santa at Legendary Acres Farm in Howell'}
for _e in A:
    if _e['slug'] in _REN: _e['n'] = _REN[_e['slug']]
    for _a, _b in [('magical', 'festive'), ('Magical', 'Festive'), ('in the heart of', 'in')]:
        _e['body'] = [b.replace(_a, _b) for b in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)
_BODY0 = {'battle-creek-symphony-a-christmas-carol-mi': 'The Battle Creek Symphony plays A Christmas Carol at W.K. Kellogg Auditorium in downtown Battle Creek. Dan Nickerson narrates Scrooge&rsquo;s story, with the Shari Rarick Dancers and the Sojourner Truth Choir. The concert runs about 90 to 100 minutes.',
          'an-old-fashioned-christmas-hartland-mi': 'Families take a Santa number and do crafts while they wait. When the number is called, Santa is on the third floor. Anyone who brings a new, unwrapped toy for Toys for Tots is entered to win a Cromaine Family Swag Bag.',
          'photos-with-santa-and-mrs-claus-portage-mi': 'Santa and Mrs. Claus set up for family photos at the Celery Flats Historical Area, using the restored Hayloft Theatre and the amphitheatre as their holiday backdrop.'}
for _e in A:
    if _e['slug'] in _BODY0: _e['body'] = [_BODY0[_e['slug']]] + _e['body'][1:]
# "Holiday Magic" is part of Genesee County Parks' own name for Christmas at Crossroads (allow_magic in gate.json)

# The pass 1 region guides' leads, reused on the state guide (the same event pages, checked on their hosts December 9)
from ev_mi_all import A as _P1
REUSE1 = ['the-big-bright-light-show-rochester-mi', 'wild-lights-at-the-detroit-zoo-royal-oak-mi', 'holiday-nights-in-greenfield-village-dearborn-mi', 'wayne-county-lightfest-westland-mi']
A += [dict(e, g='mi') for s in REUSE1 for e in _P1 if e['slug'] == s]

def _live(e):
    return max((r[3] or r[0]) for r in e['d']) >= FIRST_DAY

def pick(g):
    return [e for e in A if e['g'] == g and _live(e)]
E = [e for e in A if e['slug'] not in REUSE1]   # dryrun_sql.py seeds these; the reused pass 1 cards are already stored
