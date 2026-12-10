"""Shared settings for the Ohio guides (Dec 10 2026, state autopilot, one pass; docs/ohio-regions.md)."""
import os, re, html as _H
OH = dict(st='OH', state_name='Ohio', state_hub='/ohio-events/best-christmas-activities', folder='ohio-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-ohio', 'Ohio Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/ohio-events/{}/best-christmas-activities'
COLUMBUS, CINCINNATI, CLEVELAND, AKRON = G.format('columbus'), G.format('cincinnati'), G.format('cleveland'), G.format('akron')
STATE = '/ohio-events/best-christmas-activities'
# Ohio pass 2 (Dec 10 2026): the Dayton and Toledo region guides
DAYTON, TOLEDO = G.format('dayton'), G.format('toledo')
CITY = {COLUMBUS: 'Columbus', CINCINNATI: 'Cincinnati', CLEVELAND: 'Cleveland', AKRON: 'Akron'}

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/ohio/'
TRAIN_LINKS = [('/blog/christmas-train-ride-ohio', 'Ohio Christmas train rides'),
               (TP + 'north-pole-express-findlay', 'North Pole Express, Findlay'),
               (TP + 'north-pole-express-lebanon', 'North Pole Express, Lebanon'),
               (TP + 'polar-express-train-ride-dennison', 'The Polar Express, Dennison'),
               (TP + 'santa-train-nelsonville', 'Santa Train, Nelsonville')]
TR_X = 'Our <a href="/blog/christmas-train-ride-ohio">Ohio Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# From tools/trains/trains.json (each ride checked on its railroad's own page earlier in December 2026); the ride pages carry
# the live dates and seats, so each row points there.
RIDE = {'findlay': ('Weekends', TP + 'north-pole-express-findlay', 'North Pole Express', 'Findlay', 'Northwest Ohio Railroad Preservation&rsquo;s small-gauge rides; $5 admission for adults, $3 for kids 12 and under, rides extra.'),
        'bellevue': ('Dec 12 and 13', TP + 'holiday-train-bellevue', 'Holiday Train', 'Bellevue', 'At the Mad River and NKP Railroad Museum, from $7; every rider needs a ticket, babies too.'),
        'lebanon': ('To Dec 23', TP + 'north-pole-express-lebanon', 'North Pole Express', 'Lebanon', 'Lebanon Mason Monroe Railroad; coach from $45 for adults and $40 for kids.'),
        'dennison': ('Dec 10 to 13', TP + 'polar-express-train-ride-dennison', 'THE POLAR EXPRESS Train Ride', 'Dennison', 'Its last weekend; coach from $55 plus a $4 ticket fee.'),
        'nelsonville': ('Weekends', TP + 'santa-train-nelsonville', 'Santa Train', 'Nelsonville', 'Hocking Valley Scenic Railway; adults $26, kids 3 to 12 $21.'),
        'mtperry': ('Weekends to Dec 20', TP + 'santa-train-mount-perry', 'Santa Train', 'Mount Perry', 'Zanesville and Western; adults $10, youth $7, less with a toy or food donation.'),
        'orrville': ('To Dec 19', TP + 'riding-with-santa-orrville', 'Riding with Santa', 'Orrville', 'Orrville Railroad Heritage Society, from $30.'),
        'wellington': ('Dec 12 and 13', TP + 'santa-train-wellington', 'Santa Train', 'Wellington', 'Lorain and West Virginia Railway; adults $25.70, kids $18.92.')}
def trains(near, lede):
    return [dict(k='near', who='Still running', ti='Santa trains with seats', lede=lede, rows=[RIDE[x] for x in near])]

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
def auto_calm(E):
    sens = [e for e in E if re.search(r'sensory|autism', e['n'] + ' ' + ' '.join(e['body']), re.I)]
    lib = [e for e in E if re.search(r'librar|storytime|story time', e['n'] + ' ' + e['venue'], re.I) and e not in sens]
    out = []
    if sens: out.append(('Sensory friendly', [(e['slug'], 'the host plans it for kids who need a calmer visit.') for e in sens[:3]]))
    if lib: out.append(('Small and short', [(e['slug'], 'a library hour, short and small.') for e in lib[:3]]))
    return out
