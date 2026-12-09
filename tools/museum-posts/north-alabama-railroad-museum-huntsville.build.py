# North Alabama Railroad Museum (Chase, Huntsville AL), Dec 8 2026 (agent 7): A&M (amx) design, RULE ZERO + RULE ONE.
# Original: no kids mode, not Museum Verified. Kept: crumb, passport + share row, glance/contact panel, highlights, nearby,
# more links, claim box, sources, crosslinks, every true history fact. Removed: flip book, Bring Rally along, coloring link, book cards.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'north-alabama-railroad-museum-huntsville'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
ETIX = 'https://www.etix.com/ticket/v/17005/north-alabama-railroad-museum'
NA = 'https://narm.info'
IMG = NA + '/wp-content/uploads/'
SANTA = '/christmas-train-rides/alabama/santa-train-huntsville'
STAR = '/christmas-train-rides/alabama/north-star-limited-huntsville'
bk = lambda label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{ETIX}" target="_blank" rel="noopener" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
def fig(path, w, hh, alt, cap):
    return f'<figure class="amx-ph{" nax-sm" if w < 800 else ""}"><img src="{IMG}{path}" alt="{alt}" width="{w}" height="{hh}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: North Alabama Railroad Museum.</span></figcaption></figure>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
assert 'rtt-mu-pass' in row
HL = re.search(r'<ul class="rtt-mp-hl" role="list">[\s\S]*?</ul>', ORIG).group(0)
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="AL">\n' + crumb
 + '<p class="rtt-post__meta"><span>Huntsville (Chase), Alabama &middot; Updated December 8, 2026 &middot; 14 min read</span></p>'
 + '<p class="rtt-post__lede">A nursery put a depot here, two railroads shared it, and since 1966 a volunteer museum has turned the spot just east of Huntsville into its own short line: the Mercury &amp; Chase, where ALCo diesels pull the Santa Train by day and the North Star Limited after dark.</p>'
 + '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad with a museum</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mu-tag--x">Free grounds</span><span class="rtt-mu-tag rtt-mp-status">Last 2026 Christmas trains December 11 and 12; regular rides return with spring</span></p>'
 + HL + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
GRID = [('When', 'Daytime: noon, 1:30 and 3:00 pm', 'Evening: 5:45 and 7:45 pm'),
        ('2026 dates left', 'Saturday, December 12', 'Friday, December 11 and Saturday, December 12'),
        ('How long', 'About 30 to 40 minutes', 'About 45 minutes'),
        ('Regular class', 'Coaches 6082 and 6090; a present for every child 12 and under', 'None: every coach is first class'),
        ('First class', 'Coaches 4679 and the sleeper 2006; a treat and a drink for everyone, a bigger present', 'Every seat; a treat and a drink for everyone, a bigger present'),
        ('VIP Pullman 2006', 'Roomettes (a child may ride in one) and family suites; bigger present, treat and drink', 'Roomettes with a chaperone and family suites; bigger present, warm cookie and hot cocoa'),
        ('Dress code', 'Coats; the coaches are heated', 'Pajamas for the kids'),
        ('Posted base fare', '$20 regular, $30 first class', '$35 every rider')]
