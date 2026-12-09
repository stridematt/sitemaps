# Western Maryland Scenic Railroad, Dec 8 2026 (agent 10 run 7): A&M (amx) design, RULE ZERO + RULE ONE.
# Original: no kids mode, not Museum Verified, passport row kept. Removed: flip book, Bring Rally along, coloring box, Amazon cards.
import json, re, html as H, os, glob
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'western-maryland-scenic-railroad-cumberland'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
W = 'https://wmsr.com'
PE = W + '/the-polar-express-train-ride'
RIDE = '/christmas-train-rides/maryland/polar-express-train-ride-cumberland'
TAG = '?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FHB = 'https://fareharbor.com/embeds/book/wmsr/items/'
def fh(path, label, cls='amx-btn', key=''):
    return (f'<a class="{cls}" href="{FHB}{path}{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{SR}</a>')
al = lambda k, label='Email me about this', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
SQ = 'https://images.squarespace-cdn.com/content/v1/62f5d1d3019d5a1b09a586fb/'
def fig(src, w, hh, alt, cap, credit='Western Maryland Scenic Railroad', cls='amx-ph'):
    if src.startswith('fs:'):
        url = 'https://cdn.filestackcontent.com/resize=width:1400/' + src[3:]
    else:
        url = SQ + src + '?format=1500w'
    if w > 1500 and not src.startswith('fs:'):
        hh = round(hh * 1500 / w); w = 1500
    elif w > 1400 and src.startswith('fs:'):
        hh = round(hh * 1400 / w); w = 1400
    return f'<figure class="{cls}"><img src="{url}" alt="{alt}" width="{w}" height="{hh}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: {credit}.</span></figcaption></figure>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'

# ---------------------------------------------------------------- Polar Express availability (FareHarbor public API, Dec 8 2026)
CLS = [('589511', 'Coach', 'co'), ('589534', 'Table', 'ta'), ('677058', 'First', 'fi'), ('589569', 'Paducah Club', 'pc'), ('589550', 'Dome', 'do')]
SCHED = {'2026-12-11': ['13:00', '15:00', '17:00', '19:00', '21:00'], '2026-12-12': ['13:00', '15:00', '21:00'], '2026-12-13': ['13:00', '15:00', '17:00', '19:00'],
         '2026-12-18': ['13:00', '15:00', '17:00', '19:00', '21:00'], '2026-12-19': ['13:00', '15:00', '17:00', '19:00', '21:00'], '2026-12-20': ['13:00', '15:00', '17:00', '19:00'],
         '2026-12-21': ['13:00', '15:00', '17:00', '19:00'], '2026-12-22': ['13:00', '15:00', '17:00', '19:00'], '2026-12-23': ['13:00', '15:00', '17:00', '19:00'], '2026-12-24': ['13:00', '15:00', '17:00']}
SLOT = {}
for pk, name, ab in CLS:
    cal = json.load(open(os.path.join(D, f'src/cal_{pk}.json')))
    for wk in cal['calendar']['weeks']:
        for day in wk['days']:
            for a in day.get('availabilities', []):
                if a.get('is_bookable') and not a.get('is_sold_out'):
                    st = a['start_at'][:16]
                    SLOT.setdefault(st[:10], {}).setdefault(st[11:16], []).append((pk, name, ab, a['pk']))
HR = {'13:00': '1 pm', '15:00': '3 pm', '17:00': '5 pm', '19:00': '7 pm', '21:00': '9 pm'}
DAY = {'2026-12-11': 'Fri Dec 11', '2026-12-12': 'Sat Dec 12', '2026-12-13': 'Sun Dec 13', '2026-12-18': 'Fri Dec 18', '2026-12-19': 'Sat Dec 19', '2026-12-20': 'Sun Dec 20',
       '2026-12-21': 'Mon Dec 21', '2026-12-22': 'Tue Dec 22', '2026-12-23': 'Wed Dec 23', '2026-12-24': 'Thu Dec 24'}
OPEN_N = 0; FULL_N = 0
def board():
    global OPEN_N, FULL_N
    out = []
    for d in sorted(SCHED):
        times = sorted(set(SCHED[d]) | set(SLOT.get(d, {})))
        cells = []
        for t in times:
            got = SLOT.get(d, {}).get(t, [])
            if got:
                OPEN_N += 1
                links = ''.join(fh(f'{pk}/availability/{apk}/book/', name, 'amx-chip', f'pe-{ab}-{d[8:]}-{t[:2]}') for pk, name, ab, apk in got)
                cells.append(f'<div class="wmx-slot"><b>{HR[t]}</b>{links}</div>')
            else:
                FULL_N += 1
                cells.append(f'<div class="wmx-slot wmx-slot--full"><b>{HR[t]}</b><span>full online</span></div>')
        out.append(f'<li><b>{DAY[d]}</b><span>{"".join(cells)}</span></li>')
    return '<ul class="amx-cal wmx-board" role="list">' + ''.join(out) + '</ul>'
