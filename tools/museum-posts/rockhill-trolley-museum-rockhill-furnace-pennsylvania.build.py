# Rockhill Trolley Museum, Dec 8 2026 (agent 8 run 4): A&M (amx) design, RULE ZERO + RULE ONE.
# Original had no kids mode, no Museum Verified block. Kept: crumb, passport (rtt-mu-pass) + share row, glance/contact panel,
# nearby, more links, claim box, sources, crosslinks, every true fact. Removed: flip book, Bring Rally along, coloring box, Amazon card.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'rockhill-trolley-museum-rockhill-furnace-pennsylvania'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
TAG = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FHI = lambda pk: f'https://fareharbor.com/embeds/book/rockhilltrolley/items/{pk}/?full-items=yes&amp;flow=no&amp;{TAG}'
SANTA, RIDES = 414978, 380412
RM = 'https://rockhilltrolley.org'
RIDE = '/christmas-train-rides/pennsylvania/santas-trolley-rockhill-furnace'
EBTR = '/christmas-train-rides/pennsylvania/christmas-in-coal-country-rockhill-furnace'
EBTM = '/museums/east-broad-top-railroad-rockhill-furnace-pennsylvania'
bk = lambda pk, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{FHI(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
WP = RM + '/wp-content/uploads/'
CDN = 'https://cdn.filestackcontent.com/'
def fig(src, w, hh, alt, cap):
    return f'<figure class="amx-ph"><img src="{src}" alt="{alt}" width="{w}" height="{hh}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: Rockhill Trolley Museum.</span></figcaption></figure>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
assert 'rtt-mu-pass' in row
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="PA">\n' + crumb
 + '<p class="rtt-post__meta"><span>Rockhill Furnace, Pennsylvania &middot; Updated December 8, 2026 &middot; 13 min read</span></p>'
 + '<p class="rtt-post__lede">Volunteers have been running old streetcars through the Aughwick Valley since 1960, on a short electric line across the street from the East Broad Top, and on one more December Saturday this year a heated antique trolley carries Santa out to Blacklog Narrows.</p>'
 + '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--tr">Trolley and streetcar museum</span><span class="rtt-mu-tag rtt-mu-tag--x">Trolley rides</span><span class="rtt-mu-tag rtt-mp-status">Santa&rsquo;s Trolley Saturday, December 12, 2026; regular rides Fridays to Sundays from May</span></p>'
 + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
SLOTS = ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '1:00', '1:30', '2:00']
slots = '<ul class="rkx-slots" role="list">' + ''.join(f'<li>{t}</li>' for t in SLOTS) + '</ul>'
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="rkx-xmas-h"><h2 id="rkx-xmas-h">Santa rides the last car out to Blacklog Narrows</h2>'
 '<p>Santa&rsquo;s Trolley is the museum&rsquo;s one winter event, and it is small in the best way: a heated antique streetcar trimmed for Christmas rolls out along Blacklog Creek to the platform at Blacklog Narrows, Santa steps aboard with a &ldquo;Ho, Ho, Ho,&rdquo; and he works his way down the aisle to every child. Every ticket costs five dollars. The first of the two 2026 Saturdays, December 5, has already run, so one day is left.</p>'
 + fig(CDN + '4sAvTuSVCzfVHpqqkNwr', 1540, 1015, 'Santa in a red suit waves beside a red and cream antique trolley with a wreath on its front, snow on the ground', 'Santa beside a decorated car at Rockhill.')
 + '<ol class="amx-list" role="list">'
 + xtrip('12', 'December, Saturday', 'Santa&rsquo;s Trolley', 'Saturday, December 12, 2026 &middot; trips every half hour from 10:00 am to 2:00 pm &middot; about 30 to 40 minutes &middot; 430 Meadow Street',
   '<p>Children 13 and under get a word with Santa and a small gift. Back on the grounds, the Trolley Pavilion pours free hot chocolate with a cookie, and the Museum Store has photo displays and train and trolley gifts. Reservations are not required: buy ahead online, or walk up to the ticket counter on the day.</p>'
   '<p class="amx-trip__fare">All tickets $5, rain, snow or shine. Children under 2 ride free. Child discounts do not apply on Santa day because every child gets a gift.</p>' + slots,
   bk(SANTA, 'Choose a Santa&rsquo;s Trolley time', 'santas-trolley') + f'<a class="amx-link" href="{RIDE}">Our Santa&rsquo;s Trolley guide</a>' + ext(RM + '/santas-trolley-at-the-rockhill-trolley-museum/', 'Museum&rsquo;s Santa page'), 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<div class="amx-show"><p><b>Make it a double</b><span>The East Broad Top&rsquo;s Christmas in Coal Country steam train leaves Orbisonia Station, across Meadow Street, Fridays to Sundays through December 20, 2026, with departures from 11 am to 7 pm. The two are separate tickets from separate organizations, so pick a trolley time and a train time that do not overlap. A 10:00 or 10:30 trolley and an early afternoon train is an easy pairing. '
 f'<a href="{EBTR}">Christmas in Coal Country, our guide</a></span></p></div>'
 '<p class="amx-note">Dates, times, prices and the gift age from rockhilltrolley.org and the museum&rsquo;s FareHarbor listing, checked December 8, 2026; on that day every December 12 departure was still bookable online. FareHarbor&rsquo;s terms give a full refund or credit with 24 hours&rsquo; notice by phone. ' + al('santa-2027', 'Email me when Santa&rsquo;s Trolley 2027 is set', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('1960', 'The museum is founded, and its first car arrives: Johnstown Traction No. 311, a double-truck Birney built by Wason in 1922. It still runs.'),
 ('Name', 'The operating line has long been called the Shade Gap Electric Railway, after the East Broad Top branch whose right of way the museum leases.'),
 ('Owner', 'Railways to Yesterday, Inc., a nonprofit with its corporate office in Allentown, owns the museum. It once used that corporate name in public, then switched to Rockhill to tie itself to its hometown.'),
 ('Season', 'Regular rides moved to Fridays, Saturdays and Sundays because the East Broad Top runs rail bikes on its line on other days.'),
 ('Oct 2026', 'Porto No. 172 traveled to the Williams Grove Historical Steam Engine Association&rsquo;s Fall Fest near Mechanicsburg, October 23 to 25.'),
]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="rkx-story-h"><h2 id="rkx-story-h">Coal country, borrowed rails, a Johnstown streetcar</h2>'
 '<p>Rockhill Furnace was an iron town before it was a railroad town. Its name comes from the Rockhill Iron Company&rsquo;s furnaces, and on every regular trip the car stops near Cummins Road, beside the biggest piece of those ruins left standing, while the motorman tells their story. Then the trolley carries on along Blacklog Creek to Blacklog Narrows and back.</p>'
 '<p>The museum calls itself Pennsylvania&rsquo;s first operating trolley museum. Its aim since the start has been to collect, restore and run trolley, interurban and transit cars, especially ones with Pennsylvania roots, and the roster reads like a list of the state&rsquo;s vanished streetcar systems: York, Johnstown, Philadelphia, Harrisburg, Lewistown, Scranton. A few cars came much farther, from Porto, Rio de Janeiro, Chicago and San Diego.</p>'
 '<p>The Rockhill grounds sit in Huntingdon County, in south central Pennsylvania between Harrisburg and Altoona, a few minutes from Raystown Lake. The trolley museum and the narrow gauge East Broad Top are neighbors and partners for some events, sharing volunteers and know-how, but they are not one organization and they do not honor each other&rsquo;s tickets.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 + fig(WP + '2018/06/311_1888x1256.jpg', 1888, 1256, 'An orange and cream Johnstown streetcar on the museum track with wooded hills behind', 'Johnstown No. 311, the car that started the collection in 1960.')
 + '<h3 class="amx-h3" id="crew">Who runs the bell</h3>'
 '<p>There is no paid staff running the trolleys. Members of Railways to Yesterday operate the cars, lead the tours, keep the store and do the slow restoration work in the shop. Anyone can join: a $40 Associate or $55 Sustaining membership brings the &ldquo;Retriever&rdquo; newsletter, an annual ride pass, store discounts and the chance to train as an operator, and family members add on for $10 each. Volunteers sign up for shifts online and need the museum&rsquo;s volunteer clearances; donations go to named restoration funds, online or by mail.</p>'
 '</section>')

ROSTER = [
 ('Porto No. 172', '1929, Porto, Portugal', 'A single-truck semi-convertible car built by the Porto tram company. The crowd favorite, and the one that went on tour to Williams Grove.'),
 ('Porto No. 249', '1904, Brill', 'A &ldquo;maxi-traction&rdquo; semi-convertible from Porto, the oldest car on the operating list.'),
 ('Rio No. 1875', '1912, Brill', 'An open car from Rio de Janeiro, Brazil, with benches and no side walls. The one to ride on a warm day.'),
 ('York Railways No. 163', '1924, Brill', 'A rare curved-side car from York, Pennsylvania. Its sister 162 waits in storage to become a cottage exhibit.'),
 ('Johnstown Nos. 311 and 355', '1922 Wason and 1925 St. Louis', 'Two cars from the Johnstown Traction Company; 311 was the museum&rsquo;s very first.'),
 ('PCC cars 6 and 2743', '1946 and 1947, St. Louis Car Co.', 'Streamlined cars from New Jersey Transit in Newark and the Philadelphia Transportation Company.'),
 ('P&amp;W &ldquo;Bullet&rdquo; No. 205', '1931, Brill', 'A high-speed interurban from the Philadelphia and Western, the line out to Norristown.'),
 ('Liberty Liner &ldquo;Independence Hall&rdquo;', '1941, St. Louis', 'A four-section articulated interurban that later ran for Philadelphia Suburban.'),
 ('Chicago Aurora &amp; Elgin No. 315', '1909, Kuhlman', 'A wooden interurban car from the Chicago area.'),
 ('San Diego Trolley No. 1019', '1982, Siemens-Duewag', 'A U2 light rail car from California and by far the newest thing on the property.'),
 ('Sweepers and plows', '1910 to 1915', 'Scranton sweeper 107, Iowa sweeper 3 and P&amp;W plow 10 still clear the line in winter.'),
 ('Waiting their turn', 'stored', 'Valley Railways 12 (1895), Lewistown &amp; Reedsville 23 (1914), Philadelphia Suburban 61 (1925), Harrisburg 710 (1913) and Philadelphia subway car 1009 (1936).'),
]
roster = ('<section class="rtt-mp-sec amx" id="cars" aria-labelledby="rkx-cars-h"><h2 id="rkx-cars-h">Twenty-some cars and where they came from</h2>'
 '<p>The museum decides each day which car goes out, and some operable cars run only on special occasions. If your family has its heart set on one, call (814) 447-9576 during open hours and ask. The full list, with builder, year and former owner for every number, is on the museum&rsquo;s collection page.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div> ' for n, c, d in ROSTER) + '</dl>'
 + fig(WP + '2018/06/2743_1604x1066.jpg', 1604, 1066, 'A green and cream Philadelphia PCC streetcar under a wide evening sky', 'Philadelphia PCC No. 2743.')
 + '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">Porto, Rio and San Diego on one country line in coal country</h2><p>A 1904 Porto tram, a 1912 Rio open car and a 1982 San Diego light rail car share a few miles of track beside a narrow gauge steam railroad, and you can walk from one ticket window to the other.</p></aside>')

