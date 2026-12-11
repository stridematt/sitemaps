"""Wyoming: every card on the Wyoming state guide
(Dec 10 2026, state autopilot, one pass; docs/wyoming-regions.md). Copied from tools/regions/ky.
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 10 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. Free only where the host says free. Wyoming is on Mountain Time (America/Denver)."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'WY'
GK = {'/wyoming-events/best-christmas-activities': 'wy'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']:
        x['free'] = False; lib = 'library' in x['host'][1] or 'library' in x['venue'].lower()
        x['cost'] = 'No fee listed by the library' if lib else 'No price listed by the host'
        x['signup'] = 'Details on the library&rsquo;s page' if lib else 'Details on the host&rsquo;s page'
        _cut = lambda t: ' '.join(y for y in _re.split(r'(?<=[.])\s+', t) if not _re.search(r'\bfree\b', y, _re.I))
        x['body'] = [y for y in (_cut(b) for b in x['body']) if y]; x['tip'] = _cut(x['tip']) or 'Check the host&rsquo;s page for the latest times before you go.'
    return x

MOUNTAIN = set()
_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the (organi[sz]er|library).?s? (page|site)|see the host page for prices|see event page|ticketed|check with .*|check the host.{1,12}s page|tickets required|ticket required|general admission|see the ticket link|tickets on sale soon)\.?$', _re.I)
A = []
_IN = [json.load(open(os.path.join(H, f))) for f in ('events_import.json', 'events_extra.json') if os.path.exists(os.path.join(H, f))]
for _cp, _xs in [kv for d in _IN for kv in d.items()]:
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None, **({'tz': 'America/Denver', 'off': '-07:00'} if _x['town'] in MOUNTAIN else {})))
for _e in A:
    _c = _re.sub(r'&rsquo;', "'", _e['cost'].strip())
    if _NOPRICE.match(_c): _e['cost'] = 'No price listed by the host'

_NAME = [('in the heart of', 'in'), ('through the heart of', 'through')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

# Dec 10 2026 (browser recheck): fixes to what the event pages say, from the hosts' pages read today
_FIX = {
 'holiday-open-house-at-the-nicolaysen-art-museum-casper-wy': dict(free=False, signup='Bring a donation; details on the host&rsquo;s page'),
 'breakfast-with-santa-at-the-ford-wyoming-center-casper-wy': dict(body=['The Ford Wyoming Center in Casper holds Breakfast with Santa on Saturday, December 12, 2026. Doors open at 8:30 am and breakfast starts at 9.',
    'The venue&rsquo;s page has the tickets and prices.'], tip='Arrive when the doors open at 8:30 for the shortest line to Santa.'),
 'the-nutcracker-by-rising-star-casper-wy': dict(d=[['2026-12-12', '13:30', '', ''], ['2026-12-12', '19:00', '', '']], when='Saturday, December 12, 2026, 1:30 and 7 pm'),
 'tips-and-tricks-for-toddlers-holiday-edition-cheyenne-wy': dict(body=['Tips and Tricks for Toddlers meets on Monday, December 14, 2026, from 10 to 11:30 am in the Early Literacy Center at the Laramie County Library in Cheyenne, a holiday edition of the library&rsquo;s forum for caregivers of infants and toddlers.',
    'Caregivers stay with their children for the session.']),
 'holiday-movie-magic-for-families-pine-bluffs-wy': dict(body=['The Pine Bluffs Branch Library shows a holiday movie for families on Friday, December 11, 2026, from 1 to 4:30 pm, with the movie starting at 1:30. Pajamas are welcome.',
    'The concessions stand trades a snack for a quick review of a favorite book.']),
 'meet-santas-horses-at-kringle-ranch-cheyenne-wy': dict(n='Meet Santa&rsquo;s Horses at Kringle Ranch in Cheyenne', tip='Pair it with letter writing to Santa at Chronicles Post and Station, a few blocks away the same Saturday.'),
 'photos-with-santa-and-mrs-claus-at-the-whipple-house-cheyenne-wy': dict(n='Photos with Santa and Mrs. Claus at the Whipple House in Cheyenne', tip='Saturdays run 10 am to 4 pm; we would aim for the morning before the downtown crowds.'),
 'letter-writing-with-santas-elves-and-pony-express-pick-up-cheyenne-wy': dict(venue='Chronicles Post and Station', street='15th St and Thomes Ave', tip='Write the letter by noon to see the Pony Express rider pick it up at noon or 2 pm.'),
}
for _e in A:
    for k, v in _FIX.get(_e['slug'], {}).items(): _e[k] = v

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
E = A   # dryrun_sql.py seeds every card
