# Austin Steam Train Association (Cedar Park, TX): A&M design (RULE ONE), no Rally ads (RULE ZERO), railroad photos with credit.
import re, json
W = '/home/claude/museum-work/austin-steam-train-association-cedar-park-texas/'
SLUG = 'austin-steam-train-association-cedar-park-texas'
PU = 'https://www.rallytakesthetrain.com/museums/' + SLUG
org = open(W + 'orig.html').read()
am = open(W + 'am.html').read()

def cut(s, a, b, inc=True):
    i = s.find(a); assert i >= 0, a
    j = s.find(b, i); assert j >= 0, b
    return s[i:j + (len(b) if inc else 0)]

AS = 'https://www.austinsteamtrain.org'
ETX = 'https://www.etix.com/ticket/'
def ext(href, label, cls='amx-link'):
    return '<a class="%s" href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a>' % (cls, href, label)
def btn(href, label, go=True):
    return ext(href, label, 'amx-btn amx-btn--go' if go else 'amx-btn')
UP = 'https://austinsteamtrain.org/wp-content/uploads/'
CR = 'Austin Steam Train Association'
def photo(path, w, h, alt, cap, credit=CR):
    return ('<figure class="amx-ph"><img src="%s" width="%d" height="%d" alt="%s" loading="lazy" decoding="async">'
            '<figcaption>%s <span>Photo: %s</span></figcaption></figure>') % (UP + path, w, h, alt, cap, credit)
P_RUN = '2024/12/1-39-1536x1024.jpeg'
P_DEPOT = '2025/12/003-1536x1152.jpg'
P_3134 = '2021/03/3134-from-Doc-e1617395468105-1800x1158.jpg'
P_442 = '2019/07/442-at-Sunrise-e1564596061740-1800x1048.jpg'
P_BOONE = '2024/10/Boonesborough-Exterior-1536x1152.jpg'
P_PINE = '2016/07/Silver-Pine-Header-1800x1192.jpg'
P_NAMBE = '2016/07/Nambe-Header-1800x1192.jpg'

# ---------- pieces kept from the original page ----------
crumb = cut(org, '<nav class="rtt-mp-crumb"', '</nav>')
badges = cut(org, '<p class="rtt-mu-badges">', '</p>')
badges = badges.replace('Trains run year round; office and museum open Wednesday to Friday', 'Weekend trains year round; North Pole Flyer to December 13')
passrow = cut(org, '<p class="rtt-mp-row">', '</p>\n</div>', inc=False) + '</p>'
assert 'rtt-mu-pass' in passrow and len(re.findall(r'<p[ >]', passrow)) == 1
acts = cut(org, '<div class="rtt-mp-acts">', 'Email</a></div>').replace('>Museum website<', '>Railroad website<')
socs = cut(org, '<p class="rtt-mu-k rtt-mp-k2">', '</a></div>')
assert 'rtt-mp-socs' in socs and 'tripadvisor' in socs
near = org[org.rindex('<section', 0, org.index('id="nearby"')):]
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
rep_css = re.sub(r'[^{}]*(rtt-s1|rtt-mp-rally|look-inside|rtt-book)[^{}]*\{[^{}]*\}', '', rep_css)

old_intro = re.search(r'<h2 id="nearby">.*?</h2><p>.*?</p>', near, re.S).group(0)
near = near.replace(old_intro,
 '<h2 id="nearby">Rail stops within a Hill Country drive</h2><p>Nothing else on this list runs a full-size excursion train, but three collections make a good second stop. '
 'The <a href="/museums/temple-railroad-and-heritage-museum-texas">Temple Railroad &amp; Heritage Museum</a>, in a Santa Fe depot, is about 50 miles up I-35. '
 'San Antonio&rsquo;s <a href="/museums/texas-transportation-museum-san-antonio">Texas Transportation Museum</a> is about 76 miles south, and the <a href="/museums/hearne-depot-museum-texas">Hearne Depot Museum</a> about 77 miles east. '
 'Every other stop in the state is on our <a href="/museums/train-museums-texas">Texas train museums</a> list.</p>', 1)
assert 'Santa Fe depot' in near

# ---------- top ----------
top = ('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-%s" data-slug="%s" data-st="TX">\n' % (SLUG, SLUG) + crumb +
 '<p class="rtt-post__meta"><span>Cedar Park, Texas &middot; Updated December 8, 2026 &middot; 15 min read</span></p>'
 '<p class="rtt-post__lede">The volunteers of the Austin Steam Train Association run vintage streamliners out of Cedar Park on track first laid in 1882. In December their North Pole Flyer leaves the little 1912 depot in Bertram with Santa, Mrs. Claus and bottomless cocoa aboard; the last two days of 2026 are December 12 and 13.</p>'
 + badges + passrow + '</div>\n')

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#xmas">Santa boards at the 1912 Bertram depot</a></li>'
 '<li><a href="#story">A city&rsquo;s engine, a city&rsquo;s railroad</a></li>'
 '<li><a href="#engines">Three engines, three eras</a></li>'
 '<li><a href="#cars">Steel from the Super Chief and the Zephyr</a></li>'
 '<li><a href="#line">Cedar Park to Burnet on 1882 rails</a></li>'
 '<li><a href="#rides">Two routes, many trains</a></li>'
 '<li><a href="#year">The Austin Steam Train calendar</a></li>'
 '<li><a href="#kids">Matching the ride to the child</a></li>'
 '<li><a href="#before">Depots, parking and house rules</a></li>'
 '<li><a href="#nearby">Rail stops nearby</a></li><li><a href="#faq">Questions riders ask</a></li></ol></nav>')

# ---------- 1. Christmas ----------
NPF = AS + '/north-pole-flyer-info-2/'
NPN = AS + '/north-pole-naughty-info/'
def etp(pid, name='north-pole-flyer-2026-bertram-bertram-depot'):
    return ETX + 'p/%s/%s' % (pid, name)
D12 = [('8:30 am', '53636968'), ('Noon', '38168669'), ('3:30 pm', '65623562'), ('7 pm', '57514625')]
D13 = [('8:30 am', '97777403'), ('Noon', '71808757'), ('3:30 pm', '47292551')]
def slots(lst):
    return ''.join('<a class="amx-chip" href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a>' % (etp(p), t) for t, p in lst)
board = ('<ul class="amx-cal astx-board" role="list" aria-label="North Pole Flyer 2026 weekends, checked December 8, 2026">'
 '<li><b>Nov 28 and 29</b><span>First weekend. Already run.</span></li>'
 '<li><b>Dec 5 and 6</b><span>Second weekend. Already run.</span></li>'
 '<li><b>Sat Dec 12</b><span class="astx-slots">' + slots(D12) + '</span></li>'
 '<li><b>Sun Dec 13</b><span class="astx-slots">' + slots(D13) + '</span></li>'
 '<li><b>Sun nights</b><span>The 7 pm Sunday train is North Pole Naughty, the grown-ups&rsquo; version, 18 and up only. Its last 2026 run is December 13.</span></li></ul>')

