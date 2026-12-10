"""Shared settings for the Missouri guides (Dec 9 2026, state autopilot; docs/missouri-regions.md)."""
import os, re, html as _H
MO = dict(st='MO', state_name='Missouri', state_hub='/missouri-events/best-christmas-activities', folder='missouri-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-missouri', 'Missouri Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/missouri-events/{}/best-christmas-activities'
STATE = '/missouri-events/best-christmas-activities'
CITY = [('kansas-city', 'Kansas City'), ('st-louis', 'St. Louis'), ('springfield', 'Springfield')]
REGIONS = [('kansas-city-suburbs', 'the Kansas City Suburbs')]
NAMES = dict(CITY + REGIONS)

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TR = '/christmas-train-rides/missouri/'
TRAIN_LINKS = [('/blog/christmas-train-ride-missouri', 'Missouri Christmas train rides'),
               (TR + 'polar-express-train-ride-branson', 'The Polar Express, Branson'),
               (TR + 'polar-express-train-ride-st-louis', 'The Polar Express, St. Louis'),
               (TR + 'monett-holiday-express', 'Monett Holiday Express'),
               (TR + 'mini-holiday-express-kansas-city', 'Mini Holiday Express, Kansas City')]
TR_X = 'Our <a href="/blog/christmas-train-ride-missouri">Missouri Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_ROWS = {'branson': (TR + 'polar-express-train-ride-branson', 'THE POLAR EXPRESS Train Ride', 'Branson', 'Branson Scenic Railway, from the depot downtown.'),
              'stl': (TR + 'polar-express-train-ride-st-louis', 'THE POLAR EXPRESS Train Ride', 'St. Louis', 'From St. Louis Union Station.'),
              'monett': (TR + 'monett-holiday-express', 'Monett Holiday Express', 'Monett', 'Arkansas &amp; Missouri Railroad, east of Joplin, on Sunday, December 20.'),
              'kc': (TR + 'mini-holiday-express-kansas-city', 'Mini Holiday Express', 'Kansas City', 'A small train inside Holiday Reflections at Union Station.'),
              'jackson': (TR + 'santa-express-jackson', 'Santa Express', 'Jackson', 'St. Louis Iron Mountain &amp; Southern Railway; sold out for 2026 when we checked.')}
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
