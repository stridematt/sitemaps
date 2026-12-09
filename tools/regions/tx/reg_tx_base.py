"""Shared settings for the Texas region guides (Dec 9 2026, state autopilot pass 1, the Dallas and Fort Worth suburbs;
docs/texas-regions.md). The state guide comes in the last pass; until then the state link is the Texas events page."""
import os, re, html as _H
TX = dict(st='TX', state_name='Texas', state_hub='/christmas-events/texas', folder='texas-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-texas', 'Texas Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/texas-events/{}/best-christmas-activities'
DAL, FTW, PLA = G.format('dallas'), G.format('fort-worth'), G.format('plano')
STATE = '/christmas-events/texas'
NAMES = {'mid-cities': 'Grapevine, Arlington and the Mid-Cities', 'frisco-mckinney': 'Frisco, McKinney and Allen',
         'denton-lewisville': 'Denton, Lewisville and Addison', 'rockwall-garland': 'Rockwall, Garland and Richardson',
         'waxahachie-cedar-hill': 'Waxahachie, Cedar Hill and Ellis County'}
NEAR = {'mid-cities': [FTW, DAL, 'denton-lewisville', 'waxahachie-cedar-hill'],
        'frisco-mckinney': [PLA, DAL, 'denton-lewisville', 'rockwall-garland'],
        'denton-lewisville': [DAL, PLA, 'frisco-mckinney', 'mid-cities'],
        'rockwall-garland': [DAL, PLA, 'frisco-mckinney', 'waxahachie-cedar-hill'],
        'waxahachie-cedar-hill': [DAL, FTW, 'mid-cities', 'rockwall-garland']}
CITY = {DAL: 'Dallas', FTW: 'Fort Worth', PLA: 'Plano'}

def nb(key):
    out = [(x, CITY[x]) if x.startswith('/') else (G.format(x), NAMES[x]) for x in NEAR[key]]
    return out + [(STATE, 'Texas')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TRAIN_LINKS = [('/blog/christmas-train-ride-texas', 'Texas Christmas train rides'),
               ('/christmas-train-rides/texas/santas-north-pole-express-grapevine', 'Santa&rsquo;s North Pole Express, Grapevine'),
               ('/christmas-train-rides/texas/christmas-at-the-depot-denison', 'Christmas at the Depot, Denison'),
               ('/christmas-train-rides/texas/polar-express-train-ride-palestine', 'The Polar Express, Palestine'),
               ('/museums/train-museums-texas', 'Train museums in Texas')]
TR_X = 'Our <a href="/blog/christmas-train-ride-texas">Texas Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
def trains(rows, lede, ti='Santa trains near Dallas and Fort Worth'):
    # rows: (path, name, town, note); the ride pages carry the dates and prices, so the rows only point at them
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede,
                 rows=[('Dates on its page', p, n, t, note) for p, n, t, note in rows])]
TRAIN_ROWS = {'grapevine': ('/christmas-train-rides/texas/santas-north-pole-express-grapevine', 'Santa&rsquo;s North Pole Express', 'Grapevine', 'On the Grapevine Vintage Railroad.'),
              'denison': ('/christmas-train-rides/texas/christmas-at-the-depot-denison', 'Christmas at the Depot', 'Denison', 'At the historic Katy Depot, an hour north.'),
              'palestine': ('/christmas-train-rides/texas/polar-express-train-ride-palestine', 'THE POLAR EXPRESS Train Ride', 'Palestine', 'On the Texas State Railroad, about two hours southeast.'),
              'frisco': ('/museums/museum-of-the-american-railroad-frisco-texas', 'Museum of the American Railroad', 'Frisco', 'Big engines to climb around, any time of year.'),
              'plano': ('/museums/interurban-railway-museum-plano-texas', 'Interurban Railway Museum', 'Plano', 'A small museum in an old station.')}

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:6]]
    return [('December 26 to 30', rows)] if rows else []
def auto_calm(E):
    sens = [e for e in E if re.search(r'sensory|autism|gentle', e['n'] + ' ' + ' '.join(e['body']), re.I)]
    lib = [e for e in E if re.search(r'librar|storytime|story time', e['n'], re.I) and e not in sens]
    out = []
    if sens: out.append(('Sensory friendly', [(e['slug'], 'the host plans it for kids who need a calmer visit.') for e in sens[:3]]))
    if lib: out.append(('Small and short', [(e['slug'], 'a library or storytime hour, short and small.') for e in lib[:3]]))
    return out