xmas = ('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="xmas" aria-labelledby="astx-xmas-h"><h2 id="astx-xmas-h">Santa boards at the 1912 Bertram depot</h2>'
 '<p>The association calls the North Pole Flyer the Hill Country&rsquo;s favorite holiday tradition, and it is the one ride of its year that does not start in Cedar Park. Every Flyer is a round trip from the restored 1912 depot in Bertram, about 22 miles up the line, '
 'with balloon twisting and cocoa on the platform before you climb aboard. This year the cars are each decorated around their own theme. Once the train is rolling, Santa and Mrs. Claus work their way through every car, the crew leads carols, someone reads a Christmas story aloud, and the cocoa keeps coming.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>hours out and back</span></div><div class="amx-trip__b"><h3>North Pole Flyer</h3>'
 '<p class="amx-trip__k">Three weekends: November 28 and 29, December 5 and 6, December 12 and 13, 2026. Saturday departures at 8:30 am, noon, 3:30 and 7 pm; Sundays at 8:30, noon and 3:30. Pulled by the blue diesel No. 3118.</p>'
 '<p class="amx-trip__fare">Coach $57, lounge $67, a child under 3 on a lap $12. Parties of 20 or more pay $51.50 coach or $61.50 lounge, and a group that books a whole car pays $48.50 coach or $59.50 lounge a ticket.</p>'
 '<p>Every ticket includes the ride, a visit and photo chance with Santa and Mrs. Claus, unlimited hot cocoa, a cookie from a local bakery, carols, the story reading and the balloon twisting. Each child under 13 also gets a wooden train whistle from Santa and Christmas coloring sheets with crayons. '
 'The railroad&rsquo;s own advice on the 7 pm train: it is too dark to see much of the countryside, but the cars glow inside.</p>'
 '<div class="amx-trip__act">' + btn(NPF, 'All North Pole Flyer times') +
 '<a class="amx-link" href="/christmas-train-rides/texas/north-pole-flyer-bertram">Our North Pole Flyer ride page</a>'
 '<a class="amx-link" href="/christmas-events/north-pole-flyer-bertram-tx">Event listing</a></div></div></li>'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>18</b><span>and older only</span></div><div class="amx-trip__b"><h3>North Pole Naughty</h3>'
 '<p class="amx-trip__k">Sundays November 29, December 6 and December 13 at 7 pm, the same two-hour run from Bertram with the children left at home.</p>'
 '<p class="amx-trip__fare">$61.85 coach or $72.35 lounge, fees included; groups of 20 or more $56.08 or $66.58.</p>'
 '<p>Conductor Krampus checks tickets, the carols get new verses, there is an ugly sweater contest in every car, and spiked cocoa is sold alongside the free kind. The railroad describes it as adult humor with zero filters, so it is not one to bring a teenager to.</p>'
 '<div class="amx-trip__act">' + btn(etp('91769288', 'north-pole-naughty-2026-bertram-bertram-depot'), 'December 13 tickets', False) + ext(NPN, 'Ride details') + '</div></div></li></ol>'
 '<h3 class="amx-h3">What is left this season</h3>' + board +
 '<p class="amx-note">Each time above opens that departure on Etix, the association&rsquo;s ticket seller. Etix would not show us seat counts, so we cannot tell you which trains are full; the railroad says North Pole Flyer tickets sell quickly and keeps no waiting list, but it posts returned seats on its Facebook page.</p>'
 '<h3 class="amx-h3">Coach, lounge or a compartment</h3>'
 '<div class="amx-tbl" role="region" aria-label="North Pole Flyer seating choices" tabindex="0"><table><thead><tr><th scope="col">Seat</th><th scope="col">Price</th><th scope="col">Cars</th><th scope="col">Lap child</th><th scope="col">What it is like</th></tr></thead><tbody>'
 '<tr><th scope="row">Coach</th><td>$57</td><td>4</td><td>$12</td><td>Airline-style pairs of seats in the Silver Pine, Buckeye Lake, Buckeye Trail or New Braunfels. Best for big families who want to sit in rows together.</td></tr>'
 '<tr><th scope="row">Lounge</th><td>$67</td><td>4</td><td>$12</td><td>Tables, booths and armchairs in the Rippling Stream, Nambe, Club 41 or Maurice Beckham. A table makes the coloring sheets and the cookie easier.</td></tr>'
 '<tr><th scope="row">Compartment</th><td>$67</td><td>3</td><td>$12</td><td>A private room in the Rippling Stream, Nambe or Maurice Beckham, once a sleeper room or even a barbershop. Each one is laid out differently, and every person inside still needs a ticket.</td></tr>'
 '</tbody></table></div>'
 + photo(P_DEPOT, 1536, 1152, 'The tan wooden Bertram depot with a deep roof overhang and a white Bertram sign under a blue sky', 'The 1912 Bertram depot, where every North Pole Flyer boards.') +
 '<aside class="amx amx-dm" aria-label="Before you book a Flyer"><div class="rtt-mp-dm"><p class="rtt-mu-k">Before you book a Flyer</p><ol class="rtt-mp-dm__list" role="list">'
 '<li><b>Sit together</b><span>The railroad asks each party to pick seats side by side. Leave gaps or split across the aisle and the empty seats may go to strangers.</span></li>'
 '<li><b>No refunds, no swaps</b><span>Tickets cannot be refunded or moved to another 2026 train. If you cannot go, email reservations@austinsteamtrain.org by 4 pm on the Friday before your ride and ask for a gift card; they are mailed in January 2027.</span></li>'
 '<li><b>Wheelchairs</b><span>Wheelchair seating exists but is very limited and must be arranged ahead by email or at (512) 915-2340. Unannounced wheelchair seating cannot be added on the day.</span></li>'
 '<li><b>Next year</b><span>For 2026, whole-car charters went on sale June 10, groups June 24 and single tickets July 8. Leave your email in the calendar below and we will tell you when 2027 opens.</span></li></ol></div></aside>'
 '<p class="amx-note">Dates, times, inclusions, seating rules and fares from the association&rsquo;s North Pole Flyer and North Pole Naughty pages, checked December 8, 2026. More Santa trains around the state are in our <a href="/blog/christmas-train-ride-texas">Texas Christmas train guide</a>.</p></section>')

# ---------- 2. History ----------
def roster(rows):
    return '<dl class="amx-roster">' + ''.join('<div><dt><b>%s</b><span>%s</span></dt><dd>%s</dd></div>' % r for r in rows) + '</dl>'

story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="astx-story-h"><h2 id="astx-story-h">A city&rsquo;s engine, a city&rsquo;s railroad</h2>'
 '<p>This railroad began with two things the people of Austin happened to own. The first was a steam locomotive: when the Southern Pacific gave up steam, it donated Mikado No. 786 to the city in March 1956, and she sat on display downtown near the firehouse on Trinity Street, between 4th and 5th, for 34 years. '
 'The second came two decades after the gift, when the SP pulled out of the Austin area and sold the city 167 miles of its track, from Giddings through Austin and into the Hill Country to Burnet, Llano and Marble Falls. That line, built in 1882, was the first railroad to reach into the granite and limestone country west of Austin.</p>'
 '<p>A group of rail fans led by Arthur U. Boone, a businessman who traveled in his own private railcar, saw what the two could become together. They incorporated the Austin Steam Train Association as a nonprofit in 1989 and leased the 786. Restoration started in June 1990 at the Westinghouse Motor Co. shops in Georgetown; '
 'in December 1991 the engine and one coach were the center of a three-day festival downtown, and on July 25, 1992 the first Hill Country Flyer reached Burnet behind her, the first passenger train between Cedar Park and Burnet in 55 years. Weekend trains have run without a break ever since, under the name the association uses as a railroad: the Austin &amp; Texas Central, reporting mark ATCX.</p>'
 '<p>In 1993 the association moved into a 16-acre yard in Cedar Park, donated by Texas Commerce Bank and built out with a State of Texas grant. Part of that yard was later sold off for the shopping center you now park in, which paid for the boarding platform and brought the offices to Cedar Park. '
 'Every train crew in the railroad&rsquo;s history has been made up of trained volunteers, about 100 of them today beside a small staff, and they also laid track, restored the cars and rebuilt the 1912 Bertram depot, which reopened in 1997. The rails themselves now belong to Capital Metro, Austin&rsquo;s transit agency, which has to approve each excursion before it goes on sale.</p>'
 '<blockquote class="astx-q"><p>&ldquo;To preserve, interpret and re-create the first-hand experience of historic steam-era railroading for the enjoyment and edification of today&rsquo;s families and the generations to come.&rdquo;</p><cite>The association&rsquo;s mission statement</cite></blockquote>'
 + roster([
  ('1882', 'The line', 'Track from Austin to Burnet opens the Hill Country&rsquo;s quarries and ranches to rail.'),
  ('1916', 'SP 786', 'Alco&rsquo;s Brooks Works builds the Mikado; she enters service on the SP&rsquo;s Houston &amp; Texas Central that September.'),
  ('March 1956', 'A gift to Austin', 'The SP retires its steam and donates the 786 to the city.'),
  ('1989', 'The association', 'Arthur Boone and fellow rail fans incorporate ASTA and lease the engine.'),
  ('July 25, 1992', 'First Hill Country Flyer', 'The first Cedar Park to Burnet passenger train in 55 years.'),
  ('1993', 'The Cedar Park yard', 'Sixteen donated acres become the railroad&rsquo;s home.'),
  ('1997', 'Bertram depot', 'The volunteer-restored 1912 depot opens.'),
  ('July 1999', '786 sidelined', 'Cracks turn up after seven years and 60,000 miles; the diesels take over.'),
  ('2025', 'Wheels of Wonder', 'Free rides for children through Ronald McDonald House Charities, Big Brothers Big Sisters and the Williamson County Child Advocacy Center: 128 rides since April 2025.'),
 ]) + '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A whole day out, with lunch in another town</h2><p>Plenty of Texas excursion trains go out and come back. The Hill Country Flyer drops you in Burnet for two hours on a courthouse square before the ride home, and it has done that 66-mile round trip since 1992. In 2025 Austin Chronicle readers voted the rides a Best of Austin winner.</p></aside>')

