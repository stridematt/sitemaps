"""Kansas: every card on the new Kansas guides and the Wichita suburb cards (Dec 10 2026, state autopilot, one pass;
docs/kansas-regions.md). Built from the event pages by tools/regions/ev_import_state.py (events_import.json; events_extra.json
restores Pancakes with Santa in Towanda, which the importer took for a copy of A Country Christmas on the same farm;
events_lead.json is the state guide's lead events from the Wichita and Topeka city guides, imported from their own event
pages) and the Dec 10 recheck of each host's page (recheck.json): dropped events are left off, carried ones keep the day
their event page was checked, the rest are dated Dec 10. Free only where the host says free.
Each guide's region module picks its cards with pick(g)."""
import os, json, re, datetime
H = os.path.dirname(os.path.abspath(__file__))
ST = 'KS'
G = '/kansas-events/{}/best-christmas-activities'
STATE = '/kansas-events/best-christmas-activities'
GK = {G.format('johnson-county'): 'jc', STATE: 'ks', G.format('wichita'): 'ict', G.format('topeka'): 'top'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))
FIRST_DAY = '2026-12-11'   # the guides publish on December 10 or 11: rows that end before this are dropped

# Dec 10 2026: event pages whose about text starts mid-sentence (Maryland lesson). The first sentence is rewritten from the
# same event page's own facts (when, where, price, ages), nothing added.
_FIRST = {
 'naughty-or-nice-games-lenexa-ks': 'The City of Lenexa holds Naughty or Nice Games at the Lenexa Rec Center, 17201 W. 87th Street Parkway, on Friday, December 11, 2026, from 6 to 8 pm, for ages 4 and up. It costs $5 for Rec Center members and $8 for nonmembers, and you register in advance.',
 'santas-nature-storytime-olathe-ks': 'Johnson County Park and Recreation District holds Santa&rsquo;s Nature Storytime at the Ernie Miller Nature Center in Olathe on Wednesday, December 16, 2026, from 10:30 to 11 am.',
 'electric-glow-at-the-arboretum-overland-park-ks': 'Electric Glow is the quieter evening at the Overland Park Arboretum and Botanical Gardens, 8909 W. 179th Street, with the light displays and none of the Luminary Walk crowd.',
 'kc-winter-wonderland-olathe-ks': 'KC Winter Wonderland is the Christmas light show at KC Pumpkin Patch, 13875 S. Gardner Road in Olathe, on Fridays, Saturdays and Sundays through December 20, 2026.',
 'candy-cane-hunt-lenexa-ks': 'The City of Lenexa holds a free Candy Cane Hunt for children 6 and under at the Old Town Activity Center, 9301 Pflumm Road, on Friday, December 18, 2026, from 9 to 11 am, with no registration. The hunt starts at 9 am.',
 'saturday-with-santa-leavenworth-ks': 'Santa visits the Leavenworth Public Library, 417 Spruce Street, on Saturday, December 12, 2026, from 10 am to noon.',
 'breakfast-with-santa-at-christmas-in-the-park-derby-ks': 'Derby Recreation serves Breakfast with Santa at Madison Avenue Central Park, 512 E. Madison Avenue, on Saturday, December 12, 2026, from 9 to 11 am, at $7 a person with registration.',
 'santas-workshop-derby-ks': 'Derby Recreation&rsquo;s Santa&rsquo;s Workshop is a free evening for kids and families at the Oaklawn Activity Center on Friday, December 18, 2026, from 6:30 to 7:15 pm.',
 'winter-wonderland-a-celebration-of-lights-benefitting-tarc-topeka-ks': 'Winter Wonderland is Topeka&rsquo;s drive-through light display for TARC, open November 25 to December 31, 2026.',
 'zoo-lights-joy-to-the-world-topeka-ks': 'Zoo Lights fills the Topeka Zoo with light displays from November 20 to December 27, 2026.',
}
# Dec 10 2026: whole cards written again from the host's own page (read today), because the event page's text was one line
_SET = {
 'the-nutcracker-a-kansas-ballet-lawrence-ks': dict(
    body=['The Lawrence Arts Center stages The Nutcracker, A Kansas Ballet at 940 New Hampshire Street: Friday, December 11, 2026 at 7 pm, then Saturday and Sunday, December 12 and 13, at 2 and 7 pm. In-person tickets are $30, and the center also sells a livestream.',
          'The show runs about an hour and a half with a 15 minute intermission, which suits younger dancers in the audience.'],
    cost='$30 in person; livestream $60', host=('Lawrence Arts Center', 'https://lawrenceartscenter.org/?p=45446'),
    tip='The 2 pm shows on Saturday and Sunday are the ones we would pick with small children.'),
 'illuminations-at-botanica-wichita-ks': dict(
    body=['Illuminations fills Botanica, The Wichita Gardens, 701 N. Amidon Street, with light and music every evening from November 23, 2026 to January 2, 2027, with entry times at 5:30, 6:30, 7:30 and 8:30 pm; the lights stay on until 10 pm.',
          'Adults are $19 ($15 for members), children 3 to 12 are $12, and children 2 and under are free.'],
    cost='Adults $19 ($15 members); ages 3 to 12 $12; 2 and under free', host=('Botanica, The Wichita Gardens', 'https://botanica.org/illuminations/'),
    tip='Book the 5:30 entry on a weeknight for the shortest lines with small children.'),
 'a-country-christmas-at-fulton-valley-farms-towanda-ks': dict(
    body=['A Country Christmas at Fulton Valley Farms in Towanda, east of Wichita, opens 17 select nights between November 27 and December 30, 2026, from 5:30 to 9 pm, last entry 8:30. Still ahead are December 11 and 12, every night December 18 to 23, and December 26 to 30.',
          'Families walk 2 million lights set to music, take photos with Santa, meet the live reindeer and catch the live Nativity at 7:30. Online general admission is $17.50 for adults and $11.50 for kids 4 to 11, and 3 and under are free.'],
    d=[[x, '17:30', '21:00', ''] for x in ['2026-12-11', '2026-12-12', '2026-12-18', '2026-12-19', '2026-12-20', '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-26', '2026-12-27', '2026-12-28', '2026-12-29', '2026-12-30']],
    when='Select nights to December 30, 2026, 5:30 to 9 pm (December 11 and 12, nightly December 18 to 23, December 26 to 30)',
    cost='$17.50 adults and $11.50 ages 4 to 11 online; 3 and under free', host=('Fulton Valley Farms', 'https://www.fultonvalleyfarms.com/'),
    tip='Plan to be there by 7:15 so you are in place for the live Nativity at 7:30.'),
 'pancakes-with-santa-at-fulton-valley-farms-towanda-ks': dict(
    body=['Fulton Valley Farms serves Pancakes with Santa on Saturdays, December 12 and 19, and on Christmas Eve, 2026, with two seatings: check in at 8:15 for breakfast from 8:30 to 9:45, or at 10:15 for 10:30 to 11:45.',
          'Breakfast is all-you-can-eat pancakes and sausage, and Santa visits each table; families then meet the reindeer and the petting zoo. Tickets are $18.50 for ages 4 and up, and children 3 and under are free.'],
    d=[['2026-12-12', '08:30', '11:45', ''], ['2026-12-19', '08:30', '11:45', ''], ['2026-12-24', '08:30', '11:45', '']],
    when='Saturdays, December 12 and 19, and Thursday, December 24, 2026, seatings at 8:30 and 10:30 am',
    cost='$18.50 ages 4 and up; 3 and under free', tip='Christmas pajamas are welcome, and the farm says so on its page.'),
 'luminary-walk-overland-park-ks': dict(
    when='Friday and Saturday, December 11 and 12, and Friday and Saturday, December 18 and 19, 2026, 5 to 9 pm'),
 'the-nutcracker-a-kansas-ballet-lawrence-ks_d': None,
}
_SET['the-nutcracker-a-kansas-ballet-lawrence-ks']['d'] = [['2026-12-11', '19:00', '', ''], ['2026-12-12', '14:00', '', ''], ['2026-12-12', '19:00', '', ''], ['2026-12-13', '14:00', '', ''], ['2026-12-13', '19:00', '', '']]
del _SET['the-nutcracker-a-kansas-ballet-lawrence-ks_d']
def _days(a, b, skip=(), t=('', '')):
    d0, out = datetime.date.fromisoformat(a), []
    while d0.isoformat() <= b:
        if d0.isoformat() not in skip: out.append([d0.isoformat(), t[0], t[1], ''])
        d0 += datetime.timedelta(days=1)
    return out
