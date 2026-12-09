# Grand Canyon Railway (Williams, AZ): A&M design (RULE ONE), no Rally ads (RULE ZERO), railroad photos with credit.
import re, json
W = '/home/claude/museum-work/grand-canyon-railway-williams-arizona/'
SLUG = 'grand-canyon-railway-williams-arizona'
PU = 'https://www.rallytakesthetrain.com/museums/' + SLUG
org = open(W + 'orig.html').read()
am = open(W + 'am.html').read()

def cut(s, a, b, inc=True):
    i = s.find(a); assert i >= 0, a
    j = s.find(b, i); assert j >= 0, b
    return s[i:j + (len(b) if inc else 0)]

TAG = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def fh(pk): return 'https://fareharbor.com/embeds/book/thetrain/items/%s/' % pk + TAG
FH_ALL = 'https://fareharbor.com/embeds/book/thetrain/' + TAG
def book(href, key, label, go=True):
    return ('<a class="amx-btn%s" href="%s" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="%s">%s'
            '<span class="rtt-sr"> (opens in a new tab)</span></a>') % (' amx-btn--go' if go else '', href, key, label)
def ext(href, label, cls='amx-link'):
    return '<a class="%s" href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a>' % (cls, href, label)
def photo(src, alt, cap, w=1920, h=1080):
    return ('<figure class="amx-ph"><img src="%s" width="%d" height="%d" alt="%s" loading="lazy" decoding="async">'
            '<figcaption>%s <span>Photo: Grand Canyon Railway</span></figcaption></figure>') % (src, w, h, alt, cap)
UP = 'https://www.thetrain.com/content/uploads/'