# ---------------------------------------------------------------- 3. Booking the rest of the year
TRIPS = [
 ('4', 'trips a day', 'rides', 'Regular trolley ride and carbarn tour', 'Fridays to Sundays, May 1 to October 25 in 2026 &middot; 12:45, 2:00, 3:15 and 4:30 pm',
  'A round trip of 35 to 45 minutes past the iron furnace ruins to Blacklog Narrows, then a guided look at Carbarn 1 and the Buehler Shop, where cars wait for restoration. Carbarn 2 tours run daily at 2:45 pm with a trolley ticket. Extra rides go out when the crowd and the crew allow. The grounds open at noon and close at 5:15 pm.',
  '2026 fares: $12 adults (an all-day ticket), $10 children 2 to 12, free for 1 and under. AAA, AARP and NRHS cardholders get a discount, PBS MemberCard holders get two for one, and other trolley museums&rsquo; member cards are honored on regular days.', 'rides'),
 ('1', 'round trip at the controls', 'run-a-trolley', 'Run-A-Trolley', 'Saturdays and Sundays in the regular season, not on holiday event days &middot; advance reservation',
  'A museum instructor teaches the basics, then you drive a real electric car one round trip to Blacklog Narrows while your immediate family rides along. A gift people remember.',
  '$100 per person, including a one-year museum membership and trolley rides. Drivers must be 18 or older with a driver&rsquo;s license.', 'run-a-trolley'),
 ('12', 'people or more', 'groups', 'Groups, schools and charters', 'Birthdays, weddings, reunions, scouts, church outings, bus tours',
  'Groups of 12 or more on operating days pay $11 per adult and $9 per child 2 to 12 (not on special event days). On days the museum is closed, a bus tour package of ride, carbarn or shop tour and store runs about an hour and a half at $10 a person with a $300 minimum and a 50 percent deposit two weeks ahead; schools pay $5 a person. Charters of the low-powered cars are $100 an hour, two hours minimum.',
  'Book through the bus group and charter scheduler at (717) 250-0499 or rockhilltrolley@comcast.net, or the website form under &ldquo;Bus Tours.&rdquo; Reserving the pavilion alone can cost extra.', 'groups'),
]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="rkx-trips-h"><h2 id="rkx-trips-h">Ride, carbarn, steering a trolley</h2>'
 '<p>Outside Santa day, the museum runs a simple regular season. The 2026 season ended October 25 and the 2027 calendar was not posted when we checked, so the cards below carry an alert button. Walk-up tickets are sold inside the Museum Store, which took over from the old booth near Meadow Street, and online through the museum&rsquo;s booking page.</p>'
 '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, (f'<a href="{FHI(RIDES)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="rides">{name}{SR}</a>' if key == 'rides' else name), k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>', al(akey)) for n, u, key, name, k, body, fare, akey in TRIPS)
 + '</ol>'
 + fig(WP + '2018/06/315_Shop_2048x1365.jpg', 2048, 1365, 'A dark green wooden interurban car parked inside the restoration shop among tools and parts', 'Chicago Aurora &amp; Elgin No. 315 in the shop.')
 + '<p class="amx-note">Hours, fares, discounts, group rates and the Run-A-Trolley terms from rockhilltrolley.org, checked December 8, 2026. Admission was free for everyone on Free Museum Day, September 19, 2026.</p></section>')

