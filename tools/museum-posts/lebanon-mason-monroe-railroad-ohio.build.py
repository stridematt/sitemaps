# Lebanon Mason Monroe Railroad (Ohio), Dec 8 2026: A&M design (amx) around a Museum Verified page with kids mode.
import re, json, html as H, os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
SLUG = 'lebanon-mason-monroe-railroad-ohio'
PAGE = 'https://www.rallytakesthetrain.com/museums/' + SLUG
o = open(W + 'orig.html').read()
am = open('/home/claude/museum-work/ref/am.html').read()
NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
AFF = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB = 'https://fareharbor.com/embeds/book/lebanonrr/items/'
def fh(pk, av=None):
    return FHB + f'{pk}/' + (f'availability/{av}/book/' if av else 'calendar/2026/12/') + '?' + AFF
def bk(href, label, k, cls='amx-btn amx-btn--go'):
    return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{NT}</a>'
def ext(href, label, cls='amx-link'):
    return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
al = lambda k, label='Email me when 2027 dates open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
CDN = 'https://cdn.filestackcontent.com/'
def fig(h, w, hh, alt, cap, rs=1600):
    return (f'<figure class="amx-ph"><img src="{CDN}resize=width:{rs}/{h}" width="{w}" height="{hh}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: LM&amp;M Railroad</span></figcaption></figure>')
RIDE = '/christmas-train-rides/ohio/north-pole-express-lebanon'
L = 'https://lebanonrr.com'
def rep1(s, a, b):
    assert s.count(a) == 1, a[:80]
    return s.replace(a, b)
def sec(key):
    i = o.find(f'<section class="rtt-mp-sec rtt-rv" aria-labelledby="{key}">'); assert i > 0, key
    j = o.find('</section>', i) + 10
    assert o[i + 10:j].count('<section') == 0, key
    return o[i:j]
def amxify(s):
    return s.replace('<section class="rtt-mp-sec rtt-rv"', '<section class="rtt-mp-sec rtt-rv amx amx-kept"', 1)

# ---------- top kept verbatim: crumb, toggle, Rally's Train Explorer, certificate, panel, passport, own coloring book ----------
fb = o.find('<!-- /rtt-post: flip book sits outside the article styles -->')
cut = o.rfind('<div class="rtt-mp-adult">', 0, fb)
top = o[:cut]
top = rep1(top, 'Updated October 19, 2026 &middot; 18 min read', 'Updated December 8, 2026 &middot; 20 min read')
top = rep1(top, 'Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.', 'Hours and prices as the museum posts them, checked December 8, 2026. Confirm before you go.')
top = rep1(top, 'Themed train rides year round; check the ride calendar for dates', 'North Pole Express daily December 13 to 23, 2026; themed rides year round')
top = rep1(top, '<h2 data-say>I ride a train in my book, too!</h2><p data-say>In my book, I take my very first train ride to visit my grand-paw-rents, and the big train steps are so tall that Dad gives me a boost. At the LM&amp;M,',
           '<h2 data-say>Color the LM&amp;M trains at home</h2><p data-say>At the LM&amp;M,')
top = rep1(top, '<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener">Get the book</a>', '')
top = rep1(top, '<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791348614/Rally_Takes_The_Train.jpg" alt="Rally Takes the Train book cover: a watercolor corgi peeking from a red train" width="336" height="336" loading="lazy">',
           f'<img src="{CDN}resize=width:672,height:672,fit:crop/oEPrIHJSyauRcajrAOQw" alt="The LM&amp;M train with diesel 901 in front, rolling past a curving country road" width="336" height="336" loading="lazy">')
for k in ['id="rtt-mode"', 'id="rtt-kids"', 'id="verified"', 'id="coloringbooks"', 'rtt-mu-pass']:
    assert k in top, k