engines = ('<section class="rtt-mp-sec amx amx-cars" id="engines" aria-labelledby="astx-eng-h"><h2 id="astx-eng-h">Three engines, three eras</h2>'
 '<p>The steam engine in the association&rsquo;s name has not pulled a passenger since 1999, and the railroad is open about it: a specific engine is never guaranteed. Here is who has done the work.</p>'
 + roster([
  ('786', 'The Mikado', 'A 2-8-2 completed in August 1916, one of 20 Southern Pacific Mk-5s numbered 775 to 794. Her boiler pressure went from 200 to 210 psi at Houston in 1930, and she got a feedwater heater and superheaters there in 1941. The cracks found in July 1999 were in the cylinder saddle casting, a part the association says nobody in the United States had replaced in more than 50 years, so the repair grew into a rails-to-stack rebuild, done outdoors because the yard has no shop. In April 2025 the association hired FMW Solutions to help finish it, and a planned 13,500-square-foot engine and car shop will give her a home track.'),
  ('442', 'The alligator', 'An Alco RSD-15 built in 1960 for the Santa Fe as No. 842 (later 9842), then a coal hauler for Squaw Creek Coal in Indiana and Indiana Hi-Rail&rsquo;s 442. The association bought her in early 2000, painted her in a version of the SP &ldquo;Black Widow&rdquo; scheme, and she pulled nearly every train from 1999 to 2016. Rail fans call RSD-15s alligators for their long, low noses; this 2,400-horsepower one is the last known operating example of its class. Out of service since December 2016; the crew reassembled her rear truck in the summer of 2025.'),
  ('3118', 'The blue GP40', 'An EMD GP40-3 rebuilt by Horizon Rail in Euclid, Ohio, after a 2016 alternator fire spread into the cab, and given modern controls, air conditioning and a new cab interior. It arrived on lease as Horizon 3134 in 2017, the association bought it in 2024, and on March 8, 2025 it ran for the first time as 3118, the number it carried on the Penn Central. Its 16-cylinder 645 engine makes 3,000 horsepower, and it is the engine on the cover of the North Pole Flyer book.'),
 ]) +
 '<div class="astx-pair">' + photo(P_3134, 1800, 1158, 'A bright blue diesel locomotive numbered 3134 at the head of a train of silver and red cars, seen from trackside', 'The GP40 when it still wore Horizon&rsquo;s number 3134.')
 + photo(P_442, 1800, 1048, 'A long black diesel locomotive with red and silver stripes beside a passenger car under a cloud-streaked sunrise sky', 'Alco No. 442, the 1960 alligator, at sunrise.') + '</div>'
 '<p>One more car waits in the yard for a track of its own. The Boonesborough, Southern Railway business car No. 4, was built by Pullman in 1929 for railroad officers on inspection trips and later became Arthur Boone&rsquo;s private car, which his family rode behind Amtrak trains for more than twenty years. The Boones donated it, then gave $50,000 and another $20,000 for a display track on the east leg of the yard&rsquo;s wye; its switch went in December 2 to 6, 2024. Once the track is done the car will be on permanent display and used for private events.</p>'
 + photo(P_BOONE, 1536, 1152, 'A dark green heavyweight Pullman business car with an open brass-railed observation platform on the end', 'The Boonesborough, Arthur Boone&rsquo;s 1929 business car.') + '</section>')

cars = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="astx-car-h"><h2 id="astx-car-h">Steel from the Super Chief and the Zephyr</h2>'
 '<p>Riders who described the cars as built between 1937 and 1955 were right. Nearly all of them ran on famous name trains before they came to Texas, and all are climate controlled; every car but the Maurice Beckham has a restroom.</p>'
 + roster([
  ('Silver Pine', 'First Class Coach', 'Budd, 1948, Denver &amp; Rio Grande Western 1121, built as a 16-section sleeper for the California Zephyr. Rebuilt into a coach in 1964, it stayed on the Rio Grande Zephyr until 1984; the association bought it in 2010. Wider seats and more legroom, about 46 riders, and the only car with separate men&rsquo;s and women&rsquo;s restrooms.'),
  ('New Braunfels', 'Excursion Coach', 'Pullman-Standard, delivered July 1955 to the Katy for the Texas Special between St. Louis and San Antonio, among Pullman&rsquo;s first all-stainless cars. Later Northern Pacific 530, Burlington Northern and Amtrak 6452, then Metro-North commuter service.'),
  ('Buckeye Lake', 'Excursion Coach', 'Built in 1949 for the Lackawanna&rsquo;s daily trains between New York and Buffalo.'),
  ('Buckeye Trail', 'Excursion Coach', 'Built for the Nickel Plate. Seats W1 to W4 are kept for wheelchair users.'),
  ('Nambe', 'Lounge', 'Budd, 1937, for the Santa Fe&rsquo;s Super Chief, later the Texas Chief between Galveston and Chicago. One of two survivors of an eight-car series and the only one with its interior intact. Lounge for 32 plus a room for 12; adults 14 and older on regular rides.'),
  ('Rippling Stream', 'Lounge', 'Budd, 1949, one of eleven &ldquo;Stream&rdquo; cars in New York Central&rsquo;s Great Steel Fleet on the Ohio State Limited, the Chicagoan and the Pacemaker; Amtrak 3209 from 1974. A 22-seat lounge and five compartments for two to six.'),
  ('Club 41', 'Lounge', 'New York Central 41, delivered in 1948 for runs between New York, Detroit and Chicago, sold to Mexico in 1964 as the Club Monterrey, and used in a presidential train for Kansas City Southern de Mexico until 2007. A 38-seat lounge and a 9-seat room called the Tavern.'),
  ('Maurice Beckham', 'Lounge', 'Santa Fe 1343, Pullman-Standard, November 1950, one of six Super Chief cars with a barbershop, shower, lounge and crew dormitory. Renamed in 2015 for a longtime volunteer; its party room seats eight.'),
  ('Cedar Park', 'Concession car', 'Santa Fe 3163, a stainless Budd coach of 1946 from the Los Angeles to San Diego trains, in service here since May 12, 2018. Snacks, drinks and souvenirs, cards only.'),
 ]) +
 '<div class="astx-pair">' + photo(P_PINE, 1800, 1192, 'Rows of burgundy reclining seats down the aisle of a stainless steel coach with window blinds', 'Inside the Silver Pine, the 1948 California Zephyr car.')
 + photo(P_NAMBE, 1800, 1192, 'A long lounge car with tan chairs at small tables, curved ceiling and chrome light fixtures', 'The Nambe lounge, built for the Super Chief in 1937.') + '</div></section>')

