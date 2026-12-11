"""Hawaii: every card on the Hawaii state guide (Dec 10 2026, state autopilot, one pass; docs/hawaii-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 10 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. Hawaii had no city or region guides, so every card is on the one state guide (g='hi'). No new event pages:
the flagship events missing from the site (Kauai Festival of Lights, a Maui event) had no 2026 host page we could read.
Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'HI'
GK = {'/hawaii-events/best-christmas-activities': 'hi'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(price not listed|tickets required|check the host(&rsquo;|.)s page)\.?$', _re.I)
A = []
for _cp, _xs in json.load(open(os.path.join(H, 'events_import.json'))).items():
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None))
for _e in A:
    if _NOPRICE.match(_e['cost'].strip()): _e['cost'] = 'No price listed by the host'

# Dec 10 2026: event pages whose about text starts mid-sentence (Maryland lesson); the first sentence is written from the
# same event page's own facts, nothing added
_FIRST = {
 'the-nutcracker-honolulu-hi': 'Ballet Hawaii&rsquo;s Nutcracker comes to the Neal Blaisdell Concert Hall on Saturday, December 12 and Sunday, December 13, 2026, in a Hawaii telling of the ballet. The story features Washington Place resident Mary Dominis and a young Lili&rsquo;uokalani, the garden fills with crown flowers, hibiscus and plumeria, &rsquo;i&rsquo;iwi birds and honu join the cast, the toy soldiers wear uniforms inspired by the Royal Guard, and the Waltz of the Snowflakes takes place on the slopes of Mauna Kea.',
 'photos-with-santa-at-windward-mall-kaneohe-hi': 'Windward Mall in Kaneohe has Santa for photos from November 21 to Christmas Eve, 2026. He visits on Fridays, Saturdays and Sundays through December 20, then daily from December 21 to 24. Hours are 11 am to 2:30 pm and 3:30 to 6 pm, since Santa takes a break from 2:30 to 3:30 pm to feed his reindeer.',
}
for _e in A:
    if _e['slug'] in _FIRST: _e['body'] = [_FIRST[_e['slug']]] + _e['body'][1:]
    if _e['slug'] == 'twas-the-light-before-christmas-on-ice-honolulu-hi':
        _e['when'] = 'Tuesday, December 1, 2026 to Sunday, January 3, 2027'

# Dec 10 2026 (recheck no_free): the host pages print no spectator fee, so the "free" lines the event pages added go
_NF = [(' and it is free to watch', ''), ('Watching is free. ', ''), ('Watching is free.', ''), ('It is free to watch. ', ''), ('It is free to watch.', ''),
       (' The association&rsquo;s 2025 listing on a university calendar said parade viewers can vote for their favorite boats, and admission was free.', ''),
       ('free to attend', 'open to the public'), ('free to watch', 'open to watch'), ('Admission is free. ', ''), ('Admission is free.', '')]
for _e in A:
    if _e['slug'] in _RC['no_free']:
        for _a, _b in _NF:
            _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

FIRST_DAY = '2026-12-11'   # the guide publishes on December 10 or 11: cards whose last date is December 10 are left off

def _live(e):
    return max((r[3] or r[0]) for r in e['d']) >= FIRST_DAY

def pick(g):
    return [e for e in A if e['g'] == g and _live(e)]
E = A   # dryrun_sql.py seeds every card

# Dec 10 2026: the Mo'olelo Christmas Spectacular is a set of shows (snow and light show, a musical, movies, Santa), so it is
# filed as a show; as a 'lights' card it took the one lights slot in the guide description from Honolulu City Lights
for _e in A:
    if _e['slug'] == 'moolelo-christmas-spectacular-at-sacred-hearts-academy-honolulu-hi': _e['ty'] = 'show santa'
# Dec 10 2026: the tree exhibit card is named the way people search it (Honolulu City Lights), so the guide description can
# lead with it (mdTopPicks dropped the long event page title)
for _e in A:
    if _e['slug'] == 'honolulu-city-lights-city-department-tree-exhibit-and-outdoor-displays-hi': _e['n'] = 'Honolulu City Lights at Honolulu Hale'
