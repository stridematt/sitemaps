"""Shared settings for the Oregon guides (Dec 9 2026, state autopilot, one pass; docs/oregon-regions.md)."""
import os, re, html as _H
OR = dict(st='OR', state_name='Oregon', state_hub='/oregon-events/best-christmas-activities', folder='oregon-events',
          tz='America/Los_Angeles', off='-08:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-oregon', 'Oregon Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/oregon-events/{}/best-christmas-activities'
PORTLAND = G.format('portland')
STATE = '/oregon-events/best-christmas-activities'
GUIDES = [('beaverton-hillsboro', 'Beaverton and Hillsboro'), ('salem', 'Salem and the Mid-Valley'), ('eugene', 'Eugene and Springfield')]
NAMES = dict(GUIDES)
# nearby guides for each region, nearest first; the state guide last
NEAR = {'beaverton-hillsboro': [PORTLAND, 'salem', 'eugene'], 'salem': [PORTLAND, 'beaverton-hillsboro', 'eugene'],
        'eugene': ['salem', PORTLAND, 'beaverton-hillsboro']}

def nb(key):
    out = [(x, 'Portland') if x == PORTLAND else (G.format(x), NAMES[x]) for x in NEAR[key]]
    return out + [(STATE, 'Oregon')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TRAIN_LINKS = [('/blog/christmas-train-ride-oregon', 'Oregon Christmas train rides'),
               ('/christmas-train-rides/oregon/holiday-express-portland', 'Holiday Express, Portland'),
               ('/christmas-train-rides/oregon/candy-cane-express-lebanon', 'Candy Cane Express, Lebanon'),
               ('/christmas-train-rides/oregon/polar-express-train-ride-hood-river', 'The Polar Express, Hood River'),
               ('/christmas-train-rides/oregon/candy-cane-express-garibaldi', 'Candy Cane Express, Garibaldi')]
TR_X = 'Our <a href="/blog/christmas-train-ride-oregon">Oregon Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_ROWS = {'holiday': ('/christmas-train-rides/oregon/holiday-express-portland', 'Holiday Express', 'Portland', 'Steam trains along the Willamette from the Oregon Rail Heritage Center.'),
              'lebanon': ('/christmas-train-rides/oregon/candy-cane-express-lebanon', 'Candy Cane Express', 'Lebanon', 'Santiam Excursion Trains, in the mid-valley.'),
              'grouchy': ('/christmas-train-rides/oregon/a-very-grouchy-christmas-ride-lebanon', 'A Very Grouchy Christmas Ride', 'Lebanon', 'The Santiam train with a grumpy green guest.'),
              'hood': ('/christmas-train-rides/oregon/polar-express-train-ride-hood-river', 'THE POLAR EXPRESS Train Ride', 'Hood River', 'Mount Hood Railroad, in the Columbia Gorge.'),
              'garibaldi': ('/christmas-train-rides/oregon/candy-cane-express-garibaldi', 'Candy Cane Express', 'Garibaldi', 'Oregon Coast Scenic Railroad, on Tillamook Bay.')}
def trains(rows, lede, ti='Santa trains in Oregon'):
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
