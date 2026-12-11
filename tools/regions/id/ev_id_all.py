"""Idaho: every card on the Idaho state guide (Dec 10 2026, state autopilot, one pass; docs/idaho-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 9 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. See docs/state-autopilot.md section 3b. reg_id.py picks the cards with pick('id'). Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'ID'
GK = {'/idaho-events/best-christmas-activities': 'id'}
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
_NAME = []
# Dec 10 2026: costs the importer kept as a sentence about tickets
_COST = {}
for _e in A:
    if _e['slug'] in _COST: _e['cost'] = _COST[_e['slug']]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b); _e['when'] = _e['when'].replace(_a, _b)

# Dec 10 2026: the Winter Garden aGlow event page's date list stops at December 16; its "when" line (from the garden's page)
# lists every night to December 30, so the rows are rebuilt from it, one per open night (state-build-guide 5).
_MON = {'November': '11', 'December': '12'}
def _rows_from_when(w):
    out = []
    for m in _re.finditer(r'(November|December) (\d+) \((\d+) to (\d+) pm\)', w):
        out.append([f'2026-{_MON[m.group(1)]}-{int(m.group(2)):02d}', f'{int(m.group(3)) + 12}:00', f'{int(m.group(4)) + 12}:00', ''])
    return out
for _e in A:
    if _e['slug'] == 'winter-garden-aglow-boise-id':
        _r = _rows_from_when(_e['when'])
        assert len(_r) > len(_e['d']), (len(_r), len(_e['d']))
        _e['d'] = _r

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

# Idaho pass 2 (Dec 10 2026, docs/idaho-regions.md "Pass 2"; Matt: "why does Boise not have its own guide"): Boise and the
# Treasure Valley gets a region guide of its own. Its towns' cards move off the state guide; the state guide keeps North Idaho
# and the east and reuses the valley's biggest events (REUSE, the same event pages).
TV_T = {'Boise', 'Meridian', 'Nampa', 'Caldwell', 'Kuna', 'Eagle', 'Star', 'Garden City', 'Emmett'}
for _e in A:
    if _e['g'] == 'id' and _e['town'] in TV_T: _e['g'] = 'tv'
REUSE = ['winter-garden-aglow-boise-id', 'holidays-on-the-grove-boise-id', 'holiday-skating-on-the-indian-creek-plaza-ice-ribbon-caldwell-id', 'ballet-idaho-the-nutcracker-boise-id']
FIRST_DAY = '2026-12-11'   # pass 2 publishes on December 10 or 11: cards whose last date is December 10 are left off

def _live(e):
    return max((r[3] or r[0]) if len(r) > 3 else r[0] for r in e['d']) >= FIRST_DAY

def pick(g):
    out = [e for e in A if e['g'] == g and _live(e)]
    if g == 'id': out += [dict(e, g='id') for s in REUSE for e in A if e['slug'] == s]
    return out
E = A   # dryrun_sql.py seeds every card