# ---------- pieces kept from the original page ----------
crumb = cut(org, '<nav class="rtt-mp-crumb"', '</nav>')
badges = cut(org, '<p class="rtt-mu-badges">', '</p>')
passrow = cut(org, '<p class="rtt-mp-row">', '</p>\n</div>', inc=False) + '</p>'
assert 'rtt-mu-pass' in passrow and len(re.findall(r'<p[ >]', passrow)) == 1
socs = cut(org, '<div class="rtt-mp-socs">', '</a></div>')
acts = cut(org, '<div class="rtt-mp-acts">', 'Email</a></div>').replace('>Museum website<', '>Railway website<')
near = org[org.rindex('<section', 0, org.index('Northern Arizona rail trips')):]
near = near[:near.index('</section>') + 10]
assert 'rtt-mp-near' in near
more = cut(org, '<div class="rtt-route-more">', '</ul></div>')
claim = cut(org, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</p></div>')
xl = cut(org, '<section class="rtt-xl"', '</section>')
xl_style = org[org.rfind('<style>', 0, org.find('<section class="rtt-xl"')):org.find('<section class="rtt-xl"')]
assert xl_style.startswith('<style>') and '.rtt-xl{' in xl_style
ld = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', org, re.S).group(1))

amx_css = cut(am, '<style id="amx-css">', '</style>')
amx_js = cut(am, '<script id="amx-js">', '</script>')
amx_font = cut(am, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
rep_css = cut(am, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)

# ---------- top ----------
top = ('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-%s" data-slug="%s" data-st="AZ">\n' % (SLUG, SLUG) + crumb +
 '<p class="rtt-post__meta"><span>Williams, Arizona &middot; Updated December 8, 2026 &middot; 14 min read</span></p>'
 '<p class="rtt-post__lede">Every morning one train leaves the 1908 Santa Fe depot in Williams and runs 65 miles north through pine forest and open prairie to the South Rim of the Grand Canyon, and every December night two more leave the same platform for the North Pole on Arizona&rsquo;s only licensed Polar Express.</p>'
 + badges + passrow + '</div>\n')

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#polar">The Polar Express out of Williams</a></li>'
 '<li><a href="#story">Before there was a park, there was a train</a></li>'
 '<li><a href="#depots">Two depots a century old</a></li>'
 '<li><a href="#daily">One train a day to the South Rim</a></li>'
 '<li><a href="#cars">Six ways to sit, and what each costs</a></li>'
 '<li><a href="#year">Steam days, 2027 and ticket alerts</a></li>'
 '<li><a href="#kids">Which seat for which child</a></li>'
 '<li><a href="#before">Before you drive to Williams</a></li>'
 '<li><a href="#nearby">Rail trips nearby</a></li><li><a href="#faq">Questions families ask</a></li></ol></nav>')

# ---------- 1. Christmas ----------
board = ('<div class="amx-tbl gcx-board" role="region" aria-label="Polar Express nights left this season" tabindex="0"><table>'
 '<thead><tr><th scope="col">Nights</th><th scope="col">Early</th><th scope="col">Late</th><th scope="col">Trains</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Wed Dec 9 to Thu Dec 24</th><td>5:30</td><td>7:30</td><td>32</td><td>Every night, Christmas Eve included. Weekends before Christmas go first.</td></tr>'
 '<tr><th scope="row">Sat Dec 26 to Wed Dec 30</th><td>5:30</td><td>7:30</td><td>10</td><td>The quieter week. Good if the cousins are in town after Christmas.</td></tr>'
 '<tr><th scope="row">Sat Jan 2 and Sun Jan 3</th><td>5:30</td><td>7:30</td><td>4</td><td>The last two nights of the season.</td></tr>'
 '</tbody></table></div>')

polar = ('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="polar" aria-labelledby="gcx-polar-h"><h2 id="gcx-polar-h">The Polar Express out of Williams</h2>'
 '<p>The railway has run The Polar Express every winter since 2001, which makes this its 25th season. The train pulls out of the Williams depot after dark, rides out into the night for a little over an hour while the story is read and hot chocolate and chocolate chip cookies go round, and stops at the North Pole, where Santa Claus and his reindeer are waiting. Families are invited to bring their own copy of Chris Van Allsburg&rsquo;s book to read along; new copies are sold at the depot.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>trains a night</span></div><div class="amx-trip__b"><h3>The Polar Express</h3>'
 '<p class="amx-trip__k">Nightly at 5:30 and 7:30 pm Arizona time, through January 3, 2027. No trains on December 25 or 31, or January 1.</p>'
 + board +
 '<p class="amx-trip__fare">Adults 16 and up $84.99, children 2 to 15 $69.99, tax added at checkout. Babies under 2 ride free on a lap. One class only: restored 1923 Harriman coaches with bench seats for two.</p>'
 '<div class="amx-trip__act">' + book(fh(728844), 'polar-2026', 'Pick a night and book') +
 '<a class="amx-link" href="/christmas-train-rides/arizona/polar-express-train-ride-williams">Our Polar Express ride page</a></div></div></li>'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>car of your own</span></div><div class="amx-trip__b"><h3>The Ultimate Polar Express Experience</h3>'
 '<p class="amx-trip__k">A private first class car for 22 to 32 people instead of a coach that seats up to 80</p>'
 '<p>Your own chef leads the carols and serves the cookies and cocoa, adults get a private bar, and Santa rides the whole return trip with your group so presents can be opened on the train. Every guest gets a bell, a mug and a gift bag. The railway says prices start at $5,500 for the car before food, drinks, taxes, park fees and gratuities, and it books only through its V.I.P. Rail Concierge at <a href="tel:+19286355700">928-635-5700</a>.</p>'
 '<div class="amx-trip__act">' + ext('https://www.thetrain.com/events/ultimate-polar-express/', 'About the private car') + '</div></div></li></ol>'
 + photo(UP + '2025/09/gcr-polar-express-08.jpg', 'A chef in a white hat hands cups of hot chocolate to children in pajamas inside a vintage Polar Express coach', 'Hot chocolate goes round the coach on the way to the North Pole.') +
 '<h3 class="amx-h3">The evening, hour by hour</h3>'
 '<ul class="amx-age" role="list">'
 '<li><b>From noon</b><span>Will call opens in the depot, next to the Fred Harvey Restaurant. The person who paid shows a photo ID and collects everyone&rsquo;s tickets.</span></li>'
 '<li><b>3:30 pm</b><span>Pictures with Santa start in the Polar Room, and run until 9:30. Mrs. Claus reads stories there from 4:30.</span></li>'
 '<li><b>90 min before</b><span>When the railway asks you to be there. Up to 3,000 people can be on the property, so parking takes a while. Kids can try the Naughty or Nice Meter, and elves and the Hobo wander the platform.</span></li>'
 '<li><b>45 min before</b><span>The Hobo is usually at his campsite sharing &ldquo;hobo wisdom&rdquo;.</span></li>'
 '<li><b>15 min before</b><span>Boarding starts. Strollers stay outside the depot under the covered areas.</span></li>'
 '<li><b>About 90 min</b><span>The whole round trip, including the North Pole stop. Restrooms are in every car and on the platform.</span></li></ul>'
 '<p class="amx-note">Dates and fares from the railway&rsquo;s FareHarbor calendar and booking page, checked December 8, 2026; every night listed still had seats online, and the railway says sold-out trains sometimes have seats by phone at 1-888-848-3511. Tickets booked on or after August 10, 2026 refund in full up to 14 days before the train and 50% after that; date or name changes close 7 days out. Rally may earn a commission on FareHarbor bookings, at no cost to you. The 2027 season is already on sale on the railway&rsquo;s site; booking for each season opens on November 1 of the year before.</p></section>')

# ---------- 2. History ----------
prof = ('<figure class="amx-prof" aria-labelledby="gcx-prof-c"><svg viewBox="0 0 720 240" role="img" aria-labelledby="gcx-prof-t gcx-prof-d"><title id="gcx-prof-t">The Grand Canyon line from Williams to the South Rim</title>'
 '<desc id="gcx-prof-d">A side view of the 65-mile line. It leaves Williams in ponderosa pine forest at about 7,000 feet, drops gently to open high prairie in the middle, then climbs back through pinyon and juniper woodland into the forest at the Grand Canyon Depot, also near 7,000 feet. Diesel trains take 2 hours 15 minutes each way.</desc>'
 '<defs><linearGradient id="gcx-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f4a35" stop-opacity=".28"/><stop offset="1" stop-color="#2f4a35" stop-opacity="0"/></linearGradient></defs>'
 '<path d="M30 70 C 120 72 170 96 240 130 S 400 160 470 150 S 600 96 690 68 L690 200 L30 200Z" fill="url(#gcx-g)"/>'
 '<path d="M30 70 C 120 72 170 96 240 130 S 400 160 470 150 S 600 96 690 68" fill="none" stroke="#231c19" stroke-width="3"/>'
 '<g fill="#1f3326" opacity=".85"><path d="M60 64l8-20 8 20z"/><path d="M84 66l7-18 7 18z"/><path d="M108 70l7-17 7 17z"/><path d="M630 80l7-18 7 18z"/><path d="M654 74l8-20 8 20z"/><path d="M676 70l7-18 7 18z"/></g>'
 '<g class="amx-svg-dot"><circle cx="30" cy="70" r="7"/><circle cx="360" cy="154" r="4"/><circle cx="690" cy="68" r="7"/></g>'
 '<g class="amx-svg-l"><text x="30" y="34" text-anchor="start">Williams Depot, 1908</text><text x="690" y="34" text-anchor="end">Grand Canyon Depot, 1910</text>'
 '<text x="360" y="184" text-anchor="middle">open high prairie</text><text x="150" y="128" text-anchor="middle" style="font-size:11.5px">ponderosa pine</text><text x="560" y="150" text-anchor="middle" style="font-size:11.5px">pinyon and juniper</text></g>'
 '<g class="amx-svg-trip"><path d="M30 222H690" stroke="#8c1005" stroke-width="6"/><text x="40" y="214">65 miles, 2 h 15 min each way, almost due north</text></g></svg>'
 '<figcaption id="gcx-prof-c">Not to scale. Both ends sit near 7,000 feet; the middle of the trip dips to the prairie, where pronghorn are a common sight.</figcaption></figure>')

def roster(rows):
    return '<dl class="amx-roster">' + ''.join('<div><dt><b>%s</b><span>%s</span></dt><dd>%s</dd></div>' % r for r in rows) + '</dl>'

story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="gcx-story-h"><h2 id="gcx-story-h">Before there was a park, there was a train</h2>'
 '<p>The line was meant for ore, not tourists. In the 1890s Buckey O&rsquo;Neill, the Yavapai County sheriff and mayor of Prescott, wanted a railroad north from Williams to the Anita mines, 45 miles away. To tempt the Santa Fe he mailed it samples of gold he said came from the Grand Canyon, and in the same letter talked up the scenery. The Santa Fe and Grand Canyon Railroad Company was incorporated in 1897, but O&rsquo;Neill never saw the line finished: he rode with Theodore Roosevelt&rsquo;s Rough Riders and was killed in the Spanish American War in 1898.</p>'
 '<p>The mines faded, the Atchison, Topeka and Santa Fe Railway took over, and on September 17, 1901 the first passengers stepped off at the rim after a trip of about three hours. The fare was $3.95, against $15 for an eight-hour stagecoach from Flagstaff. The canyon was still only a forest preserve, set aside in 1893; the national park came in 1919, so the train really did come first. Everything used to build Grand Canyon Village arrived by rail, and the train hauled all of the village&rsquo;s water until 1926. Presidents Theodore Roosevelt, Taft, Franklin Roosevelt and Eisenhower rode it, along with John Muir, Clark Gable and Doris Day.</p>'
 + prof +
 '<p>Cars won in the end. Diesels arrived in the 1940s, steam ended in 1953, and in July 1968 the last scheduled train carried just three passengers. A company that had failed to revive the line was already tearing up the track for salvage when Max and Thelma Biegert stepped in. On September 17, 1989, exactly 88 years after the first train, passenger service to the canyon came back. Today the railway runs on the original route under the reporting mark GCRX and belongs to the Xanterra Travel Collection, which took over in 2007 and also runs the hotel and RV park in Williams. The railway figures it keeps about 50,000 cars out of the park, and on September 19, 2026 it marked its 125th anniversary.</p>'
 + roster([
  ('1897', 'A company is formed', 'The Santa Fe and Grand Canyon Railroad Company is incorporated and track starts north from Williams.'),
  ('1901', 'First passengers', 'September 17: the Santa Fe completes the line and the first train reaches the South Rim.'),
  ('1968 to 1989', 'Twenty-one quiet years', 'Service stops in 1968; the Biegerts stop the salvage crews and reopen the line on September 17, 1989.'),
  ('1990s', 'Steam and a hotel', 'Steam engines No. 29 and No. 4960 are restored, the Grand Canyon Depot reopens in 1990, and the Grand Canyon Railway Hotel opens in 1995. The railway joins the National Register of Historic Places in 1999.'),
  ('2001', 'The Polar Express begins', 'The first holiday trains to the &ldquo;North Pole&rdquo; run out of Williams. A Christmas Eve Limited class was added in 2009.'),
  ('2008 and 2009', 'Diesel, then vegetable oil', 'Regular steam ends for the environment, then No. 4960 is converted to burn waste vegetable oil and steam returns on special days.'),
  ('2026', 'The 125th year', 'Steam runs on five celebration days, including the anniversary on September 19.'),
 ]) +
 '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">The train that delivers you into Grand Canyon Village</h2><p>The Santa Fe built this line to the canyon in 1901, and it still stops a short walk from El Tovar and the rim. You leave the car in Williams, skip the entrance line, and get more than three hours at the most visited part of the park before the ride home.</p></aside>')

