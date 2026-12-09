# Mid-Continent Railway Museum (North Freedom WI), Dec 8 2026 (agent E): A&M (amx) design, RULE ZERO + RULE ONE.
# Original: no kids mode, not Museum Verified. Kept: crumb, badges, highlights, glance/contact panel, passport + share row,
# Don't miss, Only here, nearby (Milwaukee Road label fixed), more links, claim, sources, crosslinks, every true fact.
# Removed: flip book (rtt-s1), Bring Rally along, Amazon/B&N cards.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'mid-continent-railway-museum-north-freedom-wisconsin'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
S = 'https://www.midcontinent.org'
RIDE = '/christmas-train-rides/wisconsin/santa-express-north-freedom'
TAGS = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
fh = lambda pk, extra='': f'https://fareharbor.com/embeds/book/midcontinent/items/{pk}/{extra}?full-items=yes&amp;flow=no&amp;{TAGS}'
FH_ALL = f'https://fareharbor.com/embeds/book/midcontinent/?full-items=yes&amp;{TAGS}'
SANTA, FLYER, COACH, CAB, CAB7, CABOOSE, ADM, GIFT, THROTTLE = 286509, 423590, 212185, 460713, 548658, 460726, 622853, 212134, 755141
FS = lambda h, w=1600: f'https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:{w}/{h}'
PH_SANTA, PH_NIGHT, PH_SNOW, PH_VALLEY = FS('EVmrjZISpOC6ZoemZKeA'), FS('yP3HHYkRjKLGYIgFaK2o'), FS('AXuJiw4XT7m1x0HnuP1y'), FS('3uSugPiSA2yh4tucNE76')
PH_SHED, PH_LAKE, PH_CUPOLA = FS('AFlR4JbaRliEJ5lcTII5'), FS('Dv9NYBxrTZOreuDI3130'), FS('1ft7j8TuRLifl3Xzk0lA')
CREDIT = 'Photo: Mid-Continent Railway Museum, via its FareHarbor booking page.'
fhb = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
fhl = lambda u, t: f'<a href="{u}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>{t}{SR}</a>'
al = lambda k, label='Email me when 2027 dates post', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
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
badges = badges.replace(st, '<span class="rtt-mu-tag rtt-mp-status">2026 rides finished except the sold-out December 12 Santa Express; 2027 schedule not posted yet</span>')
hl = re.search(r'<ul class="rtt-mp-hl"[\s\S]*?</ul>', ORIG).group(0)
LEDE_HTML = ('Mid-Continent Railway Museum owns and runs its own 4.2 miles of an old Chicago &amp; North Western branch line in the Baraboo Hills at North Freedom, Wisconsin. '
  'A conductor in period dress punches tickets aboard century-old coaches on a seven-mile, 55-minute round trip, and the coach sheds hold the biggest collection of wooden passenger cars in the country. '
  'Santa walks the aisle of the Santa Express each late November and December.')
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="WI">\n' + crumb
 + '<p class="rtt-post__meta"><span>North Freedom, Wisconsin &middot; Updated December 8, 2026 &middot; 15 min read</span></p>'
 + badges + f'<p class="rtt-post__lede">{LEDE_HTML}</p>' + hl + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
