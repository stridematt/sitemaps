# Oil Creek & Titusville Railroad, Dec 8 2026 (agent 7 run 7): A&M (amx) design, RULE ZERO + RULE ONE.
# Original had no kids mode and no Museum Verified block. Kept: crumb, badges, highlights, passport + share row,
# glance/contact panel, Only here aside, nearby (label fixed), more links, claim box, sources, crosslinks, every true fact.
# Removed: flip book (rtt-s1), Bring Rally along section, coloring box, Amazon cards.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'oil-creek-and-titusville-railroad-pennsylvania'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
OC = 'https://octrr.org'
IMG = OC + '/wp-content/uploads/'
SANTA = OC + '/special-events-tours/santa-trains/'
REG = OC + '/regular-season/'
EVT = OC + '/special-events-tours/'
FORM = IMG + '2022/08/Website-Resv-Form-1.pdf'
RIDE = '/christmas-train-rides/pennsylvania/santa-trains-titusville'
bk = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener" data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates are posted', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
def fig(path, w, hh, alt, cap, credit='Oil Creek &amp; Titusville Railroad'):
    return f'<figure class="amx-ph"><img src="{IMG}{path}" alt="{alt}" width="{w}" height="{hh}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: {credit}.</span></figcaption></figure>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
badges = re.search(r'<p class="rtt-mu-badges">[\s\S]*?</p>', ORIG).group(0)
OLDST = '<span class="rtt-mu-tag rtt-mp-status">Regular rides June through mid-October; Halloween and Santa trains after that</span>'
assert OLDST in badges
badges = badges.replace(OLDST, '<span class="rtt-mu-tag rtt-mp-status">2026 season over; Santa Trains sold out; 2027 schedule due late December or early January</span>')
hl = re.search(r'<ul class="rtt-mp-hl" role="list">[\s\S]*?</ul>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
assert 'rtt-mu-pass' in row
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="PA">\n' + crumb
 + '<p class="rtt-post__meta"><span>Titusville, Pennsylvania &middot; Updated December 8, 2026 &middot; 15 min read</span></p>'
 + badges
 + '<p class="rtt-post__lede">The Oil Creek &amp; Titusville Railroad is a volunteer-built line through the valley where the oil business was born: three hours from Perry Street Station to Rynd Farm and back in 1930 Pullman coaches, with a 1927 post office car that still hand stamps your postcards and, each late fall, Santa on board.</p>'
 + hl + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
RAN = [('Sat, Nov 28', '1:00 pm'), ('Sun, Nov 29', '1:00 pm'), ('Sat, Dec 5', '1:00 pm'), ('Sun, Dec 6', '1:00 pm')]
board = ('<div class="amx-tbl oct-board"><table><caption class="rtt-sr">Oil Creek and Titusville Santa Trains 2026, all sold out</caption><thead><tr><th scope="col">Day</th><th scope="col">Departure</th><th scope="col">Seats</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{d}</th><td>{t}</td><td>Sold out, ran</td></tr>' for d, t in RAN)
 + '</tbody></table></div>')
