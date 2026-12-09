# Belfast & Moosehead Lake Railroad, Unity ME. Dec 8 2026 (agent 1 run 12): A&M (amx) design, RULE ZERO + RULE ONE.
# Original had no kids mode and no Museum Verified block. Kept: crumb, badges, passport + share row, glance/contact panel,
# nearby, more links, claim box, sources, crosslinks, every true fact. Removed: flip book, Bring Rally along, coloring box, Amazon card.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'belfast-and-moosehead-lake-railroad-unity-maine'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
BM = 'https://bmlrail.com'
ETIX = 'https://www.etix.com/ticket/v/38350'
KF = 'https://www.etix.com/ticket/p/53101238/kringle-flyer-unity-belfast-and-moosehead-lake-railroad'
RIDE = '/christmas-train-rides/maine/kringle-flyer-unity'
WP = BM + '/wp-content/uploads/2024/03/'
bk = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener" data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me about this', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
def fig(src, w, hh, alt, cap, credit='Belfast &amp; Moosehead Lake Railroad'):
    return f'<figure class="amx-ph"><img src="{WP}{src}" alt="{alt}" width="{w}" height="{hh}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: {credit}.</span></figcaption></figure>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
assert 'rtt-mu-pass' in row
LEDE_HTML = ('In 1867 the people of Belfast voted 865 to 27 to put their own money into a railroad, and the city owned most of it for more than a century. '
             'The line never got anywhere near Moosehead Lake, but its name survived, and today an all-volunteer crew runs one-hour trains out of Unity station, '
             'with Santa aboard the Kringle Flyer through December 22.')
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="ME">\n' + crumb
 + '<p class="rtt-post__meta"><span>Unity, Maine &middot; Updated December 8, 2026 &middot; 13 min read</span></p>'
 + '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">Kringle Flyer Santa trains December 12, 13, 19, 20, 21 and 22, 2026; regular season from late spring to late October</span></p>'
 + f'<p class="rtt-post__lede">{LEDE_HTML}</p>'
 + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