fares = ('<section class="rtt-mp-sec amx amx-cars" id="fares" aria-labelledby="rkx-fares-h"><h2 id="rkx-fares-h">What a trolley day costs</h2>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Rockhill Trolley Museum fares, checked December 8, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adult</th><th scope="col">Child 2 to 12</th><th scope="col">Under 2</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Santa&rsquo;s Trolley</th><td>$5</td><td>$5</td><td>$0</td><td>Gift for children 13 and under, cocoa and a cookie</td></tr>'
 '<tr><th scope="row">Regular ride and tour</th><td>$12</td><td>$10</td><td>$0</td><td>2026 season; adult ticket good all day</td></tr>'
 '<tr><th scope="row">Group of 12 or more</th><td>$11</td><td>$9</td><td>$0</td><td>Operating days, not special events</td></tr>'
 '<tr><th scope="row">Run-A-Trolley</th><td>$100</td><td>n/a</td><td>n/a</td><td>18 and over, licensed driver, membership included</td></tr>'
 '</tbody></table></div>'
 '<p>The museum store takes cash, Visa, Mastercard, American Express and Discover. Trolley tickets never cover East Broad Top trains, and East Broad Top tickets never cover the trolleys.</p></section>')

SEASONS = [('santa-2027', 'Santa&rsquo;s Trolley 2027', True), ('rides', 'Regular trolley season 2027', True), ('run-a-trolley', 'Run-A-Trolley dates', False), ('groups', 'Group and school bookings', False)]
NAMES = {'santa-2027': "Santa's Trolley 2027 (Rockhill)", 'rides': 'Rockhill Trolley Museum 2027 season', 'run-a-trolley': 'Rockhill Run-A-Trolley', 'groups': 'Rockhill group and school visits', 'santas-trolley': "Santa's Trolley 2026 (Rockhill)"}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="rkx-year-h"><h2 id="rkx-year-h">A Friday to Sunday trolley season</h2>'
 '<p>This is how 2026 ran. The museum posts each year&rsquo;s dates on its Hours and Fares page, and special events can change the departures and skip the tours.</p>'
 '<ul class="amx-cal" role="list"><li><b>Jan to Apr</b><span>No public rides. Bus tours and school groups can sometimes book a closed day.</span></li>'
 '<li><b>May 1</b><span>Regular season opens: Fridays to Sundays, noon to 5:15 pm.</span></li>'
 '<li><b>Summer</b><span>The open Rio car comes into its own; weekend Run-A-Trolley sessions by reservation.</span></li>'
 '<li><b>September</b><span>Free Museum Day (September 19 in 2026).</span></li>'
 '<li><b>October</b><span>Last regular weekend (October 25 in 2026) and the Williams Grove trip for Porto 172.</span></li>'
 '<li><b>December</b><span>Santa&rsquo;s Trolley on two Saturdays, December 5 and 12 in 2026.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="rkx-alert-h"><h3 id="rkx-alert-h">Tell me when the trolleys are back</h3><p>Tick what you want to hear about and we will send one note when the museum posts the dates.</p>'
 '<fieldset><legend class="rtt-sr">Rockhill trolley dates to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This note comes from Rally Takes the Train, not from the museum, and only about the boxes you tick. Unsubscribe in one click. <a href="/privacy">Our privacy page</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="rkx-kids-h"><h2 id="rkx-kids-h">Which car for which kid</h2>'
 + fig(WP + '2018/05/1875_Meadow.jpg', 960, 720, 'Riders on the benches of a yellow open trolley car beside a flower bed on a sunny day', 'Rio No. 1875, the open car.')
 + '<ul class="amx-age" role="list"><li><b>Toddlers</b><span>A half-hour ride and Santa at your seat is just right, and under 2 ride free. In summer, ask for the open car and let them feel the breeze.</span></li>'
 '<li><b>4 to 8</b><span>The bell, the motorman&rsquo;s controller and the stop at the iron furnace ruins hold their attention; the carbarn afterward is full of cars bigger than a school bus.</span></li>'
 '<li><b>9 to 12</b><span>Old enough to read the builder plates and spot the differences between a 1904 Porto car and a 1947 PCC. Pair the trolley with an East Broad Top steam ride.</span></li>'
 '<li><b>Teens and grown-ups</b><span>Run-A-Trolley, for drivers 18 and up, is the bucket-list version.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Listen for it.</b> The ting of the bell, the growl of the gears and the tick of the air compressor are half the fun.</li>'
 '<li><b>Stay together.</b> Children under 12 must be with an adult the whole visit.</li>'
 '<li><b>Snack stop.</b> The Food Pavilion has a soda machine and a snack machine, and picnic tables when it is not booked for a party.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>'), (panel.count('<div'), panel.count('</div>'))
