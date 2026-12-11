"""Shared settings for the South Dakota guide (Dec 10 2026, state autopilot, one pass; docs/south-dakota-regions.md).
Eastern South Dakota is on Central Time (America/Chicago); the Black Hills cards carry Mountain Time (tz on the card)."""
import os, re, html as _H
SD = dict(st='SD', state_name='South Dakota', state_hub='/south-dakota-events/best-christmas-activities', folder='south-dakota-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-south-dakota', 'South Dakota Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
STATE = '/south-dakota-events/best-christmas-activities'

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/south-dakota/'
TRAIN_LINKS = [('/blog/christmas-train-ride-south-dakota', 'South Dakota Christmas train rides'),
               (TP + 'holiday-express-hill-city', 'Holiday Express, Hill City')]
TR_X = 'Our <a href="/blog/christmas-train-ride-south-dakota">South Dakota Christmas train rides guide</a> lists every ride in and near the state, with dates and prices.'
def trains(ti, lede):
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede,
                 rows=[('Dates on its page', TP + 'holiday-express-hill-city', 'Holiday Express', 'Hill City', 'The 1880 Train&rsquo;s hour-long trip to the North Pole, where Santa boards for the ride back.'),
                       ('All season', '/blog/christmas-train-ride-south-dakota', 'South Dakota Christmas train rides', 'Statewide', 'Every Santa train in and near South Dakota, with dates and prices.')])]

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
