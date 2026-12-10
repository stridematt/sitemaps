"""Shared settings for the Kansas guides (Dec 10 2026, state autopilot; docs/kansas-regions.md). Kansas is on Central time
(America/Chicago, -06:00 in December) except a few western counties, none of which have a card."""
import os, re, html as _H
KS = dict(st='KS', state_name='Kansas', state_hub='/kansas-events/best-christmas-activities', folder='kansas-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-kansas', 'Kansas Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/kansas-events/{}/best-christmas-activities'
STATE = '/kansas-events/best-christmas-activities'
CITY = [('wichita', 'Wichita'), ('topeka', 'Topeka')]
REGIONS = [('johnson-county', 'Overland Park and Johnson County')]
NAMES = dict(CITY + REGIONS)

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TR = '/christmas-train-rides/kansas/'
TRAIN_LINKS = [('/blog/christmas-train-ride-kansas', 'Kansas Christmas train rides'),
               (TR + 'cowtown-santa-express-abilene', 'The Cowtown Santa Express, Abilene'),
               (TR + 'watsons-christmas-express-wichita', 'Watson&rsquo;s Christmas Express, Wichita')]
TR_X = 'Our <a href="/blog/christmas-train-ride-kansas">Kansas Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# the ride pages carry the dates, prices and seats (tools/trains/trains.json, each checked on its railroad's page in early December)
TRAIN_ROWS = {'abilene': (TR + 'cowtown-santa-express-abilene', 'The Cowtown Santa Express', 'Abilene', 'Abilene and Smoky Valley Railroad, weekends to December 20 and nightly December 21 to 23.'),
              'watson': (TR + 'watsons-christmas-express-wichita', 'Watson&rsquo;s Christmas Express', 'Wichita', 'A small park train in Wichita, weekends to December 20.'),
              'kcmo': ('/christmas-train-rides/missouri/mini-holiday-express-kansas-city', 'Mini Holiday Express', 'Kansas City, Missouri', 'A small train inside Holiday Reflections at Union Station.')}
def trains(ti, rows, lede):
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
