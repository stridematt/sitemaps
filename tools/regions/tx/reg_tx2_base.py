"""Shared settings for the Texas guides built in the finish (Dec 10 2026, state autopilot: the Houston suburbs, the Austin
suburbs, New Braunfels and the Hill Country, Waco and Central Texas, and the state guide; docs/texas-regions.md). Pass 1's
region files keep reg_tx_base.py unchanged, so their built pages do not move."""
from reg_tx_base import TX as _TX, G, cid_for, EVE, TR_X, auto_break, auto_calm
STATE = '/texas-events/best-christmas-activities'
TX = dict(_TX, state_hub=STATE, checked='2026-12-10', today='2026-12-10')
CITY = {k: G.format(k) for k in ('houston', 'austin', 'san-antonio', 'dallas', 'fort-worth', 'plano', 'corpus-christi', 'el-paso')}
CNAME = {'houston': 'Houston', 'austin': 'Austin', 'san-antonio': 'San Antonio', 'dallas': 'Dallas', 'fort-worth': 'Fort Worth', 'plano': 'Plano',
         'corpus-christi': 'Corpus Christi', 'el-paso': 'El Paso'}
NAMES = {'woodlands-katy': 'The Woodlands, Katy and Spring', 'galveston-pearland': 'Galveston, Pearland and Sugar Land',
         'round-rock-georgetown': 'Round Rock, Georgetown and Cedar Park', 'new-braunfels-san-marcos': 'New Braunfels, San Marcos and Boerne',
         'waco-killeen': 'Waco, Temple and Killeen',
         # pass 1
         'mid-cities': 'Grapevine, Arlington and the Mid-Cities', 'frisco-mckinney': 'Frisco, McKinney and Allen',
         'denton-lewisville': 'Denton, Lewisville and Addison', 'rockwall-garland': 'Rockwall, Garland and Richardson',
         'waxahachie-cedar-hill': 'Waxahachie, Cedar Hill and Ellis County'}
NEAR = {'woodlands-katy': ['houston', 'galveston-pearland', 'waco-killeen'],
        'galveston-pearland': ['houston', 'woodlands-katy', 'corpus-christi'],
        'round-rock-georgetown': ['austin', 'waco-killeen', 'new-braunfels-san-marcos'],
        'new-braunfels-san-marcos': ['san-antonio', 'austin', 'round-rock-georgetown'],
        'waco-killeen': ['austin', 'round-rock-georgetown', 'dallas', 'waxahachie-cedar-hill']}

def link(x):
    return (CITY[x], CNAME[x]) if x in CITY else (G.format(x), NAMES[x])
def nb(key):
    return [link(x) for x in NEAR[key]] + [(STATE, 'Texas')]

TP = '/christmas-train-rides/texas/'
TRAIN_LINKS = [('/blog/christmas-train-ride-texas', 'Texas Christmas train rides'),
               (TP + 'polar-express-train-ride-galveston', 'The Polar Express, Galveston'),
               (TP + 'north-pole-flyer-bertram', 'North Pole Flyer, Bertram'),
               (TP + 'santas-railroad-wonderland-san-antonio', 'Santa&rsquo;s Railroad Wonderland, San Antonio'),
               ('/museums/train-museums-texas', 'Train museums in Texas')]
# The ride pages carry the live dates, prices and seats, so each row points there.
RIDE = {'galveston': (TP + 'polar-express-train-ride-galveston', 'THE POLAR EXPRESS Train Ride', 'Galveston', 'From the Galveston Railroad Museum on the Strand.'),
        'alvin': (TP + 'christmas-train-alvin', 'Christmas Train', 'Alvin', 'A short ride south of Pearland.'),
        'bertram': (TP + 'north-pole-flyer-bertram', 'North Pole Flyer', 'Bertram', 'The Austin Steam Train out in the Hill Country, about forty minutes west of Georgetown.'),
        'sanantonio': (TP + 'santas-railroad-wonderland-san-antonio', 'Santa&rsquo;s Railroad Wonderland', 'San Antonio', 'At the Texas Transportation Museum, on the north side of San Antonio.'),
        'palestine': (TP + 'polar-express-train-ride-palestine', 'THE POLAR EXPRESS Train Ride', 'Palestine', 'On the Texas State Railroad in East Texas.'),
        'grapevine': (TP + 'santas-north-pole-express-grapevine', 'Santa&rsquo;s North Pole Express', 'Grapevine', 'On the Grapevine Vintage Railroad between Dallas and Fort Worth.'),
        'denison': (TP + 'christmas-at-the-depot-denison', 'Christmas at the Depot', 'Denison', 'At the historic Katy Depot on the Oklahoma line.')}
def trains(keys, lede, ti='Christmas trains near here'):
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede, rows=[('Dates on its page',) + RIDE[k] for k in keys])]