grid = ('<div class="amx-tbl nax-vs"><table><caption class="rtt-sr">Santa Train and North Star Limited compared, December 2026</caption><thead><tr><th scope="col"></th><th scope="col">Santa Train</th><th scope="col">North Star Limited</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>' for a, b, c in GRID) + '</tbody></table></div>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="nax-xmas-h"><h2 id="nax-xmas-h">Santa by day, pajamas by night at Chase</h2>'
 '<p>December is the busiest month on the Mercury &amp; Chase, and the museum runs two different Christmas trains from the same platform. The Santa Train is the short daytime ride: the cars are decorated inside and out, Santa visits with the children on board, and the little ones can have a picture made with him. The North Star Limited, started in the 2015 season, runs after dark under the winter sky, and Santa spends one-on-one time with each family while the kids, in pajamas, tell him everything on their lists. The first weekend, December 4 and 5, has already run, so two departures remain on Friday and five on Saturday.</p>'
 + fig('2017/02/santatrain02.jpg', 550, 413, 'Two children stand in front of a giant inflatable Santa and snowman beside the tracks at the Chase depot', 'Christmas on the platform at Chase.')
 + '<ol class="amx-list" role="list">'
 + xtrip('30', 'minutes, daytime', '<a href="' + SANTA + '">Santa Train</a>', 'Saturday, December 12, 2026 &middot; noon, 1:30 and 3:00 pm Central &middot; Chase Depot, 694 Chase Road NE',
   '<p>A short, easy ride for toddlers and first-timers in enclosed, heated coaches. Every good youngster gets a present from Santa before the day is done; the first class coaches add a treat and a drink for everyone and a bigger present for each child 12 and under. The museum&rsquo;s own comparison card times it at 30 minutes and its events page at about forty, so plan on the train being back within the hour.</p>'
   '<p class="amx-trip__fare">Posted base fares: $20 regular, $30 first class, more in the VIP Pullman; Etix adds fees. Every rider needs a ticket, whatever their age.</p>',
   bk('Santa Train tickets on Etix', 'santa') + f'<a class="amx-link" href="{SANTA}">Our Santa Train guide</a>', 'amx-trip amx-trip--xmas')
 + xtrip('45', 'minutes, after dark', '<a href="' + STAR + '">North Star Limited</a>', 'Friday, December 11 and Saturday, December 12, 2026 &middot; 5:45 and 7:45 pm Central',
   '<p>The longer, evening train and the one older kids remember. Children are encouraged to come in pajamas, Santa rides along, every child gets a gift from him and every passenger, grown-ups too, has a snack waiting. The 5:45 pm train is the kinder choice for anyone with an early bedtime.</p>'
   '<p class="amx-trip__fare">Posted base fare: $35 for every passenger, more in the VIP Pullman; Etix adds fees.</p>',
   bk('North Star Limited tickets on Etix', 'north-star') + f'<a class="amx-link" href="{STAR}">Our North Star Limited guide</a>', 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3">Daytime or evening: the museum&rsquo;s own comparison, side by side</h3>' + grid
 + '<div class="amx-show"><p><b>Sold out online? Come early anyway</b><span>The museum warns that both Christmas trains sell out very early. Any seats left over, and any seats nobody claims, are sold at the Chase Depot ticket counter 5 minutes before departure, first come, first served. You can also buy by phone from the depot: (256) 851-6276, Monday to Friday 8 am to 8 pm, Saturday 9 am to 5 pm, Sunday 1 to 6 pm.</span></p></div>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Babies pay $10 at Christmas.</b> On the Christmas trains a child 12 months or younger can ride on a lap for $10, with no seat of their own and a present all the same. Add them in the pop-up after you review your Etix cart. Lap infants cannot push a roomette or suite past its maximum number of people.</li>'
 '<li><b>No wheelchair space on the Santa Train.</b> The only wheelchair spaces, two per train, are in car 1000, and that car comes off the train for the Christmas season. Call the depot before you buy if anyone in your group needs one.</li>'
 '<li><b>Shop on the platform instead.</b> Car 1000 spends December parked across the tracks from the Chase Depot as the gift shop, open before or after your ride, cards accepted.</li>'
 '<li><b>Celebrating something?</b> For $50 the museum adds a Celebration Package to any roomette or suite in Pullman 2006: a dozen roses, chocolate covered strawberries and a bottle of sparkling juice with glasses.</li></ul>'
 + fig('2026/08/Where-to-sit-2026.jpg', 2000, 1600, 'A collage of five train interiors: blue seats in coaches 6082 and 6090, gray reclining seats in coach 4679, and the maroon roomette and suite of Pullman 2006', 'The museum&rsquo;s 2026 Christmas seating guide.')
 + '<p class="amx-note">Dates and times as published for the 2026 season on the museum&rsquo;s Etix listings; descriptions, base fares, the infant rule and car assignments from narm.info, its Christmas Season Train Rides comparison card and its Infant in Arms card, checked December 8, 2026. Live seat counts are only on Etix. Want more Christmas trains in the state? See <a href="/blog/christmas-train-ride-alabama">our guide to Christmas train rides in Alabama</a>. '
 + al('christmas-2027', 'Email me when 2027 Christmas tickets open', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('1880s', 'One of the Chase brothers, in the nursery business, rides through by train, sees a spot where two railroads run within feet of each other and buys the land. The Chase Nursery, founded in 1882, ships plants all over the country in refrigerated cars from its own sidings on both lines.'),
 ('1908', 'Mr. Chase builds the first depot, and the place takes his family&rsquo;s name.'),
 ('1920', 'The nursery builds its office on Chase Road, the building that is now the museum&rsquo;s history center.'),
 ('1937', 'After letters back and forth with the Nashville, Chattanooga &amp; St. Louis and the Southern, the Chase family rebuilds the depot to serve both railroads. Some of the old depot&rsquo;s wood still shows in the freight room.'),
 ('1966', 'The North Alabama Railroad Museum begins, built around steam locomotive No. 77.'),
 ('1971 to 1986', 'With the Southern Railway, the museum runs school trains all over north Alabama; more than 100,000 teachers and children ride.'),
 ('1984', 'As CSX retires the old NC&amp;StL line between Huntsville and Winchester, Tennessee, the museum gets the chance to buy about five miles of right of way. Members sell No. 77 to pay for it.'),
 ('About 1987', 'The museum moves to Chase. ALCo No. 484 is its only locomotive for years.'),
 ('1993', 'The Chase Nursery closes after 111 years. At its height it covered more than 1,500 acres, with a company store, an infirmary and a village for its workers.'),
 ('1997', 'On May 22 the restored Railway Post Office car is dedicated, and postal officials hand-cancel 1,500 cachet envelopes.'),
 ('1999', 'Volunteers finish 1.5 miles of donated track east to Naugher Road in the winter, making today&rsquo;s 10-mile round trip possible, and drive a golden spike.'),
 ('2008', 'Trains start running with a locomotive at each end, so nobody has to run the engine around the train and the museum can add coaches.'),
 ('2015', 'The first North Star Limited.'),
 ('2023', 'On February 15 the deed to the Chase Depot, given to the museum by Madison County, is recorded in probate court, after an Alabama Historical Commission grant paid to refurbish its roof and clear the big trees around it.'),
]
line = '''<figure class="amx-prof" aria-labelledby="nax-line-c"><svg viewBox="0 0 460 250" role="img" aria-labelledby="nax-line-t nax-line-d"><title id="nax-line-t">The Mercury &amp; Chase Railroad, Normal to Naugher Road</title><desc id="nax-line-d">A sketch of the museum line. The regular train leaves the Chase Depot and runs downhill west across Chase Road and Higdon Road, through woods with concrete animals and a culvert, to Normal, across from Alabama A&amp;M University. It then climbs back east past the depot, crosses Moores Mill Road, passes the Mercury shops, the TVA siding and Shields Road, crosses a high fill over a brook and ends at Naugher Road. About 10 miles round trip.</desc>
<path d="M24 150 C 90 168, 130 120, 188 112 S 300 96, 350 120 S 420 104, 440 96" fill="none" stroke="#231c19" stroke-width="5"/>
<path d="M24 150 C 90 168, 130 120, 188 112 S 300 96, 350 120 S 420 104, 440 96" fill="none" stroke="#f8f4ee" stroke-width="1.5" stroke-dasharray="6 8"/>
<path d="M24 196 L440 196" stroke="#5b8ca0" stroke-width="3" stroke-dasharray="3 6"/>
<g class="amx-svg-dot"><circle cx="24" cy="150" r="8"/><circle cx="96" cy="158" r="4"/><circle cx="188" cy="112" r="9"/><circle cx="236" cy="104" r="4"/><circle cx="278" cy="102" r="5"/><circle cx="350" cy="120" r="4"/><circle cx="440" cy="96" r="8"/></g>
<g class="amx-svg-l"><text x="24" y="132" text-anchor="start">Normal</text><text x="96" y="184" text-anchor="middle">Higdon Rd</text><text x="188" y="90" text-anchor="middle">Chase Depot</text><text x="236" y="130" text-anchor="middle">Moores Mill</text><text x="290" y="82" text-anchor="middle">Mercury shops</text><text x="350" y="146" text-anchor="middle">Shields Rd</text><text x="440" y="80" text-anchor="end">Naugher Rd</text><text x="232" y="218" text-anchor="middle">Norfolk Southern main line, beside the depot</text></g>
<g class="amx-svg-trip"><path d="M24 30H188" stroke="#8c1005" stroke-width="6"/><text x="26" y="22">west, downhill</text><path d="M188 50H440" stroke="#1f3326" stroke-width="6"/><text x="438" y="44" text-anchor="end">east, newer track</text></g></svg>
<figcaption id="nax-line-c">The museum&rsquo;s five miles, drawn from its own ride description. A sketch, not to scale. Normal was once a regular stop for college students.</figcaption></figure>'''
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="nax-story-h"><h2 id="nax-story-h">A nursery, two railroads and one small depot</h2>'
 '<p>Chase exists because of plants. The Chase Nursery grew into one of the largest in the Southeast, sending flowers and live stock to much of the eastern United States, and it needed a railroad going every direction. It got two: the Southern, running between Memphis and Chattanooga, and the Nashville, Chattanooga &amp; St. Louis, which ran from Decherd, Tennessee, to Gadsden with the help of a ferry boat across the Tennessee River from Hobbs Island down to Guntersville. Because the little depot served both companies, it was a union depot, and the museum believes it may be the smallest one left in the country. It has also been a U.S. Post Office and nursery storage. When the museum took it over, volunteers put back the two waiting rooms, the freight room and the agent&rsquo;s office with its ticket window, and raised a train order semaphore worked by levers inside the building.</p>'
 '<p>The museum&rsquo;s own early years were mainline years. Members worked hard to get steam engine No. 77 running for excursions, and for more than two decades they sponsored trips, usually to Chattanooga, behind engines like Southern No. 4501 and later Norfolk &amp; Western No. 1218. Then came the trade that defined the place: No. 77 for a railroad of its own. The stretch of the NC&amp;StL&rsquo;s historic Huntsville Branch they bought became the Mercury &amp; Chase Railroad, named for two stops that were once on the line.</p>'
 + line +
 '<dl class="amx-roster nax-time">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 '<p>All of it is the work of more than one hundred volunteers, who in the museum&rsquo;s words put in long hours of grueling work in every weather. Eagle Scouts have helped restore equipment, landscape the grounds and build the accessible loading platform, and the museum paid to rebuild and repave its three-track crossing so wheelchairs and strollers roll across smoothly. NARM still lives on ride income and visitors&rsquo; donations.</p>'
 + fig('2025/08/CHASE-DEPOT-IMAGE.jpg', 1024, 340, 'The small cream and green Chase Depot with its tile roof and a train order signal beside it', 'The 1937 Chase Depot, where you pick up tickets.')
 + '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A union depot the size of a house, and five miles of track to go with it</h2><p>By the museum&rsquo;s account the Chase Depot is the smallest union depot in the United States, and few volunteer museums this size also own and run their own piece of historic railroad.</p></aside>')