BOARD = board()

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
assert 'rtt-mu-pass' in row
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="MD">\n' + crumb
 + '<p class="rtt-post__meta"><span>Cumberland, Maryland &middot; Updated December 8, 2026 &middot; 15 min read</span></p>'
 + '<p class="rtt-post__lede">In 1913 the Western Maryland Railway built a brick station over the old C&amp;O Canal in Cumberland. Seven decades later the city bought it for a dollar, and today it is where families in pajamas line up for The Polar Express, one hour out and back toward the Narrows with cocoa, a cookie and a silver bell from Santa.</p>'
 + '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">The Polar Express runs through December 24, 2026; Allegheny Winter Express from January 9, 2027</span></p>'
 + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="wmx-xmas-h"><h2 id="wmx-xmas-h">Polar Express nights on Canal Street</h2>'
 '<p>This is one of the licensed versions of the story, and the railroad calls it twice award winning. The train leaves the 1913 station for about an hour. On board, a crew member reads the book aloud, the songs from the film play, and everyone gets hot chocolate and a sugar cookie. Santa walks the cars and hands every passenger a silver sleigh bell to keep. Pajamas are encouraged, and most kids take that seriously. The cars are heated, with restrooms on board.</p>'
 + fig('fs:JREs3MNTHqkBrQ6nv0Be', 2048, 1335, 'Three young girls in pajamas look up wide-eyed at a conductor holding a lantern inside a wood-paneled coach', 'Lantern light and pajamas in Coach.')
 + '<ol class="amx-list" role="list">'
 + xtrip('10', 'dates left', 'The Polar Express Train Ride', 'December 11 to 13 and 18 to 24, 2026 &middot; departures at 1, 3, 5, 7 and on some nights 9 pm &middot; about 1 hour &middot; Western Maryland Railway Station, 13 Canal Street',
   '<p>Pick a class when you book. Coach is open seating at $40 a ticket. First Class adds a souvenir mug and an ornament. Table Class seats you at a table for two or four. Paducah Club, in a lounge car, adds a copy of the book for each booking. Dome Class sells whole tables for four or eight up under the glass. Every ticket carries a $5 Heritage Fee that goes to the old equipment.</p>'
   '<p class="amx-trip__fare">Coach $40; First Class $90; Table $153 for 2 or $305 for 4; Paducah Club $110 a lounge seat or $375 for a table of 4; Dome $555 for 4 or $1,070 for 8. Children 2 and under ride free on a lap.</p>',
   fh('589511/calendar/2026/12/', 'Book Coach seats', 'amx-btn amx-btn--go', 'pe-coach') + fh('589534/calendar/2026/12/', 'Tables and First Class', 'amx-btn', 'pe-table') + f'<a class="amx-link" href="{RIDE}">Our Cumberland Polar Express guide</a>', 'amx-trip amx-trip--xmas')
 + '</ol>'
 f'<h3 class="amx-h3">Every departure still on sale</h3><p>Read from the railroad&rsquo;s FareHarbor calendar for each class on December 8, 2026. Each class name opens that exact train. A time marked full had nothing left online in any class; call (301) 759-4400 in case seats come back. Coach was gone first on most weekend afternoons.</p>'
 + BOARD +
 '<div class="amx-show"><p><b>Diesel this December, not steam</b><span>Since November 2 every train has been pulled by a diesel while steam engine No. 1309 goes through its federally required five-year inspection, staybolts and all. The railroad says it will not advertise steam again until the engine is back together and cleared, so plan on a diesel at the head of your Polar Express.</span></p></div>'
 '<div class="amx-show"><p><b>The ticket rules, in plain words</b><span>Polar Express tickets are final. If you cannot come, the railroad will try to move you to another date the same season, and otherwise gives an in-house credit for its other trains that never expires but cannot buy a future Polar Express. Trains run in snow and rain unless a national weather emergency is declared. Wheelchairs fit only in Standard Coach, so call before you book.</span></p></div>'
 '<p class="amx-note">Dates, classes, fares and policies from wmsr.com&rsquo;s Polar Express page and Polar Express FAQ, the cancellation policy page and the FareHarbor booking calendar, checked December 8, 2026. ' + al('pe-2027', 'Email me when Polar Express 2027 opens', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('1852', 'The Western Maryland Railway is founded. It grows into a small Class 1 railroad hauling coal out of the mountains and runs until 1983.'),
 ('1911', 'Brush Tunnel is bored under Piney Mountain, 914 feet long and wide enough for two main line tracks.'),
 ('1913', 'The Western Maryland builds its Cumberland station on top of the abandoned Chesapeake &amp; Ohio Canal. Passenger trains run from it to Chicago and to Elkins, West Virginia, until 1959; afterward the building decays and for a while holds tires.'),
 ('1973', 'The Western Maryland joins the Baltimore &amp; Ohio and the Chesapeake &amp; Ohio in the Chessie System, and in time the Frostburg branch is abandoned.'),
 ('1988', 'Allegany County, the City of Cumberland and the City of Frostburg have pooled money for the corridor. The Allegany Central Railroad starts steam and diesel excursions under Jack Showalter, whose two Canadian Pacific G5s climb around Helmstetter&rsquo;s Curve every week.'),
 ('1991', 'At year&rsquo;s end the Scenic Railroad Development Corporation starts running its own trains as the Western Maryland Scenic Railroad.'),
 ('1993', 'Lake Superior &amp; Ishpeming No. 34, bought from the Illinois Railway Museum in January 1992, returns to service in July dressed as a Western Maryland 2-8-0: No. 734, &ldquo;Mountain Thunder.&rdquo;'),
 ('2020', 'December 31: C&amp;O No. 1309 moves under its own steam for the first time in 64 years.'),
 ('2021', 'Wesley Heinz becomes executive director on August 24. No. 1309 crosses the Potomac under steam on November 19 and pulls its first paying train, a Polar Express, on December 17. The railroad carries more than 47,000 riders that year.'),
 ('2024', 'January: a long-term lease brings in the dormant 14-mile Georges Creek Railway between Carlos and Westernport as the Georges Creek Division, along with two Western Maryland GP9s. 2023 had ended with almost 75,000 visitors.'),
 ('2026', 'October 15: the T1 Trust hires the Ridgeley shop to restore Pennsylvania Railroad E8A diesels Nos. 5702A and 5761A, built in 1952. October 30: the railroad acquires the 1955 lounge murals from a Union Pacific Astra-Dome of the City of Los Angeles.'),
]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="wmx-story-h"><h2 id="wmx-story-h">Three towns bought a dead branch line</h2>'
 '<p>When the big railroads merged in the 1970s, the Western Maryland&rsquo;s line from Cumberland up the mountain to Frostburg stopped making sense to anyone counting coal cars, and it was let go. Most branch lines like it became trails or nothing at all. This one became a tourist railroad because the people who lived along it decided to buy it: the county and both cities put up the money, and the new development corporation ended up with the old Western Maryland shops across the river in Ridgeley, West Virginia, the Cumberland station and the 1891 Cumberland &amp; Pennsylvania depot in Frostburg. Today the trains run on the Western Maryland&rsquo;s old Connellsville Extension and then on former C&amp;P track into Frostburg, on rails the county still owns.</p>'
 + fig('8f025445-8af6-4fc3-a28e-db1cd5fc9941/showalternewedcopy.jpg', 5315, 3586, 'A black Canadian Pacific steam locomotive numbered 1238 stands at the Cumberland platform as people look on', 'One of Jack Showalter&rsquo;s Canadian Pacific G5s at Cumberland in the Allegany Central years.')
 + '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 '<h3 class="amx-h3">The station that sold for a dollar</h3>'
 '<p>After 1959 the brick station on Canal Street sat empty and fell apart. The City of Cumberland bought it for one dollar and restored it for the new railroad, and it is now on the National Register of Historic Places. Inside are the railroad&rsquo;s offices, ticket office and gift shop, a coffee shop and a visitor center for the Chesapeake and Ohio Canal National Historical Park, a few steps from the Historic City Center downtown.</p>'
 '<h3 class="amx-h3">A railroad that grew up fast</h3>'
 '<p>The modern chapter is a rebuilding story. Under Heinz the shop finished No. 1309, ridership doubled in three years, and the railroad started taking outside work: its Ridgeley crews restore locomotives and coaches for other owners, which is why the T1 Trust sent its Pennsylvania Railroad E8s here. In 2025 the USA Today 10Best poll named it fourth among the country&rsquo;s best scenic train rides and first among standard gauge lines. The railroad is a nonprofit with a professional staff and shop crew, and local support shows everywhere: many of the green and gold coaches carry the names of towns and of the people who paid for them, and some cars are owned by individuals who lease them to the railroad. Jobs and news go up on its website and Facebook page, and the simplest way to help is to ride, shop in the gift shops at both depots, or bring a group.</p>'
 '</section>')

