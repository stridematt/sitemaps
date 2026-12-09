import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'kentucky-railway-museum-new-haven'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
AFF = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH = lambda pk, cal=False: f'https://fareharbor.com/embeds/book/kyrail/items/{pk}/' + ('calendar/' if cal else '') + f'?{AFF}'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
K = 'https://kyrail.org'
bk = lambda pk, label, k, cal=False, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{FH(pk, cal)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
X = {'day': '/christmas-train-rides/kentucky/santa-claus-express-new-haven',
     'eve': '/christmas-train-rides/kentucky/north-pole-express-new-haven',
     'brunch': '/christmas-train-rides/kentucky/brunch-with-santa-new-haven'}
CDN = 'https://cdn.filestackcontent.com/'
def fig(pid, w, h, alt, cap):
    return f'<figure class="amx-ph"><img src="{CDN}{pid}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async"><figcaption>{cap} Photo: Kentucky Railway Museum.</figcaption></figure>'

# ---------------------------------------------------------------- head: crumb, meta, lede, badges, passport row (A&M order)
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="KY">\n' + crumb
 + '<p class="rtt-post__meta"><span>New Haven, Kentucky &middot; Updated December 8, 2026 &middot; 14 min read</span></p>'
 + '<p class="rtt-post__lede">In 1990 a group of Louisville rail volunteers did something few museums ever manage: they bought seventeen miles of the old L&amp;N Lebanon Branch and started running their own trains on it, out of a brick depot on Main Street in New Haven.</p>'
 + '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad with a museum</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">Santa trains in December; museum open Tuesday to Sunday</span></p>'
 + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
def xtrip(n, unit, h, k, body, act, cls='amx-trip amx-trip--xmas'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
xmas = ('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="christmas" aria-labelledby="amx-xmas-h"><h2 id="amx-xmas-h">Santa on the Lebanon Branch</h2>'
 '<p>The museum runs three different Santa outings on the same December weekends, all leaving the New Haven depot. Two are 90-minute train rides, one by daylight and one after dark, and the third is a Sunday brunch reached by train. The two rides had every remaining departure full on FareHarbor when we looked on December 8; the brunch still had seats on both Sundays.</p>'
 + fig('7tRXpBXRGC1FBKD447z9', 1727, 908, 'A conductor punches a little girl&rsquo;s ticket aboard the North Pole Express while her mother holds her', 'Tickets punched on the North Pole Express.')
 + '<ol class="amx-list" role="list">'
 + xtrip('1.5', 'hours', 'Santa Claus Express', 'Daytime, December 5, 6, 12, 13, 19 and 20, 2026; 11:30 a.m. and 2:30 p.m., with only the 2:30 train on December 13 and 20',
   '<p>Santa is already aboard when you leave. He works his way down the coaches visiting every child while the train runs out through the Rolling Fork River valley with holiday music playing, so bring the Christmas list and the camera. Pajamas are welcome for the whole family. Come an hour early: a cookie and hot chocolate wait at Claus&rsquo;s Kitchen, along with small activities for the kids, and nothing but bottled water is allowed on the train.</p>'
   '<p class="amx-trip__fare">$28 for adults and for children 2 to 12, free under 2. Premium Seating, with roomier seats and fewer riders per car, is a separate $33 ticket.</p>'
   '<p>Every December 12 to 20 departure, regular and Premium, showed as unavailable on December 8. Cancellations sometimes free up seats, so the calendar is worth a look the week you go.</p>',
   bk(129258, 'Check the Santa Claus Express calendar', 'santa-express', True) + f'<a class="amx-link" href="{X["day"]}">Our Santa Claus Express guide</a>')
 + xtrip('6', 'nights', 'North Pole Express', 'Evenings, the same six December dates, one 5:30 p.m. train each night',
   '<p>This time Santa is not on board when you pull out. The train rolls to the North Pole to collect him, and he rides back to New Haven with everyone. Back at the station families come into the depot for a visit and a photo with him. The museum encourages pajamas, and the cookie and cocoa stop here is the Claus&rsquo;s Kitchen Caboose, before you board.</p>'
   '<p class="amx-trip__fare">$28 for everyone 2 and up, free under 2; Premium Seating $33.</p>',
   bk(129262, 'Check North Pole Express dates', 'north-pole-express', True) + f'<a class="amx-link" href="{X["eve"]}">Our North Pole Express guide</a>')
 + xtrip('2.75', 'hours', 'Brunch with Santa', 'Sundays, December 13 and 20, 2026, train leaves 9:45 a.m.',
   '<p>A 30-minute train runs west to Gethsemane, where a shuttle takes everyone to The Legacy at Log Still for a buffet, children&rsquo;s crafts and a meet and greet with Santa from 10:30 to 11:45. The return train leaves at noon and is back in New Haven at 12:30. The menu lists fruit, breakfast breads, scrambled eggs, bacon, sausage, hashbrown casserole, biscuits and gravy, waffles, cookies, brownies, hot chocolate, milk and orange juice, with adult drinks for sale.</p>'
   '<p class="amx-trip__fare">$73 adults, $58 children 2 and up. Reservations required. Not wheelchair accessible; the museum points wheelchair users to the two Santa trains instead.</p>',
   bk(439788, 'Book Brunch with Santa', 'brunch-santa') + f'<a class="amx-link" href="{X["brunch"]}">Our Brunch with Santa guide</a>')
 + '</ol>'
 '<p class="amx-note">Schools book their own Santa field trips on weekdays, December 1 to 4, 8 to 11 and 15 to 18, by phone. Dates, times and fares from kyrail.org and the museum&rsquo;s FareHarbor listings, checked December 8, 2026. The museum&rsquo;s Christmas tickets carry their own rule: cancel by October 31 for a full refund. When you book through our FareHarbor buttons, Rally may receive a small commission; the price is the same. '
 + al('christmas-2027', 'Email me when the 2027 Santa trains open', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('1948', 'A handful of Louisville rail enthusiasts form a local chapter of the National Railway Historical Society. In the early 1950s they ask the Louisville and Nashville Railroad for a steam locomotive to build a museum around.'),
 ('1954', 'The museum is chartered. With L&amp;N 4-6-2 No. 152 donated, it leases six acres on River Road in Louisville and opens to the public on Memorial Day 1958. Over 100,000 people come by the early 1960s and more than 200,000 in its first ten years.'),
 ('1985', 'River Road flooded and the collection needed room, so the museum had moved to 40 leased acres near Ormsby Village on LaGrange Road. There volunteers spent thirteen years restoring No. 152 in an outdoor shop, helped by grants from the Brown Foundation and the National Park Service. In September 1985 it moved under its own power after thirty years of retirement.'),
 ('1990', 'Jefferson County would not renew the Ormsby lease past 1993, so the museum went looking for land it could own. CSX was weighing abandonment of the Lebanon Branch, and with the Bingham Foundation and a state economic development grant the museum bought seventeen miles of it, from just east of Boston to New Hope, at about $30,000 a mile. Two New Haven brothers, Lewis and Chester Simms, gave six acres and a building. The new home opened July 4, 1990.'),
 ('1995', 'A 5,000 square foot museum building, a replica of the original brick L&amp;N depot at New Haven, opens that summer.'),
 ('Today', 'More than 40,000 visitors a year, many of them students on field trips. The museum is a 501(c)(3) nonprofit and leans on volunteers for shop work, engineers, conductors, car hosts and special events.'),
]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="amx-story-h"><h2 id="amx-story-h">Three homes and a railroad bought by the mile</h2>'
 '<p>The track under your coach is old even by Kentucky standards. The first rails on the Lebanon Branch went down in 1855, making it the oldest stretch of the whole Louisville &amp; Nashville system, and during the Civil War Confederate raiders under John Hunt Morgan went after it. The museum that runs trains on it today moved twice before it found a home it could not be asked to leave.</p>'
 + fig('khvMaQvRStWTdUkhudL4', 959, 959, 'A black diesel pulls the museum&rsquo;s passenger coaches through a grassy field with the New Haven water tower behind', 'An excursion leaving New Haven, water tower in the background.')
 + '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 '<p>Owning the line turned out to be the smart call. Most big freight railroads have cut back or ended main line excursions, and a museum with its own track does not need anyone&rsquo;s permission to run a Saturday train. The engine that started it all, L&amp;N 152, is now out of service again and needs boiler and running gear work; the volunteer Crew 152 posts progress on Facebook, and donations can go to a fund just for it.</p>'
 '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A museum that owns its own main line</h2><p>Few museums run over track they paid for themselves. This one owns seventeen miles of the 1850s Lebanon Branch, and it keeps Kentucky&rsquo;s official state steam locomotive, L&amp;N 152.</p></aside>')

# ---------------------------------------------------------------- 2b. The museum
DM = [('L&amp;N No. 152', 'A 4-6-2 Pacific built by Rogers Locomotive Works in 1905, named the official steam locomotive of Kentucky by the legislature and listed on the National Register. Currently out of service.'),
      ('L&amp;N Combine No. 665', 'A rare wood and steel combine from the Jim Crow era with separate sections for Black and white passengers. In the 1960s it toured behind the Civil War locomotive The General.'),
      ('The 40-et-8 boxcar', 'Built in Lyons, France, for the Paris to Lyon to Mediterranean line, it carried 40 soldiers or 8 horses in both world wars. In 1949 France sent one, full of thank-you gifts, to every state; this one came to the museum in 1958, and Nelson County Technical Vocational School students in Bardstown restored it between 1997 and 2001.'),
      ('Mt. Broderick', 'A Pullman lounge, observation and sleeping car with polished brass and pull-out beds, sold to the museum by the Pullman Company in 1958.'),
      ('The Cardinal', 'A red Frankfort and Cincinnati Model 55 gas rail car that once worked the &ldquo;Whiskey Route&rdquo; between Frankfort and Paris, Kentucky.'),
      ('Monon No. 32', 'A diesel in black and gold to match Purdue University, on display here since 1972.')]
museum = ('<section class="rtt-mp-sec amx" id="museum" aria-labelledby="amx-mus-h"><h2 id="amx-mus-h">Inside the brick depot and out in the yard</h2>'
 '<p>The depot on South Main Street is a replica of the L&amp;N station that once stood in town. Inside is the exhibit hall with artifacts and memorabilia, play tables and a locomotive simulator, and a large HO model railroad in glass-covered dioramas that cover about 3,000 square feet, with a German village and carnival among the scenes. Outdoor displays and historic cars sit around the yard where you can view them from outside.</p>'
 '<p>Museum admission is $7 for adults and $3 for children 2 to 12, free under 2, and it is included when you buy a train ticket. The Whistle Stop Shop, the museum gift shop, sells L&amp;N, CSX, C&amp;O and KRM logo goods, books, toys, Kentucky-made gifts and e-gift cards, and every sale helps the nonprofit.</p>'
 + fig('sFsyx0PYTSTKWnf92riw', 2560, 1920, 'A volunteer guide talks to visitors beside the French 40-et-8 boxcar with its provincial crests', 'A guided tour at the 40-et-8 boxcar.')
 + '</section><aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Kentucky Railway Museum"><div class="rtt-mp-dm"><p class="rtt-mu-k">Don&rsquo;t miss</p><ol class="rtt-mp-dm__list" role="list">'
 + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in DM) + '</ol></div></aside>')

# ---------------------------------------------------------------- 3. Other rides
line = '''<figure class="amx-prof" aria-labelledby="amx-prof-c"><svg viewBox="0 0 720 200" role="img" aria-labelledby="amx-prof-t amx-prof-d"><title id="amx-prof-t">The museum's stretch of the Lebanon Branch</title><desc id="amx-prof-d">A strip sketch of the line the museum owns. From the New Haven depot, trains run west about 3 miles to Gethsemane and about 11 miles to Boston, along the Rolling Fork River. East of New Haven the museum's track continues to New Hope.</desc>
<path d="M30 128 C 120 124 180 112 250 116 S 380 132 450 122 S 600 96 690 100" fill="none" stroke="#231c19" stroke-width="4"/>
<path d="M30 150 C 130 146 200 138 270 140 S 400 156 470 146" fill="none" stroke="#1f3326" stroke-width="2" stroke-dasharray="6 6" opacity=".6"/>
<g class="amx-svg-dot"><circle cx="30" cy="128" r="7"/><circle cx="330" cy="125" r="5"/><circle cx="500" cy="116" r="8"/><circle cx="690" cy="100" r="6"/></g>
<g class="amx-svg-l"><text x="30" y="108" text-anchor="start">Boston</text><text x="330" y="105" text-anchor="middle">Gethsemane</text><text x="500" y="92" text-anchor="middle">New Haven depot</text><text x="690" y="80" text-anchor="end">New Hope</text><text x="250" y="172" text-anchor="middle">Rolling Fork River</text></g>
<g class="amx-svg-trip"><path d="M30 34H500" stroke="#8c1005" stroke-width="6"/><text x="38" y="26">To Boston and back, about 1.5 hours</text><path d="M330 56H500" stroke="#c99a2e" stroke-width="6"/><text x="338" y="50">Gethsemane, 45 min</text></g></svg>
<figcaption id="amx-prof-c">A sketch, not to scale. The Boston trip is a 22-mile round trip; Gethsemane is about three miles out.</figcaption></figure>'''
TRIPS = [
 ('1.5', 'hours', 'boston', 'Train Ride to Boston', 518032, 'The regular excursion, April to mid-December; in 2026 it left Saturdays at 2 p.m.', 'West along the Rolling Fork River valley to Boston and back, about 22 miles on vintage coaches. Kids get crossings to watch and a conductor who chats as he walks through.', 'Adults $19 to $22, seniors and military adults $19.80, children $17, military children $15.30.'),
 ('45', 'min', 'gethsemane', 'Train Ride to Gethsemane', 517402, 'Weekday and weekend dates', 'The short run to Gethsemane past the Log Still Distillery campus. The museum&rsquo;s FAQ times it at 45 minutes; a good first ride for toddlers.', 'Adults $19, seniors and military adults $17.10, children $14, military children $12.60.'),
 ('1.5', 'hours', 'cab', 'Locomotive Cab Ride', 129321, 'On regular excursions, one rider at a time', 'Ride the whole round trip in the cab with the engineer and crew. Riders must be 13 or older, climb the locomotive steps, walk the outside walkway and wear closed-toe shoes. Ear protection is offered for the air horn. Not wheelchair accessible.', '$75 round trip.'),
 ('48', 'hrs ahead', 'tour', 'Behind the Scenes Guided Tour', 144297, 'Book at least 48 hours ahead', 'A volunteer docent takes you through the working shop and to a 1911 turntable, places self-guided visitors cannot go. Closed-toe shoes recommended.', 'Price shown at booking.'),
 ('1.5', 'hours', 'throttle', 'Throttle Time', 518002, 'Sundays, by reservation only', 'Learn a vintage diesel from a museum engineer, then run it on the main line under supervision. Age 18 and up; arrive 15 minutes early. All sales final.', '$250.'),
 ('6', 'miles', 'freight', 'The Great Freight Experience', 529476, 'By reservation', 'Hand signals, throwing switches and air tests, then you run a 1,500 horsepower locomotive with freight cars and a caboose to Gethsemane and back, switching the engine around for the return.', 'Price shown at booking.'),
]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="amx-trips-h"><h2 id="amx-trips-h">The rest of the year on the rails</h2>'
 '<p>Outside December there are two everyday rides and a set of hands-on programs for older kids and grown-ups. No 2027 dates were posted on December 8, so each card has a button that sends you one email from us when they are.</p>' + line
 + '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, f'<a href="{FH(pk, True)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{name}{SR}</a>', k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>', al(key), 'amx-trip') for n, u, key, name, pk, k, body, fare in TRIPS)
 + '</ol><p class="amx-note">Fares from the museum&rsquo;s FareHarbor listings and kyrail.org, checked December 8, 2026. Senior and military discounts apply on the regular rides. The old caboose rides ($25 in October 2026) and the Outlaw Express train robbery, now listed from $27, run on posted dates.</p></section>')

