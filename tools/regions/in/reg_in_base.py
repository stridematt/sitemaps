"""Shared settings for the Indiana guides (Dec 10 2026, state autopilot, one pass; docs/indiana-regions.md).
Indiana keeps Eastern Time in most of the state (the guides' towns are all on Eastern Time except Gary, Hammond, Crown
Point, Valparaiso, Michigan City and Evansville, which are Central; each card's times are as its host prints them)."""
import os, re, html as _H
IN = dict(st='IN', state_name='Indiana', state_hub='/indiana-events/best-christmas-activities', folder='indiana-events',
          tz='America/Indiana/Indianapolis', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-indiana', 'Indiana Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/indiana-events/{}/best-christmas-activities'
INDY, SB = G.format('indianapolis'), G.format('south-bend')
STATE = '/indiana-events/best-christmas-activities'
LOU = '/kentucky-events/louisville/best-christmas-activities'
NAMES = {'hamilton-county': 'Carmel, Fishers and Hamilton County', 'fort-wayne': 'Fort Wayne and Northeast Indiana',
         'southern-indiana': 'Clarksville and Southern Indiana'}
CITY = {INDY: 'Indianapolis', SB: 'South Bend'}
NEAR = {'hamilton-county': [INDY, 'fort-wayne', SB],
        'fort-wayne': [INDY, 'hamilton-county', SB],
        'southern-indiana': [LOU, INDY, 'hamilton-county']}

def nb(key):
    out = []
    for x in NEAR[key]:
        if x == LOU: out.append((LOU, 'Louisville'))
        elif x.startswith('/'): out.append((x, CITY[x]))
        else: out.append((G.format(x), NAMES[x]))
    return out + [(STATE, 'Indiana')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/indiana/'
TRAIN_LINKS = [('/blog/christmas-train-ride-indiana', 'Indiana Christmas train rides'),
               (TP + 'polar-express-train-ride-french-lick', 'The Polar Express, French Lick'),
               (TP + 'reindeer-express-noblesville', 'Reindeer Express, Noblesville'),
               (TP + 'indiana-christmas-train-pleasant-lake', 'Indiana Christmas Train, Pleasant Lake'),
               (TP + 'snowfall-express-indianapolis', 'Snowfall Express, Indianapolis')]
TR_X = 'Our <a href="/blog/christmas-train-ride-indiana">Indiana Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# From tools/trains/trains.json (each ride checked on its railroad's own page earlier in December 2026); the ride pages carry
# the live dates and seats, so each row points there.
RIDE = {'frenchlick': ('To Dec 23', TP + 'polar-express-train-ride-french-lick', 'THE POLAR EXPRESS Train Ride', 'French Lick', 'French Lick Scenic Railway; coach from $45 on value dates, more on peak nights.'),
        'pleasantlake': ('Weekends to Dec 22', TP + 'indiana-christmas-train-pleasant-lake', 'Indiana Christmas Train', 'Pleasant Lake', 'The Indiana Rail Experience from Pleasant Lake, north of Fort Wayne; Deluxe Coach from $35 plus fees.'),
        'noblesville': ('To Dec 23', TP + 'reindeer-express-noblesville', 'Reindeer Express', 'Noblesville', 'Nickel Plate Express; December fares are by the seat group, from $105 for two in Standard.'),
        'northjudson': ('Dec 12 and 19', TP + 'santa-trains-north-judson', 'Santa Trains', 'North Judson', 'Hoosier Valley Railroad Museum; Economy Coach $25 adults, $20 children 3 to 15.'),
        'hesston': ('Dec 12 and 13', TP + 'santas-candy-cane-express-hesston', 'Santa&rsquo;s Candy Cane Express', 'Hesston', 'Hesston Steam Museum near La Porte; $9 adults, $5 children 4 to 12 a ride, no admission charge.'),
        'snowfall': ('To Jan 3', TP + 'snowfall-express-indianapolis', 'Snowfall Express', 'Indianapolis', 'A small train ride inside the Indiana State Museum; prices on the museum&rsquo;s site.')}
def trains(near, lede):
    return [dict(k='near', who='Still running', ti='Santa trains with seats', lede=lede, rows=[RIDE[x] for x in near])]

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
def auto_calm(E):
    sens = [e for e in E if re.search(r'sensory|autism|special needs', e['n'] + ' ' + ' '.join(e['body']), re.I)]
    lib = [e for e in E if re.search(r'librar|storytime|story time', e['n'] + ' ' + e['venue'], re.I) and e not in sens]
    out = []
    if sens: out.append(('Sensory friendly', [(e['slug'], 'the host plans it for kids who need a calmer visit.') for e in sens[:3]]))
    if lib: out.append(('Small and short', [(e['slug'], 'a library hour, short and small.') for e in lib[:3]]))
    return out
