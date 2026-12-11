"""Alaska: every card on the Alaska state guide (Dec 10 2026, state autopilot, one pass; docs/alaska-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 10 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. Alaska had no city or region guides, so every card is on the one state guide (g='ak'). No new event pages:
the one flagship missing from the site, Christmas in Ice in North Pole, has closed (no 2026 park).
Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'AK'
GK = {'/alaska-events/best-christmas-activities': 'ak'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(price not listed|tickets required|check the host(&rsquo;|.)s page)\.?$', _re.I)
A = []
for _cp, _xs in json.load(open(os.path.join(H, 'events_import.json'))).items():
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, _xs)):
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None))
for _e in A:
    if _NOPRICE.match(_e['cost'].strip()): _e['cost'] = 'No price listed by the host'

# Left off by hand (Dec 10 2026): the Christmas Eve children's pageant at Alyeska Resort is hosted by two chapels on
# Christmas Eve (Christmas Eve services have their own directory, as South Carolina did)
_DUP = {'christmas-eve-childrens-pageant-girdwood-ak'}
A = [e for e in A if e['slug'] not in _DUP]

# Dec 10 2026: event pages whose about text starts mid-sentence (Maryland lesson); the first sentence is written from the
# same event page's own facts (name, place, dates, price), nothing added
_FIRST = {
 'an-alaskan-holiday-featuring-the-land-of-the-sweets-anchorage-ak': 'Alaska Dance Theatre presents An Alaskan Holiday featuring The Land of The Sweets at the Discovery Theatre in Anchorage on Friday, December 11 and Saturday, December 12, 2026, with a matinee on the Saturday. The second act is the company&rsquo;s own short take on The Nutcracker.',
 'anchorage-concert-chorus-family-holiday-pops-ak': 'The Anchorage Concert Chorus sings its Family Holiday Pops on Sunday, December 20, 2026, at 4 pm, with tickets from $39. The concert is at Atwood Concert Hall.',
 'take-a-photo-with-santa-anchorage-ak': 'Santa takes free photos at the Dimond Center in Anchorage from Friday, November 27 to Christmas Eve, 2026. The mall lists afternoon and evening hours starting at noon, running until 8 pm on Wednesdays through Saturdays and until 7 pm on Sundays, so check the events page for the day you plan to go.',
 'zoo-lights-anchorage-ak': 'The Alaska Zoo opens its trails after dark for Zoo Lights, 5 to 8 pm on select nights from Thanksgiving weekend to January 3. There is a polar bear bench set up for photos, which makes it an easy spot for a holiday picture with the kids.',
 'new-years-eve-fireworks-in-seward-ak': 'Seward rings in the New Year with fireworks at 8 pm on Thursday, December 31, 2026, and the Seward Chamber of Commerce lists them as a recurring event every December 31.',
 'christmas-art-camp-wasilla-ak': 'Paint Nights With Sara &amp; Co. runs a two-hour Christmas Art Camp at its Wasilla studio on Sunday, December 20, 2026. The projects move between mediums, with watercolor, oil pastel and paper crafts all on the list. It is open to ages 6 and up.',
 'christmas-stitch-paint-class-wasilla-ak': 'Paint Nights With Sara &amp; Co. holds a one-hour Christmas Stitch paint class at its Wasilla studio on Saturday, December 19, 2026. The studio lists it as family friendly with a suggested age of 5 and up, so parents can book a seat and paint alongside.',
 'every-christmas-story-ever-told-and-then-some-wasilla-ak': 'Valley Performing Arts in Wasilla stages Every Christmas Story Ever Told (And Then Some), a holiday comedy for three actors, on weekends from November 27 to December 20, 2026. The trio tries to cram in every holiday story and character they can remember, from the Grinch to Frosty the Snowman, with wild costumes and special effects. Valley Performing Arts presents the comedy with original music by Will Knapp.',
 'little-monkeys-christmas-shop-wasilla-ak': 'Spunky Monkey Alaska in Wasilla opens a Little Monkeys Christmas Shop for kids only. Children shop on their own for the people on their gift list, nothing in the sale costs more than $10, and snacks are part of the afternoon.',
 'photos-with-santa-wasilla-ak': 'Black Birch Books in Wasilla hosts Photos With Santa on Saturday, December 12, 2026. One booking covers a group of any size, and the store welcomes every pet too, parakeets included.',
 'pictures-with-santa-wasilla-ak': 'Spunky Monkey Alaska in Wasilla hosts free Pictures with Santa on Sunday, December 13, 2026. While you wait, there is a hot cocoa bar and a supply of warm cookies.',
 'snowman-ornament-paint-night-wasilla-ak': 'Paint Nights With Sara &amp; Co. holds a Snowman Ornament Paint Night at its Wasilla studio, where each painter finishes a snowman ornament painting in acrylic on an 11x14 canvas. The studio lists it as family friendly, but with a minimum age of 12 it is one for parents with tweens and teens.',
 'tree-rex-paint-class-wasilla-ak': 'Paint Nights With Sara &amp; Co. holds a one-hour Tree Rex paint class at its Wasilla studio on Sunday, December 13, 2026. The suggested age is 5 and up, and the small canvas keeps the project manageable for a first-time painter.',
}
for _e in A:
    if _e['slug'] in _FIRST: _e['body'] = [_FIRST[_e['slug']]] + _e['body'][1:]

# Dec 10 2026 (recheck no_free): the host pages print no spectator fee, so the "free" lines the event pages added go
_NF = [(' and it is free to watch', ''), ('Watching is free. ', ''), ('Watching is free.', ''), ('It is free to watch. ', ''), ('It is free to watch.', ''),
       ('A boat parade is a public show that anyone can watch from the shore, so we list it as free, and the museum&rsquo;s page is the host source for the schedule. ', ''),
       ('free to attend', 'open to the public'), ('free to watch', 'open to watch'), ('Admission is free. ', ''), ('Admission is free.', '')]
for _e in A:
    if _e['slug'] in _RC['no_free']:
        for _a, _b in _NF:
            _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

FIRST_DAY = '2026-12-11'   # the guide publishes on December 10 or 11: cards whose last date is December 10 are left off

def _live(e):
    return max((r[3] or r[0]) for r in e['d']) >= FIRST_DAY

# Alaska pass 2 (Dec 10 2026, docs/alaska-regions.md "Pass 2"; Matt: "make sure we didn't get lazy here"): Anchorage, Eagle
# River and Girdwood (the Municipality of Anchorage) get a region guide of their own. Their cards move off the state guide; the
# state guide keeps the Mat-Su Valley, Fairbanks and North Pole, the Kenai Peninsula, Kodiak and Juneau, and reuses the
# Anchorage guide's biggest events (REUSE, the same event pages).
ANC_T = {'Anchorage', 'Eagle River', 'Girdwood', 'Chugiak'}
for _e in A:
    if _e['g'] == 'ak' and _e['town'] in ANC_T: _e['g'] = 'anc'
REUSE = ['brighter-winter-nights-anchorage-ak', 'zoo-lights-anchorage-ak', 'santa-skis-free-day-at-alyeska-resort-girdwood-ak', 'new-years-eve-torchlight-parade-and-fireworks-girdwood-ak']

def pick(g):
    out = [e for e in A if e['g'] == g and _live(e)]
    if g == 'ak': out += [dict(e, g='ak') for s in REUSE for e in A if e['slug'] == s]
    return out
E = A   # dryrun_sql.py seeds every card

# Dec 10 2026: the Zoo Lights event page's "when" line named only its Fridays; its date list and text (the zoo's own page)
# give weekends to December 13, then every night from December 18 to January 3 except Christmas Day
for _e in A:
    if _e['slug'] == 'zoo-lights-anchorage-ak':
        _e['when'] = 'Friday to Sunday through December 13, then nightly December 18, 2026 to January 3, 2027 (closed Christmas Day), 5 to 8 pm'
