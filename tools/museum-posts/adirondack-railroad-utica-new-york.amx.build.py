import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
CUR = R('current.html'); ORIG = R('orig_raw.html')
SLUG = 'adirondack-railroad-utica-new-york'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
AFF = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH = lambda pk: f'https://fareharbor.com/embeds/book/adirondackrr/items/{pk}/?{AFF}'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
P = 'https://adirondackrr.com'
bk = lambda pk, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
X = {'polar': '/christmas-train-rides/new-york/polar-express-train-ride-utica',
     'return': '/christmas-train-rides/new-york/return-santa-to-the-north-pole-utica',
     'xmas': '/christmas-train-rides/new-york/adirondack-christmas-train-utica',
     'santa': '/christmas-train-rides/new-york/santa-train-thendara',
     'tupper': '/christmas-train-rides/new-york/tupper-lakes-adirondack-christmas-train'}
maps = lambda q: 'https://www.google.com/maps/search/?api=1&amp;query=' + q.replace(' ', '%20').replace(',', '%2C')

# ---------------------------------------------------------------- head kept from the Dec 8 page (crumb, meta, lede, highlights, glance, contact, been-here)
head = CUR[:CUR.index('</div>\n<link href="https://fonts.googleapis.com/css2?family=Fraunces')]
assert head.startswith('<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-' + SLUG + '"')