HL = '<ul class="rtt-mp-hl" role="list"><li>Pennsylvania&rsquo;s first operating trolley museum</li><li>Founded in 1960</li><li>Carbarn and shop tour included</li><li>Trolleys from Porto and Rio</li><li>Two PCC cars</li><li>Next door to the East Broad Top</li></ul>'
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Fridays to Sundays, 12 pm to 5:15 pm, May 1 to October 25, 2026; departures at 12:45, 2:00, 3:15 and 4:30 pm</dd>', '<dd>Fridays to Sundays, noon to 5:15 pm, May 1 to October 25 in 2026; departures 12:45, 2:00, 3:15 and 4:30 pm. Santa&rsquo;s Trolley Saturday, December 12, 2026, 10 am to 2 pm</dd>'),
             ('<dd>Trolley ticket includes the carbarn and shop tour; see the Hours and Fares page for current prices. Group rate (12 or more): adults $11, ages 2 to 12 $9</dd>', '<dd>2026: adults $12, children 2 to 12 $10, 1 and under free, carbarn and shop tour included. Santa&rsquo;s Trolley $5 for everyone over 2. Groups of 12 or more: $11 and $9</dd>'),
             ('<dd>Porto 172 at Williams Grove Fall Fest, Run-A-Trolley</dd>', '<dd>Santa&rsquo;s Trolley in December, Free Museum Day in September, Run-A-Trolley weekends; Porto 172 visited Williams Grove Fall Fest in October 2026</dd>'),
             ('<dd>See the museum&#x27;s Campus Map and Parking page</dd>', '<dd>Turn in beside the Rockhill Post Office; more parking behind Orbisonia Station and overflow at Rockhill Elementary</dd>'),
             ('checked October 19, 2026. Confirm before you go.</p>', 'checked December 8, 2026. Confirm before you go.</p>' + HL)]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=40.241140%2C-77.898800'
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="rkx-before-h"><h2 id="rkx-before-h">Before you park by the post office</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Where to park.</b> Turn in beside the Rockhill Post Office building for the trolley lot. If it is full, or you are riding the East Broad Top too, park across the street behind Orbisonia Station. Rockhill Elementary takes overflow on event days. The open space called the Hub is no longer a parking lot.</li>'
 '<li><b>Where to board.</b> The Museum Store, the Pavilion and the Brick Platform sit on the southwest corner of the Hub. The Meadow Street platform is used only at special events or for guests who need easier access.</li>'
 '<li><b>GPS.</b> The museum lists 40.241140, -77.898800 and asks visitors to report errors. ' + ext(MAP, 'Open in maps') + '</li>'
 '<li><b>Accessibility.</b> There is an accessible restroom in the corner of the Food Pavilion and concrete walks and ramps around the pavilion and store. Every car has one or more high steps, but with planning the crew can often help: talk to the Operations Department Head before you come, by phone rather than email if you can, through the museum&rsquo;s contact form.</li>'
 '<li><b>Animals.</b> Service animals and pets only by special arrangement; ask ahead.</li>'
 '<li><b>House rules.</b> No smoking, vaping, alcohol or tobacco in the trolleys or buildings.</li>'
 '<li><b>Phones.</b> (814) 447-9576 during museum hours, (610) 428-7200 when the museum is closed, (814) 428-7200 as another weekday line. Mail goes to PO Box 203, Rockhill Furnace.</li></ul>'
 + panel + '</section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
