"""Iowa: every card on the Iowa region and state guides, and the suburb card for the Des Moines city guide (Dec 10 2026,
state autopilot, one pass; docs/iowa-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json), the three events restored by
ev_extra.py (events_extra.json), and the Dec 10 recheck of each host's page (recheck.json): dropped events are left off,
carried ones keep the day their event page was checked, the rest are dated today. Each region module picks its cards with
pick(g); the Des Moines city guide takes its card through flagship_cards.py. Free only where the host says free.
Iowa is on Central Time; the Rock Island and Moline cards on the Quad Cities guide are in Illinois (st='IL')."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'IA'
GK = {'/iowa-events/quad-cities/best-christmas-activities': 'qc', '/iowa-events/cedar-rapids-iowa-city/best-christmas-activities': 'cr',
      '/iowa-events/best-christmas-activities': 'ia', '/iowa-events/des-moines/best-christmas-activities': 'dm'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the (organi[sz]er|library).?s? (page|site)|see the host page for prices|see event page|ticketed|check with .*|check the host.{1,12}s page|tickets required|ticket required|general admission|see the ticket link|tickets on sale soon)\.?$', _re.I)
ILL = {'Rock Island', 'Moline', 'East Moline'}
A = []
_IN = [json.load(open(os.path.join(H, f))) for f in ('events_import.json', 'events_extra.json')]
for _cp, _xs in [kv for d in _IN for kv in d.items()]:
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None, **({'st': 'IL'} if _x['town'] in ILL else {})))
for _e in A:
    _c = _re.sub(r'&rsquo;', "'", _e['cost'].strip())
    if _NOPRICE.match(_c): _e['cost'] = 'No price listed by the host'
    if _e['town'].isupper(): _e['town'] = _e['town'].title(); _e['loc'] = _e['town']

# Dec 10 2026: names and phrases the importer's voice filter or the gate needs fixed (filled in after the import)
_NAME = [('in the heart of', 'in'), ('through the heart of', 'through')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

# Dec 10 2026 (recheck notes): the Putnam's Saturday 4 pm Polar Express showing is sold out
for _e in A:
    if _e['slug'] == 'the-polar-express-pajama-party-davenport-ia':
        _e['tip'] = 'The Saturday, December 19 showing at 4 pm is sold out; the other times were open when we checked. ' + _e['tip']

# Dec 10 2026: card text rewritten from the event page's own facts where the importer kept a thin or dated line
_FIX = {
 'a-christmas-carol-dubuque-ia': dict(body=['The Five Flags Theater on Main Street stages A Christmas Carol on Saturday, December 12 at 3 pm: a live version with carols sung by the cast, large puppets and ghost effects. The 7:30 pm show was canceled, so the matinee is the only performance.', 'Outer doors open at 2 pm, and the show runs about two hours.']),
 'the-nutcracker-symphony-of-lights-dubuque-ia': dict(body=['A ballet version of The Nutcracker with glowing, light-up costumes plays the Five Flags Theater on Sunday, December 27 at 3 pm, in the quiet days after Christmas.', 'Outer doors open at 2 pm and seating starts at 2:30.']),
 'holiday-nights-cedar-rapids-ia': dict(when='Sunday, December 13, Thursday, December 17, Sunday, December 20, Monday, December 21 to Wednesday, December 23, and Sunday, December 27, 2026, 5 to 8 pm',
                                         host=('Brucemore', 'https://www.brucemore.org/event/holiday-nights-2026/2026-12-13/')),
 'santas-holiday-photo-experience-cedar-rapids-ia': dict(when='Daily through Thursday, December 24, 2026; hours change by day, and the set closes at 5 pm on Christmas Eve'),
 'december-holiday-scavenger-hunt-dubuque-ia': dict(when='Any day the library is open, December 1 to 31, 2026 (closed December 24 and 25)'),
 'breakfast-with-santa-at-hyatt-regency-coralville-ia': dict(venue='Hyatt Regency Coralville'),
}
for _e in A:
    for _k, _v in _FIX.get(_e['slug'], {}).items():
        _e[_k] = _v
        if _k == 'host': _e['src'] = _v[1]

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

# the guides go live on December 11 at the earliest, so a card whose last date is December 10 is left off (gate: no past events)
PUBLISH = '2026-12-11'
A[:] = [e for e in A if any((r[3] or r[0]) >= PUBLISH for r in e['d'])]

def pick(g):
    return [e for e in A if e['g'] == g]
E = [e for e in A if e['g'] != 'dm']   # dryrun_sql.py seeds every region and state card
if __name__ == '__main__':
    import collections
    print(collections.Counter(e['g'] for e in A))
    for e in A: print(e['g'], e['slug'], e['town'], e['free'], e['cost'][:40], '|', e['n'])