# Winter Wonderland in Topeka: closed the first three Mondays of December (the 14th and 21st are still ahead); 6 to 9 pm, to 10 pm on December 18 and 19
_SET['winter-wonderland-a-celebration-of-lights-benefitting-tarc-topeka-ks'] = dict(d=[[r[0], '18:00', '22:00' if r[0] in ('2026-12-18', '2026-12-19') else '21:00', ''] for r in _days('2026-12-11', '2026-12-31', skip=('2026-12-14', '2026-12-21'))])
# the free movie (A Christmas Story) is at 3 pm on December 12
_SET['free-holiday-movies-at-mcpherson-opera-house-ks'] = dict(d=[['2026-12-12', '15:00', '', '']])
# Knights of Lights: Fridays to Sundays to December 20, nightly December 21 to 24, then December 26, 27, 30 and 31 (no nightly hours printed)
_SET['knights-of-lights-at-the-kansas-city-renaissance-festival-bonner-springs-ks'] = dict(d=[[x, '', '', ''] for x in ['2026-12-11', '2026-12-12', '2026-12-13', '2026-12-18', '2026-12-19', '2026-12-20', '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-26', '2026-12-27', '2026-12-30', '2026-12-31']])
_NAME = [('magical light displays', 'light displays'), ('in the heart of', 'in'),
         # the Santa visits at Twinkle were dropped in the recheck (their page is gone)
         (' Families looking for a restaurant stop with a holiday setting can pair it with one of Santa&rsquo;s visits on December 5 or December 12.', '')]

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    if x['slug'] in _FIRST: x['body'] = [_FIRST[x['slug']] + ' ' + x['body'][0]] + x['body'][1:]
    x.update(_SET.get(x['slug'], {}))
    # the event page's own checking notes go
    _bad = r'inside the window|price not listed|not listed here|no price or free statement|marked price|reads as not listed'
    x['body'] = [b for b in (' '.join(s for s in re.split(r'(?<=[.])\s+', p) if not re.search(_bad, s, re.I)) for p in x['body']) if b.strip()]
    for a, b in _NAME:
        x['body'] = [p.replace(a, b) for p in x['body']]
    # a range row that starts on or after the publish day becomes one row per day (state-build-guide 5)
    rows = []
    for r in x['d']:
        if r[3] and r[0] >= '2026-12-10':
            d0 = datetime.date.fromisoformat(r[0])
            while d0.isoformat() <= r[3]: rows.append([d0.isoformat(), r[1], r[2], '']); d0 += datetime.timedelta(days=1)
        else: rows.append(r)
    x['d'] = [r for r in rows if (r[3] or r[0]) >= FIRST_DAY]
    if not x['d']: return None
    u = x['host'][1]   # FareHarbor links carry the affiliate code (Matt's standing rule)
    if 'fareharbor.com' in u and 'rallytakesthetrain-usd' not in u:
        u += ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
    x['host'] = (x['host'][0], u)
    return x