# ---------------------------------------------------------------- 3b. Coaches and fares
CARS = [('Coach 845', 'Southern, Pullman Standard 1950', '52 seats and two lounges; came from the Western Maryland Scenic Railroad in 2008.'),
        ('C&amp;O 1616', 'Pullman Standard 1950', '66 seats; from the New York, Susquehanna &amp; Western in 2008. Boarding takes steps.'),
        ('Coach 1105', 'The accessible coach', 'One space where a wheelchair locks in place; book the wheelchair ticket to use it. The museum has one accessible coach, for chairs up to 26 inches wide.'),
        ('Coach 884', 'MKT &ldquo;Katy&rdquo; 1930', 'Later Hartwell Railroad 911 and New Georgia 1101; bought in 1994. 42 seats with central heat and air.'),
        ('Alta Lake', 'British Columbia Railway diner, 1949', '48 seats, acquired in 2007 from the Main &amp; Eastern.'),
        ('L&amp;N 2554 and 2572', 'Ex-Clinchfield, 1925 and 1927', 'Donated in 1979. Volunteers renovated 2554 in 1995 for the TV documentary &ldquo;The Beauty Of The Southland&rdquo;; 2572 was restored in 1998.')]
cars = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="amx-cars-h"><h2 id="amx-cars-h">Pick your coach</h2>'
 '<p>The museum owns over 100 pieces of rolling stock, from flat cars, cranes, reefers, box cars, hoppers and Railway Post Office cars to coaches and cabooses, with four steam and twelve diesel locomotives. All the passenger cars are heated in winter and air-conditioned in summer. These are the ones you are likely to ride; ask the museum for the full roster.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n, c, d in CARS) + '</dl>'
 '<h3 class="amx-h3">Fares at a glance</h3>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Kentucky Railway Museum fares, checked December 8, 2026</caption><thead><tr><th scope="col">Ride</th><th scope="col">Adults</th><th scope="col">Kids 2 to 12</th><th scope="col">Seniors</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Santa Claus Express</th><td>$28</td><td>$28</td><td>$28</td><td>Premium Seating $33; under 2 free</td></tr>'
 '<tr><th scope="row">North Pole Express</th><td>$28</td><td>$28</td><td>$28</td><td>Premium Seating $33; under 2 free</td></tr>'
 '<tr><th scope="row">Brunch with Santa</th><td>$73</td><td>$58</td><td>$73</td><td>Child price is for 2 and up</td></tr>'
 '<tr><th scope="row">Train Ride to Boston</th><td>$22</td><td>$17</td><td>$19.80</td><td>Adults from $19 on some dates; military discounts too</td></tr>'
 '<tr><th scope="row">Gethsemane ride</th><td>$19</td><td>$14</td><td>$17.10</td><td>Military adults $17.10, military kids $12.60</td></tr>'
 '<tr><th scope="row">Museum only</th><td>$7</td><td>$3</td><td>$7</td><td>Included with any train ticket</td></tr>'
 '</tbody></table></div><p>Children under 2 ride free on every train listed here. Field trips are $10 per student and $12 per chaperone or teacher, with up to two teachers per class and the bus driver free.</p></section>')

