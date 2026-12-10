"""Illinois: every card on the new Chicagoland region guides (Dec 9 2026, state autopilot pass 1; docs/illinois-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json, with tools/regions/evparse.py for long
runs) and the Dec 9 recheck of each host's page (recheck.json, written from host_fetch.py and a Chrome pass): dropped events
are left off, carried ones keep the day their event page was checked, the rest are dated Dec 9. Each guide's region module
picks its cards with pick(g). The Waukegan and Naperville city guides take their suburbs' cards through flagship_cards.py
(HAND holds two Aurora cards the importer could not read, written from their hosts' pages on Dec 9)."""
import os, json, re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'IL'
G = '/illinois-events/{}/best-christmas-activities'
GK = {G.format('north-shore'): 'ns', G.format('northwest-suburbs'): 'nw', G.format('dupage-county'): 'dp',
      G.format('fox-valley'): 'fv', G.format('joliet-southwest-suburbs'): 'sw'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    if x['slug'] in _RC.get('date_fix', {}):
        keep = set(_RC['date_fix'][x['slug']]); x['d'] = [r for r in x['d'] if r[0] < '2026-12-10' or r[0] in keep]
    # FareHarbor links always carry the affiliate code (Matt's standing rule)
    u = x['host'][1]
    if 'fareharbor.com' in u and 'rallytakesthetrain-usd' not in u:
        u += ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
        x['host'] = (x['host'][0], u)
    return x

_NOPRICE = re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er.?s? (page|site)|see the host page for prices|ticketed|check with .*|tickets required|general admission)\.?$', re.I)

def card(g, x):
    return dict(g=g, slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'], venue=x['venue'], street=x['street'],
                loc=x['loc'], zip=x['zip'], geo=x['geo'], d=x['d'], when=x['when'],
                cost='No price listed by the host' if _NOPRICE.match(x['cost'].strip()) else x['cost'], free=x['free'], ages=x['ages'],
                body=x['body'], tip=x['tip'], host=tuple(x['host']), signup=x['signup'], checked=x['checked'], imported=True,
                new=False, src=x['host'][1], lat=None, lng=None)

IMP = json.load(open(os.path.join(H, 'events_import.json')))
A = []
for _cp, _xs in IMP.items():
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(card(GK[_cp], _x))

# Two Aurora event pages have no "about" paragraphs, so the importer left them out; both are big draws (the Christkindlmarket
# page has 4,763 Search Console impressions in 28 days). Their cards are written from the hosts' pages, read in Chrome on Dec 9.
HAND = {G.format('naperville'): [
 dict(slug='christkindlmarket-aurora-il', raw_name='Christkindlmarket Aurora', n='Christkindlmarket Aurora', town='Aurora', tag='Christmas market', ty='market',
      venue='RiverEdge Park', street='360 N Broadway', loc='Aurora', zip='60505', geo='360 N Broadway, Aurora, IL 60505',
      d=[['2026-11-20', '11:00', '', '2026-12-24']],
      when='Thursdays to Sundays, November 20 to December 24, 2026; Thursdays 11 am to 7 pm, Fridays and Saturdays 11 am to 9 pm, Sundays 11 am to 6 pm; also Monday, December 21 to Wednesday, December 23, 11 am to 7 pm, and Christmas Eve, 11 am to 4 pm',
      cost='No admission price listed by the host; some events are ticketed', free=False, ages='All ages',
      body=['The German American Events team that runs Chicago&rsquo;s Christkindlmarket sets up a second market in Aurora, at RiverEdge Park beside the Fox River, with more than 60 vendors.',
            'It opens Thursday to Sunday through December 20, then every day from December 21 to Christmas Eve. The host lists free entertainment through the season as well as ticketed events at the park.'],
      tip='Fridays and Saturdays run latest, to 9 pm; Christmas Eve closes at 4 pm.',
      host=('Christkindlmarket Aurora (German American Events)', 'https://www.enjoyaurora.com/christkindlmarket/'),
      signup='Details on the host&rsquo;s page', checked='2026-12-09'),
 dict(slug='santa-photos-peanuts-christmas-experience-aurora-il', raw_name='Peanuts Christmas Experience with Santa at Fox Valley Mall',
      n='Peanuts Christmas Experience with Santa at Fox Valley Mall', town='Aurora', tag='Santa photos', ty='santa',
      venue='Fox Valley Mall, Macy&rsquo;s Court, Lower Level', street='195 Fox Valley Center Dr', loc='Aurora', zip='60504', geo='195 Fox Valley Center Dr, Aurora, IL 60504',
      d=[['2026-11-06', '', '', '2026-12-24']],
      when='Daily, November 6 to December 24, 2026 (closed Thanksgiving Day); Santa&rsquo;s hours are on the mall&rsquo;s page',
      cost='Photo packages for purchase', free=False, ages='All ages',
      body=['Fox Valley Mall&rsquo;s Santa sits in a Peanuts Christmas set this year, with Snoopy and friends, in Macy&rsquo;s Court on the lower level.',
            'The mall says reservations are encouraged but not required, and walk-ups are welcome.'],
      tip='Reserving a time online saves the wait on December weekends; walk-ups still work on weekdays.',
      host=('Fox Valley Mall', 'https://www.shopfoxvalleymall.com/event/31772-peanuts-christmas-experience-with-santa'),
      signup='Details on the host&rsquo;s page', checked='2026-12-09'),
]}