NEAR = [('/christmas-train-rides/new-york/santa-express-train-ride-gowanda', 'Santa Express, New York &amp; Lake Erie Railroad', 'Gowanda, NY, about 70 miles; the railroad that leases the OC&amp;T its engine No. 75. Runs through December 13.'),
        ('/christmas-train-rides/pennsylvania/santa-express-hollidaysburg', 'Santa Express, Everett Railroad', 'Hollidaysburg, PA, about 106 miles. Weekends through December 20.'),
        ('/christmas-train-rides/pennsylvania/santa-trolley-washington', 'Santa Trolley, Pennsylvania Trolley Museum', 'Washington, PA, about 105 miles. Weekends through December 20.'),
        ('/christmas-train-rides/ohio/riding-with-santa-orrville', 'Riding with Santa, Orrville Railroad Heritage Society', 'Orrville, OH, about 121 miles. Fridays and Saturdays through December 19.')]
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="oct-xmas-h"><h2 id="oct-xmas-h">Santa rode the oil valley four afternoons, and every seat went</h2>'
 '<p>The Santa Trains are the one time of year the OC&amp;T drops its oil boom narration. Instead, carolers lead sing-alongs down the aisle, Santa works his way through the coaches to sit with each child for a photo and a small gift (for kids 12 and under), and when the train rolls back into Titusville about three hours later, everyone gets hot chocolate and cookies at Perry Street Station. In 2026 there were four of them, all at 1:00 pm, and by December every one was marked sold out, with no walk-up tickets on the day. The last one left on Sunday, December 6, so as of December 8 the 2026 Christmas season is over.</p>'
 + fig('2022/08/SANTA.jpg', 800, 800, 'Santa Claus in his red suit waving from the wooden platform of Perry Street Station', 'Santa on the Perry Street platform.')
 + '<ol class="amx-list" role="list">'
 + xtrip('3', 'hours with Santa aboard', 'Santa Trains 2026 (finished)', 'Saturdays and Sundays, November 28 and 29 and December 5 and 6 &middot; 1:00 pm &middot; Perry Street Station, 409 S Perry St',
   '<p>Station museum, gift shop and concessions opened at 10:00 am, and the railroad asked riders to be there an hour early. The ride was the full trip to Rynd Farm and back. Coach and the station have limited heat, so families dressed for a Pennsylvania December.</p>'
   '<p class="amx-trip__fare">2026 fares: Coach adults $27, seniors 60 and up $25, children 1 to 12 $21, under 1 free in Coach only. First Class $47 for every age. Plus the railroad&rsquo;s $6 handling fee per order.</p>',
   al('santa-2027', 'Email me when 2027 Santa dates are posted', 'amx-btn amx-btn--go') + f'<a class="amx-link" href="{RIDE}">Our Titusville Santa Trains guide</a>' + ext(SANTA, 'Railroad&rsquo;s Santa page'), 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3" id="ran">How the 2026 Santa season went</h3>' + board
 + '<div class="amx-show"><p><b>How to get a seat next year</b><span>There is no online booking at all. The railroad takes reservations by phone at (814) 676-1733 (weekdays, 9 am to 3 pm November through April) or by emailing, faxing or mailing its printable reservation form, and it charges your card when you book. Orders close at 2:00 pm on the Friday before each ride. Because the Santa Trains sell out every year, call as soon as the 2027 dates appear. The railroad also warns that it never sells e-tickets, so anyone offering them online is running a scam. '
 + ext(FORM, 'Printable reservation form (PDF)') + '</span></p></div>'
 '<div class="amx-show"><p><b>Still want a Santa ride this December?</b><span>These nearby trains still had December dates on our ride pages when we checked:</span></p><ul class="amx-dos" role="list">'
 + ''.join(f'<li><b><a href="{u}">{n}</a>.</b> {t}</li>' for u, n, t in NEAR)
 + '</ul></div>'
 + fig('2022/11/conductor-at-PSS-Dec-2021.2.jpg', 800, 600, 'A conductor in a gray uniform and cap leans down to punch tickets for two small children in winter coats at the station door', 'Ticket punching at Perry Street, December 2021.')
 + '<p class="amx-note">Santa Train dates, times, fares and policies from octrr.org (Santa Trains, Regular Season and FAQ pages), checked December 8, 2026. Nearby ride dates from our own ride pages; check each railroad before you drive. See every <a href="/blog/christmas-train-ride-pennsylvania">Christmas train ride in Pennsylvania</a>. '
 + al('santa-2027', 'Alert me for 2027', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('1859', 'On August 27, Edwin Drake brings in the first commercially successful oil well just outside Titusville. The valley the train follows becomes the first American oil boom.'),
 ('1862', 'Thomas Struthers starts building the Oil Creek Railroad down from Corry to haul oil out of the valley.'),
 ('1880s', 'The track the excursions use today is laid as the main line of the Buffalo, New York &amp; Philadelphia; the Titusville piece belongs to the Dunkirk, Allegheny Valley &amp; Pittsburgh.'),
 ('1887 to 1976', 'Reorganized as the Western New York &amp; Pennsylvania (1887), bought by the Pennsylvania Railroad (1900), folded into Penn Central (1968) and then Conrail (1976).'),
 ('1982 to 1983', 'Two local groups each want the unused line, one for recreation and one to keep freight moving for Titusville industry. In 1983 they merge as the Oil Creek Railway Historical Society.'),
 ('1986', 'The society buys the track, buildings and land on June 6. The first excursion runs July 18 on borrowed cars, freight service starts September 25, and 33,950 people ride that first season.'),
 ('1987', 'Stations at Drake Well and Rynd Farm are finished, and in the first week of November volunteers start rebuilding the old Perry Street freight station.'),
 ('1989', 'A flag stop opens at Petroleum Centre, the headquarters area of Oil Creek State Park. The same year the Railway Post Office car arrives, rusted through.'),
 ('1999 and 2005', 'The society buys Alco switcher No. 85, then the Wabash first class car from the Lake Shore Railway Historical Society.'),
 ('2018', 'On Saturday, July 28, the railroad welcomes passenger number 750,000: James Miller and family, who go home with a lifetime rail pass and a 30th anniversary knife.'),
]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="oct-story-h"><h2 id="oct-story-h">Rust, brush and a golden spike: how a historical society bought a railroad</h2>'
 '<p>The railroad likes to say that in the beginning there wasn&rsquo;t much. What Conrail left behind in Titusville was 13.5 miles of rusty double ribbons, not good enough for a big railroad to bother with and buried under brush and fallen trees. In 1982 two groups set out to buy it for different reasons: one saw a recreation line through Oil Creek State Park, the other wanted to keep a freight connection for Titusville&rsquo;s factories. In 1983 they joined forces as the Oil Creek Railway Historical Society, and on June 6, 1986, the society closed on the track, the buildings and the land.</p>'
 '<p>Six weeks later, on July 18, 1986, the first excursion pulled out with cars leased from historical societies, museums and private owners. Society vice president James Stevenson, managing director Lou Adelson and conductor Donald Francis drove a golden spike to open the line, and nearly 34,000 riders came that summer. The Friends of the Railroad, the society&rsquo;s official support group, signed up fifty charter members the same year, and their dues still pay for projects on the line.</p>'
 + fig('2022/07/Driving-Spike-2.jpg', 800, 541, 'Men in conductor uniforms and caps drive a ceremonial spike into the track as a crowd watches in 1986', 'Driving the golden spike, July 1986.')
 + '<p>Then came the long volunteer winters. Seven coaches were bought and reconditioned before the second season. Every car was rewired, with sound systems and ceiling fans added, interiors repainted and seats reupholstered. Perry Street Station, an early 1890s freight house at 409 S Perry Street, became the railroad&rsquo;s home, with a small museum, gift shop and concession stand that open on any day a train runs. The line also never stopped being a working railroad: its freight arm, Oil Creek &amp; Titusville Lines, moves raw materials and products for several Titusville industries between Rouseville and Titusville and hands cars to the Western New York &amp; Pennsylvania at Rynd Farm, reaching customers across the United States, Canada and Mexico. Very briefly, from December 1995 to August 1996, it even ran the old Conrail main line between Meadville and Corry.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 + fig('2022/07/Perry-Street-1987-2.jpg', 1200, 762, 'Passengers in 1980s clothes step down from a vintage coach as uniformed crew help them at Perry Street', 'Early days at Perry Street.')
 + '<h3 class="amx-h3" id="coaches">Seven coaches named for the oil boom</h3>'
 '<p>The coach you ride in has a name on its side, and each one belongs to a person from the boom years along Oil Creek, numbered so the years run in order:</p>'
 '<ul class="amx-dos" role="list">'
 '<li><b>No. 59, Col. Edwin L. Drake.</b> Brought in the first commercially successful oil well, August 27, 1859.</li>'
 '<li><b>No. 60, Jonathan Watson.</b> The first oil millionaire, from developing Rynd Farm in 1860. The train still turns around at Rynd Farm.</li>'
 '<li><b>No. 61, Capt. Andrew B. Funk.</b> Drilled the first of the &ldquo;third sand&rdquo; gushers across from Pioneer Run in 1861.</li>'
 '<li><b>No. 62, Thomas Struthers.</b> Began building the Oil Creek Railroad from Corry in 1862.</li>'
 '<li><b>No. 63, George Bissell.</b> President of the Central Oil Company, which owned and built up Petroleum Centre in 1863.</li>'
 '<li><b>No. 64, John W. Steele.</b> &ldquo;Coal Oil Johnny,&rdquo; who inherited the McClintock oil fortune in 1864 and spent it all.</li>'
 '<li><b>No. 65, Samuel Van Syckel.</b> Built the first oil pipeline, from Pithole to Miller Farm, in 1865.</li></ul>'
 '<p>The cars themselves came from New Jersey. Pullman built them in 1930 as electric commuter cars for the Lackawanna Railroad, and they ran around Hoboken until 1986. They are solid steel, with only the window sills and mahogany armrests made of wood, and concrete floors keep the center of gravity low. The walkover seat backs flip so you can face forward or sit four together, and two of the coaches (Nos. 59 and 61) carry 20-kilowatt generators that power the train.</p>'
 + fig('2022/07/9853Q_DCED_Titusville_MES_51.jpg', 1200, 800, 'Inside a restored coach: rows of red vinyl walkover seats, ceiling fans and big windows on both sides', 'Inside one of the 1930 Lackawanna coaches.')
 + '</section>')