DM = [('Chase Depot', 'Built in 1937 for two railroads at once, and still where you pick up train tickets.'),
      ('Southern caboose X3087', 'A 1947 steel bay window caboose near the entrance, donated by the Lurleen B. Wallace Center in Decatur and trucked about 30 miles here. Members stripped years of non-railroad paint inside; it is set up as crews lived and worked in it and opened when volunteers are on site. Its QR code plays a video.'),
      ('Railway Post Office car 3585', 'Built in 1928 by Bethlehem Steel for the Cincinnati, New Orleans &amp; Texas Pacific, worked by postal clerks into the 1950s, last in the Carolinas. Restoration began in 1991 and uncovered oak sorting boxes under layers of paint. The western half now holds a model train layout.'),
      ('Hugh Dudley Railroad History Center', 'The 1920 Chase Nursery office at 708 Chase Road, bought in the 1990s, re-roofed in metal by members and named for a founding member. Lanterns, bells, signs and signals, the members&rsquo; library and the old payroll safe with its pay window; usually open on ride days.'),
      ('Plevna Depot', 'A small wooden whistle stop shelter beside the loading platform, where riders once waited to flag down the train. Its outside is being restored.'),
      ('Boxcab No. 11', 'Built in 1926 with an ALCo body, General Electric motors and an Ingersoll-Rand engine, a forerunner of the diesels that ended steam. Union Carbide donated it on July 28, 1977. The museum says it is one of only two boxcabs left with end doors; a National Railway Historical Society heritage grant paid for much of its restoration.'),
      ('Ice bunker reefer 63601', 'A 1930s style refrigerator car cooled by blocks of ice, now fitted with a screen for museum talks and Operation Lifesaver safety programs.')]