TIMES = ['10:00 am', '11:30 am', '1:00 pm', '2:30 pm', '4:00 pm', '5:30 pm', '7:00 pm']
board = ('<div class="amx-tbl mcr-board"><table><caption class="rtt-sr">Santa Express departures on Saturday, December 12, 2026, and their status on December 8</caption>'
 '<thead><tr><th scope="col">Leaves the depot</th><th scope="col">Back at the depot</th><th scope="col">Status on December 8</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{t}<small>{"daylight" if i < 4 else "after dark"}</small></th><td>about 55 minutes later</td><td>Sold out, waitlist open</td></tr>' for i, t in enumerate(TIMES))
 + '</tbody></table></div>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="mcr-xmas-h"><h2 id="mcr-xmas-h">Santa walks the aisle one last Saturday</h2>'
 '<p>The Santa Express at North Freedom is not a show with a train attached. It is the museum&rsquo;s ordinary 55-minute ride, dressed up for December: garland and lights strung along the clerestory of early 1900s coaches, a uniformed conductor collecting tickets, and the old heating systems doing their job, steam radiators in some cars and coal stoves in others. Somewhere past the depot Santa starts working his way down the car, stopping at every family&rsquo;s seat, while his elves follow with a small present for each child. There is no stage and no cocoa line; the visit happens where you sit, so keep a phone or camera in your lap.</p>'
 '<p>In 2026 the museum scheduled the Santa Express on November 28 and 29, December 5 and 6, and Saturday, December 12. The first four days have run. Saturday, December 12 has seven departures, four in daylight and three after dark, and on December 8 the museum&rsquo;s FareHarbor calendar showed every one of them sold out with its waitlist open.</p>'
 + fig(PH_SANTA, 'Santa and Mrs. Claus leaning over a coach seat to talk with a smiling girl, with garland and lights along the ceiling of a vintage passenger car', 'Santa stops at every seat; Mrs. Claus and the elves come along.', 1600, 1200)
 + '<ol class="amx-list" role="list">'
 + xtrip('7', 'departures on December 12', f'<a href="{RIDE}">Santa Express</a>', 'Saturday, December 12, 2026 &middot; 10:00 am to 7:00 pm &middot; E8948 Museum Road, North Freedom',
   '<p>Coach is the only class, and seats are not assigned: you choose them as you board, and the crew may ask people to shuffle so families can sit together. Each ticket also covers the museum display buildings, which you can walk before or after the ride. The coaches go out regardless of weather. There is no hot chocolate or snack on this train, and no food or drink is allowed aboard apart from water and infant formula.</p>'
   '<p class="amx-trip__fare">2026 fares: $30 ages 16 and up, $18 ages 3 to 15, ages 2 and under free. Groups of 20 or more book through the museum.</p>',
   fhb(fh(SANTA, 'calendar/2026/12/'), 'Join the December 12 waitlist', 'santa-waitlist') + f'<a class="amx-link" href="{RIDE}">Our North Freedom Santa Express guide</a>', 'amx-trip amx-trip--xmas')
 + xtrip('1', 'evening in 2026', 'Holiday Flyer', 'Ran Saturday, December 5, 2026 &middot; evening departures',
   '<p>The museum&rsquo;s other December train is aimed at grown-ups and families with older children. North Pole elves bring a hot chocolate, a cookie and holiday candy to every seat, with decorations and music in the cars, but Santa is not scheduled to appear. Because it runs into the dark, the museum suggests arriving early enough to see the outdoor displays in daylight; the gift shop closes when the last train leaves. The 2026 Flyer was a single evening and is over.</p>'
   '<p class="amx-trip__fare">2026 fares: $30 ages 16 and up, $18 ages 3 to 15, ages 2 and under free.</p>',
   fhb(fh(FLYER), 'See the Holiday Flyer listing', 'flyer') + al('christmas-2027', 'Email me when 2027 dates post', 'amx-link'), 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3">The December 12 departure board</h3>' + board
 + '<p class="amx-note">Departure times and seat status come from the museum&rsquo;s FareHarbor calendar for the Santa Express, checked December 8, 2026. A waitlisted seat is not a ticket: FareHarbor contacts you if a seat opens, and the museum resells returned seats only after a cancellation, so do not drive out without a confirmed booking.</p>'
 + fig(PH_NIGHT, 'Riders walking along a snowy platform beside a lit wooden depot at night, with a green and red light on the railing and passenger cars to the left', 'An evening boarding at the 1894 depot, where Christmas trains check in.', 1600, 1200)
 + '<ul class="amx-dos" role="list">'
 '<li><b>Check in at the depot window.</b> Arrive at least 30 minutes before departure, and 40 if you are a large group, because the ticket office hands out printed tickets and a confirmation email will not get you aboard. Boarding usually opens 20 to 25 minutes before the train leaves. Parking next to the depot and in the bigger lot across the street is free.</li>'
 '<li><b>Dress for a car that might be warm or chilly.</b> The museum says onboard temperatures can swing by up to 20 degrees depending on the car and how close you sit to a stove, radiator or door. The depot, gift shop and restroom building are heated; the display buildings are not.</li>'
 '<li><b>Use the restrooms first.</b> There are none aboard the Santa Express, and strollers stay in the car or at the depot. Once the train moves, riders may not walk between cars or stand on the end platforms.</li>'
 '<li><b>Still looking for a Wisconsin Santa train?</b> <a href="/christmas-train-rides/wisconsin/christmas-trains-east-troy">East Troy&rsquo;s trains to Santa&rsquo;s Workshop</a> run December 11 to 13 and 18 to 20, and the <a href="/christmas-train-rides/wisconsin/santa-pizza-train-trego">Santa Pizza Train at Trego</a> runs December 12, 13, 19 and 20; check their pages for open seats. The <a href="/christmas-train-rides/wisconsin/polar-express-train-ride-green-bay">Green Bay Polar Express</a> is sold out. Everything else is in <a href="/blog/christmas-train-ride-wisconsin">our Wisconsin Christmas train guide</a> and <a href="/christmas-events/wisconsin">Wisconsin Christmas events for kids</a>.</li>'
 '<li><b>Plan for 2027 now.</b> Santa Express seats go fast every year, and the museum books online through FareHarbor. ' + al('christmas-2027', 'Tell me when 2027 Santa Express tickets open', 'amx-link') + '</li></ul>'
 '<p class="amx-note">Train details, fares and rules from the museum&rsquo;s Santa Express and Holiday Flyer pages and their FareHarbor listings, checked December 8, 2026.</p></section>')