ROSTER = [
 ('Railway Post Office No. 66', '1927', 'Built for the Chesapeake &amp; Ohio as its No. 68, later Bangor &amp; Aroostook No. 570, donated in 1989 by Andrew Merrilees Ltd., a Canadian locomotive rebuilder. It arrived so rusted you could see through it; volunteers restored it with a grant from the John Nesbit Rees and Sarah Henne Rees Charitable Foundation. Today it sells postcards, stamps, snacks and drinks, and carries bikes and canoes.'),
 ('First Class No. 1399, the Wabash', '1925', 'Built by American Car &amp; Foundry for the Wabash Railroad and run on the Wabash Cannonball, rebuilt in 1946 with sealed windows and air conditioning, later Norfolk &amp; Western. Its 1940s interior survives: Sleepy Hollow reclining seats and luggage rack lights.'),
 ('Open car No. 827', 'about 1940', 'Once an express refrigerator car, then a flatcar moving locomotive frames around the GE works in Erie. GE&rsquo;s East Erie Commercial Railroad gave it to the society in 1990, which added a new floor and oak sides. Up to 100 people stand in it in good weather. The number honors August 27, 1859.'),
 ('Alco S-2 No. 75', '1947', 'A 112-ton, 1,000 horsepower switch engine from the American Locomotive Company (once South Buffalo Railway No. 75), on lease from the New York &amp; Lake Erie Railroad. Its diesel drives a 600-volt generator feeding four traction motors.'),
 ('Alco S-2 No. 85', '1950', 'The twin, ex South Buffalo No. 85, bought by the society in 1999.'),
 ('No. 3568', '1976', 'A Montreal Locomotive Works M-420, formerly Canadian National and the St. Thomas &amp; Eastern, often seen with No. 85 at Perry Street.'),
 ('&ldquo;OC the Train&rdquo;', '1946', 'A 50-ton Atlas industrial switcher that worked for Cytemp Specialty Steel in Titusville, given by Ric Tritsch. It sits still at Perry Street, the railroad&rsquo;s favorite spot for kid photos.'),
]
roster = ('<section class="rtt-mp-sec amx" id="cars" aria-labelledby="oct-cars-h"><h2 id="oct-cars-h">A post office, a Cannonball and an open gondola</h2>'
 '<p>The railroad says plainly that with antique equipment it cannot promise a particular engine, car or any climate control on a given day. Here is what you are likely to meet.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div> ' for n, c, d in ROSTER) + '</dl>'
 + fig('2022/07/66-Railway-Post-Office-Car.jpg', 1024, 683, 'A long dark green car lettered U.S. Mail Railway Post Office, with a worker standing in its open side door', 'Railway Post Office car No. 66.')
 + '</section>'
 + re.search(r'<aside class="rtt-mp-unique[\s\S]*?</aside>', ORIG).group(0).replace('<aside class="rtt-mp-unique rtt-rv"', '<aside class="rtt-mp-unique rtt-rv amx-only"', 1))