# ---------------------------------------------------------------- 1. Christmas
def xtrip(n, unit, h, k, body, act, cls='amx-trip amx-trip--xmas'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="amx-xmas-h"><h2 id="amx-xmas-h">Christmas trains out of Utica</h2>'
 '<p>Two holiday trains are still running this season, and both board inside Utica&rsquo;s Union Station. One is the big December night out; the other is a short, quiet ride for the days after Christmas, when the house is full and the kids need somewhere to go.</p>'
 '<ol class="amx-list" role="list">'
 + xtrip('2', 'hours', 'The Polar Express', 'Utica, December 10 to 13 and 17 to 21, 2026',
   '<p>The story begins before anyone boards. An opening scene plays in the station lobby at 4:30 and 7:00 p.m., plus 1:30 p.m. on select weekends, and the train leaves about half an hour after it starts. Heading north there is hot chocolate and a sugar cookie, the book is read aloud and the cars sing carols. At the North Pole Santa climbs on, visits every family and gives each child the first gift of Christmas, a silver bell. The ride is an hour to an hour and a half, so count on about two hours from the opening scene to the platform.</p>'
   '<p class="amx-trip__fare">Coach $47 adults, $39 kids 2 to 12. First Class $68 and $58 with a table for four, a ceramic mug per ticket and a bag per booking. Lounge Class $72 and $62 in the Overland Trail lounge car, mugs included. Under 2 ride free on a lap.</p>'
   '<p>Seats are assigned, and the railroad no longer seats separate reservations together, so put your whole group on one booking. On December 8 coach was gone on most 4:30 trains, while First Class and Lounge seats were still open on several nights.</p>',
   bk(371547, 'See Polar Express dates and seats', 'polar') + f'<a class="amx-link" href="{X["polar"]}">Our Polar Express guide</a>')
 + xtrip('1', 'hour', 'Return Santa to the North Pole', 'Utica, December 26 and 27, 2026, at 11 a.m. and 1:30 p.m.',
   '<p>After Christmas, Santa needs a lift home. Every child gets a contract to fill in and hand to him to help with next year, and he stops at each table along the way. Tables and booths seat four, so a family of three shares with another party.</p>'
   '<p class="amx-trip__fare">$28 adults 13 to 61, $26 seniors 62 and up, $23 military and first responders, $20 kids 3 to 12.</p>',
   bk(776061, 'Book Return Santa', 'return-santa') + f'<a class="amx-link" href="{X["return"]}">Our Return Santa guide</a>')
 + '</ol>'
 f'<p class="amx-note">Three more Christmas trains ran in late November and are finished for 2026: the all-day <a href="{X["xmas"]}">Adirondack Christmas Train</a> from Utica to Old Forge&rsquo;s Christmas on Main Street, with carriage rides, carillon bells and the tree lighting before the ride home; the <a href="{X["santa"]}">Santa Train</a> from Thendara to Otter Lake with Santa and Mrs. Claus; and <a href="{X["tupper"]}">Tupper Lake&rsquo;s Adirondack Christmas Train</a>, where woodland creatures lead riders to the Clauses and everyone leaves with a cookie and an ornament. Christmas fares and dates from the railroad&rsquo;s FareHarbor pages, checked December 8, 2026. Rally may earn a commission on FareHarbor bookings, at no cost to you. '
 + al('christmas-2027', 'Tell me when 2027 Christmas trains go on sale', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('1890', 'Dr. William Seward Webb, a physician who ran the Wagner Palace Car Company and was married to Lila Vanderbilt, wanted a quicker way to Nehasane, his hunting preserve deep in the woods, so he paid for a railroad himself. Work started the next year and took 18 months.'),
 ('1892', 'The line opened. From Remsen it climbs 1,135 feet to its high point at Big Moose Lake, 2,035 feet up, over 17 bridges. Freight went to the towns along the way, and the Webbs, Morgans, Vanderbilts, Whitneys and Roosevelts rode it to their Great Camps.'),
 ('1914', 'In May the New York Central opened its marble Union Station in Utica, long the place where Adirondack travelers changed trains. Webb&rsquo;s line became part of the Central&rsquo;s Adirondack Division.'),
 ('1965', 'The last scheduled passenger train from Utica to Lake Placid ran in April. Freight lasted until 1972, and New York State bought the line in 1975.'),
 ('1980', 'Trains ran from Utica to Lake Placid once more for the Winter Olympics. The operator&rsquo;s lease ended in February 1981, and the rails went quiet.'),
 ('1992', 'On July 4 a group of rail fans ran a four-mile excursion south from Thendara toward Minnehaha. More than 55,000 people rode that first season. In 1993 the whole line from Remsen to Lake Placid went on the National and State Registers of Historic Places.'),
 ('2000', 'Volunteers had rebuilt the track south to Snow Junction, where a freight line, the Mohawk, Adirondack &amp; Northern, carries the excursion trains the rest of the way into Union Station.'),
 ('2007', 'With no trains yet in sight, the community group Next Stop Tupper Lake built a replica of the old Tupper Lake depot so a station would be waiting.'),
 ('2022', 'In the society&rsquo;s 30th year, excursion trains reached Tupper Lake for the first time since 1980, and the railroad began calling its route the longest excursion scenic railroad east of the Mississippi.'),
]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="amx-story-h"><h2 id="amx-story-h">A private shortcut into the woods</h2>'
 '<p>In the 1800s the Erie Canal and the New York Central opened up the state, and the Adirondacks filled first with loggers, trappers and hunters, then with wealthy families building wilderness estates called Great Camps: Vanderbilt, Carnegie, J.P. Morgan and Collis P. Huntington among them. Roads through the mountains were slow and hard to build, so the railroad became the way in for people and supplies. This line began as one man&rsquo;s route to his own hunting grounds.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 '<p>Today the trains belong to the Adirondack Railway Preservation Society, a membership-based volunteer nonprofit that has grown the service step by step with the New York State Department of Transportation, from four miles near Old Forge to the run from the Mohawk Valley deep into the Adirondack Park. Its volunteers have given more than 400,000 hours, and in November 2026 the railroad said it had carried more than 1.8 million passengers since 1992. Volunteers also restored Thendara Station as a working piece of railroad history. Members can sit in on the monthly board meetings, and memberships, donations and gift cards all help keep the trains moving.</p>'
 '<p><b>Only here:</b> no other excursion line east of the Mississippi runs as far. From Utica to Tupper Lake the train goes through country no road reaches, which is the whole point of riding it.</p></section>')

