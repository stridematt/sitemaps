"""Florida: every card on the Florida region guides (Dec 9 2026, state autopilot, pass 1 Orlando and Central Florida).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 9 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest
are dated today. See docs/state-autopilot.md section 3b. Each guide's region module picks its cards with pick(g)."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'FL'
GK = {'/florida-events/sanford/best-christmas-activities': 'sanford', '/florida-events/lake-county/best-christmas-activities': 'lake-county',
      '/florida-events/space-coast/best-christmas-activities': 'space-coast'}
_RC = json.load(open(os.path.join(H, 'recheck.json'))) if os.path.exists(os.path.join(H, 'recheck.json')) else {'dropped': {}, 'carried': [], 'no_free': [], 'checked': '2026-12-09'}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

# what the event pages say in several ways about a missing price, in one wording
_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed(,? registration required| on the organi[sz]er.?s? (page|site))?|see the host page for prices|'
                       r'see the city calendar listing for details?|check the host.?s page|ticketed|tickets required|general admission)\.?$', _re.I)
def tidy(x):
    if _NOPRICE.match(_re.sub(r'&rsquo;', "'", x['cost']).strip()): x['cost'] = 'No price listed by the host'
    return x

A = []
for _cp, _xs in json.load(open(os.path.join(H, 'events_import.json'))).items():
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        _x = tidy(_x)
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None))

# voice: banned phrases that came in from the event pages' own wording
_FIX = [('in the heart of Groveland', 'in downtown Groveland')]
for _e in A:
    for _a, _b in _FIX: _e['body'] = [x.replace(_a, _b) for x in _e['body']]
    # the event page gave the street as the venue too ("1025 West Minnesota Avenue, 1025 West Minnesota Avenue"); the host,
    # Stetson Baptist Church, is the venue at that address
    if _e['venue'] == _e['street'] and _e['slug'] == 'the-deland-christmas-light-show-fl': _e['venue'] = _e['host'][0]

# Harris Establishment Farms is open Friday to Sunday only (host page, Dec 9), so its card gets one row per open day, not a
# range row that would put it on every weekday
_HARRIS = [[d, '10:00', '16:00', ''] for d in ('2026-12-11', '2026-12-12', '2026-12-13', '2026-12-18', '2026-12-19', '2026-12-20')]
for _e in A:
    if _e['slug'] == 'christmas-at-the-farm-at-harris-establishment-farms-palm-bay-fl': _e['d'] = _HARRIS

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py reads E