# ---------------------------------------------------------------- 3. Booking the rest of the year
TRIPS = [
 ('27', 'miles round trip', 'Regular excursions', 'June to mid-October (2026: weekends from June 13; Wednesdays plus weekends in July and August; weekends in September; most days Wednesday to Sunday through October 16) &middot; 11:00 am, with 10:00 am and 3:00 pm on October weekends',
  'The standard trip: south from Perry Street past Drake Well and Petroleum Centre to Rynd Farm, a short stop for ice cream novelties, and back, about three hours at 10 to 12 miles an hour. A narrator tells the oil boom story over the PA. Watch for groundhogs, deer, ducks, blue herons, bald eagles and now and then a black bear. Coach walk-ups are usually fine June to September; dates marked sold out have none, and First Class sells out.',
  'Coach adults $22, seniors 60 and up $20, children 2 to 12 $16, under 2 free in Coach. First Class $40, any age. Family Special: 2 adults and up to 2 children in Coach for $50, June through September only. $6 handling fee per order.', 'regular-2027'),
 ('1', 'way by train, 1 by bike or boat', 'Hike, bike or paddle back', 'June to September only, not on special events or in October',
  'Ride one way and come back under your own power: on the 9.9-mile paved trail that runs from Drake Well to Petroleum Centre, on park trails, or by canoe or kayak down Oil Creek (check creek levels with Oil Creek State Park at 814-676-5915). Your bike, bike trailer, canoe or kayak rides in the post office car. The Petroleum Centre bridge is open to walkers and bikes.',
  'Coach one-way: adults $13, children 2 to 12 $11, plus $5 per bike, trailer, canoe or kayak. No one-way First Class.', 'regular-2027'),
 ('5', 'kinds of special trains', 'Special events', '2026 examples: Mother&rsquo;s Day ride May 10 at 1:00 pm, Fall Foliage weekends in October, kids&rsquo; Halloween ride October 24 at 11:00 am, Santa Trains',
  'Spring brings the Peter Cottontail Express and a Mother&rsquo;s Day ride; October brings Fall Foliage trips, which sold out in 2026, and the children&rsquo;s Halloween Train. Grown-ups get Murder Mystery Dinners (4:45 pm departures, with table and car assignments at pickup) and wine and beer tasting trains (Taps on Tracks). Each has its own pricing and needs advance reservations; pets, bikes and Family Special tickets do not apply.',
  'Reservations required for dinners and tastings, strongly suggested for everything else. Bus groups pay a 30% nonrefundable deposit.', 'events-2027'),
 ('20', 'riders for group rates', 'Groups, schools and charters', 'Heritage School Tours on spring and fall weekdays (May 2027 dates posted) &middot; charters by quote',
  'Groups of 20 or more on regular rides get reduced fares by advance reservation, and box lunches can be ordered at least two weeks ahead. School runs ride weekday mornings in May and early October. You can rent a single car, the whole train or Perry Street Station itself, except on special events and in October.',
  '2026 group fares: First Class $35, Coach adults $18, children 2 to 12 $11. Final count and one lump payment due four weeks before the trip.', 'groups-2027'),
]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="oct-trips-h"><h2 id="oct-trips-h">Riding from June to October</h2>'
 '<p>Regular trains run June through October only, and the railroad says the 2027 schedule will be posted in late December or early January. Until then, here is how 2026 worked so you can plan, with alert buttons that email you when the new dates appear.</p>'
 '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, name, k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>', al(akey)) for n, u, name, k, body, fare, akey in TRIPS)
 + '</ol>'
 + fig('2022/07/Jay-W-OCT.jpg', 1200, 675, 'A blue and black passenger train crossing a steel bridge over the rocky shallows of Oil Creek under a summer sky', 'Crossing Oil Creek.', 'Jay W. for Oil Creek &amp; Titusville Railroad')
 + '<p class="amx-note">Schedules from the railroad&rsquo;s 2026 monthly calendars and Regular Season page; fares and policies from the Regular Season, Special Events and FAQ pages, checked December 8, 2026. Reservations: (814) 676-1733 or the printable form. ' + bk(REG, 'Railroad&rsquo;s Regular Season page', 'regular', 'amx-link') + '</p></section>')

fares = ('<section class="rtt-mp-sec amx amx-cars" id="fares" aria-labelledby="oct-fares-h"><h2 id="oct-fares-h">What a Perry Street ticket costs</h2>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Oil Creek and Titusville Railroad fares, checked December 8, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adult</th><th scope="col">Senior 60+</th><th scope="col">Child</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Regular, Coach</th><td>$22</td><td>$20</td><td>$16</td><td>Ages 2 to 12; under 2 free in Coach</td></tr>'
 '<tr><th scope="row">Regular, First Class</th><td>$40</td><td>$40</td><td>$40</td><td>Same price at any age; air conditioning, cloth seats</td></tr>'
 '<tr><th scope="row">Family Special</th><td>$50</td><td>&nbsp;</td><td>&nbsp;</td><td>2 adults and up to 2 kids in Coach, June to September</td></tr>'
 '<tr><th scope="row">One-way, Coach</th><td>$13</td><td>$13</td><td>$11</td><td>Plus $5 per bike, canoe or kayak</td></tr>'
 '<tr><th scope="row">Santa Train, Coach</th><td>$27</td><td>$25</td><td>$21</td><td>2026 price; ages 1 to 12; under 1 free</td></tr>'
 '<tr><th scope="row">Santa Train, First Class</th><td>$47</td><td>$47</td><td>$47</td><td>2026 price, any age; sold out</td></tr>'
 '</tbody></table></div>'
 + fig('2022/07/827-Open-Car.jpg', 1024, 683, 'Riders standing along the rails of a long open gondola car at the end of a train in green woods', 'Open car No. 827 on a summer run.')
 + '<p>Every order carries a $6 handling fee, which is never refunded. Tickets are non-refundable too, but you can move them to another date within a year if you call at least 48 hours before departure; miss that window and it counts as a no-show. The railroad takes all major cards and can help with a check or money order. Gift certificates come in any amount, for rides or for a night at the Caboose Motel. Pets ride Coach on regular trips for $5 with a signed waiver.</p></section>')

