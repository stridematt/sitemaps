"""Vermont: every card on the Vermont state guide (Dec 10 2026, state autopilot, one pass; docs/vermont-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 9 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. See docs/state-autopilot.md section 3b. reg_vt.py picks the cards with pick('vt'). ev_new.py adds Woodstock's Wassail Weekend and Billings Farm's Winter Celebration. Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'VT'
GK = {'/vermont-events/best-christmas-activities': 'vt'}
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

# Dec 10 2026: the Nutcracker's event page cut its first sentence and its date rows carried no times; the curtain times are
# the ones on its own when line (7 pm Saturday, 2 pm Sunday), and the Barre Opera House page lists both dates (recheck).
_BODY = {
 'green-mountain-nutcracker-presented-by-moving-light-dance-co-barre-vt': [
   'Moving Light Dance Company brings its Green Mountain Nutcracker to the Barre Opera House on Saturday, December 19, 2026, at 7 pm and Sunday, December 20, at 2 pm.',
   'The production is in its 20th year, with an all-ages cast of 62. Tickets are $20 to $35 plus fees through the opera house.'],
}
_D = {'green-mountain-nutcracker-presented-by-moving-light-dance-co-barre-vt': [['2026-12-19', '19:00', '', ''], ['2026-12-20', '14:00', '', '']]}
_TIP = {'green-mountain-nutcracker-presented-by-moving-light-dance-co-barre-vt': 'The Sunday 2 pm matinee is the easier one for young children.'}
for _e in A:
    s = _e['slug']
    if s in _BODY: _e['body'] = _BODY[s]
    if s in _D: _e['d'] = _D[s]
    if s in _TIP: _e['tip'] = _TIP[s]
    if s == 'green-mountain-nutcracker-presented-by-moving-light-dance-co-barre-vt': _e['n'] = 'Green Mountain Nutcracker in Barre'

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

from ev_new import NEW as _NEW
A += [dict(e) for e in _NEW]

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
