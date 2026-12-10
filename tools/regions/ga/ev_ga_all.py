"""Georgia: every card on the Georgia region and state guides (Dec 10 2026, state autopilot, one pass; copied from
tools/regions/az/ev_az_all.py).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 10 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. See docs/state-autopilot.md section 3b. Each guide's region module picks its cards with pick(g); the Atlanta
city guide takes Decatur's two cards through flagship_cards.py. Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'GA'
GK = {'/georgia-events/north-metro/best-christmas-activities': 'nm', '/georgia-events/northwest-metro/best-christmas-activities': 'nw',
      '/georgia-events/middle-georgia/best-christmas-activities': 'mg', '/georgia-events/best-christmas-activities': 'ga',
      '/georgia-events/atlanta/best-christmas-activities': 'atl'}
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

# Dec 10 2026: names and phrases the importer left with stray periods, and renames so a weekend lead has no " and "
_NAME = [('Artrageous. Family Sunday: Very Merry Morris. in Augusta', 'Artrageous Family Sunday: Very Merry Morris in Augusta'),
         ('Canton Merry Market and Christmas Parade', 'Canton Christmas Parade'),
         ('Marche de Noel: Macon Christmas Market', 'Macon Christmas Market: Marche de Noel'),
         ('in the heart of', 'in'), ('nestled', 'set'),
         # Dec 10 recheck: these hosts no longer say free (recheck.json no_free), so the cards stop saying it
         (' to the Alpharetta Community Center, and it is free to watch.', ' to the Alpharetta Community Center.'),
         ('It is free, and downtown is lit', 'Downtown is lit')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)


# Dec 10 2026: event pages whose first sentence was cut (state-autopilot 16): an opening line built only from the card's
# own facts (venue, date, time) is put in front
_LEAD = {'cirque-musica-holiday-wonderland-augusta-ga': 'Cirque Musica brings its Holiday Wonderland show to the Miller Theater on Broad Street in Augusta on Thursday, December 17, 2026, at 7 pm.',
         'holiday-market-at-the-marina-augusta-ga': 'The Holiday Market sets up at the 5th Street Marina on the Augusta riverfront on Sunday afternoons from noon to 4 pm.',
         'holiday-glow-peachtree-corners-ga': 'Peachtree Corners Town Center holds Holiday Glow on Saturday, December 12, 2026, from 5 to 8 pm.',
         'ken-scott-holiday-show-newnan-ga': 'Ken Scott brings his holiday show to the Newnan Carnegie Library on Saturday, December 19, 2026, from 10 to 11 am, free with registration.',
         'holiday-celebration-sugar-hill-ga': 'Sugar Hill holds its Holiday Celebration at The Landing on West Broad Street on Saturday, December 12, 2026, from 5 to 9 pm.',
         'lilburn-christmas-parade-ga': 'The Lilburn Christmas Parade comes down Main Street in Old Town Lilburn on Saturday, December 12, 2026, at 10 am.'}
for _e in A:
    if _e['slug'] in _LEAD: _e['body'] = [_LEAD[_e['slug']] + ' ' + _e['body'][0]] + _e['body'][1:]
    _e['tag'] = _e['tag'].replace('Holiday magic show', 'Holiday show').replace('magic show', 'show')
    if _e['slug'] == 'holiday-glow-peachtree-corners-ga': _e['body'] = [x.replace('Guests can also pick up', 'Guests can pick up') for x in _e['body']]

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
