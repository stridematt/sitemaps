# Hocking Valley Scenic Railway (Nelsonville OH), Dec 8 2026 (agent D): A&M (amx) design, RULE ZERO + RULE ONE.
# Original: no kids mode, not Museum Verified. Kept: crumb, badges, highlights, glance/contact/socials/actions panel,
# passport + share row, video, 14-photo gallery, Don't miss, Only here, nearby, more links, claim, sources, crosslinks,
# every true fact. Removed: flip book, Bring Rally along, coloring box, Amazon card.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'hocking-valley-scenic-railway-nelsonville-ohio'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
S = 'https://www.hvsry.org'
RIDE = '/christmas-train-rides/ohio/santa-train-nelsonville'
TAGS = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
fh = lambda pk, extra='': f'https://fareharbor.com/embeds/book/hvsry/items/{pk}/{extra}?full-items=yes&amp;flow=no&amp;{TAGS}'
fha = lambda pk, av: f'https://fareharbor.com/embeds/book/hvsry/items/{pk}/availability/{av}/book/?full-items=yes&amp;flow=no&amp;{TAGS}'
SANTA, NYE, EASTLOGAN, FOLIAGE, STEAM, ROBBERY, EASTER, DINNER = 100563, 100565, 100550, 100561, 127874, 100558, 100552, 431460
WPU = S + '/wp-content/uploads/sites/3387/'
PH_SANTA = WPU + '2019/10/2025-Santa-Train_1-rotated-e1770519464290.jpeg'
PH_A1 = WPU + '2023/08/IMG-2603-scaled.jpg'
PH_33 = WPU + '2024/08/33-and-CO-coach.jpg'
PH_105 = WPU + '2026/10/20261007_121815-e1791506026241.jpeg'
PH_DEPOT = WPU + '2024/08/Depot-Website-Page_1_Low-Res-.jpg'
PH_5833 = WPU + '2026/08/August-29-2026-Chase_10.jpg'
CREDIT = 'Photo: Hocking Valley Scenic Railway.'
fhb = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates are out', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
def fig(src, alt, cap, w, h, credit=CREDIT):
    return (f'<figure class="amx-ph"><img src="{src}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>{credit}</span></figcaption></figure>')

# ---------------------------------------------------------------- head (kept pieces from the original top)
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = ORIG[ORIG.index('<p class="rtt-mp-row">'):]
row = row[:row.index('</p>') + 4]
assert 'rtt-mu-pass' in row and len(re.findall(r'<p[ >]', row)) == 1
badges = re.search(r'<p class="rtt-mu-badges">[\s\S]*?</p>', ORIG).group(0)
st = re.search(r'<span class="rtt-mu-tag rtt-mp-status">[\s\S]*?</span>', badges).group(0)
badges = badges.replace(st, '<span class="rtt-mu-tag rtt-mp-status">Santa Trains through December 20, nearly all sold out; New Year&rsquo;s Eve Train sold out</span>')
hl = re.search(r'<ul class="rtt-mp-hl"[\s\S]*?</ul>', ORIG).group(0)
LEDE_HTML = ('The Hocking Valley Scenic Railway runs volunteer trains out of Nelsonville, Ohio, on a coal line laid in the late 1860s, a short drive from the Hocking Hills. '
             'Its Santa Train has filled December weekends for more than forty years, and the rest of the year brings East Logan round trips, train robberies, Easter egg hunts and a 1920 Baldwin steam engine.')
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="OH">\n' + crumb
 + '<p class="rtt-post__meta"><span>Nelsonville, Ohio &middot; Updated December 8, 2026 &middot; 15 min read</span></p>'
 + badges + '<p class="rtt-post__lede">' + LEDE_HTML + '</p>' + hl + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
cal = json.loads(R('cal_100563_12.json'))['calendar']
slots = {}
def walk(x):
    if isinstance(x, dict):
        if 'start_at' in x and 'pk' in x: yield x
        for v in x.values(): yield from walk(v)
    elif isinstance(x, list):
        for v in x: yield from walk(v)
for a in walk(cal):
    slots.setdefault(a['start_at'][:10], []).append(a)
DAYS = {'2026-12-10': 'Thursday, December 10', '2026-12-11': 'Friday, December 11', '2026-12-12': 'Saturday, December 12', '2026-12-13': 'Sunday, December 13',
        '2026-12-17': 'Thursday, December 17', '2026-12-18': 'Friday, December 18', '2026-12-19': 'Saturday, December 19', '2026-12-20': 'Sunday, December 20'}
TL = {'11:00': '11 am', '14:00': '2 pm', '18:00': '6 pm'}
open_n = 0
rows = ''
for d, lab in DAYS.items():
    cells = []
    for a in sorted(slots.get(d, []), key=lambda a: a['start_at']):
        t = TL[a['start_at'][11:16]]
        if a.get('is_sold_out') or not a.get('is_bookable'):
            cells.append(f'<span class="hv-slot hv-slot--x"><s>{t}</s> sold out</span>')
        else:
            open_n += 1
            cells.append(f'<a class="hv-slot hv-slot--ok" href="{fha(SANTA, a["pk"])}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santa">{t}: seats showing{SR}</a>')
    rows += f'<tr><th scope="row">{lab}</th><td>{" ".join(cells)}</td></tr>'
