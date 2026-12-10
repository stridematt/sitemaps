"""Shared settings for the California region guides (Dec 9 2026, state autopilot pass 1, Southern California;
docs/california-regions.md). The state guide comes in pass 3; until then the state link is the California events page."""
import os, re, html as _H
CA = dict(st='CA', state_name='California', state_hub='/california-events/best-christmas-activities', folder='california-events',
          tz='America/Los_Angeles', off='-08:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-california', 'California Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/california-events/{}/best-christmas-activities'
LA, SD, RIV = G.format('los-angeles'), G.format('san-diego'), G.format('riverside')
SF, SJ, SR, SAC = G.format('san-francisco'), G.format('san-jose'), G.format('santa-rosa'), G.format('sacramento')
STATE = '/california-events/best-christmas-activities'
NAMES = {'orange-county': 'Orange County', 'long-beach': 'Long Beach and the South Bay', 'san-gabriel-valley': 'Pasadena and the San Gabriel Valley',
         'inland-empire': 'Rancho Cucamonga and the Inland Empire', 'north-county-san-diego': 'North County San Diego',
         'chula-vista': 'Chula Vista and East County', 'ventura-county': 'Ventura County and Santa Barbara',
         # pass 2 (Bay Area and the coast)
         'east-bay': 'Oakland, Berkeley and the East Bay', 'tri-valley': 'Walnut Creek, Concord and the Tri-Valley', 'monterey-bay': 'Monterey Bay and Santa Cruz'}
# nearby guides for each region: the city flagships and the regions next to it, nearest first
NEAR = {'orange-county': ['long-beach', LA, 'inland-empire', RIV, 'north-county-san-diego'],
        'long-beach': [LA, 'orange-county', 'san-gabriel-valley', 'ventura-county'],
        'san-gabriel-valley': [LA, 'inland-empire', 'long-beach', 'orange-county'],
        'inland-empire': [RIV, 'san-gabriel-valley', 'orange-county', LA],
        'north-county-san-diego': [SD, 'chula-vista', 'orange-county', RIV],
        'chula-vista': [SD, 'north-county-san-diego', 'orange-county'],
        'ventura-county': [LA, 'long-beach', 'san-gabriel-valley'],
        'east-bay': [SF, 'tri-valley', SJ, SR],
        'tri-valley': ['east-bay', SF, SJ, SAC],
        'monterey-bay': [SJ, SF, 'east-bay']}
CITY = {LA: 'Los Angeles', SD: 'San Diego', RIV: 'Riverside', SF: 'San Francisco', SJ: 'San Jose', SR: 'Santa Rosa', SAC: 'Sacramento'}

def nb(key):
    out = [(x, CITY[x]) if x.startswith('/') else (G.format(x), NAMES[x]) for x in NEAR[key]]
    return out + [(STATE, 'California')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TRAIN_LINKS = [('/blog/christmas-train-ride-california', 'California Christmas train rides'),
               ('/christmas-train-rides/california/polar-express-train-ride-perris', 'The Polar Express, Perris'),
               ('/christmas-train-rides/california/christmas-train-irvine-regional-park', 'Irvine Park Railroad, Orange'),
               ('/christmas-train-rides/california/north-pole-limited-campo', 'North Pole Limited, Campo'),
               ('/christmas-train-rides/california/north-pole-railway-at-travel-town-los-angeles', 'North Pole Railway, Travel Town')]
TR_X = 'Our <a href="/blog/christmas-train-ride-california">California Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
def trains(rows, lede, ti='Santa trains in Southern California'):
    # rows: (path, name, town, note); the ride pages carry the dates and prices, so the rows only point at them
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede,
                 rows=[('Dates on its page', p, n, t, note) for p, n, t, note in rows])]
TRAIN_ROWS = {'perris': ('/christmas-train-rides/california/polar-express-train-ride-perris', 'THE POLAR EXPRESS Train Ride', 'Perris', 'At the Southern California Railway Museum.'),
              'irvine': ('/christmas-train-rides/california/christmas-train-irvine-regional-park', 'Christmas Train at Irvine Park Railroad', 'Orange', 'In Irvine Regional Park, with Santa&rsquo;s Village.'),
              'campo': ('/christmas-train-rides/california/north-pole-limited-campo', 'North Pole Limited', 'Campo', 'In the backcountry east of San Diego.'),
              'travel': ('/christmas-train-rides/california/north-pole-railway-at-travel-town-los-angeles', 'North Pole Railway at Travel Town', 'Los Angeles', 'In Griffith Park.'),
              'lights': ('/christmas-train-rides/california/holiday-lights-train-ride-los-angeles', 'Holiday Lights Train', 'Los Angeles', 'An evening ride.'),
              # pass 2
              'niles': ('/christmas-train-rides/california/train-of-lights-niles-canyon', 'Train of Lights, Niles Canyon Railway', 'Sunol and Fremont', 'An evening ride through the canyon.'),
              'losgatos': ('/christmas-train-rides/california/holiday-train-los-gatos', 'Holiday Train', 'Los Gatos', 'In Oak Meadow Park.'),
              'santacruz': ('/christmas-train-rides/california/santa-cruz-holiday-lights-train', 'Holiday Lights Train', 'Santa Cruz', 'Along the boardwalk and the bay.'),
              'napa': ('/christmas-train-rides/california/wine-trains-santa-train-jolly-journeys-napa', 'Santa Train, Napa Valley Wine Train', 'Napa', 'A family ride through the valley.'),
              'sac': ('/christmas-train-rides/california/polar-express-train-ride-sacramento', 'THE POLAR EXPRESS Train Ride', 'Sacramento', 'From Old Sacramento.')}

# Dec 9 2026: the week-after-Christmas and calm lists, from the cards themselves (dates and wording on each card)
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
