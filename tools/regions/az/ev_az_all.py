"""Arizona: every card on the Arizona region and state guides (Dec 10 2026, state autopilot, one pass).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 9 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. See docs/state-autopilot.md section 3b. Each guide's region module picks its cards with pick(g); the Tucson
and Scottsdale city guides take their suburbs' cards through flagship_cards.py. Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'AZ'
GK = {'/arizona-events/east-valley/best-christmas-activities': 'ev', '/arizona-events/west-valley/best-christmas-activities': 'wv',
      '/arizona-events/best-christmas-activities': 'az'}
_RC = json.load(open(os.path.join(H, 'recheck.json'))) if os.path.exists(os.path.join(H, 'recheck.json')) else {'dropped': {}, 'carried': [], 'no_free': [], 'checked': '2026-12-10'}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er.?s? (page|site)|see the host page for prices|ticketed|check with .*|check the host.{1,12}s page|tickets required|general admission)\.?$', _re.I)
_DUP = set()
A = []
_IN = [json.load(open(os.path.join(H, f))) for f in ('events_import.json', 'events_extra.json') if os.path.exists(os.path.join(H, f))]
for _cp, _xs in [kv for d in _IN for kv in d.items()]:
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, [x for x in _xs if x['slug'] not in _DUP])):
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None))
for _e in A:
    if _NOPRICE.match(_e['cost'].strip()) or _re.match(r'^No price listed on the organi[sz]er(&rsquo;|.)s (page|site)\.?$', _e['cost'].strip()) or _re.match(r'^Check the host(&rsquo;|.)s page\.?$', _e['cost'].strip()): _e['cost'] = 'No price listed by the host'
    if _e['town'].isupper(): _e['town'] = _e['town'].title(); _e['loc'] = _e['town']

# Dec 10 2026: proper names and phrases the importer's voice filter or the gate needs fixed (filled in after the import)
_NAME = [('Cookies and Crafts with Mrs. Claus.', 'Cookies and Crafts with Mrs. Claus'), ('Holiday Celebration. in Chandler', 'Holiday Celebration in Chandler'),
         ('a sleight-of-hand wonderian named Aces Anderson', 'a sleight-of-hand performer named Aces Anderson'), ('wonderian', 'performer'),
         ('Tempe Tourism calls it a Victorian gem of the Valley. ', ''), ('It runs through the heart of downtown Glendale.', 'It runs through downtown Glendale.'),
         ('through the heart of', 'through'), ('Public parades are free to watch, and the Discover Tombstone calendar prints no admission. ', 'The Discover Tombstone calendar prints no admission price. '), ('in the heart of', 'in')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)
    _e['body'] = [_re.sub(r'Tempe Tourism calls it a Victorian gem of the Valley\.\s*', '', x) for x in _e['body']]

# Dec 10 2026 (browser recheck): the three Buckeye cards linked the city's home page; the city's holiday activities page
# carries all three. Sierra Vista now keeps its rink open to January 10, 2027.
_BK = 'https://www.buckeyeaz.gov/community/residents/events-in-buckeye/holiday-activities'
for _e in A:
    if _e['town'] == 'Buckeye' and _e['host'][1].rstrip('/') == 'https://www.buckeyeaz.gov': _e['host'] = (_e['host'][0], _BK); _e['src'] = _BK
    if _e['slug'] == 'winter-magic-ice-skating-rink-sierra-vista-az':
        _e['d'] = [[r[0], r[1], r[2], '2027-01-10' if r[3] == '2027-01-03' else r[3]] for r in _e['d']]
        _e['when'] = _e['when'].replace('January 3, 2027', 'January 10, 2027'); _e['body'] = [x.replace('January 3, 2027', 'January 10, 2027') for x in _e['body']]

# Dec 10 2026: The Rinq opens Fridays to Sundays (and January 2 and 3), not every day; one row per open day (state-build-guide 5)
for _e in A:
    if _e['slug'] == 'the-rinq-free-ice-skating-goodyear-az':
        _e['d'] = [[d, '17:00', '21:00', ''] for d in ('2026-12-11', '2026-12-12', '2026-12-13', '2026-12-18', '2026-12-19', '2026-12-20',
                                                          '2026-12-26', '2026-12-27', '2027-01-02', '2027-01-03')]

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