depots = ('<section class="rtt-mp-sec amx" id="depots" aria-labelledby="gcx-dep-h"><h2 id="gcx-dep-h">Two depots a century old</h2>'
 '<div class="amx-depots"><div><h3>Williams Depot, 1908</h3><p>Built by the Santa Fe on its Chicago to Los Angeles main line, with a 43-room Harvey House hotel, the Fray Marcos, a dining room, a cafe and a news room. It is the oldest poured-concrete building in Arizona and is on the National Register of Historic Places with the old hotel. The Santa Fe closed the hotel in 1954 and left the station in 1988; it reopened under the Grand Canyon Railway on September 17, 1989, and turned 100 in 2008. Today it holds the ticket counter and a large gift shop, and the Wild West shootout plays out nearby before the morning train.</p></div>'
 '<div><h3>Grand Canyon Depot, 1910</h3><p>A two-story log and wood-frame station designed by Francis W. Wilson of Santa Barbara, built in 1909 and 1910, with the station agent&rsquo;s family upstairs. It closed in 1969, came back with the trains in 1990, and is now a National Historic Landmark. It is one of only three log depots left of about 14 built in the United States, and the only one with logs as the main structure that still serves a working railroad. El Tovar, the hotel the Santa Fe built in 1905, stands just beyond it.</p></div></div>'
 '<p>The Santa Fe also hired the Fred Harvey Company in 1904 to run its canyon hotels and restaurants, and hired architect Mary Colter, whose Hopi House, Lookout Studio, Bright Angel Lodge, Desert View Watchtower and Hermit&rsquo;s Rest still stand. The restaurant next to the Williams depot was renamed for Fred Harvey in 2019, the park&rsquo;s 100th year.</p>'
 '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the Grand Canyon Railway"><div class="rtt-mp-dm"><p class="rtt-mu-k">Don&rsquo;t miss</p><ol class="rtt-mp-dm__list" role="list">'
 '<li><b>The shootout at the depot</b><span>The Cataract Creek Gang and the Marshal face off about 15 minutes before boarding each morning.</span></li>'
 '<li><b>The train robbery</b><span>The same cowboys hold up the train on the way home. Musicians with fiddle, guitar, banjo or squeezebox walk the cars too.</span></li>'
 '<li><b>The dome cars</b><span>Second-story seats with the widest view of the forest and prairie on the way north.</span></li>'
 '<li><b>The log depot</b><span>Look at the logs squared on three sides when you step off at the canyon.</span></li>'
 '<li><b>Your car attendant</b><span>Every car has a Passenger Service Attendant who shares facts about the canyon and helps you plan your hours at the rim.</span></li></ol></div></aside></section>')

# ---------- 3. Booking ----------
daily = ('<section class="rtt-mp-sec amx amx-trips" id="daily" aria-labelledby="gcx-day-h"><h2 id="gcx-day-h">One train a day to the South Rim</h2>'
 '<p>The day train runs every day of the year except Christmas Day. It leaves Williams in the morning, gives you more than three hours in the Historic Village at the South Rim, and brings you back in the late afternoon. On busy days a second, later train is added.</p>'
 '<div class="amx-tbl" role="region" aria-label="Day train timetable" tabindex="0"><table><thead><tr><th scope="col">Season</th><th scope="col">Leave Williams</th><th scope="col">At the canyon</th><th scope="col">Leave canyon</th><th scope="col">Back in Williams</th></tr></thead><tbody>'
 '<tr><th scope="row">January 1 to October 31</th><td>9:30</td><td>11:45</td><td>3:30</td><td>5:45 pm</td></tr>'
 '<tr><th scope="row">November and December</th><td>8:30</td><td>10:45</td><td>2:30</td><td>4:45 pm</td></tr>'
 '<tr><th scope="row">Second train days</th><td>10:30</td><td>12:45</td><td>4:30</td><td>6:45 pm</td></tr></tbody></table></div>'
 '<p class="amx-note">Times are Arizona time (Mountain Standard, no daylight saving) from the railway&rsquo;s schedule page, checked December 8, 2026. The second train posted for 2026 ran on March 16, 17, 18, 30 and 31 and April 1, 7 and 8. The railway&rsquo;s FareHarbor calendar shows the 8:30 train every day through December 31 except the 25th.</p>'
 + photo(UP + '2026/03/gcr-train-mp57-sb-diesel.jpg', 'The silver and gold Grand Canyon Railway diesel train crossing a small bridge in a forested canyon', 'The day train in the pines on the way back to Williams.') +
 '<h3 class="amx-h3">Staying a night, or two</h3>'
 '<p>Packages pair the train with the Grand Canyon Railway Hotel beside the Williams depot, and packages of two nights or more can put one night inside the park at Maswik Lodge, so you ride up one day and back the next. Meals at the Fred Harvey Restaurant can be added. Whole cars can be chartered for reunions, birthdays and other groups; ask at 1-800-THE-TRAIN or <a href="mailto:info-gcr@xanterra.com">info-gcr@xanterra.com</a>. Groups of 20 seats or more book through the group department.</p></section>')