line = ('<section class="rtt-mp-sec amx" id="line" aria-labelledby="astx-line-h"><h2 id="astx-line-h">Cedar Park to Burnet on 1882 rails</h2>'
 '<p>The trains use one line northwest from Cedar Park. It is a working industrial railroad rather than a postcard route, so between the views you pass quarries, ranch houses, small towns and highway crossings; a welcome brochure on board points out the milestones.</p>'
 '<figure class="amx-prof astx-line" aria-labelledby="astx-line-c"><svg viewBox="0 0 440 300" role="img" aria-labelledby="astx-line-t astx-line-d"><title id="astx-line-t">The Austin Steam Train line and its two routes</title>'
 '<desc id="astx-line-d">A sketch of the line from Cedar Park northwest past the Leander Metro station, Short Creek Canyon and the South San Gabriel River trestle to the Bertram depot, then on past Summit to the Burnet depot. The Bertram Flyer route ends at Bertram; the Hill Country Flyer runs on to Burnet. The North Pole Flyer runs out and back from Bertram.</desc>'
 '<path d="M40 250 L 120 205 L 190 170 L 250 130 L 330 95 L 400 50" fill="none" stroke="#231c19" stroke-width="3"/>'
 '<path d="M40 250 L 120 205 L 190 170 L 250 130" fill="none" stroke="#b8862a" stroke-width="9" stroke-linecap="round" opacity=".85"/>'
 '<path d="M250 130 L 330 95 L 400 50" fill="none" stroke="#1f3326" stroke-width="9" stroke-linecap="round" opacity=".85"/>'
 '<g class="amx-svg-dot"><circle cx="40" cy="250" r="9"/><circle cx="120" cy="205" r="5"/><circle cx="190" cy="170" r="5"/><circle cx="250" cy="130" r="9"/><circle cx="330" cy="95" r="5"/><circle cx="400" cy="50" r="9"/></g>'
 '<g class="amx-svg-l"><text x="56" y="270">Cedar Park depot</text><text x="132" y="226" style="font-size:13px">Leander Metro station</text>'
 '<text x="200" y="192" style="font-size:13px">Short Creek Canyon and</text><text x="200" y="208" style="font-size:13px">the San Gabriel trestle</text><text x="262" y="150">Bertram, 1912 depot</text>'
 '<text x="300" y="82" text-anchor="end" style="font-size:13px">Summit, 500 ft up</text><text x="392" y="36" text-anchor="end">Burnet depot</text></g></svg>'
 '<figcaption id="astx-line-c">Not to scale. Gold: the Bertram Flyer, 44 miles round trip. Gold and green together: the Hill Country Flyer, 66 miles round trip. The North Pole Flyer runs out and back from Bertram.</figcaption></figure>'
 + photo(P_RUN, 1536, 1024, 'Blue diesel 3134 leads a line of silver passenger cars along a single track through dry grass and scrub oaks', 'The train working through the Hill Country brush.') +
 '<aside class="amx amx-dm" aria-label="Watch out the window for"><div class="rtt-mp-dm"><p class="rtt-mu-k">Watch out the window for</p><ol class="rtt-mp-dm__list" role="list">'
 '<li><b>Short Creek Canyon</b><span>The train winds through this little canyon on both routes.</span></li>'
 '<li><b>The San Gabriel trestle</b><span>About 300 feet of wooden bridge over the South San Gabriel River.</span></li>'
 '<li><b>Cut granite</b><span>Huge blocks from the quarries this railroad was built to serve.</span></li>'
 '<li><b>The Duffy Shamrock mast</b><span>A tall communications mast the railroad lists among the route&rsquo;s sights.</span></li>'
 '<li><b>Summit</b><span>Sidings and a quarry more than 500 feet higher than Cedar Park.</span></li></ol></div></aside></section>')

# ---------- 3. Booking ----------
HCF = AS + '/special-events/hill-country-flyer/'
BF = AS + '/special-events/bertram-flyer/'
ETO = ETX + 'o/6038/austin-steam-train-association?cobrand=AustinSTA'
rides = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="astx-rides-h"><h2 id="astx-rides-h">Two routes, many trains</h2>'
 '<p>Outside December the train runs most weekends, usually Saturdays and Sundays only, with an occasional midweek spring break or summer train. Every ticket is a round trip from the depot printed on it, and the railroad cannot pick up or drop off riders partway. '
 'Trips go on sale once Capital Metro approves them, usually several months ahead, and popular ones sell out a week or more in advance.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip"><div class="amx-trip__n"><b>66</b><span>miles round trip</span></div><div class="amx-trip__b"><h3>Hill Country Flyer</h3>'
 '<p class="amx-trip__k">Cedar Park depot to Burnet and back, usually Saturdays from January to May and September to mid-November. Doors open 8 am, boarding 8:15 to 8:45, departure 9, Burnet 10:45 to 12:45, back in Cedar Park about 3:30 pm.</p>'
 '<p class="amx-trip__fare">Etix listed seats from $35 to $65 for the January 30, 2027 Flyer, depending on the class you choose. 2027 dates are on sale now.</p>'
 '<p>You can walk the length of the train, browse the concession car, and a docent often talks about the line along the way. The layover is the point: two hours on the Burnet courthouse square for lunch, shops, the Burnet Gunfighters or a glass at Wedding Oak Winery in the 1888 Badger Building. Most riders head for Trailblazer Grille on the square; the railroad says to call ahead at (512) 756-7636 and say you are on the train, or pack a picnic for the courthouse lawn.</p>'
 '<div class="amx-trip__act">' + btn(ETO, 'Hill Country Flyer dates') + ext(HCF, 'Trip details') + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>44</b><span>miles round trip</span></div><div class="amx-trip__b"><h3>Bertram Flyer</h3>'
 '<p class="amx-trip__k">Cedar Park to the Bertram depot and back, about three to three and a half hours with a 15-minute stop to look around the depot and stretch. Usually Sundays from March to May and Saturdays from June to August.</p>'
 '<p>The railroad&rsquo;s pick for families with small children, and the route most themed trains use. Adults 21 and up can buy beer, wine and mimosas in the Cedar Park car.</p>'
 '<div class="amx-trip__act">' + btn(BF, 'Bertram Flyer details', False) + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>16</b><span>and older, one a trip</span></div><div class="amx-trip__b"><h3>Locomotive cab ride</h3>'
 '<p class="amx-trip__k">On most Hill Country Flyers, one rider sits beside the engineer in No. 3118 for the two hours to Burnet.</p>'
 '<p class="amx-trip__fare">$250, including a companion ticket, a cab tour for both of you, photos and a souvenir. Non-refundable.</p>'
 '<p>Email reservations@austinsteamtrain.org at least 10 days ahead with your date, then send a copy of your ID and the signed requirements and liability forms. You must climb vertical steps without help and stand for 30 to 45 minutes; photos are allowed when the crew says so, video is not.</p>'
 '<div class="amx-trip__act">' + ext(AS + '/make-reservations/cab-rides/', 'Cab ride rules') + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>21</b><span>and older</span></div><div class="amx-trip__b"><h3>Texas Wine Flyer and Loter&iacute;a Train</h3>'
 '<p class="amx-trip__k">The Wine Flyer runs to Burnet on select Sundays from January to June and September to November, 11 am to 5 pm, with Wedding Oak Winery pouring on board.</p>'
 '<p>The Loter&iacute;a Train is the opposite of grown-ups only: open to all ages on the Bertram route, five rounds of the Mexican picture game in every lounge car, with prizes and a $300 grand prize drawing.</p>'
 '<div class="amx-trip__act">' + ext(AS + '/texas-wine-flyer/', 'Wine Flyer') + ext(AS + '/loteria-train/', 'Loter&iacute;a Train') + '</div></div></li></ol>'
 '<div class="amx-tbl" role="region" aria-label="Classes of service" tabindex="0"><table><thead><tr><th scope="col">Class</th><th scope="col">Cars</th><th scope="col">Seats</th><th scope="col">Ages</th><th scope="col">What you get</th></tr></thead><tbody>'
 '<tr><th scope="row">Excursion Coach</th><td>3</td><td>60+</td><td>All</td><td>New Braunfels, Buckeye Lake, Buckeye Trail: big picture windows, two seats each side, the budget pick and the liveliest cars.</td></tr>'
 '<tr><th scope="row">First Class Coach</th><td>1</td><td>46</td><td>All</td><td>The Silver Pine: wider seats, more legroom, sometimes free bottled water.</td></tr>'
 '<tr><th scope="row">First Class Lounge</th><td>2</td><td>38</td><td>All</td><td>Club 41 and Maurice Beckham: tables, free water, juice, coffee or tea and a savory snack on standard rides.</td></tr>'
 '<tr><th scope="row">Adults-Only Lounge</th><td>2</td><td>32</td><td>14+</td><td>Rippling Stream and Nambe, the quietest seats on the train; they usually sell out a week ahead.</td></tr>'
 '</tbody></table></div>'
 '<p class="amx-note">Routes, times, classes, cab ride terms and themed trains from the association&rsquo;s ride pages and FAQ, checked December 8, 2026; the Hill Country Flyer price range is what Etix showed for its January 30, 2027 listing. Seat counts are the largest car of each class. Children 3 to 13 buy a child ticket, 14 and older an adult ticket, and children under 3 ride free on a lap on most trips. The association is cashless.</p>'
 + '</section>')