DAYS = [('Sat Dec 12', '10:00 am, noon, 2:00 and 4:00 pm'), ('Sun Dec 13', '10:00 am, noon, 2:00 and 4:00 pm'),
        ('Sat Dec 19', '10:00 am, noon, 2:00 and 4:00 pm'), ('Sun Dec 20', '10:00 am, noon, 2:00 and 4:00 pm'),
        ('Mon Dec 21', '11:00 am, 1:00 and 3:00 pm'), ('Tue Dec 22', '11:00 am, 1:00 and 3:00 pm, the last Santa trains of 2026')]
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="bml-xmas-h"><h2 id="bml-xmas-h">Kringle Flyer: six Santa days left in Unity</h2>'
 '<p>The railroad&rsquo;s Christmas train is called the Kringle Flyer. Santa and his elves dress up both the train and Unity station, then Santa boards and works his way car by car so every child gets a visit and a chance to say what is on the list. Each child goes home with a small gift. Everyone gets hot cocoa and a cookie, and you pick the cookie: homemade chocolate chip, sugar or gingerbread. Christmas music plays the whole way, and Pepsi drinks are sold on board. The round trip takes about an hour and ends where it started, at Unity station.</p>'
 '<ol class="amx-list" role="list">'
 + xtrip('6', 'Santa days left', 'Kringle Flyer', 'December 12, 13, 19, 20, 21 and 22, 2026 &middot; about 1 hour &middot; Unity station, Depot Street',
   '<p>The season opened the day after Thanksgiving, so the weekends that remain are the second and third of December plus a Monday and Tuesday for families whose school break starts early. Weekend trains leave four times a day; the two weekday dates have three trains.</p>'
   '<p class="amx-trip__fare">$30 for adults 13 and up, $15 for children 3 to 12, plus ticketing fees. Sold online through Etix or by phone at (888) 317-2142.</p>',
   bk(KF, 'Pick a Kringle Flyer train', 'kringle-flyer') + f'<a class="amx-link" href="{RIDE}">Our Kringle Flyer guide</a>', 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<ul class="amx-cal" role="list">' + ''.join(f'<li><b>{d}</b><span>{t}</span></li>' for d, t in DAYS) + '</ul>'
 '<div class="amx-show"><p><b>Cold cars, warm cocoa</b><span>These are old coaches with windows that open and an open-air car, and none of it is climate controlled, so dress the children for a winter walk: hats, mittens, a blanket for a toddler. Restrooms are in the station, not on the train, so make the stop before you board. The 4:00 pm weekend train comes back after dark, which some children love and some nap through.</span></p></div>'
 '<p class="amx-note">Dates, times, fares and what Santa brings as the railroad lists them in its Facebook events and as Bangor&rsquo;s Z107.3 published them, checked December 8, 2026. Walk-up tickets are limited on Christmas trains, so buy ahead. For other holiday rides across the state, see our <a href="/blog/christmas-train-ride-maine">Christmas train rides in Maine</a>. ' + al('kringle-2027', 'Email me when the 2027 Kringle Flyer opens', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('1867', 'February 28: Governor Joshua L. Chamberlain signs the charter. On April 6 Belfast votes 865 to 27 to issue railroad bonds, and in March 1868 votes again, 854 to 50. The city&rsquo;s money buys 5,004 shares, about 83 percent of the company; Brooks, Unity, Thorndike and about 100 private investors hold the rest.'),
 ('1868', 'August 4: ground is broken on the Belfast waterfront, the spot that becomes milepost 0 and the main yard for the next 138 years.'),
 ('1870', 'September 24: the Last Spike goes in near Brooks, finishing 33.07 miles from Belfast to Burnham Junction. Construction ran from August 1868 to December 1870.'),
 ('1871', 'The first full year of service. The Maine Central has leased the line since December 23, 1870 and runs it as its Belfast Branch: three passenger round trips a day to eight stations across Waldo County.'),
 ('1926', 'January 1: the Maine Central gives up its lease, and trains run under the Belfast &amp; Moosehead Lake name for the first time, with the city in charge.'),
 ('1960', 'March 9: the last passenger train, after the railroad loses its mail contract. Freight, much of it chicken feed for the county&rsquo;s poultry farms, carries on.'),
 ('1991', 'The city sells its shares after almost 125 years. Tourist trains, begun to make up for falling freight, become the business.'),
 ('1995', 'A new station goes up in Unity and the headquarters moves there. The railroad buys Swedish State Railways steam locomotive 1149 for its Unity excursions.'),
 ('2007', 'The original company stops running trains; its formal end is announced in February 2008.'),
 ('2009', 'The volunteer Brooks Preservation Society, formed in 2008 to save the 1892 Brooks station, leases the state-owned corridor from the Maine DOT and starts weekend trains that July.'),
 ('2018', 'After losing the Belfast lease in 2012 and running from City Point from 2013, excursions settle at Unity, where they board today.'),
]
MP = [('Belfast', 'MP 0, the waterfront yard; now Front Street Ship Yard'), ('City Point', 'MP 2.16; the society owns the station and stores equipment there'),
      ('Waldo', 'MP 7.15'), ('Brooks', 'MP 12.27; the 1892 Maine Central station the society was founded to save'), ('Knox', 'MP 18.47'),
      ('Thorndike', 'MP 21.40; old grain mill and the Farwell Project'), ('Unity', 'MP 24.95; today&rsquo;s station on Depot Street'),
      ('Winnecook', 'MP 29.44, at Unity Pond'), ('Burnham Junction', 'MP 33.07, where the line met the Portland to Bangor main line')]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="bml-story-h"><h2 id="bml-story-h">A railroad Belfast voted to build</h2>'
 '<p>Belfast, a Penobscot Bay port and Waldo County&rsquo;s shire town, spent three decades trying to get a railroad. A line to Quebec was chartered in 1836 and died in the Panic of 1837; later plans for Waterville and for Greenville on Moosehead Lake went nowhere, because Maine&rsquo;s constitution kept towns from lending money to railroads. When the law changed in 1867, Belfast moved fast. The town voted overwhelmingly to buy in, hired Ellis, Wilson and Hogan of Canada at $25,900 a mile, and owned most of its own railroad until 1991. Few railroads anywhere were that literally a hometown line.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 + fig('244926202_10160199498269386_6981399779476852113_n.jpg', 2048, 1364, 'Aerial view of a short train crossing a low bridge over the outlet of a wide blue pond ringed with orange and green autumn trees', 'A fall train crossing water near Unity Pond.')
 + '<h3 class="amx-h3">Bound for Moosehead, stopped at Burnham</h3>'
 '<p>The name promised a line 88 miles inland to Greenville. Instead the Maine Central leased the road and tied it into its Portland to Bangor main line at Burnham Junction, 33 miles from Belfast, and that is as far as it ever went. For 55 years the Belfast Branch did well: grain for poultry came north, and fish from Belfast&rsquo;s plants, shoes, farm produce and milk from the Turner Center Creamery in Unity went out. The railroad turned to diesel in 1946 and scrapped its last steam engine, No. 19, in 1950.</p>'
 '<ul class="amx-cal bml-mp" role="list">' + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in MP) + '</ul>'
 '<h3 class="amx-h3">Volunteers take the line back</h3>'
 '<p>When the original company folded, local people bought what they could. The Brooks Preservation Society, a 501(c)(3) run entirely by volunteers, now operates the railroad as its division, and every ticket helps pay for its stations, coaches and track. Volunteers keep the station and grounds at Brooks and at City Point, rehabilitate passenger coaches, walk track patrols, renew ties, line and surface the rails, clean culverts and maintain the rail cars and work equipment. The engineers, conductors, car attendants and ticket agents come from the same ranks, trained in the railroad&rsquo;s own program. Wikipedia records the results: track from Burnham Junction to the old Thorndike feed mill brought up to FRA Class 1, ditches and culverts redone along the corridor, a Maine Central Pullman and a Swedish State Railways dining car restored. The railroad now marks more than 155 years of railroading from Unity.</p>'
 '</section>')

