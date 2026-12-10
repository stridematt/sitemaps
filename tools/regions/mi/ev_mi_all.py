"""Michigan: every card on the new metro Detroit region guides (Dec 9 2026, state autopilot pass 1; docs/michigan-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json, with tools/regions/evparse.py) and the
Dec 9 recheck of each host's page (recheck.json, from host_fetch.py's host_checks.json read by hand): dropped events are left
off, carried ones keep the day their event page was checked, the rest are dated Dec 9. The Detroit city guide already carries
some suburban headliners (the Big, Bright Light Show, Wild Lights, Greenfield Village, LightFest, Fantasyland); they are
cards here too (Washington lesson), and the weekend pool keeps each event once. Each guide's region module picks its cards
with pick(g)."""
import os, json, re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'MI'
G = '/michigan-events/{}/best-christmas-activities'
GK = {G.format('oakland-macomb'): 'om', G.format('wayne-county'): 'wc'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    if x['slug'] in _RC.get('host_fix', {}): x['host'] = tuple(_RC['host_fix'][x['slug']])
    if x['slug'] in _RC.get('date_fix', {}):
        keep = set(_RC['date_fix'][x['slug']]); x['d'] = [r for r in x['d'] if r[0] < '2026-12-10' or r[0] in keep]
    # FareHarbor links always carry the affiliate code (Matt's standing rule)
    u = x['host'][1]
    if 'fareharbor.com' in u and 'rallytakesthetrain-usd' not in u:
        u += ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
        x['host'] = (x['host'][0], u)
    return x

_NOPRICE = re.compile(r'^(not stated( on the (page|city listing))?|price not listed|admission not stated on the page|no price listed on the organi[sz]er(.?s?|&rsquo;s) (page|site)|see the host page for prices|ticketed|check with .*|tickets required|general admission)\.?$', re.I)

def card(g, x):
    return dict(g=g, slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'], venue=x['venue'], street=x['street'],
                loc=x['loc'], zip=x['zip'], geo=x['geo'], d=x['d'], when=x['when'],
                cost='No price listed by the host' if _NOPRICE.match(x['cost'].strip()) else x['cost'], free=x['free'], ages=x['ages'],
                body=x['body'], tip=x['tip'], host=tuple(x['host']), signup=x['signup'], checked=x['checked'], imported=True,
                new=False, src=x['host'][1], lat=None, lng=None)

IMP = json.load(open(os.path.join(H, 'events_import.json')))
A = []
for _cp, _xs in IMP.items():
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(card(GK[_cp], _x))

# Names and towns the importer took from the page's own wording ("Village of Clarkston", "Downtown Mount Clemens"): the card
# uses the town's plain name. Nothing else about the event changes.
_REN = {'downtown-light-parade-in-mount-clemens-downtown-mount-clemens-mi': ('Downtown Light Parade in Mount Clemens', 'Mount Clemens'),
        'clarkston-holiday-lights-parade-village-of-clarkston-mi': ('Clarkston Holiday Lights Parade', 'Clarkston'),
        'diy-yule-log-village-of-clarkston-mi': ('DIY Yule Log Workshop in Clarkston', 'Clarkston'),
        'glenlore-trails-aurora-winter-wizards-commerce-township-mi': ('Glenlore Trails Aurora: Winter Wizards in Commerce Township', None),
        # the host writes "The Big, Bright Light Show"; the Worker's description builder skips a name with a comma in it
        'the-big-bright-light-show-rochester-mi': ('The Big Bright Light Show in Rochester', None)}
_WHEN = {'downtown-utica-christmas-tree-lighting-mi': 'Saturday, December 12, 2026, 6 to 7:30 pm, with fireworks and Santa photos',
         'holiday-stroll-lake-orion-mi': None}
for _e in A:
    if _e['slug'] in _REN:
        n, t = _REN[_e['slug']]; _e['n'] = n
        if t: _e['town'] = t; _e['loc'] = t if _e['loc'].lower().startswith(('village of', 'downtown')) else _e['loc']
    if _WHEN.get(_e['slug']): _e['when'] = _WHEN[_e['slug']]
    if _e['cost'].startswith('Ticketed, prices on the ticket page'): _e['cost'] = 'Tickets sold on the host&rsquo;s page'

def pick(g):
    return [e for e in A if e['g'] == g]
E = A  # dryrun_sql.py reads E
