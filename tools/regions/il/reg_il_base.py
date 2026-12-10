"""Shared settings for the Illinois guides (Dec 9 2026, state autopilot pass 1, Chicagoland; docs/illinois-regions.md).
The state guide comes in pass 2; until then the state link is the Illinois events page."""
import os, re, html as _H
IL = dict(st='IL', state_name='Illinois', state_hub='/christmas-events/illinois', folder='illinois-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-illinois', 'Illinois Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/illinois-events/{}/best-christmas-activities'
STATE = '/christmas-events/illinois'
CITY = [('chicago', 'Chicago'), ('naperville', 'Naperville'), ('waukegan', 'Waukegan')]
REGIONS = [('north-shore', 'Evanston and the North Shore'), ('northwest-suburbs', 'Schaumburg and the Northwest Suburbs'),
           ('dupage-county', 'Wheaton and DuPage County'), ('fox-valley', 'St. Charles and the Fox Valley'),
           ('joliet-southwest-suburbs', 'Joliet and the Southwest Suburbs')]
NAMES = dict(CITY + REGIONS)
NEAR = {'north-shore': ['chicago', 'waukegan', 'northwest-suburbs', 'dupage-county'],
        'northwest-suburbs': ['chicago', 'north-shore', 'fox-valley', 'waukegan', 'dupage-county'],
        'dupage-county': ['naperville', 'chicago', 'northwest-suburbs', 'fox-valley', 'joliet-southwest-suburbs'],
        'fox-valley': ['naperville', 'northwest-suburbs', 'dupage-county', 'chicago'],
        'joliet-southwest-suburbs': ['naperville', 'chicago', 'dupage-county']}

def nb(key):
    return [(G.format(x), NAMES[x]) for x in NEAR[key]] + [(STATE, 'Illinois')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TR = '/christmas-train-rides/illinois/'
TRAIN_LINKS = [('/blog/christmas-train-ride-illinois', 'Illinois Christmas train rides'),
               (TR + 'happy-holiday-railway-union', 'Happy Holiday Railway, Union'),
               (TR + 'santa-express-train-wheaton', 'Santa Express, Wheaton'),
               (TR + 'santas-trolley-express-south-elgin', 'Santa&rsquo;s Trolley Express, South Elgin'),
               (TR + 'polar-express-train-ride-monticello', 'The Polar Express, Monticello')]
TR_X = 'Our <a href="/blog/christmas-train-ride-illinois">Illinois Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_ROWS = {'union': (TR + 'happy-holiday-railway-union', 'Happy Holiday Railway', 'Union', 'At the Illinois Railway Museum in McHenry County.'),
              'wheaton': (TR + 'santa-express-train-wheaton', 'Santa Express Train', 'Wheaton', 'A Metra ride with Santa out of Wheaton; sold out when we checked on December 9.'),
              'elgin': (TR + 'santas-trolley-express-south-elgin', 'Santa&rsquo;s Trolley Express', 'South Elgin', 'At the Fox River Trolley Museum.'),
              'monticello': (TR + 'polar-express-train-ride-monticello', 'THE POLAR EXPRESS Train Ride', 'Monticello', 'At the Monticello Railway Museum, near Champaign.')}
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