ROSTER = [
 ('No. 50', 'GE 70-ton, 1946', 'Bought new by the old railroad in November 1946 as its first diesel, and the railroad says it has spent its entire life on this line. Out of service awaiting a rebuild of its engine and turbocharger.'),
 ('No. 53', 'GE 70-ton', 'Came from Vermont&rsquo;s Montpelier &amp; Barre in 1970 and was saved from scrap by the society. The workhorse until it failed just before the 2018 Common Ground Fair; a cylinder has been replaced and reassembly is on hold.'),
 ('No. 1950', 'GE 44-ton', 'Arrived badly vandalized and needing traction motors. It now runs, has handled equipment moves, and is meant for lighter trains once painting is done.'),
 ('The GP9', 'EMD road switcher', 'Bought by the society on payments, it pulls most trains today, the red and blue diesel in most of the railroad&rsquo;s photos.'),
 ('The cars', 'open-air and vintage', 'An open-air observation car, a 1926 Lackawanna chair car built by Pullman, a stainless steel ex-Maine Central coach and cafe car and an ex-Maine Central caboose, per Wikipedia. The coaches have windows that open.'),
]
cars = ('<section class="rtt-mp-sec amx" id="cars" aria-labelledby="bml-cars-h"><h2 id="bml-cars-h">Four diesels and a turntable from Caribou</h2>'
 '<p>The railroad does not post a full roster, but its fundraising page is frank about every engine&rsquo;s health, which says a lot about how a volunteer railroad works: money comes in, one locomotive gets fixed at a time, and the others wait.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n, c, d in ROSTER) + '</dl>'
 + fig('DSCF2233.jpg', 2055, 1233, 'A red diesel switcher lettered Belfast and Moosehead Lake with the number 53 and a white chevron stands beside a green locomotive among bare trees', 'No. 53 at the grain mill in Thorndike in spring 2009, with No. 50 behind.')
 + '<h3 class="amx-h3">The turntable project</h3>'
 '<p>Unity once had a turntable, brought from Limestone, Maine, but the owners of the property sold it to the Great Smoky Mountains Railroad before the society owned it. Dead River Company then donated the former Bangor &amp; Aroostook turntable from Caribou, the same design, and in 2022 it came down to Unity on an extended flatbed. The pit has been cleaned and a new switch put in for the approach track; the railroad is still raising money to finish it.</p>'
 '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A town&rsquo;s own railroad, still running on its name</h2><p>Belfast voters approved the bonds that built this line and held most of its stock from 1867 to 1991. The track no longer reaches Belfast, but volunteers keep the name, the stations and the trains going out of Unity.</p></aside>')

# ---------------------------------------------------------------- 3. Other trains
TRIPS = [
 ('18', 'adult fare', 'Unity Maine Train', 'Weekends in season &middot; about 1 hour',
  'The plain ride and the cheapest: a round trip out of Unity and back, with the open-air car for anyone who wants nothing between them and the woods. Wikipedia describes the usual westbound run past Unity Pond and through the Burnham Bog.',
  'Adults $18, children $5.', 'unity-train'),
 ('23', 'adult fare', 'Fall Foliage Train Ride', 'Autumn &middot; about 1 hour',
  'The same hour on the rails timed for the color, when the bog and the pond edges go orange and red.',
  'Adults $23, children $10.', 'fall-foliage'),
 ('23', 'adult fare', 'Hot Cocoa &amp; Cookie Train', 'Cooler months &middot; about 1 hour',
  'A cocoa and cookie ride for chilly weekends, the closest thing to the Kringle Flyer without Santa.',
  'Adults $23, children $12.', 'cocoa-cookie'),
 ('29', 'adult fare', 'Pizza &amp; Whoopie Pie Train', 'About 1 to 1.5 hours',
  'Supper on board: pizza and then Maine&rsquo;s whoopie pie. The longest regular ride on the menu.',
  'Adults $29, children $19.', 'pizza-whoopie'),
]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="bml-trips-h"><h2 id="bml-trips-h">Rides on the Unity timetable</h2>'
 '<p>Outside December the railroad runs weekend round trips from Unity station. A tourism listing puts the season at roughly Memorial Day weekend to late October, with holiday trains after that; the railroad posts exact dates and times only on its Etix calendar. Every trip returns to Unity, so there is no car shuffle to plan.</p>'
 '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, name, k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>', bk(ETIX, 'See dates on Etix', key, 'amx-btn')) for n, u, name, k, body, fare, key in TRIPS)
 + '</ol>'
 + fig('198527103_10159935637784386_492251150302895752_n.jpg', 2048, 1365, 'A conductor in a vest and cap sets a pizza box on a table in a vintage coach where a family and their Australian shepherd sit by a lakeside window', 'Pizza night, with the family dog along.')
 + '<div class="amx-depots"><div><h3>Unity station</h3><p>Enter 212 Depot Street, Unity, ME 04988 in your GPS; the railroad&rsquo;s FAQ gives the station itself as 210 Depot Street. Every excursion and the Kringle Flyer board here. Mail: P.O. Box 326, Unity, ME 04988.</p>'
 + ext('https://www.google.com/maps/search/?api=1&amp;query=212%20Depot%20Street%2C%20Unity%2C%20ME%2004988', 'Directions') + '</div>'
 '<div><h3>Common Ground Fair trains</h3><p>During the Common Ground Country Fair, trains shuttle all day between Unity, Thorndike and the fair&rsquo;s own platform behind the administrative buildings, roughly every 20 to 25 minutes from 8:40 am. Park at Envirem Organics for Unity or at the Thorndike Mill sites. Getting off at the fair needs both a train ticket and a fair ticket, and the fair allows service animals only.</p>'
 + ext(BM + '/common-ground-fair-train-schedule/', 'Fair train schedule') + '</div></div>'
 '<p>Groups can charter a whole train through group_tours@belfastandmooseheadlakerail.org or (888) 317-2142; the railroad pitches it for functions and for groups whose own event fell through. The railroad also trains volunteer guides for railcycle outings, and the Rail Bikes link on its menu leads to Revolution Rail&rsquo;s Belfast Station Run, a separate business: e-assist bikes on an 8-mile round trip over coastal brooks, $110 for two seats and $200 for four.</p>'
 '<p class="amx-note">Rides, lengths and fares from bmlrail.com&rsquo;s Ride the Train page, fair details from its Common Ground pages, rail bike details from revrail.com, checked December 8, 2026.</p></section>')