ROUTE = [
 ('Cumberland Station', 'Built 1913 over the C&amp;O Canal. Ticket office upstairs, right off the platform.'),
 ('The Narrows', 'The gap between Wills Mountain and Haystack Mountain, cut by Wills Creek, with the CSX main line on the far side. A favorite photo spot.'),
 ('Truss bridge', 'Out of the Narrows the line crosses an iron truss bridge shared with the Great Allegheny Passage trail.'),
 ('Helmstetter&rsquo;s Curve', 'Once a trestle, now a horseshoe that almost circles the old Helmstetter farm in Cash Valley. Wave to Farmer Rob, who owns the farmstead.'),
 ('Brush Tunnel', '914 feet under Piney Mountain, built in 1911. The trail runs through it beside the track.'),
 ('Mount Savage', 'Look right, high above the village: the first rolled iron rails in the United States were made down there in 1844, and the C&amp;P kept a yard and shops in town.'),
 ('Woodcock Hollow', 'A hairpin on grades as steep as 2.8 percent, the hardest pull of the climb.'),
 ('Former C&amp;P bridges', 'Two girder bridges just below Frostburg, built to cross the Western Maryland main line, where photographers wait for the last hard grade.'),
 ('Frostburg', 'The 1891 depot, a turntable that once served the Western Maryland at Elkins, West Virginia, and a walk uphill to Main Street.'),
]
route = ('<section class="rtt-mp-sec amx" id="route" aria-labelledby="wmx-route-h"><h2 id="wmx-route-h">Mile by mile up the Allegheny Front</h2>'
 '<p>The full trip, the Frostburg Flyer, is 16 miles each way and about four and a half hours round trip with a 90-minute stop at the top. The railroad says the line climbs nearly 1,000 feet on the way up. The Polar Express is shorter, an hour out and back, so in December you see the first stretch by night with the windows full of lights. Here is what the whole line holds, in order.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b></dt><dd>{t}</dd></div>' for n, t in ROUTE) + '</dl>'
 + fig('597ede83-6ee7-4dc3-b705-19ea8fb7cf17/Our+Depots+%28Frostburg%29+%281%29.jpg', 2500, 1677, 'A large black steam locomotive stands beside the small red-roofed Frostburg depot on a sunny day', 'No. 1309 at the 1891 Frostburg depot.')
 + '<p>During the layover the crew turns the engine on the turntable, which kids watch from the platform, and there is often live music at the depot. The Carriage Museum sits next door, and Get Out and Play Outfitters keeps a small gift shop with tourism information. Frostburg usually runs 5 to 10 degrees different from Cumberland, so check its weather too. If a train runs the next day, you can ride up, stay the night in Frostburg and come back down tomorrow.</p>'
 '</section>')

