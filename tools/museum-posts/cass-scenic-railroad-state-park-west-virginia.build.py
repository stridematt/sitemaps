# Cass Scenic Railroad State Park, Dec 8 2026 (agent 2): A&M (amx) design, RULE ZERO + RULE ONE.
# Original had no kids mode and no Museum Verified block. Kept: crumb, passport (rtt-mu-pass) + share row, glance/contact panel,
# nearby, more links, claim box, sources, crosslinks, every true history fact. Removed: flip book, Bring Rally along, coloring box, book CTA.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'cass-scenic-railroad-state-park-west-virginia'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
FHB = 'https://fareharbor.com/embeds/book/mountainrailwv/items/'
FH = lambda pk: f'{FHB}{pk}/calendar/?full-items=yes&amp;flow=no'   # mountainrailwv is not an FHDN partner: no asn tags
MR = 'https://mountainrailwv.com'
RIDE = '/christmas-train-rides/west-virginia/christmas-at-cass'
bk = lambda pk, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{FH(pk)}" target="_blank" rel="noopener" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
CDN = 'https://cdn.filestackcontent.com/'
def fig(h, w, hh, alt, cap):
    return f'<figure class="amx-ph"><img src="{CDN}{h}" alt="{alt}" width="{w}" height="{hh}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: Mountain Rail West Virginia (Durbin &amp; Greenbrier Valley Railroad).</span></figcaption></figure>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
assert 'rtt-mu-pass' in row
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="WV">\n' + crumb
 + '<p class="rtt-post__meta"><span>Cass, West Virginia &middot; Updated December 8, 2026 &middot; 15 min read</span></p>'
 + '<p class="rtt-post__lede">Cass is what is left when a lumber company walks away and the state keeps everything: the white company houses, the store, the shop and the 1901 logging line, still climbed by geared Shay engines that push open log cars up Back Allegheny Mountain.</p>'
 + '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad with a museum</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">Christmas at Cass trains December 11 to 20; mountain trips May to October; winter river trains from January 23</span></p>'
 + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
XP = 279667
SEAT, WAIT, CALL = 'open', 'waitlist', 'call'
DEPS = [('Fri, Dec 11', None, SEAT, SEAT), ('Sat, Dec 12', WAIT, WAIT, CALL), ('Sun, Dec 13', None, CALL, SEAT),
        ('Fri, Dec 18', None, SEAT, SEAT), ('Sat, Dec 19', CALL, WAIT, WAIT), ('Sun, Dec 20', None, WAIT, CALL)]
def cell(v):
    if v is None: return '<td class="csx-none">no train</td>'
    c = {SEAT: 'csx-ok', WAIT: 'csx-wait', CALL: 'csx-call'}[v]
    return f'<td class="{c}">{v}</td>'