fares = ('<section class="rtt-mp-sec amx amx-cars" id="fares" aria-labelledby="bml-fares-h"><h2 id="bml-fares-h">What a Unity ticket costs</h2>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Belfast and Moosehead Lake Railroad fares, checked December 8, 2026</caption><thead><tr><th scope="col">Train</th><th scope="col">Adult</th><th scope="col">Child</th><th scope="col">Minutes</th><th scope="col">On board</th></tr></thead><tbody>'
 '<tr><th scope="row">Kringle Flyer</th><td>$30</td><td>$15</td><td>60</td><td>Santa, elves, cocoa, a cookie, a gift per child; children 3 to 12, plus fees</td></tr>'
 '<tr><th scope="row">Unity Maine Train</th><td>$18</td><td>$5</td><td>60</td><td>The ride and the open-air car</td></tr>'
 '<tr><th scope="row">Fall Foliage Train</th><td>$23</td><td>$10</td><td>60</td><td>Autumn color</td></tr>'
 '<tr><th scope="row">Hot Cocoa &amp; Cookie</th><td>$23</td><td>$12</td><td>60</td><td>Cocoa and cookies</td></tr>'
 '<tr><th scope="row">Pizza &amp; Whoopie Pie</th><td>$29</td><td>$19</td><td>90</td><td>Pizza and whoopie pies; 60 to 90 minutes</td></tr>'
 '</tbody></table></div>'
 '<p>Buy online on Etix or call (888) 317-2142; gift cards are sold online too, and the railroad suggests one, a membership or a donation if you cannot ride yourself. Changes or cancellations made at least 10 days before departure cost 15 percent; inside 10 days the fee is 30 percent. Trains run whatever the weather, and if a train runs there is no refund. If the railroad cancels, you get a gift card good for one year instead of your money back. Miss the train and the ticket is lost.</p></section>')

