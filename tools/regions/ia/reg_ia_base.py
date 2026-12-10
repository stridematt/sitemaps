"""Shared settings for the Iowa guides (Dec 10 2026, state autopilot, one pass; docs/iowa-regions.md).
Iowa is on Central Time (America/Chicago, -06:00 in December)."""
import os, re, html as _H
IA = dict(st='IA', state_name='Iowa', state_hub='/iowa-events/best-christmas-activities', folder='iowa-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-iowa', 'Iowa Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/iowa-events/{}/best-christmas-activities'
DSM = G.format('des-moines')
OMAHA = '/nebraska-events/omaha/best-christmas-activities'
STATE = '/iowa-events/best-christmas-activities'
NAMES = {'quad-cities': 'Davenport and the Quad Cities', 'cedar-rapids-iowa-city': 'Cedar Rapids and Iowa City'}
NEAR = {'quad-cities': ['cedar-rapids-iowa-city', DSM],
        'cedar-rapids-iowa-city': ['quad-cities', DSM]}

def nb(key):
    out = [(x, 'Des Moines') if x == DSM else (G.format(x), NAMES[x]) for x in NEAR[key]]
    return out + [(STATE, 'Iowa')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/iowa/'
TRAIN_LINKS = [('/blog/christmas-train-ride-iowa', 'Iowa Christmas train rides'),
               (TP + 'santa-express-boone', 'Santa Express, Boone'),
               (TP + 'north-pole-express-mount-pleasant', 'North Pole Express, Mount Pleasant'),
               (TP + 'hawarden-holiday-express', 'Hawarden Holiday Express')]
TR_X = 'Our <a href="/blog/christmas-train-ride-iowa">Iowa Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# From tools/trains/trains.json (each ride checked on its railroad's own page earlier in December 2026); the ride pages carry
# the live dates and seats, so each row points there.
RIDE = {'boone': ('Dec 11 to 20', TP + 'santa-express-boone', 'Santa Express', 'Boone', 'Boone &amp; Scenic Valley Railroad, about 45 minutes north of Des Moines; Classic Coach $29.68, First Class $59.36.'),
        'mtpleasant': ('Dec 12, 13, 19, 20', TP + 'north-pole-express-mount-pleasant', 'North Pole Express', 'Mount Pleasant', 'Midwest Central Railroad in southeast Iowa; from $35, reservations required, all sales final.'),
        'hawarden': ('Dec 5 and 6', TP + 'hawarden-holiday-express', 'Hawarden Holiday Express', 'Hawarden', 'Hawarden Area Arts Council in northwest Iowa; its two December days are over for 2026.')}
def trains(near, lede, gone=()):
    out = [dict(k='near', who='Still running', ti='Santa trains with seats', lede=lede, rows=[RIDE[x] for x in near])]
    if gone: out.append(dict(k='gone', who='Over for 2026', ti='Already run this year', lede='Worth knowing for next December.', rows=[RIDE[x] for x in gone]))
    return out

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
def auto_calm(E):
    sens = [e for e in E if re.search(r'sensory|autism|special needs', e['n'] + ' ' + ' '.join(e['body']), re.I)]
    lib = [e for e in E if re.search(r'librar|storytime|story time|branch', e['n'] + ' ' + e['venue'], re.I) and e not in sens]
    out = []
    if sens: out.append(('Sensory friendly', [(e['slug'], 'the host plans it for kids who need a calmer visit.') for e in sens[:3]]))
    if lib: out.append(('Small and short', [(e['slug'], 'a library hour, short and small.') for e in lib[:3]]))
    return out