near = near.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '<section class="rtt-mp-sec rtt-rv" id="nearby-sec" aria-labelledby="nearby">', 1)
share = (f'<aside class="amx amx-share" aria-labelledby="rkx-share-h" data-ke-skip><img src="{WP}2018/06/1019_1645x1097.jpg" alt="A red San Diego Trolley light rail car on a curve with green hills behind" width="1645" height="1097" loading="lazy" decoding="async"><div><h2 id="rkx-share-h">Planning this with grandparents?</h2><p>Santa day, the regular fares and the parking tips in a single link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

# ---------------------------------------------------------------- kept from the original
more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (RM + '/santas-trolley-at-the-rockhill-trolley-museum/', 'Santa&rsquo;s Trolley at the Rockhill Trolley Museum'), (RM + '/visit/hours-fares/', 'Hours and Fares'),
    (RM + '/visit/group-sales/', 'Group Sales'), (RM + '/visit/run-a-trolley/', 'Run-A-Trolley'), (RM + '/visit/campus-map-parking/', 'Campus Map and Parking'),
    (RM + '/visit/accessibility/', 'Accessibility'), (RM + '/roster/', 'Collection roster'), ('https://fareharbor.com/embeds/book/rockhilltrolley/', 'Rockhill Trolley Museum booking (FareHarbor)'),
    ('https://en.wikipedia.org/wiki/Rockhill_Trolley_Museum', 'Wikipedia: Rockhill Trolley Museum'), ('https://eastbroadtop.com/events/christmas-coal-country/', 'East Broad Top: Christmas in Coal Country')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src, 'src'
src = src.replace(OLD, 'Facts come from the museum&rsquo;s own website, collection roster and booking pages and, for the line&rsquo;s name and first car, Wikipedia. First written October 19, 2026; Santa dates, fares and policies checked again December 8, 2026. Photos are the museum&rsquo;s own.')

FAQ = [
 ('Where is the Rockhill Trolley Museum in PA?', 'At 430 Meadow Street, Rockhill Furnace, PA 17249, in Huntingdon County in south central Pennsylvania, between Harrisburg and Altoona and close to Raystown Lake. It is across the street from the East Broad Top Railroad&rsquo;s Orbisonia Station. Mail goes to PO Box 203 in the same town.'),
 ('Is the Rockhill Trolley Museum open for Christmas?', 'Yes, for Santa&rsquo;s Trolley on Saturdays, December 5 and 12, 2026, with trips every half hour from 10:00 am to 2:00 pm. A heated antique trolley rides out to Blacklog Narrows, Santa boards and visits every child, and children 13 and under get a small gift. Only December 12 was still ahead on December 8.'),
 ('How much is Santa&rsquo;s Trolley at Rockhill?', 'Every ticket is $5, rain, snow or shine, and children under 2 ride free. Free hot chocolate and a cookie are served in the Trolley Pavilion. Reservations are not required: buy online through the museum&rsquo;s booking page or at the ticket counter.'),
 ('What are the Rockhill Trolley Museum hours?', 'In the 2026 regular season the museum was open Fridays, Saturdays and Sundays from noon to 5:15 pm, May 1 to October 25, with trolleys at 12:45, 2:00, 3:15 and 4:30 pm. It moved to Friday to Sunday because the East Broad Top runs rail bikes on its line other days. The 2027 dates were not posted on December 8, 2026.'),
 ('How much are Rockhill Trolley Museum tickets?', 'Regular 2026 fares were $12 for adults, as an all-day ticket, and $10 for children 2 to 12; 1 and under ride free. The carbarn and shop tour is included. AAA, AARP and NRHS members get a discount and PBS MemberCard holders get two for one.'),
 ('Are East Broad Top and Rockhill Trolley tickets the same?', 'No. The trolley museum and the East Broad Top Railroad are separate organizations with separate tickets for separate rides, even though they sit across Meadow Street from each other and team up for some events. Buy each one from its own operator and choose departure times that do not clash.'),
 ('What is Christmas in Coal Country?', 'The East Broad Top Railroad&rsquo;s one-hour Christmas train from Orbisonia Station, Fridays to Sundays, November 27 to December 20, 2026, with departures from 11 am to 7 pm. It is run by the railroad, not the trolley museum, but it makes an easy same-day pairing with Santa&rsquo;s Trolley.'),
 ('How long is a ride at the Rockhill Trolley Museum?', 'A regular round trip takes 35 to 45 minutes along Blacklog Creek to Blacklog Narrows and back, with a stop near Cummins Road where the motorman talks about the Rockhill Iron Company furnaces. Santa&rsquo;s Trolley trips run about 30 to 40 minutes. Allow about an hour and a half for a regular visit with the carbarn tour.'),
 ('Is the Rockhill Trolley Museum open in winter?', 'Only for Santa&rsquo;s Trolley in December. Regular rides run from May to October. Bus tours and school groups can sometimes arrange a visit on a non-operating day; call (610) 428-7200 when the museum is closed.'),
 ('What trolleys are in the Rockhill Trolley Museum collection?', 'Operating cars include Porto Nos. 172 and 249, Rio No. 1875, York No. 163, Johnstown Nos. 311 and 355, PCC cars 6 and 2743, Philadelphia and Western Bullet No. 205, the Liberty Liner and San Diego Trolley No. 1019. Valley Railways No. 12, Lewistown and Reedsville No. 23 and Philadelphia Suburban No. 61 are among the cars stored for future restoration.'),
 ('What was the first car at the Rockhill Trolley Museum?', 'Johnstown Traction No. 311, a double-truck Birney safety car built by Wason in 1922, acquired in 1960 when the museum was founded. It is still on the operating roster.'),
 ('Is there a carbarn tour at the Rockhill Trolley Museum?', 'Yes. Carbarn 1 and shop tours are included with a regular trolley ticket, and Carbarn 2 tours run daily at 2:45 pm with a ticket. Tours are usually not offered on special event days such as Santa&rsquo;s Trolley.'),
 ('Can I drive a trolley at the Rockhill Trolley Museum?', 'Yes, through Run-A-Trolley: a museum instructor teaches you, then you run a real electric car for one round trip to Blacklog Narrows with your immediate family aboard. It costs $100 per person, includes a one-year membership, runs on regular-season Saturdays and Sundays, and needs an advance reservation. Drivers must be 18 or older with a driver&rsquo;s license.'),
 ('Is the Rockhill Trolley Museum good for kids?', 'Yes. The rides are short, the bell and the motorman&rsquo;s controls fascinate small children, and the carbarn is full of big cars. Children under 12 must stay with an adult at all times, and the pavilion is the place for a snack break.'),
 ('Is the Rockhill Trolley Museum wheelchair accessible?', 'Partly. The grounds have an accessible restroom in the Food Pavilion and concrete walks and ramps by the pavilion and store, but every historic car has high steps. The museum says it can often make arrangements with advance planning; contact the Operations Department Head through its website before your visit.'),
 ('Where do you park for the Rockhill Trolley Museum?', 'Turn in beside the Rockhill Post Office building for the trolley lot. More parking is across the street behind the East Broad Top&rsquo;s Orbisonia Station, and Rockhill Elementary School is used for overflow on event days.'),
 ('Can I bring my dog to the Rockhill Trolley Museum?', 'Only by special arrangement; the museum applies that rule to service animals and pets alike. Contact it ahead of time. Smoking, vaping, alcohol and tobacco are not allowed in the trolleys or buildings.'),
 ('Does the Rockhill Trolley Museum host groups and parties?', 'Yes: birthdays, weddings, reunions, picnics, scouts, schools, church outings and tour groups. Groups of 12 or more on operating days pay $11 per adult and $9 per child. Closed-day bus tours are $10 per person with a $300 minimum, school groups $5 per person, and charters of low-powered cars $100 an hour with a two-hour minimum.'),
 ('Who runs the Rockhill Trolley Museum?', 'Railways to Yesterday, Inc., a volunteer nonprofit with its corporate office in Allentown. Members run the cars, guide tours, staff the store and restore trolleys. Memberships start at $40 a year, and volunteers sign up online after completing the museum&rsquo;s clearances.'),
 ('What train attractions are near the Rockhill Trolley Museum?', 'The East Broad Top Railroad is across the street. Huntingdon County&rsquo;s railroad history exhibits are about 18 miles away, the Everett Railroad about 29 miles, Altoona&rsquo;s Railroaders Memorial Museum and Horseshoe Curve about 32 miles, and the Allegheny Portage Railroad National Historic Site about 37 miles.'),
]
strip = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Rockhill trolleys: <em>{len(FAQ)} questions from families</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Santa&rsquo;s Trolley'), ('story', 'How the line began'), ('cars', 'The cars'), ('trips', 'Rides the rest of the year'),
    ('fares', 'Fares'), ('year', 'The season and date alerts'), ('kids', 'Which car for which kid'), ('before', 'Before you go'),
    ('nearby-sec', 'Nearby'), ('faq', 'Questions families ask')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'Rockhill Trolley Museum in Rockhill Furnace, Pennsylvania runs restored streetcars from 1960 onward beside the East Broad Top, with Santa&rsquo;s Trolley on December Saturdays and regular rides May to October.'
LEDE = H.unescape(LEDE)
PL = {"@type": "Place", "name": "Rockhill Trolley Museum", "address": {"@type": "PostalAddress", "streetAddress": "430 Meadow Street", "addressLocality": "Rockhill Furnace", "addressRegion": "PA", "postalCode": "17249", "addressCountry": "US"}}
def trip(pk, name, desc, offers, dur):
    u = FHI(pk).replace('&amp;', '&')
    t = {"@type": "TouristTrip", "@id": f"{U}#trip-{pk}", "name": name, "description": desc, "touristType": "Families", "provider": {"@id": f"{U}#museum"}, "itinerary": PL, "url": u,
         "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": u} for n, p in offers]}
    if dur: t['duration'] = dur
    return t