# ---------------------------------------------------------------- 2b. Union Station and the stations (museum pattern)
dep = lambda h, sub, txt, addr: f'<div><h3>{h}</h3><p><b>{sub}</b> {txt}</p>' + (ext(maps(addr), 'Directions') if addr else '') + '</div>'
stations = ('<section class="rtt-mp-sec amx" id="stations" aria-labelledby="amx-st-h"><h2 id="amx-st-h">Union Station and the depots up the line</h2>'
 '<p>If you board in Utica, leave time for the station itself. The New York Central opened it in May 1914, the third depot on that spot, and its architects, Allen H. Stem and Alfred Fellheimer, also designed Grand Central Terminal. The hall is lined with marble. Local legend says eight of the columns came from the old Grand Central; the railroad points out that nobody has ever proved it.</p>'
 '<p>Two things children like to hear: the Mohawk River was moved to keep floods off the tracks, dug a new channel half a mile north between 1901 and 1907. And when Oneida County restored the building from 1978, heaters went in under the waiting room benches so people could stay warm without heating the whole enormous room. Amtrak stops here too, and the Adirondack Railroad gift shop is inside.</p>'
 '<div class="amx-depots">'
 + dep('Utica Union Station', '321 Main Street, Utica, NY 13501.', 'Boards the Polar Express, Return Santa, the Gateway trips, the High Peaks Limited and the evening trains. The railroad office at 330 Main Street, Suite 102, is not where you board. Several lots ring the station and fill on busy nights. December gift shop hours: Thursday and Friday 3 to 7:30 p.m., Saturday and Sunday 12:30 to 7:30 p.m.', '321 Main Street, Utica, NY 13501')
 + dep('Thendara Station', '2568 State Route 28, Thendara, NY 13472.', 'A mile south of Old Forge, in the depot volunteers restored. The one-hour Explorers, the Pumpkin Train and the Mountaineer start here. The shop sells souvenirs, toys, water and candy bars but no meals, and there is no ATM; cards work at the window. On the Gateway a shuttle runs into Old Forge for your whole layover; it has no wheelchair lift.', '2568 State Route 28, Thendara, NY 13472')
 + dep('Tupper Lake Station', '37 Depot Street, Tupper Lake, NY 12986.', 'The replica depot at the north end. The Mountaineer&rsquo;s shuttle stops at The Wild Center and Raquette River Brewing during the layover, and the railroad warns that schedules here can shift around station construction.', '37 Depot Street, Tupper Lake, NY 12986')
 + dep('Holland Patent', 'Halloween only.', 'The Family Halloween Train boards here, a short drive north of Utica, and rides to the old depot at Remsen. There is no wheelchair boarding at Holland Patent; if someone can manage a few steps, the crew can help at Remsen.', None)
 + '</div></section>')