# ---------------------------------------------------------------- 2. History
ERAS = [('1903', 'A spur for iron', 'The Chicago &amp; North Western builds a branch south from North Freedom to new iron mines; the town of La Rue grows beside it.'),
        ('1908 and 1914', 'The mines drown', 'Water floods the shafts: the Illinois Mine closes in 1908, the Iroquois Mine in 1914.'),
        ('1917 to 1962', 'Quartzite keeps it alive', 'A quartzite quarry ships rock over the line until 1962, when the branch is slated for abandonment.'),
        ('1959 to 1962', 'A Milwaukee society', 'Rail fans form the Railway Historical Society of Milwaukee, buy Consumers Company No. 701 and run diesel trains on the Hillsboro and Northeastern as Mid-Continent.'),
        ('1963', 'North Freedom', 'The society buys 4.2 miles of the old branch and moves there; steam engine No. 1385 pulls the first passenger trains that summer.'),
        ('1965', 'A depot arrives', 'The 1894 C&amp;NW depot from Ableman, later Rock Springs, is moved in; its freight room becomes the gift shop.'),
        ('2008 to 2009', 'Flood and comeback', 'The Baraboo River floods the grounds in June 2008; the museum reopens in February 2009.'),
        ('2023 and 2025', 'Sixty years, one whistle', 'The museum marks its 60th anniversary; on December 5, 2025 No. 1385 blows its whistle for the first time in nearly 30 years.')]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="mcr-story-h"><h2 id="mcr-story-h">A branch line that outlived its mines</h2>'
 '<p>The track you ride was never meant for sightseers. The Chicago &amp; North Western laid it in 1903 as a short spur to reach iron mines south of North Freedom, and the mining town of La Rue sprang up alongside, with a hotel, a store, a church and two saloons. Groundwater ended that boom quickly: the Illinois Mine flooded out in 1908 and the Iroquois Mine in 1914. A quartzite quarry at the end of the line took over in 1917 and kept freight moving for 45 years, until the quarry traffic stopped in 1962 and the railroad moved to abandon the branch.</p>'
 '<p>By then a group of Milwaukee-area rail enthusiasts had been organized for three years as the Railway Historical Society of Milwaukee. They had bought Consumers Company steam locomotive No. 701 and, in 1962, started running diesel trains on the Hillsboro and Northeastern under the name Mid-Continent Railway Museum. When the North Freedom branch came up for sale they bought 4.2 miles of it and moved the whole collection there in 1963. That summer, with repairs finished on Chicago &amp; North Western No. 1385, steam trains carried passengers out of North Freedom for the first time, and trains have run from the village every year since.</p>'
 '<dl class="amx-roster mcr-era">' + ''.join(f'<div><dt><b>{y}</b><span>{n}</span></dt><dd>{t}</dd></div>' for y, n, t in ERAS) + '</dl>'
 '<h3 class="amx-h3">A ten-wheeler waiting for its fire</h3>'
 '<p>The society, now the Mid-Continent Railway Historical Society, Inc., has had its hard years. The Baraboo River flooded the grounds in June 2008 and kept the museum closed until February 2009, and the depot&rsquo;s wood siding has come through three floods in 15 years. The same stretch brought its proudest work: the volunteer car shop finished a $950,000 restoration of the Wisconsin Fish Commission car in 2008 and, in 2013, a five-year restoration of Copper Range No. 25.</p>'
 '<p>Every train has been diesel-hauled since February 2000, and that is still true. The engine everyone is waiting for is No. 1385, a 1907 ten-wheeler that pulled the first North Freedom trains in 1963 and became famous for its goodwill tours in the 1980s. Its restoration is in the final phase, paid for by donations, and on December 5, 2025 its whistle sounded over the village for the first time in nearly 30 years. The museum&rsquo;s 1385 fund stood at $153,604 toward a $300,000 goal for that final phase on October 13, 2026.</p>'
 '<p>The museum&rsquo;s stated mission is to recreate the Golden Years of railroading, from the Civil War to just after World War II, with a living railroad and vintage equipment, and to show how railroading moved from wood to steel and from steam to internal combustion. It now welcomes nearly 20,000 visitors a year.</p>'
 + fig(PH_VALLEY, 'A short passenger train of green coaches crossing a broad valley of tan fields below hills covered in orange and yellow autumn trees', 'The branch runs through a valley in the Baraboo Hills of rural Sauk County.', 1600, 1059)
 + '</section>'
 + re.search(r'<aside class="rtt-mp-unique rtt-rv"[\s\S]*?</aside>', ORIG).group(0).replace('rtt-mp-unique rtt-rv', 'rtt-mp-unique amx-only'))

dm = re.search(r'<div class="rtt-mp-dm">[\s\S]*?</ol></div>', ORIG).group(0)
museum = ('<section class="rtt-mp-sec amx" id="museum" aria-labelledby="mcr-shed-h"><h2 id="mcr-shed-h">Oak, varnish and a fish car in the coach sheds</h2>'
 '<p>Every ride starts and ends at the 1894 depot, so the museum is never more than a few steps away. Nearly 40 cars and locomotives are on prominent display, indoors and out, with many more waiting their turn in the shop. Inside the Coach Sheds, raised viewing platforms let you walk alongside the restored wooden cars at window height. Look for the Art Nouveau interior of Milwaukee, Lake Shore &amp; Western No. 63, the 1903 Copper Range coach No. 60, and the fish car. Out in the display yard stand century-old steam locomotives you can inspect close up, among them Copper Range No. 29, Soo Line No. 2645 and Kewaunee, Green Bay &amp; Western No. 49, plus a crossing shanty, section shed and water tower brought in from elsewhere.</p>'
 + fig(PH_LAKE, 'A long varnished yellow wooden passenger car lettered Lake Shore, parked under the timber roof of a coach shed beside a viewing platform', 'A restored wooden car in the Coach Shed, seen from the viewing platform.', 1600, 1059)
 + '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at Mid-Continent">' + dm + '</aside>'
 '<h3 class="amx-h3">Projects still in the shop</h3>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Montana Western No. 31.</b> Built in 1925 for the Great Northern as No. 2313, it is the oldest surviving and largely unmodified gas-electric car made by the Electro-Motive Corporation. Its original Winton engine has been rebuilt, and the museum is putting it back in running order.</li>'
 '<li><b>Duluth, South Shore &amp; Atlantic sleeper DULUTH.</b> Being restored to how it looked between 1902 and 1915; an anonymous donor began matching gifts dollar for dollar, up to $10,000, in August 2025.</li>'
 '<li><b>Dardanelle &amp; Russellville No. 9.</b> Baldwin built it in 1884 for the New Orleans &amp; North Eastern, and the museum bought it in 1963. Father and son Jason and Fletcher Reiman and a volunteer crew have cosmetically restored its tender and cab.</li>'
 '<li><b>Lake Superior &amp; Ishpeming No. 64.</b> A 1910 wooden coach from Michigan&rsquo;s Upper Peninsula that worked the Munising Railway and the Marquette &amp; Huron Mountain before reaching North Freedom in 1985.</li>'
 '<li><b>The crossing tower.</b> Built for the Wisconsin Central in Neenah and moved here in 1991, it was taken down in November 2024 for structural repairs; when it returns to the yard depends on donations.</li></ul>'
 '<p>If you are not riding, a self-guided museum ticket is $5 for ages 3 and up and covers the display buildings, but not the train. Holders can upgrade to a ride by paying the difference if seats are open. Every train ticket already includes museum entry and a self-guided tour pamphlet from the ticket window.</p>'
 + fig(PH_SHED, 'A black steam locomotive on display in front of a red barn-style building marked Coach Shed 1, with visitors walking on the gravel', 'Steam in the display yard outside Coach Shed 1.', 1600, 1059)
 + '</section>')

