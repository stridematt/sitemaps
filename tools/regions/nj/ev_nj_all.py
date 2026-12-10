"""New Jersey: every card on the New Jersey region and state guides (Dec 9 2026, state autopilot, one pass;
docs/new-jersey-regions.md). Built from the event pages by tools/regions/ev_import_state.py (events_import.json, with
tools/regions/evparse.py) and the Dec 9 recheck of each host's page (recheck.json, from host_fetch.py and a read of the
pages it could not date): dropped events are left off, carried ones keep the day their event page was checked, the rest
are dated Dec 9. Each guide's region module picks its cards with pick(g)."""
import os, json, re as _re, datetime as _dt
H = os.path.dirname(os.path.abspath(__file__))
ST = 'NJ'
G = '/new-jersey-events/{}/best-christmas-activities'
STATE = '/new-jersey-events/best-christmas-activities'
GK = {G.format('north-jersey'): 'north-jersey', G.format('jersey-shore'): 'jersey-shore', G.format('south-jersey'): 'south-jersey', STATE: 'new-jersey'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']:
        x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
        # the host no longer says free: sentences that did are left out of the card (a library's own name keeps its word)
        _nf = lambda p: ' '.join(z for z in _re.split(r'(?<=[.;])\s+', p) if not _re.search(r'\bfree\b(?! public library)|no-cost|no cost|no charge', z, _re.I))
        x['body'] = [b for b in map(_nf, x['body']) if b.strip()] or x['body'][:0] + ['Details and any costs are on the host&rsquo;s page.']
        if _re.search(r'\bfree\b', x['tip'], _re.I): x['tip'] = 'The host lists no price, so check its page before you go.'
    u = x['host'][1]   # FareHarbor links always carry the affiliate code (Matt's standing rule)
    if 'fareharbor.com' in u and 'rallytakesthetrain-usd' not in u:
        x['host'] = (x['host'][0], u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd')
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|cost not listed|no price listed( on the organi[sz]er(&rsquo;|.)?s? (page|site))?|check the host.{0,8}s page|see the host page for prices|ticketed(, see the event page)?|check with .*|tickets required|general admission)\.?$', _re.I)
_ZIP = {'atlantic-city-holiday-parade-and-market-nj': '08401', 'holiday-light-show-on-the-lake-at-historic-smithville-nj': '08205',
        'vintner-wonderland-at-renault-winery-egg-harbor-city-nj': '08215', 'holiday-wonderland-and-christmas-market-manahawkin-nj': '08050',
        'santa-run-bergenfield-nj': '07621', 'christmas-underwater-at-adventure-aquarium-camden-nj': '08103'}
# Winslow's tree lighting was on December 4; only its rain date (December 11) was still ahead, so it is over
_OVER = {'winslow-township-tree-lighting-ceremony-braddock-nj'}
A = []
for _cp, _xs in json.load(open(os.path.join(H, 'events_import.json'))).items():
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        _x['d'] = [r for r in _x['d'] if (r[3] or r[0]) >= '2026-12-10']
        if not _x['d']: continue
        if _x['slug'] in _OVER: continue
        c = _x['cost'].strip()
        if _NOPRICE.match(c): c = 'No price listed by the host'
        elif _re.match(r'^(no price listed, )?registration required', c, _re.I): c = 'No price listed by the host; registration required'
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'] or _ZIP.get(_x['slug'], ''), geo=_x['geo'], d=_x['d'], when=_x['when'], cost=c, free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None))

def _days(a, b, t0, t1, skip=()):
    d, e, out = _dt.date.fromisoformat(a), _dt.date.fromisoformat(b), []
    while d <= e:
        if d.isoformat() not in skip: out.append([d.isoformat(), t0, t1, ''])
        d += _dt.timedelta(days=1)
    return out

# Dec 9 recheck, read on the zoo's own page: Holiday Lights runs nightly from December 4 to 31 (closed December 24 and 25),
# 5 to 9 pm; the event page's rows stopped at the weekends. Santa's meet and greet (the importer folded it into the lights,
# same host page) is its own card: December 11 to 13 and nightly December 16 to 23, 5 to 8:30 pm, free.
_ROWS = {'gloucester-township-christmas-village-at-veterans-park-clementon-nj': [['2026-12-12', '15:00', '20:00', '']],   # December 13 is only its rain date
         'holiday-lights-at-turtle-back-zoo-west-orange-nj': _days('2026-12-10', '2026-12-31', '17:00', '21:00', skip=('2026-12-24', '2026-12-25'))}
for _e in A:
    if _e['slug'] in _ROWS: _e['d'] = _ROWS[_e['slug']]
_TB = next(e for e in A if e['slug'] == 'holiday-lights-at-turtle-back-zoo-west-orange-nj')
A.append(dict(_TB, slug='meet-and-greet-with-santa-at-turtle-back-zoo-west-orange-nj', n='Meet and Greet with Santa at Turtle Back Zoo in West Orange',
              tag='Santa visit', ty='santa', d=_days('2026-12-11', '2026-12-13', '17:00', '20:30') + _days('2026-12-16', '2026-12-23', '17:00', '20:30'),
              when='Friday to Sunday, December 11 to 13, and nightly December 16 to 23, 2026, 5 to 8:30 pm (lines may close earlier)',
              cost='Free; professional photos for sale on site', free=True,
              body=['Santa sits in the gazebo at the Essex County Turtle Back Zoo during Holiday Lights evenings. The zoo says the meet and greet is free, personal photos are allowed, and no appointment is needed.',
                    'Professional photos are on sale on site for families who want one. The lights around the zoo are free on the same nights.'],
              tip='Lines can close before 8:30 pm, so we would see Santa first and walk the lights after.', checked='2026-12-09'))

# voice: a host's own wording repeated in a card body
_FIX = [('leaves show business for a Connecticut farmhouse', 'leaves show business for a farmhouse'), ('holiday programme', 'holiday program'), ('in the heart of ', 'in '), ('unforgettable ', ''), ('whimsical ', ''), ('magical ', ''), ('Magical ', '')]
_KEEP = ('DiDonato&rsquo;s Magical Holiday Express', 'The Magic of Christmas')
for _e in A:
    for _a, _b in _FIX:
        _e['body'] = [x if any(k in x for k in _KEEP) and _a.strip().lower().startswith('magic') else x.replace(_a, _b) for x in _e['body']]

for _e in A:
    if _e['slug'] == 'vintner-wonderland-at-renault-winery-egg-harbor-city-nj': _e['venue'] = 'Renault Winery and Resort'

def pick(g):
    return [e for e in A if e['g'] == g]
E = A  # dryrun_sql.py reads E
