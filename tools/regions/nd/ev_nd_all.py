"""North Dakota: every card on the North Dakota state guide
(Dec 10 2026, state autopilot, one pass; docs/north-dakota-regions.md). Copied from tools/regions/ky.
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 10 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. Free only where the host says free. Every card is on Central Time (Fargo, West Fargo, Bismarck and Mandan)."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'ND'
GK = {'/north-dakota-events/best-christmas-activities': 'nd'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']:
        x['free'] = False; lib = 'library' in x['host'][1] or 'library' in x['venue'].lower()
        x['cost'] = 'No fee listed by the library' if lib else 'No price listed by the host'
        x['signup'] = 'Details on the library&rsquo;s page' if lib else 'Details on the host&rsquo;s page'
        _cut = lambda t: ' '.join(y for y in _re.split(r'(?<=[.])\s+', t) if not _re.search(r'\bfree\b', y, _re.I))
        x['body'] = [y for y in (_cut(b) for b in x['body']) if y]; x['tip'] = _cut(x['tip']) or 'Check the host&rsquo;s page for the latest times before you go.'
    return x

MOUNTAIN = set()
_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the (organi[sz]er|library).?s? (page|site)|see the host page for prices|see event page|ticketed|check with .*|check the host.{1,12}s page|tickets required|ticket required|general admission|see the ticket link|tickets on sale soon)\.?$', _re.I)
A = []
_IN = [json.load(open(os.path.join(H, f))) for f in ('events_import.json', 'events_extra.json') if os.path.exists(os.path.join(H, f))]
for _cp, _xs in [kv for d in _IN for kv in d.items()]:
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None, **({'tz': 'America/Denver', 'off': '-07:00'} if _x['town'] in MOUNTAIN else {})))
for _e in A:
    _c = _re.sub(r'&rsquo;', "'", _e['cost'].strip())
    if _NOPRICE.match(_c): _e['cost'] = 'No price listed by the host'

_NAME = [('in the heart of', 'in'), ('through the heart of', 'through')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

# Dec 10 2026 (browser recheck): fixes to what the event pages say, from the hosts' pages read today
_FIX = {
 'mandan-holiday-lights-on-main-nd': dict(when='Nightly through January 9, 2027, 5 to 10 pm', cost='No price listed by the host'),
 'story-time-with-santa-and-pictures-with-santa-bismarck-nd': dict(d=[['2026-12-12', '13:15', '16:00', ''], ['2026-12-13', '13:15', '16:00', ''], ['2026-12-19', '13:15', '16:00', ''], ['2026-12-20', '13:15', '16:00', '']], when='Saturdays and Sundays, December 12, 13, 19 and 20, 2026, 1:15 to 4 pm', body=['Santa reads stories and poses for pictures at the Dakota Zoo in Bismarck on Saturdays and Sundays, December 12, 13, 19 and 20, from 1:15 to 4 pm.',
    'The zoo is on winter hours in December, so we would pair the story time with a walk past the animals. Winter admission applies, and the zoo marks the schedule subject to change: check dakotazoo.org or call 701-223-7543.']),
 'reindeer-storytime-fun-and-crafts-fargo-nd': dict(body=['The Fargo Public Library holds Reindeer Storytime Fun and Crafts at the Main Library, 101 4th Street North, on Wednesday, December 16, 2026, from 10 to 11 am.',
    'After the stories comes a reindeer game, more activities and a craft. It is meant for 2 to 6 year olds, and registration is not required.']),
 'santa-fly-in-fargo-nd': dict(body=['Santa flies in to the Fargo Air Museum on Saturday, December 12, 2026. Doors open at 9:30 am and Santa is expected around 10, weather permitting.',
    'Children can pose for a picture with Santa and tell the elves in his workshop what they hope to find under the tree. No registration is needed; regular museum admission applies (adults $15, children 5 to 11 $10, 4 and under free).']),
 'stories-with-santa-at-west-acres-fargo-nd': dict(d=[['2026-12-18', '09:30', '', '']], when='Friday, December 18, 2026, 9:30 am',
    body=['Santa reads some of his favorite stories in the Aquarium Court at West Acres, 3902 13th Ave S in Fargo, on Friday, December 18, 2026, at 9:30 am, and then kids make a craft.',
          'The mall&rsquo;s page does not list a price, an age range or a sign-up, so we would treat it as a drop-in.']),
 'window-wonderland-fargo-nd': dict(n='Window Wonderland in Downtown Fargo', venue='Downtown Fargo, Broadway Square', street='201 Broadway N'),
 'skate-with-santa-west-fargo-nd': dict(d=[['2026-12-21', '', '', '']], when='Monday, December 21, 2026',
    body=['Santa stops at The Lights Essentia Plaza in West Fargo on Monday, December 21, 2026, for an evening of skating to Christmas songs.',
          'It is free, with free cookies and hot chocolate while supplies last, and skates can be rented at the plaza. The city calendar does not list a start time, so check it before you go.'],
    tip='Bring your own skates if you have them; cookies and cocoa are first come, first served.'),
}
for _e in A:
    for k, v in _FIX.get(_e['slug'], {}).items(): _e[k] = v

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

# the guides go live on December 11 at the earliest, so a card whose last date is December 10 is left off (gate: no past events)
PUBLISH = '2026-12-11'
A[:] = [e for e in A if any((r[3] or r[0]) >= PUBLISH for r in e['d'])]

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