ROSTER = [
 ('No. 1309', 'Baldwin, 1949, steam', 'A Chesapeake &amp; Ohio 2-6-6-2 built for the heaviest coal trains in Kentucky and West Virginia, retired in 1956 after only seven years. Restored with more than a million dollars in grants and gifts. The railroad calls it the largest regularly operating steam locomotive in the country, and the largest operating locomotive of its type in the world. In its fifth-year inspection this winter.'),
 ('No. 734', 'steam, &ldquo;Mountain Thunder&rdquo;', 'The former LS&amp;I No. 34, made over in 1993 to look like a Western Maryland 2-8-0, with the tender of a New York Central Mohawk. Withdrawn in 2016 for its 1472-day inspection; a full rebuild is under way, paid for by donations. It turned 105 in April 2021. Our old page wrongly listed it as a diesel.'),
 ('Diesels 501, 539, 558, 561', 'the everyday power', 'These pull the trains while 1309 is in the shop. No. 501, nicknamed Fireball, gets its own photo charters.'),
 ('The cars', 'coaches, lounges, domes', 'The NYC Grill-Diner 456, the Frostburg Lounge, the Mountain Vista Dome (built for the Santa Fe Super Chief), the Good Vibrations Lounge and Astra-Dome No. 7000, plus open-air cars in summer.'),
 ('Three cabooses', 'two C&amp;O, one WM', 'One can be chartered for up to 10 people on a regular trip.'),
]
cars = ('<section class="rtt-mp-sec amx" id="engines" aria-labelledby="wmx-eng-h"><h2 id="wmx-eng-h">Engines in the Ridgeley shop</h2>'
 '<p>The railroad keeps a page on each locomotive at wmsr.com. The railroad notes it may swap engines or cars at any time for mechanical or safety reasons, so no ticket promises a particular one.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n, c, d in ROSTER) + '</dl>'
 + fig('e6c85be4-7c0d-4bd6-9184-a187de1e9544/1309fburgedcopy.jpg', 5659, 3778, 'A big black steam locomotive throws a tall plume of white smoke as it climbs through bare winter woods', 'No. 1309 working up the grade.')
 + '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A late Baldwin on a mountain grade</h2><p>C&amp;O No. 1309 came out of Baldwin in 1949, as diesels were taking over, and now works a 2.8 percent climb with a horseshoe curve and a 914-foot tunnel between two depots more than a century old.</p></aside>')

# ---------------------------------------------------------------- 3. Other trains
FLY = '600171'
TRIPS = [
 ('16', 'January departures', 'Allegheny Winter Express', W + '/alleghenywinter-express', '589491/calendar/2027/01/', 'Weekends January to April &middot; 9:00 am (2 hours 45 minutes, back at 11:45) and 1:00 pm &middot; first trips January 9 and 10, 2027',
  'The snow train. Coach riders order from an &agrave; la carte &ldquo;Brunch &amp; Munch&rdquo; menu cooked on board, breakfast through hot sandwiches; the Lounge is 21 and over with hors d&rsquo;oeuvres. A full bar serves mimosas to adults.',
  'Coach $40 adults, $25 children; Lounge $75, ages 21 and up.', 'winter'),
 ('90', 'minutes in Frostburg', 'Frostburg Flyer', W + '/frostburg-flyer', '600171/', 'May through October &middot; 4.5-hour round trip &middot; in 2026, steam on most weekends, diesel on weekdays',
  'The signature trip, the whole climb and back. Coach is open seating with the Trackside Treats concession; Open Air has padded benches facing out, rain or shine; Lunch Class serves one made-to-order entree in the diner; the Frostburg Lounge is 21 and over; the Dome has four-tops, one eight-top and a free charcuterie board. Cab rides on 1309 are $500, weekends, 18 and over.',
  'Coach $45 adults, $40 children 12 and under; Open Air $50; Lunch $110 and $105; Dome $130 and $125; Frostburg Lounge $95. 2026 fares.', 'flyer'),
 ('3', 'hours, 21 and over', 'Allegheny Mountain Dinner Train', W + '/allegheny-mountain-dinner-trains', '594286/', 'Select Saturday evenings &middot; boarding 6:30, departs 7:00, back at 10:00 pm',
  'Candlelit cars, white tablecloths and a three-course meal cooked on board. A Murder Mystery Dinner Train runs on other Saturdays. Both are adults only, so this is the night to book a sitter.',
  'See current dinner fares on the booking page.', 'dinner'),
 ('30', 'seats or more', 'Groups, cabooses and charters', W + '/group-excursions', '762129/', 'Any excursion, all year',
  'Groups of 30 or more get 10 percent off Coach, Table or Lunch on the Flyer, with a ticket for the bus driver and tour escort; to get the discount on fall trips after September 15, book by July 30. A private caboose holds up to 10 with your own snacks, booked at least 48 hours ahead; it has no restroom, heat or narration.',
  'Call (301) 759-4400 or use the group request form.', 'groups'),
]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="wmx-trips-h"><h2 id="wmx-trips-h">After Christmas Eve: brunch, the Flyer and dinner</h2>'
 '<p>The Polar Express ends on December 24, and the railroad does not go quiet for long. Here is what runs the rest of the year, with the fares the railroad lists.</p>'
 '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, f'<a href="{link}" target="_blank" rel="noopener" data-amx-book="{key}">{name}{SR}</a>', k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>', fh(fpath, 'See dates', 'amx-btn', key + '-fh')) for n, u, name, link, fpath, k, body, fare, key in TRIPS)
 + '</ol>'
 + fig('fs:dwT1BLyaTtWCITiqYqz8', 2560, 1709, 'A black and gold diesel leads a passenger train around a snowy curve through bare woods', 'A winter train on the mountain.')
 + '<p>Seasonal specials fill in the rest: the Cottontail Comet with an egg hunt in spring, Ice Cream Trains on summer Fridays, Sunset on the Mountain with live music in September and October, and the Pumpkin Patch Limited in late October. Ridgeley shop tours and the occasional Ridgeley Rocket, a rare-mileage trip to Knobmount Yard, turn up on the booking calendar too.</p>'
 '<p class="amx-note">Trips, times and fares from wmsr.com&rsquo;s Frostburg Flyer, Classes of Service, Allegheny Winter Express, dinner train, group and caboose pages and the FareHarbor calendar, checked December 8, 2026.</p></section>')