# ---------------------------------------------------------------- 3. Booking: the other trips
prof = '''<figure class="amx-prof" aria-labelledby="amx-prof-c"><svg viewBox="0 0 720 230" role="img" aria-labelledby="amx-prof-t amx-prof-d"><title id="amx-prof-t">The Adirondack Railroad line, Utica to Tupper Lake</title><desc id="amx-prof-d">A side view of the line. From Utica in the Mohawk Valley the track climbs north through Holland Patent, Remsen and Otter Lake to Thendara near Old Forge, keeps climbing past Carter Station to its high point at Big Moose, 2,035 feet, then drops a little past Sabattis to Tupper Lake. The Gateway covers Utica to Thendara, the Adirondack Mountaineer covers Thendara to Tupper Lake, and the High Peaks Limited runs the whole line.</desc>
<defs><linearGradient id="amx-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f4a35" stop-opacity=".28"/><stop offset="1" stop-color="#2f4a35" stop-opacity="0"/></linearGradient></defs>
<path d="M30 180 C 90 176 130 160 170 142 S 260 104 300 96 S 360 82 380 78 S 450 56 480 44 S 560 60 600 70 L 690 80 L 690 196 L 30 196 Z" fill="url(#amx-g)"/>
<path d="M30 180 C 90 176 130 160 170 142 S 260 104 300 96 S 360 82 380 78 S 450 56 480 44 S 560 60 600 70 L 690 80" fill="none" stroke="#231c19" stroke-width="3"/>
<g class="amx-svg-dot"><circle cx="30" cy="180" r="7"/><circle cx="170" cy="142" r="5"/><circle cx="300" cy="96" r="5"/><circle cx="380" cy="78" r="7"/><circle cx="480" cy="44" r="5"/><circle cx="600" cy="70" r="5"/><circle cx="690" cy="80" r="7"/></g>
<g class="amx-svg-l"><text x="30" y="204" text-anchor="start">Utica</text><text x="170" y="166" text-anchor="middle">Remsen</text><text x="300" y="120" text-anchor="middle">Otter Lake</text><text x="380" y="102" text-anchor="middle">Thendara</text><text x="480" y="32" text-anchor="middle">Big Moose, 2,035 ft</text><text x="600" y="94" text-anchor="middle">Sabattis</text><text x="690" y="104" text-anchor="end">Tupper Lake</text></g>
<g class="amx-svg-trip"><path d="M30 222H380" stroke="#8c1005" stroke-width="6"/><text x="40" y="214">The Gateway</text><path d="M380 12H690" stroke="#c99a2e" stroke-width="6"/><text x="682" y="8" text-anchor="end">Adirondack Mountaineer</text></g></svg>
<figcaption id="amx-prof-c">A sketch, not to scale. The High Peaks Limited runs the whole line, Utica to Tupper Lake and back.</figcaption></figure>'''
TRIPS = [
 ('1', 'hour', 'otter', 'Otter Lake Explorer', '/thendara/otter-lake-explorer/', 'From Thendara, spring to fall', 'South over the Moose River and back, with nobody getting off. At Otter Lake the crew runs the engine around to the other end of the train, which is worth watching from the window; now and then they push the train home instead. 12:30 and 2:30 p.m. in foliage season.', '$22 adults, $15 kids 2 to 12. Wheelchair accessible.'),
 ('1', 'hour', 'bigmoose', 'Big Moose Explorer', '/the-big-moose-explorer/', 'From Thendara, spring to fall', 'North from Thendara toward the top of the line at Big Moose, then back the same way. A good second ride for families who liked the Otter Lake trip.', '$22 adults, $15 kids 2 to 12. Wheelchair accessible.'),
 ('1.5', 'hours', 'tupper-explorer', 'Tupper Lake Explorer', '/tupper-lake-explorer/', 'From Tupper Lake, summer and fall Sundays at noon and 2 p.m.', 'Over the Raquette River past Piercefield Flow and Mt. Arab to the wetland at Sabattis, then back to the depot.', '$22 adults, $15 kids 2 to 12. Wheelchair accessible.'),
 ('1.5', 'hours', 'pumpkin', 'Pumpkin Train', '/thendara/pumpkin-train/', 'From Thendara in October, several departures a day', 'To Carter Station and Wally&rsquo;s pumpkin patch, where you get off to pick. Every child in costume gets a free pumpkin.', '$20 adults, $15 kids. Not wheelchair accessible.'),
 ('1.5', 'hours', 'halloween', 'Family Halloween Train', '/utica/family-halloween-train/', 'From Holland Patent in October', 'A short ride to the Remsen depot for a pumpkin patch and a hay ride. Costumes encouraged, and kids in costume get a free pumpkin here too.', '$22 adults, $15 kids. Not wheelchair accessible.'),
 ('5.5', 'hours', 'fall-gateway', 'Fall Gateway', '/utica/the-fall-gateway/', 'From Utica in foliage season, Fridays at 10:30 a.m. and Sundays at 11:30 a.m.', 'Utica up to Thendara through the color and straight back, with no layover. It books up early.', '$55 adults, $40 kids in coach. First Class, Diamond Class and the Overland Trail lounge cost more.'),
 ('9', 'hours', 'gateway', 'The Gateway', '/utica/gateway/', 'From Utica in summer and fall, Thursdays at 9:30 a.m. and Saturdays at 8:30 a.m.', 'About two hours each way to Thendara, with 4.5 to 6 hours in Old Forge and a shuttle bus into town. Back in Utica around 6:30 or 6:45 p.m. Thursday trips run about 9 hours, Saturday trips about 10.', '$55 adults, $40 kids in coach; First Class about $80 and $65; Diamond Class $150 for adults.'),
 ('9.5', 'hours', 'mountaineer', 'Adirondack Mountaineer', '/adirondack-mountaineer/', 'From Thendara in summer and fall at 9 a.m.', 'North over the high point to Tupper Lake, arriving at 11, with 4 to 5 hours in town and a shuttle bus. The train leaves again at 4:30 and is back by 6:30 p.m.', '$55 adults, $40 kids in coach.'),
 ('11', 'hours', 'high-peaks', 'High Peaks Limited', '/utica/the-high-peaks-limited/', 'From Utica at 8:30 a.m. or Thendara at 11 a.m., summer and fall', 'The whole line in one day, Utica through Thendara to Tupper Lake, with about an hour in Tupper Lake before the ride back. Best for older kids who love a long ride.', '$80 adults, $65 kids from Utica; $55 and $40 from Thendara.'),
]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="amx-trips-h"><h2 id="amx-trips-h">Nine more ways to ride</h2>'
 '<p>Outside December the railroad runs everything from a one-hour ride over the Moose River to an eleven-hour day on the whole line. Pick your station first, Utica, Thendara or Tupper Lake, then pick by the youngest rider&rsquo;s patience.</p>' + prof
 + '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, f'<a href="{P}{pg}" target="_blank" rel="noopener">{name}{SR}</a>', k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>', al(key), 'amx-trip') for n, u, key, name, pg, k, body, fare in TRIPS)
 + '</ol><p class="amx-note">Fares and times are the railroad&rsquo;s own for the 2026 season, from each trip&rsquo;s page, checked December 8, 2026. Seniors 62 and up and military pay a few dollars less on most trips. That day only the two Christmas trains had dates on sale; nothing for 2027 was posted, so each button sends you one email from us when dates open.</p></section>')

