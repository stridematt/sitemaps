# Monticello Railway Museum, Dec 8 2026 (agent 6): A&M (amx) design, RULE ZERO + RULE ONE.
# Original had no kids mode, no Museum Verified block, no video or gallery. Kept: crumb, badges, hl list, passport + share row,
# glance/contact panel, nearby, more links, claim box, sources, crosslinks, every true fact. Removed: flip book, Bring Rally along,
# generic coloring box, Amazon book card (RULE ZERO).
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'monticello-railway-museum-illinois'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
MR = 'https://www.mrym.org'
EB = 'https://www.eventbrite.com/e/lunch-with-santa-on-the-train-by-make-it-monticello-tickets-1998786822191'
PX_RIDE = '/christmas-train-rides/illinois/polar-express-train-ride-monticello'
LS_RIDE = '/christmas-train-rides/illinois/lunch-with-santa-on-the-train-monticello'
al = lambda k, label='Email me when it opens', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
SQ = 'https://images.squarespace-cdn.com/content/v1/5f849c785f9a230e84a927d3/'
def fig(path, w, h, alt, cap, credit='Monticello Railway Museum'):
    W = 1500; HH = round(h * W / w)
    return (f'<figure class="amx-ph"><img src="{SQ}{path}?format=1500w" alt="{alt}" width="{W}" height="{HH}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}.</span></figcaption></figure>')
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'

# ---------------------------------------------------------------- head (kept pieces, new meta and lede)
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
badges = re.search(r'<p class="rtt-mu-badges">[\s\S]*?</p>', ORIG).group(0).replace(
    'Weekend train rides May to early October; Polar Express in November and December',
    'Lunch with Santa train December 12 and 13; weekend trains May to early October; Polar Express each November and December')