board = ('<div class="amx-tbl csx-board"><table><caption class="rtt-sr">Christmas at Cass departures left, December 2026, as shown on the railroad&rsquo;s booking calendar December 8</caption><thead><tr><th scope="col">Day</th><th scope="col">11:00 am</th><th scope="col">1:00 pm</th><th scope="col">3:00 pm</th><th scope="col">What it means</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{d}</th>{cell(a)}{cell(b)}{cell(c)}<td>{n}</td></tr>' for (d, a, b, c), n in zip(DEPS, [
   'Two open trains on the Friday', 'Busiest day: online waitlist on two trains', 'The 3:00 still books online', 'Both trains open, the easiest day to get', 'Saturday again: waitlist or phone', 'Last day of the season'])) + '</tbody></table></div>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="csx-xmas-h"><h2 id="csx-xmas-h">Steam, lights and Santa in a lumber town</h2>'
 '<p>For three December weekends the Cass Scenic Railroad trades its open log cars for enclosed, heated coaches with wreaths and garland, and a Shay takes them out of the Cass depot and along the Greenbrier River. The trip is short, about an hour by the railroad&rsquo;s own page, and every child aboard is handed a surprise gift during the ride. Up in town, the state park and the Friends of Cass add Santa visits and other weekend doings, and after dark the company houses and the Greenbrier River Trail are strung with thousands of lights. The first weekend, December 4 to 6, has already run; six days are left.</p>'
 + fig('m9AUCbOwSDufHu69vDVx', 2048, 1366, 'The Cass depot trimmed with garland as a red caboose and green coaches roll past behind a steam engine', 'Christmas at Cass leaving the depot, with the C&amp;O caboose in front of the coaches.')
 + '<ol class="amx-list" role="list">'
 + xtrip('1', 'hour, river and back', 'Christmas at Cass train', 'Fridays to Sundays, December 11 to 13 and 18 to 20, 2026 &middot; 1:00 and 3:00 pm, plus 11:00 am on Saturdays &middot; Cass depot, 12363 Cass Road',
   '<p>No meal is served, so this is a ride rather than an outing that eats the afternoon: board, wave at the lights on the river trail, watch the gifts come out, and be back in town for cocoa and Santa. The railroad warns that it sells out. Three coaches carry most riders. Cars 3607 and 202 seat you at four-person tables, and car 835 has forward-facing pairs of seats like a bus. A few seats ride in Chesapeake &amp; Ohio caboose 90658 at the rear, unassigned, with no restroom and no way to step out until the train is back.</p>'
   '<p class="amx-trip__fare">Coach: $55 adults 12 to 64, $53 seniors 65 and up, $51 military and veterans with ID, $45 children 4 to 11. Caboose: $60, $58, $56 and $50. Children 3 and under ride free but still need a ticket. Taxes and booking fees are added.</p>',
   bk(XP, 'Pick a Christmas at Cass train', 'christmas-at-cass') + f'<a class="amx-link" href="{RIDE}">Our Christmas at Cass guide</a>' + ext(MR + '/train-rides/christmas-at-cass/', 'Railroad&rsquo;s Christmas page'), 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3">Which trains still have room</h3>'
 '<p>We read the railroad&rsquo;s booking calendar on December 8. Fridays are wide open. The Saturdays are where it gets tight: several trains had switched to an online waitlist, and a few could only be booked by calling the reservations line.</p>'
 + board +
 '<p class="amx-note">&ldquo;Waitlist&rdquo; means the calendar takes your name for a full train; &ldquo;call&rdquo; means online booking is closed for that departure, so call Mountain Rail at (304) 636-9477, Monday to Friday 9 to 5. Checked December 8, 2026; seats change by the hour this close to the dates.</p>'
 + fig('hfDRDZ82RzSV0T1VyAly', 1900, 1357, 'A black Shay locomotive pours smoke as it works through snow-covered woods', 'A Shay in the snow on the Cass line.')
 + '<div class="amx-show"><p><b>Good to know before you book</b><span>The Christmas train is not wheelchair accessible: the historic cars have several steps, with handrails. Only car 3607 has a restroom, per the railroad&rsquo;s page, and riders in car 202 walk to it. Cancel more than 48 hours ahead for a 90 percent refund, or reschedule within the season any time. Need a present instead of a ride? Mountain Rail gift cards come in any amount, arrive by email in seconds and never expire.</span></p></div>'
 '<p class="amx-note">The town and tree lighting with Santa at the Cass Company Store was December 5 this year. Dates, times, fares and policies from mountainrailwv.com and the railroad&rsquo;s FareHarbor calendar, checked December 8, 2026. ' + al('christmas-2027', 'Email me when the 2027 Christmas train opens', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('1901', 'The West Virginia Pulp and Paper Company founds Cass to house the men cutting spruce and hemlock for its subsidiary, the West Virginia Spruce Lumber Company, and immigrant crews start laying standard gauge track up Back Allegheny Mountain.'),
 ('1902', 'The company sets up Spruce at the headwaters of Shavers Fork, a pulpwood town reachable only by rail, with a mill, shop, hotel and row houses. The Chesapeake and Ohio builds its 95-mile Greenbrier line along the river the same year.'),
 ('1905', 'Shay No. 5 is delivered to the company&rsquo;s Greenbrier &amp; Elk River Railroad. It still works the mountain.'),
 ('1910s', 'Track had reached the top of Bald Knob; by the early 1910s that area was logged out and the rails were pulled up.'),
 ('1926', 'The mill at Spruce closes. The Western Maryland later uses the line for coal and leaves in 1949, and the last families move away.'),
 ('1942', 'In June the Mower Lumber Company takes over and cuts second-growth timber off Cheat Mountain.'),
 ('1960', 'On July 1 Mower shuts the mill and the railroad; Shay No. 4 had pulled the last log train off Cass hill that June. Scrapping begins.'),
 ('1963', 'Local businessmen led by Pennsylvania rail enthusiast Russell Baum convince the legislature to make the line a state park, and the first tourist train leaves the Cass depot for Whittaker Station.'),
 ('1974', 'The railroad is added to the National Register of Historic Places on July 12.'),
 ('1977', 'The park takes over the whole town of Cass and the old hardwood mill.'),
 ('2015', 'The Durbin and Greenbrier Valley Railroad, marketed as Mountain Rail, becomes the private operator of every train out of Cass under a lease with the state.'),
 ('2019', 'Climax No. 9 steams again at Heritage Weekend in September, giving Cass running examples of all three geared types.'),
]
climb = '''<figure class="amx-prof" aria-labelledby="csx-prof-c"><svg viewBox="0 0 480 270" role="img" aria-labelledby="csx-prof-t csx-prof-d"><title id="csx-prof-t">The Cass line, up the mountain and along the river</title><desc id="csx-prof-d">A sketch. From the Cass depot at about 2,452 feet, the logging line climbs Cheat and Back Allegheny Mountain through two switchbacks to Whittaker Station at mile 4, passes the junction for the Spruce branch at milepost 6.7, and reaches the Bald Knob overlook at 4,842 feet at mile 11. A separate, nearly flat line follows the Greenbrier River 15 miles to Durbin; the Christmas train and the Greenbrier Express use it.</desc>
<path d="M30 200 L100 176 L92 168 L150 150 L142 142 L200 120 L280 96 L380 54 L450 40" fill="none" stroke="#231c19" stroke-width="4" stroke-linejoin="round"/>
<path d="M30 200 L450 40 L450 214 L30 214 Z" fill="#1f3326" fill-opacity=".07"/>
<path d="M280 96 L330 120 L372 112" fill="none" stroke="#231c19" stroke-width="2.5" stroke-dasharray="5 5"/>
<path d="M30 236 L450 236" stroke="#2e6a8f" stroke-width="4"/>
<g class="amx-svg-dot"><circle cx="30" cy="200" r="8"/><circle cx="200" cy="120" r="6"/><circle cx="280" cy="96" r="4"/><circle cx="372" cy="112" r="5"/><circle cx="450" cy="40" r="8"/><circle cx="30" cy="236" r="6"/><circle cx="450" cy="236" r="6"/></g>
<g class="amx-svg-l"><text x="40" y="222" text-anchor="start">Cass 2,452 ft</text><text x="200" y="106" text-anchor="middle">Whittaker</text><text x="372" y="132" text-anchor="middle">Spruce</text><text x="446" y="26" text-anchor="end">Bald Knob 4,842 ft</text><text x="40" y="258" text-anchor="start">river line</text><text x="446" y="258" text-anchor="end">Durbin</text><text x="104" y="150" text-anchor="middle">switchbacks</text></g>
<g class="amx-svg-trip"><text x="240" y="230" text-anchor="middle">Greenbrier River, 15 mi: Christmas train</text></g></svg>
<figcaption id="csx-prof-c">A sketch, not to scale. Whittaker is 4 miles up, Bald Knob 11; the climb is 2,390 feet. The river line to Durbin is a separate former C&amp;O branch.</figcaption></figure>'''
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="csx-story-h"><h2 id="csx-story-h">A pulp company town on Back Allegheny</h2>'
 '<p>The company came for red spruce to grind into paper pulp. Once its crews were on the mountain they found maple, cherry, birch and oak worth far more as lumber, so it built a hardwood mill in Cass, and for a time that mill was the largest double-band sawmill in the world. Over its working life it cut an estimated 1.25 billion board feet. The railroad was how all of it came down: from a logging camp in a meadow now called Whittaker Station, on to Gobblers Knob and the mountaintop settlement of Spruce, which had its own store, houses, hotel and doctor&rsquo;s office.</p>'
 '<p>What makes Cass unusual is that both halves survived together. Most logging railroads vanished with the timber and took their towns with them. Here the line was half scrapped in 1960 when the state stepped in, and in 1977 it bought the town too, so the rows of worker houses, the company store and the shop still stand around the depot you board from.</p>'
 + climb
 + '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 '<p>Today the work is split. The West Virginia Division of Natural Resources owns the right of way and the equipment and runs the town, the visitor center and the cottages. The Durbin and Greenbrier Valley Railroad, a stockholder-owned company founded by John and Kathy Smith, runs and maintains the trains. Every ticket, cottage night and purchase in the company store helps keep the place going.</p>'
 + fig('8pCkCvNMQ3yLdxhwjBZQ', 1900, 1267, 'A Shay pushes a string of open cars up a curving grade through green forest with mountains behind', 'Climbing toward Bald Knob.')
 + '</section>')

