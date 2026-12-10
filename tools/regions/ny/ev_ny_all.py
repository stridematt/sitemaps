"""New York pass 1: every card on the New York City metro region guides (Dec 10 2026, state autopilot;
docs/new-york-regions.md). Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the
Dec 10 recheck of each host's page (recheck.json, from tools/regions/recheck_hosts.py): dropped events are left off,
carried ones keep the day their event page was checked, the rest are dated Dec 10. Each guide's region module picks its
cards with pick(g)."""
import os, json, re as _re, datetime as _dt
H = os.path.dirname(os.path.abspath(__file__))
ST = 'NY'
G = '/new-york-events/{}/best-christmas-activities'
GK = {G.format(k): k for k in ('nyc-boroughs', 'long-island', 'westchester-hudson-valley')}
PUBLISH = '2026-12-11'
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

def _days(a, b, t0, t1, skip=()):
    d, e, out = _dt.date.fromisoformat(a), _dt.date.fromisoformat(b), []
    while d <= e:
        if d.isoformat() not in skip: out.append([d.isoformat(), t0, t1, ''])
        d += _dt.timedelta(days=1)
    return out

A = []
for _cp, _xs in json.load(open(os.path.join(H, 'events_import.json'))).items():
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        _x['d'] = [r for r in _x['d'] if (r[3] or r[0]) >= PUBLISH]
        if not _x['d']: continue
        c = _x['cost'].strip()
        if _NOPRICE.match(c): c = 'No price listed by the host'
        elif _re.match(r'^(no price listed, )?registration required', c, _re.I): c = 'No price listed by the host; registration required'
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=c, free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None))
_BY = {e['slug']: e for e in A}

# Dec 10 recheck, Untermyer Gardens' own page (it moved to grand-holiday-illumination.html): free, no reservations, opening
# ceremony Friday, December 11 at 5:30 pm, then nightly to January 3, 4:30 to 8 pm, closed December 25.
_u = _BY['grand-holiday-illumination-at-untermyer-gardens-yonkers-ny']
_u.update(host=('Untermyer Gardens Conservancy', 'https://www.untermyergardens.org/grand-holiday-illumination.html'),
          src='https://www.untermyergardens.org/grand-holiday-illumination.html', checked='2026-12-10',
          d=_days('2026-12-11', '2027-01-03', '16:30', '20:00', skip=('2026-12-25',)),
          when='Nightly from Friday, December 11, 2026 to Sunday, January 3, 2027, 4:30 to 8 pm (closed December 25; the opening ceremony is December 11 at 5:30 pm)',
          body=['The Untermyer Gardens Conservancy lights the Walled Garden for its Grand Holiday Illumination, nightly from December 11, 2026 to January 3, 2027, 4:30 to 8 pm, closed on Christmas Day.',
                'Admission is free and no reservations are needed. There is music from many traditions, a scavenger hunt for all ages and free hot chocolate most evenings (not December 14, 16 or 25). Opening night on December 11 starts at 5:30 pm with a lighting ceremony with the Mayor of Yonkers.'])
# The voice filter renamed a proper name: the Jones Beach show is called Magic of Lights. Its November car price is past.
_j = _BY['magic-of-lights-drive-thru-holiday-lights-at-jones-beach-wantagh-ny']
_j['n'] = _j['n'].replace('Wonder of Lights', 'Magic of Lights'); _j['body'] = [b.replace('Wonder of Lights', 'Magic of Lights') for b in _j['body']]
_j['body'][1] = 'Hours are 5 to 10 pm Sunday to Thursday and 5 to 11 pm Friday and Saturday. From December, a standard car is $35.99 online for a Monday to Thursday ticket or $40.99 for any day, and a $89.99 season pass is available.'
_j['cost'] = 'From $35.99 a car online (Monday to Thursday), $40.99 any day'
# The aquarium's 10 am and noon Santa Brunch seatings are sold out; the 2 pm seating was still open on Dec 10.
_b = _BY['santa-brunch-at-long-island-aquarium-riverhead-ny']
_b['tip'] = 'The 10 am and noon seatings were sold out when we checked on December 10, so the 2 pm seating is the one to book.'

# Holiday Tides is free with aquarium admission, which is ticketed: not a free event.
_BY['holiday-tides-at-new-york-aquarium-brooklyn-ny']['free'] = False

# LEGOLAND's $49 online offer ended December 2; the park sells day tickets by date.
_BY['holiday-bricktacular-at-legoland-new-york-goshen-ny']['cost'] = 'Park admission; ticket prices by date on the LEGOLAND New York page'
_BY['new-rochelle-holiday-market-ny']['cost'] = 'No price listed by the host'

# voice: a host's own wording repeated in a card body
_FIX = [('in the heart of ', 'in '), (', decorated for the holiday season and flagged as a must see event on the Parks calendar', ', decorated for the holiday season'), ('Festive Wonderwood, ', ''), ('unforgettable ', ''), ('whimsical ', ''), ('magical ', ''), ('Magical ', '')]
_KEEP = ('Magic of Lights',)
for _e in A:
    for _a, _b2 in _FIX:
        _e['body'] = [x if any(k in x for k in _KEEP) and _a.strip().lower().startswith('magic') else x.replace(_a, _b2) for x in _e['body']]

def pick(g):
    return [e for e in A if e['g'] == g]
E = A  # dryrun_sql.py reads E
