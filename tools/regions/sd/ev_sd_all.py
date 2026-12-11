"""South Dakota: every card on the South Dakota state guide
(Dec 10 2026, state autopilot, one pass; docs/south-dakota-regions.md). Copied from tools/regions/ky.
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 10 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. Free only where the host says free. Eastern South Dakota (Sioux Falls, Brookings, Mitchell) is on Central
Time; the Black Hills (Rapid City, Hill City, Deadwood, Box Elder) are on Mountain Time, so those cards carry their own tz."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'SD'
GK = {'/south-dakota-events/best-christmas-activities': 'sd'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC.get('now_free', {}): x['free'] = True; x['cost'] = _RC['now_free'][x['slug']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

MOUNTAIN = {'Rapid City', 'Hill City', 'Deadwood', 'Box Elder', 'Spearfish', 'Custer', 'Keystone', 'Sturgis'}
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
 '1880-train-holiday-express-hill-city-sd': dict(body=['The 1880 Train runs its Holiday Express from the Hill City depot on select dates from November 25, 2026 to January 2, 2027, an hour-long round trip to the North Pole through the Black Hills. Kids get hot cocoa, a sugar cookie and a candy cane on the way.',
    'Santa boards at the North Pole for the ride back and visits each child, Mrs. Claus comes too, and every child gets a bell to ring for Santa. Departures are at 11 am, 12:45 pm, 2:30 pm and 4:15 pm, but not every time runs on every date, so check the schedule before you go.']),
 'a-christmas-carol-rapid-city-sd': dict(when='Sunday, December 13, 2026, 3 pm'),
 'christmas-at-watiki-rapid-city-sd': dict(body=['WaTiki Indoor Waterpark Resort holds Christmas at WaTiki from December 20 to 23, 2026, with appearances by Santa and Mrs. Claus and a Duck the Halls duck race.',
    'Visit Rapid City lists it as free for hotel guests, and the resort suggests an overnight stay, which includes unlimited waterpark access. Check the WaTiki events page for each day&rsquo;s times before you go.'],
    cost='Free for hotel guests; no day price listed', signup='Details on the host&rsquo;s page'),
 'holiday-marketplace-pop-up-with-the-grinch-rapid-city-sd': dict(body=['The Holiday Marketplace Pop-Up fills Rushmore Hall at The Monument in Rapid City on Saturday, December 12, 2026, from 10 am to 4 pm, with local vendors, treats, stocking stuffers and handmade goods. Admission is free.',
    'The Grinch is there from 10 am to 1 pm for photos with kids and families, so there is something for children while the grown-ups browse.']),
 'a-christmas-story-the-musical-sioux-falls-sd': dict(body=['A Christmas Story, The Musical plays the Washington Pavilion in Sioux Falls from December 18 to 20, 2026: Friday at 7:30 pm, Saturday at 2 and 7:30 pm, and Sunday at 1 and 6:30 pm.',
    'Based on the holiday film, it follows Ralphie Parker in 1940s Indiana as he schemes to get the gift of his dreams, with the leg lamp, the pink bunny pajamas and a triple-dog dare along the way. The weekend matinees are the easiest fit for families with school-age children.']),
 'a-prairie-christmas-under-the-stars-with-jeff-gould-sioux-falls-sd': dict(venue='Washington Pavilion', street='301 S Main Ave', zip='57104',
    body=['A Prairie Christmas Under the Stars, with Jeff Gould, is a holiday show at the Washington Pavilion in Sioux Falls. Experience Sioux Falls lists its last shows on Sunday, December 13, 2026, at 2 and 4 pm.']),
 'christmas-trains-at-the-dell-rapids-museum-sioux-falls-sd': dict(n='Christmas Trains at the Dell Rapids Museum', town='Dell Rapids', loc='Dell Rapids', venue='Dell Rapids Museum',
    body=['The Dell Rapids Museum, 407 E 4th Street, opens its miniature Christmas train display on weekends through the season: December 11 to 13, 18 to 20, 26 and 27 and January 1 to 3 from noon to 8 pm, and December 22 and 23 from 4 to 8 pm.',
          'It is free, with free-will donations welcome, and kids can try the museum&rsquo;s Christmas scavenger hunt.'],
    tip='Weekend afternoons give little ones the most time with the trains before dark.'),
 'christmas-with-the-symphony-tis-the-season-sioux-falls-sd': dict(n='Christmas with the Symphony: &rsquo;Tis the Season in Sioux Falls', venue='Washington Pavilion, Mary W. Sommervold Hall', street='301 S Main Ave', zip='57104',
    d=[['2026-12-12', '19:30', '', ''], ['2026-12-13', '14:30', '', '']],
    body=['The South Dakota Symphony Orchestra plays its Christmas concert, &rsquo;Tis the Season, in Mary W. Sommervold Hall at the Washington Pavilion on Saturday, December 12 at 7:30 pm and Sunday, December 13 at 2:30 pm.',
          'The symphony calls it a family-friendly program, with a sing-along. Every child needs a ticket.']),
 'cookies-with-santa-sioux-falls-sd': dict(venue='The Empire Mall, Center Court',
    body=['The Empire Mall holds Cookies with Santa in Center Court, by the Santa Photo Experience, on Saturday, December 12, 2026, from 11 am to 1 pm, with complimentary cookies, festive crafts and games.',
          'It is a free event; photos with Santa are booked and paid for separately.']),
 'mannheim-steamroller-christmas-sioux-falls-sd': dict(street='301 S Main Ave', zip='57104',
    body=['Mannheim Steamroller Christmas comes to the Washington Pavilion in Sioux Falls on Tuesday, December 29, 2026, at 7:30 pm.',
          'Fifteen musicians play more than 20 instruments with multimedia effects. It is an evening show in the week after Christmas, so we would think about bedtimes before booking younger kids.']),
 'prince-of-peace-the-christmas-story-sioux-falls-sd': dict(venue='Orpheum Theater Center',
    body=['Prince of Peace: The Christmas Story is a stage telling of the Nativity at the Orpheum Theater Center in downtown Sioux Falls. Experience Sioux Falls lists performances on December 12 and 13 and December 17 to 20, 2026.'],
    when='December 12 and 13 and 17 to 20, 2026 (afternoon and evening shows; times on the host&rsquo;s list)'),
 'santa-photo-experience-at-the-empire-mall-sioux-falls-sd': dict(venue='The Empire Mall',
    body=['Santa sits for photos at The Empire Mall in Sioux Falls through Christmas Eve, during the mall&rsquo;s holiday hours: most days to 7 or 9 pm, and 9 am to 5 pm on December 24.',
          'Families book a time online through the mall&rsquo;s Santa Photo Experience.']),
 'storytime-with-santa-and-mrs-claus-sioux-falls-sd': dict(venue='Old Courthouse Museum', when='Sunday, December 13, 2026, 1 to 3 pm',
    body=['Santa and Mrs. Claus visit the Old Courthouse Museum in downtown Sioux Falls for a holiday storytime on Sunday, December 13, 2026, from 1 to 3 pm.',
          'Siouxland Heritage Museums runs it, with stories starting every half hour.']),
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