ROSTER = [
 ('Shay No. 5', '1905, class C-80', 'Built for the original Cass railroad and still running on it. The railroad calls it the oldest operable Shay in the world, and it is the official steam locomotive of West Virginia.'),
 ('Shay No. 4', '1922', 'Built for the Birch Valley Lumber Company, bought by Mower in 1943; it hauled the final log train in June 1960 and was the first road engine of the tourist railroad in 1963.'),
 ('Shay No. 11', '1923', 'From the Hutchinson Lumber mill at Oroville, California, then the Pacific Southwest Railway Museum in Campo until 1991; it reached Cass in 1998 and went into service in fall 1999.'),
 ('Shay No. 2', '1928, Pacific Coast model', 'A logging engine from Vancouver Island that ended its career switching cars on the Vancouver docks in 1970. The only Shay of its type in the East and the only known Shay to burn wood, oil and coal.'),
 ('Shay No. 6', '1945, Western Maryland', 'The last of 2,767 Shays built and the second largest, made for the Chaffee Branch. It spent 26 years at the B&amp;O museum in Baltimore before a 1980 trade brought it here for Cass Shay No. 1 and a Porter 0-4-0T.'),
 ('Heisler No. 6', '1929, Erie, Pennsylvania', 'Worked for the Meadow River Lumber Company at Rainelle, ran under its own steam to Cass in December 1966 and began carrying riders in 1968. The fastest geared engine in the collection.'),
 ('Climax No. 9', '1919, Corry, Pennsylvania', 'A rare three-truck Climax that hauled logs, then coal, in Randolph County. It was trapped in the 1972 shop fire, rebuilt by Mountain State Railroad and Logging Historical Association volunteers from 2002 to 2015, finished by the railroad&rsquo;s shop crew and returned in 2019. The only operating Class C Climax.'),
]
engines = ('<section class="rtt-mp-sec amx" id="engines" aria-labelledby="csx-eng-h"><h2 id="csx-eng-h">Seven geared engines and the shop that keeps them</h2>'
 '<p>An ordinary steam engine drives its wheels with side rods and slips on a steep grade. A geared engine turns every axle through drive shafts and gears, trading speed for pull, which is the only way a loaded train gets up this mountain. Cass calls itself home to the world&rsquo;s largest fleet of geared Shays. The railroad&rsquo;s own pages now list five Shays, one Heisler and one Climax in residence; older guides, ours included, counted eight Shays in the state&rsquo;s collection.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n, c, d in ROSTER) + '</dl>'
 '<p>On a town and shop tour you see how the crew keeps century-old geared engines running, a skill very few shops anywhere still practice. The Mountain State Railroad and Logging Historical Association, the volunteer group behind the Climax rebuild, also recreated the logging camp at Whittaker Station.</p>'
 '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">All three geared designs, on the line they were built for</h2><p>Running examples of the Shay, the Heisler and the Climax, pushing riders up a logging grade laid in 1901, with the company town still standing at the bottom of the hill.</p></aside>')

DM = [('The company store', 'The former company store now holds a museum and the gift shop, an easy place to warm up after a cold ride.'),
      ('The company houses', 'Rows of white worker houses still line the streets, and many are rented by the night through the park.'),
      ('Whittaker Station camp', 'A logging camp recreated by volunteers at the end of the short trip, with a shady picnic grove.'),
      ('Bald Knob overlook', 'Near the 4,842-foot summit, the second highest point in West Virginia, in spruce forest more like Canada than Pocahontas County. On a clear day you can pick out the Green Bank Telescope in the valley.'),
      ('Model railroads', 'The park also has model railroads to look at between trains.')]
town = ('<section class="rtt-mp-sec amx" id="town" aria-labelledby="csx-town-h"><h2 id="csx-town-h">The company store and the town tour</h2>'
 '<p>You do not need a train ticket to enjoy Cass. The park is open 8 a.m. to 6 p.m., and the town itself is the exhibit: the depot, the store, the shop, the houses. Town and shop tours explain the lumber business and the engines, and they pair well with the short Whittaker trip if Bald Knob is too long a day for your crew.</p>'
 + fig('qH8qP2UlQMqgWxUdI8P0', 1024, 731, 'A row of white company houses in Cass trimmed with Christmas lights and garland along a snowy fence at dusk', 'Company houses in Cass, lit for the holidays.')
 + '</section><aside class="amx amx-dm" aria-label="Don&rsquo;t miss at Cass"><div class="rtt-mp-dm"><p class="rtt-mu-k">Don&rsquo;t miss</p><ol class="rtt-mp-dm__list" role="list">'
 + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in DM) + '</ol></div></aside>')