year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="astx-yr-h"><h2 id="astx-yr-h">The Austin Steam Train calendar</h2>'
 '<ul class="amx-cal" role="list">'
 '<li><b>Jan to May</b><span>Hill Country Flyers on Saturdays; the Wine Flyer on select Sundays.</span></li>'
 '<li><b>Mar to May</b><span>Bertram Flyers on Sundays, plus a possible spring break train midweek.</span></li>'
 '<li><b>Jun to Aug</b><span>Bertram Flyers move to Saturdays; summer themed rides have included a cosplay train.</span></li>'
 '<li><b>Sep to Nov</b><span>Hill Country Flyers return through mid-November, and the Wine Flyer comes back.</span></li>'
 '<li><b>Fall</b><span>Costume trains: our October 2026 check found the Atomic Express on the Bertram route.</span></li>'
 '<li><b>Late Nov to mid-Dec</b><span>North Pole Flyer weekends from Bertram, North Pole Naughty on Sunday nights.</span></li>'
 '<li><b>Dec 16 to 29</b><span>Office and museum closed for the holidays in 2026.</span></li></ul>'
 '<p class="amx-note">Seasons as the association&rsquo;s FAQ and ride pages describe them, checked December 8, 2026. Themed trains such as the Princess Flyer and the Book Fair Flyer, with local booksellers on the platform, come and go by year, so check the special events page.</p>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="astx-al-h"><h3 id="astx-al-h">Hear when the next Austin Steam Train tickets drop</h3><p>Tick the trains you care about. We send one short note when they go on sale and nothing more.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>'
 '<label><input type="checkbox" name="s" value="npf-2027" checked><span>North Pole Flyer 2027</span></label>'
 '<label><input type="checkbox" name="s" value="hcf"><span>Hill Country Flyer dates</span></label>'
 '<label><input type="checkbox" name="s" value="bertram"><span>Bertram Flyer and themed rides</span></label>'
 '<label><input type="checkbox" name="s" value="wine"><span>Wine Flyer (21 and up)</span></label></fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Rally Takes the Train runs this list, not the Austin Steam Train Association. Your address stays with us, and each note has a one-click unsubscribe. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')
NAMES = {'npf-2027': 'North Pole Flyer 2027', 'hcf': 'Hill Country Flyer dates', 'bertram': 'Bertram Flyer and themed rides', 'wine': 'Wine Flyer (21 and up)'}

# ---------- 4. kids, before ----------
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="astx-kids-h"><h2 id="astx-kids-h">Matching the ride to the child</h2>'
 '<p>The association&rsquo;s own advice is that the Bertram route suits small children and short attention spans, and that the Hill Country Flyer, six and a half hours door to door, can be long for little ones. Games, coloring and devices with headphones are welcome; there is no Wi-Fi.</p>'
 '<ul class="amx-age" role="list">'
 '<li><b>Under 3</b><span>Rides on a lap: free on most trips, $12 on the North Pole Flyer. Buy a child ticket if you want them in their own seat.</span></li>'
 '<li><b>3 to 6</b><span>A morning North Pole Flyer or a spring Bertram Flyer. Two hours with Santa and a whistle is about right.</span></li>'
 '<li><b>7 to 12</b><span>Ready for the Hill Country Flyer: a trestle, a canyon, a whole train to walk through and lunch in Burnet.</span></li>'
 '<li><b>16 and up</b><span>Old enough for the $250 cab ride beside the engineer, or to volunteer on the North Pole Flyer team.</span></li></ul>'
 '<p>On board, children under 14 need an adult with them when walking between cars, shoes go on whenever you leave your seat, and nobody runs. Take everyone to the restroom before boarding: car restrooms close at each station and while passing the Leander Metro station, and pulling out can take 15 to 20 minutes. '
 'On the North Pole Flyer the crew sets times for moving between cars so that story time and Santa&rsquo;s visits flow, so plan to stay seated more than on a regular trip.</p>'
 '<p>Through its Wheels of Wonder program the association gives free rides to children through partner charities, with a golden ticket for the concession car and a souvenir; for many of them it is the first train they have seen.</p></section>')

panel = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Austin Steam Train Association at a glance</p><dl>'
 '<dt>Office and museum</dt><dd>Wednesday to Friday 10 am to 4 pm, closed noon to 1 pm, plus an hour before each departure; closed December 16 to 29, 2026</dd>'
 '<dt>Christmas</dt><dd>North Pole Flyer from Bertram, three weekends to December 13; coach $57, lounge $67</dd>'
 '<dt>Hill Country Flyer</dt><dd>Saturdays most of the year, 9 am to about 3:30 pm from Cedar Park</dd>'
 '<dt>Bertram Flyer</dt><dd>About three hours from Cedar Park, spring Sundays and summer Saturdays</dd>'
 '<dt>Cab rides</dt><dd>$250, ages 16 and up, booked 10 days ahead</dd>'
 '<dt>Tickets</dt><dd>Etix online, (512) 915-2340 in office hours, or (512) 402-3830 evenings and weekends; cards only</dd>'
 '<dt>Accessibility</dt><dd>Wheelchair lift and wheelchair seats in the Buckeye Trail and Eagle Cliff; car restrooms are not accessible</dd></dl>'
 '<p class="rtt-mp-checked">Hours, fares and policies as the association posts them, checked December 8, 2026. Confirm before you go.</p>'
 '<ul class="rtt-mp-hl" role="list"><li>Hill Country Flyer since 1992</li><li>66-mile round trip to Burnet</li><li>Cars from 1937 to 1955</li><li>Cab rides for ages 16 and up</li><li>Volunteer-led nonprofit</li><li>North Pole Flyer each December</li></ul></div>'
 '<div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list">'
 '<li><span>Cedar Park depot</span><a href="https://www.google.com/maps/search/?api=1&amp;query=Austin%20Steam%20Train%20Association%2C%20401%20E.%20Whitestone%20Blvd.%2C%20Ste%20C-100%2C%20Cedar%20Park%2C%20TX%2078613" target="_blank" rel="noopener">401 E. Whitestone Blvd., Ste C-100, Cedar Park, TX 78613<span class="rtt-sr">(opens in a new tab)</span></a></li>'
 '<li><span>Bertram depot</span><a href="https://www.google.com/maps/search/?api=1&amp;query=Bertram%20Library%2C%20100%20W%20State%20Hwy%2029%2C%20Bertram%2C%20TX%2078605" target="_blank" rel="noopener">Across Hwy 29 from 100 W. State Hwy 29, Bertram, TX 78605<span class="rtt-sr">(opens in a new tab)</span></a></li>'
 '<li><span>Burnet depot</span><a href="https://www.google.com/maps/search/?api=1&amp;query=401%20E%20Jackson%20St%2C%20Burnet%2C%20TX%2078611" target="_blank" rel="noopener">401 E. Jackson St., Burnet, TX 78611<span class="rtt-sr">(opens in a new tab)</span></a></li>'
 '<li><span>Phone</span><a href="tel:+15129152340">(512) 915-2340</a></li>'
 '<li><span>After hours</span><a href="tel:+15124023830">(512) 402-3830</a></li>'
 '<li><span>Email</span><a href="mailto:reservations@austinsteamtrain.org">reservations@austinsteamtrain.org</a></li>'
 '<li><span>Also</span><a href="mailto:volunteers@austinsteamtrain.org">volunteers@austinsteamtrain.org</a></li>'
 '<li><span>Also</span><a href="mailto:marketing@austinsteamtrain.org">marketing@austinsteamtrain.org</a></li>'
 '<li><span>Website</span><a href="https://www.austinsteamtrain.org/" target="_blank" rel="noopener">austinsteamtrain.org<span class="rtt-sr">(opens in a new tab)</span></a></li></ul>'
 + socs + acts + '</div></div>')

