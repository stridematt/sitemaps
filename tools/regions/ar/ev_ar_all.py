"""Arkansas: every card on the new Arkansas guides and the Little Rock suburb cards (Dec 10 2026, state autopilot, one pass;
docs/arkansas-regions.md; copied from tools/regions/ks/ev_ks_all.py). Built from the event pages by
tools/regions/ev_import_state.py (events_import.json; events_extra.json restores five events the importer could not read:
TheatreSquared's Family Edition, Zing in the New Year at the Amazeum, Characters, Cocoa and Cookies in Searcy and the West
Memphis Christmas Parade, each written from its host's page today; events_lead.json is the state guide's lead events from the
Little Rock city guide, imported from their own event pages) and the Dec 10 recheck of each host's page (recheck.json): dropped
events are left off, carried ones keep the day their event page was checked, the rest are dated Dec 10. Free only where the
host says free. Argentina's -ar event pages are not Arkansas and never enter this file.
Each guide's region module picks its cards with pick(g)."""
import os, json, re, datetime
H = os.path.dirname(os.path.abspath(__file__))
ST = 'AR'
G = '/arkansas-events/{}/best-christmas-activities'
STATE = '/arkansas-events/best-christmas-activities'
GK = {G.format('northwest-arkansas'): 'nwa', STATE: 'ar', G.format('little-rock'): 'lr'}
_RC = json.load(open(os.path.join(H, 'recheck.json')))
FIRST_DAY = '2026-12-11'   # the guides publish on December 10 or 11: rows that end before this are dropped