fares = ('<section class="rtt-mp-sec amx amx-cars" id="fares" aria-labelledby="wmx-fares-h"><h2 id="wmx-fares-h">Fares car by car</h2>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Western Maryland Scenic Railroad fares, checked December 8, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adult</th><th scope="col">Child</th><th scope="col">Table</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Polar Express, Coach</th><td>$40</td><td>$40</td><td>n/a</td><td>Cocoa, cookie and a silver bell; 2 and under free on a lap</td></tr>'
 '<tr><th scope="row">Polar Express, First</th><td>$90</td><td>$90</td><td>n/a</td><td>Adds a souvenir mug and an ornament</td></tr>'
 '<tr><th scope="row">Polar Express, Table</th><td>n/a</td><td>n/a</td><td>$305</td><td>Table for 4; $153 for 2</td></tr>'
 '<tr><th scope="row">Polar Express, Dome</th><td>n/a</td><td>n/a</td><td>$555</td><td>Table for 4; $1,070 for 8</td></tr>'
 '<tr><th scope="row">Frostburg Flyer, Coach</th><td>$45</td><td>$40</td><td>n/a</td><td>Children 12 and under; 2026 fare</td></tr>'
 '<tr><th scope="row">Winter Express, Coach</th><td>$40</td><td>$25</td><td>n/a</td><td>Brunch ordered separately</td></tr>'
 '</tbody></table></div>'
 '<p>Add the $5 Heritage Fee. The railroad counts 12 and under as a child; in Standard Coach on regular trips, children under two ride free on a lap, but dining seats always need a ticket, and lap children are not allowed at Polar Express tables unless they are one or younger. Regular tickets are fully refundable up to two weeks ahead, then become an in-house credit; there is no refund or credit for same-day cancellations or missed trains. You can upgrade a Coach seat by phone until the day before, or at the counter on the morning of the ride, if there is room.</p></section>')

SEASONS = [('pe-2027', 'The Polar Express 2027', True), ('winter', 'Allegheny Winter Express', False), ('flyer', 'Frostburg Flyer and steam dates', True), ('specials', 'Ice cream, pumpkin and Easter trains', False)]
NAMES = {'pe-2027': 'Cumberland Polar Express 2027', 'winter': 'WMSR Allegheny Winter Express', 'flyer': 'WMSR Frostburg Flyer and 1309 steam dates', 'specials': 'WMSR family specials',
         'pe-coach': 'Cumberland Polar Express 2026 Coach', 'pe-table': 'Cumberland Polar Express 2026 tables', 'dinner': 'WMSR dinner train', 'groups': 'WMSR groups'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="wmx-year-h"><h2 id="wmx-year-h">The Cumberland calendar</h2>'
 '<ul class="amx-cal" role="list"><li><b>Jan to Apr</b><span>Allegheny Winter Express brunch trains on weekends.</span></li>'
 '<li><b>Spring</b><span>The Cottontail Comet around Easter (March 28, 29 and April 4 in 2026).</span></li>'
 '<li><b>May to Oct</b><span>The Frostburg Flyer, with steam on most weekends when 1309 is in service; dinner and murder mystery trains on Saturdays.</span></li>'
 '<li><b>Summer</b><span>Ice Cream Trains on Friday evenings, June to August.</span></li>'
 '<li><b>Sep and Oct</b><span>Fall color, the busiest time of year, plus Sunset on the Mountain and the Pumpkin Patch Limited.</span></li>'
 '<li><b>Nov 21 to Dec 24</b><span>The Polar Express, weekends first and then every day the week before Christmas.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="wmx-alert-h"><h3 id="wmx-alert-h">Hear when the next season opens</h3><p>Polar Express dates go fast once they post. Tick what you care about and we will send one note when tickets open or steam returns.</p>'
 '<fieldset><legend class="rtt-sr">Western Maryland trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">A note from Rally Takes the Train, a family train guide, not the railroad. Only the trains you tick, and one click to stop. <a href="/privacy">Privacy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="wmx-kids-h"><h2 id="wmx-kids-h">Matching the car to the child</h2>'
 '<ul class="amx-age" role="list"><li><b>Babies</b><span>Two and under ride free on a lap in Polar Express Coach; at tables only a baby one or younger can be a lap rider. Large strollers stay behind; a small folding one that fits overhead is fine.</span></li>'
 '<li><b>2 to 6</b><span>The Polar Express is the right size: one hour, warm cars, restrooms, a story they may know by heart. The 1 or 3 pm train keeps bedtime intact.</span></li>'
 '<li><b>7 to 12</b><span>The 7 or 9 pm train feels like the book, dark outside with the town lit up. In summer the Frostburg Flyer is the big one: the curve, the tunnel and the turntable.</span></li>'
 '<li><b>Teens</b><span>Open Air on the Flyer when 1309 is steaming. Riders say it is loud and a little sooty, and the railroad suggests eye protection; most teenagers think that is the point.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Food allergies.</b> Everyone gets hot chocolate and a sugar cookie; you may carry on your own substitutes.</li>'
 '<li><b>Sensory needs.</b> The railroad is an IBCCES Certified Autism Center: ask for a quiet space, a sensory bag, ear defenders or sunglasses, and read the sensory guides on its site. Its staff suggests quieter off-season trips if your dates are flexible.</li>'
 '<li><b>Dress in layers.</b> Cars are climate controlled but the platform is not, and pajamas under a coat work fine.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
HL = '<ul class="rtt-mp-hl" role="list"><li>16 miles from Cumberland to Frostburg</li><li>C&amp;O steam locomotive No. 1309</li><li>914-foot Brush Tunnel</li><li>Boards at the restored 1913 station</li><li>The Polar Express through December 24</li><li>IBCCES Certified Autism Center</li></ul>'
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Trains run on a posted schedule, not daily walk-in hours; check wmsr.com</dd>', '<dd>Trains on a posted schedule, not daily walk-in hours; reservations by phone daily 9:30 am to 5:00 pm; the station ticket office and lobby open one hour before each departure</dd>'),
             ('<dd>Fares vary by train and class of service; see the online schedule</dd>', '<dd>Polar Express from $40 in Coach; Frostburg Flyer Coach $45 adults, $40 children; Winter Express Coach $40 and $25; plus a $5 Heritage Fee</dd>'),
             ('<dd>Frostburg Flyer round trips May to October; winter brunch trains January to April; dinner trains on select Saturdays</dd>', '<dd>Frostburg Flyer May to October; Allegheny Winter Express January to April; dinner and murder mystery trains on select Saturdays</dd>'),
             ('<dd>The Polar Express Train Ride, Frostburg Flyer, Allegheny Mountain Dinner Train, Allegheny Winter Express, Ice Cream Train</dd>', '<dd>The Polar Express, Cottontail Comet, Ice Cream Trains, Sunset on the Mountain, Pumpkin Patch Limited</dd>'),
             ('checked October 19, 2026. Confirm before you go.</p>', 'checked December 8, 2026. Confirm before you go.</p>' + HL)]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="wmx-before-h"><h2 id="wmx-before-h">Golden tickets, parking and the second-floor counter</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Arrive 40 to 45 minutes early.</b> That is the railroad&rsquo;s advice for the Polar Express: time to park, pick up your golden tickets, visit the gift shop and board.</li>'
 '<li><b>The ticket office is upstairs.</b> It is on the second floor, just inside from the platform. Reach it by the ramp on the left side of the building, the steps behind the visitor center, or the elevator at the back of the visitor center on the right.</li>'
 '<li><b>Parking.</b> Canal Place runs a gated lot right in front of the station at $1 an hour, Visa or Mastercard only. The city has garages and lots too, including the free C&amp;O Canal lot and Shopping Plaza lot; street parking is paid weekdays until 4 pm and free evenings and weekends. During the Polar Express a free shuttle loops downtown on weekends, past the station, shops and the city&rsquo;s Christmas tree.</li>'
 '<li><b>Check your station.</b> Trips normally leave Cumberland, but the railroad has run some themed trains, the Ice Cream Train and the Polar Express among them, from the Frostburg depot at 19 Depot Street, where parking is on site. Read your ticket.</li>'
 '<li><b>Wheelchairs.</b> Only Standard Coach takes a wheelchair, and only boarding at Cumberland; there is no accessible way off the train at Frostburg. Accessible coach seats are held unsold until a week before each trip for parties of up to six plus the wheelchair. The dome and dining cars have narrow steps and hallways.</li>'
 '<li><b>Bikes.</b> The railroad&rsquo;s FAQ now says bikes are not allowed on the train. The Allegheny Highlands Trail, part of the Great Allegheny Passage between Cumberland and Pittsburgh, runs beside the line if you want to pedal up instead.</li>'
 '<li><b>Animals and smoking.</b> Service animals only. No smoking or vaping, and no outside alcohol.</li>'
 '<li><b>Stay over.</b> The railroad has rates at the Fairfield Inn &amp; Suites, about a three-minute walk from the station, and points to the Wills Hotel downtown, about five minutes away.</li></ul>'
 + panel + '</section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
