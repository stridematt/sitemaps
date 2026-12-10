"""Connecticut: every card on the Connecticut guides, and the suburb cards for the Hartford city guide (Dec 10 2026, state
autopilot, one pass; docs/connecticut-regions.md). Built from the event pages by tools/regions/ev_import_state.py
(events_import.json; events_extra.json holds four New Haven events the importer's duplicate rule skipped, two of them
rebuilt from their own event pages one at a time) and the Dec 10 recheck of each host's page (recheck.json, from
host_fetch.py and a read of the pages it flagged): dropped events are left off, carried ones keep the day their event page
was checked, the rest are dated Dec 10. _FIX replaces what the recheck found on the hosts' own pages (five event pages
linked a news article or a listing site, not the organizer). Each guide's region module picks its cards with pick(g).
Free only where the host says free."""
import os, sys, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'va'))
from ev_nova import days
ST = 'CT'
G = '/connecticut-events/{}/best-christmas-activities'
STATE = '/connecticut-events/best-christmas-activities'
GK = {G.format('fairfield-county'): 'fc', G.format('new-haven-shoreline'): 'nh', STATE: 'ct', G.format('hartford'): 'hartford'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))
TODAY = '2026-12-10'
FIRST_DAY = '2026-12-11'   # the guides publish on December 10 or 11: cards whose last date is December 10 are left off

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']:
        x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
        _nf = lambda p: ' '.join(z for z in _re.split(r'(?<=[.;])\s+', p) if not _re.search(r'\bfree\b(?! public library| parking)|no-cost|no cost|no charge', z, _re.I))
        x['body'] = [b for b in map(_nf, x['body']) if b.strip()] or ['Details and any costs are on the host&rsquo;s page.']
        if _re.search(r'\bfree\b(?! parking)', x['tip'], _re.I): x['tip'] = 'The host lists no price, so check its page before you go.'
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|cost not listed|see the host page for prices|ticketed(, see the event page)?|tickets required|general admission|check the host(&rsquo;|.)s page|tickets required, prices on the .*)\.?$', _re.I)

A = []
for _f in ('events_import.json', 'events_extra.json'):
    for _cp, _xs in json.load(open(os.path.join(H, _f))).items():
        if _cp not in GK: continue
        for _x in filter(None, map(recheck, _xs)):
            c = _x['cost'].strip()
            if _NOPRICE.match(c): c = 'No price listed by the host'
            A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                          loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=c, free=_x['free'], ages=_x['ages'],
                          body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                          new=False, src=_x['host'][1], lat=None, lng=None))