ROSTER = [('ALCo S-2 No. 484', '1949, in service', 'One of seven built in June 1949 for the Lackawanna (482 to 488), renumbered 543 in the Erie-Lackawanna merger, then sold to Reynolds Aluminum in Sheffield, Alabama, which donated it in the late 1970s. It was pulled out of the dirt past the end of a plant track, brought back by volunteer Ed Martin and crew, and painted in NC&amp;StL colors with Mercury &amp; Chase lettering. It got roller bearing wheel sets, and after cylinder and turbocharger trouble found in 2013 the museum rebuilt it in its own shop.'),
          ('ALCo RSD-1 No. 8652', '1945, in service', 'Built for the U.S. Army, a sister to units sent overseas under Lend-Lease, and still pulling excursions.'),
          ('ALCo S-2 No. 213', '1941, in service', 'Built for the Manufacturers Railway; with 8652 it took over the daily work when 484 went into reserve in 2007.'),
          ('ALCo S-4 No. 1534', '1952, not in service', 'A Santa Fe switcher on the display track.'),
          ('Coaches 6082, 6090, 6072', '1939, 1940, 1947', 'Stainless steel, 60-seat coaches the Budd Company built for the Pennsylvania Railroad, later run by Amtrak, which sold 6082 and 6090 to the museum.'),
          ('Coaches 4679 and 4673', '1926', 'Southern Railway heavyweight coaches built by Pullman, 46 seats each; 4679 is a first class car at Christmas.'),
          ('Baggage car 139', '1924', 'An ex-Southern car that now powers the train and rides with its doors open and depot benches inside, the car for wind in your hair. A 150,000 watt quiet generator is going in so the coaches can lose their noisy individual generators.'),
          ('Car 1000', '1945', 'Built as an Army hospital car, later used by the Air Force&rsquo;s Strategic Air Command, then remodeled as a diner. It carries the gift shop and the two wheelchair spaces.'),
          ('Pullman 2006, Ocmulgee River', '1949 Southern sleeper', 'The crown jewel: 10 roomettes (9 sold) and 3 bedroom suites, named for a river south of Atlanta. It rides as the VIP car.')]
museum = ('<section class="rtt-mp-sec amx amx-cars" id="museum" aria-labelledby="nax-mus-h"><h2 id="nax-mus-h">Inside the gate at Chase</h2>'
 '<p>You can walk the museum for free. The pedestrian gate is open every day during normal daylight hours, even when the parking lot gates are closed, and tour sheets, brochures and ride schedules wait in the green waybill box on the north side of the depot. More than thirty major pieces of rolling stock line the tracks: baggage cars, heavyweight and stainless steel coaches, box cars, a flat car, a GATX tank car, a reefer and cabooses. Volunteers are on hand Wednesday and Saturday mornings. A pavilion with tracks on both sides and a train observation platform beside the busy Norfolk Southern main line make good places to wait for a freight, and the restrooms are next to the pavilion.</p>'
 '<div class="amx-show"><p><b>Friday guided tours</b><span>Every Friday the museum offers 55-minute guided tours that open exhibits normally locked: inside the Chase and Plevna depots, a 1939 coach (they will take your picture with your phone), the 1947 caboose, the 1949 Pullman sleeper and the 1928 mail car, plus the outside of the Army diesel and the boxcab. Tours leave every half hour from 9:00 to 11:30 am. Adults $5, children 5 to 12 $2, babies free; cash or card.</span></p></div>'
 + fig('2025/08/213-cropped.jpg', 951, 720, 'A red and yellow ALCo switcher with striped pilot and a string of garland along its walkway', 'ALCo No. 213 dressed for the season.')
 + '<h3 class="amx-h3">The engines and cars on the roster</h3>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n, c, d in ROSTER) + '</dl>'
 '<p>Two wooden cabooses were lost to fire, X90 most recently in 2019. A 1911 Pennsylvania Railroad sleeper, Villa Real, is privately owned and stored at the Illinois Railway Museum.</p>'
 '</section><aside class="amx amx-dm" aria-label="Don&rsquo;t miss at Chase"><div class="rtt-mp-dm"><p class="rtt-mu-k">Don&rsquo;t miss</p><ol class="rtt-mp-dm__list" role="list">'
 + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in DM) + '</ol></div></aside>')

# ---------------------------------------------------------------- 3. Other rides
TRIPS = [('10', 'miles, round trip', 'regular', 'Regular excursions', 'Scheduled days from April through December, a little over 1 hour',
  'The full length of the line. The train leaves Chase and drifts downhill west across Chase Road and Higdon Road; watch the woods for the museum&rsquo;s concrete animals, then the concrete porpoise and frog at the culvert, and real horses and deer. At Normal, across from Alabama A&amp;M, it pauses before climbing back past the depot, a store and saloon front a neighbor built just for riders, the Moores Mill Road crossing (long, loud horns) and the Mercury shops. East of the TVA siding and Shields Road you ride the newer track over a high fill above a brook, with cotton fields in the distance, to the end at Naugher Road. Expect three coaches, the open baggage car, the diner or the Pullman and an ALCo at each end.',
  'Posted: $15 adults, $10 children under 12; babies in arms who do not need a seat ride free. Pullman 2006 priced separately.'),
 ('40', 'minutes', 'easter', 'Peter Cottontail Express', 'Opens every season in spring',
  'Children visit Peter Cottontail and his helpers, parents get pictures before or during the ride, and every youngster gets a treat. A shorter, gentle ride.',
  'Posted: $20 every passenger, ticket required for all ages; lap infants $5.'),
 ('45', 'minutes', 'pumpkin', 'Punkin&rsquo; Pickin&rsquo; Extravaganza', 'October',
  'The train runs down the hill to Normal, everyone gets off and walks to the pumpkin patch, and each child picks a pumpkin small enough to carry home in the plastic bag provided. It sells out, so book early.',
  'Posted: $20 every passenger, ticket required for all ages; lap infants $5.'),
 ('6', 'themed trains', 'themed', 'Themed full-length rides', 'Spring through fall',
  'The Spring Fling Special, a Mother&rsquo;s Day train with a flower for mom and a photo by the locomotive (the price list calls it the Mother &amp; Son Special), the Father&rsquo;s Day Special, the summer Flip Flop Fun Run that heads east first, Magic on the Mercury &amp; Chase with a live owl at the platform and a magician aboard, and the Fall Color Special through the turning woods. The price list also names a North Alabamian.',
  'Posted: $15 adults, $10 children under 12.')]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="nax-rides-h"><h2 id="nax-rides-h">Riding the Mercury &amp; Chase the rest of the year</h2>'
 '<p>Outside December the museum runs a full calendar from spring into fall. Trains do not run every day; the Etix listings are the true timetable, and 2027 dates were not posted on December 8, 2026. Your ticket lists your car and seat numbers.</p>'
 + fig('2017/02/P3310046.jpg', 1600, 1200, 'A child sits beside a costumed Easter bunny on a flower-trimmed baggage cart in front of red ALCo locomotive 484', 'Peter Cottontail Express day at Chase.')
 + '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, name, k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>', al(key)) for n, u, key, name, k, body, fare in TRIPS)
 + '</ol>'
 '<h3 class="amx-h3">Kindergarten and first grade field trips</h3>'
 '<p>Between 1971 and 1986 the museum put more than 100,000 schoolchildren on trains across north Alabama. Today the program happens at Chase and is only for kindergarten and first grade: a caboose tour with someone who can tell what life in a caboose was like, the mail car and its model layout, a funny but useful railroad safety movie and, the highlight, a ride on the real train. The 2027 dates are Tuesday April 20, Wednesday April 21 and Thursday April 22, at 9:15 and 10:15 am. It costs $15 for each child, parent and chaperone; teachers ride free with a class of at least 15. Teachers and administrators contact Chairwoman Kelly Stenson at <a href="mailto:gkstenson@charter.net">gkstenson@charter.net</a>. The museum is closed to the public during these programs.</p>'
 '<p class="amx-note">The museum says that because of its full summer and fall schedule it no longer hosts birthday parties, private field trips or private rentals. Fares from the museum&rsquo;s Train Ride, Self-Guided Tour Prices page and event descriptions from its Special Events page, checked December 8, 2026. Prices are subject to change and fees may apply.</p></section>')

