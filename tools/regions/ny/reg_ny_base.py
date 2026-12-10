"""Shared settings for the New York guides (Dec 10 2026, state autopilot, pass 1: the New York City metro outside the
city guide; docs/new-york-regions.md). Pass 2 adds the upstate guides and the state guide."""
import os, re, html as _H
NY = dict(st='NY', state_name='New York', state_hub='/christmas-events/new-york', folder='new-york-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-11',
          train=('/blog/christmas-train-ride-new-york', 'New York Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/new-york-events/{}/best-christmas-activities'
NYC = G.format('new-york-city')
GUIDES = [('nyc-boroughs', 'Brooklyn, Queens, the Bronx and Staten Island'), ('long-island', 'Long Island'),
          ('westchester-hudson-valley', 'Westchester and the Hudson Valley')]
NAMES = dict(GUIDES)
NEAR = {'nyc-boroughs': ['long-island', 'westchester-hudson-valley'], 'long-island': ['nyc-boroughs', 'westchester-hudson-valley'],
        'westchester-hudson-valley': ['nyc-boroughs', 'long-island']}

def nb(key):
    # the nearby strip: the city guide first (Manhattan), then the other two region guides
    return [(NYC, 'New York City')] + [(G.format(x), NAMES[x]) for x in NEAR[key]]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TR = '/christmas-train-rides/new-york/'
TRAIN_LINKS = [('/blog/christmas-train-ride-new-york', 'New York Christmas train rides'),
               (TR + 'polar-express-train-ride-calverton', 'The Polar Express, Calverton'),
               (TR + 'holiday-nostalgia-train-on-the-subway-new-york-city', 'Holiday Nostalgia Train, New York City'),
               (TR + 'polar-express-train-ride-kingston', 'The Polar Express, Kingston')]
TR_X = 'Our <a href="/blog/christmas-train-ride-new-york">New York Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_ROWS = {'calverton': (TR + 'polar-express-train-ride-calverton', 'THE POLAR EXPRESS Train Ride', 'Calverton', 'North Fork Trolley Company, on the East End of Long Island.'),
              'nostalgia': (TR + 'holiday-nostalgia-train-on-the-subway-new-york-city', 'Holiday Nostalgia Train', 'New York City', 'Vintage subway cars on regular tracks, for the price of a subway fare.'),
              'kingston': (TR + 'polar-express-train-ride-kingston', 'THE POLAR EXPRESS Train Ride', 'Kingston', 'Catskill Mountain Railroad, in Ulster County up the Hudson.')}
def trains(rows, lede, ti='Christmas trains near New York City'):
    # rows: (path, name, town, note); the ride pages carry the dates and prices, so the rows only point at them
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede,
                 rows=[('Dates on its page', p, n, t, note) for p, n, t, note in rows])]

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E, label='December 26 to 30'):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:5]]
    return [(label, rows)] if rows else []
def auto_calm(E):
    sens = [e for e in E if re.search(r'sensory|autism', e['n'] + ' ' + ' '.join(e['body']), re.I)]
    lib = [e for e in E if re.search(r'librar|storytime|story time', e['n'], re.I) and e not in sens]
    out = []
    if sens: out.append(('Sensory friendly', [(e['slug'], 'the host plans it for kids who need a calmer visit.') for e in sens[:3]]))
    if lib: out.append(('Small and short', [(e['slug'], 'a library or storytime hour, short and small.') for e in lib[:3]]))
    return out
