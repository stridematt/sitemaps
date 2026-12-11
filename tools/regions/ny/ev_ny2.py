"""New York pass 2 (Dec 10 2026, state autopilot; docs/new-york-regions.md): every upstate card.

- The state guide (/new-york-events/best-christmas-activities) takes Rochester, Albany and the Capital Region, Utica, Binghamton
  and Endicott, Ithaca, Elmira, Morrisville and Rome. Rochester (13 upcoming cards) and Albany (13) are under the 15-event floor
  after the recheck, so neither gets a region guide this season (the Tennessee and Ohio lesson); both lead the state guide.
- The Syracuse city guide takes Manlius, Brewerton, Auburn and Oswego; the Buffalo city guide takes Cheektowaga, Lockport and
  Niagara Falls (flagship_cards.py, in the guides' own card layout).
- The state guide also reuses the leads of the other New York guides (same event pages, checked on their hosts Dec 10).

Cards come from the event pages (tools/regions/ev_import_state.py -> events_import2.json) and the Dec 10 host recheck
(recheck2.json, raw in recheck2_raw.json). Each guide picks its cards with pick(g)."""
import os, sys, json, re as _re, datetime as _dt
H = os.path.dirname(os.path.abspath(__file__))
ST = 'NY'
PUBLISH = '2026-12-11'
G = '/new-york-events/{}/best-christmas-activities'
STATE = '/new-york-events/best-christmas-activities'
GK = {STATE: 'new-york-state', G.format('syracuse'): 'syracuse', G.format('buffalo'): 'buffalo'}
_RC = json.load(open(os.path.join(H, 'recheck2.json')))
LIB = _re.compile(r'libcal\.com|librarycalendar\.com|libraryweb\.org|\blibrary\b', _re.I)

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']:
        lib = bool(LIB.search(x['host'][1] + ' ' + x['host'][0]))
        x['free'] = False; x['cost'] = 'No fee listed by the library' if lib else 'No price listed by the host'
        x['signup'] = 'Details on the host&rsquo;s page'
        _nf = lambda p: ' '.join(z for z in _re.split(r'(?<=[.;])\s+', p) if not _re.search(r'\bfree\b(?! public library)|no-cost|no cost|no charge', z, _re.I))
        x['body'] = [b for b in map(_nf, x['body']) if b.strip()] or ['Details and any costs are on the host&rsquo;s page.']
        if _re.search(r'\bfree\b', x['tip'], _re.I): x['tip'] = 'The host lists no price, so check its page before you go.'
    u = x['host'][1]   # FareHarbor links always carry the affiliate code (Matt's standing rule)
    if 'fareharbor.com' in u and 'rallytakesthetrain-usd' not in u:
        x['host'] = (x['host'][0], u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd')
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|cost not listed|admission not listed|no price listed( on the organi[sz]er(&rsquo;|.|\')?s? (page|site))?|check the host.{0,8}s page|see the host page for prices|ticketed(, see the event page)?|check with .*|tickets required|general admission)\.?$', _re.I)

def _days(a, b, fn, skip=()):
    d, e, out = _dt.date.fromisoformat(a), _dt.date.fromisoformat(b), []
    while d <= e:
        t = fn(d.weekday())
        if t and d.isoformat() not in skip: out.append([d.isoformat(), t[0], t[1], ''])
        d += _dt.timedelta(days=1)
    return out

def card(g, x, reused=False):
    c = x['cost'].strip()
    if _NOPRICE.match(c): c = 'No price listed by the host'
    elif _re.match(r'^(no price listed, )?registration required', c, _re.I): c = 'No price listed by the host; registration required'
    return dict(g=g, slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'], venue=x['venue'], street=x['street'],
                loc=x['loc'], zip=x['zip'], geo=x.get('geo', ''), d=x['d'], when=x['when'], cost=c, free=x['free'], ages=x['ages'],
                body=x['body'], tip=x['tip'], host=tuple(x['host']), signup=x['signup'], checked=x['checked'], imported=True,
                new=False, src=x['host'][1], lat=None, lng=None, reused=reused)

A = []
for _cp, _xs in json.load(open(os.path.join(H, 'events_import2.json'))).items():
    for _x in filter(None, map(recheck, _xs)):
        _x['d'] = [r for r in _x['d'] if (r[3] or r[0]) >= PUBLISH]
        if _x['d']: A.append(card(GK[_cp], _x))

# Three event pages the importer could not read whole (no about text in the parts it reads); written from the event page's own
# facts and the host's page. Lockport's Santa cottage: the Town of Lockport page draws its text with script, so the card keeps
# its event page's check (Nov 17). The OSFL concert and Pet Night with Santa: read on the hosts' pages Dec 10.
_EXTRA = json.load(open(os.path.join(H, 'events_extra2.json')))
for _g, _xs in _EXTRA.items():
    for _x in _xs:
        _x = recheck(_x) if _x['slug'] in _RC['no_free'] or _x['slug'] in _RC['dropped'] else _x
        if not _x: continue
        _x['d'] = [r for r in _x['d'] if (r[3] or r[0]) >= PUBLISH]
        if _x['d']: A.append(card(_g, _x, reused=_x.get('reused', False)))

# Reused leads of the pass 1 guides (the same event pages and cards, checked on their hosts Dec 10)
sys.path.insert(0, H)
import ev_ny_all as _P1
for _s in ('magic-of-lights-drive-thru-holiday-lights-at-jones-beach-wantagh-ny', 'holiday-lights-at-the-bronx-zoo-ny',
           'holiday-bricktacular-at-legoland-new-york-goshen-ny'):
    _x = dict(next(e for e in _P1.A if e['slug'] == _s)); _x.update(g='new-york-state', reused=True); A.append(_x)

_BY = {e['slug']: e for e in A}
# The proper name of the Henrietta market keeps its word (gate.json allow_magic).
# Christmas on Ice: its host is the Town of Cheektowaga fall brochure (a PDF the fetch could not read), carried.
for _e in A:   # the extras' text went through the entity step twice
    for _k in ('n', 'when', 'cost', 'tip', 'ages', 'tag'): _e[_k] = _e[_k].replace('&amp;rsquo;', '&rsquo;')
    _e['body'] = [b.replace('&amp;rsquo;', '&rsquo;') for b in _e['body']]
# "when" lines that listed only dates already past (the date rows carry the rest), from the same event pages
_W = {'bright-nights-at-the-utica-zoo-ny': ('Thursday to Saturday evenings through December 19, 2026, 5 to 8 pm', '$10 at the door Fridays and Saturdays, $9 Thursdays; less online; under 2 free'),
      'free-crafts-for-kids-in-the-gingerbread-house-rochester-ny': ('Select days through December 19, 2026: Thursdays and Fridays 4 to 8 pm, Saturdays 11 am to 8 pm', None),
      'capitol-classic-its-a-wonderful-life-rome-ny': ('Friday, December 18, 2026, 7 pm, and Saturday, December 19, 2:30 and 7 pm', None),
      'carol-d-simmons-storytime-club-holidays-around-the-world-rochester-ny': ('Mondays, December 14 and 21, 2026, readings at 10:30 and 11:30 am', None)}
for _s, (_w, _c) in _W.items():
    if _s in _BY:
        _BY[_s]['when'] = _w
        if _c: _BY[_s]['cost'] = _c
_FIXV = {'bright-nights-at-the-utica-zoo-ny': dict(venue='Utica Zoo'), 'zoo-adventures-the-animals-santa-utica-ny': dict(venue='Utica Zoo'),
         'holiday-movie-series-the-muppet-christmas-carol-albany-ny': dict(venue='Palace Theatre'),
         'a-very-fairy-christmas-village-albany-ny': dict(town='Altamont', loc='Altamont', venue='Altamont Fairgrounds', street='Park Street entrance'),
         'christmas-village-at-cider-mill-market-endicott-ny': dict(n='Christmas Village at Cider Mill in Endicott'),
         'magic-of-lights-drive-thru-holiday-lights-at-jones-beach-wantagh-ny': dict(host=('Magic of Lights', 'https://www.magicoflights.com/events/jonesbeach/'))}
for _s, _f in _FIXV.items():
    if _s not in _BY: continue
    if _s.startswith('magic-of-lights'):   # keep the pass 1 card's own host link; only its name was the importer's rewrite
        _f = dict(host=('Magic of Lights', _BY[_s]['host'][1]))
    _BY[_s].update(_f)
if 'pokemon-club-special-edition-lets-get-ornamental-albany-ny' in _BY:
    _BY['pokemon-club-special-edition-lets-get-ornamental-albany-ny']['n'] = 'Pokémon Club Special Edition: Let&rsquo;s Get Ornamental in Albany'

# New York pass 3 (Dec 10 2026, docs/new-york-regions.md "Pass 3"; Matt: "make sure we didn't get lazy here", and he accepts
# 12-card guides with search demand): Albany and the Capital Region get a region guide (13 cards on December 12; the Albany town
# page 936 impressions and 33 clicks, Saratoga Springs 186). Their cards move off the state guide; the state guide reuses two.
CAP_T = {'Albany', 'Altamont', 'Clifton Park', 'Saratoga Springs', 'Schenectady', 'Troy', 'Queensbury', 'Latham', 'Colonie', 'Delmar', 'Ballston Spa', 'Rensselaer', 'Cohoes'}
for _e in A:
    if _e['g'] == 'new-york-state' and _e['town'] in CAP_T and not _e.get('reused'): _e['g'] = 'capital-region'
REUSE_CAP = ['festival-of-trees-schenectady-ny', 'nutcracker-notes-with-mozart-for-munchkins-saratoga-springs-ny']

def pick(g):
    out = [e for e in A if e['g'] == g]
    if g == 'new-york-state': out += [dict(e, g='new-york-state', reused=True) for s in REUSE_CAP for e in A if e['slug'] == s and e['g'] == 'capital-region']
    return out
E = [e for e in A if not e.get('reused')]   # dryrun_sql.py and the free-flag SQL read E: only this pass's own cards
