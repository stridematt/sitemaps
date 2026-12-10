"""Oklahoma: every card on the Tulsa region guide and the Oklahoma state guide (Dec 10 2026, state autopilot, one pass).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json), ev_extra.py (events_extra.json) and the
Dec 10 recheck of each host's page (recheck.json): dropped events are left off, carried ones keep the day their event page
was checked, the rest are dated today. ev_new.py adds the two flagship events the site was missing. The Oklahoma City city
guide already carries its suburbs' events, so it takes no cards here. Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'OK'
GK = {'/oklahoma-events/tulsa/best-christmas-activities': 'tulsa', '/oklahoma-events/best-christmas-activities': 'ok'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))
_LIB = ('tulsalibrary.org', 'tccl.libnet.info')

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC.get('hosts', {}): x['host'] = tuple(_RC['hosts'][x['slug']])
    if x['slug'] in _RC['no_free']:
        x['free'] = False
        lib = any(h in x['host'][1] for h in _LIB)
        x['cost'] = 'No fee listed by the library' if lib else 'No price listed by the host'
        x['signup'] = 'Details on the library&rsquo;s page' if lib else 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er.?s? (page|site)|see the host page for prices|ticketed|check with .*|check the host.{1,12}s page|check website|tickets required|general admission|check (woolaroc|the organizer) .*|see the (rink|official) .*|varies by activity.*)\.?$', _re.I)
A = []
for _f in ('events_import.json', 'events_extra.json'):
    for _cp, _xs in json.load(open(os.path.join(H, _f))).items():
        if _cp not in GK: continue
        for _x in filter(None, map(recheck, _xs)):
            A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                          loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                          body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                          new=False, src=_x['host'][1], lat=None, lng=None))
for _e in A:
    if _NOPRICE.match(_e['cost'].strip()) or _e['cost'].startswith('No price listed on the organi'): _e['cost'] = 'No price listed by the host'
    if any(h in _e['host'][1] for h in _LIB) and not _e['free'] and _e['cost'] == 'No price listed by the host': _e['cost'] = 'No fee listed by the library'

# Dec 10 2026: the Botanic Garden of Lights card had one row per week; the garden is open 5 to 9 pm Wednesday to Sunday
# weeks (Dec 9 to 13), nightly December 16 to 23 and 26 to 30, closed December 24, 25 and 31 (tulsabotanic.org)
import sys as _sys
_sys.path.insert(0, os.path.join(H, '..', 'va'))
from ev_nova import days as _days
_BG = {'2026-12-24', '2026-12-25', '2026-12-14', '2026-12-15'}
for _e in A:
    if _e['slug'] == 'botanic-garden-of-lights-tulsa-ok':
        _e['d'] = _days('2026-12-11', '2026-12-30', lambda w, s: ('17:00', '21:00'), skip=_BG)
        _e['when'] = 'Select nights through December 30, 2026, 5 to 9 pm: December 11 to 13, 16 to 23 and 26 to 30 (closed December 24, 25 and 31)'

# Dec 10 2026: Movies in the Cove: Holiday Films is the series page; its December 12 and 19 films are their own cards (The
# Santa Clause, Barbie in a Christmas Carol) and its December 5 film is over, so it is left off as a duplicate
A = [e for e in A if e['slug'] != 'movies-in-the-cove-holiday-films-tulsa-ok']
_BODY = {
 'lawton-ballet-theatre-the-nutcracker-ok': ['Lawton Ballet Theatre dances The Nutcracker on December 18, 19 and 20, 2026 at McMahon Memorial Auditorium (MMA on the company calendar), after its dress rehearsals there that week.',
    'The company calendar does not give show times or ticket prices, so we would check with Lawton Ballet Theatre before booking.'],
 'leonardos-night-of-lights-enid-ok': ['Leonardo&rsquo;s Children&rsquo;s Museum opens Adventure Quest from 5 to 7 pm on Friday evenings in December for kids to play under the stars.',
    'Visit Enid&rsquo;s listing mentions photos with Santa, the elves, a holiday craft, cookie decorating and hot chocolate with marshmallows. No price is given there, so check with the museum before you go.'],
 'festival-of-lights-at-regional-park-ardmore-ok': ['Ardmore Regional Park lights up every night through December 30 for its drive-through Festival of Lights.',
    'Admission is free, though donations help keep the lights on. Families can roll down the windows, crank up Christmas music and take it slow.'],
}
for _e in A:
    if _e['slug'] in _BODY: _e['body'] = _BODY[_e['slug']]
    if _e['slug'] == 'sapulpa-christmas-parade-of-lights-ok': _e['venue'] = 'Downtown Sapulpa'; _e['street'] = 'Route 66 and Main Street'

# Dec 10 2026: proper names and phrases the importer or the gate needs fixed (filled in after the import)
_NAME = [('The Best Christmas Pageant Ever by Barbara Robinson in Broken Arrow', 'The Best Christmas Pageant Ever in Broken Arrow'),
         ('in the heart of', 'in')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

# Dec 10 2026 (Georgia lesson): a no_free card keeps no sentence that calls it free
for _e in A:
    if _e['slug'] in _RC['no_free']:
        _cut = lambda t: ' '.join(x for x in _re.split(r'(?<=[.])\s+', t) if not _re.search(r'\bfree\b', x, _re.I))
        _e['body'] = [y for y in (_cut(x) for x in _e['body']) if y]; _e['tip'] = _cut(_e['tip']) or 'Check the host&rsquo;s page for the latest times before you go.'

def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

from ev_new import NEW as _NEW
A += [dict(e) for e in _NEW]

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