assert open_n == 1 and len(DAYS) == 8
board = ('<div class="amx-tbl hv-board"><table><caption class="rtt-sr">Santa Train departures left in December 2026 and their status on the FareHarbor calendar, December 8, 2026</caption>'
 '<thead><tr><th scope="col">Day</th><th scope="col">Departures and status on December 8</th></tr></thead><tbody>' + rows + '</tbody></table></div>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="hv-xmas-h"><h2 id="hv-xmas-h">Santa boards at Nelsonville, candy canes by East Logan</h2>'
 '<p>The Santa Train is the oldest habit this railroad has. The volunteers call it their longest-running annual event, more than four decades of it, and the format has not needed changing: you board heated, decorated coaches at the Nelsonville Depot, Christmas music plays over the train&rsquo;s speakers, and somewhere along the Hocking River Santa comes down the aisle and stops at every child. After the visit each child gets a candy cane. The railroad asks families to bring the Christmas list, since Santa likes to hear it in person.</p>'
 '<p>The trip runs out to East Logan and back, about two hours in all, and the railroad says it hopes for snow on the hills. For 2026 the season opened Saturday, November 28 and closes Sunday, December 20, Thursday through Sunday. Weekend trains leave at 11 am and 2 pm, and 6 pm evening trains ran or run on November 28, December 3, 4, 5, 10, 11, 12, 17, 18 and 19.</p>'
 + fig(PH_SANTA, 'Diesel locomotive No. 701 strung with green and blue Christmas lights at night on snowy ground beside the Nelsonville tracks', 'The Santa Train after dark, with GP10 No. 701 dressed in lights.', 3884, 3342)
 + '<ol class="amx-list" role="list">'
 + xtrip('40', 'years of Santa Trains', f'<a href="{RIDE}">Santa Train</a>', 'November 28 to December 20, 2026 &middot; 11 am, 2 pm and select 6 pm departures &middot; Nelsonville Depot, 33 West Canal Street',
   '<p>Every departure is the same show, so pick by time of day: the 11 am train suits early risers and nappers, the 6 pm evening trains give you the decorations lit against a dark valley. Tickets are sold per person on FareHarbor. Anyone using a wheelchair needs a wheelchair ticket, because the antique cars have very little room for chairs.</p>'
   '<p class="amx-trip__fare">2026 fares: adults 13 and up $26, seniors 60 and up and military $22, children 3 to 12 $21, wheelchair ticket $22, under 3 free on a lap.</p>',
   fhb(fh(SANTA, 'calendar/2026/12/'), 'Check Santa Train seats', 'santa') + f'<a class="amx-link" href="{RIDE}">Our Nelsonville Santa Train guide</a>', 'amx-trip amx-trip--xmas')
 + xtrip('31', 'December, 10:30 pm', 'New Year&rsquo;s Eve Train and Fireworks', 'December 31, 2026 &middot; one departure &middot; sold out on December 8',
   '<p>The last train of the year leaves Nelsonville at 10:30 pm, runs to East Logan, and on the way back halts near the stroke of midnight for a fireworks show. Families ride in the Pizza and Pop section (cheese or pepperoni pizza, pop, diet pop or water); the Wine and Cheese section is 21 and over. You stay in your own car and section the whole ride, children under 18 cannot be left alone, and you may bring food and soft drinks but no alcohol. This train is not wheelchair accessible.</p>'
   '<p class="amx-trip__fare">2026 fares: Pizza and Pop $38 adults, $34 seniors and military, $27 ages 3 to 12; Wine and Cheese $40, or $36 seniors and military; under 3 free on a lap.</p>',
   fhb(fh(NYE, 'calendar/2026/12/'), 'Watch for returned seats', 'nye', 'amx-btn'), 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3">What is left of the 2026 Santa schedule</h3>' + board
 + '<p class="amx-note">On December 8 the railroad&rsquo;s FareHarbor calendar marked every Santa Train from December 10 to 20 sold out except the 2 pm train on Sunday, December 13, which was still taking bookings; it may hold only a handful of seats. The New Year&rsquo;s Eve Train was sold out too. Trains from November 28 to December 6 have already run. The railroad says these trains sell out every year and asks families to order early.</p>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Another Santa train about 30 miles north.</b> The <a href="/christmas-train-rides/ohio/santa-train-mount-perry">Zanesville &amp; Western Santa Train in Mount Perry</a> runs through December 20 as well. Further out, <a href="/christmas-train-rides/ohio/santa-comes-to-the-roundhouse-sugarcreek">Santa Comes to the Roundhouse</a> at the Age of Steam Roundhouse in Sugarcreek (where Hocking Valley&rsquo;s old No. 33 now lives) and <a href="/christmas-train-rides/ohio/polar-express-train-ride-dennison">THE POLAR EXPRESS at Dennison</a> are both about 80 miles away. Every other choice is in <a href="/blog/christmas-train-ride-ohio">our Ohio Christmas train guide</a>.</li>'
 '<li><b>Plan 2027 now.</b> The railroad sells tickets only for the current season, so 2027 Santa seats cannot be bought until it posts the new calendar. ' + al('christmas-2027', 'Email me when 2027 Santa Train dates post', 'amx-link') + '</li>'
 '<li><b>More December outings.</b> Tree lightings, Santa breakfasts and story times around Athens and Columbus are on <a href="/christmas-events/ohio">our Ohio Christmas events page</a>.</li></ul>'
 '<p class="amx-note">Santa Train and New Year&rsquo;s Eve details, fares, departure times and boarding rules from the railroad&rsquo;s own ride pages; seat status from its FareHarbor calendar. All checked December 8, 2026.</p></section>')

# ---------------------------------------------------------------- 2. History
ERAS = [('1862', 'Mineral Railroad', 'Backers charter a line to carry Hocking Valley coal from Columbus to Athens, because wagons and the canal are too slow.'),
        ('1867 to 1870', 'Columbus &amp; Hocking Valley', 'Renamed, built through Canal Winchester (1868) and Lancaster (passengers, 1869), with full service to Athens in summer 1870.'),
        ('1899', 'Hocking Valley Railway', 'The largest independent railroad located entirely within Ohio, from Toledo and Lake Erie to Pomeroy and Gallipolis on the Ohio River.'),
        ('1930 to 1949', 'Chesapeake &amp; Ohio', 'Merged into the C&amp;O on April 30, 1930 as its Hocking Division; passenger trains east of Columbus end December 31, 1949.'),
        ('1972', 'A volunteer railroad', 'The Hocking Valley Scenic Railway forms as a 501(c)(3) to restore, maintain and run historic equipment out of Nelsonville.'),
        ('2015 and 2026', 'Steam and a new switcher', 'Beech Bottom No. 3 brings steam back after 19 years; SW1200 No. 105 carries its first passengers in October 2026.')]
only = re.search(r'<aside class="rtt-mp-unique rtt-rv"[\s\S]*?</aside>', ORIG).group(0).replace('rtt-mp-unique rtt-rv', 'rtt-mp-unique amx-only')
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="hv-story-h"><h2 id="hv-story-h">A cannon on the first coal train</h2>'
 '<p>Nelsonville sits on coal, and in the middle of the 1800s that was both its fortune and its problem. The seams were huge, but the coal left the valley by wagon or by the Hocking Canal, and both were slow and costly. In 1862 investors chartered the Mineral Railroad to build from Columbus to Athens. They renamed it the Columbus and Hocking Valley Railroad in 1867 and started construction that summer. Trains reached Canal Winchester in 1868, regular passenger service ran to Lancaster in 1869, and on August 17, 1869 the first freight from Nelsonville pulled into Columbus. The train carried a cannon, fired as it came up on each town along the way so nobody could miss the news. Through service to Athens began in the summer of 1870.</p>'
 '<p>The line was built for the valley&rsquo;s salt and coal, and the brick industry that made the region famous grew up beside it soon after. By 1899 the company had become the Hocking Valley Railway, the largest independent railroad that stayed entirely inside Ohio, reaching from Toledo and Lake Erie down to the Ohio River towns of Pomeroy and Gallipolis.</p>'
 + fig(PH_A1, 'Black and white photo of a large Hocking Valley articulated steam locomotive hauling a long string of coal hoppers along a straight track', 'A Hocking Valley A-1, a 2-6-6-2, takes a coal train toward Lake Erie in the late 1920s.', 2560, 1618, 'Photo: E.H. Miller collection, via the Hocking Valley Scenic Railway.')
 + '<p>On April 30, 1930 the Hocking Valley merged into the Chesapeake and Ohio and became its Hocking Division. Passenger trains on the lines east of Columbus stopped on December 31, 1949, and many of the old depots were pulled down. Freight dwindled for decades, and the last of it through Nelsonville ended in the early 1980s.</p>'
 '<dl class="amx-roster hv-era">' + ''.join(f'<div><dt><b>{y}</b><span>{n}</span></dt><dd>{t}</dd></div>' for y, n, t in ERAS) + '</dl>'
 '<h3 class="amx-h3">Ten years on one Consolidation</h3>'
 '<p>The rescue began before the C&amp;O had quite let go. In the late 1960s a group of enthusiasts bought a former Lake Superior and Ishpeming 2-8-0, No. 33, and moved it to Columbus to restore. In 1972 they formed the Hocking Valley Scenic Railway as a nonprofit, and a few years later bought the old Hocking Valley Monday Creek branch and brought No. 33 to Nelsonville. For its first decade the big Consolidation was the railroad&rsquo;s only locomotive, so even the smallest switching move meant raising steam. The first diesel, a 45-ton Army switcher, did not arrive until late 1981, and the present depot went up in 1982.</p>'
 + fig(PH_33, 'Black steam locomotive No. 33 with a dark green Chesapeake and Ohio passenger coach behind it, smoke rising over autumn trees', 'No. 33, the 2-8-0 that ran every Hocking Valley train for ten years.', 4096, 3183, 'Photo: Burt Harter, via the Hocking Valley Scenic Railway.')
 + '<p>As C&amp;O freight faded, the volunteers faced being cut off from the national network, so around 1984 they bought a long piece of the main line between Nelsonville and Logan and moved their trains onto it. Money was so tight that each season opened on a loan, and the Monday Creek line was scrapped to keep the railroad going. In the 1990s C&amp;O GP7 No. 5833 took over as the main engine. New boiler rules sidelined No. 33 after the 1996 season, and in 2003 it went to Jerry Joe Jacobson&rsquo;s Ohio Central in trade for GP10 No. 701. It is now displayed indoors at the <a href="/museums/age-of-steam-roundhouse-museum-sugarcreek-ohio">Age of Steam Roundhouse Museum in Sugarcreek</a>, which the railroad calls good hands. The valley went 19 years without steam until Beech Bottom Power Company No. 3 returned it in 2015. Today the railroad describes itself as one of the premier tourist lines in Ohio, still working with cars from as far back as 1916 on track from the late 1860s.</p>'
 '</section>' + only)

