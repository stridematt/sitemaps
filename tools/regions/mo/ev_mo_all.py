"""Missouri: every card on the new Missouri guides (Dec 9 2026, state autopilot; docs/missouri-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json, with tools/regions/evparse.py) and the
Dec 9 recheck of each host's page (recheck.json, from host_fetch.py): dropped events are left off, carried ones keep the day
their event page was checked, the rest are dated Dec 9. Two Kansas City suburb events the Kansas City city guide already
carries (Christmas in the Park in Lee's Summit, Powell Gardens' Festival of Lights) also get a card on the suburbs guide
(lead=True; the weekend pool keeps each event once). The St. Louis city guide takes its suburbs' cards through
flagship_cards.py. Each guide's region module picks its cards with pick(g)."""
import os, json, re, datetime
H = os.path.dirname(os.path.abspath(__file__))
ST = 'MO'
G = '/missouri-events/{}/best-christmas-activities'
GK = {G.format('kansas-city-suburbs'): 'kcs', '/missouri-events/best-christmas-activities': 'mo',
      G.format('st-louis'): 'stl', G.format('springfield'): 'sgf'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

# fixes from the Dec 9 host recheck and the card read-through (the host's page wins over the event page)
_FIX = {
    # tags the importer took from the wrong line of the event page
    # a name that keeps its place words, so the Worker's weekend description can name it (PA #984 lesson)
    'evergy-festival-of-lights-at-powell-gardens-kingsville-mo': dict(tag='Christmas lights', ty='lights', n='Powell Gardens Festival of Lights in Kingsville'),
    'lights-of-joy-christmas-drive-thru-branson-mo': dict(tag='Drive-through lights', ty='lights'),
    'let-there-be-lights-at-bransons-promised-land-zoo-mo': dict(tag='Drive-through lights', ty='lights animals'),
    'christmas-under-the-sea-at-aquarium-at-the-boardwalk-branson-mo': dict(tag='Aquarium Christmas', ty='animals santa'),
    'branson-landing-christmas-fountain-show-mo': dict(tag='Fountain and light show', ty='lights show'),
    'a-victorian-christmas-at-joplin-historical-neighborhoods-museum-mo': dict(tag='Historic house Christmas', ty='history'),
    'the-polar-express-in-hartsburg-mo': dict(tag='Polar Express story night', ty='story'),
    # Grinch, Attorney at Law: the Dream Theatre's page says free admission
    'grinch-attorney-at-law-joplin-mo': dict(cost='Free admission', free=True),
}
# facts in an event page's text that its host's page does not print (Dec 9 recheck): the sentence goes
_NOSAY = {'skate-with-santa-lees-summit-mo': r'\$\d'}
_TOWN = {'Saint Charles': 'St. Charles', 'Saint Joseph': 'St. Joseph'}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    x.update(_FIX.get(x['slug'], {}))
    # body sentences that talk about our own pricing call or the event page's check, or say free when the host no longer does
    _bad = r'inside the window|price not listed|not listed here|no price or free statement|marked price|reads as not listed'
    if x['slug'] in _RC['no_free']: _bad += r'|\bfree\b'
    if x['slug'] in _NOSAY: _bad += '|' + _NOSAY[x['slug']]
    x['body'] = [b for b in (' '.join(s for s in re.split(r'(?<=[.])\s+', p) if not re.search(_bad, s, re.I)) for p in x['body']) if b.strip()]
    x['tip'] = x['tip'] if not re.search(_bad, x['tip'], re.I) else 'Check the host&rsquo;s page for the latest times before you go.'
    # rows: a range that starts on or after the publish day becomes one row per day (state-build-guide 5)
    _rows = []
    for r in x['d']:
        if r[3] and r[0] >= '2026-12-10':
            d0 = datetime.date.fromisoformat(r[0])
            while d0.isoformat() <= r[3]: _rows.append([d0.isoformat(), r[1], r[2], '']); d0 += datetime.timedelta(days=1)
        else: _rows.append(r)
    x['d'] = _rows
    # event pages whose about text lost its first words ("Santa and Mrs." / "Mr.") when they were written
    x['body'] = [('The story time has Mr. ' + b if b.startswith('and Mrs. Claus as guests') else 'Mr. ' + b if b.startswith('and Mrs. Claus') else 'Santa and Mrs. ' + b if b.startswith('Claus visit') else b) for b in x['body']]
    if x['town'] in _TOWN:
        t = _TOWN[x['town']]; x['n'] = x['n'].replace(' in ' + x['town'], ' in ' + t); x['town'] = t; x['loc'] = t
        x['geo'] = x['geo'].replace('Saint Charles', 'St. Charles').replace('Saint Joseph', 'St. Joseph')
    # FareHarbor links always carry the affiliate code (Matt's standing rule)
    u = x['host'][1]
    if 'fareharbor.com' in u and 'rallytakesthetrain-usd' not in u:
        u += ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
        x['host'] = (x['host'][0], u)
    return x

_NOPRICE = re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er(&rsquo;|.)?s? (page|site)|see the host page for prices|check the host.{1,8}s page|ticketed|check with .*|tickets required|general admission)\.?$', re.I)

def card(g, x):
    return dict(g=g, slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'], venue=x['venue'], street=x['street'],
                loc=x['loc'], zip=x['zip'], geo=x['geo'], d=x['d'], when=x['when'],
                cost='No price listed by the host' if _NOPRICE.match(x['cost'].strip()) else x['cost'], free=x['free'], ages=x['ages'],
                body=x['body'], tip=x['tip'], host=tuple(x['host']), signup=x['signup'], checked=x['checked'], imported=True,
                new=False, src=x['host'][1], lat=None, lng=None, lead=x.get('lead', False))

IMP = json.load(open(os.path.join(H, 'events_import.json')))
A = []
for _cp, _xs in IMP.items():
    for _x in filter(None, map(recheck, _xs)):
        A.append(card(GK[_cp], _x))

def pick(g):
    return [e for e in A if e['g'] == g]
E = [e for e in A if e['g'] in ('kcs', 'mo') and not e['lead']]  # dryrun_sql.py and mk_fix_region.py read E (region and state cards only)
