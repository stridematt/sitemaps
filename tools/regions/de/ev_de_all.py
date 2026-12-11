"""Delaware: every card on the Delaware state guide (Dec 10 2026, state autopilot, one pass; docs/delaware-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 9 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. See docs/state-autopilot.md section 3b. reg_de.py picks the cards with pick('de'). Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'DE'
GK = {'/delaware-events/best-christmas-activities': 'de'}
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

# Dec 10 2026: the event pages cut the first sentence of several bodies; these are written again from the event pages'
# own facts and the hosts' pages (read Dec 10 2026). The Holiday Lights Express now links the railroad's own page (the
# Visit Wilmington page it linked answers 403 and is not the organizer), with its days from the railroad's schedule.
_BODY = {
 'dashing-through-downtown-dover-parade-de': [
   'Downtown Dover&rsquo;s Dashing Through Downtown parade steps off on Saturday, December 12, 2026, at 5:30 pm, starting at Federal Street and heading west on Loockerman Street.',
   'The host says the parade is cancelled if it rains, so we would check the forecast that afternoon.'],
 'delaware-ballet-presents-the-nutcracker-dover-de': [
   'Delaware Ballet brings The Nutcracker to the Schwartz Center for the Arts in Dover for five performances over one weekend.',
   'Curtain times are Friday, December 11 at 7 pm, Saturday, December 12 at 2 and 6 pm, and Sunday, December 13 at 11 am and 3 pm. Tickets are sold online and at the door.'],
 'holiday-classics-series-dover-de': [
   'The Biggs Museum of American Art runs a Holiday Classics Series in three parts at the Schwartz Center for the Arts, 226 S. State Street in Dover, not at the museum itself.',
   'Part 1 is Thursday, December 17, from 6 to 10 pm, Part 2, the sing-along, is Friday, December 18, from 6 to 10 pm, and Part 3 is Saturday, December 19, from 1 to 5 pm. The museum&rsquo;s calendar gives the titles and times but no prices.'],
 'kent-county-holiday-party-dover-de': [
   'Autism Delaware holds its Kent County Holiday Party on Sunday, December 13, 2026, from noon to 2 pm at the Delaware State Troopers Association, 6349 N. Dupont Highway in Cheswold.',
   'Volunteers wrap each gift on the spot, Santa drops in for photos, and pizza, snacks and water are served. Tickets are not sold at the door; register ahead through the host&rsquo;s page.'],
 'merry-makers-harrington-de': [
   'The Harrington Public Library&rsquo;s Makerspace is open for Merry Makers on Monday, December 21, 2026, from 9 am to 4:30 pm. Kids, tweens and teens make a holiday ornament to take home.',
   'It is a stop-by craft, so families can come any time in those hours. The library&rsquo;s page lists no price and no registration.'],
 'art-factory-christmas-through-the-window-greenwood-de': [
   'Art Factory at the Greenwood Public Library paints a Christmas window scene on Wednesday, December 16, 2026, in two sessions, 2:30 to 3:30 pm and 4 to 5 pm, in Meeting Room A.',
   'Children 5 to 18 register for one session, and no painting experience is needed. The page lists no price; the library&rsquo;s number is (302) 855-1242.'],
 'storybook-time-at-historic-odessa-de': [
   'Historic Odessa reads a holiday story to young children on Saturday, December 19, 2026, at 11 am, then lets them find scenes from the story in its annual holiday exhibit.',
   'It is free, and reservations are required by phone at 302-378-4119 or 302-378-5562.'],
 'town-of-felton-5th-annual-christmas-parade-de': [
   'The Town of Felton&rsquo;s 5th annual Christmas parade runs on Friday, December 18, 2026. Lineup begins at 6 pm and the parade steps off at 7 pm.'],
 'gift-of-lights-at-dover-motor-speedway-de': [
   'Gift of Lights turns Dover Motor Speedway into a drive-through light show every night from November 26, 2026 to January 3, 2027.',
   'It opens at 5 pm, until 9 pm Sunday to Thursday and 10 pm on Fridays, Saturdays and December 20 to 27. One ticket covers the whole carload.'],
 'an-american-colonial-revival-christmas-exhibit-odessa-de': [
   'Historic Odessa&rsquo;s 2026 holiday exhibit, An American Colonial Revival Christmas, fills its historic houses with the season from November 10 to December 31, 2026, open 10 am to 4:30 pm.',
   'Adult admission is $15. The candlelight tour of the exhibit on December 17 is sold out; the daytime exhibit is not.'],
 'holiday-magic-at-riverbright-wilmington-de': [
   'Riverbright lights the Christina Riverwalk at Riverfront Wilmington from November 27, 2026 to January 3, 2027, with the trees and light poles along the boardwalk wrapped in lights and seasonal decor.',
   'The display stretches almost 2 miles along the river, by the Delaware Children&rsquo;s Museum and the riverfront restaurants.'],
 'noel-at-nemours-wilmington-de': [
   'Noël at Nemours dresses the Nemours Estate mansion and gardens for the holidays from November 24 to December 30, 2026, Tuesday to Sunday from 10 am to 5 pm, with Late Nights to 8 pm on Saturdays in December.',
   'Live music plays through the season. A Noël Day Pass is $25 for adults and $12 for children 6 to 16; ages 5 and under are free, and a family pass is $45.'],
 'holiday-lights-express-wilmington-de': [
   'The Wilmington and Western Railroad&rsquo;s Holiday Lights Express is a one-hour evening ride through the Red Clay Valley in 100-year-old heated coaches covered in thousands of lights, past homes and yards the neighbors decorate for the train.',
   'Santa does not ride this train; he is on the Santa Claus Express. Trains leave Greenbank Station on set evenings from December 10 to 31, most at 5:30, 7 and 8:30 pm. Coach seats are $19 for adults, $18 for seniors and $17 for children 2 to 12; under 2 ride free.'],
}
_WHEN = {'holiday-lights-express-wilmington-de': 'Evenings December 10, 11, 13, 16 to 20, 23 and 26 to 31, 2026, most at 5:30, 7 and 8:30 pm',
         'storybook-time-at-historic-odessa-de': 'Saturday, December 19, 2026, 11 am',
         'gift-of-lights-at-dover-motor-speedway-de': 'Nightly to January 3, 2027, from 5 pm; 9 pm close Sunday to Thursday, 10 pm Fridays, Saturdays and December 20 to 27'}
_COST = {'holiday-lights-express-wilmington-de': 'Adults $19, seniors $18, children 2 to 12 $17, under 2 free'}
_HOST = {'holiday-lights-express-wilmington-de': ('Wilmington and Western Railroad', 'https://wwrr.com/holiday-lights-express/')}
_TIP = {'holiday-lights-express-wilmington-de': 'The 5:30 pm trains are the easiest with little ones; seats are assigned when you book.',
        'storybook-time-at-historic-odessa-de': 'Call ahead to reserve; the exhibit rooms are a short walk after the story.'}
_LX = [('2026-12-10', '20:30'), ('2026-12-11', '19:00'), ('2026-12-13', '17:30'), ('2026-12-16', '17:30'), ('2026-12-17', '17:30'), ('2026-12-18', '20:30'),
       ('2026-12-19', '19:00'), ('2026-12-20', '19:00'), ('2026-12-23', '17:30')] + [(f'2026-12-{d}', '17:30') for d in range(26, 32)]
_D = {'holiday-lights-express-wilmington-de': [[a, b, '', ''] for a, b in _LX],
      'storybook-time-at-historic-odessa-de': [['2026-12-19', '11:00', '', '']]}
_AGES = {}
for _e in A:
    s = _e['slug']
    if s in _BODY: _e['body'] = _BODY[s]
    if s in _WHEN: _e['when'] = _WHEN[s]
    if s in _TIP: _e['tip'] = _TIP[s]
    if s in _D: _e['d'] = _D[s]
    if s in _AGES: _e['ages'] = _AGES[s]
    if s in _COST: _e['cost'] = _COST[s]
    if s in _HOST: _e['host'] = _HOST[s]; _e['src'] = _HOST[s][1]

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

# Delaware pass 2 (Dec 10 2026, docs/delaware-regions.md "Pass 2"; Matt: "make sure we didn't get lazy here"): Wilmington and
# New Castle County get a region guide of their own (15 cards on December 12). Their cards move off the state guide; the state
# guide keeps Dover, Kent County and Sussex County and reuses four of the region's events (REUSE), the Odessa story time among
# them so the state guide keeps a free card.
NCC_T = {'Wilmington', 'Winterthur', 'New Castle', 'Newark', 'Delaware City', 'Odessa', 'Townsend', 'Middletown', 'Hockessin', 'Bear', 'Claymont', 'Yorklyn', 'Greenville'}
for _e in A:
    if _e['g'] == 'de' and _e['town'] in NCC_T: _e['g'] = 'ncc'
REUSE = ['yuletide-at-winterthur-de', 'noel-at-nemours-wilmington-de', 'zoo-lights-and-christmas-nights-townsend-de', 'storybook-time-at-historic-odessa-de']
FIRST_DAY = '2026-12-11'   # pass 2 publishes on December 10 or 11: cards whose last date is December 10 are left off

def _live(e):
    return max(((r[3] if len(r) > 3 else '') or r[0]) for r in e['d']) >= FIRST_DAY

def pick(g):
    out = [e for e in A if e['g'] == g and _live(e)]
    if g == 'de': out += [dict(e, g='de') for s in REUSE for e in A if e['slug'] == s]
    return out
E = A   # dryrun_sql.py seeds every card