# ---------------------------------------------------------------- 2b. Equipment (the railroad's collection)
dm = re.search(r'<div class="rtt-mp-dm">[\s\S]*?</ol></div>', ORIG).group(0)
VIDEO = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">[\s\S]*?</section>', ORIG).group(0)
PHOTOS = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">[\s\S]*?</section>(?=\n?<aside class="rtt-mp-unique)', ORIG).group(0)
LOCOS = [('5833', 'GP7, 1952', 'Built by EMD for the C&amp;O in October 1952 with 1,500 horsepower. It spent the 1970s on the Chicago South Shore and South Bend as No. 1508, came back to the C&amp;O in 1982 and joined the railway in 1986. The C&amp;O Railway Historical Society helped return it to its as-built look. Running.'),
         ('701', 'GP10, 1957', 'Built as Illinois Central GP9 No. 9307, rebuilt at the Paducah shops in 1974 as ICG 8307, then MidSouth 1031 and Southern Pacific Construction Services, where it got its number and paint. Arrived from Ohio Central in September 2003. Running.'),
         ('3', '0-6-0, 1920', 'Baldwin built it in March 1920 for Beech Bottom Power Company from spare parts, including a boiler meant for a Grand Trunk engine that never existed. It moved coal and then ash, was displayed in Cumberland, Ohio after 1968, came to the railway in 1982 and was restored from 2001 to 2015. Running.'),
         ('105', 'SW1200, 1950s', 'A Norfolk and Portsmouth Belt Line switcher with 1,200 horsepower, bought from ADM as No. 1231 in 2023. It reached Nelsonville in March 2024 and, after two and a half years of work, carried its first passengers in October 2026. Running.'),
         ('4005', 'RS-4-TC, 1954', 'A 500-horsepower Baldwin for the Department of Defense, acquired in 1996 and painted blue in 1999. Used for shop switching and track work. Not running.'),
         ('7318', '45-tonner, 1948', 'A GE centercab built for the Army and the railway&rsquo;s first diesel (1981). Long numbered 7315, it got its original number back in 2003. Awaiting repairs.'),
         ('8122', 'Whitcomb 65DE19a, 1944', 'Built for service in Italy late in World War II but never left the country. From Cargill in 2001, running again in 2005, stored now for a cosmetic return to Army black. Not running.')]
CARS = [('1916', 'B&amp;O combine No. 1497', 'The oldest car, built for B&amp;O predecessor Cincinnati, Indianapolis and Western; half baggage, half passengers. Here since the 1970s.'),
        ('1920s', 'Three Rock Island commuter cars', 'Chicago-area cars seating 100 each, here since the early 1980s; no restrooms or luggage racks.'),
        ('1929', 'Power car No. 90921', 'Built as a C&amp;O caboose at the Hocking Valley Railway shops in Logan; since 2021 it carries the generator that powers most of the coaches. Penn Central transfer caboose No. 18365 (1969, converted 1997) is the backup.'),
        ('1939', 'B&amp;O day coach No. 3501', 'Once on the Cincinnatian between Cincinnati and Detroit; restored in 2006 with plush seats and the train&rsquo;s only air conditioning.'),
        ('1950', 'Four Canadian Pacific coaches', 'Canadian Car and Foundry coaches that ran Wisconsin excursions as the &ldquo;Chippewa Valley,&rdquo; bought from the <a href="/museums/dennison-railroad-depot-museum-ohio">Dennison Railroad Depot Museum</a> in 2015. One wears CP colors again; two are table cars for dinner trains.'),
        ('1950', 'Diner No. 8528', 'Budd built it for Southern Pacific&rsquo;s Sunset Limited as No. 10213; Amtrak ran it until 2015 and the railway bought it in 2019. Forty-eight seats at twelve tables of four.'),
        ('Converted', 'Three open-air cars', 'Former flat cars given sides, floors, seats and roofs. They ride in warm months and fill first.')]
