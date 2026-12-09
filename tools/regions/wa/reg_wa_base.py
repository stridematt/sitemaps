"""Shared settings for the Washington guides (Dec 9 2026, state autopilot, one pass; docs/washington-regions.md).
Washington State only: Washington, DC has its own city page (/christmas-events/washington-dc), and the -wa town pages of
Western Australia (Perth, Mandurah, Bunbury, place AU-WA) are not part of this state."""
import os, re, html as _H
WA = dict(st='WA', state_name='Washington', state_hub='/washington-events/best-christmas-activities', folder='washington-events',
          tz='America/Los_Angeles', off='-08:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-washington', 'Washington Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/washington-events/{}/best-christmas-activities'
SEATTLE, TACOMA = G.format('seattle'), G.format('tacoma')
STATE = '/washington-events/best-christmas-activities'
NAMES = {'eastside': 'Bellevue and the Eastside', 'north-sound': 'Everett and the North Sound', 'south-king-county': 'Kent and South King County',
         'southwest-washington': 'Vancouver and Southwest Washington', 'central-washington': 'Leavenworth and Central Washington',
         'eastern-washington': 'Spokane and Eastern Washington'}
NEAR = {'eastside': [SEATTLE, 'north-sound', 'south-king-county', TACOMA],
        'north-sound': [SEATTLE, 'eastside', TACOMA, 'south-king-county'],
        'south-king-county': [SEATTLE, TACOMA, 'eastside', 'north-sound'],
        'southwest-washington': [TACOMA, SEATTLE, 'central-washington'],
        'central-washington': [SEATTLE, 'eastern-washington', 'eastside'],
        'eastern-washington': ['central-washington', SEATTLE, 'eastside']}
CITY = {SEATTLE: 'Seattle', TACOMA: 'Tacoma'}

def nb(key):
    out = [(x, CITY[x]) if x.startswith('/') else (G.format(x), NAMES[x]) for x in NEAR[key]]
    return out + [(STATE, 'Washington')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/washington/'
TRAIN_LINKS = [('/blog/christmas-train-ride-washington', 'Washington Christmas train rides'),
               (TP + 'polar-express-train-ride-chehalis', 'The Polar Express, Chehalis'),
               (TP + 'steam-into-christmas-the-holiday-timber-train-elbe', 'Steam Into Christmas, Elbe'),
               (TP + 'santa-train-rides-reardan', 'Santa Train Rides, Reardan'),
               (TP + 'north-pole-limited-north-bend', 'North Pole Limited, North Bend')]
TR_X = 'Our <a href="/blog/christmas-train-ride-washington">Washington Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# From tools/trains/trains.json (each ride checked on its railroad's page, December 2 to 8, 2026)
RIDE = {'chehalis': ('to Dec 20', TP + 'polar-express-train-ride-chehalis', 'THE POLAR EXPRESS Train Ride', 'Chehalis', 'Chehalis-Centralia Railroad; single seats reappear on its calendar as riders cancel.'),
        'elbe': ('to Dec 23', TP + 'steam-into-christmas-the-holiday-timber-train-elbe', 'Steam Into Christmas', 'Elbe', 'Mt. Rainier Scenic Railroad; the later trains had seats on December 8.'),
        'reardan': ('Dec 12, 19', TP + 'santa-train-rides-reardan', 'Santa Train Rides', 'Reardan', 'Inland Northwest Rail Museum, west of Spokane; $25 with museum admission.'),
        'northbend': ('Sold out', TP + 'north-pole-limited-north-bend', 'North Pole Limited', 'North Bend', 'Northwest Railway Museum; fully booked for 2026.'),
        'snoqualmie': ('Sold out', TP + 'yuletide-express-snoqualmie', 'Yuletide Express', 'Snoqualmie', 'Northwest Railway Museum; fully booked for 2026.'),
        'yacolt': ('Sold out', TP + 'christmas-santa-train-yacolt', 'Christmas Santa Train', 'Yacolt', 'Chelatchie Prairie Railroad; every remaining train sold out.')}
def trains(near, gone, lede_near, lede_gone='Booked up for 2026; worth knowing for next year.'):
    out = []
    if near: out.append(dict(k='near', who='Still running', ti='Santa trains with seats', lede=lede_near, rows=[RIDE[x] for x in near]))
    if gone: out.append(dict(k='gone', who='Sold out for 2026', ti='Sold out this year', lede=lede_gone, rows=[RIDE[x] for x in gone]))
    return out

# Dec 9 2026: the week-after-Christmas and calm lists, from the cards themselves (dates and wording on each card)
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
