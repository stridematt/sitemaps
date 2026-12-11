"""Indiana: every card on the Indiana region and state guides, and the suburb cards for the Indianapolis and South Bend
city guides (Dec 10 2026, state autopilot, one pass; docs/indiana-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json), the cards reused from the
Indianapolis and Louisville guides and the two events restored by ev_extra.py (events_extra.json), and the Dec 10 recheck
of each host's page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked,
the rest are dated today. Each region module picks its cards with pick(g); the city guides take theirs through
flagship_cards.py. Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'IN'
GK = {'/indiana-events/hamilton-county/best-christmas-activities': 'hc', '/indiana-events/fort-wayne/best-christmas-activities': 'fw',
      '/indiana-events/southern-indiana/best-christmas-activities': 'si', '/indiana-events/northwest-indiana/best-christmas-activities': 'in',
      '/indiana-events/best-christmas-activities': 'in',
      '/indiana-events/indianapolis/best-christmas-activities': 'indy', '/indiana-events/south-bend/best-christmas-activities': 'sb'}
_RC = json.load(open(os.path.join(H, 'recheck.json'))) if os.path.exists(os.path.join(H, 'recheck.json')) else {'dropped': {}, 'carried': [], 'no_free': [], 'checked': '2026-12-10'}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

# Northwest Indiana (Lake, Porter and La Porte counties) and the Evansville area keep Central Time (state-build-guide 5)
CENTRAL = {'Gary', 'Hammond', 'Crown Point', 'Valparaiso', 'Michigan City', 'Merrillville', 'Lowell', 'Hobart', 'Chesterton', 'Portage',
           'Evansville', 'New Harmony'}
_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the (organi[sz]er|library).?s? (page|site)|see the host page for prices|see event page|ticketed|check with .*|check the host.{1,12}s page|tickets required|ticket required|general admission|see the ticket link|tickets on sale soon)\.?$', _re.I)
_DUP = {'photos-with-santa-crown-point-in'}   # the same courthouse Santa as photos-with-santa-at-the-courthouse-crown-point-in (Crown Point's calendar page)
A = []
_IN = [json.load(open(os.path.join(H, f))) for f in ('events_import.json', 'events_extra.json') if os.path.exists(os.path.join(H, f))]
for _cp, _xs in [kv for d in _IN for kv in d.items()]:
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, [x for x in _xs if x['slug'] not in _DUP])):
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None, **({'tz': 'America/Chicago', 'off': '-06:00'} if _x['town'] in CENTRAL else {})))
for _e in A:
    _c = _re.sub(r'&rsquo;', "'", _e['cost'].strip())
    if _NOPRICE.match(_c): _e['cost'] = 'No price listed by the host'
    if _e['town'].isupper(): _e['town'] = _e['town'].title(); _e['loc'] = _e['town']

# Dec 10 2026: names and phrases the importer's voice filter or the gate needs fixed (filled in after the import)
_NAME = [('Meet a Reindeer. With Silly Safaris', 'Meet a Reindeer with Silly Safaris'), ('All Aboard. Interactive Polar Express', 'All Aboard: Interactive Polar Express'),
         ('in the heart of', 'in'), ('through the heart of', 'through')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

# Dec 10 2026 (browser recheck): Visit Fort Wayne lists Santa Saturdays noon to 4 pm
for _e in A:
    if _e['slug'] == 'santa-saturdays-fort-wayne-in': _e['d'] = [[r[0], '12:00', '16:00', r[3]] for r in _e['d']]

# Dec 10 2026: card bodies the importer opened mid-thought, rewritten from the card's own facts
_BODY = {'fort-wayne-philharmonic-holiday-pops-in': 'The Fort Wayne Philharmonic plays its Holiday Pops at Auer Performance Hall on December 17 and 18 at 7:30 pm, December 19 at 2 and 7:30 pm, and December 20 at 2 pm. Two of the five are 2 pm matinees.',
         '1-night-light-display-at-the-botanical-conservatory-fort-wayne-in': 'The Foellinger-Freimann Botanical Conservatory opens its holiday display after dark on Thursday and Friday evenings for $1, with festive greenery, poinsettias and lights.'}
for _e in A:
    if _e['slug'] in _BODY: _e['body'] = [_BODY[_e['slug']]] + _e['body'][1:]

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

# Dec 10 2026: the guides go live on December 11 at the earliest, so a card whose last date is December 10 is left off (gate: no past events)
PUBLISH = '2026-12-11'
A[:] = [e for e in A if any((r[3] or r[0]) >= PUBLISH for r in e['d'])]

# Indiana pass 3 (Dec 10 2026, docs/indiana-regions.md "Pass 3"; Matt approved a guide of its own for Evansville, 18:43): the
# Evansville cards move off the state guide to the Evansville guide ('ev'). The Dec 10 evening host recheck found the Oaklyn
# branch's Polar Express watch party marked Cancelled on the library's page, so it is left off. The state guide reuses the two
# Evansville leads (REUSE in reg_in.py). The EVPL East storytime's library page lists no fee, so its card drops the free line.
EV_T = {'Evansville', 'New Harmony', 'Newburgh'}
EV_DROP = {'all-aboard-interactive-polar-express-watch-party-evansville-in'}
A[:] = [e for e in A if e['slug'] not in EV_DROP]
for _e in A:
    if _e['g'] == 'in' and _e['town'] in EV_T: _e['g'] = 'ev'
    if _e['slug'] == 'stories-with-santa-at-evpl-east-evansville-in':
        _e['body'] = [x.replace('The program is free and no registration is listed. ', 'No registration is listed. ') for x in _e['body']]

def pick(g):
    return [e for e in A if e['g'] == g]
E = [e for e in A if e['g'] not in ('indy', 'sb')]   # dryrun_sql.py seeds every region and state card
