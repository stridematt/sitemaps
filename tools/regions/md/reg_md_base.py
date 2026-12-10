"""Shared settings for the Maryland guides (Dec 10 2026, state autopilot, one pass; docs/maryland-regions.md).
Maryland only: the Baltimore city guide already exists and takes its closest suburbs as cards (flagship_cards.py)."""
import os, re, html as _H
MD = dict(st='MD', state_name='Maryland', state_hub='/maryland-events/best-christmas-activities', folder='maryland-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-maryland', 'Maryland Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/maryland-events/{}/best-christmas-activities'
STATE = '/maryland-events/best-christmas-activities'
BALTIMORE = G.format('baltimore')
GUIDES = [('dc-suburbs', 'Bethesda, Rockville and the DC Suburbs'), ('annapolis-columbia', 'Annapolis, Columbia and Central Maryland')]
NAMES = dict(GUIDES)
NEAR = {'dc-suburbs': [BALTIMORE, 'annapolis-columbia'], 'annapolis-columbia': [BALTIMORE, 'dc-suburbs']}

def nb(key):
    return [(x, 'Baltimore') if x.startswith('/') else (G.format(x), NAMES[x]) for x in NEAR[key]] + [(STATE, 'Maryland')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TR = '/christmas-train-rides/maryland/'
TRAIN_LINKS = [('/blog/christmas-train-ride-maryland', 'Maryland Christmas train rides'),
               (TR + 'polar-express-train-ride-baltimore', 'The Polar Express, Baltimore'),
               (TR + 'polar-express-train-ride-cumberland', 'The Polar Express, Cumberland'),
               (TR + 'santa-trains-walkersville', 'Santa Trains, Walkersville'),
               (TR + 'holly-trolleyfest-colesville', 'Holly TrolleyFest, Colesville')]
TR_X = 'Our <a href="/blog/christmas-train-ride-maryland">Maryland Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# The ride pages carry the dates, prices and seat counts (tools/trains/trains.json), so the rows only point at them.
TRAIN_ROWS = {'baltimore': (TR + 'polar-express-train-ride-baltimore', 'THE POLAR EXPRESS Train Ride', 'Baltimore', 'At the B&amp;O Railroad Museum, through December 22.'),
              'cumberland': (TR + 'polar-express-train-ride-cumberland', 'THE POLAR EXPRESS Train Ride', 'Cumberland', 'Western Maryland Scenic Railroad, through December 24.'),
              'walkersville': (TR + 'santa-trains-walkersville', 'Santa Trains', 'Walkersville', 'Walkersville Southern Railroad, just north of Frederick, through December 24.'),
              'walkersville-lights': (TR + 'christmas-lights-train-walkersville', 'Christmas Lights Train', 'Walkersville', 'The evening ride on the same line, through December 18.'),
              'trolley': (TR + 'holly-trolleyfest-colesville', 'Holly TrolleyFest', 'Colesville', 'Streetcar rides at the National Capital Trolley Museum, through December 23.'),
              'ellicott': (TR + 'holiday-train-garden-ellicott-city', 'Holiday Train Garden', 'Ellicott City', 'A model railroad at the B&amp;O Ellicott City Station Museum, into January.')}
def trains(rows, lede, ti='Christmas trains in Maryland'):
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