assert 'amazon.com' not in top and 'Rally_Takes_The_Train.jpg' not in top
ad = o.find('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
assert o[cut:ad].count('rtt-s1') > 0  # flip book dropped (RULE ZERO)
ki = o.find('<div class="rtt-mp-kidcta">'); kidcta = o[ki:o.find('</div>', ki) + 6]

s_story = amxify(sec('story')); s_fleet = amxify(sec('fleet')); s_video = amxify(sec('video')); s_see = amxify(sec('see'))
s_photos = amxify(sec('photos')); s_kids = amxify(sec('kids')); s_people = amxify(sec('people')); s_near = sec('nearby')
i = o.find('<aside class="rtt-mp-unique rtt-rv"'); s_only = o[i:o.find('</aside>', i) + 8]

# ---------- 1. Christmas ----------
live = json.load(open(W + 'live_npe.json'))
FULL = {'2026-12-10': '8 pm', '2026-12-13': '2, 4 and 6 pm', '2026-12-14': '8 pm', '2026-12-15': '8 pm', '2026-12-18': '6 pm', '2026-12-19': 'noon and 2 pm', '2026-12-20': '4 and 6 pm'}
DOW = {'10': 'Thursday', '11': 'Friday', '13': 'Sunday', '14': 'Monday', '15': 'Tuesday', '16': 'Wednesday', '17': 'Thursday', '18': 'Friday', '19': 'Saturday', '20': 'Sunday', '21': 'Monday', '22': 'Tuesday', '23': 'Wednesday'}
def hm(t):
    h, m = int(t[:2]), t[3:]
    s = 'noon' if h == 12 and m == '00' else f'{h - 12 if h > 12 else h}{":" + m if m != "00" else ""} pm'
    return s
rows = ''
for day in sorted(live):
    d = day[-2:]
    links = ' '.join(f'<a class="amx-chip" href="{fh(321002, pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="npe">{hm(t)}{NT}</a>' for t, pk in sorted(live[day]))
    full = f'<em class="amx-full">{FULL[day]} full</em>' if day in FULL else ''
    rows += f'<li><b>{DOW[d][:3]} Dec {int(d)}</b><span class="amx-slots">{links}{full}</span></li>'
fares_t = ('<div class="amx-tbl"><table><caption class="rtt-sr">North Pole Express fares, Lebanon Mason Monroe Railroad, 2026, per seat before fees</caption>'
 '<thead><tr><th scope="col">Class</th><th scope="col">Adult 18 to 61</th><th scope="col">Child 2 to 17</th><th scope="col">Senior 62+</th><th scope="col">What you sit on</th></tr></thead><tbody>'
 '<tr><th scope="row">Coach</th><td>$45</td><td>$40</td><td>$40</td><td>Bench seats in 1930 commuter style, heated cars</td></tr>'
 '<tr><th scope="row">Deluxe</th><td>$55</td><td>$50</td><td>$50</td><td>Individual seats, more legroom, climate controlled</td></tr>'
 '</tbody></table></div><p class="amx-trip__fare">Babies under 2 who sit on a lap are $10. FareHarbor adds its fees at checkout.</p>')
CARS = [('Coach 101, 102, 103', 'Lackawanna cars from 1930', 'The railroad&rsquo;s own commuter coaches, named Mason, Hageman and Turtle Creek after places on the line. Big windows and seats that flip so a family of four can face each other.'),
        ('Deluxe 3200', 'The Montgomery', 'An American Car and Foundry coach the Louisville &amp; Nashville ran on the Hummingbird between Cincinnati and New Orleans, with reclining chairs and picture windows.'),
        ('Deluxe 1491', 'Mingo County', 'A Norfolk &amp; Western coach that once worked trains between Cincinnati, Roanoke and Norfolk.'),
        ('Deluxe 4802, 4806 and 90', 'On the seat map too', 'The rest of the Deluxe seats this December. Pick from the map when you book; the seat you tap is the seat you get.')]
xmas = (f'<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="amx-xmas-h"><h2 id="amx-xmas-h">Santa on the Turtle Creek line</h2>'
 '<p>The North Pole Express is the busiest thing this railroad does all year, the ride the LM&amp;M itself calls its most popular. For an hour and 15 minutes the train runs out through Warren County with its cars wrapped in lights, while Santa and his elves work their way down the aisle to every family. Each child goes home with a souvenir bell and a holiday cookie. Buy a hot chocolate at the station before you board; you can carry it onto the train.</p>'
 '<p>People often search for a Polar Express in Lebanon. This is a different train with its own name, not the licensed Polar Express, and for many Cincinnati and Dayton families it is the nearest big Santa ride.</p>'
 + fig('lOpnOrNLTOO75aOpmot1', 2048, 1151, 'Black and white photo of Lebanon Station on a snowy night, with a diesel locomotive waiting beside the platform', 'Lebanon Station and the train on a winter night.')
 + '<div class="amx-show"><p><b>Weekends go first</b><span>On December 8 the railroad said most weekend trains were sold out. Weeknight evenings and the last three days before Christmas still had the most seats.</span></p>'
 + bk(fh(321002), 'See every open train', 'npe') + '</div>'
 '<h3 class="amx-h3" id="npe-board">Trains still showing seats</h3>'
 '<p>Tap a time to book that exact train. A time missing from a day has already filled; we list the ones we saw full since December 4. There are no North Pole Express trains on Saturday, December 12.</p>'
 '<ul class="amx-cal amx-board" role="list">' + rows + '</ul>'
 + fares_t +
 '<h3 class="amx-h3" id="seats">Coach bench or Deluxe seat</h3>'
 '<p>Every ticket is for a seat you pick on a map, car by car. Coach puts you in the railroad&rsquo;s own 1930 commuter cars; Deluxe moves you into the heavyweight and streamlined long distance coaches.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a, b, c in CARS) + '</dl>'
 '<ul class="amx-dos" role="list"><li><b>Seat everyone together while you book.</b> If the train sells out, the office cannot shuffle seats later. Unsure you picked well? Call (513) 933-8022 at least 36 hours before your train.</li>'
 '<li><b>Check in first.</b> One person from each party, online orders included, collects the boarding cards at the ticket office, 16 East South Street.</li>'
 '<li><b>Be there 30 minutes early.</b> The train leaves on the minute and a missed train is not refunded. Parking is off street, so leave time to walk from the lot.</li>'
 '<li><b>No restrooms on board.</b> Use the station before you go; the ride is 75 minutes.</li>'
 '<li><b>Dress for the platform.</b> Boarding is outdoors and trains run rain or shine.</li></ul>'
 '<h3 class="amx-h3" id="holiday-cheer">Cindy Lou and the Mean One, December 9</h3>'
 '<p>For a different kind of December night, the Holiday Cheer Express is a Whoville-style ride put on with The Fairy Godmother Events. A small town girl with a big heart and her grumpy green neighbor ride along, with story time and sing-alongs on the way, peppermint temporary tattoos and face art, and a meet and greet with the pair after the train comes back. Seating is general admission inside an assigned car; call the ticket office at least 72 hours ahead if two bookings want to share a car.</p>'
 '<ol class="amx-list" role="list"><li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>9</b><span>December</span></div><div class="amx-trip__b"><h3>Holiday Cheer Express</h3><p class="amx-trip__k">Wednesday, December 9, 2026 at 5:30 and 7:30 pm &middot; 1 hour 15 minutes &middot; all ages</p>'
 '<p class="amx-trip__fare">Coach $25 adults, $20 children 2 to 17 and seniors; Deluxe $35 and $30; lap infants under 2 $10.</p><div class="amx-trip__act">'
 + bk(fh(675078), 'Book the Holiday Cheer Express', 'holiday-cheer') + '</div></div></li></ol>'
 + f'<div class="amx-show"><p><b>Our North Pole Express page</b><span>The full season, the class chooser and parking notes, kept current until the last train on December 23.</span></p><a class="amx-btn" href="{RIDE}">See the ride page</a></div>'
 '<p class="amx-note">North Pole Express times and fares from the railroad&rsquo;s FareHarbor booking calendar and lebanonrr.com, checked December 8, 2026. Earlier 2026 trains ran November 20 to 22, November 27 to 29 and December 3 to 6. The railroad&rsquo;s Holiday Cheer page also names a December 4 date; the booking calendar shows the December 9 trains. Book through our buttons and Rally may earn a small commission, at no extra cost to you. '
 + al('npe-2027', 'Email me when the 2027 North Pole Express opens', 'amx-link') + '</p></section>')

# ---------- 2. History: the city's track, then the route ----------
TL = [('1840', 'The Warren County canal opens. The railroad later follows much of its path between Lebanon and Muddy Creek, and pieces of the canal can still be seen south of Monroe.'),
      ('1850', 'The Cincinnati, Lebanon and Xenia grades the roadbed between Lebanon and Mason, then goes bankrupt.'),
      ('1875', 'The Miami Valley Railway is organized to build a narrow gauge line from Xenia through Lebanon to Cincinnati, paid for largely by Lebanon&rsquo;s own citizens.'),
      ('1884', 'Built away from the river valleys, the line rides out the Ohio River flood and earns a nickname: the Highland Route.'),
      ('1894', 'The Cincinnati, Lebanon and Northern finishes its change to standard gauge, 56&frac12; inches between the rails, in a single day.'),
      ('1902', 'The Pennsylvania buys the Middletown and Cincinnati, which crosses Warren County and is now the LM&amp;M route to Monroe.'),
      ('1917', 'The Lebanon Express wrecks after a visiting circus train leaves the turntable switch thrown. A locomotive and a boxcar are destroyed; nobody dies.'),
      ('1934', 'Cincinnati&rsquo;s railroads move into the new Union Terminal, and passenger service to Lebanon ends soon after.'),
      ('1976', 'Conrail takes Penn Central&rsquo;s profitable lines and posts others for abandonment. Lebanon and the businesses along the track fight back, and the city ends up buying six miles of the line.'),
      ('1988', 'The Indiana and Ohio, owner of the Monroe to Mason track since 1984, starts passenger excursions.'),
      ('2000 and 2001', 'The Lebanon branch closes for track repair and the excursions move to Mason and Monroe. They come back in 2001 as the Turtle Creek Valley &amp; Lebanon Railway, named for the city&rsquo;s help, with a Back on Track celebration.'),
      ('2006 to 2015', 'The Cincinnati Railway buys the excursion and renames it the Lebanon, Mason &amp; Monroe. A ticket office opens next to Brant&rsquo;s Hardware in 2007, Flagg Coal 75 brings the first steam to Lebanon in more than 50 years in 2008, trains leave from the Brazenhead Irish Pub in Mason during more track work in 2009, and in 2015 the railroad starts operating as the nonprofit Cincinnati Scenic Railway.')]
STOPS = [('Lebanon Station', 'The first depot came down in 1960. The Lebanon Council of Garden Clubs bought the land from Penn Central in 1972 and built the station you board at; the crossing tower beside it once stood on Reading Road in Cincinnati.'),
         ('Lebanon yard', 'Four tracks and a turntable at its peak. Two are in service now, and a third was last used to film the movie Milk Money in 1993.'),
         ('Norgal, milepost 3', 'An industrial stretch the city bought in the late 1970s to keep freight service for local plants. The spur on the right is where the railroad stores and fixes its cars, guarded by a derail.'),
         ('Lebanon Sports Complex', 'Built in the late 1990s and one of the largest youth soccer fields in Greater Cincinnati; the Pumpkin Express stops here in October.'),
         ('Valley Schoolhouse, milepost 4', 'A one-room school from 1892 that served the Turtlecreek valley. Look for the old brickwork on its south side; it is a private home now.'),
         ('Turtle Creek bridge', 'A new bridge from 2023 replaced an early 1900s offset truss, which had replaced a wooden trestle. When the creek runs low, the old trestle footings show just north of the track.'),
         ('US 42 and Columbia Road', 'The stagecoach road to Cincinnati. Where the track crosses Route 42 stood Avoca, a flag stop where locals waved the train down.'),
         ('Muddy Creek', 'A steam pump house here pushed water uphill to a two-spout tank at the junction. Its foundations are still in the weeds.'),
         ('Hageman Junction', 'Where the narrow gauge line crossed the standard gauge Cincinnati and Middletown. The brick smokestack belongs to a cannery that stood in the south corner. Most trains turn back here.')]
svg = '''<figure class="amx-prof" aria-labelledby="amx-route-c"><svg viewBox="0 0 440 170" role="img" aria-labelledby="amx-route-t amx-route-d"><title id="amx-route-t">Lebanon Station to Hageman Junction</title><desc id="amx-route-d">A strip sketch of the 4.4 mile run south from Lebanon Station past Norgal, the sports complex, the Valley Schoolhouse, the Turtle Creek bridge and Muddy Creek to Hageman Junction, where most trains turn back.</desc>
<path d="M24 70 C 90 70 120 96 180 96 S 300 70 416 112" fill="none" stroke="#231c19" stroke-width="4"/>
<path d="M300 76 C 330 64 360 66 396 70" fill="none" stroke="#b8862a" stroke-width="3" stroke-dasharray="6 5"/>
<g class="amx-svg-dot"><circle cx="24" cy="70" r="7"/><circle cx="416" cy="112" r="7"/><circle cx="118" cy="82" r="4"/><circle cx="196" cy="95" r="4"/><circle cx="262" cy="86" r="4"/><circle cx="350" cy="92" r="4"/></g>
<g class="amx-svg-l"><text x="20" y="50">Lebanon Station</text><text x="104" y="118">MP 3</text><text x="178" y="122">MP 4</text><text x="240" y="66">Turtle Creek</text><text x="324" y="124">Muddy Creek</text><text x="420" y="150" text-anchor="end">Hageman Jct.</text><text x="400" y="58" text-anchor="end">old canal</text></g></svg>
<figcaption id="amx-route-c">Not to scale. Trains run south and come back the same way; the 4-hour Rare Mileage Excursion goes beyond the junction.</figcaption></figure>'''
story2 = ('<section class="rtt-mp-sec amx" id="town-track" aria-labelledby="amx-town-h"><h2 id="amx-town-h">The town that bought its own track</h2>'
 '<p>Lebanon paid for this railroad twice: once in the 1870s, when its citizens funded the narrow gauge that finally reached them, and again a century later, when the city bought six miles of it rather than watch Conrail tear it up. Everything you ride today rests on that second purchase. The timeline below comes from the railroad&rsquo;s own history page.</p>'
 '<dl class="amx-roster amx-tl">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 '<p>The three towns in the railroad&rsquo;s name have their own dates. William Beetle, the first European settler, built a bunkhouse five miles west of Lebanon in 1795. Lebanon was named in 1802 for its juniper trees, which reminded settlers of the cedars of Lebanon in the Bible. Mason began in 1803 as Palmira, founded by Revolutionary War veteran William Mason and renamed after he died in 1832, and Monroe was founded in 1818 and named for President James Monroe.</p>'
 '<h3 class="amx-h3" id="route">Mile by mile to Hageman Junction</h3>' + svg
 + '<ol class="amx-depots" role="list">' + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in STOPS) + '</ol>'
 + fig('oEPrIHJSyauRcajrAOQw', 2048, 1222, 'Diesel 901 leading the LM&amp;M train past a curving country road on a sunny fall day', 'GP30 901 brings the train back toward town.')
 + '<p class="amx-note">Timeline and route guide from lebanonrr.com/history, checked December 8, 2026.</p></section>')