gear = ('<section class="rtt-mp-sec amx" id="museum" aria-labelledby="hv-gear-h"><h2 id="hv-gear-h">Geeps, a Baldwin six-wheeler and a Sunset Limited diner</h2>'
 '<p>There is no separate museum building in Nelsonville. The collection is the train itself, and the depot holds some railroad memorabilia in the waiting room. The roster counts seven locomotives, four of them in running order, and passenger cars built between 1916 and the 1960s. Which engine and which cars show up on a given day is the railroad&rsquo;s call, and it may swap them without notice; seats are first come, first served on most trains.</p>'
 '<h3 class="amx-h3">The locomotives</h3>'
 '<dl class="amx-roster hv-loco">' + ''.join(f'<div><dt><b>No. {n}</b><span>{t}</span></dt><dd>{d}</dd></div>' for n, t, d in LOCOS) + '</dl>'
 + fig(PH_105, 'Red and yellow switcher locomotive No. 105 lettered Hocking Valley stopped at a road crossing beside a stop sign', 'SW1200 No. 105, the newest engine on the roster, made its passenger debut in October 2026.', 1387, 1220)
 + '<h3 class="amx-h3">The cars you ride in</h3>'
 '<dl class="amx-roster hv-cars">' + ''.join(f'<div><dt><b>{y}</b><span>{n}</span></dt><dd>{d}</dd></div>' for y, n, d in CARS) + '</dl>'
 '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the Hocking Valley Scenic Railway">' + dm + '</aside></section>'
 + VIDEO + PHOTOS)

# ---------------------------------------------------------------- 3. Other trips and fares
trips = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="hv-rides-h"><h2 id="hv-rides-h">Bandits, bunnies and Bigfoot: the rest of the timetable</h2>'
 '<p>Almost every Hocking Valley train is a round trip from the Nelsonville Depot to East Logan and back on the same track, 22 miles in all, so the scenery comes twice with no loop. The line follows the Hocking River past the stone remains of Hocking Canal Lock No. 19, and you also see the valley&rsquo;s working side: gravel pits and a lumber yard. What changes from train to train is the theme, the engine and the food.</p>'
 '<ol class="amx-list" role="list">'
 + xtrip('22', 'miles round trip', 'East Logan train', 'Saturdays and Sundays at 1 pm, Memorial Day weekend through September &middot; about 2 hours 15 minutes',
   '<p>The railroad&rsquo;s signature ride, diesel-pulled, in vintage coaches and, in warm weather, the open-air cars. Most of these weekend trips stop for about 30 minutes at Robbins Crossing Historical Village, Hocking College&rsquo;s re-created Southeast Ohio settlement from 1830 to 1880 with log cabins, costumed students and volunteers, blacksmithing, wood-stove cooking and kettle corn, plus a nature center next door. The village is not part of the railroad and the stop is skipped when the campus has a festival.</p>'
   '<p class="amx-trip__fare">2026 fares: adults $22, seniors 60 and up $20, ages 3 to 12 $17, wheelchair $20.</p>',
   fhb(fh(EASTLOGAN), 'East Logan dates', 'east-logan', 'amx-btn') + al('summer', 'Email me when 2027 dates post', 'amx-link'))
 + xtrip('11', 'am and 2:30 pm in October', 'October Fall Foliage Trains', 'Thursday to Sunday through October (and November 1 in 2026) &middot; weekdays 1 pm',
   '<p>The busiest weeks of the year, with the hillsides turning orange and red. Same fares and route as the East Logan train; the weekday foliage trains do not stop at Robbins Crossing.</p>'
   '<p class="amx-trip__fare">2026 fares: $22, $20 seniors and military, $17 ages 3 to 12.</p>',
   fhb(fh(FOLIAGE), 'Foliage train dates', 'foliage', 'amx-btn'))
 + xtrip('3', 'steam weekends in 2026', 'Steam Specials behind No. 3', '11 am and 3 pm on set weekends; 2026 had March 28 and 29, May 16 and 17 and November 7 and 8',
   '<p>The one way to ride behind the coal-fired 1920 Baldwin. Space is limited and the railroad recommends buying early; it can still switch to diesel without notice, and steam tickets are not refundable. In March 2026 No. 3 also pulled a Pizza and Pop Express with personal pan pizzas from Little Italy in Nelsonville.</p>'
   '<p class="amx-trip__fare">2026 fares: adults $30, seniors $27, ages 3 to 12 $21.</p>',
   fhb(fh(STEAM), 'Steam Special dates', 'steam', 'amx-btn') + al('steam', 'Email me when steam dates post', 'amx-link'))
 + xtrip('6', 'robbery nights in 2026', 'Ohio&rsquo;s Friendliest Train Robbery', 'Saturdays at 6 pm in summer; 2026 had June 13 and 27, July 11 and 25, August 8 and 29',
   '<p>Riders get play money before the train leaves, then bandits on horseback stop the train and come through collecting it. The guns fire blanks only and the crew keeps it friendly. These trains are diesel-pulled and sell out fast.</p>'
   '<p class="amx-trip__fare">2026 fares: adults $27, seniors and wheelchair $25, ages 3 to 12 $23.</p>',
   fhb(fh(ROBBERY), 'Robbery Train dates', 'robbery', 'amx-btn') + al('robbery', 'Email me when robbery dates post', 'amx-link'))
 + xtrip('2', 'Easter trains, 11 am and 2 pm', 'Easter Bunny Train and Egg Hunt', 'A Saturday before Easter; April 4 in 2026',
   '<p>On the way back from East Logan the train stops at the Easter Bunny&rsquo;s secret spot, where the hunt is laid out in separate areas by age. Eggs hold candy and prize tickets that kids trade in at the prize tent, then everyone reboards. The railroad says these trains sell out every year.</p>'
   '<p class="amx-trip__fare">2026 fares: adults $26, seniors $22, ages 3 to 12 $21, wheelchair $22.</p>',
   fhb(fh(EASTER), 'Easter train dates', 'easter', 'amx-btn') + al('easter', 'Email me when Easter tickets open', 'amx-link'))
 + xtrip('3', 'hour dinner trips', 'Elegant Dinner Trains and the Starbrick BBQ train', 'Select evenings; fall 2026 dinners left at 6 pm on October 17 and November 7',
   '<p>Chef Alfonso Contrisciani cooks a full-course dinner on the way to East Logan and back, served in the Sunset Limited diner and the converted Canadian Pacific table cars. Gluten-free and vegetarian plates need 48 hours&rsquo; notice, separately booked parties can ask to sit together, and the dinner cars are not wheelchair accessible. A two-hour BBQ and Brews train with food from Starbrick runs some evenings too.</p>'
   '<p class="amx-trip__fare">2026: Elegant Dinner Train from $95; BBQ and Brews $65, all ages.</p>',
   fhb(fh(DINNER), 'Dinner train dates', 'dinner', 'amx-btn'))
 + '</ol>'
 '<p>Smaller one-offs fill in the calendar: the <b>Halloween Train</b> (October 23, 24, 30 and 31 in 2026, treats and costumes, from $27), a <b>Memorial Day Train</b> on which veterans and active military ride free, a narrated <b>Labor Day</b> train, the <b>Fireworks Express</b> to Thunder in the Valley, which the railroad calls Southeast Ohio&rsquo;s largest fireworks show, a <b>Living History Express</b> with reenactors and music from Appalachian Ohio&rsquo;s past, a <b>Civil War Special</b>, a September <b>Steampunk Steam Special</b>, an <b>America 250 Military Heritage Express</b> and, yes, a <b>Bigfoot Spotting Express</b>.</p>'
 '<h3 class="amx-h3">Hocking Valley fares at a glance</h3>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Hocking Valley Scenic Railway 2026 fares by train</caption><thead><tr><th scope="col">Train</th><th scope="col">Adult 13+</th><th scope="col">Senior 60+</th><th scope="col">Ages 3 to 12</th></tr></thead><tbody>'
 '<tr><th scope="row">East Logan and fall foliage</th><td>$22</td><td>$20</td><td>$17</td></tr>'
 '<tr><th scope="row">Santa Train</th><td>$26</td><td>$22</td><td>$21</td></tr>'
 '<tr><th scope="row">Easter Bunny Train</th><td>$26</td><td>$22</td><td>$21</td></tr>'
 '<tr><th scope="row">Train Robbery</th><td>$27</td><td>$25</td><td>$23</td></tr>'
 '<tr><th scope="row">Steam Special</th><td>$30</td><td>$27</td><td>$21</td></tr>'
 '<tr><th scope="row">New Year&rsquo;s Eve, Pizza and Pop</th><td>$38</td><td>$34</td><td>$27</td></tr>'
 '</tbody></table></div>'
 '<p class="amx-note">Children under 3 ride free on a lap on every train listed. Active and retired military pay the senior fare (bring proof). Online orders show as &ldquo;FareHarbor&rdquo; on your card statement, and tickets go on sale one season at a time. Fares from the railroad&rsquo;s ride pages and FareHarbor listings, checked December 8, 2026.</p></section>')

