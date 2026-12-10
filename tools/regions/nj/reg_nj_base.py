"""Shared settings for the New Jersey guides (Dec 9 2026, state autopilot, one pass; docs/new-jersey-regions.md)."""
import os, re, html as _H
NJ = dict(st='NJ', state_name='New Jersey', state_hub='/new-jersey-events/best-christmas-activities', folder='new-jersey-events',
          tz='America/New_York', off='-05:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-new-jersey', 'New Jersey Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/new-jersey-events/{}/best-christmas-activities'
STATE = '/new-jersey-events/best-christmas-activities'
GUIDES = [('north-jersey', 'Newark, Jersey City and North Jersey'), ('jersey-shore', 'Atlantic City and the Jersey Shore'),
          ('south-jersey', 'Cherry Hill and South Jersey')]
NAMES = dict(GUIDES)
NEAR = {'north-jersey': ['jersey-shore', 'south-jersey'], 'jersey-shore': ['south-jersey', 'north-jersey'],
        'south-jersey': ['jersey-shore', 'north-jersey']}

def nb(key):
    return [(G.format(x), NAMES[x]) for x in NEAR[key]] + [(STATE, 'New Jersey')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TR = '/christmas-train-rides/new-jersey/'
TRAIN_LINKS = [('/blog/christmas-train-ride-new-jersey', 'New Jersey Christmas train rides'),
               (TR + 'polar-express-train-ride-whippany', 'The Polar Express, Whippany'),
               (TR + 'santa-express-flemington', 'Santa Express, Flemington'),
               (TR + 'pine-creek-railroad-santa-trains-wall-township', 'Pine Creek Railroad, Wall Township'),
               (TR + 'seashore-lines-santa-express-richland-and-tuckahoe', 'Seashore Lines Santa Express')]
TR_X = 'Our <a href="/blog/christmas-train-ride-new-jersey">New Jersey Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_ROWS = {'whippany': (TR + 'polar-express-train-ride-whippany', 'THE POLAR EXPRESS Train Ride', 'Whippany', 'Morristown and Erie Railway, in Morris County.'),
              'phillipsburg': (TR + 'polar-express-train-ride-phillipsburg', 'THE POLAR EXPRESS Train Ride', 'Phillipsburg', 'Delaware River Railroad Excursions, on the Pennsylvania line.'),
              'flemington': (TR + 'santa-express-flemington', 'Santa Express', 'Flemington', 'Black River and Western Railroad, in Hunterdon County.'),
              'wayne': (TR + 'ride-with-santa-wayne', 'Ride With Santa', 'Wayne', 'Tri-State Railway Historical Society, a short ride in Passaic County.'),
              'pinecreek': (TR + 'pine-creek-railroad-santa-trains-wall-township', 'Pine Creek Railroad Santa trains', 'Wall Township', 'A small narrow-gauge line in Allaire State Park.'),
              'seashore': (TR + 'seashore-lines-santa-express-richland-and-tuckahoe', 'Seashore Lines Santa Express', 'Richland and Tuckahoe', 'Cape May Seashore Lines, in Atlantic and Cape May counties.'),
              'woodstown': (TR + 'woodstown-central-railroad-christmas-trains', 'Woodstown Central Railroad', 'Woodstown', 'Christmas trains in Salem County.')}
def trains(rows, lede, ti='Santa trains in New Jersey'):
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