# Dec 10 2026: event pages whose about text starts mid-sentence (Maryland lesson), rewritten from the same page's own facts.
_FIRST = {
 'glowild-little-rock-ar': 'GloWild is the Little Rock Zoo&rsquo;s lantern festival, 1 Zoo Drive.',
 'the-snowman-a-family-concert-fayetteville-ar': 'The Symphony of Northwest Arkansas plays The Snowman: A Family Concert at Baum Walker Hall in the Walton Arts Center, 495 W. Dickson Street, on Sunday, December 13, 2026, at 2 pm, with tickets at $10.',
 'a-very-sona-christmas-fayetteville-ar': 'The Symphony of Northwest Arkansas holds A Very SoNA Christmas at the Walton Arts Center, 495 W. Dickson Street in Fayetteville, on Saturday, December 12, 2026.',
 'bentonville-christmas-parade-ar': 'The Bentonville Christmas Parade rolls through downtown Bentonville on Saturday, December 12, 2026, at 6 pm.',
 'rogers-historical-museum-holiday-open-house-ar': 'The Rogers Historical Museum, 322 South 2nd Street, holds its free Holiday Open House on Saturday, December 12, 2026, from 10 am to 2 pm.',
 'the-nutcracker-by-ozark-ballet-theater-springdale-ar': 'Ozark Ballet Theater dances The Nutcracker at the Pat Walker Theater at Springdale High School, 1103 W. Emma Avenue, on Friday, December 18, 2026 at 7 pm and on Saturday and Sunday, December 19 and 20, at 2 pm.',
 'winter-mini-festival-at-springdale-public-library-ar': 'The Springdale Public Library holds a Winter Mini Festival in its Children&rsquo;s Department, 405 S. Pleasant Street, on Saturday, December 12, 2026, from 10:30 am to noon.',
 'elf-on-the-shelf-downtown-scavenger-hunt-springdale-ar': 'The Downtown Springdale Alliance hides elves in downtown shops for an Elf on the Shelf scavenger hunt that runs from December 7 to December 25, 2026.',
 'international-hot-cocoa-crawl-springdale-ar': 'The Downtown Springdale Alliance runs an International Hot Cocoa Crawl through downtown Springdale on Friday, December 11, 2026, from 5 to 8 pm.',
 'december-crafts-and-cookies-day-fort-smith-ar': 'The Dallas Street Branch of the Fort Smith Public Library, 8100 Dallas Street, holds a free Crafts and Cookies Day on Wednesday, December 16, 2026.',
 'fort-smith-public-library-24th-annual-holiday-open-house-ar': 'The Fort Smith Public Library holds its 24th annual Holiday Open House at the Main Library, 3201 Rogers Avenue, on Sunday, December 13, 2026, from 1 to 5 pm.',
 'holiday-in-whoville-van-buren-ar': 'The Old Town Merchants Association turns Van Buren&rsquo;s historic Main Street into Holiday in Whoville on Saturday, December 12, 2026, from 10 am to 3 pm.',
 'noon-years-eve-at-the-main-library-fort-smith-ar': 'The Fort Smith Public Library holds Noon Year&rsquo;s Eve in the Main Library&rsquo;s Community Room, 3201 Rogers Avenue, on Thursday, December 31, 2026, from 11:30 am to 12:15 pm.',
 'pajama-party-with-santa-fort-smith-ar': 'Central Mall, 5111 Rogers Avenue in Fort Smith, holds a Pajama Party with Santa in Center Court on Friday, December 18, 2026, from 10 am to 8 pm.',
 'photos-with-santa-at-central-mall-fort-smith-ar': 'Santa takes photos in Center Court at Central Mall, 5111 Rogers Avenue in Fort Smith, from November 27 to December 24, 2026.',
 'santa-cares-sensory-friendly-santa-visit-fort-smith-ar': 'Central Mall in Fort Smith holds Santa Cares, a sensory-friendly Santa visit in Center Court, on Tuesday, December 15, 2026, from 11 am to noon.',
 'van-buren-christmas-parade-ar': 'The Van Buren Christmas Parade comes down historic Main Street on Saturday, December 12, 2026, at 6 pm.',
 'van-burens-christmas-at-the-parks-ar': 'Van Buren&rsquo;s Christmas at the Parks lights Freedom Park downtown and Dr. Louis Peer Memorial Park from November 20, 2026 to January 1, 2027.',
 'preschool-storytime-christmas-hot-springs-ar': 'The Garland County Library, 1427 Malvern Avenue in Hot Springs, holds a Christmas preschool storytime on Monday, December 21, 2026.',
 'preschool-storytime-reindeer-hot-springs-ar': 'The Garland County Library, 1427 Malvern Avenue in Hot Springs, holds a reindeer preschool storytime on Monday, December 14, 2026.',
 'christmas-at-the-park-jonesboro-ar': 'Christmas at the Park lights Joe Mack Campbell Park, 600 Harry Drive in Jonesboro, every night from November 26 to December 24, 2026, from 5:30 pm.',
 'delta-symphony-orchestra-jonesboros-sounds-of-christmas-ar': 'The Delta Symphony Orchestra plays Jonesboro&rsquo;s Sounds of Christmas at the Fowler Center at Arkansas State University on Sunday, December 13, 2026.',
 'h-and-m-homemade-creations-christmas-market-jonesboro-ar': 'H and M Homemade Creations holds a Christmas market at the Gamble Home, 5036 US 49 North in Jonesboro, on Saturday, December 12, 2026, from 10 am to 6 pm.',
 'judd-hill-farmers-market-christmas-market-jonesboro-ar': 'The Judd Hill Farmers&rsquo; Market, 3350 Aggie Road in Jonesboro, holds its last Christmas market of the year on Saturday, December 19, 2026, from 9 am to 2 pm.',
 'noon-years-celebration-featuring-momandpop-jonesboro-ar': 'The Craighead County Jonesboro Public Library holds a Noon Year&rsquo;s Celebration on Thursday, December 31, 2026, from 11 am to noon.',
 'scrooge-the-musical-jonesboro-ar': 'The Foundation of Arts stages Scrooge the Musical at The Forum, 115 E. Monroe Avenue in Jonesboro, from Friday, December 18 to Monday, December 21, 2026.',
 'toons-and-treats-jonesboro-ar': 'The Craighead County Jonesboro Public Library holds Toons and Treats, a holiday cartoon morning, on Wednesday, December 23, 2026, from 10 am to noon.',
 'gingerbread-storytime-bryant-ar': 'The Saline County Library holds a Gingerbread Storytime at the Mabel Boswell Memorial Library in Bryant, with gingerbread stories first.',
 'grinchmas-at-kassis-cookies-conway-ar': 'The Grinch visits Kassi&rsquo;s Cookies in Conway for Grinchmas.',
 'popcorn-and-pages-a-little-women-christmas-program-conway-ar': 'The Faulkner County Library in Conway holds Popcorn and Pages, a Little Women Christmas program that opens with a reading from the book.',
 'furry-photos-with-santa-north-little-rock-ar': 'Santa poses with pets on the back porch of the Argenta Public Library in North Little Rock during the Third Friday Art Walk.',
}
# Dec 10 2026: cards set again from the host's own page (read today)
_SET = {
 'lights-of-the-ozarks-fayetteville-ar': dict(
    n='Lights of the Ozarks', tag='Christmas lights', ty='lights', street='Downtown Square', zip='72701',
    d=[['2026-11-20', '17:00', '', '2027-01-01']],
    when='Nightly to January 1, 2027, 5 pm to 1 am', cost='Free and open to the public', free=True,
    body=['Lights of the Ozarks, powered by SWEPCO, covers Fayetteville&rsquo;s historic Downtown Square in lights every night from November 20, 2026 to January 1, 2027, from 5 pm to 1 am. Experience Fayetteville says it is free and open to the public.',
          'Santa visits the Square from 6 to 8 pm on Fridays, December 11 and 18 (his own card on this guide), and a letter to Santa mailbox sits in front of the Visitors Center on Block Avenue.'],
    tip='Come on a Friday between 6 and 8 pm and the lights and a free Santa visit fit into one evening.',
    host=('Experience Fayetteville', 'https://www.experiencefayetteville.com/experience/lights-of-the-ozarks'), checked='2026-12-10'),
 'stewart-family-christmas-lights-fayetteville-ar': dict(town='Fayetteville', n='Stewart Family Christmas Lights', venue='Stewart family farm', street='4279 E. Wyman Road'),
 'holiday-lights-hot-springs-ar': dict(n='Holiday Lights at Garvan Woodland Gardens'),
 'holiday-express-pajama-train-springdale-ar': dict(body=['The Arkansas and Missouri Railroad runs the Holiday Express Pajama Train from its depot at 306 East Emma Avenue in Springdale, a one hour round trip through the Ozark foothills in vintage railcars with lights, decorations and Christmas music.',
    'Still ahead in 2026 are December 12 to 16, 18 and 19, with several departures a day; tickets and times are booked through the railroad&rsquo;s online calendar.']),
 'the-nutcracker-spectacular-little-rock-ar': dict(
    d=[['2026-12-11', '19:30', '', ''], ['2026-12-12', '14:30', '', ''], ['2026-12-12', '19:30', '', ''], ['2026-12-13', '14:30', '', '']],
    when='Friday, December 11, 7:30 pm; Saturday, December 12, 2:30 and 7:30 pm; Sunday, December 13, 2:30 pm, 2026'),
}
def _days(a, b, skip=(), t=('', '')):
    d0, out = datetime.date.fromisoformat(a), []
    while d0.isoformat() <= b:
        if d0.isoformat() not in skip: out.append([d0.isoformat(), t[0], t[1], ''])
        d0 += datetime.timedelta(days=1)
    return out