SEASONS = [('kringle-2027', 'Kringle Flyer 2027', True), ('season-2027', 'Spring and summer trains 2027', False), ('fall-2027', 'Fall Foliage Trains 2027', True), ('fair-2027', 'Common Ground Fair trains', False)]
NAMES = {'kringle-2027': 'Belfast & Moosehead Lake Kringle Flyer 2027', 'season-2027': 'Belfast & Moosehead Lake spring and summer trains 2027', 'fall-2027': 'Belfast & Moosehead Lake Fall Foliage Trains 2027', 'fair-2027': 'Belfast & Moosehead Lake Common Ground Fair trains',
         'kringle-flyer': 'Kringle Flyer 2026', 'unity-train': 'Unity Maine Train', 'fall-foliage': 'Fall Foliage Train Ride', 'cocoa-cookie': 'Hot Cocoa & Cookie Train', 'pizza-whoopie': 'Pizza & Whoopie Pie Train'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="bml-year-h"><h2 id="bml-year-h">Twelve months at Unity station</h2>'
 '<ul class="amx-cal" role="list"><li><b>Winter</b><span>Quiet after the Kringle Flyer. Volunteers work on track and equipment; watch Etix for any cocoa trains.</span></li>'
 '<li><b>Late May</b><span>Weekend excursions start around Memorial Day weekend.</span></li>'
 '<li><b>Summer</b><span>Unity Maine Trains and Pizza &amp; Whoopie Pie suppers; open windows and the open-air car at their best.</span></li>'
 '<li><b>September</b><span>Common Ground Country Fair: trains run all day to the fair platform.</span></li>'
 '<li><b>October</b><span>Fall Foliage Train Rides through the color, then the season winds down late in the month.</span></li>'
 '<li><b>Thanksgiving to Dec 22</b><span>Kringle Flyer, four trains a day on weekends.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="bml-alert-h"><h3 id="bml-alert-h">Hear when Unity trains go on sale</h3><p>The railroad posts dates on Etix a season at a time. Tick what your family wants and we will send one note when tickets open.</p>'
 '<fieldset><legend class="rtt-sr">Belfast and Moosehead Lake trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Rally Takes the Train sends these, not the railroad, and only about the trains you tick. One click takes you off the list. <a href="/privacy">Privacy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="bml-kids-h"><h2 id="bml-kids-h">Which Unity ride for which child</h2>'
 + fig('310450014_10223031503595611_5826769214282045269_n.jpg', 1536, 2048, 'A girl in a plaid shirt sits at a wooden window frame in an old coach looking out at autumn trees, her reflection in the glass', 'A window seat on a fall ride.')
 + '<ul class="amx-age" role="list"><li><b>Under 3</b><span>The Kringle Flyer charges from age 3, and an hour is about right for a lap rider. Bring a carrier; the aisles are narrow.</span></li>'
 '<li><b>3 to 6</b><span>The Kringle Flyer or the Hot Cocoa &amp; Cookie Train. Santa comes to the seat, so shy children do not have to line up.</span></li>'
 '<li><b>7 to 10</b><span>Ride the open-air car on the Unity Maine Train or the Fall Foliage run and look for the pond, the bog and the bridges.</span></li>'
 '<li><b>11 and up</b><span>The Pizza &amp; Whoopie Pie Train, or the Common Ground Fair shuttle for a day out. Teens who like machines can ask about volunteering.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Dogs can come.</b> Well-behaved dogs ride if they stay off the seats; bring bags for the station lawn. The fair trains are the exception: service animals only.</li>'
 '<li><b>Layers, always.</b> No car is climate controlled, in July or December.</li>'
 '<li><b>Bathroom first.</b> Restrooms are at the station only.</li>'
 '<li><b>Souvenirs ride along.</b> The gift shop is on the train during the season, not in the depot.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
HL = '<ul class="rtt-mp-hl" role="list"><li>Railroad history since 1871</li><li>All-volunteer nonprofit crew</li><li>One-hour round trips from Unity</li><li>Open-air car and opening windows</li><li>Well-behaved dogs can ride</li><li>Kringle Flyer through December 22</li></ul>'
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Weekend excursions in season; doors open one hour before departure. See the online calendar for times</dd>', '<dd>Weekend excursions in season; Kringle Flyer December 12, 13, 19 and 20 at 10:00 am, noon, 2:00 and 4:00 pm and December 21 and 22 at 11:00 am, 1:00 and 3:00 pm, 2026; doors open one hour before departure</dd>'),
             ('<dd>Unity Maine Train: adults $18, children $5; themed trains $23 to $29 for adults</dd>', '<dd>Unity Maine Train: adults $18, children $5; themed trains $23 to $29 for adults; Kringle Flyer $30 adults, $15 children 3 to 12, plus fees</dd>'),
             ('<dd>Santa Express, Fall Foliage Train Ride, Hot Cocoa &amp; Cookie Train, Pizza &amp; Whoopie Pie Train, Common Ground Fair Train</dd>', '<dd>Kringle Flyer (the Santa train), Fall Foliage Train Ride, Hot Cocoa &amp; Cookie Train, Pizza &amp; Whoopie Pie Train, Common Ground Fair Train</dd>'),
             ('checked October 19, 2026. Confirm before you go.</p>', 'checked December 8, 2026. Confirm before you go.</p>' + HL)]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
assert panel.count('<div') == panel.count('</div>'), (panel.count('<div'), panel.count('</div>'))
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="bml-before-h"><h2 id="bml-before-h">Before you turn onto Depot Street</h2>'
 + fig('bg-2.jpeg', 2000, 1332, 'Seen from above, a red and blue diesel leads passenger cars along a single track cut through a mixed forest with the first fall color', 'The train in the woods outside Unity.', 'Amanda Payson, via Belfast &amp; Moosehead Lake Railroad')
 + '<ul class="amx-dos" role="list">'
 '<li><b>GPS.</b> Type 212 Depot Street, Unity, not the railroad&rsquo;s name. Unity sits between Waterville and Bangor in Waldo County.</li>'
 '<li><b>Timing.</b> Doors open an hour before departure, and the train leaves on the railroad&rsquo;s own clock. The railroad asks riders not to come more than 15 minutes ahead of the train time, and late arrivals are not refunded.</li>'
 '<li><b>Tickets.</b> Reservations are recommended for every trip. Walk-up sales are limited, especially for themed, food, fall, Christmas and winter trains.</li>'
 '<li><b>Accessibility.</b> Because of the age of the cars and their narrow hallways, they cannot take walkers, wheelchairs or motorized scooters. Call (888) 317-2142 to talk it through before booking.</li>'
 '<li><b>Food nearby.</b> Mammie&rsquo;s Country Kitchen is right across from the station; Unity House of Pizza, Subway, Aroma Joe&rsquo;s and Dunkin are in town.</li>'
 '<li><b>Make a day of it.</b> The railroad points riders to the Maine Alpaca Experience, the Amish general store and charcuterie, Unity Pond Pottery, the Farwell Project at Thorndike Mill, the Hills to Sea Trail and the Saturday Unity Market.</li></ul>'
 + panel + '</section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