hl = re.search(r'<ul class="rtt-mp-hl"[\s\S]*?</ul>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
assert 'rtt-mu-pass' in row
LEDE = ('The Monticello Railway Museum began with three Illinois Wesleyan students passing a hat on a Burlington steam train in 1966. '
        'Sixty years on, its volunteers run vintage trains between the Nelson Crossing Depot at I-72 and the 1899 Wabash Depot downtown, '
        'home of one of the hardest Polar Express tickets to get in the Midwest.')
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="IL">\n' + crumb
 + '<p class="rtt-post__meta"><span>Monticello, Illinois &middot; Updated December 8, 2026 &middot; 14 min read</span></p>'
 + badges + f'<p class="rtt-post__lede">{LEDE}</p>' + hl + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="mrx-xmas-h"><h2 id="mrx-xmas-h">Lunch with Santa is the December train left</h2>'
 '<p>Two holiday trains leave the same little depot on Livingston Street. The Polar Express ran its twelfth and last night of 2026 on December 6, every seat sold since the September sale. The second train, a midday ride with Santa and a sack lunch put on by Make It Monticello and backed by the Monticello Chamber of Commerce, runs on the weekend of December 12 and 13 and still had tickets on Eventbrite when we checked on December 8.</p>'
 + fig('e65d042e-8be5-46c8-8845-0b2fd299b816/DSC_0266.JPG', 6016, 4000, 'An Illinois Central dining car set for the holidays, with garland and ornaments over the windows and gift bags on each table', 'One of the restored Illinois Central dining cars dressed for a holiday train.')
 + '<ol class="amx-list" role="list">'
 + xtrip('12', 'and 13 Dec', 'Lunch with Santa on the Train', 'Saturday and Sunday, December 12 and 13, 2026 &middot; trains from 10:00 am &middot; Wabash Depot, 200 E. Livingston St.',
   '<p>An hour on the rails out of downtown, a visit with Santa at your seat one child at a time, and lunch in a sack. Coach riders each get a kid&rsquo;s lunch (a jelly sandwich made with a peanut butter alternative, chips and a drink). Coach Plus swaps that for a turkey sandwich from the Subway in town, chips, a cookie and water. A dining-car table seats four, with coloring sheets and games on the table and a keepsake. The big splurge is the observation lounge of Illinois Central business car No. 7, a 1917 office car, for up to 12 people with lunch, a Christmas basket and dessert extras.</p>'
   '<p class="amx-trip__fare">Coach $27 per rider; Coach Plus $37; dining-car table for four $200; private car for up to 12 $750. Eventbrite adds its fee at checkout. Everyone 2 and up needs a ticket; under 2 rides on a lap with no meal.</p>',
   ext(EB, 'Pick a Lunch with Santa time', 'amx-btn amx-btn--go') + f'<a class="amx-link" href="{LS_RIDE}">Our Lunch with Santa guide</a>', 'amx-trip amx-trip--xmas')
 + xtrip('0', 'seats left', 'The Polar Express Train Ride', 'November 13 to December 6, 2026, Fridays to Sundays &middot; 5:00, 6:30 and 8:00 pm (no 8:00 on Sundays) &middot; finished for 2026',
   '<p>The museum&rsquo;s biggest event of the year: the story read aloud on the way to the North Pole, carols, hot chocolate and a treat, and Santa climbing aboard to hand each child a sleigh bell on the ride back. Pajamas are the dress code for kids and grown-ups alike. The 2026 season sold out and is now over.</p>',
   al('polar-express-2027', 'Email me when 2027 tickets go on sale', 'amx-btn amx-btn--go') + f'<a class="amx-link" href="{PX_RIDE}">Our Polar Express guide</a>', 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<div class="amx-show"><p><b>Lunch with Santa, the practical bits</b><span>Pick tickets up at the Wabash Depot on the day; nothing is mailed. Come 30 minutes before your train. Strollers and car seats stay off the train, since there is no room for them, and a lap baby is hard to manage at a dining-car table. There are no restrooms aboard: use the depot or the Wabash Center across the lot first. Both coach classes ride in separate cars, so buy one class for your whole party; friends in the same class can ask to sit together.</span></p></div>'
 '<h3 class="amx-h3">How the Polar Express sells out, and how to try in 2027</h3>'
 '<p>The museum is unusually frank about this. In recent years coach seats have gone in under ten minutes, even as more trains are added, and there is no wait list. Tickets are sold only online, from a Buy Tickets link that appears on the museum&rsquo;s Polar Express page; never by phone or at the depot. In 2026 sales opened on Saturday, September 12 at 8:00 am, and the museum says they generally open on a summer weekend in daylight, announced on its website and Facebook page.</p>'
 '<ul class="amx-dos" role="list"><li><b>Decide before the clock starts.</b> Have a first-choice date and time, one or two backups, the class and the head count written down.</li>'
 '<li><b>Card in hand.</b> Check the balance covers the order. Seats in an abandoned cart come back after 8 minutes, so keep refreshing.</li>'
 '<li><b>Do not tell the kids yet.</b> The museum&rsquo;s own advice: buy first, then surprise them.</li>'
 '<li><b>Buy resale only at face value, through the museum.</b> Illinois law forbids reselling above face value, and the museum transfers tickets between families so you know they are real.</li></ul>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Polar Express classes and 2026 prices at Monticello</caption><thead><tr><th scope="col">Class</th><th scope="col">Price</th><th scope="col">Riders</th><th scope="col">Age</th><th scope="col">What it adds</th></tr></thead><tbody>'
 '<tr><th scope="row">Coach</th><td>$48</td><td>1</td><td>2+</td><td>Per rider; under 2 on a lap</td></tr>'
 '<tr><th scope="row">Special Coach</th><td>$60</td><td>1</td><td>2+</td><td>A Polar Express cocoa mug to keep; a separate car from Coach</td></tr>'
 '<tr><th scope="row">Deluxe table</th><td>$340</td><td>4</td><td>any</td><td>A table in an Illinois Central dining car, mugs, juice, water and candy</td></tr>'
 '<tr><th scope="row">Presidential Room</th><td>$800</td><td>8</td><td>any</td><td>The former presidential party room of business car No. 7</td></tr>'
 '<tr><th scope="row">Observation Lounge</th><td>$1,500</td><td>12</td><td>any</td><td>The whole lounge of car No. 7, one group per train, plus a book and a bear</td></tr>'
 '</tbody></table></div>'
 '<p class="amx-note">On the night, tickets wait at the Wabash Depot from 3:30 pm and every seat is assigned. Across the lot the Wabash Center runs games, a photo spot, snacks and Santa&rsquo;s Gift Shop. The trains run in any weather unless the Illinois State Police close the highways, in which case the museum refunds. Dates, classes, prices and policies from mrym.org and the Eventbrite listing, checked December 8, 2026.</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('1966', 'In February three Illinois Wesleyan students ride a Burlington steam trip out of St. Louis, sign up 110 riders to write the railroad, and charter SPUR with their 50 cents apiece. The last Burlington steam train runs in June anyway. In November the museum&rsquo;s first engine, No. 1, a little 0-4-0T from a quarry in Montezuma, Indiana, arrives in Monticello.'),
 ('1967', 'SPUR buys Southern Railway 2-8-0 No. 401, built by Baldwin in 1907, from a limestone quarry in Margerum, Alabama. It reaches Monticello in January 1968.'),
 ('1969', 'In April the club renames itself the Monticello &amp; Sangamon Valley Railway Historical Society and buys a third engine, Republic Steel 0-6-0 No. 191.'),
 ('1970', 'The purchase of five miles of abandoned Illinois Terminal interurban right of way closes. On October 13, No. 1 moves under its own steam on the new rails.'),
 ('1972', 'On Memorial Day No. 1 pulls the first public train over the whole line. No. 191 is running by October.'),
 ('1980', 'Two and a half miles of track are down, and the 1919 Illinois Central depot from DeLand is moved in as the ticket office: Nelson Crossing.'),
 ('1982', 'The society becomes the Monticello Railway Museum.'),
 ('1987', 'The museum buys about seven and a half miles of Illinois Central Gulf track toward downtown Monticello and White Heath. On May 29 the 1899 Wabash depot is moved beside it, volunteers wire up the connection in two weekends, and a Golden Spike ceremony opens the first run into town.'),
 ('1993', 'The Monticello Depot Association, which restored the Wabash depot, merges into the museum.'),
 ('2010', 'Southern 401 steams again after its restoration and becomes the pride of the line.'),
 ('2020', 'A 1928 Rock Island turntable from Peoria is donated and moved to the campus.'),
]
route = '''<figure class="amx-prof" aria-labelledby="mrx-rt-c"><svg viewBox="0 0 480 250" role="img" aria-labelledby="mrx-rt-t mrx-rt-d"><title id="mrx-rt-t">The museum's two divisions</title><desc id="mrx-rt-d">A sketch. The Central Division, the former Illinois Central line, runs from the Wabash Depot in downtown Monticello north past the Nelson Crossing Depot toward White Heath. Beside it, the Terminal Division follows the old Illinois Terminal interurban grade from Camp Creek Yard north toward White Heath and is mostly used to store cars. The regular train ride shuttles between the two depots, a seven-mile round trip.</desc>
<path d="M40 160 L440 160" stroke="#231c19" stroke-width="4"/>
<path d="M40 160 L210 160" stroke="#8c1005" stroke-width="9" stroke-opacity=".55"/>
<path d="M190 104 L440 104" stroke="#231c19" stroke-width="3" stroke-dasharray="7 6"/>
<path d="M210 104 L232 160" stroke="#231c19" stroke-width="2.5"/>
<g class="amx-svg-dot"><circle cx="40" cy="160" r="9"/><circle cx="210" cy="160" r="8"/><circle cx="190" cy="104" r="6"/><circle cx="440" cy="160" r="6"/><circle cx="440" cy="104" r="5"/></g>
<g class="amx-svg-l"><text x="40" y="190" text-anchor="start">Wabash Depot</text><text x="40" y="208" text-anchor="start">downtown</text><text x="214" y="190" text-anchor="middle">Nelson Crossing</text><text x="214" y="208" text-anchor="middle">at I-72</text><text x="180" y="88" text-anchor="middle">Camp Creek Yard</text><text x="440" y="190" text-anchor="end">White Heath</text><text x="440" y="88" text-anchor="end">interurban grade</text></g>
<g class="amx-svg-trip"><text x="125" y="146" text-anchor="middle">the ride, about 1 hour</text><text x="320" y="236" text-anchor="middle">Central Division (old Illinois Central)</text></g></svg>
<figcaption id="mrx-rt-c">A sketch, not to scale. The solid line is the former Illinois Central, the dashed one the Illinois Terminal interurban grade the museum started on.</figcaption></figure>'''
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="mrx-story-h"><h2 id="mrx-story-h">Half dollars from 110 riders</h2>'
 '<p>In 1965 the Chicago, Burlington &amp; Quincy got a new president with no taste for the steam excursions the railroad still ran for schools and railfans, and the last of them was set for the summer of 1966. That February three young railfans from Illinois Wesleyan University in Bloomington went to St. Louis to ride one of the final trips, and to try to stop it. They worked the aisles all day asking passengers to write to the railroad. By the end, 110 people had signed on and handed over 50 cents each, and the $55 chartered the Society for the Perpetuation of Unretired Railfans: SPUR.</p>'
 '<p>The letters did not save the Burlington&rsquo;s steam, so SPUR decided to own some. Its first idea, running on a quiet Illinois Central branch between Le Roy and Sabina in McLean County, fell apart over the IC&rsquo;s costly rules. Then the Illinois Pioneer Heritage Center in Monticello invited the group to town, and there was abandoned interurban right of way for sale. Members laid a scrap of track in the Heritage Center&rsquo;s parking lot for engine No. 1 and test-fired it there in the late 1960s, while they bought part of a popcorn field beside the old grade for a yard. That field is Camp Creek Yard, still the museum&rsquo;s shops and engine shed.</p>'
 + fig('0a401f31-4692-4247-aa5a-607828dde841/03-042.jpg', 3690, 2454, 'A small tank steam engine numbered 1 on a short stretch of track in front of brick storefronts in downtown Monticello', 'Engine No. 1 on its parking-lot track at the Illinois Pioneer Heritage Center in the late 1960s.')
 + '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 '<p>Before 1987 new cars arrived the hard way. The Illinois Central branch ran less than 100 feet west of the museum&rsquo;s track, so the IC would pull up its own rails, relay them to meet the museum&rsquo;s, push the car across and then put everything back. Buying that branch ended the trick and put the trains downtown, where riders could board in town and ride out to the museum.</p>'
 + fig('1619387442247-YXS8FBPKBPGH5TF491OI/MRMX+5-27-72+9+jpeg.JPG', 2500, 1667, 'Visitors in 1970s summer clothes walk beside a small steam engine and old passenger cars in a gravel rail yard', 'Riders touring Camp Creek Yard in 1972, the year public trains began.')
 + '</section>')