# ---------------------------------------------------------------- 3. Other trips
TRIPS = [
 ('2', 'hours', 'whittaker', 'Whittaker Station trip', 279781, 'May to October, 11:00 a.m. and 2:00 p.m. on operating days &middot; 8 miles round trip',
  'The short climb, and the railroad&rsquo;s pick for families. The train passes the water tower and machine shop, climbs along Leatherbark Creek, zigzags through two switchbacks with the engine pushing and then pulling, passes the entrance to Cass Cave and stops in the meadow at Whittaker Station for about 30 minutes. Open-sided cars with roofs and wooden benches; you book a car, A nearest the engine to E at the back, then pick seats aboard. There is no restroom on the train, but there is one at the picnic area. Car 13 takes a wheelchair if reserved ahead.',
  'The cheapest regular steam trip. 2027 fares are not posted yet; fall rates run $10 higher from mid-September. No food is sold on this train and the Whittaker concession has closed, so pack a picnic.'),
 ('5', 'hours', 'bald-knob', 'Bald Knob trip', 279572, 'May to October, noon on operating days &middot; 22 miles round trip',
  'The full climb, 11 miles and 2,390 feet up to the overlook near the summit of Back Allegheny Mountain. The railroad likens the change in climate to an 800-mile trip north to Canada: red spruce, snowshoe hares and cold air even in summer. A &ldquo;King of the Road&rdquo; hobo lunch is included (sandwich, chips, cookie, applesauce, water); children 3 and under get the snacks but no sandwich, so bring theirs. One restroom on board, in car 8, which is also the reserved wheelchair car, and restrooms at both stops.',
  'The railroad&rsquo;s most popular trip. 2027 fares to come; the FAQ times it at four and a half hours, the trip page at five.'),
 ('4.5', 'hours', 'spruce', 'Spruce trip', 523995, 'Select dates &middot; branches off at milepost 6.7',
  'Passenger trains returned to the ghost town of Spruce for the first time since 2019. Once called the highest and coldest incorporated town east of the Mississippi, it is now foundations along Shavers Fork, and you get time to walk the site. Same open cars and hobo lunch as Bald Knob.',
  'Fares shown on the booking calendar when dates open.'),
 ('5.5', 'hours', 'greenbrier', 'Greenbrier Express to Durbin', 279577, 'May to October, 10:00 a.m. &middot; 30 miles round trip on the river line',
  'Not the mountain at all: the former C&amp;O branch built in 1902, abandoned in 1978 and washed out by the 1985 flood, now rebuilt by the West Virginia State Rail Authority and the Durbin and Greenbrier Valley. It follows the Greenbrier River through the Monongahela National Forest, where deer, river otters, black bears, eagles and ospreys are common sightings. Lunch is served in Durbin, on the train, in the depot or at a Main Street restaurant. Enclosed, climate-controlled cars with a restroom; not wheelchair accessible.',
  '2026 fares: $85 adults, $83 seniors, $81 military, $65 children 4 to 11, free 3 and under with a ticket; $10 more from mid-September.'),
 ('7', 'Saturdays', 'winter-gbx', 'Greenbrier Express Winter Special', 502353, 'Saturdays, January 23 to March 6, 2027, 10:00 a.m. &middot; on sale now',
  'The river trip in heated coaches with snow on the banks, and a cold cut lunch served on board. Cars 3607 and 202 have four-person tables; only 3607 has a restroom. Not wheelchair accessible.',
  '$89 adults, $87 seniors, $85 military, $69 children 4 to 11, free 3 and under with a ticket.'),
]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="csx-trips-h"><h2 id="csx-trips-h">Up the mountain or down the river</h2>'
 '<p>Every train out of Cass is steam. Three go up the old logging line in open cars; the Greenbrier Express goes the other way, along the river to Durbin, in closed cars. The mountain season ended in October and the 2027 schedule is not out yet, so those cards carry an alert button. The winter river train is on sale now.</p>'
 + '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, f'<a href="{FH(pk)}" target="_blank" rel="noopener" data-ke-skip data-no-rbo data-amx-book="{key}">{name}{SR}</a>', k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>',
       bk(pk, 'Book the winter train', key) if key == 'winter-gbx' else al(key)) for n, u, key, name, pk, k, body, fare in TRIPS)
 + '</ol>'
 + fig('fKNB4QLmTmWVE1wJjQnj', 2560, 1707, 'A Shay and green coaches in falling snow beside the frozen Greenbrier River', 'The Greenbrier Express Winter Special along the river.')
 + '<p class="amx-note">Schedules, fares and car notes from mountainrailwv.com, its FAQ and its FareHarbor listings, checked December 8, 2026. Specials in 2026 included a Halloween train and a Mountain Bluegrass and Barbecue train to Whittaker, a Parade of Steam doubleheader, a Wild West shootout train to Durbin and photography weekends with three locomotives.</p></section>')

