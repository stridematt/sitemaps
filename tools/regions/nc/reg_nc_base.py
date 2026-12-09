"""Shared settings for the North Carolina guides (Dec 9 2026, state autopilot, one pass; docs/north-carolina-regions.md)."""
import os, re, html as _H
NC = dict(st='NC', state_name='North Carolina', state_hub='/north-carolina-events/best-christmas-activities', folder='north-carolina-events',
          tz='America/New_York', off='-05:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-north-carolina', 'North Carolina Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/north-carolina-events/{}/best-christmas-activities'
STATE = '/north-carolina-events/best-christmas-activities'
CITY = [('raleigh', 'Raleigh'), ('charlotte', 'Charlotte'), ('durham', 'Durham'), ('greensboro', 'Greensboro'), ('winston-salem', 'Winston-Salem')]
REGIONS = [('wake-county', 'Cary and Wake County'), ('concord-lake-norman', 'Concord and Lake Norman')]
NAMES = dict(CITY + REGIONS)
NEAR = {'wake-county': ['raleigh', 'durham', 'concord-lake-norman', 'greensboro'],
        'concord-lake-norman': ['charlotte', 'winston-salem', 'greensboro', 'wake-county']}

def nb(key):
    return [(G.format(x), NAMES[x]) for x in NEAR[key]] + [(STATE, 'North Carolina')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TR = '/christmas-train-rides/north-carolina/'
TRAIN_LINKS = [('/blog/christmas-train-ride-north-carolina', 'North Carolina Christmas train rides'),
               (TR + 'polar-express-train-ride-spencer', 'The Polar Express, Spencer'),
               (TR + 'santa-express-new-hill', 'Santa Express, New Hill'),
               (TR + 'country-christmas-train-denton', 'Country Christmas Train, Denton'),
               (TR + 'tweetsie-christmas-blowing-rock', 'Tweetsie Christmas, Blowing Rock')]
TR_X = 'Our <a href="/blog/christmas-train-ride-north-carolina">North Carolina Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_ROWS = {'spencer': (TR + 'polar-express-train-ride-spencer', 'THE POLAR EXPRESS Train Ride', 'Spencer', 'At the North Carolina Transportation Museum.'),
              'newhill': (TR + 'santa-express-new-hill', 'Santa Express', 'New Hill', 'New Hope Valley Railway, southwest of Apex.'),
              'denton': (TR + 'country-christmas-train-denton', 'Country Christmas Train', 'Denton', 'At Denton FarmPark.'),
              'tweetsie': (TR + 'tweetsie-christmas-blowing-rock', 'Tweetsie Christmas', 'Blowing Rock', 'In the mountains near Boone.'),
              'bryson': (TR + 'polar-express-train-ride-bryson-city', 'THE POLAR EXPRESS Train Ride', 'Bryson City', 'Great Smoky Mountains Railroad.'),
              'aberdeen': (TR + 'carolina-christmas-train-aberdeen', 'Carolina Christmas Train', 'Aberdeen', 'In the Sandhills.')}
def trains(ti, rows, lede):
    # the ride pages carry the dates and prices, so the rows only point at them
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede, rows=[('Dates on its page', p, n, t, note) for p, n, t, note in rows])]

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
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
