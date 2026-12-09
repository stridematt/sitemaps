"""Shared settings for the Massachusetts guides (Dec 9 2026, state autopilot; docs/massachusetts-regions.md)."""
import os, re, html as _H
MA = dict(st='MA', state_name='Massachusetts', state_hub='/massachusetts-events/best-christmas-activities', folder='massachusetts-events',
          tz='America/New_York', off='-05:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-massachusetts', 'Massachusetts Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/massachusetts-events/{}/best-christmas-activities'
BOSTON = G.format('boston')
GUIDES = [('north-shore', 'Salem and the North Shore'), ('merrimack-valley', 'Lowell and the Merrimack Valley'), ('metrowest', 'MetroWest'),
          ('south-shore', 'Quincy and the South Shore'), ('southeastern-massachusetts', 'Southeastern Massachusetts')]
STATE = '/massachusetts-events/best-christmas-activities'

def nb(skip):
    out = [(BOSTON, 'Boston')] + [(G.format(k), n) for k, n in GUIDES if k != skip]
    return out + [(STATE, 'Massachusetts')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TRAIN_LINKS = [('/blog/christmas-train-ride-massachusetts', 'Massachusetts Christmas train rides'), ('/christmas-train-rides/massachusetts/edavilles-winter-wonderland-carver', 'Edaville, Carver'),
               ('/christmas-train-rides/massachusetts/polar-express-train-ride-buzzards-bay', 'The Polar Express, Buzzards Bay'), ('/christmas-train-rides/massachusetts/tinseliner-adams', 'The Tinseliner, Adams')]
TRAINS_ALL = dict(k='near', who='Still running', ti='Santa trains in Massachusetts', lede='Two on the coast south of Boston and one in the Berkshires.',
                  rows=[('to Dec 27', '/christmas-train-rides/massachusetts/edavilles-winter-wonderland-carver', 'Edaville&rsquo;s Winter Wonderland', 'Carver', 'Weekends; unlimited Holiday Express rides with a $38.15 ticket.'),
                        ('to Dec 23', '/christmas-train-rides/massachusetts/polar-express-train-ride-buzzards-bay', 'THE POLAR EXPRESS Train Ride', 'Buzzards Bay', 'Cape Cod Central Railroad; matinee and evening trains.'),
                        ('to Dec 19', '/christmas-train-rides/massachusetts/tinseliner-adams', 'The Tinseliner', 'Adams', 'Berkshire Scenic Railway Museum; Santa on board, December 13 and 19.')])
TR_X = 'Our <a href="/blog/christmas-train-ride-massachusetts">Massachusetts Christmas train rides guide</a> lists every ride in the state.'