before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="astx-bf-h"><h2 id="astx-bf-h">Depots, parking and house rules</h2>'
 '<p>The railroad has three depots, and the one on your ticket matters. Regular trips board in Cedar Park; the North Pole Flyer and North Pole Naughty board in Bertram; Burnet is only a layover stop right now.</p>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Cedar Park depot</b> 401 E. Whitestone Blvd. (RM 1431), in the Depot at Cedar Park shopping center between Double Dave&rsquo;s Pizza and Castle Dental, west of the Best Western. From I-35 take exit 256 and drive about 8 miles west; it is half a mile past the 183A overpass on the right. The museum is in the same office.</li>'
 '<li><b>Bertram depot</b> From Austin or Cedar Park, take US 183 north and turn left onto Highway 29 in Liberty Hill, then go about 13 miles. The depot is on the right between S. Gabriel St. and FM 243, across from the Bertram Library; put 100 W. State Hwy 29 in your GPS and park on the grass along Railroad Street.</li>'
 '<li><b>Timing</b> Depots open an hour before departure and boarding starts about 30 minutes ahead. Arrive at least 30 minutes early to park and collect tickets at the will-call podium under your last name; the train starts backing up 10 minutes before departure and will not wait.</li>'
 '<li><b>Food yes, alcohol no</b> Your own snacks, non-alcoholic drinks and formula are welcome on regular trips, in small hand-held containers; no wheeled coolers or anything over 50 quarts, and birthday treats should be single servings, not a cake to cut. Outside alcohol is never allowed, and open drinks are not allowed on special event trains. Bags can be screened.</li>'
 '<li><b>Wheelchairs and strollers</b> A lift carries wheelchairs and anyone who finds the steps hard up to the 27-inch doors. Collapsible wheelchairs, walkers and single strollers that fold under 27 inches can ride along, with wheelchairs first in line for space.</li>'
 '<li><b>Rain or shine</b> Trains run in most weather, and there are no refunds or swaps for weather or traffic. Changes go out by email, so give an address you check.</li>'
 '<li><b>Bring a layer</b> The Silver Pine and Buckeye Lake can run chilly with the air conditioning on.</li>'
 '<li><b>The yard is off limits</b> The train and yard are private property and not open for tours or photos outside a ride; paid photography appointments can be requested by email. No smoking or vaping on the train, and no firearms on any association property.</li></ul>'
 + photo('2016/07/Museum-Header-e1486759999651-1800x755.jpg', 1800, 755, 'A volunteer in a dark conductor&rsquo;s uniform and cap stands in a small museum room hung with framed railroad photographs', 'The museum room at the Cedar Park office.') +
 panel + '</section>')

share = ('<aside class="amx amx-share astx-share" aria-labelledby="amx-share-h" data-ke-skip><div><h2 id="amx-share-h">Riding with grandparents or friends?</h2><p>Send them the Bertram Flyer times, the seat choices and the depot directions.</p><div class="amx-share__b">'
 '<button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join('<a class="amx-chip" data-amx-share="%s" data-ke-skip data-no-rbo%s href="#">%s</a>' % (k, '' if k in ('sms', 'email') else ' target="_blank" rel="noopener"', n)
           for k, n in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) +
 '</div></div></aside>')

def S(href, label): return '<li><a href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a></li>' % (href, label)
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
 + S(AS + '/', 'Austin Steam Train Association official website')
 + S(NPF, 'North Pole Flyer')
 + S(NPN, 'North Pole Naughty')
 + S(HCF, 'Hill Country Flyer')
 + S(BF, 'Bertram Flyer')
 + S(AS + '/make-reservations/frequently-asked-questions/', 'Frequently asked questions')
 + S(AS + '/make-reservations/cab-rides/', 'Locomotive cab rides')
 + S(AS + '/about-asta/', 'About ASTA and brief history')
 + S(AS + '/the-train/', 'The train and classes of service')
 + S(AS + '/the-train/locomotives/', 'Locomotives')
 + S(AS + '/historic-restoration/locomotive-786/', 'SP 786 restoration')
 + S(AS + '/historic-restoration/displaytrack/', 'Display Track and the Boonesborough')
 + S(AS + '/about-asta/contact/', 'Hours and contact')
 + S(AS + '/about-asta/directions/', 'Directions')
 + S(AS + '/about-asta/volunteer/', 'Volunteer')
 + S(AS + '/wheels-of-wonder/', 'Wheels of Wonder')
 + S(ETO, 'Etix: Austin Steam Train Association tickets')
 + S('https://www.facebook.com/austinsteamtrain', 'Austin Steam Train Association on Facebook')
 + S('https://www.instagram.com/austinsteamtrain', 'Austin Steam Train Association on Instagram')
 + S('https://www.youtube.com/user/AustinSteamTrainAssc', 'Austin Steam Train Association on YouTube')
 + S('https://twitter.com/AustinSteam', 'Austin Steam Train Association on X')
 + S('https://www.tripadvisor.com/Attraction_Review-g55599-d1936824-Reviews-Austin_Steam_Train-Cedar_Park_Texas.html', 'Austin Steam Train Association on Tripadvisor')
 + '</ul><p>Schedules, fares, policies, equipment and history from the association&rsquo;s own pages, checked December 8, 2026. Photos courtesy of the Austin Steam Train Association. The October 19, 2026 version of this page also drew on Wikipedia and on Tripadvisor and Yelp reviews.</p></details>')

