"""Nevada: every card on the Nevada state guide (Dec 10 2026, state autopilot, one pass; docs/nevada-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 9 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. See docs/state-autopilot.md section 3b. reg_nv.py picks the cards with pick('nv'); the Las Vegas and Reno city guides keep their own cards. Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'NV'
GK = {'/nevada-events/best-christmas-activities': 'nv'}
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
_DUP = {'ethel-m-chocolates-holiday-cactus-garden-lights-henderson-nv'}   # a second page for the Ethel M lights; the town page's own page (33rd annual) is the card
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
_NAME = [('to perform mind boggling feats of magic for kids and adults alike.', 'to perform for kids and adults alike.'), (' Another December program, Holiday Origami, runs on December 6 for ages 8 and up.', ''),
         ('The program is free, but space is limited: stop by', 'Space is limited: stop by'),   # no_free on the recheck: the library page no longer says free
         ('Fri December 18 (6 pm), ', ''), ('Dec 18 shows as sold out, so book other dates early.', 'The December 18 show is sold out, so book other dates early.')]
# Dec 10 2026: costs the importer kept as a sentence about tickets
_COST = {}
for _e in A:
    if _e['slug'] in _COST: _e['cost'] = _COST[_e['slug']]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b); _e['when'] = _e['when'].replace(_a, _b)

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

# Nevada pass 2 (Dec 10 2026, docs/nevada-regions.md "Pass 2"; Matt, 18:06: "all in las vegas"): Henderson, North Las Vegas and
# Boulder City move onto the Las Vegas city guide as suburb cards (flagship_cards.py, group 'lv'). The state guide keeps Mesquite,
# Moapa Valley, Pahrump and Carson City and reuses three of the Henderson cards (REUSE_LV, the same event pages).
LV_T = {'Henderson', 'North Las Vegas', 'Boulder City'}
for _e in A:
    if _e['g'] == 'nv' and _e['town'] in LV_T: _e['g'] = 'lv'
REUSE_LV = ['33rd-annual-holiday-cactus-garden-lights-at-ethel-m-chocolates-henderson-nv', 'cowboy-christmas-at-firelight-barn-henderson-nv',
            'the-great-migratory-elf-hunt-at-henderson-bird-viewing-preserve-nv']
FIRST_DAY = '2026-12-12'

def _live(e):
    return max(((r[3] if len(r) > 3 else '') or r[0]) for r in e['d']) >= FIRST_DAY

def pick(g):
    out = [e for e in A if e['g'] == g and _live(e)]
    if g == 'nv': out += [dict(e, g='nv') for s in REUSE_LV for e in A if e['slug'] == s]
    return out
E = A   # dryrun_sql.py seeds every card
