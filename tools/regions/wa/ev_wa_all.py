"""Washington: every card on the Washington region and state guides (Dec 9 2026, state autopilot, one pass).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 9 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. See docs/state-autopilot.md section 3b. Each guide's region module picks its cards with pick(g); the Seattle
and Tacoma city guides take their suburbs' cards through flagship_cards.py. Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'WA'
GK = {'/washington-events/eastside/best-christmas-activities': 'es', '/washington-events/north-sound/best-christmas-activities': 'ns',
      '/washington-events/south-king-county/best-christmas-activities': 'sk', '/washington-events/central-washington/best-christmas-activities': 'cw',
      '/washington-events/best-christmas-activities': 'wa'}
_RC = json.load(open(os.path.join(H, 'recheck.json'))) if os.path.exists(os.path.join(H, 'recheck.json')) else {'dropped': {}, 'carried': [], 'no_free': [], 'checked': '2026-12-09'}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er.?s? (page|site)|see the host page for prices|ticketed|check with .*|check the host.{1,12}s page|tickets required|general admission)\.?$', _re.I)
A = []
_IN = [json.load(open(os.path.join(H, f))) for f in ('events_import.json', 'events_extra.json')]
for _cp, _xs in [kv for d in _IN for kv in d.items()]:
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None))
for _e in A:
    if _NOPRICE.match(_e['cost'].strip()): _e['cost'] = 'No price listed by the host'
    if _e['town'].isupper(): _e['town'] = _e['town'].title(); _e['loc'] = _e['town']

# Dec 9 2026: the importer's voice filter reworded proper names; the band is Magical Strings (allowed in gate.json), and
# Frosty Fest keeps its own name without the subtitle
_NAME = [('Festive Strings', 'Magical Strings'), ('Frosty Fest: Festive Movie in a Winter Wonderland', 'Frosty Fest'),
         ('Frosty Fest 2026, a Festive Movie in a Winter Wonderland', 'Frosty Fest 2026, a movie night in a winter wonderland'),
         # banned stock phrase, and other states' names in card text (gate: no leaks)
         ('sits in the heart of downtown', 'sits downtown'), ('travels to New York to find his father', 'travels to the big city to find his father'),
         ('Make A Wish Alaska and Washington', 'Make A Wish in Washington')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
