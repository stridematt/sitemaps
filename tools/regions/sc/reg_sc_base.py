"""Shared settings for the South Carolina guides (Dec 10 2026, state autopilot, one pass; docs/south-carolina-regions.md).
South Carolina is on Eastern time (America/New_York, -05:00 in December)."""
import os, re, html as _H
SC = dict(st='SC', state_name='South Carolina', state_hub='/south-carolina-events/best-christmas-activities', folder='south-carolina-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-south-carolina', 'South Carolina Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/south-carolina-events/{}/best-christmas-activities'
STATE = '/south-carolina-events/best-christmas-activities'
NAMES = {'lowcountry': 'Charleston and the Lowcountry', 'grand-strand': 'Myrtle Beach and the Grand Strand', 'midlands': 'Columbia and the Midlands'}
NEAR = {'lowcountry': ['grand-strand', 'midlands'], 'grand-strand': ['lowcountry', 'midlands'], 'midlands': ['lowcountry', 'grand-strand']}

def nb(key):
    return [(G.format(x), NAMES[x]) for x in NEAR[key]] + [(STATE, 'South Carolina')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/south-carolina/'
TRAIN_LINKS = [('/blog/christmas-train-ride-south-carolina', 'South Carolina Christmas train rides'),
               (TP + 'santas-north-pole-express-winnsboro', 'Santa&rsquo;s North Pole Express, Winnsboro'),
               (TP + 'santas-twilight-express-winnsboro', 'Santa&rsquo;s Twilight Express, Winnsboro'),
               (TP + 'santa-express-train-ride-north-myrtle-beach', 'Santa Express, North Myrtle Beach')]
TR_X = 'Our <a href="/blog/christmas-train-ride-south-carolina">South Carolina Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# The ride pages carry the dates, prices and seats (tools/trains/trains.json, each checked on its railroad's page in early
# December 2026), so the rows only point at them.
RIDE = {'npe': (TP + 'santas-north-pole-express-winnsboro', 'Santa&rsquo;s North Pole Express', 'Winnsboro', 'The South Carolina Railroad Museum&rsquo;s daytime Santa train, December 12 and 19; coach or dining car.'),
        'twi': (TP + 'santas-twilight-express-winnsboro', 'Santa&rsquo;s Twilight Express', 'Winnsboro', 'The same museum&rsquo;s evening ride, Fridays and Saturdays December 11, 12, 18 and 19.'),
        'nmb': (TP + 'santa-express-train-ride-north-myrtle-beach', 'Santa Express Train Ride', 'North Myrtle Beach', 'A small train at the city&rsquo;s Santa&rsquo;s Village beside the Great Christmas Light Show, most nights to December 30; $3 a rider.')}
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