# ---------------------------------------------------------------- 3. Other rides and fares
trips = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="mcr-rides-h"><h2 id="mcr-rides-h">Coach bench, cupola or the fireman&rsquo;s seat</h2>'
 '<p>Outside December every regular train makes the same trip: seven miles, about 55 minutes, at no more than 15 mph from the depot past the site of La Rue to Quartzite Lake at the end of the line. There the crew spends about 15 minutes running the locomotive around to the other end of the train, which children tend to watch with their noses on the glass. What changes is where you sit.</p>'
 '<ol class="amx-list" role="list">'
 + xtrip('55', 'minutes out and back', 'Coach Train', 'Operating days, mid May to late October &middot; 2027 schedule to come',
   '<p>Early 1900s coaches with windows that open, behind a diesel locomotive, and a conductor in period dress who checks every ticket and lets you keep it afterward. Seats are first come, first served. A portable wheelchair lift at the depot loads the coaches, and the crew has a transfer chair for some seating areas; there is no lift at Quartzite Lake, so riders cannot get off there.</p>'
   '<p class="amx-trip__fare">2026 fares: $24 ages 16 and up, $22 seniors 62 and up, $13 ages 3 to 15; ages 2 and under ride free but need a ticket. Museum entry included.</p>',
   fhb(fh(COACH), 'Coach Train calendar', 'coach') + al('coach-2027', 'Email me when 2027 rides open', 'amx-link'))
 + xtrip('8', 'riders per caboose', 'Caboose Rides', 'On select operating days &middot; private caboose weekends in October',
   '<p>A 1924 wooden caboose with two seating areas: the lower room where the conductor kept his office, stove and bunks (now benches), and the cupola up top, reached by vertical steps, which looks forward and back over the roofs of the train. The normal limit is eight passengers, or up to 12 if one party books the whole car by phone. Steps and narrow doors mean it cannot take a wheelchair.</p>'
   '<p class="amx-trip__fare">2026 fares: $26 ages 16 and up, $24 seniors 62 and up, $15 ages 3 to 15.</p>',
   fhb(fh(CABOOSE), 'Caboose calendar', 'caboose'))
 + xtrip('1', 'seat beside the engineer', 'Locomotive cab rides', 'Baldwin No. 1256 or ALCO S-1 No. 7, on set dates',
   '<p>One bench on the fireman&rsquo;s side of the cab, about three feet wide, for one adult or one adult with one child. No. 1256 is a 1954 Baldwin-Lima-Hamilton RS-4-TC-1A built for the military, which spent its first 52 years working for the U.S. Army. Children 15 and under must ride with an adult, under 3 may not ride, and the near-vertical steps rule out anyone who cannot climb and grip the handrails firmly.</p>'
   '<p class="amx-trip__fare">2026 fares: $72 for the adult seat; a child 3 to 15 sharing it adds $13.</p>',
   fhb(fh(CAB), 'No. 1256 cab dates', 'cab1256') + fhl(fh(CAB7), 'No. 7 cab dates'))
 + xtrip('60', 'minutes at the controls', 'Run a Locomotive: Throttle Time', 'Ages 18 and up &middot; about 1 hour 45 minutes',
   '<p>After a safety and rules briefing, you run one of the museum&rsquo;s vintage diesels on the main line yourself, with an engineer instructor in the cab the whole time. One guest may ride along and take photos; the operator may not touch a phone, under Federal Railroad Administration rules. Bring a driver&rsquo;s license or other government ID, wear long pants and boots with a heel, and expect to sign a waiver. It runs rain or shine.</p>'
   '<p class="amx-trip__fare">$250 per operator.</p>', fhb(fh(THROTTLE), 'Throttle Time dates', 'throttle'))
 + '</ol>'
 + fig(PH_CUPOLA, 'A young boy in a striped shirt and cap sitting by the open window of a caboose, one hand on the window frame', 'A caboose seat by the window: the ride from the train crew&rsquo;s side.', 1600, 1059)
 + '<h3 class="amx-h3">Special trains in the 2026 season</h3>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Starliner, May 16.</b> A night train that leaves the depot at 9 pm for a stargazing stop in open country a few miles out, with a 70-minute presentation and telescopes, then an extended run to Quartzite Lake. About 2 hours; the cars are enclosed but unheated. $30 adults, $18 ages 3 to 15.</li>'
 '<li><b>Root Beer Float Flyer, August 29.</b> A late afternoon ride with an ice-cold root beer float at your seat.</li>'
 '<li><b>Vintage Rail Car Tours and the Wooden Coach Car Ride, September 26 and 27.</b> Once a year volunteers open four restored wooden cars, such as the Badger No. 2 fish car, and the Car Shop for guided tours of about an hour ($15 adults, $9 ages 3 to 15 in 2026; steps make them not wheelchair accessible). The same weekend you can ride in a 1906 wooden coach.</li>'
 '<li><b>October.</b> Autumn Color trains on October 10 and 11 and 17 and 18, the Harvest Flyer with hot cider and a donut on October 17, the Pumpkin Special with locally grown pumpkins at the end of the line on October 24 and 25, and the Halloween Flyer with cider, a treat and &ldquo;train-or-treat&rdquo; on October 24. Private caboose rides for one family ran on fall color weekends.</li></ul>'
 '<h3 class="amx-h3">What the depot window charges</h3>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Mid-Continent Railway Museum 2026 ticket prices</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Ages 16+</th><th scope="col">Seniors 62+</th><th scope="col">Ages 3 to 15</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Coach Train</th><td>$24</td><td>$22</td><td>$13</td><td>2 and under free with a ticket</td></tr>'
 '<tr><th scope="row">Caboose</th><td>$26</td><td>$24</td><td>$15</td><td>8 riders, steps only</td></tr>'
 '<tr><th scope="row">Santa Express, Holiday Flyer</th><td>$30</td><td>$30</td><td>$18</td><td>No senior rate</td></tr>'
 '<tr><th scope="row">Locomotive cab</th><td>$72</td><td>$72</td><td>$13</td><td>Child only with an adult</td></tr>'
 '<tr><th scope="row">Museum only</th><td>$5</td><td>$5</td><td>$5</td><td>No train ride</td></tr>'
 '</tbody></table></div>'
 '<p>Regular coach, caboose and cab tickets can be canceled for a full refund up to 24 hours before departure, and turned into a gift card up to 2 hours before. Food, beverage and special event trains, Santa included, refund only up to 14 days ahead, minus a 25% handling fee, though they can become a gift card without the fee. Groups of 20 or more call the museum for group pricing. ' + fhl(FH_ALL, 'Every bookable ride on FareHarbor') + ', and gift cards in any amount, ' + fhl(fh(GIFT), 'sold online') + ', work for any train or tour.</p></section>')