near = near.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '<section class="rtt-mp-sec rtt-rv" id="nearby-sec" aria-labelledby="nearby">', 1)
assert 'Frostburg, MD &middot; same town' in near or 'Frostburg, MD · same town' in near
near = near.replace('Frostburg, MD &middot; same town', 'Frostburg, MD &middot; about 9 mi, end of the line').replace('Frostburg, MD · same town', 'Frostburg, MD · about 9 mi, end of the line')
SHIMG = SQ + '302d2c09-8e9b-460b-8560-0b0110c1b2ae/Polar.JPG?format=1500w'
share = (f'<aside class="amx amx-share" aria-labelledby="wmx-share-h" data-ke-skip><img src="{SHIMG}" alt="A steam locomotive and its lit-up train glow at the Cumberland station at dusk" width="1500" height="1001" loading="lazy" decoding="async"><div><h2 id="wmx-share-h">Planning with grandparents or cousins?</h2><p>Send them the open Polar Express departures, the parking notes and the fares in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (PE, 'The Polar Express Train Ride'), (W + '/faqs-polar-express-train-ride', 'Polar Express FAQ'), (W + '/faq', 'General FAQ'), (W + '/cancellation-policies', 'Cancellation policies'),
    (W + '/our-history', 'Our History'), (W + '/western-maryland-scenic-railroad-route', 'Route and points of interest'), (W + '/our-depots', 'Our Depots and parking'),
    (W + '/our-locomotives/western-maryland-scenic-railroad-1309', 'Locomotive No. 1309'), (W + '/our-locomotives/western-maryland-734', 'Locomotive No. 734'),
    (W + '/frostburg-flyer', 'Frostburg Flyer'), (W + '/alleghenywinter-express', 'Allegheny Winter Express'), (W + '/ibcces-autism-center', 'IBCCES Autism Center'),
    (W + '/blog-news/wmsr-acquires-georges-creek-division-wm-gp9s', 'Georges Creek Division news'), (W + '/western-maryland-train-schedule', 'Train schedule and 1309 update')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Facts come from the railroad&rsquo;s own website (history, route, depots, locomotive, FAQ, fare and policy pages and its news posts), its FareHarbor booking calendar and, for parts of the history, Wikipedia. First written October 19, 2026; Christmas trains, fares and policies checked again December 8, 2026. Photos are the railroad&rsquo;s own.')

FAQ = [
 ('When does the Polar Express run in Cumberland, MD in 2026?', 'From November 21 to December 24, 2026. The dates left after December 8 are December 11, 12 and 13 and every day from December 18 through Christmas Eve, with departures at 1, 3, 5 and 7 pm and a 9 pm train on some nights. December 24 ends with the 5 pm train.'),
 ('How much are Polar Express tickets at the Western Maryland Scenic Railroad?', 'Coach is $40 a seat and First Class $90. Table Class is $153 for two or $305 for four, Paducah Club $110 for a lounge seat or $375 for a table of four, and Dome Class $555 for four or $1,070 for eight. A $5 Heritage Fee is added. Children 2 and under ride free on a lap.'),
 ('Are Cumberland Polar Express tickets sold out?', 'Not all of them. On December 8, 2026 the FareHarbor calendar still had seats in at least one class on most departures, but Coach had sold out on many weekend afternoons and some trains were full in every class. The departure board on this page shows what was open; book on wmsr.com or call (301) 759-4400.'),
 ('What happens on the Polar Express train ride in Cumberland?', 'During the one-hour round trip, the story is read aloud, songs from the film play, and everyone gets hot chocolate and a cookie. Santa visits each car and gives every passenger a silver sleigh bell to keep. First Class and up add a souvenir mug and an ornament, and Paducah Club adds a copy of the book.'),
 ('Where does the Polar Express leave from in Cumberland?', 'From the Western Maryland Railway Station, 13 Canal Street, Cumberland, MD 21502, downtown. The ticket office is on the second floor just inside from the platform. Arrive 40 to 45 minutes early to park, collect your golden tickets and board.'),
 ('Is the Cumberland Polar Express pulled by a steam engine?', 'Not this December. Since November 2, 2026 every train has been diesel-powered while steam locomotive No. 1309 is in its federally required five-year inspection, and the railroad says it will not announce steam again until the engine is cleared to return.'),
 ('Can I get a refund for Polar Express tickets?', 'No. Polar Express sales are final. The railroad will try to move you to another date in the same year; otherwise it gives an in-house credit for its other trains that does not expire but cannot be used for a future Polar Express, because of its licensing agreement.'),
 ('Do toddlers need a ticket for the Polar Express in Cumberland?', 'Children 2 and under ride free on an adult&rsquo;s lap. At Polar Express tables only a child one or younger may ride on a lap. Large strollers cannot come aboard, but a small folding one that fits overhead is fine.'),
 ('Where do I park for the Western Maryland Scenic Railroad?', 'Canal Place has a gated lot in front of the station at $1 an hour, Visa or Mastercard only. City garages and lots are nearby, including free lots, and street parking is free on evenings and weekends. During the Polar Express a free weekend shuttle loops downtown.'),
 ('Is the Western Maryland Scenic Railroad wheelchair accessible?', 'Partly. Wheelchairs fit only in Standard Coach, boarding at Cumberland, and there is no accessible way off at the Frostburg depot. Accessible coach seats are held until a week before each trip for up to six people plus the wheelchair. Call (301) 759-4400 before booking.'),
 ('How long is the Western Maryland Scenic Railroad ride?', 'The Polar Express is about an hour. The Frostburg Flyer is 16 miles each way and about 4.5 hours round trip, including a 90-minute layover in Frostburg. The Allegheny Winter Express 9:00 am train takes 2 hours 45 minutes, and dinner trains about 3 hours.'),
 ('How much is the Frostburg Flyer?', 'In 2026 Coach was $45 for adults and $40 for children 12 and under, Open Air $50, Lunch Class $110 and $105, Dome Class $130 and $125, and the 21-and-over Frostburg Lounge $95. A cab ride on No. 1309 was $500 on weekends for ages 18 and up. The Flyer runs May through October.'),
 ('What is the Allegheny Winter Express?', 'A weekend winter train from January to April, leaving Cumberland at 9:00 am and 1:00 pm, with an &agrave; la carte brunch menu cooked on board for Coach riders and a 21-and-over Lounge. Coach is $40 for adults and $25 for children; the first 2027 trips are January 9 and 10.'),
 ('What is the Western Maryland Scenic Railroad No. 1309?', 'A Chesapeake &amp; Ohio steam locomotive built by Baldwin in 1949 for heavy coal trains and retired in 1956. It steamed again on December 31, 2020 after 64 years and pulled its first paying train, a Polar Express, on December 17, 2021. The railroad calls it the largest regularly operating steam locomotive in the country.'),
 ('Is No. 734 a steam engine?', 'Yes. No. 734, &ldquo;Mountain Thunder,&rdquo; is the former Lake Superior &amp; Ishpeming No. 34, rebuilt in 1993 to look like a Western Maryland 2-8-0. It was withdrawn in 2016 for its 1472-day inspection and is waiting on a full rebuild funded by donations.'),
 ('Can I bring a bike on the Western Maryland Scenic Railroad?', 'Not at present: the railroad&rsquo;s FAQ says bikes are not allowed on the train. The Great Allegheny Passage trail runs beside the line between Cumberland and Frostburg for anyone who wants to ride it.'),
 ('Is the Western Maryland Scenic Railroad good for kids with autism?', 'It is an IBCCES Certified Autism Center with trained staff. On request it offers a quiet space, sensory bags, noise-reducing earmuffs and sunglasses, and it posts sensory guides for each class of service. It suggests off-season trips for families who can be flexible.'),
 ('Does the Western Maryland Scenic Railroad give group discounts?', 'Groups of 30 or more get 10 percent off Coach, Table or Lunch Class on the Frostburg Flyer, with a ticket for the bus driver and tour escort. Book by July 30 for fall trips after September 15. Dinner trains, special events and charters are priced case by case.'),
 ('What do riders say about the Western Maryland Scenic Railroad?', 'Reviews tend to praise the friendly crew, the mountain views and, when it runs, No. 1309 under steam. Polar Express families often mention the staff and Santa&rsquo;s walk through the cars. Dinner train guests quoted on the railroad&rsquo;s site praise the food cooked on board, and Open Air riders warn that the car is loud and a little sooty behind the steam engine.'),
 ('What is the history of the Western Maryland Scenic Railroad?', 'The line is part of the old Western Maryland Railway, which ran from 1852 to 1983. After the branch was abandoned, Allegany County, Cumberland and Frostburg bought it in the late 1980s. The Allegany Central Railroad ran excursions from 1988, and the Western Maryland Scenic Railroad took over at the end of 1991.'),
 ('What train rides are near the Western Maryland Scenic Railroad?', 'The Frostburg depot is the far end of the same line. The Potomac Eagle Scenic Railroad in Romney, West Virginia, is about 20 miles away, the B&amp;O Roundhouse in Martinsburg about 45 miles, and the Hagerstown Roundhouse Museum and the Frederick area rail collection a little over 50 miles east.'),
]
strip = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Western Maryland Scenic Railroad: <em>{len(FAQ)} questions, answered</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'The Polar Express and open departures'), ('story', 'How the railroad came to be'), ('route', 'The route to Frostburg'), ('engines', 'Engines and cars'),
    ('trips', 'Trains the rest of the year'), ('fares', 'Fares'), ('year', 'The year and alerts'), ('kids', 'Which car for which child'), ('before', 'Before you go'),
    ('nearby-sec', 'Nearby'), ('faq', 'Questions families ask')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'Western Maryland Scenic Railroad runs The Polar Express from its 1913 Cumberland station through December 24, 2026, and the Frostburg Flyer, winter brunch and dinner trains the rest of the year.'