_NOPRICE = re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er(&rsquo;|.)?s? (page|site)|see the host page for prices|check the host.{1,8}s page|ticketed|check with .*|tickets required|general admission|paid admission, buy online to save)\.?$', re.I)

def card(g, x, lead=False):
    return dict(g=g, slug=x['slug'], n=x['n'], town=x['town'], tag=x['tag'], ty=x['ty'], venue=x['venue'], street=x['street'],
                loc=x['loc'], zip=x['zip'], geo=x['geo'], d=x['d'], when=x['when'],
                cost='No price listed by the host' if _NOPRICE.match(x['cost'].strip()) else x['cost'], free=x['free'], ages=x['ages'],
                body=x['body'], tip=x['tip'], host=tuple(x['host']), signup=x['signup'], checked=x['checked'], imported=True,
                new=False, src=x['host'][1], lat=None, lng=None, lead=lead)

A = []
for _f, _lead in (('events_import.json', False), ('events_extra.json', False), ('events_lead.json', True)):
    for _cp, _xs in json.load(open(os.path.join(H, _f))).items():
        for _x in filter(None, map(recheck, _xs)):
            A.append(card(GK[_cp], _x, _lead))

# the Johnson County guide's lead events, reused as cards on the state guide (the same event pages)
REUSE = ['luminary-walk-overland-park-ks', 'knights-of-lights-at-the-kansas-city-renaissance-festival-bonner-springs-ks',
         'the-twinkle-christmas-experience-at-strouds-overland-park-ks', 'olde-world-christmas-at-strawberry-hill-museum-kansas-city-ks']

def pick(g):
    out = [e for e in A if e['g'] == g]
    if g == 'ks': out += [dict(e, g='ks', lead=True) for s in REUSE for e in A if e['slug'] == s and e['g'] == 'jc']
    return out
# dryrun_sql.py and mk_fix_region.py read E: the region and state guides' own cards (lead cards belong to other guides)
E = [e for e in A if e['g'] in ('jc', 'ks') and not e['lead']]
