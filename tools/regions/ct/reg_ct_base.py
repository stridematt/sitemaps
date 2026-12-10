"""Shared settings for the Connecticut guides (Dec 10 2026, state autopilot, one pass; docs/connecticut-regions.md).
Connecticut is on Eastern time (America/New_York, -05:00 in December). The Hartford city guide already exists and takes its
suburbs as cards (flagship_cards.py)."""
import os, re, html as _H
CT = dict(st='CT', state_name='Connecticut', state_hub='/connecticut-events/best-christmas-activities', folder='connecticut-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-connecticut', 'Connecticut Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/connecticut-events/{}/best-christmas-activities'
STATE = '/connecticut-events/best-christmas-activities'
HARTFORD = G.format('hartford')
NAMES = {'fairfield-county': 'Stamford and Fairfield County', 'new-haven-shoreline': 'New Haven and the Shoreline'}
NEAR = {'fairfield-county': ['new-haven-shoreline'], 'new-haven-shoreline': ['fairfield-county']}

def nb(key):
    return [(G.format(x), NAMES[x]) for x in NEAR[key]] + [(HARTFORD, 'Hartford'), (STATE, 'Connecticut')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/connecticut/'
TRAIN_LINKS = [('/blog/christmas-train-ride-connecticut', 'Connecticut Christmas train rides'),
               (TP + 'north-pole-express-essex', 'North Pole Express, Essex'),
               (TP + 'santa-trains-danbury', 'Santa Trains, Danbury'),
               (TP + 'next-stop-santa-east-haven', 'Next Stop, Santa, East Haven'),
               (TP + 'santa-express-thomaston', 'Santa Express, Thomaston')]
TR_X = 'Our <a href="/blog/christmas-train-ride-connecticut">Connecticut Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# The ride pages carry the dates, prices and seats (tools/trains/trains.json, each checked on its railroad's page in early
# December 2026), so the rows only point at them.
RIDE = {'essex': (TP + 'north-pole-express-essex', 'North Pole Express', 'Essex', 'Essex Steam Train&rsquo;s pajama ride with Santa on board, Tuesday to Sunday through December 20, then December 22 and 23.'),
        'danbury': (TP + 'santa-trains-danbury', 'Santa Trains: The First Gift Express', 'Danbury', 'The Danbury Railway Museum&rsquo;s short Santa ride and railyard visit, December weekends and December 21.'),
        'trolley': (TP + 'next-stop-santa-east-haven', 'Next Stop, Santa', 'East Haven', 'A heated trolley to Santa at the Shore Line Trolley Museum, December weekends through December 20.'),
        'thomaston': (TP + 'santa-express-thomaston', 'Santa Express', 'Thomaston', 'The Railroad Museum of New England&rsquo;s Santa train on the Naugatuck line, December weekends and December 23.'),
        'northern': (TP + 'northern-lights-limited-thomaston', 'Northern Lights Limited', 'Thomaston', 'The same railroad&rsquo;s evening ride past lit displays, through December 23.'),
        'tunnel': (TP + 'winterfest-and-the-tunnel-of-lights-east-windsor', 'Winterfest and the Tunnel of Lights', 'East Windsor', 'Trolley rides through a lit tunnel at the Connecticut Trolley Museum, weekends and December 26 to 30.')}
def trains(ti, keys, lede):
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede, rows=[('Dates on its page',) + RIDE[k][0:4] for k in keys])]

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
def auto_calm(E):
    sens = [e for e in E if re.search(r'sensory|sensitive|autism|inclusive', e['n'] + ' ' + ' '.join(e['body']), re.I)]
    lib = [e for e in E if re.search(r'librar|storytime|story time', e['n'], re.I) and e not in sens]
    out = []
    if sens: out.append(('Sensory friendly', [(e['slug'], 'the host plans it for kids who need a calmer visit.') for e in sens[:3]]))
    if lib: out.append(('Small and short', [(e['slug'], 'a library or storytime hour, short and small.') for e in lib[:3]]))
    return out