# ---------------------------------------------------------------- 3b. Cars and seats
CARS = [
 ('Coach', 'Every trip', 'Standard seats in climate-controlled vintage coaches, the default on every ride.'),
 ('Caf&eacute; car', 'Long Utica trips', 'Snacks, lunch, and beer and wine for grown-ups. You may also bring food and drinks from home, but no alcohol.'),
 ('First Class', 'Table and car attendant', 'A table and your own attendant. On the Gateway it comes with a continental breakfast going north and hors d&rsquo;oeuvres coming home.'),
 ('Diamond Class dome', 'Upstairs under glass', 'The signature Dome car, with the widest view on the line of forest, lakes and rivers, or the lounge seats below. Not wheelchair accessible.'),
 ('Overland Trail lounge', '1950s lounge car', 'Its own bar and a barber shop built into the car. On the Fall Gateway, and as Lounge Class on the Polar Express.'),
 ('Open-air car', 'Summer, at the end of the train', 'Included with a train reservation. It is covered, the train runs in the rain, and you can feel the mountain air and hear the engine.'),
]
cars = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="amx-cars-h"><h2 id="amx-cars-h">Pick your car</h2>'
 '<p>The fleet is a mix of vintage coaches, caf&eacute; and table cars, an open-air car and a dome. Where you sit changes the trip more than which trip you pick.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n, c, d in CARS) + '</dl>'
 '<h3 class="amx-h3">What each Polar Express seat costs</h3>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">The Polar Express from Utica, fares by class, December 2026</caption><thead><tr><th scope="col">Class</th><th scope="col">Adults</th><th scope="col">Kids 2 to 12</th><th scope="col">What you get</th></tr></thead><tbody>'
 '<tr><th scope="row">Coach</th><td>$47</td><td>$39</td><td>Hot chocolate, a cookie and the silver bell</td></tr>'
 '<tr><th scope="row">First Class</th><td>$68</td><td>$58</td><td>A table for four, a ceramic mug per ticket, a bag per booking</td></tr>'
 '<tr><th scope="row">Lounge Class</th><td>$72</td><td>$62</td><td>Seats in the Overland Trail lounge car, mugs included</td></tr>'
 '</tbody></table></div><p>Children under 2 ride free on a lap. There are no group discounts on the Polar Express.</p></section>')

