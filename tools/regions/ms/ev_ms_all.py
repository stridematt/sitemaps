"""Mississippi: every card on the Mississippi state guide (Dec 10 2026, state autopilot, one pass; docs/mississippi-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json), ev_extra.py (events_extra.json, the Tupelo
parade) and the Dec 10 recheck of each host's page (recheck.json): dropped events are left off, carried ones keep the day their
event page was checked, the rest are dated today. Mississippi has no city or region guide, so every card is the state guide's.
No new event pages. Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'MS'
GK = {'/mississippi-events/best-christmas-activities': 'ms'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))
_LIB = ('getlocalhop.com/frl-', 'firstregional.org')

# Dec 10 2026: free flags D1 holds as 1 for cards whose host does not say free (Michigan lesson: every non-free card is
# compared with editions.is_free and page_detail.is_free); mk SQL sets them NULL
FREE_NULL = ['reeds-tupelo-christmas-parade-ms', 'festival-of-trees-madison-ms', 'noon-years-eve-at-mississippi-childrens-museum-meridian-ms']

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

_NOPRICE = _re.compile(r'^(not stated.*|price not listed|see host page|ticketed|tickets required.*|tickets sold online|check the host.{1,12}s page|check website)\.?$', _re.I)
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
    if _NOPRICE.match(_e['cost'].strip()): _e['cost'] = 'No price listed by the host'
    if any(h in _e['host'][1] for h in _LIB) and not _e['free'] and _e['cost'] == 'No price listed by the host': _e['cost'] = 'No fee listed by the library'

# Dec 10 2026: fixes from the host recheck
_COST = {
 'gulfport-harbor-lights-winter-festival-ms': '$14 to $22 general admission by night and where you buy, $5 to $7 ages 4 to 12, 3 and under free',
 'a-christmas-dream-flowood-ms': '$28 to $68 a seat',
 'elf-the-musical-at-meridian-little-theatre-ms': 'Tickets on OnTheStage; no price on the show page',
 'noon-years-eve-at-mississippi-childrens-museum-meridian-ms': 'Free for members, $10 a person for non-members',
}
_ROWS = {
 # OnTheStage: Thursday to Saturday at 7 pm, Sunday at 2 pm
 'elf-the-musical-at-meridian-little-theatre-ms': [['2026-12-10', '19:00', '', ''], ['2026-12-11', '19:00', '', ''], ['2026-12-12', '19:00', '', ''], ['2026-12-13', '14:00', '', '']],
}
for _e in A:
    s = _e['slug']
    if s in _COST: _e['cost'] = _COST[s]
    if s in _ROWS: _e['d'] = _ROWS[s]
    if s == 'noon-years-eve-at-mississippi-childrens-museum-meridian-ms': _e['free'] = False   # $10 for non-members is not free
    if s == 'lazy-acres-in-lights-chunky-ms':   # the host's trail schedule says 5 to 10 pm
        _e['d'] = [[r[0], '17:00', '22:00', r[3]] for r in _e['d']]
        _e['when'] = '2026: select nights November 26 to December 27; lighted trail 5 to 10 pm'
        _e['body'] = [b.replace('6 to 10 pm', '5 to 10 pm') for b in _e['body']]; _e['tip'] = _e['tip'].replace('6 to 10 pm', '5 to 10 pm')
    if s == 'festival-of-trees-madison-ms':
        _e['d'] = [['2026-12-01', '', '', '2026-12-31']]; _e['when'] = 'Through December 2026'
    if s == 'mistletoe-and-main-street-gulfport-ms': _e['src'] = _e['host'][1]
    if s in _RC.get('hosts', {}): _e['src'] = _e['host'][1]

# Dec 10 2026 (Maryland lesson): bodies that open mid-thought (the event page's lead line sits above its about text) get an
# opening sentence written from the same page
_LEAD = {
 'a-very-electric-christmas-meridian-ms': 'The MSU Riley Center in Meridian stages A Very Electric Christmas, a glow-in-the-dark family show, at 11:30 am on Saturday, December 12, 2026.',
 'elf-the-musical-at-meridian-little-theatre-ms': 'Meridian Little Theatre puts on Elf The Musical, the stage version of the Buddy the Elf story, at its playhouse on Highway 39 North.',
 'the-spots-sensory-friendly-christmas-festival-meridian-ms': 'The SPOT holds a sensory friendly Christmas festival in Meridian on Friday, December 11, 2026, from 5 to 8 pm.',
 'winter-wonderland-at-mississippi-childrens-museum-meridian-ms': 'Winter Wonderland fills the Mississippi Children&rsquo;s Museum in Meridian from November 13, 2026 to January 3, 2027.',
 'christmas-break-art-camp-oxford-ms': 'Art to Go in Oxford runs a Christmas Break Art Camp on December 21, 22 and 23, 2026.',
 'oxford-on-ice-ms': 'Oxford on Ice is the outdoor skating rink at Holly Jolly Holidays, Visit Oxford&rsquo;s winter festival.',
 'walk-of-lights-at-holly-jolly-holidays-oxford-ms': 'The Walk of Lights is the lit walking trail at Holly Jolly Holidays in Oxford.',
 'trees-of-christmas-at-merrehope-a-season-to-sparkle-meridian-ms': 'Merrehope, the historic house museum in Meridian, fills its rooms with decorated trees for Trees of Christmas.',
}
for _e in A:
    if _e['slug'] in _LEAD: _e['body'] = [_LEAD[_e['slug']] + ' ' + _e['body'][0]] + _e['body'][1:]
    if _e['slug'] == 'santa-in-the-holiday-village-oxford-ms':
        _e['body'] = ['Santa visits the Holiday Village at the Ford Center for the Performing Arts, 351 University Ave in Oxford, on Saturday, December 12, 2026 from 1 to 4 pm. The visit is free.'] + _e['body'][1:]

# proper names and phrases the importer or the gate needs fixed
_NAME = [('in the heart of', 'in')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

# a no_free card keeps no sentence that calls it free (Georgia lesson)
for _e in A:
    if _e['slug'] in _RC['no_free'] or _e['slug'] in FREE_NULL and not _e['free']:
        _cut = lambda t: ' '.join(x for x in _re.split(r'(?<=[.])\s+', t) if not _re.search(r'\bfree\b(?! for members)', x, _re.I))
        _e['body'] = [y for y in (_cut(x) for x in _e['body']) if y]; _e['tip'] = _cut(_e['tip']) or 'Check the host&rsquo;s page for the latest times before you go.'

def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