# ---------- 3. Booking: the other eleven months ----------
TRIPS = [('75', 'minutes', 'Turtle Creek Valley Flyer', 'The plain ride, run on many weekends and some weekdays', 'The simplest way to try the line: a narrated round trip through the Warren County countryside, popular with schools, daycares, scout troops and senior centers. An evening version for adults 21 and over runs some nights.', 'Coach from $15, Deluxe from $20; Evening Special from $20.', 299569, 'flyer'),
         ('75', 'minutes', 'Character trains', 'Puppy Train, Princess Express, Dinosaur Adventure, Rootin&rsquo; Tootin&rsquo;, Galactic Express', 'Built for preschoolers. Puppy tattoos on the platform, ice cream and balloon twisting, then puppies to meet after the ride; crowns for princesses on a two-hour trip; dinosaurs, cowboys or a hyperspace jump with The Fairy Godmother Events. Some event trains involve peanuts and latex balloons.', 'Most from $25; Princess Express from $30.', 615513, 'character'),
         ('4', 'seasons', 'Holiday and seasonal trains', 'Easter Bunny Express, Mother&rsquo;s and Father&rsquo;s Day, Spirit of Lebanon, Summer Steam, Pumpkin Express, Trick or Treat', 'Spring brings the Easter Bunny (1 hour 45 minutes) and the parents&rsquo; day rides, including Donuts with Dad. In 2026 the Spirit of Lebanon marked the country&rsquo;s 250th, September brought steam, and the Pumpkin Express ran October 24, 25 and 31: an hour on the train to the Lebanon Sports Complex, then about 45 minutes of balloon twisting, face painting, inflatables, fall treats and a live show and meet and greet with the Sanderson Sisters of Hocus Pocus aboard the Ship of Fools, with a small pumpkin for every ticketed rider. The Trick or Treat Train on November 1 handed out treats on board, added Halloween tattoos and brought out Anna, Elsa, Jack and Sally Skellington, Spider-Man and Ghost-Spider after the ride, with seats assigned by car at check-in.', 'Easter from $30, parents&rsquo; days from $19, Summer Steam from $20, Pumpkin Express from $24 in open-window coach and $29 in deluxe, Trick or Treat $25 adult and $20 child in coach or $35 and $30 in deluxe, lap infants $10 on both.', 323539, 'seasonal'),
         ('21', 'and up', 'Grown-up evenings and rail fan days', 'Wine and Cheese, Bourbon, Trivia, Munich Express, Murder Mystery, Bingo for Purses, Rare Mileage', 'Each Bourbon ticket comes with two single-serving bottles and a light pairing. Murder Mystery nights run three hours. The Munich Express rides with the Lebanon Oktoberfest. The four-hour Rare Mileage Excursion, open to all ages, covers track the regular trains never reach; it ran May 17 and August 30 in 2026.', 'Wine, Bourbon and Trivia from $45, Munich Express and Bingo from $40, Murder Mystery from $105, Rare Mileage from $40.', 321035, 'grownup')]
