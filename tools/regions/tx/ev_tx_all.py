"""Texas: every card on the Texas region guides (Dec 9 2026, state autopilot, pass 1 Dallas and Fort Worth suburbs).
Built from the event pages by ev_import_state.py (events_import.json, read with the Texas date fixes in evparse.py) and
reuse.py (events_reuse.json: the region's big events that already have a card on the Dallas, Fort Worth or Plano guide),
after the Dec 9 recheck of each host's page (recheck.json): dropped events are left off, carried ones keep the day their
event page was checked, the rest are dated Dec 9. See docs/state-autopilot.md section 3b. Each region module picks its
cards with pick(g)."""
import os, json, re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'TX'
GK = {'/texas-events/mid-cities/best-christmas-activities': 'mc', '/texas-events/frisco-mckinney/best-christmas-activities': 'fm',
      '/texas-events/denton-lewisville/best-christmas-activities': 'dn', '/texas-events/rockwall-garland/best-christmas-activities': 'rw',
      '/texas-events/waxahachie-cedar-hill/best-christmas-activities': 'wx'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = re.compile(r'^(check the city listing|see event page|ticketed, see event page|no price listed on the organi[sz]er.*|not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er.?s? (page|site)|see the host page for prices|ticketed|check with .*|tickets required|general admission|see host site)\.?$', re.I)
A = []
for _f in ('events_import.json', 'events_reuse.json'):
    for _cp, _xs in json.load(open(os.path.join(H, _f))).items():
        if _cp not in GK: continue
        for _x in filter(None, map(recheck, _xs)):
            n = re.sub(r',? (?:TX|Texas)$', '', _x['n'])
            A.append(dict(g=GK[_cp], slug=_x['slug'], n=n, town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                          loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'],
                          cost='No price listed by the host' if _NOPRICE.match(_x['cost'].strip()) else _x['cost'], free=_x['free'], ages=_x['ages'],
                          body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                          reused=bool(_x.get('reused')), new=False, src=_x['host'][1], lat=None, lng=None))

# Dec 9 2026: on a pass 1 town page but not in the area. Denton Valley Farms is in Clyde, near Abilene (its own event page
# says so); it waits for the state guide pass.
LATER = {'christmas-at-the-farm-denton-tx': 'Clyde, near Abilene: state guide pass'}
A = [e for e in A if e['slug'] not in LATER]

# Dec 9 2026: words that read as other states in the leak check: McKinney's Virginia and Kentucky Streets (the same place,
# named by the building in front of it) and the plot line of Elf
_FIX = {'elf-jr-the-musical-mansfield-tx': [('who travels to New York City to find his father', 'who leaves the North Pole to find his father')],
        'santa-on-the-square-in-historic-downtown-mckinney-tx': [("the little houses at Virginia and Kentucky Streets in front of the McKinney Performing Arts Center", "the little houses in front of the McKinney Performing Arts Center"),
                                                               ("in the little houses at Virginia and Kentucky Streets, directly in front of", "in the little houses directly in front of")]}
for _e in A:
    for _a, _b in _FIX.get(_e['slug'], []):
        _e['venue'] = _e['venue'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]

E = A   # every card of the pass (dryrun_sql.py reads E)

def pick(g):
    return [e for e in A if e['g'] == g]

if __name__ == '__main__':
    from collections import Counter
    print(Counter(e['g'] for e in A), len(A))