# ---------- FAQ ----------
faqs = [
 ('Is the North Pole Flyer still running in 2026?', 'Yes, through Sunday December 13, 2026. The last two days are Saturday December 12 (8:30 am, noon, 3:30 and 7 pm) and Sunday December 13 (8:30 am, noon and 3:30 pm), all from the Bertram depot. The association does not post seat counts, so open each time on Etix to see what is left.'),
 ('How much are North Pole Flyer tickets?', 'For 2026, $57 for a coach seat and $67 for a lounge seat or a private compartment, and $12 for a child under 3 on a lap. Parties of 20 or more pay $51.50 or $61.50, and whole-car charters $48.50 or $59.50 a ticket. Tickets are non-refundable.'),
 ('Where does the Austin Steam Train Christmas train leave from?', 'From the 1912 Bertram depot, not Cedar Park. Take US 183 north from Cedar Park, turn left on Highway 29 in Liberty Hill and drive about 13 miles; the depot faces the Bertram Library, 100 W. State Hwy 29, across the highway. Park on the grass along Railroad Street.'),
 ('What happens on the North Pole Flyer?', 'A two-hour round trip with Santa and Mrs. Claus visiting every car, a photo chance, unlimited hot cocoa, a holiday cookie, carols, a Christmas story read aloud and balloon twisting on the platform. Children under 13 get a wooden train whistle and coloring sheets with crayons.'),
 ('Is there an adults-only Christmas train near Austin?', 'Yes. North Pole Naughty is the 18-and-older version of the North Pole Flyer, Sunday nights at 7 pm from Bertram through December 13, 2026, with Conductor Krampus, an ugly sweater contest and spiked cocoa for sale. Tickets are $61.85 coach or $72.35 lounge with fees.'),
 ('Is the Austin Steam Train the Polar Express?', 'No. The North Pole Flyer is the association&rsquo;s own Christmas ride, not a licensed Polar Express. It has its own North Pole Flyer book, and the blue engine No. 3118 is on its cover.'),
 ('How much are Hill Country Flyer tickets?', 'It depends on the class. When we checked on December 8, 2026, Etix showed $35 to $65 a seat for the January 30, 2027 Hill Country Flyer, from Excursion Coach up to the lounge cars. Children 3 to 13 pay the child fare and under 3 ride free on a lap. The $250 cab ride is booked separately by email.'),
 ('What is the Hill Country Flyer schedule?', 'Usually Saturdays from January to May and from September to mid-November. Doors open at 8 am at the Cedar Park depot, boarding runs 8:15 to 8:45, the train leaves at 9, spends 10:45 to 12:45 in Burnet and is back around 3:30 pm. 2027 dates are on sale through Etix.'),
 ('Does the Austin Steam Train still run a steam engine?', 'Not at the moment. Steam engine SP 786, built in 1916, has been out of service since cracks were found in July 1999 and is being rebuilt, with locomotive contractor FMW Solutions hired in April 2025. Trains are pulled by EMD GP40-3 No. 3118, and the railroad never guarantees a particular engine.'),
 ('Is there a Halloween train on the Hill Country Flyer?', 'Not as a Hill Country Flyer. The association&rsquo;s fall costume trains run on the shorter Bertram route; in October 2026 it was the Atomic Express. Its December 8, 2026 ride pages list no Halloween train yet for 2027, so check the special events page in late summer.'),
 ('Does the Austin Steam Train Association have a museum?', 'Yes, a small one in its Cedar Park office at 401 E. Whitestone Blvd., Ste C-100, open Wednesday to Friday 10 am to noon and 1 to 4 pm, plus an hour before each train. The train and rail yard are not open for tours or photos, so the best look at the cars is from a ticket.'),
 ('Can you ride in the locomotive?', 'Yes, on most Hill Country Flyers. One rider age 16 or older per trip sits beside the engineer for the two hours to Burnet for $250, which includes a companion ticket. Book at least 10 days ahead by email and send ID and the signed forms.'),
 ('Is the Austin Steam Train wheelchair accessible?', 'Partly. A lift brings wheelchairs up to the 27-inch car doors, and wheelchair spaces are in the Buckeye Trail (seats W1 to W4) and the Eagle Cliff; other cars and all on-board restrooms are not accessible. Call (512) 915-2340 before booking, and for the North Pole Flyer reserve wheelchair seating ahead.'),
 ('Can you bring food on the train?', 'Yes, small hand-held snacks, non-alcoholic drinks and formula on regular trips; no wheeled coolers or coolers over 50 quarts. Outside alcohol is never allowed, and open drinks are not allowed on special event trains. The Cedar Park concession car sells snacks and souvenirs, cards only.'),
 ('Where do you eat during the Burnet layover?', 'Most riders eat on the courthouse square. The railroad recommends calling Trailblazer Grille at (512) 756-7636 ahead and telling them you are on the train, or packing a picnic for the lawn by the Burnet courthouse. Wedding Oak Winery is on the square too.'),
 ('How old do kids have to be to need a ticket?', 'Children who have not turned 3 ride free on a lap on most trips ($12 on the North Pole Flyer). Ages 3 to 13 buy a child ticket and 14 and up an adult ticket. The Rippling Stream and Nambe lounges are for ages 14 and older on regular rides.'),
 ('Can I get a refund if we cannot make it?', 'No refunds. For the North Pole Flyer you can ask for a gift card by emailing reservations@austinsteamtrain.org by 4 pm the Friday before your ride; cards are mailed in January 2027. Trains run in rain, and weather and traffic do not qualify for refunds.'),
 ('How can I volunteer with the Austin Steam Train?', 'Fill out the prospective volunteer form on its website or email volunteers@austinsteamtrain.org. Year-round volunteers can start at 14 with an adult present; the North Pole Flyer team starts at 16. Everyone passes a background check, and every 20 volunteer hours earns a free ride voucher.'),
 ('How can I donate to the Austin Steam Train Association?', 'Through the donate page on its website: to the general fund, the SP 786 steam engine fund or the Alco 442 fund, or by becoming a member. When we checked in October 2026 its campaign was the Restoration Roundup, for maintenance, operations and restoration. Questions go to fundraising@austinsteamtrain.org.'),
 ('What do riders say about the Austin Steam Train?', 'Reviews on Tripadvisor and Yelp that we read in October 2026 often praised the restored cars, the docent commentary and the Burnet layover, and one rider found their air-conditioned coach very comfortable. A few said parts of the route were less scenic than they expected, which fits a working line past quarries and towns.'),
 ('What train museums are near the Austin Steam Train?', 'The Temple Railroad &amp; Heritage Museum is about 50 miles north, the Texas Transportation Museum in San Antonio about 76 miles south, and the Hearne Depot Museum about 77 miles east. The San Antonio Railroad Heritage Museum is about 92 miles away and the Brownwood railroad museum about 108.'),
]
faq_html = '<div class="rtt-post__faq">' + ''.join('<details id="faq-%d"><summary>%s</summary><p>%s</p></details>' % (i + 1, q, a) for i, (q, a) in enumerate(faqs)) + '</div>'
nf = len(faqs)
faq = '<h2 id="faq">Austin Steam Train Association: <em>%d questions riders ask</em></h2>' % nf + faq_html
route = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-texas">Back to train museums in Texas</a></nav>'

# ---------- structured data ----------
def plain(s):
    s = re.sub(r'<[^>]+>', '', s)
    for k, v in (('&rsquo;', '’'), ('&ldquo;', '“'), ('&rdquo;', '”'), ('&amp;', '&'), ('&iacute;', 'í')): s = s.replace(k, v)
    return s
g = ld['@graph']
OP = PU + '#operator'
def offer(name, price, url):
    return {'@type': 'Offer', 'name': name, 'price': '%.2f' % price, 'priceCurrency': 'USD', 'url': url}
