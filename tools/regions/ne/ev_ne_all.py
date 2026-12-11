"""Nebraska: every card on the Lincoln guide and the Nebraska state guide, and the suburb cards for the Omaha city guide
(Dec 10 2026, state autopilot, one pass; docs/nebraska-regions.md). Copied from tools/regions/ky.
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 10 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. Each guide module picks its cards with pick(g); the Omaha guide takes its suburb cards through
flagship_cards.py. Free only where the host says free. Nebraska is on Central Time except North Platte and the west
(Mountain Time), so North Platte cards carry their own tz."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'NE'
GK = {'/nebraska-events/lincoln/best-christmas-activities': 'lin', '/nebraska-events/best-christmas-activities': 'ne',
      '/nebraska-events/omaha/best-christmas-activities': 'oma'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

MOUNTAIN = {'North Platte'}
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
 'southpointe-pavilions-visits-with-santa-lincoln-ne': dict(venue='SouthPointe Pavilions', street='2910 Pine Lake Rd',
    when='Fridays 4 to 8 pm, Saturdays 1 to 8 pm and Sundays 1 to 5 pm through December 20, 2026',
    body=['Santa is at SouthPointe Pavilions on Friday, Saturday and Sunday through December 20, with a professional photographer on site.',
          'Visits are free for families who just want to say hello. To take your own photos while the photographer is working, the mall asks you to buy at least the lowest priced photo package.'],
    tip='Saturdays run longest, 1 to 8 pm, so we would aim for an early evening slot after dinner.'),
 'christmas-past-and-present-grand-island-ne': dict(n='Christmas Past and Present at Stuhr Museum in Grand Island'),
 'christmas-at-the-codys-north-platte-ne': dict(cost='Adults $10, kids 4 to 12 $5, ages 3 and under free'),
 'holiday-light-festival-at-yanney-heritage-park-kearney-ne': dict(body=['Kearney Park and Recreation lights Yanney Heritage Park for its Holiday Light Festival every evening from December 9 to 19, 2026, 5:30 to 8:30 pm.',
    'It is free every evening, and the department announces special theme nights as the festival gets closer.']),
 'the-best-christmas-pageant-ever-kearney-ne': dict(body=['The Best Christmas Pageant Ever plays the Merryman Performing Arts Center in Kearney from December 17 to 22, 2026: evenings at 7 pm on December 17, 18, 21 and 22, shows at 1 and 6 pm on Saturday, December 19, and a 1 pm matinee on Sunday, December 20.',
    'It is a funny, warm family show recommended for ages 3 and up. Tickets are $15 for kids 3 to 12 and $25, $35 or $45 for adults.']),
 'holiday-bazaar-lincoln-ne': dict(body=['The Cornhusker Council of the Boy Scouts holds a Holiday Bazaar at its Lincoln office, 800 S 120th Street, on Saturday, December 12, 2026, from 9 am to 1 pm.',
    'Kids can also have a photo taken with Santa Claus, which the council says is offered while supplies last. The council&rsquo;s announcement does not list an admission price or any registration.']),
 'christmas-at-cody-park-north-platte-ne': dict(d=[['2026-11-28', '16:00', '22:00', '2026-12-31']], when='Nightly through December 31, 2026, 4 to 10 pm; live reindeer December 17 and 18', body=['North Platte lights Cody Park for Christmas at Cody Park, with light displays every evening from 4 to 10 pm through December.',
    'The city adds extra moments through the month, including live reindeer in the park on December 17 and 18. Admission is free every night.']),
 'the-nutcracker-lincoln-midwest-ballet-company-ne': dict(body=['The Lincoln Midwest Ballet Company dances The Nutcracker at the Lied Center for Performing Arts on December 12 and 13, 2026, with dancing mice, marching soldiers, whirling snow and sugar plums.',
    'Tickets are sold at the Lied Center box office, 402-472-4747, which has the seating and prices.']),
 'soup-with-santa-at-james-arthur-vineyards-raymond-ne': dict(when='Saturday, December 19, 2026, 12 to 4 pm'),
 'storytime-with-santa-lincoln-ne': dict(tag='Story time with Santa'),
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
E = [e for e in A if e['g'] != 'oma']   # dryrun_sql.py seeds every region and state card