SEASONS = [('christmas-2027', 'Santa Train 2027', True), ('nye', 'New Year&rsquo;s Eve Train', False), ('easter', 'Easter Bunny Train', False), ('steam', 'Steam Specials', False), ('robbery', 'Train Robbery nights', False), ('summer', 'East Logan and fall foliage trains', False)]
NAMES = {'christmas-2027': 'Nelsonville Santa Train 2027', 'santa': 'Nelsonville Santa Train 2026', 'nye': 'Hocking Valley New Year’s Eve Train',
         'easter': 'Hocking Valley Easter Bunny Train 2027', 'steam': 'Hocking Valley Steam Specials 2027', 'robbery': 'Hocking Valley Train Robbery 2027',
         'summer': 'Hocking Valley East Logan and foliage trains 2027', 'east-logan': 'Hocking Valley East Logan train', 'foliage': 'Hocking Valley fall foliage trains', 'dinner': 'Hocking Valley dinner trains'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="hv-year-h"><h2 id="hv-year-h">Nelsonville seat alerts, season by season</h2>'
 '<ul class="amx-cal" role="list"><li><b>March</b><span>First Steam Specials of the year and the Pizza and Pop Express behind No. 3.</span></li>'
 '<li><b>April</b><span>Easter Bunny Train and egg hunt, usually sold out.</span></li>'
 '<li><b>May</b><span>Pre-season steam weekend, then the Memorial Day Train and the start of 1 pm East Logan weekends.</span></li>'
 '<li><b>June to August</b><span>Weekend East Logan trains, six Saturday train robberies and the Independence Day Fireworks Express.</span></li>'
 '<li><b>September and October</b><span>Labor Day train, then foliage trains Thursday to Sunday and the Halloween Train.</span></li>'
 '<li><b>November and December</b><span>Fall Steam Specials and dinner trains, the Santa Train from late November, and the New Year&rsquo;s Eve Train.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="hv-alert-h"><h3 id="hv-alert-h">Get a note when Nelsonville seats open</h3><p>Pick the trains you care about. We send one short email when each goes on sale, which matters most for Santa and Easter, the two that sell out first.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the Nelsonville dates</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not by the railroad, and only about the trains you picked. Unsubscribe in one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, people, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="hv-kids-h"><h2 id="hv-kids-h">Matching a Hocking Valley train to your child</h2>'
 '<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Under 3 ride free on a lap. An 11 am Santa Train or a summer 1 pm train fits around naps better than an evening run, and you can bring snacks and a bottle on board.</span></li>'
 '<li><b>Ages 3 to 6</b><span>The Santa Train and the Easter Bunny Train, which has its own hunting area for the littlest kids. The open-air cars in warm weather give a clear view of the river.</span></li>'
 '<li><b>Ages 6 to 12</b><span>The train robbery (play money and horses), the Halloween Train in costume, a Steam Special behind No. 3 and the Robbins Crossing stop with its blacksmith.</span></li>'
 '<li><b>Teens and rail fans</b><span>The roster, the 1952 C&amp;O Geep in original paint, the 1950 Sunset Limited diner and the history behind No. 33.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Food is fine.</b> No meals are served on regular trains, but you may bring your own food and non-alcoholic drinks, and the gift shop sells pop and light snacks. Picnic tables by the depot are first come, first served.</li>'
 '<li><b>Bathroom before boarding.</b> The railroad urges everyone to use the depot restrooms; the train keeps at least one restroom for emergencies, and the big trains carry two more.</li>'
 '<li><b>A friendly crew.</b> Among the visitor reviews the railroad shares is a grandmother whose 3-year-old grandson danced to the music on board, and families often mention staff helping them from the ticket window to their seats.</li><li><b>Split up at the depot.</b> Seating is open, so send one adult to claim seats while another picks up the paper tickets inside.</li>'
 '<li><b>Dress for the car.</b> Only one coach has air conditioning and it is not always on the train; coaches are heated in cold months, and the open-air cars go out only in warm weather.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Regular trains weekends May to October; fall foliage trains Thursday to Sunday in October (weekdays 1 pm, weekends 11 am and 2:30 pm); depot opens two hours before the first train</dd>',
              '<dd>Santa Trains November 28 to December 20, 2026 (weekends 11 am and 2 pm, select evenings 6 pm); New Year&rsquo;s Eve Train December 31 at 10:30 pm; regular trains Saturday and Sunday at 1 pm from Memorial Day weekend through September; foliage trains Thursday to Sunday in October; depot opens two hours before the first train</dd>'),
             ('<dd>Fall foliage fares: adults $22, seniors and military $20, ages 3 to 12 $17, under 3 free on a lap</dd>',
              '<dd>Santa Train 2026: adults $26, seniors and military $22, ages 3 to 12 $21, under 3 free on a lap. Regular and foliage trains: $22, $20 and $17</dd>'),
             ('<dd>About 2-hour round trips; Steam Specials from $30, Halloween from $27, Santa Train from $26, dinner trains from $95</dd>',
              '<dd>Round trips of about 2 hours to East Logan; adult fares $30 for Steam Specials, $27 for Halloween and robbery trains, $26 for Santa, $38 for New Year&rsquo;s Eve, dinner trains from $95</dd>'),
             ('checked October 19, 2026. Confirm before you go.', 'checked December 8, 2026. Confirm before you go.')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="hv-before-h"><h2 id="hv-before-h">Paper tickets, gravel lots and a gift shop across the tracks</h2>'
 + fig(PH_DEPOT, 'Blue and yellow C&amp;O diesel No. 5833 with coaches stopped at a road crossing in front of the small red wooden Nelsonville depot', 'The Nelsonville Depot, built in 1982 and modeled on the Hocking Valley Railway station at Rising Sun, Ohio.', 2048, 1434)
 + '<ul class="amx-dos" role="list">'
 '<li><b>Where to go.</b> Every train boards at the Nelsonville Depot, 33 West Canal Street, Nelsonville, OH 45764, near the Rocky Outdoor Gear Store and the Black Diamond Brewery and Distillery. Inside are the ticket office, a waiting room, restrooms and railroad memorabilia.</li>'
 '<li><b>Your email is not a ticket.</b> Go into the depot with the confirmation or a photo ID and collect paper tickets; nothing is mailed. The gift shop is a different building and does not sell tickets.</li>'
 '<li><b>Thirty minutes early,</b> 45 minutes to an hour if anyone needs the wheelchair lift. Trains leave on time and there are no refunds for missing one. To cancel a reservation, email at least 24 hours before your date.</li>'
 '<li><b>Parking is free</b> in two lots: a paved one off Canal Street and a gravel one with two accessible spaces. The small wooden gift shop between them sells T-shirts, hats, railroad souvenirs, pop and snacks on most train days.</li>'
 '<li><b>Wheelchairs.</b> A mobile lift, built thanks to member Ed Faris, reaches three coaches. The parking lots are mostly gravel, but the area around the depot is paved and you can drop riders at the walkway across the tracks. The depot keeps a wheelchair for anyone who cannot walk the length of the train, but its restrooms are not wheelchair accessible. Call ahead so space can be held. The New Year&rsquo;s Eve train, dinner cars and Fireworks Express are not accessible.</li>'
 '<li><b>Two phone numbers.</b> Reservations at 855-32-DEPOT; the depot itself at (740) 753-9531 on operating days. Hungry before the train? The railroad points to Starbrick BBQ next door at the Rocky Outlet and the fast food in town.</li></ul>'
 + panel + '</section>')