PL = {"@type": "Place", "name": "Western Maryland Railway Station", "address": {"@type": "PostalAddress", "streetAddress": "13 Canal Street", "addressLocality": "Cumberland", "addressRegion": "MD", "postalCode": "21502", "addressCountry": "US"}}
FHU = lambda p: 'https://fareharbor.com/embeds/book/wmsr/items/' + p
def trip(key, url, name, desc, offers, dur):
    return {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url, "duration": dur,
            "provider": {"@id": f"{U}#operator"},
            "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/InStock"} for n, p in offers]}
TT = [trip('polar-express', PE, 'The Polar Express Train Ride, Cumberland', 'One-hour licensed Polar Express round trip from Cumberland with a reading of the story, hot chocolate, a cookie and a silver bell from Santa; November 21 to December 24, 2026.',
           [('Coach', 40), ('First Class', 90), ('Table Class, table for 2', 153), ('Table Class, table for 4', 305), ('Paducah Club lounge seat', 110), ('Paducah Club table for 4', 375), ('Dome Class table for 4', 555), ('Dome Class table for 8', 1070)], 'PT1H'),
      trip('frostburg-flyer', W + '/frostburg-flyer', 'Frostburg Flyer', 'Round trip from Cumberland to Frostburg and back over Helmstetter&#39;s Curve and through Brush Tunnel with a 90-minute layover; May to October.'.replace('&#39;', "'"),
           [('Coach adult', 45), ('Coach child 12 and under', 40), ('Open Air', 50), ('Lunch Class adult', 110), ('Dome Class adult', 130), ('Frostburg Lounge 21+', 95)], 'PT4H30M'),
      trip('winter-express', W + '/alleghenywinter-express', 'Allegheny Winter Express', 'Weekend winter train from Cumberland with an a la carte brunch menu, January to April.', [('Coach adult', 40), ('Coach child', 25), ('Lounge 21+', 75)], 'PT2H45M')]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:30:00-08:00'; n['description'] = LEDE
    if 'Museum' in ts or 'TouristAttraction' in ts:
        n['description'] = LEDE
        n['priceRange'] = '$25 to $130 per rider; Polar Express from $40'
        n['telephone'] = '+1-301-759-4400'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "Reservations by phone", "dayOfWeek": [f"https://schema.org/{d}" for d in ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday')], "opens": "09:30", "closes": "17:00"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares', 'Fares')] + [
            {"@type": "PropertyValue", "name": "Fares", "value": "Frostburg Flyer Coach $45 adults, $40 children 12 and under; Open Air $50; Lunch $110; Dome $130; Winter Express Coach $40 and $25; $5 Heritage Fee"},
            {"@type": "PropertyValue", "name": "The Polar Express 2026", "value": "November 21 to December 24; Coach $40, First $90, tables from $153; non-refundable, in-house credit"},
            {"@type": "PropertyValue", "name": "Accessibility", "value": "Wheelchairs in Standard Coach only, boarding at Cumberland; IBCCES Certified Autism Center"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-wmx')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
EXTRA = ('<style id="amx-wmx-css">.rtt-post.rtt-post.amx-page figure.amx-ph{margin:22px 0!important;padding:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption span{display:block;font-size:12px}'
 '.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}'
 '.rtt-post.rtt-post.amx-page .amx-show{margin-top:14px}'
 '.rtt-post.rtt-post.amx-page .amx-show span{display:block;font-size:15px;line-height:1.5;margin-top:6px}'
 '.rtt-post.rtt-post.amx-page .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 '.rtt-post.rtt-post.amx-page .wmx-board>li>span{display:flex!important;flex-direction:column;gap:6px}'
 '.rtt-post.rtt-post.amx-page .wmx-slot{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:4px 0;border-top:1px dashed rgba(35,28,25,.15)}'
 '.rtt-post.rtt-post.amx-page .wmx-slot:first-child{border-top:0}'
 '.rtt-post.rtt-post.amx-page .wmx-slot>b{min-width:44px;font-weight:800;color:#231c19}'
 '.rtt-post.rtt-post.amx-page .wmx-slot .amx-chip{display:inline-flex;margin:0!important;font-size:13px!important;padding:5px 10px!important;min-height:0!important;line-height:1.2!important}'
 '.rtt-post.rtt-post.amx-page .wmx-slot--full>span{font-size:13px;color:#6b5f55;text-decoration:line-through}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Western Maryland Scenic Railroad: Polar Express departures, fares and the Frostburg Flyer'),
             ('"arkansas-missouri"', '"western-maryland-scenic"'), ('"amx-1"', '"amx-wmsr-1"'), ('"ar-springdale"', '"md-cumberland"'),
             ('"Arkansas & Missouri Railroad"', '"Western Maryland Scenic Railroad"'), ('"Springdale"', '"Cumberland"'), ('"Arkansas"', '"Maryland"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'arkansas' not in JS.lower() and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + route + cars + trips + fares + year + kids + before + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-maryland"><span aria-hidden="true">&larr;</span> All train museums in Maryland</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
assert '!' not in txt, txt[txt.index('!') - 80: txt.index('!') + 20]
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ), 'fh', NEW.count('asn=fhdn'), 'open', OPEN_N, 'full', FULL_N)
