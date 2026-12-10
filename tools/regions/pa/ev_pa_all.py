"""Pennsylvania: every card on the pass 1 Pennsylvania guides (Dec 9 2026, state autopilot, pass 1 the east;
docs/pennsylvania-regions.md). Built from the event pages by tools/regions/ev_import_state.py (events_import.json, with
tools/regions/evparse.py for long runs) and the Dec 9 recheck of each host's page (recheck.json): dropped events are left
off, carried ones keep the day their event page was checked, the rest are dated Dec 9. Eight lead events the Philadelphia
city guide already carries (Longwood, Sesame Place, Linvilla, Shady Brook, Elmwood Park Zoo, the New Hope and West Chester
railroads, Christkindlmarkt) also get a card on their region guide; they are marked lead=True in events_import.json.
Each guide's region module picks its cards with pick(g)."""
import os, json, re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'PA'
G = '/pennsylvania-events/{}/best-christmas-activities'
GK = {G.format('philadelphia-suburbs'): 'ps', G.format('lehigh-valley'): 'lv'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

# fixes from the Dec 9 host recheck (the host's page wins over the event page)
_FIX = {
    # Abington Township: Sunday, December 13, 4 to 7 pm; December 20 is only the rain date
    'christmas-in-keswick-village-glenside-pa': dict(d=[['2026-12-13', '16:00', '19:00', '']]),
    # the library spells the author Lydia Cohn
    'holiday-storytime-with-local-author-lydia-cohen-kennett-square-pa': dict(n='Holiday Storytime with Local Author Lydia Cohn in Kennett Square'),
    # Delaware County does not print nightly hours for the Rose Tree lights: no start or end times
    'rose-tree-festival-of-lights-at-rose-tree-park-media-pa': dict(d=[['2026-12-10', '', '', ''], ['2026-12-12', '', '', ''], ['2026-12-13', '', '', '']]),
    # ZIP codes the event pages left out (Centre Square in Easton is 18042; Coca-Cola Park is in 18109)
    'colorful-christmas-at-crayola-experience-easton-pa': dict(zip='18042', geo='Easton, PA 18042'),
    'easton-winter-village-pa': dict(zip='18042', geo='Centre Square, Easton, PA 18042'),
    # Dec 9 2026 (#984): names that keep their place words, so the Worker's description can name them (a bare "Wild Lights"
    # or "Illumination" reads as a generic name and is dropped)
    'wild-lights-at-elmwood-park-zoo-norristown-pa': dict(n='Elmwood Park Zoo Wild Lights in Norristown'),
    'illumination-at-coca-cola-park-allentown-pa': dict(n='Coca-Cola Park Illumination in Allentown', zip='18109', geo='Coca-Cola Park, Allentown, PA 18109'),
    # the library's title ends in two exclamation marks, which the importer turned into stops
    'lolly-hopwood-kids-winter-concert-southampton-pa': dict(n='Lolly Hopwood Kids Winter Concert in Southampton'),
}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    x.update(_FIX.get(x['slug'], {}))
    # the tea room is closed on Christmas Day (its card says so); no row for it
    x['d'] = [r for r in x['d'] if not (x['slug'] == 'winter-wonderland-tea-wayne-pa' and r[0] == '2026-12-25')]
    u = x['host'][1]
    if 'fareharbor.com' in u and 'rallytakesthetrain-usd' not in u:
        u += ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
        x['host'] = (x['host'][0], u)
    return x

_NOPRICE = re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er.?s? (page|site)|see the host page for prices|ticketed|check with .*|tickets required|general admission)\.?$', re.I)

def card(g, x):
    return dict(g=g, slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'], venue=x['venue'], street=x['street'],
                loc=x['loc'], zip=x['zip'], geo=x['geo'], d=x['d'], when=x['when'],
                cost='No price listed by the host' if _NOPRICE.match(x['cost'].strip()) else x['cost'], free=x['free'], ages=x['ages'],
                body=x['body'], tip=x['tip'], host=tuple(x['host']), signup=x['signup'], checked=x['checked'], imported=True,
                new=False, src=x['host'][1], lat=None, lng=None, lead=x.get('lead', False))

A = []
for _cp, _xs in json.load(open(os.path.join(H, 'events_import.json'))).items():
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(card(GK[_cp], _x))

def pick(g):
    return [e for e in A if e['g'] == g]
E = A  # dryrun_sql.py reads E