# ---------------------------------------------------------------- 3b. Seats, fares, stays
cars = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="csx-cars-h"><h2 id="csx-cars-h">Coach, caboose or open log car</h2>'
 '<p>The car you ride depends on the trip. The mountain trains use the railroad&rsquo;s refurbished logging flat cars with roofs and open sides; the river trains and the Christmas train use enclosed coaches. Seniors pay $2 less than adults on every fare below, and military riders $4 less.</p>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Cass Scenic Railroad fares, checked December 8, 2026</caption><thead><tr><th scope="col">Trip</th><th scope="col">Adult</th><th scope="col">Senior</th><th scope="col">Child</th><th scope="col">Seats and notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Christmas at Cass, coach</th><td>$55</td><td>$53</td><td>$45</td><td>Heated coaches 3607, 202 (tables) or 835 (paired seats)</td></tr>'
 '<tr><th scope="row">Christmas at Cass, caboose</th><td>$60</td><td>$58</td><td>$50</td><td>C&amp;O caboose 90658, open seating, no restroom</td></tr>'
 '<tr><th scope="row">Winter Greenbrier Express</th><td>$89</td><td>$87</td><td>$69</td><td>Heated coaches, lunch included, January to March 2027</td></tr>'
 '<tr><th scope="row">Greenbrier Express</th><td>$85</td><td>$83</td><td>$65</td><td>2026 fares; closed cars, lunch in Durbin</td></tr>'
 '<tr><th scope="row">Whittaker or Bald Knob</th><td>TBD</td><td>TBD</td><td>TBD</td><td>Open cars; 2027 fares not posted; fall dates $10 more</td></tr>'
 '</tbody></table></div><p>Children are 4 to 11; from 12 you pay the adult fare. Three and under ride free on every train but need their own ticket. Taxes and booking fees are extra.</p>'
 '<h3 class="amx-h3">Sleeping in Cass</h3>'
 '<dl class="amx-roster">'
 '<div><dt><b>Company houses</b><span>through the state park</span></dt><dd>Former worker houses in town, refurbished as rental cottages. A small cabin on Bald Knob can be rented too. Call (304) 456-4300.</dd></div>'
 '<div><dt><b>Cass Campground</b><span>April 28 to October 31</span></dt><dd>100 sites with bathhouses and laundry, booked through West Virginia State Parks.</dd></div>'
 '<div><dt><b>Cass Camp Car</b><span>2 or 3 nights</span></dt><dd>Mower Lumber camp car No. 419, the last of the Cass-built cars that once moved from camp to camp, for 1 to 6 people. 2027 dates go on sale soon.</dd></div>'
 '<div><dt><b>Castaway Caboose</b><span>from Durbin, 2 to 4 nights</span></dt><dd>A caboose dropped off at Hevener Station or End of Line on the river line for 1 to 6 people. Not handicap accessible; its own refund rules (85 percent more than two weeks out).</dd></div>'
 '</dl></section>')

SEASONS = [('christmas-2027', 'Christmas at Cass 2027', True), ('whittaker', 'Whittaker Station trips 2027', True), ('bald-knob', 'Bald Knob trips 2027', False),
           ('spruce', 'Spruce ghost town trips', False), ('greenbrier', 'Greenbrier Express 2027', False), ('halloween', 'Cass Halloween train', False)]
NAMES = {'christmas-2027': 'Christmas at Cass 2027', 'whittaker': 'Cass Whittaker Station trip 2027', 'bald-knob': 'Cass Bald Knob trip 2027', 'spruce': 'Cass Spruce trip',
         'greenbrier': 'Greenbrier Express 2027 (Cass to Durbin)', 'halloween': 'Cass Halloween train', 'winter-gbx': 'Greenbrier Express Winter Special 2027'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="csx-year-h"><h2 id="csx-year-h">How the Cass year runs</h2>'
 '<p>Trains do not run every day, even in summer, and the booking calendar is the only true timetable. This is the pattern the railroad posted for 2026 and early 2027.</p>'
 '<ul class="amx-cal" role="list"><li><b>Jan to Mar</b><span>Greenbrier Express Winter Special on Saturdays, January 23 to March 6, 2027.</span></li>'
 '<li><b>Spring</b><span>Easter and festival trains run out of Elkins on the railroad&rsquo;s diesel line; Cass is quiet until May.</span></li>'
 '<li><b>May to Oct</b><span>Whittaker Station, Bald Knob and the Greenbrier Express on operating days, plus Spruce dates and specials.</span></li>'
 '<li><b>Mid-Sept</b><span>Fall rates start, $10 more per ticket, as the leaves turn and the trains fill.</span></li>'
 '<li><b>October</b><span>The Cass Halloween train to Whittaker Station, about two and a half hours, billed as family friendly.</span></li>'
 '<li><b>December</b><span>Christmas at Cass on the first three weekends, Friday to Sunday, with the town lit up.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="csx-alert-h"><h3 id="csx-alert-h">One email when the Cass trains you want open</h3><p>Christmas at Cass sells out and fall Saturdays go early. Tick the trips you care about and we will write once, the day booking opens.</p>'
 '<fieldset><legend class="rtt-sr">Cass trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Watch these for me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Rally Takes the Train sends this, not the railroad or the park, and only for the trips you tick. One click takes you off the list. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="csx-kids-h"><h2 id="csx-kids-h">Which climb for which kid</h2>'
 + fig('HA7x7QoTRdawhzP5PlBe', 960, 640, 'An elf in a green and red costume hands out gifts to smiling children seated in a holiday coach', 'Gift time on the Christmas train.')
 + '<ul class="amx-age" role="list"><li><b>Under 4</b><span>Free with a ticket. The one-hour Christmas train is the right size, and in summer the two-hour Whittaker trip with its 30-minute meadow stop. Remember there is no restroom on the Whittaker train.</span></li>'
 '<li><b>4 to 7</b><span>Whittaker is still the sweet spot: switchbacks where the engine changes from pushing to pulling are easy to spot, and the logging camp is a place to run. The Halloween train in October is aimed at this age.</span></li>'
 '<li><b>8 and up</b><span>Ready for Bald Knob, five hours with lunch on board and a real summit at the end, or the ghost town at Spruce. Rail-mad kids should book a shop tour.</span></li>'
 '<li><b>Any age, any season</b><span>The river trains have closed, heated cars and restrooms, which makes the winter Greenbrier Express the most comfortable long ride for small children.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Pack layers.</b> The open cars climb 2,390 feet; Bald Knob can be cold and wet when Cass is warm.</li>'
 '<li><b>Bring ear plugs</b> for anyone sensitive to noise. Shays are loud working engines, and the whistle carries off the mountain.</li>'
 '<li><b>Snacks are fine.</b> Hand-held coolers and backpacks of food are allowed, drinks in closed containers; big coolers are not.</li>'
 '<li><b>Stay in your car.</b> Riders cannot walk between cars on the Cass trains.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>'), (panel.count('<div'), panel.count('</div>'))
