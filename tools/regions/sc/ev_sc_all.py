"""South Carolina: every card on the South Carolina guides (Dec 10 2026, state autopilot, one pass; docs/south-carolina-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 10 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. ev_new.py adds the two flagship events the site was missing. Each guide's region module picks its cards with
pick(g). Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'SC'
GK = {'/south-carolina-events/lowcountry/best-christmas-activities': 'lc', '/south-carolina-events/grand-strand/best-christmas-activities': 'gs',
      '/south-carolina-events/midlands/best-christmas-activities': 'mid', '/south-carolina-events/best-christmas-activities': 'sc'}
_RC = json.load(open(os.path.join(H, 'recheck.json'))) if os.path.exists(os.path.join(H, 'recheck.json')) else {'dropped': {}, 'carried': [], 'no_free': [], 'checked': '2026-12-10'}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|per vehicle|drop-in|ticketed(, see website)?|no registration listed|see the host page for prices|no price listed on the organi[sz]er.?s? (page|site)|tickets required|general admission|check the host(&rsquo;|.)s page)\.?$', _re.I)
# Left off by hand (Dec 10 2026): a Christmas Eve church pageant (Christmas Eve services have their own directory) and the
# Hanahan tree lighting, which was December 4 (its date row ran on to December 11 by mistake).
_DUP = {'family-christmas-eve-pageant-at-church-of-the-holy-cross-sullivans-island-sc',
        'christmas-tree-lighting-and-holiday-vendor-market-at-hanahan-amphitheater-sc',
        # its one date left (December 16) is another winter holiday's week; the Christmas session was December 2
        'holidays-heard-round-the-world-at-main-street-childrens-museum-rock-hill-sc'}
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
    if _NOPRICE.match(_e['cost'].strip()): _e['cost'] = 'No price listed by the host'
    if _e['town'].isupper(): _e['town'] = _e['town'].title(); _e['loc'] = _e['town']

# Dec 10 2026: names and phrases the importer left awkward or the gate flags (filled in after the import)
_NAME = [('an international cast, whimsical puppetry,', 'an international cast, puppetry,'), ('to a Vermont lodge', 'to a country inn'),
         ('conjures magic out of milk and cookies', 'conjures tricks out of milk and cookies'), ('a seasonal magic extravaganza', 'a seasonal illusion show'),
         ('Stories &amp; STEM: Snowflake Science. (grades 1-5)', 'Stories and STEM: Snowflake Science (grades 1 to 5)'),
         ('in the heart of', 'in'), ('through the heart of', 'through')]
for _e in A:
    for _a, _b in _NAME:
        _e['n'] = _e['n'].replace(_a, _b); _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

# Dec 10 2026: event pages whose about text starts mid-sentence (Maryland lesson); the first sentence is rewritten from the
# same event page's own facts (route, hours, what kids can do), nothing added
_FIRST = {
 'christmas-in-the-creek-parade-goose-creek-sc': 'The Christmas in the Creek Parade rolls along St. James Avenue in Goose Creek on Saturday, December 12, 2026, from 9:30 to 11:30 am, with local floats, groups and businesses.',
 'lego-club-challenge-snowflake-building-salem-sc': 'Oconee County Public Library holds a LEGO Club Challenge on Monday, December 21, 2026, from 4 to 5 pm. It is free and for ages 6 to 11.',
 'holiday-lights-and-tree-at-shelter-cove-towne-centre-hilton-head-island-sc': 'Shelter Cove Towne Centre on Hilton Head Island lights its center and a 28-foot tree daily through January 7, 2027 Families can drive through or stroll the walkable center, and the tree makes an easy backdrop for a holiday photo with the kids.',
 'mount-pleasant-christmas-light-parade-sc': 'The Town of Mount Pleasant&rsquo;s Christmas Light Parade runs along Coleman Boulevard on Sunday, December 13, 2026, from 5:30 to 8 pm, with lighted floats, marching bands and the Mount Pleasant Police Motorcycle show. Santa closes the parade riding a Mount Pleasant firetruck, which is the moment most little ones wait for along the curb.',
 'mount-pleasant-holiday-market-and-craft-show-sc': 'The Town of Mount Pleasant holds its Holiday Market and Craft Show at the Farmers Market Pavilion, 645 Coleman Boulevard, on Saturday, December 12, 2026, from 11 am to 4 pm, with local craft and art vendors and homemade holiday treats. Kids get balloon art, caricature drawings, live entertainment and a visit from Santa, and both admission and parking are free.',
 'family-palooza-visit-with-santa-west-columbia-sc': 'Santa visits the Lexington County Public Library in West Columbia on Friday, December 11, 2026, from 3:30 to 5 pm. Families can meet him, share wishes and take photos their own way, so bring a camera or phone and skip the photo package lines found at malls.',
}
for _e in A:
    if _e['slug'] in _FIRST: _e['body'] = [_FIRST[_e['slug']]] + _e['body'][1:]

# Dec 10 2026: the Indian Land parade's organizer prints no spectator fee, and the event page called the parade free on that
# inference alone ("No price listed" is not free; Matt's rule). Its D1 free flag goes to NULL in sc-all.sql.
_NOTFREE = {'indian-land-christmas-parade-and-tree-lighting-at-crossridge-center-sc'}
for _e in A:
    if _e['slug'] in _NOTFREE:
        _e['free'] = False; _e['cost'] = 'No spectator fee printed by the organizer'; _e['signup'] = 'Details on the host&rsquo;s page'
        _e['body'] = [x.replace(' The organizer&rsquo;s page does not print a spectator fee, and a public parade is free on Rally.', '') for x in _e['body']]

# Dec 10 2026 (recheck no_free): sentences that called these free on the event page's own inference go
_NF = [('Parade entry is free for groups that register with the chamber, and admission to watch is free.', 'Groups register with the chamber to march.'),
       ('this is one of several free Santa visits the county library system offers in December', 'this is one of several Santa visits the county library system offers in December'),
       ('Watching a parade from the sidewalk is free. ', ''), ('Watching a parade from the sidewalk is free.', '')]
for _e in A:
    for _a, _b in _NF:
        _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

# Dec 10 2026 (browser recheck): Winter Wonderland at The Beach has its own site now (Myrtle Beach Downtown Alliance), which says
# the Boardwalk is free to walk; the card links it and says so. Its D1 free flag goes to 1 in sc-all.sql.
_WW = 'https://www.winterwonderlandatthebeach.com/'
for _e in A:
    if _e['slug'] == 'winter-wonderland-at-the-beach-myrtle-beach-sc':
        _e['host'] = ('Myrtle Beach Downtown Alliance', _WW); _e['src'] = _WW; _e['free'] = True
        _e['cost'] = 'Free to walk the Boardwalk'; _e['signup'] = 'Free; details on the host&rsquo;s page'

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

from ev_new import NEW as _NEW
A += [dict(e) for e in _NEW]
# the region guides' lead events, reused as cards on the state guide (the same event pages)
REUSE = ['holiday-festival-of-lights-charleston-sc', 'aquarium-aglow-at-the-south-carolina-aquarium-charleston-sc',
         'christmas-at-boone-hall-plantation-mount-pleasant-sc', 'mount-pleasant-christmas-light-parade-sc',
         'nights-of-a-thousand-candles-at-brookgreen-gardens-murrells-inlet-sc', 'the-great-christmas-light-show-little-river-sc',
         'fireflies-holiday-lights-columbia-sc', 'swan-lake-fantasy-of-lights-sumter-sc']
FIRST_DAY = '2026-12-11'   # the guides publish on December 10 or 11: cards whose last date is December 10 are left off

def _live(e):
    return max((r[3] or r[0]) for r in e['d']) >= FIRST_DAY

def pick(g):
    out = [e for e in A if e['g'] == g and _live(e)]
    if g == 'sc': out += [dict(e, g='sc', new=False) for s in REUSE for e in A if e['slug'] == s]   # reused cards: their pages are made by their own guide's SQL
    return out
E = A   # dryrun_sql.py seeds every card