cars = ('<section class="rtt-mp-sec amx" id="fares" aria-labelledby="nax-fares-h"><h2 id="nax-fares-h">Fares, car by car</h2>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">North Alabama Railroad Museum posted fares, checked December 8, 2026</caption><thead><tr><th scope="col">Ride</th><th scope="col">Adult</th><th scope="col">Child</th><th scope="col">Lap baby</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Santa Train, regular</th><td>$20</td><td>$20</td><td>$10</td><td>Coaches 6082 and 6090; everyone needs a ticket</td></tr>'
 '<tr><th scope="row">Santa Train, first class</th><td>$30</td><td>$30</td><td>$10</td><td>Coaches 4679 and 2006, treat and drink, bigger present</td></tr>'
 '<tr><th scope="row">North Star Limited</th><td>$35</td><td>$35</td><td>$10</td><td>Evening, all first class, snack for all</td></tr>'
 '<tr><th scope="row">Easter and pumpkin trains</th><td>$20</td><td>$20</td><td>$5</td><td>Ticket for every rider</td></tr>'
 '<tr><th scope="row">Regular excursion</th><td>$15</td><td>$10</td><td>$0</td><td>Child means under 12</td></tr>'
 '</tbody></table></div>'
 '<p>Pullman 2006 roomettes and suites are priced separately and vary widely by train, room and seating, so check the exact price on Etix. A lap baby is 12 months or younger. Etix adds fees to the posted fares. All ticket sales are final and non-refundable, and the museum&rsquo;s email address cannot be used to make or change reservations. Cards accepted: Visa, Mastercard and Discover.</p>'
 + fig('2025/08/Sleeper-2006-smaller.jpg', 2016, 1512, 'The long fluted stainless steel side of Pullman sleeper 2006 inside the museum work shed', 'Pullman sleeper 2006, the Ocmulgee River, in the shop.')
 + '</section>')