cars = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="gcx-cars-h"><h2 id="gcx-cars-h">Six ways to sit, and what each costs</h2>'
 '<p>Every class rides the same train, and you can mix them: coach up, dome back is allowed. Everyone can use the cafe car for sandwiches, snacks and drinks, and you can bring your own food and non-alcoholic drinks. Outside alcohol is not allowed. From First Class up, snacks and soft drinks are included both ways.</p>'
 '<div class="amx-tbl" role="region" aria-label="Day train fares by class" tabindex="0"><table><thead><tr><th scope="col">Class</th><th scope="col">Adult 16+</th><th scope="col">Child 2 to 15</th><th scope="col">Under 2</th><th scope="col">What you get</th></tr></thead><tbody>'
 '<tr><th scope="row">Pullman</th><td>$69.98</td><td>$37.98</td><td>Free</td><td>March to October only. 1923 Harriman coaches with bench seats and windows that open; no air conditioning.</td></tr>'
 '<tr><th scope="row">Coach</th><td>$89.98</td><td>$57.98</td><td>Free</td><td>Stainless steel 1950s Budd cars with big windows and air conditioning in warm months. Wheelchair accessible.</td></tr>'
 '<tr><th scope="row">First Class</th><td>$172.98</td><td>$132.98</td><td>Free</td><td>Oversized seats, bar service and morning and afternoon snacks. Wheelchair accessible. Open to all ages.</td></tr>'
 '<tr><th scope="row">Observation Dome</th><td>$202.98</td><td>$192.98</td><td>Not allowed</td><td>Upstairs in a streamliner dome, with bar service and snacks. Ages 2 and up.</td></tr>'
 '<tr><th scope="row">Luxury Dome</th><td>$242.98</td><td>Not allowed</td><td>Not allowed</td><td>A full-length dome with a lounge below and a private bar. Ages 16 and up.</td></tr>'
 '<tr><th scope="row">Luxury Parlor</th><td>$242.98</td><td>Not allowed</td><td>Not allowed</td><td>A plush parlor car with an open-air rear platform and a private bar. Ages 16 and up.</td></tr>'
 '</tbody></table></div>'
 '<div class="amx-trip__act">' + book(fh(728697), 'coach-north', 'Book Coach north') + book(fh(728721), 'first-north', 'First Class north', False) +
 book(fh(728788), 'dome-north', 'Observation Dome north', False) + book(FH_ALL, 'all-classes', 'Every class, both directions', False) + '</div>'
 '<p class="amx-note">Fares from the railway&rsquo;s Choose Your Car page, checked December 8, 2026, before tax. On the railway&rsquo;s FareHarbor pages the morning train north and the afternoon train south are separate tickets, and each showed the full class fare when we looked (Coach on December 20: $89.98 adult and $57.98 child each way), so check the total for your round trip before you pay. For guests who ride the train into the park, the park entrance fee is added to the reservation: $20 for one adult, $35 for 2 to 9 adults, $70 for 10 to 18 and $105 for 19. Visitors who are not US residents also pay the park&rsquo;s $100 fee per person 16 and older. Discounts: 10% with AAA, or with the code STRONG for active or retired military and first responders, on the day train, hotel and RV park, never on The Polar Express. The railway lists no separate senior fare.</p>'
 '<h3 class="amx-h3">The cars, by name</h3>'
 + roster([
  ('Harriman coaches', 'Pullman, 1923', 'Built for commuter service around San Francisco Bay, 80 to 88 seats each. They ran daily here until about 2006 and now carry the Pullman Class and The Polar Express. The only cars in the fleet with windows that open.'),
  ('Coconino', 'Budd, 1954, dome', 'A Vista Dome built for the Burlington and Northern Pacific run between Chicago and Seattle, so popular it inspired Oldsmobile&rsquo;s Vista Cruiser station wagon. In service here since March 1997.'),
  ('Grand View and Desert View', 'Budd, 1948, domes', 'Once the Silver Stirrup and the Silver Colt on the California Zephyr. Grand View seats 42 in First Class downstairs and 24 in the dome upstairs.'),
  ('Fred Harvey and Mary Colter', 'Budd, 1955, full-length domes', 'Both rode Great Northern&rsquo;s Empire Builder. Fred Harvey, the first Luxury Dome, entered service in September 2012 and carries 66; Mary Colter followed in April 2017.'),
  ('Max Biegert', 'Luxury Parlor, 1954', 'Named for the man who brought the trains back in 1989. It seats 23 and has an open-air rear platform.'),
  ('F40PH diesels 237, 239 and 295', 'EMD, 1977 and 1979', 'Former Amtrak engines that pull most trains today. The silver and gold ALCO FPA-4s from 1959 still make limited runs, and No. 6776 is on display at the Grand Canyon Depot.'),
 ]) +
 photo(UP + '2026/03/gcr-train-luxury-parlor-car-chief-musician.jpg', 'A cowboy musician with a guitar sings for passengers in the wood-paneled Luxury Parlor car', 'A musician in the Luxury Parlor car, one of the cars children cannot ride.') +
 '</section>')