HL = '<ul class="rtt-mp-hl" role="list"><li>Logging railroad begun in 1901</li><li>Five Shays, a Heisler and a Climax in residence</li><li>11-mile climb to Bald Knob</li><li>Company houses rented as cabins</li><li>On the National Register since 1974</li><li>Campground with 100 sites</li></ul>'
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Trains run on scheduled days in season; check the operating calendar before you go</dd>', '<dd>Park open 8 a.m. to 6 p.m.; trains on scheduled days only, May to October, Christmas weekends in December and winter Saturdays January to March</dd>'),
             ('<dd>Train fares vary by trip; check current prices with the park or the railroad when booking</dd>', '<dd>Christmas train $45 to $60; Greenbrier Express $65 to $89; Whittaker and Bald Knob 2027 fares not yet posted</dd>'),
             ('<dd>Steam trips to Whittaker Station, Bald Knob and Durbin on scheduled days</dd>', '<dd>Steam trips to Whittaker Station, Bald Knob, Spruce and Durbin on scheduled days</dd>'),
             ('<dd>Railfan weekends, Holiday trains, Autumn specials</dd>', '<dd>Christmas at Cass, Halloween train, Parade of Steam, photography weekends, fall color trains</dd>'),
             ('checked October 19, 2026. Confirm before you go.</p>', 'checked December 8, 2026. Confirm before you go.</p>' + HL)]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=38.397389%2C-79.914222'
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="csx-before-h"><h2 id="csx-before-h">Before the mountain roads</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Two phone numbers.</b> Train tickets, changes and refunds go to Mountain Rail, (304) 636-9477, Monday to Friday 9 to 5, or ticketinfo@mountainrail.com. Cottages, the campground and the town go to the state park, (304) 456-4300 or cassrailroadsp@wv.gov.</li>'
 '<li><b>Getting there.</b> Cass sits on WV 66 in Pocahontas County, between Route 28/92 near Green Bank and US 219 at Slatyfork, 11 miles away. The railroad warns that GPS units misroute here and suggests the coordinates 38&deg;23&prime;50.6&Prime;N 79&deg;54&prime;51.2&Prime;W. ' + ext(MAP, 'Open them in maps') + '</li>'
 '<li><b>Arrive 30 minutes early.</b> The depot is between the free paved parking lot and the Cass Country Store complex, the building nearest the tracks.</li>'
 '<li><b>Tickets arrive by email.</b> Check spam if they do not show up. Credit card buyers can cancel from the link in the confirmation.</li>'
 '<li><b>Rain, shine or snow.</b> Every train runs in any weather.</li>'
 '<li><b>Accessibility.</b> The Whittaker and Spruce trains (car 13) and Bald Knob (car 8) carry a wheelchair if you reserve the car. The Christmas train and the Greenbrier Express are not accessible.</li>'
 '<li><b>No pets</b> on any train; service animals for a disability only, and emotional support animals do not count. No smoking or alcohol on board.</li></ul>'
 + panel + '</section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
