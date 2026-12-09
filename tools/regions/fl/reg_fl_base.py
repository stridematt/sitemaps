"""Shared settings for the Florida region guides (Dec 9 2026, state autopilot pass 1, Orlando and Central Florida;
docs/florida-regions.md). The state guide comes in the last pass; until then the state link is the Florida events page."""
import os, re, html as _H
FL = dict(st='FL', state_name='Florida', state_hub='/christmas-events/florida', folder='florida-events',
          tz='America/New_York', off='-05:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-florida', 'Florida Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/florida-events/{}/best-christmas-activities'
ORL, PO, GNV, TPA = G.format('orlando'), G.format('port-orange'), G.format('gainesville'), G.format('tampa')
STATE = '/christmas-events/florida'
NAMES = {'sanford': 'Sanford and Seminole County', 'lake-county': 'Clermont and Lake County', 'space-coast': 'Melbourne and the Space Coast'}
# nearby guides for each region: the city flagships and the regions next to it, nearest first
NEAR = {'sanford': [ORL, PO, 'lake-county', 'space-coast'],
        'lake-county': [ORL, 'sanford', GNV, TPA],
        'space-coast': [ORL, PO, 'sanford', G.format('port-saint-lucie')]}
CITY = {ORL: 'Orlando', PO: 'Port Orange and Daytona', GNV: 'Gainesville', TPA: 'Tampa', G.format('port-saint-lucie'): 'Port Saint Lucie'}

def nb(key):
    out = [(x, CITY[x]) if x.startswith('/') else (G.format(x), NAMES[x]) for x in NEAR[key]]
    return out + [(STATE, 'Florida')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TRAIN_LINKS = [('/blog/christmas-train-ride-florida', 'Florida Christmas train rides'),
               ('/christmas-train-rides/florida/north-pole-express-parrish', 'North Pole Express, Parrish'),
               ('/christmas-train-rides/florida/santa-express-sebring', 'Santa Express, Sebring'),
               ('/museums/orange-blossom-cannonball-tavares-florida', 'Orange Blossom Cannonball, Tavares'),
               ('/museums/train-museums-florida', 'Train museums in Florida')]
TR_X = 'Our <a href="/blog/christmas-train-ride-florida">Florida Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
def trains(rows, lede, ti='Santa trains in Central Florida'):
    # rows: (path, name, town, note); the ride pages carry the dates and prices, so the rows only point at them
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede,
                 rows=[('Dates on its page', p, n, t, note) for p, n, t, note in rows])]
TRAIN_ROWS = {'parrish': ('/christmas-train-rides/florida/north-pole-express-parrish', 'North Pole Express', 'Parrish', 'At the Florida Railroad Museum, south of Tampa Bay.'),
              'sebring': ('/christmas-train-rides/florida/santa-express-sebring', 'Santa Express', 'Sebring', 'In Highlands County, south of Lake Wales.'),
              'tavares': ('/museums/orange-blossom-cannonball-tavares-florida', 'Orange Blossom Cannonball', 'Tavares', 'A steam train on the shore of Lake Dora.'),
              'wgarden': ('/museums/central-florida-railroad-museum-winter-garden', 'Central Florida Railroad Museum', 'Winter Garden', 'A small free museum in the old depot.')}

# the week-after-Christmas and calm lists, from the cards themselves (dates and wording on each card)
def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E, extra=None):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
def auto_calm(E):
    sens = [e for e in E if re.search(r'sensory|autism', e['n'] + ' ' + ' '.join(e['body']), re.I)]
    lib = [e for e in E if re.search(r'librar|storytime|story time', e['n'], re.I) and e not in sens]
    out = []
    if sens: out.append(('Sensory friendly', [(e['slug'], 'the host plans it for kids who need a calmer visit.') for e in sens[:3]]))
    if lib: out.append(('Small and short', [(e['slug'], 'a library or storytime hour, short and small.') for e in lib[:3]]))
    return out