SEASONS = [('christmas-2027', 'Santa Express and Holiday Flyer 2027', True), ('coach-2027', 'Coach, caboose and cab rides 2027', False), ('starliner', 'Starliner night train', False), ('fall', 'Fall color, Pumpkin Special and Halloween Flyer', False), ('throttle', 'Throttle Time dates', False)]
NAMES = {'christmas-2027': 'North Freedom Santa Express 2027', 'santa-waitlist': 'North Freedom Santa Express Dec 12 waitlist', 'flyer': 'Mid-Continent Holiday Flyer',
         'coach': 'Mid-Continent Coach Train', 'coach-2027': 'Mid-Continent train rides 2027', 'caboose': 'Mid-Continent Caboose Rides', 'cab1256': 'Mid-Continent cab ride No. 1256',
         'throttle': 'Mid-Continent Throttle Time', 'starliner': 'Mid-Continent Starliner 2027', 'fall': 'Mid-Continent fall trains 2027'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="mcr-year-h"><h2 id="mcr-year-h">Starliner to Santa: the North Freedom season</h2>'
 '<p>The museum has not posted its 2027 timetable yet. This is how 2026 ran, which is the best guide to next year.</p>'
 '<ul class="amx-cal" role="list"><li><b>May</b><span>The Starliner night train (May 16), then weekend trains from May 17, plus Memorial Day.</span></li>'
 '<li><b>June to Labor Day</b><span>Trains daily except Mondays from June 17; the Root Beer Float Flyer on August 29.</span></li>'
 '<li><b>September</b><span>Weekend trains, and Vintage Rail Car Tours with the wooden coach ride on September 26 and 27.</span></li>'
 '<li><b>October</b><span>Autumn Color weekends, the Harvest Flyer, the Pumpkin Special and the Halloween Flyer; trains through October 25.</span></li>'
 '<li><b>Late November and December</b><span>Santa Express weekends from the Saturday after Thanksgiving and the one-night Holiday Flyer.</span></li>'
 '<li><b>Winter</b><span>Closed after the last Santa train until spring.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="mcr-alert-h"><h3 id="mcr-alert-h">Seat alerts for North Freedom trains</h3><p>Pick the trains you care about and we will send one short note when each goes on sale. Santa Express is the one that disappears first.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the heads-up</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Rally Takes the Train sends these, not the museum, and only for the boxes you tick. Unsubscribing takes one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, people, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="mcr-kids-h"><h2 id="mcr-kids-h">Which seat suits which child</h2>'
 '<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Ages 2 and under ride the coaches free with a ticket, and 55 minutes is short enough for most naps or wiggles. Leave the stroller in the car on Christmas trains.</span></li>'
 '<li><b>Ages 3 to 6</b><span>The Santa Express, the Pumpkin Special and an ordinary coach ride, where the conductor punches their own ticket and the engine swaps ends at Quartzite Lake.</span></li>'
 '<li><b>Ages 6 to 12</b><span>The caboose cupola, a cab ride with a parent on the fireman&rsquo;s bench, the Halloween Flyer in costume, and the fish car in the Coach Shed.</span></li>'
 '<li><b>Teens and grown rail fans</b><span>Vintage Rail Car Tours of the Car Shop, the Starliner night train, and Throttle Time for anyone 18 or older.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Keep the ticket.</b> After the conductor validates it at your seat, the ticket is yours to take home.</li>'
 '<li><b>Old-time reading at home.</b> The museum has posted a Kids Page online with printable coloring pages, a crossword puzzle, and picture and ABC books from 1897 to 1918.</li>'
 '<li><b>Plan about 2 hours in all.</b> Most visitors spend 45 to 60 minutes in the displays and gift shop on top of the ride. Much of the museum is outdoors on gravel, so bring jackets in spring and fall.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('weekends to Oct. 25, Santa Express weekends Nov. 28 to Dec. 6</dd>', 'weekends to Oct. 25, Santa Express Nov. 28 to Dec. 12. The 2027 schedule is not posted yet</dd>'),
             ('self-guided museum tour $5;', 'museum-only ticket $5 ages 3 and up (train tickets include the museum);'),
             ('<dd>Vintage Rail Car Tours use steps into historic cars and are not wheelchair accessible; ask the office about access for regular rides.</dd>', '<dd>A portable wheelchair lift at the depot loads the coaches (no lift at Quartzite Lake). Depot, gift shop, platform and restrooms are largely accessible; the caboose, locomotive cabs, Vintage Rail Car Tours and some raised Coach Shed platforms are not.</dd>'),
             ('checked October 19, 2026. Confirm before you go.', 'checked December 8, 2026. Confirm before you go.')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="mcr-before-h"><h2 id="mcr-before-h">Highway 136, County PF, then Museum Road</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Getting there.</b> From U.S. Highway 12 at Baraboo, take Highway 136 west for 4 miles, turn left on County PF into North Freedom, and go straight through the four-way stop; the depot is a third of a mile ahead at E8948 Museum Road. Allow about 30 minutes from Wisconsin Dells and an hour from Madison.</li>'
 '<li><b>When to arrive.</b> On a regular day without a reservation, at least 20 minutes before your train; with a reservation, the same, and check in at the depot ticket office for a printed ticket. Christmas trains want 30 minutes. The gift shop usually opens 60 to 90 minutes before the first train and stays open at least 30 minutes after the last.</li>'
 '<li><b>Book ahead</b> for Autumn Color, the Pumpkin Special and the Santa Express, which sell out, and for any train with food or drinks, where reservations are required.</li>'
 '<li><b>Restrooms</b> are in a heated building by the depot. On regular runs there are also restrooms at Quartzite Lake, about 20 minutes out; Christmas trains have none.</li>'
 '<li><b>Access.</b> The depot, gift shop, platform, restrooms and picnic shelter are largely wheelchair accessible, and outdoor displays sit on mostly level but sometimes rough gravel. The wheelchair lift also helps anyone who finds the coach steps hard.</li>'
 '<li><b>Food.</b> No food or drink on the trains except water and infant formula; a food truck often parks by the depot on event days.</li></ul>'
 + panel + '</section>')