# ---------------------------------------------------------------- 3c. The year and alerts
SEASONS = [('boston', 'Saturday rides to Boston', True), ('spring', 'Easter Eggspress and Spring Break Express', False), ('october', 'Trick and Track Express and the fall trains', False), ('adult', 'Wine, trivia and lunch trains (13+ or 21+)', False), ('christmas-2027', 'Santa trains and Brunch with Santa 2027', True)]
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="amx-year-h"><h2 id="amx-year-h">A year in New Haven</h2>'
 '<p>Trains run from April to mid-December, with the schedule changing through the year. This is how 2026 went, as the museum posted it.</p>'
 '<ul class="amx-cal" role="list"><li><b>Spring</b><span>The Easter Eggspress, a Spring Break Express and the Annual Train Show and Sale (April 11 in 2026)</span></li>'
 '<li><b>Summer</b><span>Saturday rides to Boston, the Outlaw Express with its train robbery, Tea on the Rails and the luncheon train for ages 13 and up</span></li>'
 '<li><b>October</b><span>Fall Break Express; the Car, Truck, Bike and Tractor Show (October 17); a caboose ride (October 18); Whistles, Witches and Wine, a 21 and over costume train with tastings, food and music for $53 (October 23 and 24); and Trick and Track Express, a costume ride the museum promises is fun, not scary, with a candy bag for each child, from $17 (October 24 and 31, check in by 1:15, boarding 1:45 for the 2 p.m. train)</span></li>'
 '<li><b>November</b><span>Trivia on the Rails ($38, November 7) and the Uncorked Express wine and cheese train ($65, November 14), with wine, chocolates, cheese and a charcuterie box</span></li>'
 '<li><b>December</b><span>Santa Claus Express, North Pole Express, Brunch with Santa and Santa field trips</span></li></ul>'
 '<p><b>Birthdays and groups.</b> Families do celebrate here, from a little boy&rsquo;s first train trip to a 90th birthday on the lunch train. There is a private party room and private tours; call 1-800-272-0152 to book.</p>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Get one email when 2027 tickets open</h3><p>Holiday and specialty trains need reservations and the Santa trains sell out, so knowing early matters. Pick what you would ride.</p>'
 '<fieldset><legend class="rtt-sr">Rides to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me when</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not the museum, once the dates you picked are bookable. Unsubscribe any time. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids and before you go
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="amx-kids-h"><h2 id="amx-kids-h">Matching the ride to the rider</h2>'
 '<ul class="amx-age" role="list"><li><b>Under 4</b><span>The 45-minute Gethsemane ride, the model railroad in the depot, or the daytime Santa Claus Express with Santa already on board.</span></li><li><b>4 to 9</b><span>The 90-minute ride to Boston, the North Pole Express in pajamas, or Trick and Track Express in costume.</span></li><li><b>13 and up</b><span>A locomotive cab ride, a behind the scenes tour of the shop and turntable, and at 18, Throttle Time.</span></li></ul>'
 '<ul class="amx-dos" role="list">'
 '<li><b>There is no restroom on the train.</b> Stop in the depot before you board, especially on the 90-minute rides.</li>'
 '<li><b>The crew makes the day.</b> Reviewers write about grandchildren of 2 and 5 loving the Saturday ride, a three-year-old made to feel like the guest of honor on the North Pole trip, and Conductor Rick turning one boy&rsquo;s birthday into his dream ride.</li>'
 '<li><b>Climb into a caboose.</b> Preteens on guided tours say that was the highlight.</li>'
 '<li><b>Leave snacks for the platform</b> on the Santa trains; only bottled water goes aboard.</li>'
 '<li><b>The horn is loud.</b> Sound-sensitive kids may want ear protection, which the crew offers to cab riders.</li></ul></section>')
panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>'), (panel.count('<div'), panel.count('</div>'))
HL = re.search(r'<ul class="rtt-mp-hl" role="list">[\s\S]*?</ul>', ORIG).group(0)
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('Museum Tuesday to Friday 9 or 10 am to 4:30 pm', 'Museum Tuesday to Friday 9 am to 4:30 pm'),
             ('Train rides from $14 and up; specialty trains priced separately', 'Museum $7 adults, $3 children 2 to 12, free with a train ticket; train rides from $14 for children; specialty trains priced separately'),
             ('Train Ride to Boston (about 1.5 hours, from $17), Saturday 2 pm departures; Gethsemane excursions, caboose rides and themed trains on posted dates', 'Train Ride to Boston (about 1.5 hours, from $17), Saturday 2 pm departures in 2026; Gethsemane rides (45 minutes), cab rides, caboose rides and themed trains on posted dates, April to mid-December'),
             ('Trick and Track Express, Whistles, Witches and Wine, Christmas Train,', 'Santa Claus Express, North Pole Express, Brunch with Santa, Trick and Track Express, Whistles, Witches and Wine,'),
             ('checked October 19, 2026. Confirm before you go.</p>', 'checked December 8, 2026. Confirm before you go.</p>' + HL)]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="amx-before-h"><h2 id="amx-before-h">Before you drive to New Haven</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Reserve ahead.</b> Reservations are strongly suggested for regular rides and required for specialty trains, and payment is taken when you book: Visa, Mastercard, American Express, Discover or Apple Pay. Walk-up seats may be free on the day, space permitting.</li>'
 '<li><b>Mind the clock.</b> The museum is on Eastern time, which catches drivers coming from western Kentucky.</li>'
 '<li><b>Cancellation.</b> Regular rides must be cancelled at least 7 days out or there is no refund. Christmas trains had an October 31 deadline for a full refund.</li>'
 '<li><b>Accessibility.</b> One coach takes a wheelchair up to 26 inches wide (the FAQ says 26.5); call ahead. A ramp leads into the depot museum. Cab rides and Brunch with Santa are not accessible.</li>'
 '<li><b>Pets.</b> Only ADA service animals, on the train or in the depot.</li>'
 '<li><b>No smoking</b> anywhere on the grounds or the train.</li>'
 '<li><b>Weather.</b> The museum stays open in most bad weather but may close in extraordinary conditions.</li>'
 '<li><b>Eat and stay.</b> On Main Street: The New Haven Pizza Shoppe, Smoke Show Barbecue, the Sherwood Inn and a Subway. The Homestead and Poplar Cottage at Dant Crossing are bed and breakfasts in town; Bardstown, about 12 miles north, and Hodgenville, 12 miles south, have more.</li>'
 '<li><b>Make a day of it.</b> Log Still Distillery is in New Haven, the Abbey of Gethsemani is nearby, Abraham Lincoln&rsquo;s Birthplace and Boyhood Home are near Hodgenville, and Mammoth Cave is a little over an hour away.</li></ul>'
 + panel + '</section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
