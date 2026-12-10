"""Shared settings for the Louisiana guides (Dec 10 2026, state autopilot, one pass; docs/louisiana-regions.md).
Louisiana is on Central time (America/Chicago, -06:00 in December). The New Orleans, Baton Rouge and Shreveport city guides
already exist; New Orleans and Shreveport take their closest suburbs as cards (flagship_cards.py)."""
import os, re, html as _H
LA = dict(st='LA', state_name='Louisiana', state_hub='/louisiana-events/best-christmas-activities', folder='louisiana-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-louisiana', 'Louisiana Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/louisiana-events/{}/best-christmas-activities'
STATE = '/louisiana-events/best-christmas-activities'
CITY = {'new-orleans': 'New Orleans', 'baton-rouge': 'Baton Rouge', 'shreveport': 'Shreveport'}
NAMES = {'northshore': 'Mandeville and the Northshore', 'acadiana': 'Lafayette and Acadiana', 'north-louisiana': 'Monroe, Ruston and Minden'}
NEAR = {'northshore': ['new-orleans', 'baton-rouge', 'acadiana'], 'acadiana': ['baton-rouge', 'new-orleans', 'northshore'],
        'north-louisiana': ['shreveport', 'baton-rouge', 'acadiana']}

def nb(key):
    return [(G.format(x), CITY.get(x) or NAMES[x]) for x in NEAR[key]] + [(STATE, 'Louisiana')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/louisiana/'
TRAIN_LINKS = [('/blog/christmas-train-ride-louisiana', 'Louisiana Christmas train rides'),
               (TP + 'polar-express-train-ride-new-orleans', 'The Polar Express, New Orleans'),
               (TP + 'celebration-in-the-oaks-new-orleans', 'Celebration in the Oaks train, New Orleans')]
TR_X = 'Our <a href="/blog/christmas-train-ride-louisiana">Louisiana Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# The ride pages carry the dates, prices and seats (tools/trains/trains.json), so the rows only point at them.
RIDE = {'pe': (TP + 'polar-express-train-ride-new-orleans', 'THE POLAR EXPRESS Train Ride', 'New Orleans', 'From the Union Passenger Terminal downtown; dates and prices on its page.'),
        'oaks': (TP + 'celebration-in-the-oaks-new-orleans', 'Celebration in the Oaks train', 'New Orleans', 'The City Park miniature train through the lights, with a walking tour ticket.')}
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