# ---------------------------------------------------------------- 3c. The year and the alert form
SEASONS = [('summer', 'Summer day trips: Gateway, Mountaineer, High Peaks Limited', True), ('fall', 'Fall foliage trains', True), ('explorers', 'One-hour Explorer rides', False), ('october', 'Pumpkin and Halloween trains', False), ('christmas-2027', 'Polar Express and Christmas 2027', False)]
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="amx-year-h"><h2 id="amx-year-h">The Adirondack Railroad year</h2>'
 '<p>The railroad posts each season a few months ahead. Fall is the busiest stretch, and foliage seats go first.</p>'
 '<ul class="amx-cal" role="list"><li><b>Spring to fall</b><span>The one-hour Otter Lake and Big Moose Explorers from Thendara</span></li><li><b>Summer</b><span>The Gateway, the Adirondack Mountaineer, the High Peaks Limited and the open-air car</span></li><li><b>Fall</b><span>Fall Gateway foliage trips, the Pumpkin Train and the Family Halloween Train</span></li><li><b>Evenings</b><span>The Beer and Wine Train series from Utica to Remsen, leaving at 6:30 p.m. in 2026, and the Tupper Lake Trivia Train at sunset past Mt. Arab and Horseshoe Lake</span></li><li><b>Family themes</b><span>A Princess and Superhero train</span></li><li><b>Christmas</b><span>The Adirondack Christmas Train, the Santa Train, Tupper Lake&rsquo;s Christmas train, the Polar Express and Return Santa</span></li></ul>'
 '<p><b>Charters.</b> You can hire a private car, the Dome car, a dining or table car, or the whole train for a birthday, anniversary, wedding, company outing or fundraiser; the open-air car can even be set up for music and dancing. Request one through the railroad&rsquo;s website.</p>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Hear first when 2027 tickets go on sale</h3><p>The Polar Express goes on sale April 1 at 12:01 a.m., and fall trips fill fast. Tick what you would ride and we will send one email when tickets open.</p>'
 '<fieldset><legend class="rtt-sr">Trips to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me the dates</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">One note from Rally Takes the Train when dates open; the railroad does not send it. Leave whenever you like. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before you go
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="amx-kids-h"><h2 id="amx-kids-h">Which trip for which kid</h2>'
 '<ul class="amx-age" role="list"><li><b>Under 5</b><span>A one-hour Explorer from Thendara, the Pumpkin Train in October or Return Santa after Christmas. Short enough to end before anyone is done.</span></li><li><b>5 to 9</b><span>The Polar Express in December, or the Fall Gateway for a half day of color without a long layover.</span></li><li><b>10 and up</b><span>The Gateway with an afternoon in Old Forge, or the High Peaks Limited for the whole line and the dome car.</span></li></ul>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Costumes pay off in October.</b> Kids in costume get a free pumpkin on both fall trains.</li>'
 '<li><b>Pajamas are normal at Christmas.</b> The railroad says most kids and plenty of parents wear them on the Polar Express.</li>'
 '<li><b>Use the station restroom first.</b> Train restrooms are small and not wheelchair accessible, and on the Polar Express they are for emergencies. Every station has an accessible one.</li>'
 '<li><b>Watch for animals.</b> Deer are often near the tracks, bears get busier late in October, and geese pass over in fall.</li>'
 '<li><b>It is a slow train.</b> It averages 30 to 40 miles an hour, about right for spotting things out the window.</li>'
 '<li><b>Pack a small cooler</b> for the long days if you like; there is also a caf&eacute; car.</li>'
 '<li><b>Leave the dog at home.</b> Only trained service dogs ride.</li></ul></section>')
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="amx-before-h"><h2 id="amx-before-h">Know before you go</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Buy ahead.</b> Tickets are sold on FareHarbor or by phone at 1-800-819-2291, and walk-up seats are scarce in fall and winter. The station takes cash and cards, not checks.</li>'
 '<li><b>Pick up tickets at the window.</b> It opens an hour before departure, or 90 minutes before the Polar Express. Your confirmation email is not your ticket, and the person who booked needs ID.</li>'
 '<li><b>Arrive early.</b> 30 minutes in summer, an hour in fall and winter, and more if you are loading bikes, kayaks, canoes or camping gear, all of which can ride along with backpacks and heavy luggage.</li>'
 '<li><b>Cancel 7 or more days out</b> for a refund less a 10% fee; inside 7 days the fee is 30%, and online processing fees are not returned. Or take a full-value ride credit good for a year. No-shows lose the fare.</li>'
 '<li><b>Staying over in Old Forge?</b> Call (315) 724-0700 to book two one-way trips; one-way fares work to and from every station. The railroad suggests the Water&rsquo;s Edge Hotel or the Old Forge Camping Resort, and its partners offer hiking, biking and paddling in remote parts of the park.</li>'
 '<li><b>Groups of 25 or more</b> get discounted pricing on most excursions; book through (315) 724-0700.</li>'
 '<li><b>Using a wheelchair?</b> Choose &ldquo;A member of my party is in a wheelchair&rdquo; when booking so the crew boards you early. Standard chairs fit doors up to 26 inches; large scooters do not fit the aisles.</li>'
 '<li><b>No smoking</b> anywhere on the railcars.</li></ul></section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', CUR).group(0)
