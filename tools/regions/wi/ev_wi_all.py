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

# ---------------------------------------------------------------------------------------------------------------------
# Pass 2 (Dec 10 2026, docs/wisconsin-regions.md "Pass 2"): the state guide. Its own towns are every live town page pass 1
# left (split2.json): Eau Claire with Chippewa Falls, Menomonie and Altoona, Hudson and Hammond, La Crosse and Onalaska,
# Baraboo and the Dells, Kenosha, Racine, Watertown and Beaver Dam. events_import2.json is the importer's output for them
# (publish day December 11); recheck2.json is the Dec 10 recheck of every host. The state guide also reuses the lead cards
# of the Madison, Green Bay and Janesville guides (REUSE): the same event pages, the same checks.
_RC2 = json.load(open(os.path.join(H, 'recheck2.json')))
_NO_PRICE = 'No price listed by the host'
_FIX2 = {
    'sensory-sensitive-evening-with-santa-at-baraboo-childrens-museum-wi': dict(
        when='Friday, December 18, 2026, from 5:30 pm; registration required, and the museum emails each family its time',
        d=[['2026-12-18', '17:30', '', '']], cost=_NO_PRICE,
        tip='The 5:30 to 7:30 slots were full when we checked on December 10; the museum is booking new registrations after 7:30 pm.'),
    'tree-of-light-in-downtown-wisconsin-dells-wi': dict(when='Every night, 4:30 to 11 pm, through mid-January 2027'),
    'ho-h-eau-ho-5k-and-kids-run-eau-claire-wi': dict(cost=_NO_PRICE, venue='Carson Park'),
    'holiday-hoopla-at-menomonie-market-food-co-op-eau-claire-store-wi': dict(body=[
        'Holiday Hoopla fills the Eau Claire store of the Menomonie Market Food Co-op on Saturday, December 12, 2026, from 10 am to 1 pm, with free photos with Santa, samples from local vendors and kids&rsquo; activities.',
        'Kids can do a scavenger hunt and make cards at a card-making station while the grown-ups shop for holiday gifts.']),
    'meet-santa-and-mrs-claus-at-river-bend-chippewa-falls-wi': dict(cost=_NO_PRICE, body=[
        'Santa and Mrs. Claus spend Sunday, December 20, 2026, from 11 am to 3 pm at River Bend Winery and Distillery in Chippewa Falls. Families take their own photos with the Clauses.',
        'No reservations are needed. Hot chocolate is free for kids, and the first 100 children receive a small gift.']),
    'noon-years-eve-party-at-l-e-phillips-memorial-public-library-eau-claire-wi': dict(cost=_NO_PRICE, body=[
        'The L.E. Phillips Memorial Public Library in Eau Claire holds a Noon Year&rsquo;s Eve Party in its Youth Services Department on Thursday, December 31, 2026, from 10 am to noon. The library recommends it for children in grades K to 6.',
        'Kids ring in the new year with dancing, crafts and a scavenger hunt, plus a visit to the Seasonal Train Exhibit, and the morning ends with a countdown to noon.'],
        tip='It ends at noon, so it works for kids who will not make it to midnight.'),
    'photos-with-santa-at-oakwood-mall-eau-claire-wi': dict(cost=_NO_PRICE, body=[
        'Santa is at Oakwood Mall in Eau Claire from November 27 through Christmas Eve. Most days run 11 am to 7 pm, Saturdays in December run 10 am to 9 pm, and Christmas Eve hours are 9 am to 6 pm.',
        'Families can book a 15-minute time slot online, and walk-ups are welcome every day until closing. Several families share each slot, and the schedule includes pet nights.']),
    'santas-jolly-jingle-jamboree-chippewa-falls-wi': dict(body=[
        'Stage Door Unlocked turns its Chippewa Falls playhouse into the North Pole on Saturday, December 19, 2026, with sessions at 10 am and 2 pm. Kids meet Santa and Mrs. Claus, eat cookies, drink cocoa, play reindeer games, make a holiday craft and watch a play by two silly elves.',
        'Kids&rsquo; tickets are $30 with one adult free per child, and a non-perishable food item takes $5 off. The event is a fundraiser for the theater company.']),
    'winter-wonderland-choose-and-cut-at-pleasant-valley-tree-farm-elk-mound-wi': dict(cost=_NO_PRICE, body=[
        'Pleasant Valley Tree Farm near Elk Mound opens its choose-and-cut fields daily from November 20 to December 23, 2026, 9 am to 6 pm. The family farm has grown Christmas trees for more than 30 years.',
        'Families ride a wagon to the fields, and the farm provides saws, then shakes, bales, drills and loads trees for free. The country store has a gift shop with free hot chocolate, cider and popcorn. Pets are not allowed, though service animals are.']),
    'rudolph-the-red-nosed-reindeer-the-musical-eau-claire-childrens-theatre-wi': dict(
        tip='The Saturday 10 am show suits young children best. When we checked on December 10, the Pablo Center showed few tickets left for every show and the Sunday matinee almost sold out.'),
    'schoolhouse-christmas-trolley-express-eau-claire-wi': dict(
        tip='When we checked on December 10, Saturday, December 12 was down to a few seats; Sunday the 13th and the weekend of the 19th and 20th had more. Have an answer ready for the ticket question about something only Santa would know.'),
    'seasonal-train-exhibit-at-l-e-phillips-memorial-public-library-eau-claire-wi': dict(body=[
        'Toy trains from 1906 to 1940 run on a 448-square-foot standard gauge layout in the Riverview Room, Level 3, of the L.E. Phillips Memorial Public Library. Volunteers from the Standard Gauge Module Association operate the display, which mixes original and reproduction trains and is decorated for the season.',
        'The exhibit runs December 5 through December 29, with three trains running each day or night. The night trains on Tuesday and Thursday evenings have lighted cars, and kids can pick up a scavenger hunt sheet at the door to find the hidden objects.'],
        tip='Go on a Tuesday or Thursday evening for the lighted night trains.'),
    'wakanda-wonderland-at-the-russell-j-rassbach-heritage-museum-menomonie-wi': dict(body=[
        'Wakanda Wonderland fills the Russell J. Rassbach Heritage Museum in Menomonie on Saturday, December 12, 2026, from 1 to 7 pm. The free event shows holiday trees made by local businesses and groups, and the trees stay on view through January 2, 2027.',
        'Children can do make-and-take crafts in Fulton&rsquo;s Workshop and build a hot chocolate treat. A Holiday Market of local artisans and the Sinterklaas Sweet Shop sell gifts and homemade treats, and food and drinks are for sale.']),
    'visit-with-santa-at-thorcraft-custom-kitchens-hudson-wi': dict(cost=_NO_PRICE, body=[
        'Families can visit with Santa at Thorcraft Custom Kitchens on Sunday, December 13, 2026, from noon to 3 pm. The showroom is at 512 2nd Street in the 2nd Street Crossing building in Hudson.',
        'The Hudson Area Chamber asks kids to bring their lists and parents to bring their cameras. No price is printed for the visit.']),
    'santa-at-kenosha-history-center-wi': dict(venue='Kenosha History Center', cost='Free', free=True, signup='Free; details on the host&rsquo;s page',
        when='Saturdays, December 12 and 19, 2026, 10 am to 2 pm',
        d=[['2026-11-28', '10:00', '14:00', ''], ['2026-12-12', '10:00', '14:00', ''], ['2026-12-19', '10:00', '14:00', '']],
        body=['Santa sits for photos at the Kenosha History Center, 220 51st Pl, on Saturdays, December 12 and 19, 2026, from 10 am to 2 pm. Visit Kenosha lists the visit as free, and families bring their own camera.',
              'The History Center is on Simmons Island by the harbor, a short drive from downtown Kenosha.'],
        tip='Bring your own camera or phone; there is no photographer.'),
    'santa-at-the-rhode-center-for-the-arts-kenosha-wi': dict(venue='Rhode Center for the Arts', cost=_NO_PRICE, body=[
        'Visit Kenosha&rsquo;s Santa calendar has Santa at the Rhode Center for the Arts in downtown Kenosha on Saturday, December 12, 2026, from noon to 2 pm, after his visits there on November 27 and December 5.',
        'The calendar does not list a price, so check with the Rhode Center before you go.'],
        tip='Downtown is busy on December Saturdays, so allow extra time to park.'),
    'jingle-bell-jamboree-at-the-onalaska-ymca-wi': dict(venue='Onalaska YMCA', cost=_NO_PRICE,
        when='Friday, December 11, 2026, 5 to 8 pm', tip='Crafts, games and a bounce house in one place, an easy Friday night with little ones.'),
    'skate-with-santa-at-the-omni-center-onalaska-wi': dict(host=('Jake Ramey, Realtor (the organizer)', 'https://jakerameyrealtor.com/blog/onalaskas-holiday-calendar-from-the-thanksgiving-turkey-trot-to-skate-with-santa')),
    'find-santa-passport-hunt-in-hudson-wi': dict(venue='Participating Hudson businesses'),
}
_SEE = re.compile(r'^(price not listed(, check with the venue)?|check the host.{1,12}s page|check with the .{2,30} for admission)\.?$', re.I)