people = ('<section class="rtt-mp-sec amx" id="help" aria-labelledby="hv-help-h"><h2 id="hv-help-h">Volunteers who took out a loan to open each season</h2>'
 '<p>There is no big company behind the Hocking Valley Scenic Railway. It is a 501(c)(3) run mainly by volunteer members who sell the tickets, crew the trains, answer the email and spend the off-season rebuilding engines and coaches, which is why replies can take a little while. You can help by riding, donating on the website, joining the newsletter, or asking at the depot about membership and volunteer shifts.</p>'
 '<p><b>Charters and groups.</b> The railroad rents whole trains for birthdays, weddings, field trips and company outings, for 50 or more riders and with no minimum headcount, booked at least a month ahead and priced by distance and equipment. A car can also be rented for a party. Groups of 30 or more on a regular weekend train must reserve two weeks ahead. There are no group discounts on regular or special event trains, but bus drivers and tour guides ride free. Cancellations need 72 hours&rsquo; notice, deposits may be required and are not refundable, and a group running more than ten minutes late should call the depot. Arrange it at hvsr.nelsonville@gmail.com or (740) 753-9531 on weekends from May to October.</p></section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
share = (f'<aside class="amx amx-share" aria-labelledby="hv-share-h" data-ke-skip><img src="{PH_5833}" alt="Blue and yellow diesel No. 5833 leading a short passenger train past green trees on a sunny day" width="2048" height="1365" loading="lazy" decoding="async"><div><h2 id="hv-share-h">Riding with grandparents or friends?</h2><p>Send them the Santa seat board, the fares and the depot rules in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (S + '/train-rides/santa/', 'Hocking Valley Scenic Railway: Santa Train'), (S + '/train-rides/new-years-eve-train-fireworks/', 'Hocking Valley Scenic Railway: New Year&rsquo;s Eve Train and Fireworks'),
    (S + '/about/', 'Hocking Valley Scenic Railway: About Us and history'), (S + '/the-train/', 'Hocking Valley Scenic Railway: Locomotives and rolling stock'),
    (S + '/our-depot/', 'Hocking Valley Scenic Railway: Nelsonville Depot'), (S + '/faq/', 'Hocking Valley Scenic Railway: FAQ'),
    (S + '/accessibility/', 'Hocking Valley Scenic Railway: Accessibility'), (S + '/groups/', 'Hocking Valley Scenic Railway: Groups and charters'),
    (S + '/robbins-crossing-historical-village/', 'Hocking Valley Scenic Railway: Robbins Crossing Historical Village'),
    ('https://fareharbor.com/embeds/book/hvsry/items/?full-items=yes&amp;flow=no&amp;' + TAGS, 'Hocking Valley Scenic Railway on FareHarbor: rides, fares and seat calendar')]) + '</ul>', 1)
