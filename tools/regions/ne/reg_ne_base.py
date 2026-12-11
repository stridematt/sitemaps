"""Shared settings for the Nebraska guides (Dec 10 2026, state autopilot, one pass; docs/nebraska-regions.md).
Nebraska is on Central Time (America/Chicago); North Platte and the west are on Mountain Time (those cards carry tz)."""
import os, re, html as _H
NE = dict(st='NE', state_name='Nebraska', state_hub='/nebraska-events/best-christmas-activities', folder='nebraska-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-nebraska', 'Nebraska Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/nebraska-events/{}/best-christmas-activities'
OMA, LIN = G.format('omaha'), G.format('lincoln')
STATE = '/nebraska-events/best-christmas-activities'

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TP = '/christmas-train-rides/nebraska/'
TRAIN_LINKS = [('/blog/christmas-train-ride-nebraska', 'Nebraska Christmas train rides'),
               (TP + 'north-pole-express-grand-island', 'North Pole Express, Grand Island')]
TR_X = 'Our <a href="/blog/christmas-train-ride-nebraska">Nebraska Christmas train rides guide</a> lists every ride in and near the state, with dates and prices.'
# The ride page carries the dates and prices (tools/trains/trains.json, checked on Stuhr Museum's page): the 2026 North Pole
# Express ran on November 21 and 28 only, so the row says so and points at the train guide for what is still running.
def trains(ti, lede):
    return [dict(k='gone', who='Christmas trains', ti=ti, lede=lede,
                 rows=[('Ran Nov 21 and 28', TP + 'north-pole-express-grand-island', 'North Pole Express', 'Grand Island', 'Stuhr Museum&rsquo;s Santa train ran two Saturdays in November this year; its page has the details for next season.'),
                       ('All season', '/blog/christmas-train-ride-nebraska', 'Nebraska Christmas train rides', 'Statewide', 'Every Santa train in and near Nebraska that is still running, with dates and prices.')])]

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], 'still on after Christmas; the dates are on its card.') for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
def auto_calm(E):
    lib = [e for e in E if re.search(r'librar', e['venue'] + ' ' + e['host'][0], re.I)]
    return [('Small and short', [(e['slug'], 'a library hour, short and small.') for e in lib[:3]])] if lib else []
