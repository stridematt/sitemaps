"""Wisconsin: every card on the pass 1 Wisconsin guides (Dec 9 2026, state autopilot; docs/wisconsin-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 9 recheck of each host's
page (recheck.json, from host_checks.json): dropped events are left off, carried ones keep the day their event page was
checked, the rest are dated Dec 9. Each guide's region module picks its cards with pick(g). The Milwaukee city guide takes
its suburbs' cards through flagship_cards.py.
Lead events the Milwaukee guide already carries (the East Troy Christmas trains, the Grand Geneva trolley, Old World
Wisconsin's Home for the Holidays, the Carnival of Lights) stay there only: the importer skips a card that is already on a
guide, and the trains have their own ride page."""
import os, json, re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'WI'
G = '/wisconsin-events/{}/best-christmas-activities'
GK = {G.format('madison'): 'md', G.format('green-bay'): 'gb', G.format('janesville'): 'jv'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

# duplicates found by hand: the same Children's Museum breakfast was filed twice (the museum's own page wins)
_DUP = {'breakfast-with-santa-at-the-childrens-museum-of-green-bay-wi'}

# fixes from the Dec 9 host recheck (the host's page wins over the event page)
_FIX = {
    'santas-wonderland-at-cabelas-cabelas-stores-in-sun-prairie-and-richfield-wi': dict(
        n='Santa&rsquo;s Wonderland at Cabela&rsquo;s in Sun Prairie', town='Sun Prairie', loc='Sun Prairie', zip='',
        venue='Cabela&rsquo;s Sun Prairie', street='Sun Prairie', geo='Sun Prairie, WI',
        body=['Cabela&rsquo;s runs Santa&rsquo;s Wonderland through Christmas Eve. The photo is free: a 4 by 6 studio-quality print with Santa plus a shareable video, at the Sun Prairie store (and the Richfield store north of Milwaukee).']),
    'neenah-menasha-fire-rescue-santa-neighborhood-routes-in-neenah-and-menasha-wi': dict(
        n='Neenah-Menasha Fire Rescue Santa Float', town='Neenah', loc='Neenah', venue='Neighborhood routes in Neenah and Menasha',
        street='Neenah', geo='Neenah and Menasha, WI', host=('Neenah-Menasha Fire Rescue', 'https://www.nmfire.org/santa-float%E2%80%A8/santa-float-dates-route-information/')),
    'breakfast-with-santa-in-elm-grove-wi': dict(host=('Elm Grove Junior Guild', 'https://elmgrovejuniorguild.org/event/breakfast-with-santa/')),
    # Henry Vilas Zoo lists the season to December 23 but its page prints no nightly schedule after the event page's dates
    # names that keep their place words, so the Worker's description can name them (a bare "Zoo Lights" or "Holiday Light
    # Show" reads as a generic name and is dropped; the Pennsylvania lesson)
    'holiday-light-show-at-rotary-botanical-gardens-janesville-wi': dict(n='Rotary Botanical Gardens Holiday Light Show in Janesville'),
    'zoo-lights-madison-wi': dict(n='Henry Vilas Zoo Lights in Madison', when='Friday to Sunday evenings, 4:30 to 8 pm, through December 13, 2026; the zoo lists the season to December 23, with the later nights on its ticket page'),
    # the Paine: guided tours are sold out except December 11, 26 and 28 and January 2 and 3; self-guided and candlelight tours are open
    'nutcracker-in-the-castle-oshkosh-wi': dict(tip='Guided tours were sold out when we checked on December 9 except December 11, 26 and 28 and January 2 and 3; the self-guided and candlelight tours are the easier booking.'),
}

def recheck(x):
    if x['slug'] in _RC['dropped'] or x['slug'] in _DUP: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    x.update(_FIX.get(x['slug'], {}))
    # FareHarbor links always carry the affiliate code (Matt's standing rule)
    u = x['host'][1]
    if 'fareharbor.com' in u and 'rallytakesthetrain-usd' not in u:
        u += ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
        x['host'] = (x['host'][0], u)
    return x

_NOPRICE = re.compile(r'^(not stated( on the (page|city listing|event listing))?|price not listed|no price listed on the organi[sz]er.?s? (page|site)|see the host page for prices|check the host.*s page|see organi[sz]er|prices vary|ticketed|check with .*|tickets required|general admission|pre-registration required)\.?$', re.I)

def card(g, x):
    return dict(g=g, slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'], venue=x['venue'], street=x['street'],
                loc=x['loc'], zip=x['zip'], geo=x['geo'], d=x['d'], when=x['when'],
                cost='No price listed by the host' if _NOPRICE.match(x['cost'].strip()) else x['cost'], free=x['free'], ages=x['ages'],
                body=x['body'], tip=x['tip'], host=tuple(x['host']), signup=x['signup'], checked=x['checked'], imported=True,
                new=False, src=x['host'][1], lat=None, lng=None)

IMP = json.load(open(os.path.join(H, 'events_import.json')))
A = []
for _cp, _xs in IMP.items():
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(card(GK[_cp], _x))

def pick(g):
    return [e for e in A if e['g'] == g]
E = A  # dryrun_sql.py reads E