SEASONS = [('santa-2027', 'Santa Trains 2027', True), ('regular-2027', 'Regular excursions 2027', True), ('events-2027', 'Special event trains 2027', False),
           ('groups-2027', 'Groups and school tours', False)]
NAMES = {'santa-2027': 'Oil Creek & Titusville Santa Trains 2027', 'regular-2027': 'Oil Creek & Titusville regular excursions 2027',
         'events-2027': 'Oil Creek & Titusville special event trains 2027', 'groups-2027': 'Oil Creek & Titusville group and school trips', 'regular': 'Oil Creek & Titusville regular excursions'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="oct-year-h"><h2 id="oct-year-h">Peter Cottontail to Santa: the Titusville year</h2>'
 '<p>The shape of 2026, from the railroad&rsquo;s own monthly calendars. The 2027 version is due in late December or early January.</p>'
 '<ul class="amx-cal" role="list"><li><b>Spring</b><span>Peter Cottontail Express, Murder Mystery Dinner (May 9), Mother&rsquo;s Day ride (May 10, 1 pm), Heritage School Tours on May weekdays.</span></li>'
 '<li><b>Jun to Sep</b><span>Regular 11 am excursions: weekends from June 13, Wednesdays added in July and August. Family Special and the bike and paddle one-way trips run in this stretch.</span></li>'
 '<li><b>Oct</b><span>Fall Foliage weekends (10 am and 3 pm) and weekday 11 am runs through October 16, all sold out in 2026; school runs; the kids&rsquo; Halloween ride and a Murder Mystery Dinner on October 24.</span></li>'
 '<li><b>Nov to Dec</b><span>Santa Trains on the last two weekends after Thanksgiving, 1 pm. No regular rides in November or December, none in April or May.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="oct-alert-h"><h3 id="oct-alert-h">Hear first when Titusville posts 2027</h3><p>Pick the trains you care about and we send one short email when the dates go up, so you can call before they sell out.</p>'
 '<fieldset><legend class="rtt-sr">Oil Creek and Titusville trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Notify me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This note comes from Rally Takes the Train, a family train guide, not from the railroad, and you can unsubscribe in one click. <a href="/privacy">Our email privacy page</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="oct-kids-h"><h2 id="oct-kids-h">Fitting the ride to the rider</h2>'
 + fig('2023/11/May-2023-J.Haag-photo-edited.jpg', 1200, 900, 'A little girl reaches up to drop a postcard into the mail slot inside the Railway Post Office car while a crew member and her mother watch', 'Mailing a postcard from the train.', 'J. Haag for Oil Creek &amp; Titusville Railroad')
 + '<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Free in Coach under 2 (under 1 on Santa Trains), but three hours is long. Strollers, car seats and backpack carriers cannot be used on board; the crew stores them for the stop at Rynd Farm. Every car has a restroom.</span></li>'
 '<li><b>4 to 7</b><span>The sweet spot for the Halloween and Santa Trains. Pack snacks, take a walk to the open car once the conductor says it is okay, and let them pose on OC the Train back at the station.</span></li>'
 '<li><b>8 to 12</b><span>Old enough for the oil boom story: hunt for the coach named after Coal Oil Johnny, mail a postcard home with the OC&amp;T hand stamp, and count eagles from the gondola.</span></li>'
 '<li><b>Grown-ups</b><span>First Class in the Wabash, a fall foliage run, or a Murder Mystery Dinner.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Bring addresses.</b> Postcards and stamps are sold at the station and on the train; each piece gets the official hand stamp. Once USPS has it, delivery is up to them.</li>'
 '<li><b>Hold hands between cars.</b> The cars can jerk without warning; children stay with an adult when walking through the train, and nobody runs.</li>'
 '<li><b>Closed-toe shoes.</b> The railroad says sandals and flip-flops, however cute, are not right for a train.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>'), (panel.count('<div'), panel.count('</div>'))
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Regular rides depart 11 am, June through mid-October; weekends, plus Wednesdays in July and August</dd>',
              '<dd>Regular rides depart 11 am, June through mid-October; weekends, plus Wednesdays in July and August (10 am and 3 pm on October weekends). Perry Street Station opens only on train days, usually by 9 am for an 11 am train. Office: weekdays 9 am to 4 pm, 9 am to 3 pm November to April</dd>'),
             ('checked October 19, 2026. Confirm before you go.</p>', 'first checked October 19, 2026, and again December 8, 2026. Confirm before you go.</p>')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="oct-before-h"><h2 id="oct-before-h">Before you set out for Perry Street</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Where to board.</b> Perry Street Station, 409 S Perry St, Titusville, PA 16354. The train does not leave from Oil City, and 117 N Franklin St is only the mailing address. One-way boarding at Drake Well or Petroleum Centre can be arranged by phone.</li>'
 '<li><b>When to arrive.</b> 45 minutes early for regular rides, an hour early for special events and October. The whistle blows five minutes before departure and the gates close then.</li>'
 '<li><b>Parking.</b> Free in the lot beside the station and the Caboose Motel, with a few accessible spaces (arrive early, placard showing). Attendants open overflow lots on busy runs.</li>'
 '<li><b>Seats.</b> First come, first served, no assigned seats. Groups who want to sit together should come an hour ahead.</li>'
 '<li><b>Food.</b> The post office car sells popcorn, candy, chips, pop and water; the station has a concession stand, and Rynd Farm sells ice cream June through October. On busy runs of 400 to 500 riders the train sells out of food, so bring your own snacks and non-alcoholic drinks. No glass, no hard coolers, no picnic baskets; carry-ons must fit on your lap. No ATM on site (GetGo and Sheetz nearby).</li>'
 '<li><b>Accessibility.</b> The antique cars are not wheelchair accessible, but stations have ramps and platforms level with the train, and staff help where they can. Service animals ride free everywhere.</li>'
 '<li><b>Heat and air.</b> Limited heat in Coach, First Class and the station; air conditioning only in First Class. Dress for the weather.</li>'
 '<li><b>Smoking.</b> Not on any train or in any building; stay 20 feet from buildings and platforms.</li>'
 '<li><b>Stay the night.</b> The Caboose Motel next door (407 S Perry St) has 21 cabooses, each with a private bathroom, heat and air, Wi-Fi and a king bed under the cupola or two full beds by the bay windows. Three have ramps and two take dogs. $115 plus tax a night for the 2027 season, mid-April through October 23; call (814) 827-5730 or email caboosemotel@octrr.org (no online booking). Drake Well Museum and Park is five minutes away.</li></ul>'
 + panel + '</section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
