"""Shared settings for the Kentucky guides (Dec 10 2026, state autopilot, one pass; docs/kentucky-regions.md). Copied from
tools/regions/in/reg_in_base.py. Kentucky keeps Eastern Time in Louisville, Lexington and the middle of the state; Bowling
Green, Owensboro, Hopkinsville, Henderson and Paducah are on Central Time (each card's times are as its host prints them)."""
import os, re, html as _H
KY = dict(st='KY', state_name='Kentucky', state_hub='/kentucky-events/best-christmas-activities', folder='kentucky-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-kentucky', 'Kentucky Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/kentucky-events/{}/best-christmas-activities'
LOU, LEX = G.format('louisville'), G.format('lexington')
STATE = '/kentucky-events/best-christmas-activities'
CIN = '/ohio-events/cincinnati/best-christmas-activities'
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/kentucky/'
TRAIN_LINKS = [('/blog/christmas-train-ride-kentucky', 'Kentucky Christmas train rides'),
               (TP + 'polar-express-train-ride-on-the-big-south-fork-scenic-railway-stearns', 'The Polar Express, Stearns'),
               (TP + 'brunch-with-santa-new-haven', 'Brunch with Santa, New Haven'),
               (TP + 'santas-holiday-express-versailles', 'Santa&rsquo;s Holiday Express, Versailles'),
               ('/museums/train-museums-kentucky', 'Kentucky train museums')]
TR_X = 'Our <a href="/blog/christmas-train-ride-kentucky">Kentucky Christmas train rides guide</a> has every ride in the state, with dates, prices and which ones still have seats.'
# From tools/trains/trains.json (each ride's FareHarbor calendar reread December 8 and 9, 2026); the ride pages carry the live
# dates and seats, so each row points there.
RIDE = {'stearns': ('To Dec 22', TP + 'polar-express-train-ride-on-the-big-south-fork-scenic-railway-stearns', 'THE POLAR EXPRESS Train Ride', 'Stearns', 'Big South Fork Scenic Railway; coach $25, $45 or $55 by the date, First Class $45 to $70.'),
        'brunch': ('Dec 13 and 20', TP + 'brunch-with-santa-new-haven', 'Brunch with Santa', 'New Haven', 'Kentucky Railway Museum; a 9:45 am train to brunch with Santa, $73 adults and $58 children 2 to 12.')}
GONE = {'newhaven': ('Sold out', TP + 'santa-claus-express-new-haven', 'Santa Claus Express and North Pole Express', 'New Haven', 'Every December departure is sold out on the museum&rsquo;s calendar.'),
        'versailles': ('Sold out', TP + 'santas-holiday-express-versailles', 'Santa&rsquo;s Holiday Express', 'Versailles', 'The Bluegrass Railroad Museum&rsquo;s December trains are sold out.'),
        'bardstown': ('Sold out', TP + 'north-pole-express-bardstown', 'North Pole Express', 'Bardstown', 'My Old Kentucky Dinner Train&rsquo;s holiday departures are sold out; the booking calendar keeps a waitlist.')}
def trains(near, gone, lede):
    out = [dict(k='near', who='Still running', ti='Santa trains with seats', lede=lede, rows=[RIDE[x] for x in near])]
    if gone: out.append(dict(k='gone', who='Sold out for 2026', ti='Already full this year', lede='Worth a look for next December; each ride page says when 2027 seats open.', rows=[GONE[x] for x in gone]))
    return out

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
def auto_calm(E, note='a library hour, short and small.'):
    lib = [e for e in E if re.search(r'librar|storytime|story time|book club', e['n'] + ' ' + e['venue'], re.I)]
    return [('Small and short', [(e['slug'], note) for e in lib[:3]])] if lib else []
