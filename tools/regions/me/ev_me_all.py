"""Maine: every card on the Maine state guide (Dec 10 2026, state autopilot, one pass; docs/maine-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 9 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. See docs/state-autopilot.md section 3b. reg_me.py picks the cards with pick('me'). Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'ME'
GK = {'/maine-events/best-christmas-activities': 'me'}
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

# Dec 10 2026: bodies the event pages cut at the first sentence are written again from the event pages' facts and the hosts'
# pages (read Dec 10 2026). The Polar Express gets a row per running day from the railroad's own schedule.
_BODY = {
 'gardens-aglow-boothbay-me': [
   'Coastal Maine Botanical Gardens in Boothbay lights about a mile of paths for Gardens Aglow, from November 14, 2026 to January 2, 2027, Thursday to Sunday plus select dates, 4 to 9 pm. It is closed on Thanksgiving, Christmas Eve, Christmas Day and New Year&rsquo;s Day.',
   'Most guests spend about two hours, and two of the Gardens&rsquo; giant trolls, Roskva and Lilja, wait in the woods. Tickets must be bought ahead online or by phone at (207) 633-8000; there are no tickets at the gate.'],
 'gingerbread-spectacular-boothbay-harbor-me': [
   'The Gingerbread Spectacular fills the Opera House in Boothbay Harbor with gingerbread houses and castles by local builders, from a Friday evening kick-off party on December 11 at 5:30 pm to Saturday, 10 am to 4 pm, and Sunday, 11 am to 3 pm.',
   'Judges give prizes such as Most Spectacular and Best Representation of a Local Landmark. Admission is free with donations welcome, and a holiday bake sale opens Friday night.'],
 'holiday-potluck-and-carol-sing-boothbay-harbor-me': [
   'The Opera House in Boothbay Harbor hosts a holiday potluck and carol sing on Wednesday, December 16, 2026: doors at 5:45 pm, dinner at 6 and carols from about 6:30 to 7:30.',
   'Bring a main, salad or side dish (no desserts) and your own plate and utensils. No tickets are needed, and drinks are sold at a cash bar.'],
 'santa-and-friends-storytime-boothbay-harbor-me': [
   'Santa, Mrs. Claus and friends from the North Pole read favorite holiday stories at the Boothbay Harbor Memorial Library on Saturday, December 12, 2026, at 2 pm, one of the Boothbay Lights signature events.',
   'The reading is also streamed on the Boothbay Harbor Chamber&rsquo;s Facebook page.'],
 'winter-solstice-lantern-walk-boothbay-harbor-me': [
   'The Boothbay Region Land Trust lines a half-mile, universal-access trail with lanterns for the winter solstice on Monday, December 21, 2026; families can arrive any time from 4 to 7 pm.',
   'The path circles a freshwater pond through field and forest with views of a tidal cove, and there is a fire pit and a hot drinks bar. It is free.'],
 'camp-encore-jingle-bell-jubilee-kittery-me': [
   'Camp ENCORE&rsquo;s young performers, ages 6 to 17, put on the Jingle Bell Jubilee at the Kittery Dance Hall, 7 Walker Street, on Saturday, December 12, 2026, at 1 pm, and Sunday, December 13, at 10 am and 1 pm.',
   'Tickets are $20 for adults and $12 for kids and students 12 and under, reserved on the Prescott Park Arts Festival&rsquo;s page; the show raises money for the camp and the festival.'],
 'family-movie-and-pizza-night-home-alone-kittery-me': [
   'The Rice Public Library in Kittery shows Home Alone (PG, 1 hour 43 minutes) with pizza on Wednesday, December 16, 2026, from 6 to 8 pm at 8 Wentworth Street.',
   'Registration is required and closes at 6 pm that day, so the library can order enough pizza.'],
 'the-pigeon-gets-a-big-time-holiday-extravaganza-portland-me': [
   'The Children&rsquo;s Museum and Theatre of Maine stages The Pigeon Gets a Big Time Holiday Extravaganza in Maddy&rsquo;s Theatre at Thompson&rsquo;s Point from December 5 to 30, 2026: a musical with Mo Willems&rsquo; Unlimited Squirrels, Elephant and Piggie, and a Pigeon who may run all the way to the North Pole.',
   'Tickets are $25, with $5 off for members, and the show runs about 75 minutes with no intermission. The December 12 and 19 shows at 11 am are ASL interpreted.'],
}
_WHEN = {'the-polar-express-train-ride-portland-me': 'Select days to December 28, 2026: December 11 to 13, 17 to 23 and 26 to 28, departures from 1:30 or 4 pm to 7:45 pm',
         'the-pigeon-gets-a-big-time-holiday-extravaganza-portland-me': 'December 5 to 30, 2026; show times on the theatre&rsquo;s page'}
_TIP = {'the-pigeon-gets-a-big-time-holiday-extravaganza-portland-me': 'Show your theatre ticket at the museum&rsquo;s front desk for a discount on same-day admission.',
        'the-polar-express-train-ride-portland-me': 'Several departures are already sold out, so we would pick a weekday train in the week before Christmas.'}
_PX = {'11': '16:00', '12': '14:45', '13': '13:30', '17': '16:00', '18': '16:00', '19': '14:45', '20': '13:30', '21': '16:00', '22': '16:00', '23': '16:00', '26': '14:45', '27': '14:45', '28': '14:45'}
_D = {'the-polar-express-train-ride-portland-me': [[f'2026-12-{k}', v, '', ''] for k, v in _PX.items()],
      'the-pigeon-gets-a-big-time-holiday-extravaganza-portland-me': [['2026-12-05', '', '', '2026-12-30']]}
_AGES = {}
for _e in A:
    s = _e['slug']
    if s in _BODY: _e['body'] = _BODY[s]
    if s in _WHEN: _e['when'] = _WHEN[s]
    if s in _TIP: _e['tip'] = _TIP[s]
    if s in _D: _e['d'] = _D[s]
    if s in _AGES: _e['ages'] = _AGES[s]
    if s == 'holiday-potluck-and-carol-sing-boothbay-harbor-me': _e['free'] = False; _e['cost'] = 'No tickets needed; drinks at a cash bar'; _e['signup'] = 'No tickets; bring a dish'
    if s == 'camp-encore-jingle-bell-jubilee-kittery-me': _e['n'] = 'Camp ENCORE Jingle Bell Jubilee in Kittery'
    if s == 'the-pigeon-gets-a-big-time-holiday-extravaganza-portland-me': _e['n'] = 'The Pigeon Gets a Big Time Holiday Extravaganza in Portland'

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
