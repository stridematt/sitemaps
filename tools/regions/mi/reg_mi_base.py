"""Shared settings for the Michigan guides (Dec 9 2026, state autopilot pass 1, metro Detroit suburbs; docs/michigan-regions.md).
The state guide comes in pass 2; until then the state link is the Michigan events page, /christmas-events/michigan."""
import os, re, html as _H
MI = dict(st='MI', state_name='Michigan', state_hub='/christmas-events/michigan', folder='michigan-events',
          tz='America/Detroit', off='-05:00', checked='2026-12-09', today='2026-12-10',
          train=('/blog/christmas-train-ride-michigan', 'Michigan Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/michigan-events/{}/best-christmas-activities'
STATE = '/christmas-events/michigan'
CITY = [('detroit', 'Detroit'), ('grand-rapids', 'Grand Rapids'), ('lansing', 'Lansing')]
REGIONS = [('oakland-macomb', 'Oakland and Macomb Counties'), ('wayne-county', 'Dearborn and Wayne County')]
NAMES = dict(CITY + REGIONS)
NEAR = {'oakland-macomb': ['detroit', 'wayne-county', 'lansing'],
        'wayne-county': ['detroit', 'oakland-macomb', 'lansing']}

def nb(key):
    return [(G.format(x), NAMES[x]) for x in NEAR[key]] + [(STATE, 'Michigan')]

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid_for(E):
    def cid(slug):
        e = next(x for x in E if x['slug'] == slug)
        return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')
    return cid

TR = '/christmas-train-rides/michigan/'
TRAIN_LINKS = [('/blog/christmas-train-ride-michigan', 'Michigan Christmas train rides'),
               (TR + 'christmas-at-crossroads-holiday-magic-flint', 'Christmas at Crossroads, Flint'),
               (TR + 'north-pole-express-owosso', 'North Pole Express, Owosso'),
               (TR + 'santa-express-clinton', 'Santa Express, Clinton'),
               (TR + 'santa-train-coopersville', 'Santa Train, Coopersville')]
TR_X = 'Our <a href="/blog/christmas-train-ride-michigan">Michigan Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
# rtt_trains (D1, Dec 9 2026): Owosso, Clinton, Coldwater and Coopersville are sold out; Crossroads in Flint is not.
TRAIN_ROWS = {'flint': (TR + 'christmas-at-crossroads-holiday-magic-flint', 'Christmas at Crossroads', 'Flint', 'The Huckleberry Railroad at Crossroads Village, through December 27; not sold out when we checked on December 9.'),
              'owosso': (TR + 'north-pole-express-owosso', 'North Pole Express', 'Owosso', 'The Pere Marquette 1225 steam engine; sold out for 2026 when we checked on December 9.'),
              'clinton': (TR + 'santa-express-clinton', 'Santa Express', 'Clinton', 'Southern Michigan Railroad, in Lenawee County; sold out for 2026 when we checked on December 9.'),
              'coopersville': (TR + 'santa-train-coopersville', 'Santa Train', 'Coopersville', 'West of Grand Rapids; sold out for 2026 when we checked on December 9.')}
def trains(ti, rows, lede):
    # the ride pages carry the dates and prices, so the rows only point at them
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede, rows=[('Dates on its page', p, n, t, note) for p, n, t, note in rows])]

def _runs_after(e, day):
    return any((x[3] or x[0]) >= day for x in e['d'])
def auto_break(E, note='still on after Christmas; the dates are on its card.'):
    late = [e for e in E if _runs_after(e, '2026-12-26')]
    rows = [(e['slug'], note) for e in late[:5]]
    return [('December 26 to 30', rows)] if rows else []
def auto_calm(E, lib_note='a library hour, short and small.'):
    sens = [e for e in E if re.search(r'sensory|autism', e['n'] + ' ' + ' '.join(e['body']), re.I)]
    lib = [e for e in E if re.search(r'librar|storytime|story time|bedtime stories', e['n'], re.I) and e not in sens]
    out = []
    if sens: out.append(('Sensory friendly', [(e['slug'], 'the host plans it for kids who need a calmer visit.') for e in sens[:3]]))
    if lib: out.append(('Small and short', [(e['slug'], lib_note) for e in lib[:3]]))
    return out
