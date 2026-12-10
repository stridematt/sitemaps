"""California: every card on the California region guides (Dec 9 2026, state autopilot, pass 1 Southern California).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 9 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest
are dated today. See docs/state-autopilot.md section 3b. Each guide's region module picks its cards with pick(g)."""
import os, json
H = os.path.dirname(os.path.abspath(__file__))
ST = 'CA'
GK = {'/california-events/orange-county/best-christmas-activities': 'oc', '/california-events/long-beach/best-christmas-activities': 'lb',
      '/california-events/san-gabriel-valley/best-christmas-activities': 'sgv', '/california-events/inland-empire/best-christmas-activities': 'ie',
      '/california-events/north-county-san-diego/best-christmas-activities': 'ncsd', '/california-events/chula-vista/best-christmas-activities': 'cv',
      '/california-events/ventura-county/best-christmas-activities': 'vc',
      # pass 2 (Bay Area and the coast)
      '/california-events/east-bay/best-christmas-activities': 'eb', '/california-events/tri-valley/best-christmas-activities': 'tv',
      '/california-events/monterey-bay/best-christmas-activities': 'mb',
      # pass 3: the state guide's own towns
      '/california-events/best-christmas-activities': 'ca'}
_RC = json.load(open(os.path.join(H, 'recheck.json'))) if os.path.exists(os.path.join(H, 'recheck.json')) else {'dropped': {}, 'carried': [], 'no_free': [], 'checked': '2026-12-09'}

# pass 2 has its own recheck file; both are read here
for _f in ('recheck2.json', 'recheck3.json'):
    if os.path.exists(os.path.join(H, _f)):
        _R2 = json.load(open(os.path.join(H, _f)))
        _RC = dict(_RC, dropped={**_RC['dropped'], **_R2['dropped']}, carried=_RC['carried'] + _R2['carried'], no_free=_RC['no_free'] + _R2['no_free'])

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

A = []
_IMP = json.load(open(os.path.join(H, 'events_import.json')))
for _f in ('events_import_p2.json', 'events_import_p3.json'):
    if os.path.exists(os.path.join(H, _f)): _IMP.update(json.load(open(os.path.join(H, _f))))
for _cp, _xs in _IMP.items():
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None))

# Dec 9 2026: tidy what the event pages say in several ways into one wording, and drop event pages that repeat one card
import re as _re
_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er.?s? (page|site)|see the host page for prices|ticketed|check with .*|tickets required|general admission)\.?$', _re.I)
_DUPE = {'poways-christmas-in-the-park-ca': 'christmas-in-the-park-poway-ca', 'wild-lights-at-the-teaching-zoo-moorpark-ca': 'wild-lights-moorpark-ca'}
A = [e for e in A if e['slug'] not in _DUPE]
for _e in A:
    if _NOPRICE.match(_e['cost'].strip()): _e['cost'] = 'No price listed by the host'
    if _e['town'].isupper(): _e['town'] = _e['town'].title(); _e['loc'] = _e['town']; _e['n'] = _e['n'].replace(_e['town'].upper(), _e['town'])

# voice: a host's own word quoted in the body is still our page's word
_FIX = [('describes a whimsical afternoon of dance', 'describes an afternoon of dance'), (', and magic, all set to', ', all set to'), ('and magic, all set to', 'all set to')]
for _e in A:
    _e['body'] = [_fx for _fx in _e['body']]
    for _a, _b in _FIX: _e['body'] = [x.replace(_a, _b) for x in _e['body']]

def pick(g):
    return [e for e in A if e['g'] == g]