RALLY_ART = 'https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791839257/Rally_Takes_The_Train_Page_13.png'
share = (f'<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{RALLY_ART}" alt="" width="800" height="600" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Planning this trip with someone?</h2><p>Send them the Christmas dates, the nine other trips and the station tips in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

# ---------------------------------------------------------------- restored from the original page (RULE ONE)
fb0 = ORIG.index('<!-- /rtt-post: flip book sits outside the article styles -->'); fb1 = ORIG.index('<div class="rtt-post rtt-mu-page rtt-mp">', fb0)
flip = ORIG[fb0:fb1].rstrip() + '\n'
r0 = ORIG.index('<section class="rtt-mp-sec rtt-mp-rally'); r1 = ORIG.index('<details class="rtt-post__box rtt-mu-src">', r0)
rally = ORIG[r0:r1]   # Bring Rally along, coloring pages, book, more for train families, claim box
assert 'rtt-mp-claim' in rally and 'coloring' in rally and 'rtt-route-more' in rally
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]

# ---------------------------------------------------------------- sources and FAQ
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', CUR).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    ('https://www.facebook.com/AdirondackRR', 'Adirondack Railroad on Facebook'), ('https://www.instagram.com/adirondack_railroad', 'Adirondack Railroad on Instagram')]) + '</ul>', 1)
FAQ = re.findall(r'<details id="faq-\d+"><summary>(.*?)</summary><p>(.*?)</p></details>', CUR)
assert len(FAQ) == 10
FAQ.append(('When does the Polar Express run in Utica?', 'In 2026 it runs December 10 to 13 and 17 to 21 from Union Station, with the opening scene at 4:30 and 7:00 p.m. and a 1:30 p.m. show on select weekends. Plan on about two hours in all. Tickets for the next season go on sale April 1 at 12:01 a.m.'))
FAQ.append(('Can you rent the Adirondack Railroad for a party?', 'Yes. The railroad charters a private car, the Dome car, a dining or table car, or the whole train for birthdays, anniversaries, weddings, company events and fundraisers, and the open-air car can be set up for dancing. Ask through adirondackrr.com.'))
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = f'<h2 id="faq">Adirondack Railroad: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Christmas trains this year'), ('story', 'The story of the line'), ('stations', 'Union Station and the depots'), ('trips', 'Nine more ways to ride'),
    ('cars', 'Pick your car and Polar Express fares'), ('year', 'The year, charters and ticket alerts'), ('kids', 'Which trip for which kid'), ('before', 'Know before you go'),
    ('nearby', 'Nearby train museums'), ('rtt-look-inside', 'Look inside the book'), ('faq', 'Questions families ask')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data (from the Dec 8 page, refreshed)
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', CUR).group(1))
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts: n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", ".amx-tbl"]}
    if 'BlogPosting' in ts: n['dateModified'] = '2026-12-08'
    if 'Organization' in ts and n.get('@id', '').endswith('#operator'):
        n['description'] = "Volunteer nonprofit that runs the Adirondack Railroad excursion trains between Utica, Thendara and Tupper Lake, New York, in partnership with the New York State Department of Transportation."
    if 'Museum' in ts:
        ap = n.setdefault('additionalProperty', [])
        ap.append({"@type": "PropertyValue", "name": "Charters", "value": "Private car, Dome car, dining or table car, or the whole train, for birthdays, anniversaries, weddings, corporate events and fundraisers"})
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
JS = R('amsrc/amx.js')
NAMES = {k: l for k, l, _ in SEASONS}
NAMES.update({key: name for _, _, key, name, *_ in TRIPS})
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Adirondack Railroad: Polar Express in Utica and train rides to Old Forge and Tupper Lake'),
             ('"arkansas-missouri"', '"adirondack-railroad"'), ('"amx-1"', '"amx-adk-1"'), ('"ar-springdale"', '"ny-utica"'),
             ('"Arkansas & Missouri Railroad"', '"Adirondack Railroad"'), ('"Springdale"', '"Utica"'), ('"Arkansas"', '"New York"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

FONT_F = '<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&amp;family=Nunito:wght@400;600;700&amp;display=swap" rel="stylesheet">'
MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + '</div>\n' + FONT_F + '\n' + MAIN + toc + xmas + story + stations + trips + cars + year + kids + before + near + share + '</div>\n'
       + flip + MAIN + rally + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-new-york">Back to train museums in New York</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + JS)
open(os.path.join(D, 'new.html'), 'w').write(NEW)
open(os.path.join(D, 'faq.json'), 'w').write(json.dumps(FAQ))
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - '] if w in txt])