assert 'North East, Pennsylvania, PA' in near
near = near.replace('North East, Pennsylvania, PA', 'North East, PA').replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '<section class="rtt-mp-sec rtt-rv" id="nearby-sec" aria-labelledby="nearby">', 1)
near = near.replace('</section>', '<p>Closer than any of these: Drake Well Museum and Park, where the oil business began, is the first stop on the line, and the railroad also points riders to the Venango Museum of Art, Science and Industry, Corry&rsquo;s R.A.I.L.S. museum and the Meadville Railroad Depot project.</p></section>', 1)
share = (f'<aside class="amx amx-share" aria-labelledby="oct-share-h" data-ke-skip><img src="{IMG}2022/07/rounding-the-bend.jpg" alt="Looking back along a curving passenger train through bare autumn woods in the Oil Creek valley" width="1200" height="800" loading="lazy" decoding="async"><div><h2 id="oct-share-h">Planning a Titusville trip with family?</h2><p>Santa booking rules, summer fares and where to park, in one link to pass around.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

# ---------------------------------------------------------------- kept from the original
more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (SANTA, 'Santa Trains'), (REG, 'Regular Season'), (EVT, 'Special Events &amp; Tours'), (OC + '/faq/', 'FAQ'), (OC + '/our-history/', 'Our History'),
    (OC + '/rolling-stock/', 'Rolling Stock'), (OC + '/find-us/', 'Find Us'), (OC + '/the-caboose-motel/', 'The Caboose Motel'), (OC + '/points-of-interest/', 'Points of Interest'),
    ('https://en.wikipedia.org/wiki/Oil_Creek_and_Titusville_Railroad', 'Wikipedia: Oil Creek and Titusville Railroad')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Facts come from the railroad&rsquo;s own website, its 2026 monthly calendars and social pages, and, for the line&rsquo;s pre-1986 owners and locomotive builders, Wikipedia. First written October 19, 2026; Santa Trains, fares, policies, equipment and the Caboose Motel checked again December 8, 2026. Photos are the railroad&rsquo;s own, from octrr.org.')

FAQ = [
 ('Are there Oil Creek &amp; Titusville Santa Trains left in 2026?', 'No. The four 2026 Santa Trains (November 28 and 29, December 5 and 6, all at 1:00 pm) were sold out with no walk-up tickets, and the last one ran December 6. The railroad posts the next year&rsquo;s dates with its schedule in late December or early January.'),
 ('How do I get Oil Creek &amp; Titusville Santa Train tickets for 2027?', 'Call (814) 676-1733 or email, fax or mail the printable reservation form as soon as dates are posted. There is no online booking and no e-tickets, reservations close at 2:00 pm the Friday before, and the Santa Trains sell out every year.'),
 ('What happens on the Titusville Santa Train?', 'A three-hour round trip through the Oil Creek valley with carolers and sing-alongs. Santa visits each child for a photo and gives a small gift to kids 12 and under, and everyone gets hot chocolate and cookies back at Perry Street Station. The usual oil history narration is skipped.'),
 ('How much are Oil Creek &amp; Titusville Railroad tickets?', 'Regular Coach is $22 for adults, $20 for seniors 60 and up and $16 for ages 2 to 12, with under 2 free in Coach. First Class is $40 at any age, and the Family Special (2 adults and up to 2 kids in Coach, June to September) is $50. 2026 Santa fares were $27, $25 and $21 in Coach and $47 in First Class. Add a $6 handling fee per order.'),
 ('What is the Oil Creek &amp; Titusville train ride schedule?', 'Regular rides run June through October only. In 2026 the 11:00 am train ran weekends from June 13, Wednesdays and weekends in July and August, weekends in September, and into mid-October, with 10:00 am and 3:00 pm runs on October weekends. The 2027 schedule is due in late December or early January.'),
 ('Can I buy Oil Creek &amp; Titusville tickets online?', 'No. Tickets are sold only by phone at (814) 676-1733 or through the reservation form by email, fax or mail. Weekend orders close at 2:00 pm the Friday before; Wednesday orders at 2:00 pm Tuesday. Coach walk-ups are usually available on regular summer days.'),
 ('Is there a train ride from Oil City?', 'The Oil Creek &amp; Titusville does not board in Oil City. It leaves from Perry Street Station in Titusville and runs south to Rynd Farm, just north of Oil City, then returns. One-way boarding at Drake Well or Petroleum Centre can be arranged by calling.'),
 ('Where does the Oil Creek &amp; Titusville Railroad board?', 'At Perry Street Station, an early 1890s freight station at 409 S Perry St, Titusville, PA 16354, with free parking beside it. The office at 117 N Franklin St is a mailing address only.'),
 ('How long is the Oil Creek &amp; Titusville train ride?', 'About three hours for the 27-mile round trip, with a short stop at Rynd Farm. Plan on arriving 45 minutes early for regular rides and an hour early for special events and October.'),
 ('What is the difference between First Class and Coach?', 'First Class is the 1925 Wabash car from the Wabash Cannonball, with cloth reclining seats, more legroom, air conditioning, priority boarding and a volunteer guide when available. Coach is the 1930 Pullman cars with padded vinyl walkover benches and history over the PA. Both classes can visit the open gondola when it runs.'),
 ('Can you really mail a postcard from the train?', 'Yes. Railway Post Office car No. 66, built in 1927, is the only one still operating in the United States, the railroad says. Buy postcards and stamps at the station or on board, and every piece gets an official OC&amp;T hand stamp.'),
 ('Are dogs allowed on the Oil Creek &amp; Titusville train?', 'On regular rides, yes, in Coach for $5 with a signed pet waiver; dogs stay leashed at your seat. Pets are not allowed on special events or in October. Service animals ride free everywhere.'),
 ('Can I bring a bike or kayak on the train?', 'Yes, June to September on regular rides: $5 per bike, bike trailer, canoe or kayak, carried in the post office car, with one-way Coach fares of $13 for adults and $11 for children 2 to 12. Then bike the paved trail or paddle Oil Creek back.'),
 ('Is the Oil Creek &amp; Titusville Railroad wheelchair accessible?', 'The antique cars are not wheelchair accessible. Stations have ramps, platforms are level with the train, and staff will help where possible. A few accessible parking spaces sit beside Perry Street Station.'),
 ('Is there food on the Oil Creek &amp; Titusville train?', 'Snacks and drinks are sold in the Railway Post Office car and at Perry Street Station, and Rynd Farm sells ice cream June through October. You may bring snacks and non-alcoholic drinks (no glass or hard coolers), and box lunches can be ordered two weeks ahead.'),
 ('Can I get a refund on Oil Creek &amp; Titusville tickets?', 'No. Tickets can be moved to another date within one year if you call at least 48 hours before departure; after that it counts as a no-show. Handling fees are never refunded.'),
 ('What wildlife can you see from the train?', 'Groundhogs, deer, ducks and blue herons are common, bald eagles are the highlight, and a black bear shows up now and then. The open gondola car, which holds up to 100 people, gives the best view.'),
 ('What is the Caboose Motel in Titusville?', 'Lodging in 21 real cabooses beside Perry Street Station at 407 S Perry St, each with a private bathroom, heat and air and Wi-Fi. The 2027 season runs mid-April through October 23 at $115 plus tax a night. Book by calling (814) 827-5730 or emailing caboosemotel@octrr.org.'),
 ('When was the Oil Creek &amp; Titusville Railroad founded?', 'The Oil Creek Railway Historical Society formed in 1983, bought the line from Conrail on June 6, 1986, and ran its first excursion on July 18, 1986. It welcomed its 750,000th passenger on July 28, 2018.'),
 ('How can I volunteer or donate?', 'Email volunteer@octrr.org or download the volunteer form from octrr.org, or join the Friends of the Railroad. Tax-deductible donations go by mail to OC&amp;T Railroad, 117 N Franklin St, Titusville, PA 16354, and donation questions to donations@octrr.org. The railroad is a 501(c)(3) nonprofit.'),
 ('What train museums are near Titusville?', 'The Lake Shore Railway Historical Society Museum in North East, PA, is about 41 miles away, the Conneaut Railroad Museum in Ohio about 51, the AC&amp;J Scenic Line in Jefferson, Ohio, about 57, and the Salamanca Rail Museum in New York about 62.'),
]
strip = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Titusville train questions: <em>{len(FAQ)} answers for families</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Santa Trains 2026 and 2027'), ('story', 'How volunteers bought the line'), ('coaches', 'The oil boom coaches'), ('cars', 'Engines and special cars'),
    ('trips', 'Rides June to October'), ('fares', 'Fares'), ('year', 'Calendar and alerts'), ('kids', 'Which ride for which kid'), ('before', 'Before you go'),
    ('nearby-sec', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'The Oil Creek & Titusville Railroad runs three-hour trips from Titusville through Oil Creek State Park in 1930 Pullman coaches with a working 1927 post office car, plus Santa Trains each late fall.'
PL = {"@type": "Place", "name": "Perry Street Station", "address": {"@type": "PostalAddress", "streetAddress": "409 S Perry St", "addressLocality": "Titusville", "addressRegion": "PA", "postalCode": "16354", "addressCountry": "US"}}
def trip(key, url, name, desc, offers, dur):
    t = {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "provider": {"@id": f"{U}#museum"}, "itinerary": PL, "url": url,
         "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url, **({"availability": "https://schema.org/SoldOut"} if so else {})} for n, p, so in offers]}
    if dur: t['duration'] = dur
    return t
TT = [trip('santa', SANTA, 'Santa Trains', 'Three-hour round trip from Perry Street Station with carolers, Santa visiting each child with a photo and small gift (12 and under), and hot chocolate and cookies on return; November 28 and 29 and December 5 and 6, 2026, 1:00 pm, all sold out.', [('Coach adult', 27, True), ('Coach senior 60+', 25, True), ('Coach child 1 to 12', 21, True), ('First Class, any age', 47, True)], 'PT3H'),
      trip('regular', REG, 'Regular excursion through Oil Creek State Park', '27-mile, three-hour round trip from Titusville to Rynd Farm and back in 1930 Pullman coaches, June through October.', [('Coach adult', 22, False), ('Coach senior 60+', 20, False), ('Coach child 2 to 12', 16, False), ('First Class, any age', 40, False), ('Family Special, 2 adults and 2 children', 50, False)], 'PT3H'),
      trip('one-way', REG, 'One-way ride with bike, canoe or kayak', 'One-way Coach ride paired with a bike, hike or paddle along Oil Creek, June through September.', [('Adult one-way', 13, False), ('Child one-way', 11, False), ('Bike, canoe or kayak', 5, False)], None)]
mid = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T19:30:00-08:00'; n['description'] = LEDE
    if n.get('@id', '').endswith('#museum') or 'Museum' in ts:
        mid = n.get('@id')
        n['description'] = LEDE
        n['priceRange'] = '$11 to $50'
        n['telephone'] = '+1-814-676-1733'
        D7 = lambda *d: ['https://schema.org/' + x for x in d]
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "name": "Regular excursions, weekends", "dayOfWeek": D7('Saturday', 'Sunday'), "opens": "11:00", "closes": "14:00", "validFrom": "2026-06-13", "validThrough": "2026-09-27"},
            {"@type": "OpeningHoursSpecification", "name": "Regular excursions, July and August Wednesdays", "dayOfWeek": D7('Wednesday'), "opens": "11:00", "closes": "14:00", "validFrom": "2026-07-01", "validThrough": "2026-08-26"},
            {"@type": "OpeningHoursSpecification", "name": "Santa Trains", "dayOfWeek": D7('Saturday', 'Sunday'), "opens": "13:00", "closes": "16:00", "validFrom": "2026-11-28", "validThrough": "2026-12-06"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "Regular fares", "value": "Coach adults $22, seniors 60+ $20, ages 2 to 12 $16, under 2 free; First Class $40; Family Special $50; $6 handling fee per order"},
            {"@type": "PropertyValue", "name": "Santa Trains 2026", "value": "Coach $27 adult, $25 senior, $21 child 1 to 12; First Class $47; all dates sold out"},
            {"@type": "PropertyValue", "name": "Line", "value": "13.5 miles, Titusville to Rynd Farm through Oil Creek State Park; 27-mile round trip"},
            {"@type": "PropertyValue", "name": "Railway Post Office", "value": "Car No. 66, built 1927, the only operating RPO in the United States per the railroad"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert mid, 'museum node'
for x in TT: x['provider'] = {"@id": mid}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-oct')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
EXTRA = ('<style id="amx-oct-css">.rtt-post.rtt-post.amx-page figure.amx-ph{margin:22px 0!important;padding:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption span{display:block;font-size:12px}'
 '.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}'
 '.rtt-post.rtt-post.amx-page .amx-show span{display:block;font-size:15px;line-height:1.5;margin-top:6px}'
 '.rtt-post.rtt-post.amx-page .amx-show + .amx-dos, .rtt-post.rtt-post.amx-page .amx-show .amx-dos{margin-top:8px!important}'
 '.rtt-post.rtt-post.amx-page #christmas .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 '.rtt-post.rtt-post.amx-page .oct-board td{font:700 15px/1.35 "Archivo",sans-serif!important;font-stretch:80%!important;letter-spacing:.01em}'
 '</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Oil Creek & Titusville Railroad: Santa Trains, rides and fares'),
             ('"arkansas-missouri"', '"oil-creek-titusville"'), ('"amx-1"', '"amx-octrr-1"'), ('"ar-springdale"', '"pa-titusville"'),
             ('"Arkansas & Missouri Railroad"', '"Oil Creek & Titusville Railroad"'), ('"Springdale"', '"Titusville"'), ('"Arkansas"', '"Pennsylvania"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + roster + trips + fares + year + kids + before + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-pennsylvania"><span aria-hidden="true">&larr;</span> All train museums in Pennsylvania</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'rtt-s1', 'look-inside', 'rtt-mp-rally', 'Bring Rally'] if (w in txt) or (w.startswith('rtt') and w in NEW)])
