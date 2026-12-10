"""Shared settings for the Arizona guides (Dec 10 2026, state autopilot, one pass; docs/arizona-regions.md).
Arizona keeps Mountain Standard Time all year (America/Phoenix, no daylight saving)."""
import os, re, html as _H
AZ = dict(st='AZ', state_name='Arizona', state_hub='/arizona-events/best-christmas-activities', folder='arizona-events',
          tz='America/Phoenix', off='-07:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-arizona', 'Arizona Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/arizona-events/{}/best-christmas-activities'
PHX, MESA, SCOT, TUC = G.format('phoenix'), G.format('mesa'), G.format('scottsdale'), G.format('tucson')
STATE = '/arizona-events/best-christmas-activities'
NAMES = {'east-valley': 'Chandler, Gilbert and the East Valley', 'west-valley': 'Glendale, Peoria and the West Valley'}
CITY = {PHX: 'Phoenix', MESA: 'Mesa', SCOT: 'Scottsdale', TUC: 'Tucson'}
NEAR = {'east-valley': [MESA, PHX, SCOT, 'west-valley'],
        'west-valley': [PHX, SCOT, 'east-valley', MESA]}

def nb(key):
    out = [(x, CITY[x]) if x.startswith('/') else (G.format(x), NAMES[x]) for x in NEAR[key]]
    return out + [(STATE, 'Arizona')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/arizona/'
TRAIN_LINKS = [('/blog/christmas-train-ride-arizona', 'Arizona Christmas train rides'),
               (TP + 'mesa-santa-express', 'Mesa Santa Express'),
               (TP + 'holiday-lights-scottsdale', 'Holiday Lights at McCormick-Stillman, Scottsdale'),
               (TP + 'polar-express-train-ride-williams', 'The Polar Express, Williams'),
               (TP + 'magical-christmas-journey-clarkdale', 'Verde Canyon Railroad, Clarkdale')]
TR_X = 'Our <a href="/blog/christmas-train-ride-arizona">Arizona Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# The ride pages carry the dates, prices and seat counts (tools/trains/trains.json, each checked on its railroad's page
# December 3 to 9, 2026), so the rows only point at them.
RIDE = {'mesa': (TP + 'mesa-santa-express', 'Mesa Santa Express', 'Mesa', 'A light rail car turned Santa train on Merry Main Street, free, December 11 to 13 from 5 to 9 pm.'),
        'scottsdale': (TP + 'holiday-lights-scottsdale', 'Holiday Lights at McCormick-Stillman Railroad Park', 'Scottsdale', 'The city&rsquo;s railroad park runs its train through the lights nightly to December 30, except Christmas Eve and Christmas Day.'),
        'williams': (TP + 'polar-express-train-ride-williams', 'THE POLAR EXPRESS Train Ride', 'Williams', 'Grand Canyon Railway&rsquo;s evening trains from the Williams depot, into January.'),
        'clarkdale': (TP + 'magical-christmas-journey-clarkdale', 'The Christmas Journey at Verde Canyon Railroad', 'Clarkdale', 'An after-dark ride to a North Pole village, with Santa aboard for the trip back; select nights to December 24.'),
        'cottonwood': (TP + 'holiday-hoedown-christmas-train-cottonwood', 'Holiday Hoedown Christmas Train', 'Cottonwood', 'Blazin&rsquo; M Ranch&rsquo;s evening train and show, 22 nights to December 30.'),
        'yuma': (TP + 'christmas-at-the-crossing-yuma', 'Christmas at the Crossing', 'Yuma', 'A small holiday train in the Kid Zone of the riverside state historic park in Yuma, December 18 and 19.')}
def trains(ti, keys, lede):
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede, rows=[('Dates on its page',) + RIDE[k][0:4] for k in keys])]

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
def auto_calm(E):
    sens = [e for e in E if re.search(r'sensory|sensitive|autism', e['n'] + ' ' + ' '.join(e['body']), re.I)]
    lib = [e for e in E if re.search(r'librar|storytime|story time', e['n'], re.I) and e not in sens]
    out = []
    if sens: out.append(('Sensory friendly', [(e['slug'], 'the host plans it for kids who need a calmer visit.') for e in sens[:3]]))
    if lib: out.append(('Small and short', [(e['slug'], 'a library or storytime hour, short and small.') for e in lib[:3]]))
    return out