_NAME = [('magical', 'festive'), ('in the heart of', 'in')]

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']:
        x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
        _nf = lambda p: ' '.join(t for t in re.split(r'(?<=[.])\s+', p) if not re.search(r'\bfree\b', t, re.I))
        x['body'] = [_nf(p) for p in x['body']]; x['tip'] = _nf(x['tip']) or 'Check the host&rsquo;s page before you go.'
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
        if r[3] and r[0] > '2026-12-10':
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

# the Northwest Arkansas guide's lead events, reused as cards on the state guide (the same event pages)
REUSE = ['lights-of-the-ozarks-fayetteville-ar', 'the-light-show-nwa-fayetteville-ar', 'zing-in-the-new-year-at-the-amazeum-bentonville-ar']

# Arkansas pass 2 (Dec 10 2026, docs/arkansas-regions.md "Pass 2"; Matt: "make sure we didn't get lazy here"): Fort Smith and
# Van Buren get a region guide of their own (13 cards on December 12, the Fort Smith town page 812 impressions). Their cards move
# off the state guide; the state guide reuses the two Fort Smith leads that run past the first weekend (REUSE_FS).
FS_T = {'Fort Smith', 'Van Buren', 'Alma', 'Barling', 'Greenwood'}
for _e in A:
    if _e['g'] == 'ar' and _e['town'] in FS_T and not _e['lead']: _e['g'] = 'fs'
REUSE_FS = ['van-burens-christmas-at-the-parks-ar', 'holiday-express-train-at-creekmore-park-fort-smith-ar']

def pick(g):
    out = [e for e in A if e['g'] == g]
    if g == 'ar': out += [dict(e, g='ar', lead=True) for s in REUSE for e in A if e['slug'] == s and e['g'] == 'nwa']
    if g == 'ar': out += [dict(e, g='ar', lead=True) for s in REUSE_FS for e in A if e['slug'] == s and e['g'] == 'fs']
    return out
# dryrun_sql.py and mk_fix_region.py read E: the region and state guides' own cards (lead cards belong to other guides)
E = [e for e in A if e['g'] in ('nwa', 'ar', 'fs') and not e['lead']]