def trip(n, u, h, k, body, fare, pk, key):
    return (f'<li class="amx-trip"><div class="amx-trip__n"><b>{n}</b><span>{u}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p><p>{body}</p>'
            f'<p class="amx-trip__fare">{fare}</p><div class="amx-trip__act">{bk(fh(pk).replace("calendar/2026/12/", ""), "See dates on FareHarbor", key, "amx-btn")}{al(key + "-2027")}</div></div></li>')
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="amx-trips-h"><h2 id="amx-trips-h">Rides for the other eleven months</h2>'
 '<p>Outside December the LM&amp;M runs a themed train most weekends and some weekdays, nearly all of them 75 minutes out to Hageman Junction and back. Nothing for 2027 was on sale when we checked, so use the alert buttons to hear when each season opens.</p>'
 '<ol class="amx-list" role="list">' + ''.join(trip(*t) for t in TRIPS) + '</ol>'
 '<div class="amx-show"><p><b>The Lebanon Experience</b><span>A three-hour day out: the 11 am train, lunch at 12:30 at the Golden Lamb, a make and take workshop at The Shady Dame, an ice cream voucher for the Village Ice Cream Parlor and time at the Harmon Museum. $85 in the air conditioned Deluxe car.</span></p>'
 + ext(L + '/train-rides/the-lebanon-experience/', 'Lebanon Experience details', 'amx-btn') + '</div>'
 + fig('CEE52v30TKShyCfN0KGz', 2048, 1536, 'Riders in tall cushioned seats inside a vintage long distance coach, green fields in the windows', 'Inside a Deluxe coach on a summer ride.')
 + '<p class="amx-note">Fares are the lowest the railroad lists on lebanonrr.com and FareHarbor, checked December 8, 2026; peak dates can cost more, and each ticket carries a $2 charge that goes to upkeep of the line. Earlier 2026 prices for one-off events are as the railroad posted them.</p></section>')