# Dec 9 recheck: the Metropolis main stage shows of A Christmas Carol (December 13, 20 and 24) are sold out; the card keeps the
# Family Series matinees (date_fix in recheck.json) and says so.
_WHEN = {'a-christmas-carol-arlington-heights-il': 'Family Series matinees, December 3 to 19, 2026, at 10 am and 12:30 pm (the main stage shows on December 13, 20 and 24 were sold out when we checked on December 9)'}
for _e in A:
    if _e['slug'] in _WHEN: _e['when'] = _WHEN[_e['slug']]

# voice: a host's own phrase repeated in a card body is still our page's word
_FIX = [('the perfect way to kick off the holiday season in the heart of Hinsdale', 'a way to start the holiday season in downtown Hinsdale')]
for _e in A:
    for _a, _b in _FIX: _e['body'] = [x.replace(_a, _b) for x in _e['body']]

def pick(g):
    return [e for e in A if e['g'] == g]
E = A  # dryrun_sql.py reads E

# Illinois pass 2 (Dec 10 2026, docs/illinois-regions.md "Pass 2"): the state guide /illinois-events/best-christmas-activities.
# Its own towns are every live town page pass 1 left: Rockford, Freeport and DeKalb; Peoria, East Peoria and Pekin; Champaign,
# Urbana and Monticello; Bloomington and Normal; Springfield and Decatur; Kankakee; Moline; and the Metro East towns (Belleville,
# Edwardsville, Alton) and Carbondale. events_import2.json is the importer's output for them (publish day December 11), plus
# three Chicagoland event pages that had no town page and no card (city_path NULL in D1): they go on the Northwest Suburbs and
# DuPage County guides. recheck2.json is the Dec 10 recheck of every host. HAND2 holds two event pages the importer could not
# read (no about text or no host link), written from the hosts' pages on Dec 10; ev_new2.py the one new event page. The state
# guide also reuses the lead cards of the pass 1 guides (REUSE2), the same event pages, rechecked on their hosts on Dec 10.
_RC2 = json.load(open(os.path.join(H, 'recheck2.json')))
_FREE_SENT = re.compile(r'(?:\s|^)(?:It|Admission|Entry|The event) is free[^.]*\.', re.I)