SEASONS = [('christmas-2027', 'Santa Train and North Star Limited 2027', True), ('easter', 'Peter Cottontail Express 2027', False), ('regular', 'Regular and themed excursions 2027', False), ('pumpkin', 'Punkin&rsquo; Pickin&rsquo; Extravaganza 2027', False)]
NAMES = {'christmas-2027': 'NARM Santa Train and North Star Limited 2027', 'santa': 'NARM Santa Train', 'north-star': 'NARM North Star Limited', 'easter': 'NARM Peter Cottontail Express 2027',
         'regular': 'NARM regular excursions 2027', 'pumpkin': 'NARM Punkin Pickin Extravaganza 2027', 'themed': 'NARM themed excursions 2027'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="nax-year-h"><h2 id="nax-year-h">The Chase calendar, Easter to Christmas</h2>'
 '<p>The pattern the museum follows every year, from its own pages. Exact dates appear on Etix as each season goes on sale.</p>'
 '<ul class="amx-cal" role="list"><li><b>Spring</b><span>The Peter Cottontail Express opens the season, then the Spring Fling Special.</span></li>'
 '<li><b>April</b><span>School field trips for kindergarten and first grade; April 20 to 22 in 2027.</span></li>'
 '<li><b>May and June</b><span>Mother&rsquo;s Day and Father&rsquo;s Day trains.</span></li>'
 '<li><b>Summer</b><span>The Flip Flop Fun Run and Magic on the Mercury &amp; Chase.</span></li>'
 '<li><b>October</b><span>Punkin&rsquo; Pickin&rsquo; Extravaganza and the Fall Color Special.</span></li>'
 '<li><b>December</b><span>Santa Train by day and North Star Limited by night, the first two weekends in 2026.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="nax-alert-h"><h3 id="nax-alert-h">Get a nudge when Chase tickets go on sale</h3><p>The Christmas trains and the pumpkin train are the ones that go fast. Choose what you want and we send one email the day sales open.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the date</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">The note comes from Rally Takes the Train, not from the museum, and covers only the trains you pick. Unsubscribe with a single click. <a href="/privacy">Our privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="nax-kids-h"><h2 id="nax-kids-h">Picking a NARM ride by age</h2>'
 '<ul class="amx-age" role="list"><li><b>Babies</b><span>Free on a lap on regular rides; $10 on the Christmas trains and $5 on the Easter and pumpkin trains, with a present at Christmas. Strollers are stored before boarding, so bring a carrier.</span></li>'
 '<li><b>Toddlers to 5</b><span>The daytime Santa Train or the Peter Cottontail Express, both under an hour. Warn them about the whistles: the museum notes they can startle very young children.</span></li>'
 '<li><b>5 to 8</b><span>The North Star Limited at 5:45 pm in pajamas, the pumpkin train, or a Friday guided tour with the caboose and the mail car.</span></li>'
 '<li><b>Train-mad kids of any age</b><span>A regular 10-mile excursion with a seat in the open baggage car, then the observation platform to watch Norfolk Southern freights roll by.</span></li></ul>'
 + fig('2025/08/4679-Paint.jpg', 1600, 1200, 'Green Southern Railway heavyweight coach 4679 freshly painted on the track under tall trees', 'Coach 4679, a first class car on the Santa Train.')
 + '<ul class="amx-dos" role="list"><li><b>Hold hands near the rails.</b> Rails are slippery, so no balancing on them, no pennies on them, and no climbing on the equipment. Children under 12 must be helped on and off any platform with handrails.</li>'
 '<li><b>Every child rides with an adult.</b> The special trains are made for families, and the museum requires an adult with every child.</li>'
 '<li><b>Wear shoes with good grip</b> and comfortable casual clothes for the platform and the train.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Grounds open for self-guided tours; volunteers on site Wednesday and Saturday mornings</dd>', '<dd>Pedestrian gate open every day in daylight for self-guided tours; volunteers on site Wednesday and Saturday mornings; guided tours Fridays 9:00 to 11:30 am</dd>'),
             ('<dd>Walking the grounds is free; train rides are ticketed</dd>', '<dd>Walking the grounds is free; Friday guided tour $5 adults, $2 ages 5 to 12; rides $15 and $10, Christmas trains $20 to $35 plus fees</dd>'),
             ('<dd>Scheduled excursions April to December, about 10 miles round trip; buy tickets on the museum&#x27;s website</dd>', '<dd>Scheduled excursions April to December, 10 miles round trip, a little over an hour; tickets on Etix or by phone at the depot</dd>'),
             ('<dd>About 1 hour to walk the grounds, plus about 1.5 hours for a train ride</dd>', '<dd>About 1 hour to walk the grounds, plus about 1.5 hours for a regular ride and boarding; Christmas trains 30 to 45 minutes</dd>'),
             ('<dd>An accessible loading platform; coach No. 1000 loads wheelchairs, with 2 spaces when it is on the train.</dd>', '<dd>An accessible loading platform and a repaved crossing; car 1000 holds the only 2 wheelchair spaces and is not on the Christmas trains. Handicap parking near the depot.</dd>'),
             ('checked October 19, 2026. Confirm before you go.', 'checked December 8, 2026. Confirm before you go.')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
MAP = 'https://maps.app.goo.gl/vLonaZJGpeCijUuG7'
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="nax-before-h"><h2 id="nax-before-h">Before you turn onto Chase Road</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Finding Chase.</b> From the light at U.S. 72 and Moores Mill Road, go north 0.9 mile on Moores Mill (you cross two sets of tracks, so watch for trains), turn left on Chase Road and drive half a mile; the depot is on the left. From town, take Meridian Street north to Alabama A&amp;M and turn right on Chase Road. Most GPS units list the museum under attractions. ' + ext(MAP, 'Map from the museum') + '</li>'
 '<li><b>Parking is free,</b> with handicap spaces near the depot. If the lot gates are shut on a non-ride day, use the pedestrian gate.</li>'
 '<li><b>Arrive at least 30 minutes early</b> and pick up your tickets at the Chase Depot window.</li>'
 '<li><b>No outside food or drink</b> on the train; you are riding antiques. The pavilion picnic tables are fine before or after.</li>'
 '<li><b>Animals:</b> only certified service animals ride.</li>'
 '<li><b>Photos are welcome,</b> but stay well away from the Norfolk Southern main line south of the depot, which carries long, fast freights. Professional photographers need a signed permission form from a NARM board member or officer, good for a year. Museum members may photograph riders for the newsletter and social media; tell them if you would rather not.</li>'
 '<li><b>Closed now and then.</b> The museum sometimes closes to the public for private events and during school programs, so call before a long drive. Security cameras watch the grounds.</li></ul>'
 + panel + '</section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