# Dec 10 recheck: facts read on the organizers' own pages (the event page's host link was a news article or a listing site,
# or its date rows ran every day where the host lists open days)
_GW = lambda w, s: ('09:00', '15:00') if s == '2026-12-24' else (('09:00', '18:00') if w == 5 else (None if w == 6 else ('12:00', '18:00')))
_FIX = {
 'lantern-lights-a-mystic-holiday-ct': dict(host=('Mystic Seaport Museum', 'https://mysticseaport.org/lantern-lights'),
     cost='Thursdays and Sundays $42 adults and $30 youth, Fridays and Saturdays $48 and $30; children 3 and under free (member prices are lower)'),
 'hubbard-park-festival-of-silver-lights-meriden-ct': dict(host=('City of Meriden', 'https://www.meridenct.gov/community-events/2026/11/25/festival-of-silver-lights/'),
     d=[['2026-11-25', '17:00', '', '2027-01-03']], when='Nightly from November 25, 2026 to January 3, 2027, 5 pm to 6 am',
     body=['The City of Meriden lists the Festival of Silver Lights at Hubbard Park, 999 West Main Street, nightly from Wednesday, November 25, 2026 to Sunday, January 3, 2027, from 5 pm to 6 am.',
           'The displays are set around the park, so this is an outing on foot or a slow loop by car after dark.']),
 'the-holiday-wish-express-stamford-ct': dict(host=('The Holiday Wish', 'https://theholidaywish.com/'),
     cost='$35 ages 3 to 12, $46 ages 13 and up, fees included; 2 and under free',
     body=['The Holiday Wish Express is an indoor Christmas walk at Stamford Town Center, November 21 to December 24, 2026, built around a virtual train ride to the North Pole, with themed scenes, live characters and photo stops along the way.',
           'Single tickets are sold for timed entry, and the host sells family bundles of four or five with photos included. It warns that waits can reach an hour at peak times, so arrive 15 minutes before your ticket time.']),
 '18th-annual-greenwich-reindeer-festival-and-santas-workshop-ct': dict(host=('Greenwich Reindeer Festival', 'https://www.greenwichreindeerfestival.com/'),
     d=days('2026-11-27', '2026-12-24', _GW), cost='No price listed by the host; photos with Santa are ordered on its form',
     body=['The 18th Greenwich Reindeer Festival and Santa&rsquo;s Workshop fills Sam Bridge Nursery and Greenhouses on North Street, November 27 to December 24, 2026: photos with Santa, live reindeer, a coloring station and letter writing to Santa.',
           'Photos with Santa are first come, first served, rain or shine, Monday to Friday noon to 6 pm and Saturday 9 am to 6 pm; it is closed Sundays, and Christmas Eve runs 9 am to 3 pm. Dogs on leashes can have their photo taken too.']),
 'winterfair-new-havens-holiday-market-ct': dict(host=('Winterfair', 'https://www.winterfairnewhaven.com/newhaven'),
     when='Saturdays and Sundays, November 28 to December 20, 2026, 11 am to 4 pm (closed Sunday, December 6)'),
 'north-pole-express-at-essex-steam-train-ct': dict(
     d=days('2026-12-11', '2026-12-23', lambda w, s: None if (w == 0 or s == '2026-12-21') else (('14:00', '20:00') if w >= 5 else ('16:00', '20:00')))),
 'glow-wild-at-connecticuts-beardsley-zoo-bridgeport-ct': dict(
     d=days('2026-12-11', '2026-12-20', lambda w, s: ('17:30', '21:30') if w >= 3 else None)),
}
# Event pages whose about text lost its first sentence (cut at "St." or "Mrs.") or carried only a closing line: a first
# paragraph written from the same event page's own facts (when, where, what), nothing added
_LEAD = {
 'twas-the-night-before-wallingford-ct': ('&rsquo;Twas the Night Before by Cirque du Soleil in Wallingford', 'Cirque du Soleil&rsquo;s &rsquo;Twas the Night Before is a Christmas show built on the poem A Visit from St. Nicholas.', 'It tells of'),
 'storytelling-and-selfies-with-santa-and-mrs-claus-new-haven-ct': (None, 'On three Sunday afternoons, Santa and Mrs. Claus settle into the lower level of the Barnes &amp; Noble at the Yale Bookstore on Broadway.', 'They read'),
 'next-stop-santa-trolley-rides-east-haven-ct': ('Next Stop Santa Trolley Rides in East Haven', 'Next Stop, Santa takes families on a heated, decorated trolley at the Shore Line Trolley Museum in East Haven to meet Santa, tell him their wish lists and take photos, on Thanksgiving weekend and December weekends through December 20, 2026.', None),
 'pancake-breakfast-with-santa-east-haven-ct': (None, 'The Shore Line Trolley Museum serves a pancake breakfast on Saturdays in December while Santa goes from table to table to greet families, with seatings at 8:30 and 9:30 am.', None),
 'connecticut-ballet-presents-the-nutcracker-stamford-ct': (None, 'Connecticut Ballet brings The Nutcracker to the Palace Theatre in Stamford for four shows on December 12 and 13, 2026, with a meet and greet with the dancers after each one.', None),
 'holiday-market-at-mill-river-park-stamford-ct': (None, 'Mill River Park in downtown Stamford holds a holiday market on Saturday, December 12 and Sunday, December 13, 2026, from 11 am to 5 pm.', None),
 'santas-circus-stamford-ct': (None, 'Santa&rsquo;s Circus plays the Palace Theatre in Stamford on Sunday, December 20, 2026, at 4 pm, a holiday circus show for families.', None),
 'world-ballet-company-the-nutcracker-with-a-live-orchestra-stamford-ct': (None, 'World Ballet Company dances The Nutcracker with a live orchestra at the Palace Theatre in Stamford on Monday, December 28, 2026, at 7 pm, during the school break.', None),
 'holiday-extravaganza-in-shelton-new-haven-symphony-orchestra-ct': (None, 'The New Haven Symphony Orchestra brings its Holiday Extravaganza to Shelton High School on Saturday, December 19, 2026, at 3 pm, a family concert of holiday music.', None),
 'holiday-extravaganza-new-haven-symphony-orchestra-ct': (None, 'The New Haven Symphony Orchestra plays its Holiday Extravaganza at Woolsey Hall on Sunday, December 20, 2026, at 3 pm, a matinee of holiday music with sing-alongs.', None),
 'dashing-through-downtown-holiday-parade-middletown-ct': (None, 'Dashing Through Downtown is Middletown&rsquo;s holiday parade down Main Street on Friday, December 11, 2026, at 7 pm, part of the Middlesex Chamber&rsquo;s Holiday on Main Street.', None),
 'holiday-on-main-street-paws-and-claus-day-middletown-ct': (None, 'Paws and Claus Day is the Saturday, December 12 stop of the Middlesex Chamber&rsquo;s Holiday on Main Street in Middletown, from 10:30 am, with photos with Santa that pets can join.', None),
 'festival-of-lights-mystic-ct': (None, 'Olde Mistick Village holds its Festival of Lights on Friday, December 11, 2026, from 4 to 9 pm, with candles lining the village paths.', None),
 'holiday-lights-spectacular-mystic-ct': (None, 'Olde Mistick Village lights its Holiday Lights Spectacular every evening from November 20, 2026 to the end of January 2027; the village calls it the largest holiday light display in southern New England.', None),
 'meet-santa-in-the-meeting-house-mystic-ct': (None, 'Santa sits in the Meeting House at Olde Mistick Village on Saturday, December 12 and Sunday, December 13, 2026, from noon to 4 pm.', None),
}
_NAME = {'the-nutcracker-new-haven-ballet-ct': 'The Nutcracker by New Haven Ballet',
         'holiday-extravaganza-new-haven-symphony-orchestra-ct': 'New Haven Symphony Orchestra Holiday Extravaganza',
         'holiday-extravaganza-in-shelton-new-haven-symphony-orchestra-ct': 'New Haven Symphony Holiday Extravaganza in Shelton'}