division = ('<section class="rtt-mp-sec amx" id="line" aria-labelledby="mrx-line-h"><h2 id="mrx-line-h">Two railroads under one museum</h2>'
 '<p>Ride the train and you are on a line older than the museum by a century. The Monticello Railroad Company was chartered in 1861, built nothing until 1871, reached Monticello that December and pushed on through Cisco, Armenia, Argenta and Oreana to Decatur in 1873. It ended up in Illinois Central hands as the Decatur District. After the IC merged with the Gulf, Mobile &amp; Ohio on August 10, 1972, the new Illinois Central Gulf started shedding branches, and in 1987 it filed to abandon this one. The museum bought just under seven miles of main track plus half a mile of sidings and wye. This Central Division is the main line now.</p>'
 '<p>Alongside runs the Terminal Division, the museum&rsquo;s first railroad. The Illinois Traction System, later the Illinois Terminal, built it in the early 1900s as part of an electric interurban network linking St. Louis with Springfield, Decatur, Peoria, Bloomington, Champaign and Danville; think of a streetcar that went between cities. Passenger service through Monticello ended in 1955. Volunteers relaid track on it from 1971 and built two miles of main line over 16 years. Today trains use only the stretch from the yard to Nelson Crossing; the rest north toward Blackers holds stored cars.</p>'
 + route +
 '<h3 class="amx-h3">The Wabash Depot&rsquo;s three addresses</h3>'
 '<p>The downtown station has moved more than most passengers. The Wabash Railroad built it in 1899 on the west side of downtown, after an earlier depot burned. It went to higher ground in 1904, and on May 29, 1987 it was set down on its current spot along the old Illinois Central, the IC&rsquo;s own Monticello depot having been torn down in the early 1970s. The Monticello Depot Association restored it, and it is where every Polar Express and Lunch with Santa train boards. Next door, the Wabash Center houses the Polar Express gift shop, member meetings and volunteer training, and is rented out for weddings. The museum also keeps the 1913 Paxton Freight House, built by the Lake Erie &amp; Western, holds the Frank E. Willis Memorial Archive of the former Illinois Central Historical Society.</p>'
 + fig('1619750333144-ALLQR79Q10DU4IZYLBS3/MRMX+Monticello+IL+10-7-18+train+at+depot+B.JPG', 2493, 1662, 'A blue and gray Wabash diesel with passenger cars stopped at a small cream depot under a water tower', 'Wabash 1189 at the Wabash Depot downtown.')
 + '</section>')