SEASONS = [('npe-2027', 'North Pole Express 2027', True), ('seasonal-2027', 'Easter, steam and Pumpkin Express trains', False), ('character-2027', 'Puppy, princess and dinosaur trains', False), ('flyer-2027', 'Turtle Creek Valley Flyer dates', False), ('grownup-2027', 'Wine, bourbon and mystery nights', False)]
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="amx-year-h"><h2 id="amx-year-h">Lebanon&rsquo;s railroad year</h2>'
 '<p>Here is how 2026 ran, which is the best guide to 2027 until the railroad posts new dates.</p>'
 '<ul class="amx-cal" role="list"><li><b>Spring</b><span>Easter Bunny Express, Mother&rsquo;s Day, Rare Mileage Excursion (May 17)</span></li><li><b>Summer</b><span>Father&rsquo;s Day and Donuts with Dad, Ice Cream Social, Spirit of Lebanon, Rare Mileage (August 30)</span></li><li><b>September</b><span>Summer Steam Train, Lebanon Train Fest</span></li><li><b>October</b><span>Pumpkin Express (24, 25 and 31), Munich Express with Oktoberfest, Sweetest Day wine and cheese</span></li><li><b>November</b><span>Trick or Treat Train (November 1), North Pole Express from November 20</span></li><li><b>December</b><span>North Pole Express to December 23, Holiday Cheer Express</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Hear when Lebanon tickets open</h3><p>North Pole Express weekends fill first. Tick what you want and we send one note when it goes on sale.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me first</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Rally Takes the Train sends this note, not the LM&amp;M, and stops whenever you click unsubscribe. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form>'
 '<p class="amx-note">From lebanonrr.com and the railroad&rsquo;s booking calendar, checked December 8, 2026.</p></section>')

# kids: keep the original section, add an age guide
kid_add = ('<ul class="amx-age" role="list"><li><b>Under 2</b><span>A $10 lap ticket on most rides. The Flyer is the gentlest first trip; bring a snack, because there are no restrooms on the North Pole Express.</span></li>'
 '<li><b>2 to 6</b><span>Puppy, princess and dinosaur trains, or Santa in December.</span></li>'
 '<li><b>7 to 12</b><span>The Pumpkin Express stop, the Summer Steam Train, or a caboose seat on select departures to sit up high like the conductor.</span></li>'
 '<li><b>Rail fans of any age</b><span>The Rare Mileage Excursion and the route guide above: count the mileposts to Hageman Junction.</span></li></ul>')
assert s_kids.count('</section>') == 1
s_kids = s_kids.replace('</section>', kid_add + '</section>')

# ---------- 4. Before you go (replaces the old plan section, keeping its facts) ----------
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="amx-before-h"><h2 id="amx-before-h">Before you check in on South Street</h2>'
 '<ul class="amx-dos" role="list"><li><b>Ticket office.</b> 16 East South Street, Lebanon, OH 45036. Wednesday to Friday 10 am to 4 pm; on weekends only when a train runs; closed Monday and Tuesday. Call (513) 933-8022 or email info@lebanonrr.com.</li>'
 '<li><b>Book online ahead.</b> Each themed ride has its own dates and fares, all sales are final, and popular trains sell out. The email list on lebanonrr.com announces new rides and discounts.</li>'
 '<li><b>Parking.</b> Free public lots at Main and Mechanic, behind City Hall, and at Main and Sycamore, one or two blocks away. Street parking on South Street is limited; two accessible spaces sit next to the ticket office.</li>'
 '<li><b>Accessibility.</b> The railroad says its historic equipment is not handicapped accessible, and the coaches have steps. Call before booking to talk through your needs. On the Lebanon Experience, the Golden Lamb has no elevator.</li>'
 '<li><b>On board.</b> The Queen City Tavern car sells drinks and snacks. No pets and no outside alcohol. Pumpkin Express treats and vendor purchases at the stop cost extra.</li>'
 '<li><b>Weather.</b> All boarding is outdoors and trains run rain or shine; the railroad cancels only in extreme weather and emails you an exchange or credit if it does.</li>'
 '<li><b>Make a day of it.</b> Downtown Lebanon&rsquo;s shops and restaurants, the Golden Lamb and the Harmon Museum are a short walk from the station.</li></ul>'
 '<p>More rides nearby: <a href="/blog/christmas-train-ride-ohio">Christmas train rides in Ohio</a> and <a href="/blog/halloween-train-ride-ohio">Halloween train rides in Ohio</a>.</p>'
 '<p class="amx-note">From lebanonrr.com (contact, parking and ride pages) and the railroad&rsquo;s FareHarbor booking notes, checked December 8, 2026.</p></section>')