year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="gcx-yr-h"><h2 id="gcx-yr-h">Steam days and the rest of the year</h2>'
 '<p>The day train runs all year, so the calendar here is about the extras. Two restored steam engines pull the morning train on a few special days between March and October; on those days only the 9:30 train is steam, and the railway warns it can switch to diesel at the last minute for weather or mechanical trouble.</p>'
 '<ul class="amx-cal" role="list">'
 '<li><b>No. 29</b><span>Built in 1906 to haul iron ore on the Lake Superior &amp; Ishpeming in Michigan&rsquo;s Upper Peninsula. It came here in 1989, first ran in 1990, and was restored again for the National Park Service centennial in 2016, which won the 2017 Arizona Governor&rsquo;s Award for historic preservation.</span></li>'
 '<li><b>No. 4960</b><span>A 1923 Baldwin from the Chicago, Burlington &amp; Quincy, nicknamed &ldquo;The Great Teacher&rdquo; after it pulled more than 75,000 schoolchildren on steam field trips in 1963. Its rebuild took more than $1.5 million and 80,000 hours, and it now burns waste vegetable oil.</span></li>'
 '<li><b>2026 steam</b><span>April 22 (Earth Day and 150 years of Fred Harvey), May 21, August 15 (No. 4960&rsquo;s birthday), August 27 and September 19 (the 125th anniversary). The 2027 steam dates were not posted when we checked.</span></li>'
 '<li><b>March to Oct</b><span>Pullman Class runs, with the open windows.</span></li>'
 '<li><b>October</b><span>The Pumpkin Patch Train, pulled by GP7 No. 1105, the switch engine from the Williams yard.</span></li>'
 '<li><b>Nov to Jan</b><span>The Polar Express. The 2027 season is already on sale.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="gcx-al-h"><h3 id="gcx-al-h">Want the 2027 steam days the moment they are posted?</h3><p>Tick what you care about and we will send one short email when the railway announces it.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>'
 '<label><input type="checkbox" name="s" value="steam-2027" checked><span>2027 steam days</span></label>'
 '<label><input type="checkbox" name="s" value="pullman-2027"><span>Pullman season with open windows</span></label>'
 '<label><input type="checkbox" name="s" value="pumpkin-2027"><span>Pumpkin Patch Train</span></label>'
 '<label><input type="checkbox" name="s" value="polar-2027"><span>Polar Express 2027 reminders</span></label></fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me when</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This comes from Rally Takes the Train; the railway does not see your address. Leave the list with one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')
NAMES = {'steam-2027': '2027 steam days', 'pullman-2027': 'Pullman season with open windows', 'pumpkin-2027': 'Pumpkin Patch Train', 'polar-2027': 'Polar Express 2027 reminders'}

# ---------- 4. kids, before, nearby ----------
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="gcx-kids-h"><h2 id="gcx-kids-h">Which seat for which child</h2>'
 '<p>The day trip is long: about 8 hours from boarding to coming home, with 4 and a half of them on the train. Small children do best when the train is the outing and the canyon is the treat at the end.</p>'
 '<ul class="amx-age" role="list">'
 '<li><b>Under 2</b><span>Free on a lap in Pullman, Coach and First Class, and on The Polar Express. Babies cannot ride in either dome or the parlor.</span></li>'
 '<li><b>2 to 5</b><span>The Polar Express is the easy win: 90 minutes, in pajamas, after dinner. On the day trip, Coach gives you air conditioning and a restroom in every car, and you can walk to the cafe car.</span></li>'
 '<li><b>6 to 15</b><span>The cowboys, the musicians and the robbery are aimed squarely at this age. Observation Dome takes children from age 2 and gives them the best view; children under 12 need an adult with them when walking between cars.</span></li>'
 '<li><b>16 and up</b><span>Counts as an adult fare and can ride the Luxury Dome or Luxury Parlor, the cars with the open rear platform.</span></li></ul>'
 '<p>At the rim, the paved Rim Trail runs level along the edge through the Historic Village, which suits strollers and tired legs. The railway&rsquo;s rule for every age: drink water often. Williams and the canyon are both near 7,000 feet, the sun is strong, and summer afternoons bring storms; in winter the railway says to expect temperatures of 40 to 50 degrees or lower, snow and icy roads.</p>'
 + photo(UP + '2026/03/2024-gcr-polar-express_56.jpg', 'Families in pajamas and winter coats line the Williams depot platform at night beside the lit Polar Express cars', 'Polar Express night on the Williams platform. Bring real coats over the pajamas.') +
 '</section>')

panel = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Grand Canyon Railway at a glance</p><dl>'
 '<dt>Day train</dt><dd>Daily except December 25: 9:30 am from Williams (8:30 in November and December), back 5:45 pm (4:45)</dd>'
 '<dt>Fares</dt><dd>From $69.98 adult and $37.98 child in Pullman to $242.98 in the luxury cars; under 2 free on a lap in the lower classes</dd>'
 '<dt>The Polar Express</dt><dd>5:30 and 7:30 pm nightly through January 3, 2027; $84.99 adults, $69.99 children 2 to 15</dd>'
 '<dt>Plan for</dt><dd>About 8 hours for the canyon trip; about 3 hours on the property for The Polar Express</dd>'
 '<dt>Best for</dt><dd>Families, Grand Canyon visitors and rail fans</dd>'
 '<dt>Accessibility</dt><dd>Coach and First Class are wheelchair accessible, with a lift at each end of the train</dd>'
 '<dt>Reservations</dt><dd>Daily 7 am to 7 pm Mountain Time (Denver time) at 1-800-843-8724</dd></dl>'
 '<p class="rtt-mp-checked">Times, fares and policies as the railway posts them, checked December 8, 2026. Confirm before you go.</p>'
 '<ul class="rtt-mp-hl" role="list"><li>Line completed September 17, 1901</li><li>Departs the 1908 Williams Depot</li><li>About 2 hours 15 minutes each way</li><li>Six classes of service</li><li>Staged train robbery on board</li><li>The Polar Express in season</li></ul></div>'
 '<div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list">'
 '<li><span>Address</span><a href="https://www.google.com/maps/search/?api=1&amp;query=Grand%20Canyon%20Railway%2C%20233%20N.%20Grand%20Canyon%20Blvd.%2C%20Williams%2C%20AZ%2086046" target="_blank" rel="noopener">233 N. Grand Canyon Blvd., Williams, AZ 86046<span class="rtt-sr">(opens in a new tab)</span></a></li>'
 '<li><span>Phone</span><a href="tel:+19286354010">(928) 635-4010</a></li>'
 '<li><span>Bookings</span><a href="tel:+18008438724">1-800-THE-TRAIN (800-843-8724)</a></li>'
 '<li><span>Polar Express</span><a href="tel:+18888483511">1-888-848-3511</a></li>'
 '<li><span>From abroad</span><a href="tel:+13038438724">+1-303-843-8724</a></li>'
 '<li><span>Email</span><a href="mailto:info-gcr@xanterra.com">info-gcr@xanterra.com</a></li>'
 '<li><span>Website</span><a href="https://www.thetrain.com/" target="_blank" rel="noopener">thetrain.com<span class="rtt-sr">(opens in a new tab)</span></a></li></ul>'
 '<p class="rtt-mu-k rtt-mp-k2">Follow Grand Canyon Railway</p>' + socs + acts + '</div></div>')