share = (f'<aside class="amx amx-share" aria-labelledby="nax-share-h" data-ke-skip><img src="{IMG}2025/08/Baggage-Car-139-2018.jpg" alt="Black Southern Railway baggage car 139 lettered Railway Express Agency on a track beside an old brick warehouse" width="1024" height="768" loading="lazy" decoding="async"><div><h2 id="nax-share-h">Planning this with grandparents or friends?</h2><p>The last Christmas departures, the day and night comparison and the fares, all in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

# ---------------------------------------------------------------- kept from the original
more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (NA + '/christmas-season-train-rides/', 'NARM: Christmas Season Train Rides'), (NA + '/sample-page/events/train-ride-tour-and-event-prices/', 'NARM: Train Ride and Self-Guided Tour Prices'),
    (NA + '/special-events/', 'NARM: Special Events'), (NA + '/train-excursions-on-the-mercury-chase-railroad/', 'NARM: Train Excursions on the Mercury &amp; Chase'),
    (NA + '/the-restored-chase-depot-and-static-disiplays/', 'NARM: The Restored Chase Depot'), (NA + '/museum-equipment-roster/', 'NARM: Museum Equipment Roster'),
    (NA + '/completed-museum-projects/', 'NARM: Completed Projects'), (NA + '/ongoing-museum-projects/', 'NARM: Ongoing Projects'),
    (NA + '/friday-guided-museum-tours/', 'NARM: Friday Guided Museum Tours'), (NA + '/the-school-program/', 'NARM: School Field Trip Program'),
    (NA + '/how-to-find-us/', 'NARM: How to Find Us'), (ETIX, 'NARM tickets on Etix')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Facts come from the museum&rsquo;s own website, its Christmas comparison and seating cards, its ticket listings and social pages and, for history, Wikipedia. First written October 19, 2026; rides, fares and policies checked again December 8, 2026. Photos are the museum&rsquo;s own.')

FAQ = [
 ('Where is the North Alabama Railroad Museum?', 'At 694 Chase Road NE, Huntsville, Alabama 35811, in the Chase community just east of the city. The Chase Depot is the center of the site and the train boards at its platform. From U.S. 72, take Moores Mill Road north 0.9 mile and turn left on Chase Road for half a mile. Parking is free.'),
 ('When is the North Star Limited in Huntsville in 2026?', 'The 2026 North Star Limited runs Friday, December 4 and 11 and Saturday, December 5 and 12, at 5:45 and 7:45 pm. On December 8, only the December 11 and 12 trains were still ahead. It is about 45 minutes long, kids wear pajamas, Santa rides along and every child gets a gift.'),
 ('When is the Santa Train in Huntsville?', 'The daytime Santa Train ran Saturday, December 5, 2026, and runs again Saturday, December 12, at noon, 1:30 and 3:00 pm from the Chase Depot. It is a short ride of about 30 to 40 minutes with Santa on board and a present for every child 12 and under.'),
 ('What is the difference between the Santa Train and the North Star Limited?', 'The Santa Train runs in daylight, takes about 30 minutes and has regular class coaches (6082 and 6090) plus first class. The North Star Limited runs at night for about 45 minutes, every coach is first class with a treat and drink for everyone, and the kids wear pajamas. Both carry the VIP Pullman 2006.'),
 ('How much are North Alabama Railroad Museum Christmas train tickets?', 'The museum posts base fares of $20 regular and $30 first class on the Santa Train and $35 on the North Star Limited, with the VIP Pullman priced separately. Etix adds fees. A lap baby 12 months or younger is $10 on the Christmas trains, and every other rider needs a full ticket.'),
 ('How do I buy North Alabama Railroad Museum tickets?', 'Online on the museum&rsquo;s Etix page, linked from the Buy Tickets button on narm.info, or by phone at the Chase Depot, (256) 851-6276: Monday to Friday 8 am to 8 pm, Saturday 9 am to 5 pm, Sunday 1 to 6 pm. Sales are final. Any unsold or unclaimed seats go on sale at the depot counter 5 minutes before departure.'),
 ('How much is a regular train ride at the North Alabama Railroad Museum?', 'The posted fare for a regular full-length excursion is $15 for adults and $10 for children under 12. Babies in arms who do not need a seat ride free on regular trips. The Peter Cottontail Express and the Punkin&rsquo; Pickin&rsquo; Extravaganza are $20 for every rider.'),
 ('What is the Huntsville train ride schedule?', 'The museum runs scheduled trains from April through December, not every day. Regular trips run 10 miles round trip and take a little over an hour; shorter trips take about 35 minutes. The dates for each event appear on Etix and in the waybill box at the depot, and 2027 dates were not posted as of December 8, 2026.'),
 ('What upcoming events does the North Alabama Railroad Museum have?', 'Each year runs from the Peter Cottontail Express in spring through the Spring Fling Special, Mother&rsquo;s Day and Father&rsquo;s Day trains, the Flip Flop Fun Run, Magic on the Mercury &amp; Chase, the October Punkin&rsquo; Pickin&rsquo; Extravaganza and Fall Color Special, to the Santa Train and North Star Limited in December.'),
 ('Does the North Alabama Railroad Museum run a fall color special?', 'Yes. The Fall Color Special is a full-length, 10-mile ride of a little over an hour through the turning woods on the Mercury &amp; Chase, at the regular excursion fare. October also brings the Punkin&rsquo; Pickin&rsquo; Extravaganza, where kids pick a pumpkin at Normal.'),
 ('Is the North Alabama Railroad Museum free?', 'The grounds are. The pedestrian gate is open every day during daylight for a free self-guided walk, with tour sheets in the waybill box on the north side of the depot. Friday guided tours cost $5 for adults and $2 for children 5 to 12, and train rides are ticketed. Donations keep the museum going.'),
 ('What are the North Alabama Railroad Museum hours?', 'The grounds are open daily in daylight hours for self-guided tours. Volunteers are on site Wednesday and Saturday mornings, guided tours run Fridays from 9:00 to 11:30 am, and some displays open only on ride days. The museum occasionally closes for private events and school programs.'),
 ('Do babies need a ticket on the Huntsville Christmas train?', 'Yes. On the Santa Train and the North Star Limited every rider needs a ticket. A child 12 months or younger can ride on a lap for $10 with no assigned seat and still gets a present. On regular trips a baby who does not need a seat rides free.'),
 ('Is the North Alabama Railroad Museum train wheelchair accessible?', 'The museum has an accessible loading platform and a repaved three-track crossing, but the only two wheelchair spaces are in car 1000, which is not on every train and is off the train for the Christmas season. You must choose a wheelchair space when you buy, so call (256) 851-6276 first.'),
 ('Can I have a birthday party on the train in Huntsville?', 'Not anymore. The museum says that because of its full schedule it no longer hosts birthday parties, private field trips or private rentals. For a celebration on a regular ride, it offers a $50 Celebration Package for roomettes and suites in Pullman 2006, with roses, chocolate covered strawberries and sparkling juice.'),
 ('Does the North Alabama Railroad Museum have a gift shop?', 'Yes, in car 1000. When the car rides with the train you shop on board; at Christmas it is parked across the tracks from the Chase Depot and opens before and after rides. Cards are accepted.'),
 ('Can you take photos at the North Alabama Railroad Museum?', 'Yes, from the ground and from equipment platforms with handrails, at your own risk. Stay off the rails and away from the Norfolk Southern main line. Professional photographers and videographers need a permission form signed by a board member or officer.'),
 ('How can I join or volunteer at the North Alabama Railroad Museum?', 'Adults 18 and up can join for $25 a year, or $30 for a family, and receive the members&rsquo; newsletter White Flags and Full Steam. Apply online at narm.info, by email to narm-mail@comcast.net, or at the depot on a Wednesday or Saturday morning.'),
 ('What train museums are near the North Alabama Railroad Museum?', 'The Historic Huntsville Depot is about 5 miles away downtown. The Decatur Historic Railroad Depot is about 28 miles west and the Scottsboro Railroad Depot Museum about 30 miles east. Across the Tennessee line, the Cowan Railroad Museum is about 40 miles from Chase.'),
]
strip = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">North Alabama Railroad Museum: <em>{len(FAQ)} questions from Huntsville parents</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Santa Train and North Star Limited'), ('story', 'How Chase got its depot'), ('museum', 'Inside the gate'), ('rides', 'Rides the rest of the year'),
    ('fares', 'Fares by car'), ('year', 'The year and ticket alerts'), ('kids', 'Rides by age'), ('before', 'Before you go'), ('nearby', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'The North Alabama Railroad Museum keeps the 1937 Chase Depot, a union depot for two railroads, and runs its own Mercury & Chase Railroad east of Huntsville, home of the Santa Train and North Star Limited.'
PL = {"@type": "Place", "name": "Chase Depot", "address": {"@type": "PostalAddress", "streetAddress": "694 Chase Road NE", "addressLocality": "Huntsville", "addressRegion": "AL", "postalCode": "35811", "addressCountry": "US"}}
def trip(key, name, desc, offers, dur):
    return {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "provider": {"@id": f"{U}#museum"}, "itinerary": PL, "url": ETIX, "duration": dur,
            "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": ETIX} for n, p in offers]}