share = ('<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><div><h2 id="amx-share-h">Planning with the grandparents?</h2><p>Send them the open North Pole Express trains, the Coach and Deluxe fares and the parking lots in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34) if k not in ("sms", "email") else ""} href="#">{l}</a>' for k, l in
   [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>')

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#christmas">Santa on the Turtle Creek line</a></li><li><a href="#seats">Coach bench or Deluxe seat</a></li>'
 '<li><a href="#holiday-cheer">Cindy Lou and the Mean One</a></li><li><a href="#story">A commuter line to Cincinnati</a></li>'
 '<li><a href="#town-track">The town that bought its own track</a></li><li><a href="#route">Mile by mile to Hageman Junction</a></li>'
 '<li><a href="#fleet">The fleet</a></li><li><a href="#video">Video</a></li><li><a href="#photos">Photos</a></li>'
 '<li><a href="#trips">Rides for the other eleven months</a></li><li><a href="#year">Lebanon&rsquo;s railroad year</a></li>'
 '<li><a href="#kids">Puppies, princesses, dinosaurs and pumpkins</a></li><li><a href="#before">Before you check in</a></li>'
 '<li><a href="#people">Cincinnati Scenic Railway</a></li><li><a href="#nearby">Nearby train museums</a></li><li><a href="#faq">Questions families ask</a></li></ol></nav>')

# ---------- kept tail ----------
re_ = o.find('<div class="rtt-route-more">'); cs = o.find('<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">')
more = o[re_:cs]
claim = o[cs:o.find('</div>', cs) + 6]
more = re.sub(r'<li><a href="[^"]*coloring-pages[^"]*"[^>]*>.*?</li>', '', more)
assert 'coloring-pages' not in more, more[:400]
ss = o.find('<details class="rtt-post__box rtt-mu-src">'); se = o.find('</details>', ss) + 10
src = o[ss:se]
add = ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}<span class="rtt-sr"> (opens in a new tab)</span></a></li>' for u, t in [
 (L + '/holiday-special-events/north-pole-express/', 'North Pole Express, seating and what is included'),
 (FHB.replace('/embeds/book/', '/embeds/book/') + '321002/calendar/', 'North Pole Express booking calendar on FareHarbor'),
 (L + '/train-rides/holiday-cheer-express/', 'Holiday Cheer Express'), (L + '/history/', 'History, timeline and route guide'),
 (L + '/equipment/', 'Equipment roster'), (L + '/parking/', 'Parking'), (L + '/contact/', 'Contact and ticket office hours')])
assert src.count('</ul>') == 1
src = src.replace('</ul>', add + '</ul>')
src = re.sub(r'Everything on this page comes from[^<]*', 'Everything on this page comes from the railroad&rsquo;s own website, booking calendar and social pages and, for history, Wikipedia. Christmas trains, fares, hours and the history timeline checked December 8, 2026; the railroad reviewed the page on October 26, 2026.', src, count=1)

# ---------- FAQ ----------
fs = o.find('<h2 id="faq">'); fe = o.find('<nav class="rtt-route-crumb"')
of = [(m.group(2), m.group(3)) for m in re.finditer(r'<details id="(faq-\d+)"><summary>(.*?)</summary>(.*?)</details>', o[fs:fe], re.S)]
assert len(of) == 20
of[0] = (of[0][0], '<p>It depends on the ride. As of December 2026 the Turtle Creek Valley Flyer starts at $15, the Ice Cream Social at $20, most character trains at $25, the Princess and Easter trains at $30, wine, bourbon and trivia trains at $45 and the three-hour Lebanon Experience at $85. North Pole Express seats are $40 to $55. Each ticket carries a $2 line upkeep charge plus booking fees.</p>')
of[3] = (of[3][0], '<p>Yes. The North Pole Express is the LM&amp;M&rsquo;s biggest event, with more than 30,000 riders a year. In 2026 its last trains run December 10 and 11 and then every day from December 13 to 23. Coach seats are $45 for adults and $40 for children 2 to 17 and seniors; Deluxe is $55 and $50. Book at lebanonrr.com.</p>')
of[4] = (of[4][0], '<p>The LM&amp;M runs the North Pole Express, its own holiday train, rather than a ride under the Polar Express name. It lasts about an hour and 15 minutes, with Santa and his elves on board, decorated cars, a bell and cookie for every child and hot chocolate for sale at the station.</p>')
of[5] = (of[5][0], '<p>The Pumpkin Express is the fall family ride. In 2026 it ran October 24, 25 and 31, with open window coach seats from $24, deluxe coach from $29 and infants under 2 at $10. The train took riders to the Lebanon Sports Complex for face painting, inflatables, a Hocus Pocus show and a small pumpkin each. Watch lebanonrr.com for 2027 dates.</p>')
of[6] = (of[6][0], '<p>Yes. The Trick or Treat Train ran November 1, 2026, with treats on board, costumes encouraged and a character meet and greet after the ride. Coach fares were $25 for adults and $20 for children and seniors, and the trip lasts about an hour and 15 minutes. The Pumpkin Express runs in late October.</p>')
of[17] = (of[17][0], '<p>Not fully. The railroad says that because of its historic equipment it is not handicapped accessible, and boarding the vintage coaches involves steps. There are two accessible parking spaces on South Street next to the ticket office. Call (513) 933-8022 or email info@lebanonrr.com before you book to talk through your needs.</p>')
new = [
 ('When is the North Pole Express in Lebanon, Ohio in 2026?', '<p>The last stretch runs December 13 to 23, 2026, every day, with weekday trains mostly at 6 and 8 pm and weekend and late December trains from noon. There are also trains on December 10 and 11, none on December 12. On December 8 most weekend trains were sold out and weeknight evenings had the most seats.</p>'),
 ('Is the Lebanon North Pole Express sold out?', '<p>Many weekend departures are. When we checked on December 8, 2026, every day from December 13 to 23 still had at least one train with seats, and December 21, 22 and 23 had the most. Times disappear from the booking calendar as they fill, so check it before you plan around a time.</p>'),
 ('What is the difference between Coach and Deluxe on the North Pole Express?', '<p>Coach seats are benches in the railroad&rsquo;s 1930 Lackawanna commuter coaches, all heated. Deluxe seats are individual seats with more legroom in climate controlled long distance coaches such as the Montgomery, car 3200. Deluxe costs $10 more per person; Santa visits both.</p>'),
 ('Can we sit together on the North Pole Express?', '<p>Yes, if you choose seats next to each other when you book, because every seat is reserved from a seat map. If you booked in separate orders or are unsure, call the ticket office at (513) 933-8022 at least 36 hours before your train. Seats cannot be changed on the day.</p>'),
 ('How early should I arrive for the LM&amp;M North Pole Express?', '<p>At least 30 minutes before departure. One person from each party has to check in at the ticket office at 16 East South Street to collect boarding cards, the train leaves exactly on time, and a missed train is not refunded. Allow time to walk from the public lot.</p>'),
 ('Is there a bathroom on the Lebanon Christmas train?', '<p>No. The railroad notes there are no restrooms on board the North Pole Express, so use the station before boarding. The ride is about 75 minutes round trip.</p>'),
 ('What is the Holiday Cheer Express in Lebanon?', '<p>A Whoville-style family ride with The Fairy Godmother Events: Cindy Lou and her grumpy green neighbor ride along, with story time, sing-alongs, peppermint tattoos and face art, and a meet and greet after the train returns. In 2026 the booking calendar shows trains on December 9 at 5:30 and 7:30 pm, from $25 for adults in coach.</p>'),
 ('Where do I park for the Lebanon Mason Monroe Railroad?', '<p>In the free public lots at Main and Mechanic, behind City Hall, or at Main and Sycamore, both a block or two from the station. Street parking on South Street is limited, and two accessible spaces sit next to the ticket office.</p>')]
