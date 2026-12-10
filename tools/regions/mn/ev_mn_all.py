"""Minnesota: every card on the Minnesota region and state guides (Dec 10 2026, state autopilot, one pass;
docs/minnesota-regions.md). Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the
Dec 10 recheck of each host's page (recheck.json): carried ones keep the day their event page was checked, the rest are
dated today. Each guide's region module picks its cards with pick(g); the Saint Paul city guide takes its suburbs' cards
through flagship_cards.py. Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'MN'
GK = {'/minnesota-events/west-metro/best-christmas-activities': 'wm', '/minnesota-events/south-metro/best-christmas-activities': 'sm',
      '/minnesota-events/best-christmas-activities': 'mn'}
_RC = json.load(open(os.path.join(H, 'recheck.json'))) if os.path.exists(os.path.join(H, 'recheck.json')) else {'dropped': {}, 'carried': [], 'no_free': [], 'checked': '2026-12-10'}


def days(first, last, skip=(), t=('', '')):
    import datetime
    a, b = datetime.date.fromisoformat(first), datetime.date.fromisoformat(last)
    out = []
    while a <= b:
        s = a.isoformat()
        if s not in skip: out.append([s, t[0], t[1], ''])
        a += datetime.timedelta(days=1)
    return out


# Dec 10 2026: fixes from the host recheck and the importer's voice filter (applied in recheck(), so the Saint Paul
# suburb cards built by flagship_cards.py get them too)
_STROIA = 'https://paramountarts.org/event/stroia-dance-studios-presents-the-nutcracker-2/'
def _fix(x):
    s = x['slug']
    if s == 'magic-of-lights-at-viking-lakes-eagan-mn':   # the importer's filter renamed the show; "Magic of Lights" is its proper name
        x['n'] = 'Magic of Lights at Viking Lakes in Eagan'
        x['body'] = [b.replace('Wonder of Lights', 'Magic of Lights') for b in x['body']]; x['tip'] = x['tip'].replace('Wonder of Lights', 'Magic of Lights')
    if s == 'santas-wonderland-at-riverdale-village-coon-rapids-mn':   # closed December 12, 14 and 15 (host, Dec 10): one row per open day
        x['d'] = [r for r in x['d'] if r[0] < '2026-12-10' and not r[3]] + days('2026-12-10', '2026-12-23', skip=('2026-12-12', '2026-12-14', '2026-12-15'), t=('11:00', '19:00'))
        x['when'] = 'Through Wednesday, December 23, 2026, from 11 am (closed December 12, 14 and 15; the host lists 11 am to 7 pm on open days)'
        x['body'] = [b.replace('November 30, December 1, 7, 8, 12 and 14.', 'November 30 and December 1, 7, 8, 12, 14 and 15.') for b in x['body']]
        x['tip'] = 'Check the closed dates before you go: the Wonderland is dark on December 12, 14 and 15.'
    if s == 'stroia-dance-studios-presents-the-nutcracker-saint-cloud-mn':
        x['host'] = ('Paramount Center for the Arts', _STROIA)
        x['d'] = [['2026-12-11', '19:00', '', ''], ['2026-12-12', '14:00', '', ''], ['2026-12-13', '14:00', '', '']]
    if s == 'cpkc-holiday-train-kimball-mn':
        x['n'] = 'CPKC Holiday Train in Kimball'; x['tag'] = 'Holiday train stop'; x['ty'] = 'train'
        x['cost'] = 'Free'; x['free'] = True; x['signup'] = 'No tickets; bring a food or cash donation for the local food shelf'
        x['body'] = ['The CPKC Holiday Train stops in Kimball at Willow Creek Park, 230 Main Street South, on Wednesday, December 16, 2026, at 9 pm. It is the last Minnesota stop of that night, after Loretto, Buffalo and Annandale.',
                     'Explore Minnesota&rsquo;s 2026 schedule lists the stop and says the train brings free musical performances; the stops collect food and cash for local food shelves.']
        x['tip'] = 'A 9 pm stop on a school night: dress for a December evening outside and plan the drive home first.'
        x['host'] = ('Explore Minnesota', 'https://www.exploreminnesota.com/holiday-train-minnesota')
    if s == 'santa-claus-is-coming-to-the-zoo-at-minnesota-zoo-apple-valley-mn' and 'Holiday Breakfast' not in x['tip']:
        x['tip'] = (x['tip'] + ' ' if x['tip'] else '') + 'The separate Holiday Breakfast with Santa is sold out on every date; the Gift Shop visits need only a Zoo ticket.'
    if s == 'christmas-celebration-at-the-pond-house-bloomington-mn' and not x['body'][0].startswith('The City'):
        x['body'] = ['The City of Bloomington opens the historic Pond House at 401 East 104th Street for a free Christmas celebration on Saturday, December 12, 2026, from 1 to 4 pm; families drop in any time, with no registration.'] + x['body']
    if s == 'breakfast-with-santa-inver-grove-heights-mn' and not x['body'][0].startswith('Inver'):
        x['body'] = ['Inver Grove Heights Parks and Recreation holds Breakfast with Santa on Saturday, December 12, 2026, from 10 am to noon, with registration through the city.'] + x['body']
    if x['town'] in ('Neighborhoods across Rosemount',): x['town'] = 'Rosemount'; x['loc'] = 'Rosemount'; x['n'] = 'Santa Tour Through Rosemount Neighborhoods'
    if x['town'] == 'Downtown Stillwater': x['town'] = 'Stillwater'; x['loc'] = 'Stillwater'
    if s.startswith('puppet-show-the-gingerbread-man'): x['n'] = 'The Gingerbread Man Puppet Show in Stillwater'
    x['body'] = [b.replace(', with stories at the heart of the event', ', built around stories').replace('through a whimsical world', 'through a world') for b in x['body']]
    return x


def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx:
        x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
        if x['slug'] == 'breakfast-with-santa-blaine-mn': x['when'] = 'Saturday, December 12, 2026, seatings at 9, 10 and 11 am and noon'
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return _fix(x)

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er.?s? (page|site)|see the host page for prices|ticketed|check with .*|check the host.{1,12}s page|tickets required|general admission|tickets on sale)\.?$', _re.I)
_DUP = set()
A = []
_IN = [json.load(open(os.path.join(H, f))) for f in ('events_import.json', 'events_extra.json') if os.path.exists(os.path.join(H, f))]
for _cp, _xs in [kv for d in _IN for kv in d.items()]:
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, [x for x in _xs if x['slug'] not in _DUP])):
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None))
for _e in A:
    if _NOPRICE.match(_e['cost'].strip()) or _re.match(r'^Check the host(&rsquo;|.)s page\.?$', _e['cost'].strip()): _e['cost'] = 'No price listed by the host'
    if _e['town'].isupper(): _e['town'] = _e['town'].title(); _e['loc'] = _e['town']

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
