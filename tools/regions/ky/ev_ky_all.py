"""Kentucky: every card on the Lexington region guide and the Kentucky state guide, and the suburb cards for the
Louisville city guide (Dec 10 2026, state autopilot, one pass; docs/kentucky-regions.md). Copied from tools/regions/in.
Built from the event pages by tools/regions/ev_import_state.py (events_import.json), the cards ev_extra.py writes
(events_extra.json: Southern Lights from its host, and three Louisville guide cards the state guide reuses), and the Dec 10
recheck of each host's page (recheck.json): dropped events are left off, carried ones keep the day their event page was
checked, the rest are dated today. Each region module picks its cards with pick(g); the Louisville guide takes its suburb
cards through flagship_cards.py. Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'KY'
GK = {'/kentucky-events/lexington/best-christmas-activities': 'lex', '/kentucky-events/best-christmas-activities': 'ky',
      '/kentucky-events/louisville/best-christmas-activities': 'lou'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

# Western and south central Kentucky keep Central Time (Bowling Green, Owensboro, Hopkinsville, Henderson, Paducah);
# Louisville, Lexington, Elizabethtown, Fort Knox, Bardstown and New Haven are on Eastern Time.
CENTRAL = {'Bowling Green', 'Owensboro', 'Hopkinsville', 'Henderson', 'Paducah'}
_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the (organi[sz]er|library).?s? (page|site)|see the host page for prices|see event page|ticketed|check with .*|check the host.{1,12}s page|tickets required|ticket required|general admission|see the ticket link|tickets on sale soon)\.?$', _re.I)
A = []
_IN = [json.load(open(os.path.join(H, f))) for f in ('events_import.json', 'events_extra.json') if os.path.exists(os.path.join(H, f))]
for _cp, _xs in [kv for d in _IN for kv in d.items()]:
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None, **({'tz': 'America/Chicago', 'off': '-06:00'} if _x['town'] in CENTRAL else {})))
for _e in A:
    _c = _re.sub(r'&rsquo;', "'", _e['cost'].strip())
    if _NOPRICE.match(_c): _e['cost'] = 'No price listed by the host'

# Dec 10 2026: names the importer's voice filter changed or cut, put back to the host's own name (allow_magic in gate.json)
_NAME = [('NUTCRACKER. Festive Christmas Ballet', 'Nutcracker: Magical Christmas Ballet'), ('NUTCRACKER! Festive Christmas Ballet', 'Nutcracker: Magical Christmas Ballet'),
         ('Winter Wonderland Dance Party.', 'Winter Wonderland Dance Party'), (' @ ', ' at '),
         ('in the heart of', 'in'), ('through the heart of', 'through')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

# Dec 10 2026 (browser recheck): Central Bank Center lists nine Lexington Ballet Nutcracker shows, December 12 to 20
for _e in A:
    if _e['slug'] == 'the-nutcracker-by-lexington-ballet-ky':
        _e['d'] = [['2026-12-12', '19:00', '', ''], ['2026-12-13', '14:00', '', ''], ['2026-12-13', '19:00', '', ''], ['2026-12-16', '19:00', '', ''],
                   ['2026-12-18', '19:00', '', ''], ['2026-12-19', '14:00', '', ''], ['2026-12-19', '19:00', '', ''], ['2026-12-20', '14:00', '', ''], ['2026-12-20', '19:00', '', '']]
        _e['when'] = 'Saturday, December 12 to Sunday, December 20, 2026: 7 pm on December 12, 16 and 18; 2 and 7 pm on December 13, 19 and 20'

# Dec 10 2026: card bodies the importer opened mid-thought (an abbreviation cut the first sentence: Mrs., J.C.) or that
# now disagree with the host, rewritten from the card's own facts and the host pages read today
_BODY = {
 'mrs-claus-storytime-owensboro-ky': ['Mrs. Claus visits the Daviess County Public Library to host a family story time in the Children&rsquo;s Programming Room, and afterward children make a holiday craft to take home. It runs Friday, December 11, 2026, from 10 to 10:30 am at 2020 Frederica Street, and the library lists it for babies through tweens.'],
 'orchestra-kentucky-j-c-kirby-and-son-christmas-spectacular-bowling-green-ky': ['Orchestra Kentucky&rsquo;s J.C. Kirby &amp; Son Christmas Spectacular at SKyPAC is in its ninth year and is billed as a South Central Kentucky holiday tradition, with holiday music, performances and a visit from Santa. It plays Saturday, December 12 at 7:30 pm; tickets are sold through SKyPAC.'],
 'hes-nighttime-christmas-parade-and-tree-lighting-hopkinsville-ky': ['Hopkinsville Parks and Recreation runs the HES Nighttime Christmas Parade down Main Street, from Glass Avenue to 14th Street, on Saturday, December 12 at 5:15 pm.', 'As soon as the last float passes, everyone gathers around the big tree in Little River Park for the city&rsquo;s Christmas tree lighting.'],
 'christmas-at-kentucky-kingdom-louisville-ky': ['Kentucky Kingdom turns the theme park into Christmas at Kentucky Kingdom from November 21, 2026 to January 2, 2027, with more than a million lights through the park.', 'It includes a 175-foot snow tubing hill with real snow. The park sets its open days on its hours calendar, so check it before you drive over.'],
 'lights-under-louisville-ky': ['Lights Under Louisville is a drive through the Louisville Mega Cavern, underground, from November 13, 2026 to January 2, 2027.', 'It has over 7 million lights, nearly 1,000 light and laser displays, holiday characters and Christmas music. Tickets are sold online only, never at the gate.'],
 'the-nutcracker-by-lexington-ballet-ky': ['Lexington Ballet dances The Nutcracker at the Lexington Opera House, set to Tchaikovsky&rsquo;s score, with snow, Christmas trees and a fresh look from director Kevin Jenkins.', 'There are nine shows from December 12 to 20: evenings at 7 pm, plus 2 pm matinees on December 13, 19 and 20. Tickets are sold through Central Bank Center.'],
}
for _e in A:
    if _e['slug'] in _BODY: _e['body'] = _BODY[_e['slug']]

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

# the guides go live on December 11 at the earliest, so a card whose last date is December 10 is left off (gate: no past events)
PUBLISH = '2026-12-11'
A[:] = [e for e in A if any((r[3] or r[0]) >= PUBLISH for r in e['d'])]

# Kentucky pass 3 (Dec 10 2026, docs/kentucky-regions.md "Pass 3"; Matt approved a guide of its own for Bowling Green, 18:43):
# the Bowling Green cards move off the state guide to the Bowling Green guide ('bg'). The state guide reuses its two leads
# that run longest (REUSE in reg_ky.py).
BG_T = {'Bowling Green'}
for _e in A:
    if _e['g'] == 'ky' and _e['town'] in BG_T: _e['g'] = 'bg'

def pick(g):
    return [e for e in A if e['g'] == g]
E = [e for e in A if e['g'] != 'lou']   # dryrun_sql.py seeds every region and state card