before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="gcx-bf-h"><h2 id="gcx-bf-h">Before you drive to Williams</h2>'
 '<p>Williams sits on Route 66 just off Interstate 40, about 30 miles west of Flagstaff. Take Exit 163, Grand Canyon Boulevard, and go half a mile south to the depot. The railway puts Phoenix Sky Harbor about 2 hours (182 miles) away, Las Vegas about 3 hours 20 minutes (217 miles), and Flagstaff&rsquo;s airport about 40 minutes.</p>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Parking is free</b> around the hotel and depot, in a lot east of Grand Canyon Boulevard and another west of the hotel. Package guests staying a night at the rim can leave the car for the whole trip. There is a free EV charger behind the hotel for train and hotel guests.</li>'
 '<li><b>Seats are assigned</b> and printed on your ticket. Book in even numbers, or a stranger may fill the spare seat; seat requests go through a live agent.</li>'
 '<li><b>Need the lift?</b> Coach and First Class are the accessible cars, with lifts at each end of the train (scooters up to 26 by 50 inches, 500 pounds in all). Ask an agent when you book; for The Polar Express, call at least 7 days ahead. The railway does not lend wheelchairs.</li>'
 '<li><b>Only service dogs ride.</b> Pets can stay at the railway&rsquo;s Pet Resort, open 7 am to 8 pm, from $40 a night for a dog and $30 for a cat; book it by phone.</li>'
 '<li><b>Wear closed-toe shoes.</b> The historic brick platforms are uneven, and you board with a step stool from the car attendant.</li>'
 '<li><b>No smoking or vaping</b> on the train, and no weapons.</li>'
 '<li><b>RV?</b> The Grand Canyon Railway RV Park shares the address, with back-in sites to 55 feet and pull-throughs to 65 feet. Check-in is 1 pm.</li></ul>'
 + panel + '</section>')
near = near.replace('<h2 id="nearby">Northern Arizona rail trips to add on</h2>', '<h2 id="nearby">Rail trips nearby</h2>', 1)
assert '<h2 id="nearby">Rail trips nearby</h2>' in near

share = ('<aside class="amx amx-share gcx-share" aria-labelledby="amx-share-h" data-ke-skip><div><h2 id="amx-share-h">Planning the canyon trip as a family?</h2><p>Send the timetable, the fares by car and the Polar Express nights in one link.</p><div class="amx-share__b">'
 '<button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join('<a class="amx-chip" data-amx-share="%s" data-ke-skip data-no-rbo%s href="#">%s</a>' % (k, '' if k in ('sms', 'email') else ' target="_blank" rel="noopener"', n)
           for k, n in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) +
 '</div></div></aside>')

def S(href, label): return '<li><a href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a></li>' % (href, label)
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
 + S('https://www.thetrain.com/the-train/schedule-route/', 'Grand Canyon Railway: schedule and route')
 + S('https://www.thetrain.com/the-train/classes/', 'Choose Your Car: classes and fares')
 + S('https://www.thetrain.com/events/polar-express/', 'The Polar Express 2026')
 + S('https://www.thetrain.com/plan/polar-faqs/', 'Polar Express questions')
 + S('https://www.thetrain.com/events/polar-reservation-policies/', 'Polar Express reservation policies')
 + S('https://www.thetrain.com/events/ultimate-polar-express/', 'The Ultimate Polar Express Experience')
 + S('https://www.thetrain.com/the-train/history/', 'History of Grand Canyon Railway')
 + S('https://www.thetrain.com/the-train/train-depots/', 'Train depots')
 + S('https://www.thetrain.com/the-train/equipment/', 'Train equipment')
 + S('https://www.thetrain.com/events/steam-schedule/', 'Steam schedule')
 + S('https://www.thetrain.com/plan/faq/', 'Frequently asked questions, including park entrance fees')
 + S('https://www.thetrain.com/accessibility/', 'Accessibility')
 + S('https://www.thetrain.com/train-terms/', 'Train ridership terms')
 + S('https://www.thetrain.com/offers-packages/discounts/', 'Everyday discounts')
 + S('https://fareharbor.com/embeds/book/thetrain/', 'The railway&rsquo;s FareHarbor booking calendar')
 + S('https://www.youtube.com/user/gcr1901', 'Grand Canyon Railway on YouTube')
 + S('https://twitter.com/GrandCanyonRail', 'Grand Canyon Railway on X')
 + '</ul><p>Schedules, fares, policies and history from the railway&rsquo;s own pages and FareHarbor, checked December 8, 2026. Photos courtesy of Grand Canyon Railway. Earlier history notes from Wikipedia, first checked October 19, 2026.</p></details>')