ROSTER = [
 ('Southern 401', '1907, Baldwin 2-8-0', 'Bought from an Alabama quarry in 1967, back in steam since 2010, and one of only a handful of operating steam locomotives in America. Runs one weekend a month in season.'),
 ('Wabash 1189', '1953, F7A', 'The last F7A built for the Wabash. Donated in 1982 and pulling museum trains regularly since 1992.'),
 ('Engine No. 1', '0-4-0T switcher', 'The first piece of equipment, from the Western Indiana Aggregate &amp; Stone Company in Montezuma. The museum&rsquo;s roster dates it 1929; our earlier guide, like some other sources, said a 1925 Alco. Static since the 1980s, as is Republic Steel No. 191.'),
 ('Illinois Central 6071', '1964, SD40', 'The first SD40 ever built, donated in 2009.'),
 ('Canadian National 102', '1950, E9AM', 'Once pulled Burlington Zephyrs; donated in 2023, so the railroad that SPUR set out to save is represented after all.'),
 ('Pennsylvania 5764', '1952, E8A', 'A Broadway Limited engine, under restoration.'),
 ('Canadian National 6789 and 6862', '1959 and 1958', 'An FPA-4 and its rare FPB-4 booster unit, built for Canadian passenger trains.'),
 ('Chicago &amp; Illinois Midland 31', '1960, RS1325', 'One of only two of its kind ever built, here since 2020.'),
]
engines = ('<section class="rtt-mp-sec amx" id="engines" aria-labelledby="mrx-eng-h"><h2 id="mrx-eng-h">Engines in the shed and on the line</h2>'
 '<p>The home page counts more than 70 historic trains; the history page puts the whole collection at over 100 pieces of equipment, some past their 100th birthday. A few worth knowing by name:</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n, c, d in ROSTER) + '</dl>'
 + fig('c51cf32c-01f7-45ce-aa6a-bb9f6ab9451e/_DSC4313.jpg', 4845, 3221, 'Black steam locomotive 401 with smoke rising and a headlight lit, pulling green coaches through summer trees', 'Southern 401 in steam on the museum line.')
 + '<p>On the grounds you can walk through the Pullman-built sleeper Council Bluffs (built in 1950 as the Nickel Plate&rsquo;s City of Findlay, a ten-roomette, six-bedroom car), a Railway Post Office car where clerks sorted mail on the move, and a Wabash caboose. A raised walkway along the Nelson Car Barn (2012, lengthened 2014) looks down on cabooses, freight cars and diesels. Stair Tower, a replica interlocking tower finished in 2013, holds a restored lever machine and relays that still throw the signals on the line. The train shed over the display tracks went up in 2008.</p>'
 '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A museum that grew out of a petition on a train</h2><p>Few railroad museums can point to the exact ride that started them. This one began with students collecting signatures and half dollars on a Burlington steam excursion, and today runs its own trains on both a rebuilt interurban grade and the old Illinois Central into downtown Monticello.</p></aside>')

DM = [('Southern 401', 'The 1907 Consolidation, moved to Monticello in January 1968; check the calendar for its steam weekends and Railroad Days.'),
      ('Wabash Depot', 'Built 1899, moved twice, now the downtown stop and the Polar Express station.'),
      ('Council Bluffs', 'A streamlined Pullman sleeper you can walk through to see roomettes and bedrooms.'),
      ('Railway Post Office car', 'Illinois Central 404, rebuilt at Burnside Shops in Chicago in 1947, where mail was caught and sorted at speed.'),
      ('Stair Tower', 'A replica interlocking tower whose levers still control signals and train moves.'),
      ('Engine No. 1', 'The little tank engine that started the whole thing in a parking lot.')]
dm = ('<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at Monticello"><div class="rtt-mp-dm"><p class="rtt-mu-k">Don&rsquo;t miss</p><ol class="rtt-mp-dm__list" role="list">'
 + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in DM) + '</ol></div></aside>')