for _e in A:
    _e['n'] = _NAME.get(_e['slug'], _e['n'])
    if _e['slug'] in _LEAD:
        n, lead, cut = _LEAD[_e['slug']]
        if n: _e['n'] = n
        b0 = _e['body'][0]
        _e['body'] = [lead + (' ' + b0[b0.index(cut):] if cut else '')] + (_e['body'][1:] if cut else _e['body'])
    # "free with aquarium admission" is not free
    if _re.search(r'free with .{0,20}admission', _e['cost'], _re.I): _e['free'] = False
    # the Eli Whitney Museum's page and the event page list the layout on weekends too, 10 am to 3 pm
    if _e['slug'] == 'a-c-gilberts-american-flyer-train-show-hamden-ct':
        _e['d'] = sorted(_e['d'] + [[x, '10:00', '15:00', ''] for x in ('2026-12-12', '2026-12-13', '2026-12-19', '2026-12-20')])
        _e['when'] = 'Saturdays and Sundays 10 am to 3 pm into January, plus December 24 (10 am to 1 pm) and December 28 to 30 (10 am to 3 pm)'
for _e in A:
    for k, v in _FIX.get(_e['slug'], {}).items(): _e[k] = v
    if 'host' in _FIX.get(_e['slug'], {}): _e['src'] = _e['host'][1]

def _fh(u):   # FareHarbor links always carry the affiliate code (Matt's standing rule)
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
_VOICE = [('surrounded by brilliant displays of animals, nature and vibrant colors', 'past lit displays of animals and nature'), ('in the heart of ', 'in '), ('unforgettable ', ''), ('whimsical ', ''), ('magical ', ''), ('Magical ', ''), ('nestled ', '')]
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])
    for _a, _b in _VOICE:
        _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)
    _e['when'] = _re.sub(r'(\d{1,2}(?::\d\d)? ?[ap]m(?: to \d{1,2}(?::\d\d)? ?[ap]m)?), \1\b', r'\1', _e['when'])
    _e['d'] = [r for r in _e['d'] if (r[3] or r[0]) >= FIRST_DAY]

# the region guides' lead events, reused as cards on the state guide (the same event pages, the same checks)
REUSE = ['glow-wild-at-connecticuts-beardsley-zoo-bridgeport-ct', 'the-holiday-wish-express-stamford-ct', '18th-annual-greenwich-reindeer-festival-and-santas-workshop-ct',
         'north-pole-express-at-essex-steam-train-ct', 'the-hip-hop-nutcracker-new-haven-ct', 'winterfair-new-havens-holiday-market-ct']

def _live(e):
    return bool(e['d']) and max((r[3] or r[0]) for r in e['d']) >= FIRST_DAY

def pick(g):
    out = [e for e in A if e['g'] == g and _live(e)]
    if g == 'ct': out += [dict(e, g='ct', new=False) for s in REUSE for e in A if e['slug'] == s]
    return out
E = [e for e in A if e['g'] != 'hartford']   # dryrun_sql.py reads E
