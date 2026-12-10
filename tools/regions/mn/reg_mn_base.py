"""Shared settings for the Minnesota guides (Dec 10 2026, state autopilot, one pass; docs/minnesota-regions.md).
Minnesota is on Central Time (America/Chicago, -06:00 in December)."""
import os, re, html as _H
MN = dict(st='MN', state_name='Minnesota', state_hub='/minnesota-events/best-christmas-activities', folder='minnesota-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-minnesota', 'Minnesota Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/minnesota-events/{}/best-christmas-activities'
MPLS, STP = G.format('minneapolis'), G.format('saint-paul')
STATE = '/minnesota-events/best-christmas-activities'
NAMES = {'west-metro': 'Minnetonka, Chaska and the West Metro', 'south-metro': 'Eagan, Bloomington and the South Metro'}
CITY = {MPLS: 'Minneapolis', STP: 'Saint Paul'}
NEAR = {'west-metro': [MPLS, 'south-metro', STP],
        'south-metro': [STP, MPLS, 'west-metro']}

def nb(key):
    out = [(x, CITY[x]) if x.startswith('/') else (G.format(x), NAMES[x]) for x in NEAR[key]]
    return out + [(STATE, 'Minnesota')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/minnesota/'
TRAIN_LINKS = [('/blog/christmas-train-ride-minnesota', 'Minnesota Christmas train rides'),
               (TP + 'santas-train-shop-st-paul', 'Santa&rsquo;s Train Shop, St. Paul'),
               (TP + 'night-trains-st-paul', 'Night Trains, St. Paul'),
               (TP + 'christmas-city-express-duluth', 'Christmas City Express, Duluth')]
TR_X = 'Our <a href="/blog/christmas-train-ride-minnesota">Minnesota Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# The ride pages carry the dates, prices and seats (tools/trains/trains.json, each checked on its operator's page
# December 2 to 9, 2026), so the rows only point at them.
RIDE = {'trainshop': (TP + 'santas-train-shop-st-paul', 'Santa&rsquo;s Train Shop', 'St. Paul', 'Caboose rides and Santa aboard the North Pole Mail Train at the Jackson Street Roundhouse, December 12 and 13 and 19 and 20.'),
        'nighttrains': (TP + 'night-trains-st-paul', 'Night Trains', 'St. Paul', 'The Twin City Model Railroad Museum dims its lights over glowing model towns on Saturday evenings and a few bonus nights around Christmas.'),
        'cce': (TP + 'christmas-city-express-duluth', 'Christmas City Express', 'Duluth', 'A storybook show in the Duluth Depot, then a 30-minute ride to the Lake Superior shore, December 11 to 13 and 18 to 20.')}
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
