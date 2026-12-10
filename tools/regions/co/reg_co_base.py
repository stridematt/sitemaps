"""Shared settings for the Colorado guides (Dec 9 2026, state autopilot, one pass; docs/colorado-regions.md).
Colorado only: the "-co" event pages of Colombia (Bogota, Medellin and others) are not part of this state."""
import os, re, html as _H
CO = dict(st='CO', state_name='Colorado', state_hub='/colorado-events/best-christmas-activities', folder='colorado-events',
          tz='America/Denver', off='-07:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-colorado', 'Colorado Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/colorado-events/{}/best-christmas-activities'
DENVER, AURORA = G.format('denver'), G.format('aurora')
STATE = '/colorado-events/best-christmas-activities'
NAMES = {'boulder-county': 'Boulder and Longmont', 'northern-colorado': 'Fort Collins and Northern Colorado',
         'south-metro': 'Littleton and the South Metro', 'west-metro': 'Golden and the West Metro',
         'pikes-peak': 'Colorado Springs and Pikes Peak'}
CITY = {DENVER: 'Denver', AURORA: 'Aurora'}
NEAR = {'boulder-county': [DENVER, 'west-metro', 'northern-colorado', AURORA],
        'northern-colorado': ['boulder-county', DENVER, 'west-metro'],
        'south-metro': [DENVER, AURORA, 'pikes-peak', 'west-metro'],
        'west-metro': [DENVER, 'boulder-county', 'south-metro', AURORA],
        'pikes-peak': ['south-metro', DENVER, AURORA]}

def nb(key):
    out = [(x, CITY[x]) if x.startswith('/') else (G.format(x), NAMES[x]) for x in NEAR[key]]
    return out + [(STATE, 'Colorado')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/colorado/'
TRAIN_LINKS = [('/blog/christmas-train-ride-colorado', 'Colorado Christmas train rides'),
               (TP + 'santas-lighted-forest-georgetown', 'Santa&rsquo;s Lighted Forest, Georgetown'),
               (TP + 'holiday-express-leadville', 'Holiday Express, Leadville'),
               (TP + 'santa-express-train-ca-on-city', 'Santa Express, Ca&ntilde;on City'),
               (TP + 'polar-express-train-ride-golden', 'The Polar Express, Golden')]
TR_X = 'Our <a href="/blog/christmas-train-ride-colorado">Colorado Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# The ride pages carry the dates, prices and seat counts (tools/trains/trains.json, each checked on its railroad's page
# December 3 to 9, 2026), so the rows only point at them.
RIDE = {'golden': (TP + 'polar-express-train-ride-golden', 'THE POLAR EXPRESS Train Ride', 'Golden', 'At the Colorado Railroad Museum; every December show was on its waitlist when the museum&rsquo;s calendar was read on December 8.'),
        'gtn-night': (TP + 'santas-lighted-forest-georgetown', 'Santa&rsquo;s Lighted Forest', 'Georgetown', 'The Georgetown Loop&rsquo;s evening train through a lit forest, with Santa aboard before Christmas.'),
        'gtn-day': (TP + 'santas-rocky-mountain-adventure-georgetown', 'Santa&rsquo;s Rocky Mountain Adventure', 'Georgetown', 'The daylight ride over the Georgetown Loop&rsquo;s High Bridge.'),
        'leadville': (TP + 'holiday-express-leadville', 'Holiday Express', 'Leadville', 'Two hours round trip at 10,000 feet, running into January.'),
        'canon': (TP + 'santa-express-train-ca-on-city', 'Santa Express', 'Ca&ntilde;on City', 'The Royal Gorge Route&rsquo;s North Pole ride into the gorge; most dates sell out weeks ahead.'),
        'durango': (TP + 'polar-express-train-ride-durango', 'THE POLAR EXPRESS Train Ride', 'Durango', 'Steam out of the Durango depot, into January.'),
        'granby': (TP + 'christmas-trains-and-family-train-ride-granby', 'Christmas trains and Family Train Ride', 'Granby', 'A small museum with a big Christmas layout and a short yard ride; pay at the door.'),
        'antonito': (TP + 'santas-holiday-express-antonito', 'Santa&rsquo;s Holiday Express', 'Antonito', 'One weekend only, December 12 and 13, on the Cumbres &amp; Toltec.')}
def trains(ti, keys, lede):
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede, rows=[('Dates on its page',) + RIDE[k][0:4] for k in keys])]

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