share = (f'<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{CDN}TKPOS4ZlSvike1ZZYCy7" alt="Black L&amp;N diesel No. 41 rolling through green fields near New Haven" width="1798" height="946" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Riding with family or friends?</h2><p>Send them the Santa dates, the fares and the depot tips in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

# ---------------------------------------------------------------- kept from the original (RULE ZERO drops the flip book, Rally section, coloring box)
more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (K + '/history', 'Museum history page'), (K + '/equipment', 'Equipment roster'), (K + '/faq', 'Museum FAQ'), (K + '/train-rides', 'Train rides and Christmas trains'),
    ('https://fareharbor.com/embeds/book/kyrail/', 'Kentucky Railway Museum on FareHarbor')]) + '</ul>', 1)
src = src.replace('Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.',
                  'Facts come from the museum&rsquo;s own website, its FareHarbor booking pages and social pages, and for history Wikipedia. First written October 19, 2026; dates, fares and policies rechecked December 8, 2026. Photos are the museum&rsquo;s own.')
assert 'December 8, 2026' in src

FAQ = [
 ('Where is the Kentucky Railway Museum?', 'At 136 South Main Street in New Haven, Kentucky 40051, in southern Nelson County about 12 miles south of Bardstown. Trains board at the museum&rsquo;s brick depot, a replica of the old L&amp;N station. The mailing address is PO Box 240, and the phone is 1-800-272-0152.'),
 ('What are the Kentucky Railway Museum hours?', 'The museum is open Tuesday to Friday 9 a.m. to 4:30 p.m., Saturday 11 a.m. to 4:30 p.m. and Sunday noon to 4:30 p.m., Eastern time, and closed Mondays, as posted on December 8, 2026. Trains run on their own schedule from April to mid-December.'),
 ('How much are Kentucky Railway Museum tickets?', 'As of December 8, 2026: the ride to Boston is $19 to $22 for adults and $17 for children, the Gethsemane ride $19 and $14, the Santa trains $28 for everyone 2 and up ($33 Premium Seating), Brunch with Santa $73 and $58, and a cab ride $75. Museum-only admission is $7 adults and $3 children, included with any train ticket.'),
 ('Does the Kentucky Railway Museum have a Santa train?', 'Yes, three ways to see Santa: the daytime Santa Claus Express with Santa aboard, the 5:30 p.m. North Pole Express that picks Santa up at the North Pole, and Brunch with Santa at The Legacy at Log Still on December 13 and 20, 2026. Reviewers also remember Mrs. Claus reading a story, reindeer and elves, cocoa, cookies and crafts.'),
 ('Are the Kentucky Railway Museum Christmas trains sold out?', 'On December 8, 2026 every remaining Santa Claus Express and North Pole Express departure, December 12 to 20, showed as unavailable on FareHarbor, including Premium Seating. Brunch with Santa still had seats both Sundays. Check the calendar for returned seats.'),
 ('Is the Santa train in New Haven a Polar Express?', 'No. The museum runs its own Santa trains rather than a licensed Polar Express. The evening North Pole Express is the closest in feel, with pajamas, a ride to the North Pole and Santa joining the train for the trip home.'),
 ('How long is the train ride at the Kentucky Railway Museum?', 'The ride to Boston and back is about an hour and a half, a 22-mile round trip along the Rolling Fork River valley. The Gethsemane ride is about 45 minutes, and the Santa trains are listed at 90 minutes.'),
 ('Is there a bathroom on the Kentucky Railway Museum train?', 'No. The museum says there are no restrooms on the train, so use the depot before you board.'),
 ('Is the Kentucky Railway Museum good for toddlers?', 'Yes. Children under 2 ride free, and families write about bringing grandchildren of 2 and 5. The 45-minute Gethsemane ride and the model railroad in the depot suit the youngest, and the Santa Claus Express brings Santa to your seat.'),
 ('Is L&amp;N 152 running?', 'Not now. The museum says its 1905 Rogers-built Pacific, the official steam locomotive of Kentucky, needs boiler and running gear work. Volunteers first restored it in 1985 after thirteen years of work. Crew 152 posts updates on Facebook, and you can donate to its own fund.'),
 ('Is the Kentucky Railway Museum wheelchair accessible?', 'Partly. One coach has a locking space for a wheelchair no wider than about 26 inches; book the wheelchair ticket or call ahead. The depot museum has a ramp. Cab rides and Brunch with Santa are not accessible.'),
 ('Can I drive the train at the Kentucky Railway Museum?', 'Yes, if you are 18 or older. Throttle Time puts you at the controls of a vintage diesel on the main line for $250 on Sundays by reservation, and the Great Freight Experience has you run a freight train to Gethsemane. Cab rides with the engineer are open from age 13.'),
 ('When was the Kentucky Railway Museum founded?', 'It was chartered in 1954 from a National Railway Historical Society chapter formed in Louisville in 1948. It opened on River Road on Memorial Day 1958, moved near Ormsby Village, and opened in New Haven on July 4, 1990. The replica depot museum opened in 1995.'),
 ('Does the Kentucky Railway Museum have adult-only trains?', 'Yes. In 2026 Whistles, Witches and Wine (21 and over, $53), the Uncorked Express wine and cheese train ($65) and Trivia on the Rails ($38) ran in the fall, and the luncheon train is for ages 13 and up.'),
 ('Can I volunteer at the Kentucky Railway Museum?', 'Yes. The museum looks for help in the restoration shop, as engineers, conductors and car hosts, and at special events and fundraisers. Memberships come with their own benefits, and donations support restoration.'),
 ('What train museums are near the Kentucky Railway Museum?', 'My Old Kentucky Dinner Train in Bardstown is about 13 miles away. The Bluegrass Railroad Museum in Versailles and the La Grange Railroad Museum are each about 53 miles away, and the Historic RailPark and Train Museum in Bowling Green is about 65 miles south.'),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = f'<h2 id="faq">Kentucky Railway Museum: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Santa trains this December'), ('story', 'The story of the line'), ('museum', 'The depot museum'), ('trips', 'Rides the rest of the year'),
    ('cars', 'Coaches and fares'), ('year', 'The year and ticket alerts'), ('kids', 'Which ride for which kid'), ('before', 'Before you go'),
    ('nearby', 'Nearby train museums'), ('faq', 'Questions families ask')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'The Kentucky Railway Museum in New Haven owns seventeen miles of the 1850s L&N Lebanon Branch and runs Santa trains, rides to Boston and Gethsemane, and cab rides from its replica depot.'