share = (f'<aside class="amx amx-share" aria-labelledby="csx-share-h" data-ke-skip><img src="{CDN}G7ozkyAfQSYR4tPq3msm" alt="A Shay leads green coaches along the rushing Greenbrier River under bare winter trees" width="2500" height="1665" loading="lazy" decoding="async"><div><h2 id="csx-share-h">Sending this to the rest of the family?</h2><p>The Christmas trains left, the fare grid and the driving tips, all in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

# ---------------------------------------------------------------- kept from the original
more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (MR + '/train-rides/christmas-at-cass/', 'Mountain Rail: Christmas at Cass'), (MR + '/train-rides/whittaker-station-trip/', 'Mountain Rail: Whittaker Station trip'),
    (MR + '/train-rides/cass-scenic-bald-knob-trip/', 'Mountain Rail: Bald Knob trip'), (MR + '/train-rides/greenbrier-express/', 'Mountain Rail: Greenbrier Express'),
    (MR + '/train-rides/winter-greenbrier-express/', 'Mountain Rail: Greenbrier Express Winter Special'), (MR + '/faq/', 'Mountain Rail FAQ'), (MR + '/directions/', 'Mountain Rail directions'),
    (MR + '/shay-5/', 'Mountain Rail locomotive roster (Shay No. 5 and the others)'), (MR + '/climax-9/', 'Climax No. 9 restoration history'),
    ('https://fareharbor.com/embeds/book/mountainrailwv/', 'Mountain Rail booking calendar (FareHarbor)')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Facts come from the state park&rsquo;s site, the railroad operator&rsquo;s site and booking calendar and, for the logging history, Wikipedia. First written October 19, 2026; trains, fares, seats left and policies checked again December 8, 2026. Photos are Mountain Rail&rsquo;s own.')

FAQ = [
 ('Where is Cass Scenic Railroad State Park?', 'At 12363 Cass Road, Cass, West Virginia 24927, in Pocahontas County high in the Allegheny Mountains. All Cass trains board at the Cass depot next to the free parking lot. The railroad says GPS units often misroute in this area and suggests the coordinates 38&deg;23&prime;50.6&Prime;N 79&deg;54&prime;51.2&Prime;W.'),
 ('What county is Cass Scenic Railroad State Park in?', 'Pocahontas County, West Virginia. The county also holds Back Allegheny Mountain and Bald Knob, Durbin at the far end of the river line, and Green Bank, a few miles away.'),
 ('How much does the Cass Scenic Railroad cost?', 'As checked December 8, 2026: Christmas at Cass is $55 for adults and $45 for children 4 to 11 in a coach, $60 and $50 in the caboose. The Greenbrier Express Winter Special is $89 and $69, and the summer Greenbrier Express was $85 and $65 in 2026. 2027 fares for the Whittaker and Bald Knob trips are not posted yet. Children 3 and under ride free with a ticket.'),
 ('Are there senior prices at Cass Scenic Railroad?', 'Yes. Riders 65 and up pay $2 less than the adult fare, for example $53 instead of $55 on the Christmas train and $87 instead of $89 on the winter river train. Military members and veterans with ID pay $4 less.'),
 ('How do I buy Cass Scenic Railroad tickets?', 'Online through the booking calendar on mountainrailwv.com, run by the Durbin and Greenbrier Valley Railroad, which has operated the Cass trains under a lease with the state since 2015. Or call (304) 636-9477, Monday to Friday 9 a.m. to 5 p.m. Tickets arrive by email. For cottages or the campground, call the park at (304) 456-4300.'),
 ('When is Christmas at Cass 2026?', 'Fridays to Sundays, December 4 to 6, 11 to 13 and 18 to 20, 2026, at 1:00 and 3:00 p.m., with an extra 11:00 a.m. train on Saturdays. On December 8 the Fridays still had seats, while most Saturday trains were on a waitlist or phone booking only.'),
 ('Does Santa ride the Cass Christmas train?', 'The railroad promises a surprise gift for every child during the ride. Santa visits are part of the weekend events the state park and the Friends of Cass put on in town, and the town and the Greenbrier River Trail are lit with thousands of lights at night.'),
 ('What train rides are offered at Cass Scenic Railroad?', 'Five steam trips: the two-hour Whittaker Station trip, the five-hour Bald Knob trip, the four-and-a-half-hour Spruce ghost town trip, the five-and-a-half-hour Greenbrier Express to Durbin and the one-hour Christmas train. Specials include a Halloween train, Parade of Steam and the Winter Special to Durbin.'),
 ('What is the Cass Scenic Railroad schedule?', 'Trains do not run daily. The Whittaker trip leaves at 11:00 a.m. and 2:00 p.m., Bald Knob at noon and the Greenbrier Express at 10:00 a.m. on operating days from May to October. The 2027 mountain schedule was not posted on December 8, 2026; the winter river train runs Saturdays January 23 to March 6, 2027.'),
 ('How long is the Bald Knob train ride?', 'About four and a half to five hours for the 22-mile round trip, 11 miles each way, climbing 2,390 feet to the overlook near the 4,842-foot summit. A bagged hobo lunch is included and there is a stop at the top.'),
 ('Can you stay overnight at Cass?', 'Yes. The park rents refurbished company houses in town and a small cabin on Bald Knob, and runs the 100-site Cass Campground from April 28 to October 31 with bathhouses and laundry. Mountain Rail rents the Cass Camp Car, an old Mower Lumber camp car, and Castaway Cabooses out of Durbin.'),
 ('What locomotives are at Cass Scenic Railroad?', 'The railroad lists five Shays (Nos. 2, 4, 5, 6 and 11), Heisler No. 6 and Climax No. 9 in residence, all geared steam engines built for steep logging grades. Shay No. 5 of 1905 is the oldest operating Shay, and Shay No. 6 of 1945 was the last Shay ever built.'),
 ('When was the Cass railroad built?', 'In 1901, when the West Virginia Pulp and Paper Company founded Cass and started laying track up Back Allegheny Mountain. Logging ended on July 1, 1960, and the first tourist train ran to Whittaker Station in 1963. The line joined the National Register on July 12, 1974.'),
 ('Is Cass Scenic Railroad wheelchair accessible?', 'Partly. The Whittaker and Spruce trains carry a wheelchair in car 13 and the Bald Knob train in car 8, if reserved in advance. The Christmas train and the Greenbrier Express are not accessible; the historic cars have several steps with handrails.'),
 ('Is Cass Scenic Railroad good for toddlers?', 'Yes, on the right train. The one-hour Christmas train or the two-hour Whittaker trip suit toddlers, and children 3 and under ride free with a ticket. Bald Knob is a long day. The Whittaker train has no restroom on board, so use the depot first.'),
 ('Can you bring food on the Cass train?', 'Yes. Hand-held coolers and backpacks of snacks are allowed and drinks must be in closed containers; large coolers are not. No food is sold on the Whittaker train and its stop&rsquo;s concession has closed, so pack a picnic. Bald Knob, Spruce and the Greenbrier Express include lunch.'),
 ('Are dogs allowed on the Cass Scenic Railroad?', 'No. Pets are not allowed on any train. Service animals required because of a disability are welcome; emotional support animals are not.'),
 ('Does Cass Scenic Railroad have a Halloween train?', 'Yes. The Cass Halloween Train runs to Whittaker Station and back in October, about two and a half hours, billed as a family trip. 2027 dates were not posted as of December 8, 2026.'),
 ('Who runs the Cass Scenic Railroad?', 'The Durbin and Greenbrier Valley Railroad, which markets itself as Mountain Rail, runs the trains under a lease with the state. The West Virginia Division of Natural Resources owns the right of way and equipment and runs the town, visitor center and cottages.'),
 ('Is there a gift shop at Cass?', 'Yes. The old company store holds a museum and the gift shop. The park is open 8 a.m. to 6 p.m.'),
 ('What train attractions are near Cass Scenic Railroad State Park?', 'Elkins, about 37 miles north, has the West Virginia Railroad Museum and the Durbin and Greenbrier Valley Railroad&rsquo;s depot for its diesel trains. Durbin is the far end of the Greenbrier Express, and across the Virginia line the C&amp;O Railway Heritage Center in Clifton Forge is about 40 miles away.'),
]
strip = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Cass Scenic Railroad: <em>{len(FAQ)} questions before you ride</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Christmas at Cass'), ('story', 'The lumber town story'), ('engines', 'The geared engines'), ('town', 'Company store and town'), ('trips', 'Trips the rest of the year'),
    ('cars', 'Fares and overnight stays'), ('year', 'The year and ticket alerts'), ('kids', 'Which trip for which kid'), ('before', 'Before you go'),
    ('nearby', 'Nearby'), ('faq', 'Questions families ask')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'Cass Scenic Railroad State Park keeps a 1901 West Virginia lumber company town and its logging railroad, where geared Shay steam engines climb Back Allegheny Mountain and run the Christmas at Cass train.'
CASSP = {"@type": "Place", "name": "Cass depot", "address": {"@type": "PostalAddress", "streetAddress": "12363 Cass Road", "addressLocality": "Cass", "addressRegion": "WV", "postalCode": "24927", "addressCountry": "US"}}
def trip(pk, name, desc, offers, dur, extra=None):
    t = {"@type": "TouristTrip", "@id": f"{U}#trip-{pk}", "name": name, "description": desc, "touristType": "Families", "provider": {"@id": f"{U}#operator"}, "itinerary": CASSP,
         "url": FH(pk).replace('&amp;', '&'), "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": FH(pk).replace('&amp;', '&')} for n, p in offers]}
    if dur: t['duration'] = dur
    if extra: t.update(extra)
    return t
