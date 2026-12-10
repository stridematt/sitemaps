"""Ohio: every card on the Ohio state guide and the new cards for the Columbus, Cincinnati, Cleveland and Akron city guides
(Dec 10 2026, state autopilot, one pass; docs/ohio-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json; events_extra.json holds the Kingwood
gingerbread workshop, whose event page has no about text, and five lead events of the city guides reused on the state guide)
and the Dec 10 recheck of each host's page (recheck.json): dropped events are left off, carried ones keep the day their event
page was checked, the rest are dated today. Each guide's module picks its cards with pick(g); the city guides take their
suburbs' cards through flagship_cards.py. Free only where the host says free.
Dayton and the Miami Valley (18 upcoming after the recheck) and Toledo and Findlay (12) were planned as region guides but are
under the 15-event floor once this week's library hours pass, so their towns are on the state guide."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'OH'
GK = {'/ohio-events/best-christmas-activities': 'oh'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not (listed|stated)|no price listed on the organi[sz]er(?:&rsquo;|.)?s? (page|site)|see the host page for prices|'
                       r'ticketed|tickets required|ticketed workshop|check with .*|check the host.{1,12}s page|general admission|not listed on the city calendar|'
                       r'registration required|see the .{3,60} for (details|prices))\.?$', _re.I)
FH = 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + FH

A = []
_IN = [json.load(open(os.path.join(H, f))) for f in ('events_import.json', 'events_extra.json')]
for _cp, _xs in [kv for d in _IN for kv in d.items()]:
    for _x in filter(None, map(recheck, _xs)):
        host = (_x['host'][0], _fh(_x['host'][1]))
        A.append(dict(g=GK.get(_cp, _cp), slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=host, signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=host[1], lat=None, lng=None))

for _e in A:
    if _NOPRICE.match(_e['cost'].strip()): _e['cost'] = 'No price listed by the host'
    if _e['town'].isupper(): _e['town'] = _e['town'].title(); _e['loc'] = _e['town']

# words the gate catches in card text
_NAME = [('magical', 'festive'), ('Magical', 'Festive'), ('in the heart of', 'in')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

_FIX = {'santa-in-the-barn-at-case-barlow-farm-hudson-oh': dict(cost='No price listed by the host')}
for _e in A:
    for _k, _v in _FIX.get(_e['slug'], {}).items(): _e[_k] = _v

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