def recheck2(x):
    if x['slug'] in _RC2['dropped']: return None
    x = dict(x); x['checked'] = _RC2['checked']
    if x['slug'] in _RC2['no_free']: x['free'] = False; x['cost'] = _NO_PRICE; x['signup'] = 'Details on the host&rsquo;s page'
    x.update(_FIX2.get(x['slug'], {}))
    return x

for _x in filter(None, map(recheck2, json.load(open(os.path.join(H, 'events_import2.json')))['/wisconsin-events/best-christmas-activities'])):
    _c = card('wi', _x)
    if _SEE.match(_c['cost'].strip()): _c['cost'] = _NO_PRICE
    A.append(_c)

REUSE = ['zoo-lights-madison-wi', 'holiday-express-model-train-and-flower-show-at-olbrich-botanical-madison-wi', 'cave-of-lights-at-cave-of-the-mounds-blue-mounds-wi',
         'garden-of-lights-green-bay-wi', 'timber-rattlers-holiday-lights-appleton-wi', 'nutcracker-in-the-castle-oshkosh-wi',
         'holiday-light-show-at-rotary-botanical-gardens-janesville-wi', 'home-run-holiday-lights-at-abc-supply-stadium-beloit-wi']

# the reused cards' hosts, read again in our own Chrome tab on Dec 10 (pass 1 had carried five of them): Henry Vilas Zoo (to
# December 23, $12), Olbrich (December 5 to January 3, $10), Cave of the Mounds (Thanksgiving to January 31; its page no longer
# prints the price), the Timber Rattlers ($12 Sunday to Thursday, 5 to 8:30 pm) and Visit Beloit (Wednesday to Sunday only)
import datetime as _dt
def _wed_sun(a, b, t0, t1):
    d, e, out = _dt.date.fromisoformat(a), _dt.date.fromisoformat(b), []
    while d <= e:
        if d.weekday() in (2, 3, 4, 5, 6): out.append([d.isoformat(), t0, t1, ''])
        d += _dt.timedelta(days=1)
    return out
_RECHECKED = {'zoo-lights-madison-wi', 'holiday-express-model-train-and-flower-show-at-olbrich-botanical-madison-wi', 'cave-of-lights-at-cave-of-the-mounds-blue-mounds-wi',
               'timber-rattlers-holiday-lights-appleton-wi', 'home-run-holiday-lights-at-abc-supply-stadium-beloit-wi'}
_REUSE_FIX = {
    'cave-of-lights-at-cave-of-the-mounds-blue-mounds-wi': dict(cost=_NO_PRICE),
    'home-run-holiday-lights-at-abc-supply-stadium-beloit-wi': dict(when='Wednesday to Sunday evenings, 5 to 9 pm, through January 3, 2027',
        d=[['2026-11-13', '17:00', '21:00', '']] + _wed_sun('2026-12-11', '2027-01-03', '17:00', '21:00')),
}

def pick_state():
    own = [e for e in A if e['g'] == 'wi']
    return own + [dict(e, g='wi', **dict(_REUSE_FIX.get(s, {}), **({'checked': _RC2['checked']} if s in _RECHECKED else {}))) for s in REUSE for e in A if e['slug'] == s and e['g'] != 'wi']