TT = [trip(XP, 'Christmas at Cass train', 'One-hour steam train along the Greenbrier River in decorated, heated coaches with a surprise gift for every child; Fridays to Sundays, December 4 to 20, 2026.',
           [('Coach adult 12 to 64', 55), ('Coach senior 65+', 53), ('Coach military or veteran', 51), ('Coach child 4 to 11', 45), ('Caboose adult', 60), ('Caboose senior', 58), ('Caboose military', 56), ('Caboose child 4 to 11', 50), ('Infant 3 and under (ticket required)', 0)], 'PT1H'),
      trip(502353, 'Greenbrier Express Winter Special', 'Steam train from Cass along the Greenbrier River to Durbin with lunch on board, Saturdays January 23 to March 6, 2027.',
           [('Adult', 89), ('Senior', 87), ('Military', 85), ('Child 4 to 11', 69)], 'PT5H'),
      trip(279577, 'Greenbrier Express', 'Steam train from Cass to Durbin and back along the Greenbrier River with lunch in Durbin, May to October (2026 fares).',
           [('Adult', 85), ('Senior', 83), ('Military', 81), ('Child 4 to 11', 65)], 'PT5H30M'),
      trip(279781, 'Whittaker Station trip', 'Two-hour steam climb in open cars through two switchbacks to the recreated logging camp at Whittaker Station, May to October.', [], 'PT2H'),
      trip(279572, 'Bald Knob trip', 'Steam climb of 11 miles to the Bald Knob overlook at 4,842 feet with a hobo lunch, May to October.', [], 'PT5H')]
for t in TT:
    if not t['offers']: del t['offers']
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T16:30:00-08:00'; n['description'] = LEDE
    if 'Museum' in ts:
        n['description'] = LEDE
        n['priceRange'] = '$45 to $89 per rider'
        n.setdefault('telephone', '+1-304-456-4300')
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "State park grounds", "dayOfWeek": [f"https://schema.org/{d}" for d in ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday')], "opens": "08:00", "closes": "18:00"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "Christmas at Cass 2026", "value": "Coach $55 adults, $53 seniors, $51 military, $45 children 4 to 11; caboose $60, $58, $56, $50; 3 and under free with a ticket"},
            {"@type": "PropertyValue", "name": "Greenbrier Express Winter Special 2027", "value": "$89 adults, $87 seniors, $85 military, $69 children 4 to 11"},
            {"@type": "PropertyValue", "name": "Locomotives in residence", "value": "Shays 2, 4, 5, 6 and 11, Heisler 6, Climax 9"},
            {"@type": "PropertyValue", "name": "Train operator", "value": "Durbin and Greenbrier Valley Railroad (Mountain Rail), (304) 636-9477"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
assert any('FAQPage' in (x.get('@type') if isinstance(x.get('@type'), list) else [x.get('@type')]) for x in ld['@graph'])
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-cass')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
EXTRA = ('<style id="amx-cass-css">.rtt-post.rtt-post.amx-page figure.amx-ph{margin:22px 0!important;padding:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption span{display:block;font-size:12px}'
 '.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}'
 '.rtt-post.rtt-post.amx-page .csx-board td:nth-child(2),.rtt-post.rtt-post.amx-page .csx-board td:nth-child(3),.rtt-post.rtt-post.amx-page .csx-board td:nth-child(4){font:800 15px/1.2 "Nunito",sans-serif!important;white-space:nowrap}'
 '.rtt-post.rtt-post.amx-page .csx-board td:last-child{font:600 14px/1.4 "Nunito",sans-serif!important;white-space:normal!important;color:#231c19!important}'
 '.rtt-post.rtt-post.amx-page .csx-board td.csx-ok{color:#1f3326!important}'
 '.rtt-post.rtt-post.amx-page .csx-board td.csx-wait{color:#8c1005!important}'
 '.rtt-post.rtt-post.amx-page .csx-board td.csx-call{color:#b8862a!important}'
 '.rtt-post.rtt-post.amx-page .csx-board td.csx-none{color:#8a7f76!important;font-weight:600!important}'
 '.rtt-post.rtt-post.amx-page .amx-show span{display:block;font-size:15px;line-height:1.5;margin-top:6px}'
 '.rtt-post.rtt-post.amx-page #christmas .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 '.rtt-post.rtt-post.amx-page .amx-prof svg text{font-size:13px}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Cass Scenic Railroad: Christmas at Cass trains left, fares and the geared Shays'),
             ('"arkansas-missouri"', '"cass-scenic"'), ('"amx-1"', '"amx-cass-1"'), ('"ar-springdale"', '"wv-cass"'),
             ('"Arkansas & Missouri Railroad"', '"Cass Scenic Railroad"'), ('"Springdale"', '"Cass"'), ('"Arkansas"', '"West Virginia"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + engines + town + trips + cars + year + kids + before + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-west-virginia"><span aria-hidden="true">&larr;</span> All train museums in West Virginia</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'rtt-s1', 'look-inside', 'rtt-mp-rally'] if w in txt or w in NEW and w.startswith('rtt')])
