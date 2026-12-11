"""Tennessee: every card on the Tennessee region and state guides and the new cards for the Nashville, Memphis and
Knoxville city guides (Dec 9 2026, state autopilot, one pass; docs/tennessee-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json; events_extra.json holds Christmas on
the Cumberland in Clarksville, already a card on the Nashville guide and reused on the state guide) and the Dec 9 recheck of each host's page (recheck.json): dropped events are left off, carried ones keep the
day their event page was checked, the rest are dated today. Each guide's region module picks its cards with pick(g); the
city guides take their suburbs' cards through flagship_cards.py. Free only where the host says free.
Murfreesboro, Smyrna, La Vergne, Mt. Juliet and Lebanon go to the Nashville guide (14 upcoming events after the recheck,
under the 15-event floor for a region); their Winterfest, Lucky Ladd, Dancing Lights and toy train show cards were already
there."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'TN'
GK = {'/tennessee-events/best-christmas-activities': 'tn'}
_RC = json.load(open(os.path.join(H, 'recheck.json'))) if os.path.exists(os.path.join(H, 'recheck.json')) else {'dropped': {}, 'carried': [], 'no_free': [], 'checked': '2026-12-09'}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not (listed|stated)|no price listed on the organi[sz]er(?:&rsquo;|.)?s? (page|site)|see the host page for prices|'
                       r'ticketed|tickets required|check with .*|check the host.{1,12}s page|general admission|tickets sold through the box office|'
                       r'registration on eventbrite|ticketed on eventbrite)\.?$', _re.I)
# Dec 9 2026: FareHarbor links carry our affiliate code (Matt's rule); the Oaklands Mansion tour books through FareHarbor
FH = 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + FH

A = []
_IN = [json.load(open(os.path.join(H, f))) for f in ('events_import.json', 'events_extra.json')]
for _cp, _xs in [kv for d in _IN for kv in d.items()]:
    for _x in filter(None, map(recheck, _xs)):
        host = (_x['host'][0], _fh(_x['host'][1]))
        A.append(dict(g=GK.get(_cp, _cp), slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=host, signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=host[1], lat=None, lng=None))

for _e in A:
    if _NOPRICE.match(_e['cost'].strip()): _e['cost'] = 'No price listed by the host'
    if _e['town'].isupper(): _e['town'] = _e['town'].title(); _e['loc'] = _e['town']

# Dec 9 2026: words the gate catches in card text, and names the importer's voice filter changed
_NAME = [('magical', 'festive'), ('Magical', 'Festive'), ('in the heart of', 'in')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

# Dec 9 2026: corrections from the host recheck (each read on the host's own page that day)
_FIX = {
 'a-19th-century-christmas-clarksville-tn': dict(cost='$10; pre-registration required', when='Saturday, December 12, 2026, 3 to 4:30 pm'),   # Visit Clarksville: "Price: $10"
 'live-ice-sculpting-and-movie-night-clarksville-tn': dict(cost='Free', free=True, tip='A rain plan is not listed, so check the county&rsquo;s Downtown Commons page on the day.'),   # "Price: Free"
 'cirque-musica-holiday-wonderland-clarksville-tn': dict(when='Friday, December 11, 2026, 7 pm (doors 6 pm)'),
 # Rock City is across the line in Georgia (the address and the card say so)
 'enchanted-garden-of-lights-lookout-mountain-ga': dict(st='GA', geo='1400 Patten Road, Lookout Mountain, GA 30750'),
 'north-pole-limited-chattanooga-tn': dict(tip='Most dates are sold out: open the booking calendar for the seats that are left, and join the waitlist on a full train, since seats open up as plans change. Arrive at least 30 minutes before departure.'),
}
_DROP_SENT = {'family-day-out-holiday-storytime-chattanooga-tn': 'The library lists the program as free, and no registration is mentioned.'}
for _e in A:
    for _k, _v in _FIX.get(_e['slug'], {}).items(): _e[_k] = _v
    if _e['slug'] in _DROP_SENT: _e['body'] = [x.replace(_DROP_SENT[_e['slug']], '').replace('  ', ' ').strip() for x in _e['body']]
    if _e['slug'] == 'live-ice-sculpting-and-movie-night-clarksville-tn': _e['signup'] = 'Free; details on the host&rsquo;s page'

# Tennessee pass 3 (Dec 10 2026, docs/tennessee-regions.md "Pass 3"; Matt approved a guide of its own for Clarksville, 18:43):
# the Clarksville cards move off the state guide to the Clarksville guide ('cv'). The Christmas Light Run is left off: its host
# page says registration closed December 8, so families can no longer sign up. The state guide reuses Christmas on the
# Cumberland and the drive through light show (REUSE in reg_tn.py).
CV_T = {'Clarksville'}
# the rebuilt guides go live on December 11 at the earliest, so a card whose last date is before that is left off (gate: no past events)
A[:] = [e for e in A if any((r[3] or r[0]) >= '2026-12-11' for r in e['d'])]
A[:] = [e for e in A if e['slug'] != 'christmas-light-run-clarksville-tn']
for _e in A:
    if _e['g'] == 'tn' and _e['town'] in CV_T: _e['g'] = 'cv'

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
