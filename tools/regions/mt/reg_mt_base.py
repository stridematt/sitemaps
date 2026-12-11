"""Shared settings for the Montana guide (Dec 10 2026, state autopilot, one pass; docs/montana-regions.md).
Montana is on Mountain Time (America/Denver)."""
import os, re, html as _H
MT = dict(st='MT', state_name='Montana', state_hub='/montana-events/best-christmas-activities', folder='montana-events',
          tz='America/Denver', off='-07:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-montana', 'Montana Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
STATE = '/montana-events/best-christmas-activities'

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/montana/'
TRAIN_LINKS = [('/blog/christmas-train-ride-montana', 'Montana Christmas train rides'),
               (TP + 'north-pole-adventure-train-lewistown', 'North Pole Adventure Train, Lewistown')]
TR_X = 'Our <a href="/blog/christmas-train-ride-montana">Montana Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
def trains(ti, lede):
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede,
                 rows=[('Dates on its page', TP + 'north-pole-adventure-train-lewistown', 'North Pole Adventure Train', 'Lewistown', 'The Charlie Russell Chew Choo&rsquo;s evening trips to the North Pole on Fridays and Saturdays into December.'),
                       ('All season', '/blog/christmas-train-ride-montana', 'Montana Christmas train rides', 'Statewide', 'Every Santa train in Montana, with dates and prices.')])]

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