# ---------- FAQ ----------
faqs = [
 ('Where does the Grand Canyon Railway leave from?', 'From the 1908 Williams Depot, directly behind the Grand Canyon Railway Hotel at 233 N. Grand Canyon Blvd., Williams, AZ 86046. From I-40 take Exit 163 and drive half a mile south. Williams is about 30 miles west of Flagstaff on Route 66.'),
 ('Can you take a train to the Grand Canyon?', 'Yes. The Grand Canyon Railway runs every day except Christmas from Williams to the Grand Canyon Depot at the South Rim, on the line the Santa Fe opened on September 17, 1901. You step off in the Historic Village, a short walk from El Tovar and the rim.'),
 ('How long is the Grand Canyon train ride?', 'Two hours and 15 minutes each way over 65 miles, 45 minutes faster than the first trip in 1901. You get more than three hours at the rim, so the day runs about 8 hours: 9:30 am to 5:45 pm most of the year, or 8:30 am to 4:45 pm in November and December.'),
 ('How much are Grand Canyon Railway tickets?', 'The railway lists adult fares from $69.98 in Pullman and $89.98 in Coach up to $242.98 in Luxury Dome or Luxury Parlor, and child fares (2 to 15) from $37.98, checked December 8, 2026. On FareHarbor each direction is a separate ticket at the class fare, and train riders also pay the park entrance fee: $20 for one adult or $35 for 2 to 9 adults per reservation.'),
 ('Are there senior discounts on the Grand Canyon Railway?', 'The railway lists no senior fare. Its everyday discounts are 10% for AAA members and 10% with the code STRONG for active or retired military and first responders, on the day train, hotel and RV park. Neither applies to The Polar Express.'),
 ('What time does the Grand Canyon train leave Williams?', 'At 9:30 am from January 1 to October 31, arriving at the canyon at 11:45 am and leaving the rim at 3:30 pm. In November and December it leaves at 8:30 am and starts back at 2:30 pm. On busy days a second train leaves at 10:30 am. All times are Arizona time.'),
 ('Which class is best for kids on the Grand Canyon Railway?', 'Coach is the family standard: air conditioning, big windows, children $57.98 and babies under 2 free on a lap. First Class adds snacks and room to spread out and is open to all ages. Observation Dome takes children from age 2, and the two luxury cars are for ages 16 and up.'),
 ('Is there a train robbery on the Grand Canyon Railway?', 'Yes, a staged one. The Cataract Creek Gang and the Marshal stage a shootout near the Williams Depot about 15 minutes before boarding, and the same cowboys hold up the train on the way back, while musicians play in the cars.'),
 ('Does the Grand Canyon Railway run the Polar Express?', 'Yes, it is Arizona&rsquo;s only licensed Polar Express, running since 2001. Trains leave Williams nightly at 5:30 and 7:30 pm through January 3, 2027, except December 25 and 31 and January 1. The trip lasts about 90 minutes and costs $84.99 for adults and $69.99 for children 2 to 15.'),
 ('When should we get to the Polar Express in Williams?', 'The railway says an hour and a half early. Will call opens at noon, photos with Santa run from 3:30 pm and Mrs. Claus story time from 4:30 pm in the Polar Room, and boarding starts 15 minutes before departure. Up to 3,000 people can be on the property on a busy night.'),
 ('Can I cancel Polar Express tickets?', 'For bookings made on or after August 10, 2026, you get a full refund if you cancel at least 14 days before the train and half after that. Changes to dates or names must be made at least 7 days ahead, by phone at 1-888-848-3511.'),
 ('Is the Grand Canyon Railway wheelchair accessible?', 'Coach and First Class are wheelchair accessible, with a lift at each end of the train that takes scooters up to 26 inches wide and 50 inches long. Ask a live agent at 1-800-843-8724 when you book. For The Polar Express, call at least 7 days ahead, since not every car is accessible.'),
 ('Can we stay overnight at the Grand Canyon on the train trip?', 'Yes, with a package of two nights or more. Packages start with a night at the Grand Canyon Railway Hotel in Williams and can add a night inside the park at Maswik Lodge, so you ride up one day and come back on a later train.'),
 ('Can dogs ride the Grand Canyon Railway?', 'Only trained service dogs. Pets, emotional support animals and service dogs in training cannot ride, but the railway&rsquo;s Pet Resort near the hotel boards dogs from $40 a night and cats from $30. Book it by phone.'),
 ('When was the Grand Canyon Railway built?', 'The Santa Fe and Grand Canyon Railroad Company was formed in 1897, and the Atchison, Topeka and Santa Fe Railway finished the line on September 17, 1901. Service stopped in 1968 and came back on September 17, 1989, under Max and Thelma Biegert. The railway now runs under the reporting mark GCRX.'),
 ('Does the Grand Canyon Railway still use steam engines?', 'On a few special days a year. Steam engines No. 29 (1906) and No. 4960 (1923) pull the 9:30 am train on set dates from March to October, and No. 4960 burns waste vegetable oil. Diesels pull every other train.'),
 ('What will I see from the train?', 'Ponderosa pine around Williams, then open high prairie where pronghorn are common, then pinyon and juniper woodland as the train climbs to the park. On a clear day you can see the San Francisco Peaks, the highest point in Arizona. Watch for elk, mule deer, bald eagles and even California condors.'),
 ('What other train rides are near the Grand Canyon Railway?', 'The Verde Canyon Railroad in Clarkdale is about 50 miles south and runs a four-hour canyon trip with open-air cars. The Kingman Railroad Museum, in Kingman&rsquo;s 1907 depot on Route 66 with model train layouts, is about 105 miles west, and the Arizona State Railroad Museum foundation is based in Williams.'),
]
faq_html = '<div class="rtt-post__faq">' + ''.join('<details id="faq-%d"><summary>%s</summary><p>%s</p></details>' % (i + 1, q, a) for i, (q, a) in enumerate(faqs)) + '</div>'
nf = len(faqs)
faq = '<h2 id="faq">Grand Canyon Railway: <em>%d questions families ask</em></h2>' % nf + faq_html
route = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-arizona">Back to train museums in Arizona</a></nav>'

# ---------- structured data ----------
def plain(s):
    s = re.sub(r'<[^>]+>', '', s)
    for k, v in (('&rsquo;', '’'), ('&ldquo;', '“'), ('&rdquo;', '”'), ('&amp;', '&')): s = s.replace(k, v)
    return s
g = ld['@graph']
OP = PU + '#operator'
def offer(name, price, desc=None):
    o = {'@type': 'Offer', 'name': name, 'price': '%.2f' % price, 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock', 'url': 'https://www.thetrain.com/the-train/classes/'}
    return o
for x in g:
    t = x.get('@type')
    if t == 'FAQPage':
        x['mainEntity'] = [{'@type': 'Question', '@id': PU + '#faq-%d' % (i + 1), 'name': plain(q), 'acceptedAnswer': {'@type': 'Answer', 'text': plain(a)}} for i, (q, a) in enumerate(faqs)]
    elif t == ['TouristAttraction', 'Museum']:
        x['description'] = plain(re.search(r'<p class="rtt-post__lede">(.*?)</p>', top).group(1))
        x['priceRange'] = '$37.98 to $242.98'
        x['openingHoursSpecification'] = [
            {'@type': 'OpeningHoursSpecification', 'name': 'Day train, January 1 to October 31', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], 'opens': '09:30', 'closes': '17:45', 'validFrom': '2027-01-01', 'validThrough': '2027-10-31'},
            {'@type': 'OpeningHoursSpecification', 'name': 'Day train, November and December (no train December 25)', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], 'opens': '08:30', 'closes': '16:45', 'validFrom': '2026-11-01', 'validThrough': '2026-12-31'}]
        x['amenityFeature'] = [{'@type': 'LocationFeatureSpecification', 'name': 'Train rides', 'value': True},
            {'@type': 'LocationFeatureSpecification', 'name': 'Wheelchair accessible cars', 'value': 'Coach and First Class, with lifts at each end of the train'},
            {'@type': 'LocationFeatureSpecification', 'name': 'Free parking', 'value': True},
            {'@type': 'LocationFeatureSpecification', 'name': 'Restrooms on every car', 'value': True}]
        x['additionalProperty'] = [{'@type': 'PropertyValue', 'name': n, 'value': v} for n, v in [
            ('Day train schedule', '9:30 am from Williams, back 5:45 pm (8:30 am and 4:45 pm in November and December); daily except December 25'),
            ('Pullman Class fare', 'Adults $69.98, children 2 to 15 $37.98, under 2 free (March to October)'),
            ('Coach Class fare', 'Adults $89.98, children $57.98, under 2 free'),
            ('First Class fare', 'Adults $172.98, children $132.98, under 2 free'),
            ('Observation Dome fare', 'Adults $202.98, children $192.98, ages 2 and up'),
            ('Luxury Dome and Luxury Parlor fare', '$242.98, ages 16 and up'),
            ('The Polar Express 2026', '5:30 and 7:30 pm nightly through January 3, 2027; adults $84.99, children 2 to 15 $69.99'),
            ('Time to plan', 'About 8 hours for the day trip')]]
        x['image'] = [UP + '2025/02/gcr-train-mp57-steam-aerial.jpg', UP + '2025/09/gcr-polar-express-08.jpg']
    elif x.get('@id') == OP:
        x['contactPoint'] = [{'@type': 'ContactPoint', 'contactType': 'reservations', 'telephone': '+1-800-843-8724', 'hoursAvailable': {'@type': 'OpeningHoursSpecification', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], 'opens': '07:00', 'closes': '19:00'}},
                             {'@type': 'ContactPoint', 'contactType': 'Polar Express reservations', 'telephone': '+1-888-848-3511'},
                             {'@type': 'ContactPoint', 'contactType': 'Ultimate Polar Express concierge', 'telephone': '+1-928-635-5700'}]
        x['parentOrganization'] = {'@type': 'Organization', 'name': 'Xanterra Travel Collection', 'url': 'https://www.xanterra.com/'}
        x['foundingDate'] = '1901'
    elif t == 'WebPage':
        x['dateModified'] = '2026-12-08'; x['lastReviewed'] = '2026-12-08'
    elif t == 'BlogPosting':
        x['dateModified'] = '2026-12-08'