people = ('<section class="rtt-mp-sec amx" id="help" aria-labelledby="mcr-help-h"><h2 id="mcr-help-h">Five hundred members and a car shop</h2>'
 '<p>Mid-Continent is a not-for-profit membership society and a 501(c)(3), owned and run by the Mid-Continent Railway Historical Society, Inc. Roughly 500 members in the United States and the United Kingdom, along with staff and volunteers, keep it going, and the museum says it would not be possible without them. Volunteers run the trains and do the nationally recognized wooden car restorations in the Car Shop; volunteering is welcome but never required of members. Membership starts at $25 a year and brings publications, museum store discounts and a ride pass.</p>'
 '<p>Donations can go to a named project, such as the No. 1385 fund, the DULUTH sleeper, Montana Western No. 31, a planned three-track Fleet Storage Building to keep about 10 cars out of the weather, or depot siding repairs, or to the general fund. Give online, by phone at (608) 522-4261 or toll-free (800) 930-1385, or by check to Mid-Continent Railway Historical Society, P.O. Box 358, North Freedom, WI 53951, with the project on the memo line.</p></section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
MRHA = '<span>Wisconsin, WI &middot; about 36 mi</span>'
assert MRHA in near
near = near.replace(MRHA, '<span>Statewide group, Wisconsin</span>')
share = (f'<aside class="amx amx-share" aria-labelledby="mcr-share-h" data-ke-skip><img src="{PH_SNOW}" alt="A dark blue diesel locomotive numbered 1256 pulling vintage coaches along snowy track lined with bare trees" width="1600" height="900" loading="lazy" decoding="async"><div><h2 id="mcr-share-h">Sending this to the grandparents?</h2><p>One link with the Santa Express status, ride choices and fares for North Freedom.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (S + '/santa-express/', 'Mid-Continent: Santa Express'), (S + '/holiday-flyer/', 'Mid-Continent: Holiday Flyer'),
    (S + '/coach-train/', 'Mid-Continent: Coach Train, fares and accessibility'), (S + '/caboose-rides/', 'Mid-Continent: Caboose Rides'),
    (S + '/rides-aboard-a-baldwin-locomotive-mcry-1256/', 'Mid-Continent: Locomotive cab rides'), (S + '/museum-admission/', 'Mid-Continent: Museum Admission'),
    (S + '/starliner/', 'Mid-Continent: Starliner'), (S + '/run-a-locomotive-throttle-time/', 'Mid-Continent: Throttle Time'),
    (S + '/cancellation-policy/', 'Mid-Continent: Cancellation Policy'), (S + '/about-us/', 'Mid-Continent: About Us'),
    (S + '/donate/', 'Mid-Continent: Donate and featured projects'), (S + '/become-a-member/', 'Mid-Continent: Become a Member')]) + '</ul>', 1)
src = src.replace('</ul>', f'<li>{fhl(fh(SANTA, "calendar/2026/12/"), "FareHarbor calendar for the Santa Express")}</li></ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Fares, ride details, accessibility, policies and the collection come from the museum&rsquo;s own website, and dates and seat status from its FareHarbor booking pages, checked December 8, 2026. History from the museum and Wikipedia; first written October 19, 2026. Photos are the museum&rsquo;s own, from its FareHarbor listings.')