near = near.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '<section class="rtt-mp-sec rtt-rv" id="nearby-sec" aria-labelledby="nearby">', 1)
share = (f'<aside class="amx amx-share" aria-labelledby="bml-share-h" data-ke-skip><img src="{WP}bg-1.jpeg" alt="Wide aerial view of a long pond at dusk with a train crossing a short bridge between wooded islands" width="2048" height="972" loading="lazy" decoding="async"><div><h2 id="bml-share-h">Riding with grandparents or cousins?</h2><p>Send them the Kringle Flyer days, the fares and the Unity station tips so everyone meets at the same train.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (BM + '/ride-the-train/', 'Ride the Train: rides and fares'), (BM + '/about/', 'About, FAQ and history links'), (BM + '/support/', 'Support: locomotive and turntable projects'),
    (BM + '/common-ground-fair-train-schedule/', 'Common Ground Fair train schedule'), (BM + '/common-ground-country-fair-station-directions/', 'Common Ground Fair station directions'),
    (ETIX, 'Tickets on Etix'), ('https://z1073.com/kringle-flyer-belfast-moosehead-railroad/', 'Z107.3: the 2026 Kringle Flyer schedule'),
    ('https://en.wikipedia.org/wiki/Belfast_and_Moosehead_Lake_Railroad_(1871%E2%80%932007)', 'Wikipedia: the railroad from 1871 to 2007'),
    ('https://en.wikipedia.org/wiki/Belfast_and_Moosehead_Lake_Railroad_(2009)', 'Wikipedia: the railroad since 2009'),
    ('https://www.revrail.com/belfast-station-run', 'Revolution Rail: Belfast Station Run')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Facts come from the railroad&rsquo;s own website, FAQ, fundraising and fair pages, its Etix listings and, for history and equipment, Wikipedia. First written October 19, 2026; Christmas trains, fares and policies checked again December 8, 2026. Photos are the railroad&rsquo;s own.')

FAQ = [
 ('Is there a Santa train in Unity, Maine?', 'Yes. The Kringle Flyer runs from Unity station on December 12, 13, 19 and 20, 2026 at 10:00 am, noon, 2:00 and 4:00 pm, and on Monday and Tuesday, December 21 and 22 at 11:00 am, 1:00 and 3:00 pm. Santa and his elves visit every child, who gets a small gift, with hot cocoa and a homemade cookie for everyone.'),
 ('How much is the Kringle Flyer?', '$30 for adults 13 and up and $15 for children 3 to 12, plus ticketing fees. Book on Etix or call (888) 317-2142, and do not count on walk-up tickets for Christmas trains.'),
 ('Where does the Unity train ride leave from?', 'Every trip starts and ends at Unity station on Depot Street. The railroad asks you to put 212 Depot Street, Unity, ME 04988 in your GPS; its FAQ lists the station itself at 210 Depot Street. Mail goes to P.O. Box 326, Unity, ME 04988.'),
 ('What is the Belfast &amp; Moosehead Lake Railroad schedule?', 'Weekend round trips from Unity station in season, which a tourism listing puts at roughly Memorial Day weekend to late October, plus special trains such as the Common Ground Fair shuttle in September and the Kringle Flyer from Thanksgiving weekend to December 22. Exact dates and times are on the railroad&rsquo;s Etix calendar. Doors open an hour before each train.'),
 ('How much are Belfast &amp; Moosehead Lake Railroad tickets?', 'As posted December 8, 2026: the Unity Maine Train is $18 for adults and $5 for children, the Fall Foliage Train $23 and $10, the Hot Cocoa &amp; Cookie Train $23 and $12, the Pizza &amp; Whoopie Pie Train $29 and $19, and the Kringle Flyer $30 and $15 plus fees.'),
 ('Can I buy tickets at the station?', 'Only in limited numbers. Walk-up sales at Unity station are limited, especially for themed, food, fall, Christmas and winter trains, so the railroad recommends buying online. Gift cards are also sold online.'),
 ('How long is the Unity train ride?', 'About an hour on most trains, round trip, so you come back to Unity station. The Pizza &amp; Whoopie Pie Train runs about 1 to 1.5 hours. Trains leave by the railroad&rsquo;s clock, and the railroad suggests arriving no more than 15 minutes before departure.'),
 ('Does the train go to Belfast?', 'Not anymore. The city of Belfast ended the volunteers&rsquo; lease on its section in 2012, and part of that track is now the Passy Rail Trail. Trains then ran from City Point station, at the edge of Belfast, from 2013 until excursions moved to Unity; since 2018 every trip boards in Unity, about 21 miles inland, and City Point stores equipment.'),
 ('Is there a train to the Common Ground Fair?', 'Yes. During the Common Ground Country Fair, trains run all day between Unity, Thorndike and a platform at the fairgrounds, roughly every 20 to 25 minutes from 8:40 am. You need a train ticket and a fair ticket to get off at the fair, and only service animals are allowed. Parking for the Unity train is at Envirem Organics.'),
 ('Can dogs ride the Belfast &amp; Moosehead Lake Railroad?', 'Yes, on regular trains. Well-behaved dogs are allowed if they stay off the seats, and owners clean up after them on the lawn. The fair trains are service animals only, because the fair does not allow pets.'),
 ('Is the train heated?', 'No car is climate controlled. The coaches have windows that open and there is an open-air car, so on the Kringle Flyer dress for the cold, and in summer expect fresh air rather than air conditioning.'),
 ('Is the Belfast &amp; Moosehead Lake Railroad wheelchair accessible?', 'No. Because of the age of the passenger cars, narrow hallways and other limits, the cars are not accessible to riders using walkers, wheelchairs or motorized scooters. Call (888) 317-2142 to talk through options before booking.'),
 ('What happens if it rains or snows?', 'Trains run regardless of the weather; the decision depends on conditions at the railroad. If the train runs, there is no refund. If the railroad cancels, you get a gift card valid for one year rather than a refund.'),
 ('What is the cancellation policy?', 'Changes or cancellations made at least 10 days before departure carry a 15 percent fee; less than 10 days before, the fee is 30 percent. Passengers who miss their train are not refunded.'),
 ('What is Belfast &amp; Moosehead Lake Railroad 1149?', 'Wikipedia records that in 1995 the railroad of that time bought steam locomotive 1149, a Swedish State Railways class B engine, for its excursions out of Unity. The present railroad does not mention it on its website or list it among its locomotives, so ask a volunteer or email info@belfastandmooseheadlakerail.org about where it is now.'),
 ('Is there a roster of Belfast &amp; Moosehead Lake locomotives?', 'Not a full one. The railroad&rsquo;s support page covers GE 70-tonners No. 50 (bought new in 1946) and No. 53, GE 44-ton No. 1950 and the GP9 that pulls most trains, with the repair status of each. Wikipedia lists the cars, including an open-air observation car and a 1926 Lackawanna Pullman chair car.'),
 ('When did the original Belfast &amp; Moosehead Lake Railroad operate?', 'It was chartered in 1867, built between August 1868 and December 1870, and ran from 1871 to 2007 as a standard gauge shortline from Belfast to Burnham Junction. The city of Belfast owned most of it until 1991. Today&rsquo;s excursion railroad carries on the name.'),
 ('Who runs the Belfast &amp; Moosehead Lake Railroad today?', 'It is a division of the Brooks Preservation Society, an all-volunteer 501(c)(3) nonprofit. Ticket sales, memberships and donations pay for preservation and restoration of its stations, coaches, track and locomotives.'),
 ('Is the train good for toddlers?', 'Yes, for most families. Rides last about an hour, children&rsquo;s fares on the Unity Maine Train are $5, and the themed trains come with cocoa, cookies or pizza. Bring layers, plan a restroom stop at the station, and use a carrier rather than a stroller in the narrow aisles.'),
 ('Where can I see photos and reviews?', 'The railroad posts photos on Facebook, Instagram and Pinterest and features local photographers on its website. Riders post reviews and photos on Tripadvisor and the railroad&rsquo;s Facebook page.'),
 ('Does the railroad do charters, group tours or volunteering?', 'Yes. Email group_tours@belfastandmooseheadlakerail.org or call (888) 317-2142 to charter a train. Volunteers work as engineers, conductors, car attendants, ticket and station agents, railcycle guides, track and restoration crews, phone answerers, grant writers and web helpers; operating roles need experience or the railroad&rsquo;s training. Write to info@belfastandmooseheadlakerail.org.'),
 ('What train museums are near Unity?', 'The Cole Land Transportation Museum in Bangor is about 29 miles away, the Maine Forest &amp; Logging Museum at Leonard&rsquo;s Mills about 38 miles and the WW&amp;F Railway Museum in Alna about 41 miles. The Downeast Scenic Railroad in Hancock is about 47 miles away for a second train ride.'),
]
strip = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Unity train rides: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Kringle Flyer'), ('story', 'Belfast&rsquo;s own railroad'), ('cars', 'Locomotives and turntable'), ('trips', 'Rides the rest of the year'),
    ('fares', 'Fares and policies'), ('year', 'The year and ticket alerts'), ('kids', 'Which ride for which child'), ('before', 'Before you go'),
    ('nearby-sec', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'The Belfast & Moosehead Lake Railroad, a volunteer heritage railroad founded on a line Belfast voters built in 1867 to 1870, runs one-hour trains from Unity, Maine, with the Kringle Flyer Santa train through December 22, 2026.'
PL = {"@type": "Place", "name": "Unity station", "address": {"@type": "PostalAddress", "streetAddress": "212 Depot Street", "addressLocality": "Unity", "addressRegion": "ME", "postalCode": "04988", "addressCountry": "US"}}
def trip(key, url, name, desc, offers, dur):
    return {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url, "duration": dur,
            "provider": {"@id": f"{U}#operator"},
            "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url} for n, p in offers]}
TT = [trip('kringle-flyer', KF, 'Kringle Flyer', 'One-hour Santa train from Unity station with Santa and his elves, hot cocoa, a homemade cookie, Christmas music and a small gift for every child; December 12, 13, 19, 20, 21 and 22, 2026.',
           [('Adult 13 and up', 30), ('Child 3 to 12', 15)], 'PT1H'),
      trip('unity-train', ETIX, 'Unity Maine Train', 'One-hour round trip from Unity station with an open-air car, weekends in season.', [('Adult', 18), ('Child', 5)], 'PT1H'),
      trip('themed', ETIX, 'Themed trains from Unity', 'Fall Foliage Train Ride, Hot Cocoa & Cookie Train and Pizza & Whoopie Pie Train, round trips from Unity station.',
           [('Fall Foliage adult', 23), ('Fall Foliage child', 10), ('Hot Cocoa & Cookie adult', 23), ('Hot Cocoa & Cookie child', 12), ('Pizza & Whoopie Pie adult', 29), ('Pizza & Whoopie Pie child', 19)], 'PT1H30M')]
DAYSPEC = lambda days, o, c, f, t: {"@type": "OpeningHoursSpecification", "name": "Kringle Flyer departures", "dayOfWeek": [f"https://schema.org/{d}" for d in days], "opens": o, "closes": c, "validFrom": f, "validThrough": t}
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T18:30:00-08:00'; n['description'] = LEDE
    if 'Museum' in ts or 'TouristAttraction' in ts:
        n['description'] = LEDE
        n['priceRange'] = '$5 to $30 per rider'
        n['telephone'] = '+1-888-317-2142'
        n['openingHoursSpecification'] = [DAYSPEC(['Saturday', 'Sunday'], '10:00', '17:00', '2026-12-12', '2026-12-20'), DAYSPEC(['Monday', 'Tuesday'], '11:00', '16:00', '2026-12-21', '2026-12-22')]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares', 'Fares')] + [
            {"@type": "PropertyValue", "name": "Fares", "value": "Unity Maine Train $18 adults, $5 children; Fall Foliage $23/$10; Hot Cocoa & Cookie $23/$12; Pizza & Whoopie Pie $29/$19 (checked December 8, 2026)"},
            {"@type": "PropertyValue", "name": "Kringle Flyer 2026", "value": "Dec 12, 13, 19, 20 at 10, 12, 2, 4; Dec 21, 22 at 11, 1, 3; $30 adults 13+, $15 children 3 to 12, plus fees"},
            {"@type": "PropertyValue", "name": "Line", "value": "Former Belfast & Moosehead Lake Railroad, 33.07 miles Belfast to Burnham Junction, chartered 1867; trains now based at Unity (MP 24.95)"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-bml')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
EXTRA = ('<style id="amx-bml-css">.rtt-post.rtt-post.amx-page figure.amx-ph{margin:22px 0!important;padding:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 '.rtt-post.rtt-post.amx-page #kids figure.amx-ph img{max-width:420px;max-height:520px}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption span{display:block;font-size:12px}'
 '.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}'
 '.rtt-post.rtt-post.amx-page .amx-show span{display:block;font-size:15px;line-height:1.5;margin-top:6px}'
 '.rtt-post.rtt-post.amx-page .amx-cal.bml-mp li b{white-space:normal}'
 '.rtt-post.rtt-post.amx-page .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Belfast & Moosehead Lake Railroad: Kringle Flyer, Unity train rides and fares'),
             ('"arkansas-missouri"', '"belfast-moosehead-lake"'), ('"amx-1"', '"amx-bml-unity-1"'), ('"ar-springdale"', '"me-unity"'),
             ('"Arkansas & Missouri Railroad"', '"Belfast & Moosehead Lake Railroad"'), ('"Springdale"', '"Unity"'), ('"Arkansas"', '"Maine"')]:
    assert a in JS, a
    JS = JS.replace(a, b)

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + cars + trips + fares + year + kids + before + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-maine"><span aria-hidden="true">&larr;</span> All train museums in Maine</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'rtt-s1', 'look-inside', 'rtt-mp-rally', 'Bring Rally'] if (w in txt) or (w.startswith('rtt') and w in NEW)])