faq = of[:4] + new[:4] + of[4:] + new[4:]
N = len(faq)
faqh = (f'<h2 id="faq">Lebanon Mason Monroe Railroad: <em>{N} rider questions</em></h2><div class="rtt-post__faq">' +
        ''.join(f'<details id="faq-{i + 1}"><summary>{q}</summary>{a}</details>' for i, (q, a) in enumerate(faq)) + '</div>')
cr_s = o.find('<nav class="rtt-route-crumb"'); crumb = o[cr_s:o.find('</nav>', cr_s) + 6]

# ---------- JSON-LD ----------
ls = o.find('<script type="application/ld+json">'); le = o.find('</script>', ls)
g = json.loads(o[ls + len('<script type="application/ld+json">'):le].replace('<\\/', '</'))
def txt(h): return re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', h))).strip()
types = [n.get('@type') for n in g['@graph']]
mus = None
for n in g['@graph']:
    t = n.get('@type')
    if t == 'Event': n['@type'] = 'ExhibitionEvent'
    if t == 'FAQPage':
        n['mainEntity'] = [{"@type": "Question", "@id": f"{PAGE}#faq-{i + 1}", "url": f"{PAGE}#faq-{i + 1}", "name": txt(q), "answerCount": 1,
            "acceptedAnswer": {"@type": "Answer", "url": f"{PAGE}#faq-{i + 1}", "text": txt(a)}} for i, (q, a) in enumerate(faq)]
    elif (isinstance(t, list) and 'Museum' in t) or t in ('Museum', 'TouristAttraction'):
        mus = n.get('@id', mus)
        n['priceRange'] = '$15 to $105'
        n['telephone'] = '+1-513-933-8022'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "Ticket office", "dayOfWeek": ["https://schema.org/Wednesday", "https://schema.org/Thursday", "https://schema.org/Friday"], "opens": "10:00", "closes": "16:00"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": k, "value": v, "unitCode": "USD"} for k, v in
            [('Turtle Creek Valley Flyer, coach, from', 15), ('North Pole Express coach adult', 45), ('North Pole Express coach child 2 to 17', 40), ('North Pole Express deluxe adult', 55), ('North Pole Express deluxe child 2 to 17', 50), ('Lap infant under 2', 10), ('The Lebanon Experience', 85)]]
    elif t in ('WebPage', 'BlogPosting', 'Article'):
        n['dateModified'] = '2026-12-08'
        if 'lastReviewed' in n: n['lastReviewed'] = '2026-12-08'
mus = mus or PAGE + '#museum'
g['@graph'].append({"@type": "TouristTrip", "@id": PAGE + "#north-pole-express", "name": "North Pole Express, Lebanon Mason Monroe Railroad",
  "description": "A 75-minute round trip from Lebanon Station in cars decorated with lights, with Santa and his elves on board and a souvenir bell and holiday cookie for every child. Daily to December 23, 2026.",
  "touristType": ["Families"], "provider": {"@id": mus},
  "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": {"@type": "Place", "name": "Lebanon Station", "address": "16 E South St, Lebanon, OH 45036"}}, {"@type": "ListItem", "position": 2, "item": {"@type": "Place", "name": "Hageman Junction"}}]},
  "offers": [{"@type": "Offer", "name": k, "price": v, "priceCurrency": "USD", "url": L + '/holiday-special-events/north-pole-express/', "availability": "https://schema.org/LimitedAvailability", "validThrough": "2026-12-23"} for k, v in
             [('Coach adult', 45), ('Coach child 2 to 17 or senior', 40), ('Deluxe adult', 55), ('Deluxe child 2 to 17 or senior', 50), ('Infant under 2 on a lap', 10)]]})
