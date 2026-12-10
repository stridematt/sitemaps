"""Shared settings for the Pennsylvania guides (Dec 9 2026, state autopilot, pass 1 the east; docs/pennsylvania-regions.md).
The state guide comes in pass 2; until then the state link is the Pennsylvania events page, /christmas-events/pennsylvania."""
import os, re, html as _H
PA = dict(st='PA', state_name='Pennsylvania', state_hub='/christmas-events/pennsylvania', folder='pennsylvania-events',
          tz='America/New_York', off='-05:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-pennsylvania', 'Pennsylvania Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/pennsylvania-events/{}/best-christmas-activities'
STATE = '/christmas-events/pennsylvania'
CITY = [('philadelphia', 'Philadelphia'), ('lancaster', 'Lancaster'), ('pittsburgh', 'Pittsburgh')]
REGIONS = [('philadelphia-suburbs', 'Philadelphia Suburbs'), ('lehigh-valley', 'Allentown and the Lehigh Valley')]
NAMES = dict(CITY + REGIONS)
NEAR = {'philadelphia-suburbs': ['philadelphia', 'lehigh-valley', 'lancaster'],
        'lehigh-valley': ['philadelphia-suburbs', 'philadelphia', 'lancaster']}

def nb(key):
    return [(G.format(x), NAMES[x]) for x in NEAR[key]] + [(STATE, 'Pennsylvania')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TR = '/christmas-train-rides/pennsylvania/'
TRAIN_LINKS = [('/blog/christmas-train-ride-pennsylvania', 'Pennsylvania Christmas train rides'),
               (TR + 'santas-north-pole-express-through-bucks-county-new-hope', 'Santa&rsquo;s North Pole Express, New Hope'),
               (TR + 'santas-polar-bear-express-boyertown', 'Santa&rsquo;s Polar Bear Express, Boyertown'),
               (TR + 'santa-claus-specials-jim-thorpe', 'Santa Claus Specials, Jim Thorpe'),
               (TR + 'christmas-trains-strasburg', 'Christmas trains, Strasburg')]
TR_X = 'Our <a href="/blog/christmas-train-ride-pennsylvania">Pennsylvania Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_ROWS = {'newhope': (TR + 'santas-north-pole-express-through-bucks-county-new-hope', 'Santa&rsquo;s North Pole Express', 'New Hope', 'From the 1891 station in town to Lahaska and back.'),
              'westchester': (TR + 'santas-express-west-chester', 'Santa&rsquo;s Express', 'West Chester', 'Sold out for 2026 when we checked on December 9.'),
              'boyertown': (TR + 'santas-polar-bear-express-boyertown', 'Santa&rsquo;s Polar Bear Express', 'Boyertown', 'The Colebrookdale Railroad&rsquo;s own Santa ride.'),
              'jimthorpe': (TR + 'santa-claus-specials-jim-thorpe', 'Santa Claus Specials', 'Jim Thorpe', 'Lehigh Gorge Scenic Railway, 80 minutes.'),
              'kutztown': (TR + 'santa-trains-kutztown', 'Santa Trains', 'Kutztown', 'Allentown and Auburn Railroad, from the Kutztown station.'),
              'kempton': (TR + 'santa-claus-express-kempton', 'Santa Claus Express', 'Kempton', 'Wanamaker, Kempton and Southern, one weekend.'),
              'strasburg': (TR + 'christmas-trains-strasburg', 'Christmas trains at Strasburg Rail Road', 'Strasburg', 'Three different 45 minute trains.')}
def trains(ti, rows, lede):
    # the ride pages carry the dates and prices, so the rows only point at them
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede, rows=[('Dates on its page', p, n, t, note) for p, n, t, note in rows])]

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still open after Christmas; the dates are on its card.') for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
def auto_calm(E):
    sens = [e for e in E if re.search(r'sensory|autism', e['n'] + ' ' + ' '.join(e['body']), re.I)]
    lib = [e for e in E if re.search(r'librar|storytime|story time|sing-along', e['n'], re.I) and e not in sens]
    out = []
    if sens: out.append(('Sensory friendly', [(e['slug'], 'the host plans it for kids who need a calmer visit.') for e in sens[:3]]))
    if lib: out.append(('Small and short', [(e['slug'], 'a library hour, short and small.') for e in lib[:3]]))
    return out