g.append({'@type': 'TouristTrip', '@id': PU + '#day-train', 'name': 'Grand Canyon Railway day train, Williams to the South Rim', 'description': 'A 65-mile, 2 hour 15 minute train ride each way from the Williams Depot to the Grand Canyon Depot, with more than three hours at the South Rim.',
          'provider': {'@id': OP}, 'touristType': 'Families with children',
          'itinerary': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'item': {'@type': 'TrainStation', 'name': 'Williams Depot', 'address': '233 N. Grand Canyon Blvd., Williams, AZ 86046'}}, {'@type': 'ListItem', 'position': 2, 'item': {'@type': 'TrainStation', 'name': 'Grand Canyon Depot', 'address': 'Grand Canyon Village, AZ'}}]},
          'offers': [offer('Pullman Class adult', 69.98), offer('Pullman Class child 2 to 15', 37.98), offer('Coach Class adult', 89.98), offer('Coach Class child 2 to 15', 57.98), offer('First Class adult', 172.98), offer('First Class child 2 to 15', 132.98), offer('Observation Dome adult', 202.98), offer('Observation Dome child 2 to 15', 192.98), offer('Luxury Dome adult', 242.98), offer('Luxury Parlor adult', 242.98)]})
pe = {'@type': 'TouristTrip', '@id': PU + '#polar-express', 'name': 'The Polar Express at Grand Canyon Railway', 'description': 'A 90-minute night train from the Williams Depot to the North Pole with hot chocolate, cookies, the story read aloud and Santa on the ride back. Nightly at 5:30 and 7:30 pm through January 3, 2027.',
      'provider': {'@id': OP}, 'touristType': 'Families with young children',
      'offers': [dict(offer('Adult 16 and up', 84.99), url='https://www.thetrain.com/events/polar-express/'), dict(offer('Child 2 to 15', 69.99), url='https://www.thetrain.com/events/polar-express/')]}
g.append(pe)
assert not any(x.get('@type') == 'Event' for x in g)
ldj = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- css / js ----------
css = amx_css.replace('</style>',
 '.rtt-post.rtt-post.amx-page .amx-tbl td:last-child{white-space:normal;min-width:180px}'
 '.amx-share.gcx-share{grid-template-columns:1fr!important}'
 '.rtt-post.rtt-post.amx-page .amx-trip .amx-tbl{margin:10px 0 12px}'
 '.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}'
 '</style>')
js = amx_js
js = re.sub(r'NAMES=\{[^}]*\}', lambda m: 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), js, count=1)
old_ut = 'var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"'
assert old_ut in js
js = js.replace(old_ut, 'var U="%s",T="Grand Canyon Railway: the day train from Williams, fares by car and The Polar Express"' % PU)
for a_, b_ in [('museum:"arkansas-missouri"', 'museum:"grand-canyon-railway"'), ('item_id:"arkansas-missouri"', 'item_id:"grand-canyon-railway"'),
               ('city:"Springdale"', 'city:"Williams"'), ('b.set("city","Springdale")', 'b.set("city","Williams")'),
               ('state:"Arkansas"', 'state:"Arizona"'), ('b.set("state","Arkansas")', 'b.set("state","Arizona")'),
               ('b.set("gate_version","amx-1")', 'b.set("gate_version","gcr-amx-1")'),
               ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","az-williams")'), ('ride:"ar-springdale"', 'ride:"az-williams"'),
               ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Grand Canyon Railway")'), ('b.set("town","Springdale")', 'b.set("town","Williams")'),
               ('"Pick at least one trip."', '"Tick at least one box."'), ('"The trips, cars and fares for the A&M train: "', '"The Grand Canyon train, fares by car and Polar Express nights: "'),
               ('if(window.__amx)return;window.__amx=1;', 'if(window.__gcr)return;window.__gcr=1;')]:
    assert a_ in js, a_
    js = js.replace(a_, b_)
for bad in ('arkansas', 'Arkansas', 'Springdale', 'A&M', 'ar-springdale', '"amx-1"'):
    assert bad not in js, bad

body = (top +
 '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">' + toc + polar + story + depots + daily + cars + year + kids + before + near + share
 + '</div>\n<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail rtt-mp-adult">' + more + claim + src + faq + route + ldj + '</div>'
 + amx_font + css + js + '\n' + rep_css + '\n<!-- rtt-crosslinks -->\n' + xl_style + xl + '\n')
assert body.count('<details id="faq-') == nf
txt = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>', '', body)
for bad in ('—', '–', '&mdash;', '&ndash;', 'agical', 'rtt-s1', 'rtt-mp-rally', 'amazon.com', 'coloring', 'Buy on'):
    assert bad not in txt, bad
assert '!' not in re.sub(r'<[^>]+>', '', txt).replace('<!--', ''), [m for m in re.findall(r'.{30}!.{10}', re.sub(r'<[^>]+>', '', txt))]
open(W + 'body.html', 'w').write(body)
print('ok', len(body), 'faq', nf)
