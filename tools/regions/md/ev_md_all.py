"""Maryland: every card on the Maryland region and state guides, and the suburb cards for the Baltimore city guide
(Dec 10 2026, state autopilot, one pass; docs/maryland-regions.md). Built from the event pages by
tools/regions/ev_import_state.py (events_import.json; events_extra.json holds the Baltimore guide's suburban headline cards
that the region and state guides reuse) and the Dec 10 recheck of each host's page (recheck.json, from host_fetch.py and a
read of the pages it could not date): dropped events are left off, carried ones keep the day their event page was checked,
the rest are dated Dec 10. Each guide's region module picks its cards with pick(g)."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'MD'
G = '/maryland-events/{}/best-christmas-activities'
STATE = '/maryland-events/best-christmas-activities'
GK = {G.format('dc-suburbs'): 'dc-suburbs', G.format('annapolis-columbia'): 'annapolis-columbia', STATE: 'maryland', G.format('baltimore'): 'baltimore'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))
TODAY = '2026-12-10'

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']:
        x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
        # the host no longer says free: sentences that did are left out of the card (a library's own name keeps its word)
        _nf = lambda p: ' '.join(z for z in _re.split(r'(?<=[.;])\s+', p) if not _re.search(r'\bfree\b(?! public library)|no-cost|no cost|no charge', z, _re.I))
        x['body'] = [b for b in map(_nf, x['body']) if b.strip()] or ['Details and any costs are on the host&rsquo;s page.']
        if _re.search(r'\bfree\b', x['tip'], _re.I): x['tip'] = 'The host lists no price, so check its page before you go.'
    u = x['host'][1]   # FareHarbor links always carry the affiliate code (Matt's standing rule)
    if 'fareharbor.com' in u and 'rallytakesthetrain-usd' not in u:
        x['host'] = (x['host'][0], u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd')
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|cost not listed|no price listed( on the organi[sz]er(&rsquo;|.)?s? (page|site))?|check the host.{0,8}s page|see the host page for prices|ticketed(, see the event page)?|check with .*|tickets required|general admission)\.?$', _re.I)
# Train rides with their own ride pages (the ride page carries them; the guides' train section links them)
_RIDE = {'the-polar-express-train-ride-at-western-maryland-scenic-railroad-cumberland-md', 'holly-trolleyfest-at-national-capital-trolley-museum-colesville-md'}
# An event page filed under another town page: December Saturdays is in downtown Frederick (state guide), not Germantown
_MOVE = {'december-saturdays-in-downtown-frederick-md': 'maryland'}
A = []
for _f in ('events_import.json', 'events_extra.json'):
    for _cp, _xs in json.load(open(os.path.join(H, _f))).items():
        if _cp not in GK: continue
        for _x in filter(None, map(recheck, _xs)):
            if _x['slug'] in _RIDE: continue
            _x['d'] = [r for r in _x['d'] if (r[3] or r[0]) >= TODAY]
            if not _x['d']: continue
            c = _x['cost'].strip()
            if _NOPRICE.match(c): c = 'No price listed by the host'
            elif _re.match(r'^(no price listed, )?registration required', c, _re.I): c = 'No price listed by the host; registration required'
            A.append(dict(g=_MOVE.get(_x['slug'], GK[_cp]), slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                          loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=c, free=_x['free'], ages=_x['ages'],
                          body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                          new=False, src=_x['host'][1], lat=None, lng=None, reuse=_f == 'events_extra.json'))

# voice: a host's own wording repeated in a card body
_FIX = [('in the heart of ', 'in '), ('unforgettable ', ''), ('whimsical ', ''), ('magical ', ''), ('Magical ', ''), ('nestled ', '')]
for _e in A:
    for _a, _b in _FIX:
        _e['body'] = [x.replace(_a, _b) for x in _e['body']]
        _e['tip'] = _e['tip'].replace(_a, _b)

# The event pages' first sentence was cut off at an abbreviation (Dr. Seuss, Mr. and Mrs. Claus, the Robert E. Parilla center):
# the first paragraph is completed from the same event page's own facts
_FIRST = {'christmas-at-gaylord-national-with-ice-national-harbor-md': 'Christmas at Gaylord National centers on ICE, a walk through ice sculptures from Dr. Seuss&rsquo; How the Grinch Stole Christmas, with the Grinch and Cindy Lou Who carved in ice.',
          'calls-from-santa-city-of-hyattsville-md': 'The City of Hyattsville arranges for Mr. and Mrs. Claus to phone local kids in December, using the details parents share on a short sign-up form.',
          'the-nutcracker-by-maryland-youth-ballet-rockville-md': 'Maryland Youth Ballet dances The Nutcracker at the Robert E. Parilla Performing Arts Center at Montgomery College in Rockville.'}
_FIRST_CUT = {'christmas-at-gaylord-national-with-ice-national-harbor-md': 'Kids can meet Santa'}
# Dec 10 recheck: the event page's host link answered 404; the same event was found on the host's own site and read
_HOST = {'rockville-civic-ballet-the-nutcracker-md': ('City of Rockville', 'https://www.rockvillemd.gov/event/rockville-civic-ballet-presents-the-nutcracker/'),
         'holiday-tree-lighting-and-fireworks-national-harbor-md': ('National Harbor', 'https://www.nationalharbor.com/holidays/')}
for _e in A:
    if _e['slug'] in _FIRST:
        b0 = _e['body'][0]
        if _e['slug'] in _FIRST_CUT: _e['body'] = [_FIRST[_e['slug']], b0[b0.index(_FIRST_CUT[_e['slug']]):]] + _e['body'][1:]
        else: _e['body'] = [_FIRST[_e['slug']]] + _e['body'][1:]
    if _e['slug'] in _HOST: _e['host'] = _HOST[_e['slug']]; _e['src'] = _HOST[_e['slug']][1]
    if _e['slug'] == 'holiday-tree-lighting-and-fireworks-national-harbor-md':
        _e['when'] = 'Saturdays through December 26, 2026, 5:30 pm (the tree light show, then fireworks)'

# a time printed twice on the event page ("6:30 pm, 6:30 pm"); a town written as "downtown Bel Air"
for _e in A:
    _e['when'] = _re.sub(r'(\d{1,2}(?::\d\d)? ?[ap]m(?: to \d{1,2}(?::\d\d)? ?[ap]m)?), \1\b', r'\1', _e['when'])
    _e['n'] = _e['n'].replace('. in ', ' in ')   # "Christmas at Gaylord National with ICE. in National Harbor", "Decorate a Gingerbread House. in Rockville"
    if _e['slug'] == 'christmas-at-gaylord-national-with-ice-national-harbor-md':
        _e['tip'] = 'Many experiences are ticketed separately, so book the Santa photos and the storytelling show ahead online.'
    if _e['town'].lower() == 'downtown bel air': _e['town'] = 'Bel Air'; _e['loc'] = 'Bel Air'; _e['geo'] = _e['geo'].replace('downtown Bel Air', 'Bel Air')

def pick(g):
    return [e for e in A if e['g'] == g]
E = [e for e in A if e['g'] != 'baltimore']  # dryrun_sql.py reads E
