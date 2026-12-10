"""Shared settings for the Wisconsin guides (Dec 9 2026, state autopilot pass 1; docs/wisconsin-regions.md).
The state guide comes in pass 2; until then the state link is the Wisconsin events page."""
import os, re, html as _H
WI = dict(st='WI', state_name='Wisconsin', state_hub='/christmas-events/wisconsin', folder='wisconsin-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-wisconsin', 'Wisconsin Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/wisconsin-events/{}/best-christmas-activities'
STATE = '/christmas-events/wisconsin'
CITY = [('milwaukee', 'Milwaukee')]
REGIONS = [('madison', 'Madison and Dane County'), ('green-bay', 'Green Bay and the Fox Cities'),
           ('janesville', 'Janesville, Beloit and Lake Geneva')]
NAMES = dict(CITY + REGIONS)
NEAR = {'madison': ['milwaukee', 'janesville', 'green-bay'],
        'green-bay': ['milwaukee', 'madison'],
        'janesville': ['madison', 'milwaukee']}

def nb(key):
    return [(G.format(x), NAMES[x]) for x in NEAR[key]] + [(STATE, 'Wisconsin')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TR = '/christmas-train-rides/wisconsin/'
TRAIN_LINKS = [('/blog/christmas-train-ride-wisconsin', 'Wisconsin Christmas train rides'),
               (TR + 'polar-express-train-ride-green-bay', 'The Polar Express, Green Bay'),
               (TR + 'christmas-trains-east-troy', 'Christmas trains, East Troy'),
               (TR + 'santa-express-north-freedom', 'Santa Express, North Freedom'),
               (TR + 'holiday-wine-train-trego', 'Holiday Wine Train, Trego')]
TR_X = 'Our <a href="/blog/christmas-train-ride-wisconsin">Wisconsin Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_ROWS = {'green-bay': (TR + 'polar-express-train-ride-green-bay', 'THE POLAR EXPRESS Train Ride', 'Green Bay', 'At the National Railroad Museum in Ashwaubenon.'),
              'east-troy': (TR + 'christmas-trains-east-troy', 'Christmas trains at the East Troy Railroad Museum', 'East Troy', 'Daytime trains and Santa&rsquo;s evening trains on the old interurban line.'),
              'north-freedom': (TR + 'santa-express-north-freedom', 'Santa Express and Holiday Flyer', 'North Freedom', 'At Mid-Continent Railway Museum, near Baraboo.')}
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
