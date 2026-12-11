"""Florida finish (Dec 10 2026, state autopilot, passes 2 to 4 in one PR): every card on the new Florida region guides and the
state guide. Built from the event pages by tools/regions/ev_import_state.py (events_fin.json, with split_fin.json) and the
Dec 10 recheck of each host's page (recheck_fin.json): dropped events are left off, carried ones keep the day their event page
was checked, the rest are dated today. The city guides take their suburbs' cards through flagship_cards_fin.py. Pass 1's
cards are in ev_fl_all.py. Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'FL'
GK = {'/florida-events/fort-lauderdale/best-christmas-activities': 'broward', '/florida-events/lakeland/best-christmas-activities': 'polk-county',
      '/florida-events/spring-hill/best-christmas-activities': 'nature-coast', '/florida-events/best-christmas-activities': 'florida'}
_RC = json.load(open(os.path.join(H, 'recheck_fin.json'))) if os.path.exists(os.path.join(H, 'recheck_fin.json')) else {'dropped': {}, 'carried': [], 'no_free': [], 'checked': '2026-12-10'}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed(,? registration required| on the organi[sz]er.?s? (page|site))?|see the host page for prices|'
                       r'see the city calendar listing for details?|check with .*|check the host.{1,12}s page|ticketed|tickets required|general admission)\.?$', _re.I)
def tidy(x):
    if _NOPRICE.match(_re.sub(r'&rsquo;', "'", x['cost']).strip()): x['cost'] = 'No price listed by the host'
    if x['town'].isupper(): x['town'] = x['town'].title(); x['loc'] = x['town']
    return x

# Dec 10 2026: names and phrases the importer's voice filter or the gate needs fixed (filled in after the import)
_NAME = [('in the heart of', 'in'), ('through the heart of', 'through'), ('Here Comes Santa. in', 'Here Comes Santa in'), ('Breakfast with Santa. in', 'Breakfast with Santa in'),
         # the descriptions name an event by its card name without the "at ... in Town" tail, so a generic name loses its place (Michigan lesson)
         ('Winter Waterland in Spring Hill', 'Weeki Wachee Winter Waterland in Spring Hill'), ('Holiday Light Display at Dorothy B. Oven Park in Tallahassee', 'Oven Park Holiday Light Display in Tallahassee')]
# Event pages that cut their first sentence at an abbreviation (Mrs., a.m.; the Maryland lesson): the cut-off start, read from
# the event page itself, goes back in front of the about text
_PRE = {'winter-waterland-spring-hill-fl': 'Holiday evenings with a Polar Express Mermaid Show, Storytelling with Mrs. ',
        'the-fifth-annual-south-brooksville-avenue-christmas-stroll-fl': 'Free family stroll past Christmas lights on historic homes with free hot cocoa and s&rsquo;mores, movies on the lawn, a Christmas tree forest and photos with Santa and Mrs. ',
        'storytime-with-mrs-claus-wellington-fl': 'Mrs. ',
        'gingerbread-house-competition-pensacola-fl': 'The Studer Community Institute hosts its yearly Gingerbread House Competition for the public on Saturday, December 12, 2026, from 11:00 a.m. ',
        'soul-santa-at-leverne-payne-community-center-tallahassee-fl': 'The City of Tallahassee Parks department presents a Soul Santa event with Santa and Mrs. ',
        "winterfest-christmas-special-stage-show-pensacola-fl": "The Winterfest Christmas Special is a 30 minute performance on the front steps at the Artel Gallery at Winterfest Plaza, 223 S. ",
        "elf-night-at-dorothy-b-oven-park-tallahassee-fl": "Elf Night at Dorothy B. ",
        "holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl": "The holiday light display at Dorothy B. ",
        "st-augustine-nights-of-lights-fl": "Nights of Lights fills historic downtown St. ",
}
def fix(x):
    if x['slug'] in _PRE and not x['body'][0].startswith(_PRE[x['slug']][:20]): x['body'] = [_PRE[x['slug']] + x['body'][0]] + x['body'][1:]
    for a, b in _NAME:
        x['n'] = x['n'].replace(a, b); x['body'] = [y.replace(a, b) for y in x['body']]; x['tip'] = x['tip'].replace(a, b)
    return x

# FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'

def load():
    out = {}
    for f in ('events_fin.json', 'events_fin_extra.json'):
        p = os.path.join(H, f)
        if not os.path.exists(p): continue
        for cp, xs in json.load(open(p)).items(): out.setdefault(cp, []).extend(xs)
    return out
IMP = load()
def cleaned(cp):
    """The rechecked, tidied cards of one guide (by guide path), as the importer wrote them."""
    out = []
    for x in filter(None, map(recheck, IMP.get(cp, []))):
        x = fix(tidy(x)); x['host'] = [x['host'][0], _fh(x['host'][1])]; out.append(x)
    return out

A = []
for _cp, _k in GK.items():
    for _x in cleaned(_cp):
        A.append(dict(g=_k, slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None))

# The state guide also carries the biggest events of the other Florida guides (state-autopilot 3c): seven city guide lead
# events (events_fin_extra.json, imported from their own event pages and rechecked on Dec 10) and the leads of the three new
# region guides, reused from their cards. The weekend pool keeps each event once.
_LEAD = ['winterfest-boat-parade-viewing-area-fort-lauderdale-fl', 'christmas-bricktacular-at-legoland-florida-resort-winter-haven-fl', 'winter-waterland-spring-hill-fl']
A += [dict(e, g='florida') for e in A if e['slug'] in _LEAD]

# Florida pass 2 (Dec 10 2026, docs/florida-regions.md "Pass 2"; Matt approved at 18:05): Tallahassee, Pensacola and the Emerald
# Coast, and St. Augustine get region guides of their own. Their cards move off the state guide, which keeps Ocala, the city
# guides' leads and four leads of the new guides (REUSE_P2). St. Augustine's Nights of Lights is a Jacksonville guide lead card
# (events_fin_extra.json); the St. Augustine guide carries it too, as the same event page.
P2 = {'tallahassee-area': {'Tallahassee', 'Wakulla Springs', 'Crawfordville'},
      'pensacola-area': {'Pensacola', 'Gulf Breeze', 'Pace', 'Navarre', 'Fort Walton Beach', 'Miramar Beach', 'Destin', 'Panama City', 'Panama City Beach', 'Milton'},
      'st-augustine-area': {'St. Augustine', 'Palm Coast', 'Hastings', 'East Palatka', 'Palatka', 'Bunnell'}}
_X = {x['slug'] for v in json.load(open(os.path.join(H, 'events_fin_extra.json'))).values() for x in v} if os.path.exists(os.path.join(H, 'events_fin_extra.json')) else set()
for _e in A:
    if _e['g'] != 'florida' or _e['slug'] in _X or _e['slug'] in _LEAD: continue
    for _k, _t in P2.items():
        if _e['town'] in _t: _e['g'] = _k
A += [dict(e, g='st-augustine-area') for e in A if e['slug'] == 'st-augustine-nights-of-lights-fl' and e['g'] == 'florida']
REUSE_P2 = ['holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl', 'christmas-cruise-at-wakulla-springs-fl',
            'winterfest-christmas-special-stage-show-pensacola-fl', 'holiday-regatta-of-lights-st-augustine-fl']
A += [dict(e, g='florida') for e in list(A) if e['slug'] in REUSE_P2 and e['g'] != 'florida']
# Pass 2: a card whose host page no longer says free (recheck no_free) drops its "free" sentences (Illinois and Georgia lesson)
for _e in A:
    if _e['g'] in P2 and _e['slug'] in _RC['no_free']:
        _keep = lambda t: ' '.join(z for z in _re.split(r'(?<=[.;])\s+', t) if not _re.search(r'\bfree\b|no admission charge|no-cost|no cost|no charge', z, _re.I))
        _e['body'] = [b for b in map(_keep, _e['body']) if b.strip()] or ['Details and any costs are on the host&rsquo;s page.']
        if _re.search(r'\bfree\b', _e['tip'], _re.I): _e['tip'] = 'The host lists no price, so check its page before you go.'
FIRST_DAY = '2026-12-11'   # pass 2 publishes on December 10 or 11: cards whose last date is December 10 are left off

def _live(e):
    return max(((r[3] if len(r) > 3 else '') or r[0]) for r in e['d']) >= FIRST_DAY

def pick(g):
    return [e for e in A if e['g'] == g and (g not in P2 and g != 'florida' or _live(e))]
E = [e for e in A if not (e['g'] == 'florida' and e['slug'] in REUSE_P2)]   # dryrun_sql.py seeds every card (once)
