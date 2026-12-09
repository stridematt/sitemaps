# Three Rivers Rambler (Knoxville TN): Dec 8 2026 upgrade into the A&M (amx) design, RULE ZERO + RULE ONE.
# Not Museum Verified, no kids mode. RULE ZERO: flip book, Bring Rally along, Amazon card and generic coloring box removed.
# Kept: crumb, meta, badges, highlights, glance, contact, passport row, Don't miss, Only here, nearby, more for train
# families, claim box, sources, cross-links, and every fact of the old page (rewritten into the new sections).
import json, re, html as H, datetime as DT
SLUG = 'three-rivers-rambler-knoxville-tennessee'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open(W + 'am.html').read()
CAL = json.load(open(W + 'fh/cal_all.json'))

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
TAG = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def fhx(co, path, label, cls='amx-btn', key=''):
    return (f'<a class="{cls}" href="https://fareharbor.com/embeds/book/{co}/items/{path}{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
fh = lambda path, label, cls='amx-btn', key='': fhx('threeriversrambler', path, label, cls, key)
ITEM, GIFT = 335543, 335556
SITE = 'https://www.threeriversrambler.com/'
SQ = 'https://images.squarespace-cdn.com/content/v1/56bd632ae32140f8584b2913/'
sq = lambda p, w=1500: f'{SQ}{p}?format={w}w'
FS = 'https://cdn.filestackcontent.com/'
fsimg = lambda hdl, w=1200: f'{FS}resize=width:{w}/{hdl}'
CR = 'Three Rivers Rambler'
def photo(src, w, h, alt, cap, credit=CR):
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
RIDE_PAGE = '/christmas-train-rides/tennessee/christmas-lantern-express-knoxville'
HIW_PAGE = '/christmas-train-rides/tennessee/santas-hiwassee-holiday-delano'
PHONE = '(865) 524-9411'
P_LINDY = sq('1456259504581-YQLBSRI7VL6FUZ3UOZ90/IMG_0639.JPG')
P_STEAM = sq('1762800566111-TEYF4F5XQ432NHBILON0/DSCF5900.JPG')
P_WL = sq('1762801280423-JRPKORW6S9TCSOSX9FT4/thumbnail__DSC3479.jpg')
P_RIVER = sq('1456242732968-LF4V4KLM8CC2XZB4RYG9/3RR+view+from+bridge')
P_SNOW = sq('1457461460085-B3SQE047ARZ3RO862XY9/203-+Christmas+card.JPG')
P_FARM = sq('1546617184153-1F5HAAQ4TSS2TCCXCKQD/farm+shot.jpg', 1280)
P_154 = sq('1546617177405-L0IYAT93N3QU0O2ER9JW/11.28.2018+154+moving+image+high+res.png.jpg')

# ---------- pieces kept from the original ----------
badges = between(O, '<p class="rtt-mu-badges">', '</p>')
hl = between(O, '<ul class="rtt-mp-hl"', '</ul>')
glance = between(O, '<div class="rtt-route-facts rtt-mp-glance">', '</dl>') + '</div>'
contact = between(O, '<div class="rtt-mp-contact" id="contact">', '</div></div></div>')[:-len('</div>')]
prow = between(O, '<p class="rtt-mp-row">', '</span></span></p>')
dm = between(O, '<div class="rtt-mp-dm">', '</ol></div>')
only = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>')
more = between(O, '<div class="rtt-route-more">', '</ul></div>')
claim = between(O, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</p></div>')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
XL = O[O.index('<!-- rtt-crosslinks -->'):]
for bad in ['coloring', 'amazon.com', 'rtt-mp-cb']:
    assert bad not in more + claim + near + XL + dm + only + prow + contact + glance, bad
assert glance.count('<div') == glance.count('</div>') and contact.count('<div') == contact.count('</div>')

hl = re.sub(r'(<ul class="rtt-mp-hl"[^>]*>)', r'\1<li>Lantern Express 2026 sold out, waitlist open</li>', hl, count=1)
def dd(name, val):
    global glance
    new, n = re.subn(r'(<dt>' + name + r'</dt><dd>)[^<]*(</dd>)', lambda m: m.group(1) + val + m.group(2), glance)
    assert n == 1, name; glance = new
dd('Hours', 'No regular depot hours. Christmas Lantern Express departures at 9:15 am, 12:30 pm and 3:45 pm on its December dates, through December 23, 2026; boarding opens 20 minutes before each train')
dd('Admission', '2026 Christmas Lantern Express: adults $60, seniors 55+ $55, children 5 to 14 $40, toddlers 2 to 4 $20, infants free with an adult ticket; groups of 15 or more call for pricing')
dd('Seasonal events', 'Christmas Lantern Express (November and December), school field trip days in December, private charters by arrangement')
dd('Accessibility', 'Two accessible parking spaces beside the depot and an accessible depot restroom. The 1925 cars take standard, non-motorized wheelchairs under 25 inches wide into the enclosed coaches; a wheelchair lift reaches the train and the open air car is open to everyone. Train restrooms have limited access')
assert '25 inches' in glance and '3:45 pm' in glance

near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
nh = re.search(r'<h2 id="nearby">.*?</h2>', near).group(0)
near = one(near, nh, '<h2 id="nearby">Other rails within an hour of the depot</h2>')
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Oak Ridge, west of the city, has two of the closest: the <a href="/museums/secret-city-scenic-excursion-train-oak-ridge-tennessee">Secret City Scenic Excursion Train</a> about 19 miles away and the <a href="/museums/southern-appalachia-railway-museum-oak-ridge-tennessee">Southern Appalachia Railway Museum</a> at about 25. Head the other way toward the Smokies and the <a href="/museums/dollywood-express-pigeon-forge-tennessee">Dollywood Express</a> in Pigeon Forge is about 26 miles out. The whole state is on our <a href="/museums/train-museums-tennessee">Tennessee train museum map</a>.</p>')

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 13 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Three Rivers Rambler is Knoxville&rsquo;s Christmas steam train, an 11-mile run in 1925 coaches from a depot near the University of Tennessee to the trestle where the French Broad and Holston become the Tennessee River. '
        'Every 2026 Christmas Lantern Express is sold out, but each departure still takes waitlist names.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
def day(d):
    x = DT.date.fromisoformat(d); return x.strftime('%a, %b ') + str(x.day)
HR = {'09:15': '9:15 am', '12:30': '12:30 pm', '15:45': '3:45 pm'}
days = {}
for t, a in CAL.items():
    if t[:10] >= '2026-12-09': days.setdefault(t[:10], []).append((t[11:16], a))
assert all(a['is_sold_out'] and a['is_waitlist'] for v in days.values() for _, a in v), 'a Lantern train reopened'
n_dep = sum(len(v) for v in days.values())
assert n_dep == 22, n_dep
power = {d: v[0][1]['headline'].split()[0] for d, v in days.items()}
assert all(all(a['headline'] == v[0][1]['headline'] for _, a in v) for v in days.values())
rows = ''
for d, v in sorted(days.items()):
    kind = 'Steam, Lindy' if power[d] == 'Steam' else 'Diesel'
    rows += (f'<li class="trr-{power[d].lower()}"><b>{day(d)}<i>{kind}</i></b><span>' + ''.join(
        fh(f'{ITEM}/availability/{a["pk"]}/book/', f'{HR[t]} <small>waitlist</small>', 'amx-chip', f'wl-{d[8:10]}-{t[:2]}') for t, a in sorted(v)) + '</span></li>')
grid = '<ul class="amx-cal trr-board" role="list">' + rows + '</ul>'
n_steam = sum(len(v) for d, v in days.items() if power[d] == 'Steam')
steam_days = ', '.join(day(d) for d in sorted(days) if power[d] == 'Steam')
diesel_days = ', '.join(day(d) for d in sorted(days) if power[d] != 'Steam')

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="trr-xmas-h"><h2 id="trr-xmas-h">The Lantern Express sold out, the waitlist did not</h2>
<p>For two hours each December, Knoxville&rsquo;s freight short line becomes a holiday train. Cars are hung with decorations, the crew pours complimentary hot chocolate and hands out gingerbread men, and local celebrity readers gather riders round for <i>The Christmas Lantern</i>, a book by Karen C. Bishop. The railroad promises a special guest in red on every Christmas Lantern Express, so the visit from Santa is not a matter of luck. Outside the windows the train follows the Tennessee River upstream to the Three Rivers Trestle and back.</p>
<h3 class="amx-h3">Steam weekends, diesel weekdays</h3>
<p>We read the railroad&rsquo;s FareHarbor calendar on December 8, 2026. All {n_dep} departures left between December 12 and 23 are sold out, yet FareHarbor keeps a waitlist on every one: tap a time and it asks for your contact details for that train. FareHarbor also tags each date with its power. The {n_steam} trains on {steam_days} are listed as steam, which this year means Lindy, engine No. 203; {diesel_days} are diesel days.</p>
{grid}
<p class="amx-note">Times are 9:15 am, 12:30 pm and 3:45 pm, except Friday, December 18 (12:30 and 3:45 only) and Wednesday, December 23 (9:15 and 12:30). The railroad&rsquo;s tickets are non-refundable and cannot be exchanged, so a seat only comes back when a holder cancels or the railroad releases one. Calls to {PHONE} reach the depot for anything the calendar cannot answer.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>hours, all ages</span></div><div class="amx-trip__b"><h3>Christmas Lantern Express</h3><p class="amx-trip__k">Through December 23, 2026; adults $60, seniors 55+ $55, children 5 to 14 $40, toddlers 2 to 4 $20, infants free</p><p>A round trip from the depot at 2560 University Commons Way, roughly two hours with boarding 20 minutes before departure. The cars have mounted heaters, one car is a covered open air car, and concessions are sold aboard, though you may bring your own snacks and drinks without alcohol. The railroad says it always tries to run with the locomotive listed, but historic engines do not always cooperate, so power can change.</p><div class="amx-trip__act">{fh(f"{ITEM}/calendar/2026/12/", "Lantern Express calendar", "amx-btn amx-btn--go", "lantern")}<a class="amx-btn" href="{RIDE_PAGE}">Our Lantern Express guide</a></div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>22</b><span>Santa trains with seats</span></div><div class="amx-trip__b"><h3>A Santa train that still has room</h3><p class="amx-trip__k">Santa&rsquo;s Hiwassee Holiday, Tennessee Valley Railroad, Delano; December 12 to 22, 2026</p><p>If the waitlist feels like a long shot, the Tennessee Valley Railroad runs a Santa train along the Hiwassee River from Delano, near Etowah, south of Knoxville. On December 8 its FareHarbor calendar showed open seats on all 22 departures from December 12 to 22.</p><div class="amx-trip__act">{fhx("tvrail", "262994/calendar/2026/12/", "Hiwassee Holiday seats", "amx-btn", "hiwassee")}<a class="amx-btn" href="{HIW_PAGE}">Our Hiwassee Holiday guide</a></div></div></li>
</ol>
<div class="amx-depots"><div>{photo(fsimg("9xYHu3T02vfMOExSx2WA"), 1200, 1500, "Santa Claus in a red suit waving in front of the large spoked driving wheels of a black steam locomotive", "The guest in red, by the drivers of a Rambler steam engine.", "Three Rivers Rambler on FareHarbor")}</div><div>{photo(P_SNOW, 1500, 1004, "A black steam locomotive pouring white smoke as it climbs through woods dusted with snow", "No. 203 in snow, from the railroad&rsquo;s Christmas card.")}</div></div>
<p class="amx-note">Ride details, fares and policies from threeriversrambler.com (Info, Christmas Lantern Express and FAQ pages) and the Lantern Express listing on FareHarbor; departures, waitlists and steam or diesel tags from the FareHarbor calendar, checked December 8, 2026.</p></section>
'''

# ---------- 2. History ----------
LINE = '''<figure class="trr-line" aria-labelledby="trr-line-cap"><svg viewBox="0 0 460 220" role="img" aria-labelledby="trr-line-t"><title id="trr-line-t">Sketch of the Rambler route: from the depot at University Commons east along the north bank of the Tennessee River, past Neyland Stadium and the old boathouse start, under the Henley Street and Gay Street bridges, past Volunteer Landing and the Lindy House, then out through farmland to the Three Rivers Trestle at the forks of the French Broad and Holston rivers.</title>
<path d="M20 150 C80 150 120 170 190 160 S300 120 360 128 L392 128" class="trr-riv"/><path d="M392 128 Q420 110 446 80" class="trr-riv trr-riv2"/><path d="M392 128 Q424 140 446 172" class="trr-riv trr-riv2"/>
<path d="M34 118 C90 116 130 132 196 124 S300 92 360 98 L392 112" class="trr-rail"/>
<circle cx="34" cy="118" r="8" class="trr-st"/><text x="18" y="96" class="trr-l">Depot</text><text x="18" y="80" class="trr-s">University Commons</text>
<circle cx="104" cy="122" r="5" class="trr-pt"/><text x="70" y="206" class="trr-s">Stadium, old boathouse</text><path d="M104 128 L104 192" class="trr-tick"/>
<circle cx="170" cy="126" r="5" class="trr-pt"/><text x="140" y="70" class="trr-s">Gay Street Bridge (1898)</text><path d="M170 120 L170 74" class="trr-tick"/>
<circle cx="250" cy="110" r="5" class="trr-pt"/><text x="226" y="214" class="trr-s">McNutt farm</text><path d="M250 116 L250 200" class="trr-tick"/>
<rect x="374" y="104" width="34" height="14" rx="3" class="trr-tr"/><text x="300" y="40" class="trr-l">Three Rivers Trestle</text><text x="300" y="56" class="trr-s">Gilliam&#8217;s station, 1786</text>
<text x="400" y="74" class="trr-s">Holston</text><text x="350" y="196" class="trr-s">French Broad</text><text x="128" y="188" class="trr-s trr-rl">Tennessee River</text></svg>
<figcaption id="trr-line-cap">Not to scale. Drawn from the railroad&rsquo;s Virtual Trip guide.</figcaption></figure>'''

marks = [('Depot', 'Built 2014 to 2015 on the corner of Cumberland Avenue and University Commons Way, on ground where Fulton Bellows made industrial bellows from 1917 until 2005. The John Henry display engine stands beside it.'),
         ('Campus', 'Under the CSX main line from Detroit to Atlanta, then past UT&rsquo;s softball and soccer stadiums, Thompson-Boling Arena and Neyland Stadium, which seats over 100,000.'),
         ('Boathouse', 'The UT rowing boathouse on Volunteer Landing, where every Rambler trip began and ended before the new depot was built.'),
         ('Bridges', 'Under a Norfolk Southern trestle, the rebuilt Henley Street Bridge and the 1898 Gay Street Bridge, oldest of the four road bridges to South Knoxville, once laid with trolley tracks.'),
         ('Waterfront', 'Calhoun&rsquo;s, a crew favorite you can reach by boat, the Star of Knoxville paddlewheeler, and Volunteer Landing Marina at river mile 648.'),
         ('Lindy House', 'The engine house built for the steam locomotives, with the water tower that refills the tender between trips.'),
         ('Open country', 'Across the river, Island Home Park and the Downtown Island Airport (opened 1930); on this side McNutt farm and UT&rsquo;s agricultural fields, where cattle graze as part of a grass study.'),
         ('The forks', 'The Three Rivers Trestle. The French Broad (218 miles from North Carolina) and the Holston (136 miles from Kingsport) meet beneath it, and the white house near the end is Gilliam&rsquo;s station, built in 1786 by early settler Devereaux Gilliam.')]

story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="trr-story-h"><h2 id="trr-story-h">A freight short line with one passenger season</h2>
<p>Most Knoxville families know it as the 3RR. The Three Rivers Rambler has carried riders of every age since 2000, from downtown Knoxville to the place where the Tennessee River starts. It calls itself a seasonal tourist train using both steam and diesel equipment, and it likes the contrast between a modern operation and its historic engines and 1925 passenger cars. In recent seasons that operation has meant one thing: the Christmas Lantern Express. The railroad&rsquo;s FAQ says its trains run in November and December, and there are no spring or summer public trips on the schedule.</p>
<p>Behind the passenger train is a working freight railroad. The Knoxville and Holston River Railroad, KXHR, was set up in 1998 and works about 20 miles of track around Knoxville from a base in the Forks of the River Industrial Park, with three main areas: Coster Yard, the downtown stretch near the UT campus and the industrial park itself. It hands cars to Norfolk Southern and moves steel, petroleum, plastics, recyclables and lumber. KXHR crews and KXHR track run the Rambler, and both belong to Gulf and Ohio Railways, a holding company founded in 1985. In 2012 KXHR won the American Short Line and Regional Railroad Association&rsquo;s President&rsquo;s Safety Award, a first for any G&amp;O company.</p>
{LINE}
<h3 class="amx-h3">Depot to the forks, landmark by landmark</h3>
<p>The 11-mile trip runs east along the river past historical sites, farmland and the area of Knoxville&rsquo;s first settlement, and the uniformed conductor and volunteers know the stories. The railroad&rsquo;s online Virtual Trip page names 27 stops; these are the ones children ask about.</p>
<ol class="amx-cal trr-marks" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in marks)}</ol>
<p>McNutt farm has its own story. George McNutt fought in the Revolutionary War and was paid in land, 1,600 acres, much of it in what became downtown, and many early Knoxville deeds carry his signature. A descendant, Mrs. Elizabeth Henry, grew up here, supplied much of the railroad&rsquo;s local history, rode the Rambler often and for a while sold her honey on board. Across the water, the 331-acre Forks of the River Wildlife Management Area carries part of the Will Skelton Greenway, from which you can watch the train cross the trestle.</p>
{photo(P_RIVER, 1500, 1000, "A wide, calm stretch of river under a blue sky with farm fields on the left bank and wooded hills beyond", "The Tennessee near the forks, seen from the Rambler&rsquo;s bridge.")}
<h3 class="amx-h3">Lindy never left the South</h3>
<p>Engine No. 203 is a 2-8-0 Consolidation built by the Baldwin Locomotive Works of Philadelphia in June 1925 for the Washington and Lincolnton, a Georgia short line that went out of business in 1933. The next owner, the Rockton and Rion, served a South Carolina quarry and found the little engine too weak for the work, so it sat in storage at Rockton for 44 years. Brought out in 1977 for the tourist trade in Florida and Mississippi, it saw little use and went back into storage; the railroad reckons it has probably traveled fewer miles than any operating steam engine in America.</p>
<p>Gulf and Ohio bought No. 203 in 1995 and rebuilt it for the Rambler, converting it from coal to oil, with employees and thousands of volunteer hours doing the work. The crew kept the Washington and Lincolnton lettering on the tender. A G&amp;O quote on the engine&rsquo;s page sums it up: never outside the South, never owned by a big railroad, the quintessential Southern short line engine, and besides that, beautiful. Lindy went down for a federally required 1472 inspection in 2015 and was out for ten years. In early November 2025 it ran through Knoxville again after work led by Heritage Equipment Manager Casey Rhodes and Gabe Passmore of the Marlow Railroad Company, and by then the train behind it had grown to six Pullman coaches.</p>
<div class="amx-depots"><div>{photo(P_STEAM, 1500, 1000, "A black steam locomotive surrounded by a cloud of white steam beside a small milepost sign, with autumn trees above", "Lindy back in steam in November 2025.", "Three Rivers Rambler, photo by Ryan Woods or Shane Passmore")}</div><div>{photo(P_WL, 1500, 1000, "Steam engine 203 with Washington and Lincolnton lettered on its tender, pulling a green coach past fall trees and a large boulder", "The tender keeps its 1925 Georgia owner&rsquo;s name.")}</div></div>
<h3 class="amx-h3">Fifty years in Chilhowee Park</h3>
<p>The Rambler&rsquo;s other steam engine is far older. No. 154, also a 2-8-0, left the Schenectady Locomotive Works in New York in 1890 as East Tennessee, Virginia and Georgia No. 466, builder&rsquo;s number 3114; Schenectady merged into ALCO in 1901 and 1902, and only ten of its engines survive. When the ETV&amp;G joined the Richmond and Danville to form the Southern Railway in 1894, the engine became Southern No. 154 and stayed in East Tennessee, ending its career on lease to the Smoky Mountain Railroad between Knoxville and Sevierville. The city put it on display at Chilhowee Park in August 1953, where it stood for over 50 years in the care of the City of Knoxville and the Old Smoky Chapter of the National Railway Historical Society. It passed to the Old Smoky Railway Museum in 1989, which gave it to Gulf and Ohio in August 2008. No. 154 is now out of service for its 15-year FRA rebuild; once finished it will be the oldest operating Southern Railway steam engine and the oldest operating Schenectady-built engine anywhere. The railroad&rsquo;s Christmas page has a riddle about it: how does Santa get his coal? From Steam Engine 154.</p>
{photo(P_154, 1500, 1000, "A steam locomotive numbered 154 moving at dusk under a deep blue sky, its smoke lit orange by lights", "No. 154 at dusk.")}
<h3 class="amx-h3">The rest of the roster</h3>
<dl class="amx-roster">
<div><dt><b>No. 203</b><span>Lindy, 2-8-0</span></dt><dd>Baldwin, 1925. Burns No. 4 fuel oil, recycled motor oil; weighs 66 tons; firebox at 2,000 to 3,000 degrees Fahrenheit; fuel and water ride in the tender. Pulls every steam train this season.</dd></div>
<div><dt><b>No. 154</b><span>Southern 2-8-0</span></dt><dd>Schenectady, 1890. In its 15-year rebuild.</dd></div>
<div><dt><b>No. 2391</b><span>EMD diesel, 1953</span></dt><dd>Gulf and Ohio&rsquo;s very first locomotive, bought in the mid-1980s. It once wore L&amp;N gray and yellow, then bright red for some years, and took the standard black G&amp;O paint in early 2015. It now works the Rambler.</dd></div>
<div><dt><b>No. 150</b><span>John Henry</span></dt><dd>A 25-ton GE switcher built in May 1943 for Bethlehem Steel, later with the Dana Corporation, the Toledo, Angola and Western and, from July 1989, the Laurinburg and Southern, which sent it here in July 2015. Named for the steel-driving man of the ballad, it is the display engine beside the depot, honoring the men who built the railroads.</dd></div>
<div><dt><b>The train</b><span>1925 cars</span></dt><dd>Four coaches, a merchandise car with the restrooms and concession stand, and a covered open air car; up to 240 seats on a charter.</dd></div></dl>
<p class="amx-note">The steam speed limit on the line is 10 mph. Engine histories come from the railroad&rsquo;s own pages for each locomotive and its November 10, 2025 news post. The railroad welcomes more history and old photos of No. 154.</p>
<h3 class="amx-h3">Volunteers in the cab and the aisle</h3>
<p>The railroad says plainly that it could not run without volunteers. The uniformed passenger conductor welcomes riders, helps them aboard, punches tickets and answers questions; general volunteers help with boarding, sell merchandise, serve snacks and drinks. The special guests on the Lantern Express are volunteers too. One long-serving conductor, Don Lerch, retired in early 2019 after 15 years. Anyone can apply through the form on the Volunteers page or by calling {PHONE}, and riders can support the operation by booking a birthday or company charter or shopping the online store for hats, shirts, toys and books.</p>
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the Rambler">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
def trip(n, unit, title, when, body, btns):
    return (f'<li class="amx-trip"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p><div class="amx-trip__act">{btns}</div></div></li>')
CHMAIL = 'mailto:threeriversrambler@outlook.com'
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="trr-ways-h"><h2 id="trr-ways-h">Charters, field trips and the rest of the Rambler year</h2>'
        '<p>Outside the Lantern Express there is no public timetable, but the train still runs for groups. These are the ways aboard the railroad lists.</p><ol class="amx-list" role="list">'
 + trip(6, 'cars, up to 240 seats', 'Private charter', 'Any date the railroad can crew; diesel train $3,500, steam train $8,000',
        'Weddings, birthday parties, company gatherings, class reunions, field trips and tour groups. A charter brings all four coaches, the merchandise car with its restrooms and a covered open air car, seats for up to 240, and a departure time set around your day. The merchandise car has counter space for appetizers, drinks or a buffet.',
        f'<a class="amx-btn amx-btn--go" href="{CHMAIL}">Email about a charter</a>' + ext(SITE + 'charters', 'Charter details', 'amx-btn'))
 + trip(90, 'minutes, school groups', 'December field trip days', '2026: December 2, 9 and 16, from 9 to 10:30 am and 1 to 2:30 pm',
        f'School classes ride on set weekday mornings and afternoons in December. Pricing and space are by phone only, at {PHONE}. Back in 2018 the railroad also ran summer field trips, 90-minute diesel runs to the Forks of the River at 10:30 am, where groups could bring lunch aboard.',
        ext(SITE + 'tickets-sales-info', 'Field trip details', 'amx-btn'))
 + trip(15, 'riders or more', 'Group Lantern Express tickets', 'Lantern Express dates only',
        f'Parties of 15 or more get special pricing by phone and may have reserved seats, which the crew points out at check-in; everyone else sits where they like and can move about the train.',
        f'<a class="amx-btn" href="tel:+18655249411">Call {PHONE}</a>')
 + trip(1, 'gift, any amount', 'E-gift cards', 'Sold year round on FareHarbor',
        'A gift card covers next year&rsquo;s Lantern Express for someone who missed this one. Tickets open in September, so it makes a good stocking note.',
        fh(f'{GIFT}/', 'Buy a Rambler gift card', 'amx-btn', 'gift'))
 + '</ol>' + '<div class="amx-depots"><div>' + photo(P_FARM, 1280, 853, "A steam train trailing a tall column of gray smoke as it curves through open farmland and bare trees below a hill", "Out in the farmland toward the forks.")
 + '</div><div>' + photo(P_LINDY, 1500, 1000, "Steam engine 203 with a Christmas wreath on its smokebox crossing a low wooden trestle, Knoxville office towers behind", "Lindy with its wreath, downtown towers behind.") + '</div></div></section>\n')

fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="trr-fare-h"><h2 id="trr-fare-h">Lantern Express fares, ticket by ticket</h2>'
 '<p>One price per rider whatever car you sit in, and seating is open, so the open air car costs nothing extra. Two to four times the fare is shown for planning a family booking.</p>'
 '<div class="amx-tbl trr-tbl"><table><caption class="rtt-sr">Christmas Lantern Express fares for 2026 as posted on December 8, 2026</caption><thead><tr><th scope="col">Rider</th><th scope="col">One</th><th scope="col">Two</th><th scope="col">Four</th><th scope="col">Who</th></tr></thead><tbody>'
 '<tr><th scope="row">Adult</th><td>$60</td><td>$120</td><td>$240</td><td>Ages 15 to 54</td></tr>'
 '<tr><th scope="row">Senior</th><td>$55</td><td>$110</td><td>$220</td><td>Ages 55 and up</td></tr>'
 '<tr><th scope="row">Child</th><td>$40</td><td>$80</td><td>$160</td><td>Ages 5 to 14</td></tr>'
 '<tr><th scope="row">Toddler</th><td>$20</td><td>$40</td><td>$80</td><td>Ages 2 to 4</td></tr>'
 '<tr><th scope="row">Infant</th><td>$0</td><td>$0</td><td>$0</td><td>With a paid adult</td></tr>'
 '</tbody></table></div>'
 f'<p>So two adults with two children between 5 and 14 pay $200 for the ride. Book online through FareHarbor or call {PHONE}; the depot takes all major credit cards, cash and checks.</p>'
 '<p class="amx-note">Fares from the railroad&rsquo;s Info page, December 8, 2026; the October version of this guide listed the same prices. Purchased tickets cannot be refunded or exchanged. If someone is ill, cancel at least 48 hours ahead and the railroad issues a voucher for the amount paid, good for one year from the original date; a no-show gets nothing.</p></section>\n')

ycal = [('September', 'Lantern Express tickets go on sale (September 8 in 2026). Newsletter subscribers hear first.'),
        ('November', 'The Lantern Express season opens and the railroad warns that trains begin selling out.'),
        ('December', 'Lantern Express on set days through December 23, plus school field trip days.'),
        ('January to August', 'No public trips; charters by arrangement, and volunteers keep the engines going.')]
opts = [('lantern-2027', 'Christmas Lantern Express 2027', True), ('steam-2027', 'Lindy steam dates', False), ('field-trips', 'School field trip days', False), ('new-trips', 'Any new spring or fall trip', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="trr-year-h"><h2 id="trr-year-h">The Rambler calendar and seat alerts</h2>
<p>The Rambler&rsquo;s year is short and predictable, which makes the one date that matters, the September ticket release, easy to miss.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="trr-alert-h"><h3 id="trr-alert-h">Be ready when Knoxville&rsquo;s tickets drop</h3><p>Every 2026 Lantern Express sold out before December. Pick what you want to hear about and we will send one short email when the railroad opens it.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the date</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a small family train guide that is not part of the Rambler or Gulf and Ohio. Unsubscribe from any message in one tap. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form>
</section>
'''

kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="trr-kids-h"><h2 id="trr-kids-h">Matching the ride to the rider</h2>
<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on an adult ticket. There are two restrooms in the depot and two in the merchandise car, so a diaper change is never far away.</span></li>
<li><b>2 to 4</b><span>Their own $20 fare. Pick a 9:15 am train if naps rule your day, and keep the open air car for short visits in a warm hat.</span></li>
<li><b>5 to 9</b><span>The sweet spot for the story reading and the guest in red. Ask for a window on the river side for the bridges.</span></li>
<li><b>10 to 14</b><span>Still the $40 child fare. They will want a steam date and a long stand in the open air car; the conductor takes questions about engines.</span></li></ul>
<p>Homework that pays off: the railroad&rsquo;s Steam Engines 101 page explains how a steam locomotive works, and its Virtual Trip page maps every sight along the line. A game for the ride: the Tennessee River is born under the trestle. Ask the kids to spot where two rivers turn into one, then name the two.</p></section>
'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=2560%20University%20Commons%20Way%2C%20Knoxville%2C%20TN%2037919'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="trr-before-h"><h2 id="trr-before-h">Getting to University Commons</h2>
<div class="amx-depots"><div><h3>The depot</h3><p>2560 University Commons Way, Knoxville, TN 37919, at Cumberland Avenue across from the old Wal-Mart and Publix, near the UT campus. Many GPS units do not know the address. From Alcoa Highway (US 129) take the Kingston Pike exit and head toward campus, then turn onto University Commons Way; if Cumberland is jammed, the Neyland Drive exit to Joe Johnson Drive also works. {ext(MAP, "Open in Maps")}</p></div>
<div><h3>Parking and check-in</h3><p>Free parking next to the depot, across the tracks from it or under Wal-Mart. Turn across the tracks to reach the lot, and ignore the Employee Only signs, which the Commons posts to keep students out. Your booking email asks you to check in at the depot window 30 minutes before departure; one person can check in the whole party, and no printed ticket is needed.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Cold days.</b> Trains run rain, shine or snow. If the forecast never gets above freezing all day, trips may be canceled; you hear by email, then a phone call, and the refund is automatic within 3 to 4 days.</li><li><b>Layers.</b> Boarding is outdoors and heaters take a while on frosty mornings. Warm shoes help.</li><li><b>Food.</b> Popcorn, chips and Coke products from the concession stand, or bring your own. No alcohol.</li><li><b>Pets.</b> Please leave them home; animals react badly to the whistle.</li><li><b>Wheelchairs.</b> Standard chairs under 25 inches wide fit the enclosed coaches, a lift helps with boarding and anyone can use the open air car. Call {PHONE} ahead.</li><li><b>Seats.</b> Sit anywhere and move around during the trip.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Times, fares and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</section>
'''

share = (f'<aside class="amx amx-share" aria-labelledby="trr-share-h" data-ke-skip><img src="{sq("1762800706351-UUSNH4MOW65O90WZUN5A/DSCF5973.JPG", 800)}" alt="" width="800" height="533" loading="lazy" decoding="async"><div><h2 id="trr-share-h">Know someone hunting for Lantern Express seats?</h2><p>Send them the waitlist times, the fares and the September on-sale date in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native">Share this page</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n')

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis)
       + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h, t in [
           (SITE + 'tickets-sales-info', 'Three Rivers Rambler: Info (fares, field trips, accessibility)'), (SITE + 'christmastix', 'Three Rivers Rambler: Christmas Lantern Express'),
           (SITE + 'faqs', 'Three Rivers Rambler: FAQ'), (SITE + 'virtual-trip', 'Three Rivers Rambler: Virtual Trip'), (SITE + 'charters', 'Three Rivers Rambler: Charters'),
           (SITE + '203-lindy', 'Three Rivers Rambler: Engine No. 203'), (SITE + 'southern-154', 'Three Rivers Rambler: Southern 154'), (SITE + 'john-henry', 'Three Rivers Rambler: No. 150 John Henry'),
           (SITE + 'kxhr-2391', 'Three Rivers Rambler: Engine No. 2391'), (SITE + 'kxhr', 'Three Rivers Rambler: Knoxville and Holston River Railroad'), (SITE + 'news', 'Three Rivers Rambler: News (203 is back, November 10, 2025)'),
           (SITE + 'directions', 'Three Rivers Rambler: Directions')])
       + f'<li><a href="https://fareharbor.com/embeds/book/threeriversrambler/items/{ITEM}/calendar/2026/12/{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Christmas Lantern Express on FareHarbor{NT}</a></li>'
       + '</ul><p>Fares, departures, waitlists, steam or diesel days and policies come from the railroad&rsquo;s website and its FareHarbor calendar, read December 8, 2026. History comes from the railroad&rsquo;s own engine, route and company pages. Photos are the railroad&rsquo;s, from threeriversrambler.com and its FareHarbor listing.</p></details>')

FAQ = [
 ("Is the Christmas Lantern Express sold out?", f"Yes for 2026. On December 8 all 22 remaining departures, December 12 to 23, were sold out on the railroad's FareHarbor calendar, but each one takes waitlist names; tap a time on this page to join. Our <a href=\"{RIDE_PAGE}\">Lantern Express guide</a> tracks the season."),
 ("What is the Christmas train in Knoxville?", "The Christmas Lantern Express on the Three Rivers Rambler, a two-hour round trip from 2560 University Commons Way along the Tennessee River to the Three Rivers Trestle. Riders get hot chocolate and gingerbread men, a reading of The Christmas Lantern by local celebrities and a visit from a special guest in red."),
 ("How much are Three Rivers Rambler tickets?", "For 2026: adults $60, seniors 55 and up $55, children 5 to 14 $40, toddlers 2 to 4 $20, and infants free with an adult ticket. Groups of 15 or more call (865) 524-9411 for special pricing. Tickets are non-refundable."),
 ("When do Lantern Express tickets go on sale?", "In early September; the 2026 tickets went live on September 8, and the railroad warns that trains start selling out in November. Its newsletter, linked on threeriversrambler.com, announces the release, and our seat alert on this page sends one email too."),
 ("Is Santa on the Three Rivers Rambler?", "Yes. The railroad says a special guest in red appears on every Christmas Lantern Express excursion."),
 ("Is the Christmas Lantern Express a steam train?", "On some dates. FareHarbor tags each day: in 2026 December 12, 13, 19 and 20 are steam trains, pulled by No. 203 Lindy, and December 18, 21, 22 and 23 are diesel. The railroad can change power without notice."),
 ("What is the Three Rivers Rambler schedule?", "The Rambler runs only its Christmas Lantern Express for the public, with departures at 9:15 am, 12:30 pm and 3:45 pm on set days in late November and December. The 2026 season ends December 23. The depot keeps no regular weekday hours."),
 ("How long is the Three Rivers Rambler ride?", "Just under two hours for the 11-mile trip. Boarding starts 20 minutes before departure, and the booking email asks you to check in 30 minutes ahead."),
 ("Where does the Three Rivers Rambler leave from?", "Its depot at 2560 University Commons Way, Knoxville, TN 37919, on Cumberland Avenue near the UT campus. Some GPS units miss the address, so use the directions on threeriversrambler.com. Before 2015 the train started at the UT boathouse on Volunteer Landing."),
 ("Where do you park for the Three Rivers Rambler?", "Free, next to the depot, across the tracks from it, or under Wal-Mart at University Commons. Ignore the Employee Only signs in the lot; the shopping center posts them to keep students from parking for class."),
 ("Does the Rambler run in bad weather?", "Yes, rain, shine or snow, with heated cars. If the temperature is not expected to rise above freezing all day, trips may be canceled; riders get an email and a phone call, and the refund is automatic within 3 to 4 days."),
 ("What is the cancellation policy?", "Tickets are non-refundable. If you are ill and cancel at least 48 hours ahead, the railroad issues a voucher for what you paid, good for one year from the original date. No voucher without notice."),
 ("Is the Three Rivers Rambler wheelchair accessible?", "Partly. Two accessible spaces sit beside the depot, the depot restrooms are accessible, and a lift helps riders aboard. The 1925 coaches take standard, non-motorized chairs under 25 inches wide; the open air car is open to all, and train restrooms have limited access. Call (865) 524-9411 first."),
 ("Can you bring food on the Three Rivers Rambler?", "Yes. Bring snacks and non-alcoholic drinks, or buy popcorn, chips and Coke products at the concession stand in the merchandise car. Alcohol is not allowed."),
 ("Are pets allowed on the train?", "No. The railroad asks riders to leave pets at home because of how animals react to the whistle."),
 ("Can I charter the Three Rivers Rambler?", "Yes, for weddings, birthdays, company events, reunions, field trips and tour groups. A diesel charter is $3,500 and a steam charter $8,000, with four coaches, a merchandise car with restrooms and a covered open air car, up to 240 seats. Email threeriversrambler@outlook.com or call (865) 524-9411."),
 ("Does the Rambler run field trips?", "Yes, on set December days. In 2026 they were December 2, 9 and 16, from 9 to 10:30 am and 1 to 2:30 pm. Call (865) 524-9411 for pricing and space."),
 ("What is engine 203 Lindy?", "A 2-8-0 steam engine built by Baldwin in June 1925 for Georgia's Washington and Lincolnton Railroad, stored 44 years in South Carolina, bought by Gulf and Ohio in 1995 and converted to burn oil. It returned to steam in November 2025 after ten years out for its 1472 inspection."),
 ("What happened to Southern 154?", "No. 154, built in 1890 by Schenectady, is out of service for its 15-year FRA rebuild. It stood in Chilhowee Park from 1953 for over 50 years and came to Gulf and Ohio in 2008. When finished it will be the oldest operating Southern Railway steam engine."),
 ("Who operates the Three Rivers Rambler?", "The Knoxville and Holston River Railroad, a freight short line set up in 1998, owned like the Rambler by Gulf and Ohio Railways, founded in 1985. KXHR crews run the train on KXHR track with a uniformed conductor and volunteers."),
 ("Does the Rambler have a gift shop?", "Its online store, linked from threeriversrambler.com, sells hats, shirts, toys and books, and the depot has merchandise and snacks. FareHarbor sells e-gift cards year round."),
 ("What train rides are near Knoxville?", "The Secret City Scenic Excursion Train in Oak Ridge is about 19 miles away, the Southern Appalachia Railway Museum about 25, the Dollywood Express in Pigeon Forge about 26 and the Great Smoky Mountains Railroad in Bryson City, North Carolina, about 44."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Rambler riders ask: <em>{len(FAQ)} answers</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Christmas Lantern Express"), ("story", "The railroad and its engines"), ("trips", "Charters and groups"), ("cars", "Fares"),
    ("year", "Calendar and alerts"), ("kids", "Ages"), ("before", "Depot and parking"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
MUS = {"@id": U + '#museum'}
def tt(idk, name, desc, low, high, url, dur, avail='InStock'):
    return {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": MUS, "touristType": "Families", "duration": dur,
            "offers": {"@type": "AggregateOffer", "lowPrice": low, "highPrice": high, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + avail}}
trips = [
 tt('christmas-lantern-express', 'Christmas Lantern Express', 'Two-hour round trip from the University Commons depot along the Tennessee River to the Three Rivers Trestle with hot chocolate, gingerbread men, a reading of The Christmas Lantern and a visit from Santa; 2026 departures through December 23, steam on December 12, 13, 19 and 20.', 0, 60, SITE + 'christmastix', 'PT2H', 'SoldOut'),
 tt('charter', 'Three Rivers Rambler private charter', 'Private diesel or steam train for up to 240 guests with four coaches, a merchandise car with restrooms and a covered open air car.', 3500, 8000, SITE + 'charters', 'PT2H')]
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        n['description'] = 'Seasonal heritage train in Knoxville, Tennessee, running since 2000: an 11-mile trip in 1925 coaches from the University Commons depot to the Three Rivers Trestle where the Tennessee River begins, operated by the Knoxville and Holston River Railroad with steam engine No. 203 Lindy and diesel power, best known for the Christmas Lantern Express.'
        n['priceRange'] = '$20 to $60'
        n['isAccessibleForFree'] = False
        n['petsAllowed'] = False
        n['image'] = [P_LINDY, P_STEAM, P_WL]
        ap = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Christmas Lantern Express 2026", "Departures 9:15 am, 12:30 pm and 3:45 pm through December 23; adults $60, seniors 55+ $55, children 5 to 14 $40, toddlers 2 to 4 $20, infants free; sold out with waitlists as of December 8"),
            ("Steam days 2026", "December 12, 13, 19 and 20 (No. 203 Lindy); other dates diesel"),
            ("Charters", "Diesel $3,500, steam $8,000, up to 240 seats"),
            ("Field trips 2026", "December 2, 9 and 16, 9 to 10:30 am and 1 to 2:30 pm; call for pricing"),
            ("Policies", "Non-refundable tickets; illness voucher with 48 hours notice; no pets; no alcohol; check in 30 minutes before departure")]]
        n['additionalProperty'] = ap
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
        n['foundingDate'] = '2000'
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", "#cars .trr-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Christmas train Knoxville, Christmas Lantern Express, Three Rivers Rambler tickets, Knoxville Santa train, Three Rivers Rambler schedule, Knoxville steam train, Lindy 203, train rides Knoxville TN"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips
def walk(x):
    if isinstance(x, dict):
        assert x.get('@type') != 'Event'; [walk(v) for v in x.values()]
    elif isinstance(x, list): [walk(v) for v in x]
walk(ld)
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
NM = json.dumps({v: H.unescape(l) for v, l, c in opts}, ensure_ascii=False, separators=(',', ':'))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}', 'NAMES=' + NM),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Three Rivers Rambler: Christmas Lantern Express waitlist, fares and the Knoxville steam train"'),
             ('"arkansas-missouri"', '"three-rivers-rambler"'), ('"amx-1"', '"amx-trr-1"'), ('"ar-springdale"', '"tn-knoxville"'),
             ('"Arkansas & Missouri Railroad"', '"Three Rivers Rambler"'), ('"Springdale"', '"Knoxville"'), ('"Arkansas"', '"Tennessee"'),
             ('"Pick at least one trip."', '"Choose at least one train."'),
             ('"The trips, cars and fares for the A&M train: "', '"Knoxville Christmas Lantern Express waitlist and fares: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-trr">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .trr-board>li>b i{display:block;font:700 12px/1.3 "Nunito",sans-serif;font-style:normal;letter-spacing:.04em;text-transform:uppercase;color:var(--mute);margin-top:3px}
.rtt-post.rtt-post.amx-page .trr-board>li.trr-steam>b i{color:#8c1005}
.rtt-post.rtt-post.amx-page .trr-board>li>span .amx-chip{display:inline-flex;align-items:baseline;gap:5px;margin:8px 8px 0 0}
.rtt-post.rtt-post.amx-page .trr-board .amx-chip small{font-size:11.5px;opacity:.75;font-weight:700}
.rtt-post.rtt-post.amx-page .trr-marks>li>b{min-width:6.5em}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .trr-tbl table{table-layout:fixed;min-width:0;width:100%}
.rtt-post.rtt-post.amx-page .trr-tbl td:last-child{overflow-wrap:anywhere}
.rtt-post.rtt-post.amx-page .trr-tbl th{overflow-wrap:normal;word-break:normal;hyphens:auto}
.rtt-post.rtt-post.amx-page .trr-tbl thead th:first-child{width:22%}
@media (max-width:520px){.rtt-post.rtt-post.amx-page .trr-tbl th,.rtt-post.rtt-post.amx-page .trr-tbl td{padding-left:6px!important;padding-right:6px!important}}
.rtt-post.rtt-post.amx-page .trr-tbl td:last-child{font:600 13.5px/1.4 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important;color:var(--mute)}
.rtt-post.rtt-post.amx-page .trr-line{margin:22px 0;padding:14px;background:var(--tint,#f8f4ee);border-radius:14px}
.rtt-post.rtt-post.amx-page .trr-line svg{width:100%;height:auto;display:block}
.rtt-post.rtt-post.amx-page .trr-line figcaption{font:600 13px/1.4 "Nunito",sans-serif;color:var(--mute);margin-top:6px}
.trr-line .trr-rail{fill:none;stroke:#8c1005;stroke-width:5;stroke-linecap:round}
.trr-line .trr-riv{fill:none;stroke:#3d6f8f;stroke-width:9;stroke-linecap:round;opacity:.55}
.trr-line .trr-riv2{stroke-width:6}
.trr-line .trr-tick{stroke:#b8862a;stroke-width:1.5;stroke-dasharray:3 4}
.trr-line .trr-st{fill:#231c19}.trr-line .trr-pt{fill:#fff;stroke:#231c19;stroke-width:3}.trr-line .trr-tr{fill:#1f3326}
.trr-line .trr-l{font:700 15.5px "Archivo",sans-serif;fill:#231c19}.trr-line .trr-s{font:600 12.5px "Nunito",sans-serif;fill:#5b4f49}.trr-line .trr-rl{fill:#3d6f8f}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + fares + year + kids + before + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-tennessee"><span aria-hidden="true">&larr;</span> All train museums in Tennessee</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', 'coloringbook', '—', '–', 'magical', 'Magical', 'I ride a train in my book', 'barnesandnoble']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
for m in re.finditer(r'href="https://fareharbor[^"]*"', NEW):
    assert 'asn=fhdn' in m.group(0), m.group(0)
for m in re.finditer(r'<a [^>]*fareharbor[^>]*>', NEW):
    assert 'rel="noopener sponsored"' in m.group(0) and 'target="_blank"' in m.group(0) and 'data-ke-skip' in m.group(0) and 'data-no-rbo' in m.group(0), m.group(0)
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), NEW.count('asn=fhdn'), n_dep, n_steam, len(FAQ))