src = src.replace('<a href="https://fareharbor.com/embeds/book/hvsry/items/?', '<a href="https://fareharbor.com/embeds/book/hvsry/items/?', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Ride details, fares, rules, roster and history come from the railroad&rsquo;s own website and its FareHarbor listings, and seat status from its FareHarbor calendar, all checked December 8, 2026. Background from Wikipedia. First written October 19, 2026. Photos are the railroad&rsquo;s own, from its website, with the photographers it credits.')

FAQ = [
 ('Is the Hocking Valley Scenic Railway Santa Train sold out?', 'Nearly. On December 8, 2026 the railroad&rsquo;s FareHarbor calendar showed every Santa Train from December 10 to 20 as sold out except the 2 pm train on Sunday, December 13, which was still taking bookings. The earlier trains from November 28 to December 6 have run. Check the calendar for returned seats, or try the Zanesville &amp; Western Santa Train in Mount Perry.'),
 ('How much are Hocking Valley Scenic Railway tickets?', 'For the 2026 Santa Train, $26 for adults 13 and up, $22 for seniors 60 and up and military, $21 for ages 3 to 12 and $22 for a wheelchair ticket. Regular East Logan and fall foliage trains are $22, $20 and $17. Steam Specials are $30 for adults and robbery trains $27. Children under 3 ride free on a lap.'),
 ('When does the Hocking Valley Santa Train run?', 'In 2026 from Saturday, November 28 to Sunday, December 20, Thursday to Sunday. Weekend trains leave Nelsonville at 11 am and 2 pm, and 6 pm evening trains run on November 28, December 3, 4, 5, 10, 11, 12, 17, 18 and 19. Each ride is about two hours, out to East Logan and back.'),
 ('Is there a Christmas train in the Hocking Hills?', 'Yes. The Hocking Valley Scenic Railway&rsquo;s Santa Train leaves from Nelsonville, which the railroad describes as a close drive to the Hocking Hills. Santa visits every child on board, the coaches are heated and decorated, and kids get a candy cane.'),
 ('What happens on the Nelsonville Santa Train?', 'Santa boards the train and stops to see each child while it rolls along the Hocking River toward East Logan. Christmas music plays through the train and every coach is heated and decorated inside and out. After the visit each child gets a candy cane, and the railroad suggests bringing a Christmas list to share.'),
 ('What is the Hocking Valley Scenic Railway schedule?', 'Regular trains run Saturdays and Sundays at 1 pm from Memorial Day weekend through September. In October, foliage trains run Thursday to Sunday, at 1 pm on weekdays and 11 am and 2:30 pm on weekends. Special trains fill the rest of the year: Steam Specials, Easter, robbery nights, Halloween, Santa and New Year&rsquo;s Eve.'),
 ('How long is the Nelsonville train ride?', 'Most trains are a 22-mile round trip to East Logan that takes about two hours, or about two hours 15 minutes with the 30-minute stop at Robbins Crossing Historical Village. Dinner trains run about three hours. Add 30 minutes before departure to collect paper tickets at the depot.'),
 ('When does the Hocking Valley steam train run?', 'Only on Steam Special dates, when the 1920 Baldwin 0-6-0 No. 3 pulls the train to East Logan and back at 11 am and 3 pm. In 2026 those were March 28 and 29, May 16 and 17 and November 7 and 8. The railroad posts new dates on its website and social media and may switch to diesel without notice.'),
 ('Where do you board the Hocking Valley Scenic Railway?', 'At the Nelsonville Depot, 33 West Canal Street, Nelsonville, Ohio 45764, near the Rocky Outdoor Gear Store. Parking is free in two lots, one off Canal Street and a gravel lot with two accessible spaces. Go inside the depot for your paper tickets, because the email confirmation is not a ticket.'),
 ('Does the Hocking Valley Scenic Railway have a New Year&rsquo;s Eve train?', 'Yes. On December 31 it leaves Nelsonville at 10:30 pm and stops near midnight on the way back from East Logan for fireworks. Families ride in the Pizza and Pop section ($38 adults, $27 ages 3 to 12); Wine and Cheese is 21 and up at $40. The 2026 train was sold out on December 8 and is not wheelchair accessible.'),
 ('Is the Hocking Valley Scenic Railway wheelchair accessible?', 'Partly. A mobile wheelchair lift serves three coaches, and riders need a wheelchair ticket because space is very limited. Arrive 45 minutes to an hour early and call ahead. The depot area is paved, but the lots are mostly gravel and the depot restrooms are not accessible. Dinner cars and the New Year&rsquo;s Eve train are not accessible.'),
 ('Can you bring food on the Hocking Valley train?', 'Yes. Regular trains do not serve food, but you may bring your own food and non-alcoholic drinks on board, and the gift shop sells pop and light snacks. On the New Year&rsquo;s Eve train you can bring food and soft drinks but no alcohol. There are picnic tables by the depot.'),
 ('Is the Hocking Valley Scenic Railway good for toddlers?', 'Yes. Children under 3 ride free on a lap, you can bring snacks, and a two-hour round trip is manageable for most little ones. Use the depot restrooms first, since the train has only an emergency restroom. The Santa and Easter Bunny trains are the favorites for preschoolers.'),
 ('Can you rent the Hocking Valley train for a birthday party?', 'Yes. Whole charter trains for 50 or more riders can be booked for birthdays, weddings, field trips and company events at least a month ahead, priced by distance and equipment, and single cars can be rented for parties. Email hvsr.nelsonville@gmail.com or call (740) 753-9531 on weekends from May to October.'),
 ('Where is Hocking Valley steam engine No. 33 now?', 'The 2-8-0 that ran every Hocking Valley train in the railroad&rsquo;s first decade was sidelined after 1996 by new boiler rules and traded to Ohio Central in 2003 for GP10 No. 701. It is now displayed indoors at the Age of Steam Roundhouse Museum in Sugarcreek, Ohio.'),
 ('Who runs the Hocking Valley Scenic Railway?', 'A 501(c)(3) nonprofit founded in 1972 and run mainly by volunteer members, who restore, maintain and operate the historic equipment. You can support it by riding, donating online, subscribing to the newsletter or asking at the depot about membership and volunteering.'),
 ('What other train rides are near Nelsonville?', 'The Zanesville &amp; Western Scenic Railroad in Mount Perry is about 29 miles north and runs its own Santa Train, and the Mt. Perry Scenic Train is about the same distance. The Buckeye Lake Museum railroad exhibits are about 35 miles away, the Byesville Scenic Railway about 51 miles and the Ohio History Connection railroad collection in Columbus about 53 miles.'),
]
strip_t = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Nelsonville train questions <em>families send us</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Santa Train'), ('story', 'The coal line'), ('museum', 'Engines and cars'), ('photos', 'Photos'), ('rides', 'Other trains and fares'),
    ('year', 'Seat alerts'), ('kids', 'By age'), ('before', 'At the depot'), ('nearby', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = strip_t(LEDE_HTML)
PL = {"@type": "Place", "name": "Nelsonville Depot, Hocking Valley Scenic Railway", "address": {"@type": "PostalAddress", "streetAddress": "33 West Canal Street", "addressLocality": "Nelsonville", "addressRegion": "OH", "postalCode": "45764", "addressCountry": "US"}}
FHU = lambda pk, extra='': f'https://fareharbor.com/embeds/book/hvsry/items/{pk}/{extra}?full-items=yes&flow=no&asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
def trip(key, name, desc, offers, dur, url):
    t = {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url,
         "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + av} for n, p, av in offers]}
    if dur: t['duration'] = dur
    return t
TT = [trip('santa', 'Santa Train, Hocking Valley Scenic Railway', 'Round trip from Nelsonville to East Logan in heated, decorated coaches with Christmas music; Santa visits every child, who then gets a candy cane. November 28 to December 20, 2026, weekends 11 am and 2 pm and select evenings 6 pm. On December 8 only the December 13 2 pm train was still bookable.',
           [('Adult 13+', 26, 'LimitedAvailability'), ('Senior 60+ or military', 22, 'LimitedAvailability'), ('Child 3 to 12', 21, 'LimitedAvailability'), ('Wheelchair ticket', 22, 'LimitedAvailability')], 'PT2H', FHU(SANTA, 'calendar/2026/12/')),
      trip('new-years-eve', 'New Year’s Eve Train and Fireworks, Nelsonville', 'Departs 10:30 pm December 31, 2026 to East Logan and back, stopping near midnight for fireworks; Pizza and Pop or 21+ Wine and Cheese seating. Sold out for 2026.',
           [('Pizza and Pop adult', 38, 'SoldOut'), ('Pizza and Pop senior or military', 34, 'SoldOut'), ('Pizza and Pop child 3 to 12', 27, 'SoldOut'), ('Wine and Cheese 21+', 40, 'SoldOut'), ('Wine and Cheese senior or military', 36, 'SoldOut')], 'PT2H', FHU(NYE)),
      trip('east-logan', 'East Logan train, Hocking Valley Scenic Railway', '22-mile diesel round trip from Nelsonville to East Logan along the Hocking River, Saturdays and Sundays at 1 pm from Memorial Day weekend through September, usually with a stop at Robbins Crossing Historical Village.',
           [('Adult 13+', 22, 'PreOrder'), ('Senior 60+', 20, 'PreOrder'), ('Child 3 to 12', 17, 'PreOrder')], 'PT2H15M', FHU(EASTLOGAN)),
      trip('steam', 'Steam Special behind No. 3, Nelsonville', 'Round trip to East Logan behind the 1920 Baldwin 0-6-0 No. 3 on set weekends at 11 am and 3 pm.',
           [('Adult 13+', 30, 'PreOrder'), ('Senior 60+', 27, 'PreOrder'), ('Child 3 to 12', 21, 'PreOrder')], 'PT2H', FHU(STEAM))]
museum_id = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T18:00:00-05:00'; n['description'] = LEDE
    if n.get('@id', '').endswith('#museum'):
        museum_id = n['@id']
        n['description'] = LEDE; n['priceRange'] = '$17 to $40'; n['telephone'] = '+1-740-753-9531'
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday", "Sunday"], "opens": "11:00", "closes": "20:00", "validFrom": "2026-11-28", "validThrough": "2026-12-20"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Thursday", "Friday"], "opens": "18:00", "closes": "20:00", "validFrom": "2026-12-03", "validThrough": "2026-12-18"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares', 'Train rides')] + [
            {"@type": "PropertyValue", "name": "Santa Train 2026 fares", "value": "$26 adults 13+, $22 seniors 60+ and military, $21 ages 3 to 12, $22 wheelchair, under 3 free on a lap"},
            {"@type": "PropertyValue", "name": "Regular and fall foliage fares 2026", "value": "$22 adults, $20 seniors, $17 ages 3 to 12"},
            {"@type": "PropertyValue", "name": "Route", "value": "22-mile round trip, Nelsonville to East Logan, on the 1869 Columbus and Hocking Valley line"},
            {"@type": "PropertyValue", "name": "Founded", "value": "1972, volunteer 501(c)(3)"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip_t(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip_t(a)}} for i, (q, a) in enumerate(FAQ)]
assert museum_id
for t in TT: t['provider'] = {"@id": museum_id}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-hv')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
P = '.rtt-post.rtt-post.amx-page '
EXTRA = ('<style id="amx-hv-css">' + P + 'figure.amx-ph{margin:22px 0!important;padding:0!important}'
 + P + 'figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 + P + 'figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}'
 + P + '.amx-share img{object-fit:cover}' + P + 'button.amx-link{border:0!important;background:none!important;padding:0!important;cursor:pointer}'
 + P + '.hv-board td{font:600 14px/1.5 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important;color:#231c19!important;text-align:left!important}'
 + P + '.hv-board th[scope=row]{white-space:nowrap}' + P + '.amx-tbl{position:relative}' + P + '.hv-board table{min-width:0!important;width:100%!important}' + P + '.hv-board thead th{color:#f8f4ee!important}'
 + P + '.hv-slot{display:inline-block;margin:2px 8px 2px 0;padding:3px 10px;border-radius:999px;font-size:13px;line-height:1.4}'
 + P + '.hv-slot--x{background:#efe6da;color:#6b5f55}' + P + '.hv-slot--x s{color:#8c1005}'
 + P + 'a.hv-slot--ok{background:#1f3326;color:#f8f4ee!important;text-decoration:none!important;font-weight:700}'
 + P + '.hv-era dt b,' + P + '.hv-loco dt b,' + P + '.hv-cars dt b{white-space:nowrap}'
 + P + '#christmas .amx-trip__n span,' + P + '#rides .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 + '@media (max-width:600px){' + P + '.hv-board th,' + P + '.hv-board td{padding:8px 6px!important}' + P + '.hv-board th[scope=row]{white-space:normal}}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Hocking Valley Scenic Railway: Nelsonville Santa Train, rides and fares'),
             ('"arkansas-missouri"', '"hocking-valley"'), ('"amx-1"', '"amx-hv-1"'), ('"ar-springdale"', '"oh-nelsonville"'),
             ('"Arkansas & Missouri Railroad"', '"Hocking Valley Scenic Railway"'), ('"Springdale"', '"Nelsonville"'), ('"Arkansas"', '"Ohio"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + gear + trips + year + kids + before + people + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-ohio"><span aria-hidden="true">&larr;</span> All train museums in Ohio</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ), 'fh links', NEW.count('asn=fhdn'))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'Barnes'] if w in txt], [w for w in ['rtt-s1', 'look-inside', 'rtt-mp-rally', 'rtt-free'] if w in NEW])
