"""Shared settings for the Arkansas guides (Dec 10 2026, state autopilot; docs/arkansas-regions.md; copied from
tools/regions/ks/reg_ks_base.py). Arkansas is on Central time (America/Chicago, -06:00 in December)."""
import os, re, html as _H
AR = dict(st='AR', state_name='Arkansas', state_hub='/arkansas-events/best-christmas-activities', folder='arkansas-events',
          tz='America/Chicago', off='-06:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-arkansas', 'Arkansas Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/arkansas-events/{}/best-christmas-activities'
STATE = '/arkansas-events/best-christmas-activities'
CITY = [('little-rock', 'Little Rock')]
REGIONS = [('northwest-arkansas', 'Fayetteville and Northwest Arkansas')]
NAMES = dict(CITY + REGIONS)

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
TR = '/christmas-train-rides/arkansas/'
TRAIN_LINKS = [('/blog/christmas-train-ride-arkansas', 'Arkansas Christmas train rides'),
               (TR + 'holiday-express-pajama-train-springdale', 'The Holiday Express, Springdale'),
               (TR + 'holiday-express-pajama-train-van-buren', 'The Holiday Express, Van Buren')]
TR_X = 'Our <a href="/blog/christmas-train-ride-arkansas">Arkansas Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# the ride pages carry the dates, prices and seats (tools/trains/trains.json, each checked on its railroad's page in early December)
TRAIN_ROWS = {'springdale': (TR + 'holiday-express-pajama-train-springdale', 'The Holiday Express', 'Springdale', 'The Arkansas and Missouri Railroad&rsquo;s pajama train from the Emma Avenue depot to Johnson, about an hour.'),
              'vanburen': (TR + 'holiday-express-pajama-train-van-buren', 'The Holiday Express', 'Van Buren', 'The same railroad&rsquo;s December train from the old Frisco depot on Main Street, north to Rudy.'),
              'eureka': (TR + 'eureka-christmas-express-eureka-springs', 'The Christmas Express', 'Eureka Springs', 'One afternoon on the Eureka Springs and North Arkansas Railway, with stories and Santa.')}
def trains(ti, rows, lede):
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede, rows=[('Dates on its page', p, n, t, note) for p, n, t, note in rows])]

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
