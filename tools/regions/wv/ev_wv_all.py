"""West Virginia: every card on the West Virginia state guide (Dec 10 2026, state autopilot, one pass; docs/west-virginia-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 9 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. See docs/state-autopilot.md section 3b. reg_wv.py picks the cards with pick('wv'). ev_new.py adds Oglebay's Festival of Lights, the flagship the site was missing. Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'WV'
GK = {'/west-virginia-events/best-christmas-activities': 'wv'}
_RC = json.load(open(os.path.join(H, 'recheck.json'))) if os.path.exists(os.path.join(H, 'recheck.json')) else {'dropped': {}, 'carried': [], 'no_free': [], 'checked': '2026-12-10'}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er.?s? (page|site)|see the host page for prices|ticketed|check with .*|check the host.{1,12}s page|tickets required|general admission)\.?$', _re.I)
_DUP = set()
A = []
_IN = [json.load(open(os.path.join(H, f))) for f in ('events_import.json', 'events_extra.json') if os.path.exists(os.path.join(H, f))]
for _cp, _xs in [kv for d in _IN for kv in d.items()]:
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, [x for x in _xs if x['slug'] not in _DUP])):
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None))
for _e in A:
    if _NOPRICE.match(_e['cost'].strip()) or _re.match(r'^No price listed on the organi[sz]er(&rsquo;|.)s (page|site)\.?$', _e['cost'].strip()) or _re.match(r'^Check the host(&rsquo;|.)s page\.?$', _e['cost'].strip()): _e['cost'] = 'No price listed by the host'
    if _e['town'].isupper(): _e['town'] = _e['town'].title(); _e['loc'] = _e['town']

# Dec 10 2026: bodies the event pages cut at the first sentence are written again from the event pages' facts and the hosts'
# pages (read Dec 10 2026). The Clay Center's "free with museum admission" programs are included with admission, not free.
_BODY = {
 'cirque-dreams-holidaze-charleston-wv': [
   'Cirque Dreams Holidaze brings its holiday circus to the Clay Center in Charleston on Wednesday, December 16, 2026, at 7 pm.',
   'Aerial acts, jugglers, acrobats, singers and dancers follow Clara into the world of Holidaze on Christmas Eve; the show runs about 90 minutes, and tickets are sold through the Clay Center.'],
 'hurricane-christmas-parade-wv': [
   'Hurricane&rsquo;s Christmas parade steps off at noon on Saturday, December 12, 2026, lining up at Hurricane Bridge Park on Midland Trail and finishing at First Baptist Church on Main Street.'],
 'santa-saturday-charleston-wv': [
   'Santa Saturday at the Clay Center&rsquo;s Avampato Discovery Museum is Saturday, December 12, 2026, from noon to 2 pm: little ones see Santa up close, tell him their wishes and pose for photos.',
   'The visit is included with museum admission, so the rest of the museum is open before or after. The Charleston Ballet and the West Virginia Symphony play The Nutcracker in the Clay Center&rsquo;s hall the same weekend.'],
 'early-explorers-winter-story-times-charleston-wv': [
   'Early Explorers is a Friday story time at the Clay Center museum for ages 1 to 6: Frosty the Snowman by Diane Muldrow on December 11 and Footprints in the Snow by Cynthia Benjamin on December 18, each with a small hands-on activity.',
   'It is included with museum admission. The Clay Center lists a morning session at 11 am and an afternoon session each Friday, and sessions may not run on special event days.'],
}
# the event page cut "St." off the festival's name in its first sentence
_FIRST = {'st-albans-festival-of-lights-wv': ('Albans Festival of Lights is', 'The St. Albans Festival of Lights is')}
_COST = {'early-explorers-winter-story-times-charleston-wv': 'Included with museum admission', 'santa-saturday-charleston-wv': 'Included with museum admission',
         'winter-wonderlabs-charleston-wv': 'Included with museum admission'}
_FREE0 = set(_COST)
_WHEN = {'early-explorers-winter-story-times-charleston-wv': 'Fridays, December 11 and 18, 2026, 11 am (and an afternoon session)'}
_TIP = {'santa-saturday-charleston-wv': 'Museum hours are 10 am to 5 pm on Saturdays; we would do the museum first and see Santa at noon.'}
_D = {}
_AGES = {}
for _e in A:
    s = _e['slug']
    if s in _BODY: _e['body'] = _BODY[s]
    if s in _FIRST and _e['body'][0].startswith(_FIRST[s][0]): _e['body'] = [_FIRST[s][1] + _e['body'][0][len(_FIRST[s][0]):]] + _e['body'][1:]
    if s in _WHEN: _e['when'] = _WHEN[s]
    if s in _TIP: _e['tip'] = _TIP[s]
    if s in _D: _e['d'] = _D[s]
    if s in _AGES: _e['ages'] = _AGES[s]
    if s in _COST: _e['cost'] = _COST[s]
    if s in _FREE0: _e['free'] = False; _e['signup'] = 'Museum admission on the Clay Center&rsquo;s page'

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

from ev_new import NEW as _NEW
A += [dict(e) for e in _NEW]

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
