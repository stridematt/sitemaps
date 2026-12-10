"""Shared settings for the Oklahoma guides (Dec 10 2026, state autopilot, one pass; docs/oklahoma-regions.md).
Oklahoma is on Central Time (America/Chicago)."""
import os, re, html as _H
OK = dict(st='OK', state_name='Oklahoma', state_hub='/oklahoma-events/best-christmas-activities', folder='oklahoma-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-oklahoma', 'Oklahoma Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/oklahoma-events/{}/best-christmas-activities'
OKC, TUL = G.format('oklahoma-city'), G.format('tulsa')
STATE = '/oklahoma-events/best-christmas-activities'

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/oklahoma/'
TRAIN_LINKS = [('/blog/christmas-train-ride-oklahoma', 'Oklahoma Christmas train rides'),
               (TP + 'polar-express-train-ride-oklahoma-city', 'The Polar Express, Oklahoma City'),
               (TP + 'depot-green-christmas-train-muskogee', 'Depot Green Christmas Train, Muskogee'),
               (TP + 'santa-express-train-yukon', 'Santa Express, Yukon')]
TR_X = 'Our <a href="/blog/christmas-train-ride-oklahoma">Oklahoma Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# The ride pages carry the dates, prices and seats (tools/trains/trains.json, checked on each railroad's page), so the rows
# only point at them.
RIDE = {'okc': (TP + 'polar-express-train-ride-oklahoma-city', 'THE POLAR EXPRESS Train Ride', 'Oklahoma City', 'The Oklahoma Railway Museum&rsquo;s evening and weekend trains from its Grand Boulevard depot.'),
        'muskogee': (TP + 'depot-green-christmas-train-muskogee', 'Depot Green Christmas Train', 'Muskogee', 'An eight-minute loop of the lit Depot Green downtown, $2 a person, Friday to Sunday evenings.'),
        'yukon': (TP + 'santa-express-train-yukon', 'Santa Express at Christmas in the Park', 'Yukon', 'A $5 train through Yukon&rsquo;s lights in Chisholm Trail Park, nightly from 6 pm, weather permitting.')}
def trains(ti, keys, lede):
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede, rows=[('Dates on its page',) + RIDE[k][0:4] for k in keys])]

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
def auto_calm(E):
    lib = [e for e in E if re.search(r'librar', e['venue'] + ' ' + e['host'][0], re.I)]
    return [('Small and short', [(e['slug'], 'a library hour, short and small.') for e in lib[:3]])] if lib else []
