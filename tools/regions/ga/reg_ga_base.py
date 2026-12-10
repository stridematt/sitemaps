"""Shared settings for the Georgia guides (Dec 10 2026, state autopilot, one pass; docs/georgia-regions.md).
Georgia is on Eastern Time (America/New_York)."""
import os, re, html as _H
GA = dict(st='GA', state_name='Georgia', state_hub='/georgia-events/best-christmas-activities', folder='georgia-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-georgia', 'Georgia Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/georgia-events/{}/best-christmas-activities'
ATL, SAV, ATH = G.format('atlanta'), G.format('savannah'), G.format('athens')
STATE = '/georgia-events/best-christmas-activities'
NAMES = {'north-metro': 'Roswell, Alpharetta and Cumming', 'northwest-metro': 'Marietta, Kennesaw and Canton',
         'middle-georgia': 'Macon, Warner Robins and Middle Georgia'}
CITY = {ATL: 'Atlanta', SAV: 'Savannah', ATH: 'Athens'}
NEAR = {'north-metro': [ATL, 'northwest-metro', ATH, 'middle-georgia'],
        'northwest-metro': [ATL, 'north-metro', 'middle-georgia', ATH],
        'middle-georgia': [ATL, ATH, SAV, 'north-metro']}

def nb(key):
    out = [(x, CITY[x]) if x.startswith('/') else (G.format(x), NAMES[x]) for x in NEAR[key]]
    return out + [(STATE, 'Georgia')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/georgia/'
TRAIN_LINKS = [('/blog/christmas-train-ride-georgia', 'Georgia Christmas train rides'),
               (TP + 'holiday-express-blue-ridge', 'Holiday Express, Blue Ridge'),
               (TP + 'stone-mountain-christmas-scenic-railroad', 'Stone Mountain Christmas Scenic Railroad'),
               (TP + 'cordele-holiday-train', 'Cordele Holiday Train'),
               (TP + 'santa-special-kingsland', 'Santa Special, Kingsland')]
TR_X = 'Our <a href="/blog/christmas-train-ride-georgia">Georgia Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# The ride pages carry the dates, prices and seat counts (tools/trains/trains.json, each checked on its railroad's page in
# early December 2026), so the rows only point at them.
RIDE = {'blueridge': (TP + 'holiday-express-blue-ridge', 'Holiday Express at Blue Ridge Scenic Railway', 'Blue Ridge', 'A mountain ride out of the Blue Ridge depot with Santa aboard, on select days to December 24.'),
        'stonemountain': (TP + 'stone-mountain-christmas-scenic-railroad', 'Stone Mountain Christmas Scenic Railroad', 'Stone Mountain', 'The park&rsquo;s Christmas train, part of Stone Mountain Christmas east of Atlanta.'),
        'cordele': (TP + 'cordele-holiday-train', 'Cordele Holiday Train at SAM Shortline', 'Cordele', 'The SAM Shortline&rsquo;s holiday runs out of Cordele, December 11 to 19.'),
        'nashville': (TP + 'santa-train-nashville', 'Santa Train at Azalea Sprinter', 'Nashville', 'A short Santa ride in Nashville, Georgia, near Valdosta, December 12 to 19.'),
        'kingsland': (TP + 'santa-special-kingsland', 'Santa Special at The Georgia Train', 'Kingsland', 'Santa rides out of Kingsland on the coast near the Florida line, on select days to December 24.')}
def trains(ti, keys, lede):
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede, rows=[('Dates on its page',) + RIDE[k][0:4] for k in keys])]

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
def auto_calm(E):
    sens = [e for e in E if re.search(r'sensory|sensitive|autism', e['n'] + ' ' + ' '.join(e['body']), re.I)]
    lib = [e for e in E if re.search(r'librar|storytime|story time', e['n'] + ' ' + e['venue'], re.I) and e not in sens]
    out = []
    if sens: out.append(('Sensory friendly', [(e['slug'], 'the host plans it for kids who need a calmer visit.') for e in sens[:3]]))
    if lib: out.append(('Small and short', [(e['slug'], 'a library or storytime hour, short and small.') for e in lib[:3]]))
    return out