trip = lambda pk, name, desc, offers, dur: {"@type": "TouristTrip", "@id": f"{U}#trip-{pk}", "name": name, "description": desc, "touristType": "Families", "provider": {"@id": f"{U}#operator"},
    "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": FH(pk).replace('&amp;', '&')} for n, p in offers], **({"duration": dur} if dur else {})}
TT = [trip(129258, 'Santa Claus Express', 'Daytime 90-minute Santa train through the Rolling Fork River valley, December 2026.', [('Adult 13+', 28), ('Child 2 to 12', 28), ('Premium Seating', 33)], 'PT1H30M'),
      trip(129262, 'North Pole Express', 'Evening 5:30 pm Santa train that picks Santa up at the North Pole, with depot photos after.', [('Adult 13+', 28), ('Child 2 to 12', 28), ('Premium Seating', 33)], 'PT1H30M'),
      trip(439788, 'Brunch with Santa', 'Train to Gethsemane and brunch with Santa at The Legacy at Log Still, December 13 and 20, 2026.', [('Adult', 73), ('Child 2 and up', 58)], 'PT2H45M'),
      trip(518032, 'Train Ride to Boston', 'Round trip of about 22 miles on the L&N Lebanon Branch.', [('Adult', 22), ('Child', 17), ('Senior', 19.80)], 'PT1H30M'),
      trip(517402, 'Train Ride to Gethsemane', 'Short ride past the Log Still Distillery campus.', [('Adult', 19), ('Child', 14)], 'PT45M'),
      trip(129321, 'Locomotive Cab Ride', 'Ride in the locomotive cab with the engineer, ages 13 and up.', [('Person', 75)], 'PT1H30M')]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", ".amx-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T16:00:00-08:00'; n['description'] = LEDE
    if 'Museum' in ts:
        n['description'] = LEDE
        n['priceRange'] = '$3 to $75'
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "09:00", "closes": "16:30"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "11:00", "closes": "16:30"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "12:00", "closes": "16:30"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Museum admission')] + [
            {"@type": "PropertyValue", "name": "Museum admission", "value": "$7 adults, $3 children 2 to 12, free under 2; included with a train ticket"},
            {"@type": "PropertyValue", "name": "Train Ride to Boston", "value": "Adults $19 to $22, children $17, about 1.5 hours"},
            {"@type": "PropertyValue", "name": "Santa trains 2026", "value": "Santa Claus Express and North Pole Express $28 for ages 2 and up; Brunch with Santa $73 adults, $58 children"}]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-krm')
EXTRA = ('<style id="amx-krm-css">.rtt-post.rtt-post.amx-page figure.amx-ph{margin:22px 0!important;padding:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 '.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}</style>')
JS = R('amsrc/amx.js')
NAMES = {k: l for k, l, _ in SEASONS}
NAMES.update({key: name for _, _, key, name, *_ in TRIPS})
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Kentucky Railway Museum: Santa trains and train rides in New Haven, coaches and fares'),
             ('"arkansas-missouri"', '"kentucky-railway-museum"'), ('"amx-1"', '"amx-krm-1"'), ('"ar-springdale"', '"ky-new-haven-day"'),
             ('"Arkansas & Missouri Railroad"', '"Kentucky Railway Museum"'), ('"Springdale"', '"New Haven"'), ('"Arkansas"', '"Kentucky"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + museum + trips + cars + year + kids + before + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-kentucky"><span aria-hidden="true">&larr;</span> All train museums in Kentucky</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'new.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring'] if w in txt])