NCR = '/museums/northern-central-railway-of-york-new-freedom-pennsylvania'
FAQ = [
 ('Where is the North Freedom train ride?', 'Mid-Continent Railway Museum, E8948 Museum Road, North Freedom, Wisconsin 53951, in the Baraboo Hills of Sauk County. It is about 30 minutes southwest of Wisconsin Dells and an hour northwest of Madison. From U.S. 12 at Baraboo take Highway 136 west 4 miles, turn left on County PF and go straight at the four-way stop.'),
 ('Is the Mid-Continent Santa Express sold out?', 'Yes. The 2026 Santa Express ran November 28 and 29 and December 5 and 6, and its last day, Saturday, December 12, has seven departures from 10 am to 7 pm. On December 8 every one showed sold out on FareHarbor with the waitlist open. Join the waitlist on the booking calendar, and watch for 2027 dates in the fall.'),
 ('How much are Mid-Continent Railway Museum tickets?', 'In 2026 a Coach Train ride was $24 for ages 16 and up, $22 for seniors 62 and up and $13 for ages 3 to 15, with ages 2 and under free but ticketed. Caboose seats were $26, $24 and $15, a locomotive cab seat $72, and the Santa Express and Holiday Flyer $30 and $18. Every train ticket includes the museum; a museum-only ticket is $5.'),
 ('How long is the train ride at North Freedom?', 'About 55 minutes for the seven-mile round trip. The train runs at up to 15 mph past the old mining town site of La Rue to Quartzite Lake, where the crew takes about 15 minutes moving the locomotive to the other end. Plan about another hour for the displays and gift shop.'),
 ('Is the Mid-Continent train pulled by a steam engine?', 'Not right now. Every train has been diesel-powered since February 2000, Santa Express included. Chicago &amp; North Western No. 1385, a 1907 ten-wheeler, is in the final phase of restoration, and its whistle sounded on December 5, 2025 for the first time in nearly 30 years.'),
 ('When does Mid-Continent Railway Museum open in 2027?', 'The museum had not posted its 2027 schedule on December 8, 2026. In 2026 it opened for the Starliner on May 16, ran weekends from May 17 to June 16 plus Memorial Day, daily except Mondays from June 17 to Labor Day, weekends through October 25, and Santa Express days from November 28 to December 12. Grounds are open 9:30 am to 5 pm on operating days.'),
 ('Do I need a reservation for the North Freedom train?', 'Not for most regular coach trains, though the museum encourages one; without it, arrive at least 20 minutes before departure. Reservations are needed for trains with food or drinks and strongly advised for Autumn Color, the Pumpkin Special and the Santa Express. Everyone checks in at the depot window for a printed ticket.'),
 ('Is there a train ride in Baraboo?', 'The closest is Mid-Continent Railway Museum in North Freedom, a few miles west of Baraboo by Highway 136 and County PF. Its trains run on its own former Chicago &amp; North Western branch through the Baraboo Hills. The Riverside &amp; Great Northern in Wisconsin Dells is about 13 miles away.'),
 ('Is the New Freedom train the same as the North Freedom train?', f'No. North Freedom is the Mid-Continent Railway Museum in Wisconsin. New Freedom is a town in Pennsylvania, home of the <a href="{NCR}">Northern Central Railway of York</a>, which runs its own trains, including Santa rides. They are about 800 miles apart.'),
 ('What is the Holiday Flyer at Mid-Continent?', 'A one-evening Christmas train with decorations, music, and a hot chocolate, cookie and candies served at your seat by North Pole elves. Santa is not on board; he rides the Santa Express. In 2026 it ran on December 5 at $30 for ages 16 and up and $18 for ages 3 to 15.'),
 ('Can you ride in the locomotive at Mid-Continent?', 'Yes. Cab rides on Baldwin No. 1256 or ALCO S-1 No. 7 put one adult, or one adult and one child aged 3 to 15, on the fireman&rsquo;s bench for the 55-minute trip: $72 for the adult and $13 for the child in 2026. Adults 18 and up can also book Throttle Time for $250 and run a diesel themselves with an instructor.'),
 ('Is Mid-Continent Railway Museum wheelchair accessible?', 'Mostly. A portable lift at the depot loads the coaches, with a transfer chair for some seats, but there is no lift at Quartzite Lake. The depot, gift shop, platform, restrooms and picnic shelter are largely accessible. The caboose, locomotive cabs, Vintage Rail Car Tours and some raised Coach Shed platforms are not.'),
 ('What is the fish car at Mid-Continent?', 'Badger No. 2, built by Pullman in 1913 for the Wisconsin Fish Commission to carry fish in steel tanks and release them to restock rivers and streams. It was the first car the museum bought, in 1960, and a $950,000 restoration was finished in 2008. It is the last surviving fish car in the country.'),
 ('Which railroad built the Mid-Continent line?', 'The Chicago &amp; North Western, in 1903, to reach iron mines near La Rue. The mines flooded by 1914, a quartzite quarry used the line from 1917 to 1962, and the museum bought 4.2 miles of it in 1963. The depot is an 1894 C&amp;NW building moved from Ableman in 1965.'),
 ('When was Mid-Continent Railway Museum founded?', 'In 1959, as the Railway Historical Society of Milwaukee. It ran its first trains as Mid-Continent Railway Museum at Hillsboro in 1962, moved to North Freedom in 1963, and has run trains there every year since; it celebrated its 60th anniversary in 2023.'),
 ('Can you visit Mid-Continent without riding the train?', 'Yes. A museum-only ticket is $5 for ages 3 and up and covers the display buildings with a self-guided tour; it is not valid on trains, but you can upgrade by paying the difference if seats are open. Train tickets already include the museum.'),
 ('What fall and Halloween trains does Mid-Continent run?', 'In 2026: Autumn Color trains October 10 and 11 and 17 and 18, the Harvest Flyer with cider and a donut on October 17, the Pumpkin Special October 24 and 25 with pumpkins at the end of the line, and the Halloween Flyer on October 24. They sell out, so book early.'),
 ('What is the refund policy for Mid-Continent tickets?', 'Regular coach, caboose and cab tickets refund in full up to 24 hours before departure and can become a gift card up to 2 hours before. Food, beverage and special event trains, including Santa, refund up to 14 days ahead minus a 25% fee, or convert to a gift card with no fee. Booking fees are not refunded.'),
 ('How can I donate to the No. 1385 restoration?', 'Online through the museum&rsquo;s donate page, by phone at (608) 522-4261 or (800) 930-1385, or by check to Mid-Continent Railway Historical Society, P.O. Box 358, North Freedom, WI 53951 with 1385 Fund on the memo line. On October 13, 2026 the fund stood at $153,604 toward a $300,000 goal.'),
 ('What train attractions are near North Freedom?', 'The Riverside &amp; Great Northern Railway in Wisconsin Dells is about 13 miles away and the Wisconsin Dells Scenic Railway collection about 16. The Wisconsin Historical Society railroad collection in Madison is about 36 miles, and Little Amerricka with its Whiskey River Railway in Marshall about 46.'),
]
strip_t = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">North Freedom by rail: <em>{len(FAQ)} answers</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Santa Express'), ('story', 'The branch line'), ('museum', 'Coach sheds'), ('rides', 'Rides and prices'),
    ('year', 'Season and alerts'), ('kids', 'By age'), ('before', 'Getting there'), ('nearby', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = strip_t(LEDE_HTML)
DESC = 'Mid-Continent Railway Museum, North Freedom WI: a 55-minute ride on its own C&NW branch, the largest wooden passenger car collection in the US, caboose and cab rides, and the Santa Express.'
PL = {"@type": "Place", "name": "Mid-Continent Railway Museum depot, North Freedom", "address": {"@type": "PostalAddress", "streetAddress": "E8948 Museum Road", "addressLocality": "North Freedom", "addressRegion": "WI", "postalCode": "53951", "addressCountry": "US"}}
FHU = lambda pk: f'https://fareharbor.com/embeds/book/midcontinent/items/{pk}/?full-items=yes&flow=no&asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
def trip(key, name, desc, offers, dur, url):
    t = {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url,
         "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url, **({"availability": "https://schema.org/SoldOut"} if so else {})} for n, p, so in offers]}
    if dur: t['duration'] = dur
    return t
TT = [trip('santa-express', 'Santa Express, North Freedom', 'A 55-minute, seven-mile ride in decorated early 1900s coaches heated by steam or coal stoves; Santa visits every family at their seat and elves give children a small gift. 2026 dates November 28 and 29, December 5, 6 and 12; December 12 departures 10:00, 11:30, 13:00, 14:30, 16:00, 17:30 and 19:00, all sold out with a waitlist on December 8, 2026.',
           [('Coach, ages 16 and up', 30, True), ('Coach, ages 3 to 15', 18, True), ('Coach, ages 2 and under', 0, True)], 'PT55M', FHU(SANTA)),
      trip('coach', 'Coach Train, Mid-Continent Railway Museum', 'Seven-mile, 55-minute round trip in early 1900s coaches behind a diesel locomotive from the 1894 depot to Quartzite Lake and back, museum entry included.',
           [('Ages 16 and up', 24, False), ('Seniors 62 and up', 22, False), ('Ages 3 to 15', 13, False)], 'PT55M', FHU(COACH)),
      trip('caboose', 'Caboose Rides, Mid-Continent Railway Museum', 'The same 55-minute round trip in a 1924 wooden caboose with lower seating and a cupola; up to 8 riders.',
           [('Ages 16 and up', 26, False), ('Seniors 62 and up', 24, False), ('Ages 3 to 15', 15, False)], 'PT55M', FHU(CABOOSE))]
museum_id = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = DESC
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:00:00-06:00'; n['description'] = DESC
    if n.get('@id', '').endswith('#museum'):
        museum_id = n['@id']
        n['description'] = LEDE; n['priceRange'] = '$5 to $250'; n['telephone'] = '+1-608-522-4261'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "description": "Operating days only; 2027 schedule not yet posted", "opens": "09:30", "closes": "17:00", "validFrom": "2026-05-16", "validThrough": "2026-12-12"}]
        n['isAccessibleForFree'] = False
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares', 'Train rides')] + [
            {"@type": "PropertyValue", "name": "Coach Train fare 2026", "value": "$24 ages 16+, $22 seniors 62+, $13 ages 3 to 15, 2 and under free with a ticket"},
            {"@type": "PropertyValue", "name": "Caboose fare 2026", "value": "$26 ages 16+, $24 seniors 62+, $15 ages 3 to 15"},
            {"@type": "PropertyValue", "name": "Locomotive cab ride 2026", "value": "$72 adult, $13 child 3 to 15 sharing the seat"},
            {"@type": "PropertyValue", "name": "Santa Express and Holiday Flyer 2026", "value": "$30 ages 16+, $18 ages 3 to 15, 2 and under free"},
            {"@type": "PropertyValue", "name": "Museum only", "value": "$5 ages 3 and up"},
            {"@type": "PropertyValue", "name": "Ride length", "value": "7 miles round trip, about 55 minutes, diesel-hauled"}]
        so = n.get('subjectOf'); so = so if isinstance(so, list) else ([so] if so else [])
        n['subjectOf'] = so + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip_t(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip_t(a)}} for i, (q, a) in enumerate(FAQ)]
    if n.get('@id', '').endswith('#nearby'):
        for it in n.get('itemListElement', []):
            pass
