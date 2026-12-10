"""Texas finish (Dec 10 2026, state autopilot; docs/texas-regions.md): every card on the five new region guides (The Woodlands,
Katy and Spring; Galveston, Pearland and Sugar Land; Round Rock, Georgetown and Cedar Park; New Braunfels, San Marcos and the
Hill Country; Waco, Temple and Killeen) and on the Texas state guide.
Built from the event pages by tools/regions/tx/ev_import_state.py (fin/events_import.json), fin/ev_extra.py (events_extra.json:
real events the importer read as over or as copies) and fin/reuse.py (events_reuse.json: the area's big events that already have
a card on the Houston, Austin, San Antonio or Corpus Christi city guide), after the Dec 10 recheck of every host page
(fin/recheck.json): dropped events are left off, carried ones keep the day their event page was checked, no_free ones say "No
price listed by the host", the rest are dated Dec 10. The state guide also carries the lead events of every other Texas region
guide (REUSE, the same event pages). Each guide's module picks its cards with pick(g)."""
import os, sys, json, re, datetime
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(H))
ST = 'TX'
G = '/texas-events/{}/best-christmas-activities'
STATE = '/texas-events/best-christmas-activities'
KEYS = ['woodlands-katy', 'galveston-pearland', 'round-rock-georgetown', 'new-braunfels-san-marcos', 'waco-killeen']
GK = {G.format(k): k for k in KEYS}; GK[STATE] = 'texas'
_RC = json.load(open(os.path.join(H, 'recheck.json')))
FIRST_DAY = '2026-12-11'   # the guides publish on December 10 or 11: a card whose last date is December 10 is left off

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    x['checked'] = x['checked'] if x['slug'] in _RC['carried'] else _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = re.compile(r'^(check the city listing|see event page|see the event page( for 2026 details)?|ticketed(, see (the )?(event page|zoo))?|not stated( on the (page|city listing))?|'
                      r'price not (listed|stated)( on the (page|organi[sz]er.{1,8}s? (page|site)))?|no price listed( on the organi[sz]er.{1,8}s? (page|site))?|'
                      r'no admission (price )?listed|see the host page for (prices|admission)|check the host.{1,8}s page|check with .*|tickets required|general admission|'
                      r'admission (not listed on the main page|not stated on the page)|see host site|price not listed on the organi[sz]er.{1,8}s? (page|site)|'
                      r'tickets through ticketmaster|rsvp on event page|registration only|reservation required|pricing available on arrival|evening event tic.*)\.?$', re.I)
FH = 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + FH

def _days(x):
    # a range row that starts after the publish day becomes one row per day (state-build-guide 5)
    if not (x[3] and x[0] > '2026-12-10'): return [x]
    a, b, out = datetime.date.fromisoformat(x[0]), datetime.date.fromisoformat(x[3]), []
    while a <= b: out.append([a.isoformat(), x[1], x[2], '']); a += datetime.timedelta(days=1)
    return out

A = []
_IN = [json.load(open(os.path.join(H, f))) for f in ('events_import.json', 'events_extra.json', 'events_reuse.json')]
for _i, _d in enumerate(_IN):
    for _cp, _xs in _d.items():
        if _cp not in GK: continue
        for _x in filter(None, map(recheck, _xs)):
            host = (_x['host'][0], _fh(_x['host'][1]))
            n = re.sub(r',? (?:TX|Texas)$', '', _x['n'])
            A.append(dict(g=GK[_cp], slug=_x['slug'], n=n, town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                          loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=[r for x in _x['d'] for r in _days(x)], when=_x['when'], cost=_x['cost'], free=_x['free'],
                          ages=_x['ages'], body=_x['body'], tip=_x['tip'], host=host, signup=_x['signup'], checked=_x['checked'], imported=True,
                          reused=_i == 2, new=False, src=host[1], lat=None, lng=None))

for _e in A:
    if _NOPRICE.match(_e['cost'].strip()): _e['cost'] = 'No price listed by the host'
    if _e['town'].isupper(): _e['town'] = _e['town'].title(); _e['loc'] = _e['town']

# words the gate catches in card text (voice, and other states' names)
_NAME = [('magical', 'festive'), ('Magical', 'Festive'), ('in the heart of', 'in')]
for _e in A:
    for _a, _b in _NAME:
        _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)
# Dec 10 2026: plot lines that read as other states in the leak check, a song title the visit check reads as a claim, and the
# "Winter Magic" open play hour (the event's own name keeps its word; the gate allows the name)
_FIX = {'irving-berlins-white-christmas-at-the-texas-theatre-seguin-tx': [('to a Vermont lodge owned by their old commander', 'to a country lodge owned by their old commander')],
        'the-santa-switch-at-central-texas-theatre-killeen-tx': [('a young New York ad exec', 'a young ad exec'), ('"I Saw Mommy Kissing Santa Claus", ', '')],
        'playtime-with-santa-a-winter-magic-experience-montgomery-tx': [('a second hour of Winter Magic open play follows', 'a second hour of open play follows')]}
for _e in A:
    for _a, _b in _FIX.get(_e['slug'], []):
        _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

def _live(e):
    return max((r[3] or r[0]) for r in e['d']) >= FIRST_DAY

# The state guide's lead cards from the other Texas guides (the same event pages): pass 1's regions (ev_tx_all.py) and this
# pass's regions. Each keeps the day it was checked.
REUSE = ['christmas-at-gaylord-texan-grapevine-tx', 'prairie-lights-grand-prairie-tx', 'the-light-park-at-riders-field-frisco-tx',
         'vitruvian-lights-at-vitruvian-park-addison-tx', 'holiday-in-the-gardens-galveston-tx', 'market-street-in-lights-the-woodlands-tx',
         'the-light-park-at-dell-diamond-round-rock-tx', 'santas-ranch-new-braunfels-tx', 'wild-lights-waco-tx', 'christmas-at-the-silos-waco-tx']

def _pass1():
    sys.path.insert(0, os.path.dirname(H))
    import ev_tx_all
    return ev_tx_all.A

def pick(g):
    out = [e for e in A if e['g'] == g and _live(e)]
    if g == 'texas':
        pool = {e['slug']: e for e in _pass1()}; pool.update({e['slug']: e for e in A if e['g'] != 'texas'})
        out += [dict(pool[s], g='texas', reused=True) for s in REUSE if s in pool and _live(pool[s])]
    return out
E = A   # dryrun_sql.py seeds every card

if __name__ == '__main__':
    from collections import Counter
    print(Counter(e['g'] for e in A if _live(e)), len(A))
    for k in KEYS + ['texas']: print(k, len(pick(k)))