# ---------------------------------------------------------------- 3. Other trips
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="mrx-trips-h"><h2 id="mrx-trips-h">Weekend trains, cab rides and Throttle Time</h2>'
 '<p>Outside December the museum is a Saturday and Sunday place. In 2026 regular trains ran every weekend from May 2 to October 4, and the grounds and exhibit cars were open 10:30 am to 3:30 pm on those days. The museum&rsquo;s contact page still shows older hours, 10 to 5 between May 4 and October 6; we go by the 2026 schedule page. The 2027 season was not posted on December 8, so the cards below carry an alert button.</p>'
 '<ol class="amx-list" role="list">'
 + xtrip('7', 'miles round trip', 'Weekend diesel train', 'Saturdays and Sundays, May to early October &middot; about one hour',
   '<p>The everyday ride, pulled by one of the vintage diesels (which one changes by month) in a train usually made of Rock Island coach 2541 from 1925, Illinois Central combine 892 from 1918 and an open-air car the volunteers built from a 1929 Nickel Plate flatcar. Board at either depot. The train pauses 10 to 15 minutes at the Wabash Depot, and you are free to lay over at either end, look around, and catch a later train back. Seating is open, windows open, and there is no heat or air conditioning in these cars.</p>'
   '<p class="amx-trip__fare">2026: adults $15, seniors 62 and up $12, children 2 to 12 $8, under 2 free with an adult. Cab ride beside the engineer: $20 on top of an adult fare, first come, two per trip, regular weekends and Railroad Days only.</p>',
   al('weekend-trains', 'Email me when the 2027 season opens'))
 + xtrip('1', 'weekend a month', 'Southern 401 in steam', '2026: May 30 and 31, June 27 and 28, July 18 and 19, August 15 and 16, September 19 and 20, October 3 and 4',
   '<p>The same route with the 1907 steam engine up front, plus the sounds and coal smell that go with it. Tickets online or at the Nelson Crossing Depot. Cab rides are not offered behind steam.</p>',
   al('steam-401', 'Email me when steam dates are set'))
 + xtrip('2', 'days of trains', 'Railroad Days', 'Third weekend of September (September 19 and 20 in 2026)',
   '<p>Unlimited rides on passenger and freight trains, with Southern 401 and several diesels working, museum displays open, kids&rsquo; games and food trucks. The best single day for a train-mad child.</p>',
   al('railroad-days'))
 + xtrip('1', 'throttle, yours', 'Throttle Time', 'Most Saturdays and Sundays, April 25 to October 10 in 2026',
   '<p>Volunteers teach you to run a historic diesel, then hand you the throttle to pull a train yourself. A present for a teenager or a grown-up who has wanted this for decades. Booked through the museum calendar.</p>',
   al('throttle-time'))
 + '</ol>'
 + fig('363aafbb-b01f-4d9c-afd4-c1c905e7f01d/_DSC0348.jpg', 5068, 3370, 'A red antique tractor in front of steam locomotive 401 as it lets off steam', 'Tractors and Trains weekend, with Southern 401.')
 + '<h3 class="amx-h3">2026 weekend timetable</h3>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Regular Saturday and Sunday departures, 2026</caption><thead><tr><th scope="col">Trip</th><th scope="col">Museum site</th><th scope="col">Downtown</th><th scope="col">Back</th><th scope="col">Note</th></tr></thead><tbody>'
 '<tr><th scope="row">First</th><td>11:00</td><td>11:30</td><td>yes</td><td>Leaves Nelson Crossing, then the Wabash Depot</td></tr>'
 '<tr><th scope="row">Second</th><td>12:30</td><td>1:00</td><td>yes</td><td>Good for a lunch layover in town</td></tr>'
 '<tr><th scope="row">Last</th><td>2:00</td><td>2:30</td><td>no</td><td>The 2:30 from downtown does not return there, so plan your car</td></tr>'
 '</tbody></table></div>'
 '<p class="amx-note">Times, fares and rules from the museum&rsquo;s schedules and fares page, events page and calendar, checked December 8, 2026. Fares can differ on event weekends, and the museum may change schedules and equipment.</p></section>')

year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="mrx-year-h"><h2 id="mrx-year-h">The Monticello calendar</h2>'
 '<p>Here is how 2026 ran, the best guide to 2027 until the museum posts it.</p>'
 '<ul class="amx-cal" role="list"><li><b>May</b><span>The Donut Train on May 2 in the Illinois Central diners, School Days May 6 and 7, Mother&rsquo;s Day weekend (moms ride free with their kids) and a four-course Mother&rsquo;s Day dinner train, Streamliners of the 50&rsquo;s, Lunch on the Diner and Pizza on the Rails with Domino&rsquo;s pizzas in an open-window car.</span></li>'
 '<li><b>Jun to Sep</b><span>Murder Mystery Dinner Trains with Champaign Urbana Theatre Company, Father&rsquo;s Day weekend (dads ride free with their kids), Touch a Truck, Ride a Train in July and Tractors and Trains in August.</span></li>'
 '<li><b>September</b><span>Railroad Days, then the Autumn Limited with a pumpkin for every rider.</span></li>'
 '<li><b>Nov to Dec</b><span>The Polar Express on four weekends, then Lunch with Santa in mid-December.</span></li>'
 '<li><b>Jan to Apr</b><span>No public trains; Throttle Time opens in late April.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="mrx-alert-h"><h3 id="mrx-alert-h">One email when the Monticello trains you want go on sale</h3><p>Polar Express tickets can be gone before your coffee cools. Tick what you care about and we will write once, the moment we see a sale date.</p>'
 '<fieldset><legend class="rtt-sr">Monticello trains to hear about</legend>'
 + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in [
    ('polar-express-2027', 'Polar Express 2027 ticket sale', True), ('lunch-santa-2027', 'Lunch with Santa 2027', True), ('weekend-trains', 'Weekend trains 2027', False),
    ('steam-401', 'Southern 401 steam weekends', False), ('railroad-days', 'Railroad Days', False), ('throttle-time', 'Throttle Time', False)])
 + '</fieldset><div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me when</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This list belongs to Rally Takes the Train, not the museum, and you only hear about the trains you ticked. Leave whenever you like with one click. <a href="/privacy">Our privacy page</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')
NAMES = {'polar-express-2027': 'Monticello Polar Express 2027', 'lunch-santa-2027': 'Monticello Lunch with Santa on the Train 2027', 'weekend-trains': 'Monticello weekend trains 2027',
         'steam-401': 'Monticello Southern 401 steam weekends', 'railroad-days': 'Monticello Railroad Days', 'throttle-time': 'Monticello Throttle Time'}