assert museum_id
for t in TT: t['provider'] = {"@id": museum_id}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-mcr')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
P = '.rtt-post.rtt-post.amx-page '
EXTRA = ('<style id="amx-mcr-css">' + P + 'figure.amx-ph{margin:22px 0!important;padding:0!important}'
 + P + 'figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 + P + 'figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}'
 + P + '.amx-share img{object-fit:cover}' + P + 'button.amx-link{border:0!important;background:none!important;padding:0!important;cursor:pointer}'
 + P + '.mcr-board td,' + P + '.mcr-board td:nth-child(2),' + P + '.mcr-board td:nth-child(3){font:600 14px/1.4 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important;color:#231c19!important;text-align:left!important}'
 + P + '.mcr-board th small{display:block;font-size:12px;color:#6b5f55;font-weight:600}'
 + P + '.mcr-board thead th{color:#f8f4ee!important}'
 + P + '.mcr-era dt b{white-space:nowrap}'
 + P + '#christmas .amx-trip__n span,' + P + '#rides .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 + P + '.amx-trip__act a+a{margin-left:12px}'
 + '@media (max-width:600px){' + P + '.mcr-board th,' + P + '.mcr-board td{padding:8px 6px!important}}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Mid-Continent Railway Museum: North Freedom Santa Express, train rides and fares'),
             ('"arkansas-missouri"', '"mid-continent"'), ('"amx-1"', '"amx-mcrm-1"'), ('"ar-springdale"', '"wi-north-freedom"'),
             ('"Arkansas & Missouri Railroad"', '"Mid-Continent Railway Museum"'), ('"Springdale"', '"North Freedom"'), ('"Arkansas"', '"Wisconsin"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + museum + trips + year + kids + before + people + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-wisconsin"><span aria-hidden="true">&larr;</span> All train museums in Wisconsin</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'Barnes', 'coloring page'] if w in txt], [w for w in ['rtt-s1', 'look-inside', 'rtt-mp-rally', 'rtt-free', 'barnesandnoble', 'amazon.com'] if w in NEW])
fhs = re.findall(r'href="(https://fareharbor[^"]+)"', NEW)
print('fh links', len(fhs), 'untagged', [u for u in fhs if 'asn=fhdn' not in u])
print('fh anchors w/o sponsored', len(re.findall(r'<a [^>]*href="https://fareharbor(?![^>]*noopener sponsored)[^>]*>', NEW)))