TT = [trip(SANTA, "Santa's Trolley", 'Heated antique trolley to the Blacklog Narrows platform where Santa boards and visits every child, with a small gift for children 13 and under; Saturdays, December 5 and 12, 2026, every half hour 10 am to 2 pm.', [('Ticket', 5), ('Under 2', 0)], 'PT40M'),
      trip(RIDES, 'Vintage trolley ride and carbarn tour', 'Round trip of 35 to 45 minutes along Blacklog Creek to Blacklog Narrows past the Rockhill Iron Company furnace ruins, with carbarn and shop tours; Fridays to Sundays, May to October (2026 fares).', [('Adult', 12), ('Child 2 to 12', 10), ('1 and under', 0)], 'PT45M')]
mid = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T16:40:00-08:00'; n['description'] = LEDE
    if 'Museum' in ts:
        mid = n.get('@id')
        n['description'] = LEDE
        n['priceRange'] = '$5 to $12 per rider'
        n['telephone'] = '+1-814-447-9576'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "Regular season 2026", "dayOfWeek": ["https://schema.org/Friday", "https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "12:00", "closes": "17:15", "validFrom": "2026-05-01", "validThrough": "2026-10-25"},
                                          {"@type": "OpeningHoursSpecification", "name": "Santa's Trolley", "dayOfWeek": "https://schema.org/Saturday", "opens": "10:00", "closes": "14:00", "validFrom": "2026-12-12", "validThrough": "2026-12-12"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "Regular fares 2026", "value": "Adults $12 (all day), children 2 to 12 $10, 1 and under free; carbarn and shop tour included"},
            {"@type": "PropertyValue", "name": "Santa's Trolley 2026", "value": "All tickets $5, under 2 free; December 5 and 12, 10 am to 2 pm"},
            {"@type": "PropertyValue", "name": "Group rate", "value": "12 or more on operating days: adults $11, children 2 to 12 $9"},
            {"@type": "PropertyValue", "name": "Run-A-Trolley", "value": "$100 per person, 18+ licensed drivers, includes one-year membership"},
            {"@type": "PropertyValue", "name": "First car", "value": "Johnstown Traction No. 311 (Wason, 1922), acquired 1960"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
if mid:
    for x in TT: x['provider'] = {"@id": mid}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
assert any('FAQPage' in (x.get('@type') if isinstance(x.get('@type'), list) else [x.get('@type')]) for x in ld['@graph'])
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-rkx')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
EXTRA = ('<style id="amx-rkx-css">.rtt-post.rtt-post.amx-page figure.amx-ph{margin:22px 0!important;padding:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption span{display:block;font-size:12px}'
 '.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}'
 '.rtt-post.rtt-post.amx-page .amx-show span{display:block;font-size:15px;line-height:1.5;margin-top:6px}'
 '.rtt-post.rtt-post.amx-page #christmas .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 '.rtt-post.rtt-post.amx-page ul.rkx-slots{display:flex!important;flex-wrap:wrap;gap:6px;list-style:none!important;margin:10px 0 4px!important;padding:0!important}'
 '.rtt-post.rtt-post.amx-page ul.rkx-slots>li{margin:0!important;padding:4px 10px!important;border:1.5px solid #1f3326;color:#1f3326;font:800 14px/1.2 "Archivo",sans-serif;font-stretch:72%;letter-spacing:.02em;background:#f8f4ee}'
 '.rtt-post.rtt-post.amx-page ul.rkx-slots>li::before{content:none!important;display:none!important}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', "Rockhill Trolley Museum: Santa's Trolley, fares and the streetcars"),
             ('"arkansas-missouri"', '"rockhill-trolley"'), ('"amx-1"', '"amx-rockhill-1"'), ('"ar-springdale"', '"pa-rockhill-santas-trolley"'),
             ('"Arkansas & Missouri Railroad"', '"Rockhill Trolley Museum"'), ('"Springdale"', '"Rockhill Furnace"'), ('"Arkansas"', '"Pennsylvania"')]:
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