# ---------------------------------------------------------------- 4. Kids, before, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="mrx-kids-h"><h2 id="mrx-kids-h">Fitting the ride to the child</h2>'
 '<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on the weekend train and on a lap at Christmas. Lunch with Santa bans strollers and car seats aboard, so bring a carrier.</span></li>'
 '<li><b>2 to 5</b><span>An hour is about right. The weekend train&rsquo;s stop downtown breaks it up, and the caboose and mail car on the grounds are easy to climb into. This is the Polar Express&rsquo;s core crowd.</span></li>'
 '<li><b>6 to 10</b><span>Railroad Days, when trains run all day and a steam engine is working, or a steam weekend. Watch the levers in Stair Tower and spot 401 from the car barn walkway.</span></li>'
 '<li><b>Teens</b><span>Throttle Time, or a $20 cab ride next to the engineer on a regular weekend.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Bathroom first.</b> No train here has a restroom; the depots and the Wabash Center do.</li>'
 '<li><b>Dress for the weather.</b> The weekend cars have no heat or air conditioning, only windows that open.</li>'
 '<li><b>Stay on the roads in Camp Creek Yard.</b> Do not climb on equipment or enter buildings there without a museum volunteer.</li>'
 '<li><b>Pajamas on Polar Express nights</b>, grown-ups included, because the children in the story ride in theirs.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('Fares are posted on the museum&#x27;s Schedules and Fares page; event prices vary', 'Grounds free to walk; weekend train $15 adults, $12 seniors, $8 children 2 to 12 (2026); event prices vary'),
             ('Diesel trains most weekends May to early October; Southern 401 steam on select weekends; about one hour round trip', 'Diesel trains most weekends May to early October; Southern 401 steam one weekend a month; about one hour round trip; Lunch with Santa December 12 and 13, 2026'),
             ('checked October 19, 2026. Confirm before you go.', 'checked December 8, 2026. Confirm before you go.')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=200+E+Livingston+St+Monticello+IL+61856'
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="mrx-before-h"><h2 id="mrx-before-h">Before you take Exit 166</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Two addresses.</b> The museum site and Nelson Crossing Depot are at 992 Iron Horse Place, off I-72 at the Market Street exit (Exit 166), about 18 miles west of Champaign. Christmas trains board only downtown at the Wabash Depot, 200 E. Livingston St., at Livingston and Independence. ' + ext(MAP, 'Wabash Depot in maps') + '</li>'
 '<li><b>Drive times.</b> Roughly 25 minutes from Champaign or Decatur and 50 from Bloomington.</li>'
 '<li><b>Tickets.</b> Weekend tickets are sold online or at the Nelson Crossing gift shop; online buyers check in there before riding, and reservations are encouraged but not required. Arrive 15 minutes early for a weekend train, 30 for a Christmas one.</li>'
 '<li><b>Gift shop.</b> Inside the Nelson Crossing Depot, open whenever trains run, with shirts, mugs, books and the regular ride tickets. On Polar Express evenings a bigger shop fills the Wabash Center downtown with shirts, toy trains and gifts.</li>'
 '<li><b>Parking</b> is right beside both depots, with spaces held for disabled placards.</li>'
 '<li><b>Accessibility.</b> The train is wheelchair accessible, with lifts at both depots; the caboose and the open-air car are not. Email tickets@mrym.org to arrange help.</li>'
 '<li><b>Pets</b> on a leash are welcome on the grounds and in the exhibit barns, but not on trains or in dining cars. Service animals ride.</li>'
 '<li><b>Email beats phone for tickets.</b> The museum asks ticket problems to go to tickets@mrym.org; the volunteers on (217) 762-9011 or (877) 762-9011 can do little with orders.</li>'
 '<li><b>Staying over.</b> Monticello has two hotels: the Best Western Monticello Gateway Inn at Exit 166, 2.2 miles from the Wabash Depot (217-762-9436), and the family-run Foster Inn, 1.3 miles away (217-762-9835).</li>'
 '<li><b>Make a day of it.</b> Take an early train downtown for lunch or shopping, walk the gardens at Allerton Park a few miles west, or visit Bryant Cottage in Bement, where Abraham Lincoln and Stephen Douglas planned their debates.</li></ul>'
 + panel + '</section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
