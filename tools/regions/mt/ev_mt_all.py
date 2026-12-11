"""Montana: every card on the Montana state guide
(Dec 10 2026, state autopilot, one pass; docs/montana-regions.md). Copied from tools/regions/ky.
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 10 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. Free only where the host says free. Montana is on Mountain Time (America/Denver)."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'MT'
GK = {'/montana-events/best-christmas-activities': 'mt'}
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
 'a-christmas-carol-billings-mt': dict(cost='$72, $57 or $37; $27 for students', body=['A touring A Christmas Carol plays the Alberta Bair Theater in Billings on Monday, December 14, 2026, at 7:30 pm, the Dickens story of Scrooge and the ghosts of Christmas Past, Present and Future.',
    'The theater describes it as a family show for young and old. Tickets are $72, $57 or $37, and $27 for students, plus fees, sold only through the theater and ThunderTix.']),
 'christmasville-at-oscars-park-billings-mt': dict(body=['Christmasville lights Oscar&rsquo;s Park on Wise Lane in Billings from November 20, 2026 to January 3, 2027, 5:30 to 10 pm, with weekend activities and holiday treats.'],
    tip='Weekends have the most going on; check the host&rsquo;s page for prices before you go.'),
 'winter-concert-with-big-sky-chorus-billings-mt': dict(n='Winter Concert with Big Sky Chorus in Billings', body=['The Big Sky Chorus sings a winter concert at the Billings Public Library, 510 N Broadway, on Saturday, December 12, 2026, from 11 am to noon, on the first floor under the library&rsquo;s oculus.',
    'The library lists it for everyone; the song list is not posted.'], tip='Drop in; the library is open that Saturday morning.'),
 'winter-concert-with-slainte-billings-mt': dict(n='Winter Concert with Slainte in Billings'),
 'bozeman-symphony-holiday-spectacular-mt': dict(d=[['2026-12-11', '19:30', '', ''], ['2026-12-12', '14:30', '', ''], ['2026-12-12', '19:30', '', '']],
    when='Friday, December 11, 2026 at 7:30 pm; Saturday, December 12 at 2:30 and 7:30 pm (the Sunday matinee is sold out)'),
 'belgrade-holiday-light-park-mt': dict(body=['The Belgrade Community Coalition runs the Holiday Light Park at the Belgrade Senior Center Park, 92 East Cameron, from November 24, 2026 to January 8, 2027. It is lit from dusk to midnight and from 6 am to dawn.',
    'Families walk the lit path, take photos at a giant ornament and pass through the Memorial Lights Tunnels.'], tip='Go after dinner on a clear night; the path is short enough for little legs.'),
 'belgrade-holiday-hoopla-mt': dict(body=['Belgrade Holiday Hoopla fills Main Street on Saturday, December 12, 2026, from 5 to 7:30 pm. The Belgrade Community Coalition runs it, and it is free and for all ages.',
    'Families walk Main Street visiting downtown businesses, local vendors and organizations while carolers sing, and food trucks serve dinner.']),
 'belgrade-holiday-market-mt': dict(body=['The Belgrade Holiday Market fills the Belgrade High School Special Events Center on Saturday, December 12, 2026, from 9 am to 3 pm, organized with the Belgrade Community Coalition.',
    'Vendors sell handmade gifts, ornaments and baked goods, a food court serves lunch and coffee, and Visit Belgrade notes kids can take photos with Santa and do crafts.']),
 'christmas-on-ice-holiday-figure-skating-show-bozeman-mt': dict(body=['Gallatin Ice holds its Christmas on Ice holiday figure skating show on Sunday, December 13, 2026, from 1:30 to 3 pm, and it is free to watch.',
    'Skate with Santa follows right after, from 3 to 5 pm, for $10 a skater including rentals.']),
 'bozeman-yule-festival-mt': dict(body=['The Bozeman Yule Festival fills Exhibit Buildings 1, 2 and 3 at the Gallatin County Fairgrounds on Friday, December 18, 4 to 8 pm, and Saturday, December 19, 10 am to 6 pm. Admission is $5 at the door.',
    'The market is packed with local, handmade gifts, with cookie decorating, music and a gingerbread contest. Santa is there Friday from 5 to 6 pm and Saturday from 11 am to 2 pm.']),
 'downtown-carriage-rides-missoula-mt': dict(body=['Free horse-drawn carriage rides run in Downtown Missoula from noon to 3 pm on Saturdays and Sundays, December 12, 13, 19 and 20, 2026. Line up on East Pine Street between Higgins Avenue and the Missoula Art Museum.',
    'Out West Wagon Rides drives the carriages, and rides go first come, first served.'], tip='Line up early in the afternoon; rides are first come, first served.'),
 'enchanted-christmas-village-huson-mt': dict(body=['The 9 Mile Schoolhouse in Huson, a schoolhouse from the early 1900s west of Missoula, runs its Enchanted Christmas Village on Saturday, December 12, 2026, from 11 am to 3 pm.',
    'The Destination Missoula listing names a country train ride and a mailroom for letters to Santa among the activities.'], tip='Check the listing for prices before the drive out to Huson.'),
 'last-chance-christmas-bazaar-great-falls-mt': dict(body=['The Last Chance Christmas Bazaar fills the Exhibition Hall at Montana ExpoPark in Great Falls on Saturday, December 12, 2026, from 9 am to 5 pm, a holiday shopping bazaar close to Christmas.',
    'Cost and vendor details are not listed on the county calendar.']),
 'holiday-lantern-tours-missoula-mt': dict(n='Holiday Lantern Tours at Fort Missoula', venue='The Historical Museum at Fort Missoula',
    body=['The Historical Museum at Fort Missoula leads Holiday Lantern Tours through its historic buildings on December 11 and 12 (tours at 6, 6:30, 7 and 7:30 pm) and December 13 (5:30, 6 and 6:30 pm), 2026.',
          'Tours end with cookies and cocoa in the main building. Tickets are $20, free for museum members, and each tour is capped at 20 people.']),
 'holiday-pops-missoula-mt': dict(n='Holiday Pops in Missoula', venue='Dennison Theatre',
    body=['The Missoula Symphony plays Holiday Pops at the Dennison Theatre on Friday and Saturday, December 11 and 12, at 7:30 pm and Sunday, December 13, at 3 pm.',
          'The program includes sing-along moments.']),
 'missoula-on-main-mt': dict(venue='Downtown Missoula', body=['Arts Missoula&rsquo;s Missoula on Main brings performances to downtown Missoula over New Year&rsquo;s, from December 30, 2026 to January 1, 2027.',
    'Some performances are ticketed, and Visit Montana lists family activities at the Missoula Public Library on December 31.']),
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