TT = [trip('santa', 'Santa Train', 'Daytime Christmas train of about 30 to 40 minutes with Santa on board and a present for every child 12 and under; Saturdays, December 5 and 12, 2026, at noon, 1:30 and 3:00 pm.', [('Regular class', 20), ('First class', 30), ('Lap infant 12 months and under', 10)], 'PT40M'),
      trip('north-star', 'North Star Limited', 'Evening pajama Christmas train of about 45 minutes with Santa aboard, a gift for each child and a snack for every rider; December 4, 5, 11 and 12, 2026, at 5:45 and 7:45 pm.', [('Every passenger', 35), ('Lap infant 12 months and under', 10)], 'PT45M'),
      trip('regular', 'Mercury & Chase regular excursion', 'Ten-mile round trip from the Chase Depot west to Normal and east to Naugher Road behind ALCo diesels, on scheduled days April to December.', [('Adult', 15), ('Child under 12', 10)], 'PT1H10M')]
museum_id = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:00:00-08:00'; n['description'] = LEDE
    if 'Museum' in ts:
        museum_id = n.get('@id')
        n['description'] = LEDE
        n['priceRange'] = 'Free grounds; rides $10 to $35'
        n['telephone'] = '+1-256-851-6276'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "Friday guided tours", "dayOfWeek": "https://schema.org/Friday", "opens": "09:00", "closes": "12:25"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "Admission", "value": "Self-guided grounds tour free; Friday guided tour $5 adults, $2 children 5 to 12"},
            {"@type": "PropertyValue", "name": "Regular excursion", "value": "$15 adults, $10 children under 12, babies in arms free"},
            {"@type": "PropertyValue", "name": "Santa Train 2026", "value": "$20 regular, $30 first class, $10 lap infant; fees extra"},
            {"@type": "PropertyValue", "name": "North Star Limited 2026", "value": "$35 every rider, $10 lap infant; fees extra"},
            {"@type": "PropertyValue", "name": "Locomotives in service", "value": "ALCo S-2 484, ALCo S-2 213, ALCo RSD-1 8652"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert museum_id
for t in TT: t['provider'] = {"@id": museum_id}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-narm')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
P = '.rtt-post.rtt-post.amx-page '
EXTRA = ('<style id="amx-narm-css">' + P + 'figure.amx-ph{margin:22px 0!important;padding:0!important}'
 + P + 'figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 + P + 'figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}'
 + P + '.amx-share img{object-fit:cover}' + P + 'figure.nax-sm{max-width:560px}'
 + P + '.nax-vs td,' + P + '.nax-vs td:nth-child(2),' + P + '.nax-vs td:nth-child(3){font:600 14px/1.45 "Nunito",sans-serif!important;white-space:normal!important;color:#231c19!important;text-align:left!important}'
 + P + '.nax-vs thead th{color:#f8f4ee!important}'
 + P + '.nax-vs tbody th{white-space:nowrap}'
 + P + '.nax-time dt b{white-space:nowrap}'
 + P + '.amx-show span{display:block;font-size:15px;line-height:1.5;margin-top:6px}'
 + P + '#christmas .amx-trip__n span,' + P + '#rides .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 + P + '.amx-prof svg text{font-size:12px}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'North Alabama Railroad Museum: Santa Train, North Star Limited and rides from Chase'),
             ('"arkansas-missouri"', '"north-alabama"'), ('"amx-1"', '"amx-narm-1"'), ('"ar-springdale"', '"al-huntsville-santa"'),
             ('"Arkansas & Missouri Railroad"', '"North Alabama Railroad Museum"'), ('"Springdale"', '"Huntsville"'), ('"Arkansas"', '"Alabama"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + museum + trips + cars + year + kids + before + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-alabama"><span aria-hidden="true">&larr;</span> All train museums in Alabama</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'Barnes'] if w in txt], [w for w in ['rtt-s1', 'look-inside', 'rtt-mp-rally', 'amazon.com'] if w in NEW])