SHIMG = SQ + '1615319883860-TZBFOIZ37FVM5HFXG1RH/MRMX%2BSAngamon%2BTWP%2BIL%2B11-5-16%2B1189%2Bswitching.jpg?format=1000w'
share = (f'<aside class="amx amx-share" aria-labelledby="mrx-share-h" data-ke-skip><img src="{SHIMG}" alt="The tan Nelson Crossing depot with a holiday wreath, a blue Wabash diesel at the platform" width="1000" height="667" loading="lazy" decoding="async"><div><h2 id="mrx-share-h">Planning this with grandparents or friends?</h2><p>Lunch with Santa details, the Polar Express plan for 2027 and the weekend timetable, in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

volunteer = ('<section class="rtt-mp-sec amx" id="crew" aria-labelledby="mrx-crew-h"><h2 id="mrx-crew-h">Every crew member is a volunteer</h2>'
 '<p>Nobody here is paid. The Monticello Railway Museum is a not-for-profit educational organization, and train crews, shop mechanics, the gift shop and the people in the exhibit cars are all volunteers. The museum says its need for help keeps growing and it welcomes people from all walks of life: on a crew, in the shop complex, at events or simply answering visitors&rsquo; questions. Ask anyone in a vest, email info@mrym.org or stop at the Nelson Crossing Depot. A ride ticket, a membership or a gift-shop mug all help keep the trains running.</p></section>')

# ---------------------------------------------------------------- kept from the original
more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (MR + '/polar-express', 'Monticello Railway Museum: The Polar Express Train Ride and FAQ'), (MR + '/events', 'Museum events'), (MR + '/calendar', 'Museum calendar'),
    (MR + '/schedule', 'Regular weekend schedules and fares'), (MR + '/events-1', 'Amenities and accessibility'), (MR + '/history', 'History of the museum'),
    (MR + '/railroad', 'Our railroad: the Terminal and Central Divisions'), (MR + '/locomotives', 'Locomotive roster'), (MR + '/passenger-equipment', 'Passenger equipment'),
    (MR + '/depots-and-facilities', 'Depots and facilities'), (EB, 'Lunch with Santa on the Train on Eventbrite (Make It Monticello)')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Facts come from the museum&rsquo;s website, its Polar Express FAQ and calendar, the Lunch with Santa listing on Eventbrite and, for a few history details, Wikipedia. First written October 19, 2026; Christmas trains, fares, hours and policies checked again December 8, 2026. Photos are the museum&rsquo;s own, from mrym.org.')

FAQ = [
 ('Is the Monticello Polar Express sold out for 2026?', 'Yes, and it is over. The 2026 Polar Express ran Fridays to Sundays from November 13 to December 6 and every seat sold. The museum keeps no wait list. Lunch with Santa on the Train, December 12 and 13 from the same Wabash Depot, still had tickets on December 8.'),
 ('When do Monticello Polar Express tickets go on sale?', 'In 2026 sales opened Saturday, September 12 at 8:00 am, online only. The museum says sales generally open on a summer weekend in daylight and announces the date on mrym.org and its Facebook page. Coach seats have sold out in under ten minutes in recent years.'),
 ('How much are Polar Express tickets in Monticello?', 'In 2026: Coach $48 and Special Coach $60 per rider age 2 and up (Special Coach adds a cocoa mug), Deluxe $340 per dining-car table of four, the Private Presidential Room $800 for up to 8 and the Private Observation Lounge $1,500 for up to 12.'),
 ('Where does the Monticello Polar Express leave from?', 'From the museum&rsquo;s Wabash Depot downtown at 200 E. Livingston St., Monticello, IL 61856, not from the main museum site on Iron Horse Place. Tickets are ready for pickup there from 3:30 pm on the day; arrive at least 30 minutes before your train.'),
 ('What is Lunch with Santa on the Train in Monticello?', 'A one-hour ride from the Wabash Depot on December 12 and 13, 2026, run by Make It Monticello with the Chamber of Commerce. Santa visits each child, and every rider gets lunch. Coach is $27, Coach Plus with a Subway turkey sandwich $37, a dining-car table for four $200 and the private car for up to 12 $750.'),
 ('Is there a Polar Express near Champaign, Bloomington or Decatur?', 'Yes, in Monticello, which sits on I-72 about 25 minutes from Champaign and Decatur and 50 minutes from Bloomington, and the one-hour evening trains (5:00, 6:30 and 8:00 pm in 2026) leave plenty of time to drive home afterward.'),
 ('Where is the Monticello Railway Museum?', 'At 992 Iron Horse Place, Monticello, Illinois 61856, off Interstate 72 at the Market Street exit (Exit 166), about 18 miles west of Champaign. Regular trains also board downtown at the Wabash Depot.'),
 ('What are the Monticello Railway Museum hours?', 'In 2026 the grounds and exhibits were open 10:30 am to 3:30 pm on Saturdays and Sundays from May 2 to October 4, when weekend trains ran. After that the museum opens only for events such as the Polar Express and Lunch with Santa. Its contact page still lists older hours, so check the calendar or call (217) 762-9011.'),
 ('How much is the Monticello train ride?', 'Regular 2026 weekend fares were $15 for adults, $12 for seniors 62 and up and $8 for children 2 to 12, round trip; under 2 rides free with an adult. A cab ride with the engineer costs $20 more than an adult fare. Event weekends can be priced differently.'),
 ('How long is the train ride at the Monticello Railway Museum?', 'About an hour for the seven-mile round trip, including a 10 to 15 minute stop at the Wabash Depot. You can lay over at either depot and ride a later train back. Weekend trains in 2026 left the museum site at 11:00, 12:30 and 2:00 and downtown at 11:30, 1:00 and 2:30.'),
 ('When does Southern 401 run?', 'One weekend a month in season. In 2026 it steamed May 30 and 31, June 27 and 28, July 18 and 19, August 15 and 16 for Tractors and Trains, September 19 and 20 for Railroad Days, and October 3 and 4. The 1907 Baldwin engine returned to service in 2010.'),
 ('What is Throttle Time?', 'A program where volunteers teach you to run a historic diesel locomotive and then let you take the throttle and pull a train. In 2026 it ran most Saturdays and Sundays from April 25 to October 10, booked through the museum calendar.'),
 ('Is the Monticello Railway Museum wheelchair accessible?', 'The train rides are, with wheelchair lifts at both the Nelson Crossing and Wabash depots and reserved parking for disabled placards. The caboose and the open-air car are not accessible. Email tickets@mrym.org to arrange help.'),
 ('Are there restrooms on the Monticello train?', 'No. Restrooms are at Nelson Crossing, the Wabash Depot and the Wabash Center, so go before you board. Dinner trains have limited restrooms aboard.'),
 ('Can dogs ride the train in Monticello?', 'No. Leashed pets are welcome on the grounds and in the exhibit barns but not on trains or in dining cars. Service animals may ride.'),
 ('How did the Monticello Railway Museum start?', 'In 1966 three Illinois Wesleyan students rode one of the last Burlington steam excursions, signed up 110 riders to protest its end and used the 50 cents each gave them, $55, to charter SPUR. When the protest failed they moved to Monticello at the Illinois Pioneer Heritage Center&rsquo;s invitation, became the Monticello &amp; Sangamon Valley Railway Historical Society in 1969 and the Monticello Railway Museum in 1982.'),
 ('What is the Wabash Depot?', 'The downtown station, built by the Wabash Railroad in 1899 after an earlier depot burned, moved to higher ground in 1904 and to its current site on May 29, 1987. The Monticello Depot Association restored it and merged into the museum in 1993. Every Christmas train boards there.'),
 ('Is the Monticello Railway Museum good for young kids?', 'Yes. The one-hour ride, the stop downtown and the walk-through caboose, mail car and sleeper suit young children, and kids under 2 ride free on the weekend train. Railroad Days in September is the busiest, most train-filled day of the year.'),
 ('How can I volunteer at the Monticello Railway Museum?', 'The museum is run entirely by volunteers and welcomes help on train crews, in the shops, the gift shop and exhibit cars, at events and with visitors. Ask any volunteer, email info@mrym.org or stop at the Nelson Crossing Depot.'),
 ('What train museums are near Monticello?', 'The nearest on this site are a drive: the Wabash Valley Railroaders Museum and the Terre Haute Children&rsquo;s Museum railway exhibits in Terre Haute, Indiana, about 73 to 74 miles; the Wheels O&rsquo; Time Museum in Dunlap, about 78 miles; and the Kankakee Railroad Museum, about 82 miles.'),
]
strip = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Monticello Railway Museum: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Christmas trains'), ('story', 'How SPUR began'), ('line', 'The two divisions and the Wabash Depot'), ('engines', 'Engines and exhibit cars'),
    ('trips', 'Weekend trains and fares'), ('year', 'Calendar and ticket alerts'), ('kids', 'Which ride for which child'), ('before', 'Before you go'),
    ('crew', 'Volunteering'), ('nearby', 'Nearby'), ('faq', 'Questions families ask')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
DESC = 'All-volunteer heritage railroad in Monticello, Illinois, founded in 1966, running vintage trains between the Nelson Crossing Depot and the 1899 Wabash Depot, with the Polar Express and Lunch with Santa trains each December.'
WAB = {"@type": "Place", "name": "Wabash Depot", "address": {"@type": "PostalAddress", "streetAddress": "200 E. Livingston St.", "addressLocality": "Monticello", "addressRegion": "IL", "postalCode": "61856", "addressCountry": "US"}}
NEL = {"@type": "Place", "name": "Nelson Crossing Depot", "address": {"@type": "PostalAddress", "streetAddress": "992 Iron Horse Place", "addressLocality": "Monticello", "addressRegion": "IL", "postalCode": "61856", "addressCountry": "US"}}
def trip(key, name, desc, offers, dur, place, url, avail=None):
    t = {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": place, "url": url}
    if offers:
        t["offers"] = [dict({"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url}, **({"availability": f"https://schema.org/{avail}"} if avail else {})) for n, p in offers]
    if dur: t['duration'] = dur
    return t
TT = [trip('lunch-santa', 'Lunch with Santa on the Train', 'One-hour train ride from the Wabash Depot with a visit from Santa and lunch for every rider, December 12 and 13, 2026, run by Make It Monticello.',
           [('Coach', 27), ('Coach Plus with Subway lunch', 37), ('Dining-car table for four', 200), ('Private car for up to 12', 750)], 'PT1H', WAB, EB, 'InStock'),
      trip('polar-express', 'The Polar Express Train Ride at Monticello', 'One-hour evening Polar Express train from the Wabash Depot, Fridays to Sundays, November 13 to December 6, 2026. Sold out for 2026.',
           [('Coach', 48), ('Special Coach', 60), ('Deluxe table for four', 340), ('Private Presidential Room, up to 8', 800), ('Private Observation Lounge, up to 12', 1500)], 'PT1H', WAB, MR + '/polar-express', 'SoldOut'),
      trip('weekend', 'Weekend vintage train ride', 'Seven-mile round trip between the Nelson Crossing Depot and the Wabash Depot, Saturdays and Sundays May to early October (2026 fares).',
           [('Adult', 15), ('Senior 62+', 12), ('Child 2 to 12', 8), ('Under 2 with an adult', 0), ('Cab ride, added to adult fare', 20)], 'PT1H', NEL, MR + '/schedule')]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = DESC
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:00:00-08:00'; n['description'] = DESC
    if 'Museum' in ts:
        n['description'] = DESC
        n['priceRange'] = '$8 to $60 per rider'
        n['telephone'] = '+1-217-762-9011'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "Weekend train season 2026", "dayOfWeek": ["https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "10:30", "closes": "15:30", "validFrom": "2026-05-02", "validThrough": "2026-10-04"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "Weekend train fares 2026", "value": "$15 adults, $12 seniors 62+, $8 children 2 to 12, under 2 free; cab ride $20 extra"},
            {"@type": "PropertyValue", "name": "Polar Express 2026", "value": "Coach $48, Special Coach $60, Deluxe table $340, Presidential Room $800, Observation Lounge $1,500; sold out"},
            {"@type": "PropertyValue", "name": "Lunch with Santa on the Train 2026", "value": "Coach $27, Coach Plus $37, dining table for four $200, private car $750; December 12 and 13"},
            {"@type": "PropertyValue", "name": "Founded", "value": "1966, as SPUR"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
assert any('FAQPage' in (x.get('@type') if isinstance(x.get('@type'), list) else [x.get('@type')]) for x in ld['@graph'])
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-mrx')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
EXTRA = ('<style id="amx-mrx-css">.rtt-post.rtt-post.amx-page figure.amx-ph{margin:22px 0!important;padding:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption span{display:block;font-size:12px}'
 '.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}'
 '.rtt-post.rtt-post.amx-page .amx-show span{display:block;font-size:15px;line-height:1.5;margin-top:6px}'
 '.rtt-post.rtt-post.amx-page #christmas .amx-trip__n span,.rtt-post.rtt-post.amx-page #trips .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 '.rtt-post.rtt-post.amx-page .amx-prof svg text{font-size:13px}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Monticello Railway Museum: Lunch with Santa, the Polar Express and weekend trains'),
             ('"arkansas-missouri"', '"monticello-railway"'), ('"amx-1"', '"amx-monticello-1"'), ('"ar-springdale"', '"il-monticello"'),
             ('"Arkansas & Missouri Railroad"', '"Monticello Railway Museum"'), ('"Springdale"', '"Monticello"'), ('"Arkansas"', '"Illinois"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + division + engines + dm + trips + year + kids + before + volunteer + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-illinois"><span aria-hidden="true">&larr;</span> All train museums in Illinois</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring pages', 'rtt-s1', 'look-inside', 'rtt-mp-rally'] if w in txt or (w.startswith('rtt') and w in NEW)])