IMG = [UP + P_RUN, UP + P_DEPOT, UP + P_3134]
ADDR = {'@type': 'PostalAddress', 'streetAddress': '401 E. Whitestone Blvd., Ste C-100', 'addressLocality': 'Cedar Park', 'addressRegion': 'TX', 'postalCode': '78613', 'addressCountry': 'US'}
seen = set()
for x in g:
    t = x.get('@type')
    seen.add(json.dumps(t))
    if t == 'FAQPage':
        x['mainEntity'] = [{'@type': 'Question', '@id': PU + '#faq-%d' % (i + 1), 'name': plain(q), 'acceptedAnswer': {'@type': 'Answer', 'text': plain(a)}} for i, (q, a) in enumerate(faqs)]
    elif t == ['TouristAttraction', 'Museum']:
        x['description'] = plain(re.search(r'<p class="rtt-post__lede">(.*?)</p>', top).group(1))
        x['address'] = ADDR
        x['priceRange'] = '$35 to $250'
        x['telephone'] = '+1-512-915-2340'
        x['openingHoursSpecification'] = [
            {'@type': 'OpeningHoursSpecification', 'name': 'Office and museum, morning', 'dayOfWeek': ['Wednesday', 'Thursday', 'Friday'], 'opens': '10:00', 'closes': '12:00'},
            {'@type': 'OpeningHoursSpecification', 'name': 'Office and museum, afternoon', 'dayOfWeek': ['Wednesday', 'Thursday', 'Friday'], 'opens': '13:00', 'closes': '16:00'},
            {'@type': 'OpeningHoursSpecification', 'name': 'Holiday closure', 'opens': '00:00', 'closes': '00:00', 'validFrom': '2026-12-16', 'validThrough': '2026-12-29'}]
        x['amenityFeature'] = [{'@type': 'LocationFeatureSpecification', 'name': n, 'value': v} for n, v in [
            ('Train rides', True), ('Wheelchair lift', True), ('Restrooms on board', 'All cars but the Maurice Beckham'), ('Concession car', True), ('Cashless', True)]]
        x['additionalProperty'] = [{'@type': 'PropertyValue', 'name': n, 'value': v} for n, v in [
            ('North Pole Flyer 2026', 'Bertram depot, November 28 to December 13 weekends, 2 hours; coach $57, lounge or compartment $67, lap child under 3 $12'),
            ('North Pole Naughty 2026', 'Ages 18+, Sundays 7 pm; coach $61.85, lounge $72.35 incl. fees'),
            ('Hill Country Flyer', 'Cedar Park to Burnet, 66 miles round trip, 9 am to about 3:30 pm; Etix listed $35 to $65 for January 30, 2027'),
            ('Bertram Flyer', 'Cedar Park to Bertram, 44 miles round trip, about 3 hours'),
            ('Locomotive cab ride', '$250, ages 16+, one rider per trip, companion ticket included'),
            ('Ticket ages', 'Child 3 to 13, adult 14+, under 3 free on a lap on most trips')]]
        x['image'] = IMG
    elif x.get('@id') == OP:
        x['name'] = 'Austin Steam Train Association'
        x['alternateName'] = ['ASTA', 'Austin & Texas Central Railroad']
        x['foundingDate'] = '1989'
        x['nonprofitStatus'] = 'Nonprofit501c3'
    elif t == 'WebPage':
        x['dateModified'] = '2026-12-08'; x['lastReviewed'] = '2026-12-08'
    elif t == 'BlogPosting':
        x['dateModified'] = '2026-12-08'
g.append({'@type': 'TouristTrip', '@id': PU + '#north-pole-flyer', 'name': 'North Pole Flyer from the Bertram depot',
          'description': 'A two-hour Christmas round trip from the 1912 Bertram depot with Santa and Mrs. Claus, unlimited cocoa, a cookie, carols, a story and a wooden whistle for each child under 13. Weekends November 28 to December 13, 2026.',
          'provider': {'@id': OP}, 'touristType': 'Families with young children', 'image': UP + P_DEPOT,
          'offers': [offer('Coach', 57, NPF), offer('Lounge or private compartment', 67, NPF), offer('Lap child under 3', 12, NPF)]})
g.append({'@type': 'TouristTrip', '@id': PU + '#north-pole-naughty', 'name': 'North Pole Naughty (ages 18 and up)', 'description': 'The adults-only North Pole Flyer, Sundays at 7 pm from Bertram through December 13, 2026.',
          'provider': {'@id': OP}, 'touristType': 'Adults', 'offers': [offer('Coach, fees included', 61.85, NPN), offer('Lounge, fees included', 72.35, NPN)]})
g.append({'@type': 'TouristTrip', '@id': PU + '#hill-country-flyer', 'name': 'Hill Country Flyer', 'description': 'A 66-mile round trip from Cedar Park to Burnet with a two-hour layover on the courthouse square, about six and a half hours.',
          'provider': {'@id': OP}, 'touristType': 'Families', 'offers': [offer('Lowest class, January 30, 2027', 35, ETO), offer('Highest class, January 30, 2027', 65, ETO), offer('Locomotive cab ride with companion ticket', 250, AS + '/make-reservations/cab-rides/')]})
g.append({'@type': 'TouristTrip', '@id': PU + '#bertram-flyer', 'name': 'Bertram Flyer', 'description': 'A 44-mile round trip from Cedar Park to the 1912 Bertram depot with a 15-minute stop, about three hours.',
          'provider': {'@id': OP}, 'touristType': 'Families with young children', 'url': BF})
assert not any(x.get('@type') == 'Event' for x in g)
ldj = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- css / js ----------
css = amx_css.replace('</style>',
 '.rtt-post.rtt-post.amx-page .amx-tbl td:last-child{white-space:normal;min-width:180px}'
 '.amx-share.astx-share{grid-template-columns:1fr!important}'
 '.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}'
 '.rtt-post.rtt-post.amx-page .astx-pair{display:grid;grid-template-columns:1fr 1fr;gap:14px}'
 '@media(max-width:640px){.rtt-post.rtt-post.amx-page .astx-pair{grid-template-columns:1fr}}'
 '.rtt-post.rtt-post.amx-page .astx-board>li>b{min-width:104px}'
 '.rtt-post.rtt-post.amx-page .astx-slots{display:flex;flex-wrap:wrap;gap:8px}'
 '.rtt-post.rtt-post.amx-page .astx-line svg text{font-size:15px}.rtt-post.rtt-post.amx-page .astx-line svg{max-width:600px;margin:0 auto;display:block}'
 '.rtt-post.rtt-post.amx-page .astx-q{margin:22px 0;padding:18px 22px;border-left:5px solid #b8862a;background:#f8f4ee}'
 '.rtt-post.rtt-post.amx-page .astx-q p{font-size:1.12em;line-height:1.55;margin:0 0 8px;color:#231c19}'
 '.rtt-post.rtt-post.amx-page .astx-q cite{font-style:normal;font-size:.85em;letter-spacing:.04em;text-transform:uppercase;color:#8c1005}'
 '</style>')
js = amx_js
js = re.sub(r'NAMES=\{[^}]*\}', lambda m: 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), js, count=1)
old_ut = 'var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"'
assert old_ut in js
js = js.replace(old_ut, 'var U="%s",T="Austin Steam Train: North Pole Flyer times from Bertram, Hill Country Flyer and seat choices"' % PU)
for a_, b_ in [('museum:"arkansas-missouri"', 'museum:"austin-steam-train"'), ('item_id:"arkansas-missouri"', 'item_id:"austin-steam-train"'),
               ('city:"Springdale"', 'city:"Cedar Park"'), ('b.set("city","Springdale")', 'b.set("city","Cedar Park")'),
               ('state:"Arkansas"', 'state:"Texas"'), ('b.set("state","Arkansas")', 'b.set("state","Texas")'),
               ('b.set("gate_version","amx-1")', 'b.set("gate_version","asta-cedar-park-amx-1")'),
               ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","tx-bertram")'), ('ride:"ar-springdale"', 'ride:"tx-bertram"'),
               ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Austin Steam Train Association")'), ('b.set("town","Springdale")', 'b.set("town","Cedar Park")'),
               ('"Pick at least one trip."', '"Tick at least one train."'), ('"The trips, cars and fares for the A&M train: "', '"Austin Steam Train times, seats and depots: "'),
               ('if(window.__amx)return;window.__amx=1;', 'if(window.__astx)return;window.__astx=1;')]:
    assert a_ in js, a_
    js = js.replace(a_, b_)
for bad in ('arkansas', 'Arkansas', 'Springdale', 'A&M', 'ar-springdale', '"amx-1"'):
    assert bad not in js, bad

body = (top +
 '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">' + toc + xmas + story + engines + cars + line + rides + year + kids + before + near + share
 + '</div>\n<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail rtt-mp-adult">' + more + claim + src + faq + route + ldj + '</div>'
 + amx_font + css + js + '\n' + rep_css + '\n<!-- rtt-crosslinks -->\n' + xl_style + xl + '\n')
assert body.count('<details id="faq-') == nf
txt = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>', '', body)
for bad in ('—', '–', '&mdash;', '&ndash;', 'agical', 'rtt-s1', 'rtt-mp-rally', 'amazon.com', 'Buy on', 'coloring page', 'barnesandnoble', 'look-inside'):
    assert bad not in txt, bad
vis = re.sub(r'<[^>]+>', '', txt.replace('<!--', ''))
assert '!' not in vis, re.findall(r'.{30}!.{10}', vis)
open(W + 'body.html', 'w').write(body)
print('ok', len(body), 'faq', nf)
