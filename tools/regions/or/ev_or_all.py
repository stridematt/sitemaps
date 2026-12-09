"""Oregon: every card on the Oregon region and state guides (Dec 9 2026, state autopilot, one pass).
Built from the event pages by import_or.py (tools/regions/ev_import_state.py with the Oregon date-run fix;
events_import.json) and the Dec 9 recheck of each host's page (recheck.json): dropped events are left off, carried ones
keep the day their event page was checked, the rest are dated today. See docs/state-autopilot.md section 3b. Each
guide's region module picks its cards with pick(g). The Portland suburbs' cards go on the Portland city guide through
portland_cards.py instead."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'OR'
GK = {'/oregon-events/beaverton-hillsboro/best-christmas-activities': 'bh', '/oregon-events/salem/best-christmas-activities': 'salem',
      '/oregon-events/eugene/best-christmas-activities': 'eugene', '/oregon-events/best-christmas-activities': 'or'}
_RC = json.load(open(os.path.join(H, 'recheck.json'))) if os.path.exists(os.path.join(H, 'recheck.json')) else {'dropped': {}, 'carried': [], 'no_free': [], 'checked': '2026-12-09'}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er.?s? (page|site)|see the host page for prices|ticketed|check with .*|tickets required|general admission)\.?$', _re.I)
A = []
for _cp, _xs in json.load(open(os.path.join(H, 'events_import.json'))).items():
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        _x['d'] = [r for r in _x['d'] if (r[3] or r[0]) >= '2026-12-10']
        if not _x['d']: continue
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None))
for _e in A:
    if _NOPRICE.match(_e['cost'].strip()): _e['cost'] = 'No price listed by the host'
    _e['n'] = _re.sub(r',? (?:OR|Oregon)$', '', _e['n'])

# Dec 9 2026: two event pages give their dates without a year (the importer then fell back to one range row that starts
# in the future, which the weekend page would misread); their rows written out from the same event pages
_ROWS = {'eugene-ballet-the-nutcracker-or': [['2026-12-19', '14:00', '16:10', ''], ['2026-12-19', '19:30', '21:40', ''], ['2026-12-20', '13:00', '15:10', ''],
                                           ['2026-12-20', '17:30', '19:40', ''], ['2026-12-23', '19:30', '21:40', ''], ['2026-12-24', '14:00', '16:10', '']],
         'snowman-scavenger-hunt-at-cook-family-park-tigard-or': [[f'2026-12-{d:02d}', '08:00', '', ''] for d in range(14, 32)]}
for _e in A:
    if _e['slug'] in _ROWS: _e['d'] = _ROWS[_e['slug']]

# voice and leaks: words from a host's own description, and the story settings of two films and a musical
_FIX = [('describes a whimsical finger food breakfast', 'describes a finger food breakfast'), ('include whimsical gingerbread villages', 'include gingerbread villages'),
        (' when he boards a flight to New York City during a Christmas trip to Miami', ' when he boards the wrong flight on a Christmas trip'),
        (' in 1940s Hohman, Indiana,', ' in the 1940s')]
for _e in A:
    for _a, _b in _FIX: _e['body'] = [x.replace(_a, _b) for x in _e['body']]

def pick(g):
    return [e for e in A if e['g'] == g]
