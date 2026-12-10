"""Shared settings for the Tennessee guides (Dec 9 2026, state autopilot, one pass; docs/tennessee-regions.md)."""
import os, re, html as _H
TN = dict(st='TN', state_name='Tennessee', state_hub='/tennessee-events/best-christmas-activities', folder='tennessee-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-tennessee', 'Tennessee Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/tennessee-events/{}/best-christmas-activities'
NASHVILLE, MEMPHIS, KNOXVILLE = G.format('nashville'), G.format('memphis'), G.format('knoxville')
STATE = '/tennessee-events/best-christmas-activities'
CITY = {NASHVILLE: 'Nashville', MEMPHIS: 'Memphis', KNOXVILLE: 'Knoxville'}

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/tennessee/'
TRAIN_LINKS = [('/blog/christmas-train-ride-tennessee', 'Tennessee Christmas train rides'),
               (TP + 'north-pole-limited-chattanooga', 'North Pole Limited, Chattanooga'),
               (TP + 'santas-hiwassee-holiday-delano', 'Santa&rsquo;s Hiwassee Holiday, Delano'),
               (TP + 'holiday-lights-train-chattanooga', 'Holiday Lights Train, Chattanooga'),
               (TP + 'christmas-lantern-express-knoxville', 'Christmas Lantern Express, Knoxville')]
TR_X = 'Our <a href="/blog/christmas-train-ride-tennessee">Tennessee Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# From tools/trains/trains.json (each ride checked on its railroad's page, December 8 and 9, 2026)
RIDE = {'npl': ('to Dec 23', TP + 'north-pole-limited-chattanooga', 'North Pole Limited', 'Chattanooga', 'Tennessee Valley Railroad Museum; on December 9 seats were left only on December 11, 21, 22 and 23.'),
        'hiwassee': ('to Dec 22', TP + 'santas-hiwassee-holiday-delano', 'Santa&rsquo;s Hiwassee Holiday', 'Delano', 'Every remaining day had seats on December 9; $30 a seat in Mistletoe Class.'),
        'lights': ('Dec 26 to Jan 10', TP + 'holiday-lights-train-chattanooga', 'Holiday Lights Train', 'Chattanooga', 'The week after Christmas; adults $26, children 2 to 12 $17.'),
        'dinner': ('Dec 11 only', TP + 'christmas-dinner-train-chattanooga', 'Christmas Dinner Train', 'Chattanooga', 'Nearly sold out: tables left only on Friday, December 11, on December 9.'),
        'knox': ('Sold out', TP + 'christmas-lantern-express-knoxville', 'Christmas Lantern Express', 'Knoxville', 'Three Rivers Rambler; every departure sold out, with a waitlist.'),
        'nash': ('Sold out', TP + 'santa-express-nashville', 'Santa Express', 'Nashville', 'Tennessee Central Railway Museum; every 2026 departure sold out.')}
def trains(near, gone, lede_near, lede_gone='Booked up for 2026; worth knowing for next year.'):
    out = []
    if near: out.append(dict(k='near', who='Still running', ti='Santa trains with seats', lede=lede_near, rows=[RIDE[x] for x in near]))
    if gone: out.append(dict(k='gone', who='Sold out for 2026', ti='Sold out this year', lede=lede_gone, rows=[RIDE[x] for x in gone]))
    return out

# the week-after-Christmas and calm lists, from the cards themselves (dates and wording on each card)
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