def recheck2(x):
    if x['slug'] in _RC2['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC2['carried']: x['checked'] = _RC2['checked']
    if x['slug'] in _RC2['no_free']:
        x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
        x['body'] = [_FREE_SENT.sub('', b).strip() for b in x['body']]
    for k, v in _RC2['fix'].get(x['slug'], {}).items(): x[k] = v
    if x['slug'] in _RC2['fix'] and not x['free']: x['signup'] = 'Details on the host&rsquo;s page'
    if _NOPRICE2.match(x['cost'].strip()): x['cost'] = 'No price listed by the host'
    return x
_NOPRICE2 = re.compile(r'^(check the host.{1,12}s page|see the (host|park district|symphony) (page|site)( for prices)?|tickets required, see .*|ticketed, limited seats)\.?$', re.I)

SG = '/illinois-events/best-christmas-activities'
GK2 = dict(GK, **{SG: 'il'})
HAND2 = [
 dict(slug='santas-station-normal-il', raw_name='Santa&rsquo;s Station', n='Santa&rsquo;s Station in Uptown Normal', town='Normal', tag='Santa visit', ty='santa',
      venue='Uptown Station', street='11 Uptown Circle', loc='Normal', zip='61761', geo='11 Uptown Circle, Normal, IL 61761',
      d=[['2026-12-11', '17:00', '19:00', ''], ['2026-12-12', '13:00', '16:00', ''], ['2026-12-13', '13:00', '16:00', ''], ['2026-12-14', '17:00', '19:00', ''],
         ['2026-12-15', '17:00', '19:00', ''], ['2026-12-16', '17:00', '19:00', ''], ['2026-12-17', '17:00', '19:00', ''], ['2026-12-18', '17:00', '19:00', ''],
         ['2026-12-19', '13:00', '16:00', ''], ['2026-12-20', '13:00', '16:00', ''], ['2026-12-21', '13:00', '16:00', ''], ['2026-12-22', '13:00', '16:00', ''],
         ['2026-12-23', '13:00', '16:00', ''], ['2026-12-24', '13:00', '15:00', '']],
      when='Daily, December 11 to 24, 2026: to December 20, Monday to Friday 5 to 7 pm and Saturday and Sunday 1 to 4 pm; December 21 to 23, 1 to 4 pm; Christmas Eve, 1 to 3 pm',
      cost='Free; donations welcome', free=True, ages='All ages',
      body=['Santa&rsquo;s Station is the Town of Normal&rsquo;s Santa visit inside Uptown Station, open every day from December 11 to Christmas Eve. Visits are free, and the donations it encourages go to local nonprofit organizations.',
            'While families wait, there is holiday music in the station. The town does not provide a photographer, so bring your own camera or phone.'],
      tip='Christmas week moves to afternoons, 1 to 4 pm from December 21 to 23, so it fits a school break day.',
      host=('Town of Normal', 'https://www.normalil.gov/1683/Santas-Station'), signup='Free; details on the host&rsquo;s page', checked='2026-12-10'),
 dict(slug='laser-nutcracker-fantasy-peoria-il', raw_name='Laser Nutcracker Fantasy', n='Laser Nutcracker Fantasy at the Peoria Riverfront Museum', town='Peoria', tag='Holiday show', ty='show',
      venue='Peoria Riverfront Museum planetarium', street='Peoria Riverfront Museum', loc='Peoria', zip='', geo='Peoria Riverfront Museum, Peoria, IL',
      d=[['2026-12-12', '12:15', '', ''], ['2026-12-19', '12:15', '', ''], ['2026-12-26', '12:15', '', '']],
      when='Saturdays, December 12, 19 and 26, 2026, 12:15 pm', cost='No price listed by the host', free=False, ages='All ages',
      body=['The Peoria Riverfront Museum&rsquo;s planetarium tells the Nutcracker story in laser light, set to the music, at a quarter past noon on three Saturdays in December.',
            'The museum&rsquo;s events calendar lists the three shows, the last one the Saturday after Christmas.'],
      tip='The December 12 show follows the museum&rsquo;s Polar Express family breakfast that morning, so the two make one outing.',
      host=('Peoria Riverfront Museum', 'https://www.peoriariverfrontmuseum.org/events'), signup='Details on the host&rsquo;s page', checked='2026-12-10'),
]
_IMP2 = json.load(open(os.path.join(H, 'events_import2.json')))
_IMP2[SG] = _IMP2[SG] + HAND2
for _cp, _xs in _IMP2.items():
    for _x in filter(None, map(recheck2, _xs)):
        A.append(card(GK2[_cp], _x))
from ev_new2 import NEW as _NEW2
A += [dict(e) for e in _NEW2]
REUSE2 = ['romeoville-festival-of-lights-il', 'lightscape-at-chicago-botanic-garden-glencoe-il', 'winter-lights-at-central-park-in-oak-brook-il',
          'winter-wonder-lights-at-peck-farm-park-geneva-il', 'willow-hill-lights-drive-thru-holiday-show-northbrook-il', 'christkindlmarket-aurora-il']
FIRST_DAY = '2026-12-12'   # pass 2 publishes on December 11: cards whose last date is December 11 or earlier are left off the state guide

def _live(e):
    return max((r[3] or r[0]) for r in e['d']) >= FIRST_DAY

def pick_state():
    own = [e for e in A if e['g'] == 'il' and _live(e)]
    pool = A + [card('aurora', dict(h, tag=h['tag'], ty=h['ty'])) for h in HAND[G.format('naperville')]]
    re2 = []
    for s in REUSE2:
        e = next(x for x in pool if x['slug'] == s)
        chk = _RC2['checked'] if s not in _RC2['carried'] else e['checked']
        re2.append(dict(e, g='il', checked=chk))
    return own + re2
E = A

# Pass 2 rebuilds the Northwest Suburbs and DuPage County guides (the three orphan cards); cards over before the publish day come off
# them on the way (the gate's no-past-events check). The other pass 1 guides are not rebuilt and build as before.
_REBUILT = ('nw', 'dp')
def pick(g):
    return [e for e in A if e['g'] == g and (g not in _REBUILT or max((r[3] or r[0]) for r in e['d']) >= '2026-12-11')]