g['@graph'].append({"@type": "TouristTrip", "@id": PAGE + "#turtle-creek-valley-flyer", "name": "Turtle Creek Valley Flyer",
  "description": "A narrated 75-minute round trip from downtown Lebanon through the Warren County countryside to Hageman Junction in 1930 Lackawanna coaches.",
  "touristType": ["Families", "School groups"], "provider": {"@id": mus},
  "offers": [{"@type": "Offer", "name": "Coach", "price": 15, "priceCurrency": "USD", "url": L + '/train-rides/turtle-creek-valley-flyer/'}, {"@type": "Offer", "name": "Deluxe", "price": 20, "priceCurrency": "USD", "url": L + '/train-rides/turtle-creek-valley-flyer/'}]})
assert not any(x.get('@type') == 'Event' for x in g['@graph'])
ld = '<script type="application/ld+json">' + json.dumps(g, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
cs_ = am.find('<link rel="preconnect" href="https://fonts.googleapis.com">'); ce = am.find('<script id="amx-js">')
amcss = am[cs_:ce]
js = am[ce:am.find('</script>', ce) + 9]
reps = [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
         'NAMES={"npe-2027":"North Pole Express 2027, Lebanon","seasonal-2027":"LM&M seasonal trains 2027","character-2027":"LM&M character trains 2027","flyer-2027":"Turtle Creek Valley Flyer 2027","grownup-2027":"LM&M adult evenings 2027"}'),
        ('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
         f'var U="{PAGE}",T="Lebanon Mason Monroe Railroad: North Pole Express trains, Coach vs Deluxe and the year of rides"'),
        ('museum:"arkansas-missouri"', 'museum:"lebanon-mason-monroe"'), ('item_id:"arkansas-missouri"', 'item_id:"lebanon-mason-monroe"'),
        ('city:"Springdale"', 'city:"Lebanon"'), ('b.set("city","Springdale")', 'b.set("city","Lebanon")'),
        ('state:"Arkansas"', 'state:"Ohio"'), ('b.set("gate_version","amx-1")', 'b.set("gate_version","lmm-amx-1")'),
        ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","oh-lebanon")'), ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Lebanon Mason Monroe Railroad")'),
        ('b.set("town","Springdale")', 'b.set("town","Lebanon")'), ('b.set("state","Arkansas")', 'b.set("state","Ohio")'),
        ('ride:"ar-springdale"', 'ride:"oh-lebanon"'), ('encodeURIComponent("The trips, cars and fares for the A&M train: ")', 'encodeURIComponent("Lebanon North Pole Express trains, fares and parking: ")')]
for a, b in reps:
    assert js.count(a) >= 1, a; js = js.replace(a, b)
assert 'Springdale' not in js and 'arkansas' not in js.lower()
extra = '''<style id="lmm-amx-extra">
.rtt-post.rtt-post.amx-page .amx-kept>h2,.rtt-post.rtt-post.amx-page .rtt-mp-unique h2{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%!important;font-weight:800!important;font-size:clamp(30px,4.8vw,42px)!important;line-height:1.02!important;color:var(--ink)!important;padding-top:18px!important;border-top:6px solid var(--red)}
.rtt-post.rtt-post.amx-page .amx-kept h3{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%!important;font-weight:800!important}
.rtt-post.rtt-post.amx-page .rtt-mp-unique{border-radius:3px!important;border:2px solid var(--ink)!important;background:var(--tint)!important}
.amx-page .rtt-mp-claim{border-radius:3px!important;border:2px solid var(--ink)!important;background:var(--tint)!important}
.amx-page .rtt-route-more{border-top:6px solid var(--red)}
.amx-page .rtt-mp-kidcta{border-radius:3px!important}
.rtt-post.rtt-post.amx-page>h2#faq{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%!important;font-weight:800!important}
.rtt-post.rtt-post .amx .amx-h3[id]{scroll-margin-top:80px}
.rtt-post.rtt-post.amx-page .amx-board .amx-slots{display:flex!important;flex-wrap:wrap!important;gap:6px!important;align-items:center!important}
.rtt-post.rtt-post.amx-page .amx-board .amx-chip{min-height:36px!important;padding:4px 12px!important;font-size:15px!important}
.rtt-post.rtt-post.amx-page .amx-board .amx-full{font-style:normal!important;font-size:13px!important;color:#6b5f57!important}
.rtt-post.rtt-post.amx-page .amx-tl dt b{white-space:nowrap}
</style>'''
xs = o.find('<section class="rtt-xl"'); xl = o[o.rfind('<style', 0, xs):]
assert xl.count('<section class="rtt-xl"') == 1

A = '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'
body = (top + A + toc + kidcta + xmas + s_story + story2 + s_fleet + s_video + s_see + s_photos + s_only + trips + year + s_kids + before + s_people + s_near + share + more + claim + src + faqh + crumb + ld + '</div>' + amcss + extra + js + '\n' + xl)
nold = body.replace(ld, '')
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', 'barnesandnoble', 'rallytakesthetrain.com/coloring-pages', 'Rally_Takes_The_Train.jpg', 'I ride a train in my book']:
    assert bad not in nold, bad
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', '', body)
vis = re.sub(r'<!--[\s\S]*?-->', '', vis)
vis = H.unescape(re.sub(r'<[^>]+>', ' ', vis))
for bad in ['—', '–', 'magical', 'Magical']:
    assert bad not in vis, (bad, vis[max(0, vis.find(bad) - 80):vis.find(bad) + 40])
mine = H.unescape(re.sub(r'<[^>]+>', ' ', xmas + story2 + trips + year + kid_add + before + share + ''.join(a for _, a in new)))
assert '!' not in mine, mine[mine.find('!') - 80:mine.find('!') + 5]
open(W + 'body.html', 'w').write(body)
print('ok', len(body), 'faq', N, 'words', len(vis.split()), 'types', types[:12])
