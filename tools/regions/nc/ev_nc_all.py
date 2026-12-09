"""North Carolina: every card on the new North Carolina guides (Dec 9 2026, state autopilot, one pass; docs/north-carolina-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json, with tools/regions/evparse.py for long
runs) and the Dec 9 recheck of each host's page (recheck.json): dropped events are left off, carried ones keep the day
their event page was checked, the rest are dated Dec 9. Each guide's region module picks its cards with pick(g).
The city guides (Charlotte, Durham, Greensboro, Winston-Salem) take their suburbs' cards through flagship_cards.py."""
import os, json, re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'NC'
G = '/north-carolina-events/{}/best-christmas-activities'
STATE = '/north-carolina-events/best-christmas-activities'
GK = {G.format('wake-county'): 'wc', G.format('concord-lake-norman'): 'cln', STATE: 'nc'}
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

A = []
for _cp, _xs in json.load(open(os.path.join(H, 'events_import.json'))).items():
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(card(GK[_cp], _x))

# Two Rocky Mount area event pages have no "about" paragraphs, so the importer left them out; their cards are written here
# from the event pages' own facts (checked on the hosts' pages Nov 16 2026; carried in recheck.json).
_HAND = [
 dict(slug='tarboro-christmas-parade-nc', raw_name='Tarboro Christmas Parade', n='Tarboro Christmas Parade', town='Tarboro', tag='Holiday parade', ty='parade',
      venue='Main Street', street='Main Street', loc='Tarboro', zip='27886', geo='Main Street, Tarboro, NC 27886',
      d=[['2026-12-13', '14:00', '16:00', '']], when='Sunday, December 13, 2026, 2 to 4 pm', cost='Free to watch', free=True, ages='All ages',
      body=['The Tarboro Edgecombe Chamber of Commerce runs the town&rsquo;s Christmas parade on a Sunday afternoon, from the 200 block of Main Street to the Tarboro Shopping Center near Hope Lodge Street.',
            'Watching is free; entry fees apply only to groups that walk or ride in it.'],
      tip='The route runs the length of Main Street, so the north end near the 200 block is where it starts.',
      host=('Tarboro Edgecombe Chamber of Commerce', 'https://business.discoveredgecombe.com/events/details/2026-tarboro-christmas-parade-12473'),
      signup='Free; details on the host&rsquo;s page', checked='2026-11-16'),
 dict(slug='unwrap-the-jazz-with-the-tar-river-swing-band-rocky-mount-nc', raw_name='Unwrap the Jazz with the Tar River Swing Band', n='Unwrap the Jazz with the Tar River Swing Band',
      town='Rocky Mount', tag='Holiday concert', ty='show', venue='The Dunn Center', street='3400 N Wesleyan Blvd', loc='Rocky Mount', zip='27804',
      geo='3400 N Wesleyan Blvd, Rocky Mount, NC 27804', d=[['2026-12-15', '19:30', '21:30', '']], when='Tuesday, December 15, 2026, 7:30 to 9:30 pm',
      cost='Adults $30 plus a $0.75 fee; children and college students with ID free', free=False, ages='All ages',
      body=['The Tar River Swing Band plays Christmas favorites in a big band style at the Dunn Center on the North Carolina Wesleyan campus, presented by the Tar River Orchestra and Chorus.',
            'Adult tickets are $30 through Etix, and the host says children get in free. It is a 90 minute evening concert.'],
      tip='Children are free, so a school night concert costs the price of the grown ups&rsquo; tickets.',
      host=('Tar River Orchestra and Chorus', 'https://www.tarriverlive.com/event-details/unwrap-the-jazz'),
      signup='Tickets and details on the host&rsquo;s page', checked='2026-11-16'),
]
for _h in _HAND: A.append(card('nc', _h))

# Lead events a city guide already carries, given their own card on the new guide (mk_reuse.py, rechecked the same way)
for _g, _xs in json.load(open(os.path.join(H, 'events_reuse.json'))).items():
    for _x in filter(None, map(recheck, _xs)):
        A.append(card(_g, _x))

def pick(g):
    return [e for e in A if e['g'] == g]
E = A  # dryrun_sql.py reads E
